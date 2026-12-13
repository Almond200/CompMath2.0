// Display math too wide for a phone, found without a browser (the browser check is check-preview.cjs).
//   node tools/curriculum/check-display-width.cjs [--limit 22.5] [--list 18] [files...]
// Every $$...$$ in the new books' chapter, matter and review files is laid out by KaTeX's own box tree, and its
// width is added up from KaTeX's font metrics in em at display size: glyphs, the spaces between atoms, \quad
// and array column gaps, scaled by sub- and superscript sizes; stacked things (fractions, scripts, the rows of
// an aligned or array) count their widest part. Merged runs of text, whose width KaTeX does not record, count
// 0.47 em a letter. The limit was set against check-preview.cjs at 375 px (2026-12-13): the widest displays
// that passed there measure 22.4 here, and the narrowest that failed (N2.6's Euler's criterion cases and the
// N=p^2-6p+5 line of its last Challenge Problem) measure 23.2 and 25.2. Split a display that fails with
// aligned or gathered. --list prints every display wider than the given width, to see what is close.
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const katex = require(path.join(ROOT, "vendor/katex/katex.min.js"));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? +process.argv[i + 1] : d; };
const LIMIT = arg("limit", 22.5), LIST = arg("list", Infinity);
const SIZES = [0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.2, 1.44, 1.728, 2.074, 2.488];   // KaTeX's size1..size11
const em = s => { const m = /^(-?[\d.]+)em$/.exec(s || ""); return m ? +m[1] : 0; };
function width(n, scale) {
  if (!n) return 0;
  const st = n.style || {}, margins = (em(st.marginRight) + em(st.marginLeft)) * scale;
  if (typeof n.text === "string" && !n.children) {   // a glyph, or a merged run of text
    const len = [...n.text].length;
    return (len > 1 ? Math.max(n.width || 0, 0.47 * len) : (n.width || 0) + (n.italic || 0)) * scale + margins;
  }
  const cls = n.classes || [];
  if (cls.includes("katex-mathml")) return 0;
  let s = scale;
  const rs = cls.find(c => /^reset-size\d+$/.test(c)), sz = cls.find(c => /^size\d+$/.test(c));
  if (rs && sz) s = scale * SIZES[+sz.slice(4) - 1] / SIZES[+rs.slice(10) - 1];
  const kids = n.children || [];
  let w = cls.includes("vlist") ? Math.max(0, ...kids.map(k => width(k, s))) : kids.reduce((a, k) => a + width(k, s), 0);
  if (!kids.length || cls.includes("mspace") || cls.includes("arraycolsep")) w += em(st.width) * scale;
  return w + margins;
}
const walk = d => fs.readdirSync(d).flatMap(x => { const p = path.join(d, x); return fs.statSync(p).isDirectory() ? walk(p) : [p]; });
const files = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !(all[i - 1] || "").startsWith("--"));
const FILES = files.length ? files : walk(path.join(ROOT, "js/data/curriculum")).filter(f => f.endsWith(".js") && !f.endsWith("-figures.js"));
let n = 0; const wide = [], listed = [];
for (const f of FILES) {
  const src = fs.readFileSync(f, "utf8");
  for (const m of src.matchAll(/\$\$([\s\S]*?)\$\$/g)) {
    n++;
    let w;
    try { w = width(katex.__renderToDomTree(m[1], { displayMode: true, throwOnError: true, strict: false }), 1); }
    catch (e) { continue; }   // KaTeX errors are check-chapters.cjs's to report
    const at = `${path.relative(ROOT, f)}:${src.slice(0, m.index).split("\n").length}`;
    const row = `${w.toFixed(1)} em  ${at}  ${m[1].slice(0, 90).replace(/\s+/g, " ")}`;
    if (w > LIMIT) wide.push(row); else if (w > LIST) listed.push(row);
  }
}
for (const r of listed) console.log("near", r);
for (const r of wide) console.log("WIDE", r);
console.log(`${n} displays measured; ${wide.length} wider than ${LIMIT} em (too wide for a 375 px phone)`);
process.exit(wide.length ? 1 : 0);
