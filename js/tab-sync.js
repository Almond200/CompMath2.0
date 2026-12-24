// Saved work and more than one open tab. Every tab keeps its own copy of the lists, settings and
// practice set it is showing, so before a tab saves, what another tab saved meanwhile is merged in.
// Each merge has three sides: `base`, what this tab last read or wrote; `ours`, what it holds now;
// `theirs`, what is stored. Only what this tab changed since `base` replaces what is stored.
(function (root) {
  "use strict";
  const isMap = v => !!v && typeof v === "object" && !Array.isArray(v);
  // Equal contents; the order of an object's keys does not matter, a list's order does.
  function same(a, b) {
    if (a === b) return true;
    if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((v, i) => same(v, b[i]));
    if (!isMap(a) || !isMap(b)) return false;
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(key => same(a[key], b[key]));
  }
  const pick = (base, ours, theirs) => same(ours, base) ? theirs : ours;
  // Key by key; `except` names the keys a caller settles itself. A key removed on one side goes.
  function mergeFields(base, ours, theirs, except = [], choose = pick) {
    const b = base || {}, o = ours || {}, t = theirs || {}, out = {};
    for (const key of new Set([...Object.keys(o), ...Object.keys(t)])) {
      if (except.includes(key)) continue;
      const value = choose(b[key], o[key], t[key], key);
      if (value !== undefined) out[key] = value;
    }
    return out;
  }
  // Ordered ids: what either side added stays, what either side removed goes. The order is ours
  // only when this tab rearranged the ids they share.
  function mergeIds(base, ours, theirs) {
    const b = new Set(base || []), o = new Set(ours || []), t = new Set(theirs || []);
    const moved = !same([...o].filter(id => b.has(id)), [...b].filter(id => o.has(id)));
    const [lead, other] = moved ? [o, t] : [t, o];
    return [...lead].filter(id => other.has(id) || !b.has(id))
      .concat([...other].filter(id => !lead.has(id) && !b.has(id)));
  }
  function mergeList(base, ours, theirs) {
    const out = mergeFields(base, ours, theirs, ["ids"]);
    const all = [base && base.ids, ours.ids, theirs.ids].map(ids => ids || []);
    out.ids = mergeIds(...all);
    // A card that left the list leaves its sections too.
    const kept = new Set(out.ids), gone = new Set(all.flat().filter(id => !kept.has(id)));
    if (gone.size) {
      if (Array.isArray(out.groupedIds)) out.groupedIds = out.groupedIds.filter(id => !gone.has(id));
      for (const key of ["customSections", "customOff"]) {
        if (Array.isArray(out[key])) out[key] = out[key].map(sec => ({ ...sec, ids: (sec.ids || []).filter(id => !gone.has(id)) }));
      }
    }
    return out;
  }
  // The whole study-list record ({ items: [list] }). A list one tab deleted stays deleted, unless
  // this tab has changed it since: the newest action is the one that counts.
  function mergeLists(base, ours, theirs) {
    const items = v => new Map((v && Array.isArray(v.items) ? v.items : []).filter(l => l && typeof l.id === "string").map(l => [l.id, l]));
    const b = items(base), o = items(ours), t = items(theirs);
    const out = mergeFields(base, ours, theirs, ["items"]);
    const order = mergeIds([...b.keys()], [...o.keys()], [...t.keys()]);
    for (const id of o.keys()) if (!order.includes(id) && !same(o.get(id), b.get(id))) order.push(id);
    out.items = order.map(id => {
      const mine = o.get(id), stored = t.get(id);
      return !mine ? stored : !stored ? mine : same(mine, stored) ? mine : mergeList(b.get(id), mine, stored);
    });
    return out;
  }
  // { filter: {...}, prefs: {...} }, setting by setting.
  function mergeSettings(base, ours, theirs) {
    return mergeFields(base, ours, theirs, [], (b, o, t) => isMap(o) && isMap(t) ? mergeFields(b, o, t) : pick(b, o, t));
  }
  const api = { isMap, mergeFields, mergeIds, mergeLists, mergeSettings, same };
  if (typeof module !== "undefined") module.exports = api; else root.TabSync = api;
})(typeof window !== "undefined" ? window : globalThis);
