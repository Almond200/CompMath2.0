// What the app knows about each contest, one row a contest. To add a contest, add its row here, its
// `--level-` color in css/styles.css (each theme) and its credits paragraph in js/settings-page.js.
// Used by the catalog build (js/contest-sources.js), past paper timing (js/mock-contests.js) and the pages.
//
//   name        the contest as references write it ("2019 HMMT February Geometry, Problem 3")
//   group       its heading in Practice's Contests list (GROUPS); none is "Other contests"
//   series      contests of one series sit together in that list, without a rule between them
//   color       its color token; none takes --level-oly
//   short       its name in a shortened reference ("2019 HMMT Feb Geometry #3")
//   rounds      its references name a round, which the short form keeps
//   byRound     a round is compared only with the same round in other years
//   choice      its papers are five-option multiple choice
//   format      a mock contest can be generated in its format
//   minutes     the time allowed for a past paper (sources in MOCK-CONTESTS.md)
//   pairs       its questions come in timed pairs
//   aka         other names a search knows it by
//   was         the contest's old name in references, and the last year it was used (oldNames below)
//   statements  the folder of its statement files and their credit line, for the years they cover;
//               none means a problem links out (the MAA contests keep theirs by year)
//   archive     where its problems link; none means a page per problem on the AoPS wiki
(function (root) {
  "use strict";
  const GROUPS = [
    ["maa", "AMC and AIME"],
    ["college", "College tournaments"],
    ["middle", "Middle school"],
    ["regional", "Regional and state"],
    ["intl", "Canada and the UK"]
  ];
  // By prestige (owner, 2026-11-15): the AMC and AIME, then the national and university tournaments, then
  // the other contests; a series (AMC, HMMT, PUMaC, ARML, MATHCOUNTS, UKMT, CEMC, MBMT) stays together, junior first.
  const CONTESTS = [
    // Also the AJHSME, its name until 1998.
    { name: "AMC 8", group: "maa", series: "AMC", color: "--level-mc", choice: true, format: { count: 25, minutes: 40, correct: 1, blank: 0 }, aka: ["AJHSME"], was: ["AJHSME", 1998] },
    { name: "AMC 10", group: "maa", series: "AMC", color: "--level-10", choice: true, format: { count: 25, minutes: 75, correct: 6, blank: 1.5 } },
    // Also the AHSME, its name until 1999 (owner, 2026-11-13).
    { name: "AMC 12", group: "maa", series: "AMC", color: "--level-12", choice: true, format: { count: 25, minutes: 75, correct: 6, blank: 1.5 }, aka: ["AHSME"], was: ["AHSME", 1999] },
    { name: "AIME", group: "maa", color: "--level-aime", format: { count: 15, minutes: 180, correct: 1, blank: 0 } },
    // The two HMMT tournaments of a year differ in difficulty, so they are two contests.
    { name: "HMMT February", group: "college", series: "HMMT", color: "--level-oly", short: "HMMT Feb", rounds: true, byRound: true, minutes: 50, aka: ["HMMT", "Harvard MIT Mathematics Tournament"],
      statements: { dir: "hmmt", credit: "© HMMT", from: 1998, to: 2026 },
      archive: "https://www.hmmt.org/www/archive/problems" },
    { name: "HMMT November", group: "college", series: "HMMT", color: "--level-hmmtn", short: "HMMT Nov", rounds: true, byRound: true, minutes: 50, aka: ["HMMT", "Harvard MIT Mathematics Tournament"],
      statements: { dir: "hmmt", credit: "© HMMT", from: 1998, to: 2026 },
      archive: "https://www.hmmt.org/www/archive/problems" },
    { name: "PUMaC Division A", group: "college", series: "PUMaC", color: "--level-pumac-a", short: "PUMaC A", rounds: true, byRound: true, minutes: 50, aka: ["PUMaC"],
      statements: { dir: "pumac", credit: "© Princeton University Mathematics Competition" },
      archive: "https://pumac.princeton.edu/archives" },
    { name: "PUMaC Division B", group: "college", series: "PUMaC", color: "--level-pumac-b", short: "PUMaC B", rounds: true, byRound: true, minutes: 50, aka: ["PUMaC"],
      statements: { dir: "pumac", credit: "© Princeton University Mathematics Competition" },
      archive: "https://pumac.princeton.edu/archives" },
    // The individual subject tests (owner, 2026-11-13).
    { name: "CMIMC", group: "college", color: "--level-cmimc", rounds: true, byRound: true, minutes: 60,
      statements: { dir: "cmimc", credit: "© Carnegie Mellon Informatics and Mathematics Competition" },
      archive: "https://github.com/howard36/cmimc-official/tree/master/public/assets/docs/past-tests" },
    // The subject tests (owner, 2026-11-13).
    { name: "SMT", group: "college", color: "--level-smt", rounds: true, byRound: true,
      statements: { dir: "smt", credit: "© Stanford Math Tournament" },
      archive: "https://www.stanfordmathtournament.com/past-tests/problems" },
    { name: "BMT", group: "college", series: "Berkeley Math Tournament", color: "--level-bmt", rounds: true, byRound: true, minutes: 60, aka: ["BMT", "Berkeley"],
      statements: { dir: "bmt", credit: "© Berkeley Math Tournament" },
      archive: "https://berkeley.mt/archives/bmt/" },
    // The Berkeley mini Math Tournament, Individual Round (owner, 2026-11-21).
    { name: "BmMT", group: "college", series: "Berkeley Math Tournament", color: "--level-bmmt", byRound: true, minutes: 60, aka: ["BMT", "Berkeley", "Berkeley mini Math Tournament"],
      statements: { dir: "bmmt", credit: "© Berkeley Math Tournament" },
      archive: "https://berkeley.mt/archives/bmmt/" },
    // The Individual round only (owner, 2026-11-13).
    { name: "ARML", group: "regional", color: "--level-arml", pairs: true,
      statements: { dir: "arml", credit: "© American Regions Mathematics League" },
      archive: "https://www.arml.com/ARML/arml_2019/page/index.php?page_type=public&page=4" },
    // ARML's local contest, Individual round (owner, 2026-11-13).
    { name: "ARML Local", group: "regional", series: "ARML", color: "--level-arml-local", pairs: true,
      statements: { dir: "arml", credit: "© American Regions Mathematics League" },
      archive: "https://www.arml.com/ARML/arml_2019/page/index.php?page_type=public&page=4" },
    // The 20-question test (owner, 2026-11-13).
    { name: "Math Prize for Girls", group: "college", color: "--level-mpfg", minutes: 150, aka: ["Math Prize"],
      archive: "https://mathprize.atfoundation.org/resources" },
    // The Caltech Harvey Mudd Math Competition, since 2024 the Caltech Math Meet (CMM).
    { name: "CHMMC", group: "college", series: "Caltech Math Meet", color: "--level-chmmc", rounds: true, minutes: 60, aka: ["Caltech Harvey Mudd Math Competition"],
      statements: { dir: "chmmc", credit: "© Caltech Harvey Mudd Math Competition" },
      archive: "https://www.caltechmathmeet.org/problems" },
    { name: "CMM", group: "college", series: "Caltech Math Meet", color: "--level-chmmc", rounds: true, minutes: 90, aka: ["Caltech Math Meet"],
      statements: { dir: "chmmc", credit: "© Caltech Math Meet" },
      archive: "https://www.caltechmathmeet.org/problems" },
    { name: "Duke Math Meet", group: "college", color: "--level-dmm", pairs: true,
      statements: { dir: "duke", credit: "© Duke Math Meet" },
      archive: "https://math.duke.edu/duke-math-meet" },
    // The three MATHCOUNTS levels: Sprint, Target and Team rounds (owner, 2026-11-14).
    { name: "MATHCOUNTS Chapter", group: "middle", series: "MATHCOUNTS", color: "--level-mcc", rounds: true, byRound: true, aka: ["MATHCOUNTS"],
      archive: "https://www.mathcounts.org/pastcompetition" },
    { name: "MATHCOUNTS State", group: "middle", series: "MATHCOUNTS", color: "--level-mcs", rounds: true, byRound: true, aka: ["MATHCOUNTS"],
      archive: "https://www.mathcounts.org/pastcompetition" },
    { name: "MATHCOUNTS National", group: "middle", series: "MATHCOUNTS", color: "--level-mcn", rounds: true, byRound: true, aka: ["MATHCOUNTS"],
      archive: "https://www.mathcounts.org/pastcompetition" },
    // The Junior, Intermediate and Senior Mathematical Challenges (2026-11-14).
    { name: "UKMT JMC", group: "intl", series: "UKMT", color: "--level-ukmtj", choice: true, minutes: 60, aka: ["UKMT", "Junior Mathematical Challenge"],
      archive: "https://ukmt.org.uk/competition-papers" },
    { name: "UKMT IMC", group: "intl", series: "UKMT", color: "--level-ukmti", choice: true, minutes: 60, aka: ["UKMT", "Intermediate Mathematical Challenge"],
      archive: "https://ukmt.org.uk/competition-papers" },
    { name: "UKMT SMC", group: "intl", series: "UKMT", color: "--level-ukmt", choice: true, minutes: 90, aka: ["UKMT", "Senior Mathematical Challenge"],
      archive: "https://ukmt.org.uk/competition-papers" },
    // CEMC, Grades 9, 10 and 11 (2026-11-14).
    { name: "Pascal Contest", group: "intl", series: "CEMC", color: "--level-pascal", choice: true, minutes: 60, aka: ["CEMC", "University of Waterloo"],
      statements: { dir: "cemc", credit: "© University of Waterloo (CEMC)", from: 1998 },
      archive: "https://cemc.uwaterloo.ca/resources/past-contests" },
    { name: "Cayley Contest", group: "intl", series: "CEMC", color: "--level-cayley", choice: true, minutes: 60, aka: ["CEMC", "University of Waterloo"],
      statements: { dir: "cemc", credit: "© University of Waterloo (CEMC)", from: 1998 },
      archive: "https://cemc.uwaterloo.ca/resources/past-contests" },
    { name: "Fermat Contest", group: "intl", series: "CEMC", color: "--level-fermat", choice: true, minutes: 60, aka: ["CEMC", "University of Waterloo"],
      statements: { dir: "cemc", credit: "© University of Waterloo (CEMC)", from: 1998 },
      archive: "https://cemc.uwaterloo.ca/resources/past-contests" },
    // The Individual test (owner, 2026-11-13).
    { name: "MMATHS", group: "college", series: "Yale Math Competitions", color: "--level-mmaths", minutes: 75, aka: ["Yale Math Competitions", "Math Majors of America Tournament for High Schools"],
      statements: { dir: "mmaths", credit: "© Yale Math Competitions" },
      archive: "https://www.mmaths.org/archive" },
    // The Individual round (owner, 2026-11-13).
    { name: "Girls in Math at Yale", group: "college", series: "Yale Math Competitions", color: "--level-gim", minutes: 75, aka: ["Girls in Math", "Yale Math Competitions", "GMAY"],
      statements: { dir: "gmay", credit: "© Yale Math Competitions" },
      archive: "https://www.mmaths.org/archive" },
    // Part I only (owner, 2026-11-13).
    { name: "UMD HSMC", group: "college", color: "--level-umd", choice: true, minutes: 75,
      statements: { dir: "umd", credit: "© University of Maryland High School Mathematics Competition" },
      archive: "https://mathcomp.math.umd.edu/past-contests/" },
    // The High School Math Contest (owner, 2026-11-13).
    { name: "Lehigh", group: "college", color: "--level-lehigh", minutes: 120,
      statements: { dir: "lehigh", credit: "© Lehigh University High School Math Contest" },
      archive: "https://www.lehigh.edu/~dmd1/oldcontests.html" },
    // The four individual rounds of each division (2026-11-14).
    { name: "MBMT Lower", group: "middle", series: "MBMT", color: "--level-mbl", rounds: true, byRound: true, minutes: 30, aka: ["MBMT"],
      statements: { dir: "mbmt", credit: "© Montgomery Blair Math Tournament" },
      archive: "https://mbmt.mbhs.edu/archive" },
    { name: "MBMT Upper", group: "middle", series: "MBMT", color: "--level-mbu", rounds: true, byRound: true, minutes: 30, aka: ["MBMT"],
      statements: { dir: "mbmt", credit: "© Montgomery Blair Math Tournament" },
      archive: "https://mbmt.mbhs.edu/archive" },
    // The Individual test (2026-11-14).
    { name: "Columbus State Tournament", group: "regional", color: "--level-cols", choice: true, minutes: 90,
      statements: { dir: "columbus", credit: "© Columbus State Invitational Mathematics Tournament" },
      archive: "https://www.columbusstate.edu/math/tournament/previous-math-contest.php" },
    // Junior and Senior exams (owner, 2026-11-13).
    { name: "Utah State Math Contest", group: "regional", color: "--level-utah", short: "Utah", rounds: true, byRound: true, choice: true, minutes: 150,
      statements: { dir: "utah", credit: "© Utah State Math Contest" },
      archive: "https://weber.edu/statemathcontest/exams.html" },
    // Part A (2026-11-14).
    { name: "Calgary Junior Math Contest", group: "regional", color: "--level-calg",
      statements: { dir: "calgary", credit: "© University of Calgary Junior Mathematics Contest" },
      archive: "https://science.ucalgary.ca/mathematics-statistics/engagement/educational-outreach/junior-math-contest/archive" },
    { name: "Putnam" },
    // A reference that names no season.
    { name: "HMMT",
      archive: "https://www.hmmt.org/www/archive/problems" }
  ];
  const BY_NAME = new Map(CONTESTS.map(c => [c.name, c]));
  const contest = name => BY_NAME.get(name) || {};
  const contestNames = (test = () => true) => CONTESTS.filter(test).map(c => c.name);
  // The old contest names that some of these references use, each with the name it has now:
  // [["AHSME", "AMC 12", 1999]].
  const oldNames = refs => CONTESTS.filter(c => c.was && refs.some(ref => new RegExp(`\\b${c.was[0]}\\b`).test(ref)))
    .map(c => [c.was[0], c.name, c.was[1]]);
  // A piece of a regular expression that matches any of these contests' names, the longest first
  // ("ARML Local" before "ARML").
  const nameRe = test => contestNames(test).sort((a, b) => b.length - a.length).join("|");
  // A paper of which the app holds only single questions: HMMT's Calculus rounds, for the textbook Calculus
  // (CONVENTIONS §15). It is no mock, and its page makes no comparisons.
  const partial = label => /HMMT February Calculus$/.test(label);
  const api = { GROUPS, CONTESTS, contest, contestNames, oldNames, nameRe, partial };
  if (typeof module !== "undefined") module.exports = api; else root.ContestFacts = api;
})(typeof window !== "undefined" ? window : globalThis);
