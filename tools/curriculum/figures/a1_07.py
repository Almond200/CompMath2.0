#!/usr/bin/env python3
"""Figures for algebra-1/A1.7 (Rational Expressions and Rational Equations): a line with a hole, y = 1/x, a moved hyperbola, hole against asymptote, x + 1/x, a hyperbola to identify, a sketch from asymptotes, a line through the centre, lines y = c - x, and 1/x with a parabola; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_07.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.7", "algebra-1")
def path(f, P, s="given"):
    for p, q in zip(P, P[1:]): f.seg(p, q, s)
def curve(f, g, a, b, s="key", sx=1, sy=1, n=60): path(f, [((a + (b - a) * i / n) * sx, g(a + (b - a) * i / n) * sy) for i in range(n + 1)], s)
def hyp(f, a, h, k, R, s="key", n=50):
    """the graph of a/(x-h)+k inside the rectangle R = (x0, x1, y0, y1); points spaced evenly in log|x-h|"""
    x0, x1, y0, y1 = R
    for sg in (1, -1):
        far = (x1 - h) if sg > 0 else (h - x0); top = (y1 - k) if a * sg > 0 else (k - y0); near = abs(a) / top; assert 0 < near < far
        path(f, [(h + sg * near * (far / near) ** (i / n), k + a / (sg * near * (far / near) ** (i / n))) for i in range(n + 1)], s)
def axes(f, x0, x1, y0, y1, xn="x", yn="y", d=.35):
    f.arrow((x0, 0), (x1, 0), "given", 7); f.arrow((0, y0), (0, y1), "given", 7); put(f, (x1 - d * .4, -d * 1.3), xn); put(f, (-d * 1.3, y1 - d * .4), yn)
def ticks(f, X, Y, h=.08, ex=.42, ey=.42, skip=()):
    for v in X:
        f.seg((v, -h), (v, h))
        if v not in skip: put(f, (v, -ex), str(v).replace("-", "−"))
    for v in Y:
        f.seg((-h, v), (h, v))
        if v not in skip: put(f, (-ey, v), str(v).replace("-", "−"))
def hole(f, p, r=.12): f.circle(p, r, "key")

# opening
g = lambda x: (x * x - 4) / (x - 2); assert g(3) == 5 and isclose(g(1.999999), 4, abs_tol=1e-5)
f = Fig("gap", "The line y = x + 2 with an open circle at (2, 4); the height 5 is reached at the point (3, 5), the height 4 only at the hole", "The graph of $\\frac{x^2-4}{x-2}$. The point $(2,4)$ is missing.", (-3.2, 5.6, -1, 7), width=300)
axes(f, -3, 5.4, -.7, 6.8); f.seg((-2.6, -.6), (1.915, 3.915), "key"); f.seg((2.085, 4.085), (4.4, 6.4), "key"); hole(f, (2, 4)); f.dot((3, 5))
f.seg((0, 5), (3, 5), "aux"); f.seg((3, 0), (3, 5), "aux"); f.seg((0, 4), (1.88, 4), "aux"); f.seg((2, 0), (2, 3.88), "aux"); ticks(f, (2, 3), (4, 5)); put(f, (4.25, 4.6), "(3, 5)"); keep(f)

# y = 1/x
f = Fig("inv", "The two branches of y = 1/x, one with positive and one with negative coordinates, and the dashed line y = x; marked points (1, 1), (2, 1/2), (1/2, 2) and (−1, −1)", "The hyperbola $y=\\frac1x$ and the line $y=x$.", (-4.5, 4.9, -4.5, 4.7), width=320)
axes(f, -4.3, 4.6, -4.3, 4.5); hyp(f, 1, 0, 0, (-4.1, 4.2, -4.1, 4.2)); f.seg((-3.2, -3.2), (3.4, 3.4), "aux")
for p in ((1, 1), (2, .5), (.5, 2), (-1, -1)): assert p[0] * p[1] == 1; f.dot(p)
put(f, (2.35, 1.3), "(1, 1)"); put(f, (-2.75, -1.3), "(−1, −1)"); put(f, (4, 2.55), "y = x"); keep(f)

# 2 + 3/(x-1)
h = lambda x: (2 * x + 1) / (x - 1); assert all(isclose(h(x), 2 + 3 / (x - 1)) for x in (-3, -.5, 0, 2, 4)) and h(0) == -1 and h(-.5) == 0 and h(4) == 3
f = Fig("move", "The graph of (2x+1)/(x−1) with dashed asymptotes x = 1 and y = 2; one branch lies above and to the right of their crossing, the other below and to the left; it passes through (0, −1), (−1/2, 0), (2, 5), (4, 3)", "The graph of $y=\\frac{2x+1}{x-1}$ with the asymptotes $x=1$ and $y=2$.", (-5.4, 7.6, -4.7, 8.3), width=330)
axes(f, -5.1, 7.3, -4.5, 8.1, d=.45); hyp(f, 3, 1, 2, (-4.8, 7, -4.2, 7.6)); f.seg((1, -4.4), (1, 7.9), "aux"); f.seg((-5, 2), (7.1, 2), "aux")
for p in ((0, -1), (-.5, 0), (2, 5), (4, 3)): f.dot(p)
put(f, (3.35, 5.5), "(2, 5)"); put(f, (5.3, 3.85), "(4, 3)"); put(f, (-1.8, -1.6), "(0, −1)"); put(f, (2.4, -3.6), "x = 1"); put(f, (-3.9, 2.7), "y = 2"); keep(f)

# hole or asymptote
f = Fig("hole", "Left: the line y = x + 1 with an open circle at (1, 2). Right: the two branches of (x+1)/(x−1) with the dashed vertical line x = 1", "Left: $\\frac{x^2-1}{x-1}$ has a hole at $(1,2)$. Right: $\\frac{x^2-1}{(x-1)^2}$ has the asymptote $x=1$.", (-3.3, 13.6, -4.2, 5.6), width=440)
axes(f, -3, 4, -3.4, 5.3, d=.45); f.seg((-2.9, -1.9), (.89, 1.89), "key"); f.seg((1.11, 2.11), (3.4, 4.4), "key"); hole(f, (1, 2), .15); f.seg((0, 2), (.85, 2), "aux"); f.seg((1, 0), (1, 1.85), "aux"); put(f, (1, -.6), "1"); put(f, (-.45, 2.1), "2")
X0 = 8.6; f.arrow((5.3, 0), (13.3, 0), "given", 7); f.arrow((X0, -3.4), (X0, 5.3), "given", 7); put(f, (13.1, -.6), "x"); put(f, (X0 - .6, 5.1), "y")
assert all(isclose((x + 1) / (x - 1), 1 + 2 / (x - 1)) for x in (-2, 0, 3)); hyp(f, 2, X0 + 1, 1, (5.5, 13, -3.2, 5)); f.seg((X0 + 1, -3.4), (X0 + 1, 5.2), "aux"); put(f, (X0 + 1.4, -.6), "1"); keep(f)

# x + 1/x
s = lambda x: x + 1 / x; assert s(1) == 2 and s(-1) == -2 and s(2) == s(.5) == 2.5
f = Fig("sum", "The graph of x + 1/x: the right branch has its lowest point at (1, 2), the left branch its highest point at (−1, −2); both come close to the dashed line y = x", "The graph of $y=x+\\frac1x$ and the line $y=x$. No point has a height between $-2$ and $2$.", (-5.3, 5.7, -5.3, 5.7), width=330)
axes(f, -5.1, 5.4, -5.1, 5.5, d=.4)
for sg in (1, -1): path(f, [(sg * .22 * (4.6 / .22) ** (i / 70), s(sg * .22 * (4.6 / .22) ** (i / 70))) for i in range(71)], "key")
f.seg((-4.7, -4.7), (4.9, 4.9), "aux"); f.dot((1, 2)); f.dot((-1, -2)); put(f, (2.45, 1.1), "(1, 2)"); put(f, (-2.75, -1.2), "(−1, −2)"); put(f, (4.7, 3.2), "y = x"); keep(f)

# identify
m = lambda x: -3 / (x + 1) + 2; assert m(0) == -1 and m(2) == 1 and m(-4) == 3 and m(-2) == 5
f = Fig("match", "A hyperbola with dashed asymptotes x = −1 and y = 2; the right branch rises from below through (0, −1), the left branch rises towards the vertical asymptote", "The dashed asymptotes are $x=-1$ and $y=2$.", (-7.1, 6.3, -4.6, 7.9), width=330)
axes(f, -6.8, 6, -4.3, 7.7, d=.45); hyp(f, -3, -1, 2, (-6.5, 5.6, -4, 7.3)); f.seg((-1, -4.2), (-1, 7.5), "aux"); f.seg((-6.7, 2), (5.7, 2), "aux"); f.dot((0, -1)); put(f, (2, -1.35), "(0, −1)"); put(f, (-1.8, -.6), "−1"); put(f, (.4, 2.5), "2"); keep(f)

# from the asymptotes
e = lambda x: -4 / (x - 2) - 1; assert e(0) == 1 and e(-2) == 0 and e(4) == -3 and e(6) == -2
f = Fig("shape", "The hyperbola −4/(x−2) − 1 with dashed asymptotes x = 2 and y = −1 through (0, 1), (−2, 0), (4, −3) and (6, −2)", "The graph of $y=-\\frac4{x-2}-1$.", (-5.6, 9.6, -7.2, 5.8), width=350)
axes(f, -5.3, 9.3, -6.9, 5.6, d=.5); hyp(f, -4, 2, -1, (-5, 9, -6.6, 5)); f.seg((2, -6.8), (2, 5.3), "aux"); f.seg((-5.2, -1), (9.1, -1), "aux")
for p in ((0, 1), (-2, 0), (4, -3), (6, -2)): f.dot(p)
put(f, (-1.5, 2.2), "(0, 1)"); put(f, (-3.2, 1), "(−2, 0)"); put(f, (5.9, -4.1), "(4, −3)"); put(f, (8, -2.9), "(6, −2)"); keep(f)

# 2014 UMD 4
assert all((x - 3) * (y - 2) == 1 and y == x - 1 for x, y in ((4, 3), (2, 1)))
f = Fig("chord", "The hyperbola (x−3)(y−2) = 1 with dashed asymptotes and the line y = x − 1 through the centre (3, 2); they meet at (4, 3) and (2, 1)", "The line passes through $(3,2)$ and cuts both branches.", (-1.4, 7.3, -2.3, 6.4), width=310)
axes(f, -1, 7, -2, 6.2); hyp(f, 1, 3, 2, (-.6, 6.7, -1.7, 5.8)); f.seg((3, -1.8), (3, 6), "aux"); f.seg((-.8, 2), (6.8, 2), "aux"); f.seg((-.6, -1.6), (6.3, 5.3))
for p in ((4, 3), (2, 1), (3, 2)): f.dot(p)
put(f, (5.5, 3.35), "(4, 3)"); put(f, (.95, .95), "(2, 1)"); put(f, (4, 1.5), "(3, 2)"); keep(f)

# y = c - x and xy = 4
assert [c for c in range(-10, 11) if c * c - 16 < 0] == list(range(-3, 4))
f = Fig("pass", "The hyperbola y = 4/x and the parallel lines y = c − x for c = 4, 1 and −4; the lines for 4 and −4 touch it at (2, 2) and (−2, −2), the line for 1 passes between the branches", "The lines $y=c-x$ for $c=4$, $c=1$ and $c=-4$.", (-7, 7.4, -7, 7.2), width=320)
axes(f, -6.7, 7.1, -6.7, 6.9, d=.5); hyp(f, 4, 0, 0, (-6.3, 6.5, -6.3, 6.3))
for c, a, b in ((4, -1.7, 5.7), (1, -4.2, 5.2), (-4, -5.7, 1.7)): f.seg((a, c - a), (b, c - b), "given" if c != 1 else "aux")
f.dot((2, 2)); f.dot((-2, -2)); put(f, (-3.3, 5.9), "c = 4"); put(f, (-5.7, 5), "c = 1"); put(f, (3.4, -6), "c = −4"); keep(f)

# 1/x and 4 - x^2
q = lambda x: x ** 3 - 4 * x + 1
def zero(a, b):
    up = q(a) > 0; assert up != (q(b) > 0)
    for _ in range(60):
        c = (a + b) / 2
        if (q(c) > 0) == up: a = c
        else: b = c
    return a
Z = [zero(-3, -2), zero(.1, 1), zero(1, 2)]
f = Fig("three", "The hyperbola y = 1/x and the parabola y = 4 − x² meet in three points, one on the left and two on the right", "The graphs of $\\frac1x$ and $4-x^2$.", (-4.4, 4.8, -4.2, 5.8), width=320)
axes(f, -4.1, 4.5, -3.9, 5.6); hyp(f, 1, 0, 0, (-3.8, 4.1, -3.7, 5.2)); curve(f, lambda x: 4 - x * x, -2.75, 2.75, "given")
for x in Z: assert isclose(1 / x, 4 - x * x, abs_tol=1e-9); f.dot((x, 1 / x))
ticks(f, (-2, 2), (4,), skip=(-2, 2, 4)); put(f, (1.6, -.45), "2"); put(f, (-2.6, .45), "−2"); put(f, (-.4, 4.35), "4"); keep(f)
done()
