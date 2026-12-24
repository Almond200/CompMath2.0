// Find a problem by the words of its statement (owner, 2026-12-24). A subtle part of the main search: it
// answers only a query long enough to describe a problem, and js/app.js shows a few results.
// Two signals are added up for each problem:
//   words    how much of the query its statement holds, rare words and numbers counting for more; a word
//            the statement lacks counts in part when a word close to it in meaning or spelling is there;
//   meaning  the statement and the query as vectors, from the word table the card search uses.
// js/data/problems/problem-text-index.js (tools/build-problem-text-index.cjs) holds, for each word, the
// problems whose statement has it, and the length of each statement's vector. The vectors themselves follow
// from those lists, so the index needs none of its own. It loads with the first query that is long enough.
(function (root) {
  "use strict";
  const STOP = new Set(("the a an of and to in on for with is are was were be been do does did how what about from by at as or if it its this that these those "
    + "he she his her him they them their there then than which who whose when where while so such has have had can could will would may might must not no "
    + "i you your my me we our us let find compute determine given suppose value answer possible problem express written form also each every any all both "
    + "into out up some one only just same other another please following").split(" "));
  const NUMBER = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, twenty: 20, hundred: 100, thousand: 1000 };
  // LaTeX as the words a reader would type. A name such as \triangle is a word; layout commands say nothing.
  const DROP = /\\(?:left|right|[dt]?frac|dfrac|binom|text(?:bf|it|rm|tt)?|math\w*|operatorname|over(?:line|rightarrow)|under\w*|quad|qquad|cdots?|ldots|dots|begin|end|hline|displaystyle|limits|big+[lrgm]?|[Bb]ig+[lr]?|[lr]vert|phantom|hspace|vspace|times|cdot|le|ge|leq|geq|lt|gt|ne|neq|in|to|circ|pm|mid|bold\w*)(?![a-z])/g;
  const plain = text => String(text)
    .replace(/@@[^@]*@@/g, " ")
    .replace(/\n\(A\) [\s\S]*$/, " ")                       // the answer choices
    .replace(/\\(?:begin|end)\{[^}]*\}(?:\{[^}]*\})?/g, " ")
    .replace(DROP, " ").replace(/\\([a-zA-Z]+)/g, " $1 ").replace(/(\d)(?:\{,\}|,|\\,)(?=\d{3}(?!\d))/g, "$1");
  // `words` is the card search's own word splitter (wordsOf in js/app.js), so its word table fits.
  function tokens(text, words) {
    const out = [];
    for (const part of plain(text).split(/(\d+(?:\.\d+)?)/)) {
      if (/^\d/.test(part)) { out.push("#" + part); continue; }
      for (const raw of part.split(/[^A-Za-z\u00C0-\u024F'\u2019-]+/)) {
        const low = raw.toLowerCase();
        if (!raw || STOP.has(low)) continue;
        if (Object.hasOwn(NUMBER, low)) { out.push("#" + NUMBER[low]); continue; }
        for (const w of words(raw)) if (!STOP.has(w)) out.push(w);
      }
    }
    return out;
  }

  let D = null;
  function bytes(b64) {
    const raw = atob(b64), out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  // The lists are gaps between problem numbers, 7 bits a byte, one word after another.
  function load(index) {
    if (D && D.index === index) return D;
    const raw = bytes(index.lists), n = index.slugs.length, vocab = new Map(), lists = [];
    let at = 0;
    index.words.split(" ").forEach((w, i) => {
      const list = new Uint16Array(index.counts[i]);
      for (let k = 0, id = -1; k < list.length; k++) {
        let gap = 0, shift = 0, b;
        do { b = raw[at++]; gap |= (b & 127) << shift; shift += 7; } while (b & 128);
        list[k] = id += gap + 1;
      }
      vocab.set(w, i); lists.push(list);
    });
    const words = [...vocab.keys()], byLetter = new Map();
    words.forEach((w, i) => { if (w.length > 3) { if (!byLetter.has(w[0])) byLetter.set(w[0], []); byLetter.get(w[0]).push(i); } });
    return D = { index, n, words, vocab, lists, byLetter, slugs: index.slugs, idf: lists.map(l => Math.log(1 + n / l.length)), top: Math.log(1 + n / 2), near: new Map(), table: null };
  }
  // The word table (MathSemantic.table()), one row for each word of the index that it knows.
  function meaning(raw) {
    if (!raw) return null;
    if (D.table && D.table.raw === raw) return D.table;
    const { dims, data, row, scale, weight, pc } = raw, rows = Int32Array.from(D.words, w => { const r = row(w); return r === undefined ? -1 : r; });
    const length = r => { let n = 0; for (let k = 0; k < dims; k++) n += data[r * dims + k] ** 2; return Math.sqrt(n) || 1; };
    const lengths = Float32Array.from(rows, r => r < 0 ? 1 : length(r)), weights = Float32Array.from(D.words, (w, i) => rows[i] < 0 ? 0 : weight(w) * scale(rows[i]));
    const dot = (i, v) => { let s = 0; const at = rows[i] * dims; for (let k = 0; k < dims; k++) s += data[at + k] * v[k]; return s; };
    const unit = v => { let n = 0; for (const x of v) n += x * x; n = Math.sqrt(n); return n ? v.map(x => x / n) : null; };
    const flat = v => { let a = 0; for (let k = 0; k < dims; k++) a += v[k] * pc[k]; for (let k = 0; k < dims; k++) v[k] -= a * pc[k]; return v; };
    // The length of each statement's vector, the shared direction taken out as it is for a query. The build
    // works these out (measure), as a byte each: a phone would take a second over it.
    const measure = () => {
      const sums = new Float32Array(D.n * dims);
      D.lists.forEach((list, i) => { if (rows[i] >= 0) for (const p of list) { const at = rows[i] * dims, to = p * dims, w = weights[i]; for (let k = 0; k < dims; k++) sums[to + k] += w * data[at + k]; } });
      return Array.from({ length: D.n }, (_, p) => Math.hypot(...flat(sums.subarray(p * dims, (p + 1) * dims))));
    };
    const norms = D.index.norms ? Float32Array.from(bytes(D.index.norms), b => b * D.index.normScale) : null;
    D.near.clear();
    return D.table = { raw, norms, measure,
      word: w => { const r = row(w); return r === undefined ? null : unit(Float32Array.from(data.subarray(r * dims, (r + 1) * dims))); },
      alike: (i, v) => rows[i] < 0 ? 0 : dot(i, v) / lengths[i],
      adds: (i, v) => rows[i] < 0 ? 0 : weights[i] * dot(i, v),
      encode: list => { const v = new Float32Array(dims); let n = 0; for (const w of list) { const r = row(w); if (r === undefined) continue; n++; const m = weight(w) * scale(r); for (let k = 0; k < dims; k++) v[k] += m * data[r * dims + k]; } return n ? unit(flat(v)) : null; } };
  }
  function edit1(a, b) {                                      // one slip: a letter wrong, missing, extra or swapped
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    const x = a.length - i - j, y = b.length - i - j;
    return x <= 1 && y <= 1 || x === 2 && y === 2 && a[i] === b[i + 1] && a[i + 1] === b[i];
  }
  // The words of the statements that can stand for one word of the query: [word number, worth].
  function near(w, last, table) {
    const key = w + (last ? "*" : "") + (table ? "+" : "");
    if (D.near.has(key)) return D.near.get(key);
    const own = D.vocab.get(w), out = [];
    if (own !== undefined) out.push([own, 1]);
    if (w[0] !== "#") {
      if (own === undefined) {
        const bucket = w.length > 2 ? D.byLetter.get(w[0]) || [] : [];
        if (last && w.length > 2) bucket.forEach(i => { if (D.words[i].startsWith(w)) out.push([i, 0.95]); });   // still being typed
        if (!out.length && w.length > 3) bucket.forEach(i => { if (edit1(w, D.words[i])) out.push([i, 0.85]); });
      }
      if (table) {
        const v = table.word(w), close = [];
        if (v) D.words.forEach((x, i) => { if (i !== own && x[0] !== "#" && x.length > 2) { const s = table.alike(i, v); if (s > 0.55) close.push([i, s]); } });
        close.sort((a, b) => b[1] - a[1]).slice(0, 12).forEach(([i, s]) => out.push([i, 0.75 * s]));
      }
    }
    if (D.near.size > 400) D.near.clear();
    D.near.set(key, out);
    return out;
  }

  // -> [{ slug, score, part, sim }], best first. `part` is the share of the query the statement holds, and `told` how much
  // that says: two common words say little, and four rare ones settle it.
  function rank(query, words, raw) {
    if (!D) return [];
    const table = meaning(raw);
    const list = tokens(query, words), qs = [...new Set(list)];
    if (!qs.length) return [];
    const got = new Float32Array(D.n), best = new Float32Array(D.n);
    const weigh = w => { const i = D.vocab.get(w); return (i === undefined ? D.top * 0.7 : D.idf[i]) * (w[0] === "#" ? 0.8 : 1); };
    let total = 0;
    for (const w of qs) {
      const weight = weigh(w); total += weight;
      best.fill(0);
      for (const [i, s] of near(w, w === list[list.length - 1], table)) for (const p of D.lists[i]) if (s > best[p]) best[p] = s;
      for (let p = 0; p < D.n; p++) if (best[p]) got[p] += weight * best[p];
    }
    let sim = null;
    const v = table && table.norms && table.encode(qs.filter(w => w[0] !== "#"));
    if (v) {
      sim = new Float32Array(D.n);
      D.words.forEach((x, i) => { const s = table.adds(i, v); if (s) for (const p of D.lists[i]) sim[p] += s; });
      for (let p = 0; p < D.n; p++) sim[p] = table.norms[p] ? sim[p] / table.norms[p] : 0;
    }
    const out = [];
    for (let p = 0; p < D.n; p++) {
      const part = got[p] / total, s = sim ? sim[p] : 0;
      if (part > 0.25) out.push({ slug: D.slugs[p], part, sim: s, told: got[p], score: part + 0.45 * s });
    }
    return out.sort((a, b) => b.score - a.score || (a.slug < b.slug ? -1 : 1)).slice(0, 40);
  }
  const api = { tokens, load, rank, lengths: raw => meaning(raw).measure() };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ProblemText = api;
})(typeof window === "undefined" ? globalThis : window);
