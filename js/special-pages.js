// Special pages, the special: commands of the search box, and the suggestions under it.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppSpecialPages = function (app) {
  const {
    SECTIONS, uiIcon, tierKey, bookOf, $content, $search, ALL, BY_ID, goHash, MERGED_IDS, getList, BUILTIN_LISTS,
    liveIds, openSearch, levBounded, searchFormulas, problemCount, browseOrder, renderMath, refShort, famSlug,
    problemDifficulty, loadProblems, famCount, readRecent, escapeAttr, alphaKey, recentRowsHtml, hasMockAnswer,
    TEXTBOOKS, textbookSections, textbookProblems, bookMatches, hasProblemStatement, TOPIC_NODES, TOPIC_ROOTS,
    topicPath, topicHtml, topicProblems, topicHash, ctGroupsOf, contestMatches, clearSearch
  } = app;

  // ---------- Special pages ----------
  // Wikipedia-style commands. Type "Special:Random" in the search box or the box on the Settings
  // page and press Enter, or open #/special/random directly. A command either jumps somewhere
  // (a random card, a search) or is a page of its own (every card A to Z, what links here).
  // Names match case-insensitively and ignore spaces, so "special:random problem" works too.
  const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];
  const plainName = n => (n || "").replace(/\$[^$]*\$/g, m => m.replace(/[\\${}^_]/g, "")).toLowerCase();
  function sectionMatches(e, arg) {
    const a = arg.toLowerCase().replace(/[^a-z]/g, "");
    const t = (e.section.title + " " + e.section.id).toLowerCase().replace(/[^a-z ]/g, "");
    return t.split(" ").some(w => w && w.startsWith(a)) || t.replace(/ /g, "").startsWith(a) ||
      ((e.formula.subject || "").replace(/-/g, "").startsWith(a));
  }
  // A card from a typed name or id: the exact id, then an exact name, then a name containing it.
  function cardFromArg(arg) {
    const a = (arg || "").trim().toLowerCase();
    if (!a) return null;
    if (BY_ID[a]) return BY_ID[a];
    return ALL.find(e => plainName(e.formula.name) === a) || ALL.find(e => plainName(e.formula.name).includes(a)) || null;
  }
  // Incoming [[links]], computed once: id -> ids of the cards whose write-ups link to it.
  let backlinks = null;
  function getBacklinks() {
    if (backlinks) return backlinks;
    backlinks = {};
    const D = window.MATH_DETAILS || {};
    Object.keys(D).forEach(src => {
      const seen = new Set();
      for (const m of String(D[src]).matchAll(/\[\[([\w-]+)(?:\|[^\]]*)?\]\]/g)) {
        const to = m[1];
        if (to === src || seen.has(to) || !BY_ID[to]) continue;
        seen.add(to);
        (backlinks[to] = backlinks[to] || []).push(src);
      }
    });
    return backlinks;
  }
  const specialHref = (name, arg) => "#/special/" + name.toLowerCase() + (arg ? "/" + encodeURIComponent(arg) : "");
  const cardLinks = entries => `<ul class="wiki-list">${entries
    .slice().sort((a, b) => plainName(a.formula.name).localeCompare(plainName(b.formula.name)))
    .map(e => `<li><a href="#/f/${e.formula.id}">${e.formula.name}</a></li>`).join("")}</ul>`;
  // A long list is laid out like the wiki index: one heading per letter, "#" first, with a row
  // of letters at the top that jumps to each heading.
  const cardIndex = entries => {
    const buckets = new Map();
    entries.forEach(e => { const k = alphaKey(e.formula.name); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(e); });
    const keys = [...buckets.keys()].sort((a, b) => a === "#" ? -1 : b === "#" ? 1 : a.localeCompare(b));
    return `<nav class="letter-jump" aria-label="Jump to a letter">${keys.map(k => `<button type="button" data-jump="special-${k === "#" ? "num" : k}">${k}</button>`).join("")}</nav>` +
      keys.map(k => `<section class="wiki-letter" id="special-${k === "#" ? "num" : k}"><h3>${k}</h3>${cardLinks(buckets.get(k))}</section>`).join("");
  };
  // Filters typed after Browse or Random, in any order, separated by "/" or spaces: a kind
  // (formula, method, pattern), a subject (geometry, algebra, number theory, counting, proof),
  // a contest tier (AMC, AIME Early, AIME Late, Olympiad), a level tag (MATHCOUNTS, AMC 10, AMC 12,
  // AIME) or an importance within its subsection (high, medium, low, lower, lowest).
  const FILTER_WORDS = {
    kind: { formula: "formula", formulas: "formula", method: "method", methods: "method", pattern: "pattern", patterns: "pattern" },
    subject: { geometry: "geometry", geo: "geometry", algebra: "algebra", alg: "algebra", numbertheory: "number-theory", nt: "number-theory",
      counting: "counting", countingprobability: "counting", probability: "counting", combinatorics: "counting", proof: "proof", proofs: "proof", proofmethods: "proof" },
    tier: { amc: "amc", aimeearly: "aime-early", early: "aime-early", aimelate: "aime-late", late: "aime-late", olympiad: "olympiad", oly: "olympiad" },
    importance: { high: "high", medium: "medium", med: "medium", low: "low", lower: "lower", lowest: "lowest" }
  };
  const SUBJECT_NAMES = { geometry: "Geometry", algebra: "Algebra", "number-theory": "Number Theory", counting: "Counting & Probability", proof: "Proof" };
  const subjectOf = e => e.formula.subject || e.section.id;
  function parseFilters(arg) {
    const f = { unknown: [] };
    const key = w => w.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]/g, "");
    const take = w => {
      const k = key(w);
      if (!k) return true;
      for (const dim of Object.keys(FILTER_WORDS)) if (FILTER_WORDS[dim][k]) { f[dim] = FILTER_WORDS[dim][k]; return true; }
      return false;
    };
    String(arg || "").split("/").forEach(part => {
      // "Number Theory" and "AMC 10" are one filter; "method geometry" is two.
      if (take(part)) return;
      const words = part.trim().split(/\s+/);
      for (let i = 0; i < words.length; i++) {
        if (i + 1 < words.length && take(words[i] + words[i + 1])) { i++; continue; }
        if (!take(words[i])) f.unknown.push(words[i]);
      }
    });
    return f;
  }
  const passesFilters = (e, f) => (!f.kind || e.kind === f.kind) && (!f.subject || subjectOf(e) === f.subject) &&
    (!f.tier || tierKey(e.formula) === f.tier) && (!f.importance || e.formula.importance === f.importance);
  function filterTitle(f) {
    const kind = f.kind ? f.kind.charAt(0).toUpperCase() + f.kind.slice(1) + "s" : "Cards";
    const TIER_NAMES = { "amc": "AMC", "aime-early": "AIME Early", "aime-late": "AIME Late", "olympiad": "Olympiad" };
    return [f.tier ? TIER_NAMES[f.tier] : "", f.importance ? f.importance.charAt(0).toUpperCase() + f.importance.slice(1) + "-importance" : "",
      f.subject ? SUBJECT_NAMES[f.subject] : "", f.subject || f.importance || f.tier ? kind.toLowerCase() : kind].filter(Boolean).join(" ");
  }
  const filterHelp = `<p class="special-note">Combine any of these, in any order, separated by slashes: a kind (Formula, Method, Pattern), a subject (Geometry, Algebra, Number Theory, Counting, Proof), a contest tier (AMC, AIME Early, AIME Late, Olympiad), or an importance within its subsection (High, Medium, Low, Lower, Lowest). For example, Special:Browse/Method/Geometry or Special:Browse/Pattern/AIME Late.</p>`;
  const problemLinks = probs => `<ul class="wiki-list">${probs.slice().sort((a, b) => b.year - a.year || a.ref.localeCompare(b.ref, undefined, { numeric: true }))
    .map(p => `<li><a href="#/problem/${p.slug}">${refShort(p.ref)}</a></li>`).join("")}</ul>`;
  // Filter the contest first, then split its Elo span. Any remains an unfiltered uniform draw.
  function randomProblemTo(arg) {
    const m = String(arg || "").match(/^(?:(.*?)\/)?(very[- ]easy|easy|medium|hard|very[- ]hard)$/i);
    const a = resolveContest(m ? (m[1] || "") : arg), band = m ? m[2].toLowerCase().replace(/ /g, "-") : "";
    const family = app.FAMILIES.find(f => normKey(f) === a);
    // Exact family matching also includes AJHSME in AMC 8; paper/year command arguments still work.
    const pool = app.PROBLEM_DB.filter(p => !a || (family ? p.fam === family : normKey(p.ref).includes(a)));
    const chosen = problemDifficulty.pick(pool, band);
    return chosen ? "#/problem/" + chosen.slug : null;
  }
  function randomStarredTo() {
    const l = app.lists.items.find(x => x.id === "starred");
    const ids = (l ? l.ids : []).filter(id => BY_ID[id]);
    return ids.length ? "#/f/" + pickOne(ids) : null;
  }
  // A topic of the tree from a typed id or name: the exact id, an exact name, then the closest name.
  const topicList = () => [...TOPIC_NODES.values()];
  const topicPlain = n => plainName(n.name);
  function topicFromArg(arg) {
    const a = String(arg || "").trim(), k = a.toLowerCase();
    if (!a) return null;
    if (TOPIC_NODES.has(a)) return TOPIC_NODES.get(a);
    return topicList().find(n => topicPlain(n) === k) || rankBy(a, topicList(), topicPlain, 1)[0] || null;
  }
  function bookFromArg(arg) {
    const a = String(arg || "").trim(), k = normKey(a);
    if (!a) return null;
    return TEXTBOOKS.find(b => b.id === a || normKey(b.title) === k) || bookMatches(a)[0] || rankBy(a, TEXTBOOKS, b => b.title, 1)[0] || null;
  }
  const COMMANDS = [
    { name: "Random", arg: "filters", example: "Special:Random/Method/Geometry",
      desc: "Open a random card. Add a kind, subject, contest tier, or importance to narrow it, in any order; or add Problem (then a contest, and a difficulty from Very easy to Very hard) for a random practice problem, or Starred for a random starred card.",
      go: arg => {
        // Special:Random/Problem[/contest[/difficulty]] and Special:Random/Starred reach the problem
        // database and the Starred list through the same command.
        const sp = String(arg || "").match(/^(problem|starred)(?:\/(.*))?$/i);
        if (sp) return sp[1].toLowerCase() === "problem" ? randomProblemTo(sp[2] || "") : randomStarredTo();
        const f = parseFilters(arg);
        // Anything the filters do not recognize falls back to the older section match.
        const pool = !arg ? ALL : f.unknown.length ? ALL.filter(e => sectionMatches(e, arg)) : ALL.filter(e => passesFilters(e, f));
        return pool.length ? "#/f/" + pickOne(pool).formula.id : null; } },
    { name: "Browse", arg: "filters", example: "Special:Browse/Pattern/Geometry",
      desc: "Every card of one kind, subject, contest tier, or importance, A to Z. Combine filters in any order.",
      page: arg => {
        const f = parseFilters(arg);
        if (!arg) return { title: "Browse", body: filterHelp };
        const hits = ALL.filter(e => passesFilters(e, f));
        const unknown = f.unknown.length ? `<p class="special-note">Not a filter, so ignored: <b>${escapeAttr(f.unknown.join(", "))}</b>.</p>` : "";
        return { title: filterTitle(f),
          body: unknown + `<p class="special-note">${hits.length} card${hits.length === 1 ? "" : "s"}.</p>` + (hits.length > 40 ? cardIndex(hits) : hits.length ? cardLinks(browseOrder(hits)) : filterHelp) };
      } },
    { name: "RandomProblem", hidden: true, arg: "contest", example: "Special:Random/Problem/AIME",
      desc: "Open a random practice problem, optionally from one contest.",
      go: arg => randomProblemTo(arg) },
    { name: "RandomStarred", hidden: true, example: "Special:Random/Starred",
      desc: "Open a random card from your Starred list.",
      go: () => randomStarredTo() },
    { name: "Contest", arg: "contest", example: "Special:Contest/HMMT February Geometry 2025",
      desc: "Open a contest's page: its latest year, or the year and paper you name. Names match the way Practice's contest finder does (\"amc10a 2023\", \"hmmt feb geom\").",
      go: arg => { if (!String(arg || "").trim()) return "#/practice"; const m = contestMatches(arg); return m.length ? m[0].href : null; } },
    { name: "Topic", arg: "topic", example: "Special:Topic/Power of a point",
      desc: "Open a topic of the topic tree, with every problem filed under it and the cards that live there.",
      go: arg => { if (!String(arg || "").trim()) return "#/browse/topics"; const n = topicFromArg(arg); return n ? topicHash(n.id) : null; } },
    { name: "Book", arg: "book", example: "Special:Book/Geometry II",
      desc: "Open one of the Learn textbooks.",
      go: arg => { if (!String(arg || "").trim()) return "#/learn"; const b = bookFromArg(arg); return b ? Textbooks.contentsHash(b) : null; } },
    { name: "WhatLinksHere", arg: "card", example: "Special:WhatLinksHere/Ceva's Theorem",
      desc: "Every card whose explanation links to a given card.",
      page: arg => {
        const e = cardFromArg(arg);
        if (!e) return { title: "What links here", body: `<p class="special-note">No card matches <b>${escapeAttr(arg || "")}</b>. Give a card's name or id, as in Special:WhatLinksHere/Ceva's Theorem.</p>` };
        const from = (getBacklinks()[e.formula.id] || []).map(id => BY_ID[id]);
        return { title: `What links to ${e.formula.name}`,
          body: `<p class="special-note">${from.length} card${from.length === 1 ? "" : "s"} link to <a href="#/f/${e.formula.id}">${e.formula.name}</a> in their explanations.</p>` + (from.length ? cardLinks(from) : "") };
      } },
    { name: "ProblemsUsing", arg: "card", example: "Special:ProblemsUsing/Power of a Point",
      desc: "Every practice problem tagged with a given card.",
      page: arg => {
        const e = cardFromArg(arg);
        if (!e) return { title: "Problems using a card", body: `<p class="special-note">No card matches <b>${escapeAttr(arg || "")}</b>. Give a card's name or id, as in Special:ProblemsUsing/Power of a Point.</p>` };
        const probs = app.PROBLEMS_BY_CARD[e.formula.id] || [];
        return { title: `Problems using ${e.formula.name}`,
          body: `<p class="special-note">${probs.length} problem${probs.length === 1 ? " is" : "s are"} tagged with <a href="#/f/${e.formula.id}">${e.formula.name}</a>.</p>` + (probs.length ? problemLinks(probs) : "") };
      } },
    { name: "Unclassified", example: "Special:Unclassified",
      desc: "Practice problems still waiting for a pattern, a method, or any card at all.",
      page: () => {
        const kinds = p => new Set(p.cards.map(id => BY_ID[id].kind));
        const none = app.PROBLEM_DB.filter(p => !p.cards.length);
        const noMethod = app.PROBLEM_DB.filter(p => p.cards.length && !kinds(p).has("method")).length;
        const noPattern = app.PROBLEM_DB.filter(p => p.cards.length && !kinds(p).has("pattern")).length;
        return { title: "Unclassified problems",
          body: `<p class="special-note">Problems are classified only where a card honestly fits, so these gaps are flagged rather than filled. ${noMethod} tagged problems have no method yet, and ${noPattern} have no pattern.</p>` +
            `<h3 class="st-head">No card fits yet (${none.length})</h3>` + (none.length ? problemLinks(none) : `<p class="special-note">None.</p>`) };
      } },
    { name: "Recent", example: "Special:Recent",
      desc: "The cards and problems you opened most recently in this browser.",
      page: () => {
        const rows = recentRowsHtml(30);
        return { title: "Recently opened", body: rows ? `<div class="recent-list special-recent">${rows}</div>` : `<p class="special-note">Nothing opened yet in this browser.</p>` };
      } },
    { name: "NewCards", example: "Special:NewCards",
      desc: "The cards added in the latest batch of new cards, in the order they were written. Special:NewCards/All lists every batch, newest first.",
      page: arg => {
        const batches = (window.NEW_CARD_BATCHES || []).slice().reverse();
        if (!batches.length) return { title: "New cards", body: `<p class="special-note">No batches recorded yet.</p>` };
        const all = /^all$/i.test(String(arg || "").trim());
        const rows = b => `<ul class="wiki-list newcards-list">${b.ids.map(id => BY_ID[MERGED_IDS[id] || id]).filter(Boolean).map(e =>
          `<li><span><a href="#/f/${e.formula.id}">${e.formula.name}</a> <span class="newcards-meta">${e.kind.charAt(0).toUpperCase() + e.kind.slice(1)} &middot; ${SUBJECT_NAMES[subjectOf(e)] || ""} &middot; ${e.subsection.title}</span></span></li>`).join("")}</ul>`;
        const block = b => `<h3 class="st-head">${escapeAttr(b.label)} (${b.date}, ${b.ids.length} card${b.ids.length === 1 ? "" : "s"})</h3>` + rows(b);
        return all
          ? { title: "New cards, every batch", body: `<p class="special-note">${batches.length} batch${batches.length === 1 ? "" : "es"}, newest first.</p>` + batches.map(block).join("") }
          : { title: "New cards", body: `<p class="special-note">The latest batch. <a href="${specialHref("NewCards", "All")}">Every batch</a>.</p>` + block(batches[0]) };
      } },
    // Special:AllPages was its name until 2026-12-12; the old name still opens it (formerNames).
    { name: "AllCards", formerNames: ["allpages"], example: "Special:AllCards",
      desc: "Every card in the library, A to Z.",
      page: () => ({ title: "All cards", body: `<p class="special-note">${ALL.length} cards, A to Z.</p>` + cardIndex(ALL) }) },
    { name: "LonelyPages", example: "Special:LonelyPages",
      desc: "Cards that no other card's explanation links to.",
      page: () => { const bl = getBacklinks(); const lonely = ALL.filter(e => !(bl[e.formula.id] || []).length);
        return { title: "Lonely pages", body: `<p class="special-note">${lonely.length} of ${ALL.length} cards have no incoming links.</p>` + cardIndex(lonely) }; } },
    { name: "Statistics", example: "Special:Statistics",
      desc: "Counts of cards, problems, contests, topics, textbooks, connections, figures and your own use.",
      page: () => {
        const fmt = n => typeof n === "number" ? n.toLocaleString("en-US") : n;
        const row = (k, v) => `<tr><th scope="row">${k}</th><td>${fmt(v)}</td></tr>`;
        const sub = (k, v) => row("&nbsp;&nbsp;&nbsp;" + k, v);
        const pct = (n, d) => d ? ` <span class="st-pct">(${Math.round(100 * n / d)}%)</span>` : "";
        const of = (n, d) => fmt(n) + pct(n, d);
        let tableN = 0;
        const table = (title, rows, note) => { const id = `st-head-${++tableN}`; return `<h3 class="st-head" id="${id}">${title}</h3>${note ? `<p class="special-note">${note}</p>` : ""}<table class="special-table" aria-labelledby="${id}">${rows}</table>`; };
        const byKind = k => ALL.filter(e => e.kind === k);
        const fs = byKind("formula"), ms = byKind("method"), ps = byKind("pattern");
        // The library: the four kinds by subject, and the newest batch.
        const subjects = SECTIONS.filter(sec => bookOf(sec) === "formulas").map(sec => sub(sec.title, ALL.filter(e => e.section === sec).length)).join("");
        const kindBySubject = list => Object.keys(SUBJECT_NAMES).map(k => [k, list.filter(e => subjectOf(e) === k).length]).filter(([, n]) => n).map(([k, n]) => sub(SUBJECT_NAMES[k], n)).join("");
        const tierN = t => ALL.filter(e => tierKey(e.formula) === t).length;
        const batches = window.NEW_CARD_BATCHES || [], lastBatch = batches[batches.length - 1];
        const library = row("Cards", ALL.length) + row("Formulas", fs.length) + subjects +
          row("Methods", ms.length) + kindBySubject(ms) + row("Patterns", ps.length) + kindBySubject(ps) +
          row("By contest tier (where a card is first needed)", "") + [["amc", "AMC"], ["aime-early", "AIME Early"], ["aime-late", "AIME Late"], ["olympiad", "Olympiad"]].map(([t, l]) => sub(l, of(tierN(t), ALL.length))).join("") +
          row("Batches of new cards", `<a href="${specialHref("NewCards", "All")}">${batches.length}</a>`) +
          (lastBatch ? row("Latest batch", `<a href="${specialHref("NewCards")}">${escapeAttr(lastBatch.date)}, ${lastBatch.ids.length} card${lastBatch.ids.length === 1 ? "" : "s"}</a>`) : "");
        // Problems: what each one carries, and how hard they are.
        const N = app.PROBLEM_DB.length;
        const chainOf = p => new Set(p.cards.map(id => BY_ID[id].kind));
        const full = app.PROBLEM_DB.filter(p => { const k = chainOf(p); return k.has("pattern") && k.has("method") && k.has("formula"); }).length;
        const withMethod = app.PROBLEM_DB.filter(p => chainOf(p).has("method")).length;
        const withCard = app.PROBLEM_DB.filter(p => p.cards.length).length;
        const withMain = app.PROBLEM_DB.filter(p => p.mainCards.length).length, withStrategy = app.PROBLEM_DB.filter(p => p.hasStrategy).length;
        const withStatement = app.PROBLEM_DB.filter(hasProblemStatement).length, withKey = app.PROBLEM_DB.filter(hasMockAnswer).length;
        const linkedOnly = app.PROBLEM_DB.filter(p => !hasProblemStatement(p) && p.url).length;
        const rated = app.PROBLEM_DB.filter(p => Number.isFinite(p.elo)), elos = rated.map(p => p.elo).sort((x, y) => x - y);
        const filed = app.PROBLEM_DB.filter(p => p.tree.length).length, offTree = app.PROBLEM_DB.filter(p => !p.tree.length && p.offtree).length;
        const tags = app.PROBLEM_DB.reduce((n, p) => n + p.cards.length, 0);
        const years = app.PROBLEM_DB.map(p => p.year).filter(Number.isFinite);
        const levels = problemDifficulty.levels.filter(l => l.id).map(l => sub(l.label, of(problemDifficulty.filter(app.PROBLEM_DB, l.id).length, N))).join("");
        const problems = row("Practice problems", N) +
          row("Contests", app.FAMILIES.length) + row("Years covered", years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "") +
          row("From contests whose statements the app shows", of(withStatement, N)) +
          row("From contests linked to the official paper instead", of(linkedOnly, N)) +
          row("With an answer key for Practice sets", of(withKey, N)) +
          row("With a brief solution written", of(withStrategy, N)) +
          row("With a difficulty rating", of(rated.length, N)) +
          (elos.length ? sub("Rating range", `${elos[0]}–${elos[elos.length - 1]}, median ${elos[Math.floor(elos.length / 2)]}`) : "") +
          row("By difficulty (five equal rating bands)", "") + levels +
          row("Filed in the topic tree", of(filed, N)) + (offTree ? sub("Outside the tree (calculus and the like)", offTree) : "") +
          row("With at least one card tagged", of(withCard, N)) +
          row("With a method tagged", of(withMethod, N)) +
          row("With the full chain (pattern, method and formula)", of(full, N)) +
          row("With the main idea recorded", of(withMain, N)) +
          row("Cards tagged per problem, on average", (tags / Math.max(1, N)).toFixed(1));
        // Contests, in the groups of Practice's Contests list.
        const famYears = f => Object.keys(app.DB_TREE[f] || {}).map(Number).sort((x, y) => x - y);
        const contests = ctGroupsOf(app.FAMILIES).map(g => {
          const total = g.items.reduce((n, f) => n + famCount(f), 0);
          return row(`<b>${g.label}</b>`, `${fmt(total)} problems`) + g.items.map(f => {
            const ys = famYears(f), st = app.PROBLEM_DB.filter(p => p.fam === f && hasProblemStatement(p)).length, n = famCount(f);
            return sub(`<a href="#/problems/${famSlug(f)}/${ys[ys.length - 1]}">${f}</a>`, `${fmt(n)} · ${ys[0] === ys[ys.length - 1] ? ys[0] : ys[0] + "–" + ys[ys.length - 1]} · ${ys.length} year${ys.length === 1 ? "" : "s"}${st ? " · statements in the app" : " · linked to the paper"}`);
          }).join("");
        }).join("");
        // The topic tree: its size, and the largest areas.
        const nodes = [...TOPIC_NODES.values()], leaves = nodes.filter(n => !n.children.length).length;
        const filings = app.PROBLEM_DB.reduce((n, p) => n + p.tree.length, 0);
        const areas = nodes.filter(n => n.parent && TOPIC_NODES.get(n.parent) && !TOPIC_NODES.get(n.parent).parent)
          .map(n => [n, topicProblems(n.id).length]).sort((x, y) => y[1] - x[1]).slice(0, 6);
        const topics = row("Topics", nodes.length) + TOPIC_ROOTS.map(r => sub(`<a href="${topicHash(r.id)}">${topicHtml(r)}</a>`, `${fmt(topicProblems(r.id).length)} problems`)).join("") +
          row("Topics with no subtopics", leaves) +
          row("Filings (a problem filed under a topic)", filings) +
          row("Filings per problem, on average", (filings / Math.max(1, filed)).toFixed(2)) +
          row("Largest areas", "") + areas.map(([n, k]) => sub(`<a href="${topicHash(n.id)}">${topicHtml(n)}</a>`, `${fmt(k)} problems`)).join("");
        // Learn: the textbooks.
        const counts = b => window.MATH_TEXTBOOK_SUMMARY.books[b.id].counts;
        const total = f => TEXTBOOKS.reduce((n, b) => n + f(b), 0);
        const learn = row("Textbooks", TEXTBOOKS.length) + TEXTBOOKS.map(b => sub(`<a href="${Textbooks.contentsHash(b)}">${escapeAttr(b.title)}</a>`, `${b.chapters.length} chapters, ${textbookSections(b)} sections`)).join("") +
          row("Chapters", total(b => b.chapters.length)) + row("Sections", total(textbookSections)) +
          row("Worked examples", total(b => counts(b).examples)) + row("Checkpoints", total(b => counts(b).checkpoints)) +
          row("Problems to solve", total(b => counts(b).problems)) + row("Examples and problems from contests", total(b => counts(b).contest)) +
          row("Cards the textbooks teach", of(Object.values(window.MATH_LESSON_LINKS.card).filter(links => links.some(x => x[1])).length, ALL.length));
        // Connections: the hand-written links between kinds, the write-up links, and coverage.
        const bl = getBacklinks(), links = Object.values(bl).reduce((n, x) => n + x.length, 0);
        const suggests = ps.reduce((n, e) => n + (e.formula.suggests || []).length, 0);
        const planned = new Set(); ps.forEach(e => (e.formula.suggests || []).forEach(id => { if (!BY_ID[id]) planned.add(id); }));
        const uses = ms.reduce((n, e) => n + (e.formula.uses || []).length, 0);
        const used = ALL.filter(e => (app.PROBLEMS_BY_CARD[e.formula.id] || []).length).length;
        const lonely = ALL.filter(e => !(bl[e.formula.id] || []).length).length;
        const top = ALL.slice().sort((x, y) => (app.PROBLEMS_BY_CARD[y.formula.id] || []).length - (app.PROBLEMS_BY_CARD[x.formula.id] || []).length).slice(0, 5)
          .map(e => sub(`<a href="#/f/${e.formula.id}">${e.formula.name}</a>`, (app.PROBLEMS_BY_CARD[e.formula.id] || []).length)).join("");
        const connections = row("Patterns pointing to methods (suggests)", suggests) +
          row("Planned methods not written yet (red links)", planned.size) +
          row("Methods pointing to formulas (uses)", uses) +
          row("Links inside explanations", links) +
          row("Cards no explanation links to", `<a href="${specialHref("LonelyPages")}">${lonely}</a>`) +
          row("Cards used by at least one problem", of(used, ALL.length)) +
          row("Most practiced cards", "") + top;
        // Figures and worked examples.
        const panels = Object.keys(window.MATH_DIAGRAMS || {}).length;
        const body = Object.values(window.MATH_BODY_DIAGRAMS || {}).reduce((n, o) => n + Object.keys(o).length, 0);
        const examples = ALL.filter(e => (window.MATH_EXAMPLES || {})[e.formula.id]).length;
        const exercisesExtra = Object.values(window.MATH_PROBLEMS || {}).reduce((n, x) => n + (Array.isArray(x) ? x.length : 0), 0);
        const media = row("Cards with a figure", of(panels, ALL.length)) + row("Figures inside explanations", body) +
          row("Cards with a worked example", of(examples, ALL.length)) + row("Further practice questions on cards", exercisesExtra) +
          row("Built-in study lists", BUILTIN_LISTS.length);
        // The reader's own use, from this browser.
        const starred = liveIds(getList("starred")).length, mine = app.lists.items.filter(l => l.id !== "starred").length;
        let sets = [];
        try { sets = window.PracticeSessions ? window.PracticeSessions.read(localStorage) : []; } catch (e) { sets = []; }
        const mocks = sets.filter(x => x.kind === "mock"), done = sets.filter(x => x.status === "finished");
        const answered = sets.reduce((n, x) => n + Object.keys(x.answers || {}).length, 0);
        const readN = Object.keys(Textbooks.progress().read).length, solvedN = textbookProblems().length;
        const you = row("Starred cards", starred) + row("Your lists", mine) + row("Recently opened (kept)", readRecent().length) +
          row("Practice sets", sets.length) + sub("Finished", done.length) + sub("Mock contests", mocks.length) + sub("Answers given", answered) +
          row("Textbook sections read", readN) + row("Contest problems met in textbooks", solvedN);
        return { title: "Statistics", body: table("Library", library) + table("Problems", problems) +
          table("Contests", contests, "Problems, the years held, and whether the app shows the statements or links each problem to the official paper (a scanned paper with no text may still be linked).") +
          table("Topic tree", topics) + table("Learn", learn) + table("Connections", connections) +
          table("Figures and examples", media) + table("You", you, "Kept in this browser only.") };
      } },
    { name: "Search", arg: "query", example: "Special:Search/angle bisector",
      desc: "Search for the rest of the command.",
      search: arg => arg },
  ];
  // A command by its lowercased name, or by a name it had before (old links and habits still work).
  const commandNamed = name => COMMANDS.find(c => c.name.toLowerCase() === name) ||
    COMMANDS.find(c => (c.formerNames || []).includes(name));
  function parseCommand(text) {
    const t = String(text || "").trim().replace(/^special:\s*/i, "");
    const slash = t.indexOf("/");
    const name = (slash < 0 ? t : t.slice(0, slash)).replace(/\s+/g, "").toLowerCase();
    const arg = slash < 0 ? "" : t.slice(slash + 1).trim();
    return { cmd: commandNamed(name), name, arg };
  }
  // Runs a typed command; false when there is no such command, so the caller can say so.
  function runCommand(text) {
    const { cmd, arg } = parseCommand(text);
    if (!cmd) return false;
    hideSuggest();
    if (cmd.search) {
      const words = cmd.search(arg);
      if (words) openSearch(words); else { clearSearch(); goHash("#"); }
      return true;
    }
    clearSearch();
    location.hash = specialHref(cmd.name, arg);
    return true;
  }
  function renderSpecial(route) {
    app.shownIds = [];
    const cmd = commandNamed(route.name);
    if (cmd && cmd.go) {
      const to = cmd.go(route.arg);
      // replace, not push: Back should return to where the command was typed, not re-roll it
      if (to) { location.replace(to); return; }
      $content.innerHTML = specialShell("Nothing to open", `<p class="special-note">${
        (cmd.name === "RandomStarred" || /^starred$/i.test(route.arg || "")) ? `Your Starred list is empty. Use a card's star button ${uiIcon("star-outline")} first.` : "Nothing matches that."}</p>`);
      return;
    }
    if (cmd && cmd.page) {
      const p = cmd.page(route.arg);
      $content.innerHTML = specialShell(p.title, p.body);
      renderMath($content);
      return;
    }
    $content.innerHTML = specialShell("Unknown command", `<p class="special-note">There is no command called <b>Special:${escapeAttr(route.name)}</b>.</p>` + commandListHtml());
  }
  function specialShell(title, body) {
    return `<div class="section-header topic-header"><div class="book-eyebrow">Special page</div><h1>${title}</h1><p class="topic-blurb"><a href="#/settings/commands">All commands</a> are in Settings.</p></div>
      <div class="special-page">${body}</div>`;
  }
  function commandListHtml() {
    return `<ul class="command-list">${COMMANDS.filter(c => !c.hidden).map(c => `
      <li><button type="button" class="command-chip" data-command="${escapeAttr(c.example)}">${c.example}</button>
        <span class="command-desc">${c.desc}</span></li>`).join("")}</ul>`;
  }
  // While a command is being typed in the search box, list the commands it could be instead of
  // searching the cards for the word "special".
  // ---- suggestions while typing a command, the way Wikipedia's search box offers pages ----
  const normKey = t => String(t || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  // How well a typed fragment matches a candidate: a prefix beats a substring beats a near miss,
  // and a near miss allows about one slip per five letters ("hmmtfebuary" still finds
  // HMMT February).
  function suggestScore(typed, cand) {
    const t = normKey(typed), c = normKey(cand);
    if (!t) return 1;
    if (c.startsWith(t)) return 4 - c.length / 1000;
    if (c.includes(t)) return 3 - c.length / 1000;
    const cap = Math.max(1, Math.floor(t.length / 5));
    let best = 99;
    for (let len = Math.max(1, t.length - cap); len <= Math.min(c.length, t.length + cap); len++)
      best = Math.min(best, levBounded(t, c.slice(0, len), cap));
    return best <= cap ? 2 - best / 10 - c.length / 1000 : 0;
  }
  const rankBy = (typed, items, key, n) => items.map(x => ({ x, s: suggestScore(typed, key(x)) }))
    .filter(o => o.s > 0).sort((a, b) => b.s - a.s).slice(0, n).map(o => o.x);
  // Contest names drawn from the problem references: families ("AIME", "AMC 12"), exact contests
  // ("AIME II", "HMMT February Geometry") and, when a year is typed, single sittings.
  let contestNames = null;
  function getContests() {
    if (!app.problemsReady) return [];
    if (contestNames) return contestNames;
    const counts = new Map(), bump = (k, n = 1) => counts.set(k, (counts.get(k) || 0) + n);
    app.PROBLEM_DB.forEach(p => {
      const sitting = p.ref.replace(/,?\s*Problem.*$/, "").trim();
      const base = sitting.replace(/\b(19|20)\d\d\b/, "").replace(/\s+/g, " ").trim();
      bump(sitting); bump(base);
      const m = base.match(/^(Fall )?(AMC 1[02]|AIME|HMMT February|HMMT November|HMMT|ARML Local|ARML|SMT|Duke Math Meet|CHMMC|CMM|UMD HSMC|CMIMC|Math Prize for Girls|MMATHS|Girls in Math at Yale|Lehigh|Utah State Math Contest|BMT|BmMT|PUMaC Division [AB]|MATHCOUNTS (?:Chapter|State|National)|MBMT (?:Lower|Upper)|Calgary Junior Math Contest|Columbus State Tournament|Fermat Contest|Cayley Contest|Pascal Contest|UKMT SMC|UKMT IMC|UKMT JMC)/);
      if (m && m[2] !== base) bump(m[2]);
      if (/^HMMT (February|November)/.test(base) && base !== "HMMT") bump("HMMT");
    });
    contestNames = [...counts.entries()].map(([name, n]) => ({ name, n }));
    return contestNames;
  }
  // "AIME 2" is how people type AIME II.
  const romanAime = t => String(t || "").replace(/\baime\s*([12])\b/i, (m, d) => "AIME " + (d === "1" ? "I" : "II"));
  function resolveContest(arg) {
    arg = romanAime(arg);
    const a = normKey(arg);
    if (!a) return "";
    if (app.PROBLEM_DB.some(p => normKey(p.ref).includes(a))) return a;
    const best = rankBy(arg, getContests(), c => c.name, 1)[0];
    return best ? normKey(best.name) : a;
  }
  // Suggestions for one command's argument: [{ text, note }] where text is the full command.
  function argSuggestions(cmd, arg) {
    const full = v => "Special:" + cmd.name + "/" + v;
    if (cmd.name === "Random") {
      const pm = arg.match(/^problem\/(.*)$/i);
      if (pm) return argSuggestions({ name: "RandomProblem" }, pm[1]).map(it => ({ ...it, text: it.text.replace("Special:RandomProblem/", "Special:Random/Problem/") }));
    }
    if (cmd.name === "Random" || cmd.name === "Browse") {
      // The filters already chosen stay; the last piece is the one being typed.
      const cut = arg.lastIndexOf("/"), done = cut < 0 ? "" : arg.slice(0, cut + 1), typing = arg.slice(cut + 1);
      const chosen = parseFilters(done);
      const opts = [["kind", ["Formula", "Method", "Pattern"]], ["subject", ["Geometry", "Algebra", "Number Theory", "Counting", "Proof"]],
        ["tier", ["AMC", "AIME Early", "AIME Late", "Olympiad"]],
        ["importance", ["High", "Medium", "Low", "Lower", "Lowest"]]]
        .filter(([dim]) => !chosen[dim]).flatMap(([dim, vals]) => vals.map(v => ({ v, dim })));
      const ranked = typing.trim() ? rankBy(typing, opts, o => o.v, 10) : opts.slice(0, 20);
      const out = ranked.map(o => {
        const f = parseFilters(done + o.v), n = ALL.filter(e => passesFilters(e, f)).length;
        return { text: full(done + o.v), note: `${filterTitle(f)}: ${n} card${n === 1 ? "" : "s"}` };
      });
      // Random also reaches the practice problems and the Starred list.
      if (cmd.name === "Random" && !done) {
        const starred = (app.lists.items.find(x => x.id === "starred") || { ids: [] }).ids.filter(id => BY_ID[id]).length;
        [["Problem", `a random practice problem (${app.PROBLEM_DB.length} in all); add a contest after the slash, as in Special:Random/Problem/AIME`],
         ["Starred", `a random card from your Starred list (${starred})`]].forEach(([v, note]) => {
          if (!typing.trim() || suggestScore(typing, v) > 0) out.push({ text: full(v), note });
        });
        if (!typing.trim()) out.unshift(...out.splice(out.length - 2, 2));
      }
      return out;
    }
    if (cmd.name === "ProblemsUsing") {
      return rankBy(arg, ALL.filter(e => problemCount(e.formula.id)), e => plainName(e.formula.name), 8).map(e => ({ text: full(plainName(e.formula.name) === e.formula.name.toLowerCase() ? e.formula.name : e.formula.id), note: `${problemCount(e.formula.id)} problem${problemCount(e.formula.id) === 1 ? "" : "s"}` }));
    }
    if (cmd.name === "RandomProblem") {
      arg = romanAime(arg);
      const plural = n => `${n.toLocaleString("en-US")} problem${n === 1 ? "" : "s"}`;
      // After a contest and a slash: the five difficulty levels, counted within that contest.
      const cut = arg.lastIndexOf("/");
      if (cut >= 0) {
        const contest = arg.slice(0, cut), typing = arg.slice(cut + 1), a = resolveContest(contest), family = app.FAMILIES.find(f => normKey(f) === a);
        const pool = app.PROBLEM_DB.filter(p => !a || (family ? p.fam === family : normKey(p.ref).includes(a)));
        const levels = problemDifficulty.levels.filter(l => l.id);
        return (typing.trim() ? rankBy(typing, levels, l => l.label, 5) : levels).map(l => {
          const n = problemDifficulty.filter(pool, l.id).length;
          return { text: full(contest + "/" + l.label), note: `${plural(n)} at this level` };
        });
      }
      // A whole contest family counts every problem the command draws from (AHSME with the AMC 12, AJHSME with the AMC 8).
      const famN = new Map(app.FAMILIES.map(f => [normKey(f), famCount(f)]));
      const count = c => famN.get(normKey(c.name)) ?? c.n;
      if (!arg.trim()) return app.FAMILIES.map(f => ({ text: full(f), note: `${plural(famCount(f))}; add a slash for a difficulty` }));
      const pool = getContests().filter(c => /\d/.test(arg) || !/\b(19|20)\d\d\b/.test(c.name));
      return rankBy(arg, pool, c => c.name, 10).map(c => ({ text: full(c.name), note: plural(count(c)) }));
    }
    if (cmd.name === "Contest") {
      return (arg.trim() ? contestMatches(arg).slice(0, 10) : app.FAMILIES.map(f => ({ label: f, n: famCount(f) })))
        .map(c => ({ text: full(c.label), note: c.n ? `${c.n.toLocaleString("en-US")} problems` : "open this contest page" }));
    }
    if (cmd.name === "Topic") {
      const nodes = arg.trim() ? rankBy(arg, topicList(), topicPlain, 10) : topicList().filter(n => !n.parent || TOPIC_NODES.get(n.parent) && !TOPIC_NODES.get(n.parent).parent);
      return nodes.map(n => ({ text: full(n.name.includes("$") ? n.id : n.name), label: "Special:Topic/" + topicHtml(n), note: `${topicPath(n.id).map(x => x.name).slice(0, -1).join(" › ") || "Subject"} · ${topicProblems(n.id).length.toLocaleString("en-US")} problems` }));
    }
    if (cmd.name === "Book") {
      return (arg.trim() ? [...new Set([...bookMatches(arg), ...rankBy(arg, TEXTBOOKS, b => b.title, 12)])] : TEXTBOOKS).map(b => ({ text: full(b.title), note: `${textbookSections(b)} sections` }));
    }
    if (cmd.name === "WhatLinksHere") {
      return rankBy(arg, ALL, e => plainName(e.formula.name), 8).map(e => ({ text: full(plainName(e.formula.name) === e.formula.name.toLowerCase() ? e.formula.name : e.formula.id), note: e.section.title }));
    }
    if (cmd.name === "Search" && arg.trim()) {
      const hits = searchFormulas(arg).results.slice(0, 6);
      return [{ text: full(arg), note: "search for it" }].concat(hits.map(e => ({ text: "#/f/" + e.formula.id, label: e.formula.name, note: e.section.title })));
    }
    return [];
  }
  // The suggestions for what is typed after "Special:": matching commands, or once a command is
  // chosen, its arguments. [{ text, label?, note }]; text is a command, or a #/ route for a card.
  function commandSuggestions(query) {
    const t = String(query).trim().replace(/^special:\s*/i, "");
    const slash = t.indexOf("/");
    const typedName = (slash < 0 ? t : t.slice(0, slash)).replace(/\s+/g, "");
    const arg = slash < 0 ? "" : t.slice(slash + 1);
    const exact = commandNamed(typedName.toLowerCase());
    const cmd = exact || (slash >= 0 ? rankBy(typedName, COMMANDS, c => c.name, 1)[0] : null);
    if (cmd && slash >= 0) {
      const items = argSuggestions(cmd, arg);
      return items.length ? items : [{ text: "Special:" + cmd.name + (arg ? "/" + arg : ""), note: cmd.desc }];
    }
    // A command typed in full lists itself and then what can follow the slash.
    if (exact && exact.arg && slash < 0) {
      const more = argSuggestions(exact, "");
      if (more.length) return [{ text: "Special:" + exact.name, note: exact.desc }].concat(more.slice(0, 14));
    }
    const shown = COMMANDS.filter(c => !c.hidden);
    const items = rankBy(typedName, shown, c => c.name, shown.length)
      .map(c => ({ text: "Special:" + c.name, note: c.desc + (c.example ? ` For example ${c.example}.` : "") }));
    return items.length ? items : shown.map(c => ({ text: "Special:" + c.name, note: c.desc }));
  }
  // A dropdown under the search box, like Wikipedia's: it lists the suggestions while a command
  // is being typed and closes when the reader clicks anywhere else. The page underneath is left
  // alone, so typing a command never throws away what was on screen.
  const $suggest = document.createElement("div");
  $suggest.className = "cmd-suggest";
  $suggest.hidden = true;
  $suggest.setAttribute("role", "listbox");
  $suggest.id = "cmd-suggest";
  $suggest.setAttribute("aria-label", "Command suggestions");
  $search.parentElement.appendChild($suggest);
  // The search box is the list's combobox: it says whether the list is open and which row the
  // arrow keys have reached, so a screen reader follows the rows while focus stays in the box.
  $search.setAttribute("role", "combobox");
  $search.setAttribute("aria-autocomplete", "list");
  $search.setAttribute("aria-controls", "cmd-suggest");
  $search.setAttribute("aria-expanded", "false");
  function markActive(row) {
    $suggest.querySelectorAll(".cs-item").forEach(r => { const on = r === row; r.classList.toggle("is-active", on); r.setAttribute("aria-selected", on); });
    if (row) $search.setAttribute("aria-activedescendant", row.id); else $search.removeAttribute("aria-activedescendant");
  }
  function showSuggest(items) {
    $suggest.innerHTML = items.map((it, i) => `<button type="button" role="option" id="cs-opt-${i}" tabindex="-1" aria-selected="${i === 0}" class="cs-item${i === 0 ? " is-active" : ""}" ${
      it.text.startsWith("#/") ? `data-href="${escapeAttr(it.text)}"` : `data-command="${escapeAttr(it.text)}"`}>
      <span class="cs-title">${it.label || escapeAttr(it.text)}</span><span class="cs-desc">${it.note || ""}</span></button>`).join("");
    $suggest.hidden = !items.length;
    $search.setAttribute("aria-expanded", String(!!items.length));
    markActive(items.length ? $suggest.querySelector(".cs-item") : null);
    if (window.renderMathInElement) renderMathInElement($suggest, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
  }
  function hideSuggest() { $suggest.hidden = true; $search.setAttribute("aria-expanded", "false"); $search.removeAttribute("aria-activedescendant"); }
  function moveSuggestion(step) {
    const rows = [...$suggest.querySelectorAll(".cs-item")];
    if (!rows.length || $suggest.hidden) return;
    let i = rows.findIndex(r => r.classList.contains("is-active"));
    i = (i + step + rows.length) % rows.length;
    markActive(rows[i]);
    rows[i].scrollIntoView({ block: "nearest" });
  }
  function activeSuggestion() { return $suggest.hidden ? null : $suggest.querySelector(".cs-item.is-active"); }
  // Keep focus in the box while a row is pressed, so the click lands before the box blurs.
  $suggest.addEventListener("mousedown", e => e.preventDefault());
  document.addEventListener("mousedown", e => { if (!$search.parentElement.contains(e.target)) hideSuggest(); });
  function refreshCommandSuggestions() {
    const query = $search.value;
    showSuggest(commandSuggestions(query));
    const name = parseCommand(query).name;
    if (!app.problemsReady && /^(random|randomproblem|problemsusing)$/.test(name)) {
      loadProblems().then(() => {
        if ($search.value === query && document.activeElement === $search && !$suggest.hidden) showSuggest(commandSuggestions(query));
      }, () => {});
    }
  }
  $search.addEventListener("focus", () => { if (/^\s*special:/i.test($search.value)) refreshCommandSuggestions(); });
  document.addEventListener("click", e => {
    const h = e.target.closest("[data-href]");
    if (!h) return;
    e.preventDefault();
    clearSearch();
    hideSuggest();
    location.hash = h.dataset.href;
  });
  // Letter row on a special page: scroll to the heading. Anchors would change the hash, which
  // is the router.
  document.addEventListener("click", e => {
    const j = e.target.closest("[data-jump]");
    if (!j) return;
    const t = document.getElementById(j.dataset.jump);
    if (t) t.scrollIntoView({ behavior: window.AppAccessibility.scrollBehavior(), block: "start" });
  });
  // Any command chip, anywhere, runs its example.
  document.addEventListener("click", e => {
    const chip = e.target.closest("[data-command]");
    if (!chip) return;
    e.preventDefault();
    hideSuggest();
    runCommand(chip.dataset.command);
  });

  return {
    getBacklinks, specialHref, runCommand, renderSpecial, commandListHtml, $suggest, hideSuggest, moveSuggestion,
    activeSuggestion, refreshCommandSuggestions
  };
};
