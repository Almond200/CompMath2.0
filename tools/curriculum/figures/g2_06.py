#!/usr/bin/env python3
"""Figures for geometry-2/G2.6 (Equations of Straight Lines and Circles), drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.06-figures.js.

usage: python3 tools/curriculum/figures/g2_06.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.6"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.06-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol

# Point to line: horizontal and vertical legs h, v; the distance is the altitude to the hypotenuse.
A_, B_, C_ = 1.0, 2.0, -8.0                      # x + 2y - 8 = 0
P = (6.0, 4.0); val = A_ * P[0] + B_ * P[1] + C_
H = (P[0] - val / A_, P[1]); V = (P[0], P[1] - val / B_); F = foot(P, H, V)
assert close(A_ * H[0] + B_ * H[1] + C_, 0) and close(A_ * V[0] + B_ * V[1] + C_, 0)
assert close(dist(P, F), abs(val) / math.hypot(A_, B_)) and close(dist(P, F), dist(P, H) * dist(P, V) / dist(H, V))
f = Fig("point-line", "A point P above a line, with the horizontal and vertical segments from P to the line and the perpendicular PF",
        "The horizontal and vertical segments from $P$ to the line are the legs of a right triangle; the distance $PF$ is its altitude to the hypotenuse.",
        (-1.0, 9.0, -0.6, 5.6), width=420)
f.seg((-0.4, 4.2), (8.6, -0.3)); f.seg(P, H, "aux"); f.seg(P, V, "aux"); f.seg(P, F, "key")
f.right(P, H, V, 8); f.right(F, P, V, 8)
f.point(P, "P", at=45); f.point(F, "F", at=-120); f.point(H, "", None); f.point(V, "", None)
f.length(P, H, "h", side=1, italic=True); f.length(V, P, "v", side=1, italic=True); f.length(P, F, "d", side=1, italic=True)
keep(f)

# Shortest path through a mirror line: A, its image A', B; P on the axis.
A, B = (1.0, 2.0), (3.0, 4.0); A2 = (1.0, -2.0); P = (5 / 3, 0.0)
assert close((P[1] - A2[1]) * (B[0] - A2[0]), (B[1] - A2[1]) * (P[0] - A2[0]))
f = Fig("reflect-path", "Points A and B above the x-axis, the mirror image A' of A, and the point P where segment A'B crosses the axis",
        "$AP=A'P$ for every $P$ on the axis, so $AP+PB=A'P+PB$, which is least when $P$ is on segment $A'B$.",
        (-0.4, 4.4, -2.8, 4.8), width=340)
f.seg((-0.2, 0), (4.2, 0)); f.seg(A, P, "key"); f.seg(P, B, "key"); f.seg(A2, P, "aux"); f.seg(A, A2, "aux")
f.point(A, "A", at=150); f.point(B, "B", at=45); f.point(A2, "A′", at=210); f.point(P, "P", at=-30)
keep(f)

# Midpoints of chords through P lie on the circle with diameter CP.
C, r = (0.0, 0.0), 4.0; P = (2.0, 0.8)
f = Fig("chord-midpoints", "A circle with center C, an inside point P, three chords through P with their midpoints, all on the circle with diameter CP",
        "Each midpoint $M$ has $CM\\perp$ chord, so $\\angle CMP=90^\\circ$ and $M$ is on the circle with diameter $CP$ (dashed).",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(C, r); W = mul(add(C, P), 0.5); f.circle(W, dist(C, P) / 2, "aux"); f.seg(C, P)
for k, ang_ in enumerate((20, 75, 130)):
    u = deg(ang_); t1, t2 = line_circle(P, u, C, r); X, Y = pt(P, u, t1), pt(P, u, t2); M = mul(add(X, Y), .5)
    assert close(dist(M, W), dist(C, P) / 2) and close(dot(sub(M, C), u), 0)
    f.seg(X, Y); f.dot(M); f.seg(C, M, "aux")
    if k == 1: f.right(M, C, Y, 7); f.tag(M, "M", at=120)
f.point(C, "C", at=200); f.point(P, "P", at=-40)
keep(f)

# Common tangents: external (left) and internal (right), with the slid radius making a right triangle.
def tangent_fig():
    f = Fig("common-tangents", "Two pairs of circles: on the left an external common tangent, on the right an internal one, each with the right triangle formed by sliding a radius",
            "Left: external tangent, $O_1K=r_1-r_2$. Right: internal tangent, $O_1K=r_1+r_2$. In both, $O_2K=T_1T_2$ and $O_1O_2=d$.",
            (-3.4, 22.0, -4.8, 4.2), width=640)
    # external: centers (0,0) r1=3, (8,0) r2=1.4; tangent below
    O1, O2, r1, r2 = (0.0, 0.0), (8.0, 0.0), 3.0, 1.8
    d = dist(O1, O2); th = math.acos((r1 - r2) / d)
    n = (math.cos(-th), math.sin(-th)); T1, T2 = pt(O1, n, r1), pt(O2, n, r2)
    assert close(dist(T1, T2), math.sqrt(d * d - (r1 - r2) ** 2))
    K = pt(O1, n, r1 - r2)
    f.circle(O1, r1); f.circle(O2, r2); f.seg(T1, T2, "key"); f.seg(O1, T1); f.seg(O2, T2); f.seg(O1, O2, "aux"); f.seg(O2, K, "aux")
    f.right(T1, O1, T2, 7); f.right(K, O1, O2, 7)
    f.point(O1, "O₁", at=150); f.point(O2, "O₂", at=90); f.point(T1, "T₁", at=-120); f.point(T2, "T₂", at=-60); f.point(K, "K", at=180)
    # internal: centers (12.6,0) r1=2.2, (16.2,0)... use smaller pair
    Q1, Q2, s1, s2 = (14.0, 0.0), (19.8, 0.0), 2.2, 1.9
    d = dist(Q1, Q2); th = math.acos((s1 + s2) / d)
    n = (math.cos(-th), math.sin(-th)); U1, U2 = pt(Q1, n, s1), pt(Q2, mul(n, -1), s2)
    assert close(dist(U1, U2), math.sqrt(d * d - (s1 + s2) ** 2))
    L = pt(Q1, n, s1 + s2)
    f.circle(Q1, s1); f.circle(Q2, s2); f.seg(U1, U2, "key"); f.seg(Q1, U1); f.seg(Q2, U2); f.seg(Q1, Q2, "aux"); f.seg(Q2, L, "aux"); f.seg(U1, L, "aux")
    f.right(L, Q1, Q2, 7)
    f.point(Q1, "O₁", at=150); f.point(Q2, "O₂", at=-20); f.point(U1, "T₁", at=200); f.point(U2, "T₂", at=30); f.point(L, "K", at=-90)
    return f
keep(tangent_fig())

# Three circles tangent to a line: radii 4, 1 and 4/9; touching points 2*sqrt(r1 r2) apart.
O1, O2, O3 = (0.0, 4.0), (4.0, 1.0), (8 / 3, 4 / 9)
assert close(dist(O1, O2), 5) and close(dist(O1, O3), 4 + 4 / 9) and close(dist(O2, O3), 1 + 4 / 9)
f = Fig("three-circles", "Circles of radii 4 and 1 tangent to each other and to a line, and a small circle in the gap tangent to both and to the line",
        "Touching points on the line: $2\\sqrt{4\\cdot1}=4$ apart for the two large circles, split as $2\\sqrt{4r}+2\\sqrt{r}$ by the small one. Dashed: the right triangle for the external tangent of the two large circles.",
        (-4.8, 6.0, -1.2, 8.8), width=380)
f.seg((-4.6, 0), (5.8, 0)); f.circle(O1, 4); f.circle(O2, 1); f.circle(O3, 4 / 9)
K = (0.0, 1.0); f.seg(O1, O2, "aux"); f.seg(O2, K, "aux"); f.seg(O1, K, "aux"); f.right(K, O1, O2, 7)
for c_ in (O1, O2, O3): f.dot((c_[0], 0))
f.dot(O1); f.dot(O2)
f.length((0, 0), (8 / 3, 0), "4√r", side=-1); f.length((8 / 3, 0), (4, 0), "2√r", side=-1)
keep(f)

# ---- Example figures (batch 6 chapter pass) ----
def axes(f, x0, x1, y0, y1):
    f.seg((x0, 0), (x1, 0), "aux"); f.seg((0, y0), (0, y1), "aux")
    f.tag((x1, 0), "x", at=-60); f.tag((0, y1), "y", at=180)

# 1963 AHSME 33: y = 3x/4 + 6 and y = 3x/4 + 1; perpendicular gap 4, vertical gap 5.
L1 = lambda x_: 0.75 * x_ + 6; L2 = lambda x_: 0.75 * x_ + 1
A = (0.0, 6.0); B = (0.0, 1.0); F = foot(A, (0.0, 1.0), (4.0, 4.0))
assert close(dist(A, F), 4) and close(dist(A, B), 5) and close(L2(F[0]), F[1])
f = Fig("ahsme63", "The parallel lines y = 3x/4 + 6 and y = 3x/4 + 1, with the vertical segment of length 5 between them on the y-axis and the perpendicular of length 4",
        "The lines are $4$ apart along a perpendicular but $5$ apart vertically: the vertical segment is the hypotenuse of a $3$–$4$–$5$ right triangle.",
        (-6.4, 4.4, -3.2, 8.4), width=360)
axes(f, -6.0, 4.0, -2.8, 8.0)
f.seg((-6.0, L1(-6.0)), (3.0, L1(3.0))); f.seg((-6.0, L2(-6.0)), (4.0, L2(4.0)))
f.seg(A, B, "key2"); f.seg(A, F, "key"); f.right(F, A, (4.0, L2(4.0)), 8)
f.point(A, "(0, 6)", at=150); f.point(B, "(0, 1)", at=-150); f.point(F, "", None)
f.length(A, F, "4", side=-1); f.length(A, B, "5", side=1)
keep(f)

# 2026 AMC 10B 7: the circle through (0,0), (3,0), (0,4); the right angle makes (3,0)-(0,4) a diameter.
O, X, Y, M = (0.0, 0.0), (3.0, 0.0), (0.0, 4.0), (1.5, 2.0)
assert all(close(dist(M, p_), 2.5) for p_ in (O, X, Y))
f = Fig("amc26", "The circle through the origin, (3, 0) and (0, 4), with the segment from (3, 0) to (0, 4) as a diameter and center (3/2, 2)",
        "The right angle at the origin stands on a diameter: the center is $\\left(\\tfrac32,2\\right)$, the midpoint of the hypotenuse, and the radius is $\\tfrac52$.",
        (-1.6, 4.8, -1.2, 5.2), width=320)
axes(f, -1.4, 4.6, -1.0, 5.0)
f.circle(M, 2.5); f.seg(X, Y, "key"); f.right(O, X, Y, 9)
f.point(O, "", None); f.tag(O, "O", at=225); f.point(X, "(3, 0)", at=-45); f.point(Y, "(0, 4)", at=150); f.point(M, "", None)
f.length(M, X, "5/2", side=1)
keep(f)

# The tangent from P = (10, 9) to the circle with center (2, 3) and radius 5.
O, P, r = (2.0, 3.0), (10.0, 9.0), 5.0
a0 = math.degrees(math.atan2(P[1] - O[1], P[0] - O[0])); T = pt(O, deg(a0 + 60), r)
assert close(dist(O, P), 10) and close(dot(sub(T, O), sub(T, P)), 0) and close(dist(P, T) ** 2, 75)
f = Fig("power", "The circle with center O = (2, 3) and radius 5, the outside point P = (10, 9), and the tangent PT with the right angle at T",
        "$PT^2=PO^2-r^2=100-25=75$: the power of $P$, which substitution gives at once.",
        (-3.4, 11.2, -2.4, 10.6), width=360)
f.circle(O, r); f.seg(P, T, "key"); f.seg(O, T); f.seg(O, P, "aux"); f.right(T, O, P, 9)
f.point(O, "O", at=-120); f.point(P, "P", at=0); f.point(T, "T", at=110)
f.length(O, T, "5", side=-1); f.length(O, P, "10", side=-1)
keep(f)

# 2013 UMD 10: tangent to (x-7)^2 + (y-4)^2 = 25 at (3, 7) meets the y-axis at (0, 3).
C, T, Bq = (7.0, 4.0), (3.0, 7.0), (0.0, 3.0)
assert close(dist(C, T), 5) and close(dot(sub(T, C), sub(Bq, T)), 0)
E = (6.0, 11.0); assert close((E[1] - T[1]) * 3, 4 * (E[0] - T[0]))
f = Fig("umd13", "The circle with center (7, 4) and radius 5, the radius to (3, 7), and the tangent there, which meets the y-axis at (0, 3)",
        "The radius to $(3,7)$ has slope $-\\tfrac34$, so the tangent has slope $\\tfrac43$ and reaches the $y$-axis at $(0,3)$.",
        (-4.4, 13.0, -2.0, 12.0), width=380)
axes(f, -1.2, 12.6, -1.4, 11.6)
f.circle(C, 5); f.seg(C, T); f.seg(Bq, E, "key"); f.right(T, C, E, 9)
f.point(C, "(7, 4)", at=-30); f.point(T, "(3, 7)", at=160); f.point(Bq, "(0, 3)", at=190)
keep(f)

# A chord of x^2 + y^2 = 9 cut by 3x - 4y + 5 = 0: distance 1, half-chord 2*sqrt(2).
O = (0.0, 0.0); F = (-0.6, 0.8); u = (0.8, 0.6)
assert close(3 * F[0] - 4 * F[1] + 5, 0) and close(dist(O, F), 1) and close(dot(u, F), 0)
X, Y = pt(F, u, math.sqrt(8)), pt(F, u, -math.sqrt(8))
assert on_circle(O, 3, X) and on_circle(O, 3, Y)
f = Fig("chord", "The circle x^2 + y^2 = 9 and the line 3x - 4y + 5 = 0, with the perpendicular of length 1 from the center to the chord and a radius to one end",
        "The perpendicular from the center bisects the chord: half of it is $\\sqrt{3^2-1^2}=2\\sqrt2$.",
        (-3.8, 3.8, -3.8, 3.8), width=320)
f.circle(O, 3); f.seg(X, Y, "key"); f.seg(O, F); f.seg(O, X, "aux"); f.right(F, O, X, 8)
f.point(O, "O", at=-90); f.point(F, "", None); f.point(X, "", None); f.point(Y, "", None)
f.length(O, F, "1", side=1); f.length(O, X, "3", side=-1); f.length(F, X, "2√2", side=1)
keep(f)

# 2017 AMC 12B 9: the common chord x + y = 3 of the two circles, perpendicular to the line of centers.
C1, r1, C2, r2 = (-10.0, -4.0), 13.0, (3.0, 9.0), math.sqrt(65)
P1, P2 = circle_circle(C1, r1, C2, r2)
assert close(P1[0] + P1[1], 3) and close(P2[0] + P2[1], 3)
Mc = mul(add(P1, P2), 0.5)
f = Fig("amc17b", "Two intersecting circles with centers (-10, -4) and (3, 9), their common chord on the line x + y = 3, and the line of centers",
        "Subtracting the two equations leaves $x+y=3$, the line through both common points. It is perpendicular to the line of centers.",
        (-24.0, 12.8, -18.0, 18.6), width=380)
f.circle(C1, r1); f.circle(C2, r2); f.seg(C1, C2, "aux"); f.seg(P1, P2, "key"); f.right(Mc, C2, P1, 8)
f.point(C1, "(−10, −4)", at=-90); f.point(C2, "(3, 9)", at=60); f.point(P1, "", None); f.point(P2, "", None)
far = pt(P1, unit(sub(P1, P2)), 2.4) if P1[1] > P2[1] else pt(P2, unit(sub(P2, P1)), 2.4)
f.seg(P1, far if P1[1] > P2[1] else P1, "key"); f.tag(far if P1[1] > P2[1] else P2, "x + y = 3", at=180)
keep(f)

# 1996 AHSME 25: level lines 3x + 4y = c across the circle with center (7, 3) and radius 8.
C, r = (7.0, 3.0), 8.0; n = (0.6, 0.8); d_ = (0.8, -0.6)
T = pt(C, n, r); assert close(3 * T[0] + 4 * T[1], 73) and on_circle(C, r, T)
f = Fig("ahsme96", "The circle with center (7, 3) and radius 8 crossed by parallel lines 3x + 4y = c; the line 3x + 4y = 73 touches it at the top right",
        "Each line $3x+4y=c$ meets the circle while it is within $8$ of the center. The last one, $c=73$, is tangent.",
        (-3.4, 19.0, -6.6, 14.2), width=380)
f.circle(C, r)
for c_, half, role in ((33, 9.6, "aux"), (53, 8.4, "aux"), (73, 6.0, "key")):
    base = pt(C, n, (c_ - 33) / 5); assert close(3 * base[0] + 4 * base[1], c_)
    a_, b_ = pt(base, d_, half), pt(base, d_, -half); f.seg(a_, b_, role)
    f.tag(a_, f"c = {c_}", at=-60)
f.seg(C, T); f.right(T, C, pt(T, d_, 3), 9)
f.point(C, "(7, 3)", at=200); f.point(T, "", None); f.length(C, T, "8", side=1)
keep(f)

# 2002 AMC 12A 18: the internal common tangent PQ of the circles about (10,0), r 6 and (-15,0), r 9.
O1, r1, O2, r2 = (-15.0, 0.0), 9.0, (10.0, 0.0), 6.0
th = math.acos((r1 + r2) / dist(O1, O2)); n = (math.cos(-th), math.sin(-th))
Q, P = pt(O1, n, r1), pt(O2, mul(n, -1), r2); K = pt(O1, n, r1 + r2)
assert close(dist(P, Q), 20) and close(dot(sub(Q, O1), sub(P, Q)), 0) and close(dot(sub(P, O2), sub(P, Q)), 0)
f = Fig("amc02", "Circles of radii 9 about (-15, 0) and 6 about (10, 0) with an internal common tangent PQ of length 20, and the right triangle with legs 15 and 20",
        "Sliding the radius $O_2P$ to $QK$ makes a right triangle with hypotenuse $25$ and leg $9+6=15$: the internal tangent is $\\sqrt{25^2-15^2}=20$.",
        (-25.2, 17.4, -13.6, 10.4), width=420)
f.circle(O1, r1); f.circle(O2, r2); f.seg(P, Q, "key"); f.seg(O1, Q); f.seg(O2, P); f.seg(O1, O2, "aux")
f.seg(Q, K, "aux"); f.seg(O2, K, "aux"); f.right(K, O1, O2, 8); f.right(Q, O1, P, 8)
f.point(O1, "O₁", at=150); f.point(O2, "O₂", at=30); f.point(P, "P", at=60); f.point(Q, "Q", at=200); f.point(K, "K", at=-90)
f.length(O1, O2, "25", side=1); f.length(O2, K, "20", side=1); f.length(O1, K, "15", side=-1)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_06.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
