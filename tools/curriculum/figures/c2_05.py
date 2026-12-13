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

js = ("// Generated by tools/curriculum/figures/c2_05.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
