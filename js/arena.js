// Arena history is the source of truth. Replaying signed outcomes against the saved
// difficulty also makes backups from two devices mergeable without adding their Elo.
(function (root) {
  'use strict';
  const activity = typeof module === 'undefined' ? null : require('./learning-activity');
  const KEY = 'mq-arena', BASE = 1500, DAY = 86400000;
  // Placement has 15 problems (owner, 2026-12-11). New placement answers record that size; a placement
  // finished earlier (ten problems, or twelve before that) carries no size and keeps its baseline at ten.
  const PLACEMENT_SIZE = 15, EARLIER_PLACEMENT_SIZE = 10, LEGACY_PLACEMENT_SIZE = 12, SUBJECT_PROVISIONAL = 6;
  const MAX_SESSION_LENGTH = Math.max(PLACEMENT_SIZE, LEGACY_PLACEMENT_SIZE);
  const SUBJECTS = ['alg','cp','geo','nt'];
  // Questions near the estimate are most informative. The outer pairs cover a broad starting range.
  const PLACEMENT_OFFSETS = [0,-350,350,0,-250,250,0,-150,150,0,-100,100,0,-50,50];
  // An easy start, for a reader who is new to contests: the first problems climb from an early AMC 8
  // level by results, not from the middle of the scale. Every answer still counts against its own Elo.
  const EASY_START = {elo:800, step:150, problems:5};
  const easyTarget = picked => Math.max(400, picked.reduce((elo,item) =>
    elo + (item.outcome === 'correct' ? item.firstMiss ? 0 : EASY_START.step : -EASY_START.step), EASY_START.elo));
  const PACES = { warmup: -200, matched: 50, stretch: 200 };
  const LENGTHS = [2, 3, 5];
  const canonical = id => root.ProblemCatalog?.canonicalId(root.MATH_PROBLEM_CATALOG, id) || id;
  const validId = id => typeof id === 'string' && /^[a-z0-9][a-z0-9.-]{0,180}$/i.test(id);
  const blank = () => ({ version: 1, events: [], session: null });
  const validPace = pace => Object.hasOwn(PACES, pace);
  const outcomes = ['correct', 'incorrect', 'seen', 'unanswered'];
  // A typed answer earns full credit on the first try and half on the second. A multiple-choice question
  // is discounted for guessing (owner, 2026-12-11): a first-try solve earns only CHOICE_GAIN of the usual
  // gain, and a second-try solve, which a guess among the remaining letters often finds, costs
  // CHOICE_RETRY_LOSS of a miss instead of earning anything. A pure guesser on five choices gains only on
  // problems far above their rating (expected score below about 0.13).
  const SECOND_TRY = 0.5, CHOICE_GAIN = 0.5, CHOICE_RETRY_LOSS = 0.4;
  // True or false from the answer keys when they are loaded; null when they are not.
  function choiceProblem(slug) {
    const grade = root.PracticeSessions;
    if (!grade?.choiceAnswers || !slug || grade.officialKey?.(slug) == null) return null;
    return grade.choiceAnswers(slug).length > 0 || grade.allowsMultipleChoices(slug);
  }
  const isLetter = text => /^[A-F]{1,6}$/.test(String(text || '').trim());
  const multipleChoice = event => choiceProblem(event.slug) ?? isLetter(event.firstMiss);
  const resultScore = event => event.outcome !== 'correct' ? 0 : !event.firstMiss ? 1 : SECOND_TRY;
  // The signed result that a rating update multiplies by K: the score minus the expected score.
  function residual(event, rating) {
    const p = expected(rating, event.elo);
    if (event.outcome !== 'correct' || !multipleChoice(event)) return resultScore(event) - p;
    return event.firstMiss ? -CHOICE_RETRY_LOSS * p : CHOICE_GAIN * (1 - p);
  }
  const answered = event => event.outcome === 'correct' || event.outcome === 'incorrect';
  const optionalFlag = value => value == null || typeof value === 'boolean';
  const optionalText = value => value == null || typeof value === 'string';
  const validDraft = slot => validId(slot.slug) && validId(slot.identity) && typeof slot.draft === 'string' && optionalText(slot.firstMiss);
  function validRound(round, placement) {
    const validIndex = round.index == null || (Number.isInteger(round.index) && round.index >= 0 && round.index < round.items?.length);
    const validClock = (placement && round.deadline === null && round.limitMs === 0) ||
      (Number.isFinite(round.deadline) && Number.isFinite(round.limitMs) && round.limitMs > 0);
    return validIndex && validClock && (round.submitAt == null || Number.isFinite(round.submitAt)) &&
      Array.isArray(round.items) && round.items.length > 0 && round.items.every(item =>
        item && validDraft(item) && Number.isFinite(item.elo) && Array.isArray(item.subjects) &&
        item.subjects.every(validId) && optionalFlag(item.external) && (item.outcome == null || outcomes.includes(item.outcome)));
  }
  function validate(state) {
    const s = state.session;
    if (state.version !== 1 || !Array.isArray(state.events) || !state.events.every(e =>
      e && validId(e.slug) && validId(e.identity) && validId(e.session) && Number.isFinite(e.at) &&
      Number.isFinite(e.elo) && Array.isArray(e.subjects) && e.subjects.every(validId) &&
      outcomes.includes(e.outcome) && typeof e.answer === 'string' && optionalText(e.firstMiss) &&
      optionalText(e.invalidDraft) && (e.focus == null || validId(e.focus)) && optionalFlag(e.external) && (e.limitMs == null || Number.isFinite(e.limitMs)) &&
      (e.placementSize == null || Number.isInteger(e.placementSize) && e.placementSize > 0)) ||
      (s != null && !(validId(s.id) && Number.isFinite(s.updated) && validId(s.focus) &&
        validPace(s.pace) && Number.isInteger(s.length) && s.length > 0 && s.length <= MAX_SESSION_LENGTH && typeof s.placement === 'boolean' && optionalFlag(s.easy) &&
        typeof s.closed === 'boolean' && (!s.last || validId(s.last)) &&
        (!s.slot || validDraft(s.slot)) && (!s.round || validRound(s.round,s.placement))))) {
      throw Error('This Arena record could not be read.');
    }
    return state;
  }
  const legacyRead = (storage = root.localStorage) => validate(JSON.parse(storage.getItem(KEY) || 'null') ?? blank());
  async function read(storage) {
    if (!storage && root.StudyStorage?.enabled) return root.StudyStorage.readArena();
    return legacyRead(storage);
  }
  function merge(a, b) {
    const own = validate(a ?? blank()), other = validate(b ?? blank());
    const unique = new Map(), all = [...own.events, ...other.events].sort((x, y) => x.at - y.at || x.session.localeCompare(y.session));
    for (const event of all) {
      const id = canonical(event.identity);
      const existing = unique.get(id);
      if (!existing || (!answered(existing) && answered(event)) ||
          (existing.outcome === 'seen' && event.outcome === 'unanswered')) unique.set(id,event);
    }
    // Two problems of one session that were linked as the same question later were both answered then. Both
    // stay, so a finished placement keeps its size (and its rating) when its record is merged.
    const kept = new Map([...unique.values()].map(event => [event.identity, event]));
    for (const event of all) {
      if (answered(event) && !kept.has(event.identity) && unique.get(canonical(event.identity)).session === event.session) kept.set(event.identity, event);
    }
    const events = [...kept.values()].sort((x, y) => x.at - y.at || x.identity.localeCompare(y.identity));
    const latest = [own.session, other.session].filter(Boolean).sort((x, y) => y.updated - x.updated || x.id.localeCompare(y.id))[0];
    const session = latest ? { ...latest } : null;
    if (session?.slot && unique.has(canonical(session.slot.identity))) session.slot = null;
    if (session?.round?.items.every(item => unique.has(canonical(item.identity)))) session.closed = true;
    return { version: 1, events, session };
  }
  // Serialize read/modify/write across open tabs. Mutations still run synchronously
  // against freshly read storage when Web Locks are unavailable (e.g. file URLs).
  function change(update) {
    if (root.StudyStorage?.enabled) return root.StudyStorage.changeArena(update);
    function commit() {
      const state = legacyRead();
      if (update(state) !== false) {
        if (state.session) state.session.updated = Math.max(Date.now(), state.session.updated + 1);
        root.localStorage.setItem(KEY, JSON.stringify(state));
      }
      return state;
    }
    return root.navigator?.locks ? root.navigator.locks.request(KEY, commit) : Promise.resolve().then(commit);
  }
  function editDraft(session, id, slug, draft, retry) {
    if (session?.id !== id || session.closed) return false;
    const round = session.round;
    if (round && (!remainingMs(session) || session.placement && round.items[placementIndex(round)]?.slug !== slug)) return false;
    const slot = round ? round.items.find(item => item.slug === slug) : session.slot;
    if (slot?.slug !== slug || slot.outcome || !!slot.firstMiss !== retry || slot.draft === draft) return false;
    slot.draft = draft;
    return true;
  }
  function saveDraft(id, slug, draft, retry = false) {
    const update = session => editDraft(session, id, slug, draft, retry);
    if (root.StudyStorage?.enabled) return root.StudyStorage.editArenaSession(update);
    return change(state => update(state.session));
  }
  function start(state, focus, pace, length, easy = false) {
    if (state.session && !state.session.closed || !validId(focus) || !validPace(pace) || !LENGTHS.includes(length)) return false;
    const stats = ratings(state.events), placement = !stats.baseline;
    if (!placement && !SUBJECTS.includes(focus)) return false;
    state.session = { id: root.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
      updated: Date.now(), focus: placement ? 'mixed' : focus, pace: placement ? 'matched' : pace,
      length: placement ? PLACEMENT_SIZE - stats.overall.count : length, placement, closed: false, slot: null, last: null,
      ...(placement && easy && !stats.overall.count ? {easy:true} : {}) };
  }
  function remaining(state) {
    const s = state.session;
    if (!s) return 0;
    if (s.round) return Math.max(0, s.length - s.round.items.filter(answered).length);
    return Math.max(0, s.length - state.events.filter(e => e.outcome !== 'seen' && e.session === s.id).length);
  }
  function remainingMs(session, now = Date.now()) {
    return session.placement ? Infinity : Math.max(0, session.round.deadline - now);
  }
  function roundComplete(session) {
    const round = session?.round;
    return !!round?.items.length && (!round.adaptive || round.items.length >= session.length) &&
      round.items.every(item => item.outcome);
  }
  function submissionAt(session) {
    const deadline = session.placement ? Infinity : session.round.deadline;
    if (!roundComplete(session)) return deadline;
    return Math.min(deadline, session.round.submitAt ?? session.updated + 3000);
  }
  function problemMinutes(elo) {
    if (elo < 1250) return 3;
    if (elo < 1850) return 4;
    if (elo < 2250) return 6;
    if (elo < 2800) return 10;
    if (elo < 3400) return 15;
    return 20;
  }
  function roundItem(problem, saved) {
    return {slug:problem.slug, identity:canonical(problem.identity), elo:problem.elo, subjects:problem.subjects,
      draft:saved?.draft || '', ...(saved?.firstMiss ? {firstMiss:saved.firstMiss} : {}),
      ...(problem.external ? {external:true} : {})};
  }
  function placementIndex(round) {
    const pending = round.items.findIndex(item => !item.outcome);
    return round.index ?? (pending < 0 ? round.items.length - 1 : pending);
  }
  function placementStats(state) {
    const items = state.session.round?.items || [];
    return ratings([...state.events, ...items.filter(answered).map(item => ({
      ...item, session:state.session.id, placement:true, placementSize:PLACEMENT_SIZE
    }))], state.session.id);
  }
  function placementLength(state) {
    const s = state.session;
    if (!s?.placement || s.closed || !s.round?.adaptive) return s?.length;
    const needed = PLACEMENT_SIZE - ratings(state.events,s.id).overall.count;
    // A placement saved under an earlier size (ten, or twelve) takes the current size, so its answers and the
    // size they record agree. Keep a problem the learner already opened, as well as all earlier work.
    return Math.max(s.round.items.length, needed);
  }
  function openRound(state, id, problems, now = Date.now()) {
    const s = state.session;
    if (s?.id !== id || s.closed || s.round || !problems.length || s.placement && problems.length !== 1) return false;
    const used = new Set(state.events.map(e => canonical(e.identity)));
    const items = [];
    for (const p of problems) {
      const identity = canonical(p.identity);
      if (used.has(identity)) continue;
      used.add(identity);
      items.push(roundItem(p, s.slot?.slug === p.slug ? s.slot : null));
    }
    if (!items.length) return false;
    const limitMs = s.placement ? 0 : items.reduce((sum,item) => sum + problemMinutes(item.elo) * 60000,0);
    s.round = {items, limitMs, deadline:limitMs ? now + limitMs : null, ...(s.placement ? {adaptive:true,index:0} : {})};
    if (s.placement) s.length = Math.max(1, PLACEMENT_SIZE - ratings(state.events,s.id).overall.count);
    s.slot = null;
    s.last = null;
  }
  function advancePlacement(state, id, index, problem, now = Date.now()) {
    const s = state.session, round = s?.round;
    if (s?.id !== id || s.closed || !s.placement || !round || !remainingMs(s,now) ||
        placementIndex(round) !== index || !round.items[index]?.outcome) return false;
    if (!round.adaptive) {
      const pending = round.items.findIndex(item => !item.outcome);
      if (pending < 0) return false;
      round.index = pending;
      return true;
    }
    if (!problem || round.items.length >= s.length) return false;
    const identity = canonical(problem.identity);
    if (round.items.some(item => canonical(item.identity) === identity) ||
        state.events.some(e => canonical(e.identity) === identity)) return false;
    round.index = round.items.length;
    round.items.push(roundItem(problem));
  }
  function checkRoundAnswer(state, id, slug, result, now = Date.now(), retry = false) {
    const s = state.session;
    if (s?.id !== id || s.closed || !s.round || !remainingMs(s, now)) return false;
    const item = s.round.items.find(item => item.slug === slug);
    if (!item || item.outcome || !!item.firstMiss !== retry || s.placement && s.round.items[placementIndex(s.round)] !== item) return false;
    if (s.placement) s.round.index = placementIndex(s.round);
    if (result.outcome === 'incorrect' && result.answer && !retry) {
      item.firstMiss = result.answer;
      item.draft = result.answer;
      return;
    }
    Object.assign(item, {outcome:result.outcome, draft:result.answer});
    if (roundComplete(s)) s.round.submitAt = now + 3000;
  }
  function submitRound(state, id, judge, now = Date.now()) {
    const s = state.session;
    if (s?.id !== id || s.closed || !s.round) return false;
    if (s.placement && !roundComplete(s)) return false;
    const previous = new Set(state.events.map(e => canonical(e.identity)));
    const timedOut = !remainingMs(s, now);
    for (const item of s.round.items) {
      if (previous.has(canonical(item.identity))) continue;
      const result = item.outcome ? {outcome:item.outcome, answer:item.draft} :
        (item.draft !== item.firstMiss && judge(item.slug, item.draft)) || (item.firstMiss ? {outcome:'incorrect', answer:''} : {outcome:'unanswered', answer:''});
      addEvent(state, item, item.subjects, result.outcome, result.answer, {
        limitMs:s.placement ? 0 : s.round.limitMs, timedOut, ...(s.placement ? {} : {focus:s.focus}),
        ...(item.external ? {external:true} : {}), ...(s.placement ? {placement:true, placementSize:PLACEMENT_SIZE} : {}),
        ...(item.firstMiss ? {firstMiss:item.firstMiss} : {}), ...(result.outcome === 'unanswered' && item.draft ? {invalidDraft:item.draft} : {})
      }, timedOut ? s.round.deadline : now);
    }
    s.closed = true;
  }
  function placeAnswer(state, id, problem, subjects, outcome, answer, retry) {
    const s = state.session;
    if (s?.id !== id || s.closed || s.slot?.slug !== problem.slug || !!s.slot.firstMiss !== retry) return false;
    if (s.placement && outcome === 'incorrect' && answer && !retry) {
      s.slot.firstMiss = answer;
      s.slot.draft = '';
      return;
    }
    return finishProblem(state, id, problem, subjects, outcome, answer);
  }
  function addEvent(state, problem, subjects, outcome, answer, extra, now = Date.now()) {
    state.events.push({session:state.session.id, identity:canonical(problem.identity), slug:problem.slug, elo:problem.elo,
      subjects:[...new Set(subjects)], outcome, answer, at:Math.max(now, (state.events.at(-1)?.at ?? 0) + 1), ...extra});
  }
  function finishProblem(state, sessionId, problem, subjects, outcome, answer) {
    const s = state.session;
    if (!['correct', 'incorrect', 'seen'].includes(outcome) || !s || s.id !== sessionId || s.closed || s.round || !remaining(state) || s.slot?.slug !== problem.slug ||
        state.events.some(e => canonical(e.identity) === canonical(problem.identity))) return false;
    addEvent(state, problem, subjects, outcome, answer, s.placement ?
      {placement:true, placementSize:PLACEMENT_SIZE, ...(s.slot.firstMiss ? {firstMiss:s.slot.firstMiss} : {})} : {});
    s.slot = null;
    s.last = outcome === 'seen' ? null : problem.slug;
    s.closed = !remaining(state);
  }
  const expected = (rating, elo) => 1 / (1 + 10 ** ((elo - rating) / 400));
  const track = (rating = BASE) => ({rating, count:0, wins:0});
  function estimate(evidence) {
    const scale = Math.LN10 / 400, variance = 600 ** 2;
    // At the endpoints the prior dominates even when every answer has the same outcome.
    const span = variance * scale * evidence.length;
    let low = BASE - span, high = BASE + span;
    while (high - low > 0.125) {
      const rating = (low + high) / 2;
      const score = evidence.reduce((sum, e) => sum + residual(e, rating), 0);
      if (scale * score > (rating - BASE) / variance) low = rating;
      else high = rating;
    }
    return Math.max(0, Math.round((low + high) / 2));
  }
  function update(t, event, k) {
    const win = Number(event.outcome === 'correct');
    t.count++;
    t.wins += win;
    if (k) t.rating = Math.max(0, Math.round(t.rating + k * residual(event, t.rating)));
  }
  function ratings(events, incompleteId) {
    const overall = track(), subjects = new Map(), points = [], evidence = [];
    const ends = new Map();
    let nextPlacement = false;
    for (let i = events.length - 1; i >= 0; i--) {
      const event = events[i];
      if (event.outcome === 'seen' || event.placement && !answered(event)) continue;
      if (answered(event) && !ends.has(event.session)) ends.set(event.session,{index:i,nextPlacement});
      nextPlacement = !!event.placement;
    }
    let baseline = null;
    events.forEach((event, i) => {
      if (event.outcome === 'seen') return;
      const before = overall.rating;
      const calibration = !baseline, subjectChanges = [];
      if (calibration) {
        if (!answered(event)) return;
        evidence.push(event);
        update(overall,event);
        const rating = estimate(evidence);
        overall.rating = rating;
        for (const id of event.subjects) {
          if (!subjects.has(id)) subjects.set(id,track());
          update(subjects.get(id),event);
        }
        const end = ends.get(event.session);
        // A saved placement can span several submissions under the old rules.
        if (end.index === i && !end.nextPlacement && event.session !== incompleteId &&
            evidence.length >= (event.placementSize ?? EARLIER_PLACEMENT_SIZE)) {
          baseline = {rating,event};
          for (const id of SUBJECTS) subjects.set(id,track(rating));
        }
      } else {
        update(overall,event);
        for (const id of event.subjects) {
          if (!subjects.has(id)) subjects.set(id,track(baseline.rating));
          const subject = subjects.get(id);
          const before = subject.rating;
          update(subject,event,subject.count < 18 ? 64 : 40);
          subjectChanges.push({id,before,after:subject.rating});
        }
        const lowest = SUBJECTS.map(id => subjects.get(id).rating).sort((a,b) => a-b).slice(0,3);
        overall.rating = Math.round(lowest.reduce((sum,rating) => sum + rating,0) / lowest.length);
      }
      points.push({event, rating:overall.rating, delta:overall.rating-before, calibration, subjectChanges});
    });
    return {overall, subjects, points, baseline};
  }
  function targetRating(stats, focus, pace) {
    const rating = stats.subjects.get(focus)?.rating ?? stats.overall.rating;
    return pace === 'warmup' ? Math.max(0, Math.floor((rating + PACES.warmup) / 50) * 50) :
      Math.floor(rating / 50) * 50 + PACES[pace];
  }
  function suggestedSubject(stats, now = Date.now()) {
    const lastWorked = new Map();
    for (const {event, calibration} of stats.points) {
      if (calibration || !answered(event)) continue;
      for (const id of event.subjects) lastWorked.set(id, event.at);
    }
    // Placement gives every subject the same rating, so its answers decide until a subject has rated
    // results of its own: how far each fell short of the score its problems' ratings predict.
    const shortfall = id => {
      const placed = stats.points.filter(p => p.calibration && answered(p.event) && p.event.subjects.includes(id));
      return -placed.reduce((sum,p) => sum + residual(p.event,stats.baseline.rating),0) / (placed.length + 2);
    };
    const strongest = Math.max(...SUBJECTS.map(id => stats.subjects.get(id)?.rating ?? stats.overall.rating));
    let best = SUBJECTS[0], bestPriority = -Infinity;
    for (const id of SUBJECTS) {
      const {rating, count, wins} = stats.subjects.get(id) ?? track(stats.overall.rating);
      const eloGap = Math.min(1, (strongest - rating) / 400);
      const coverageGap = 1 / (1 + count / 8);
      const idleDays = (now - (lastWorked.get(id) ?? -Infinity)) / DAY;
      const timeAway = Math.min(1, Math.max(0, idleDays / 14));
      const provisional = Math.max(0, 1 - wins / SUBJECT_PROVISIONAL);
      // Coverage and time away can outweigh an Elo gap so one weak subject does not monopolize training.
      const priority = 0.40 * eloGap + 0.25 * coverageGap + 0.20 * timeAway + 0.15 * provisional +
        (count ? 0 : 0.10 * shortfall(id));
      if (priority > bestPriority) { best = id; bestPriority = priority; }
    }
    return best;
  }
  function choose(pool, seen, stats, session, subjectsOf, random = Math.random, picked = [], weakTopics) {
    const {focus, pace, placement} = session;
    const center = placement ? stats.overall.rating : targetRating(stats,focus,pace);
    const remaining = Math.max(1, session.length - picked.length);
    const gap = picked.reduce((sum,p) => sum + center - p.elo,0);
    const target = placement && session.easy && picked.length < EASY_START.problems ? easyTarget(picked) :
      placement ? center + (PLACEMENT_OFFSETS[picked.length] || 0) :
      center + Math.max(-100, Math.min(100,gap / remaining));
    let best = null, bestDistance = Infinity, bestPriority = -1;
    for (const p of pool) {
      if (seen.has(canonical(p.identity))) continue;
      const subjects = subjectsOf(p);
      if (focus !== 'mixed' && !subjects.includes(focus)) continue;
      // Use the weak-topic preference only inside the normal difficulty band.
      const inRange = placement || Math.abs(p.elo - center) <= 100;
      const targeted = inRange && !placement && weakTopics?.size && p.tree?.some(id => weakTopics.has(id));
      // Multiple-choice questions come last within the band: guessing makes them weaker evidence, so they
      // are served only when no typed-answer question fits (owner, 2026-12-11).
      const typed = !(p.choice ?? choiceProblem(p.slug));
      const priority = (inRange ? 4 : 0) + (typed ? 2 : 0) + (targeted ? 1 : 0);
      if (priority < bestPriority) continue;
      const coverage = subjects.length ? Math.min(...subjects.map(id => stats.subjects.get(id)?.count || 0)) : 0;
      const penalty = focus === 'mixed' ? Math.min(coverage, 5) * (placement ? 35 : 4) : 0;
      const distance = Math.abs(p.elo - target) + penalty + random() * (placement ? 25 : 10);
      if (priority > bestPriority || distance < bestDistance) {
        best = p; bestDistance = distance; bestPriority = priority;
      }
    }
    return best;
  }
  // How much a miss on a problem says about one of its cards, from 0 to 1. The app sets it from the
  // problem data (setCardWeight). Without a setter every card counts fully.
  let cardWeight = () => 1;
  function setCardWeight(fn) { cardWeight = typeof fn === 'function' ? fn : () => 1; }
  function studyTargets(problem, includeCards = true) {
    const topics = [...new Set(problem.tree)].map(id => ({kind:'topic', id, weight:1}));
    if (!includeCards) return topics;
    const main = problem.mainCards ?? problem.main;
    const mainCards = Array.isArray(main) ? main : main ? [main] : [];
    const cards = [...new Set([...mainCards, ...(problem.cards || [])])].filter(Boolean);
    return [...topics, ...cards.map(id => {
      const w = Number(cardWeight(id, problem));
      return {kind:'card', id, weight: Number.isFinite(w) ? Math.min(1, Math.max(0, w)) : 1};
    })];
  }
  function studyEvidence(event, includePracticeSkips = true) {
    // A finished practice set may include problems the learner never reached.
    if (event.source === 'practice' && event.setKind !== 'mock') {
      const specific = event.mistakes?.some(reason => reason !== 'unsure') ||
        event.followUps?.unsure?.length || (event.diagnosis && event.diagnosis !== 'none' && event.diagnosis !== 'different');
      if (!specific) {
        if (event.outcome === 'unanswered') return 0;
        if (event.outcome === 'incorrect') return 0.05;
      }
    }
    if (event.outcome === 'incorrect') return 1;
    if (event.outcome === 'correct' && event.retry) return 0.5;
    if (event.outcome === 'unanswered') {
      if (event.source === 'arena' && !event.placement || event.mistakes?.length) return 0.25;
      if (includePracticeSkips && event.source === 'practice' && event.session) return 0.2;
    }
    return 0;
  }
  const FOLLOW_UP_WEIGHTS = {concept:2, starting:1.7, recognition:1.7, carelessness:1.3, timing:1.15, unsure:1.1};
  // The mistake the learner chose for this result, and the task it leads to when that mistake is about this card or is an
  // activity of its own. Read from the result itself, so a task never moves to another problem or another set.
  const chosenMistake = event => (root.LearningActivity || activity).diagnosticChoice(event.item, event.diagnosis);
  function chosenTask(event, row) {
    const choice = chosenMistake(event);
    return choice?.task && (row.kind === 'activity' ? !choice.card : row.kind === 'card' && choice.card === row.id) ? choice.task : '';
  }
  // What one result is evidence about: the problem's topics and cards, the cards the learner named in the follow-up
  // questions (`direct`), and a chosen mistake that has a task but no card.
  function eventTargets(event, problem, includeCards = true) {
    const diagnosis = chosenMistake(event), targets = studyTargets(problem, includeCards), reported = new Map();
    if (includeCards) {
      // Direct reports override inferred supporting-card weights. Timing or uncertainty
      // is weaker evidence than a missing concept. Count each skill once per attempt.
      for (const [reason, cards] of Object.entries(diagnosis ? {} : event.followUps || {})) {
        for (const id of cards) reported.set(id, Math.max(reported.get(id) || 0, FOLLOW_UP_WEIGHTS[reason] || 1));
      }
      if (diagnosis?.card) reported.set(diagnosis.card, FOLLOW_UP_WEIGHTS[event.diagnosis] || 1);
      if (diagnosis?.task && !diagnosis.card) targets.push({kind:'activity',id:(problem.identity || event.item) + '/' + event.diagnosis,weight:1});
      for (const id of reported.keys()) {
        if (!targets.some(t => t.kind === 'card' && t.id === id)) targets.push({kind:'card', id, weight:1});
      }
    }
    return targets.map(({weight, ...target}) => {
      const direct = target.kind === 'activity' || (target.kind === 'card' && reported.get(target.id));
      return {target, direct, weight:direct || weight * (diagnosis || reported.size ? 0.25 : 1)};
    }).filter(({target, direct}) =>
      // An unknown route cannot supply evidence for route-specific cards. Skipping a
      // target also avoids crediting it as a successful attempt or erasing older evidence here.
      !(diagnosis && !direct && (!diagnosis.card || target.kind === 'card' && problem.alternateCards?.includes(target.id) && !problem.cards.includes(target.id))));
  }
  function evidenceRows(history, lookup, now, {includeCards = false, includePracticeSkips = false} = {}) {
    const { mistakeBoost } = root.LearningActivity || activity;
    const usable = history.filter(e => e.kind === 'problem' && Number.isFinite(e.at) && (answered(e) || studyEvidence(e,includePracticeSkips)));
    const latest = new Map();
    for (const e of usable.sort((a,b) => a.at - b.at)) {
      const key = e.canonicalId || e.item;
      if (answered(e) || !answered(latest.get(key) || {})) latest.set(key,e);
    }
    const attempts = [...latest.values()].filter(answered).length;
    const rows = new Map();
    const recent = [...latest.values()].sort((a,b) => b.at - a.at).slice(0, 60);
    for (const e of recent) {
      const p = lookup(e.item);
      if (!p) continue;
      const age = Math.max(0, now - e.at) / DAY;
      const weight = 0.5 ** (age / 30);
      const evidence = studyEvidence(e,includePracticeSkips);
      for (const {target, direct, weight: relevance} of eventTargets(e,p,includeCards)) {
        const key = target.kind + ':' + target.id;
        if (!rows.has(key)) rows.set(key, {...target, attempts:0, misses:0, recentAttempts:0,
          recentMisses:0, recentStruggles:0, examples:[]});
        const row = rows.get(key);
        row.attempts++;
        row.recentAttempts += weight;
        if (!evidence) continue;
        if (e.outcome === 'incorrect') row.misses++;
        if (direct) row.reported = true;
        row.recentMisses += weight * evidence * relevance * (1 + mistakeBoost(e.mistakes));
        if (age <= 45) row.recentStruggles++;
        row.missedSlug ||= e.item;
        if (row.examples.length < 3) row.examples.push(e);
      }
    }
    // Rounded: results given seconds apart count alike, so the order of near ties doesn't change as the clock moves on.
    const score = row => Math.round(1000 * row.recentMisses / (row.recentAttempts + 2));
    const ranked = [...rows.values()].filter(row => row.examples.length)
      .sort((a,b) => score(b) - score(a) || b.misses - a.misses);
    return {attempts, ranked};
  }
  function recommendations(history, lookup, now = Date.now()) {
    return evidenceRows(history.filter(event => event.source === 'arena'),lookup,now).ranked;
  }
  function studyRecommendations(history, lookup, now = Date.now(), include = () => true) {
    const {attempts, ranked} = evidenceRows(history,lookup,now,{includeCards:true, includePracticeSkips:true});
    // Single struggles help early on. Gradually discount them until the learner has enough
    // results to rely on repeated evidence, then keep the same threshold.
    const maturity = Math.min(attempts / 40, 1);
    const minimumEvidence = 0.12 + 0.28 * maturity;
    const selected = [], shown = new Set();
    for (const row of ranked) {
      const latestAge = now - row.examples[0].at;
      const isolated = row.recentStruggles === 1;
      const evidence = row.recentMisses * (isolated && !row.reported ? 1 - maturity : 1);
      if (latestAge > (isolated ? 30 : 45) * DAY || evidence < minimumEvidence || !include(row)) continue;
      const examples = row.kind + ':' + row.examples.map(e => e.canonicalId || e.item).sort().join(',');
      if (!row.reported && shown.has(examples)) continue;
      shown.add(examples);
      selected.push(row);
    }
    return selected;
  }
  const api = { KEY, PLACEMENT_SIZE, SUBJECT_PROVISIONAL, PACES, LENGTHS, canonical, read, merge, change, saveDraft, start, remaining, remainingMs, roundComplete, submissionAt, openRound, placementIndex, placementStats, placementLength, advancePlacement, checkRoundAnswer, submitRound, placeAnswer, finishProblem, problemMinutes, ratings, targetRating, suggestedSubject, choose, recommendations, studyTargets, eventTargets, chosenTask, studyEvidence, studyRecommendations, setCardWeight };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Arena = api;
})(typeof window === 'undefined' ? globalThis : window);
