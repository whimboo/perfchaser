// Helpers to only update the DOM when a value actually changed. Writing the
// same text again still replaces the text node, which invalidates the layout,
// and the sidebar updates its views with each process update.

function setText(node, text) {
  text = String(text);
  if (node.nodeType == Node.TEXT_NODE) {
    if (node.data !== text) {
      node.data = text;
    }
  } else if (node.textContent !== text) {
    node.textContent = text;
  }
}

function setAttr(element, name, value) {
  value = String(value);
  if (element.getAttribute(name) !== value) {
    element.setAttribute(name, value);
  }
}

function setTitle(element, title) {
  if (element.title !== title) {
    element.title = title;
  }
}
