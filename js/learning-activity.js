// Shared activity across the main app and the study tools. Practice sets already contain their
// attempts, so read those records directly and keep their grades in sync with saved review.
(function (root) {
  "use strict";
  const KEY = "mq-learning-activity";
  const VERSION = 1;
  const MISTAKE_BOOSTS = Object.freeze({
    concept: 0.5, starting: 0.45, recognition: 0.4, carelessness: 0.15, timing: 0.15, unsure: 0.05
  });
  const MISTAKE_REASON_ALIASES = new Map([
    ["reasoning", "recognition"],
    ["accuracy", "carelessness"],
    ["reading", "carelessness"]
  ]);
  function mistakeReasons(value, solvedOnRetry = false) {
    if (!value) return [];
    const values = Array.isArray(value) ? value : [value];
    const normalized = new Set(values.map(reason => MISTAKE_REASON_ALIASES.get(reason) ?? reason));
    return Object.keys(MISTAKE_BOOSTS).filter(reason => normalized.has(reason) && (!solvedOnRetry || reason !== "timing"));
  }
  // Each reason adds evidence with diminishing returns. A result stays a single attempt.
  const mistakeBoost = value => 1 - mistakeReasons(value).reduce((remaining, reason) => remaining * (1 - MISTAKE_BOOSTS[reason]), 1);
  const canMarkMistake = (outcome, retry = false) => outcome === "incorrect" || outcome === "unanswered" || outcome === "correct" && retry;
  const mistakePrefix = (source, setId) => `mistake:${source}:${encodeURIComponent(setId)}:`;
  const mistakeId = (source, setId, item) => mistakePrefix(source, setId) + encodeURIComponent(item);
  const keepsNewerMistake = (stored, incoming) => incoming.type === "mistake" && stored?.at > incoming.at;

  function entries(data) {
    if (!data || data.version !== VERSION || !Array.isArray(data.events)) return [];
    return data.events.filter(event => event && typeof event.id === "string" &&
      typeof event.item === "string" && typeof event.source === "string" &&
      typeof event.type === "string" && Number.isFinite(event.at));
  }
  function merge(older, newer) {
    if ([older, newer].some(data => data && data.version !== VERSION)) throw new Error("Unsupported activity version");
    const events = new Map();
    for (const event of [...entries(older), ...entries(newer)]) {
      if (!keepsNewerMistake(events.get(event.id), event)) events.set(event.id, event);
    }
    return { version: VERSION, events: [...events.values()] };
  }
  function readStored(storage) {
    const data = JSON.parse(storage.getItem(KEY) || "null");
    if (data && data.version !== VERSION) throw new Error("Unsupported activity version");
    return data;
  }
  // The follow-ups load by year (js/asset-loader.js). Ask for those of some problems before reading them:
  // `guidanceRequirements` waits a moment at most, `loadGuidance` until they are there or can't be loaded.
  const canonicalItems = items => items.map(item => root.ProblemCatalog?.canonicalId(root.MATH_PROBLEM_CATALOG, item) || item);
  const guidanceMissing = item => !!root.AppAssets?.missingReviews(canonicalItems([item])).length;
  const loadGuidance = items => root.AppAssets ? root.AppAssets.loadReviews(canonicalItems(items)) : Promise.resolve();
  const guidanceRequirements = items => root.AppAssets ? root.AppAssets.reviewRequirements(canonicalItems(items)) : [];
  const markGuidance = marks => Promise.all(guidanceRequirements(marks.filter(event => event.diagnosis || event.followUps).map(event => event.item)));
  // Keep answers under their original reason so changing a mark withdraws its evidence.
  function guidanceFor(item) {
    const canonical = root.ProblemCatalog?.canonicalId(root.MATH_PROBLEM_CATALOG, item) || item;
    return root.MATH_REVIEW_GUIDANCE?.[canonical] || root.MATH_REVIEW_GUIDANCE?.[item];
  }
  function diagnosticChoice(item, key) {
    const choices = guidanceFor(item)?.diagnostic?.choices;
    return choices && Object.hasOwn(choices, key) ? choices[key] : null;
  }
  function reviewMark(item, reasons, answers, retry = false, diagnosis) {
    const mistakes = mistakeReasons(reasons, retry);
    // Without the problem's follow-up file, its saved answers are kept as they are.
    if (guidanceMissing(item)) {
      const kept = Object.fromEntries(Object.entries(answers || {}).filter(([reason]) => mistakes.includes(reason)));
      return { mistakes, ...(mistakes.length && diagnosis && {diagnosis}), ...(Object.keys(kept).length ? {followUps:kept} : {}) };
    }
    const steps = guidanceFor(item)?.steps || [];
    const followUps = {};
    for (const reason of mistakes) {
      const ids = steps.map(step => step.card).filter(id => Array.isArray(answers?.[reason]) && answers[reason].includes(id));
      if (ids.length) followUps[reason] = ids;
    }
    return { mistakes, ...(mistakes.length && diagnosticChoice(item, diagnosis) && {diagnosis}), ...(Object.keys(followUps).length ? {followUps} : {}) };
  }
  async function saveMistakes(source, setId, item, reasons, answers, diagnosis) {
    const mark = reviewMark(item, reasons, answers, false, diagnosis);
    const event = { id: mistakeId(source, setId, item), source, type: "mistake",
      kind: "mistake", item, outcome: mark.mistakes, ...(mark.diagnosis && {diagnosis:mark.diagnosis}), ...(mark.followUps && {followUps:mark.followUps}), at: Date.now() };
    if (root.StudyStorage?.enabled) return root.StudyStorage.appendActivity(event);
    const storage = root.localStorage;
    storage.setItem(KEY, JSON.stringify(merge(readStored(storage), { version: VERSION, events: [event] })));
  }
  async function reviewMarksFor(source, setId, storage = root.localStorage) {
    const events = root.StudyStorage?.enabled ? await root.StudyStorage.readActivity("mistake") : entries(readStored(storage));
    const prefix = mistakePrefix(source, setId);
    const own = events.filter(event => event.type === "mistake" && event.id.startsWith(prefix));
    await markGuidance(own);
    return new Map(own.map(event => [event.item, reviewMark(event.item, event.outcome, event.followUps, false, event.diagnosis)]).filter(([, mark]) => mark.mistakes.length));
  }
  async function mistakesFor(source, setId, storage) {
    const marks = await reviewMarksFor(source, setId, storage);
    return new Map([...marks].map(([item, mark]) => [item, mark.mistakes]));
  }
  function record(source, type, item, outcome, kind, id) {
    const at = Date.now();
    id ||= root.crypto?.randomUUID?.() || at.toString(36) + "-" + Math.random().toString(36).slice(2);
    try {
      const event = { id, source, type, item, outcome, kind, at };
      if (root.StudyStorage?.enabled) return root.StudyStorage.appendActivity(event).catch(() => {});
      const storage = root.localStorage;
      storage.setItem(KEY, JSON.stringify(merge(readStored(storage), { version: VERSION, events: [event] })));
    } catch (error) {
      // Activity can be unavailable without preventing the original study action from saving.
    }
  }
  const canonicalProblem = id => root.ProblemCatalog?.canonicalId(root.MATH_PROBLEM_CATALOG, id) || id;
  function sawProblem(source, slug) {
    return record(source, "exposure", slug, "opened", "problem", "opened:" + canonicalProblem(slug));
  }
  const finishedAt = set => set.finishedAt ?? set.updated ?? set.created ?? null;
  // A Practice problem's position in its set is its review page (#/practice/set/<id>/review/<n>),
  // and setKind says whether it came from a mock contest or a card or topic set: Arena's study
  // recommendations include either only when the learner opts in (Settings, Practice).
  function practiceProblemEvents(set, practice) {
    const at = finishedAt(set);
    return set.slugs.map((slug, index) => {
      const outcome = practice.result(set, slug).toLowerCase().replaceAll(" ", "-");
      return { id: "practice:" + set.id + ":" + slug, source: "practice",
        type: set.answers[slug] && outcome !== "voided" ? "attempt" : "exposure",
        kind: "problem", item: slug, at, outcome, session: set.id, reviewNumber: index + 1,
        setKind: set.kind === "mock" ? "mock" : "set" };
    });
  }
  async function practiceReviewHistory(setId, { storage = root.localStorage, practice = root.PracticeSessions, canonical = canonicalProblem } = {}) {
    const set = practice.read(storage).find(set => set.id === setId && set.status === "finished");
    if (!set) return [];
    const marks = await reviewMarksFor("practice", setId, storage);
    return practiceProblemEvents(set, practice).map(event => {
      const mistakes = canMarkMistake(event.outcome) && marks.get(event.item);
      return { ...event, canonicalId: canonical(event.item), ...(mistakes || {}) };
    });
  }
  // practiceMistakes: attach the mistakes marked in Practice reviews to Practice problems. Only
  // Arena's study recommendations ask for them, and only when the learner opts in (Settings).
  async function history({ storage = root.localStorage, arenaState, kind, practice = root.PracticeSessions, arena = root.Arena, canonical = canonicalProblem, practiceMistakes = false } = {}) {
    let events = [], marks = [], sets = [];
    if (root.StudyStorage?.enabled) {
      [events, marks] = await Promise.all([root.StudyStorage.readActivity(kind),
        kind === "problem" ? root.StudyStorage.readActivity("mistake") : []]);
    } else try { events = entries(readStored(storage)); } catch (error) {}
    const mistakes = new Map([...events, ...marks].filter(event => event.type === "mistake" && (event.source === "arena" || event.source === "practice"))
      .map(event => [event.id, event]));
    await markGuidance([...mistakes.values()]);
    events = events.filter(event => event.type !== "mistake");
    try { if (practice) sets = practice.read(storage); } catch (error) {}
    for (const set of sets) {
      if (set.status !== "finished") continue;
      events.push({ id: "practice:" + set.id, source: "practice", type: "completion",
        kind: "set", item: set.id, at: finishedAt(set), outcome: set.timedOut ? "timed-out" : "submitted" });
      events.push(...practiceProblemEvents(set, practice).map(event => {
        const mark = mistakes.get(mistakeId("practice", set.id, event.item));
        return practiceMistakes && mark && canMarkMistake(event.outcome)
          ? { ...event, ...reviewMark(event.item, mark.outcome, mark.followUps, false, mark.diagnosis) } : event;
      }));
    }
    if (arena) {
      const state = arenaState ?? await arena.read(root.StudyStorage?.enabled ? undefined : storage);
      const indices = new Map();
      for (const e of state.events) {
        const reviewNumber = (indices.get(e.session) || 0) + 1;
        indices.set(e.session,reviewNumber);
        const retry = !!e.firstMiss;
        const saved = mistakes.get(mistakeId("arena", e.session, e.slug));
        const mark = saved && canMarkMistake(e.outcome, retry) && reviewMark(e.slug, saved.outcome, saved.followUps, e.outcome === "correct" && retry, saved.diagnosis);
        events.push({
          id:"arena:" + e.identity, source:"arena", type:["seen","unanswered"].includes(e.outcome) ? "exposure" : "attempt",
          kind:"problem", item:e.slug, at:e.at, outcome:e.outcome, retry,
          ...(mark?.mistakes.length ? mark : {}),
          ...(e.placement ? {placement:true} : {}), session:e.session, reviewNumber
        });
      }
    }
    if (kind) events = events.filter(event => event.kind === kind);
    return events.map(event => event.kind === "problem" ? { ...event, canonicalId: canonical(event.item) } : event)
      .sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
  }
  const api = { KEY, guidanceFor, guidanceMissing, loadGuidance, guidanceRequirements, diagnosticChoice, merge, record, sawProblem, history, practiceReviewHistory, mistakeReasons, mistakeBoost, canMarkMistake, saveMistakes, reviewMarksFor, mistakesFor, keepsNewerMistake };
  if (typeof module !== "undefined") module.exports = api;
  else root.LearningActivity = api;
})(typeof window === "undefined" ? globalThis : window);
