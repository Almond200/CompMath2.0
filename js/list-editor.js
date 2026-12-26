// Saved lists: the sections made for them, their pages, and the editor for custom sections.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppListEditor = function (app) {
  const {
    SECTIONS, uiIcon, state, $content, TAG_GROUPS, BY_ID, saveLists, getList, BUILTIN_LISTS, BUILTIN_BY_ID,
    listGlyph, searchFormulas, renderMath, cardHtml, kindOf, fitGeSide, escapeAttr, renderListSurface, render
  } = app;

  // ---------- auto-sections for saved lists ----------
  // A built-in list arrives pre-sectioned; a saved one is a flat array, so a 40-card collection
  // renders as one undifferentiated wall. Rather than invent headings, this matches against the
  // ones already written by hand, from three vocabularies in order of how well they read:
  //   1. the 160 section headings across the built-in lists -- task-oriented, and they carry a
  //      note, so a matched section explains itself
  //   2. the 23 curated TAG_GROUPS families ("triangle centers", "modular arithmetic")
  //   3. the library's own subsections, as the specific-but-plain fallback
  // Subject names are deliberately NOT a fallback. Grouping the leftovers under "Geometry" or
  // "Number Theory" told the reader nothing they could not see from the cards themselves.
  const GENERIC_TITLES = new Set(SECTIONS.map(x => x.title));
  const titleCase = str => str.replace(/\b[a-z]/g, c => c.toUpperCase()).replace(/\bAnd\b/g, "&");

  const SECTION_VOCAB = (() => {
    const out = [];
    // Each section stays its OWN candidate. Merging same-titled sections across tiers was the
    // first attempt and made matches worse: "Triangles: Sides, Areas & Radii" merged to ~40 ids
    // and out-scored the 5-card "Cevians & Ratios" for a list whose cevian cards it barely
    // described. Small, specific candidates are the point.
    BUILTIN_LISTS.forEach(l => (l.sections || []).forEach(sec => {
      if (sec.title && sec.ids.length >= 2) {
        out.push({ title: sec.title, note: sec.note || "", ids: new Set(sec.ids) });
      }
    }));
    Object.keys(TAG_GROUPS).forEach(label => {
      const ids = TAG_GROUPS[label].filter(id => BY_ID[id]);
      if (ids.length >= 2) out.push({ title: titleCase(label), note: "", ids: new Set(ids) });
    });
    SECTIONS.forEach(sec => (sec.subsections || []).forEach(sub => {
      if (GENERIC_TITLES.has(sub.title)) return;
      const ids = (sub.formulas || []).map(f => f.id);
      if (ids.length >= 2) out.push({ title: sub.title, note: "", ids: new Set(ids) });
    }));
    return out;
  })();

  // Greedy set cover. The score is |hit|^2 / |candidate| rather than plain |hit|: a 37-card
  // route section overlapping six of your cards would otherwise win on raw count while saying
  // almost nothing about them, so the denominator demands the heading actually be ABOUT the
  // cards it collects. Two passes -- a heading earning three of your cards is worth more than
  // one earning two, so every three-card match is taken before any two-card one is considered.
  function autoSections(ids) {
    const remaining = new Set(ids);
    const out = [], usedTitles = new Set();
    [3, 2].forEach(minHit => {
      for (;;) {
        if (remaining.size < minHit) return;
        let best = null;
        for (const cand of SECTION_VOCAB) {
          if (usedTitles.has(cand.title)) continue;    // the same heading twice reads as a bug
          let hit = 0;
          for (const id of remaining) if (cand.ids.has(id)) hit++;
          if (hit < minHit) continue;
          const score = (hit * hit) / cand.ids.size;
          if (!best || score > best.score) best = { cand, score };
        }
        if (!best) break;
        usedTitles.add(best.cand.title);
        const picked = ids.filter(id => remaining.has(id) && best.cand.ids.has(id));
        picked.forEach(id => remaining.delete(id));
        out.push({ title: best.cand.title, note: best.cand.note, ids: picked });
      }
    });
    const loose = ids.filter(id => remaining.has(id));
    if (loose.length) out.push({ title: out.length ? "Also in this list" : "", note: "", ids: loose });
    return out;
  }

  function listSectionsHtml(l) {
    return (l.sections || []).map((sec, j) => {
      const entries = sec.ids.map(id => BY_ID[id]).filter(Boolean);
      if (!entries.length) return "";
      const cards = `<div class="cards">${entries.map(e => cardHtml(e, true, null)).join("")}</div>`;
      if (!sec.title) return cards;
      return `
        <div class="list-section" id="ls-${l.id}-${j}">
          <h3 class="list-section-title">${sec.title}</h3>
          ${sec.ci != null
            ? (sec.rawNote ? `<p class="list-section-note">${listDescriptionHtml(sec.rawNote)}</p>` : "")
            : sec.looseOf ? `<p class="list-section-note">Cards not in any of your sections yet, new ones included. <button type="button" class="ge-inline" data-group-edit="${escapeAttr(sec.looseOf)}">Edit groups</button> to place them.</p>`
            : sec.note ? `<p class="list-section-note">${sec.note}</p>` : ""}
          ${cards}
        </div>`;
    }).join("");
  }

  function listDetailHtml(listId) {
    const userL = getList(listId);
    const l = userL || BUILTIN_BY_ID[listId];
    if (!l) { location.hash = "#/learn"; return ""; }
    const isBuiltin = !userL;
    const entries = l.ids.map(id => BY_ID[id]).filter(Boolean);
    app.shownIds = entries.map(e => e.formula.id);
    if (!isBuiltin && app.groupEdit && app.groupEdit.listId === l.id) return groupEditorHtml(l);
    const AUTO_MIN = 8;
    // Custom groups (owner, 2026-11-08): sections the reader makes by hand in the group editor.
    // They take precedence over the automatic grouping; Ungroup tucks them away in customOff,
    // so Custom group brings them back.
    const custom = !isBuiltin && Array.isArray(l.customSections) && l.customSections.some(sec => sec.ids.some(id => BY_ID[id] && l.ids.includes(id)));
    const canGroup = !isBuiltin && !custom && entries.length >= AUTO_MIN;
    const canCustom = !isBuiltin && entries.length >= 2;
    const grouped = canGroup && (l.builtin ? state.autoGroup : Array.isArray(l.groupedIds));
    let sections = l.sections, pending = [];
    if (custom) sections = customSectionView(l, app.shownIds);
    else if (grouped) {
      const snapshot = new Set(l.builtin ? app.shownIds : l.groupedIds);
      sections = autoSections(app.shownIds.filter(id => snapshot.has(id)));
      pending = app.shownIds.filter(id => !snapshot.has(id));
      if (pending.length) sections.push({ title: "New cards", ids: pending });
    }
    const groupAction = pending.length ? "Update sections" : grouped && !l.builtin ? "Hide sections" : "Auto sections";
    const headTools = isBuiltin ? "" : `
      <div class="list-head-tools">
        ${canGroup ? `<button class="list-tool${grouped && !pending.length ? " on" : ""}" data-list-group="${l.id}" ${pending.length ? 'data-regroup title="Put the new cards into sections"' : `aria-pressed="${grouped}" title="Sort the cards into sections automatically"`}>${groupAction}</button>` : ""}
        ${custom ? `<button class="list-tool on" data-group-edit="${l.id}" title="Change the sections you made">Edit sections</button>
          <button class="list-tool" data-group-off="${l.id}" title="Show the cards in one list; Make sections brings your sections back">Hide sections</button>`
          : canCustom ? `<button class="list-tool" data-group-edit="${l.id}" title="Make your own sections and drag cards into them">Make sections</button>` : ""}
        ${l.builtin ? "" : `<button class="list-tool" data-list-rename="${l.id}">Rename</button>`}
        <button class="list-tool" data-edit-description>${l.blurb ? "Change" : "Add"} description</button>
        <button class="list-tool" data-list-export="${l.id}" title="Save this list as a file">Export</button>
        ${l.builtin && entries.length ? `<button class="list-tool danger" data-list-clear="${l.id}">Clear</button>` : ""}
        ${l.builtin ? "" : `<button class="list-tool danger" data-list-delete="${l.id}">Delete list</button>`}
      </div>`;
    const tools = isBuiltin ? "" : `
      <div class="list-add" data-list-add="${l.id}">
        <input type="search" class="list-add-input" placeholder="Search cards to add&hellip;" autocomplete="off" aria-label="Search cards to add to this list">
        <div class="list-add-results" hidden></div>
      </div>
      ${entries.length ? `<p class="list-remove-note">${l.id === "starred" ? "To take a card off, press its star." : "To take a card off, press its + and untick this list."}</p>` : ""}`;
    const glyph = isBuiltin ? `<span class="list-ico">${uiIcon("diamond")}</span>` : `<span class="list-emoji">${listGlyph(l)}</span>`;
    return `
      <div class="detail">
        <div class="back-row"><a class="back-link" href="#/learn/lists" data-goto="pr-study">${uiIcon("arrow-left")} Learn</a></div>
        <div class="section-header topic-header">
          <div class="book-eyebrow">Learn &middot; Lists</div>
          <div class="list-detail-head">
            <h1${isBuiltin || l.builtin ? "" : ` data-list-title="${l.id}" title="Click to rename"`}>${escapeAttr(l.name)}</h1>
            ${headTools}
          </div>
          ${!isBuiltin
            ? `<button type="button" class="topic-blurb list-description" data-description-formatted data-description="${escapeAttr(l.id)}" title="Change description"${l.blurb ? "" : " hidden"}>${listDescriptionHtml(l.blurb || "")}</button>`
            : l.blurb ? `<p class="topic-blurb">${escapeAttr(l.blurb)}</p>` : ""}
        </div>
        ${tools}
        ${entries.length
          ? (isBuiltin || grouped || custom
              ? listSectionsHtml({ id: l.id, sections })
              : `<div class="cards">${entries.map(e => cardHtml(e, true, null)).join("")}</div>`)
          : `<div class="empty-state"><div class="big">${glyph}</div>This list is empty. ${l.id === "starred" ? "Press the star on any card to add it here." : "Search for cards above, or press the + on any card to add it here."}</div>`}
      </div>`;
  }

  // ---------- Custom groups: the group editor (owner, 2026-11-08) ----------
  // A list's own sections, made by hand: a sidebar of sections (add, rename, reorder, delete,
  // and the tools), beside the sections themselves with the cards as chips. Cards move by
  // dragging (mouse or pen) onto a section or a section's row in the sidebar, or by selecting
  // them (a click or a tap) and pressing a section under "Move to". Every change is saved at
  // once and can be undone; Done closes the editor.
  // Destructive actions focus Cancel. Import can also return the selected categories.
  function appConfirm({ title, text, ok = "OK", danger = false, signal, choices }) {
    return new Promise(resolve => {
      if (signal?.aborted) { resolve(false); return; }
      const d = document.createElement("dialog");
      d.className = "app-confirm";
      d.setAttribute("aria-labelledby", "app-confirm-t");
      d.innerHTML = `<form method="dialog">
          <h3 id="app-confirm-t">${escapeAttr(title)}</h3>
          ${text ? `<p>${escapeAttr(text)}</p>` : ""}
          <div class="app-confirm-actions">
            ${danger ? `<button type="submit" value="cancel" class="hp-btn hp-btn-soft app-confirm-cancel">Cancel</button>` : ""}
            <button type="submit" value="ok" class="hp-btn${danger ? " app-confirm-danger" : ""}">${escapeAttr(ok)}</button>
          </div><button type="submit" value="cancel" class="modal-close app-dialog-x" aria-label="Close">${uiIcon("close")}</button></form>`;
      // Import returns the selected groups. Other callers get a boolean.
      const selected = () => choices.filter((_, i) => inputs[i].checked).map(c => c.id);
      const inputs = [];
      if (choices) {
        const options = document.createElement("fieldset");
        options.className = "import-options";
        options.innerHTML = "<legend>Choose what to import</legend>";
        const submit = d.querySelector('[value="ok"]');
        for (const choice of choices) {
          const label = document.createElement("label"), input = document.createElement("input");
          input.type = "checkbox";
          input.checked = choice.checked;
          inputs.push(input);
          label.append(input, document.createTextNode(choice.label));
          if (choice.note) {
            const note = document.createElement("small");
            note.textContent = choice.note;
            label.append(note);
          }
          options.appendChild(label);
        }
        const update = () => { submit.disabled = !selected().length; };
        options.addEventListener("change", update);
        update();
        d.querySelector(".app-confirm-actions").before(options);
      }
      document.body.appendChild(d);
      const abort = () => { if (d.open) d.close("cancel"); };
      signal?.addEventListener("abort", abort, { once:true });
      d.addEventListener("close", () => {
        signal?.removeEventListener("abort", abort);
        const accepted = d.returnValue === "ok" && !signal?.aborted;
        resolve(accepted && (choices ? selected() : true));
        d.remove();
      }, { once: true });
      d.addEventListener("click", e => { if (e.target === d) d.close("cancel"); });
      d.showModal();
      // A red confirmation (Delete, Reset) keeps a Cancel button beside its action (owner,
      // 2026-12-15); it opens on Cancel, others on their X, so a stray Enter does nothing.
      (d.querySelector(".app-confirm-cancel") || d.querySelector('button[value="cancel"]')).focus();
    });
  }
  // The reorder grip: six dots.
  const GE_GRIP = `<svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">${[3, 8, 13].map(y => `<circle cx="2.5" cy="${y}" r="1.4"/><circle cx="7.5" cy="${y}" r="1.4"/>`).join("")}</svg>`;
  function customSectionView(l, shown) {
    const inList = new Set(shown), used = new Set();
    const out = (l.customSections || []).map((sec, i) => {
      const ids = sec.ids.filter(id => inList.has(id) && !used.has(id));
      ids.forEach(id => used.add(id));
      return { title: escapeAttr(sec.title || "Untitled section"), rawNote: sec.note || "", ci: i, ids };
    });
    const loose = shown.filter(id => !used.has(id));
    // Cards not placed yet, among them any added after the sections were made, wait here.
    if (loose.length) out.push({ title: "Not in a section", ids: loose, looseOf: l.id });
    return out;
  }
  function geList() { return app.groupEdit && getList(app.groupEdit.listId); }
  function geIds(l) { return l.ids.filter(id => BY_ID[id]); }
  function geLoose(l) {
    const used = new Set(l.customSections.flatMap(sec => sec.ids));
    return geIds(l).filter(id => !used.has(id));
  }
  // Undo and Redo keep the list's cards as well as its sections, since cards can be added and removed here.
  function geSnapshot(l) { return JSON.stringify({ ids: l.ids, sections: l.customSections }); }
  function geRestore(l, snap) { const o = JSON.parse(snap); l.ids = o.ids; l.customSections = o.sections; }
  function geChange(fn) {
    const l = geList(); if (!l) return;
    app.groupEdit.renaming = app.groupEdit.noting = null;
    const before = geSnapshot(l);
    fn(l);
    // A change that changes nothing (a card dropped where it was) leaves no Undo step.
    if (geSnapshot(l) !== before) {
      app.groupEdit.undo.push(before);
      app.groupEdit.redo = [];
      if (app.groupEdit.undo.length > 60) app.groupEdit.undo.shift();
      saveLists();
    }
    geRefresh();
  }
  // The editor is the page #/list/<id>/edit: opening it goes there, and render() starts it.
  let geOpened = false;   // opened from the list's own page, so closing steps back to that page
  function openGroupEditor(listId) {
    if (!getList(listId)) return;
    geOpened = location.hash === "#/list/" + listId;
    location.hash = "#/list/" + listId + "/edit";
  }
  function startGroupEditor(listId) {
    const l = getList(listId);
    if (!Array.isArray(l.customSections) || !l.customSections.length) {
      const ids = geIds(l);
      let seed = Array.isArray(l.customOff) && l.customOff.length ? l.customOff : null;
      // Starting while the list is auto-grouped keeps those sections as the first draft.
      const auto = l.builtin ? state.autoGroup && ids.length >= 8 : Array.isArray(l.groupedIds);
      if (!seed && auto) seed = autoSections(ids).filter(sec => sec.title && sec.title !== "Also in this list")
        .map(sec => ({ title: sec.title, note: "", ids: sec.ids.slice() }));
      l.customSections = seed ? JSON.parse(JSON.stringify(seed)) : [];
      delete l.customOff;
      saveLists();
    }
    app.groupEdit = { listId, undo: [], redo: [], selected: new Set(), renaming: null, find: "", findAt: -1, back: geOpened };
    geOpened = false;
  }
  // Closing drops empty untitled sections; a list left with no card in any section is ungrouped.
  function geTidy(l) {
    if (!l || !Array.isArray(l.customSections)) return;
    l.customSections = l.customSections.filter(sec => sec.ids.length || (sec.title || "").trim());
    if (!l.customSections.some(sec => sec.ids.some(x => l.ids.includes(x)))) delete l.customSections;
    else if (!l.builtin) delete l.groupedIds;
    saveLists();
  }
  // Done, Back to list and Escape return to the list; render() tidies the sections on the way out.
  // The list's page is the one before the editor when it was opened from there; after a reload or
  // from a bookmark, the list takes the editor's place instead, so Back never reopens the editor.
  function closeGroupEditor() {
    if (app.groupEdit.closing) return;
    app.groupEdit.closing = true;
    if (app.groupEdit.back) history.back(); else location.replace("#/list/" + app.groupEdit.listId);
  }
  function geChipHtml(id, sel) {
    const e = BY_ID[id]; if (!e) return "";
    const kind = kindOf(e.formula);
    return `<button type="button" class="ge-chip${sel.has(id) ? " is-sel" : ""}" data-ge-chip="${escapeAttr(id)}" aria-pressed="${sel.has(id)}">
        <span class="ge-chip-name">${e.formula.name}</span><span class="ge-chip-kind ge-k-${kind}">${kind}</span></button>`;
  }
  // Finding and adding cards (owner, 2026-11-08). One box: the list's cards that match are
  // outlined and the rest fade, Enter steps through them, and cards that are not in the list yet
  // are offered below it; adding one puts it under "Not in a section", selected, ready to move.
  function geFindWords() { return (app.groupEdit.find || "").toLowerCase().split(/\s+/).filter(Boolean); }
  function geFindMatches(l) {
    const words = geFindWords();
    if (!words.length) return [];
    return [...geLoose(l), ...l.customSections.flatMap(sec => sec.ids)].filter(id => {
      const e = BY_ID[id];
      if (!e || !l.ids.includes(id)) return false;
      // The name as shown (math marks dropped), so what is outlined is what you can see; a keyword
      // counts only when it is the whole query ("crt" finds the Chinese Remainder Theorem).
      const name = e.nameLower + " " + e.nameLower.replace(/[$\\{}^_]/g, "");
      const q = words.join(" ");
      return words.every(w => name.includes(w)) || (e.formula.keywords || []).some(k => k.toLowerCase() === q);
    });
  }
  function geApplyFind() {
    const l = geList(), box = $content.querySelector(".ge-find");
    if (!l || !box) return;
    const q = (app.groupEdit.find || "").trim(), matches = geFindMatches(l), set = new Set(matches);
    $content.querySelectorAll(".ge [data-ge-chip]").forEach(c => {
      const hit = set.has(c.dataset.geChip);
      c.classList.toggle("is-match", !!q && hit);
      c.classList.toggle("is-dim", !!q && !hit);
      c.classList.toggle("is-current", !!q && matches[app.groupEdit.findAt] === c.dataset.geChip);
    });
    const status = box.querySelector(".ge-find-status");
    status.innerHTML = !q ? "" : matches.length
      ? `<span>${matches.length} in this list${matches.length > 1 ? " &middot; Enter steps through them" : ""}</span><button type="button" class="ge-link" data-ge-act="select-matches">Select ${matches.length > 1 ? "these" : "it"}</button><button type="button" class="ge-link" data-ge-act="find-clear">Clear</button>`
      : `<span>None in this list</span><button type="button" class="ge-link" data-ge-act="find-clear">Clear</button>`;
    const res = box.querySelector(".ge-add-results");
    const inList = new Set(l.ids);
    const hits = q ? (searchFormulas(q).results || []).filter(e => !inList.has(e.formula.id)).slice(0, 4) : [];
    res.hidden = !hits.length;
    res.innerHTML = hits.length ? `<div class="ge-add-h">Add to this list</div>` + hits.map(e => `<button type="button" class="list-add-row" data-ge-add="${escapeAttr(e.formula.id)}">
        <span class="lar-plus">${uiIcon("plus")}</span><span class="lar-name">${e.formula.name}</span><span class="lar-crumb">${escapeAttr(e.section.title)}</span></button>`).join("") : "";
    if (hits.length) renderMath(box);
  }
  function geAddCard(id) {
    if (!BY_ID[id]) return;
    app.groupEdit.selected.clear();
    app.groupEdit.selected.add(id);
    geChange(l => { if (!l.ids.includes(id)) l.ids.push(id); });
    const chip = $content.querySelector(`[data-ge-chip="${CSS.escape(id)}"]`);
    if (chip) chip.classList.add("is-new");
    const fi = $content.querySelector(".ge-find-input");
    if (fi) { fi.focus({ preventScroll: true }); fi.setSelectionRange(fi.value.length, fi.value.length); }
  }
  document.addEventListener("input", e => {
    if (!app.groupEdit || !e.target.classList || !e.target.classList.contains("ge-find-input")) return;
    app.groupEdit.find = e.target.value;
    app.groupEdit.findAt = -1;
    geApplyFind();
  });
  document.addEventListener("keydown", e => {
    const t = e.target;
    if (!app.groupEdit || !t.classList || !t.classList.contains("ge-find-input")) return;
    const l = geList(); if (!l) return;
    if (e.key === "Escape") {
      e.preventDefault(); e.stopPropagation();
      if (t.value) { app.groupEdit.find = ""; app.groupEdit.findAt = -1; t.value = ""; geApplyFind(); } else t.blur();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const matches = geFindMatches(l);
      if (matches.length) {
        app.groupEdit.findAt = (app.groupEdit.findAt + 1) % matches.length;
        geApplyFind();
        const c = $content.querySelector(`[data-ge-chip="${CSS.escape(matches[app.groupEdit.findAt])}"]`);
        if (c) c.scrollIntoView({ block: "center", behavior: window.AppAccessibility.scrollBehavior() });
      } else {
        // Nothing in the list matches: Enter adds the first card offered.
        const first = $content.querySelector(".ge-add-results [data-ge-add]");
        if (first) geAddCard(first.dataset.geAdd);
      }
    } else if (e.key === "ArrowDown") {
      const first = $content.querySelector(".ge-add-results [data-ge-add]");
      if (first) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener("keydown", e => {
    const row = e.target.closest && e.target.closest(".ge-add-results [data-ge-add]");
    if (!row || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    e.preventDefault();
    const sib = e.key === "ArrowDown" ? row.nextElementSibling : row.previousElementSibling;
    if (sib && sib.matches("[data-ge-add]")) sib.focus();
    else if (e.key === "ArrowUp") $content.querySelector(".ge-find-input").focus();
  });
  function geZoneHtml(ids, key, sel) {
    const empty = !getList(app.groupEdit.listId)?.ids.length;
    return `<div class="ge-zone" data-ge-zone="${key}">${ids.length ? ids.map(id => geChipHtml(id, sel)).join("")
      : `<p class="ge-empty">${key === "loose" ? empty ? "This list has no cards yet." : "Every card is in a section." : "Drag cards here, or select cards and press this section under Move to."}</p>`}</div>`;
  }
  function groupEditorHtml(l) {
    const sel = app.groupEdit.selected, secs = l.customSections, loose = geLoose(l);
    const inList = new Set(geIds(l));
    const ids = sec => sec.ids.filter(id => inList.has(id));
    // A button that would change nothing is shown disabled (owner, 2026-11-08).
    const nameOf = id => BY_ID[id] ? BY_ID[id].nameLower : id;
    const sorted = secs.every(sec => ids(sec).every((id, k, a) => !k || nameOf(a[k - 1]).localeCompare(nameOf(id)) <= 0));
    const autoNow = JSON.stringify(autoSections(geIds(l)).filter(sec => sec.title && sec.title !== "Also in this list").map(sec => [sec.title, sec.ids]));
    const autoSame = autoNow === JSON.stringify(secs.map(sec => [sec.title, ids(sec)]));
    const selIn = new Set([...sel].filter(id => secs.some(sec => sec.ids.includes(id))));
    const off = cond => cond ? " disabled" : "";
    const renameHere = (i, where) => app.groupEdit.renaming === i && (app.groupEdit.renameWhere || "side") === where;
    const rows = secs.map((sec, i) => renameHere(i, "side")
      ? `<div class="ge-row is-renaming"><input class="ge-rename" data-ge-rename="${i}" value="${escapeAttr(sec.title || "")}" aria-label="Section name" placeholder="Section name" maxlength="80"></div>`
      : `<div class="ge-row" data-ge-row="${i}">
          <button type="button" class="ge-row-name" data-ge-act="rename" data-i="${i}" title="Rename">${escapeAttr(sec.title || "Untitled section")}</button>
          <span class="ge-row-n">${ids(sec).length}</span>
          <span class="ge-row-tools">
            <button type="button" class="ge-ico ge-del" data-ge-act="delete" data-i="${i}" aria-label="Delete section" title="Delete section">${uiIcon("close")}</button>
            ${secs.length > 1 ? `<button type="button" class="ge-ico ge-handle" data-ge-handle="${i}" aria-label="Reorder ${escapeAttr(sec.title || "Untitled section")}: drag, or press the up and down arrows" title="Drag to reorder">${GE_GRIP}</button>` : ""}
          </span>
        </div>`).join("");
    const moveBar = sel.size ? `<div class="ge-movebar" role="region" aria-label="Move selected cards">
        <div class="ge-move-top"><span class="ge-move-n">${sel.size} selected</span><span class="ge-move-k">Move to</span>
          <div class="ge-move-pills">${secs.map((sec, i) => `<button type="button" class="ge-pill" data-ge-act="moveto" data-i="${i}" title="${escapeAttr(sec.title || "Untitled section")}"${off([...sel].every(id => sec.ids.includes(id)))}>${escapeAttr(sec.title || "Untitled section")}</button>`).join("")}</div></div>
        <div class="ge-move-actions">
          <button type="button" class="ge-pill ge-pill-new" data-ge-act="moveto-new" data-where="main">+ New section</button>
          <button type="button" class="ge-pill ge-pill-soft" data-ge-act="moveto-loose"${off(!selIn.size)}>Out of sections</button>
          <button type="button" class="ge-pill ge-pill-danger" data-ge-act="remove" title="Take the selected cards off this list (Undo brings them back)">Remove from list</button>
          <button type="button" class="ge-link" data-ge-act="deselect">Clear selection</button>
        </div>
      </div>` : "";
    return `<div class="ge" data-ge-list="${escapeAttr(l.id)}">
      <div class="back-row ge-back-row"><a class="back-link" href="#/list/${escapeAttr(l.id)}" data-ge-act="done">${uiIcon("arrow-left")} Back to list</a>
        <a class="back-link" href="#/learn/lists" data-goto="pr-study">${uiIcon("arrow-left")} Learn</a></div>
      <div class="ge-head">
        <div><div class="book-eyebrow">Learn &middot; Lists &middot; Sections</div><h1${l.builtin ? "" : ` data-list-title="${escapeAttr(l.id)}" title="Click to rename"`}>${escapeAttr(l.name)}</h1></div>
        <button type="button" class="hp-btn ge-done" data-ge-act="done" title="Save your sections and close the editor">Save</button>
      </div>
      <div class="ge-body">
        <aside class="ge-side" aria-label="Sections">
          <div class="ge-side-h">Sections <span>${secs.length}</span></div>
          <div class="ge-rows">${rows || `<p class="ge-side-empty">No sections yet.</p>`}</div>
          <button type="button" class="ge-add" data-ge-act="new">+ New section</button>
          <div class="ge-side-h ge-tools-h">Tools</div>
          <div class="ge-undo-row">
            <button type="button" class="ge-tool" data-ge-act="undo" ${app.groupEdit.undo.length ? "" : "disabled"}>Undo</button>
            <button type="button" class="ge-tool" data-ge-act="redo" ${app.groupEdit.redo.length ? "" : "disabled"}>Redo</button>
          </div>
          <button type="button" class="ge-tool" data-ge-act="select-loose"${off(!loose.length || loose.every(id => sel.has(id)))}>Select the cards not in a section</button>
          <button type="button" class="ge-tool" data-ge-act="auto"${off(geIds(l).length < 2 || autoSame)}>Start from automatic sections</button>
          <button type="button" class="ge-tool" data-ge-act="sort"${off(!secs.length || sorted)}>Sort each section A&ndash;Z</button>
          <button type="button" class="ge-tool" data-ge-act="drop-empty" ${secs.some(sec => !ids(sec).length) ? "" : "disabled"}>Remove empty sections</button>
          <button type="button" class="ge-tool ge-danger" data-ge-act="clear" ${secs.length ? "" : "disabled"}>Remove every section</button>
        </aside>
        <div class="ge-main">
          ${moveBar}
          <div class="ge-find">
            <input type="search" class="ge-find-input" placeholder="Find a card in this list, or add more cards&hellip;" value="${escapeAttr(app.groupEdit.find || "")}" aria-label="Find a card in this list, or add more cards" autocomplete="off" spellcheck="false">
            <div class="ge-find-status" role="status"></div>
            <div class="ge-add-results" hidden></div>
          </div>
          <section class="ge-sec ge-loose">
            <h3 class="ge-sec-h">Not in a section <span class="ge-sec-n">${loose.length}</span></h3>
            ${geZoneHtml(loose, "loose", sel)}
          </section>
          ${secs.map((sec, i) => `<section class="ge-sec" id="ge-sec-${i}">
            <h3 class="ge-sec-h">${renameHere(i, "main")
              ? `<input class="ge-rename ge-rename-main" data-ge-rename="${i}" value="${escapeAttr(sec.title || "")}" aria-label="Section name" placeholder="Section name" maxlength="80" size="${Math.max(8, (sec.title || "").length + 1)}">`
              : `<button type="button" class="ge-sec-name" data-ge-act="rename" data-where="main" data-i="${i}" title="Click to rename">${escapeAttr(sec.title || "Untitled section")}</button>`} <span class="ge-sec-n">${ids(sec).length}</span></h3>
            ${(sec.note || "").trim() || app.groupEdit.noting === i
              ? (app.groupEdit.noting === i
                ? `<textarea class="ge-note-input" data-ge-note="${i}" rows="1" maxlength="300" placeholder="Describe this section. Shift+Enter adds a line.">${escapeAttr(sec.note || "")}</textarea>`
                : `<button type="button" class="ge-note" data-ge-act="note" data-i="${i}" title="Change the description">${listDescriptionHtml(sec.note)}</button>`)
              : `<button type="button" class="ge-link ge-add-note" data-ge-act="note" data-i="${i}">+ Add a description</button>`}
            ${geZoneHtml(ids(sec), String(i), sel)}
          </section>`).join("")}
          <button type="button" class="ge-add ge-add-main" data-ge-act="new" data-where="main">+ New section</button>
        </div>
      </div>
    </div>`;
  }
  function geRefresh(focusSel) {
    const old = $content.querySelector(".ge"), l = geList();
    if (!old || !l) { render(); return; }
    const y = window.scrollY;
    const findHad = document.activeElement && document.activeElement.classList.contains("ge-find-input");
    old.outerHTML = groupEditorHtml(l);
    const box = $content.querySelector(".ge");
    geApplyFind();
    if (findHad && !focusSel) { const fi = box.querySelector(".ge-find-input"); fi.focus({ preventScroll: true }); fi.setSelectionRange(fi.value.length, fi.value.length); }
    renderMath(box.parentElement);   // the renderer looks inside its container, so pass the editor's parent
    window.scrollTo({ top: y });
    fitGeSide();
    const f = focusSel && box.querySelector(focusSel);
    if (f) {
      f.focus();
      if (f.select) {
        f.select();
        // Opened while a button is held: the release would select only part of the text, so
        // select it all again once the button comes up (owner, 2026-11-08).
        if (geDrag.buttons) document.addEventListener("pointerup", () => setTimeout(() => { if (document.activeElement === f) f.select(); }, 0), { capture: true, once: true });
      }
    }
  }
  // Move cards (in the order they show, when several) into a section before a given card (at
  // the end when none), or out of every section.
  function geMove(l, moving, target, beforeId) {
    const shown = [...geLoose(l), ...l.customSections.flatMap(sec => sec.ids)];
    moving = moving.slice().sort((a, b) => shown.indexOf(a) - shown.indexOf(b));
    const set = new Set(moving);
    l.customSections.forEach(sec => { sec.ids = sec.ids.filter(id => !set.has(id)); });
    if (target === "loose") return;
    const ids = l.customSections[target].ids;
    const at = beforeId != null && !set.has(beforeId) ? ids.indexOf(beforeId) : -1;
    ids.splice(at < 0 ? ids.length : at, 0, ...moving);
  }
  function geNewSection(l, ids) {
    const used = new Set(l.customSections.map(sec => sec.title));
    let n = l.customSections.length + 1, title = "Section " + n;
    while (used.has(title)) title = "Section " + (++n);
    l.customSections.push({ title, note: "", ids: [] });
    const i = l.customSections.length - 1;
    if (ids && ids.length) geMove(l, ids, i);
    app.groupEdit.renaming = i;
    return i;
  }
  function geAction(act, i) {
    const l = geList(); if (!l) return;
    const sel = app.groupEdit.selected;
    switch (act) {
      case "done": closeGroupEditor(); return;
      case "rename": app.groupEdit.renaming = i; geRefresh(`[data-ge-rename="${i}"]`); return;
      case "note": app.groupEdit.noting = i; geRefresh(`[data-ge-note="${i}"]`); return;
      case "deselect": sel.clear(); geRefresh(); return;
      case "select-loose": geLoose(l).forEach(id => sel.add(id)); geRefresh(); return;
      case "undo": case "redo": {
        const [from, to] = act === "undo" ? [app.groupEdit.undo, app.groupEdit.redo] : [app.groupEdit.redo, app.groupEdit.undo];
        const snap = from.pop();
        if (snap == null) return;
        to.push(geSnapshot(l));
        geRestore(l, snap);
        saveLists();
        app.groupEdit.renaming = app.groupEdit.noting = null;
        geRefresh(); return;
      }
      case "select-all": geIds(l).forEach(id => sel.add(id)); geRefresh(); return;
      case "select-matches": sel.clear(); geFindMatches(l).forEach(id => sel.add(id)); geRefresh(); return;
      case "find-clear": app.groupEdit.find = ""; app.groupEdit.findAt = -1; geRefresh(".ge-find-input"); return;
      case "remove": {
        const gone = new Set(sel);
        sel.clear();
        geChange(l2 => {
          l2.ids = l2.ids.filter(id => !gone.has(id));
          l2.customSections.forEach(sec => { sec.ids = sec.ids.filter(id => !gone.has(id)); });
        });
        return;
      }
      case "new": geChange(l2 => geNewSection(l2)); geRefresh(`[data-ge-rename="${l.customSections.length - 1}"]`); return;
      case "moveto-new": geChange(l2 => geNewSection(l2, [...sel])); sel.clear(); geRefresh(`[data-ge-rename="${l.customSections.length - 1}"]`); return;
      case "moveto": geChange(l2 => geMove(l2, [...sel], i)); sel.clear(); geRefresh(); return;
      case "moveto-loose": geChange(l2 => geMove(l2, [...sel], "loose")); sel.clear(); geRefresh(); return;
      case "up": case "down": {
        const j = act === "up" ? i - 1 : i + 1;
        if (j < 0 || j >= l.customSections.length) return;
        geChange(l2 => { const s = l2.customSections; [s[i], s[j]] = [s[j], s[i]]; });
        geRefresh(`[data-ge-handle="${j}"]`); return;
      }
      case "delete": geChange(l2 => l2.customSections.splice(i, 1)); return;
      case "sort": geChange(l2 => l2.customSections.forEach(sec => sec.ids.sort((a, b) =>
        (BY_ID[a] ? BY_ID[a].nameLower : a).localeCompare(BY_ID[b] ? BY_ID[b].nameLower : b)))); return;
      case "drop-empty": {
        const live = new Set(geIds(l));
        geChange(l2 => { l2.customSections = l2.customSections.filter(sec => sec.ids.some(id => live.has(id))); }); return;
      }
      case "clear": geChange(l2 => { l2.customSections = []; }); return;
      case "auto": geChange(l2 => {
        l2.customSections = autoSections(geIds(l2)).filter(sec => sec.title && sec.title !== "Also in this list")
          .map(sec => ({ title: sec.title, note: "", ids: sec.ids.slice() }));
      }); return;
    }
  }
  function geCommitRename(input, cancel) {
    const l = geList(), i = +input.dataset.geRename;
    if (!app.groupEdit || app.groupEdit.renaming !== i) return;
    const v = input.value.trim();
    app.groupEdit.renaming = null;
    if (!cancel && l && l.customSections[i] && v && v !== l.customSections[i].title) geChange(l2 => { l2.customSections[i].title = v; });
    else geRefresh();
  }
  function geCommitNote(input, cancel) {
    const l = geList(), i = +input.dataset.geNote;
    if (!app.groupEdit || app.groupEdit.noting !== i) return;
    const v = cleanDescription(input.value);
    app.groupEdit.noting = null;
    if (!cancel && l && l.customSections[i] && v !== (l.customSections[i].note || "")) geChange(l2 => { l2.customSections[i].note = v; });
    else geRefresh();
  }
  document.addEventListener("click", e => {
    if (!app.groupEdit) {
      const open = e.target.closest("[data-group-edit]");
      if (open) { openGroupEditor(open.dataset.groupEdit); return; }
      const off = e.target.closest("[data-group-off]");
      if (off) {
        const l = getList(off.dataset.groupOff);
        if (l && Array.isArray(l.customSections)) {
          appConfirm({ title: "Hide the sections?", text: "The cards will be shown in one list. Your sections are saved: Make sections brings them back.", ok: "Hide sections" })
            .then(yes => { if (yes && Array.isArray(l.customSections)) { l.customOff = l.customSections; delete l.customSections; saveLists(); render(); } });
        }
      }
      return;
    }
    if (!e.target.closest(".ge")) return;
    if (geDrag.suppressClick) { geDrag.suppressClick = false; e.preventDefault(); return; }
    const add = e.target.closest("[data-ge-add]");
    if (add) { e.preventDefault(); geAddCard(add.dataset.geAdd); return; }
    const b = e.target.closest("[data-ge-act]");
    if (b) {
      e.preventDefault();
      if (/^(rename|new|moveto-new)$/.test(b.dataset.geAct)) app.groupEdit.renameWhere = b.dataset.where || "side";
      geAction(b.dataset.geAct, b.dataset.i == null ? null : +b.dataset.i);
      return;
    }
    const chip = e.target.closest("[data-ge-chip]");
    if (chip) {
      // The usual selection rules: a click selects the card alone, Ctrl or Cmd adds or removes it,
      // Shift selects the run from the last card clicked. A tap, or Enter or Space on a focused
      // card, adds or removes it, since a phone and a keyboard have no modifier to hold.
      const id = chip.dataset.geChip, sel = app.groupEdit.selected;
      const order = [...$content.querySelectorAll(".ge [data-ge-chip]")].map(c => c.dataset.geChip);
      if (e.shiftKey && app.groupEdit.anchor && order.includes(app.groupEdit.anchor)) {
        const [a, z] = [order.indexOf(app.groupEdit.anchor), order.indexOf(id)].sort((x, y) => x - y);
        if (!(e.ctrlKey || e.metaKey)) sel.clear();
        order.slice(a, z + 1).forEach(x => sel.add(x));
      } else {
        if (e.ctrlKey || e.metaKey || e.detail === 0 || geDrag.lastPointer === "touch") { if (sel.has(id)) sel.delete(id); else sel.add(id); }
        else if (sel.size === 1 && sel.has(id)) sel.clear();
        else { sel.clear(); sel.add(id); }
        app.groupEdit.anchor = id;
      }
      geRefresh(`[data-ge-chip="${CSS.escape(id)}"]`);
      return;
    }
    // A click on empty space clears the selection.
    if (app.groupEdit.selected.size && !e.target.closest("button, a, input, textarea, .ge-movebar, [data-list-title]")) {
      app.groupEdit.selected.clear();
      geRefresh();
    }
  });
  document.addEventListener("keydown", e => {
    const r = e.target.closest && e.target.closest("[data-ge-rename], [data-ge-note]");
    const inEditor = app.groupEdit && $content.querySelector(".ge") && !(e.target.closest && e.target.closest("input, textarea, [contenteditable='true']"));
    // Escape anywhere else in the editor closes it, like Done.
    if (!r && e.key === "Escape" && inEditor) {
      if (app.groupEdit.selected.size) { app.groupEdit.selected.clear(); geRefresh(); } else closeGroupEditor();
      return;
    }
    // The grip reorders by keyboard too: up and down arrows move the section.
    const grip = e.target.closest && e.target.closest("[data-ge-handle]");
    if (grip && inEditor && (e.key === "ArrowUp" || e.key === "ArrowDown") && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); geAction(e.key === "ArrowUp" ? "up" : "down", +grip.dataset.geHandle); return;
    }
    // Keyboard shortcuts (owner, 2026-11-08). Text boxes keep the browser's own undo.
    if (!r && inEditor && !e.altKey) {
      const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
      let act = null;
      if (mod && k === "z") act = e.shiftKey ? "redo" : "undo";
      else if (mod && !e.shiftKey && k === "y") act = "redo";
      else if (mod && !e.shiftKey && k === "a") act = "select-all";
      else if (!mod && (e.key === "Delete" || e.key === "Backspace") && app.groupEdit.selected.size) act = "moveto-loose";
      if (act) { e.preventDefault(); geAction(act, null); return; }
    }
    if (!r) return;
    if (e.key === "Escape") { e.preventDefault(); r.dataset.cancel = "1"; r.blur(); }
    else if (e.key === "Enter" && !(r.dataset.geNote != null && e.shiftKey)) { e.preventDefault(); r.blur(); }
  });
  document.addEventListener("focusin", e => {
    const t = e.target;
    if (t.matches && t.matches(".ge-note-input")) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; }
  });
  // The in-place boxes grow with what is typed, like the list title.
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.matches && t.matches(".ge-rename-main")) t.size = Math.max(8, t.value.length + 1);
    if (t.matches && t.matches(".ge-note-input")) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; }
  });
  document.addEventListener("focusout", e => {
    const t = e.target;
    if (!t || !t.dataset) return;
    if (t.dataset.geRename != null) geCommitRename(t, t.dataset.cancel === "1");
    else if (t.dataset.geNote != null) geCommitNote(t, t.dataset.cancel === "1");
  });
  // A sideways swipe over the Move to bar scrolls its sections and never reaches the browser,
  // which would otherwise take it as Back on a Mac trackpad (owner, 2026-11-08).
  document.addEventListener("wheel", e => {
    const bar = e.target.closest && e.target.closest(".ge-movebar");
    if (!bar || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    const pills = bar.querySelector(".ge-move-pills");
    if (pills) pills.scrollLeft += e.deltaX;
  }, { passive: false });
  // ---- Pointer interactions: dragging cards, reordering sections, selecting with a box ----
  const geDrag = { on: false, suppressClick: false, lastPointer: "mouse" };
  document.addEventListener("pointerdown", e => { geDrag.lastPointer = e.pointerType; geDrag.buttons = e.buttons; }, true);
  document.addEventListener("pointerup", e => { geDrag.buttons = e.buttons; }, true);
  // FLIP: note where every chip and row is, make a change, then slide each from its old place
  // to its new one, so the page is seen to make room rather than jump.
  function geFlip(change) {
    const els = [...$content.querySelectorAll(".ge [data-ge-chip], .ge-placeholder, .ge-rows [data-ge-row]")];
    const first = new Map(els.map(el => [el, el.getBoundingClientRect()]));
    change();
    for (const [el, a] of first) {
      if (!el.isConnected || el.offsetParent === null) continue;
      const b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) continue;
      el.style.transition = "none";
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      el.getBoundingClientRect();
      el.style.transition = "transform 170ms cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
    }
  }
  // Where a chip sits in the layout, ignoring any slide still under way.
  function geLayoutRect(el) {
    const z = el.offsetParent.getBoundingClientRect();
    return { left: z.left + el.offsetLeft, top: z.top + el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
  }
  function geScroller() {
    const st = { y: 0, raf: 0 };
    const loop = () => {
      // Near an edge the page scrolls, faster the closer the pointer is (owner, 2026-11-08: up to
      // about 2,000 px a second, so dragging a card down a long list does not crawl).
      const edge = 90, y = st.y;
      const pull = y < edge ? -(edge - y) / edge : y > innerHeight - edge ? (y - innerHeight + edge) / edge : 0;
      const v = pull ? Math.sign(pull) * (6 + 30 * Math.min(1, Math.abs(pull))) : 0;
      if (v) window.scrollBy({ top: v, behavior: "instant" });   // instant: the page's smooth scrolling would restart each frame and crawl
      st.raf = requestAnimationFrame(loop);
    };
    st.start = () => { st.raf = requestAnimationFrame(loop); };
    st.stop = () => cancelAnimationFrame(st.raf);
    return st;
  }
  function geEndGesture() {
    geDrag.suppressClick = true;
    setTimeout(() => { geDrag.suppressClick = false; }, 0);
  }

  // Reordering sections by their grip, with mouse, pen or touch (owner, 2026-11-08): the row
  // follows the pointer the whole way, and each row it passes slides aside at once to show the
  // slot it would take. The arrow keys on a focused grip move it a place at a time.
  document.addEventListener("pointerdown", e => {
    if (!app.groupEdit || (e.pointerType === "mouse" && e.button !== 0)) return;
    const grip = e.target.closest("[data-ge-handle]");
    if (!grip || !grip.closest(".ge")) return;
    e.preventDefault();
    const rows = [...$content.querySelectorAll(".ge-rows [data-ge-row]")];
    const from = +grip.dataset.geHandle, row = rows[from];
    const step = rows.length > 1 ? rows[1].offsetTop - rows[0].offsetTop : row.offsetHeight;
    const centers = rows.map(r => r.offsetTop + r.offsetHeight / 2);
    const startY = e.clientY, pointer = e.pointerId;
    // The reorder is bound to this editor and this section (audit item 176): if the editor closes
    // or another list opens before the row settles, nothing is changed.
    const editor = app.groupEdit, list = geList(), moving = list && list.customSections && list.customSections[from];
    let moved = false, to = from;
    const move = ev => {
      if (ev.pointerId !== pointer) return;
      const dy = ev.clientY - startY;
      if (!moved && Math.abs(dy) < 3) return;
      if (!moved) {
        moved = true;
        row.classList.add("is-lifted");
        document.body.classList.add("ge-dragging");
        rows.forEach(r => { if (r !== row) r.style.transition = "transform 150ms cubic-bezier(.2,.8,.2,1)"; });
      }
      // Move the row with the pointer, letting it run half a row past either end of the list.
      const lo = -(from + 0.5) * step, hi = (rows.length - 1 - from + 0.5) * step;
      const y = Math.max(lo, Math.min(hi, dy));
      row.style.transform = `translateY(${y}px)`;
      const c = centers[from] + y;
      to = from;
      rows.forEach((r, k) => {
        let shift = 0;
        // A row gives way once the dragged row is halfway onto it.
        if (k > from && c > centers[k] - step / 2) { shift = -step; to++; }
        else if (k < from && c < centers[k] + step / 2) { shift = step; to--; }
        if (r !== row) r.style.transform = shift ? `translateY(${shift}px)` : "";
      });
    };
    const up = ev => {
      if (ev.pointerId !== pointer) return;
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      document.body.classList.remove("ge-dragging");
      geEndGesture();
      if (!moved) { grip.focus(); return; }
      // A drag the browser or system cancels changes nothing (audit item 175): the rows go back.
      if (ev.type === "pointercancel") { geRefresh(); return; }
      // Settle into the slot, then save the new order.
      row.style.transition = "transform 120ms ease";
      row.style.transform = `translateY(${(to - from) * step}px)`;
      setTimeout(() => {
        if (app.groupEdit !== editor || geList() !== list || !list.customSections || list.customSections[from] !== moving) return;
        if (to !== from) geChange(l => { const [sec] = l.customSections.splice(from, 1); l.customSections.splice(to, 0, sec); });
        else geRefresh();
      }, 125);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  });

  // Dragging cards (mouse and pen; on touch a press scrolls the page and a tap selects). The
  // dragged cards leave their places, a gap of their size opens where they would land and the
  // other cards slide to make room; the card itself follows the pointer.
  document.addEventListener("pointerdown", e => {
    if (!app.groupEdit || e.button !== 0 || e.pointerType === "touch") return;
    const chip = e.target.closest("[data-ge-chip]");
    if (!chip || !chip.closest(".ge")) return;
    const id = chip.dataset.geChip;
    const moving = app.groupEdit.selected.has(id) ? [...app.groupEdit.selected] : [id];
    const sx = e.clientX, sy = e.clientY, scroll = geScroller(), pointer = e.pointerId;
    // Where on the card it was grabbed: the floating copy keeps that point under the pointer.
    const grab = chip.getBoundingClientRect(), ox = sx - grab.left, oy = sy - grab.top;
    let ghost = null, holder = null, target = null;
    const movingEls = () => [...$content.querySelectorAll(".ge [data-ge-chip]")].filter(c => moving.includes(c.dataset.geChip));
    const findTarget = (x, y) => {
      const el = document.elementFromPoint(x, y);
      if (!el) return null;
      const row = el.closest("[data-ge-row]");
      if (row) return { key: +row.dataset.geRow, row };
      const sec = el.closest(".ge-sec");
      const zone = sec ? sec.querySelector("[data-ge-zone]") : el.closest("[data-ge-zone]");
      if (!zone) return null;
      const key = zone.dataset.geZone === "loose" ? "loose" : +zone.dataset.geZone;
      if (key === "loose") return { key, zone, before: null };
      const chips = [...zone.querySelectorAll("[data-ge-chip]")].filter(c => !moving.includes(c.dataset.geChip));
      let before = null;
      for (const c of chips) {
        const r = geLayoutRect(c);
        if (y < r.top || (y <= r.top + r.height && x < r.left + r.width / 2)) { before = c; break; }
      }
      return { key, zone, before };
    };
    const place = t => {
      $content.querySelectorAll(".ge-over").forEach(x => x.classList.remove("ge-over"));
      if (t && t.row) t.row.classList.add("ge-over");
      if (t && t.zone) t.zone.classList.add("ge-over");
      // A gap only where the order matters: not in "Not in a section", nor in a section with no
      // other cards, where the highlight alone says where the cards will go (owner, 2026-11-08).
      const want = t && t.zone && t.key !== "loose"
        && [...t.zone.querySelectorAll("[data-ge-chip]")].some(c => !moving.includes(c.dataset.geChip)) ? t : null;
      if (!want && !holder.isConnected) return;
      if (want && holder.parentElement === want.zone && holder.nextElementSibling === want.before) return;
      geFlip(() => {
        if (!want) holder.remove();
        else want.zone.insertBefore(holder, want.before);
        $content.querySelectorAll(".ge-zone").forEach(z => {
          const empty = z.querySelector(".ge-empty");
          if (empty) empty.hidden = !!z.querySelector(".ge-placeholder");
        });
      });
    };
    const move = ev => {
      if (ev.pointerId !== pointer) return;
      scroll.y = ev.clientY;
      if (!geDrag.on) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        geDrag.on = true;
        document.body.classList.add("ge-dragging");
        // The floating copy is the card itself, at its own size, held where it was grabbed.
        ghost = chip.cloneNode(true);
        ghost.className = "ge-chip ge-ghost-chip";
        ghost.removeAttribute("data-ge-chip");
        ghost.style.width = grab.width + "px";
        if (moving.length > 1) ghost.insertAdjacentHTML("beforeend", `<span class="ge-ghost-n">${moving.length}</span>`);
        document.body.appendChild(ghost);
        holder = document.createElement("span");
        holder.className = "ge-placeholder";
        holder.style.width = (moving.length > 1 ? 150 : chip.offsetWidth) + "px";
        holder.style.height = chip.offsetHeight + "px";
        geFlip(() => {
          movingEls().forEach(c => { c.hidden = true; });
          chip.parentElement.insertBefore(holder, chip.nextElementSibling);
        });
        scroll.start();
      }
      ghost.style.transform = `translate(${ev.clientX - ox}px, ${ev.clientY - oy}px)`;
      target = findTarget(ev.clientX, ev.clientY);
      place(target);
    };
    const up = ev => {
      if (ev.pointerId !== pointer) return;
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      if (!geDrag.on) return;
      geDrag.on = false;
      geEndGesture();
      scroll.stop();
      document.body.classList.remove("ge-dragging");
      if (ghost) ghost.remove();
      // A cancelled drag puts the cards back and saves nothing (audit item 175).
      if (target && ev.type !== "pointercancel") {
        const before = target.zone && holder.isConnected ? holder.nextElementSibling : null;
        const beforeId = before && before.dataset ? before.dataset.geChip : null;
        holder.remove();
        app.groupEdit.selected.clear();
        geChange(l => geMove(l, moving, target.key, beforeId));
      } else {
        geFlip(() => { holder.remove(); movingEls().forEach(c => { c.hidden = false; }); });
        $content.querySelectorAll(".ge-over").forEach(x => x.classList.remove("ge-over"));
      }
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  });

  // Selecting with a box: press on empty space and drag (mouse or pen). Cards the box touches
  // are selected; with Shift, Ctrl or Cmd held they are added to the selection.
  document.addEventListener("pointerdown", e => {
    if (!app.groupEdit || e.button !== 0 || e.pointerType === "touch") return;
    const ge = e.target.closest(".ge");
    // Not from the search area above "Not in a section": its text can be highlighted as usual
    // there (owner, 2026-11-08). From that heading down, a drag on empty space draws the box.
    if (!ge || !e.target.closest(".ge-main") || e.target.closest("button, a, input, textarea, [data-ge-chip], .ge-movebar, .ge-find")) return;
    const add = e.shiftKey || e.ctrlKey || e.metaKey;
    const keep = add ? new Set(app.groupEdit.selected) : new Set();
    const sx = e.clientX, sy = e.clientY + window.scrollY, scroll = geScroller();
    let band = null, x = e.clientX, y = e.clientY;
    const chips = [...$content.querySelectorAll(".ge [data-ge-chip]")];
    const update = () => {
      const top = Math.min(sy, y + window.scrollY), bottom = Math.max(sy, y + window.scrollY);
      const left = Math.min(sx, x), right = Math.max(sx, x);
      band.style.left = left + "px"; band.style.top = (top - window.scrollY) + "px";
      band.style.width = (right - left) + "px"; band.style.height = (bottom - top) + "px";
      for (const c of chips) {
        const r = c.getBoundingClientRect(), ct = r.top + window.scrollY, cb = r.bottom + window.scrollY;
        const hit = r.right > left && r.left < right && cb > top && ct < bottom;
        const on = hit || keep.has(c.dataset.geChip);
        c.classList.toggle("is-sel", on);
      }
    };
    const onScroll = () => { if (band) update(); };
    const move = ev => {
      x = ev.clientX; y = ev.clientY; scroll.y = y;
      if (!band) {
        if (Math.hypot(x - sx, y + window.scrollY - sy) < 5) return;
        band = document.createElement("div");
        band.className = "ge-band";
        document.body.appendChild(band);
        document.body.classList.add("ge-selecting");
        window.addEventListener("scroll", onScroll);
        scroll.start();
      }
      update();
    };
    const up = ev => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      if (!band) return;
      scroll.stop();
      window.removeEventListener("scroll", onScroll);
      band.remove();
      document.body.classList.remove("ge-selecting");
      geEndGesture();
      if (ev.type !== "pointercancel") app.groupEdit.selected = new Set(chips.filter(c => c.classList.contains("is-sel")).map(c => c.dataset.geChip));
      geRefresh();
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  });

  // Moving from one text box straight to another control takes one click (owner, 2026-11-08):
  // leaving a box saves it and redraws the page, which used to swallow the click, so the
  // control pressed is found again in the new page and pressed for the reader.
  const REPLAYABLE = "[data-ge-act], [data-ge-chip], button[data-description], [data-edit-description], [data-list-title], [data-list-rename], [data-group-edit], [data-group-off], [data-list-group], [data-list-delete], [data-list-clear]";
  document.addEventListener("pointerdown", e => {
    const a = document.activeElement;
    if (!a || !a.matches || !a.matches("[data-ge-rename], [data-ge-note], .list-description-editor, [data-list-title][contenteditable='true']")) return;
    const t = e.target.closest && e.target.closest(REPLAYABLE);
    if (!t || t === a || a.contains(t)) return;
    const sel = t.tagName.toLowerCase() + [...t.attributes].filter(x => x.name.startsWith("data-"))
      .map(x => `[${x.name}="${CSS.escape(x.value)}"]`).join("");
    const shift = e.shiftKey, mod = e.ctrlKey || e.metaKey;
    // Wait for the button to come up: a box opened while it is still down would take the
    // release as a drag and select only part of its text (owner, 2026-11-08).
    let landed = false;
    const mark = ev => { if (ev.isTrusted && t.contains(ev.target)) landed = true; };
    document.addEventListener("click", mark, true);
    const replay = () => {
      document.removeEventListener("click", mark, true);
      if (landed || t.isConnected) return;   // the click reached the control by itself
      const again = document.querySelector(sel);
      if (again) again.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, shiftKey: shift, ctrlKey: mod, detail: 1 }));
    };
    const onUp = () => { document.removeEventListener("pointercancel", onUp, true); setTimeout(replay, 0); };
    document.addEventListener("pointerup", onUp, { capture: true, once: true });
    document.addEventListener("pointercancel", onUp, { capture: true, once: true });
  }, true);

  // Parse only the small description format. Keep math opaque to emphasis and list parsing.
  function listDescriptionHtml(source) {
    const lines = [""];
    const parts = source.split(/(\\\[[\s\S]*?\\\]|(?<!\\)\$(?!\s)(?:\\.|[^$\n\\])+?(?<!\s)\$)/g);
    for (const [index, part] of parts.entries()) {
      if (index % 2 === 1) {
        const display = part.startsWith("\\[");
        lines[lines.length - 1] += katex.renderToString(display ? part.slice(2, -2) : part.slice(1, -1), {
          displayMode: display, throwOnError: false, trust: false
        });
      } else {
        part.split(/\r?\n/).forEach((line, i) => {
          if (i) lines.push("");
          lines[lines.length - 1] += escapeAttr(line)
            .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(?!\s)([^*]+)\*/g, "<em>$1</em>");
        });
      }
    }
    // Lists as Google Docs makes them (owner, 2026-11-08): a line "• text" is a bullet, two spaces
    // of indent per level nest it (at most one level deeper than the bullet before), a bullet may
    // be empty, and an indented line with no bullet continues the bullet above it on a new line.
    let html = "";
    const stack = [];   // the open lists, deepest last; each notes whether its last item is open
    const closeItem = () => { const top = stack[stack.length - 1]; if (top && top.open) { html += "</span>"; top.open = false; } };
    const closeList = () => { closeItem(); html += "</span>"; stack.pop(); };
    for (const line of lines) {
      const bullet = line.match(/^( *)[-*•◦▪](?: ([\s\S]*))?$/);
      if (bullet) {
        const level = Math.min(Math.floor(bullet[1].length / 2), stack.length, 2);
        if (level === stack.length) {
          html += `<span class="description-bullets" role="list" data-level="${level}">`;
          stack.push({ open: false });
        } else {
          while (stack.length - 1 > level) closeList();
          closeItem();
        }
        html += '<span role="listitem">' + ((bullet[2] || "").trim() ? bullet[2] : "&#8203;");
        stack[stack.length - 1].open = true;
        continue;
      }
      if (stack.length && stack[stack.length - 1].open && /^ {2,}\S/.test(line)) {
        html += "<br>" + line.trimStart();
        continue;
      }
      while (stack.length) closeList();
      html += '<span class="description-line">' + (line || "<br>") + "</span>";
    }
    while (stack.length) closeList();
    return html;
  }
  function editListDescription() {
    const button = $content.querySelector("button[data-description]");
    if (!button) return;
    const list = getList(button.dataset.description);
    const input = document.createElement("textarea");
    input.className = "topic-blurb list-description-editor";
    input.rows = 2;
    input.setAttribute("aria-label", "List description");
    input.placeholder = "Write a description. Shift+Enter adds a line.";
    input.value = list.blurb || "";
    button.replaceWith(input);
    const fit = () => {
      input.style.height = "auto";
      input.style.height = input.scrollHeight + "px";
    };
    fit();
    input.addEventListener("input", fit);
    input.focus();
    input.select();
    let cancelled = false;
    input.addEventListener("keydown", e => {
      if (e.isComposing || (e.key === "Enter" && e.shiftKey) || (e.key !== "Enter" && e.key !== "Escape")) return;
      e.preventDefault();
      cancelled = e.key === "Escape";
      input.blur();
      (button.hidden ? $content.querySelector("[data-edit-description]") : button)?.focus();
    });
    input.addEventListener("blur", () => {
      const value = cleanDescription(input.value);
      if (!cancelled && value !== (list.blurb || "")) {
        list.blurb = value;
        saveLists();
        button.innerHTML = listDescriptionHtml(value);
        button.hidden = !value;
        const tool = $content.querySelector("[data-edit-description]");
        if (tool) tool.textContent = `${value ? "Change" : "Add"} description`;
        input.replaceWith(button);
        renderMath(button.parentElement);
      } else input.replaceWith(button);
    }, { once: true });

  }
  function renderListDetail(listId) { renderListSurface({ type: "list", listId }); }

  // Bullets as you type in the description boxes, as in Google Docs (owner, 2026-11-08):
  //   "* " or "- " at the start of a line starts a bullet;
  //   Enter on a bullet starts the next one (taking any text after the caret); on an empty bullet it
  //     moves the bullet out a level, or at the top level ends the list; outside a list it saves;
  //   Shift+Enter or Ctrl/Cmd+Enter breaks the line inside the same bullet, with no new bullet;
  //   Tab and Shift+Tab indent and outdent a bullet (three levels: • ◦ ▪);
  //   Backspace at the start of a bullet's text moves it out a level, or at the top level removes
  //     the bullet and keeps the text; at the start of a continued line it joins the line above.
  // Bullets may be empty. Math still waits until the box is closed.
  const BULLET_BOXES = ".list-description-editor, .ge-note-input";
  const BULLET_MARKS = ["•", "◦", "▪"];
  const bulletLine = (level, text = "") => " ".repeat(level * 2) + BULLET_MARKS[level] + " " + text;
  function cleanDescription(v) { return v.replace(/^\n+/, "").replace(/\s+$/, ""); }
  // The line holding the caret: where it starts and ends, and whether it is a bullet (its level and
  // where its text begins) or the continuation of one.
  function lineAt(v, at) {
    const start = v.lastIndexOf("\n", at - 1) + 1;
    let end = v.indexOf("\n", at); if (end < 0) end = v.length;
    const line = v.slice(start, end);
    const m = line.match(/^( *)([•◦▪])( ?)(.*)$/);
    if (m) {
      const level = Math.min(2, Math.floor(m[1].length / 2));
      return { start, end, line, kind: "bullet", level, textAt: start + m[1].length + 1 + m[3].length, text: m[4] };
    }
    const c = line.match(/^( {2,})(.*)$/);
    if (c && start > 0) {
      // A continued line belongs to the nearest bullet above it.
      for (let s2 = v.lastIndexOf("\n", start - 2) + 1, guard = 0; guard < 200; guard++) {
        const above = v.slice(s2, v.indexOf("\n", s2) < 0 ? v.length : v.indexOf("\n", s2));
        const bm = above.match(/^( *)[•◦▪]/);
        if (bm) return { start, end, line, kind: "cont", level: Math.min(2, Math.floor(bm[1].length / 2)), textAt: start + c[1].length, text: c[2] };
        if (!/^ {2,}/.test(above) || s2 === 0) break;
        s2 = v.lastIndexOf("\n", s2 - 2) + 1;
      }
    }
    return { start, end, line, kind: "plain", level: 0, textAt: start, text: line };
  }
  function setBoxText(t, value, caret) {
    t.value = value;
    t.setSelectionRange(caret, caret);
    t.dispatchEvent(new Event("input", { bubbles: true }));   // the box re-fits its height
  }
  // Rewrite one bullet line at a new level, keeping the caret on the same text.
  function relevel(t, L, level) {
    const v = t.value, at = t.selectionStart, head = bulletLine(level);
    setBoxText(t, v.slice(0, L.start) + head + L.text + v.slice(L.end), L.start + head.length + Math.max(0, at - L.textAt));
  }
  document.addEventListener("input", e => {
    const t = e.target;
    if (!t.matches || !t.matches(BULLET_BOXES) || e.inputType !== "insertText" || e.data !== " ") return;
    const at = t.selectionStart, start = t.value.lastIndexOf("\n", at - 1) + 1;
    const m = t.value.slice(start, at).match(/^( *)[*-] $/);
    if (!m) return;
    const level = Math.min(2, Math.floor(m[1].length / 2));
    const head = bulletLine(level);
    setBoxText(t, t.value.slice(0, start) + head + t.value.slice(at), start + head.length);
  });
  document.addEventListener("keydown", e => {
    const t = e.target;
    if (!t.matches || !t.matches(BULLET_BOXES) || e.isComposing || e.altKey) return;
    const v = t.value, at = t.selectionStart;
    const L = lineAt(v, at);
    const inList = L.kind !== "plain";
    const done = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) {
      if (!inList) { if (e.ctrlKey || e.metaKey) { done(); setBoxText(t, v.slice(0, at) + "\n" + v.slice(t.selectionEnd), at + 1); } return; }
      done();
      const pad = "\n" + " ".repeat(L.level * 2 + 2);
      setBoxText(t, v.slice(0, at) + pad + v.slice(t.selectionEnd), at + pad.length);
    } else if (e.key === "Enter") {
      if (!inList) return;   // outside a list Enter saves, as before
      done();
      if (L.kind === "bullet" && !L.text.trim()) {
        if (L.level > 0) relevel(t, L, L.level - 1);
        else setBoxText(t, v.slice(0, L.start) + v.slice(L.end), L.start);       // end the list
        return;
      }
      const head = "\n" + bulletLine(L.level);
      const cut = Math.max(at, L.textAt);
      const left = cut > L.textAt ? v.slice(0, cut).replace(/ +$/, "") : v.slice(0, cut);
      setBoxText(t, left + head + v.slice(t.selectionEnd > cut ? t.selectionEnd : cut).replace(/^ +/, ""), left.length + head.length);
    } else if (e.key === "Tab" && L.kind === "bullet") {
      done();
      // As in Docs, a bullet goes at most one level deeper than the bullet above it, so the
      // indents typed are the levels the saved list shows.
      let above = -1;
      for (let at2 = L.start - 1; at2 > 0; ) {
        const P = lineAt(v, at2);
        if (P.kind === "bullet") { above = P.level; break; }
        if (P.kind !== "cont") break;
        at2 = P.start - 1;
      }
      const level = e.shiftKey ? L.level - 1 : L.level + 1;
      if (level >= 0 && level <= 2 && level <= above + 1) relevel(t, L, level);
    } else if (e.key === "Backspace" && at === t.selectionEnd && at === L.textAt) {
      if (L.kind === "bullet") {
        done();
        if (L.level > 0) relevel(t, L, L.level - 1);
        else setBoxText(t, v.slice(0, L.start) + L.text + v.slice(L.end), L.start);    // remove the bullet, keep the text
      } else if (L.kind === "cont") {
        done();
        const gap = v[L.start - 2] === " " || !L.text || L.start < 2 ? "" : " ";
        setBoxText(t, v.slice(0, L.start - 1) + gap + v.slice(L.textAt), L.start - 1 + gap.length);
      }
    }
  }, true);

  return {
    listDetailHtml, appConfirm, geList, startGroupEditor, geTidy, geApplyFind, geRefresh, listDescriptionHtml,
    editListDescription, renderListDetail
  };
};
