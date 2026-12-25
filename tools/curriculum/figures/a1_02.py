#!/usr/bin/env python3
"""Figures for algebra-1/A1.2 (Linear Equations and Mathematical Modeling): a balance, bars, lines and grid points; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_02.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.2", "algebra-1")
def box(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
def axes(f, x, y):
    f.arrow((-.4, 0), (x, 0), "given", 7); f.arrow((0, -.4), (0, y), "given", 7); f.tag((x, 0), "x", at=-90); f.tag((0, y), "y", at=0)

# A1.2.1: 2x + 3 = x + 8
assert 2 * 5 + 3 == 5 + 8
f = Fig("balance", "A balance scale: on the left pan two boxes marked x and three marbles, on the right pan one box marked x and eight marbles",
        "$2x+3=x+8$.", (-6, 6, -2.6, 2.1), width=420)
f.seg((-3.4, 0), (3.4, 0)); polygon(f, [(-.7, -1.3), (.7, -1.3), (0, 0)])
for c in (-3.4, 3.4): f.seg((c - 2.3, 0.3), (c + 2.3, .3)); f.seg((c, 0), (c, .3))
def crate(x):
    p = box(x, .3, x + .95, 1.25); f.poly(p, "ff"); polygon(f, p); put(f, (x + .475, .775), "x", italic=True)
crate(-5.5); crate(-4.4)
for i in range(3): f.circle((-3 + .5 * i, .55), .2)
crate(1.4)
for i in range(8): f.circle((2.85 + .5 * (i % 4), .55 + .5 * (i // 4)), .2)
keep(f)

# A1.2.2: 2x + 3 = 17
assert 2 * 7 + 3 == 17
f = Fig("bar", "A bar of length 17 divided into two equal parts x and a part 3", "Three more than twice a number is $17$.", (-.4, 17.4, -2.6, 2.8), width=420)
f.poly(box(0, 0, 14, 1.8), "ff")
for x in (0, 7, 14, 17): f.seg((x, 0), (x, 1.8))
f.seg((0, 0), (17, 0)); f.seg((0, 1.8), (17, 1.8)); put(f, (3.5, .9), "x", italic=True); put(f, (10.5, .9), "x", italic=True); put(f, (15.5, .9), "3")
f.arrow((8.5, -1.2), (17, -1.2), "aux", 7); f.arrow((8.5, -1.2), (0, -1.2), "aux", 7); put(f, (8.5, -2), "17"); keep(f)

f = Fig("rev", "Two rows of three numbers. Forward: 9, times 2 is 18, minus 5 is 13. Backward: 13, plus 5 is 18, divided by 2 is 9",
        "Forward: double, then subtract $5$. Backward: add $5$, then halve.", (-1, 9, -2.4, 1.2), width=420)
assert 9 * 2 - 5 == 13 and (13 + 5) / 2 == 9
for y, d in ((0, 1), (-1.6, -1)):
    for i, t in enumerate(("9", "18", "13")): put(f, (4 * i, y), t)
    for i, t in enumerate(("× 2", "− 5") if d == 1 else ("÷ 2", "+ 5")):
        a, b = (4 * i + .7, y), (4 * i + 3.3, y); f.arrow(a, b, "key", 8) if d == 1 else f.arrow(b, a, "key2", 8); put(f, (4 * i + 2, y + .45), t)
keep(f)

# A1.2.3
assert 7 + 3 == 10 and 7 - 3 == 4
f = Fig("lines", "The lines x + y = 10 and x minus y = 4 in the plane; they cross at the point (7, 3)", "Only $(7,3)$ satisfies both conditions.", (-1.4, 12.4, -1.6, 11.6), width=340)
axes(f, 11.6, 11); f.seg((-.4, 10.4), (10.4, -.4), "key"); f.seg((3.4, -.6), (11.4, 7.4), "key2")
for k in (1, 2, 3, 4, 5, 6, 8, 9): f.dot((k, 10 - k))
f.point((7, 3), "(7, 3)", at=0); keep(f)

f = Fig("cases", "Three small pictures: two lines that cross, two parallel lines, and two lines that coincide", "One common point, no common point, or all points in common.", (-.3, 11.3, -1, 3.1), width=440)
f.seg((0, .3), (3, 2.7), "key"); f.seg((0, 2.4), (3, .4), "key2"); f.dot(inter((0, .3), (3, 2.7), (0, 2.4), (3, .4)))
f.seg((4, .2), (7, 1.9), "key"); f.seg((4, 1.2), (7, 2.9), "key2"); f.seg((8, .4), (11, 2.6), "key"); f.seg((8.75, .95), (9.5, 1.5), "key2"); f.seg((10.1, 1.94), (10.7, 2.38), "key2")
for x, t in ((1.5, "one"), (5.5, "none"), (9.5, "infinitely many")): put(f, (x, -.6), t)
keep(f)

# A1.2.5: 7a + 4c = 100
P = [(a, c) for a in range(15) for c in range(26) if 7 * a + 4 * c == 100]; assert P == [(0, 25), (4, 18), (8, 11), (12, 4)]
f = Fig("feas", "The line 7a + 4c = 100 from (0, 25) down to the horizontal axis, with its four grid points (0, 25), (4, 18), (8, 11) and (12, 4)",
        "The line $7a+4c=100$ and its four grid points.", (-2.6, 17.6, -2.2, 27.6), width=300)
f.arrow((-.4, 0), (16.4, 0), "given", 7); f.arrow((0, -.4), (0, 27), "given", 7); f.tag((16.4, 0), "a", at=-90); f.tag((0, 27), "c", at=0)
f.seg((0, 25), (100 / 7, 0), "key")
for p in P: f.point(p, f"({p[0]}, {p[1]})", at=0 if p[0] else 180) if p[0] else f.point(p, "(0, 25)", at=10)
keep(f)

# A1.2.6: pairwise sums 90, 100, 110
w = (40, 50, 60); assert sorted(a + b for a, b in ((w[0], w[1]), (w[1], w[2]), (w[2], w[0]))) == [90, 100, 110]
A, B, C = (0, 0), (6, 0), (3, 4.6)
f = Fig("pairs", "A triangle with the numbers 40, 50 and 60 at the corners and the sums 90, 110 and 100 on the sides", "Each side carries the sum of its two corners.", (-1.2, 7.2, -1.1, 5.6), width=280)
polygon(f, [A, B, C]); f.point(A, "40", at=210); f.point(B, "50", at=-30); f.point(C, "60", at=90)
put(f, (3, -.55), "90"); put(f, (5.35, 2.5), "110"); put(f, (.65, 2.5), "100"); keep(f)

v, t = 5, 6; dv, dt = 1.2, 1.4
f = Fig("drive", "A rectangle with the sides t and v; a strip of height 5 is added on top and a strip of width 1 on the right, with a small corner rectangle",
        "Han's rectangle is Ian's with two strips and a corner: $5t+v+5$.", (-1.6, 8, -.9, 7.4), width=330)
table_x, table_y = [0, t, t + dt], [0, v, v + dv]
f.poly(box(0, 0, t, v), "ff")
for x in table_x: f.seg((x, 0), (x, v + dv))
for y in table_y: f.seg((0, y), (t + dt, y))
put(f, (t / 2, v / 2), "vt"); put(f, (t / 2, v + dv / 2), "5t"); put(f, (t + dt / 2, v / 2), "v"); put(f, (t + dt / 2, v + dv / 2), "5")
f.length((0, v + dv), (t, v + dv), "t", 1, True); f.length((t, v + dv), (t + dt, v + dv), "1", 1); f.length((0, 0), (0, v), "v", 1, True); f.length((0, v), (0, v + dv), "5", 1); keep(f)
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
L4 = [lambda x: x + 2, lambda x: 4 - 3 * x, lambda x: 2 - x, lambda x: (2 * x + 7) / 5]
Q = [(0, 2), (-1, 1), (1, 1)]; X4 = (13 / 17, 4 - 39 / 17); assert near(L4[1](X4[0]), L4[3](X4[0])) and near(L4[1](X4[0]), X4[1])
keep(plot("r-69", "Two lines of the first graph and two lines of the second graph; they meet in four different points", "The first graph is red, the second one orange. They have four common points.", (-3, 3, -1, 5), (L4[0], "key"), (L4[1], "key"), (L4[2], "key2"), (L4[3], "key2"), pts={(0, 2): None, (-1, 1): None, (1, 1): None, X4: None}, sy=1))
# ---- end of the figure pass ----
done()
