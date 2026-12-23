#!/usr/bin/env python3
"""Figures for the solutions of the Algebra I Review, from exact values; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_review.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("back", "algebra-1")
T = lambda v: str(v).replace("-", "−")
def curve(f, fn, a, b, k, s="key", n=100):
    P = [(a + (b - a) * i / n, k * fn(a + (b - a) * i / n)) for i in range(n + 1)]
    for p, q in zip(P, P[1:]): f.seg(p, q, s)

# the cubic with a simple and a double root
P = lambda x: 2 * (x + 1) * (x - 2) ** 2; k = .42; assert P(0) == P(3) == 8 and P(2) == P(-1) == 0
f = Fig("review-cubic", "A graph of degree 3 that crosses the axis at −1, touches it at 2, and has the height 8 at x = 0 and x = 3", "The graph of $2(x+1)(x-2)^2$ and the line $y=8$", (-2.4, 4.4, -1.6, 5), width=250)
f.arrow((-2.1, 0), (4, 0), "given", 6); f.arrow((0, -1.4), (0, 4.8), "given", 6); curve(f, P, -1.13, 3.15, k); f.seg((-1.5, 8 * k), (3.5, 8 * k), "given"); f.seg((3, 0), (3, 8 * k), "aux")
for x in (-1, 2, 0, 3): f.dot((x, k * P(x)))
put(f, (-1.35, -.45), "−1"); put(f, (2, -.45), "2"); put(f, (3, -.45), "3"); put(f, (3.8, 8 * k), "8"); keep(f)

# the machine (x - 1)^2 on -1 <= x <= 5
h = lambda x: (x - 1) ** 2; k = .3; assert h(-1) == 4 and h(5) == 16
f = Fig("review-machine", "The part of the parabola (x − 1)² from x = −1 to x = 5, with the line at height 4", "For $0<k\\le4$ a horizontal line meets the graph twice.", (-2.4, 6.3, -.9, 5.5), width=270)
f.arrow((-2, 0), (6, 0), "given", 6); f.arrow((0, -.6), (0, 5.3), "given", 6); curve(f, h, -1, 5, k); f.seg((-1.6, 4 * k), (4.6, 4 * k), "aux"); f.seg((-1, 0), (-1, 4 * k), "aux"); f.seg((5, 0), (5, 16 * k), "aux")
for x in (-1, 5, 3, 1): f.dot((x, k * h(x)))
put(f, (-1, -.45), "−1"); put(f, (1, -.45), "1"); put(f, (5, -.45), "5"); put(f, (-1.9, 4 * k), "4"); put(f, (5.5, 16 * k), "16"); keep(f)
done()
