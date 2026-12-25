#!/usr/bin/env python3
"""Figures for algebra-1/A1.8 (Inequalities, Absolute Value and Bounds): number lines, graphs of absolute values and parabolas, and regions in the plane; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_08.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.8", "algebra-1")
T = lambda v: str(v).replace("-", "−")
def path(f, P, s="given"):
    for p, q in zip(P, P[1:]): f.seg(p, q, s)
def curve(f, g, a, b, s="key", n=60): path(f, [(a + (b - a) * i / n, g(a + (b - a) * i / n)) for i in range(n + 1)], s)
def axes(f, x0, x1, y0, y1, d=.35, xn="x", yn="y"):
    f.arrow((x0, 0), (x1, 0), "given", 7); f.arrow((0, y0), (0, y1), "given", 7); put(f, (x1 - d * .4, -d * 1.3), xn); put(f, (-d * 1.3, y1 - d * .4), yn)
def ticks(f, X, Y, h=.08, ex=.42, ey=.42):
    for v in X: f.seg((v, -h), (v, h)); put(f, (v, -ex), T(v))
    for v in Y: f.seg((-h, v), (h, v)); put(f, (-ey, v), T(v))
def numline(f, y, x0, x1, N, h=.1, e=.5, labels=True, skip=()):
    f.arrow((x0, y), (x1, y), "given", 7)
    for v in N:
        if v not in skip: f.seg((v, y - h), (v, y + h))
        if labels: put(f, (v, y - e), T(v))
def end(f, x, y, closed, r=.13):
    f.dot((x, y), 4.2) if closed else f.circle((x, y), r, "key")
def part(f, y, a, b, ca, cb, r=.13):
    """the solutions between a and b on the line at height y; ca, cb say whether an end belongs"""
    f.seg((a + (0 if ca else r), y), (b - (0 if cb else r), y), "key"); end(f, a, y, ca, r); end(f, b, y, cb, r)

# opening: 6/x < 2
g = lambda x: 6 / x; assert g(3) == 2 and g(4) < 2 and g(2) > 2 and g(-1) < 2
f = Fig("open", "The two branches of y = 6/x and the horizontal line y = 2; they meet at (3, 2); the graph is below the line to the right of 3 and for all negative x", "The graph of $y=\\frac6x$ and the line $y=2$.", (-7.3, 8.3, -6.6, 6.9), width=330)
axes(f, -7, 8, -6.4, 6.7, d=.5)
curve(f, g, 1, 3, "given"); curve(f, g, 3, 7.6, "key"); curve(f, g, -6.7, -1, "key"); f.seg((-6.8, 2), (7.7, 2), "aux"); f.seg((3, 0), (3, 2), "aux"); f.dot((3, 2)); put(f, (3, -.65), "3"); put(f, (-5.6, 2.65), "y = 2"); keep(f)

# -5 <= 3 - 2x < 5
ok = lambda x: -5 <= 3 - 2 * x < 5; assert ok(4) and not ok(-1) and ok(-.99) and not ok(4.01)
f = Fig("line", "A number line; the part from −1 to 4 is marked, with an open circle at −1 and a full dot at 4", "The solutions $-1<x\\le4$.", (-3.6, 6.6, -.9, .5), width=380)
numline(f, 0, -3.3, 6.3, range(-3, 6), skip=(-1, 4)); part(f, 0, -1, 4, False, True); keep(f)

# three parabolas
A, B, C = (lambda x: x * x - 1), (lambda x: x * x), (lambda x: x * x + .8); assert A(1) == A(-1) == 0 and A(0) < 0 < C(0)
f = Fig("para", "Three upward parabolas over an axis: the first cuts it at r and s, the second touches it, the third stays above it", "$D>0$, $D=0$ and $D<0$. The sign is $-$ only below the axis.", (-2.3, 11.8, -1.8, 3.6), width=470)
for i, (h, t) in enumerate(((A, "D > 0"), (B, "D = 0"), (C, "D < 0"))):
    X = 4.7 * i; w = 1.5 if i else 1.9; f.arrow((X - 2.1, 0), (X + 2.2, 0), "given", 7); curve(f, lambda x: h(x - X), X - w, X + w); put(f, (X, -1.55), t)
f.dot((-1, 0)); f.dot((1, 0)); f.dot((4.7, 0)); put(f, (-1.4, -.4), "r"); put(f, (1.4, -.4), "s"); keep(f)

# |x - 3| < 2
assert all((abs(x / 10 - 3) < 2) == (1 < x / 10 < 5) for x in range(-50, 100))
f = Fig("dist", "A number line with the point 3; the points 1 and 5 have the distance 2 from it; the part between 1 and 5 is marked, both ends are open", "All numbers with a distance less than $2$ from $3$.", (-1.6, 7.6, -.9, 1.25), width=380)
numline(f, 0, -1.3, 7.3, range(-1, 7), skip=(1, 3, 5)); part(f, 0, 1, 5, False, False); f.dot((3, 0)); f.seg((3, .14), (3, .55), "aux"); f.seg((1, .2), (1, .55), "aux"); f.seg((5, .2), (5, .55), "aux")
f.arrow((3, .45), (1, .45), "given", 6); f.arrow((3, .45), (5, .45), "given", 6); put(f, (2, .85), "2"); put(f, (4, .85), "2"); keep(f)

# |x+2| = 2|x-2|
u, v = (lambda x: abs(x + 2)), (lambda x: 2 * abs(x - 2)); assert u(6) == v(6) == 8 and isclose(u(2 / 3), v(2 / 3))
f = Fig("vee", "The V-shaped graphs of |x+2| with its lowest point at −2 and of 2|x−2| with its lowest point at 2; they meet at x = 2/3 and at x = 6", "The graphs of $|x+2|$ and $2|x-2|$.", (-5.7, 8.4, -1, 10.3), width=330)
axes(f, -5.4, 8.1, -.8, 10, d=.5); path(f, [(-5, 3), (-2, 0), (7.3, 9.3)], "given"); path(f, [(-2.6, 9.2), (2, 0), (6.6, 9.2)], "key"); f.dot((6, 8)); f.dot((2 / 3, 8 / 3))
f.seg((6, 0), (6, 8), "aux"); f.seg((2 / 3, 0), (2 / 3, 8 / 3), "aux"); put(f, (6, -.65), "6"); put(f, (2, -.65), "2"); put(f, (-2, -.65), "−2"); put(f, (.75, -.65), "⅔"); keep(f)

# restricted parabola
q = lambda x: (x - 3) ** 2 + 1; assert q(5) == 5 and q(7) == 17 and q(3) == 1
f = Fig("restrict", "The parabola (x−3)² + 1; only the part from x = 5 to x = 7 is marked, it rises from the height 5 to the height 17; the vertex at x = 3 lies outside", "Only $5\\le x\\le7$ is allowed. The scale of the $y$-axis is smaller.", (-1.3, 9, -1, 7.5), width=320)
k = 1 / 3; axes(f, -.8, 8.7, -.6, 7.3, d=.4); curve(f, lambda x: q(x) * k, -.7, 5, "given"); curve(f, lambda x: q(x) * k, 5, 7); f.dot((5, 5 * k)); f.dot((7, 17 * k)); f.dot((3, k))
for x in (5, 7): f.seg((x, 0), (x, q(x) * k), "aux"); f.seg((0, q(x) * k), (x, q(x) * k), "aux")
f.seg((3, 0), (3, k), "aux")
for x in (3, 5, 7): put(f, (x, -.4), str(x))
put(f, (-.4, 5 * k), "5"); put(f, (-.6, 17 * k), "17"); keep(f)

# rectangles with the perimeter 20
f = Fig("rects", "Three rectangles with the perimeter 20: 8 by 2 with the area 16, 6 by 4 with the area 24, and 5 by 5 with the area 25", "Three rectangles with the same perimeter.", (-.8, 23.6, -1.7, 5.4), width=470)
X = 0
for w, h in ((8, 2), (6, 4), (5, 5)):
    assert 2 * (w + h) == 20; P = [(X, 0), (X + w, 0), (X + w, h), (X, h)]; f.poly(P, "ff"); polygon(f, P); put(f, (X + w / 2, h / 2), str(w * h)); put(f, (X + w / 2, -.8), str(w)); put(f, (X + w + .6, h / 2), str(h)); X += w + 2
keep(f)

# |x-1| + |x-4|
s = lambda x: abs(x - 1) + abs(x - 4); assert s(0) == s(5) == 5 and s(1) == s(2.5) == s(4) == 3
f = Fig("trough", "The graph of |x−1| + |x−4|: it falls to the height 3 at x = 1, is flat until x = 4 and then rises; the line y = 5 meets it at x = 0 and x = 5", "The graph of $|x-1|+|x-4|$ and the line $y=5$.", (-2.6, 7.4, -1, 8), width=310)
axes(f, -2.2, 7.1, -.7, 7.8, d=.42); path(f, [(-1.1, 7.2), (1, 3), (4, 3), (6.1, 7.2)], "key"); f.seg((-1.9, 5), (6.8, 5), "aux"); f.dot((0, 5)); f.dot((5, 5)); f.dot((1, 3)); f.dot((4, 3))
for x, t in ((1, 3), (4, 3), (5, 5)): f.seg((x, 0), (x, t), "aux"); put(f, (x, -.45), str(x))
f.seg((-.08, 3), (.08, 3)); put(f, (-.4, 3), "3"); put(f, (-.42, 4.55), "5"); keep(f)

# both / at least one
c1, c2 = (lambda x: -2 < x <= 2), (lambda x: 1 <= x < 4); Z = range(-9, 9); assert [x for x in Z if c1(x) and c2(x)] == [1, 2] and [x for x in Z if c1(x) or c2(x)] == [-1, 0, 1, 2, 3]
f = Fig("both", "Four number lines one below the other: −2 < x ≤ 2; 1 ≤ x < 4; both conditions, from 1 to 2 with both ends; at least one condition, from −2 to 4 without the ends", "The two conditions, then both, then at least one.", (-9.2, 5.8, -4.6, .7), width=460)
for y, a, b, ca, cb, t in ((0, -2, 2, False, True, "first"), (-1.2, 1, 4, True, False, "second"), (-2.4, 1, 2, True, True, "both"), (-3.6, -2, 4, False, False, "at least one")):
    numline(f, y, -3.6, 5.5, range(-3, 6), labels=y == -3.6, e=.55, skip=(a, b)); part(f, y, a, b, ca, cb); put(f, (-6.5, y), t)
keep(f)

# 1982 AHSME 19
w = lambda x: abs(x - 2) + abs(x - 4) - abs(2 * x - 6); assert [w(x) for x in (2, 3, 4, 6, 8)] == [0, 2, 0, 0, 0]
f = Fig("piece", "The graph of f from 2 to 8: it rises from (2, 0) to (3, 2), falls to (4, 0) and stays on the axis until 8", "The graph of $f$ for $2\\le x\\le8$.", (-1, 9.4, -.9, 3.2), width=350)
axes(f, -.6, 9.1, -.5, 3, d=.38); path(f, [(2, 0), (3, 2), (4, 0), (8, 0)], "key"); [f.dot(p) for p in ((2, 0), (3, 2), (4, 0), (8, 0))]; f.seg((0, 2), (3, 2), "aux"); f.seg((3, 0), (3, 2), "aux")
for x in (2, 3, 4, 8): put(f, (x, -.42), str(x))
put(f, (-.38, 2), "2"); keep(f)

# half-plane
L = lambda x, y: 3 * x + 4 * y; assert L(4, 0) == L(0, 3) == 12 and L(4, 3) == 24
f = Fig("half", "The dashed line 3x + 4y = 12 through (4, 0) and (0, 3); the side with the origin is shaded; the point (4, 3) lies on the other side", "The half-plane $3x+4y<12$. The dashed line does not belong to it.", (-3.5, 6.7, -2.9, 5.9), width=310)
f.poly([(-3, 5.25), (-3, -2.5), (6, -2.5), (6, -1.5)], "ff"); axes(f, -3.2, 6.4, -2.7, 5.7); f.seg((-3, 5.25), (6, -1.5), "aux"); f.dot((4, 3)); f.dot((0, 0)); put(f, (4, 3.55), "(4, 3)"); put(f, (.5, -.5), "0"); put(f, (4.3, .45), "4"); put(f, (.4, 3.3), "3"); keep(f)

# 2007 Columbus 7
Pg = [(0, 0), (5, 0), (2.5, 5), (0, 8)]; assert all(6 * x + 5 * y <= 40 and 2 * x + y <= 10 for x, y in Pg) and [240 * x + 160 * y for x, y in Pg] == [0, 1200, 1400, 1280]
f = Fig("poly", "The region with the corners (0, 0), (5, 0), (2.5, 5) and (0, 8), bounded by the axes and the lines 2x + y = 10 and 6x + 5y = 40", "The region with its four corners.", (-1.6, 8.9, -1.2, 11.2), width=300)
f.poly(Pg, "ff"); axes(f, -.6, 8.6, -.6, 11, d=.5); f.seg((-.3, 10.6), (5.3, -.6), "aux"); f.seg((-.5, 8.6), (7.2, -.64), "aux"); polygon(f, Pg, "key")
for p in Pg: f.dot(p)
put(f, (3.9, 5.35), "(2.5, 5)"); put(f, (4.55, -.6), "5"); put(f, (-.55, 7.75), "8"); put(f, (7.1, 1.1), "20/3"); put(f, (.75, 10.2), "10"); keep(f)

# the mill
Mg = [(0, 0), (6, 0), (4.5, 1.5), (0, 4.2)]; pts = [(x, y) for x in range(7) for y in range(5) if x + y <= 6 and 3 * x + 5 * y <= 21]; assert max(pts, key=lambda p: 50 * p[0] + 80 * p[1]) == (2, 3) and [50 * x + 80 * y for x, y in Mg] == [0, 300, 345, 336]
f = Fig("mill", "The region with the corners (0, 0), (6, 0), (4.5, 1.5) and (0, 4.2) and its integer points; the point (2, 3) is circled", "The region, its integer points, and the point $(2,3)$.", (-1, 7.7, -1, 5.6), width=360)
f.poly(Mg, "ff"); axes(f, -.5, 7.4, -.5, 5.4); polygon(f, Mg, "key")
for p in pts: f.dot(p, 2.4)
f.circle((2, 3), .2, "key2"); f.dot((4.5, 1.5)); put(f, (5.75, 1.9), "(4.5, 1.5)"); put(f, (2.9, 3.35), "(2, 3)"); put(f, (6.05, -.45), "6"); put(f, (-.55, 4.2), "4.2"); keep(f)

# |x| + |y| <= 3
D = [(3, 0), (0, 3), (-3, 0), (0, -3)]; assert isclose(area(D), 18)
f = Fig("diamond", "The region |x| + |y| ≤ 3, a square with the corners (3, 0), (0, 3), (−3, 0) and (0, −3)", "The region $|x|+|y|\\le3$.", (-4.6, 5, -4.5, 4.9), width=280)
f.poly(D, "ff"); axes(f, -4.3, 4.7, -4.2, 4.7); polygon(f, D, "key"); [f.dot(p) for p in D]; put(f, (3.35, -.45), "3"); put(f, (-3.45, -.45), "−3"); put(f, (.45, 3.3), "3"); put(f, (.6, -3.35), "−3"); keep(f)

# |x+y| + |y| = 4
E = [(4, 0), (-4, 4), (-4, 0), (4, -4)]; assert isclose(area(E), 32) and all(abs(x + y) + abs(y) == 4 for x, y in E + [(0, 2), (-4, 2), (0, -2), (4, -2)])
f = Fig("slant", "The region |x+y| + |y| ≤ 4, a parallelogram with the corners (4, 0), (−4, 4), (−4, 0) and (4, −4)", "The region with its four corners.", (-7.3, 7.3, -5.6, 5.8), width=330)
f.poly(E, "ff"); axes(f, -6.6, 7, -5.2, 5.6, d=.45); polygon(f, E, "key"); [f.dot(p) for p in E]; put(f, (5.1, .75), "(4, 0)"); put(f, (-5.5, 4.75), "(−4, 4)"); put(f, (-5.5, -.7), "(−4, 0)"); put(f, (5.7, -4.55), "(4, −4)"); keep(f)

# Utah 2012
W = [(1, 0), (1, 2), (2, 1)]; assert [-2 * x + 3 * y for x, y in W] == [-2, 4, -1] and W[1][1] == 3 - 1 and W[2] == (2, 2 - 1)
f = Fig("tri", "The triangle with the corners (1, 0), (1, 2) and (2, 1)", "The region $R$.", (-.8, 4, -1, 3.6), width=260)
f.poly(W, "ff"); axes(f, -.5, 3.8, -.7, 3.4, d=.25); f.seg((1, -.5), (1, 3), "aux"); f.seg((.3, 2.7), (3.4, -.4), "aux"); f.seg((.4, -.6), (3.2, 2.2), "aux"); polygon(f, W, "key"); [f.dot(p) for p in W]
put(f, (1.6, -.3), "(1, 0)"); put(f, (1.7, 2.3), "(1, 2)"); put(f, (2.8, 1), "(2, 1)"); keep(f)

# 2 |x-y| + |y| <= 2
G = [(1, 0), (2, 2), (-1, 0), (-2, -2)]; assert isclose(area(G), 4) and all(2 * abs(x - y) + abs(y) == 2 for x, y in G + [(1.5, 1), (.5, 1)])
f = Fig("par", "The parallelogram with the corners (1, 0), (2, 2), (−1, 0) and (−2, −2)", "The region $2|x-y|+|y|\\le2$.", (-3.8, 3.7, -3, 3.3), width=270)
f.poly(G, "ff"); axes(f, -3, 3.4, -2.7, 3.1, d=.3); polygon(f, G, "key"); [f.dot(p) for p in G]; put(f, (1.85, -.42), "(1, 0)"); put(f, (-2, .42), "(−1, 0)"); put(f, (2.6, 2.5), "(2, 2)"); put(f, (-2.75, -2.4), "(−2, −2)"); keep(f)

# |x| + |y| + |x+y| <= 1000, drawn in units of 100
H = [(5, 0), (0, 5), (-5, 5), (-5, 0), (0, -5), (5, -5)]; assert isclose(area(H) * 10000, 750000) and all(abs(x) + abs(y) + abs(x + y) == 10 for x, y in H + [(2, 3), (-3, 5), (5, -2)])
f = Fig("hex", "A hexagon with the corners (500, 0), (0, 500), (−500, 500), (−500, 0), (0, −500) and (500, −500): two squares and two right triangles", "Two triangles and two squares.", (-7.6, 7.8, -7, 7.2), width=310)
f.poly(H, "ff"); axes(f, -7, 7.4, -6.6, 7, d=.5); polygon(f, H, "key"); [f.dot(p) for p in H]; put(f, (6.2, .75), "500"); put(f, (1.2, 5.7), "500"); put(f, (-6.3, -.8), "−500"); put(f, (-1.5, -5.8), "−500"); keep(f)

# 2013 Lehigh 10
assert all(abs(y) == abs(x) + x for x, y in ((-1, 0), (-.5, 0), (.5, 1), (.5, -1), (.25, .5)))
f = Fig("segs", "Three segments that meet at the origin: one to (−1, 0), one to (1/2, 1) and one to (1/2, −1), inside the square with |x| ≤ 1 and |y| ≤ 1", "The three segments inside the square.", (-1.7, 1.9, -1.45, 1.7), width=260)
polygon(f, [(-1, -1), (1, -1), (1, 1), (-1, 1)], "aux"); axes(f, -1.5, 1.7, -1.35, 1.5, d=.13); f.seg((-1, 0), (0, 0), "key"); f.seg((0, 0), (.5, 1), "key"); f.seg((0, 0), (.5, -1), "key"); put(f, (-1.22, .16), "−1"); put(f, (1.14, .16), "1"); put(f, (.5, 1.2), "½"); keep(f)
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
def dia(name, title, cap, a, b, c=(0, 0), la="", lb="", box=None, extra=(), pts=None):
    m = 1.35; bx_ = box or (-a * m, a * m, -b * m, b * m); q = [(c[0] + a, c[1]), (c[0], c[1] + b), (c[0] - a, c[1]), (c[0], c[1] - b)]
    return plot(name, title, cap, bx_, (q + q[:1], "key"), *extra, fill=[q], sy=1, tags=[((a, 0), la, -45), ((0, b), lb, 45)] if la else [], pts=pts)
P = {"A": (0, 0), "B": (0, -1.25), "C": (2.5, -1.25), "D": (2.5, 0), "~l": (-.5, 0), "~r": (3, 0)}
keep(draw("p-18s", "The side of the house at the top; three sides of the run below it, x, 100 - 2x and x", "The run needs a fence on three sides.", P, given="~l-~r", key="A-B-C-D", lens="AB=x; BC=100 − 2x; CD=x", names={k: "" for k in P}, hide=" ".join(P), text=[((1.25, .22), "house")]))
P = {"A": (-3, 3), "B": (-3, 0), "C": (3, 0), "D": (3, 3)}
keep(draw("p-18j", "The cross-section of the gutter: a bottom of 12 - 2d and two upright edges of height d", "The cross-section of the gutter.", P, key="ABCD", lens="AB=d; BC=12 − 2d; CD=d", hide="A B C D"))
h_ = lambda x: 3 + abs(x - 4) + 2 * abs(x - 6)
keep(plot("p-16u", "The graph of 3 + |x-4| + 2|x-6|, bent at 4 and 6, and the line 19 - 3x, which agrees with it from 2 to 4 and passes through (7, -2)", "The line $h$ (blue) agrees with the bent graph (black) only from $2$ to $4$. At $7$ the line has the height $-2$.", (-.5, 8.5, -4, 16), ([(x / 20, h_(x / 20)) for x in range(-10, 171)], "given"), (lambda x: 19 - 3 * x, "key"), pts={(2, 13): None, (4, 7): None, (7, -2): ("(7, −2)", 200)}))
keep(dia("ex-08a", "The rhombus 3|u| + 2|v| <= 3 with the corners (1, 0) and (0, 1.5)", "The region, moved to the origin.", 1, 1.5, la="1", lb="1.5"))
keep(dia("p-06u", "A rhombus with corners at 4 and -4 on the x-axis and 6 and -6 on the y-axis", "The diamond $D$.", 4, 6, la="4", lb="6"))
keep(dia("p-14u", "A square with its corners 10 to the right, above, to the left and below the center (3, 6)", "The region with the center $(3,6)$.", 10, 10, c=(3, 6), box=(-9, 15, -6, 18), pts={(3, 6): ("(3, 6)", 45)}))
keep(dia("p-05a", "A rhombus with corners at 4 and -4 on the x-axis and 3 and -3 on the y-axis", "The corners are $(\\pm4,0)$ and $(0,\\pm3)$.", 4, 3, la="4", lb="3"))
Q2 = [(2, 0), (0, 2), (-2, 0), (0, -2)]; Q1 = [(1, 0), (0, 1), (-1, 0), (0, -1)]
keep(plot("p-12l", "Two squares around the origin with corners on the axes at distances 2 and 1; the region between them is shaded", "The region between the two squares.", (-2.7, 2.7, -2.7, 2.7), (Q2 + Q2[:1], "key"), (Q1 + Q1[:1], "key"), fill=[Q2 + Q2[:1] + Q1[:1] + Q1[::-1]], sy=1, tags=[((2, 0), "2", -45), ((1, 0), "1", -45)]))
Q8 = [(8, 8), (-8, 8), (-8, -8), (8, -8)]
keep(plot("p-24s", "The square with corners (8, 8), (-8, 8), (-8, -8), (8, -8) and the lines y = x and y = -x", "The larger one of $|x|$ and $|y|$ is $8$.", (-11, 11, -11, 11), (Q8 + Q8[:1], "key"), (lambda x: x, "aux"), (lambda x: -x, "aux"), sy=1, tags=[((8, 0), "8", -45), ((0, 8), "8", 45)]))
# ---- end of the figure pass ----
done()
