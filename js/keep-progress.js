// Everything a reader does here is stored by the browser, which may clear it to free space, and Safari
// after seven days without a visit. Once there is something to lose, the app asks the browser to keep
// it, and now and then reminds the reader to export a copy (Settings, Your progress).
(function (root) {
  "use strict";
  // This browser's own record: when it was last asked, last reminded, and when progress was last exported.
  const KEY = "mq-keep", DAY = 864e5, ASK_AGAIN = 14 * DAY, FIRST_REMINDER = 7 * DAY, REMIND_AGAIN = 30 * DAY;
  const load = key => { try { return JSON.parse(root.localStorage.getItem(key)) || {}; } catch { return {}; } };
  function note(name) {
    try { root.localStorage.setItem(KEY, JSON.stringify({ ...load(KEY), [name]: Date.now() })); return true; }
    catch { return false; }
  }
  // Work the reader would miss. A page only opened, a setting or an empty list is not.
  function hasProgress() {
    const some = x => !!x && typeof x === "object" && Object.keys(x).length > 0;
    const { checks, notes, problems } = load("mq-learn2"), lists = load("mq-lists").items;
    return some(checks) || some(notes) || some(problems) || some(load("mq-practice-sets")) || some(load("mq-flashcards")) || some(load("mq-quiz-misses")) ||
      Array.isArray(lists) && lists.some(l => l?.ids?.length) || /^#\/arena\/(session|review)/.test(root.location.hash);
  }
  const kept = async () => { try { return !!(await root.navigator.storage?.persisted?.()); } catch { return false; } };
  // Safari's seven days may pass even over storage it agreed to keep.
  const safe = async () => await kept() && !/^Apple/.test(root.navigator.vendor || "");
  // Firefox asks the reader, so the question comes once in two weeks at most; other browsers decide by themselves.
  async function ask() {
    if (!root.navigator.storage?.persist || Date.now() - (load(KEY).asked || 0) < ASK_AGAIN || !hasProgress()) return;
    if (await kept() || !note("asked")) return;
    try { await root.navigator.storage.persist(); } catch {}
  }
  async function remind(show) {
    if (!hasProgress()) return;
    const record = load(KEY), now = Date.now();
    if (!record.since) { note("since"); return; }
    if (now - record.since < FIRST_REMINDER || now - Math.max(record.reminded || 0, record.exported || 0) < REMIND_AGAIN) return;
    // Not over a set being worked on, and a reader who can't be remembered as reminded isn't reminded.
    if (/^#\/(practice\/set|arena\/session)/.test(root.location.hash) || await safe() || !note("reminded")) return;
    show("Your progress is saved only in this browser. To keep a copy, export it in Settings, under Your progress.");
  }
  root.KeepProgress = { ask, remind, safe, exported: () => note("exported"), lastExport: () => load(KEY).exported || null };
})(window);
