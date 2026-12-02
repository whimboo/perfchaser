#!/usr/bin/env node
/**
 * Takes screenshots of the sidebar in light and dark mode, and compares them
 * with the screenshots of another revision.
 *
 * Usage:
 *   node test/visual/run.mjs [--head <dir>] [--base <dir>] [--output <dir>]
 *       [--summary <file>]
 *
 * --head     Extension to take the screenshots of (default: src)
 * --base     Extension to compare with, e.g. a checkout of another branch.
 *            Without it only the screenshots of the head are taken.
 * --output   Directory for the screenshots, the images of the differences,
 *            report.json, and index.html to view them (default:
 *            visual-results)
 * --summary  Append the Markdown report to this file, e.g.
 *            $GITHUB_STEP_SUMMARY
 *
 * The base revision gets captured twice, before and after the head revision.
 * If the two screenshots of the base differ, the screenshot is marked as
 * unstable, as its differences might not be caused by the changes.
 *
 * Differences don't fail, as they are expected when the user interface gets
 * changed. Only screenshots of the head which can't be taken exit with an
 * error.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { capture, HEIGHT, THEMES, VIEWS, WIDTH } from './capture.mjs';
import { compare } from './compare.mjs';

const PLATFORMS = { darwin: 'macOS', linux: 'Linux', win32: 'Windows' };

function parseArgs(argv) {
  const args = { head: 'src', base: null, output: 'visual-results', summary: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const value = () => {
      if (i + 1 >= argv.length) {
        throw new Error(`Missing value for ${arg}`);
      }
      return argv[++i];
    };
    switch (arg) {
      case '--head': args.head = value(); break;
      case '--base': args.base = value(); break;
      case '--output': args.output = value(); break;
      case '--summary': args.summary = value(); break;
      default: throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

const STATUS = {
  unchanged: { icon: '✅', label: 'unchanged' },
  changed: { icon: '🔍', label: 'changed' },
  unstable: { icon: '⚠️', label: 'unstable' },
  captured: { icon: '📷', label: 'captured' },
  'no-base': { icon: '⚠️', label: 'no base' },
  failed: { icon: '❌', label: 'failed' },
};

async function captureRevision(name, extensionPath, outputDir) {
  console.log(`Taking the screenshots of ${name} (${extensionPath})`);
  try {
    return await capture({ extensionPath: path.resolve(extensionPath), outputDir });
  } catch (error) {
    console.error(`The screenshots of ${name} failed: ${error.message}`);
    const errors = Object.fromEntries(VIEWS.flatMap(view =>
      THEMES.map(theme => [`${view.name}-${theme}`, error.message.split('\n')[0]])));
    return { firefox: null, errors };
  }
}

function formatChange(result) {
  if (result.changedPixels == null) {
    return `size changed from ${result.sizes[0]} to ${result.sizes[1]}`;
  }
  const { area } = result;
  return `${result.changedPixels} pixels (${result.percent.toFixed(2)} %) in an area of ` +
    `${area.width}x${area.height} at ${area.x},${area.y}`;
}

function compareAll(args, dirs, errors) {
  const screenshots = [];
  for (const view of VIEWS) {
    for (const theme of THEMES) {
      const name = `${view.name}-${theme}`;
      const file = `${name}.png`;
      const entry = { name, view: view.name, title: view.title, theme, file };
      screenshots.push(entry);

      if (errors.head[name] || !fs.existsSync(path.join(dirs.head, file))) {
        Object.assign(entry, { status: 'failed', details: errors.head[name] ?? 'missing' });
        continue;
      }
      if (!args.base) {
        entry.status = 'captured';
        continue;
      }
      if (errors.base[name] || !fs.existsSync(path.join(dirs.base, file))) {
        Object.assign(entry, { status: 'no-base', details: errors.base[name] ?? 'missing' });
        continue;
      }

      const change = compare(path.join(dirs.base, file), path.join(dirs.head, file),
        path.join(dirs.diff, file));
      entry.change = change;
      entry.hasDiff = change.changedPixels > 0;

      // Differences between the two screenshots of the base revision.
      if (fs.existsSync(path.join(dirs.baseAgain, file))) {
        const noise = compare(path.join(dirs.base, file), path.join(dirs.baseAgain, file));
        if (noise.changedPixels !== 0) {
          Object.assign(entry, {
            status: 'unstable',
            noise,
            details: `the base differs from itself by ${formatChange(noise)}` +
              (change.changedPixels !== 0 ? `, and the head by ${formatChange(change)}` : ''),
          });
          continue;
        }
      }
      if (change.changedPixels === 0) {
        entry.status = 'unchanged';
      } else {
        Object.assign(entry, { status: 'changed', details: formatChange(change) });
      }
    }
  }
  return screenshots;
}

function markdown(report) {
  const lines = [`## PerfChaser screenshots (${report.platform})`, ''];
  const counts = {};
  for (const screenshot of report.screenshots) {
    counts[screenshot.status] = (counts[screenshot.status] ?? 0) + 1;
  }
  lines.push(Object.entries(counts)
    .map(([status, count]) => `${STATUS[status].icon} ${count} ${STATUS[status].label}`)
    .join(' · '), '');

  lines.push(`| View | ${THEMES.map(theme => theme[0].toUpperCase() + theme.slice(1)).join(' | ')} |`);
  lines.push(`|---|${THEMES.map(() => '---').join('|')}|`);
  for (const view of VIEWS) {
    const cells = THEMES.map(theme => {
      const screenshot = report.screenshots.find(s => s.name == `${view.name}-${theme}`);
      const status = STATUS[screenshot.status];
      return `${status.icon} ${screenshot.details ?? status.label}`;
    });
    lines.push(`| ${view.title} | ${cells.join(' | ')} |`);
  }
  lines.push('');
  return lines.join('\n');
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
}

// A page to view the screenshots of both revisions and their differences
// side by side.
function gallery(report) {
  const changed = report.screenshots.some(s => s.status == 'changed' || s.status == 'unstable');
  const figure = (dir, file, caption) => fs.existsSync(path.join(report.output, dir, file))
    ? `<figure><figcaption>${caption}</figcaption>` +
      `<a href="${dir}/${file}"><img src="${dir}/${file}" alt="${caption}"></a></figure>`
    : '';
  const cards = report.screenshots.map(s => {
    const status = STATUS[s.status];
    return `<section class="card" data-status="${s.status}">
      <h2>${escapeHtml(s.title)}, ${s.theme} <span class="status">${status.icon} ${escapeHtml(s.details ?? status.label)}</span></h2>
      <div class="images">
        ${figure('base', s.file, 'Base')}
        ${figure('head', s.file, 'Head')}
        ${s.hasDiff ? figure('diff', s.file, 'Differences') : ''}
        ${s.noise?.changedPixels ? figure('base-again', s.file, 'Base, second time') : ''}
      </div>
    </section>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>PerfChaser screenshots (${report.platform})</title>
  <style>
    :root { color-scheme: light dark; font: 14px/1.4 system-ui, sans-serif; }
    body { margin: 24px; }
    h1 { font-size: 20px; margin: 0 0 4px; }
    h2 { font-size: 15px; margin: 0 0 8px; }
    .status { font-weight: normal; margin-left: 8px; }
    .card { border: 1px solid color-mix(in srgb, currentColor 15%, transparent); border-radius: 8px; margin: 16px 0; padding: 16px; }
    .images { display: flex; flex-wrap: wrap; gap: 16px; }
    figure { margin: 0; }
    figcaption { opacity: 0.7; margin-bottom: 4px; }
    img { border: 1px solid color-mix(in srgb, currentColor 15%, transparent); width: ${WIDTH}px; height: auto; display: block; }
    body.only-changed .card:not([data-status="changed"]):not([data-status="unstable"]):not([data-status="failed"]):not([data-status="no-base"]) { display: none; }
  </style>
</head>
<body class="${changed ? 'only-changed' : ''}">
  <h1>PerfChaser screenshots (${report.platform})</h1>
  <p>${escapeHtml(report.firefox ?? '')} · page size ${WIDTH}x${HEIGHT} ·
    <label><input type="checkbox" id="only-changed" ${changed ? 'checked' : ''}> Only show differences</label></p>
  ${cards}
  <script>
    document.getElementById("only-changed").addEventListener("change", event => {
      document.body.classList.toggle("only-changed", event.target.checked);
    });
  </script>
</body>
</html>
`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const output = path.resolve(args.output);
  fs.rmSync(output, { recursive: true, force: true });
  const dirs = {
    head: path.join(output, 'head'),
    base: path.join(output, 'base'),
    baseAgain: path.join(output, 'base-again'),
    diff: path.join(output, 'diff'),
  };
  fs.mkdirSync(dirs.diff, { recursive: true });

  const errors = { head: {}, base: {} };
  if (args.base) {
    ({ errors: errors.base } = await captureRevision('the base', args.base, dirs.base));
  }
  const head = await captureRevision('the head', args.head, dirs.head);
  errors.head = head.errors;
  if (args.base) {
    await captureRevision('the base again', args.base, dirs.baseAgain);
  }

  const report = {
    platform: PLATFORMS[os.platform()] ?? os.platform(),
    firefox: head.firefox,
    output,
    screenshots: compareAll(args, dirs, errors),
  };
  // The second screenshots of the base are only kept if they differ.
  for (const screenshot of report.screenshots) {
    if (!screenshot.noise?.changedPixels) {
      fs.rmSync(path.join(dirs.baseAgain, screenshot.file), { force: true });
    }
  }

  const text = markdown(report);
  console.log(`\n${text}`);
  fs.writeFileSync(path.join(output, 'report.json'), JSON.stringify({ ...report, markdown: text }, null, 2));
  fs.writeFileSync(path.join(output, 'index.html'), gallery(report));
  console.log(`Open ${path.join(output, 'index.html')} to view the screenshots.`);
  if (args.summary) {
    fs.appendFileSync(args.summary, text + '\n');
  }

  if (report.screenshots.some(screenshot => screenshot.status == 'failed')) {
    process.exitCode = 1;
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
