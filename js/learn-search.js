// Learn: the shelf, the lesson drawer, and the problems, lessons, topics and lists that search finds.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppLearnSearch = function (app) {
  const {
    uiIcon, ABBREV, state, $content, wordsOf, spellOperators, BY_ID, correctToken, BUILTIN_LISTS, liveIds, liveCount,
    starBtnHtml, addListBtnHtml, toast, levBounded, searchFormulas, sortEntries, renderMath, impBadgeHtml,
    kindBadgeHtml, cardHtml, fitBatch, fitCardFormulas, leadBoxHtml, topicStatsHtml, refShort, famSlug, paperSlug,
    SUBJECT_LABELS, linkifyCards, hideCardPreview, noteRecent, cardSections, cardExplanationHtml, wireProofToggles,
    mathHtml, escapeAttr, render, latexFor
  } = app;
  const { contest, contestNames, CONTESTS } = window.ContestFacts;

  // ---------- Learn: the textbooks (CONVENTIONS §14) ----------
  // js/textbooks.js draws a book's pages and keeps its progress. Here: what the rest of the app asks
  // about the books, and the pieces of a book page the app owns (the rail's scrubbing, the card drawer).
  // The shelf lists the books by subject; everything outside a book lists them by volume.
  const TEXTBOOKS = window.MATH_CURRICULUM_SHELF.books.slice().sort((a, b) => Textbooks.volumeOf(a) - Textbooks.volumeOf(b));
  // A page by its number: { b, c, page, code, title, href }.
  const textbookPage = Textbooks.byCode;
  function sectionSummary(code) {
    const row = window.MATH_TEXTBOOK_SUMMARY.sections[code];
    return row ? { lead: row[0], cards: row[1], mentioned: row[2], topics: row[3] } : null;
  }
  const textbookSections = b => b.chapters.reduce((n, c) => n + Textbooks.pageCount(b, c), 0);
  // The earlier textbooks' record is only read: a contest problem met there is not new to the learner.
  const earlierTextbooks = window.TextbookProgress.open("mq-learn", toast);
  const textbookProblems = () => [...new Set([...Object.keys(earlierTextbooks.get().problems), ...Object.keys(Textbooks.progress().problems)])];

  function textbookShelfHtml() {
    return `<section class="sh-section" id="learn-books">
        <h3>Textbooks</h3>
        <p class="learn-note">Four subjects, each in three volumes. Volume I starts from the basics and fits the AMC 8 and the first half of the AMC 10. Volume II goes deeper, for the AMC 10 and 12 and the first AIME problems. Volume III takes on the AIME and harder contests. <a href="#/learn/calculus">Calculus</a> is one book for later: it starts from nothing and shows what slopes and areas can do in contest problems. Open a book to see its chapters and sections.</p>
        <p class="learn-note">New to contests? Start with <a href="${Textbooks.contentsHash(TEXTBOOKS[0])}">${escapeAttr(TEXTBOOKS[0].title)}</a>. Its first two chapters prepare you for the other Volume I books.</p>
        ${Textbooks.shelfHtml()}
        <button type="button" class="show-more-btn bk-more" id="bk-more" hidden></button>
      </section>`;
  }
  // Past two rows of books the rest fold behind a button (owner, 2026-10-31 and 2026-12-23). The rows are
  // counted from where the tiles sit, so the cut follows the screen. One book
  // alone in the third row stays, so a wide page shows all thirteen.
  let showAllBooks = false, shelfFit = null;
  function wireShelfMore(root) {
    const grid = root.querySelector("#learn-books .bk-shelf-m"), btn = root.querySelector("#bk-more");
    shelfFit = null;
    if (!grid || !btn) return;
    const tiles = [...grid.children];
    shelfFit = () => {
      if (!grid.isConnected) { shelfFit = null; return; }
      tiles.forEach(t => { t.hidden = false; });
      const tops = [...new Set(tiles.map(t => t.offsetTop))].sort((a, b) => a - b);
      const extra = tops.length > 2 ? tiles.filter(t => t.offsetTop > tops[1]) : [];
      if (extra.length === 1) extra.pop();
      btn.hidden = !extra.length;
      extra.forEach(t => { t.hidden = !showAllBooks; });
      btn.setAttribute("aria-expanded", String(showAllBooks));
      btn.textContent = showAllBooks ? "Show fewer" : `Show ${extra.length} more textbooks`;
    };
    btn.addEventListener("click", () => { showAllBooks = !showAllBooks; shelfFit(); });
    shelfFit();
  }
  window.addEventListener("resize", () => { if (shelfFit) shelfFit(); });
  function renderTextbook(route) {
    app.shownIds = [];
    if (!route.unit) noteRecent("b:" + route.book.id);
    Textbooks.render($content, route);
  }
  // Each chapter tab is also a scrubber (owner, 2026-10-31, after the way an online textbook's
  // rail works): the tab is split by height into the chapter's pages (overview, lessons, review),
  // pointing or pressing at a height names that page, and a click or a release opens it. Every
  // tab is the same height, with no markers (owner, 2026-10-31).
  function wireLearnRail(root) {
    const rail = root.querySelector(".bk-rail");
    if (!rail) return;
    let live = null, press = null;
    const clear = () => {
      if (!live) return;
      live.tab.classList.remove("is-scrub");
      live.tab.querySelectorAll(".bk-tip-p").forEach(p => { p.hidden = true; });
      live.tab.href = live.home;
      live = null;
    };
    const pick = (x, y) => {
      const el = document.elementFromPoint(x, y), tab = el && el.closest(".bk-scrub");
      if (!tab || !rail.contains(tab)) { clear(); return; }
      const ticks = tab.querySelectorAll(".bk-ticks i");
      const r = tab.getBoundingClientRect();
      const i = Math.max(0, Math.min(ticks.length - 1, Math.floor((y - r.top) / r.height * ticks.length)));
      if (!live || live.tab !== tab) { clear(); live = { tab, home: tab.getAttribute("href") }; }
      if (live.i === i) return;
      live.i = i;
      tab.classList.add("is-scrub");
      tab.querySelectorAll(".bk-tip-p").forEach(p => { p.hidden = +p.dataset.i !== i; });
      tab.href = ticks[i].dataset.href;
    };
    rail.addEventListener("pointermove", e => { if (e.pointerType === "mouse" || press) pick(e.clientX, e.clientY); });
    rail.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") clear(); });
    // A press on a touch screen: the finger slides along the rail and the page under it opens on release.
    rail.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") return;
      press = e.pointerId;
      try { rail.releasePointerCapture(e.pointerId); } catch (_) {}
      pick(e.clientX, e.clientY);
    });
    rail.addEventListener("pointerup", e => {
      if (press !== e.pointerId) return;
      press = null;
      const go = live && live.tab.getAttribute("href");
      clear();
      if (go) { e.preventDefault(); location.hash = go.replace(/^#/, ""); }
    });
    rail.addEventListener("pointercancel", () => { press = null; clear(); });
    rail.addEventListener("click", e => { if (e.pointerType && e.pointerType !== "mouse") e.preventDefault(); });
  }
  // A page-local suggestion list stays open while its field scrolls out of view: it sits
  // under the sticky navigation (z-index 20 against 50), so scrolling back finds it still
  // there. It closes only when its field is no longer rendered. Shared by Settings, the
  // practice topics and both book fields.
  function dismissOccludedSearchSuggestions() {
    document.querySelectorAll('.set-find-list:not([hidden])').forEach(list => {
      const input = list.parentElement.querySelector('.set-find-input');
      if (!input) return;
      if (!input.getClientRects().length) {
        list.hidden = true;
        if (input.hasAttribute('aria-expanded')) input.setAttribute('aria-expanded', 'false');
        input.removeAttribute('aria-activedescendant');
      }
    });
  }
  let searchVisibilityFrame = 0;
  const scheduleSearchVisibility = () => {
    if (!searchVisibilityFrame) searchVisibilityFrame = requestAnimationFrame(() => {
      searchVisibilityFrame = 0;
      dismissOccludedSearchSuggestions();
    });
  };
  window.addEventListener('scroll', scheduleSearchVisibility, { passive: true, capture: true });
  window.addEventListener('resize', scheduleSearchVisibility, { passive: true });
  window.visualViewport?.addEventListener('resize', scheduleSearchVisibility, { passive: true });
  window.visualViewport?.addEventListener('scroll', scheduleSearchVisibility, { passive: true });


  // The card drawer: a card opened from a textbook page shows beside it (below it on a phone), so the
  // student never leaves the page.
  // The drawer's contents for a card, shared by the drawer and the Settings preview.
  function learnDrawerInnerHtml(id) {
    const e = BY_ID[id];
    if (!e) return "";
    const f = e.formula, sec = cardSections(e);
    const fig = ((window.MATH_DIAGRAMS || {})[id] || [])[0];
    return `<div class="lp-drawer-head">
          <div class="card-meta">${kindBadgeHtml(f)}${impBadgeHtml(f)}</div>
          <button type="button" class="lp-drawer-close" aria-label="Close the card">${uiIcon("close")}</button>
        </div>
        <div class="detail lp-preview">
          <div class="lp-preview-title"><h3 class="card-name"><a class="lp-preview-name" href="#/f/${id}" title="Open the full card">${f.name}</a></h3><span class="detail-actions">${starBtnHtml(id)}${addListBtnHtml(id)}</span></div>
          ${f.latex ? `<div class="formula-display detail-formula" data-latex="${escapeAttr(latexFor(f))}"></div>` : ""}
          ${leadBoxHtml(f)}
          <p class="card-desc detail-summary">${linkifyCards(f.descriptionLinked || f.description)}</p>
          ${fig ? `<div class="diagram detail-diagram">${fig}</div>` : ""}
          ${cardExplanationHtml(e, sec)}
        </div>`;
  }
  function openLearnDrawer(id) {
    const e = BY_ID[id], drawer = $content.querySelector(".lp-drawer");
    if (!e || !drawer) return;
    // The preview: what the card is (kind, tier), its name (which opens the full card, where the
    // examples, practice problems and links stay), its formula at full width, the one-line
    // summary and the first figure, then the explanation drawn exactly as on the card page.
    drawer.innerHTML = learnDrawerInnerHtml(id);
    drawer.hidden = false;
    drawer.scrollTop = 0;
    drawer.style.transform = "";
    wireDrawerSwipe(drawer);
    $content.querySelector(".lp-grid").classList.add("has-drawer");
    renderMath(drawer);
    wireProofToggles(drawer);
    fitBatch([...drawer.querySelectorAll(".formula-display[data-latex]")]);
    // The drawer itself takes the focus (Escape closes it), so no focus ring lands on the ×.
    drawer.tabIndex = -1;
    drawer.focus({ preventScroll: true });
  }
  // On a phone the drawer is a sheet at the bottom of the screen: swiping it down closes it
  // (owner, 2026-10-31). The sheet follows the finger only while its content is scrolled to the
  // top, so scrolling inside a long card still works.
  function wireDrawerSwipe(drawer) {
    if (drawer.dataset.swipe) return;
    drawer.dataset.swipe = "1";
    let y0 = null, dy = 0, t0 = 0;
    const sheet = () => window.matchMedia("(max-width: 900px)").matches;
    drawer.addEventListener("touchstart", e => {
      if (!sheet() || drawer.scrollTop > 0 || e.touches.length !== 1) { y0 = null; return; }
      y0 = e.touches[0].clientY; dy = 0; t0 = Date.now();
    }, { passive: true });
    drawer.addEventListener("touchmove", e => {
      if (y0 == null) return;
      dy = e.touches[0].clientY - y0;
      if (dy <= 0) { drawer.style.transform = ""; drawer.classList.remove("is-dragging"); return; }
      e.preventDefault();
      drawer.classList.add("is-dragging");
      drawer.style.transform = `translateY(${dy}px)`;
    }, { passive: false });
    const end = () => {
      if (y0 == null) return;
      y0 = null;
      drawer.classList.remove("is-dragging");
      const fast = dy > 40 && dy / Math.max(1, Date.now() - t0) > 0.5;
      drawer.classList.add("is-settling");
      if (dy > Math.min(120, drawer.offsetHeight / 3) || fast) {
        drawer.style.transform = `translateY(${drawer.offsetHeight}px)`;
        setTimeout(() => { drawer.classList.remove("is-settling"); drawer.style.transform = ""; closeLearnDrawer(); }, 200);
      } else {
        drawer.style.transform = "";
        setTimeout(() => drawer.classList.remove("is-settling"), 200);
      }
      dy = 0;
    };
    drawer.addEventListener("touchend", end);
    drawer.addEventListener("touchcancel", end);
  }
  function closeLearnDrawer() {
    const drawer = $content.querySelector(".lp-drawer");
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    drawer.innerHTML = "";
    $content.querySelector(".lp-grid").classList.remove("has-drawer");
  }

  // A textbook page's own events, delegated once on $content. js/textbooks.js handles its answers.
  $content.addEventListener("click", e => {
    if (!e.target.closest(".lesson-page")) return;
    if (e.target.closest(".lp-drawer-close")) { closeLearnDrawer(); return; }
    if (e.target.closest("[data-bk-top]")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: window.AppAccessibility.scrollBehavior() }); return; }
    // A card link on the page opens in the drawer instead of leaving the page, when Settings says so.
    const link = e.target.closest(".lp-main .card-link[data-card], .lp-preview .card-link[data-card]");
    if (link && state.lessonLinks !== "card" && BY_ID[link.dataset.card] && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      hideCardPreview();
      openLearnDrawer(link.dataset.card);
    }
  }, true);
  $content.addEventListener("keydown", e => {
    if (e.key === "Escape" && e.target.closest(".lp-drawer")) closeLearnDrawer();
  });

  // Study lists that match a search, built-in and the reader's own, by name, level, subject,
  // blurb and section titles. Generic words ("formulas", "list", "study") are ignored, so
  // "mathcounts formulas" finds the MATHCOUNTS routes. A hit is strong when every remaining
  // word is in the list's name, level, subject or kind.
  function listMatches(q) {
    const stop = /^(the|of|and|a|an|in|on|to|for|formula|formulas|card|cards|list|lists|study|studies|route|routes|all)$/;
    const toks = wordsOf(q.toLowerCase()).filter(t => t.length >= 2 && !stop.test(t));
    if (!toks.length) return [];
    const kindLabel = Object.fromEntries(app.LIST_KINDS);
    const hits = [];
    BUILTIN_LISTS.concat(app.lists.items).forEach(l => {
      if (!liveCount(l)) return;
      const head = [l.name, l.tier || "", l.subject || "", kindLabel[l.kind] || ""].join(" ").toLowerCase().replace(/amc ?(10|12)/g, "amc$1 amc");
      const hay = head + " " + [l.blurb || "", (l.sections || []).map(x => x.title).join(" ")].join(" ").toLowerCase();
      const inHead = toks.filter(t => head.indexOf(t) !== -1).length;
      const inHay = toks.filter(t => hay.indexOf(t) !== -1).length;
      if (inHay < toks.length) return;
      hits.push({ list: l, strong: inHead === toks.length, score: inHead * 10 + inHay });
    });
    hits.sort((a, b) => b.score - a.score || (a.list._i || 0) - (b.list._i || 0));
    return hits;
  }

  let archiveSearch;
  function problemSearch() {
    return archiveSearch ||= window.ProblemSearch.build(app.PROBLEM_DB, id => BY_ID[id].formula.name);
  }
  function problemMatches(query) {
    // Each word counts once, so repeating a word doesn't change the ranking or how many must match.
    const tokens = [...new Set(wordsOf(query.toLowerCase()).filter(t => t.length >= 2 && !/^(the|of|and|a|an|in|on|to|for)$/.test(t)))];
    return problemSearch().matches(tokens);
  }

  // A problem found by the words of its statement (owner, 2026-12-24; js/problem-text.js): at most three, and
  // only for a query of three telling words or more. They lead when the query quotes or closely describes a
  // problem; otherwise they stand after the first cards. The index loads with the first such query, which
  // is drawn again when it arrives, unless the reader has already moved down the results.
  let textLoad = null;
  function statementMatches(query, partial) {
    const T = window.ProblemText, none = { hits: [], lead: false };
    if (!T || new Set(T.tokens(query, wordsOf)).size < 3) return none;
    textLoad ||= Promise.all([
      window.AppAssets.loadAssets("problem-text"),
      new Promise(done => window.MathSemantic ? window.MathSemantic.load(done) : done())
    ]).then(() => { if (state.query.trim() && window.scrollY < 40) render(); }, () => { textLoad = null; });
    if (!window.MATH_PROBLEM_TEXT) return none;
    T.load(window.MATH_PROBLEM_TEXT);
    const all = T.rank(query, wordsOf, window.MathSemantic && window.MathSemantic.table()).filter(h => app.PROBLEM_BY_SLUG[h.slug]), top = all[0];
    if (!top || !(top.told >= 30 && top.part >= 0.5 || top.told >= 14 && top.part >= 0.7)) return none;
    return { hits: all.filter(h => h.score >= 0.85 * top.score && h.part >= 0.85 * top.part).slice(0, 3).map(h => app.PROBLEM_BY_SLUG[h.slug]),
      lead: top.told >= 30 || partial && top.told >= 20 && top.part >= 0.8 };
  }
  // The opening of a statement for its result: the text without figures or answer choices.
  function fillExcerpts(root) {
    root.querySelectorAll("[data-excerpt]").forEach(el => {
      const p = app.PROBLEM_BY_SLUG[el.dataset.excerpt];
      el.removeAttribute("data-excerpt");
      if (p) app.loadStatements(app.statementFile(p)).then(() => {
        const st = window.MATH_STATEMENTS?.[p.slug];
        if (!st || !el.isConnected) return;
        el.textContent = (typeof st === "string" ? st : st.s).replace(/@@[^@]*@@/g, " ").replace(/\n\(A\) [\s\S]*$/, "").replace(/\$\$([\s\S]*?)\$\$/g, (m, x) => /\\begin/.test(x) ? " \u2026 " : ` $${x.trim()}$ `).trim();
        renderMath(el.parentElement);   // typesets what is inside, so not the text's own element
      });
    });
  }

  // A query that names a problem by its reference, in any order and spelling: "amc10 a2025
  // problem 1", "2025 AMC 10A #1", "aime ii 2019 p 15", "2024 aime 1 problem 3". Letters and
  // digits glued together are split first ("amc10" -> "amc 10", "a2025" -> "a 2025"), then the
  // contest, its version (A or B, I or II, Fall), the year and the problem number are read off.
  // Returns null unless at least two of contest, year and number are named, so an ordinary
  // query ("area of a triangle", "2 circles") is never read as a reference.
  function parseProblemQuery(q) {
    const t = String(q).toLowerCase()
      .replace(/([a-z])(\d)/g, "$1 $2").replace(/(\d)([a-z])/g, "$1 $2")
      .split(/[\s,#.:;()\/-]+/).filter(Boolean);
    const out = { fam: null, ver: null, year: null, num: null, fall: false, rest: [] };
    const NUMWORD = /^(problem|problems|prob|p|no|number|num|q|question)$/;
    const isNum = x => /^\d{1,2}$/.test(x), aime = t.includes("aime"), dated = t.some(x => /^(19[5-9]\d|20\d\d)$/.test(x));
    for (let i = 0; i < t.length; i++) {
      const w = t[i], nx = t[i + 1];
      if (/^(19[5-9]\d|20\d\d)$/.test(w) && !out.year) { out.year = +w; continue; }
      if (w === "amc" && /^(8|10|12)$/.test(nx || "")) { out.fam = "AMC " + nx; i++; continue; }
      if (w === "aime") {
        out.fam = "AIME";
        // A version right after "aime": i / ii, or 1 / 2 when another number follows or it
        // is followed by a problem word ("aime 2 problem 5", "2024 aime 1 #3").
        if (nx === "i" || nx === "ii") { out.ver = nx.toUpperCase(); i++; }
        else if ((nx === "1" || nx === "2") && (t.slice(i + 2).some(x => /^\d{1,2}$/.test(x)) || NUMWORD.test(t[i + 2] || ""))) { out.ver = nx === "1" ? "I" : "II"; i++; }
        continue;
      }
      // A version after the year: "aime 2015 ii 7", and "aime 2015 2 7" when another number follows.
      if (aime && !out.ver && (w === "i" || w === "ii")) { out.ver = w.toUpperCase(); continue; }
      if (out.fam === "AIME" && !out.ver && !out.num && (w === "1" || w === "2") && t[i - 1] === String(out.year) && t.slice(i + 1).some(isNum)) { out.ver = w === "1" ? "I" : "II"; continue; }
      // "2015 10b 12": only the AMC has a paper named 10 or 12 with a letter.
      if (!out.fam && dated && !aime && /^(10|12)$/.test(w) && /^[ab]$/.test(nx || "")) { out.fam = "AMC " + w; out.ver = nx.toUpperCase(); i++; continue; }
      if (w === "hmmt") { out.fam = "HMMT"; continue; }
      if (w === "putnam") { out.fam = "Putnam"; continue; }
      if (w === "fall") { out.fall = true; continue; }
      if (NUMWORD.test(w) && /^\d{1,2}$/.test(nx || "")) { out.num = +nx; i++; continue; }
      if ((w === "a" || w === "b") && (out.fam || "").startsWith("AMC") === true && !out.ver) { out.ver = w.toUpperCase(); continue; }
      if ((w === "a" || w === "b") && !out.ver && t.some(x => x === "amc")) { out.ver = w.toUpperCase(); continue; }
      if (NUMWORD.test(w)) continue;
      if (/^\d{1,2}$/.test(w) && !out.num && +w >= 1 && +w <= 30) { out.num = +w; continue; }
      out.rest.push(w);
    }
    const named = [out.fam, out.year, out.num].filter(x => x != null).length;
    return named >= 2 ? out : null;
  }
  const CONTEST_QUERY_SHORT = { feb: "february", nov: "november", div: "division", alg: "algebra", combo: "combinatorics", geo: "geometry", nt: "number theory", cs: "computer science" };
  function contestQueryWords(text) {
    const words = famSlug(text.replace(/([a-z])(?=\d)|(\d)(?=[a-z])/gi, "$& ")).split("-");
    return words.filter(w => w && !/^(and|at|in|of|for|the|contest|competition|papers?|problems?|tests?|rounds?)$/.test(w))
      .flatMap(w => Object.hasOwn(CONTEST_QUERY_SHORT, w) ? CONTEST_QUERY_SHORT[w].split(" ") : w);
  }
  // Keep contest intent separate from the words that identify a particular paper.
  const contestDescriptor = /^(?:contests?|competitions?|tournaments?)$/;
  function contestSearchWords(text) {
    return contestQueryWords(text).filter(w => !contestDescriptor.test(w) &&
      !(w.length >= 6 && ["contest", "competition", "tournament"].some(d => levBounded(w, d, 1) <= 1)))
      .map(w => /^(maths|mathematical|mathematics)$/.test(w) ? "math" : w);
  }
  function contestAliasWords(family) {
    const { aka = [], statements } = contest(family);
    return [...new Set(contestSearchWords([family, "math", statements?.credit || "", ...aka].join(" ")))];
  }
  // `partial` also lets a number stand for the start of a longer one: "amc 1" for the AMC 10, "202" for 2022.
  function contestWordScorer(tokens, partial = false) {
    // Memoize by candidate word for this keystroke. Hundreds of papers reuse the same names.
    const cache = new Map();
    function cost(token, word) {
      if (word === token) return 0;
      if (partial && /^\d+$/.test(token) && /^\d+$/.test(word)) return word.startsWith(token) ? 1 : Infinity;
      if (/\d/.test(token + word) || /^[abi]+$/.test(token)) return Infinity;
      if (word.startsWith(token)) return 1;
      if (token.length < 3 || word.length < 3) return Infinity;
      const limit = Math.min(token.length, word.length) >= 8 ? 2 : 1;
      const distance = levBounded(token, word, limit);
      return distance <= limit ? 4 * distance : Infinity;
    }
    return (own, aliases = []) => {
      let total = 0;
      for (const token of tokens) {
        let costs = cache.get(token);
        if (!costs) cache.set(token, costs = new Map());
        const best = words => words.reduce((n, w) => {
          if (!costs.has(w)) costs.set(w, cost(token, w));
          return Math.min(n, costs.get(w));
        }, Infinity);
        const direct = best(own);
        total += direct === 0 ? 0 : Math.min(direct, best(aliases) + 0.25);
        if (!Number.isFinite(total)) break;
      }
      return total;
    };
  }
  let contestNamesForSearch;
  const contestQueryNames = () => contestNamesForSearch ||= [
    ...app.FAMILIES.filter(f => !/^(AMC |AIME$|Putnam$)/.test(f)).map(f => [f, [f]]),
    ...[...new Set(CONTESTS.flatMap(c => c.aka || []))].map(name => [name, contestNames(c => c.aka?.includes(name))])
  ].map(([name, families]) => ({ families, name: contestQueryWords(name).join(" ") }))
    .sort((a, b) => b.name.length - a.name.length);
  function parseContestYearQuery(q, number) {
    const words = contestQueryWords(number ? number.paper : q);
    const year = words.find(w => /^(19[5-9]\d|20\d\d)$/.test(w));
    if (!year && !number?.explicit) return null;
    const query = " " + words.filter(w => w !== year).join(" ") + " ";
    const match = contestQueryNames().find(({ name }) => query.includes(" " + name + " "));
    if (!match) return null;
    // Match round names and division qualifiers against the actual paper names.
    let remainder = query;
    for (const { name, families } of contestQueryNames()) {
      if (match.families.every(f => families.includes(f))) remainder = remainder.replace(" " + name + " ", " ");
    }
    const rest = remainder.trim().split(/\s+/).filter(Boolean);
    if (match.name === "ahsme" || match.name === "ajhsme") rest.push(match.name);
    return { families: match.families, year: year ? +year : null, num: number?.num, rest };
  }
  // The problems a parsed reference names, newest first; any leftover words ("2025 aime
  // geometry") then rank them by how many of those words each problem's text carries.
  function referencedProblems(r) {
    if (!r) return null;
    if (r.families) {
      return r.families.flatMap(fam => r.year ? app.DB_TREE[fam]?.[r.year] || [] : Object.values(app.DB_TREE[fam] || {}).flat()).filter(p => {
        if (r.num && p.num !== r.num) return false;
        const words = contestQueryWords(p.cname);
        return r.rest.every(word => words.includes(word));
      }).sort((a, b) => b.year - a.year || a.cname.localeCompare(b.cname) || a.num - b.num);
    }
    const hits = app.PROBLEM_DB.filter(p => {
      if (r.year && p.year !== r.year) return false;
      if (r.num && p.num !== r.num) return false;
      if (r.fam && !(p.fam === r.fam || (r.fam === "HMMT" && p.fam.startsWith("HMMT")))) return false;
      if (r.fall && !/^Fall\b/i.test(p.cname)) return false;
      if (r.ver) {
        const v = p.cname.match(/AMC\s*\d+\s*([AB])$/i) || p.cname.match(/AIME\s+(I{1,2})$/i);
        if (v && v[1].toUpperCase() !== r.ver) return false;
      }
      return true;
    });
    const rest = r.rest.filter(w => w.length >= 3 && !/^(the|and|for|amc|contest)$/.test(w));
    const scores = new Map(hits.map(p => [p, rest.length ? problemSearch().score(p, rest) : 0]));
    return hits.sort((a, b) => scores.get(b) - scores.get(a) || b.year - a.year || a.cname.localeCompare(b.cname) || a.num - b.num);
  }

  // The textbooks in the main search (owner, 2026-11-06 and 2026-12-23): lessons and chapters found by
  // their title, by what they teach and by their text (js/lesson-search.js). They come first when the
  // query says "lesson", "section" or "chapter"; otherwise at most three stand among the
  // cards (renderSearchResults orders them). A number ("A1.2.3", "A1.2", "geometry 2 lesson 4.1") finds
  // that lesson or chapter.
  const SECTION_CODE = /^\s*(?:[agnc][123]|k1)\.\d+(?:\.\d+)?\s*$/i;
  let lessonRows = null, lessonData = null;
  function lessonIndex() {
    if (lessonRows && lessonData === (window.MATH_LESSON_INDEX || null)) return lessonRows;
    lessonData = window.MATH_LESSON_INDEX || null;
    const row = (b, c, section, code, title, href) => ({ x: { b, c, section, code, title, href }, code, chapter: !section, title,
      cards: section ? sectionSummary(code).cards.filter(id => BY_ID[id]).map(id => ({ id, name: BY_ID[id].formula.name, keywords: BY_ID[id].formula.keywords || [] })) : [] });
    lessonRows = TEXTBOOKS.flatMap(b => b.chapters.flatMap(c => [
      row(b, c, null, c.id, c.title, textbookPage(c.id + ".0").href),
      ...c.sections.map(s => row(b, c, s, s.id, s.title, textbookPage(s.id).href))]));
    window.LessonSearch.build(lessonRows, lessonData);
    return lessonRows;
  }
  // What the lessons teach and say loads when the search box is first used. A search typed before it
  // arrives is drawn again, unless the reader has already moved down the results.
  let lessonLoad = null;
  function loadLessonIndex() {
    return lessonLoad ||= Promise.all([
      window.AppAssets.loadAssets("lesson-search"),
      new Promise(done => window.MathSemantic ? window.MathSemantic.load(done) : done())
    ]).then(() => { if (state.query.trim() && window.scrollY < 40) render(); }, () => { lessonLoad = null; });
  }
  // The word "lesson", slips included ("lession", "elssons").
  const LESSON_WORD = /^(?:lessons?|sections?|chapters?)$/;
  const asksLesson = w => LESSON_WORD.test(w) || w.length >= 5 && !/^less(?:e[nr]|ens)$/.test(w) && ["lesson", "lessons"].some(x => levBounded(w, x, 1) <= 1);
  function lessonByNumber(q) {
    const rows = lessonIndex(), find = code => rows.filter(r => r.code.toLowerCase() === code.toLowerCase()).map(r => ({ x: r.x }));
    if (SECTION_CODE.test(q)) return find(q.trim());
    const m = q.toLowerCase().match(/^\s*(algebra|geometry|number theory|combinatorics|counting)(?: (?:and|&) probability)?\s+(iii|ii|i|[123])\s*,?\s*(?:lesson|section|chapter|ch\.?)\s*(\d+(?:\.\d+)?)\s*$/);
    const one = q.toLowerCase().match(/^\s*calculus\s*,?\s*(?:lesson|section|chapter|ch\.?)\s*(\d+(?:\.\d+)?)\s*$/);
    if (one) return find(`k1.${one[1]}`);
    return m ? find(`${m[1][0]}${{ i: 1, ii: 2, iii: 3 }[m[2]] || m[2]}.${m[3]}`) : null;
  }
  function lessonMatches(q, cards, ask) {
    lessonIndex();
    loadLessonIndex();
    const expanded = q.split(/\s+/).map(w => ABBREV[w.toLowerCase()] || w).join(" "), SEM = window.MathSemantic;
    let vector = null;
    if (SEM && SEM.ready()) {
      const tokens = window.LessonSearch.content(expanded).flatMap(wordsOf);
      vector = SEM.encode(tokens.map(t => SEM.knows(t) ? t : correctToken(t) || t));
    }
    return window.LessonSearch.rank({ queries: expanded === q ? [q] : [expanded, q], cards: cards.map(e => e.formula.id), sure: namesQuery(cards[0], q), vector, ask });
  }
  // Topics and study lists found by meaning (owner, 2026-12-24), for a query that describes one without naming
  // it. Both compare the query with their own words as vectors from the card search's word table.
  let meaningRows = null;
  const nearness = (a, b) => { let n = 0; if (a && b) for (let i = 0; i < a.length; i++) n += a[i] * b[i]; return n; };
  function meaningOf(q) {
    const SEM = window.MathSemantic, tokens = window.LessonSearch.content(q).flatMap(wordsOf);
    if (!SEM || !SEM.ready() || new Set(tokens).size < 2) return null;
    if (!meaningRows) {
      const encode = text => SEM.encode(wordsOf(text)), name = id => window.PracticeTopics.label(app.TOPIC_NODES.get(id)?.name || "");
      meaningRows = {
        topics: [...app.TOPIC_NODES.values()].map(n => ({ n, own: encode(name(n.id)), wide: encode([name(n.id), name(n.id), name(n.parent), ...n.children.map(name)].join(" ")) })),
        lists: BUILTIN_LISTS.map(list => ({ list, own: encode([list.name, list.name, list.blurb || "", ...(list.sections || []).map(x => x.title || "")].join(" ")) }))
      };
    }
    return { vector: SEM.encode(tokens.map(t => SEM.knows(t) ? t : correctToken(t) || t)), ...meaningRows };
  }
  // Two signs together: the topic is the closest one in meaning, and the first card belongs to its branch.
  function topicByMeaning(q, card) {
    const m = meaningOf(q), home = card && app.TOPIC_NODES.get(window.MATH_TOPIC_HOMES?.[card.formula.id]);
    if (!m || !m.vector || !home) return null;
    let best = null;
    for (const t of m.topics) { const s = (nearness(m.vector, t.own) + nearness(m.vector, t.wide)) / 2; if (!best || s > best.s) best = { s, n: t.n }; }
    const holds = (a, b) => a.parent && app.topicPath(b.id).includes(a);
    return best.s >= 0.4 && (holds(best.n, home) || holds(home, best.n)) ? best.n : null;
  }
  function listByMeaning(q) {
    const m = meaningOf(q);
    if (!m || !m.vector) return null;
    // One clear winner only. Two lists about as close mean the query names a subject, not a list.
    const [best, next] = m.lists.map(l => ({ list: l.list, s: nearness(m.vector, l.own) })).sort((a, b) => b.s - a.s);
    // A route covers a whole subject at one level, so a described subject never means one route; its name finds it.
    return best.s >= 0.42 && best.s - next.s >= 0.05 && best.list.kind !== "route" && liveCount(best.list) ? best.list : null;
  }
  // Topics of the topic tree in the main search (owner, 2026-12-24): one, and only when the query is the
  // topic's own name or a clear part of it (PracticeTopics.find), or describes it (topicByMeaning). It stands
  // after the first cards and the best lesson. The word "topic" in the query asks for topics, and then up to
  // three lead. Each opens its problems.
  const asksTopic = w => /^topics?$/i.test(w);
  function topicMatches(q, ask) {
    const tree = window.MATH_TOPIC_TREE || [], words = q.split(/\s+/), find = text => window.PracticeTopics.find(tree, text, ask);
    let ids = find(q);
    if (!ids.length) ids = find(words.map(w => ABBREV[w.toLowerCase()] || w).join(" "));
    if (!ids.length) ids = find(words.map(w => correctToken(w.toLowerCase()) || w).join(" "));
    return ids.filter(id => app.TOPIC_NODES.has(id) && (!app.problemsReady || app.topicProblems(id).length)).slice(0, ask ? 3 : 1).map(id => app.TOPIC_NODES.get(id));
  }
  // A textbook named by its subject and volume ("Algebra II", "geometry 1", "number theory volume 3"),
  // or by its subject with the word book ("combinatorics textbook"), is a result of its own. So is "calculus", a book of one volume.
  function bookMatches(q) {
    const words = String(q).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
    const plain = words.replace(/\b(?:the|textbooks?|books?|volumes?|vol)\b/g, " ").replace(/\s+/g, " ").trim();
    if (plain === "calculus") return TEXTBOOKS.filter(b => b.id === plain);
    const m = plain.match(/^(algebra|geometry|number theory|(?:combinatorics|counting)(?: and probability)?)(?: (1|2|3|i|ii|iii))?$/);
    if (!m || !m[2] && plain === words) return [];
    const subject = m[1].replace(" theory", "-theory").replace(/^(?:combinatorics|counting).*/, "combinatorics");
    const volume = m[2] && ({ i: "1", ii: "2", iii: "3" }[m[2]] || m[2]);
    return TEXTBOOKS.filter(b => b.id.startsWith(subject) && (!volume || b.id.endsWith(volume)));
  }
  // Whether a card's name holds every word of the query, as typed or with its abbreviations written out.
  function namesQuery(e, query) {
    if (!e) return false;
    const stop = window.LessonSearch.stop, toks = q => wordsOf(q.split(/\s+/).filter(w => !stop.has(w.toLowerCase())).join(" "));
    const nw = new Set(wordsOf(String(e.formula.name).replace(/\$[^$]*\$/g, " ")));
    return [String(query), String(query).split(/\s+/).map(w => ABBREV[w.toLowerCase()] || w).join(" ")].some(q => {
      const t = toks(q);
      return t.length && t.every(x => nw.has(x) || [...nw].some(w => x.length >= 4 && w.startsWith(x)));
    });
  }
  // Where the last of the first eight cards that match the query in their name sits: a related contest follows it.
  function strongCardCount(sorted, query) {
    let n = 0;
    sorted.slice(0, 8).forEach((e, i) => { if (namesQuery(e, query)) n = i + 1; });
    return Math.max(1, n);
  }
  const learnCrumb = parts => `<span class="card-crumb">${parts.map(escapeAttr).join(" " + uiIcon("chevron-right") + " ")}</span>`;
  // The opening paragraph of a section, or of a chapter's first section, for its result card (the card clamps it).
  const lessonLead = x => sectionSummary((x.section || x.c.sections[0]).id).lead;

  // A problem as search lists it: its name, contest and year, and with "Problem results in
  // search" set to show them, the cards it uses and its strategy.
  function problemResultHtml(p, excerpt = false) {
    return `<a class="card card-result card-problem-result" href="#/problem/${p.slug}">
        <div class="card-head"><h4 class="card-name">${refShort(p.ref)}</h4><span class="card-tags"><span class="badge badge-problem">PROBLEM</span></span></div>
        <div class="card-meta"><span class="level-range">${escapeAttr(p.fam)} &middot; ${p.year}</span></div>
        ${excerpt ? `<p class="card-desc prob-excerpt" data-excerpt="${p.slug}"></p>` : ""}
        ${state.searchSpoilers === "on" ? `<div class="rs-box">${[["pattern", "Pattern"], ["method", "Method"], ["formula", "Formulas"]].map(([k, label]) => {
          const ids = p.cards.filter(id => BY_ID[id] && BY_ID[id].kind === k).slice(0, 3);
          return ids.length ? `<div class="rs-line"><span class="rs-k">${label}</span><span class="rs-v">${ids.map(id => BY_ID[id].formula.name).join(", ")}</span></div>` : "";
        }).join("")}</div>
        ${p.strategy ? `<p class="card-desc">${p.strategy}</p>` : ""}` : ""}
        <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
      </a>`;
  }
  function renderSearchResults() {
    // "section", "lesson" and "chapter" only steer the textbooks' sections to the front; the rest of the search runs
    // without them, so "power of a point lesson" lists the same cards as "power of a point".
    const numbered = lessonByNumber(state.query), askWords = state.query.split(/\s+/);
    const askLesson = !!numbered || askWords.some(w => asksLesson(w.toLowerCase())), askTopic = !askLesson && askWords.some(asksTopic);
    const query = askLesson || askTopic ? (askWords.filter(w => askTopic ? !asksTopic(w) : !asksLesson(w.toLowerCase())).join(" ").trim() || state.query) : state.query;
    // Everything is searched (formulas, methods, patterns, problems and study lists) and shown
    // as one list in order of relevance, each result labelled with its kind. The card search
    // ranks the cards; a study list that the query names outright leads; problems lead when
    // the query names a contest or a year, and otherwise follow the cards.
    // A query that names a problem by reference puts those problems first, ahead of anything
    // else; the word matches then follow in their usual place without repeating them.
    // When it names problems that exist, the loose word matches are left out: "2024 aime 1
    // problem 3" would otherwise pull in every problem whose text says "problem".
    const number = window.ProblemSearch.numberedReference(query);
    const ref = parseContestYearQuery(query, number) || parseProblemQuery(query);
    let named = referencedProblems(ref), numberedPapers = [];
    if (number && (number.explicit || ref?.year) && (!named?.length || (!ref?.fam && !ref?.families))) {
      numberedPapers = app.contestMatches(number.paper, true);
      if (numberedPapers.length) named = numberedPapers.flatMap(m => app.DB_TREE[m.fam][m.year].filter(p => p.cname === m.cname && p.num === number.num));
    }
    if (named && !named.length) named = null;
    const bookHits = bookMatches(query);
    if (bookHits.length) named = null;
    const precise = number && !bookHits.length && !askLesson && (numberedPapers.length ||
      named?.length && (ref?.families || ref?.fam) && ref.num === number.num);
    const { results, partial } = precise ? { results: [], partial: false } : searchFormulas(query);
    const sorted = sortEntries(results);
    const queryTokens = wordsOf(spellOperators(query.toLowerCase()));
    const partialNote = partial
      ? ` <em>(no formula matched every keyword, so these are the closest matches)</em>`
      : "";
    app.shownIds = sorted.map(e => e.formula.id);
    const quoted = named || precise || bookHits.length || askLesson || numberedPapers.length ? { hits: [], lead: false } : statementMatches(query, partial);
    const probs = named || (precise ? [] : problemMatches(query).filter(p => !quoted.hits.includes(p)));
    const listHits = precise ? [] : listMatches(query);
    const refy = !!named || /\b(19|20)\d\d\b|\b(aime|amc|hmmt|putnam|mathcounts)\b/i.test(query);
    // A reference that names a contest and a year but no problem number ("2025 AIME I",
    // "2023 amc10b") also gets the paper itself as a result, ahead of its problems, linking to
    // that paper on its contest page. "2025 AIME" names two papers and gets both.
    const papers = [];
    if (named && (ref?.fam || ref?.families) && ref.year && !ref.num) named.forEach(p => {
      let g = papers.find(x => x.cname === p.cname);
      if (!g) papers.push(g = { cname: p.cname, fam: p.fam, year: p.year, problems: [] });
      g.problems.push(p);
    });
    papers.sort((a, b) => a.cname.localeCompare(b.cname));
    if (!named && !askLesson && !bookHits.length) {
      for (const match of numberedPapers.length ? numberedPapers : app.contestMatches(query, true)) {
        const problems = app.DB_TREE[match.fam][match.year].filter(p => p.cname === match.cname);
        papers.push({ ...match, problems });
      }
    }
    // Lessons lead only when the query asks for one (owner, 2026-11-06): "power of a point lesson",
    // "circles chapter", or a number such as C2.5.3. Otherwise at most three stand among the cards.
    const lessonHits = numbered || (named || precise || bookHits.length ? [] : lessonMatches(query, sorted, askLesson));
    const topicHits = named || precise || bookHits.length || askLesson || numberedPapers.length ? [] : topicMatches(query, askTopic);
    const describes = !named && !precise && !bookHits.length && !askLesson && !askTopic && !numberedPapers.length && !quoted.lead && !refy;
    if (describes && !topicHits.length) { const t = topicByMeaning(query, sorted[0]); if (t && (!app.problemsReady || app.topicProblems(t.id).length)) topicHits.push(t); }
    const describedList = describes && !listHits.some(l => l.strong) ? listByMeaning(query) : null;
    const items = [];
    const relatedContest = !named && !/\b(contests?|competitions?|tournaments?)\b/i.test(query)
      && sorted.length && !partial && !refy;
    if (!relatedContest) papers.forEach(c => items.push({ contest: c }));
    if (named) named.forEach(p => items.push({ problem: p }));
    bookHits.forEach(b => items.push({ book: b }));
    if (askLesson) lessonHits.forEach(h => items.push({ lesson: h.x, cardId: h.cardId }));
    // Many lists can answer one word ("probability"): beside lessons, two lead and the rest come later.
    const leadLists = listHits.filter(h => h.strong), later = askLesson ? leadLists : lessonHits.length ? leadLists.splice(2) : [];
    if (!askLesson) leadLists.forEach(h => items.push({ list: h.list }));
    if (refy && !named) probs.forEach(p => items.push({ problem: p }));
    // Lessons are a second tier (owner, 2026-11-07): the best one follows the card or two that the query
    // names, and the others come three cards later, so a lesson is in sight and the cards still lead
    // (owner, 2026-12-23).
    const lessonAt = askLesson ? 0 : Math.min(namesQuery(sorted[0], query) && namesQuery(sorted[1], query) && !leadLists.length ? 2 : 1, sorted.length);
    const [bestLesson, ...moreLessons] = askLesson ? [] : lessonHits, moreAt = Math.min(lessonAt + 3, sorted.length);
    const cards = (from, to) => sorted.slice(from, to).forEach(e => items.push({ entry: e }));
    const lesson = h => items.push({ lesson: h.x, cardId: h.cardId });
    cards(0, lessonAt);
    if (bestLesson) lesson(bestLesson);
    later.forEach(h => items.push({ list: h.list }));
    cards(lessonAt, moreAt);
    moreLessons.forEach(lesson);
    cards(moreAt);
    if (relatedContest) items.splice(strongCardCount(sorted, query), 0, ...papers.map(contest => ({ contest })));
    if (!refy) probs.forEach(p => items.push({ problem: p }));
    listHits.filter(h => !h.strong && h.list !== describedList).forEach(h => items.push({ list: h.list }));
    items.splice(askTopic ? 0 : Math.min(4, items.length), 0, ...topicHits.map(topic => ({ topic })));
    if (describedList) items.splice(Math.min(5, items.length), 0, { list: describedList });
    items.splice(quoted.lead ? 0 : Math.min(6, items.length), 0, ...quoted.hits.map(p => ({ problem: p, excerpt: true })));
    const n = { formula: 0, method: 0, pattern: 0 };
    sorted.forEach(e => n[e.kind]++);
    const counts = [[n.formula, "formula", "formulas"], [n.method, "method", "methods"], [n.pattern, "pattern", "patterns"],
      [bookHits.length, "book", "books"], [lessonHits.length, "section", "sections"], [topicHits.length, "topic", "topics"], [papers.length, "contest", "contests"], [probs.length + quoted.hits.length, "problem", "problems"], [listHits.length + (describedList && !listHits.some(h => h.list === describedList) ? 1 : 0), "study list", "study lists"]]
      .filter(c => c[0]).map(c => `${c[0].toLocaleString("en-US")} ${c[0] === 1 ? c[1] : c[2]}`).join(" &middot; ");
    const total = items.length;
    const kindLabel = Object.fromEntries(app.LIST_KINDS);
    const PAGE = 24;
    const itemHtml = it => {
      if (it.entry) return cardHtml(it.entry, true, queryTokens);
      if (it.book) {
        // A book lists its first four chapters, then how many more, then its line.
        const b = it.book, chs = b.chapters;
        const rows = chs.slice(0, 4).map(c => `<div class="rs-line"><span class="rs-v">${escapeAttr(c.title)}</span><span class="rs-n">${escapeAttr(c.id)}</span></div>`).join("")
          + `<div class="rs-line rs-more-line">+ ${chs.length - 4} more chapters</div>`;
        return `<a class="card card-result card-lesson-result" href="${Textbooks.contentsHash(b)}">
            <div class="card-head"><h4 class="card-name">${escapeAttr(b.title)}</h4><span class="card-tags"><span class="badge badge-lesson">BOOK</span></span></div>
            <div class="card-meta">${learnCrumb(["Textbooks", b.title])}</div>
            <div class="rs-box">${rows}</div>
            <p class="card-desc">${escapeAttr(b.subtitle)}.</p>
            <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
          </a>`;
      }
      if (it.lesson) {
        const x = it.lesson, taught = x.section ? sectionSummary(x.code).cards.slice() : [];
        // The card that answers the query is named first.
        if (taught.includes(it.cardId)) taught.unshift(...taught.splice(taught.indexOf(it.cardId), 1));
        // A chapter lists its first four sections and how many more; a section names its chapter and
        // the first cards it teaches.
        let inner;
        if (x.section) {
          inner = `<div class="rs-line"><span class="rs-k">Chapter</span><span class="rs-v">${mathHtml(x.c.title)}</span></div>`
            + (taught.length ? `<div class="rs-line"><span class="rs-k">Cards</span><span class="rs-v">${taught.slice(0, 3).map(id => BY_ID[id].formula.name).join(", ")}</span></div>` : "");
        } else {
          const ls = x.c.sections;
          inner = ls.slice(0, 4).map(l => `<div class="rs-line"><span class="rs-v">${mathHtml(l.title)}</span></div>`).join("")
            + (ls.length > 4 ? `<div class="rs-line rs-more-line">+ ${ls.length - 4} more section${ls.length > 5 ? "s" : ""}</div>` : "");
        }
        return `<a class="card card-result card-lesson-result" href="${x.href}">
            <div class="card-head"><h4 class="card-name">${mathHtml(x.title)}</h4><span class="card-tags"><span class="badge badge-lesson">${x.section ? "SECTION" : "CHAPTER"}</span></span></div>
            <div class="card-meta">${learnCrumb([x.b.title, x.code])}</div>
            <div class="rs-box">${inner}</div>
            <p class="card-desc">${mathHtml(lessonLead(x))}</p>
            <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
          </a>`;
      }
      if (it.topic) {
        // A topic lists its first four subtopics with their numbers of problems, then its own figures.
        const t = it.topic, kids = t.children.map(id => app.TOPIC_NODES.get(id)), count = id => app.problemsReady ? app.topicProblems(id).length : 0;
        const rows = kids.slice(0, 4).map(k => `<div class="rs-line"><span class="rs-v">${app.topicHtml(k)}</span>${count(k.id) ? `<span class="rs-n">${count(k.id).toLocaleString("en-US")}</span>` : ""}</div>`).join("")
          + (kids.length > 4 ? `<div class="rs-line rs-more-line">+ ${kids.length - 4} more topic${kids.length > 5 ? "s" : ""}</div>` : "");
        return `<a class="card card-result card-topic-result" href="${app.topicHash(t.id)}">
            <div class="card-head"><h4 class="card-name">${app.topicHtml(t)}</h4><span class="card-tags"><span class="badge badge-problem">TOPIC</span></span></div>
            <div class="card-meta">${learnCrumb(t.parent ? app.topicPath(t.id).slice(0, -1).map(n => window.PracticeTopics.label(n.name)) : ["Topics"])}</div>
            ${rows ? `<div class="rs-box">${rows}</div>` : ""}
            ${app.problemsReady ? topicStatsHtml(app.topicProblems(t.id), kids.length > 0) : ""}
            <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
          </a>`;
      }
      if (it.contest) {
        const c = it.contest, subj = {};
        c.problems.forEach(p => p.subjects.forEach(sid => { subj[sid] = (subj[sid] || 0) + 1; }));
        const rows = Object.entries(subj).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 4);
        return `<a class="card card-result card-contest-result" href="#/problems/${famSlug(c.fam)}/${c.year}/${paperSlug(c.cname)}">
            <div class="card-head"><h4 class="card-name">${escapeAttr(/^\d{4}\b/.test(c.cname) ? c.cname : c.year + " " + c.cname)}</h4><span class="card-tags"><span class="badge badge-contest">CONTEST</span></span></div>
            <div class="card-meta"><span class="level-range">${escapeAttr(c.fam)} &middot; ${c.problems.length} problem${c.problems.length === 1 ? "" : "s"}</span></div>
            ${rows.length ? `<div class="rs-box">${rows.map(([sid, k]) => `<div class="rs-line"><span class="rs-v">${escapeAttr(SUBJECT_LABELS[sid] || sid)}</span><span class="rs-n">${k}</span></div>`).join("")}</div>` : ""}
            <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
          </a>`;
      }
      if (it.problem) return problemResultHtml(it.problem, it.excerpt);
      const l = it.list;
      return `<a class="card card-result card-list-result" href="#/list/${l.id}">
          <div class="card-head"><h4 class="card-name">${escapeAttr(l.name)}</h4><span class="card-tags"><span class="badge badge-list">LIST</span></span></div>
          <div class="card-meta"><span class="level-range">${l.builtinSet ? (kindLabel[l.kind] || "Study list") : "Your list"} &middot; ${liveCount(l)} cards</span></div>
          ${(l.sections || []).length ? `<div class="rs-box">${l.sections.slice(0, 4).map(x => `<div class="rs-line"><span class="rs-v">${escapeAttr(x.title || l.name)}</span><span class="rs-n">${x.ids.length}</span></div>`).join("")}${l.sections.length > 4 ? `<div class="rs-line rs-more-line">+ ${l.sections.length - 4} more section${l.sections.length > 5 ? "s" : ""}</div>` : ""}</div>`
            : `<div class="rs-box">${liveIds(l).slice(0, 4).map(id => `<div class="rs-line"><span class="rs-v">${BY_ID[id].formula.name}</span></div>`).join("")}</div>`}
          ${l.blurb ? (l.builtinSet ? `<p class="card-desc">${escapeAttr(l.blurb)}</p>`
            : `<div class="card-desc" data-description-formatted>${app.listDescriptionHtml(l.blurb)}</div>`) : ""}
          <div class="more-hint">Open ${uiIcon("chevron-right")}</div>
        </a>`;
    };
    const parts = [];
    parts.push(`<h1 class="results-meta"><strong>${total.toLocaleString("en-US")}</strong> result${total === 1 ? "" : "s"} for &ldquo;<strong>${escapeAttr(state.query.trim())}</strong>&rdquo;${counts ? ` <span class="rm-kinds">${counts}</span>` : ""}${partialNote}</h1>`);
    if (precise && !named && numberedPapers.length) parts.push(`<p class="practice-panel-intro">No problem #${number.num} appears in the matching papers.</p>`);
    const moreLabel = n => { const k = Math.min(PAGE, n); return `Show ${k} more result${k === 1 ? "" : "s"}`; };
    if (!total) {
      parts.push(`<div class="empty-state"><div class="big">${uiIcon("empty")}</div>No matches. Try broader keywords, such as &ldquo;area&rdquo;, &ldquo;mod&rdquo;, &ldquo;roots&rdquo;, a contest like &ldquo;2024 AIME&rdquo;, or a few words from a problem.</div>`);
    } else {
      parts.push(`<div class="cards search-results">${items.slice(0, PAGE).map(itemHtml).join("")}</div>`);
      if (total > PAGE) parts.push(`<button type="button" class="show-more-btn rs-more">${moreLabel(total - PAGE)}</button>`);
    }
    $content.innerHTML = parts.join("");
    fillExcerpts($content);
    let shown = PAGE;
    const moreBtn = $content.querySelector(".rs-more");
    const resultsList = $content.querySelector(".search-results");
    if (moreBtn) moreBtn.addEventListener("click", event => {
      const first = resultsList.children.length;
      resultsList.insertAdjacentHTML("beforeend", items.slice(shown, shown + PAGE).map(itemHtml).join(""));
      for (const card of [...resultsList.children].slice(first)) card.dataset.math = "0";
      shown += PAGE;
      if (shown >= total) moreBtn.remove();
      else moreBtn.textContent = moreLabel(total - shown);
      fitCardFormulas($content);
      if (event.detail === 0) {
        const card = resultsList.children[first];
        (card.matches("a") ? card : card.querySelector(".card-name a"))?.focus();
      }
    });
    // Results are typeset as they near the screen (the observer in fitCardFormulas), not all at
    // once: typesetting every result, hidden "Show more" pages included, was most of the time a
    // search took, and it held the page still while typing (owner, 2026-11-22).
    renderMath($content, true);
  }

  return {
    TEXTBOOKS, textbookPage, sectionSummary, textbookSections, textbookProblems, textbookShelfHtml, wireShelfMore,
    renderTextbook, wireLearnRail, learnDrawerInnerHtml, contestSearchWords, contestAliasWords, contestWordScorer,
    loadLessonIndex, bookMatches, problemResultHtml, renderSearchResults
  };
};
