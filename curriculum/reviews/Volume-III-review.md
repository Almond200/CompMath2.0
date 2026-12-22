# Volume III: review of the four books together (2026-12-22)

One pass over Geometry III, Algebra III, Number Theory III and Combinatorics & Probability III, against AUTHORING-STANDARD §15.4 (cross-references, arc, one home per fact, one notation, order of difficulty) and §15.5 (figures, headings, pages at phone width). Each chapter already had its own review ([A3](A3-review.md), [N3.1 to N3.6](N3.1-6-review.md), [N3.7 to N3.9](N3.7-9-review.md), [G3](G3-review.md), whose read for teaching came after this pass, and C3 in its own batch); this pass looks at what only shows across chapters. No archive key changed.

## Found and fixed

| What | Where | Fix |
|---|---|---|
| Citations that named the wrong section | G3.5, G3.8 (2), G3.10, A3.10, C3.6, N3.3 close | Every citation to another chapter was read against its target. Seven corrected; the rest hold. |
| Hints that gave the method | 44 hints in A3.8, C3.5, C3.9, C3.10, G3.3, G3.5 to G3.10, N3.2 | Rewritten as questions or pointers (§14). |
| Problems far out of order of difficulty | 58 lists | Reordered with the fewest moves: no Practice Problem is followed by one rated more than 250 lower, no Challenge Problem by one more than 100 lower. |
| "The previous problem" after reordering | A3.7 `p-duke22`, `p-amc26` | Made self-contained, or cited by reference. |
| Run-in headings that say nothing ("The count.", "Answer.", "Total.") | 12 chapters | Dropped, or renamed after the step. Names of steps (Telescope, Merge, Bound, Construction) stay. |
| Book text that comments on answer keys | G3.12 `h-hmmt25`, N3.8 `p-gim24`, A3.10 | Removed. The grading note on the problem's page in the app does this. The Geometry III, Algebra III and Number Theory III front matter said that "the solution says why"; it now points to the grading note. |
| Few Checkpoints with lettered answers | C3.9 | `c-doors` added (three doors, four mechanisms), recomputed in `verify/c3_09.py`. |
| Visual problems with no diagram | 73 items, listed below | Drawn by the chapter figure scripts; every figure asserts what it shows. |
| Displays too wide for a phone (375 px) | C3: 19 displays in C3.1 to C3.4, C3.7, C3.9 to C3.11 and the Review | Broken over two or three lines. |
| Link text with a formula in it, which printed as raw markup | C3 Review, 2 links | Reworded. |
| A figure label under 11 px on a phone | C3.3 `noadj` | Redrawn with larger numbers. |
| Dollar signs inside formulas | C3.3 `p-queue` (tickets), C3.4 (the gambler) | Written as words, as elsewhere in the shelf. |

## Figures that came out differently on another machine

GitHub's check failed once because G3.12's `aime22` listed three equally distant points in an order set by the last bit of the arithmetic. They are now sorted by angle. Rerunning every figure script with last-bit noise showed a second cause: `geometry3.py` cut the width of a square figure down to 459 or 460 by the same accident (G3.2, G3.3 and G3.5). Both are fixed, and two Volume III figures with a coordinate exactly between two roundings (C3.7 `axes`, G3.8 `chmmc21`) were resized slightly.

## Figures added

- **Geometry III Review** (22): every problem but two. `rv-aime88` (a slope through a centroid) and `rv-hmmt17n` (a radius in the coordinates of a tetrahedron) are computed from coordinates in one line, so they have none. The figures stand in the solutions, so they give nothing away.
- **Combinatorics & Probability III Review** (5): `rv-smt20`, `rv-pumac17`, `rv-hmmt19`, `rv-necklace`, `rv-aime10`.
- **Combinatorics & Probability III** (33): C3.1 (2), C3.3 (1), C3.4 (3), C3.5 (8), C3.7 (9), C3.8 (7), C3.10 (2), C3.11 (1).
- **Algebra III** (5): A3.4 (1), A3.8 (1), A3.9 (3). **Number Theory III** (3): N3.9. **Geometry III** (5): G3.2 (1), G3.3 (1), G3.4 (3).

## Judged and left

- **Visual words, no diagram.** The remaining problems that mention a circle, a cube or a grid are nearly all of three kinds: the word is part of the wording only ("perfect square", "complex root"); the section's own figure already shows it (the cube of C3.7 for the four other cube colorings, the rings of six, $K_5$ in C3.8, G3.7's `stretch` and `incenter`); or no true-to-scale picture is possible (G3.8 `e-aime19`, with vertices at distances about $26$ and $10^5$; G3.12's $7$-simplex). A few more are short counts where a picture would repeat the formula.
- **Two pairs still out of order.** N3.2.1 `p-aime04` before `p-cmimc20` and N3.2.2 `p-amc08` before `p-pumac12` stay, because text between them separates the runs.
- **G3.12's Review opens at 2380.** The set is mixed on purpose.
- **2021 AIME II 14** is drawn on another acute triangle than the one the statement fixes, and **2018 AIME II 14** cuts its lines off before $Z$; both captions say so.

## Notation

One symbol per idea holds across the four books: $v_p$, $\operatorname{ord}$, $[ABC]$ for areas, $s$ for the semiperimeter, $\omega$ for a primitive root of unity, $e_k$ and $p_k$ for symmetric and power sums. One slip: the Number Theory III Review wrote $\nu_p$ beside $v_p$; it is $v_p$ throughout now.
