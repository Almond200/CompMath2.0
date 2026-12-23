#!/usr/bin/env python3
"""Figures for the solutions of the Number Theory I Review, from exact values; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_review.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("back", "number-theory-1")

u, v, k = 5, 2, .42; assert u * (u + 3 * v) == 4 * u * v + u * (u - v)
A, B, C, D, E = [(x * k, y * k) for x, y in ((u, v), (v, u), (-v, u), (-v, -u), (v, -u))]
f = Fig("review-pentagon", "Coordinate axes with the pentagon ABCDE; the dashed line BE separates a rectangle on the left from a triangle with the corner A on the right", "The pentagon consists of the rectangle $BCDE$ and the triangle $ABE$. (Drawn for $u=5$, $v=2$.)", (-2.2, 3.2, -2.9, 2.9), width=240)
f.arrow((-1.8, 0), (2.9, 0), "given"); f.arrow((0, -2.7), (0, 2.8), "given"); polygon(f, [A, B, C, D, E], "key"); f.seg(B, E, "aux")
for t, p, d in (("A", A, (.35, .1)), ("B", B, (.2, .3)), ("C", C, (-.25, .3)), ("D", D, (-.3, -.25)), ("E", E, (.25, -.25))): f.dot(p); put(f, (p[0] + d[0], p[1] + d[1]), t)
keep(f); done()
