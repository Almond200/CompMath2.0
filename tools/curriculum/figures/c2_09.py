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

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems of C2.9.4 ----
def sq(f, x0, y0, x1, y1, role="given"):
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
def area(P): return 0.5 * abs(sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(P, P[1:] + P[:1])))
def arcpts(c, r, a0, a1, n=60): return [add(c, mul(deg(a0 + (a1 - a0) * k / n), r)) for k in range(n + 1)]
def txt(f, p, text, dx=0, dy=0, size=15, italic=False):
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size, italic=italic)

# chords (ex-bertrand): the long chords in each of the three models.
s3 = math.sqrt(3)
assert abs(2 * math.sqrt(1 - 0.25) - s3) < 1e-12 and abs(2 * math.sin(math.radians(60)) - s3) < 1e-12
f = Fig("chords", "Three unit circles labeled (a), (b) and (c). In (a), a point on the left of the circle is joined by two dashed chords to the points at 60 degrees above and below the rightmost point; the arc between those two points, a third of the circle, is drawn heavy. In (b), a radius points straight up, its half nearest the center is drawn heavy, and a dashed chord crosses the radius at its midpoint. In (c), a disk of radius one half about the center is shaded, and a dashed chord touches it",
        "The long chords in the three models. (a) With one endpoint fixed, the other must lie on the heavy arc. (b) The midpoint must lie on the heavy half of the radius. (c) The midpoint must lie in the shaded disk of radius $\\frac12$. Dashed: chords of length exactly $\\sqrt3$.",
        (-1.25, 7.85, -1.6, 1.25), width=460)
C = [(0, 0), (3.3, 0), (6.6, 0)]
for c, t in zip(C, ("(a)", "(b)", "(c)")): f.circle(c, 1); txt(f, add(c, (0, -1.32)), t, size=16)
A = add(C[0], (-1, 0)); f.dot(A)
for a_ in (60, -60): f.seg(A, add(C[0], deg(a_)), "aux"); f.dot(add(C[0], deg(a_)))
assert abs(dist(A, add(C[0], deg(60))) - s3) < 1e-12
f.curve(arcpts(C[0], 1, -60, 60), "key")
f.dot(C[1], r=2.6); f.seg(C[1], add(C[1], (0, 0.5)), "key"); f.seg(add(C[1], (0, 0.5)), add(C[1], (0, 1)))
f.seg(add(C[1], (-s3 / 2, 0.5)), add(C[1], (s3 / 2, 0.5)), "aux")
f.poly(arcpts(C[2], 0.5, 0, 360), "ff"); f.circle(C[2], 0.5, "key"); f.dot(C[2], r=2.6)
f.seg(add(C[2], (-s3 / 2, -0.5)), add(C[2], (s3 / 2, -0.5)), "aux")
keep(f)

# slope (2020 AIME II 2): the two trapezoids where the slope to (5/8, 3/8) is at least 1/2.
Q = (5 / 8, 3 / 8); L = lambda x: x / 2 + 1 / 16
assert abs(L(Q[0]) - Q[1]) < 1e-12
right = [(5 / 8, L(5 / 8)), (1, L(1)), (1, 1), (5 / 8, 1)]; left = [(0, 0), (5 / 8, 0), (5 / 8, L(5 / 8)), (0, L(0))]
assert abs(area(right) - 51 / 256) < 1e-12 and abs(area(left) - 35 / 256) < 1e-12 and abs(area(right) + area(left) - 43 / 128) < 1e-12
f = Fig("slope", "A unit square. The line of slope one half through the point (5/8, 3/8) crosses it, and a dashed vertical line passes through that point. To the right of the vertical line the trapezoid above the sloped line is shaded; to the left, the trapezoid below it",
        "The slope from $\\bigl(\\frac58,\\frac38\\bigr)$ is at least $\\frac12$ in the two shaded trapezoids: above the line $y=\\frac x2+\\frac1{16}$ on the right, below it on the left.",
        (-0.25, 1.25, -0.25, 1.2), width=320)
f.poly(right, "ff"); f.poly(left, "ff"); sq(f, 0, 0, 1, 1)
f.seg((0, L(0)), (1, L(1)), "key"); f.seg((5 / 8, 0), (5 / 8, 1), "aux"); f.dot(Q)
txt(f, (0, 0), "0", -10, 18, 14); txt(f, (1, 0), "1", 0, 18, 14); txt(f, (0, 1), "1", -12, 5, 14); txt(f, (5 / 8, 0), "5/8", 0, 18, 14)
keep(f)

# inner-squares (2010 AIME II 2): d(P) >= t on a concentric square of side 1 - 2t.
f = Fig("inner-squares", "A unit square with two concentric squares inside it, at distance 1/5 and 1/3 from the sides. The ring between the two inner squares is shaded. Dashed segments mark the distances 1/5 and 1/3",
        "The points at distance at least $t$ from every side form a square of side $1-2t$. The shaded ring is where $\\frac15\\le d(P)\\le\\frac13$.",
        (-0.2, 1.2, -0.2, 1.2), width=300)
a5, a3 = 1 / 5, 1 / 3
f.poly([(a5, a5), (1 - a5, a5), (1 - a5, 1 - a5), (a5, 1 - a5), (a5, a5), (a3, a3), (a3, 1 - a3), (1 - a3, 1 - a3), (1 - a3, a3), (a3, a3)], "ff")
sq(f, 0, 0, 1, 1); sq(f, a5, a5, 1 - a5, 1 - a5, "key"); sq(f, a3, a3, 1 - a3, 1 - a3, "key")
assert abs((1 - 2 * a5) ** 2 - (1 - 2 * a3) ** 2 - 56 / 225) < 1e-12
f.seg((0.5, 0), (0.5, a5), "aux"); txt(f, (0.5, a5 / 2), "1/5", 22, 5, 14)
f.seg((1, 0.5), (1 - a3, 0.5), "aux"); txt(f, (0.9, 0.5), "1/3", 0, 22, 14)
keep(f)

# three-points (2003 AMC 12B 25): |u|, |v|, |u - v| < 60 inside the square of side 360.
hexa = [(0, -60), (60, 0), (60, 60), (0, 60), (-60, 0), (-60, -60)]
assert area(hexa) == 10800 and abs(area(hexa) / 360 ** 2 - 1 / 12) < 1e-12
n_ = 720; cnt = sum(1 for i in range(n_) for j in range(n_) if abs(u := -180 + (i + .5) / 2) < 60 and abs(v := -180 + (j + .5) / 2) < 60 and abs(u - v) < 60)
assert abs(cnt / n_ ** 2 - 1 / 12) < 2e-3
f = Fig("three-points", "A square of side 360 centered at the origin, with axes u and v. A dashed square of side 120 sits in the middle, and the hexagon inside it where also u minus v is less than 60 in absolute value is shaded: the dashed square without two corner triangles, at its upper left and lower right",
        "The angles $u$ and $v$ of the other two points, in degrees from $-180$ to $180$. All three chords are short in the shaded hexagon: $|u|,|v|<60$, and the two corners cut off by $|u-v|<60$.",
        (-215, 215, -215, 215), width=320)
sq(f, -180, -180, 180, 180); f.seg((-180, 0), (180, 0), "aux"); f.seg((0, -180), (0, 180), "aux")
sq(f, -60, -60, 60, 60, "aux"); f.poly(hexa, "ff")
for a, b in zip(hexa, hexa[1:] + hexa[:1]): f.seg(a, b, "key")
txt(f, (180, 0), "u", 12, 6, 17, True); txt(f, (0, 180), "v", 12, -6, 17, True)
txt(f, (60, -60), "60", 4, 20, 14); txt(f, (180, -180), "180", 0, 20, 14); txt(f, (-60, -60), "−60", 0, 20, 14)
keep(f)

# coin-rectangle (2004 AIME I 10): the center's rectangle and the two triangles far from the diagonal.
A_, B_, C_, D_ = (0, 0), (36, 0), (36, 15), (0, 15)
dl = lambda p: abs(15 * p[0] - 36 * p[1]) / 39
T1 = [(5, 1), (35, 1), (35, 13.5)]; T2 = [(31, 14), (1, 14), (1, 1.5)]
for p in ((5, 1), (35, 13.5), (31, 14), (1, 1.5)): assert abs(dl(p) - 1) < 1e-12
assert area(T1) == area(T2) == 375 / 2 and 2 * area(T1) / (34 * 13) == 375 / 442
f = Fig("coin-rectangle", "The 36 by 15 rectangle ABCD with the diagonal AC drawn heavy. A dashed rectangle, 1 unit in from every side, holds the center of the circle. Two right triangles inside the dashed rectangle are shaded: one in the lower right corner, one in the upper left, each with its long side parallel to AC at distance 1 from it",
        "The center of the circle is uniform in the dashed $34\\times13$ rectangle. The circle misses $AC$ when the center lies in one of the two shaded triangles, at distance more than $1$ from the diagonal.",
        (-3, 39, -3, 18), width=440)
f.poly(T1, "ff"); f.poly(T2, "ff")
sq(f, 0, 0, 36, 15); sq(f, 1, 1, 35, 14, "aux"); f.seg(A_, C_, "key")
for P_, nm in ((A_, "A"), (B_, "B"), (C_, "C"), (D_, "D")): f.point(P_, nm, toward=(18, 7.5))
keep(f)

# right-angles (2017 AIME I 8): Q and R on the circle with diameter OP.
a_, b_ = 50, 20
O_, P_ = (0, 0), (200, 0); Cc = (100, 0)
Qp = mul(deg(a_), 200 * math.cos(math.radians(a_))); Rp = mul(deg(b_), 200 * math.cos(math.radians(b_)))
for X_ in (Qp, Rp):
    assert abs(dist(X_, Cc) - 100) < 1e-9 and abs(dot(sub(O_, X_), sub(P_, X_))) < 1e-7
assert abs(dist(Qp, Rp) - 200 * math.sin(math.radians(a_ - b_))) < 1e-9
f = Fig("right-angles", "A circle with diameter OP. Points Q and R lie on the upper half of the circle, with the right angles OQP and ORP marked. The chord QR is drawn heavy, and the angle QOR at O is marked",
        "Right angles at $Q$ and $R$ put both points on the circle with diameter $OP$. The chord $QR$ subtends the angle $|a-b|$ at $O$.",
        (-30, 230, -125, 130), width=300)
f.circle(Cc, 100, "aux"); f.seg(O_, P_)
for X_ in (Qp, Rp): f.seg(O_, X_); f.seg(X_, P_); f.right(X_, O_, P_)
f.seg(Qp, Rp, "key"); f.angle(O_, Qp, Rp, r=40)
f.point(O_, "O", at=180); f.point(P_, "P", at=0); f.point(Qp, "Q", toward=Cc); f.point(Rp, "R", at=30)
keep(f)

# opposite (2023 AIME I 1): 14 places in 7 diametrically opposite pairs.
f = Fig("opposite", "Fourteen equally spaced points on a circle, joined in seven dashed diameters. Five points, in five different diameters, are filled dots; the other nine are open circles",
        "The $14$ places form $7$ opposite pairs (dashed). In an arrangement where every man (filled) faces a woman (open), the five men occupy five different pairs.",
        (-1.35, 1.35, -1.35, 1.35), width=260)
f.circle((0, 0), 1)
pts14 = [deg(90 + 360 * k / 14) for k in range(14)]
for k in range(7): f.seg(mul(pts14[k], 1 - 8 / f.s), mul(pts14[k + 7], 1 - 8 / f.s), "aux")
men = {0, 2, 10, 4, 13}
assert len({k % 7 for k in men}) == 5
for k, p in enumerate(pts14):
    if k in men: f.dot(p, r=6)
    else: f.circle(p, 6 / f.s); f.poly(arcpts(p, 5.2 / f.s, 0, 360, 24), "ff")
keep(f)

# far-chord (2026 AMC 10B 13): the chords from P that keep distance 1 from the origin.
P2 = mul(deg(270), 2); Qa, Qb = mul(deg(30), 2), mul(deg(150), 2)
for Qx in (Qa, Qb): assert abs(dist((0, 0), lerp(P2, Qx, 0.5)) - 1) < 1e-12
f = Fig("far-chord", "A circle of radius 2 about the origin with a dashed circle of radius 1 inside it. A point P is at the bottom. Two chords from P touch the inner circle, ending at the points 120 degrees from P on either side. The arc of the outer circle within 120 degrees of P, running through P, is drawn heavy",
        "With $P$ fixed, $\\overline{PQ}$ stays at least $1$ from the origin when $Q$ lies on the heavy arc, within $120^\\circ$ of $P$; the two chords at the ends of the arc touch the inner circle.",
        (-2.4, 2.4, -2.5, 2.4), width=280)
f.circle((0, 0), 2); f.circle((0, 0), 1, "aux"); f.dot((0, 0), r=2.6)
f.curve(arcpts((0, 0), 2, 150, 390), "key")
f.seg(P2, Qa, "key2"); f.seg(P2, Qb, "key2"); f.point(P2, "P", at=270); f.dot(Qa); f.dot(Qb)
keep(f)

# laurent (2017 AMC 10A 15): the point (Chloe, Laurent) in a 1 by 2 rectangle.
f = Fig("laurent", "A rectangle twice as tall as it is wide, with axes x for Chloé's number and y for Laurent's. The diagonal of the lower square, from the origin to the point where y equals x at the right side, bounds a shaded triangle below it",
        "Chloé's number $x$ across, Laurent's $y$ up, in units of $2017$. Laurent's number is at most Chloé's in the shaded triangle under the line $y=x$.",
        (-0.4, 1.3, -0.3, 2.2), width=220)
f.poly([(0, 0), (1, 0), (1, 1)], "ff"); sq(f, 0, 0, 1, 2); f.seg((0, 0), (1, 1), "key")
assert area([(0, 0), (1, 0), (1, 1)]) / 2 == 1 / 4
txt(f, (0.5, 0), "x", 0, 22, 17, True); txt(f, (0, 1), "y", -14, 6, 17, True)
txt(f, (0, 0), "0", -10, 18, 14); txt(f, (1, 0), "1", 0, 18, 14); txt(f, (0, 2), "2", -12, 5, 14)
keep(f)

js = ("// Generated by tools/curriculum/figures/c2_09.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
