// The Learn page's Quizzes and Flashcards: their panels, the popup with all of them, the page that shows a set before
// it starts, and the set itself. js/app.js calls this once while it starts and passes what is shared as `app`.
// The sets are in js/data/study-sets.js. A quiz asks for facts to know at sight, with four answers; a pack asks for
// formulas the reader recalls alone, then checks. Both are only for learning: nothing here is saved, counted in
// Practice or used by Arena.
window.AppStudySets = function (app) {
  const { $content, uiIcon, escapeAttr, BY_ID } = app;
  const { quizzes, packs } = window.MATH_STUDY_SETS;
  const KINDS = {
    quiz: { sets: quizzes, panel: "learn-quizzes", title: "Quizzes", item: "question", find: "Search by name, topic or question" },
    cards: { sets: packs, panel: "learn-cards", title: "Flashcards", item: "card", find: "Search by name, topic or formula" }
  };
  const SUBJECTS = { algebra: "Algebra", geometry: "Geometry", "number-theory": "Number Theory", counting: "Counting & Probability" };
  const COLORS = Object.keys(SUBJECTS);   // the four answers take the subjects' colors, in this order
  const SETTLE = 350;   // ms after an answer in which a click does not go on, so that a double click doesn't skip the explanation

  const artHtml = set => {
    if (typeof set.art === "string") return `<span class="qf-icon qf-${set.subject}" aria-hidden="true">${mathHtml(`$${set.art}$`)}</span>`;
    const [thin, line, dots, area] = set.art;
    return `<span class="qf-icon qf-${set.subject}" aria-hidden="true"><svg viewBox="0 0 100 100" focusable="false" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${area ? `<path d="${area}" fill="currentColor" stroke="none" opacity=".3"></path>` : ""}<path d="${thin}" stroke-width="4" opacity=".75"></path><path d="${line}" stroke-width="6"></path><path d="${dots}" stroke-width="11"></path></svg></span>`;
  };
  const POINTER = matchMedia("(hover: none)").matches ? "Tap" : "Click";
  // Text with math between dollar signs. A comma or full stop never starts a line of its own after math.
  const mathHtml = text => text.split(/(\$[^$]+\$[,.;:?!]+)/).map(part => /^\$[^$]+\$[,.;:?!]+$/.test(part) ? `<span class="qf-nobr">${app.mathHtml(part)}</span>` : app.mathHtml(part)).join("");
  const figHtml = item => item.fig ? `<span class="qf-fig">${window.MATH_STUDY_FIGURES[item.fig]}</span>` : "";
  const big = tex => mathHtml("$\\displaystyle " + tex + "$");

  // ---------- The two panels on Learn ----------
  // Each shows two rows (css/styles.css hides the tiles after them); "See all" opens a popup with every set of its kind.
  const address = (kind, set) => `#/learn/${kind}/${set.id}`;
  const tileHtml = (kind, set) => `<a class="qf-tile qf-tile-${kind}" href="${address(kind, set)}">${artHtml(set)}<span class="qf-name"><strong>${escapeAttr(set.name)}</strong><span>${escapeAttr(set.about)}</span></span></a>`;
  const seeAllHtml = kind => `<button type="button" class="show-more-btn" data-qf-all="${kind}" aria-haspopup="dialog">See all ${KINDS[kind].title.toLowerCase()}</button>`;
  function studyPanelsHtml() {
    return `<section class="sh-section" id="learn-quizzes">
        <h3>Quizzes</h3>
        <p class="learn-note">Facts to know in a second, such as sin 30° or 2¹⁰. Pick the right one of four answers.</p>
        <div class="qf-quizzes">${quizzes.map(set => tileHtml("quiz", set)).join("")}</div>
        ${seeAllHtml("quiz")}
      </section>
      <section class="sh-section" id="learn-cards">
        <h3>Flashcards</h3>
        <p class="learn-note">Formulas to say from memory. Turn the card over to check.</p>
        <div class="qf-packs">${packs.map(set => tileHtml("cards", set)).join("")}</div>
        ${seeAllHtml("cards")}
      </section>`;
  }

  // ---------- All quizzes or all flashcards, with a search and a filter ----------
  // Words without accents, apostrophes and signs, so that "bezout" finds Bézout and "eulers" finds Euler's.
  const plainWords = text => " " + text.normalize("NFD").replace(/[\u0300-\u036f'\u2019]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const searchWords = new Map();   // set -> everything it can be found by
  function wordsOf(set) {
    if (!searchWords.has(set)) searchWords.set(set, plainWords([set.name, set.about, SUBJECTS[set.subject], ...set.items.map(item => `${item.name || ""} ${item.q}`)].join(" ")));
    return searchWords.get(set);
  }
  function openAll(kind) {
    const { sets, title, find: hint } = KINDS[kind];
    app.appDialog(`<header class="arena-study-dialog-head">
        <div><h2>${title}</h2><button type="button" class="modal-close" aria-label="Close">${uiIcon("close")}</button></div></header>
      <div class="study-filters"><input type="search" class="set-find-input" placeholder="${hint}" aria-label="${hint}" autocomplete="off"${matchMedia("(hover: hover)").matches ? " autofocus" : ""}>
          <select class="study-filter" aria-label="Subject"><option value="all">All subjects</option>${Object.entries(SUBJECTS).map(([id, label]) => `<option value="${id}">${escapeAttr(label)}</option>`).join("")}</select></div>
      <div class="adv-pick-label"></div>
      <div class="arena-study-dialog-body" aria-live="polite"></div>`, dialog => {
      dialog.classList.add("arena-study-dialog", "qf-dialog");
      dialog.querySelector(".modal-close").onclick = () => dialog.close();
      const find = dialog.querySelector("input"), subject = dialog.querySelector("select"), body = dialog.querySelector(".arena-study-dialog-body");
      const refresh = () => {
        const words = plainWords(find.value).split(" ").filter(Boolean);
        const found = sets.filter(set => (subject.value === "all" || subject.value === set.subject) && words.every(word => wordsOf(set).includes(" " + word)));
        body.innerHTML = found.length ? `<div class="qf-all">${found.map(set => tileHtml(kind, set)).join("")}</div>` : '<p class="arena-note">Nothing matches. Try another word or subject.</p>';
        dialog.querySelector(".adv-pick-label").textContent = `${words.length || subject.value !== "all" ? "Matching" : "All"} ${title.toLowerCase()}`;
        body.scrollTop = 0;
      };
      find.oninput = subject.onchange = refresh;
      refresh();
    });
  }

  // ---------- The page before a set starts ----------
  // What is in the set, how to take it, and Start. The choices last for the visit and count for every set.
  const OPTIONS = {
    quiz: [["order", "Order", [["mixed", "Shuffled"], ["listed", "As listed"]]],
      ["time", "Time for each question", [["0", "No limit"], ["30", "30 sec"], ["15", "15 sec"]]]],
    cards: [["order", "Order", [["mixed", "Shuffled"], ["listed", "As listed"]]]]
  };
  const FEWEST = 3;   // the slider goes from here to the whole set
  const chosen = { quiz: { count: Infinity, order: "mixed", time: "0" }, cards: { count: Infinity, order: "mixed" } };
  let run = null;     // the set being taken (start)
  let shown = null;   // the set on this page: { kind, set, at, turned, answers }
  const onSetPage = () => !!shown && location.hash === address(shown.kind, shown.set) && !!$content.querySelector(".qf-set");
  const unfinished = set => !!run && run.set === set && !run.done && (run.at > 0 || run.picked !== null || run.turned);

  function drawSet() {
    const { kind, set } = shown, quiz = kind === "quiz", going = unfinished(set);
    const n = run?.items.length;
    const place = !going ? "" : quiz ? `question ${run.at + 1} of ${n}` : `${new Set(run.queue.slice(0, run.at + 1)).size} of ${n} viewed`;
    $content.innerHTML = `<div class="qf-page qf-set">
        <div class="back-row"><a class="back-link" href="#/learn" data-goto="${KINDS[kind].panel}">${uiIcon("arrow-left")} Back to Learn</a></div>
        <div class="qf-columns">
          <section class="sh-section qf-about">
            ${artHtml(set)}<h1>${escapeAttr(set.name)}</h1><p>${escapeAttr(set.about)}</p>
            <p class="qf-size">${set.items.length} ${KINDS[kind].item}s &middot; ${escapeAttr(SUBJECTS[set.subject])}</p>
            <div class="qf-options"><div class="qf-amount"><label for="qf-count">Number of ${KINDS[kind].item}s</label>
                <div class="rand-diff"><input id="qf-count" type="range" min="${FEWEST}" max="${set.items.length}" value="${Math.min(chosen[kind].count, set.items.length)}"><output for="qf-count"></output></div></div>
              ${OPTIONS[kind].map(([name, label, values]) => `<div><span id="qf-option-${name}">${label}</span>
              <div class="rand-btns" role="radiogroup" aria-labelledby="qf-option-${name}">${values.map(([value, text]) => `<button type="button" role="radio" data-qf-option="${name}" data-qf-value="${value}">${text}</button>`).join("")}</div></div>`).join("")}</div>
            <div class="qf-start">${going ? `<a class="hp-btn" href="${address(kind, set)}/play">Continue, ${place}</a>` : ""}
              <button type="button" class="hp-btn${going ? " hp-btn-soft" : ""}" data-qf="start">${going ? "Start over" : quiz ? "Start quiz" : "Start flashcards"}</button></div>
          </section>
          <div class="qf-inside">${quiz ? "" : `<section aria-labelledby="qf-look"><h2 class="qf-look" id="qf-look">Look through the cards</h2><div class="qf-browse"></div></section>`}
            <section class="sh-section qf-list"></section></div>
        </div>
      </div>`;
    markOptions();
    if (!quiz) drawBrowse();
    drawList();
  }
  function markOptions() {
    $content.querySelectorAll("[data-qf-option]").forEach(button => button.setAttribute("aria-checked", String(chosen[shown.kind][button.dataset.qfOption] === button.dataset.qfValue)));
    const slider = $content.querySelector("#qf-count");
    slider.style.setProperty("--at", (slider.value - slider.min) / (slider.max - slider.min));
    $content.querySelector(".qf-amount output").textContent = slider.value;
  }
  function choose(button) {
    chosen[shown.kind][button.dataset.qfOption] = button.dataset.qfValue;
    markOptions();
  }
  // A card in a list: its name, which leads to the reference card, and what it asks, so that the formula beside it is complete.
  const askedHtml = item => `${BY_ID[item.card] ? `<a href="#/f/${item.card}">${escapeAttr(item.name)}</a>` : escapeAttr(item.name)}<small>${mathHtml(item.q)}${item.given ? ` ${mathHtml(`$${item.given}$`)}` : ""}</small>`;
  // "Which of these" says nothing without the choices, so a list shows them too, in size order.
  const choicesHtml = item => /^Which of these/.test(item.q) ? `<small>${item.a.slice().sort((x, y) => x - y).join(", ")}</small>` : "";
  // Every question or formula of the set in one list, without the answers until the reader asks for them.
  function drawList() {
    const { kind, set, answers } = shown, quiz = kind === "quiz";
    const row = item => quiz
      ? `<li><div class="qf-row"><span>${set.ask ? big(item.q) : mathHtml(item.q)}${figHtml(item)}${choicesHtml(item)}</span>${answers ? `<strong>${big(item.a[0])}</strong>` : ""}</div>${answers ? `<p>${mathHtml(item.why)}</p>` : ""}</li>`
      : `<li><div class="qf-row"><span>${askedHtml(item)}</span>${answers ? `<strong class="qf-fit">${big(item.f)}</strong>` : ""}</div></li>`;
    $content.querySelector(".qf-list").innerHTML = `<header><h2>${quiz ? set.ask ? escapeAttr(set.ask) : "Questions" : "Formulas in this pack"}</h2>
        <button type="button" class="hp-btn hp-btn-soft" data-qf="answers" aria-pressed="${answers}">${answers ? "Hide" : "Show"} ${quiz ? "answers" : "formulas"}</button></header>${quiz ? "" : `
      <p class="learn-note">The numbers match the flashcards above. This pack covers ${escapeAttr(set.teaches)}.</p>`}
      <ol>${set.items.map(row).join("")}</ol>`;
    fitMath();
  }
  // The cards one at a time, to look through before starting.
  function drawBrowse() {
    const { set, at, turned } = shown, item = set.items[at], n = set.items.length;
    $content.querySelector(".qf-browse").innerHTML = `${flipHtml(set, item, turned, "flip", `${POINTER} to turn it over`)}
      <div class="qf-turner"><button type="button" class="hp-btn hp-btn-soft" data-qf="previous"${at ? "" : " disabled"}>Previous</button>
        <span aria-live="polite">${at + 1} of ${n}</span>
        <button type="button" class="hp-btn hp-btn-soft" data-qf="following"${at + 1 < n ? "" : " disabled"}>Next</button></div>`;
    fitMath();
  }
  function browse(change) {
    const focused = document.activeElement?.closest?.("[data-qf]")?.dataset.qf;
    if (change === "flip") {
      shown.turned = !shown.turned;
      turnCard(shown.turned);
      return;
    }
    const at = shown.at + change;
    if (at < 0 || at >= shown.set.items.length) return;
    shown.at = at;
    shown.turned = false;
    changeCard(change, drawBrowse);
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
    if (!items) items = options.count >= every.length ? every : shuffled(every).slice(0, options.count);
    items = items.slice().sort((a, b) => a - b);
    run = { kind, set, items, queue: options.order === "mixed" ? shuffled(items) : items.slice(), at: 0, picked: null, turned: false, missed: [], results: [], done: false,
      orders: items.map(() => shuffled([0, 1, 2, 3])), time: Number(options.time || 0) };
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
    const total = run.items.length, gone = total - new Set(run.queue.slice(run.at)).size;   // cards that don't come back this round
    const count = run.done ? "" : quiz ? `${run.time ? '<span class="qf-clock" role="timer"></span>' : ""}${run.at + 1} of ${total}` : `${gone} of ${total} done`;
    $content.innerHTML = `<div class="qf-page qf-play${run.done ? " qf-page-done" : ""}">
        <div class="back-row"><a class="back-link" href="${address(kind, set)}">${uiIcon("arrow-left")} ${quiz ? "Back to quiz overview" : "Back to pack overview"}</a>
          <a class="back-link" href="#/learn" data-goto="${KINDS[kind].panel}">${uiIcon("arrow-left")} Back to Learn</a></div>
        <div class="qf-bar"><h1>${escapeAttr(set.name)}</h1><span class="qf-count">${count}</span></div>
        ${run.done ? doneHtml() : `<div class="qf-steps" aria-hidden="true">${run.items.map((item, i) => `<i${quiz ? i === run.at ? ' class="qf-now"' : "" : i < gone ? ' class="qf-yes"' : ""}></i>`).join("")}</div>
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
    const face = $content.querySelector(".qf-clock"), show = () => { face.textContent = `${Math.floor(run.left / 60)}:${String(run.left % 60).padStart(2, "0")}`; face.classList.toggle("qf-late", run.left <= 5); };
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
          : `<h2 class="qf-plain${item.fig ? " qf-drawn" : ""}" tabindex="-1" data-qf-focus><span>${mathHtml(item.q)}</span>${figHtml(item)}</h2>`}
          <div class="qf-verdict" tabindex="-1"><div aria-live="polite"></div></div></div>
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
    const face = $content.querySelector(".qf-clock");
    if (face) face.textContent = "";   // the time is over, so the clock goes until the next question
    const verdict = $content.querySelector(".qf-verdict");
    verdict.classList.add(right ? "qf-good" : "qf-bad");
    verdict.firstElementChild.innerHTML = `<strong>${right ? "Correct" : run.picked < 0 ? "Time’s up" : "Incorrect"}</strong><p>${mathHtml(item.why)}</p>`;
    verdict.insertAdjacentHTML("beforeend", `<p class="qf-on">${POINTER} anywhere ${run.at + 1 < run.queue.length ? "to go on" : "to see your score"}</p>`);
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
    const verdict = $content.querySelector(".qf-verdict");
    verdict.focus({ preventScroll: true });   // off the answer, so that Enter goes on and nothing is outlined
    verdict.scrollIntoView({ block: "nearest" });   // on a low screen it can be behind the top bar; the page stays still when it isn't
  }
  function next() {
    run.picked = null;
    run.turned = false;
    run.left = run.time;
    run.at++;
    if (run.at >= run.queue.length) run.done = true;
    changeCard(1, () => draw(true));
  }

  // ---------- Flashcards ----------
  // Both sides of a card lie on top of each other, and css/styles.css turns them over (qf-turned) in either direction.
  function flipHtml(set, item, turned, action, tip) {
    return `<button type="button" class="qf-card qf-${set.subject}${turned ? " qf-turned" : ""}" data-qf="${action}"><span class="qf-slide"><span class="qf-sides">
        <span class="qf-side qf-front" aria-hidden="${turned}"><span class="qf-plain">${mathHtml(item.q)}</span>${figHtml(item)}${item.given ? `<span class="qf-given qf-fit">${big(item.given)}</span>` : ""}<span class="qf-tip">${tip}</span></span>
        <span class="qf-side qf-back" aria-hidden="${!turned}"><strong>${escapeAttr(item.name)}</strong>${figHtml(item)}<span class="qf-formula qf-fit">${big(item.f)}</span><span class="qf-note">${mathHtml(item.note)}</span></span></span></span></button>`;
  }
  function turnCard(turned) {
    const card = $content.querySelector(".qf-card"), slide = card.lastElementChild;   // not the one that may still be on its way
    card.classList.toggle("qf-turned", turned);
    slide.querySelector(".qf-front").setAttribute("aria-hidden", String(turned));
    slide.querySelector(".qf-back").setAttribute("aria-hidden", String(!turned));
  }
  // From one card to another: `redraw` puts the new one there. Forward (1), the old one lies on it and goes to the back of
  // the stack; backward, the new one comes from the back and lands on the old one (css/styles.css, qf-to-back). Every press
  // draws the card anew, so quick presses never pile up.
  function changeCard(change, redraw) {
    const before = $content.querySelector(".qf-card"), turned = before?.classList.contains("qf-turned"), old = before?.lastElementChild;
    redraw();
    const card = $content.querySelector(".qf-card");
    if (!old || !card || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    old.classList.toggle("qf-turned", turned);
    old.setAttribute("aria-hidden", "true");
    card.prepend(old);
    card.classList.add(change > 0 ? "qf-forward" : "qf-backward");
    card.addEventListener("animationend", () => { old.remove(); card.classList.remove("qf-forward", "qf-backward"); }, { once: true });
  }
  const rateHtml = () => run.turned
    ? '<button type="button" class="hp-btn hp-btn-soft" data-qf="again">Again this round</button><button type="button" class="hp-btn" data-qf="got">Got it</button>'
    : '<button type="button" class="hp-btn" data-qf="turn">Show the answer</button>';
  const cardHtml = () => `<div class="qf-stage" tabindex="-1" data-qf-focus>${flipHtml(run.set, current(), run.turned, "turn", "Say the answer, then turn the card")}
      <div class="qf-rate">${rateHtml()}</div></div>`;
  function turn() {
    run.turned = !run.turned;
    turnCard(run.turned);
    const rate = $content.querySelector(".qf-rate"), focused = rate.contains(document.activeElement);
    rate.innerHTML = rateHtml();
    if (focused) $content.querySelector(".qf-stage").focus({ preventScroll: true });
  }
  // A card marked Again this round comes back after four others, and once more at the end of the pack. Near the end, where the two
  // would be next to each other, it comes back once.
  const SOON = 4;
  function rate(got) {
    const card = run.queue[run.at];
    if (!got) {
      const rest = run.queue.slice(run.at + 1).filter(other => other !== card);
      if (rest.length > SOON + 1) rest.splice(SOON, 0, card);
      run.queue = [...run.queue.slice(0, run.at + 1), ...rest, card];
      if (!run.missed.includes(card)) run.missed.push(card);
    }
    next();
  }

  // ---------- The end of a round ----------
  function doneHtml() {
    const { set, items, missed } = run, quiz = run.kind === "quiz", n = items.length;
    const rows = missed.map(i => {
      const item = set.items[i], name = !quiz ? askedHtml(item) : set.ask ? big(item.q) : mathHtml(item.q);
      return `<li${quiz && set.ask ? "" : ' class="qf-words"'}><span>${name}${figHtml(item)}${quiz ? choicesHtml(item) : ""}</span><span class="qf-fact qf-fit">${big(quiz ? item.a[0] : item.f)}</span></li>`;
    }).join("");
    return `<section class="sh-section qf-done">
        <h2 tabindex="-1" data-qf-focus>${quiz ? `${n - missed.length} of ${n} correct` : n === 1 ? "1 card done" : `All ${n} cards done`}</h2>
        <p>${!missed.length ? quiz ? "You got every one right." : "You marked every card Got it the first time."
          : quiz ? "These are the ones you missed, with their answers." : `You wanted to see ${missed.length === 1 ? "this one" : "these"} again. ${POINTER} a formula's name to read its full explanation.`}</p>
        ${rows ? `<ul>${rows}</ul>` : ""}
        <div class="qf-actions">${missed.length ? `<button type="button" class="hp-btn" data-qf="missed">${missed.length === 1 ? quiz ? "Practice the one you missed" : "Go through this one again" : quiz ? `Practice the ${missed.length} you missed` : `Go through these ${missed.length} again`}</button>` : ""}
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
  $content.addEventListener("input", e => {
    if (e.target.id !== "qf-count" || !onSetPage()) return;
    chosen[shown.kind].count = e.target.valueAsNumber >= shown.set.items.length ? Infinity : e.target.valueAsNumber;
    markOptions();
  });
  // On the page of a running set the whole window listens, because after an answer a click anywhere goes on:
  // anywhere but a link, a button, the top bar and the sidebar, and not while text is being selected.
  document.addEventListener("click", e => {
    if (!onPage()) return;
    const answer = e.target.closest("[data-qf-pick]"), action = e.target.closest("[data-qf]");
    if (answer && run.picked === null) pick(+answer.dataset.qfPick);
    else if (run.kind === "quiz" && run.picked !== null && !run.done) {
      if (Date.now() - run.answered < SETTLE) return;
      if (answer || (!e.target.closest("a, button, input, select, textarea, summary, dialog, header, nav, aside, .topbar, .sidebar, [role=dialog]") && !String(getSelection()))) next();
    } else if (action && $content.contains(action)) ACTIONS[action.dataset.qf]();
  });
  // Keys. A quiz: A to D or 1 to 4 answer, then Enter or Space goes on. A running pack: Space, up and down turn the card;
  // Enter turns it and then means Got it; left or 1 is Again this round, right or 2 is Got it. The page before a set: Enter starts,
  // and for a pack the left and right arrows look through the cards and Space turns one. Enter and Space on a link or
  // button, and every key in a field or a group of options, keep their own meaning.
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !(onPage() && !run.done || onSetPage())) return;
    if (document.querySelector("dialog[open]") || document.body.classList.contains("nav-open") || e.target.closest?.("input, textarea, select, [contenteditable], [role=dialog], [role=radio]")) return;
    const key = e.key === " " ? "space" : e.key.toLowerCase();
    if ((key === "enter" || key === "space") && e.target.closest?.("a, button, summary")) return;
    let act = null;
    if (onSetPage()) {
      const pack = shown.kind === "cards";
      act = key === "enter" ? () => $content.querySelector(".qf-start .hp-btn").click() : !pack ? null
        : { arrowleft: () => browse(-1), arrowright: () => browse(1), space: () => browse("flip") }[key];
    } else if (run.kind === "cards") {
      act = ["space", "arrowup", "arrowdown"].includes(key) || (key === "enter" && !run.turned) ? turn : !run.turned ? null
        : { enter: () => rate(true), arrowleft: () => rate(false), 1: () => rate(false), arrowright: () => rate(true), 2: () => rate(true) }[key];
    } else if (run.picked === null) {
      const at = key.length === 1 ? Math.max("abcd".indexOf(key), "1234".indexOf(key)) : -1;
      if (at >= 0) act = () => pick(run.orders[run.at][at]);
    } else if (key === "enter" || key === "space") act = next;
    if (!act) return;
    e.preventDefault();
    act();
  });

  // Large math is made smaller where it doesn't fit its box: a long formula on a phone, or a large text size.
  function fitMath() {
    $content.querySelectorAll(".qf-page .qf-fit").forEach(box => {
      box.style.fontSize = "";
      const width = box.querySelector(".katex-html")?.offsetWidth;   // not the size on the screen, which changes while a card turns
      if (width > box.clientWidth) box.style.fontSize = Math.floor(parseFloat(getComputedStyle(box).fontSize) * box.clientWidth / width * 10) / 10 + "px";
    });
  }
  window.addEventListener("resize", () => { if (onPage() || onSetPage()) fitMath(); });
  document.fonts?.addEventListener("loadingdone", () => { if (onPage() || onSetPage()) fitMath(); });   // some symbols come in a font loaded only when first used

  return { studyPanelsHtml, studySet, renderStudySet };
};
