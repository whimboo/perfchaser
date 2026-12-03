/**
 * Measures the performance of one revision of the extension.
 *
 * All metrics are measured from the outside, so that any revision of the
 * extension can be measured and compared, independent of its implementation.
 */

import http from 'http';
import FirefoxExtensionHelper from '../helpers/firefox-extension.js';

// Number of tabs to open, each with two cross-origin frames.
export const TAB_COUNT = 20;
// Default update interval of the extension in seconds, which is shorter than
// the default of the extension to get more updates, but still realistic.
export const DEFAULT_INTERVAL = 1;

/**
 * Start a web server for the tabs to load, which serves a page with two
 * cross-origin frames.
 *
 * @returns {Promise<http.Server>}
 */
export function startServer() {
  const server = http.createServer((request, response) => {
    response.setHeader('content-type', 'text/html');
    if (request.url.startsWith('/frame')) {
      response.end('<title>frame</title><p>frame</p>');
      return;
    }
    const port = server.address().port;
    response.end(`<title>Page ${request.url}</title><p>page</p>
      <iframe src="http://127.0.0.1:${port}/frame-a${request.url}"></iframe>
      <iframe src="http://[::1]:${port}/frame-b${request.url}"></iframe>`);
  });
  return new Promise(resolve => server.listen(0, '::', () => resolve(server)));
}

/**
 * Run all scenarios for the extension in the given directory.
 *
 * @param {object} options
 * @param {string} options.extensionPath
 *     Directory of the extension to measure.
 * @param {string} options.serverUrl
 *     URL of the web server started via startServer().
 * @param {number} options.seconds
 *     Duration of each scenario in seconds.
 * @param {number=} options.interval
 *     Update interval of the extension in seconds. Shorter intervals than the
 *     user interface allows result in more updates per scenario, but are not
 *     realistic, so the results cannot be compared with the default.
 *
 * @returns {Promise<object>}
 *     Metrics per scenario, normalized to one minute.
 */
export async function measure({
  extensionPath,
  serverUrl,
  seconds,
  interval = DEFAULT_INTERVAL,
}) {
  const helper = new FirefoxExtensionHelper({ extensionPath, verbose: false });
  const driver = await helper.init();
  const perMinute = value => value * 60 / seconds;
  // Time for the extension to get a few updates after a change, e.g. so that
  // they include newly loaded tabs.
  const settle = () => driver.sleep(Math.max(1500, interval * 2000));

  try {
    await driver.manage().setTimeouts({ script: (seconds + 60) * 1000 });
    // A narrow window, so that the sidebar page in the tab has about the
    // size of the sidebar.
    await driver.manage().window().setRect({ width: 500, height: 900 });

    // Setup via the sidebar page, which supports this message in all
    // revisions, and open the tabs in the background. Wait until all of them
    // have been loaded, including their frames, instead of a fixed time.
    await driver.get(helper.sidebarUrl);
    await driver.executeAsyncScript(`
      const [interval, url, count, done] = arguments;
      (async () => {
        await browser.runtime.sendMessage({
          name: "set-update-interval",
          interval,
        });
        const ids = [];
        for (let i = 0; i < count; i++) {
          const tab = await browser.tabs.create({
            url: url + "/" + i,
            active: false,
          });
          ids.push(tab.id);
        }
        const timeout = Date.now() + 30000;
        while (Date.now() < timeout) {
          const tabs = await Promise.all(ids.map(id => browser.tabs.get(id)));
          if (tabs.every(tab => tab.status == "complete")) {
            break;
          }
          await new Promise(resolve => setTimeout(resolve, 200));
        }
        done();
      })();
    `, interval, serverUrl, TAB_COUNT);

    // Only measure the sidebar page in the tab, which can be accessed by the
    // test, and not the sidebar of the browser window as well.
    await helper.closeSidebar();

    // Scenario: sidebar open, and the number of DOM changes caused by its
    // updates. The counts are stored in the session storage, as the scripts
    // run in separate sandboxes.
    await driver.executeScript(`
      sessionStorage.setItem("mutations", "0");
      const observer = new MutationObserver(records => {
        const count = parseInt(sessionStorage.getItem("mutations"));
        sessionStorage.setItem("mutations", String(count + records.length));
      });
      observer.observe(document, {
        attributes: true,
        characterData: true,
        childList: true,
        subtree: true,
      });
      // Keep the observer alive.
      window.perfObserver = observer;
    `);
    const sidebarOpen = await chrome(driver, () => measureCpu(driver, seconds));
    const mutations = await driver.executeScript(
      'return parseInt(sessionStorage.getItem("mutations"));'
    );
    sidebarOpen.domMutations = mutations;

    // Scenario: number of IPC messages of the main thread of the extension
    // process while the sidebar is open, via the profiler.
    const ipcMessages = await chrome(driver, () => countIpcMessages(driver, seconds));
    sidebarOpen.pagesMemory =
      await chrome(driver, () => measurePagesMemory(driver, helper.internalId));

    // Scenario: sidebar closed, only the background page runs.
    await driver.get('about:blank');
    await settle();
    const sidebarClosed = await chrome(driver, () => measureCpu(driver, seconds));
    sidebarClosed.pagesMemory =
      await chrome(driver, () => measurePagesMemory(driver, helper.internalId));
    // The number of IPC messages tells about the work of the background page,
    // independent of how fast the CPU runs it. On macOS the CPU time of the
    // updates varies a lot between runs with the sidebar closed, as they
    // only cause a short activity, see "unstableOn" in report.mjs. It's
    // measured separately, as the profiler adds CPU time itself.
    const closedIpcMessages =
      await chrome(driver, () => countIpcMessages(driver, seconds));

    // Metrics which are not available, e.g. on some platforms, stay null.
    const normalize = metrics => Object.fromEntries(
      Object.entries(metrics).map(([name, value]) =>
        [name, value == null || name.endsWith('Memory') ? value : perMinute(value)])
    );

    const capabilities = await driver.getCapabilities();
    return {
      firefoxVersion: capabilities.get('browserVersion'),
      firefoxBuildId: capabilities.get('moz:buildID'),
      sidebarOpen: { ...normalize(sidebarOpen), ipcMessages: perMinute(ipcMessages) },
      sidebarClosed: {
        ...normalize(sidebarClosed),
        ipcMessages: perMinute(closedIpcMessages),
      },
    };
  } finally {
    await helper.quit();
  }
}

// Run the given function in the chrome context.
async function chrome(driver, fn) {
  await driver.setContext('chrome');
  try {
    return await fn();
  } finally {
    await driver.setContext('content');
  }
}

// CPU time in ms used by the extension process, its main thread, and the
// parent process, and the memory of the extension process in MB.
function measureCpu(driver, seconds) {
  return driver.executeAsyncScript(`
    const [seconds, done] = arguments;
    (async () => {
      const snapshot = async () => {
        const info = await ChromeUtils.requestProcInfo(true);
        const ext = info.children.filter(child => child.type == "extension");
        // The thread names come from the operating system. On Linux the main
        // thread is named after the process, but has the id of the process,
        // on macOS it is named "MainThread". If it cannot be found, e.g. on
        // other platforms, the metric is not available.
        const mainThreads = ext.map(child =>
          child.threads.find(thread => thread.tid == child.pid) ??
          child.threads.find(thread => thread.name == "MainThread"));
        return {
          parent: info.cpuTime,
          ext: ext.reduce((sum, child) => sum + child.cpuTime, 0),
          extMain: mainThreads.every(Boolean)
            ? mainThreads.reduce((sum, thread) => sum + thread.cpuTime, 0)
            : null,
          extMemory: ext.reduce((sum, child) => sum + child.memory, 0),
        };
      };
      const before = await snapshot();
      await new Promise(resolve => setTimeout(resolve, seconds * 1000));
      const after = await snapshot();
      const ms = ns => ns / 1e6;
      done({
        extensionCpu: ms(after.ext - before.ext),
        extensionMainThreadCpu: after.extMain == null || before.extMain == null
          ? null
          : ms(after.extMain - before.extMain),
        parentCpu: ms(after.parent - before.parent),
        extensionMemory: after.extMemory / 1048576,
      });
    })();
  `, seconds);
}

// Memory in MB of the pages of the extension itself, e.g. its background page
// and sidebar, in contrast to the memory of the whole extension process, which
// is shared with other extensions. It's the sum of the "explicit" memory
// reports, as shown in about:memory, which belong to the extension, i.e.
// include its moz-extension: URL. The reports replace the slashes of URLs
// with backslashes.
function measurePagesMemory(driver, internalId) {
  return driver.executeAsyncScript(`
    const [internalId, done] = arguments;
    const manager = Cc["@mozilla.org/memory-reporter-manager;1"]
      .getService(Ci.nsIMemoryReporterManager);
    const url = "moz-extension:\\\\\\\\" + internalId + "\\\\";
    let bytes = 0;
    manager.getReports(
      (process, path, kind, units, amount) => {
        if (units == Ci.nsIMemoryReporter.UNITS_BYTES &&
            path.startsWith("explicit/") && path.includes(url)) {
          bytes += amount;
        }
      },
      null,
      () => done(bytes / 1048576),
      null,
      false
    );
  `, internalId);
}

// Number of IPC messages sent and received by the main thread of the
// extension process, recorded via the IPC markers of the profiler.
function countIpcMessages(driver, seconds) {
  return driver.executeAsyncScript(`
    const [seconds, done] = arguments;
    (async () => {
      const info = await ChromeUtils.requestProcInfo();
      const ext = info.children.find(child => child.type == "extension");
      Services.profiler.StartProfiler(
        1000000, 10, ["ipcmessages"], ["pid:" + ext.pid, "GeckoMain"]);
      await new Promise(resolve => setTimeout(resolve, seconds * 1000));
      const profile = await Services.profiler.getProfileDataAsync();
      Services.profiler.StopProfiler();

      let count = 0;
      for (const process of [profile, ...(profile.processes || [])]) {
        for (const thread of process.threads || []) {
          if (thread.name != "GeckoMain" || thread.pid != ext.pid) {
            continue;
          }
          const dataIndex = thread.markers.schema.data;
          for (const marker of thread.markers.data) {
            if (marker[dataIndex]?.type == "IPC") {
              count++;
            }
          }
        }
      }
      done(count);
    })();
  `, seconds);
}
