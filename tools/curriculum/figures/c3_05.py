#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.5 (Advanced Recurrences, State Models and Transfer Matrices):
tromino - a tiling of the 2 x 6 rectangle by dominoes and L-trominoes, and the jagged shape g_2;
ring6   - 2016 AIME II 12: the ring of six sections with one coloring in four colors.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.05-figures.js.

usage: python3 tools/curriculum/figures/c3_05.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)

def outline(f, cells, role="key"):
    """Draw the boundary of a union of unit cells (x, y)."""
    S = set(cells)
    for (x, y) in S:
        if (x - 1, y) not in S: f.seg((x, y), (x, y + 1), role)
        if (x + 1, y) not in S: f.seg((x + 1, y), (x + 1, y + 1), role)
        if (x, y - 1) not in S: f.seg((x, y), (x + 1, y), role)
        if (x, y + 1) not in S: f.seg((x, y + 1), (x + 1, y + 1), role)

def adjacent(a, b): return abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1

# ---- tromino ----
tiles = [[(0, 0), (0, 1)], [(1, 0), (1, 1), (2, 0)], [(2, 1), (3, 1), (3, 0)],
         [(4, 0), (5, 0)], [(4, 1), (5, 1)]]
cells = [c for t in tiles for c in t]
assert sorted(cells) == sorted((x, y) for x in range(6) for y in range(2))
for t in tiles:
    assert len(t) in (2, 3)
    if len(t) == 2: assert adjacent(*t)
    else:   # an L: three cells in a 2 x 2 square
        xs, ys = {c[0] for c in t}, {c[1] for c in t}
        assert len(xs) == 2 and len(ys) == 2
jag = [(0, 0), (0, 1), (1, 0), (1, 1), (2, 1)]     # the shape counted by g_2: two full columns and a top cell
OX = 7.5
f = Fig("tromino", "Left: a 2 by 6 rectangle tiled by a vertical domino, two L-shaped trominoes filling the next three columns, and two horizontal dominoes. Right: a 2 by 2 square with one extra cell sticking out to the right in the top row",
        "Left: one tiling of the $2\\times6$ rectangle; the trominoes are shaded. Right: the jagged shape counted by $g_2$, two full columns and one cell sticking out on top.",
        (-0.3, OX + 3.3, -0.4, 2.4), width=420)
for t in tiles:
    if len(t) == 3:
        for (x, y) in t: f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")
for x in range(7): f.seg((x, 0), (x, 2), "aux")
for y in range(3): f.seg((0, y), (6, y), "aux")
for t in tiles: outline(f, t)
for (x, y) in jag:
    f.seg((OX + x, y), (OX + x + 1, y), "aux"); f.seg((OX + x, y + 1), (OX + x + 1, y + 1), "aux")
    f.seg((OX + x, y), (OX + x, y + 1), "aux"); f.seg((OX + x + 1, y), (OX + x + 1, y + 1), "aux")
f.poly([(OX + 2, 1), (OX + 3, 1), (OX + 3, 2), (OX + 2, 2)], "ff2")
outline(f, [(OX + x, y) for x, y in jag])
keep(f)

# ---- ring6 ----
col = [1, 2, 1, 3, 4, 2]
assert all(col[i] != col[(i + 1) % 6] for i in range(6)) and set(col) <= {1, 2, 3, 4}
f = Fig("ring6", "A ring divided into six sections by six radial segments. The sections, going around, are labeled with the colors 1, 2, 1, 3, 4, 2",
        "The six sections form a cycle. This coloring uses colors $1,2,1,3,4,2$ in order; neighbors, including the last and the first, differ.",
        (-2.3, 2.3, -2.3, 2.3), width=220)
f.circle((0, 0), 1.0); f.circle((0, 0), 2.0)
for k in range(6):
    u = deg(90 - 60 * k)
    f.seg(mul(u, 1.0), mul(u, 2.0))
for k in range(6):
    text_at(f, mul(deg(60 - 60 * k), 1.5), str(col[k]), 17, italic=True)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- pumac23 (p-pumac23) ----
def cellbox(f, x, y, fill="ff"): f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], fill)
def gridlines(f, w, h, role="given"):
    for x in range(w + 1): f.seg((x, 0), (x, h), role)
    for y in range(h + 1): f.seg((0, y), (w, y), role)
SH = [(0, 1), (1, 0), (3, 1)]
assert not any(adjacent(a, b) for a in SH for b in SH if a != b)
f = Fig("pumac23", "A grid with two rows and four columns; the top square of column 1, the bottom square of column 2 and the top square of column 4 are shaded",
        "One allowed shading. Its columns are in the states top, bottom, empty, top.", (-0.2, 4.2, -0.2, 2.2), width=240)
for x, y in SH: cellbox(f, x, y)
gridlines(f, 4, 2); keep(f)

# ---- aime05 (p-aime05) ----
MV = "EEDNDDN"; STEP = {"E": (1, 0), "N": (0, 1), "D": (1, 1)}
pts = [(0, 0)]
for m in MV: pts.append(add(pts[-1], STEP[m]))
assert pts[-1] == (5, 5) and not any(MV[i:i + 2] in ("EN", "NE") for i in range(len(MV)))
f = Fig("aime05", "A five by five grid and a path from (0,0) to (5,5): two steps east, one diagonal, one north, two diagonal, one north",
        "One path with $d=3$ diagonal moves: they leave four gaps, holding two east moves, one north move, nothing, and one north move.",
        (-0.5, 5.5, -0.5, 5.5), width=250)
gridlines(f, 5, 5, "aux")
for a, b in zip(pts, pts[1:]): f.seg(a, b, "key")
for p in pts: f.dot(p, 3)
keep(f)

# ---- ring7 (p-ring) ----
col7 = [1, 2, 1, 3, 1, 2, 3]
assert all(col7[i] != col7[(i + 1) % 7] for i in range(7))
f = Fig("ring7", "Seven beads in a ring with the colors 1, 2, 1, 3, 1, 2, 3 in order",
        "One coloring, starting from the top bead. The beads $S$ of the first color are at positions $1,3,5$; the last bead must not be one.",
        (-1.5, 1.5, -1.45, 1.5), width=220)
R7 = [deg(90 - 360 * k / 7) for k in range(7)]
for k in range(7): f.seg(R7[k], R7[(k + 1) % 7], "given")
for k in range(7): f.dot(R7[k], 4); text_at(f, mul(R7[k], 1.28), str(col7[k]), 16)
keep(f)

# ---- stress (e-stress) ----
f = Fig("stress", "Two vertices. Each has two loops of different sizes on its outer side, and one arrow goes from each vertex to the other",
        "The graph: two loops at each vertex and one arrow each way, so three ways to leave either vertex.",
        (-1.9, 4.4, -1.1, 1.1), width=320)
A2, B2 = (0, 0), (2.5, 0)
for s, v in ((-1, A2), (1, B2)):
    for r in (0.45, 0.8): f.circle(add(v, (s * r, 0)), r, "given")
for sg, (a, b) in ((1, (A2, B2)), (-1, (B2, A2))):
    pts = [(2.5 * t, sg * 1.4 * t * (1 - t)) for t in [i / 40 for i in range(41)]]
    if sg < 0: pts = pts[::-1]
    f.curve(pts, "key"); f.arrow(pts[20], pts[22], "key")
f.dot(A2, 4.5); f.dot(B2, 4.5); keep(f)

# ---- tetra (e-aime85) ----
TT = {"A": (0, 2.2), "B": (-1.5, 0), "C": (0.45, -0.75), "D": (1.6, 0.25)}
f = Fig("tetra", "A regular tetrahedron with vertices A, B, C, D; the back edge BD is dashed",
        "Every two vertices are joined by an edge, so from each vertex the bug has $3$ choices, and $B$, $C$, $D$ play the same part.",
        (-2.1, 2.2, -1.3, 2.8), width=240)
for e in ("AB", "AC", "AD", "BC", "CD"): f.seg(TT[e[0]], TT[e[1]], "given")
f.seg(TT["B"], TT["D"], "aux")
for k, p in TT.items(): f.point(p, k, toward=(0.1, 0.4))
keep(f)

# ---- tile8 (r-tile) ----
tiles8 = [[(0, 0), (1, 0), (0, 1)], [(1, 1), (2, 1)], [(2, 0), (3, 0), (3, 1)], [(4, 0), (4, 1)], [(5, 0), (6, 0)], [(5, 1), (6, 1)], [(7, 0), (7, 1)]]
assert sorted(c for t in tiles8 for c in t) == sorted((x, y) for x in range(8) for y in range(2))
assert all(len(t) == 3 and len({c[0] for c in t}) == len({c[1] for c in t}) == 2 or len(t) == 2 and adjacent(*t) for t in tiles8)
f = Fig("tile8", "A 2 by 8 rectangle tiled by an L-tromino, a horizontal domino, another L-tromino, a vertical domino, two horizontal dominoes one above the other, and a vertical domino",
        "One tiling of the $2\\times8$ rectangle; the trominoes are shaded.", (-0.2, 8.2, -0.2, 2.2), width=360)
for t in tiles8:
    if len(t) == 3:
        for x, y in t: cellbox(f, x, y)
gridlines(f, 8, 2, "aux")
for t in tiles8: outline(f, t)
keep(f)

# ---- hmmt12 (h-hmmt12) ----
RED = ["RR....", "R.R...", "..RR..", ".R..R.", "....RR", "...R.R"]     # rows from the top
assert all(r.count("R") == 2 for r in RED) and all(sum(r[c] == "R" for r in RED) == 2 for c in range(6))
seen = [sum(r[c] == "R" for r in RED[:3]) for c in range(6)]
assert seen == [2, 1, 2, 1, 0, 0]
f = Fig("hmmt12", "A six by six grid with two shaded squares in each row and each column. A heavy line runs under the third row, and below the grid are the numbers 2, 1, 2, 1, 0, 0",
        "One coloring, red shaded. After the first three rows (above the heavy line) the columns hold $2,1,2,1,0,0$ reds, as written below, so the state is $(n_0,n_1)=(2,2)$.",
        (-0.3, 6.3, -0.9, 6.3), width=260)
for r in range(6):
    for c in range(6):
        if RED[r][c] == "R": cellbox(f, c, 5 - r)
gridlines(f, 6, 6); f.seg((0, 3), (6, 3), "key")
for c in range(6): text_at(f, (c + 0.5, -0.5), str(seen[c]), 15)
keep(f)

# ---- duke18 (h-duke18) ----
f = Fig("duke18", "A large square array. A band along the top and a band down the left side are shaded. A tall thin rectangle has its bottom right cell filled in",
        "Not to scale. Fill the shaded cells (the first $10$ rows and first $2$ columns) freely. Every other cell is the bottom right corner of one $11\\times3$ rectangle, and that rectangle's condition decides it.",
        (-0.2, 10.2, -0.2, 10.2), width=260)
f.poly([(0, 7), (10, 7), (10, 10), (0, 10)], "ff"); f.poly([(0, 0), (1.2, 0), (1.2, 7), (0, 7)], "ff")
for a, b in (((0, 0), (10, 0)), ((10, 0), (10, 10)), ((10, 10), (0, 10)), ((0, 10), (0, 0))): f.seg(a, b)
f.seg((0, 7), (10, 7), "aux"); f.seg((1.2, 0), (1.2, 10), "aux")
for a, b in (((5, 2.4), (6.8, 2.4)), ((6.8, 2.4), (6.8, 5.7)), ((6.8, 5.7), (5, 5.7)), ((5, 5.7), (5, 2.4))): f.seg(a, b, "key")
f.poly([(6.2, 2.4), (6.8, 2.4), (6.8, 2.7), (6.2, 2.7)], "ff2")
f.seg((6.2, 2.4), (6.2, 2.7)); f.seg((6.2, 2.7), (6.8, 2.7))
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
def tilings(w, h, tiles):
    out = []
    def go(done, used):
        fr = [(x, y) for x in range(w) for y in range(h) if (x, y) not in used]
        if not fr: out.append(tuple(done)); return
        x, y = fr[0]
        for a, b in tiles:
            c = {(x + i, y + j) for i in range(a) for j in range(b)}
            if x + a <= w and y + b <= h and not c & used: go(done + [(x, y, a, b)], used | c)
    go([], set()); return out
def cell(i): a = lambda t: deg(90 - 36 * (i + t)); return [mul(a(0), 1), mul(a(.5), 1), mul(a(1), 1), mul(a(1), 1.5), mul(a(.5), 1.5), mul(a(0), 1.5)]
arcs = [(arcp(O, 1, 0, 360), g), (arcp(O, 1.5, 0, 360), g)] + [([mul(deg(90 - 36 * i), 1), mul(deg(90 - 36 * i), 1.5)], g) for i in range(10) if i != 0]
keep(draw("p-lucas", "A ring of ten cells; one domino covers cells 10 and 1, others cover cells 3 and 4, and 7 and 8; the other cells are single squares", "A tiling in which a domino covers the cells $10$ and $1$.", {}, curves=arcs + [([mul(deg(90 - 36 * t), 1.08) for t in [a + .08 + k * 1.84 / 20 for k in range(21)]] + [mul(deg(90 - 36 * t), 1.42) for t in [a + 1.92 - k * 1.84 / 20 for k in range(21)]] + [mul(deg(90 - 36 * (a + .08)), 1.08)], "key") for a in (-1, 2, 6)] + [([mul(deg(90), 1), mul(deg(90), 1.5)], g)], text=[(mul(deg(90 - 36 * (i - .5)), 1.25), str(i)) for i in range(1, 11)]))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c3_05.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
