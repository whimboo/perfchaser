const lazy = {};

ChromeUtils.defineESModuleGetters(lazy, {
  E10SUtils: "resource://gre/modules/E10SUtils.sys.mjs",
  PrivateBrowsingUtils: "resource://gre/modules/PrivateBrowsingUtils.sys.mjs",
  setTimeout: "resource://gre/modules/Timer.sys.mjs",
});

// Like about:processes import the whole module, which only exports functions.
ChromeUtils.defineLazyGetter(lazy, "ProfilerPopupBackground", () =>
  ChromeUtils.importESModule(
    "resource://devtools/client/performance-new/shared/background.sys.mjs"
  )
);

let extensionContext;

// The profiling session started via profileProcesses(), if any.
let profilerSession = null;

// Notifies listeners of onProfilerStateChanged when the profiler gets started
// or stopped, or a profiling session via profileProcesses() starts or ends,
// so that the state doesn't have to be polled.
const PROFILER_TOPICS = ["profiler-started", "profiler-stopped"];

let profilerState = {
  _listeners: new Set(),

  get() {
    return { active: Services.profiler.IsActive(), session: profilerSession };
  },

  addListener(listener) {
    if (!this._listeners.size) {
      for (const topic of PROFILER_TOPICS) {
        Services.obs.addObserver(this, topic);
      }
    }
    this._listeners.add(listener);
  },

  removeListener(listener) {
    this._listeners.delete(listener);
    if (!this._listeners.size) {
      for (const topic of PROFILER_TOPICS) {
        Services.obs.removeObserver(this, topic);
      }
    }
  },

  notify() {
    const state = this.get();
    for (const listener of this._listeners) {
      listener(state);
    }
  },

  // nsIObserver
  observe() {
    this.notify();
  },

  clear() {
    for (const listener of [...this._listeners]) {
      this.removeListener(listener);
    }
  },
};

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

// Weights used to split the resources of a process between the tabs with
// frames in that process, similar to about:processes. The top-level frame of
// a tab counts more than its subframes.
const SUBFRAME_WEIGHT = 1;
const TOP_LEVEL_FRAME_WEIGHT = 2;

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
    // Outer window ids of subframes, including cross-origin frames running in
    // other processes, mapped to the browser of their tab.
    this._frameMap = new Map();
    // Per tab the weights of its frames for each process.
    this.tabWeights = [];

    for (let win of Services.wm.getEnumerator("navigator:browser")) {
      let tabbrowser = win.gBrowser;
      for (let browser of tabbrowser.browsers) {
        let id = browser.outerWindowID; // May be `null` if the browser isn't loaded yet
        if (id != null) {
          this._map.set(id, browser);
          this._walkFrames(browser);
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
   * Walk all frames of a tab once to map its subframes to the tab, and to
   * collect the weights of the frames per process.
   */
  _walkFrames(browser) {
    const topContext = browser.browsingContext;
    if (!topContext) {
      return;
    }

    const weights = {};
    const addWeight = (context, weight) => {
      // Frames in the parent process report -1 as pid.
      const pid = context.currentWindowGlobal?.osPid;
      if (pid != null && pid >= 0) {
        weights[pid] = (weights[pid] ?? 0) + weight;
      }
    };

    addWeight(topContext, TOP_LEVEL_FRAME_WEIGHT);

    // Only walk the subtree of tabs which have subframes.
    if (topContext.children.length) {
      for (const context of topContext.getAllBrowsingContextsInSubtree()) {
        if (context == topContext) {
          continue;
        }
        addWeight(context, SUBFRAME_WEIGHT);

        // The outer window id of a document differs from the id of its
        // browsing context.
        const id = context.currentWindowGlobal?.outerWindowId;
        if (id != null) {
          this._frameMap.set(id, browser);
        }
      }
    }

    const tabId = this._getTabId(browser);
    if (tabId != null && Object.keys(weights).length) {
      this.tabWeights.push({
        tabId,
        weights,
        // Private tabs must only be shown in private windows, and the other
        // way around, like in about:processes.
        isPrivate: lazy.PrivateBrowsingUtils.isBrowserPrivate(browser),
      });
    }
  },

  _getTabId(browser) {
    const nativeTab = browser.getTabBrowser()?.getTabForBrowser(browser);
    if (!nativeTab) {
      return null;
    }

    try {
      return extensionContext.extension.tabManager.getWrapper(nativeTab).id;
    } catch (e) {
      // The tab is not accessible, e.g. a private tab without permission.
      return null;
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
      browser = this._frameMap.get(id);
      isSubframe = !!browser;
    }

    let type = "Frame";
    let tab = null;
    let iconKey = null;

    const tabbrowser = browser?.getTabBrowser();
    const nativeTab = tabbrowser?.getTabForBrowser(browser);
    if (nativeTab) {
      try {
        tab = extensionContext.extension.tabManager.getWrapper(nativeTab);
      } catch (e) {
        // The tab is not accessible, e.g. a private tab without permission.
      }
      if (!isSubframe) {
        type = "Tab";
        iconKey = tab ? tabIcons.getKey(nativeTab) : null;
      }
    }

    // Whether the document belongs to a private window, or null if it cannot
    // be found in any tab.
    const isPrivate = browser
      ? lazy.PrivateBrowsingUtils.isBrowserPrivate(browser)
      : null;

    return { type, tab, iconKey, isPrivate };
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

  // Private web content runs in separate processes, which are marked via the
  // origin attributes, e.g. "http://example.com^privateBrowsingId=1".
  const processIsPrivate =
    /\^.*privateBrowsingId=[1-9]/.test(process.origin ?? "");

  if (windows && process.windows && process.type != "extension") {
    process.windows = process.windows.map(win => {
      const { type, tab, iconKey, isPrivate } =
        tabFinder.get(win.outerWindowId);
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
        // Private documents must only be shown in private windows, and the
        // other way around, like in about:processes. For documents which are
        // not part of a tab, e.g. in the back-forward cache, the process tells
        // it, as private web content runs in separate processes.
        isPrivate: isPrivate ?? (
          processIsPrivate || win.documentURI.spec == "about:privatebrowsing"
        ),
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
  onShutdown() {
    profilerState.clear();
  }

  getAPI(context) {
    extensionContext = context;

    return {
      processes: {
        async getCPUInfo() {
          return Services.sysinfo.processInfo;
        },

        /**
         * Profile the given processes, similar to about:processes. After the
         * duration configured for about:processes the profile gets captured
         * and opened in the Firefox Profiler.
         *
         * @return The started session, or null if the profiler is already
         *     running.
         */
        async profileProcesses(pids, key = null) {
          if (Services.profiler.IsActive()) {
            return null;
          }

          const duration = Math.max(
            1,
            Services.prefs.getIntPref("toolkit.aboutProcesses.profileDuration", 5)
          );

          Services.profiler.StartProfiler(
            10000000,
            1,
            ["default", "ipcmessages", "power"],
            pids.map(pid => `pid:${pid}`)
          );

          profilerSession = {
            key,
            pids,
            endTime: Date.now() + duration * 1000,
          };
          // The profiler-started notification was sent before the session
          // was set.
          profilerState.notify();

          // Capture the profile in the parent process, so that it doesn't
          // depend on the sidebar to still be open.
          lazy.setTimeout(async () => {
            try {
              await lazy.ProfilerPopupBackground.captureProfile("aboutprofiling");
            } catch (e) {
              console.error("Failed to capture the profile", e);
              Services.profiler.StopProfiler();
            } finally {
              profilerSession = null;
              profilerState.notify();
            }
          }, duration * 1000);

          return profilerSession;
        },

        /**
         * Kill a child process of Firefox, similar to about:processes. Tabs
         * with documents in that process get unloaded before, so that they
         * can be reloaded later instead of showing a crashed tab.
         */
        async killProcess(pid) {
          const isChildProcess = async () => {
            const info = await ChromeUtils.requestProcInfo();
            return info.children.some(child => child.pid == pid);
          };

          // Only allow to kill child processes of Firefox.
          if (!(await isChildProcess())) {
            throw new ExtensionUtils.ExtensionError(
              `${pid} is not a child process of Firefox`
            );
          }

          for (const win of Services.wm.getEnumerator("navigator:browser")) {
            const tabbrowser = win.gBrowser;
            for (const tab of tabbrowser.tabs) {
              const topContext = tab.linkedBrowser.browsingContext;
              const hasDocumentInProcess = topContext
                ?.getAllBrowsingContextsInSubtree()
                .some(context => context.currentWindowGlobal?.osPid == pid);
              if (hasDocumentInProcess) {
                tabbrowser.discardBrowser(tab, { forceDiscard: true });
              }
            }
          }

          try {
            Cc["@mozilla.org/processtools-service;1"]
              .getService(Ci.nsIProcessToolsService)
              .kill(pid);
          } catch (e) {
            // Unloading the tabs might already have ended the process.
            if (await isChildProcess()) {
              throw new ExtensionUtils.ExtensionError(
                `Failed to kill process ${pid}: ${e.message}`
              );
            }
          }
        },

        /**
         * Unload a tab like the "Unload Tab" command of the tab context menu.
         * When it is the selected tab of its window, another tab gets
         * selected before. Pages can prevent it via beforeunload handlers.
         */
        async unloadTab(tabId) {
          const tab = extensionContext.extension.tabManager.get(tabId);
          // The window of the tab wrapper, as ownerGlobal of the native tab
          // isn't available in this scope.
          await tab.window.gBrowser.explicitUnloadTabs([tab.nativeTab]);
        },

        async getProfilerState() {
          return profilerState.get();
        },

        onProfilerStateChanged: new ExtensionCommon.EventManager({
          context,
          name: "processes.onProfilerStateChanged",
          register: fire => {
            const listener = state => fire.async(state);
            profilerState.addListener(listener);
            return () => profilerState.removeListener(listener);
          },
        }).api(),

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
          // The child processes are already part of the list. Drop the raw
          // data of them, which would otherwise be copied with each update.
          delete parentProcess.children;

          return {
            processes,
            // Weights to split the resources of processes between tabs.
            tabWeights: windows ? tabFinder.tabWeights : [],
            timeStamp,
          }
        },
      },
    };
  }
}