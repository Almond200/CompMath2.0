#!/usr/bin/env python3
"""Figures for geometry-2/G2.5 (Ptolemy's Theorem and Stewart's Theorem), drawn with figlib from exact
coordinates. Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.05-figures.js.

usage: python3 tools/curriculum/figures/g2_05.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def angle_at(v, a, b): return math.degrees(math.acos(max(-1, min(1, dot(unit(sub(a, v)), unit(sub(b, v)))))))
def side(a, b, p): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
def inter(p1, p2, p3, p4):
    d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    a = p1[0] * p2[1] - p1[1] * p2[0]; b = p3[0] * p4[1] - p3[1] * p4[0]
    return ((a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d)
def rot(v, deg_):
    c, s = math.cos(math.radians(deg_)), math.sin(math.radians(deg_)); return (v[0] * c - v[1] * s, v[0] * s + v[1] * c)

# Ptolemy: E on BD with angle BAE = angle CAD; ABE ~ ACD and ABC ~ AED.
O, r = (0, 0), 4
A, B, C, D = mul(deg(200), r), mul(deg(290), r), mul(deg(15), r), mul(deg(105), r)
alpha = angle_at(A, C, D)
sgn = 1 if side(A, B, D) > 0 else -1
E = inter(A, add(A, rot(sub(B, A), sgn * alpha)), B, D)
assert close(angle_at(A, B, E), alpha) and 0 < dist(B, E) < dist(B, D)
assert close(dist(B, E), dist(A, B) * dist(C, D) / dist(A, C)) and close(dist(E, D), dist(A, D) * dist(B, C) / dist(A, C))
f = Fig("ptolemy-proof", "A cyclic quadrilateral ABCD with the point E on diagonal BD chosen so that angle BAE equals angle CAD",
        "$\\angle BAE=\\angle CAD$. Triangles $ABE$ and $ACD$ are similar, and so are $ABC$ and $AED$; the two give $BE$ and $ED$.",
        (-4.9, 4.9, -4.9, 4.9), width=400)
f.circle(O, r); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(A, C); f.seg(B, D); f.seg(A, E, "key")
f.angle(A, B, E, 1, 30, "key"); f.angle(A, C, D, 1, 52, "key")
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, O)
f.point(E, "E", at=0)
keep(f)

# Ptolemy's inequality: not cyclic; E off BD.
A, B, C, D = (-4.0, 0.0), (0.4, -3.2), (4.2, 0.6), (-0.6, 2.2)
alpha = angle_at(A, C, D); k = dist(A, D) / dist(A, C)
sgn = 1 if side(A, B, D) > 0 else -1
E = add(A, mul(rot(sub(B, A), sgn * alpha), k))
assert close(dist(B, E), dist(A, B) * dist(C, D) / dist(A, C)) and close(dist(E, D), dist(A, D) * dist(B, C) / dist(A, C))
assert dist(B, E) + dist(E, D) > dist(B, D) + 0.2
f = Fig("ptolemy-inequality", "A convex quadrilateral ABCD that is not cyclic, with the point E built as in the proof, off the diagonal BD",
        "$ABE$ is similar to $ACD$ and $ABC$ to $AED$, as before, but $E$ is not on $BD$: $BD<BE+ED$.",
        (-5.2, 5.4, -4.6, 3.6), width=400)
f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(A, C); f.seg(B, D)
f.seg(A, E, "key"); f.seg(B, E, "aux"); f.seg(E, D, "aux")
f.angle(A, B, E, 1, 34, "key"); f.angle(A, C, D, 1, 34, "key")
f.point(A, "A", at=180); f.point(B, "B", at=-90); f.point(C, "C", at=0); f.point(D, "D", at=90); f.point(E, "E", at=20)
keep(f)

# The Simson line: P on arc BC; feet D, E, F collinear.
O, r = (0, 0), 4
A, B, C, P = mul(deg(100), r), mul(deg(200), r), mul(deg(330), r), mul(deg(260), r)
D, E, F = foot(P, B, C), foot(P, C, A), foot(P, A, B)
assert close(side(D, E, F), 0, 1e-9) and dot(sub(F, A), sub(B, A)) > dot(sub(B, A), sub(B, A))
f = Fig("simson", "Triangle ABC with a point P on arc BC of its circumcircle; the feet D, E, F of the perpendiculars from P to BC, CA and line AB lie on one line",
        "$D$, $E$, $F$ are the feet of the perpendiculars from $P$; side $AB$ is extended beyond $B$ to $F$. Dashed: the three perpendiculars.",
        (-6.4, 5.6, -5.4, 5.2), width=420)
f.circle(O, r); f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(B, F)
f.seg(P, D, "aux"); f.seg(P, E, "aux"); f.seg(P, F, "aux")
u = unit(sub(E, F)); f.seg(pt(F, u, -0.8), pt(E, u, 0.8), "key")
f.right(D, P, C, 8); f.right(E, P, A, 8); f.right(F, P, A, 8)
f.point(A, "A", O); f.point(B, "B", at=150); f.point(C, "C", O); f.point(P, "P", O)
f.point(D, "D", at=60); f.point(E, "E", at=30); f.point(F, "F", at=180)
keep(f)

# Stewart: D at 0 on the number line, B = -m, C = n, foot H = h, AH = k.
m, n, h, k = 3.0, 5.0, 1.4, 3.6
B, C, D, H, A = (-m, 0), (n, 0), (0, 0), (h, 0), (h, k)
b2, c2, d2 = dist(A, C) ** 2, dist(A, B) ** 2, dist(A, D) ** 2
assert close(b2 * m + c2 * n, (m + n) * (d2 + m * n))
f = Fig("stewart", "Triangle ABC with the cevian AD and the altitude AH; BD = m, DC = n, AD = d",
        "With $D$ at $0$ on line $BC$: $B=-m$, $C=n$, and the foot $H$ of the altitude at $h$. The right triangles $ABH$, $ADH$, $ACH$ share the leg $AH$.",
        (-4.0, 6.0, -1.4, 4.6), width=420)
f.seg(A, B); f.seg(A, C); f.seg(B, C); f.seg(A, D, "key"); f.seg(A, H, "aux"); f.right(H, A, C, 9)
f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=-90); f.point(H, "H", at=-90)
f.length(B, D, "m", side=-1, italic=True); f.length(D, C, "n", side=-1, italic=True)
f.length(A, B, "c", side=1, italic=True); f.length(C, A, "b", side=1, italic=True); f.length(D, A, "d", side=1, italic=True)
keep(f)

# Brahmagupta: lines DA and CB meet at E beyond A and B; EAB ~ ECD.
O, r = (0, 0), 4
A, B, C, D = mul(deg(128), r), mul(deg(62), r), mul(deg(-28), r), mul(deg(208), r)
E = inter(D, A, C, B)
assert dist(E, A) < dist(E, D) and dist(E, B) < dist(E, C)
assert close(dist(E, A) / dist(E, C), dist(A, B) / dist(C, D)) and close(dist(E, B) / dist(E, D), dist(A, B) / dist(C, D))
f = Fig("brahmagupta-proof", "A cyclic quadrilateral ABCD whose sides DA and CB, extended, meet at E; triangles EAB and ECD are similar",
        "$ABCD=ECD$ minus the similar triangle $EAB$, with ratio $\\tfrac{AB}{CD}$; Heron's formula for $ECD$ gives the area.",
        (-4.9, 4.9, -4.9, 13.2), width=340)
f.poly([E, C, D], "ff"); f.poly([E, A, B], "ff2")
f.circle(O, r); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(A, E, "aux"); f.seg(B, E, "aux")
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, O)
f.point(E, "E", at=90)
keep(f)

# 1990 AHSME 28: the bicentric quadrilateral with sides 70, 90, 130, 110 (scaled by 1/10); tangent lengths
# p, q, u, v from A, B, C, D with pu = qv = r^2; the right triangles at A and C are similar.
p_, q_, u_, v_ = 3.85, 3.15, 5.85, 7.15; r = math.sqrt(p_ * u_)
assert close(q_ * v_, p_ * u_)
I = (0.0, 0.0); verts, tans, t = [], [], 90.0
for x in (p_, q_, u_, v_):
    h = math.degrees(math.atan2(x, r)); verts.append(mul(deg(t + h), math.hypot(x, r))); t += 2 * h; tans.append(mul(deg(t), r))
assert close(t, 450.0, 1e-6)
A, B, C, D = verts; TA = mul(deg(90.0), r)                      # tangency points: TA on DA, then AB, BC, CD
O_, R_ = None, None
d_ = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]))
ux = (dot(A, A) * (B[1] - C[1]) + dot(B, B) * (C[1] - A[1]) + dot(C, C) * (A[1] - B[1])) / d_
uy = (dot(A, A) * (C[0] - B[0]) + dot(B, B) * (A[0] - C[0]) + dot(C, C) * (B[0] - A[0])) / d_
O_ = (ux, uy); R_ = dist(O_, A); assert close(dist(O_, D), R_, 1e-6)
assert close(dist(A, B), 7.0) and close(dist(B, C), 9.0) and close(dist(C, D), 13.0) and close(dist(D, A), 11.0)
T1, T3 = tans[0], tans[2]                                         # on AB (from A) and on CD (from C)
f = Fig("bicentric", "A quadrilateral ABCD with both an incircle (center I) and a circumcircle; the right triangles formed by I, A and a tangency point, and by I, C and a tangency point, are shaded",
        "$IA$ and $IC$ bisect the angles at $A$ and $C$, whose halves add to $90^\\circ$, so the shaded right triangles are similar: $p:r=r:u$.",
        (-9.6, 9.6, -9.8, 9.2), width=400)
f.poly([I, A, T1], "ff"); f.poly([I, C, T3], "ff2")
f.circle(O_, R_, "aux"); f.circle(I, r); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A)
f.seg(I, A, "key"); f.seg(I, C, "key"); f.seg(I, T1); f.seg(I, T3); f.right(T1, I, A, 7); f.right(T3, I, C, 7)
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, I)
f.point(I, "I", at=-150)
f.length(A, T1, "p", side=1, italic=True); f.length(C, T3, "u", side=1, italic=True)
keep(f)

# 2013 SMT G8: P on arc AC of the equilateral triangle (side 6) with AP*PC = 10; the 120-degree angle at P.
R = 6 / math.sqrt(3)
A, B, C = mul(deg(90), R), mul(deg(210), R), mul(deg(330), R)
lo, hi = -30.0, 30.0
f_ = lambda t: dist(A, mul(deg(t), R)) * dist(mul(deg(t), R), C) - 10
for _ in range(200):
    mid = (lo + hi) / 2
    if f_(lo) * f_(mid) <= 0: hi = mid
    else: lo = mid
P = mul(deg(lo), R)
assert close(dist(A, P) * dist(P, C), 10, 1e-9) and close(dist(B, P) ** 2, 46, 1e-7) and close(angle_at(P, A, C), 120, 1e-6)
H = foot(A, P, C)
assert dot(sub(H, P), sub(C, P)) < 0                      # the foot lies beyond P
f = Fig("smt13", "Equilateral triangle ABC with a point P on arc AC; the perpendicular from A to line PC has its foot H beyond P",
        "$P$ is on arc $AC$, so $\\angle APC=120^\\circ$. The perpendicular $AH$ makes a $30$–$60$–$90$ triangle $APH$.",
        (-4.0, 5.2, -3.9, 4.4), width=380)
f.circle((0, 0), R); f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(A, P); f.seg(P, C); f.seg(B, P, "key")
f.seg(P, H, "aux"); f.seg(A, H, "aux"); f.right(H, A, P, 9); f.angle(P, A, C, 1, 22, "key")
f.point(A, "A", at=90); f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(P, "P", at=0); f.point(H, "H", at=30)
keep(f)

# The kite AB = AD = 3, CB = CD = 4 at its largest AC*BD: cyclic, AC a diameter, right angles at B and D.
A, C = (-2.5, 0.0), (2.5, 0.0); B, D = (-0.7, -2.4), (-0.7, 2.4)
assert close(dist(A, B), 3) and close(dist(C, B), 4) and close(dist((0, 0), B), 2.5)
assert close(dist(A, C) * dist(B, D), 24)
f = Fig("kite", "The kite with sides 3, 3, 4, 4 inscribed in a circle, with AC a diameter and right angles at B and D",
        "The cyclic kite: $AC=5$ is a diameter, the angles at $B$ and $D$ are right angles, and $AC\\cdot BD=24$.",
        (-3.4, 3.4, -3.2, 3.2), width=320)
f.circle((0, 0), 2.5, "aux"); f.poly([A, B, C, D]); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A)
f.seg(A, C); f.seg(B, D, "key"); f.right(B, A, C, 9); f.right(D, C, A, 9)
f.length(A, B, "3", side=1); f.length(B, C, "4", side=-1); f.length(C, D, "4", side=-1); f.length(D, A, "3", side=1)
f.point(A, "A", at=180); f.point(B, "B", at=-90); f.point(C, "C", at=0); f.point(D, "D", at=90)
keep(f)

# Pompeiu: P across BC from A, inside angle BAC, off the circumcircle; ABPC is convex and PA < PB + PC.
R = 3.0
A, B, C = mul(deg(90), R), mul(deg(210), R), mul(deg(330), R)
P = (0.6, -2.2)
assert side(B, C, P) * side(B, C, A) < 0 and side(A, B, P) * side(A, B, C) > 0 and side(A, C, P) * side(A, C, B) > 0
assert dist((0, 0), P) < R and dist(P, A) < dist(P, B) + dist(P, C)
f = Fig("pompeiu", "Equilateral triangle ABC with its circumcircle and a point P across BC from A, joined to A, B and C",
        "$ABPC$ is a convex quadrilateral with diagonals $AP$ and $BC$. Ptolemy's inequality gives $PA\\le PB+PC$, with equality only on the arc $BC$.",
        (-3.6, 3.6, -3.6, 3.6), width=340)
f.circle((0, 0), R, "aux"); f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(P, B); f.seg(P, C); f.seg(A, P, "key")
f.point(A, "A", at=90); f.point(B, "B", at=210); f.point(C, "C", at=-30); f.point(P, "P", at=-90)
keep(f)

# The regular pentagon: quadrilateral ABCD has three sides 1 and the other side and both diagonals x.
R = 2.0
V = [mul(deg(90 + 72 * k), R) for k in range(5)]
A, B, C, D, E = V[0], V[1], V[2], V[3], V[4]
phi = (1 + math.sqrt(5)) / 2
assert close(dist(A, C) / dist(A, B), phi) and close(dist(A, D), dist(B, D)) and close(dist(A, D), dist(A, C))
f = Fig("pentagon", "A regular pentagon ABCDE with the cyclic quadrilateral ABCD shaded and its diagonals AC and BD drawn",
        "In $ABCD$ the sides $AB$, $BC$, $CD$ are sides of the pentagon, and $AD$, $AC$, $BD$ are diagonals.",
        (-2.7, 2.7, -2.4, 2.7), width=320)
f.circle((0, 0), R, "aux"); f.poly([A, B, C, D])
for i in range(5): f.seg(V[i], V[(i + 1) % 5])
f.seg(A, D, "key"); f.seg(A, C, "key2"); f.seg(B, D, "key2")
f.length(A, B, "1", side=1); f.length(B, C, "1", side=1); f.length(C, D, "1", side=1)
f.point(A, "A", at=90); f.point(B, "B", at=162); f.point(C, "C", at=234); f.point(D, "D", at=306); f.point(E, "E", at=18)
keep(f)

# 2005 Lehigh 31: CA = 6, CB = 5, AD = 1, DB = 3; the cevian CD.
A, B = (0.0, 0.0), (4.0, 0.0); cx = (36 - 25 + 16) / 8; C = (cx, math.sqrt(36 - cx * cx)); D = (1.0, 0.0)
assert close(dist(C, A), 6) and close(dist(C, B), 5) and close(dist(C, D), 5.5)
f = Fig("lehigh05", "Triangle ABC with CA = 6, CB = 5 and the cevian CD to side AB, with AD = 1 and DB = 3",
        "The cevian $CD$ and the four known lengths: exactly the data of Stewart's theorem.",
        (-0.8, 5.0, -0.9, 5.6), width=320)
f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(C, D, "key")
f.length(C, A, "6", side=1); f.length(B, C, "5", side=1); f.length(A, D, "1", side=-1); f.length(D, B, "3", side=-1)
f.point(A, "A", at=200); f.point(B, "B", at=-20); f.point(C, "C", at=90); f.point(D, "D", at=-90)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_05.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
