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
// Weights per tab to split the resources of processes between tabs.
var tabWeights = [];
// Estimated memory usage per tab id.
var tabMemory = new Map();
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

async function handleMessage(request) {
  switch (request.name) {
    case "process-list-updated":
      ({ processes, tabWeights } = await callTaskManager("getProcessList"));
      tabMemory = getTabMemory();
      // Drop selected processes which no longer exist.
      selectedProcesses = selectedProcesses.filter(
        pid => processes.some(process => process.pid == pid)
      );
      updateViews();
  }
}

function formatMemory(bytes) {
  if (bytes > BYTES_TO_GIGABYTE) {
    return `${(bytes / BYTES_TO_GIGABYTE).toFixed(1)} GB`;
  }
  return `${(bytes / BYTES_TO_MEGABYTE).toFixed(1)} MB`;
}

// Estimate the memory usage of each tab, similar to about:processes. The
// memory of each process gets split between the tabs with frames in that
// process, based on the weights of their frames.
function getTabMemory() {
  const totalWeights = new Map();
  for (const { weights } of tabWeights) {
    for (const [pid, weight] of Object.entries(weights)) {
      totalWeights.set(pid, (totalWeights.get(pid) ?? 0) + weight);
    }
  }

  const memoryByPid = new Map(
    processes.map(process => [String(process.pid), process.memory])
  );

  const result = new Map();
  for (const { tabId, weights } of tabWeights) {
    let memory = 0;
    for (const [pid, weight] of Object.entries(weights)) {
      memory += (memoryByPid.get(pid) ?? 0) * weight / totalWeights.get(pid);
    }
    result.set(tabId, memory);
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
    return val;
  }, {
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
    process.threads.map(thread => ({ ...thread, pid: process.pid }))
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

function isActiveThread(thread) {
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
const HISTORY_CHART_ENTRIES = 60;

function updateHistoryChartScale() {
  historyChartWidth = historyChart.clientWidth;
  historyChartDeltaX =
    (historyChartWidth - 2 - HISTORY_CHART_LEFT) / (HISTORY_CHART_ENTRIES - 1);
}

async function updateHistoryChart() {
  const history = (await callTaskManager("getHistory", selectedProcesses))
    .slice(-HISTORY_CHART_ENTRIES);

  const chartCpuTotal = document.getElementById("chart-cpu-total");

  let currentX = historyChartWidth - 2 + historyChartDeltaX;

  const points = history.reduceRight((points, item) => {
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
    history.length
      ? `${points.cpuTotal}${currentX},${historyChartHeight} ${rightX},${historyChartHeight}`
      : ""
  );
}

function updateProcessesView() {
  // Sort on each update, because the values of the processes change.
  processes = sortList("processes", processes);

  const content = document.getElementById("tbody-processes");
  let reuseableRow = content.firstChild;

  processes.forEach(process => {
    let row;
    let type;
    let pid;
    let cpu;
    let memory;

    if (reuseableRow) {
      row = reuseableRow;
      type = reuseableRow.firstChild;
      pid = type.nextSibling;
      cpu = pid.nextSibling;
      memory = cpu.nextSibling;
      reuseableRow = reuseableRow.nextSibling;
    } else {
      row = document.createElement("tr");
      type = document.createElement("td");
      type.appendChild(document.createTextNode(""));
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

      content.appendChild(row);
    }

    type.firstChild.data = process.type;
    pid.firstChild.data = process.pid;
    cpu.firstChild.data = process.cpuTotal.toFixed(1);

    memory.firstChild.data = formatMemory(process.memory);

    const active = isActiveProcess(process);

    const selected =
      selectedProcesses.includes(process.pid) ||
      process.isParent && selectedProcesses == [];

    row.pid = process.pid;

    row.setAttribute("active", active);
    row.setAttribute("cpu-level", getCpuLevel(process.cpuTotal));
    row.setAttribute("idle", process.cpuTotal == 0.0);
    row.setAttribute("selected", selected);
  });

  while (reuseableRow) {
    var nextSibling = reuseableRow.nextSibling;
    reuseableRow.remove();
    reuseableRow = nextSibling;
  }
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
  selectionInfo.hidden = selectedProcesses.length == 0;
  document.getElementById("selection-count").innerText =
    selectedProcesses.length;

  const cpuTotal = document.getElementById("cpu-total");
  const processCount = document.getElementById("process-count");
  const threadCount = document.getElementById("thread-count");
  const pageCount = document.getElementById("page-count");

  // Show the load as share of the total CPU capacity.
  const cpuLoad = details.cpuTotal / cpuCount;
  cpuTotal.innerText = `${cpuLoad.toFixed(1)} %`;
  cpuTotal.setAttribute("cpu-level", getCpuLevel(cpuLoad));

  processCount.innerText = details.processCount;
  threadCount.innerText = details.threadCount;
  pageCount.innerText = details.pageCount;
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
    columnCount: 2,
    showIcons: true,
    // Only tabs and the group of documents without a tab have children.
    getKey: page => page.isGroup ? "unassigned" : page.tabId,
    formatChildCount: (count, page) => {
      const noun = page.isGroup ? "document" : "frame";
      return `${count} ${noun}${count == 1 ? "" : "s"}`;
    },
    renderRow: (row, page) => {
      // Only tabs have an estimated memory usage.
      const memory = page.type == "Tab" ? tabMemory.get(page.tabId) : null;
      row.cells[1].textContent = memory != null ? formatMemory(memory) : "";

      updatePageIcon(row, page);

      if (page.isGroup) {
        row.label.textContent = "Not in a tab";
        row.title = "Documents which cannot be assigned to a tab. These are " +
          "usually pages kept in memory for going back and forward, " +
          "documents being unloaded, or the preloaded New Tab page.";
      } else {
        row.label.textContent = getPageLabel(page);
        // Show the full URL when hovering.
        row.title = page.documentURI;
      }

      row.tabId = page.tabId;
      row.setAttribute("active", page.tabId != null && page.tabId == activeTabId);
      row.setAttribute("has-tab", page.tabId != null);
      row.setAttribute("context", !!page.isContext);
      row.setAttribute("group", !!page.isGroup);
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
  row.setAttribute("icon", isTab ? "tab" : "none");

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

function updateThreadsView() {
  const content = document.getElementById("tbody-threads");
  let reuseableRow = content.firstChild;

  threads.forEach(thread => {
    let row;
    let type;
    let pid;
    let cpu;

    if (reuseableRow) {
      row = reuseableRow;
      type = reuseableRow.firstChild;
      pid = type.nextSibling;
      cpu = pid.nextSibling;
      reuseableRow = reuseableRow.nextSibling;
    } else {
      row = document.createElement("tr");
      type = document.createElement("td");
      type.appendChild(document.createTextNode(""));
      row.appendChild(type);

      pid = document.createElement("td");
      pid.appendChild(document.createTextNode(""));
      row.appendChild(pid);

      cpu = document.createElement("td");
      cpu.appendChild(document.createTextNode(""));
      row.appendChild(cpu);

      content.appendChild(row);
    }

    // Some threads don't have a name.
    type.firstChild.data = thread.name || "(unnamed)";
    type.setAttribute("unnamed", !thread.name);
    pid.firstChild.data = thread.pid;
    cpu.firstChild.data = thread.cpuTotal.toFixed(1);

    row.title = `TID: ${thread.tid}`;
    row.setAttribute("active", isActiveThread(thread));
    row.setAttribute("idle", thread.cpuTotal == 0.0);
  });

  while (reuseableRow) {
    var nextSibling = reuseableRow.nextSibling;
    reuseableRow.remove();
    reuseableRow = nextSibling;
  }
}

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
  pages: { by: "memory", ascending: false },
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
      header.setAttribute(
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
      threads = getThreadInfo(selectedProcesses);
      threads = sortList("threads", threads);
      updateThreadsView();
      break;
  }
}

function selectDetailsPane(event) {
  // The click could be on the count inside the button.
  const paneName = event.currentTarget.name;

  selectedDetailsPane = paneName;

  for (const tab of document.getElementsByClassName("tabcontent")) {
    tab.setAttribute("active", tab.id == paneName);
  }

  const tablinks = document.getElementsByClassName("tablinks");
  for (const link of tablinks) {
    link.setAttribute("active", link.name == paneName);
  }

  updateDetailsPane();
}

const DETAILS_MIN_HEIGHT = 80;
const PROCESSES_MIN_HEIGHT = 100;
const SPLITTER_KEY_STEP = 20;

function setDetailsHeight(height, persist = false) {
  const content = document.getElementById("sidebar-content");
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

function initSplitter() {
  const splitter = document.getElementById("splitter");
  const processInfo = document.getElementById("process-info");

  const savedHeight = parseInt(localStorage.getItem("detailsHeight"));
  if (!isNaN(savedHeight)) {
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
    splitter.setAttribute("dragging", true);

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
  for (const id of ["tbody-processes", "tbody-pages", "tbody-threads"]) {
    document.getElementById(id).addEventListener("mouseover", handleCellHover);
  }
  document.getElementById("tbody-pages")
    .addEventListener("click", selectTabOfPage);

  ({ cpuCount, os } = await callTaskManager("getInfo"));

  document.documentElement.setAttribute("platform", os);

  historyChart = document.getElementById('history-chart');
  historyChartHeight = historyChart.clientHeight;
  updateHistoryChartScale();
  historyChartHeighRatio = historyChartHeight / cpuCount / 100;

  document.getElementById("cpu-count").innerText =
    `${cpuCount} ${cpuCount == 1 ? "core" : "cores"}`;

  win = await browser.windows.getCurrent();

  // Don't return the promise, otherwise this page would respond to messages
  // meant for the background page.
  browser.runtime.onMessage.addListener(request => {
    handleMessage(request);
  });
  browser.tabs.onActivated.addListener(handleTabActivated);
  browser.tabs.onUpdated.addListener(handleTabUpdated, { windowId: win.id });

  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  activeTabId = tabs[0].id;
  processesActiveTab = await browser.processes.getProcessesForTab(tabs[0].id);

  callTaskManager("refreshProcesses");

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
    const pid = ev.target.parentNode.pid;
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
      clearSelection();
    }
  });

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

  // Ensure the processes table keeps its minimum height.
  const processInfo = document.getElementById("process-info");
  setDetailsHeight(processInfo.offsetHeight);
  updateHistoryChartScale();
  updateDetailsPane();
});
