// Browser checks for the textbooks' pages (the Learn section, js/textbooks.js).
//   CHROME=/path/to/chromium COMPMATH_URL=http://localhost:8765 node tools/curriculum/check-pages.cjs [shotsDir]
// 1. Every page of every written chapter at 1280 and 375 px, light and dark: no KaTeX errors, no raw "$", no
//    horizontal overflow, no page or console errors, every figure and archive statement present.
// 2. Checkpoints and problems: wrong and right answers, the solution only
//    after an attempt, persistence across reload, and no write to the earlier textbooks' "mq-learn".
// 3. Export carries "mq-learn2" and Import restores it.
// 4. The rest of the app: Home, a card, a topic and the search lead to the textbooks, and the old
//    textbooks' addresses open the matching new book.
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.COMPMATH_URL || "http://localhost:8765";
const SHOTS = process.argv[2] || null;
// The chapter's pages come from the specification's section list (js/data/curriculum/shelf.js).
global.window = {}; require("../../js/data/curriculum/shelf.js");
const SHELF = window.MATH_CURRICULUM_SHELF;
const CHAPTERS = SHELF.written.map(key => {
  const [bookId, chId] = key.split("/"), ch = SHELF.books.find(b => b.id === bookId).chapters.find(c => c.id === chId);
  const base = `#/learn/${bookId}/${chId.toLowerCase()}`, n = chId.split(".")[1];
  return { chId, n, pages: ["", ...ch.sections.map((_, i) => "/" + (i + 1)), "/close", "/review", "/challenge"].map(x => base + x),
    // AUTHORING-STANDARD §7: the only instructional labels, numbered by chapter.
    label: new RegExp(`^(?:(?:Example|Checkpoint|Practice Problem|Review Problem|Challenge Problem|Theorem|Corollary|Lemma|Definition|Figure) ${n}\\.\\d+\\.?|Recall)$`) };
});
// A book's front and back matter (B6 §5): its contents page, the written front pages, the volume review set
// and the generated back pages. Their only labels are "Checkpoint k" (the self-check) and "Review Problem k".
const MATTER = SHELF.books.filter(b => fs.existsSync(`${__dirname}/../../js/data/curriculum/${b.id}/matter.js`)).map(b => {
  require(`../../js/data/curriculum/${b.id}/matter.js`);
  if (fs.existsSync(`${__dirname}/../../js/data/curriculum/${b.id}/review.js`)) require(`../../js/data/curriculum/${b.id}/review.js`);
  const M = window.MATH_CURRICULUM_MATTER[b.id], R = (window.MATH_CURRICULUM_REVIEW || {})[b.id];
  const back = [...(R ? ["review"] : []), "glossary", "theorems", "index", "sources"];
  return { chId: b.id + " matter", n: "", matter: true, label: /^(?:Checkpoint|Review Problem) \d+$/,
    pages: [`#/learn/${b.id}`, ...M.front.map(p => `#/learn/${b.id}/front/${p.slug}`), ...back.map(x => `#/learn/${b.id}/back/${x}`)] };
});
const ONLY = process.env.CHAPTERS ? process.env.CHAPTERS.split(",") : null;   // e.g. CHAPTERS=G2.3,G2.4 to check some chapters only; "algebra-2 matter" adds a book's contents, front and back pages
const RUN = CHAPTERS.filter(c => !ONLY || ONLY.includes(c.chId));
// A name that matches nothing would check nothing and still pass, so it stops the run.
const UNKNOWN = (ONLY || []).filter(x => ![...CHAPTERS, ...MATTER].some(c => c.chId === x));
if (UNKNOWN.length) { console.error("CHAPTERS names nothing in the textbooks: " + UNKNOWN.join(", ")); process.exit(1); }
// PART=pages runs only section 1 and PART=app only sections 2 to 4, so that the two can run side by side.
const PART = process.env.PART || "all";
const PAGES = [...RUN.flatMap(c => c.pages.map(p => [p, c])), ...MATTER.filter(c => !ONLY || ONLY.includes(c.chId)).flatMap(c => c.pages.map(p => [p, c]))];
const fails = [];
const fail = m => { fails.push(m); console.log("FAIL", m); };

(async () => {
  // Without this, Chromium on GitHub's Linux rounds each letter's width to a whole pixel, which makes math about
  // 2% wider than on a phone, and displays that fit a phone are reported as too wide.
  const args = ["--font-render-hinting=none"];
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args } : { args });
  // ---------- 1. rendering ----------
  const seen = {};   // "G2.3|Example 3.1" -> pages
  // The four views are independent, so they are checked at the same time, each in its own browser context.
  const view = async (width, theme) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    await ctx.addInitScript(t => { try { localStorage.setItem("theme", t); } catch (e) {} }, theme);
    const pg = await ctx.newPage(); const errs = [];
    pg.on("pageerror", e => errs.push(e.message)); pg.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    for (const [p, chap] of PAGES) {
      await pg.goto(BASE + "/" + p);
      if (!await pg.waitForSelector(".cp-root", { timeout: 20000 }).catch(() => null)) { fail(`${width}/${theme} ${p}: the page did not open in 20 seconds`); continue; }
      await pg.waitForFunction(() => [...document.querySelectorAll("[data-cp-statement]")].every(e => !e.hidden), null, { timeout: 15000 }).catch(() => {});
      await pg.waitForTimeout(150);
      const refresher = pg.locator(".cp-refresher");
      for (const box of await refresher.all()) {
        await box.locator("summary").click();
        if (!await box.locator("details p").isVisible()) fail(p + " hidden refresher explanation");
        if (!await box.locator("a[data-cp-review]").count()) fail(p + " missing prerequisite link");
      }
      // Open every solution so that the figures and math inside them are checked too.
      await pg.evaluate(() => document.querySelectorAll(".cp-sol").forEach(e => { e.hidden = false; }));
      await pg.evaluate(() => window.renderMathInElement && document.querySelectorAll(".cp-sol").forEach(e => window.renderMathInElement(e, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false })));
      const r = await pg.evaluate(() => ({
        katex: document.querySelectorAll(".cp-root .katex-error").length,
        raw: [...document.querySelectorAll(".cp-root .lp-body p, .cp-root .lp-body li, .cp-root h1, .cp-root figcaption, .cp-root .cp-table td")].filter(e => {
          // KaTeX stores the original TeX in a MathML annotation. Its nested braces
          // (e.g. N2.2.4) are not unexpanded chapter macros. Keep checking the rest.
          const raw = /\$|\{\{|\[\[|__/;
          if (!raw.test(e.textContent)) return false;
          const copy = e.cloneNode(true);
          copy.querySelectorAll('.katex annotation[encoding="application/x-tex"]').forEach(a => a.remove());
          return raw.test(copy.textContent);
        }).map(e => e.textContent.slice(0, 50)),
        overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        // A link with no text is usually one link written inside another (the browser splits the two).
        empty: [...document.querySelectorAll(".cp-root a[href]")].filter(a => !a.textContent.trim() && !a.querySelector("img, svg, .bk-cover")).map(a => a.getAttribute("href")),
        missing: [...document.querySelectorAll(".cp-root .prob-note")].filter(e => /Missing|\[[a-z]/.test(e.textContent)).length,
        hidden: [...document.querySelectorAll("[data-cp-statement]")].filter(e => e.hidden).length,
        labels: [...document.querySelectorAll(".cp-root .cp-k, .cp-root .lp-prob-n, .cp-root .cp-stmt-k, .cp-root .cp-fig-n")].map(e => e.textContent.trim()),
        // KaTeX draws radicals and some delimiters as small SVGs; a figure rule must not collapse them.
        flat: [...document.querySelectorAll(".cp-root .katex svg")].filter(v => v.getBoundingClientRect().height < 0.5 && v.getBoundingClientRect().width > 0).length,
        smallest: Math.min(Infinity, ...[...document.querySelectorAll(".cp-fig > svg text")].map(t => t.getBoundingClientRect().height).filter(h => h > 0)),
        // A short inline formula is never split over two lines (keepShortMath). Solutions are opened by this
        // check without the reader's path, so their math is measured only when a reader opens one.
        split: [...document.querySelectorAll(".cp-root .katex")].filter(k => !k.closest(".katex-display, .cp-sol") && k.getClientRects().length > 1)
          .filter(k => { let w = 0; for (const b of k.querySelectorAll(".katex-html > .base")) w += b.getBoundingClientRect().width;
            // The same threshold as keepShortMath in js/textbooks.js: a formula longer than that may break.
            const col = (k.closest(".lp-body") || document.body).clientWidth;
            return w <= Math.min(Math.max(160, 0.25 * col), 0.45 * col); }).map(k => k.textContent.slice(0, 30)),
        wide: [...document.querySelectorAll(".cp-display, .cp-root .katex-display")].filter(e => !e.closest(".prob-statement") && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.slice(0, 40)) }));
      const tag = `${width}/${theme} ${p}`;
      if (r.katex) fail(`${tag}: ${r.katex} KaTeX errors`);
      if (r.flat) fail(`${tag}: ${r.flat} KaTeX glyph(s) drawn with zero height (a CSS rule is resizing KaTeX's SVGs)`);
      if (r.raw.length) fail(`${tag}: unrendered markup ${JSON.stringify(r.raw.slice(0, 3))}`);
      const bad = chap ? r.labels.filter(l => !chap.label.test(l)) : [];
      if (bad.length) fail(`${tag}: labels outside the standard vocabulary ${JSON.stringify(bad)}`);
      if (width === 375 && r.smallest < 11) fail(`${tag}: a figure label renders ${r.smallest.toFixed(1)} px tall on a phone`);
      if (chap) for (const l of r.labels) { if (l !== "Recall") { (seen[chap.chId + "|" + l] ||= new Set()).add(p); } }
      if (r.overflow) fail(`${tag}: horizontal overflow`);
      if (r.empty.length) fail(`${tag}: links with no text (a link inside a link?) ${JSON.stringify(r.empty.slice(0, 3))}`);
      if (r.missing) fail(`${tag}: ${r.missing} missing figures or items`);
      if (r.hidden) fail(`${tag}: ${r.hidden} archive statements did not load`);
      if (r.split.length) fail(`${tag}: short inline math split over two lines: ${JSON.stringify(r.split.slice(0, 3))}`);
      if (r.wide.length) fail(`${tag}: display math wider than the column: ${JSON.stringify(r.wide)}`);
      if (SHOTS) await pg.screenshot({ path: `${SHOTS}/${width}-${theme}${p.replace(/[#/]+/g, "_")}.png`, fullPage: true });
    }
    if (errs.length) fail(`${width}/${theme}: page errors ${JSON.stringify(errs.slice(0, 3))}`);
    await ctx.close();
  };
  if (PART !== "app") await Promise.all([1280, 375].flatMap(w => ["light", "dark"].map(t => view(w, t))));
  // Every label is used on one page only: numbering is unique through the chapter.
  for (const [l, pages] of Object.entries(seen)) if (pages.size > 1) fail(`label ${l} appears on ${[...pages].join(", ")}`);
  // Each chapter's counts (AUTHORING-STANDARD §11 gives the ranges; a chapter outside them says why in its packet).
  // G2.2, the approved prototype, is held to its ranges.
  for (const c of PART === "app" ? [] : RUN.filter(c => !c.matter)) {
    const count = kind => Object.keys(seen).filter(l => l.startsWith(c.chId + "|" + kind + " ")).length;
    const kinds = ["Example", "Checkpoint", "Practice Problem", "Review Problem", "Challenge Problem"];
    if (c.chId === "G2.2") { const ranges = { "Practice Problem": [15, Infinity], "Review Problem": [12, 18], "Challenge Problem": [5, 8] };
      for (const [kind, [lo, hi]] of Object.entries(ranges)) if (count(kind) < lo || count(kind) > hi) fail(`G2.2: ${count(kind)} ${kind}s, outside ${lo}-${hi}`); }
    console.log(`${c.chId}: ${c.pages.length} pages; ` + kinds.map(k => `${count(k)} ${k}s`).join(", "));
  }
  if (PART !== "app") console.log(`rendering checked: 2 widths x 2 themes x ${PAGES.length} pages`);
  if (PART === "pages") { await browser.close(); if (fails.length) { console.log(`${fails.length} failure(s)`); process.exit(1); } return; }

  // ---------- 2. interactions, persistence and isolation ----------
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  const pg = await ctx.newPage(); const errs = [];
  pg.on("pageerror", e => errs.push(e.message));
  await pg.goto(BASE + "/#/learn"); await pg.waitForTimeout(1500);
  await pg.evaluate(() => localStorage.setItem("mq-learn", JSON.stringify({ v: 1, read: { "L1.1": 1 }, checks: {}, problems: {} })));
  const legacyBefore = await pg.evaluate(() => localStorage.getItem("mq-learn"));
  const go = async h => { await pg.goto(BASE + "/" + h); await pg.waitForSelector(".cp-root", { timeout: 20000 }); await pg.waitForTimeout(800); };
  const answer = async (id, val) => { await pg.fill(`[data-cp-input="${id}"]`, val); await pg.press(`[data-cp-input="${id}"]`, "Enter"); await pg.waitForTimeout(200); };
  const state = id => pg.evaluate(id => {
    const res = document.querySelector(`[data-cp-result="${id}"]`), sol = document.querySelector(`[data-cp-sol="${id}"]`), btn = document.querySelector(`[data-cp-show="${id}"]`);
    return { cls: res.className, resHidden: res.hidden, solHidden: sol.hidden, showDisabled: btn.getAttribute("aria-disabled") === "true", value: document.querySelector(`[data-cp-input="${id}"]`).value };
  }, id);
  await go("#/learn/geometry-2/g2.2/2");
  let s = await state("c-basic");
  if (!s.solHidden || !s.showDisabled) fail("the explanation is available before any attempt");
  await answer("c-basic", "7"); s = await state("c-basic");
  if (!/lc-wrong/.test(s.cls) || !s.solHidden || s.showDisabled) fail("a wrong answer is not marked, or the explanation opened by itself: " + JSON.stringify(s));
  await answer("c-basic", "8"); s = await state("c-basic");
  if (!/lc-right/.test(s.cls) || s.solHidden) fail("a right answer is not marked or its explanation is hidden: " + JSON.stringify(s));
  const kept = await pg.evaluate(() => { const sol = document.querySelector('[data-cp-sol="c-basic"]');
    return { math: sol.querySelectorAll(".katex:not(.katex-display .katex)").length, kept: sol.querySelectorAll(".katex.cp-nobr").length }; });
  if (kept.math && !kept.kept) fail("an opened solution's short formulas are not kept on one line: " + JSON.stringify(kept));
  await answer("p-hmmt07", "2"); s = await state("p-hmmt07");
  if (!/lc-right/.test(s.cls) || s.solHidden) fail("the archive problem's answer is not accepted: " + JSON.stringify(s));
  await go("#/learn/geometry-2/g2.2/3");
  await answer("p-smt24", "√7/14"); s = await state("p-smt24");
  if (!/lc-right/.test(s.cls)) fail("the practice problem after the 2020 AMC 12B 10 example rejects √7/14");
  await answer("p-ahsme59", "c"); s = await state("p-ahsme59");
  if (!/lc-right/.test(s.cls)) fail("a multiple-choice letter answer (lower case) is not accepted");
  await answer("p-ahsme59", "D"); s = await state("p-ahsme59");
  if (!/lc-wrong/.test(s.cls)) fail("a wrong letter is accepted");
  // Something that isn't a letter is not a try, and the usual ways to write the letter count.
  await answer("p-ahsme59", "12"); s = await state("p-ahsme59");
  if (!/lc-unread/.test(s.cls)) fail("a value typed for a letter is graded: " + JSON.stringify(s));
  for (const typed of ["C.", "(C)", "choice c"]) { await answer("p-ahsme59", typed); if (!/lc-right/.test((await state("p-ahsme59")).cls)) fail(`${typed} is not read as the letter C`); }
  await answer("p-ahsme59", "D");
  // Editing a checked answer puts its verdict away, and the checked answer brings it back.
  await pg.fill('[data-cp-input="p-ahsme59"]', "C"); if (!(await state("p-ahsme59")).resHidden) fail("a verdict stays while the answer is edited");
  await pg.fill('[data-cp-input="p-ahsme59"]', "D"); if ((await state("p-ahsme59")).resHidden) fail("a checked answer's verdict does not come back");
  // A list in any order, one number that only looks like it, and a list whose places have names.
  const graded = async (page, id, cases) => { await go(page); for (const [typed, right] of cases) { await answer(id, typed); if (/lc-right/.test((await state(id)).cls) !== right) fail(`${id}: ${typed} is ${right ? "refused" : "accepted"}`); } };
  await graded("#/learn/geometry-1/back/review", "rv-chords", [["161529", false], ["161, 529", true], ["529,161", true]]);
  await graded("#/learn/number-theory-1/n1.6/2", "b-98h", [["5, 4", false], ["4, 5", true]]);
  await pg.setViewportSize({ width: 360, height: 800 }); await go("#/learn/number-theory-1/n1.6/2");
  const cut = await pg.evaluate(() => { const sol = document.querySelector('[data-cp-sol="b-98h"]'), edge = sol.getBoundingClientRect().right;
    return sol.hidden || [...sol.querySelectorAll(".katex:not(.katex-display .katex, .cp-wide) .base")].some(b => b.getBoundingClientRect().right > edge + 1); });
  if (cut) fail("a solution's formula is cut off on a phone 360 px wide");
  await pg.setViewportSize({ width: 1280, height: 900 });
  await go("#/learn/geometry-2/g2.2/review");
  await answer("r6", "4sqrt(2)"); s = await state("r6");
  if (!/lc-right/.test(s.cls)) fail("review problem 6 rejects 4sqrt(2)");
  await pg.click('[data-cp-show="r1"]').catch(() => {});
  if (!(await state("r1")).solHidden) fail("a solution opened without an attempt");
  await go("#/learn/geometry-2/g2.2/2");
  s = await state("c-basic");
  if (s.value !== "8" || !/lc-right/.test(s.cls) || s.solHidden) fail("progress did not persist across reload: " + JSON.stringify(s));
  const stored = JSON.parse(await pg.evaluate(() => localStorage.getItem("mq-learn2")));
  if (!stored.checks["geometry-2/G2.2#c-basic"] || stored.checks["geometry-2/G2.2#c-basic"].ok !== true) fail("mq-learn2 lacks the checkpoint result");
  if (!stored.read["geometry-2/G2.2/2"]) fail("mq-learn2 lacks the page-read record");
  const legacyAfter = await pg.evaluate(() => localStorage.getItem("mq-learn"));
  if (legacyAfter !== legacyBefore) fail("the textbooks wrote to the earlier textbooks' mq-learn");
  // A shown solution can be hidden again, and stays hidden after a reload.
  await pg.click('[data-cp-show="c-basic"]'); s = await state("c-basic");
  if (!s.solHidden || await pg.textContent('[data-cp-show="c-basic"]') !== "Show Solution") fail("Hide Solution did not hide the solution");
  await go("#/learn/geometry-2/g2.2/2"); s = await state("c-basic");
  if (!s.solHidden) fail("a hidden solution reopened after reload");
  await pg.click('[data-cp-show="c-basic"]'); s = await state("c-basic");
  if (s.solHidden || await pg.textContent('[data-cp-show="c-basic"]') !== "Hide Solution") fail("Show Solution did not reopen the solution");
  // A note at the bottom of a solution (owner, 2026-12-23): a line that turns into a box, kept, changed and removed.
  const N = '#cp-c-basic .cp-note-line', add = N + ' .cp-add-note', box = N + ' textarea', kept1 = N + ' .cp-own-note';
  const noteStore = () => pg.evaluate(() => (JSON.parse(localStorage.getItem("mq-learn2")).notes || {})["geometry-2/G2.2#c-basic"]);
  if (!await pg.evaluate(n => { const l = document.querySelector(n); return l && l === l.closest(".cp-sol").lastElementChild; }, N)) fail("the note line is not the last thing in the solution");
  if (await pg.evaluate(() => [...document.querySelectorAll(".cp-ex, .cp-sol")].some(e => !e.querySelector(".cp-note-line")))) fail("a solution has no Add a note line");
  await pg.click(add); await pg.keyboard.type("Use $PA \\cdot PB$, not $5 or $6"); await pg.keyboard.press("Shift+Enter"); await pg.keyboard.type("<b>second</b> line"); await pg.keyboard.press("Enter");
  let note = await pg.evaluate(k => { const b = document.querySelector(k); return b && { text: b.innerText, math: b.querySelectorAll(".katex").length, tag: b.querySelectorAll("b").length, focus: document.activeElement === b }; }, kept1);
  if (!note || note.math !== 1 || note.tag || !note.focus || !/not \$5 or \$6/.test(note.text) || !/<b>second<\/b> line/.test(note.text)) fail("the kept note: " + JSON.stringify(note));
  await pg.click('[data-cp-show="c-basic"]'); await pg.click('[data-cp-show="c-basic"]');   // typeset again on opening
  if (!/not \$5 or \$6/.test(await pg.innerText(kept1))) fail("opening the solution again changed the note's text");
  await pg.click(kept1); await pg.keyboard.type("zzz"); await pg.keyboard.press("Escape");
  if (/zzz/.test(await noteStore()) || /zzz/.test(await pg.innerText(kept1))) fail("Escape did not put the note back");
  await go("#/learn/geometry-2/g2.2/2");
  if (!/second/.test(await pg.innerText(kept1))) fail("the note was not kept across reload");
  await pg.click(kept1); await pg.fill(box, "typed, then left"); await go("#/learn/geometry-2/g2.2/3"); await go("#/learn/geometry-2/g2.2/2");
  if (await noteStore() !== "typed, then left") fail("a note still open when the page changed was lost: " + await noteStore());
  await pg.click(kept1); await pg.fill(box, "  "); await pg.click(".cp-root h1");
  if (await noteStore() !== undefined || !await pg.locator(add).count()) fail("emptying a note did not remove it");
  await pg.click(add); await pg.keyboard.type("my note"); await pg.click(".cp-root h1");
  if (await noteStore() !== "my note") fail("leaving the box did not keep the note");
  // A conceptual checkpoint: a wrong choice is marked, the right one opens the solution.
  const pick = async (id, L) => { await pg.click(`[data-cp-pick="${id}"][data-choice="${L}"]`); await pg.waitForTimeout(200); };
  const cstate = id => pg.evaluate(id => ({ cls: document.querySelector(`[data-cp-result="${id}"]`).className, sol: document.querySelector(`[data-cp-sol="${id}"]`).hidden,
    wrong: [...document.querySelectorAll(`[data-cp-pick="${id}"].is-wrong`)].map(b => b.dataset.choice), right: [...document.querySelectorAll(`[data-cp-pick="${id}"].is-right`)].map(b => b.dataset.choice) }), id);
  await pick("ch-rotate", "A"); let c = await cstate("ch-rotate");
  if (!/lc-wrong/.test(c.cls) || !c.sol || c.wrong.join() !== "A") fail("a wrong choice is not marked: " + JSON.stringify(c));
  await pick("ch-rotate", "B"); c = await cstate("ch-rotate");
  if (!/lc-right/.test(c.cls) || c.sol || c.right.join() !== "B" || c.wrong.length) fail("the right choice is not marked: " + JSON.stringify(c));
  // Double-clicking the chosen answer takes it back; double-clicking a new choice still chooses it.
  await pg.dblclick('[data-cp-pick="ch-rotate"][data-choice="B"]'); await pg.waitForTimeout(200); c = await cstate("ch-rotate");
  const unpicked = await pg.evaluate(() => ({ res: document.querySelector('[data-cp-result="ch-rotate"]').hidden, show: document.querySelector('[data-cp-show="ch-rotate"]').getAttribute("aria-disabled") === "true",
    pressed: [...document.querySelectorAll('[data-cp-pick="ch-rotate"][aria-pressed="true"]')].length }));
  if (c.right.length || c.wrong.length || !c.sol || !unpicked.res || !unpicked.show || unpicked.pressed) fail("double-clicking the chosen answer did not clear it: " + JSON.stringify([c, unpicked]));
  await go("#/learn/geometry-2/g2.2/2"); c = await cstate("ch-rotate");
  if (c.right.length || c.wrong.length) fail("a cleared choice came back after reload");
  await pg.dblclick('[data-cp-pick="ch-rotate"][data-choice="A"]'); await pg.waitForTimeout(200); c = await cstate("ch-rotate");
  if (c.wrong.join() !== "A") fail("double-clicking a new choice did not choose it: " + JSON.stringify(c));
  await pg.focus('[data-cp-pick="ch-rotate"][data-choice="A"]'); await pg.keyboard.press("Delete"); await pg.waitForTimeout(200); c = await cstate("ch-rotate");
  if (c.wrong.length) fail("Delete on the chosen answer did not clear it");
  // Emptying a box deletes a typed answer, also after a reload, and the first pass note follows every
  // change: it counts the answers, and goes away while every essential problem is correct.
  await go("#/learn/algebra-1/a1.3/3");
  const essentials = await pg.evaluate(() => { const ch = MATH_CURRICULUM["algebra-1/A1.3"]; return Object.values(ch.sections)[2].essential.map(id => [id, ch.items[id].answer]); });
  const typeIn = async (id, a) => { await pg.fill(`[data-cp-input="${id}"]`, a); if (a) await pg.click(`[data-cp-check="${id}"]`); };
  const passState = id => pg.evaluate(id => ({ box: document.querySelector(`[data-cp-input="${id}"]`).value, res: document.querySelector(`[data-cp-result="${id}"]`).hidden,
    sol: document.querySelector(`[data-cp-sol="${id}"]`).hidden, show: document.querySelector(`[data-cp-show="${id}"]`).getAttribute("aria-disabled") === "true",
    note: document.querySelector(".cp-marks-note").hidden, line: document.querySelector(".cp-pass").textContent }), id);
  for (const [id, a] of essentials) await typeIn(id, a);
  const [firstId, firstKey] = essentials[0], n = essentials.length;
  let ps = await passState(firstId);
  if (ps.res || ps.sol || !ps.note) fail("the first pass note stays when every essential problem is correct: " + JSON.stringify(ps));
  await typeIn(firstId, "");
  for (const when of ["at once", "after a reload"]) {
    ps = await passState(firstId);
    if (ps.box || !ps.res || !ps.sol || !ps.show || ps.note || !ps.line.startsWith(`You have tried ${n - 1} of ${n} `)) fail(`emptying a box did not delete its answer ${when}: ` + JSON.stringify(ps));
    if (when === "at once") { await pg.reload(); await pg.waitForSelector(".cp-pass", { state: "attached" }); }
  }
  await typeIn(firstId, firstKey);
  if (!(await passState(firstId)).note) fail("the first pass note stays after the deleted answer is given again");
  // Hints (AUTHORING-STANDARD §14): one "Hint" line per hint, between the statement and the answer box. Clicking a
  // line shows its hint with "Hint" in italics; clicking again hides it and restores the plain word. Each line is
  // independent, the open state survives a reload, and another problem's hints stay closed.
  if (SHELF.written.includes("geometry-2/G2.14")) {
    await go("#/learn/geometry-2/g2.14/challenge");
    const hs = () => pg.evaluate(() => { const box = document.getElementById("cp-ch-aime16");
      const lines = [...box.querySelectorAll(".cp-hint")], input = box.querySelector("[data-cp-input]");
      return { n: lines.length, words: lines.map(l => l.querySelector(".cp-hint-btn").textContent),
        open: lines.map(l => !l.querySelector(".cp-hint-t").hidden),
        italic: lines.map(l => getComputedStyle(l.querySelector(".cp-hint-btn")).fontStyle === "italic"),
        before: !!(lines[0] && input && (lines[0].compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING)),
        other: [...document.querySelectorAll("#cp-ch-aime06 .cp-hint-t")].filter(t => !t.hidden).length }; });
    let h = await hs();
    if (h.n !== 2 || h.words.join() !== "Hint,Hint" || h.open.some(Boolean) || h.italic.some(Boolean) || !h.before) fail("a problem with two hints does not show two closed Hint lines above its answer box: " + JSON.stringify(h));
    await pg.click('[data-cp-hint="ch-aime16"][data-k="1"]'); await pg.waitForTimeout(150); h = await hs();
    if (h.open.join() !== "false,true" || h.italic.join() !== "false,true") fail("the second hint did not open on its own, italic: " + JSON.stringify(h));
    await pg.click('[data-cp-hint="ch-aime16"][data-k="0"]'); await pg.waitForTimeout(150); h = await hs();
    if (h.open.join() !== "true,true") fail("the first hint did not open: " + JSON.stringify(h));
    await pg.click('[data-cp-hint="ch-aime16"][data-k="1"]'); await pg.waitForTimeout(150); h = await hs();
    if (h.open.join() !== "true,false" || h.italic.join() !== "true,false") fail("clicking Hint again did not hide the hint and restore the plain word: " + JSON.stringify(h));
    if (h.other !== 0) fail("opening one problem's hints opened another's");
    await go("#/learn/geometry-2/g2.14/challenge"); h = await hs();
    if (h.open.join() !== "true,false") fail("the open hints were not kept across reload: " + JSON.stringify(h));
    const katexErr = await pg.evaluate(() => document.querySelectorAll("#cp-ch-aime16 .cp-hint .katex-error").length);
    if (katexErr) fail("a hint's math did not render");
    await pg.click('[data-cp-hint="ch-aime16"][data-k="0"]');
    await go("#/learn/geometry-2/g2.2/2");
  }
  // Exercise a cross-book detour, including the return to the block that sent us there.
  if (RUN.some(ch => ch.chId === "C2.6")) {
    await go("#/learn/combinatorics-2/c2.6/6");
    await pg.locator("[data-cp-review]").click();
    await pg.waitForURL("**/#/learn/algebra-2/a2.21/1");
    await pg.locator('a[data-cp-anchor="cp-review-A2.21.1"]').click();
    await pg.waitForURL("**/#/learn/combinatorics-2/c2.6/6");
    await pg.locator(".cp-refresher").waitFor();
  }
  // A proof problem: Show Solution waits for a written attempt, and the text survives a reload.
  if (SHELF.written.includes("geometry-2/G2.3")) {
    await go("#/learn/geometry-2/g2.3/3");
    if (!await pg.locator("#proof-help-pp-trapezoid").isVisible()) fail("missing proof self-check guidance");
    const dis = await pg.evaluate(() => document.querySelector('[data-cp-show="pp-trapezoid"]').getAttribute("aria-disabled") === "true");
    if (!dis) fail("a proof's solution is available before anything is written");
    await pg.fill('[data-cp-proof="pp-trapezoid"]', "The base angles are equal."); await pg.waitForTimeout(600);
    await pg.click('[data-cp-show="pp-trapezoid"]'); await pg.waitForTimeout(200);
    if (await pg.evaluate(() => document.querySelector('[data-cp-sol="pp-trapezoid"]').hidden)) fail("a proof's solution did not open after writing");
    await go("#/learn/geometry-2/g2.3/3");
    const kept = await pg.evaluate(() => document.querySelector('[data-cp-proof="pp-trapezoid"]').value);
    if (kept !== "The base angles are equal.") fail("a written proof was not kept across reload: " + JSON.stringify(kept));
    await go("#/learn/geometry-2/g2.2/2");
  }
  // An answer that is an expression in a variable is compared by value at sample points (LearnAnswer.sameExpression).
  if (SHELF.written.includes("algebra-2/A2.8")) {
    await go("#/learn/algebra-2/a2.8/3");
    await answer("p-smt21", "(1+3x)/(1+4x)");
    if (!/lc-right/.test((await state("p-smt21")).cls)) fail("an equivalent expression answer in x is not accepted");
    await answer("p-smt21", "(3x+1)/(4x)");
    if (/lc-right/.test((await state("p-smt21")).cls)) fail("a wrong expression answer in x is accepted");
    await go("#/learn/geometry-2/g2.2/2");
  }
  // A cross-reference names its target and opens its page.
  // A statement is cited by its name, with its number as the link's title.
  const ref = await pg.evaluate(() => [...document.querySelectorAll(".cp-ref[title]")].map(a => [a.textContent, a.title]));
  if (!ref.some(([t, n]) => t === "intersecting chords theorem" && /^Theorem 2\.\d+$/.test(n))) fail("no named theorem reference on G2.2.2: " + JSON.stringify(ref));
  await go("#/learn/geometry-2/g2.2");
  const read = await pg.evaluate(() => document.querySelectorAll(".lb-chapter-page .cp-read").length);
  if (read < 1) fail("the chapter's contents shows no read marks");
  // The volume review set: a Review Problem is answered like any problem and stored under the book's back
  // matter; only its hardest problems have hints, and a page's links all have text.
  if (MATTER.some(m => m.chId === "geometry-2 matter") && window.MATH_CURRICULUM_REVIEW && window.MATH_CURRICULUM_REVIEW["geometry-2"]) {
    const R = window.MATH_CURRICULUM_REVIEW["geometry-2"];
    await go("#/learn/geometry-2/back/review");
    const head = await pg.evaluate(() => ({ title: document.querySelector(".learn-h").textContent, labels: [...document.querySelectorAll(".cp-root .lp-prob-n, .cp-root .cp-k")].map(e => e.textContent.trim()),
      hints: document.querySelectorAll(".cp-root .cp-hint").length }));
    if (head.title !== R.title) fail("the review page's title is " + head.title);
    if (head.labels[0] !== "Review Problem 1" || head.labels.length !== R.order.length) fail("the review set's labels: " + JSON.stringify(head.labels.slice(0, 3)) + " of " + head.labels.length);
    const nh = Object.values(R.items).reduce((n, it) => n + (it.hints ? it.hints.length : 0), 0);
    if (head.hints !== nh) fail(`the review set shows ${head.hints} hint lines, not ${nh}`);
    await answer("rv-ships", "4"); s = await state("rv-ships");
    if (!/lc-wrong/.test(s.cls)) fail("a wrong Review Problem answer is accepted");
    await answer("rv-ships", "4sqrt(5)"); s = await state("rv-ships");
    if (!/lc-right/.test(s.cls) || s.solHidden) fail("a right Review Problem answer is not accepted: " + JSON.stringify(s));
    await go("#/learn/geometry-2/back/review"); s = await state("rv-ships");
    if (!/lc-right/.test(s.cls)) fail("a Review Problem's answer did not persist across reload");
    // The contents page lists the front and back matter and links to the review set.
    await go("#/learn/geometry-2");
    const toc = await pg.evaluate(() => [...document.querySelectorAll(".cp-root a[href]")].map(a => a.getAttribute("href")));
    for (const h of ["#/learn/geometry-2/front/preface", "#/learn/geometry-2/back/review", "#/learn/geometry-2/back/index"]) if (!toc.includes(h)) fail("the contents page does not link to " + h);
    // The book search box is in the header bars on the contents page, as on every other page, and
    // nowhere under the title (owner, 2026-12-12).
    const boxes = await pg.evaluate(() => ({ bars: document.querySelectorAll(".cp-bars .cp-search").length, hero: document.querySelectorAll(".bk-hero .cp-search").length }));
    if (boxes.bars !== 1 || boxes.hero) fail("the contents page's search box is not in the header bars: " + JSON.stringify(boxes));
    // A2.22 is shelved (owner, 2026-12-12): Algebra II's contents shows no sign of it.
    await go("#/learn/algebra-2");
    const a2 = await pg.evaluate(() => document.querySelector(".cp-root").textContent);
    if (/A2\.22|Limits, Continuity/.test(a2) || !/21 chapters/.test(a2)) fail("Algebra II's contents still shows A2.22, or its count is not 21 chapters");
    await go("#/learn/geometry-2/g2.2/2");
  }
  console.log("interactions, persistence and isolation checked");

  // ---------- 3. export and import ----------
  await pg.goto(BASE + "/#/settings"); await pg.waitForSelector(".progress-export", { timeout: 20000 });
  const [dl] = await Promise.all([pg.waitForEvent("download"), pg.click(".progress-export")]);
  const file = await dl.path(); const exported = JSON.parse(fs.readFileSync(file, "utf8"));
  const ex2 = exported.data && exported.data["mq-learn2"];
  const exObj = typeof ex2 === "string" ? JSON.parse(ex2) : ex2;
  if (!exObj || !exObj.checks || !exObj.checks["geometry-2/G2.2#c-basic"]) fail("Export does not carry mq-learn2");
  await pg.evaluate(() => localStorage.removeItem("mq-learn2"));
  await pg.setInputFiles(".progress-file", file);
  // The app asks first, in its own dialog; confirm, then the page reloads.
  await pg.waitForTimeout(500);
  const ok = pg.locator('[role="dialog"] button, dialog button, .modal button').filter({ hasText: /^Import$/ });
  await Promise.all([pg.waitForEvent("load", { timeout: 15000 }).catch(() => {}), ok.last().click()]);
  await pg.waitForTimeout(1500);
  const back = await pg.evaluate(() => localStorage.getItem("mq-learn2"));
  if (!back || !JSON.parse(back).checks["geometry-2/G2.2#c-basic"]) fail("Import did not restore mq-learn2");
  await go("#/learn/geometry-2/g2.2/2"); s = await state("c-basic");
  if (s.value !== "8") fail("the imported progress does not show on the page");
  if (await pg.locator("#cp-c-basic .cp-own-note").innerText().catch(() => "") !== "my note") fail("the imported note does not show on the page");
  console.log("export and import checked");

  // ---------- 4. the rest of the app ----------
  // The textbooks are reached from Home, a card, a topic and the search; nothing leads to the old
  // books' lessons, and their addresses open the matching new book.
  for (const h of ["#/learn", "#/practice", "#/", "#/f/power-of-a-point", "#/browse/topics/geo.circ.power.pop"]) {
    await pg.goto(BASE + "/" + h); await pg.waitForTimeout(2500);
    const r = await pg.evaluate(() => ({ old: document.querySelectorAll('a[href^="#/learn/amc-"], a[href^="#/learn/aime-"], a[href^="#/learn/olympiad-"]').length,
      books: document.querySelectorAll('a[href^="#/learn/"]').length, katex: document.querySelectorAll(".katex-error").length, len: document.querySelector("#content, main")?.textContent.length || 0 }));
    if (r.old) fail(`${h}: links to an old textbook address`);
    if (!r.books && h !== "#/practice") fail(`${h}: does not link to a textbook`);
    if (r.katex) fail(`${h}: KaTeX errors`);
    if (r.len < 200) fail(`${h}: the page looks empty`);
  }
  for (const [from, to] of [["#/learn/amc-geometry/s5/5", "#/learn/geometry-1"],
    ["#/learn/aime-counting", "#/learn/combinatorics-2"], ["#/learn/olympiad-algebra", "#/learn/algebra-3"]]) {
    await pg.goto(BASE + "/" + from); await pg.waitForFunction(h => location.hash === h, to, { timeout: 8000 }).catch(async () => fail(`${from} opens ${await pg.evaluate(() => location.hash)}, not ${to}`));
  }
  await pg.goto(BASE + "/#/"); await pg.waitForTimeout(500); await pg.fill("#search-input", "power of a point");
  await pg.waitForFunction(() => document.querySelector('.card-result .badge-lesson'), null, { timeout: 8000 }).catch(() => fail("the search does not find the section on power of a point"));
  if (errs.length) fail("page errors during interaction and app checks: " + JSON.stringify(errs.slice(0, 3)));
  console.log("links, old addresses and search checked");
  await browser.close();
  console.log(fails.length ? `${fails.length} failure(s)` : "ALL TEXTBOOK CHECKS PASSED");
  process.exit(fails.length ? 1 : 0);
})();
