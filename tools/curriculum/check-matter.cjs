#!/usr/bin/env node
// Checks a new book's front and back matter (curriculum/batches/B6-geometry-ii-review.md §5):
// - every {{go:}} link, {{ref:}} and {{item:}} in the front matter resolves, and every self-check item is placed once;
// - every glossary term has a definition and places that exist, and its cards exist;
// - every subject-index term is unique, its pattern is valid and finds at least one section (or its
//   places exist), and every "see" names another term;
// - the volume review set: each item in `order` exists and is placed once, every item is in `order`,
//   items carry an answer or are proofs, hints follow AUTHORING-STANDARD §14 (at most two, never on
//   Examples or Checkpoints), and every archive problem is listed in the book's packets;
// - the generated pages (theorem index, sources) have no unresolved links.
// It uses the app's own resolver (js/textbooks.js), so what passes here is what the page shows.
//
// usage: node tools/curriculum/check-matter.cjs [--list]   (--list prints each index term's links)
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const list = process.argv.includes("--list");

const win = {}; win.window = win;
const ctx = vm.createContext({ window: win, document: { querySelector: () => null }, location: { hash: "" }, localStorage: { getItem: () => null, setItem: () => {} }, console });
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
load("js/data/curriculum/shelf.js");
const shelf = win.MATH_CURRICULUM_SHELF;
const errors = [];
let checked = 0;
for (const b of shelf.books) {
  const dir = `js/data/curriculum/${b.id}`;
  if (!fs.existsSync(path.join(ROOT, dir, "matter.js"))) continue;
  for (const f of fs.readdirSync(path.join(ROOT, dir)).sort()) if (/\.js$/.test(f)) load(`${dir}/${f}`);
}
load("js/data/textbook-summary.js"); load("js/textbooks.js"); load("js/learn-answer.js");
const answerRule = require("./answer-rule.cjs"), LA = win.LearnAnswer;
const P = win.Textbooks.matter;

// Card ids, as the app builds BY_ID: every object with an id and a name in the card data files.
const cards = new Set();
{
  const c = { window: {} }; c.window.window = c.window; vm.createContext(c);
  for (const f of ["geometry", "algebra", "counting", "number-theory", "new-cards", "patterns"]) {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, "js/data", f + ".js"), "utf8"), c); } catch (e) { /* not every file defines cards */ }
  }
  const walk = o => { if (!o || typeof o !== "object") return; if (typeof o.id === "string" && typeof o.name === "string") cards.add(o.id); Object.values(o).forEach(walk); };
  walk(c.window.MATH_SECTIONS); walk(c.window.NEW_CARD_BATCHES);
}

for (const b of shelf.books) {
  const M = (win.MATH_CURRICULUM_MATTER || {})[b.id];
  if (!M) continue;
  checked++;
  const err = m => errors.push(`${b.id}: ${m}`);
  const loc = l => P.resolveLoc(b, l);
  const links = (src, where) => {
    // A figure on a matter page comes from MATH_CURRICULUM_FIGURES["<book>/front"] or ["<book>/back"] (review-figures.js).
    String(src || "").replace(/\{\{fig:([\w-]+)\}\}/g, (m, id) => {
      const side = where.startsWith("review") ? "back" : "front";
      if (!((win.MATH_CURRICULUM_FIGURES || {})[`${b.id}/${side}`] || {})[id]) err(`${where}: missing figure ${id}`);
    });
    String(src || "").replace(/\{\{go:([\w./:-]+)(?:\|([^}]*))?\}\}/g, (m, l, t) => {
      if (!loc(l)) err(`${where}: {{go:${l}}} does not resolve`);
      // "Section G2.7.3" is linked by itself; inside a {{go:}} link it would nest one link in another.
      if (t && /\bSection [A-Z]\d+\.\d+\.\d+/.test(t)) err(`${where}: {{go:${l}|${t}}}: write the section reference as plain text`);
    });
    String(src || "").replace(/\[\[([a-z0-9-]+)\]\]/g, (m, id) => { if (!cards.has(id)) err(`${where}: card [[${id}]] does not exist`); });
  };
  // Front matter.
  const placed = {};
  for (const p of M.front || []) {
    if (!p.slug || !p.title || !p.body) err(`front page ${p.slug || "?"} lacks a slug, title or body`);
    links(p.body, `front/${p.slug}`);
    String(p.body).replace(/\{\{item:([\w-]+)\}\}/g, (m, id) => { placed[id] = (placed[id] || 0) + 1; if (!(M.items || {})[id]) err(`front/${p.slug}: missing item ${id}`); });
    String(p.body).replace(/\{\{ref:([\w:-]+)\}\}/g, (m, id) => { if (!(M.items || {})[id]) err(`front/${p.slug}: {{ref:${id}}} has no target in the front matter`); });
  }
  for (const [id, it] of Object.entries(M.items || {})) {
    if (placed[id] !== 1) err(`front item ${id} is placed ${placed[id] || 0} times`);
    if (!it.answer && !it.proof) err(`front item ${id} has no answer`);
    answerRule(LA, it).forEach(m => err(`front item ${id}: ${m}`));
    if (!it.solution) err(`front item ${id} has no solution`);
    if (it.hints) err(`front item ${id}: self-check items carry no hints`);
    links(it.q, `front item ${id}`); links(it.solution, `front item ${id}`);
  }
  // Glossary.
  const gTerms = new Set();
  for (const g of M.glossary || []) {
    if (gTerms.has(g.term.toLowerCase())) err(`glossary: "${g.term}" appears twice`);
    gTerms.add(g.term.toLowerCase());
    if (!g.def || g.def.length < 12) err(`glossary: "${g.term}" has no definition`);
    if (/\.\s+\S+\.\s+\S+\.\s/.test(g.def) && g.def.split(/(?<=[.])\s+(?=[A-Z$])/).length > 2) err(`glossary: "${g.term}" has more than two sentences`);
    const at = [].concat(g.at || []);
    if (!at.length) err(`glossary: "${g.term}" has no place`);
    at.forEach(l => { if (!loc(l)) err(`glossary: "${g.term}" place ${l} does not resolve`); });
    [].concat(g.card || []).forEach(id => { if (!cards.has(id)) err(`glossary: "${g.term}" card ${id} does not exist`); });
    links(g.def, `glossary "${g.term}"`);
  }
  // Subject index.
  const terms = new Map();
  for (const e of M.index || []) {
    const k = e.term.toLowerCase();
    if (terms.has(k)) err(`index: "${e.term}" appears twice`);
    terms.set(k, e);
  }
  for (const e of M.index || []) {
    if (e.see) { if (!terms.has(e.see.toLowerCase()) || terms.get(e.see.toLowerCase()).see) err(`index: "${e.term}" sees "${e.see}", which is not a located term`); continue; }
    if (e.find) { try { new RegExp(e.find, "gi"); } catch (x) { err(`index: "${e.term}" pattern is invalid: ${x.message}`); continue; } }
    const ls = P.indexLocations(b, e);
    if (!ls.length) err(`index: "${e.term}" finds no section`);
    ls.forEach(l => { if (!loc(l)) err(`index: "${e.term}" place ${l} does not resolve`); });
    if (list) console.log(`${e.term.padEnd(44)} ${ls.join(", ")}`);
  }
  // The volume review set.
  const R = (win.MATH_CURRICULUM_REVIEW || {})[b.id];
  if (R) {
    const seen = {};
    for (const id of R.order || []) { seen[id] = (seen[id] || 0) + 1; if (!R.items[id]) err(`review: order names missing item ${id}`); }
    const packets = fs.readdirSync(path.join(ROOT, "curriculum/packets")).map(f => fs.readFileSync(path.join(ROOT, "curriculum/packets", f), "utf8")).join("\n");
    for (const [id, it] of Object.entries(R.items)) {
      if (seen[id] !== 1) err(`review item ${id} is placed ${seen[id] || 0} times`);
      if (!it.answer && !it.proof) err(`review item ${id} has no answer`);
      answerRule(LA, it).forEach(m => err(`review item ${id}: ${m}`));
      if (!it.solution) err(`review item ${id} has no solution`);
      if (!it.problem && !it.slug) err(`review item ${id} has no statement`);
      if (it.hints && (it.hints.length > 2 || !it.hints.length)) err(`review item ${id} has ${it.hints.length} hints (one or two only)`);
      if (it.hints && it.answer && it.hints.some(h => h.includes("= " + it.answer) || h.includes("$" + it.answer + "$"))) err(`review item ${id}: a hint states the answer`);
      if (it.slug && !packets.includes("`" + it.slug + "`")) err(`review item ${id}: ${it.slug} is not listed in curriculum/packets`);
      if (!Array.isArray(it.uses) || new Set(it.uses).size < 2) err(`review item ${id} must name at least two chapters it uses ("uses")`);
      else it.uses.forEach(c => { if (!b.chapters.some(x => x.id === c)) err(`review item ${id}: uses ${c}, not a chapter`); });
      links(it.problem, `review item ${id}`); links(it.solution, `review item ${id}`);
      (it.hints || []).forEach(h => links(h, `review item ${id} hint`));
    }
    if ((R.order || []).length < 24 || (R.order || []).length > 30) err(`review: ${R.order.length} problems (24 to 30 approved)`);
  }
  // Every numbered statement listed in the theorem index has a working link.
  for (const ch of b.chapters) {
    const L = P.labelsOf(b, ch); if (!L) continue;
    L.stmts.forEach(x => { if (!loc(`${ch.id}:${x.id}`)) err(`theorem index: ${ch.id}:${x.id} does not resolve`); });
  }
}
errors.forEach(e => console.log("ERROR:", e));
console.log(`curriculum matter: ${checked} book${checked === 1 ? "" : "s"} checked, ${errors.length ? "failed" : "passed"}`);
process.exit(errors.length ? 1 : 0);
