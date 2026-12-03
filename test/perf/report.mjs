/**
 * Compares the results of two revisions and creates a Markdown report.
 */

// The metrics to report, with their unit, and thresholds for the ratio of
// head to base. Counters are less noisy than timings, so only they can fail.
// Metrics which are not reliable on a platform ("unstableOn", values of
// os.platform()) never warn there.
const METRICS = [
  { scenario: 'sidebarOpen', name: 'extensionCpu', label: 'Extension process CPU, sidebar open', unit: 'ms/min', warn: 1.3 },
  { scenario: 'sidebarOpen', name: 'extensionMainThreadCpu', label: 'Extension main thread CPU, sidebar open', unit: 'ms/min', warn: 1.3 },
  { scenario: 'sidebarOpen', name: 'parentCpu', label: 'Parent process CPU, sidebar open', unit: 'ms/min', warn: 1.3 },
  { scenario: 'sidebarOpen', name: 'extensionMemory', label: 'Extension process memory, sidebar open', unit: 'MB', warn: 1.2 },
  // The pages of the extension only use a few MB, so smaller differences
  // already matter.
  { scenario: 'sidebarOpen', name: 'pagesMemory', label: 'Extension pages memory, sidebar open', unit: 'MB', warn: 1.2, minDifference: 1 },
  // Only warn for now, as the number of DOM changes also grows with new
  // features of the sidebar.
  { scenario: 'sidebarOpen', name: 'domMutations', label: 'DOM changes of the sidebar', unit: '/min', warn: 1.2, counter: true },
  { scenario: 'sidebarOpen', name: 'ipcMessages', label: 'IPC messages of the extension main thread, sidebar open', unit: '/min', warn: 1.2, fail: 1.5, counter: true },
  // On macOS the CPU time of the same work varies up to 2x between runs with
  // the sidebar closed, as the updates only cause a short activity each,
  // which macOS seems to run on slower cores, or at a lower clock speed. The
  // number of IPC messages shows if the work changed.
  { scenario: 'sidebarClosed', name: 'extensionCpu', label: 'Extension process CPU, sidebar closed', unit: 'ms/min', warn: 1.3, unstableOn: ['darwin'] },
  { scenario: 'sidebarClosed', name: 'extensionMainThreadCpu', label: 'Extension main thread CPU, sidebar closed', unit: 'ms/min', warn: 1.3, unstableOn: ['darwin'] },
  { scenario: 'sidebarClosed', name: 'parentCpu', label: 'Parent process CPU, sidebar closed', unit: 'ms/min', warn: 1.3, unstableOn: ['darwin'] },
  { scenario: 'sidebarClosed', name: 'ipcMessages', label: 'IPC messages of the extension main thread, sidebar closed', unit: '/min', warn: 1.2, fail: 1.5, counter: true },
  { scenario: 'sidebarClosed', name: 'pagesMemory', label: 'Extension pages memory, sidebar closed', unit: 'MB', warn: 1.2, minDifference: 1 },
];

// Differences below these absolute values are not reported as regressions,
// to avoid warnings for tiny base values. Metrics can override them via
// "minDifference".
const MIN_DIFFERENCE = { 'ms/min': 50, 'MB': 5, '/min': 50 };

// Counters which drop below this ratio of the base, or to zero, indicate that
// the sidebar or the background page didn't update, e.g. because of an error,
// and not an improvement.
const BROKEN_RATIO = 0.1;

export function median(values) {
  if (!values.length) {
    return null;
  }
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

function format(value) {
  if (value == null) {
    return 'n/a';
  }
  return value >= 100 ? value.toFixed(0) : value.toFixed(1);
}

/**
 * @param {object} results
 *     Results per revision ("base" and/or "head"), each an array of runs.
 * @param {object} info
 *     Information about the environment to include in the report.
 *
 * @returns {{ markdown: string, failed: boolean, broken: boolean, metrics: Array }}
 *     "failed" is set for a regression of the IPC messages or if the sidebar
 *     didn't update, and "broken" only for the latter.
 */
export function createReport(results, info) {
  const hasBase = results.base?.length > 0;
  const rows = [];
  const metrics = [];
  let failed = false;
  let broken = false;
  let unstable = false;

  for (const metric of METRICS) {
    const values = revision => (results[revision] ?? [])
      .map(run => run[metric.scenario]?.[metric.name])
      .filter(value => typeof value == 'number');
    const head = median(values('head'));
    const base = hasBase ? median(values('base')) : null;

    let status = '';
    let ratio = null;
    if (hasBase && base > 0 && head != null) {
      ratio = head / base;
    }
    if (metric.counter && head != null &&
        (head == 0 || (ratio != null && ratio < BROKEN_RATIO))) {
      status = '❌';
      failed = true;
      broken = true;
    } else if (ratio != null) {
      const significant =
        Math.abs(head - base) >= (metric.minDifference ?? MIN_DIFFERENCE[metric.unit]);
      if (significant && metric.fail && ratio >= metric.fail) {
        status = '❌';
        failed = true;
      } else if (significant && ratio >= metric.warn &&
                 metric.unstableOn?.includes(info.os)) {
        status = 'ℹ️';
        unstable = true;
      } else if (significant && ratio >= metric.warn) {
        status = '⚠️';
      } else {
        status = '✅';
      }
    }

    metrics.push({
      ...metric,
      base,
      head,
      ratio,
      status,
      // The values of all runs, e.g. to calibrate thresholds later on.
      headValues: values('head'),
      baseValues: hasBase ? values('base') : [],
    });
    rows.push(hasBase
      ? `| ${metric.label} | ${format(base)} | ${format(head)} | ${ratio == null ? '–' : ratio.toFixed(2) + '×'} | ${status} |`
      : `| ${metric.label} | ${format(head)}${status ? ` ${status}` : ''} | ${metric.unit} |`);
  }

  const header = hasBase
    ? '| Metric | Base | Head | Ratio | |\n|---|---:|---:|---:|---|'
    : '| Metric | Value | Unit |\n|---|---:|---|';
  const runs = results.head.length;
  const markdown = [
    `## PerfChaser performance (${info.platform})`,
    '',
    `Median of ${runs} run${runs == 1 ? '' : 's'} per revision, ${info.seconds} s per scenario, ` +
      `${info.tabs} tabs with 2 cross-origin frames each, update interval of ${info.interval} s.` +
      (hasBase ? ' Units: CPU in ms per minute, memory in MB, counters per minute.' : ''),
    '',
    header,
    ...rows,
    '',
    hasBase
      ? '✅ no significant change, ⚠️ possible regression (timings vary between runs), ' +
        '❌ regression of the IPC messages, or the sidebar or the background page didn\'t update, ' +
        'which fails the check.'
      : '',
    unstable
      ? '\nℹ️ higher, but not reliable on this platform, as the CPU time of the same work ' +
        'varies a lot between runs. Check the IPC messages of the same scenario instead.'
      : '',
    broken
      ? '\n**The sidebar or the background page apparently didn\'t update**, as they caused ' +
        '(almost) no DOM changes or IPC messages. Check the extension for errors.'
      : '',
    '',
    `Firefox ${info.firefoxVersion ?? ''}`.trim(),
  ].join('\n');

  return { markdown, failed, broken, metrics };
}

/**
 * Convert the results of the head revision into the format of
 * github-action-benchmark ("customSmallerIsBetter"), which stores them on the
 * gh-pages branch and creates charts over time.
 *
 * @param {object} report
 *     The report as returned by createReport().
 * @param {object} info
 *     Information about the environment, stored with each value so that
 *     changes of the hardware or of Firefox can be told apart from changes
 *     of the code.
 *
 * @returns {Array<object>}
 */
export function createBenchmark(report, info) {
  const environment = [
    `Firefox ${info.firefoxVersion} (build ${info.firefoxBuildId})`,
    info.cpu,
    info.runnerImage,
  ].filter(Boolean).join('; ');

  // Metrics which are not available on the platform are not stored.
  return report.metrics.filter(metric => metric.head != null).map(metric => ({
    name: metric.label,
    unit: metric.unit,
    value: Number(metric.head.toFixed(2)),
    extra: `runs: ${metric.headValues.map(value => value.toFixed(2)).join(', ')}\n` +
      environment,
  }));
}
