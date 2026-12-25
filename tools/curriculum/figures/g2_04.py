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

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0)
Z = {"D": O, **cyc("ABC", (-130, -50, 70))}
keep(draw("c-hidden", "Points A, B and C on a circle with center D, with the angles at C and D standing on AB", "$DA=DB=DC$, so $D$ is the center of a circle through $A$, $B$ and $C$.", Z, given="ADB", key="ACB", circ=[("D", 1, "aux")], ticks="DA DB DC", aux="DC", ang2="D:AB=80°", ang="C:AB", at={"D": 150}))
Z = {"A": (0.0, 0.0), "B": (0.0, 13.0), "D": mul(deg(-30), 46)}; Z["C"] = meet(Z["B"], (1.0, 13.0), Z["D"], add(Z["D"], deg(60))); Z["E"] = meet(Z["A"], Z["B"], Z["C"], Z["D"])
Z = {k: rot(p, O, 90) for k, p in Z.items()}; assert near(angle_at(Z["A"], Z["B"], Z["D"]), 120) and near(dist(Z["A"], Z["C"]), 62)
keep(draw("p-ahsme98", "Quadrilateral ABCD with right angles at B and D and a 120 degree angle at A; BA and CD extended meet at E", "$BA$ and $CD$ are extended to meet at $E$. $AC$ is the diameter of the circle through the four points.", Z, given="ABCDA", key="AC", aux="AE DE", circ=[(mid(Z["A"], Z["C"]), 31, "aux")], right="B:AC D:AC", ang2="A:DE=60°", lens="AB=13; AD!=46"))
T = tri(6, 6, 6); T["O"] = incen(T["A"], T["B"], T["C"]); c_ = circum(T["B"], T["O"], T["C"]); T["P"] = add(c_, mul(deg(62), dist(c_, T["B"]))); assert near(angle_at(T["P"], T["B"], T["C"]), 120)
keep(draw("pp-equilateral", "Equilateral triangle ABC with its center O and a point P, both seeing BC at 120 degrees", "$O$ and $P$ both see $BC$ at $120^\\circ$, from the same side.", T, given="ABCA", key="BPC", key2="BOC", curves=[(param(lambda t: add(c_, mul(deg(t), dist(c_, T["B"]))), 28, 152), "aux")], ang="P:BC", ang2="O:BC", at={"P": 40, "O": 100}))
Z = {"O": O, "B": deg(72), "C": deg(-72)}; Z["A"] = (1 / math.cos(math.radians(72)), 0.0); assert near(angle_at(Z["A"], Z["B"], Z["C"]), 36)
keep(draw("p-amc11", "Two tangents from A touching a circle at B and C, with the chord BC", "Each tangent makes an angle of $72^\\circ$ with the chord $BC$.", Z, given="ABC AC", key="BC", circ=[("O", 1, "given")], ang2="B:AC C:AB", ang="A:BC", hide="O"))
T = tri(7, 6.4, 5.6); T["E"] = foot(T["B"], T["A"], T["C"]); T["F"] = foot(T["C"], T["A"], T["B"]); c_ = circum(T["A"], T["B"], T["C"]); v = unit(perp(sub(T["A"], c_))); v = v if v[0] > 0 else mul(v, -1)
T["X"] = pt(T["A"], v, 3); T["Y"] = pt(T["A"], v, -3); w = unit(sub(T["E"], T["F"])); assert near(w[0] * v[1] - w[1] * v[0], 0)
keep(draw("pp-tangent-parallel", "Triangle ABC in its circumcircle with altitudes BE and CF, the segment EF and the tangent XY at A", "The tangent at $A$ and the segment $EF$ make equal angles with $AC$.", T, given="ABCA", key="YX EF", aux="BE CF", circ=[(c_, dist(c_, T["A"]), "given")], ang="A:XC E:AF B:AC", hide="Y", at={"A": 90, "X": 80, "E": 10, "F": 170}))
Z = {"P": O, "A": (-2.0, 0.0), "C": (8.0, 0.0), "B": (0.0, 4.0), "D": (0.0, -4.0)}; c_ = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(c_, Z["D"]), 5)
keep(draw("ex-perp", "Perpendicular chords AC and BD of a circle meeting at P, with the sides AB and CD", "$AB$ and $CD$ are the hypotenuses of the two shaded right triangles.", Z, given="AC BD", key="AB", key2="CD", circ=[(c_, 5, "given")], right="P:AD", fill="ABP", fill2="CDP", lens="PA=2; PC=8; PB=4", at={"P": 45}))
def pow_sec(p, a, b, r, lo, hi, sg=1):                               # a line through p whose nearer distance to the circle (O, r) is a
    t = bisect(lambda q: dist(p, chord(p, sg * q, r)[0]) - a, lo, hi); return chord(p, sg * t, r)
P = (-math.sqrt(24 + 6.5 ** 2), 0.0); mx = math.degrees(math.asin(6.5 / -P[0])) - 1e-6
Z = {"P": P, **dict(zip("AB", pow_sec(P, 2, 12, 6.5, .001, mx))), **dict(zip("CD", pow_sec(P, 3, 8, 6.5, .001, mx, -1)))}; assert near(dist(Z["C"], Z["D"]), 5) and near(dist(P, Z["B"]), 12)
keep(draw("pp-converse", "Lines from P through A and B and through C and D, with the circle through the four points", "For the right length $CD$, the four points lie on the dashed circle.", Z, key="PB", key2="PD", circ=[(O, 6.5, "aux")], lens="PA=2; AB=10; PC=3", at={"P": 180}))
def two_tangent(r1, r2, d):                                          # circles above the line y = 0, touching it at M and N
    Z = {"M": (0.0, 0.0), "N": (d, 0.0)}; o1, o2 = (0.0, r1), (d, r2); p, q = circle_circle(o1, r1, o2, r2)
    p, q = (p, q) if p[1] > q[1] else (q, p); Z["P"], Z["Q"] = p, q; Z["K"] = meet(p, q, Z["M"], Z["N"]); return Z, o1, o2
Z, o1, o2 = two_tangent(2.0, 2.8, 3.4); assert near(Z["K"][0], 1.7)
keep(draw("pp-midpoint", "Two circles meeting at P and Q with a common tangent MN; line PQ meets MN at K", "$K$ has the same power with respect to both circles.", Z, given="MN", key="PK", circ=[(o1, 2.0, "given"), (o2, 2.8, "given")], ticks="MK KN", at={"M": -90, "N": -90, "K": -90, "P": 90, "Q": 130}))
A_, B_ = (0.0, 1.4), (0.0, -1.4); o1, o2 = (-.9, 0.0), (1.5, 0.0); r1, r2 = dist(o1, A_), dist(o2, A_)
Z = {"A": A_, "B": B_, "C": second(add(A_, perp(sub(A_, o1))), A_, o2), "D": second(add(A_, perp(sub(A_, o2))), A_, o1)}; assert near(dist(A_, B_) ** 2, dist(B_, Z["C"]) * dist(B_, Z["D"]))
keep(draw("pp-two-tangents", "Two circles through A and B; the tangent at A to each circle meets the other circle again, at C and D", "$AC$ touches the first circle and $AD$ touches the second. Equal angles have equal marks.", Z, given="AC AD", key="AB", aux="BC BD", circ=[(o1, r1, "given"), (o2, r2, "given")], ang="A:BC D:AB", ang2="A:BD*2 C:AB*2", at={"A": 90, "B": -90}))
AF = 27.9; hx = (AF - 10) / 2; h_ = math.sqrt(121 - hx * hx); Z = {"A": (0.0, 0.0), "F": (AF, 0.0), "E": (hx, h_), "D": (hx + 10, h_)}; c_ = circum(Z["A"], Z["E"], Z["D"]); tg = add(Z["D"], perp(sub(Z["D"], c_)))
Z["B"], Z["C"], Z["P"] = meet(Z["A"], Z["E"], Z["D"], tg), meet(Z["A"], Z["F"], Z["D"], tg), meet(Z["E"], Z["F"], Z["D"], tg)
assert near(dist(Z["E"], Z["F"]), 20) and near(angle_at(Z["A"], Z["B"], Z["D"]), angle_at(Z["C"], Z["A"], Z["B"])) and near(dist(Z["P"], Z["D"]) + 11 + dist(Z["P"], Z["F"]), 231)
del Z["P"]
keep(draw("p-gmy24", "Triangle ABC with a circle through A tangent to BC at D, meeting AB at E and AC at F", "$DE\\parallel AC$, so $AEDF$ is an isosceles trapezoid. Lines $EF$ and $BC$ meet at $P$, far to the left.", Z, given="ABCA", key="EF", key2="ED", aux="AD DF", circ=[(c_, dist(c_, Z["D"]), "given")], ang="A:BD C:AB D:EB", lens="AE=11; DE+=10", at={"D": 60, "E": 120}))
T = {"B": deg(200), "C": deg(340), "A": deg(100)}; T["T"] = meet(T["B"], add(T["B"], perp(T["B"])), T["C"], add(T["C"], perp(T["C"]))); assert near(angle_at(T["A"], T["B"], T["C"]), 70) and near(angle_at(T["T"], T["B"], T["C"]), 40)
keep(draw("r-vertex", "Triangle ABC in its circumcircle with the tangents at B and C meeting at T", "Each tangent makes the angle $\\angle BAC$ with the chord $BC$.", T, given="ABCA", key="BTC", circ=[(O, 1, "given")], ang="A:BC B:CT C:BT", ang2="T:BC=40°"))
Z = {"A": deg(150), "B": deg(214), "C": deg(290), "D": deg(46)}; Z["P"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); assert near(angle_at(Z["B"], Z["A"], Z["D"]), 52) and near(dot(sub(Z["A"], Z["C"]), sub(Z["B"], Z["D"])), 0)
keep(draw("r-perp", "A cyclic quadrilateral ABCD with perpendicular diagonals meeting at P", "The angle marked at $B$ is $52^\\circ$. The angles marked at $A$ and $D$ stand on arc $BC$.", Z, given="ABCDA", key="AC BD", circ=[(O, 1, "given")], right="P:AB", ang="A:BC D:BC", ang2="B:AD", at={"P": 20}))
Z = {"A": deg(180), "C": deg(0), "B": deg(180 + 130), "D": deg(75)}; assert near(angle_at(Z["A"], Z["B"], Z["C"]), 25)
keep(draw("r-right", "Quadrilateral ABCD with right angles at B and D on the circle with diameter AC, and the diagonal BD", "The circle has diameter $AC$. The angles at $A$ and $D$ stand on arc $BC$.", Z, given="ABCDA AC", key="BD", circ=[(O, 1, "aux")], right="B:AC D:AC", ang="A:BC=25° D:BC"))
Z = {"A": deg(90), "B": deg(230), "C": deg(310), "D": deg(262)}; assert near(angle_at(Z["A"], Z["B"], Z["C"]), 40)
keep(draw("r-strategy", "Isosceles triangle ABC in its circumcircle with D on the arc BC away from A", "$A$ and $D$ are opposite vertices of the cyclic quadrilateral $ABDC$.", Z, given="ABCA", key="BDC", circ=[(O, 1, "given")], ang2="A:BC=40°", ang="D:BC", at={"B": 200, "C": -20}))
Z = {"P": (-1 / math.sin(math.radians(25)), 0.0), "C": deg(-35)}; a, b = tangents(Z["P"], O, 1); Z["A"], Z["B"] = (a, b) if a[1] > b[1] else (b, a); assert near(angle_at(Z["C"], Z["A"], Z["B"]), 65)
keep(draw("r-two-tangents", "Tangents from P touching a circle at A and B, with C on the major arc AB", "$\\angle PAB=\\angle PBA=\\angle ACB$.", Z, given="APB", key="ACB", aux="AB", circ=[(O, 1, "given")], ang="C:AB A:PB B:PA", ang2="P:AB=50°"))
u = deg(28); Z = {"T": O, "A": second(u, O, (-1.0, 0.0)), "B": second(u, O, (1.5, 0.0)), "s1": (0.0, 1.5), "s2": (0.0, -1.5)}
for n, c in (("A", (-1.0, 0.0)), ("B", (1.5, 0.0))):
    v = unit(perp(sub(Z[n], c))); Z[n.lower() + "1"], Z[n.lower() + "2"] = pt(Z[n], v, 1.4), pt(Z[n], v, -1.4)
v, w = unit(sub(Z["a1"], Z["a2"])), unit(sub(Z["b1"], Z["b2"])); assert near(v[0] * w[1] - v[1] * w[0], 0)
keep(draw("r-parallel-proof", "Two circles touching at T, a line ATB, and the tangents at A, T and B", "Dashed: the common tangent at $T$. The tangents at $A$ and $B$ are in color.", Z, given="AB", aux="s1-s2", key="a1-a2 b1-b2", circ=[((-1.0, 0.0), 1, "given"), ((1.5, 0.0), 1.5, "given")], hide="s1 s2 a1 a2 b1 b2", at={"T": -60}))
Z = {"B": (-15.0, 0.0), "C": (15.0, 0.0), "P": (0.0, -8.0), "Y": O}; c_ = circum(Z["B"], Z["C"], Z["P"]); r_ = norm(sub(c_, Z["B"])); Z["A"] = add(c_, mul(deg(115), r_)); Z["X"] = meet(Z["A"], Z["P"], Z["B"], Z["C"])
assert near(angle_at(Z["A"], Z["B"], Z["P"]), angle_at(Z["A"], Z["C"], Z["P"]))
keep(draw("r-mbmt25", "Triangle ABC in its circumcircle; the bisector AX meets the circle again at P, and PY is perpendicular to BC", "$P$ is the midpoint of arc $BC$, so $Y$ is the midpoint of $BC$.", Z, given="ABCA", key="BPC", aux="AP PY", circ=[(c_, r_, "given")], right="Y:PC", ang2="A:BP A:PC", ticks="PB PC", at={"X": 200, "Y": 60, "P": -90}))
s15 = math.sqrt(15); Z = {"X": O, "M": (-2.0, 0.0), "N": (2.0, 0.0), "P": (1.0, s15), "Q": (.25, s15 / 4)}; c1, c2 = circum(Z["M"], Z["P"], Z["Q"]), circum(Z["N"], Z["P"], Z["Q"]); assert near(c1[0], -2) and near(c2[0], 2) and near(dist(Z["Q"], Z["M"]) ** 2, 6)
keep(draw("ch-smt19", "Two circles meeting at P and Q with the common tangent MN nearer to Q; line PQ meets MN at its midpoint X", "$X$ is the midpoint of $MN$, and $NX$ and $NP$ make triangles $XNQ$ and $XPN$ similar.", Z, given="MN", key="PX", key2="QN PN", aux="QM", circ=[(c1, abs(c1[1]), "given"), (c2, abs(c2[1]), "given")], lens="PQ=3; QN=2", ticks="MX NX", at={"X": -90, "M": -90, "N": -90, "Q": 170, "P": 90}))
s3 = math.sqrt(3); r_ = 40 * s3 / 39; t_ = r_ * s3; Z = {"B": O, "C": (8.0, 0.0), "A": (2.5, 2.5 * s3), "Z": mul(deg(60), t_), "W": (t_, 0.0)}; c_ = (t_, r_); u = unit(sub(Z["C"], Z["A"])); tt = line_circle(Z["A"], u, c_, r_)
Z["X"], Z["Y"] = pt(Z["A"], u, tt[0]), pt(Z["A"], u, tt[1]); assert near(Z["Y"][1], Z["Z"][1])
keep(draw("ch-hmmt24", "Triangle ABC with a circle touching AB at Z and BC at W and meeting CA at X and Y; ZY is parallel to BC", "The circle touches $AB$ at $Z$ and $BC$ at $W$, and $ZY\\parallel BC$.", Z, given="ABCA", key="ZY", circ=[(c_, r_, "given")], lens="AB=5; BC=8", ang2="B:AC", at={"W": -90, "Y": 30, "X": 60, "Z": 160}))
h_ = math.sqrt(399); Z = {"A": (1.0, h_), "B": (21.0, h_), "C": (22.0, 0.0), "D": O}; c_ = circum(Z["A"], Z["B"], Z["C"]); Z["M"], Z["N"] = mid(Z["A"], Z["D"]), mid(Z["B"], Z["C"]); u = (-1.0, 0.0); tt = line_circle(Z["M"], u, c_, dist(c_, O)); Z["K"] = pt(Z["M"], u, max(tt)); Z["K′"] = pt(Z["M"], u, min(tt)); assert near(dist(Z["K"], Z["M"]), 4) and near(dist(Z["A"], Z["M"]), 10)
keep(draw("ch-pumac25", "An isosceles trapezoid ABCD in its circumcircle, with the midline MN extended to the circle at K and K prime", "The chord $KK'$ passes through $M$, the midpoint of the chord $AD$.", Z, given="ABCDA", key="K-K′", circ=[(c_, dist(c_, O), "given")], lens="AB!=20; CD!=22; KM=k; MA!=m; MD+=m", at={"M": -45, "N": 225}))
c1, c2 = (-1.3, 0.0), (1.5, 0.0); P_, Q_ = circle_circle(c1, 1.7, c2, 1.9); P_, Q_ = (P_, Q_) if P_[1] > Q_[1] else (Q_, P_)
Z = {"P": P_, "Q": Q_, "A": second(add(P_, deg(6)), P_, c1), "B": second(add(P_, deg(6)), P_, c2)}; Z["T"] = meet(Z["A"], add(Z["A"], perp(sub(Z["A"], c1))), Z["B"], add(Z["B"], perp(sub(Z["B"], c2)))); cc = circum(Z["A"], Z["B"], Z["Q"]); assert near(dist(cc, Z["T"]), dist(cc, Z["A"]))
keep(draw("ch-tangents", "Two circles meeting at P and Q, a line APB, the tangents at A and B meeting at T, and the triangle AQB", "Equal angles have equal marks: $\\angle TAB=\\angle AQP$ and $\\angle TBA=\\angle PQB$.", Z, given="AB", key="ATB", aux="QA QB QP", circ=[(c1, 1.7, "given"), (c2, 1.9, "given")], ang="A:TB Q:AP", ang2="B:TA*2 Q:PB*2", at={"P": 100, "Q": -90}))
# more figures, 2026-12-25
O = (0.0, 0.0)
def cross(a, b, c, d, t):                                            # AC and BD cross at P: PA = a, PC = b, PB = c, PD = d
    Z = {"P": (0.0, 0.0), "A": (-a, 0.0), "C": (b, 0.0), "B": mul(deg(t), -c), "D": mul(deg(t), d)}; o = circum(Z["A"], Z["B"], Z["C"]); assert near(dist(o, Z["D"]), dist(o, Z["A"])); return Z, o
def outside(a, b, r):                                                # a secant PAB of the circle (O, r) with PA = a, PB = b, and the tangent PT
    P = (-math.sqrt(a * b + r * r), 0.0); al = bisect(lambda t: dist(P, chord(P, t, r)[0]) - a, .01, math.degrees(math.asin(r / dist(P, O))) - 1e-6)
    Z = {"P": P, **dict(zip("AB", chord(P, al, r)))}; Z["T"] = min(tangents(P, O, r), key=lambda q: q[1]); assert near(dist(P, Z["B"]), b) and near(dist(P, Z["T"]) ** 2, a * b); return Z
Z = {"A": (-1.0, 0.0), "D": (1.0, 0.0), "B": deg(125), "C": deg(55)}
keep(draw("open-choose", "Right angles ABD and ACD standing on the segment AD, with the circle on the diameter AD", "$B$ and $C$ see $AD$ at right angles.", Z, given="ABD ACD", key="AD", circ=[(O, 1, "aux")], right="B:AD C:AD"))
Z = {**cyc("ABC", (-140, -40, 85)), "C′": deg(170)}; Z["T"] = add(Z["A"], mul(deg(-140 - 90 + 180), -1.0)); ta = deg(-140 + 90); Z["T"] = add(Z["A"], mul(ta, .95))
assert near(angle_at(Z["C"], Z["A"], Z["B"]), 50) and near(angle_at(Z["C′"], Z["A"], Z["B"]), 50) and near(angle_at(Z["A"], Z["T"], Z["B"]), 50)
keep(draw("c-limit", "A chord AB, two inscribed angles on it with vertices C and C-prime, and the tangent at A", "The angle at $C$ stays $50^\\circ$ as $C$ moves to $C'$ and on toward $A$. The angle between the tangent and the chord is its limit.", Z, given="ACB AB", aux="A-C′-B", key="AT", circ=[(O, 1, "given")], ang2="C:AB C′:AB", ang="A:TB", hide="T"))
Z = {**cyc("ABC", (-125, -55, 100))}; Z["T"] = add(Z["A"], mul(deg(-35), 1.0)); Z["S"] = sub(Z["A"], mul(deg(-35), .5)); assert near(angle_at(Z["A"], Z["T"], Z["B"]), 35) and near(angle_at(Z["C"], Z["A"], Z["B"]), 35)
keep(draw("c-tc", "The tangent at A, the chord AB and the inscribed angle ACB on the other side", "Both marked angles are $35^\\circ$.", Z, given="ACB", key="ST", key2="AB", circ=[(O, 1, "given")], ang="A:TB", ang2="C:AB", hide="ST", at={"A": 215}))
a0 = 100.0; Z = cyc("ABCD", (a0 + 70, a0 + 70 + 95, a0 - 110, a0)); Z = cyc("ABDC", (190, 260, 90, 340)); Z["P"] = meet(Z["A"], Z["C"], Z["B"], Z["D"])
def arcs(names, *ar, start=0.0):                                     # points in order with these arcs between them
    q = [start]
    for x in ar: q.append(q[-1] + x)
    return cyc(names, q[:len(names)])
Z = arcs("ABCD", 70, 100, 110, 80, start=145); Z["P"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); assert near(angle_at(Z["P"], Z["A"], Z["B"]), 90)
def arc(a, b, n=40): return [mul(deg(a + (b - a) * i / n), 1.0) for i in range(n + 1)]
keep(draw("c-arcs", "Perpendicular chords AC and BD crossing at P, with the arcs AB and CD", "The right angle at $P$ is half the sum of the arcs $AB$ and $CD$.", Z, given="AC BD", circ=[(O, 1, "given")], curves=[(arc(145, 215), "key"), (arc(315, 425), "key2")], right="P:AB", tags=[(mul(deg(180), 1.0), "70°", 180), (mul(deg(10), 1.0), "x", 10)], at={"P": 45}))
Z, o_ = cross(3.0, 4.0, 2.0, 6.0, 90); assert near(4 * dist(o_, Z["A"]) ** 2, 65)
keep(draw("p-ahsme57", "Two perpendicular chords crossing at P, one cut into 3 and 4, the other into 2 and 6", "The chords $AC$ and $BD$ cross at a right angle.", Z, key="AC", key2="BD", circ=[(o_, dist(o_, Z["A"]), "given")], right="P:CD", lens="AP=3; PC!=4; PB!=2; PD!=6", at={"P": 135}))
Z = arcs("ABCD", 80, 130, 100, 50, start=140); Z["P"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); assert near(angle_at(Z["P"], Z["A"], Z["B"]), 90)
keep(draw("pp-arcs", "Perpendicular chords AC and BD, with arcs AB of 80 degrees and BC of 130 degrees", "Arcs $BC$ and $DA$ are opposite each other, and so are $AB$ and $CD$.", Z, given="AC BD", circ=[(O, 1, "given")], curves=[(arc(220, 350), "key"), (arc(90, 140), "key")], right="P:AB", tags=[(deg(180), "80°", 180), (deg(285), "130°", 285), (deg(115), "x", 115)], at={"P": 45}))
al = 2 * math.degrees(math.asin(.6)); assert near(al + 2 * math.degrees(math.asin(.8)), 180)
Z = {k: mul(p, 5) for k, p in arcs("ABCD", al, 95, 180 - al, 85, start=145).items()}; Z["P"] = meet(Z["A"], Z["C"], Z["B"], Z["D"]); assert near(dist(Z["A"], Z["B"]), 6) and near(dist(Z["C"], Z["D"]), 8) and near(angle_at(Z["P"], Z["A"], Z["B"]), 90)
keep(draw("pp-radius", "Perpendicular chords AC and BD with AB equal to 6 and CD equal to 8", "The opposite sides $AB$ and $CD$ of the perpendicular chords.", Z, given="AC BD", key="AB", key2="CD", circ=[(O, 5, "given")], right="P:AB", lens="AB=6; CD=8", at={"P": 45}))
Z = {"P": (0.0, 0.0), "A": (-4.0, 0.0), "B": (3.0, 0.0), "C": mul(deg(62), 2.0), "D": mul(deg(62), 6.0)}; o_ = circum(Z["A"], Z["B"], Z["C"])
keep(draw("c-signs", "Point P between A and B on one line, with C and D on the same side of P on another line; the circle through A, B and C misses D", "The circle through $A$, $B$ and $C$ has $P$ inside, so its second point on line $CD$ is on the other side of $P$.", Z, key="AB", key2="PD", circ=[(o_, dist(o_, Z["A"]), "aux")], lens="PA=4; PB=3; PC=2; CD=4", at={"P": -90, "C": 170, "D": 60}))
Z = outside(2.0, 8.0, 3.4)
keep(draw("c-tangent-len", "Points P, A, B on a line and T off it, with the circle through A, B and T", "$PT^2=PA\\cdot PB$, so $PT$ is tangent to the circle through $A$, $B$ and $T$.", Z, key="PT", key2="PB", circ=[(O, 3.4, "aux")], lens="PA+=2; AB=6; PT=4", at={"P": 180}))
Z = {"A": (0.0, 0.0), "C": (9.0, 0.0), "D": (4.0, 0.0), "B": mul(deg(58), 6)}; o_ = circum(Z["B"], Z["C"], Z["D"]); assert near(dot(sub(Z["A"], Z["B"]), sub(o_, Z["B"])), 0) and near(angle_at(Z["B"], Z["A"], Z["D"]), angle_at(Z["C"], Z["A"], Z["B"]))
keep(draw("pp-tangent-test", "Triangle ABC with D on AC, and the circle through B, C and D, tangent to AB at B", "$AB$ is tangent at $B$ to the circle through $B$, $C$ and $D$.", Z, given="ACB BD", key="AB", circ=[(o_, dist(o_, Z["B"]), "aux")], ang2="B:AD C:AB", lens="AB=6; AD!=4; DC+=5", at={"D": -90}))
Z = tri(5.2, 6, 4); o_ = circum(Z["A"], Z["B"], Z["C"]); t_ = perp(sub(Z["A"], o_)); Z["P"] = meet(Z["A"], add(Z["A"], t_), Z["B"], Z["C"]); assert near(dist(Z["P"], Z["B"]) / dist(Z["P"], Z["C"]), 4 / 9)
keep(draw("pp-ratio", "Triangle ABC in its circumcircle, with the tangent at A meeting line BC at P", "Triangles $PAB$ and $PCA$ are similar.", Z, given="PC AC", key="PA", key2="AB", circ=[(o_, dist(o_, Z["A"]), "given")], ang="A:PB C:PA", lens="AB+=4; AC=6", at={"P": 200, "B": -110}))
Z = {"O": O, **cyc("AB", (-140, -40))}; Z["T"] = add(Z["A"], mul(deg(-50), 1.0)); Z["S"] = sub(Z["A"], mul(deg(-50), .5)); assert near(angle_at(Z["A"], Z["T"], Z["B"]), 50)
keep(draw("r-tc", "A chord AB with a minor arc of 100 degrees and the tangent at A", "The arc inside the angle between tangent and chord is the minor arc.", Z, given="AB", key="ST", aux="AOB", circ=[("O", 1, "given")], ang="A:TB", ang2="O:AB=100°", hide="ST", at={"O": 90, "A": 200}))
def two(a, b, c, d, r):                                              # secants PAB and PCD of the circle (O, r)
    assert near(a * b, c * d); P = (-math.sqrt(a * b + r * r), 0.0); mx = math.degrees(math.asin(r / dist(P, O))) - 1e-6
    Z = {"P": P, **dict(zip("AB", chord(P, bisect(lambda t: dist(P, chord(P, t, r)[0]) - a, .01, mx), r))), **dict(zip("CD", chord(P, -bisect(lambda t: dist(P, chord(P, t, r)[0]) - c, .01, mx), r)))}
    assert near(dist(P, Z["B"]), b) and near(dist(P, Z["D"]), d); return Z
Z = two(3.0, 8.0, 4.0, 6.0, 2.9)
keep(draw("r-converse", "Lines AB and CD meeting at P outside both segments, with the circle through A, B, C and D", "The two products from $P$ are equal, so the four points are on one circle.", Z, key="PB", key2="PD", circ=[(O, 2.9, "aux")], lens="PA=3; AB=5; PC=4; CD+=2", at={"P": 180}))
Z = outside(4.0, 9.0, 3.0)
keep(draw("r-tangent-num", "Points P, A, B on a line and a tangent PT to the circle through A, B and T", "$PT$ is tangent to the circle through $A$, $B$ and $T$.", Z, key="PT", key2="PB", circ=[(O, 3.0, "aux")], lens="PA+=4; AB!=5; PT=x", at={"P": 180}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_04.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
