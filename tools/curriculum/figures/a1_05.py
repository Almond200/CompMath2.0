#!/usr/bin/env python3
"""Figures for algebra-1/A1.5 (Quadratic Equations): a rectangle around its middle, completing the square, a golden rectangle, two roots that meet, roots on an axis, a painting in its frame, an island and a drifting circle; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_05.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.5", "algebra-1")
def box(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]

# opening: 5+d and 5-d
d = 2; assert (5 + d) * (5 - d) == 25 - d * d == 21
f = Fig("rect", "A square with side 5 and a rectangle with sides 5 plus d and 5 minus d; the rectangle has lost a strip of height d at the top and gained a strip of width d on the right", "The square has the side $5$. The rectangle has the sides $5+d$ and $5-d$.", (-1.9, 7.5, -1.1, 5.9), width=330)
f.poly(box(0, 0, 7, 3), "ff"); polygon(f, box(0, 0, 7, 3), "key"); polygon(f, box(0, 0, 5, 5), "aux")
put(f, (3.5, -.5), "5 + d"); put(f, (-1, 1.5), "5 − d"); put(f, (2.5, 5.4), "5"); put(f, (5.4, 4), "d"); put(f, (6, 3.4), "d"); keep(f)

# A1.5.2: x^2 + 6x + 9
X = 3.4; assert isclose(X * X + 6 * X + 9, (X + 3) ** 2)
f = Fig("square", "A square with side x and two strips of width 3 at its right and top sides; together with a small square of area 9 in the corner they make a square with side x plus 3", "The parts $x^2$, $3x$ and $3x$ need the corner $9$ to become a full square.", (-1, 7, -.9, 7), width=300)
f.poly(box(0, 0, X, X), "ff"); f.poly(box(X, X, X + 3, X + 3), "ff2"); polygon(f, box(0, 0, X + 3, X + 3)); f.seg((X, 0), (X, X + 3)); f.seg((0, X), (X + 3, X))
put(f, (X / 2, X / 2), "x²"); put(f, (X + 1.5, X / 2), "3x"); put(f, (X / 2, X + 1.5), "3x"); put(f, (X + 1.5, X + 1.5), "9")
for q in (0, 1): put(f, (X / 2, -.45) if q else (-.45, X / 2), "x"); put(f, (X + 1.5, -.45) if q else (-.45, X + 1.5), "3")
keep(f)

# 2017 AMC 12B 8
t = (sqrt(5) - 1) / 2; l = 6; s = l * sqrt(t); assert isclose(s / l, l / sqrt(s * s + l * l))
f = Fig("golden", "A rectangle with the short side s, the long side l and the diagonal d", "The ratio $\\frac sl$ is the same as $\\frac ld$.", (-1, 6.8, -.9, 5.4), width=270)
f.poly(box(0, 0, l, s), "ff"); polygon(f, box(0, 0, l, s)); f.seg((0, 0), (l, s), "key"); put(f, (l / 2, -.45), "l"); put(f, (l + .4, s / 2), "s"); put(f, (2.7, s / 2 + .35), "d"); keep(f)

# A1.5.3: roots of x^2 - 4x + c
rows = [(0, 0, 4), (3, 1, 3), (4, 2, 2), (5, None, None)]
for c, r, u in rows: assert (16 - 4 * c < 0) if r is None else (r + u == 4 and r * u == c)
f = Fig("merge", "Four number lines from 0 to 4 for c = 0, 3, 4 and 5; the marked solutions are 0 and 4, then 1 and 3, then only 2, then none", "The real solutions of $x^2-4x+c=0$. They move together, meet at $2$ and disappear.", (-2.6, 5, -5.5, .9), width=330)
f.seg((2, .5), (2, -4.9), "aux")
for i, (c, r, u) in enumerate(rows):
    y = -1.5 * i; f.seg((-.6, y), (4.6, y)); put(f, (-1.7, y), f"c = {c}")
    for n in range(5): f.seg((n, y - .1), (n, y + .1))
    for v in {r, u} - {None}: f.dot((v, y))
for n in range(5): put(f, (n, -5.15), str(n))
keep(f)

# A1.5.6: roots around the middle
f = Fig("axis", "A number line with the roots r and s at equal distances from the middle point minus b over 2a", "The roots have the same distance from their middle $-\\frac b{2a}$.", (-5, 5, -1.7, 1.7), width=360)
f.seg((-4.7, 0), (4.7, 0))
for v, n in ((-3, "r"), (3, "s"), (0, "−b/(2a)")): f.dot((v, 0)); put(f, (v, -.7), n)
for g in (-1, 1): f.arrow((g * .15, .55), (g * 2.95, .55), "key", 7); put(f, (g * 1.5, 1.1), "√D/(2|a|)")
keep(f)

# 1968 AHSME 24
w = 3; W, H = 18 + 2 * w, 24 + 4 * w; assert W * H == 2 * 18 * 24 and 3 * W == 2 * H
f = Fig("frame", "A painting 18 by 24 inside a frame of width x at the sides and 2x at the top and bottom", "The painting with the frame. The wood is $2x$ wide at the top and bottom and $x$ at the sides.", (-3, 31, -5, 39), width=230)
f.poly(box(0, 0, W, H), "ff2"); polygon(f, box(0, 0, W, H)); f.poly(box(w, 2 * w, w + 18, 2 * w + 24), "ff"); polygon(f, box(w, 2 * w, w + 18, 2 * w + 24))
put(f, (W / 2, H / 2 + 9), "18"); put(f, (w + 3, H / 2), "24"); put(f, (W / 2, 3), "2x"); put(f, (W / 2, H - 3), "2x"); put(f, (1.5, H / 2), "x"); put(f, (W - 1.5, H / 2), "x"); keep(f)

# 2026 HMMT November Theme 6
t = sqrt(21) - 2; R = 2 * t; assert isclose((4 - t) ** 2 + 36, (R + 1) ** 2)
P, I = (t, 0), (4, 6); u = ((I[0] - t) / (R + 1), 6 / (R + 1)); T = (t + R * u[0], R * u[1])
f = Fig("island", "A small circle of radius 1 around the point (4, 6) and a large circle of radius 2t around the point (t, 0), touching it", "At the time $t$ every point inside the large circle can be reached. The circles just touch.", (-4, 9.4, -5.8, 7.8), width=330)
f.circle(P, R); f.circle(I, 1, "key"); f.seg(P, T, "key2"); f.seg(T, I, "key"); f.dot((0, 0)); f.dot(P); f.dot(I); f.seg((0, 0), P, "aux")
put(f, (-.6, -.6), "(0, 0)"); put(f, (t + .75, -.6), "(t, 0)"); put(f, (6.3, 6.3), "(4, 6)"); put(f, (t + R / 2 * u[0] + .6, R / 2 * u[1] - .1), "2t"); keep(f)
done()
