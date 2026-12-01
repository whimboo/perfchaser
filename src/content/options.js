// Options of PerfChaser, shown in the sidebar and on the about:addons page.

const updateIntervalInput = document.getElementById("update-interval-input");

// Show the current interval as placeholder as well, so that it is still
// visible when the field gets cleared.
function showInterval(interval, { updateValue = true } = {}) {
  updateIntervalInput.placeholder = interval;
  if (updateValue) {
    updateIntervalInput.value = interval;
  }
}

updateIntervalInput.addEventListener("change", () => {
  // The limits of the field only apply to its arrows and the form validation,
  // so values outside of them, or no value at all, can still be entered.
  const value = parseInt(updateIntervalInput.value);
  if (Number.isNaN(value)) {
    // Keep the current interval, which the placeholder shows.
    return;
  }

  const interval = Math.min(
    Math.max(value, Number(updateIntervalInput.min)),
    Number(updateIntervalInput.max)
  );
  showInterval(interval, { updateValue: interval != value });
  browser.runtime.sendMessage({ name: "set-update-interval", interval });
});

// Show the current settings, unless the user already started to change them.
browser.runtime.sendMessage({ name: "get-settings" }).then(settings => {
  showInterval(settings.interval, {
    updateValue: document.activeElement != updateIntervalInput,
  });
});
