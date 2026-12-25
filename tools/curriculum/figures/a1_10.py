#!/usr/bin/env python3
"""Figures for algebra-1/A1.10 (Polynomial Structure and Algebraic Synthesis): a multiplication table, simple and double roots, lines that meet cubic graphs, a hidden block, and a divided square; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_10.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.10", "algebra-1")
T = lambda v: str(v).replace("-", "−")
def path(f, P, s="given"):
    for p, q in zip(P, P[1:]): f.seg(p, q, s)
def curve(f, fn, a, b, s="key", n=90, sx=1, sy=1): path(f, [((a + (b - a) * i / n) * sx, fn(a + (b - a) * i / n) * sy) for i in range(n + 1)], s)
def axes(f, x0, x1, y0, y1): f.arrow((x0, 0), (x1, 0), "given", 6); f.arrow((0, y0), (0, y1), "given", 6)
def tick(f, x, lab=None, dy=-.45): f.seg((x, -.09), (x, .09), "given"); put(f, (x, dy), T(lab if lab is not None else x))
def end(f, p, s, dx=.45, dy=0): put(f, (p[0] + dx, p[1] + dy), s)

# (2x^2 - x + 3)(x + 4)
A, B = [2, -1, 3], [1, 4]; C = [0] * 4
for i, a in enumerate(A):
    for j, b in enumerate(B): C[i + j] += a * b
assert C == [2, 7, -1, 12]
f = Fig("box", "A table with the columns 2x², −x, 3 and the rows x, 4; its entries are 2x³, −x², 3x and 8x², −4x, 12", "The product $(2x^2-x+3)(x+4)$ as a table.", (-1.3, 6.2, -.2, 3.1), width=300)
f.poly([(2, 1), (4, 1), (4, 2), (2, 2)], "ff"); f.poly([(0, 0), (2, 0), (2, 1), (0, 1)], "ff")
for x in (0, 2, 4, 6): f.seg((x, 0), (x, 2), "given")
for y in (0, 1, 2): f.seg((0, y), (6, y), "given")
for i, s in enumerate(("2x²", "−x", "3")): put(f, (2 * i + 1, 2.5), s)
for j, s in enumerate(("x", "4")): put(f, (-.6, 1.5 - j), s)
for j, row in enumerate((("2x³", "−x²", "3x"), ("8x²", "−4x", "12"))):
    for i, s in enumerate(row): put(f, (2 * i + 1, 1.5 - j), s)
keep(f)

# simple and double roots
f = Fig("cubic", "Two graphs of degree 3; the left one crosses the axis at −1, 1 and 2; the right one crosses it at −1 and only touches it at 2", "Left: $(x+1)(x-1)(x-2)$. Right: $(x+1)(x-2)^2$.", (-2.2, 11.2, -2.6, 5), width=440)
g1, g2 = (lambda x: (x + 1) * (x - 1) * (x - 2)), (lambda x: (x + 1) * (x - 2) ** 2); assert g1(-.99) > 0 > g1(-1.01) and g1(1.5) < 0 < g1(2.1) and g2(1.9) > 0 < g2(2.1)
for k, (g, R, lo, hi) in enumerate(((g1, (-1, 1, 2), -1.32, 2.78), (g2, (-1, 2), -1.22, 3.02))):
    X = 7.2 * k; f.arrow((X - 2.0, 0), (X + 3.7, 0), "given", 6); f.arrow((X, -2.3), (X, 4.7), "given", 6)
    path(f, [(X + lo + (hi - lo) * i / 90, g(lo + (hi - lo) * i / 90)) for i in range(91)], "key")
    for r in R: f.dot((X + r, 0)); put(f, (X + r + (-.62 if r == -1 else .38 if r == 2 and not k else 0), -.55), T(r))
keep(f)

# line and cubic
f = Fig("line", "The graph of x³ − 3x and the line y = x; they meet at x = −2, 0 and 2", "The curve $y=x^3-3x$ and the line $y=x$", (-3.3, 3.4, -3.3, 3.3), width=230)
assert all(x ** 3 - 3 * x == x for x in (-2, 0, 2)); axes(f, -3.1, 3.1, -3, 3); curve(f, lambda x: x ** 3 - 3 * x, -2.12, 2.12); f.seg((-2.8, -2.8), (2.8, 2.8), "given")
for x in (-2, 0, 2): f.dot((x, x)); f.seg((x, 0), (x, x), "aux")
put(f, (-2.5, .45), "−2"); put(f, (2, -.5), "2"); keep(f)

# hidden block
f = Fig("block", "The parabola t = x² + x with the horizontal lines t = 1 and t = 4; each line meets it twice", "The parabola $t=x^2+x$ with the lines $t=1$ and $t=4$", (-4, 3.7, -1, 5.8), width=260)
h = lambda x: x * x + x; axes(f, -3.6, 3.1, -.8, 5.5); curve(f, h, -2.85, 1.85)
for t in (1, 4):
    r = [(-1 - sqrt(1 + 4 * t)) / 2, (-1 + sqrt(1 + 4 * t)) / 2]; assert all(isclose(h(x), t) for x in r); f.seg((-3.3, t), (2.6, t), "given"); put(f, (2.95, t), str(t))
    for x in r: f.dot((x, t))
keep(f)

# the square of 2013 AIME I 3
x = (1 + sqrt(1 - 4 / 20)) / 2; y = 1 - x; assert isclose(x * x + y * y, .9); W = 5; k = .68
f = Fig("square", "The square ABCD is cut by a line through E parallel to BC and a line through F parallel to AB into two shaded squares and two rectangles", "Here $AE=x$ and $EB=y$. (The drawing is not to scale.)", (-.7, 5.7, -.9, 5.6), width=230)
e = k * W; f.poly([(0, W - e), (e, W - e), (e, W), (0, W)], "ff"); f.poly([(e, 0), (W, 0), (W, W - e), (e, W - e)], "ff")
polygon(f, [(0, 0), (W, 0), (W, W), (0, W)], "given"); f.seg((e, 0), (e, W), "key"); f.seg((0, W - e), (W, W - e), "key")
for p, s in (((-.35, -.3), "A"), ((W + .35, -.3), "B"), ((W + .35, W + .3), "C"), ((-.35, W + .3), "D"), ((e, -.4), "E"), ((W + .4, W - e), "F")): put(f, p, s)
put(f, (e / 2, W - e / 2), "x²"); put(f, ((e + W) / 2, (W - e) / 2), "y²"); put(f, (e / 2, -.4), "x"); put(f, ((e + W) / 2 + .05, -.4), "y"); keep(f)

# |x^2 - 4x| = 3
f = Fig("abs", "The graph of the absolute value of x² − 4x, which touches the axis at 0 and 4 and has the height 4 at x = 2; the line y = 3 meets it at four points", "The graph of $|x^2-4x|$ and the line $y=3$", (-1.8, 6.1, -.9, 5.9), width=270)
h = lambda x: abs(x * x - 4 * x); R = [2 - sqrt(7), 1, 3, 2 + sqrt(7)]; assert all(isclose(h(x), 3) for x in R) and h(2) == 4
axes(f, -1.5, 5.7, -.6, 5.6); curve(f, h, -1.02, 5.02, n=151); f.seg((-1.4, 3), (5.4, 3), "given"); put(f, (5.75, 3), "3")
for x in R: f.dot((x, 3))
for x in (1, 2, 3, 4): tick(f, x)
keep(f)

# y = x^2 + 2/x and y = 2x + 1
f = Fig("rat", "The graph of x² + 2/x, which has two parts, and the line y = 2x + 1; they meet at x = −1, 1 and 2", "The curve $y=x^2+\\frac2x$ and the line $y=2x+1$", (-3.2, 3.6, -3.4, 7), width=230)
h = lambda x: x * x + 2 / x; k = 2 / 3; assert all(isclose(h(x), 2 * x + 1) for x in (-1, 1, 2)); axes(f, -3, 3.2, -3.2, 6.7)
curve(f, h, -2.8, -.42, n=100, sy=k); curve(f, h, .22, 2.9, n=140, sy=k); f.seg((-2.4, -3.8 * k), (2.9, 6.8 * k), "given")
for x in (-1, 1, 2): f.dot((x, k * h(x))); f.seg((x, 0), (x, k * h(x)), "aux"); put(f, (x + (.5 if x < 0 else 0), .45 if x < 0 else -.45), T(x))
keep(f)

# x^3 - 3x = k
f = Fig("dbl", "The graph of x³ − 3x with the lines y = 2 and y = −2; the first touches it at −1 and crosses it at 2, the second touches it at 1 and crosses it at −2", "The graph of $x^3-3x$ with the lines $y=2$ and $y=-2$", (-3.2, 3.4, -3.2, 3.2), width=230)
h = lambda x: x ** 3 - 3 * x; assert h(-1) == h(2) == 2 and h(1) == h(-2) == -2; axes(f, -3, 3, -3, 3); curve(f, h, -2.12, 2.12)
for v in (2, -2): f.seg((-2.7, v), (2.6, v), "given"); put(f, (3.15, v), T(v))
for x in (-2, -1, 1, 2): f.dot((x, h(x)))
keep(f)

# y^2 = x(x+1)(2x+1)/6 and the line through (1/2, 1/2) and (1, -1)
G = lambda x: x * (x + 1) * (2 * x + 1) / 6; assert G(.5) == .25 and G(1) == 1 and G(24) == 4900 and isclose((-70 - .5) / 23.5, -3)
f = Fig("curve", "The right part of the curve, symmetric to the x-axis, with the points at x = 1/2 above the axis and x = 1 below it, and the line through them", "The start of the curve. The line goes on down to $(24,-70)$.", (-.8, 4.6, -3.4, 3.4), width=210)
u = 2.2; f.arrow((-.5, 0), (4.3, 0), "given", 6); f.arrow((0, -3.2), (0, 3.2), "given", 6)
for s in (1, -1): path(f, [(u * (1.5 * (i / 90) ** 2), s * u * .85 * sqrt(G(1.5 * (i / 90) ** 2))) for i in range(91)], "key")
L = lambda x: 2 - 3 * x; f.seg((u * .1, u * .85 * L(.1)), (u * 1.2, u * .85 * L(1.2)), "given")
for x, s in ((.5, "½"), (1, "1")): f.dot((u * x, u * .85 * L(x))); f.seg((u * x, 0), (u * x, u * .85 * L(x)), "aux")
put(f, (u * .5, -.42), "½"); put(f, (u, .42), "1"); keep(f)
done()
