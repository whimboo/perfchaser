/**
 * Takes the screenshots of one revision of the extension.
 *
 * The sidebar is loaded in a tab of a fixed size, its connection to the
 * background page gets closed, and it then gets the fixed data of
 * fixture.mjs, so that the screenshots only change when the user interface
 * changes.
 */

import fs from 'fs';
import path from 'path';
import FirefoxExtensionHelper from '../helpers/firefox-extension.js';
import {
  ACTIVE_TAB_ID, ACTIVE_TAB_PIDS, CPU_COUNT, SELECTED_PID, getUpdate,
} from './fixture.mjs';

// Size of the page, which is about the size of a sidebar.
export const WIDTH = 420;
export const HEIGHT = 760;

export const THEMES = ['light', 'dark'];

// The views to take a screenshot of. Each view starts with a newly loaded
// sidebar, which is set up with the fixed data and the given selection.
export const VIEWS = [
  {
    name: 'processes',
    title: 'Processes and pages',
    selection: [],
  },
  {
    name: 'selection',
    title: 'Selected process',
    selection: [SELECTED_PID],
  },
  {
    name: 'threads',
    title: 'Threads of the selected process',
    selection: [SELECTED_PID],
    async show(driver) {
      await driver.executeScript(
        'document.querySelector(".tablinks[name=threads]").click();');
    },
  },
  {
    name: 'options',
    title: 'Options',
    selection: [],
    async show(driver) {
      await driver.executeAsyncScript(`
        const done = arguments[0];
        const frame = document.getElementById("options-frame");
        document.getElementById("options-button").click();
        // The options get loaded when the panel is shown for the first time.
        const end = Date.now() + 10000;
        (function check() {
          const doc = frame.contentDocument;
          if (doc?.readyState == "complete" && doc.body?.childElementCount) {
            done();
          } else if (Date.now() > end) {
            done();
          } else {
            setTimeout(check, 50);
          }
        })();
      `);
    },
  },
];

// Avoids differences caused by animations, transitions, the text cursor, and
// the time when the screenshot gets taken.
const STABLE_STYLE = `
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    caret-color: transparent !important;
  }
`;

// Values of layout.css.prefers-color-scheme.content-override.
const COLOR_SCHEMES = { dark: 0, light: 1 };

async function setPrefs(driver, prefs) {
  await driver.setContext('chrome');
  try {
    await driver.executeScript(`
      for (const [name, value] of Object.entries(arguments[0])) {
        Services.prefs.setIntPref(name, value);
      }
    `, prefs);
  } finally {
    await driver.setContext('content');
  }
}

// Resize the window, so that the page has the given size.
async function setPageSize(driver, width, height) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const [innerWidth, innerHeight] = await driver.executeScript(
      'return [window.innerWidth, window.innerHeight];');
    if (innerWidth == width && innerHeight == height) {
      return;
    }
    const rect = await driver.manage().window().getRect();
    await driver.manage().window().setRect({
      width: rect.width + width - innerWidth,
      height: rect.height + height - innerHeight,
    });
  }
  const size = await driver.executeScript(
    'return `${window.innerWidth}x${window.innerHeight}`;');
  throw new Error(`The page has a size of ${size} instead of ${width}x${height}`);
}

// Load the sidebar, and set it up with the fixed data instead of the data
// of the background page.
async function loadSidebar(driver, url, selection) {
  await driver.get(url);
  const error = await driver.executeAsyncScript(`
    const [update, cpuCount, activeTabId, activePids, selection, style, done] = arguments;
    (async () => {
      // Wait until the sidebar is connected to the background page, which
      // happens at the end of its initialization.
      const end = Date.now() + 10000;
      while (!window.backgroundPort) {
        if (Date.now() > end) {
          throw new Error("The sidebar didn't connect to the background page");
        }
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      // Disconnecting from this side doesn't reconnect.
      window.backgroundPort.disconnect();
      window.backgroundPort = null;

      // Values of the machine and the browser.
      window.cpuCount = cpuCount;
      window.historyChartHeighRatio = window.historyChartHeight / cpuCount / 100;
      document.getElementById("cpu-count").textContent = cpuCount + " cores";
      window.activeTabId = activeTabId;
      window.processesActiveTab = activePids;

      const element = document.createElement("style");
      element.textContent = style;
      document.head.append(element);

      window.selectedProcesses = selection;
      window.handleUpdate(update);
    })().then(() => done(null), error => done(String(error)));
  `, getUpdate(selection), CPU_COUNT, ACTIVE_TAB_ID, ACTIVE_TAB_PIDS,
  selection, STABLE_STYLE);
  if (error) {
    throw new Error(error);
  }
}

// Wait until the page has been rendered, also within frames.
async function waitForRendering(driver) {
  await driver.executeAsyncScript(`
    const [style, done] = arguments;
    (async () => {
      for (const frame of document.querySelectorAll("iframe")) {
        const doc = frame.contentDocument;
        if (doc?.head && !doc.getElementById("stable-style")) {
          const element = doc.createElement("style");
          element.id = "stable-style";
          element.textContent = style;
          doc.head.append(element);
        }
      }
      await document.fonts.ready;
      // Flush the layout. Animation frames aren't used, as they don't run
      // while the window is hidden by other windows.
      document.documentElement.getBoundingClientRect();
      await new Promise(resolve => setTimeout(resolve, 250));
    })().then(done, done);
  `, STABLE_STYLE);
}

/**
 * Take the screenshots of the extension in the given directory.
 *
 * @param {object} options
 * @param {string} options.extensionPath
 *     Directory of the extension.
 * @param {string} options.outputDir
 *     Directory to write the screenshots to, as <view>-<theme>.png.
 *
 * @returns {Promise<object>}
 *     The version of Firefox, and the errors per screenshot name for the
 *     screenshots which couldn't be taken.
 */
export async function capture({ extensionPath, outputDir }) {
  fs.mkdirSync(outputDir, { recursive: true });
  const errors = {};

  // Headless, as the size of the page isn't limited by the size of the
  // screen then, which is too small on some runners of GitHub Actions.
  const helper = new FirefoxExtensionHelper({ extensionPath, verbose: false, headless: true });
  const driver = await helper.init();
  const capabilities = await driver.getCapabilities();
  const firefox = `Firefox ${capabilities.get('browserVersion')}`;
  try {
    // Classic scrollbars, as overlay scrollbars get shown and hidden.
    await setPrefs(driver, { 'ui.useOverlayScrollbars': 0 });
    await driver.get(helper.sidebarUrl);
    await setPageSize(driver, WIDTH, HEIGHT);

    for (const theme of THEMES) {
      await setPrefs(driver, {
        'layout.css.prefers-color-scheme.content-override': COLOR_SCHEMES[theme],
      });
      for (const view of VIEWS) {
        const name = `${view.name}-${theme}`;
        try {
          await loadSidebar(driver, helper.sidebarUrl, view.selection);
          await view.show?.(driver);
          await waitForRendering(driver);
          const image = await driver.takeScreenshot();
          fs.writeFileSync(path.join(outputDir, `${name}.png`), image, 'base64');
        } catch (error) {
          errors[name] = error.message.split('\n')[0];
          console.error(`Screenshot ${name} failed: ${error.message}`);
        }
      }
    }
  } finally {
    await helper.quit();
  }
  return { firefox, errors };
}
