const NS_PER_MS = 1000 * 1000;

// TODO: read from settings
const INTERVAL_PROCESS_UPDATE = 5; // seconds

// Number of updates to keep the CPU load for, which is the number of entries
// the chart of the sidebar shows, see HISTORY_CHART_ENTRIES in sidebar.js.
const HISTORY_ENTRIES = 60;

class TaskManager extends Object {
  constructor() {
    super();

    // TODO: Set enabled status based on global setting and selected sidebar
    // process pane.
    this.includeThreads = true;
    this.includeWindows = true;

    this.interval_process_update = INTERVAL_PROCESS_UPDATE;

    this.lastSnapshotTime;
    // The processes of the last update, with all their details.
    this.currentProcessList = null;
    // The CPU load per process id of the last updates, oldest first. Only the
    // CPU load is kept, as full process lists of all updates would need a lot
    // of memory, e.g. for the threads.
    this.cpuHistory = [];
    // Weights to split the resources of processes between tabs.
    this.tabWeights = [];

    browser.alarms.onAlarm.addListener(this.refreshProcesses.bind(this));
    browser.runtime.onMessage.addListener(this.handleMessage.bind(this));

    // Connected sidebars with their options, see handleConnect().
    this.sidebarPorts = new Map();
    browser.runtime.onConnect.addListener(this.handleConnect.bind(this));

    // The state of the profiler, which gets updated via an event instead of
    // polling it with each update.
    this.profilerState = { active: false, session: null };
    browser.processes.onProfilerStateChanged.addListener(state => {
      this.profilerState = state;
      this.sendUpdates();
    });
    browser.processes.getProfilerState().then(state => {
      this.profilerState = state;
    });

    this.createProcessInfoAlarm();

    this._initializedPromise = new Promise(async resolve => {
      this.cpuInfo = await browser.processes.getCPUInfo();
      this.platformInfo = await browser.runtime.getPlatformInfo();

      resolve();
    });
  }

  get cpuCount() {
    return this.cpuInfo.count;
  }

  get os() {
    return this.platformInfo.os;
  }

  async createProcessInfoAlarm() {
    if (browser.alarms.get("get-process-info")) {
      browser.alarms.clear("get-process-info");
    }

    // Makes sure we have initial data to compare with when the
    // first alarm for refreshProcesses is fired.
    if (!this.currentProcessList) {
      await this.updateProcesses();
    }

    browser.alarms.create("get-process-info", {
      when: Date.now(),
      periodInMinutes: this.interval_process_update / 60,
    });
  }

  handleMessage(request) {
    switch (request.name) {
      case "set-update-interval":
        // An invalid interval would stop the updates. Intervals below the
        // minimum of the options are fine, e.g. for the performance tests.
        if (!(Number.isFinite(request.interval) && request.interval > 0)) {
          console.error(`Invalid update interval: ${request.interval}`);
          break;
        }
        this.interval_process_update = request.interval;
        this.createProcessInfoAlarm();
        break;

      case "get-settings":
        return Promise.resolve({
          interval: this.interval_process_update,
        });

      case "task-manager":
        // Only return a promise for requests to respond to.
        return this.handleRequest(request.method, request.args ?? []);
    }
  }

  // Requests from the sidebar, which cannot access the background page
  // directly from private windows.
  async handleRequest(method, args) {
    await this.ready();

    switch (method) {
      case "getInfo":
        return { cpuCount: this.cpuCount, os: this.os };
      case "getProcessThreads":
        return this.getProcessThreads(...args);
      case "getHistory":
        return this.getHistory(...args);
      case "refreshProcesses":
        return this.refreshProcesses();
    }

    throw new Error(`Unknown task manager request: ${method}`);
  }

  async ready() {
    return this._initializedPromise;
  }

  async refreshProcesses() {
    await this.updateProcesses();
    this.sendUpdates();
  }

  async updateProcesses() {
    const { timeStamp, processes, tabWeights } = await browser.processes.getProcessInfo(
      this.includeThreads,
      this.includeWindows
    );

    const timeDelta = (timeStamp - this.lastSnapshotTime) * NS_PER_MS;
    // CPU load of processes and threads is relative to a single CPU core on
    // all platforms, so that a value of 100% means one core is fully busy.
    const ratio = 100 / timeDelta;

    this.lastSnapshotTime = timeStamp;

    const mappedProcesses = processes.map(process => {
      const previousProcess =
        this.currentProcessList?.find(p => p.pid == process.pid);

      if (previousProcess) {
        process.cpuTotal = (process.cpuTime - previousProcess.cpuTime) * ratio;
      } else {
        process.cpuTotal = 0;
      }

      // Starting with Firefox 94 the memory property improves performance
      // when retrieving used memory. For older releases keep backward
      // compatibility.
      if (typeof(process.memory) == "undefined") {
        process.memory = process.residentMemory;
      }

      process.threads = process.threads.map(thread => {
        const previousThread =
          previousProcess?.threads.find(t => t.tid == thread.tid);

        if (previousThread) {
          thread.cpuTotal = (thread.cpuTime - previousThread.cpuTime) * ratio;
          // Like about:processes a thread has activity when it used CPU time
          // or CPU cycles since the last update. The cycle count is only
          // available on some platforms, but also catches short activity
          // which isn't reflected in the CPU time.
          thread.hasActivity = thread.cpuTime > previousThread.cpuTime ||
            thread.cpuCycleCount > previousThread.cpuCycleCount;
        } else {
          thread.cpuTotal = 0;
          thread.hasActivity = false;
        }

        return thread;
      });
      process.activeThreadCount =
        process.threads.filter(thread => thread.hasActivity).length;

      return process;
    });

    this.currentProcessList = mappedProcesses;
    this.tabWeights = tabWeights;
    this.cpuHistory.push(
      new Map(mappedProcesses.map(process => [process.pid, process.cpuTotal]))
    );
    if (this.cpuHistory.length > HISTORY_ENTRIES) {
      this.cpuHistory.shift();
    }
  }

  /**
   * The current list of processes. As it gets copied for each request, the
   * threads, which are the biggest part of it, are only included on demand.
   */
  getProcessList({ threads = false, private: isPrivate = false } = {}) {
    // Like about:processes only include the documents and tabs of either
    // private or non-private windows, so that no information leaks from
    // private windows into non-private ones, or the other way around.
    const processes = this.currentProcessList.map(process => {
      const copy = {
        ...process,
        windows: process.windows.filter(win => win.isPrivate == isPrivate),
      };
      if (!threads) {
        delete copy.threads;
      }
      return copy;
    });
    const tabWeights = this.tabWeights.filter(
      entry => entry.isPrivate == isPrivate
    );
    return { processes, tabWeights };
  }

  // Sidebars are connected via ports, so that updates are only sent to open
  // sidebars, and each sidebar only gets the data it needs.
  handleConnect(port) {
    if (port.name != "sidebar") {
      return;
    }

    // Until the sidebar tells otherwise, assume a private window, so that it
    // never gets data of private windows unintentionally.
    this.sidebarPorts.set(port, { threads: false, pids: [], private: true });
    port.onDisconnect.addListener(() => this.sidebarPorts.delete(port));
    port.onMessage.addListener(message => {
      if (message.name == "set-options") {
        // E.g. the threads pane got shown, or the selection changed.
        this.sidebarPorts.set(port, {
          threads: !!message.threads,
          pids: message.pids ?? [],
          private: !!message.private,
        });
        this.sendUpdate(port);
      }
    });

    this.ready().then(() => this.sendUpdate(port));
  }

  sendUpdate(port) {
    const options = this.sidebarPorts.get(port);
    if (!options || !this.currentProcessList) {
      return;
    }

    try {
      port.postMessage({
        name: "update",
        ...this.getProcessList(options),
        history: this.getHistory(options.pids),
        historyPids: options.pids,
        profilerState: this.profilerState,
      });
    } catch (error) {
      // The sidebar got closed in the meantime.
      this.sidebarPorts.delete(port);
    }
  }

  sendUpdates() {
    for (const port of this.sidebarPorts.keys()) {
      this.sendUpdate(port);
    }
  }

  getProcessThreads(pid) {
    return this.currentProcessList
      .find(process => process.pid == pid)?.threads ?? [];
  }

  getHistory(pids = []) {
    return this.cpuHistory.map(cpuByPid => {
      let cpuTotal = 0;
      for (const [pid, cpu] of cpuByPid) {
        if (pids.length == 0 || pids.includes(pid)) {
          cpuTotal += cpu;
        }
      }
      return { cpuTotal };
    });
  }
}

var taskManager = new TaskManager();

// The toolbar button opens and closes the sidebar.
browser.browserAction.onClicked.addListener(() => {
  browser.sidebarAction.toggle();
});

