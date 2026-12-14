#!/usr/bin/env python3
"""Figures for algebra-2/A2.16 (Trigonometric Identities I): drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.16-figures.js.

usage: python3 tools/curriculum/figures/a2_16.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.16"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.16-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def angle_at(v, a, b):
    u, w = sub(a, v), sub(b, v)
    return math.degrees(math.acos(dot(u, w) / (norm(u) * norm(w))))
def arc(c, r, a0, a1, n=60): return [add(c, mul(deg(a0 + (a1 - a0) * i / n), r)) for i in range(n + 1)]

# 1. One radian: on a circle of radius r about O, the arc from A to B has length r, so the angle AOB is 1 radian.
O = (0.0, 0.0); r = 1.0; one = math.degrees(1.0)
A, B = (r, 0.0), mul(deg(one), r)
assert close(r * math.radians(angle_at(O, A, B)), r)
f = Fig("rad", "A circle with center O and radius r. Two radii OA and OB cut off an arc AB whose length equals the radius r. The angle AOB at the center is one radian, about 57.3 degrees",
        "One radian: the central angle whose arc is as long as the radius.",
        (-1.25, 1.3, -1.25, 1.25), width=320)
f.circle(O, r); f.seg(O, A, "given"); f.seg(O, B, "given")
f.curve(arc(O, r, 0, one), "key")
f.angle(O, A, B, 1, 30); f.angle_label(O, A, B, "1", 30)
for X_, n, at in ((O, "O", 200), (A, "A", 0), (B, "B", 60)): f.point(X_, n, at=at)
f.length(O, A, "r", side=-1, italic=True); f.length(O, B, "r", side=1, italic=True)
f.tag(mul(deg(one / 2), r), "r", at=one / 2)
keep(f)

# 2. The unit circle: the terminal side of theta = 140 degrees meets the circle at P = (cos theta, sin theta) in
#    Quadrant II; the foot H of the perpendicular from P to the x-axis gives the reference angle 40 degrees at O.
th = 140.0
P = deg(th); H = (P[0], 0.0); Xn = (-1.0, 0.0)
assert close(angle_at(O, Xn, P), 180 - th) and P[0] < 0 < P[1]
f = Fig("circle", "The unit circle centered at the origin O with the coordinate axes. The terminal side of an angle theta in Quadrant II meets the circle at P, whose coordinates are cos theta, which is negative, and sin theta. The perpendicular from P meets the x-axis at H. The acute angle between OP and the negative x-axis is the reference angle. The quadrants are numbered I to IV counterclockwise",
        "The unit circle. The terminal side of $\\theta$ meets it at $P=(\\cos\\theta,\\sin\\theta)$; here $\\theta$ is in Quadrant II, so $\\cos\\theta<0<\\sin\\theta$. The angle $\\theta'$ is the reference angle.",
        (-1.45, 1.45, -1.3, 1.3), width=400)
f.arrow((-1.35, 0), (1.38, 0)); f.arrow((0, -1.25), (0, 1.3))
f.circle(O, 1.0); f.seg(O, P, "key"); f.seg(P, H, "aux"); f.right(H, O, P, 9)
f.curve(arc(O, 0.2, 0, th, 50), "key2")
f.angle(O, Xn, P, 1, 44, role="key"); f.angle_label(O, Xn, P, "θ′", 44)
f.angle_label(O, (1, 0), P, "θ", 24)
for X_, n, at in ((O, "O", -45), (P, "P", 120), (H, "H", -90)): f.point(X_, n, at=at)
for (x, y), q in (((0.72, 0.62), "I"), ((-0.42, 0.95), "II"), ((-0.72, -0.62), "III"), ((0.72, -0.62), "IV")):
    X0, Y0 = f.X((x, y)); f.free(X0, Y0, q, size=20)
keep(f)

# 3. Symmetries of the unit circle: P at theta = 35 degrees and its images at 180 - theta (reflection in the y-axis),
#    180 + theta (half-turn about O) and -theta (reflection in the x-axis).
t = 35.0
P, Q, R, S = deg(t), deg(180 - t), deg(180 + t), deg(-t)
assert close(Q[0], -P[0]) and close(Q[1], P[1]) and close(R[0], -P[0]) and close(R[1], -P[1]) and close(S[0], P[0]) and close(S[1], -P[1])
f = Fig("sym", "The unit circle with center O. The point P at angle theta in Quadrant I has three mirror images on the circle: Q at angle 180 degrees minus theta, the reflection of P in the y-axis; R at angle 180 degrees plus theta, the reflection of P through O; and S at angle minus theta, the reflection of P in the x-axis. PQRS is a rectangle centered at O",
        "The symmetries of the circle. From $P=(x,y)$ at angle $\\theta$: $Q=(-x,y)$ at $180^\\circ-\\theta$, $R=(-x,-y)$ at $180^\\circ+\\theta$, $S=(x,-y)$ at $-\\theta$.",
        (-1.45, 1.45, -1.3, 1.3), width=400)
f.arrow((-1.35, 0), (1.38, 0)); f.arrow((0, -1.25), (0, 1.3))
f.circle(O, 1.0)
f.seg(O, P, "key"); f.seg(O, Q, "key2"); f.seg(O, R, "aux"); f.seg(O, S, "aux")
f.seg(P, Q, "aux"); f.seg(P, S, "aux")
f.angle(O, (1, 0), P, 1, 34); f.angle_label(O, (1, 0), P, "θ", 34)
f.angle(O, (-1, 0), Q, 1, 34, role="key2"); f.angle_label(O, (-1, 0), Q, "θ", 34)
for X_, n, at in ((O, "O", -60), (P, "P", 35), (Q, "Q", 145), (R, "R", 215), (S, "S", -35)): f.point(X_, n, at=at)
keep(f)

# 4. The cosine of a difference: P at alpha and Q at beta on the unit circle (left); after rotating through -beta,
#    Q goes to Q' = (1, 0) and P to P' at alpha - beta (right). The chords PQ and P'Q' are equal.
al, be = 115.0, 40.0
P, Q = deg(al), deg(be)
C2 = (2.75, 0.0); P2, Q2 = add(C2, deg(al - be)), add(C2, (1.0, 0.0))
assert close(dist(P, Q), dist(P2, Q2)) and close(dist(P, Q) ** 2, 2 - 2 * math.cos(math.radians(al - be)))
f = Fig("dist", "Two unit circles side by side. On the left, P at angle alpha and Q at angle beta, with the chord PQ. On the right, the same picture rotated about the center through minus beta: Q goes to Q prime on the positive x-axis and P to P prime at angle alpha minus beta. The chords PQ and P prime Q prime have the same length",
        "Rotating through $-\\beta$ carries $Q$ to $Q'=(1,0)$ and $P$ to $P'$ at angle $\\alpha-\\beta$, and keeps the chord's length.",
        (-1.3, 4.0, -1.25, 1.35), width=460)
for c, pp, qq, a_lab in ((O, P, Q, None), (C2, P2, Q2, None)):
    f.circle(c, 1.0); f.seg(add(c, (-1.2, 0)), add(c, (1.25, 0)), "aux")
    f.seg(c, pp, "given"); f.seg(c, qq, "given"); f.seg(pp, qq, "key")
f.angle(O, (1, 0), Q, 1, 22, role="key2"); f.angle_label(O, (1, 0), Q, "β", 22)
f.angle(O, Q, P, 1, 30); f.angle_label(O, Q, P, "α−β", 30)
f.angle(C2, Q2, P2, 1, 30); f.angle_label(C2, Q2, P2, "α−β", 30)
for X_, n, at in ((O, "O", -90), (P, "P", 115), (Q, "Q", 40), (C2, "O", -90), (P2, "P′", 75), (Q2, "Q′", -30)): f.point(X_, n, at=at)
keep(f)

# 5. The angle between two lines: l1 through A with inclination alpha (slope 2), l2 through B with inclination beta
#    (slope 1/3); they meet at P = (1, 1), and the angle APB is alpha - beta = 45 degrees (exterior angle at A).
A, B, P = (0.5, 0.0), (-2.0, 0.0), (1.0, 1.0)
al, be = math.degrees(math.atan(2)), math.degrees(math.atan(1 / 3))
assert close((P[1] - A[1]) / (P[0] - A[0]), 2) and close((P[1] - B[1]) / (P[0] - B[0]), 1 / 3)
assert close(angle_at(P, A, B), al - be) and close(al - be, 45)
L1a, L1b = pt(A, unit((1, 2)), -0.35), pt(A, unit((1, 2)), 1.55)
L2a, L2b = pt(B, unit((3, 1)), -0.3), pt(B, unit((3, 1)), 3.9)
f = Fig("lines", "Two lines cross the x-axis at B and A, with B to the left of A, and meet above the axis at P. The line through A rises at the angle alpha to the positive x-direction and the line through B at the smaller angle beta. In the triangle ABP the angle at P equals alpha minus beta",
        "Lines with inclinations $\\alpha>\\beta$ meet at the angle $\\alpha-\\beta$: in triangle $ABP$, the exterior angle at $A$ is $\\alpha=\\beta+\\angle APB$.",
        (-2.6, 2.0, -0.45, 2.1), width=420)
f.arrow((-2.5, 0), (1.9, 0)); f.seg(L1a, L1b, "key"); f.seg(L2a, L2b, "key2")
f.angle(A, (1.5, 0), P, 1, 26); f.angle_label(A, (1.5, 0), P, "α", 26)
f.angle(B, (1.5, 0), P, 1, 44, role="key2"); f.angle_label(B, (1.5, 0), P, "β", 44)
f.angle(P, A, B, 1, 30, role="given"); f.angle_label(P, A, B, "α−β", 30)
for X_, n, at in ((A, "A", -60), (B, "B", -90), (P, "P", 100)): f.point(X_, n, at=at)
keep(f)

# --- Added for visual problems (diagram rule, owner 2026-12-12) ---

# p-duke18 (2018 Duke Math Meet Individual #6): right angle at B, D on AB with DB = 1 and AD = 3, BC = a.
#    The angle ACD is the difference of the angles ACB and DCB. Drawn with the answer a = 2.
B, C, A, D = (0.0, 0.0), (2.0, 0.0), (0.0, 4.0), (0.0, 1.0)
t1, t2 = math.radians(angle_at(C, B, A)), math.radians(angle_at(C, B, D))
assert close(math.tan(t1), 4 / 2) and close(math.tan(t2), 1 / 2) and close(math.sin(t1 - t2), 3 / 5)
f = Fig("difference", "A right triangle ABC with the right angle at B: B at the lower left, C to its right, A above B. The point D lies on AB, 1 above B and 3 below A. Segments from C to A and to D make the angle ACD between them",
        "The angle $ACD$ is the angle $ACB$ minus the angle $DCB$, and $\\tan\\angle ACB=\\frac4a$, $\\tan\\angle DCB=\\frac1a$.",
        (-1.0, 3.0, -0.8, 4.6), width=260)
f.seg(A, B); f.seg(B, C); f.seg(A, C); f.seg(D, C, "key"); f.right(B, C, A, 9)
f.angle(C, D, A, 1, 34, role="key2")
f.length(A, D, "3", side=1); f.length(D, B, "1", side=1); f.length(B, C, "a", side=-1, italic=True)
for X_, n, at in ((A, "A", 90), (B, "B", 225), (C, "C", -30), (D, "D", 180)): f.point(X_, n, at=at)
keep(f)

# r-smt21 (2021 SMT Geometry #5): square ABCD of side 1; E on ray AB beyond B with angle BCE = 20 degrees, F on ray
#    AD beyond D with angle DCF = 25 degrees. AE = 1 + tan 20, AF = 1 + tan 25 and (1 + tan 20)(1 + tan 25) = 2.
A, B, C, D = (0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)
E = (1 + math.tan(math.radians(20)), 0.0); F = (0.0, 1 + math.tan(math.radians(25)))
assert close(angle_at(C, B, E), 20) and close(angle_at(C, D, F), 25) and close(E[0] * F[1] / 2, 1)
f = Fig("tan-square", "A unit square ABCD with A at the lower left, B lower right, C upper right and D upper left. The line AB is extended past B to E and the line AD past D to F. The segment CE makes the angle 20 degrees with CB, and CF makes 25 degrees with CD. The right triangle EAF is shaded",
        "$BE=\\tan20^\\circ$ and $DF=\\tan25^\\circ$, so the right triangle $EAF$ has legs $1+\\tan20^\\circ$ and $1+\\tan25^\\circ$.",
        (-0.4, 1.7, -0.35, 1.75), width=300)
f.poly([A, E, F], "ff")
f.seg(A, E); f.seg(A, F); f.seg(B, C); f.seg(C, D); f.seg(C, E, "key"); f.seg(C, F, "key"); f.seg(E, F, "aux")
f.angle(C, B, E, 1, 30); f.angle_label(C, B, E, "20°", 30)
f.angle(C, D, F, 1, 30, role="key2"); f.angle_label(C, D, F, "25°", 30)
for X_, n, at in ((A, "A", 225), (B, "B", -90), (C, "C", 45), (D, "D", 180), (E, "E", -60), (F, "F", 150)): f.point(X_, n, at=at)
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_16.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
