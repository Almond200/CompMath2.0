#!/usr/bin/env python3
"""Figures for the Combinatorics & Probability I Review, from exact values; each asserts what it shows.

usage: python3 tools/curriculum/figures/c1_review.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("back", "combinatorics-1")


def net(f, w, h, k=1):
    for i in range(w + 1): f.seg((i * k, 0), (i * k, h), "given")
    for j in range(h + 1): f.seg((0, j), (w * k, j), "given")


def cross(f, x, y, r=.16):
    for d in (1, -1): f.seg((x - r, y - r * d), (x + r, y + r * d), "key")


f = Fig("review-grid", "A grid from (0,0) to (5,3). The point (3,1) is crossed out.", "The point $(3,1)$ is forbidden.", (-.8, 5.8, -.6, 3.6), width=300)
net(f, 5, 3); cross(f, 3, 1); f.dot((0, 0)); f.dot((5, 3)); put(f, (-.35, -.32), "(0,0)", 15); put(f, (5.35, 3.3), "(5,3)", 15)
keep(f)

R = {(0, 0): 1}; U = {(0, 0): 0}
for y in range(4):
    for x in range(6):
        if (x, y) == (0, 0): continue
        dead = (x, y) == (3, 1)
        R[x, y] = 0 if dead or not x else R[x - 1, y] + U[x - 1, y]
        U[x, y] = 0 if dead or not y else R[x, y - 1]
assert (R[5, 3], U[5, 3]) == (7, 3), (R[5, 3], U[5, 3])
f = Fig("review-robot", "The same grid. Each point has two numbers, the routes that arrive from the left and those that arrive from below. At (5,3) they are 7 and 3.",
        "At each point: routes that arrive from the left $+$ routes that arrive from below.", (-.7, 8.6, -.5, 3.6), width=400)
for y in range(4):
    for x in range(6):
        X = 1.6 * x
        if (x, y) == (3, 1): cross(f, X, y)
        else: put(f, (X, y), "start" if (x, y) == (0, 0) else f"{R[x, y]}+{U[x, y]}", 16)
        if x < 5: f.seg((X + .5, y), (X + 1.1, y), "aux")
        if y < 3: f.seg((X, y + .27), (X, y + .73), "aux")
keep(f)

p, q = 1, 3; V = [(0, 1), (p, 1 + q), (p + q, q), (q, 0)]
assert V[2] == (4, 3) and all((a[0] - b[0])**2 + (a[1] - b[1])**2 == 10 for a, b in zip(V, V[1:] + V[:1]))
f = Fig("review-square", "Four vertical lines at the positions 0, 1, 3 and 4, and a square with one vertex on each of them. The lines are labeled a, a+p, a+q, a+p+q.",
        "A square on four vertical lines, here with $p=1$ and $q=3$.", (-.8, 4.9, -1.1, 4.7), width=290)
for x, t in ((0, "a"), (p, "a+p"), (q, "a+q"), (p + q, "a+p+q")): f.seg((x, -.5), (x, 4.5), "aux"); put(f, (x + (.2 if x == 4 else 0), -.85), t, 15)
polygon(f, V, "key"); [f.dot(v) for v in V]
keep(f)

rooks = [(0, 0), (1, 0), (2, 3), (3, 3), (4, 1), (4, 2), (5, 4), (5, 5)]
assert all(sum((a[0] == b[0]) != (a[1] == b[1]) for b in rooks if b != a) == 1 for a in rooks) and len({x for x, y in rooks}) == len({y for x, y in rooks}) == 6
f = Fig("review-rooks", "A 6 by 6 board with eight rooks in four pairs: two pairs side by side in a row and two pairs one above the other in a column.",
        "Eight rooks: two pairs in rows and two in columns.", (-.2, 6.2, -.2, 6.2), width=250)
for x, y in rooks: f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")
net(f, 6, 6)
for x, y in rooks: f.circle((x + .5, y + .5), .27, "key"); put(f, (x + .5, y + .5), "R", 14)
keep(f)
done()
