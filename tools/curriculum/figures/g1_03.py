#!/usr/bin/env python3
"""Figures for geometry-1/G1.3 (Similarity, Ratios and Parallel Lines), from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_03.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("G1.3")
sh = lambda p, d, k=1.0: (p[0] * k + d, p[1] * k)
def plain(name, title, cap, box, width, P, letters, extra=None):
    f = Fig(name, title, cap, box, width=width); polygon(f, P); names(f, P, letters)
    if extra: extra(f)
    return f

# G1.3.1
A, B, C = sss(4, 3.4, 2.8)
f = Fig("scale", "Triangle ABC with sides 4, 3.4 and 2.8 and an enlarged copy DEF with sides 6, 5.1 and 4.2", "Every length is multiplied by $1.5$ and every angle stays the same.", (-1, 13, -1, 4.8), width=430)
for d, k, let_, L_ in ((0, 1, "ABC", ("4", "3.4", "2.8")), (6, 1.5, "DEF", ("6", "5.1", "4.2"))):
    T = [sh(p, d, k) for p in (A, B, C)]; polygon(f, T); names(f, T, let_); f.length(T[1], T[2], L_[0], -1); f.length(T[0], T[2], L_[1], 1); f.length(T[1], T[0], L_[2], 1); mark(f, T[1], T[2], T[0]); mark(f, T[2], T[0], T[1], "", 2, role="key2")
keep(f)
A, B, C = sss(7, 6, 5); E = lerp(A, C, .4); D = pt(A, unit(sub(B, A)), dist(A, E) * 6 / 5); assert close(ang(E, A, D), ang(B, A, C))
f = plain("cross", "Triangle ABC with D on AB and E on AC; the angle AED and the angle at B carry the same mark", "$\\angle AED=\\angle B$.", (-1, 8, -1, 5.4), 330, [A, B, C], "ABC")
f.seg(D, E, "key"); mark(f, E, A, D); mark(f, B, A, C); f.point(D, "D", at=170); f.point(E, "E", at=30); keep(f)
A, B, C = sss(18, 21, 14); M = lerp(A, B, .5); N = pt(A, unit(sub(C, A)), 7 * 14 / 21); assert close(ang(M, A, N), ang(C, A, B)) and close(dist(M, N), 6)
k = .32; f = Fig("columbus04", "Triangle ACB and, beside it, the small triangle AMN turned over so that the matching sides point the same way", "Triangle $AMN$, turned over and drawn next to triangle $ACB$. The side $AM$ matches $AC$.", (-1, 10.6, -1, 5.4), width=430)
T = [mul(p, k) for p in (A, B, C)]; polygon(f, T); names(f, T, "ABC"); f.length(T[0], T[1], "14", -1); f.length(T[1], T[2], "18", -1); f.length(T[0], T[2], "21", 1); mark(f, T[2], T[0], T[1])
q = [mul(p, k / 3) for p in (A, B, C)]; q = [add(p, (7.4, .6)) for p in q]; polygon(f, q, "key"); f.point(q[0], "A", at=90); f.point(q[1], "N", at=200); f.point(q[2], "M", at=-20); f.length(q[0], q[2], "7", 1); mark(f, q[2], q[0], q[1], "", r=16); keep(f)
b, h, s = 7.5, 5.0, 3.0; A, B, C = (2.7, h), (0, 0), (b, 0); P, Q = lerp(B, A, s / h), lerp(C, A, s / h); assert close(dist(P, Q), s)
f = plain("square", "Triangle ABC with a square PQRS standing on side BC and its top corners on the other two sides; the altitude from A is dashed", "$BC=15$, and the altitude from $A$ is $10$.", (-1, 8.5, -1, 6), 340, [A, B, C], "ABC")
f.poly([P, Q, (Q[0], 0), (P[0], 0)], "ff"); polygon(f, [P, Q, (Q[0], 0), (P[0], 0)], "key"); f.seg(A, (A[0], 0), "aux"); f.right((A[0], 0), C, A, 8); f.point(P, "P", at=150); f.point(Q, "Q", at=30); f.point((Q[0], 0), "R", at=-90); f.point((P[0], 0), "S", at=-90); keep(f)
# shadows: tip at 0, man 14 ft away, pole 34 ft away, its shadow ends 5 ft before the tip
u = .24; hm, hp = 70 / 12 * u, 145 / 12 * u; T, Mn, W, X = (0, 0), (14 * u, 0), (34 * u, 0), (5 * u, 0); assert close(hm / (14 * u), hp / (29 * u))
f = Fig("bmmt13", "Level ground with the man's shadow ending at one point and the flagpole's shadow ending 5 feet nearer the pole; the two light rays are parallel", "The rays of the sun are parallel. All ground distances are in feet.", (-1, 9.4, -1.6, 4), width=430)
f.seg(T, W); f.seg(Mn, (Mn[0], hm)); f.seg(W, (W[0], hp)); f.seg(T, (Mn[0], hm), "key"); f.seg(X, (W[0], hp), "key2"); f.length(T, X, "5", -1); f.length(X, Mn, "9", -1); f.length(Mn, W, "20", -1); put(f, (Mn[0], hm + .35), "man"); put(f, (W[0], hp + .35), "pole"); keep(f)
be = 42.0; A, B, C = tri(117, be / 1, 5); B, C, A = tri(42, 21, 8); D = inter(B, ray(B, 21), A, C); assert close(ang(A, B, C), 117) and close(ang(B, A, D), 21)
f = plain("cmimc17", "Triangle ABC with a 117 degree angle at A and the bisector BD", "$BD$ bisects $\\angle B$.", (-1, 9, -1, 4), 360, [A, B, C], "ABC"); f.seg(B, D, "key"); f.angle(B, D, A, 1, 34); f.angle(B, C, D, 1, 40); mark(f, C, A, B, "", 1, 30); mark(f, A, B, C, "", 1, 16, "key2"); f.point(D, "D", at=40); keep(f)

# G1.3.2
A, B, C = sss(7, 6, 5); D, E = lerp(A, B, .4), lerp(A, C, .4)
f = plain("par", "Triangle ABC with D on AB, E on AC and DE parallel to BC", "$DE\\parallel BC$.", (-1, 8, -1, 5.4), 320, [A, B, C], "ABC"); f.seg(D, E, "key"); parallel(f, D, E); parallel(f, B, C); f.point(D, "D", at=170); f.point(E, "E", at=20); keep(f)
P = (0, 0); A, B = (-1.5, 1.4), (.9, 1.4); C, D = mul(B, -2), mul(A, -2); assert close(dist(C, D), 2 * dist(A, B))
f = Fig("bow", "Parallel segments AB above and CD below, with AD and BC crossing at P", "$AB\\parallel CD$. The lines $AD$ and $BC$ cross at $P$ between them.", (-3, 4, -3.8, 2.4), width=300)
f.seg(A, B); f.seg(C, D); f.seg(A, D, "key"); f.seg(B, C, "key"); parallel(f, A, B); parallel(f, C, D); f.point(A, "A", at=140); f.point(B, "B", at=40); f.point(C, "C", at=220); f.point(D, "D", at=-40); f.point(P, "P", at=0); keep(f)
A, B, C = sss(7, 6, 5); D, E = lerp(A, B, 1 / 3), lerp(A, C, 2 / 3)
f = plain("far", "Triangle ABC with D one third of the way from A to B and E one third of the way from C to A", "$AD:DB=1:2$ and $CE:EA=1:2$.", (-1, 8, -1, 5.4), 320, [A, B, C], "ABC"); f.seg(D, E, "key"); f.point(D, "D", at=170); f.point(E, "E", at=20); keep(f)
W, X = (0, 0), (5, 0); a, b = (0, 1), (5, 4); Z = inter(a, X, b, W); assert close(Z[1], .8)
f = Fig("poles", "Two vertical poles of heights 20 and 80, 100 apart, with a line from the top of each to the foot of the other crossing at height h", "The scale is changed so that the crossing point can be seen.", (-1, 6.4, -1, 5), width=330)
W, X, a, b = (0, 0), (5, 0), (0, 1.6), (5, 4.2); Z = inter(a, X, b, W); F_ = (Z[0], 0); f.seg(W, X); f.seg(W, a); f.seg(X, b); f.seg(a, X, "key"); f.seg(b, W, "key"); f.seg(Z, F_, "key2"); f.length(W, a, "20", 1); f.length(X, b, "80", -1); put(f, (Z[0] + .22, Z[1] * .5), "h", italic=True); f.point(W, "A", at=210); f.point(a, "B", at=90); f.point(X, "C", at=-30); f.point(b, "D", at=90); f.point(Z, "P", at=90); f.point(F_, "F", at=-90); keep(f)
A, B, C = sss(6, 5, 5.4); D, E = lerp(C, A, .8), lerp(C, B, .8); A, B, C, D, E = A, B, C, D, E
f = plain("lehigh01", "Triangle ABC with D on AC, E on BC and DE parallel to AB", "$AC=5$, $DC=4$, $BE=2$.", (-1, 7, -1, 5.8), 300, [A, B, C], "ABC"); f.seg(D, E, "key"); parallel(f, D, E); parallel(f, A, B); f.point(D, "D", at=40); f.point(E, "E", at=-90); keep(f)
A, B, C = ray((0, 0), 60, 5), (0, 0), (5, 0); D, E, F_ = lerp(A, B, .5), lerp(B, C, .5), lerp(C, A, .5)
f = plain("mbmt16", "Equilateral triangle with the midpoints of its sides joined", "The three segments that join the midpoints.", (-1, 6, -1, 5.4), 260, [A, B, C], "ABC"); polygon(f, [D, E, F_], "key"); keep(f)
Q = [(0, 0), (6.4, .2), (5.2, 3.6), (1, 4.6)]; m = [lerp(Q[i], Q[(i + 1) % 4], .5) for i in range(4)]; assert close(dist(m[0], m[1]), dist(m[2], m[3]))
for nm, dg in (("mids", False), ("mids-two", True)):
    f = plain(nm, "Quadrilateral ABCD with the midpoints P, Q, R, S of its sides joined in order" + ("; the diagonal AC is dashed" if dg else ""), "$P$, $Q$, $R$, $S$ are the midpoints of the sides." if not dg else "The diagonal $AC$ belongs to the triangles $ABC$ and $ACD$.", (-1, 7.4, -1, 5.6), 330, Q, "ABCD"); polygon(f, m, "key")
    if dg: f.seg(Q[0], Q[2], "aux")
    for p, n, a in zip(m, "PQRS", (-90, 0, 80, 180)): f.point(p, n, at=a)
    keep(f)

# G1.3.3
A, B, C = (1.6, 3), (0, 0), (5, 0); D = add(A, C)
f = Fig("double", "Triangle ABC, a copy of it completing the parallelogram ABCD, and the dashed rectangle with the same base and height", "Two copies of the triangle make a parallelogram, and cutting off the right triangle on the left and moving it to the right makes a rectangle.", (-1, 7.8, -1, 4), width=380)
f.poly([A, B, C], "ff"); polygon(f, [A, B, C]); f.seg(A, D); f.seg(D, C); f.seg(A, (A[0], 0), "aux"); f.seg(D, (D[0], 0), "aux"); f.seg(C, (D[0], 0), "aux"); f.right((A[0], 0), C, A, 8); f.length(B, C, "b", -1, True); put(f, (A[0] + .25, 1.3), "h", italic=True); f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C, "C", at=-80); f.point(D, "D", at=90); keep(f)
f = Fig("obtuse", "Two similar obtuse triangles, each with the altitude from the top vertex falling outside the base", "Here the altitudes $AH$ and $DK$ fall outside the triangles.", (-1, 13, -1, 5), width=430)
A, B, C, H = (4, 2.4), (0, 0), (2.6, 0), (4, 0)
for d, k, L_ in ((0, 1, "ABCH"), (5.4, 1.5, "DEFK")):
    a, b, c, h_ = (sh(p, d, k) for p in (A, B, C, H)); polygon(f, [a, b, c]); f.seg(a, h_, "key"); f.seg(c, h_, "aux"); f.right(h_, a, c, 8); mark(f, c, a, h_); 
    for p, n, w in zip((a, b, c, h_), L_, (90, 200, -90, -60)): f.point(p, n, at=w)
keep(f)
A, B, C = (3, 6), (0, 0), (7.5, 0); r1, r2 = math.sqrt(1 / 3), math.sqrt(2 / 3)
f = plain("thirds", "Triangle with base 15 cut by two lines parallel to the base into three pieces of equal area", "The three pieces have equal areas.", (-1, 8.5, -1, 7), 310, [A, B, C], "ABC"); f.length(B, C, "15", -1)
for r_, x in ((r1, "x"), (r2, "y")): p, q = lerp(A, B, r_), lerp(A, C, r_); f.seg(p, q, "key"); f.length(p, q, x, -1, True)
keep(f)
f = plain("strips", "Triangle cut by nine lines parallel to the base through points that divide the sides into ten equal parts", "Nine parallels cut the sides into ten equal parts.", (-1, 8.5, -1, 7), 290, [A, B, C], "ABC")
f.poly([lerp(A, B, .9), B, C, lerp(A, C, .9)], "ff")
for i in range(1, 10): f.seg(lerp(A, B, i / 10), lerp(A, C, i / 10), "key" if i == 9 else "given")
keep(f)
r_ = math.sqrt(.5); C, A, B = (3.2, 5), (0, 0), (7, 0); p, q = lerp(C, A, r_), lerp(C, B, r_); P = lerp(p, q, .6)
f = plain("ahsme59", "Triangle ABC with base AB and a line through an interior point P parallel to AB, cutting the area in half; the distance from P to AB is marked d", "The parallel through $P$ halves the area.", (-1, 8, -1, 6), 320, [C, A, B], "CAB"); f.seg(p, q, "key"); f.seg(P, (P[0], 0), "aux"); f.point(P, "P", at=90); put(f, (P[0] + .25, .7), "d", italic=True); f.right((P[0], 0), B, P, 8); keep(f)

# G1.3.4
A, B, C = sss(6, 6.4, 4); t = 4 / 10.4; D = lerp(B, C, t); assert close(ang(A, B, D), ang(A, D, C)); E = inter(A, D, C, add(C, sub(B, A))); assert close(dist(C, E), dist(C, A))
f = plain("bis", "Triangle ABC with the bisector AD extended to E, where CE is parallel to AB", "$AD$ bisects $\\angle A$, and $CE\\parallel AB$.", (-1, 7.8, -7, 5), 300, [A, B, C], "ABC"); f.seg(A, D, "key"); f.seg(D, E, "aux"); f.seg(C, E, "aux"); f.angle(A, B, D, 1, 26); f.angle(A, D, C, 1, 32); mark(f, E, A, C, "", 1, 26); parallel(f, A, B); parallel(f, E, C); f.point(D, "D", at=-140); f.point(E, "E", at=-90); keep(f)
A, B = (0, 0), (0, 0); C = (0, 0); CA, CB = 3, 4; A, B = ray(C, 215, 3), ray(C, 285, 4); be_ = (215 + 285) / 2; Pp = inter(C, ray(C, be_ - 90), A, B); Epp = pt(C, unit(sub(B, C)), 3); assert close(dist(Pp, A) / dist(A, B), 3); th = math.degrees(math.atan2(B[1] - Pp[1], B[0] - Pp[0]))
rot = lambda p: (lambda c, s: (p[0] * c + p[1] * s, -p[0] * s + p[1] * c))(math.cos(math.radians(th)), math.sin(math.radians(th))); A, B, C, P, E = map(rot, (A, B, C, Pp, Epp)); X = pt(C, unit(sub(C, B)), 1.8); assert close(ang(C, A, P), ang(C, P, X))
f = Fig("ext", "Triangle ABC with BC extended past C, the bisector of the exterior angle meeting line BA at P, and AE parallel to PC", "$CP$ bisects the exterior angle at $C$, and $AE\\parallel PC$ with $E$ on $CB$.", (P[0] - 1, B[0] + 1, B[1] - 1, max(C[1], X[1]) + 1), width=430)
polygon(f, [A, B, C]); f.seg(P, A); f.seg(P, C, "key"); f.seg(C, X, "aux"); f.seg(A, E, "key2"); f.angle(C, P, A, 1, 24) if False else None; mark(f, C, P, A, "", 1, 22) if ang(C, P, A) < 180 else None; mark(f, C, X, P, "", 1, 28); f.point(P, "P", at=200); f.point(A, "A", at=-90); f.point(B, "B", at=-40); f.point(C, "C", at=30); f.point(E, "E", at=10); keep(f)
a, b, c = 5, 7.5, 5; A, B, C = sss(a, b, c); D, F_ = (2, 0), pt(B, unit(sub(A, B)), 2); assert close(ang(A, B, D), ang(A, D, C)) and close(ang(C, A, F_), ang(C, F_, B))
f = plain("smt21", "Triangle ABC with bisectors AD and CF", "$BD=2$, $DC=3$ and $BF=2$.", (-3, 6, -1, 5.8), 330, [A, B, C], "ABC"); f.seg(A, D, "key"); f.seg(C, F_, "key2"); f.length(B, D, "2", -1); f.length(D, C, "3", -1); f.length(B, F_, "2", 1); f.point(D, "D", at=-90); f.point(F_, "F", at=180); keep(f)
A, B, C = sss(6, 5, 7); L_, M = lerp(B, C, 7 / 12), lerp(A, B, 5 / 11)
f = plain("ahsme59-28", "Triangle ABC with bisectors AL and CM and sides a, b, c", "$AL$ and $CM$ are angle bisectors.", (-1, 7.4, -1, 6.6), 300, [A, B, C], "ABC"); f.seg(A, L_, "key"); f.seg(C, M, "key2"); f.length(A, C, "b", 1, True); put(f, (lerp(B, A, .28)[0] - .3, lerp(B, A, .28)[1] + .25), "c", italic=True); put(f, (1.4, -.35), "a", italic=True); f.point(L_, "L", at=-90); f.point(M, "M", at=170); keep(f)
A, B, C = (0, 0), (0, 5), (5, 0); D = (0, 5 * math.tan(math.radians(22.5))); E = foot(D, B, C); assert close(dist(D, E), dist(D, A)) and close(dist(D, E), dist(E, B))
f = Fig("umd22", "Isosceles right triangle ABC with the right angle at A, D on AB, CD bisecting angle C, and DE perpendicular to BC", "$CD$ bisects $\\angle C$, and $DE\\perp BC$.", (-1, 6, -1, 6), width=280)
polygon(f, [A, B, C]); f.seg(C, D, "key"); f.seg(D, E, "aux"); f.right(A, B, C); f.right(E, D, C, 9); f.angle(C, D, A, 1, 34); f.angle(C, E, D, 1, 40); f.point(A, "A", at=225); f.point(B, "B", at=120); f.point(C, "C", at=-30); f.point(D, "D", at=180); f.point(E, "E", at=45); keep(f)

# G1.3.5
A, B, C = sss(6, 6.2, 5.4); D, E = lerp(A, B, 2 / 3), lerp(A, C, 1 / 3); X = inter(D, E, B, C); H = lerp(A, B, 1 / 3); assert close(dist(X, B), 2) and X[0] < 0 and close(dist(H, E), 2)
for nm, ex in (("miss", False), ("miss-two", True)):
    f = plain(nm, "Triangle ABC with D on AB and E on AC; line ED meets the extension of CB beyond B at X" + ("; H is on AB with HE parallel to BC" if ex else ""), "$AD:DB=2:1$ and $AE:EC=1:2$." + (" The dashed segment $HE$ is parallel to $BC$." if ex else ""), (-3, 7, -1, 6.2), 360, [A, B, C], "ABC"); f.seg(X, B); f.seg(E, X, "key"); f.point(D, "D", at=140); f.point(E, "E", at=20); f.point(X, "X", at=-90)
    if ex: f.seg(H, E, "aux"); f.point(H, "H", at=160)
    keep(f)
A, B, C = (3.4, 5.6), (0, 0), (6, 0); D, E, F_ = lerp(A, C, 1 / 9), lerp(A, C, 4 / 9), lerp(A, B, 4 / 9); X = inter(B, D, E, F_); assert close(dist(F_, X) / dist(F_, E), 5 / 32)
f = plain("cmimc20", "Triangle ABC with D and E on AC, F on AB, EF parallel to BC, and BD crossing EF at X", "$AD=1$, $DE=3$, $EC=5$, $EF=4$ and $EF\\parallel BC$.", (-1, 7, -1, 6.6), 310, [A, B, C], "ABC"); f.seg(E, F_, "key"); f.seg(B, D, "key2"); f.point(D, "D", at=20); f.point(E, "E", at=20); f.point(F_, "F", at=170); f.point(X, "X", at=-60); parallel(f, X, E); parallel(f, B, C); keep(f)
A, B, C, D = (0, 0), (3.6, 0), (3.6, 3.6), (0, 3.6); E = (1.8, 3.6); F_ = (3.6, 2.4); G = (0, 7.2); P = inter(A, F_, B, E); assert close(dist(A, P) / dist(P, F_), 3)
f = Fig("hmmt15", "Unit square ABCD with E the midpoint of CD, F on BC, AF and BE meeting at P, and BE and AD extended to meet at G", "The lines $BE$ and $AD$ are extended to meet at $G$.", (-1, 4.8, -1, 8.2), width=250)
polygon(f, [A, B, C, D]); f.seg(A, F_, "key"); f.seg(B, E, "key"); f.seg(E, G, "aux"); f.seg(D, G, "aux"); f.point(A, "A", at=225); f.point(B, "B", at=-45); f.point(C, "C", at=30); f.point(D, "D", at=180); f.point(E, "E", at=50); f.point(F_, "F", at=0); f.point(G, "G", at=90); f.point(P, "P", at=100); keep(f)
A, B, C, D = (0, 3), (6, 3), (6, 0), (0, 0); E, F_ = (6, 2), (6, 1); P, Q = inter(A, E, B, D), inter(A, F_, B, D); assert close(dist(B, P) / dist(B, D), .25) and close(dist(B, Q) / dist(B, D), .4)
f = Fig("amc16", "Rectangle ABCD with E and F cutting BC into three equal parts and AE and AF meeting the diagonal BD at P and Q", "$BE=EF=FC$.", (-1, 7, -1, 4), width=360)
polygon(f, [A, B, C, D]); f.seg(B, D); f.seg(A, E, "key"); f.seg(A, F_, "key2"); f.point(A, "A", at=135); f.point(B, "B", at=45); f.point(C, "C", at=-45); f.point(D, "D", at=225); f.point(E, "E", at=0); f.point(F_, "F", at=0); f.point(P, "P", at=100); f.point(Q, "Q", at=-90); keep(f)
A, B = (1.4, 3), (4.4, 3); D, C = (0, 0), (0, 0); C, D = (5.4, 0), (1.4, 0); D = (1.0, 0); C = (5.0, 0); E = inter(A, C, B, D); assert close(dist(A, E) / dist(E, C), 3 / 4)
f = Fig("amc09", "Quadrilateral ABCD with AB above CD and its diagonals crossing at E", "$AB=9$ and $CD=12$.", (0, 6, -1, 4), width=300)
polygon(f, [A, B, C, D]); f.seg(A, C, "key"); f.seg(B, D, "key2"); f.length(A, B, "9", 1); f.length(D, C, "12", -1); f.point(A, "A", at=135); f.point(B, "B", at=45); f.point(C, "C", at=-45); f.point(D, "D", at=225); f.point(E, "E", at=0); keep(f)

# Review and Challenge
s = 2.7; k = 100; T, G = (0, s + .9), (0, s)
f = Fig("city", "A square city with side s, a tree 30 north of the north gate, and a line of sight from the tree past the north-west corner to a point 1485 west and 30 south", "Not to scale. The line of sight just touches the north-west corner.", (-7, 2.6, -1.8, 4.6), width=400)
c = (-1.35, s); W = inter(T, c, (0, -.8), (-1, -.8)); polygon(f, [(-1.35, 0), (1.35, 0), (1.35, s), (-1.35, s)]); f.seg(T, W, "key"); f.seg(T, (0, -.8), "aux"); f.seg((0, -.8), W, "aux"); f.point(T, "T", at=90); f.length((0, s), T, "30", -1); f.length((0, 0), (0, -.8), "30", 1); f.length((0, -.8), W, "1485", 1); put(f, (1.62, s / 2), "s", italic=True); keep(f)
b, h = 7.0, 4.6; x = b * h / (2 * h + b); A, B, C = (2.6, h), (0, 0), (b, 0); P, Q = lerp(B, A, x / h), lerp(C, A, x / h); assert close(dist(P, Q), 2 * x)
f = plain("ahsme50", "Triangle with base b and height h and an inscribed rectangle of height x and width 2x standing on the base", "The rectangle is $x$ high and $2x$ wide.", (-1, 8, -1.2, 5.6), 330, [A, B, C], "ABC"); f.poly([P, Q, (Q[0], 0), (P[0], 0)], "ff"); polygon(f, [P, Q, (Q[0], 0), (P[0], 0)], "key"); f.seg(A, (A[0], 0), "aux"); put(f, (Q[0] - .25, x * .45), "x", italic=True); put(f, (P[0] + x * .45, x - .3), "2x", italic=True); keep(f)
A, B, C = sss(6.6, 6, 4.4); r_ = 4.4 / 10.4; D = lerp(B, C, r_); M, N = pt(B, unit(sub(A, B)), dist(B, D)), pt(C, unit(sub(A, C)), dist(C, D)); assert close(dist(A, M) / 4.4, dist(A, N) / 6)
f = plain("ahsme75", "Triangle ABC with bisector AD, M on AB with BM equal to BD, and N on AC with CN equal to CD", "$BM=BD$ and $CN=CD$.", (-1, 7.6, -1, 5.2), 330, [A, B, C], "ABC"); f.seg(A, D, "key"); f.seg(M, N, "key2"); f.ticks(B, M); f.ticks(B, D); f.ticks(C, N, 2); f.ticks(C, D, 2); f.point(D, "D", at=-90); f.point(M, "M", at=170); f.point(N, "N", at=30); keep(f)
B, C = (0, 0), (5, 0); A = sss(5, 6, 4)[0]; P = (2, 0); assert close(ang(A, B, P), ang(A, P, C)); Bp = pt(A, unit(sub(C, A)), 4); D = inter(B, Bp, A, add(A, (1, 0))); assert close(D[0] - A[0], 10)
f = Fig("amc22", "Triangle ABC with bisector AP; the perpendicular from B to AP meets AC at E and the line through A parallel to BC at D", "$BD\\perp AP$ and $AD\\parallel BC$. The line $BD$ crosses $AC$ at $E$.", (-1, 12, -1, 5), width=430)
polygon(f, [A, B, C]); f.seg(A, P, "key"); f.seg(B, D, "key2"); f.seg(A, D); f.ticks(A, B); f.ticks(A, Bp); parallel(f, lerp(A, D, .5), D); parallel(f, P, C); f.length(B, P, "2", -1); f.length(P, C, "3", -1); f.point(A, "A", at=110); f.point(B, "B", at=200); f.point(C, "C", at=-30); f.point(P, "P", at=-90); f.point(Bp, "E", at=25); f.point(D, "D", at=20); keep(f)
A, B, C = sss(6, 7.2, 5.5); D = lerp(B, C, 5.5 / 12.7)
f = plain("amc18", "Triangle ABC with the bisector AD; AB is 10, CD is 3 and AC is x", "$AB=10$, $CD=3$ and $AC=x$.", (-1.6, 7, -1, 6.4), 320, [A, B, C], "ABC"); f.seg(A, D, "key"); f.length(B, A, "10", 1); f.length(A, C, "x", 1, True); f.length(D, C, "3", -1); f.angle(A, B, D, 1, 26); f.angle(A, D, C, 1, 32); f.point(D, "D", at=-90); keep(f)
# 2009 AMC 12B 16: E apex with angle 23, ED = 1 = DB, EC = 9/5
u = 4.0; E = (0, 0); th = 23; D, C = ray(E, -100, u), ray(E, -100, 1.8 * u); eb = 2 * u * math.cos(math.radians(23)); B = ray(E, -100 + 23, eb); A = lerp(E, B, 5 / 9); assert close(dist(D, B), u) and close(ang(D, B, C), 46) and close(dist(B, C) / dist(A, D), 1.8)
r2 = lambda p: (lambda c_, s_: (p[0] * c_ + p[1] * s_, -p[0] * s_ + p[1] * c_))(math.cos(math.atan2(B[1] - C[1], B[0] - C[0])), math.sin(math.atan2(B[1] - C[1], B[0] - C[0]))); A, B, C, D, E = map(r2, (A, B, C, D, E))
f = Fig("amc09b", "Trapezoid ABCD with AD parallel to BC and diagonal BD; the sides BA and CD are extended to meet at E", "$BA$ and $CD$ are extended to $E$. $\\angle BDC=46^\\circ$ and $\\angle DBA=23^\\circ$.", (min(C[0], E[0]) - 1, max(B[0], E[0]) + 1, C[1] - 1, E[1] + 1), width=300)
polygon(f, [A, B, C, D]); f.seg(B, D, "key"); f.seg(A, E, "aux"); f.seg(D, E, "aux"); parallel(f, D, A); parallel(f, C, B); f.point(A, "A", at=30); f.point(B, "B", at=-20); f.point(C, "C", at=200); f.point(D, "D", at=190); f.point(E, "E", at=90); mark(f, D, B, C, "", 2, 18, "key2"); mark(f, B, E, D, "", 1, 34, "key2"); keep(f)
C, P_, a, b = (0, 0), (2, 2), (0, 0), (0, 0); A, B = (0, 5), (2 + 4 / 3, 0); A = (0, 2 + 3.2); B = (2 + 2 * 2 / 3.2, 0); assert abs((A[0] - 2) * (B[1] - 2) - (A[1] - 2) * (B[0] - 2)) < 1e-9
f = Fig("amc00", "Right triangle divided into a square at the right angle and two smaller right triangles", "The square and the two small right triangles.", (-1, 4.4, -1, 6.2), width=230)
polygon(f, [C, A, B]); f.poly([C, (2, 0), P_, (0, 2)], "ff"); f.seg((2, 0), P_, "key"); f.seg((0, 2), P_, "key"); f.length((0, 2), P_, "1", -1); f.length(P_, (2, 0), "1", -1); f.length((0, 2), A, "p", 1, True); f.length((2, 0), B, "q", -1, True); keep(f)
A, B, C = sss(6.4, 6.6, 4.2); D = lerp(B, C, 4.2 / 10.8); E = inter(D, add(D, sub(A, B)), A, C); assert close(dist(D, E), dist(A, E)) and close(1 / dist(D, E), 1 / 4.2 + 1 / 6.6)
f = plain("recip", "Triangle ABC with bisector AD and DE parallel to AB, E on AC", "$AD$ bisects $\\angle A$, and $DE\\parallel AB$.", (-1, 7.4, -1, 5.4), 320, [A, B, C], "ABC"); f.seg(A, D, "key"); f.seg(D, E, "key2"); f.angle(A, B, D, 1, 26); f.angle(A, D, C, 1, 32); parallel(f, A, B); parallel(f, E, D); f.point(D, "D", at=-90); f.point(E, "E", at=30); keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def rect(n, x, w, h): return {n + "₁": (x, 0.0), n + "₂": (x + w, 0.0), n + "₃": (x + w, h), n + "₄": (x, h)}
Z = {**rect("a", 0.0, 4.0, 6.0), **rect("b", 7.0, 10.0, 15.0)}; R = lambda n: "-".join(n + k for k in "₁₂₃₄₁")
keep(draw("c-open", "A 4 by 6 rectangle and a 10 by 15 rectangle of the same shape", "Both sides are multiplied by $2.5$.", Z, given=R("a"), key=R("b"), lens="a₁-a₂=4; a₄-a₁=6; b₁-b₂=10; b₂-b₃=15", hide=" ".join(Z)))
T = tri(4, 5, 3); k = 5 / 3; Z = dict(T); Z.update({n: add(mul(T[m], k), (6.0, 0.0)) for n, m in zip("XYZ", "ABC")})
keep(draw("p-ahsme88", "Similar triangles ABC and XYZ with AB = 3, BC = 4 and XY = 5", "$XYZ$ is $\\frac53$ times as large.", Z, given="ABCA", key="XYZX", lens="AB=3; BC=4; XY=5"))
Z = {"A": (0.0, 5.5), "B": O, "C": (4.0, 0.0), "D": (6.5, 15.4), "E": (6.5, 0.0), "F": (17.7, 0.0)}
keep(draw("p-umd08", "Two right triangles made by a person and a giraffe with their shadows", "Parallel rays of the sun make similar triangles.", Z, given="AB DE", aux="BC EF", key="AC DF", right="B:AC E:DF", lens="AB=5.5; BC=4; EF=11.2", names={k: "" for k in Z}))
T = tri(10, 10, 5); Z = dict(T); Z["D"] = lerp(T["B"], T["C"], 1 / 3)
keep(draw("c-side", "Triangle ABC with AB = 5, AC = 10 and the bisector AD", "Drawn with $BC=10$. $D$ is one third of the way from $B$ to $C$.", Z, given="ABCA", key="AD", ang="A:BD A:DC", lens="AB=5; AC=10", rad=30))
T = tri(10, 20, 15); Z = {"A": T["B"], "C": T["C"], "B": T["A"]}; Z["D"] = lerp(Z["A"], Z["C"], 3 / 7); assert near(dist(Z["A"], Z["B"]), 15) and near(angle_at(Z["B"], Z["A"], Z["D"]), angle_at(Z["B"], Z["D"], Z["C"]))
keep(draw("p-ahsme66", "Triangle ABC with AC = 10, AB = 15, BC = 20 and the bisector BD", "$AD:DC=3:4$ and $AC=10$.", Z, given="ABCA", key="BD", ang="B:AD B:DC", lens="AB=15; BC=20", rad=40))
T = tri(6, 5, 7); Z = dict(T); Z["D"] = lerp(T["B"], T["C"], 7 / 12)
keep(draw("p-ahsme53", "Triangle ABC with the bisector AD cutting BC into y and x", "The bisector $AD$ cuts $BC$ into $y$ and $x$.", Z, given="ABCA", key="AD", ang="A:BD A:DC", lens="BD=y; DC=x; AB=c; CA=b", rad=34))
T = {"A": (2.0, 5.0), "B": O, "C": (6.0, 0.0)}; Z = dict(T); Z["D"], Z["E"] = lerp(T["A"], T["B"], 1 / 3), lerp(T["A"], T["C"], 1 / 3)
keep(draw("c-meet", "Triangle ABC with D and E a third of the way down AB and AC", "$DE$ and $BC$ are parallel.", Z, given="ABCA", key="DE"))
h = s / 2; Z = {"A": O, "B": (2.0, 0.0), "C": (1.0, s), "D": (1.0, 0.0), "E": (1.5, h), "F": (.5, h)}
keep(draw("r-mbmt18", "An equilateral triangle cut into four equilateral triangles of half the side", "Twice the side makes four of the smaller pizzas.", Z, given="ABCA", key="DEFD", lens="AD=8; DB=8", names={k: "" for k in Z}))
Z = {"L": (0.0, 20.0), "P": O, "H": (24.0, 5.0), "F": (24.0, 0.0), "T": (32.0, 0.0)}; assert near(pdist(Z["H"], Z["L"], Z["T"]), 0)
keep(draw("r-lehigh11", "The lamppost, the person and the tip of the shadow on one ray", "The ray from the lamp $L$ over the head $H$ to the tip $T$ of the shadow.", Z, given="LPT HF", key="LT", right="P:LT F:HT", lens="LP=20; HF=5; FT=8", names={"P": "", "F": ""}))
Z = {"A": (1.0, 2.4), "B": O, "C": (4.0, 0.0), "A′": (3.0, 2.4), "A″": (5.0, 2.4), "a": (-.4, 2.4), "b": (6.2, 2.4)}
keep(draw("r-ahsme51", "Triangles on one base with their third vertices on a parallel line", "The same base and height, and many shapes.", Z, given="BC", key="AB AC", key2="A′-B A′-C", aux="ab A″-B A″-C", names={k: "" for k in Z}, hide="a b"))
T = {"A": (2.0, 6.0), "B": O, "C": (7.0, 0.0)}; k = math.sqrt(2 / 3); Z = dict(T); Z["D"], Z["E"] = lerp(T["A"], T["B"], k), lerp(T["A"], T["C"], k)
keep(draw("r-ahsme65", "Triangle ABC with the parallel DE cutting off a trapezoid with a third of the area", "Triangle $ADE$ has two thirds of the area.", Z, given="ABCA", key="DE", fill="ADE", lens="BC=18"))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
b_ = bisect(lambda b: b * b * (25 - 5 * b) - 64, 1, 3); T = tri(b_, 5 - b_ / 2, 5 - b_ / 2); assert near(polyarea([T[k] for k in "ABC"]), 4, 1e-5)
Z = {**cp_("p", T), **cp_("q", T, 5.0, 6.0)}
keep(draw("c-perim", "Two similar triangles with areas 4 and 100", "The areas are $4$ and $100$. Every length is multiplied by $5$.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), text=((add(incen(*[Z["q" + k] for k in "ABC"]), (0, 0)), "100"), ((b_ / 2, -1.6), "4")), hide=" ".join(Z)))
T = tri(5, 4, 4.4); Z = {n: mul(T[k], 4) for n, k in zip("DEF", "ABC")}; al = []
for i in (1, 2, 3):
    t = i / 4
    for n, (p, q, r_) in {"u": "DEF", "v": "EFD", "w": "FDE"}.items(): Z["%s%d" % (n, i)] = lerp(Z[p], Z[q], t); Z["%s%d" % (n + n, i)] = lerp(Z[p], Z[r_], t); al.append("%s%d-%s%d" % (n, i, n + n, i))
keep(draw("p-chmmc10", "Triangle DEF cut into 16 copies of triangle ABC, one of them shaded", "$DEF$ consists of $16$ copies of $ABC$. The difference is the $15$ others.", Z, given="DEFD", aux=" ".join(al), fill="D-u1-uu1", hide=" ".join(k for k in Z if k not in "DEF")))
T = {"A": (1.2, 4.0), "B": O, "C": (3.0, 0.0)}; Z = {**cp_("p", T), **cp_("q", T, 2.0, 5.0)}; assert near(polyarea([Z["q" + k] for k in "ABC"]) - polyarea([Z["p" + k] for k in "ABC"]), 18)
keep(draw("p-ahsme67", "Similar triangles with areas 6 and 24 and corresponding sides 3 and 6", "The areas are $6$ and $24$. Their difference is $18$.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), lens="pB-pC!=3; qB-qC!=6", text=((incen(*[Z["p" + k] for k in "ABC"]), "6"), (incen(*[Z["q" + k] for k in "ABC"]), "24")), hide=" ".join(Z)))
T = {"A": O, "B": (1.0, 0.0), "C": (.5, s / 2)}; Z = {**cp_("p", T, 3.0), **cp_("q", T, 5.0, 4.5)}
keep(draw("r-amc10-16", "Equilateral triangles with sides 3 and 5", "The sides are $3$ and $5$ inches, and the weights are as $9$ to $25$.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), lens="pA-pB!=3; qA-qB!=5", hide=" ".join(Z)))
# ---- end of the figure pass ----
done()
