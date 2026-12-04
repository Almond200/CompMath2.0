#!/usr/bin/env python3
"""Figures for geometry-2/G2.4 (Cyclic Quadrilaterals II), drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.04-figures.js.

usage: python3 tools/curriculum/figures/g2_04.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.4"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.04-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def angle_at(v, a, b): return math.degrees(math.acos(dot(unit(sub(a, v)), unit(sub(b, v)))))
def side(a, b, p): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])

# The tangent-chord angle: angle XAB equals the inscribed angle ACB, both half the arc AB.
O, r = (0, 0), 4
A, B, C = mul(deg(270), r), mul(deg(20), r), mul(deg(140), r)
X = (5.2, -4)
assert close(dot(sub(X, A), sub(O, A)), 0) and side(A, B, X) * side(A, B, C) < 0
assert close(angle_at(A, X, B), angle_at(C, A, B)) and close(angle_at(A, X, B), 55)
f = Fig("tangent-chord", "A circle with center O, a chord AB, the tangent t at A, and a point C on the other arc; the angle between t and AB equals the angle ACB",
        "$OA\\perp t$ and $OA=OB$, so $\\angle XAB=90^\\circ-\\angle OAB=\\tfrac12\\angle AOB=\\angle ACB$.",
        (-5.6, 6.4, -5.4, 4.8), width=400)
f.circle(O, r); f.seg((-5.2, -4), (6.2, -4)); f.seg(A, B); f.seg(C, A); f.seg(C, B)
f.seg(O, A, "aux"); f.seg(O, B, "aux"); f.right(A, O, X, 9)
f.angle(A, X, B, 1, 30, "key"); f.angle(C, A, B, 1, 30, "key")
f.point(A, "A", at=-90); f.point(B, "B", O); f.point(C, "C", O); f.point(O, "O", at=180); f.point(X, "X", at=-90)
f.tag((-4.8, -4), "t", at=90)
keep(f)

# Perpendicular chords AC and BD at P; A' opposite A makes A'B = CD.
O, r = (0, 0), 4; P = (0.9, -1.2)
xs = math.sqrt(r * r - P[1] ** 2); ys = math.sqrt(r * r - P[0] ** 2)
A, C = (-xs, P[1]), (xs, P[1]); B, D = (P[0], -ys), (P[0], ys); A2 = mul(A, -1)
assert close(dist(A2, B), dist(C, D)) and close(dist(A, B) ** 2 + dist(C, D) ** 2, 4 * r * r)
f = Fig("perpendicular-chords", "Perpendicular chords AC and BD crossing at P, with the point A' diametrically opposite A",
        "$A'$ is opposite $A$. Arc $A'B=180^\\circ-$arc $AB=$ arc $CD$, so $A'B=CD$, and the right triangle $ABA'$ gives $AB^2+CD^2=4R^2$.",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(O, r); f.seg(A, C); f.seg(B, D); f.seg(A, B); f.seg(C, D, "key")
f.seg(A, A2, "aux"); f.seg(A2, B, "key"); f.right(P, C, D, 9); f.right(B, A, A2, 9)
f.ticks(C, D, 1, "key"); f.ticks(A2, B, 1, "key")
for Q, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D"), (A2, "A′")): f.point(Q, n, O)
f.point(P, "P", at=-135); f.point(O, "O", at=150)
keep(f)

# 2012 HMMT February Geometry 4: BD = 3, CD = 13; BA tangent to omega_2, BC tangent to omega_1.
Bp, D, C = (0, 0), (3, 0), (16, 0)
O2 = (9.5, 6.0); r2 = math.hypot(6.5, 6.0)
d = norm(O2); al = math.asin(r2 / d); th = math.atan2(O2[1], O2[0]) + al
A = mul((math.cos(th), math.sin(th)), math.sqrt(d * d - r2 * r2))
m = dot(A, A) / (2 * A[1]); O1 = (0, m)
u = unit(sub(D, A)); E = pt(A, u, line_circle(A, u, O1, m)[1])
assert close(dist(A, O2), r2) and close(dot(sub(A, O2), A), 0) and close(dist(A, O1), m)
assert 0 < dist(A, E) < dist(A, D) and close(dist(E, Bp) / dist(E, D), 4 / math.sqrt(3), 1e-9)
f = Fig("two-circles-tangents", "Two circles through A: BA is tangent to the second circle, and line BDC is tangent to the first circle at B; AD meets the first circle again at E",
        "$\\omega_1$ (left) is tangent to line $BC$ at $B$; $\\omega_2$ (right) is tangent to $BA$ at $A$.",
        (-4.6, 19.4, -4.0, 15.6), width=500)
f.circle(O1, m); f.circle(O2, r2); f.seg((-1.6, 0), C); f.seg(Bp, A); f.seg(A, D)
f.seg(Bp, E, "key"); f.angle(Bp, D, E, 1, 40, "key"); f.angle(A, Bp, D, 1, 40, "key")
f.point(A, "A", at=100); f.point(Bp, "B", at=-120); f.point(C, "C", at=-60); f.point(D, "D", at=-70); f.point(E, "E", at=10)
f.tag(pt(O1, deg(160), m), "ω₁", at=160); f.tag(pt(O2, deg(-30), r2), "ω₂", at=-30)
keep(f)

# The secant-product and tangent-length tests: similar triangles from a point P outside.
def meet(p1, p2, p3, p4):
    d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    a_ = p1[0] * p2[1] - p1[1] * p2[0]; b_ = p3[0] * p4[1] - p3[1] * p4[0]
    return ((a_ * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b_) / d, (a_ * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b_) / d)
f = Fig("secant-tests", "Left: lines from P through A, B and through C, D with triangles PAC and PDB shaded. Right: P, A, B on a line and a point T with PT tangent, triangles PTA and PBT shaded",
        "Left: $PA\\cdot PB=PC\\cdot PD$ makes $PAC$ similar to $PDB$, so the exterior angle at $A$ equals the angle at $D$. Right: $PT^2=PA\\cdot PB$ makes $PTA$ similar to $PBT$, so $\\angle PTA=\\angle ABT$.",
        (-0.6, 27.0, -5.4, 5.6), width=620)
O, r = (10.8, 0.0), 3.2
A, B, C, D = add(O, mul(deg(155), r)), add(O, mul(deg(35), r)), add(O, mul(deg(195), r)), add(O, mul(deg(320), r))
Pp = meet(A, B, C, D)
assert close(dist(Pp, A) * dist(Pp, B), dist(Pp, C) * dist(Pp, D)) and dist(Pp, A) < dist(Pp, B) and dist(Pp, C) < dist(Pp, D) and dist(Pp, O) > r
f.poly([Pp, A, C], "ff"); f.poly([Pp, D, B], "ff2")
f.circle(O, r, "aux"); f.seg(Pp, B); f.seg(Pp, D); f.seg(A, C); f.seg(D, B)
f.point(Pp, "P", at=180); f.point(A, "A", at=100); f.point(B, "B", at=30); f.point(C, "C", at=-110); f.point(D, "D", at=-30)
O2, r2 = (23.0, 0.6), 3.0
A2, B2 = add(O2, mul(deg(200), r2)), add(O2, mul(deg(-30), r2))
u = unit(sub(B2, A2)); P2 = pt(A2, u, -4.0)
tl = math.sqrt(dist(P2, A2) * dist(P2, B2))
cands = [T for T in [add(O2, mul(deg(a / 2), r2)) for a in range(0, 720)] if abs(dist(P2, T) - tl) < 0.02 and T[1] > 0.6]
T2 = min(cands, key=lambda T: abs(dot(sub(T, O2), sub(T, P2))))
assert abs(dot(unit(sub(T2, O2)), unit(sub(T2, P2)))) < 0.02
f.poly([P2, T2, A2], "ff"); f.poly([P2, B2, T2], "ff2")
f.circle(O2, r2, "aux"); f.seg(P2, B2); f.seg(P2, T2, "key"); f.seg(T2, A2); f.seg(T2, B2)
f.point(P2, "P", at=200); f.point(A2, "A", at=-120); f.point(B2, "B", at=-40); f.point(T2, "T", at=90)
keep(f)

def circum(a, b, c):
    d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
    ux = ((a[0]**2 + a[1]**2) * (b[1] - c[1]) + (b[0]**2 + b[1]**2) * (c[1] - a[1]) + (c[0]**2 + c[1]**2) * (a[1] - b[1])) / d
    uy = ((a[0]**2 + a[1]**2) * (c[0] - b[0]) + (b[0]**2 + b[1]**2) * (a[0] - c[0]) + (c[0]**2 + c[1]**2) * (b[0] - a[0])) / d
    return (ux, uy), dist((ux, uy), a)
def tri(B, C, b_ang, c_ang):
    # apex A above BC with base angles b_ang at B and c_ang at C
    a_ang = 180 - b_ang - c_ang; a = dist(B, C)
    c = a * math.sin(math.radians(c_ang)) / math.sin(math.radians(a_ang))
    return pt(B, deg(b_ang), c)

# The tangent at a vertex: B = 70, C = 40; the tangent at A meets line BC at P beyond B, and angle PAB = angle ACB.
B, C = (0.0, 0.0), (5.0, 0.0); A = tri(B, C, 70, 40)
O, R = circum(A, B, C)
u = unit(perp(sub(A, O)))
t = -A[1] / u[1]; P = pt(A, u, t)
assert close(P[1], 0) and P[0] < 0
assert close(angle_at(A, P, B), 40) and close(angle_at(P, A, B), 30)
f = Fig("vertex", "Triangle ABC with its circumcircle; the tangent at A meets line BC at P beyond B, and the angle between the tangent and AB equals the angle at C",
        "The tangent $PA$ and the chord $AB$ make the same angle as the inscribed angle $\\angle ACB=40^\\circ$.",
        (P[0] - 0.4, 5.6, -2.0, 4.4), width=400)
f.circle(O, R, "aux"); f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(P, B, "aux"); f.seg(P, A, "key")
f.angle(A, P, B, 1, 30, "key"); f.angle(C, A, B, 1, 36, "key")
f.point(A, "A", at=90); f.point(B, "B", at=-70); f.point(C, "C", at=-20); f.point(P, "P", at=200)
keep(f)

# 2022 MBMT: DE || BC and the circle DEC tangent to AB at D. Tangency at D means AD^2 = AE*AC.
B, C = (0.0, 0.0), (6.0, 0.0); A = tri(B, C, 40, 70)
s_ = (dist(A, C) / dist(A, B)) ** 2
D, E = lerp(A, B, s_), lerp(A, C, s_)
O, R = circum(D, E, C)
assert close(dot(sub(O, D), sub(B, A)), 0)                    # OD is perpendicular to AB: tangent at D
assert close(angle_at(O, D, E), 80) and close(angle_at(D, A, E), 40)
f = Fig("mbmt22", "Triangle ABC with DE parallel to BC and the circle through D, E, C tangent to AB at D, center O",
        "The circle touches $AB$ at $D$. The tangent $DA$ and the chord $DE$ make $\\angle ADE=\\angle ABC=40^\\circ$, half the arc $DE$.",
        (-0.8, 7.6, -2.6, 6.4), width=400)
f.circle(O, R); f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(D, E, "key")
f.seg(O, D, "aux"); f.seg(O, E, "aux"); f.right(D, O, A, 9)
f.angle(D, A, E, 1, 26, "key"); f.angle(B, A, C, 1, 26, "key")
f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=160)
f.point(E, "E", at=30); f.point(O, "O", at=-60)
keep(f)

# Proving a tangent from lengths: AB = 6, AC = 9, AD = 4, so AB^2 = AD*AC and AB touches circle BCD at B.
A = (0.0, 0.0); C = (9.0, 0.0); D = (4.0, 0.0); B = pt(A, deg(55), 6.0)
O, R = circum(B, C, D)
assert close(dot(sub(O, B), sub(A, B)), 0)
assert close(angle_at(B, A, D), angle_at(C, A, B))
f = Fig("tangent-test", "Triangle ABC with D on AC, AB squared equal to AD times AC, and the circle through B, C, D touching AB at B",
        "$AB^2=AD\\cdot AC$, so $AB$ touches the circle through $B$, $C$, $D$ at $B$, and $\\angle ABD=\\angle ACB$.",
        (-0.8, 10.6, -1.4, 6.9), width=400)
f.circle(O, R, "aux"); f.seg(A, B, "key"); f.seg(B, C); f.seg(A, C); f.seg(B, D)
f.angle(B, A, D, 1, 34, "key"); f.angle(C, A, B, 1, 34, "key")
f.point(A, "A", at=200); f.point(B, "B", at=100); f.point(C, "C", at=-20); f.point(D, "D", at=-100)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_04.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
