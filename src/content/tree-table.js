/**
 * A minimal tree view for the body of an HTML table.
 *
 * Nodes are rendered as table rows, whereby the first cell of each row
 * contains a toggle to expand or collapse the children of a node. Only the
 * rows of visible nodes are created, and the existing row of an item, as
 * identified by its row key, is reused when the tree gets updated to keep
 * the number of DOM operations low, e.g. when the sort order changes.
 *
 * The expanded state of nodes is remembered by their key. Clicking on the
 * toggle with the Alt key pressed expands or collapses all nodes.
 *
 * Requires dom-utils.js, which only updates the DOM when values changed.
 *
 * Usage:
 *
 *   const tree = new TreeTable(tbody, {
 *     columnCount: 2,
 *     getKey: item => item.id,
 *     getRowKey: item => item.id,
 *     isExpandedByDefault: item => false,
 *     formatChildCount: (count, item) => `${count} children`,
 *     showIcons: true,
 *     renderRow: (row, item, { level, childCount, expanded }) => {
 *       row.icon.src = item.iconUrl;
 *       row.label.textContent = item.name;
 *       row.cells[1].textContent = item.value;
 *     },
 *   });
 *
 *   tree.update([{ item, children: [{ item }] }]);
 */
class TreeTable {
  #expanded = new Map();
  #nodes = [];
  #options;
  // The rows of the last update by their row key.
  #rows = new Map();
  #tbody;

  /**
   * @param {HTMLTableSectionElement} tbody
   *     The table body to render the tree into.
   * @param {object} options
   * @param {number} options.columnCount
   *     Number of cells per row.
   * @param {Function} options.getKey
   *     Returns a stable key for an item to remember its expanded state.
   * @param {Function} options.getRowKey
   *     Returns a key which identifies the row of an item, so that it gets
   *     reused for the same item. Has to be unique for all items in the tree.
   * @param {Function} options.renderRow
   *     Fills the cells of a row for an item. The text of the first cell has
   *     to be set via `row.label`.
   * @param {Function=} options.isExpandedByDefault
   *     Returns if an item is expanded as long as it hasn't been toggled.
   * @param {Function=} options.formatChildCount
   *     Returns the text to show after the label of items with children. It
   *     gets called with the number of children and the item.
   * @param {boolean=} options.showIcons
   *     Add an image before the label of each row, available as `row.icon`.
   */
  constructor(tbody, options) {
    this.#tbody = tbody;
    this.#options = {
      isExpandedByDefault: () => false,
      formatChildCount: null,
      showIcons: false,
      ...options,
    };

    tbody.closest("table").setAttribute("role", "treegrid");
    tbody.addEventListener("click", event => this.#handleClick(event));
  }

  /**
   * Render the given nodes.
   *
   * @param {Array<object>} nodes
   *     The top-level nodes. Each node has an `item` and optional `children`
   *     with further nodes.
   */
  update(nodes) {
    this.#nodes = nodes;
    this.#render();
  }

  isExpanded(node) {
    if (!node.children?.length) {
      return false;
    }

    const key = this.#options.getKey(node.item);
    return this.#expanded.has(key)
      ? this.#expanded.get(key)
      : this.#options.isExpandedByDefault(node.item);
  }

  setExpanded(node, expanded) {
    this.#expanded.set(this.#options.getKey(node.item), expanded);
    this.#render();
  }

  #handleClick(event) {
    const toggle = event.target.closest(".tree-toggle");
    const node = toggle?.closest("tr").treeNode;
    if (!node?.children?.length) {
      return;
    }
    event.stopPropagation();

    const expanded = !this.isExpanded(node);
    const nodes = event.altKey ? this.#nodes : [node];
    for (const current of nodes) {
      if (current.children?.length) {
        this.#expanded.set(this.#options.getKey(current.item), expanded);
      }
    }

    this.#render();
  }

  #createRow() {
    const row = document.createElement("tr");

    const firstCell = document.createElement("td");
    // Wrapper to lay out the toggle, label, and number of children in a row
    // without shrinking the toggle and the number of children.
    const content = document.createElement("div");
    content.className = "tree-cell";
    row.toggle = document.createElement("button");
    row.toggle.className = "tree-toggle";
    row.toggle.type = "button";
    row.label = document.createElement("span");
    row.label.className = "tree-label";
    row.childCount = document.createElement("span");
    row.childCount.className = "tree-child-count";
    content.appendChild(row.toggle);
    if (this.#options.showIcons) {
      row.icon = document.createElement("img");
      row.icon.className = "tree-icon";
      row.icon.alt = "";
      content.appendChild(row.icon);
    }
    // Keep the label and the number of children aligned at their baseline,
    // while the group is centered with the toggle and icon.
    const text = document.createElement("span");
    text.className = "tree-text";
    text.append(row.label, row.childCount);
    content.appendChild(text);
    firstCell.appendChild(content);
    row.appendChild(firstCell);

    for (let i = 1; i < this.#options.columnCount; i++) {
      row.appendChild(document.createElement("td"));
    }

    return row;
  }

  #render() {
    const rows = new Map();
    const orderedRows = [];

    const renderNode = (node, level) => {
      const key = this.#options.getRowKey(node.item);
      let row = this.#rows.get(key);
      if (!row || rows.has(key)) {
        // Keys should be unique, but don't fail if they are not.
        row = this.#createRow();
      }
      if (!rows.has(key)) {
        rows.set(key, row);
      }
      orderedRows.push(row);

      const childCount = node.children?.length ?? 0;
      const expanded = this.isExpanded(node);

      row.treeNode = node;
      setAttr(row, "aria-level", level);
      if (childCount) {
        setAttr(row, "aria-expanded", expanded);
        setAttr(row.toggle, "aria-label", expanded ? "Collapse" : "Expand");
      } else {
        row.removeAttribute("aria-expanded");
        row.toggle.removeAttribute("aria-label");
      }

      setText(
        row.childCount,
        childCount && this.#options.formatChildCount
          ? this.#options.formatChildCount(childCount, node.item)
          : ""
      );

      this.#options.renderRow(row, node.item, { level, childCount, expanded });

      if (expanded) {
        for (const child of node.children) {
          renderNode(child, level + 1);
        }
      }
    };

    for (const node of this.#nodes) {
      renderNode(node, 1);
    }

    placeRows(this.#tbody, orderedRows);
    this.#rows = rows;
  }
}
