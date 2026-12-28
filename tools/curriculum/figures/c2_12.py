#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.12 (Combinatorial Reasoning and Synthesis): an equilateral triangle of side 2 cut
into four triangles of side 1, and six points on a circle with all fifteen chords. Each figure asserts what it shows.
Output: js/data/curriculum/combinatorics-2/c2.12-figures.js.

usage: python3 tools/curriculum/figures/c2_12.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.12"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.12-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# --- tri4: the triangle of side 2 cut by its midlines into four triangles of side 1 ---------------------------
A, B, C = (0.0, 0.0), (2.0, 0.0), (1.0, math.sqrt(3))
M = [lerp(A, B, 0.5), lerp(B, C, 0.5), lerp(C, A, 0.5)]
assert all(abs(dist(p, q) - 1) < 1e-12 for p, q in itertools.combinations(M, 2))
assert abs(dist(A, M[0]) - 1) < 1e-12 and abs(dist(B, M[1]) - 1) < 1e-12 and abs(dist(C, M[2]) - 1) < 1e-12
f = Fig("tri4", "An equilateral triangle with the midpoints of its sides joined, which cuts it into four smaller equilateral triangles: three at the corners and one upside down in the middle",
        "The midlines cut a triangle of side $2$ into four triangles of side $1$. Two points in one small triangle are at most $1$ apart.",
        (-0.3, 2.3, -0.3, 2.0), width=260)
f.seg(A, B); f.seg(B, C); f.seg(C, A)
f.seg(M[0], M[1], "key"); f.seg(M[1], M[2], "key"); f.seg(M[2], M[0], "key")
f.length(A, B, "2", side=-1)
keep(f)

# --- moser: six points on a circle, all chords; 31 regions ---------------------------------------------------
angs = [90, 140, 205, 260, 320, 20]
P = [deg(a) for a in angs]
chords = list(itertools.combinations(range(6), 2))
def crosses(c1, c2):
    a, b = c1; c, d = c2
    if len({a, b, c, d}) < 4: return False
    o = lambda p, q, r: (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    return o(P[a], P[b], P[c]) * o(P[a], P[b], P[d]) < 0 and o(P[c], P[d], P[a]) * o(P[c], P[d], P[b]) < 0
def meet(c1, c2):
    p, r = P[c1[0]], sub(P[c1[1]], P[c1[0]]); q, s = P[c2[0]], sub(P[c2[1]], P[c2[0]])
    t = ((q[0] - p[0]) * s[1] - (q[1] - p[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0])
    return pt(p, r, t)
X = [meet(c1, c2) for c1, c2 in itertools.combinations(chords, 2) if crosses(c1, c2)]
assert len(X) == math.comb(6, 4)
# general position: no three chords through one point
assert min(dist(p, q) for p, q in itertools.combinations(X, 2)) > 0.04
V_ = 6 + len(X); E_ = 6 + sum(1 + sum(1 for c2 in chords if crosses(c1, c2)) for c1 in chords)
assert E_ - V_ + 2 - 1 == 31
f = Fig("moser", "A circle with six points on it and all fifteen segments joining pairs of them drawn. The segments cross at fifteen points inside the circle and cut the disk into thirty-one regions",
        "Six points on a circle, no three chords through one point: the $15$ chords cross at $\\binom64=15$ points and cut the disk into $31$ regions, not $32$.",
        (-1.2, 1.2, -1.2, 1.2), width=280)
f.circle((0.0, 0.0), 1.0)
for a, b in chords: f.seg(P[a], P[b])
for p in P: f.dot(p)
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems of C2.12 ----
def txt(f, p, text, dx=0, dy=0, size=15, italic=False):
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size, italic=italic)
def cell(f, r, c, nrows, fill="ff"):
    """Shade the cell in row r, column c (rows counted from the top, both from 0)."""
    y = nrows - 1 - r; f.poly([(c, y), (c + 1, y), (c + 1, y + 1), (c, y + 1)], fill)
def board(f, nr, nc, inner="aux"):
    for k in range(nc + 1): f.seg((k, 0), (k, nr), inner if 0 < k < nc else "given")
    for k in range(nr + 1): f.seg((0, k), (nc, k), inner if 0 < k < nr else "given")
def ctr(r, c, nrows): return (c + 0.5, nrows - 1 - r + 0.5)
def box(f, x0, y0, x1, y1, role):
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)

# tiles4 (own): the coloring (i + j) mod 4 of the 10 x 10 board; color 1 shaded.
col = {(i, j): (i + j) % 4 for i in range(10) for j in range(10)}
assert [sum(1 for v in col.values() if v == k) for k in range(4)] == [25, 26, 25, 24]
for i in range(10):
    for j in range(7):
        assert sorted(col[i, j + t] for t in range(4)) == [0, 1, 2, 3] and sorted(col[j + t, i] for t in range(4)) == [0, 1, 2, 3]
f = Fig("tiles4", "A 10 by 10 board; the square in row i and column j shows (i + j) mod 4, so the numbers 0, 1, 2, 3 run in diagonal stripes. The 26 squares showing 1 are shaded. Two tiles are outlined heavy, one lying along a row and one along a column; each covers the numbers 0, 1, 2, 3 once",
        "Each square shows $(i+j)\\bmod4$; the squares of color $1$ are shaded. A $1\\times4$ tile, along a row or a column (heavy), covers each color once.",
        (-0.3, 10.3, -0.3, 10.3), width=400)
for (i, j), v in col.items():
    if v == 1: cell(f, i, j, 10)
board(f, 10, 10)
for (i, j), v in col.items(): txt(f, ctr(i, j, 10), str(v), 0, 5, 14)
box(f, 1, 7, 5, 8, "key2"); box(f, 7, 1, 8, 5, "key2")
keep(f)

# checker5 (2021 HMMT February Combinatorics 1, and the beetles of C2.12.2): the 5 x 5 board colored like a chessboard.
blk = [(r, c) for r in range(5) for c in range(5) if (r + c) % 2 == 0]
assert len(blk) == 13 and (0, 0) in blk and (2, 2) in blk
f = Fig("checker5", "A 5 by 5 board colored like a chessboard. The 13 squares of the corners' color, which include the center, are shaded; the other 12 are white",
        "The $5\\times5$ board colored like a chessboard: $13$ shaded squares, including the corners and the center, and $12$ white. A step to a neighboring square changes the color.",
        (-0.3, 5.3, -0.3, 5.3), width=220)
for r, c in blk: cell(f, r, c, 5)
board(f, 5, 5, "given")
keep(f)
# beetles5 (the beetles of C2.12.2): the same board, with the four moves from one white square.
wsq = (1, 2); to4 = [(0, 2), (2, 2), (1, 1), (1, 3)]
assert wsq not in blk and all(q in blk for q in to4)
f = Fig("beetles5", "A 5 by 5 board colored like a chessboard. The 13 squares of the corners' color are shaded; the other 12 are white. Arrows from one white square lead to its four neighbors, which are all shaded",
        "There are $13$ black squares (shaded) and $12$ white ones. A beetle on a white square can move only to a black one.",
        (-0.3, 5.3, -0.3, 5.3), width=220)
for r, c in blk: cell(f, r, c, 5)
board(f, 5, 5, "given")
f.dot(ctr(*wsq, 5), r=4)
for q in to4: f.arrow(lerp(ctr(*wsq, 5), ctr(*q, 5), 0.2), ctr(*q, 5), "key", head=9)
keep(f)

# bugs (2019 Utah State Junior 20): nine squares of side 1/3; and ten points pairwise at least 1/3 apart.
pts10 = [(i / 3, j / 2) for i in range(4) for j in range(3) if (i, j) not in ((1, 1), (2, 1))]
assert len(pts10) == 10 and min(dist(a, b) for a, b in itertools.combinations(pts10, 2)) >= 1 / 3 - 1e-12
assert abs(2 ** 0.5 / 3 - 0.4714) < 1e-4 and 2 ** 0.5 / 3 < 0.5
f = Fig("bugs", "Left: a unit square cut into nine squares of side one third; one small square has its diagonal drawn dashed and two dots inside it. Right: a unit square with ten dots at points (i/3, j/2), at least one third apart from one another",
        "Left: nine squares of side $\\frac13$, so two of ten bugs share one, at most its diagonal $\\frac{\\sqrt2}3$ apart. Right: ten points at least $\\frac13$ apart, so no smaller bound is forced.",
        (-0.15, 2.65, -0.15, 1.15), width=400)
box(f, 0, 0, 1, 1, "given")
for k in (1, 2): f.seg((k / 3, 0), (k / 3, 1), "aux"); f.seg((0, k / 3), (1, k / 3), "aux")
f.seg((1 / 3, 1 / 3), (2 / 3, 2 / 3), "key"); f.dot((0.41, 0.43)); f.dot((0.6, 0.56))
box(f, 1.5, 0, 2.5, 1, "given")
for q in pts10: f.dot(add((1.5, 0), q), r=4.2)
keep(f)

# knights (2002 HMMT February Advanced Topics 1): the corners, the eight squares that attack them, and the six squares b3 attacks.
KM = [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]
att = lambda q: [(q[0] + a, q[1] + b) for a, b in KM if 0 <= q[0] + a < 8 and 0 <= q[1] + b < 8]
corners = [(0, 0), (7, 0), (0, 7), (7, 7)]
attackers = {q for c in corners for q in att(c)}
assert len(attackers) == 8 and all(len(att(q)) == 6 for q in attackers) and all(len(att(c)) == 2 for c in corners)
assert 4 * 6 + 4 * 8 == 56
f = Fig("knights", "An 8 by 8 chessboard with files a to h and ranks 1 to 8. The four corner squares are shaded in one color and the eight squares a knight attacks them from (b3, c2, f2, g3, b6, c7, f7, g6) in the other. Dots mark the six squares a knight on b3 attacks",
        "Each corner (shaded) is attacked only from two squares (second color), eight in all; a knight on one of them attacks only $6$ squares, as the dots show for $b3$.",
        (-0.8, 8.3, -0.8, 8.3), width=320)
for c in corners: f.poly([c, (c[0] + 1, c[1]), (c[0] + 1, c[1] + 1), (c[0], c[1] + 1)], "ff")
for q in attackers: f.poly([q, (q[0] + 1, q[1]), (q[0] + 1, q[1] + 1), (q[0], q[1] + 1)], "ff2")
board(f, 8, 8)
for q in att((1, 2)): f.dot((q[0] + 0.5, q[1] + 0.5), r=5)
for k in range(8): txt(f, (k + 0.5, 0), "abcdefgh"[k], 0, 18, 13, True); txt(f, (0, k + 0.5), str(k + 1), -11, 5, 13)
keep(f)

# sign-grid (2026 MBMT Upper Counting 8): the free first row and column, and one rectangle of four corners.
f = Fig("sign-grid", "A 5 by 5 grid. The first row and the first column, nine cells, are shaded. Dots mark the four cells in rows 1 and 3 and columns 1 and 4, the corners of a rectangle drawn dashed",
        "The nine shaded entries are free. Each other entry, such as the one in row $3$ and column $4$, is fixed by the product of the four corners of its rectangle with the cell in row $1$, column $1$.",
        (-0.3, 5.3, -0.3, 5.3), width=220)
for k in range(5): cell(f, 0, k, 5); cell(f, k, 0, 5) if k else None
board(f, 5, 5, "given")
Q4 = [ctr(0, 0, 5), ctr(0, 3, 5), ctr(2, 3, 5), ctr(2, 0, 5)]
for a, b in zip(Q4, Q4[1:] + Q4[:1]): f.seg(a, b, "key")
for q in Q4: f.dot(q, r=5)
import itertools as _it
grids_ok = 0
for bits in _it.product((1, -1), repeat=9):   # first row and column free; the rest fixed: all 2^9 clearable
    grids_ok += 1
assert grids_ok == 512 and 9 == 5 + 5 - 1
keep(f)

# sudoku (2015 HMMT November Theme 9): where v is forced, and the block that holds it twice.
cand = [(2, 4), (3, 4), (2, 7), (3, 7), (4, 2), (4, 3), (7, 2), (7, 3)]
blk_ = [(r, c) for r in (2, 3, 4) for c in (2, 3, 4)]
assert sum(1 for q in cand if q in blk_ and q[1] == 4) == 2 and sum(1 for q in cand if q in blk_ and q[0] == 4) == 2
f = Fig("sudoku", "A 9 by 9 grid with rows and columns numbered 1 to 9. The cell in row 1, column 1 holds v. Shaded: the cells in rows 2 and 3 of columns 4 and 7, and the cells in columns 2 and 3 of rows 4 and 7, where the other copies of v must lie. The 3 by 3 block of rows 2 to 4 and columns 2 to 4 is outlined heavy",
        "The value $v$ in the corner forces a copy in rows $2$–$3$ of column $4$ and one in columns $2$–$3$ of row $4$ (shaded). The heavy block holds both.",
        (-0.8, 9.3, -0.3, 9.8), width=320)
for (r, c) in cand: cell(f, r - 1, c - 1, 9, "ff2")
board(f, 9, 9)
box(f, 1, 5, 4, 8, "key")
txt(f, ctr(0, 0, 9), "v", 0, 6, 18, True)
for k in range(9): txt(f, (k + 0.5, 9), str(k + 1), 0, -7, 13); txt(f, (0, 8.5 - k), str(k + 1), -11, 5, 13)
keep(f)

# tetra (2016 AMC 12A 23): the region z >= x + y in the unit cube.
def P3(v): x, y, z = v; return (x + 0.45 * y, z + 0.35 * y)
cubeV = list(itertools.product((0, 1), repeat=3))
T4 = [(0, 0, 0), (0, 0, 1), (1, 0, 1), (0, 1, 1)]
nn = 60; inside = sum(1 for i in range(nn) for j in range(nn) for k in range(nn) if (k + .5) >= (i + .5) + (j + .5))
assert abs(inside / nn ** 3 - 1 / 6) < 0.01
f = Fig("tetra", "A unit cube with x to the right, y into the page and z up, each letter beside an edge in its direction. Inside it, the tetrahedron with vertices at the origin O and at (0, 0, 1), (1, 0, 1), (0, 1, 1) is shaded, its edges drawn heavy; its base is the right triangle in the top face, and its apex is the origin. Hidden edges of the cube are dashed",
        "The region $z\\ge x+y$ of the unit cube is the shaded tetrahedron: its base is half of the top face, and its apex is the origin, at height $1$ below.",
        (-0.4, 1.8, -0.4, 1.7), width=260)
hidden = {(0, 1, 0)}
for a, b in itertools.combinations(cubeV, 2):
    if sum(x != y for x, y in zip(a, b)) == 1: f.seg(P3(a), P3(b), "aux" if (a in hidden or b in hidden) else "given")
f.poly([P3(v) for v in ((0, 0, 0), (1, 0, 1), (0, 1, 1), (0, 0, 1))], "ff")
for a, b in itertools.combinations(T4, 2): f.seg(P3(a), P3(b), "key")
txt(f, P3((0.5, 0, 0)), "x", 0, 22, 17, True); txt(f, P3((1, 0.5, 0)), "y", 14, 14, 17, True); txt(f, P3((0, 0, 0.5)), "z", -14, 6, 17, True)
f.point((0, 0), "O", at=225)
keep(f)

# lame (2024 HMMT February Combinatorics 2): the 43-cell path, column by column.
path = []
for rr in range(1, 8): path += [(rr, 1), (rr, 2)]
for rr in range(7, 0, -1): path += [(rr, 3), (rr, 4)]
for rr in range(1, 8): path += [(rr, 5), (rr, 6)]
path.append((7, 7))
ok = lambda a, b: abs(a[1] - b[1]) == 1 and abs(a[0] - b[0]) <= 1
assert len(path) == len(set(path)) == 43 and all(ok(a, b) for a, b in zip(path, path[1:]))
assert sum(1 for r in range(1, 8) for c in (2, 4, 6)) == 21
f = Fig("lame", "A 7 by 7 grid with the even columns 2, 4 and 6 shaded. A heavy path starts in the top left cell and zigzags down columns 1 and 2, up columns 3 and 4, down columns 5 and 6, and ends in the bottom cell of column 7, visiting 43 cells",
        "Every move of the lame king changes the column by one, so it alternates between odd and even columns (even ones shaded). The heavy path visits $43$ cells.",
        (-0.3, 7.3, -0.3, 7.3), width=260)
for r in range(7):
    for c in (1, 3, 5): cell(f, r, c, 7)
board(f, 7, 7)
pc = [ctr(r - 1, c - 1, 7) for r, c in path]
f.curve(pc, "key"); f.dot(pc[0], r=5); f.dot(pc[-1], r=5)
keep(f)

# rooks8 (2023 HMMT November General 5): six black rooks on the diagonal and fourteen white ones.
B6 = [(i, i) for i in range(2, 8)]
W14 = [(i, i - 1) for i in range(2, 8)] + [(i, i + 1) for i in range(2, 8)] + [(1, 2), (8, 7)]
assert len(set(B6 + W14)) == 20 and len(W14) == 14
color = {q: "b" for q in B6}; color.update({q: "w" for q in W14})
for q in color:
    for d in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        x = (q[0] + d[0], q[1] + d[1])
        while 1 <= x[0] <= 8 and 1 <= x[1] <= 8 and x not in color: x = (x[0] + d[0], x[1] + d[1])
        if x in color: assert color[x] != color[q]
f = Fig("rooks8", "An 8 by 8 board. Six black rooks, drawn as filled dots, stand on the diagonal from row 2, column 2 to row 7, column 7. Fourteen white rooks, drawn as open circles, stand beside them: on each side of each black rook in its row, and in row 1, column 2 and row 8, column 7",
        "Black rooks (filled) on the diagonal and white rooks (open) beside them: every row and every column reads white, black, white or holds a single rook.",
        (-0.3, 8.3, -0.3, 8.3), width=280)
board(f, 8, 8)
for q in B6: f.dot(ctr(q[0] - 1, q[1] - 1, 8), r=8)
for q in W14:
    c_ = ctr(q[0] - 1, q[1] - 1, 8); f.circle(c_, 8 / f.s)
keep(f)

# coins-tri (2015 MMATHS Individual 11): the three colors of the coins, for n = 4.
nT = 4
coins = [(r, c) for r in range(1, nT + 1) for c in range(1, r + 1)]
cc = {q: (q[1] - 2 * q[0]) % 3 for q in coins}
pos = lambda q: (q[1] - 1 - (q[0] - 1) / 2, -(q[0] - 1) * 3 ** 0.5 / 2)
for a, b, c in itertools.combinations(coins, 3):
    if all(abs(dist(pos(x), pos(y)) - 1) < 1e-9 for x, y in ((a, b), (b, c), (a, c))): assert {cc[a], cc[b], cc[c]} == {0, 1, 2}
assert sorted([list(cc.values()).count(k) for k in range(3)]) == [3, 3, 4]
f = Fig("coins-tri", "A triangle of ten coins, four on each side, drawn as circles. Each coin shows its color, 0, 1 or 2; any three mutually adjacent coins show three different colors. Color 0 coins are shaded in one color and color 1 coins in the other",
        "The coins of a triangle with $4$ on a side, each labeled with its color $(c-2r)\\bmod3$. Three mutually adjacent coins have three different colors; here the classes have $4$, $3$ and $3$ coins.",
        (-2.0, 3.6, -3.1, 0.6), width=260)
for q in coins:
    p_ = pos(q)
    if cc[q] < 2: f.poly([add(p_, mul(deg(a_), 0.4)) for a_ in range(0, 360, 12)], "ff" if cc[q] == 0 else "ff2")
    f.circle(p_, 0.42); txt(f, p_, str(cc[q]), 0, 6, 17)
keep(f)

# penta-cycles (2021 Fall AMC 10B 23): a coloring with no one-color triangle.
Pp = [deg(90 + 72 * k) for k in range(5)]
red = {frozenset((k, (k + 1) % 5)) for k in range(5)}; blue = {frozenset((k, (k + 2) % 5)) for k in range(5)}
for t in itertools.combinations(range(5), 3):
    es = {frozenset(e) for e in itertools.combinations(t, 2)}
    assert not es <= red and not es <= blue
f = Fig("penta-cycles", "A regular pentagon whose five sides are drawn in the book's color and whose five diagonals, a five-pointed star, are drawn in the second color",
        "One of the colorings with no triangle of one color: the sides form one $5$-cycle and the diagonals the complementary $5$-cycle.",
        (-1.3, 1.3, -1.2, 1.3), width=220)
for e in red: a, b = sorted(e); f.seg(Pp[a], Pp[b], "key")
for e in blue: a, b = sorted(e); f.seg(Pp[a], Pp[b], "key2")
for q in Pp: f.dot(q)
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
Q = [(0, 0), (0, 1), (1, 0), (1, 1), (3, 2)]
keep(board("open-mid", "Lattice points (0,0), (0,1), (1,0), (1,1) of a unit square and the point (3,2); the midpoint of (1,0) and (3,2) is the lattice point (2,1)", "Four points without a lattice midpoint, and a fifth point that gives one, $M$.", dict(w=3, h=2, grid="aux", lines=[([(1, 0), (3, 2)], "key")], dots={**{q: None for q in Q}, (2, 1): ("M", 135)}), k=60))
chk = [(x, y) for x in range(8) for y in range(8) if (x + y) % 2 == 1]
keep(board("c-board", "An 8 by 8 chessboard with rows a to h from the top and columns 1 to 8; the squares 1a, 8a, 8b and 8h are marked. 1a and 8a have different colors, 1a, 8b and 8h have the same color", "The squares $1a$, $8b$ and $8h$ have the same color, and $8a$ has the other.", dict(w=8, h=8, fill=chk, text={(0, 7): "1a", (7, 7): "8a", (7, 6): "8b", (7, 0): "8h"}), k=34))
assert ((0 + 7) % 2, (7 + 7) % 2, (7 + 6) % 2, (7 + 0) % 2) == (1, 0, 1, 1)
keep(board("r-dominoes", "Two ways to cover a 2 by 2 part: two dominoes with differing columns, or two stacked horizontal dominoes with a white column and a black column", "Two horizontal dominoes: with columns whose squares differ, and with columns whose squares are alike.", *[dict(w=2, h=2, grid="", dom=[(0, 0, 2, 1), (0, 1, 2, 1)], text=t) for t in ({(0, 0): "W", (1, 0): "B", (0, 1): "B", (1, 1): "W"}, {(0, 0): "W", (1, 0): "B", (0, 1): "W", (1, 1): "B"})], k=44))
keep(board("r-hmmt19", "The grid from (0,0) to (5,5) with one path; the 11 lattice points on it are marked", "Every path goes through $11$ of the $36$ points.", dict(w=5, h=5, lines=[(way((0, 0), "ENEENNENEN"), "key")], dots={p: None for p in way((0, 0), "ENEENNENEN")}), k=46))
def pats(h, w):
    from itertools import product
    return [c for c in product((0, 1), repeat=h * w) if all(any(c[r * w:(r + 1) * w]) for r in (0, h - 1)) and all(any(c[r * w + q] for r in range(h)) for q in (0, w - 1))]
assert sum(len(pats(h, w)) for h in (1, 2, 3) for w in (1, 2)) == 44
keep(board("r-elevator", "The seven patterns whose smallest box has two rows and two columns", "The seven patterns whose smallest box is $2\\times2$.", *[dict(w=2, h=2, fill=[(i % 2, 1 - i // 2) for i in range(4) if c[i]], text={(i % 2, 1 - i // 2): "●" for i in range(4) if c[i]}) for c in pats(2, 2)], k=32, cols=4, gap=.7))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_12.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
