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

function setHidden(element, hidden) {
  hidden = !!hidden;
  if (element.hidden !== hidden) {
    element.hidden = hidden;
  }
}

function setTitle(element, title) {
  if (element.title !== title) {
    element.title = title;
  }
}

/**
 * Show the given rows in this order as the only children of the table body,
 * with as few DOM changes as possible. The rows which are already in the
 * right order relative to each other stay in place, and only the others get
 * moved, removed, or added.
 *
 * Reusing the row of the same item, instead of the row at the same position,
 * means that only changed values have to be updated when the sort order
 * changes, which otherwise causes changes to all values of the row.
 *
 * @param {HTMLTableSectionElement} tbody
 * @param {Array<HTMLTableRowElement>} rows
 */
function placeRows(tbody, rows) {
  const wanted = new Set(rows);
  for (const row of [...tbody.children]) {
    if (!wanted.has(row)) {
      row.remove();
    }
  }

  // Keep the longest sequence of rows which are already in the right order.
  const indexes = new Map([...tbody.children].map((row, index) => [row, index]));
  const keep = new Set();
  // tails[length - 1] is the position in rows of the smallest last index of
  // all increasing sequences of that length, and previous links them up.
  const tails = [];
  const previous = new Array(rows.length);
  rows.forEach((row, position) => {
    const index = indexes.get(row);
    if (index == null) {
      return;
    }
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (indexes.get(rows[tails[middle]]) < index) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    previous[position] = low > 0 ? tails[low - 1] : -1;
    tails[low] = position;
  });
  for (let position = tails.at(-1) ?? -1; position >= 0; position = previous[position]) {
    keep.add(rows[position]);
  }

  // Insert the other rows before their successor, from the end on.
  let next = null;
  for (let position = rows.length - 1; position >= 0; position--) {
    const row = rows[position];
    if (!keep.has(row)) {
      tbody.insertBefore(row, next);
    }
    next = row;
  }
}
