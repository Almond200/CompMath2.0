#!/usr/bin/env python3
"""Figures for the solutions of the Geometry I Review, from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_review.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("back")
s2, s3, s5, s6 = (math.sqrt(k) for k in (2, 3, 5, 6)); O = (0., 0.)
KX, KY = .42, .3
def P3(p): return (p[0] + KX * p[1], p[2] + KY * p[1])
def d3(a, b): return math.dist(a, b)

def draw(name, title, cap, P, given="", key="", key2="", aux="", circles=(), arcs=(), right="", ticks=(), lengths=(), angles=(), width=300, at=None, plain="", shade="", extra=(), center=None, tight=False):
    """Chains of point names ("A B C A; D E"); the points named in `plain` get no mark."""
    ext = list(P.values()) + list(extra)
    for o, r, _ in circles: ext += [add(o, (r, r)), sub(o, (r, r))]
    xs, ys = zip(*ext); w = max(max(xs) - min(xs), max(ys) - min(ys)) * (.04 if tight else .1)
    f = Fig("review-" + name, title, cap, (min(xs) - w, max(xs) + w, min(ys) - w, max(ys) + w), width=width)
    for ps in filter(None, shade.split(";")): f.poly([P[p] for p in ps.split()], "ff")
    for o, r, role in circles: f.circle(o, r, role)
    for o, r, a, b, role in arcs: arc(f, o, r, a, b, role)
    for chains, role in ((given, "given"), (aux, "aux"), (key, "key"), (key2, "key2")):
        for ch in filter(None, (c.split() for c in chains.split(";"))):
            for a, b in zip(ch, ch[1:]): f.seg(P[a], P[b], role)
    for a, v, b in (t.split() for t in right.split(";") if t.strip()):
        assert close(ang(P[v], P[a], P[b]), 90, 1e-5), (name, a, v, b); f.right(P[v], P[a], P[b])
    for n, a, b in ticks: f.ticks(P[a], P[b], n)
    for a, b, t, side in lengths: f.length(P[a], P[b], t, side, italic=t.isalpha())
    for a, v, b, t, n in angles: mark(f, P[v], P[a], P[b], t, n)
    c = center or (sum(p[0] for p in P.values()) / len(P), sum(p[1] for p in P.values()) / len(P))
    for k, p in P.items():
        if k not in plain.split(): f.point(p, k, toward=c, at=(at or {}).get(k))
    keep(f)

# 2026 AMC 10A 6: the right triangle on a diameter
Q = (-17., 0.); R_ = (17., 0.); x = (256 - 900) / 68; C = (x, math.sqrt(289 - x * x)); assert close(dist(Q, C), 16) and close(dist(R_, C), 30)
f = Fig("review-circ16", "A circle whose diameter 34 is the hypotenuse of a triangle with legs 16 and 30", "The hypotenuse is a diameter. Regions $A$ and $B$ are the two slices on the legs.", (-20, 20, -20, 20), width=250)
f.poly([Q, C, R_], "ff"); f.circle(O, 17); path(f, [Q, C, R_]); f.seg(Q, R_, "key"); f.right(C, Q, R_)
f.length(Q, R_, "34", -1); f.length(Q, C, "16", -1); f.length(C, R_, "30", -1); f.dot(O)
put(f, (0, -9), "C", italic=True); keep(f)

# 2017 AMC 12B 6
A, X, M = (8., 6.), (8., 0.), (4., 3.); assert close(dist(M, X), 5) and close(dist(M, A), 5)
f = Fig("review-diam", "The circle with diameter from the origin O to A at (8,6), and X on the x-axis below A", "$\\angle OXA$ is a right angle, so $X$ is directly below $A$.", (-2.2, 10.5, -2.8, 8.8), width=270)
f.seg((-1.9, 0), (10.2, 0), "aux"); f.circle(M, 5); f.seg(O, A, "key"); f.seg(A, X); f.seg(O, X); f.right(X, O, A)
f.point(O, "O", at=215); f.point(A, "A", at=45); f.point(X, "X", at=-50); keep(f)

# 1989 AHSME 7
A, B, C = (0., 0.), (0., 0.), (10., 0.); A = inter(B, ray(B, 50), C, ray(C, 150)); H = (A[0], 0.); M = lerp(A, C, .5); assert close(dist(M, H), dist(M, C))
draw("foot", "Triangle ABC with altitude AH, and M the midpoint of AC joined to H", "$M$ is the midpoint of the hypotenuse of triangle $AHC$.", dict(A=A, B=B, C=C, H=H, M=M), given="A B C A; A H", key="M H", right="C H A", ticks=[(1, "A", "M"), (1, "M", "C"), (1, "M", "H")], angles=[("H", "C", "A", "30°", 1)], at=dict(H=-90, M=60), width=330)

# ours: the strip between DE and BC
B, C, A = (0., 0.), (24., 0.), (9., 20.); D, E = lerp(A, B, .75), lerp(A, C, .75); assert close(area([D, B, C, E]), 105) and close(D[1], 5)
draw("strip", "Triangle ABC with DE parallel to BC three quarters of the way down from A", "$DBCE$ is $\\frac7{16}$ of the triangle.", dict(A=A, B=B, C=C, D=D, E=E, h=(9., 0.), g=(9., 5.)), given="B D A E C B", key="D E", aux="g h", right="g h C", lengths=[("B", "C", "24", -1), ("D", "E", "18", 1), ("g", "h", "5", 1)], plain="h g", shade="D B C E", width=300)

# 2026 AMC 10A 9
A, B, C = sss(12., 9., 27 / 4); k = 4 / 3; t = lambda p: (p[0] * k + 14.5, p[1] * k)
f = Fig("review-match", "Two similar triangles, with sides 27/4, 9, 12 and 9, 12, 16", "Sides $9$ and $12$ belong to both triangles, in different places.", (-1, 32, -3, 9), width=430)
polygon(f, [A, B, C]); polygon(f, [t(A), t(B), t(C)], "key"); f.length(B, A, "27/4", 1); f.length(A, C, "9", 1); f.length(B, C, "12", -1); f.length(t(B), t(A), "9", 1); f.length(t(A), t(C), "12", 1); f.length(t(B), t(C), "16", -1); keep(f)

# 2018 HMMT February Geometry 1
G, R, T, W_ = (0., 0.), (5., 0.), (5., 12.), (16.9, 0.); M = lerp(G, T, .5); assert close(dist(W_, T), 16.9)
draw("bisector", "Right triangle GRT with O on line GR where the perpendicular bisector of GT meets it", "$OG=OT$, and triangle $ORT$ is right.", dict(G=G, R=R, T=T, O=W_, M=M), given="G R T G", key="O T; O G", aux="M O", right="O R T; O M T", lengths=[("G", "R", "5", -1), ("R", "T", "12", -1)], ticks=[(1, "G", "M"), (1, "M", "T")], at=dict(R=-90, M=150, T=90), width=350)

# 2011 AMC 10B 18
A, B, C, D = (0., 3.), (6., 3.), (6., 0.), (0., 0.); M = (6 - 3 * s3, 3.); assert close(ang(M, A, D), 75) and close(ang(M, C, D), 75) and close(dist(M, C), 6)
draw("equal", "Rectangle ABCD with M on AB, segments MD and MC and equal angles", "Three equal angles, and $CM=CD$.", dict(A=A, B=B, C=C, D=D, M=M), given="A B C D A", key="M C; C D", key2="M D", angles=[("A", "M", "D", "", 1), ("D", "M", "C", "", 1), ("M", "D", "C", "", 1), ("C", "M", "B", "30°", 2)], lengths=[("D", "C", "6", -1), ("C", "B", "3", -1)], at=dict(M=90), width=370)

# 2017 AMC 10B 15
A, B, C, D = (0., 3.), (0., 0.), (4., 0.), (4., 3.); E = foot(B, A, C); assert close(dist(A, E), 1.8) and close(area([A, D, E]), 54 / 25)
draw("rect", "Rectangle ABCD with diagonal AC, E the foot of the perpendicular from B, and triangle ADE shaded", "Triangles $ADE$ and $ADC$ have the same height from $D$.", dict(A=A, B=B, C=C, D=D, E=E), given="A B C D A; A C; B E", key="A E D A", right="B E C", shade="A E D", lengths=[("A", "B", "3", -1), ("B", "C", "4", -1)], at=dict(E=250), width=300)

# ours: the incircle of a 7-24-25 triangle
C, A, B = (0., 0.), (0., 7.), (24., 0.); I = (3., 3.); T = foot(I, A, B); assert close(dist(I, T), 3) and close(dist(A, T), 4) and close(dist(B, T), 21)
draw("touch", "A right triangle with its incircle; the hypotenuse is cut into 4 and 21, and the pieces at the right angle are r", "Equal tangent lengths: $r+4$, $r+21$ and $4+21$.", dict(C=C, A=A, B=B, I=I, T=T, U=(3., 0.), V=(0., 3.)), given="A B C A", aux="U I V", circles=[(I, 3., "key")], right="A C B", lengths=[("A", "T", "4", 1), ("T", "B", "21", 1), ("C", "U", "r", -1), ("V", "C", "r", -1), ("A", "V", "4", -1), ("U", "B", "21", -1)], plain="A B C T U V I", width=440)

# 2020 AMC 10B 14
A, B = ray(O, 240, 2), ray(O, 300, 2); M, Pp, Q = lerp(A, B, .5), lerp(O, A, .5), lerp(O, B, .5); assert close(dist(M, Pp), 1) and close(dist(M, Q), 1)
f = Fig("review-hexagon", "One of the six triangles of the hexagon, with the semicircle on AB cutting OA and OB at their midpoints P and Q", "In triangle $OAB$ the half disk covers two triangles and a sector.", (-2.2, 2.2, -2.2, .4), width=330)
f.poly([O, Pp] + [ray(M, 120 - k, 1) for k in range(61)] + [Q], "ff"); polygon(f, [O, A, B]); arc(f, M, 1, 0, 180, "key"); f.seg(M, Pp, "aux"); f.seg(M, Q, "aux"); f.length(A, M, "1", -1); f.length(M, B, "1", -1)
f.point(O, "O", at=90); f.point(A, "A", at=200); f.point(B, "B", at=-20); f.point(M, "M", at=-90); f.point(Pp, "P", at=150); f.point(Q, "Q", at=30); keep(f)

# 2009 AMC 10B 24
f = Fig("review-arch", "The arch of nine trapezoids with their legs extended to one point, each apex angle 20 degrees", "The extended legs meet at one point of the ground line, at angles of $20^\\circ$.", (-3.3, 3.3, -.4, 3.3), width=400); a_, b_ = 2.1, 3.0
for k in range(10): f.seg(ray(O, 20 * k, a_), ray(O, 20 * k, b_)); f.seg(O, ray(O, 20 * k, a_), "aux")
for k in range(9): f.seg(ray(O, 20 * k, a_), ray(O, 20 * k + 20, a_), "key"); f.seg(ray(O, 20 * k, b_), ray(O, 20 * k + 20, b_))
assert close(ang(ray(O, 100, a_), O, ray(O, 80, a_)), 80)
mark(f, O, ray(O, 80), ray(O, 100), r=44); f.dot(O); keep(f)

# 2025 AMC 10B 13
C, B, A = (0., 0.), (2., 0.), (0., 2 * s3); H, M = foot(C, A, B), (1., 0.); K, Pt = inter(A, M, H, (0, H[1])), inter(A, M, C, H); assert close(dist(H, Pt) / dist(C, H), 3 / 7) and close(dist(H, K), .75)
draw("altitude", "A 30-60-90 triangle with altitude CH, median AM meeting it at P, and HK parallel to BC with K on AM", "$HK\\parallel CM$ makes triangles $PHK$ and $PCM$ similar.", dict(A=A, B=B, C=C, H=H, M=M, K=K, P=Pt), given="A B C A; A M; C H", key="H K; C M", right="B C A; C H A", at=dict(H=30, M=-90, K=130, P=10, C=215), width=250)

# ours: the centroid and the incenter
A, B, C = (0., s3 * 3), (-3., 0.), (3., 0.); D = (0., 0.); Pc = (0., s3); assert close(dist(Pc, foot(Pc, A, B)), Pc[1])
draw("center", "Triangle ABC with the line from A through P to D on BC", "One line, both a median and an angle bisector.", dict(A=A, B=B, C=C, D=D, P=Pc), given="A B C A", key="A D", ticks=[(1, "B", "D"), (1, "D", "C")], angles=[("B", "A", "D", "", 1), ("D", "A", "C", "", 1)], at=dict(D=-90, P=0), width=240)

# 2014 AMC 10B 15
D, C, B, A = (0., 0.), (2., 0.), (2., 1.), (0., 1.); E, F_ = (1 / s3, 1.), (s3, 1.); assert close(ang(D, A, E), 30) and close(ang(D, F_, C), 30) and close(dist(E, D), dist(E, F_))
draw("trisect", "Rectangle ABCD with E and F on AB and the angle at D cut into three angles of 30 degrees", "Two special right triangles share $AD=1$.", dict(A=A, B=B, C=C, D=D, E=E, F=F_), given="A B C D A", key="D E F D", shade="D E F", lengths=[("D", "A", "1", 1), ("D", "C", "2", -1)], angles=[("A", "D", "E", "", 1), ("E", "D", "F", "", 1), ("F", "D", "C", "", 1)], at=dict(E=90, F=90), width=360)

# ours: the line through E and D
B, C, A = (0., 0.), (6., 0.), (2.5, 5.); E, D = lerp(A, C, .5), lerp(A, B, 2 / 3); X = inter(E, D, B, C); F_ = inter(E, D, B, add(B, sub(A, C))); assert close(X[0], -6) and close(area([X, B, D]) / area([A, B, C]), 1 / 3)
draw("line", "Triangle ABC, line ED meeting CB extended at X, and BF parallel to AC with F on that line", "$BF$ is half of $EC$, so $XB$ is half of $XC$.", dict(A=A, B=B, C=C, D=D, E=E, X=X, F=F_), given="A B C A; X B; X A", key="X E", key2="B F", shade="X B D", at=dict(B=-90, D=-35, F=105, E=40), width=420)

# 2016 HMMT November General 7
D, A, B, C = (0., 0.), (0., 12.), (-5., 0.), (9., 0.); I1, I2 = (-2., 2.), (3., 3.); u = unit(sub(I2, I1)); fl = lambda p: sub(mul(foot(p, I1, I2), 2), p); Pp, Q = fl((-2., 0.)), fl((3., 0.)); E = inter(Pp, Q, D, A); assert close(E[1], 5) and close(dist(Pp, Q), 5)
draw("twocircles", "Triangle ABC with altitude AD, the incircles of triangles ABD and ACD, and their other external tangent PQ meeting AD at E", "Tangent lengths from $E$: $ED-2$ and $ED-3$.", dict(A=A, B=B, C=C, D=D, E=E, P=Pp, Q=Q), given="A B C A; A D", key="P Q", circles=[(I1, 2., "given"), (I2, 3., "given")], right="C D A", at=dict(D=-90, E=20, P=160, Q=80), width=330)

# 2017 AMC 10B 19
A, B, C = (0., 0.), (1., 0.), (.5, s3 / 2); ex = lambda p, q: add(q, mul(sub(q, p), 3)); B1, C1, A1 = ex(A, B), ex(B, C), ex(C, A); assert close(area([A1, B1, C1]) / area([A, B, C]), 37)
f = Fig("review-triple", "Triangle ABC with its sides extended to A', B', C', and the segment B'C", "$[AB'C]=4$ and $[AA'B']=12$.", (-2.1, 4.6, -3.1, 4), width=300)
f.poly([A, B, C], "ff"); polygon(f, [A1, B1, C1]); f.seg(A, B1); f.seg(B, C1); f.seg(C, A1); f.seg(B1, C, "aux")
for p, n, d in ((A, "A", 170), (B, "B", -50), (C, "C", 160), (A1, "A'", 215), (B1, "B'", 0), (C1, "C'", 90)): f.point(p, n, at=d)
keep(f)

# ours: two trapezoids in one circle
f = Fig("review-chords", "Two circles of radius 17: the parallel chords 30 and 16 on the same side of the center, and on opposite sides", "Both positions of the chords, at distances $8$ and $15$ from the center.", (-19, 61, -19, 19), width=440)
for cx, y in ((0., 15.), (42., -15.)):
    c = (cx, 0.); a, b, p, q = (cx - 15, 8.), (cx + 15, 8.), (cx + 8, y), (cx - 8, y); assert all(close(dist(c, w), 17) for w in (a, b, p, q))
    f.poly([a, b, p, q], "ff"); f.circle(c, 17); f.seg(a, b, "key"); f.seg(p, q, "key"); f.seg(b, p); f.seg(q, a); f.seg(c, (cx, 8.), "aux"); f.dot(c)
    if y < 0: f.seg(c, (cx, y), "aux"); f.length(c, (cx, y), "15", 1)
    f.length(c, (cx, 8.), "8", -1)
keep(f)

# 2008 AMC 10A 21
W = dict(A=(0, 0, 0), B=(0, 1, .5), C=(1, 1, 1), D=(1, 0, .5)); assert close(d3(W["A"], W["C"]), s3) and close(d3(W["B"], W["D"]), s2) and all(close(d3(W[a], W[b]), s5 / 2) for a, b in ("AB", "BC", "CD", "DA"))
def cube(f, s=1):
    V = [(i * s, j * s, k * s) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
    for i, u in enumerate(V):
        for v in V[i + 1:]:
            if sum(p != q for p, q in zip(u, v)) == 1: f.seg(P3(u), P3(v), "aux" if (0, s, 0) in (u, v) else "given")
f = Fig("review-slice", "A cube with the rhombus ABCD and its diagonals", "The section is a rhombus with diagonals $\\sqrt3$ and $\\sqrt2$.", (-.2, 1.65, -.2, 1.5), width=280)
f.poly([P3(W[k]) for k in "ABCD"], "ff"); cube(f)
for a, b in ("AB", "BC", "CD", "DA"): f.seg(P3(W[a]), P3(W[b]), "key")
f.seg(P3(W["A"]), P3(W["C"]), "key2"); f.seg(P3(W["B"]), P3(W["D"]), "key2")
for k, d in dict(A=215, B=135, C=45, D=-20).items(): f.point(P3(W[k]), k, at=d)
keep(f)

# 2014 AMC 10A 19: the plane through the edge line of X and Y
f = Fig("review-stack", "The section of the stack by the vertical plane through X and Y: four rectangles, and the segment XY through them", "The stack cut along its diagonal. Each rectangle is as wide as the diagonal of a square face.", (-.8, 6.6, -.7, 10.8), width=250); y = 10
for e in (1, 2, 3, 4): polygon(f, [(0, y - e), (e * s2, y - e), (e * s2, y), (0, y)]); put(f, (e * s2 + .5, y - e / 2), str(e)); y -= e
X, Y = (0., 10.), (4 * s2, 0.); u, v = lerp(X, Y, .3), lerp(X, Y, .6); assert close(dist(X, Y), 2 * math.sqrt(33)) and v[0] < 3 * s2 and u[1] == 7
f.seg(X, u); f.seg(v, Y); f.seg(u, v, "key"); f.point(X, "X", at=160); f.point(Y, "Y", at=-30); keep(f)

# ours: BE and CD
b, d = 5., 3.; A, C, E = (0., 0.), (b, 0.), (-d, 0.); B, D = ray(A, 65, b), ray(A, 65, d); assert dist(B, E) > dist(C, D)
draw("swap", "Triangle ABC with an acute angle at A, D on AB, E on the extension of CA, and segments BE and CD", "The angles $BAE$ and $CAD$ add to $180^\\circ$. Here $BE$ is longer.", dict(A=A, B=B, C=C, D=D, E=E), given="A B C E", key="B E", key2="C D", ticks=[(1, "A", "D"), (1, "A", "E")], angles=[("B", "A", "E", "", 1), ("C", "A", "D", "", 2)], at=dict(A=-90, D=150), width=340)

# 2014 AMC 10B 21
h = math.sqrt(96); A, B, D, C = (0., 0.), (33., 0.), (2., h), (23., h); assert close(dist(A, D), 10) and close(dist(B, C), 14) and close(dist(A, C), 25)
draw("trapezoid", "Trapezoid ABCD with heights from D and C, feet 2 and 23 from A, and diagonal AC", "The feet are $2$ and $23$ from $A$.", dict(A=A, B=B, C=C, D=D, U=(2., 0.), V=(23., 0.)), given="A B C D A", key="A C", aux="D U; C V", right="B V C", lengths=[("D", "C", "21", 1), ("D", "A", "10", -1), ("C", "B", "14", 1), ("U", "V", "21", -1), ("V", "B", "10", -1)], plain="U V", width=420)

# ours: the corner of a cube
f = Fig("review-corner", "A cube with vertex V and the triangle through the midpoints of the three edges at V", "The plane cuts off a pyramid with three right angles at $V$.", (-.8, 18, -.8, 16.4), width=260); f.poly([P3(p) for p in ((6, 0, 12), (12, 6, 12), (12, 0, 6))], "ff"); cube(f, 12)
q = [(6, 0, 12), (12, 6, 12), (12, 0, 6)]; assert all(close(d3(q[i], q[i - 1]), 6 * s2) and close(d3(q[i], (12, 0, 12)), 6) for i in range(3))
for i in range(3): f.seg(P3(q[i]), P3(q[i - 1]), "key")
f.point(P3((12, 0, 12)), "V", at=20); f.length(P3(q[0]), P3((12, 0, 12)), "6", 1); keep(f)

# 2026 AMC 12B 10
A, B, D, C, H = (-19., 0.), (19., 0.), (-5., 0.), (-13., 8 * s3), (-13., 0.); assert close(norm(C), 19) and close(dist(C, D), 16)
draw("diameter", "A circle with diameter AB, C on it, D on AB and the foot H of the height from C", "$C$ is $19$ from the center and $16$ from $D$.", dict(A=A, B=B, C=C, D=D, H=H, O=O), given="A C B A", key="C D", key2="C O", aux="C H", circles=[(O, 19., "given")], right="D H C", lengths=[("C", "D", "16", 1), ("C", "O", "19", 1)], at=dict(H=-90, D=-90, O=-90, A=180, B=0), width=300)

# 2021 Fall AMC 10A 15
A, Oc = (0., 0.), (math.sqrt(104), 0.); t = math.degrees(math.atan2(math.sqrt(50), math.sqrt(54))); B, C = ray(A, t, math.sqrt(54)), ray(A, -t, math.sqrt(54)); assert close(dist(B, Oc), 5 * s2) and close(dist(B, lerp(A, Oc, .5)), math.sqrt(26))
draw("tangent", "A circle with center O, tangents from A touching at B and C, and the circle with diameter AO through B and C", "The right angles at $B$ and $C$ put both points on the circle with diameter $AO$.", dict(A=A, B=B, C=C, O=Oc), given="B A C B", aux="A O; B O; C O", circles=[(Oc, 5 * s2, "given"), (lerp(A, Oc, .5), math.sqrt(26), "key")], right="A B O; A C O", at=dict(A=180, B=95, C=-95, O=0), width=360)

# 2010 AMC 10B 19
A = (0., 0.); B, C, M, Oc = (-3., -3 * s3), (3., -3 * s3), (0., -3 * s3), (0., 4 * s3); assert close(dist(Oc, B) ** 2, 156) and close(dist(B, C), 6)
draw("equilateral", "A circle with center O, chord BC, and equilateral triangle ABC with O beyond A on the line through A and the midpoint M", "$A$, $O$ and $M$ are on the perpendicular bisector of $BC$.", dict(O=Oc, A=A, B=B, C=C, M=M), given="A B C A", aux="O M; O B", circles=[(Oc, math.sqrt(156), "given")], right="C M A", lengths=[("O", "A", "4√3", 1)], at=dict(M=-90, A=20, O=60, B=210, C=-30), width=270)

# 2012 AMC 10B 17
f = Fig("review-cones", "The disk cut into sectors of 120 and 240 degrees, and the two cones with slant height 12 and radii 4 and 8", "Slant height $12$ in both cones, radii $4$ and $8$.", (-13, 50, -13, 13), width=460); f.circle(O, 12)
for a in (30, 150): f.seg(O, ray(O, a, 12), "key")
mark(f, O, ray(O, 30), ray(O, 150), "120°")
for cx, r in ((21., 4.), (38., 8.)):
    h = math.sqrt(144 - r * r); y = -h / 2; c = (cx, y); oval = lambda s, e: [(cx + r * math.cos(math.radians(a)), y + .28 * r * math.sin(math.radians(a))) for a in range(s, e + 1, 3)]
    f.curve(oval(180, 360)); f.curve(oval(0, 180), "aux"); f.seg((cx - r, y), (cx, y + h)); f.seg((cx + r, y), (cx, y + h)); f.seg(c, (cx + r, y), "aux"); f.seg(c, (cx, y + h), "aux"); f.length((cx + r, y), (cx, y + h), "12", -1); f.length(c, (cx + r, y), str(int(r)), 1)
keep(f)

# 2016 AMC 10A 21
x1, x2 = 2 * s2, 2 * s2 + 2 * s6; P_, Q, R_ = (0., 1.), (x1, 2.), (x2, 3.); assert close(dist(P_, Q), 3) and close(dist(Q, R_), 5) and close(area([P_, Q, R_]), s6 - s2)
draw("three", "Three circles on a line with radii 1, 2 and 3, the middle one touching the others, their centers P, Q, R and the points below them on the line", "Heights $1$, $2$, $3$, and tangent circles give the widths.", {"P": P_, "Q": Q, "R": R_, "P'": (0., 0.), "Q'": (x1, 0.), "R'": (x2, 0.), "l": (-1.1, 0.), "m": (x2 + 3.05, 0.)}, given="l m", key="P Q R P", aux="P P'; Q Q'; R R'", circles=[(P_, 1., "given"), (Q, 2., "given"), (R_, 3., "given")], plain="l m", shade="P Q R", at={"P": 90, "Q": 100, "R": 40, "P'": -90, "Q'": -90, "R'": -90}, width=460, tight=True)

# 2009 AIME II 3
d = s2; A, B, C, D, E = (0., 0.), (1., 0.), (1., d), (0., d), (0., d / 2); Z = inter(A, C, B, E); assert close(ang(Z, A, B), 90)
draw("perp", "Rectangle ABCD with diagonal AC and segment BE to the midpoint E of AD, meeting at a right angle", "The marked angles are equal, so triangles $EAB$ and $ABC$ are similar.", dict(A=A, B=B, C=C, D=D, E=E, Z=Z), given="A B C D A", key="A C", key2="B E", right="A Z B", ticks=[(1, "A", "E"), (1, "E", "D")], angles=[("E", "B", "A", "", 1), ("A", "C", "B", "", 1)], lengths=[("A", "B", "100", -1)], plain="Z", width=250)
done()
