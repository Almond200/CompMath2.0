// The textbooks: the thirteen books of the Learn section, at #/learn/<book> addresses.
// The shelf (js/data/curriculum/shelf.js) and the summary (js/data/textbook-summary.js) come with the
// app and name every book, chapter, section and page; a chapter's own files (js/data/curriculum/<book>/)
// load when one of its pages opens, and the whole book only for what needs all of it: the generated back
// matter, the contents page's sections and examples, and "Search this book...". needs() below says
// which files a page still lacks, and the app's render() loads them first.
// This file owns answer checking and storage ("mq-learn2"); from the app it uses only the services in `kit`.
//
// The editorial conventions it implements are in curriculum/AUTHORING-STANDARD.md §7–§9:
// - One vocabulary for every chapter: Example, Checkpoint, Practice Problem, Review Problem,
//   Challenge Problem. (There is no partly worked category: worked Examples are followed by
//   independent problems of rising difficulty; owner, 2026-11-28.) Each is numbered through the chapter, by kind, in reading
//   order ("Example 2.3" is the chapter's third example), and a contest source is shown apart
//   from the label.
// - Theorem, Corollary and Definition statements share one counter ("Theorem 2.1",
//   "Definition 2.4"); a result recalled from an earlier chapter is a "Recall" block, unnumbered.
// - Figures are numbered "Figure 2.n". {{ref:id}} cites any of these by its label.
// - The chapter's pages come from the specification's section list, however many there are.
(function (root) {
  "use strict";
  const STORE = "mq-learn2";
  let curPage = "", linkedHere = new Set();
  let kit = null, chapter = null, chapterKey = null, bound = false, labels = {}, pageOfRef = {}, names = {}, titles = {}, aliases = {}, book = null, chap = null;

  // ---------- storage: one key, never overwritten if it cannot be read ----------
  // The matter index can also be loaded without a browser or its storage.
  let store;
  function records() {
    return store || (store = root.TextbookProgress.open(STORE, (message, ms) => kit.toast(message, ms)));
  }
  const progress = () => records().get();
  const save = () => records().save();
  let proofTimer;
  function flushProofs() {
    if (!proofTimer) return;
    clearTimeout(proofTimer);
    proofTimer = null;
    save();
  }
  // Reset textbook (owner, 2026-12-13): after the app's own confirmation, forget every answer,
  // hint and page read in one book, so its Continue button starts again from the beginning. The notes
  // under the solutions stay, as the earlier textbooks' notes did.
  // The contents page's "Show sections and examples" choice is a display setting and stays.
  function resetBook(b) {
    kit.confirm({ title: `Reset ${b.title}?`, text: "This removes all your answers, opened hints and Visited marks in this textbook, and Continue goes back to the beginning. Your notes on problems stay. It can't be undone.", ok: "Reset", danger: true }).then(yes => {
      if (!yes) return;
      if (!records().save(p => {
        for (const group of [p.read, p.checks]) {
          for (const key of Object.keys(group)) {
            if (key.startsWith(b.id + "/") || key.startsWith(b.id + "#")) delete group[key];
          }
        }
      })) return;
      if (shown && location.hash === shown.at.hash) render(shown.$content, shown.at);
      kit.toast(`${esc(b.title)} is reset.`);
    });
  }

  // ---------- the chapter's pages, from the specification ----------
  // The opening, one page per specified section, the close, then the two problem sets.
  // The front and back matter (B6 §5) are two more units of pages, at the rail's two ends.
  const pagesOf = ch => ch.matter ? ch.pages.map(p => p.slug) : ["", ...ch.sections.map((s, i) => String(i + 1)), "close", "review", "challenge"];
  const isSection = page => /^\d+$/.test(page);
  const chapterNum = ch => ch.matter ? ch.tab : ch.id.split(".")[1];
  const hashFor = (b, ch, page) => ch.matter ? `#/learn/${b.id}/${ch.id}/${page || ch.pages[0].slug}`
    : `#/learn/${b.id}/${ch.id.toLowerCase()}${page ? "/" + page : ""}`;
  // A chapter's "sections" as the contents pages count them (owner, 2026-12-05): every page of it, the
  // introduction, the numbered sections, the summary and the two problem sets.
  const pageCount = (b, ch) => ch.matter ? ch.pages.length : ch.sections.length + 4;
  const contentsHash = b => `#/learn/${b.id}`;
  const unitName = ch => ch.matter ? ch.title : `${ch.id} ${ch.title}`;
  function chapterData(b, ch) { return ch.matter ? matterOf(b) : (root.MATH_CURRICULUM || {})[b.id + "/" + ch.id] || null; }

  // ---------- front and back matter ----------
  // Written pages (the Preface, How to Use This Book, Prerequisites, Notation) and the glossary and
  // index terms come from MATH_CURRICULUM_MATTER; the volume review set from MATH_CURRICULUM_REVIEW.
  // Everything else on the back pages is generated from the chapters, so it follows their changes.
  const matterOf = b => (root.MATH_CURRICULUM_MATTER || {})[b.id] || null;
  const reviewOf = b => (root.MATH_CURRICULUM_REVIEW || {})[b.id] || null;
  const BACK = [["glossary", "Glossary"], ["theorems", "Theorem and formula index"], ["index", "Subject index"], ["sources", "References and problem sources"]];
  const unitCache = new Map();
  // The names of the matter's pages come from the summary, so they need no book file.
  function matterUnits(b) {
    if (unitCache.has(b)) return unitCache.get(b);
    const m = root.MATH_TEXTBOOK_SUMMARY.books[b.id];
    const u = {
      front: { id: "front", matter: "front", tab: "F", title: "Front matter", pages: m.front.map(([slug, title]) => ({ slug, title })) },
      back: { id: "back", matter: "back", tab: "B", title: "Back matter", pages: [["review", m.review], ...BACK].map(([slug, title]) => ({ slug, title })) }
    };
    unitCache.set(b, u);
    return u;
  }
  // The rail's units in reading order: the front matter, the chapters, the back matter.
  const unitsOf = b => { const u = matterUnits(b); return [u.front, ...b.chapters, u.back].filter(Boolean); };
  // A page's number, title and, once its chapter is loaded, its text or its problems.
  function pageInfo(data, ch, page) {
    if (ch.matter) { const p = ch.pages.find(x => x.slug === page); return p ? { code: "", title: p.title, matter: ch.matter } : null; }
    // The introduction is section 0, so every page of a chapter has a number (owner, 2026-12-12).
    if (page === "") return { code: `${ch.id}.0`, title: "Introduction", body: data && data.opening.body };
    if (isSection(page)) {
      const s = ch.sections[+page - 1];
      return s ? { code: s.id, title: s.title, body: data && data.sections[s.id].body, usedBy: data && data.sections[s.id].usedBy, essential: data && data.sections[s.id].essential } : null;
    }
    // The close and the two problem sets follow the last section, numbered on from it (owner, 2026-11-28).
    const after = k => `${ch.id}.${ch.sections.length + k}`;
    if (page === "close") return { code: after(1), title: "Summary and next steps", body: data && data.close.body };
    if (page === "review") return { code: after(2), title: "Review Problems", items: data ? data.review.items : [] };
    if (page === "challenge") return { code: after(3), title: "Challenge Problems", items: data ? data.challenge.items : [] };
    return null;
  }

  // ---------- labels: every item, statement and figure numbered in reading order ----------
  const KIND = { checkpoint: "Checkpoint", example: "Example", practice: "Practice Problem", review: "Review Problem", challenge: "Challenge Problem" };
  const STATEMENT = { theorem: "Theorem", corollary: "Corollary", definition: "Definition", lemma: "Lemma" };
  // Each chapter's labels are computed once: its own pages use them, and so do the contents page and
  // the generated back matter, which list every chapter's statements, Examples and sources.
  const labelCache = new Map();
  function labelsOf(b, ch) {
    const data = chapterData(b, ch); if (!data) return null;
    const key = b.id + "/" + ch.id;
    if (!labelCache.has(key)) labelCache.set(key, ch.matter ? matterLabels(b, ch, data) : computeLabels(b, ch, data));
    return labelCache.get(key);
  }
  function buildLabels(b, ch) {
    const L = labelsOf(b, ch) || { labels: {}, pageOfRef: {}, names: {}, titles: {}, aliases: {} };
    labels = L.labels; pageOfRef = L.pageOfRef; names = L.names; titles = L.titles; aliases = L.aliases || {};
  }
  // The front matter's self-check is numbered "Checkpoint 1", and the volume review "Review Problem 1":
  // they belong to no chapter.
  function matterLabels(b, ch, M) {
    const out = { labels: {}, pageOfRef: {}, names: {}, titles: {}, stmts: [], examples: [], items: [] }, count = {};
    const add = (id, kind, page) => { if (out.labels[id]) return; count[kind] = (count[kind] || 0) + 1; out.labels[id] = `${KIND[kind]} ${count[kind]}`; out.pageOfRef[id] = page; out.items.push(id); };
    if (ch.matter === "front") (M.front || []).forEach(p => String(p.body || "").replace(/\{\{item:([\w-]+)\}\}/g, (m, id) => { if (M.items && M.items[id]) add(id, M.items[id].kind, p.slug); }));
    else { const R = reviewOf(b); if (R) R.order.forEach(id => add(id, "review", "review")); }
    return out;
  }
  // A title that is a name by itself: "Burnside's lemma".
  const OWN_NAME = /^[A-Z]\S*['\u2019]s? (?:theorem|lemma|inequality|identity|formula|criterion|principle|rule)$/;
  function computeLabels(b, ch, data) {
    const labels = {}, pageOfRef = {}, names = {}, titles = {}, aliases = {}, stmts = [], examples = [], items = [];
    const n = chapterNum(ch), count = {};
    const next = kind => (count[kind] = (count[kind] || 0) + 1);
    const visit = (src, page) => {
      const re = /\{\{item:([\w-]+)\}\}|\{\{fig:([\w-]+)\}\}|^:::(theorem|corollary|definition|lemma)\s+([\w-]+)\s*(?:\|([^|\n]*))?(?:\|([^\n]*))?/gm;
      let m;
      while ((m = re.exec(String(src || "")))) {
        if (m[1]) item(m[1], page, null);
        else if (m[2]) { if (!labels["fig:" + m[2]]) { labels["fig:" + m[2]] = `Figure ${n}.${next("fig")}`; pageOfRef["fig:" + m[2]] = page; } }
        else {
          labels[m[4]] = `${STATEMENT[m[3]]} ${n}.${next("statement")}`; pageOfRef[m[4]] = page;
          // "name in prose; other names": the text cites the first (none if it is empty), the book's search finds them all.
          const known = (m[6] || "").trim();
          titles[m[4]] = (m[5] || "").trim();
          names[m[4]] = known.split(";")[0].trim() || (OWN_NAME.test(titles[m[4]]) ? titles[m[4]] : "");
          if (known) aliases[m[4]] = known.replace(/^= ?/, "");
          stmts.push({ id: m[4], kind: m[3], page });
        }
      }
    };
    const item = (id, page, set) => {
      const it = data.items[id];
      if (!it || labels[id]) return;
      const kind = set || it.kind;
      labels[id] = `${KIND[kind] || "Problem"} ${n}.${next(kind)}`; pageOfRef[id] = page;
      items.push(id);
      if (kind === "example") examples.push({ id, page });
      ["q", "problem", "solution"].forEach(f => visit(it[f], page));
    };
    pagesOf(ch).forEach(page => {
      const info = pageInfo(data, ch, page);
      if (!info) return;
      if (info.items) info.items.forEach(id => item(id, page, page));
      else visit(info.body, page);
    });
    return { labels, pageOfRef, names, titles, aliases, stmts, examples, items };
  }
  // How the text cites a theorem, corollary, lemma or definition, so that it reads as ordinary English
  // (owner, 2026-12-23): by its name if it has one and the sentence takes a name there, otherwise by
  // its number alone ("By Theorem 10.7"). The title is never pushed into the sentence; it shows on hover.
  // A name is written in one of three ways: "the law of cosines" brings its article where the sentence
  // has none; "= Abel summation" and "Ptolemy's theorem" need none; "chord-product formula" is used
  // only after an article of the sentence ("by the chord-product formula").
  function citeText(id, before) {
    const label = labels[id], name = (names[id] || "").replace(/^= ?/, "");
    if (!name) return label;
    // A list of results shares its first article: "by the {{ref:a}} and {{ref:b}}".
    const lead = before.replace(/<[^>]*>|[\u0001\u0002]/g, "").replace(/\$[^$]*\$/g, "x").replace(/(?:\{\{ref:[\w-]+\}\}(?:,? and |,? or |, ))+$/, "");
    const bare = name.replace(/^the /, ""), article = /\b(?:the|an?|this|that|our|its|same|general)\s+$/i.test(lead);
    if (/\(\s*$/.test(lead)) return lead.slice(-300).toLowerCase().includes(bare.toLowerCase().replace(/s$/, "")) ? label : bare;
    if (article) return bare;
    if (name !== bare) return /(?:^|[.!?])\s*$/.test(lead) ? "The " + bare : name;
    return /^= /.test(names[id]) || /^(?:an?) /.test(name) || /^[A-Z][^ ]*['\u2019]s? /.test(name) ? name : label;
  }
  // The address of a reference names its target too (?at=p-brick), so a new tab or a copied link lands on it as a click does.
  const refTo = (href, anchor) => `href="${href}${/^cp-[\w-]+$/.test(anchor || "") ? "?at=" + anchor.slice(3) : ""}"${anchor ? ` data-cp-anchor="${anchor}"` : ""}`;
  // A link to a section, or to a chapter's introduction ("" is its page), shows the app's hover box
  // (owner, 2026-12-30). A link to a figure, a statement or a problem on a page doesn't.
  const lessonTo = (b, ch, page) => `href="${hashFor(b, ch, page)}" data-lesson-preview="${ch.id}.${page || 0}"`;
  const locTo = (b, r) => !r.anchor && r.ch ? lessonTo(b, r.ch, r.page) : refTo(r.href, r.anchor);
  function refHtml(id, before) {
    const label = labels[id];
    if (!label) return `[${esc(id)}]`;
    const anchor = "cp-" + id.replace(/^fig:/, "fig-"), stated = id in titles;
    // Items and figures are cited by their label, always a link. A statement is a link at its first
    // mention on a page, and by its name only while the result is new: on its own page and the next
    // two (owner, 2026-11-28). Every other mention is plain text, with the title or number on hover.
    const cite = stated ? citeText(id, before || "") : label, hint = !stated ? "" : cite === label ? plain(titles[id] || "") : label;
    if (stated) {
      const order = pagesOf(chap), at = order.indexOf(curPage), home = order.indexOf(pageOfRef[id]);
      const fresh = cite === label || (isSection(curPage) || curPage === "") && at - home <= 2;
      if (!fresh || linkedHere.has(id)) return `<span class="cp-name"${hint ? ` title="${esc(hint)}"` : ""}>${cite === label ? esc(cite) : inline(cite)}</span>`;
      linkedHere.add(id);
    }
    return `<a class="cp-ref" ${refTo(hashFor(book, chap, pageOfRef[id]), anchor)}${hint ? ` title="${esc(hint)}"` : ""}>${cite === label ? esc(label) : inline(cite)}</a>`;
  }

  // A place anywhere in the book, for the front and back matter: "G2.7" (a chapter), "G2.7.3" (a
  // section), "G2.7:thm-id" (a statement, item or figure of that chapter), "front/preface" or
  // "back/glossary" (a page of the matter). Returns null when it does not exist (the gate checks).
  function resolveLoc(b, loc) {
    let m;
    if ((m = loc.match(/^(front|back)\/([\w-]+)$/))) {
      const u = matterUnits(b)[m[1]], p = u && u.pages.find(x => x.slug === m[2]);
      return p ? { href: hashFor(b, u, p.slug), label: p.title } : null;
    }
    if ((m = loc.match(/^([A-Z]\d\.\d+)(?:\.(\d+))?(?::([\w:-]+))?$/))) {
      const ch = b.chapters.find(c => c.id === m[1]); if (!ch) return null;
      if (m[3]) {
        const L = labelsOf(b, ch); if (!L || !L.labels[m[3]]) return null;
        const page = L.pageOfRef[m[3]];
        const sec = isSection(page) ? ch.sections[+page - 1] : null;
        return { href: hashFor(b, ch, page), anchor: "cp-" + m[3].replace(/^fig:/, "fig-"), label: L.labels[m[3]], name: L.names[m[3]] || L.titles[m[3]] || L.labels[m[3]], title: L.titles[m[3]], ch, page, section: sec ? sec.id : null };
      }
      if (m[2]) { const sec = ch.sections[+m[2] - 1]; return sec ? { href: hashFor(b, ch, m[2]), label: `Section ${sec.id}`, title: sec.title, ch, page: m[2], section: sec.id } : null; }
      return { href: hashFor(b, ch, ""), label: `Chapter ${ch.id}`, title: ch.title, ch, page: "" };
    }
    return null;
  }
  function goHtml(loc, txt) {
    const r = book && resolveLoc(book, loc);
    if (!r) return `[${esc(loc)}]`;
    return `<a class="cp-ref" ${locTo(book, r)}>${txt ? txt : esc(r.label)}</a>`;
  }

  // ---------- text ----------
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // "Section G2.2.3", "Chapter A2.10" and a code by itself, "(G2.13.1–5)", link to that page in any book,
  // and "Section 3" to that section of the chapter (owner, 2026-12-23: references are linked). Text already inside a link is left alone, and so is a
  // code that names no page.
  const linkPlaces = html => html.split(/(<a [\s\S]*?<\/a>|<[^>]*>)/).map((piece, i) => i % 2 ? piece
    : piece.replace(/\b(?:(?:Section|Chapter)\s)?((?:[AGNC][123]|K1)\.\d+)(?:\.(\d+)(?:[–-]\d+)?)?(?![\d.]*\d)/g, (m, c, s) => {
      const b = root.MATH_CURRICULUM_SHELF.books.find(x => x.chapters.some(y => y.id === c)), ch = b && b.chapters.find(y => y.id === c);
      return ch && (!s || ch.sections[+s - 1]) ? `<a class="cp-ref" ${lessonTo(b, ch, s ? String(+s) : "")}>${m}</a>` : m;
    }).replace(/\bSection (\d)\b(?!\.\d)(?![^<]*<\/a>)/g, (m, s) => chap && !chap.matter && chap.sections[+s - 1] ? `<a class="cp-ref" ${lessonTo(book, chap, s)}>${m}</a>` : m)).join("");
  // Bold (__text__), card links, cross-references and section links apply outside math only.
  function inline(src) {
    // Inline math keeps the punctuation that follows it on the same line.
    // Bold may contain math ("__The power of $E$.__"), so it is converted before the text is split on math.
    // A link's text may contain math too, so such a link is opened and closed here, before the split.
    const glued = esc(src).replace(/__([\s\S]+?)__/g, "<strong>$1</strong>")
      .replace(/\{\{go:([\w./:-]+)\|((?:\$[^$]+\$|[^$}])*\$[^$]+\$(?:\$[^$]+\$|[^$}])*)\}\}/g, (m, loc, txt) => goHtml(loc, txt))
      .replace(/(\$[^$]+\$)([.,;:!?)]+)/g, (m, math, punct) => `\u0001${math}${punct}\u0002`);
    let done = 0;
    return glued.split(/(\$\$[\s\S]*?\$\$|\$[^$]+\$)/).map((part, i) => {
      const from = done; done += part.length;
      if (i % 2) return part;
      return linkPlaces(part
        .replace(/\{\{ref:([\w:-]+)\}\}/g, (m, id, at) => refHtml(id, glued.slice(0, from + at)))
        .replace(/\[\[([a-z0-9-]+)\]\]/g, (m, id) => {
          const name = kit && kit.cardName(id);
          return name ? `<a class="card-link" href="#/f/${id}" data-card="${id}">${esc(name)}</a>` : m;
        })
        .replace(/\{\{mark:(\w+)\}\}/g, (m, kind) => markSign(kind))
        .replace(/\{\{go:([\w./:-]+)(?:\|([^}]*))?\}\}/g, (m, loc, txt) => goHtml(loc, txt)));
    }).join("").replace(/\u0001/g, '<span class="cp-nw">').replace(/\u0002/g, "</span>");
  }
  function figure(name) {
    const f = (root.MATH_CURRICULUM_FIGURES || {})[chapterKey] || {};
    const fig = f[name];
    if (!fig) return `<p class="prob-note">[Missing figure: ${esc(name)}]</p>`;
    const label = labels["fig:" + name];
    return `<figure class="cp-fig body-figure" id="cp-fig-${name}">${fig.svg}<figcaption>${label ? `<span class="cp-fig-n">${esc(label)}.</span> ` : ""}${inline(fig.caption || "")}</figcaption></figure>`;
  }
  // Blocks are separated by blank lines; a ":::kind id | Title" ... ":::" fence is one block
  // (a numbered statement), whatever blank lines it holds.
  function blocks(src) {
    const out = [], lines = String(src || "").split("\n");
    let cur = [], fence = null;
    const flush = () => { if (cur.length) out.push({ text: cur.join("\n") }); cur = []; };
    for (const line of lines) {
      const t = line.trim();
      if (fence) {
        if (t === ":::") { out.push({ fence, text: cur.join("\n") }); cur = []; fence = null; }
        else cur.push(line);
        continue;
      }
      const m = t.match(/^:::(theorem|corollary|definition|lemma|recall)\b\s*([\w-]*)\s*(?:\|\s*([^|]*?))?\s*(?:\|.*)?$/);
      if (m) { flush(); fence = { kind: m[1], id: m[2], title: m[3] || "" }; continue; }
      if (!t) flush(); else cur.push(line);
    }
    flush();
    if (fence) out.push({ fence, text: cur.join("\n") });
    return out;
  }
  function statementHtml(f, inner) {
    const head = f.kind === "recall" ? `<strong class="cp-stmt-k">Recall</strong>` : `<strong class="cp-stmt-k">${esc(labels[f.id] || STATEMENT[f.kind])}</strong>`;
    return `<div class="cp-stmt cp-stmt-${f.kind}"${f.id ? ` id="cp-${f.id}"` : ""}><p class="cp-stmt-h">${head}${f.title ? ` <span class="cp-stmt-t">${f.kind === "recall" ? inline(f.title) : `(${inline(f.title)})`}</span>` : ""}</p>${inner}</div>`;
  }
  // Optional self-checks have no saved attempt or score.
  function refresherHtml(section, question, answer) {
    const target = root.MATH_CURRICULUM_SHELF.books.find(b => section.startsWith(b.prefix + "."));
    const link = target && resolveLoc(target, section);
    const review = link ? '<a class="cp-ref" data-cp-review ' + locTo(target, link) + '>Review ' + section + ' · ' + esc(link.title) + '</a>' : "";
    return '<aside class="cp-refresher" id="cp-review-' + section + '"><p><strong>Quick check</strong> ' + inline(question) + '</p>' +
      '<details><summary>Check your reasoning</summary><p>' + inline(answer) + '</p></details>' + review + '</aside>';
  }

  function text(src) {
    return blocks(src).map(({ text: t, fence }) => {
      if (fence) return statementHtml(fence, text(t));
      const b = t.trim();
      let m;
      if ((m = b.match(/^\{\{refresh:([A-Z]\d\.\d+\.\d+)\|([^|\n]+)\|([^|\n]+)\}\}$/))) return refresherHtml(m[1], m[2], m[3]);
      if (b.startsWith("### ")) return `<h5 class="try-sub body-sub">${inline(b.slice(4))}</h5>`;
      if ((m = b.match(/^\{\{fig:([\w-]+)\}\}$/))) return figure(m[1]);
      if ((m = b.match(/^\{\{item:([\w-]+)\}\}$/))) return itemHtml(m[1]);
      if (b.startsWith("$$") && b.endsWith("$$")) return `<div class="cp-display">${esc(b)}</div>`;
      const ls = b.split("\n").map(l => l.trim());
      if (ls.every(l => l.startsWith("|"))) {
        // A table: the first row is the header. It scrolls sideways by itself on a narrow screen.
        const cells = l => l.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => inline(c.trim()));
        const [head, ...rows] = ls.filter(l => !/^\|[\s|:-]+\|$/.test(l)).map(cells);
        return `<div class="cp-table-wrap"><table class="cp-table"><thead><tr>${head.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      }
      // Prose lines and list lines may share a block ("Then" followed by its cases): each run of
      // prose is a paragraph, each run of "- " lines a list, each run of "1. " lines numbered steps.
      const kind = l => l.startsWith("- ") ? "ul" : /^\d+\. /.test(l) ? "ol" : "p";
      const runs = [];
      for (const l of ls) {
        const k = kind(l), last = runs[runs.length - 1];
        if (last && last.k === k) last.ls.push(l); else runs.push({ k, ls: [l] });
      }
      return runs.map(({ k, ls: r }) =>
        k === "ul" ? `<ul class="cp-list">${r.map(l => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`
        : k === "ol" ? `<ol class="cp-list cp-steps">${r.map(l => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`
        : `<p>${inline(r.join(" "))}</p>`).join("");
    }).join("");
  }

  // ---------- checkpoints, examples and problems ----------
  // A checkpoint sits in the running text with a faint rule at its left; an example is a
  // subheading over its problem and solution; Practice, Review and Challenge Problems use the
  // books' problem box. Every answer is checked the same way, and every solution
  // opens under a hairline and can be hidden again.
  const answerKey = id => chapterKey + "#" + id;
  const solveLabel = open => open ? "Hide Solution" : "Show Solution";
  function isOpen(saved) { return saved.open === true || (saved.ok === true && saved.open !== false); }
  const resultHtml = (res, a, it) => res === "right" ? "<strong>Correct.</strong>"
    : res === "wrong" ? "<strong>Not correct yet.</strong> " + (it && !it.choices && !it.ordered && !it.variable && partly(it, a)
      ? "What you entered is right, but something is missing." : "Check your work and try again, or show the solution.") : "";
  // A contest multiple-choice answer given as a letter is compared as a letter; an answer that is an
  // expression in a variable (the item names it) by sampling; any other answer through the shared exact comparison.
  const letterKey = it => !it.choices && /^[A-E]$/.test(it.answer);
  // The letter in "E", "(e)", "E." or "Choice E"; "" when something else was typed, such as the choice's value.
  const choiceLetter = a => (/^(?:(?:choice|option|answer)\b[\s:]*)?\(?([A-Z])\)?[.:]?$/i.exec(a.trim()) || ["", ""])[1].toUpperCase();
  const grade = (it, a) => it.choices ? a === it.answer
    : letterKey(it) ? choiceLetter(a) === it.answer
    : it.variable ? !!(root.LearnAnswer && root.LearnAnswer.sameExpression(a, it.answer, it.variable))
    : typedRight(it, a);
  function partly(it, a) {
    try { return root.LearnAnswer.incomplete(root.LearnAnswer.read(a, it), it.answer); } catch (e) { return false; }
  }
  function typedRight(it, a) {
    try { return root.LearnAnswer.same(root.LearnAnswer.read(a, it), it.answer, it.ordered); } catch (e) { return false; }
  }
  // A checked answer is graded again whenever it is shown, so a verdict saved before a key or the grading
  // was corrected does not stand. What is saved stays as it was, and showing a page is no new attempt.
  function savedFor(id, it) {
    const saved = progress().checks[answerKey(id)] || {};
    if (it.proof || !saved.a || saved.ok === undefined) return saved;
    // A value typed where a letter was asked for was marked wrong before 2026-12-26; it has no verdict now.
    return Object.assign({}, saved, { ok: letterKey(it) && !choiceLetter(saved.a) ? undefined : grade(it, saved.a) });
  }
  function answerBlock(id, it) {
    const saved = savedFor(id, it);
    const open = isOpen(saved), res = saved.ok === true ? "right" : saved.a && saved.ok === false ? "wrong" : "";
    const show = `<button type="button" class="hp-btn hp-btn-soft cp-show${open ? " is-open" : ""}" data-cp-show="${id}" aria-expanded="${open}"${saved.a || open ? "" : ' aria-disabled="true"'}>${solveLabel(open)}</button>`;
    // A proof problem has no answer to check: the student writes the argument, and the solution
    // becomes available once something is written.
    if (it.proof) {
      return `<div class="cp-work cp-work-proof">
          <span class="learn-note" id="proof-help-${id}">Self-check only. Compare your proof with the solution and check that each step follows from the givens or an earlier result.</span>
          <textarea aria-describedby="proof-help-${id}" class="cp-proof" rows="3" data-cp-proof="${id}" aria-label="Your proof for ${esc(labels[id] || "this problem")}" placeholder="Write your proof here.">${esc(saved.a || "")}</textarea>
          <span class="cp-btns">${show}</span>
        </div>
      <p class="lc-result lc-unread" data-cp-result="${id}" role="status" hidden></p>
      <div class="lp-sol cp-sol" data-cp-sol="${id}"${open ? "" : " hidden"}><p class="lp-sol-title">Solution:</p>${text(it.solution)}${noteHtml(id)}</div>`;
    }
    const work = it.choices
      ? `<div class="cp-choices" role="group" aria-label="${esc(labels[id] || "Choices")}">${it.choices.map((c, i) => {
          const L = String.fromCharCode(65 + i), picked = saved.a === L;
          return `<button type="button" class="cp-choice${picked ? (saved.ok ? " is-right" : " is-wrong") : ""}" data-cp-pick="${id}" data-choice="${L}" aria-pressed="${picked}"><span class="cp-choice-l">${L}</span><span class="cp-choice-t">${inline(c)}</span></button>`;
        }).join("")}</div><div class="cp-work cp-work-choice">${show}</div>`
      : `<div class="cp-work">
          <input class="cp-input" type="text" inputmode="text" autocomplete="off" spellcheck="false" data-cp-input="${id}"${it.prompt ? ` aria-describedby="prompt-${id}"` : ""} aria-label="Your answer to ${esc(labels[id] || "this problem")}" value="${esc(saved.a || "")}" placeholder="Your answer">
          <span class="cp-btns"><button type="button" class="hp-btn cp-go" data-cp-check="${id}">Check</button>${show}</span>
        </div>`;
    return `${work}
      <p class="lc-result${res ? " lc-" + res : ""}" data-cp-result="${id}" role="status"${res ? "" : " hidden"}>${resultHtml(res, saved.a, it)}</p>
      <div class="lp-sol cp-sol" data-cp-sol="${id}"${open ? "" : " hidden"}><p class="lp-sol-title">Solution:</p>${text(it.solution)}${noteHtml(id)}</div>`;
  }
  // A note of the student's own (owner, 2026-12-23), at the very bottom of every solution: a blue line,
  // "+ Add a note", that turns into a small box in place, like "+ Add a description" in a list, and
  // works like it: Enter or leaving the box keeps the note, Shift+Enter adds a line, Escape puts
  // back what was there, an empty box removes the note, and a kept note opens again when pressed.
  function noteHtml(id) {
    const note = progress().notes[answerKey(id)] || "", name = esc(labels[id] || "this problem");
    return `<div class="cp-note-line">${note
      ? `<button type="button" class="ge-note cp-own-note" data-cp-note="${id}" title="Change the note">${kit.noteText(note)}</button>`
      : `<button type="button" class="ge-link cp-add-note" data-cp-note="${id}" aria-label="Add a note to ${name}">+ Add a note</button>`}</div>`;
  }
  const fitNote = box => { box.style.height = "auto"; box.style.height = box.scrollHeight + "px"; };
  function setNote(id, note) {
    const notes = progress().notes, key = answerKey(id);
    if (note.trim()) notes[key] = note; else delete notes[key];
  }
  function editNote(btn) {
    const id = btn.dataset.cpNote, box = document.createElement("textarea");
    box.className = "ge-note-input cp-note-input";
    box.dataset.cpNoteBox = id; box.rows = 1; box.maxLength = 1000;
    box.setAttribute("aria-label", "Your note on " + (labels[id] || "this problem"));
    box.placeholder = "Write a note. Shift+Enter adds a line.";
    box.value = box.defaultValue = progress().notes[answerKey(id)] || "";
    btn.replaceWith(box);
    fitNote(box);
    box.focus(); box.setSelectionRange(box.value.length, box.value.length);
  }
  // Turns the box back into the line it came from. The text is saved as it is typed, so nothing
  // is lost if the page closes first; Escape puts the earlier note back.
  function closeNote(box, cancel, refocus) {
    if (box.dataset.closed) return;
    box.dataset.closed = "1";
    const id = box.dataset.cpNoteBox;
    setNote(id, cancel ? box.defaultValue : box.value.replace(/^\n+/, "").replace(/\s+$/, ""));
    save();
    const line = box.closest(".cp-note-line"); if (!line) return;
    line.outerHTML = noteHtml(id);
    if (refocus) document.querySelector(`.cp-root [data-cp-note="${id}"]`)?.focus();
  }
  // Hints (AUTHORING-STANDARD §14; owner, 2026-11-29): one line of text per hint, reading "Hint", under the
  // statement. Clicking it shows the hint in place after an italic "Hint:"; clicking "Hint" again hides it and
  // the word returns to plain text. Each line toggles on its own, and which are open is kept with the problem.
  function hintOpen(id) { const h = (progress().checks[answerKey(id)] || {}).hintsOpen; return Array.isArray(h) ? h : []; }
  function hintLine(id, it, k, open) {
    // Several hints are told apart by number for screen readers; the line itself still reads Hint.
    const n = (it.hints || []).length > 1 ? ` aria-label="Hint ${k + 1} of ${it.hints.length}"` : "";
    return `<p class="cp-hint${open ? " is-open" : ""}"><button type="button" class="cp-hint-btn" data-cp-hint="${id}" data-k="${k}" aria-expanded="${open}"${n}>Hint</button>`
      + `<span class="cp-hint-t"${open ? "" : " hidden"}>: ${inline(it.hints[k])}</span></p>`;
  }
  function hintHtml(id, it) {
    const hs = it.hints || []; if (!hs.length) return "";
    const open = hintOpen(id);
    return `<div class="cp-hints" data-cp-hints="${id}">${hs.map((h, k) => hintLine(id, it, k, !!open[k])).join("")}</div>`;
  }
  function toggleHint(id, k, art) {
    const it = chapter && chapter.items[id]; if (!it || !it.hints || !it.hints[k]) return;
    const key = answerKey(id), open = hintOpen(id).slice(); open[k] = !open[k];
    progress().checks[key] = Object.assign({}, progress().checks[key], { hintsOpen: open });
    save();
    const btn = art.querySelector(`[data-cp-hint="${id}"][data-k="${k}"]`); if (!btn) return;
    const line = btn.closest(".cp-hint"), t = line.querySelector(".cp-hint-t");
    line.classList.toggle("is-open", open[k]); btn.setAttribute("aria-expanded", String(open[k])); t.hidden = !open[k];
    if (open[k]) typeset(t);
  }
  // A contest problem's statement, from the archive, and its source apart from the label.
  function sourceHtml(it) {
    if (!it.slug) return "";
    const p = kit && kit.problem(it.slug);
    return `<span class="cp-src">${p ? `<a href="#/problem/${p.slug}">${esc(p.ref)}</a>` : esc(it.slug)}</span>`;
  }
  function givenHtml(it) {
    if (it.problem) return text(it.problem);
    if (!it.slug) return "";
    const p = kit && kit.problem(it.slug);
    if (p && p.hasStatement) return `<section class="prob-st lp-st" data-cp-statement="${esc(it.slug)}" hidden><div class="prob-statement"></div></section>`;
    if (p && p.url) return `<p class="prob-note" data-statement-fallback><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Read the problem on the official archive</a></p>`;
    return `<p class="prob-note">The statement is not available in the app.</p>`;
  }
  // Three marks after a problem's number (owner, 2026-12-24), all picked by hand and kept with the chapter:
  // essential, for the first pass through a long practice set (the section's "essential" list), one star
  // for a hard problem and two for a very hard one ("marks" in the chapter's file). Each is a button: a click
  // opens the app's small popup, which explains it; pointing at it does nothing (owner, 2026-12-24).
  const MARK_STAR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2.05 4.35 4.75.63-3.48 3.3.88 4.72L8 11.9l-4.2 2.3.88-4.72L1.2 6.18l4.75-.63z"/></svg>';
  const MARKS = {
    essential: { name: "Essential", text: "Do this problem on your first pass through the set.", svg: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 1.4h1.5v13.2H3.2zM5.6 2.2h7.6l-2.3 3.1 2.3 3.1H5.6z"/></svg>' },
    hard: { name: "Hard", text: "This problem is hard for this book. Expect to look for the idea yourself.", svg: MARK_STAR },
    veryHard: { name: "Very hard", text: "This is one of the hardest problems in this book. Take your time with it.", svg: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.50 5.40L6.93 8.83L10.64 9.13L7.81 11.55L8.67 15.17L5.50 13.23L2.33 15.17L3.19 11.55L0.36 9.13L4.07 8.83zM11.60 0.40L12.82 3.33L15.97 3.58L13.57 5.64L14.30 8.72L11.60 7.07L8.90 8.72L9.63 5.64L7.23 3.58L10.38 3.33z"/></svg>' }
  };
  let essential = new Set();
  const markHtml = kind => `<button type="button" class="cp-mark cp-mark-${kind}" data-cp-mark="${kind}" aria-expanded="false" aria-label="${MARKS[kind].name}: ${MARKS[kind].text}">${MARKS[kind].svg}</button>`;
  // {{mark:hard}} in a page's text is the bare symbol, beside the words that name it (How to Use This Book).
  const markSign = kind => MARKS[kind] ? `<span class="cp-mark cp-mark-${kind}">${MARKS[kind].svg}</span>` : "";
  const starsOf = id => { const m = (chapter && chapter.marks) || {}; return (m.veryHard || []).includes(id) ? "veryHard" : (m.hard || []).includes(id) ? "hard" : ""; };
  const marksHtml = id => [essential.has(id) ? "essential" : "", starsOf(id)].filter(Boolean).map(markHtml).join("");
  // A practice set with essential problems says so at its top; the stars have no such line (owner, 2026-12-24).
  // Once every essential problem is correct the note has nothing left to say and goes away (2026-12-26).
  const firstPassDone = () => [...essential].every(id => savedFor(id, chapter.items[id]).ok === true);
  const essentialNote = () => essential.size ? `<p class="learn-note cp-marks-note"${firstPassDone() ? " hidden" : ""}>This is a long set. Do the problems marked ${markSign("essential")} on your first pass, and come back later for the rest. <span class="cp-pass" role="status">${passHtml()}</span></p>` : "";
  // How far the first pass has come, with the next essential problem not tried yet, or once all are tried,
  // the first one whose answer is not correct yet.
  function passHtml() {
    const ids = [...essential], left = ids.filter(id => savedFor(id, chapter.items[id]).ok === undefined);
    if (left.length === ids.length) return `Start with ${passLink(left[0])}.`;
    const missed = ids.filter(id => savedFor(id, chapter.items[id]).ok === false);
    return `You have tried ${ids.length - left.length} of ${ids.length} first pass problems. ${left.length ? `Next: ${passLink(left[0])}.`
      : missed.length ? `${missed.length} ${missed.length === 1 ? "is" : "are"} not correct yet. Start by reviewing ${passLink(missed[0])}.` : ""}`;
  }
  // Keeps the note in step with every answer checked or cleared. Where the browser doesn't hold the page
  // still when something above the reader appears or goes (Safari), the page is scrolled by the difference.
  function updatePass(id, art) {
    const note = art.querySelector(".cp-marks-note"); if (!note) return;
    const at = art.querySelector(`#cp-${CSS.escape(id)}`), top = at && at.getBoundingClientRect().top;
    note.querySelector(".cp-pass").innerHTML = passHtml();
    note.hidden = firstPassDone();
    if (at && !CSS.supports("overflow-anchor", "auto")) root.scrollBy({ top: at.getBoundingClientRect().top - top, behavior: "instant" });
  }
  const passLink = id => `<a class="cp-ref" ${refTo(hashFor(book, chap, curPage), `cp-${id}`)}>${esc(labels[id])}</a>`;
  function itemHtml(id) {
    const it = chapter.items[id];
    if (!it) return `<p class="prob-note">[Missing item: ${esc(id)}]</p>`;
    const label = esc(labels[id] || KIND[it.kind] || "Problem");
    const prompt = it.prompt && !it.choices ? `<p class="cp-prompt" id="prompt-${id}">${inline(it.prompt)}</p>` : "";
    if (it.kind === "checkpoint") {
      return `<div class="cp-try" id="cp-${id}"><p class="cp-try-h"><strong class="cp-k">${label}</strong></p>${text(it.q)}${prompt}${answerBlock(id, it)}</div>`;
    }
    if (it.kind === "example") {
      return `<div class="cp-ex" id="cp-${id}"><h5 class="try-sub body-sub cp-ex-h"><span class="cp-k">${label}</span>${it.title ? ` <span class="cp-ex-t">${inline(it.title)}</span>` : ""}</h5>
        ${it.slug ? `<p class="cp-from">${sourceHtml(it)}</p>` : ""}
        <div class="cp-given">${givenHtml(it)}</div>
        <p class="lp-sol-title">Solution:</p>${text(it.solution)}${noteHtml(id)}</div>`;
    }
    const head = `<div class="lp-prob-head cp-prob-head"><span class="lp-prob-n">${label}</span>${marksHtml(id)}${sourceHtml(it)}</div>`;
    return `<div class="lp-prob cp-prob" id="cp-${id}">${head}${givenHtml(it)}${hintHtml(id, it)}${prompt}${answerBlock(id, it)}</div>`;
  }

  // ---------- the book view ----------
  const PAGE_KIND = { "": "Introduction", close: "Summary", review: "Problems", challenge: "Problems" };
  // Every page of the book in reading order: the front matter, each chapter's pages, the back matter.
  const bookPages = b => unitsOf(b).flatMap(ch => pagesOf(ch).map(page => ({ ch, page, info: pageInfo(null, ch, page) })));
  const pageLabel = x => x.label || (x.info.code ? `${x.info.code} ${x.info.title}` : x.info.title);
  const hrefOf = (b, x) => x.hash || hashFor(b, x.ch, x.page || "");
  const plain = t => String(t).replace(/\$/g, "").replace(/\\[a-z]+/gi, "").replace(/[{}]/g, "");
  function arrow(b, x, dir) {
    const icon = kit.icon(dir < 0 ? "chevron-left" : "chevron-right");
    if (!x) return `<span class="bk-arrow is-off" aria-hidden="true">${icon}</span>`;
    const label = x.page === undefined && !x.hash ? unitName(x.ch) : pageLabel(x);
    return `<a class="bk-arrow" href="${hrefOf(b, x)}" aria-label="${dir < 0 ? "Previous" : "Next"}: ${esc(plain(label))}" title="${esc(plain(label))}">${icon}</a>`;
  }
  function railHtml(b, ch, pages) {
    const tab = c => {
      const ps = pages.filter(x => x.ch === c), cur = c === ch;
      return `<a class="bk-tab bk-scrub${cur ? " is-current" : ""}" href="${hashFor(b, c, "")}"${cur ? ' aria-current="page"' : ""}><span class="bk-tab-n">${esc(chapterNum(c))}</span><span class="bk-ticks" aria-hidden="true">${ps.map(x => `<i data-href="${hashFor(b, c, x.page)}"></i>`).join("")}</span><span class="bk-tip"><span class="bk-tip-ch">${esc(unitName(c))}</span>${ps.length > 1 ? ps.map((x, i) => `<span class="bk-tip-p" data-i="${i}" hidden>${esc(pageLabel(x))}</span>`).join("") : ""}</span></a>`;
    };
    const home = contentsHash(b), cur = !ch;
    return `<nav class="bk-rail" aria-label="Chapters">
        <a class="bk-tab bk-scrub${cur ? " is-current" : ""}" href="${home}"${cur ? ' aria-current="page"' : ""}><span class="bk-tab-n">C</span><span class="bk-ticks" aria-hidden="true"><i data-href="${home}"></i></span><span class="bk-tip"><span class="bk-tip-ch">Contents</span></span></a>
        ${unitsOf(b).map(tab).join("")}
      </nav>`;
  }
  // ch is null on the book's contents page.
  function shellHtml(b, ch, page, main) {
    const pages = bookPages(b), at = ch ? pages.findIndex(x => x.ch === ch && x.page === page) : -1;
    const TOC = { hash: contentsHash(b), label: "Contents" };
    const here = at >= 0 ? pages[at] : TOC, prev = at > 0 ? pages[at - 1] : at === 0 ? TOC : null, next = at < 0 ? pages[0] : pages[at + 1] || null;
    const units = unitsOf(b), ci = ch ? units.indexOf(ch) : -1, pc = ci > 0 ? units[ci - 1] : null, nc = ch ? units[ci + 1] : units[0];
    const bar = (cls, label, title, l, r) => `<div class="bk-bar ${cls}"><span class="bk-bar-k">${label}</span>${title}<span class="bk-arrows">${l}${r}</span></div>`;
    const num = ch && chapterNum(ch);
    const bar1 = !ch ? bar("bk-bar1", "Book", `<span class="bk-bar-t">${esc(b.title)}</span>`, "", "")
      : bar("bk-bar1", ch.matter ? "Book" : `Chapter ${num}`, `<a class="bk-bar-t" href="${hashFor(b, ch, "")}">${esc(ch.title)}</a>`,
        arrow(b, pc && { ch: pc }, -1), arrow(b, nc && { ch: nc }, 1));
    const kind = !ch ? "Page" : ch.matter ? (page === "review" ? "Problems" : ch.matter === "front" ? "Front matter" : "Back matter")
      : isSection(page) ? "Section" : PAGE_KIND[page];
    const bar2 = bar("bk-bar2", kind, `<span class="bk-bar-t">${esc(pageLabel(here))}</span>`, arrow(b, prev, -1), arrow(b, next, 1));
    const foot = (x, dir) => x ? `<a class="bk-foot-link bk-foot-${dir < 0 ? "prev" : "next"}" href="${hrefOf(b, x)}" aria-label="${dir < 0 ? "Previous" : "Next"}: ${esc(plain(pageLabel(x)))}">${dir < 0 ? `<span class="bk-foot-a">${kit.icon("chevron-left")}</span>` : ""}<span class="bk-foot-t">${esc(pageLabel(x))}</span>${dir > 0 ? `<span class="bk-foot-a">${kit.icon("chevron-right")}</span>` : ""}</a>` : "<span></span>";
    const where = !ch ? "Contents" : ch.matter ? `${ch.title} &middot; ${esc(here.info.title)}`
      : `Chapter ${num} &middot; ${`Page ${pages.filter(x => x.ch === ch).indexOf(here) + 1} of ${pageCount(b, ch)}`}`;
    const step = (x, dir) => x ? `<a class="bk-mnav-step" href="${hrefOf(b, x)}" aria-label="${dir < 0 ? "Previous" : "Next"} page">${kit.chevron(dir)}</a>` : `<span class="bk-mnav-step is-off" aria-hidden="true">${kit.chevron(dir)}</span>`;
    const mnav = `<nav class="bk-mnav" aria-label="Chapters and sections">
        <div class="bk-mnav-k"><span class="bk-mnav-book">${esc(b.title)}</span> &middot; ${where}</div>
        <div class="bk-mnav-pin"><div class="bk-mnav-row">${step(prev, -1)}
          <select class="bk-mnav-sel" data-cp-go aria-label="Go to a chapter or page">
            <option value="#/learn">All textbooks</option>
            <option value="${contentsHash(b)}"${!ch ? " selected" : ""}>Contents</option>
            ${units.map(c => `<optgroup label="${c.matter ? esc(c.title) : `Chapter ${esc(chapterNum(c))}: ${esc(c.title)}`}">${pages.filter(x => x.ch === c).map(x => `<option value="${hashFor(b, c, x.page)}"${x === here ? " selected" : ""}>${esc(plain(pageLabel(x)))}</option>`).join("")}</optgroup>`).join("")}
          </select>${step(next, 1)}</div>
          <div class="book-search-mobile">${bookSearchHtml("mobile")}</div></div>
      </nav>`;
    // Book search (B6 §5.3) is in the header bars on every page of the book, the contents page
    // included, and under the page menu on a phone, so it stays in one place from page to page (owner, 2026-12-12).
    const search = bookSearchHtml("header");
    return `<div class="learn-page lesson-page bk-view cp-root cp-${b.id.replace(/-\d$/, "")}" data-chapter="${esc(b.id + "/" + (ch ? ch.id : "contents"))}">
        ${railHtml(b, ch, pages)}
        <div class="bk-body">
          ${mnav}
          <header class="bk-bars cp-bars cp-has-cover cp-has-search"><a class="bk-bars-cover cp-bars-cover" href="${contentsHash(b)}" aria-label="${esc(b.title)}: contents">${coverHtml(b, "s")}</a><div class="bk-bars-navigation">${bar1}${bar2}</div>${search}</header>
          <div class="lp-grid">
            <article class="lp-main">${main}<nav class="bk-foot">${foot(prev, -1)}<a class="bk-foot-top" href="#" data-bk-top>Back to top</a>${foot(next, 1)}</nav></article>
            <aside class="lp-drawer" aria-label="Card" hidden></aside>
          </div>
        </div>
      </div>`;
  }
  // ---------- covers (owner, 2026-12-05) ----------
  // A gradient book with a spine, a small series line ("Volume II"), the subject, a line-drawn motif
  // and, on the large cover of the book's own page only, the book's size (owner, 2026-12-23). Each subject has its colours; Volume I is lighter and Volume III darker, and
  // each volume has its own motif.
  const f1 = x => x.toFixed(1);
  const ring = (n, r, cx = 50, cy = 50, start = 0) => Array.from({ length: n }, (_, k) => [cx + r * Math.sin(start + 2 * Math.PI * k / n), cy - r * Math.cos(start + 2 * Math.PI * k / n)]);
  const dotAt = ([x, y], r = 4.5, cls = "mf") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" class="${cls}" />`;
  const COVER_MOTIFS = {
    // a line crossing its axes; a sine wave; a cubic with its three roots
    algebra: [`<path d="M14 70 H86 M34 14 V86" class="mg" /><path d="M16 88 L82 20" />`,
      `<path d="M10 50 H90 M18 14 V86" class="mg" /><path d="M18 50 C30 8 42 8 50 50 S70 92 82 50" />`,
      `<path d="M10 54 H90" class="mg" /><path d="M14 90 C22 20 38 20 50 54 S78 88 86 18" />`],
    // a triangle and its medians; a cyclic quadrilateral with its diagonals; nested squares turning about a center
    geometry: [`<path d="M50 16 L16 80 H84 Z" /><path d="M50 16 V80 M16 80 L67 48 M84 80 L33 48" class="mg" />`,
      (() => { const q = [0.3, 2.05, 3.5, 4.95].map(t => ring(1, 34, 50, 50, t)[0]); return `<circle cx="50" cy="50" r="34" /><path d="M${q.map(p => p.map(f1).join(" ")).join(" L")} Z" /><path d="M${q[0].map(f1).join(" ")} L${q[2].map(f1).join(" ")} M${q[1].map(f1).join(" ")} L${q[3].map(f1).join(" ")}" class="mg" />`; })(),
      [36, 28, 21.5].map((r, k) => `<path d="M${ring(4, r, 50, 50, k * 0.28 + Math.PI / 4).map(p => p.map(f1).join(" ")).join(" L")} Z" />`).join("")],
    // multiples of 3 among 1 to 20; doubling modulo 7 round a clock; lattice points on a hyperbola
    "number-theory": [Array.from({ length: 20 }, (_, k) => dotAt([20 + 15 * (k % 5), 26 + 16 * Math.floor(k / 5)], (k + 1) % 3 ? 2.2 : 4.6)).join(""),
      (() => { const p = ring(7, 34); return `<circle cx="50" cy="50" r="34" class="mg" />${p.map((q, k) => `<path d="M${q.map(f1).join(" ")} L${p[(2 * k) % 7].map(f1).join(" ")}" />`).join("")}${p.map(q => dotAt(q, 3.6)).join("")}`; })(),
      `<path d="M14 86 H88 M14 86 V12" class="mg" /><path d="M20 14 C24 60 40 74 88 78" />${[[22, 26], [30, 56], [46, 70], [70, 76]].map(q => dotAt(q, 4)).join("")}`],
    // Pascal's triangle; a probability tree; three sets for inclusion and exclusion
    combinatorics: [[0, 1, 2, 3, 4].map(r => Array.from({ length: r + 1 }, (_, k) => dotAt([50 + (k - r / 2) * 15, 18 + r * 16], r === 4 && (k === 1 || k === 3) ? 4.6 : 3.2))).flat().join(""),
      `<path d="M14 50 L50 28 M14 50 L50 72 M50 28 L86 16 M50 28 L86 40 M50 72 L86 60 M50 72 L86 84" />${[[14, 50], [50, 28], [50, 72], [86, 16], [86, 40], [86, 60], [86, 84]].map(q => dotAt(q, 4)).join("")}`,
      `<circle cx="38" cy="40" r="22" /><circle cx="62" cy="40" r="22" /><circle cx="50" cy="61" r="22" />`],
    // the book of one volume: a curve, the line that touches it, and the area under it in strips
    calculus: [`<path d="M12 86 H90" class="mg" /><path d="M22 86 V71.6 M30 86 V70.2 M38 86 V67.6 M46 86 V63.6 M54 86 V57.7 M62 86 V49.6 M70 86 V39.1 M78 86 V25.8" class="mg" /><path d="M14 72 C44 72 64 56 84 14" /><path d="M30 82.2 L88 23.7" stroke-width="2" />${dotAt([58.1, 53.9], 4.6)}`]
  };
  const ROMAN = ["I", "II", "III"];
  // A book of one volume (Calculus) has no number in its id. It comes after every volume and suits no level in particular.
  const volumeOf = b => +(b.id.match(/-(\d)$/) || [])[1] || Infinity;
  const oneVolume = b => volumeOf(b) === Infinity;
  // The volume that suits a rating, a student's or a problem's. The books' contest problems have
  // median ratings near 1620, 2010 and 2400, so the lines stand about halfway between them.
  const volumeFor = elo => !Number.isFinite(elo) ? null : elo < 1800 ? 1 : elo < 2200 ? 2 : 3;
  function coverHtml(b, size) {
    const subject = b.id.replace(/-\d$/, ""), vol = oneVolume(b) ? 1 : volumeOf(b), name = b.title.replace(/\s+[IV]+$/, "");
    const motif = (COVER_MOTIFS[subject] || COVER_MOTIFS.geometry)[vol - 1] || "";
    const sections = b.chapters.reduce((n, c) => n + pageCount(b, c), 0);
    return `<span class="bk-cover cp-bk cp-bk-${subject} ${oneVolume(b) ? "" : `cp-bkv${vol} `}bk-${size}" aria-hidden="true">
        <span class="bk-series">${oneVolume(b) ? "One volume" : `Volume ${ROMAN[vol - 1]}`}</span>
        <span class="bk-name${/ & /.test(name) ? " bk-name-amp" : ""}${/\S{12,}/.test(name) ? " bk-name-long" : ""}">${esc(name).replace(/ &amp; /g, " &amp;\u00a0")}</span>
        <svg class="bk-motif" viewBox="0 0 100 100">${motif}</svg>
        ${size !== "l" ? "" : `<span class="bk-size"><span>${b.chapters.length} chapters &middot;</span> <span>${sections} sections</span></span>`}
      </span>`;
  }
  // The line above every page of a book: the way back to the other books (owner, 2026-12-23). Its text has
  // one length on every page, so the link is always in the same place.
  const note = `<p class="cp-note">One of thirteen textbooks. Your answers and the pages you visited are saved in this browser. <a href="#/learn">All textbooks</a></p>`;

  // The shelf on the Learn page: one row per subject, its three volumes side by side (owner, 2026-12-05).
  const shelfHtml = () => `<div class="bk-shelf bk-shelf-m cp-shelf-grid">${root.MATH_CURRICULUM_SHELF.books.map(b => `<a class="bk-tile" href="${contentsHash(b)}" aria-label="${esc(b.title)}">${coverHtml(b, "m")}<span class="bk-tile-role">${esc(b.subtitle)}.</span></a>`).join("")}</div>`;

  // ---------- the book's contents page ----------
  // Front matter, the chapters with their sections, and the back matter. "Show sections and
  // examples" adds, under each section, its Theorems and its Examples by title (B6 §5.1).
  // The page read most recently, in one book or in all of them, to continue from.
  function continueIn(only) {
    let last = null;
    for (const [k, t] of Object.entries(progress().read)) if ((!only || k.startsWith(only.id + "/")) && (!last || t > last.t)) last = { k, t };
    if (!last) return null;
    const [bookId, unit, page] = last.k.split("/");
    const b = root.MATH_CURRICULUM_SHELF.books.find(x => x.id === bookId), ch = b && unitsOf(b).find(c => c.id === unit);
    const info = ch && pageInfo(null, ch, page === "intro" ? "" : page);
    return info ? { b, ch, page: page === "intro" ? "" : page, info, href: hashFor(b, ch, page === "intro" ? "" : page) } : null;
  }
  // The titles of a chapter's statements and Examples come from its own file: until the book is
  // loaded, "Show sections and examples" has nothing to add and waits for it.
  const BOOK_LEVELS = ["For the AMC 8 and the first half of the AMC 10.", "For the AMC 10 and 12 and the first AIME problems.", "For the AIME and harder contests."];
  function contentsHtml(b) {
    const units = unitsOf(b), detailed = !!progress().tocDetail;
    const guide = units.find(c => c.matter && c.pages.some(p => p.slug === "how-to-use"));
    const read = progress().read;
    const at = continueIn(b);
    const start = at ? { href: at.href, label: `Continue with ${plain(pageLabel(at))}` }
      : { href: hashFor(b, units[0], ""), label: `Start with ${units[0].pages[0].title}` };
    const sectionDetail = (ch, L, k) => {
      if (!L) return "";
      const page = String(k + 1);
      const st = L.stmts.filter(x => x.page === page), ex = L.examples.filter(x => x.page === page);
      if (!st.length && !ex.length) return "";
      const row = (id, t) => `<li><a class="cp-ref" ${refTo(hashFor(b, ch, page), `cp-${id}`)}>${esc(L.labels[id])}</a> <span class="cp-toc-dt">${inline(t)}</span></li>`;
      return `<ul class="cp-toc-d">${st.map(x => row(x.id, L.titles[x.id] || L.names[x.id])).join("")}${ex.map(x => row(x.id, (chapterData(b, ch).items[x.id] || {}).title || "")).join("")}</ul>`;
    };
    const unit = c => {
      if (c.matter) return `<li class="bk-toc-ch cp-toc-matter"><a class="bk-toc-chh" href="${hashFor(b, c, "")}"><span class="lb-code">${esc(c.tab)}</span><span class="bk-toc-t">${esc(c.title)}</span></a>
          <ol class="lb-lessons">${c.pages.map(p => `<li class="lb-lesson"><a href="${hashFor(b, c, p.slug)}"><span class="lb-title">${esc(p.title)}</span>${read[b.id + "/" + c.id + "/" + p.slug] ? '<span class="lb-n cp-read">Visited</span>' : ""}</a></li>`).join("")}</ol></li>`;
      const L = labelsOf(b, c);
      return `<li class="bk-toc-ch"><a class="bk-toc-chh" href="${hashFor(b, c, "")}"><span class="lb-code">${esc(c.id)}</span><span class="bk-toc-t">${esc(c.title)}</span><span class="bk-toc-meta"><span class="lb-n">${pageCount(b, c)} sections</span></span></a>
          <ol class="lb-lessons">${pagesOf(c).map(pg => {
            const x = pageInfo(null, c, pg);
            return `<li class="lb-lesson cp-toc-s"><a href="${hashFor(b, c, pg)}"><span class="lb-code">${esc(x.code)}</span><span class="lb-title">${esc(x.title)}</span>${read[b.id + "/" + c.id + "/" + (pg || "intro")] ? '<span class="lb-n cp-read">Visited</span>' : ""}</a>${isSection(pg) ? sectionDetail(c, L, +pg - 1) : ""}</li>`;
          }).join("")}</ol></li>`;
    };
    const nSec = b.chapters.reduce((a, c) => a + pageCount(b, c), 0);
    return `${note}<div class="bk-hero">${coverHtml(b, "l")}<div class="bk-hero-text">
        <h1 class="learn-h">${esc(b.title)}</h1>
        <p class="learn-note">${esc(b.subtitle || "")}</p>
        <p class="bk-stats">${b.chapters.length} chapters &middot; ${nSec} sections</p>
        <p class="bk-level">${oneVolume(b) ? "For students who know the algebra of the AMC 12 and no calculus yet." : BOOK_LEVELS[volumeOf(b) - 1]}${guide ? ` <a href="${hashFor(b, guide, "how-to-use")}">Is this book for you?</a>` : ""}</p>
        <button type="button" class="bk-reset" data-cp-reset>Reset textbook</button>
        <a class="hp-btn bk-start" href="${start.href}">${esc(start.label)} ${kit.icon("arrow-right")}</a>
      </div></div>
      <div class="cp-toc-top"><h3 class="bk-toc-h">Contents</h3>
        <button type="button" class="hp-btn hp-btn-soft cp-toc-toggle" data-cp-detail aria-pressed="${detailed}">${detailed ? "Hide" : "Show"} sections and examples</button></div>
      <ol class="bk-toc cp-toc${detailed ? " is-detailed" : ""}">${units.map(unit).join("")}</ol>`;
  }

  // ---------- generated back matter ----------
  const letterOf = t => (plain(t).replace(/^[^\p{L}0-9]+/u, "")[0] || "#").toUpperCase();
  const byName = (a, c) => plain(a).toLowerCase().localeCompare(plain(c).toLowerCase());
  function lettered(entries, row) {
    const groups = [];
    entries.forEach(e => { const L = letterOf(e.sort); let g = groups[groups.length - 1]; if (!g || g.L !== L) groups.push(g = { L, es: [] }); g.es.push(e); });
    return `<p class="cp-az">${groups.map(g => `<a class="cp-ref" ${refTo(hereHash(), `cp-az-${g.L}`)}>${g.L}</a>`).join(" ")}</p>`
      + groups.map(g => `<h3 class="lp-h3 cp-az-h" id="cp-az-${g.L}">${g.L}</h3>${row(g.es)}`).join("");
  }
  // Where a location sits, as a reader would cite it: "G2.2.3" for a section, "Example 2.4" for an item.
  function locHtml(b, loc) {
    const r = resolveLoc(b, loc);
    if (!r) return `<span class="cp-missing">[${esc(loc)}]</span>`;
    const text = r.anchor ? r.label : r.section || (r.ch ? r.ch.id : r.label);
    return `<a class="cp-ref" ${locTo(b, r)}${r.anchor && r.title ? ` title="${esc(plain(r.title))}"` : ""}>${esc(text)}</a>`;
  }
  function glossaryHtml(b, M) {
    const es = (M.glossary || []).slice().map(g => ({ ...g, sort: g.term })).sort((a, c) => byName(a.term, c.term));
    const card = id => { const name = kit && kit.cardName(id); return name ? `<a class="card-link" href="#/f/${id}" data-card="${id}">${esc(name)}</a>` : ""; };
    return `<p class="learn-note">The book's terms, each in a sentence or two, with the section that introduces it. A term with a reference card links to the card as well.</p>`
      + lettered(es, list => `<dl class="cp-gloss">${list.map(g => `<div class="cp-gl-e" id="cp-gl-${slugify(g.term)}"><dt>${inline(g.term)}</dt><dd>${inline(g.def)} <span class="cp-at">${[].concat(g.at || []).map(l => locHtml(b, l)).join(", ")}${g.card ? `${g.at ? " &middot; " : ""}Card: ${[].concat(g.card).map(card).join(", ")}` : ""}</span></dd></div>`).join("")}</dl>`);
  }
  // The subject index's links are generated (B6 §5.2): each term carries a pattern ("find"), and its
  // links are the sections where it is taught or used most, with the Examples whose titles name it.
  // A term may instead list its places ("at"), or point to another term ("see").
  const sectionTexts = new Map();
  function sectionsOf(b) {
    if (sectionTexts.has(b)) return sectionTexts.get(b);
    const out = [];
    b.chapters.forEach(ch => {
      const data = chapterData(b, ch); if (!data) return;
      ch.sections.forEach((sec, k) => {
        const body = (data.sections[sec.id] || {}).body || "", items = [];
        body.replace(/\{\{item:([\w-]+)\}\}/g, (m, id) => { if (data.items[id]) items.push(id); });
        const text = [body, ...items.map(id => { const it = data.items[id]; return [it.title, it.q, it.problem, it.solution].filter(Boolean).join("\n"); })].join("\n");
        out.push({ ch, sec, page: String(k + 1), text, examples: items.filter(id => data.items[id].kind === "example").map(id => ({ id, title: data.items[id].title || "" })) });
      });
    });
    sectionTexts.set(b, out);
    return out;
  }
  function indexLocations(b, e) {
    // Curated places come first; a pattern adds the places it finds.
    const manual = [].concat(e.at || []);
    if (!e.find) return manual;
    let re; try { re = new RegExp(e.find, "gi"); } catch (err) { return []; }
    const secs = sectionsOf(b).map((x, i) => ({ x, i, n: (x.text.match(re) || []).length })).filter(y => y.n);
    if (!secs.length) return manual;
    const max = Math.max(...secs.map(y => y.n));
    let keep = secs.filter(y => y.n >= Math.max(2, Math.ceil(0.35 * max))).sort((p, q) => q.n - p.n || p.i - q.i).slice(0, 4);
    if (!keep.length) keep = secs.slice(0, 1);
    keep.sort((p, q) => p.i - q.i);
    const exRe = new RegExp(e.find, "i");
    const ex = sectionsOf(b).flatMap(x => x.examples.filter(t => exRe.test(t.title)).map(t => `${x.ch.id}:${t.id}`)).slice(0, 2);
    const found = [...keep.map(y => y.x.sec.id), ...ex].filter(l => !manual.includes(l));
    // In book order: a chapter's places by section, then its Examples.
    const key = l => { const m = l.match(/^[A-Z]\d\.(\d+)(?:\.(\d+))?(?::(.+))?$/); return m ? [+m[1], m[2] ? +m[2] : m[3] ? 98 : 0] : [999, 0]; };
    return [...manual, ...found].sort((a, c) => { const x = key(a), y = key(c); return x[0] - y[0] || x[1] - y[1]; });
  }
  function indexHtml(b, M) {
    const es = (M.index || []).slice().map(e => ({ ...e, sort: e.term })).sort((a, c) => byName(a.term, c.term));
    return `<p class="learn-note">Concepts, techniques and kinds of problem, with the sections and Examples where each is taught or used decisively.</p>`
      + lettered(es, list => `<ul class="cp-ix">${list.map(e => `<li id="cp-ix-${slugify(e.term)}"><span class="cp-ix-t">${inline(e.term)}</span>${e.see ? ` <span class="cp-at"><em>see</em> <a class="cp-ref" ${refTo(hereHash(), `cp-ix-${slugify(e.see)}`)}>${inline(e.see)}</a></span>` : ` <span class="cp-at">${indexLocations(b, e).map(l => locHtml(b, l)).join(", ")}</span>`}</li>`).join("")}</ul>`);
  }
  function theoremsHtml(b) {
    const all = [];
    const chapters = b.chapters.filter(c => chapterData(b, c)).map(c => {
      const L = labelsOf(b, c);
      const rows = L.stmts.map(x => ({ c, L, x, title: L.titles[x.id] || L.names[x.id] }));
      all.push(...rows);
      return { c, rows };
    });
    const row = r => `<li><a class="cp-ref" ${refTo(hashFor(b, r.c, r.x.page), `cp-${r.x.id}`)}>${esc(r.L.labels[r.x.id])}</a> <span class="cp-ix-t">${inline(r.title)}</span>${r.L.names[r.x.id] && plain(r.L.names[r.x.id]).toLowerCase() !== plain(r.title).toLowerCase() ? ` <span class="cp-at">cited as &ldquo;${inline(r.L.names[r.x.id])}&rdquo;</span>` : ""}</li>`;
    const byCh = chapters.map(({ c, rows }) => rows.length ? `<h3 class="lp-h3"><a class="cp-ref" ${lessonTo(b, c, "")}>${esc(c.id)}</a> ${esc(c.title)}</h3><ul class="cp-ix">${rows.map(row).join("")}</ul>` : "").join("");
    const az = lettered(all.map(r => ({ ...r, sort: r.title })).sort((a, c) => byName(a.title, c.title)), list => `<ul class="cp-ix">${list.map(row).join("")}</ul>`);
    const n = k => all.filter(r => r.x.kind === k).length;
    return `<p class="learn-note">The book's ${n("theorem")} theorems, ${n("corollary")} corollaries${n("lemma") ? `, ${n("lemma")} lemmas` : ""} and ${n("definition")} definitions, with the names the text cites them by.</p>
      <div class="cp-views" role="group" aria-label="Order"><button type="button" class="hp-btn hp-btn-soft" data-cp-view="ch" aria-pressed="true">By chapter</button><button type="button" class="hp-btn hp-btn-soft" data-cp-view="az" aria-pressed="false">A to Z</button></div>
      <div data-cp-pane="ch">${byCh}</div><div data-cp-pane="az" hidden>${az}</div>`;
  }
  // Every archive problem in the book, grouped by contest and year, with its label in the book.
  function sourcesHtml(b) {
    const rows = [];
    const units = [...b.chapters.filter(c => chapterData(b, c)), matterUnits(b).back].filter(Boolean);
    units.forEach(c => {
      const L = labelsOf(b, c); if (!L) return;
      const items = c.matter ? (reviewOf(b) || { items: {} }).items : chapterData(b, c).items;
      L.items.forEach(id => {
        const it = items[id]; if (!it || !it.slug) return;
        const p = kit && kit.problem(it.slug);
        rows.push({ id, c, L, slug: it.slug, p, page: L.pageOfRef[id] });
      });
    });
    const fams = new Map();
    rows.forEach(r => {
      const fam = r.p ? r.p.fam : "Other", year = r.p ? r.p.year : 0;
      if (!fams.has(fam)) fams.set(fam, new Map());
      const ys = fams.get(fam); if (!ys.has(year)) ys.set(year, []);
      ys.get(year).push(r);
    });
    const famOrder = [...fams.keys()].sort((a, c) => a.localeCompare(c));
    const credits = new Map();
    rows.forEach(r => { const cr = kit && kit.credit(r.slug); if (cr && r.p) { if (!credits.has(cr)) credits.set(cr, new Set()); credits.get(cr).add(r.p.fam); } });
    const label = r => `<a class="cp-ref" ${refTo(hashFor(b, r.c, r.page), `cp-${r.id}`)}>${esc(r.L.labels[r.id])}</a>`;
    const body = famOrder.map(f => {
      const ys = fams.get(f), n = [...ys.values()].reduce((a, x) => a + x.length, 0);
      return `<h3 class="lp-h3" id="cp-src-${slugify(f)}">${esc(f)} <span class="lb-n">${n}</span></h3>
        <dl class="cp-src-list">${[...ys.keys()].sort((a, c) => a - c).map(y => `<dt>${y || ""}</dt><dd>${ys.get(y).sort((a, c) => (a.p ? a.p.cname : "").localeCompare(c.p ? c.p.cname : "") || (a.p ? a.p.num : 0) - (c.p ? c.p.num : 0))
          .map(r => `<span class="cp-src-row">${r.p ? `<a href="#/problem/${r.p.slug}">${esc(r.p.short)}</a>` : esc(r.slug)} ${label(r)}</span>`).join("")}</dd>`).join("")}</dl>`;
    }).join("");
    const credit = [...credits.entries()].map(([cr, fs]) => `<li>${esc([...fs].sort().join(", "))}: ${esc(cr)}${/Mathematical Association/.test(cr) ? `, used under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>` : ""}.</li>`).join("");
    return `<p class="learn-note">The ${rows.length} contest problems in this book, by contest and year. Each links to its problem page and to its place in the book. Every other problem, and every Checkpoint, is the book's own.</p>
      <p class="cp-az">${famOrder.map(f => `<a class="cp-ref" ${refTo(hereHash(), `cp-src-${slugify(f)}`)}>${esc(f)}</a>`).join(" &middot; ")}</p>
      ${body}
      <h3 class="lp-h3">Credits</h3>
      <p>Statements and figures shown in the book are reproduced from the contests' own papers, credited as follows:</p>
      <ul class="cp-list">${credit}</ul>
      <p>The other contests' statements are not reproduced: each problem's page links to the official paper and its solutions.</p>`;
  }
  const hereHash = () => hashFor(book, chap, curPage);
  const slugify = t => plain(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  function matterHtml(b, ch, page, info) {
    const M = matterOf(b);
    const head = `${note}<h1 class="learn-h">${esc(info.title)}</h1>`;
    if (ch.matter === "front") {
      const p = M.front.find(x => x.slug === page);
      return `${head}<div class="detail-body lp-body">${text(p.body)}</div>`;
    }
    if (page === "review") {
      const R = reviewOf(b);
      return `${head}<div class="detail-body lp-body">${text(R.intro || "")}${R.order.map(itemHtml).join("")}</div>`;
    }
    const gen = { glossary: () => glossaryHtml(b, M), theorems: () => theoremsHtml(b), index: () => indexHtml(b, M), sources: () => sourcesHtml(b) }[page];
    return `${head}<div class="detail-body lp-body cp-matter cp-${page}">${gen()}</div>`;
  }
  // ---------- about this lesson ----------
  // Between a section's teaching and its Practice Problems (owner, 2026-12-23): what it teaches, what to
  // know before it, its numbers, and the sections that expand on it. The topics, cards and sections come
  // from curriculum/data/section-links.json through the summary; everything else is counted here from
  // the chapter and the problem ratings, so it is never out of date.
  let laterSections = null;
  function buildsOn(code) {
    if (!laterSections) {
      laterSections = new Map();
      Object.entries(root.MATH_TEXTBOOK_SUMMARY.sections).forEach(([id, row]) => row[4].forEach(need => {
        if (!laterSections.has(need)) laterSections.set(need, []);
        laterSections.get(need).push(id);
      }));
    }
    // The same book's sections first, then the other books' in the shelf's order.
    const own = id => id.split(".")[0] === code.split(".")[0] ? 0 : 1;
    return (laterSections.get(code) || []).slice().sort((x, y) => own(x) - own(y));
  }
  function minutesText(m) {
    if (m < 55) return `about ${Math.max(5, Math.round(m / 5) * 5)} minutes`;
    const halves = Math.round(m / 30);
    return `about ${Math.floor(halves / 2) || ""}${halves % 2 ? "\u00bd" : ""} ${halves <= 2 ? "hour" : "hours"}`;
  }
  function aboutHtml(b, ch, page, code) {
    const [, taught, , topics, needs, needCards] = root.MATH_TEXTBOOK_SUMMARY.sections[code];
    const L = labelsOf(b, ch), here = L.items.filter(id => L.pageOfRef[id] === page).map(id => chapter.items[id]);
    const practice = here.filter(it => it.kind === "practice"), contest = practice.filter(it => it.slug);
    const of = kind => here.filter(it => it.kind === kind).length, plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;
    const list = rows => `<ul>${rows.map(r => `<li>${r}</li>`).join("")}</ul>`;
    const lesson = id => { const p = byCode(id); return `<a class="cp-ref" ${lessonTo(p.b, p.c, p.page)}>${esc(id)}</a> ${inline(p.title)}`; };
    const card = id => { const name = kit.cardName(id); return name ? `<a class="card-link" href="#/f/${id}" data-card="${id}">${esc(name)}</a>` : ""; };
    const cards = ids => ids.map(card).filter(Boolean);
    const row = (label, rows, none) => `<dt>${label}</dt><dd>${rows.length ? list(rows) : `<p class="cp-about-none">${none}</p>`}</dd>`;
    const results = L.stmts.filter(x => x.page === page).map(x => `<a class="cp-ref" ${refTo(hashFor(b, ch, page), `cp-${x.id}`)}>${esc(L.labels[x.id])}</a> ${inline(L.titles[x.id] || "")}`);
    // The numbers. The time uses Arena's minutes for each rating; unrated problems count as the lesson's average.
    const ratings = contest.map(it => (kit.problem(it.slug) || {}).elo).filter(Number.isFinite).sort((x, y) => x - y);
    const families = new Map();
    contest.forEach(it => { const p = kit.problem(it.slug); if (p) families.set(p.fam, (families.get(p.fam) || 0) + 1); });
    const sources = [...families].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])), more = sources.slice(4).reduce((n, x) => n + x[1], 0);
    const facts = [["Practice Problems", contest.length && contest.length < practice.length ? `${practice.length} (${contest.length} from contests)` : String(practice.length)]];
    if (practice.length && !contest.length) facts.push(["Drawn from", "Written for this book"]);
    if (sources.length) facts.push(["Drawn from", sources.slice(0, 4).map(([fam, n]) => `${esc(fam)} (${n})`).join(", ") + (more ? `, others (${more})` : "")]);
    if (ratings.length) {
      facts.push(["Problem difficulty", ratings.length === 1 ? `Elo ${ratings[0]}` : `Elo ${ratings[0]} to ${ratings[ratings.length - 1]}, typically about ${ratings[ratings.length >> 1]}`]);
      facts.push(["Time to solve them", minutesText(ratings.reduce((sum, elo) => sum + kit.minutes(elo), 0) * practice.length / ratings.length)]);
    }
    facts.push(["In the text", [of("example") && plural(of("example"), "Example"), of("checkpoint") && plural(of("checkpoint"), "Checkpoint")].filter(Boolean).join(", ") || "No Examples"]);
    const proofs = practice.filter(it => it.proof).length, hints = practice.filter(it => (it.hints || []).length).length;
    if (proofs) facts.push(["Proofs to write", String(proofs)]);
    if (hints) facts.push(["Problems with a hint", String(hints)]);
    const later = buildsOn(code), shown = later.slice(0, 6), rest = later.slice(6);
    const front = matterUnits(b).front;
    const part = (title, body) => `<div class="cp-about-part"><h6>${title}</h6>${body}</div>`;
    return `<section class="cp-about" aria-labelledby="cp-about-h"><h5 class="try-sub body-sub" id="cp-about-h">About this section</h5><div class="cp-about-grid">
      ${part("What it teaches", `<dl>${row("Topics", topics.map(kit.topicLink).filter(Boolean), "Mixed: it draws on the whole book.")}${row("Cards", cards(taught), "No card of its own.")}${results.length ? row("Results", results, "") : ""}</dl>`)}
      ${part("Before you start", `<dl>${row("Sections that lead here", needs.map(lesson), `None. The <a class="cp-ref" href="${hashFor(b, front, "prerequisites")}">Prerequisites</a> page lists what the book assumes.`)}${row("Cards to understand first", cards(needCards), "None.")}</dl>`)}
      ${part("In numbers", `<dl class="cp-about-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`)}
      ${part("What expands on it", later.length ? list(shown.map(lesson)) + (rest.length ? `<details><summary>${plural(rest.length, "more section")}</summary>${list(rest.map(lesson))}</details>` : "") : '<p class="cp-about-none">No later lesson expands on it directly.</p>')}
    </div></section>`;
  }
  function mainHtml(b, ch, page, info) {
    if (ch.matter) return matterHtml(b, ch, page, info);
    const num = chapterNum(ch);
    if (page === "") {
      const read = progress().read;
      const rows = pagesOf(ch).slice(1).map(pg => {
        const x = pageInfo(chapter, ch, pg); if (!x) return "";
        return `<li class="lb-lesson"><a href="${hashFor(b, ch, pg)}"><span class="lb-code">${esc(x.code || "")}</span><span class="lb-title">${esc(x.title)}</span>${read[chapterKey + "/" + pg] ? '<span class="lb-n cp-read">Visited</span>' : ""}</a></li>`;
      }).join("");
      return `${note}<header class="ch-open"><span class="ch-open-n">${esc(num)}</span><h1 class="ch-open-txt"><span class="ch-open-k">Chapter ${esc(num)}</span><span class="ch-open-t">${esc(ch.title)}</span></h1></header>
        <div class="detail-body lp-body">${text(info.body)}</div>
        <h3 class="lp-h3">In this chapter</h3>
        <ol class="lb-lessons lb-chapter-page">${rows}</ol>`;
    }
    if (info.items) {
      essential = new Set();
      // Review Problems are mixed: nothing says which section or method a problem needs (owner, 2026-11-28).
      const lead = page === "review" ? "Problems from the whole chapter." : "Harder problems that combine the chapter's ideas, in rising order of difficulty.";
      return `${note}<h1 class="learn-h">${esc(info.title)}</h1><p class="learn-note">${lead}</p>
        <div class="detail-body lp-body">${info.items.map(itemHtml).join("")}</div>`;
    }
    if (!isSection(page)) return `${note}<h1 class="learn-h"><span class="lb-code">${esc(info.code)}</span> ${esc(info.title)}</h1><div class="detail-body lp-body">${text(info.body)}</div>`;
    // Every section teaches first and ends with one Practice heading; the facts about the lesson stand between them.
    const [teach, practice] = String(info.body || "").split(/^### Practice[ \t]*$/m);
    essential = new Set(info.essential || []);
    return `${note}<h1 class="learn-h"><span class="lb-code">${esc(info.code)}</span> ${esc(info.title)}</h1>
      <div class="detail-body lp-body">${optionalHtml(info)}${text(teach)}${aboutHtml(b, ch, page, info.code)}${practice === undefined ? "" : text("### Practice\n") + essentialNote() + text(practice)}</div>${kit.practiceHtml(info.code)}`;
  }

  // A section whose title ends in "(Optional)" opens with one note, the same in every book (owner, 2026-12-23;
  // curriculum/OPTIONAL-LESSONS.md). "usedBy" names the one other optional section that uses it, if there is one.
  const optionalHtml = info => !/\(Optional\)$/.test(info.title) ? "" : `<div class="cp-optional">${text("__Optional.__ You can skip this section. " + (info.usedBy
    ? `Only Section ${info.usedBy}, which is also optional, uses it, and the Review and Challenge Problems do not.`
    : "No other section builds on it or requires it, and the Review and Challenge Problems do not use it."))}</div>`;

  // ---------- addresses ----------
  // #/learn/<book> (its contents), #/learn/<book>/<chapter>[/<n>|/close|/review|/challenge],
  // #/learn/<book>/front/<page> and #/learn/<book>/back/<page>. An address that names nothing
  // gives null; redirect() then finds the nearest page.
  const HASH = /^#\/learn\/([a-z0-9-]+)(?:\/(front|back|[a-z]\d\.\d+)(?:\/([\w-]+))?)?\/?(?:\?at=([\w-]+))?$/;
  function parse(hash) {
    const m = hash.match(HASH), b = m && root.MATH_CURRICULUM_SHELF.books.find(x => x.id === m[1]);
    if (!b) return null;
    if (!m[2]) return route(b, null, "");
    const at = m[4];
    const ch = unitsOf(b).find(c => c.id.toLowerCase() === m[2]);
    return ch && pageInfo(null, ch, m[3] || "") ? route(b, ch, m[3] || "", at) : null;
  }
  // `at` is the item an address opens at ("…/a1.1/2?at=p-brick"), so a copied link or a new tab finds it too.
  function route(b, ch, page, at) {
    const info = ch && pageInfo(null, ch, page), hash = ch ? hashFor(b, ch, page) : contentsHash(b);
    return { type: "learn", key: hash.slice(8), hash: at ? `${hash}?at=${at}` : hash, anchor: at ? "cp-" + at : "", book: b, unit: ch, page, code: info ? info.code : "",
      label: ch ? info.code || info.title : b.title, title: ch ? `${pageLabel({ ch, page, info })} · ${b.title}` : b.title };
  }
  // The earlier textbooks' addresses open the book of the same subject.
  function redirect(hash) {
    if (hash === "#/learn" || parse(hash)) return null;
    let m;
    if ((m = hash.match(/^#\/learn\/(amc|aime|olympiad)-([a-z-]+)/))) {
      const id = (m[2] === "counting" ? "combinatorics" : m[2]) + "-" + ({ amc: 1, aime: 2, olympiad: 3 })[m[1]];
      return parse("#/learn/" + id) ? "#/learn/" + id : "#/learn";
    }
    if (!(m = hash.match(/^#\/learn\/([a-z0-9-]+)(?:\/([^/]+))?/))) return null;
    return [`#/learn/${m[1]}/${m[2]}`, `#/learn/${m[1]}`].find(parse) || null;
  }
  // A page by its number: "A1.2.3", or "A1.2.0" for the chapter's introduction.
  const codes = new Map();
  function byCode(code) {
    if (!codes.size) root.MATH_CURRICULUM_SHELF.books.forEach(b => b.chapters.forEach(ch => pagesOf(ch).forEach(page => {
      const info = pageInfo(null, ch, page); codes.set(info.code, { b, c: ch, page, code: info.code, title: info.title, href: hashFor(b, ch, page) });
    })));
    return codes.get(code);
  }

  // Where a book solves a contest problem (tools/build-problem-catalog.cjs): "A1.4.1#ex-09", or
  // "algebra-1#r-19q" in the volume's own review set.
  function solvedAt(place) {
    const [page, id] = String(place).split("#");
    const volume = root.MATH_CURRICULUM_SHELF.books.find(b => b.id === page);
    const at = volume ? { b: volume, code: "", title: root.MATH_TEXTBOOK_SUMMARY.books[page].review, href: `${contentsHash(volume)}/back/review` } : byCode(page);
    return at ? { ...at, href: `${at.href}?at=${id}` } : null;
  }

  // ---------- the files a page needs ----------
  const fileOf = ch => ch.id.toLowerCase().replace(/\.(\d)$/, ".0$1");
  const missing = (b, unit) => root.AppAssets.missingTextbook(b.id, unit);
  const wholeBook = b => missing(b);
  function needs({ book: b, unit: ch, page }) {
    if (!ch) return [];
    if (!ch.matter) return missing(b, fileOf(ch));
    if (ch.matter === "back" && page !== "review") return wholeBook(b);
    // The written matter pages cite places by label ("Theorem 2.3"), which their chapters' files give.
    const files = [...missing(b, "matter"), ...missing(b, "review")];
    if (files.length) return files;
    const src = JSON.stringify(ch.matter === "front" ? [matterOf(b).front.find(x => x.slug === page), matterOf(b).items] : reviewOf(b));
    const cited = new Set([...src.matchAll(/\{\{go:([A-Z]\d\.\d+):/g)].map(x => x[1]));
    return b.chapters.filter(c => cited.has(c.id)).flatMap(c => missing(b, fileOf(c)));
  }
  const loadBook = b => Promise.all(wholeBook(b).map(root.AppAssets.loadAsset));

  let pendingAnchor = null, pendingFlash = false;
  const barePage = href => href.replace(/\?at=.*/, "");
  const onThisPage = href => barePage(href) === barePage(location.hash);
  let reviewTrip = null;
  // A page counts as visited, and Continue leads back to it, once it has been open for this long, one of
  // its problems is answered or a proof is begun on it. A quick look at another section leaves Continue where the work was.
  const VISIT = 20000;
  let visitTimer, visited = false, exampleWatch = null;
  function noteVisit() {
    clearTimeout(visitTimer);
    if (!chap) return;
    visited = true;
    progress().read[chapterKey + "/" + (curPage || "intro")] = Date.now();
    save();
  }
  let shown = null;   // the last render's place and hash, so a reset can draw the page again
  const use = appKit => { kit = Object.freeze(appKit); };
  function render($content, at) {
    const hash = at.hash;
    if (reviewTrip && hash !== reviewTrip.target) reviewTrip = null;
    shown = { $content, at };
    if (!bound) bind();
    flushProofs();
    records().refresh();
    book = at.book; chap = at.unit;
    curPage = at.page; linkedHere = new Set();
    if (!chap) {
      chapter = null; chapterKey = book.id;
      labels = {}; pageOfRef = {}; names = {}; titles = {}; aliases = {};
      $content.innerHTML = shellHtml(book, null, "", contentsHtml(book));
      const art = $content.querySelector(".cp-root");
      kit.wireRail(art); typeset(art);
      if (progress().tocDetail) fillDetail();
    } else {
      chapterKey = book.id + "/" + chap.id;
      const data = chapterData(book, chap), page = curPage;
      // On a page of the matter the items are the self-check's (front) or the volume review's (back).
      chapter = chap.matter ? { items: chap.matter === "front" ? data.items || {} : reviewOf(book).items } : data;
      const info = pageInfo(data, chap, page);
      buildLabels(book, chap);
      $content.innerHTML = shellHtml(book, chap, page, mainHtml(book, chap, page, info));
      const art = $content.querySelector(".cp-root");
      if (reviewTrip) {
        const back = document.createElement("a");
        back.className = "cp-ref";
        back.href = reviewTrip.source;
        back.dataset.cpAnchor = reviewTrip.anchor;
        back.textContent = "← Return to " + reviewTrip.label;
        art.querySelector(".learn-h").before(back);
      }
      kit.wireRail(art);
      watchStatements(art);
      art.querySelectorAll("[data-cp-statement]").forEach(el => kit.fillStatement(el.dataset.cpStatement, el));
      typeset(art);
      const key = chapterKey + "/" + (page || "intro"), last = continueIn();
      const again = progress().read[key] && last && last.ch === chap && last.page === page;
      noteSeen();
      watchExamples(art);
      save();
      clearTimeout(visitTimer);
      visited = false;
      visitTimer = setTimeout(() => { if (art.isConnected) noteVisit(); }, VISIT);
      if (info.code && !info.items) kit.opened(info.code, !again);
    }
    // An address that names an item opens at it, except on Back or Forward, which return to the place left,
    // and when the page is only drawn again.
    if (!(pendingAnchor && document.getElementById(pendingAnchor))) { pendingAnchor = kit.arriving() ? at.anchor : null; pendingFlash = true; }
    if (pendingAnchor) landOn(pendingAnchor, pendingFlash);
    pendingAnchor = null; pendingFlash = false;
  }
  // The contest problems the learner has met here, so Arena and Practice do not offer them as new: one
  // whose answer was checked or whose solution was opened, and one worked as an Example that has been on the screen (watchExamples).
  const meet = it => { if (it && it.slug) progress().problems[it.slug] ||= Date.now(); };
  function noteSeen() {
    const checks = progress().checks;
    for (const [id, it] of Object.entries(chapter.items)) {
      const c = it.slug && checks[answerKey(id)];
      if (c && (c.a || c.open)) meet(it);
    }
  }
  function watchExamples(art) {
    if (exampleWatch) exampleWatch.disconnect();
    // Its statement has been on the screen for a second, most of it or as much as fills half the window: an
    // Example that only passes by, or whose edge shows at the bottom of the window, is not met.
    const here = chapter.items, waits = new Map();
    exampleWatch = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting, intersectionRatio, intersectionRect, rootBounds }) => {
      const inView = isIntersecting && (intersectionRatio >= 0.6 || !!rootBounds && intersectionRect.height >= rootBounds.height / 2);
      if (inView && waits.has(target)) return;
      clearTimeout(waits.get(target)); waits.delete(target);
      if (inView) waits.set(target, setTimeout(() => {
        waits.delete(target);
        if (!target.isConnected || document.hidden) return;
        exampleWatch.unobserve(target); meet(here[target.closest(".cp-ex").id.slice(3)]); save();
      }, 1000));
    }), { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] });
    art.querySelectorAll(".cp-ex[id]").forEach(el => { if ((here[el.id.slice(3)] || {}).slug) exampleWatch.observe(el.querySelector(".cp-given")); });
  }
  // "Show sections and examples" reads every chapter's file.
  function fillDetail() {
    const b = book;
    if (!wholeBook(b).length) return;
    loadBook(b).then(() => { if (shown.at.book === b && !shown.at.unit && location.hash === shown.at.hash && progress().tocDetail) render(shown.$content, shown.at); },
      () => kit.toast("The sections and examples couldn't load. Check your connection and try again."));
  }
  // A chapter page's markup alone, for the textbook screen in Settings.
  function previewHtml(at, drawer) {
    const was = [book, chap, chapter, chapterKey, curPage, linkedHere, labels, pageOfRef, names, titles, aliases];
    book = at.book; chap = at.unit; curPage = at.page; linkedHere = new Set();
    chapterKey = book.id + "/" + chap.id; chapter = chapterData(book, chap);
    buildLabels(book, chap);
    // The app's page has its own main heading.
    const html = shellHtml(book, chap, curPage, mainHtml(book, chap, curPage, pageInfo(chapter, chap, curPage))).replace(/<(\/?)h1\b/g, "<$1h2");
    [book, chap, chapter, chapterKey, curPage, linkedHere, labels, pageOfRef, names, titles, aliases] = was;
    return drawer ? html.replace('<div class="lp-grid">', '<div class="lp-grid has-drawer">').replace('<aside class="lp-drawer" aria-label="Card" hidden></aside>', () => `<aside class="lp-drawer" aria-label="Card">${drawer}</aside>`) : html;
  }
  // Every jump to a place on a page (a cross-reference, a search result, "Another solution in the textbook")
  // goes through landOn. Archive statements, figures and fonts above the target can arrive long after the
  // page on a slow connection and push it down, so the target is put back in its place each time the page
  // changes height, until the reader scrolls, taps or presses a key, or half a minute has passed.
  // A search result (or an index's "see" reference) is also marked with a band: a
  // light blue field behind the entry, held for a moment and then faded (owner, 2026-12-15), and
  // the entry is brought to the middle of the screen, clear of the header bars.
  const LANDING = 30000;
  let endLanding = null;
  // What is inside a closed solution can't be shown, and a jump never opens one: it goes to the problem.
  function landingSpot(id) {
    const el = document.getElementById(id);
    let shut = null;
    for (let n = el; n && !n.classList.contains("cp-root"); n = n.parentElement) if (n.hidden) shut = n;
    return shut ? shut.closest(".cp-prob, .cp-try") || shut.parentElement : el;
  }
  function landOn(id, mark, smooth) {
    if (endLanding) endLanding();
    const el = landingSpot(id); if (!el) return;
    if (mark) flash(el);
    const ac = new AbortController(), page = document.documentElement;
    let y = null, tall = 0, gliding = false;
    const scroll = behavior => {
      const to = landingSpot(id); if (!to) return;
      to.scrollIntoView({ block: mark && to.offsetHeight < 0.6 * root.innerHeight ? "center" : "start", behavior });
    };
    const place = () => { scroll("instant"); y = root.scrollY; tall = page.scrollHeight; };
    const sizes = new ResizeObserver(() => { if (y !== null && !gliding) place(); });
    const stop = () => { ac.abort(); sizes.disconnect(); clearTimeout(limit); if (endLanding === stop) endLanding = null; };
    const limit = setTimeout(stop, LANDING);
    endLanding = stop;
    // The second press of a double-click on the link, and a modifier key alone, are not the reader moving on.
    const own = e => { if (!(e.type !== "keydown" && e.detail > 1) && !/^(?:Shift|Control|Alt|Meta)$/.test(e.key || "")) stop(); };
    for (const t of ["wheel", "touchstart", "keydown", "mousedown", "click", "hashchange"]) addEventListener(t, own, { capture: true, passive: true, signal: ac.signal });
    // Dragging the scroll bar sends none of these: the page moves although its height stays the same.
    addEventListener("scroll", () => { if (y !== null && !gliding && Math.abs(root.scrollY - y) > 2 && page.scrollHeight === tall) stop(); }, { passive: true, signal: ac.signal });
    sizes.observe(el.closest(".cp-root"));
    if (!smooth) { requestAnimationFrame(() => { if (!ac.signal.aborted) place(); }); return; }
    // On the same page the way there is shown, and the place is corrected once the page has come to rest.
    gliding = true;
    scroll("smooth");
    let last = root.scrollY, since = performance.now();
    const rest = now => {
      if (ac.signal.aborted) return;
      if (root.scrollY !== last) { last = root.scrollY; since = now; }
      if (now - since < 150) { requestAnimationFrame(rest); return; }
      gliding = false; place();
    };
    requestAnimationFrame(rest);
  }
  const glide = () => !root.AppAccessibility?.reducedMotion?.();
  function flash(el) {
    el.tabIndex = -1;
    el.classList.add("bks-target");
    el.focus({ preventScroll: true });
    el.classList.remove("bks-found");
    void el.offsetWidth;
    el.classList.add("bks-found");
    clearTimeout(el._bksTimer);
    el._bksTimer = setTimeout(() => el.classList.remove("bks-found"), 4800);
  }
  function typeset(el) {
    if (root.renderMathInElement) root.renderMathInElement(el, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false, ignoredClasses: ["prob-statement", "cp-own-note"]
    });
    keepShortMath(el);
  }
  // KaTeX may break inline math after "=" or "+", like TeX. A short formula split over two lines
  // ("OP=" / "10") is hard to read, so one no wider than a short phrase stays on one line; longer
  // ones keep their break points, so nothing overflows a phone's column. Hidden math (a closed
  // solution or hint) has no width yet and is measured when it opens.
  const lineOf = el => el.parentElement.closest("p, li, td, th, dd, figcaption, h2, h3, h4, h5, div");
  function keepShortMath(el) {
    el.querySelectorAll(".katex:not(.cp-nobr)").forEach(k => {
      if (k.closest(".katex-display")) return;
      const col = (k.closest(".lp-body") || el).clientWidth || 0;
      let w = 0; for (const b of k.querySelectorAll(".katex-html > .base")) w += b.getBoundingClientRect().width;
      if (w && w <= Math.min(Math.max(160, 0.25 * col), 0.45 * col)) k.classList.add("cp-nobr");
      // Where one unbroken piece, such as a long list of numbers, is wider than its line, the formula scrolls.
      const line = lineOf(k), widest = line ? Math.max(...[...k.querySelectorAll(".katex-html > .base")].map(b => b.getBoundingClientRect().width)) : 0;
      if (line && line.clientWidth && widest > line.clientWidth) k.classList.add("cp-wide");
    });
    // A formula is tied to the mark after it (.cp-nw). Where the two are wider than their line, they may break,
    // since a phone would cut off the end.
    el.querySelectorAll(".cp-nw").forEach(tie => {
      const line = lineOf(tie);
      if (line && line.clientWidth && tie.getBoundingClientRect().width > line.clientWidth) tie.classList.replace("cp-nw", "cp-loose");
    });
  }
  // Turning a phone or resizing the window changes the lines' width, so the formulas are measured again.
  let fitTimer, fitWidth = root.innerWidth;
  root.addEventListener?.("resize", () => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => {
      const art = document.querySelector(".cp-root");
      if (!art || root.innerWidth === fitWidth) return;
      fitWidth = root.innerWidth;
      art.querySelectorAll(".cp-loose").forEach(tie => tie.classList.replace("cp-loose", "cp-nw"));
      art.querySelectorAll(".katex.cp-nobr, .katex.cp-wide").forEach(k => k.classList.remove("cp-nobr", "cp-wide"));
      keepShortMath(art);
    }, 150);
  });
  // Archive statements arrive after the page renders (the app's own loader): treat their math the same way.
  let statementWatch = null;
  function watchStatements(art) {
    if (statementWatch) statementWatch.disconnect();
    let t = 0;
    statementWatch = new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => art.querySelectorAll(".prob-statement").forEach(keepShortMath), 60); });
    statementWatch.observe(art, { childList: true, subtree: true });
  }

  // ---------- events: delegated listeners, acting only inside .cp-root ----------
  function record(id, a, art) {
    const it = chapter && chapter.items[id]; if (!it) return;
    // A typed answer the reader cannot parse is reported as unreadable, as on the live Learn pages,
    // and is not recorded as a wrong attempt.
    if (!it.choices && root.LearnAnswer) {
      try {
        if (!letterKey(it)) root.LearnAnswer.read(a, it);
        else if (!choiceLetter(a)) throw new Error("Enter the letter of your choice, not its value.");
      } catch (err) {
        const res = art.querySelector(`[data-cp-result="${id}"]`);
        if (res) { res.hidden = false; res.className = "lc-result lc-unread"; res.textContent = "This answer cannot be read yet. " + err.message; }
        return;
      }
    }
    const ok = grade(it, a);
    const key = answerKey(id);
    progress().checks[key] = Object.assign({}, progress().checks[key], { a, ok });
    if (it.slug) progress().problems[it.slug] ||= Date.now();
    kit.answered(key, ok);
    noteVisit();
    updatePass(id, art);
    const res = art.querySelector(`[data-cp-result="${id}"]`);
    res.hidden = false;
    res.className = "lc-result lc-" + (ok ? "right" : "wrong");
    res.innerHTML = resultHtml(ok ? "right" : "wrong", a, it);
    lockShow(art.querySelector(`[data-cp-show="${id}"]`), false);
    art.querySelectorAll(`[data-cp-pick="${id}"]`).forEach(btn => {
      const picked = btn.dataset.choice === a;
      btn.classList.toggle("is-right", picked && ok); btn.classList.toggle("is-wrong", picked && !ok);
      btn.setAttribute("aria-pressed", String(picked));
    });
    if (ok) setOpen(id, art, true); else save();
  }
  // Double-clicking the chosen answer (or Delete or Backspace on it) takes the choice back, and emptying a
  // box takes a typed answer back: the problem returns to unanswered, with no feedback and the solution
  // closed (owner, 2026-11-29; typed answers 2026-12-26).
  function clearAnswer(id, art) {
    const key = answerKey(id);
    progress().checks[key] = Object.assign({}, progress().checks[key], { open: false });
    delete progress().checks[key].a; delete progress().checks[key].ok;
    const res = art.querySelector(`[data-cp-result="${id}"]`);
    res.hidden = true; res.className = "lc-result"; res.innerHTML = "";
    art.querySelectorAll(`[data-cp-pick="${id}"]`).forEach(btn => {
      btn.classList.remove("is-right", "is-wrong"); btn.setAttribute("aria-pressed", "false");
    });
    setOpen(id, art, false);
    const show = art.querySelector(`[data-cp-show="${id}"]`); if (show) lockShow(show, true);
    updatePass(id, art);
  }
  // Before the first answer, Show Solution looks disabled but can still be pressed: it then says what unlocks it
  // (2026-12-26). A line beside every problem would only fill the page.
  function lockShow(btn, locked) { if (locked) btn.setAttribute("aria-disabled", "true"); else btn.removeAttribute("aria-disabled"); }
  const isLocked = btn => btn.getAttribute("aria-disabled") === "true";
  function sayLocked(id, art) {
    const res = art.querySelector(`[data-cp-result="${id}"]`), it = chapter && chapter.items[id]; if (!res || !it) return;
    res.hidden = false; res.className = "lc-result lc-unread";
    res.textContent = `${it.proof ? "Write your proof" : it.choices ? "Choose an answer" : "Check an answer"} first to unlock the solution.`;
  }
  function check(id, art) {
    const input = art.querySelector(`[data-cp-input="${id}"]`);
    const a = input.value.trim();
    if (!a) {   // nothing typed: say so under the box (a status line, so it is read out) and stay in the box
      const res = art.querySelector(`[data-cp-result="${id}"]`);
      if (res) { res.hidden = false; res.className = "lc-result lc-unread"; res.textContent = "Type an answer first, then press Check."; }
      input.focus(); return;
    }
    record(id, a, art);
  }
  // Opens or closes a solution; the choice is remembered with the answer.
  function setOpen(id, art, open) {
    const sol = art.querySelector(`[data-cp-sol="${id}"]`), btn = art.querySelector(`[data-cp-show="${id}"]`);
    if (!sol) return;
    sol.hidden = !open;
    if (open) typeset(sol);
    if (btn) { btn.textContent = solveLabel(open); btn.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); }
    const key = answerKey(id);
    progress().checks[key] = Object.assign({}, progress().checks[key], { open });
    const slug = chapter.items[id].slug;
    if (open && slug) { progress().problems[slug] ||= Date.now(); kit.solutionShown(slug); }
    save();
  }
  // ---------- book search (B6 §5.3) ----------
  // The "Search this book..." field and its list, over the book's chapters,
  // sections, numbered statements, core elements, glossary and subject index, and its front and back
  // matter pages (searchEntries below says what each entry carries).
  let searchSerial = 0;
  function bookSearchHtml(place) {
    const id = `cp-search-${place}-${++searchSerial}`;
    return `<div class="book-search set-find cp-search"><input class="set-find-input" type="search" placeholder="Search this book…" aria-label="Search this book" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}" autocomplete="off" spellcheck="false"><div class="set-find-list" id="${id}" role="listbox" hidden></div></div>`;
  }
  const searchCache = new Map();
  // Normalised text: lower case, math markup and punctuation dropped, dashes as spaces, and the dots
  // inside a number or a label kept, so "Theorem 6.6" is "theorem 6.6" and "A3.6.5" is "a3.6.5".
  const norm = t => plain(String(t).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")).toLowerCase().replace(/[\u2013\u2014-]/g, " ")
    .replace(/([a-z0-9])\.(?=\d)/g, "$1\u0001").replace(/[^a-z0-9\u0001 ]+/g, "").replace(/\u0001/g, ".").replace(/\s+/g, " ").trim();
  // A short title for a result: the first sentence of a statement, kept whole when it holds math.
  function firstSentence(src, max) {
    const t = String(src || "").replace(/\{\{[^}]*\}\}/g, "").replace(/__/g, "").replace(/\s+/g, " ").trim();
    let dollars = 0;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === "$") dollars++;
      else if (!(dollars % 2) && /[.?!]/.test(t[i]) && (i + 1 === t.length || t[i + 1] === " ")) return i < max ? t.slice(0, i + 1) : "";
    }
    return t.length <= max ? t : "";
  }
  // Every entry of the book search (B6 §5.3; owner, 2026-12-23): the chapters and sections, the
  // numbered statements, the glossary and subject index, the matter pages, and the core elements
  // (Examples, Checkpoints, Practice, Review and Challenge Problems, figures) by their labels, their
  // titles and the contest problem's name. A section also carries what it teaches (its headings, bold
  // terms, statements, Example titles, the index and glossary terms placed in it, and its prose), so a
  // lesson can be found by describing it. Fields: t (the title) and s (label, title and snippet),
  // normalised; nums (the numbers that name it, "6.6" and "a3.6.6"); key and prose (a section's
  // description); ctx (where an item sits, used when the search names its kind); phrases (for acronyms).
  function searchEntries(b, k) {
    if (searchCache.has(b)) return searchCache.get(b);
    k = k || kit;
    const out = [], M = matterOf(b) || {};
    const add = (kind, group, title, snip, href, anchor, more) => {
      const e = Object.assign({ kind, group, title, snip, href, anchor }, more || {});
      e.t = norm(title); e.s = norm([e.label || "", title, e.words !== undefined ? e.words : snip, e.src || ""].join(" "));
      out.push(e); return e;
    };
    // The index and glossary terms placed in each section, by its id.
    const placed = new Map(), place = (secId, term) => { if (!placed.has(secId)) placed.set(secId, []); placed.get(secId).push(term); };
    const locSection = loc => {
      const m = String(loc).match(/^([A-Z]\d\.\d+)(?:\.(\d+))?(?::([\w:-]+))?$/); if (!m) return null;
      if (m[2]) return `${m[1]}.${m[2]}`;
      const ch = b.chapters.find(c => c.id === m[1]), L = ch && m[3] && labelsOf(b, ch), page = L && L.pageOfRef[m[3]];
      return page && isSection(page) && ch.sections[+page - 1] ? ch.sections[+page - 1].id : null;
    };
    (M.index || []).forEach(e => { if (!e.see) indexLocations(b, e).forEach(l => { const s = locSection(l); if (s) place(s, e.term); }); });
    (M.glossary || []).forEach(g => [].concat(g.at || []).forEach(l => { const s = locSection(l); if (s) place(s, g.term); }));
    const bodyTerms = body => {
      const terms = [];
      String(body || "").replace(/^#{2,4}\s+(.+)$/gm, (m, h) => { if (!/^practice$/i.test(h.trim())) terms.push(h); });
      String(body || "").replace(/__([^_\n]{2,60}?)__/g, (m, x) => { if (!/^(proof|solution|answer|note)\b/i.test(plain(x).trim())) terms.push(x); });
      return terms;
    };
    const prose = body => String(body || "").replace(/\{\{[^}]*\}\}/g, " ").replace(/^:::.*$/gm, " ");
    const srcText = it => {
      if (!it.slug) return "";
      const p = k && k.problem(it.slug);
      return [p ? p.ref : "", p ? p.short : "", it.slug.replace(/-/g, " ")].join(" ");
    };
    const subOf = label => ({ Example: "example", Checkpoint: "checkpoint", Practice: "practice", Review: "review", Challenge: "challenge" })[String(label).split(" ")[0]] || "practice";
    const addItem = (b, c, L, id, it, where, numsOf, href) => {
      const label = L.labels[id], sub = subOf(label), p = it.slug && k && k.problem(it.slug);
      const named = it.title || (p ? p.short : "") || (sub === "checkpoint" ? "" : firstSentence(it.problem, 110));
      const title = named || firstSentence(it.q || it.problem, 110) || (where ? `In ${where}` : label);
      const snip = [it.title && p ? p.short : "", where].filter(Boolean).join(" \u00b7 ");
      add("item", label, title, snip, href, "cp-" + id, { sub, label, nums: numsOf(label), src: srcText(it), words: "", ctx: norm(where), phrases: [] });
    };
    unitsOf(b).forEach(c => {
      if (c.matter) {
        c.pages.forEach(p => add("page", c.title, p.title, "", hashFor(b, c, p.slug)));
        const L = labelsOf(b, c), items = c.matter === "front" ? M.items || {} : (reviewOf(b) || { items: {} }).items;
        if (L) L.items.forEach(id => { const it = items[id], pg = c.pages.find(x => x.slug === L.pageOfRef[id]); if (it) addItem(b, c, L, id, it, pg ? pg.title : "", lab => [lab.split(" ").pop()], hashFor(b, c, L.pageOfRef[id])); });
        return;
      }
      const n = chapterNum(c), data = chapterData(b, c), L = data && labelsOf(b, c);
      const numsOf = lab => [lab.split(" ").pop()];
      add("chapter", `Chapter ${n}`, c.title, c.id, hashFor(b, c, ""), null, { nums: [String(n), c.id.toLowerCase()],
        key: data ? bodyTerms(data.opening.body).map(norm) : [], prose: data ? norm(prose(data.opening.body)) : "" });
      if (!data) { c.sections.forEach(s => add("section", `Section ${s.id}`, s.title, c.title, hashFor(b, c, ""), null, { nums: [s.id.toLowerCase(), s.id.toLowerCase().split(".").slice(1).join(".")] })); return; }
      pagesOf(c).forEach(page => {
        const info = pageInfo(data, c, page); if (!info || !info.code) return;
        const id = info.code.toLowerCase(), nums = [id, id.split(".").slice(1).join(".")];
        if (!isSection(page)) { add("section", `Section ${info.code}`, info.title, c.title, hashFor(b, c, page), null, { nums, sub: page || "intro" }); return; }
        const sec = c.sections[+page - 1], body = info.body || "";
        const key = [...bodyTerms(body), ...(placed.get(sec.id) || [])];
        L.stmts.filter(x => x.page === page).forEach(x => key.push(L.titles[x.id] || "", (L.aliases || {})[x.id] || ""));
        // Acronyms come from the terms, not from Example titles ("Couples at a round table" is no "crt").
        const phrases = [...new Set(key.map(norm).filter(Boolean))];
        L.items.filter(id2 => L.pageOfRef[id2] === page && data.items[id2] && data.items[id2].title).forEach(id2 => key.push(data.items[id2].title));
        const keyN = [...new Set(key.map(norm).filter(Boolean))];
        add("section", `Section ${sec.id}`, sec.title, c.title, hashFor(b, c, page), null, { nums, key: keyN, prose: norm(prose(body)), phrases });
      });
      L.stmts.forEach(x => add("statement", L.labels[x.id], L.titles[x.id] || L.names[x.id], L.names[x.id], hashFor(b, c, x.page), "cp-" + x.id,
        { sub: x.kind, label: L.labels[x.id], nums: numsOf(L.labels[x.id]), phrases: [norm(L.titles[x.id] || ""), norm((L.aliases || {})[x.id] || "")] }));
      L.items.forEach(id => {
        const it = data.items[id], info = pageInfo(data, c, L.pageOfRef[id]);
        if (it) addItem(b, c, L, id, it, info ? `${info.code} ${info.title}` : "", numsOf, hashFor(b, c, L.pageOfRef[id]));
      });
      const figs = (root.MATH_CURRICULUM_FIGURES || {})[b.id + "/" + c.id] || {};
      Object.keys(L.labels).filter(x => x.startsWith("fig:")).forEach(x => {
        const name = x.slice(4), cap = (figs[name] || {}).caption || "", info = pageInfo(data, c, L.pageOfRef[x]);
        add("figure", L.labels[x], firstSentence(cap, 110) || (info ? `In ${info.code} ${info.title}` : L.labels[x]), info ? `${info.code} ${info.title}` : "", hashFor(b, c, L.pageOfRef[x]), "cp-fig-" + name,
          { sub: "figure", label: L.labels[x], nums: numsOf(L.labels[x]), src: cap, words: "", ctx: info ? norm(`${info.code} ${info.title}`) : "" });
      });
    });
    const back = matterUnits(b).back;
    (M.glossary || []).forEach(g => add("glossary", "Glossary", g.term, g.def, hashFor(b, back, "glossary"), "cp-gl-" + slugify(g.term), { phrases: [norm(g.term)] }));
    (M.index || []).forEach(e => add("index", "Index", e.term, e.see ? "see " + e.see : "", hashFor(b, back, "index"), "cp-ix-" + slugify(e.term), { phrases: [norm(e.term)] }));
    searchCache.set(b, out);
    return out;
  }
  // The book's letter and volume, "a3", which a search may put before a label ("a3 theorem 6.6").
  const searchCode = b => ((b.chapters[0] || { id: "" }).id.split(".")[0] || "").toLowerCase();
  const KIND_RANK = { chapter: 6, section: 5, page: 5, statement: 4, glossary: 3, index: 2, item: 1, figure: 0 };
  // Typos (owner, 2026-12-12): like the settings search, a word of four
  // letters or more may be one edit off (two from eight letters, three from eleven) if its first
  // letter is right, and words under six letters must also share their second letter. Word endings fall
  // away ("triangles" finds "triangle"), and the word still being typed matches the start of a word,
  // with one slip allowed from five letters. Exact and title matches rank first; a typo counts for
  // less than a prefix, which counts for less than the word itself.
  // Edits between two words (a swap of neighbouring letters counts as one), stopping above cap.
  function searchLev(a, b, cap) {
    if (Math.abs(a.length - b.length) > cap) return cap + 1;
    let pp = null, prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (pp && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], pp[j - 2] + 1);
        low = Math.min(low, cur[j]);
      }
      if (low > cap) return cap + 1;
      pp = prev; prev = cur;
    }
    return prev[b.length];
  }
  // The same pairs of words come up in many entries, so each answer is kept (up to a limit).
  const typoMemo = new Map();
  function searchTypo(w, x) {
    if (w.length < 4 || x.length < 4 || w[0] !== x[0] || /\d/.test(w) || /\d/.test(x)) return false;
    const key = w + " " + x;
    let r = typoMemo.get(key);
    if (r === undefined) {
      if (typoMemo.size > 200000) typoMemo.clear();
      typoMemo.set(key, r = searchTypo1(w, x));
    }
    return r;
  }
  function searchTypo1(w, x) {
    const n = Math.max(w.length, x.length);
    if (n < 6 && w[1] !== x[1]) return false;
    const cap = n >= 11 ? 3 : n >= 8 ? 2 : 1;
    return searchLev(w, x, cap) <= cap;
  }
  // Word families (owner, 2026-12-23): "factoring" finds "factorization", "recursion" finds
  // "recursive", "probabilities" finds "probability". A stem must keep six letters, so "positive" and
  // "position" stay apart.
  const SEARCH_SUFFIX = ["izations", "ization", "isations", "isation", "ations", "ation", "ically", "ities", "ity", "ives", "ive", "ions", "ion", "ings", "ing", "ical", "ally", "ic", "al", "ments", "ment", "ness", "ers", "er", "ies", "ied", "ed", "es", "ly", "s", "e", "y"];
  const stemMemo = new Map();
  function searchStem(w) {
    let s = stemMemo.get(w);
    if (s !== undefined) return s;
    s = "";
    if (w.length >= 7 && !/\d/.test(w)) {
      const suf = SEARCH_SUFFIX.find(x => w.endsWith(x) && w.length - x.length >= 6);
      if (suf) s = w.slice(0, -suf.length) + (suf === "ies" || suf === "ied" ? "y" : "");
    }
    stemMemo.set(w, s);
    return s;
  }
  // How well the query word w matches a list of words: 1 for the word, .85 for a prefix or another
  // ending or the same word family, .6 for a typo (.5 for one in the word still being typed; none in
  // a section's prose, which is long), 0 for none. `last` is the word still being
  // typed. A number matches only itself (and, while it is typed, the start of a longer number), so
  // "2015" never finds "2016".
  function searchWordScore(w, words, last, exactish) {
    let best = 0;
    const num = /\d/.test(w), st = searchStem(w);
    for (const x of words) {
      if (x === w) return 1;
      if (num) { if (last && w.length >= 3 && x.startsWith(w)) best = Math.max(best, 0.85); continue; }
      if (x.startsWith(w) || (w.length >= 5 && x.length >= 4 && w.startsWith(x) && w.length - x.length <= 3)) best = Math.max(best, 0.85);
      else if (best < 0.85 && st && st === searchStem(x)) best = 0.85;
      else if (best < 0.6 && !exactish && searchTypo(w, x)) best = 0.6;
      else if (best < 0.5 && !exactish && last && w.length >= 5 && x.length > w.length && searchTypo(w, x.slice(0, w.length))) best = 0.5;
    }
    return best;
  }
  // A section's prose is long, so its words are kept as a set, a sorted list and a set of stems, and
  // matched without typos: the word, a longer word it starts (while it is typed, or from four letters),
  // the word less an ending of up to three letters, or the same stem.
  function proseIndex(text) {
    const set = new Set(String(text || "").split(" ").filter(w => w && !/\d/.test(w)));
    const sorted = [...set].sort(), stems = new Set(sorted.map(searchStem).filter(Boolean));
    return { size: set.size, set, sorted, stems };
  }
  function proseScore(w, P, last) {
    if (P.set.has(w)) return 1;
    if (last || w.length >= 4) {
      let lo = 0, hi = P.sorted.length;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (P.sorted[mid] < w) lo = mid + 1; else hi = mid; }
      if (lo < P.sorted.length && P.sorted[lo].startsWith(w)) return 0.85;
    }
    if (w.length >= 5) for (let k = 1; k <= 3 && w.length - k >= 4; k++) if (P.set.has(w.slice(0, -k))) return 0.85;
    const st = searchStem(w);
    return st && P.stems.has(st) ? 0.85 : 0;
  }
  // Initials, for acronyms (owner, 2026-12-23): "crt" finds the Chinese remainder theorem, "lte"
  // lifting the exponent, "gf" a generating function, "pie" the principle of inclusion and exclusion.
  // Each phrase gives its whole initials (with and without its small words) and, for a phrase of up to
  // six words, the initials of each run of three or four of them.
  function searchAcronyms(phrases) {
    const out = new Set();
    phrases.forEach(ph => {
      const ws = ph.split(" ").filter(w => w && !/\d/.test(w));
      if (ws.length < 2 || ws.length > 8) return;
      const core = ws.filter(w => !SEARCH_STOP.has(w));
      [ws, core].forEach(list => { if (list.length >= 2) out.add(list.map(w => w[0]).join("")); });
      if (ws.length <= 6) for (let i = 0; i < ws.length; i++) for (const len of [3, 4]) if (i + len <= ws.length) out.add(ws.slice(i, i + len).map(w => w[0]).join(""));
    });
    return out;
  }
  // Words and their neighbours joined ("am gm" also reads "amgm", "amc 12a" also "amc12a").
  const withPairs = ws => { const out = new Set(ws); for (let i = 0; i + 1 < ws.length; i++) if (!/\d/.test(ws[i]) || !/\d/.test(ws[i + 1])) out.add(ws[i] + ws[i + 1]); return [...out]; };
  const SEARCH_STOP = new Set("the a an of and to in on for with is are how do i ii what about page pages book into from by at as or if it its this that these those be does can you your my me we use using used find finding show shows explain explains teach teaches taught learn learning where when why which way ways want need some".split(" "));
  // "logarithms chapter", "section on fixed points", "theorem 6.6", "examples of telescoping": a word
  // naming a kind of entry is not required to match; it lifts entries of that kind instead, and with a
  // number it names one ("Theorem 6.6", "Practice Problem 3.12", "Figure 2.4", "Section 6.5")
  // (owner, 2026-12-12 and 2026-12-23). Short forms ("thm", "ex", "fig") count only before a number.
  const SEARCH_KIND = { chapter: "chapter", chapters: "chapter", section: "section", sections: "section", lesson: "section", lessons: "section",
    theorem: "theorem", theorems: "theorem", corollary: "corollary", corollaries: "corollary", definition: "definition", definitions: "definition", lemma: "lemma", lemmas: "lemma",
    example: "example", examples: "example", checkpoint: "checkpoint", checkpoints: "checkpoint", problem: "problem", problems: "problem", exercise: "problem", exercises: "problem",
    practice: "practice", review: "review", challenge: "challenge", figure: "figure", figures: "figure", diagram: "figure", diagrams: "figure", glossary: "glossary", index: "index" };
  const SEARCH_ABBR = { ch: "chapter", chap: "chapter", sec: "section", thm: "theorem", cor: "corollary", def: "definition", defn: "definition", lem: "lemma", ex: "example", eg: "example", cp: "checkpoint", pp: "practice", prob: "problem", fig: "figure" };
  const STATEMENT_KINDS = new Set(["theorem", "corollary", "definition", "lemma"]);
  const kindFits = (k, e) => k === e.kind || k === e.sub || (k === "problem" && /^(practice|review|challenge)$/.test(e.sub || ""))
    || (e.kind === "statement" && STATEMENT_KINDS.has(k)) || (k === "section" && e.kind === "page");
  const kindTypo = w => Object.keys(SEARCH_KIND).find(x => x.length >= 5 && x[0] === w[0] && searchLev(w, x, x.length >= 6 ? 2 : 1) <= (x.length >= 6 ? 2 : 1));
  const LABEL_NUM = /^(?:[a-z]\d\.)?\d+(?:\.\d+)*$/;
  // The most results the list shows (owner, 2026-12-23), and the most of them that may be core
  // elements found by a loose match.
  const SEARCH_MAX = 12, SEARCH_MAX_LOOSE = 3;
  function searchRank(entries, nq, code) {
    if (!nq) return [];
    const all = nq.split(" ").filter(Boolean), kinds = new Set(), soft = [];
    let ws = [];
    all.forEach((w, i) => {
      const label = LABEL_NUM.test(all[i + 1] || "") && /\d/.test(all[i + 1] || "");
      if (SEARCH_KIND[w]) kinds.add(SEARCH_KIND[w]);
      else if (SEARCH_ABBR[w] && label) kinds.add(SEARCH_ABBR[w]);
      // Before a number, a misspelt kind still names it ("therom 6.6", "exmaple 2.3").
      else if (label && w.length >= 5 && kindTypo(w)) kinds.add(SEARCH_KIND[kindTypo(w)]);
      else if (SEARCH_STOP.has(w)) soft.push(w);
      // "p20", "no 20" and "#20" all mean problem 20.
      else if (w === "no" && label) return;
      else ws.push(/^(?:p|no)\d+$/.test(w) ? w.replace(/^\D+/, "") : w);
    });
    if (code && ws.length > 1) ws = ws.filter(w => w !== code);
    if (!ws.length) { ws = all.filter(w => !SEARCH_STOP.has(w)); kinds.clear(); }
    if (!ws.length) return [];
    const lastOpen = ws[ws.length - 1] === all[all.length - 1];
    const numQuery = ws.length === 1 && LABEL_NUM.test(ws[0]) && /\d/.test(ws[0]) ? ws[0] : null;
    // Two words typed for one ("pigeon hole", "lattice point" for "latticepoint") are also tried joined.
    const variants = [ws];
    for (let i = 0; i + 1 < ws.length; i++) if (!/\d/.test(ws[i] + ws[i + 1])) variants.push([...ws.slice(0, i), ws[i] + ws[i + 1], ...ws.slice(i + 2)]);
    const avg = xs => xs.reduce((p, q) => p + q, 0) / xs.length;
    function textScore(e, vs, useCtx) {
      if (e.t === nq || e.t === vs.join(" ")) return { sc: 100, strong: true };
      if (vs.join(" ").length >= 3 && (e.t.startsWith(nq) || e.t.startsWith(vs.join(" ")))) return { sc: 70, strong: true };
      const tw = e.tw || (e.tw = withPairs(e.t.split(" ")));
      const sw = e.sw || (e.sw = [...new Set(e.s.split(" "))]);
      const kw = e.kw || (e.kw = withPairs([...new Set((e.key || []).join(" ").split(" ").filter(Boolean))]));
      const pw = e.pw || (e.pw = proseIndex(e.prose));
      const acr = e.acr || (e.acr = e.kind === "item" || e.kind === "figure" ? new Set() : searchAcronyms([e.t, ...(e.phrases || [])]));
      const cw = useCtx && e.ctx ? (e.cw || (e.cw = e.ctx.split(" "))) : [];
      // Each word's scores are kept for the query, so the joined-word variants cost little.
      if (e.memoQ !== nq) { e.memoQ = nq; e.memo = new Map(); }
      const ws1 = (w, list, tag, open, exactish) => { const key = tag + (open ? "+" : " ") + w; if (!e.memo.has(key)) e.memo.set(key, searchWordScore(w, list, open, exactish)); return e.memo.get(key); };
      const last = i => lastOpen && i === vs.length - 1;
      const acro = w => w.length >= 2 && w.length <= 5 && !/\d/.test(w) && acr.has(w) ? 0.8 : 0;
      const tS = vs.map((w, i) => Math.max(ws1(w, tw, "t", last(i)), acro(w)));
      const kS = vs.map((w, i) => tS[i] || (kw.length ? ws1(w, kw, "k", last(i)) : 0));
      const aS = vs.map((w, i) => kS[i] || ws1(w, sw, useCtx ? "S" : "s", last(i)) || (cw.length ? ws1(w, cw, "c", last(i)) : 0));
      // A section's prose takes no typos and no numbers (its math is full of them).
      const pS = vs.map((w, i) => aS[i] || (pw.size && !/\d/.test(w) ? 0.7 * proseScore(w, pw, last(i)) : 0));
      let sc = 0;
      if (tS.every(x => x)) sc = 20 + 30 * avg(tS);
      else if (kS.every(x => x)) sc = 12 + 22 * avg(kS);
      else if (aS.every(x => x)) sc = 6 + 14 * avg(aS);
      else if (pS.every(x => x)) sc = 4 + 8 * avg(pS);
      else {
        // A longer description may miss a word or two (one in three), if one word is in the title or
        // the section's key terms.
        // A number must always match: "2018 aime ii 2" never finds problem 5.
        const miss = pS.filter(x => !x).length;
        if (vs.length >= 3 && miss <= Math.floor(vs.length / 3) && kS.some(x => x) && vs.every((w, i) => pS[i] || !/\d/.test(w))) sc = 6 * avg(pS) * (1 - miss / vs.length) + 2 * kS.filter(x => x).length / vs.length;
      }
      if (sc && vs.length >= 2) {
        const phrase = vs.join(" ");
        if (e.t.includes(phrase) || (e.key || []).some(p => p.includes(phrase))) sc += 8;
      }
      // A contest problem named strongly: every word exact, with its year or number ("2018 aime ii 2").
      const strong = vs.length >= 2 && aS.every(x => x === 1) && vs.some(w => /\d/.test(w));
      return { sc, strong };
    }
    const scored = entries.map(e => {
      const fits = [...kinds].some(k => kindFits(k, e)), core = e.kind === "item" || e.kind === "figure";
      let sc = 0, strong = false;
      if (numQuery && (e.nums || []).includes(numQuery)) {
        // A label: "theorem 6.6", "6.6", "a3.6.5", "chapter 6".
        if (kinds.size) { if ([...kinds].every(k => kindFits(k, e))) { sc = 120; strong = true; } }
        else { sc = /^[a-z]/.test(numQuery) ? (e.kind === "chapter" || e.kind === "section" ? 110 : 40) : 60; strong = true; }
      }
      // A number with a kind ("theorem 6.6", "chapter 6") asks for that label and nothing else.
      if (!sc && !(numQuery && kinds.size)) {
        for (const vs of variants) { const r = textScore(e, vs, fits); if (r.sc > sc) { sc = r.sc; strong = r.strong; } }
        if (!sc) return null;
        // Core elements found by a loose match sink below everything else (owner, 2026-12-23).
        if (core && !strong && !fits) sc *= 0.3;
      }
      if (!sc) return null;
      const loose = core && !strong && !fits;
      const s2 = soft.reduce((p, w) => p + (` ${e.s} `.includes(` ${w} `) ? 0.5 : 0), 0);
      return { e, loose, sc: sc + KIND_RANK[e.kind] + (fits ? 30 : 0) + s2 };
    }).filter(Boolean).sort((x, y) => y.sc - x.sc || x.e.t.length - y.e.t.length);
    const out = [];
    let loose = 0;
    for (const x of scored) {
      if (out.length >= SEARCH_MAX) break;
      if (x.loose && ++loose > SEARCH_MAX_LOOSE) continue;
      out.push(x.e);
    }
    return out;
  }
  function searchBook(b, q, k) { return searchRank(searchEntries(b, k), norm(q), searchCode(b)); }
  // Each field's list (js/suggest-list.js) and the results it shows.
  const searchMenus = new WeakMap();
  function searchMenu(box) {
    let menu = searchMenus.get(box);
    if (!menu) {
      const list = box.querySelector('[role="listbox"]');
      menu = root.SuggestList(box.querySelector("input"), list, {
        suggest: () => searchUpdate(box), choose: (row, i) => searchGo(box, menu.results[i]),
        // The list may scroll: the arrow keys keep the chosen result in view.
        scroll: () => list.scrollHeight > list.clientHeight
      });
      menu.results = [];
      searchMenus.set(box, menu);
    }
    return menu;
  }
  function searchUpdate(box) {
    const input = box.querySelector("input"), list = box.querySelector('[role="listbox"]'), menu = searchMenu(box);
    if (!input.value.trim()) { menu.close(); return; }
    if (wholeBook(book).length) {
      const b = book;
      menu.show('<div class="set-find-none" role="status">Loading this book\'s search…</div>');
      loadBook(b).then(() => { if (box.isConnected && book === b && box.contains(document.activeElement)) searchUpdate(box); },
        () => { list.innerHTML = '<div class="set-find-none">The search couldn\'t load. Check your connection and try again.</div>'; });
      return;
    }
    const results = menu.results = searchBook(book, input.value);
    menu.show(results.length ? results.map((r, i) => `<button type="button" class="set-find-opt book-search-option" role="option" id="${list.id}-${i}" data-i="${i}" aria-selected="${i === 0}"><span class="bks-main"><span>${inline(r.title)}</span>${r.snip ? `<small class="bks-snip">${inline(r.snip)}</small>` : ""}</span><span class="set-find-group">${esc(r.group)}</span></button>`).join("")
      : '<div class="set-find-none">Nothing in this book matches. Try a topic, a label such as Theorem 2.3, or a contest such as 2019 AIME I 5.</div>');
    if (root.renderMathInElement) root.renderMathInElement(list, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
  }
  function searchGo(box, r) {
    searchMenu(box).close();
    if (!r) return;
    if (onThisPage(r.href)) { if (r.anchor) landOn(r.anchor, true, glide()); return; }
    if (r.anchor) { pendingAnchor = r.anchor; pendingFlash = true; }
    location.hash = r.href;
  }

  let pickedBefore = { btn: null, was: false };
  function bind() {
    bound = true;
    document.addEventListener("input", e => {
      const box = e.target.closest && e.target.closest(".cp-root .cp-search"); if (box) searchUpdate(box);
    });
    document.addEventListener("focusin", e => {
      const box = e.target.closest && e.target.closest(".cp-root .cp-search");
      // The book's files load and its search entries are built once, when the field first gets focus.
      if (box && !searchCache.has(book)) { const b = book; loadBook(b).then(() => searchEntries(b), () => {}); }
      if (box && e.target.matches("input") && e.target.value.trim()) searchUpdate(box);
    });
    document.addEventListener("focusout", e => {
      const box = e.target.closest && e.target.closest(".cp-root .cp-search");
      if (box) setTimeout(() => { if (!box.contains(document.activeElement)) searchMenu(box).close(); }, 0);
    });
    document.addEventListener("mousemove", e => {
      const opt = e.target.closest && e.target.closest(".cp-search .book-search-option"); if (!opt) return;
      searchMenu(opt.closest(".cp-search")).follow(e);
    });
    document.addEventListener("click", e => {
      const art = e.target.closest && e.target.closest(".cp-root"); if (!art) return;
      const mark = e.target.closest("[data-cp-mark]");
      if (mark) { kit.explain(mark, MARKS[mark.dataset.cpMark].name, MARKS[mark.dataset.cpMark].text); return; }
      const review = e.target.closest("a[data-cp-review]");
      if (review && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
        reviewTrip = { target: review.hash, source: hereHash(), label: chap.id + "." + curPage,
          anchor: review.closest(".cp-refresher").id };
      }
      const opt = e.target.closest(".cp-search .book-search-option");
      if (opt) { const box = opt.closest(".cp-search"); searchGo(box, searchMenu(box).results[+opt.dataset.i]); return; }
      if (e.target.closest("[data-cp-reset]")) { if (book) resetBook(book); return; }
      const det = e.target.closest("[data-cp-detail]");
      if (det) {
        const on = !progress().tocDetail; progress().tocDetail = on; save();
        det.setAttribute("aria-pressed", String(on)); det.textContent = `${on ? "Hide" : "Show"} sections and examples`;
        const toc = art.querySelector(".cp-toc"); if (toc) toc.classList.toggle("is-detailed", on);
        if (on) { keepShortMath(toc); fillDetail(); }
        return;
      }
      const view = e.target.closest("[data-cp-view]");
      if (view) {
        art.querySelectorAll("[data-cp-view]").forEach(v => v.setAttribute("aria-pressed", String(v === view)));
        art.querySelectorAll("[data-cp-pane]").forEach(p => { p.hidden = p.dataset.cpPane !== view.dataset.cpView; });
        return;
      }
      const c = e.target.closest("[data-cp-check]"), s = e.target.closest("[data-cp-show]"), p = e.target.closest("[data-cp-pick]");
      const ref = e.target.closest("a[data-cp-anchor]"), hb = e.target.closest("[data-cp-hint]");
      const nb = e.target.closest("[data-cp-note]");
      if (nb) { editNote(nb); return; }
      if (hb) { toggleHint(hb.dataset.cpHint, +hb.dataset.k, art); return; }
      if (c) check(c.dataset.cpCheck, art);
      else if (p) {
        // The first click of a double-click remembers whether the choice was already chosen; the
        // second click takes it back only then, so double-clicking a new choice still chooses it.
        if (e.detail === 2 && p === pickedBefore.btn && pickedBefore.was) clearAnswer(p.dataset.cpPick, art);
        else if (e.detail < 2) { pickedBefore = { btn: p, was: p.getAttribute("aria-pressed") === "true" }; record(p.dataset.cpPick, p.dataset.choice, art); }
      }
      else if (s && isLocked(s)) sayLocked(s.dataset.cpShow, art);
      else if (s) setOpen(s.dataset.cpShow, art, !s.classList.contains("is-open"));
      else if (ref) {
        // A cross-reference on the same page scrolls to its target; on another page it opens there. Opened in
        // a new tab or window, it leaves this page as it is.
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const id = ref.dataset.cpAnchor, see = /^cp-(ix|gl)-/.test(id);
        if (document.getElementById(id) && onThisPage(ref.getAttribute("href"))) { e.preventDefault(); landOn(id, see, glide()); }
        else { pendingAnchor = id; pendingFlash = see; }
      }
    });
    document.addEventListener("keydown", e => {
      const sbox = e.target.closest && e.target.closest(".cp-root .cp-search");
      if (sbox && e.target.matches("input")) { searchMenu(sbox).keys(e); return; }
      const nbox = e.target.closest && e.target.closest(".cp-root [data-cp-note-box]");
      if (nbox) {   // the app's bullet keys (js/app.js) have already had their turn
        if (e.isComposing) return;
        if (e.key === "Escape") { e.preventDefault(); closeNote(nbox, true, true); }
        else if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); closeNote(nbox, false, true); }
        return;
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        const ch = e.target.closest && e.target.closest(".cp-root [data-cp-pick][aria-pressed=\"true\"]"); if (!ch) return;
        e.preventDefault(); clearAnswer(ch.dataset.cpPick, ch.closest(".cp-root")); return;
      }
      if (e.key !== "Enter") return;
      const inp = e.target.closest && e.target.closest("[data-cp-input]"); if (!inp) return;
      const art = inp.closest(".cp-root"); if (!art) return;
      e.preventDefault(); check(inp.dataset.cpInput, art);
    });
    document.addEventListener("focusout", e => {
      if (e.target.matches && e.target.matches(".cp-root [data-cp-note-box]") && document.hasFocus()) closeNote(e.target);
    });
    document.addEventListener("input", e => {
      const box = e.target.closest && e.target.closest(".cp-root [data-cp-note-box]"); if (!box) return;
      fitNote(box);
      setNote(box.dataset.cpNoteBox, box.value);
      clearTimeout(proofTimer);
      proofTimer = setTimeout(flushProofs, 300);
    });
    // A verdict belongs to the answer that was checked: editing the box puts it away, and typing the
    // checked answer again brings it back. Emptying the box deletes the answer.
    document.addEventListener("input", e => {
      const box = e.target.closest && e.target.closest(".cp-root [data-cp-input]"); if (!box) return;
      const id = box.dataset.cpInput, it = chapter && chapter.items[id]; if (!it) return;
      const saved = savedFor(id, it), a = box.value.trim();
      if (!a && saved.a) { clearAnswer(id, box.closest(".cp-root")); return; }
      const res = box.closest(".cp-root").querySelector(`[data-cp-result="${id}"]`); if (!res) return;
      const back = !!a && a === saved.a && saved.ok !== undefined;
      res.hidden = !back;
      if (back) { res.className = "lc-result lc-" + (saved.ok ? "right" : "wrong"); res.innerHTML = resultHtml(saved.ok ? "right" : "wrong", a, it); }
    });
    // A proof's text is kept as it is typed; Show Solution is available once it is not empty.
    root.addEventListener("pagehide", flushProofs);
    root.addEventListener("hashchange", flushProofs);
    document.addEventListener("visibilitychange", () => { if (document.hidden) flushProofs(); });
    document.addEventListener("input", e => {
      const box = e.target.closest && e.target.closest(".cp-root [data-cp-proof]"); if (!box) return;
      const id = box.dataset.cpProof, art = box.closest(".cp-root"), btn = art.querySelector(`[data-cp-show="${id}"]`);
      if (btn && !btn.classList.contains("is-open")) lockShow(btn, !box.value.trim());
      const said = art.querySelector(`[data-cp-result="${id}"]`); if (said && box.value.trim()) said.hidden = true;
      box.style.height = "auto"; box.style.height = box.scrollHeight + "px";
      const key = answerKey(id);
      const checks = progress().checks;
      checks[key] = { ...checks[key], a: box.value };
      if (!visited && box.value.trim()) noteVisit();
      clearTimeout(proofTimer);
      proofTimer = setTimeout(flushProofs, 300);
    });
    document.addEventListener("change", e => {
      const sel = e.target.closest && e.target.closest(".cp-root [data-cp-go]");
      if (sel) location.hash = sel.value;
    });
  }

  root.Textbooks = { parse, redirect, byCode, solvedAt, needs, use, render, previewHtml, progress, shelfHtml, coverHtml, contentsHash, continueIn, pageLabel, pageCount, volumeOf, volumeFor, STORE,
    // For tools/curriculum/check-matter.cjs and tests/textbook-search.cjs.
    matter: { resolveLoc, indexLocations, labelsOf, unitsOf, matterUnits }, search: { book: searchBook, entries: searchEntries, rank: searchRank, norm, word: searchWordScore, acronyms: searchAcronyms } };
})(window);
