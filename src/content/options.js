// Options of PerfChaser, shown in the sidebar and on the about:addons page.

const updateIntervalInput = document.getElementById("update-interval-input");

updateIntervalInput.addEventListener("change", ev => {
  browser.runtime.sendMessage({
    name: "set-update-interval",
    interval: parseInt(ev.target.value),
  });
});

// Show the current settings, unless the user already started to change them.
browser.runtime.sendMessage({ name: "get-settings" }).then(settings => {
  if (document.activeElement != updateIntervalInput) {
    updateIntervalInput.value = settings.interval;
  }
});
