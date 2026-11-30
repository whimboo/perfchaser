import assert from 'assert';
import http from 'http';
import FirefoxExtensionHelper from '../helpers/firefox-extension.js';

// Unique markers of the documents in the non-private and the private window,
// used in the titles and URLs of the pages and their cross-origin frames.
const NORMAL_TITLE = 'PERFCHASER_TEST_NORMAL_PAGE';
const PRIVATE_TITLE = 'PERFCHASER_TEST_PRIVATE_PAGE';

// Serves a page with a cross-origin frame for each marker. Pages of a real
// web server are needed, as e.g. data: documents are not always reported.
function startServer() {
  const server = http.createServer((request, response) => {
    const [, kind, marker] = request.url.split('/');
    response.setHeader('content-type', 'text/html');
    if (kind == 'frame') {
      response.end(`<title>${marker} frame</title>frame`);
    } else {
      const port = server.address().port;
      response.end(`<title>${marker}</title>
        <iframe src="http://127.0.0.1:${port}/frame/${marker}"></iframe>`);
    }
  });
  return new Promise(resolve => {
    server.listen(0, () => resolve(server));
  });
}

describe('PerfChaser Extension - Private Browsing', function() {
  this.timeout(90000);

  let helper;
  let driver;
  let server;
  let normalWindow;
  let privateWindow;

  // Allow or disallow the extension in private windows, which reloads it.
  // Returns the URL of the sidebar page, as it might change with the reload.
  async function setPrivateBrowsingAllowed(allowed) {
    // Reloading the extension closes tabs showing its pages, so navigate away.
    for (const handle of [normalWindow, privateWindow]) {
      await switchToWindow(handle);
      await driver.get('about:blank');
    }

    await driver.setContext('chrome');
    try {
      return await driver.executeAsyncScript(`
        const done = arguments[arguments.length - 1];
        (async () => {
          const { AddonManager } = ChromeUtils.importESModule(
            "resource://gre/modules/AddonManager.sys.mjs");
          const { ExtensionParent } = ChromeUtils.importESModule(
            "resource://gre/modules/ExtensionParent.sys.mjs");
          const { ExtensionPermissions } = ChromeUtils.importESModule(
            "resource://gre/modules/ExtensionPermissions.sys.mjs");
          const id = "perfchaser@hskupin.info";
          const permissions = {
            permissions: ["internal:privateBrowsingAllowed"],
            origins: [],
          };
          if (arguments[0]) {
            await ExtensionPermissions.add(id, permissions);
          } else {
            await ExtensionPermissions.remove(id, permissions);
          }
          await (await AddonManager.getAddonByID(id)).reload();
          const uuid = ExtensionParent.GlobalManager.getExtension(id).uuid;
          done("moz-extension://" + uuid + "/content/sidebar.html");
        })();
      `, allowed);
    } finally {
      await driver.setContext('content');
    }
  }

  // Switch to the selected tab of the given browser window.
  async function switchToWindow(handle) {
    await driver.setContext('chrome');
    await driver.switchTo().window(handle);
    await driver.setContext('content');
  }

  // Open the sidebar page in the selected tab of the given browser window,
  // and return the data it received, and the text it shows.
  async function getSidebarContent(windowHandle, sidebarUrl) {
    await switchToWindow(windowHandle);
    await driver.get(sidebarUrl);
    await driver.wait(
      () => driver.executeScript('return !!processes'),
      20000,
      'The sidebar should receive the process list'
    );
    // Expand all tabs to also show their frames.
    await driver.executeScript(`
      document.querySelectorAll("#tbody-pages tr[aria-expanded=false] .tree-toggle")
        .forEach(toggle => toggle.click());
    `);
    return driver.executeScript(`
      const titles = [...document.querySelectorAll("[title]")].map(e => e.title);
      return {
        data: JSON.stringify({ processes, tabWeights }),
        text: document.body.innerText + titles.join(" "),
      };
    `);
  }

  before(async function() {
    server = await startServer();
    const baseUrl = `http://localhost:${server.address().port}/page`;

    helper = new FirefoxExtensionHelper();
    driver = await helper.init();

    // A page in a background tab of the non-private window, and one in a
    // private window. The selected tab of each window is used for the
    // sidebar page.
    await driver.setContext('chrome');
    normalWindow = await driver.getWindowHandle();
    await driver.executeAsyncScript(`
      const done = arguments[arguments.length - 1];
      (async () => {
        const principal = Services.scriptSecurityManager.getSystemPrincipal();
        gBrowser.addTab("${baseUrl}/${NORMAL_TITLE}",
          { triggeringPrincipal: principal });

        const win = OpenBrowserWindow({ private: true });
        await new Promise(r => win.addEventListener("load", r, { once: true }));
        win.gBrowser.addTab("${baseUrl}/${PRIVATE_TITLE}",
          { triggeringPrincipal: principal });
        await new Promise(r => setTimeout(r, 3000));
        done();
      })();
    `);
    const handles = await driver.getAllWindowHandles();
    privateWindow = handles.find(handle => handle != normalWindow);
    await driver.setContext('content');
  });

  after(async function() {
    await helper.quit();
    server.close();
  });

  it('should not show private documents in a non-private sidebar', async function() {
    const sidebarUrl = await setPrivateBrowsingAllowed(true);
    const { data, text } = await getSidebarContent(normalWindow, sidebarUrl);

    assert.ok(data.includes(NORMAL_TITLE),
      'The non-private document should be part of the data');
    assert.ok(!data.includes(PRIVATE_TITLE),
      'The private document must not be part of the data');
    assert.ok(!text.includes(PRIVATE_TITLE),
      'The private document must not be shown');
  });

  it('should not show non-private documents in a private sidebar', async function() {
    const sidebarUrl = await setPrivateBrowsingAllowed(true);
    const { data, text } = await getSidebarContent(privateWindow, sidebarUrl);

    assert.ok(data.includes(PRIVATE_TITLE),
      'The private document should be part of the data');
    assert.ok(!data.includes(NORMAL_TITLE),
      'The non-private document must not be part of the data');
    assert.ok(!text.includes(NORMAL_TITLE),
      'The non-private document must not be shown');
  });

  it('should not show private documents when not allowed in private windows', async function() {
    const sidebarUrl = await setPrivateBrowsingAllowed(false);
    const { data, text } = await getSidebarContent(normalWindow, sidebarUrl);

    assert.ok(data.includes(NORMAL_TITLE),
      'The non-private document should be part of the data');
    assert.ok(!data.includes(PRIVATE_TITLE),
      'The private document must not be part of the data');
    assert.ok(!text.includes(PRIVATE_TITLE),
      'The private document must not be shown');
  });
});
