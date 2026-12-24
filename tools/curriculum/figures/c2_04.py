#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.4 (Pigeonhole, Extremal Reasoning and Constructive Proof).
- square5: the unit square cut into four quarter squares (the boxes), with the five points of the extreme
  configuration, the four corners and the center; the script asserts every distance is at least sqrt2/2.
- board: an 8 x 8 board with two opposite corners removed; the script asserts 32 squares of one color and 30 of
  the other remain.
- kings: an 8 x 8 board with nine kings whose 3 x 3 neighborhoods cover it, and nine marked squares no two of
  which one king can reach; the script asserts both facts.
Output: js/data/curriculum/combinatorics-2/c2.04-figures.js.

usage: python3 tools/curriculum/figures/c2_04.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.4"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.04-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# --- square5 -----------------------------------------------------------------------------------------------
f = Fig("square5", "A unit square divided by its two midlines into four quarter squares. Five dots: the four corners of the square and its center. The center is the common corner of the four quarter squares, and its distance to each corner, half the diagonal, is drawn",
        "Four boxes for five points. Any five points of the square put two in one quarter square, at most $\\frac{\\sqrt2}2$ apart. The corners and the center show that $\\frac{\\sqrt2}2$ cannot be lowered.",
        (-0.12, 1.12, -0.12, 1.12), width=230)
sq = [(0, 0), (1, 0), (1, 1), (0, 1)]
for a, b in zip(sq, sq[1:] + sq[:1]): f.seg(a, b)
f.seg((0.5, 0), (0.5, 1), "aux"); f.seg((0, 0.5), (1, 0.5), "aux")
f.poly([(0, 0), (0.5, 0), (0.5, 0.5), (0, 0.5)])
f.seg((0, 0), (0.5, 0.5), "key")
pts = sq + [(0.5, 0.5)]
assert min(dist(p, q) for p, q in itertools.combinations(pts, 2)) >= math.sqrt(2) / 2 - 1e-12
for p in pts: f.dot(p)
keep(f)

# --- board -------------------------------------------------------------------------------------------------
f = Fig("board", "An 8 by 8 chessboard colored in the usual way, with the bottom-left and top-right corner squares removed. Both removed squares have the same color, so 30 squares of that color and 32 of the other remain",
        "Two opposite corners removed. Both are the same color, so $30$ squares of that color remain and $32$ of the other; a domino always covers one of each.",
        (-0.3, 8.3, -0.3, 8.3), width=260)
gone = {(0, 0), (7, 7)}
count = [0, 0]
for i in range(8):
    for j in range(8):
        if (i, j) in gone: continue
        count[(i + j) % 2] += 1
        if (i + j) % 2 == 0: f.poly([(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)])
assert sorted(count) == [30, 32]
edges = set()
for i in range(8):
    for j in range(8):
        if (i, j) in gone: continue
        for e in (((i, j), (i + 1, j)), ((i + 1, j), (i + 1, j + 1)), ((i, j + 1), (i + 1, j + 1)), ((i, j), (i, j + 1))): edges.add(e)
for a, b in sorted(edges): f.seg(a, b)
keep(f)

# --- kings -------------------------------------------------------------------------------------------------
f = Fig("kings", "An 8 by 8 board. Nine kings, drawn as filled dots, stand in rows 2, 5 and 8 and columns 2, 5 and 8; the blocks they guard are outlined and divide the board without overlapping. Nine other squares, in rows and columns 1, 4 and 7, are marked with rings; any two rings are at least three squares apart, so no king guards two of them",
        "Nine kings guard every square (outlined blocks). The nine ringed squares are pairwise at least three apart, so no king guards two of them: eight kings are never enough.",
        (-0.3, 8.3, -0.3, 8.3), width=260)
for k in range(9):
    f.seg((k, 0), (k, 8), "given"); f.seg((0, k), (8, k), "given")
kings = [(i, j) for i in (1, 4, 7) for j in (1, 4, 7)]
far = [(i, j) for i in (0, 3, 6) for j in (0, 3, 6)]
cells = [(i, j) for i in range(8) for j in range(8)]
assert all(any(max(abs(c[0] - k[0]), abs(c[1] - k[1])) <= 1 for k in kings) for c in cells)
assert all(max(abs(a[0] - b[0]), abs(a[1] - b[1])) >= 3 for a, b in itertools.combinations(far, 2))
for (i, j) in kings:
    x0, x1, y0, y1 = max(i - 1, 0), min(i + 2, 8), max(j - 1, 0), min(j + 2, 8)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, "key")
    f.dot((i + 0.5, j + 0.5), r=5)
assert not set(far) & set(kings)
for (i, j) in far:
    f.circle((i + 0.5, j + 0.5), 0.22, "key2")
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems ----
def sq(f, x, y, fill="ff"): f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], fill)
def grid(f, ox, oy, n, m=None, role="given"):
    m = m or n
    for k in range(n + 1): f.seg((ox + k, oy), (ox + k, oy + m), role)
    for k in range(m + 1): f.seg((ox, oy + k), (ox + n, oy + k), role)
def cell(n, i, j):
    """Lower left corner of the square in row i (from the top) and column j (from the left), 1-based."""
    return (j - 1, n - i)
def ctr(n, i, j): x, y = cell(n, i, j); return (x + 0.5, y + 0.5)
def num(f, p, text, dx=0, dy=6, size=17):
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size)
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)

# hidden-rect (2023 AMC 10B 10): four rectangles with no common square; the four light squares as guesses.
dominoes = [((1, 1), (1, 2)), ((1, 3), (2, 3)), ((3, 3), (3, 2)), ((3, 1), (2, 1))]
assert len({c for d in dominoes for c in d}) == 8
light = [(1, 2), (2, 1), (2, 3), (3, 2)]
allrects = [((i, j), (i, j + 1)) for i in range(1, 4) for j in range(1, 3)] + [((i, j), (i + 1, j)) for i in range(1, 3) for j in range(1, 4)]
assert len(allrects) == 12 and all(sum(c in light for c in r_) == 1 for r_ in allrects)
f = Fig("hidden-rect", "Two 3 by 3 grids. In the first, four 2 by 1 rectangles are outlined around the border, no two sharing a square: top left pair, right top pair, bottom right pair, left bottom pair. In the second, the grid is colored like a chessboard with dark corners and center, and the four light squares, the middles of the sides, are marked with dots as the guesses",
        "Left: four hidden rectangles with no square in common, so three guesses can miss. Right: every $2\\times1$ rectangle covers one light square, so guessing the four light squares always finds it.",
        (-0.3, 7.8, -0.3, 3.3), width=400)
for d in dominoes:
    xs = [cell(3, *c)[0] for c in d]; ys = [cell(3, *c)[1] for c in d]
    rect(f, min(xs) + 0.12, min(ys) + 0.12, max(xs) + 0.88, max(ys) + 0.88, "key2", "ff2")
grid(f, 0, 0, 3)
for i in range(1, 4):
    for j in range(1, 4):
        if (i + j) % 2 == 0: x, y = cell(3, i, j); sq(f, 4.5 + x, y)
grid(f, 4.5, 0, 3)
for c in light: f.dot(add(ctr(3, *c), (4.5, 0)), r=7)
keep(f)

# no-rect (2015 HMMT November Theme 5): twelve red squares and no rectangle.
rows = [{1, 2, 3}, {1, 4, 5}, {2, 4}, {3, 5}, {2, 5}]
assert sum(map(len, rows)) == 12 and all(len(a & b) <= 1 for a, b in itertools.combinations(rows, 2))
assert sum(math.comb(k, 2) for k in (3, 3, 3, 2, 2)) == 11 > math.comb(5, 2)
f = Fig("no-rect", "A 5 by 5 grid with twelve squares shaded: columns 1, 2, 3 of the first row; 1, 4, 5 of the second; 2, 4 of the third; 3, 5 of the fourth; 2, 5 of the fifth. No two rows share shaded squares in two columns",
        "Twelve red squares with no rectangle: no two rows have red squares in the same two columns.",
        (-0.3, 5.3, -0.3, 5.3), width=220)
for i, r_ in enumerate(rows, 1):
    for j in r_: sq(f, *cell(5, i, j), "ff2")
grid(f, 0, 0, 5)
keep(f)

# bishops38 (2005 HMMT February Combinatorics 7): 28 on the border, 10 inside, at most 3 on a diagonal.
border = [(i, j) for i in range(1, 9) for j in range(1, 9) if i in (1, 8) or j in (1, 8)]
inner = [(2, j) for j in range(2, 8)] + [(7, j) for j in range(3, 7)]
B = border + inner
assert len(border) == 28 and len(inner) == 10 and len(set(B)) == 38
for k in range(-7, 8): assert sum(i - j == k for i, j in B) <= 3
for k in range(2, 17): assert sum(i + j == k for i, j in B) <= 3
assert all(sum(i - j == a[0] - a[1] for i, j in inner) == 1 and sum(i + j == sum(a) for i, j in inner) == 1 for a in inner)
f = Fig("bishops38", "An 8 by 8 board with 38 bishops shown as dots: one on every one of the 28 border squares, six more on row 2 in columns 2 to 7, and four more on row 7 in columns 3 to 6, the inner ones drawn as rings",
        "Thirty-eight bishops: the $28$ border squares (dots) and $10$ inner squares (rings), no two inner ones on a diagonal. No diagonal holds more than $3$.",
        (-0.3, 8.3, -0.3, 8.3), width=260)
grid(f, 0, 0, 8)
for c in border: f.dot(ctr(8, *c), r=7)
for c in inner: f.circle(ctr(8, *c), 0.25, "key")
keep(f)

# duke-pairs (2017 Duke Math Meet Individual 5): eight squares in four joined pairs.
col = [(1, 1), (2, 1), (3, 2), (4, 2), (5, 3), (5, 4), (6, 5), (6, 6)]
assert {i for i, j in col} == set(range(1, 7)) == {j for i, j in col}
assert all(any(c != d and (c[0] == d[0] or c[1] == d[1]) for d in col) for c in col)
f = Fig("duke-pairs", "A 6 by 6 grid with eight squares shaded in four pairs, each pair joined by a segment: rows 1 and 2 of column 1; rows 3 and 4 of column 2; columns 3 and 4 of row 5; columns 5 and 6 of row 6. Every row and every column contains a shaded square",
        "Eight squares in four pairs, each pair in one row or one column, meeting all $12$ rows and columns.",
        (-0.3, 6.3, -0.3, 6.3), width=240)
for c in col: sq(f, *cell(6, *c))
grid(f, 0, 0, 6)
for k in range(0, 8, 2): f.seg(ctr(6, *col[k]), ctr(6, *col[k + 1]), "key")
for c in col: f.dot(ctr(6, *c), r=5)
keep(f)

# array-colors (2016 AMC 10B 15): the two colors of the 3 x 3 array and one arrangement.
sols = []
for p_ in itertools.permutations(range(1, 10)):
    g = {(k // 3, k % 3): p_[k] for k in range(9)}
    pos_ = {v: c for c, v in g.items()}
    if all(abs(pos_[v][0] - pos_[v + 1][0]) + abs(pos_[v][1] - pos_[v + 1][1]) == 1 for v in range(1, 9)) and g[0, 0] + g[0, 2] + g[2, 0] + g[2, 2] == 18:
        sols.append(g)
assert sols and all(g[1, 1] == 7 for g in sols)
g = sols[0]
assert all((g[c] % 2 == 1) == ((c[0] + c[1]) % 2 == 0) for c in g)
f = Fig("array-colors", "A 3 by 3 array colored like a chessboard, the four corners and the center shaded. The numbers 1 to 9 fill it so that consecutive numbers share an edge; the odd numbers stand on the shaded squares",
        "Consecutive numbers stand on squares of different colors, so the odd numbers fill the five shaded squares. One such arrangement.",
        (-0.3, 3.3, -0.3, 3.3), width=200)
for c, v in g.items():
    x, y = c[1], 2 - c[0]
    if (c[0] + c[1]) % 2 == 0: sq(f, x, y)
    num(f, (x + 0.5, y + 0.5), str(v), size=22, dy=8)
grid(f, 0, 0, 3)
keep(f)

# diamond (2006 AMC 12B 18): the 121 endpoints of a ten-step walk.
P_ = [(x, y) for x in range(-10, 11) for y in range(-10, 11) if abs(x) + abs(y) <= 10 and (x + y) % 2 == 0]
assert len(P_) == 121
f = Fig("diamond", "Lattice points inside the square with corners (10, 0), (0, 10), (minus 10, 0) and (0, minus 10), drawn dashed. The points whose coordinates have an even sum are marked with dots, 121 of them; the origin is marked larger",
        "The possible endpoints: the lattice points with $|x|+|y|\\le10$ and $x+y$ even.",
        (-11, 11, -11, 11), width=300)
f.curve([(10, 0), (0, 10), (-10, 0), (0, -10), (10, 0)], "aux")
for q in P_: f.dot(q, r=4.2 if q == (0, 0) else 2.4)
keep(f)

# circle-blocks (r-circle): the placement 10,1,4,9,5,3,7,8,2,6; after the 1, three blocks of sum 18.
plc = [10, 1, 4, 9, 5, 3, 7, 8, 2, 6]
assert max(plc[i] + plc[(i + 1) % 10] + plc[(i + 2) % 10] for i in range(10)) == 18
blocks = [plc[2:5], plc[5:8], plc[8:] + plc[:1]]
assert [sum(b) for b in blocks] == [18, 18, 18]
ang = [90 - 36 * i for i in range(10)]
f = Fig("circle-blocks", "Ten numbers around a circle, clockwise from the top: 10, 1, 4, 9, 5, 3, 7, 8, 2, 6. Outside the circle three heavy arcs group the nine numbers after the 1 into blocks of three neighbors: 4, 9, 5; then 3, 7, 8; then 2, 6, 10. Each block sums to 18",
        "With the $1$ removed, the other nine places split into three blocks of neighbors. In this placement each block sums to exactly $18$, and no three neighbors sum to more.",
        (-1.75, 1.75, -1.75, 1.75), width=280)
f.circle((0, 0), 1)
for i, v in enumerate(plc):
    f.dot(deg(ang[i]), r=3.5); num(f, mul(deg(ang[i]), 0.74), str(v), size=18)
for k, (s, e) in enumerate(((2, 4), (5, 7), (8, 10))):
    a0, a1 = 90 - 36 * s + 14, 90 - 36 * e - 14
    f.curve([mul(deg(a0 + (a1 - a0) * t / 40), 1.28) for t in range(41)], "key" if k != 1 else "key2")
keep(f)

# chairs60 (1991 AHSME 15): twenty people in every third chair.
occ = set(range(2, 61, 3))
assert len(occ) == 20 and all(any((c + d - 1) % 60 + 1 in occ for d in (-1, 0, 1)) for c in range(1, 61))
f = Fig("chairs60", "Sixty chairs around a circle, drawn as small dots, with every third chair holding a person, drawn as a large dot: twenty people. Every empty chair is next to an occupied one",
        "Twenty people in every third chair: each person and the two chairs beside them cover the table.",
        (-1.2, 1.2, -1.2, 1.2), width=260)
for c in range(1, 61):
    q = deg(90 - 6 * (c - 1))
    f.dot(q, r=5 if c in occ else 1.8)
keep(f)

# block-5x6 (2024 AMC 8 16): the 27 multiples of 3 inside 5 rows and 6 columns.
assert 5 * 6 >= 27 and all(r * c < 27 for r in range(1, 10) for c in range(1, 10) if r + c <= 10)
f = Fig("block-5x6", "A 9 by 9 grid with a block of 5 rows and 6 columns shaded in the top left corner, the 30 cells that hold the 27 multiples of 3. The 5 rows and 6 columns that meet the block are marked by heavy brackets at the edge of the grid",
        "The multiples of $3$ fit in a block of $5$ rows and $6$ columns, so only those $11$ lines have a product divisible by $3$.",
        (-1.0, 9.3, -0.3, 10.0), width=270)
rect(f, 0, 4, 6, 9, "key", "ff")
grid(f, 0, 0, 9)
f.seg((-0.35, 4.05), (-0.35, 8.95), "key2"); f.seg((0.05, 9.35), (5.95, 9.35), "key2")
keep(f)

# frog-jumps5 (2011 AMC 12B 11): three jumps of length 5 from (0, 0) to (1, 0).
J = [(0, 0), (3, 4), (6, 0), (1, 0)]
assert all(abs(dist(J[k], J[k + 1]) - 5) < 1e-9 for k in range(3))
f = Fig("frog-jumps5", "Lattice points from (0, minus 1) to (7, 5). Three arrows, each of length 5: from (0, 0) to (3, 4), from (3, 4) to (6, 0), and from (6, 0) back to (1, 0)",
        "Three jumps of length $5$: $(3,4)$, $(3,-4)$ and $(-5,0)$, from $(0,0)$ to $(1,0)$.",
        (-0.9, 7.6, -1.6, 5.4), width=330)
for x in range(8): f.seg((x, -1), (x, 5), "aux")
for y in range(-1, 6): f.seg((0, y), (7, y), "aux")
f.arrow((0.06, 0.08), (2.94, 3.92), "key"); f.arrow((3.06, 3.92), (5.94, 0.08), "key"); f.arrow((5.85, -0.0), (1.15, 0.0), "key2")
for q in J: f.dot(q, r=4.5)
x_, y_ = f.X((0, 0)); f.free(x_ - 6, y_ + 22, "(0, 0)", size=15)
x_, y_ = f.X((1, 0)); f.free(x_ + 8, y_ + 22, "(1, 0)", size=15)
keep(f)

# --- marks, snake (Section C2.4.7, games) ----------------------------------------------------------------------
lose = []
for n in range(15):
    if all(n - m not in lose for m in (1, 3, 4) if m <= n): lose.append(n)
assert lose == [0, 2, 7, 9, 14]
f = Fig("marks", "The pile sizes from 0 to 14 in a row of boxes. The boxes 0, 2, 7, 9 and 14 are shaded and marked L, all others are marked W. Two brackets show that the boxes 0 to 6 and 7 to 13 carry the same marks",
        "Losing (L, shaded) and winning (W) sizes for the moves $1$, $3$, $4$. The marks repeat after $7$ sizes.",
        (-0.3, 15.3, -1.6, 2.1), width=480)
for n in range(15):
    if n in lose: f.poly([(n, 0), (n + 1, 0), (n + 1, 1), (n, 1)])
    x, y = f.X((n + .5, .5)); f.free(x, y + 5, "L" if n in lose else "W", size=14)
    x, y = f.X((n + .5, 1.5)); f.free(x, y + 5, str(n), size=13)
for y in (0, 1): f.seg((0, y), (15, y))
for n in range(16): f.seg((n, 0), (n, 1))
for a in (0, 7):
    f.seg((a + .15, -.5), (a + 6.85, -.5), "key"); f.seg((a + .15, -.5), (a + .15, -.2), "key"); f.seg((a + 6.85, -.5), (a + 6.85, -.2), "key")
    x, y = f.X((a + 3.5, -1.15)); f.free(x, y + 5, "7 sizes", size=13)
keep(f)

walk = [(i if j % 2 == 0 else 4 - i, j) for j in range(5) for i in range(5)]
assert len(set(walk)) == 25 and all(abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1 for a, b in zip(walk, walk[1:]))
assert all((p[0] + p[1]) % 2 == k % 2 for k, p in enumerate(walk))
f = Fig("snake", "A 5 by 5 board colored like a chessboard with shaded corners. A path starts in the bottom-left corner, goes to the right through the first row, back through the second, and so on, and ends in the top-right corner. It visits every square once",
        "A path through all $25$ squares. It begins and ends on a dark square and changes color with every step.",
        (-0.3, 5.3, -0.3, 5.3), width=240)
for (i, j) in walk:
    if (i + j) % 2 == 0: f.poly([(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)])
for k in range(6): f.seg((k, 0), (k, 5)); f.seg((0, k), (5, k))
c = [(i + .5, j + .5) for i, j in walk]
for a, b in zip(c[:-2], c[1:-1]): f.seg(a, b, "key")
f.arrow(c[-2], c[-1], "key"); f.dot(c[0])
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
keep(board("ex-chomp", "A chocolate bar with four rows and six columns. Choosing one square eats it and all squares above it and to the right of it; the lower left square is poisoned", "Choosing the square marked $\\times$ eats the shaded squares. The poisoned square is marked P.", dict(w=6, h=4, fill=[(x, y) for x in range(3, 6) for y in range(2, 4)], text={(3, 2): "×", (0, 0): "P"}), k=40))
chk = lambda w, h, out=(): [(x, y) for x in range(w) for y in range(h) if (x + y) % 2 == 0 and (x, y) not in out]
keep(board("c-board", "An 8 by 8 chessboard without its lower left and upper right corner squares, which are crossed out and have the same color", "The two removed corners have the same color.", dict(w=8, h=8, fill=chk(8, 8, ((0, 0), (7, 7))), text={(0, 0): "×", (7, 7): "×"}), k=32))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_04.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
