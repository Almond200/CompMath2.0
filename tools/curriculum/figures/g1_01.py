#!/usr/bin/env python3
"""Figures for geometry-1/G1.1 (Angles, Lines and Geometric Argument), from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_01.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("G1.1")

# Opening: right angles at A and B only
A, B, C, D = (0, 0), (6, 0), (6, 3.4), (0, 3.4)
f = Fig("open", "A four-sided figure ABCD that looks like a rectangle, with right angles marked only at A and B", "Only the angles at $A$ and $B$ are marked. The figure is not drawn to scale.", (-1, 7, -1, 4.4), width=330)
polygon(f, [A, B, C, D]); f.right(A, B, D); f.right(B, A, C); names(f, [A, B, C, D], "ABCD"); keep(f)
C, D = (6, 4.4), (0, 2.2); assert close(ang(A, B, D), 90) and close(ang(B, A, C), 90) and not close(ang(C, B, D), 90)
f = Fig("open-two", "The same right angles at A and B, but side AD is much shorter than side BC, so the angles at C and D are not right angles", "The same two right angles, and nothing else the same.", (-1, 7, -1, 5.4), width=330)
polygon(f, [A, B, C, D]); f.right(A, B, D); f.right(B, A, C); names(f, [A, B, C, D], "ABCD"); keep(f)

# Naming angles: three rays from O
O = (0, 0); A, B, C = ray(O, 0, 5), ray(O, 35, 5), ray(O, 85, 4); assert close(ang(O, B, C), 50)
f = Fig("names", "Three rays OA, OB and OC from one point O, with angle AOB equal to 35 degrees and angle BOC equal to 50 degrees", "Three angles share the vertex $O$: $\\angle AOB$, $\\angle BOC$ and $\\angle AOC$.", (-1, 6, -1, 5), width=330)
for P in (A, B, C): f.arrow(O, pt(O, unit(P), norm(P) + .9))
mark(f, O, A, B, "35°", r=44); mark(f, O, B, C, "50°", r=36, role="key2"); f.point(O, "O", at=225); f.point(A, "A", at=-90); f.point(B, "B", at=125); f.point(C, "C", at=180); keep(f)

# Two places for C on a line; two places for D around a ray
A, B, C1, C2 = (0, 0), (5, 0), (3, 0), (-3, 0)
f = Fig("two-places", "A line with A and B five units apart and two possible positions of C, three units from A on either side", "Both positions of $C$ are $3$ from $A$.", (-4.6, 6.4, -1.4, 1.4), width=430)
f.seg((-4.2, 0), (6, 0)); f.point(A, "A", at=-90); f.point(B, "B", at=-90); f.point(C1, "C₁", at=90); f.point(C2, "C₂", at=90); keep(f)
B = (0, 0); C, A, D1, D2 = ray(B, 0, 6), ray(B, 24, 6), ray(B, 4, 6), ray(B, 44, 6); assert close(ang(B, A, D1), 20) and close(ang(B, A, D2), 20) and close(ang(B, C, D1), 4)
f = Fig("two-rays", "Ray BA at 24 degrees from ray BC, with the two rays that make 20 degrees with BA, one on each side", "The two rays at $20^\\circ$ to $BA$. The lower one lies inside $\\angle ABC$.", (-.8, 7, -1, 5), width=400)
f.seg(B, C); f.seg(B, A, "key"); f.seg(B, D1, "aux"); f.seg(B, D2, "aux")
f.point(B, "B", at=200); f.point(C, "C", at=-50); f.point(A, "A", at=24); f.point(D1, "D₁", at=30); f.point(D2, "D₂", at=60); keep(f)

# Vertical angles
f = Fig("vertical", "Two lines crossing at a point, forming angles 1, 2, 3 and 4 in order", "Angles 1 and 3 are vertical angles, and so are 2 and 4.", (-4, 4, -2.4, 2.4), width=330)
O = (0, 0); p = [ray(O, 0, 3.6), ray(O, 48, 3), ray(O, 180, 3.6), ray(O, 228, 3)]; f.seg(p[0], p[2]); f.seg(p[1], p[3])
for i, n in enumerate("1234"): mark(f, O, p[i], p[(i + 1) % 4], n, r=24, role="key" if i % 2 == 0 else "key2")
keep(f)

# A transversal and eight angles
def two_lines(name, title, cap, tilt=0.0, labels=(), box=(-4, 5.4, -1.2, 4.6), marks=True, w=380, h=3):
    f = Fig(name, title, cap, box, width=w); P, Q = (1.4 * h / 3, h), (0, 0)
    a, b = ray(P, 180 + tilt, 4), ray(P, tilt, 3.4); c, d = (-3.4, 0), (4.8, 0)
    f.seg(a, b); f.seg(c, d); u = unit(sub(P, Q)); f.seg(pt(Q, u, -1.2), pt(P, u, 1.4))
    if marks: parallel(f, lerp(P, b, .5), b); parallel(f, lerp(Q, d, .6), d)
    around = {"P": (P, [b, pt(P, u, 1), a, Q]), "Q": (Q, [d, P, c, pt(Q, u, -1)])}
    for (w_, i, t, role) in labels:
        v, r_ = around[w_]; mark(f, v, r_[i], r_[(i + 1) % 4], t, r=24, role=role)
    return f, P, Q
f, P, Q = two_lines("transversal", "Two parallel lines cut by a third line, with the eight angles numbered 1 to 4 at the upper crossing and 5 to 8 at the lower", "The arrowheads say that the two lines are parallel. Corresponding angles have the same position: 1 and 5, 2 and 6, 3 and 7, 4 and 8.",
    labels=[("P", i, str(i + 1), "key") for i in range(4)] + [("Q", i, str(i + 5), "key2") for i in range(4)]); keep(f)
# unmarked lines: which fact proves them parallel
f, P, Q = two_lines("unmarked", "Two lines that look parallel but carry no arrowheads, cut by a third line, with angles 1, 2, 3 and 4 marked", "No arrowheads: nothing says that the two lines are parallel.",
    labels=[("P", 0, "1", "key"), ("P", 2, "3", "key"), ("P", 3, "2", "key"), ("Q", 0, "4", "key2")], marks=False); keep(f)
# same-side interior angles with x
f, P, Q = two_lines("parx", "Two parallel lines cut by a third line; the two angles between the lines on the right of it are 4x+15 and 6x−5 degrees", "The lines are marked parallel.",
    labels=[("P", 3, "", "key"), ("Q", 0, "", "key2")], box=(-4, 6.8, -1.2, 5.8), w=400, h=4.2); put(f, (4.1, 3.4), "(4x+15)°"); put(f, (2.6, .55), "(6x−5)°"); keep(f)

# The angle sum
A, B, C = tri(58, 47, 8); h = C[1]; L, R = (C[0] - 4, h), (C[0] + 4.2, h)
assert close(ang(C, L, A), 58) and close(ang(C, R, B), 47)
f = Fig("sum", "Triangle ABC with the line through C parallel to AB; the three angles at C on that line equal the three angles of the triangle", "The line through $C$ is parallel to $AB$, so the three angles that meet at $C$ are the three angles of the triangle.", (-1.4, 9.4, -1, 7.6), width=380)
polygon(f, [A, B, C]); f.seg(L, R, "aux"); mark(f, A, B, C, n=1); mark(f, C, L, A, n=1); mark(f, B, A, C, n=2, role="key2"); mark(f, C, R, B, n=2, role="key2")
names(f, [A, B, C], "ABC"); f.tag(L, "D", at=90); f.tag(R, "E", at=90); keep(f)

# A zigzag between parallel lines, without and with the extra line
P, Q, R = ray((0, 0), 40, 4), (0, 0), ray((0, 0), -25, 4.6)
def zig(name, title, cap, extra):
    f = Fig(name, title, cap, (-2.6, 7.4, -3, 3.8), width=370)
    l1, l2 = (P[0] - 5, P[1]), (P[0] + 2.6, P[1]); m1, m2 = (R[0] - 5.6, R[1]), (R[0] + 2.4, R[1])
    f.seg(l1, l2); f.seg(m1, m2); parallel(f, P, l2); parallel(f, R, m2); f.seg(P, Q); f.seg(Q, R)
    mark(f, P, Q, l1, "40°", r=30); mark(f, R, Q, m1, "25°", r=40, role="key2")
    if extra:
        E = (3.6, 0); f.seg(Q, E, "aux"); mark(f, Q, E, P, "40°", r=38); mark(f, Q, E, R, "25°", r=46, role="key2"); f.point(E, "E", at=0)
        assert close(ang(P, Q, l1), 40) and close(ang(R, Q, m1), 25)
    f.point(P, "P", at=90); f.point(Q, "Q", at=180); f.point(R, "R", at=-90); keep(f)
zig("zig", "Parallel lines through P and R with a bent path P to Q to R between them; the path makes 40 degrees with the upper line and 25 degrees with the lower", "The path $PQR$ bends once between the parallel lines.", False)
zig("zig-two", "The same bent path with a line through Q parallel to the other two, splitting the angle at Q into 40 and 25 degrees", "The dashed line through $Q$ is parallel to the other two.", True)

# A bent path between lines that are not parallel
P, Q, R = ray((0, 0), 35, 4), (0, 0), ray((0, 0), -35, 4.4); mL, mR = ray(R, 200, 4.6), ray(R, 20, 3); assert close(ang(R, Q, mL), 55) and close(ang(Q, P, R), 70)
f = Fig("bend", "A line l through P and a line m through R that are not parallel, joined by the path P to Q to R; the marked angles are 35 degrees at P, 70 at Q and 55 at R", "The marked angles are at $P$, $Q$ and $R$, all on the side toward $Q$.", (-2, 7.4, -5, 3.4), width=360)
f.seg((P[0] - 4.4, P[1]), (P[0] + 3, P[1])); f.seg(mL, mR); f.seg(P, Q); f.seg(Q, R); mark(f, P, Q, (0, P[1]), "35°", r=32); mark(f, Q, P, R, "70°", r=24); mark(f, R, Q, mL, "55°", r=26, role="key2")
f.point(P, "P", at=90); f.point(Q, "Q", at=180); f.point(R, "R", at=-60); put(f, (P[0] + 3.3, P[1]), "ℓ", 22); put(f, add(mR, (.35, .1)), "m", 22, True); keep(f)

# The same numbers, D on either side of BC
f = Fig("sides", "Two figures with angle ABC and angle BCD both 50 degrees; on the left A and D are on opposite sides of BC and AB is parallel to CD, on the right they are on the same side and the lines meet", "Left: $A$ and $D$ on opposite sides of $BC$. Right: on the same side.", (-.8, 12.8, -3.4, 3.6), width=460)
B, C = (0, 0), (5, 0); A, D = ray(B, 50, 3.6), ray(C, 230, 3.6); assert close(ang(B, A, C), 50) and close(ang(C, B, D), 50)
f.seg(B, C); f.seg(B, A, "key"); f.seg(C, D, "key"); mark(f, B, C, A, "50°", role="key2"); mark(f, C, B, D, "50°", role="key2"); f.point(A, "A", at=60); f.point(B, "B", at=200); f.point(C, "C", at=20); f.point(D, "D", at=230)
B, C = (7, 0), (12, 0); A, D = ray(B, 50, 3), ray(C, 130, 3); X = inter(A, B, C, D); assert close(ang(B, A, C), 50) and close(ang(C, B, D), 50)
f.seg(B, C); f.seg(B, A, "key"); f.seg(C, D, "key"); mark(f, B, C, A, "50°", role="key2"); mark(f, C, B, D, "50°", role="key2"); f.point(A, "A", at=180); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=0); keep(f)

# Midpoints on a line
f = Fig("mids", "Points A, M, B, C, N, D in order on a line, with M the midpoint of AB and N the midpoint of CD", "Equal tick marks say that $AM=MB$ and $CN=ND$.", (-1, 19, -2, 2), width=440)
a, b, c, d = 0, 6, 10, 18; pts = {"A": a, "M": 3, "B": b, "C": c, "N": 14, "D": d}; f.seg((0, 0), (18, 0))
for k, v in pts.items(): f.point((v, 0), k, at=-90)
f.ticks((0, 0), (3, 0), 1); f.ticks((3, 0), (6, 0), 1); f.ticks((10, 0), (14, 0), 2); f.ticks((14, 0), (18, 0), 2); keep(f)

# A cevian to the midpoint that looks like an altitude
A, B, C, D = (3.1, 4), (0, 0), (6, 0), (3, 0)
f = Fig("looks", "Triangle ABC with D on BC; tick marks say BD equals DC, and AD looks perpendicular to BC but carries no right-angle mark", "The only marks are the equal ticks on $BD$ and $DC$.", (-1, 7, -1, 5), width=300)
polygon(f, [A, B, C]); f.seg(A, D, "key"); f.ticks(B, D); f.ticks(D, C); names(f, [A, B, C], "ABC"); f.point(D, "D", at=-90); keep(f)

# Bisectors of a linear pair
O = (0, 0); A, C, B = (4, 0), (-4, 0), ray(O, 64, 4); X, Y = ray(O, 32, 3.8), ray(O, 122, 3.6); assert close(ang(O, X, Y), 90)
f = Fig("pair", "A straight line COA with a ray OB, and the bisectors OX and OY of angles AOB and BOC", "$OX$ bisects $\\angle AOB$ and $OY$ bisects $\\angle BOC$.", (-5, 5, -1, 4.6), width=370)
f.seg(C, A); f.seg(O, B); f.seg(O, X, "key"); f.seg(O, Y, "key2"); f.angle(O, A, X, 1, 34); f.angle(O, X, B, 1, 34); f.angle(O, B, Y, 2, 26, "key2"); f.angle(O, Y, C, 2, 26, "key2")
f.point(O, "O", at=-90); f.point(A, "A", at=0); f.point(C, "C", at=180); f.point(B, "B", at=64); f.point(X, "X", at=32); f.point(Y, "Y", at=122); keep(f)

# Exterior angle
A, B, C = tri(62, 44, 7); D = (10, 0); assert close(ang(B, C, D), 136)
f = Fig("exterior", "Triangle ABC with side AB extended past B to D; the exterior angle CBD at B", "$\\angle CBD$ is an exterior angle. The angles at $A$ and $C$ are its remote interior angles.", (-1, 11, -1, 7), width=380)
polygon(f, [A, B, C]); f.seg(B, D); mark(f, B, D, C, r=24, role="key2"); mark(f, A, B, C); mark(f, C, A, B, n=2); names(f, [A, B, C], "ABC", B=-90); f.point(D, "D", at=-90); keep(f)

# Bisectors of same-side interior angles
P, Q = (1.2, 3.4), (0, 0); l1, m1 = (6, 3.4), (6, 0); X = inter(P, add(P, bis(P, l1, Q)), Q, add(Q, bis(Q, m1, P))); assert close(ang(X, P, Q), 90)
f = Fig("coint", "Parallel lines through P and Q joined by the segment PQ; the bisectors of the two angles on the right of PQ meet at X", "$PX$ and $QX$ bisect the two angles between the parallel lines on the right of $PQ$.", (-2.4, 6.6, -1, 4.4), width=370)
f.seg((-2, 3.4), l1); f.seg((-2, 0), m1); parallel(f, (4, 3.4), l1); parallel(f, (4, 0), m1); f.seg(P, Q); f.seg(P, X, "key"); f.seg(Q, X, "key2")
f.angle(P, l1, X, 1); f.angle(P, X, Q, 1); f.angle(Q, m1, X, 2, 26, "key2"); f.angle(Q, X, P, 2, 26, "key2"); f.point(P, "P", at=90); f.point(Q, "Q", at=-90); f.point(X, "X", at=0); keep(f)

# Sides parallel in pairs: equal, or supplementary
O = (0, 0); V = (6.4, 0); e = 55
f = Fig("pairs", "An angle of 55 degrees and an angle of 125 degrees whose sides are parallel in pairs; one pair of sides points opposite ways", "Equal numbers of arrowheads mark parallel sides.", (-1, 10.6, -1, 4), width=430)
for v, dirs, t in ((O, (0, e), "55°"), ((8, 0), (180, e), "125°")):
    a, b = ray(v, dirs[0], 3), ray(v, dirs[1], 3.4); f.seg(v, a); f.seg(v, b); mark(f, v, a, b, t, r=22, role="key" if t == "55°" else "key2"); parallel(f, lerp(v, ray(v, 0 if dirs[0] == 0 else 180, 3), .4) if dirs[0] == 0 else a, a if dirs[0] == 0 else lerp(v, a, .4)); parallel(f, lerp(v, b, .5), b, 2)
keep(f)

# Bisectors of alternate interior angles (a proof problem)
P, Q = (1.6, 3.4), (0, 0); a, b = (-3, 3.4), (5, 0); X, Y = pt(P, bis(P, a, Q), 3), pt(Q, bis(Q, b, P), 3); assert close(abs(dot(unit(sub(X, P)), unit(sub(Y, Q)))), 1)
f = Fig("alt", "Lines through P and Q joined by the segment PQ; PX bisects one of two alternate interior angles and QY bisects the other", "$PX$ bisects $\\angle APQ$ and $QY$ bisects $\\angle PQB$.", (-3.8, 6, -1, 4.6), width=380)
f.seg(a, (4.6, 3.4)); f.seg((-3, 0), b); f.seg(P, Q); f.seg(P, X, "key"); f.seg(Q, Y, "key2"); parallel(f, (3, 3.4), (4.6, 3.4)); parallel(f, (3, 0), b)
f.point(a, "A", at=90); f.point(b, "B", at=-90); f.point(P, "P", at=90); f.point(Q, "Q", at=-90); f.point(X, "X", at=225); f.point(Y, "Y", at=45); keep(f)
# Exterior bisector parallel to the opposite side
A, B, C = (0, 0), (6, 0), (3, 3.6); D = pt(C, unit(sub(C, A)), 2.6); E = (6.2, 3.6)
f = Fig("extbis", "Triangle ABC with AC extended past C to D, and the ray CE bisecting angle BCD, parallel to AB", "$CE$ bisects $\\angle BCD$ and is parallel to $AB$.", (-1, 7, -1, 6.4), width=330)
polygon(f, [A, B, C]); f.seg(C, D); f.seg(C, E, "key"); f.angle(C, D, E); f.angle(C, E, B); parallel(f, (4.8, 3.6), E); parallel(f, (3.4, 0), (4.8, 0)); f.point(A, "A", at=200); f.point(B, "B", at=-20); f.point(C, "C", at=170); f.point(D, "D", at=60); f.point(E, "E", at=0); keep(f)

# 2022 PUMaC B1: D on either side of AB
A, B, C = (0, 0), None, None; Aa, Bb, Cc = 60, 88, 32
A, C, B = tri(60, 32, 9); E = inter(B, ray(B, math.degrees(math.atan2(C[1] - B[1], C[0] - B[0])) - 25), A, C); assert close(ang(B, E, C), 25) and close(ang(B, A, E), 63)
u = unit(sub(E, B)); D1, D2 = pt(A, u, 3), pt(A, u, -3.4); assert close(ang(A, D2, B), 63) and close(ang(A, D1, B), 117)
f = Fig("pumac", "Triangle ABC with E on AC, and the line through A parallel to BE with a point D on each side of A", "The line through $A$ is parallel to $BE$. $D$ may lie on either side of $A$.", (-3, 10, -3.6, 5.6), width=380)
polygon(f, [A, B, C]); f.seg(B, E, "key"); f.seg(D1, D2, "aux"); f.point(A, "A", at=180); f.point(B, "B", at=90); f.point(C, "C", at=0); f.point(E, "E", at=-90); f.point(D1, "D₂", at=-90); f.point(D2, "D₁", at=110); keep(f)

# Two angle bisectors of a triangle meeting at I
A, B, C = tri(60, 48, 7); I = inter(A, add(A, bis(A, B, C)), B, add(B, bis(B, A, C))); assert close(ang(I, A, B), 126)
f = Fig("bisectors", "Triangle ABC with the bisectors of angles A and B meeting at I", "The bisectors from $A$ and $B$ meet at $I$.", (-1, 8, -1, 6.2), width=330)
polygon(f, [A, B, C]); f.seg(A, I, "key"); f.seg(B, I, "key2"); f.angle(A, B, I, 1, 30); f.angle(A, I, C, 1, 30); f.angle(B, A, I, 2, 30, "key2"); f.angle(B, I, C, 2, 30, "key2"); names(f, [A, B, C], "ABC"); f.point(I, "I", at=90); keep(f)

# 2017 Lehigh 2
C, A = (0, 0), (8, 0); B = (0, 8 * math.tan(math.radians(20))); D = inter(B, add(B, bis(B, A, C)), A, C); assert close(ang(D, B, A), 125)
f = Fig("lehigh17", "Right triangle ABC with the right angle at C and 20 degrees at A, and the bisector BD of angle B", "$BD$ bisects $\\angle B$.", (-1, 9, -1, 4), width=360)
polygon(f, [A, B, C]); f.seg(B, D, "key"); f.right(C, A, B); f.angle(B, C, D, 1, 28); f.angle(B, D, A, 1, 28); mark(f, A, B, C, "20°", r=46, role="key2"); f.point(A, "A", at=0); f.point(B, "B", at=90); f.point(C, "C", at=225); f.point(D, "D", at=-90); keep(f)

# 1961 AHSME 8
A, B, C = tri(42, 65, 8); H = (C[0], 0)
f = Fig("ahsme61", "Triangle ABC with the altitude CH from C, dividing the angle at C into parts C1 beside A and C2 beside B", "The altitude $CH$ splits the angle at $C$; $C_2$ is the part beside side $a=BC$.", (-1, 9, -1, 5.8), width=350)
polygon(f, [A, B, C]); f.seg(C, H, "key"); f.right(H, B, C); mark(f, C, A, H, "C₁", r=30); mark(f, C, H, B, "C₂", r=36, role="key2"); names(f, [A, B, C], "ABC"); f.point(H, "H", at=-90); f.length(B, C, "a", side=-1, italic=True); keep(f)

# 2021 HMMT November Theme 1
A = (0, 0); C, B = (7, 0), None
A, C, B = tri(74, 53, 7); D = inter(A, add(A, bis(A, B, C)), B, C); E = (B[0], 0); X = inter(A, D, B, E); assert close(ang(X, B, D), 53) and close(ang(B, X, A), 16)
f = Fig("hmmt", "Triangle ABC with the bisector AD and the altitude BE meeting at X; angle XBA is 16 degrees", "$AD$ bisects $\\angle A$, and $BE\\perp AC$.", (-1, 8, -1, 7), width=350)
polygon(f, [A, B, C]); f.seg(A, D, "key"); f.seg(B, E, "key2"); f.right(E, C, B); f.angle(A, C, D, 1, 30); f.angle(A, D, B, 1, 30); mark(f, B, A, X, "16°", r=44, role="key2"); names(f, [A, B, C], "ABC", B=90); f.point(D, "D", at=20); f.point(E, "E", at=-90); f.point(X, "X", at=140); keep(f)

# 2012 Lehigh 27: B between A and C
B, C, D = tri(66, 36, 7); assert close(ang(D, B, C), 78); A = (-3, 0)
f = Fig("lehigh12", "Line ABC with D above it; angle ABD is exterior to triangle BCD", "$\\angle ABD$ is an exterior angle of triangle $BCD$.", (-4, 8, -1, 5), width=360)
polygon(f, [B, C, D]); f.seg(A, B); mark(f, D, B, C, "78°"); mark(f, B, A, D, role="key2"); mark(f, C, D, B, n=2, role="key2"); f.point(A, "A", at=-90); f.point(B, "B", at=-90); f.point(C, "C", at=-90); f.point(D, "D", at=90); keep(f)

# 2011 Lehigh 10: the light path
A, B = (0, 0), (6, 0); P = (0, 4); H = (4 * math.tan(math.radians(50)), 0); sB = ray(B, 105, 1)
Sp = inter(H, ray(H, 40), B, sB); inn = math.degrees(math.atan2(H[1] - Sp[1], H[0] - Sp[0])); refl = 2 * 105 - inn; Vp = inter(Sp, ray(Sp, refl), A, (0, 1))
assert close(ang(P, A, H), 50) and close(ang(H, B, Sp), 40) and close(ang(Sp, B, H), 65) and close(min(ang(Vp, Sp, A), 180 - ang(Vp, Sp, A)), 80)
f = Fig("light", "Walls v, h and s with a light path leaving v, bouncing off h at P and s at Q, and returning to v at R", "The path after its first bounce on $v$: it meets $h$, then $s$, then $v$ again.", (-1.2, 7, -1, 5.4), width=360)
f.seg((0, 5), A); f.seg(A, B); f.seg(B, ray(B, 105, 5)); path(f, [P, H, Sp, Vp], "key"); f.point(A, "A", at=225); f.point(B, "B", at=-45); f.point(P, "O", at=180); f.point(H, "P", at=-90); f.point(Sp, "Q", at=0); f.point(Vp, "R", at=180); keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"O": O, "A": (3.0, 0.0), "B": (0.0, 3.0)}
keep(draw("p-turn", "A circle with a right angle at its center O cutting off a quarter of it", "A right angle is a quarter of the full turn.", Z, given="OA OB", circ=[("O", 3, g)], curves=[(arcp(O, 3, 0, 90), "key")], right="O:AB"))
Z = {"O": O, "A": (3.0, 0.0), "B": mul(deg(55), 3), "C": (0.0, 3.0), "D": (-3.0, 0.0)}
keep(draw("p-supp", "A straight angle at O split into 55 degrees and its supplement 125 degrees, with the 35 degrees that complete the right angle", "$35^\\circ$ and $55^\\circ$ make a right angle, and $55^\\circ$ and $125^\\circ$ make a straight angle.", Z, given="AD OB", aux="OC", ang="O:AB=55°", ang2="O:BD=125°", names={k: "" for k in "ABCD"}, hide="A B C D", rad=34))
Z = {"A": O, "B": (1.0, 0.0), "C": (5.0, 0.0), "D": (7.0, 0.0)}
keep(draw("p-ratio", "Points A, B, C, D on a line with AB = 1, BC = 4 and CD = 2", "The lengths with $AB=1$.", Z, given="AD", key="BC", lens="AB=1; BC=4; CD=2", at={k: -90 for k in "ABCD"}))
Z = {"A": (-6.0, 0.0), "C": O, "B": (4.0, 0.0), "D": (16.0, 0.0)}
keep(draw("p-four", "Points A, C, B, D on a line in this order", "The order with the largest $AD$.", Z, given="AD", key="CB", lens="AC=6; CB=4; BD=12", at={k: -90 for k in "ABCD"}))
Z = {"A": O, "B": (6.0, 0.0), "C": (1.4, 4.2)}; Z["I"] = incen(Z["A"], Z["B"], Z["C"])
keep(draw("r-proof", "Triangle ABC with the bisectors of the angles at A and B meeting at I", "The bisectors of $\\angle A$ and $\\angle B$ make triangle $AIB$.", Z, given="ABCA", key="AIB", ang="A:BI A:IC", ang2="B:IA*2 B:CI*2", rad=34))
# ---- end of the figure pass ----
done()
