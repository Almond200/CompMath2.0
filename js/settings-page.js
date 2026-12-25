// The Settings page: its rows, the progress file, and the preview.
// Moved out of js/app.js, which calls this once while it starts and passes what is shared as `app`.
// A name that changes while the app runs, or is set later in js/app.js, is read as `app.name`.
window.AppSettingsPage = function (app) {
  const {
    SECTIONS, activity, uiIcon, LAYOUTS, DIAGRAM_MODES, DENSITIES, NOTATIONS, ANGLE_MODES, TEXT_SIZES, FORMULA_LINES,
    ORDERS, CONTEST_LIST_MODES, STRATEGY_MODES, TOOLS_MODES, LESSON_LINK_MODES, STUDY_SIDEBAR_MODES, BOOK_RAIL_MODES,
    storageFailed, SCROLL_SPEEDS, HOVER_LABEL_MODES, saveSettings, state, bySubject, bookOf, SPACES, SPACE_SECTIONS,
    $content, BY_ID, getRoute, pullLists, starBtnHtml, addListBtnHtml, toast, sectionCount, renderMath, impBadgeHtml,
    tagRowHtml, kindBadgeHtml, cardHtml, fitBatch, leadBoxHtml, contestHtml, linkifyCards, pageToolsHtml,
    cardSections, cardExplanationHtml, escapeAttr, sectionHeaderHtml, subjectGroups, alphaKey, spaceHeadHtml,
    currentTheme, applyTheme, applyLayout, latexFor
  } = app;

  // ---------- Settings page ----------
  // A real page rather than a modal, because preferences here change how the whole app reads
  // and there needs to be room for more of them later. The filters stay
  // behind the toolbar funnel, since they change what is listed rather than how the app reads.
  // One setting per row: its name and what it does on the left, a segmented control on the
  // right. Rows sit in panels by kind: how the app looks, how the math reads, how browsing
  // behaves, then commands and the experimental toys.
  // Every setting lists its default option first (owner, 2026-10-31); the defaults are the first
  // allowed value the settings loader falls back to.
  const SETTING_DEFAULTS = {
    theme: "light", studySidebars: STUDY_SIDEBAR_MODES[0], bookRail: BOOK_RAIL_MODES[0], arenaProblems: "automatic", mockStudy: "off", setStudy: "off", searchSpoilers: "off", density: DENSITIES[0], cols: "regular", text: TEXT_SIZES[0], lines: FORMULA_LINES[0], tags: "on",
    notation: NOTATIONS[0], angles: ANGLE_MODES[0], diagrams: DIAGRAM_MODES[0], tools: TOOLS_MODES[0], scroll: SCROLL_SPEEDS[0], hoverLabels: HOVER_LABEL_MODES[0], layout: LAYOUTS[0],
    order: ORDERS[0], lessonLinks: LESSON_LINK_MODES[0], strategy: STRATEGY_MODES[0], contestLists: CONTEST_LIST_MODES[0]
  };
  function settingRow(name, desc, key, current, options, pv) {
    const def = SETTING_DEFAULTS[key];
    if (def != null) options = options.slice().sort((a, b) => (b[0] === def) - (a[0] === def));
    return `
      <div class="set-row"${pv ? ` data-pv="${pv}"` : ""}>
        <div class="set-text"><div class="set-name">${name}</div><div class="set-desc">${desc}</div></div>
        <div class="seg" role="radiogroup" aria-label="${escapeAttr(name)}">${options.map(([val, label]) =>
          `<button type="button" role="radio" aria-checked="${val === current ? "true" : "false"}" data-set="${key}" data-val="${val}">${label}</button>`).join("")}</div>
      </div>`;
  }

  // `opened`: the page was just opened, so an address naming a section scrolls to it; a change of setting stays put.
  function renderSettingsPage(opened = false) {
    app.shownIds = [];
    const theme = currentTheme();
    const anchor = getRoute().anchor;
    $content.innerHTML = `
      <div class="settings-layout">
      <div class="settings-main">
      <div class="section-header settings-head">
        <h1>Settings</h1>
        <p>Preferences are saved in this browser.</p>
        <div class="set-find">
          <input type="search" class="set-find-input" role="combobox" aria-expanded="false" aria-controls="setting-options" aria-autocomplete="list" placeholder="Search settings&hellip;" aria-label="Search settings" autocomplete="off" spellcheck="false">
          <div id="setting-options" class="set-find-list" role="listbox" aria-label="Matching settings" hidden></div>
        </div>
      </div>
      <div class="settings-page">
        <section class="set-panel">
          <h3 class="set-panel-title">Appearance</h3>
          ${settingRow("Theme", "Light or dark. Dark is easier at night.", "theme", theme, [["light", "Light"], ["dark", "Dark"]], PV_ALL)}
          ${settingRow("Density", "How tightly the whole app is spaced: page margins, the gaps between cards and sections, and the padding inside panels. Spacious gives everything more room; Compact fits more on each screen. Neither changes text size or card size.", "density", state.density, [["comfortable", "Comfortable"], ["spacious", "Spacious"], ["compact", "Compact"]], PV_ALL)}
          ${settingRow("Study sidebars", "Show section navigation beside Learn, Practice, and Arena.", "studySidebars", state.studySidebars, [["show", "Show"], ["hide", "Hide"]], "space")}
          ${settingRow("Card size", "How big each card is while browsing. Large cards are wider, so fewer fit across.", "cols", state.cols, [["regular", "Regular"], ["spacious", "Large"]], "browse subject search")}
          ${settingRow("Text size", "Adjusts the size of reading text, headings, and math.", "text", state.text, [["normal", "Normal"], ["large", "Large"], ["larger", "Larger"]], PV_ALL)}
          ${settingRow("Hover captions", "The small captions that pop up when you rest the pointer on a button or link and say what it does. Charts and the chapter tabs keep their labels either way.", "hoverLabels", state.hoverLabels, [["off", "Off"], ["on", "On"]], "page")}
        </section>
        <section class="set-panel">
          <h3 class="set-panel-title">Reading the math</h3>
          ${settingRow("Formula lines", "The most rows of a card's formulas to show while browsing, so the cards in a grid stay even. A card's own page always shows all of them. Card thumbnails are written with the most important formula first.", "lines", state.lines, [["1", "1"], ["2", "2"], ["3", "3"], ["all", "All"]], "browse subject")}
          ${settingRow("Keyword tags", "The tag chips on a card's page. Search uses them either way.", "tags", state.tags ? "on" : "off", [["on", "Show"], ["off", "Hide"]], "page")}
          ${settingRow("Notation", "Expanded writes out the first few terms instead of \u2211 or \u220f in formula boxes and key forms. Explanations keep sigma notation, where the index is usually the point.", "notation", state.notation, [["sigma", "Sigma"], ["expanded", "Expanded"]], "page")}
          ${settingRow("Angles on cards", "How angle measures are written on cards: 60\u00b0 or \u03c0/3. Only the cards change; textbooks, examples, contest problems and figures keep degrees.", "angles", state.angles, [["degrees", "Degrees"], ["radians", "Radians"]], "browse")}
          ${settingRow("Figures on cards", "Figures always appear on a card's own page. On also shows each card's figure while browsing.", "diagrams", state.diagrams, [["none", "Off"], ["on", "On"]], "browse")}
          ${settingRow("Page tools", "Show page tools on card pages and in list sidebars, including links and printing.", "tools", state.tools, [["off", "Off"], ["on", "On"]], "page")}
          ${settingRow("Scroll speed", "How far a page moves for each turn of the mouse wheel or swipe on the trackpad. Normal leaves your browser's own scrolling as it is.", "scroll", state.scroll, [["slow", "Slow"], ["normal", "Normal"], ["fast", "Fast"]])}
        </section>
        <section class="set-panel">
          <h3 class="set-panel-title">Browsing</h3>
          ${settingRow("Subject pages", "Every card in a subject on one scrolling page, grouped by topic, or just the names, A to Z.", "layout", state.layout, [["cards", "Cards"], ["wiki", "A&ndash;Z index"]], "subject")}
          ${settingRow("Card order", "How cards are ordered on a subject page. Curated keeps the order the cards were written in; Most used puts first the cards that the most practice problems use.", "order", state.order, [["curated", "Curated"], ["problems", "Most used"]], "subject")}
          ${settingRow("Contest sections on pages", "Folded card pages show up to three contests and three problems per contest. Use Show more to expand a section. Unfolded opens all contest sections.", "contestLists", state.contestLists, [["click", "Folded"], ["show", "Unfolded"]], "contests")}
        </section>
        <section class="set-panel">
          <h3 class="set-panel-title">Learn</h3>
          ${settingRow("Card links in textbooks", "What pressing a card's name in a textbook does.", "lessonLinks", state.lessonLinks, [["drawer", "Opens beside the page"], ["card", "Opens its page"]], "lesson")}
          ${settingRow("Textbook chapter sidebar", "Show the row of chapter tabs beside a textbook's pages.", "bookRail", state.bookRail, [["show", "Show"], ["hide", "Hide"]], "lesson")}
        </section>
        <section class="set-panel">
          <h3 class="set-panel-title">Practice</h3>
          ${settingRow("Mock contests in Arena recommendations", state.mockStudy === "on"
            ? "Arena uses your finished mock contests, mistake reasons and follow-up answers to recommend skills to study."
            : "Your mock contest results and review answers stay in Practice.", "mockStudy", state.mockStudy, [["off", "Off"], ["on", "On"]], "arena")}
          ${settingRow("Practice sets in Arena recommendations", state.setStudy === "on"
            ? "Arena uses your finished card and topic Practice sets, mistake reasons and follow-up answers to recommend skills to study."
            : "Your card and topic Practice set results and review answers stay in Practice.", "setStudy", state.setStudy, [["off", "Off"], ["on", "On"]], "arena")}
          ${settingRow("Strategy", "On a problem's page, the strategy and the cards it uses. Click to show keeps them closed until you press Show, so you can try the problem first; Shown opens them at once. Either way, Show and Hide beside the heading open and close them.<br><button type='button' class='strategy-reset' data-reset-strategies>Reset opened strategies</button> Closes strategies you previously opened on problem pages.", "strategy", state.strategy, [["show", "Shown"], ["click", "Click to show"]], "problem")}
          ${settingRow("Problem results in search", "What a problem shows in search results. Name only gives the problem, its contest and year, so a result never hints at the method; With cards and strategy also lists the cards it uses and the start of its strategy.", "searchSpoilers", state.searchSpoilers, [["off", "Name only"], ["on", "With cards and strategy"]], "search")}
        </section>
        <section class="set-panel">
          <h3 class="set-panel-title">Arena</h3>
          ${settingRow("Arena problem pool", "Arena uses automatically graded problems. Allow external statements to include questions you read in the original paper.", "arenaProblems", state.arenaProblems, [["automatic", "In-app statements"], ["all", "Include external statements"]], "arena")}
        </section>
        <section class="set-panel" id="set-commands">
          <h3 class="set-panel-title">Commands</h3>
          <div class="set-body">
            <form class="command-box" autocomplete="off">
              <input type="text" class="command-input" placeholder="Special:Random" aria-label="Run a command" spellcheck="false">
              <button type="submit" class="command-run">Run</button>
            </form>
            <p class="settings-hint command-msg" hidden></p>
            <p class="settings-hint">Commands also run from the search box: type one and press Enter. Arguments follow a slash and combine in any order, as in Special:Random/Formula/Geometry/Medium.</p>
            <div class="command-all" id="command-all" hidden>${app.commandListHtml()}</div>
            <button type="button" class="show-more-btn command-toggle" aria-expanded="false" aria-controls="command-all">Show all commands</button>
          </div>
        </section>
        <section class="set-panel" id="set-progress">
          <h3 class="set-panel-title">Your progress</h3>
          <div class="set-row">
            <div class="set-text"><div class="set-name">Export progress</div><div class="set-desc">Back up textbook work, quiz mistakes, settings, lists, flashcards, study activity, Practice sets and Arena ratings as one file, or move them to another browser.</div><p class="settings-hint progress-kept" hidden></p></div>
            <div class="set-btns"><button type="button" class="hp-btn hp-btn-soft progress-export">Export</button></div>
          </div>
          <div class="set-row">
            <div class="set-text"><div class="set-name">Import progress</div><div class="set-desc">Choose which parts of an exported file to restore. Replacing textbook progress can erase newer answers, notes, proofs and reading history.</div></div>
            <div class="set-btns"><button type="button" class="hp-btn hp-btn-soft progress-import">Import</button><input type="file" class="progress-file" accept="application/json,.json" hidden></div>
          </div>
          <p class="settings-hint progress-msg" role="status" hidden></p>
        </section>
        <details class="set-panel" id="set-credits"${anchor === "credits" ? " open" : ""}>
          <summary class="set-panel-title">Credits and attribution</summary>
          <div class="set-row"><div class="set-text">
            <div class="set-name">Contest problem sources and license</div>
            <div class="set-desc">
              <p>AMC, AJHSME, AHSME and AIME problems are &copy; Mathematical Association of America, used under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>. This credit applies to their statements and figures throughout the app, including textbooks, previews and practice sets.</p>
              <p>Most text, figures and answer keys come from <a href="https://live.poshenloh.com/past-contests" target="_blank" rel="noopener noreferrer">LIVE by Po-Shen Loh</a>. Some papers also use MAA PDF copies, the <a href="https://wiki.randommath.com/" target="_blank" rel="noopener noreferrer">Random Math wiki</a> and the <a href="https://artofproblemsolving.com/wiki/index.php/AMC_Problems_and_Solutions" target="_blank" rel="noopener noreferrer">Art of Problem Solving Wiki</a>, and some answer keys were checked against those published by <a href="https://www.thethinkacademy.com/" target="_blank" rel="noopener noreferrer">Think Academy</a>. Statements have been reformatted for display, including LaTeX and figure layout.</p>
              <p>Problems from the individual rounds of <a href="https://www.hmmt.org/www/archive/problems" target="_blank" rel="noopener noreferrer">HMMT February and November</a> are listed by topic and difficulty. Individual statements and diagrams are reproduced with permission from HMMT. Problem pages link to the official papers and solutions. Mock contests also use author-restated prompts from the <a href="https://hmmt-archive.s3.amazonaws.com/tournaments/2019/feb/geo/problems.pdf" target="_blank" rel="noopener noreferrer">2019 HMMT February Geometry paper</a>, with answer values checked against its <a href="https://hmmt-archive.s3.amazonaws.com/tournaments/2019/feb/geo/solutions.pdf" target="_blank" rel="noopener noreferrer">official solutions</a>.</p>
              <p>Problems from the Individual round of <a href="https://www.arml.com/ARML/arml_2019/page/index.php?page_type=public&amp;page=4" target="_blank" rel="noopener noreferrer">ARML</a> (2009 to 2014 and 2016 to 2019, the years ARML has published) are listed the same way: each problem's page opens ARML's official contest booklet at the round and its solutions. The Individual round of ARML Local, ARML's own local contest, is listed the same way for 2009 to 2014, from the same book. ARML problems are &copy; American Regions Mathematics League, and the statements and diagrams shown in the app are reproduced with its permission; the MAA license above does not apply to them.</p>
              <p>Problems from the subject tests of the <a href="https://www.stanfordmathtournament.com/past-tests/problems" target="_blank" rel="noopener noreferrer">Stanford Math Tournament</a> (SMT: Algebra, Geometry, and Advanced, Discrete or in 2021 Combinatorics and Number Theory) are listed the same way: each problem's page opens SMT's official test and its official solutions. SMT problems are &copy; Stanford Math Tournament, and the statements and diagrams shown in the app are reproduced with its permission; the MAA license above does not apply to them.</p>
              <p>Problems from Part I (the multiple-choice individual test) of the <a href="https://mathcomp.math.umd.edu/past-contests/" target="_blank" rel="noopener noreferrer">University of Maryland High School Mathematics Competition</a> (UMD HSMC) are listed the same way: each problem's page opens the year's official paper and solutions. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to the competition; the MAA license above does not apply to it.</p>
              <p>Problems from the individual subject tests of the <a href="https://cmimc.math.cmu.edu/" target="_blank" rel="noopener noreferrer">Carnegie Mellon Informatics and Mathematics Competition</a> (CMIMC, 2016 to 2022) are listed the same way: each problem's page opens CMIMC's official test and solutions, kept in the <a href="https://github.com/howard36/cmimc-official" target="_blank" rel="noopener noreferrer">source repository of CMIMC's own site</a> since the archive left the site. The statements and diagrams shown in the app are reproduced with permission from the organizers. CMIMC material is attributed to CMIMC; the MAA license above does not apply to it.</p>
              <p>Problems from the 20-question test of <a href="https://mathprize.atfoundation.org/resources" target="_blank" rel="noopener noreferrer">Math Prize for Girls</a> (2009 to 2026; there was no contest in 2020) are listed the same way: each problem's page opens the Advantage Testing Foundation's official test and, where posted, its solutions; nothing is reproduced. That material is attributed to the Advantage Testing Foundation; the MAA license above does not apply to it.</p>
              <p>Problems from the Individual test of <a href="https://www.mmaths.org/archive" target="_blank" rel="noopener noreferrer">MMATHS</a>, the Math Majors of America Tournament for High Schools run by Yale Math Competitions (2014 to 2016 and 2018 to 2026; the 2017 files are lost), are listed the same way: each problem's page opens the official test and, where posted, its solutions or answer key. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to Yale Math Competitions; the MAA license above does not apply to it. The Individual round of Girls in Math at Yale, from the same archive (2019 to 2026), is listed the same way, and its statements and diagrams are also reproduced with permission.</p>
              <p>Problems from the <a href="https://www.lehigh.edu/~dmd1/oldcontests.html" target="_blank" rel="noopener noreferrer">Lehigh University High School Math Contest</a>, a two-hour individual test, are listed the same way: each problem's page opens the year's exam and solutions as Lehigh's mathematics department posts them. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to Lehigh University; the MAA license above does not apply to it.</p>
              <p>Problems from the Junior and Senior exams of the <a href="https://weber.edu/statemathcontest/exams.html" target="_blank" rel="noopener noreferrer">Utah State Math Contest</a> (Weber State University, 2009 to 2020; 2013 is a scan and is not included) are listed the same way: each problem's page opens the official exam and its solutions. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to Weber State University; the MAA license above does not apply to it.</p>
              <p>Problems from the Sprint, Target and Team rounds of <a href="https://www.mathcounts.org/pastcompetition" target="_blank" rel="noopener noreferrer">MATHCOUNTS</a> Chapter, State and National competitions are listed the same way: each problem's page opens the official round and its solutions or answer key, from the papers the MATHCOUNTS Foundation posts free (2026 Chapter and State) or from the copies of the official papers kept by the <a href="https://mathteamnyc.weebly.com/mathcounts.html" target="_blank" rel="noopener noreferrer">MATHCOUNTS archive at mathteamnyc.weebly.com</a> (earlier years and the National competition); nothing is reproduced. That material is attributed to the MATHCOUNTS Foundation; the MAA license above does not apply to it.</p>
              <p>Problems from the individual Algebra, Geometry, Counting and Number Theory rounds of the <a href="https://mbmt.mbhs.edu/archive" target="_blank" rel="noopener noreferrer">Montgomery Blair Math Tournament</a> (MBMT) are listed the same way: each problem's page opens the official round and its solutions. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to the MBMT organizers at Montgomery Blair High School; the MAA license above does not apply to it.</p>
              <p>Problems from Part A of the <a href="https://science.ucalgary.ca/mathematics-statistics/engagement/educational-outreach/junior-math-contest/archive" target="_blank" rel="noopener noreferrer">Calgary Junior Mathematics Contest</a> (University of Calgary, 2004 to 2025) are listed the same way: each problem’s page opens the official paper and its solutions. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to the University of Calgary; the MAA license above does not apply to it.</p>
              <p>Problem pages for the <a href="https://cemc.uwaterloo.ca/resources/past-contests" target="_blank" rel="noopener noreferrer">Fermat, Cayley and Pascal contests</a> link to the official papers and solutions. Statements and diagrams shown in the app are © University of Waterloo, Centre for Education in Mathematics and Computing (CEMC), and formatted under <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC 4.0</a>.</p>
              <p>Problems from the <a href="https://ukmt.org.uk/competition-papers" target="_blank" rel="noopener noreferrer">Senior, Intermediate and Junior Mathematical Challenges</a> of the United Kingdom Mathematics Trust are listed the same way: each problem’s page opens the paper and its solutions as the UKMT posts them; nothing is reproduced. That material is © UKMT; the MAA license above does not apply to it.</p>
              <p>Problems from the Individual test of the <a href="https://www.columbusstate.edu/math/tournament/previous-math-contest.php" target="_blank" rel="noopener noreferrer">Columbus State Invitational Mathematics Tournament</a> (Columbus State University) are listed the same way: each problem’s page opens the official test and its solutions. The statements and diagrams shown in the app are reproduced with permission from the organizers. That material is attributed to Columbus State University; the MAA license above does not apply to it.</p>
              <p>Problems from the Individual round of the <a href="https://math.duke.edu/duke-math-meet" target="_blank" rel="noopener noreferrer">Duke Math Meet</a> (2007 to 2022) are listed the same way: each problem's page opens the round as Duke's mathematics department posts it, and its solutions where they were posted. The statements and diagrams shown in the app are reproduced with permission from the organizers. Duke Math Meet material is attributed to the Duke Math Meet; the MAA license above does not apply to it.</p>
              <p>Problems from the Individual round of <a href="https://www.caltechmathmeet.org/problems" target="_blank" rel="noopener noreferrer">Caltech Math Meet (CMM)</a> are listed from 2024 onward. Earlier papers retain their original name, Caltech Harvey Mudd Math Competition (CHMMC). Problem pages credit the organizers and link to the paper and solutions in the Caltech Math Meet archive.</p>
              <p><a href="https://berkeley.mt/archives/bmt/" target="_blank" rel="noopener noreferrer">BMT</a>, its middle-school sibling <a href="https://berkeley.mt/archives/bmmt/" target="_blank" rel="noopener noreferrer">BmMT</a> (the Individual Round) and <a href="https://pumac.princeton.edu/archives" target="_blank" rel="noopener noreferrer">PUMaC</a> entries link to the official contest papers and solutions. BMT, BmMT and PUMaC problems are &copy; Berkeley Math Tournament and the Princeton University Mathematics Competition, and the BMT, BmMT and PUMaC statements and diagrams shown in the app are reproduced with their permission; the solutions are not reproduced here.</p>
            </div>
          </div></div>
        </details>
        <details class="set-panel set-lab">
          <summary class="set-panel-title">Experimental <span class="lab-tag">for fun</span></summary>
          <div class="set-body">
            <p class="settings-hint">Toys built on the same data, living outside the app in their own tab so they cannot disturb it. Nothing here is a real feature.</p>
            <div class="lab-row">
              <a class="lab-card" href="lab/formula-web.html" target="_blank" rel="noopener">
                <span class="lab-name">Formula Web ${uiIcon("arrow-right")}</span>
                <span class="lab-desc">Every card as a dot, clustered by subsection, with the hand-written cross-links drawn between them. Hover to isolate one card and its neighbours; click to open it.</span>
              </a>
              <a class="lab-card" href="lab/quiz.html" target="_blank" rel="noopener">
                <span class="lab-name">Quiz ${uiIcon("arrow-right")}</span>
                <span class="lab-desc">Pick a list and name the formula from its statement and figure, four choices at a time. Wrong answers come from the same subsection, so they are not giveaways.</span>
              </a>
              <a class="lab-card" href="lab/flashcards.html" target="_blank" rel="noopener">
                <span class="lab-name">Flashcards ${uiIcon("arrow-right")}</span>
                <span class="lab-desc">Spaced-repetition review of any section or study list: see a name and recall its formula, or the reverse. Cards you know come back less and less often; misses come back the same session.</span>
              </a>
              <a class="lab-card" href="lab/topic-tree.html" target="_blank" rel="noopener">
                <span class="lab-name">Topic tree ${uiIcon("arrow-right")}</span>
                <span class="lab-desc">Explore contest mathematics in four subject trees: Algebra, Counting &amp; Probability, Geometry and Number Theory, as an outline or a diagram.</span>
              </a>
            </div>
          </div>
        </details>
      </div>
      </div>
      <aside class="set-preview" aria-label="Preview"></aside>
      </div>`;
    if (opened && anchor === "credits") setTimeout(() => $content.querySelector("#set-credits")?.scrollIntoView({ block: "start" }), 0);
    fillSettingsPreview();
    const $cmdToggle = $content.querySelector(".command-toggle");
    if ($cmdToggle) $cmdToggle.addEventListener("click", () => {
      const box = $content.querySelector(".command-all"), open = box.hidden;
      box.hidden = !open;
      $cmdToggle.setAttribute("aria-expanded", open ? "true" : "false");
      $cmdToggle.textContent = open ? "Hide commands" : "Show all commands";
    });
    // #/settings/commands, the "All commands" link on every special page: open the list and
    // bring the Commands group into view. Deferred to after the router's hashchange handler (a
    // timer, not a frame: frames are paused in a background tab).
    if (anchor === "commands") {
      if ($cmdToggle && $content.querySelector(".command-all").hidden) $cmdToggle.click();
      const grp = $content.querySelector(".command-box");
      if (grp && opened) setTimeout(() => grp.closest(".set-panel").scrollIntoView({ block: "start", behavior: "instant" }), 0);
    }
    wireProgressPanel();
    const $cmdForm = $content.querySelector(".command-box");
    if ($cmdForm) $cmdForm.addEventListener("submit", e => {
      e.preventDefault();
      const text = $cmdForm.querySelector("input").value;
      if (!text.trim()) return;
      if (!app.runCommand(/^\s*special:/i.test(text) ? text : "Special:" + text)) {
        const msg = $content.querySelector(".command-msg");
        msg.hidden = false;
        msg.textContent = "No such command. Here are the ones that exist.";
        const box = $content.querySelector(".command-all");
        if (box && box.hidden && $cmdToggle) $cmdToggle.click();
      }
    });
    $content.querySelector(".settings-page").addEventListener("click", e => {
      if (e.target.closest("[data-reset-strategies]")) {
        app.strategyResetToken = String(Date.now());
        try { localStorage.setItem("mq-strategy-reset", app.strategyResetToken); } catch (err) { storageFailed(); }
        toast("Opened strategies reset");
        return;
      }
      const btn = e.target.closest("[data-set]");
      if (!btn) return;
      const key = btn.dataset.set, val = btn.dataset.val;
      if (key === "theme") { applyTheme(val); }
      else {
        const next = key === "tags" ? (val === "on") : val;
        if (state[key] === next) return;
        state[key] = next;
        if (key === "strategy") state.strategyChosen = true;
        if (key === "lessonLinks") state.lessonLinksChosen = true;
        applyLayout();
        saveSettings();
      }
      renderSettingsPage();
    });
    // Search settings (owner, 2026-10-31): each setting is found by its name, by the words people
    // actually use for it ("dark mode", "font size", "spoilers"), by its options, and then by its
    // description; one typo is forgiven, and filler words ("how do I change") are ignored.
    // Choosing a result scrolls to the setting and underlines its name for a moment.
    (() => {
      const box = $content.querySelector(".set-find-input"), list = $content.querySelector(".set-find-list");
      if (!box || !list) return;
      const ALSO = {
        theme: "dark mode, light mode, night mode, dark theme, light theme, mode, colors, colours, color scheme, black background, white background, appearance, eyes, contrast, night",
        density: "spacing, space, compact, spacious, padding, margins, crowded, cramped, roomy, whitespace, layout, tight, dense, gaps",
        cols: "card size, bigger cards, larger cards, smaller cards, card width, columns, grid, wide cards",
        text: "font size, font, fonts, bigger text, larger text, small text, text size, zoom, readability, letters, type size, words",
        lines: "formula rows, rows, how many lines, truncate, shorten cards, formulas on cards, lines",
        tags: "keywords, keyword, chips, labels on cards, tags, topics",
        angles: "radians, radian, degrees, degree, angle measure, pi, angles, angle units, units",
        notation: "sigma, summation, sum notation, product notation, expanded terms, sums, products, symbols",
        diagrams: "figures, figure, pictures, images, drawings, thumbnails, diagrams, graphics, illustrations",
        tools: "page tools, sidebar on the right, right column, wikipedia, print, printing, permanent link, permalink, what links here, tools",
        scroll: "scrolling, scroll, mouse wheel, wheel, trackpad, touchpad, scroll speed, too fast, too slow, speed",
        hoverLabels: "hover, hover labels, captions, tooltips, tooltip, tool tips, popups, little labels, pointer, mouse over, hints on buttons",
        layout: "a to z, alphabetical, index, list of names, list view, subject pages, layout",
        order: "sort, sorting, ordering, order, popular, most used, curated, arrange, rank",
        lessonLinks: "lesson links, section links, drawer, open cards beside, side panel, card links, links, preview, popup",
        arenaProblems: "arena problem pool, external statements, auto grading, all problems",
        mockStudy: "mock contests, mocks, recommendations, what to study, arena recommendations, mistakes, mark your mistake, practice affects arena, isolated, separate",
        setStudy: "practice sets, topic sets, card sets, recommendations, what to study, arena recommendations, mistakes, mark your mistake, practice affects arena, isolated, separate",
        studySidebars: "sidebar, side bar, navigation, drawer, hide menu, learn, practice, arena, more space",
        bookRail: "textbook, book, chapter, chapters, sidebar, side bar, rail, tabs, table of contents, navigation",
        contestLists: "contest sections, contest lists, show more, show all, expanded, collapsed, folded, unfolded, contests, statistics, stats, practice problems, years",
        strategy: "spoilers, spoiler, solution, solutions, reveal, answers, answer, hide the strategy, show the strategy, how this problem works, hints",
        searchSpoilers: "spoilers, spoiler, search results, search, results, hide tags, hide formulas, solution preview, trick, give away, method, cards in search",
        "Export progress": "export data, export, save data, my data, data, backup, back up, save my progress, save, download, file, json, transfer, move to another browser, keep my lists, history, stars",
        "Import progress": "import data, import, load data, data, restore, upload, load a backup, file, json, transfer, from another browser, reset",
        commands: "commands, command, run, special random, random card, random problem, console, shortcuts"
      };
      const STOP = new Set("how do i to the a an my me of in for can change set setting settings make turn enable disable want where is are it this on off use get put way option options".split(" "));
      // Word endings fall away, so "exports" finds "export" and "printing" finds "print".
      const stem = w => w.length > 4 ? w.replace(/(ings?|ed|es|s)$/, "") : w;
      const words = t => t.toLowerCase().replace(/[^a-z0-9& ]+/g, " ").split(/\s+/).filter(Boolean).map(stem);
      const near = (a, b) => {   // one edit apart, for words of four letters or more
        if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
        let i = 0, j = 0, d = 0;
        while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
        return d + (a.length - i) + (b.length - j) <= 1;
      };
      const rows = [...$content.querySelectorAll(".settings-page .set-row")];
      const items = rows.map((r, i) => {
        const name = ((r.querySelector(".set-name") || {}).textContent || "").trim();
        const desc = ((r.querySelector(".set-desc") || {}).textContent || "").trim();
        const panel = r.closest(".set-panel"), group = panel ? ((panel.querySelector(".set-panel-title") || {}).textContent || "").replace(/for fun$/, "").trim() : "";
        const btn = r.querySelector("[data-set]"), key = btn ? btn.dataset.set : null;
        const opts = [...r.querySelectorAll("[data-set], .seg button")].map(b => b.textContent).join(" ");
        const also = ALSO[key] || ALSO[name] || "";
        r.dataset.findId = i;
        return { i, name, group, nameW: words(name), alsoW: words(also), phrases: also.toLowerCase().split(/\s*,\s*/), optW: words(opts), descW: words(desc + " " + group) };
      }).filter(it => it.name);
      // The Commands panel has no rows; it is found as one item, by its title.
      const cmd = $content.querySelector("#set-commands");
      if (cmd) {
        const i = rows.length;
        cmd.dataset.findId = i;
        items.push({ i, name: "Commands", group: "Commands", nameW: words("Commands"), alsoW: words(ALSO.commands), phrases: ALSO.commands.split(/\s*,\s*/),
          optW: [], descW: words(cmd.textContent.slice(0, 600)) });
      }
      // A setting is shown when most of the words are found, ranked by how many and how well:
      // its name first, then the everyday words for it, its options, and its description.
      const score = (it, q) => {
        const ws = words(q).filter(w => !STOP.has(w));
        if (!ws.length) return 0;
        const ql = ws.join(" ");
        let total = it.phrases.some(ph => { const p2 = words(ph).join(" "); return p2 && (p2 === ql || p2.startsWith(ql) || (" " + ql + " ").includes(" " + p2 + " ")); }) ? 30 : 0;
        if (words(it.name).join(" ").startsWith(ql)) total += 20;
        let found = 0, strong = false;
        for (const w of ws) {
          const pre = list => list.some(x => x === w) ? 2 : list.some(x => x.startsWith(w) || (w.length >= 5 && w.startsWith(x) && x.length >= 4)) ? 1.2 : list.some(x => near(w, x)) ? 0.8 : 0;
          const parts = [pre(it.nameW) * 6, pre(it.alsoW) * 5, pre(it.optW) * 3, pre(it.descW) * 1.2];
          const s = Math.max(...parts);
          if (s) { found++; total += s; if (Math.max(parts[0], parts[1], parts[2]) > 0) strong = true; }
        }
        if (!found || found * 2 < ws.length) return 0;
        if (!strong && !total) return 0;
        return total * (found / ws.length) + (strong ? 2 : 0);
      };
      let hits = [], cur = -1;
      const close = () => {
        list.hidden = true;
        box.setAttribute("aria-expanded", "false");
        box.removeAttribute("aria-activedescendant");
      };
      const highlight = () => {
        list.querySelectorAll(".set-find-opt").forEach((option, index) => {
          option.classList.toggle("is-cur", index === cur);
          option.setAttribute("aria-selected", String(index === cur));
        });
        if (cur === -1) box.removeAttribute("aria-activedescendant");
        else box.setAttribute("aria-activedescendant", "setting-option-" + cur);
      };
      const draw = () => {
        const q = box.value.trim();
        if (!q) { close(); list.innerHTML = ""; return; }
        hits = items.map(it => ({ it, s: score(it, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 7).map(x => x.it);
        cur = hits.length ? 0 : -1;
        list.innerHTML = hits.length ? hits.map((it, k) => `<button type="button" class="set-find-opt${k === cur ? " is-cur" : ""}" role="option" tabindex="-1" id="setting-option-${k}" data-find="${it.i}"><span class="set-find-name">${escapeAttr(it.name)}</span><span class="set-find-group">${escapeAttr(it.group)}</span></button>`).join("")
          : `<div class="set-find-none">No setting matches.</div>`;
        list.hidden = false;
        box.setAttribute("aria-expanded", "true");
        highlight();
      };
      const go = i => {
        const row = $content.querySelector(`[data-find-id="${i}"]`);
        close();
        if (!row) return;
        const lab = row.closest("details");
        if (lab) lab.open = true;
        const control = row.querySelector('[aria-checked="true"]') ||
          row.querySelector('button:not(:disabled), input:not([type="file"]):not(:disabled), select, a[href], summary');
        if (!control) row.tabIndex = -1;
        (control || row).focus({ preventScroll: true });
        const bar = document.querySelector(".topbar");
        const top = row.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - (window.innerHeight - row.offsetHeight) / 3;
        // The underline draws only once the page has stopped scrolling, so it is seen (owner, 2026-10-31).
        const mark = () => {
          row.classList.remove("set-found"); void row.offsetWidth; row.classList.add("set-found");
          setTimeout(() => row.classList.remove("set-found"), 2600);
        };
        const target = Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight));
        window.scrollTo({ top: target, behavior: window.AppAccessibility.scrollBehavior() });
        let last = -1, still = 0, n = 0;
        const wait = () => {
          const y = window.scrollY;
          still = Math.abs(y - last) < 1 ? still + 1 : 0;
          last = y;
          if ((still >= 3 && (Math.abs(y - target) < 2 || n > 10)) || ++n > 120) { setTimeout(mark, 60); return; }
          requestAnimationFrame(wait);
        };
        requestAnimationFrame(wait);
      };
      box.addEventListener("input", draw);
      box.addEventListener("focus", draw);
      box.addEventListener("keydown", e => {
        if (!list.hidden && e.key === "Escape") { e.preventDefault(); close(); return; }
        if (list.hidden || !hits.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          cur = (cur + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length;
          highlight();
        } else if (e.key === "Enter") { e.preventDefault(); go(hits[cur].i); }
      });
      list.addEventListener("mousedown", e => e.preventDefault());
      list.addEventListener("click", e => { const b = e.target.closest("[data-find]"); if (b) { go(+b.dataset.find); } });
      // The pointer moves the selection, so only one option is ever highlighted (owner, 2026-11-07).
      list.addEventListener("mousemove", e => {
        const b = e.target.closest(".set-find-opt"), opts = [...list.querySelectorAll(".set-find-opt")], k = opts.indexOf(b);
        if (k >= 0 && k !== cur) { cur = k; highlight(); }
      });
      box.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== box) close(); }, 120));
    })();
    // Pointing at a setting dims the preview screens it does not change.
    const $page = $content.querySelector(".settings-page"), $pv = $content.querySelector(".set-preview");
    $page.addEventListener("mouseover", e => {
      const row = e.target.closest(".set-row");
      if (row && row.dataset.pv) { $pv.dataset.focus = row.dataset.pv; if ($pv.pvReveal) $pv.pvReveal(row.dataset.pv); } else delete $pv.dataset.focus;
    });
    $page.addEventListener("mouseleave", () => { delete $pv.dataset.focus; });
  }

  // ---------- Export and import progress (Settings -> Your progress) ----------
  // Version 1 uses the same portable keys for both browser storage systems.
  const PROGRESS_FORMAT = "competition-math-reference/progress", PROGRESS_VERSION = 1;
  const PROGRESS_KEYS = ["mq-settings", "mq-lists", "mq-recent", "theme", "mq-flashcards", "mq-flashcards-prefs", "mq-quiz-misses", "mq-learn", "mq-learn2", "mq-practice-sets",
    // Practice's contest choices and mock options travel with a backup too (audit item 141).
    "mq-practice-off", "mq-mock-sources-off", "mq-mock-same-format", "mq-mock-options", activity.KEY, window.Arena.KEY];
  const studyStore = window.StudyStorage;
  const studyKeys = new Set([activity.KEY, window.Arena.KEY]);
  // The Arena results and study history sit in a database of their own. When the browser can't open it,
  // the rest is exported without them and the answer is false.
  async function exportProgress(prefix = "compmath-progress-") {
    const data = {};
    let complete = true;
    if (studyStore.enabled) try {
      const snapshot = await studyStore.snapshot();
      data[window.Arena.KEY] = snapshot.arena;
      data[activity.KEY] = snapshot.activity;
    } catch (e) { complete = false; }
    PROGRESS_KEYS.forEach(k => {
      if (studyStore.enabled && studyKeys.has(k)) return;
      const raw = localStorage.getItem(k);
      if (raw == null) return;
      try { data[k] = JSON.parse(raw); } catch (e) { data[k] = raw; }
    });
    const out = { format: PROGRESS_FORMAT, version: PROGRESS_VERSION, exported: new Date().toISOString(), data };
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = prefix + out.exported.slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    window.KeepProgress.exported();
    return complete;
  }
  // Returns a message for the reader; throws on a file that is not a progress file, or when the
  // browser will not store it. The import is all or nothing (a user's report, 2026-10-31): the
  // file is checked and every new value worked out first (lists merged on a copy), the current
  // values are kept, then everything is written; if any write fails, every key is put back as it
  // was, and the message says whether that worked. The one exception is known before anything is written:
  // Arena results and study history are left out when the browser can't open their database, `skipped`.
  function parseProgress(text) {
    const obj = JSON.parse(text);
    if (!obj || obj.format !== PROGRESS_FORMAT || !obj.data || Array.isArray(obj.data) || typeof obj.data !== "object") throw new Error("This is not a progress file exported from this app.");
    if (!(obj.version >= 1 && obj.version <= PROGRESS_VERSION)) throw new Error("This file was made by a newer version of the app (format " + obj.version + ").");
    for (const key of ["mq-learn", "mq-learn2"]) {
      if (!Object.hasOwn(obj.data, key)) continue;
      let value = obj.data[key];
      if (typeof value === "string") value = JSON.parse(value);
      obj.data[key] = window.TextbookProgress.validate(key, value);
    }
    return obj;
  }

  async function chooseProgress(obj) {
    const groups = [
      ["Textbook answers, proofs, notes, hints and reading history", ["mq-learn2"]],
      ["Answers and notes from the earlier textbooks", ["mq-learn"]],
      ["Quiz mistakes", ["mq-quiz-misses"]],
      ["Settings and theme", ["mq-settings", "theme"]],
      ["Recently viewed items", ["mq-recent"]],
      ["Flashcard schedules and preferences", ["mq-flashcards", "mq-flashcards-prefs"]],
      ["Practice and mock contest preferences", ["mq-practice-off", "mq-mock-sources-off", "mq-mock-same-format", "mq-mock-options"]],
      ["Lists", ["mq-lists"], true],
      ["Practice sets", ["mq-practice-sets"], true],
      ["Study history and Arena results", [activity.KEY, window.Arena.KEY], true]
    ];
    const choices = groups.flatMap(([name, keys, merge], id) => {
      const present = keys.filter(k => obj.data[k] != null);
      if (!present.length) return [];
      const replace = !merge && present.some(k => localStorage.getItem(k) !== null);
      const protect = replace && keys.some(k => k === "mq-learn" || k === "mq-learn2");
      return [{ id, label: (merge ? "Merge " : replace ? "Replace " : "Restore ") + name,
        checked: !protect }];
    });
    if (!choices.length) throw new Error("This file holds no progress to import.");
    const selected = await app.appConfirm({ title: "Import progress?", ok: "Import", danger: true, choices,
      text: "Replacing a category can erase newer work. Leave it unchecked to keep your current copy. Your browser will download a recovery file before import." });
    if (!selected) return null;
    const keys = selected.flatMap(id => groups[id][1]);
    await exportProgress("compmath-before-import-");
    return { ...obj, data: Object.fromEntries(keys.filter(k => obj.data[k] != null).map(k => [k, obj.data[k]])) };
  }
  async function importProgress(obj) {
    const d = obj.data;
    // 1. Stage every value to write.
    const staged = {};
    PROGRESS_KEYS.forEach(k => {
      if (!(k in d) || k === "mq-lists" || k === "mq-practice-sets" || k === activity.KEY || k === window.Arena.KEY || d[k] == null) return;
      staged[k] = typeof d[k] === "string" ? d[k] : JSON.stringify(d[k]);
    });
    let hasStudyData = studyStore.enabled && [...studyKeys].some(key => d[key] != null), skipped = false;
    if (hasStudyData) try { await studyStore.snapshot(); } catch (e) { hasStudyData = false; skipped = true; }
    if (!studyStore.enabled && d[window.Arena.KEY] != null)
      staged[window.Arena.KEY] = JSON.stringify(window.Arena.merge(await window.Arena.read(), d[window.Arena.KEY]));
    if (!studyStore.enabled && d[activity.KEY] != null) {
      const ownActivity = JSON.parse(localStorage.getItem(activity.KEY) || "null");
      staged[activity.KEY] = JSON.stringify(activity.merge(ownActivity, d[activity.KEY]));
    }
    const inc = d["mq-lists"];
    if (inc && Array.isArray(inc.items)) {
      pullLists();
      const merged = JSON.parse(JSON.stringify(app.lists));   // a copy: the lists in use stay as they are until the import succeeds
      inc.items.forEach(l => {
        if (!l || typeof l.id !== "string" || !Array.isArray(l.ids)) return;
        const ids = l.ids.filter(x => typeof x === "string");
        const mine = merged.items.find(m => m.id === l.id);
        // A list's grouping comes along: its custom sections (shown or set aside) and its
        // automatic grouping. A list already here keeps its own; one with none takes the file's
        // (owner, 2026-11-08), so restoring a backup onto a device with the list loses nothing.
        const sections = key => Array.isArray(l[key]) ? l[key].filter(sec => sec && Array.isArray(sec.ids)).map(sec => ({
          title: String(sec.title || "").slice(0, 80), note: String(sec.note || "").slice(0, 2000),
          ids: [...new Set(sec.ids.filter(id => typeof id === "string" && ids.includes(id)))] })) : null;
        const takeGrouping = item => {
          const has = key => Array.isArray(item[key]) && item[key].length;
          if (!has("customSections") && !has("customOff")) {
            for (const key of ["customSections", "customOff"]) { const v = sections(key); if (v) item[key] = v; }
          }
          if (!Array.isArray(item.groupedIds) && !has("customSections") && Array.isArray(l.groupedIds)) item.groupedIds = ids.filter(id => l.groupedIds.includes(id));
        };
        if (mine) {
          ids.forEach(id => { if (mine.ids.indexOf(id) === -1) mine.ids.push(id); });
          if (!mine.blurb && typeof l.blurb === "string" && !mine.builtin) mine.blurb = l.blurb;
          takeGrouping(mine);
        }
        else {
          const item = { id: l.id, name: String(l.name || "Imported list"), ids };
          if (typeof l.blurb === "string") item.blurb = l.blurb;
          takeGrouping(item);
          merged.items.push(item);
        }
      });
      staged["mq-lists"] = JSON.stringify(merged);
    }
    if (d["mq-practice-sets"] != null) {
      const incoming = app.practiceSessions.read({ getItem: () => JSON.stringify(d["mq-practice-sets"]) });
      const merged = new Map(app.practiceSessions.read(localStorage).map(s => [s.id, s]));
      for (const set of incoming) if (!merged.has(set.id) || set.updated > merged.get(set.id).updated) merged.set(set.id, set);
      // Sets this version can't read, here or in the file, come along as they are, as when a set is saved.
      const own = JSON.parse(localStorage.getItem("mq-practice-sets") || "[]"), unread = new Map();
      for (const set of own.concat(d["mq-practice-sets"])) {
        const id = set && typeof set.id === "string" ? set.id : null, key = id || JSON.stringify(set);
        if (set && !merged.has(id) && !unread.has(key)) unread.set(key, set);
      }
      staged["mq-practice-sets"] = JSON.stringify([...merged.values(), ...unread.values()]);
    }
    const keys = Object.keys(staged);
    if (!keys.length && skipped) throw new Error("Your browser could not open the storage for Arena results and study history, so nothing was imported. Reload the page and try again.");
    if (!keys.length && !hasStudyData) throw new Error("This file holds no progress to import.");
    // 2. Keep what is there now.
    const before = {};
    try { keys.forEach(k => { before[k] = localStorage.getItem(k); }); }
    catch (e) { throw new Error("This browser is blocking storage, so nothing was imported. Your progress is unchanged."); }
    // 3. Write everything; on a failure, put every key back.
    try {
      keys.forEach(k => localStorage.setItem(k, staged[k]));
      if (hasStudyData) await studyStore.restore(d[window.Arena.KEY], d[activity.KEY]);
    } catch (e) {
      let restored = true;
      keys.forEach(k => {
        try { if (before[k] == null) localStorage.removeItem(k); else localStorage.setItem(k, before[k]); }
        catch (e2) { restored = false; }
      });
      throw new Error(restored
        ? "The import failed. Your previous progress was kept. " + e.message
        : "The import stopped partway and your previous progress could not be fully put back. Export what you have now before trying again.");
    }
    return { skipped, message: "Imported progress from " + (obj.exported ? String(obj.exported).slice(0, 10) : "the file") + ". Reloading\u2026" };
  }
  function wireProgressPanel() {
    const ex = $content.querySelector(".progress-export"), im = $content.querySelector(".progress-import");
    const file = $content.querySelector(".progress-file"), msg = $content.querySelector(".progress-msg");
    if (!ex || !im) return;
    const say = t => { msg.hidden = false; msg.textContent = t; };
    // What this browser does with progress, and when a copy was last exported.
    const showKept = async () => {
      const line = $content.querySelector(".progress-kept"), safe = await window.KeepProgress.safe(), last = window.KeepProgress.lastExport();
      line.textContent = (safe ? "This browser has agreed to keep your progress."
        : "This browser may clear your progress if you stay away for a while or it runs out of space, so export a copy now and then.")
        + (last ? " Last exported " + new Date(last).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) + "." : "");
      line.hidden = false;
    };
    showKept();
    ex.addEventListener("click", async () => { try {
      say(await exportProgress() ? "Exported." : "Exported, but without Arena results and study history: your browser could not open their storage. Reload the page and export again to include them.");
      showKept();
    } catch (e) { say("Export failed: " + e.message); } });
    im.addEventListener("click", () => file.click());
    file.addEventListener("change", async () => {
      const f = file.files && file.files[0];
      if (!f) return;
      im.disabled = true;
      try {
        const selected = await chooseProgress(parseProgress(await f.text()));
        if (!selected) return;
        const { message, skipped } = await importProgress(selected);
        say(message);
        if (skipped) {
          await app.appConfirm({ title: "Imported without Arena results", ok: "Reload",
            text: "Everything else was imported. Your browser could not open the storage for Arena results and study history. After the page reloads, import the same file again and choose only that part." });
          location.reload();
        } else setTimeout(() => location.reload(), 800);
      } catch (e) {
        say(e instanceof SyntaxError ? "That file is not valid JSON." : e.message);
      } finally {
        file.value = "";
        im.disabled = false;
      }
    });
  }

  // ---------- Settings preview ----------
  // Beside the settings, when the window is wide enough, three small screens drawn with the
  // real card and page markup, so every setting shows its effect as it is changed: cards while
  // browsing, a card's own page, and a subject page. Each is laid out at a laptop's content
  // width and scaled down to fit, so card size changes how many cards fit across exactly as
  // it does in the app.
  const PV_W = 1100, PV_H = 640, PV_MEDIA = "(min-width: 1280px)";
  const PV_ALL = "browse page subject space contests lesson problem search arena";
  let pvStart = 0;   // the first screen of the preview set shown, kept while Settings re-draws
  // Chosen so every setting changes something: four formula rows (Formula lines), an
  // angle in the first row (Angles on cards) and figures (Figures on cards); the card page has a sum
  // (Notation). tools/check-settings-preview.cjs presses every option and sees that it does.
  // No card here is also the card-page screen's card (owner, 2026-10-31: no screen repeats another).
  const PV_CARDS = ["concyclicity-tests", "stars-and-bars", "linear-recurrence", "power-of-a-point"];
  const PV_PAGE = "hockey-stick", PV_SUBJECT = "number-theory", PV_PROBLEM = "2025 AMC 10A, Problem 9";
  let pvResize = null;
  // A screen may be laid out wider than the others (the subject page carries the sidebar too),
  // keeping the same proportions, so all three frames are the same size.
  function pvScreen(key, label, inner, w) {
    const space = { problem: "practice", search: "practice", space: "practice", lesson: "learn", arena: "arena" }[key] || "formulas";
    return `<figure class="pv-screen" data-pv="${key}"><div class="pv-frame"><div class="pv-inner" data-space="${space}" style="--space:var(--c-${space});--space-soft:var(--cs-${space})"${w ? ` data-w="${w}"` : ""}>${inner}</div></div><figcaption class="pv-label">${label}</figcaption></figure>`;
  }
  function pvBrowseHtml() {
    const cards = PV_CARDS.map(id => BY_ID[id]).filter(Boolean);
    return `<div class="cards">${cards.map(e => cardHtml(e, true, null)).join("")}</div>`;
  }
  // The card page as the page itself draws it (owner, 2026-12-14: previews match the real
  // screens): its back link, title row with the star, add-to-list and Copy buttons, the formula,
  // the lead box, the summary, the figures and the explanation. The tags sit along the frame's
  // foot, so Keyword tags shows however long the page is.
  function pvPageHtml() {
    const entry = BY_ID[PV_PAGE];
    if (!entry) return "";
    const f = entry.formula, panels = (window.MATH_DIAGRAMS || {})[f.id] || [];
    const page = `<div class="detail" data-angles>
        <div class="back-row"><a class="back-link">${uiIcon("arrow-left")} Back to ${entry.section.title}</a></div>
        <p class="detail-crumb">${entry.section.title} ${uiIcon("chevron-right")} ${entry.subsection.title}</p>
        <div class="detail-head"><h1 class="card-name">${f.name}</h1><div class="card-meta detail-meta">${kindBadgeHtml(f)}${impBadgeHtml(f)}</div>
          <span class="detail-actions">${starBtnHtml(f.id)}${addListBtnHtml(f.id)}${f.latex ? `<button class="copy-btn">Copy LaTeX</button>` : ""}</span></div>
        ${f.latex ? `<div class="formula-display detail-formula" data-latex="${escapeAttr(latexFor(f))}"></div>` : ""}
        ${leadBoxHtml(f)}
        <p class="card-desc detail-summary">${linkifyCards(f.descriptionLinked || f.description)}</p>
        ${panels.length ? `<div class="detail-diagrams dd-${Math.min(panels.length, 3)}">${panels.map(d => `<div class="diagram detail-diagram">${d}</div>`).join("")}</div>` : ""}
        ${cardExplanationHtml(entry, cardSections(entry))}
      </div>
      ${state.tags ? `<div class="pv-foot detail"><div class="detail-body"><h4>Tags</h4></div>${tagRowHtml(f, null, entry.topics)}</div>` : ""}`;
    return state.tools === "on" ? `<div class="detail-with-tools"><div>${page}</div>${pageToolsHtml(entry)}</div>` : page;
  }
  // A problem page's "How this problem works" box, as the Practice setting shows it.
  // A textbook page, for "Card links in textbooks", drawn by the page's own code: with "Opens beside
  // the page" a card is open in the drawer; with "Opens its page" the text keeps the whole width.
  const PV_SECTION = Textbooks.parse("#/learn/combinatorics-2/c2.5/1");
  function pvLessonHtml() {
    if (Textbooks.needs(PV_SECTION).length) return "";
    return Textbooks.previewHtml(PV_SECTION, state.lessonLinks === "drawer" ? app.learnDrawerInnerHtml("recursive-counting") : "");
  }

  // A card's practice problems, folded or open as the Contest lists setting says.
  const PV_CONTESTS = "angle-bisector-theorem";
  function pvContestsHtml() {
    const e = BY_ID[PV_CONTESTS];
    return e ? `<div class="detail"><div class="detail-head"><h2 class="card-name">${e.formula.name}</h2></div><div class="detail-body">${contestHtml(e.formula)}</div></div>` : "";
  }

  // Search results, for "Problem results in search": three problems of one paper as search
  // lists them, with or without their cards and strategy.
  const PV_SEARCH = "2026 AMC 10A";
  function pvSearchHtml() {
    const ps = app.PROBLEM_DB.filter(p => p.cname === PV_SEARCH.slice(5) && p.year === +PV_SEARCH.slice(0, 4) && p.strategy && p.cards.length).slice(0, 3);
    return ps.length ? `<h1 class="results-meta"><strong>${ps.length}</strong> results for &ldquo;<strong>${PV_SEARCH}</strong>&rdquo; <span class="rm-kinds">${ps.length} problems</span></h1>
      <div class="cards search-results">${ps.map(app.problemResultHtml).join("")}</div>` : "";
  }
  // Practice's own page, for "Study sidebars": its section navigation beside it, drawn with the
  // sidebar's markup, or the page alone at full width.
  function pvSpaceHtml() {
    const page = spaceHeadHtml("practice") + SPACE_SECTIONS.practice.slice(0, 3).map(([, title], i) => `<section class="sh-section"><h3>${title}</h3>${i ? "" : `<p class="practice-panel-intro">Choose a topic to build an untimed set. Broader topics include all their subtopics.</p>`}</section>`).join("");
    if (state.studySidebars === "hide") return page;
    const side = `<div class="sidebar pv-side"><div class="nav-group open" data-group="practice">
        <div class="nav-space-head"><span class="nsh-label">${SPACES.practice.label}</span><button type="button" class="nsh-info" tabindex="-1">${uiIcon("info")}</button><span class="nsh-ask">${SPACES.practice.ask}</span></div>
        <div class="nav-group-body"><div class="nav-group-inner"><div class="nav-section nav-home-section open">
          <button type="button" class="nav-section-btn nav-space-toggle active"><span>${SPACES.practice.label}</span>${uiIcon("chevron-right")}</button>
          <div class="nav-subs"><div class="nav-subs-inner">${SPACE_SECTIONS.practice.map(([, title]) => `<a class="nav-sub-link nav-space-link">${title}</a>`).join("")}</div></div>
        </div></div></div>
      </div></div>`;
    return `<div class="pv-shell">${side}<div class="pv-main">${page}</div></div>`;
  }
  // Arena, for its problem pool and the two recommendation settings: what it recommends after one missed
  // problem each in Arena, a mock contest and a practice set, each marked as a concept not known, as the
  // page itself works it out, and a question, read in the app or in the original paper.
  const PV_MISSED = { arena: "2024-amc-10a-9", mock: "2023-amc-10a-13", topic: "2022-amc-10a-7" };
  const PV_ARENA_TEXT = "2024-amc-10a-3", PV_ARENA_PAPER = "2026-mathcounts-state-sprint-20";
  const pvArenaProblem = () => app.PROBLEM_BY_SLUG[state.arenaProblems === "all" ? PV_ARENA_PAPER : PV_ARENA_TEXT];
  function pvArenaHtml() {
    const p = pvArenaProblem();
    if (!window.ArenaView || !p) return "";
    const history = Object.entries(PV_MISSED).map(([kind, item], i) => ({ id: "preview-" + kind, source: kind === "arena" ? "arena" : "practice",
      setKind: kind, type: "attempt", kind: "problem", item, session: "preview", reviewNumber: 1, outcome: "incorrect", mistakes: ["concept"], at: Date.now() - (i + 1) * 36e5 }));
    return window.ArenaView.settingsPreview(app.arenaContext(), history, p, state.arenaProblems === "all");
  }
  function pvProblemHtml() {
    const p = app.PROBLEM_DB.find(x => x.ref === PV_PROBLEM);
    return p ? app.problemDetailHtml(p, true) : "";
  }

  // The subject page beside its sidebar, drawn with the sidebar's own markup, so density shows
  // in the navigation as well as in the page.
  function pvSidebarHtml(active) {
    const rows = SECTIONS.filter(sc => bookOf(sc) === "formulas").map(sc => `
      <div class="nav-section${sc.id === active ? " open" : ""}">
        <button class="nav-section-btn${sc.id === active ? " active" : ""}"><span>${sc.title}</span><span class="nav-count">${sectionCount(sc)}</span></button>
        <div class="nav-subs"><div class="nav-subs-inner">${sc.subsections.map((sub, i) => `<a class="nav-sub-link${sc.id === active && i === 0 ? " active" : ""}">${sub.title}</a>`).join("")}</div></div>
      </div>`).join("");
    return `<div class="sidebar pv-side"><div class="nav-group open" data-group="formulas">
        <div class="nav-space-head"><span class="nsh-label">${SPACES.formulas.label}</span><button type="button" class="nsh-info" tabindex="-1">${uiIcon("info")}</button><span class="nsh-ask">${SPACES.formulas.ask}</span></div>
        <div class="nav-group-body"><div class="nav-group-inner">${rows}</div></div>
      </div></div>`;
  }
  function pvSubjectHtml() {
    return `<div class="pv-shell">${pvSidebarHtml(PV_SUBJECT)}<div class="pv-main">${pvSubjectBody()}</div></div>`;
  }
  function pvSubjectBody() {
    const section = SECTIONS.find(sc => sc.id === PV_SUBJECT);
    if (!section) return "";
    // The page's own header, and in the index layout its row of letters, as the page draws them.
    const head = sectionHeaderHtml(section, bySubject(section) ? 0 : null);
    if (state.layout === "wiki") {
      const names = [];
      section.subsections.forEach(sub => sub.formulas.forEach(f => names.push(f)));
      names.sort((a, b) => a.name.localeCompare(b.name));
      const buckets = new Map();
      names.forEach(f => { const k = alphaKey(f.name); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(f); });
      const keys = [...buckets.keys()].sort((a, b) => a === "#" ? -1 : b === "#" ? 1 : a.localeCompare(b));
      return head + `<nav class="letter-jump wiki-jump">${keys.map(k => `<button type="button">${k}</button>`).join("")}</nav>` +
        keys.slice(0, 6).map(k => `<section class="wiki-letter"><h3>${k}</h3><ul class="wiki-list">${buckets.get(k).map(f => `<li><a>${f.name}</a></li>`).join("")}</ul></section>`).join("");
    }
    return head + subjectGroups(section, bySubject(section) ? 0 : null).slice(0, 2).map(g => `
      <section class="subsection grp"><h3 class="grp-title">${g.title}<span class="grp-n">${g.entries.length}</span></h3>
        ${g.blurb ? `<p class="grp-blurb">${g.blurb}</p>` : ""}
        <div class="cards">${g.entries.slice(0, 4).map(e => cardHtml(e, false, null)).join("")}</div></section>`).join("");
  }
  function fillSettingsPreview() {
    const aside = $content.querySelector(".set-preview");
    if (!aside || !window.matchMedia(PV_MEDIA).matches) return;
    // Three screens at a time, large enough to read, with an arrow on each side that turns to a whole
    // new set of them (owner, 2026-10-31 and 2026-12-24); pointing at a setting brings the
    // set with the screen it changes into view.
    aside.innerHTML = `<div class="pv-title">Preview</div>
      <button type="button" class="pv-nav pv-prev" aria-label="Earlier previews">${uiIcon("chevron-left")}</button>
      <div class="pv-track" inert>` +
      pvScreen("browse", "Cards while browsing", pvBrowseHtml()) +
      pvScreen("page", "A card&rsquo;s page", pvPageHtml()) +
      pvScreen("subject", "A subject page", pvSubjectHtml(), PV_W + 260) +
      pvScreen("space", "Practice&rsquo;s page", pvSpaceHtml(), state.studySidebars === "hide" ? 0 : PV_W + 260) +
      pvScreen("contests", "A card&rsquo;s practice problems", pvContestsHtml()) +
      pvScreen("lesson", "A textbook page", pvLessonHtml(), PV_W + 260) +
      pvScreen("problem", "A problem page", pvProblemHtml()) +
      pvScreen("search", "Problems in search results", pvSearchHtml()) +
      pvScreen("arena", "Arena", pvArenaHtml()) +
      `</div>
      <button type="button" class="pv-nav pv-next" aria-label="More previews">${uiIcon("chevron-right")}</button>`;
    const SHOW = 3, screens = [...aside.querySelectorAll(".pv-screen")];
    let start = pvStart, ready = false;
    // A formula is fitted to its box when its screen first shows, since a hidden one has no size.
    const fitShown = () => screens.forEach(sc => {
      if (!ready || sc.hidden || sc.dataset.fitted) return;
      sc.dataset.fitted = "1";
      fitBatch([...sc.querySelectorAll(".card .formula-display[data-latex], .lp-preview .formula-display[data-latex]")]);
    });
    const showFrom = k => {
      const page = Math.floor(Math.max(0, Math.min(screens.length - 1, k)) / SHOW);
      start = pvStart = page * SHOW;
      screens.forEach((sc, i) => { sc.hidden = i < start || i >= start + SHOW; });
      aside.querySelector(".pv-prev").disabled = start === 0;
      aside.querySelector(".pv-next").disabled = start + SHOW >= screens.length;
      fitShown();
    };
    aside.querySelector(".pv-prev").addEventListener("click", () => showFrom(start - SHOW));
    aside.querySelector(".pv-next").addEventListener("click", () => showFrom(start + SHOW));
    aside.pvReveal = keys => {
      const want = String(keys || "").split(/\s+/).filter(Boolean);
      if (!want.length || screens.some((sc, i) => !sc.hidden && want.includes(sc.dataset.pv))) return;
      const i = screens.findIndex(sc => want.includes(sc.dataset.pv));
      if (i >= 0) showFrom(i);
    };
    // Hover captions: the star's own caption, as it shows when the pointer rests on it.
    const star = aside.querySelector('[data-pv="page"] .star-btn');
    if (star && state.hoverLabels === "on") star.insertAdjacentHTML("afterend", `<span class="app-tip">${star.title}</span>`);
    showFrom(pvStart);   // a setting changed re-draws the page; the preview stays where it was
    renderMath(aside);
    // Lay the panel out from what is left of the window right of the settings: the screens are
    // as large as three of them fit in the panel's height (and the space allows), and the
    // dividing line sits midway between the settings and the screens, which sit midway between
    // the line and the window's edge. The panel starts below the top bar.
    const scale = () => {
      if (!aside.isConnected) return;
      const bar = document.querySelector(".topbar"), page = $content.querySelector(".settings-page");
      aside.style.setProperty("--pv-top", (bar ? bar.getBoundingClientRect().bottom : 0) + "px");
      const frames = [...aside.querySelectorAll(".pv-frame")];
      const cs = getComputedStyle(aside);
      const nScreens = Math.min(SHOW, frames.length);
      let fixed = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.rowGap || 0) * nScreens;
      fixed += aside.querySelector(".pv-title").offsetHeight;
      const label = aside.querySelector(".pv-screen:not([hidden]) .pv-label");
      fixed += nScreens * ((label ? label.offsetHeight : 17) + 5);
      // The screens and their two arrows form one block of a comfortable size at the right of
      // the window, and the dividing line sits midway between the settings and that block, so it
      // is close to neither (owner, 2026-10-31).
      const right = page ? page.getBoundingClientRect().right : 0;
      const vw = document.documentElement.clientWidth, EDGE = 28, ARROW = 30, GAP = 14, MIN_SPACE = 48;
      const room = vw - right - EDGE - 2 * (ARROW + GAP) - 2 * MIN_SPACE;
      let w = Math.min(520, (aside.clientHeight - fixed) / nScreens * PV_W / PV_H, room);
      w = Math.max(120, w);
      const blockLeft = vw - EDGE - (w + 2 * (ARROW + GAP));
      const line = Math.round((right + blockLeft) / 2);
      aside.style.setProperty("--pv-left", line + "px");
      aside.style.paddingLeft = (blockLeft - line + ARROW + GAP) + "px";
      aside.style.paddingRight = (EDGE + ARROW + GAP) + "px";
      aside.querySelector(".pv-prev").style.left = (blockLeft - line) + "px";
      aside.querySelector(".pv-next").style.right = EDGE + "px";
      frames.forEach(fr => {
        const inner = fr.firstElementChild, iw = +inner.dataset.w || PV_W;
        fr.style.width = w + "px";
        fr.style.height = (w * PV_H / PV_W) + "px";
        inner.style.width = iw + "px";
        inner.style.height = (iw * PV_H / PV_W) + "px";
        inner.style.transform = `scale(${w / iw})`;
      });
    };
    scale();
    ready = true;
    fitShown();
    // The problem screen's statement and solution load as on the page itself.
    const pvp = app.PROBLEM_DB.find(x => x.ref === PV_PROBLEM);
    if (pvp) { if (app.hasProblemStatement(pvp)) app.showStatement(pvp, ".pv-st"); if (app.SOLUTION_YEARS.has(String(pvp.year))) app.showSolution(pvp, ".pv-sol"); }
    const arenaProblem = pvArenaProblem();
    if (arenaProblem && app.hasProblemStatement(arenaProblem)) app.showStatement(arenaProblem, '.set-preview .arena-st', true, true);
    if (pvResize) window.removeEventListener("resize", pvResize);
    pvResize = scale;
    window.addEventListener("resize", pvResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scale);
  }
  // Widening the window past the breakpoint fills the preview in.
  window.matchMedia(PV_MEDIA).addEventListener("change", e => {
    if (e.matches && getRoute().type === "settings") fillSettingsPreview();
  });

  return {
    renderSettingsPage, studyStore, PV_PROBLEM, PV_SECTION
  };
};
