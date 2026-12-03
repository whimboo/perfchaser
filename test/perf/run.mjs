#!/usr/bin/env node
/**
 * Runs the performance scenarios for one or two revisions of the extension,
 * and reports the results.
 *
 * Usage:
 *   node test/perf/run.mjs [--head <dir>] [--base <dir>] [--runs <n>]
 *       [--seconds <n>] [--interval <s>] [--json <file>] [--summary <file>]
 *       [--benchmark <file>]
 *       [--fail-on-regression]
 *
 * --head     Directory of the extension to measure (default: src).
 * --base     Directory of the extension to compare with, e.g. a checkout of
 *            the base branch of a pull request.
 * --runs     Number of runs per revision (default: 3). Revisions are run
 *            alternately, so that changes of the machine affect both.
 * --seconds  Duration of each scenario (default: 30).
 * --interval Update interval of the extension in seconds (default: 1).
 *            Shorter intervals result in more updates per scenario, e.g. for
 *            quick local checks, but are not realistic, so the results cannot
 *            be compared with the default.
 * --json     Write the raw results and the report as JSON.
 * --benchmark
 *            Write the results of the head revision in the format of
 *            github-action-benchmark, to store them over time.
 * --summary  Append the Markdown report to this file, e.g.
 *            $GITHUB_STEP_SUMMARY.
 * --fail-on-regression
 *            Exit with an error if the IPC messages regressed.
 *
 * If the sidebar or the background page didn't update, e.g. because of an
 * error, the results are not written as benchmark, and it always exits with
 * an error.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DEFAULT_INTERVAL,
  measure,
  startServer,
  TAB_COUNT,
} from './scenario.mjs';
import { createBenchmark, createReport } from './report.mjs';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function parseArgs(argv) {
  const args = {
    head: path.join(PROJECT_ROOT, 'src'),
    base: null,
    runs: 3,
    seconds: 30,
    interval: DEFAULT_INTERVAL,
    json: null,
    benchmark: null,
    summary: null,
    failOnRegression: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const value = () => argv[++i];
    switch (arg) {
      case '--head': args.head = path.resolve(value()); break;
      case '--base': args.base = path.resolve(value()); break;
      case '--runs': args.runs = parseInt(value()); break;
      case '--seconds': args.seconds = parseInt(value()); break;
      case '--interval': args.interval = parseFloat(value()); break;
      case '--json': args.json = value(); break;
      case '--benchmark': args.benchmark = value(); break;
      case '--summary': args.summary = value(); break;
      case '--fail-on-regression': args.failOnRegression = true; break;
      default: throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (!(args.interval > 0) || !(args.seconds > 0) || !(args.runs > 0)) {
  throw new Error('--interval, --seconds, and --runs must be positive numbers');
}
const revisions = args.base ? ['base', 'head'] : ['head'];
const results = Object.fromEntries(revisions.map(revision => [revision, []]));

const server = await startServer();
const serverUrl = `http://localhost:${server.address().port}`;

try {
  for (let run = 1; run <= args.runs; run++) {
    // Alternate the order, so that a trend of the machine affects both.
    const order = run % 2 ? revisions : [...revisions].reverse();
    for (const revision of order) {
      console.log(`Run ${run}/${args.runs}: ${revision} (${args[revision]})`);
      const metrics = await measure({
        extensionPath: args[revision],
        serverUrl,
        seconds: args.seconds,
        interval: args.interval,
      });
      console.log(JSON.stringify(metrics));
      results[revision].push(metrics);
    }
  }
} finally {
  server.close();
}

const report = createReport(results, {
  platform: `${os.platform()} ${os.arch()}`,
  os: os.platform(),
  seconds: args.seconds,
  tabs: TAB_COUNT,
  interval: args.interval,
  firefoxVersion: results.head[0]?.firefoxVersion,
});

console.log('\n' + report.markdown);
if (args.summary) {
  fs.appendFileSync(args.summary, report.markdown + '\n');
}
// Results of a broken sidebar would distort the stored results.
if (args.benchmark && !report.broken) {
  const benchmark = createBenchmark(report, {
    firefoxVersion: results.head[0]?.firefoxVersion,
    firefoxBuildId: results.head[0]?.firefoxBuildId,
    cpu: `${os.cpus()[0]?.model} (${os.cpus().length} cores)`,
    // Set on GitHub-hosted runners.
    runnerImage: process.env.ImageOS &&
      `runner image ${process.env.ImageOS} ${process.env.ImageVersion}`,
  });
  fs.writeFileSync(args.benchmark, JSON.stringify(benchmark, null, 2));
}
if (args.json) {
  fs.writeFileSync(args.json, JSON.stringify({ args, results, report }, null, 2));
}
if (report.broken) {
  console.error("The sidebar or the background page didn't update, so there are (almost) no DOM changes or IPC messages.");
  process.exit(1);
}
if (args.failOnRegression && report.failed) {
  console.error('The number of IPC messages regressed.');
  process.exit(1);
}
