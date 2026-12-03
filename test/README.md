# PerfChaser Test Suite

Automated tests for the PerfChaser Firefox extension using Selenium WebDriver and Mocha.

## Prerequisites

- Node.js v16+
- **Firefox Nightly** (or Firefox Developer Edition required for WebExtension Experiments)
  - The test suite automatically detects and uses Firefox Nightly
  - Download from: https://www.mozilla.org/firefox/nightly/
  - Tests automatically start Firefox with `-remote-allow-system-access` flag for WebDriver access

## Installation

```bash
npm install
```

## Running Tests

### Run all tests

```bash
npm test
```

This will:
1. Build the extension (`perfchaser.xpi`)
2. Launch Firefox with the extension installed
3. Run all test specs in `test/specs/`

### Run tests in watch mode

```bash
npm run test:watch
```

Note: You'll need to build the extension first (`npm run build`)

### Run specific test file

```bash
npx mocha --config test/.mocharc.json test/specs/basic.test.js
```

### Debug tests with Node.js debugger

```bash
npm run test:debug
```

This will pause execution at the start. You can then:

**Option 1: Use Chrome DevTools**
1. Open `chrome://inspect` in Chrome/Chromium
2. Click "Open dedicated DevTools for Node"
3. Set breakpoints and resume execution

**Option 2: Use your IDE**
- **VS Code**: The debugger will automatically attach if configured
- **WebStorm/IntelliJ**: Create a Node.js debug configuration pointing to mocha

**Option 3: Debug Firefox extension itself**
To debug the extension code running in Firefox (not the test code):
1. Run tests normally: `npm test`
2. When Firefox launches, open Browser Console: `Cmd+Shift+J` (macOS) or `Ctrl+Shift+J` (Linux/Windows)
3. Use `console.log()` in your extension code
4. Or open Firefox DevTools on the extension pages (sidebar.html, options.html)

## Performance Tests

The performance tests in `test/perf/` measure the extension from the outside,
so that any revision can be measured and compared with another one, even when
its implementation changed:

- The CPU time of the extension process, its main thread, and the parent
  process, and the memory of the extension process.
- The memory of the pages of the extension itself, e.g. its background page
  and sidebar, as reported in about:memory.
- The number of DOM changes of the sidebar, and the number of IPC messages of
  the main thread of the extension process with the sidebar open and closed.
  Unlike the CPU time, they show changes of the work independent of how fast
  the CPU runs it.

Each run opens 20 tabs with two cross-origin frames each, sets the update
interval to 1 second, and measures with the sidebar open and closed. Like the
functional tests they need Firefox Nightly, which is detected automatically,
or can be set via the `FIREFOX_BINARY` environment variable.

```bash
# Measure the extension in src/
npm run test:perf

# Compare with another revision, e.g. a checkout of the master branch
git worktree add ../perfchaser-master master
npm run test:perf -- --base ../perfchaser-master/src
```

A run takes about 2 minutes per revision, so comparing two revisions with
the default of 3 runs each takes about 13 minutes. For quick local checks, a
shorter update interval gives the same number of updates in less time:

```bash
npm run test:perf -- --base ../perfchaser-master/src --interval 0.25 --seconds 10
```

### Options

| Option | Description |
|---|---|
| `--head <dir>` | Extension to measure (default: `src`) |
| `--base <dir>` | Extension to compare with, e.g. a checkout of another branch |
| `--runs <n>` | Runs per revision (default: 3). Revisions are run alternately. |
| `--seconds <n>` | Duration of each scenario in seconds (default: 30) |
| `--interval <s>` | Update interval of the extension in seconds (default: 1). Shorter intervals, e.g. `0.25`, give more updates per scenario for quick local checks, but aren't realistic, so their results can't be compared with the default. |
| `--json <file>` | Write the raw results and the report as JSON |
| `--summary <file>` | Append the Markdown report to a file |
| `--benchmark <file>` | Write the results of the head revision in the format of [github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), to store them over time |
| `--fail-on-regression` | Exit with an error if the IPC messages regressed |

### Results

The results are printed as a table with a row per metric, grouped by the
process it belongs to, and the scenarios with the sidebar open and closed side
by side. For each it shows the median
of all runs, the ratio of head to base, and a status. The report for GitHub
(`--summary`, and the comment on pull requests) uses an HTML table, so that
the title of each scenario can span its columns. The status means:

- ✅ no significant change
- ⚠️ possible regression: timings vary between runs, and the DOM changes also
  grow with new features of the sidebar, so these only warn for now
- ℹ️ higher, but the metric is not reliable on this platform, so it doesn't
  warn. On macOS the CPU time with the sidebar closed varies up to 2× between
  runs for the same work, as each update only causes a short activity, which
  macOS seems to run on slower cores, or at a lower clock speed. The IPC
  messages of that scenario show whether the work changed.
- ❌ regression of the IPC messages, which fails with `--fail-on-regression`
- ❌ the DOM changes or IPC messages dropped to zero or below 10 % of the
  base, which means that the sidebar or the background page didn't update,
  e.g. because of an error. This always fails, and the results are not stored.

### GitHub Actions

The "Performance" workflow runs for each pull request which changes the
extension, the performance tests, or the test helper, and compares it with
its base branch. The table can be found in the summary of the workflow run,
and the raw results are uploaded as artifact.

By default it only runs on Linux. To also run it on macOS and Windows, add the
`perf-all-platforms` label to the pull request, which runs all platforms for
each push while the label is set, or start the workflow manually via "Run
workflow", which also allows to select another revision to compare with.

For pull requests from branches of this repository the report is also posted
as a comment, which gets updated with each run. It links to the charts of
the stored results, to see how the values usually vary on that platform.

### Stored results

Changes of the `master` branch, and a weekly run on Mondays to also notice
changes of Firefox Nightly, are measured on all platforms (Linux, macOS, and
Windows). The separate "Store performance results" workflow then stores the
results on the `gh-pages` branch in `perf/`, together with the values of all
runs and the environment (Firefox build, CPU, and runner image). They show the
results over time, e.g. to notice gradual regressions which are too
small to be noticed in a single pull request, and the run-to-run variance,
which can be used to calibrate the thresholds later on.

The charts are available at <https://whimboo.github.io/perfchaser/perf/>,
with one chart per metric and one line per platform. The page comes from
`test/perf/charts.html`, which the workflow copies to the `gh-pages` branch
after storing results, or right away when only the page changed.
To check changes of it locally, put it next to a `data.js` file from the
`gh-pages` branch and open it in Firefox.

Pull requests are not compared with the stored results, as the hardware of
the runners and the Firefox builds differ between runs. Measuring the base
branch in the same job is more reliable.

## Screenshots

The screenshot tests in `test/visual/` show how the sidebar looks in light
and dark mode, and compare it with another revision, to notice unintended
changes of the user interface:

- Processes and pages, without a selection
- A selected process, with its pages
- The threads of the selected process
- The options

For screenshots which only change when the user interface changes, the
sidebar is loaded in a tab of 420x760 pixels in a headless Firefox, which
isn't limited by the size of the screen, disconnected from the
background page, and gets fixed data instead (see `test/visual/fixture.mjs`).
Animations, transitions, and the text cursor are turned off.

```bash
# Take the screenshots of the extension in src/
npm run test:visual

# Compare with another revision, e.g. a checkout of the master branch
git worktree add ../perfchaser-master master
npm run test:visual -- --base ../perfchaser-master/src
```

This takes less than a minute. Open `visual-results/index.html` to view the
screenshots of both revisions and their differences side by side. By default
only the screenshots with differences are shown.

### Comparison

Both revisions are captured with the same browser on the same machine, so
their screenshots are expected to be identical, and no differences are
tolerated, not even of single pixels. Each screenshot gets one of these
states:

- ✅ unchanged
- 🔍 changed: the number of changed pixels, and the area which contains them
- ⚠️ unstable: the base revision gets captured twice, before and after the
  head revision, and its two screenshots differ. So differences to the head
  might not be caused by the changes.
- ❌ failed: the screenshot couldn't be taken

Only screenshots which couldn't be taken fail, as differences are expected
when the user interface changes. As the screenshots differ between platforms,
e.g. because of the fonts, they are only compared within the same run, and
not stored.

| Option | Description |
|---|---|
| `--head <dir>` | Extension to take the screenshots of (default: `src`) |
| `--base <dir>` | Extension to compare with. Without it, only the screenshots of the head are taken. |
| `--output <dir>` | Directory for the screenshots, `report.json`, and `index.html` (default: `visual-results`) |
| `--summary <file>` | Append the Markdown report to a file |

The "Screenshots" workflow runs for each pull request which changes the
extension, the screenshot tests, or the test helper, on Linux, macOS, and
Windows, and compares the screenshots with the base branch. The results are
in the summary of the run, and all screenshots are uploaded as an artifact
per platform, together with the page to compare them. When there are
differences, a comment on the pull request lists them with links to the
artifacts, and gets updated with each run.

## Writing Tests

### Basic structure

```javascript
import FirefoxExtensionHelper from '../helpers/firefox-extension.js';
import { By } from 'selenium-webdriver';

describe('My Feature', function() {
  let helper, driver;

  before(async function() {
    helper = new FirefoxExtensionHelper();
    driver = await helper.init();
  });

  after(async function() {
    await helper.quit();
  });

  it('should test something', async function() {
    await driver.get(helper.sidebarUrl);
    const element = await driver.findElement(By.css('#my-element'));
    // assertions...
  });
});
```

### Available helper methods

- `helper.init()` - Initialize Firefox with extension loaded
- `helper.sidebarUrl` - URL of the sidebar page
- `helper.optionsUrl` - URL of the options page
- `helper.takeScreenshot(name)` - Capture screenshot for debugging
- `helper.quit()` - Close browser and cleanup

## Troubleshooting

### "Extension not found" error

Run `npm run build` to create the XPI file.

### Tests timeout

- Increase timeout in `test/.mocharc.json`
- Ensure Firefox Nightly/Developer Edition is installed
- Check that extension loaded correctly (look for errors in test output)

### Firefox Nightly not found

The test helper automatically detects Firefox Nightly in common installation locations:

**macOS:**
- `/Applications/Firefox Nightly.app/Contents/MacOS/firefox`
- `~/Applications/Firefox Nightly.app/Contents/MacOS/firefox`

**Linux:**
- `/usr/bin/firefox-nightly`
- `/usr/local/bin/firefox-nightly`
- `/opt/firefox-nightly/firefox`
- `~/.local/bin/firefox-nightly`

**Windows:**
- `C:\Program Files\Firefox Nightly\firefox.exe`
- `C:\Program Files (x86)\Firefox Nightly\firefox.exe`
- `%LOCALAPPDATA%\Firefox Nightly\firefox.exe`

If Firefox Nightly is installed elsewhere, set the `FIREFOX_BINARY` environment variable:

```bash
# macOS/Linux
export FIREFOX_BINARY=/path/to/firefox-nightly
npm test

# Windows
set FIREFOX_BINARY=C:\path\to\firefox.exe
npm test
```

## Project Structure

```text
test/
├── helpers/
│   └── firefox-extension.js   # WebDriver setup and utilities
├── specs/
│   └── basic.test.js          # Test specifications
├── screenshots/               # Debug screenshots (auto-created)
├── .mocharc.json              # Mocha configuration
├── .gitignore                 # Ignore test artifacts
└── README.md                  # This file
```

## Selenium WebDriver Resources

- [Selenium WebDriver Documentation](https://www.selenium.dev/documentation/webdriver/)
- [selenium-webdriver npm package](https://www.npmjs.com/package/selenium-webdriver)
- [Mocha Documentation](https://mochajs.org/)
