import { Builder } from 'selenium-webdriver';
import firefox from 'selenium-webdriver/firefox.js';
import { ServiceBuilder } from 'selenium-webdriver/firefox.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import fxRunner from 'fx-runner/lib/utils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '../..');
const EXTENSION_PATH = path.join(PROJECT_ROOT, 'src');

/**
 * Helper class for managing Firefox WebDriver with PerfChaser extension loaded
 */
class FirefoxExtensionHelper {
  #baseUrl;
  #driver;
  #extensionId;
  #extensionPath;
  #headless;
  #internalId;
  #verbose;

  /**
   * @param {object=} options
   * @param {string=} options.extensionPath
   *     Directory of the extension to install, by default the src folder of
   *     this repository. Used e.g. to compare different revisions.
   * @param {boolean=} options.verbose
   *     Whether geckodriver and Marionette should log verbosely. Performance
   *     tests turn it off, as trace logging adds work to Firefox.
   * @param {boolean=} options.headless
   *     Whether to start Firefox in headless mode, which isn't limited by
   *     the size of the screen, e.g. for screenshots of a fixed size.
   */
  constructor({ extensionPath = EXTENSION_PATH, verbose = true, headless = false } = {}) {
    this.#extensionId = 'perfchaser@hskupin.info';
    this.#extensionPath = extensionPath;
    this.#headless = headless;
    this.#verbose = verbose;

    this.#baseUrl = null;
    this.#driver = null;
    this.#internalId = null;
  }

  get internalId() {
    return this.#internalId;
  }

  get optionsUrl() {
    if (!this.#driver) {
      throw new Error(`No driver created yet`);
    }

    return `${this.#baseUrl}/options.html`;
  }

  get sidebarUrl() {
    if (!this.#driver) {
      throw new Error(`No driver created yet`);
    }

    return `${this.#baseUrl}/sidebar.html`;
  }

  /**
   * Detect Firefox Nightly binary path using fx-runner utilities.
   *
   * @returns {Promise<string|null>}
   *     Promise that resolves to Firefox Nightly binary,
   *     or null if not found.
   */
  async detectFirefoxNightly() {
    try {
      const firefoxPath = await fxRunner.normalizeBinary('nightly');

      // Verify the binary exists
      if (firefoxPath && fs.existsSync(firefoxPath)) {
        return firefoxPath;
      }

      return null;
    } catch (error) {
      // If fx-runner cannot find Firefox Nightly, return null
      console.debug(`fx-runner could not find Firefox Nightly: ${error.message}`);
      return null;
    }
  }

  /**
   * Initialize Firefox WebDriver with extension loaded
   *
   * @returns {Promise<WebDriver>}
   *     The WebDriver instance
   */
  async init() {
    // Verify extension source directory exists
    if (!fs.existsSync(this.#extensionPath)) {
      throw new Error(
        `Extension source directory not found: ${this.#extensionPath}`
      );
    }

    // Configure Firefox options
    const options = new firefox.Options();

    // Set Firefox preferences required for WebExtension Experiments
    options.setPreference('extensions.experiments.enabled', true);
    options.setPreference('xpinstall.signatures.required', false);

    if (this.#headless) {
      options.addArguments('-headless');
    }

    // Use Firefox Nightly by default (required for WebExtension Experiments)
    // Can be overridden with FIREFOX_BINARY environment variable
    const firefoxBinary = process.env.FIREFOX_BINARY || await this.detectFirefoxNightly();

    if (firefoxBinary) {
      console.log(`Using Firefox binary: ${firefoxBinary}`);
      options.setBinary(firefoxBinary);
    } else {
      console.warn('Warning: Firefox Nightly not found. Falling back to default Firefox.');
      console.warn('Tests may fail if default Firefox does not support WebExtension Experiments.');
      console.warn('Set FIREFOX_BINARY environment variable to specify Firefox Nightly path.');
    }

    // Configure geckodriver service to output logs to console
    const service = new ServiceBuilder()
      // Allow remote system access via environment variable, which geckodriver
      // passes on to the launched Firefox process.
      .setEnvironment({ ...process.env, MOZ_REMOTE_ALLOW_SYSTEM_ACCESS: '1' })
      // Pipe geckodriver output to console, with trace-level logging if
      // verbose.
      .setStdio(this.#verbose ? 'inherit' : 'ignore')
      .enableVerboseLogging(this.#verbose);

    // Build WebDriver instance
    this.#driver = await new Builder()
      .forBrowser('firefox')
      .setFirefoxOptions(options)
      .setFirefoxService(service)
      .build();

    // Temporary install the extension
    await this.#driver.installAddon(this.#extensionPath, true);
    
    // Initialize internal states
    this.#internalId = await this.#getInternalUUID();
    this.#baseUrl = `moz-extension://${this.#internalId}/content`;

    return this.#driver;
  }

  /**
   * Open the sidebar of the extension in the current browser window, and wait
   * until it is visible and its page has been loaded.
   *
   * @param {number=} timeout
   *     Time in milliseconds to wait for the sidebar.
   */
  async openSidebar(timeout = 10000) {
    await this.#setSidebarVisible(true, timeout);
  }

  /**
   * Close the sidebar of the extension in the current browser window, and
   * wait until it is hidden.
   *
   * @param {number=} timeout
   *     Time in milliseconds to wait for the sidebar.
   */
  async closeSidebar(timeout = 10000) {
    await this.#setSidebarVisible(false, timeout);
  }

  async #setSidebarVisible(visible, timeout) {
    const sidebarId = this.#extensionId.replace(/[^a-z0-9_-]/gi, '_') +
      '-sidebar-action';

    await this.#driver.setContext('chrome');
    try {
      const state = await this.#driver.executeAsyncScript(`
        const [sidebarId, visible, timeout, done] = arguments;
        (async () => {
          if (visible) {
            await SidebarController.show(sidebarId);
          } else if (SidebarController.isOpen) {
            SidebarController.hide();
          }

          // Check the DOM, as the sidebar might not have been updated yet,
          // e.g. the page of the extension is still loading when show()
          // resolves.
          const isDone = () => {
            const box = document.getElementById("sidebar-box");
            if (!visible) {
              return !box.checkVisibility();
            }
            const browser = document.getElementById("sidebar")
              ?.contentDocument?.querySelector("browser");
            return box.checkVisibility() &&
              SidebarController.currentID == sidebarId &&
              !!browser?.currentURI?.spec.endsWith("/content/sidebar.html") &&
              !browser.webProgress?.isLoadingDocument;
          };

          const end = Date.now() + timeout;
          while (!isDone()) {
            if (Date.now() > end) {
              done({ error: "Timed out waiting for the sidebar to be " +
                (visible ? "shown" : "hidden") });
              return;
            }
            await new Promise(resolve => setTimeout(resolve, 100));
          }
          done({});
        })().catch(error => done({ error: String(error) }));
      `, sidebarId, visible, timeout);

      if (state.error) {
        throw new Error(state.error);
      }
    } finally {
      await this.#driver.setContext('content');
    }
  }

  /**
   * Take screenshot for debugging.
   *
   * @param {string} name - Name for the screenshot file
   */
  async takeScreenshot(name) {
    const screenshotDir = path.join(PROJECT_ROOT, 'test', 'screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '');
    const filename = path.join(screenshotDir, `${name}-${timestamp}.png`);

    const image = await this.#driver.takeScreenshot();
    fs.writeFileSync(filename, image, 'base64');
    console.log(`Screenshot saved: ${filename}`);
  }

  /**
   * Sets up a MutationObserver on the process table to track updates
   * Initializes window.__updateCount and window.__updateTimestamps
   */
  async setupTableObserver() {
    await this.#driver.executeScript(`
      window.__updateCount = 0;
      window.__updateTimestamps = [];
      const tbody = document.getElementById('tbody-processes');
      const observer = new MutationObserver((mutations) => {
        if (mutations.length > 0) {
          window.__updateCount++;
          window.__updateTimestamps.push(Date.now());
        }
      });
      observer.observe(tbody, {
        childList: true,
        subtree: true,
        characterData: true
      });
    `);
  }

  /**
   * Cleanup - quit driver
   */
  async quit() {
    if (this.#driver) {
      await this.#driver.quit();

      this.#driver = null;
    }
  }

  /**
   * Get internal extension UUID from Firefox.
   *
   * @returns {Promise<string>}
   *     Promise that resolves to the internal UUID.
   */
  async #getInternalUUID() {
    let uuid;

    // Execute script in browser context to find extension UUID
    await this.#driver.setContext('chrome');
    try {
      uuid = await this.#driver.executeScript(`
        const { ExtensionParent } =
          ChromeUtils.importESModule("resource://gre/modules/ExtensionParent.sys.mjs");

        const extension = ExtensionParent.GlobalManager.getExtension('${this.#extensionId}');
        if (extension) {
          return extension.uuid;
        } else {
          throw new Error('Extension with id "${this.#extensionId}" not found');
        }
      `);
    } finally {
      await this.#driver.setContext('content');
    }

    if (!uuid) {
      throw new Error('Could not determine extension internal UUID');
    }

    return uuid;
  }
}

export default FirefoxExtensionHelper;
