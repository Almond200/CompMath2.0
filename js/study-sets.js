// The Learn page's Quizzes and Flashcards: their panels, the popup with all of them, the page that shows a set before
// it starts, and the set itself. js/app.js calls this once while it starts and passes what is shared as `app`.
// The sets are in js/data/study-sets.js. A quiz asks for facts to know at sight, with four answers; a pack asks for
// formulas the reader recalls alone, then checks. Both are only for learning: nothing here is saved, counted in
// Practice or used by Arena.
window.AppStudySets = function (app) {
  const { $content, uiIcon, escapeAttr, mathHtml, BY_ID } = app;
  const { quizzes, packs } = window.MATH_STUDY_SETS;
  const KINDS = {
    quiz: { sets: quizzes, panel: "learn-quizzes", title: "Quizzes", items: "questions" },
    cards: { sets: packs, panel: "learn-cards", title: "Flashcards", items: "cards" }
  };
  const SUBJECTS = { algebra: "Algebra", geometry: "Geometry", "number-theory": "Number Theory", counting: "Counting & Probability" };
  const COLORS = Object.keys(SUBJECTS);   // the four answers take the subjects' colors, in this order
  const SETTLE = 350;   // ms after an answer in which a click does not go on, so that a double click doesn't skip the explanation

  // The line drawings of the sets: thin lines, thick lines, dots.
  const ART = {
    trig: ["M8 50H92M50 8V92", "M50 12a38 38 0 1 0 .01 0ZM50 50L83 31V50", "M83 31h.01"],
    tri: ["M18 70h12v12", "M18 82V18L86 82Z", ""],
    pow: ["M14 38H86M14 62H86M38 14V86M62 14V86", "M14 14H86V86H14Z", ""],
    frac: ["M50 50V12M50 50L88 50M50 50L23 77M50 50V88M50 50H12M50 50L23 23M50 50L77 77", "M50 12a38 38 0 1 0 .01 0ZM50 50V12A38 38 0 0 1 77 23Z", ""],
    // The numbers 1 to 20 in rows of five, with the primes as large dots.
    prime: ["M12 14h.01M69 14h.01M12 38h.01M50 38h.01M69 38h.01M88 38h.01M31 62h.01M69 62h.01M88 62h.01M12 86h.01M50 86h.01M88 86h.01", "",
      "M31 14h.01M50 14h.01M88 14h.01M31 38h.01M12 62h.01M50 62h.01M31 86h.01M69 86h.01"],
    count: ["M50 14L20 80M50 14L80 80M40 36L60 80M60 36L40 80M30 58H70", "",
      "M50 14h.01M40 36h.01M60 36h.01M30 58h.01M50 58h.01M70 58h.01M20 80h.01M40 80h.01M60 80h.01M80 80h.01"],
    curve: ["M14 10V86H90", "M18 82C46 78 68 58 80 14", ""],
    polygon: ["M50 12L73.5 84.4L12 39.6H88L26.5 84.4Z", "M50 12L88 39.6L73.5 84.4H26.5L12 39.6Z", ""],
    clock: ["M50 12v9M88 50h-9M50 88v-9M12 50h9", "M50 12a38 38 0 1 0 .01 0ZM50 50V28M50 50L66 60", ""],
    dice: ["", "M26 14H74A12 12 0 0 1 86 26V74A12 12 0 0 1 74 86H26A12 12 0 0 1 14 74V26A12 12 0 0 1 26 14Z", "M33 33h.01M67 33h.01M50 50h.01M33 67h.01M67 67h.01"],
    cube: ["M34 14V66H86M34 66L14 86", "M14 34H66V86H14ZM14 34L34 14H86V66L66 86M66 34L86 14", ""],
    steps: ["M31 88V70M50 88V52M69 88V34", "M12 88V70H31V52H50V34H69V16H88V88Z", ""],
    paths: ["M14 14H86V86H14ZM38 14V86M62 14V86M14 38H86M14 62H86", "M14 86V62H38V38H62V14H86", "M14 86h.01M86 14h.01"],
    circle: ["M17.1 31L85.7 63M37 85.7L69 17.1", "M50 12a38 38 0 1 0 .01 0Z", "M54.4 48.4h.01"],
    cevian: ["M40 14L49.1 84M14 84L62.2 47.8M86 84L27.1 48.7", "M14 84H86L40 14Z", "M46 60h.01"]
  };
  const artHtml = set => {
    const [thin, line, dots] = ART[set.art];
    return `<span class="qf-icon qf-${set.subject}" aria-hidden="true"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="${thin}" stroke-width="2.6" opacity=".6"></path><path d="${line}" stroke-width="4.6"></path><path d="${dots}" stroke-width="10"></path></svg></span>`;
  };
  const POINTER = matchMedia("(hover: none)").matches ? "Tap" : "Click";
  const big = tex => mathHtml("$\\displaystyle " + tex + "$");

  // ---------- The two panels on Learn ----------
  // Each shows two rows (css/styles.css hides the tiles after them); "See all" opens the popup with every set.
  const address = (kind, set) => `#/learn/${kind}/${set.id}`;
  const tileHtml = (kind, set) => `<a class="qf-tile qf-tile-${kind}" href="${address(kind, set)}">${artHtml(set)}<span class="qf-name"><strong>${escapeAttr(set.name)}</strong><span>${escapeAttr(set.about)}</span></span></a>`;
  const seeAllHtml = (kind, label) => `<button type="button" class="show-more-btn" data-qf-all="${kind}" aria-haspopup="dialog">See all ${KINDS[kind].sets.length} ${label}</button>`;
  function studyPanelsHtml() {
    return `<section class="sh-section" id="learn-quizzes">
        <h3>Quizzes</h3>
        <p class="learn-note">Quick facts to know by heart, ten in each quiz. Pick one of four answers.</p>
        <div class="qf-quizzes">${quizzes.map(set => tileHtml("quiz", set)).join("")}</div>
        ${seeAllHtml("quiz", "quizzes")}
      </section>
      <section class="sh-section" id="learn-cards">
        <h3>Flashcards</h3>
        <p class="learn-note">Formulas to recall on your own, then check, eight in each pack.</p>
        <div class="qf-packs">${packs.map(set => tileHtml("cards", set)).join("")}</div>
        ${seeAllHtml("cards", "packs")}
      </section>`;
  }

  // ---------- All of them, with a search and two filters ----------
  // Words without accents, apostrophes and signs, so that "bezout" finds Bézout and "eulers" finds Euler's.
  const plainWords = text => " " + text.normalize("NFD").replace(/[\u0300-\u036f'\u2019]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const searchWords = new Map();   // set -> everything it can be found by
  function wordsOf(set) {
    if (!searchWords.has(set)) searchWords.set(set, plainWords([set.name, set.about, SUBJECTS[set.subject], ...set.items.map(item => `${item.name || ""} ${item.q}`)].join(" ")));
    return searchWords.get(set);
  }
  function openAll(kind) {
    const option = (value, label, chosen) => `<option value="${value}"${value === chosen ? " selected" : ""}>${label}</option>`;
    app.appDialog(`<header class="arena-study-dialog-head">
        <div><h2>Quizzes and flashcards</h2><button type="button" class="modal-close" aria-label="Close">${uiIcon("close")}</button></div>
        <input type="search" class="set-find-input qf-find" placeholder="Search by name, topic or formula" aria-label="Search quizzes and flashcards" autocomplete="off"${matchMedia("(hover: hover)").matches ? " autofocus" : ""}>
        <div class="study-filters"><select class="study-filter" data-qf-subject aria-label="Subject">${option("all", "All subjects")}${Object.entries(SUBJECTS).map(([id, label]) => option(id, escapeAttr(label))).join("")}</select>
          <select class="study-filter" data-qf-kind aria-label="Kind">${option("all", "Both kinds", kind)}${option("quiz", "Quizzes only", kind)}${option("cards", "Flashcards only", kind)}</select></div></header>
      <div class="arena-study-dialog-body" aria-live="polite"></div>`, dialog => {
      dialog.classList.add("arena-study-dialog");
      dialog.querySelector(".modal-close").onclick = () => dialog.close();
      const find = dialog.querySelector(".qf-find"), subject = dialog.querySelector("[data-qf-subject]"), kinds = dialog.querySelector("[data-qf-kind]");
      const body = dialog.querySelector(".arena-study-dialog-body");
      const refresh = () => {
        const words = plainWords(find.value).split(" ").filter(Boolean);
        const groups = Object.entries(KINDS).filter(([id]) => kinds.value === "all" || kinds.value === id).map(([id, { title, sets }]) => {
          const found = sets.filter(set => (subject.value === "all" || subject.value === set.subject) && words.every(word => wordsOf(set).includes(" " + word)));
          return found.length ? `<section><h3 class="qf-group">${title}</h3><div class="qf-all">${found.map(set => tileHtml(id, set)).join("")}</div></section>` : "";
        }).join("");
        body.innerHTML = groups || '<p class="arena-note">Nothing matches. Try another word or filter.</p>';
        body.scrollTop = 0;
      };
      find.oninput = refresh;
      dialog.querySelector(".study-filters").onchange = refresh;
      refresh();
    });
  }

  // ---------- The page before a set starts ----------
  // What is in the set, how to take it, and Start. The choices last for the visit and count for every set.
  const OPTIONS = {
    quiz: [["count", "Questions", set => [["all", `All ${set.items.length}`], ["half", String(set.items.length / 2)]]],
      ["order", "Order", () => [["mixed", "Shuffled"], ["listed", "As listed"]]],
      ["time", "Time for each question", () => [["0", "No limit"], ["20", "20 s"], ["10", "10 s"]]]],
    cards: [["count", "Cards", set => [["all", `All ${set.items.length}`], ["half", String(set.items.length / 2)]]],
      ["order", "Order", () => [["mixed", "Shuffled"], ["listed", "As listed"]]],
      ["front", "On the front", () => [["question", "Question"], ["name", "Name only"]]]]
  };
  const chosen = { quiz: { count: "all", order: "mixed", time: "0" }, cards: { count: "all", order: "mixed", front: "question" } };
  let run = null;     // the set being taken (start)
  let shown = null;   // the set on this page: { kind, set, at, turned, answers }
  const onSetPage = () => !!shown && location.hash === address(shown.kind, shown.set) && !!$content.querySelector(".qf-set");
  const unfinished = set => !!run && run.set === set && !run.done && (run.at > 0 || run.picked !== null || run.turned);

  function drawSet() {
    const { kind, set } = shown, quiz = kind === "quiz", going = unfinished(set);
    const n = run?.items.length;
    const place = !going ? "" : quiz ? `question ${run.at + 1} of ${n}` : `${n - new Set(run.queue.slice(run.at)).size} of ${n} known`;
    $content.innerHTML = `<div class="qf-page qf-set">
        <div class="back-row"><a class="back-link" href="#/learn" data-goto="${KINDS[kind].panel}">${uiIcon("arrow-left")} Learn</a></div>
        <div class="qf-columns">
          <section class="sh-section qf-about">
            ${artHtml(set)}<h1>${escapeAttr(set.name)}</h1><p>${escapeAttr(set.about)}</p>
            <p class="qf-size">${set.items.length} ${KINDS[kind].items} &middot; ${escapeAttr(SUBJECTS[set.subject])}</p>
            <div class="qf-options">${OPTIONS[kind].map(([name, label, values]) => `<div><span id="qf-option-${name}">${label}</span>
              <div class="seg" role="radiogroup" aria-labelledby="qf-option-${name}">${values(set).map(([value, text]) => `<button type="button" role="radio" data-qf-option="${name}" data-qf-value="${value}">${text}</button>`).join("")}</div></div>`).join("")}</div>
            <div class="qf-start">${going ? `<a class="hp-btn" href="${address(kind, set)}/play">Continue, ${place}</a>` : ""}
              <button type="button" class="hp-btn${going ? " hp-btn-soft" : ""}" data-qf="start">${going ? "Start over" : quiz ? "Start quiz" : "Start cards"}</button></div>
          </section>
          <div class="qf-inside">${quiz ? "" : `<section class="sh-section qf-browse" aria-label="Look through the cards"></section>`}
            <section class="sh-section qf-list"></section></div>
        </div>
      </div>`;
    markOptions();
    if (!quiz) drawBrowse();
    drawList();
  }
  const markOptions = () => $content.querySelectorAll("[data-qf-option]").forEach(button => {
    const on = chosen[shown.kind][button.dataset.qfOption] === button.dataset.qfValue;
    button.setAttribute("aria-checked", String(on));
    button.tabIndex = on ? 0 : -1;
  });
  function choose(button) {
    chosen[shown.kind][button.dataset.qfOption] = button.dataset.qfValue;
    markOptions();
    if (button.dataset.qfOption === "front") { shown.turned = false; drawBrowse(); }
  }
  // Every question or formula of the set in one list, without the answers until the reader asks for them.
  function drawList() {
    const { kind, set, answers } = shown, quiz = kind === "quiz";
    // "Which of these" says nothing without the choices, so they are listed too, in size order.
    const choices = item => /^Which of these/.test(item.q) ? `<small>${item.a.slice().sort((x, y) => x - y).join(", ")}</small>` : "";
    const row = item => quiz
      ? `<li><div class="qf-row"><span>${set.ask ? big(item.q) : mathHtml(item.q)}${choices(item)}</span>${answers ? `<strong>${big(item.a[0])}</strong>` : ""}</div>${answers ? `<p>${mathHtml(item.why)}</p>` : ""}</li>`
      : `<li><div class="qf-row"><span>${BY_ID[item.card] ? `<a href="#/f/${item.card}">${escapeAttr(item.name)}</a>` : escapeAttr(item.name)}</span>${answers ? `<strong class="qf-fit">${big(item.f)}</strong>` : ""}</div></li>`;
    $content.querySelector(".qf-list").innerHTML = `<header><h2>${quiz ? set.ask ? escapeAttr(set.ask) : "Questions" : `All ${set.items.length} cards`}</h2>
        <button type="button" class="hp-btn hp-btn-soft" data-qf="answers" aria-pressed="${answers}">${answers ? "Hide" : "Show"} ${quiz ? "answers" : "formulas"}</button></header>
      <ol>${set.items.map(row).join("")}</ol>`;
    fitMath();
  }
  // The cards one at a time, to look through before starting.
  function drawBrowse() {
    const { set, at, turned } = shown, item = set.items[at], n = set.items.length;
    $content.querySelector(".qf-browse").innerHTML = `<button type="button" class="qf-card ${turned ? `qf-back qf-${set.subject}` : "qf-front"}" data-qf="flip">${turned ? backHtml(item) : `${frontHtml(item, chosen.cards.front)}<span class="qf-tip">${POINTER} to turn it over</span>`}</button>
      <div class="qf-turner"><button type="button" class="hp-btn hp-btn-soft" data-qf="previous"${at ? "" : " disabled"}>${uiIcon("arrow-left")} Previous</button>
        <span aria-live="polite">${at + 1} of ${n}</span>
        <button type="button" class="hp-btn hp-btn-soft" data-qf="following"${at + 1 < n ? "" : " disabled"}>Next ${uiIcon("arrow-right")}</button></div>`;
    fitMath();
  }
  function browse(change) {
    const focused = document.activeElement?.closest?.("[data-qf]")?.dataset.qf;
    if (change === "flip") shown.turned = !shown.turned;
    else {
      const at = shown.at + change;
      if (at < 0 || at >= shown.set.items.length) return;
      shown.at = at;
      shown.turned = false;
    }
    drawBrowse();
    if (!focused) return;
    const same = $content.querySelector(`.qf-browse [data-qf="${focused}"]`);
    (same?.disabled ? $content.querySelector('.qf-browse [data-qf="flip"]') : same)?.focus({ preventScroll: true });
  }

  // ---------- One quiz or pack, being taken ----------
  // `run` is how far the reader is. It outlives a visit to another page, so the page before the set can offer to
  // continue, and ends when another set is started.
  let clock = 0;
  const shuffled = list => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  // `items` are the places in the set of what this round asks: as many as the reader chose, or the ones missed before.
  function start(kind, set, items) {
    const options = chosen[kind], every = set.items.map((item, i) => i);
    if (!items) items = options.count === "all" ? every : shuffled(every).slice(0, every.length / 2);
    items = items.slice().sort((a, b) => a - b);
    run = { kind, set, items, queue: options.order === "mixed" ? shuffled(items) : items.slice(), at: 0, picked: null, turned: false, missed: [], results: [], done: false,
      orders: items.map(() => shuffled([0, 1, 2, 3])), front: options.front, time: Number(options.time || 0) };
    run.left = run.time;
  }
  const studySet = (kind, id) => KINDS[kind]?.sets.find(set => set.id === id) || null;
  const onPage = () => !!run && location.hash === address(run.kind, run.set) + "/play" && !!$content.querySelector(".qf-play");
  const current = () => run.set.items[run.queue[run.at]];

  function renderStudySet({ kind, id, play }) {
    const set = studySet(kind, id);
    clearInterval(clock);
    if (play) {
      if (!run || run.set !== set) start(kind, set);
      draw();
    } else {
      if (shown?.set !== set) shown = { kind, set, at: 0, turned: false, answers: false };
      drawSet();
    }
  }
  // `focus` moves the reader's place to the new question, card or result.
  function draw(focus) {
    clearInterval(clock);
    const { kind, set } = run, quiz = kind === "quiz";
    const total = run.items.length, known = total - new Set(run.queue.slice(run.at)).size;
    const count = run.done ? "" : quiz ? `${run.time ? '<span class="qf-clock" role="timer"></span>' : ""}${run.at + 1} of ${total}` : `${known} of ${total} known`;
    $content.innerHTML = `<div class="qf-page qf-play${run.done ? " qf-page-done" : ""}">
        <div class="back-row"><a class="back-link" href="${address(kind, set)}">${uiIcon("arrow-left")} ${quiz ? "About this quiz" : "About this pack"}</a></div>
        <div class="qf-bar"><h1>${escapeAttr(set.name)}</h1><span class="qf-count">${count}</span></div>
        ${run.done ? doneHtml() : `<div class="qf-steps" aria-hidden="true">${run.items.map((item, i) => `<i${quiz ? i === run.at ? ' class="qf-now"' : "" : i < known ? ' class="qf-yes"' : ""}></i>`).join("")}</div>
        ${quiz ? questionHtml() : cardHtml()}`}
      </div>`;
    if (quiz && !run.done) { markSteps(); if (run.picked !== null) showAnswer(); else if (run.time) startClock(); }
    fitMath();
    if (focus) $content.querySelector("[data-qf-focus]")?.focus({ preventScroll: true });
    if (focus) window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- Quiz ----------
  // The seconds left for a question, when the reader chose a limit. It stands still while another page or a popup is open.
  function startClock() {
    const face = $content.querySelector(".qf-clock"), show = () => { face.textContent = `${run.left} s`; face.classList.toggle("qf-late", run.left <= 5); };
    show();
    clock = setInterval(() => {
      if (!onPage()) { clearInterval(clock); return; }
      if (document.hidden || document.querySelector("dialog[open]")) return;
      run.left--;
      show();
      if (run.left <= 0) pick(-1);
    }, 1000);
  }
  function questionHtml() {
    const item = current();
    return `<section class="sh-section qf-quiz">
        <div class="qf-ask">${run.set.ask
          ? `<h2 class="qf-lead" tabindex="-1" data-qf-focus>${escapeAttr(run.set.ask)}<span class="qf-big qf-fit">${big(item.q)}</span></h2>`
          : `<h2 class="qf-plain" tabindex="-1" data-qf-focus>${mathHtml(item.q)}</h2>`}
          <div class="qf-verdict"><div aria-live="polite"></div></div></div>
        <div class="qf-answers">${run.orders[run.at].map((choice, i) => `<button type="button" class="qf-answer qf-${COLORS[i]}" data-qf-pick="${choice}">
          <span class="qf-key">${"ABCD"[i]}</span><span class="qf-fit">${big(item.a[choice])}</span></button>`).join("")}</div>
      </section>`;
  }
  const markSteps = () => $content.querySelectorAll(".qf-steps i").forEach((step, i) => {
    if (i in run.results) step.className = run.results[i] ? "qf-yes" : "qf-no";
  });
  const TICK = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"></path></svg>';
  // The explanation stays until the reader goes on: a click anywhere on the page, or Enter (owner, 2026-12-26).
  function showAnswer() {
    const item = current(), right = run.picked === 0;
    $content.querySelectorAll("[data-qf-pick]").forEach(button => {
      const choice = +button.dataset.qfPick, key = button.querySelector(".qf-key");
      button.setAttribute("aria-disabled", "true");   // not `disabled`, which would swallow the click that goes on
      button.tabIndex = -1;
      button.classList.add(choice === 0 ? "qf-right" : choice === run.picked ? "qf-wrong" : "qf-rest");
      if (choice !== 0 && choice !== run.picked) return;
      key.innerHTML = choice === 0 ? TICK : uiIcon("close");
      key.setAttribute("role", "img");
      key.setAttribute("aria-label", choice === 0 ? "Right answer" : "Your answer, wrong");
    });
    $content.querySelector(".qf-quiz").classList.add("qf-answered");
    const verdict = $content.querySelector(".qf-verdict");
    verdict.classList.add(right ? "qf-good" : "qf-bad");
    verdict.firstElementChild.innerHTML = `<strong>${right ? "Correct" : run.picked < 0 ? "Time’s up" : "Not quite"}</strong><p>${mathHtml(item.why)}</p>`;
    verdict.insertAdjacentHTML("beforeend", `<button type="button" class="qf-on" data-qf="next">${POINTER} anywhere ${run.at + 1 < run.queue.length ? "to go on" : "to see your score"}</button>`);
    markSteps();
  }
  // `choice` is the place of the answer in the data, 0 for the right one, or -1 when the time ran out.
  function pick(choice) {
    if (run.kind !== "quiz" || run.done || run.picked !== null) return;
    clearInterval(clock);
    run.picked = choice;
    run.answered = Date.now();
    run.results.push(choice === 0);
    if (choice !== 0) run.missed.push(run.queue[run.at]);
    showAnswer();
    $content.querySelector('[data-qf="next"]').focus({ preventScroll: true });
  }
  function next() {
    run.picked = null;
    run.turned = false;
    run.left = run.time;
    run.at++;
    if (run.at >= run.queue.length) run.done = true;
    draw(true);
  }

  // ---------- Flashcards ----------
  const frontHtml = (item, front) => `<span class="qf-plain">${front === "name" ? escapeAttr(item.name) : mathHtml(item.q)}</span>${item.given ? `<span class="qf-given qf-fit">${big(item.given)}</span>` : ""}`;
  const backHtml = item => `<strong>${escapeAttr(item.name)}</strong><span class="qf-formula qf-fit">${big(item.f)}</span><span class="qf-note">${mathHtml(item.note)}</span>`;
  function cardHtml() {
    const item = current();
    if (!run.turned) return `<div class="qf-stage">
        <button type="button" class="qf-card qf-front" data-qf="turn" data-qf-focus>${frontHtml(item, run.front)}<span class="qf-tip">Say it or write it down first</span></button>
        <div class="qf-rate"><button type="button" class="hp-btn" data-qf="turn">Show the formula</button></div>
      </div>`;
    return `<div class="qf-stage">
        <div class="qf-card qf-back qf-${run.set.subject}" tabindex="-1" data-qf-focus>${backHtml(item)}</div>
        <div class="qf-rate"><button type="button" class="hp-btn hp-btn-soft" data-qf="again">Again</button><button type="button" class="hp-btn" data-qf="got">Got it</button></div>
      </div>`;
  }
  function turn() { run.turned = true; draw(true); }
  // A card not known yet goes to the back of the pack.
  function rate(known) {
    const card = run.queue[run.at];
    if (!known) {
      run.queue.push(card);
      if (!run.missed.includes(card)) run.missed.push(card);
    }
    next();
  }

  // ---------- The end of a round ----------
  function doneHtml() {
    const { set, items, missed } = run, quiz = run.kind === "quiz", n = items.length;
    const rows = missed.map(i => {
      const item = set.items[i], card = !quiz && BY_ID[item.card];
      const name = quiz ? set.ask ? big(item.q) : mathHtml(item.q) : card ? `<a href="#/f/${item.card}">${escapeAttr(item.name)}</a>` : escapeAttr(item.name);
      return `<li${quiz && !set.ask ? ' class="qf-words"' : ""}><span>${name}</span><span class="qf-fact qf-fit">${big(quiz ? item.a[0] : item.f)}</span></li>`;
    }).join("");
    return `<section class="sh-section qf-done">
        <h2 tabindex="-1" data-qf-focus>${quiz ? `${n - missed.length} of ${n}` : n === 1 ? "1 card done" : `All ${n} cards done`}</h2>
        <p>${!missed.length ? quiz ? "You knew every one." : "You knew every one the first time."
          : quiz ? "Here is what to look at again." : "These took more than one try. A name opens its reference card."}</p>
        ${rows ? `<ul>${rows}</ul>` : ""}
        <div class="qf-actions">${missed.length ? `<button type="button" class="hp-btn" data-qf="missed">${missed.length === 1 ? "Practice the one you missed" : `Practice the ${missed.length} you missed`}</button>` : ""}
          <button type="button" class="hp-btn hp-btn-soft" data-qf="restart">Start over</button>
          <a class="hp-btn hp-btn-soft" href="#/learn" data-goto="${KINDS[run.kind].panel}">Back to Learn</a></div>
      </section>`;
  }

  const ACTIONS = { next, turn, again: () => rate(false), got: () => rate(true),
    missed: () => { start(run.kind, run.set, run.missed); draw(true); }, restart: () => { start(run.kind, run.set); draw(true); } };
  const SET_ACTIONS = { flip: () => browse("flip"), previous: () => browse(-1), following: () => browse(1),
    answers: () => { shown.answers = !shown.answers; drawList(); $content.querySelector('[data-qf="answers"]').focus({ preventScroll: true }); },
    start: () => { start(shown.kind, shown.set); location.hash = address(shown.kind, shown.set) + "/play"; } };
  $content.addEventListener("click", e => {
    const all = e.target.closest("[data-qf-all]"), option = e.target.closest("[data-qf-option]"), action = e.target.closest("[data-qf]");
    if (all) openAll(all.dataset.qfAll);
    else if (onSetPage()) {
      if (option) choose(option);
      else if (action) SET_ACTIONS[action.dataset.qf]();
    }
  });
  // On the page of a running set the whole window listens, because after an answer a click anywhere goes on:
  // anywhere but a link, a button, the top bar and the sidebar, and not while text is being selected.
  document.addEventListener("click", e => {
    if (!onPage()) return;
    const answer = e.target.closest("[data-qf-pick]"), action = e.target.closest("[data-qf]");
    if (answer && run.picked === null) pick(+answer.dataset.qfPick);
    else if (run.kind === "quiz" && run.picked !== null && !run.done) {
      if (Date.now() - run.answered < SETTLE) return;
      if (action || answer || (!e.target.closest("a, button, input, select, textarea, summary, dialog, header, nav, aside, .topbar, .sidebar, [role=dialog]") && !String(getSelection()))) next();
    } else if (action && $content.contains(action)) ACTIONS[action.dataset.qf]();
  });
  // Keys: A to D or 1 to 4 pick an answer. Enter or Space goes on, unless a button or link has the focus: then the key is its own.
  // Before a pack starts, the left and right arrows look through its cards; in an option they choose.
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !(onPage() && !run.done || onSetPage())) return;
    if (document.querySelector("dialog[open]") || document.body.classList.contains("nav-open") || e.target.closest?.("input, textarea, select, [contenteditable], [role=dialog]")) return;
    const key = e.key.toLowerCase();
    if (onSetPage()) {
      const step = key === "arrowleft" ? -1 : key === "arrowright" ? 1 : 0, option = e.target.closest?.("[data-qf-option]");
      if (!step || (!option && shown.kind !== "cards")) return;
      e.preventDefault();
      if (!option) { browse(step); return; }
      const all = [...option.parentElement.children], to = all[(all.indexOf(option) + step + all.length) % all.length];
      choose(to);
      to.focus();
    } else if (run.kind === "quiz" && run.picked === null) {
      const at = key.length === 1 ? Math.max("abcd".indexOf(key), "1234".indexOf(key)) : -1;
      if (at >= 0) { e.preventDefault(); pick(run.orders[run.at][at]); }
    } else if ((key === "enter" || key === " ") && !e.target.closest?.("a, button, summary")) {
      if (run.kind === "quiz") { e.preventDefault(); next(); }
      else if (!run.turned) { e.preventDefault(); turn(); }
    }
  });

  // Large math is made smaller where it doesn't fit its box: a long formula on a phone, or a large text size.
  function fitMath() {
    $content.querySelectorAll(".qf-page .qf-fit").forEach(box => {
      box.style.fontSize = "";
      const width = box.querySelector(".katex-html")?.getBoundingClientRect().width;
      if (width > box.clientWidth) box.style.fontSize = Math.floor(parseFloat(getComputedStyle(box).fontSize) * box.clientWidth / width * 10) / 10 + "px";
    });
  }
  window.addEventListener("resize", () => { if (onPage() || onSetPage()) fitMath(); });
  document.fonts?.addEventListener("loadingdone", () => { if (onPage() || onSetPage()) fitMath(); });   // some symbols come in a font loaded only when first used

  return { studyPanelsHtml, studySet, renderStudySet };
};
