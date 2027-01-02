// Competition Math Reference — navigation, rendering, tag-based search, filters, sorting.
(function () {
  if (!window.MATH_SECTIONS?.length || !window.Textbooks || !window.MATH_TEXTBOOK_SUMMARY || !window.AppAccessibility || !window.AppIcons || !window.ProblemDifficulty) return;
  // What the areas kept in their own files (js/*.js called with `app`) use from this one.
  const app = {
    get $content() { return $content; },
    get $search() { return $search; },
    get ABBREV() { return ABBREV; },
    get activity() { return activity; },
    get addListBtnHtml() { return addListBtnHtml; },
    get ALL() { return ALL; },
    get alphaKey() { return alphaKey; },
    get ANGLE_MODES() { return ANGLE_MODES; },
    get appConfirm() { return appConfirm; },
    get arenaContext() { return arenaContext; },
    get appDialog() { return appDialog; },
    get applyLayout() { return applyLayout; },
    get applyTheme() { return applyTheme; },
    get archiveStatement() { return archiveStatement; },
    get backFromLearn() { return backFromLearn; },
    get backFromProblem() { return backFromProblem; },
    get BOOK_RAIL_MODES() { return BOOK_RAIL_MODES; },
    get bookMatches() { return bookMatches; },
    get bookOf() { return bookOf; },
    get browseKey() { return browseKey; }, set browseKey(value) { browseKey = value; },
    get browseOpen() { return browseOpen; }, set browseOpen(value) { browseOpen = value; },
    get browseOrder() { return browseOrder; },
    get BUILTIN_BY_ID() { return BUILTIN_BY_ID; },
    get BUILTIN_LISTS() { return BUILTIN_LISTS; },
    get BY_ID() { return BY_ID; },
    get bySubject() { return bySubject; },
    get cardExplanationHtml() { return cardExplanationHtml; },
    get cardHtml() { return cardHtml; },
    get cardLeadHtml() { return cardLeadHtml; },
    get cardPracticeLink() { return cardPracticeLink; },
    get cardSections() { return cardSections; },
    get cardTextLink() { return cardTextLink; },
    get chainInnerHtml() { return chainInnerHtml; },
    get clearSearch() { return clearSearch; },
    get commandListHtml() { return commandListHtml; },
    get CONTEST_LIST_MODES() { return CONTEST_LIST_MODES; },
    get CONTEST_TREE() { return CONTEST_TREE; },
    get contestAliasWords() { return contestAliasWords; },
    get contestHtml() { return contestHtml; },
    get contestKey() { return contestKey; },
    get contestMatches() { return contestMatches; },
    get contestSearchWords() { return contestSearchWords; },
    get contestWordScorer() { return contestWordScorer; },
    get correctToken() { return correctToken; },
    get CT_YEARS() { return CT_YEARS; },
    get ctGroupsOf() { return ctGroupsOf; },
    get ctYearsOpen() { return ctYearsOpen; },
    get themeChoice() { return themeChoice; },
    get DB_TREE() { return DB_TREE; },
    get DENSITIES() { return DENSITIES; },
    get detailBodyHtml() { return detailBodyHtml; },
    get DIAGRAM_MODES() { return DIAGRAM_MODES; },
    get DIFFS() { return DIFFS; },
    get ELO_BIN() { return ELO_BIN; },
    get ELO_HI() { return ELO_HI; },
    get ELO_LO() { return ELO_LO; },
    get escapeAttr() { return escapeAttr; },
    get FAM_BY_SLUG() { return FAM_BY_SLUG; },
    get famCount() { return famCount; },
    get famDot() { return famDot; },
    get FAMILIES() { return FAMILIES; },
    get famSlug() { return famSlug; },
    get fillContestProblemRows() { return fillContestProblemRows; },
    get firstSentences() { return firstSentences; },
    get fitBatch() { return fitBatch; },
    get fitCardFormulas() { return fitCardFormulas; },
    get fitGeSide() { return fitGeSide; },
    get fitInlineMath() { return fitInlineMath; },
    get FORMULA_LINES() { return FORMULA_LINES; },
    get getList() { return getList; },
    get getRoute() { return getRoute; },
    get goHash() { return goHash; },
    get GRID_SENTENCES() { return GRID_SENTENCES; },
    get groupEdit() { return groupEdit; }, set groupEdit(value) { groupEdit = value; },
    get hasMockAnswer() { return hasMockAnswer; },
    get hasProblemStatement() { return hasProblemStatement; },
    get hideCardPreview() { return hideCardPreview; },
    get HOVER_LABEL_MODES() { return HOVER_LABEL_MODES; },
    get impBadgeHtml() { return impBadgeHtml; },
    get inlineStudyLinks() { return inlineStudyLinks; },
    get isConverted() { return isConverted; },
    get kindBadgeHtml() { return kindBadgeHtml; },
    get kindOf() { return kindOf; },
    get latexFor() { return latexFor; },
    get LAYOUTS() { return LAYOUTS; },
    get leadBoxHtml() { return leadBoxHtml; },
    get learnDrawerInnerHtml() { return learnDrawerInnerHtml; },
    get LESSON_LINK_MODES() { return LESSON_LINK_MODES; },
    get lessonForCard() { return lessonForCard; },
    get lessonForTopic() { return lessonForTopic; },
    get problemVolume() { return problemVolume; },
    get levBounded() { return levBounded; },
    get linkifyCards() { return linkifyCards; },
    get LIST_KINDS() { return LIST_KINDS; },
    get listDescriptionHtml() { return listDescriptionHtml; },
    get listGlyph() { return listGlyph; },
    get lists() { return lists; },
    get liveCount() { return liveCount; },
    get liveIds() { return liveIds; },
    get loadProblems() { return loadProblems; },
    get loadStatements() { return loadStatements; },
    get mathHtml() { return mathHtml; },
    get MERGED_IDS() { return MERGED_IDS; },
    get mockClockInterval() { return mockClockInterval; }, set mockClockInterval(value) { mockClockInterval = value; },
    get mockPaperCatalog() { return mockPaperCatalog; }, set mockPaperCatalog(value) { mockPaperCatalog = value; },
    get NOTATIONS() { return NOTATIONS; },
    get noteRecent() { return noteRecent; },
    get openSearch() { return openSearch; },
    get ORDERS() { return ORDERS; },
    get ordinal() { return ordinal; },
    get pageToolsHtml() { return pageToolsHtml; },
    get paperHref() { return paperHref; },
    get paperKey() { return paperKey; },
    get paperSlug() { return paperSlug; },
    get pastPaperCatalog() { return pastPaperCatalog; }, set pastPaperCatalog(value) { pastPaperCatalog = value; },
    get pastPapers() { return pastPapers; },
    get practiceConceptMode() { return practiceConceptMode; }, set practiceConceptMode(value) { practiceConceptMode = value; },
    get practiceEligible() { return practiceEligible; },
    get practiceSaveFailed() { return practiceSaveFailed; }, set practiceSaveFailed(value) { practiceSaveFailed = value; },
    get practiceSaveTimer() { return practiceSaveTimer; }, set practiceSaveTimer(value) { practiceSaveTimer = value; },
    get practiceSessions() { return practiceSessions; },
    get PROBLEM_BY_SLUG() { return PROBLEM_BY_SLUG; },
    get PROBLEM_DB() { return PROBLEM_DB; },
    get problemCatalog() { return problemCatalog; },
    get problemCount() { return problemCount; },
    get problemDetailHtml() { return problemDetailHtml; },
    get problemDifficulty() { return problemDifficulty; },
    get problemResultHtml() { return problemResultHtml; },
    get PROBLEMS_BY_CARD() { return PROBLEMS_BY_CARD; },
    get problemSourceLabel() { return problemSourceLabel; },
    get problemsReady() { return problemsReady; },
    get pullLists() { return pullLists; },
    get quantile() { return quantile; },
    get RATED_FAMS() { return RATED_FAMS; },
    get readRecent() { return readRecent; },
    get recentRowsHtml() { return recentRowsHtml; },
    get refInGroup() { return refInGroup; },
    get refShort() { return refShort; },
    get render() { return render; },
    get renderListSurface() { return renderListSurface; },
    get renderMath() { return renderMath; },
    get toDisplayLatex() { return toDisplayLatex; },
    get renderTopicPracticeSet() { return renderTopicPracticeSet; },
    get resourceList() { return resourceList; },
    get runCommand() { return runCommand; },
    get savedStrategy() { return savedStrategy; },
    get saveLists() { return saveLists; },
    get saveSettings() { return saveSettings; },
    get SCROLL_SPEEDS() { return SCROLL_SPEEDS; },
    get searchFormulas() { return searchFormulas; },
    get sectionCount() { return sectionCount; },
    get sectionHeaderHtml() { return sectionHeaderHtml; },
    get SECTIONS() { return SECTIONS; },
    get sectionSummary() { return sectionSummary; },
    get shownIds() { return shownIds; }, set shownIds(value) { shownIds = value; },
    get showSolution() { return showSolution; },
    get showStatement() { return showStatement; },
    get SOLUTION_YEARS() { return SOLUTION_YEARS; },
    get sortEntries() { return sortEntries; },
    get SPACE_SECTIONS() { return SPACE_SECTIONS; },
    get spaceHeadHtml() { return spaceHeadHtml; },
    get SPACES() { return SPACES; },
    get spellOperators() { return spellOperators; },
    get splitLatexParts() { return splitLatexParts; },
    get starBtnHtml() { return starBtnHtml; },
    get state() { return state; },
    get statementFile() { return statementFile; },
    get stepChevron() { return stepChevron; },
    get storageFailed() { return storageFailed; },
    get STRATEGY_MODES() { return STRATEGY_MODES; },
    get strategyResetToken() { return strategyResetToken; }, set strategyResetToken(value) { strategyResetToken = value; },
    get STUDY_SIDEBAR_MODES() { return STUDY_SIDEBAR_MODES; },
    get studyLessonLink() { return studyLessonLink; },
    get SUBJECT_LABELS() { return SUBJECT_LABELS; },
    get subjectGroups() { return subjectGroups; },
    get TAG_GROUPS() { return TAG_GROUPS; },
    get tagRowHtml() { return tagRowHtml; },
    get tagText() { return tagText; },
    get TEXT_SIZES() { return TEXT_SIZES; },
    get textbookPage() { return textbookPage; },
    get textbookProblems() { return textbookProblems; },
    get TEXTBOOKS() { return TEXTBOOKS; },
    get textbookSections() { return textbookSections; },
    get tierKey() { return tierKey; },
    get toast() { return toast; },
    get TOOLS_MODES() { return TOOLS_MODES; },
    get TOPIC_NODES() { return TOPIC_NODES; },
    get TOPIC_ROOTS() { return TOPIC_ROOTS; },
    get topicHash() { return topicHash; },
    get topicHtml() { return topicHtml; },
    get topicLabel() { return topicLabel; },
    get topicPath() { return topicPath; },
    get topicPracticeLink() { return topicPracticeLink; },
    get topicPracticeSet() { return topicPracticeSet; }, set topicPracticeSet(value) { topicPracticeSet = value; },
    get topicProblems() { return topicProblems; },
    get topicProfileHtml() { return topicProfileHtml; },
    get topicProfileOpen() { return topicProfileOpen; }, set topicProfileOpen(value) { topicProfileOpen = value; },
    get topicStatsHtml() { return topicStatsHtml; },
    get uiIcon() { return uiIcon; },
    get updatePageTitle() { return updatePageTitle; },
    get wireProofToggles() { return wireProofToggles; },
    get wordsOf() { return wordsOf; },
  };   // end of app
  const SECTIONS = window.MATH_SECTIONS;
  const activity = window.LearningActivity;
  const uiIcon = window.AppIcons.svg;
  // The template lists current versioned URLs without requesting any of them.
  const { loadAsset, loadAssets, loadedAssets, assetGroups, solutionRequirements } = window.AppAssets;

  // Query-token synonyms expanded before matching against tags.
  const SYNONYMS = {
    pie: ["inclusion", "exclusion"],
    gcf: ["gcd"],
    hcf: ["gcd"],
    mod: ["modular", "modulus", "remainder"],
    prob: ["probability"],
    perm: ["permutation"],
    combo: ["combination"],
    ev: ["expected", "value"],
    quad: ["quadratic", "quadrilateral"],
    tri: ["triangle"],
    ineq: ["inequality"],
    seq: ["sequence"],
    nt: ["number", "theory"],
    circ: ["circle", "circumradius"],
    // words people type vs. words the entries use
    height: ["altitude"],
    altitude: ["height"],
    mean: ["average"],
    average: ["mean"],
    avg: ["average", "mean"],
    middle: ["midpoint", "median"],
    center: ["centroid", "circumcenter", "incenter"],
    corner: ["vertex"],
    connect: ["join", "joining", "joins"],
    join: ["connect", "connecting"],
    edge: ["side"],
    leg: ["side", "right"],
    count: ["number", "counting"],
    number: ["count"],
    way: ["count", "choose", "arrangements"],
    choose: ["combination", "binomial"],
    pick: ["choose", "combination"],
    arrange: ["permutation", "arrangement"],
    remainder: ["mod", "modular"],
    divisible: ["divides", "divisibility"],
    divisor: ["factor"],
    factor: ["divisor", "factorization"],
    zero: ["root"],
    solution: ["root", "solutions"],
    biggest: ["maximum"],
    largest: ["maximum"],
    max: ["maximum"],
    maximize: ["maximum"],
    smallest: ["minimum"],
    min: ["minimum"],
    minimize: ["minimum"],
    shortest: ["minimum", "distance"],
    distance: ["length"],
    length: ["distance"],
    speed: ["rate"],
    velocity: ["speed", "rate"],
    chance: ["probability"],
    select: ["choose", "combination"],
    row: ["line", "adjacent"],
    sqrt: ["square", "root", "radical"],
    radical: ["root"],
    sum: ["series", "total"],
    total: ["sum"],
    product: ["multiply", "prod"],
    split: ["divides", "ratio", "bisector"],
    cut: ["divide", "regions"],
    piece: ["region", "parts"],
    region: ["pieces"],
    inscribed: ["incircle", "cyclic"],
    circumscribed: ["circumcircle", "tangential"],
    shoestring: ["shoelace"],
    flip: ["coin"],
    die: ["dice"],
    spinner: ["random"],
    slope: ["line", "angle"],
    perp: ["perpendicular"],
    perpendicular: ["altitude", "normal"],
    intersect: ["intersection", "concurrent"],
    touching: ["tangent", "tangency"],
    touch: ["tangent", "tangency"],
    // recursion & sequences
    recursion: ["recurrence", "recursive", "sequence"],
    recursive: ["recurrence", "recursion"],
    recurse: ["recurrence", "recursion"],
    recurrence: ["recursion", "recursive", "sequence"],
    iterate: ["recurrence", "sequence", "iteration"],
    iterative: ["recurrence", "iteration"],
    iteration: ["recurrence", "sequence"],
    recursively: ["recurrence", "sequence"],
    term: ["sequence", "series"],
    nth: ["general", "term", "formula"],
    closedform: ["recurrence", "explicit"],
    fib: ["fibonacci", "recurrence"],
    fibonacci: ["recurrence", "binet"],
    // algebra
    poly: ["polynomial"],
    root: ["zero", "solution"],
    roots: ["zeros", "solutions"],
    solve: ["solution", "root"],
    factorise: ["factor", "factorization"],
    factorize: ["factor", "factorization"],
    expand: ["expansion", "binomial"],
    expansion: ["binomial", "expand"],
    coefficient: ["coefficients", "binomial"],
    log: ["logarithm"],
    logarithm: ["log"],
    exponent: ["power", "exponential"],
    exponential: ["exponent", "power"],
    power: ["exponent", "powers"],
    inequalities: ["inequality"],
    absolute: ["modulus", "absolutevalue"],
    complex: ["imaginary", "argand"],
    imaginary: ["complex"],
    // trig
    trig: ["trigonometry", "trigonometric"],
    trigonometry: ["trig", "sine", "cosine", "tangent"],
    sine: ["sin"],
    cosine: ["cos"],
    // geometry
    pythag: ["pythagorean", "pythagoras"],
    pythagoras: ["pythagorean"],
    pythagorean: ["pythagoras", "hypotenuse"],
    hypotenuse: ["right", "pythagorean"],
    triangle: ["triangular"],
    quadrilateral: ["quad", "cyclic"],
    polygon: ["sides", "regular"],
    hexagon: ["polygon", "regular"],
    pentagon: ["polygon", "regular"],
    diagonal: ["diagonals"],
    circle: ["circular", "arc", "chord"],
    arc: ["circle", "sector"],
    sector: ["circle", "arc"],
    reflect: ["reflection", "mirror"],
    reflection: ["reflect", "mirror", "transformation"],
    rotate: ["rotation", "transformation"],
    rotation: ["rotate", "transformation"],
    transformation: ["reflection", "rotation", "translation"],
    coordinate: ["coordinates", "cartesian"],
    coordinates: ["coordinate"],
    vector: ["vectors", "dot", "cross"],
    // number theory
    modulo: ["modular", "mod", "congruence"],
    congruence: ["modular", "mod"],
    congruent: ["modular", "mod"],
    prime: ["primes", "primality"],
    primes: ["prime"],
    coprime: ["relatively", "gcd", "totient"],
    totient: ["euler", "phi", "coprime"],
    phi: ["totient", "euler"],
    residue: ["modular", "remainder"],
    diophantine: ["integer", "solutions"],
    // counting / probability
    combinatorics: ["counting", "combination"],
    permutations: ["permutation", "arrangement"],
    combinations: ["combination", "binomial"],
    factorial: ["permutation", "combination"],
    expectation: ["expected", "value"],
    probabilities: ["probability"],
    // shapes of answers
    area: ["areas"],
    perimeter: ["circumference"],
    circumference: ["perimeter", "circle"],
    volume: ["solid"],
    ratio: ["proportion", "proportional"],
    proportion: ["ratio", "proportional"]
  };

  // Competition abbreviations → full phrase, so "PoP", "FTA", "CRT", ... resolve.
  const ABBREV = {
    pop: "power of a point",
    fta: "fundamental theorem of algebra",
    crt: "chinese remainder theorem",
    lte: "lifting the exponent",
    flt: "fermat little theorem",
    rrt: "rational root theorem",
    sfft: "simon favorite factoring trick",
    amgm: "am gm inequality",
    cs: "cauchy schwarz inequality",
    pie: "inclusion exclusion"
  };
  // Other names for a card's subject that share no telling word with it, or whose words lead elsewhere:
  // the British names of the triangle laws, and the ways to type a binomial coefficient or a factorization.
  const OTHER_NAMES = [
    [/^(?:n\s*choose\s*[kr]|n\s*c\s*[kr]|binomial coefficient)$/i, "combinations"],
    [/^n\s*p\s*[kr]$/i, "permutations"],
    [/\b(?:cosine rule|rule of cosines)\b/i, "law of cosines"],
    [/\b(?:sine rule|rule of sines)\b/i, "law of sines"],
    [/\bhighest common (?:factor|divisor)/i, "greatest common divisor"],
    [/^(?:the )?(?:area of (?:a |the )?triangle|triangle area)\b.*\b(?:3|three|all)\b.*\bsides?\b.*$/i, "heron's formula"],
    [/^([a-z])\s*(?:\^\s*2|²)\s*[-−–]\s*([a-z])\s*(?:\^\s*2|²)$/i, "difference of squares"]
  ];
  const otherName = query => OTHER_NAMES.reduce((q, [name, usual]) => q.replace(name, usual), query);

  // Grammar words dropped from queries before scoring — they carry no signal
  // and would otherwise sink descriptive searches into "partial match" mode.
  const STOPWORDS = new Set([
    "the", "an", "of", "to", "in", "on", "for", "and", "or", "is", "are", "be",
    "was", "it", "its", "as", "by", "at", "we", "you", "my", "me", "do", "does",
    "can", "could", "should", "would", "will", "how", "what", "which", "that",
    "this", "these", "those", "there", "then", "than", "when", "where", "who",
    "why", "not", "no", "if", "into", "onto", "from", "with", "within",
    "between", "about", "over", "under", "each", "every", "all", "any", "some",
    "such", "other", "using", "use", "used", "get", "gets", "find", "finding",
    "given", "relationship", "something", "thing"
  ]);

  // Importance tiers, most-used first. Filtered per section via the settings popup.
  const IMP_TIERS = ["high", "medium", "low", "lower", "lowest"];
  // Contest tiers, the default label: the first stage where a card is needed. AMC is AMC 10/12
  // problems 1 to 25, AIME Early first matters at AIME 1 to 10, AIME Late at AIME 11 to 15, and
  // Olympiad is beyond both. Later stages still use the earlier tricks; the tier says where a
  // card first matters. Importance (High, Medium, Low, Lower, Lowest) is how much a card matters inside its own subsection, whatever its tier; the two share one tag.
  const TIER_KEYS = ["amc", "aime-early", "aime-late", "olympiad"];
  const TIER_RANK = { "amc": 0, "aime-early": 1, "aime-late": 2, "olympiad": 3 };
  const tierKey = f => String(f.tier || "").toLowerCase().replace(/\s+/g, "-");
  // How a section page is laid out. "cards" is the full card grid under subsection headings;
  // "wiki" is a bare A-Z index of names, which drops subsections because the alphabet groups
  // instead. Chosen on the Settings page.
  const LAYOUTS = ["cards", "wiki"];
  // Card-face figures: "none" (the default) or "on" (every card that has a figure), drawn
  // across the card's width. A third mode, "curated" (a hand-picked set of cards), was removed
  // on 2026-10-12; a stored "curated" reads back as "on". Density and tags are booleans in spirit but kept as words so the
  // stored value reads back plainly. Notation picks the expanded form where a card offers
  // one — see latexFor().
  const DIAGRAM_MODES = ["none", "on"];
  const DENSITIES = ["comfortable", "compact", "spacious"];
  const NOTATIONS = ["sigma", "expanded"];
  const ANGLE_MODES = ["degrees", "radians"];
  const TEXT_SIZES = ["normal", "large", "larger"];
  // The theme chosen: "light" (the default), "dark", or "device", which follows the device's own.
  const THEMES = ["light", "dark", "device"], deviceDark = window.matchMedia("(prefers-color-scheme: dark)");
  let themeChoice = "light";
  try { const v = localStorage.getItem("theme"); if (THEMES.includes(v)) themeChoice = v; } catch (e) { /* ignore */ }
  // How many rows of a card's formulas a browsing card shows: 1, 2, 3, or all of them. A card's
  // own page always shows every form.
  const FORMULA_LINES = ["1", "2", "3", "all"];
  // Card order on a section page. "curated" is file order, which is how the cards were written up; "problems" puts the cards the practice problems actually use first, and only
  // falls back to the (subjective) importance tier for the cards no problem uses yet.
  const ORDERS = ["curated", "problems"];
  // A problem page's strategy and card chain: shown at once, or behind a button so the reader
  // can try the problem first (Settings -> Practice).
  const CONTEST_LIST_MODES = ["click", "show"];
  const STRATEGY_MODES = ["click", "show"];   // Click to show is the default (owner, 2026-10-31)
  // Figure captions on the browsing cards. A card's own page always shows them, since there
  // the caption is part of the explanation; on the card grid some readers want just the picture.
  const CAPTION_MODES = ["show", "hide"];
  // A card page can carry a Wikipedia-style column of page tools on the right (off by default).
  const TOOLS_MODES = ["off", "on"];
  // A card link in a textbook goes to the card's page by default (owner, 2026-11-15); opening the card
  // in the drawer beside the page is the option.
  const LESSON_LINK_MODES = ["card", "drawer"];
  const STUDY_SIDEBAR_MODES = ["hide", "show"];
  // The chapter rail beside a textbook's pages has its own setting under Learn, hidden by default
  // (owner, 2026-12-13); Study sidebars no longer touches it.
  const BOOK_RAIL_MODES = ["hide", "show"];

  // Every write to localStorage can fail -- Safari private browsing refuses outright, and
  // any browser refuses at quota. Both writers used to swallow that, so a reader could
  // build a thirty-card list, close the tab and find it gone, having been told nothing at
  // any point. Say it once per session: repeating it on every click would be worse than
  // silence. Declared as a function so the hoisting lets the savers above call it, and the
  // toast is looked up lazily because it is defined further down.
  let storageWarned = false;
  function storageFailed() {
    if (!storageWarned) {
      storageWarned = true;
      const say = () => toast("This browser is blocking storage or has none left, so lists and settings will not be saved.", 6000);
      try { say(); }
      catch (e) { setTimeout(say, 0); }   // while the app is still starting, toast() isn't ready: say it right after
    }
    return false;
  }

  // Scroll speed: how far one turn of the wheel (or swipe of a trackpad) moves a page. Normal
  // leaves the browser's own scrolling alone; the others scale each wheel step.
  const SCROLL_SPEEDS = ["normal", "slow", "fast"];
  // The small captions that pop up over a button or link: off unless turned on (owner, 2026-12-23).
  const HOVER_LABEL_MODES = ["off", "on"];
  const SCROLL_FACTOR = { normal: 1, slow: 0.6, fast: 1.6 };
  // One filter for the whole app: contest tier and importance (persisted).
  function loadSettings() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem("mq-settings") || "null"); } catch (e) {}
    const F = (s && s.filter) || {};
    const keep = (arr, allowed) => {
      const k = Array.isArray(arr) ? arr.filter(x => allowed.indexOf(x) !== -1) : [];
      return new Set(k.length ? k : allowed);
    };
    const filter = { tiers: keep(F.tiers, TIER_KEYS), importances: keep(F.importances, IMP_TIERS) };
    // "Lowest" arrived after "Lower": a saved filter that shows Lower shows Lowest too, so the
    // cards moved down a step do not vanish for people who had everything switched on.
    if (Array.isArray(F.importances) && F.importances.indexOf("lower") !== -1 && F.importances.indexOf("lowest") === -1) filter.importances.add("lowest");
    // Preferences live alongside the filter in the same store. Theme is the one
    // exception: it keeps its own localStorage key because the pre-paint script in index.html
    // has to read it before this file is even parsed.
    const P = (s && s.prefs) || {};
    const pick = (v, allowed) => allowed.indexOf(v) !== -1 ? v : allowed[0];
    return {
      filter,
      layout: pick(P.layout, LAYOUTS),
      diagrams: pick(P.diagrams === "thumb" || P.diagrams === "curated" || P.diagrams === "all" ? "on" : P.diagrams, DIAGRAM_MODES),
      density: pick(P.density, DENSITIES),
      notation: pick(P.notation, NOTATIONS),
      angles: pick(P.angles, ANGLE_MODES),
      text: pick(P.text, TEXT_SIZES),
      lines: pick(P.lines, FORMULA_LINES),
      order: pick(P.order, ORDERS),
      strategy: P.strategyChosen ? pick(P.strategy, STRATEGY_MODES) : STRATEGY_MODES[0],
      strategyChosen: !!P.strategyChosen,
      contestLists: pick(P.contestLists, CONTEST_LIST_MODES),
      captions: pick(P.captions, CAPTION_MODES),
      tools: pick(P.tools, TOOLS_MODES),
      // A stored choice counts only if it was made after the default changed (2026-11-15), so a value
      // saved merely because it was the old default gives way to the new one.
      lessonLinks: P.lessonLinksChosen ? pick(P.lessonLinks, LESSON_LINK_MODES) : LESSON_LINK_MODES[0],
      lessonLinksChosen: !!P.lessonLinksChosen,
      arenaProblems: P.arenaProblems === "all" ? "all" : "automatic",
      // Practice is a separate space by default: its results reach Arena's study recommendations
      // only when the learner turns these on (owner, 2026-11-28).
      mockStudy: P.mockStudy === "on" ? "on" : "off",
      setStudy: P.setStudy === "on" ? "on" : "off",
      // A problem's search result shows only its name, contest and year unless the learner asks for
      // its cards and strategy too, which can give the method away (owner, 2026-12-04).
      searchSpoilers: P.searchSpoilers === "on" ? "on" : "off",
      studySidebars: pick(P.studySidebars, STUDY_SIDEBAR_MODES),
      bookRail: pick(P.bookRail, BOOK_RAIL_MODES),
      cols: pick(P.cols, ["regular", "spacious"]),
      scroll: pick(P.scroll, SCROLL_SPEEDS),
      hoverLabels: pick(P.hoverLabels, HOVER_LABEL_MODES),
      tags: P.tags === false ? false : true,
      autoGroup: P.autoGroup === false ? false : true
    };
  }
  function settingsRecord() {
    return {
      filter: { tiers: [...state.filter.tiers], importances: [...state.filter.importances] },
      prefs: {
        layout: state.layout, diagrams: state.diagrams,
        density: state.density, notation: state.notation, angles: state.angles,
        text: state.text, lines: state.lines, tags: state.tags, autoGroup: state.autoGroup,
        order: state.order, captions: state.captions, cols: state.cols, scroll: state.scroll, hoverLabels: state.hoverLabels,
        tools: state.tools, contestLists: state.contestLists, strategy: state.strategy, strategyChosen: !!state.strategyChosen, lessonLinks: state.lessonLinks, lessonLinksChosen: !!state.lessonLinksChosen, studySidebars: state.studySidebars, bookRail: state.bookRail, arenaProblems: state.arenaProblems,
        mockStudy: state.mockStudy, setStudy: state.setStudy, searchSpoilers: state.searchSpoilers
      }
    };
  }
  // The settings as this tab last read or saved them: a save writes only what changed here since,
  // so a setting changed in another tab stays (js/tab-sync.js).
  let settingsBase;
  function saveSettings() {
    try {
      const ours = settingsRecord();
      let stored = null;
      try { stored = JSON.parse(localStorage.getItem("mq-settings") || "null"); } catch (e) {}
      localStorage.setItem("mq-settings", JSON.stringify(stored ? window.TabSync.mergeSettings(settingsBase, ours, stored) : ours));
      settingsBase = ours;
      return true;
    } catch (e) { return storageFailed(); }
  }
  const _loaded = loadSettings();

  const state = {
    query: "",
    filter: _loaded.filter,      // the one filter: { tiers:Set, importances:Set }
    activeSectionId: SECTIONS.length ? SECTIONS[0].id : null,
    adv: null,                   // advanced search: { sections:Set, subs:Set, topics:Set, desc:string } or null
    navCollapsed: null,          // sidebar: "sectionId:subject" of the open subject the reader folded away
    activeSub: null,             // Methods/Patterns: the one subject shown (index into subsections), or null for all
    landing: !location.hash || location.hash === "#",  // the home page, until a section is chosen
    space: "formulas",           // formulas | methods | patterns | learn | practice: which space the page belongs to
    activeTopic: null,           // Formulas: the one topic (subsection index) shown, or null for the topic tiles
    activeCluster: null,         // Methods/Patterns: the one group of the subject shown, or null for its group tiles
    layout: _loaded.layout,      // "cards" or "wiki" — how a section page is drawn
    diagrams: _loaded.diagrams,  // "none" | "on" — figures on the card face
    density: _loaded.density,    // "comfortable" | "spacious" | "compact"
    notation: _loaded.notation,  // "sigma" | "expanded"
    angles: _loaded.angles,      // "degrees" | "radians": how angle measures are written on cards
    text: _loaded.text,          // "normal" | "large"
    lines: _loaded.lines,        // "1" | "2" | "3" | "all" -- rows of a card's formulas shown while browsing
    order: _loaded.order,        // "tier" | "curated" | "problems" — card order on section pages (tier, then importance)
    captions: _loaded.captions,  // "show" | "hide" — figure captions on the browsing cards
    tools: _loaded.tools,        // "off" | "on" — the page tools column on card pages
    lessonLinks: _loaded.lessonLinks, // "drawer" | "card" — a textbook's card links open beside the page or go to the card
    studySidebars: _loaded.studySidebars,
    bookRail: _loaded.bookRail, // "hide" | "show" — the chapter rail beside a textbook's pages
    arenaProblems: _loaded.arenaProblems,
    mockStudy: _loaded.mockStudy,      // "off" | "on" — mock contests feed Arena's study recommendations
    setStudy: _loaded.setStudy,        // "off" | "on" — card and topic Practice sets do too
    searchSpoilers: _loaded.searchSpoilers, // "off" | "on" — a problem's search result lists its cards and strategy
    strategy: _loaded.strategy,  // "show" | "click" — a problem page's strategy shown, or behind a button
    strategyChosen: _loaded.strategyChosen,
    lessonLinksChosen: _loaded.lessonLinksChosen,
    contestLists: _loaded.contestLists,
    cols: _loaded.cols,          // "regular" | "spacious" — how wide the cards in a grid are
    scroll: _loaded.scroll,      // "normal" | "slow" | "fast" — mouse-wheel and trackpad scroll speed
    hoverLabels: _loaded.hoverLabels, // "off" | "on" — a control's caption on hover and keyboard focus
    tags: _loaded.tags,          // keyword chips on the card face
    autoGroup: _loaded.autoGroup // group a saved list into sections instead of one flat run
  };
  settingsBase = settingsRecord();
  // A setting changed in another tab applies here too, except one changed here that could not be saved.
  function pullSettings() {
    const ours = settingsRecord(), unsaved = {};
    for (const key of Object.keys(ours.prefs)) if (!window.TabSync.same(ours.prefs[key], settingsBase.prefs[key])) unsaved[key] = state[key];
    Object.assign(state, loadSettings(), unsaved);
    settingsBase = settingsRecord();
  }
  // Four spaces, one per kind, switched from the top bar, each with its own sidebar and tint:
  // FORMULAS (what is true), METHODS (what you can do), PATTERNS (what you are looking at) and
  // PRACTICE (can you use it: the problem database, single problems and study lists). Methods and
  // Patterns are one data section apiece in patterns.js (group "tools", subjects as
  // subsections, groups inside each subject); their sidebar rows are those subjects.
  const bySubject = section => !!section && section.group === "tools";
  const bookOf = section => !bySubject(section) ? "formulas" : section.id === "tools-methods" ? "methods" : "patterns";
  const groupOf = bookOf;
  const BOOKS = {
    formulas: { label: "Formulas", ask: "Theorems and identities", intro: "Facts, theorems, and identities to recall.", groupWord: "topics" },
    methods: { label: "Methods", ask: "Moves that make progress", intro: "Moves you can make to progress on a problem.", groupWord: "method groups" },
    patterns: { label: "Patterns", ask: "Problem shapes to recognize", intro: "Problem shapes to learn to recognize.", groupWord: "pattern families" }
  };
  const SPACES = {
    formulas: { label: "Formulas", ask: "Theorems and identities" },
    methods: { label: "Methods", ask: "Moves that make progress" },
    patterns: { label: "Patterns", ask: "Problem shapes to recognize" },
    learn: { label: "Learn", ask: "Textbooks, study lists, quizzes and flashcards" },
    practice: { label: "Practice", ask: "Problem sets, mocks and past papers" },
    arena: { label: "Arena", ask: "Track your rating over time" }
  };
  const SPACE_SECTIONS = {
    arena: [["arena-overview", "Your rating"], ["arena-session", "Rated set"], ["arena-subjects", "Subject ratings"], ["arena-study", "What to study"], ["arena-history", "Set history"]],
    learn: [["learn-books", "Textbooks"], ["pr-study", "Lists"], ["learn-quizzes", "Quizzes"], ["learn-cards", "Flashcards"]],
    practice: [["pr-concept", "Practice a concept"],
      ["pr-mock", "Mock a contest"], ["pr-contests", "Contests"],
      ["resume-practice-sets", "Resume a set"], ["past-practice-sets", "Finished sets"]]
  };
  // The space a page belongs to; search, settings and topic pages keep the current one.
  function spaceFor(route) {
    if (route.type === "space") return route.name;
    if (route.type === "formula") return bookOf(route.entry.section);
    if (["problems", "problem", "browse"].indexOf(route.type) !== -1) return "practice";
    if (["lists", "list", "learn"].indexOf(route.type) !== -1) return "learn";
    if (route.type === "home" && !state.landing && !state.query.trim() && !state.adv) {
      return bookOf(SECTIONS.find(x => x.id === state.activeSectionId));
    }
    return null;
  }
  // "Geometry Methods" for one subject of a book split by subject ("Proof Methods" stays as is),
  // else the section's title.
  // A formula subject is its own section, so its page reads "Geometry Formulas" to match.
  const pageTitle = (section, subIdx) =>
    bySubject(section) && subIdx != null && section.subsections[subIdx]
      ? (section.subsections[subIdx].title.endsWith(section.title) ? section.subsections[subIdx].title : `${section.subsections[subIdx].title} ${section.title}`)
      : bookOf(section) === "formulas" ? `${section.title} Formulas` : section.title;
  // The sidebar shows only the current space's group.
  function openGroupId() {
    return SPACES[state.space] ? state.space : "formulas";
  }

  const $sidebar = document.getElementById("sidebar");
  const $content = document.getElementById("content");
  const $search = document.getElementById("search-input");

  // ---------- Search index ----------

  // Collapse a doubled final consonant left behind by -ing/-ed stripping
  // ("cutt"->"cut", "runn"->"run"), so gerunds/past tenses reach their root.
  function deDouble(s) {
    if (s.length > 2 && s[s.length - 1] === s[s.length - 2] && "bdglmnprt".indexOf(s[s.length - 1]) !== -1) return s.slice(0, -1);
    return s;
  }

  function normWord(w) {
    // Accents fold to their plain letters first: "Erdős" used to lose its "ő" outright and
    // become "erd", which never met the keyword "erdos" (likewise Möbius, Bézout, Hölder).
    w = w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
    // "-es" is only a real plural ending after a sibilant ("boxes", "matches",
    // "classes"); elsewhere the "e" belongs to the stem, and stripping it turned
    // "volumes" into "volum" and "circles" into "circl" — so those never matched
    // the singular the reader actually typed.
    if (w.length > 3 && /(?:ss|x|z|ch|sh)es$/.test(w)) w = w.slice(0, -2);
    else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
    else if (w.length > 5 && w.endsWith("ing")) w = deDouble(w.slice(0, -3));   // "cutting"->"cut", "counting"->"count"
    else if (w.length > 4 && w.endsWith("ed")) w = deDouble(w.slice(0, -2));    // "solved"->"solv", "nested"->"nest"
    return w;
  }

  function wordsOf(text) {
    return text.split(/[\s,;:\-–—'’().\/]+/).map(normWord).filter(w => w.length > 1);
  }

  // Queries only. "tan(a+b)" used to tokenize to ["tan", "ab"]: the brackets are separators
  // but "+" is not, so "a+b" survived into normWord, which strips non-alphanumerics and
  // fused it into the junk token "ab". Nothing distinctive reached the ranker. The card
  // keywords already spell the operator out ("sin a plus b", "cos a plus b"), so spelling it
  // out on the query side too makes the two meet -- and doing it here rather than in wordsOf
  // keeps it off the index, where every "+" in a LaTeX field would flood "plus" with
  // occurrences and destroy its IDF.
  const QUERY_NUMWORD = { "2": "two", "3": "three", "4": "four", "5": "five", "6": "six",
                    "7": "seven", "8": "eight", "9": "nine", "10": "ten", "12": "twelve" };
  // Symbols typed or pasted into the box, in the words the cards use for them.
  const SYMBOL_WORDS = { "π": "pi", "θ": "theta", "ϑ": "theta", "φ": "phi", "ϕ": "phi", "α": "alpha", "β": "beta", "γ": "gamma", "δ": "delta",
    "ε": "epsilon", "λ": "lambda", "μ": "mu", "σ": "sigma", "τ": "tau", "ω": "omega", "≤": "inequality", "≥": "inequality", "≡": "congruence mod",
    "≅": "congruent", "∼": "similar", "∑": "sum", "∏": "product", "√": "square root", "∠": "angle", "△": "triangle", "⊥": "perpendicular",
    "∥": "parallel", "∞": "infinite", "∩": "intersection", "∪": "union", "∈": "set", "⌊": "floor", "⌈": "ceiling", "°": "degrees", "%": "percent" };
  const SYMBOL_RE = new RegExp("[" + Object.keys(SYMBOL_WORDS).join("") + "]", "g");
  function spellOperators(q) {
    // "+" never occurs inside a word, so it can always be spelled out. "-" can (cross-ratio,
    // power-of-a-point), so it is only spelled when it joins two SINGLE characters, which is
    // the "a-b" / "x-y" shape and never a hyphenated term.
    //
    // Small standalone numerals are spelled out too, because wordsOf drops any token of length
    // one: "5 spheres tangent" reached the ranker as just "spheres tangent", so the query lost
    // the very word that identifies the card ("five spheres" is a keyword on the Soddy-Gosset
    // card) and the generic "tangent" decided the ranking instead. The numeral is KEPT beside
    // the word rather than replaced, so a two-digit token like "12" still matches cards that
    // write the digits. Query-side only, for the same reason "plus" is: spelling numerals on
    // the index side would flood those words with LaTeX occurrences and destroy their IDF.
    return q.replace(SYMBOL_RE, c => ` ${SYMBOL_WORDS[c]} `).replace(/\+/g, " plus ")
            .replace(/(?<![\w-])([a-z0-9])\s*-\s*([a-z0-9])(?![\w-])/g, "$1 minus $2")
            .replace(/(?<![\w.^-])(\d{1,2})(?![\w.^])/g,
                     (m, d) => QUERY_NUMWORD[d] ? d + " " + QUERY_NUMWORD[d] : m);
  }

  // Index-side tokenization keeps both the raw word and its stem, so queries
  // like "exradius" match "exradii" and vice versa.
  function indexWordsOf(text) {
    const out = [];
    text.split(/[\s,;:\-–—'’().\/]+/).forEach(w => {
      const raw = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (raw.length > 1) {
        out.push(raw);
        const st = normWord(w);
        if (st !== raw && st.length > 1) out.push(st);
      }
    });
    return out;
  }

  // Tokenize the LaTeX itself so symbol-flavored queries like "4R" or "abc"
  // hit the formulas that contain them. Commands (\frac, \sqrt) are dropped;
  // what survives is the letters and numbers the user actually sees.
  function latexTokens(tex) {
    return (tex || "")
      .replace(/\\[a-zA-Z]+/g, " ")
      .replace(/[^a-zA-Z0-9]+/g, " ")
      .toLowerCase()
      .split(/\s+/)
      .filter(w => w.length >= 2 && w.length <= 10);
  }

  // ---------- Math-shape matching ----------
  // Lets a typed formula ("2sqrtab", "b^2-4ac", "n(n+1)/2") find the entry even
  // when the variable letters differ, by comparing normalized formula shapes.

  const MATH_FNS = ["arcsin", "arccos", "arctan", "sqrt", "sin", "cos", "tan", "cot", "sec", "csc",
    "log", "ln", "gcd", "lcm", "min", "max", "binom", "sum", "prod", "pi",
    "theta", "alpha", "beta", "gamma", "phi", "varphi", "omega", "lambda", "mu", "sigma", "tau"];

  // LaTeX → compact form: \frac{a}{b} → (a)/(b), \sqrt → sqrt, commands dropped,
  // braces/spaces/^/_ stripped. "t = 2\sqrt{r_1 r_2}" → "t=2sqrtr1r2".
  function latexToCompact(tex) {
    let s = tex;
    s = s.replace(/\\(?:left|right|big|Big|bigg|Bigg|displaystyle|quad|qquad|cdot|times)\b/g, "");
    s = s.replace(/\\[,;!]/g, "");
    s = s.replace(/\\text\{[^{}]*\}/g, " ");
    s = s.replace(/\\operatorname\{([^{}]*)\}/g, "$1");
    for (let i = 0; i < 8; i++) {
      const t = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)");
      if (t === s) break;
      s = t;
    }
    s = s.replace(/\\sqrt\[[^\]]*\]/g, " sqrt");
    s = s.replace(new RegExp("\\\\(" + MATH_FNS.join("|") + ")\\b", "g"), " $1 ");
    s = s.replace(/\\[a-zA-Z]+/g, " ");
    return s.toLowerCase().replace(/[{}_\s\\^]/g, "").replace(/[^a-z0-9+\-/()=.]/g, "");
  }

  // Compact → skeleton: each variable (letter + optional subscript digits)
  // becomes "x", so 2sqrtr1r2 and 2sqrtab both read "2sqrtxx".
  function skeletonOf(compact) {
    let out = "", i = 0;
    while (i < compact.length) {
      const ch = compact[i];
      if (/[a-z]/.test(ch)) {
        let fn = null;
        for (const f of MATH_FNS) if (compact.startsWith(f, i)) { fn = f; break; }
        if (fn) { out += fn; i += fn.length; continue; }
        i++;
        while (i < compact.length && /[0-9]/.test(compact[i])) i++;
        out += "x";
      } else {
        out += ch;
        i++;
      }
    }
    return out;
  }

  // Matchable fragments of a latex string: the whole compact form, each formula in it, and each
  // side of an "=". Each fragment keeps a paren-less canonical form
  // (cn) — \frac conversion inserts parens the user would never type — and a
  // variable-blind skeleton (s).
  function mathFragments(tex) {
    const frags = [];
    const seen = new Set();
    const push = c => {
      c = c.replace(/^[(]+|[)]+$/g, "");
      if (c.length < 3 || seen.has(c)) return;
      seen.add(c);
      const cn = c.replace(/[()]/g, "");
      frags.push({ cn, s: skeletonOf(cn) });
    };
    // Formulas written beside or below each other (\\qquad, \\\\, \\iff) are separate pieces.
    const lines = tex.split(/\\\\|\\q?quad\b|\\iff\b/).map(latexToCompact);
    lines.forEach(line => { line.split("=").forEach(push); push(line); });
    push(latexToCompact(tex));
    return frags;
  }

  // The query's math forms, or null when the query doesn't look like a formula
  // (needs a digit, an operator, or "sqrt" — plain words stay in word search).
  function queryMathForms(rawQuery) {
    const qc = rawQuery.toLowerCase().replace(/\s+/g, "").replace(/[\^{}_\\]/g, "")
      .replace(/[^a-z0-9+\-/()=.]/g, "");
    if (qc.length < 3) return null;
    if (!/[0-9+\-/()=]/.test(qc) && qc.indexOf("sqrt") === -1) return null;
    const qcn = qc.replace(/[()=]/g, "");
    return { qcn, qs: skeletonOf(qcn) };
  }

  function mathMatchScore(entry, mf) {
    if (!mf) return 0;
    let best = 0;
    for (const f of entry.mathFrags) {
      // A whole formula typed exactly as the card has it outweighs the loose words around it.
      if (f.cn === mf.qcn) best = Math.max(best, mf.qcn.length >= 8 ? 200 : 60);
      else if (mf.qcn.length >= 4 && (f.cn.includes(mf.qcn) || mf.qcn.includes(f.cn))) best = Math.max(best, 34);
      if (f.s === mf.qs && mf.qs.length >= 4) best = Math.max(best, 30);
      else if (mf.qs.length >= 5 && (f.s.includes(mf.qs) || mf.qs.includes(f.s))) best = Math.max(best, 16);
    }
    return best;
  }

  // ---------- Topics (derived tags for filtering & bulk study-list building) ----------
  // Every formula is auto-tagged with the topics its name / keywords / subsection
  // match. Topics drive the clickable "#topic" chips and the topic dimension of the
  // study-list builder, so "add everything about circles" is one action.
  const TOPIC_RULES = [
    // Geometry
    { id: "triangles", label: "triangles", sec: ["geometry"], re: /triangl|cevian|incircle|incenter|circumcenter|centroid|orthocenter|median|altitude|angle bisector|law of (sines|cosines)|heron|stewart|ceva|menelaus|euler line|inradius|circumradius|exradi|similar triangl|similar figure|similarity|proportional|intercept|thales|midsegment/ },
    { id: "circles", label: "circles", sec: ["geometry"], re: /circle|circular|circum|chord|arc|tangent|inscribed|cyclic|incircle|circumcircle|radical|power of a point|secant|ptolemy|inversion/ },
    { id: "quadrilaterals", label: "quadrilaterals", sec: ["geometry"], re: /quadrilateral|trapezoid|parallelogram|rectangle|rhombus|brahmagupta|pitot|bretschneider|varignon|\bkite\b/ },
    { id: "polygons", label: "polygons", sec: ["geometry"], re: /polygon|pentagon|hexagon|octagon|decagon|n-gon|apothem/ },
    { id: "solid-geometry", label: "3D geometry", sec: ["geometry"], re: /sphere|\bcone\b|cylinder|tetrahedron|prism|pyramid|volume|surface area|dihedral|\bsolid\b|octahedron|\bcube\b|frustum|skew/ },
    { id: "coordinate-geometry", label: "coordinates", sec: ["geometry"], re: /coordinate|shoelace|distance formula|\bslope\b|lattice|pick|section formula|vector|dot product|cross product|barycentric/ },
    { id: "angles", label: "angles", sec: ["geometry"], re: /\bangle|inscribed|degree measure|\d+\s*degree|bisector|directed/ },
    // Algebra
    { id: "polynomials", label: "polynomials", sec: ["algebra"], re: /polynomial|vieta|factoriz|factor theorem|factoring|factored|factor pair|quadratic|discriminant|remainder theorem|rational root|symmetric function|newton|conjugate root|descartes|palindrom/ },
    { id: "sequences-series", label: "sequences & series", sec: ["algebra"], re: /sequence|series|arithmetic|geometric|telescop|recurrence|fibonacci|progression|summation|partial sum/ },
    { id: "inequalities", label: "inequalities", sec: ["algebra"], re: /inequalit|am.?gm|cauchy|schwarz|jensen|rearrangement|bernoulli|muirhead|maclaurin|smoothing|tangent line trick|trivial inequality|power mean|normalization/ },
    { id: "exponents-logs", label: "exponents & logs", sec: ["algebra"], re: /logarithm|\blog\b|exponent|power law/ },
    { id: "complex-numbers", label: "complex numbers", sec: ["algebra"], re: /complex|imaginary|argand|de moivre|root of unity|roots of unity|conjugate|\bcis\b/ },
    { id: "trigonometry", label: "trigonometry", re: /trig|sine|cosine|tangent ratio|angle addition|double angle|half angle|product.to.sum|sum.to.product|law of (sines|cosines)|\bsin\b|\bcos\b|\btan\b|pythagorean identity|common-angle/ },
    { id: "radicals", label: "radicals", sec: ["algebra"], re: /radical|square root|denest|\bsurd\b|nested radical/ },
    { id: "rates", label: "rates & work", sec: ["algebra"], re: /\brate\b|work rate|mixture|\bspeed\b|average speed|weighted average/ },
    { id: "statistics", label: "statistics & percents", sec: ["algebra"], re: /statistic|\bmedian\b|\bmode\b|percent/ },
    { id: "functions", label: "functions", sec: ["algebra"], re: /functional equation|\bfunction\b|composition|involution/ },
    // Number Theory
    { id: "primes", label: "primes", sec: ["number-theory"], re: /prime|factoriz|sieve|valuation|legendre|factorial|wilson/ },
    { id: "modular-arithmetic", label: "modular arithmetic", sec: ["number-theory"], re: /\bmod|congru|residue|fermat|euler|totient|\border\b|primitive root|chinese remainder|\bcrt\b|quadratic residue|lifting the exponent/ },
    { id: "divisors", label: "divisors", sec: ["number-theory"], re: /divisor|totient|\btau\b|sigma|multiplicative|number of divisors|sum of divisors/ },
    { id: "gcd", label: "gcd & divisibility", sec: ["number-theory"], re: /\bgcd\b|\blcm\b|divisib|bezout|euclid|coprime/ },
    { id: "diophantine", label: "diophantine", sec: ["number-theory"], re: /diophantine|\bpell\b|pythagorean triple|frobenius|chicken mcnugget|sum of two squares|vieta jumping|\bcoin\b/ },
    { id: "digits", label: "digits & bases", sec: ["number-theory"], re: /digit|\bbase\b|decimal|repunit|repeating/ },
    // Counting
    { id: "combinatorics", label: "combinatorics", sec: ["counting"], re: /combination|combinatori|permutation|binomial|choose|factorial|arrangement|counting|hockey stick|vandermonde|multinomial|catalan/ },
    { id: "probability", label: "probability", sec: ["counting"], re: /probab|expected|random|\bodds\b|variance|distribution|\bbayes\b/ },
    { id: "expected-value", label: "expected value", sec: ["counting"], re: /expected value|expectation|linearity of expectation/ },
    { id: "recursion", label: "recursion", re: /recursi|recurrence|fibonacci|catalan/ },
    { id: "generating-functions", label: "generating functions", re: /generating function/ },
    { id: "stars-bars", label: "stars & bars", sec: ["counting"], re: /stars and bars|distribut|partition|balls|boxes|composition/ },
    { id: "pigeonhole", label: "pigeonhole", re: /pigeonhole|double counting|handshake/ },
    { id: "graph-theory", label: "graphs", sec: ["counting"], re: /\bgraph|vertex|vertices|\bedge|euler.{0,3}formula|planar|region|\btree\b|degree sum/ },
    // Cross-section topics. These carry no `sec` on purpose: each names a cluster
    // the taxonomy splits across several files, which is the case for topics over
    // subsections -- `conics` has to reach vertex-form in algebra and
    // ellipse-tangent-line in patterns, and `linear-algebra` has to reach the six
    // older cards that were quietly assuming determinants and matrix powers.
    { id: "conics", label: "conics", re: /conic|ellipse|hyperbol|parabola|eccentricit|directrix|latus rectum|asymptote|focal/ },
    { id: "linear-algebra", label: "matrices & determinants", re: /matri|determinant|eigen|cofactor|cramer|linear system|row operation|sarrus/ },
    { id: "floors-abs", label: "floors & absolute value", re: /floor function|\bfloor\b|fractional part|ceiling|absolute value|\bhermite\b|beatty|continued fraction|farey|mediant/ },
    { id: "games", label: "games", re: /\bnim\b|sprague|grundy|losing position|winning position|take-away|turn-based|first player|combinatorial game/ },
    { id: "convexity", label: "convexity", re: /convex hull|convex position|\bconvex\b|helly|sylvester.gallai|general position/ },
    { id: "transformations", label: "transformations", re: /reflect|rotation|rotate|homothet|dilation|spiral similarity|affine|isometr|\binversion\b|translat/ }
  ];
  const TOPICS_BY_ID = {};
  TOPIC_RULES.forEach(t => { TOPICS_BY_ID[t.id] = t; });
  // "methods" is a virtual topic keyed off the card type, not a pattern.
  const METHODS_TOPIC = { id: "methods", label: "methods" };
  TOPICS_BY_ID.methods = METHODS_TOPIC;

  // A subsection's TITLE is part of the haystack, which is mostly what you want:
  // "Graph Theory" earns its cards the graphs chip without every card spelling it
  // out. But a title is a weaker signal than a card's own words, and two classes of
  // title were awarding topics that are simply wrong for the cards underneath them.
  //
  //   1. The Methods and Patterns subsections are named by SUBJECT -- "Geometry",
  //      "Counting & Probability" -- so seventeen pure counting methods were coming
  //      out tagged `probability`. Subject names are not topics, which is the same
  //      rule autoSections already follows further down this file.
  //   2. A compound title applies only to part of its own contents. "Divisor
  //      Functions & Totient" matched the modular-arithmetic rule on "totient" and
  //      put a modular chip on nine divisor cards.
  //
  // So: never feed a tools title, and let TITLE_STOP veto a specific topic on a
  // specific subsection -- but only when the card's OWN words do not also earn it,
  // so a card that genuinely belongs keeps its chip. `tools/check-topics.py` lifts
  // TOPIC_RULES, TITLE_STOP and topicsForCard straight out of this file and fails on
  // any of these pairs reappearing, so the rules and the gate cannot drift apart.
  const TITLE_STOP = {
    "Divisor Functions & Totient": ["modular-arithmetic"],
    "Floors, Radicals & Absolute Value": ["radicals"],
    "Symmetry, Partitions & Posets": ["stars-bars"],
    "Stars & Bars / Distributions": ["probability"]
  };
  // A card's own words can still over-reach: a keyword that names a use, not the
  // topic. Rationalizing lists "telescoping" and "conjugate", which awarded it the
  // sequences and complex-numbers chips, and a problem page shows every chip of
  // every card it cites. CARD_TOPIC_STOP vetoes a topic for one card by id; add a
  // card here when the practice pass finds a problem page with a wrong chip.
  const CARD_TOPIC_STOP = {
    "rationalizing": ["sequences-series", "complex-numbers"],
    "logarithmic-derivative": ["exponents-logs"],   // a name; no logarithm is computed
    // "transformations" is about moving the plane (reflections, rotations, homotheties,
    // inversion). These cards matched it on a word used in another sense: an arithmetic
    // inversion, a count up to rotation, a reflected lattice path, a translated equation.
    "mobius-inversion": ["transformations"], "dirichlet-convolution": ["transformations"],
    "circular-permutations": ["transformations"], "necklace-formula": ["transformations"],
    "burnsides-lemma": ["transformations"], "ballot-problem": ["transformations"],
    "minkowski-inequality": ["transformations"], "conic-sections": ["transformations"]
  };

  function topicsForCard(f, sub, section, subjectId) {
    const own = (f.name + " " + f.keywords.join(" ")).toLowerCase();
    const hay = section.group === "tools" ? own : own + " " + sub.title.toLowerCase();
    const stop = TITLE_STOP[sub.title] || [];
    const cardStop = CARD_TOPIC_STOP[f.id] || [];
    const out = TOPIC_RULES.filter(t => {
      if (cardStop.indexOf(t.id) !== -1) return false;
      if (t.sec && t.sec.indexOf(subjectId) === -1) return false;
      if (!t.re || !t.re.test(hay)) return false;
      if (stop.indexOf(t.id) !== -1 && !t.re.test(own)) return false;
      return true;
    });
    return f.type === "method" ? out.concat(METHODS_TOPIC) : out;
  }

  // General concept tags added to cards that clearly involve them but didn't spell
  // them out in keywords — so browsing a tag like "incenter" surfaces every card
  // about it. Merged into keywords at build time, so search, the tag browser, and
  // the on-card tag chips all pick them up.
  const EXTRA_TAGS = {
    "law-of-sines": ["circumcircle", "circumradius"],
    "median-to-hypotenuse": ["circumcircle", "circumradius"],
    "medial-triangle": ["nine-point circle", "centroid", "circumcircle"],
    "orthic-triangle": ["nine-point circle", "circumradius"],
    "excentral-triangle": ["circumcircle", "nine-point circle"],
    "contact-triangle": ["incircle", "incenter", "concurrent"],
    "symmedian-lemoine": ["circumcircle", "reflection"],
    "center-distance-formulas": ["circumcenter", "circumcircle"],
    "isogonal-conjugate": ["orthocenter", "circumcenter", "incenter"],
    "altitude-bisector-angle": ["circumcenter", "orthocenter"],
    "orthocentric-system": ["circumcenter"],
    "nine-point-circle": ["orthocenter"],
    "gergonne-nagel-points": ["incenter", "concurrent"],
    "angle-bisector-theorem": ["incenter"],
    "triangle-center-angles": ["angle bisector"],
    "feuerbach-theorem": ["nine-point circle", "incircle"],
    "tangent-facts": ["tangent line"],
    "apollonius-circle": ["perpendicular bisector"],
    "regular-polygon-area": ["circumradius"],
    "centroid-division": ["midpoint"],
    "section-formula": ["midpoint"],
    "isotomic-conjugate": ["cevian"],
    "pedal-triangle": ["circumcircle"],
    "barycentric-coordinates": ["collinear", "concurrent"],
    "coordinate-bash": ["collinear"],
    "area-method": ["collinear"],
    "complex-bash": ["collinear", "concurrent"],
    "pole-polar": ["collinear"],
    "directed-angles": ["concyclic", "collinear"]
  };

  // Broad, curated tags for building study lists: one label covering a whole family of
  // cards, so "triangle centers" can be selected in advanced search and turned into a list
  // in one move. Deliberately NOT merged into f.keywords the way EXTRA_TAGS is, because
  // keywords render as chips on the card face and the face is already at its six-chip cap.
  // These live in entry.groupTags and reach only search, the advanced picker, and filtering.
  const TAG_GROUPS = {
    "transformations & symmetry": [
      "reflection-coordinates", "reflection-composition", "rotation-90",
      "rotation-reflection-matrices", "rotation-center", "rotation-trick",
      "spiral-similarity", "homothety-monge", "affine-transformations",
      "inversion-properties", "reflect-across-the-line", "perpendicular-bisector-locus"
    ],
    "conics": [
      "conic-sections", "ellipse-properties", "hyperbola-properties", "parabola-focus-directrix",
      "eccentricity", "conic-classification", "conic-reflective-property", "ellipse-tangent-line",
      "circle-equation", "vertex-form", "completing-the-square"
    ],
    "matrices & determinants": [
      "determinant-basics", "determinant-geometric", "cofactor-expansion", "matrix-multiplication",
      "cramers-rule", "eigenvalues-characteristic", "add-all-equations",
      "rotation-reflection-matrices", "cayley-menger", "matrix-tree-theorem", "lgv-lemma",
      "transfer-matrix-method", "shoelace-formula", "cross-product-area", "vector-dot-product",
      "vector-projection"
    ],
    "triangle centers": [
      "euler-line-ratio", "euler-distance-theorem", "nine-point-circle", "simson-line",
      "symmedian-lemoine", "lemoine-point", "spieker-point", "gergonne-nagel-points",
      "incenter-excenter-lemma", "orthocenter-properties", "fermat-point", "feuerbach-theorem",
      "center-distance-formulas", "triangle-center-angles", "orthocentric-system",
      "brocard-angle", "carnots-theorem", "leibniz-formula", "incenter-coordinates",
      "medial-triangle", "orthic-triangle", "excentral-triangle", "contact-triangle",
      "euler-line-parallel-side", "rotation-center",
      "isogonal-conjugate", "isotomic-conjugate", "pedal-triangle", "centroid-division"
    ],
    "circle theorems": [
      "power-of-a-point", "ptolemys-theorem", "inscribed-angle-theorem", "tangent-chord-angle",
      "angle-chord-secant", "tangent-facts", "two-tangents-angle", "common-tangent-lengths",
      "radical-axis", "butterfly-theorem", "miquels-theorem", "harmonic-quadrilateral",
      "ptolemy-second-theorem", "circle-equation", "circular-segment", "brahmaguptas-formula",
      "pitots-theorem", "descartes-circle-theorem", "caseys-theorem", "mixtilinear-incircle",
      "tangent-circles"
    ],
    "triangle areas": [
      "herons-formula", "trig-area", "triangle-area-standard", "shoelace-formula",
      "inradius-area", "circumradius-area", "exradii", "shared-angle-area-ratio",
      "cevian-area-ratio", "rouths-theorem", "area-method", "picks-theorem"
    ],
    "counting basics": [
      "permutations-combinations", "circular-permutations", "stars-and-bars", "pie",
      "complementary-counting", "counting-blocks", "constructive-counting", "casework-method",
      "bijection-method", "surjections", "multinomial-theorem", "handshakes-diagonals"
    ],
    "modular arithmetic": [
      "fermats-little-theorem", "eulers-totient", "crt", "multiplicative-order",
      "modular-inverse", "squares-mod-small", "wilsons-theorem", "lte",
      "hensel-lifting", "periodic-sequences", "choose-modulus", "divisibility-rules"
    ],
    "inequalities": [
      "am-gm", "cauchy-schwarz", "jensens-inequality", "power-mean-inequality",
      "rearrangement", "chebyshev-sum-inequality", "holders-inequality", "minkowski-inequality",
      "muirheads-inequality", "schurs-inequality", "maclaurin-inequality", "karamata-inequality",
      "bernoulli-inequality", "trivial-inequality", "sos-method", "smoothing-method",
      "tangent-line-trick", "normalization", "abs-triangle-inequality"
    ],
    "polynomial roots": [
      "vietas-general", "newtons-sums", "rational-root-theorem", "factor-remainder-theorem",
      "symmetric-polynomial-strategies", "root-transformations", "palindromic-polynomials",
      "lagrange-interpolation", "subtract-and-factor", "coefficient-extraction",
      "eisenstein-criterion", "conjugate-root-theorems", "descartes-rule-signs"
    ],
    "sequences": [
      "arithmetic-series", "geometric-series", "telescoping", "linear-recurrence",
      "first-order-recurrence", "finite-differences", "periodic-sequences", "power-sums",
      "double-summation", "recursive-counting", "catalan-numbers", "recursive-counting"
    ],
    "expected value": [
      "expected-value", "indicator-variables", "states-recursion-prob", "binomial-probability",
      "geometric-distribution", "basic-probability", "symmetry-probability",
      "geometric-probability", "bayes-theorem", "probability-generating-functions"
    ],
    "3d geometry": [
      "prism-pyramid-volumes", "sphere-formulas", "cone-formulas", "frustum-volume",
      "space-diagonal", "regular-tetrahedron", "regular-octahedron", "eulers-polyhedron-formula",
      "de-guas-theorem", "cayley-menger", "isosceles-tetrahedron", "tetrahedron-centroid",
      "point-plane-distance", "plane-intercept-form", "skew-lines-distance", "solid-tactics",
      "cross-section-method", "unfold-the-surface", "cavalieris-principle", "pappus-centroid",
      "insphere-radius", "descartes-sphere-theorem", "cross-product-area"
    ],
    "binomial coefficients": [
      "alternating-squared-binomials", "binomial-row-sums", "committee-chair", "hockey-stick",
      "multinomial-theorem", "pascal-parity", "pascals-identity", "vandermonde",
      "weighted-binomial-sums"
    ],
    "complex numbers": [
      "complex-basics", "de-moivre", "eulers-formula", "roots-of-unity",
      "roots-unity-distance-product"
    ],
    "coordinate geometry": [
      "angle-between-lines", "british-flag-theorem", "circle-equation", "conic-sections",
      "distance-midpoint", "incenter-coordinates", "line-forms", "picks-theorem",
      "point-line-distance", "reflection-coordinates", "rotation-90", "section-formula",
      "shoelace-formula", "vector-dot-product"
    ],
    "cyclic quadrilaterals": [
      "brahmaguptas-formula", "bretschneiders-formula", "cyclic-opposite-angles",
      "ptolemy-second-theorem", "cyclic-quad-radius", "euler-quadrilateral", "newtons-line",
      "pascals-theorem", "pitots-theorem", "ptolemy-equilateral", "ptolemys-inequality",
      "ptolemys-theorem", "van-aubel", "varignons-theorem"
    ],
    "digits and bases": [
      "base-conversion", "digit-count", "repeating-decimals", "terminating-decimals"
    ],
    "diophantine": [
      "cauchy-davenport", "chevalley-warning", "chicken-mcnugget", "difference-of-squares-rep",
      "erdos-ginzburg-ziv", "factor-pair-counting", "pell-equation", "pythagorean-triples",
      "sum-of-three-squares", "sum-of-two-squares", "thues-lemma"
    ],
    "divisor functions": [
      "coprime-residue-sum", "dirichlet-convolution", "eulers-totient", "lcm-pair-counting",
      "mobius-inversion", "multiplicative-functions", "number-of-divisors",
      "perfect-square-divisors", "product-of-divisors", "sigma-parity", "sum-of-divisors",
      "totient-divisor-sum"
    ],
    "floors and radicals": [
      "absolute-value-rules", "abs-value-relations", "abs-value-graphing", "floor-basics",
      "hermite-identity", "ramanujan-nested-radical", "rationalizing"
    ],
    "graph theory": [
      "cayleys-formula", "eulerian-paths", "graph-coloring", "halls-marriage", "konigs-theorem",
      "lgv-lemma", "matrix-tree-theorem", "planar-graph-bound", "plane-regions",
      "turans-theorem"
    ],
    "logarithms": [
      "change-of-base", "exponent-laws", "log-rules", "log-swap-identity"
    ],
    "pigeonhole and extremal": [
      "erdos-szekeres", "extremal-principle", "handshake-lemma", "pigeonhole"
    ],
    "primes and factorials": [
      "bertrands-postulate", "consecutive-product-factorial", "floor-multiples",
      "kummers-theorem", "legendres-formula", "lucas-theorem", "p-adic-valuation",
      "prime-divides-binomial", "primes-6k", "trailing-zeros"
    ],
    "trigonometry": [
      "angle-addition", "arctan-telescoping", "common-angle-values",
      "cosecant-cotangent-square-sums", "cot-tan-telescoping", "double-angle",
      "even-power-sin-cos-sums", "evenly-spaced-angle-products", "half-angle",
      "inverse-trig-identities", "product-sum", "pythagorean-identities", "reduction-identities",
      "sin-cos-ap-sum", "special-trig-values", "triangle-angle-identities",
      "triangle-square-identities", "trig-telescoping-product", "triple-angle"
    ]
  };
  const GROUPS_BY_ID = {};
  Object.keys(TAG_GROUPS).forEach(label => {
    TAG_GROUPS[label].forEach(id => (GROUPS_BY_ID[id] = GROUPS_BY_ID[id] || []).push(label));
  });

  // ---------- Concept index ----------
  // A card's formula says "R" and "r"; a reader looking for it types
  // "circumradius" and "inradius". Those words sit in the name or tags of only a
  // handful of the cards that actually relate the two, and single letters are
  // dropped from the LaTeX index, so a question asked in words could never reach
  // a formula written in symbols. These rules read each card's LaTeX and emit the
  // English names of the quantities it contains, plus a word for how they are
  // combined — reaching the formulas themselves rather than their labels, which
  // is something no amount of extra tagging can do.
  //
  // Precision matters more than recall here: a wrong concept pollutes every
  // query using that word, so single letters are gated by section (an "r" in
  // number theory is not an inradius) and ambiguous ones are matched only in a
  // context that pins the meaning down.
  const CONCEPT_RULES = [
    // --- geometry ---
    { sec: "geometry", re: /(?:^|[^A-Za-z\\_}])R(?![A-Za-z_])/, w: ["circumradius", "circumcircle", "circumscribed"] },
    { sec: "geometry", re: /(?:^|[^A-Za-z\\_}])r(?![A-Za-z_])/, w: ["inradius", "incircle", "inscribed"] },
    { sec: "geometry", re: /r_\{?[abcA-C]/, w: ["exradius", "excircle"] },
    { sec: "geometry", re: /s\s*-\s*[abc]\b|s\(s|=\s*rs\b|\brs\b/, w: ["semiperimeter"] },
    // "rs" is the inradius times the semiperimeter, but the r is glued to the s
    // and so escapes the single-letter rule above.
    { sec: "geometry", re: /\brs\b/, w: ["inradius", "semiperimeter", "area"] },
    { sec: "geometry", re: /(?:^|[^A-Za-z\\])A\s*=|\[[A-Z]{3}\]|\\text\{Area\}/, w: ["area"] },
    { sec: "geometry", re: /(?:^|[^A-Za-z\\_}])h(?![A-Za-z_])/, w: ["height", "altitude"] },
    { sec: "geometry", re: /m_\{?[abc]/, w: ["median"] },
    { sec: "geometry", re: /\\pi/, w: ["circle", "pi"] },
    { sec: "geometry", re: /\^\\circ|\\angle/, w: ["angle", "degrees"] },
    { sec: "geometry", re: /\\sin|\\cos|\\tan/, w: ["trigonometry"] },
    // --- number theory ---
    { re: /\\varphi|\\phi/, w: ["totient", "coprime", "euler"] },
    { re: /\\sigma/, w: ["sum of divisors"] },
    { re: /\\tau\b|d\(n\)/, w: ["number of divisors", "divisor count"] },
    { re: /\\gcd/, w: ["gcd", "greatest common divisor"] },
    { re: /\\operatorname\{lcm\}|\\text\{lcm\}|\\mathrm\{lcm\}/, w: ["lcm", "least common multiple"] },
    { re: /\\pmod|\\equiv|\\bmod/, w: ["modular", "congruence", "remainder"] },
    { re: /\\lfloor|\\lceil/, w: ["floor", "ceiling", "rounding"] },
    { re: /v_p|v_\{p\}/, w: ["valuation", "exponent of a prime"] },
    { re: /!\s*(?:$|[^=])|n!/, w: ["factorial"] },
    { re: /\\binom|\\dbinom|\\tbinom/, w: ["binomial coefficient", "choose", "combination"] },
    // --- algebra ---
    { re: /e_\{?[1-9nk]/, w: ["elementary symmetric", "symmetric sums"] },
    { re: /p_\{?[1-9nk]/, w: ["power sum"] },
    { re: /\\log|\\ln/, w: ["logarithm"] },
    { re: /\\sqrt/, w: ["radical", "square root"] },
    { re: /\\overline|\\bar\{z\}|\\text\{Im\}|\\text\{Re\}|\bi\b/, w: ["complex"] },
    // --- how the pieces are combined (structural) ---
    { re: /\\le\b|\\ge\b|\\leq|\\geq|\\lt\b|\\gt\b/, w: ["inequality", "bound"] },
    { re: /\\prod/, w: ["product"] },
    { re: /\\sum/, w: ["sum"] }
  ];

  // Words for the shape of the statement, added only when the card really does
  // tie two named quantities together — "ratio" on every card with a fraction
  // would be noise, but on a card relating R to r it is exactly the way a reader
  // describes what they are looking for.
  function conceptsOf(f, sectionId) {
    const tex = f.latex || "";
    const out = new Set();
    let named = 0;
    for (const rule of CONCEPT_RULES) {
      if (rule.sec && rule.sec !== sectionId) continue;
      if (!rule.re.test(tex)) continue;
      rule.w.forEach(w => indexWordsOf(w).forEach(x => out.add(x)));
      named++;
    }
    if (named >= 2) {
      // "the ratio between R and r" is how a reader describes any card tying the
      // two together, not only one literally written as a fraction — and since
      // every query token must land somewhere for a card to survive, a missing
      // "ratio" would drop exactly the cards being looked for. It is a common
      // word, so rarity weighting leaves it almost no influence on the ordering.
      out.add("ratio");
      if (/\\d?frac|\\tfrac|\\dfrac|\//.test(tex)) out.add("quotient");
      if (/=/.test(tex)) ["relationship", "relation"].forEach(w => indexWordsOf(w).forEach(x => out.add(x)));
    }
    return out;
  }

  // Definition words for every glossary term appearing in a card's authored
  // fields. Deliberately does NOT read the detail body: a term mentioned once in
  // passing deep in an essay is not what the card is about.
  const GLOSSARY = window.MATH_GLOSSARY || {};
  const GLOSS_WORDS = new Map();
  Object.keys(GLOSSARY).forEach(k => GLOSS_WORDS.set(k, indexWordsOf(GLOSSARY[k])));
  function glossOf() {
    const out = new Set();
    for (let i = 0; i < arguments.length; i++) {
      const set = arguments[i];
      if (!set) continue;
      for (const w of set) {
        const def = GLOSS_WORDS.get(w);
        if (def) for (const d of def) out.add(d);
      }
    }
    return out;
  }

  // Say a formula out loud. Readers routinely search for the thing they can only
  // pronounce -- "two pi r", "four thirds pi r cubed", "a squared plus b squared
  // equals c squared", "n times n plus one over two" -- but a formula lives only in
  // the card's LaTeX, which the text index strips. Rendering it into the words a
  // person would actually say gives those queries something to match, and feeds the
  // bigram index -- which is in fact the ONLY place it earns anything. Indexing these
  // words as their own field was measured and dropped: it moved nothing on its own and
  // cost a point on the probe set. The value is entirely in pairs like "two pi" and
  // "pi r", which are highly distinctive even though every word in them is common.
  const NUMWORD = ["zero", "one", "two", "three", "four", "five", "six",
                   "seven", "eight", "nine", "ten"];
  const ORDINAL = { 2: "halves", 3: "thirds", 4: "fourths", 5: "fifths", 6: "sixths",
                    8: "eighths" };
  function spokenLatex(tex) {
    if (!tex) return "";
    let t = String(tex);
    t = t.replace(/\\(?:d|t)?frac\s*\{(\d+)\}\s*\{(\d+)\}/g, (m, a, b) =>
      ORDINAL[+b] ? " " + (NUMWORD[+a] || a) + " " + ORDINAL[+b] + " " : " " + a + " over " + b + " ");
    t = t.replace(/\\(?:d|t)?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, " $1 over $2 ");
    t = t.replace(/\\binom\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, " $1 choose $2 ");
    t = t.replace(/\\sqrt\s*\{([^{}]*)\}/g, " square root of $1 ");
    t = t.replace(/\^\s*\{?2\}?/g, " squared ").replace(/\^\s*\{?3\}?/g, " cubed ");
    t = t.replace(/\^\s*\{?([a-z0-9]+)\}?/g, " to the $1 ");
    t = t.replace(/_\s*\{?([a-z0-9]+)\}?/g, " $1 ");
    t = t.replace(/\\sum/g, " sum of ").replace(/\\prod/g, " product of ");
    t = t.replace(/\\(?:cdot|times)/g, " times ").replace(/\\div/g, " divided by ");
    t = t.replace(/\\pmod\s*\{?([^{}\s]*)\}?/g, " mod $1 ");
    t = t.replace(/\\equiv/g, " congruent to ").replace(/\\approx/g, " approximately ");
    t = t.replace(/\\l[et]q?\b/g, " less than or equal ").replace(/\\g[et]q?\b/g, " greater than or equal ");
    t = t.replace(/\\(pi|theta|alpha|beta|gamma|phi|varphi|lambda|mu|sigma|omega|delta)\b/g, " $1 ");
    t = t.replace(/\\(sin|cos|tan|cot|sec|csc|log|ln|gcd|lcm|min|max|det)\b/g, " $1 ");
    t = t.replace(/\\text\s*\{([^{}]*)\}/g, " $1 ");
    t = t.replace(/\\[a-zA-Z]+/g, " ");                       // drop remaining commands
    t = t.replace(/=/g, " equals ").replace(/\+/g, " plus ").replace(/-/g, " minus ");
    t = t.replace(/\b(\d)\b/g, (m, d) => " " + NUMWORD[+d] + " ");   // small digits
    return t.replace(/[{}\\$&]/g, " ").replace(/\s+/g, " ").trim();
  }

  // Adjacent normalized word pairs, stopwords removed first so "area of a triangle"
  // yields "area triangle" and matches a card that writes "triangle area".
  function bigramsOf() {
    const out = new Set();
    for (let i = 0; i < arguments.length; i++) {
      const txt = arguments[i];
      if (!txt) continue;
      for (const chunk of String(txt).split(/[.;:,()]/)) {
        const ws = wordsOf(chunk.toLowerCase()).filter(t => !STOPWORDS.has(t));
        for (let k = 0; k + 1 < ws.length; k++) out.add(ws[k] + " " + ws[k + 1]);
      }
    }
    return out;
  }

  // A handful of cards are algebraic trigonometric identities that merely happen to be stated
  // about a triangle. They stay filed in Geometry, but a reader browsing Algebra's trig
  // identities should meet them too. This is listing, not duplication: the same formula
  // OBJECT is pushed into the second subsection and the build below keeps only its first
  // occurrence, so there is one entry, one id and one write-up to maintain. Geometry loads
  // before Algebra, so the canonical section -- the breadcrumb and the "Back to" link --
  // remains Geometry.
  const ALSO_LISTED_IN = {
    algebra: {
      "Trigonometric Identities": [
        "trig-area", "trig-area-circumradius", "triangle-half-angle-identities",
        "half-angle-tangent-identity", "triangle-sin2-sum-ratio"
      ]
    }
  };
  (() => {
    const src = {};
    SECTIONS.forEach(s => s.subsections.forEach(sub => sub.formulas.forEach(f => {
      if (!src[f.id]) src[f.id] = f;
    })));
    Object.keys(ALSO_LISTED_IN).forEach(secId => {
      const sec = SECTIONS.find(s => s.id === secId);
      if (!sec) return;
      Object.keys(ALSO_LISTED_IN[secId]).forEach(title => {
        const sub = sec.subsections.find(x => x.title === title);
        if (!sub) return;
        ALSO_LISTED_IN[secId][title].forEach(id => {
          const f = src[id];
          if (f && sub.formulas.indexOf(f) === -1) sub.formulas.push(f);
        });
      });
    });
  })();

  const ALL = [];
  // A description may carry [[id|text]] links: a card is linked at its first mention on the
  // page, and that is often in the intro. Only the card's own page shows them (descriptionLinked);
  // the grid, search, previews and the search index all read the plain text.
  const unlinkText = s => String(s || "").replace(/\[\[([\w-]+)(?:\|([^\]]*))?\]\]/g, (m, id, label) => label || id);
  const BY_ID = {};
  SECTIONS.forEach(section => {
    section.subsections.forEach(sub => {
      sub.formulas.forEach(f => {
        if (BY_ID[f.id]) return;      // a mirrored listing, already entered under its own section
        if (f.descriptionLinked == null) { f.descriptionLinked = f.description; f.description = unlinkText(f.description); }
        const entry = { formula: f, section, subsection: sub };
        entry.kind = f.type === "method" || f.type === "pattern" ? f.type : "formula";
        if (EXTRA_TAGS[f.id]) f.keywords = f.keywords.concat(EXTRA_TAGS[f.id].filter(k => f.keywords.indexOf(k) === -1));
        entry.nameWords = new Set(indexWordsOf(f.name));
        entry.tagWords = new Set(f.keywords.flatMap(indexWordsOf));
        entry.groupTags = GROUPS_BY_ID[f.id] || [];
        entry.groupWords = new Set(entry.groupTags.flatMap(indexWordsOf));
        entry.tagPhrases = f.keywords.map(k => k.toLowerCase());
        entry.ctxWords = new Set(indexWordsOf(sub.title + " " + section.title));
        entry.descWords = new Set(indexWordsOf([f.description, f.when || "", f.move || "", (f.recognize || []).join(" ")].join(" ")));
        entry.latexWords = new Set(latexTokens(f.latex));
        // Pattern cards live in their own sections but still belong to a subject, and
        // both the concept rules and the topic rules below are gated on subject.
        const subjectId = f.subject || section.id;
        entry.conceptWords = conceptsOf(f, subjectId);
        // Plain-English definitions of any domain term this card uses, from the
        // generated glossary. Lets a reader's wording ("bases of the altitudes")
        // reach a card written in jargon ("altitude feet") without tagging that
        // card, since one glossary entry serves every card using the term.
        entry.glossWords = glossOf(entry.nameWords, entry.tagWords, entry.descWords);
        // Adjacent word pairs from everything authored, plus the glossary gloss.
        // Single words like "area", "triangle", "side" and "three" sit on hundreds of
        // cards, so a query built entirely from them ("the area of a triangle if I
        // know all three sides") gives BM25 nothing to separate Heron from any other
        // triangle card. The PAIR "three sides" is rare, and pairs are what carry the
        // intent in a plainly-worded question.
        entry.bigrams = bigramsOf(f.name, f.keywords.join(" "), f.description,
                                  Array.from(entry.glossWords).join(" "),
                                  spokenLatex(f.latex));
        // The extended write-up: by far the largest description of what a card
        // means, and the only place most paraphrases of it appear ("the midpoints
        // halve every side"). Weak evidence per word, so it is scored lowest, but
        // it is what lets a plainly-worded question reach the right card.
        entry.bodyWords = new Set(indexWordsOf(
          ((window.MATH_DETAILS || {})[f.id] || "").replace(/\$[^$]*\$/g, " ").replace(/^##\s*/gm, "")
            // Index what the reader sees. Without this a [[card-id|display]] link feeds the
            // target's *id* into this card's body words, which it never displays.
            .replace(/\[\[([\w-]+)(?:\|([^\]]*))?\]\]/g, (m, id, label) => label || id.replace(/-/g, " "))
        ));
        entry.mathFrags = mathFragments(f.latex || "");
        entry.nameLower = f.name.toLowerCase();
        entry.topics = topicsForCard(f, sub, section, subjectId);
        ALL.push(entry);
        BY_ID[f.id] = entry;
      });
    });
  });
  // ---------- Term rarity (IDF) ----------
  // How many entries contain each indexed word. A formula reference is full of
  // words like "triangle", "area" or "number" that sit on hundreds of cards and
  // say almost nothing about intent, while "sine", "stewart" or "frobenius" pin
  // the answer down to a handful. With flat per-field weights three common words
  // outvote the one rare word carrying the query — which is why adding more tags
  // stopped helping: every extra shared tag makes the common words heavier.
  // Weighting each token by how rare it is fixes that at the root and keeps
  // working as the library grows, without touching a single card's tags.
  const DF = new Map();
  ALL.forEach(e => {
    const seen = new Set();
    [e.nameWords, e.tagWords, e.ctxWords, e.latexWords, e.descWords]
      .forEach(set => { for (const w of set) seen.add(w); });
    seen.forEach(w => DF.set(w, (DF.get(w) || 0) + 1));
  });
  const DOC_N = ALL.length || 1;
  // Average field sizes, so a card carrying twenty keywords doesn't outrank a
  // tightly-tagged one just by having more surface area to hit.
  // ---------- BM25F field model ----------
  // Every field here is a word SET, so within-field term frequency is 0 or 1: the
  // ranking signal is which fields a term lands in and how rare that term is.
  // `w` is the field's boost; `b` is BM25's length parameter applied per field, as
  // BM25F prescribes.
  //
  // The b values are deliberately gentle. The previous scorer divided each tag hit
  // by a factor spanning 0.4-1.8, which meant a card with 15 well-chosen keywords
  // had every hit discounted 2.6x against a card with 4 - punishing exactly the
  // cards that document themselves properly. (Medial Triangle carries both
  // "midpoint triangle" and "midpoints of sides" yet lost to Varignon on
  // "connecting midpoints of the sides" for precisely this reason.) At b = 0.35 a
  // card with twice the average keyword count is discounted about 23%, which is
  // the honest correction for "more keywords means more chances to be hit".
  const FIELDS = [
    { key: "nameWords",    w: 9.0, b: 0.55 },
    { key: "tagWords",     w: 5.0, b: 0.35 },
    { key: "conceptWords", w: 2.2, b: 0.20 },
    { key: "latexWords",   w: 2.0, b: 0.20 },
    { key: "descWords",    w: 2.5, b: 0.35 },
    { key: "ctxWords",     w: 1.2, b: 0.10 },
    { key: "bodyWords",    w: 0.5, b: 0.55 },
    { key: "glossWords",   w: 0.8, b: 0.30 },
    { key: "groupWords",   w: 1.0, b: 0.30 }
  ];
  // BM25 saturation. Deliberately large: in classic BM25, `tf` is how many TIMES a
  // term occurs, and saturation encodes "the fifth occurrence tells you little".
  // Here every field is a SET, so the pseudo-tf carries no frequency at all — it
  // is purely which fields matched. A small k1 therefore squashes the one signal
  // that matters: at k1 = 1.6 a hit in the card's NAME scored only 2.2x a hit
  // buried in its prose, and "nine point circle" lost to Medial Triangle. A large
  // k1 keeps the response near-linear in field importance while still damping a
  // term that happens to land in every field at once.
  let K1 = 8;
  const COVERAGE_MIN = 0.70;            // share of query IDF a card must explain
  // K1 / CORROB / SCALE and the field boosts above were grid-searched against
  // tools/eval-queries.json (148 labelled queries). Result vs the previous
  // hand-tuned scorer: top-1 129 -> 134, top-3 136 -> 143, MRR 0.902 -> 0.937,
  // with name and jargon queries both staying at 100%. Re-run tools/search-eval.html
  // after touching any of them.
  FIELDS.forEach(f => {
    f.avg = Math.max(1, ALL.reduce((n, e) => n + (e[f.key] ? e[f.key].size : 0), 0) / DOC_N);
  });
  // Per-entry, per-field length divisor, computed once at startup.
  ALL.forEach(e => {
    e.fieldNorm = FIELDS.map(f => {
      const size = e[f.key] ? e[f.key].size : 0;
      return 1 - f.b + f.b * (size / f.avg);
    });
  });
  const IDF_BASE = Math.log(1 + DOC_N / 40) || 1;      // a word on ~40 cards weighs 1.0
  // Frequencies for the derived fields (concepts and detail bodies) are kept in
  // their own table: the weights above are calibrated on the authored fields, and
  // folding hundreds of thousands of prose words into them would shift every
  // existing score.
  const AUX_DF = new Map();
  ALL.forEach(e => {
    const seen = new Set();
    [e.conceptWords, e.bodyWords, e.glossWords, e.groupWords].forEach(set => { if (set) for (const w of set) seen.add(w); });
    seen.forEach(w => AUX_DF.set(w, (AUX_DF.get(w) || 0) + 1));
  });
  // ---------- Spelling correction ----------
  // A mistyped word appears on zero cards, so `inCorpus` used to drop it from the
  // query entirely — before any fuzzy matching could run. That is why "stewert
  // theorem" returned nothing about Stewart: the only surviving token was
  // "theorem". Correcting an unknown token to its nearest real corpus word first
  // is both the fix and the right place for the logic, since it repairs the query
  // once instead of asking every card to tolerate the typo separately.
  //
  // Bucketed by first letter because `fuzzy` already requires the initials to
  // agree, so a lookup only scans a fraction of the vocabulary.
  const VOCAB_BY_INITIAL = new Map();
  (function () {
    const seen = new Set();
    const add = w => {
      if (w.length < 4 || seen.has(w)) return;
      seen.add(w);
      const k = w[0];
      if (!VOCAB_BY_INITIAL.has(k)) VOCAB_BY_INITIAL.set(k, []);
      VOCAB_BY_INITIAL.get(k).push(w);
    };
    DF.forEach((_, w) => add(w));
    AUX_DF.forEach((_, w) => add(w));
  })();

  // Nearest real word to a typo, or null. This is the standard noisy-channel
  // choice: fewest edits first, and among equally close candidates the one that
  // appears on the MOST cards. Preferring the rarest instead looks appealing but
  // is backwards — "triangel" then resolves to some obscure near-neighbour rather
  // than to "triangle", and the query is worse off than before it was corrected.
  function correctToken(tok) {
    if (tok.length < 4) return null;
    const bucket = VOCAB_BY_INITIAL.get(tok[0]);
    if (!bucket) return null;
    let best = null, bestDf = -1, bestDist = 99;
    for (const w of bucket) {
      if (!fuzzy(w, tok)) continue;
      const d = levBounded(w, tok, 3);
      const df = (DF.get(w) || 0) + (AUX_DF.get(w) || 0);
      if (d < bestDist || (d === bestDist && df > bestDf)) { bestDist = d; bestDf = df; best = w; }
    }
    return best;
  }

  // Bigrams get their own frequency table. They are far rarer than single words, so
  // their IDF is naturally high; without a table of their own that rarity would be
  // read against the unigram calibration and every pair would look equally decisive.
  const BG_DF = new Map();
  ALL.forEach(e => { for (const b of e.bigrams) BG_DF.set(b, (BG_DF.get(b) || 0) + 1); });
  const BG_MAX = Math.log(1 + DOC_N / 2) || 1;
  function bigramIdf(bg) {
    const df = BG_DF.get(bg);
    if (!df) return 0;
    return Math.min(1, Math.log(1 + DOC_N / (1 + df)) / BG_MAX);
  }

  const IDF_CACHE = new Map();
  function idfOf(word) {
    let v = IDF_CACHE.get(word);
    if (v !== undefined) return v;
    const df = DF.get(word);
    if (df) v = Math.log(1 + DOC_N / (1 + df)) / IDF_BASE;
    else {
      const aux = AUX_DF.get(word);
      // A word that appears nowhere in the library at all cannot tell two cards
      // apart, so it must not be treated as the distinctive one. "made" sits on
      // zero cards, yet counting it as rare was enough to sink every result for
      // "area of triangle made by connecting midpoints".
      v = aux ? Math.log(1 + DOC_N / (1 + aux)) / IDF_BASE : 0.3;
    }
    v = Math.max(0.3, Math.min(2.6, v));
    IDF_CACHE.set(word, v);
    return v;
  }
  function inCorpus(word) { return DF.has(word) || AUX_DF.has(word); }


  // Subject and group pages have real addresses, so Back, Forward and bookmarks work:
  //   #/formulas/geometry                   a Formulas subject (its topic tiles)
  //   #/formulas/geometry/circles           one topic of it
  //   #/methods/algebra                     a Methods (or Patterns) subject (its group tiles)
  //   #/methods/algebra/substitutions       one method group, or one pattern family
  // The address is the source of truth for which section is showing; render() reads it.
  // The first version of these addresses lived under #/reference and #/solving;
  // legacyRedirect() rewrites those in place.
  const slugOf = t => String(t).toLowerCase().replace(/&/g, "and").replace(/\$[^$]*\$/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  function sectionHash(secId, opts) {
    const o = opts || {};
    const sec = SECTIONS.find(x => x.id === secId);
    if (!sec) return "";
    if (!bySubject(sec)) {
      const t = o.topic != null && sec.subsections[o.topic] ? "/" + slugOf(sec.subsections[o.topic].title) : "";
      return "#/formulas/" + sec.id + t;
    }
    const sub = sec.subsections[o.sub != null ? o.sub : 0];
    const g = o.cluster != null && sub.groups && sub.groups[o.cluster] ? "/" + slugOf(sub.groups[o.cluster].title) : "";
    return "#/" + bookOf(sec) + "/" + slugOf(sub.title) + g;
  }
  // Formulas, Methods and Patterns have no main page of their own: the space's address opens
  // the subject last visited there (Geometry the first time). What a main page used to say,
  // the space's question and its recently opened cards, is behind the "i" beside its name in
  // the sidebar.
  const lastSubject = {};
  function spaceEntry(name) {
    if (lastSubject[name]) return lastSubject[name];
    const sec = SECTIONS.find(x => bookOf(x) === name);
    return sec ? sectionHash(sec.id, { sub: 0 }) : "#/practice";
  }
  // One quiz or flashcard pack: #/learn/quiz/trig-values, #/learn/cards/area-formulas. With /play it is running.
  const STUDY_SET_HASH = /^#\/learn\/(quiz|cards)\/([\w-]+?)(\/play)?$/;
  function legacyRedirect() {
    const h = location.hash;
    let to, m;
    if (h === "#/reference") to = spaceEntry("formulas");
    else if (h === "#/solving") to = spaceEntry("methods");
    else if ((m = h.match(/^#\/(formulas|methods|patterns)$/))) to = spaceEntry(m[1]);
    else if ((m = h.match(/^#\/reference\/(.+)$/))) to = "#/formulas/" + m[1];
    else if ((m = h.match(/^#\/solving\/(methods|patterns)\/(.+)$/))) to = "#/" + m[1] + "/" + m[2];
    // The problem database was folded into the Practice page; the lists overview now lives
    // under Learn (owner, 2026-10-31).
    else if (h === "#/problems") to = "#/practice";
    else if (h === "#/lists") to = "#/learn/lists";
    else if (h === "#/learn/lists" || STUDY_SET_HASH.test(h)) to = null;   // parts of Learn with their own addresses (getRoute)
    // The By Contest lists were removed (owner, 2026-10-31): the study routes cover them.
    else if (/^#\/list\/contest-(amc8|amc10|amc12|aime)$/.test(h)) to = "#/learn";
    // Special:Search opened as an address is that search.
    else if ((m = h.match(/^#\/(?:special\/)?search(?:\/(.*))?$/i)) && (!m[1] || !h.startsWith("#/search/"))) to = m[1] ? "#/search/" + m[1] : "#";
    // An address of the earlier textbooks, or of no page of a textbook.
    else to = Textbooks.redirect(h);
    if (to) history.replaceState(null, "", to);
  }
  // Go to an address; when it is already the address, re-render instead (no hashchange fires).
  function goHash(h) {
    if (location.hash === h || (!h && !location.hash)) renderCurrentPage(true);
    else location.hash = h;
  }

  // A card merged into another keeps working at its old address, so bookmarks and shared
  // links land on the card that absorbed it.
  const MERGED_IDS = { "sp-substitution": "symmetric-polynomial-strategies", "picks-triangular-lattice": "picks-theorem-general", "hexagon-diagonals": "regular-hexagon-area", "cyclic-quad-diagonals": "ptolemy-second-theorem", "same-remainder": "subtract-equal-remainders", "ramsey-33": "pigeonhole", "moser-circle": "plane-regions", "incenter-area-split": "inradius-area", "pairwise-sum-product": "useful-factorizations", "picks-with-holes": "picks-theorem" };
  function getRoute() {
    let m = location.hash.match(/^#\/f\/([\w-]+)$/);
    if (m && BY_ID[m[1]]) return { type: "formula", entry: BY_ID[m[1]] };
    if (m && BY_ID[MERGED_IDS[m[1]]]) return { type: "formula", entry: BY_ID[MERGED_IDS[m[1]]] };
    // A list's group editor has an address of its own (owner, 2026-12-23), so Back, Forward, reload
    // and bookmarks treat it as a page. Only the reader's own lists have one.
    m = location.hash.match(/^#\/list\/([\w-]+?)(\/edit)?$/);
    if (m && anyList(m[1])) return { type: "list", listId: m[1], edit: !!m[2] && !!getList(m[1]) };
    if (/^#\/lists$/.test(location.hash)) return { type: "lists" };
    m = location.hash.match(/^#\/problems(?:\/([a-z0-9-]+)\/(\d{4})(?:\/([a-z0-9-]+))?)?$/);
    if (m) return problemsReady && m[1] && !FAM_BY_SLUG[m[1]] && m[1] !== "chmmc" ? { type: "missing" }
      : { type: "problems", fam: m[1] || null, year: m[2] ? +m[2] : null, paper: m[3] || null };
    m = location.hash.match(/^#\/browse\/(topics|difficulty)(?:\/([\w.-]+)(?:\/(\d+))?)?$/);
    if (m && m[2] && (m[1] === "topics" ? !TOPIC_NODES.has(m[2]) : !m[3] && !/^\d+$/.test(m[2]))) return { type: "missing" };
    if (m) return m[1] === "topics" ? { type: "browse", kind: "topics", node: m[2] || null } : { type: "browse", kind: "difficulty", bin: m[3] ? +m[3] : /^\d+$/.test(m[2] || "") ? +m[2] : null };
    m = location.hash.match(/^#\/problem\/([\w-]+)$/);
    if (m && (!problemsReady || PROBLEM_BY_SLUG[m[1]])) return { type: "problem", slug: m[1] };
    // One tag page for every way in: a topic chip, a problem's type chip, the "Browse by Tag"
    // picker, and old #/topic/<id> addresses. #/tag/ takes one label or several joined by "+".
    m = location.hash.match(/^#\/topic\/([\w-]+)$/);
    if (m && TOPICS_BY_ID[m[1]]) return { type: "topic", labels: [TOPICS_BY_ID[m[1]].label] };
    m = location.hash.match(/^#\/tag\/(.+)$/);
    if (m) {
      let labels = [];
      try { labels = m[1].split("+").map(decodeURIComponent).filter(Boolean); } catch (e) {}
      if (labels.length) return { type: "topic", labels };
    }
    m = location.hash.match(/^#\/settings(?:\/(commands|credits))?$/);
    if (m) return { type: "settings", anchor: m[1] || null };
    m = location.hash.match(/^#\/formulas\/([\w-]+)(?:\/([\w-]+))?$/);
    if (m) {
      const sec = SECTIONS.find(x => x.id === m[1] && !bySubject(x));
      if (sec) {
        const t = m[2] ? sec.subsections.findIndex(sb => slugOf(sb.title) === m[2]) : -1;
        return { type: "home", section: { id: sec.id, topic: t >= 0 ? t : null, sub: null, cluster: null } };
      }
    }
    m = location.hash.match(/^#\/(methods|patterns)\/([\w-]+)(?:\/([\w-]+))?$/);
    if (m) {
      const sec = SECTIONS.find(x => x.id === "tools-" + m[1]);
      const i = sec ? sec.subsections.findIndex(sb => slugOf(sb.title) === m[2]) : -1;
      if (i >= 0) {
        const gs = sec.subsections[i].groups || [];
        const g = m[3] ? gs.findIndex(x => slugOf(x.title) === m[3]) : -1;
        return { type: "home", section: { id: sec.id, sub: i, topic: null, cluster: g >= 0 ? g : null } };
      }
    }
    m = location.hash.match(/^#\/practice\/retry\/([\w-]+)$/);
    if (m) return { type: "space", name: "practice", retrySlug: m[1] };
    m = location.hash.match(/^#\/practice\/set(?:\/([^/]+)(?:\/(review)(?:\/(\d+))?)?)?$/);
    if (m) return { type: "space", name: "practice", practiceSet: true,
      practiceSetId: m[1], practiceReview: !!m[2], practiceReviewIndex: m[3] == null ? null : Number(m[3]) - 1 };
    m = location.hash.match(/^#\/practice\/(card|topic)\/([\w.-]+)(?:\?(?:similar=([\w.-]+)|elo=(\d{1,4})))?$/);
    if (m && (m[1] === "card" ? BY_ID[m[2]] : TOPIC_NODES.has(m[2]))) {
      return { type: "space", name: "practice", practiceMode: m[1], practiceId: m[2], similarTo: m[1] === "topic" ? m[3] : undefined,
        practiceElo: m[4] ? Number(m[4]) : undefined };
    }
    // The parts of Practice and Learn that other pages link to have addresses, so Back, a reload or a
    // copied link opens the page at that part.
    if (location.hash === "#/practice/mock") return { type: "space", name: "practice", practiceAnchor: "pr-mock" };
    if (location.hash === "#/learn/lists") return { type: "space", name: "learn", practiceAnchor: "pr-study" };
    if (location.hash === "#/practice/contests") return { type: "space", name: "practice", practiceAnchor: "pr-contests" };
    // A contest page's Mock this paper link names its paper in the address (audit item 178), so a
    // new tab, a copied link or Back opens the mock form with that paper chosen.
    m = location.hash.match(/^#\/practice\/mock\/([^/]+)$/);
    if (m) { let label = null; try { label = decodeURIComponent(m[1]); } catch (e) {}
      return { type: "space", name: "practice", practiceAnchor: "pr-mock", mockPreset: label }; }
    if (location.hash === "#/arena") return { type: "space", name: "arena" };
    const arenaSession = /^#\/arena\/session(?:\/([1-9]\d*))?$/.exec(location.hash);
    if (arenaSession) return { type: "space", name: "arena", playing: true, index: Number(arenaSession[1] || 1) - 1 };
    const arenaReview = /^#\/arena\/review\/([a-z0-9.-]+)(?:\/([1-9]\d*))?$/i.exec(location.hash);
    if (arenaReview) return { type: "space", name: "arena", review: arenaReview[1], reviewProblem: arenaReview[2] ? Number(arenaReview[2]) - 1 : null };
    if (location.hash === "#/practice") return { type: "space", name: "practice" };
    if (location.hash === "#/learn") return { type: "space", name: "learn" };
    m = location.hash.match(STUDY_SET_HASH);
    if (m) return studySet(m[1], m[2]) ? { type: "space", name: "learn", studySet: { kind: m[1], id: m[2], play: !!m[3] } } : { type: "missing" };
    const page = Textbooks.parse(location.hash);
    if (page) return page;
    m = location.hash.match(/^#\/special\/([^/]+)(?:\/(.*))?$/);
    if (m) {
      // A stray % in a typed or pasted address would make decodeURIComponent throw; keep the raw text.
      let arg = m[2] || ""; try { arg = decodeURIComponent(arg); } catch (e) {}
      return { type: "special", name: m[1].toLowerCase(), arg };
    }
    m = location.hash.match(/^#\/search\/(.+)$/);
    if (m) {
      let query = m[1]; try { query = decodeURIComponent(query); } catch (e) {}
      if (query.trim()) return { type: "home", searchQuery: query };
    }
    // An address of the app's own form that names nothing: a mistyped or outdated link.
    if (/^#\/./.test(location.hash)) return { type: "missing" };
    return { type: "home" };
  }

  // Each history entry remembers where the reader was on it, so Back and Forward return there,
  // while a fresh click always opens at the top. The position lives in history.state (written
  // with replaceState, debounced): a new entry starts with no state, a revisited one has it.
  // Besides the pixel offset it saves an anchor: the element with an id at the top of the view
  // and how far below the top it sat. A page laid out again on Back can come out a few pixels
  // taller or shorter above that point (math and figures render lazily), so restoring the raw
  // offset left the page shifted; restoring the anchor puts the same card back in the same place.
  // While a page's files load, "Loading…" stands in its place and the browser moves to the top. That is not a
  // place the reader left, so nothing is saved until the page is drawn (2026-12-28: it was, and a link that named
  // a problem then opened at the top, as if the reader had come back to it).
  let scrollSaveTimer = 0, pageDrawn = false;
  function scrollAnchor() {
    const bar = document.querySelector(".topbar");
    const yTop = (bar ? bar.getBoundingClientRect().bottom : 0) + 8;
    const box = $content.getBoundingClientRect();
    let el = document.elementFromPoint(box.left + Math.min(box.width / 2, 260), yTop);
    while (el && el !== $content && !el.id) el = el.parentElement;
    if (!el || el === $content || !$content.contains(el)) {
      // Nothing with an id under that point: take the first element with an id that is still
      // on screen below the bar.
      el = [...$content.querySelectorAll("[id]")].find(e => e.getBoundingClientRect().bottom > yTop) || null;
      if (!el) return null;
    }
    // The point can fall in the gap between two cards, on the section that holds them all. Its top may be
    // far above, past cards that come out taller or shorter next time, so take what is on screen in it.
    const inner = [...el.querySelectorAll("[id]")].find(e => {
      const r = e.getBoundingClientRect();
      return r.height && r.bottom > yTop && !e.closest("svg");
    });
    if (inner && inner.getBoundingClientRect().top < window.innerHeight) el = inner;
    return { a: el.id, o: el.getBoundingClientRect().top };
  }
  function saveScrollPlace() {
    clearTimeout(scrollSaveTimer);
    if (!pageDrawn) return;
    try { history.replaceState(Object.assign({}, history.state, { y: window.scrollY }, scrollAnchor() || { a: null }), ""); } catch (e) {}
  }
  window.addEventListener("scroll", () => {
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(saveScrollPlace, 150);
  }, { passive: true });
  // Going back changes the address a moment before the page is drawn. A save still waiting then would
  // write the place of the page being left into the entry gone back to, which opened at the top.
  window.addEventListener("popstate", () => clearTimeout(scrollSaveTimer));
  function openFormula(id) {
    location.hash = "#/f/" + id;
  }

  // ---------- Study lists (named collections, persisted per-browser) ----------
  // One data structure holds every list; "starred" is a built-in list so the
  // one-click star and the named study lists share the same storage. Older
  // installs kept a bare "mq-stars" array — migrate it into the Starred list.
  let lists;
  let listsBase = null;   // the stored text this tab last read or wrote
  function loadLists() {
    let raw = null;
    try { raw = localStorage.getItem("mq-lists"); lists = JSON.parse(raw || "null"); } catch (e) { lists = null; }
    listsBase = lists ? raw : null;
    if (!lists || !Array.isArray(lists.items)) {
      // Saved lists that can't be read are copied aside once before a fresh record replaces them,
      // and a note says so (audit item 107); missing lists are simply started.
      if (raw) {
        try { if (localStorage.getItem("mq-lists-unreadable") == null) localStorage.setItem("mq-lists-unreadable", raw); } catch (e) {}
        setTimeout(() => toast("Your saved lists couldn't be read, so they start fresh. The old record is kept in this browser under mq-lists-unreadable.", 8000), 600);
      }
      let migrated;
      try { migrated = JSON.parse(localStorage.getItem("mq-stars") || "[]"); } catch (e) { migrated = []; }
      lists = { items: [{ id: "starred", name: "Starred", ids: migrated, builtin: true }] };
      saveLists();
    }
    if (!lists.items.some(l => l.id === "starred")) {
      lists.items.unshift({ id: "starred", name: "Starred", ids: [], builtin: true });
    }
    // DO NOT prune ids against BY_ID here, however tempting it looks. This used to read
    //     lists.items.forEach(l => { l.ids = l.ids.filter(id => BY_ID[id]); });
    // to drop ids left behind by a renamed card. But BY_ID is built from the data files,
    // and `SECTIONS` is `[]` if any of them failed to load, so a single mistyped `?v=` or a
    // half-populated cache emptied every saved list in memory -- and the next saveLists(),
    // one star-click away, wrote that emptiness to storage permanently. Reproduced: with
    // number-theory.js missing, a five-card list dropped to two, and restoring the file did
    // not bring them back.
    //
    // Nothing needs the prune. Every render path already skips ids that do not resolve
    // (`.map(id => BY_ID[id]).filter(Boolean)`), so an id the library cannot currently see
    // is invisible rather than broken, and it reappears intact when the data does.
  }
  // Takes in what another tab saved since this one last read or wrote the lists, keeping what
  // changed here (js/tab-sync.js). The list objects stay the same ones, since open pages hold them.
  function pullLists() {
    let raw = null, stored = null;
    try { raw = localStorage.getItem("mq-lists"); if (raw != null && raw !== listsBase) stored = JSON.parse(raw); } catch (e) {}
    if (!stored || !Array.isArray(stored.items)) return false;
    const merged = window.TabSync.mergeLists(JSON.parse(listsBase || "null"), lists, stored);
    const held = new Map(lists.items.map(l => [l.id, l]));
    lists.items = merged.items.map(l => {
      const mine = held.get(l.id);
      if (!mine || mine === l) return l;
      for (const key of Object.keys(mine)) if (!(key in l)) delete mine[key];
      return Object.assign(mine, l);
    });
    listsBase = raw;
    return true;
  }
  function saveLists() {
    pullLists();
    try { const text = JSON.stringify(lists); localStorage.setItem("mq-lists", text); listsBase = text; return true; }
    catch (e) { return storageFailed(); }
  }
  function getList(id) { return lists.items.find(l => l.id === id); }
  function inList(listId, fid) { const l = getList(listId); return !!l && l.ids.indexOf(fid) !== -1; }
  function toggleMembership(listId, fid) {
    const l = getList(listId); if (!l) return;
    const i = l.ids.indexOf(fid);
    if (i === -1) l.ids.push(fid);
    else {
      l.ids.splice(i, 1);
      if (Array.isArray(l.groupedIds)) l.groupedIds = l.groupedIds.filter(id => id !== fid);
      for (const key of ["customSections", "customOff"]) {
        if (Array.isArray(l[key])) l[key].forEach(sec => { sec.ids = sec.ids.filter(id => id !== fid); });
      }
    }
    return saveLists();
  }
  function addManyToList(listId, fids) {
    const l = getList(listId); if (!l) return 0;
    let n = 0;
    fids.forEach(f => { if (BY_ID[f] && l.ids.indexOf(f) === -1) { l.ids.push(f); n++; } });
    saveLists();
    return n;
  }
  function createList(name) {
    const id = "l_" + Math.random().toString(36).slice(2, 8);
    let title = (name || "").trim();
    if (!title) {
      const taken = new Set(lists.items.map(l => l.name));
      title = "Untitled list";
      let next = 2;
      while (taken.has(title)) title = "Untitled list " + next++;
    }
    lists.items.push({ id, name: title, ids: [] });
    saveLists();
    return id;
  }
  function renameList(id, name) { const l = getList(id); if (l && name.trim()) { l.name = name.trim(); saveLists(); } }
  function deleteList(id) { const l = getList(id); if (l && !l.builtin) { lists.items = lists.items.filter(x => x.id !== id); saveLists(); } }

  loadLists();

  // Curated built-in study sets (read-only). These are cross-cutting sets, so they
  // keep the deliberate file order (contest tiers, then methods, then curiosities)
  // rather than being grouped by subject. Unknown ids are dropped at load.
  // `sections` is the source of truth in built-in-lists.js; `ids` is flattened from it here
  // so every downstream consumer (anyList, listPreview, the user-list copy flow) keeps working
  // against a plain array and nothing is duplicated in the data file. A list written the old
  // way, with a bare `ids`, still loads.
  const BUILTIN_LISTS = (window.MATH_BUILTIN_LISTS || [])
    .map((l, i) => {
      const secs = (l.sections || [{ title: "", note: "", ids: l.ids || [] }])
        .map(sec => ({ title: sec.title || "", note: sec.note || "", ids: (sec.ids || []).filter(id => BY_ID[id]) }))
        .filter(sec => sec.ids.length);
      return { id: l.id, name: l.name, subject: l.subject, kind: l.kind || "route", tier: l.tier || "",
               blurb: l.blurb || "", sections: secs,
               ids: secs.reduce((a, sec) => a.concat(sec.ids), []), builtinSet: true, _i: i };
    })
    .filter(l => liveCount(l))
    .sort((a, b) => a._i - b._i);
  const BUILTIN_BY_ID = {};
  BUILTIN_LISTS.forEach(l => { BUILTIN_BY_ID[l.id] = l; });
  function anyList(id) { return getList(id) || BUILTIN_BY_ID[id]; }
  // Displayed counts use the ids the library can currently resolve, while storage keeps
  // every id the reader put there. The two differ only while a data file is missing, and
  // that is exactly when the stored ids must not be touched -- see loadLists().
  function liveIds(l) { return (l && l.ids ? l.ids : []).filter(id => BY_ID[id]); }
  function liveCount(l) { return liveIds(l).length; }

  function starBtnHtml(id) {
    const on = inList("starred", id);
    return `<button class="star-btn${on ? " starred" : ""}" data-star="${id}" aria-label="Star for later" aria-pressed="${on}" title="${on ? "Starred" : "Star for later"}">${uiIcon(on ? "star" : "star-outline")}</button>`;
  }
  // Add-to-list opener: a plain "+".
  function addListBtnHtml(id) {
    return `<button class="addlist-btn" data-addlist="${id}" title="Add to a study list" aria-label="Add to a study list">${uiIcon("plus")}</button>`;
  }
  function refreshAddListButtons() { /* the button is a static "+"; nothing to refresh */ }

  // ---------- Add-to-list popover + toast ----------
  let menuEl = null;
  function closeListMenu() {
    if (!menuEl) return;
    if (menuEl._anchor.hasAttribute("aria-expanded")) menuEl._anchor.setAttribute("aria-expanded", "false");
    menuEl.remove();
    menuEl = null;
    document.removeEventListener("mousedown", onDocDown, true);
    document.removeEventListener("keydown", onMenuKey, true);
    window.removeEventListener("resize", placeMenu);
  }
  // Turning a phone or resizing the window moves the button, so the popup is placed beside it again.
  function placeMenu() { if (menuEl) positionMenu(menuEl, menuEl._anchor); }
  function onDocDown(e) {
    if (menuEl && !menuEl.contains(e.target) && !menuEl._anchor.contains(e.target) && !e.target.closest("[data-addlist]")) closeListMenu();
  }
  function onMenuKey(e) { if (e.key === "Escape") closeListMenu(); }

  // SVG glyphs: gold star for the built-in Starred list, a
  // small accent diamond for every other list.
  function listGlyph(l) {
    return l.id === "starred" ? `<span class="list-star">${uiIcon("star")}</span>` : `<span class="list-ico">${uiIcon("diamond")}</span>`;
  }
  // One small popup under the button that opened it, with a title line. The add-to-list menu and the
  // explanation of a textbook problem's mark are both this popup. A second click on the button, a click
  // elsewhere or Escape closes it. Returns null when the click closed it.
  function openSmallPopup(anchor, title, html) {
    const wasOpen = menuEl && menuEl._anchor === anchor;
    closeListMenu();
    if (wasOpen) return null;
    menuEl = document.createElement("div");
    menuEl.className = "listmenu";
    menuEl._anchor = anchor;
    menuEl.innerHTML = `
      <div class="lm-title">${title}</div>
      ${html}`;
    document.body.appendChild(menuEl);
    positionMenu(menuEl, anchor);
    if (anchor.hasAttribute("aria-expanded")) anchor.setAttribute("aria-expanded", "true");
    setTimeout(() => {
      document.addEventListener("mousedown", onDocDown, true);
      document.addEventListener("keydown", onMenuKey, true);
    }, 0);
    window.addEventListener("resize", placeMenu);
    return menuEl;
  }
  // Add-to-list popover for one formula: membership checkboxes + create-new.
  // (Bulk selections create their own new list instead of piling into an existing one.)
  function openListMenu(anchor, fid) {
    const rows = lists.items.map(l =>
      `<li><label class="lm-row"><input type="checkbox" data-lm-toggle="${l.id}"${inList(l.id, fid) ? " checked" : ""}><span class="lm-emoji">${listGlyph(l)}</span><span class="lm-name">${escapeAttr(l.name)}</span></label></li>`
    ).join("");
    const menu = openSmallPopup(anchor, "Add to study list", `
      <ul class="lm-list">${rows}</ul>
      <form class="lm-new"><input type="text" placeholder="New list name&hellip;" aria-label="New list name" maxlength="40" autocomplete="off"><button type="submit" class="hp-btn hp-btn-soft">Create</button></form>`);
    if (!menu) return;
    menu._fid = fid;
    menu.addEventListener("change", onMenuChange);
    menu.addEventListener("submit", onMenuSubmit);
  }
  function positionMenu(el, anchor) { positionFloat(el, anchor, 244); }
  // Clamps on both axes. `preferAbove` puts the box over the anchor, which is what a hover
  // preview wants so it never covers the text you are still reading; it falls back to below
  // when there is no room up there. The add-to-list menu keeps the opposite preference.
  // `at` is the pointer position, when the caller has one. An inline link that wraps across
  // two lines has a bounding box spanning BOTH fragments — tall, and starting at the first
  // line's left edge — so anchoring to it put the box up and to the side of the word the
  // reader was actually pointing at. getClientRects() gives one rect per line fragment, so
  // the fragment under the pointer is used instead.
  function fragmentUnder(anchor, at) {
    const rects = [...anchor.getClientRects()];
    if (rects.length < 2 || !at) return anchor.getBoundingClientRect();
    const hit = rects.find(r => at.y >= r.top - 1 && at.y <= r.bottom + 1
                             && at.x >= r.left - 1 && at.x <= r.right + 1);
    if (hit) return hit;
    return rects.reduce((best, r) => {
      const d = Math.abs((r.top + r.bottom) / 2 - at.y);
      return d < best.d ? { d, r } : best;
    }, { d: Infinity, r: rects[0] }).r;
  }

  function positionFloat(el, anchor, w, preferAbove, at) {
    const r = fragmentUnder(anchor, at);
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const fixed = el.closest("dialog[open]");
    const scrollX = fixed ? 0 : window.scrollX, scrollY = fixed ? 0 : window.scrollY;
    w = Math.min(w, vw - 16);   // a phone narrower than the popup: keep 8px each side
    el.style.width = w + "px";
    const left = (at ? at.x - w / 2 : r.left) + scrollX;
    el.style.left = Math.max(8 + scrollX, Math.min(left, scrollX + vw - w - 8)) + "px";
    const h = el.offsetHeight || 160;
    const fitsAbove = r.top - 6 - h >= 8;
    const fitsBelow = r.bottom + 6 + h <= vh - 8;
    const above = preferAbove ? (fitsAbove || !fitsBelow) : !fitsBelow && fitsAbove;
    el.style.top = (above ? Math.max(8 + scrollY, r.top + scrollY - h - 6)
                          : r.bottom + scrollY + 6) + "px";
  }
  function syncStarButtons(fid) {
    const on = inList("starred", fid);
    document.querySelectorAll(`.star-btn[data-star="${fid}"]`).forEach(b => {
      b.classList.toggle("starred", on); b.innerHTML = uiIcon(on ? "star" : "star-outline");
      b.title = on ? "Starred" : "Star for later";
      b.setAttribute("aria-pressed", String(on));
    });
  }
  function onMenuChange(e) {
    const cb = e.target.closest("[data-lm-toggle]");
    if (!cb || !menuEl) return;
    const fid = menuEl._fid;
    const saved = toggleMembership(cb.dataset.lmToggle, fid);   // toggle = can never add twice
    refreshAddListButtons(fid);
    syncStarButtons(fid);
    if (cb.dataset.lmToggle === "starred") noteStar(fid, saved, menuEl);
  }
  function onMenuSubmit(e) {
    e.preventDefault();
    if (!menuEl) return;
    const inp = menuEl.querySelector(".lm-new input");
    const name = inp ? inp.value.trim() : "";
    const fid = menuEl._fid;
    const id = createList(name);
    const l = getList(id);
    addManyToList(id, [fid]);
    refreshAddListButtons(fid);
    toast(`Created ${listGlyph(l)} ${escapeAttr(l.name)} &middot; added 1`);
    closeListMenu();
    const rt = getRoute();
    if (rt.type === "list" || rt.type === "lists") render();
  }

  let toastTimer = null, toastNow = null;   // toastNow: the note on the screen, { minor }
  // A mouse or touch press never leaves a focus ring (owner, 2026-12-14). The CSS hides :focus-visible while the root
  // carries data-pointer. The rings come back once a key moves the focus: Tab, or an arrow, Home or End that lands on
  // another control. Any other key, such as Enter after a click or Shift in a shortcut, does not outline what was
  // clicked (owner, 2026-12-26).
  document.addEventListener("pointerdown", () => { document.documentElement.dataset.pointer = ""; }, true);
  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey) return;
    if (e.key === "Tab") delete document.documentElement.dataset.pointer;
    else if (/^(Arrow|Home$|End$)/.test(e.key)) {
      const before = document.activeElement;
      setTimeout(() => { if (document.activeElement !== before) delete document.documentElement.dataset.pointer; });
    }
  }, true);

  // Hover labels (owner, 2026-12-14): a control's title shows in the app's own label, the look of
  // the textbook rail's chapter labels, rather than the browser's plain one. The title moves to
  // data-hint the first time the pointer or keyboard reaches it, so the browser's label never
  // shows; a control with no words of its own keeps them as its accessible name, and one with
  // words keeps the title as its description. The label can be pointed at (it stays while the
  // pointer moves onto it), Escape closes it, and inside an open popup it is drawn in the popup,
  // above the page's top layer. Math in a label is typeset. The Hover captions setting turns the
  // labels on; off (the default), no label shows, the browser's included, and the names and
  // descriptions for screen readers stay.
  (() => {
    let tip = null, timer = 0, leave = 0, owner = null, quiet = null;   // quiet: just pressed, so no label until the pointer leaves it
    const hide = () => { clearTimeout(timer); clearTimeout(leave); owner = null; if (tip) tip.hidden = true; };
    const show = t => {
      if (state.hoverLabels !== "on" || !t.isConnected || !t.dataset.hint) return;
      if (!tip) { tip = document.createElement("div"); tip.className = "app-tip"; tip.id = "app-tip"; tip.setAttribute("role", "tooltip"); }
      const host = t.closest("dialog[open]") || document.body;
      if (tip.parentNode !== host) host.appendChild(tip);
      tip.textContent = t.dataset.hint; tip.hidden = false;
      if (/\$[^$]+\$/.test(t.dataset.hint) && window.renderMathInElement)
        renderMathInElement(tip, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
      const r = t.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      const top = r.bottom + 8 + h > innerHeight - 8 ? r.top - h - 8 : r.bottom + 8;
      tip.style.top = Math.max(8, top) + "px";
      tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
    };
    const from = node => {
      const t = node && node.closest && node.closest("[title], [data-hint]");
      if (!t || t.hasAttribute("data-tip") || t.closest("svg, .pv-track")) return null;
      const title = t.getAttribute("title");
      if (title) {
        t.dataset.hint = title; t.removeAttribute("title");
        if (!t.hasAttribute("aria-label") && !t.textContent.trim()) t.setAttribute("aria-label", title);
        else if (!t.hasAttribute("aria-description") && title !== (t.getAttribute("aria-label") || t.textContent.trim())) t.setAttribute("aria-description", title);
      }
      return t.dataset.hint ? t : null;
    };
    document.addEventListener("mouseover", e => {
      if (tip && !tip.hidden && tip.contains(e.target)) { clearTimeout(leave); return; }
      const t = from(e.target); if (t === owner) { clearTimeout(leave); return; }
      // Leaving for plain page: a short pause, so the pointer can cross onto the label.
      if (!t && owner && tip && !tip.hidden) { clearTimeout(leave); leave = setTimeout(hide, 150); quiet = null; return; }
      hide(); if (t === quiet) return;
      quiet = null; if (!t) return;
      owner = t; timer = setTimeout(() => show(t), 450);
    });
    document.addEventListener("focusin", e => {
      const t = from(e.target); hide();
      if (t && t.matches(":focus-visible")) { owner = t; show(t); }
    });
    window.addEventListener("pointerdown", e => { quiet = owner || from(e.target); hide(); }, true);
    ["focusout", "scroll", "hashchange"].forEach(ev => window.addEventListener(ev, hide, true));
    document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); }, true);
  })();

  // A short note at the bottom of the screen. It is a polite live region, so screen readers say it
  // without moving focus; a failure (ms given) stays longer than a quick confirmation.
  // There is one note at a time, and a new one replaces the last. A minor one (a card starred) never
  // replaces another kind of note, and goes above `clearOf`, the control in use, if it would cover it.
  function toast(msg, ms = 1900, { minor = false, clearOf = null } = {}) {
    if (minor && toastNow && !toastNow.minor) return;
    const now = toastNow = { minor };
    let t = document.getElementById("mq-toast");
    const fresh = !t;
    if (fresh) { t = document.createElement("div"); t.id = "mq-toast"; t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    const show = () => {
      if (toastNow !== now) return;
      t.innerHTML = msg;
      t.style.bottom = "";
      const r = clearOf?.getBoundingClientRect(), side = (document.documentElement.clientWidth - t.offsetWidth) / 2;
      if (r && r.right > side && r.left < side + t.offsetWidth && r.bottom > innerHeight - t.offsetHeight - 34 && r.top > t.offsetHeight + 16)
        t.style.bottom = innerHeight - r.top + 8 + "px";
      t.classList.add("show");
    };
    // A region that is new to the page is announced only when its text changes after it exists.
    if (fresh) requestAnimationFrame(show); else show();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove("show"); toastNow = null; }, ms);
  }
  // A card starred gets a note; taking a star off gets none, nor does adding a card to another list (owner, 2026-12-26).
  // Without a save there is no note, since the storage warning speaks then. A star taken off ends the note about it.
  function noteStar(fid, saved, clearOf) {
    if (inList("starred", fid)) { if (saved) toast(`Added to ${listGlyph(getList("starred"))} Starred`, 1900, { minor: true, clearOf }); }
    else if (toastNow?.minor) { clearTimeout(toastTimer); toastNow = null; document.getElementById("mq-toast")?.classList.remove("show"); }
  }

  // A search has an address, so it can be reloaded, bookmarked and shared, and Back returns to
  // the page it was started from. Editing the words changes the address in place: one search is
  // one step in the history, however many keys it took. `typed` marks a step made from the box.
  const searchHref = query => "#/search/" + encodeURIComponent(query.trim());
  function showSearch(value, { fresh = false } = {}) {
    state.adv = null;
    state.query = value;
    const href = searchHref(value);
    if (location.hash !== href) {
      if (getRoute().searchQuery != null && !fresh) history.replaceState({ typed: !!history.state?.typed }, "", href);
      else {
        saveScrollPlace();
        if (onPracticeSet()) pausePractice();
        history.pushState({ typed: true }, "", href);
      }
    }
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function openSearch(query) { $search.value = query; showSearch(query, { fresh: true }); }
  // The words in the box and the results follow the address: Back, Forward, a link or a reload.
  function followSearchAddress() {
    const route = getRoute();
    if (route.searchQuery != null) {
      state.adv = null;
      if (state.query.trim() !== route.searchQuery.trim()) state.query = route.searchQuery;
      if ($search.value.trim() !== route.searchQuery.trim()) $search.value = route.searchQuery;
    } else if (route.type === "home" && state.query) {
      state.query = $search.value = "";
    }
  }

  function sectionCount(section) {
    return section.subsections.reduce((n, sub) => n + sub.formulas.length, 0);
  }

  // How many cards of a subsection, or of one cluster inside it, survive that section's
  // filters. The sidebar greys out a link whose count is 0 and ignores clicks on it: the
  // subsection is not rendered at all then, so there is nowhere for the click to go.
  function navLinkCount(sectionId, subIdx, clusterIdx) {
    const section = SECTIONS.find(s => s.id === sectionId);
    const sub = section && section.subsections[subIdx];
    if (!sub) return 0;
    const ids = clusterIdx === undefined || !sub.groups
      ? sub.formulas.map(f => f.id)
      : (sub.groups[clusterIdx] || { ids: [] }).ids;
    return ids.filter(id => BY_ID[id] && passesFilter(BY_ID[id].formula)).length;
  }
  const navLinkArgs = a =>
    [a.dataset.section, +a.dataset.sub, a.dataset.cluster === undefined ? undefined : +a.dataset.cluster];

  // Ranks for ordering: the contest tier first, then importance inside the tier.
  const IMP_RANK = { high: 0, medium: 1, low: 2, lower: 3, lowest: 4 };
  const tierRank = f => TIER_RANK[tierKey(f)] !== undefined ? TIER_RANK[tierKey(f)] : 9;
  const impRank = f => IMP_RANK[f.importance] !== undefined ? IMP_RANK[f.importance] : 9;
  const labelRank = f => tierRank(f) * 10 + impRank(f);
  // The one gate every card list goes through. The filter is global, not per section, so a card
  // listed in two subjects (ALSO_LISTED_IN) is judged the same way in both.
  function passesFilter(f) {
    const af = state.filter;
    return af.tiers.has(tierKey(f)) && af.importances.has(f.importance);
  }
  const filterActive = () => state.filter.tiers.size < TIER_KEYS.length
    || state.filter.importances.size < IMP_TIERS.length;

  // ---------- Search ----------

  // BM25F pseudo term-frequency for one token against one card.
  //
  // Exact hits count fully; prefix, substring and edit-distance hits count for
  // less. Field contributions combine as STRONGEST + a fraction of the rest.
  //
  // Textbook BM25F sums the fields, but that is only sound when each field
  // contributes a real term count. With binary word sets, plain summing lets a
  // card that mentions a word in five weak fields outscore the card that has it
  // in its NAME — measured: "nine point circle" returned Medial Triangle first
  // and the Nine-Point Circle third. The previous scorer avoided this by taking
  // only the max field, which threw away corroboration instead. Taking the max
  // plus a discounted remainder keeps the field hierarchy intact while still
  // letting agreement across fields break ties.
  //
  // Also returns the indexed word that actually matched, so rarity is taken from
  // what matched rather than what was typed: "circum" against "circumradius"
  // should inherit how rare "circumradius" is.
  const EXACT = 1, PREFIX = 0.6, SUBSTR = 0.4, FUZZ = 0.5;
  let CORROB = 0.15;                    // credit given to fields beyond the strongest
  // BM25 returns a score per token bounded by that token's IDF (about 0.3-2.6), so
  // a whole query totals roughly 1-8. The whole-query bonuses below (exact name,
  // tag phrase) and mathMatchScore were calibrated against the previous scorer,
  // whose per-token scores ran 4-51. Left unscaled, any bonus that fired buried
  // everything else and any card without one was ranked on near-flat noise —
  // which is how "factor x^4 + 4" stopped returning its own card. Scaling the
  // token sum back into the original range keeps every one of those constants
  // meaningful instead of re-tuning them all.
  let SCALE = 70;

  function fieldTf(entry, tok) {
    let sum = 0, max = 0, best = null, bestScore = 0, exact = false;
    const add = (c, w, matched) => {
      sum += c;
      if (c > max) max = c;
      if (w > bestScore) { bestScore = w; best = matched; }
    };
    for (let i = 0; i < FIELDS.length; i++) {
      const set = entry[FIELDS[i].key];
      if (set && set.has(tok)) {
        exact = true;
        add(FIELDS[i].w * EXACT / entry.fieldNorm[i], FIELDS[i].w, tok);
      }
    }
    if (exact) return { tf: max + CORROB * (sum - max), word: best };
    if (tok.length < 3) return { tf: 0, word: tok };
    // Nothing matched exactly, so fall back to the looser matchers — but only on
    // the authored fields. Scanning the detail body word by word for every query
    // token would dominate the cost of a query, for the weakest evidence there is.
    for (let i = 0; i < FIELDS.length; i++) {
      const f = FIELDS[i];
      if (f.key === "bodyWords") continue;
      const set = entry[f.key];
      if (!set || !set.size) continue;
      let q = 0, matched = null;
      for (const w of set) if (w.startsWith(tok)) { q = PREFIX; matched = w; break; }
      if (!q) for (const w of set) {
        if (w.length > tok.length && w.indexOf(tok) !== -1) { q = SUBSTR; matched = w; break; }
      }
      if (!q && tok.length >= 4) for (const w of set) if (fuzzy(w, tok)) { q = FUZZ; matched = w; break; }
      if (!q) continue;
      add(f.w * q / entry.fieldNorm[i], f.w * q, matched);
    }
    return { tf: max + CORROB * (sum - max), word: best || tok };
  }

  // Levenshtein distance with an early-exit cap (returns cap+1 once exceeded).
  // Edit distance where swapping two adjacent letters counts as ONE edit (optimal string
  // alignment), since that is the commonest typing slip there is. Plain Levenshtein charged
  // it two, so "descrate" sat as far from "descarte" as from "describe", the tie went to the
  // commoner word, and the search for Descartes' theorem found nothing about Descartes.
  function levBounded(a, b, cap) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > cap) return cap + 1;
    let pp = null, prev = [], prevBest = 0; for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= n; j++) {
        const c = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c);
        if (pp && j > 1 && a.charCodeAt(i - 1) === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1))
          cur[j] = Math.min(cur[j], pp[j - 2] + 1);
        if (cur[j] < best) best = cur[j];
      }
      // A transposition reaches back two rows, so give up only once two rows in a row
      // are past the cap.
      if (best > cap && prevBest > cap) return cap + 1;
      pp = prev; prev = cur; prevBest = best;
    }
    return prev[n];
  }

  // Typo tolerance: the first letter must agree and the edit budget scales with
  // word length (short words get 1 edit, long words up to 3), so "stewert"→
  // "stewart", "recurrance"→"recurrence", "triangel"→"triangle" and
  // "bretschinder"→"bretschneider" all match without pulling in unrelated words.
  function fuzzy(a, b) {
    if (a.length < 4 || b.length < 4) return false;
    if (a[0] !== b[0]) return false;
    const longest = Math.max(a.length, b.length);
    if (longest < 8 && a.slice(0, 2) !== b.slice(0, 2)) return false;   // short words: share a 2-char prefix
    const cap = longest >= 9 ? 3 : longest >= 6 ? 2 : 1;
    return levBounded(a, b, cap) <= cap;
  }

  function expandToken(tok) {
    return SYNONYMS[tok] ? [tok, ...SYNONYMS[tok].map(normWord)] : [tok];
  }

  // Grid-searched against tools/eval-queries.json AND a separate 78-query probe set
  // written by imagining how a reader would describe a theorem without knowing its
  // name. Phrase matching was the single biggest win of the whole rebuild:
  // eval top-1 144 -> 152, probe top-1 49 -> 53. Both channels had been failing on
  // plainly-worded questions because every individual word in them is common; the
  // word PAIR is what carries the intent.
  let BIGRAM_W = 50;
  // A match through a synonym counts for less than the word itself. At full weight a bare
  // "pick" found Harmonic Addition (Linear Combination) through pick -> combination and ranked
  // it above Pick's Theorem, whose name IS the word; dropping the synonym instead lost
  // "how many ways to pick 3 people from 10" entirely. Discounting keeps both readings.
  // Measured 2026-09-25 (eval top-1 / MRR; probe 1; probe 2):
  //   1.0  164/185 0.926   50/78   46/77      0.75  167/185 0.937   51/78   47/77
  //   0.6  168/185 0.939   50/78   46/77      0.5   167/185 0.937   48/78   47/77
  // 0.6 wins the eval by one query but gives it back on both probe sets, which is what
  // fitting the list looks like; 0.7-0.8 is the plateau, and 0.75 sits in its middle.
  let SYN_W = 0.75;

  function scoreEntry(entry, queryLower, tokens, mathForms, queryBigrams, typed) {
    let total = 0;
    // Coverage replaces the old weak-link penalty AND the dead-word slack rule
    // with a single number: what share of the query's *information* this card
    // accounts for, measured in IDF rather than in word count. Failing to match
    // "triangle" costs almost nothing; failing to match "frobenius" is fatal.
    // That is the same intent the two old heuristics had, without them being able
    // to compound into each other unpredictably.
    let covered = 0, demand = 0;

    for (const tok of tokens) {
      let bestTf = 0, bestWord = tok;
      for (const t of expandToken(tok)) {
        const r = fieldTf(entry, t);
        const tf = t === tok ? r.tf : r.tf * SYN_W;
        if (tf > bestTf) { bestTf = tf; bestWord = r.word; }
      }
      const idf = idfOf(bestTf > 0 ? bestWord : tok);
      demand += idf;
      if (bestTf > 0) {
        covered += idf;
        total += SCALE * idf * bestTf / (K1 + bestTf);   // BM25 saturation
      }
    }
    const coverage = demand > 0 ? covered / demand : 0;
    // Prefer cards that explain more of the query, but as a smooth factor rather
    // than the old hard strict/loose pool split. That split discarded every
    // partial match the moment any single card cleared the bar, which is how
    // "reflect a point to shorten a path" fell from rank 1 to off the list.
    total *= 0.25 + 0.75 * coverage;

    // Phrase bonus. Each shared adjacent pair is weighted by how rare that pair is,
    // so "three sides" earns real credit while "of the" earns none. This is what
    // separates a card from its topical neighbours when every individual word in the
    // query is common.
    if (queryBigrams && queryBigrams.length) {
      let bg = 0;
      for (const b of queryBigrams) if (entry.bigrams.has(b)) bg += bigramIdf(b);
      total += BIGRAM_W * bg;
    }

    // Whole-query bonuses: exact name, name containing the query, exact tag phrase.
    if (entry.nameLower === queryLower) total += 80;
    else if (entry.nameLower.includes(queryLower) && queryLower.length >= 4) {
      // Scale by how much of the name the query actually covers. A flat bonus made
      // every card whose name merely CONTAINS the word tie with the card the word
      // names: searching "telescoping" put Arctangent Addition & Telescoping above
      // Telescoping Sums, and "circle area" put Inradius Formula above Circle Basics.
      // Covering most of the name is strong evidence; being one word of four is not.
      total += 30 * (queryLower.length / entry.nameLower.length);
    }
    // Also as it was typed, since queryLower has its operators spelled out ("3-4-5", "1/x + 1/y").
    if (entry.tagPhrases.includes(queryLower) || entry.tagPhrases.includes(typed)) total += 40;

    // Typed-formula match against the entry's own math.
    const mScore = mathMatchScore(entry, mathForms);
    total += mScore;

    return { total, matchedAll: coverage >= COVERAGE_MIN || mScore >= 30, coverage };
  }

  // RRF constants. K damps the difference between adjacent ranks (60 is the
  // standard choice); the two weights set how much say each channel has.
  // Each channel has its own rank-decay constant, though both measured best at 60.
  // Shrinking RRF_K_SEM lets the semantic side rescue a card the lexical channel
  // buried, which sounds right and does lift the `hard` group (12 -> 16 at K = 12),
  // but it costs more than it gains: `paraphrase` fell 48 -> 41 and top-1 dropped.
  // Kept as a separate knob because the two channels genuinely could want
  // different decay, but do not lower it without re-running the eval.
  let RRF_K = 60, RRF_K_SEM = 60, RRF_LEX = 1.0, RRF_SEM = 0.30,
      RRF_MARGIN = 0.25, RRF_MIN_TOKENS = 3, RRF_SIM_LO = 0.35, RRF_SIM_HI = 0.55;


  // opts.only: a Set of card ids to restrict the answer to, applied to the ranked pool
  // rather than to the corpus. Scoring stays corpus-wide — IDF and field-length norms are
  // only meaningful against the whole library — but the trim and the cap then apply to what
  // survives, so searching inside a 141-card list is not silently cut off by the global
  // top-60 before the filter ever runs.
  function searchFormulas(rawQuery, opts) {
    rawQuery = otherName(rawQuery.trim());
    let raw = rawQuery;
    if (ABBREV[raw.toLowerCase()]) raw = ABBREV[raw.toLowerCase()];   // whole query is an abbreviation
    const queryLower = spellOperators(raw.toLowerCase());
    let tokens = wordsOf(queryLower).filter(t => !STOPWORDS.has(t));
    if (!tokens.length) tokens = wordsOf(queryLower);
    // expand any abbreviation that appears as its own token (mixed queries)
    tokens = tokens.flatMap(t => ABBREV[t] ? wordsOf(ABBREV[t]).filter(w => !STOPWORDS.has(w)) : [t]);
    // A token that appears on no card anywhere cannot narrow anything down; all
    // it can do is stop every card from matching the whole query. Filler like
    // "made" or "basically" is exactly this, and long plainly-worded questions
    // are full of it. (Kept if it would empty the query, so a search for a word
    // the library simply lacks still reports honestly rather than silently
    // searching for something else.)
    // Repair typos before pruning: an unknown token gets one chance to resolve to
    // a real corpus word. Only then are the still-unknown ones (genuine filler
    // like "made" or "basically") dropped, since a word on no card cannot narrow
    // anything down and would otherwise stop every card from covering the query.
    tokens = tokens.map(t => {
      if (inCorpus(t)) return t;
      return correctToken(t) || t;
    });
    // The semantic channel wants the words the lexical one is about to throw away:
    // "connecting" sits on no card, so inCorpus drops it, yet it is precisely the
    // word that should reach a card saying "joining the side midpoints".
    const semanticTokens = tokens.slice();
    const meaningful = tokens.filter(inCorpus);
    if (meaningful.length) tokens = meaningful;
    const mathForms = queryMathForms(rawQuery);
    if (!tokens.length && !mathForms) return { results: [], partial: false };
    // Query phrases, built the same way the index was so the two line up.
    const queryBigrams = Array.from(bigramsOf(queryLower));

    const scored = [];
    let anyFull = false;
    // A text search is global: it ignores the per-section level/importance
    // filters, which are local to each of the four category pages, not to search.
    for (const entry of ALL) {
      const { total, matchedAll } = scoreEntry(entry, queryLower, tokens, mathForms, queryBigrams, rawQuery.toLowerCase());
      if (total <= 0) continue;
      if (matchedAll) anyFull = true;
      scored.push({ entry, score: total });
    }

    // Prefer entries matching every keyword; fall back to partial matches.
    // Ties break toward higher-importance formulas, then names.
    const cmp = (a, b) => b.score - a.score ||
      labelRank(a.entry.formula) - labelRank(b.entry.formula) ||
      a.entry.formula.name.localeCompare(b.entry.formula.name);
    let pool = scored;
    pool.sort(cmp);

    // ---------- Reciprocal Rank Fusion ----------
    // Combine the lexical and semantic rankings by RANK, not by score. The two
    // produce numbers on unrelated scales, and normalizing them against each other
    // is fragile — a query where one channel happens to score large would swamp
    // the other. RRF sidesteps calibration entirely: each channel contributes
    // w/(K + rank), so a card the lexical side already ranks first cannot be
    // displaced by a semantic guess, while a card only the semantic side knows
    // about can still climb into view. That is what lets semantics be added
    // without putting the existing behaviour at risk.
    const SEM = window.MathSemantic;
    if (SEM && SEM.ready() && semanticTokens.length) {
      const sem = SEM.rank(semanticTokens, 40);
      if (sem && sem.length) {
        // Gate the semantic channel on how sure the lexical one is.
        //
        // Measured on the eval set, the two channels are not equals: lexical gets
        // 134/148 top-1, semantic 100/148. Blending them everywhere therefore lets
        // the weaker one disturb answers the stronger one already had right —
        // "triangle inequality" fell from 1st to 4th, "denesting radicals" to 9th.
        // But on queries where lexical is merely guessing, semantics is exactly
        // what is needed: it is what finally puts Medial Triangle first for
        // "area of triangle formed by connecting midpoints of the sides".
        //
        // The relative gap between the top two lexical scores separates those two
        // situations. A decisive winner (exact name match, a rare term) leads by a
        // wide margin and is left alone; a flat top means the lexical channel has
        // no real opinion, so semantics gets its full say.
        // Query length is the second signal. A one- or two-word query is nearly
        // always a name or a piece of contest shorthand ("denesting radicals",
        // "triangle inequality"), where the lexical channel is authoritative and
        // there is no paraphrase to bridge. Long, plainly-worded questions are the
        // opposite. Every casualty of ungated fusion was a short query; every
        // beneficiary was a long one.
        const s1 = pool.length ? pool[0].score : 0;
        const s2 = pool.length > 1 ? pool[1].score : 0;
        const margin = s1 > 0 ? (s1 - s2) / s1 : 0;
        // Third signal, and the only calibrated one available: the semantic
        // channel's own top cosine. BM25 scores mean nothing in absolute terms,
        // but a cosine does — around 0.6 the match is genuinely close, around 0.3
        // it is noise. So let the semantic side speak up when it is actually sure
        // and stand down when it is guessing, instead of always contributing the
        // same fixed share.
        const sim = sem[0].score;
        const conf = Math.max(0, Math.min(1, (sim - RRF_SIM_LO) / (RRF_SIM_HI - RRF_SIM_LO)));
        const semW = semanticTokens.length < RRF_MIN_TOKENS
          ? 0
          : RRF_SEM * conf * (1 - Math.min(1, margin / RRF_MARGIN));
        const fused = new Map();
        for (let i = 0; i < pool.length; i++) {
          fused.set(pool[i].entry.formula.id,
            { entry: pool[i].entry, score: RRF_LEX / (RRF_K + i + 1) });
        }
        for (let i = 0; i < sem.length; i++) {
          const bump = semW / (RRF_K_SEM + i + 1);
          const hit = fused.get(sem[i].id);
          if (hit) hit.score += bump;
          else if (BY_ID[sem[i].id]) fused.set(sem[i].id, { entry: BY_ID[sem[i].id], score: bump });
        }
        pool = Array.from(fused.values());
        pool.sort(cmp);
      }
    } else if (SEM && SEM.status() === "idle") {
      SEM.load();          // warm it for the next keystroke; this query stays lexical
    }
    // Trim the weak tail: keep the clearly-relevant matches (always at least the
    // top handful), then drop entries scoring far below the leader so a growing
    // library doesn't bury the answer under near-misses.
    const only = opts && opts.only;
    const topScore = pool.length ? pool[0].score : 0;
    // A scoped search measures relevance against the whole library, and keeps no floor.
    // Judging against the best card that happens to be in this list instead would mean a
    // geometry term searched inside a number-theory list still returned its six least-bad
    // cards; against the library, nothing there clears the bar and the answer is honestly
    // empty. The unscoped path is untouched — its floor is what guarantees a search for a
    // word the library barely knows still shows its nearest misses.
    let kept;
    if (only) {
      // Two gates, because one is not enough. Against the library (0.3 of the global best)
      // so a term the list knows nothing about returns nothing at all. Then against the best
      // card actually in the list, because once the semantic channel is warm the fused scores
      // bunch up and the library gate alone let 44 of a 62-card list through — the same as
      // showing the list. The cap is the backstop.
      const inScope = pool.filter(r => only.has(r.entry.formula.id) && r.score >= topScore * 0.3);
      const best = inScope.length ? inScope[0].score : 0;
      kept = inScope.filter(r => r.score >= best * 0.75).slice(0, 20);
    } else {
      kept = pool.filter((r, i) => i < 6 || r.score >= topScore * 0.3);
    }
    return {
      results: kept.slice(0, 60).map(r => r.entry),
      partial: !anyFull && pool.length > 0
    };
  }

  // ---------- Sorting ----------

  // The "Show" dropdown filters by importance tier rather than reordering;
  // curated order (or search relevance) is always preserved.
  function sortEntries(entries) {
    return entries;
  }

  // ---------- "Most practice problems" order (Settings -> Card order) ----------
  // The count is the number the card page lists under its problems, trick uses included.
  function problemCount(id) { return (PROBLEMS_BY_CARD[id] || []).length; }
  // Section and topic pages only. This is deliberately NOT sortEntries(), which also runs on
  // search results: reordering those by problem count would throw away their relevance order.
  // Used cards first, most-used first; the importance tier only decides ties and the cards no
  // problem uses yet, which is the one place the subjective ranking is still all we have.
  function browseOrder(entries) {
    if (state.order !== "problems") return entries;
    return entries.map((e, i) => ({ e, i, n: problemCount(e.formula.id) }))
      .sort((a, b) => b.n - a.n || impRank(a.e.formula) - impRank(b.e.formula) || a.i - b.i)
      .map(x => x.e);
  }

  // ---------- Rendering ----------

  // Split a multi-formula latex string into its separate formulas.
  // Separators: any "\qquad", or "\quad" directly after a comma/semicolon. A separator
  // inside a \begin{..}..\end{..} block belongs to that block (a multi-line thumbnail is
  // one gathered environment), so environments are set aside before splitting.
  function splitLatexParts(latex) {
    const envs = [];
    let held = latex, prev;
    do {
      prev = held;
      held = held.replace(/\\begin\{(\w+\*?)\}(?:(?!\\begin\{)[\s\S])*?\\end\{\1\}/g, m => "\u0002" + (envs.push(m) - 1) + "\u0003");
    } while (held !== prev);
    const restore = t => { let r = t, q; do { q = r; r = r.replace(/\u0002(\d+)\u0003/g, (_, i) => envs[+i]); } while (r !== q); return r; };
    return held
      .split(/\s*(?:[,;]\s*\\q?quad|\\qquad)\s*/)
      .map(p => restore(p).trim())
      .filter(Boolean);
  }

  // Stack a multi-formula string into rows instead of one long row (for display).
  function toDisplayLatex(latex) {
    const parts = splitLatexParts(latex);
    if (parts.length < 2) return latex;
    return "\\begin{gathered}" + parts.join(" \\\\[0.55em] ") + "\\end{gathered}";
  }

  // The exact LaTeX the reader sees, formatted for the clipboard: single-formula
  // cards copy as-is; multi-formula cards copy the same stacked `gathered`
  // environment that's rendered, with real newlines for readability.
  function toCopyLatex(latex) {
    const parts = splitLatexParts(latex);
    if (parts.length < 2) return latex;
    return "\\begin{gathered}\n" + parts.join(" \\\\[0.55em]\n") + "\n\\end{gathered}";
  }

  // `lazyCards`: on a long page (a subject, a long study list) the cards' math is typeset only
  // as each card nears the screen, by the same observer that fits card formulas. Typeset math
  // is most of such a page's elements (48,000 of 54,000 on Geometry), and laying all of it out
  // up front is what made those pages slow.
  function renderMath(container, lazyCards) {
    if (lazyCards) container.querySelectorAll(".cards > .card").forEach(c => { c.dataset.math = "0"; });
    const skip = el => lazyCards && el.closest('.card[data-math="0"]');
    if (state.angles === "radians") anglesToRadians(container, skip);
    container.querySelectorAll(".formula-display[data-latex]").forEach(el => {
      if (skip(el)) return;
      try {
        katex.render(toDisplayLatex(el.dataset.latex), el, { throwOnError: false, displayMode: true });
      } catch (err) {
        el.textContent = el.dataset.latex;
      }
    });
    if (window.renderMathInElement) {
      // Anywhere a formula NAME can appear needs to be on this list: thirty card names carry
      // LaTeX ("Powers of $x + 1/x$", "Trailing Zeros of $n!$"), and a surface left off here
      // shows the raw dollar signs instead of typesetting them (the link rows, the recent rows
      // and the Did-you-know footer were, until 2026-10-30).
      container.querySelectorAll(".book-search-option, .practice-answer-math, .practice-explanation, .practice-topic-option, .lar-name, .card-desc, .card-name, .detail-body, .key-forms, .related-item, .problem-q, .problem-sol, .cp-head, .cp-desc, .wiki-list a, .card-lead, .lead-box, .contest-profile, .prob-chain, .lp-sol, .topic-blurb, .topic-step, .rc-name, .rs-box, .back-link, .prob-statement, .dyk-fact, .dyk-foot, .card-link, .rc-meta, .learn-h, .lb-lessons, .bk-bar-t, .bk-foot-t, .bk-toc, .home-cotd, .lc-result, .study-links, [data-resource-practice], .ge, .list-section-title, .lesson-practice, .topic-header h1, .special-page, .red-link").forEach(el => {
        if (skip(el) || el.hasAttribute("data-description-formatted")) return;
        renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      });
    }
    // Any link still showing a $...$ name (a surface left off the list above) is typeset too, so
    // no link text in the app shows raw LaTeX (owner, 2026-12-15: a textbook's "Practice this
    // more" list showed "Minimizing $\frac{y - a}{x - b}$ as a Slope").
    if (window.renderMathInElement) container.querySelectorAll("a").forEach(a => {
      if (!/\$[^$]+\$/.test(a.textContent) || skip(a)) return;
      renderMathInElement(a, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
    });
    bindMathPunctuation(container);
    tidyDiagrams(container);
    requestAnimationFrame(() => fitInlineMath(container));
    // Card formulas are fitted once, at the end of render(), after the layout settles.
  }
  // Angles on cards (owner, 2026-11-21): with Radians chosen, a card's degree measures are
  // rewritten before the math is set, $60^\circ$ as $\frac{\pi}{3}$ and $k^\circ$ as
  // $\tfrac{\pi}{180}k$. Only a card (a tile, or a card's page, marked data-angles) changes; its
  // examples, contest problems, figures and every lesson keep degrees, since their wording
  // ("in degrees") and answers depend on them.
  const ANGLE_SKIP = ".katex, .practice, [data-card-problems], [data-card-profile], .contest-profile, .prob-statement, .diagram, svg, script, style, textarea, input";
  const DEG = String.raw`\s*\^\s*(?:\{\s*\\circ\s*\}|\\circ)`;
  const DEG_NUM = new RegExp(String.raw`(\d+(?:\.\d+)?)` + DEG, "g");
  const DEG_SYM = new RegExp(String.raw`(\([^()]*\)|\\[a-zA-Z]+|[A-Za-z])` + DEG, "g");
  function degreesAsRadians(d) {
    const [ip, fp = ""] = d.split(".");
    let num = parseInt(ip + fp, 10), den = 180 * 10 ** fp.length;
    const g = (a, b) => b ? g(b, a % b) : a, k = g(num, den);
    num /= k; den /= k;
    if (!num) return "0";
    const top = (num === 1 ? "" : num) + "\\pi";
    return den === 1 ? top : `\\frac{${top}}{${den}}`;
  }
  const radianTex = (tex, box) => {
    const MARK = "\u0001";
    let out = tex.replace(DEG_NUM, (m, d) => { const r = degreesAsRadians(d); return box && /frac/.test(r) ? MARK + r : r; })
      .replace(DEG_SYM, (m, x) => (box ? MARK : "") + `\\tfrac{\\pi}{180}${x}`);
    if (!box || out.indexOf(MARK) < 0) return out;
    // In a formula box a fraction now stands where a plain number was, so the parentheses around
    // it grow with it, \left( ... \right), instead of staying text height (owner, 2026-11-21).
    const pairs = [], stack = [];
    for (let i = 0; i < out.length; i++) {
      const sized = /\\(left|right|big|Big|bigg|Bigg)[lr]?\s*$/.test(out.slice(Math.max(0, i - 8), i));
      if (out[i] === "(" && !sized) stack.push(i);
      else if (out[i] === ")" && !sized && stack.length) pairs.push([stack.pop(), i]);
    }
    const grow = new Set();
    pairs.forEach(([a, b]) => { if (out.slice(a, b).indexOf(MARK) >= 0) { grow.add(a); grow.add(b); } });
    let res = "";
    for (let i = 0; i < out.length; i++) res += grow.has(i) ? (out[i] === "(" ? "\\left(" : "\\right)") : out[i];
    return res.split(MARK).join("");
  };
  function anglesToRadians(container, skip) {
    const scopes = [...container.querySelectorAll("[data-angles]")];
    const own = container.closest && container.closest("[data-angles]");
    if (own) scopes.push(container);
    scopes.forEach(scope => {
      scope.querySelectorAll(".formula-display[data-latex]").forEach(el => {
        if (!skip(el) && !el.closest(ANGLE_SKIP)) el.dataset.latex = radianTex(el.dataset.latex, true);
      });
      const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      const nodes = [];
      for (let n = walk.nextNode(); n; n = walk.nextNode()) if (/circ|°/.test(n.nodeValue)) nodes.push(n);
      nodes.forEach(n => {
        const el = n.parentElement;
        if (!el || el.closest(ANGLE_SKIP) || skip(el)) return;
        n.nodeValue = radianTex(n.nodeValue).replace(/(\d+(?:\.\d+)?)°/g, (m, d) => "$" + degreesAsRadians(d) + "$");
      });
    });
  }
  // Inline math wider than its line, on a phone or at a larger text size. Math held to its
  // punctuation first gets its own line breaks back; math that still overflows (a long root or
  // a \text{} run, which KaTeX cannot break) scrolls sideways on its own instead of running off
  // the page. Only math that overflows is touched, so ordinary lines keep their layout.
  function fitInlineMath(container) {
    if (!container || !container.querySelectorAll) return;
    const over = el => {
      const blk = el.parentElement && el.parentElement.closest("p, li, td, div, section");
      return blk && el.getBoundingClientRect().right > blk.getBoundingClientRect().right + 1;
    };
    container.querySelectorAll(".math-glue.loose, .math-wide").forEach(el => el.classList.remove("loose", "math-wide"));
    // Every measurement is taken before any class changes, and the changes then made together,
    // so the page is laid out twice in all rather than once per formula (owner, 2026-11-22: a
    // long page or a search froze while each formula forced its own layout).
    const wide = [...container.querySelectorAll(".katex:not(.katex-display .katex):not(.katex .katex)")]
      .filter(k => !k.closest(".formula-display") && over(k));
    const glued = wide.filter(k => k.closest(".math-glue"));
    glued.forEach(k => k.closest(".math-glue").classList.add("loose"));
    const still = new Set(glued.filter(over));
    wide.forEach(k => { if (!k.closest(".math-glue") || still.has(k)) k.classList.add("math-wide"); });
    fitDisplayMath(container);
  }
  // A displayed formula in the text wider than the page, as on a phone, is first set smaller, down to about
  // the size of the text around it; one that is still too wide scrolls on its own, with a soft edge until its
  // end is in view. Without this its end was cut off and out of reach. A card's formula box has its own
  // fitting (fitBatch), and a box that already scrolls its formulas is left alone.
  function fitDisplayMath(container) {
    const all = [...container.querySelectorAll(".katex-display")].filter(d => !d.closest(".formula-display, .detail-formula"));
    all.forEach(d => { if (d.dataset.fitted) { delete d.dataset.fitted; d.classList.remove("math-scroll", "fd-end"); d.firstElementChild.style.fontSize = ""; } });
    const over = d => d.clientWidth > 0 && d.scrollWidth > d.clientWidth + 1;
    const wide = all.filter(d => over(d) && getComputedStyle(d).overflowX === "visible")
      .map(d => [d, parseFloat(getComputedStyle(d.firstElementChild).fontSize) * Math.max(0.8, 0.99 * d.clientWidth / d.scrollWidth)]);
    wide.forEach(([d, size]) => { d.dataset.fitted = "1"; d.firstElementChild.style.fontSize = size.toFixed(2) + "px"; });
    wide.map(([d]) => d).filter(over).forEach(d => {
      d.classList.add("math-scroll");
      d.onscroll = () => d.classList.toggle("fd-end", d.scrollLeft + d.clientWidth >= d.scrollWidth - 2);
    });
  }
  // Punctuation stays with the math it touches, as a word keeps its comma: ", so" after $D$
  // could otherwise wrap alone to the start of the next line, and an opening bracket could hang
  // at the end of one. The math and its touching punctuation go into one unbreakable span, and
  // so does an answer choice's letter, as in "(E) 96".
  function bindMathPunctuation(container) {
    container.querySelectorAll(".katex:not(.katex-display .katex)").forEach(k => {
      if (k.closest(".katex-display") || k.closest(".math-glue")) return;
      // A long formula keeps its own line breaks; only short math is held to its punctuation.
      if ((k.querySelector(".katex-mathml annotation") || k).textContent.length > 40) return;
      // auto-render wraps each formula in a plain <span>; the punctuation sits beside that.
      const par = k.parentElement;
      const box = par && par.tagName === "SPAN" && !par.className && par.childNodes.length === 1 ? par : k;
      const next = box.nextSibling, prev = box.previousSibling;
      const after = next && next.nodeType === 3 ? next.nodeValue.match(/^[,.;:!?)\]’”'"]+/) : null;
      const before = prev && prev.nodeType === 3 ? prev.nodeValue.match(/(?:\([A-E]\) |[(\[“‘]+)$/) : null;
      if (!after && !before) return;
      const glue = document.createElement("span");
      glue.className = "math-glue";
      box.parentNode.insertBefore(glue, box);
      if (before) { prev.nodeValue = prev.nodeValue.slice(0, -before[0].length); glue.appendChild(document.createTextNode(before[0])); }
      glue.appendChild(box);
      if (after) { next.nodeValue = next.nodeValue.slice(after[0].length); glue.appendChild(document.createTextNode(after[0])); }
    });
  }

  // A card's face: its figure with readable labels, its badges and tags, and formulas fitted to its width. In js/card-face.js.
  const {
    tidyDiagrams, IMPORTANCE_LABELS, TIER_LABELS, impBadgeHtml, tagRowHtml, kindBadgeHtml, cardHtml, fitBatch,
    fitCardFormulas, prepareMathForPrint
  } = window.AppCardFace(app);

  // ---------- Four kinds: formula, method, pattern (and problem) ----------
  // Formulas tell you what is true; methods tell you what you can do; patterns tell you what
  // you are looking at; problems teach you to connect the three. A pattern SUGGESTS methods
  // and a method USES formulas (both authored on the card, `suggests` and `uses`); a problem
  // practices all three through its tags. A method counts as converted once it has `move`,
  // a pattern once it has `recognize`; an unconverted card renders exactly as before, so the
  // conversion runs in batches.
  const kindOf = f => f.type === "method" || f.type === "pattern" ? f.type : "formula";
  const isConverted = f => kindOf(f) === "method" ? !!f.move
    : kindOf(f) === "pattern" ? Array.isArray(f.recognize) && f.recognize.length > 0 : false;
  // A planned card a pattern already points to (`suggests` may name a method that is not
  // written yet): shown by its id as plain text until the card exists.
  const plannedName = id => { const t = id.replace(/-/g, " "); return t.charAt(0).toUpperCase() + t.slice(1); };
  // A card that is planned but not written yet shows as a red link, as a missing article does
  // on Wikipedia: the name is there to be read, and the color says there is no page behind it.
  const redLink = (id, label) => `<span class="red-link" title="No card yet: &ldquo;${escapeAttr(plannedName(id))}&rdquo; is planned">${escapeAttr(label || plannedName(id))}</span>`;
  const USED_BY = {}, SUGGESTED_BY = {};
  Object.keys(BY_ID).forEach(id => {
    const f = BY_ID[id].formula;
    (f.uses || []).forEach(t => (USED_BY[t] = USED_BY[t] || []).push(id));
    (f.suggests || []).forEach(t => (SUGGESTED_BY[t] = SUGGESTED_BY[t] || []).push(id));
  });
  function resourceList(items) {
    return items.length ? `<ul class="resource-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>` : "";
  }
  const cardTextLink = id => BY_ID[id]
    ? `<a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a>`
    : redLink(id);
  const cardLinkList = ids => resourceList(ids.map(cardTextLink));
  const inlineStudyLinks = links => `<span class="study-links">${links.join(' <span class="study-link-sep" aria-hidden="true">&middot;</span> ')}</span>`;
  const linkRow = (title, ids) => ids.length
    ? `<div class="related kind-row"><h4>${title}</h4>${cardLinkList(ids)}</div>`
    : "";
  // The pattern family a pattern sits in: the cluster heading of its subject in patterns.js.
  function familyOf(entry) {
    const g = (entry.subsection.groups || []).find(x => x.ids.indexOf(entry.formula.id) !== -1);
    return g ? g.title : "";
  }

  // The opening box. A method leads with WHEN TO USE and CORE MOVE instead of an equation; a
  // pattern leads with RECOGNIZE (its clues) and TRY (the methods it suggests, as links: the
  // pattern says what to try and the method explains how).
  function leadBoxHtml(f) {
    if (!isConverted(f)) return "";
    if (kindOf(f) === "method") {
      return `<div class="lead-box lead-method">
          <div class="lead-title">Overview</div>
          <div class="lead-row"><div class="lead-label">When to use</div><div class="lead-text">${f.when || ""}</div></div>
          <div class="lead-row"><div class="lead-label">Core move</div><div class="lead-text">${f.move}</div></div>
        </div>`;
    }
    // TRY holds the pattern's top ideas, at most three, of either kind: `tryFirst` when the card
    // names them, otherwise its first three methods. Each carries a small kind label.
    const tries = tryList(f).map(id => BY_ID[id]
      ? `<li><a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a> <span class="try-kind">${kindOf(BY_ID[id].formula)}</span></li>`
      : `<li>${redLink(id)}</li>`).join("");
    return `<div class="lead-box lead-pattern">
        <div class="lead-title">Overview</div>
        <div class="lead-row"><div class="lead-label">Look for</div><ul class="lead-signals">${f.recognize.map(x => `<li>${x}</li>`).join("")}</ul></div>
        ${tries ? `<div class="lead-row"><div class="lead-label">Try</div><ul class="lead-try">${tries}</ul></div>` : ""}
      </div>`;
  }
  function tryList(f) { return (f.tryFirst && f.tryFirst.length ? f.tryFirst : (f.suggests || [])).slice(0, 3); }
  // The same lead in two lines on the browsing card, in place of the formula.
  function cardLeadHtml(f) {
    if (kindOf(f) === "method") {
      return `<div class="card-lead">
          ${f.when ? `<p><span class="lead-label">When</span> ${f.when}</p>` : ""}
          <p><span class="lead-label">Core move</span> ${f.move}</p>
        </div>`;
    }
    const names = tryList(f).map(id => BY_ID[id] ? BY_ID[id].formula.name : plannedName(id)).join(", ");
    return `<div class="card-lead">
        <p><span class="lead-label">Look for</span> ${f.recognize.slice(0, 2).join("; ")}</p>
        ${names ? `<p><span class="lead-label">Try</span> ${names}</p>` : ""}
      </div>`;
  }

  // Pull one "## Title" section out of a write-up: { text, rest }.
  function pullSection(body, title) {
    if (!body) return { text: null, rest: body };
    const re = new RegExp("(^|\\n)## " + title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[ \\t]*\\n([\\s\\S]*?)(?=\\n## |$)");
    const m = body.match(re);
    if (!m) return { text: null, rest: body };
    return { text: m[2].trim(), rest: body.slice(0, m.index) + body.slice(m.index + m[0].length) };
  }

  // Links that follow the card's kind. A method lists the formulas it USES and its supporting
  // mathematics (equations as evidence, not identity); a pattern lists the formulas its
  // methods reach and its pattern family.
  function kindLinksHtml(entry, suppText) {
    const f = entry.formula, k = kindOf(f);
    if (!isConverted(f)) return "";
    if (k === "method") {
      // The formulas a reader needs to know to use the move: one bullet per card in `uses`, in
      // that order, each with the authored line from "## Formulas it uses" ("- [[id]]: how it
      // enters"), as a pattern lists its formulas to try.
      // Shown even when empty ("None yet"), so every converted method has the same sections.
      const uses = f.uses || [];
      const notes = {};
      String(suppText || "").split("\n").forEach(l => { const r = l.trim().match(/^- \[\[([\w-]+)(?:\|[^\]]*)?\]\]:?\s*(.*)$/); if (r) notes[r[1]] = r[2]; });
      const name = id => BY_ID[id] ? `<a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a>` : redLink(id);
      const items = uses.map(id => `<li><span class="try-name">${name(id)}</span>${notes[id] ? `: ${linkifyCards(notes[id])}` : ""}</li>`).join("");
      return `<div class="detail-body uses-block try-block"><h4>Formulas it uses</h4>
          ${items ? `<ul class="detail-list try-list">${items}</ul>` : `<p class="related-empty">None yet.</p>`}
        </div>`;
    }
    const fam = familyOf(entry);
    return fam ? `<p class="family-note">Pattern family: <strong>${escapeAttr(fam)}</strong></p>` : "";
  }
  // A converted method's "When to use": the situations in more detail, then the patterns that
  // suggest it, as a list; "None yet" until a pattern names it.
  function whenToUseHtml(f, text) {
    const pats = SUGGESTED_BY[f.id] || [];
    const items = pats.filter(id => BY_ID[id]).map(id => `<li><a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a>${(BY_ID[id].formula.recognize || [])[0] ? `: ${BY_ID[id].formula.recognize[0]}` : ""}</li>`).join("");
    return `<div class="detail-body try-block"><h4>When to use</h4>
        ${text && text.trim() ? detailBodyHtml(text, f.id) : ""}
        <h5 class="try-sub">Suggested by patterns</h5>
        ${items ? `<ul class="detail-list try-list">${items}</ul>` : `<p class="related-empty">None yet.</p>`}
      </div>`;
  }
  // A pattern's "Methods and Formulas to Try": the methods are exactly the ones in its box
  // (`suggests`, in that order), each with the explanation authored as "- [[id]]: ..." under
  // "### Methods to try"; the formulas are the bullets under "### Formulas to try". Any prose
  // before the first "###" introduces both lists.
  function tryHtml(f, text) {
    if (kindOf(f) !== "pattern" || !isConverted(f)) return "";
    const parts = String(text || "").split(/\n?^### /m);
    const intro = parts[0].trim(), subs = {};
    parts.slice(1).forEach(p => { const nl = p.indexOf("\n"); subs[(nl < 0 ? p : p.slice(0, nl)).trim().toLowerCase()] = nl < 0 ? "" : p.slice(nl + 1); });
    const notes = src => {
      const m = {};
      String(src || "").split("\n").forEach(l => { const r = l.trim().match(/^- \[\[([\w-]+)(?:\|[^\]]*)?\]\]:?\s*(.*)$/); if (r) m[r[1]] = r[2]; });
      return m;
    };
    const mNotes = notes(subs["methods to try"]), fNotes = notes(subs["formulas to try"]);
    const name = id => BY_ID[id] ? `<a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a>` : redLink(id);
    const li = (id, note) => `<li><span class="try-name">${name(id)}</span>${note ? `: ${linkifyCards(note)}` : ""}</li>`;
    const methods = (f.suggests || []).map(id => li(id, mNotes[id])).join("");
    const formulas = Object.keys(fNotes).map(id => li(id, fNotes[id])).join("");
    if (!methods && !formulas && !intro) return "";
    return `<div class="detail-body try-block"><h4>Methods and Formulas to Try</h4>
        ${intro ? detailBodyHtml(intro, f.id) : ""}
        ${methods ? `<h5 class="try-sub">Methods to try</h5><ul class="detail-list try-list">${methods}</ul>` : ""}
        ${formulas ? `<h5 class="try-sub">Formulas to try</h5><ul class="detail-list try-list">${formulas}</ul>` : ""}
      </div>`;
  }
  // The other end of each link: a formula shows the methods that use it, a method the
  // patterns that suggest it.
  function reverseLinksHtml(f) {
    const k = kindOf(f);
    if (k === "formula") return linkRow("Used by methods", USED_BY[f.id] || []);
    // A converted method lists these under "When to use" instead.
    if (k === "method") return isConverted(f) ? "" : linkRow("Suggested by patterns", SUGGESTED_BY[f.id] || []);
    return "";
  }

  // Contest profile: what the problem corpus says about this card, kind by kind. One authored
  // sentence (the "## Contest profile" section; it never names a problem) over computed
  // counts. Only converted cards carry one; the others keep their "On contests" prose.
  // Contest profile (rebuilt 2026-11-11, now that every problem has a rating and a place in the
  // topic tree): a strip of headline figures, then label-and-value rows. Everything is computed
  // from the card's tagged problems except the authored Role sentence.
  const ordinal = n => { const t = n % 100, u = n % 10; return n + (t >= 11 && t <= 13 ? "th" : u === 1 ? "st" : u === 2 ? "nd" : u === 3 ? "rd" : "th"); };
  const quantile = (sorted, q) => { const i = (sorted.length - 1) * q, lo = Math.floor(i), hi = Math.min(sorted.length - 1, lo + 1); return Math.round(sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo)); };
  // Five-year periods counted back from the latest paper, so the newest period is a full one.
  const PF_ERA = 5;
  let PF_LAST = 0;
  const eraOf = y => { PF_LAST = PF_LAST || Math.max(...PROBLEM_DB.map(p => p.year)); return PF_LAST - PF_ERA * Math.floor((PF_LAST - y) / PF_ERA) - PF_ERA + 1; };
  // What a card is measured against: every problem, by contest and by five-year period, every
  // rating in order, and how many problems each card of a kind has.
  let PF_CORPUS = null;
  function pfCorpus() {
    if (PF_CORPUS) return PF_CORPUS;
    const fam = {}, era = {}, elos = [], use = { formula: [], method: [], pattern: [] };
    PROBLEM_DB.forEach(p => {
      fam[p.fam] = (fam[p.fam] || 0) + 1;
      era[eraOf(p.year)] = (era[eraOf(p.year)] || 0) + 1;
      if (Number.isFinite(p.elo)) elos.push(p.elo);
    });
    elos.sort((x, y) => x - y);
    Object.keys(BY_ID).forEach(id => use[kindOf(BY_ID[id].formula)].push(problemCount(id)));
    return PF_CORPUS = { fam, era, elos, use, total: PROBLEM_DB.length };
  }
  const pfPct = x => !x ? "0%" : x >= 0.0995 ? Math.round(x * 100) + "%" : (x * 100 < 0.05 ? "<0.1" : (x * 100).toFixed(1)) + "%";
  // The parts of a profile that any set of problems has (a card's tagged problems, or a topic's):
  // the headline figures and the Contests, Difficulty and Over time rows. Each caller adds what
  // is its own (a card: its rank, its topics, its Role and neighbours; a topic: the cards its
  // problems use) and puts the rows in order.
  function profileParts(probs) {
    const N = probs.length, all = pfCorpus();
    const row = (label, value, block) => `<div class="pf-row${block ? " pf-block" : ""}"><span class="pf-k">${label}:</span><div class="pf-v">${value}</div></div>`;
    // A column heading with a shorter wording for a phone.
    const duo = (long, short) => `<span class="pf-long">${long}</span><span class="pf-short" aria-hidden="true">${short}</span>`;
    const stat = (big, small) => `<div class="pf-stat"><b>${big}</b><span>${small}</span></div>`;
    const out = { N, all, row, duo, stat, few: N < 5, tiles: {}, rows: {} };
    if (!N) return out;
    const elos = probs.map(p => p.elo).filter(Number.isFinite).sort((x, y) => x - y);
    const med = elos.length ? quantile(elos, 0.5) : null;
    const years = probs.map(p => p.year), y0 = Math.min(...years), y1 = Math.max(...years);
    const few = out.few;
    out.tiles = {
      count: stat(N.toLocaleString("en-US"), N === 1 ? "problem" : "problems"),
      // One line per contest it appears in (owner, 2026-11-11): "1 in every 22 AIME problems" says more than
      // one figure across contests of very different sizes. A contest with only a few papers
      // in the collection gets its plain count.
      share: (() => {
        const seen = FAMILIES.map(x => [x, probs.filter(p => p.fam === x).length]).filter(x => x[1]);
        return `<div class="pf-stat pf-odds">${seen.map(([x, n], i) =>
        `<span class="pf-odd"${famExtra(i >= CONTEST_PREVIEW, "profile-odds")}><b>${all.fam[x] >= 100 ? `1 in every ${Math.max(1, Math.round(all.fam[x] / n)).toLocaleString("en-US")}` : `${n} of ${all.fam[x]}`}</b>${escapeAttr(x)} problems</span>`).join("")}${famMoreBtn(seen.length - CONTEST_PREVIEW, "show-more-btn pf-more", "profile-odds")}</div>`;
      })(),
      med: med != null ? stat(med, elos.length === 1 ? "rating" : "median rating") : "",
      years: stat(y0 === y1 ? y0 : `${y0}&ndash;${y1}`, y0 === y1 ? "year seen" : "years seen")
    };

      // Contests: how many problems, what share of that contest's problems (the bar, since the
      // contests differ in size), and the question number it usually sits at.
      const fams = FAMILIES.map(x => ({ fam: x, ps: probs.filter(p => p.fam === x) })).filter(x => x.ps.length)
        .map(x => ({ ...x, share: x.ps.length / all.fam[x.fam], at: quantile(x.ps.map(p => p.num).sort((a, b) => a - b), 0.5) }));
      // A contest with only a few papers in the collection gets its count, not a share.
      const sized = x => all.fam[x.fam] >= 100;
      const shareMax = Math.max(0, ...fams.filter(sized).map(x => x.share));
      // A few problems are named in a line; shares and bars of one or two problems say nothing.
      const moreContests = famMoreBtn(fams.length - CONTEST_PREVIEW, "show-more-btn", "profile-contests");
      if (few) out.rows.contests = row("Contests", fams.map((x, i) =>
        `<span${famExtra(i >= CONTEST_PREVIEW, "profile-contests")}>${i ? ' <span class="pf-dot">&middot;</span> ' : ''}${famDot(x.fam)}${escapeAttr(x.fam)} <span class="pf-sub">${x.ps.map(p => "#" + p.num).join(", ")}</span></span>`).join("") + moreContests);
      else out.rows.contests = row("Contests", `<table class="pf-table"><thead><tr><th scope="col" aria-label="Contest"></th><th class="pf-meter-cell"></th><th scope="col">Problems</th><th scope="col">${duo("Of the contest", "Share")}</th><th scope="col">${duo("Usual problem number", "Usual #")}</th></tr></thead><tbody>${fams.map((x, i) =>
        `<tr${famExtra(i >= CONTEST_PREVIEW, "profile-contests")}><th scope="row">${famDot(x.fam)}${escapeAttr(x.fam)}</th><td class="pf-meter-cell"><span class="pf-meter">${sized(x) ? `<i style="width:${Math.max(2, x.share / shareMax * 100).toFixed(1)}%;background:${famColor(x.fam)}"></i>` : ""}</span></td><td>${x.ps.length.toLocaleString("en-US")}</td><td>${sized(x) ? pfPct(x.share) : `${x.ps.length} of ${all.fam[x.fam]}`}</td><td>#${x.at}</td></tr>`).join("")}</tbody></table>${moreContests}`, true);

      // Difficulty: the ratings in words, then their spread, stacked by contest in the colours
      // of the rows above. A handful of ratings is listed, not charted.
      if (elos.length) {
        const below = all.elos.filter(e => e < med).length, harder = Math.round(below / all.elos.length * 100);
        const versus = `${elos.length === 1 ? "That is" : "The median is"} harder than ${harder}% of the problems in this app.`;
        const list = xs => xs.length < 3 ? xs.join(" and ") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
        const words = elos.length >= 8
          ? `Median rating <b>${med}</b>. Half of its problems are rated ${quantile(elos, 0.25)} to ${quantile(elos, 0.75)}; the full range is ${elos[0]} to ${elos[elos.length - 1]}. ${versus}`
          : `Rated ${list(elos)}. ${versus}`;
        out.rows.difficulty = row("Difficulty", `<p class="pf-words">${words}</p>${elos.length >= 8
          ? `<div class="pf-plot">${eloChartHtml({ pool: probs, shown: fams.map(x => x.fam), mark: med, compact: true, focus: false })}</div>` : ""}`, elos.length >= 8);
      }

      // Over time: its share of each five-year period's problems (a share, because the periods
      // hold different numbers of problems). Too few problems make the bars noise.
      const eras = Object.keys(all.era).map(Number).sort((a, b) => a - b);
      if (N >= 30 && eras.length > 1) {
        const per = eras.map(e => { const n = probs.filter(p => eraOf(p.year) === e).length; return { e, n, share: n / all.era[e] }; });
        const eraMax = Math.max(...per.map(x => x.share));
        const span = e => `${String(e).slice(2)}&ndash;${String(e + PF_ERA - 1).slice(2)}`, last = eras[eras.length - 1];
        const recent = probs.filter(p => p.year >= last).length;
        out.rows.time = row("Over time", `<p class="pf-words">${per.some(x => !x.n) ? "Up to" : `Between ${pfPct(Math.min(...per.map(x => x.share)))} and`} ${pfPct(eraMax)} of ${per.some(x => !x.n) ? "a" : "each"} five-year period's problems. ${recent.toLocaleString("en-US")} of the ${N.toLocaleString("en-US")} are from ${last} on.</p>
          <div class="pf-eras" role="img" aria-label="Share of each five-year period's problems: ${per.map(x => `${x.e} to ${x.e + PF_ERA - 1}, ${pfPct(x.share)}`).join("; ")}">${per.map(x =>
          `<span class="pf-era" data-tip="${x.e}–${x.e + PF_ERA - 1}: ${x.n.toLocaleString("en-US")} problem${x.n === 1 ? "" : "s"}, ${pfPct(x.share)} of the period's"><span class="pf-era-bar"><i style="height:${x.n ? Math.max(4, x.share / eraMax * 100).toFixed(1) : 0}%"></i></span><span class="pf-era-l">${span(x.e)}</span></span>`).join("")}</div>`, true);
      }
    return out;
  }
  function contestProfileHtml(f, authored) {
    if (authored == null) return "";
    const probs = PROBLEMS_BY_CARD[f.id] || [];
    const k = kindOf(f), P = profileParts(probs), { N, all, row, duo, stat, few } = P;
    const co = kind => {
      const c = {};
      probs.forEach(p => p.cards.forEach(id => {
        if (id !== f.id && id !== TWIN_OF[f.id] && BY_ID[id] && kindOf(BY_ID[id].formula) === kind) c[id] = (c[id] || 0) + 1;
      }));
      return Object.keys(c).sort((a, b) => c[b] - c[a] || a.localeCompare(b)).slice(0, 4).map(id => [id, c[id]]);
    };
    const names = pairs => resourceList(pairs.map(([id, n]) => `<a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a> <span class="pf-sub">${n}</span>`));
    const rows = [];
    let stats = "";
    if (N) {
      const rank = 1 + all.use[k].filter(n => n > N).length;
      stats = `<div class="pf-stats">${[P.tiles.count, P.tiles.share, stat(ordinal(rank), `most used of ${all.use[k].length} ${k}s`), P.tiles.med, P.tiles.years].join("")}</div>`;
      if (P.rows.contests) rows.push(P.rows.contests);
      if (P.rows.difficulty) rows.push(P.rows.difficulty);

      // Topics: the tree nodes its problems are filed under most often, each with its area.
      const nodes = {};
      probs.forEach(p => new Set(p.tree).forEach(id => { if (TOPIC_NODES.has(id)) nodes[id] = (nodes[id] || 0) + 1; }));
      const top = Object.keys(nodes).sort((a, b) => nodes[b] - nodes[a] || TOPIC_NODES.get(a).order - TOPIC_NODES.get(b).order).slice(0, 5);
      if (top.length && few) rows.push(row("Topics", resourceList(top.map(id => `<a href="${topicHash(id)}">${topicHtml(TOPIC_NODES.get(id))}</a>${N > 1 ? ` <span class="pf-sub">${nodes[id]}</span>` : ""}`))));
      else if (top.length) {
        const topMax = nodes[top[0]];
        rows.push(row("Topics", `<table class="pf-table pf-topics"><thead><tr><th scope="col" aria-label="Topic"></th><th class="pf-meter-cell"></th><th scope="col">Problems</th><th scope="col">${duo("Of its problems", "Share")}</th></tr></thead><tbody>${top.map(id => {
          const n = TOPIC_NODES.get(id), path = topicPath(id), area = path.length > 1 ? path[Math.min(1, path.length - 2)] : null;
          return `<tr><th scope="row"><a href="${topicHash(id)}">${topicHtml(n)}</a>${area ? `<span class="pf-sub">${topicHtml(area)}</span>` : ""}</th><td class="pf-meter-cell"><span class="pf-meter"><i style="width:${Math.max(2, nodes[id] / topMax * 100).toFixed(1)}%"></i></span></td><td>${nodes[id]}</td><td>${pfPct(nodes[id] / N)}</td></tr>`;
        }).join("")}</tbody></table>`, true));
      }

      if (P.rows.time) rows.push(P.rows.time);
    }
    // Role: the authored sentence.
    if (authored) rows.push(row("Role", linkifyCards(authored)));
    // A pattern's methods are listed under "Methods and Formulas to Try", so its profile does not
    // repeat them.
    // Statistical neighbours from the tagged problems (the section note says so): a method's
    // "Related Methods" and a pattern's "Related Patterns" are the cards of the same kind that
    // most often appear beside it, each with the number of problems they share. The hand-picked
    // "Related ..." sections are separate.
    const partners = k === "method" ? [["Common patterns", co("pattern")], ["Related Methods", co("method")]]
      : k === "formula" ? [["Common methods", co("method")]] : [["Related Patterns", co("pattern")]];
    partners.forEach(([label, pairs]) => { if (pairs.length) rows.push(row(label, names(pairs))); });
    if (!rows.length) return "";
    return `<div class="related contest-profile"><h4>Contest profile</h4>${stats}<div class="profile-rows">${rows.join("")}</div></div>`;
  }
  // A topic's profile (T6, 2026-11-11), on its Problems by topic page: the same figures and rows
  // for the problems filed under the topic and its subtopics, and in place of a card's Topics
  // row, the cards those problems cite most. It folds away, and stays folded while browsing.
  let topicProfileOpen = true;
  // The cards that a set of problems cites most, and in how many of them each stands.
  function citedCards(probs, most) {
    const cited = {};
    probs.forEach(p => new Set([...p.cards, ...p.alternateCards]).forEach(id => { if (BY_ID[id]) cited[id] = (cited[id] || 0) + 1; }));
    return { cited, top: Object.keys(cited).sort((x, y) => cited[y] - cited[x] || x.localeCompare(y)).slice(0, most) };
  }
  // The same figures in short, for the topic's result in the main search (owner, 2026-12-24). Beside a list
  // of subtopics (brief) two contests are named and no cards, so the result stays as tall as its neighbors.
  function topicStatsHtml(probs, brief) {
    if (!probs.length) return "";
    const elos = probs.map(p => p.elo).filter(Number.isFinite).sort((x, y) => x - y), fams = {};
    probs.forEach(p => { fams[p.fam] = (fams[p.fam] || 0) + 1; });
    const years = probs.map(p => p.year), y0 = Math.min(...years), y1 = Math.max(...years);
    const rows = [["Problems", `${probs.length.toLocaleString("en-US")}, ${y0 === y1 ? `from ${y0}` : `from ${y0} to ${y1}`}`],
      ["Contests", Object.keys(fams).sort((a, b) => fams[b] - fams[a] || a.localeCompare(b)).slice(0, brief ? 2 : 3).map(f => `${escapeAttr(f)}&nbsp;(${fams[f].toLocaleString("en-US")})`).join(", ")],
      ["Rating", !elos.length ? "" : elos.length === 1 ? `${elos[0]}` : `Median ${quantile(elos, 0.5)}` + (elos.length >= 8 ? `, half from ${quantile(elos, 0.25)}&nbsp;to&nbsp;${quantile(elos, 0.75)}` : `, from ${elos[0]} to ${elos[elos.length - 1]}`)],
      ["Cards", brief ? "" : citedCards(probs, 3).top.map(id => BY_ID[id].formula.name).join(", ")]];
    return `<div class="rs-box rs-stats">${rows.filter(x => x[1]).map(([k, v]) => `<div class="rs-line"><span class="rs-k">${k}</span><span class="rs-v${k === "Cards" ? "" : " rs-wrap"}">${v}</span></div>`).join("")}</div>`;
  }
  function topicProfileHtml(node, probs) {
    const P = profileParts(probs), { N, row, duo, few } = P;
    if (!N) return "";
    const stats = `<div class="pf-stats tp-stats">${[P.tiles.count, P.tiles.share, P.tiles.med, P.tiles.years].join("")}</div>`;
    const rows = [P.rows.contests, P.rows.difficulty, P.rows.time].filter(Boolean);
    const { cited, top } = citedCards(probs, 6);
    const link = id => `<a class="card-link" href="#/f/${id}" data-card="${id}">${BY_ID[id].formula.name}</a>`, kind = id => { const k = kindOf(BY_ID[id].formula); return k.charAt(0).toUpperCase() + k.slice(1); };
    if (top.length && few) rows.push(row("Cards", resourceList(top.map(id => `${link(id)} <span class="pf-sub">${cited[id]}</span>`))));
    else if (top.length) rows.push(row("Cards", `<table class="pf-table pf-topics tp-cards"><thead><tr><th scope="col" aria-label="Card"></th><th class="pf-meter-cell"></th><th scope="col">Problems</th><th scope="col">${duo("Of its problems", "Share")}</th></tr></thead><tbody>${top.map(id =>
      `<tr><th scope="row">${link(id)}<span class="pf-sub">${kind(id)}</span></th><td class="pf-meter-cell"><span class="pf-meter"><i style="width:${Math.max(2, cited[id] / cited[top[0]] * 100).toFixed(1)}%"></i></span></td><td>${cited[id].toLocaleString("en-US")}</td><td>${pfPct(cited[id] / N)}</td></tr>`).join("")}</tbody></table>`, true));
    return `<section class="tp">${stats}<div class="pp-head"><h3 class="pp-h">Topic profile</h3><button type="button" class="hp-btn hp-btn-soft tp-toggle" data-tp-toggle aria-expanded="${topicProfileOpen}" aria-controls="tp-body">${topicProfileOpen ? "Hide" : "Show"}</button></div>
      <p class="sec-note">What the tagged contest problems say about this topic. (Statistically generated)</p>
      <div class="contest-profile tp-body" id="tp-body"${topicProfileOpen ? "" : " hidden"}><div class="profile-rows">${rows.join("")}</div></div></section>`;
  }

  // Connected formulas (js/data/connected.js): on a few broad cards, the cards that are part of
  // the same idea. Curated, where Related is computed, but drawn exactly like Related: a row of
  // name chips. Each entry's note records why it belongs; it is for editors and is not shown.
  // Hand-picked ones only: a card that has none shows no such section (owner, 2027-01-02), and the
  // statistical neighbours are in the contest profile.
  function connectedHtml(f) {
    const list = ((window.MATH_CONNECTED || {})[f.id] || []).filter(c => BY_ID[c.id]);
    const title = { formula: "Related formulas", method: "Related methods", pattern: "Related patterns" }[kindOf(f)];
    return list.length ? `<div class="connected"><h4>${title}</h4>${cardLinkList(list.map(c => c.id))}</div>` : "";
  }

  // Back can revisit entries that Settings cannot edit. A reset token invalidates
  // their strategy overrides while preserving the user's other history state.
  let strategyResetToken = "";
  function currentStrategyToken() {
    try { strategyResetToken = localStorage.getItem("mq-strategy-reset") || strategyResetToken; } catch (e) {}
    return strategyResetToken;
  }
  function savedStrategy(key) {
    const entry = history.state;
    if (!entry) return undefined;
    const saved = entry.strategies?.[key];
    const token = currentStrategyToken();
    if (saved) return saved.token === token ? saved.open : false;
    const legacy = entry.solutions?.[key];
    return legacy !== undefined && token ? false : legacy;
  }
  function rememberSolution(key, open) {
    if (key.startsWith("problem-")) {
      const strategies = Object.assign({}, history.state?.strategies, { [key]: { token: currentStrategyToken(), open } });
      history.replaceState(Object.assign({}, history.state, { strategies }), "");
      return;
    }
    const solutions = Object.assign({}, history.state?.solutions, { [key]: open });
    history.replaceState(Object.assign({}, history.state, { solutions }), "");
  }

  function practiceHtml(f) {
    // Uniform format: numbered examples, each a question with a hidden solution (a printed page
    // shows every solution; see @media print in styles.css).
    // MATH_EXAMPLES holds { q, s } pairs; legacy inline strings are a fallback.
    const items = [];
    const lead = (window.MATH_EXAMPLES || {})[f.id];
    // An example's own figure: `q` shows the given setup under the question and must not give
    // the answer away; the optional `s` sits inside the solution for a construction.
    const exFig = (window.MATH_EXAMPLE_DIAGRAMS || {})[f.id] || {};
    const figHtml = svg => svg ? `<div class="diagram example-figure">${svg}</div>` : "";
    if (lead && lead.q) items.push(Object.assign({}, lead, { figQ: exFig.q, figS: exFig.s }));
    else if (f.example) items.push({ q: f.example, s: null });
    ((window.MATH_PROBLEMS || {})[f.id] || []).forEach(p => items.push(p));
    if (!items.length) return "";
    const blocks = items.map((p, i) => `
      <div class="problem">
        <p class="problem-q"><strong>Example ${i + 1}.</strong> ${p.q}</p>
        ${figHtml(p.figQ)}
        ${p.s ? `<button class="sol-toggle" data-target="sol-${f.id}-${i}">${history.state?.solutions?.[`sol-${f.id}-${i}`] ? "Hide" : "Show"} Solution</button>
        <div class="problem-sol" id="sol-${f.id}-${i}" ${history.state?.solutions?.[`sol-${f.id}-${i}`] ? "" : "hidden"}><strong>Solution.</strong> ${p.s}${figHtml(p.figS)}</div>` : ""}
      </div>`);
    return `<div class="practice"><h4>Examples</h4>${blocks.join("")}</div>`;
  }

  // ---------- Problem database (tags + link only) ----------
  const { contest, nameRe } = window.ContestFacts;
  // The display form of a reference. Round names are long ("2019 HMMT February Algebra and Number
  // Theory, Problem 3"), so the month, the round and the division are shortened: "2019 HMMT Feb Alg & NT #3",
  // "2021 CMIMC Combo & CS Div 1 #4", "2022 PUMaC A NT #2", "2015 Utah Senior #7" (owner: abbreviate titles).
  // `refInGroup` drops the contest's own name as well, for a row under that contest's heading.
  const ROUND_SHORT = { "Advanced Topics": "Adv Topics", "General": "Gen", "Algebra and Combinatorics": "Alg & Combo", "Algebra and Geometry": "Alg & Geo", "Combinatorics and Geometry": "Combo & Geo", "Algebra and Number Theory": "Alg & NT", "Combinatorics and Computer Science": "Combo & CS", "Combinatorics": "Combo", "Number Theory": "NT", "Computer Science": "CS", "Discrete Math": "Discrete" };
  const shortRound = r => { const d = r.match(/^(.*?) Division (\d)$/); return d ? `${shortRound(d[1])} Div ${d[2]}` : ROUND_SHORT[r] || r; };
  const ROUNDED = nameRe(c => c.rounds);
  const shortFam = f => contest(f).short || f;
  function refShort(ref) {
    const m = ref.match(new RegExp(`^(\\d{4}) (${ROUNDED}) (.+?),\\s*Problem\\s+(\\d+)$`));
    if (m) return `${m[1]} ${shortFam(m[2])} ${shortRound(m[3])} #${m[4]}`;
    return ref.replace(/,\s*Problem\s+/, " #").replace(/ (?:Individual|Math Contest) #/, " #");
  }
  function refInGroup(ref) {
    const m = ref.match(new RegExp(`^(\\d{4}) (?:${ROUNDED}) (.+?),\\s*Problem\\s+(\\d+)$`));
    return m ? `${m[1]} ${shortRound(m[2])} #${m[3]}` : refShort(ref);
  }
  function stepChevron(dir) {
    return `<svg class="step-chevron" width="12" height="18" viewBox="0 0 12 18" aria-hidden="true" focusable="false"><path d="${dir < 0 ? 'M9 3L3 9L9 15' : 'M3 3L9 9L3 15'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  function famSlug(f) { return f.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  // A paper within a year's page: "2025 AIME I" -> "aime-i", "2021 Fall AMC 10A" -> "fall-amc-10a".
  function paperSlug(cname) { return famSlug(String(cname).replace(/^\d{4}\s*/, "")); }
  // The address of a problem's own paper: the year's page opened on that paper (HMMT February Geometry, not the year's first
  // tab) whenever the year holds more than one (owner, 2026-11-22).
  const paperHref = p => `#/problems/${famSlug(p.fam)}/${p.year}${new Set(((DB_TREE[p.fam] || {})[p.year] || []).map(q => q.cname)).size > 1 ? "/" + paperSlug(p.cname) : ""}`;
  // Types for a problem: manual `types` (topic ids) unioned with the topics carried
  // by its tagged formulas, so type filtering works even before any manual tagging.
  function problemTypes(entry) {
    const seen = {}, out = [];
    const push = t => { if (t && !seen[t.id]) { seen[t.id] = 1; out.push(t); } };
    (entry.types || []).forEach(id => push(TOPICS_BY_ID[id]));
    (entry.cards || []).forEach(fid => { const e = BY_ID[fid]; if (e) e.topics.forEach(push); });
    return out;
  }
  // The subject chip (plan 2.5a): which of the four contest subjects a problem belongs to,
  // shown first under its title. It is derived, never typed by hand, apart from a `subjects`
  // override an entry may carry: first the subjects of the problem's tagged cards (Counting &
  // Probability shows as Combinatorics, and the proof-method cards carry no subject), then the
  // round of a paper that names its subject (HMMT Algebra, Geometry, ...). A problem with nothing
  // to go on shows no chip until it is tagged; the chip is never a guess.
  const SUBJECT_LABELS = { algebra: "Algebra", counting: "Combinatorics", geometry: "Geometry", "number-theory": "Number Theory" };
  const SUBJECT_ORDER = ["algebra", "counting", "geometry", "number-theory"];
  function cardSubject(fid) {
    const e = BY_ID[fid];
    if (!e) return "";
    const s = e.formula.subject || e.section.id;
    return SUBJECT_LABELS[s] ? s : "";
  }
  function problemSubjects(entry, formulas, cname) {
    if (Array.isArray(entry.subjects) && entry.subjects.length) return entry.subjects.filter(s => SUBJECT_LABELS[s]);
    const n = {};
    formulas.forEach(fid => { const s = cardSubject(fid); if (s) n[s] = (n[s] || 0) + 1; });
    let out = Object.keys(n);
    if (!out.length && cname) {
      const c = cname.toLowerCase();
      [["algebra", "algebra"], ["combinatorics", "counting"], ["geometry", "geometry"], ["number theory", "number-theory"]]
        .forEach(([w, s]) => { if (c.indexOf(w) !== -1) out.push(s); });
    }
    // The subject most of the tags belong to comes first, so a geometry problem that borrows
    // one algebra card reads "Geometry · Algebra".
    return out.sort((a, b) => (n[b] || 0) - (n[a] || 0) || SUBJECT_ORDER.indexOf(a) - SUBJECT_ORDER.indexOf(b));
  }
  const problemDifficulty = window.ProblemDifficulty;
  let PROBLEM_DB = [], FAMILIES = [];
  let PROBLEM_BY_SLUG = {}, PROBLEMS_BY_CARD = {}, CONTEST_TREE = {}, DB_TREE = {}, FAM_BY_SLUG = {};
  let problemCatalog;
  let problemsReady = false, problemsLoading;
  function loadProblems() {
    if (!problemsLoading) problemsLoading = loadAssets("problems").then(() => {
      indexProblems();
      problemsReady = true;
    }).catch(error => {
      problemsLoading = null;
      throw error;
    });
    return problemsLoading;
  }
  const TWIN_OF = {};
  const contestKey = p => p.year + " " + p.cname;
  const ELO_BIN = 200;
  let RATED_FAMS = [], ELO_LO = 200, ELO_HI = 3800;
  function indexProblems() {
    problemCatalog = window.ProblemCatalog.open(window.MATH_PROBLEM_CATALOG, problemTypes, problemSubjects, ELO_BIN);
    ({ problems: PROBLEM_DB, bySlug: PROBLEM_BY_SLUG, byCard: PROBLEMS_BY_CARD, byPaper: CONTEST_TREE,
      byFamily: DB_TREE, familySlugs: FAM_BY_SLUG, families: FAMILIES, ratedFamilies: RATED_FAMS,
      eloLow: ELO_LO, eloHigh: ELO_HI } = problemCatalog);
    for (const [a, b] of problemCatalog.splitCards) {
      if (BY_ID[a] && BY_ID[b]) { TWIN_OF[a] = b; TWIN_OF[b] = a; }
    }
    if (state.contestLists === "show") FAMILIES.forEach(f => ctYearsOpen.add(f));
  }
  const famCount = f => Object.keys(DB_TREE[f]).reduce((n, y) => n + DB_TREE[f][y].length, 0);
  // "Written" means the problem has its write-up (a strategy) in the app. A problem with only its text, or only its cards, is not counted.
  // The Contests list shows each contest's latest years; a long run of years opens on request
  // (owner, 2026-11-14: the list grew long with every contest added).
  const CT_YEARS = 12, ctYearsOpen = new Set();
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-ct-years]"); if (!b) return;
    const f = b.dataset.ctYears, y = window.scrollY;
    ctYearsOpen.has(f) ? ctYearsOpen.delete(f) : ctYearsOpen.add(f);
    render(); window.scrollTo(0, y);
    document.querySelector(`[data-ct-years="${CSS.escape(f)}"]`)?.focus({ preventScroll: true });
  });
  // Whether the Practice page lists the contests still to come (hidden until asked for).
  let showUnwritten = false;


  // Contest problems that use this formula, grouped by contest (AMC 8 up through AIME and the
  // harder families, the Database's order) and newest first within each. The busiest cards carry
  // dozens of problems, and one long list mixing every contest made it hard to find, say, the
  // AMC 10 ones. Each group shows its first few rows, so every contest stays visible, and has
  // its own button for the rest, so opening the AMC 10 problems does not also unroll 60 AIME ones.
  const PROB_GROUP_PREVIEW = 3, probGroupsOpen = new Map();

  const contestProblemOrder = (a, b) => b.year - a.year || a.num - b.num || a.ref.localeCompare(b.ref);
  function contestProblemRow(p, extra) {
    return `<li class="prob-row${extra ? " prob-extra" : ""}">
      <a class="prob-open" href="#/problem/${p.slug}">${refShort(p.ref)}</a>
      ${p.url ? `<a class="ref-ext-link" href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer" title="Open the source">${p.urlLabel} <span aria-hidden="true">${uiIcon("arrow-up-right")}</span></a>` : ""}
    </li>`;
  }
  function fillContestProblemRows(box) {
    if (box.querySelector(".prob-extra") || !Number(box.dataset.hiddenCount)) return;
    const [card, family] = box.dataset.probGroup.split("|");
    const extra = (PROBLEMS_BY_CARD[card] || []).filter(p => p.fam === family).sort(contestProblemOrder).slice(PROB_GROUP_PREVIEW);
    box.querySelector(".prob-list").insertAdjacentHTML("beforeend", extra.map(p => contestProblemRow(p, true)).join(""));
  }
  function contestHtml(f) {
    const probs = PROBLEMS_BY_CARD[f.id] || [];
    // Every pattern is meant to have practice problems; until a pattern has its own, the section
    // is still shown, empty, so the place for them is visible.
    if (!probs.length) return kindOf(f) === "pattern" ? `
      <div class="practice contest-refs practice-empty">
        <h4>Practice problems</h4>
        <p class="practice-placeholder">No practice problems for this pattern yet.</p>
      </div>` : "";
    // Within each contest, newest year first, then earlier problems in the paper first (owner,
    // 2026-11-07; this replaces the 2026-10-31 order by place in the paper).
    const groups = {};
    probs.forEach(p => (groups[p.fam] = groups[p.fam] || []).push(p));
    Object.values(groups).forEach(g => g.sort(contestProblemOrder));
    const fams = Object.keys(groups).sort((a, b) => {
      const ia = FAMILIES.indexOf(a), ib = FAMILIES.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    const body = fams.map((fam, i) => {
      const hidden = groups[fam].length - PROB_GROUP_PREVIEW;
      const groupKey = f.id + "|" + fam, groupOpen = probGroupsOpen.get(groupKey) ?? state.contestLists === "show";
      const shown = groupOpen ? groups[fam] : groups[fam].slice(0, PROB_GROUP_PREVIEW);
      const rows = shown.map((problem, index) => contestProblemRow(problem, index >= PROB_GROUP_PREVIEW)).join("");
      return `<div class="prob-group${groupOpen ? " probs-open" : ""}" data-prob-group="${escapeAttr(groupKey)}" data-fam="${escapeAttr(fam)}" data-hidden-count="${Math.max(0, hidden)}"${famExtra(i >= CONTEST_PREVIEW, "card-problems")}>
          <div class="prob-group-head">${fam} <span class="practice-note">${groups[fam].length}</span></div>
          <ul class="prob-list">${rows}</ul>
          ${hidden > 0 ? `<button type="button" class="show-more-btn prob-more" aria-expanded="${groupOpen}">${groupOpen ? "Show fewer" : `Show ${hidden} more ${fam}`}</button>` : ""}
        </div>`;
    }).join("");
    return `
      <div class="practice contest-refs">
        <h4>Practice problems <span class="practice-note">${probs.length}</span></h4>
        ${body}
        ${famMoreBtn(fams.length - CONTEST_PREVIEW, "show-more-btn", "card-problems")}
      </div>`;
  }

  // Copies a figure as Asymptote code. In js/asymptote.js.
  const {
    svgToAsy
  } = window.AppAsymptote();

  // ---------- Detail pages ----------

  // Pull a "## Key forms" block (older cards may still say "Key ideas" or
  // "Key formulas") out of a detail body so it can render as its own subsection
  // just under the description. Key forms is for METHOD cards only: it lists the
  // common shapes the method is applied in. Formula cards have their formulas
  // enumerated in the big box already, so they carry no such block. Each item may
  // carry a small explanation after " — ", shown on its own line beneath the
  // formula. Returns { formsHtml, rest }.
  function splitKeyForms(body) {
    if (!body) return { formsHtml: () => "", rest: "" };
    const blocks = body.split(/\n\s*\n/);
    let formLines = null;
    const rest = [];
    for (const block of blocks) {
      const lines = block.replace(/\s+$/, "").split("\n");
      while (lines.length && !lines[0].trim()) lines.shift();
      if (formLines === null && lines.length && /^##\s+key\s+(ideas?|form(s|ulas?))\s*$/i.test(lines[0].trim())) {
        formLines = lines.slice(1);
      } else {
        rest.push(block);
      }
    }
    if (formLines === null) return { formsHtml: () => "", rest: body };
    const items = formLines.map(l => l.trim()).filter(l => l.startsWith("- ")).map(l => l.slice(2).trim());
    if (!items.length) return { formsHtml: () => "", rest: body };
    const li = items.map(it => {
      const idx = it.indexOf(" — ");
      return idx !== -1
        ? `<li>${linkifyCards(it.slice(0, idx))}<span class="kf-note">${linkifyCards(it.slice(idx + 3))}</span></li>`
        : `<li>${linkifyCards(it)}</li>`;
    }).join("");
    return {
      formsHtml: heading => `<div class="key-forms"><h4>${heading}</h4><ul class="detail-list">${li}</ul></div>`,
      rest: rest.join("\n\n")
    };
  }

  // Details are plain text blocks separated by blank lines; a block may start
  // with a "## Heading" line — only that first line is the heading, the rest
  // of the block is an ordinary paragraph.
  // ---------- Card cross-links ----------
  // Wiki-style [[card-id]] or [[card-id|display text]] inside a write-up. Only the terms a
  // reader plausibly does not know should be linked; linking every word that happens to have
  // a card is the failure mode. Splitting on $...$ first means a bracket inside math is
  // never touched, and an unresolvable id renders visibly broken so it is caught in review
  // rather than silently dropping the text.
  function linkifyCards(text) {
    // Math is typeset after HTML insertion. A literal comparison such as $r<R$
    // must remain text, or the browser can consume the rest of the paragraph as a tag.
    text = String(text || "").replace(/\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])*\$/g,
      math => math.replace(/</g, "&lt;").replace(/>/g, "&gt;"));
    if (text.indexOf("[[") === -1) return text;
    const link = (m, id, label) => {
      const e = BY_ID[id];
      if (!e) return redLink(id, label);
      return `<a class="card-link" href="#/f/${escapeAttr(id)}" data-card="${escapeAttr(id)}">${label || e.formula.name}</a>`;
    };
    // A label that is itself math ([[an-minus-bn|$a^n - b^n$]]) is linked first, whole: the split
    // on $...$ below would otherwise cut it in two and leave the brackets showing.
    text = String(text).replace(/\[\[([\w-]+)\|([^\]]*\$[^\]]*)\]\]/g, link);
    return String(text).split(/(\$[^$]*\$)/).map((part, i) => {
      if (i % 2) return part;
      return part.replace(/\[\[([\w-]+)(?:\|([^\]]*))?\]\]/g, (m, id, label) => {
        const e = BY_ID[id];
        if (!e) return redLink(id, label);
        return `<a class="card-link" href="#/f/${escapeAttr(id)}" data-card="${escapeAttr(id)}">${label || e.formula.name}</a>`;
      });
    }).join("");
  }

  // Trim to whole sentences. The old fixed-length cut sliced bulky opening paragraphs
  // mid-clause, and splitting naively on "." would also break inside $...$ and after an
  // abbreviation, so sentence ends are only taken outside math and when followed by a
  // capital. At least one sentence always survives, however long it is.
  // Sentence ends, as offsets into the text: only outside $...$, and only where a capital or
  // an opening bracket follows, so "e.g. the" and "$3.5$" never count.
  function sentenceMarks(src) {
    const parts = src.split(/(\$[^$]*\$)/);
    let flat = "", marks = [];
    parts.forEach((p, i) => {
      if (i % 2) { flat += p; return; }
      for (let k = 0; k < p.length; k++) {
        flat += p[k];
        if (/[.!?]/.test(p[k]) && /^\s+[A-Z(]/.test(p.slice(k + 1, k + 3) + "X")) marks.push(flat.length);
      }
    });
    return { flat, marks };
  }

  // The card face in the section grid and in search results shows only the opening of the
  // intro (clamped to four lines); the card's own page shows all of it. The intro is written so
  // that its first two sentences already say what the result is and when to reach for it; a
  // third is taken so the four lines are filled where the first two are short.
  const GRID_SENTENCES = 3;
  function firstSentences(text, n) {
    const src = String(text || "").trim();
    const { flat, marks } = sentenceMarks(src);
    return marks.length >= n ? flat.slice(0, marks[n - 1]).trim() : src;
  }

  function leadSentences(text, budget) {
    const src = String(text || "").trim();
    if (src.length <= budget) return src;
    const { flat, marks } = sentenceMarks(src);
    if (!marks.length) return src.slice(0, budget).replace(/\s+\S*$/, "");
    let cut = marks[0];
    for (const m of marks) { if (m <= budget) cut = m; else break; }
    const out = flat.slice(0, cut).trim();
    return out;
  }

  // Hover preview, the way a wiki shows a lead paragraph. Delayed so that sweeping the
  // pointer across a paragraph of links does not flash a stack of cards.
  let cpEl = null, cpTimer = 0, cpHide = 0, cpFor = null;
  function hideCardPreview() {
    clearTimeout(cpTimer); clearTimeout(cpHide);
    if (cpEl) {
      if (cpEl.id && cpFor?.getAttribute("aria-describedby") === cpEl.id) cpFor.removeAttribute("aria-describedby");
      cpEl.remove(); cpEl = null; cpFor = null;
    }
  }
  // Leaving the link does not dismiss immediately: the pointer needs a moment to cross the
  // gap into the preview, and entering the preview cancels the pending hide outright.
  function scheduleHideCardPreview() {
    clearTimeout(cpTimer); clearTimeout(cpHide);
    cpHide = setTimeout(hideCardPreview, 260);
  }
  // Where the pointer was when the hover began, so the box can be placed against the line
  // fragment the reader is actually on rather than the link's whole bounding box.
  let cpAt = null;

  // A problem's subject as its page files it: the roots of its topics, or Calculus for one outside the tree.
  const problemSubject = p => [...new Set(p.tree.filter(id => TOPIC_NODES.has(id)).map(id => topicHtml(topicPath(id)[0])))].join(" · ")
    || escapeAttr(p.offtree.replace(/^./, c => c.toUpperCase()));
  function showCardPreview(a) {
    const previewSlug = a.dataset.problemPreview;
    const problem = PROBLEM_BY_SLUG[previewSlug || (a.hash.startsWith("#/problem/") && a.hash.slice(10))];
    const e = BY_ID[a.dataset.card || a.dataset.practiceCard || (a.hash.startsWith("#/f/") && a.hash.slice(4))];
    const lesson = textbookPage(a.dataset.lessonPreview);
    const topic = TOPIC_NODES.get(a.dataset.topicPreview || a.hash.match(/^#\/browse\/topics\/([\w.-]+)$/)?.[1]);
    if (!a.isConnected || (!e && !problem && !lesson && !topic) || cpFor === a) return;
    hideCardPreview();
    cpFor = a;
    let thumb = "", content;
    if (problem) {
      content = `<div class="cp-head">${escapeAttr(refShort(problem.ref))}</div>
        <div class="cp-desc">${problemSubject(problem)}</div>`;
    } else if (lesson) {
      // A chapter's link opens its introduction, so its box names the chapter.
      const { b, c, page, code, title } = lesson, lead = page ? mathHtml(leadSentences(sectionSummary(code)?.lead || "", 220)) : `${Textbooks.pageCount(b, c)} sections`;
      const place = [escapeAttr(b.title), ...(page ? [mathHtml(c.title), code] : [`Chapter ${c.id}`])];
      content = `<div class="cp-head">${mathHtml(page ? title : c.title)}</div>
        ${lead ? `<div class="cp-desc">${lead}</div>` : ""}
        <div class="cp-crumb">${place.join(` ${uiIcon("chevron-right")} `)}</div>`;
    } else if (topic) {
      const path = topicPath(topic.id).slice(0, -1).map(n => topicHtml(n)).join(" › ");
      const count = topicProblems(topic.id).length;
      content = `<div class="cp-head">${topicHtml(topic)}</div>
        ${path ? `<div class="cp-crumb">${path}</div>` : ""}
        ${problemsReady ? `<div class="cp-desc">${count.toLocaleString("en-US")} tagged contest problem${count === 1 ? "" : "s"}</div>` : ""}`;
    } else {
      const f = e.formula;
      const kind = f.type === "method" ? `<span class="badge badge-method">METHOD</span>`
                 : f.type === "pattern" ? `<span class="badge badge-pattern">PATTERN</span>` : "";
      const desc = leadSentences(f.description, 200);
      const panels = (window.MATH_DIAGRAMS || {})[f.id];
      thumb = panels && panels[0]
        ? `<div class="cp-thumb">${String(panels[0]).replace(/<div class="diagram-cap">[\s\S]*?<\/div>/, "")}</div>`
        : "";
      content = `<div class="cp-head">${f.name}${kind}</div><div class="cp-desc">${desc}</div>
        <div class="cp-crumb">${escapeAttr(e.section.title)} ${uiIcon("chevron-right")} ${escapeAttr(e.subsection.title)}</div>`;
    }
    clearTimeout(cpHide);
    cpEl = document.createElement("div");
    cpEl.className = "card-preview";
    if (lesson || topic || previewSlug) {
      cpEl.id = "study-link-preview";
      cpEl.setAttribute("role", "tooltip");
      if (!a.hasAttribute("aria-describedby")) a.setAttribute("aria-describedby", cpEl.id);
    }
    cpEl.addEventListener("mouseenter", () => clearTimeout(cpHide));
    cpEl.addEventListener("mouseleave", hideCardPreview);
    // The box is a second target for the same link, so reading the summary and deciding to
    // go there does not mean travelling back to the word.
    cpEl.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      hideCardPreview();
      location.hash = a.hash;
      window.scrollTo({ top: 0 });
    });
    if (thumb) cpEl.classList.add("cp-has-thumb");
    if (problem) cpEl.classList.add("problem-preview");
    cpEl.innerHTML = thumb + content + '<span class="cp-arrow"></span>';
    (a.closest("dialog[open]") || document.body).appendChild(cpEl);
    // Typeset BEFORE measuring. Positioning above the word needs the final height, and KaTeX
    // (and the thumbnail's SVG) change it after the fact; measuring first is what left a gap
    // above the word, and only above, since the below branch pins the top edge instead.
    renderMath(cpEl);
    const place = () => {
      if (cpFor !== a) return;
      const desc = cpEl.querySelector(".problem-preview .cp-desc");
      if (desc) desc.classList.toggle("cp-scroll", desc.scrollHeight > desc.clientHeight + 6);
      positionFloat(cpEl, a, thumb ? 420 : 330, true, cpAt);
      // The arrow must point at the SAME fragment the box was placed against, or on a link
      // that wraps it aims at the union box's centre and misses the word entirely.
      const ar = fragmentUnder(a, cpAt), br = cpEl.getBoundingClientRect();
      const arrow = cpEl.querySelector(".cp-arrow");
      const target = cpAt ? cpAt.x : ar.left + ar.width / 2;
      arrow.style.left = Math.min(Math.max(target - br.left, 14), br.width - 14) + "px";
      cpEl.classList.toggle("cp-below", br.top > ar.top);
    };
    const mockStatement = previewSlug && window.MATH_MOCK_EXTRAS?.[problem?.slug]?.statement;
    // Where the problem itself stands right under the link, the box keeps to the subject (owner, 2026-12-30).
    const shownBelow = a.matches(".cp-src a, .practice-prob-link");
    if (problem && !shownBelow && (MAA_RE.test(problem.ref) || previewSlug && (mockStatement || hasProblemStatement(problem)))) {
      const ready = mockStatement ? Promise.resolve() : loadStatements(statementFile(problem));
      ready.then(() => {
        if (cpFor !== a) return;
        const st = mockStatement || window.MATH_STATEMENTS?.[problem.slug];
        if (!st) return;
        const text = typeof st === "string" ? st : st.s;
        cpEl.querySelector(".cp-desc").textContent = text.split(/\n\(A\) /)[0].replace(/@@fig:[^@]+@@/g, "");
        renderMath(cpEl);
        place();
      });
    }
    place();
    requestAnimationFrame(place);          // the thumbnail's SVG can resolve a frame later
  }

  // A block that is nothing but "{{figure:name}}" draws MATH_BODY_DIAGRAMS[card][name] at that
  // point in the text, so a paragraph describing a construction can sit right above its
  // picture instead of the reader scrolling back to the one figure at the top of the card.
  // The markers are checked by tools/scan-conventions.py: every one must resolve and every
  // registered figure must be used, so a typo cannot silently drop a figure.
  const FIGURE_MARK = /^\{\{figure:([\w-]+)\}\}$/;
  function bodyFigureHtml(fid, name) {
    const svg = ((window.MATH_BODY_DIAGRAMS || {})[fid] || {})[name];
    return svg ? `<div class="diagram body-figure">${svg}</div>` : "";
  }

  function detailBodyHtml(body, fid) {
    // Render the remaining lines of a block: an enumerated list when every line
    // starts with "- ", otherwise a paragraph. Enables explicit formula lists.
    const chunk = lines => {
      const items = lines.map(l => l.trim()).filter(Boolean);
      if (!items.length) return "";
      if (items.every(l => l.startsWith("- "))) {
        return `<ul class="detail-list">${items.map(l => `<li>${linkifyCards(l.slice(2).trim())}</li>`).join("")}</ul>`;
      }
      // "| a | b |" on every line: a table. The first row is the header, a "|---|" row under it
      // is skipped, and every cell is ordinary card text, so math and [[links]] work inside it.
      if (items.length >= 2 && items.every(l => l.startsWith("|"))) {
        const cells = l => l.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
        const rows = items.filter(l => !/^\|[\s:|-]+\|$/.test(l)).map(cells);
        const head = rows.shift();
        return `<div class="detail-table-wrap"><table class="detail-table"><thead><tr>${head.map(c => `<th>${linkifyCards(c)}</th>`).join("")}</tr></thead>` +
          `<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${linkifyCards(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      }
      // "1. ...", "2. ..." on every line: the numbered steps of a method's "## How".
      if (items.every(l => /^\d+\.\s/.test(l))) {
        return `<ol class="detail-list detail-steps">${items.map(l => `<li>${linkifyCards(l.replace(/^\d+\.\s+/, ""))}</li>`).join("")}</ol>`;
      }
      return `<p>${linkifyCards(items.join(" "))}</p>`;
    };
    // A "## Full proof" section is rendered collapsed behind a button. Some
    // results (the mean chain, Newton's inequalities) have a derivation worth
    // keeping in full, but printing it inline would bury the short explanation
    // most readers came for.
    let inProof = false;
    const out = body.split(/\n\s*\n/).map(block => {
      const lines = block.replace(/\s+$/, "").split("\n");
      while (lines.length && !lines[0].trim()) lines.shift();
      if (!lines.length) return "";
      let html = "";
      if (lines[0].trim().startsWith("## ")) {
        const title = lines.shift().trim().slice(3).trim();
        const isProof = /^full proof$/i.test(title);
        if (inProof && !isProof) { html += "</div></div>"; inProof = false; }
        if (isProof) {
          inProof = true;
          html += `<div class="full-proof"><button type="button" class="show-more-btn proof-toggle" aria-expanded="false">Show full proof</button><div class="proof-body">`;
        } else {
          html += `<h4>${title}</h4>`;
        }
      }
      // A "### " line is a subheading inside a section, styled like the pattern's
      // "Methods to try" / "Formulas to try" labels (First-Step Analysis splits How by question).
      if (lines.length && lines[0].trim().startsWith("### ")) html += `<h5 class="try-sub body-sub">${linkifyCards(lines.shift().trim().slice(4).trim())}</h5>`;
      if (!lines.some(l => l.trim())) return html;
      const only = lines.map(l => l.trim()).filter(Boolean);
      if (only.length === 1 && FIGURE_MARK.test(only[0])) {
        return html + bodyFigureHtml(fid, only[0].match(FIGURE_MARK)[1]);
      }
      return html + chunk(lines);
    }).join("");
    return out + (inProof ? "</div></div>" : "");
  }

  // Recently opened cards and problems, newest first, for "Continue" on the front page. Kept
  // in this browser only. Stored keys are never pruned against the loaded data (a card that
  // fails to load must not be forgotten); the display filters them instead.
  const RECENT_KEY = "mq-recent";
  function readRecent() {
    try { const v = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); return Array.isArray(v) ? v.filter(x => typeof x === "string") : []; }
    catch (e) { return []; }
  }
  function noteRecent(key) {
    try {
      const v = readRecent().filter(x => x !== key);
      v.unshift(key);
      localStorage.setItem(RECENT_KEY, JSON.stringify(v.slice(0, 30)));
    } catch (e) { /* a convenience only: a blocked or full storage just means no history */ }
  }

  // One line for each calculator-style widget saying what it shows and what to try. Added under
  // the widget's title when the widget has no explanation of its own (2026-10-16 audit).
  const WIDGET_INTROS = {
      "roots-of-unity": "The n-th roots of unity are n equally spaced points on the unit circle, starting at 1. Change n and they stay the corners of a regular polygon; for n ≥ 2 they add to 0.",
      "vietas-general": "Type a polynomial's coefficients, highest power first. The tool finds every root, real and complex, and checks Vieta's relations: the sums and products of the roots against the coefficients.",
      "pascals-identity": "Each entry is the sum of the two above it. Color the triangle by value, or by remainder modulo 2, 3, or 5 to see its patterns, such as Sierpiński's triangle modulo 2.",
      "multiplicative-order": "Powers of a modulo m repeat in a cycle. The tool lists a, a², a³, … modulo m until the cycle closes; when a and m are coprime, its length is the order of a.",
      "euclidean-algorithm": "Each step replaces the larger number by its remainder on division by the smaller. The tool runs the steps for a and b, then works back up to integers x and y with ax + by = gcd(a, b).",
      "chicken-mcnugget": "Which totals can be made from a's and b's? The reachable totals are marked; when gcd(a, b) = 1, the largest total that cannot be made is ab − a − b.",
      "vertex-form": "Type a function of x and an interval to graph it. Try a quadratic in vertex form, a(x − h)² + k, and change h and k to move the vertex.",
      "base-conversion": "Type a number, the base it is written in, and the base to convert it to. Bases run from 2 to 36, with digits 0–9 and then A–Z.",
      "quadratic-formula": "Set a, b, and c to plot y = ax² + bx + c. The discriminant b² − 4ac decides whether the parabola crosses the x-axis twice, touches it, or misses it; the roots and the vertex are shown.",
      "am-gm": "Lengths a and b lie end to end along a diameter. The radius is their arithmetic mean, and the half-chord at the point where they meet is their geometric mean: never longer than the radius, and equal only when a = b.",
      "geometric-series": "Set the first term a, the ratio r, and the number of terms n. The tool adds the first n terms; for |r| < 1 the partial sums close in on a/(1 − r).",
      "binomial-theorem": "Pick n to expand (x + y)ⁿ. The coefficients are row n of Pascal's triangle, the binomial coefficients C(n, k).",
      "de-moivre": "Enter z and the highest power. Plotting z, z², z³, … shows the moduli multiplying and the angles adding, which is De Moivre's formula.",
      "finite-differences": "Type a sequence. Each row is the differences of the row above; a polynomial sequence of degree d reaches a constant row after d steps, and the tool runs the table forward to extend it.",
      "grid-paths": "Count the paths from the bottom-left corner to the top-right corner that move only right or up: C(w + h, w) for a w × h grid. New path draws one of them.",
      "reflection-principle": "A path that touches the barrier is reflected after its first touch. The reflection pairs these bad paths with all paths to the mirror image of the endpoint, which is how they are counted.",
      "permutations-combinations": "Pick n and k. P(n, k) counts ordered choices of k things from n, and C(n, k) unordered ones; they differ by the k! orders of each choice.",
      "stars-and-bars": "Put n identical items into k bins by laying out n stars and k − 1 bars: every arrangement is one distribution, so there are C(n + k − 1, k − 1) of them.",
      "catalan-numbers": "Pick n to compute the Catalan number Cₙ = C(2n, n)/(n + 1). It counts strings of n balanced pairs of parentheses, lattice paths that never cross the diagonal, and many other families.",
      "binomial-probability": "Set the number of trials n and the chance of success p. Each bar is the probability of exactly k successes, and the bars peak near the mean np.",
      "handshakes-diagonals": "Join every pair of n points: C(n, 2) segments. Of these, n are sides of the polygon and the other n(n − 3)/2 are diagonals.",
      "number-of-divisors": "Type n to factor it. The number of divisors and their sum both come from the exponents in the factorization.",
      "eulers-totient": "Type n to factor it and find φ(n), how many of 1, …, n are coprime to n: n times (1 − 1/p) for each prime p dividing n.",
      "pythagorean-triples": "Pick m > n > 0. Euclid's formula gives the triple (m² − n², 2mn, m² + n²), which is primitive exactly when m and n are coprime and not both odd.",
      "fermats-little-theorem": "Pick a and a prime p. The tool computes a raised to the power p − 1 modulo p, which is 1 whenever p does not divide a.",
      "legendres-formula": "Pick n and a prime p. The exponent of p in n! is ⌊n/p⌋ + ⌊n/p²⌋ + ⋯: one for each multiple of p, one more for each multiple of p², and so on.",
      "crt": "Two congruences with coprime moduli have exactly one solution modulo the product of the moduli. The tool finds it, or says when the two congruences contradict each other.",
      "regular-polygon-area": "Pick the number of sides and the side length. The area is half the perimeter times the apothem, the distance from the center to a side.",
      "polygon-angle-sums": "Pick n. The interior angles of an n-gon add to (n − 2) · 180°, from cutting it into n − 2 triangles; in a regular n-gon each angle is that sum divided by n.",
      "clock-angle": "Set a time. The minute hand moves 6° a minute and the hour hand 0.5° a minute, so the angle between them is the difference of their positions.",
      "repeating-decimals": "Type a fraction. The tool divides it out and marks where the decimal starts to repeat and how long the repeating block is.",
      "divisibility-rules": "Type a whole number to test it against every divisibility rule at once, with the reason each rule gives.",
      "sum-of-divisors": "Type n. Its factorization gives σ(n), the sum of its divisors, d(n), how many there are, and the product of all of them, which is n raised to d(n)/2.",
      "average-speed": "Two legs of the same distance at different speeds. The average speed is the harmonic mean of the two speeds, less than their ordinary average whenever they differ.",
      "power-sums": "Pick n to see 1 + 2 + ⋯ + n, the sum of the first n squares, and the sum of the first n cubes, each from its closed form.",
      "bayes-theorem": "Set how common a condition is and how accurate the test is. The tool shows the chance that a positive result is a true positive, which is often far lower than the test's accuracy.",
      "modular-inverse": "Pick a and m. The inverse of a modulo m is the x with ax ≡ 1 (mod m); it exists exactly when gcd(a, m) = 1, and the extended Euclidean algorithm finds it.",
      "complex-basics": "Drag z around the plane. Its conjugate z̄ is its mirror image in the real axis, and the caption follows both as you move.",
  };
  function addWidgetIntro(host, id) {
    const text = WIDGET_INTROS[id];
    if (!host || !text || host.querySelector(".tool-intro, .geo-hint, .ac-intro")) return;
    const title = host.querySelector(".tool-title, .geo-title");
    const p = document.createElement("p");
    p.className = "tool-intro";
    p.textContent = text;
    if (title) title.insertAdjacentElement("afterend", p); else host.prepend(p);
  }

  // ---------- Page tools (a setting) ----------
  // A right-hand column on a card's page, as on Wikipedia: Tools (back to the top, links to the
  // special pages about this card, a permanent link, print, a random card), Page information (counted from
  // the data), and Appearance (text size, page width, and theme, the same settings as the
  // Settings page, so the two stay in step).
  // The column itself runs the full height of the page and carries the divider; only its
  // contents stick, so the line reaches the top bar and does not jump when the page bounces.
  function pageToolsHtml(entry) {
    const f = entry.formula, id = f.id;
    const body = (window.MATH_DETAILS || {})[id] || "";
    const plain = (f.description + " " + body).replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ").replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1");
    const words = (plain.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
    const sections = (body.match(/^## /gm) || []).length;
    const figures = ((window.MATH_DIAGRAMS || {})[id] || []).length + Object.keys((window.MATH_BODY_DIAGRAMS || {})[id] || {}).length;
    const examples = ((window.MATH_EXAMPLES || {})[id] ? 1 : 0) + (((window.MATH_PROBLEMS || {})[id]) || []).length;
    const linksOut = new Set(((f.description + " " + body).match(/\[\[([a-z0-9-]+)/g) || []).map(x => x.slice(2))).size;
    const linksIn = (getBacklinks()[id] || []).length;
    const probs = (PROBLEMS_BY_CARD[id] || []).length;
    const batch = (window.NEW_CARD_BATCHES || []).find(b => b.ids.indexOf(id) !== -1);
    const tl = TIER_LABELS[tierKey(f)], il = IMPORTANCE_LABELS[f.importance];
    const kindName = { formula: "Formula", method: "Method", pattern: "Pattern" }[kindOf(f)];
    const seg = (key, cur, opts) => `<div class="pt-seg" role="radiogroup" aria-label="${key === 'text' ? 'Text size' : 'Theme'}">${opts.map(([v, l]) => `<button type="button" role="radio" aria-checked="${v === cur ? "true" : "false"}" data-pt-set="${key}" data-val="${v}">${l}</button>`).join("")}</div>`;
    const row = (k, v) => `<div class="pt-info"><span>${k}</span><b>${v}</b></div>`;
    return `<aside class="page-tools" aria-label="Page tools"><div class="pt-inner">
        <section class="pt-block"><div class="pt-head">Tools</div>
          <button type="button" class="pt-act" data-pt="top">Back to top</button>
          <a href="${specialHref("WhatLinksHere", id)}">What links here <span class="pt-n">${linksIn}</span></a>
          <a href="${specialHref("ProblemsUsing", id)}">Problems using this card <span class="pt-n" data-card-problem-count>${problemsReady ? probs : "&hellip;"}</span></a>
          <button type="button" class="pt-act" data-pt="permalink">Copy a permanent link</button>
          <button type="button" class="pt-act" data-pt="print">Print this page</button>
          <a href="#/special/random">Random card</a>
          <button type="button" class="pt-act pt-hide" data-pt="hide">Hide page tools</button>
        </section>
        <section class="pt-block"><div class="pt-head">Page information</div>
          ${row("Id", `<code>${id}</code>`)}
          ${row("Kind", kindName)}
          ${row("Subject", escapeAttr(entry.section.title))}
          ${tl ? row("Tier", tl[0]) : ""}
          ${il ? row("Importance", il[0]) : ""}
          ${row("Write-up", `${words.toLocaleString("en-US")} words, ${sections} section${sections === 1 ? "" : "s"}`)}
          ${row("Figures", figures)}
          ${row("Examples", examples)}
          ${row("Links out / in", `${linksOut} / ${linksIn}`)}
          ${batch ? row("Added", escapeAttr(batch.date)) : ""}
        </section>
        <section class="pt-block"><div class="pt-head">Appearance</div>
          <div class="pt-label">Text</div>${seg("text", state.text, [["normal", "Normal"], ["large", "Large"], ["larger", "Larger"]])}
          <div class="pt-label">Theme</div>${seg("theme", themeChoice, [["light", "Light"], ["dark", "Dark"], ["device", "Match device"]])}
        </section>
      </div></aside>`;
  }
  function wirePageTools(root, entry) {
    const aside = root.querySelector(".page-tools");
    if (!aside) return;
    aside.addEventListener("click", e => {
      const set = e.target.closest("[data-pt-set]");
      if (set) {
        const key = set.dataset.ptSet, val = set.dataset.val;
        if (key === "theme") applyTheme(val);
        else { state[key] = val; applyLayout(); saveSettings(); }
        set.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-checked", b === set ? "true" : "false"));
        return;
      }
      const act = e.target.closest("[data-pt]");
      if (!act) return;
      if (act.dataset.pt === "top") window.scrollTo({ top: 0, behavior: window.AppAccessibility.scrollBehavior() });
      else if (act.dataset.pt === "print") window.print();
      else if (act.dataset.pt === "hide") { state.tools = "off"; saveSettings(); renderDetail(entry); }
      else if (act.dataset.pt === "permalink") {
        const url = location.href.split("#")[0] + "#/f/" + entry.formula.id;
        const done = () => toast("Link copied.");
        // The shared copy (with its fallback for plain-http servers); the address itself is shown if both fail.
        copyText(url).then(done, () => toast(url, 8000));
      }
    });
  }

  // The card's write-up split into the parts the card page draws in their own places (Key forms,
  // When to use, Contest profile, Formulas it uses, Common traps, Methods and Formulas to Try),
  // so the card page and the preview in a textbook page's drawer draw them the same way.
  function cardSections(entry) {
    const f = entry.formula;
    const body = notate((window.MATH_DETAILS || {})[f.id]);
    // Any card that actually carries a "## Key forms" block renders it. This began as a
    // method-only feature on the reasoning that a formula card already lists its formulas in
    // the big box, but that is only true when the card has ONE formula: results with named
    // variants (Cauchy-Schwarz and its Titu/Engel form, the QM-AM-GM-HM chain) need somewhere
    // to enumerate them. splitKeyForms already returns the body untouched when there is no
    // block, so a card without one is unaffected and nothing can be silently stripped.
    const split = splitKeyForms(body);
    // Patterns will read "Recognize it" (what tips you off that you are looking at this
    // problem) once those blocks are rewritten; until then the existing content really is
    // key forms, so it keeps the honest heading.
    const formsHtml = split.formsHtml("Key forms");
    const kind = kindOf(f), converted = isConverted(f);
    // The authored contest-profile sentence and a method's supporting mathematics render in
    // their own places on the page, so they are lifted out of the running write-up.
    const prof = pullSection(split.rest, "Contest profile");
    const supp = kind === "method" ? pullSection(prof.rest, "Formulas it uses") : { text: null, rest: prof.rest };
    // On a converted method or pattern, Common traps closes the explanation, after the Uses,
    // Supporting mathematics and family blocks that are drawn from the card's fields.
    const trapSec = converted ? pullSection(supp.rest, "Common traps") : { text: null, rest: supp.rest };
    const trySec = kind === "pattern" && converted ? pullSection(trapSec.rest, "Methods and Formulas to Try") : { text: null, rest: trapSec.rest };
    // A converted method's "When to use" opens the write-up, and lists under it the patterns
    // that suggest the move (computed from their `suggests`).
    const whenSec = kind === "method" && converted ? pullSection(trySec.rest, "When to use") : { text: null, rest: trySec.rest };
    const rest = whenSec.rest;
    return { formsHtml, kind, converted, prof, supp, trapSec, trySec, whenSec, rest };
  }
  // The explanation of a card, in the card page's order and with its drawing of each section.
  function cardExplanationHtml(entry, sec) {
    const f = entry.formula, { formsHtml, kind, converted, supp, trapSec, trySec, whenSec, rest } = sec;
    return `${formsHtml}
        ${kind === "method" && converted ? whenToUseHtml(f, whenSec.text) : ""}
        ${rest && rest.trim() ? `<div class="detail-body">${detailBodyHtml(rest, f.id)}</div>` : ""}
        ${tryHtml(f, trySec.text)}
        ${kindLinksHtml(entry, supp.text)}
        ${trapSec.text ? `<div class="detail-body">${detailBodyHtml("## Common traps\n" + trapSec.text, f.id)}</div>` : ""}`;
  }

  function renderDetail(entry) {
    const f = entry.formula;
    noteRecent("f:" + f.id);
    state.activeSectionId = entry.section.id;
    state.activeSub = bySubject(entry.section) ? entry.section.subsections.indexOf(entry.subsection) : null;
    state.activeTopic = bySubject(entry.section) ? null : entry.section.subsections.indexOf(entry.subsection);
    const ownGroup = bySubject(entry.section) && entry.subsection.groups ? entry.subsection.groups.findIndex(g => g.ids.indexOf(f.id) !== -1) : -1;
    state.activeCluster = ownGroup >= 0 ? ownGroup : null;
    const sec = cardSections(entry);
    const { prof } = sec;
    state.landing = false;
    const hasDiagram = !!((window.MATH_DIAGRAMS || {})[f.id] || []).length;
    const exHtml = practiceHtml(f);
    const profileHtml = problemsReady ? contestProfileHtml(f, prof.text) : '<div hidden data-card-profile></div>';
    const problemsHtml = problemsReady ? contestHtml(f) : '<div hidden data-card-problems></div>';
    const widgetHtml = '<div class="interactive"><h4>Interactive</h4><div id="formula-widget"></div></div>';
    const widget = window.MATH_WIDGETS?.[f.id];
    const widgetsPending = assetGroups.get("widgets").some(src => !loadedAssets.has(src));
    // Not geometry-only: plenty of algebra and counting cards carry a computed figure,
    // and the Asymptote export works off the rendered SVG regardless of subject.
    const asyBtn = hasDiagram
      ? `<button class="copy-btn copy-asy-btn" title="Copy the drawing as Asymptote code">Copy drawing code</button>`
      : "";
    const withTools = state.tools === "on";
    $content.innerHTML = `${withTools ? `<div class="detail-with-tools">` : ""}
      <div class="detail" data-angles>
        <div class="back-row">
          ${backFromSearch
            ? `<a class="back-link" href="${backFromSearch.adv ? "#" : searchHref(backFromSearch.query)}" data-back-search>${uiIcon("arrow-left")} Back to ${backFromSearch.adv
                ? "tag results"
                : `results for &ldquo;${escapeAttr(backFromSearch.query.trim())}&rdquo;`}</a>`
            : ""}
          ${backToLearnHtml("formula:" + f.id)}
          ${backFromCardProblem && backFromCardProblem.fid === f.id && PROBLEM_BY_SLUG[backFromCardProblem.slug]
            ? `<a class="back-link" href="#/problem/${backFromCardProblem.slug}">${uiIcon("arrow-left")} Back to ${escapeAttr(refShort(PROBLEM_BY_SLUG[backFromCardProblem.slug].ref))}</a>`
            : ""}
          ${backFromFormula && backFromFormula.fid === f.id && anyList(backFromFormula.listId)
            ? `<a class="back-link" href="#/list/${backFromFormula.listId}">${uiIcon("arrow-left")} Back to ${escapeAttr(anyList(backFromFormula.listId).name)}</a>`
            : ""}
          <a class="back-link" href="${sectionHash(entry.section.id, bySubject(entry.section) ? { sub: state.activeSub, cluster: state.activeCluster } : { topic: state.activeTopic })}" data-back-section>${uiIcon("arrow-left")} Back to ${bySubject(entry.section) ? (state.activeCluster != null ? entry.subsection.groups[state.activeCluster].title : pageTitle(entry.section, state.activeSub)) : entry.subsection.title}</a>
        </div>
        <p class="detail-crumb">${entry.section.title} ${uiIcon("chevron-right")} ${entry.subsection.title}</p>
        <div class="detail-head">
          <h1 class="card-name">${f.name}</h1>
          <div class="card-meta detail-meta">${kindBadgeHtml(f)}${impBadgeHtml(f)}</div>
          <span class="detail-actions">
            ${starBtnHtml(f.id)}
            ${addListBtnHtml(f.id)}
            ${f.latex ? `<button class="copy-btn" data-latex="${escapeAttr(latexFor(f))}" title="Copy the formula as LaTeX">Copy formula code</button>` : ""}
            ${asyBtn}
          </span>
        </div>
        ${f.latex ? `<div class="formula-display detail-formula" data-latex="${escapeAttr(latexFor(f))}"></div>` : ""}
        ${leadBoxHtml(f)}
        <p class="card-desc detail-summary">${linkifyCards(f.descriptionLinked || f.description)}</p>
        ${f.placeholder ? `<div class="planned-note">This card is planned. Its full write-up, figure, and worked example are still to come; the summary above is the idea in one sentence.</div>` : ""}
        ${(() => {
          // Every figure on the card sits in one row of panels, right under the summary.
          const panels = (window.MATH_DIAGRAMS || {})[f.id] || [];
          if (!panels.length) return "";
          const inner = panels.map(d => `<div class="diagram detail-diagram">${d}</div>`).join("");
          return `<div class="detail-diagrams dd-${Math.min(panels.length, 3)}">${inner}</div>`;
        })()}
        ${cardExplanationHtml(entry, sec)}
        ${widget ? widgetHtml : widgetsPending ? '<div hidden data-card-widget></div>' : ""}
        ${profileHtml}
        ${exHtml}
        ${problemsHtml}
        ${reverseLinksHtml(f)}
        ${connectedHtml(f)}
        ${cardLessonsHtml(f.id)}
        <div class="related"><h4>Tags</h4>${tagRowHtml(f, null, entry.topics)}</div>
      </div>${withTools ? pageToolsHtml(entry) + "</div>" : ""}`;
    renderMath($content);
    if (withTools) wirePageTools($content, entry);
    const mountWidget = (host, tool) => {
      try {
        tool.mount(host);
        addWidgetIntro(host, f.id);
        nameToolFields(host);
        decorateNumberInputs(host);
      } catch (error) { console.warn("Could not mount widget", f.id, error); }
    };
    if (widget) mountWidget(document.getElementById("formula-widget"), widget);
    wireProblemToggle($content);
    wireProofToggles($content);
    buildPageToc();

    // Replace the placeholders with their sections so the card keeps its usual styling.
    const addSection = (slot, html) => {
      slot.innerHTML = html;
      const section = slot.firstElementChild;
      if (section) {
        slot.replaceWith(section);
        renderMath(section);
      } else slot.remove();
      return section;
    };

    // The explanation and sidebar are ready before the optional datasets finish downloading.
    const hash = location.hash;
    const widgetSlot = $content.querySelector("[data-card-widget]");
    if (widgetSlot) loadAssets("widgets").then(() => {
      const tool = window.MATH_WIDGETS?.[f.id];
      if (!tool || !widgetSlot.isConnected || location.hash !== hash) return;
      const interactive = addSection(widgetSlot, widgetHtml);
      mountWidget(interactive.querySelector("#formula-widget"), tool);
      buildPageToc(true);
    }, () => {});

    const problems = $content.querySelector("[data-card-problems]");
    if (problems) {
      const profile = $content.querySelector("[data-card-profile]");
      const count = $content.querySelector("[data-card-problem-count]");
      const current = () => problems.isConnected && location.hash === hash;
      const fillProblems = () => loadProblems().then(() => {
        if (!current()) return;
        addSection(profile, contestProfileHtml(f, prof.text));
        const practice = addSection(problems, contestHtml(f));
        if (count) count.textContent = problemCount(f.id);
        const resource = $content.querySelector("[data-resource-practice]");
        if (resource) { resource.innerHTML = cardPracticeResource(f.id); renderMath(resource.parentElement); }
        if (practice) wireProblemToggle(practice);
        buildPageToc(true);
      }, () => {
        if (!current()) return;
        problems.innerHTML = '<button type="button" class="hp-btn">Retry loading practice problems</button>';
        problems.hidden = false;
        const retry = problems.firstElementChild;
        retry.onclick = () => { retry.disabled = true; fillProblems(); };
      });
      fillProblems();
    }
  }

  // ---------- "On this page": a card page's sections, listed under the sidebar ----------
  // Each section heading gets an anchor and a one-line note on what the section is for, and
  // the sidebar lists the sections so the page can be read like an article and jumped around.
  const SECTION_NOTES = {
    "Key forms": "The shapes the result takes, and when each one applies.",
    "Conditions": "When the result holds, and what breaks it.",
    "Why it works": "Why it is true, in a form you can rebuild yourself.",
    "Useful observations": "Consequences and special cases worth knowing.",
    "Applications": "Where the fact naturally comes up.",
    "Full proof": "A complete proof, for when the sketch is not enough.",
    "How to use it": "How the result is put to work on problems.",
    "On contests": "How it tends to show up in contest problems.",
    "How": "The move, step by step.",
    "When it's worth trying": "Rules of thumb from experience, not theorems.",
    "Common traps": "The mistakes that most often undo it.",
    "Distinguishing clues": "What separates this shape from look-alikes.",
    "Methods and Formulas to Try": "The moves in the box above, why each fits this shape, and the facts they lean on.",
    "Formulas it uses": "The formulas you need to know to use this move, and how each one enters.",
    "Used by methods": "Methods that name it as a formula.",
    "Suggested by patterns": "Problem shapes in which this move is worth trying.",
    "When to use": "The situations that call for this move, and the patterns that point to it.",
    "Interactive": "Move the pieces and watch the result hold.",
    "Examples": "Worked examples that use this card.",
    "Contest profile": "What the tagged contest problems say about this card. (Statistically generated)",
    "Practice problems": "Real contest problems that use this card, by contest.",
    "Additional resources": "Textbook sections and practice sets for this card.",
    "Related formulas": "Hand-picked cards that are part of the same idea.",
    "Related methods": "Hand-picked cards that are part of the same idea.",
    "Related patterns": "Hand-picked cards that are part of the same idea.",
    "Tags": "The keywords that search uses for this card."
  };
  function buildPageToc(preserveFocus = false) {
    const toc = document.getElementById("page-toc");
    if (!toc) return;
    const focused = preserveFocus && document.activeElement?.closest("#page-toc .toc-link")?.dataset.toc;
    const items = [];
    $content.querySelectorAll(".detail h4").forEach(h => {
      if (h.closest(".problem, .prob-row, .card")) return;
      const title = h.childNodes.length ? [...h.childNodes].filter(n => n.nodeType === 3 || !n.classList || !n.classList.contains("practice-note")).map(n => n.textContent).join("").trim() : h.textContent.trim();
      if (!title) return;
      const id = "sec-" + slugOf(title);
      h.id = id;
      const note = SECTION_NOTES[title];
      if (note && !(h.nextElementSibling && h.nextElementSibling.classList.contains("sec-note"))) {
        h.insertAdjacentHTML("afterend", `<p class="sec-note">${note}</p>`);
      }
      items.push(`<a class="toc-link" href="#${id}" data-toc="${id}">${escapeAttr(title)}</a>`);
    });
    if (!preserveFocus) tocPinned = null;
    toc.innerHTML = items.length ? `<div class="toc-head">On this page</div>${items.join("")}` : "";
    toc.hidden = !items.length;
    if (focused) toc.querySelector(`[data-toc="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
    markToc();
  }
  // A list page's sections in the same panel, each with its count of cards.
  function buildListToc() {
    const toc = document.getElementById("page-toc");
    if (!toc) return;
    const items = [...$content.querySelectorAll(".list-section[id]")].map(sec => {
      const t = sec.querySelector(".list-section-title"), n = sec.querySelectorAll(".cards > .card").length;
      return `<a class="toc-link toc-counted" href="#${sec.id}" data-toc="${sec.id}"><span class="toc-t">${t ? t.innerHTML : ""}</span><span class="toc-n">${n}</span></a>`;
    });
    tocPinned = null;
    // A few page tools under the sections (owner, 2026-10-31): back to the top, the list's link, print.
    const tools = state.tools === "on" ? `<div class="toc-head toc-tools-head">Page tools</div>
      <button type="button" class="toc-tool" data-list-tool="top">Back to top</button>
      <button type="button" class="toc-tool" data-list-tool="link">Copy link to this list</button>
      <button type="button" class="toc-tool" data-list-tool="print">Print this list</button>
      <button type="button" class="toc-tool pt-hide" data-list-tool="hide">Hide page tools</button>` : "";
    toc.innerHTML = items.length ? `<div class="toc-head">On this list</div>${items.join("")}${tools}` : "";
    toc.hidden = !items.length;
    markToc();
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-list-tool]");
    if (!b) return;
    const what = b.dataset.listTool;
    if (what === "hide") {
      state.tools = "off";
      saveSettings();
      buildListToc();
      document.querySelector("#page-toc .toc-link")?.focus();
    } else if (what === "top") window.scrollTo({ top: 0, behavior: window.AppAccessibility.scrollBehavior() });
    else if (what === "print") { prepareMathForPrint(); window.print(); }
    else if (what === "link") {
      const url = location.href;
      const done = () => toast("Link copied");
      copyText(url).then(done, () => toast(url, 8000));
    }
  });
  document.addEventListener("click", e => {
    const t = e.target.closest(".chain-toggle");
    if (!t) return;
    const body = t.closest(".prob-chain").querySelector(".chain-body");
    if (!body) return;
    body.hidden = !body.hidden;
    if (t.dataset.solutionKey) rememberSolution(t.dataset.solutionKey, !body.hidden);
    t.setAttribute("aria-expanded", String(!body.hidden));
    t.innerHTML = body.hidden ? "+ Show" : "&minus; Hide";
    if (!body.hidden) { renderMath(body); fitBatch([...body.querySelectorAll(".formula-display[data-latex]")]); }
  });
  function clearPageToc() {
    const toc = document.getElementById("page-toc");
    if (toc) { toc.innerHTML = ""; toc.hidden = true; }
  }
  // The section being read is the last heading that has passed under the top bar.
  // A clicked section stays marked until the reader scrolls by hand. The last sections of a
  // page can never scroll up to the marking line, so without this a click on "Examples" or
  // "Tags" near the bottom left an earlier section marked.
  let tocPinned = null;
  // True right after a group link is clicked, until the reader scrolls by hand (markNavGroup).
  let groupPinned = false;
  let spaceSectionPinned = null;
  const unpinToc = () => {
    groupPinned = false;
    if (tocPinned) { tocPinned = null; markToc(); }
    if (spaceSectionPinned) { spaceSectionPinned = null; markSpaceSection(); }
  };
  window.addEventListener("wheel", unpinToc, { passive: true });
  // The page-tools panel sticks just under the top bar, whose height changes with the text size
  // and the density; --topbar-h follows it so the panel never slides under the bar or gaps.
  (() => {
    const bar = document.querySelector(".topbar");
    if (!bar || !window.ResizeObserver) return;
    new ResizeObserver(() => { if (bar.offsetHeight) document.documentElement.style.setProperty("--topbar-h", bar.offsetHeight + "px"); }).observe(bar);
  })();
  window.addEventListener("touchmove", unpinToc, { passive: true });
  window.addEventListener("keydown", e => { if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(e.key)) unpinToc(); });
  function markToc() {
    const toc = document.getElementById("page-toc");
    if (!toc || toc.hidden) return;
    if (tocPinned && toc.querySelector(`[data-toc="${tocPinned}"]`)) {
      toc.querySelectorAll("[data-toc]").forEach(a => a.classList.toggle("active", a.dataset.toc === tocPinned));
      return;
    }
    const bar = document.querySelector(".topbar");
    const line = (bar ? bar.offsetHeight : 0) + 24;
    let cur = null;
    toc.querySelectorAll("[data-toc]").forEach(a => {
      const h = document.getElementById(a.dataset.toc);
      if (h && h.getBoundingClientRect().top <= line) cur = a.dataset.toc;
    });
    if (!cur) { const first = toc.querySelector("[data-toc]"); cur = first && first.dataset.toc; }
    toc.querySelectorAll("[data-toc]").forEach(a => a.classList.toggle("active", a.dataset.toc === cur));
  }
  // (The panels use data-open, not data-href: the command-suggestion handler below claims every
  // [data-href] on the page and cancels the click, which broke the AoPS link inside the panel.)
  // A section link scrolls to its heading, just under the top bar. It must not touch the
  // address: the hash is the route.
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-toc]");
    if (!a) return;
    e.preventDefault();
    const h = document.getElementById(a.dataset.toc);
    if (!h) return;
    const bar = document.querySelector(".topbar");
    window.scrollTo({ top: Math.max(0, h.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 14), behavior: "instant" });
    tocPinned = a.dataset.toc;
    markToc();
    closeDrawer();
  });
  document.addEventListener("click", e => {
    const panel = e.target.closest(".hp-click");
    if (!panel || e.target.closest("a, button, summary, input")) return;
    location.hash = panel.dataset.open;
  });
  document.addEventListener("keydown", e => {
    const panel = e.target.closest && e.target.closest(".hp-click");
    if (panel && e.target === panel && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = panel.dataset.open; }
  });
  // A subject page (Formulas topics, Methods groups, Patterns families) is one long scrolling page,
  // and a sidebar link only scrolls to a heading, so the sidebar must follow the scroll: the group
  // whose heading has passed under the top bar is the one marked. The address follows too, through
  // replaceState, so a refresh or a Back to this page returns to the same group without adding
  // history entries.
  function markNavGroup() {
    const route = getRoute();
    if (route.type === "space") { markSpaceSection(route); return; }
    if (route.type !== "home" || state.landing || state.query.trim() || state.adv) return;
    const sec = SECTIONS.find(x => x.id === state.activeSectionId);
    if (!sec) return;
    const bySub = bySubject(sec);
    if (bySub && state.activeSub == null) return;
    const groups = [...document.querySelectorAll('section.grp[id^="grp-' + sec.id + "-" + (bySub ? state.activeSub : "x") + '-"]')];
    if (!groups.length) return;
    const bar = document.querySelector(".topbar");
    const line = (bar ? bar.offsetHeight : 0) + 24;
    const was = bySub ? state.activeCluster : state.activeTopic;
    let cur = null;
    groups.forEach(g => { if (g.getBoundingClientRect().top <= line) cur = +g.id.split("-").pop(); });
    if (cur === null) cur = +groups[0].id.split("-").pop();   // above the first heading: the first group
    // At the very bottom the last groups can never reach the line. Keep a group the reader chose
    // while its heading is still on screen; otherwise mark the last group.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      const chosen = groups.find(g => +g.id.split("-").pop() === was);
      if (groupPinned && chosen && chosen.getBoundingClientRect().top < window.innerHeight) return;
      cur = +groups[groups.length - 1].id.split("-").pop();
    }
    if (cur === was) return;
    if (bySub) state.activeCluster = cur; else state.activeTopic = cur;
    updateNavActive();
    const want = sectionHash(sec.id, bySub ? { sub: state.activeSub, cluster: cur } : { topic: cur });
    if (location.hash !== want) history.replaceState(history.state, "", want);
  }
  function markSpaceSection(route = getRoute()) {
    const links = route.type === "space" && !route.practiceSet ? SPACE_SECTIONS[route.name] || [] : [];
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    // Near the end of the page a selected heading may be unable to reach the top bar.
    const y = window.scrollY;
    if (spaceSectionPinned && (Math.abs(spaceSectionPinned.y - y) > 1 ||
      !sections.some(section => section.id === spaceSectionPinned.id))) spaceSectionPinned = null;
    let current = spaceSectionPinned?.id;
    if (!current && sections.length) {
      const atEnd = y > 0 && y + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const line = (document.querySelector(".topbar")?.offsetHeight || 0) + 24;
      current = atEnd ? sections.at(-1).id :
        (sections.findLast(section => section.getBoundingClientRect().top <= line) || sections[0]).id;
    }
    $sidebar.querySelectorAll(".nav-space-link").forEach(link => {
      const active = link.dataset.goto === current;
      if (active === link.classList.contains("active")) return;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  // The editor's sticky sidebar shrinks (and scrolls inside) rather than being pushed up past the top bar at the end of the page.
  function fitGeSide() {
    const side = document.querySelector(".ge-side"), main = document.querySelector(".ge-main");
    if (!side || !main || getComputedStyle(side).position !== "sticky") { if (side) side.style.maxHeight = ""; return; }
    const room = Math.min(window.innerHeight - 92, main.getBoundingClientRect().bottom - Math.max(76, side.getBoundingClientRect().top));
    side.style.maxHeight = Math.max(240, Math.floor(room)) + "px";
  }
  let tocTick = 0;
  window.addEventListener("scroll", () => { if (!tocTick) tocTick = requestAnimationFrame(() => { tocTick = 0; markToc(); markNavGroup(); fitGeSide(); }); }, { passive: true });
  window.addEventListener("resize", () => { fitGeSide(); markSpaceSection(); }, { passive: true });

  // Replace the browser's default (light) number-input spinner with themed ▲▼ arrows
  // that sit inside the field, so they match the dark UI instead of standing out.
  // A tool's fields sit in prose ("a = [ ] mod [ ]"): a field with no label of its own is named
  // by the words just before it, so a screen reader says "a" or "mod" rather than "edit text".
  // The tool's title is added when those words are a single symbol, to give it context.
  function nameToolFields(root) {
    root.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=hidden]), select").forEach(el => {
      if (el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby") || el.closest("label") || (el.id && root.querySelector(`label[for="${CSS.escape(el.id)}"]`))) return;
      let words = "", n = el.previousSibling;
      while (n && !words) {
        if (n.nodeType === 3) words = n.textContent;
        else if (n.nodeType === 1 && !n.matches("input, select, button")) words = n.textContent;
        else break;
        words = words.replace(/[=∈\[\](),:+·×]/g, " ").replace(/\s+/g, " ").trim();
        n = n.previousSibling;
      }
      if (!words) return;
      const title = el.closest(".tool")?.querySelector(".tool-title")?.textContent.trim();
      el.setAttribute("aria-label", words.length <= 3 && title ? `${words} (${title})` : words);
    });
  }
  function decorateNumberInputs(root) {
    if (!root) return;
    var inputs = root.querySelectorAll('input[type="number"]:not([data-stepped])');
    for (var i = 0; i < inputs.length; i++) {
      (function (inp) {
        inp.setAttribute("data-stepped", "1");
        var wrap = document.createElement("span");
        wrap.className = "num-stepper";
        inp.parentNode.insertBefore(wrap, inp);
        wrap.appendChild(inp);
        var btns = document.createElement("span");
        btns.className = "num-btns";
        btns.innerHTML = `<button type="button" tabindex="-1" aria-label="increase">${uiIcon('triangle-up')}</button><button type="button" tabindex="-1" aria-label="decrease">${uiIcon('triangle-down')}</button>`;
        wrap.appendChild(btns);
        function step(dir) {
          var st = parseFloat(inp.step) || 1, v = parseFloat(inp.value);
          if (isNaN(v)) v = 0;
          v = Math.round((v + dir * st) * 1e9) / 1e9;
          if (inp.min !== "" && v < parseFloat(inp.min)) v = parseFloat(inp.min);
          if (inp.max !== "" && v > parseFloat(inp.max)) v = parseFloat(inp.max);
          inp.value = v;
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          inp.dispatchEvent(new Event("change", { bubbles: true }));
        }
        btns.children[0].addEventListener("click", function () { step(1); });
        btns.children[1].addEventListener("click", function () { step(-1); });
      })(inputs[i]);
    }
  }

  function wireProofToggles(root) {
    (root || document).querySelectorAll(".proof-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".full-proof");
        const open = box.classList.toggle("proof-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.textContent = open ? "Hide full proof" : "Show full proof";
      });
    });
  }

  function wireProblemToggle(root) {
    (root || document).querySelectorAll(".prob-more").forEach(btn => btn.addEventListener("click", () => {
      const box = btn.closest(".prob-group");
      const open = box.classList.toggle("probs-open");
      probGroupsOpen.set(box.dataset.probGroup, open);
      if (open) fillContestProblemRows(box);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open
        ? "Show fewer"
        : `Show ${box.dataset.hiddenCount} more ${box.dataset.fam}`;
    }));
  }

  // Short text that may hold $...$ math (topic names, section titles) as HTML: the math set by
  // KaTeX, the rest escaped. Use it wherever such text is shown as an element's content.
  function mathHtml(text) {
    return String(text).split(/(\$[^$]+\$)/).map(seg => /^\$[^$]+\$$/.test(seg) && window.katex
      ? katex.renderToString(seg.slice(1, -1), { throwOnError: false }) : escapeAttr(seg)).join("");
  }
  // A keyword chip's text: keywords are plain ASCII, so show a^2 or x^n as a superscript.
  const tagText = k => escapeAttr(k).replace(/\^(\{[^}]*\}|\([^)]*\)|-?[A-Za-z0-9]+)/g, (m, e) => `<sup>${e.replace(/^[{(]|[})]$/g, "")}</sup>`);
  function escapeAttr(s) {
    return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  // Ids of the formulas in the current list-style view (used for the empty check).
  let shownIds = [];

  // A subject's title and blurb. The space's name and question are already at the top of the
  // sidebar beside it, so they are not repeated here. Formulas keep their subject blurb; a Methods or
  // Patterns subject page carries the book's own one-line intro.
  function sectionHeaderHtml(section, only) {
    const b = BOOKS[bookOf(section)];
    return `
      <div class="section-header">
        <h1>${pageTitle(section, only)}</h1>
        <p>${bySubject(section) ? b.intro : section.blurb}</p>
      </div>`;
  }

  // Every subject opens on its groups as tiles: a Formulas subject's topics, a Methods subject's
  // method groups, a Patterns subject's pattern families. A tile opens a short page with just
  // that group's cards, under its own title and one-line blurb, with the neighbouring groups a
  // step away. Every link lands on a page of its own, never partway down a long one.
  const topicEntries = sub => browseOrder(sortEntries(sub.formulas.filter(passesFilter).map(f => BY_ID[f.id])));
  function subjectGroups(section, subIdx) {
    if (!bySubject(section)) return section.subsections.map((sub, i) => ({
      title: sub.title, blurb: sub.blurb || "", total: sub.formulas.length,
      entries: topicEntries(sub), href: sectionHash(section.id, { topic: i })
    }));
    const sub = section.subsections[subIdx];
    if (!sub || !sub.groups) return [];
    return sub.groups.map((g, j) => ({
      title: g.title, blurb: g.blurb || "", total: g.ids.length,
      entries: browseOrder(g.ids.map(id => BY_ID[id]).filter(e => e && passesFilter(e.formula))),
      href: sectionHash(section.id, { sub: subIdx, cluster: j })
    }));
  }
  // A subject is one scrolling page: every group under its own heading and one-line blurb.
  // The sidebar's group links and a group's address land on its heading.
  const groupAnchor = (secId, subIdx, i) => `grp-${secId}-${subIdx == null ? "x" : subIdx}-${i}`;
  function renderSubjectScroll(section, subIdx, groups) {
    shownIds = [];
    const parts = [sectionHeaderHtml(section, bySubject(section) ? subIdx : null)];
    groups.forEach((g, i) => {
      if (!g.entries.length) return;
      g.entries.forEach(e => shownIds.push(e.formula.id));
      parts.push(`
        <section class="subsection grp" id="${groupAnchor(section.id, subIdx, i)}">
          <h3 class="grp-title">${g.title}<span class="grp-n">${g.entries.length}</span></h3>
          ${g.blurb ? `<p class="grp-blurb">${g.blurb}</p>` : ""}
          <div class="cards">${g.entries.map(e => cardHtml(e, false, null)).join("")}</div>
        </section>`);
    });
    if (!shownIds.length) parts.push(`<div class="empty-state"><div class="big">${uiIcon("empty")}</div>No ${pageTitle(section, subIdx)} cards match the current filters.</div>`);
    $content.innerHTML = parts.join("");
    renderMath($content, true);
  }
  // Where a fresh visit to an address should land: a group's heading, else the top. A
  // revisited history entry passes the position it was left at instead.
  function scrollForRoute(route, saved, st) {
    if (saved != null) {
      // Back or Forward: put the saved anchor back where it was, and again once fonts and
      // lazily rendered math have settled, unless the reader has scrolled in between.
      const anchor = st && st.a ? document.getElementById(st.a) : null;
      const place = () => {
        const top = anchor && document.body.contains(anchor) ? anchor.getBoundingClientRect().top + window.scrollY - st.o : saved;
        window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
        return window.scrollY;
      };
      // The reader's own scrolling is detected from input events, not from scrollY: the browser's
      // scroll anchoring also moves scrollY when content above changes, and that must be undone.
      let done = false;
      place();
      const again = () => { if (!done) place(); };
      // Re-place on every frame while the page settles (math, fonts, a problem statement loading),
      // so a layout change is corrected in the frame it happens; stop after a moment, at the
      // reader's first input, or when another page opens (a second Back, or a screen reader's click).
      const stop = () => { if (done) return; done = true; ["wheel", "touchstart", "keydown", "mousedown", "hashchange"].forEach(t => window.removeEventListener(t, stop, true)); };
      ["wheel", "touchstart", "keydown", "mousedown", "hashchange"].forEach(t => window.addEventListener(t, stop, true));
      const t0 = performance.now();
      const tick = () => { again(); if (!done && performance.now() - t0 < 1500) requestAnimationFrame(tick); else stop(); };
      requestAnimationFrame(tick);
      return;
    }
    const sc = route.section;
    const gi = sc ? (sc.cluster != null ? sc.cluster : sc.topic) : null;
    const practiceAnchor = route.practiceAnchor || (route.practiceId ? "pr-concept" : null);
    const el = practiceAnchor ? document.getElementById(practiceAnchor) : gi != null ? document.getElementById(groupAnchor(sc.id, sc.sub, gi)) : null;
    if (!el) { window.scrollTo({ top: 0, behavior: "instant" }); return; }
    // The heading sits just under the top bar. Fonts and figures can still shift the page
    // after this, so it is placed again once they settle, unless the reader has scrolled.
    const place = () => {
      const bar = document.querySelector(".topbar");
      const top = el.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
      return window.scrollY;
    };
    const y = place();
    const again = () => { if (document.body.contains(el) && Math.abs(window.scrollY - y) < 4) place(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    setTimeout(again, 250);
  }

  function renderSection(section) {
    if (state.layout === "wiki") { renderSectionWiki(section); return; }
    const subIdx = bySubject(section) ? (state.activeSub != null ? state.activeSub : 0) : null;
    const groups = subjectGroups(section, subIdx);
    renderSubjectScroll(section, subIdx, groups);
  }

  // The Settings page: its rows, the progress file, and the preview. In js/settings-page.js.
  const {
    renderSettingsPage, studyStore, PV_PROBLEM, PV_SECTION
  } = window.AppSettingsPage(app);

  // ---------- Wiki layout ----------
  // The bucket a formula name sorts into. Names are display strings, so a few carry LaTeX or
  // start with a digit: "$a^3 + b^3 + c^3 - 3abc$" belongs under A once the markup is stripped,
  // while "15-75-90 Triangle Ratio" and "3D Tangency via Cross-Sections" have no letter to
  // offer and collect under "#".
  function alphaKey(name) {
    const bare = String(name).replace(/[$\\{}]/g, "").replace(/^[^A-Za-z0-9]+/, "");
    const c = bare.charAt(0).toUpperCase();
    return /[A-Z]/.test(c) ? c : "#";
  }

  function renderSectionWiki(section) {
    shownIds = [];
    const buckets = new Map();
    const only = bySubject(section) ? state.activeSub : null;
    section.subsections.forEach((sub, i) => {
      if (only != null && i !== only) return;
      sortEntries(sub.formulas.filter(passesFilter).map(f => BY_ID[f.id])).forEach(e => {
        shownIds.push(e.formula.id);
        const k = alphaKey(e.formula.name);
        if (!buckets.has(k)) buckets.set(k, []);
        buckets.get(k).push(e);
      });
    });
    const parts = [sectionHeaderHtml(section, only)];
    if (!shownIds.length) {
      parts.push(`<div class="empty-state"><div class="big">${uiIcon("empty")}</div>No ${pageTitle(section, only)} cards match the current filters.</div>`);
      $content.innerHTML = parts.join("");
      renderMath($content);
      return;
    }
    // "#" first, then A-Z. Within a letter, by name, so the index reads as an index. A row of
    // letters at the top jumps to each heading, as on Special:AllCards.
    const keys = [...buckets.keys()].sort((a, b) =>
      a === "#" ? -1 : b === "#" ? 1 : a.localeCompare(b));
    const anchorOf = k => `alpha-${section.id}-${k === "#" ? "num" : k}`;
    parts.push(`<nav class="letter-jump wiki-jump" aria-label="Jump to a letter">${keys.map(k => `<button type="button" data-jump="${anchorOf(k)}">${k}</button>`).join("")}</nav>`);
    keys.forEach(k => {
      const rows = buckets.get(k)
        .slice()
        .sort((a, b) => a.formula.name.localeCompare(b.formula.name))
        .map(e => `<li><a href="#/f/${e.formula.id}">${e.formula.name}</a></li>`).join("");
      parts.push(`
        <section class="wiki-letter" id="alpha-${section.id}-${k === "#" ? "num" : k}">
          <h3>${k}</h3>
          <ul class="wiki-list">${rows}</ul>
        </section>`);
    });
    $content.innerHTML = parts.join("");
    renderMath($content);
  }

  // ---------- Home page and space pages ----------
  // Shared pieces. The daily picks change once a day and are the same for every reader: the
  // day number is hashed so neighbouring days land far apart in the lists.
  const dayNumber = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
  const dayPick = (arr, salt) => arr.length ? arr[Math.abs(Math.imul(dayNumber() + salt, 2654435761)) % arr.length] : null;
  // Only the AMC and AIME problems, whose statements are stored, so the panel can show the text itself.
  function dailyProblem() { return dayPick(PROBLEM_DB.filter(p => p.hasStrategy && p.cards.length >= 1 && MAA_RE.test(p.ref)), 7); }
  function dailyCard() {
    const pool = ALL.filter(e => (tierKey(e.formula) === "amc" || tierKey(e.formula) === "aime-early") && (window.MATH_EXAMPLES || {})[e.formula.id])
      .sort((a, b) => a.formula.id.localeCompare(b.formula.id));
    return dayPick(pool, 3);
  }
  // Problem of the day: try it first; the ideas it uses stay folded until asked for.
  function dailyProblemHtml() {
    const p = dailyProblem();
    if (!p) return "";
    // The panel opens the problem's page. Its old topic chips went with the topic tree (owner, 2026-11-21).
    // The statement is filled in once its year's file loads.
    return `<div class="hp-panel hp-daily hp-click" data-open="#/problem/${p.slug}" role="link" tabindex="0" aria-label="Open ${escapeAttr(refShort(p.ref))}">
        <h2 class="hp-label">Problem of the day</h2>
        <div class="daily-title">${refShort(p.ref)}</div>
        <section class="prob-st daily-st" data-slug="${p.slug}" hidden>
          <div class="prob-statement"></div>

        </section>
        <p class="daily-note">Try it first, then open it for the ideas it uses and the strategy.</p>
        ${practiceEligible(p) ? `<a class="hp-btn daily-answer" href="#/practice/retry/${p.slug}">Answer this problem</a>` : ""}
      </div>`;
  }
  function recentRowsHtml(limit, kinds) {
    const labels = readRecentLabels();
    let labelsChanged = false;
    const rows = readRecent().map(k => {
      const id = k.slice(2);
      if (k[0] === "f" && BY_ID[id]) {
        if (kinds && kinds.indexOf(BY_ID[id].kind) === -1) return "";
        const e = BY_ID[id];
        return `<a class="rc-row" href="#/f/${id}">${kindBadgeHtml(e.formula)}<span class="rc-name">${e.formula.name}</span><span class="rc-meta">${bySubject(e.section) ? pageTitle(e.section, e.section.subsections.indexOf(e.subsection)) : e.section.title}</span></a>`;
      }
      if (k[0] === "l" || k[0] === "b") {
        if (kinds && kinds.indexOf("lesson") === -1) return "";
        if (k[0] === "b") {
          const b = TEXTBOOKS.find(x => x.id === id);
          return b ? `<a class="rc-row" href="${Textbooks.contentsHash(b)}"><span class="badge badge-lesson">BOOK</span><span class="rc-name">${escapeAttr(b.title)}</span><span class="rc-meta">Learn</span></a>` : "";
        }
        // A visit to one of the earlier textbooks' lessons names no page here and is left out.
        const at = textbookPage(id);
        return at ? `<a class="rc-row" href="${at.href}"><span class="badge badge-lesson">SECTION</span><span class="rc-name">${at.code} ${mathHtml(at.title)}</span><span class="rc-meta">${escapeAttr(at.b.title)}</span></a>` : "";
      }
      if (k[0] === "p" && (PROBLEM_BY_SLUG[id] || (!problemsReady && labels[id]))) {
        if (kinds && kinds.indexOf("problem") === -1) return "";
        const p = PROBLEM_BY_SLUG[id];
        const label = p ? { n: refShort(p.ref), m: p.cards[0] && BY_ID[p.cards[0]] ? BY_ID[p.cards[0]].formula.name : "" } : labels[id];
        if (p && (!labels[id] || labels[id].n !== label.n || labels[id].m !== label.m)) { labels[id] = label; labelsChanged = true; }
        return `<a class="rc-row" href="#/problem/${id}"><span class="badge badge-problem">PROBLEM</span><span class="rc-name">${label.n}</span><span class="rc-meta">${label.m}</span></a>`;
      }
      return "";
    }).filter(Boolean).slice(0, limit);
    if (labelsChanged) writeRecentLabels(labels);
    return rows.join("");
  }
  // The problem database loads after the first screen, so a reload drew Recently opened without
  // its problems (older cards filled their places until the data arrived; owner, 2026-11-21). Each
  // problem row's name and card are kept here once shown, so the first drawing is already right.
  const RECENT_LABELS_KEY = "mq-recent-labels";
  function readRecentLabels() {
    try { const v = JSON.parse(localStorage.getItem(RECENT_LABELS_KEY) || "{}"); return v && typeof v === "object" ? v : {}; }
    catch (e) { return {}; }
  }
  function writeRecentLabels(labels) {
    try {
      const keep = new Set(readRecent().filter(k => k[0] === "p").map(k => k.slice(2)));
      const out = {};
      Object.keys(labels).forEach(id => { if (keep.has(id)) out[id] = labels[id]; });
      localStorage.setItem(RECENT_LABELS_KEY, JSON.stringify(out));
    } catch (e) { /* a convenience only */ }
  }

  // ---------- Front-page panels ----------
  // Did you know: a striking fact from the curiosity lists, the first Useful observation of one
  // of their cards (or its opening sentence), as text only.
  // Pool keys: a card id for a card's own observation, "w:<n>" for the n-th written fact in
  // js/data/did-you-know.js (whose card must exist).
  function didYouKnowPool() {
    const ids = [];
    (window.MATH_BUILTIN_LISTS || []).filter(l => l.kind === "curiosity").forEach(l => l.sections.forEach(sec => sec.ids.forEach(id => { if (BY_ID[id] && ids.indexOf(id) < 0) ids.push(id); })));
    (window.MATH_DYK || []).forEach((d, i) => { if (BY_ID[d.card]) ids.push("w:" + i); });
    return ids;
  }
  function didYouKnowFact(id) {
    if (id.startsWith("w:")) return window.MATH_DYK[+id.slice(2)].fact;
    const body = (window.MATH_DETAILS || {})[id] || "";
    const m = body.match(/## Useful observations\n+- ([^\n]+)/);
    const raw = m ? m[1].replace(/ — .*$/, "") : leadSentences(BY_ID[id].formula.description, 240);
    return raw;
  }
  // One fact a day, the same all day (owner, 2026-10-31: fixed, with no "Another").
  function didYouKnowPick() { return dayPick(didYouKnowPool(), 11); }
  function didYouKnowHtml() {
    const key = didYouKnowPick();
    if (!key) return "";
    const id = key.startsWith("w:") ? window.MATH_DYK[+key.slice(2)].card : key;
    const f = BY_ID[id].formula;
    return `<section class="hp-panel dyk">
        <h2 class="hp-label">Did you know?</h2>
        <p class="dyk-fact">${linkifyCards(didYouKnowFact(key))}</p>
        <div class="dyk-foot"><a href="#/f/${id}">From ${f.name} ${uiIcon("arrow-right")}</a></div>
      </section>`;
  }
  // Newest cards: the latest batch recorded for Special:NewCards.
  function newestCardsHtml() {
    // The six most recent cards, newest batch first, across batches.
    const ids = [];
    (window.NEW_CARD_BATCHES || []).slice().reverse().forEach(b => b.ids.slice().reverse().forEach(id => { if (BY_ID[id] && ids.length < 6) ids.push(id); }));
    if (!ids.length) return "";
    const rows = ids.map(id => {
      const e = BY_ID[id];
      return `<a class="rc-row" href="#/f/${id}">${kindBadgeHtml(e.formula)}<span class="rc-name">${e.formula.name}</span><span class="rc-meta">${bySubject(e.section) ? pageTitle(e.section, e.section.subsections.indexOf(e.subsection)) : e.section.title}</span></a>`;
    }).join("");
    return `<section class="hp-panel hm-newest">
        <h2 class="hp-label">Newest cards</h2>
        <div class="rc-list">${rows}</div>
        <a class="hp-link" href="${specialHref("NewCards", "All")}">Every new card, newest first ${uiIcon("arrow-right")}</a>
      </section>`;
  }
  // Practice at a glance: the main contests, how many problems each has and how many are
  // has, with a way into the latest year.
  function practiceGlanceHtml() {
    const main = FAMILIES.filter(f => /^(AMC 8|AJHSME|AMC 10|AMC 12|AIME)$/.test(f));
    const rows = main.map(f => {
      const years = Object.keys(DB_TREE[f]).sort();
      const all = years.reduce((n, y) => n + DB_TREE[f][y].length, 0);
      const latest = years[years.length - 1];
      return `<a class="pg-row" href="#/problems/${famSlug(f)}/${latest}"><span class="pg-fam">${f}</span><span class="pg-n">${all.toLocaleString("en-US")} problems, ${years[0]}&ndash;${latest}</span></a>`;
    }).join("");
    return `<section class="hp-panel hm-glance">
        <div class="hm-h-row"><h2 class="hp-label">Practice at a glance</h2><a class="hm-more hm-more-practice" href="#/practice/contests">See all ${uiIcon("arrow-right")}</a></div>
        <div class="pg-list">${rows}</div>
      </section>`;
  }

  // Fetch the catalog when the daily problem comes into view, leaving the header and search usable.
  let landingObserver;
  function wireLandingProblems() {
    const panel = $content.querySelector("[data-home-daily]");
    const button = panel.querySelector("button");
    const fill = async () => {
      if (!panel.isConnected || button.getAttribute("aria-disabled") === "true") return;
      landingObserver?.disconnect();
      const restoreFocus = document.activeElement === button;
      button.setAttribute("aria-disabled", "true");
      button.textContent = "Loading the problem of the day…";
      try {
        await loadProblems();
      } catch (error) {
        button.removeAttribute("aria-disabled");
        button.textContent = "Retry loading the problem of the day";
        return;
      }
      if (!panel.isConnected) return;
      const focusDaily = restoreFocus && document.activeElement === button;
      panel.outerHTML = dailyProblemHtml();
      if (focusDaily) $content.querySelector(".hp-daily")?.focus({ preventScroll: true });
      $content.querySelector("[data-home-practice]").outerHTML = practiceGlanceHtml();
      $content.querySelector('[data-tint="practice"] .hm-space-n').textContent = PROBLEM_DB.length.toLocaleString("en-US") + " problems";
      const recent = recentRowsHtml(6, ["formula", "method", "pattern", "problem"]);
      if (recent) {
        const slot = $content.querySelector("[data-home-recent]");
        slot.children[1].outerHTML = '<div class="rc-list">' + recent + '</div>';
        renderMath(slot);
      }
      const daily = dailyProblem();
      if (daily) showStatement(daily, ".daily-st");
    };
    button.addEventListener("click", fill);
    if (readRecent().some(key => key.startsWith("p:"))) fill();
    else if ("IntersectionObserver" in window) {
      landingObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) fill();
      });
      landingObserver.observe(panel);
    }
  }

  function landingCardHtml(card) {
    return card ? `<div class="hm-sec hm-cotd hp-click" data-open="#/f/${card.formula.id}" role="link" tabindex="0" aria-label="Open ${escapeAttr(card.formula.name.replace(/\$/g, ""))}">
      <h2 class="hm-h">Card of the day</h2>
      <div class="rc-row">${kindBadgeHtml(card.formula)}<span class="rc-name">${card.formula.name}</span></div>
      <p class="home-cotd">${firstSentences(card.formula.description, 1)}</p>
    </div>` : "";
  }
  function landingLibraryHtml() {
    const starIds = liveIds(getList("starred"));
    return `<section class="hm-sec hm-library">
      <h2 class="hm-h">Your library</h2>
      ${starIds.length
        ? `<div class="rc-list">${starIds.slice(0, 4).map(id => `<a class="rc-row" href="#/f/${id}"><span class="rc-star">${uiIcon("star")}</span><span class="rc-name">${BY_ID[id].formula.name}</span></a>`).join("")}</div>
          <a class="hp-link" href="#/list/starred">All ${starIds.length} starred ${uiIcon("arrow-right")}</a>`
        : `<p class="hp-empty">Use the star button ${uiIcon("star-outline")} on a card to keep it here.</p>`}
      <div class="hp-mine-foot">
        <a href="#/learn" data-list-new>Make a list</a>
        <a href="#/learn/lists" data-goto="pr-study">Open a list</a>
      </div>
    </section>`;
  }
  function landingRecentHtml() {
    const rows = recentRowsHtml(6, ["formula", "method", "pattern", "problem"]);
    return `<section class="hm-sec hm-continue" data-home-recent>
      <h2 class="hm-h">Recently opened</h2>
      ${rows ? `<div class="rc-list">${rows}</div>` : `<p class="hp-empty">Cards and problems you open will appear here.</p>`}
    </section>`;
  }
  function landingDailyHtml() {
    return problemsReady ? dailyProblemHtml() :
      '<div class="hm-sec" data-home-daily><button type="button" class="hp-btn">Show the problem of the day</button></div>';
  }
  function landingContinueHtml() {
    let set;
    try {
      set = practiceSessions.read(localStorage).filter(set => set.status !== "finished").sort((a, b) => b.updated - a.updated)[0];
    } catch {}
    const reading = Textbooks.continueIn();
    return `<section class="hm-sec hm-resume">
      <h2 class="hm-h">Continue studying</h2>
      <div class="rc-list">
        <a class="rc-row" data-tint="practice" href="${set ? "#/practice/set/" + encodeURIComponent(set.id) : "#/practice"}">
          ${uiIcon("arrow-right")}
          <span class="rc-name">${set ? "Resume practice set" : "Start a practice set"}${set ? `<small>${escapeAttr(practiceSetLabel(set))}</small>` : ""}</span>
        </a>
        <a class="rc-row" data-tint="learn" href="${reading ? reading.href : "#/learn"}">
          ${uiIcon("arrow-right")}
          <span class="rc-name">${reading ? "Continue reading" : "Find a textbook"}${reading ? `<small>${mathHtml(Textbooks.pageLabel(reading))} · ${escapeAttr(reading.b.title)}</small>` : ""}</span>
        </a>
      </div>
    </section>`;
  }
  // A timed Arena set keeps its clock while the student is elsewhere, so Home offers it first.
  function showRunningSet(board, session) {
    if (!session || session.closed || session.placement) return;
    const subject = TOPIC_NODES.get(session.focus);
    board.querySelector(".hm-resume .rc-list").insertAdjacentHTML("afterbegin", `<a class="rc-row" data-tint="arena" href="#/arena/session">
      ${uiIcon("arrow-right")}
      <span class="rc-name"><span data-home-set>Resume rated set</span><small>${subject ? topicLabel(subject) : "Mixed subjects"}<span data-home-clock></span></small></span></a>`);
    if (!session.round) return;
    const clock = board.querySelector("[data-home-clock]");
    // A set whose problems are all finished is submitted a few seconds later, wherever the student is.
    const finished = window.Arena.roundComplete(session);
    const tick = () => {
      const seconds = finished ? 0 : Math.ceil(window.Arena.remainingMs(session) / 1000);
      if (seconds <= 0) board.querySelector("[data-home-set]").textContent = "View rated set results";
      clock.textContent = seconds > 0 ? ` · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} left` : finished ? " · Finished" : " · Time is up";
      return seconds > 0;
    };
    if (!tick()) return;
    const timer = setInterval(() => { if (!clock.isConnected || !tick()) clearInterval(timer); }, 1000);
  }
  async function wireLandingProgress(board) {
    const progress = board.querySelector("[data-home-progress]");
    const arenaLink = board.querySelector("[data-home-arena-link]");
    const recommendations = board.querySelector("[data-home-recommendations]");
    const arena = window.Arena;
    let arenaState;
    try {
      arenaState = await arena.read();
    } catch {
      if (!board.isConnected) return;
      progress.innerHTML = '<p class="hp-empty">Arena progress is unavailable. Reload the page to try again.</p>';
      arenaLink.hidden = false;
      recommendations.innerHTML = '<p class="hp-empty">Study recommendations are unavailable.</p>';
      return;
    }
    if (!board.isConnected) return;
    showRunningSet(board, arenaState.session);
    const activePlacement = arenaState.session?.placement && !arenaState.session.closed;
    const stats = arena.ratings(arenaState.events, activePlacement ? arenaState.session.id : null);
    if (!stats.baseline) {
      const answered = activePlacement ? arena.placementStats(arenaState).overall.count : stats.overall.count;
      const total = activePlacement ? stats.overall.count + arena.placementLength(arenaState) : arena.PLACEMENT_SIZE;
      const started = answered > 0 || activePlacement;
      progress.innerHTML = `<h3 class="hm-placement-title">${started ? "Finish your placement" : "Find your starting rating"}</h3>
        <p class="arena-note">${started ? `${answered} of ${total} placement problems answered.` : `Try ${total} untimed contest problems to get your Arena rating.`}</p>
        <a class="hp-btn arena-primary" href="${activePlacement ? "#/arena/session" : "#/arena"}">${started ? "Continue placement" : "Get rated"} ${uiIcon("arrow-right")}</a>`;
      recommendations.innerHTML = '<p class="hp-empty">After placement, Arena results help you find topics and cards to review.</p>';
      return;
    }
    const provisional = [...stats.subjects.values()].some(subject => subject.wins < arena.SUBJECT_PROVISIONAL);
    arenaLink.hidden = false;
    progress.innerHTML = `<div class="arena-big">${stats.overall.rating.toLocaleString("en-US")} <small>Elo</small></div><p class="arena-note">Overall rating${provisional ? " · Early estimate" : ""}</p>
      <div data-home-rating-trend></div>`;
    const trend = progress.querySelector("[data-home-rating-trend]");
    loadAssets("arena").then(() => {
      trend.innerHTML = window.ArenaView.ratingPreview(stats) || '<p class="hp-empty">Your rating trend starts after your first rated set.</p>';
    }).catch(() => { trend.innerHTML = '<p class="hp-empty">Rating trend couldn’t load.</p>'; });
    try {
      // Practice results are graded, and marked mistakes read, with these files.
      await Promise.all([loadProblems(), loadAssets("practice").catch(() => {})]);
      const history = await activity.history({arenaState, kind:"problem", practiceMistakes: state.mockStudy === "on" || state.setStudy === "on"});
      if (!board.isConnected) return;
      const rated = history.filter(studyEventIncluded);
      const rows = arena.studyRecommendations(rated, slug => PROBLEM_BY_SLUG[slug], Date.now(), row => studyItem(row)).slice(0, 2);
      const ratingIn = id => stats.subjects.get(topicPath(id)[0]?.id)?.rating ?? stats.overall.rating;
      recommendations.innerHTML = rows.length ? `<div class="hm-recommendations">${rows.map(row => {
          const example = row.examples[0];
          const review = studyReviewHash(example);
          const practice = row.kind === "topic" ? topicPracticeLink(row.id, undefined, ratingIn(row.id)) :
            row.kind === "card" ? cardPracticeLink(row.id, "Practice this card", undefined, ratingIn(window.MATH_TOPIC_HOMES[row.id])) : "";
          return `<article class="arena-study-row"><strong>${studyItem(row).link}</strong>
            <div class="hp-mine-foot"><a href="${review}">Review problem</a>${practice || ""}</div></article>`;
        }).join("")}</div>` : '<p class="hp-empty">Recommendations appear as your Arena results show what to review.</p>';
      renderMath(recommendations);
    } catch {
      if (board.isConnected) recommendations.innerHTML = '<p class="hp-empty">Study recommendations couldn’t load. <a href="#/arena">View Arena</a></p>';
    }
  }
  // Study shortcuts and daily content sit beside Arena progress and the bookshelf.
  function renderLanding() {
    shownIds = [];
    const count = kind => ALL.filter(e => e.kind === kind).length;
    const nProblems = problemsReady ? PROBLEM_DB.length.toLocaleString("en-US") + " problems" : "Contest problems";
    const spaceTile = (sp, detail) => `
          <a class="hm-space" data-tint="${sp}" href="#/${sp}">
            <span class="hm-space-name">${SPACES[sp].label}</span>
            <span class="hm-space-ask">${SPACES[sp].ask}</span>
            <span class="hm-space-n">${detail}</span>
          </a>`;
    // The homepage strip matches the top bar's space order, followed by a main column and a rail.
    const bookRows = TEXTBOOKS.slice(0, 4).map(b => `<a class="hm-book" href="${Textbooks.contentsHash(b)}">${Textbooks.coverHtml(b, "s")}<span class="hm-book-t">${escapeAttr(b.title)}</span><span class="hm-book-n">${textbookSections(b)} sections</span></a>`).join("");
    $content.innerHTML = `
      <div class="home">
        <div class="hm-intro">
          <h1 class="hm-name">Competition Math Reference</h1>
          <p class="hm-sub">Formulas, methods, patterns, textbooks, and real contest problems for AMC 8, AMC 10/12, AIME, and olympiad, all linked to each other.</p>
        </div>
        <nav class="hm-spaces" aria-label="Spaces">
          ${spaceTile("arena", "Placement and rated sets")}
          <div class="hm-refcell">
            <span class="hm-ref-bar" aria-hidden="true">${["formulas", "methods", "patterns"].map(sp => `<i data-tint="${sp}"></i>`).join("")}</span>
            <span class="hm-ref-name">Reference</span>
            <span class="hm-space-ask">Every formula, method and pattern</span>
            <span class="hm-ref-links">${[["formulas", count("formula")], ["methods", count("method")], ["patterns", count("pattern")]].map(([sp, n]) =>
              `<a class="hm-ref-link" data-tint="${sp}" href="#/${sp}" title="${escapeAttr(SPACES[sp].ask)}"><b>${SPACES[sp].label}</b>${n}</a>`).join("")}</span>
          </div>
          ${spaceTile("learn", `${TEXTBOOKS.length} textbooks`)}
          ${spaceTile("practice", nProblems)}
        </nav>
        <div class="hm-cols">
          <div class="hm-main">
            ${landingContinueHtml()}
            <section class="hm-sec hm-study">
              <h2 class="hm-h">Recommended for you</h2>
              <div data-home-recommendations><p class="hp-empty">Loading study recommendations…</p></div>
            </section>
            ${landingDailyHtml()}
            ${landingRecentHtml()}
            ${newestCardsHtml()}
            ${problemsReady ? practiceGlanceHtml() : '<div class="hm-sec" data-home-practice><a class="hp-link" href="#/practice">Browse past contests</a></div>'}
          </div>
          <aside class="hm-rail">
            <section class="hm-sec hm-progress arena">
              <div class="hm-h-row">
                <h2 class="hm-h">Your progress</h2>
                <a class="hm-more hm-more-arena" href="#/arena" data-home-arena-link hidden>View Arena ${uiIcon("arrow-right")}</a>
              </div>
              <div data-home-progress><p class="hp-empty">Loading Arena progress…</p></div>
            </section>
            <section class="hm-sec hm-textbooks">
              <div class="hm-h-row"><h2 class="hm-h">Textbooks</h2><a class="hm-more" href="#/learn">All ${TEXTBOOKS.length} ${uiIcon("arrow-right")}</a></div>
              <div class="hm-books">${bookRows}</div>
            </section>
            ${landingCardHtml(dailyCard())}
            ${didYouKnowHtml()}
            ${landingLibraryHtml()}
          </aside>
        </div>
      </div>`;
    renderMath($content);
    const daily = dailyProblem();
    if (daily) showStatement(daily, ".daily-st");
    if (!problemsReady) wireLandingProblems();
    wireLandingProgress($content.querySelector(".home"));
  }

  // ---------- Space main pages: #/formulas, #/methods, #/patterns, #/practice ----------
  // Each says in two sentences how its kind fits the app, then gives a way into everything in
  // it: every subject and group (and, for Methods and Patterns, every card by name).
  // Formulas list their topics rather than four hundred card names.
  const SPACE_INTROS = {
    arena: `Solve rated sets of contest problems to get an Elo rating in each subject: the higher the number, the stronger the student. Your results show what to study in <a href="#/learn">Learn</a> or <a href="#/practice">Practice</a>.`,
    formulas: `Formulas are the facts: theorems, identities, and standard results, each with why it holds and worked examples. <a href="#/methods">Methods</a> rely on them, and every card lists the <a href="#/practice">contest problems</a> where it appears.`,
    methods: `Methods are the moves you make once you are inside a problem. Each one names the <a href="#/formulas">formulas</a> it relies on, and <a href="#/patterns">patterns</a> tell you when it is worth trying.`,
    patterns: `Patterns are the problem shapes worth recognizing before you start. Each one points to the <a href="#/methods">methods</a> worth trying, and those lead to the <a href="#/formulas">formulas</a> they use.`,
    learn: `Textbooks teach each subject in order: a section explains an idea, works through examples, and gives problems to try, most of them from contests. Each links the formulas, methods, and patterns it uses. Lists gather cards by contest level or by theme, and your own lists keep the cards you choose. Quizzes and flashcards are for learning facts and formulas by heart.`,
    practice: `Real contest problems, organized by topic and difficulty, with the reference cards they use and links to their sources and solutions.`
  };
  const KINDS_OF_SPACE = { formulas: ["formula"], methods: ["method"], patterns: ["pattern"], learn: ["lesson"], practice: ["problem"] };
  function spaceHeadHtml(name) {
    const recent = recentRowsHtml(6, KINDS_OF_SPACE[name]);
    return `<header class="space-home-head">
        <h1>${SPACES[name].label}</h1>
        <p class="sh-ask">${SPACES[name].ask}</p>
        <p class="sh-intro">${SPACE_INTROS[name]}</p>
      </header>
      ${recent ? `<div class="sh-recent"><span class="hp-label">Recently opened</span><div class="rc-chips">${recent}</div></div>` : ""}`;
  }
  $content.addEventListener("focusin", e => {
    const link = e.target.closest(".rc-chips .rc-row");
    if (!link) return;
    const row = link.parentElement;
    const { left, right } = link.getBoundingClientRect();
    const bounds = row.getBoundingClientRect();
    if (left < bounds.left) row.scrollLeft -= Math.ceil(bounds.left - left);
    else if (right > bounds.right) row.scrollLeft += Math.ceil(right - bounds.right);
  });
  // Shared equal-width Elo intervals, recalibrated after the contest/topic filter.
  const DIFFS = problemDifficulty.levels.map(level => level.id);
  const practiceSessions = window.PracticeSessions;

  let mockClockInterval = 0, mockPaperCatalog = null, pastPaperCatalog = null;
  let topicPracticeSet = null, practiceSaveTimer = 0, practiceSaveFailed = false;
  let practiceConceptMode = "topic";
  // Practice: its sets and mocks, the answer box, results, and the study suggestions made from them. In js/practice-page.js.
  const {
    cancelPracticeFinishConfirm, isMock, practiceSetLabel, hasMockAnswer, isVoidedProblem, externalPracticePrompt,
    practiceEligible, practiceFamsHtml, pastPapers, exactAnswerHtml, practiceMathKeysHtml, wirePracticeMathKeys, watchAnswerForm,
    mockPracticePanelHtml, wireMockPractice, savePractice, pausePractice, onPracticeSet, pullPractice,
    pastPracticeHtml, wirePracticeHistory, studyEventIncluded, studyReviewHash, mistakeReviewHtml,
    studyTypeFilterHtml, nextStepsHtml, wireMistakeReview, oldNamesNote, practiceExplanationHtml, practiceExactLabel,
    practiceAnswerChoices, answerBreakdown, studyItem, studyTasksHtml, notifyStudyUpdate, wireResultStudy, practiceInsightsHtml,
    practiceResultRow, practiceResultsHtml, renderTopicPracticeSet, markPaperProblems,
    answeredPracticeSlugs, wireTopicPractice, cardPracticePanelHtml, wireConceptPractice, wireCardPractice
  } = window.AppPracticePage(app);

  // Lists, settings and the practice set in progress saved in another tab show here as well.
  window.addEventListener("storage", event => {
    if (event.newValue == null) return;
    if (event.key === practiceSessions.KEY) pullPractice();
    if (event.key === "mq-settings") {
      pullSettings(); applyLayout(); updateGearActive(); refreshSettingsControls();
      if (location.hash.startsWith("#/settings")) renderSettingsPage();
    }
    if (event.key === "theme") {
      themeChoice = THEMES.includes(event.newValue) ? event.newValue : "light";
      setTheme(themeChoice);
      if (location.hash.startsWith("#/settings")) renderSettingsPage();
    }
    if (event.key === "mq-lists" && pullLists()) {
      new Set([...document.querySelectorAll(".star-btn[data-star]")].map(b => b.dataset.star)).forEach(syncStarButtons);
      // The list editor's Undo steps were taken before the other tab's change, so they go.
      if (groupEdit && getList(groupEdit.listId)) { groupEdit.undo = []; groupEdit.redo = []; geRefresh(); }
      else if (["list", "lists", "learn"].includes(getRoute().type) && !document.activeElement?.closest("input, textarea, [contenteditable='true']")) render();
    }
  });
  // Cross-tab updates to a draft alone leave the active text input mounted.
  window.addEventListener("storage", event => {
    if (event.key === practiceSessions.KEY || event.key === activity.KEY || event.key === window.Arena.KEY) notifyStudyUpdate();
    if (event.key !== window.Arena.KEY || !/^#\/arena(?:\/session(?:\/\d+)?)?$/.test(location.hash)) return;
    try {
      const before = JSON.parse(event.oldValue), after = JSON.parse(event.newValue);
      if (before?.session?.slot && after?.session?.slot && before.session.id === after.session.id &&
          before.session.slot.slug === after.session.slot.slug && before.events.length === after.events.length &&
          document.activeElement?.id === "practice-answer") return;
    } catch {}
    render();
  });
  if (studyStore.enabled) studyStore.subscribe(kind => {
    if (kind === "draft") return window.ArenaView?.draftsChanged();   // Arena's code loads with its first page
    notifyStudyUpdate();
    if (kind === "arena" && /^#\/arena(?:\/session(?:\/\d+)?)?$/.test(location.hash)) render();
  });
  let arenaPools;
  const arenaCanGrade = p => hasMockAnswer(p) && !practiceSessions.needsSelfCheck({},p.slug);
  const arenaHasText = p => !!window.MATH_MOCK_EXTRAS?.[p.slug] || hasProblemStatement(p) && !externalPracticePrompt(p);
  function renderArena(route) {
    shownIds = [];
    if (!arenaPools) {
      const available = PROBLEM_DB.filter(p => Number.isFinite(p.elo) && p.tree.some(id => TOPIC_NODES.has(id)) && !isVoidedProblem(p) && arenaCanGrade(p));
      arenaPools = {
        automatic: available.filter(arenaHasText),
        all: available.filter(p => arenaHasText(p) || p.url)
      };
    }
    window.ArenaView.render({ ...arenaContext(), container: $content, pool: arenaPools[state.arenaProblems],
      allowExternal: state.arenaProblems === "all" }, route);
  }
  // What Arena's pages, and their preview in Settings, take from the app.
  function arenaContext() {
    return {
      lookup: slug => PROBLEM_BY_SLUG[slug],
      roots: TOPIC_ROOTS, nodes: TOPIC_NODES, topicPath, topicLabel, refShort, escape: escapeAttr, icon: uiIcon,
      priorSeen: () => [...textbookProblems(), ...readRecent().filter(key => key.startsWith("p:")).map(key => key.slice(2)),
        ...answeredPracticeSlugs()],
      history: arenaState => activity.history({arenaState, kind:"problem", practiceMistakes: state.mockStudy === "on" || state.setStudy === "on"}), practiceLink: topicPracticeLink,
      includeStudyEvent: event => event.source === "practice" && studyEventIncluded(event), reviewHash: studyReviewHash,
      // Arena draws after its saved history loads, so the heading focused on arrival may be gone;
      // focus moves to the new page's heading only when it was lost (audit item 179).
      didRender: () => { markSpaceSection(); updatePageTitle(getRoute());
        if (!document.activeElement || document.activeElement === document.body) window.AppAccessibility.focusMain(); },
      // The section at the student's level, or at the missed problem's before placement.
      studyLink: (id, missedSlug, rating) => {
        const p = PROBLEM_BY_SLUG[missedSlug], volume = Textbooks.volumeFor(rating) || p && problemVolume(p);
        const byTopic = lessonForTopic(id, volume);
        if (byTopic) return studyLessonLink(byTopic);
        const matching = p?.cards.find(fid => {
          const home = window.MATH_TOPIC_HOMES[fid];
          return home && (topicPath(id).some(n => n.id === home) || topicPath(home).some(n => n.id === id));
        });
        if (!matching || !BY_ID[matching]) return "";
        const section = lessonForCard(matching, volume);
        return section ? studyLessonLink(section) : cardTextLink(matching);
      },
      startingBooks: rating => TEXTBOOKS.filter(b => Textbooks.volumeOf(b) === Textbooks.volumeFor(rating))
        .map(b => `<a href="${Textbooks.contentsHash(b)}">${escapeAttr(b.title)}</a>`),
      subjectsOf: p => [...new Set(p.tree.map(id => topicPath(id)[0]?.id).filter(Boolean))],
      async loadPrompt(p, allowExternal = false) {
        const paper = allowExternal && p.url ? "external" : "missing";
        if (!arenaHasText(p)) return paper;
        if (window.MATH_MOCK_EXTRAS?.[p.slug] || window.MATH_STATEMENTS?.[p.slug]) return "ready";
        if (!await loadStatements(statementFile(p))) return paper === "external" ? paper : "offline";
        return window.MATH_STATEMENTS?.[p.slug] ? "ready" : paper;
      },
      paperPrompt: p => `<div class="practice-paper"><p>Read ${p.num ? "Problem " + p.num : "the problem"} in the original source.</p>
        <a class="hp-btn aops-btn" href="${escapeAttr(p.url)}" target="_blank" rel="noopener noreferrer">${problemSourceLabel(p)} ${uiIcon("arrow-up-right")}</a></div>`,
      reviewResults: practiceResultsHtml, reviewRow: practiceResultRow,
      answerBreakdown,
      reviewInsights: (outcomes, counts, href, breakdown) => practiceInsightsHtml({marks:{}},outcomes,counts,href,breakdown),
      wireResultStudy: (id, outcomes, href, initial) => wireResultStudy($content, "arena", id, outcomes, href,
        () => activity.history({kind:"problem"}), initial),
      notifyStudyUpdate, oldNames: oldNamesNote,
      reviewExplanation: practiceExplanationHtml,
      mistakeReviewHtml: (outcome, retry) => mistakeReviewHtml(activity.canMarkMistake(outcome, retry), {solvedOnRetry:outcome === "correct" && retry}),
      nextStepsHtml, wireMistakeReview, studyTypeFilterHtml, studyItem, studyTasksHtml,
      reviewReady: slug => Promise.all(activity.guidanceRequirements([slug])),
      studyCardPractice: (id, elo) => cardPracticeLink(id, "Practice this card", undefined, elo),
      loadExplanation: p => Promise.all(solutionRequirements([p.year])),
      showPrompt: (p, hideCredit) => showStatement(p, ".arena-st", true, hideCredit),
      choices: practiceAnswerChoices, exactLabel: practiceExactLabel, keypad: practiceMathKeysHtml, wireKeys: wirePracticeMathKeys, watchAnswerForm,
      answerHtml: exactAnswerHtml, renderMath, confirm: appConfirm, openDialog: appDialog, refresh: render, toast
    };
  }
  // Arena's pages watch the clock of a rated set once one of them has opened. After a reload somewhere else,
  // a set still running is watched from here, so that it is graded, and the student told, on any page.
  async function watchRunningSet() {
    try {
      const { session } = await window.Arena.read();
      if (!session?.round || session.closed || session.placement) return;
      await Promise.all([loadProblems(), loadAssets("practice"), loadAssets("arena")]);
      window.ArenaView.watchDeadline(arenaContext(), session);
    } catch (err) {}   // not loaded or not readable: the next visit to Arena grades the set
  }
  function renderSpaceHome(name, route) {
    if (route.practiceMode) practiceConceptMode = route.practiceMode;
    shownIds = [];
    let body = spaceHeadHtml(name);
    {
      const fams = FAMILIES.slice();
      const routes = BUILTIN_LISTS.filter(l => l.kind === "route");
      const tiers = ["AMC", "AIME", "Olympiad"];
      const subjects = ["Geometry", "Algebra", "Number Theory", "Counting & Probability"];
      const route = (t, sbj) => routes.find(l => l.tier === t && l.subject === sbj);
      const starred = getList("starred");
      const mine = lists.items.filter(l => l.id !== "starred");
      const yearsOf = f => Object.keys(DB_TREE[f]).map(Number).sort((x, y) => y - x);
      const listLink = l => `<a class="pl-item" href="#/list/${l.id}"><span>${escapeAttr(l.name)}</span><span class="pl-n">${liveCount(l)}</span></a>`;
      if (name === "learn") body += `
        ${textbookShelfHtml()}
        <section class="sh-section" id="pr-study">
          <h3>Lists</h3>
          <p class="learn-note">Browse study lists by level and topic, or make your own collection of cards.</p>
          <div id="pr-lists">
            <h4 class="learn-sub pl-mine-h">Your lists <button type="button" class="pl-new-btn" id="lists-new" data-list-new aria-label="New list" title="New list">${uiIcon("plus")}</button></h4>
            <div class="pl-list pl-mine">
              <a class="pl-item" href="#/list/starred"><span>${uiIcon("star")} Starred</span><span class="pl-n">${liveCount(starred)}</span></a>
              ${mine.map(listLink).join("")}
            </div>
          </div>
          <h4 class="learn-sub">Study lists</h4>
          <div class="grid-scroll"><table class="cy-grid route-grid">
            <thead><tr><th></th>${subjects.map(x => `<th>${x}</th>`).join("")}</tr></thead>
            <tbody>${tiers.map(t => `<tr><th>${t === "AMC" ? "AMC 10/12" : t}</th>${subjects.map(x => {
              const l = route(t, x);
              return `<td>${l ? `<a href="#/list/${l.id}">${liveCount(l)} cards</a>` : `<span class="cy-none">&middot;</span>`}</td>`;
            }).join("")}</tr>`).join("")}</tbody>
          </table></div>
          <div class="route-cards">${subjects.map(x => `<div class="route-card"><div class="route-card-t">${x}</div><div class="route-card-links">${tiers.map(t => {
            const l = route(t, x);
            return l ? `<a href="#/list/${l.id}"><span>${t === "AMC" ? "AMC 10/12" : t}</span><span class="route-card-n">${liveCount(l)}</span></a>` : "";
          }).join("")}</div></div>`).join("")}</div>
          <p class="route-note">Each list builds on the one above it: AIME lists only what is new after AMC 10/12, and Olympiad only what is new after AIME. A few cards come back where a level uses them in a broader way.</p>
          <div class="pl-kinds">${LIST_KINDS.filter(([k]) => k !== "route").map(([k, label]) => {
            const ls = BUILTIN_LISTS.filter(l => l.kind === k);
            return ls.length ? `<div class="pl-kind"><div class="pl-kind-title">${label}</div><div class="pl-list">${ls.map(listLink).join("")}</div></div>` : "";
          }).join("")}</div>
        </section>
        ${studyPanelsHtml()}`;
      else body += `
        <section class="sh-section" id="pr-concept">
          <h3>Practice a concept</h3>
          <div class="rand-btns concept-modes" role="tablist" aria-label="Practice concept type" data-mode="${practiceConceptMode}">
            <button type="button" role="tab" id="concept-topic-tab" data-concept-mode="topic" aria-controls="pr-topic" aria-selected="${practiceConceptMode === "topic"}" tabindex="${practiceConceptMode === "topic" ? 0 : -1}">Topics</button>
            <button type="button" role="tab" id="concept-card-tab" data-concept-mode="card" aria-controls="pr-card" aria-selected="${practiceConceptMode === "card"}" tabindex="${practiceConceptMode === "card" ? 0 : -1}">Cards</button>
          </div>
          <div class="concept-panel" id="pr-topic" role="tabpanel" aria-labelledby="concept-topic-tab"${practiceConceptMode === "topic" ? "" : " hidden"}>
          <p class="practice-panel-intro">Choose a topic to build an untimed set. Broader topics include all their subtopics.</p>
          <form id="topic-practice-form" novalidate><fieldset aria-label="Practice set options">
            <label for="topic-name">Topic</label>
            <div class="practice-topic-search"><input id="topic-name" class="set-find-input" type="search" name="topic" placeholder="Search a topic…" required autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="practice-topic-options" aria-describedby="topic-practice-status">
            <div id="practice-topic-options" class="set-find-list" role="listbox" aria-label="Topics" hidden></div></div>
            ${practiceFamsHtml()}
            <div class="rand-diff"><label for="topic-count">Problems</label>
              <input id="topic-count" type="range" name="count" min="1" max="30" value="5"><output id="topic-count-value" for="topic-count">5</output></div>
            <div class="rand-diff"><label for="topic-band">Difficulty</label>
              <input id="topic-band" type="range" name="difficulty" min="0" max="5" value="0"><output id="topic-band-value" for="topic-band">Any</output></div>
            <p class="rand-diff-note" id="topic-band-note" aria-live="polite"></p>
            <p id="topic-practice-status" role="status"></p>
            <button type="submit" class="hp-btn">Generate set</button>
          </fieldset></form>
          </div>
          ${cardPracticePanelHtml()}
        </section>
        ${mockPracticePanelHtml()}
        <section class="sh-section" id="pr-contests">
          <h3>Contests</h3>
          <p class="practice-panel-intro">Browse past papers by contest and year.</p>
          <div class="ct-browse"><a class="ct-browse-btn" href="#/browse/topics">Browse by topic</a><a class="ct-browse-btn" href="#/browse/difficulty">Browse by difficulty</a></div>
          ${contestFinderHtml(fams)}
          <div class="ct-list">${contestGroupsHtml(fams, yearsOf)}
            ${(() => {
              const planned = (window.MATH_PLANNED_CONTESTS || []).filter(c => !fams.includes(c.name));
              if (!planned.length) return "";
              // Contests still to come stay out of sight until asked for, so the list shows only what works.
              return `<div class="ct-planned-box" id="ct-planned-box"${showUnwritten ? "" : " hidden"}>${planned.map(c => `
            <div class="ct-row ct-planned" aria-disabled="true">
              <div class="ct-name">${escapeAttr(c.name)}<span class="ct-n">Coming soon</span></div>
              <div class="ct-note">${escapeAttr(c.host)}. ${escapeAttr(c.note)}</div>
            </div>`).join("")}</div>
            <button type="button" class="show-more-btn" id="ct-unwritten" aria-expanded="${showUnwritten}">${showUnwritten ? "Hide unwritten contests" : "Show unwritten contests (" + planned.length + ")"}</button>`;
            })()}
          </div>
        </section>`;
    }
    if (name === "practice") body += pastPracticeHtml();
    $content.innerHTML = `<div class="space-home">${body}</div>`;
    wireTopicPractice($content, route.practiceMode === "topic" ? route.practiceId : null, route.similarTo, route.practiceElo);
    wireConceptPractice($content);
    wireMockPractice($content);
    wireCardPractice($content, route.practiceMode === "card" ? route.practiceId : null, route.practiceElo);
    wireContestFinder($content);
    wireShelfMore($content);
    wirePracticeHistory($content);
    const unrel = $content.querySelector("#ct-unwritten");
    if (unrel) unrel.addEventListener("click", () => {
      showUnwritten = !showUnwritten;
      const box = $content.querySelector("#ct-planned-box");
      box.hidden = !showUnwritten;
      unrel.setAttribute("aria-expanded", String(showUnwritten));
      unrel.textContent = showUnwritten ? "Hide unwritten contests" : "Show unwritten contests (" + box.children.length + ")";
    });
    renderMath($content);
  }

  // Learn: the shelf, the lesson drawer, and the problems, lessons, topics and lists that search finds. In js/learn-search.js.
  const {
    TEXTBOOKS, textbookPage, sectionSummary, textbookSections, textbookProblems, textbookShelfHtml, wireShelfMore,
    renderTextbook, wireLearnRail, learnDrawerInnerHtml, contestSearchWords, contestAliasWords, contestWordScorer,
    loadLessonIndex, bookMatches, problemResultHtml, renderSearchResults
  } = window.AppLearnSearch(app);
  // Learn's Quizzes and Flashcards: their panels, and the page of one quiz or pack. In js/study-sets.js.
  const { studyPanelsHtml, studySet, renderStudySet } = window.AppStudySets(app);

  // ---------- Advanced search: browse by tag ----------
  // A precise tag picker. Choose one or more tags and see every formula that carries
  // them, ranked by how many of the chosen tags each one matches. It complements the
  // main search bar (which handles free text) rather than duplicating it.

  // Does this card carry the tag label `L`: one of its topics, one of its keywords, or a
  // curated tag group, matched exactly (a label that only appears inside a longer keyword does
  // not count, which kept "inversion" from collecting "mobius inversion").
  // One spelling per tag: "median" and "medians", "digits & bases" and "digits and bases" are one tag,
  // so either one finds the cards of both (app audit item 5, 2026-12-25). A few pairs that
  // differ only by an s mean different things: inversion in a circle and a permutation's inversions,
  // the power of a point and powers, a Gaussian integer's norm and vector norms, a cycle and cycles.
  const TAG_KEYS = new Map(), TAGS_APART = new Set(["inversions", "powers", "norms", "cycles"]);
  function tagKey(label) {
    const text = String(label).toLowerCase().trim();
    if (!TAG_KEYS.has(text)) TAG_KEYS.set(text, TAGS_APART.has(text) ? text
      : text.replace(/&/g, " and ").replace(/([a-z])-(?=[a-z])/g, "$1 ").replace(/['\u2019]/g, "")
        .split(/\s+/).map(w => w.length < 4 ? w : w.replace(/ies$/, "y").replace(/([^siu])s$/, "$1")).join(" "));
    return TAG_KEYS.get(text);
  }
  function entryHasTag(entry, L) {
    if (!entry.tagKeys) entry.tagKeys = new Set([...entry.tagPhrases, ...entry.topics.map(t => t.label), ...(entry.groupTags || [])].map(tagKey));
    return entry.tagKeys.has(tagKey(L));
  }
  const tagHash = labels => "#/tag/" + labels.map(encodeURIComponent).join("+");
  // Moving from one tag page to another (Edit tags, or a tag on a card) replaces the page in the
  // history rather than adding one, so Back on a tag page returns to the page you were on before
  // the first tag page, however many times the tags were changed (owner, 2026-12-13).
  const goToTags = labels => {
    const hash = tagHash(labels);
    if (location.hash.startsWith("#/tag/")) location.replace(hash); else location.hash = hash;
  };

  // Entries carrying at least one of the given tag labels, ranked by hit count
  // (cards matching more of the chosen tags come first), then importance, then name.
  function tagMatches(tags) {
    const scored = [];
    for (const entry of ALL) {
      let hits = 0;
      for (const L of tags) if (entryHasTag(entry, L)) hits++;
      if (hits) scored.push({ entry, hits });
    }
    scored.sort((a, b) => b.hits - a.hits ||
      labelRank(a.entry.formula) - labelRank(b.entry.formula) ||
      a.entry.formula.name.localeCompare(b.entry.formula.name));
    return scored;
  }

  // Tag universe for the advanced-search tag picker: every keyword and topic label
  // that appears on any card, weighted by the importance of the cards carrying it,
  // so the most consequential tags surface first.
  const TAG_W = { "amc": 5, "aime-early": 4, "aime-late": 3, "olympiad": 2 };
  let ALL_TAGS_CACHE = null;
  function allTags() {
    if (ALL_TAGS_CACHE) return ALL_TAGS_CACHE;
    const m = new Map();
    const add = (label, w) => {
      const text = String(label).toLowerCase().trim(), key = tagKey(text);
      if (!text) return;
      const e = m.get(key) || { key, weight: 0, labels: new Map() };
      e.weight += w;
      e.labels.set(text, (e.labels.get(text) || 0) + w);
      m.set(key, e);
    };
    for (const entry of ALL) {
      const w = TAG_W[tierKey(entry.formula)] || 1;
      entry.formula.keywords.forEach(k => add(k, w));
      entry.topics.forEach(t => add(t.label, w + 2));
      // Curated groups sort above raw keywords, since building a list is what they are for.
      (entry.groupTags || []).forEach(g => add(g, w + 4));
    }
    // Shown under the spelling that carries the most weight, so a topic's or a group's own name.
    for (const e of m.values()) e.label = [...e.labels].sort((a, b) => b[1] - a[1])[0][0];
    ALL_TAGS_CACHE = [...m.values()];
    return ALL_TAGS_CACHE;
  }
  // About twenty of the most used tags, one for each beginning ("recursion" stands for "recursive" too).
  function popularTags(selected) {
    const seen = new Set();
    return suggestTags("", selected, 200).filter(t => {
      const start = t.label.slice(0, 5);
      return !seen.has(start) && seen.add(start);
    }).slice(0, 20);
  }
  function suggestTags(q, selected, limit) {
    q = (q || "").toLowerCase().trim();
    const chosen = new Set([...selected].map(tagKey)), key = tagKey(q);
    const pool = allTags().filter(t => !chosen.has(t.key));
    let cand;
    if (!q) {
      cand = pool.slice();
      cand.sort((a, b) => b.weight - a.weight || a.label.localeCompare(b.label));
    } else {
      cand = pool.filter(t => t.label.includes(q) || t.key.includes(key));
      cand.sort((a, b) =>
        (a.label.startsWith(q) ? 0 : 1) - (b.label.startsWith(q) ? 0 : 1) ||
        b.weight - a.weight || a.label.localeCompare(b.label));
    }
    return cand.slice(0, limit || 12);
  }
  const advTagChipHtml = t => `<button class="adv-tag-chip" data-adv-tag="${escapeAttr(t.label)}">${escapeAttr(t.label)}</button>`;
  const advTagSelHtml = l => `<button class="filter-chip active adv-tag-sel" data-adv-tag-remove="${escapeAttr(l)}" aria-label="Remove tag ${escapeAttr(l)}">${escapeAttr(l)} <span class="adv-tag-x">${uiIcon("close")}</span></button>`;
  // How many cards carry at least one of the currently-drafted tags.
  function advTagCount() {
    const tags = [...advDraft.tags];
    if (!tags.length) return 0;
    let n = 0;
    for (const entry of ALL) { for (const L of tags) { if (entryHasTag(entry, L)) { n++; break; } } }
    return n;
  }
  // Re-render the picker: selected chips, the (scroll-isolated) tag grid, and the
  // apply button's live match count. No floating dropdown — the grid is the surface.
  function refreshAdvTags() {
    if (!advEl) return;
    const inp = advEl.querySelector("#adv-tag-search");
    const grid = advEl.querySelector("#adv-tag-grid");
    const sel = advEl.querySelector("#adv-tag-selected");
    const selWrap = advEl.querySelector("#adv-selected-wrap");
    const label = advEl.querySelector("#adv-grid-label");
    const q = inp ? inp.value.trim() : "";
    if (sel) {
      const grew = advDraft.tags.size > sel.children.length;
      sel.innerHTML = advDraft.tags.size ? [...advDraft.tags].map(advTagSelHtml).join("") : "";
      // Past half the dialog the selected tags scroll; a tag just added is brought into view.
      if (grew) sel.scrollTop = sel.scrollHeight;
    }
    if (selWrap) selWrap.hidden = advDraft.tags.size === 0;
    if (label) label.textContent = q ? "Matching tags" : "Popular tags";
    if (grid) {
      const opts = q ? suggestTags(q, advDraft.tags, 160) : popularTags(advDraft.tags);
      grid.innerHTML = opts.length ? opts.map(advTagChipHtml).join("") : `<div class="adv-tag-empty">No matching tags.</div>`;
    }
    const apply = advEl.querySelector("#adv-apply");
    if (apply) {
      const empty = advDraft.tags.size === 0;
      apply.disabled = empty;
      const n = advTagCount();
      apply.textContent = empty ? "Pick a tag" : `Show ${n} card${n === 1 ? "" : "s"}`;
    }
  }

  // ---------- Advanced search modal ----------
  let advEl = null;
  let advDraft = null;
  function onAdvKey(e) { if (e.key === "Escape") closeAdvanced(); }
  function closeAdvanced(restore = true) {
    if (!advEl) return;
    const el = advEl;
    advEl = null;
    el.remove();
    releaseModal(el, restore);
    document.removeEventListener("keydown", onAdvKey, true);
  }
  function openAdvanced() {
    if (advEl) { closeAdvanced(); return; }
    // Opened from a tag page, the picker starts from that page's tags.
    const r = getRoute();
    advDraft = { tags: new Set(r.type === "topic" ? r.labels : []) };
    advEl = document.createElement("div");
    advEl.className = "modal-overlay app-wide";
    advEl.innerHTML = `
      <div class="modal adv-modal adv-tagmodal" role="dialog" aria-label="Browse formulas by tag">
        <div class="modal-head">
          <h3 tabindex="-1">Browse by Tag</h3>
          <button class="modal-close" aria-label="Close">${uiIcon("close")}</button>
        </div>
        <div class="adv-tagpick">
          <p class="adv-tag-note">Pick tags to find cards. With several, you see the cards that have any of them.</p>
          <input class="adv-tag-search" id="adv-tag-search" type="search" placeholder="Search tags&hellip; (e.g. &ldquo;circle&rdquo;, &ldquo;modular&rdquo;, &ldquo;recursion&rdquo;)" aria-label="Search tags" autocomplete="off">
          <div class="adv-lists">
            <div class="adv-selected-wrap" id="adv-selected-wrap" hidden>
              <div class="adv-pick-label">Selected</div>
              <div class="adv-tag-selected" id="adv-tag-selected"></div>
            </div>
            <div class="adv-grid-wrap">
              <div class="adv-pick-label" id="adv-grid-label">Popular tags</div>
              <div class="adv-tag-grid" id="adv-tag-grid"></div>
            </div>
          </div>
        </div>
        <div class="settings-actions adv-modal-actions">
          <button class="settings-reset" id="adv-reset">Clear</button>
          <button class="adv-apply" id="adv-apply" disabled>Pick a tag</button>
        </div>
      </div>`;
    document.body.appendChild(advEl);
    advEl.addEventListener("click", onAdvClick);
    const tf = advEl.querySelector("#adv-tag-search");
    if (tf) {
      tf.addEventListener("input", refreshAdvTags);
      tf.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        const first = suggestTags(tf.value, advDraft.tags, 1)[0];
        if (first) { advDraft.tags.add(first.label); tf.value = ""; refreshAdvTags(); }
      });
    }
    refreshAdvTags();
    trapModal(advEl, ".modal-head h3");
    setTimeout(() => document.addEventListener("keydown", onAdvKey, true), 0);
  }
  function onAdvClick(e) {
    if (e.target === advEl || e.target.closest(".modal-close")) { closeAdvanced(); return; }
    const tagOpt = e.target.closest("[data-adv-tag]");
    if (tagOpt) { advDraft.tags.add(tagOpt.dataset.advTag); refreshAdvTags(); return; }
    const tagRem = e.target.closest("[data-adv-tag-remove]");
    if (tagRem) { advDraft.tags.delete(tagRem.dataset.advTagRemove); refreshAdvTags(); return; }
    if (e.target.closest("#adv-reset")) {
      advDraft.tags.clear();
      const ts = advEl.querySelector("#adv-tag-search"); if (ts) ts.value = "";
      refreshAdvTags();
      return;
    }
    if (e.target.closest("#adv-apply")) {
      if (!advDraft.tags.size) return;
      const labels = [...advDraft.tags];
      state.adv = null;
      state.query = ""; $search.value = "";
      closeAdvanced(false);   // a new page opens: the focus is not sent back to the button
      goToTags(labels);
      window.scrollTo({ top: 0 });
    }
  }


  // ---------- Topic view: every formula tagged with a topic, across sections ----------
  // The tag page: every card carrying one tag, or any of several, across formulas, methods and
  // patterns, in the card order chosen in Settings; with several tags, cards matching more of
  // them come first. "Edit tags" reopens the picker with these tags selected.
  function renderTagPage(labels) {
    const order = new Map(browseOrder(ALL.slice()).map((e, i) => [e.formula.id, i]));
    const scored = tagMatches(labels).filter(x => passesFilter(x.entry.formula))
      .sort((a, b) => b.hits - a.hits || order.get(a.entry.formula.id) - order.get(b.entry.formula.id));
    const entries = scored.map(x => x.entry);
    shownIds = entries.map(e => e.formula.id);
    const cap = l => l.charAt(0).toUpperCase() + l.slice(1);
    const many = labels.length > 1;
    const parts = [`
      <div class="back-row"><a class="back-link" href="#" data-history-back>${uiIcon("arrow-left")} Back</a></div>
      <div class="section-header topic-header">
        <div class="book-eyebrow">${many ? "Tags" : "Tag"}</div>
        <h1>${escapeAttr(cap(labels.join(", ")))}</h1>
        <p class="topic-blurb">Every card tagged ${escapeAttr(labels.join(" or "))}, across formulas, methods, and patterns${many ? "; the cards matching the most of these tags come first" : ""}. <button class="adv-link" id="tag-edit">Edit tags</button></p>
      </div>`];
    if (!entries.length) {
      parts.push(`<div class="empty-state"><div class="big">${uiIcon("empty")}</div>No cards carry ${many ? "these tags" : "this tag"} at the current filters.</div>`);
    } else {
      parts.push(`<p class="results-hint"><strong>${entries.length}</strong> card${entries.length === 1 ? "" : "s"}.</p>`);
      parts.push(`<div class="cards">${entries.map(e => cardHtml(e, true, null)).join("")}</div>`);
    }
    $content.innerHTML = parts.join("");
    renderMath($content);
    const eb = document.getElementById("tag-edit"); if (eb) eb.addEventListener("click", openAdvanced);
  }

  // A single study list, opened from the Practice page.
  function renderListSurface(route) {
    if (route.type !== "list") { history.replaceState(null, "", "#/learn"); render(); return; }
    $content.innerHTML = `<div class="list-main">${listDetailHtml(route.listId)}</div>`;
    renderMath($content, true);
    if (groupEdit) geApplyFind();
  }

  // Adding a card to a list used to be possible only from the card's own "+" button, which
  // meant building a list from its own page was impossible. This searches the same index the
  // top bar does and toggles membership through the same path the "+" menu uses.
  function renderListAddResults(box, listId, q) {
    const results = box.querySelector(".list-add-results");
    const query = (q || "").trim();
    box.dataset.query = query;
    if (!query) { results.hidden = true; results.innerHTML = ""; return; }
    const l = getList(listId);
    const inThisList = id => !!l && l.ids.indexOf(id) !== -1;
    // Anything already added drops out of the results rather than sitting there with a tick,
    // so the next candidate moves up and a run of additions needs no re-reading.
    const all = (searchFormulas(query).results || []).filter(e => !inThisList(e.formula.id));
    const hits = all.slice(0, 8);
    results.hidden = false;
    results.innerHTML = hits.length
      ? hits.map(e => `<button class="list-add-row" data-list-add-id="${escapeAttr(e.formula.id)}">
            <span class="lar-plus">${uiIcon("plus")}</span>
            <span class="lar-name">${e.formula.name}</span>
            <span class="lar-crumb">${escapeAttr(e.section.title)}</span>
          </button>`).join("")
      : `<div class="list-add-empty">${(searchFormulas(query).results || []).length
            ? "Everything matching that is already in this list."
            : "No formula matches that."}</div>`;
    renderMath(results);
  }

  // A route is only navigable if it is broken up, so a built-in list renders its sections
  // with a heading and a note each. Same shape as clusterBody for subsection clusters: a
  // section whose cards all failed to resolve is dropped rather than left as a bare heading,
  // and an untitled section (the single-section lists) just renders its cards.
  let groupEdit = null;   // { listId, undo: [snapshots], redo: [snapshots], selected: Set, renaming: index }
  // Saved lists: the sections made for them, their pages, and the editor for custom sections. In js/list-editor.js.
  const {
    listDetailHtml, appConfirm, geList, startGroupEditor, geTidy, geApplyFind, geRefresh, listDescriptionHtml,
    editListDescription, renderListDetail
  } = window.AppListEditor(app);

  let expansionPage = null, expansionBrowseKind = null;
  let browseKey = "", browseOpen = new Set();   // groups opened in full on the current page
  // Contest and year pages, problem statements, the topic and difficulty lists, and written solutions. In js/contest-pages.js.
  const {
    paperKey, renderProblems, MAA_RE, MAA_CREDIT, problemSourceLabel, archiveStatement,
    hasProblemStatement, statementFile, loadStatements, showStatement, TOPIC_NODES, TOPIC_ROOTS, topicPath,
    topicLabel, topicHtml, topicProblems, topicHash, famColor, famDot, eloChartHtml, ctGroupsOf, contestFinderHtml,
    contestGroupsHtml, contestMatches, wireContestFinder, CONTEST_PREVIEW, contestExpansions, famMoreBtn, famExtra,
    renderBrowse, SOLUTION_YEARS, showSolution, chainInnerHtml, lessonForCard, lessonForTopic, problemVolume, studyLessonLink, topicPracticeLink,
    cardPracticeLink, cardPracticeResource, cardLessonsHtml, sectionPracticeHtml, backToLearnHtml, problemDetailHtml,
    renderProblemDetail
  } = window.AppContestPages(app);

  // ---------- One step of provenance ----------
  // Arriving at a problem straight from a formula, or at a formula straight from a list,
  // earns a second back link to exactly that page. Deliberately one hop and no more: it is
  // a breadcrumb for the jump you just made, not a history stack. Any other navigation
  // clears it, so going to a second problem and returning leaves no stale link behind.
  // Held in memory only — a reloaded page has no journey to remember.
  let backFromProblem = null;   // { slug, fid }
  let backFromFormula = null;   // { fid, listId }
  // A card opened straight from a problem page: one hop back to that problem.
  let backFromCardProblem = null; // { fid, slug }
  // A card opened from search results. Unlike the two above this one is not a single hop: it
  // lasts as long as you stay among the cards and problems you reached from those results,
  // because the query is still sitting in the search box and "take me back to it" stays a
  // fair offer. Any other navigation calls clearSearch(), which drops it.
  let backFromSearch = null;    // { query, adv }
  // A problem or card opened from a textbook page: one hop back to it. The link steps back
  // in history, so the page opens where the student was reading.
  let backFromLearn = null;     // { to: route key, hash, label }
  let prevRoute = null, prevRouteKey = null;

  function routeKey(r) {
    return r.type + ":" + (r.entry ? r.entry.formula.id
      : r.slug || r.listId || r.key || (r.labels ? r.labels.join("+") : "") || r.fam || (r.name ? r.name + "/" + r.arg : "")
      || (r.section ? [r.section.id, r.section.topic, r.section.sub].join("/") : ""));
  }
  function trackOrigin(route) {
    const key = routeKey(route);
    // Checked before the early return below: emptying the search box by hand re-renders the
    // same "home" route without going through clearSearch(), and would otherwise leave a
    // "Back to results" link pointing at a search that no longer exists.
    if (route.type === "home" && !(state.query.trim() || state.adv)) backFromSearch = null;
    // A re-render of the page you are already on is not a journey.
    if (key === prevRouteKey) return;
    const prev = prevRoute;
    prevRoute = route; prevRouteKey = key;
    if ((route.type === "problem" || route.type === "formula") && prev && prev.type === "learn") {
      backFromLearn = { to: key, hash: prev.hash, label: prev.label };
    } else if (!backFromLearn || backFromLearn.to !== key) backFromLearn = null;
    if (route.type === "formula" || route.type === "problem") {
      if (prev && prev.type === "home" && (state.query.trim() || state.adv)) {
        backFromSearch = { query: state.query, adv: state.adv };
      }
    } else if (route.type !== "home") {
      backFromSearch = null;
    }
    if (route.type === "problem") {
      // Arriving back at a problem from the card you opened from it needs no "Back to <card>"
      // link: the card is one click away exactly where you opened it.
      const cameBack = prev && prev.type === "formula" && backFromCardProblem
        && backFromCardProblem.fid === prev.entry.formula.id && backFromCardProblem.slug === route.slug;
      backFromProblem = (prev && prev.type === "formula" && !cameBack)
        ? { slug: route.slug, fid: prev.entry.formula.id } : null;
    } else if (route.type === "formula") {
      backFromFormula = (prev && prev.type === "list")
        ? { fid: route.entry.formula.id, listId: prev.listId } : null;
      backFromCardProblem = (prev && prev.type === "problem")
        ? { fid: route.entry.formula.id, slug: prev.slug } : null;
    }
  }

  // Special pages, the special: commands of the search box, and the suggestions under it. In js/special-pages.js.
  const {
    getBacklinks, specialHref, runCommand, renderSpecial, commandListHtml, $suggest, hideSuggest, moveSuggestion,
    activeSuggestion, refreshCommandSuggestions
  } = window.AppSpecialPages(app);

  let pendingRender;
  // True from the moment the reader goes to an address until its page is drawn; false on Back and Forward,
  // which return to the place left, and when the page is only drawn again.
  let arriving = false;
  // The app services the textbooks use (js/textbooks.js): problem lookup, statement display, card
  // names, practice links, the reader's history, and the app's own dialogs, icons and rail. The books
  // keep their own rendering, answer checking and storage ("mq-learn2").
  Textbooks.use({
    problem: slug => { const p = PROBLEM_BY_SLUG[slug]; return p ? { slug: p.slug, ref: p.ref, short: refShort(p.ref), hasStatement: hasProblemStatement(p), url: p.url || null, fam: p.fam, year: p.year, cname: p.cname, num: p.num, elo: p.elo } : null; },
    // A topic's name, linked to its page, and the minutes Arena allows a problem of a given rating.
    topicLink: id => TOPIC_NODES.has(id) ? `<a data-topic-preview="${id}" href="${topicHash(id)}">${topicHtml(TOPIC_NODES.get(id))}</a>` : "",
    minutes: elo => window.Arena.problemMinutes(elo),
    // The credit line a contest's statements carry (the References page of a book).
    credit: slug => { const p = PROBLEM_BY_SLUG[slug]; if (!p) return null; if (MAA_RE.test(p.ref)) return MAA_CREDIT; const a = archiveStatement(p); return a && a.credit || null; },
    fillStatement: (slug, el) => { const p = PROBLEM_BY_SLUG[slug]; if (p && hasProblemStatement(p)) showStatement(p, el, false, false); },
    cardName: id => BY_ID[id] ? BY_ID[id].formula.name : null,
    practiceHtml: sectionPracticeHtml,
    // A chapter page opened (fresh: not merely reloaded), an answer checked, a contest solution opened.
    opened: (code, fresh) => { noteRecent("l:" + code); if (fresh) activity.record("learn", "exposure", code, "opened", "lesson"); },
    answered: (key, ok) => { activity.record("learn", "attempt", key, ok ? "correct" : "incorrect", "check"); },
    solutionShown: slug => { activity.record("learn", "exposure", slug, "solution-shown", "problem"); },
    // The app's own confirmation and toast, for Reset textbook.
    confirm: o => appConfirm(o),
    toast: (msg, ms) => toast(msg, ms),
    // The small popup under a button that explains it, the same popup as add-to-list.
    explain: (anchor, title, text) => openSmallPopup(anchor, title, `<p class="lm-text">${text}</p>`),
    icon: name => uiIcon(name),
    // A note under a solution reads like a list's description: bold, italics, bullets and $math$.
    noteText: s => listDescriptionHtml(s),
    chevron: dir => stepChevron(dir),
    wireRail: el => wireLearnRail(el),
    // Whether this drawing of the page answers a link or an address, rather than Back, Forward or a redraw.
    arriving: () => arriving
  });

  function render() {
    landingObserver?.disconnect();
    cancelPracticeFinishConfirm();
    clearInterval(mockClockInterval);mockClockInterval=0;
    const route = getRoute();
    const requirements = [];
    const needsProblems = ["problems", "problem", "browse", "settings"].includes(route.type)
      || route.type === "space" && ["practice", "arena"].includes(route.name)
      || route.type === "special" && (/^(randomproblem|problemsusing|unclassified|statistics|recent|contest)$/.test(route.name)
        || route.name === "random" && /^problem(?:\/|$)/i.test(route.arg))
      || route.type === "home" && !!state.query.trim()
      || state.order === "problems" && (route.section || route.type === "topic")
      || route.type === "learn" && !!route.unit;
    if (needsProblems && !problemsReady) requirements.push(loadProblems());
    const requireGroup = group => {
      if (assetGroups.get(group).some(src => !loadedAssets.has(src))) requirements.push(loadAssets(group));
    };
    if (route.type === "home" && state.query.trim()) requirements.push(...solutionRequirements());
    if (route.type === "problem") requirements.push(...solutionRequirements([+route.slug.slice(0, 4)]));
    if (route.practiceReview) {
      const id = route.practiceSetId;
      let set = topicPracticeSet?.id === id ? topicPracticeSet : null;
      if (!set) {
        try { set = practiceSessions.read(localStorage).find(entry => entry.id === id); } catch (error) {}
      }
      if (set) requirements.push(...solutionRequirements(set.slugs.map(slug => +slug.slice(0, 4))));
      // Aliases, and so the year of a copy's follow-up, are in the problem catalog: the page asks once that is there.
      if (set && problemsReady) requirements.push(...activity.guidanceRequirements(set.slugs));
    }
    if (route.type === "space" && ["practice", "arena"].includes(route.name) || route.type === "problems" || route.type === "special" && route.name === "statistics") requireGroup("practice");
    if (route.name === "arena") requireGroup("arena");
    if (route.type === "learn") requirements.push(...Textbooks.needs(route).map(loadAsset));
    if (route.type === "settings") {
      // The previews' solution, textbook page and Arena are only pictures of other pages: if one can't load,
      // Settings still opens and that screen is left out (audit item 120).
      const optional = requirements.length;
      requirements.push(...solutionRequirements([+PV_PROBLEM.slice(0, 4)]));
      requirements.push(...Textbooks.needs(PV_SECTION).map(loadAsset));
      requireGroup("arena");
      for (let i = optional; i < requirements.length; i++) requirements[i] = Promise.resolve(requirements[i]).catch(() => null);
    }
    const token = {};
    pendingRender = token;
    if (requirements.length) {
      const hash = location.hash, query = state.query;
      const current = () => pendingRender === token && location.hash === hash && state.query === query;
      $content.innerHTML = '<p class="route-status" role="status">Loading…</p>';
      pageDrawn = false;
      document.body.classList.remove("app-pending", "is-landing");
      document.querySelector(".layout").classList.add("no-sidebar");
      return Promise.all(requirements).then(() => {
        return current() && render();
      }, () => {
        if (!current()) return;
        $content.innerHTML = '<section class="route-status"><h1>Content could not load</h1><p>Check your connection and try again.</p><button type="button" class="hp-btn">Try again</button> <a href="reference/index.html">Read the formula sheet</a></section>';
        $content.querySelector("button").onclick = () => renderCurrentPage(true, history.state);
        document.documentElement.classList.remove("startup-loading");
        return true;
      });
    }
    if (expansionPage !== location.hash) {
      // Changing a bar or topic is navigation within the same browser, not leaving it.
      // Keep its contest chooser open without carrying card/profile expansions elsewhere.
      const keepBrowse = route.type === "browse" && route.kind === expansionBrowseKind;
      const browseExpanded = keepBrowse ? contestExpansions.get("browse-contests") : undefined;
      expansionPage = location.hash;
      expansionBrowseKind = route.type === "browse" ? route.kind : null;
      contestExpansions.clear(); probGroupsOpen.clear();
      if (browseExpanded !== undefined) contestExpansions.set("browse-contests", browseExpanded);
      ctYearsOpen.clear();
      if (state.contestLists === "show") FAMILIES.forEach(f => ctYearsOpen.add(f));
      browseKey = ""; browseOpen.clear();
    }
    // Leaving the group editor's address, however it happens, closes it and tidies the sections.
    if (groupEdit && !(route.edit && route.listId === groupEdit.listId)) {
      const l = geList();
      groupEdit = null;
      geTidy(l);
    }
    if (route.edit && !groupEdit) startGroupEditor(route.listId);
    // A built-in list has no editor, so its address is the list's.
    else if (route.type === "list" && !route.edit && location.hash.endsWith("/edit")) history.replaceState(history.state, "", "#/list/" + route.listId);
    if (route.type === "home") {
      state.landing = !route.section;
      if (route.section) {
        state.activeSectionId = route.section.id;
        state.activeSub = route.section.sub;
        state.activeTopic = route.section.topic;
        state.activeCluster = route.section.cluster;
        if (state.navCollapsed !== route.section.id + ":" + route.section.sub) state.navCollapsed = null;
        const sec = SECTIONS.find(x => x.id === route.section.id);
        if (sec) lastSubject[bookOf(sec)] = sectionHash(sec.id, bySubject(sec) ? { sub: route.section.sub } : {});
      }
    }
    trackOrigin(route);
    const sp = spaceFor(route);
    if (sp) state.space = sp;
    const section = SECTIONS.find(s => s.id === state.activeSectionId) || SECTIONS[0];
    closeListMenu();
    if (route.type === "formula") {
      renderDetail(route.entry);
    } else if (route.type === "topic") {
      renderTagPage(route.labels);
    } else if (route.type === "lists") {
      renderListSurface(route);
    } else if (route.type === "list") {
      renderListDetail(route.listId);
    } else if (route.type === "problems") {
      renderProblems(route);
    } else if (route.type === "problem") {
      renderProblemDetail(route.slug);
    } else if (route.type === "browse") {
      renderBrowse(route);
    } else if (route.type === "settings") {
      renderSettingsPage(true);
    } else if (route.type === "special") {
      renderSpecial(route);
    } else if (route.type === "space") {
      if (route.retrySlug) {
        const problem = PROBLEM_BY_SLUG[route.retrySlug];
        if (!problem || !practiceEligible(problem)) { location.replace("#/practice"); return; }
        // An unfinished set of this one problem is opened again, so the button never piles up copies.
        let open = null;
        try { open = practiceSessions.read(localStorage).find(s => s.status !== "finished" && s.kind !== "mock" && s.slugs.length === 1 && s.slugs[0] === problem.slug); } catch (err) {}
        topicPracticeSet = open || practiceSessions.create(refShort(problem.ref), "Any", [problem.slug]);
        if (!open) { markPaperProblems(topicPracticeSet, [problem]); savePractice(); }
        location.replace("#/practice/set/" + topicPracticeSet.id);
        return;
      }
      if (route.practiceSet) renderTopicPracticeSet();
      else if (route.studySet) { shownIds = []; renderStudySet(route.studySet); }
      else if (route.name === "arena") renderArena(route);
      else renderSpaceHome(route.name, route);
    } else if (route.type === "learn") {
      renderTextbook(route);
    } else if (route.type === "missing") {
      shownIds = [];
      $content.innerHTML = `<section class="route-status"><h1>We couldn’t find that page</h1><p>The link may be mistyped or out of date. Search for it in the box at the top, or go to <a href="#">Home</a>, <a href="#/learn">Learn</a> or <a href="#/practice">Practice</a>.</p></section>`;
    } else if (state.query.trim()) {
      renderSearchResults();
    } else if (state.landing) {
      renderLanding();
    } else {
      if (section) renderSection(section);
    }
    // The one filter applies wherever cards are listed by subject, group, or topic, so its button
    // shows on those pages and hides during search, tag, list, and card views, which it does not touch.
    const filtersApply = (route.type === "home" && !state.query.trim() && !state.adv && !state.landing) || route.type === "topic";
    const filtersBtn = document.getElementById("filters-btn");
    if (filtersBtn) filtersBtn.style.display = filtersApply ? "" : "none";
    // The front page has its own navigation.
    const onLanding = route.type === "home" && state.landing && !state.query.trim() && !state.adv;
    document.body.classList.toggle("is-landing", onLanding);
    // index.html hides the top bar before the first paint when the page opens on the front
    // page, so it never flashes; from here on body.is-landing decides.
    document.documentElement.classList.remove("pre-landing");
    // Settings and a page that isn't found belong to no space: they highlight none and take a neutral tint.
    // Search results belong to no space either: they span all four kinds, so they get the whole
    // width and no sidebar.
    const searching = (route.type === "home" && (!!state.query.trim() || !!state.adv)) || route.type === "topic" || route.type === "special";
    const space = onLanding ? "home" : route.type === "settings" || route.type === "missing" || searching ? "none" : state.space;
    document.body.dataset.space = space;
    updateSpaceNavigation(space);
    // A list page's sidebar holds only the list's sections, under "On this list", drawn in the
    // same panel as a card's "On this page", so the section being read is marked the same way.
    // Study sidebars hides a space's section navigation (Learn, Practice, Arena). A list page's
    // sidebar is not that: it is the list's own "On this list" and its page tools, like a card's
    // "On this page", so it stays (the setting once hid it too, from 2026-11-28 to 2026-12-12).
    const noSidebar = (state.studySidebars === "hide" && !!SPACE_SECTIONS[space] && route.type !== "list") || onLanding || searching || ["problems", "problem", "browse", "lists", "settings", "learn", "missing"].includes(route.type)
      || (route.type === "space" && (route.practiceSet || route.playing || route.review || route.studySet || !SPACE_SECTIONS[route.name]))
      || (route.type === "list" && !$content.querySelector(".list-section[id]"));
    const $tree = document.getElementById("formula-nav");
    if ($tree) $tree.hidden = route.type === "list";
    const $layout = document.querySelector(".layout");
    if ($layout) $layout.classList.toggle("no-sidebar", noSidebar);
    // The Lists surfaces get category navigation instead of the formula tree. Both live in
    // #sidebar at once and only visibility is toggled: buildSidebar() runs once at startup
    // and owns the delegated click listener, so rebuilding it per route would attach a
    // duplicate listener every time.
    updateNavActive();
    markSpaceSection(route);
    syncSidebarAvailability();
    updateGearActive();
    if (route.type === "list") buildListToc();
    else if (route.type !== "formula") clearPageToc();
    if (route.type === "list" && pendingRename === route.listId) { pendingRename = null; startListRename(route.listId); }
    // Showing or hiding the sidebar changes the card width, so the formulas are fitted again.
    fitCardFormulas($content);
    updatePageTitle(getRoute());   // a page may have corrected its address while it was drawn
    document.body.classList.remove("app-pending");
    document.documentElement.classList.remove("startup-loading");
    pageDrawn = true; arriving = false;
    return true;
  }

  // Math in a name, written for plain text (the browser tab): $\frac{a}{b}$ reads a/b, $\sqrt{x}$
  // reads √x, $\le$ reads ≤, rather than "fracab".
  const TEX_SYMBOLS = { le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠", pm: "±", cdot: "·", times: "×", div: "÷",
    infty: "∞", pi: "π", theta: "θ", alpha: "α", beta: "β", gamma: "γ", delta: "δ", phi: "φ", omega: "ω", sum: "∑", prod: "∏",
    angle: "∠", triangle: "△", circ: "°", equiv: "≡", approx: "≈", to: "→", in: "∈", ldots: "…", cdots: "⋯", dots: "…" };
  function texToPlain(str) {
    let t = String(str).replace(/\$([^$]*)\$/g, (m, tex) => {
      let x = tex.replace(/\\left|\\right|\\,|\;|\\!|\\displaystyle/g, "").replace(/\\(?:text|mathrm|operatorname|mathbf|mathit)\{([^{}]*)\}/g, "$1");
      for (let i = 0; i < 4; i++) x = x.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (m2, a, b) => (a.length > 1 ? `(${a})` : a) + "/" + (b.length > 1 ? `(${b})` : b))
        .replace(/\\sqrt\{([^{}]*)\}/g, (m2, a) => "√" + (a.length > 1 ? `(${a})` : a));
      x = x.replace(/\\([a-zA-Z]+)/g, (m2, w) => TEX_SYMBOLS[w] || w).replace(/\\/g, "");
      return x.replace(/[{}]/g, "");
    });
    return t.replace(/\$/g, "").replace(/\s+/g, " ").trim();
  }
  function updatePageTitle(route, paper) {
    const brand = "Competition Math Reference";
    let label;
    if (route.type === "home" && state.query.trim()) label = "Search: " + state.query.trim();
    else if (route.type === "home" && state.landing) label = "";
    else if (route.type === "formula") label = route.entry.formula.name;
    else if (route.edit) label = "Edit " + getList(route.listId).name;
    else if (route.type === "problem") label = refShort(PROBLEM_BY_SLUG[route.slug].ref);
    else if (route.type === "problems") {
      // The paper's tab may name only the round ("Algebra"), so the contest's name goes before it.
      const selected = $content.querySelector('.ct-papers [aria-selected="true"]'), fam = FAM_BY_SLUG[route.fam] || route.fam;
      const name = paper || (selected && (route.paper || selected.getClientRects().length) ? selected.textContent.trim() : fam);
      label = /^\d{4}/.test(name) ? name : route.year + " " + (name.includes(fam) ? name : fam + " " + name);
    } else if (route.type === "learn") label = route.title;
    else if (route.practiceSet && topicPracticeSet) label = [topicPracticeSet.status === 'finished' ? route.practiceReview ? 'Review' : 'Results' : null, isMock(topicPracticeSet) ? 'Mock set' : 'Practice set', practiceSetLabel(topicPracticeSet)].filter(Boolean).join(' · ');
    else label = $content.querySelector("h1, h2")?.textContent || SPACES[state.space]?.label;
    label = texToPlain(String(label || "").replace(/<[^>]*>/g, ""));
    document.title = label && label !== brand ? label + " — " + brand : brand;
  }

  // ---------- Sidebar ----------




  const LIST_KINDS = [["route", "Study Lists"], ["core", "Starting Points"],
                      ["configuration", "Configurations"], ["thinking", "Ways of Thinking"], ["curiosity", "Curiosities"]];

  function buildSidebar() {
    // The current space supplies either a subject tree or links to its landing-page sections.
    const order = ["formulas", "methods", "patterns", "learn", "practice", "arena"];
    const byGroup = new Map(order.map(g => [g, []]));
    SECTIONS.forEach(section => byGroup.get(groupOf(section)).push(section));
    const spaceRows = group => `<div class="nav-section nav-home-section open">
      <button type="button" class="nav-section-btn nav-space-toggle active" aria-expanded="true" aria-controls="nav-subs-${group}">
        <span>${SPACES[group].label}</span>${uiIcon("chevron-right")}
      </button>
      <div class="nav-subs" id="nav-subs-${group}"><div class="nav-subs-inner">
        ${SPACE_SECTIONS[group].map(([id, title]) =>
          `<a class="nav-sub-link nav-space-link" href="#/${group}" data-goto="${id}">${title}</a>`).join("")}
      </div></div>
    </div>`;
    // A Methods or Patterns subject row opens onto its groups, as a Formulas subject row opens
    // onto its topics.
    const subjectRows = section => section.subsections.map((sub, i) => `
      <div class="nav-section" data-section="${section.id}" data-subject="${i}">
        <button class="nav-section-btn" data-section="${section.id}" data-subject="${i}">
          <span>${sub.title}</span>
          <span class="nav-count">${sub.formulas.length}</span>
        </button>
        <div class="nav-subs"><div class="nav-subs-inner">
          ${(sub.groups || []).map((g, j) =>
            `<a class="nav-sub-link" href="${escapeAttr(sectionHash(section.id, { sub:i, cluster:j }))}" data-section="${section.id}" data-sub="${i}" data-cluster="${j}">${g.title}</a>`).join("")}
        </div></div>
      </div>`).join("");
    const formulaRows = section => `
      <div class="nav-section" data-section="${section.id}">
        <button class="nav-section-btn" data-section="${section.id}">
          <span>${section.title}</span>
          <span class="nav-count">${sectionCount(section)}</span>
        </button>
        <div class="nav-subs"><div class="nav-subs-inner">
          ${section.subsections.map((sub, i) =>
            `<a class="nav-sub-link" href="${escapeAttr(sectionHash(section.id, { topic:i }))}" data-section="${section.id}" data-sub="${i}">${sub.title}</a>`).join("")}
        </div></div>
      </div>`;
    $sidebar.innerHTML = `<div id="formula-nav">` + order.map(group => `
      <div class="nav-group" data-group="${group}">
        <div class="nav-space-head">
          <span class="nsh-label">${SPACES[group].label}</span><button type="button" class="nsh-info" data-info="${group}" aria-label="About ${SPACES[group].label}" aria-expanded="false">${uiIcon("info")}</button>
          <span class="nsh-ask">${SPACES[group].ask}</span>
        </div>
        <div class="nav-group-body"><div class="nav-group-inner">
          ${SPACE_SECTIONS[group] ? spaceRows(group) : byGroup.get(group).map(section => bySubject(section) ? subjectRows(section) : formulaRows(section)).join("")}
        </div></div>
      </div>`).join("") + `</div><nav class="page-toc" id="page-toc" aria-label="On this page" hidden></nav>`;

    $sidebar.addEventListener("click", e => {
      const spaceToggle = e.target.closest(".nav-space-toggle");
      if (spaceToggle) {
        const expanded = spaceToggle.closest(".nav-section").classList.toggle("open");
        spaceToggle.setAttribute("aria-expanded", String(expanded));
        document.getElementById(spaceToggle.getAttribute("aria-controls")).inert = !expanded;
        return;
      }
      const btn = e.target.closest(".nav-section-btn");
      const link = e.target.closest(".nav-sub-link[data-section]");
      if (link && (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
      // In the mobile drawer, the first tap on a section opens it (revealing its
      // sub-subjects) and keeps the drawer up; tapping that same (already-open)
      // section again takes you to its main page and closes the drawer. A
      // sub-subject tap always jumps there and closes.
      // A subsection the filters have emptied is not on the page, so its link does nothing.
      if (link && navLinkCount(...navLinkArgs(link)) === 0) { e.preventDefault(); return; }
      if (link) closeDrawer();
      if (btn) {
        const secId = btn.dataset.section;
        const subj = btn.dataset.subject === undefined ? null : +btn.dataset.subject;
        const onSection = getRoute().type === "home" && !state.query.trim();
        const alreadyOpen = document.body.classList.contains("nav-open") && onSection
          && state.activeSectionId === secId && state.activeSub === subj;
        if (alreadyOpen) { closeDrawer(); window.scrollTo({ top: 0 }); return; }
        // On desktop, the header of the subject you are in folds its list away (and unfolds it
        // again), so the other subjects are easier to reach; another subject's header opens it.
        const key = secId + ":" + subj;
        if (onSection && state.activeSectionId === secId && state.activeSub === subj && !document.body.classList.contains("nav-open")) {
          state.navCollapsed = state.navCollapsed === key ? null : key;
          updateNavActive();
          return;
        }
        state.navCollapsed = null;
        clearSearch();
        goHash(sectionHash(secId, { sub: subj }));
      } else if (link) {
        e.preventDefault();
        clearSearch();
        const linkSec = SECTIONS.find(x => x.id === link.dataset.section);
        const cl = link.dataset.cluster === undefined ? null : +link.dataset.cluster;
        groupPinned = cl != null;
        goHash(bySubject(linkSec)
          ? sectionHash(linkSec.id, { sub: +link.dataset.sub, cluster: cl })
          : sectionHash(linkSec.id, { topic: +link.dataset.sub }));
      }
    });
  }

  function updateNavActive() {
    // Scoped to #formula-nav: #list-nav now emits the same classes, and this function owns
    // only the formula tree. The null guards are belt and braces on top of that.
    const tree = document.getElementById("formula-nav");
    if (!tree) return;
    const onHome = getRoute().type === "home";
    const open = openGroupId();
    tree.querySelectorAll(".nav-group").forEach(el => {
      const mine = el.dataset.group === open;
      el.classList.toggle("open", mine);
      el.hidden = !mine;
    });
    tree.querySelectorAll(".nav-sub-link[data-section]").forEach(a => {
      a.classList.toggle("active", onHome && !state.landing && !state.query.trim() && !state.adv
        && a.dataset.section === state.activeSectionId
        && (a.dataset.cluster === undefined
          ? +a.dataset.sub === state.activeTopic
          : +a.dataset.sub === state.activeSub && +a.dataset.cluster === state.activeCluster));
      const empty = navLinkCount(...navLinkArgs(a)) === 0;
      a.classList.toggle("nav-empty", empty);
      if (empty) {
        a.setAttribute("aria-disabled", "true");
        a.tabIndex = -1;
        a.title = "No cards here match the current filters";
      } else {
        a.removeAttribute("aria-disabled");
        a.removeAttribute("tabindex");
        a.removeAttribute("title");
      }
    });
    // Keep the marked link on screen inside the sidebar itself (never moving the page).
    const mark = tree.querySelector(".nav-sub-link.active");
    if (mark && $sidebar.scrollHeight > $sidebar.clientHeight) {
      const sr = $sidebar.getBoundingClientRect(), mr = mark.getBoundingClientRect();
      if (mr.top < sr.top + 40) $sidebar.scrollTop -= (sr.top + 40 - mr.top);
      else if (mr.bottom > sr.bottom - 40) $sidebar.scrollTop += (mr.bottom - sr.bottom + 40);
    }
    tree.querySelectorAll(".nav-section[data-section]").forEach(el => {
      const isActive = onHome && !state.query.trim() && !state.adv && !state.landing
                       && el.dataset.section === state.activeSectionId
                       && (el.dataset.subject === undefined || +el.dataset.subject === state.activeSub);
      const expanded = isActive && state.navCollapsed !== el.dataset.section + ":" + (el.dataset.subject === undefined ? null : +el.dataset.subject);
      el.classList.toggle("open", expanded);
      const subs = el.querySelector(".nav-subs"), btn = el.querySelector(".nav-section-btn");
      if (subs) {
        subs.id = "nav-subs-" + el.dataset.section + "-" + (el.dataset.subject ?? "all");
        subs.inert = !expanded;
      }
      if (btn) {
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-expanded", String(expanded));
        if (subs) btn.setAttribute("aria-controls", subs.id);
      }
    });
    // The counts beside subjects follow the filter: with none set they are the totals.
    tree.querySelectorAll(".nav-section-btn").forEach(btn => {
      const c = btn.querySelector(".nav-count"), sec = SECTIONS.find(x => x.id === btn.dataset.section);
      if (!c || !sec) return;
      const cards = btn.dataset.subject !== undefined
        ? sec.subsections[+btn.dataset.subject].formulas
        : [].concat(...sec.subsections.map(sub => sub.formulas));
      c.textContent = filterActive() ? cards.filter(passesFilter).length : cards.length;
    });
  }

  function clearSearch() {
    state.query = "";
    $search.value = "";
    state.adv = null;
    backFromSearch = null;
  }

  // ---------- Events ----------

  let searchTimer = null;
  // Emptying the box goes back to the page the search was started from, at the place it had, or to
  // the front page when the search was opened by its address.
  let keepSearchFocus = false;
  function applySearchQuery(value) {
    const was = state.query.trim(), now = value.trim();
    if (now) { showSearch(value); return; }
    state.query = value;
    if (!was || getRoute().searchQuery == null) { if (was) render(); return; }
    keepSearchFocus = true;
    if (history.state?.typed) history.back();
    else { history.replaceState(null, "", location.pathname + location.search); renderCurrentPage(false); keepSearchFocus = false; }
  }
  // The search box must not move the page (owner, 2026-11-08). What moved it, on focus and again on
  // every key typed, was the page's scroll-padding: the box sits in the strip it calls obscured, so the
  // browser scrolled to bring it out. css/styles.css lifts the padding while the top bar has the focus.
  // A click or a tap also puts the caret at the end, where a query is edited.
  $search.addEventListener("mousedown", e => {
    if (e.button !== 0 || document.activeElement === $search || e.sourceCapabilities?.firesTouchEvents) return;
    e.preventDefault();
    $search.focus({ preventScroll: true });
    const n = $search.value.length;
    try { $search.setSelectionRange(n, n); } catch (err) {}
  });
  // A tap: focus on the finger's release (allowed there, as the tap is still the user's gesture).
  $search.addEventListener("touchend", e => {
    if (document.activeElement === $search || e.touches.length) return;
    e.preventDefault();
    $search.focus({ preventScroll: true });
    const n = $search.value.length;
    try { $search.setSelectionRange(n, n); } catch (err) {}
  }, { passive: false });
  $search.addEventListener("focus", loadLessonIndex, { once: true });
  $search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    if (/^\s*special:/i.test($search.value)) { refreshCommandSuggestions(); return; }
    hideSuggest();
    searchTimer = setTimeout(() => {
      applySearchQuery($search.value);
    }, 120);
  });

  // Enter in the search box just commits the query and leaves the field (blurs);
  // it stays on the results list rather than jumping into the top hit.
  $search.addEventListener("keydown", e => {
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !$suggest.hidden) {
      e.preventDefault();
      moveSuggestion(e.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (e.key === "Escape" && !$suggest.hidden) { hideSuggest(); return; }
    if (e.key !== "Enter") return;
    e.preventDefault();
    clearTimeout(searchTimer);
    if (/^\s*special:/i.test($search.value)) {
      const act = activeSuggestion();
      if (act) { act.click(); $search.blur(); return; }
      if (runCommand($search.value)) { hideSuggest(); $search.blur(); return; }
      refreshCommandSuggestions();
      return;
    }
    applySearchQuery($search.value);
    $search.blur();
  });

  // Scroll speed. Each wheel step is scaled and applied to the innermost box that can still
  // scroll that way (a sidebar, a dialog), else the page. Small steps, a trackpad's, are applied
  // at once, as they already arrive many times a second; a mouse wheel's large notches glide to
  // their target so the page does not jump. Pinch-zoom (ctrl+wheel) and sideways scrolling are
  // left to the browser.
  let wheelAnim = null;
  // A box that contains its scrolling (overscroll-behavior, as dropdowns and dialogs do) keeps
  // the step even at its end, so the page behind it does not move.
  function scrollerFor(target, dy) {
    for (let el = target instanceof Element ? target : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (el.scrollHeight <= el.clientHeight + 1 || !/(auto|scroll)/.test(cs.overflowY)) continue;
      const atTop = el.scrollTop <= 0, atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if (!(dy < 0 && atTop) && !(dy > 0 && atEnd)) return el;
      if (cs.overscrollBehaviorY && cs.overscrollBehaviorY !== "auto") return el;
    }
    return null;
  }
  const scrollPos = el => el ? el.scrollTop : window.scrollY;
  const scrollMax = el => el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
  // Instant, not the page's CSS smooth scrolling: the glide below is its own animation.
  const scrollSet = (el, y) => { if (el) el.scrollTo({ top: y, behavior: "instant" }); else window.scrollTo({ top: y, behavior: "instant" }); };
  document.addEventListener("wheel", e => {
    const k = SCROLL_FACTOR[state.scroll] || 1;
    if (k === 1 || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1) * k;
    const el = scrollerFor(e.target, dy);
    e.preventDefault();
    const clampTo = y => Math.max(0, Math.min(scrollMax(el), y));
    if (window.AppAccessibility.reducedMotion() || (e.deltaMode === 0 && Math.abs(e.deltaY) < 40)) {
      if (wheelAnim) { cancelAnimationFrame(wheelAnim.raf); wheelAnim = null; }
      scrollSet(el, clampTo(scrollPos(el) + dy));
      return;
    }
    // A glide in progress keeps its target and adds to it; otherwise start from where the page is.
    if (!wheelAnim || wheelAnim.el !== el) wheelAnim = { el, to: scrollPos(el), raf: 0 };
    wheelAnim.to = clampTo(wheelAnim.to + dy);
    if (wheelAnim.raf) return;
    const step = () => {
      const a = wheelAnim;
      if (!a) return;
      const cur = scrollPos(a.el), diff = a.to - cur;
      if (window.AppAccessibility.reducedMotion()) { scrollSet(a.el, a.to); wheelAnim = null; return; }
      if (Math.abs(diff) < 2) { scrollSet(a.el, a.to); wheelAnim = null; return; }
      scrollSet(a.el, cur + diff * 0.28);
      // Stop if something else holds the page still (its end, or the reader dragging the bar).
      if (Math.abs(scrollPos(a.el) - cur) < 0.5) { wheelAnim = null; return; }
      a.raf = requestAnimationFrame(step);
    };
    wheelAnim.raf = requestAnimationFrame(step);
  }, { passive: false });

  // The "i" beside a space's name in the sidebar: what the space is for and what was recently
  // opened in it, in a centered dialog like Filters. It closes on the backdrop, the close
  // button, Escape, or opening anything in it.
  let infoEl = null;
  function closeSpaceInfo(restore = true) {
    if (!infoEl) return;
    const el = infoEl;
    infoEl = null;
    document.querySelector('.nsh-info[aria-expanded="true"]')?.setAttribute('aria-expanded', 'false');
    el.remove();
    releaseModal(el, restore);
  }
  const labelSample = tier => `<span class="tagpill tagpill-${tier}"><span class="tp-tier">${TIER_LABELS[tier][0]}</span></span>`;
  function openSpaceInfo(button) {
    closeSpaceInfo();
    const name = button.dataset.info;
    const recent = SPACE_SECTIONS[name] ? "" : recentRowsHtml(6, KINDS_OF_SPACE[name]);
    infoEl = document.createElement("div");
    infoEl.className = "modal-overlay";
    infoEl.innerHTML = `
      <div class="modal info-modal" role="dialog" aria-label="About ${SPACES[name].label}" data-tint="${name}">
        <div class="modal-head">
          <h3>${SPACES[name].label}</h3>
          <button class="modal-close" aria-label="Close">${uiIcon("close")}</button>
        </div>
        <div class="info-body">
          <p class="info-ask">${SPACES[name].ask}</p>
          <p class="info-intro">${SPACE_INTROS[name]}</p>
          ${SPACE_SECTIONS[name] ? "" : `<div class="info-label">The label on a card</div>
            <dl class="info-labels">
              <div><dt>${labelSample("amc")}</dt><dd>You first need this card for the AMC 10 or 12.</dd></div>
              <div><dt>${labelSample("aime-early")}</dt><dd>You first need it for AIME problems 1 to 10.</dd></div>
              <div><dt>${labelSample("aime-late")}</dt><dd>You first need it for AIME problems 11 to 15.</dd></div>
              <div><dt>${labelSample("olympiad")}</dt><dd>It goes beyond the AMC and AIME.</dd></div>
              <div><dt>HIGH, MED, LOW</dt><dd>${CARD_LABEL_NOTES.importance}</dd></div>
            </dl>`}
          ${SPACE_SECTIONS[name] ? "" : `<div class="info-label">Recently opened</div>
            ${recent ? `<div class="rc-list info-recent">${recent}</div>` : `<p class="hp-empty">Nothing opened here yet.</p>`}`}
        </div>
      </div>`;
    document.body.appendChild(infoEl);
    infoEl.addEventListener("click", e => {
      const a = e.target.closest("a");
      // A link here is a fresh navigation: drop any search still in the box, or the page
      // would keep showing the results and the link would seem to do nothing.
      if (a && (state.query.trim() || state.adv)) {
        clearSearch();
        if (a.getAttribute("href") === location.hash) { e.preventDefault(); render(); }
      }
      // Following a link goes somewhere new, so the focus is not sent back to the "i".
      if (e.target === infoEl || e.target.closest(".modal-close") || a) closeSpaceInfo(!a);
    });
    renderMath(infoEl);
    button.setAttribute('aria-expanded', 'true');
    trapModal(infoEl, ".modal-close");
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest(".nsh-info");
    if (btn) openSpaceInfo(btn);
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !infoEl) return;
    e.preventDefault();
    closeSpaceInfo();
  });
  // A popup belongs to the page it was opened on: Back, Forward or a link closes it, and a question it
  // asked counts as cancelled.
  window.addEventListener("hashchange", () => {
    closeSpaceInfo(false); closeAdvanced(false); closeSettings(false); closeListMenu();
    document.querySelectorAll("dialog.app-confirm[open]").forEach(d => d.close("cancel"));
  });

  // Space switcher in the top bar: Learn and Practice open their own pages; the other spaces
  // open the subject last visited in them.
  const $spaceSwitch = document.getElementById("space-switch");
  // Formulas, Methods and Patterns sit behind one Reference menu at every width (owner,
  // 2026-11-11; on a narrow phone since 2026-10-31).
  const $refBtn = document.getElementById("space-ref-btn"), $refMenu = document.getElementById("space-ref-menu");
  const $refCurrent = document.getElementById("space-ref-current");
  function updateSpaceNavigation(space) {
    const destinations = $spaceSwitch?.querySelectorAll("[data-space-go]") || [];
    for (const button of destinations) {
      if (button.dataset.spaceGo === space) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    if (!$refBtn || !$refCurrent) return;
    const current = $refMenu?.querySelector('[aria-current="page"]');
    if (current) {
      $refCurrent.textContent = SPACES[space].label + " is the current section.";
      $refBtn.setAttribute("aria-describedby", $refCurrent.id);
    } else {
      $refBtn.removeAttribute("aria-describedby");
    }
  }
  function closeRefMenu(restoreFocus = false) {
    if (!$refMenu || $refMenu.hidden) return;
    $refMenu.hidden = true;
    $refBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) $refBtn.focus({ preventScroll: true });
  }
  if ($refBtn && $refMenu) {
    const ref = $refBtn.closest(".space-ref");
    $refBtn.addEventListener("click", event => {
      if (!$refMenu.hidden) {
        closeRefMenu(true);
        return;
      }
      $refMenu.hidden = false;
      $refBtn.setAttribute("aria-expanded", "true");
      // Keyboard activation enters the disclosure. Pointer activation keeps its native focus.
      if (event.detail === 0) {
        const target = $refMenu.querySelector('[aria-current="page"]') || $refMenu.querySelector("a");
        target?.focus({ preventScroll: true });
      }
    });
    document.addEventListener("click", e => { if (!ref.contains(e.target)) closeRefMenu(); });
    ref.addEventListener("focusout", e => {
      if (e.relatedTarget && !ref.contains(e.relatedTarget)) closeRefMenu();
    });
    ref.addEventListener("keydown", e => {
      if (e.key !== "Escape" || $refMenu.hidden) return;
      e.preventDefault();
      e.stopPropagation();
      closeRefMenu(true);
    });
  }
  // A phone's and a tablet's search box get a shorter placeholder; the long one would be cut off.
  (() => {
    const box = document.getElementById("search-input"), mq = window.matchMedia && window.matchMedia("(max-width: 900px)");
    if (!box || !mq) return;
    const tablet = window.matchMedia("(max-width: 1080px)");
    const long = box.getAttribute("placeholder");
    const fit = () => box.setAttribute("placeholder", mq.matches ? "Search\u2026" : tablet.matches ? "Search the reference\u2026" : long);
    fit();
    for (const q of [mq, tablet]) if (q.addEventListener) q.addEventListener("change", fit);
  })();
  if ($spaceSwitch) $spaceSwitch.addEventListener("click", e => {
    const b = e.target.closest("[data-space-go]");
    if (!b || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   // a new tab opens by the link itself
    e.preventDefault();
    closeRefMenu();
    clearSearch();
    closeDrawer();
    state.landing = false;
    const go = b.dataset.spaceGo;
    const to = SPACE_SECTIONS[go] ? "#/" + go : spaceEntry(go);
    goHash(to);
    window.scrollTo({ top: 0 });
  });

  // Brand → back to the start (top of the first section).
  const $brand = document.getElementById("brand-home");
  if ($brand) $brand.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearSearch();
    goHash("");   // the logo returns to the front page
  });

  // Mobile section drawer: the hamburger slides the sidebar in over a backdrop.
  const $navToggle = document.getElementById("nav-toggle");
  const $navBackdrop = document.getElementById("nav-backdrop");
  const drawerMedia = window.matchMedia('(max-width: 760px)');
  function syncSidebarAvailability() {
    const open = document.body.classList.contains('nav-open');
    $sidebar.inert = drawerMedia.matches && !open;
    $navToggle?.setAttribute('aria-expanded', String(open));
    $navToggle?.setAttribute('aria-label', open ? 'Close section menu' : 'Open section menu');
  }
  function drawerItems() {
    return [...$sidebar.querySelectorAll('a[href], button:not([disabled])')].filter(el => !el.closest('[inert]') && el.getClientRects().length);
  }
  function openDrawer() {
    document.body.classList.add("nav-open");
    if ($navBackdrop) $navBackdrop.hidden = false;
    syncSidebarAvailability();
    drawerItems()[0]?.focus({ preventScroll:true });
  }
  function closeDrawer(restore = false) {
    if (!document.body.classList.contains("nav-open")) return;
    document.body.classList.remove("nav-open");
    if ($navBackdrop) $navBackdrop.hidden = true;
    syncSidebarAvailability();
    if (restore) $navToggle?.focus({ preventScroll:true });
  }
  drawerMedia.addEventListener('change', () => { if (!drawerMedia.matches) closeDrawer(); syncSidebarAvailability(); });
  if ($navToggle) $navToggle.addEventListener("click", () => {
    if (document.body.classList.contains("nav-open")) closeDrawer(true); else openDrawer();
  });
  if ($navBackdrop) $navBackdrop.addEventListener("click", () => closeDrawer(true));
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || !document.body.classList.contains('nav-open') || openModals.length) return;
    if (e.key === "Escape") { e.preventDefault(); closeDrawer(true); }
    else if (e.key === 'Tab') {
      const items = drawerItems(), at = items.indexOf(document.activeElement);
      if (!items.length) return;
      if ((e.shiftKey && at <= 0) || (!e.shiftKey && (at < 0 || at === items.length - 1))) {
        e.preventDefault(); items[e.shiftKey ? items.length - 1 : 0].focus();
      }
    }
  });

  // Lists → the Lists part of the Learn page.
  const $listsBtn = document.getElementById("lists-btn");
  if ($listsBtn) $listsBtn.addEventListener("click", () => {
    clearSearch();
    if (location.hash === "#/learn") render(); else location.hash = "#/learn";
    seekPart("pr-study");
  });

  // Database → the problem-database browse page.
  const $dbBtn = document.getElementById("db-btn");
  if ($dbBtn) $dbBtn.addEventListener("click", () => {
    clearSearch();
    if (getRoute().type === "problems") return;
    if (location.hash === "#/problems") render(); else location.hash = "#/problems";
    window.scrollTo({ top: 0 });
  });

  // Light, dark or the device's own theme (persisted; default light), chosen on the Settings page rather than
  // by a lone topbar toggle. The early inline script in index.html applies the saved choice
  // before paint to avoid a flash, which is why this keeps its own localStorage key instead of
  // joining mq-settings — that store is parsed far too late to help.
  function setTheme(v) {
    const next = v === "dark" || (v === "device" && deviceDark.matches) ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    return next;
  }
  function applyTheme(v) {
    themeChoice = v; setTheme(v);
    try { localStorage.setItem("theme", v); } catch (e) { /* ignore */ }
  }
  // "Match device" follows the device while the app is open, too.
  deviceDark.addEventListener?.("change", () => { if (themeChoice === "device") setTheme(themeChoice); });

  // The sidebar is built once at startup and owns a delegated listener, so wiki mode cannot
  // rebuild it. A root attribute lets CSS fold the subsection lists away instead.
  function applyLayout() {
    const r = document.documentElement;
    r.setAttribute("data-layout", state.layout);
    r.setAttribute("data-density", state.density);
    r.setAttribute("data-text", state.text);
    r.setAttribute("data-tags", state.tags ? "on" : "off");
    r.setAttribute("data-captions", state.captions);
    r.setAttribute("data-cols", state.cols);
    r.dataset.studySidebars = state.studySidebars;
    r.dataset.bookRail = state.bookRail;
  }

  // The latex a card shows. A card may carry latexPlain, the same statement written out
  // instead of in sigma notation; only some do, and the rest simply keep their own form.
  function latexFor(f) {
    return (state.notation === "expanded" && f.latexPlain) ? f.latexPlain : f.latex;
  }

  // The same choice inside a write-up. Key forms write a sum both ways as
  // \alt{sigma form}{expanded form}, and this keeps the branch the reader asked for before
  // KaTeX ever sees the text, so the page holds one form, not a visible one and a hidden one,
  // and a copied formula is the one on screen. Braces escaped as \{ \} (set braces) are
  // not grouping braces and are skipped when matching.
  function notate(text) {
    if (!text || text.indexOf("\\alt{") < 0) return text;
    const pick = state.notation === "expanded" ? 1 : 0;
    let out = "", i = 0;
    for (;;) {
      const j = text.indexOf("\\alt{", i);
      if (j < 0) return out + text.slice(i);
      out += text.slice(i, j);
      const groups = [];
      let k = j + 4;
      while (groups.length < 2 && text[k] === "{") {
        let depth = 0;
        const st = k;
        for (; k < text.length; k++) {
          if (text[k - 1] === "\\") continue;
          if (text[k] === "{") depth++;
          else if (text[k] === "}" && --depth === 0) break;
        }
        groups.push(text.slice(st + 1, k));
        k++;
      }
      if (groups.length < 2) { out += "\\alt"; i = j + 4; continue; }
      out += groups[pick];
      i = k;
    }
  }
  applyLayout();

  // Links that open a page at one of its parts (the home page's "Make a list" goes to the new-list
  // box and "Open a list" to the Study lists section of the Learn page): once the page has
  // rendered, scroll the part into view, a text box centred with the cursor in it, a section
  // with its heading just under the top bar.
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-goto]");
    if (!a || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    closeDrawer();
    seekPart(a.getAttribute("data-goto"), a.hasAttribute("data-goto-center"), a.hash, a.classList.contains("nav-space-link"));
  });
  function seekPart(id, center, targetHash = location.hash, focusHeading = false) {
    let tries = 0;
    const seek = () => {
      if (location.hash !== targetHash) return;
      const el = document.getElementById(id);
      if (el) {
        if (focusHeading) {
          const heading = el.querySelector("h3");
          if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
          }
        }
        if (center) {
          // Centred in the screen below the top bar (Practice's Contests link, owner, 2026-10-31).
          const bar = document.querySelector(".topbar"), barH = bar ? bar.offsetHeight : 0;
          const r = el.getBoundingClientRect(), room = window.innerHeight - barH;
          const top = r.top + window.scrollY - barH - Math.max(14, (room - r.height) / 2);
          window.scrollTo({ top: Math.max(0, top), behavior: window.AppAccessibility.scrollBehavior() });
        } else if (el.tagName === "INPUT") {
          (el.closest(".hp-panel") || el).scrollIntoView({ block: "center" });
          el.focus({ preventScroll: true });
        } else {
          const bar = document.querySelector(".topbar");
          window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 14), behavior: "instant" });
          const route = getRoute();
          if (route.type === "space" && SPACE_SECTIONS[route.name]?.some(([sectionId]) => sectionId === id)) {
            spaceSectionPinned = { id, y: window.scrollY };
            markSpaceSection(route);
          }
        }
      } else if (++tries < 600 && (tries < 40 || $content.querySelector(".route-status[role=status]"))) setTimeout(seek, 25);
    };
    setTimeout(seek, 0);
  }

  // Settings → the preferences page.
  const $settingsBtn = document.getElementById("settings-btn");
  if ($settingsBtn) $settingsBtn.addEventListener("click", () => {
    clearSearch();
    if (getRoute().type === "settings") return;
    if (location.hash === "#/settings") render(); else location.hash = "#/settings";
    window.scrollTo({ top: 0 });
  });

  // ---------- Dialogs: focus goes in, stays in, and comes back ----------
  // Filters, Browse by tag and a space's "i" box are modal (a report, 2026-10-31): opening one
  // moves the keyboard focus into it, Tab and Shift+Tab cycle inside it, nothing behind it can be
  // reached (the "/" shortcut included), and closing it returns the focus to whatever opened it.
  const openModals = [];
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trapModal(overlay, first) {
    const dlg = overlay.querySelector('[role="dialog"]') || overlay;
    dlg.setAttribute("aria-modal", "true");
    if (!dlg.hasAttribute("tabindex")) dlg.tabIndex = -1;
    const items = () => [...dlg.querySelectorAll(FOCUSABLE)].filter(el => el.getClientRects().length);
    const m = { overlay, dlg, opener: document.activeElement };
    m.onKey = e => {
      if (e.key !== "Tab" || openModals[openModals.length - 1] !== m) return;
      const f = items();
      if (!f.length) { e.preventDefault(); dlg.focus(); return; }
      const a = document.activeElement, i = f.indexOf(a);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    };
    // Focus that lands behind the dialog (a click on the page through some gap, a script) is
    // brought back in.
    m.onFocusIn = e => {
      if (openModals[openModals.length - 1] !== m || dlg.contains(e.target)) return;
      const f = items();
      (f[0] || dlg).focus({ preventScroll: true });
    };
    document.addEventListener("keydown", m.onKey, true);
    document.addEventListener("focusin", m.onFocusIn, true);
    openModals.push(m);
    const start = (first && dlg.querySelector(first)) || items().find(el => !el.classList.contains("modal-close")) || items()[0] || dlg;
    start.focus({ preventScroll: true });
    return m;
  }
  function releaseModal(overlay, restore = true) {
    const k = openModals.findIndex(m => m.overlay === overlay);
    if (k < 0) return;
    const m = openModals.splice(k, 1)[0];
    document.removeEventListener("keydown", m.onKey, true);
    document.removeEventListener("focusin", m.onFocusIn, true);
    if (restore && m.opener && m.opener.isConnected && typeof m.opener.focus === "function") m.opener.focus({ preventScroll: true });
  }

  // ---------- Filters popup ----------
  // One filter for the whole app: contest tier, importance within the subsection, and contest
  // level. The counts show how many cards each chip belongs to across the whole reference.
  function filterCounts() {
    const c = { tiers: {}, importances: {} };
    TIER_KEYS.forEach(k => { c.tiers[k] = 0; });
    IMP_TIERS.forEach(k => { c.importances[k] = 0; });
    ALL.forEach(e => {
      const t = tierKey(e.formula), i = e.formula.importance;
      if (t in c.tiers) c.tiers[t]++;
      if (i in c.importances) c.importances[i]++;
    });
    return c;
  }
  function updateGearActive() {
    const g = document.getElementById("filters-btn");
    if (g) g.classList.toggle("has-filters", filterActive());
  }
  let settingsEl = null;
  function onSettingsKey(e) { if (e.key === "Escape") closeSettings(); }
  function closeSettings(restore = true) {
    if (!settingsEl) return;
    const el = settingsEl;
    settingsEl = null;
    el.remove();
    releaseModal(el, restore);
    document.removeEventListener("keydown", onSettingsKey, true);
    updateGearActive();
  }
  function refreshSettingsControls() {
    if (!settingsEl) return;
    const af = state.filter;
    // Each chip says whether it is on to a screen reader as well as by its colour.
    settingsEl.querySelector("#s-state").textContent = filterActive()
      ? "Choices that aren’t blue are hidden. Tap one to show those cards again."
      : "Every card is shown now. Tap a choice to hide those cards.";
    settingsEl.querySelectorAll("[data-tier]").forEach(b => { const on = af.tiers.has(b.dataset.tier); b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
    settingsEl.querySelectorAll("[data-imp]").forEach(b => { const on = af.importances.has(b.dataset.imp); b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  }
  function afterFilterChange() {
    saveSettings(); updateGearActive(); render(); refreshSettingsControls();
  }
  // What the two halves of a card's label mean, in Filters and in About.
  const CARD_LABEL_NOTES = {
    aime: "AIME Early means AIME problems 1 to 10, and AIME Late means 11 to 15.",
    importance: "How much a card matters in its group, not how hard it is. Learn the High ones first."
  };
  function openSettings() {
    if (settingsEl) { closeSettings(); return; }
    const counts = filterCounts();
    const af = state.filter;
    const TIER_NAMES = { "amc": "AMC", "aime-early": "AIME Early (AIME-E)", "aime-late": "AIME Late (AIME-L)", "olympiad": "Olympiad" };
    const IMP_NAMES = { high: "High", medium: "Medium (MED)", low: "Low", lower: "Lower", lowest: "Lowest" };
    const chips = (keys, names, set, attr, count) => keys.map(k =>
      `<button type="button" class="filter-chip${set.has(k) ? " active" : ""}" aria-pressed="${set.has(k)}" data-${attr}="${k}">${names[k]} <span class="fc-count">${count[k] || 0}</span></button>`).join("");
    settingsEl = document.createElement("div");
    settingsEl.className = "modal-overlay app-wide";
    settingsEl.innerHTML = `
      <div class="modal settings-modal" role="dialog" aria-label="Filters">
        <div class="modal-head">
          <h3>Filters</h3>
          <button class="modal-close" aria-label="Close">${uiIcon("close")}</button>
        </div>
        <div class="settings-body">
          <p class="filter-state" id="s-state" role="status"></p>
          <div class="settings-group">
            <div class="settings-group-title">Contest</div>
            <p class="filter-note">Where you first need a card. ${CARD_LABEL_NOTES.aime}</p>
            <div class="filter-chips" id="s-tiers">${chips(TIER_KEYS, TIER_NAMES, af.tiers, "tier", counts.tiers)}</div>
          </div>
          <div class="settings-group">
            <div class="settings-group-title">Importance</div>
            <p class="filter-note">${CARD_LABEL_NOTES.importance}</p>
            <div class="filter-chips" id="s-imps">${chips(IMP_TIERS, IMP_NAMES, af.importances, "imp", counts.importances)}</div>
            <p class="settings-hint">Filters work wherever cards are listed, and the counts in the sidebar follow them. At least one choice in each row stays on.</p>
          </div>
          <div class="settings-actions"><button class="settings-reset" id="s-reset">Reset filters</button></div>
        </div>
      </div>`;
    document.body.appendChild(settingsEl);
    refreshSettingsControls();
    settingsEl.addEventListener("click", onSettingsClick);
    trapModal(settingsEl);
    setTimeout(() => document.addEventListener("keydown", onSettingsKey, true), 0);
  }
  function onSettingsClick(e) {
    if (e.target === settingsEl || e.target.closest(".modal-close")) { closeSettings(); return; }
    const af = state.filter;
    const flip = (set, k) => {
      if (set.has(k)) { if (set.size > 1) set.delete(k); } else set.add(k);
      afterFilterChange();
    };
    const tc = e.target.closest("[data-tier]");
    if (tc) { flip(af.tiers, tc.dataset.tier); return; }
    const ic = e.target.closest("[data-imp]");
    if (ic) { flip(af.importances, ic.dataset.imp); return; }
    if (e.target.closest("#s-reset")) {
      af.tiers = new Set(TIER_KEYS); af.importances = new Set(IMP_TIERS);
      afterFilterChange(); return;
    }
  }
  const $filters = document.getElementById("filters-btn");
  if ($filters) $filters.addEventListener("click", openSettings);
  const $adv = document.getElementById("adv-btn");
  if ($adv) $adv.addEventListener("click", openAdvanced);
  updateGearActive();

  // "/" jumps to search, except while typing in any other field: a widget that takes fractions
  // like 7/2 would otherwise lose the keystroke and the focus.
  const typingIn = el => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !openModals.length && document.activeElement !== $search && !typingIn(document.activeElement)) {
      e.preventDefault();
      // When the box is already on screen (the sticky top bar on a wide window), a plain focus()
      // still scrolled the page up by the scroll padding, so the page is told not to move. On a
      // narrow screen the bar scrolls away with the page, and then the box is brought into view.
      const r = $search.getBoundingClientRect();
      // The bar is at the top of the page, so going to the very top shows it; scrolling to just
      // short of the top let the cards above, still being typeset, push the page back down.
      if (r.top < 0 || r.bottom > innerHeight) { window.scrollTo({ top: 0, behavior: "instant" }); }
      $search.focus({ preventScroll: true });
      $search.select();
    } else if (e.key === "Escape" && document.activeElement === $search) {
      // Closes a search like emptying the box does; with none open the page behind isn't drawn again,
      // which moved a page still filling in.
      clearTimeout(searchTimer);
      $search.value = "";
      if (state.query.trim()) applySearchQuery("");
      $search.blur();
    }
  });

  // Hover previews for [[card links]]. mouseenter does not bubble, so delegate on
  // mouseover/mouseout and gate on which element the pointer actually crossed into.
  const studyPreviews = 'a[data-lesson-preview], a[data-topic-preview], a[data-practice-card], a[data-problem-preview], .contest-profile a[href^="#/browse/topics/"], .study-links a[href^="#/browse/topics/"], .insight-notes a[href^="#/browse/topics/"]';
  const hoverLinks = '.card-link, a.related-item[href^="#/f/"], a[href^="#/problem/"], ' + studyPreviews;
  function wireLinkPreviews(container) {
    container.addEventListener("focusin", event => {
      if (!event.target.matches(studyPreviews) || !event.target.matches(":focus-visible")) return;
      clearTimeout(cpTimer);
      cpTimer = setTimeout(() => { cpAt = null; showCardPreview(event.target); }, 400);
    });
    container.addEventListener("focusout", event => {
      if (event.target.matches(studyPreviews)) hideCardPreview();
    });
    container.addEventListener("mouseover", e => {
      const a = e.target.closest(hoverLinks);
      // Chart columns already have their own hover labels.
      if (!a || a.hasAttribute("data-tip")) return;
      clearTimeout(cpTimer); clearTimeout(cpHide);
      if (cpFor === a) return;
      const at = { x: e.clientX, y: e.clientY };
      cpTimer = setTimeout(() => { cpAt = at; showCardPreview(a); }, 400);
    });
    container.addEventListener("mouseout", e => {
      const a = e.target.closest(hoverLinks);
      if (!a) return;
      if (e.relatedTarget && (a.contains(e.relatedTarget) || (cpEl && cpEl.contains(e.relatedTarget)))) return;
      scheduleHideCardPreview();
    });
    container.addEventListener("click", e => { if (e.target.closest(hoverLinks)) hideCardPreview(); });
  }
  wireLinkPreviews($content);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") hideCardPreview();
  });
  window.addEventListener("scroll", hideCardPreview, { passive: true });
  window.addEventListener("hashchange", hideCardPreview);

  // navigator.clipboard is a secure-context API: it is undefined on a plain-http origin,
  // which is exactly what a classroom or LAN server is. Both copy buttons used to call it
  // with a bare .then(), so on such a deployment the click threw a TypeError and the reader
  // saw nothing at all. Try the modern API, fall back to the old textarea trick, and only
  // then admit defeat -- and say so out loud rather than failing silently.
  function copyText(str) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(str).catch(() => legacyCopy(str));
    }
    return legacyCopy(str);
  }
  function legacyCopy(str) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = str;
      // Off-screen rather than hidden: display:none cannot be selected.
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
      document.body.appendChild(ta);
      try {
        ta.select();
        document.execCommand("copy") ? resolve() : reject(new Error("execCommand refused"));
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }
  // Shared success/failure handling so both buttons behave the same way.
  function copyInto(btn, str, label) {
    copyText(str).then(() => {
      btn.textContent = "copied!";
      btn.classList.add("copied");
      setTimeout(() => { btn.textContent = label; btn.classList.remove("copied"); }, 1200);
    }).catch(() => {
      toast("Couldn't copy: this browser blocks clipboard access here.", 6000);
    });
  }

  $content.addEventListener("click", e => {
    if (e.target.closest("[data-history-back]")) { e.preventDefault(); history.back(); return; }
    const asyBtn = e.target.closest(".copy-asy-btn");
    if (asyBtn) {
      const svgs = [...$content.querySelectorAll(".detail .diagram svg")];
      if (svgs.length) {
        // Several figures go over as one paste, but a reader has to see where one ends and
        // the next begins, so they are fenced rather than merely concatenated.
        const asy = svgs.length === 1 ? svgToAsy(svgs[0]) : svgs.map((g, i) =>
          `// ---------- figure ${i + 1} of ${svgs.length} ----------\n${svgToAsy(g)}`
        ).join("\n\n");
        copyInto(asyBtn, asy, "Copy drawing code");
      }
      return;
    }
    const btn = e.target.closest(".copy-btn");
    if (btn) {
      copyInto(btn, toCopyLatex(btn.dataset.latex), "Copy formula code");
      return;
    }
    const starBtn = e.target.closest(".star-btn");
    if (starBtn) {
      const id = starBtn.dataset.star;
      const saved = toggleMembership("starred", id);
      noteStar(id, saved, starBtn);
      const route = getRoute();
      if (route.type === "list" || route.type === "lists") {
        render();
      } else {
        syncStarButtons(id);
        refreshAddListButtons(id);
      }
      return;
    }
    const sol = e.target.closest(".sol-toggle");
    if (sol) {
      const panel = document.getElementById(sol.dataset.target);
      panel.hidden = !panel.hidden;
      rememberSolution(sol.dataset.target, !panel.hidden);
      sol.textContent = panel.hidden ? "Show Solution" : "Hide Solution";
      return;
    }
    const tag = e.target.closest(".tag");
    if (tag) {
      openSearch(tag.dataset.tag);
      return;
    }
    const addlistBtn = e.target.closest(".addlist-btn");
    if (addlistBtn) { openListMenu(addlistBtn, addlistBtn.dataset.addlist); return; }
    const addRow = e.target.closest("[data-list-add-id]");
    if (addRow) {
      const box = addRow.closest("[data-list-add]");
      const listId = box.dataset.listAdd, fid = addRow.dataset.listAddId;
      const q = box.querySelector(".list-add-input").value;
      // The rows are still those of the last search for a moment after the text changes. Such a click adds nothing.
      if (q.trim() !== box.dataset.query) { clearTimeout(listAddTimer); renderListAddResults(box, listId, q); return; }
      toggleMembership(listId, fid);
      // Re-render the list so the count and the card grid pick the change up, then put the
      // search box back the way it was so several cards can be added in one go.
      render();
      const box2 = $content.querySelector("[data-list-add]");
      if (box2) {
        const input = box2.querySelector(".list-add-input");
        input.value = q;
        renderListAddResults(box2, listId, q);
        input.focus();
      }
      return;
    }
    const topicChip = e.target.closest(".topic-chip");
    if (topicChip) { goToTags([TOPICS_BY_ID[topicChip.dataset.topic].label]); window.scrollTo({ top: 0 }); return; }
    const grp = e.target.closest("[data-list-group]");
    if (grp) {
      const list = getList(grp.dataset.listGroup);
      if (!list) return;
      const apply = () => {
        if (list.builtin) {
          state.autoGroup = !state.autoGroup;
          saveSettings();
        } else {
          if (Array.isArray(list.groupedIds) && !grp.hasAttribute("data-regroup")) delete list.groupedIds;
          else list.groupedIds = shownIds.slice();
          saveLists();
        }
        render();
      };
      // Automatic groups come back with one click, so ungrouping them asks nothing (owner,
      // 2026-11-08); only custom sections ask first.
      apply();
      return;
    }
    if (e.target.closest("[data-edit-description], button[data-description]")) { editListDescription(); return; }
    const exp = e.target.closest("[data-list-export]");
    if (exp) { const l = getList(exp.dataset.listExport); if (l) openListExport(l); return; }
    const rn = e.target.closest("[data-list-rename]") || e.target.closest("[data-list-title]:not([contenteditable='true'])");
    if (rn) { startListRename(rn.dataset.listRename || rn.dataset.listTitle); return; }
    const del = e.target.closest("[data-list-delete]");
    if (del) {
      const l = getList(del.dataset.listDelete);
      if (l) appConfirm({ title: `Delete the list “${l.name}”?`, text: "The formulas themselves are not affected.", ok: "Delete list", danger: true })
        .then(yes => { if (yes) { deleteList(l.id); location.hash = "#/learn"; } });
      return;
    }
    const clr = e.target.closest("[data-list-clear]");
    if (clr) {
      const l = getList(clr.dataset.listClear);
      if (l) appConfirm({ title: `Remove all ${liveCount(l)} formulas from “${l.name}”?`, text: "The formulas themselves are not affected.", ok: "Remove all", danger: true })
        .then(yes => {
          if (!yes) return;
          l.ids = [];
          for (const key of ["customSections", "customOff"]) if (Array.isArray(l[key])) l[key].forEach(sec => { sec.ids = []; });
          saveLists(); render();
        });
      return;
    }
    // Each back link sets up what its page should show before it navigates: the search one puts
    // the saved query back (the box may have been edited since), the section one clears it.
    if (e.target.closest("[data-back-search]") && backFromSearch) {
      state.query = backFromSearch.query; $search.value = backFromSearch.query;
      state.adv = backFromSearch.adv;
    } else if (e.target.closest("[data-back-section]")) {
      clearSearch();
      state.landing = false;
    }
    if (e.target.closest("a")) return; // let real links (related items, back link) navigate
    const card = e.target.closest(".card[data-id]");
    if (card) {
      openFormula(card.dataset.id);
    }
  });

  let listAddTimer = 0;
  $content.addEventListener("input", e => {
    const box = e.target.closest("[data-list-add]");
    if (!box) return;
    clearTimeout(listAddTimer);
    const q = e.target.value;
    listAddTimer = setTimeout(() => renderListAddResults(box, box.dataset.listAdd, q), 140);
  });

  // A new list (owner, 2026-10-31): one press makes "Untitled list" (numbered when that name is
  // taken) and opens it with its name ready to type over, instead of asking for a name first.
  let pendingRename = null;
  $content.addEventListener("click", e => {
    const nb = e.target.closest("[data-list-new]");
    if (!nb) return;
    e.preventDefault();
    e.stopPropagation();
    openNewListDialog();
  }, true);
  function makeBlankList() {
    const id = createList();
    pendingRename = id;
    location.hash = "#/list/" + id;
  }

  // ---------- Lists as files (owner, 2026-11-08) ----------
  // Export saves one list as a small JSON file holding everything about it: name, description,
  // cards in order, its sections and their descriptions, hidden sections, and its
  // automatic grouping. Import, from the + beside Your lists, makes a new list from such a file,
  // exactly as it was; an exported Starred comes in as an ordinary list named Starred, beside the
  // one you have. (Sharing lists by link would need a server; see PLAN.)
  const LIST_FILE_FORMAT = "compmath-list";
  function listFileData(l) {
    const out = { name: l.name, ids: l.ids.slice() };
    if (l.blurb) out.blurb = l.blurb;
    for (const key of ["customSections", "customOff"]) if (Array.isArray(l[key])) out[key] = JSON.parse(JSON.stringify(l[key]));
    if (l.builtin) { if (state.autoGroup) out.groupedIds = l.ids.slice(); }
    else if (Array.isArray(l.groupedIds)) out.groupedIds = l.groupedIds.slice();
    return { format: LIST_FILE_FORMAT, version: 1, exported: new Date().toISOString(), list: out };
  }
  function downloadListFile(l) {
    const blob = new Blob([JSON.stringify(listFileData(l), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (l.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "list") + ".list.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  // Read a list file; returns the new list's id, or throws with a message for the reader.
  function importListFile(text) {
    let d;
    try { d = JSON.parse(text); } catch (e) { throw new Error("That file is not a list file."); }
    const src = d && d.format === LIST_FILE_FORMAT && d.list ? d.list : null;
    if (!src || !Array.isArray(src.ids)) throw new Error("That file is not a list file. Export a list from its page to make one.");
    // Version 1 is the only one written so far; a later file may mean something this app can't read.
    if (d.version != null && d.version !== 1) throw new Error("That list file comes from a newer version of the app, so it can't be imported here.");
    const ids = [...new Set(src.ids.filter(x => typeof x === "string"))];
    const sections = v => Array.isArray(v) ? v.filter(sec => sec && Array.isArray(sec.ids)).map(sec => ({
      title: String(sec.title || "").slice(0, 80), note: String(sec.note || "").slice(0, 2000),
      ids: [...new Set(sec.ids.filter(id => typeof id === "string" && ids.includes(id)))] })) : null;
    const item = { id: "l_" + Math.random().toString(36).slice(2, 8), name: String(src.name || "Imported list").slice(0, 60).trim() || "Imported list", ids };
    if (typeof src.blurb === "string" && src.blurb.trim()) item.blurb = src.blurb.slice(0, 4000);
    for (const key of ["customSections", "customOff"]) { const v = sections(src[key]); if (v && v.length) item[key] = v; }
    if (Array.isArray(src.groupedIds) && !item.customSections) item.groupedIds = src.groupedIds.filter(id => ids.includes(id));
    lists.items.push(item);
    saveLists();
    return item.id;
  }
  // A small app dialog with free content (the confirmation's look), resolved by its buttons.
  function appDialog(html, wire) {
    const d = document.createElement("dialog");
    d.className = "app-confirm app-dialog";
    // An X at the top right, as on every other popup, unless the dialog draws its own.
    // It comes last in the markup so the dialog still opens on its own first control.
    d.innerHTML = html + (/modal-close/.test(html) ? "" : `<button type="button" class="modal-close app-dialog-x" aria-label="Close" data-dlg-x>${uiIcon("close")}</button>`);
    // The dialog is named by its heading.
    const h = d.querySelector("h2, h3");
    if (h) { if (!h.id) h.id = "app-dialog-title"; d.setAttribute("aria-labelledby", h.id); }
    document.body.appendChild(d);
    d.addEventListener("close", () => { hideCardPreview(); d.remove(); }, { once: true });
    d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-dlg-x]")) d.close(); });
    d.addEventListener("scroll", e => {
      if (!cpEl?.contains(e.target)) hideCardPreview();
    }, { capture: true, passive: true });
    d.addEventListener("change", hideCardPreview);
    wireLinkPreviews(d);
    wire(d);
    d.showModal();
    return d;
  }
  function openListExport(l) {
    appDialog(`<h3>Export &ldquo;${escapeAttr(l.name)}&rdquo;</h3>
      <p>Save this list as a file. Importing it, from the + beside Your lists on any device, brings back the list exactly: its cards, description, sections and their descriptions, even sections that are hidden.</p>
      <div class="app-confirm-actions"><button type="button" class="hp-btn" data-dlg="file">Download file</button></div>`, d => {
      d.addEventListener("click", e => {
        const b = e.target.closest("[data-dlg]"); if (!b) return;
        if (b.dataset.dlg === "file") { downloadListFile(l); toast("List saved as a file"); }
        d.close();
      });
      setTimeout(() => d.querySelector('[data-dlg="file"]').focus(), 0);
    });
  }
  function openNewListDialog() {
    appDialog(`<h3>New list</h3>
      <div class="nl-choices">
        <button type="button" class="nl-choice" data-dlg="blank"><strong>Start a new list</strong><span>An empty list to add cards to.</span></button>
        <button type="button" class="nl-choice" data-dlg="import"><strong>Import a list</strong><span>From a list file someone exported.</span></button>
      </div>
      <div class="nl-import" hidden>
        <label class="nl-drop" tabindex="0"><input type="file" accept="application/json,.json" hidden>
          <strong>Drop a list file here</strong><span>or click to choose one</span></label>
        <p class="nl-error" role="alert" hidden></p>
      </div>
      <div class="app-confirm-actions" hidden><button type="button" class="hp-btn hp-btn-soft" data-dlg="back">${uiIcon("arrow-left")} Back</button></div>`, d => {
      const imp = d.querySelector(".nl-import"), drop = d.querySelector(".nl-drop"), input = drop.querySelector("input"), err = d.querySelector(".nl-error");
      const take = file => {
        if (!file) return;
        file.text().then(text => {
          try {
            const id = importListFile(text);
            d.close();
            location.hash = "#/list/" + id;
            toast("List imported");
          } catch (e2) { err.hidden = false; err.textContent = e2.message; }
        });
      };
      d.addEventListener("click", e => {
        const b = e.target.closest("[data-dlg]"); if (!b) return;
        if (b.dataset.dlg === "blank") { d.close(); makeBlankList(); }
        // Import shows the drop area and a Back button, which returns to the two choices.
        else if (b.dataset.dlg === "import" || b.dataset.dlg === "back") {
          const importing = b.dataset.dlg === "import";
          d.querySelector(".nl-choices").hidden = importing; imp.hidden = !importing;
          d.querySelector(".app-confirm-actions").hidden = !importing;
          d.querySelector("h3").textContent = importing ? "Import a list" : "New list";
          if (!importing) err.hidden = true;
          (importing ? drop : d.querySelector('[data-dlg="import"]')).focus();
        }
      });
      drop.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
      input.addEventListener("change", () => take(input.files && input.files[0]));
      drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("is-over"); });
      drop.addEventListener("dragleave", () => drop.classList.remove("is-over"));
      drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("is-over"); take(e.dataTransfer.files && e.dataTransfer.files[0]); });
      setTimeout(() => d.querySelector('[data-dlg="blank"]').focus(), 0);
    });
  }
  // Renaming happens in place: the list's title becomes editable with its text selected; Enter or
  // a click elsewhere keeps the new name, Escape keeps the old one.
  function startListRename(id) {
    const h = $content.querySelector(`[data-list-title="${id}"]`), l = getList(id);
    if (!h || !l) return;
    const old = l.name;
    h.contentEditable = "true";
    h.spellcheck = false;
    h.focus();
    const range = document.createRange(); range.selectNodeContents(h);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    let done = false;
    const finish = keep => {
      if (done) return; done = true;
      h.contentEditable = "false";
      const name = h.textContent.replace(/\s+/g, " ").trim().slice(0, 40);
      if (keep && name && name !== old) { renameList(id, name); render(); }
      else h.textContent = old;
    };
    h.addEventListener("keydown", ev => {
      if (ev.key === "Enter") { ev.preventDefault(); finish(true); h.blur(); }
      else if (ev.key === "Escape") { ev.preventDefault(); finish(false); h.blur(); }
    });
    h.addEventListener("blur", () => finish(true), { once: true });
  }

  function renderCurrentPage(moveFocus, restore) {
    const hash = location.hash;
    arriving = typeof restore?.y !== "number";
    const finish = () => {
      if (location.hash !== hash) return;
      if (moveFocus) window.AppAccessibility.focusMain();
      const route = getRoute();
      // Back and Forward restore the old scroll position after route data has arrived.
      if (!(route.type === "settings" && route.anchor)) scrollForRoute(route, typeof restore?.y === "number" ? restore.y : null, restore);
    };
    const result = render();
    if (result === true) finish();
    // An untimed retry redirects immediately. The next hashchange finishes navigation.
    else if (result) result.then(rendered => { if (rendered) finish(); });
  }

  window.addEventListener("hashchange", event => {
    if (topicPracticeSet && new URL(event.oldURL).hash.startsWith('#/practice/set/') && new URL(event.oldURL).hash !== location.hash) pausePractice();
    clearTimeout(scrollSaveTimer);
    legacyRedirect();
    followSearchAddress();
    renderCurrentPage(!keepSearchFocus, history.state);
    keepSearchFocus = false;
  });

  // ---------- Init ----------

  // We manage scroll position ourselves (see hashchange), so stop the browser
  // from also restoring scroll on back/forward and fighting us.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  legacyRedirect();
  followSearchAddress();
  try { localStorage.removeItem("mq-last"); } catch (e) {}
  buildSidebar();
  renderCurrentPage(false);
  window.AppAccessibility.init();
  // Warm the problem data once the first page is up (owner, 2026-11-22: switching to Practice
  // or a problem page could sit on "Loading…" for seconds while about 6 MB downloaded). The
  // fetch waits for an idle moment and is skipped on a data-saver connection; a page that needs
  // the data first still loads it the usual way, and both share the one request.
  const warmProblems = () => {
    if (navigator.connection && navigator.connection.saveData) return;
    loadProblems().then(() => {
      if (assetGroups.get("practice").some(src => !loadedAssets.has(src))) loadAssets("practice").catch(() => {});
    }).catch(() => {});
  };
  window.addEventListener("hashchange", () => window.KeepProgress.ask());
  setTimeout(() => { window.KeepProgress.ask(); window.KeepProgress.remind(text => toast(text, 9000)); }, 4000);
  watchRunningSet();
  if ("requestIdleCallback" in window) requestIdleCallback(warmProblems, { timeout: 5000 });
  else setTimeout(warmProblems, 2000);

  // ---------- Debug / evaluation hook ----------
  // The search internals are otherwise sealed inside this IIFE, which meant every
  // relevance measurement so far was taken by hand-patching a temporary export in
  // and out of this file. tools/search-eval.html needs a stable, synchronous entry
  // point (the UI path is debounced, and a background tab throttles its timers),
  // so expose one — gated on ?debug=1 so nothing is added to the normal page.
  if (/[?&]debug=1\b/.test(location.search)) {
    // A search index built before the last few cards were added still loads, still answers,
    // and is quietly wrong. The book-search regression suite checks repository artifacts;
    // this debug check also catches an older hosted/cache copy. Poll until the lazy index reports in.
    (function watchIndexFreshness(tries) {
      const SEMI = window.MathSemantic;
      const info = SEMI && SEMI.info ? SEMI.info() : null;
      // info() reports {state} while the index is idle, loading or failed, and the full
      // description -- with no `state` key -- once it is ready. Keep polling through both
      // "idle" (nothing has triggered the lazy fetch yet) and "loading"; checking only for
      // "loading" compared an undefined card count and warned about a healthy index.
      if (!info || info.state === "idle" || info.state === "loading") {
        if (tries > 0) setTimeout(() => watchIndexFreshness(tries - 1), 500);
        return;
      }
      if (info.state === "failed") {
        console.warn("[search] semantic index failed to load - results are lexical-only.");
      } else if (info.cards !== ALL.length) {
        console.warn("[search] STALE INDEX: vectors cover " + info.cards +
                     " cards but the library has " + ALL.length +
                     ". Rebuild with tools/build-search-index.py before trusting any score.");
      }
    })(20);

    window.__mathSearch = {
      searchFormulas,
      entries: ALL,
      byId: BY_ID,
      scoreEntry,
      bigramsOf,
      spokenLatex,
      idfOf,
      // Grid-search support: override K1 / COVERAGE weighting / field boosts and
      // recompute the cached per-field length divisors, without reloading.
      fields: FIELDS,
      semantic: function () { return window.MathSemantic; },
      tune(cfg) {
        if (cfg.k1 != null) K1 = cfg.k1;
        if (cfg.corrob != null) CORROB = cfg.corrob;
        if (cfg.scale != null) SCALE = cfg.scale;
        if (cfg.synW != null) SYN_W = cfg.synW;
        if (cfg.rrfK != null) RRF_K = cfg.rrfK;
        if (cfg.rrfKSem != null) RRF_K_SEM = cfg.rrfKSem;
        if (cfg.rrfLex != null) RRF_LEX = cfg.rrfLex;
        if (cfg.rrfSem != null) RRF_SEM = cfg.rrfSem;
        if (cfg.rrfMargin != null) RRF_MARGIN = cfg.rrfMargin;
        if (cfg.rrfMinTokens != null) RRF_MIN_TOKENS = cfg.rrfMinTokens;
        if (cfg.rrfSimLo != null) RRF_SIM_LO = cfg.rrfSimLo;
        if (cfg.rrfSimHi != null) RRF_SIM_HI = cfg.rrfSimHi;
        if (cfg.bigramW != null) BIGRAM_W = cfg.bigramW;
        if (cfg.w) FIELDS.forEach(f => { if (cfg.w[f.key] != null) f.w = cfg.w[f.key]; });
        if (cfg.b) FIELDS.forEach(f => { if (cfg.b[f.key] != null) f.b = cfg.b[f.key]; });
        ALL.forEach(e => {
          e.fieldNorm = FIELDS.map(f => {
            const size = e[f.key] ? e[f.key].size : 0;
            return 1 - f.b + f.b * (size / f.avg);
          });
        });
        return { k1: K1, fields: FIELDS.map(f => ({ key: f.key, w: f.w, b: f.b })) };
      },
      // Rank of a card id for a query, 1-based; 0 when it does not appear.
      rankOf(query, id) {
        const r = searchFormulas(query).results || [];
        for (let i = 0; i < r.length; i++) {
          const e = r[i].entry || r[i];
          if ((e.formula ? e.formula.id : e.id) === id) return i + 1;
        }
        return 0;
      },
      topIds(query, n) {
        return (searchFormulas(query).results || []).slice(0, n || 10)
          .map(r => { const e = r.entry || r; return e.formula ? e.formula.id : e.id; });
      }
    };
  }
})();
