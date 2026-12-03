/**
 * Compares the results of two revisions and creates a Markdown report.
 */

// The metrics to report, with their unit, and thresholds for the ratio of
// head to base. Counters are less noisy than timings, so only they can fail.
// The report lists the metrics under the process they belong to ("group"),
// with their "title". The labels are the names of the stored results, so
// changing them starts a new series in the charts. Metrics which are not
// reliable on a platform ("unstableOn", values of os.platform()) never warn
// there.
const METRICS = [
  { scenario: 'sidebarOpen', name: 'extensionCpu', group: 'extension', title: 'CPU (all threads)', label: 'Extension process CPU, sidebar open', unit: 'ms/min', warn: 1.3 },
  { scenario: 'sidebarOpen', name: 'extensionMainThreadCpu', group: 'extension', title: 'CPU (main thread)', label: 'Extension main thread CPU, sidebar open', unit: 'ms/min', warn: 1.3 },
  { scenario: 'sidebarOpen', name: 'extensionMemory', group: 'extension', title: 'Memory (whole process)', label: 'Extension process memory, sidebar open', unit: 'MB', warn: 1.2 },
  // The pages of the extension only use a few MB, so smaller differences
  // already matter.
  { scenario: 'sidebarOpen', name: 'pagesMemory', group: 'extension', title: 'Memory (extension pages)', label: 'Extension pages memory, sidebar open', unit: 'MB', warn: 1.2, minDifference: 1 },
  // Only warn for now, as the number of DOM changes also grows with new
  // features of the sidebar.
  { scenario: 'sidebarOpen', name: 'domMutations', group: 'extension', title: 'DOM changes (sidebar)', label: 'DOM changes of the sidebar', unit: '/min', warn: 1.2, counter: true },
  { scenario: 'sidebarOpen', name: 'ipcMessages', group: 'extension', title: 'IPC messages (main thread)', label: 'IPC messages of the extension main thread, sidebar open', unit: '/min', warn: 1.2, fail: 1.5, counter: true },
  { scenario: 'sidebarOpen', name: 'parentCpu', group: 'parent', title: 'CPU (all threads)', label: 'Parent process CPU, sidebar open', unit: 'ms/min', warn: 1.3 },
  // On macOS the CPU time of the same work varies up to 2x between runs with
  // the sidebar closed, as the updates only cause a short activity each,
  // which macOS seems to run on slower cores, or at a lower clock speed. The
  // number of IPC messages shows if the work changed.
  { scenario: 'sidebarClosed', name: 'extensionCpu', group: 'extension', title: 'CPU (all threads)', label: 'Extension process CPU, sidebar closed', unit: 'ms/min', warn: 1.3, unstableOn: ['darwin'] },
  { scenario: 'sidebarClosed', name: 'extensionMainThreadCpu', group: 'extension', title: 'CPU (main thread)', label: 'Extension main thread CPU, sidebar closed', unit: 'ms/min', warn: 1.3, unstableOn: ['darwin'] },
  { scenario: 'sidebarClosed', name: 'extensionMemory', group: 'extension', title: 'Memory (whole process)', label: 'Extension process memory, sidebar closed', unit: 'MB', warn: 1.2 },
  { scenario: 'sidebarClosed', name: 'pagesMemory', group: 'extension', title: 'Memory (extension pages)', label: 'Extension pages memory, sidebar closed', unit: 'MB', warn: 1.2, minDifference: 1 },
  { scenario: 'sidebarClosed', name: 'ipcMessages', group: 'extension', title: 'IPC messages (main thread)', label: 'IPC messages of the extension main thread, sidebar closed', unit: '/min', warn: 1.2, fail: 1.5, counter: true },
  { scenario: 'sidebarClosed', name: 'parentCpu', group: 'parent', title: 'CPU (all threads)', label: 'Parent process CPU, sidebar closed', unit: 'ms/min', warn: 1.3, unstableOn: ['darwin'] },
];

// Titles of the processes, under which the report lists their metrics.
const GROUPS = {
  extension: 'Extension process',
  parent: 'Parent process',
};

// Titles of the scenarios, which the report shows side by side.
const SCENARIOS = {
  sidebarOpen: 'Sidebar open',
  sidebarClosed: 'Sidebar closed',
};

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
 * @returns {{ markdown: string, text: string, failed: boolean, broken: boolean, metrics: Array }}
 *     "markdown" is for GitHub, which renders the table as HTML to group the
 *     columns by scenario, and "text" for the console. "failed" is set for a
 *     regression of the IPC messages or if the sidebar or the background page
 *     didn't update, and "broken" only for the latter.
 */
export function createReport(results, info) {
  const hasBase = results.base?.length > 0;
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
  }

  const table = createTable(metrics, hasBase);
  const runs = results.head.length;
  const lines = table => [
    `## PerfChaser performance (${info.platform})`,
    '',
    `Median of ${runs} run${runs == 1 ? '' : 's'} per revision, ${info.seconds} s per scenario, ` +
      `${info.tabs} tabs with 2 cross-origin frames each, update interval of ${info.interval} s.` +
      (hasBase ? ' Units: CPU in ms per minute, memory in MB, counters per minute.' : ''),
    '',
    table,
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

  return {
    markdown: lines(renderHtml(table)),
    text: lines(renderText(table)),
    failed,
    broken,
    metrics,
  };
}

/**
 * Arrange the metrics as table with a row per metric and a group of columns
 * per scenario, as most metrics are measured in both. The rows are grouped by
 * process, each with a heading.
 */
function createTable(metrics, hasBase) {
  const scenarios = Object.keys(SCENARIOS);
  const columns = hasBase ? ['Base', 'Head', 'Ratio', ''] : ['Value'];
  const rows = new Map();
  for (const metric of metrics) {
    const key = `${metric.group}: ${metric.title}`;
    if (!rows.has(key)) {
      rows.set(key, { group: metric.group, label: metric.title, cells: {} });
    }
    rows.get(key).cells[metric.scenario] = hasBase
      ? [
          format(metric.base),
          format(metric.head),
          metric.ratio == null ? '–' : metric.ratio.toFixed(2) + '×',
          metric.status,
        ]
      : [`${format(metric.head)} ${metric.unit}${metric.status ? ` ${metric.status}` : ''}`];
  }
  // Metrics which are not measured in a scenario.
  const missing = columns.map((column, index) => index < columns.length - 1 || !hasBase ? '–' : '');
  return {
    scenarios: scenarios.map(scenario => SCENARIOS[scenario]),
    columns,
    rows: Object.keys(GROUPS).flatMap(group => {
      const groupRows = [...rows.values()].filter(row => row.group == group);
      return groupRows.length
        ? [
            { heading: GROUPS[group] },
            ...groupRows.map(({ label, cells }) => ({
              label,
              cells: scenarios.flatMap(scenario => cells[scenario] ?? missing),
            })),
          ]
        : [];
    }),
  };
}

// An HTML table, which GitHub renders as part of Markdown, as Markdown tables
// cannot have cells which span several columns.
function renderHtml({ scenarios, columns, rows }) {
  const escape = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const grouped = columns.length > 1;
  const header = grouped
    ? [
        '<tr><th rowspan="2" align="left">Metric</th>' +
          scenarios.map(title => `<th colspan="${columns.length}">${title}</th>`).join('') +
          '</tr>',
        '<tr>' + scenarios.map(() => columns.map(column => `<th>${column}</th>`).join('')).join('') +
          '</tr>',
      ]
    : ['<tr><th align="left">Metric</th>' +
        scenarios.map(title => `<th>${title}</th>`).join('') + '</tr>'];
  const span = 1 + scenarios.length * columns.length;
  const body = rows.map(({ heading, label, cells }) => heading
    ? `<tr><th colspan="${span}" align="left">${escape(heading)}</th></tr>`
    : `<tr><td>${escape(label)}</td>` +
        cells.map(cell => `<td align="right">${escape(cell)}</td>`).join('') + '</tr>');
  return ['<table>', '<thead>', ...header, '</thead>', '<tbody>', ...body, '</tbody>', '</table>']
    .join('\n');
}

// A plain text table with aligned columns for the console, with the title of
// each scenario above its columns, and the metrics indented below the
// heading of their process.
function renderText({ scenarios, columns, rows }) {
  // Emojis take two columns in most terminals, and their variation selector
  // none.
  const width = text => [...text].reduce((sum, char) =>
    sum + (char == '\uFE0F' ? 0 : /\p{Extended_Pictographic}/u.test(char) ? 2 : 1), 0);
  const lines = [
    ['Metric', ...scenarios.flatMap(() => columns)],
    ...rows.map(({ heading, label, cells }) =>
      heading ? heading : [`  ${label}`, ...cells]),
  ];
  const tableLines = lines.filter(line => Array.isArray(line));
  const widths = lines[0].map((_, index) =>
    Math.max(...tableLines.map(line => width(line[index]))));
  // The columns of a scenario have to be as wide as its title.
  const separator = '  ';
  scenarios.forEach((title, group) => {
    const first = 1 + group * columns.length;
    const groupWidths = widths.slice(first, first + columns.length);
    const total = groupWidths.reduce((sum, value) => sum + value, 0) +
      separator.length * (columns.length - 1);
    widths[first + columns.length - 1] += Math.max(0, width(title) - total);
  });

  const render = line => typeof line == 'string' ? line : line.map((text, index) => {
    const space = ' '.repeat(widths[index] - width(text));
    return index == 0 ? text + space : space + text;
  }).join(separator).trimEnd();

  let titles = ' '.repeat(widths[0]);
  scenarios.forEach((title, group) => {
    const first = 1 + group * columns.length;
    const offset = widths.slice(0, first).reduce((sum, value) => sum + value, 0) +
      separator.length * first;
    titles = titles.padEnd(offset) + title;
  });
  return [titles, ...lines.map(render)].join('\n');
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
