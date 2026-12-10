const BYTES_TO_MEGABYTE = 1024 * 1024;
const BYTES_TO_GIGABYTE = BYTES_TO_MEGABYTE * 1024;

// CPU usage thresholds for colorization
const CPU_MEDIUM_THRESHOLD = 25;
const CPU_HIGH_THRESHOLD = 75;
const CPU_VERY_HIGH_THRESHOLD = 90;

var win;

// Platform information as provided by the background page.
var cpuCount;
var os;


// An array of objects representing information about processes.
var processes;
// Weights per tab to split the resources of processes between tabs, only
// used for the estimates of the memory usage and CPU load of tabs.
var tabWeights = [];
// Estimated memory usage and CPU load per tab id.
var tabMemory = new Map();
var tabCpu = new Map();
// Ids of the processes with documents of each tab, per tab id.
var tabPids = new Map();
// Ids of processes which are being killed.
var killedProcesses = new Set();
// Ids of tabs which are being unloaded.
var unloadedTabs = new Set();
// State of the profiler, see browser.processes.getProfilerState().
var profilerState = { active: false, session: null };
var processesActiveTab = [];
var activeTabId;
var selectedProcesses = [];

var selectedDetailsPane = "pages";
var pages;
var threads;

// Cached elements
var historyChart;

// Cached values to avoid extra calculation and layout flushes
var historyChartDeltaX;
var historyChartHeight;
var historyChartHeighRatio;
var historyChartWidth;

// The background page cannot be accessed directly from private windows,
// so all data has to be requested via messages.
async function callTaskManager(method, ...args) {
  // The background page might not be loaded yet, e.g. when the sidebar gets
  // restored at startup. In that case retry for a few seconds.
  for (let attempt = 1; ; attempt++) {
    try {
      return await browser.runtime.sendMessage({
        name: "task-manager",
        method,
        args,
      });
    } catch (error) {
      if (!error.message.includes("Receiving end does not exist") ||
          attempt >= 20) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, 250));
    }
  }
}

// CPU history for the selected processes, see updateHistoryChart(). Not
// named "history", which would clash with window.history.
var cpuHistory = [];
var cpuHistoryPids = null;

// Port to the background page, which sends the data for each update. The
// options tell it which data this sidebar needs, see sendPortOptions().
var backgroundPort = null;

function connectToBackground() {
  backgroundPort = browser.runtime.connect({ name: "sidebar" });
  backgroundPort.onMessage.addListener(message => {
    if (message.name == "update") {
      handleUpdate(message);
    }
  });
  // Reconnect when the background page isn't loaded yet, or got restarted.
  backgroundPort.onDisconnect.addListener(() => {
    backgroundPort = null;
    setTimeout(connectToBackground, 250);
  });
  sendPortOptions();
}

// Threads are only included when the threads pane is shown, to keep the
// copied data small, and the history is for the selected processes.
function sendPortOptions() {
  backgroundPort?.postMessage({
    name: "set-options",
    threads: selectedDetailsPane == "threads",
    pids: selectedProcesses,
    // Only get the documents of private or non-private windows.
    private: browser.extension.inIncognitoContext,
  });
}

function handleUpdate(update) {
  ({ processes, tabWeights, profilerState } = update);
  // The selection might have changed since the update was sent.
  if (String(update.historyPids) == String(selectedProcesses)) {
    cpuHistory = update.history;
    cpuHistoryPids = update.historyPids;
  }

  tabMemory = getTabShares(process => process.memory);
  tabCpu = getTabShares(process => process.cpuTotal);
  tabPids = getTabPids();

  // Drop selected and killed processes which no longer exist.
  selectedProcesses = selectedProcesses.filter(
    pid => processes.some(process => process.pid == pid)
  );
  for (const pid of killedProcesses) {
    if (!processes.some(process => process.pid == pid)) {
      killedProcesses.delete(pid);
    }
  }
  // Unloaded tabs no longer have documents in any process.
  const tabIds = new Set(getPageInfo().map(page => page.tabId));
  for (const tabId of unloadedTabs) {
    if (!tabIds.has(tabId)) {
      unloadedTabs.delete(tabId);
    }
  }
  // Forget the icons of closed and unloaded tabs, which otherwise would be
  // kept for the lifetime of the sidebar. Unloaded tabs request it again
  // when they get loaded.
  for (const tabId of tabIconCache.keys()) {
    if (!tabIds.has(tabId)) {
      tabIconCache.delete(tabId);
    }
  }
  updateViews();
}

// Format a CPU load with one decimal. Activity which is too low to be shown
// that way is indicated with "< 0.1", so it isn't mistaken for no activity.
function formatCpu(load, hasActivity = load > 0) {
  if (hasActivity && load < 0.05) {
    return "< 0.1";
  }
  return load.toFixed(1);
}

function formatMemory(bytes) {
  if (bytes > BYTES_TO_GIGABYTE) {
    return `${(bytes / BYTES_TO_GIGABYTE).toFixed(1)} GB`;
  }
  return `${(bytes / BYTES_TO_MEGABYTE).toFixed(1)} MB`;
}

function createProfileButton() {
  const button = document.createElement("button");
  button.className = "profile-button";
  button.type = "button";
  button.addEventListener("click", startProfiling);
  return button;
}

// Update a profile button for the given processes. The key identifies the
// row which started a profiling session.
function updateProfileButton(button, key, label, pids) {
  const { active, session } = profilerState;

  let state, title;
  if (session?.key == key) {
    state = "running";
    title = `Profiling ${label}. The profile opens in the Firefox Profiler ` +
      "when done.";
  } else if (active) {
    state = "disabled";
    title = "The profiler is already running.";
  } else {
    state = "idle";
    title = `Profile ${label} for a few seconds.`;
  }

  setAttr(button, "data-state", state);
  setAttr(button, "data-key", key);
  button.pids = pids;
  setTitle(button, title);
  setAttr(button, "aria-label", title);
  // Use aria-disabled instead of disabled to keep the tooltip working.
  setAttr(button, "aria-disabled", state != "idle");
}

async function startProfiling(event) {
  // Don't select the process or the tab of the row.
  event.stopPropagation();

  const button = event.currentTarget;
  if (button.dataset.state != "idle") {
    return;
  }

  // The background page sends an update when the state of the profiler
  // changes, which updates the buttons.
  try {
    await browser.processes.profileProcesses(button.pids, button.dataset.key);
  } catch (error) {
    console.error(`Failed to start the profiler: ${error.message}`);
  }
}

function createKillButton() {
  const button = document.createElement("button");
  button.className = "kill-button";
  button.type = "button";
  button.addEventListener("click", killProcess);
  return button;
}

function updateKillButton(button, process) {
  // Like about:processes don't allow to kill the parent process, and also
  // not the extension process, which hosts this sidebar.
  setHidden(button, process.isParent || process.type == "extension");
  button.pid = process.pid;

  // Tabs with documents in web content processes get unloaded.
  const action = process.type.startsWith("web content")
    ? "Unload tabs and kill process"
    : "Kill process";
  const title = `${action}: ${process.type} (PID ${process.pid})`;
  setTitle(button, title);
  setAttr(button, "aria-label", title);
}

async function killProcess(event) {
  // Don't select the process of the row.
  event.stopPropagation();

  const pid = event.currentTarget.pid;
  if (killedProcesses.has(pid)) {
    return;
  }

  // Indicate that the process is being killed until it is gone.
  killedProcesses.add(pid);
  selectedProcesses = selectedProcesses.filter(selected => selected != pid);
  threadTooltip.hide();
  updateViews();

  try {
    await browser.processes.killProcess(pid);
  } catch (error) {
    console.error(`Failed to kill process ${pid}: ${error.message}`);
    killedProcesses.delete(pid);
    updateViews();
  }
}

function createUnloadButton() {
  const button = document.createElement("button");
  button.className = "unload-button";
  button.type = "button";
  button.addEventListener("click", unloadTab);
  return button;
}

function updateUnloadButton(button, page) {
  // Only tabs can be unloaded, but not as context for selected processes.
  setHidden(button,
    page.type != "Tab" || page.tabId == null || page.isContext);
  button.tabId = page.tabId;

  const title = `Unload tab "${getPageLabel(page)}" to free its ` +
    "resources. It gets loaded again when selected.";
  setTitle(button, title);
  setAttr(button, "aria-label", title);
}

async function unloadTab(event) {
  // Don't select the tab of the row.
  event.stopPropagation();

  const tabId = event.currentTarget.tabId;
  if (unloadedTabs.has(tabId)) {
    return;
  }

  // Indicate that the tab is being unloaded until it is gone.
  unloadedTabs.add(tabId);
  updatePagesView();

  try {
    // Like the "Unload Tab" command this also works for the selected tab,
    // by selecting another tab before.
    await browser.processes.unloadTab(tabId);
  } catch (error) {
    console.error(`Failed to unload tab ${tabId}: ${error.message}`);
  }

  // Pages can prevent the unload, e.g. because of unsaved changes.
  const tab = await browser.tabs.get(tabId).catch(() => null);
  if (!tab?.discarded) {
    unloadedTabs.delete(tabId);
    updatePagesView();
  }
}

// Ids of the processes with documents of each tab, including its frames,
// per tab id.
function getTabPids() {
  const result = new Map();
  for (const process of processes) {
    for (const { tabId } of process.windows) {
      if (tabId == null) {
        continue;
      }
      const pids = result.get(tabId) ?? [];
      if (!pids.includes(process.pid)) {
        pids.push(process.pid);
        result.set(tabId, pids);
      }
    }
  }
  return result;
}

// Estimate a resource usage of each tab, similar to about:processes. The
// value of each process, e.g. its memory or CPU load, gets split between the
// tabs with frames in that process, based on the weights of their frames.
function getTabShares(getValue) {
  const totalWeights = new Map();
  for (const { weights } of tabWeights) {
    for (const [pid, weight] of Object.entries(weights)) {
      totalWeights.set(pid, (totalWeights.get(pid) ?? 0) + weight);
    }
  }

  const valueByPid = new Map(
    processes.map(process => [String(process.pid), getValue(process)])
  );

  const result = new Map();
  for (const { tabId, weights } of tabWeights) {
    let share = 0;
    for (const [pid, weight] of Object.entries(weights)) {
      share += (valueByPid.get(pid) ?? 0) * weight / totalWeights.get(pid);
    }
    result.set(tabId, share);
  }
  return result;
}

function filterProcesses(pids = []) {
  if (pids.length == 0) {
    return processes;
  }
  return processes.filter(process => pids.includes(process.pid));
}

function getProcessDetails(pids = []) {
  return filterProcesses(pids).reduce((val, proc) => {
    val.cpuTotal += proc.cpuTotal;
    val.pageCount += proc.windows.length;
    val.threadCount += proc.threadCount;
    val.activeThreadCount += proc.activeThreadCount;
    return val;
  }, {
    activeThreadCount: 0,
    cpuTotal: 0,
    pageCount: 0,
    processCount: processes.length,
    threadCount: 0,
  });
}

function getPageInfo(pids = []) {
  return filterProcesses(pids).flatMap(process => process.windows);
}

function getThreadInfo(pids = []) {
  // Include the process id so threads can be assigned to their process.
  return filterProcesses(pids).flatMap(process =>
    (process.threads ?? []).map(thread => ({ ...thread, pid: process.pid }))
  );
}

async function handleTabActivated(info) {
  // No pre-filtering support for window id yet (Bug 1696763)
  if (info.windowId != win.id) {
    return;
  }
  activeTabId = info.tabId;
  processesActiveTab = await browser.processes.getProcessesForTab(info.tabId);
  updateViews();
}

async function handleTabUpdated(tabId) {
  // Only updates of the active tab are relevant.
  if (tabId != activeTabId) {
    return;
  }
  processesActiveTab = await browser.processes.getProcessesForTab(tabId);
  updateViews();
}

function isActiveProcess(process) {
  // Assume that if no processes are listed for the active tab it runs in
  // the parent process.
  return processesActiveTab.includes(process.pid) ||
    process.isParent && !processesActiveTab.length;
}

function belongsToActiveTab(thread) {
  const process = processes?.find(p => p.pid == thread.pid);
  return !!process && isActiveProcess(process);
}

function getCpuLevel(load) {
  if (load >= CPU_VERY_HIGH_THRESHOLD) {
    return "very-high";
  } else if (load >= CPU_HIGH_THRESHOLD) {
    return "high";
  } else if (load >= CPU_MEDIUM_THRESHOLD) {
    return "medium";
  }
  return "low";
}

function updateViews() {
  // No data has been received yet.
  if (!processes) {
    return;
  }

  updateHistoryChart();
  updateProcessesView();
  updateDetailsPane();
  updateSummary();
}

// Left edge of the chart data, so that it doesn't overlap the labels of the
// grid lines. Has to match the x1 attribute of the grid lines in sidebar.html.
const HISTORY_CHART_LEFT = 27;
// Has to match HISTORY_ENTRIES in background.js, which keeps the CPU load of
// that many updates.
const HISTORY_CHART_ENTRIES = 60;

function updateHistoryChartScale() {
  historyChartWidth = historyChart.clientWidth;
  historyChartDeltaX =
    (historyChartWidth - 2 - HISTORY_CHART_LEFT) / (HISTORY_CHART_ENTRIES - 1);
}

async function updateHistoryChart() {
  // The history is part of each update. Only request it separately when the
  // selection of processes changed since then.
  if (String(cpuHistoryPids) != String(selectedProcesses)) {
    cpuHistoryPids = [...selectedProcesses];
    // Include the history of the selection in the next updates.
    sendPortOptions();
    cpuHistory = await callTaskManager("getHistory", selectedProcesses);
  }
  const entries = cpuHistory.slice(-HISTORY_CHART_ENTRIES);

  const chartCpuTotal = document.getElementById("chart-cpu-total");

  let currentX = historyChartWidth - 2 + historyChartDeltaX;

  const points = entries.reduceRight((points, item) => {
    const cpuTotal = item.cpuTotal * historyChartHeighRatio;

    currentX -= historyChartDeltaX;
    const cpu_yPos = historyChartHeight - cpuTotal.toFixed(0);

    return {
      cpuTotal: points.cpuTotal + `${currentX},${cpu_yPos} `,
    }
  }, { cpuTotal: "" });

  chartCpuTotal.setAttributeNS(null, "points", points.cpuTotal);

  // Close the line along the baseline to fill the area below it.
  const chartCpuFill = document.getElementById("chart-cpu-fill");
  const rightX = historyChartWidth - 2;
  chartCpuFill.setAttributeNS(
    null,
    "points",
    entries.length
      ? `${points.cpuTotal}${currentX},${historyChartHeight} ${rightX},${historyChartHeight}`
      : ""
  );
}

// The rows of the process table by process id, so that each process keeps
// its row when the sort order changes.
var processRows = new Map();

function updateProcessesView() {
  // Sort on each update, because the values of the processes change.
  processes = sortList("processes", processes);

  const content = document.getElementById("tbody-processes");
  const rows = new Map();

  processes.forEach(process => {
    let row = processRows.get(process.pid);
    let type;
    let pid;
    let cpu;
    let memory;

    if (row) {
      type = row.firstChild;
      pid = type.nextSibling;
      cpu = pid.nextSibling;
      memory = cpu.nextSibling;
    } else {
      row = document.createElement("tr");
      type = document.createElement("td");
      // Lay out the name and the buttons in a row, so that long names get
      // shortened instead of being shown below the buttons.
      const cellContent = document.createElement("div");
      cellContent.className = "process-cell";
      row.processName = document.createElement("span");
      row.processName.className = "process-name";
      row.profileButton = createProfileButton();
      row.killButton = createKillButton();
      cellContent.append(row.processName, row.profileButton, row.killButton);
      type.appendChild(cellContent);
      row.appendChild(type);

      pid = document.createElement("td");
      pid.appendChild(document.createTextNode(""));
      row.appendChild(pid);

      cpu = document.createElement("td");
      cpu.appendChild(document.createTextNode(""));
      row.appendChild(cpu);

      memory = document.createElement("td");
      memory.appendChild(document.createTextNode(""));
      row.appendChild(memory);
    }
    rows.set(process.pid, row);

    setText(row.processName, process.type);
    updateProfileButton(
      row.profileButton,
      `process-${process.pid}`,
      `${process.type} (PID ${process.pid})`,
      [process.pid]
    );
    updateKillButton(row.killButton, process);
    setAttr(row, "killing", killedProcesses.has(process.pid));
    setText(pid.firstChild, process.pid);
    setText(cpu.firstChild, formatCpu(process.cpuTotal));

    setText(memory.firstChild, formatMemory(process.memory));

    const active = isActiveProcess(process);

    const selected =
      selectedProcesses.includes(process.pid) ||
      process.isParent && selectedProcesses == [];

    row.pid = process.pid;

    setAttr(row, "active", active);
    setAttr(row, "cpu-level", getCpuLevel(process.cpuTotal));
    setAttr(row, "idle", process.cpuTotal == 0.0);
    setAttr(row, "selected", selected);
  });

  placeRows(content, [...rows.values()]);
  processRows = rows;

  threadTooltip.refresh();
}

function clearSelection() {
  if (selectedProcesses.length == 0) {
    return;
  }
  selectedProcesses = [];
  updateViews();
}

function updateSummary() {
  const details = getProcessDetails(selectedProcesses);

  // Indicate that the shown values only apply to the selected processes.
  const selectionInfo = document.getElementById("selection-info");
  setHidden(selectionInfo, selectedProcesses.length == 0);
  setText(
    document.getElementById("selection-count"),
    selectedProcesses.length
  );

  const cpuTotal = document.getElementById("cpu-total");
  const processCount = document.getElementById("process-count");
  const threadCount = document.getElementById("thread-count");
  const pageCount = document.getElementById("page-count");

  // Show the load as share of the total CPU capacity.
  const cpuLoad = details.cpuTotal / cpuCount;
  setText(cpuTotal, `${cpuLoad.toFixed(1)} %`);
  setAttr(cpuTotal, "cpu-level", getCpuLevel(cpuLoad));

  setText(processCount, details.processCount);
  setText(threadCount, `${details.activeThreadCount} / ${details.threadCount}`);
  setTitle(
    threadCount.parentNode,
    `${details.activeThreadCount} active threads out of ${details.threadCount}`
  );
  setText(pageCount, details.pageCount);
}

// Label for a page: its title, or the origin (protocol, host and port) of
// its URL. URLs without a host (e.g. about: pages) are shown completely.
function getPageLabel(page) {
  if (page.documentTitle) {
    return page.documentTitle;
  }

  try {
    const url = new URL(page.documentURI);
    if (url.host) {
      return `${url.protocol}//${url.host}`;
    }
  } catch (e) {
    // Not a valid URL, so show it as is.
  }

  return page.documentURI;
}

var pagesTree;

function initPagesTree() {
  pagesTree = new TreeTable(document.getElementById("tbody-pages"), {
    columnCount: 3,
    showIcons: true,
    // Only tabs and the group of documents without a tab have children.
    getKey: page => page.isGroup ? "unassigned" : page.tabId,
    // Tabs which are only shown as context for their frames are no document
    // of the selected processes.
    getRowKey: page => page.isGroup ? "unassigned"
      : page.isContext ? `context-${page.tabId}`
      : `window-${page.outerWindowId}`,
    formatChildCount: (count, page) => {
      const noun = page.isGroup ? "document" : "frame";
      return `${count} ${noun}${count == 1 ? "" : "s"}`;
    },
    renderRow: (row, page) => {
      // Only tabs have an estimated CPU load and memory usage.
      const isTab = page.type == "Tab";
      const cpu = isTab ? tabCpu.get(page.tabId) : null;
      const memory = isTab ? tabMemory.get(page.tabId) : null;
      setText(row.cells[1], cpu != null ? formatCpu(cpu) : "");
      // Colorize the CPU load like for processes, but not for tabs which are
      // only shown as context for the selected processes.
      if (cpu != null && !page.isContext) {
        setAttr(row, "cpu-level", getCpuLevel(cpu));
      } else {
        row.removeAttribute("cpu-level");
      }
      setText(row.cells[2], memory != null ? formatMemory(memory) : "");

      updatePageIcon(row, page);

      if (!row.profileButton) {
        row.profileButton = createProfileButton();
        row.unloadButton = createUnloadButton();
        row.querySelector(".tree-cell")
          .append(row.profileButton, row.unloadButton);
      }
      updateUnloadButton(row.unloadButton, page);
      setAttr(row, "unloading", unloadedTabs.has(page.tabId));
      const pids = page.type == "Tab" ? tabPids.get(page.tabId) ?? [] : [];
      setHidden(row.profileButton, !pids.length);
      if (pids.length) {
        updateProfileButton(
          row.profileButton,
          `tab-${page.tabId}`,
          `the processes of tab "${getPageLabel(page)}"`,
          pids
        );
      }

      if (page.isGroup) {
        setText(row.label, "Not in a tab");
        setTitle(row,
          "Documents which cannot be assigned to a tab. These are usually " +
          "pages kept in memory for going back and forward, documents " +
          "being unloaded, or the preloaded New Tab page.");
      } else {
        setText(row.label, getPageLabel(page));
        // Show the full URL when hovering.
        setTitle(row, page.documentURI);
      }

      row.tabId = page.tabId;
      setAttr(row, "active", page.tabId != null && page.tabId == activeTabId);
      setAttr(row, "has-tab", page.tabId != null);
      setAttr(row, "context", !!page.isContext);
      setAttr(row, "group", !!page.isGroup);
    },
  });
}

// Favicons of tabs by tab id. To avoid transferring the icons with each
// process update, they are only requested when the icon key of a tab changes.
const tabIconCache = new Map();

function updatePageIcon(row, page) {
  // Only tabs have an icon. Tabs without a favicon get the default icon of
  // Firefox via CSS.
  const isTab = page.type == "Tab";
  setAttr(row, "icon", isTab ? "tab" : "none");

  let url = "";
  if (isTab && page.iconKey != null) {
    const cached = tabIconCache.get(page.tabId);
    if (cached?.key == page.iconKey) {
      url = cached.url ?? "";
    } else if (!cached?.pending) {
      requestTabIcon(page.tabId, page.iconKey);
    }
  }

  // Only update the image when needed to avoid reloading it.
  if (row.icon.getAttribute("src") != url) {
    if (url) {
      row.icon.src = url;
    } else {
      row.icon.removeAttribute("src");
    }
  }
}

async function requestTabIcon(tabId, key) {
  tabIconCache.set(tabId, { key, pending: true });
  let url = null;
  try {
    url = await browser.processes.getTabIcon(tabId);
  } catch (error) {
    // The tab might have been closed in the meantime.
  }
  tabIconCache.set(tabId, { key, url });
  updatePagesView();
}

// Group the frames of each tab under the top-level document of the tab, and
// all documents which cannot be assigned to a tab in a separate group.
function buildPagesTree(pages) {
  const tabNodes = new Map();
  const nodes = [];
  const unassigned = [];

  for (const page of pages) {
    if (page.type == "Tab" && page.tabId != null && !tabNodes.has(page.tabId)) {
      const node = { item: page, children: [] };
      tabNodes.set(page.tabId, node);
      nodes.push(node);
    }
  }

  for (const page of pages) {
    if (tabNodes.get(page.tabId)?.item == page) {
      continue;
    }

    if (page.tabId == null) {
      unassigned.push({ item: page });
      continue;
    }

    let tabNode = tabNodes.get(page.tabId);
    if (!tabNode) {
      // The document of the tab is not part of the selected processes. Show
      // it anyway, but only as context for its frames.
      const tabPage = getPageInfo().find(
        p => p.type == "Tab" && p.tabId == page.tabId
      );
      tabNode = {
        item: {
          ...(tabPage ?? { documentURI: "", type: "Tab" }),
          tabId: page.tabId,
          isContext: true,
        },
        children: [],
      };
      tabNodes.set(page.tabId, tabNode);
      nodes.push(tabNode);
    }
    tabNode.children.push({ item: page });
  }

  const sortNodes = list => {
    const nodeByItem = new Map(list.map(node => [node.item, node]));
    // Sort by label first, so entries with the same value for the selected
    // column, e.g. frames without a memory usage, are ordered by label.
    const items = list.map(node => node.item).sort(
      (a, b) => getPageLabel(a).localeCompare(getPageLabel(b))
    );
    return sortList("pages", items).map(item => nodeByItem.get(item));
  };

  for (const node of tabNodes.values()) {
    node.children = sortNodes(node.children);
  }

  const tree = sortNodes(nodes);
  // Always list the documents without a tab last.
  if (unassigned.length) {
    tree.push({
      item: { isGroup: true, documentURI: "" },
      children: sortNodes(unassigned),
    });
  }
  return tree;
}

function updatePagesView() {
  pagesTree.update(buildPagesTree(pages));
}

// Select the tab, and focus its window, which a page belongs to.
async function selectTabOfPage(event) {
  const label = event.target.closest(".tree-label");
  if (!label) {
    return;
  }

  const tabId = label.closest("tr").tabId;
  if (tabId == null) {
    return;
  }

  try {
    const tab = await browser.tabs.update(tabId, { active: true });
    await browser.windows.update(tab.windowId, { focused: true });
  } catch (error) {
    // The tab might have been closed in the meantime.
    console.error(`Failed to select tab ${tabId}: ${error.message}`);
  }
}

var threadsTree;

function initThreadsTree() {
  threadsTree = new TreeTable(document.getElementById("tbody-threads"), {
    columnCount: 3,
    // Only the group of inactive threads has children.
    getKey: () => "inactive",
    getRowKey: thread => thread.isGroup ? "inactive"
      : `${thread.pid}-${thread.tid}`,
    formatChildCount: count => `${count} ${count == 1 ? "thread" : "threads"}`,
    renderRow: (row, thread) => {
      const [name, pid, cpu] = row.cells;

      if (thread.isGroup) {
        setText(row.label, "Inactive");
        setAttr(name, "unnamed", false);
        setText(pid, "");
        setText(cpu, "");
        setTitle(row,
          "Threads which didn't use the CPU since the last update.");
        setAttr(row, "active", false);
        setAttr(row, "idle", true);
        setAttr(row, "group", true);
        return;
      }

      // Some threads don't have a name.
      setText(row.label, thread.name || "(unnamed)");
      setAttr(name, "unnamed", !thread.name);
      setText(pid, thread.pid);
      setText(cpu, formatCpu(thread.cpuTotal, thread.hasActivity));

      setTitle(row, `TID: ${thread.tid}`);
      setAttr(row, "active", belongsToActiveTab(thread));
      setAttr(row, "idle", !thread.hasActivity);
      setAttr(row, "group", false);
    },
  });
}

// List the threads with activity, and fold the inactive threads into a
// separate group at the end.
function updateThreadsView() {
  const nodes = threads
    .filter(thread => thread.hasActivity)
    .map(thread => ({ item: thread }));

  const inactive = threads.filter(thread => !thread.hasActivity);
  if (inactive.length) {
    nodes.push({
      item: { isGroup: true },
      children: inactive.map(thread => ({ item: thread })),
    });
  }

  threadsTree.update(nodes);
}

// Maximum number of thread entries in the summary of a process.
const THREAD_SUMMARY_MAX_ENTRIES = 20;
// Delay before showing the thread summary when hovering over a process.
const THREAD_TOOLTIP_DELAY = 400;

// Summarize the threads of a process like about:processes. Threads with the
// same name but a different number, e.g. of a thread pool, are combined.
function getThreadSummary(threads) {
  const total = threads.length;
  const active = threads.filter(thread => thread.hasActivity);

  const groups = new Map();
  for (const thread of active) {
    const name = (thread.name || "(unnamed)").replace(/ ?#[0-9]+$/, "");
    const group = groups.get(name) ?? { name, count: 0, cpu: 0 };
    group.count++;
    group.cpu += thread.cpuTotal;
    groups.set(name, group);
  }

  const entries = [...groups.values()].sort((a, b) => b.cpu - a.cpu);
  let more = 0;
  if (entries.length > THREAD_SUMMARY_MAX_ENTRIES) {
    more = entries.length - THREAD_SUMMARY_MAX_ENTRIES + 1;
    entries.splice(THREAD_SUMMARY_MAX_ENTRIES - 1);
  }

  return { active: active.length, total, entries, more };
}

// Tooltip which shows the thread summary of a process as table, so that
// the CPU values are aligned. A native tooltip can only show plain text.
const threadTooltip = {
  _timer: null,
  _countdownTimer: null,
  _row: null,

  init() {
    this._element = document.getElementById("thread-tooltip");

    const tbody = document.getElementById("tbody-processes");
    tbody.addEventListener("mouseover", event => {
      const row = event.target.closest("tr");
      if (row && row != this._row) {
        this._schedule(row);
      }
    });
    tbody.addEventListener("mouseleave", () => this.hide());
    document.getElementById("processes")
      .addEventListener("scroll", () => this.hide());
  },

  _schedule(row) {
    this.hide();
    this._row = row;
    this._timer = setTimeout(() => this._show(), THREAD_TOOLTIP_DELAY);
  },

  hide() {
    clearTimeout(this._timer);
    clearTimeout(this._countdownTimer);
    this._row = null;
    this._element.hidden = true;
  },

  // Update the content when the processes got updated.
  refresh() {
    if (this._row && !this._element.hidden) {
      this._show();
    }
  },

  async _show() {
    const row = this._row;
    const process = processes?.find(p => p.pid == row?.pid);
    if (!process) {
      this.hide();
      return;
    }

    // Threads are only part of the process list while the threads pane is
    // shown, otherwise request them for this process only.
    const threads = process.threads ??
      await callTaskManager("getProcessThreads", process.pid);
    // The mouse might have moved to another row in the meantime.
    if (row != this._row) {
      return;
    }

    const { active, total, entries, more } = getThreadSummary(threads);
    const element = this._element;
    element.replaceChildren();

    const addLine = (className, text) => {
      const line = document.createElement("div");
      line.className = className;
      line.textContent = text;
      element.appendChild(line);
    };

    addLine("tooltip-title", `${process.type} (PID ${process.pid})`);

    // Show when the process is currently profiled, also as part of a tab.
    clearTimeout(this._countdownTimer);
    const session = profilerState.session;
    if (session?.pids.includes(process.pid)) {
      const seconds = Math.ceil((session.endTime - Date.now()) / 1000);
      addLine("tooltip-profiling", seconds > 0
        ? `Profiling… the profile opens in ${seconds} s`
        : "Profiling… capturing the profile");
      // Update the countdown every second.
      this._countdownTimer = setTimeout(() => this.refresh(), 1000);
    }
    addLine("tooltip-summary", active
      ? `${active} active ${active == 1 ? "thread" : "threads"} out of ${total}`
      : `${total} inactive ${total == 1 ? "thread" : "threads"}`);

    if (entries.length) {
      const grid = document.createElement("div");
      grid.className = "tooltip-grid";
      for (const { name, count, cpu } of entries) {
        const nameCell = document.createElement("div");
        nameCell.className = "tooltip-name";
        nameCell.textContent = count > 1 ? `${count} × ${name}` : name;
        const cpuCell = document.createElement("div");
        cpuCell.className = "tooltip-cpu";
        // All listed threads have activity.
        cpuCell.textContent = `${formatCpu(cpu, true)} %`;
        grid.append(nameCell, cpuCell);
      }
      element.appendChild(grid);
    }
    if (more) {
      addLine("tooltip-more", `… and ${more} more`);
    }

    // Show below the row, or above it if there isn't enough space.
    element.hidden = false;
    const rowRect = this._row.getBoundingClientRect();
    const height = element.offsetHeight;
    let top = rowRect.bottom + 2;
    if (top + height > window.innerHeight - 4) {
      top = Math.max(4, rowRect.top - height - 2);
    }
    element.style.top = `${top}px`;
  },
};

// Sortable columns per table with the value to sort by, and the initial
// direction when a column gets selected for sorting.
const SORT_COLUMNS = {
  processes: {
    type: { value: p => p.type, ascending: true },
    pid: { value: p => p.pid, ascending: true },
    cpu: { value: p => p.cpuTotal, ascending: false },
    memory: { value: p => p.memory, ascending: false },
  },
  pages: {
    location: { value: p => getPageLabel(p), ascending: true },
    cpu: {
      value: p => p.type == "Tab" ? tabCpu.get(p.tabId) : undefined,
      ascending: false,
    },
    memory: {
      value: p => p.type == "Tab" ? tabMemory.get(p.tabId) : undefined,
      ascending: false,
    },
  },
  threads: {
    name: { value: t => t.name, ascending: true },
    pid: { value: t => t.pid, ascending: true },
    cpu: { value: t => t.cpuTotal, ascending: false },
  },
};

const sortState = {
  processes: { by: "cpu", ascending: false },
  pages: { by: "cpu", ascending: false },
  threads: { by: "cpu", ascending: false },
};

function sortList(table, list) {
  const { by, ascending } = sortState[table];
  const { value } = SORT_COLUMNS[table][by];

  list.sort((a, b) => {
    const valueA = value(a) ?? "";
    const valueB = value(b) ?? "";

    // Always list entries without a value (e.g. unnamed threads) last.
    if (valueA === "" || valueB === "") {
      return (valueA === "") - (valueB === "");
    }

    const result = typeof valueA == "string"
      ? valueA.localeCompare(valueB)
      : valueA - valueB;
    return ascending ? result : -result;
  });

  return list;
}

function updateSortIndicator(table) {
  const headers =
    document.querySelectorAll(`table[data-sort-table=${table}] thead td`);
  for (const header of headers) {
    if (header.dataset.sort == sortState[table].by) {
      setAttr(
        header,
        "aria-sort",
        sortState[table].ascending ? "ascending" : "descending"
      );
    } else {
      header.removeAttribute("aria-sort");
    }
  }
}

function sort(table, by) {
  const state = sortState[table];
  if (state.by != by) {
    state.by = by;
    state.ascending = SORT_COLUMNS[table][by].ascending;
  } else {
    state.ascending = !state.ascending;
  }
  updateSortIndicator(table);

  if (table == "processes") {
    if (processes) {
      updateProcessesView();
    }
  } else {
    updateDetailsPane();
  }
}

async function updateDetailsPane() {
  switch (selectedDetailsPane) {
    case "pages":
      pages = getPageInfo(selectedProcesses);
      updatePagesView();
      break;

    case "threads":
      threads = sortList("threads", getThreadInfo(selectedProcesses));
      updateThreadsView();
      break;
  }
}

function selectDetailsPane(event) {
  // The click could be on the count inside the button.
  const paneName = event.currentTarget.name;

  selectedDetailsPane = paneName;

  for (const tab of document.getElementsByClassName("tabcontent")) {
    setAttr(tab, "active", tab.id == paneName);
  }

  const tablinks = document.getElementsByClassName("tablinks");
  for (const link of tablinks) {
    setAttr(link, "active", link.name == paneName);
  }

  // The threads are only part of the process list while the threads pane is
  // shown. The background page sends an update right away when it changes.
  sendPortOptions();
  updateDetailsPane();
}

const DETAILS_MIN_HEIGHT = 80;
const PROCESSES_MIN_HEIGHT = 100;
const SPLITTER_KEY_STEP = 20;

// The height of the details pane as requested by the user. It is kept apart
// from the displayed height, which gets clamped to the available space, so
// that a temporarily small sidebar doesn't permanently shrink the pane.
let desiredDetailsHeight = null;

function setDetailsHeight(height, persist = false) {
  const content = document.getElementById("sidebar-content");

  // The sidebar is hidden or not laid out yet. Keep the current height.
  if (!content.clientHeight) {
    return;
  }

  const fixedHeight = ["history", "splitter"].reduce(
    (sum, id) => sum + document.getElementById(id).offsetHeight, 0
  );

  // Keep a minimum height for both the processes and the details pane.
  const available = content.clientHeight - fixedHeight - PROCESSES_MIN_HEIGHT;
  const clamped = Math.round(
    Math.max(DETAILS_MIN_HEIGHT, Math.min(height, available))
  );

  content.style.setProperty("--details-height", `${clamped}px`);
  if (persist) {
    desiredDetailsHeight = clamped;
    localStorage.setItem("detailsHeight", clamped);
  }
}

// Show the full text of a truncated table cell when hovering over it.
function handleCellHover(event) {
  const cell = event.target.closest("tbody td");
  if (!cell) {
    return;
  }

  // For tree rows only the label can be truncated.
  const label = cell.querySelector(".tree-label");
  const element = label ?? cell;

  const range = document.createRange();
  range.selectNodeContents(element);
  let available = element.clientWidth;
  if (!label) {
    const style = getComputedStyle(cell);
    available -= parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  }
  const truncated = range.getBoundingClientRect().width > available + 0.5;
  const text = element.textContent;

  // Keep a tooltip of the row (e.g. the TID of a thread) visible as well.
  const rowTitle = cell.parentNode.title;
  if (truncated) {
    cell.title = rowTitle ? `${text}\n${rowTitle}` : text;
  } else {
    cell.removeAttribute("title");
  }
}

// Panel with the options of PerfChaser, shown below the options button in the
// heading. It shows the options page, which is also used by about:addons.
const optionsPanel = {
  init() {
    this._button = document.getElementById("options-button");
    this._panel = document.getElementById("options-panel");
    this._frame = document.getElementById("options-frame");

    this._button.addEventListener("click", () => this.toggle());

    // Close the panel when clicking outside of it.
    document.addEventListener("click", event => {
      if (!this._panel.hidden &&
          !this._panel.contains(event.target) &&
          !this._button.contains(event.target)) {
        this.hide();
      }
    });

    // Fit the panel to the options page once it is loaded.
    this._frame.addEventListener("load", () => {
      const { width, height } =
        this._frame.contentDocument.body.getBoundingClientRect();
      this._frame.style.width = `${Math.ceil(width)}px`;
      this._frame.style.height = `${Math.ceil(height)}px`;
    });
  },

  toggle() {
    if (this._panel.hidden) {
      this.show();
    } else {
      this.hide();
    }
  },

  show() {
    // Load the options page each time to show the current settings.
    this._frame.src = "options.html";

    const buttonRect = this._button.getBoundingClientRect();
    this._panel.style.top = `${buttonRect.bottom + 4}px`;
    this._panel.hidden = false;
    setAttr(this._button, "aria-expanded", true);
  },

  // Returns true if the panel was shown.
  hide() {
    if (this._panel.hidden) {
      return false;
    }
    this._panel.hidden = true;
    setAttr(this._button, "aria-expanded", false);
    this._frame.removeAttribute("src");
    return true;
  },
};

function initSplitter() {
  const splitter = document.getElementById("splitter");
  const processInfo = document.getElementById("process-info");

  const savedHeight = parseInt(localStorage.getItem("detailsHeight"));
  if (!isNaN(savedHeight)) {
    desiredDetailsHeight = savedHeight;
    setDetailsHeight(savedHeight);
  }

  splitter.addEventListener("pointerdown", ev => {
    if (ev.button != 0) {
      return;
    }
    ev.preventDefault();

    const startY = ev.clientY;
    const startHeight = processInfo.offsetHeight;

    splitter.setPointerCapture(ev.pointerId);
    setAttr(splitter, "dragging", true);

    const onMove = moveEv => {
      setDetailsHeight(startHeight + startY - moveEv.clientY);
    };
    const onUp = () => {
      splitter.removeEventListener("pointermove", onMove);
      splitter.removeAttribute("dragging");
      setDetailsHeight(processInfo.offsetHeight, true);
    };

    splitter.addEventListener("pointermove", onMove);
    splitter.addEventListener("lostpointercapture", onUp, { once: true });
  });

  splitter.addEventListener("keydown", ev => {
    let delta;
    switch (ev.key) {
      case "ArrowUp":
        delta = SPLITTER_KEY_STEP;
        break;
      case "ArrowDown":
        delta = -SPLITTER_KEY_STEP;
        break;
      default:
        return;
    }
    ev.preventDefault();
    setDetailsHeight(processInfo.offsetHeight + delta, true);
  });
}

window.addEventListener("load", async () => {
  initSplitter();
  initPagesTree();
  initThreadsTree();
  threadTooltip.init();
  // The process table has its own tooltip, which includes the full name.
  for (const id of ["tbody-pages", "tbody-threads"]) {
    document.getElementById(id).addEventListener("mouseover", handleCellHover);
  }
  document.getElementById("tbody-pages")
    .addEventListener("click", selectTabOfPage);

  ({ cpuCount, os } = await callTaskManager("getInfo"));

  setAttr(document.documentElement, "platform", os);

  historyChart = document.getElementById('history-chart');
  historyChartHeight = historyChart.clientHeight;
  updateHistoryChartScale();
  historyChartHeighRatio = historyChartHeight / cpuCount / 100;

  document.getElementById("cpu-count").innerText =
    `${cpuCount} ${cpuCount == 1 ? "core" : "cores"}`;

  win = await browser.windows.getCurrent();

  browser.tabs.onActivated.addListener(handleTabActivated);
  browser.tabs.onUpdated.addListener(handleTabUpdated, { windowId: win.id });

  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  activeTabId = tabs[0].id;
  processesActiveTab = await browser.processes.getProcessesForTab(tabs[0].id);

  connectToBackground();

  for (const table of document.querySelectorAll("table[data-sort-table]")) {
    const name = table.dataset.sortTable;
    updateSortIndicator(name);
    table.tHead.addEventListener("click", ev => {
      const header = ev.target.closest("td[data-sort]");
      if (header) {
        sort(name, header.dataset.sort);
      }
    });
  }

  document.getElementsByTagName("tbody")[0].addEventListener("click", ev => {
    const pid = ev.target.closest("tr")?.pid;
    if (pid === undefined) {
      return;
    }

    if (
      ev.ctrlKey && os !== "mac" ||
      ev.metaKey && os == "mac"
    ) {
      const index = selectedProcesses.indexOf(pid);
      if (index > -1) {
        selectedProcesses.splice(index, 1);
      } else {
        selectedProcesses.push(pid);
      }
    } else {
      selectedProcesses = [pid];
    }

    updateViews();
  });

  document.getElementById("selection-clear")
    .addEventListener("click", clearSelection);
  document.addEventListener("keydown", ev => {
    if (ev.key == "Escape") {
      // Close the options first, if they are shown.
      if (!optionsPanel.hide()) {
        clearSelection();
      }
    }
  });
  optionsPanel.init();

  const detailTabs = document.getElementsByClassName("tablinks");
  for (tab of detailTabs) {
    tab.addEventListener("click", selectDetailsPane);
  }
}, { once: true });

window.addEventListener("resize", () => {
  // The sidebar has not been fully initialized yet.
  if (!historyChart) {
    return;
  }

  // Ensure the processes table keeps its minimum height. Use the requested
  // height, or the default of the style sheet (39vh) without one, and not the
  // displayed height, as it might have been clamped while the window was
  // temporarily small, e.g. when a video enters or leaves the fullscreen mode.
  setDetailsHeight(desiredDetailsHeight ?? window.innerHeight * 0.39);
  updateHistoryChartScale();
  updateDetailsPane();
});
