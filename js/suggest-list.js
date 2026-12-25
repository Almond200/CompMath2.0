// The list of suggestions under a search box: opening and closing, the highlighted row, the arrow
// keys, Enter and Escape, the pointer, and what a screen reader is told. Every search box with such a
// list uses it: the main search, the search of the settings, the contest finder, Practice's past paper,
// topic and card pickers, and "Search this book...". A box keeps its own search, rows and choices.
//
//   const menu = SuggestList(input, list, { suggest, choose, ... });
//   menu.show(html)     put these rows in the list, open it and highlight the first; "" closes it
//   menu.close()
//   menu.keys(event)    the box's keydown
//   menu.pointer()      a click on a row chooses it, and the highlight follows the pointer
//
// Rows have role="option" and an id each; a message such as "No contest matches." has neither. The box has
// role="combobox", aria-expanded and aria-controls in its own markup.
(function (root) {
  "use strict";
  root.SuggestList = function (input, list, {
    suggest,              // (1 or -1) opens the closed list on an arrow key
    choose,               // (row, index) for Enter and a click
    escapeClosed,         // what Escape does when the list is closed already
    scroll = false,       // whether the arrow keys keep the highlighted row in view: true, or a test
    current = "is-cur"    // the class of the highlighted row
  } = {}) {
    let active = -1;
    const rows = () => [...list.querySelectorAll('[role="option"]')];
    function mark(index, inView) {
      const all = rows();
      active = index;
      all.forEach((row, i) => { row.classList.toggle(current, i === index); row.setAttribute("aria-selected", String(i === index)); });
      if (all[index]) input.setAttribute("aria-activedescendant", all[index].id); else input.removeAttribute("aria-activedescendant");
      if (inView) all[index]?.scrollIntoView({ block: "nearest" });
    }
    function open(index = active) {
      list.hidden = !list.children.length;
      input.setAttribute("aria-expanded", String(!list.hidden));
      const n = rows().length;
      mark(Math.min(Math.max(index, n ? 0 : -1), n - 1));
    }
    function show(html) { list.innerHTML = html; open(0); }
    function close() {
      list.hidden = true; active = -1;
      input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant");
    }
    function step(by) {
      const n = rows().length;
      if (n) mark((active + by + n) % n, typeof scroll === "function" ? scroll() : scroll);
    }
    function keys(e) {
      if (e.key === "Escape") { e.preventDefault(); if (list.hidden) escapeClosed?.(); close(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const by = e.key === "ArrowDown" ? 1 : -1;
        if (list.hidden) suggest(by); else step(by);
      } else if (e.key === "Enter" && !list.hidden) {
        const row = rows()[active];
        if (row) { e.preventDefault(); choose(row, active); }
      }
    }
    // Keep focus in the box while the list is pressed. Otherwise Safari, whose buttons take no focus, leaves
    // the box on the press, and the list closes before the click lands (owner, 2026-12-25).
    list.addEventListener("mousedown", e => e.preventDefault());
    // The pointer moves the highlight, so only one row is ever highlighted (owner, 2026-11-07).
    function follow(e) {
      const row = e.target.closest('[role="option"]'), i = row ? rows().indexOf(row) : -1;
      if (i >= 0 && i !== active) mark(i);
    }
    function pointer() {
      list.addEventListener("mousemove", follow);
      list.addEventListener("click", e => { const i = rows().indexOf(e.target.closest('[role="option"]')); if (i >= 0) choose(rows()[i], i); });
    }
    // Close when focus goes from `area` to anything outside `inside`.
    function closeOnLeave(area, inside) {
      area.addEventListener("focusout", e => { if (!e.relatedTarget?.closest?.(inside)) close(); });
    }
    return { show, open, close, step, keys, follow, pointer, closeOnLeave, row: () => rows()[active] || null };
  };
})(typeof window !== "undefined" ? window : globalThis);
