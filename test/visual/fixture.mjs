/**
 * Fixed data for the screenshots, in the format of the "update" message which
 * the background page sends to the sidebar. With real data the values, the
 * process ids, and the sort order change with each run.
 */

const MB = 1024 * 1024;

// Number of cores, which is also used to scale the CPU history.
export const CPU_COUNT = 8;

// The tab which is shown as active, and the processes of its documents.
export const ACTIVE_TAB_ID = 3;
export const ACTIVE_TAB_PIDS = [4107, 4108];

// The process which gets selected for the views with a selection.
export const SELECTED_PID = 4107;

function thread(tid, name, cpuTotal) {
  return {
    cpuCycleCount: 0,
    cpuTime: Math.round(cpuTotal * 1e7),
    name,
    tid,
    cpuTotal,
    hasActivity: cpuTotal > 0,
  };
}

function threads(pid, list) {
  return list.map(([name, cpuTotal], index) =>
    thread(pid * 100 + index, name, cpuTotal));
}

function page(outerWindowId, tabId, type, documentURI, documentTitle) {
  return {
    outerWindowId,
    documentURI,
    documentTitle,
    isProcessRoot: true,
    isInProcess: false,
    ...(tabId == null ? {} : { tabId }),
    // No icons, as they would be loaded from the tabs of the browser.
    iconKey: null,
    isPrivate: false,
    type,
    displayRank: type == "Tab" ? 1 : 2,
  };
}

function process(pid, type, { cpuTotal, memory, origin = "", windows = [], threads = [], utilityActors = [] }) {
  const isParent = type == "main process";
  return {
    ...(isParent ? {} : { childID: pid - 4100, origin, utilityActors }),
    cpuCycleCount: 0,
    cpuTime: Math.round(cpuTotal * 1e8),
    memory: memory * MB,
    pid,
    type,
    isParent,
    windows,
    windowCount: windows.length,
    threadCount: threads.length,
    activeThreadCount: threads.filter(thread => thread.hasActivity).length,
    cpuTotal,
    threads,
  };
}

const processes = [
  process(4101, "main process", {
    cpuTotal: 18.4,
    memory: 412,
    threads: threads(4101, [
      ["MainThread", 11.2], ["Renderer", 3.1], ["Compositor", 2.2],
      ["Socket Thread", 1.1], ["DOM Worker", 0.8], ["Timer", 0], ["IPC I/O Parent", 0],
    ]),
  }),
  process(4102, "gpu", {
    cpuTotal: 9.7,
    memory: 186,
    threads: threads(4102, [["MainThread", 0.4], ["WRRenderBackend#1", 6.1], ["Renderer", 3.2]]),
  }),
  process(4103, "extension", {
    cpuTotal: 2.3,
    memory: 71,
    threads: threads(4103, [["MainThread", 2.1], ["Timer", 0.2], ["DOM Worker", 0]]),
  }),
  process(4104, "privileged content", {
    cpuTotal: 0.6,
    memory: 54,
    windows: [page(201, 1, "Tab", "about:newtab", "New Tab")],
    threads: threads(4104, [["MainThread", 0.6], ["Timer", 0]]),
  }),
  process(4105, "web content", {
    cpuTotal: 31.5,
    memory: 248,
    origin: "https://www.mozilla.org",
    windows: [page(202, 2, "Tab", "https://www.mozilla.org/en-US/firefox/", "Get Firefox for desktop")],
    threads: threads(4105, [
      ["MainThread", 24.8], ["StyleThread#0", 3.9], ["StyleThread#1", 1.6],
      ["JS Helper", 1.2], ["Timer", 0], ["ImageIO", 0],
    ]),
  }),
  process(4106, "web content", {
    cpuTotal: 4.2,
    memory: 96,
    origin: "https://www.youtube.com",
    windows: [
      page(203, 2, "Frame", "https://www.youtube.com/embed/demo", "Demo video"),
      page(204, 3, "Frame", "https://www.youtube.com/embed/talk", "Conference talk"),
    ],
    threads: threads(4106, [["MainThread", 3.8], ["MediaDecoderStateMachine", 0.4], ["Timer", 0]]),
  }),
  process(4107, "web content", {
    cpuTotal: 96.2,
    memory: 1536,
    origin: "https://developer.mozilla.org",
    windows: [page(205, 3, "Tab", "https://developer.mozilla.org/en-US/docs/Web/API", "Web APIs | MDN")],
    threads: threads(4107, [
      ["MainThread", 82.4], ["JS Helper", 6.3], ["JS Helper", 4.1],
      ["StyleThread#0", 2.7], ["Timer", 0.7], ["ImageIO", 0], ["Worker Launcher", 0],
    ]),
  }),
  process(4108, "web content", {
    cpuTotal: 0.4,
    memory: 38,
    origin: "https://example.com",
    windows: [page(206, 3, "Frame", "https://example.com/widget", "")],
    threads: threads(4108, [["MainThread", 0.4], ["Timer", 0]]),
  }),
  process(4109, "web content (shared)", {
    cpuTotal: 0.1,
    memory: 42,
    windows: [page(207, 4, "Tab", "about:blank", "")],
    threads: threads(4109, [["MainThread", 0.1], ["Timer", 0]]),
  }),
  process(4110, "web content (preallocated)", {
    cpuTotal: 0,
    memory: 14,
    threads: threads(4110, [["MainThread", 0], ["Timer", 0]]),
  }),
  process(4111, "utility", {
    cpuTotal: 0.2,
    memory: 17,
    utilityActors: [{ actorName: "audioDecoder_Generic" }],
    threads: threads(4111, [["MainThread", 0.2]]),
  }),
  process(4112, "data decoder", {
    cpuTotal: 0,
    memory: 16,
    threads: threads(4112, [["MainThread", 0]]),
  }),
];

// Frame weights per tab, like the background page computes them: each
// document counts once, and the document of the tab counts twice.
function getTabWeights() {
  const tabs = new Map();
  for (const proc of processes) {
    for (const win of proc.windows) {
      if (win.tabId == null) {
        continue;
      }
      const weights = tabs.get(win.tabId) ?? {};
      weights[proc.pid] = (weights[proc.pid] ?? 0) + (win.type == "Tab" ? 2 : 1);
      tabs.set(win.tabId, weights);
    }
  }
  return [...tabs].map(([tabId, weights]) => ({ tabId, weights, isPrivate: false }));
}

// A smooth curve, so that the chart shows changes over time.
function getHistory(scale) {
  return Array.from({ length: 60 }, (_, index) => ({
    cpuTotal: Math.round(scale * (1.1 + 0.7 * Math.sin(index / 6) + 0.2 * Math.cos(index / 2)) * 10) / 10,
  }));
}

/**
 * Get the update message for the given selection of processes.
 *
 * @param {Array<number>} selectedPids
 *
 * @returns {object}
 */
export function getUpdate(selectedPids = []) {
  const selected = processes.filter(proc => selectedPids.includes(proc.pid));
  const total = (selected.length ? selected : processes)
    .reduce((sum, proc) => sum + proc.cpuTotal, 0);
  return {
    name: "update",
    processes: structuredClone(processes),
    tabWeights: getTabWeights(),
    history: getHistory(total),
    historyPids: [...selectedPids],
    profilerState: { active: false, session: null },
  };
}
