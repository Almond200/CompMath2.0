// The textbooks' record is "mq-learn2". "mq-learn" is the record of the thirteen earlier textbooks
// (archive/old-textbooks/): it is kept, exported and imported, and Practice and Arena read from it which
// contest problems a learner has met. A tab owns its edits, not the whole snapshot it read when the page opened.
(function (root) {
  "use strict";
  const object = x => !!x && typeof x === "object" && !Array.isArray(x);
  const text = x => typeof x === "string";
  const flag = x => typeof x === "boolean";
  const safe = k => !["__proto__", "constructor", "prototype"].includes(k);
  const map = (m, test) => object(m) && Object.entries(m).every(([k, v]) => safe(k) && test(v));
  const fields = (v, tests) => object(v) && Object.entries(v).every(([k, x]) =>
    Object.hasOwn(tests, k) && tests[k](x));
  const checks = m => map(m, v => fields(v, {
    a: text, ok: flag, open: flag,
    // Clicking a later hint first leaves empty slots serialized as null.
    hintsOpen: x => Array.isArray(x) && x.every(h => h === null || flag(h))
  }) && (!Object.hasOwn(v, "ok") || text(v.a)));
  function validate(key, data) {
    const common = { v: v => v === 1, read: m => map(m, t => Number.isFinite(t) && t >= 0), checks };
    const earlier = key === "mq-learn";
    const schema = earlier ? { ...common, last: text, lastBy: m => map(m, text),
      problems: m => map(m, v => fields(v, { notes: text, shown: flag, hidden: flag })) }
      : { ...common, problems: common.read, tocDetail: flag, notes: m => map(m, text) };
    if (!fields(data, schema) || !Object.keys(data).length)
      throw new Error("Invalid " + (earlier ? "earlier " : "") + "textbook progress. Check the answers, notes and reading history in the file.");
    return data;
  }

  function open(key, notify) {
    const maps = key === "mq-learn" ? ["read", "checks", "problems", "lastBy"] : ["read", "checks", "problems", "notes"];
    const empty = () => Object.fromEntries([["v", 1], ...maps.map(k => [k, {}])]);
    const read = () => {
      const raw = localStorage.getItem(key);
      return raw === null ? empty() : { ...empty(), ...validate(key, JSON.parse(raw)) };
    };
    let current, base, unreadable = false, warned = false;
    function remember(record) {
      current = record;
      base = JSON.stringify(record);
      unreadable = warned = false;
    }
    function get() {
      if (!current) {
        try { remember(read()); }
        catch { current = empty(); unreadable = true; }
      }
      return current;
    }
    function refresh() {
      if (current && !unreadable && JSON.stringify(current) === base) current = null;
    }
    root.addEventListener("storage", e => { if (!e.key || e.key === key) refresh(); });

    function save(reset) {
      get();
      try {
        if (unreadable) throw new Error("unreadable");
        const next = read(), previous = JSON.parse(base);
        // Apply only the records changed here. A reset starts from the newest saved
        // state too, and the displayed copy changes only after a successful write.
        const apply = (before, after, target, k) => {
          if (JSON.stringify(before[k]) === JSON.stringify(after[k])) return;
          if (Object.hasOwn(after, k)) target[k] = after[k];
          else delete target[k];
        };
        for (const k of new Set([...Object.keys(previous), ...Object.keys(current)])) {
          if (!maps.includes(k)) apply(previous, current, next, k);
          else for (const id of new Set([...Object.keys(previous[k]), ...Object.keys(current[k])]))
            apply(previous[k], current[k], next[k], id);
        }
        if (reset) reset(next);
        localStorage.setItem(key, JSON.stringify(next));
        remember(next);
        return true;
      } catch {
        if (!warned || reset) {
          warned = true;
          const reason = unreadable ? "The saved record couldn't be read. It was left in place."
            : "This browser couldn't save textbook answers, notes or reading progress.";
          notify((reset ? "Nothing was reset. " : "") + reason + " Copy any new answers, notes or proofs somewhere safe before leaving.", 10000);
        }
        return false;
      }
    }
    return { get, save, refresh };
  }
  root.TextbookProgress = { open, validate };
})(window);
