// The Learn page's Quizzes and Flashcards: their panels, and the page of one quiz or one pack.
// js/app.js calls this once while it starts and passes what is shared as `app`. The sets are in js/data/study-sets.js.
// A quiz asks for facts to know at sight, with four answers; a pack asks for formulas the reader recalls alone, then
// checks. Both are only for learning: nothing here is saved, counted in Practice or used by Arena.
window.AppStudySets = function (app) {
  const { $content, uiIcon, escapeAttr, mathHtml, BY_ID } = app;
  const { quizzes, packs } = window.MATH_STUDY_SETS;
  const KINDS = { quiz: { sets: quizzes, panel: "learn-quizzes" }, cards: { sets: packs, panel: "learn-cards" } };
  const SUBJECTS = ["algebra", "geometry", "number-theory", "counting"];
  const NEXT_AFTER = 1800;   // ms a right answer stays before the next question

  // The line drawings on the tiles: thin lines, thick lines, dots.
  const ART = {
    trig: ["M8 50H92M50 8V92", "M50 12a38 38 0 1 0 .01 0ZM50 50L83 31V50", "M83 31h.01"],
    tri: ["M18 70h12v12", "M18 82V18L86 82Z", ""],
    pow: ["M14 38H86M14 62H86M38 14V86M62 14V86", "M14 14H86V86H14Z", ""],
    frac: ["M50 50V12M50 50L88 50M50 50L23 77M50 50V88M50 50H12M50 50L23 23M50 50L77 77", "M50 12a38 38 0 1 0 .01 0ZM50 50V12A38 38 0 0 1 77 23Z", ""],
    // The numbers 1 to 20 in rows of five, with the primes as large dots.
    prime: ["M12 14h.01M69 14h.01M12 38h.01M50 38h.01M69 38h.01M88 38h.01M31 62h.01M69 62h.01M88 62h.01M12 86h.01M50 86h.01M88 86h.01", "",
      "M31 14h.01M50 14h.01M88 14h.01M31 38h.01M12 62h.01M50 62h.01M31 86h.01M69 86h.01"],
    count: ["M50 14L20 80M50 14L80 80M40 36L60 80M60 36L40 80M30 58H70", "",
      "M50 14h.01M40 36h.01M60 36h.01M30 58h.01M50 58h.01M70 58h.01M20 80h.01M40 80h.01M60 80h.01M80 80h.01"]
  };
  const artHtml = name => {
    const [thin, line, dots] = ART[name];
    return `<svg class="qf-art" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${thin}" stroke-width="1.6" opacity=".55"></path><path d="${line}" stroke-width="3"></path><path d="${dots}" stroke-width="8"></path></svg>`;
  };
  const big = tex => mathHtml("$\\displaystyle " + tex + "$");

  // ---------- The two panels on Learn ----------
  const tileHtml = (kind, set) => `<a class="qf-tile qf-tile-${kind} qf-${set.subject}" href="#/learn/${kind}/${set.id}">
      <strong>${escapeAttr(set.name)}</strong><span class="qf-about">${escapeAttr(set.about)}</span>${artHtml(set.art)}
      <span class="qf-size">${set.items.length} ${kind === "quiz" ? "questions" : "cards"}</span></a>`;
  function studyPanelsHtml() {
    return `<section class="sh-section" id="learn-quizzes">
        <h3>Quizzes</h3>
        <p class="learn-note">Quick facts to know by heart. Pick one of four answers.</p>
        <div class="qf-quizzes">${quizzes.map(set => tileHtml("quiz", set)).join("")}</div>
      </section>
      <section class="sh-section" id="learn-cards">
        <h3>Flashcards</h3>
        <p class="learn-note">Formulas to recall on your own, then check.</p>
        <div class="qf-packs">${packs.map(set => tileHtml("cards", set)).join("")}</div>
      </section>`;
  }

  // ---------- One quiz or pack ----------
  // The address names the set; `run` is how far the reader is in it. It outlives a visit to another page, so Back
  // returns to the same question, and ends when Learn opens or another set is started.
  let run = null, timer = 0;
  const shuffled = list => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  // `items` are the places in the set of what this round asks.
  function start(kind, set, items = set.items.map((item, i) => i)) {
    run = { kind, set, items, queue: shuffled(items), at: 0, picked: null, turned: false, missed: [], results: [], done: false,
      orders: items.map(() => shuffled([0, 1, 2, 3])) };
  }
  function endStudyRun() { clearTimeout(timer); run = null; }
  const studySet = (kind, id) => KINDS[kind]?.sets.find(set => set.id === id) || null;
  const onPage = () => !!run && location.hash === `#/learn/${run.kind}/${run.set.id}` && !!$content.querySelector(".qf-page");
  const current = () => run.set.items[run.queue[run.at]];

  function renderStudySet({ kind, id }) {
    const set = studySet(kind, id);
    if (!run || run.set !== set) { endStudyRun(); start(kind, set); }
    draw();
  }
  // `focus` moves the reader's place to the new question, card or result.
  function draw(focus) {
    clearTimeout(timer);
    const { kind, set } = run, quiz = kind === "quiz";
    const total = run.items.length, known = total - new Set(run.queue.slice(run.at)).size;
    const count = run.done ? "" : quiz ? `${run.at + 1} of ${total}` : `${known} of ${total} known`;
    $content.innerHTML = `<div class="qf-page qf-page-${kind}${run.done ? " qf-page-done" : ""}">
        <div class="back-row"><a class="back-link" href="#/learn" data-goto="${KINDS[kind].panel}">${uiIcon("arrow-left")} Learn</a></div>
        <div class="qf-bar"><h1>${escapeAttr(set.name)}</h1><span class="qf-count">${count}</span></div>
        ${run.done ? doneHtml() : `<div class="qf-steps" aria-hidden="true">${run.items.map((item, i) => `<i${quiz ? i === run.at ? ' class="qf-now"' : "" : i < known ? ' class="qf-yes"' : ""}></i>`).join("")}</div>
        ${quiz ? questionHtml() : cardHtml()}`}
      </div>`;
    if (quiz && !run.done) { markSteps(); if (run.picked !== null) showAnswer(); }
    fitMath();
    if (focus) $content.querySelector("[data-qf-focus]")?.focus({ preventScroll: true });
    if (focus) window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- Quiz ----------
  function questionHtml() {
    const item = current();
    return `<section class="sh-section qf-quiz">
        <div class="qf-ask">${run.set.ask
          ? `<h2 class="qf-lead" tabindex="-1" data-qf-focus>${escapeAttr(run.set.ask)}<span class="qf-big qf-fit">${big(item.q)}</span></h2>`
          : `<h2 class="qf-plain" tabindex="-1" data-qf-focus>${mathHtml(item.q)}</h2>`}
          <div class="qf-verdict"><div aria-live="polite"></div></div></div>
        <div class="qf-answers">${run.orders[run.at].map((choice, i) => `<button type="button" class="qf-answer qf-${SUBJECTS[i]}" data-qf-pick="${choice}">
          <span class="qf-key">${"ABCD"[i]}</span><span class="qf-fit">${big(item.a[choice])}</span></button>`).join("")}</div>
      </section>`;
  }
  const markSteps = () => $content.querySelectorAll(".qf-steps i").forEach((step, i) => {
    if (i in run.results) step.className = run.results[i] ? "qf-yes" : "qf-no";
  });
  const TICK = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"></path></svg>';
  function showAnswer() {
    const item = current(), right = run.picked === 0;
    $content.querySelectorAll("[data-qf-pick]").forEach(button => {
      const choice = +button.dataset.qfPick, key = button.querySelector(".qf-key");
      button.disabled = true;
      button.classList.add(choice === 0 ? "qf-right" : choice === run.picked ? "qf-wrong" : "qf-rest");
      if (choice !== 0 && choice !== run.picked) return;
      key.innerHTML = choice === 0 ? TICK : uiIcon("close");
      key.setAttribute("role", "img");
      key.setAttribute("aria-label", choice === 0 ? "Right answer" : "Your answer, wrong");
    });
    $content.querySelector(".qf-ask").classList.add("qf-answered");
    const verdict = $content.querySelector(".qf-verdict");
    verdict.classList.add(right ? "qf-good" : "qf-bad");
    verdict.firstElementChild.innerHTML = `<strong>${right ? "Correct" : "Not quite"}</strong><p>${mathHtml(item.why)}</p>`;
    verdict.insertAdjacentHTML("beforeend", `<button type="button" class="hp-btn" data-qf="next">${run.at + 1 < run.queue.length ? "Next" : "See your score"}</button>`);
    markSteps();
  }
  function pick(choice) {
    if (run.kind !== "quiz" || run.done || run.picked !== null) return;
    run.picked = choice;
    run.results.push(choice === 0);
    if (choice !== 0) run.missed.push(run.queue[run.at]);
    showAnswer();
    $content.querySelector('[data-qf="next"]').focus({ preventScroll: true });
    const asked = run, at = run.at;
    if (choice === 0) timer = setTimeout(() => { if (run === asked && run.at === at && onPage()) next(); }, NEXT_AFTER);
  }
  function next() {
    run.picked = null;
    run.turned = false;
    run.at++;
    if (run.at >= run.queue.length) run.done = true;
    draw(true);
  }

  // ---------- Flashcards ----------
  function cardHtml() {
    const item = current();
    if (!run.turned) return `<div class="qf-stage">
        <button type="button" class="qf-card qf-front" data-qf="turn" data-qf-focus>
          <span class="qf-plain">${mathHtml(item.q)}</span>${item.given ? `<span class="qf-given qf-fit">${big(item.given)}</span>` : ""}
          <span class="qf-tip">Say it or write it down first</span></button>
        <div class="qf-rate"><button type="button" class="hp-btn" data-qf="turn">Show the formula</button></div>
      </div>`;
    return `<div class="qf-stage">
        <div class="qf-card qf-back qf-${run.set.subject}" tabindex="-1" data-qf-focus>
          <h2>${escapeAttr(item.name)}</h2><div class="qf-formula qf-fit">${big(item.f)}</div><p>${mathHtml(item.note)}</p></div>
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
  $content.addEventListener("click", e => {
    if (!onPage()) return;
    const answer = e.target.closest("[data-qf-pick]"), action = e.target.closest("[data-qf]");
    if (answer) pick(+answer.dataset.qfPick);
    else if (action) ACTIONS[action.dataset.qf]();
  });
  // Keys: A to D or 1 to 4 pick an answer. Enter or Space goes on, unless a button or link has the focus: then the key is its own.
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !onPage() || run.done) return;
    if (document.querySelector("dialog[open]") || document.body.classList.contains("nav-open") || e.target.closest?.("input, textarea, select, [contenteditable], [role=dialog]")) return;
    const key = e.key.toLowerCase();
    if (run.kind === "quiz" && run.picked === null) {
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
  window.addEventListener("resize", () => { if (onPage()) fitMath(); });
  document.fonts?.addEventListener("loadingdone", () => { if (onPage()) fitMath(); });   // some symbols come in a font loaded only when first used

  return { studyPanelsHtml, studySet, renderStudySet, endStudyRun };
};
