# The thirteen old textbooks (retired 2026-12-23)

These are the AMC, AIME and Olympiad textbooks that the app's Learn section showed until 2026-12-23, when the twelve textbooks of the curriculum replaced them (owner's decision: phase all thirteen out, but keep them here).

**Nothing here is loaded, linked or checked by the app.** Do not edit these files or link to them. What the new books may still need from them is listed in [curriculum/WRITE-LATER.md](../../curriculum/WRITE-LATER.md).

| Here | What it was |
|---|---|
| `js/data/learn/` | the chapters, the shelf (`shelf.js`) and the further-reading lists |
| `js/data/learn-summary.js`, `js/data/lesson-topics.js` | the generated summary and the hand-made topics of each lesson |
| `app/learn-renderer.js` | the part of `js/app.js` that drew the books |
| `tools/`, `tests/` | their generators, gates and browser check. The paths inside are the old ones, so they do not run from here |
| `docs/LEARN-OUTLINE.md` | the outline the shelf was generated from |
| `docs/TEXTBOOK-REVISION.md` | the record of their last revision |
| `docs/CONVENTIONS-14.md` | the rules they were written by |

**To see them running,** check out the last commit whose app shows them, `52799752fbfd3cdef680def42d035d5fdfef2492`, and serve it.

A student's old answers and notes stay in their browser (`mq-learn`) and in Export and Import.
