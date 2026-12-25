#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.5 (Counting with Recurrence Relations): boards, a state picture and a
table drawn on a grid. Each figure asserts the count it shows. Output: js/data/curriculum/combinatorics-2/c2.05-figures.js.

usage: python3 tools/curriculum/figures/c2_05.py [--check]
"""
import itertools, json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def num(f, p, text, dx, dy):
    """An upright number at a fixed offset (svg px) from the point p: table entries, not point names."""
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=15)
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)

# The first-column split: a vertical domino leaves a 2 x (n-1) board; two horizontal dominoes leave 2 x (n-2).
def T(n): return 1 if n < 2 else T(n - 1) + T(n - 2)
assert [T(n) for n in range(7)] == [1, 1, 2, 3, 5, 8, 13]
n = 6
f = Fig("domino-split", "Two 2 by 6 boards. In the first, a vertical domino fills the left column and a 2 by 5 board remains. In the second, two horizontal dominoes fill the first two columns and a 2 by 4 board remains",
        "How a tiling of a $2\\times n$ board can start (here $n=6$): a vertical domino, leaving $2\\times(n-1)$, or two horizontal dominoes, leaving $2\\times(n-2)$. So $T_n=T_{n-1}+T_{n-2}$.",
        (-0.5, 14.5, -1.4, 2.5), width=560)
for ox, first in ((0, "v"), (7.5, "h")):
    for c in range(n + 1): f.seg((ox + c, 0), (ox + c, 2), "aux")
    f.seg((ox, 1), (ox + n, 1), "aux")
    rect(f, ox, 0, ox + n, 2)
    if first == "v":
        rect(f, ox, 0, ox + 1, 2, "key", "ff"); rest = 1
    else:
        rect(f, ox, 1, ox + 2, 2, "key2", "ff2"); rect(f, ox, 0, ox + 2, 1, "key2", "ff2"); rest = 2
    rect(f, ox + rest, 0, ox + n, 2, "key")
    sx = f.X((ox + (rest + n) / 2, -0.85))
    f.free(sx[0], sx[1], f"2 × (n − {rest})")
keep(f)

# Walks on a cube grouped by distance from A: 1, 3, 3, 1 vertices; arrows of the walk recurrence.
V = list(itertools.product((0, 1), repeat=3))
adj = {v: [w for w in V if sum(a != b for a, b in zip(v, w)) == 1] for v in V}
cnt = {v: 1 if v == (0, 0, 0) else 0 for v in V}
for _ in range(4): cnt = {v: sum(cnt[u] for u in adj[v]) for v in V}
assert cnt[(0, 0, 0)] == 21 and sum(cnt.values()) == 81
P = lambda v: (v[0] * 3.0 + v[2] * 1.5, v[1] * 3.0 + v[2] * 1.2)
f = Fig("cube-walks", "A cube with each vertex labeled by its distance from the starting vertex A: 0 at A, 1 at its three neighbors, 2 at the next three, 3 at the opposite vertex",
        "Vertices grouped by distance from $A$. From distance $d$, $d$ edges lead one step closer and $3-d$ one step further, so four numbers describe all walks.",
        (-1.6, 6.2, -1.2, 5.6), width=300)
for v in V:
    for w in adj[v]:
        if v < w: f.seg(P(v), P(w))
off = {(0, 0, 0): (-14, 18), (1, 0, 0): (8, 19), (0, 1, 0): (-12, -6), (0, 0, 1): (10, 17), (1, 1, 0): (11, 17), (1, 0, 1): (14, 5), (0, 1, 1): (-6, -9), (1, 1, 1): (6, -9)}
for v in V:
    f.dot(P(v)); num(f, P(v), str(sum(v)), *off[v])
f.point(P((0, 0, 0)), "A", at=200)
keep(f)

# A forbidden point: the path table to (4, 3) with a zero at (2, 1).
Pt = {}
for i in range(5):
    for j in range(4):
        Pt[i, j] = 0 if (i, j) == (2, 1) else (1 if (i, j) == (0, 0) else Pt.get((i - 1, j), 0) + Pt.get((i, j - 1), 0))
assert Pt[4, 3] == 17
f = Fig("lattice", "A 4 by 3 grid of lattice points; each point is labeled with the number of right-and-up paths reaching it from the origin, with a zero at the forbidden point (2, 1)",
        "Each entry is the sum of the entry to the left and the entry below. The forbidden point $(2,1)$ gets $0$; the corner gets $17$.",
        (-0.8, 4.9, -0.8, 3.7), width=360)
for i in range(5): f.seg((i, 0), (i, 3), "aux")
for j in range(4): f.seg((0, j), (4, j), "aux")
for (i, j), v in Pt.items():
    if (i, j) == (2, 1): f.seg((1.89, 0.89), (2.11, 1.11), "key2"); f.seg((1.89, 1.11), (2.11, 0.89), "key2")
    else: f.dot((i, j))
    num(f, (i, j), str(v), 14, -7)
keep(f)

# ---- Added in the content review (2026-12-13): pictures for the visual problems of C2.5.3 ----
import math
R = 0.42   # radius of a state's circle
def node(f, p, text):
    f.circle(p, R)
    size = POINT_SIZE if len(text) == 1 else POINT_SIZE - 4
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size)
def edge(f, a, b, bend=0.0, role="key"):
    u = unit(sub(b, a)); off = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, R + 0.06)), off), add(sub(b, mul(u, R + 0.06)), off), role, head=9)
def label(f, p, text, size=15):
    x, y = f.X(p); f.free(x, y + 5, text, size=size)
def arc(f, c, r, a0, a1, n=40):
    pts = [add(c, mul(deg(a0 + (a1 - a0) * k / n), r)) for k in range(n + 1)]
    f.curve(pts, "key"); f.arrow(pts[-3], pts[-1], "key", head=9)

# frog-jumps (2018 AIME II 8): the four points a jump into (2, 2) can come from.
def frog(x, y):
    if x < 0 or y < 0: return 0
    if (x, y) == (0, 0): return 1
    return frog(x - 1, y) + frog(x - 2, y) + frog(x, y - 1) + frog(x, y - 2)
assert frog(4, 4) == 556 and frog(2, 2) == 14
assert frog(1, 2) + frog(0, 2) + frog(2, 1) + frog(2, 0) == 14
f = Fig("frog-jumps", "A 5 by 5 grid of lattice points. Arrows run into the point (2, 2) from the four points (1, 2), (0, 2), (2, 1) and (2, 0), labeled with their counts 5, 2, 5 and 2; the point (2, 2) is labeled 14",
        "A jump into $(2,2)$ comes from one of four points, one or two units to the left or below. Its count is the sum of theirs: $5+2+5+2=14$.",
        (-0.7, 4.7, -0.7, 4.6), width=340)
for i in range(5): f.seg((i, 0), (i, 4), "aux")
for j in range(5): f.seg((0, j), (4, j), "aux")
T = (2, 2)
for q in ((1, 2), (0, 2), (2, 1), (2, 0)):
    f.dot(q)
    u = unit(sub(T, q))
    if dist(q, T) < 1.5:
        f.arrow(add(q, mul(u, 0.12)), sub(T, mul(u, 0.12)), "key", head=9)
    else:   # a jump of two bows away from the grid line, so it does not hide the jump of one
        mid = add(mul(add(q, T), 0.5), mul(perp(u), -0.55 if q[1] == 2 else 0.55))
        pts = [add(add(mul(q, (1 - t) ** 2), mul(mid, 2 * t * (1 - t))), mul(T, t * t)) for t in [k / 40 for k in range(3, 38)]]
        f.curve(pts, "key2"); f.arrow(pts[-3], pts[-1], "key2", head=9)
    num(f, q, str(frog(*q)), -14 if q[0] < 2 else 14, -9 if q[0] < 2 else 16)
f.dot(T, r=5); num(f, T, "14", 16, -10)
keep(f)

# pass-states (2009 PUMaC B Combinatorics 1): two states, M (Macky has the ball) and O (someone else does).
m, o = 1, 0
for _ in range(7): m, o = o, 2 * m + o
assert (m, o) == (42, 86)
P = [(0.0, 0.0), (3.0, 0.0)]
f = Fig("pass-states", "Two circles labeled M and O. An arrow labeled 2 goes from M to O and an arrow labeled 1 from O back to M. A loop labeled 1 sits on O",
        "The two states. From $M$ the ball goes to $O$ in $2$ ways; from $O$ it goes back to $M$ in $1$ way or stays with the other two players in $1$ way.",
        (-0.9, 3.9, -1.0, 1.6), width=300)
node(f, P[0], "M"); node(f, P[1], "O")
edge(f, P[0], P[1], bend=0.16); label(f, (1.5, 0.36), "2")
edge(f, P[1], P[0], bend=0.16); label(f, (1.5, -0.62), "1")
arc(f, add(P[1], (0, R + 0.24)), 0.3, -40, 220); label(f, add(P[1], (0, R + 0.78)), "1")
keep(f)

# digit-graph (2022 Calgary Junior 9): arrows for the allowed adjacent pairs.
pairs = [16, 25, 36, 49, 64, 81, 12, 27, 48, 75]
assert sorted(pairs) == sorted([k * k for k in range(4, 10)] + [3 * k * k for k in range(2, 6)])
E = [(p // 10, p % 10) for p in pairs]
pos = {4: (0, 0), 8: (1.6, 0), 1: (3.2, 0), 6: (1.6, 1.4), 2: (4.8, 0), 5: (6.4, 0), 7: (5.6, 1.2), 9: (0, -1.4), 3: (3.2, 1.4)}
f = Fig("digit-graph", "Nine circles labeled with digits. Arrows: 4 to 9, 4 to 8, 8 to 1, 1 to 6, 6 to 4, 3 to 6, 1 to 2, 2 to 5, 2 to 7 and 7 to 5. The loop 4, 8, 1, 6 is drawn in the book's color",
        r"An arrow for each allowed pair of adjacent digits. A number is a walk from $4$ to $5$: some trips around the loop $4\to8\to1\to6\to4$, then $1\to2$, then $5$ directly or through $7$.",
        (-0.8, 7.2, -2.2, 2.2), width=440)
loop = {(4, 8), (8, 1), (1, 6), (6, 4)}
for d, p in pos.items(): node(f, p, str(d))
for a, b in E: edge(f, pos[a], pos[b], role="key" if (a, b) in loop else "given")
keep(f)

# black-holes (2018 SMT General 14): the table on the grid, with the eight corners of the holes at 0.
bad = {(1, 4), (2, 4), (1, 5), (2, 5), (3, 1), (4, 1), (3, 2), (4, 2)}
F = {}
for s_ in range(13):
    for i in range(7):
        j = s_ - i
        if not 0 <= j <= 6: continue
        F[i, j] = 0 if (i, j) in bad else (1 if (i, j) == (0, 0) else F.get((i - 1, j), 0) + F.get((i, j - 1), 0))
assert F[6, 6] == 208
f = Fig("black-holes", "A 6 by 6 grid of lattice points with two shaded unit squares, one with lower left corner (1, 4) and one with lower left corner (3, 1). Every lattice point is labeled with the number of right-and-up paths reaching it from the origin; the eight corners of the shaded squares are crossed out and labeled 0, and the corner (6, 6) is labeled 208",
        "Each entry is the sum of the entry to the left and the entry below; the eight corners of the black holes get $0$.",
        (-0.6, 6.9, -0.6, 6.6), width=440)
for i in range(7): f.seg((i, 0), (i, 6), "aux")
for j in range(7): f.seg((0, j), (6, j), "aux")
for (x0, y0) in ((1, 4), (3, 1)): rect(f, x0, y0, x0 + 1, y0 + 1, "key2", "ff2")
for (i, j), v in F.items():
    if (i, j) in bad:
        f.seg((i - 0.09, j - 0.09), (i + 0.09, j + 0.09), "key2"); f.seg((i - 0.09, j + 0.09), (i + 0.09, j - 0.09), "key2")
    else: f.dot((i, j))
    num(f, (i, j), str(v), 15 if v < 100 else 19, -7)
keep(f)

# ---- Added in the diagram pass (2026-12-13): the remaining visual problems of C2.5 ----
from fractions import Fraction as Fr
def cell_text(f, p, text, size=18, italic=False):
    """Text centered on the point p (a cell's center)."""
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def cross(f, p, h=0.11, role="key2"):
    f.seg((p[0] - h, p[1] - h), (p[0] + h, p[1] + h), role); f.seg((p[0] - h, p[1] + h), (p[0] + h, p[1] - h), role)
def grid(f, x0, x1, y0, y1, role="aux"):
    for i in range(x0, x1 + 1): f.seg((i, y0), (i, y1), role)
    for j in range(y0, y1 + 1): f.seg((x0, j), (x1, j), role)
def paths(steps, ok, end, start=(0, 0)):
    """Lattice paths from start to end with the given steps, through points where ok(p) holds."""
    memo = {}
    def go(p):
        if p == end: return 1
        if p in memo: return memo[p]
        t = 0
        for dx, dy in steps:
            q = (p[0] + dx, p[1] + dy)
            if q[0] <= end[0] and q[1] <= end[1] and ok(q): t += go(q)
        memo[p] = t; return t
    return go(start)

# rows (2014 PUMaC B Combinatorics 5): tiles cannot rotate, so each row is tiled on its own.
def strip(n): return 1 if n < 2 else strip(n - 1) + strip(n - 2)
assert strip(10) == 89 and strip(10) ** 2 == 7921
top, bot = [1, 2, 2, 1, 1, 2, 1], [2, 1, 2, 2, 1, 1, 1]
assert sum(top) == sum(bot) == 10
f = Fig("rows", "A 2 by 10 grid tiled by 1 by 1 squares and horizontal 1 by 2 tiles. The top row, from the left, is a square, two long tiles, two squares, a long tile and a square; the bottom row is a long tile, a square, two long tiles and three squares. No tile crosses from one row to the other",
        "One tiling of the $2\\times10$ grid. The $1\\times2$ tiles lie flat, so no tile joins the two rows: each row is a $1\\times10$ strip tiled on its own.",
        (-0.3, 10.3, -0.3, 2.3), width=440)
for row, y in ((top, 1), (bot, 0)):
    x = 0
    for t in row:
        rect(f, x, y, x + t, y + 1, "key" if t == 2 else "given", "ff" if t == 2 else None); x += t
f.seg((0, 1), (10, 1), "key2")
keep(f)

# columns (2019 UMD Part I 19): a column R over G and the three columns that may follow it.
C3 = "RGB"
def nexts(a, b): return [(c, d) for c in C3 for d in C3 if c != a and d != b and c != d]
assert all(len(nexts(a, b)) == 3 for a in C3 for b in C3 if a != b)
nx = sorted(nexts("R", "G")); assert nx == [("B", "R"), ("G", "B"), ("G", "R")]
f = Fig("columns", "Three 2 by 2 blocks. In each, the left column is R over G. The right column is B over R in the first block, G over B in the second and G over R in the third",
        "A column colored $R$ over $G$ and the three columns that may follow it: each new square differs from its left neighbor and from the square above or below it.",
        (-0.3, 8.3, -0.3, 2.3), width=360)
for k, (c, d) in enumerate(nx):
    ox = 3 * k
    for i in range(2):
        for j in range(2): rect(f, ox + i, j, ox + i + 1, j + 1, "given", "ff2" if i == 0 else None)
    cell_text(f, (ox + 0.5, 1.5), "R", italic=True); cell_text(f, (ox + 0.5, 0.5), "G", italic=True)
    cell_text(f, (ox + 1.5, 1.5), c, italic=True); cell_text(f, (ox + 1.5, 0.5), d, italic=True)
keep(f)

# ring: a row of five squares bent into a ring; the ring adds the neighbors 5 and 1.
n5 = 5
row_pairs = {(i, i + 1) for i in range(1, n5)}
ring_pairs = {(i, i % n5 + 1) for i in range(1, n5 + 1)}
assert ring_pairs - row_pairs == {(5, 1)}
f = Fig("ring", "On the left, a row of five squares numbered 1 to 5. On the right, a circle divided into five sectors numbered 1 to 5 in order; the boundary between sectors 5 and 1 is drawn heavy",
        "A row of $5$ squares and a ring of $5$ sectors. In the ring, sector $5$ also touches sector $1$ (heavy line): the one pair of neighbors the row does not have.",
        (-0.4, 9.6, -1.9, 1.9), width=440)
for i in range(n5):
    rect(f, i, -0.5, i + 1, 0.5); cell_text(f, (i + 0.5, 0), str(i + 1))
c0, rr = (7.6, 0.0), 1.6
f.circle(c0, rr)
ang = lambda k: 90 - 72 * k       # boundary k sits between sector k and sector k + 1
for k in range(n5):
    f.seg(c0, add(c0, mul(deg(ang(k)), rr)), "key" if k == 0 else "given")
for k in range(1, n5 + 1):
    cell_text(f, add(c0, mul(deg(ang(k - 1) - 36), 1.0)), str(k))
keep(f)

# king (2015 Lehigh 32): a six-move path with two moves of each kind.
moves = {"R": (1, 0), "D": (0, -1), "X": (1, -1)}
def king(x, y, k):
    if (x, y) == (4, -4): return 1 if k == 0 else 0
    if k == 0 or x > 4 or y < -4: return 0
    return sum(king(x + dx, y + dy, k - 1) for dx, dy in moves.values())
assert king(0, 0, 6) == 90
word = "DXRXRD"
pts = [(0, 0)]
for c in word: pts.append(add(pts[-1], moves[c]))
assert pts[-1] == (4, -4) and sorted(word) == sorted("RRDDXX")
f = Fig("king", "A 5 by 5 board. A path of six king moves runs from the top left square to the bottom right square: down, diagonally down and right, right, diagonally, right, down",
        "One of the paths: two diagonal moves, two moves right and two down, in some order.",
        (-0.3, 5.3, -0.3, 5.3), width=300)
for i in range(6): f.seg((i, 0), (i, 5)); f.seg((0, i), (5, i))
ctr = lambda p: (p[0] + 0.5, p[1] + 4.5)
rect(f, 0, 4, 1, 5, "given", "ff2"); rect(f, 4, 0, 5, 1, "given", "ff2")
for a, b in zip(pts, pts[1:]):
    u = unit(sub(b, a)); f.arrow(add(ctr(a), mul(u, 0.12)), sub(ctr(b), mul(u, 0.12)), "key", head=9)
for p in pts: f.dot(ctr(p))
keep(f)

# diag-steps (2026 Lehigh 20): forbidden points m + n = 3k, and two paths that obey the forced alternation.
bad3 = lambda p: (p[0] + p[1]) % 3 == 0 and p != (0, 0)
assert paths(((1, 0), (0, 1), (1, 1)), lambda p: not bad3(p), (14, 14)) == 322
pa = [(0, 0), (1, 0), (2, 0), (3, 1), (3, 2), (4, 3), (4, 4), (5, 5)]
pb = [(0, 0), (1, 1), (2, 2), (2, 3), (3, 4), (4, 4), (5, 5)]
for pp, first in ((pa, 1), (pb, 2)):
    sums = [x + y for x, y in pp]
    assert all(not bad3(p) for p in pp) and sums[1] == first
    assert all(b - a == (1 if a % 3 == 1 else 2) for a, b in zip(sums[1:], sums[2:]))
f = Fig("diag-steps", "The lattice points from (0, 0) to (5, 5). The points whose coordinates add to 3, 6 or 9 are crossed out. Two paths run from the origin to (5, 5): one starts with a step right, the other with a diagonal step; after the first step each path alternates a single step and a diagonal step",
        "Part of the grid, with the points whose coordinate sum is a multiple of $3$ crossed out. Two paths: one starts with a single step, one with a diagonal step; after the first step, single and diagonal steps alternate.",
        (-0.6, 5.6, -0.6, 5.6), width=340)
grid(f, 0, 5, 0, 5)
for i in range(6):
    for j in range(6):
        if bad3((i, j)): cross(f, (i, j))
        else: f.dot((i, j), r=2.6)
f.curve(pa, "key"); f.curve(pb, "key2")
f.dot((0, 0), r=4.5); f.dot((5, 5), r=4.5)
keep(f)

# tiles2 (review): the three ways a tiling by dominoes and 2 x 2 squares can start.
def t2(n): return 1 if n < 2 else t2(n - 1) + 2 * t2(n - 2)
assert [t2(n) for n in range(9)] == [1, 1, 3, 5, 11, 21, 43, 85, 171]
n6 = 6
f = Fig("tiles2", "Three 2 by 6 boards. In the first a vertical domino fills the left column and a 2 by 5 board remains. In the second two horizontal dominoes fill the first two columns, and in the third a 2 by 2 square fills them; in both a 2 by 4 board remains",
        "How a tiling of a $2\\times n$ board by dominoes and $2\\times2$ squares can start (here $n=6$): one vertical domino, leaving $2\\times(n-1)$, or two horizontal dominoes or one square, each leaving $2\\times(n-2)$.",
        (-0.5, 20.5, -1.4, 2.5), width=460)
for ox, first in ((0, "v"), (7, "h"), (14, "s")):
    for c in range(n6 + 1): f.seg((ox + c, 0), (ox + c, 2), "aux")
    f.seg((ox, 1), (ox + n6, 1), "aux")
    rect(f, ox, 0, ox + n6, 2)
    if first == "v": rect(f, ox, 0, ox + 1, 2, "key", "ff"); rest = 1
    elif first == "h": rect(f, ox, 1, ox + 2, 2, "key2", "ff2"); rect(f, ox, 0, ox + 2, 1, "key2", "ff2"); rest = 2
    else: rect(f, ox, 0, ox + 2, 2, "key2", "ff2"); rest = 2
    rect(f, ox + rest, 0, ox + n6, 2, "key")
    sx = f.X((ox + (rest + n6) / 2, -0.85)); f.free(sx[0], sx[1], f"2 × (n − {rest})", size=17)
keep(f)

# frog-square (2020 AMC 10A 13): the interior points labeled by symmetry.
a_, b_, c_ = Fr(1, 2), Fr(5, 8), Fr(3, 8)
lab = {}
for i in (1, 2, 3):
    for j in (1, 2, 3):
        lab[i, j] = "1/2" if (i, j) == (2, 2) else ("a" if i != 2 and j != 2 else ("b" if i != 2 else "c"))
for (i, j), s_ in lab.items():
    val = {"a": a_, "b": b_, "c": c_, "1/2": Fr(1, 2)}[s_]
    nb = [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
    assert val == sum(({"a": a_, "b": b_, "c": c_, "1/2": Fr(1, 2)}[lab[q]] if q in lab else (Fr(1) if q[0] in (0, 4) else Fr(0))) for q in nb) / 4
f = Fig("frog-square", "The square with corners (0, 0) and (4, 4), its vertical sides heavy in the book's color and its horizontal sides in the second color. The nine interior lattice points are labeled by symmetry: a at the four points (1, 1), (1, 3), (3, 1), (3, 3); b at (1, 2) and (3, 2); c at (2, 1) and (2, 3); and one half at the center. The start (1, 2) is a larger dot",
        "The interior points, labeled by symmetry. A vertical side (green) counts $1$ and a horizontal side (orange) $0$; the center is $\\tfrac12$ by symmetry. The frog starts at the larger dot.",
        (-0.6, 4.6, -0.6, 4.6), width=300)
grid(f, 0, 4, 0, 4)
f.seg((0, 0), (0, 4), "key"); f.seg((4, 0), (4, 4), "key"); f.seg((0, 0), (4, 0), "key2"); f.seg((0, 4), (4, 4), "key2")
for (i, j), s_ in lab.items():
    f.dot((i, j), r=5.5 if (i, j) == (1, 2) else 3.4)
    x, y = f.X((i, j)); f.free(x + 13, y - 7, s_ if s_ == "1/2" else s_, size=16, italic=s_ != "1/2")
keep(f)

# octahedron (2021 Lehigh 24): the start, its four neighbors, the opposite vertex.
O3 = {"A": (0, 0, 1), "Z": (0, 0, -1), "m1": (1, 0, 0), "m2": (0, 1, 0), "m3": (-1, 0, 0), "m4": (0, -1, 0)}
adj3 = {u: [v for v in O3 if v != u and sum(a * b for a, b in zip(O3[u], O3[v])) == 0] for u in O3}
mids = ["m1", "m2", "m3", "m4"]
assert sorted(adj3["A"]) == mids and sorted(adj3["Z"]) == mids
assert all(adj3[m].count("A") == 1 and adj3[m].count("Z") == 1 and len([w for w in adj3[m] if w in mids]) == 2 for m in mids)
prob = Fr(0)
for _ in range(9): prob = (1 - 2 * prob) / 4
assert prob == Fr(171, 1024)
proj = lambda v: (O3[v][0] * 1.7 + O3[v][1] * 0.75, O3[v][2] * 1.9 + O3[v][1] * 0.35)
f = Fig("octahedron", "A regular octahedron with the start A at the top and the opposite vertex at the bottom. The four middle vertices form a square, drawn heavy; the two edges from the hidden middle vertex to the top and bottom are dashed",
        "The start $A$, the opposite vertex and the four middle vertices (heavy square). Each middle vertex has one edge to $A$, one to the opposite vertex and two to other middle vertices.",
        (-2.4, 2.4, -2.6, 2.6), width=260)
hidden = {"m2"}
for u in O3:
    for v in adj3[u]:
        if u < v:
            both_mid = u in mids and v in mids
            role = "key" if both_mid else ("aux" if (u in hidden or v in hidden) else "given")
            f.seg(proj(u), proj(v), role)
for v in O3: f.dot(proj(v))
f.tag(proj("A"), "A", at=90)
keep(f)

# avoid-square (2010 AMC 12A 18): the nine forbidden points and the crossing points on x + y = 0.
inside = lambda p: -2 < p[0] < 2 and -2 < p[1] < 2
assert paths(((1, 0), (0, 1)), lambda p: not inside(p), (4, 4), (-4, -4)) == 1698
cross_ok = [(x, -x) for x in range(-4, 5) if not inside((x, -x))]
assert cross_ok == [(-4, 4), (-3, 3), (-2, 2), (2, -2), (3, -3), (4, -4)]
f = Fig("avoid-square", "The lattice points from (-4, -4) to (4, 4), with the square from (-2, -2) to (2, 2) shaded. Its nine interior lattice points are crossed out. The line x + y = 0 is dashed, and the six points of it that a path may use, (-4, 4), (-3, 3), (-2, 2) and their mirror images, are large dots",
        "The square, with its nine forbidden interior points crossed out. After $8$ steps a path is on the dashed line $x+y=0$, at one of the six large dots.",
        (-4.6, 4.6, -4.6, 4.6), width=360)
f.poly([(-2, -2), (2, -2), (2, 2), (-2, 2)], "ff")
grid(f, -4, 4, -4, 4)
for a, b in (((-2, -2), (2, -2)), ((2, -2), (2, 2)), ((2, 2), (-2, 2)), ((-2, 2), (-2, -2))): f.seg(a, b, "key")
f.seg((-4.4, 4.4), (4.4, -4.4), "given")
for i in range(-4, 5):
    for j in range(-4, 5):
        if inside((i, j)): cross(f, (i, j))
for p in cross_ok: f.dot(p, r=5.5)
f.dot((-4, -4)); f.dot((4, 4))
keep(f)

# score (our Example): the score as a path; points with the away team ahead are blocked.
blocked = lambda p: p[1] > p[0]
assert paths(((1, 0), (0, 1)), lambda p: not blocked(p), (4, 3)) == 14
game = "HAHHAAH"
gp = [(0, 0)]
for g in game: gp.append(add(gp[-1], (1, 0) if g == "H" else (0, 1)))
assert gp[-1] == (4, 3) and not any(blocked(p) for p in gp)
f = Fig("score", "A grid of lattice points from (0, 0) to (4, 3), with h across and a up. The points above the diagonal a = h are crossed out. A heavy path follows the goals home, away, home, home, away, away, home",
        "The score $(h,a)$ as a path from $(0,0)$ to $(4,3)$. The points above the diagonal, where the away team leads, are crossed out. Heavy: one allowed order of the goals.",
        (-0.9, 5.1, -0.9, 3.8), width=320)
grid(f, 0, 4, 0, 3)
f.seg((0, 0), (3.5, 3.5), "given")
for i in range(5):
    for j in range(4):
        if blocked((i, j)): cross(f, (i, j))
        else: f.dot((i, j), r=2.6)
f.curve(gp, "key")
x, y = f.X((4.7, 0)); f.free(x, y + 6, "h", size=20, italic=True)
x, y = f.X((0, 3.55)); f.free(x - 14, y + 4, "a", size=20, italic=True)
keep(f)

# odd-odd (2012 HMMT February Combinatorics 4): points with both coordinates odd are blocked.
oo = lambda p: p[0] % 2 == 1 and p[1] % 2 == 1
assert paths(((1, 0), (0, 1)), lambda p: not oo(p), (8, 14)) == 330
from math import comb
assert comb(11, 4) == 330
hop = [(0, 0), (2, 0), (2, 2), (2, 4), (4, 4), (6, 4), (6, 6)]
f = Fig("odd-odd", "The lattice points from (0, 0) to (6, 6). The points with both coordinates odd are crossed out; the points with both coordinates even are larger dots. A heavy path moves from even point to even point by two steps in a straight line",
        "Part of the grid. The crossed points have both coordinates odd. Between two points with both coordinates even (large dots) a path can only go straight, two steps at a time.",
        (-0.6, 6.6, -0.6, 6.6), width=320)
grid(f, 0, 6, 0, 6)
for i in range(7):
    for j in range(7):
        if oo((i, j)): cross(f, (i, j), h=0.1)
        else: f.dot((i, j), r=5 if i % 2 == 0 and j % 2 == 0 else 2.6)
f.curve(hop, "key")
keep(f)

# boxes (2013 PUMaC A Combinatorics 5): one arrangement on five green boxes.
arr = {1: [(0, "R"), (1, "B"), (3, "B")], 2: [(0, "R")]}     # level -> (left position, color); level 0 is the base
def valid(arr, base=5):
    occ = {0: set(range(base))}
    for lv in sorted(arr):
        occ[lv] = {p for p, _ in arr[lv]}
        if not all(p in occ[lv - 1] and p + 1 in occ[lv - 1] for p in occ[lv]): return False
    return True
assert valid(arr)
f = Fig("boxes", "Five boxes labeled G in a row on the ground. Above them, a red box R straddles the first and second, a blue box B straddles the second and third, and another blue box B straddles the fourth and fifth. On the top level a red box R straddles the first red box and the first blue box",
        "One arrangement on Coloon's five green boxes ($G$). Every red ($R$) or blue ($B$) box straddles two boxes of the level below.",
        (-0.3, 5.3, -0.3, 3.3), width=280)
for i in range(5): rect(f, i, 0, i + 1, 1); cell_text(f, (i + 0.5, 0.5), "G", italic=True)
for lv, boxes in arr.items():
    for p, col in boxes:
        x0 = p + 0.5 * lv
        rect(f, x0, lv, x0 + 1, lv + 1, "key2" if col == "R" else "key", "ff2" if col == "R" else "ff")
        cell_text(f, (x0 + 0.5, lv + 0.5), col, italic=True)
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
T = tilings(4, 2, [(1, 2), (2, 1)]); T.sort(key=lambda t: -sum(a == 1 for x, y, a, b in t)); assert len(T) == 5
keep(board("open-list", "The five tilings of a 2 by 4 board with dominoes: four vertical; a horizontal pair at the right, in the middle or at the left; two horizontal pairs", "The five tilings.", *[dict(w=4, h=2, grid="", dom=t) for t in T], k=30, cols=3, gap=.7))
keep(board("c-block", "A grid from (0,0) to (2,2) with the point (1,1) crossed out and the two paths along the border", "The two paths around $(1,1)$.", dict(w=2, h=2, lines=[(way((0, 0), "EENN"), "key"), (way((0, 0), "NNEE"), "key2"), ([(.85, .85), (1.15, 1.15)], "given"), ([(.85, 1.15), (1.15, .85)], "given")], dots={(0, 0): ("(0, 0)", -90), (2, 2): ("(2, 2)", 90)}), k=62))
C = {(x, y): math.comb(x + y, x) for x in range(4) for y in range(3)}
keep(board("c-arrive", "The upper right cell of the grid: the points (1,2) and (2,1) both carry the number 3, and thick steps lead from them to (2,2)", "The last step comes from the left or from below.", dict(w=2, h=2, num={(1, 2): 3, (2, 1): 3, (2, 2): 6}, numat=(-.18, .16), lines=[([(1, 2), (2, 2)], "key"), ([(2, 1), (2, 2)], "key")], dots={(0, 0): ("(0, 0)", -90), (1, 2): None, (2, 1): None, (2, 2): None}), k=62))
keep(board("c-lattice", "The grid from (0,0) to (3,2) with the number of paths at each crossing: 1 1 1 1, then 1 2 3 4, then 1 3 6 10", "The number of paths to each crossing.", dict(w=3, h=2, num=C, numat=(-.16, .16), dots={p: None for p in C}), k=60))
L = "LEHIGH"
keep(board("p-lehigh03", "The six by six table of letters; the letters L stand on the falling diagonal, and one path from the upper left L down the first column is shaded in a second color", "The letter depends on the distance from the diagonal of L's. One path that spells LEHIGH runs down the first column.", dict(w=6, h=6, fill=[(i, 5 - i) for i in range(1, 6)], fill2=[(0, y) for y in range(6)], text={(c, 5 - r): L[abs(r - c)] for r in range(6) for c in range(6)}), k=38))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_05.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
