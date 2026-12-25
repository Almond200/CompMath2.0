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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); low = lambda q: min(q, key=lambda p: p[1])
def ccirc(P, a="A", b="B", c="C"): return circum(P[a], P[b], P[c])
def tq(w, x, y, z, st=0.0):
    """Tangential quadrilateral ABCD about the origin with tangent lengths w, x, y, z; returns the points and the inradius."""
    r = math.sqrt((w * x * y + w * x * z + w * y * z + x * y * z) / (w + x + y + z)); a = st; Q = {}
    for n, t in zip("ABCD", (w, x, y, z)):
        h = math.degrees(math.atan2(t, r)); a += h; Q[n] = mul(deg(a), math.hypot(t, r)); a += h
    assert near(a - st, 360); return Q, r
T = tri(7, 7, 7); T["P"] = low(circle_circle(T["B"], 3, T["C"], 5)); o = ccirc(T); R = dist(o, T["A"]); assert near(dist(o, T["P"]), R) and near(dist(T["A"], T["P"]), 8)
keep(draw("c-equilateral", "Equilateral triangle ABC in its circumcircle with P on the arc BC and PB = 3, PC = 5", "$P$ is on the arc $BC$ away from $A$.", T, given="ABCA BPC", key="AP", circ=[(o, R, "given")], lens="BP=3; PC=5"))
T = tri(9, 8, 7); o = ccirc(T); T["D"] = second(incen(T["A"], T["B"], T["C"]), T["A"], o); assert near(dist(T["A"], T["D"]) / dist(T["C"], T["D"]), 5 / 3)
keep(draw("p-amc04", "Triangle ABC with sides 7, 8, 9 in its circumcircle and the bisector of angle A meeting the circle at D", "$D$ is the midpoint of arc $BC$.", T, given="ABCA", key="AD", key2="BDC", circ=[(o, dist(o, T["A"]), "given")], ang="A:BD A:DC", ticks="BD DC", lens="AB=7; CA=8; BC+=9"))
h = math.sqrt(15.75); Z = {"A": (0.0, 0.0), "D": (5.0, 0.0), "B": (.5, h), "C": (4.5, h)}; o = ccirc(Z); assert near(dist(Z["A"], Z["C"]), 6) and near(dist(Z["B"], Z["A"]), 4) and near(dist(o, Z["D"]), dist(o, Z["A"]))
keep(draw("p-mmaths18", "A cyclic quadrilateral ABCD with AB = BC = CD = a, DA = d and both diagonals e", "Both diagonals cut off two of the three equal arcs.", Z, given="ABCDA", key="AC BD", circ=[(o, dist(o, Z["A"]), "aux")], lens="AB!=a; BC=a; CD!=a; DA!=d; AC=e"))
Z = cyc("ABCD", (90, 200, 296, 340)); assert near(dist(Z["A"], Z["B"]), dist(Z["A"], Z["D"])) and near(angle_at(Z["C"], Z["A"], Z["B"]), angle_at(Z["C"], Z["A"], Z["D"]))
keep(draw("pp-converse-bisect", "Quadrilateral ABCD with AB = AD on a circle, and its diagonals", "Equal chords $AB$ and $AD$ are seen from $C$ under equal angles.", Z, given="ABCDA", key="AC", aux="BD", circ=[(O, 1, "aux")], ticks="AB AD", ang="C:AB C:AD"))
s = math.sqrt(229); T = tri(s, s, s); T["E"] = low(circle_circle(T["B"], 5, T["C"], 12)); T["D"] = meet(T["A"], T["E"], T["B"], T["C"]); o = ccirc(T); assert near(dist(T["A"], T["E"]), 17) and near(angle_at(T["A"], T["E"], T["C"]), angle_at(T["B"], T["E"], T["C"]))
keep(draw("p-hmmt01", "Equilateral triangle ABC with AD extended to E, where angles EAC and EBC are equal; BE = 5 and CE = 12", "The equal angles put $E$ on the circumcircle of $ABC$.", T, given="ABCA BEC", key="AE", circ=[(o, dist(o, T["A"]), "aux")], ang="A:EC B:EC", lens="BE=5; EC=12", at={"D": 150}))
ct = .35; ac = 18 / (7 * ct); q = math.sqrt((18 / 7) ** 2 - ac * ac + 49); th = math.degrees(math.acos(ct)); Z = {"A": O, "C": (ac, 0.0), "B": mul(deg(th), 18 / 7 - q), "D": mul(deg(-th), 18 / 7 + q)}; o = ccirc(Z)
assert near(dist(Z["C"], Z["B"]), 7) and near(dist(Z["C"], Z["D"]), 7) and near(dist(o, Z["D"]), dist(o, Z["A"])) and near(ac * dist(Z["B"], Z["D"]), 36)
keep(draw("p-mmaths16", "Quadrilateral ABCD with AC bisecting angle A and BC = CD = 7, on a circle", "$C$ is the midpoint of an arc $BD$ of the circle through $A$, $B$, $D$.", Z, given="ABCDA", key="AC", key2="BD", circ=[(o, dist(o, O), "aux")], ang="A:BC A:CD", lens="BC=7; CD=7"))
Z = cyc("ABCP", (110, 220, 340, 290)); Z["O"] = O; Z["P"] = mul(Z["A"], -1)
keep(draw("c-simson", "Triangle ABC in its circumcircle with P diametrically opposite A", "The feet of the perpendiculars from $P$ to lines $AB$ and $AC$ are $B$ and $C$.", Z, given="ABCA", key2="AP", aux="BP CP", key="BC", circ=[(O, 1, "given")], right="B:AP C:AP", at={"O": 20}))
Z = cyc("ABCDP", (135, 225, 315, 45, 192)); assert near(dist(Z["P"], Z["C"]) + dist(Z["P"], Z["D"]), (1 + math.sqrt(2)) * (dist(Z["P"], Z["A"]) + dist(Z["P"], Z["B"])))
keep(draw("pp-square", "Square ABCD in its circumcircle with P on the minor arc AB joined to all four vertices", "$P$ is joined to the four vertices of the square.", Z, given="ABCDA", key="PA PB", key2="PC PD", circ=[(O, 1, "given")]))
V = ngon(7, 1, 90 + 360 / 7); Z = {"A" + "₁₂₃₄₅"[k]: V[k] for k in range(5)}; Z["u"], Z["v"] = V[5], V[6]
a, b, c = (dist(V[0], V[k]) for k in (1, 2, 3)); assert near(1 / a, 1 / b + 1 / c)
keep(draw("p-lehigh18", "A regular polygon with the cyclic quadrilateral on its first, third, fourth and fifth vertices", "Ptolemy's theorem is applied to $A_1A_3A_4A_5$. Its sides are in color and its diagonals dashed.", Z, given="A₁A₂A₃A₄A₅uvA₁", key="A₁A₃A₄A₅A₁", aux="A₁A₄ A₃A₅", fill="A₁A₃A₄A₅", circ=[(O, 1, "aux")], hide="u v", lens="A₁A₂=a; A₁A₃+=b"))
T = tri(9, 3, 9); T["D"] = (8.0, 0.0); assert near(dist(T["A"], T["D"]), 3)
keep(draw("p-lehigh07", "Triangle ABC with D on BC, AC = AD = 3, BD = 8 and DC = 1", "The cevian $AD$. The marked segments $AC$ and $AD$ are both $3$.", T, given="ABCA", key="AD", ticks="AD CA", lens="BD=8; DC=1", at={"D": 235}))
T = tri(8, 6.5, 7.5); T["D"] = (3.2, 0.0); o = ccirc(T); T["E"] = second(T["D"], T["A"], o); assert near(dist(T["D"], T["A"]) * dist(T["D"], T["E"]), 3.2 * 4.8)
keep(draw("pp-stewart-ptolemy", "Triangle ABC with the cevian AD extended to E on the circumcircle", "$AB$ has length $c$ and $CA$ length $b$. Ptolemy's theorem is applied to $ABEC$.", T, given="ABCA", key="AE", aux="BEC", circ=[(o, dist(o, T["A"]), "given")], lens="AB+=c; CA=b; BD!=m; DC!=n; AD+=d", at={"D": 40}))
Z, r = tq(2, 2, 3, 5, 200); assert [round(dist(Z[a], Z[b]), 6) for a, b in ("AB", "BC", "CD", "DA")] == [4, 5, 8, 7]
keep(draw("p-lehigh12b", "Quadrilateral ABCD with an inscribed circle and sides AB = 4, BC = 5, CD = 8", "Each vertex has two equal tangent segments, which is Pitot's theorem.", Z, given="ABCD", key="DA", circ=[(O, r, "given")], lens="AB=4; BC=5; CD=8"))
p = math.sqrt(108); Z = {"A": (-6 - p / 2, 0.0), "B": (6 + p / 2, 0.0), "C": (6 - p / 2, 6.0), "D": (p / 2 - 6, 6.0), "F": (6 - p / 2, 0.0)}; assert near(dist(Z["B"], Z["C"]), 12) and near(pdist((0, 3), Z["B"], Z["C"]), 3)
keep(draw("p-aime25", "An isosceles trapezoid with an inscribed circle of radius 3, its legs 12 and its height 6", "The height is twice the radius. The dashed segment cuts off a right triangle with the leg as hypotenuse.", Z, given="ABCDA", key="BC", aux="CF", circ=[((0.0, 3.0), 3, "given")], right="F:BC", lens="BC=12; CF!=6", hide="A B C D F"))
Z = {"A": (-12.5, 0.0), "C": (12.5, 0.0)}; Z["B"] = max(circle_circle(Z["A"], 7, Z["C"], 24), key=lambda p: p[1]); Z["D"] = low(circle_circle(Z["A"], 15, Z["C"], 20)); assert near(dist(Z["B"], Z["D"]), 20)
keep(draw("r-converse", "Quadrilateral ABCD with right angles at B and D and diagonal AC = 25, on the circle with diameter AC", "Sides $7$, $24$, $20$, $15$ on the diameter $AC=25$.", Z, given="ABCDA AC", key="BD", circ=[(O, 12.5, "aux")], right="B:AC D:AC", lens="AB!=7; BC!=24; CD!=20; DA!=15"))
Z = cyc("ABCP", (90, 215, 325, 285)); assert near((dist(Z["P"], Z["B"]) + dist(Z["P"], Z["C"])) / dist(Z["P"], Z["A"]), dist(Z["B"], Z["C"]) / dist(Z["A"], Z["B"]))
keep(draw("r-isosceles", "Isosceles triangle ABC in its circumcircle with P on the arc BC away from A", "Ptolemy's theorem is applied to $ABPC$.", Z, given="ABCA", key="AP", key2="BPC", circ=[(O, 1, "given")], ticks="AB CA"))
T = tri(4, 5, 6); T.update({"P₁": (1.0, 0.0), "P₂": (2.0, 0.0), "P₃": (3.0, 0.0)}); assert near(sum(dist(T["A"], T[k]) ** 2 for k in ("P₁", "P₂", "P₃")), 81.5)
keep(draw("r-lehigh16", "Triangle ABC with AB = 6, AC = 5, BC = 4 and three points dividing BC into four equal parts", "The three cevians to the points that cut $BC$ into quarters.", T, given="ABCA", key="AP₁ AP₂ AP₃", lens="AB=6; CA=5", at={k: -90 for k in ("P₁", "P₂", "P₃")}))
Z = {"A": (-8.0, 0.0), "B": (8.0, 0.0), "C": (2.0, 8.0), "D": (-2.0, 8.0), "F": (2.0, 0.0)}; assert near(dist(Z["B"], Z["C"]), 10) and near(pdist((0, 4), Z["B"], Z["C"]), 4)
keep(draw("r-ahsme88", "An isosceles trapezoid about a circle, with longer base 16 and legs l", "The leg $\\ell$ has height $0.8\\ell$ and horizontal projection $0.6\\ell$.", Z, given="ABCDA", key="BC", aux="CF", circ=[((0.0, 4.0), 4, "given")], right="F:BC", lens="AB=16; BC=ℓ", hide="A B C D F"))
T = tri(14, 15, 13); T["D"] = (5.0, 0.0); T["E"] = foot(T["D"], T["C"], T["A"]); m_ = mid(T["A"], T["B"]); T["F"] = second(T["E"], T["D"], m_); assert near(dot(sub(T["A"], T["F"]), sub(T["B"], T["F"])), 0) and near(dist(T["D"], T["F"]), 16 / 5)
keep(draw("r-amc13", "The 13-14-15 triangle with altitude AD, DE perpendicular to AC, and F on DE with AF perpendicular to BF", "$D$ and $F$ are on the circle with diameter $AB$.", T, given="ABCA AD DE", key="AF BF", circ=[(m_, 6.5, "aux")], right="D:AC E:DC", lens="BD=5; DC=9", at={"D": -90, "F": 70}))
p = .75; q = math.sqrt(9 / 5 - p * p); Z = {"C": O, "A": (0.0, p), "B": (q, 0.0)}; Z["D"], Z["E"] = lerp(Z["A"], Z["B"], 1 / 3), lerp(Z["A"], Z["B"], 2 / 3); assert near(norm(Z["D"]) ** 2 + norm(Z["E"]) ** 2, 1)
keep(draw("r-ahsme80", "A right triangle with segments from the right angle to the two points trisecting the hypotenuse", "The two cevians have lengths $\\sin x$ and $\\cos x$.", Z, given="CABC", key="CD CE", right="C:AB", ticks="AD DE EB", lens="CA=p; CB=q", at={"D": 60, "E": 60}))
Z = {"B": (-12.5, 0.0), "D": (12.5, 0.0)}; Z["A"] = max(circle_circle(Z["B"], 7, Z["D"], 24), key=lambda p: p[1]); Z["C"] = low(circle_circle(Z["B"], 15, Z["D"], 20)); assert near(dist(Z["A"], Z["C"]), 20)
keep(draw("r-lehigh09", "Quadrilateral ABCD with right angles at A and C on the circle with diameter BD = 25", "One choice of the sides: $7$, $24$ on one side of $BD$ and $15$, $20$ on the other.", Z, given="ABCDA BD", key="AC", circ=[(O, 12.5, "aux")], right="A:BD C:BD", lens="AB!=7; DA!=24; BC!=15; CD!=20"))
R = bisect(lambda r: 4 * math.asin(1.5 / r) + 4 * math.asin(5 / r) + 2 * math.asin(7 / r) - 2 * math.pi, 7.0001, 20); g = lambda s: 2 * math.degrees(math.asin(s / (2 * R)))
a = [-90 - g(14) / 2]; [a.append(a[-1] - g(s)) for s in (3, 10, 3, 10)]; Z = cyc("ABCDE", a, R); assert near(dist(Z["A"], Z["E"]), 14) and near(dist(Z["A"], Z["C"]), 12) and near(dist(Z["B"], Z["D"]), 12)
keep(draw("ch-amc14", "A cyclic pentagon with sides 3, 10, 3, 10, 14 and its five diagonals", "$AC=BD=CE$, since each cuts off one arc of each kind.", Z, given="ABCDEA", key="AC BD CE", key2="AD BE", circ=[(O, R, "aux")], lens="AB=3; BC=10; CD=3; DE=10; EA=14"))
R = bisect(lambda r: 10 * math.asin(40.5 / r) + 2 * math.asin(15.5 / r) - 2 * math.pi, 60, 200); g = lambda s: 2 * math.degrees(math.asin(s / (2 * R)))
a = [90 + g(31) / 2, 90 - g(31) / 2]; [a.append(a[-1] - g(81)) for _ in range(4)]; Z = cyc("ABCDEF", a, R); assert near(dist(Z["F"], Z["A"]), 81) and near(sum(dist(Z["A"], Z[k]) for k in "CDE"), 384)
keep(draw("ch-aime91", "A cyclic hexagon with AB = 31 and five sides 81, and the three diagonals from A", "The three diagonals from $A$. All the sides but $AB$ are $81$.", Z, given="ABCDEFA", key="AC AD AE", circ=[(O, R, "aux")], lens="AB=31; AC=x; AD=z; AE=y"))
T = tri(5, 6, 4); o = ccirc(T); I_ = incen(T["A"], T["B"], T["C"]); T["D"], T["E"] = second(I_, T["A"], o), second(I_, T["B"], o)
pr = 1
for u, v in ("BA", "AE", "EC", "CD", "DB"): pr *= dist(T[u], T[v])
assert near(pr, 512)
keep(draw("ch-gmy23", "Triangle ABC in its circumcircle with the bisectors from A and B meeting the circle at D and E", "The pentagon $BAECD$ is in color. $D$ and $E$ are midpoints of arcs.", T, given="ABCA", key="BAECDB", aux="AD BE", circ=[(o, dist(o, T["A"]), "given")], ticks="BD DC AE*2 EC*2"))
Z = {"A": O, "C": (30.0, 0.0), "B": (9.0, 0.0), "D": (15.0, 8.0)}; assert near(dist(Z["A"], Z["D"]), 17) and near(dist(Z["B"], Z["D"]), 10)
keep(draw("ch-aime03", "Isosceles triangle ACD with B on AC, AB = 9 and BC = 21", "One of the triangles: $x=17$ and $y=10$.", Z, given="ACDA", key="BD", ticks="AD CD", lens="AB=9; BC=21; BD!=y", at={"B": -90}))
z = math.sqrt(165) - 9; d = 2 * math.degrees(math.acos((z + 20) / 44)); R = 11 / math.sin(math.radians(d / 2)); Z = {"P" + "₀₁₂₃"[k]: mul(deg(90 + 1.5 * d - k * d), R) for k in range(4)}; assert near(dist(Z["P₀"], Z["P₃"]), z) and near(dist(Z["P₀"], Z["P₂"]), z + 20) and d < 120
keep(draw("ch-aime01", "Four points on a circle, each d degrees after the one before, with the quadrilateral and its diagonals", "Ptolemy's theorem is applied to $P_0P_1P_2P_3$. The marked chords are $22$, and the dashed diagonals have length $y$.", Z, given="P₀P₁P₂P₃", key="P₀P₃", aux="P₀P₂ P₁P₃", circ=[(O, R, "given")], ticks="P₀P₁ P₁P₂ P₂P₃", lens="P₁P₂!=22; P₀P₃=z", at={"P₀": 110, "P₃": 70}))
T = tri(6, 5, 5.6); T["X"] = (3.0, -3 * math.sqrt(3)); T["P"] = (2.6, 1.5); s = sum(dist(T["P"], T[k]) for k in "ABC"); assert s > dist(T["A"], T["X"]) and dist(T["P"], T["B"]) + dist(T["P"], T["C"]) > dist(T["P"], T["X"])
keep(draw("ch-fermat", "Triangle ABC with the equilateral triangle BCX outside it and a point P inside", "$PBXC$ is a convex quadrilateral, and $PB+PC\\ge PX$.", T, given="ABCA", key="AP PX", key2="PB PC", aux="BXC", at={"P": 20}))
# more figures, 2026-12-25
O = (0.0, 0.0)
def cycq(a, b, c, d):                                                # cyclic ABCD with AB = a, BC = b, CD = c, DA = d; the center is O
    x = math.degrees(math.acos((a * a + b * b - c * c - d * d) / (2 * (a * b + c * d)))); Z = {"B": (0.0, 0.0), "C": (float(b), 0.0), "A": mul(deg(x), a)}
    o = circum(Z["A"], Z["B"], Z["C"]); R = dist(o, Z["B"]); D = [p for p in circle_circle(Z["A"], d, Z["C"], c) if near(dist(o, p), R)]
    Z["D"] = max(D, key=lambda p: dist(p, Z["B"])); assert near(dist(Z["C"], Z["D"]), c) and near(dist(Z["D"], Z["A"]), d); return Z, o, R
Z = {"A": (0.0, 3.0), "B": (0.0, 0.0), "C": (4.0, 0.0), "D": (4.0, 3.0)}
keep(draw("open-rect", "A 3 by 4 rectangle ABCD with its diagonals, in its circumscribed circle", "Both diagonals of the rectangle are $5$.", Z, given="ABCDA", key="AC BD", circ=[((2, 1.5), 2.5, "aux")], lens="AB=3; BC!=4"))
Z = cyc("PRQS", (150, 60, 330, 220))
keep(draw("c-order", "Points P, R, Q, S in this order on a circle; PQ and RS are the diagonals", "In the order $P$, $R$, $Q$, $S$ the diagonals are $PQ$ and $RS$.", Z, given="PRQSP", key="PQ RS", circ=[(O, 1, "given")]))
s_ = 7.0; Z = {"B": (0.0, 0.0), "C": (s_, 0.0), "A": (s_ / 2, s_ * math.sqrt(3) / 2)}; o_ = circum(Z["A"], Z["B"], Z["C"]); R_ = dist(o_, Z["A"])
al = bisect(lambda t: dist(add(o_, mul(deg(t), R_)), Z["B"]) + dist(add(o_, mul(deg(t), R_)), Z["C"]) - 8, 211, 270); Z["P"] = add(o_, mul(deg(al), R_)); assert near(dist(Z["P"], Z["A"]), 8, 1e-5)
keep(draw("pp-largest", "An equilateral triangle ABC with P on the arc BC of its circumcircle", "The largest $PA$: $P$ is on arc $BC$, where $PA=PB+PC$.", Z, given="ABCA", key="PA", key2="PB PC", circ=[(o_, R_, "aux")], lens="AC=7", at={"P": -100}))
h_ = 2.5; Z = {"A": (0.0, h_), "B": (-h_, 0.0), "C": (0.0, -h_), "D": (h_, 0.0)}
keep(draw("pp-amgm", "A square with its two diagonals of length 5, in a circle", "Both steps are equalities for this square, whose diagonals are $5$.", Z, given="ABCDA", key="AC", key2="BD", circ=[(O, h_, "aux")]))
Z = {"A": (-4.0, 0.0), "B": (0.0, 3.0), "C": (4.0, 0.0), "D": (0.0, -3.0)}; o_ = circum(Z["A"], Z["B"], Z["C"]); Z["M"] = O; assert dist(o_, Z["D"]) < dist(o_, Z["A"])
keep(draw("c-converse", "A rhombus ABCD with side 5 and diagonals 6 and 8; the circle through A, B and C misses D", "The circle through $A$, $B$ and $C$ misses $D$.", Z, given="ABCDA", key="AC", key2="BD", circ=[(o_, dist(o_, Z["A"]), "aux")], right="M:BC", lens="AB!=5; MC=4; BM=3", hide="M", box=(-6.2, 6.2, -5.5, 4.6), width=330, crop=True))
H = dict(zip("ABCDE", ngon(5))); assert near(dist(H["A"], H["C"]) / dist(H["A"], H["B"]), (1 + math.sqrt(5)) / 2)
keep(draw("c-pentagon", "A regular pentagon ABCDE with one side x and one diagonal of length 2", "The ratio of diagonal to side is $\\varphi$.", H, given="ABCDEA", key="AC", key2="AB", lens="AC=2; AB=x"))
Z = {"C": (0.0, 0.0), "A": (0.0, 6.0), "B": (8.0, 0.0)}; Z["M"] = mid(Z["A"], Z["B"]); assert near(dist(Z["C"], Z["M"]), 5)
keep(draw("c-median", "A right triangle with legs 6 and 8 and the median to its hypotenuse", "The midpoint $M$ of the hypotenuse is equally far from $A$, $B$ and $C$.", Z, given="ABCA", key="CM", right="C:AB", ticks="AM MB", lens="AC=6; CB=8; CM=m"))
Z, o_, R_ = cycq(2.0, 3.0, 4.0, 5.0); assert near(polyarea([Z[k] for k in "ABCD"]) ** 2, 120)
keep(draw("c-brahmagupta", "A cyclic quadrilateral with sides 2, 3, 4 and 5", "One order of the four sides. Every other order gives the same area.", Z, given="ABCDA", circ=[(o_, R_, "aux")], fill="ABCD", lens="AB=2; BC+=3; CD=4; DA=5"))
Z = {"A": (0.0, 0.0), "C": (math.sqrt(85), 0.0)}; e_, f_ = circle_circle(Z["A"], 6, Z["C"], 7); Z["B"], Z["D"] = (e_, f_) if e_[1] > 0 else (f_, e_); assert near(angle_at(Z["B"], Z["A"], Z["C"]), 90)
keep(draw("p-bmt16", "The kite ABCD with sides 6, 7, 7, 6; its axis AC is a diameter of the circle", "The kite is symmetric about $AC$, a diameter.", Z, given="ABCDA", key="AC", circ=[(mid(Z["A"], Z["C"]), math.sqrt(85) / 2, "aux")], right="B:AC D:AC", lens="AB!=6; BC!=7; CD!=7; DA!=6"))
Z, o_, R_ = cycq(3.0, 4.0, 5.0, 6.0); assert near(dist(Z["A"], Z["C"]) * dist(Z["B"], Z["D"]), 39)
keep(draw("r-ptolemy", "A cyclic quadrilateral ABCD with sides 3, 4, 5, 6 and its diagonals", "Opposite sides are $3$ and $5$, and $4$ and $6$.", Z, given="ABCDA", key="AC BD", circ=[(o_, R_, "aux")], lens="AB+=3; BC+=4; CD=5; DA=6"))
Z = tri(6, 7, 5); Z["M"] = mid(Z["B"], Z["C"]); assert near(dist(Z["A"], Z["M"]) ** 2, 28)
keep(draw("r-median", "A triangle with sides 5, 6 and 7 and the median to the side of length 6", "The median $AM$ to the side $BC=6$.", Z, given="ABCA", key="AM", ticks="BM MC", lens="AB=5; AC=7; AM=m"))
Z = tri(4, 6, 3); Z["D"] = (8.0, 0.0); assert near(dist(Z["A"], Z["D"]) ** 2, 95)
keep(draw("r-lehigh12", "Triangle ABC with BC extended through C to D so that CD equals BC", "$AC$ is the median of triangle $ABD$.", Z, given="AB BD", key="AC", key2="AD", ticks="BC CD", lens="AB=3; AC!=6", at={"C": -90}))
def gap(a): return sum(math.degrees(math.atan(2 / x)) for x in (a, 5 - a, 1 + a, 7 - a)) - 180
a_ = bisect(gap, .05, 2); te = (a_, 5 - a_, 1 + a_, 7 - a_); q = [0.0]
for x in te: q.append(q[-1] + 180 - 2 * math.degrees(math.atan(2 / x)))
assert near(q[-1], 360, 1e-5); V = []                                # touch points at angles q; vertex k between touch points k and k + 1
for k in range(4): V.append(mul(deg((q[k] + q[k + 1]) / 2), math.hypot(2, te[k])))
Z = dict(zip("ABCD", [rot(v, O, 60) for v in V])); assert near(dist(Z["A"], Z["B"]), 5, 1e-5) and near(dist(Z["B"], Z["C"]), 6, 1e-5) and near(dist(Z["C"], Z["D"]), 8, 1e-5) and near(dist(Z["D"], Z["A"]), 7, 1e-5)
Z["I"] = O; Z["F"] = foot(O, Z["C"], Z["D"])
keep(draw("r-pitot", "A quadrilateral with sides 5, 6, 8 and x around its inscribed circle of radius 2", "All four sides touch the circle of radius $2$. The sides $5$ and $8$ are opposite.", Z, given="ABCDA", aux="IF", circ=[("I", 2, "key")], right="F:IC", lens="AB=5; BC=6; CD=8; DA=x; IF=2", hide="F", at={"I": 150}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_05.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
