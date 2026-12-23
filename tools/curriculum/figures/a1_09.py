#!/usr/bin/env python3
"""Figures for algebra-1/A1.9 (Sequences, Series and Patterns): cuts, steps, staircases, growth, survivors of a telescoping sum, cycles, and geometric sums; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_09.py [--check]
"""
import sys
from math import acos, cos, hypot, isclose, pi, sin, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.9", "algebra-1")
T = lambda v: str(v).replace("-", "−")
def path(f, P, s="given"):
    for p, q in zip(P, P[1:]): f.seg(p, q, s)
def box(f, x, y, w, h, s="given"): polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)
at = lambda r, d, c=(0, 0): (c[0] + r * cos(d * pi / 180), c[1] + r * sin(d * pi / 180))
def arc(f, c, r, a, b, s="given", n=40): path(f, [at(r, a + (b - a) * i / n, c) for i in range(n + 1)], s)

# opening: two cuts, then three cuts
def cross(p, q, r, s):
    d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]); t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d
    return p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])
ch = lambda a, w: (at(2, a - w), at(2, a + w)); w = acos(.55 / 2) * 180 / pi; c1, c2, c3 = ch(210, w), ch(330, w), ch(90, w); X = [cross(*c1, *c2), cross(*c1, *c3), cross(*c2, *c3)]
assert all(hypot(*x) < 2 for x in X) and min(hypot(X[i][0] - X[j][0], X[i][1] - X[j][1]) for i in range(3) for j in range(i)) > .6
f = Fig("open", "Two round cakes; the first is cut twice into 4 numbered pieces; in the second a third cut crosses both old cuts, and there are 7 numbered pieces", "Two cuts give $4$ pieces, and the third cut adds only $3$.", (-2.2, 7.4, -2.2, 2.2), width=420)
M = lambda p, k: (p[0] + 5.2 * k, p[1])
for k in (0, 1):
    f.circle((5.2 * k, 0), 2, "given")
    for c in (c1, c2): f.seg(M(c[0], k), M(c[1], k), "given")
f.seg(M(c3[0], 1), M(c3[1], 1), "key")
for i in (1, 2): f.dot(M(X[i], 1), 4)
side = lambda p, c: (c[1][0] - c[0][0]) * (p[1] - c[0][1]) - (c[1][1] - c[0][1]) * (p[0] - c[0][0]) > 0
P4 = [(0, .5), at(1.35, -30), (0, -1.6), at(1.35, 210)]; P7 = [(0, 1.25), at(1.6, 30), at(1.2, -30), (0, -1.6), at(1.2, 210), at(1.6, 150), (0, 0)]
assert len({(side(p, c1), side(p, c2)) for p in P4}) == 4 and len({(side(p, c1), side(p, c2), side(p, c3)) for p in P7}) == 7 and all(hypot(*p) < 1.75 for p in P4 + P7)
for i, p in enumerate(P4): put(f, p, str(i + 1))
for i, p in enumerate(P7): put(f, M(p, 1), str(i + 1))
keep(f)

# posts and gaps
A = [7, 12, 17, 22, 27]; assert all(b - a == 5 for a, b in zip(A, A[1:]))
f = Fig("fence", "Five posts with the numbers 7, 12, 17, 22, 27 and four arrows between them, each with + 5", "Five terms, but only four steps.", (-.6, 8.6, -1.1, 1.5), width=400)
for i, v in enumerate(A):
    f.seg((2 * i, -.45), (2 * i, .45), "key"); put(f, (2 * i, -.8), str(v))
    if i: f.arrow((2 * i - 1.8, .1), (2 * i - .2, .1), "given", 6); put(f, (2 * i - 1, .55), "+5")
keep(f)

# two staircases make a rectangle
B = [2, 3, 4, 5, 6]; n = len(B); H = B[0] + B[-1]; assert all(a + b == H for a, b in zip(B, B[::-1])) and 2 * sum(B) == n * H
f = Fig("stair", "A rectangle made of columns; the lower shaded part has the column heights 2, 3, 4, 5, 6, and the upper part the heights 6, 5, 4, 3, 2", "Two copies of $2+3+4+5+6$. Every column has the height $2+6=8$.", (-1.3, 6.3, -.9, 8.5), width=250)
for i, b in enumerate(B): f.poly([(i, 0), (i + 1, 0), (i + 1, b), (i, b)], "ff")
box(f, 0, 0, n, H)
path(f, [(0, B[0])] + [q for i in range(1, n) for q in ((i, B[i - 1]), (i, B[i]))] + [(n, B[-1])], "key")
for i in range(1, n): f.seg((i, 0), (i, H), "aux")
for i, b in enumerate(B): put(f, (i + .5, b / 2), str(b)); put(f, (i + .5, b + (H - b) / 2), str(H - b))
keep(f)

# rows of cans
R4 = [1, 3, 5, 7]; assert sum(R4) == 16 == 4 ** 2
f = Fig("cans", "Four rows of cans, from the top 1, 3, 5 and 7", "The first four rows.", (-4.1, 4.1, -.4, 4.4), width=240)
for i, k in enumerate(R4):
    for j in range(k): box(f, j - k / 2 + .06, 3 - i + .05, .88, .9)
keep(f)

# arithmetic and geometric growth
f = Fig("grow", "Two rows of bars; the arithmetic sequence 1, 2, 3, 4, 5, 6 grows evenly, the geometric sequence 1, 2, 4, 8, 16, 32 grows faster and faster", "The sequences $1,2,3,\\dots$ and $1,2,4,\\dots$", (-.4, 14.6, -1.2, 7.4), width=420)
k = .2
for s, (V, X0) in enumerate((([1, 2, 3, 4, 5, 6], 0), ([1, 2, 4, 8, 16, 32], 7.6))):
    assert all((b - a == 1) if not s else (b == 2 * a) for a, b in zip(V, V[1:]))
    f.seg((X0 - .2, 0), (X0 + 6.2, 0))
    for i, v in enumerate(V): f.poly([(X0 + i + .1, 0), (X0 + i + .9, 0), (X0 + i + .9, v * k), (X0 + i + .1, v * k)], "ff"); box(f, X0 + i + .1, 0, .8, v * k, "key" if s else "given"); put(f, (X0 + i + .5, v * k + .42), str(v))
put(f, (3, -.75), "add 1"); put(f, (10.6, -.75), "double"); keep(f)

# rocks on the circle after the second alien
L = [1, 1]; tot = [2]
for step in range(2):
    N = []
    for i, m in enumerate(L): N += [m, 2 if not step else m + L[(i + 1) % len(L)]]
    L = N; tot.append(sum(L))
assert L == [1, 3, 2, 3, 1, 3, 2, 3] and tot == [2, 6, 18]
f = Fig("rocks", "A circle with eight rocks; going round, their masses are 1, 3, 2, 3, 1, 3, 2, 3", "The masses after the second alien. The total is $18$ grams.", (-2.7, 2.7, -2.7, 2.7), width=230)
f.circle((0, 0), 2, "given")
for i, m in enumerate(L): f.dot(at(2, 90 - 45 * i), 5 if m == 3 else 3.5); put(f, at(2.42, 90 - 45 * i), str(m))
keep(f)

# survivors for a gap of two, n = 6
from fractions import Fraction as Q
assert sum(Q(1, k) - Q(1, k + 2) for k in range(1, 7)) == 1 + Q(1, 2) - Q(1, 7) - Q(1, 8)
f = Fig("tele", "The numbers 1, 1/2, up to 1/8 in a row; above the line the numbers 1 to 1/6 are added, below the line 1/3 to 1/8 are subtracted; 1, 1/2, 1/7 and 1/8 have no partner", "The numbers $+\\frac1k$ (above) and $-\\frac1{k+2}$ (below) for $k=1,\\dots,6$.", (-1.1, 8, -1.5, 2.1), width=420)
for v in range(1, 9):
    x = v - .5; put(f, (x, 0), "1" if v == 1 else f"1/{v}")
    up, dn = v <= 6, v >= 3
    if up: put(f, (x, 1.05), "+")
    if dn: put(f, (x, -1.05), "−")
    if not (up and dn): box(f, x - .43, -.5, .86, 1, "key")
keep(f)

# sum of cubes: L-shaped strips
S = [0, 1, 3, 6, 10]; assert all(S[i] ** 2 - S[i - 1] ** 2 == i ** 3 for i in range(1, 5))
f = Fig("cubes", "A square with the side 10, cut into L-shaped strips of the widths 1, 2, 3, 4; the strips have the areas 1, 8, 27, 64", "The strips have the areas $1^3,2^3,3^3$ and $4^3$.", (-.9, 10.6, -1.2, 10.5), width=260)
f.poly([(0, 6), (6, 6), (6, 0), (10, 0), (10, 10), (0, 10)], "ff"); f.poly([(0, 1), (1, 1), (1, 0), (3, 0), (3, 3), (0, 3)], "ff")
for i in range(1, 5): path(f, [(0, S[i]), (S[i], S[i]), (S[i], 0)], "key"); put(f, ((S[i] + S[i - 1]) / 2, -.6), str(i))
path(f, [(0, 10), (0, 0), (10, 0)]); put(f, (.5, .5), "1"); put(f, (2, 2), "8"); put(f, (4.5, 4.5), "27"); put(f, (8, 8), "64"); keep(f)

# the fixed number 40
m = [50]
for _ in range(3): m.append(2 * m[-1] - 40)
assert m == [50, 60, 80, 120] and [v - 40 for v in m] == [10, 20, 40, 80]
f = Fig("fix", "A number line with the points 40, 50, 60, 80 and 120; arrows lead from 50 to 60, from 60 to 80 and from 80 to 120", "The distances from $40$ are $10,20,40,80$.", (2.6, 13.4, -1, 1.9), width=430)
f.arrow((2.9, 0), (13.1, 0), "given", 7)
for v in [40] + m: f.dot((v / 10, 0)); put(f, (v / 10, -.55), str(v))
for a, b in zip(m, m[1:]):
    a, b = a / 10, b / 10; h = .55 + .12 * (b - a); Pp = [(a + (b - a) * i / 24, 4 * h * i / 24 * (1 - i / 24) + .16) for i in range(25)]; path(f, Pp[:-2], "key"); f.arrow(Pp[-3], Pp[-1], "key", 7)
keep(f)

# 6, 3, 10, 5, 16, 8, 4, 2, 1, 4, ...
C = [6]
while len(C) < 12: C.append(C[-1] // 2 if C[-1] % 2 == 0 else 3 * C[-1] + 1)
assert C[:10] == [6, 3, 10, 5, 16, 8, 4, 2, 1, 4] and C[99 % 3 + 6] == 4
f = Fig("cyc", "The numbers 6, 3, 10, 5, 16, 8 in a row, connected by arrows; from 8 an arrow leads to 4; the numbers 4, 2, 1 form a circle", "A tail of six numbers and a circle of three.", (-.6, 11.2, -1.75, 1.75), width=460)
W = [(1.35 * i, 0) for i in range(7)] + [(9.9, -1.1), (9.9, 1.1)]
def link(p, q, s): d = hypot(q[0] - p[0], q[1] - p[1]); u = ((q[0] - p[0]) / d, (q[1] - p[1]) / d); f.arrow((p[0] + .48 * u[0], p[1] + .48 * u[1]), (q[0] - .48 * u[0], q[1] - .48 * u[1]), s, 7)
for i, p in enumerate(W): put(f, p, str(C[i]))
for i in range(6): link(W[i], W[i + 1], "given")
for i, j in ((6, 7), (7, 8), (8, 6)): link(W[i], W[j], "key")
keep(f)

# the bug on the circle
J = {1: 2, 2: 4, 3: 4, 4: 1, 5: 1}; assert all(J[k] == (k + (1 if k % 2 else 2) - 1) % 5 + 1 for k in J)
f = Fig("bug", "Five points on a circle, numbered clockwise from 1 at the top; arrows lead from 5 to 1, from 1 to 2, from 2 to 4 and from 4 to 1", "The jumps from point $5$.", (-2.6, 2.6, -2.5, 2.7), width=230)
f.circle((0, 0), 2, "aux"); Pt = {k: at(2, 90 - 72 * (k - 1)) for k in J}
for k, p in Pt.items(): f.dot(p); put(f, at(2.42, 90 - 72 * (k - 1)), str(k))
for k, s in ((5, "given"), (1, "key"), (2, "key"), (4, "key")):
    p, q = Pt[k], Pt[J[k]]; d = hypot(q[0] - p[0], q[1] - p[1]); f.arrow((p[0] + .12 * (q[0] - p[0]) / d, p[1] + .12 * (q[1] - p[1]) / d), (q[0] - .14 * (q[0] - p[0]) / d, q[1] - .14 * (q[1] - p[1]) / d), s, 8)
keep(f)

# halves of a square
f = Fig("half", "A square of side 8 cut into a half, a quarter, an eighth and so on; all parts except the last small one are shaded", "The coloured parts are $\\frac12,\\frac14,\\frac18,\\dots$ of the square.", (-.2, 8.2, -.2, 8.2), width=230)
x, y, w, h, area = 0, 0, 8, 8, Q(0); lab = ["1/2", "1/4", "1/8", "1/16"]
for i in range(7):
    if i % 2 == 0: r = (x, y, w / 2, h); x += w / 2; w /= 2
    else: r = (x, y, w, h / 2); y += h / 2; h /= 2
    f.poly([(r[0], r[1]), (r[0] + r[2], r[1]), (r[0] + r[2], r[1] + r[3]), (r[0], r[1] + r[3])], "ff"); box(f, *r, "key"); area += Q(1, 2 ** (i + 1)); assert isclose(r[2] * r[3] / 64, 1 / 2 ** (i + 1))
    if i < 4: put(f, (r[0] + r[2] / 2, r[1] + r[3] / 2), lab[i])
assert area == 1 - Q(1, 128); box(f, 0, 0, 8, 8); keep(f)

# bouncing ball
hh = [40, 30, 22.5, 16.875]; assert all(isclose(b, .75 * a) for a, b in zip(hh, hh[1:]))
f = Fig("ball", "The way of the ball; it falls from 40, rises to 30 and falls, rises to 22.5 and falls, rises again", "The heights are $40,30,22.5,\\dots$ feet.", (-1.6, 9.6, -.5, 4.9), width=360)
k = .1; f.seg((-.8, 0), (9.3, 0)); f.arrow((0, 4), (0, .06), "key", 7); f.dot((0, 4), 5); put(f, (-.65, 2), "40"); X0 = 0
for i, v in enumerate(hh[1:], 1):
    wd = 2.6 * sqrt(v / 30); P = [(X0 + wd * j / 30, 4 * v * k * j / 30 * (1 - j / 30)) for j in range(31)]; path(f, P, "given"); f.seg((X0 + wd / 2, 0), (X0 + wd / 2, v * k), "aux"); put(f, (X0 + wd / 2, v * k + .4), str(v) if v != 16.875 else "…"); X0 += wd
keep(f)

# midpoint triangles
f = Fig("tri", "An equilateral triangle, the triangle of its midpoints, the triangle of the midpoints of that one, and one more", "The first four triangles.", (-.3, 8.3, -.4, 7.3), width=230)
P = [(0, 0), (8, 0), (4, 4 * sqrt(3))]; per = []
for i in range(4):
    per.append(sum(hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]) for j in range(3))); polygon(f, P, "given" if i % 2 == 0 else "key"); P = [((P[j][0] + P[j - 1][0]) / 2, (P[j][1] + P[j - 1][1]) / 2) for j in range(3)]
assert all(isclose(b, a / 2) for a, b in zip(per, per[1:])); keep(f)

# circles and squares
f = Fig("circ", "A square with its inscribed circle, in the circle a square standing on its corner, in it a circle, and so on", "The first three squares and circles.", (-4.3, 4.3, -4.3, 4.3), width=230)
r = 4
for i in range(3):
    polygon(f, [at(r * sqrt(2), 45 + 45 * i + 90 * j) for j in range(4)], "given"); f.circle((0, 0), r, "key"); r /= sqrt(2)
assert isclose(r * r, 2); keep(f)

# Sally's walk
D = [(0, 1), (1, 0), (0, -1), (-1, 0)]; P = [(0, 0)]; L = 4.0
for i in range(8): P.append((P[-1][0] + D[i % 4][0] * L, P[-1][1] + D[i % 4][1] * L)); L /= 2
E = (1.6, 3.2); assert hypot(P[-1][0] - E[0], P[-1][1] - E[1]) < .05 and isclose(hypot(*E), 8 * sqrt(5) / 5)
f = Fig("walk", "The way goes 4 up, 2 to the right, 1 down, one half to the left, one quarter up, and so on; it winds around one point; a dashed line joins the start with that point", "The way winds around the point that it approaches.", (-1, 3.2, -.6, 4.8), width=210)
path(f, P, "key"); f.seg((0, 0), E, "aux"); f.dot((0, 0)); put(f, (-.35, 2), "4"); put(f, (1, 4.3), "2"); put(f, (2.3, 3.5), "1"); keep(f)
done()
