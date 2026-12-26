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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); low = lambda q: min(q, key=lambda p: p[1])
def ab(a, b, c, x0, x1): return ((x0, (-c - a * x0) / b), (x1, (-c - a * x1) / b))   # two points of ax + by + c = 0
Z = {"O": O, "A": (4.0, 0.0), "B": (0.0, 3.0)}; Z["F"] = foot(O, Z["A"], Z["B"]); assert near(norm(Z["F"]), 2.4)
keep(draw("c-origin", "The line through (4, 0) and (0, 3) with the perpendicular to it from the origin", "The distance is the altitude to the hypotenuse of a $3$–$4$–$5$ right triangle.", Z, given="OABO", key="OF", right="F:OA O:AB", names={"A": "(4, 0)", "B": "(0, 3)", "F": ""}, lens="AB=5"))
Z = {"O": O, "A": (4.0, 1.0), "B": (1.0, 3.0)}; Z["F"] = foot(Z["B"], O, Z["A"]); assert near(dist(Z["B"], Z["F"]), 11 / math.sqrt(17))
keep(draw("p-area", "The triangle with vertices (0, 0), (4, 1), (1, 3) and its altitude from (1, 3)", "The base is $\\sqrt{17}$, and the height is a distance from a point to a line.", Z, given="OABO", key="BF", right="F:BA", names={"O": "(0, 0)", "A": "(4, 1)", "B": "(1, 3)", "F": ""}))
P = (1.0, -5.0); l1, l2 = ab(3, -2, -13, -.6, 5), ab(2, 3, 13, -3, 5); Z = {"P": P, "a": l1[0], "b": l1[1], "c": l2[0], "d": l2[1]}; assert near(dot(sub(l1[1], l1[0]), sub(l2[1], l2[0])), 0) and near(3 * 1 + 10, 13) and near(2 - 15, -13)
keep(draw("ex-amc17", "The perpendicular lines 3x - 2y = 13 and 2x + 3y = -13 meeting at (1, -5)", "The two lines for $a=b=3$ and $c=13$.", Z, key="ab", key2="cd", right="P:bd", hide="a b c d", names={"P": "(1, −5)"}, at={"P": 200}, axes=(-3, 5.4, -8, 1.6)))
Z = {"P": (10.0, 15.0), "A": (5.0, 0.0), "B": (7.0, 0.0), "F": (10.0, 0.0)}; assert near(15 / 5, 3) and near(15 / 3, 5)
keep(draw("p-amc03", "The point (10, 15) with lines of slope 3 and slope 5 down to the x-axis", "Both lines drop $15$, one over a run of $5$ and the other over a run of $3$.", Z, given="PF", key="PA", key2="PB", axes=(-1, 13, -1, 16), lens="PF=15", names={"P": "(10, 15)", "A": "", "B": "", "F": ""}))
Z = {"P": (-5.0, 5.0), "Q": (7.0, 1.0)}; Z["M"] = mid(Z["P"], Z["Q"]); l = ab(3, -1, 0, -.8, 2.3); Z["a"], Z["b"] = l; assert near(3 * Z["M"][0], Z["M"][1]) and Z["Q"] == refl(Z["P"], O, (1.0, 3.0)) or near(dist(Z["Q"], refl(Z["P"], O, (1.0, 3.0))), 0)
keep(draw("ex-utah20", "The point P = (-5, 5), its mirror image Q in the line y = 3x, and the midpoint of PQ on the line", "The line $y=3x$ is the perpendicular bisector of $PQ$.", Z, given="ab", key="PQ", right="M:Pb", ticks="PM MQ", hide="a b", names={"M": "(1, 3)"}, at={"M": 35}, axes=(-6, 8, -2.4, 7.4)))
Z = {"A": (0.0, 2.0), "B": (4.0, 0.0), "C": (7.0, 3.0), "D": (3 / 5, 31 / 5)}; l = ab(2, -1, -3, .6, 5); Z["a"], Z["b"] = l; Z["M"], Z["N"] = mid(Z["A"], Z["B"]), mid(Z["C"], Z["D"]); assert near(dist(refl(Z["C"], *l), Z["D"]), 0) and near(dist(refl(Z["A"], *l), Z["B"]), 0)
keep(draw("p-ahsme98", "The fold line 2x - y - 3 = 0 with the matched pairs (0, 2), (4, 0) and (7, 3), (m, n)", "The fold is the perpendicular bisector of the segment between two matched points.", Z, key="ab", key2="AB CD", right="M:Ab N:Ca", hide="a b M N", names={"A": "(0, 2)", "B": "(4, 0)", "C": "(7, 3)", "D": "(m, n)"}, axes=(-1, 8.4, -1.4, 7.4), at={"B": -45, "A": 200}))
Z = {"A": (-1.0, 2.0), "B": (3.0, 2.0), "C": (5.0, 4.0), "O": (1.0, 6.0), "M": (1.0, 2.0)}; R = dist(Z["O"], Z["A"]); assert near(dist(Z["O"], Z["C"]), R) and near(dist(Z["O"], Z["B"]), R)
keep(draw("p-lehigh01", "The circle through (-1, 2), (3, 2) and (5, 4) with its center (1, k) on the line x = 1", "The center is on the perpendicular bisector $x=1$ of the horizontal chord.", Z, given="AB", aux="OM", key="OA OC", circ=[("O", R, "given")], right="M:BO", names={"A": "(−1, 2)", "B": "(3, 2)", "C": "(5, 4)", "O": "(1, k)", "M": ""}))
Z = {"A": O, "B": (8.0, 0.0), "C": (8.0, 8.0), "D": (0.0, 8.0), "M": (8.0, 4.0), "O": (3.0, 4.0), "X": (6.0, 0.0)}; Z["Y"] = meet(Z["O"], Z["X"], Z["A"], Z["M"]); assert all(near(dist(Z["O"], Z[k]), 5) for k in "ADMX") and near(dist(Z["O"], Z["Y"]), 25 / 11)
keep(draw("p-pumac16", "Square ABCD with the circle through A, D and the midpoint M of BC, its center O, and lines OX and AM meeting at Y", "Coordinates with $A$ at the origin: $O=(3,4)$, $X=(6,0)$, $M=(8,4)$.", Z, given="ABCDA", key="OX", key2="AM", circ=[("O", 5, "given")], at={"Y": 20, "X": -90, "O": 110, "M": 0}))
s = math.sqrt(24); Z = {"P": (7.0, 1.0), "A": (-s, 1.0), "B": (s, 1.0), "O": O}; assert near(dist(Z["P"], Z["A"]) * dist(Z["P"], Z["B"]), 25)
keep(draw("c-secants", "The circle x^2 + y^2 = 25 cut at A and B by the horizontal line through P = (7, 1)", "$A$ and $B$ are where the line $y=1$ meets the circle.", Z, key="PA", circ=[(O, 5, "given")], axes=(-6, 8, -5.8, 5.8), at={"P": 60, "A": 150, "B": 50, "O": 225}))
Z = {f"{x},{y}": (float(x), float(y)) for x in range(-3, 4) for y in range(-3, 4) if x * x + y * y < 10}; assert len(Z) == 29
keep(draw("p-lattice", "The 29 integer points inside the circle of radius root 10 about the origin", "The points in columns: $1$, $5$, $5$, $7$, $5$, $5$, $1$.", Z, names={k: "" for k in Z}, circ=[(O, math.sqrt(10), "aux")], axes=(-4, 4, -4, 4)))
l = ab(-3, 5, -15, -6.4, 3.4); F = foot(O, *l); assert near(norm(F), 15 / math.sqrt(34)); X, Y = line_circle(F, unit(sub(l[1], l[0])), O, 4); u = unit(sub(l[1], l[0])); Z = {"O": O, "F": F, "a": l[0], "b": l[1], "X": pt(F, u, X), "Y": pt(F, u, Y)}
keep(draw("p-ahsme65", "The disk of radius 4 about the origin crossed by the line 5y - 3x = 15", "Every point of the colored chord is a solution.", Z, given="ab", key="XY", aux="OF", right="F:Ob", circ=[(O, 4, "given")], axes=(-5, 5, -4.8, 4.8), names={"F": "", "X": "", "Y": ""}, hide="a b", at={"O": -45}))
k = 1 / math.sqrt(3); T = (-.5, math.sqrt(3) / 2); Z = {"P": (-2.0, 0.0), "T": T, "O": O, "a": (.7, 2.7 * k), "c": (1.35, 3.35 * .3)}; assert near(k * 1.5, T[1]) and near(dot(sub(T, O), sub(T, Z["P"])), 0)
keep(draw("p-semicircle", "The upper unit semicircle and lines through (-2, 0): the axis, a line cutting the semicircle twice, and the tangent", "The slope runs from the axis ($k=0$) up to the tangent, which touches the semicircle once.", Z, key="Pa", key2="Pc", given="OT", right="T:OP", curves=[(param(lambda t: deg(t), 0, 180), "given")], axes=(-2.4, 1.6, -.4, 1.8), names={"P": "(−2, 0)", "T": "", "O": "O"}, hide="a c", at={"P": -90, "O": -90}))
Z = {"O": O, "P": (3.0, 0.0), "T": (2.0, 0.0)}
keep(draw("c-position", "The circle of radius 2 about the origin and the circle of radius 1 about (3, 0), touching at (2, 0)", "The distance between the centers is the sum of the radii.", Z, key="OT", key2="TP", circ=[(O, 2, "given"), ("P", 1, "given")], lens="OT=2; TP=1", names={"P": "(3, 0)", "T": "", "O": "(0, 0)"}, at={"O": 120, "P": 60}))
Z = {"A": (4.0, 0.0), "B": (0.0, 10.0), "O": O}; X = [q for q in circle_circle(Z["A"], 4, Z["B"], 10) if norm(q) > 1e-6][0]; Z["X"] = X; assert near(X[1] / X[0], .4); Z["b"] = mul(X, 1.6); Z["a"] = mul(X, -.5)
keep(draw("p-amc23", "The circle of radius 4 about (4, 0) and the circle of radius 10 about (0, 10), with the line through their two common points", "Both circles pass through the origin.", Z, key="ab", circ=[("A", 4, "given"), ("B", 10, "given")], axes=(-11, 12, -4.6, 21), hide="a b", names={"A": "(4, 0)", "B": "(0, 10)", "X": ""}, at={"O": 225, "A": -50, "B": 20}))
Z = {"A": O, "B": (3.0, 0.0), "C": (4.0, 0.0), "P": add((4.0, 0.0), mul(deg(115), 2)), "U": (2.0, 0.0), "V": (6.0, 0.0)}; assert near(dist(Z["P"], Z["A"]), 2 * dist(Z["P"], Z["B"]))
keep(draw("ex-apollonius", "Points A and B with the circle of points P for which PA = 2PB, centered at (4, 0) with radius 2", "$PA=2PB$ for every point $P$ of the circle.", Z, given="AV", key="PA", key2="PB", circ=[("C", 2, "given")], names={"C": "(4, 0)", "U": "", "V": ""}, at={"B": -120, "A": 180, "P": 100, "C": -60}))
Z = {"A": (-2.0, 0.0), "B": (2.0, 0.0), "P": mul(deg(65), 3), "O": O}; assert near(dist(Z["P"], Z["A"]) ** 2 + dist(Z["P"], Z["B"]) ** 2, 26)
keep(draw("c-locus", "The points A = (-2, 0) and B = (2, 0) with a point P of the circle about the origin", "$PA^2+PB^2=26$ for every point $P$ of the circle.", Z, given="AB", key="PA PB", aux="OP", circ=[(O, 3, "given")], at={"O": -90, "A": -90, "B": -90}))
u = unit((1.0, 1.0)); P = (2.0, 0.0); t1, t2 = line_circle(P, u, O, 4); Z = {"P": P, "A": pt(P, u, t1), "B": pt(P, u, t2), "M": (1.0, -1.0), "O": O}; assert near(dist(mid(Z["A"], Z["B"]), Z["M"]), 0)
keep(draw("c-mid", "The circle x^2 + y^2 = 16 cut by the line y = x - 2 through P = (2, 0), with the midpoint M of the chord", "$M$ is the midpoint of the chord, and $OM$ is perpendicular to it.", Z, key="AB", aux="OM", right="M:OB", circ=[(O, 4, "given")], axes=(-4.8, 4.8, -4.8, 4.8), names={"A": "", "B": ""}, at={"M": -70, "P": -40, "O": 135}))
C, P = O, (1.7, .5); Z = {"C": C, "P": P}
for k, d in enumerate((20, 75, 130)):
    a, b = chord(P, d, 3); Z["a%d" % k], Z["b%d" % k] = a, b; Z["m%d" % k] = mid(a, b); assert near(dist(mid(a, b), mid(C, P)), dist(C, P) / 2)
keep(draw("p-ahsme75", "A circle with center C, an inside point P, chords through P and the circle with diameter CP through their midpoints", "The midpoints of the chords lie on the circle with diameter $CP$.", Z, given=" ".join("a%d-b%d" % (k, k) for k in range(3)), circ=[(C, 3, "given"), (mid(C, P), dist(C, P) / 2, "key")], hide=" ".join("%s%d" % (c, k) for c in "ab" for k in range(3)), names={"m%d" % k: "" for k in range(3)}, at={"C": 180, "P": -10}))
Z = {"A": (6.0, 0.0), "Q": mul(deg(110), 4), "O": O, "N": (3.0, 0.0)}; Z["M"] = mid(Z["A"], Z["Q"]); assert near(dist(Z["M"], Z["N"]), 2)
keep(draw("p-midlocus", "A point Q on the circle x^2 + y^2 = 16, the point A = (6, 0), and the circle traced by the midpoint M of AQ", "As $Q$ goes round the large circle, $M$ goes round a circle of half the radius.", Z, given="QA OA OQ", key="NM", circ=[(O, 4, "given"), ("N", 2, "key")], ticks="AM MQ", names={"N": "(3, 0)"}, at={"O": 225, "N": -90, "M": 70}))
c = (4.0, 3.0); r = math.sqrt(5); T1, T2 = tangents(O, c, r); T1, T2 = sorted((T1, T2), key=lambda p: p[1] / p[0]); Z = {"O": O, "C": c, "T": T1, "U": T2, "a": mul(T1, 1.55), "b": mul(T2, 1.4)}; assert near(T1[1] / T1[0], 2 / 11) and near(T2[1] / T2[0], 2)
keep(draw("p-bmt19", "The circle with center (4, 3) and radius root 5 between its two tangents from the origin", "$\\frac yx$ is the slope of a line from the origin. The extreme slopes are the tangents.", Z, key="Oa", key2="Ob", aux="CT CU", circ=[("C", r, "given")], right="T:OC U:OC", axes=(-1, 7, -1, 6), names={"T": "", "U": "", "C": "(4, 3)"}, hide="a b", at={"O": 225, "C": 40}))
C = (5.0, 12.0); Z = {"O": O, "C": C, "F": pt(C, unit(sub(O, C)), 14)}; assert near(norm(Z["F"]), 1)
keep(draw("p-lehigh20", "The circle with center (5, 12) and radius 14, with the origin inside it, 13 from the center", "The origin is inside the circle, $13$ from the center.", Z, given="CO", key="OF", circ=[("C", 14, "given")], lens="CO=13", names={"C": "(5, 12)", "F": ""}, at={"O": 0, "C": 90}))
l = ab(3, 4, -25, -1, 7.5); F = foot(O, *l); Z = {"O": O, "Q": F, "P": mul(unit(F), 2), "a": l[0], "b": l[1]}; assert near(norm(F), 5)
keep(draw("p-line-dist", "The circle of radius 2 about the origin and the line 3x + 4y = 25, with the perpendicular from the center", "The shortest segment lies on the perpendicular from the center to the line.", Z, given="ab OP", key="PQ", right="Q:Oa", circ=[(O, 2, "given")], hide="a b", lens="OP=2", at={"P": 130, "Q": 60, "O": 225}))
def ext(r1, r2, d):
    """Circles of radii r1, r2 with centers d apart on a common tangent (the x-axis)."""
    L = math.sqrt(d * d - (r1 - r2) ** 2); return {"A": (0.0, float(r1)), "B": (L, float(r2)), "P": (0.0, 0.0), "Q": (L, 0.0), "F": (0.0, float(r2))}, L
Z, L = ext(8, 3, 13); assert near(L, 12)
keep(draw("c-ext", "Circles of radii 8 and 3 with centers 13 apart and an external common tangent", "The dashed segment is parallel to the tangent and cuts $8-3=5$ off the larger radius.", Z, given="AP BQ AB", key="PQ", aux="FB", circ=[("A", 8, "given"), ("B", 3, "given")], right="P:AQ Q:BP F:AB", lens="AB=13; AF!=5; FP!=3", names={k: "" for k in Z}))
Z, L = ext(14, 4, 26); assert near(L, 24)
keep(draw("p-ahsme71", "Pulleys of radii 14 and 4 with a straight part of the belt, 24 long, touching both", "The straight part of the belt is $24$, and the dashed segment is parallel to it.", Z, given="AP BQ", key="AB", key2="PQ", aux="FB", circ=[("A", 14, "given"), ("B", 4, "given")], right="P:AQ Q:BP F:AB", lens="PQ=24; AF!=10; FP!=4; AB=d", names={k: "" for k in Z}))
Z, L = ext(9, 2, 11); Z = {"P": Z["A"], "O": Z["B"], "E": Z["P"], "D": Z["Q"], "F": Z["F"], "Q": pt(Z["A"], unit(sub(Z["B"], Z["A"])), 9)}; assert near(L, 2 * math.sqrt(18))
keep(draw("p-pumac20", "Two tangent circles with centers O and P, touching at Q, and an external common tangent DE", "$ODEP$ is a right trapezoid. The circles are not drawn to scale.", Z, given="PODEP", aux="OF", circ=[("P", 9, "given"), ("O", 2, "given")], fill="ODEP", right="E:PD D:OE", lens="OD!=1; PE!=r", names={"F": ""}, at={"Q": 60, "O": 50}))
Z = {"A": (1.0, 0.0), "B": (0.0, 1.0), "C": (-1.0, -1.0), "O": (-1 / 6, -1 / 6), "a": (-1.05, -1.05), "b": (1.0, 1.0)}; R = math.sqrt(25 / 18); assert all(near(dist(Z["O"], Z[k]), R) for k in "ABC")
keep(draw("r-umd15", "The circle through (1, 0), (0, 1) and (-1, -1) with its center (h, h) on the line y = x", "The center is on the line $y=x$, the perpendicular bisector of the segment from $(1,0)$ to $(0,1)$.", Z, given="AB", aux="Cb", key="OA OB OC", circ=[("O", R, "given")], hide="a b", names={"A": "(1, 0)", "B": "(0, 1)", "C": "(−1, −1)", "O": "(h, h)"}, at={"O": 150, "A": 0, "B": 90, "C": 225}))
Z = {"A": (3.0, 0.0), "B": (0.0, 3.0), "C": (2.6, 4.4), "a": (7.2, -.2), "b": (-.4, 7.4)}; Z["F"] = foot(Z["C"], Z["A"], Z["B"]); assert near(polyarea([Z[k] for k in "ABC"]), 6)
keep(draw("r-amc09", "Triangle ABC with A = (3, 0), B = (0, 3) and C on the line x + y = 7", "$C$ moves along a line parallel to $AB$, so the height does not change.", Z, given="CABC", key2="ab", key="CF", right="F:CA", axes=(-1, 8, -1, 8), hide="a b", names={"F": ""}, at={"A": -90, "B": 180}))
Z = {"A": (-5.0, 0.0), "B": (25.0, 0.0), "C": (10.0, 0.0), "T": (10.0, 15.0)}
keep(draw("r-ahsme94", "The circle with diameter from (-5, 0) to (25, 0), its center and its highest point", "The center is $(10,0)$ and the radius is $15$.", Z, given="AB", key="CT", circ=[("C", 15, "given")], right="C:BT", lens="CT=15", names={"A": "(−5, 0)", "B": "(25, 0)", "C": "(10, 0)", "T": "(x, 15)"}, at={"C": -90, "A": -60, "B": -120}))
q = math.sqrt(2); Z = {"O": O, "C": (q, 0.0), "T": (q / 2, q / 2), "U": (q / 2, -q / 2), "a": (-1.2, -1.2), "b": (1.9, 1.9), "c": (-1.2, 1.2), "d": (1.9, -1.9)}
keep(draw("r-lehigh07", "The lines y = x and y = -x and the circle of radius 1 centered on the x-axis and tangent to both", "The last position at which the circle still meets the lines.", Z, given="ab cd", key="CT CU", circ=[("C", 1, "given")], right="T:OC U:OC", axes=(-1.4, 2.8, -2, 2), hide="a b c d", names={"T": "", "U": "", "C": "(A, 0)"}, lens="CT!=1", at={"C": -60, "O": 200}))
def commons(r1, r2, d):
    """The common tangent lines of circles about (0, 0) and (d, 0): (direction, foot on the first, foot on the second)."""
    out = []
    for s in (1, -1):
        c = (r1 - s * r2) / d
        if abs(c) > 1 + 1e-12: continue
        for sg in (1, -1) if 1 - c * c > 1e-12 else (1,): n = (c, sg * math.sqrt(max(0, 1 - c * c))); out.append((n, mul(n, r1), add((d, 0.0), mul(n, s * r2))))
    return out
L = commons(2, 3, 5); assert len(L) == 3; Z = {"A": O, "B": (5.0, 0.0)}; ks = []
for k, (n, p, q) in enumerate(L):
    u = perp(n); m_ = [dot(sub(x, p), u) for x in (p, q)]; Z["u%d" % k], Z["v%d" % k] = pt(p, u, min(m_) - (1.2 if k < 2 else 3)), pt(p, u, max(m_) + (1.2 if k < 2 else 3)); ks.append("u%d-v%d" % (k, k))
keep(draw("r-ahsme90", "Touching circles of radius 2 about A and radius 3 about B with their three common tangents", "The lines $2$ from $A$ and $3$ from $B$ are the common tangents of these circles.", Z, given="AB", key=" ".join(ks), circ=[("A", 2, "given"), ("B", 3, "given")], hide=" ".join(x for w in ks for x in w.split("-")), at={"A": 180, "B": 0}))
L = commons(2, 3, 6); assert len(L) == 4; Z = {"A": O, "B": (6.0, 0.0)}; ks = []
for k, (n, p, q) in enumerate(L):
    u = perp(n); m_ = [dot(sub(x, p), u) for x in (p, q)]; Z["u%d" % k], Z["v%d" % k] = pt(p, u, min(m_) - 1.4), pt(p, u, max(m_) + 1.4); ks.append("u%d-v%d" % (k, k))
keep(draw("r-lehigh10", "Separate circles of radius 2 about (0, 0) and radius 3 about (6, 0) with their four common tangents", "Two external and two internal common tangents.", Z, given="AB", key=" ".join(ks[:2]), key2=" ".join(ks[2:]), circ=[("A", 2, "given"), ("B", 3, "given")], hide=" ".join(x for w in ks for x in w.split("-")), names={"A": "(0, 0)", "B": "(6, 0)"}, at={"A": 180, "B": 0}))
n, p, q = commons(4, 5, 15)[2]; Z = {"A": O, "B": (15.0, 0.0), "P": p, "Q": q}; assert near(dist(p, q), 12); Z["F"] = add(Z["B"], sub(p, q)); assert near(dist(Z["F"], O), 9)
keep(draw("r-lehigh17", "Circles of radii 4 and 5 with centers 15 apart and an internal common tangent PQ", "The dashed segment is parallel to $PQ$. The right triangle has hypotenuse $15$ and one leg $4+5$.", Z, given="AF BQ AB", key="PQ", aux="FB", circ=[("A", 4, "given"), ("B", 5, "given")], right="P:AQ Q:BP F:AB", lens="AP=4; PF=5; AB=15", names={"F": "", "A": "", "B": ""}))
Z = {"O": O, "C": (6.0, 0.0), "A": (3.0, 4.0), "B": (3.0, -4.0), "M": (3.0, 0.0)}
keep(draw("r-common-chord", "The circle x^2 + y^2 = 25 and a circle centered at (6, 0) with a common chord of length 8", "The chord is perpendicular to the line of centers, and half of it is $4$.", Z, given="OC", key="AB", key2="CA", aux="OA", circ=[(O, 5, "given"), ("C", 5, "given")], right="M:CA", lens="MA!=4; OA=5", names={"M": "", "C": "(6, 0)", "A": "(3, 4)", "B": "(3, −4)"}, at={"O": 200, "C": -20}))
k = 12 + 6 * math.sqrt(2); r = k - 6; Z = {"C": (0.0, k), "T": (0.0, 6.0), "F": foot((0.0, k), O, (1.0, 1.0)), "O": O, "a": (24.0, 24.0), "b": (-24.0, 24.0), "c": (9.0, 6.0), "d": (-9.0, 6.0)}; assert near(dist(Z["C"], Z["F"]), r)
keep(draw("r-amc05", "A circle with center (0, k) tangent to y = x, y = -x and y = 6", "The distances from $(0,k)$ to $y=6$ and to $y=x$ are equal.", Z, given="ab"[0] + "O" + "b cd", key="CT CF", aux="TO", circ=[("C", r, "given")], right="T:Cc F:CO", hide="a b c d", names={"C": "(0, k)", "T": "", "F": ""}, lens="CT!=k − 6; OT!=6", at={"O": -90, "C": 90}))
Z = {"A": O, "B": (6.0, 0.0)}; r1, r2 = 3.0, 1.6; x = (36 + 9 - r2 * r2) / 12; Z["X"], Z["Y"], Z["P"] = (x, 3.6), (x, -3.6), (x, 2.3); Z["F"] = (x, 0.0); assert near(dist(Z["P"], O) ** 2 - 9, dist(Z["P"], Z["B"]) ** 2 - r2 * r2)
t1 = max(tangents(Z["P"], O, r1), key=lambda p: p[1]); t2 = max(tangents(Z["P"], Z["B"], r2), key=lambda p: p[1]); Z["S"], Z["T"] = t1, t2; assert near(dist(Z["P"], t1), dist(Z["P"], t2))
keep(draw("r-radical", "Two circles and the line of points with equal power to both, perpendicular to the line of centers", "From a point $P$ of the line, the tangents $PS$ and $PT$ are equal.", Z, given="AB", key="XY", key2="PS PT", circ=[("A", r1, "given"), ("B", r2, "given")], right="F:BX", hide="X Y", ticks="PS PT", names={"F": "", "A": "", "B": ""}, at={"P": 30}))
h = 1.9; R = math.hypot(h, 2.4); a = 1.0; assert True
c_ = 60.0; assert near(math.sqrt(c_ ** 2 + 121), 61)
h = (5.0 ** 2 - 1) / 2 / 1; h = 2.4; q = math.sqrt((h + 1) ** 2 - h * h); Z = {"C": (h, 0.0), "O": O, "A": (0.0, q), "B": (0.0, -q), "T": (-1.0, 0.0)}; assert near(dist(Z["C"], Z["A"]), h + 1)
keep(draw("ch-hmmt21", "A circle with center (h, 0) through two points of the y-axis, just containing the unit circle about the origin", "The extreme position, not to scale: the unit circle touches the large circle from inside.", Z, given="CT", key="CA", circ=[("C", h + 1, "given"), (O, 1, "key")], axes=(-1.8, 6.4, -3.9, 3.9), names={"C": "(h, 0)", "A": "(0, 11)", "B": "(0, −11)", "T": ""}, lens="CA=R", at={"O": 45, "C": -70, "A": 130, "B": 220}))
c = (3.0, 3.0); r = math.sqrt(6); T = max(tangents(O, c, r), key=lambda p: p[1] / p[0]); Z = {"O": O, "C": c, "T": T, "b": mul(T, 1.6)}; assert near(T[1] / T[0], 3 + 2 * math.sqrt(2))
keep(draw("ch-ahsme84", "The circle with center (3, 3) and radius root 6 and the steeper tangent to it from the origin", "The steepest line from the origin that meets the circle is a tangent.", Z, key="Ob", aux="CT", circ=[("C", r, "given")], right="T:OC", axes=(-1, 6.4, -1, 6), names={"T": "", "C": "(3, 3)"}, hide="b", at={"O": 225}))
c = (5.0, 0.0); T = max(tangents(O, c, 4), key=lambda p: p[1]); Z = {"O": O, "C": c, "T": T, "b": mul(T, 1.7)}; assert near((T[1] / T[0]) ** 2, 16 / 9)
keep(draw("ch-smt23", "The circle with center (5, 0) and radius 4 and a tangent to it from the origin", "The largest value of $\\frac ba$ is the slope of the tangent.", Z, given="OC", key="Ob", aux="CT", circ=[("C", 4, "given")], right="T:OC", axes=(-1, 10, -4.6, 5.6), names={"T": "(a, b)", "C": "(5, 0)"}, hide="b", lens="CT=4; OC!=5", at={"O": 225, "T": 120, "C": -60}))
s = 1 - math.sqrt(21) / 6; Z = {"M": (-20.0, -15.0), "O": O}; Z["G"] = (20.0, -15 + 40 * s); F = foot(O, Z["M"], Z["G"]); Z["F"] = F; assert near(norm(F), 10) and Z["G"][1] < 0
Z["m"], Z["g"] = (-20.0, 0.0), (20.0, 0.0)
keep(draw("ch-amc25", "The circle of radius 10 about the origin with a tangent line of sight from (-20, -15) to (20, -g)", "The line of sight touches the circle, which has radius $10$.", Z, given="mg", key="MG", aux="Mm Gg OF", circ=[(O, 10, "given")], right="F:OG", lens="Mm=15; mO!=20; Og!=20; gG=g", names={"M": "(−20, −15)", "G": "(20, −g)", "F": "", "m": "", "g": ""}, at={"O": 90}))
B = (8.0, 15.0); u = unit(B); Z = {"O": O, "C": B, "P": mul(u, 3), "Q": sub(B, mul(u, 5))}; assert near(dist(Z["P"], Z["Q"]), 9)
keep(draw("ch-lehigh24", "The circle of radius 3 about the origin and the circle of radius 5 about (8, 15), with the shortest segment between them", "The centers are $17$ apart, and the shortest $PQ$ lies on the line of centers.", Z, given="OP QC", key="PQ", circ=[(O, 3, "given"), ("C", 5, "given")], lens="OP=3; QC=5", names={"C": "(8, 15)"}, at={"O": 180, "C": 20, "P": 150, "Q": -20}))
A, B = O, (1.0, 2.0); u = unit(B); s5 = math.sqrt(5); X, Y = mul(u, -1), mul(u, s5 + 2); m_ = mid(X, Y); r = (3 + s5) / 2; assert near(r, dist(m_, A) + 1) and near(r, dist(m_, B) + 2)
Z = {"A": A, "B": B, "X": X, "Y": Y}
keep(draw("ch-lehigh05", "The circles of radius 1 about the origin and radius 2 about (1, 2) inside the smallest circle that contains both", "The centers are $A=(0,0)$ and $B=(1,2)$. The diameter $XY$ of the large circle is $1+\\sqrt5+2$.", Z, key="XY", circ=[(A, 1, "given"), (B, 2, "given"), (m_, r, "key")], at={"A": -20, "B": 0}))
# more figures, 2026-12-25
O = (0.0, 0.0)
def cut(a, b, c, x0, x1, y0, y1):                                    # the part of the line ax + by = c in a box
    q = []
    if abs(b) > 1e-9: q += [(x, (c - a * x) / b) for x in (x0, x1)]
    if abs(a) > 1e-9: q += [((c - b * y) / a, y) for y in (y0, y1)]
    q = sorted({(round(x, 9), round(y, 9)) for x, y in q if x0 - 1e-6 <= x <= x1 + 1e-6 and y0 - 1e-6 <= y <= y1 + 1e-6}); return q[0], q[-1]
Z = {"R": (6.0, 0.0), "S": (0.0, 8.0), "Q": O, "M": (3.0, 4.0)}
keep(draw("open-which", "The circle through (0,0), (6,0) and (0,8), with the segment from (6,0) to (0,8) as a diameter", "The right angle at the origin stands on a diameter.", Z, given="RQS", key="RS", circ=[("M", 5, "given")], right="Q:RS", names={"R": "(6, 0)", "S": "(0, 8)", "Q": "(0, 0)", "M": "(3, 4)"}, at={"R": -30, "S": 150, "Q": 215, "M": 30}))
Z = {"P": (1.0, 2.0)}; l_ = cut(3, 4, 1, -2, 3, -2, 2); Z["U"], Z["V"] = l_; Z["F"] = foot(Z["P"], *l_); assert near(dist(Z["P"], Z["F"]), 2)
keep(draw("c-dist", "The point (1,2), the line 3x + 4y = 1 and the perpendicular from the point to the line", "The distance is measured along the perpendicular.", Z, given="UV", key="PF", right="F:PV", axes=(-2, 3, -2, 2.6), names={"P": "(1, 2)", "F": ""}, hide="UV", at={"P": 60}, lens="PF+=2"))
Z = {"U": (0.0, 5.0), "V": (12.0, 0.0), "O": O}; Z["F"] = foot(O, Z["U"], Z["V"]); assert near(dist(O, Z["F"]), 60 / 13)
keep(draw("p-ahsme61b", "The line 5x + 12y = 60 with intercepts (0,5) and (12,0), and the perpendicular to it from the origin", "The nearest point of the line is the foot $F$ of the perpendicular from the origin.", Z, given="UV", key="OF", right="F:OV", axes=(-1, 13, -1, 6), names={"U": "5", "V": "12"}, at={"U": 200, "V": -90, "O": 220, "F": 60}))
Z = {"P": (3.0, 1.0), "M": (1.0, -2.0), "Q": (-1.0, -5.0)}
keep(draw("c-reflect", "The point (3,1), its image (-1,-5) and their midpoint (1,-2)", "$(1,-2)$ is the midpoint of the point and its image.", Z, key="PQ", ticks="PM MQ", axes=(-2, 4, -5.5, 2), names={"P": "(3, 1)", "M": "(1, −2)", "Q": "(−1, −5)"}, at={"P": 20, "M": -10, "Q": -10}))
b1 = cut(1, -3, -11, -12, 4, -6, 6); b2 = cut(1, 3, -11, -12, 4, -6, 6)
Z = {"A": b1[0], "B": b1[1], "C": b2[0], "D": b2[1], "E": (-11.0, 0.0)}
keep(draw("p-ahsme92", "The line x - 3y + 11 = 0 and its mirror image in the x-axis", "The line (solid) and its image, which meet on the $x$-axis.", Z, given="AB", key="CD", axes=(-12.5, 4.5, -6, 6), hide="ABCDE"))
Z = {"M": (3.0, -2.0), "P": (6.0, 2.0)}; assert near(dist(Z["M"], Z["P"]), 5)
keep(draw("c-radius", "The circle with center (3,-2) and radius 5", "Center $(3,-2)$ and radius $5$.", Z, key="MP", circ=[("M", 5, "given")], axes=(-3, 9, -8, 4), names={"M": "(3, −2)", "P": ""}, at={"M": -90}, lens="MP!=5"))
Z = {"M": (1.0, 1.0), "P": (4.0, 5.0)}
keep(draw("c-classify", "The circle with center (1,1) and radius 5, and the point (4,5) on it", "$(4,5)$ is at distance $5$ from the center.", Z, key="MP", circ=[("M", 5, "given")], axes=(-5, 7, -5, 7), names={"M": "(1, 1)", "P": "(4, 5)"}, at={"M": -60, "P": 45}, lens="MP!=5"))
Z = {"M": (1.0, 2.0), "P": (7.0, 1.0)}; Z["A"], Z["B"] = chord(Z["P"], 162, 5, Z["M"]); assert near(dist(Z["P"], Z["A"]) * dist(Z["P"], Z["B"]), 12)
keep(draw("p-power", "The point P = (7,1) outside a circle and a secant from P meeting it at A and B", "Every line through $P$ that meets the circle gives the same product.", Z, given="", key="PB", circ=[("M", 5, "given")], axes=(-5, 9, -4, 8), names={"M": ""}, hide="M", at={"P": -30, "A": 50}))
c_ = 4.0; l_ = cut(1, -1, -c_, -5, 2, -2, 6); Z = {"O": O, "T": (-2.0, 2.0), "U": l_[0], "V": l_[1]}; assert near(dist(O, foot(O, *l_)), math.sqrt(8))
keep(draw("c-tangent", "The line y = x + 4 tangent to the circle with center O and radius root 8", "The radius to the point of tangency is perpendicular to the line.", Z, given="UV", key="OT", circ=[("O", math.sqrt(8), "given")], right="T:OV", axes=(-4.5, 4, -3.5, 6), hide="UV", at={"T": 160, "O": -45}))
r2 = math.sqrt(2); Z = {"O": O, "T": (r2 / 2, r2 / 2), "U": (-.3, r2 + .3), "V": (r2 + .3, -.3)}
keep(draw("p-utah18", "The line x + y = a tangent to the unit circle in the first quadrant", "The distance from $O$ to the line is the radius $1$.", Z, given="UV", key="OT", circ=[("O", 1, "given")], right="T:OV", axes=(-1.3, 2, -1.3, 2), hide="UV", lens="OT!=1", at={"O": 215, "T": 45}))
Z = {"O": O, "M": (3.0, 4.0)}; Z["T"] = mul(deg(math.degrees(math.atan2(4, 3))), 3)
keep(draw("p-tangent-param", "The circle with center O and radius 3 and the circle with center (3,4) and radius 2, touching from outside", "The centers are $3+2=5$ apart.", Z, key="OM", circ=[("O", 3, "given"), ("M", 2, "given")], axes=(-3.5, 5.5, -3.5, 6.5), names={"M": "(3, 4)", "T": ""}, at={"O": 215, "M": 30}, lens="OT!=3; TM!=2"))
d_ = math.sqrt(49); Z = {"A": (4.0, -3.0), "B": (-3.0, 4.0), "U": (5.2, -4.2), "V": (-4.2, 5.2)}; assert near(dist(O, Z["A"]), 5) and near(dist(O, Z["B"]), 5)
keep(draw("r-ahsme57", "The line x + y = 1 crossing the circle with center at the origin and radius 5", "The solutions are the chord without its two endpoints.", Z, aux="UA BV", key="AB", circ=[(O, 5, "aux")], axes=(-5.8, 5.8, -5.8, 5.8), names={"A": "(4, −3)", "B": "(−3, 4)"}, hide="UV", at={"A": -10, "B": 200}))
c1, r1, c2, r2_ = (3.0, -2.0), 4.0, (-2.0, 2.0), 5.0; q = sorted(circle_circle(c1, r1, c2, r2_)); Z = {"A": q[0], "B": q[1]}; assert near((q[1][1] - q[0][1]) / (q[1][0] - q[0][0]), 1.25)
keep(draw("r-lehigh01b", "Two circles meeting at A and B, and the common chord AB", "The line through $A$ and $B$ is where the two equations agree.", Z, key="AB", circ=[(c1, r1, "given"), (c2, r2_, "given")], axes=(-7.5, 7.5, -6.5, 7.5), at={"A": 215, "B": 60}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
keep(draw("p-concentric", "The circle of radius 4 about the origin and the two circles about (6, 8), of radii 6 and 14, that touch it", "The circles about $C$ that touch the first one have radii $6$ and $14$.", {"O": (0.0, 0.0), "C": (6.0, 8.0), "S": (2.4, 3.2), "T": (-2.4, -3.2)}, aux="TC", circ=(((0.0, 0.0), 4.0, "given"), ((6.0, 8.0), 6.0, "key"), ((6.0, 8.0), 14.0, "key2")), at={"O": -30, "C": 60, "S": -20, "T": 170}, width=430))
h11 = math.sqrt(36 - 6.25); E11 = {"A": (-2.5, 0.0), "B": (2.5, 0.0), "O": (0.0, h11), "T": (6.0, h11), "U": (6.0, -2.0), "V": (6.0, 13.0), "M": (3.2, -2.0), "N": (3.2, 13.0)}
assert near(dist(E11["O"], E11["A"]), 6)
keep(draw("p-pumac11", "The circle with its chord AB, a line perpendicular to AB, and the parallel tangent at T", "The lines are perpendicular to $AB$; the last one that meets the circle is tangent at $T$.", E11, given="AB", key="UV", aux="OT MN", circ=(("O", 6.0, "given"),), right="T:OV", hide="UVMN", at={"A": -110, "B": -70, "O": 100, "T": 20}, lens="OT=6"))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/g2_06.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
