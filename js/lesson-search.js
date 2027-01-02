// The textbooks' lessons and chapters in the main search (owner, 2026-12-23). A lesson is found by its
// title, by what it teaches (its cards, key terms, statements and headings), and by its text. Three
// signals are added up:
//   words    the query against the title and each term; a term must hold every word, so a match is
//            about the query and not a coincidence; a misspelt word counts when no word is spelt so;
//   cards    the card search's own first answers: a lesson that teaches the best card is a good answer;
//   meaning  the lesson's text as vectors, from the word table the card search uses.
// js/data/lesson-index.js (tools/curriculum/build-lesson-index.cjs) holds the terms, words and vectors.
// It loads with the first search; until then the titles, cards and card keywords work alone.
(function (root) {
  "use strict";
  const T = () => root.Textbooks.search;
  const STOP = new Set(("the a an of and to in on for with is are was be do does did how what about from by at as or if it its this that these those can could "
    + "you your my me we i use uses using used find finding show explain teach teaches learn learning where when why which way ways want need some there "
    + "lesson lessons section sections chapter chapters textbook textbooks book books please look looking understand help into their them they get give "
    + "make up out so all any one something problem problems question questions math topic called less than").split(" "));
  const words = t => T().norm(String(t).replace(/\$[^$]*\$/g, " ")).split(" ").filter(Boolean);
  const content = t => { const all = words(t), w = all.filter(x => !STOP.has(x)); return w.length ? w : all; };

  let entries = [], vocab = new Map(), df = new Map(), dims = 0;
  // rows: { x, code, chapter, title, cards: [{ id, name, keywords }] }; index: MATH_LESSON_INDEX or null.
  function build(rows, index) {
    vocab = new Map(); df = new Map(); dims = index ? index.dims : 0;
    entries = rows.map(row => {
      const more = !row.chapter && index && index.sections[row.code] || ["", "", ""], units = [];
      const add = (text, weight, from) => { const w = content(text); if (w.length) units.push({ w: [...new Set(w)], phrase: w.join(" "), weight, from, title: !from }); };
      add(row.title, 1);
      row.cards.forEach(c => { add(c.name, 0.92, c.id); c.keywords.forEach(k => add(k, 0.72, c.id)); });
      if (more[0]) more[0].split("|").forEach(t => add(t, 0.84, "term"));
      const text = more[1] ? more[1].split(" ") : [];
      const acronyms = T().acronyms([T().norm(row.title), ...row.cards.map(c => T().norm(c.name)), ...(more[0] ? more[0].split("|").map(T().norm) : [])]);
      const seen = new Set([...units.flatMap(u => u.w), ...text]);
      seen.forEach(w => df.set(w, (df.get(w) || 0) + 1));
      return { x: row.x, code: row.code, chapter: row.chapter, optional: /\(Optional\)$/.test(row.title), cards: new Set(row.cards.map(c => c.id)), units, text: new Set(text), acronyms, vec: more[2] ? bytes(more[2]) : null };
    });
    df.forEach((n, w) => vocab.set(w, null));
  }
  function bytes(b64) {
    const raw = atob(b64), out = new Int8Array(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i) << 24 >> 24;
    return out;
  }
  // How well each word of the lessons matches one word of the query. A guess at a typo counts only
  // when nothing is spelt as typed.
  let memo = new Map(), memoFor = null;
  function matches(w) {
    if (memoFor !== entries) { memo = new Map(); memoFor = entries; }
    if (memo.has(w)) return memo.get(w);
    const all = [];
    let best = 0;
    vocab.forEach((_, v) => { const s = v === w || v === w + "s" || w === v + "s" ? 1 : w.length < 3 ? 0 : T().word(w, [v], true); if (s) { all.push([v, s]); if (s > best) best = s; } });
    const m = new Map(best >= 0.85 ? all.filter(p => p[1] >= 0.85) : all.map(p => [p[0], p[1] * 0.85 / best]));
    // A misspelt "netwons" is one letter from "newtons" and stands for "newton" as well.
    if (best < 0.85) [...m].forEach(([v, s]) => { for (const x of [v + "s", v.replace(/s$/, "")]) if (vocab.has(x) && !m.has(x)) m.set(x, s); });
    if (memo.size > 400) memo.clear();
    memo.set(w, m);
    return m;
  }
  const idf = w => Math.log(1 + entries.length / (1 + (df.get(w) || 0)));

  function lexical(q) {
    const qw = [...new Set(content(q))], out = new Map();
    if (!qw.some(w => w.length >= 2 && /[a-z]/.test(w))) return out;
    const variants = [qw];
    for (let i = 0; i + 1 < qw.length; i++) variants.push([...qw.slice(0, i), qw[i] + qw[i + 1], ...qw.slice(i + 2)]);
    variants.forEach((ws, vi) => {
      const maps = ws.map(matches);
      if (vi && maps.some(m => ![...m.values()].some(s => s >= 0.85))) return;
      const phrase = ws.join(" "), total = maps.reduce((n, m, i) => n + weightOf(ws[i], m), 0);
      entries.forEach(e => {
        let best = 0, titled = 0, why = null;
        for (const u of e.units) {
          let sum = 0; const hit = new Set();
          for (const m of maps) { let s = 0, at = null; for (const w of u.w) { const v = m.get(w) || 0; if (v > s) { s = v; at = w; } } if (!s) { sum = 0; break; } sum += s; hit.add(at); }
          if (!sum) continue;
          const cover = hit.size / u.w.length;
          // One word must be most of a term, or lead a title or be a long word in it.
          if (ws.length === 1 && (u.title ? cover < 0.5 && !hit.has(u.w[0]) && ws[0].length < 5 : cover < 0.5)) continue;
          let s = u.weight * (sum / ws.length) * (0.6 + 0.4 * cover);
          if (u.phrase === phrase) s += 0.12; else if (u.title && u.phrase.startsWith(phrase + " ")) s += 0.12; else if (ws.length > 1 && u.phrase.includes(phrase)) s += 0.06;
          if (u.title) titled = s;
          if (s > best) { best = s; why = u.from || null; }
        }
        // A title that agrees with what the lesson teaches is the surest answer.
        best += 0.15 * titled;
        if (ws.length === 1 && ws[0].length <= 5 && best < 0.8 && e.acronyms.has(ws[0]) && !vocab.has(ws[0])) best = 0.8;
        // Words spread over the title, the terms and the text: weaker, and rare words count for more.
        if (best < 0.45 && ws.length > 1 && !e.chapter) {
          let got = 0, n = 0;
          maps.forEach((m, i) => {
            let s = 0;
            for (const u of e.units) for (const w of u.w) { const v = m.get(w) || 0; if (v > s) s = v; }
            if (s < 0.6) for (const [w, v] of m) if (v * 0.6 > s && e.text.has(w)) s = v * 0.6;
            if (s) n++;
            got += s * weightOf(ws[i], m);
          });
          const part = got / total;
          // Two of its words side by side in one term ("power sums" of roots) tie them together.
          const pairs = n >= 2 && part >= 0.4 ? ws.slice(1).filter((w, i) => e.units.some(u => (" " + u.phrase + " ").includes(" " + ws[i] + " " + w + " "))).length : 0;
          if (n >= 2 && part >= 0.4) best = Math.max(best, 0.5 * part + Math.min(0.16, 0.08 * pairs));
        }
        const old = out.get(e);
        if (best && (!old || best > old.score)) out.set(e, { score: best, why });
      });
    });
    return out;
  }
  function weightOf(w, m) { let r = null; m.forEach((s, v) => { const k = idf(v); if (r === null || k < r) r = k; }); return r === null ? idf(w) * 0.6 : r; }

  // opts: { queries, cards: ids in the card search's order, sure: whether its first answer names the query,
  // vector, ask: the query asks for a lesson }. Returns [{ x, score, cardId }], best first; cardId is the card of the lesson that answers the query, if any.
  function rank(opts) {
    if (!opts.queries.some(q => words(q).some(w => !STOP.has(w)))) return [];
    const found = new Map();
    opts.queries.forEach(q => lexical(q).forEach((v, e) => { const o = found.get(e); if (!o || v.score > o.score) found.set(e, v); }));
    const order = new Map((opts.cards || []).slice(0, 5).map((id, i) => [id, i])), v = dims && opts.vector && opts.vector.length === dims ? opts.vector : null;
    const list = entries.map(e => {
      const lex = found.get(e) || { score: 0, why: null };
      let card = 0, name = null;
      if (order.size) e.cards.forEach(id => { const i = order.get(id); if (i !== undefined) { const s = [1, 0.6, 0.4, 0.3, 0.2][i] * (0.7 + 0.3 / e.cards.size); if (s > card) { card = s; name = id; } } });
      let sim = 0;
      if (v && e.vec) for (let r = 0; r * dims < e.vec.length; r++) {
        let s = 0, n = 0;
        for (let k = 0; k < dims; k++) { const y = e.vec[r * dims + k]; s += y * v[k]; n += y * y; }
        sim = Math.max(sim, n ? s / Math.sqrt(n) : 0);
      }
      // A chapter has no cards or text of its own, so a title that names the query says it all. Of two
      // lessons that answer equally well, the one in the earlier volume comes first, and a required one.
      const own = e.chapter ? (lex.score >= 1.05 ? 0.7 : lex.score >= 0.68 ? 0.38 : 0) : 0, late = 0.04 * (e.code[0] === "K" ? 3 : +e.code[1] - 1) + (e.optional ? 0.08 : 0);
      const score = lex.score - (lex.score || card || sim ? late : 0) + own + (opts.sure ? 0.35 : 0.3) * card + 0.6 * Math.max(0, sim - 0.25);
      return { x: e.x, chapter: e.chapter, code: e.code, score, lex: lex.score, card, sim, cardId: lex.why && lex.why !== "term" && lex.score >= 0.3 ? lex.why : name };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score || (a.code < b.code ? -1 : 1));
    if (!list.length || list[0].score < (opts.ask ? 0.16 : 0.42)) return [];
    const floor = list[0].score * (opts.ask ? 0.45 : 0.68), max = opts.ask ? 6 : 3, out = [];
    for (const r of list) {
      if (out.length >= max || r.score < floor) break;
      // A chapter after one of its own sections adds nothing.
      if (r.chapter && out.some(o => o.code.startsWith(r.code + "."))) continue;
      out.push(r);
    }
    return out;
  }
  root.LessonSearch = { build, rank, stop: STOP, content };
})(typeof window !== "undefined" ? window : globalThis);
