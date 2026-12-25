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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); K = [(O, 1, "given")]
Z = cyc("ABCD", (110, 215, 280, 345)); assert near(angle_at(Z["C"], Z["B"], Z["D"]), 115)
keep(draw("c-arcs", "A cyclic quadrilateral ABCD with the angles at A and C marked", "$\\angle DAB$ and $\\angle BCD$ stand on the two arcs with ends $B$ and $D$.", Z, given="ABCDA", circ=K, ang="A:BD C:BD*2"))
Z = cyc("ABCE", (205, -25, 60, 110)); Z["D′"] = Z.pop("E"); Z["D"] = lerp(Z["A"], Z["D′"], .62)
keep(draw("c-inside", "A circle through A, B and C with D inside it; AD extended meets the circle at D prime", "$\\angle ADB$ is an exterior angle of triangle $DD'B$.", Z, given="ACB", key="ADB", aux="DD′B", circ=K, ang="D:AB", ang2="C:AB D′:AB"))
Z = {**cyc("ABC", (100, 200, 330), 5), "D": O}
keep(draw("c-center", "A circle through A, B and C whose center is D", "$D$ is the center of the circle, so it is not on it.", Z, given="ABCA", aux="DA DB DC", circ=[(O, 5, "given")], lens="DA=5; DB=5; DC=5", at={"D": 45}))
ph = math.degrees(math.asin(.6)); Z = {"A": (-5.0, 0.0), "B": (5.0, 0.0), "M": O, "D": mul(deg(115 + ph), 5), "C": mul(deg(115 - ph), 5)}; Z["N"] = mid(Z["C"], Z["D"]); assert near(dist(Z["C"], Z["D"]), 6) and near(norm(Z["N"]), 4)
keep(draw("pp-two-right", "A half circle on diameter AB with points C and D on it, right angles at both, and the distance from M to CD", "Both right angles stand on $AB$, so $C$ and $D$ are on the circle with center $M$.", Z, given="AB", aux="ACB ADB", key="CD", key2="MN", circ=[("M", 5, "given")], right="C:AB D:AB N:MC", lens="DC=6", hide="N", at={"M": -90}))
Z = {"D": O, **cyc("ABC", (200, 270, 340))}; assert near(angle_at(Z["B"], Z["A"], Z["C"]), 110)
keep(draw("p-pumac19", "Quadrilateral ABCD where D is the center of the circle through A, B and C", "$D$ is the center of the circle through $A$, $B$ and $C$.", Z, given="ABCDA", circ=[("D", 1, "given")], ang="B:AC=110°", ang2="D:AC", at={"D": 90}))
Z = cyc("ABCD", (100, 185, 285, 0));
# angles A = 92 and D = 68: arcs BCD = 184 and ABC = 136
Z = cyc("DABC", (0, 0, 0, 0)); x = 40.0
Z = {"D": deg(20), "A": deg(20 + 76), "B": deg(20 + 76 + 100), "C": deg(20 + 76 + 136)}
A_ = angle_at(Z["A"], Z["B"], Z["D"]); D_ = angle_at(Z["D"], Z["A"], Z["C"]); assert near(D_, 68) and near(A_, 92)
Z["E"] = lerp(Z["A"], Z["B"], 1.45)
keep(draw("p-ahsme74", "A cyclic quadrilateral ABCD with AB extended beyond B to E", "The exterior angle at $B$ equals the interior angle at $D$.", Z, given="ABCDA", aux="BE", circ=K, ang="B:EC D:AC", at={"E": -90}))
Z = cyc("ABCD", (70, 150, 290, 0)); assert near(angle_at(Z["A"], Z["B"], Z["C"]), 70) and near(angle_at(Z["D"], Z["A"], Z["B"]), 40)
keep(draw("p-amc15", "A cyclic quadrilateral ABCD with diagonals AC and BD; the angles ACB and ADB stand on arc AB", "$\\angle ADB$ and $\\angle ACB$ stand on the arc $AB$.", Z, given="ABCDA", key="AC", aux="BD", circ=K, ang="A:BC=70°", ang2="D:AB C:AB", lens="BC=6", at={"D": 0}))
Z = cyc("ABCD", (215, 325, 35, 145)); Z = cyc("ABCD", (220, 320, 25, 155))
keep(draw("p-columbus12", "An isosceles trapezoid ABCD in a circle with diagonal BD; the arcs AD and BC are equal", "Equal arcs $AD$ and $BC$ give equal alternate angles at $B$ and $D$, so $AB\\parallel CD$.", Z, given="ABCDA", aux="BD", circ=K, ang="B:AD D:BC", ticks="AD BC"))
Z = cyc("ABCD", (105, 190, 265, 20)); mb = (190 + 380) / 2; Z["X"] = deg((190 + 380) / 2); Z["Y"] = deg((20 + 190) / 2)
Z = cyc("ABCD", (130, 190, 255, 20)); Z["X"] = deg(285); Z["Y"] = deg(105); assert near(angle_at(Z["A"], Z["B"], Z["X"]), angle_at(Z["A"], Z["D"], Z["X"])) and near(angle_at(Z["C"], Z["B"], Z["Y"]), angle_at(Z["C"], Z["D"], Z["Y"]))
keep(draw("pp-bisectors", "A cyclic quadrilateral ABCD; the bisectors of angles A and C meet the circle again at X and Y, and XY passes through the center", "$X$ and $Y$ are the midpoints of the two arcs with ends $B$ and $D$.", Z, given="ABCDA", aux="AX CY", key="XY", circ=K, ang="A:BX A:DX", ang2="C:BY*2 C:DY*2", rad=20))
Z = cyc("ABCD", (62, 140, 282, 346)); a1 = 38.0
Z = {"A": deg(60), "D": deg(60 - 76), "B": deg(150), "C": deg(150 + 142)}; assert near(angle_at(Z["B"], Z["A"], Z["D"]), 38) and near(angle_at(Z["A"], Z["B"], Z["C"]), 71) and near(angle_at(Z["D"], Z["B"], Z["C"]), 71)
keep(draw("pp-test", "A convex quadrilateral ABCD with its diagonals; angles ABD and ACD are equal", "$B$ and $C$ see $AD$ under equal angles, so the four points lie on the dashed circle.", Z, given="ABCDA AC BD", circ=[(O, 1, "aux")], ang="B:AD C:AD", ang2="A:BC*2 D:BC*2"))
Z = {"B": (-12.5, 0.0), "D": (12.5, 0.0), "O": O}; Z["A"] = max(circle_circle(Z["B"], 7, Z["D"], 24), key=lambda q: q[1]); Z["C"] = min(circle_circle(Z["B"], 15, Z["D"], 20), key=lambda q: q[1])
keep(draw("p-mbmt23", "Quadrilateral ABCD split by BD into two right triangles", "Both triangles have a right angle opposite $BD=25$.", Z, given="ABCDA", key="BD", circ=[(O, 12.5, "aux")], right="A:BD C:BD", lens="AB=7; BC=15; CD=20; DA=24", hide="O"))
Z = {**cyc("ABCD", (100, 190, 275, 20)), **cyc("PQRS", (145, 232, 328, 60))}
keep(draw("p-ahsme58", "A quadrilateral in a circle with an angle inscribed in each of the four outside segments", "Each marked angle stands on the whole circle less the arc over its side.", Z, given="ABCDA", key="APBQCRDSA", circ=K, ang="P:AB Q:BC R:CD S:DA", rad=16, hide="PQRS"))
Z = {"A": (-4.0, 0.0), "B": (4.0, 0.0), "C": (2.2, 3.6), "D": (-2.2, 3.6), "E": (-2.2, 0.0), "F": (2.2, 0.0)}; c_ = circum(Z["A"], Z["B"], Z["C"])
keep(draw("pp-trapezoid", "Isosceles trapezoid ABCD with perpendiculars DE and CF to AB", "The right triangles $AED$ and $BFC$ are congruent.", Z, given="ABCDA", key="DE CF", fill="AED", fill2="BFC", right="E:AD F:BC", ang="A:ED B:FC", at={"E": -90, "F": -90}))
# BCD = 140, ADC = 80, CB = CD: arcs BC = CD = 40, DA = 200 - ... with A chosen so that ADC = 80
Z = {"C": deg(270), "D": deg(310), "B": deg(230)}; Z["A"] = deg(230 - 120); assert near(angle_at(Z["D"], Z["A"], Z["C"]), 80) and near(angle_at(Z["A"], Z["B"], Z["D"]), 40)
Z["P"] = meet(Z["C"], O, Z["A"], Z["D"]); assert near(angle_at(Z["P"], Z["B"], Z["D"]), 60)
keep(draw("p-pumac15", "Cyclic quadrilateral ABCD with BC equal to CD; the bisector of angle C meets AD at P", "Reflection in line $CP$ swaps $B$ and $D$.", Z, given="ABCDA", key="CP", key2="PB", circ=K, ticks="BC CD", ang="C:BP C:DP", ang2="P:BC*2 P:DC*2", rad=20))
bd = math.sqrt(81 + 576 - 9 * 24); Z = {"A": (0.0, 0.0), "D": (24.0, 0.0), "B": mul(deg(60), 9)}; c_ = circum(Z["A"], Z["B"], Z["D"]); Z["C"] = second(add(Z["A"], deg(30)), Z["A"], c_); Z["F"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); r_ = norm(c_)
Z["E"] = add(c_, mul(deg(math.degrees(math.atan2(-c_[1], 12)) - 25), r_)); assert near(angle_at(Z["E"], Z["B"], Z["C"]), 30) and near(angle_at(Z["E"], Z["C"], Z["D"]), 30) and near(dist(Z["B"], Z["D"]), bd)
keep(draw("p-amc25", "Pentagon ABCDE in a circle with AC and BD meeting at F, and the segments EB and EC", "Equal inscribed angles at $E$ mean equal arcs $BC$ and $CD$, so $AC$ bisects $\\angle BAD$.", Z, given="ABCDEA", key="AC", key2="BD", aux="EB EC", circ=[(c_, r_, "given")], ang="E:BC E:CD A:BC A:CD", lens="AB=9; AD=24", at={"F": 80}))
T = tri(7, 6.4, 5.6); T["E"] = foot(T["B"], T["A"], T["C"]); T["F"] = foot(T["C"], T["A"], T["B"]); m_ = mid(T["B"], T["C"])
assert near(angle_at(T["E"], T["A"], T["F"]), angle_at(T["B"], T["A"], T["C"]))
keep(draw("pp-antiparallel", "Triangle ABC with altitudes BE and CF, the segment EF, and the circle on diameter BC", "$B$, $C$, $E$ and $F$ lie on the circle with diameter $BC$.", T, given="ABCA", key="EF", aux="BE CF", circ=[(m_, 3.5, "aux")], right="E:BC F:CB", ang="E:AF B:AC", fill="AEF", at={"E": 40, "F": 150}))
T = tri(7, 6.4, 5.6); T["H"] = orth(T["A"], T["B"], T["C"]); T["H′"] = refl(T["H"], T["B"], T["C"]); c_ = circum(T["A"], T["B"], T["C"]); assert near(dist(c_, T["H′"]), dist(c_, T["A"]))
T["D"] = foot(T["A"], T["B"], T["C"])
keep(draw("pp-reflect-h", "Triangle ABC with orthocenter H and its reflection H prime in BC, which lies on the circumcircle", "$H'$ is the reflection of $H$ in $BC$.", T, given="ABCA", key="BHC", key2="BH′C", aux="AH′", circ=[(c_, dist(c_, T["A"]), "given")], right="D:HB", ticks="HD H′D", hide="D", ang="H:BC", ang2="H′:BC", rad=16))
Z = {"C": deg(270), "B": deg(190), "D": deg(350), "A": deg(90)}; assert near(angle_at(Z["C"], Z["B"], Z["D"]), 100)
keep(draw("r-isosceles", "A cyclic quadrilateral ABCD with AB equal to AD and diagonal BD", "Triangle $ABD$ is isosceles.", Z, given="ABCDA", key="BD", circ=K, ticks="AB AD", ang="B:AD D:AB", ang2="C:BD"))
c1, c2 = (-1.3, 0.0), (1.5, 0.0); P_, Q_ = circle_circle(c1, 1.7, c2, 1.9); P_, Q_ = max(P_, Q_, key=lambda q: q[1]), min(P_, Q_, key=lambda q: q[1])
Z = {"P": P_, "Q": Q_, "A": second(add(P_, deg(12)), P_, c1), "B": second(add(P_, deg(12)), P_, c2), "C": second(add(Q_, deg(-8)), Q_, c1), "D": second(add(Q_, deg(-8)), Q_, c2)}
v1, v2 = unit(sub(Z["C"], Z["A"])), unit(sub(Z["D"], Z["B"])); assert near(v1[0] * v2[1] - v1[1] * v2[0], 0)
keep(draw("r-reim", "Two circles meeting at P and Q, with lines APB and CQD, and the segments AC, PQ and BD", "The marked angles at $C$ and $P$ are equal, and the angles at $P$ and $D$ add to $180^\\circ$.", Z, given="AB CD", key="AC BD", aux="PQ", circ=[(c1, 1.7, "given"), (c2, 1.9, "given")], ang="C:AQ P:QB", ang2="D:BQ", at={"P": 90, "Q": -90}))
Z = {"A": (-4.0, 0.0), "B": (4.0, 0.0), "C": (3.0, 7.0), "D": (-3.0, 7.0), "O": (0.0, 3.0), "M": (0.0, 0.0), "N": (0.0, 7.0)}
keep(draw("r-trapezoid", "An isosceles trapezoid with parallel sides 6 and 8 and height 7 in its circumscribed circle", "The center $O$ is on the axis of symmetry, at height $k$.", Z, given="ABCDA", key="OB OC", aux="MN", circ=[("O", 5, "given")], right="M:OB N:OC", lens="OM=k; MB=4; NC=3; ON=7 − k", hide="MNABCD", at={"O": 180}))
Z = {"B": (-32.5, 0.0), "D": (32.5, 0.0)}; Z["A"] = max(circle_circle(Z["B"], 25, Z["D"], 60), key=lambda q: q[1]); Z["C"] = min(circle_circle(Z["B"], 39, Z["D"], 52), key=lambda q: q[1])
assert near(norm(Z["A"]), 32.5) and near(norm(Z["C"]), 32.5)
keep(draw("r-ahsme72", "A cyclic quadrilateral with sides 25, 39, 52 and 60 whose diagonal is a diameter", "The dashed diagonal has length $65$ and is a diameter.", Z, given="ABCDA", aux="BD", circ=[(O, 32.5, "given")], right="A:BD C:BD", lens="AB+=25; BC+=39; CD=52; DA=60", hide="ABCD"))
T = tri(6, 5.9, 5.0)
def tr_ang(B, C, a=1.0):
    A = 180 - B - C; k = a / math.sin(math.radians(A)); return tri(a, k * math.sin(math.radians(B)), k * math.sin(math.radians(C)))
T = tr_ang(62, 48, 6); T["H"] = orth(T["A"], T["B"], T["C"]); c_ = circum(T["B"], T["H"], T["C"]); T["D"] = second(T["A"], T["C"], c_); assert near(angle_at(T["D"], T["B"], T["C"]), 110) and near(angle_at(T["B"], T["A"], T["H"]), 20)
keep(draw("r-smt22", "Triangle ABC with orthocenter H; the circle through B, H and C meets CA again at D", "$H$ and $D$ are on the same side of $BC$, on one circle through $B$ and $C$.", T, given="ABCA", key="BDC", key2="BHC", circ=[(c_, dist(c_, T["B"]), "aux")], ang="D:BC", ang2="H:BC", at={"D": 60, "H": 140}, rad=18))
Z = {"B": deg(210), "D": deg(330), "C": deg(270), "A": deg(330 + 140)}; assert near(angle_at(Z["B"], Z["A"], Z["D"]), 70) and near(angle_at(Z["D"], Z["A"], Z["B"]), 50)
Z["P"] = meet(Z["A"], Z["B"], Z["C"], Z["D"]); Z["Q"] = meet(Z["A"], Z["D"], Z["B"], Z["C"]); assert near(angle_at(Z["P"], Z["A"], Z["Q"]) - angle_at(Z["Q"], Z["A"], Z["P"]), 40, 1e-5)
keep(draw("ch-cmimc17", "Cyclic quadrilateral ABCD with AB and CD meeting at P and AD and BC meeting at Q", "$C$ is the midpoint of arc $BD$, so $AC$ bisects the angle at $A$ of triangle $APQ$.", Z, given="ABCDA", aux="BP CP DQ CQ", key="PQ", key2="AC", circ=K, ticks="BC CD", ang="A:PC A:CQ", at={"C": -60}))
T = tri(17, 21, 15); T["I"] = incen(T["A"], T["B"], T["C"]); c_ = circum(T["I"], T["B"], T["C"]); T["P"] = second(T["A"], T["C"], c_); assert near(dist(T["C"], T["P"]), 6)
keep(draw("ch-pumac11", "Triangle ABC with incenter I and the circle through I, B and C meeting AC again at P", "$P$ is the reflection of $B$ in the bisector $AI$.", T, given="ABCA", key="BIC", key2="IP", aux="AI BP", circ=[(c_, dist(c_, T["B"]), "aux")], ticks="AB AP", at={"I": 170, "P": 40}))
def h13(al):
    A = (0.0, 0.0); return None
R_ = 5.0; Z = {"A": (-R_, 0.0), "C": (R_, 0.0), "O": O}; Z["B"] = max(circle_circle(Z["C"], 7, O, R_), key=lambda q: q[1])
def ebe(t): D = mul(deg(t), R_); return dist(Z["B"], foot(Z["A"], Z["B"], D)) - 3
Z["D"] = mul(deg(bisect(ebe, 200, 350)), R_); Z["E"], Z["F"] = foot(Z["A"], Z["B"], Z["D"]), foot(Z["C"], Z["B"], Z["D"]); Z["N"] = mid(Z["B"], Z["D"])
assert near(dist(Z["D"], Z["F"]), 3) and near(dist(Z["B"], Z["E"]), 3)
keep(draw("ch-hmmt13", "Quadrilateral ABCD with right angles at B and D inside the circle on diameter AC, and the perpendiculars AE, ON and CF to BD", "$A$, $O$ and $C$ project onto $BD$ at $E$, $N$ and $F$.", Z, given="ABCDA AC", key="BD", aux="AE CF ON", circ=[("O", R_, "given")], right="E:AB F:CD N:OB B:AC D:AC", at={"E": 20, "F": 200, "N": 20, "O": 100}))
# ch-hmmt07: AB < AD, angle A = 40, angle B of ABD = 130
T = {"A": (0.0, 0.0), "D": (6.0, 0.0)}; T["B"] = mul(deg(40), 6 * math.sin(math.radians(10)) / math.sin(math.radians(130))); c_ = circum(T["A"], T["B"], T["D"]); T["C"] = second(add(T["A"], deg(20)), T["A"], c_); T["E"] = (6 - dist(T["C"], T["D"]), 0.0)
assert near(angle_at(T["B"], T["A"], T["D"]), 130) and near(angle_at(T["C"], T["A"], T["E"]), 55) and near(dist(T["B"], T["C"]), dist(T["C"], T["D"]))
keep(draw("ch-hmmt07", "Quadrilateral ABCD with diagonal AC bisecting angle A, diagonal BD, and E on AD with DE equal to CD", "$C$ is on the circle through $A$, $B$ and $D$ (dashed).", T, given="ABCDA BD", key="AC", key2="CE", curves=[(param(lambda t: add(c_, mul(deg(t), dist(c_, T["A"]))), math.degrees(math.atan2(-c_[1], 3)) - 8, 180 - math.degrees(math.atan2(-c_[1], 3)) + 8), "aux")], ticks="BC CD DE", at={"E": -90, "B": 120, "A": 200, "D": -30}))
Z = cyc("ABCD", (150, 235, 325, 40)); a1 = 150; Z = {"A": deg(125), "C": deg(265), "B": deg(190)}; ph = 125 + 265 - 190 - 180; Z["D"] = deg(ph); Z["P"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); assert near(dot(sub(Z["A"], Z["C"]), sub(Z["B"], Z["D"])), 0)
Z["M"], Z["N"], Z["O"] = mid(Z["A"], Z["D"]), mid(Z["B"], Z["C"]), O; assert near(dist(O, Z["N"]) * 2, dist(Z["A"], Z["D"]))
keep(draw("ch-brahmagupta2", "A cyclic quadrilateral ABCD with perpendicular diagonals meeting at P, the center O, and the midpoints M of AD and N of BC", "$PMON$ is a parallelogram, so $ON=PM$.", Z, given="ABCDA", aux="AC BD", key="ON PM", key2="PN OM", circ=[("O", 1, "given")], right="P:AB N:OB", at={"P": 200, "O": 0}))
# more figures, 2026-12-25
O = (0.0, 0.0)
Z = {"C": (0.0, 0.0), "A": (0.0, 9.0), "B": (12.0, 0.0)}; Z["O"] = mid(Z["A"], Z["B"]); assert near(dist(Z["O"], Z["C"]), 7.5)
keep(draw("c-circumradius", "A right triangle with legs 9 and 12 in the circle whose diameter is its hypotenuse", "The hypotenuse $AB=15$ is a diameter.", Z, given="BCA", key="AB", aux="OC", circ=[("O", 7.5, "given")], right="C:AB", lens="AC=9; CB=12", at={"C": -140, "O": 45}))
Z = cyc("ABCD", (100, 190, 0, 0)); A_, B_ = 73, 96                    # arcs: BCD=146, CDA=192
Z = cyc("ABCD", (110, 110 + 360 - 146 - 128, 110 + 168, 110 - 128)); assert near(angle_at(Z["A"], Z["D"], Z["B"]), 73)and near(angle_at(Z["B"], Z["A"], Z["C"]), 96)
keep(draw("c-opposite", "Cyclic quadrilateral ABCD with angles 73 degrees at A and 96 degrees at B", "Opposite angles of a cyclic quadrilateral add to $180^\\circ$.", Z, given="ABCDA", circ=[(O, 1, "given")], ang="A:DB=73° C:BD", ang2="B:AC*2=96° D:AC*2"))
def cross(a, b, c, d, t):                                            # AC and BD cross at P: PA = a, PC = b, PB = c, PD = d
    Z = {"P": (0.0, 0.0), "A": (-a, 0.0), "C": (b, 0.0), "B": mul(deg(t), -c), "D": mul(deg(t), d)}; o = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(o, Z["D"]), dist(o, Z["A"])); return Z, o
Z, o_ = cross(4.0, 9.0, 6.0, 6.0, 72)
keep(draw("c-products", "Segments AC and BD crossing at P, with their endpoints on one circle", "$A$, $B$, $C$, $D$ are on one circle when the two products are equal.", Z, key="AC", key2="BD", circ=[(o_, dist(o_, Z["A"]), "aux")], lens="AP=4; PC=9; PB+=6; PD!=x", at={"P": 135}))
Z = cyc("ADBC", (205, 335, 120, 50)); al = angle_at(Z["B"], Z["A"], Z["D"])
Z = cyc("ADBC", (235, 305, 150, 60)); assert near(angle_at(Z["B"], Z["A"], Z["D"]), 35) and near(angle_at(Z["C"], Z["A"], Z["D"]), 35)
keep(draw("c-choose", "Points B and C on one circle see segment AD under equal angles of 35 degrees", "$B$ and $C$ see $AD$ under the same angle. Double arcs: the angles on arc $BC$.", Z, given="ABCD AC BD", key2="AD", circ=[(O, 1, "aux")], ang2="B:AD C:AD", ang="A:BC*2 D:BC*2"))
Z = {"B": (0.0, 0.0), "C": (10.0, 0.0)}; Z["A"] = meet(Z["B"], deg(66), Z["C"], add(Z["C"], deg(130))); Z["H"] = orth(Z["A"], Z["B"], Z["C"]); Z["E"] = foot(Z["B"], Z["A"], Z["C"]); Z["F"] = foot(Z["C"], Z["A"], Z["B"])
assert near(angle_at(Z["A"], Z["B"], Z["C"]), 64) and near(angle_at(Z["H"], Z["B"], Z["C"]), 116)
keep(draw("c-bhc", "Triangle ABC with altitudes BE and CF meeting at H", "The altitudes $BE$ and $CF$ meet at $H$. The angles of $AFHE$ at $E$ and $F$ are right.", Z, given="ABCA", key="BE CF", right="E:BA F:CA", ang2="A:BC=64°", ang="H:BC", at={"H": 90}))
Z = cyc("ABCD", (105, 180, 300, 60)); assert near(angle_at(Z["A"], Z["B"], Z["D"]), 120)
keep(draw("r-twice", "Cyclic quadrilateral ABCD whose angle at A is twice the angle at C", "Opposite angles $A$ and $C$ add to $180^\\circ$, and $\\angle A=2\\angle C$.", Z, given="ABCDA", circ=[(O, 1, "given")], ang="A:BD=2x", ang2="C:BD=x"))
Z = {"A": (-3.0, 4.0), "B": (3.0, 4.0), "C": (3.0, -4.0), "D": (-3.0, -4.0)}
keep(draw("r-parallelogram", "A rectangle ABCD in a circle, with its diagonal AC a diameter", "A cyclic parallelogram is a rectangle, and its diagonal $AC$ is a diameter.", Z, given="ABCDA", key="AC", circ=[(O, 5, "given")], right="B:AC", lens="AB!=6; AC=10"))
Z = {"A": (0.0, 0.0), "B": (5.0, 0.0)}; Z["C"] = pt(Z["B"], deg(85), 4.2); Z["D"] = meet(Z["A"], deg(80), Z["C"], add(Z["C"], deg(85 + 75))); o_ = circum(Z["A"], Z["B"], Z["C"])
assert near(angle_at(Z["B"], Z["A"], Z["C"]), 95) and near(angle_at(Z["C"], Z["B"], Z["D"]), 105) and near(angle_at(Z["D"], Z["A"], Z["C"]), 80) and dist(o_, Z["D"]) > dist(o_, Z["A"])
keep(draw("r-not-cyclic", "Quadrilateral ABCD with the circle through A, B and C, which misses D", "The circle through $A$, $B$ and $C$ misses $D$.", Z, given="ABCDA", circ=[(o_, dist(o_, Z["A"]), "aux")], ang="A:DB=80° C:BD=105°", ang2="B:AC=95°"))
Z = None
def tri_angle(t): q, _ = cross(3.0, 8.0, 4.0, 6.0, t); return angle_at(q["A"], q["B"], q["C"]) - 40
Z, o_ = cross(3.0, 8.0, 4.0, 6.0, bisect(tri_angle, 90, 150)); assert near(angle_at(Z["D"], Z["B"], Z["C"]), 40, 1e-5)
keep(draw("r-products", "Segments AC and BD crossing at P with their endpoints on one circle; angles BAC and BDC stand on arc BC", "$\\angle BAC$ and $\\angle BDC$ stand on the same arc $BC$.", Z, given="AC BD", key="AB DC", circ=[(o_, dist(o_, Z["A"]), "aux")], ang2="A:BC D:BC", at={"P": 60}))
Z = {"C": (0.0, 0.0), "A": (0.0, 10.0), "B": (24.0, 0.0)}; Z["M"] = mid(Z["A"], Z["B"]); assert near(dist(Z["M"], Z["C"]), 13)
keep(draw("r-hypotenuse", "A right triangle with legs 10 and 24 in the circle on its hypotenuse, and the segment from the right angle to the midpoint M", "$M$ is the center of the circle through $A$, $B$ and $C$.", Z, given="ABCA", key="CM", circ=[("M", 13, "aux")], right="C:AB", ticks="AM MB", lens="AC=10; CB=24", at={"M": 60, "C": -150}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_03.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
