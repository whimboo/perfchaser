window.BENCHMARK_DATA = {
  "lastUpdate": 1798462914488,
  "repoUrl": "https://github.com/whimboo/perfchaser",
  "entries": {
    "PerfChaser performance (Linux)": [
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a925cf708641a5d2ec56d5fb225acb969d61b3c9",
          "message": "Add performance tests which run in GitHub Actions (#140)\n\nThe performance tests measure the extension from the outside, so that any\nrevision can be measured and compared with another one, even when its\nimplementation changed:\n\n- The CPU time of the extension process, its main thread, and the parent\n  process, and the memory of the extension process.\n- The number of DOM changes of the sidebar, via a mutation observer.\n- The number of IPC messages of the main thread of the extension\n  process, via the IPC markers of the profiler.\n\nEach run opens 20 tabs with two cross-origin frames each, sets the update\ninterval to 1 second, and measures with the sidebar open and closed.\nRevisions are measured alternately, and the report shows the median of\nall runs with the ratio of head to base. As timings vary between runs,\nthey only warn about possible regressions. The DOM changes only warn for\nnow as well, as they also grow with new features of the sidebar, and only\na regression of the IPC messages fails.\n\nThe tests can be run locally via \"npm run test:perf\", and run on GitHub\nfor each pull request which changes the extension, comparing it with its\nbase branch. They only run on Linux by default. To also run them on macOS\nand Windows, add the \"perf-all-platforms\" label to the pull request, or\nstart the workflow manually.\n\nTo support this, the test helper can install the extension from another\ndirectory, and turn off the verbose logging of geckodriver and Marionette.",
          "timestamp": "2026-11-30T15:05:57Z",
          "url": "https://github.com/whimboo/perfchaser/commit/a925cf708641a5d2ec56d5fb225acb969d61b3c9"
        },
        "date": 1796052079411,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 433.1,
            "unit": "ms/min",
            "extra": "runs: 419.47, 433.10, 451.22\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 360,
            "unit": "ms/min",
            "extra": "runs: 340.00, 360.00, 380.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1607.81,
            "unit": "ms/min",
            "extra": "runs: 1562.56, 1607.81, 1706.20\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 37.02,
            "unit": "MB",
            "extra": "runs: 37.02, 36.98, 37.14\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7534.00, 7534.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2044,
            "unit": "/min",
            "extra": "runs: 2044.00, 2048.00, 2044.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 117.52,
            "unit": "ms/min",
            "extra": "runs: 117.42, 117.52, 127.51\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 80,
            "unit": "ms/min",
            "extra": "runs: 80.00, 80.00, 100.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 580.11,
            "unit": "ms/min",
            "extra": "runs: 475.83, 614.15, 580.11\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "227d0fe78db350ec6010fae0b5b1efebf7abddaf",
          "message": "Use the Firefox path of the setup action for the performance tests (#141)\n\nOn Windows the Firefox found via the PATH in Git Bash lacks the \".exe\"\nextension, so geckodriver refused to start it. Use the path reported by\nthe setup action on all platforms instead, which also replaces the\nhard-coded path on Linux.",
          "timestamp": "2026-11-30T20:15:06Z",
          "url": "https://github.com/whimboo/perfchaser/commit/227d0fe78db350ec6010fae0b5b1efebf7abddaf"
        },
        "date": 1796070357025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 516.98,
            "unit": "ms/min",
            "extra": "runs: 482.92, 516.98, 539.08\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 420,
            "unit": "ms/min",
            "extra": "runs: 400.00, 420.00, 440.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2054.69,
            "unit": "ms/min",
            "extra": "runs: 1759.98, 2054.69, 2058.41\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 37.52,
            "unit": "MB",
            "extra": "runs: 37.53, 37.52, 37.21\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7534.00, 7534.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2048,
            "unit": "/min",
            "extra": "runs: 2048.00, 2044.00, 2048.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 128.88,
            "unit": "ms/min",
            "extra": "runs: 125.41, 132.42, 128.88\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 80.00, 120.00, 100.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 660.08,
            "unit": "ms/min",
            "extra": "runs: 660.08, 647.39, 662.58\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a5b73f9112ee502f695db1b4bc8d9fa4780b8e9c",
          "message": "Show all platforms in the same charts of the stored performance results (#142)\n\n* Show all platforms in the same charts of the stored performance results\n\nThe default page of github-action-benchmark shows a separate section per\nplatform, which makes it hard to compare the platforms and to see whether\na change affected all of them. The new page shows one chart per metric\nwith one line per platform, grouped by the sidebar scenario. Hovering a\npoint shows the values of all platforms for that run, and each chart has\na table with the values as well.\n\nThe page is part of the repository, and the \"Store performance results\"\nworkflow copies it to the gh-pages branch after storing the results. Pull\nrequests which only change the page don't run the performance tests.\n\n* Update the page of the performance results without measuring again\n\nChanges of the page don't affect the measurements, so a push to the\nmaster branch which only changes it no longer runs the performance tests\non all platforms. Instead the \"Store performance results\" workflow runs\ndirectly for it, and only copies the page to the gh-pages branch.\n\nAs results might get stored at the same time, the push of the page gets\nretried after rebasing.",
          "timestamp": "2026-11-30T21:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/a5b73f9112ee502f695db1b4bc8d9fa4780b8e9c"
        },
        "date": 1796072977537,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 430.58,
            "unit": "ms/min",
            "extra": "runs: 438.72, 430.58, 428.38\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 360,
            "unit": "ms/min",
            "extra": "runs: 360.00, 340.00, 360.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1763.37,
            "unit": "ms/min",
            "extra": "runs: 1656.58, 1763.37, 1816.65\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 37.03,
            "unit": "MB",
            "extra": "runs: 37.03, 37.17, 37.01\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7582,
            "unit": "/min",
            "extra": "runs: 7534.00, 7582.00, 7582.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2044,
            "unit": "/min",
            "extra": "runs: 2048.00, 2044.00, 2044.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 119.07,
            "unit": "ms/min",
            "extra": "runs: 116.94, 119.07, 119.31\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 100.00, 80.00, 100.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 764.67,
            "unit": "ms/min",
            "extra": "runs: 764.67, 893.13, 631.49\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4abaec6f00ea6ec36f4fc733ed6baddfd7e936a3",
          "message": "Run the tests for pull requests to any branch (#143)\n\nStacked pull requests are based on the branch of another pull request,\nso the tests and the performance tests didn't run for them. The\nperformance tests compare with the base branch of the pull request, so\neach of them only reports the changes of its own commits.",
          "timestamp": "2026-11-30T21:32:39Z",
          "url": "https://github.com/whimboo/perfchaser/commit/4abaec6f00ea6ec36f4fc733ed6baddfd7e936a3"
        },
        "date": 1796075290345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 534.36,
            "unit": "ms/min",
            "extra": "runs: 529.96, 566.30, 534.36\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 440,
            "unit": "ms/min",
            "extra": "runs: 440.00, 480.00, 440.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1906.76,
            "unit": "ms/min",
            "extra": "runs: 1902.10, 2082.20, 1906.76\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 37.44,
            "unit": "MB",
            "extra": "runs: 37.38, 37.59, 37.44\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7536.00, 7534.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2044,
            "unit": "/min",
            "extra": "runs: 2048.00, 2044.00, 2044.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 137.03,
            "unit": "ms/min",
            "extra": "runs: 137.03, 135.43, 141.37\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 100.00, 120.00, 120.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 559.66,
            "unit": "ms/min",
            "extra": "runs: 559.66, 555.28, 708.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d021967c73f60c6cb5fe264bf2a7570a1733cd9e",
          "message": "Fix sidebar not showing any data in private browsing windows\n\nExtension pages in private browsing windows cannot access the\nbackground page, so runtime.getBackgroundPage() returns null and the\nsidebar failed to initialize.\n\n- Request all data from the background page via runtime messaging,\n  which also works in private browsing windows.\n- Let the background page respond to requests for the platform\n  information, the current process list, the CPU history, and to\n  refresh the process list.\n- Compute the process details, pages and threads in the sidebar from\n  the received process list.\n- Retry requests for a few seconds when the background page is not\n  loaded yet, e.g. when the sidebar gets restored at startup.\n- Don't return a promise from the sidebar's message listener so that\n  it doesn't respond to messages meant for the background page.\n- Ignore resize events until the sidebar has been initialized.",
          "timestamp": "2026-11-28T13:08:22Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d021967c73f60c6cb5fe264bf2a7570a1733cd9e"
        },
        "date": 1796077287706,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 709.66,
            "unit": "ms/min",
            "extra": "runs: 711.43, 709.66, 678.97\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 620,
            "unit": "ms/min",
            "extra": "runs: 620.00, 620.00, 580.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2059.4,
            "unit": "ms/min",
            "extra": "runs: 2197.33, 2029.14, 2059.40\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 38.34,
            "unit": "MB",
            "extra": "runs: 38.72, 38.13, 38.34\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22480,
            "unit": "/min",
            "extra": "runs: 22480.00, 22480.00, 22474.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2044,
            "unit": "/min",
            "extra": "runs: 2044.00, 2044.00, 2048.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 149.7,
            "unit": "ms/min",
            "extra": "runs: 152.28, 148.60, 149.70\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 120.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 664.23,
            "unit": "ms/min",
            "extra": "runs: 824.48, 664.23, 660.53\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d",
          "message": "Select the related tab when clicking on a page\n\n- Activate the tab, and focus its window, when clicking on the name of\n  a page or frame which belongs to a tab.\n- Only show the clickable styling for pages which belong to a tab.\n- Log an error when the tab cannot be selected, e.g. because it has\n  been closed in the meantime.",
          "timestamp": "2026-11-28T13:21:30Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d"
        },
        "date": 1796077576109,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 947.58,
            "unit": "ms/min",
            "extra": "runs: 964.49, 896.74, 947.58\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 860,
            "unit": "ms/min",
            "extra": "runs: 880.00, 800.00, 860.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2031.99,
            "unit": "ms/min",
            "extra": "runs: 2031.99, 2045.66, 1982.77\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 40.97,
            "unit": "MB",
            "extra": "runs: 41.55, 40.81, 40.97\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22486,
            "unit": "/min",
            "extra": "runs: 22480.00, 22518.00, 22486.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3668,
            "unit": "/min",
            "extra": "runs: 3664.00, 3668.00, 3668.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 157.07,
            "unit": "ms/min",
            "extra": "runs: 144.84, 159.31, 157.07\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 120.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 661.09,
            "unit": "ms/min",
            "extra": "runs: 657.82, 661.09, 678.06\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d",
          "message": "Select the related tab when clicking on a page\n\n- Activate the tab, and focus its window, when clicking on the name of\n  a page or frame which belongs to a tab.\n- Only show the clickable styling for pages which belong to a tab.\n- Log an error when the tab cannot be selected, e.g. because it has\n  been closed in the meantime.",
          "timestamp": "2026-11-28T13:21:30Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d"
        },
        "date": 1796077756437,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1169.91,
            "unit": "ms/min",
            "extra": "runs: 1171.61, 1042.29, 1169.91\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1040,
            "unit": "ms/min",
            "extra": "runs: 1040.00, 940.00, 1060.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2267.82,
            "unit": "ms/min",
            "extra": "runs: 2382.50, 2134.80, 2267.82\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 41.04,
            "unit": "MB",
            "extra": "runs: 40.89, 41.23, 41.04\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22486,
            "unit": "/min",
            "extra": "runs: 22480.00, 22534.00, 22486.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3668,
            "unit": "/min",
            "extra": "runs: 3668.00, 3668.00, 3664.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 171.67,
            "unit": "ms/min",
            "extra": "runs: 165.51, 171.67, 175.19\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 140.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 787.2,
            "unit": "ms/min",
            "extra": "runs: 775.29, 787.20, 791.14\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "09a75847b5955333cd35ce4eae855e2a11a38005",
          "message": "Show the pages as tree with the frames grouped under their tab\n\nAdd a reusable TreeTable component (tree-table.js) which renders a tree\ninto the body of an HTML table:\n\n- Only create rows for visible nodes, and reuse existing rows when the\n  tree gets updated.\n- Expand and collapse nodes via a toggle, and remember the state per\n  node. Expand or collapse all nodes by clicking with the Alt key.\n- Optionally show an icon before the label of each row.\n- Optionally show the number of children after the label, which stays\n  visible by shortening long labels with an ellipsis.\n- Use the ARIA treegrid roles and states for accessibility.\n\nUse it for the pages table:\n\n- Group the frames of each tab under the tab, collapsed by default.\n- Remove the \"Type\" column, which is no longer needed because frames are\n  listed under their tab, and sort by the page name by default.\n- Sort tabs and the frames within each tab by the selected column, and\n  by name for entries with the same value.\n- Show the favicon of tabs before their name. Only icons which are\n  available as data URI are used, so no network requests are necessary.\n  To not transfer the icons with each process update, only a key which\n  changes with the icon is included, and the sidebar requests the icon\n  via the new getTabIcon() API when the key changes.\n- Show the tab of frames from the selected processes as context, even\n  when the tab itself runs in another process.\n- Group all documents which cannot be assigned to a tab, e.g. pages in\n  the back-forward cache or the preloaded New Tab page, at the end.\n- Only select the tab when clicking on the label, and not the toggle.\n- Show the full text of a truncated label on hover, without the number\n  of children.",
          "timestamp": "2026-11-28T13:50:40Z",
          "url": "https://github.com/whimboo/perfchaser/commit/09a75847b5955333cd35ce4eae855e2a11a38005"
        },
        "date": 1796077957742,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1096.58,
            "unit": "ms/min",
            "extra": "runs: 1066.81, 1096.58, 1138.85\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 980,
            "unit": "ms/min",
            "extra": "runs: 940.00, 980.00, 1020.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2232.9,
            "unit": "ms/min",
            "extra": "runs: 2277.09, 2098.72, 2232.90\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 41.41,
            "unit": "MB",
            "extra": "runs: 41.41, 40.85, 41.57\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 26152,
            "unit": "/min",
            "extra": "runs: 26144.00, 26152.00, 26152.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3664,
            "unit": "/min",
            "extra": "runs: 3664.00, 3668.00, 3664.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 159.31,
            "unit": "ms/min",
            "extra": "runs: 156.83, 159.31, 169.42\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 140.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 768.38,
            "unit": "ms/min",
            "extra": "runs: 768.38, 694.50, 770.41\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "365cbfbe9a671153273ffa66ab26b950d7b93c9e",
          "message": "Show the estimated memory usage per tab in the pages table\n\nSimilar to about:processes the memory of each process is split between\nthe tabs with frames in that process, based on the weights of their\nframes. The top-level frame of a tab counts twice as much as each of its\nsubframes, and frames in the parent process are not taken into account.\n\n- Walk the frames of all tabs once per process update to map subframes\n  to their tab, and to collect the weights of the frames per process.\n- Return the weights together with the process information, and send\n  both from the background page to the sidebar.\n- Add a sortable \"Memory\" column to the pages table, which shows the\n  estimated memory usage for tabs, and sort by it by default.\n- Add a helper to format memory sizes for both tables.",
          "timestamp": "2026-11-28T14:33:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/365cbfbe9a671153273ffa66ab26b950d7b93c9e"
        },
        "date": 1796078299769,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1154.73,
            "unit": "ms/min",
            "extra": "runs: 1126.14, 1154.73, 1160.02\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1040,
            "unit": "ms/min",
            "extra": "runs: 1020.00, 1040.00, 1040.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2192.92,
            "unit": "ms/min",
            "extra": "runs: 2192.92, 2123.96, 2216.84\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.46,
            "unit": "MB",
            "extra": "runs: 43.78, 42.58, 43.46\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 21656,
            "unit": "/min",
            "extra": "runs: 21642.00, 21656.00, 21656.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3668,
            "unit": "/min",
            "extra": "runs: 3668.00, 3668.00, 3664.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 164.15,
            "unit": "ms/min",
            "extra": "runs: 162.70, 167.22, 164.15\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 140.00, 140.00, 120.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 757.55,
            "unit": "ms/min",
            "extra": "runs: 757.55, 594.34, 758.88\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "365cbfbe9a671153273ffa66ab26b950d7b93c9e",
          "message": "Show the estimated memory usage per tab in the pages table\n\nSimilar to about:processes the memory of each process is split between\nthe tabs with frames in that process, based on the weights of their\nframes. The top-level frame of a tab counts twice as much as each of its\nsubframes, and frames in the parent process are not taken into account.\n\n- Walk the frames of all tabs once per process update to map subframes\n  to their tab, and to collect the weights of the frames per process.\n- Return the weights together with the process information, and send\n  both from the background page to the sidebar.\n- Add a sortable \"Memory\" column to the pages table, which shows the\n  estimated memory usage for tabs, and sort by it by default.\n- Add a helper to format memory sizes for both tables.",
          "timestamp": "2026-11-28T14:33:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/365cbfbe9a671153273ffa66ab26b950d7b93c9e"
        },
        "date": 1796078988669,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 849.33,
            "unit": "ms/min",
            "extra": "runs: 849.33, 909.06, 767.68\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 760,
            "unit": "ms/min",
            "extra": "runs: 760.00, 800.00, 660.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1607.66,
            "unit": "ms/min",
            "extra": "runs: 1607.66, 1813.57, 1578.93\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.65,
            "unit": "MB",
            "extra": "runs: 44.65, 44.41, 44.72\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22860,
            "unit": "/min",
            "extra": "runs: 22860.00, 22860.00, 22892.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3664,
            "unit": "/min",
            "extra": "runs: 3664.00, 3664.00, 3668.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 132.23,
            "unit": "ms/min",
            "extra": "runs: 142.46, 119.54, 132.23\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 120.00, 80.00, 100.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 402.21,
            "unit": "ms/min",
            "extra": "runs: 391.94, 402.21, 436.03\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "305bf22cb4cb90bc9166794134baf572f3a11bc6",
          "message": "Allow to profile processes and tabs similar to about:processes\n\n- Add the profileProcesses() API, which starts the profiler with the\n  same settings as about:processes for the given processes, and opens\n  the profile in the Firefox Profiler after the duration configured for\n  about:processes. The profile is captured in the parent process, so it\n  doesn't depend on the sidebar to still be open.\n- Add the getProfilerState() API to get the state of the profiler and\n  of the started session.\n- Show a button to profile a process in the process table, and to\n  profile all processes of a tab in the pages table, when hovering over\n  a row. Use the profiler icon of the Firefox DevTools like\n  about:processes.\n- Indicate the row which is profiled, and disable the other buttons\n  while the profiler is running.\n- Show a countdown in the thread summary of the profiled processes.",
          "timestamp": "2026-11-28T15:26:34Z",
          "url": "https://github.com/whimboo/perfchaser/commit/305bf22cb4cb90bc9166794134baf572f3a11bc6"
        },
        "date": 1796139569890,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1026.54,
            "unit": "ms/min",
            "extra": "runs: 962.94, 1028.40, 1026.54\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 900,
            "unit": "ms/min",
            "extra": "runs: 880.00, 900.00, 920.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1934.34,
            "unit": "ms/min",
            "extra": "runs: 1929.58, 1955.32, 1934.34\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 40.41,
            "unit": "MB",
            "extra": "runs: 48.49, 40.35, 40.41\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22920,
            "unit": "/min",
            "extra": "runs: 22904.00, 22936.00, 22920.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3664,
            "unit": "/min",
            "extra": "runs: 3682.00, 3664.00, 3664.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 166.43,
            "unit": "ms/min",
            "extra": "runs: 154.15, 174.75, 166.43\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 120.00, 140.00, 140.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 512.16,
            "unit": "ms/min",
            "extra": "runs: 552.32, 512.16, 494.32\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140440431,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1419.56,
            "unit": "ms/min",
            "extra": "runs: 1419.56, 1402.05, 1514.48\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1280,
            "unit": "ms/min",
            "extra": "runs: 1280.00, 1280.00, 1380.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2280.24,
            "unit": "ms/min",
            "extra": "runs: 2280.24, 2279.03, 2496.73\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 45.67,
            "unit": "MB",
            "extra": "runs: 45.67, 45.48, 45.98\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 36322,
            "unit": "/min",
            "extra": "runs: 36322.00, 36322.00, 36322.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3908,
            "unit": "/min",
            "extra": "runs: 3908.00, 3908.00, 3904.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 190.76,
            "unit": "ms/min",
            "extra": "runs: 190.76, 192.59, 185.05\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 160,
            "unit": "ms/min",
            "extra": "runs: 160.00, 160.00, 140.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 745.44,
            "unit": "ms/min",
            "extra": "runs: 630.16, 745.44, 764.91\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140470966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 992.38,
            "unit": "ms/min",
            "extra": "runs: 1024.45, 982.70, 992.38\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 880,
            "unit": "ms/min",
            "extra": "runs: 920.00, 880.00, 880.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1866.52,
            "unit": "ms/min",
            "extra": "runs: 1876.64, 1824.36, 1866.52\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 45.7,
            "unit": "MB",
            "extra": "runs: 45.38, 45.70, 45.80\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 33510,
            "unit": "/min",
            "extra": "runs: 33486.00, 33562.00, 33510.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3904,
            "unit": "/min",
            "extra": "runs: 3904.00, 3908.00, 3904.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 156.44,
            "unit": "ms/min",
            "extra": "runs: 158.00, 149.37, 156.44\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 120.00, 140.00, 140.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 512.67,
            "unit": "ms/min",
            "extra": "runs: 508.71, 512.67, 514.54\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140554084,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1565.07,
            "unit": "ms/min",
            "extra": "runs: 1558.67, 1634.54, 1565.07\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1420,
            "unit": "ms/min",
            "extra": "runs: 1400.00, 1480.00, 1420.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2795.38,
            "unit": "ms/min",
            "extra": "runs: 2747.68, 2977.19, 2795.38\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 45.41,
            "unit": "MB",
            "extra": "runs: 45.41, 46.08, 44.88\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 33510,
            "unit": "/min",
            "extra": "runs: 33510.00, 33510.00, 33510.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3900,
            "unit": "/min",
            "extra": "runs: 3904.00, 3900.00, 3882.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 209.58,
            "unit": "ms/min",
            "extra": "runs: 213.77, 201.62, 209.58\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 160,
            "unit": "ms/min",
            "extra": "runs: 180.00, 160.00, 160.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 882.34,
            "unit": "ms/min",
            "extra": "runs: 882.34, 898.82, 832.60\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140608949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1063.74,
            "unit": "ms/min",
            "extra": "runs: 1212.13, 1017.93, 1063.74\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 940,
            "unit": "ms/min",
            "extra": "runs: 1100.00, 920.00, 940.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1997.14,
            "unit": "ms/min",
            "extra": "runs: 2272.48, 1997.14, 1950.70\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 46,
            "unit": "MB",
            "extra": "runs: 41.09, 49.95, 46.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 42592,
            "unit": "/min",
            "extra": "runs: 42558.00, 42592.00, 42592.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3908,
            "unit": "/min",
            "extra": "runs: 3908.00, 3932.00, 3904.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 157.96,
            "unit": "ms/min",
            "extra": "runs: 159.67, 157.96, 155.24\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 140.00, 120.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 511.23,
            "unit": "ms/min",
            "extra": "runs: 517.18, 511.23, 494.20\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "840c17ff02bee6d42524fa452e748abf7386f555",
          "message": "Reduce the overhead of the sidebar for each update\n\nSince the sidebar requests its data via messaging, which is needed for\nprivate browsing windows, the data gets copied with each update. Compared\nto master this caused about 3 to 4 times the CPU usage in the extension\nprocess. Reduce it by:\n\n- Don't include the raw data of all child processes in the entry of the\n  parent process, which made up most of the transferred data.\n- Only transfer the threads when the threads pane is shown, and request\n  the threads of a single process for its thread summary when hovering\n  over it. Compute the number of active threads per process in the\n  background page instead.\n- Connect each sidebar via a port, so that the background page only sends\n  updates when a sidebar is open, and each sidebar only gets the data it\n  needs, including the CPU history of its selected processes. This\n  replaces the broadcast after each update and the separate requests.\n- Add the onProfilerStateChanged event, so that the state of the profiler\n  no longer has to be polled. It also updates the profiler buttons right\n  away when the profiler is started or stopped elsewhere.\n- Only update the text, attributes, and tooltips of elements when their\n  value changed, because writing the same text again still replaces the\n  text node and invalidates the layout. Add the helpers for it in a new\n  dom-utils.js, which is also used by the TreeTable component.",
          "timestamp": "2026-11-30T10:00:28Z",
          "url": "https://github.com/whimboo/perfchaser/commit/840c17ff02bee6d42524fa452e748abf7386f555"
        },
        "date": 1796140964073,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1324.47,
            "unit": "ms/min",
            "extra": "runs: 1331.57, 1324.47, 1324.45\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1180,
            "unit": "ms/min",
            "extra": "runs: 1180.00, 1180.00, 1180.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2274.59,
            "unit": "ms/min",
            "extra": "runs: 2274.59, 2253.19, 2337.49\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 45.83,
            "unit": "MB",
            "extra": "runs: 45.50, 45.99, 45.83\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 40182,
            "unit": "/min",
            "extra": "runs: 40154.00, 40182.00, 40184.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3904,
            "unit": "/min",
            "extra": "runs: 3904.00, 3904.00, 3904.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 185.7,
            "unit": "ms/min",
            "extra": "runs: 176.20, 185.73, 185.70\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 160,
            "unit": "ms/min",
            "extra": "runs: 160.00, 140.00, 160.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 658.61,
            "unit": "ms/min",
            "extra": "runs: 680.42, 627.80, 658.61\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "840c17ff02bee6d42524fa452e748abf7386f555",
          "message": "Reduce the overhead of the sidebar for each update\n\nSince the sidebar requests its data via messaging, which is needed for\nprivate browsing windows, the data gets copied with each update. Compared\nto master this caused about 3 to 4 times the CPU usage in the extension\nprocess. Reduce it by:\n\n- Don't include the raw data of all child processes in the entry of the\n  parent process, which made up most of the transferred data.\n- Only transfer the threads when the threads pane is shown, and request\n  the threads of a single process for its thread summary when hovering\n  over it. Compute the number of active threads per process in the\n  background page instead.\n- Connect each sidebar via a port, so that the background page only sends\n  updates when a sidebar is open, and each sidebar only gets the data it\n  needs, including the CPU history of its selected processes. This\n  replaces the broadcast after each update and the separate requests.\n- Add the onProfilerStateChanged event, so that the state of the profiler\n  no longer has to be polled. It also updates the profiler buttons right\n  away when the profiler is started or stopped elsewhere.\n- Only update the text, attributes, and tooltips of elements when their\n  value changed, because writing the same text again still replaces the\n  text node and invalidates the layout. Add the helpers for it in a new\n  dom-utils.js, which is also used by the TreeTable component.",
          "timestamp": "2026-11-30T10:00:28Z",
          "url": "https://github.com/whimboo/perfchaser/commit/840c17ff02bee6d42524fa452e748abf7386f555"
        },
        "date": 1796141126096,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1106.48,
            "unit": "ms/min",
            "extra": "runs: 1106.48, 1120.80, 1024.73\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 980,
            "unit": "ms/min",
            "extra": "runs: 980.00, 1020.00, 900.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1833.41,
            "unit": "ms/min",
            "extra": "runs: 1833.41, 1964.00, 1726.18\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 45.6,
            "unit": "MB",
            "extra": "runs: 42.49, 46.09, 45.60\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 42558,
            "unit": "/min",
            "extra": "runs: 42558.00, 42558.00, 42592.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3908,
            "unit": "/min",
            "extra": "runs: 3908.00, 3908.00, 3904.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 156.07,
            "unit": "ms/min",
            "extra": "runs: 156.07, 159.96, 154.41\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 140.00, 140.00, 140.00\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 503.08,
            "unit": "ms/min",
            "extra": "runs: 403.24, 509.42, 503.08\nFirefox 163.0a1 (build 20261201090953); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "5480f35c0eac6a1b357e9b892456f49999482e43",
          "message": "Don't show documents of private windows in non-private sidebars\n\nThe experiment API reports the documents of all processes, including the\nones of private windows, independent of whether the extension is allowed\nto run in private windows. As result the titles, URLs, and favicons of\nprivate pages were shown in the sidebar of non-private windows.\n\nLike about:processes only show the documents and tabs of either private\nor non-private windows:\n\n- Mark each document and the weights of each tab whether they belong to\n  a private window. For documents which are not part of a tab, e.g. in\n  the back-forward cache, use the process, as private web content runs\n  in separate processes.\n- Let each sidebar report whether it is shown in a private window, and\n  only send it the documents and tab estimates of the same kind. Until\n  the sidebar reported it, treat it as private.\n- Add tests for non-private and private sidebars, with and without the\n  extension being allowed in private windows.",
          "timestamp": "2026-11-30T10:26:33Z",
          "url": "https://github.com/whimboo/perfchaser/commit/5480f35c0eac6a1b357e9b892456f49999482e43"
        },
        "date": 1796141679687,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1008.28,
            "unit": "ms/min",
            "extra": "runs: 1008.28, 1003.32, 1031.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 860,
            "unit": "ms/min",
            "extra": "runs: 860.00, 860.00, 880.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2387.98,
            "unit": "ms/min",
            "extra": "runs: 2361.94, 2395.02, 2387.98\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.63,
            "unit": "MB",
            "extra": "runs: 44.28, 43.63, 43.55\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17226,
            "unit": "/min",
            "extra": "runs: 16874.00, 17294.00, 17226.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1844.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 169.78,
            "unit": "ms/min",
            "extra": "runs: 175.78, 169.11, 169.78\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 140.00, 140.00, 140.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 660.43,
            "unit": "ms/min",
            "extra": "runs: 656.73, 673.70, 660.43\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "5480f35c0eac6a1b357e9b892456f49999482e43",
          "message": "Don't show documents of private windows in non-private sidebars\n\nThe experiment API reports the documents of all processes, including the\nones of private windows, independent of whether the extension is allowed\nto run in private windows. As result the titles, URLs, and favicons of\nprivate pages were shown in the sidebar of non-private windows.\n\nLike about:processes only show the documents and tabs of either private\nor non-private windows:\n\n- Mark each document and the weights of each tab whether they belong to\n  a private window. For documents which are not part of a tab, e.g. in\n  the back-forward cache, use the process, as private web content runs\n  in separate processes.\n- Let each sidebar report whether it is shown in a private window, and\n  only send it the documents and tab estimates of the same kind. Until\n  the sidebar reported it, treat it as private.\n- Add tests for non-private and private sidebars, with and without the\n  extension being allowed in private windows.",
          "timestamp": "2026-11-30T10:26:33Z",
          "url": "https://github.com/whimboo/perfchaser/commit/5480f35c0eac6a1b357e9b892456f49999482e43"
        },
        "date": 1796142170343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 719.12,
            "unit": "ms/min",
            "extra": "runs: 727.63, 719.12, 713.47\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 620,
            "unit": "ms/min",
            "extra": "runs: 620.00, 620.00, 600.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1830.83,
            "unit": "ms/min",
            "extra": "runs: 1830.83, 1827.80, 1840.09\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.68,
            "unit": "MB",
            "extra": "runs: 43.47, 44.18, 43.68\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 16462,
            "unit": "/min",
            "extra": "runs: 16462.00, 16552.00, 15718.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 139.08,
            "unit": "ms/min",
            "extra": "runs: 135.53, 139.08, 142.69\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 100.00, 120.00, 100.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 639.98,
            "unit": "ms/min",
            "extra": "runs: 639.98, 650.82, 639.19\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "496f2bc15b1d4578836f62a4d1f56241bc602e1a",
          "message": "Get the processes of a tab from its documents instead of the tab weights\n\nThe tab weights are meant to split the memory usage and CPU load of\nprocesses between tabs. Finding the processes to profile for a tab only\nneeds the documents of the tab, including its frames, which already have\nthe id of their tab. So the tab weights are only used for the estimates\nagain.\n\nThe processes of all tabs get collected once per update, instead of\nsearching them for each row of the pages table.",
          "timestamp": "2026-12-01T16:17:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/496f2bc15b1d4578836f62a4d1f56241bc602e1a"
        },
        "date": 1796193410280,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 891.38,
            "unit": "ms/min",
            "extra": "runs: 897.24, 807.89, 891.38\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 760,
            "unit": "ms/min",
            "extra": "runs: 780.00, 680.00, 760.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2095.48,
            "unit": "ms/min",
            "extra": "runs: 2195.86, 2028.86, 2095.48\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.74,
            "unit": "MB",
            "extra": "runs: 44.22, 43.67, 43.74\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17124,
            "unit": "/min",
            "extra": "runs: 16686.00, 17124.00, 17258.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1844.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 169.2,
            "unit": "ms/min",
            "extra": "runs: 170.07, 167.31, 169.20\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 140.00, 120.00, 140.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 735.68,
            "unit": "ms/min",
            "extra": "runs: 727.42, 735.68, 742.74\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "496f2bc15b1d4578836f62a4d1f56241bc602e1a",
          "message": "Get the processes of a tab from its documents instead of the tab weights\n\nThe tab weights are meant to split the memory usage and CPU load of\nprocesses between tabs. Finding the processes to profile for a tab only\nneeds the documents of the tab, including its frames, which already have\nthe id of their tab. So the tab weights are only used for the estimates\nagain.\n\nThe processes of all tabs get collected once per update, instead of\nsearching them for each row of the pages table.",
          "timestamp": "2026-12-01T16:17:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/496f2bc15b1d4578836f62a4d1f56241bc602e1a"
        },
        "date": 1796193785407,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 591.61,
            "unit": "ms/min",
            "extra": "runs: 605.70, 553.68, 591.61\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 520,
            "unit": "ms/min",
            "extra": "runs: 520.00, 460.00, 520.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1476.18,
            "unit": "ms/min",
            "extra": "runs: 1476.18, 1347.92, 1526.65\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.57,
            "unit": "MB",
            "extra": "runs: 43.49, 43.57, 43.89\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17002,
            "unit": "/min",
            "extra": "runs: 17392.00, 16676.00, 17002.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 116.46,
            "unit": "ms/min",
            "extra": "runs: 118.96, 116.46, 110.80\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 120.00, 100.00, 100.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 534.32,
            "unit": "ms/min",
            "extra": "runs: 561.62, 487.22, 534.32\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "b5021ae6d4ed4f7e5e5c14ba21dced9f12668d85",
          "message": "Reuse the rows of the same item when updating the sidebar tables\n\nThe rows of the process, pages, and threads tables were reused by their\nposition. As the tables are sorted, e.g. by CPU load, the order changes\nwith most updates, and each row got all its values of another item, which\ncaused most of the DOM changes of the sidebar.\n\n- Reuse the row of the same item instead, identified by the process id,\n  the window id of a document, or the thread id, and only move the rows\n  which are out of order. The new placeRows() helper keeps the longest\n  sequence of rows which are already in the right order in place.\n- Only update the state and key of the profile buttons, and the hidden\n  state of buttons, when they changed, as writing the same value still\n  changes the DOM.\n\nWith 20 tabs and an update interval of 1 second, the sidebar now causes\nabout a quarter of the DOM changes.",
          "timestamp": "2026-12-02T06:31:52Z",
          "url": "https://github.com/whimboo/perfchaser/commit/b5021ae6d4ed4f7e5e5c14ba21dced9f12668d85"
        },
        "date": 1796194605390,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 684.47,
            "unit": "ms/min",
            "extra": "runs: 684.47, 798.00, 666.98\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 540,
            "unit": "ms/min",
            "extra": "runs: 540.00, 640.00, 520.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1395.47,
            "unit": "ms/min",
            "extra": "runs: 1369.50, 1858.84, 1395.47\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.2,
            "unit": "MB",
            "extra": "runs: 44.20, 43.66, 44.22\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3796,
            "unit": "/min",
            "extra": "runs: 3694.00, 3982.00, 3796.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1840.00, 1844.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 130.47,
            "unit": "ms/min",
            "extra": "runs: 135.37, 130.47, 102.83\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 100.00, 100.00, 80.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 580.12,
            "unit": "ms/min",
            "extra": "runs: 589.81, 580.12, 509.50\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "db2e7ab8e5c1ce457bfe4ebbddfb27a8585dad4e",
          "message": "Link to the stored performance results in the pull request comment",
          "timestamp": "2026-12-02T06:44:16Z",
          "url": "https://github.com/whimboo/perfchaser/commit/db2e7ab8e5c1ce457bfe4ebbddfb27a8585dad4e"
        },
        "date": 1796195563162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 868.77,
            "unit": "ms/min",
            "extra": "runs: 772.99, 868.77, 911.91\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 680,
            "unit": "ms/min",
            "extra": "runs: 620.00, 680.00, 720.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1794.09,
            "unit": "ms/min",
            "extra": "runs: 1749.19, 1794.09, 1875.22\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.96,
            "unit": "MB",
            "extra": "runs: 43.70, 43.96, 44.07\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3964,
            "unit": "/min",
            "extra": "runs: 3816.00, 3964.00, 3968.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1840.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 142.77,
            "unit": "ms/min",
            "extra": "runs: 142.77, 144.71, 142.46\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 100.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 518.14,
            "unit": "ms/min",
            "extra": "runs: 502.99, 518.14, 523.82\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "27b77290c6e4e52a493f187f6a3160fbf54c7390",
          "message": "Take the screenshots in a headless Firefox\n\nThe screen of the macOS runners is too small for a page of the size of the\nscreenshots, so that all of them failed. Headless Firefox isn't limited by\nthe size of the screen, and doesn't need a display on Linux.",
          "timestamp": "2026-12-02T08:03:36Z",
          "url": "https://github.com/whimboo/perfchaser/commit/27b77290c6e4e52a493f187f6a3160fbf54c7390"
        },
        "date": 1796209933895,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 878.01,
            "unit": "ms/min",
            "extra": "runs: 802.89, 878.01, 888.31\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 680,
            "unit": "ms/min",
            "extra": "runs: 620.00, 680.00, 700.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1806.06,
            "unit": "ms/min",
            "extra": "runs: 1708.86, 1806.06, 1826.95\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.17,
            "unit": "MB",
            "extra": "runs: 44.20, 43.78, 44.17\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3972,
            "unit": "/min",
            "extra": "runs: 3972.00, 3912.00, 4090.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 145.53,
            "unit": "ms/min",
            "extra": "runs: 147.98, 139.23, 145.53\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 100.00, 120.00\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 504.39,
            "unit": "ms/min",
            "extra": "runs: 504.39, 500.13, 525.95\nFirefox 163.0a1 (build 20261201213352); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f6583a19917c0a376d201c3486276d103c503cd0",
          "message": "Bump cross-spawn from 7.0.6 to 7.1.2\n\nBumps [cross-spawn](https://github.com/moxystudio/node-cross-spawn) from 7.0.6 to 7.1.2.\n- [Release notes](https://github.com/moxystudio/node-cross-spawn/releases)\n- [Changelog](https://github.com/moxystudio/node-cross-spawn/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/moxystudio/node-cross-spawn/compare/v7.0.6...v7.1.2)\n\n---\nupdated-dependencies:\n- dependency-name: cross-spawn\n  dependency-version: 7.1.2\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-02T13:05:41Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f6583a19917c0a376d201c3486276d103c503cd0"
        },
        "date": 1796217926235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 936.03,
            "unit": "ms/min",
            "extra": "runs: 813.22, 936.03, 937.40\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 780,
            "unit": "ms/min",
            "extra": "runs: 640.00, 780.00, 780.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1963.19,
            "unit": "ms/min",
            "extra": "runs: 1833.02, 1963.19, 2203.79\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.09,
            "unit": "MB",
            "extra": "runs: 44.00, 44.09, 50.91\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3786,
            "unit": "/min",
            "extra": "runs: 3786.00, 3700.00, 3964.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1840.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 141.77,
            "unit": "ms/min",
            "extra": "runs: 141.77, 140.64, 158.61\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 80.00, 120.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 634.36,
            "unit": "ms/min",
            "extra": "runs: 627.20, 651.57, 634.36\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "c364ad9a48410b8c8311a120b7c8a049083734ea",
          "message": "Measure the memory of the extension pages in the performance tests\n\nThe memory of the extension process is shared with other extensions, so a\nchange of the memory of PerfChaser itself is hard to notice. Sum up the\n\"explicit\" memory reports of about:memory which belong to the pages of the\nextension, i.e. include its moz-extension: URL, with the sidebar open and\nclosed.\n\nAs the pages only use a few MB, differences of 1 MB are already reported,\ninstead of 5 MB as for the memory of the extension process.",
          "timestamp": "2026-12-02T15:54:22Z",
          "url": "https://github.com/whimboo/perfchaser/commit/c364ad9a48410b8c8311a120b7c8a049083734ea"
        },
        "date": 1796229854102,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 840.36,
            "unit": "ms/min",
            "extra": "runs: 755.95, 849.97, 840.36\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 660,
            "unit": "ms/min",
            "extra": "runs: 580.00, 660.00, 680.00\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1702.83,
            "unit": "ms/min",
            "extra": "runs: 1558.60, 1824.29, 1702.83\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.4,
            "unit": "MB",
            "extra": "runs: 44.40, 43.82, 44.48\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 7.75,
            "unit": "MB",
            "extra": "runs: 7.77, 7.71, 7.75\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3896,
            "unit": "/min",
            "extra": "runs: 3902.00, 3896.00, 3784.00\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1844.00, 1840.00, 1840.00\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 140.38,
            "unit": "ms/min",
            "extra": "runs: 140.38, 142.08, 132.58\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 140.00, 120.00\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 493.03,
            "unit": "ms/min",
            "extra": "runs: 387.45, 521.36, 493.03\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 4.95,
            "unit": "MB",
            "extra": "runs: 4.94, 4.95, 4.95\nFirefox 163.0a1 (build 20261202095609); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "4de6e51fa8f3d7c2c5cadbc4edbd93296522c939",
          "message": "Forget the cached icons of tabs which are gone in the sidebar\n\nThe sidebar caches the favicon of each tab, so that it is only requested\nwhen it changed. The icons of closed tabs were never removed, so that the\ncache grew for the lifetime of the sidebar.",
          "timestamp": "2026-12-02T16:28:36Z",
          "url": "https://github.com/whimboo/perfchaser/commit/4de6e51fa8f3d7c2c5cadbc4edbd93296522c939"
        },
        "date": 1796286041634,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 820.98,
            "unit": "ms/min",
            "extra": "runs: 820.98, 755.68, 900.64\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 640,
            "unit": "ms/min",
            "extra": "runs: 640.00, 580.00, 720.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1641.59,
            "unit": "ms/min",
            "extra": "runs: 1641.59, 1554.24, 1760.47\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.19,
            "unit": "MB",
            "extra": "runs: 43.36, 42.95, 43.19\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.27,
            "unit": "MB",
            "extra": "runs: 5.20, 5.27, 5.29\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3790,
            "unit": "/min",
            "extra": "runs: 3790.00, 3730.00, 3964.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1840.00, 1844.00, 1844.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 130.36,
            "unit": "ms/min",
            "extra": "runs: 129.50, 133.38, 130.36\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 100.00, 120.00, 120.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 478.38,
            "unit": "ms/min",
            "extra": "runs: 478.38, 393.20, 497.63\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.2,
            "unit": "MB",
            "extra": "runs: 1.12, 1.20, 1.20\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0dff19b03c6a409e05bd1a43179f5be1d4fc8071",
          "message": "Count the IPC messages with the sidebar closed, and don't warn for its CPU time on macOS\n\nOn macOS the CPU time of the extension and the parent process varies up to\n2x between runs with the sidebar closed, while the number of updates stays\nthe same. Each update only causes a short activity, which macOS seems to run\non slower cores, or at a lower clock speed. Even two identical revisions\nregularly got warnings for it.\n\nCount the IPC messages of the extension main thread with the sidebar closed\nas well, which shows changes of the work of the background page independent\nof how fast the CPU runs it. Like with the sidebar open, a regression fails\nthe check, and a drop to zero means that the background page didn't update.\n\nHigher CPU times with the sidebar closed are still shown on macOS, but don't\nwarn anymore.",
          "timestamp": "2026-12-03T08:47:57Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0dff19b03c6a409e05bd1a43179f5be1d4fc8071"
        },
        "date": 1796292614634,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 868.99,
            "unit": "ms/min",
            "extra": "runs: 869.93, 868.99, 831.19\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 680,
            "unit": "ms/min",
            "extra": "runs: 680.00, 700.00, 640.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1753.98,
            "unit": "ms/min",
            "extra": "runs: 1753.98, 1813.42, 1725.70\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 42.94,
            "unit": "MB",
            "extra": "runs: 43.49, 42.94, 42.75\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.27,
            "unit": "MB",
            "extra": "runs: 5.21, 5.27, 5.27\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3846,
            "unit": "/min",
            "extra": "runs: 3734.00, 3892.00, 3846.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 134.8,
            "unit": "ms/min",
            "extra": "runs: 134.30, 134.80, 135.97\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 120.00, 100.00, 100.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 502.49,
            "unit": "ms/min",
            "extra": "runs: 497.68, 520.80, 502.49\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.13,
            "unit": "MB",
            "extra": "runs: 1.13, 1.13, 1.18\nFirefox 163.0a1 (build 20261202215139); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "72b28891a1e5b8f787c554b5528121b53d4a5e57",
          "message": "Report the memory of the extension process with the sidebar closed\n\nThe memory of the extension process was already measured with the sidebar\nclosed, but only reported with the sidebar open.",
          "timestamp": "2026-12-03T12:15:48Z",
          "url": "https://github.com/whimboo/perfchaser/commit/72b28891a1e5b8f787c554b5528121b53d4a5e57"
        },
        "date": 1796303929772,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1072.03,
            "unit": "ms/min",
            "extra": "runs: 1102.17, 1072.03, 1068.13\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 840,
            "unit": "ms/min",
            "extra": "runs: 860.00, 840.00, 840.00\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.34,
            "unit": "MB",
            "extra": "runs: 43.10, 43.63, 43.34\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.23,
            "unit": "MB",
            "extra": "runs: 5.05, 5.23, 5.32\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3936,
            "unit": "/min",
            "extra": "runs: 3936.00, 3786.00, 3950.00\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1840.00\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2249.78,
            "unit": "ms/min",
            "extra": "runs: 2217.54, 2249.78, 2253.27\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 161.34,
            "unit": "ms/min",
            "extra": "runs: 161.34, 157.64, 163.89\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 140.00, 120.00, 120.00\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 37.76,
            "unit": "MB",
            "extra": "runs: 38.61, 37.76, 37.48\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.19,
            "unit": "MB",
            "extra": "runs: 1.25, 1.12, 1.19\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 608.77,
            "unit": "ms/min",
            "extra": "runs: 608.77, 607.33, 646.27\nFirefox 163.0a1 (build 20261203093301); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image ubuntu26 20261122.9.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "72b28891a1e5b8f787c554b5528121b53d4a5e57",
          "message": "Report the memory of the extension process with the sidebar closed\n\nThe memory of the extension process was already measured with the sidebar\nclosed, but only reported with the sidebar open.",
          "timestamp": "2026-12-03T12:15:48Z",
          "url": "https://github.com/whimboo/perfchaser/commit/72b28891a1e5b8f787c554b5528121b53d4a5e57"
        },
        "date": 1796654626140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1088.95,
            "unit": "ms/min",
            "extra": "runs: 1139.93, 1087.12, 1088.95\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 860,
            "unit": "ms/min",
            "extra": "runs: 920.00, 860.00, 860.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.35,
            "unit": "MB",
            "extra": "runs: 43.63, 43.35, 43.35\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.15,
            "unit": "MB",
            "extra": "runs: 5.15, 5.02, 5.15\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3906,
            "unit": "/min",
            "extra": "runs: 3906.00, 3790.00, 3940.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1840.00, 1844.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2413.42,
            "unit": "ms/min",
            "extra": "runs: 2414.02, 2413.42, 2198.04\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 165.56,
            "unit": "ms/min",
            "extra": "runs: 171.89, 156.58, 165.56\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 140.00, 120.00, 140.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 37.98,
            "unit": "MB",
            "extra": "runs: 37.61, 38.38, 37.98\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.12, 1.18, 1.18\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 492.00, 500.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 747.57,
            "unit": "ms/min",
            "extra": "runs: 747.57, 740.03, 755.02\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "94416714f6608f92ea8d8fa21d6ad99bdb167028",
          "message": "Keep the CPU load readable in selected rows",
          "timestamp": "2026-12-08T09:04:23Z",
          "url": "https://github.com/whimboo/perfchaser/commit/94416714f6608f92ea8d8fa21d6ad99bdb167028"
        },
        "date": 1796725044140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 886.79,
            "unit": "ms/min",
            "extra": "runs: 893.71, 886.79, 873.43\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 720,
            "unit": "ms/min",
            "extra": "runs: 720.00, 720.00, 720.00\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.28,
            "unit": "MB",
            "extra": "runs: 43.28, 49.43, 43.23\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.26,
            "unit": "MB",
            "extra": "runs: 5.26, 5.70, 5.19\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3760,
            "unit": "/min",
            "extra": "runs: 4028.00, 3646.00, 3760.00\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1840.00, 1838.00, 1840.00\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1818.1,
            "unit": "ms/min",
            "extra": "runs: 1953.61, 1818.10, 1757.88\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 133.76,
            "unit": "ms/min",
            "extra": "runs: 133.76, 134.88, 129.24\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 100.00, 100.00, 120.00\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 37.82,
            "unit": "MB",
            "extra": "runs: 37.82, 36.68, 38.96\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.18, 1.32, 1.13\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 593.42,
            "unit": "ms/min",
            "extra": "runs: 635.13, 593.42, 508.81\nFirefox 164.0a1 (build 20261207214853); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "366faccade77d64bdde1016890feb362f79f2555",
          "message": "Keep the requested height of the details pane when resizing\n\nThe resize handler used the already clamped height as the new target, so\na small or hidden sidebar permanently shrank the pane to its minimum.\nKeep the height requested by the user separately, clamp it only for\ndisplay, and ignore updates while the sidebar has no layout.",
          "timestamp": "2026-12-10T11:22:24Z",
          "url": "https://github.com/whimboo/perfchaser/commit/366faccade77d64bdde1016890feb362f79f2555"
        },
        "date": 1796908993157,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 869.84,
            "unit": "ms/min",
            "extra": "runs: 753.35, 869.84, 890.04\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 700,
            "unit": "ms/min",
            "extra": "runs: 560.00, 700.00, 720.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.05,
            "unit": "MB",
            "extra": "runs: 42.98, 43.05, 43.48\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.25,
            "unit": "MB",
            "extra": "runs: 5.25, 5.21, 5.28\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3894,
            "unit": "/min",
            "extra": "runs: 3832.00, 3926.00, 3894.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1844.00, 1830.00, 1840.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1955.56,
            "unit": "ms/min",
            "extra": "runs: 1812.38, 1955.56, 2035.81\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 132.25,
            "unit": "ms/min",
            "extra": "runs: 124.48, 132.25, 133.39\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 100,
            "unit": "ms/min",
            "extra": "runs: 100.00, 100.00, 120.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 37.73,
            "unit": "MB",
            "extra": "runs: 37.73, 37.61, 38.77\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.19,
            "unit": "MB",
            "extra": "runs: 1.19, 1.13, 1.19\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 641.6,
            "unit": "ms/min",
            "extra": "runs: 627.70, 641.60, 644.59\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239052993,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1167.12,
            "unit": "ms/min",
            "extra": "runs: 1200.39, 1139.93, 1167.12\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 920,
            "unit": "ms/min",
            "extra": "runs: 960.00, 900.00, 920.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.86,
            "unit": "MB",
            "extra": "runs: 43.86, 44.29, 43.72\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.32,
            "unit": "MB",
            "extra": "runs: 5.35, 5.32, 5.28\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3974,
            "unit": "/min",
            "extra": "runs: 4034.00, 3974.00, 3804.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1842,
            "unit": "/min",
            "extra": "runs: 1844.00, 1826.00, 1842.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2353.87,
            "unit": "ms/min",
            "extra": "runs: 2435.38, 2353.87, 2344.26\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 162.55,
            "unit": "ms/min",
            "extra": "runs: 162.55, 161.02, 166.84\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140,
            "unit": "ms/min",
            "extra": "runs: 140.00, 120.00, 140.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 37.85,
            "unit": "MB",
            "extra": "runs: 37.85, 37.59, 37.94\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.18, 1.12, 1.19\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 624.83,
            "unit": "ms/min",
            "extra": "runs: 624.83, 615.26, 636.37\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239072533,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 814.39,
            "unit": "ms/min",
            "extra": "runs: 873.06, 813.74, 814.39\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 660,
            "unit": "ms/min",
            "extra": "runs: 680.00, 660.00, 640.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.38,
            "unit": "MB",
            "extra": "runs: 43.72, 43.38, 42.72\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.33,
            "unit": "MB",
            "extra": "runs: 5.33, 5.36, 5.27\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3726,
            "unit": "/min",
            "extra": "runs: 3770.00, 3726.00, 3682.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1840.00, 1844.00, 1844.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1596.96,
            "unit": "ms/min",
            "extra": "runs: 1798.58, 1596.96, 1596.28\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 134.02,
            "unit": "ms/min",
            "extra": "runs: 134.02, 134.69, 133.05\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 120.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 38.89,
            "unit": "MB",
            "extra": "runs: 37.70, 38.89, 39.44\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.13,
            "unit": "MB",
            "extra": "runs: 1.12, 1.13, 1.13\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 492,
            "unit": "/min",
            "extra": "runs: 500.00, 492.00, 492.00\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 492.4,
            "unit": "ms/min",
            "extra": "runs: 488.78, 492.40, 492.60\nFirefox 164.0a1 (build 20261213214448); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239180735,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 780.25,
            "unit": "ms/min",
            "extra": "runs: 780.25, 838.90, 648.91\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 620,
            "unit": "ms/min",
            "extra": "runs: 620.00, 660.00, 520.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.52,
            "unit": "MB",
            "extra": "runs: 43.52, 43.06, 44.04\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.32,
            "unit": "MB",
            "extra": "runs: 5.22, 5.37, 5.32\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3644,
            "unit": "/min",
            "extra": "runs: 3644.00, 3718.00, 3484.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1844.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1618.63,
            "unit": "ms/min",
            "extra": "runs: 1618.63, 1790.10, 1333.73\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 110.77,
            "unit": "ms/min",
            "extra": "runs: 119.89, 110.77, 106.77\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 80,
            "unit": "ms/min",
            "extra": "runs: 100.00, 80.00, 80.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 39,
            "unit": "MB",
            "extra": "runs: 38.90, 39.16, 39.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.13,
            "unit": "MB",
            "extra": "runs: 1.13, 1.13, 1.12\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 546.09,
            "unit": "ms/min",
            "extra": "runs: 477.97, 571.65, 546.09\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797280139612,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1093.51,
            "unit": "ms/min",
            "extra": "runs: 1093.51, 1001.15, 1118.10\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 860,
            "unit": "ms/min",
            "extra": "runs: 860.00, 800.00, 880.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.57,
            "unit": "MB",
            "extra": "runs: 43.68, 43.41, 43.57\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.3,
            "unit": "MB",
            "extra": "runs: 5.22, 5.40, 5.30\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3980,
            "unit": "/min",
            "extra": "runs: 4102.00, 3980.00, 3916.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1840.00, 1844.00, 1826.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2313.79,
            "unit": "ms/min",
            "extra": "runs: 2313.79, 2136.50, 2405.99\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 153.64,
            "unit": "ms/min",
            "extra": "runs: 153.64, 161.45, 152.94\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 120.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 37.82,
            "unit": "MB",
            "extra": "runs: 37.76, 37.82, 37.88\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.19,
            "unit": "MB",
            "extra": "runs: 1.19, 1.19, 1.19\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 790.99,
            "unit": "ms/min",
            "extra": "runs: 761.76, 793.28, 790.99\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1797283120559,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1001.29,
            "unit": "ms/min",
            "extra": "runs: 1009.38, 998.53, 1001.29\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 780,
            "unit": "ms/min",
            "extra": "runs: 800.00, 780.00, 780.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 43.8,
            "unit": "MB",
            "extra": "runs: 43.80, 43.57, 44.02\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.09,
            "unit": "MB",
            "extra": "runs: 5.09, 5.09, 5.14\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4022,
            "unit": "/min",
            "extra": "runs: 4066.00, 3894.00, 4022.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1844,
            "unit": "/min",
            "extra": "runs: 1844.00, 1844.00, 1844.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2120.41,
            "unit": "ms/min",
            "extra": "runs: 2120.41, 2119.02, 2120.59\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 153.93,
            "unit": "ms/min",
            "extra": "runs: 155.01, 151.03, 153.93\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 120.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 38.07,
            "unit": "MB",
            "extra": "runs: 38.10, 38.07, 37.87\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.12, 1.18, 1.18\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 633.23,
            "unit": "ms/min",
            "extra": "runs: 744.60, 616.41, 633.23\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V74 80-Core Processor (4 cores); runner image ubuntu26 20261129.15.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1797852948791,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 831.05,
            "unit": "ms/min",
            "extra": "runs: 707.51, 831.05, 854.42\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 640,
            "unit": "ms/min",
            "extra": "runs: 580.00, 640.00, 680.00\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.32,
            "unit": "MB",
            "extra": "runs: 50.44, 44.32, 43.76\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.3,
            "unit": "MB",
            "extra": "runs: 5.85, 5.27, 5.30\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 3908,
            "unit": "/min",
            "extra": "runs: 3798.00, 3908.00, 3936.00\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1840.00, 1840.00, 1840.00\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1713.43,
            "unit": "ms/min",
            "extra": "runs: 1677.11, 1713.43, 1751.52\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 138.06,
            "unit": "ms/min",
            "extra": "runs: 154.47, 138.06, 137.86\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 100.00, 120.00\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 39.35,
            "unit": "MB",
            "extra": "runs: 37.02, 39.35, 39.77\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.31, 1.18, 1.13\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 492.00\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 431.19,
            "unit": "ms/min",
            "extra": "runs: 393.15, 518.02, 431.19\nFirefox 164.0a1 (build 20261221095020); Intel(R) Xeon(R) 6975P-C (4 cores); runner image ubuntu26 20261214.36.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1798462871375,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 857.26,
            "unit": "ms/min",
            "extra": "runs: 857.26, 824.32, 858.49\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 640,
            "unit": "ms/min",
            "extra": "runs: 640.00, 620.00, 660.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 44.13,
            "unit": "MB",
            "extra": "runs: 44.17, 43.81, 44.13\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.25,
            "unit": "MB",
            "extra": "runs: 5.25, 5.19, 5.29\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4026,
            "unit": "/min",
            "extra": "runs: 4026.00, 3968.00, 4026.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1840,
            "unit": "/min",
            "extra": "runs: 1844.00, 1840.00, 1840.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2083.34,
            "unit": "ms/min",
            "extra": "runs: 2083.34, 2017.03, 2165.37\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 156.62,
            "unit": "ms/min",
            "extra": "runs: 156.62, 156.68, 155.66\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120,
            "unit": "ms/min",
            "extra": "runs: 120.00, 120.00, 140.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 38.46,
            "unit": "MB",
            "extra": "runs: 38.76, 38.43, 38.46\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.18, 1.18, 1.18\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 724.08,
            "unit": "ms/min",
            "extra": "runs: 724.08, 720.78, 724.08\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 7763 64-Core Processor (4 cores); runner image ubuntu26 20261214.36.1"
          }
        ]
      }
    ],
    "PerfChaser performance (macOS)": [
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "227d0fe78db350ec6010fae0b5b1efebf7abddaf",
          "message": "Use the Firefox path of the setup action for the performance tests (#141)\n\nOn Windows the Firefox found via the PATH in Git Bash lacks the \".exe\"\nextension, so geckodriver refused to start it. Use the path reported by\nthe setup action on all platforms instead, which also replaces the\nhard-coded path on Linux.",
          "timestamp": "2026-11-30T20:15:06Z",
          "url": "https://github.com/whimboo/perfchaser/commit/227d0fe78db350ec6010fae0b5b1efebf7abddaf"
        },
        "date": 1796070369039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 445.24,
            "unit": "ms/min",
            "extra": "runs: 445.24, 374.25, 638.14\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 354.52,
            "unit": "ms/min",
            "extra": "runs: 354.52, 280.99, 510.62\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2096.89,
            "unit": "ms/min",
            "extra": "runs: 2096.89, 2045.44, 2615.12\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 63.93,
            "unit": "MB",
            "extra": "runs: 63.37, 63.95, 63.93\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7534.00, 7582.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1868,
            "unit": "/min",
            "extra": "runs: 1868.00, 1864.00, 1868.00\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 195.85,
            "unit": "ms/min",
            "extra": "runs: 111.89, 195.85, 204.99\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 156.5,
            "unit": "ms/min",
            "extra": "runs: 87.84, 156.50, 160.29\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 805.95,
            "unit": "ms/min",
            "extra": "runs: 385.13, 805.95, 865.06\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a5b73f9112ee502f695db1b4bc8d9fa4780b8e9c",
          "message": "Show all platforms in the same charts of the stored performance results (#142)\n\n* Show all platforms in the same charts of the stored performance results\n\nThe default page of github-action-benchmark shows a separate section per\nplatform, which makes it hard to compare the platforms and to see whether\na change affected all of them. The new page shows one chart per metric\nwith one line per platform, grouped by the sidebar scenario. Hovering a\npoint shows the values of all platforms for that run, and each chart has\na table with the values as well.\n\nThe page is part of the repository, and the \"Store performance results\"\nworkflow copies it to the gh-pages branch after storing the results. Pull\nrequests which only change the page don't run the performance tests.\n\n* Update the page of the performance results without measuring again\n\nChanges of the page don't affect the measurements, so a push to the\nmaster branch which only changes it no longer runs the performance tests\non all platforms. Instead the \"Store performance results\" workflow runs\ndirectly for it, and only copies the page to the gh-pages branch.\n\nAs results might get stored at the same time, the push of the page gets\nretried after rebasing.",
          "timestamp": "2026-11-30T21:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/a5b73f9112ee502f695db1b4bc8d9fa4780b8e9c"
        },
        "date": 1796072990307,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 760.29,
            "unit": "ms/min",
            "extra": "runs: 760.29, 571.65, 841.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 623.81,
            "unit": "ms/min",
            "extra": "runs: 623.81, 455.70, 688.19\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3861.82,
            "unit": "ms/min",
            "extra": "runs: 3905.37, 3122.12, 3861.82\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 62.7,
            "unit": "MB",
            "extra": "runs: 62.60, 62.80, 62.70\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7566,
            "unit": "/min",
            "extra": "runs: 7576.00, 7566.00, 7528.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1868,
            "unit": "/min",
            "extra": "runs: 1864.00, 1872.00, 1868.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 236.18,
            "unit": "ms/min",
            "extra": "runs: 210.71, 236.18, 252.56\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 192.94,
            "unit": "ms/min",
            "extra": "runs: 157.92, 192.94, 204.41\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 906.25,
            "unit": "ms/min",
            "extra": "runs: 492.90, 906.25, 969.89\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d",
          "message": "Select the related tab when clicking on a page\n\n- Activate the tab, and focus its window, when clicking on the name of\n  a page or frame which belongs to a tab.\n- Only show the clickable styling for pages which belong to a tab.\n- Log an error when the tab cannot be selected, e.g. because it has\n  been closed in the meantime.",
          "timestamp": "2026-11-28T13:21:30Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d"
        },
        "date": 1796077586381,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 977.8,
            "unit": "ms/min",
            "extra": "runs: 885.87, 977.80, 1280.09\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 810.83,
            "unit": "ms/min",
            "extra": "runs: 767.77, 810.83, 1125.15\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2086.22,
            "unit": "ms/min",
            "extra": "runs: 1948.37, 2086.22, 2612.92\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 66.63,
            "unit": "MB",
            "extra": "runs: 66.63, 64.60, 66.63\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22486,
            "unit": "/min",
            "extra": "runs: 22486.00, 22480.00, 22486.00\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3248,
            "unit": "/min",
            "extra": "runs: 3248.00, 3244.00, 3248.00\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 327.36,
            "unit": "ms/min",
            "extra": "runs: 175.48, 352.12, 327.36\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 249.97,
            "unit": "ms/min",
            "extra": "runs: 133.45, 269.20, 249.97\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 871.54,
            "unit": "ms/min",
            "extra": "runs: 441.18, 964.40, 871.54\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d",
          "message": "Select the related tab when clicking on a page\n\n- Activate the tab, and focus its window, when clicking on the name of\n  a page or frame which belongs to a tab.\n- Only show the clickable styling for pages which belong to a tab.\n- Log an error when the tab cannot be selected, e.g. because it has\n  been closed in the meantime.",
          "timestamp": "2026-11-28T13:21:30Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d"
        },
        "date": 1796077772010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 889.61,
            "unit": "ms/min",
            "extra": "runs: 889.61, 820.27, 1394.42\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 753.35,
            "unit": "ms/min",
            "extra": "runs: 753.35, 693.87, 1222.28\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2119.7,
            "unit": "ms/min",
            "extra": "runs: 2119.70, 2072.36, 2743.23\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 66.12,
            "unit": "MB",
            "extra": "runs: 66.80, 64.98, 66.12\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22486,
            "unit": "/min",
            "extra": "runs: 22486.00, 22486.00, 22534.00\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3244,
            "unit": "/min",
            "extra": "runs: 3244.00, 3248.00, 3244.00\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 273.26,
            "unit": "ms/min",
            "extra": "runs: 156.94, 294.02, 273.26\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 212.89,
            "unit": "ms/min",
            "extra": "runs: 119.14, 236.23, 212.89\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 751.91,
            "unit": "ms/min",
            "extra": "runs: 462.04, 751.91, 1028.30\nFirefox 163.0a1 (build 20261130095155); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "09a75847b5955333cd35ce4eae855e2a11a38005",
          "message": "Show the pages as tree with the frames grouped under their tab\n\nAdd a reusable TreeTable component (tree-table.js) which renders a tree\ninto the body of an HTML table:\n\n- Only create rows for visible nodes, and reuse existing rows when the\n  tree gets updated.\n- Expand and collapse nodes via a toggle, and remember the state per\n  node. Expand or collapse all nodes by clicking with the Alt key.\n- Optionally show an icon before the label of each row.\n- Optionally show the number of children after the label, which stays\n  visible by shortening long labels with an ellipsis.\n- Use the ARIA treegrid roles and states for accessibility.\n\nUse it for the pages table:\n\n- Group the frames of each tab under the tab, collapsed by default.\n- Remove the \"Type\" column, which is no longer needed because frames are\n  listed under their tab, and sort by the page name by default.\n- Sort tabs and the frames within each tab by the selected column, and\n  by name for entries with the same value.\n- Show the favicon of tabs before their name. Only icons which are\n  available as data URI are used, so no network requests are necessary.\n  To not transfer the icons with each process update, only a key which\n  changes with the icon is included, and the sidebar requests the icon\n  via the new getTabIcon() API when the key changes.\n- Show the tab of frames from the selected processes as context, even\n  when the tab itself runs in another process.\n- Group all documents which cannot be assigned to a tab, e.g. pages in\n  the back-forward cache or the preloaded New Tab page, at the end.\n- Only select the tab when clicking on the label, and not the toggle.\n- Show the full text of a truncated label on hover, without the number\n  of children.",
          "timestamp": "2026-11-28T13:50:40Z",
          "url": "https://github.com/whimboo/perfchaser/commit/09a75847b5955333cd35ce4eae855e2a11a38005"
        },
        "date": 1796077967052,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1302.02,
            "unit": "ms/min",
            "extra": "runs: 1372.72, 1302.02, 1069.17\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1137.91,
            "unit": "ms/min",
            "extra": "runs: 1200.52, 1137.91, 941.18\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3460.48,
            "unit": "ms/min",
            "extra": "runs: 3460.48, 3477.25, 3231.75\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 64.6,
            "unit": "MB",
            "extra": "runs: 58.51, 64.68, 64.60\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 26046,
            "unit": "/min",
            "extra": "runs: 26046.00, 26046.00, 26046.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3248,
            "unit": "/min",
            "extra": "runs: 3248.00, 3244.00, 3248.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 242.08,
            "unit": "ms/min",
            "extra": "runs: 453.23, 242.08, 239.94\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 193.83,
            "unit": "ms/min",
            "extra": "runs: 386.30, 193.18, 193.83\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 748.99,
            "unit": "ms/min",
            "extra": "runs: 1411.15, 736.23, 748.99\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "365cbfbe9a671153273ffa66ab26b950d7b93c9e",
          "message": "Show the estimated memory usage per tab in the pages table\n\nSimilar to about:processes the memory of each process is split between\nthe tabs with frames in that process, based on the weights of their\nframes. The top-level frame of a tab counts twice as much as each of its\nsubframes, and frames in the parent process are not taken into account.\n\n- Walk the frames of all tabs once per process update to map subframes\n  to their tab, and to collect the weights of the frames per process.\n- Return the weights together with the process information, and send\n  both from the background page to the sidebar.\n- Add a sortable \"Memory\" column to the pages table, which shows the\n  estimated memory usage for tabs, and sort by it by default.\n- Add a helper to format memory sizes for both tables.",
          "timestamp": "2026-11-28T14:33:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/365cbfbe9a671153273ffa66ab26b950d7b93c9e"
        },
        "date": 1796078309750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1397.72,
            "unit": "ms/min",
            "extra": "runs: 1390.90, 1397.72, 1449.48\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1206.97,
            "unit": "ms/min",
            "extra": "runs: 1206.97, 1170.78, 1263.35\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 4083.28,
            "unit": "ms/min",
            "extra": "runs: 2939.95, 4492.82, 4083.28\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 64.79,
            "unit": "MB",
            "extra": "runs: 59.23, 64.79, 68.57\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 21606,
            "unit": "/min",
            "extra": "runs: 22046.00, 21606.00, 21606.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3248,
            "unit": "/min",
            "extra": "runs: 3248.00, 3248.00, 3244.00\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 252.48,
            "unit": "ms/min",
            "extra": "runs: 252.48, 322.52, 250.88\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 197.07,
            "unit": "ms/min",
            "extra": "runs: 197.07, 262.41, 196.35\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 812.48,
            "unit": "ms/min",
            "extra": "runs: 812.48, 933.82, 785.50\nFirefox 163.0a1 (build 20261130095155); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140458581,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1467.23,
            "unit": "ms/min",
            "extra": "runs: 1467.23, 1528.22, 1400.91\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1283.18,
            "unit": "ms/min",
            "extra": "runs: 1283.18, 1310.47, 1221.87\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3223.45,
            "unit": "ms/min",
            "extra": "runs: 3508.00, 3125.83, 3223.45\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 68.15,
            "unit": "MB",
            "extra": "runs: 61.20, 68.15, 70.51\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 36274,
            "unit": "/min",
            "extra": "runs: 36274.00, 36936.00, 36262.00\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3484,
            "unit": "/min",
            "extra": "runs: 3488.00, 3402.00, 3484.00\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 287.82,
            "unit": "ms/min",
            "extra": "runs: 451.95, 281.82, 287.82\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 233.76,
            "unit": "ms/min",
            "extra": "runs: 360.82, 231.46, 233.76\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 771.34,
            "unit": "ms/min",
            "extra": "runs: 1156.41, 706.79, 771.34\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140620547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1066.03,
            "unit": "ms/min",
            "extra": "runs: 1145.33, 1019.03, 1066.03\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 924.28,
            "unit": "ms/min",
            "extra": "runs: 1001.69, 890.03, 924.28\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2310.89,
            "unit": "ms/min",
            "extra": "runs: 2310.89, 2242.36, 2535.45\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.02,
            "unit": "MB",
            "extra": "runs: 66.35, 67.20, 67.02\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 42602,
            "unit": "/min",
            "extra": "runs: 42606.00, 42590.00, 42602.00\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3488,
            "unit": "/min",
            "extra": "runs: 3488.00, 3488.00, 3484.00\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 184.36,
            "unit": "ms/min",
            "extra": "runs: 159.73, 184.36, 204.10\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 150.02,
            "unit": "ms/min",
            "extra": "runs: 126.64, 150.02, 163.46\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 535.38,
            "unit": "ms/min",
            "extra": "runs: 535.38, 494.75, 601.13\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "840c17ff02bee6d42524fa452e748abf7386f555",
          "message": "Reduce the overhead of the sidebar for each update\n\nSince the sidebar requests its data via messaging, which is needed for\nprivate browsing windows, the data gets copied with each update. Compared\nto master this caused about 3 to 4 times the CPU usage in the extension\nprocess. Reduce it by:\n\n- Don't include the raw data of all child processes in the entry of the\n  parent process, which made up most of the transferred data.\n- Only transfer the threads when the threads pane is shown, and request\n  the threads of a single process for its thread summary when hovering\n  over it. Compute the number of active threads per process in the\n  background page instead.\n- Connect each sidebar via a port, so that the background page only sends\n  updates when a sidebar is open, and each sidebar only gets the data it\n  needs, including the CPU history of its selected processes. This\n  replaces the broadcast after each update and the separate requests.\n- Add the onProfilerStateChanged event, so that the state of the profiler\n  no longer has to be polled. It also updates the profiler buttons right\n  away when the profiler is started or stopped elsewhere.\n- Only update the text, attributes, and tooltips of elements when their\n  value changed, because writing the same text again still replaces the\n  text node and invalidates the layout. Add the helpers for it in a new\n  dom-utils.js, which is also used by the TreeTable component.",
          "timestamp": "2026-11-30T10:00:28Z",
          "url": "https://github.com/whimboo/perfchaser/commit/840c17ff02bee6d42524fa452e748abf7386f555"
        },
        "date": 1796141140353,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1569.46,
            "unit": "ms/min",
            "extra": "runs: 1569.46, 1309.49, 1732.07\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1360.01,
            "unit": "ms/min",
            "extra": "runs: 1360.01, 1142.26, 1483.82\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3476.2,
            "unit": "ms/min",
            "extra": "runs: 3476.20, 1803.65, 4184.59\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 69.13,
            "unit": "MB",
            "extra": "runs: 63.15, 69.82, 69.13\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 43372,
            "unit": "/min",
            "extra": "runs: 42508.00, 43418.00, 43372.00\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 3488,
            "unit": "/min",
            "extra": "runs: 3486.00, 3506.00, 3488.00\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 346.89,
            "unit": "ms/min",
            "extra": "runs: 344.82, 368.19, 346.89\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 279.63,
            "unit": "ms/min",
            "extra": "runs: 279.63, 295.39, 265.76\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 952.34,
            "unit": "ms/min",
            "extra": "runs: 952.34, 1110.43, 856.63\nFirefox 163.0a1 (build 20261130211706); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "496f2bc15b1d4578836f62a4d1f56241bc602e1a",
          "message": "Get the processes of a tab from its documents instead of the tab weights\n\nThe tab weights are meant to split the memory usage and CPU load of\nprocesses between tabs. Finding the processes to profile for a tab only\nneeds the documents of the tab, including its frames, which already have\nthe id of their tab. So the tab weights are only used for the estimates\nagain.\n\nThe processes of all tabs get collected once per update, instead of\nsearching them for each row of the pages table.",
          "timestamp": "2026-12-01T16:17:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/496f2bc15b1d4578836f62a4d1f56241bc602e1a"
        },
        "date": 1796193422589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 603.02,
            "unit": "ms/min",
            "extra": "runs: 625.16, 603.02, 538.43\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 474.82,
            "unit": "ms/min",
            "extra": "runs: 474.82, 479.15, 420.96\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1999.03,
            "unit": "ms/min",
            "extra": "runs: 1999.03, 2187.83, 1982.38\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.31,
            "unit": "MB",
            "extra": "runs: 68.80, 67.31, 67.30\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17736,
            "unit": "/min",
            "extra": "runs: 17770.00, 17494.00, 17736.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1478.00, 1474.00, 1478.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 148.77,
            "unit": "ms/min",
            "extra": "runs: 129.19, 148.77, 193.43\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 119.47,
            "unit": "ms/min",
            "extra": "runs: 101.86, 119.47, 153.37\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 470.26,
            "unit": "ms/min",
            "extra": "runs: 384.08, 470.26, 489.01\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "496f2bc15b1d4578836f62a4d1f56241bc602e1a",
          "message": "Get the processes of a tab from its documents instead of the tab weights\n\nThe tab weights are meant to split the memory usage and CPU load of\nprocesses between tabs. Finding the processes to profile for a tab only\nneeds the documents of the tab, including its frames, which already have\nthe id of their tab. So the tab weights are only used for the estimates\nagain.\n\nThe processes of all tabs get collected once per update, instead of\nsearching them for each row of the pages table.",
          "timestamp": "2026-12-01T16:17:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/496f2bc15b1d4578836f62a4d1f56241bc602e1a"
        },
        "date": 1796193796798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 925.47,
            "unit": "ms/min",
            "extra": "runs: 976.17, 925.47, 839.27\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 733.21,
            "unit": "ms/min",
            "extra": "runs: 773.40, 733.21, 628.88\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3141.99,
            "unit": "ms/min",
            "extra": "runs: 3067.10, 3556.10, 3141.99\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 68.74,
            "unit": "MB",
            "extra": "runs: 68.59, 68.74, 69.48\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17822,
            "unit": "/min",
            "extra": "runs: 16474.00, 17964.00, 17822.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1478.00, 1478.00, 1478.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 281.53,
            "unit": "ms/min",
            "extra": "runs: 263.91, 295.35, 281.53\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 216.8,
            "unit": "ms/min",
            "extra": "runs: 215.43, 243.49, 216.80\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 797.59,
            "unit": "ms/min",
            "extra": "runs: 689.53, 916.85, 797.59\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "b5021ae6d4ed4f7e5e5c14ba21dced9f12668d85",
          "message": "Reuse the rows of the same item when updating the sidebar tables\n\nThe rows of the process, pages, and threads tables were reused by their\nposition. As the tables are sorted, e.g. by CPU load, the order changes\nwith most updates, and each row got all its values of another item, which\ncaused most of the DOM changes of the sidebar.\n\n- Reuse the row of the same item instead, identified by the process id,\n  the window id of a document, or the thread id, and only move the rows\n  which are out of order. The new placeRows() helper keeps the longest\n  sequence of rows which are already in the right order in place.\n- Only update the state and key of the profile buttons, and the hidden\n  state of buttons, when they changed, as writing the same value still\n  changes the DOM.\n\nWith 20 tabs and an update interval of 1 second, the sidebar now causes\nabout a quarter of the DOM changes.",
          "timestamp": "2026-12-02T06:31:52Z",
          "url": "https://github.com/whimboo/perfchaser/commit/b5021ae6d4ed4f7e5e5c14ba21dced9f12668d85"
        },
        "date": 1796194616227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 951.48,
            "unit": "ms/min",
            "extra": "runs: 1283.96, 951.48, 918.11\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 706.09,
            "unit": "ms/min",
            "extra": "runs: 1022.27, 706.09, 700.78\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3021.13,
            "unit": "ms/min",
            "extra": "runs: 3906.76, 2879.19, 3021.13\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.35,
            "unit": "MB",
            "extra": "runs: 55.32, 67.35, 67.66\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4202,
            "unit": "/min",
            "extra": "runs: 4476.00, 4202.00, 3996.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1474,
            "unit": "/min",
            "extra": "runs: 1482.00, 1468.00, 1474.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 351.29,
            "unit": "ms/min",
            "extra": "runs: 259.32, 351.29, 435.67\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 269.51,
            "unit": "ms/min",
            "extra": "runs: 206.74, 269.51, 339.27\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 1010.45,
            "unit": "ms/min",
            "extra": "runs: 1010.45, 871.83, 1196.38\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "db2e7ab8e5c1ce457bfe4ebbddfb27a8585dad4e",
          "message": "Link to the stored performance results in the pull request comment",
          "timestamp": "2026-12-02T06:44:16Z",
          "url": "https://github.com/whimboo/perfchaser/commit/db2e7ab8e5c1ce457bfe4ebbddfb27a8585dad4e"
        },
        "date": 1796195581022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 958.76,
            "unit": "ms/min",
            "extra": "runs: 625.53, 958.76, 963.70\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 664.05,
            "unit": "ms/min",
            "extra": "runs: 431.76, 664.05, 679.27\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2158.48,
            "unit": "ms/min",
            "extra": "runs: 1764.85, 2158.48, 2305.90\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.91,
            "unit": "MB",
            "extra": "runs: 67.91, 67.06, 68.21\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4316,
            "unit": "/min",
            "extra": "runs: 4184.00, 4316.00, 4582.00\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1478.00, 1478.00, 1478.00\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 264.12,
            "unit": "ms/min",
            "extra": "runs: 128.36, 264.12, 338.53\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 208.87,
            "unit": "ms/min",
            "extra": "runs: 95.38, 208.87, 271.14\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 915.18,
            "unit": "ms/min",
            "extra": "runs: 406.19, 915.18, 1122.69\nFirefox 163.0a1 (build 20261201213352); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "27b77290c6e4e52a493f187f6a3160fbf54c7390",
          "message": "Take the screenshots in a headless Firefox\n\nThe screen of the macOS runners is too small for a page of the size of the\nscreenshots, so that all of them failed. Headless Firefox isn't limited by\nthe size of the screen, and doesn't need a display on Linux.",
          "timestamp": "2026-12-02T08:03:36Z",
          "url": "https://github.com/whimboo/perfchaser/commit/27b77290c6e4e52a493f187f6a3160fbf54c7390"
        },
        "date": 1796209944943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 850.48,
            "unit": "ms/min",
            "extra": "runs: 1082.77, 803.08, 850.48\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 650.96,
            "unit": "ms/min",
            "extra": "runs: 819.33, 600.40, 650.96\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2594.24,
            "unit": "ms/min",
            "extra": "runs: 3753.92, 2493.70, 2594.24\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 69.32,
            "unit": "MB",
            "extra": "runs: 67.43, 69.43, 69.32\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4030,
            "unit": "/min",
            "extra": "runs: 4668.00, 3814.00, 4030.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1478.00, 1478.00, 1462.00\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 179.24,
            "unit": "ms/min",
            "extra": "runs: 221.03, 140.77, 179.24\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 140.16,
            "unit": "ms/min",
            "extra": "runs: 174.81, 110.61, 140.16\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 521.15,
            "unit": "ms/min",
            "extra": "runs: 643.02, 521.15, 505.54\nFirefox 163.0a1 (build 20261201213352); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f6583a19917c0a376d201c3486276d103c503cd0",
          "message": "Bump cross-spawn from 7.0.6 to 7.1.2\n\nBumps [cross-spawn](https://github.com/moxystudio/node-cross-spawn) from 7.0.6 to 7.1.2.\n- [Release notes](https://github.com/moxystudio/node-cross-spawn/releases)\n- [Changelog](https://github.com/moxystudio/node-cross-spawn/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/moxystudio/node-cross-spawn/compare/v7.0.6...v7.1.2)\n\n---\nupdated-dependencies:\n- dependency-name: cross-spawn\n  dependency-version: 7.1.2\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-02T13:05:41Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f6583a19917c0a376d201c3486276d103c503cd0"
        },
        "date": 1796217937311,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1172.44,
            "unit": "ms/min",
            "extra": "runs: 1355.68, 1172.44, 1160.78\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 920.95,
            "unit": "ms/min",
            "extra": "runs: 1061.42, 892.03, 920.95\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3724.55,
            "unit": "ms/min",
            "extra": "runs: 3724.55, 3722.29, 3912.59\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 68.15,
            "unit": "MB",
            "extra": "runs: 65.77, 68.15, 68.57\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4354,
            "unit": "/min",
            "extra": "runs: 3930.00, 4354.00, 4544.00\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1482,
            "unit": "/min",
            "extra": "runs: 1482.00, 1486.00, 1474.00\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 356.9,
            "unit": "ms/min",
            "extra": "runs: 374.73, 308.68, 356.90\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 281.95,
            "unit": "ms/min",
            "extra": "runs: 304.80, 244.34, 281.95\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 999.58,
            "unit": "ms/min",
            "extra": "runs: 999.58, 998.26, 1009.30\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "c364ad9a48410b8c8311a120b7c8a049083734ea",
          "message": "Measure the memory of the extension pages in the performance tests\n\nThe memory of the extension process is shared with other extensions, so a\nchange of the memory of PerfChaser itself is hard to notice. Sum up the\n\"explicit\" memory reports of about:memory which belong to the pages of the\nextension, i.e. include its moz-extension: URL, with the sidebar open and\nclosed.\n\nAs the pages only use a few MB, differences of 1 MB are already reported,\ninstead of 5 MB as for the memory of the extension process.",
          "timestamp": "2026-12-02T15:54:22Z",
          "url": "https://github.com/whimboo/perfchaser/commit/c364ad9a48410b8c8311a120b7c8a049083734ea"
        },
        "date": 1796229865124,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1271.56,
            "unit": "ms/min",
            "extra": "runs: 1271.56, 909.89, 1673.06\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 985.9,
            "unit": "ms/min",
            "extra": "runs: 985.90, 698.12, 1321.29\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 4713.83,
            "unit": "ms/min",
            "extra": "runs: 4713.83, 3092.48, 5204.85\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 68.57,
            "unit": "MB",
            "extra": "runs: 68.79, 67.27, 68.57\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 7.65,
            "unit": "MB",
            "extra": "runs: 7.65, 7.60, 7.72\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4380,
            "unit": "/min",
            "extra": "runs: 4380.00, 4078.00, 4476.00\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1444.00, 1486.00, 1478.00\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 416.74,
            "unit": "ms/min",
            "extra": "runs: 266.97, 449.12, 416.74\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 340.05,
            "unit": "ms/min",
            "extra": "runs: 207.22, 367.88, 340.05\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 954.25,
            "unit": "ms/min",
            "extra": "runs: 585.37, 1476.15, 954.25\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 4.91,
            "unit": "MB",
            "extra": "runs: 4.80, 4.93, 4.91\nFirefox 163.0a1 (build 20261202095609); Apple M1 (Virtual) (3 cores); runner image macos26 20261123.0526.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "72b28891a1e5b8f787c554b5528121b53d4a5e57",
          "message": "Report the memory of the extension process with the sidebar closed\n\nThe memory of the extension process was already measured with the sidebar\nclosed, but only reported with the sidebar open.",
          "timestamp": "2026-12-03T12:15:48Z",
          "url": "https://github.com/whimboo/perfchaser/commit/72b28891a1e5b8f787c554b5528121b53d4a5e57"
        },
        "date": 1796303939943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 953.93,
            "unit": "ms/min",
            "extra": "runs: 953.93, 1100.36, 937.14\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 729.15,
            "unit": "ms/min",
            "extra": "runs: 729.15, 849.73, 710.97\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 66.63,
            "unit": "MB",
            "extra": "runs: 66.41, 66.65, 66.63\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.33,
            "unit": "MB",
            "extra": "runs: 5.34, 5.30, 5.33\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4382,
            "unit": "/min",
            "extra": "runs: 4402.00, 4382.00, 4334.00\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1474.00, 1482.00, 1478.00\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3323.73,
            "unit": "ms/min",
            "extra": "runs: 3489.64, 3323.73, 3036.07\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 255.01,
            "unit": "ms/min",
            "extra": "runs: 255.01, 198.71, 294.82\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 197.78,
            "unit": "ms/min",
            "extra": "runs: 197.78, 156.46, 233.32\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 59.32,
            "unit": "MB",
            "extra": "runs: 63.21, 59.12, 59.32\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.2,
            "unit": "MB",
            "extra": "runs: 1.20, 1.26, 1.18\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 896.01,
            "unit": "ms/min",
            "extra": "runs: 896.01, 717.38, 1324.55\nFirefox 163.0a1 (build 20261203093301); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "72b28891a1e5b8f787c554b5528121b53d4a5e57",
          "message": "Report the memory of the extension process with the sidebar closed\n\nThe memory of the extension process was already measured with the sidebar\nclosed, but only reported with the sidebar open.",
          "timestamp": "2026-12-03T12:15:48Z",
          "url": "https://github.com/whimboo/perfchaser/commit/72b28891a1e5b8f787c554b5528121b53d4a5e57"
        },
        "date": 1796654637742,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1429.84,
            "unit": "ms/min",
            "extra": "runs: 1429.84, 1400.06, 1514.24\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1142.94,
            "unit": "ms/min",
            "extra": "runs: 1142.94, 1100.33, 1196.34\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 65.45,
            "unit": "MB",
            "extra": "runs: 65.85, 65.45, 60.62\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.32,
            "unit": "MB",
            "extra": "runs: 5.61, 5.18, 5.32\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4654,
            "unit": "/min",
            "extra": "runs: 4328.00, 4746.00, 4654.00\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1476,
            "unit": "/min",
            "extra": "runs: 1476.00, 1478.00, 1470.00\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 4612.13,
            "unit": "ms/min",
            "extra": "runs: 4612.13, 4468.82, 4667.55\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 359.83,
            "unit": "ms/min",
            "extra": "runs: 359.83, 449.20, 354.43\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 291.76,
            "unit": "ms/min",
            "extra": "runs: 291.76, 366.67, 279.82\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 60.6,
            "unit": "MB",
            "extra": "runs: 60.54, 62.99, 60.60\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.2,
            "unit": "MB",
            "extra": "runs: 1.32, 1.18, 1.20\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 1291.25,
            "unit": "ms/min",
            "extra": "runs: 1053.43, 1299.14, 1291.25\nFirefox 164.0a1 (build 20261207095226); Apple M1 (Virtual) (3 cores); runner image macos26 20261130.0538.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "94416714f6608f92ea8d8fa21d6ad99bdb167028",
          "message": "Keep the CPU load readable in selected rows",
          "timestamp": "2026-12-08T09:04:23Z",
          "url": "https://github.com/whimboo/perfchaser/commit/94416714f6608f92ea8d8fa21d6ad99bdb167028"
        },
        "date": 1796725053906,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 735.95,
            "unit": "ms/min",
            "extra": "runs: 630.75, 908.15, 735.95\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 493.62,
            "unit": "ms/min",
            "extra": "runs: 431.86, 605.11, 493.62\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.12,
            "unit": "MB",
            "extra": "runs: 66.01, 67.71, 67.12\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.32,
            "unit": "MB",
            "extra": "runs: 5.44, 5.14, 5.32\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4450,
            "unit": "/min",
            "extra": "runs: 4360.00, 4450.00, 4458.00\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1482.00, 1478.00, 1478.00\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2011.49,
            "unit": "ms/min",
            "extra": "runs: 1606.30, 2119.81, 2011.49\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 271.09,
            "unit": "ms/min",
            "extra": "runs: 129.96, 271.09, 313.02\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 205.54,
            "unit": "ms/min",
            "extra": "runs: 97.86, 205.54, 239.67\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 64.73,
            "unit": "MB",
            "extra": "runs: 64.73, 65.91, 64.46\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.28,
            "unit": "MB",
            "extra": "runs: 1.28, 1.28, 1.28\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 518.00\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 732.08,
            "unit": "ms/min",
            "extra": "runs: 407.55, 732.08, 882.61\nFirefox 164.0a1 (build 20261207214853); Apple M2 Pro (Virtual) (5 cores); runner image macos26 20261130.0538.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239064485,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1111.63,
            "unit": "ms/min",
            "extra": "runs: 1671.84, 1111.63, 1063.94\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 864.93,
            "unit": "ms/min",
            "extra": "runs: 1315.54, 864.93, 802.91\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.98,
            "unit": "MB",
            "extra": "runs: 69.98, 66.77, 67.98\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.37,
            "unit": "MB",
            "extra": "runs: 5.38, 5.37, 5.25\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4376,
            "unit": "/min",
            "extra": "runs: 4780.00, 4376.00, 4354.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1482,
            "unit": "/min",
            "extra": "runs: 1478.00, 1482.00, 1482.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 4048.99,
            "unit": "ms/min",
            "extra": "runs: 5476.35, 4048.99, 3693.98\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 332.52,
            "unit": "ms/min",
            "extra": "runs: 351.54, 272.02, 332.52\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 269.09,
            "unit": "ms/min",
            "extra": "runs: 270.49, 226.18, 269.09\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 59.04,
            "unit": "MB",
            "extra": "runs: 59.04, 57.66, 61.10\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.18, 1.18, 1.13\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 1105.13,
            "unit": "ms/min",
            "extra": "runs: 1156.37, 1041.71, 1105.13\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239082680,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 856.43,
            "unit": "ms/min",
            "extra": "runs: 856.43, 826.39, 957.13\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 646.66,
            "unit": "ms/min",
            "extra": "runs: 646.66, 645.50, 706.28\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.6,
            "unit": "MB",
            "extra": "runs: 66.07, 69.70, 67.60\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.34,
            "unit": "MB",
            "extra": "runs: 4.93, 5.93, 5.34\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4068,
            "unit": "/min",
            "extra": "runs: 3998.00, 4068.00, 4452.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1434.00, 1478.00, 1492.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2835.46,
            "unit": "ms/min",
            "extra": "runs: 2806.44, 3044.25, 2835.46\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 282.61,
            "unit": "ms/min",
            "extra": "runs: 237.91, 297.47, 282.61\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 225.55,
            "unit": "ms/min",
            "extra": "runs: 183.44, 236.30, 225.55\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 60.57,
            "unit": "MB",
            "extra": "runs: 58.81, 60.57, 61.54\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.2,
            "unit": "MB",
            "extra": "runs: 1.12, 1.31, 1.20\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 918.28,
            "unit": "ms/min",
            "extra": "runs: 598.76, 1019.75, 918.28\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239192998,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1294.9,
            "unit": "ms/min",
            "extra": "runs: 1294.90, 1398.44, 1173.63\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1018.7,
            "unit": "ms/min",
            "extra": "runs: 1018.70, 1118.93, 890.76\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 67.2,
            "unit": "MB",
            "extra": "runs: 57.99, 67.20, 68.23\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.27,
            "unit": "MB",
            "extra": "runs: 5.61, 5.27, 5.05\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4378,
            "unit": "/min",
            "extra": "runs: 4268.00, 4438.00, 4378.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1486,
            "unit": "/min",
            "extra": "runs: 1486.00, 1482.00, 1530.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 4342.26,
            "unit": "ms/min",
            "extra": "runs: 4639.83, 4342.26, 3911.43\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 343.7,
            "unit": "ms/min",
            "extra": "runs: 305.36, 343.70, 352.61\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 269.63,
            "unit": "ms/min",
            "extra": "runs: 232.27, 270.89, 269.63\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 59.62,
            "unit": "MB",
            "extra": "runs: 56.46, 59.62, 59.74\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.19,
            "unit": "MB",
            "extra": "runs: 1.24, 1.19, 1.18\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 979.83,
            "unit": "ms/min",
            "extra": "runs: 979.83, 1124.80, 958.55\nFirefox 164.0a1 (build 20261213214448); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797280151497,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1135.39,
            "unit": "ms/min",
            "extra": "runs: 1135.39, 991.28, 1176.05\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 866.34,
            "unit": "ms/min",
            "extra": "runs: 866.34, 764.48, 908.49\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 68.06,
            "unit": "MB",
            "extra": "runs: 67.45, 68.21, 68.06\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.35,
            "unit": "MB",
            "extra": "runs: 5.31, 5.35, 5.37\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4484,
            "unit": "/min",
            "extra": "runs: 4252.00, 4484.00, 4518.00\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1482,
            "unit": "/min",
            "extra": "runs: 1482.00, 1478.00, 1514.00\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3613.43,
            "unit": "ms/min",
            "extra": "runs: 3687.96, 3004.92, 3613.43\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 311.94,
            "unit": "ms/min",
            "extra": "runs: 311.94, 268.84, 337.54\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 248.29,
            "unit": "ms/min",
            "extra": "runs: 248.29, 214.13, 276.09\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 60.66,
            "unit": "MB",
            "extra": "runs: 57.99, 61.35, 60.66\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.18,
            "unit": "MB",
            "extra": "runs: 1.18, 1.12, 1.26\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 500.00\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 935.56,
            "unit": "ms/min",
            "extra": "runs: 935.56, 829.06, 1100.09\nFirefox 164.0a1 (build 20261214095740); Apple M1 (Virtual) (3 cores); runner image macos26 20261207.0551.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1797852965819,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 934.59,
            "unit": "ms/min",
            "extra": "runs: 935.75, 890.40, 934.59\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 712.18,
            "unit": "ms/min",
            "extra": "runs: 712.18, 676.88, 718.41\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 69.63,
            "unit": "MB",
            "extra": "runs: 68.09, 69.63, 69.85\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.25,
            "unit": "MB",
            "extra": "runs: 5.15, 5.36, 5.25\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4266,
            "unit": "/min",
            "extra": "runs: 3878.00, 4266.00, 4464.00\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1478,
            "unit": "/min",
            "extra": "runs: 1474.00, 1478.00, 1522.00\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 3206.53,
            "unit": "ms/min",
            "extra": "runs: 3206.53, 3519.52, 3052.55\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 224.87,
            "unit": "ms/min",
            "extra": "runs: 224.87, 212.56, 321.70\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 177.18,
            "unit": "ms/min",
            "extra": "runs: 177.18, 171.57, 262.25\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 61.99,
            "unit": "MB",
            "extra": "runs: 61.52, 62.85, 61.99\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.12,
            "unit": "MB",
            "extra": "runs: 1.12, 1.18, 1.12\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 500,
            "unit": "/min",
            "extra": "runs: 500.00, 500.00, 484.00\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 784.09,
            "unit": "ms/min",
            "extra": "runs: 616.41, 784.09, 910.44\nFirefox 164.0a1 (build 20261221095020); Apple M1 (Virtual) (3 cores); runner image macos26 20261215.0569.1"
          }
        ]
      }
    ],
    "PerfChaser performance (Windows)": [
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "227d0fe78db350ec6010fae0b5b1efebf7abddaf",
          "message": "Use the Firefox path of the setup action for the performance tests (#141)\n\nOn Windows the Firefox found via the PATH in Git Bash lacks the \".exe\"\nextension, so geckodriver refused to start it. Use the path reported by\nthe setup action on all platforms instead, which also replaces the\nhard-coded path on Linux.",
          "timestamp": "2026-11-30T20:15:06Z",
          "url": "https://github.com/whimboo/perfchaser/commit/227d0fe78db350ec6010fae0b5b1efebf7abddaf"
        },
        "date": 1796070380483,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 449.66,
            "unit": "ms/min",
            "extra": "runs: 463.13, 449.66, 443.99\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 338.65,
            "unit": "ms/min",
            "extra": "runs: 355.35, 338.65, 335.94\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1608.97,
            "unit": "ms/min",
            "extra": "runs: 1608.97, 1669.79, 1467.28\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 64.78,
            "unit": "MB",
            "extra": "runs: 64.99, 64.61, 64.78\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7566.00, 7534.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1432,
            "unit": "/min",
            "extra": "runs: 1430.00, 1432.00, 1432.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 123.54,
            "unit": "ms/min",
            "extra": "runs: 123.54, 125.05, 123.08\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 97.02,
            "unit": "ms/min",
            "extra": "runs: 97.23, 97.02, 96.92\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 629.27,
            "unit": "ms/min",
            "extra": "runs: 576.70, 629.27, 637.37\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a5b73f9112ee502f695db1b4bc8d9fa4780b8e9c",
          "message": "Show all platforms in the same charts of the stored performance results (#142)\n\n* Show all platforms in the same charts of the stored performance results\n\nThe default page of github-action-benchmark shows a separate section per\nplatform, which makes it hard to compare the platforms and to see whether\na change affected all of them. The new page shows one chart per metric\nwith one line per platform, grouped by the sidebar scenario. Hovering a\npoint shows the values of all platforms for that run, and each chart has\na table with the values as well.\n\nThe page is part of the repository, and the \"Store performance results\"\nworkflow copies it to the gh-pages branch after storing the results. Pull\nrequests which only change the page don't run the performance tests.\n\n* Update the page of the performance results without measuring again\n\nChanges of the page don't affect the measurements, so a push to the\nmaster branch which only changes it no longer runs the performance tests\non all platforms. Instead the \"Store performance results\" workflow runs\ndirectly for it, and only copies the page to the gh-pages branch.\n\nAs results might get stored at the same time, the push of the page gets\nretried after rebasing.",
          "timestamp": "2026-11-30T21:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/a5b73f9112ee502f695db1b4bc8d9fa4780b8e9c"
        },
        "date": 1796073001431,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 543.22,
            "unit": "ms/min",
            "extra": "runs: 522.95, 551.94, 543.22\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 419.07,
            "unit": "ms/min",
            "extra": "runs: 406.82, 428.66, 419.07\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1863.04,
            "unit": "ms/min",
            "extra": "runs: 1877.54, 1761.55, 1863.04\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 65.15,
            "unit": "MB",
            "extra": "runs: 65.15, 65.06, 65.24\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7576.00, 7534.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1468,
            "unit": "/min",
            "extra": "runs: 1436.00, 1470.00, 1468.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 150.49,
            "unit": "ms/min",
            "extra": "runs: 149.86, 153.47, 150.49\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 120.7,
            "unit": "ms/min",
            "extra": "runs: 120.70, 122.96, 120.25\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 779.57,
            "unit": "ms/min",
            "extra": "runs: 779.57, 976.75, 751.71\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4abaec6f00ea6ec36f4fc733ed6baddfd7e936a3",
          "message": "Run the tests for pull requests to any branch (#143)\n\nStacked pull requests are based on the branch of another pull request,\nso the tests and the performance tests didn't run for them. The\nperformance tests compare with the base branch of the pull request, so\neach of them only reports the changes of its own commits.",
          "timestamp": "2026-11-30T21:32:39Z",
          "url": "https://github.com/whimboo/perfchaser/commit/4abaec6f00ea6ec36f4fc733ed6baddfd7e936a3"
        },
        "date": 1796075310218,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 564.69,
            "unit": "ms/min",
            "extra": "runs: 580.30, 563.99, 564.69\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 431.71,
            "unit": "ms/min",
            "extra": "runs: 441.02, 431.71, 429.63\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2126.46,
            "unit": "ms/min",
            "extra": "runs: 2126.46, 2132.98, 1817.37\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 64.91,
            "unit": "MB",
            "extra": "runs: 64.91, 65.44, 64.69\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 7534,
            "unit": "/min",
            "extra": "runs: 7534.00, 7566.00, 7534.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1448,
            "unit": "/min",
            "extra": "runs: 1452.00, 1424.00, 1448.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 167.66,
            "unit": "ms/min",
            "extra": "runs: 169.16, 164.31, 167.66\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 133.07,
            "unit": "ms/min",
            "extra": "runs: 133.73, 129.26, 133.07\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 770.65,
            "unit": "ms/min",
            "extra": "runs: 770.65, 759.73, 957.16\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d021967c73f60c6cb5fe264bf2a7570a1733cd9e",
          "message": "Fix sidebar not showing any data in private browsing windows\n\nExtension pages in private browsing windows cannot access the\nbackground page, so runtime.getBackgroundPage() returns null and the\nsidebar failed to initialize.\n\n- Request all data from the background page via runtime messaging,\n  which also works in private browsing windows.\n- Let the background page respond to requests for the platform\n  information, the current process list, the CPU history, and to\n  refresh the process list.\n- Compute the process details, pages and threads in the sidebar from\n  the received process list.\n- Retry requests for a few seconds when the background page is not\n  loaded yet, e.g. when the sidebar gets restored at startup.\n- Don't return a promise from the sidebar's message listener so that\n  it doesn't respond to messages meant for the background page.\n- Ignore resize events until the sidebar has been initialized.",
          "timestamp": "2026-11-28T13:08:22Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d021967c73f60c6cb5fe264bf2a7570a1733cd9e"
        },
        "date": 1796077309502,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 812.36,
            "unit": "ms/min",
            "extra": "runs: 790.88, 812.36, 846.37\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 661.1,
            "unit": "ms/min",
            "extra": "runs: 648.05, 661.10, 696.19\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1975.93,
            "unit": "ms/min",
            "extra": "runs: 1716.27, 2055.77, 1975.93\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 66.59,
            "unit": "MB",
            "extra": "runs: 69.87, 66.33, 66.59\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22480,
            "unit": "/min",
            "extra": "runs: 22386.00, 22480.00, 22876.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1438,
            "unit": "/min",
            "extra": "runs: 1438.00, 1468.00, 1438.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 173.99,
            "unit": "ms/min",
            "extra": "runs: 172.63, 177.14, 173.99\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 139.56,
            "unit": "ms/min",
            "extra": "runs: 137.12, 142.08, 139.56\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 774.56,
            "unit": "ms/min",
            "extra": "runs: 900.05, 716.38, 774.56\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d",
          "message": "Select the related tab when clicking on a page\n\n- Activate the tab, and focus its window, when clicking on the name of\n  a page or frame which belongs to a tab.\n- Only show the clickable styling for pages which belong to a tab.\n- Log an error when the tab cannot be selected, e.g. because it has\n  been closed in the meantime.",
          "timestamp": "2026-11-28T13:21:30Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d"
        },
        "date": 1796077598845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 786.55,
            "unit": "ms/min",
            "extra": "runs: 792.13, 781.56, 786.55\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 688.19,
            "unit": "ms/min",
            "extra": "runs: 691.44, 681.06, 688.19\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1360.24,
            "unit": "ms/min",
            "extra": "runs: 1395.34, 1247.41, 1360.24\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 70.99,
            "unit": "MB",
            "extra": "runs: 70.99, 72.58, 70.58\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22480,
            "unit": "/min",
            "extra": "runs: 22480.00, 22486.00, 22480.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2612,
            "unit": "/min",
            "extra": "runs: 2596.00, 2612.00, 2612.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 117.23,
            "unit": "ms/min",
            "extra": "runs: 127.06, 117.23, 108.27\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 89.59,
            "unit": "ms/min",
            "extra": "runs: 97.86, 89.59, 82.23\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 518.63,
            "unit": "ms/min",
            "extra": "runs: 518.63, 611.91, 456.86\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d",
          "message": "Select the related tab when clicking on a page\n\n- Activate the tab, and focus its window, when clicking on the name of\n  a page or frame which belongs to a tab.\n- Only show the clickable styling for pages which belong to a tab.\n- Log an error when the tab cannot be selected, e.g. because it has\n  been closed in the meantime.",
          "timestamp": "2026-11-28T13:21:30Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0ef77e3704adb2d9ec1ce9ec58e14e29a366f96d"
        },
        "date": 1796077782479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1348.96,
            "unit": "ms/min",
            "extra": "runs: 1348.96, 1306.37, 1394.40\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1168.63,
            "unit": "ms/min",
            "extra": "runs: 1168.63, 1140.86, 1200.53\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1967.71,
            "unit": "ms/min",
            "extra": "runs: 1823.52, 2018.93, 1967.71\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 76.32,
            "unit": "MB",
            "extra": "runs: 76.32, 95.23, 72.92\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22486,
            "unit": "/min",
            "extra": "runs: 22886.00, 22486.00, 22386.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2620,
            "unit": "/min",
            "extra": "runs: 2610.00, 2658.00, 2620.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 182.22,
            "unit": "ms/min",
            "extra": "runs: 193.68, 182.22, 170.91\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 142.6,
            "unit": "ms/min",
            "extra": "runs: 144.31, 142.60, 128.12\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 751.69,
            "unit": "ms/min",
            "extra": "runs: 765.05, 751.69, 675.62\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "09a75847b5955333cd35ce4eae855e2a11a38005",
          "message": "Show the pages as tree with the frames grouped under their tab\n\nAdd a reusable TreeTable component (tree-table.js) which renders a tree\ninto the body of an HTML table:\n\n- Only create rows for visible nodes, and reuse existing rows when the\n  tree gets updated.\n- Expand and collapse nodes via a toggle, and remember the state per\n  node. Expand or collapse all nodes by clicking with the Alt key.\n- Optionally show an icon before the label of each row.\n- Optionally show the number of children after the label, which stays\n  visible by shortening long labels with an ellipsis.\n- Use the ARIA treegrid roles and states for accessibility.\n\nUse it for the pages table:\n\n- Group the frames of each tab under the tab, collapsed by default.\n- Remove the \"Type\" column, which is no longer needed because frames are\n  listed under their tab, and sort by the page name by default.\n- Sort tabs and the frames within each tab by the selected column, and\n  by name for entries with the same value.\n- Show the favicon of tabs before their name. Only icons which are\n  available as data URI are used, so no network requests are necessary.\n  To not transfer the icons with each process update, only a key which\n  changes with the icon is included, and the sidebar requests the icon\n  via the new getTabIcon() API when the key changes.\n- Show the tab of frames from the selected processes as context, even\n  when the tab itself runs in another process.\n- Group all documents which cannot be assigned to a tab, e.g. pages in\n  the back-forward cache or the preloaded New Tab page, at the end.\n- Only select the tab when clicking on the label, and not the toggle.\n- Show the full text of a truncated label on hover, without the number\n  of children.",
          "timestamp": "2026-11-28T13:50:40Z",
          "url": "https://github.com/whimboo/perfchaser/commit/09a75847b5955333cd35ce4eae855e2a11a38005"
        },
        "date": 1796077980588,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1299.47,
            "unit": "ms/min",
            "extra": "runs: 1257.30, 1299.47, 1303.58\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1118.14,
            "unit": "ms/min",
            "extra": "runs: 1099.23, 1118.14, 1122.05\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2168.8,
            "unit": "ms/min",
            "extra": "runs: 2179.79, 2168.80, 2140.39\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 70.91,
            "unit": "MB",
            "extra": "runs: 72.04, 70.34, 70.91\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 26144,
            "unit": "/min",
            "extra": "runs: 26046.00, 26152.00, 26144.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2610,
            "unit": "/min",
            "extra": "runs: 2606.00, 2610.00, 2682.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 171.8,
            "unit": "ms/min",
            "extra": "runs: 171.80, 173.07, 171.07\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 128.23,
            "unit": "ms/min",
            "extra": "runs: 128.23, 129.28, 127.64\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 695.69,
            "unit": "ms/min",
            "extra": "runs: 695.69, 714.60, 691.64\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "365cbfbe9a671153273ffa66ab26b950d7b93c9e",
          "message": "Show the estimated memory usage per tab in the pages table\n\nSimilar to about:processes the memory of each process is split between\nthe tabs with frames in that process, based on the weights of their\nframes. The top-level frame of a tab counts twice as much as each of its\nsubframes, and frames in the parent process are not taken into account.\n\n- Walk the frames of all tabs once per process update to map subframes\n  to their tab, and to collect the weights of the frames per process.\n- Return the weights together with the process information, and send\n  both from the background page to the sidebar.\n- Add a sortable \"Memory\" column to the pages table, which shows the\n  estimated memory usage for tabs, and sort by it by default.\n- Add a helper to format memory sizes for both tables.",
          "timestamp": "2026-11-28T14:33:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/365cbfbe9a671153273ffa66ab26b950d7b93c9e"
        },
        "date": 1796078318232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1389.53,
            "unit": "ms/min",
            "extra": "runs: 1322.94, 1389.53, 1422.59\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1190.94,
            "unit": "ms/min",
            "extra": "runs: 1155.25, 1190.94, 1230.23\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2009.68,
            "unit": "ms/min",
            "extra": "runs: 2577.03, 2009.68, 2008.59\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 73.14,
            "unit": "MB",
            "extra": "runs: 77.24, 73.08, 73.14\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 21656,
            "unit": "/min",
            "extra": "runs: 21606.00, 21656.00, 21656.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2654,
            "unit": "/min",
            "extra": "runs: 2622.00, 2654.00, 2668.00\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 182.72,
            "unit": "ms/min",
            "extra": "runs: 185.73, 182.72, 181.09\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 137.65,
            "unit": "ms/min",
            "extra": "runs: 140.77, 137.65, 135.47\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 809.85,
            "unit": "ms/min",
            "extra": "runs: 809.85, 726.85, 852.75\nFirefox 163.0a1 (build 20261130095155); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "365cbfbe9a671153273ffa66ab26b950d7b93c9e",
          "message": "Show the estimated memory usage per tab in the pages table\n\nSimilar to about:processes the memory of each process is split between\nthe tabs with frames in that process, based on the weights of their\nframes. The top-level frame of a tab counts twice as much as each of its\nsubframes, and frames in the parent process are not taken into account.\n\n- Walk the frames of all tabs once per process update to map subframes\n  to their tab, and to collect the weights of the frames per process.\n- Return the weights together with the process information, and send\n  both from the background page to the sidebar.\n- Add a sortable \"Memory\" column to the pages table, which shows the\n  estimated memory usage for tabs, and sort by it by default.\n- Add a helper to format memory sizes for both tables.",
          "timestamp": "2026-11-28T14:33:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/365cbfbe9a671153273ffa66ab26b950d7b93c9e"
        },
        "date": 1796079005427,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1158.04,
            "unit": "ms/min",
            "extra": "runs: 1158.04, 1224.60, 1114.51\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 977.02,
            "unit": "ms/min",
            "extra": "runs: 977.02, 1036.05, 943.41\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1947.32,
            "unit": "ms/min",
            "extra": "runs: 2166.70, 1947.32, 1773.54\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 73.44,
            "unit": "MB",
            "extra": "runs: 73.44, 73.48, 72.66\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22844,
            "unit": "/min",
            "extra": "runs: 22802.00, 22844.00, 22876.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2622,
            "unit": "/min",
            "extra": "runs: 2626.00, 2622.00, 2622.00\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 180.33,
            "unit": "ms/min",
            "extra": "runs: 189.16, 174.97, 180.33\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 135.33,
            "unit": "ms/min",
            "extra": "runs: 141.59, 131.34, 135.33\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 707.62,
            "unit": "ms/min",
            "extra": "runs: 666.82, 707.62, 707.71\nFirefox 163.0a1 (build 20261130095155); Intel(R) Xeon(R) 6973P-C (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "305bf22cb4cb90bc9166794134baf572f3a11bc6",
          "message": "Allow to profile processes and tabs similar to about:processes\n\n- Add the profileProcesses() API, which starts the profiler with the\n  same settings as about:processes for the given processes, and opens\n  the profile in the Firefox Profiler after the duration configured for\n  about:processes. The profile is captured in the parent process, so it\n  doesn't depend on the sidebar to still be open.\n- Add the getProfilerState() API to get the state of the profiler and\n  of the started session.\n- Show a button to profile a process in the process table, and to\n  profile all processes of a tab in the pages table, when hovering over\n  a row. Use the profiler icon of the Firefox DevTools like\n  about:processes.\n- Indicate the row which is profiled, and disable the other buttons\n  while the profiler is running.\n- Show a countdown in the thread summary of the profiled processes.",
          "timestamp": "2026-11-28T15:26:34Z",
          "url": "https://github.com/whimboo/perfchaser/commit/305bf22cb4cb90bc9166794134baf572f3a11bc6"
        },
        "date": 1796139589009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1414.4,
            "unit": "ms/min",
            "extra": "runs: 1361.81, 1436.20, 1414.40\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1215.98,
            "unit": "ms/min",
            "extra": "runs: 1173.85, 1239.30, 1215.98\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2112.11,
            "unit": "ms/min",
            "extra": "runs: 2540.72, 2112.11, 2060.92\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 74.09,
            "unit": "MB",
            "extra": "runs: 81.86, 74.09, 73.16\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 22952,
            "unit": "/min",
            "extra": "runs: 22870.00, 23678.00, 22952.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2626,
            "unit": "/min",
            "extra": "runs: 2626.00, 2640.00, 2622.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 177.22,
            "unit": "ms/min",
            "extra": "runs: 177.22, 178.94, 177.05\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 132.52,
            "unit": "ms/min",
            "extra": "runs: 132.52, 134.24, 132.50\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 723.87,
            "unit": "ms/min",
            "extra": "runs: 713.16, 723.87, 836.91\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140471986,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1091.86,
            "unit": "ms/min",
            "extra": "runs: 1047.21, 1211.65, 1091.86\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 958,
            "unit": "ms/min",
            "extra": "runs: 920.89, 1063.01, 958.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1595.14,
            "unit": "ms/min",
            "extra": "runs: 1678.90, 1470.60, 1595.14\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 75.34,
            "unit": "MB",
            "extra": "runs: 82.57, 75.34, 74.44\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 36310,
            "unit": "/min",
            "extra": "runs: 36266.00, 36324.00, 36310.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2794,
            "unit": "/min",
            "extra": "runs: 2790.00, 2796.00, 2794.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 147.66,
            "unit": "ms/min",
            "extra": "runs: 166.60, 147.66, 143.29\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 113.16,
            "unit": "ms/min",
            "extra": "runs: 127.35, 113.16, 110.11\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 625.78,
            "unit": "ms/min",
            "extra": "runs: 625.78, 595.53, 675.11\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140500568,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1242.19,
            "unit": "ms/min",
            "extra": "runs: 1242.19, 1412.09, 1240.90\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1086.26,
            "unit": "ms/min",
            "extra": "runs: 1086.26, 1244.06, 1083.72\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1682.18,
            "unit": "ms/min",
            "extra": "runs: 2108.19, 1682.18, 1653.47\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 76.25,
            "unit": "MB",
            "extra": "runs: 81.01, 76.25, 73.78\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 33510,
            "unit": "/min",
            "extra": "runs: 34546.00, 33510.00, 33486.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2800,
            "unit": "/min",
            "extra": "runs: 2776.00, 2800.00, 2800.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 163.69,
            "unit": "ms/min",
            "extra": "runs: 155.81, 166.31, 163.69\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 122.64,
            "unit": "ms/min",
            "extra": "runs: 118.04, 126.46, 122.64\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 637.24,
            "unit": "ms/min",
            "extra": "runs: 555.32, 694.43, 637.24\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140573308,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1673,
            "unit": "ms/min",
            "extra": "runs: 1672.06, 1699.22, 1673.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1461.1,
            "unit": "ms/min",
            "extra": "runs: 1461.10, 1474.15, 1456.41\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2081.11,
            "unit": "ms/min",
            "extra": "runs: 2797.25, 2013.19, 2081.11\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 82.79,
            "unit": "MB",
            "extra": "runs: 83.17, 81.65, 82.79\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 33426,
            "unit": "/min",
            "extra": "runs: 33426.00, 33426.00, 33426.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2802,
            "unit": "/min",
            "extra": "runs: 2782.00, 2806.00, 2802.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 191.97,
            "unit": "ms/min",
            "extra": "runs: 189.67, 218.77, 191.97\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 144.6,
            "unit": "ms/min",
            "extra": "runs: 143.31, 164.70, 144.60\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 815.19,
            "unit": "ms/min",
            "extra": "runs: 743.69, 848.51, 815.19\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "d26be5d4f10b079d5d2b83c1d9148c2d33f2543c",
          "message": "Show the options in the sidebar and toggle the sidebar via the toolbar\n\n- Rename the popup to the options page, which is shown in a panel when\n  clicking the new options button at the right side of the sidebar's\n  heading, and is also available on the about:addons page. Use the\n  settings icon of Firefox for the button.\n- Close the options panel when clicking outside of it or pressing the\n  Escape key.\n- Show the current settings when opening the options.\n- Toggle the sidebar when clicking the toolbar button, which no longer\n  shows a popup.\n- Update the tests and their documentation for the options page.",
          "timestamp": "2026-11-28T19:32:09Z",
          "url": "https://github.com/whimboo/perfchaser/commit/d26be5d4f10b079d5d2b83c1d9148c2d33f2543c"
        },
        "date": 1796140633152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1522.57,
            "unit": "ms/min",
            "extra": "runs: 1529.63, 1488.76, 1522.57\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1335.58,
            "unit": "ms/min",
            "extra": "runs: 1335.58, 1319.57, 1351.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2000.49,
            "unit": "ms/min",
            "extra": "runs: 2296.29, 1809.37, 2000.49\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 99.52,
            "unit": "MB",
            "extra": "runs: 83.38, 100.16, 99.52\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 42564,
            "unit": "/min",
            "extra": "runs: 42502.00, 42598.00, 42564.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2828,
            "unit": "/min",
            "extra": "runs: 2808.00, 2828.00, 2828.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 182.78,
            "unit": "ms/min",
            "extra": "runs: 186.66, 181.24, 182.78\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 146.33,
            "unit": "ms/min",
            "extra": "runs: 141.37, 146.33, 146.99\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 780.89,
            "unit": "ms/min",
            "extra": "runs: 828.59, 780.89, 757.14\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "840c17ff02bee6d42524fa452e748abf7386f555",
          "message": "Reduce the overhead of the sidebar for each update\n\nSince the sidebar requests its data via messaging, which is needed for\nprivate browsing windows, the data gets copied with each update. Compared\nto master this caused about 3 to 4 times the CPU usage in the extension\nprocess. Reduce it by:\n\n- Don't include the raw data of all child processes in the entry of the\n  parent process, which made up most of the transferred data.\n- Only transfer the threads when the threads pane is shown, and request\n  the threads of a single process for its thread summary when hovering\n  over it. Compute the number of active threads per process in the\n  background page instead.\n- Connect each sidebar via a port, so that the background page only sends\n  updates when a sidebar is open, and each sidebar only gets the data it\n  needs, including the CPU history of its selected processes. This\n  replaces the broadcast after each update and the separate requests.\n- Add the onProfilerStateChanged event, so that the state of the profiler\n  no longer has to be polled. It also updates the profiler buttons right\n  away when the profiler is started or stopped elsewhere.\n- Only update the text, attributes, and tooltips of elements when their\n  value changed, because writing the same text again still replaces the\n  text node and invalidates the layout. Add the helpers for it in a new\n  dom-utils.js, which is also used by the TreeTable component.",
          "timestamp": "2026-11-30T10:00:28Z",
          "url": "https://github.com/whimboo/perfchaser/commit/840c17ff02bee6d42524fa452e748abf7386f555"
        },
        "date": 1796140985176,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1587.92,
            "unit": "ms/min",
            "extra": "runs: 1587.92, 1571.34, 1667.93\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1377.46,
            "unit": "ms/min",
            "extra": "runs: 1377.46, 1361.31, 1449.61\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2145.32,
            "unit": "ms/min",
            "extra": "runs: 2570.28, 2059.67, 2145.32\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 80.79,
            "unit": "MB",
            "extra": "runs: 82.73, 74.81, 80.79\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 40106,
            "unit": "/min",
            "extra": "runs: 40106.00, 40106.00, 41424.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2806,
            "unit": "/min",
            "extra": "runs: 2788.00, 2808.00, 2806.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 195.51,
            "unit": "ms/min",
            "extra": "runs: 186.56, 195.51, 209.23\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 148.5,
            "unit": "ms/min",
            "extra": "runs: 140.73, 148.50, 156.11\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 776.3,
            "unit": "ms/min",
            "extra": "runs: 748.05, 776.30, 826.31\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "840c17ff02bee6d42524fa452e748abf7386f555",
          "message": "Reduce the overhead of the sidebar for each update\n\nSince the sidebar requests its data via messaging, which is needed for\nprivate browsing windows, the data gets copied with each update. Compared\nto master this caused about 3 to 4 times the CPU usage in the extension\nprocess. Reduce it by:\n\n- Don't include the raw data of all child processes in the entry of the\n  parent process, which made up most of the transferred data.\n- Only transfer the threads when the threads pane is shown, and request\n  the threads of a single process for its thread summary when hovering\n  over it. Compute the number of active threads per process in the\n  background page instead.\n- Connect each sidebar via a port, so that the background page only sends\n  updates when a sidebar is open, and each sidebar only gets the data it\n  needs, including the CPU history of its selected processes. This\n  replaces the broadcast after each update and the separate requests.\n- Add the onProfilerStateChanged event, so that the state of the profiler\n  no longer has to be polled. It also updates the profiler buttons right\n  away when the profiler is started or stopped elsewhere.\n- Only update the text, attributes, and tooltips of elements when their\n  value changed, because writing the same text again still replaces the\n  text node and invalidates the layout. Add the helpers for it in a new\n  dom-utils.js, which is also used by the TreeTable component.",
          "timestamp": "2026-11-30T10:00:28Z",
          "url": "https://github.com/whimboo/perfchaser/commit/840c17ff02bee6d42524fa452e748abf7386f555"
        },
        "date": 1796141151093,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1393.67,
            "unit": "ms/min",
            "extra": "runs: 1320.17, 1393.67, 1403.08\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 1214.33,
            "unit": "ms/min",
            "extra": "runs: 1173.84, 1235.97, 1214.33\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1696.89,
            "unit": "ms/min",
            "extra": "runs: 2136.65, 1582.58, 1696.89\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 82.71,
            "unit": "MB",
            "extra": "runs: 82.71, 98.32, 76.41\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 42564,
            "unit": "/min",
            "extra": "runs: 42502.00, 42564.00, 43416.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 2804,
            "unit": "/min",
            "extra": "runs: 2802.00, 2804.00, 2806.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 170.51,
            "unit": "ms/min",
            "extra": "runs: 179.12, 170.51, 162.30\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 132.62,
            "unit": "ms/min",
            "extra": "runs: 137.28, 132.62, 123.64\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 668.87,
            "unit": "ms/min",
            "extra": "runs: 668.87, 672.70, 650.67\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "5480f35c0eac6a1b357e9b892456f49999482e43",
          "message": "Don't show documents of private windows in non-private sidebars\n\nThe experiment API reports the documents of all processes, including the\nones of private windows, independent of whether the extension is allowed\nto run in private windows. As result the titles, URLs, and favicons of\nprivate pages were shown in the sidebar of non-private windows.\n\nLike about:processes only show the documents and tabs of either private\nor non-private windows:\n\n- Mark each document and the weights of each tab whether they belong to\n  a private window. For documents which are not part of a tab, e.g. in\n  the back-forward cache, use the process, as private web content runs\n  in separate processes.\n- Let each sidebar report whether it is shown in a private window, and\n  only send it the documents and tab estimates of the same kind. Until\n  the sidebar reported it, treat it as private.\n- Add tests for non-private and private sidebars, with and without the\n  extension being allowed in private windows.",
          "timestamp": "2026-11-30T10:26:33Z",
          "url": "https://github.com/whimboo/perfchaser/commit/5480f35c0eac6a1b357e9b892456f49999482e43"
        },
        "date": 1796141706776,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1014.06,
            "unit": "ms/min",
            "extra": "runs: 948.23, 1014.06, 1051.67\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 809.35,
            "unit": "ms/min",
            "extra": "runs: 785.20, 809.35, 840.13\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2035.53,
            "unit": "ms/min",
            "extra": "runs: 2358.69, 2035.53, 2034.96\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.93,
            "unit": "MB",
            "extra": "runs: 83.31, 71.93, 71.75\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17064,
            "unit": "/min",
            "extra": "runs: 16116.00, 17064.00, 18014.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1262,
            "unit": "/min",
            "extra": "runs: 1262.00, 1250.00, 1262.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 175.01,
            "unit": "ms/min",
            "extra": "runs: 183.31, 175.01, 169.00\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 136.06,
            "unit": "ms/min",
            "extra": "runs: 136.06, 137.49, 132.50\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 721.79,
            "unit": "ms/min",
            "extra": "runs: 588.04, 728.42, 721.79\nFirefox 163.0a1 (build 20261201090953); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "5480f35c0eac6a1b357e9b892456f49999482e43",
          "message": "Don't show documents of private windows in non-private sidebars\n\nThe experiment API reports the documents of all processes, including the\nones of private windows, independent of whether the extension is allowed\nto run in private windows. As result the titles, URLs, and favicons of\nprivate pages were shown in the sidebar of non-private windows.\n\nLike about:processes only show the documents and tabs of either private\nor non-private windows:\n\n- Mark each document and the weights of each tab whether they belong to\n  a private window. For documents which are not part of a tab, e.g. in\n  the back-forward cache, use the process, as private web content runs\n  in separate processes.\n- Let each sidebar report whether it is shown in a private window, and\n  only send it the documents and tab estimates of the same kind. Until\n  the sidebar reported it, treat it as private.\n- Add tests for non-private and private sidebars, with and without the\n  extension being allowed in private windows.",
          "timestamp": "2026-11-30T10:26:33Z",
          "url": "https://github.com/whimboo/perfchaser/commit/5480f35c0eac6a1b357e9b892456f49999482e43"
        },
        "date": 1796142196977,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 787.46,
            "unit": "ms/min",
            "extra": "runs: 735.36, 787.46, 852.08\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 639.61,
            "unit": "ms/min",
            "extra": "runs: 601.80, 639.61, 694.16\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1719.63,
            "unit": "ms/min",
            "extra": "runs: 1905.46, 1363.40, 1719.63\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 77.73,
            "unit": "MB",
            "extra": "runs: 82.91, 70.71, 77.73\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 16958,
            "unit": "/min",
            "extra": "runs: 15950.00, 17988.00, 16958.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1262,
            "unit": "/min",
            "extra": "runs: 1262.00, 1262.00, 1258.00\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 139.83,
            "unit": "ms/min",
            "extra": "runs: 139.83, 137.07, 140.58\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 112.22,
            "unit": "ms/min",
            "extra": "runs: 112.22, 111.29, 113.46\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 628.71,
            "unit": "ms/min",
            "extra": "runs: 636.49, 628.71, 608.07\nFirefox 163.0a1 (build 20261201090953); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "496f2bc15b1d4578836f62a4d1f56241bc602e1a",
          "message": "Get the processes of a tab from its documents instead of the tab weights\n\nThe tab weights are meant to split the memory usage and CPU load of\nprocesses between tabs. Finding the processes to profile for a tab only\nneeds the documents of the tab, including its frames, which already have\nthe id of their tab. So the tab weights are only used for the estimates\nagain.\n\nThe processes of all tabs get collected once per update, instead of\nsearching them for each row of the pages table.",
          "timestamp": "2026-12-01T16:17:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/496f2bc15b1d4578836f62a4d1f56241bc602e1a"
        },
        "date": 1796193433185,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 853.78,
            "unit": "ms/min",
            "extra": "runs: 747.78, 895.07, 853.78\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 688.97,
            "unit": "ms/min",
            "extra": "runs: 623.94, 733.81, 688.97\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1591.09,
            "unit": "ms/min",
            "extra": "runs: 2024.68, 1591.09, 1488.78\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.48,
            "unit": "MB",
            "extra": "runs: 75.56, 70.60, 71.48\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 17108,
            "unit": "/min",
            "extra": "runs: 16122.00, 17354.00, 17108.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1258,
            "unit": "/min",
            "extra": "runs: 1258.00, 1264.00, 1258.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 147.87,
            "unit": "ms/min",
            "extra": "runs: 147.87, 158.61, 147.17\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 117.01,
            "unit": "ms/min",
            "extra": "runs: 112.19, 128.06, 117.01\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 687.06,
            "unit": "ms/min",
            "extra": "runs: 671.84, 712.23, 687.06\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "496f2bc15b1d4578836f62a4d1f56241bc602e1a",
          "message": "Get the processes of a tab from its documents instead of the tab weights\n\nThe tab weights are meant to split the memory usage and CPU load of\nprocesses between tabs. Finding the processes to profile for a tab only\nneeds the documents of the tab, including its frames, which already have\nthe id of their tab. So the tab weights are only used for the estimates\nagain.\n\nThe processes of all tabs get collected once per update, instead of\nsearching them for each row of the pages table.",
          "timestamp": "2026-12-01T16:17:43Z",
          "url": "https://github.com/whimboo/perfchaser/commit/496f2bc15b1d4578836f62a4d1f56241bc602e1a"
        },
        "date": 1796193806537,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 846.2,
            "unit": "ms/min",
            "extra": "runs: 883.18, 812.85, 846.20\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 701.98,
            "unit": "ms/min",
            "extra": "runs: 729.64, 657.12, 701.98\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1834.63,
            "unit": "ms/min",
            "extra": "runs: 2203.25, 1464.29, 1834.63\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 75.35,
            "unit": "MB",
            "extra": "runs: 75.84, 70.84, 75.35\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 16740,
            "unit": "/min",
            "extra": "runs: 15858.00, 17308.00, 16740.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1260,
            "unit": "/min",
            "extra": "runs: 1260.00, 1264.00, 1240.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 143.98,
            "unit": "ms/min",
            "extra": "runs: 143.75, 143.98, 145.96\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 116.02,
            "unit": "ms/min",
            "extra": "runs: 115.67, 116.02, 117.31\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 651.53,
            "unit": "ms/min",
            "extra": "runs: 648.82, 670.82, 651.53\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "b5021ae6d4ed4f7e5e5c14ba21dced9f12668d85",
          "message": "Reuse the rows of the same item when updating the sidebar tables\n\nThe rows of the process, pages, and threads tables were reused by their\nposition. As the tables are sorted, e.g. by CPU load, the order changes\nwith most updates, and each row got all its values of another item, which\ncaused most of the DOM changes of the sidebar.\n\n- Reuse the row of the same item instead, identified by the process id,\n  the window id of a document, or the thread id, and only move the rows\n  which are out of order. The new placeRows() helper keeps the longest\n  sequence of rows which are already in the right order in place.\n- Only update the state and key of the profile buttons, and the hidden\n  state of buttons, when they changed, as writing the same value still\n  changes the DOM.\n\nWith 20 tabs and an update interval of 1 second, the sidebar now causes\nabout a quarter of the DOM changes.",
          "timestamp": "2026-12-02T06:31:52Z",
          "url": "https://github.com/whimboo/perfchaser/commit/b5021ae6d4ed4f7e5e5c14ba21dced9f12668d85"
        },
        "date": 1796194627414,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1123.94,
            "unit": "ms/min",
            "extra": "runs: 960.19, 1123.94, 1185.66\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 869.49,
            "unit": "ms/min",
            "extra": "runs: 715.97, 869.49, 907.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2035.33,
            "unit": "ms/min",
            "extra": "runs: 2486.07, 2035.33, 1888.20\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 77.03,
            "unit": "MB",
            "extra": "runs: 77.03, 88.72, 75.64\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4184,
            "unit": "/min",
            "extra": "runs: 4102.00, 4184.00, 4238.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1296,
            "unit": "/min",
            "extra": "runs: 1280.00, 1296.00, 1300.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 169.81,
            "unit": "ms/min",
            "extra": "runs: 172.43, 169.81, 167.27\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 132.29,
            "unit": "ms/min",
            "extra": "runs: 129.04, 133.17, 132.29\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 744.34,
            "unit": "ms/min",
            "extra": "runs: 650.66, 761.74, 744.34\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "db2e7ab8e5c1ce457bfe4ebbddfb27a8585dad4e",
          "message": "Link to the stored performance results in the pull request comment",
          "timestamp": "2026-12-02T06:44:16Z",
          "url": "https://github.com/whimboo/perfchaser/commit/db2e7ab8e5c1ce457bfe4ebbddfb27a8585dad4e"
        },
        "date": 1796195591010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1131.37,
            "unit": "ms/min",
            "extra": "runs: 1045.85, 1131.37, 1190.79\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 847.19,
            "unit": "ms/min",
            "extra": "runs: 786.84, 847.19, 906.68\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1816.63,
            "unit": "ms/min",
            "extra": "runs: 2221.74, 1816.63, 1781.84\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 75.35,
            "unit": "MB",
            "extra": "runs: 76.08, 75.24, 75.35\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4310,
            "unit": "/min",
            "extra": "runs: 4356.00, 4310.00, 4028.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1298,
            "unit": "/min",
            "extra": "runs: 1290.00, 1298.00, 1326.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 167.55,
            "unit": "ms/min",
            "extra": "runs: 167.55, 180.34, 165.20\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 131.77,
            "unit": "ms/min",
            "extra": "runs: 125.43, 143.44, 131.77\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 712.25,
            "unit": "ms/min",
            "extra": "runs: 639.37, 756.81, 712.25\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "27b77290c6e4e52a493f187f6a3160fbf54c7390",
          "message": "Take the screenshots in a headless Firefox\n\nThe screen of the macOS runners is too small for a page of the size of the\nscreenshots, so that all of them failed. Headless Firefox isn't limited by\nthe size of the screen, and doesn't need a display on Linux.",
          "timestamp": "2026-12-02T08:03:36Z",
          "url": "https://github.com/whimboo/perfchaser/commit/27b77290c6e4e52a493f187f6a3160fbf54c7390"
        },
        "date": 1796209954776,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 911.73,
            "unit": "ms/min",
            "extra": "runs: 843.23, 911.73, 913.24\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 691.7,
            "unit": "ms/min",
            "extra": "runs: 652.35, 691.70, 691.98\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1638.09,
            "unit": "ms/min",
            "extra": "runs: 1793.14, 1606.19, 1638.09\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 76.31,
            "unit": "MB",
            "extra": "runs: 76.31, 75.46, 76.36\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4122,
            "unit": "/min",
            "extra": "runs: 3934.00, 4242.00, 4122.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1260,
            "unit": "/min",
            "extra": "runs: 1262.00, 1260.00, 1260.00\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 139.51,
            "unit": "ms/min",
            "extra": "runs: 140.01, 138.13, 139.51\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 111.75,
            "unit": "ms/min",
            "extra": "runs: 105.83, 111.75, 111.94\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 605.68,
            "unit": "ms/min",
            "extra": "runs: 625.90, 591.23, 605.68\nFirefox 163.0a1 (build 20261201213352); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f6583a19917c0a376d201c3486276d103c503cd0",
          "message": "Bump cross-spawn from 7.0.6 to 7.1.2\n\nBumps [cross-spawn](https://github.com/moxystudio/node-cross-spawn) from 7.0.6 to 7.1.2.\n- [Release notes](https://github.com/moxystudio/node-cross-spawn/releases)\n- [Changelog](https://github.com/moxystudio/node-cross-spawn/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/moxystudio/node-cross-spawn/compare/v7.0.6...v7.1.2)\n\n---\nupdated-dependencies:\n- dependency-name: cross-spawn\n  dependency-version: 7.1.2\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-02T13:05:41Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f6583a19917c0a376d201c3486276d103c503cd0"
        },
        "date": 1796217946616,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1150.44,
            "unit": "ms/min",
            "extra": "runs: 1179.67, 1103.99, 1150.44\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 873.35,
            "unit": "ms/min",
            "extra": "runs: 884.33, 831.49, 873.35\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2053.45,
            "unit": "ms/min",
            "extra": "runs: 2386.91, 1933.60, 2053.45\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 75.47,
            "unit": "MB",
            "extra": "runs: 75.04, 75.47, 75.82\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4380,
            "unit": "/min",
            "extra": "runs: 4402.00, 4088.00, 4380.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1282,
            "unit": "/min",
            "extra": "runs: 1274.00, 1290.00, 1282.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 157.89,
            "unit": "ms/min",
            "extra": "runs: 157.89, 163.46, 153.93\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 126.32,
            "unit": "ms/min",
            "extra": "runs: 126.32, 129.01, 121.76\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 672.06,
            "unit": "ms/min",
            "extra": "runs: 672.06, 709.82, 668.47\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "c364ad9a48410b8c8311a120b7c8a049083734ea",
          "message": "Measure the memory of the extension pages in the performance tests\n\nThe memory of the extension process is shared with other extensions, so a\nchange of the memory of PerfChaser itself is hard to notice. Sum up the\n\"explicit\" memory reports of about:memory which belong to the pages of the\nextension, i.e. include its moz-extension: URL, with the sidebar open and\nclosed.\n\nAs the pages only use a few MB, differences of 1 MB are already reported,\ninstead of 5 MB as for the memory of the extension process.",
          "timestamp": "2026-12-02T15:54:22Z",
          "url": "https://github.com/whimboo/perfchaser/commit/c364ad9a48410b8c8311a120b7c8a049083734ea"
        },
        "date": 1796229877219,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1027.51,
            "unit": "ms/min",
            "extra": "runs: 795.56, 1119.06, 1027.51\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 819.48,
            "unit": "ms/min",
            "extra": "runs: 618.40, 885.63, 819.48\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1810.49,
            "unit": "ms/min",
            "extra": "runs: 1810.49, 1870.52, 1558.35\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 75.43,
            "unit": "MB",
            "extra": "runs: 83.77, 75.43, 75.37\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 7.84,
            "unit": "MB",
            "extra": "runs: 8.27, 7.84, 7.79\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4080,
            "unit": "/min",
            "extra": "runs: 4080.00, 4310.00, 3806.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1264,
            "unit": "/min",
            "extra": "runs: 1262.00, 1270.00, 1264.00\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 147.48,
            "unit": "ms/min",
            "extra": "runs: 155.34, 147.48, 146.49\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 119.87,
            "unit": "ms/min",
            "extra": "runs: 120.75, 119.87, 119.87\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 679.04,
            "unit": "ms/min",
            "extra": "runs: 679.04, 782.18, 658.38\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 5.25,
            "unit": "MB",
            "extra": "runs: 5.25, 5.49, 5.15\nFirefox 163.0a1 (build 20261202095609); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "4de6e51fa8f3d7c2c5cadbc4edbd93296522c939",
          "message": "Forget the cached icons of tabs which are gone in the sidebar\n\nThe sidebar caches the favicon of each tab, so that it is only requested\nwhen it changed. The icons of closed tabs were never removed, so that the\ncache grew for the lifetime of the sidebar.",
          "timestamp": "2026-12-02T16:28:36Z",
          "url": "https://github.com/whimboo/perfchaser/commit/4de6e51fa8f3d7c2c5cadbc4edbd93296522c939"
        },
        "date": 1796286060615,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 711.19,
            "unit": "ms/min",
            "extra": "runs: 711.19, 750.55, 677.35\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 548.65,
            "unit": "ms/min",
            "extra": "runs: 548.65, 576.26, 517.27\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1270.57,
            "unit": "ms/min",
            "extra": "runs: 1459.45, 1270.57, 1254.23\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.29,
            "unit": "MB",
            "extra": "runs: 72.23, 71.29, 70.95\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.19,
            "unit": "MB",
            "extra": "runs: 5.36, 5.19, 5.17\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4230,
            "unit": "/min",
            "extra": "runs: 4138.00, 4408.00, 4230.00\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1256,
            "unit": "/min",
            "extra": "runs: 1262.00, 1254.00, 1256.00\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 104.23,
            "unit": "ms/min",
            "extra": "runs: 104.23, 100.98, 109.33\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 86.29,
            "unit": "ms/min",
            "extra": "runs: 86.29, 82.21, 88.72\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 485.11,
            "unit": "ms/min",
            "extra": "runs: 511.71, 485.11, 481.61\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.15,
            "unit": "MB",
            "extra": "runs: 1.21, 1.15, 1.14\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "0dff19b03c6a409e05bd1a43179f5be1d4fc8071",
          "message": "Count the IPC messages with the sidebar closed, and don't warn for its CPU time on macOS\n\nOn macOS the CPU time of the extension and the parent process varies up to\n2x between runs with the sidebar closed, while the number of updates stays\nthe same. Each update only causes a short activity, which macOS seems to run\non slower cores, or at a lower clock speed. Even two identical revisions\nregularly got warnings for it.\n\nCount the IPC messages of the extension main thread with the sidebar closed\nas well, which shows changes of the work of the background page independent\nof how fast the CPU runs it. Like with the sidebar open, a regression fails\nthe check, and a drop to zero means that the background page didn't update.\n\nHigher CPU times with the sidebar closed are still shown on macOS, but don't\nwarn anymore.",
          "timestamp": "2026-12-03T08:47:57Z",
          "url": "https://github.com/whimboo/perfchaser/commit/0dff19b03c6a409e05bd1a43179f5be1d4fc8071"
        },
        "date": 1796292633902,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1064,
            "unit": "ms/min",
            "extra": "runs: 1055.92, 1064.00, 1071.13\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 797.29,
            "unit": "ms/min",
            "extra": "runs: 793.90, 797.29, 803.52\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1738.44,
            "unit": "ms/min",
            "extra": "runs: 2323.69, 1738.44, 1686.94\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.23,
            "unit": "MB",
            "extra": "runs: 70.18, 71.23, 74.19\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.39,
            "unit": "MB",
            "extra": "runs: 5.39, 5.34, 9.09\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4224,
            "unit": "/min",
            "extra": "runs: 4264.00, 4184.00, 4224.00\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1284,
            "unit": "/min",
            "extra": "runs: 1258.00, 1292.00, 1284.00\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 149.54,
            "unit": "ms/min",
            "extra": "runs: 149.13, 149.54, 161.07\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 117.61,
            "unit": "ms/min",
            "extra": "runs: 117.61, 116.99, 124.61\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 677.26,
            "unit": "ms/min",
            "extra": "runs: 657.11, 677.26, 714.73\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 374.00\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.21,
            "unit": "MB",
            "extra": "runs: 1.21, 1.15, 1.99\nFirefox 163.0a1 (build 20261202215139); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "72b28891a1e5b8f787c554b5528121b53d4a5e57",
          "message": "Report the memory of the extension process with the sidebar closed\n\nThe memory of the extension process was already measured with the sidebar\nclosed, but only reported with the sidebar open.",
          "timestamp": "2026-12-03T12:15:48Z",
          "url": "https://github.com/whimboo/perfchaser/commit/72b28891a1e5b8f787c554b5528121b53d4a5e57"
        },
        "date": 1796303951291,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1202.37,
            "unit": "ms/min",
            "extra": "runs: 1202.37, 1201.49, 1259.09\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 910.81,
            "unit": "ms/min",
            "extra": "runs: 901.34, 910.81, 945.70\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.22,
            "unit": "MB",
            "extra": "runs: 70.91, 71.22, 72.23\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.33,
            "unit": "MB",
            "extra": "runs: 5.43, 5.30, 5.33\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4366,
            "unit": "/min",
            "extra": "runs: 4366.00, 4396.00, 3904.00\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1268,
            "unit": "/min",
            "extra": "runs: 1266.00, 1270.00, 1268.00\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2131.09,
            "unit": "ms/min",
            "extra": "runs: 2701.55, 2131.09, 2066.84\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 174.45,
            "unit": "ms/min",
            "extra": "runs: 174.45, 172.11, 176.27\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 138.47,
            "unit": "ms/min",
            "extra": "runs: 138.47, 136.81, 140.22\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 64.56,
            "unit": "MB",
            "extra": "runs: 67.77, 64.03, 64.56\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.2,
            "unit": "MB",
            "extra": "runs: 1.21, 1.15, 1.20\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 374.00\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 798.05,
            "unit": "ms/min",
            "extra": "runs: 792.55, 798.97, 798.05\nFirefox 163.0a1 (build 20261203093301); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261123.321.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "72b28891a1e5b8f787c554b5528121b53d4a5e57",
          "message": "Report the memory of the extension process with the sidebar closed\n\nThe memory of the extension process was already measured with the sidebar\nclosed, but only reported with the sidebar open.",
          "timestamp": "2026-12-03T12:15:48Z",
          "url": "https://github.com/whimboo/perfchaser/commit/72b28891a1e5b8f787c554b5528121b53d4a5e57"
        },
        "date": 1796654650618,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1100.96,
            "unit": "ms/min",
            "extra": "runs: 1158.54, 1098.32, 1100.96\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 842.09,
            "unit": "ms/min",
            "extra": "runs: 896.21, 842.09, 841.31\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.96,
            "unit": "MB",
            "extra": "runs: 74.14, 71.96, 70.88\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.33,
            "unit": "MB",
            "extra": "runs: 9.16, 5.33, 5.26\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4366,
            "unit": "/min",
            "extra": "runs: 4542.00, 4290.00, 4366.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1256,
            "unit": "/min",
            "extra": "runs: 1256.00, 1260.00, 1256.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1757.5,
            "unit": "ms/min",
            "extra": "runs: 2415.98, 1757.50, 1662.18\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 160.68,
            "unit": "ms/min",
            "extra": "runs: 166.47, 159.29, 160.68\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 126.93,
            "unit": "ms/min",
            "extra": "runs: 130.25, 126.25, 126.93\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 63.76,
            "unit": "MB",
            "extra": "runs: 63.38, 63.81, 63.76\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.21,
            "unit": "MB",
            "extra": "runs: 1.99, 1.21, 1.21\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 372.00, 374.00\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 719.98,
            "unit": "ms/min",
            "extra": "runs: 752.13, 682.47, 719.98\nFirefox 164.0a1 (build 20261207095226); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261129.326.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "94416714f6608f92ea8d8fa21d6ad99bdb167028",
          "message": "Keep the CPU load readable in selected rows",
          "timestamp": "2026-12-08T09:04:23Z",
          "url": "https://github.com/whimboo/perfchaser/commit/94416714f6608f92ea8d8fa21d6ad99bdb167028"
        },
        "date": 1796725062699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1233.57,
            "unit": "ms/min",
            "extra": "runs: 1129.64, 1233.57, 1254.63\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 931.75,
            "unit": "ms/min",
            "extra": "runs: 850.77, 931.75, 943.36\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71,
            "unit": "MB",
            "extra": "runs: 70.95, 71.00, 71.11\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.3,
            "unit": "MB",
            "extra": "runs: 5.34, 5.30, 5.25\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4434,
            "unit": "/min",
            "extra": "runs: 4434.00, 4296.00, 4514.00\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1252,
            "unit": "/min",
            "extra": "runs: 1248.00, 1256.00, 1252.00\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1929.36,
            "unit": "ms/min",
            "extra": "runs: 2699.97, 1842.70, 1929.36\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 171.45,
            "unit": "ms/min",
            "extra": "runs: 171.45, 172.25, 169.01\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 133.77,
            "unit": "ms/min",
            "extra": "runs: 133.77, 133.95, 131.54\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 63.66,
            "unit": "MB",
            "extra": "runs: 62.50, 63.66, 63.86\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.2,
            "unit": "MB",
            "extra": "runs: 1.20, 1.15, 1.21\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 368.00\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 752.56,
            "unit": "ms/min",
            "extra": "runs: 729.36, 770.45, 752.56\nFirefox 164.0a1 (build 20261207214853); INTEL(R) XEON(R) PLATINUM 8573C (4 cores); runner image win25-vs2026 20261129.326.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "366faccade77d64bdde1016890feb362f79f2555",
          "message": "Keep the requested height of the details pane when resizing\n\nThe resize handler used the already clamped height as the new target, so\na small or hidden sidebar permanently shrank the pane to its minimum.\nKeep the height requested by the user separately, clamp it only for\ndisplay, and ignore updates while the sidebar has no layout.",
          "timestamp": "2026-12-10T11:22:24Z",
          "url": "https://github.com/whimboo/perfchaser/commit/366faccade77d64bdde1016890feb362f79f2555"
        },
        "date": 1796909013854,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1036.13,
            "unit": "ms/min",
            "extra": "runs: 917.20, 1045.60, 1036.13\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 780.84,
            "unit": "ms/min",
            "extra": "runs: 676.19, 785.36, 780.84\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.46,
            "unit": "MB",
            "extra": "runs: 71.89, 71.39, 71.46\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.28,
            "unit": "MB",
            "extra": "runs: 5.68, 5.24, 5.28\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4078,
            "unit": "/min",
            "extra": "runs: 3956.00, 4242.00, 4078.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1262,
            "unit": "/min",
            "extra": "runs: 1258.00, 1262.00, 1280.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1762.76,
            "unit": "ms/min",
            "extra": "runs: 2268.14, 1762.76, 1624.49\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 138.16,
            "unit": "ms/min",
            "extra": "runs: 139.95, 138.16, 137.77\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 108.71,
            "unit": "ms/min",
            "extra": "runs: 109.62, 108.24, 108.71\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 62.98,
            "unit": "MB",
            "extra": "runs: 62.98, 62.27, 63.68\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.22,
            "unit": "MB",
            "extra": "runs: 1.24, 1.22, 1.21\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 374.00\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 633.12,
            "unit": "ms/min",
            "extra": "runs: 640.17, 633.12, 632.70\nFirefox 164.0a1 (build 20261210101207); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239075655,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1085.6,
            "unit": "ms/min",
            "extra": "runs: 1067.87, 1085.60, 1088.40\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 800.02,
            "unit": "ms/min",
            "extra": "runs: 792.45, 800.02, 812.75\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.19,
            "unit": "MB",
            "extra": "runs: 71.19, 70.97, 71.80\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.3,
            "unit": "MB",
            "extra": "runs: 5.30, 5.30, 6.07\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4460,
            "unit": "/min",
            "extra": "runs: 4212.00, 4460.00, 4482.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1282,
            "unit": "/min",
            "extra": "runs: 1218.00, 1296.00, 1282.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2319.94,
            "unit": "ms/min",
            "extra": "runs: 2963.06, 1653.57, 2319.94\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 161.16,
            "unit": "ms/min",
            "extra": "runs: 168.08, 149.28, 161.16\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 127.54,
            "unit": "ms/min",
            "extra": "runs: 131.84, 117.21, 127.54\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 63.08,
            "unit": "MB",
            "extra": "runs: 62.27, 63.14, 63.08\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.21,
            "unit": "MB",
            "extra": "runs: 1.21, 1.21, 1.41\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 368.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 728.62,
            "unit": "ms/min",
            "extra": "runs: 796.82, 693.62, 728.62\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239094120,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 890.56,
            "unit": "ms/min",
            "extra": "runs: 906.79, 890.56, 762.04\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 702.38,
            "unit": "ms/min",
            "extra": "runs: 709.85, 702.38, 588.84\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.38,
            "unit": "MB",
            "extra": "runs: 70.61, 71.38, 71.68\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.22,
            "unit": "MB",
            "extra": "runs: 6.03, 5.20, 5.22\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4028,
            "unit": "/min",
            "extra": "runs: 4028.00, 4268.00, 4012.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1252,
            "unit": "/min",
            "extra": "runs: 1252.00, 1238.00, 1258.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1483.42,
            "unit": "ms/min",
            "extra": "runs: 2190.32, 1483.42, 1255.52\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 126.25,
            "unit": "ms/min",
            "extra": "runs: 136.86, 126.25, 113.43\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 102.39,
            "unit": "ms/min",
            "extra": "runs: 111.80, 102.39, 93.46\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 62.81,
            "unit": "MB",
            "extra": "runs: 62.83, 62.81, 62.64\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.21,
            "unit": "MB",
            "extra": "runs: 1.42, 1.21, 1.20\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 368,
            "unit": "/min",
            "extra": "runs: 368.00, 356.00, 368.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 623.47,
            "unit": "ms/min",
            "extra": "runs: 650.76, 623.47, 534.21\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797239201534,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 742.02,
            "unit": "ms/min",
            "extra": "runs: 733.97, 742.02, 744.69\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 566.96,
            "unit": "ms/min",
            "extra": "runs: 564.59, 566.96, 575.36\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 70.67,
            "unit": "MB",
            "extra": "runs: 71.76, 70.67, 70.04\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.18,
            "unit": "MB",
            "extra": "runs: 5.43, 5.13, 5.18\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4054,
            "unit": "/min",
            "extra": "runs: 4054.00, 3918.00, 4138.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1252,
            "unit": "/min",
            "extra": "runs: 1262.00, 1250.00, 1252.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1506.84,
            "unit": "ms/min",
            "extra": "runs: 1817.12, 1384.54, 1506.84\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 109.39,
            "unit": "ms/min",
            "extra": "runs: 105.72, 109.39, 114.41\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 90.41,
            "unit": "ms/min",
            "extra": "runs: 86.53, 90.41, 93.51\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 64.15,
            "unit": "MB",
            "extra": "runs: 68.51, 64.15, 63.66\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.21,
            "unit": "MB",
            "extra": "runs: 1.22, 1.21, 1.21\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 368,
            "unit": "/min",
            "extra": "runs: 368.00, 368.00, 368.00\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 536.87,
            "unit": "ms/min",
            "extra": "runs: 521.51, 536.87, 569.55\nFirefox 164.0a1 (build 20261213214448); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "f5fbd5b725f4edccc572f7ce1161765b1616c937",
          "message": "Bump diff from 8.0.3 to 9.0.0\n\nBumps [diff](https://github.com/kpdecker/jsdiff) from 8.0.3 to 9.0.0.\n- [Changelog](https://github.com/kpdecker/jsdiff/blob/master/release-notes.md)\n- [Commits](https://github.com/kpdecker/jsdiff/compare/v8.0.3...v9.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: diff\n  dependency-version: 9.0.0\n  dependency-type: direct:development\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T09:02:56Z",
          "url": "https://github.com/whimboo/perfchaser/commit/f5fbd5b725f4edccc572f7ce1161765b1616c937"
        },
        "date": 1797280162327,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 904.61,
            "unit": "ms/min",
            "extra": "runs: 749.88, 960.12, 904.61\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 710.66,
            "unit": "ms/min",
            "extra": "runs: 574.71, 766.48, 710.66\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 72.11,
            "unit": "MB",
            "extra": "runs: 74.79, 71.60, 72.11\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.21,
            "unit": "MB",
            "extra": "runs: 9.08, 5.15, 5.21\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4390,
            "unit": "/min",
            "extra": "runs: 4020.00, 4406.00, 4390.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1254,
            "unit": "/min",
            "extra": "runs: 1258.00, 1254.00, 1250.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1598.23,
            "unit": "ms/min",
            "extra": "runs: 1654.91, 1379.34, 1598.23\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 130.5,
            "unit": "ms/min",
            "extra": "runs: 130.50, 131.29, 129.01\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 104.98,
            "unit": "ms/min",
            "extra": "runs: 104.98, 107.45, 103.49\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 62.87,
            "unit": "MB",
            "extra": "runs: 63.55, 62.87, 62.79\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.21,
            "unit": "MB",
            "extra": "runs: 2.01, 1.15, 1.21\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 370,
            "unit": "/min",
            "extra": "runs: 374.00, 368.00, 370.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 606.82,
            "unit": "ms/min",
            "extra": "runs: 606.82, 620.88, 596.35\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1797283135175,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 1093.42,
            "unit": "ms/min",
            "extra": "runs: 1039.14, 1230.88, 1093.42\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 821.3,
            "unit": "ms/min",
            "extra": "runs: 772.64, 946.69, 821.30\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.47,
            "unit": "MB",
            "extra": "runs: 70.80, 73.80, 71.47\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.94,
            "unit": "MB",
            "extra": "runs: 6.04, 5.94, 5.14\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4412,
            "unit": "/min",
            "extra": "runs: 4272.00, 4468.00, 4412.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1278,
            "unit": "/min",
            "extra": "runs: 1278.00, 1284.00, 1272.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 2077.43,
            "unit": "ms/min",
            "extra": "runs: 2077.43, 2318.99, 1800.26\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 158.12,
            "unit": "ms/min",
            "extra": "runs: 158.12, 207.04, 157.16\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 123.15,
            "unit": "ms/min",
            "extra": "runs: 123.12, 145.08, 123.15\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 62.98,
            "unit": "MB",
            "extra": "runs: 62.98, 62.83, 63.95\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.24,
            "unit": "MB",
            "extra": "runs: 1.40, 1.24, 1.14\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 374.00\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 716.95,
            "unit": "ms/min",
            "extra": "runs: 591.94, 775.59, 716.95\nFirefox 164.0a1 (build 20261214095740); AMD EPYC 7763 64-Core Processor                 (4 cores); runner image win25-vs2026 20261207.335.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1797852979366,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 949.66,
            "unit": "ms/min",
            "extra": "runs: 949.66, 898.18, 975.11\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 741.6,
            "unit": "ms/min",
            "extra": "runs: 741.60, 693.28, 759.77\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 71.79,
            "unit": "MB",
            "extra": "runs: 71.19, 72.18, 71.79\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.39,
            "unit": "MB",
            "extra": "runs: 5.37, 5.48, 5.39\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4234,
            "unit": "/min",
            "extra": "runs: 4212.00, 4234.00, 4392.00\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1254,
            "unit": "/min",
            "extra": "runs: 1242.00, 1258.00, 1254.00\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1564.19,
            "unit": "ms/min",
            "extra": "runs: 2087.63, 1564.19, 1522.97\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 138.21,
            "unit": "ms/min",
            "extra": "runs: 141.92, 125.10, 138.21\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 111.33,
            "unit": "ms/min",
            "extra": "runs: 115.42, 101.15, 111.33\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 64.07,
            "unit": "MB",
            "extra": "runs: 64.07, 63.30, 64.25\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.15,
            "unit": "MB",
            "extra": "runs: 1.21, 1.15, 1.14\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 368,
            "unit": "/min",
            "extra": "runs: 368.00, 368.00, 368.00\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 642.26,
            "unit": "ms/min",
            "extra": "runs: 642.26, 597.51, 647.28\nFirefox 164.0a1 (build 20261220205213); AMD EPYC 9V45 96-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Henrik Skupin",
            "username": "whimboo",
            "email": "mail@hskupin.info"
          },
          "id": "e026caeae7b7523a966a12f29ddb8d451716c26f",
          "message": "Bump web-ext from 10.8.0 to 10.10.0\n\nBumps [web-ext](https://github.com/mozilla/web-ext) from 10.8.0 to 10.10.0.\n- [Release notes](https://github.com/mozilla/web-ext/releases)\n- [Commits](https://github.com/mozilla/web-ext/compare/10.8.0...10.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: web-ext\n  dependency-version: 10.10.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-14T20:27:08Z",
          "url": "https://github.com/whimboo/perfchaser/commit/e026caeae7b7523a966a12f29ddb8d451716c26f"
        },
        "date": 1798462913693,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Extension process CPU, sidebar open",
            "value": 817.21,
            "unit": "ms/min",
            "extra": "runs: 817.51, 817.21, 768.16\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension main thread CPU, sidebar open",
            "value": 599.11,
            "unit": "ms/min",
            "extra": "runs: 599.11, 599.42, 560.11\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension process memory, sidebar open",
            "value": 72.09,
            "unit": "MB",
            "extra": "runs: 72.09, 71.71, 72.80\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension pages memory, sidebar open",
            "value": 5.2,
            "unit": "MB",
            "extra": "runs: 5.21, 5.20, 4.95\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "DOM changes of the sidebar",
            "value": 4262,
            "unit": "/min",
            "extra": "runs: 4196.00, 4262.00, 4544.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar open",
            "value": 1256,
            "unit": "/min",
            "extra": "runs: 1256.00, 1256.00, 1234.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Parent process CPU, sidebar open",
            "value": 1679.47,
            "unit": "ms/min",
            "extra": "runs: 2146.16, 1679.47, 1657.03\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension process CPU, sidebar closed",
            "value": 142.26,
            "unit": "ms/min",
            "extra": "runs: 143.47, 142.26, 141.20\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension main thread CPU, sidebar closed",
            "value": 113.72,
            "unit": "ms/min",
            "extra": "runs: 114.49, 113.72, 112.49\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension process memory, sidebar closed",
            "value": 64.53,
            "unit": "MB",
            "extra": "runs: 64.53, 62.88, 64.71\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Extension pages memory, sidebar closed",
            "value": 1.14,
            "unit": "MB",
            "extra": "runs: 1.20, 1.14, 1.14\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "IPC messages of the extension main thread, sidebar closed",
            "value": 374,
            "unit": "/min",
            "extra": "runs: 374.00, 374.00, 368.00\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          },
          {
            "name": "Parent process CPU, sidebar closed",
            "value": 669.01,
            "unit": "ms/min",
            "extra": "runs: 675.57, 653.65, 669.01\nFirefox 164.0a1 (build 20261228092813); AMD EPYC 9V74 80-Core Processor                 (4 cores); runner image win25-vs2026 20261213.340.1"
          }
        ]
      }
    ]
  }
}