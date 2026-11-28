const lazy = {};

ChromeUtils.defineESModuleGetters(lazy, {
  E10SUtils: "resource://gre/modules/E10SUtils.sys.mjs",
});

let extensionContext;

// From: dom/chrome-webidl/ChromeUtils.webidl
const PROCESS_TYPES_MAP = {
  "browser": "main process",
  "preallocated": "web content (preallocated)",
  "privilegedabout": "privileged content",
  "rdd": "data decoder",
  "socket": "network",
  "web": "web content (shared)",
  "webIsolated": "web content",
};

// Favicons of tabs, with a key which changes whenever the icon of a tab
// changes. This allows the sidebar to only request icons when needed,
// instead of transferring them with each process update.
let tabIcons = {
  _cache: new WeakMap(),
  _nextKey: 1,

  /**
   * Get the favicon of a tab as data URI. Only icons which are available
   * as data URI are returned, so no network requests are necessary.
   */
  getIcon(nativeTab) {
    const image = nativeTab.image;
    if (!image) {
      return null;
    }
    if (image.startsWith("data:")) {
      return image;
    }
    if (image.startsWith("moz-remote-image:")) {
      // The URL global isn't available in this scope, so extract the
      // wrapped image from the query string manually.
      const query = image.slice(image.indexOf("?") + 1);
      const param = query.split("&").find(part => part.startsWith("url="));
      const url = param ? decodeURIComponent(param.slice(4)) : null;
      return url?.startsWith("data:") ? url : null;
    }
    // E.g. chrome:// icons cannot be loaded by extension pages.
    return null;
  },

  getKey(nativeTab) {
    let entry = this._cache.get(nativeTab);
    if (!entry || entry.image !== nativeTab.image) {
      let hasIcon = false;
      try {
        hasIcon = !!this.getIcon(nativeTab);
      } catch (e) {
        // Never fail the process update because of an icon.
        console.error("Failed to get the icon of a tab", e);
      }
      entry = {
        image: nativeTab.image,
        key: hasIcon ? this._nextKey++ : null,
      };
      this._cache.set(nativeTab, entry);
    }
    return entry.key;
  },
};

let tabFinder = {
  update() {
    // Outer window ids of top-level documents mapped to their browser.
    this._map = new Map();
    // Loaded browsers of tabs which might contain subframes.
    this._browsers = [];
    // Outer window ids of subframes mapped to the browser of their tab. Only
    // built on demand, see _mapSubframes().
    this._frameMap = null;

    for (let win of Services.wm.getEnumerator("navigator:browser")) {
      let tabbrowser = win.gBrowser;
      for (let browser of tabbrowser.browsers) {
        let id = browser.outerWindowID; // May be `null` if the browser isn't loaded yet
        if (id != null) {
          this._map.set(id, browser);
          this._browsers.push(browser);
        }
      }
      if (tabbrowser.preloadedBrowser) {
        let browser = tabbrowser.preloadedBrowser;
        if (browser.outerWindowID) {
          this._map.set(browser.outerWindowID, browser);
        }
      }
    }
  },

  /**
   * Map the documents of all subframes, including cross-origin frames
   * running in other processes, to the browser of their tab.
   *
   * To save resources this is only done once per update, and only when a
   * window cannot be found as top-level document of a tab.
   */
  _mapSubframes() {
    this._frameMap = new Map();

    for (const browser of this._browsers) {
      const topContext = browser.browsingContext;
      // Skip the walk for tabs without any subframes.
      if (!topContext?.children.length) {
        continue;
      }

      for (const context of topContext.getAllBrowsingContextsInSubtree()) {
        // The outer window id of a document differs from the id of its
        // browsing context.
        const id = context.currentWindowGlobal?.outerWindowId;
        if (context != topContext && id != null) {
          this._frameMap.set(id, browser);
        }
      }
    }
  },

  /**
   * Find the tab for a window id.
   *
   * This is useful e.g. for reloading or closing tabs.
   *
   * @return {type, tab}
   *     The type of the window ("Tab" for the top-level document of a tab,
   *     otherwise "Frame"), and the tab, or null if it could not be found.
   */
  get(id) {
    let browser = this._map.get(id);
    let isSubframe = false;

    if (!browser) {
      if (!this._frameMap) {
        this._mapSubframes();
      }
      browser = this._frameMap.get(id);
      isSubframe = !!browser;
    }

    let type = "Frame";
    let tab = null;
    let iconKey = null;

    const tabbrowser = browser?.getTabBrowser();
    const nativeTab = tabbrowser?.getTabForBrowser(browser);
    if (nativeTab) {
      tab = extensionContext.extension.tabManager.getWrapper(nativeTab);
      if (!isSubframe) {
        type = "Tab";
        iconKey = tabIcons.getKey(nativeTab);
      }
    }

    return { type, tab, iconKey };
  },
};

function updateProcessInfo(process, threads, windows) {
  process.type = PROCESS_TYPES_MAP[process.type] || process.type;
  process.isParent = process.type == "main process";

  // Resident set size is the total memory used by the process, including shared memory.
  // Resident unique size is the memory used by the process, without shared memory.
  // Since all processes share memory with the parent process, we count the shared memory
  // as part of the parent process rather than as part of the individual processes.
  process.residentMemory =
    process.isParent ? process.residentSetSize : process.residentUniqueSize;

  if (windows && process.windows && process.type != "extension") {
    process.windows = process.windows.map(win => {
      const { type, tab, iconKey } = tabFinder.get(win.outerWindowId);
      let displayRank;

      if (type == "Tab") {
        displayRank = 1;
      } else if (win.isProcessRoot) {
        displayRank = 2;
      } else if (win.documentTitle) {
        displayRank = 3;
      } else {
        displayRank = 4;
      }

      return {
        outerWindowId: win.outerWindowId,
        // Bug 1690644: Structured cloning doesn't support nsIURI.
        documentURI: win.documentURI.spec,
        documentTitle: win.documentTitle,
        isProcessRoot: win.isProcessRoot,
        isInProcess: win.isInProcess,
        tabId: tab?.id,
        // Changes when the favicon of the tab changes, see getTabIcon().
        iconKey,
        type,
        // A rank used to quickly sort windows.
        displayRank,
      };
    });
  } else {
    process.windows = [];
  }
  process.windowCount = process.windows ? process.windows.length : 0;

  process.threadCount = process.threads.length;
  if (!threads) {
    process.threads = [];
  }

  return process;
}

var processes = class extends ExtensionAPI {
  getAPI(context) {
    extensionContext = context;

    return {
      processes: {
        async getCPUInfo() {
          return Services.sysinfo.processInfo;
        },

        async getTabIcon(tabId) {
          const tab = extensionContext.extension.tabManager.get(tabId);
          return tabIcons.getIcon(tab.nativeTab);
        },

        async getProcessesForTab(tabId) {
          const tab = extensionContext.extension.tabManager.get(tabId);
          return lazy.E10SUtils.getBrowserPids(
            tab.browser,
            tab.browser.browsingContext.useRemoteSubframes
          );
        },

        async getProcessInfo(threads = false, windows = false) {
          const processes = [];
          // TODO: Remove fallback once Firefox 143 is no longer supported.
          const timeStamp = ChromeUtils.now?.() || Cu.now();

          const info = await ChromeUtils.requestProcInfo();
          tabFinder.update();

          const parentProcess = updateProcessInfo(info, threads, windows);
          processes.push(parentProcess);

          for (const process of parentProcess.children) {
            processes.push(updateProcessInfo(process, threads, windows));
          }

          return {
            processes,
            timeStamp,
          }
        },
      },
    };
  }
}