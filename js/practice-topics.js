// Tree-backed topic practice. Card names and keywords never determine membership.
(function (root) {
  'use strict';
  function label(name) {
    return name.replace(/\$/g, '').replace(/\\tfrac12\b/g, '½')
      .replace(/\\tfrac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\sqrt\s*([a-z0-9])/gi, '√$1')
      .replace(/\\sum\b/g, '∑').replace(/\\sin\b/g, 'sin')
      .replace(/\\mid\b/g, '|').replace(/\\equiv\b/g, '≡').replace(/\\pm\b/g, '±');
  }
  const mixedLabel = "Mixed subjects";
  // Math symbols become words the topic names use, so a search for ≡ or ≥ finds congruences or
  // inequalities instead of acting as an empty search (audit item 180).
  const SYMBOL_WORDS = [[/[≥≤≠<>]|\\(?:geq?|leq?|neq)\b/g, ' inequalit '], [/≡/g, ' modular '], [/[∑Σ]/g, ' sum '],
    [/[√∛]/g, ' root '], [/!/g, ' factorial '], [/[π]/g, ' pi '], [/[∠]/g, ' angle '], [/[△]/g, ' triangle ']];
  const normalize = text => SYMBOL_WORDS.reduce((t, [re, word]) => t.replace(re, word), String(text)).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  function build(tree, problems, eligible = () => true, forTopic) {
    const nodes = new Map(tree.map(([id, name, parent]) => [id,
      { id, name, label: label(name), parent, children: [], path: [], candidates: [] }]));
    for (const n of nodes.values()) if (n.parent) nodes.get(n.parent).children.push(n.id);
    for (const n of nodes.values()) {
      let p = n;
      while (p) { n.path.unshift(p.label); p = nodes.get(p.parent); }
      n.breadcrumb = n.path.join(' › ');
    }
    const identity = p => p.identity || p.slug || p.ref;
    // Mixed subjects is the first Practice choice and includes every eligible appearance.
    const mixed = { id: 'mixed', name: mixedLabel, label: mixedLabel, parent: null, children: [],
      path: [mixedLabel], breadcrumb: mixedLabel, candidates: problems.filter(eligible), mixed: true };
    if (forTopic) {
      for (const n of nodes.values()) n.candidates = forTopic(n.id).filter(eligible);
    } else {
      for (const p of mixed.candidates) {
        const seen = new Set();
        for (let id of p.tree || []) {
          while (nodes.has(id) && !seen.has(id)) {
            seen.add(id);
            const node = nodes.get(id);
            node.candidates.push(p);
            id = node.parent;
          }
        }
      }
    }
    nodes.set(mixed.id, mixed);
    const aliases = new Map();
    for (const n of nodes.values()) {
      Object.defineProperty(n, "problems", { get: () => unique(n.candidates) });
      for (const text of [n.label, n.name, n.breadcrumb]) {
        const key = normalize(text);
        if (!aliases.has(key)) aliases.set(key, new Set());
        aliases.get(key).add(n.id);
      }
    }
    aliases.set('mixed', new Set(['mixed']));
    const resolve = text => {
      const ids = aliases.get(normalize(text));
      return ids?.size === 1 ? nodes.get([...ids][0]) : null;
    };
    const roots = [mixed, ...[...nodes.values()].filter(n => !n.parent && !n.mixed)];
    function search(query, limit = 7) {
      const key = normalize(query);
      if (!key) return String(query).trim() ? [] : roots.slice(0, limit);
      const words = key.split(' ');
      return [...nodes.values()].map((n, order) => {
        const title = normalize(n.label), raw = normalize(n.name), path = normalize(n.breadcrumb + ' ' + n.name);
        const rank = title === key || raw === key ? 0 : title.startsWith(key) ? 1 :
          words.every(w => title.includes(w) || raw.includes(w)) ? 2 :
          words.every(w => path.includes(w)) ? (words.some(w => title.includes(w)) ? 3 : 4) : Infinity;
        return { n, rank, order };
      }).filter(r => Number.isFinite(r.rank)).sort((a, b) => a.rank - b.rank || a.order - b.order)
        .slice(0, limit).map(r => r.n);
    }
    // Filter contests before choosing the representative of a shared AMC 10/12 problem.
    // Otherwise switching AMC 10 off can incorrectly lose its still-selected AMC 12 twin.
    function unique(pool) {
      const chosen = new Map();
      for (const p of pool) if (!chosen.has(identity(p))) chosen.set(identity(p), p);
      return [...chosen.values()];
    }
    const select = (id, predicate = () => true) => unique((nodes.get(id)?.candidates || []).filter(predicate));
    return { nodes, roots, resolve, search, unique, select };
  }
  // Topics in the main search (owner, 2026-12-24): only on strong evidence, which is the topic's own name.
  // Every telling word of the query must be in the name, in any order and number, and together the words
  // must be the whole name, one of its parts ("Clocks" in "Clocks and the hands of a clock"), or at least
  // two words that make up two thirds of it. A single word counts as a part only when it comes first or is
  // half of the name, and not when it begins names in two subjects ("distance"). "ask" (the query says
  // "topic") accepts any words of a name. Returns ids, the closest name first.
  const SMALL = new Set('a an the of and or to in on with for by from at as its between problem problems question questions topic topics practice contest contests math about how what is are do find'.split(' '));
  const stem = w => w.length < 4 || /(ss|us|is)$/.test(w) ? w : w.endsWith('ies') ? w.slice(0, -3) + 'y'
    : /(x|ch|sh|ss)es$/.test(w) ? w.slice(0, -2) : w === 'vertices' ? 'vertex' : w.replace(/s$/, '');
  const telling = text => [...new Set(normalize(String(text).replace(/['’]s\b/g, '')).split(' ').filter(w => w && !SMALL.has(w)).map(stem))];
  // Alone, these words say too little about a topic ("Counting and summing divisors").
  const VAGUE = new Set(['counting', 'number', 'sum', 'value', 'order', 'property', 'rule', 'basic']);
  let named = null, namedFor = null;
  function find(tree, query, ask = false) {
    if (namedFor !== tree) {
      namedFor = tree;
      named = tree.map(([id, name], order) => {
        const text = label(name);
        return { id, order, depth: id.split('.').length, all: telling(text), parts: text.split(/[,;:()]|\band\b/).map(telling).filter(p => p.length) };
      });
    }
    const q = telling(query), same = p => p.length === q.length && q.every(w => p.includes(w));
    if (!q.length || !q.some(w => /[a-z]{3}/.test(w))) return [];
    const hits = named.map(n => {
      if (!q.every(w => n.all.includes(w))) return null;
      const at = n.parts.findIndex(same), cover = q.length / n.all.length;
      const rank = same(n.all) ? 0 : at === 0 ? 1 : at > 0 && (q.length > 1 || cover >= 0.5) ? 2 : q.length > 1 && cover >= 2 / 3 ? 3 : ask ? 4 : 9;
      return { id: n.id, rank, cover, depth: n.depth, order: n.order };
    }).filter(n => n && n.rank < 9)
      .sort((a, b) => Math.min(a.rank, 2) - Math.min(b.rank, 2) || b.cover - a.cover || a.rank - b.rank || a.depth - b.depth || a.order - b.order);
    const subjects = new Set(hits.map(n => n.id.split('.')[0]));
    return !ask && q.length === 1 && hits.length && hits[0].rank && (subjects.size > 1 || VAGUE.has(q[0])) ? [] : hits.map(n => n.id);
  }
  const api = { mixedLabel, build, label, find };
  if (typeof module !== 'undefined') module.exports = api;
  else root.PracticeTopics = api;
})(typeof window === 'undefined' ? globalThis : window);
