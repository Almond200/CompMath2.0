#!/usr/bin/env python3
"""Figures for the Combinatorics III Review (combinatorics-3/review.js): each is named review-<item>.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/review-figures.js.

usage: python3 tools/curriculum/figures/c3_review.py [--check]
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/back"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/review-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def cell(f, x, y, fill="ff"): f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], fill)
def lines(f, n, ox=0, role="given"):
    for k in range(n + 1): f.seg((ox, k), (ox + n, k), role); f.seg((ox + k, 0), (ox + k, n), role)

# ---- rv-smt20 ----
MV = "RUDRDUDRD"; ST = {"R": (1, 0), "U": (0, 1), "D": (1, 1)}
pts = [(0, 0)]
for m in MV: pts.append(add(pts[-1], ST[m]))
assert all((p[0] + p[1]) % 3 for p in pts[1:])
f = Fig("review-smt20", "Lattice points from (0,0) to (7,6). The points whose coordinate sum is a multiple of 3 are open circles. A path of right, up and diagonal steps leaves the origin and avoids all the open circles",
        "The start of a path. After the origin it may not visit a point with $x+y$ divisible by $3$ (open), so after the first step right-or-up steps and diagonal steps alternate.",
        (-0.5, 7.5, -0.5, 6.5), width=300)
for a, b in zip(pts, pts[1:]): f.seg(a, b, "key")
for x in range(8):
    for y in range(7):
        if (x + y) % 3 or (x, y) == (0, 0): f.dot((x, y), 2.6)
        else: f.circle((x, y), 0.13)
keep(f)

# ---- rv-pumac17 ----
R8 = [(0, 0), (0, 1), (1, 1), (1, 2), (2, 2), (2, 3), (3, 3), (3, 4), (4, 4), (4, 5), (5, 5), (5, 0), (6, 6), (6, 7), (7, 7), (7, 6)]
assert len(set(R8)) == 16 and all(sum(r == k for r, _ in R8) == 2 == sum(c == k for _, c in R8) for k in range(8))
f = Fig("review-pumac17", "An eight by eight chessboard with sixteen rooks, two in each row and each column. Lines join rooks in the same row or column and form one closed loop through twelve rooks and another through four",
        "One placement. Joining the two rooks of each row and of each column gives closed loops: here one on $6$ rows and columns and one on $2$, the type $6,2$.",
        (-0.2, 8.2, -0.2, 8.2), width=270)
lines(f, 8, role="given")
ctr = lambda r, c: (c + 0.5, 7.5 - r)
for k in range(8):
    a, b = [ctr(*q) for q in R8 if q[0] == k]; f.seg(a, b, "key")
    a, b = [ctr(*q) for q in R8 if q[1] == k]; f.seg(a, b, "key")
for q in R8: f.dot(ctr(*q), 5)
keep(f)

# ---- rv-hmmt19 ----
f = Fig("review-hmmt19", "A square ABCD with center P. P1 is the reflection of P in side BC, and P2 is the reflection of P1 in side AB",
        "The first two steps of one sequence: $P_1$ is the reflection of $P$ in $BC$, which changes only $x$, and $P_2$ is the reflection of $P_1$ in $AB$ (extended), which changes only $y$.",
        (-1.6, 2.7, -1.6, 2.7), width=270)
SQ = {"A": (-1, 1), "B": (1, 1), "C": (1, -1), "D": (-1, -1)}
P0, P1, P2 = (0, 0), (2, 0), (2, 2)
for e in ("AB", "BC", "CD", "DA"): f.seg(SQ[e[0]], SQ[e[1]])
f.seg((1, 1), (2.6, 1), "aux"); f.arrow(P0, P1, "key"); f.arrow(P1, P2, "key")
for k, p in SQ.items(): f.point(p, k, toward=(0, 0), at={"B": 100}.get(k))
f.point(P0, "P", at=180); f.point(P1, "P₁", at=-60); f.point(P2, "P₂", at=60)
keep(f)

# ---- rv-necklace ----
COL = "RGRBRGRG"
assert all(COL[k] != COL[(k + 1) % 8] for k in range(8)) and COL.count("R") == 4
f = Fig("review-necklace", "Eight beads in a ring with the letters R, G, R, B, R, G, R, G in order",
        "A necklace with four red beads ($R$): they take every other place, and the other four are green ($G$) or blue ($B$) freely.",
        (-1.4, 1.4, -1.4, 1.4), width=230)
Q = [deg(90 - 45 * k) for k in range(8)]
for k in range(8): f.seg(Q[k], Q[(k + 1) % 8], "aux")
for k in range(8): f.dot(Q[k], 5 if COL[k] == "R" else 2.6); text_at(f, mul(Q[k], 1.24), COL[k], 15, italic=True)
keep(f)

# ---- rv-aime10 ----
G1 = ["010", "111", "010"]; G2 = ["111", "000", "101"]
LINES = [[(r, c) for c in range(3)] for r in range(3)] + [[(r, c) for r in range(3)] for c in range(3)] + [[(i, i) for i in range(3)], [(i, 2 - i) for i in range(3)]]
flat = lambda G: sum(len({G[r][c] for r, c in L}) == 1 for L in LINES)
assert all("".join(G).count("1") == 5 and flat(G) == 2 for G in (G1, G2))
f = Fig("review-aime10", "Two three by three grids of zeros and ones. Left: the middle row and the middle column are all ones, the other cells zero. Right: the top row is all ones, the middle row all zeros, and the bottom row is 1, 0, 1",
        "Two bad grids, with the equal lines shaded. Left: two lines of ones that meet. Right: a line of ones beside a line of zeros.",
        (-0.2, 7.7, -0.2, 3.2), width=340)
for ox, G in ((0, G1), (4.5, G2)):
    for r in range(3):
        for c in range(3):
            if any((r, c) in L and len({G[a][b] for a, b in L}) == 1 for L in LINES): cell(f, ox + c, 2 - r)
    lines(f, 3, ox)
    for r in range(3):
        for c in range(3): text_at(f, (ox + c + 0.5, 2.5 - r), G[r][c], 16)
keep(f)

js = ("// Generated by tools/curriculum/figures/c3_review.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
