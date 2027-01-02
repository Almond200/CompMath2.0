# The figure pass

A diagram for every visual problem, Checkpoint and Example that has none (owner, 2026-12-23). The rules are in [AUTHORING-STANDARD.md §9](../../../../curriculum/AUTHORING-STANDARD.md). Both rounds are finished (2026-12-23 and 2026-12-25); this is how to draw another. Run everything from the root of the repository.

## One chapter

1. List its items that have no figure, with the problem and the solution: `node tools/curriculum/figures/pass/nofig.cjs G2.7` (`-s` for counts only). Choose the ones with something to draw.
2. Write one `keep(draw("item-id", ...))` for each, in a file of its own, in the notation of [quick.py](../quick.py). A figure is named after its item. For cells, tiles, colorings and lattice paths write `keep(board("item-id", ...))`, and for graphs in the plane `keep(plot("item-id", ...))`; their arguments are explained in `quick.py`. The id must be written out, because `place.py` reads it from the file. Compute every point from the problem's numbers, and `assert` the lengths and angles that the solution claims.
3. Place them: `python3 tools/curriculum/figures/pass/place.py G2.7 <that file>`. It adds the block to the chapter's figure script, runs it, and puts each figure and its reference in the item's solution. `--st item,item` puts one in the statement instead, only where it gives nothing away. It can be run again after a change: a figure already placed stays where it is.
4. Look at every one: `node tools/curriculum/figures/pass/look.cjs G2.7 <picture>.png [names]`. The usual faults are a length whose label sits by the wrong segment (`AB!=5` and `AB+=5` choose the side) and a label far from its point (`at={"P": 90}`).
5. Run `python3 tools/bump-versions.py --changed` and merge, a chapter or two at a time. Which checks to run, and when, is in CLAUDE.md, "Publish a change"; GitHub runs `check-chapters.cjs`, `check-display-width.cjs` and `check-pages.cjs` on `main`.

`place.py` finds the figure file as `tools/curriculum/figures/g2_07.py`. Volume I and III geometry keep some figures in `geometry1.py`, `geometry3.py` and the `<chapter>_review.py` files; look there first.
