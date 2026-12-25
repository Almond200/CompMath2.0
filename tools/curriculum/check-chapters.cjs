// Static checks for every written chapter of the new curriculum (AUTHORING-STANDARD §7–§11).
//   node tools/curriculum/check-chapters.cjs
// For each chapter in js/data/curriculum/shelf.js `written`:
// - its sections are exactly the specification's, and every item is used exactly once (in the text or a
//   problem set), with no reference to a missing item;
// - item kinds and fields are valid: a checkpoint or practice problem has an answer (or is a proof with a
//   solution), choices have a letter answer, an example has a problem or a contest slug and a solution;
// - every contest slug exists in the problem database and is placed in the chapter's packet;
// - every {{ref:..}} and {{fig:..}} resolves, every figure the data file defines is used, and every placed figure is cited;
// - every answered item is recomputed by the chapter's verification script (tools/curriculum/verify);
// - the text avoids retired labels and positional references ("the example above");
// - the markup is what js/textbooks.js renders (markupErrors below), so nothing shows literally;
// - no file of the curriculum holds a control character (a backslash lost in an edit).
// It prints each chapter's counts. Exit code 1 on any error.
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
global.window = global;
require(path.join(ROOT, "js/data/curriculum/shelf.js"));
require(path.join(ROOT, "js/data/problems/problem-db.js"));
const slugOf = p => p.ref.replace(/,?\s*Problem\s+/i, "-").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const DB = new Set(MATH_PROBLEM_DB.map(slugOf));
// Statements, to find unrecorded twins: another archive problem with an identical statement.
const walk = d => fs.readdirSync(d).flatMap(n => { const p = path.join(d, n); return fs.statSync(p).isDirectory() ? walk(p) : [p]; });
for (const p of walk(path.join(ROOT, "js/data/problems/statements"))) if (p.endsWith(".js")) try { require(p); } catch (e) {}
const norm = s => String(s || "").replace(/@@[^@]*@@/g, "").replace(/\s+/g, " ").trim();
const SAME = {}; for (const [k, v] of Object.entries(window.MATH_STATEMENTS || {})) (SAME[norm(v.s)] ||= []).push(k);
const ALIAS = JSON.parse(fs.readFileSync(path.join(ROOT, "js/data/problems/problem-aliases.json"), "utf8"));
const LA = require(path.join(ROOT, "js/learn-answer.js"));
const errors = [];
const KINDS = new Set(["checkpoint", "example", "practice"]);
const BANNED = [[/Guided Practice|Try it|Finish this one|Worked example/, "a retired label"],
  [/\b(example|problem|checkpoint|figure|theorem|definition)s? (above|below)\b/i, "a positional reference (cite with {{ref:id}})"],
  [/\*\*|(^|[^\w$*])\*[^*\s][^*]*\*(?!\*)/, "asterisk emphasis (use __bold__)"],
  [/\b(figures?|examples?|checkpoints?|theorems?|corollary|lemma|definition|problems?) \{\{ref:/i, "a label before {{ref:id}}, which renders its own (\"Figure Figure 2.1\")"]];
const fileOf = (book, id) => { const [a, b] = id.split("."); return path.join(ROOT, "js/data/curriculum", book, `${a.toLowerCase()}.${b.padStart(2, "0")}`); };
const summary = [];
const OPTIONAL = new Set(MATH_CURRICULUM_SHELF.books.flatMap(b => b.chapters.flatMap(c => c.sections)).filter(s => /\(Optional\)$/.test(s.title)).map(s => s.id));
for (const key of MATH_CURRICULUM_SHELF.written) {
  const [bookId, chId] = key.split("/");
  const book = MATH_CURRICULUM_SHELF.books.find(b => b.id === bookId), ch = book.chapters.find(c => c.id === chId);
  const base = fileOf(bookId, chId);
  require(base + ".js");
  const data = (window.MATH_CURRICULUM || {})[key];
  const err = m => errors.push(`${chId}: ${m}`);
  if (!data) { err("no data"); continue; }
  const figs = fs.existsSync(base + "-figures.js") ? (require(base + "-figures.js"), (window.MATH_CURRICULUM_FIGURES || {})[key] || {}) : {};
  // sections
  const want = ch.sections.map(s => s.id), have = Object.keys(data.sections || {});
  if (want.join() !== have.join()) err(`sections ${have.join(",")} do not match the specification ${want.join(",")}`);
  // Every section teaches first and ends with one Practice heading over its Practice Problems (owner, 2026-12-23):
  // js/textbooks.js puts "About this lesson" at that heading.
  for (const id of have) {
    const parts = String(data.sections[id].body || "").split(/^### Practice[ \t]*$/m), kinds = t => [...t.matchAll(/\{\{item:([\w-]+)\}\}/g)].map(m => ((data.items || {})[m[1]] || {}).kind);
    if (parts.length !== 2) { err(`${id}: ${parts.length - 1} "### Practice" headings, not one`); continue; }
    if (kinds(parts[0]).includes("practice")) err(`${id}: a Practice Problem stands before the Practice heading`);
    if (!kinds(parts[1]).includes("practice")) err(`${id}: no Practice Problem under the Practice heading`);
    if (/^#{2,4} /m.test(parts[1])) err(`${id}: another heading follows Practice`);
    // Essential problems (owner, 2026-12-24): a practice set of twelve or more names five to eight of its problems, in order.
    const set = [...parts[1].matchAll(/\{\{item:([\w-]+)\}\}/g)].map(m => m[1]), essential = data.sections[id].essential;
    if (set.length >= 12 && !essential) err(`${id}: ${set.length} Practice Problems and no essential ones`);
    if (essential && (essential.length < 5 || essential.length > 8 || set.filter(x => essential.includes(x)).join() !== essential.join())) err(`${id}: "essential" needs five to eight problems of its own set, in the set's order`);
  }
  // Stars (owner, 2026-12-24): "marks" names the hard and the very hard problems of the chapter, each once.
  const stars = [...((data.marks || {}).hard || []), ...((data.marks || {}).veryHard || [])];
  if (new Set(stars).size !== stars.length) err("a problem has two marks for difficulty");
  for (const id of stars) if (((data.items || {})[id] || {}).kind !== "practice") err(`marks: ${id} is not a Practice, Review or Challenge Problem of the chapter`);
  // Optional sections (owner, 2026-12-23; curriculum/OPTIONAL-LESSONS.md): the title ends in "(Optional)" and the
  // app prints the note, so the text has no opening of its own. No main section, Review Problem or Challenge
  // Problem of the chapter may cite a statement, an item or a figure of an optional section.
  const optional = new Set(ch.sections.filter(s => /\(Optional\)$/.test(s.title)).map(s => s.id)), home = {};
  for (const s of ch.sections) if (/\b(extension|optional)\b/i.test(s.title.replace(/ \(Optional\)$/, ""))) err(`${s.id}: the only mark for a section that can be skipped is "(Optional)" at the end of its title`);
  for (const id of have) {
    const body = String(data.sections[id].body || ""), usedBy = data.sections[id].usedBy;
    if (/^__(Optional|Extension|Second[- ]pass)\b/i.test(body)) err(`${id}: the app prints the note of an optional section; take out the opening`);
    if (usedBy && !(optional.has(id) && OPTIONAL.has(usedBy))) err(`${id}: usedBy joins two optional sections`);
    for (const m of body.matchAll(/^:::\w+ ([\w-]+)|\{\{(item:|fig:)([\w-]+)\}\}/gm)) home[m[1] || (m[2] === "fig:" ? "fig:" : "") + m[3]] = id;
  }
  const cites = (where, text) => { for (const m of String(text || "").matchAll(/\{\{ref:((?:fig:)?[\w-]+)/g)) if (optional.has(home[m[1]])) err(`${where} cites ${m[1]}, which is in the optional ${home[m[1]]}`); };
  for (const id of have) if (!optional.has(id)) cites(id, data.sections[id].body);
  for (const [id, it] of Object.entries(data.items || {})) if (!optional.has(home[id])) {
    cites(id, [it.q, it.problem, it.solution].join("\n"));
    if (!home[id]) for (const m of String(it.solution).matchAll(/\b[AGNC]\d\.\d+\.\d+\b/g)) if (OPTIONAL.has(m[0])) err(`${id} names the optional ${m[0]}`);
  }
  // texts and item uses
  const texts = [["opening", data.opening && data.opening.body], ...have.map(s => [s, data.sections[s].body]), ["close", data.close && data.close.body]];
  for (const [id, it] of Object.entries(data.items || {})) for (const f of ["q", "problem", "solution"]) if (it[f]) texts.push([id + "." + f, it[f]]);
  for (const [id, it] of Object.entries(data.items || {})) (it.hints || []).forEach((h, i) => texts.push([id + ".hint" + (i + 1), h]));
  for (const c of it_choices(data)) texts.push(c);
  const uses = {};
  const use = (id, where) => { (uses[id] ||= []).push(where); };
  for (const [where, t] of texts) for (const m of String(t || "").matchAll(/\{\{item:([\w-]+)\}\}/g)) use(m[1], where);
  for (const set of ["review", "challenge"]) for (const id of (data[set] || {}).items || []) use(id, set);
  const items = data.items || {};
  for (const id of Object.keys(uses)) if (!items[id]) err(`item ${id} is used (${uses[id].join(", ")}) but not defined`);
  for (const id of Object.keys(items)) { const u = uses[id] || []; if (u.length !== 1) err(`item ${id} is used ${u.length} times${u.length ? " (" + u.join(", ") + ")" : ""}`); }
  // references
  const statements = new Set(), labelsUsed = new Set();
  for (const [, t] of texts) for (const m of String(t || "").matchAll(/^:::(theorem|corollary|definition|lemma)\s+([\w-]+)/gm)) statements.add(m[2]);
  const figsUsed = new Set(), figsCited = new Set();
  for (const [where, t] of texts) {
    for (const m of String(t || "").matchAll(/\{\{ref:([\w:-]+)\}\}/g)) {
      const r = m[1]; if (r.startsWith("fig:")) figsCited.add(r.slice(4));
      if (r.startsWith("fig:") ? !figs[r.slice(4)] : !(items[r] || statements.has(r))) err(`${where}: {{ref:${r}}} does not resolve`);
    }
    for (const m of String(t || "").matchAll(/\{\{fig:([\w-]+)\}\}/g)) { if (!figs[m[1]]) err(`${where}: figure ${m[1]} is not defined`); figsUsed.add(m[1]); }
    for (const [re, what] of BANNED) if (re.test(String(t || "").replace(/\$[^$]*\$/g, ""))) err(`${where}: ${what}`);
    const seenReviews = new Set();
    const checked = String(t || "").replace(/^\{\{refresh:([A-Z]\d\.\d+\.\d+)\|([^|\n]+)\|([^|\n]+)\}\}$/gm, (block, section, question, answer, offset, source) => {
      const targetBook = MATH_CURRICULUM_SHELF.books.find(b => b.chapters.some(c => c.sections.some(s => s.id === section)));
      const targetChapter = section.slice(0, section.lastIndexOf("."));
      if (!targetBook || !MATH_CURRICULUM_SHELF.written.includes(targetBook.id + "/" + targetChapter))
        err(where + ": unwritten refresher target " + section);
      if (!have.includes(where) || section === where || seenReviews.has(section))
        err(where + ": invalid or duplicate refresher " + section);
      seenReviews.add(section);
      if ((offset && !source.slice(0, offset).endsWith("\n\n")) || !/^(?:\n\n|$)/.test(source.slice(offset + block.length)))
        err(where + ": put the refresher in its own paragraph");
      return question + "\n\n" + answer;
    });
    for (const e of markupErrors(checked, /\.(choice\d+|hint\d)$/.test(where))) err(`${where}: ${e}`);
  }
  for (const [id, it] of Object.entries(data.items || {})) for (const f of ["prompt", "title"]) if (it[f]) for (const e of markupErrors(it[f], true)) err(`${id}.${f}: ${e}`);
  for (const f of Object.keys(figs)) if (!figsUsed.has(f)) err(`figure ${f} is defined but not used`);
  // AUTHORING-STANDARD §9.7: each figure is numbered and the text cites it by number.
  for (const f of figsUsed) if (!figsCited.has(f)) err(`figure ${f} is placed but never cited with {{ref:fig:${f}}}`);
  // items
  const packetPath = path.join(ROOT, "curriculum/packets", chId + ".md");
  const packet = fs.existsSync(packetPath) ? fs.readFileSync(packetPath, "utf8") : "";
  const verifyPath = path.join(ROOT, "tools/curriculum/verify", chId.toLowerCase().replace(".", "_").replace(/_(\d)$/, "_0$1") + ".py");
  const verify = fs.existsSync(verifyPath) ? fs.readFileSync(verifyPath, "utf8") : "";
  if (!verify) err(`no verification script ${path.relative(ROOT, verifyPath)}`);
  const count = {};
  for (const [id, it] of Object.entries(items)) {
    if (!KINDS.has(it.kind)) { err(`${id}: unknown kind ${it.kind}`); continue; }
    const set = (data.review?.items || []).includes(id) ? "review" : (data.challenge?.items || []).includes(id) ? "challenge" : it.kind;
    count[set] = (count[set] || 0) + 1;
    if (!it.solution) err(`${id}: no solution`);
    if (it.kind === "example") { if (!it.problem && !it.slug) err(`${id}: an example needs a problem or a contest slug`); }
    else if (it.proof) { if (it.answer) err(`${id}: a proof problem has no answer`); count.proof = (count.proof || 0) + 1; }
    else {
      if (!it.answer) err(`${id}: no answer`);
      if (it.kind === "practice" && !it.problem && !it.slug) err(`${id}: a practice problem needs a problem or a contest slug`);
      if (it.kind === "checkpoint" && !it.q) err(`${id}: a checkpoint needs a question`);
      if (it.choices && !/^[A-Z]$/.test(it.answer) ) err(`${id}: a choice answer must be a letter`);
      if (it.choices && it.answer.charCodeAt(0) - 65 >= it.choices.length) err(`${id}: the answer letter is not among the choices`);
      // A typed answer must be one the answer box can grade: the key compared with itself by the preview's own
      // comparison (a complex number such as -1+2i cannot be, so such a question asks for a real part instead).
      if (it.answer && !it.choices && !/^[A-E]$/.test(it.answer) && !(it.variable ? LA.sameExpression(it.answer, it.answer, it.variable) : LA.same(it.answer, it.answer))) err(`${id}: the answer ${it.answer} cannot be graded by the answer box`);
      if (it.answer && !it.choices && !it.variable && !LA.entries(it.answer)) {
        // "161,529" reads as one number: a list is written with spaces. A prompt that names the places needs `ordered`.
        let one = 0, list = 0; try { one = LA.parse(it.answer).length; list = LA.parse(it.answer, false).length; } catch (e) { /* reported above */ }
        if (one !== list && !/^\d{1,3}(,\d{3})+$/.test(it.answer)) err(`${id}: the answer ${it.answer} mixes commas inside and between numbers`);
        if (one === 1 && list > 1 && /separated by|every|all /i.test(it.prompt || "")) err(`${id}: the list ${it.answer} reads as one number: put a space after each comma`);
        if (one > 1 && /Enter \$\w\$(, \$\w\$)*,? (and )?\$\w\$/.test(it.prompt || "") && !it.ordered) err(`${id}: the prompt names the places of the list, so the answer needs ordered: true`);
      }
      if (verify && !new RegExp(`(V\\[|let\\()"${id}"`).test(verify)) err(`${id}: answer ${it.answer} is not recomputed in ${path.basename(verifyPath)}`);
    }
    // Hints (AUTHORING-STANDARD §14): only on Practice, Review and Challenge Problems, one or two, never
    // giving the answer away. Whether a problem is hard enough to deserve one is the author's judgement.
    if (it.hints !== undefined) {
      if (it.kind !== "practice") err(`${id}: a ${it.kind} has no hints (§14)`);
      if (!Array.isArray(it.hints) || it.hints.length < 1 || it.hints.length > 2) err(`${id}: hints must be a list of one or two`);
      else for (const h of it.hints) {
        if (!String(h || "").trim()) err(`${id}: an empty hint`);
        const a = String(it.answer || "");
        if (a.length >= 2 && !/^[A-E]$/.test(a) && new RegExp(`(?<![\\w.])${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w]|\\.\\d)`).test(String(h).replace(/[$]/g, " "))) err(`${id}: a hint states the answer ${a}`);
      }
      count.hints = (count.hints || 0) + (Array.isArray(it.hints) ? 1 : 0);
    }
    if (it.slug) {
      if (!DB.has(it.slug)) err(`${id}: ${it.slug} is not in the problem database`);
      if (!packet.includes("`" + it.slug + "`")) err(`${id}: ${it.slug} is not placed in packets/${chId}.md`);
      // Twins (recorded aliases, or identical statements) must be named in the packet, so none is placed twice.
      const st = (window.MATH_STATEMENTS || {})[it.slug];
      const twins = new Set([...(st ? SAME[norm(st.s)] : []), ...Object.entries(ALIAS).filter(([k, v]) => v === it.slug).map(([k]) => k), ALIAS[it.slug]].filter(x => x && x !== it.slug));
      for (const t of twins) if (!packet.includes("`" + t + "`")) err(`${id}: twin ${t} of ${it.slug} is not named in packets/${chId}.md`);
    }
  }
  summary.push(`${chId}: ${Object.keys(items).length} items — ${["example", "checkpoint", "practice", "review", "challenge"].map(k => `${count[k] || 0} ${k}`).join(", ")}${count.proof ? `; ${count.proof} proofs` : ""}${count.hints ? `; ${count.hints} with hints` : ""}; ${Object.keys(figs).length} figures`);
}
// The preview renderer (js/textbooks.js, text() and inline()) recognizes a list, table, heading,
// figure, item or display only when it fills a blank-line-separated block (prose followed by "- " or
// "1. " lines is the one mix it splits), and inline text knows only __bold__, $math$, [[card]],
// {{ref:..}} and "Section X.Y.Z". Anything else would show literally, so it is an error here.
function markupErrors(src, inlineOnly) {
  const out = [], s = String(src || ""), raw = s.split("\n");
  const prose = s.replace(/\$\$[\s\S]*?\$\$|\$[^$]+\$/g, "");
  if ((s.replace(/\\\$/g, "").match(/\$/g) || []).length % 2) out.push("an odd number of $ (unbalanced math)");
  if ((prose.match(/__/g) || []).length % 2) out.push("an unbalanced __ (bold)");
  if (/`[^`]+`/.test(prose)) out.push("`code` markup, which is not rendered");
  if (/\[[^\]]+\]\([^)]+\)/.test(prose)) out.push("a [text](url) link, which is not rendered (use [[card-id]] or {{ref:id}})");
  if (/<[a-z\/!]/i.test(prose)) out.push("raw HTML or a bare < outside math");
  const m = prose.match(/\{\{(?!(?:ref|fig|item):[\w:-]+\}\})[^}]*\}\}/);
  if (m) out.push(`an unknown macro ${m[0]}`);
  // Inline \frac shrinks a fraction inside it to script size, unreadable on a phone: the outer one is \dfrac.
  for (const im of s.replace(/\$\$[\s\S]*?\$\$/g, "").matchAll(/\$([^$]+)\$/g)) {
    const t = im[1];
    // One argument of \frac: a brace group, a control word, or a single character.
    const arg = j => { while (t[j] === " ") j++;
      if (t[j] === "{") { let d = 0, e = j; for (; e < t.length; e++) { if (t[e] === "{") d++; else if (t[e] === "}" && --d === 0) break; } return e + 1; }
      if (t[j] === "\\") { let e = j + 1; while (e < t.length && /[a-zA-Z]/.test(t[e])) e++; return e === j + 1 ? j + 2 : e; }
      return j + 1; };
    for (const fm of t.matchAll(/\\frac/g)) {
      const a = fm.index + 5, b = arg(a), c = arg(b);
      if (/\\[dt]?frac/.test(t.slice(a, c))) { out.push(`inline \\frac containing a fraction: use \\dfrac for the outer one (${t.slice(0, 40)})`); break; }
    }
  }
  if (inlineOnly) {
    if (raw.length > 1) out.push("more than one line in a field rendered as a single line");
    if (/^\s*(- |\d+\. |### |\||:::)/m.test(s) || /\{\{(fig|item):/.test(s)) out.push("block markup in a field rendered as a single line");
    return out;
  }
  let block = [], fence = false;
  const check = ls => {
    if (!ls.length) return;
    const t = ls.map(l => l.trim()), what = t[0].slice(0, 40);
    if (t.length > 1 && t.some(l => l.startsWith("|")) && !t.every(l => l.startsWith("|"))) out.push(`a table shares its block with other text ("${what}"); separate it with blank lines`);
    if (t.length > 1 && t.some(l => l.startsWith("### "))) out.push(`a ### heading shares its block ("${what}"); put a blank line after it`);
    if (t.length > 1 && t.some(l => /^\{\{(fig|item):[\w-]+\}\}$/.test(l))) out.push(`a figure or item shares its block ("${what}"); give it blank lines`);
    if (t.some(l => /\{\{(fig|item):/.test(l) && !/^\{\{(fig|item):[\w-]+\}\}$/.test(l))) out.push(`a figure or item inside a sentence ("${what}"); cite it with {{ref:..}}`);
    if (ls.some(l => /^\s+(- |\d+\. )/.test(l))) out.push(`an indented list line ("${what}"); nested lists are not rendered`);
    t.forEach((l, i) => { if (i && /^(- |\d+\. )/.test(t[i - 1]) && !/^(- |\d+\. )/.test(l)) out.push(`a line follows a list item without a blank line ("${l.slice(0, 40)}"); a list item is one line`); });
  };
  for (const line of raw) {
    const t = line.trim();
    if (/^:::/.test(t)) {
      if (fence && t === ":::") { check(block); block = []; fence = false; continue; }
      if (!fence && /^:::(theorem|corollary|definition|lemma|recall)\b/.test(t)) { check(block); block = []; fence = true; continue; }
      out.push(`a stray or unknown fence "${t.slice(0, 30)}"`); continue;
    }
    if (!t) { check(block); block = []; } else block.push(line);
  }
  check(block);
  if (fence) out.push("an unclosed ::: fence");
  return out;
}
function it_choices(data) {
  const out = [];
  for (const [id, it] of Object.entries(data.items || {})) (it.choices || []).forEach((c, i) => out.push([id + ".choice" + i, c]));
  return out;
}
// Control characters: an edit through a non-raw string can turn "\angle" into a bell character
// or "\right" into a carriage return, which the reader sees as broken mathematics.
for (const dir of ["js/data/curriculum", "curriculum"]) for (const p of walk(path.join(ROOT, dir))) {
  if (!/\.(js|md|json|py)$/.test(p)) continue;
  const lines = fs.readFileSync(p, "utf8").split("\n");
  lines.forEach((l, i) => { if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]|\r(?!$)/.test(l)) errors.push(`${path.relative(ROOT, p)}:${i + 1}: a control character (a lost backslash?)`); });
}
summary.forEach(s => console.log(s));
errors.forEach(e => console.log("ERROR:", e));
console.log(errors.length ? `${errors.length} error(s)` : `curriculum chapters: ${summary.length} checked, passed`);
process.exit(errors.length ? 1 : 0);
