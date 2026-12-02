1.0.0 / 2026-12-02
==================

  * Overhaul the sidebar UI (#144)
  * Fix sidebar not showing any data in private browsing windows (#145)
  * Assign frames to their tab and mark them for the active tab (#146)
  * Select the related tab when clicking on a page (#147)
  * Show the pages as tree with the frames grouped under their tab (#148)
  * Show the estimated memory usage per tab in the pages table (#149)
  * Show active and inactive threads similar to about:processes (#150)
  * Allow to profile processes and tabs similar to about:processes (#151)
  * Allow to kill processes from the process table (#152)
  * Allow to unload tabs from the pages table (#153)
  * Show the estimated CPU load per tab in the pages table (#154)
  * Show the options in the sidebar and toggle the sidebar via the toolbar (#155)
  * Reduce the overhead of the sidebar for each update (#156)
  * Don't show documents of private windows in non-private sidebars (#157)
  * Don't stop the updates when an invalid update interval gets entered (#159)
  * Get the processes of a tab from its documents instead of the tab weights (#160)
  * Reuse the rows of the same item when updating the sidebar tables (#161)
  * Add performance tests which run in GitHub Actions (#140)
  * Add screenshot tests of the sidebar in light and dark mode (#163)
  * Upgrade to web-ext 10.6.0 (#130)

0.9.1 / 2026-05-05
==================

  * Use the browsing context to retrieve the "useRemoteSubframes" flag (#115)
  * Override dependencies for serialize-javascript and diff until mocha is updated (#113)

0.9.0 / 2026-04-15
==================

  * Improve details pane of the sidebar (#106)
  * Update to a number input field for the interval (#105)
  * Add testing infrastructure and basic Webdriver tests (#104)
  * Re-add extension popup to access options (#103)
  * Make active processes in dark mode less visualle prominent (#102)
  * Colorize processes to identify high CPU load (#101)
  * Add support for dark mode (#99)
  * Calculate idle time based on all processes (#97)
  * Ignore errors when sending messages to the sidebar which might be closed. (#96)

## 0.8.2 / 2025-09-09

* Calculate CPU idle value based on total CPU load
* Replace usage of Cu.now with ChromeUtils.now (#90)
* chore: fix typo manifest.rdf to src/manifest.json in README (#87)

## 0.8.1 / 2025-01-24

Note that this release requires at minimum Firefox 128.

* Use ESM module import because JSM modules can no longer be imported (#83)

## 0.8.0 / 2023-08-04

Note that this release requires at minimum Firefox 117.

* Stop importing of Services.jsm which is no longer possible (#78)

## 0.7.0 / 2023-04-11

* Fixed font sizes by removing dependency on common.css (#53)

## 0.6.1 / 2021-12-17

* Fix process filtering for pages and threads view (#69)

## 0.6.0 / 2021-12-13

* Update handling of CPU value for cpuTime (#65)

## 0.5.0 / 2021-10-05

* Make use of performance improvements when collecting memory information (#61)

## 0.4.0 / 2021-04-22

* Improve sidebar styles for Linux and Windows platform (#58)
* Scale cpu load values to match the ones from the system's task manager (#57)
* Fix text color of selected row for Proton changes (#56)
* Move retrieval of CPU and platform info to background script (#54)
* Convert XPI build command to npm script (#49)
* Restrict maximum CPU load to 100% in history chart on Windows (#48)
* Support for multiple process selection (#47)
* Account for CPU count when drawing history graph (#45)
* Show CPU count in history chart's heading. (#44)
* Added process and pages count to details pane (#43)
* Added code of conduct and .gitignore (#42)
* Fix unintentional rename of updates.json to upates.json.

## v0.3.0 / 2021-03-14

* Use document's URI instead of title to better identify windows (#38)
* Refresh processes immediately when sidebar has been loaded (#37)
* Always update history chart (#36)
* Align font size to other sidebar panels (#35)
* Move CPU history chart to the top of the sidebar. (#34)
* Cache history chart properties to avoid extra calculation and layout flushes (#33)
* Initialize details pane without triggering a click event (#31)
* Directly access the background script from the sidebar (#29)

## v0.2.1 / 2021-03-01

* Release version 0.2.1 (#20)
* Fix extension update by usinig a JSON file (#19)
* Fix broken links in update.rdf (#18)

## v0.2 / 2021-03-01

* Release version 0.2 (#16)
* Display history chart for system and user CPU load (#15)
* Display kernel and cpu usage in details pane (#14)
* Remove process name from details pane (#13)
* Use circular buffer in background script to keep history of processes (#12)
* Add temporary install instructions (#7)
* Update README.md for install instructions
* Update README.md
* Add screenshot to README.

## v0.1 / 2021-02-07

* Added XPI for nightly build..
* Add support for extension update.
* Disable the non-functional toolbar popup menu.
* Set min-width for sidebar
* Updated README for installation and development
* Added hidden .web-extension-id file.
* Added npm script to run the extension in Firefox.
* Added build script.
* Move processing of process data from Experiments API to background script.
* Add support for listing pages of current process.
* Add process details pane.
* Allow output of memory usage in GB.
* Only submit necessary process information in "process-list" message.
* Add thread list to process details view.
* Added details and threads panels for process info.
* updateView has to use global variables.
* Only sort process list for new data or updated sort settings
* Add process details pane and process selection.
* Simplify CSS definitions
* Make idle processes more obvious.
* Fallback to parent process as selected process if no content processes match.
* Gray out idle processes in process list.
* Highlight processes in use by currently selected tab.
* Fix update interval timer handling.
* Revert default update interval to 5s.
* Allow to tweak the update interval via toolbar popup.
* Request initial process list when sidebar gets opened.
* Sort by CPU per default.
* Don't capitalize process type values in sidebar.
* Add listener for onMessage with "load" event.
* Default to descending when switching sortable columns.
* Use sans-serif for table entries in sidebar for better alignment.
* Adjust column width for CPU and memory.
* Remove parseInt from sorting given that values are numbers by default.
* Some optimizations and initial support for sorting
* Reduce default update interval to 5s.
* Disable handling of threads.
* Add how to run details to readme.
* Add current CPU usage
* Rename cpu total properties.
* Add cpu total to processes and threads.
* Return a process list instead of a hierarchical process tree.
* Initial commit
