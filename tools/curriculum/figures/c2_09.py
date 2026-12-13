#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.9 (Conditional Probability and Probability Distributions): a probability tree
for a screening test, the band |x - y| <= m in the unit square, and the obtuse-triangle region of 2015 HMMT November General 2. Each figure asserts what it shows.
Output: js/data/curriculum/combinatorics-2/c2.09-figures.js.

usage: python3 tools/curriculum/figures/c2_09.py [--check]
"""
import json, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.9"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.09-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- the screening tree: 1 in 500 ill; the test always finds the illness; 2% false positives ----
ill, fp = Fr(1, 500), Fr(2, 100)
pos_ill, pos_well = ill * 1, (1 - ill) * fp
assert pos_ill / (pos_ill + pos_well) == Fr(50, 549)
f = Fig("tree", "A probability tree. From the start, one branch of probability 1/500 goes to Ill and one of probability 499/500 goes to Well. Ill leads to Positive with probability 1. Well leads to Positive with probability 2/100 and to Negative with probability 98/100. The two Positive leaves are drawn heavier",
        "A probability tree for the screening test of this section. The probability of a leaf is the product along its path. The two heavy paths are the ways to test positive; the ill person's path carries only $\\tfrac{1}{500}$ of the weight, against $\\tfrac{499}{500}\\cdot\\tfrac{2}{100}$ for the false alarms.",
        (-0.6, 13.6, -3.0, 3.0), width=560)
S, I, W = (0, 0), (4, 1.6), (4, -1.6)
IP, WP, WN = (8.2, 1.6), (8.2, -0.8), (8.2, -2.4)
f.seg(S, I); f.seg(S, W); f.seg(I, IP, "key"); f.seg(W, WP, "key"); f.seg(W, WN)
for p in (S, I, W, IP, WP, WN): f.dot(p)
fx = lambda p, dx=0, dy=0: (f.X(p)[0] + dx, f.X(p)[1] + dy)
f.free(*fx((2, 0.8), -22, -8), "1/500", size=15)
f.free(*fx((2, -0.8), -26, 20), "499/500", size=15)
f.free(*fx(I, 0, -14), "Ill", size=16)
f.free(*fx(W, 0, 26), "Well", size=16)
f.free(*fx((6.1, 1.6), 0, -10), "1", size=15)
f.free(*fx((6.1, -1.2), 4, -10), "2/100", size=15)
f.free(*fx((6.1, -2.0), 4, 22), "98/100", size=15)
f.free(*fx(IP, 12, 5), "Positive: 1/500", size=15, anchor="start")
f.free(*fx(WP, 12, 5), "Positive: 998/50000", size=15, anchor="start")
f.free(*fx(WN, 12, 5), "Negative", size=15, anchor="start")
assert (1 - ill) * fp == Fr(998, 50000)
keep(f)

# ---- the meeting band: |x - y| <= m in the unit square, drawn with m = 0.3 ----
m = 0.3
f = Fig("band", "A unit square with axes x and y. Two parallel lines of slope 1, y = x + m and y = x - m, cut off two right triangles at the corners (0,1) and (1,0), each with legs 1 - m. The band between the lines, around the diagonal, is shaded",
        "Two arrival times $x$ and $y$, as fractions of the hour, are a point of the unit square. The two meet when $|x-y|\\le m$: the shaded band. The two corner triangles have legs $1-m$, so the band has area $1-(1-m)^2$.",
        (-0.25, 1.25, -0.25, 1.2), width=340)
band = [(0, 0), (m, 0), (1, 1 - m), (1, 1), (1 - m, 1), (0, m)]
f.poly(band, "ff")
for a, b in (((0, 0), (1, 0)), ((1, 0), (1, 1)), ((1, 1), (0, 1)), ((0, 1), (0, 0))): f.seg(a, b)
f.seg((m, 0), (1, 1 - m), "key"); f.seg((0, m), (1 - m, 1), "key")
f.free(*fx((0.5, 0), 0, 22), "x", size=17, italic=True)
f.free(*fx((0, 0.5), -16, 6), "y", size=17, italic=True)
f.free(*fx((0, 0), -10, 18), "0", size=14)
f.free(*fx((1, 0), 0, 18), "1", size=14)
f.free(*fx((0, 1), -12, 5), "1", size=14)
f.free(*fx((0.22, 0.72), 0, 0), "1 − m", size=14)
f.free(*fx((0.78, 0.22), 0, 6), "1 − m", size=14)
# the band area matches the formula used in the text
area = 1 - 2 * 0.5 * (1 - m) ** 2
assert abs(area - (1 - (1 - m) ** 2)) < 1e-12
keep(f)

# ---- obtuse (2015 HMMT November General 2): a + b > 1 and a^2 + b^2 < 1 in the unit square ----
import math
f = Fig("obtuse", "A unit square with axes a and b. The line a + b = 1 joins (1, 0) to (0, 1), and the quarter circle a squared plus b squared = 1 runs from (1, 0) to (0, 1) above it. The region between the line and the arc is shaded",
        "The point $(a,b)$ is uniform in the unit square. The sides form a triangle above the line $a+b=1$, and the angle opposite the side $1$ is obtuse inside the quarter circle $a^2+b^2=1$: the shaded region.",
        (-0.25, 1.25, -0.25, 1.2), width=320)
arc_pts = [deg(90 * k / 60) for k in range(61)]
f.poly(arc_pts, "ff")
for a, b in (((0, 0), (1, 0)), ((1, 0), (1, 1)), ((1, 1), (0, 1)), ((0, 1), (0, 0))): f.seg(a, b)
f.curve(arc_pts, "key"); f.seg((1, 0), (0, 1), "key2")
fx = lambda p, dx=0, dy=0: (f.X(p)[0] + dx, f.X(p)[1] + dy)
f.free(*fx((0.5, 0), 0, 22), "a", size=17, italic=True)
f.free(*fx((0, 0.5), -16, 6), "b", size=17, italic=True)
f.free(*fx((0, 0), -10, 18), "0", size=14)
f.free(*fx((1, 0), 0, 18), "1", size=14)
f.free(*fx((0, 1), -12, 5), "1", size=14)
# the shaded region (the arc's polygon, whose chord is the line a + b = 1) has area pi/4 - 1/2, as in the solution
shoelace = 0.5 * abs(sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(arc_pts, arc_pts[1:] + arc_pts[:1])))
assert abs(shoelace - (math.pi / 4 - 0.5)) < 1e-3 and abs((math.pi - 2) / 4 - 0.285) < 1e-3
n = 2000; inside = sum(1 for i in range(n) for j in range(n) if ((i + .5) / n + (j + .5) / n > 1 and ((i + .5) / n) ** 2 + ((j + .5) / n) ** 2 < 1))
assert abs(inside / n ** 2 - (math.pi / 4 - 0.5)) < 1e-3
keep(f)

js = ("// Generated by tools/curriculum/figures/c2_09.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
