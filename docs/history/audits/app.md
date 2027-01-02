# Audits: the app

Interface, accessibility and Arena reviews, and the audits of the whole app. Moved here from [AUDITS.md](../../../AUDITS.md) on 2026-12-26, unchanged. Counts and "now" are of each entry's date.

## Second technical audit (2027-01-02)

Asked for by the owner the same day as the first one below, and aimed at what that one left out. What was repaired is in the changelog of 2027-01-02.

**Checked, and in order**
- Every calculation written out in the textbooks, cards, statements and solutions, recomputed by program: about 81,000 numeric relations and 52,000 steps of algebra. Three slips, all repaired.
- The 116 tools on the cards: none shows NaN or an error, and the recurrence solver, the mass balance and the typed calculators not named below are right.
- The app with storage blocked, storage full, no database, and damaged saved records: every page opens. One warning was lost (repaired).
- Random pressing of buttons on a laptop, a tablet and a phone, about 1,100 presses: no error. Twelve unusual searches.
- All kinds of pages at 344, 375 and 820 px, and with every setting that makes things larger.
- The polish changes merged the same day.
- Safari's and Firefox's engines, on GitHub: about 60 kinds of pages and a sample of cards, problems and lessons, at 1280 and 375 px and on paper, beside Chromium. `check-devices` and `check-math-tools` pass. One fault, the profile tables (repaired). Firefox's console notes a few formulas' hidden copies for screen readers as malformed; what is seen is right.

**Found and repaired**
- Displayed formulas in the cards' explanations ran off a phone's screen: 48 of 265 cards looked at. `fitDisplayMath` in `js/app.js` fits them now, and `tools/check-devices.cjs` looks for it.
- At the largest text size on a phone, 28 of 88 cards, and the topic and contest pages, had a table wider than the screen. In windows of 641 to about 1000 px, and on paper in Safari's and Firefox's engines, the profile tables were up to 57 px too wide.
- Draggable figures whose caption became false in some position: Ptolemy, the cyclic quadrilateral, Brahmagupta, Pick, the tangent and chord, the isogonal conjugate, the butterfly, Ceva, the Fermat point, and the angle of two chords or secants. `tools/check-math-tools.cjs` now drags these ten at random and compares the numbers.
- The absolute value tool, the function grapher, the reflection principle, Fermat's little theorem and the modular inverse.
- On paper: empty charts on topic and contest pages, pale text when printing from the dark theme, and folded contests missing from a printed card.
- The storage warning, the date of an exported file, and the theme of the search engines' index page under "Match device".

**Not checked:** a real phone, and real Safari (its engine was).

## Technical audit (2027-01-02)

Asked for by the owner once the last large pieces of work were finished: find what doesn't work as intended, confirm it, and fix it. What was repaired is in the changelog of 2027-01-02.

**Checked, and in order**
- All 19,677 problem records: the formulas in the solutions, notes and 18,152 statements draw without errors, and 19,590 answers were compared with the end of their solutions. 22 didn't match at first sight; 20 are only written differently, and two solutions stopped before the answer (finished now).
- About 870 pages (hubs, cards, topics, contests, problems) at 375 and 1512 px, light and dark: no page error, nothing wider than the screen, no formula error, no doubled id. On long card lists a formula is drawn only when it comes near the screen, so raw `$` further down is not a fault.
- The code that loads files, Practice's review and results, Arena's pages and recommendations, the quizzes and flashcards, and every change to the scripts since December 27. Most of `js/textbooks.js` was read.
- Every page of the twelve textbooks at 375 px in light and 1440 px in dark, 1,488 pages each time: no page error, no formula error, nothing wider than the screen.
- The answer checker: 6,838 short answer keys, each typed in 13 ways (spaces, LaTeX, root signs, "x =", unreduced fractions and so on), were all graded right, and values close to the key were graded wrong.
- The 580 quiz and flashcard items: four different answers each, every figure there, no doubles.
- Nine runs of pressing random buttons, links and menus, about half an hour in all, on a laptop and a phone width: no error.
- 31 unusual searches (signs, LaTeX, misspelled names, a 400-letter word).

**Found and repaired**
- The follow-ups of all problems were loaded at once; the file had grown eightfold in a week. They are split by contest year.
- Two cases where a page read saved data before the file it depends on had loaded (the choices under Mark your mistake, and the home page's suggestions).
- Typed formulas and internal card names shown to the reader, and the small mistakes in the data.
- 1,450 key ideas of AMC and AIME problems that gave only a number or a fragment. They were found by counting words, then read one by one. Short ones that do name the step ("Complete the square.") stayed, mostly in the AHSME.
- A very long search word widened the results page, "no 3.12" found nothing in a textbook's search, and a theorem list had two groups A.

**Not checked:** Safari and Firefox, printing, and a real phone. Everything ran in Chromium. The second audit above covers the first two.

## December 18 progress and grading audit

Reviewed against the app on December 19, 2026. The numbers below refer to the supplied audit.

- **1, 5.** An array passed import validation and replaced a record with notes. Validate both textbook records before writing. The dialog lists the groups present, leaves existing textbook work unchecked and requests a pre-import download. The browser controls whether that download is saved.
- **2, 12.** A proof typed in G2.3 landed under G2.2 after navigation. A later answer also erased a different problem added to storage since the page loaded. Capture each proof immediately and merge changed entries into the latest saved record. Two edits to the same problem still use the last save.
- **3.** The exact count 4,068,434,225,296 accepted answers off by one and by 4,000. Integer answers now require equality. Noninteger answers retain the previous tolerance.
- **4, 14.** Both reset handlers continued after failed writes. The storage warning could obscure the success toast. Publish the reset only after persistence and tell the reader to copy unsaved work.
- **6.** The six reported color pairs fell below 4.5 to 1 for white text. Adjust the button mix on those palettes and the two affected preview palettes. Cover colors stay unchanged.
- **7, 8.** Live visits updated Continue while the reading record stayed empty. Record distinct lesson visits and announce when the live solution is expanded. Live lessons use written work and worked examples. They do not render the old empty-answer check described in the audit.
- **9, 13.** Settings search left focus on the page body. Move focus to the matching control and expose the active result. The filter tooltip now names importance.
- **10, 11, 15.** The old keypad has no live call site. Its overflow and focus reports do not establish current user-facing failures. The separate Flashcards confirmation is an interface preference. These controls are unchanged.

## Arena consistency review (2026-11-25)

Arena uses the app’s space navigation, primary and secondary buttons, answer grader, math keypad, accessible dialog, and lesson and topic previews. Practice and Arena selection controls use the softer accent tint. Both space titles use the 30 px base heading.

Two differences remain for the owner’s review. At the default text size, Arena’s in-session heading is 24 px and its panel headings are 17 px. Practice uses 18 px and 16 px respectively. Arena’s difficulty options describe distance from the solver’s Elo, while the five Practice difficulty bands describe the selected pool. Those labels currently communicate different measurements.

The app-wide Special:Statistics personal summary lists Practice sets and Learn progress. Personal Arena figures currently appear on the Arena overview.

**Practice grading**

- [Practice grading and answer-key audit](problems.md#practice-grading-and-answer-key-audit)

**Topic tree**, newest decisions first:

- [Contest archive topic audit (2026-11-24)](topic-tree.md#contest-archive-topic-audit-2026-11-24)
- [Tree finalization after the full tagging pass](topic-tree.md#tree-finalization-after-the-full-tagging-pass), formerly `TREE-FINALIZATION.md`
- [Tree depth and practice capacity](topic-tree.md#tree-depth-and-practice-capacity), formerly `TREE-CAPACITY.md`
- [Tree-only Practice a topic](topic-tree.md#tree-only-practice-a-topic), formerly `TREE-PRACTICE.md`
- [Accuracy review 1: common tree labels](topic-tree.md#accuracy-review-1-common-tree-labels), formerly `TREE-ACCURACY.md`
- [Accuracy review 2: geometry and progression controls](topic-tree.md#accuracy-review-2-geometry-and-progression-controls), formerly `TREE-ACCURACY-2.md`
- [Accuracy review 3: progressions, solids and transformations](topic-tree.md#accuracy-review-3-progressions-solids-and-transformations), formerly `TREE-ACCURACY-3.md`
- [Accuracy review 4: optimization, trig addition and circle powers](topic-tree.md#accuracy-review-4-optimization-trig-addition-and-circle-powers), formerly `TREE-ACCURACY-4.md`
- [Accuracy review 5: GCD, LCM and divisor counts](topic-tree.md#accuracy-review-5-gcd-lcm-and-divisor-counts), formerly `TREE-ACCURACY-5.md`
- [Tree audit after area regrouping](topic-tree.md#tree-audit-after-area-regrouping), formerly `TREE-AUDIT.md`
- [Topic-tree restructuring review](topic-tree.md#topic-tree-restructuring-review), formerly `TREE-REVIEW.md`
- [Tree repair log](topic-tree.md#tree-repair-log), formerly `TREE-REPAIRS.md`

**Interface**:

- [Practice, contest and list-editor UI review](#practice-contest-and-list-editor-ui-review), formerly `UI-REVIEW.md`
- [Accessibility review](#accessibility-review), formerly `ACCESSIBILITY-REVIEW.md`


## Interface

### Practice, contest and list-editor UI review

*Formerly `UI-REVIEW.md`.*

Reviewed 2026-11-08 against main through `40b7f31` (merged PR #296). The owner requested a review of interactions, hover/focus/selection colours and consistency with the main app. The owner then authorized fixing all four findings and requested a top-level “Back to Results overview” link on completed-set review pages. The findings below record the original observations and the implemented corrections.

#### Findings and corrections

1. **Practice's current problem number has no distinct keyboard focus indicator.** In an active set or completed-set review, Tab to the current number. It matches `:focus-visible`, but its outline and box shadow remain `none`; its appearance is unchanged from the unfocused current state. An answered current number also uses the same fill as the other answered numbers, distinguished mainly by a two-pixel neutral border. The source is `.practice-session .cn-num.cn-here` and the answered-current rule in `css/styles.css` around lines 4250–4253. Keep the current/answered/result state, and give keyboard focus its own visible indicator. Fixed with a separate two-pixel blue `:focus-visible` outline and a three-pixel offset, preserving current, answered and result styles.
2. **The editor's “Remove every section” hover loses its destructive colour in dark mode.** With sections present, hover the sidebar tool. In light mode its text turns rose; in dark mode the later generic `.ge-tool` text rule overrides that colour and it stays gray. The section-delete × and “Remove from list” controls retain their rose signals, so the difference is visible within the same editor. See `.ge-danger:hover:not([disabled])` around line 4435 and the dark-mode `:is(...)` text rule around line 4534. Fixed with a targeted dark-theme destructive-hover rule, preserving muted normal text and disabled states.
3. **Move-to buttons lack the hover feedback used by other enabled editor actions.** Select a card and hover an enabled destination in the bottom Move to bar, or its New section/Out of sections buttons. Computed text, background, border, filter and shadow are unchanged. The sidebar's New section button brightens on hover. This is minor polish: the move actions work, and their keyboard focus rings are present. See `.ge-pill` around lines 4443–4445. Fixed by giving enabled Move-to actions the same 8% hover brightening as other editor actions; disabled destinations remain quiet.
4. **A few inactive controls still respond visually to hover.** Disabled Practice Previous/Next buttons inherit `.hp-btn:hover` and brighten by 8%, although they cannot be used. In dark-mode completed review, a read-only selected answer changes from the muted text colour to white on hover. The answer is correctly locked, but the feedback differs from its inactive role. See `.hp-btn:hover` around line 2649 and `.practice-review .rand-btns` around lines 4303–4305. Fixed by excluding disabled and ARIA-disabled controls from the shared hover rules, removing the review-only overrides that changed read-only answer colours. Selected answers retain their normal submitted-answer colours.

#### Review navigation addition

Completed-set review now has “← Back to Results overview” above “← Back to Practice”, using the normal blue back-link style. The existing Results overview button remains in the header. The new link returns to that set's results; it is absent from unfinished sets and the overview itself. This was explicitly requested by the owner after the review.

#### What worked

The intended colour roles are coherent: Practice choices and primary actions use the Practice purple; list editing uses Learn green; navigation and secondary actions use blue; selected grouping modes stay blue; inactive list toolbar buttons stay neutral; destructive confirmation actions use rose. Correct/incorrect results use green/red independently of the space colour. Topic suggestions use the same single gray highlight as Settings suggestions. Hover, selected-card and search-match states in the editor remain distinguishable.

The browser review covered light and dark themes at 1280 and 375 pixels. It exercised real set generation, topic suggestions and no-match states, contest/difficulty/count controls, AMC answer selection and clearing, AIME validation, marks, navigation, save/reload, finishing, score overview and read-only review; contest year/paper/problem navigation; editor section names/descriptions/order, card selection/moves/removal, find/add, undo/redo shortcuts, empty-section cleanup, automatic groups, sorting and save/reload. Physical mouse drags, drop-target highlights, section reordering and box selection were checked in both themes; touch multiselect and Move to were checked with mobile touch emulation.

Before the fixes, there were 36 completed interaction scenarios and 88 normal/hover/keyboard-focus comparisons. No page JavaScript errors, KaTeX errors or horizontal overflow were observed in the checked flows, and fixture answers/list data persisted across reloads. The initial broad script's four cleanup results stopped at an ambiguous test locator after reload; a corrected targeted run verified those four flows and their stored list data. That was a test-selector issue, not an app defect. The review is not an exhaustive guarantee for every possible list, browser or problem statement.

#### Fix verification

Eighty-eight targeted Chromium checks passed at 1280/375 pixels in light/dark: visible blue focus outlines on current unanswered, answered and reviewed numbers; disabled Previous/Generate and read-only answer hover remaining unchanged; selected/unselected live-answer highlights preserved; blue Cancel and neutral toolbar retained; rose destructive hover in both themes; enabled Move-to feedback and quiet disabled destinations; move/Undo behavior; and no page errors, KaTeX errors or horizontal overflow. The new back link was checked above Back to Practice, returning to the correct overview, coexisting with the header button and absent from unfinished sets and the overview itself. Screenshots of the updated navigation and focus indicators were visually inspected. All repository gates, all three regression suites, generated-notes/shelf checks and `git diff --check` passed after the fixes; app/CSS asset versions were bumped.

#### Handoff

All four findings are addressed after the owner explicitly authorized the fixes. CSS and the small completed-review navigation addition are the only UI source edits in this batch. The final verification results are recorded with the batch in CHANGELOG.md and its pull request. The textbook revision resumes at S7 after the review. `TEXTBOOK-REVISION.md` records completed content batches and their validation, and `CONVENTIONS.md` records the button-colour rule implemented in PR #296.

#### Practice formatting follow-up (2026-11-08)

Results overview retains its existing blue highlight in completed topic/mock review, following the owner's final preference. The secondary-button convention remains unchanged.

A computed-style comparison against main through PR #300 found that all four entry panels already used identical heading typography (16px at Normal text size, weight 700) and padding. Subtitle bottom margins differed (10px on random/topic, 12px on mocks), and Contests had no subtitle. All four now use `.practice-panel-intro` with matching typography, colour and 6px/12px margins; Contests gains “Browse past papers by contest and year.” No heading size was increased or reduced.

Learn → Lists also gains the requested subtitle, “Browse study lists by level and topic, or make your own collection of cards,” using the same `learn-note` class as Textbooks.

The contest-year buttons already shared the year field's height and vertical alignment. Their font chevrons could appear off-center because of the glyph baseline and side bearings. Contest-year and matching mobile textbook previous/next controls now use symmetric SVG chevrons whose drawn bounds sit at the center of each button. Links, accessible labels and inactive endpoints are preserved; the select's existing down-chevron is already centered in its image.

All repository gates, five regression suites, generated-notes/shelf, lab-version and diff checks passed. Browser checks covered 12 four-panel formatting comparisons, 12 Learn subtitle comparisons and eight review-button blue-hover/focus/navigation scenarios across light/dark, desktop/mobile and three text sizes, plus 72 geometric chevron-centering checks with active/disabled endpoints and working year/book navigation. Screenshots inspected; no page errors, KaTeX errors or horizontal overflow observed.

#### Accessibility and search follow-up (2026-11-08)

The separately verified accessibility work is recorded in [Accessibility review](#accessibility-review). The owner's screenshot follow-up fixes clipped keyboard outlines on recent chips, home tiles and sidebar subject/topic controls. Boundary controls keep the same blue ring inside their edges. Recent rows remain one line but scroll rather than hide wrapped keyboard stops; long labels retain their full accessible names.

Search inputs retain the owner's preferred single blue focus border, without a second outer ring or shadow. Browse by Tag opens with focus on its heading rather than its search input. Tab reaches search, Escape closes the dialog and returns focus, and `/` still explicitly focuses the main search. Other controls retain visible keyboard focus. Results overview remains blue, and inactive list toolbar hover remains neutral.

Book search now offers one actual Index result per matching canonical term, below the first two other relevant results when available. It opens the term's full list of lesson locations in that book, focuses the entry and briefly highlights it. Glossary jumps are preserved, including mathematical terms, repeat searches and Back navigation; reduced motion uses a temporary static band.

Validation: 36 accessibility browser scenarios across light/dark and 1280/375px, 84 Methods-sidebar subject/topic checks across three text sizes and both widths/themes, and Index/Glossary browser checks in the same four theme/width combinations. All five Node regression suites, repository gates, generated notes/shelf/tree, lab versions and diff checks passed. Screenshots were inspected. This navigation and polish batch does not advance the 37/103 teaching-chapter revision count; AMC Geometry S7 remains next.

#### General alignment and usual workflows (2026-11-08, after #304)

The home textbook list already centered each cover, title and lesson count, with shared columns. The outward outline expanded beyond each row and made it appear taller than its neighbours. Home book rows now have horizontal clearance for an inward ring while their visible content stays in its original columns and their height stays compact. Other dense full-row surfaces (recent/new cards, contest summaries, list rows and chapter tabs) use contained rings too. Ordinary buttons and inline links retain their visible surrounding outline space; search retains its single focus border.

The general browser review covered 132 states: Home, Learn shelf, book contents/lesson, Practice, Settings, Methods, a reference card, contest year, list view and editor; both themes, 1280/375px, and three text sizes. Book covers/titles/counts were measured for shared centers and columns, and Practice panel typography was compared. No clipped control labels, horizontal overflow, page errors or KaTeX errors were observed. Screenshots were inspected. The accessibility check now also verifies all six home book rows and their focus bounds.

The usual-workflow pass uses actual UI actions in fresh browser storage: scroll to and open a card; click main search without moving the page; search/apply a circle tag; create and name a list; search/add three cards; create/name a section; move cards; Undo/Redo; save and reload; generate a two-problem topic set; answer and mark; save/exit and resume; finish; open problem review and return to Results overview; reload Completed sets. List contents/sections and practice answers/marks/completion are checked after reload. These checks exercise the affected everyday flows, not every possible app state.

All four usual-workflow runs passed (light/dark × desktop/mobile), including saved lists and completed practice sets after reload. No additional functional defect was found in these runs. The final batch also passed all repository gates, five Node suites, generated notes/shelf/tree and asset-version checks.

#### SVG symbols and Mac appearance (2026-11-09, after #306)

The owner requested replacing the remaining font-dependent UI symbols while keeping their Mac appearance. Filled/outlined stars, hamburger bars, dropdown/disclosure triangles, close controls, list diamonds, arrows/chevrons, empty-state symbols and action icons now use SVG. The shared JavaScript helper is `js/ui-icons.js`; the header embeds the same shapes directly, and CSS-generated disclosure symbols use SVG masks with Safari-compatible prefixes. Corresponding flashcard, quiz and topic-tree symbols are updated too. Mathematical notation, prose/list bullets and descriptive native-select text retain their normal typography.

The hamburger's horizontal padding could squeeze its content; it now has zero padding and a fixed SVG box. Both the SVG box and drawn shape are centered. Star shapes retain the filled/outline distinction, rounded points, existing sizes, gold selected state and hover behavior. Other symbols inherit their existing colours. SVGs are decorative to screen readers; controls retain their accessible names, and tag removal gets an explicit Remove tag label. Star changes from the add-to-list menu and reload keep SVG rather than restoring a text character. Settings search retains its temporary underline when a disclosure marker is highlighted.

The optional browser check is `tools/check-ui-icons.cjs` (serve the checkout and set CHROME/COMPMATH_URL; UI_ARTIFACT_DIR captures screenshots). It measures both drawn and box centering under alternate font families and exercises star persistence/menu synchronization, mobile menu/dropdown behavior, tag removal, modal closing, book navigation, source links and experimental-page symbols.

#### Unanswered submission and answer clearing (2026-11-09)

At the owner’s request, manual Finish and review now confirms only when non-voided questions remain unanswered. The prompt states the unanswered count and that finishing locks answers, uses the existing centered app dialog and initially focuses Cancel. Fully answered sets still submit in one click. Cancel/Escape leaves the set editable; leaving the route cancels the pending confirmation. Mock time continues while a manual prompt is open, and expiry submits automatically and dismisses that prompt.

A small Clear answer button appears under each active answer, including multiple-choice, AIME integers and mock exact values. It is disabled when blank, clears saved state and validation errors, updates answered counts/navigation, and returns focus to the answer controls. Existing double-click and Delete/Backspace clearing remain. Submitted review has no clearing control. The optional browser check is `tools/check-practice-actions.cjs`.

Final validation for this batch: all repository gates, five Node suites, generated notes/shelf/tree, lab versions and diff checks passed. SVG checks passed in both themes at 1280/375px, including actual flashcard/quiz/topic-tree symbols; the general layout review passed 132 page/text-size states. All four usual-workflow runs passed. The 36-scenario accessibility check also passed with the new controls, and all four practice-action runs passed: clear/persistence/invalid input in multiple-choice/AIME/exact forms, Cancel/Escape, conditional submission, locked review, voided-question handling, mock expiry with a prompt open and route cleanup. Screenshots inspected.

#### Compact focus and square add buttons (2026-11-09, after #307)

The owner’s add-to-list screenshot showed the new-name field acquiring a second oversized outer ring. Text-entry controls now use a focused border or their inset editor underline. This includes the popup, Settings command field, numeric widgets, lesson notes and section name/note editors. Checkboxes/radios/sliders and other controls keep visible keyboard indicators; ordinary outlines retain their two-pixel width with a smaller one-pixel gap, and dense-row rings stay inside their boundaries. The owner approved the existing Practice answer highlight, so that field keeps its previous three-pixel-gap ring.

The card’s + button is square rather than widened by horizontal padding: 24px on regular pointers, with the existing 40px coarse-pointer target. The centered SVG retains its size. Popup Create now uses the exact shared soft-button classes used by Cancel: gray at rest, blue text/border on hover, without solid blue fill. Its compact popup dimensions are retained. The new-name field also has an explicit accessible label.

Focused browser checks passed in both themes at 1280/375px for popup creation, command/numeric fields, lesson notes, section name/note editing, preserved Practice answer highlight and checkbox focus. The 36-scenario accessibility check passed. `tools/check-ui-icons.cjs` now also verifies square add-button bounds, compact popup focus and the Create action’s soft background/blue hover.

The final popup/icon checks passed in all four theme/width combinations, including soft gray Create hover without a solid fill, square + bounds and preserved star/menu behavior. Screenshots inspected; all repository gates and diff checks passed.

#### Untitled defaults and answer focus update (2026-11-09, after #308)

Submitting the add-to-list popup with an empty or whitespace-only name now creates the next available Untitled list name and adds the current card, then closes with the normal toast. The shared `createList` fallback provides `Untitled list`, `Untitled list 2`, etc.; Learn’s blank-list entry point uses the same rule. Explicit names still trim whitespace. Existing names and stored list contents are preserved.

The owner subsequently requested the smaller highlight on the Practice answer input too, overriding the earlier preference to keep its outer ring. It now uses the same single blue focused border as other text-entry fields. Keyboard interaction and answer storage are unchanged.

Validation passed in light/dark at 1280/375px for blank/whitespace creation, numbered-name collisions/gaps, explicit-name trimming, current-card membership, reload persistence, Learn’s shared numbering and compact answer focus. Extended popup/icon checks and all repository gates passed.

#### Answer focus colour correction (2026-11-09, after #309)

The owner correctly reported that the answer highlight had disappeared. Its base ID-selector border declaration overrode the generic low-specificity compact focus colour, while the outer ring had been removed. The explicit `#practice-answer:focus` rule now supplies the actual blue border and a one-pixel inset reinforcement. This forms a compact two-pixel blue contour inside the existing field bounds, with no outer gap or size change. The browser check now verifies rendered blue border/shadow colours rather than only absence of an outline.

The correction passed all four light/dark × 1280/375px practice-action runs and all repository gates.

#### Practice answer contour and tap bounds (2026-11-09)

The owner requested a thinner contour matching search fields and no focus from nearby empty space. Reproduced both causes: the 1px border plus 1px inset made a two-pixel contour, and mobile Chrome retargeted taps 4px outside each input edge onto the field. Desktop clicks on blank space within the full-width label also activated it.

Removed the inset reinforcement, limited the answer label to its text width, and rejected touch pointer-down focus when the original coordinates are outside the visible input bounds. Interior taps and normal label/keyboard activation are preserved. The existing practice-action check now exercises all four outside edges, label whitespace, a positive inside tap, the actual one-pixel blue border, AIME/exact-value entry, Clear, invalid input and saved answers. All four theme/viewport runs passed, along with the existing confirmation/timeout/read-only review flows; screenshots inspected. This scoped UI request leaves the ongoing T3 goal intact.

### Accessibility review

*Formerly `ACCESSIBILITY-REVIEW.md`.*

Owner-requested verification and fixes, 2026-11-08. This reviews the friend's reported findings against the current app; it is not a claim of a complete WCAG audit.

| Finding | Verification | Resolution |
|---|---|---|
| Sidebar anchors without destinations | Confirmed: 97 real generated sidebar anchors had no `href`. | Real subject/topic/group URLs, native modifier-click behavior, and Enter navigation. Display-only preview rows use spans. |
| Faint-text contrast | Confirmed on the four shared background surfaces: 2.97–3.45:1 in light mode and 3.19–4.11:1 in dark mode. | Light `--text-faint` is `#5f6b82` (minimum 4.62:1); dark is `#8b98b6` (minimum 4.93:1). Copy/add-list controls no longer reduce this contrast with resting opacity. |
| Global search label | It had a placeholder but no explicit accessible label. | Added `aria-label="Search the reference"`. |
| Keyboard focus indicators | Native/specific indicators existed, but many custom controls suppressed outlines or only changed a border. | Shared visible two-pixel blue outline with a three-pixel offset for keyboard focus. At the owner's follow-up request, search inputs retain their existing single blue focus border instead of a second outer ring. Pointer-only focus does not acquire the ring. Edge-to-edge tiles, recent chips, suggestion rows and sidebar subject buttons/sublinks use an inward offset so clipping containers do not cut the ring off. |
| Custom radio keyboard behavior | Confirmed: button-based groups lacked the standard arrow-key/roving-focus behavior. | Shared arrow wrapping and Home/End, one Tab stop per group, disabled choices skipped, focus preserved when Settings redraws. Read-only submitted answers are not interactive Tab stops. |
| Skip link | No skip link existed. A main landmark already existed, so this was not an absence of every bypass mechanism. | First keyboard link now skips directly to main content without changing the app route. It is hidden until focused. |
| Reduced motion | Only sidebar transitions were covered; explicit smooth scrolling and wheel gliding remained. | App-wide reduced CSS motion, preference-aware explicit scrolling and instant wheel movement; live preference changes also stop a running wheel glide. |
| Small icon targets | Some dense card actions were smaller than 24px. A blanket 40–44px requirement for every control would overstate the issue: size/spacing and inline-link exceptions matter. | Dense card controls now have at least 24px targets. Card/list/About controls use 40px targets on coarse pointers, retaining glyph sizes. Adequately sized controls are preserved; the About circle itself remains 16px. |
| Contest paper tabs | Confirmed: click selection existed without arrow keys, roving focus or complete tab/panel naming. | Named tablist, linked tab/panel ids, Left/Right and Home/End, selected-tab focus and the existing responsive panel display. |
| Browser page titles | Confirmed: routes kept one static title. | Route-specific card, problem, book, practice/results and contest titles; selecting a paper updates its title too. |
| Unnamed Page Tools groups | Confirmed in the Page Tools appearance controls. | Text size and Theme have explicit group names. |
| Focus after route changes | Focus could remain on a removed element or an old navigation control. | Router navigation focuses the new content heading, with main as a fallback, without disrupting saved scroll restoration. Initial load does not steal focus. |

Adding real sidebar links also required keeping collapsed sections and the closed mobile drawer out of keyboard navigation. They now use `inert`; subject buttons expose expansion/control relationships. Opening the drawer moves focus inside it, Tab stays among its controls, and Escape closes it and returns focus to the menu button. Nested dialogs retain their existing focus handling.

The owner's screenshot follow-up confirmed that outward rings were clipped by recent-item rows, home tiles and sidebar subject/topic controls. Those boundary controls now draw the same two-pixel ring inside. Recent chips remain one row and scroll horizontally instead of hiding wrapped keyboard stops; long labels truncate visually while retaining their full accessible text. Index/Glossary search jumps focus the exact reference paragraph. Reduced-motion readers get a temporary static highlight rather than an animation that disappears immediately.

The review also found that browsing-card names needed ordinary links for keyboard access. They now link to their card pages with inherited styling; whole-card pointer behavior remains available. Star controls expose their label and pressed state.

Results overview keeps the owner's blue-highlight preference. The visible changes are contrast, keyboard rings and the focus-only skip link, plus room for small targets; the page structure is retained.

#### Implementation and validation

`js/accessibility.js` provides shared choice-group behavior, skip navigation and motion helpers. The app owns real URLs, route titles, sidebar availability and page focus. All new smooth scrolling should use `AppAccessibility.scrollBehavior()`.

Run against a served checkout with Playwright available:

```sh
CHROME=/path/to/chromium COMPMATH_URL=http://localhost:8765 node tools/check-accessibility.cjs
```

`UI_ARTIFACT_DIR` optionally captures screenshots. The browser check covers light/dark, desktop/touch, contrast, skip navigation, focus rings, real sidebar URLs and modifier clicks, radio persistence and read-only answers, Settings redraws, Page Tools names, contest tabs, page titles/focus, reduced motion, target sizes, recent-row focus visibility, home-tile rings and list-editor move/Undo. Repository gates, the five regression suites, generated notes/shelf and asset-version checks remain required.

The completed pass passed 28 browser scenarios at 1280/375px in light/dark, including actual modifier-click navigation, browser Back focus, typing without focus theft, persisted keyboard answers, locked review, coarse targets and list-editor move/Undo. Screenshots were inspected. All repository gates, five regression suites, notes/shelf and diff checks passed.

The screenshot follow-up initially passed 32 accessibility scenarios at the same widths/themes, including fully visible last-item focus in both recent rows and inward home-tile rings. A boundary scan of visible controls on Home, Learn, Practice, Settings, a reference subject, a contest year and a textbook lesson found no further clipped rings at 1280/375px. The separate `tools/check-book-search.cjs` checks Index/Glossary jumps and reference highlight behavior in both themes and widths. These checks cover the affected flows; they do not certify every app state or assistive technology.

The owner then requested the original single-border search appearance. Search inputs retain their blue focus border with no extra outer ring or shadow. Browse by Tag initially focuses its heading, so the search field does not select itself or summon a phone keyboard; Tab still reaches search, Escape returns to the opener, and `/` still focuses main search explicitly. The browser check covers these behaviors and the same search styling in Practice, Settings and the list editor (36 scenarios), with textbook search covered separately. Sidebar subject buttons and first/last topic links are checked against every clipping ancestor, so a partial blue line is not treated as a complete focus indicator.

The Methods sidebar follow-up also passed 84 checks: the subject button and all six topic links, at all three text sizes in both themes and widths. Complete outlines were checked inside their clipping ancestors, and screenshots of subject/topic focus were inspected. All five Node suites, repository gates and generated notes/shelf/tree checks passed for the final batch.

The later general alignment pass contains focus within dense full-row links (including the home book list), with horizontal clearance around covers and no increase in row height. Ordinary buttons and inline links keep surrounding focus space. The browser check now measures all six home textbook rows for compact height and shared vertical centers. See [Practice, contest and list-editor UI review](#practice-contest-and-list-editor-ui-review) for the 132-state layout review and actual everyday UI workflows.

The final follow-up passed the 36-scenario accessibility check with home-row alignment assertions, the 132-state layout review and four complete everyday-workflow runs. No additional functional defect was found in the latter; see the UI review for the exercised steps and validation scope.

The owner’s SVG-icon follow-up preserves icon-only control names and hit areas while removing font/emoji rendering differences. Decorative SVGs are hidden from screen readers and never become separate focus stops. Star pressed state and filled/outline SVG stay synchronized through menu changes and reload; tag removal has an explicit accessible label. See the section "Practice, contest and list-editor UI review" and tools/check-ui-icons.cjs for appearance, geometry and interaction validation.

The practice follow-up adds a visible Clear answer button with a disabled blank state and focus returning to the answer control. Incomplete manual submission uses the existing named dialog with Cancel initially focused; Cancel/Escape preserve editability. Fully answered sets remain one click, and review remains read-only. Pending manual prompts are dismissed on route changes or automatic mock expiry. The final 36-scenario accessibility pass and four theme/width practice-action runs passed.

The compact-focus follow-up uses focused borders/inset underlines for text entry, including the new-list popup; ordinary keyboard outlines now keep their two-pixel width with a one-pixel gap. Dense-row inward rings are retained. The owner approved the Practice answer input’s existing three-pixel-gap ring, which is preserved. Add-to-list + buttons are square at the existing regular/coarse target sizes. Popup Create reuses Cancel’s soft-button treatment. Focused field checks and the 36-scenario accessibility check passed; keyboard indicators remain visible.

Updated owner preference after #308: the Practice answer input now also uses the compact single focused border, replacing the previously retained outer ring. A visible blue focus border remains; typing, validation and clearing are unchanged. Blank/whitespace list creation now produces a numbered default instead of leaving Create with no visible result.

Answer-focus correction after #309: the compact answer field was incorrectly gray on focus because its base ID border outranked the generic focus rule. An explicit answer-focus rule restores the blue border with inset reinforcement and no oversized outer ring. The practice-action check now verifies the actual accent colour on both the border and inset highlight.

The correction passed all four light/dark × 1280/375px practice-action runs and all repository gates.

The subsequent answer-field correction removed the inset reinforcement too: the current field has exactly one 1px blue border, and tapping blank space around it no longer focuses it. The four Practice action runs check this final behavior.

The owner’s shadow follow-up retains contrast colours and visible keyboard indicators. Floating surfaces now share the light Opened strategies reset toast shadow in each theme; small raised controls share its shadow opacity. Removed the leftover landing-search halo and reduced decorative list-editor halos. The 36 accessibility scenarios and four Practice action runs passed again. No further known everyday-use accessibility regression remains in the reviewed flows; this is not a claim to have tested every state or assistive technology.

## Show more contests and the contest order (owner, 2026-11-15)

**The glitch.** Every "Show N more contests" button redrew the whole page (`render()`), then scrolled back. Measured in headless Chromium at 1280 and 375 px: on Practice, a topic typed into Practice a topic was cleared by pressing Show more in the random picker or the Contests list, and the page moved by 100 to 400 px (the Contests list at both widths, the random picker and the browse chips on a phone). Now every list renders all its contests, the extra ones marked `data-fam-extra="<list>"` and `hidden` while folded (a CSS rule makes the attribute win over the chips' display); the button flips them and its own label in place. Re-measured: typed input stays, and the scroll stays within a few pixels; on folding the page keeps the pressed button where it was, as far as the page's end allows. A chosen contest stays chosen when its chip is folded away (main's rule that folding changes only visibility). The checks that counted chips or rows now count visible ones.

**The order.** `FAM_ORDER` is by prestige (owner): AMC 8, 10, 12, AIME, HMMT February and November, PUMaC A and B, CMIMC, SMT, BMT, ARML and ARML Local, Math Prize for Girls, CHMMC, Duke, MATHCOUNTS Chapter, State, National, UKMT JMC, IMC, SMC, Pascal, Cayley, Fermat, MMATHS, Girls in Math at Yale, UMD HSMC, Lehigh, MBMT Lower and Upper, Columbus State, Utah State, Calgary Junior. `famSeries` groups the CEMC and UKMT contests like the AMC, HMMT, PUMaC, ARML, MATHCOUNTS and MBMT series.

**Practice a card search.** Before, a card was offered only if its name contained the typed text. Now names come first (those starting with it first), then `searchFormulas(query, { only: cards with practice problems })`, the reference search with its typo repair, synonyms, keywords and semantic channel. Spot checks: "pythagoren", "angel bisector", "stars and bar", "chiken nugget", "ways to choose", "inclusion exlusion", "law of cosine", "shoelase" each put the intended card first.

**Keyboard.** With folded chips hidden rather than removed, the arrow keys in a radio group (the random picker's contests) stepped onto hidden choices; `js/accessibility.js` now treats a hidden choice like a disabled one. `check-accessibility.cjs` passes again (36 scenarios).

## Generate a mock: questions in the format's answer style (owner, 2026-11-15)

A problem counts as multiple choice when its official key is a letter, or, without a key, when its contest's papers are five-option multiple choice (`MC_FAMS`: AMC 8, 10, 12, the three UKMT challenges, Pascal, Cayley, Fermat, UMD HSMC Part I, Columbus State, Utah State; Utah's instructions say so, the others were read when they were filed). Exact-value extras and AIME keys are short answer. With the box ticked, the AMC formats draw only multiple-choice questions and the AIME only short-answer ones (15,490 eligible questions become 9,521 and 5,969 at the time of writing). Paper-only multiple-choice questions (UKMT, CEMC and the others linked to their papers) are still answered by typing the paper's answer and checked against the official solution, as before. Checked in light and dark: the box shows only for Generate a mock, its label follows the format, the source chips narrow, a generated set opens; `tests/mock-contests.cjs`, `check-accessibility.cjs`, `check-practice-actions.cjs` and `check-contest-page.cjs` pass.


## Second update of the final audits by the owner's friend (2026-12-26)

The three files again, with a new last part against 3a58152, and a few minutes later once more with a recheck of the same revision. Each finding was reproduced on `main` first, except where noted, and tried again afterwards.

| Finding | Correct? | Outcome |
|---|---|---|
| T11, R8 a rated set in two tabs grades an answer that the first tab doesn't show | yes | the tab shows the saved draft on a change, on return and before Submit set asks. A half-typed answer in the wrong form gives way to it, because only the saved one is graded |
| T11 mark a conflict, or let the student choose | taste | not done: both answers are the same student's, and the newest one is on the screen before anything is graded |
| T11 the number above the set says Unanswered after an answer, and Draft saved after clearing it | yes, in one tab too | it changes with every save |
| T12 the top bar hides a quiz's verdict at 667 × 375 | yes, on all 26 questions tried | the page scrolls just enough, also when the time runs out |
| T13 the count of a timed quiz is cut off at 320 px with Larger text | yes in the same two quizzes; here it ran 5 to 6 px past the text's edge without losing a digit | clock and count wrap below the name together |
| L8, R9 results repeat "Which of these is prime?" without the choices | yes, 20 questions | the choices stand under the question |
| L8 the explanation on demand on the results page | taste | not done: it was shown right after the answer, and Show answers on the quiz's page has all of them |
| T14 a click right after changing a list's search adds the card of the search before | yes; called safe to defer | fixed all the same, in three lines: such a click adds nothing |
| Earlier findings T1 to T10 are fixed; 388 quiz keys are right | not tried again | nothing to do |

## Update of the final audits by the owner's friend (2026-12-26)

The three files of the final set, each with a new last part against 9fee53e that replaces its earlier priorities. Both new findings are real; each was reproduced on `main` first and tried again afterwards.

| Finding | Correct? | Outcome |
|---|---|---|
| T9, L6, R6 Learn rejects sin(60°) where the key has no π | yes, in all four exercises | one reader for Learn, Practice and Arena, `trigDegrees` in `learn-answer.js` (PR 876). It also reads sin 60° and 2sin(60°), which Practice marked wrong |
| T10, L7, R7 an old result shows the task of another problem | yes | the task is read from the result itself, on results and in Arena's What to study, which had the same mix-up (PR 878) |
| T1 to T8 are fixed | yes | tried again on `main`: both import orders, the eight wrong values, the starting level, the trapezoid's task, a full storage with Save again, percentages, 100 double roots and the waiting self-check |
| L4 a link back to missed essentials works | yes, read in the code | nothing to do |
| L1 A2.1.7 has two exercises | yes, called low priority | left: every section stays as it is (owner, 2026-12-26) |

## Final set of audits by the owner's friend (2026-12-26)

Three files (technical and interface, learning, repository cleanup), written against caa2e0f with a follow-up against 911a3b3. The cleanup file repeats the findings of the other two and adds which tests to write. Each finding was reproduced in the app on `main` first, and tried again afterwards.

| Finding | Correct? | Outcome |
|---|---|---|
| T1, R1 importing a file with a later, empty copy of a set replaces the finished one | yes | `PracticeSessions.mergeImported`: finished work stays, and different answers are kept as two sets instead of asking |
| T2, L1 the textbooks accept 0 for 1/2^2012, and seven more | yes, all eight | rational values are compared exactly. The arithmetic moved from `practice-sessions.js` to `learn-answer.js`, so both use the same |
| L1 (-243)^(-3/5) is refused though the book teaches it | yes | read, in Practice too; 1/0 and (-4)^(1/2) are sent back without a try |
| T3, L2 a student rated 1208 gets problems from 2550 to 3000 "near your rating" | yes | `levelNear` goes by the distance of the problems; the note gives the size of a short set. On 218 to 433 cards at five ratings, no set starts 400 or more away while a problem within 150 exists (before, 10 to 24) |
| L2 name the counts of both choices in the note | taste | not done: the slider and the count show them as it moves |
| T4, L3 results leave out the task of a chosen mistake | yes, where the choice has no card | shown with its problem and text; a card's task is shown too |
| T5, R4 results look saved when storage is full | yes | a red line with Save again on the set, its results and its review |
| T5 a way to copy unsaved work | the answers already stand on the results page | not done |
| T6, L5 1500% counts for 15 | yes, in all three items that ask for a percentage | a percent sign there only repeats the unit |
| T7, L5 the quadratic tool says "no real roots" for 0.1, 0.6, 0.9 | yes | the discriminant is worked out in whole numbers |
| T8, L4 a self-check answer shows as 0% | yes | "Awaiting self-check" with a link to it, and no percentage; Completed sets say "1 to check" |
| L4 no way back to missed essential problems | yes | the line under Practice links to the first |
| A2.1.7 has two exercises | on purpose | nothing changed |
| R5 tests for all this | yes | in `tests/answer-keys.cjs`, `practice-sessions.cjs`, `problem-difficulty.cjs`, `check-math-tools.cjs` and `check-practice-actions.cjs` |

## Third set of audits by the owner's friend (2026-12-26)

Three files (technical and interface, learning, repository cleanup), written against 3fbe520. Each finding was reproduced on `main` at 40763fe first.

| Finding | Correct? | Outcome |
|---|---|---|
| T1, L1 "s=4, r=5" counts for r=4, s=5 | yes, also in points such as (x,y) | names are matched to the prompt's (`LearnAnswer.read`) |
| T2 "8%", "8°", "1%00", "1$00" are accepted | yes | sent back without a try; only a prompt that asks for a percentage takes 12% for 12 |
| T3 merging an old Arena record reopens placement | yes, for two problems of one session that were linked later | `Arena.merge` keeps both answers |
| T4 a copied link to a textbook exercise opens at the section's top | yes | the address names the exercise (`?at=`) |
| T5 "Full solution" leads to an exercise with its solution closed | yes | the line says that an exercise shows it after a try |
| L2 C3.5.6 jumps from no carry to a very hard problem | yes | one exercise between them, our own (`p-digitsum`) instead of the suggested one, which repeats the section's theorem |
| L3 a list of self-check questions for the proof in A1.1.2 | taste | not done: one proof of 246 would differ from the rest, and its solution already shows both factors |
| L4 follow-ups for ten problems with only an outside solution | the counts are right | long-term work, on hold by the owner |
| L5 comparison problems for cards without contest problems | no error named | not done |
| R1 the check for copies reads a quarter of the statements | yes | it reads all; 11 questions (12 copies) were found and linked. The audit's own search, for identical text, had found none |
| R2 a failed write leaves half a batch | yes | the files are put back |
| R3 a letter correction can be lost; an alias can change a shared review | yes | both repaired |
| R4 the search indexes are cut out of `app.js` | yes, but a broken cut stops the build, and `gates.sh` compares both indexes | an edit to `app.js` now rebuilds them; the code stays where it is |
| R5 a browser that doesn't start passes, and so does a wrong address | yes | both fail |
| R6 tests for what a student types and restores | yes | added to `tests/answer-keys.cjs` and `tests/arena.cjs` |

## Follow-up audit by the owner's friend (2026-12-26)

Three more reports, on what the first audit changed (snapshot 7609291). They confirm most fixes; the table has what they still found. Each finding was tried or computed first.

| Finding | Correct? | Outcome |
|---|---|---|
| Saved answers keep the verdict of an older grader | yes | an answer is graded again when it is shown |
| Correct and Not correct are too pale on their tints | yes, 3.97 and 3.88 to 1 | darker, over 5 to 1 |
| Four visible pixels make an example "seen" | yes | most of the statement must be on the screen for a second, in the active tab |
| Typing a proof does not count as a visit | yes | it does, without a grade |
| "Accuracy on submitted answers" counts problems | yes | "Solved within two tries" |
| A stalled Mark your mistake file holds Practice up | yes | Practice opens without it, and the follow-ups join when they arrive |
| A list with an entry missing gets a general message | yes (G3.3.8) | the message says that an entry is missing; no separate hint, since that would give the case away |
| **One question in two papers counts as two problems** | yes, and wider than reported: the reports count 764 groups with the same text | 926 more copies linked after comparing every number, choice, key and figure (1,655 in all). Pairs that differ in a number stay apart. `tools/check-twins.cjs` |
| 22 groups with different ratings | yes, 39 once reworded copies are counted, and 25 with different topics or cards | one rating, topic and card list for each; see below for the four that were mistakes |
| N2.5.4: the theorem also applies to choice (B) after regrouping | yes, $8^{10}-2^{10}=64^5-4^5$ | the question says "directly" and "as written", and the solution shows the regrouping |
| 2024 Duke #1: not every number contains all five at first | yes | the solution speaks of the numbers that went into it |
| 2026 Duke #10: the absolute value is missing | yes; the volumes were right | added, and the follow-up asks why the sign can change |
| A2.9.1: "No number of examples proves it" | yes, for a finite set it can | corrected, and the same sentence in C1.1.1 |
| Direct Proof ends with "No linked contest problems yet" | yes, but the card has two exercises of its own | such a card now points to them. The same note covers the 28 taught cards without a contest problem |
| Offer an unseen question after a first pass | a new study feature | not done; the owner wants none |
| `add-problems.py --finish` can drop fields, reads `redo: no` as yes, checks less than it writes, and can stop halfway | yes; nothing had been lost | every field left out stays, `yes` is required, `--check` makes the same files, and either all are written or none |
| Volume reviews and front matter have no check on lists | yes | one rule for all three, `tools/curriculum/answer-rule.cjs` |
| `browser-checks.cjs 7/6` checks nothing and passes | yes | refused |
| A changed answer key does not rebuild the solution files | yes | `bump-versions.py` does it |
| The plan's 840 reviewed problems, the note over MBMT 2015 | yes | dated, and corrected with eleven like it |
| Shared grading, the size of `app.js`, stored IDs and backup formats | matters of taste, and the reports advise care too | left alone |

**Mistakes found while linking the copies:** 2006 Fermat #21 to #23 had each other's topics, cards and ratings, and 2007 Pascal #18 had #19's. 2016 Utah Junior #17 is D, not E: the official solution finds 8, which is choice (d), and names the wrong letter. The figures of 2004 Lehigh #32 and #40 had lost their shading. The published 2024 MBMT Geometry papers have no diagrams, so the statements of Lower #4 (Upper #2) and Lower #5 say what they showed. All have a brief solution and a follow-up now.

**Left as they are:** three questions stand twice in one textbook, under two contest names: 2008 Pascal #14 and Fermat #8, and 2011 Utah Senior #24 and Junior #28 (N1.5 and N1.9), and 2025 PUMaC B #5 and A #3 (C2.4 and its volume review). Each fits its place, and replacing one means a new problem and a new solution in the book.

## Audit by the owner's friend (2026-12-25)

Three reports on a snapshot of the app: technical and interface (T), learning (L), repository (C). Each finding is checked for correctness first, and in the subjective ones only what is safe and helpful is done (owner).

**What was done with the technical and learning findings** (each was tried in the app or in the code first):

| Finding | Correct? | Outcome |
|---|---|---|
| T1 joined lists ("161, 529" read as 161,529) | yes, five keys | fixed in `js/learn-answer.js`; lists are stored with spaces, and `check-chapters.cjs` checks it |
| T2 answers with named places accepted in any order | yes, four | `ordered: true` on the item, checked too |
| T3 `sqrt(2)^2-1` refused for 1 | yes | rounding of worked arithmetic is allowed for; a typed 1.0001 is still wrong |
| T4 "Correct" stays while the answer is edited | yes | the verdict goes away, and returns if the checked answer is typed again |
| T5 a solution cut off at 360 px | yes, about ten formulas | long formulas break or scroll; a sweep of most sections found the others |
| T6 the book's color doubles as "right" | yes | green and orange in every book; hovering looks different |
| T7 Submit twice uses up Arena's second try | yes | the first answer is not accepted as the second |
| T8 subject totals overlap | yes | a note under the bars when they do |
| T9 a partial export resets the reminder | yes | only a complete export does |
| T10 Practice needs `review-guidance.js` | yes | Practice opens without it; Mark your mistake is left out until the app is opened again |
| T11 the home page loads 12 MB | yes, but on purpose | kept: it loads after the page is ready, so that Practice opens at once (owner, 2026-11-22), and not with a data saver |
| T12 checkpoint instructions not shown | yes, 64 | shown; 30 that said nothing were removed |
| L1 "every hypothesis is used" (A2.9.1) | yes, the sentence was false | rewritten, in the chapter's summary too |
| L3 wrong answers give no hint about format | partly: an unreadable answer already does | the instructions of T12 cover the rest |
| L4 opening a page marks it Read, and its Examples as met | yes | Visited after 20 seconds or an answer; Examples once on the screen |
| L5 long sets have no way to the next essential problem | yes | a count and a link under Practice |
| L6 24 sections have no checkpoint | yes | ten that teach something new have one (G2.1.6, G2.10.5, G2.12.7, G2.14.5, G3.3.8, N2.3.4, N2.5.4, N2.5.6, N2.6.4, C2.5.4); the others apply or mix earlier methods, and stay as they are |
| L7, L8 brief solutions and follow-ups | yes | long-term work, on hold by the owner |
| L9 169 cards have no lesson | the count is right, but nearly all are outside the books on purpose | six cards got a related section (`related` in `section-links.json`) |
| L10 a card without contest problems offers a topic as if it were the card | yes | the link says it is broader practice |
| L11 "Practice this more" stops at four links | yes | cards come up earlier, and the rest open under "more"; the set-up page already shows the Elo range |

**What was done with the repository findings:**

| Finding | Correct? | Outcome |
|---|---|---|
| C1 a misspelled browser check passes | yes | `browser-checks.cjs` stops and lists the names |
| C2 checks test the stored answer, not what a student does | yes | the textbook app checks type wrong and right lists, edit a checked answer and open a solution at 360 px; a pull request that changes the textbooks' code or styles opens four sample chapters |
| C3 `practice-gaps.js` skips files it can't read | yes | it stops. Its counts include the app's own exercises, so they differ from the picker's on purpose |
| C4 the README overstates card links and misplaces Arena | yes: 3,514 problems have no card | corrected |
| C5 how files reach the browser is not written down | yes | a table in CONTRIBUTING, "How each file reaches the browser"; `fetch-live-statements.py` says so if it can't raise the version |
| C6 `bump-versions.py` goes on after a failure | yes | it stops, and reads renamed files and names with spaces |
| C7 keep both search formats and the old progress key | yes | nothing changed |
| C8 to C10 splitting the grader, `app.js` and the lesson choices | matters of taste | not done: large rewrites with nothing to gain for a student, and a risk to saved progress |
| C11 hovering and grading share a style | yes | fixed with T6 |
