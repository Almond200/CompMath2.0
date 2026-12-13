#!/usr/bin/env python3
"""Figures for geometry-2/G2.3 (Cyclic Quadrilaterals I), drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.03-figures.js.

usage: python3 tools/curriculum/figures/g2_03.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.3"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.03-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def angle_at(v, a, b): return math.degrees(math.acos(dot(unit(sub(a, v)), unit(sub(b, v)))))
def circum(a, b, c):
    d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
    ux = ((a[0]**2 + a[1]**2) * (b[1] - c[1]) + (b[0]**2 + b[1]**2) * (c[1] - a[1]) + (c[0]**2 + c[1]**2) * (a[1] - b[1])) / d
    uy = ((a[0]**2 + a[1]**2) * (c[0] - b[0]) + (b[0]**2 + b[1]**2) * (a[0] - c[0]) + (c[0]**2 + c[1]**2) * (b[0] - a[0])) / d
    return (ux, uy), dist((ux, uy), a)

# Three points and the two perpendicular bisectors meeting at the circumcenter.
A, B, C = (-4.2, -1.6), (3.6, -2.4), (1.2, 3.4)
O, R = circum(A, B, C)
mAB, mBC = lerp(A, B, .5), lerp(B, C, .5)
assert close(dist(O, A), dist(O, C))
f = Fig("three-points", "Three points and the perpendicular bisectors of two of the segments, meeting at the center of the circle",
        "Dashed: the perpendicular bisectors of $AB$ and $BC$. Their common point $O$ is equally far from $A$, $B$ and $C$.",
        (-5.8, 5.8, -5.4, 5.8), width=420)
f.circle(O, R); f.seg(A, B); f.seg(B, C)
for m_, (p, q) in ((mAB, (A, B)), (mBC, (B, C))):
    u = unit(perp(sub(q, p))); f.seg(pt(m_, u, -2.6), pt(m_, u, 4.6) if m_ == mAB else pt(m_, u, 4.2), "aux")
    f.right(m_, q, pt(m_, u, 1), 8)
f.point(A, "A", O); f.point(B, "B", O); f.point(C, "C", O); f.point(O, "O", at=200)
keep(f)

# A right angle at C on AB puts C on the circle with diameter AB; D likewise.
A, B = (-4, 0), (4, 0); M = (0, 0); C = mul(deg(118), 4); D = mul(deg(-50), 4)
assert close(angle_at(C, A, B), 90) and close(angle_at(D, A, B), 90)
f = Fig("right-angle", "Two right angles standing on the segment AB, with both vertices on the circle with diameter AB",
        "$\\angle ACB=\\angle ADB=90^\\circ$, so $C$ and $D$ are on the circle with diameter $AB$ and center $M$. Dashed: $MC=MA=MB$.",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(M, 4); f.seg(A, B, "key"); f.seg(A, C); f.seg(C, B); f.seg(A, D); f.seg(D, B); f.seg(M, C, "aux")
f.right(C, A, B, 9); f.right(D, A, B, 9)
f.point(A, "A", at=180); f.point(B, "B", at=0); f.point(C, "C", M); f.point(D, "D", M); f.point(M, "M", at=-90)
keep(f)

# Opposite angles: the two angles stand on the two arcs BD that make up the circle.
O = (0, 0); r = 4; A, B, C, D = mul(deg(200), r), mul(deg(275), r), mul(deg(10), r), mul(deg(115), r)
assert close(angle_at(A, B, D) + angle_at(C, B, D), 180)
f = Fig("opposite", "A cyclic quadrilateral ABCD; the angles at A and C stand on the two arcs BD",
        "$\\angle A$ stands on arc $BCD$ and $\\angle C$ on arc $DAB$; together the arcs are the whole circle, so $\\angle A+\\angle C=180^\\circ$.",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(O, r); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(B, D, "aux")
f.angle(A, B, D, 1, 30); f.angle(C, B, D, 2, 26, "key2")
for X_, n in ((A, "A"), (B, "B"), (C, "C"), (D, "D")): f.point(X_, n, O)
keep(f)

# The equal-angle test: D inside the circle through A, B, C lies on segment MD', inside triangle ABD'.
O = (0, 0); r = 4; A, B, C = mul(deg(210), r), mul(deg(330), r), mul(deg(70), r)
M = lerp(A, B, .5); D2 = mul(deg(118), r); D = lerp(M, D2, 0.62)
assert angle_at(D, A, B) > angle_at(D2, A, B) and close(angle_at(D2, A, B), angle_at(C, A, B))
f = Fig("equal-angle-test", "The circle through A, B and C, the midpoint M of AB, and a point D inside the circle on segment MD', where D' is on the circle",
        "$D$ is inside the circle, on the segment from $M$ to $D'$, so it is inside triangle $ABD'$ and sees $AB$ under a larger angle than $D'$; and $\\angle AD'B=\\angle ACB$.",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(O, r); f.seg(A, B); f.seg(C, A); f.seg(C, B); f.seg(M, D2, "aux"); f.seg(A, D2, "aux"); f.seg(D2, B, "aux"); f.seg(A, D, "key"); f.seg(D, B, "key")
f.angle(C, A, B, 1, 26); f.angle(D2, A, B, 1, 26); f.angle(D, A, B, 2, 22, "key")
f.point(A, "A", O); f.point(B, "B", O); f.point(C, "C", O); f.point(D2, "D′", O); f.point(D, "D", at=-10); f.point(M, "M", at=-90)
keep(f)

# The opposite-angle test: C' on arc BD of the circle through A, B, D sees BD under 180 - A.
O = (0, 0); r = 4; A, B, D = mul(deg(195), r), mul(deg(285), r), mul(deg(100), r)
C2, C = mul(deg(345), r), mul(deg(20), r)
assert close(angle_at(A, B, D) + angle_at(C2, B, D), 180) and close(angle_at(C, B, D), angle_at(C2, B, D))
f = Fig("opposite-test", "The circle through A, B and D, with a point C' of arc BD; the point C sees BD under the same angle as C'",
        "$C'$ is on arc $BD$ away from $A$, so $\\angle BC'D=180^\\circ-\\angle A$. If $\\angle BCD$ is also $180^\\circ-\\angle A$, the equal-angle test puts $C$ on the circle.",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.circle(O, r); f.seg(A, B); f.seg(A, D); f.seg(B, C); f.seg(C, D); f.seg(B, C2, "aux"); f.seg(C2, D, "aux"); f.seg(B, D, "aux")
f.angle(A, B, D, 1, 26); f.angle(C2, B, D, 2, 24, "key2"); f.angle(C, B, D, 2, 24, "key2")
f.point(A, "A", O); f.point(B, "B", O); f.point(D, "D", O); f.point(C2, "C′", O); f.point(C, "C", O)
keep(f)

# The crossing-product test: PA*PB = PC*PD makes PAC ~ PDB.
O = (0, 0); r = 4; A, B, C, D = mul(deg(160), r), mul(deg(355), r), mul(deg(250), r), mul(deg(75), r)
def meet(p1, p2, p3, p4):
    d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    a_ = p1[0] * p2[1] - p1[1] * p2[0]; b_ = p3[0] * p4[1] - p3[1] * p4[0]
    return ((a_ * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b_) / d, (a_ * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b_) / d)
P = meet(A, B, C, D)
assert close(dist(P, A) * dist(P, B), dist(P, C) * dist(P, D)) and close(angle_at(A, C, B), angle_at(D, C, B))
f = Fig("crossing-products", "Segments AB and CD crossing at P, with triangles PAC and PDB shaded; the angles at A and D on segment CB are equal",
        "$PA\\cdot PB=PC\\cdot PD$ makes triangles $PAC$ and $PDB$ similar, so $\\angle CAB=\\angle CDB$, and the equal-angle test applies to $A$ and $D$ on segment $CB$.",
        (-4.9, 4.9, -4.9, 4.9), width=380)
f.poly([P, A, C], "ff"); f.poly([P, D, B], "ff2")
f.circle(O, r, "aux"); f.seg(A, B); f.seg(C, D); f.seg(A, C); f.seg(D, B); f.seg(C, B, "aux")
f.angle(A, C, P, 1, 26, "key"); f.angle(D, P, B, 1, 26, "key")
f.point(A, "A", O); f.point(B, "B", O); f.point(C, "C", O); f.point(D, "D", O); f.point(P, "P", at=-60)
keep(f)

# The altitudes: B, C, E, F on the circle with diameter BC; A, E, H, F on the circle with diameter AH.
A, B, C = (0.8, 5.2), (-3.6, 0), (4.4, 0)
E = foot(B, A, C); F = foot(C, A, B); H = (A[0], (A[0] - B[0]) * (C[0] - A[0]) / A[1])
assert close(dot(sub(H, B), sub(C, A)), 0) and close(dot(sub(H, C), sub(B, A)), 0)
w1, r1 = mul(add(B, C), .5), dist(B, C) / 2; w2, r2 = mul(add(A, H), .5), dist(A, H) / 2
assert on_circle(w1, r1, E) and on_circle(w1, r1, F) and on_circle(w2, r2, E) and on_circle(w2, r2, F)
f = Fig("altitudes", "Triangle ABC with altitudes BE and CF meeting at H, and the two circles through the feet",
        "Dashed: the circle on diameter $BC$ (through $E$ and $F$) and the circle on diameter $AH$ (through $E$ and $F$).",
        (-4.6, 5.4, -4.4, 6.0), width=400)
f.seg(A, B); f.seg(B, C); f.seg(C, A); f.seg(B, E, "key"); f.seg(C, F, "key")
f.circle(w1, r1, "aux"); f.circle(w2, r2, "aux"); f.right(E, B, C, 8); f.right(F, C, B, 8)
f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(E, "E", at=40); f.point(F, "F", at=150); f.point(H, "H", at=-90)
keep(f)

# Brahmagupta: perpendicular diagonals; the perpendicular from P to BC bisects AD.
P = (0, 0); A, C = (-3.0, 0), (5.0, 0); B, D = (0, -2.6), (0, 3.0 * 5.0 / 2.6)
O, R = circum(A, B, C)
assert on_circle(O, R, D, 1e-9)
K = foot(P, B, C); u = unit(sub(P, K)); t = (lambda: None)
# the line from K through P meets AD at M
den = (u[0] * (D[1] - A[1]) - u[1] * (D[0] - A[0]))
s_ = ((A[0] - P[0]) * (D[1] - A[1]) - (A[1] - P[1]) * (D[0] - A[0])) / den
M = pt(P, u, s_)
assert close(dist(M, A), dist(M, D)) and close(dist(M, A) + dist(M, D), dist(A, D))
f = Fig("brahmagupta", "A cyclic quadrilateral with perpendicular diagonals; the perpendicular from P to BC passes through the midpoint M of AD",
        "$AC\\perp BD$ at $P$. The line through $P$ perpendicular to $BC$ meets $AD$ at its midpoint $M$; $MA=MP=MD$.",
        (-4.4, 6.6, -3.6, 7.2), width=380)
f.circle(O, R); f.seg(A, C); f.seg(B, D); f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A)
f.seg(K, M, "key"); f.right(P, C, D, 8); f.right(K, C, P, 8); f.ticks(A, M, 1, "key"); f.ticks(M, D, 1, "key")
f.point(A, "A", at=180); f.point(B, "B", at=-90); f.point(C, "C", at=0); f.point(D, "D", at=90)
f.point(P, "P", at=-135); f.point(K, "K", at=-30); f.point(M, "M", at=150)
keep(f)

def on_circ(O, R, ang): return (O[0] + R * math.cos(math.radians(ang)), O[1] + R * math.sin(math.radians(ang)))
def cross_pt(p1, p2, p3, p4):
    d1, d2 = sub(p2, p1), sub(p4, p3)
    t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0])
    return pt(p1, d1, t)
def cyclic_from_sides(sides, R, start):
    # vertices in order, clockwise, on the circle of radius R centered at the origin
    pts, a = [], start
    for s_ in sides:
        pts.append(on_circ((0, 0), R, a)); a -= 2 * math.degrees(math.asin(s_ / (2 * R)))
    return pts, a

# 2017 HMMT Feb G1: the diagonals cut ABCD (AB=3, BC=5, CD=6, DA=4) into four triangles; APB ~ DPC.
a_, b_, c_, d_ = 3, 5, 6, 4
sp = (a_ + b_ + c_ + d_) / 2
K_ = math.sqrt((sp - a_) * (sp - b_) * (sp - c_) * (sp - d_))
R = math.sqrt((a_ * b_ + c_ * d_) * (a_ * c_ + b_ * d_) * (a_ * d_ + b_ * c_)) / (4 * K_)
(A, B, C, D), end = cyclic_from_sides([a_, b_, c_, d_], R, 150)
assert close(abs(end - 150), 360, 1e-6)
assert close(dist(A, B), 3) and close(dist(B, C), 5) and close(dist(C, D), 6) and close(dist(D, A), 4)
P = cross_pt(A, C, B, D)
assert close(dist(A, P) / dist(C, P), 2 / 5)
assert close(angle_at(A, B, C), angle_at(D, B, C))
f = Fig("hmmt17", "A cyclic quadrilateral ABCD with sides 3, 5, 6, 4 and diagonals meeting at P; triangles APB and DPC are shaded",
        "Shaded: triangles $APB$ and $DPC$. The marked angles at $A$ and $D$ stand on the same arc $BC$, so the triangles are similar.",
        (-4.0, 4.0, -3.9, 4.0), width=340)
f.circle((0, 0), R); f.poly([A, P, B]); f.poly([D, P, C], "ff2")
f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(A, C); f.seg(B, D)
f.angle(A, B, C, 1, 30); f.angle(D, B, C, 1, 30)
f.length(A, B, "3", side=-1); f.length(B, C, "5", side=1); f.length(C, D, "6", side=1); f.length(D, A, "4", side=1)
f.point(A, "A", at=150); f.point(B, "B", at=95); f.point(C, "C", at=0); f.point(D, "D", at=-135); f.point(P, "P", at=-80)
keep(f)

# 2022 AMC 10A 15: AB=7, BC=24, CD=20, DA=15 on a circle; the diagonal AC is a diameter.
(A, B, C, D), end = cyclic_from_sides([7, 24, 20, 15], 12.5, 180)
assert close(abs(end - 180), 360, 1e-6)
assert close(dist(A, C), 25) and close(angle_at(B, A, C), 90) and close(angle_at(D, A, C), 90)
f = Fig("amc22", "A cyclic quadrilateral with sides 7, 24, 20, 15; the diagonal AC is a diameter and the angles at B and D are right angles",
        "The diagonal $AC=25$ is a diameter, so the angles at $B$ and $D$ are right angles. The region to find is inside the circle and outside $ABCD$.",
        (-14.2, 14.2, -14.0, 13.8), width=340)
f.circle((0, 0), 12.5); f.poly([A, B, C, D])
f.seg(A, B); f.seg(B, C); f.seg(C, D); f.seg(D, A); f.seg(A, C, "key")
f.right(B, A, C); f.right(D, C, A)
f.length(A, B, "7", side=1); f.length(B, C, "24", side=1); f.length(C, D, "20", side=1); f.length(D, A, "15", side=-1)
f.point(A, "A", at=180); f.point(B, "B", at=147); f.point(C, "C", at=0); f.point(D, "D", at=-106)
keep(f)

# 2019 AMC 10A 13: CA=CB, angle C=40; the circle on diameter BC meets AC at D and AB at E; BD and CE meet at the orthocenter F.
B, C = (-3.0, 0.0), (3.0, 0.0)
A = pt(C, deg(180 - 40), 6.0)
D = foot(B, A, C); E = foot(C, A, B); F = cross_pt(B, D, C, E)
W, r = (0.0, 0.0), 3.0
assert on_circle(W, r, D) and on_circle(W, r, E)
assert close(angle_at(F, B, C), 110)
f = Fig("amc19", "Isosceles triangle ABC with the circle on diameter BC meeting the sides at D and E; BD and CE meet at F",
        "The circle has diameter $BC$, so $\\angle BDC=\\angle BEC=90^\\circ$: $BD$ and $CE$ are altitudes, and $F$ is the orthocenter.",
        (-3.8, 3.8, -3.6, 4.4), width=360)
f.circle(W, r, "aux"); f.seg(A, B); f.seg(B, C); f.seg(C, A)
f.seg(B, D, "key"); f.seg(C, E, "key"); f.right(D, B, C, 9); f.right(E, C, B, 9)
f.point(A, "A", at=110); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=30)
f.point(E, "E", at=150); f.point(F, "F", at=-90)
keep(f)

js = ("// Generated by tools/curriculum/figures/g2_03.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
