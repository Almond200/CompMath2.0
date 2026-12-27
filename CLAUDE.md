# Competition Math Reference: read this first

These are the owner's rules for every agent, Claude or Codex: how to work, publish and hand over, and the rules that hold everywhere. The rules for one kind of work are in the file that "Where a rule is kept" names, at the end, and they bind as much as these.

The app is complete in its main parts: the cards, the twelve textbooks (live in the app since 2026-12-23), the topic tree and the tagging. Don't restart any of them because an old record or a count in a data file looks unfinished. Whatever you change, the reference cards, the problem database, Practice and Arena must keep working.

## Start, and hand over

1. **Read `PLAN.md`, "Current state" and "What is left", before doing anything.** They say where things stand, what is in progress and what is still open. Start no work that the owner has not asked for. After a usage limit resets, don't resume on your own: wait until the owner says to go on. If the owner allows a job to restart by itself, that holds for that one job and ends with it.
2. **Ask when a request is unclear.** If what the owner asks can be read in more than one way, ask which is meant before acting, instead of assuming. Small development decisions that a request leaves open are yours to make, and plain writing and fixes go ahead without asking. A new card or topic, or a real choice about the app, waits for the owner in `QUESTIONS.md`.
3. **Changing a rule.** A rule the owner asks to change is changed, without asking again. Ask first only when the owner is vague about what the rule should say. Never change a rule silently: say in your answer which rules you changed.
4. **Keep the record as you go.** Credits can run out at any time, and the next chat starts from these files. At the end of each step, and in long work about every 30 cards or 25 problems:
   - update "Current state" in `PLAN.md` (what is open; a finished entry moves to `docs/history/PLAN-HISTORY.md`);
   - add an entry to `CHANGELOG.md`;
   - commit and push.
5. **Say who does what in [WHO-DOES-WHAT.md](WHO-DOES-WHAT.md),** the one place that records it. Add your row when you start a piece of work, and update it when you open a pull request, finish or stop.
6. **Remind the owner to switch chats** after about 15 to 20 of their messages, once "Current state" is up to date and pushed.

## Branches and shared files

- Claude works on `claude/` branches and Codex on `codex/` branches. When two tasks run at once, each has a branch of its own, edits only its own lines in the shared files, and says which shared files it changed. A branch that was deleted is made again from current `main` when new work needs it.
- **Textbook work goes to Claude, not Codex** (`curriculum/` and `js/data/curriculum/`), unless the owner hands a book, chapter or review to Codex by name.
- **Any agent may edit the shared files:** `PLAN.md`, `CHANGELOG.md`, `QUESTIONS.md`, the other guides, `curriculum/TRACKER.md` and the `?v=` version numbers in `index.html`. When branches meet, keep both sides' changes.

## Publish a change

1. **Build what the change needs.** `python3 tools/bump-versions.py --changed` raises the version numbers in `index.html` for every changed file and rebuilds the files generated from the textbooks and the problem data.
2. **Don't run the test suites yourself, and don't wait for GitHub's.** Take one quick look at a page whose looks or behavior you changed. For code that the whole app shares (`js/app.js`, `js/learn-answer.js`, `index.html` beyond its version numbers), open the app and try the changed feature before merging. This comes before every list of checks in these files. **One exception, for problem data** (owner, 2026-12-27): after a change to a problem, its answer, tags, rating, statement or follow-up, run `tools/check-problems.sh` (about ten seconds) and merge only when it passes.
3. **Compare before and after for a significant change to the architecture** (owner, 2026-12-26). That is a change to something many pages are built on: the shared layout or styles, the structure of a kind of page, or a reorganization of the app's code. Do this before merging, on top of step 2:
   - run `node tools/compare-pages.cjs`, which opens the same pages in the old and the new version, at a laptop's width (1512px) and a phone's;
   - press through the dialogs, sets and menus the change touches, in both versions;
   - explain or repair every difference, also on pages the change was not meant for, and say in the pull request what was compared.

   It isn't needed for a card, a problem, a textbook chapter, wording, or a change to one page.
4. **Merge your own pull request right away,** after each chapter or other finished piece of work (for problem data, about once per contest), so that pull requests don't pile up and clash. First pull `main` into your branch and keep both sides of any conflict. Then push, open the pull request and merge it. `main` is what the live app shows, so a merged change is live. Bring your branch up to date with `main` before the next piece of work. If the last pull request has merged, open a new one from the same branch. Never merge another agent's pull request.
5. **Describe it fully, in plain English.** Pull requests are how the owner follows the work: say what changed and why, for every commit in it. If a pull request gets another push after it is opened, update its title and description, and add a short comment that says what the new commit changed and why.
6. **Look at GitHub's results on `main` now and then,** and fix anything red in a later push.

## Problems and answers

- **What a problem needs** when it is added, finished or corrected is one table: CONVENTIONS §11, "Finishing a problem". It names every step (solving, brief solution, cards, topic, rating, follow-up, figure, copies, register) and what needs none of them. A problem is done when every step has an answer. Don't work from a shorter list, and don't write one.
- **Ratings:** a rating stays unless it is way off. The whole rule is at the top of [DIFFICULTY-RATINGS.md](DIFFICULTY-RATINGS.md).
- **Mark your mistake.** Every problem that is added, or edited in its key, statement, solution or tags, gets a Mark your mistake follow-up if it has none.
  - It belongs to Practice and Arena only. The textbooks have no Mark your mistake panel.
  - Paused: going back over older problems that nobody has touched, and the problem diagnostics, which stopped at PR #515. Resume either only when the owner asks. If the diagnostics resume, use the live [register](tools/data/diagnostic-reviews.json) to leave out problems whose `steps` say that everything needed is done; an entry without `steps` doesn't show that ([checkpoint](AUDITS.md#problem-diagnostics-through-pr-515)).
- **The agent that finds an issue fixes it and marks it.** That includes a wrong key, tag or figure found while choosing problems for a textbook. A corrected answer key always gets a grading note that explains the difference (AUTHORING-STANDARD §11).
- **Every number is checked by computation** where it can be, not only by reading. The record of a check says what was really done, by computer or by hand, and never names a computation that wasn't run.
- How a contest is added: [CONTRIBUTING.md](CONTRIBUTING.md), "Adding a contest". How a problem is filed: [TOPIC-TREE.md](TOPIC-TREE.md), "How problems get their nodes".

## Cards, tags and topics

- **One fact, one home.** A fact is written in full in one place; other places link to it.
- **Before editing any card, reread CONVENTIONS §1 and §2.** A Key forms bullet is the maths, then ` — `, then a short lowercase gloss, never a paragraph. Every Key form is proved in Why it works, or quoted there with a source if its proof is beyond contest level.
- **Every card has at least two practice problems:** linked contest problems, or else exercises in `extra-problems.js`. `gates.sh` fails otherwise. A new card follows the checklist in CONVENTIONS, "New cards are registered".
- **A tag** on a problem is a formula, method or pattern card that it cites (`cards`, `alternateCards`). Tag a card only where the problem's route really uses it, never to give a new card a problem. A tag on a problem shared by an AMC 10 and an AMC 12 goes on both.
- **Be critical, not passive.** When you tag or file a problem, look for errors and say so. If no card or topic really fits, or a strategy, tag, card or topic is wrong, fix it or add a row to `QUESTIONS.md`. Don't settle for the best-fitting tag.
- **A missing formula or card** found on the way goes into `QUESTIONS.md` for approval, with the next P-number, newest first. Until it is decided, the problem cites only the cards that its route really uses, or none (CONVENTIONS §11).
- **Filter candidates with common sense first.** Propose what AMC, AIME or olympiad problems actually use. A result used only in olympiads belongs when it is shown to matter there: name the kind of problem it solves. A result never used in contests, such as Dirac's theorem or the Prime Number Theorem estimate, stays out.
- **LIVE's concept tags** (`tools/live-cache/`) are hints for finding problems and gaps, never a source of tags or text.
- **Search.** Rebuild the search index once, at the end of a step, not after each small card edit. Don't correct every search that ranks badly: change the search or a card's keywords when a result is off by a lot, or when the change helps many searches. The benchmark doesn't have to be perfect.

## Textbooks

- **How they are written** is in [AUTHORING-STANDARD.md](curriculum/AUTHORING-STANDARD.md), described in [curriculum/README.md](curriculum/README.md); how the app uses them is in CONVENTIONS §14.
- **They stay at a high level and are not too easy.** Basic is not easy: a basic problem uses relatively simple techniques but can be hard to solve. The practice of a Volume I is basic in this sense, not easy.
- **A chapter has as many problems as its sections need,** each one there because it teaches or tests something the others don't.
- **No chapter or lesson title names the AMC 10 or AMC 12.** An advanced chapter is "Advanced counting", not "Counting for the AMC 12".
- **Hints:** only a hard Practice, Review or Challenge Problem may have one or two short hints, each behind a line that reads Hint; most have none (AUTHORING-STANDARD §14).
- **If the owner ever starts another book,** two book tasks run at once, each its own task. When a book is written, read the whole book through afterwards, chapter by chapter, for teaching mistakes and readability. This is separate from the short review at the end of each chapter.
- **Where no good option is both easy to use and within the rules,** do something sensible and say what you chose, rather than ask.

## Never

- **Never put the owner's name in the app's files.**
- **Never copy from the Think Academy Year 2 PDFs** that the owner supplies: no text, exercises or figures, and never commit them. They are copyrighted; use them only as a guide to structure.
- **Never load, link to, edit or delete `archive/old-textbooks/`,** where the thirteen old books are kept.
- **Never bring back** a separate problem search, the in-app find, a label setting, a level filter, or hints in Practice and the archive. Never add proof-based competitions. The search inside a textbook was asked for: keep it, separate from the main search. Problems found by their text stay a small part of the main search (CONVENTIONS §16).
- **Never bring back** the card order "By contest tier" (the orders are Curated and Most used), or the card for Ramsey $R(3,3)=6$, which was removed on purpose.

## Where a rule is kept

A rule is written out in one file, and other files point to it. Before you add a rule, look for it in its file: change the one that is there instead of writing it a second time. If two files disagree, the one named here is right; fix the other.

Write a rule so that a new chat understands it alone: say what to do, when it applies and its exceptions, in whole sentences, and name the file, tool or section it means.

| Rules about | File |
|---|---|
| how to work, branches, publishing, handing over, what never to do | this file |
| cards, figures, tags, problems and their answers | [CONVENTIONS.md](CONVENTIONS.md) §0 to §15 (its first table says which section) |
| how the interface looks and behaves | [CONVENTIONS.md](CONVENTIONS.md) §16 |
| writing a textbook | [curriculum/AUTHORING-STANDARD.md](curriculum/AUTHORING-STANDARD.md) |
| the topic tree, and filing a problem in it | [TOPIC-TREE.md](TOPIC-TREE.md) |
| what a problem needs when it is added or edited | [CONVENTIONS.md](CONVENTIONS.md) §11, "Finishing a problem" |
| difficulty ratings; mock contests | [DIFFICULTY-RATINGS.md](DIFFICULTY-RATINGS.md); [MOCK-CONTESTS.md](MOCK-CONTESTS.md) |

These files hold no rules of their own, or only procedures and records:

| Question | File |
|---|---|
| What is running and what is open | `PLAN.md` |
| Who is doing it | `WHO-DOES-WHAT.md` |
| Decisions waiting for the owner | `QUESTIONS.md` |
| Which check covers what, and how the app's code is laid out | `CHECKS.md` |
| Reasons, longer procedures, and settling a merge conflict | `CONTRIBUTING.md` |
| What the app has, and every file and tool | `README.md` |
| Finished work, old audits and old changelogs | `docs/history/`, `AUDITS.md` |
