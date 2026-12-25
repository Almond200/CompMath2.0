#!/usr/bin/env python3
"""Figures for geometry-1/G1.2 (Triangle Congruence and Isosceles Structure), from exact coordinates; each asserts what it shows.

usage: python3 tools/curriculum/figures/g1_02.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("G1.2")
def sss(a, b, c):
    """Triangle with BC = a on the x-axis, CA = b, AB = c, A above."""
    x = (a * a + c * c - b * b) / (2 * a); return (x, math.sqrt(c * c - x * x)), (0.0, 0.0), (float(a), 0.0)

# Building a triangle from three lengths
A, B, C = sss(6, 5, 4)
f = Fig("build", "Segment BC of length 6 with an arc of radius 4 around B and an arc of radius 5 around C crossing at A", "Every point of the arc around $B$ is $4$ from $B$, and every point of the arc around $C$ is $5$ from $C$. They cross at $A$.", (-1, 7, -1, 5), width=330)
f.seg(B, C); arc(f, B, 4, 15, 85, "aux"); arc(f, C, 5, 110, 165, "aux"); f.seg(A, B, "key"); f.seg(A, C, "key2")
f.length(B, C, "6", side=-1); f.length(B, A, "4", side=1); f.length(A, C, "5", side=1); names(f, [A, B, C], "ABC"); keep(f)
f = Fig("fail", "Segment BC of length 10 with an arc of radius 4 around B and an arc of radius 5 around C that do not reach each other", "With $BC=10$ the arcs of radius $4$ and $5$ never meet: there is a gap of $1$.", (-1, 11, -2, 4.4), width=360)
B, C = (0, 0), (10, 0); f.seg(B, C); arc(f, B, 4, -15, 65, "aux"); arc(f, C, 5, 140, 195, "aux"); f.length((0, 0), (4, 0), "4", side=-1); f.length((5, 0), (10, 0), "5", side=-1); f.point(B, "B", at=180); f.point(C, "C", at=0); keep(f)
# A quadrilateral cut by a diagonal
P = [(0, 0), (6.4, .4), (5, 3.4), (1.2, 3)]
f = Fig("quad", "A four-sided figure with sides a, b, c, d and a diagonal from A to C of length e", "The diagonal $e$ belongs to two triangles.", (-1, 7.4, -1, 4.4), width=340)
polygon(f, P); f.seg(P[0], P[2], "aux"); names(f, P, "ABCD"); f.length(P[0], P[1], "a", -1, True); f.length(P[1], P[2], "b", -1, True); f.length(P[2], P[3], "c", -1, True); f.length(P[3], P[0], "d", -1, True); f.length(P[0], P[2], "e", 1, True); keep(f)

# Two segments bisecting each other
O = (0, 0); A, B, C, D = ray(O, 150, 3), ray(O, -30, 3), ray(O, 215, 2.6), ray(O, 35, 2.6); assert close(dist(A, C), dist(B, D))
f = Fig("cross", "Segments AB and CD crossing at O, their common midpoint, with segments AC and BD drawn", "Tick marks: $AO=OB$ and $CO=OD$.", (-4, 4, -2.6, 2.6), width=340)
f.seg(A, B); f.seg(C, D); f.seg(A, C, "key"); f.seg(B, D, "key"); f.ticks(A, O); f.ticks(O, B); f.ticks(C, O, 2); f.ticks(O, D, 2); names(f, [A, B, C, D], "ABCD", O); f.point(O, "O", at=90); keep(f)
# Overlapping triangles
A, B, C = (3, 6), (0, 0), (6, 0); D, E = lerp(A, B, .4), lerp(A, C, .4); assert close(dist(B, E), dist(C, D))
f = Fig("overlap", "Triangle ABC with D on AB and E on AC, and segments BE and CD crossing", "$AB=AC$ and $AD=AE$.", (-1, 7, -1, 7), width=300)
polygon(f, [A, B, C]); f.seg(B, E, "key"); f.seg(C, D, "key2"); f.ticks(A, D); f.ticks(A, E); names(f, [A, B, C], "ABC"); f.point(D, "D", at=170); f.point(E, "E", at=10); keep(f)
X = (0, 0); w = 5.4; A1, B1, E1 = (3, 6), (0, 0), E; sh = lambda p, d: (p[0] + d, p[1])
f = Fig("apart", "The two triangles ABE and ACD of the previous figure drawn separately; both have the angle at A", "The same two triangles pulled apart. Each has the angle at $A$, one long side and one short side.", (-1, 14, -1, 7), width=430)
for tri_, let, d, r_ in (([A, B, E], "ABE", 0, "key"), ([A, C, D], "ACD", 6.6, "key2")):
    T = [sh(p, d) for p in tri_]; f.poly(T, "ff" if r_ == "key" else "ff2"); polygon(f, T); f.seg(T[1], T[2], r_); f.angle(T[0], T[1], T[2], 1, 24, r_); names(f, T, let)
keep(f)
# SSA: two triangles
B = (0, 0); A = ray(B, 40, 6); h = A[1]; r = 4.4; dx = math.sqrt(r * r - h * h); C1, C2 = (A[0] - dx, 0), (A[0] + dx, 0); assert close(dist(A, C1), dist(A, C2)) and dist(B, C1) > .5
f = Fig("ssa", "Ray from B at 40 degrees with BA of length 6; two points C1 and C2 on the base line are both 4.4 from A, giving two different triangles", "Both triangles have $\\angle B=40^\\circ$, $AB=6$ and a side of length $4.4$ from $A$.", (-1, 8, -1, 5), width=350)
f.seg(B, (C2[0] + .8, 0)); f.seg(B, A); f.seg(A, C1, "key"); f.seg(A, C2, "key"); f.ticks(A, C1); f.ticks(A, C2); mark(f, B, C2, A, "40°", r=30, role="key2"); f.length(B, A, "6"); f.point(A, "A", at=90); f.point(B, "B", at=200); f.point(C1, "C₁", at=-90); f.point(C2, "C₂", at=-90); keep(f)
# River
A, M, C, T, F = (0, 0), (2.4, 0), (4.8, 0), (0, 3.8), (4.8, -3.8); assert abs((T[0] - M[0]) * (F[1] - M[1]) - (T[1] - M[1]) * (F[0] - M[0])) < 1e-9
f = Fig("river", "Points A, M, C on the near bank with M the midpoint of AC, a tree T across the river from A, and F straight back from C so that T, M, F are in line", "$AM=MC$, with right angles at $A$ and $C$, and $T$, $M$, $F$ in line.", (-1.4, 6.4, -4.8, 4.8), width=300)
f.seg((-1, 0), (6, 0)); f.seg((-1, 3.8), (6, 3.8), "aux"); f.seg(A, T); f.seg(C, F); f.seg(T, F, "key"); f.right(A, M, T); f.right(C, M, F); f.ticks(A, M); f.ticks(M, C); f.point(A, "A", at=225); f.point(M, "M", at=60); f.point(C, "C", at=45); f.point(T, "T", at=90); f.point(F, "F", at=0); keep(f)

# Isosceles: bisector from the apex
A, B, C, D = (3, 5), (0, 0), (6, 0), (3, 0)
f = Fig("iso", "Isosceles triangle ABC with AB equal to AC and the segment AD from A to the base", "$AB=AC$. The bisector of $\\angle A$ meets the base at $D$.", (-1, 7, -1, 6), width=290)
polygon(f, [A, B, C]); f.seg(A, D, "key"); f.ticks(A, B); f.ticks(A, C); f.angle(A, B, D, 1, 34); f.angle(A, D, C, 1, 40); names(f, [A, B, C], "ABC"); f.point(D, "D", at=-90); keep(f)
# Larger side, larger angle
A, B, C = sss(6, 7, 4.4); D = pt(A, unit(sub(C, A)), dist(A, B)); assert close(ang(B, A, D), ang(D, A, B)) and ang(B, A, C) > ang(C, A, B)
f = Fig("bigger", "Triangle ABC with AC longer than AB and D on AC with AD equal to AB", "$D$ is chosen on the longer side so that $AD=AB$.", (-1, 7, -1, 5.4), width=320)
polygon(f, [A, B, C]); f.seg(B, D, "aux"); f.ticks(A, B); f.ticks(A, D); mark(f, B, A, D); mark(f, D, A, B); names(f, [A, B, C], "ABC"); f.point(D, "D", at=40); keep(f)
# Triangle inequality
A, B, C = sss(5.4, 3.6, 4); D = pt(A, unit(sub(A, B)), dist(A, C)); assert close(ang(D, A, C), ang(C, A, D))
f = Fig("ineq", "Triangle ABC with BA extended to D so that AD equals AC, and segment CD", "$AD=AC$, so $BD=BA+AC$.", (-1, 7, -1, 6.4), width=300)
polygon(f, [A, B, C]); f.seg(A, D, "aux"); f.seg(C, D, "aux"); f.ticks(A, C); f.ticks(A, D); mark(f, D, A, C); mark(f, C, D, A); f.point(A, "A", at=150); f.point(B, "B", at=200); f.point(C, "C", at=-20); f.point(D, "D", at=60); keep(f)
# Hypotenuse-leg
A, C, B, B2 = (0, 4), (0, 0), (3, 0), (-3, 0)
f = Fig("hl", "Two right triangles placed on opposite sides of their common leg AC, so that B', C, B lie on one line and AB equals AB'", "The equal legs are placed together as $AC$. The right angles make $B'CB$ a straight line.", (-4, 4, -1, 5), width=300)
f.poly([A, C, B], "ff"); f.poly([A, C, B2], "ff2"); f.seg(A, B); f.seg(A, B2); f.seg(B2, B); f.seg(A, C, "key"); f.right(C, B, A); f.right(C, B2, A); f.ticks(A, B); f.ticks(A, B2); f.point(A, "A", at=90); f.point(B, "B", at=0); f.point(B2, "B′", at=180); f.point(C, "C", at=-90); keep(f)
# Equilateral triangle on a square
A, B, C, D = (0, 0), (4, 0), (4, 4), (0, 4); E = (2, 4 + 2 * math.sqrt(3))
f = Fig("umd07", "Square with an equilateral triangle standing on its top side AB and segments from the top vertex E to the two lower corners D and C", "The equilateral triangle stands on side $AB$ of the square.", (-1, 5, -1, 8.4), width=250)
polygon(f, [A, B, C, D]); f.seg(D, E); f.seg(C, E); f.seg(A, E, "key"); f.seg(B, E, "key"); f.point(A, "D", at=225); f.point(B, "C", at=-45); f.point(C, "B", at=0); f.point(D, "A", at=180); f.point(E, "E", at=90); assert close(ang(E, A, B), 30); keep(f)

# Median doubled
A, B, C = sss(6.4, 6, 4.2); M = lerp(B, C, .5); D = add(M, sub(M, A)); assert close(dist(C, D), dist(A, B))
f = Fig("double", "Triangle ABC with the median AM extended past M to D so that MD equals AM, and segment CD", "$M$ is the midpoint of $BC$ and of $AD$.", (-1, 7.6, -4.6, 4.8), width=330)
polygon(f, [A, B, C]); f.seg(A, M, "key"); f.seg(M, D, "aux"); f.seg(D, C, "aux"); f.ticks(B, M); f.ticks(M, C); f.ticks(A, M, 2); f.ticks(M, D, 2); names(f, [A, B, C], "ABC"); f.point(M, "M", at=30); f.point(D, "D", at=-90); keep(f)
f = Fig("med", "Triangle ABC with the median AM", "$M$ is the midpoint of $BC$.", (-1, 7.6, -1, 4.8), width=300)
polygon(f, [A, B, C]); f.seg(A, M, "key"); f.ticks(B, M); f.ticks(M, C); names(f, [A, B, C], "ABC"); f.point(M, "M", at=-90); keep(f)
# Angle B twice angle C
def two(name, title, cap, extra):
    A, B, C = tri(180 - 3 * 34, 68, 6); A, B, C = (0, 0), None, None
    b, c_ = 68, 34; B, C, A = (0.0, 0.0), (7.0, 0.0), inter((0, 0), ray((0, 0), b), (7, 0), ray((7, 0), 180 - c_)); D = inter(A, add(A, bis(A, B, C)), B, C); E = pt(A, unit(sub(C, A)), dist(A, B))
    assert close(dist(D, E), dist(B, D)) and close(dist(E, D), dist(E, C)) and close(dist(A, B) + dist(B, D), dist(A, C))
    f = Fig(name, title, cap, (-1, 8, -1, 5), width=350); polygon(f, [A, B, C]); f.seg(A, D, "key"); f.angle(A, B, D, 1, 24); f.angle(A, D, C, 1, 30)
    if extra: f.seg(D, E, "aux"); f.ticks(A, B); f.ticks(A, E); f.point(E, "E", at=50); mark(f, B, D, A, "", 2, 22, "key2"); mark(f, C, D, E, "", 1, 26, "key2")
    names(f, [A, B, C], "ABC"); f.point(D, "D", at=-90); keep(f)
two("twice", "Triangle ABC with the bisector AD of angle A; angle B is twice angle C", "$AD$ bisects $\\angle A$, and $\\angle B=2\\angle C$.", False)
two("twice-two", "The same triangle with E on AC so that AE equals AB, and segment DE", "$E$ is on $AC$ with $AE=AB$.", True)
# Perpendicular to a bisector
A = (0, 0); B, E, C = ray(A, 60, 4), (4, 0), (7, 0); D = lerp(B, E, .5); assert close(ang(A, B, D), 30) and close(ang(D, A, B), 90)
f = Fig("bisperp", "Triangle ABC with the bisector of angle A, the perpendicular from B to it meeting it at D and side AC at E", "$AD$ bisects $\\angle A$ and $BD\\perp AD$.", (-1, 8, -1, 4.6), width=340)
polygon(f, [A, B, C]); f.seg(A, pt(A, unit(D), 4.6), "key"); f.seg(B, E, "key2"); f.right(D, A, B, 9); f.angle(A, E, D, 1, 30); f.angle(A, D, B, 1, 36); f.point(A, "A", at=200); f.point(B, "B", at=90); f.point(C, "C", at=-20); f.point(D, "D", at=80); f.point(E, "E", at=-90); keep(f)
# Trapezoid with a bisector through a midpoint
A = (0, 4); D = (0.0, 0.0); ab, cd = 2.0, 3.5; D = (0, 0)
def trapz(name, title, cap, extra):
    s = ab + cd; A = (1.6, math.sqrt(s * s - 1.6 ** 2)); B = (A[0] + ab, A[1]); C, D, E = (cd, 0), (0, 0), (cd + ab, 0); M = lerp(B, C, .5)
    assert close(dist(A, D), s) and close(ang(A, B, M), ang(A, M, D)) and close(dist(M, A), dist(M, E))
    f = Fig(name, title, cap, (-1, 7, -1, 6.6), width=320); polygon(f, [A, B, C, D]); f.seg(A, M, "key"); f.ticks(B, M); f.ticks(M, C); f.angle(A, B, M, 1, 26); f.angle(A, M, D, 1, 32); parallel(f, lerp(A, B, .3), B); parallel(f, lerp(D, C, .3), lerp(D, C, .8))
    if extra: f.seg(M, E, "aux"); f.seg(C, E, "aux"); f.point(E, "E", at=0)
    f.point(A, "A", at=120); f.point(B, "B", at=40); f.point(C, "C", at=-90); f.point(D, "D", at=200); f.point(M, "M", at=0); keep(f)
trapz("trap", "Four-sided figure ABCD with AB parallel to DC, M the midpoint of BC, and AM bisecting angle DAB", "$AB\\parallel DC$, $BM=MC$, and $AM$ bisects $\\angle DAB$.", False)
trapz("trap-two", "The same figure with AM extended to meet line DC at E", "The line $AM$ meets the extension of $DC$ at $E$.", True)

# Perpendicular bisector
A, B, M, P = (-3, 0), (3, 0), (0, 0), (0, 3.6)
f = Fig("pbis", "Segment AB with its perpendicular bisector through the midpoint M and a point P on it", "$P$ is on the perpendicular bisector of $AB$.", (-4, 4, -1.6, 4.8), width=300)
f.seg(A, B); f.seg((0, -1.4), (0, 4.6), "key"); f.seg(P, A); f.seg(P, B); f.ticks(A, M); f.ticks(M, B); f.right(M, B, P); f.point(A, "A", at=180); f.point(B, "B", at=0); f.point(M, "M", at=-40); f.point(P, "P", at=20); keep(f)
# Kite
A, C, B, D = (0, 3), (0, -5), (-3.2, 0), (3.2, 0); assert close(dist(A, B), dist(A, D)) and close(dist(C, B), dist(C, D))
f = Fig("kite", "Kite ABCD with AB equal to AD and CB equal to CD, and its diagonals", "$AB=AD$ and $CB=CD$.", (-4.4, 4.4, -6, 4), width=270)
polygon(f, [A, B, C, D]); f.seg(A, C, "key"); f.seg(B, D, "aux"); f.ticks(A, B); f.ticks(A, D); f.ticks(C, B, 2); f.ticks(C, D, 2); names(f, [A, B, C, D], "ABCD"); f.point((0, 0), "K", at=-40); keep(f)
# Equal distances from the sides of an angle
A = (0, 0); P = ray(A, 28, 5.4); X, Y = (P[0], 0), foot(P, A, ray(A, 56)); assert close(dist(P, X), dist(P, Y))
f = Fig("sides", "Angle at A with a point P on its bisector and perpendiculars PX and PY to the two sides", "$PX$ and $PY$ are perpendicular to the sides of the angle.", (-1, 7, -1, 5.6), width=330)
f.seg(A, (6.4, 0)); f.seg(A, ray(A, 56, 6)); f.seg(A, P, "key"); f.seg(P, X, "key2"); f.seg(P, Y, "key2"); f.right(X, A, P, 9); f.right(Y, A, P, 9); f.angle(A, X, P, 1, 30); f.angle(A, P, Y, 1, 36); f.point(A, "A", at=200); f.point(P, "P", at=20); f.point(X, "X", at=-90); f.point(Y, "Y", at=130); keep(f)
# Perimeter by a perpendicular bisector
A, B, C = sss(6, 7, 4.5); M = lerp(B, C, .5); P = inter(M, (M[0], 1), A, C); assert close(dist(P, B), dist(P, C))
f = Fig("perim", "Triangle ABC with the perpendicular bisector of BC meeting AC at P, and segment BP", "The perpendicular bisector of $BC$ meets $AC$ at $P$.", (-1, 7, -1.4, 5.6), width=310)
polygon(f, [A, B, C]); f.seg((M[0], -1), (M[0], 4.4), "aux"); f.seg(B, P, "key"); f.ticks(B, M); f.ticks(M, C); f.right(M, C, P, 9); names(f, [A, B, C], "ABC"); f.point(P, "P", at=30); keep(f)
# Equal altitudes
A, B, C = (3, 5.4), (0, 0), (6, 0); E, F_ = foot(B, A, C), foot(C, A, B); assert close(dist(B, E), dist(C, F_))
f = Fig("alts", "Triangle ABC with altitudes BE to AC and CF to AB, marked equal", "$BE\\perp AC$, $CF\\perp AB$ and $BE=CF$.", (-1, 7, -1, 6.4), width=290)
polygon(f, [A, B, C]); f.seg(B, E, "key"); f.seg(C, F_, "key2"); f.right(E, C, B, 9); f.right(F_, B, C, 9); names(f, [A, B, C], "ABC"); f.point(E, "E", at=20); f.point(F_, "F", at=160); keep(f)

# 2007 AMC 10A 8
B = (0, 0); A, C = ray(B, 70, 6), ray(B, 110, 6); AC = dist(A, C); D = (0, A[1] - AC / 2 * math.tan(math.radians(20))); assert close(ang(D, A, C), 140) and close(ang(A, B, D), 50) and D[1] > 0
f = Fig("dart", "Triangle ABC with AB equal to BC, point D inside with AD equal to DC, and the line BD", "$BA=BC$ and $DA=DC$, so $BD$ is an axis of the figure.", (-3.4, 3.4, -1, 7), width=250)
polygon(f, [A, B, C]); f.seg(A, D); f.seg(C, D); f.seg(B, D, "aux"); mark(f, B, A, C, "", r=26); f.point(A, "A", at=40); f.point(C, "C", at=140); f.point(B, "B", at=-90); f.point(D, "D", at=90); keep(f)
# 2018 MBMT 6
AA = (0, 0); b20 = math.radians(70); s = 2.0; ab = s + s / math.tan(math.radians(35)); B = (ab, 0); C = (0, ab * math.tan(b20)); C = (0, ab * math.tan(math.radians(70)))
D, E, F_ = (s, 0), (s, s), (0, s); G = foot(E, B, C); assert close(dist(E, G), s) and close(ang(E, B, G), 55)
f = Fig("mbmt18", "Right triangle ABC with the square ADEF in its right angle, EG perpendicular to BC, and segment BE", "$DE=EG$, with right angles at $D$ and $G$. The triangle is cut off above $G$.", (-1, 5.8, -1, 6.4), width=290, crop=False)
top = pt(B, unit(sub(C, B)), 5.6); f.seg(AA, B); f.seg(B, top); f.seg(AA, (0, 5.2)); f.seg(D, E); f.seg(E, F_); f.seg(E, G, "key2"); f.seg(E, B, "key"); f.right(D, B, E, 9); f.right(G, B, E, 9); f.point(AA, "A", at=225); f.point(B, "B", at=-40); f.point(D, "D", at=-90); f.point(E, "E", at=120); f.point(F_, "F", at=180); f.point(G, "G", at=20); keep(f)
# 2011 UMD 6
B, C, A = (-4, 0), (4, 0), ray((0, 0), 100, 4); M = (0, 0); assert close(ang(B, A, C), 50) or close(ang(C, A, B), 50)
B, C = (4, 0), (-4, 0); B, C = (-4, 0), (4, 0); A = ray(M, 80, 4); assert close(ang(B, A, C), 40) and close(ang(C, A, B), 50)
f = Fig("umd11", "Triangle ABC with median AM equal to MB and MC", "$MA=MB=MC$.", (-5, 5, -1, 5), width=340)
polygon(f, [A, B, C]); f.seg(A, M, "key"); f.ticks(B, M); f.ticks(M, C); f.ticks(A, M); mark(f, B, C, A, "40°", r=34, role="key2"); names(f, [A, B, C], "ABC", A=90); f.point(M, "M", at=-90); keep(f)
# 2026 UMD 16
A, B, C = (3 * 1.0, 3 / math.tan(math.radians(20))), (0, 0), (6, 0); D = pt(B, unit(sub(A, B)), 6); assert close(ang(C, D, A), 15) and dist(A, B) > 6
f = Fig("umd26", "Isosceles triangle ABC with 40 degrees at A and D on AB with BD equal to BC", "$AB=AC$ and $BD=BC$.", (-1, 7, -1, 9.4), width=240)
polygon(f, [A, B, C]); f.seg(C, D, "key"); f.ticks(B, C); f.ticks(B, D); mark(f, A, B, C, "40°", r=34, role="key2"); names(f, [A, B, C], "ABC"); f.point(D, "D", at=160); keep(f)
# 2018 CMIMC 1
B, C = (0, 0), (6, 0); A = inter(B, ray(B, 62), C, ray(C, 180 - 48)); P = inter(B, ray(B, 42), C, ray(C, 180 - 33)); assert close(ang(P, B, C) - ang(A, B, C), 35)
f = Fig("cmimc18", "Triangle ABC with interior point P joined to B and C, and AP extended", "The line $AP$ is extended past $P$ to $X$.", (-1, 7, -1, 5.4), width=310)
polygon(f, [A, B, C]); f.seg(B, P, "key"); f.seg(C, P, "key"); X = pt(P, unit(sub(P, A)), 1.4); f.seg(A, X, "aux"); mark(f, B, A, P, "20°", r=44, role="key2"); mark(f, C, A, P, "15°", r=54, role="key2"); names(f, [A, B, C], "ABC"); f.point(P, "P", at=20); f.point(X, "X", at=-20); keep(f)
# Review proof: a point on the base
A, B, C = (3, 5), (0, 0), (6, 0); D, E = (1.7, 0), (4.3, 0)
f = Fig("base", "Triangle ABC with D and E on BC such that BD equals EC and AD equals AE", "$BD=EC$ and $AD=AE$.", (-1, 7, -1, 6), width=290)
polygon(f, [A, B, C]); f.seg(A, D, "key"); f.seg(A, E, "key"); f.ticks(A, D); f.ticks(A, E); f.ticks(B, D, 2); f.ticks(E, C, 2); names(f, [A, B, C], "ABC"); f.point(D, "D", at=-90); f.point(E, "E", at=-90); keep(f)
# 2013 PUMaC B2
B, C = (0, 0), (4, 0); A = inter(B, ray(B, 78), C, ray(C, 102)); D = inter(C, ray(C, 180 - 24), A, B); E = inter(B, ray(B, 51), A, C); assert close(dist(C, D), 4) and close(dist(C, E), 4) and close(ang(E, B, D), 12)
f = Fig("pumac13", "Triangle ABC with base angles 78 degrees, D on AB with angle BCD 24 degrees and E on AC with angle CBE 51 degrees; CB, CD and CE are equal", "$CD=CB=CE$.", (-1.4, 5.4, -1, 10.4), width=230)
polygon(f, [A, B, C]); f.seg(C, D, "key"); f.seg(B, E); f.seg(D, E, "key2"); f.ticks(B, C); f.ticks(C, D); f.ticks(C, E); names(f, [A, B, C], "ABC"); f.point(D, "D", at=170); f.point(E, "E", at=10); keep(f)
# 2008 AMC 10B 24
B, C = (0, 0), (4, 0); A, E = ray(B, 70, 4), ray(B, 60, 4); D = ray(C, 180 - 170, 4); assert close(ang(E, A, D), 180, 1e-4) and close(ang(A, B, D), 85)
f = Fig("amc08", "Quadrilateral ABCD with AB, BC, CD equal and the equilateral triangle BCE inside it; E lies on AD", "$BCE$ is equilateral. The figure shows $E$ on $AD$, which has to be proved.", (-1, 9.2, -1, 4.8), width=390)
polygon(f, [A, B, C, D]); f.seg(B, E, "aux"); f.seg(C, E, "aux"); names(f, [A, B, C, D], "ABCD"); f.point(E, "E", at=60); keep(f)
# 1966 AHSME 35
A, B, C = sss(6.4, 5.6, 5); O = (2.9, 1.5); D = inter(A, O, B, C)
f = Fig("ahsme66", "Triangle ABC with interior point O joined to the vertices and AO extended to D on BC", "$AO$ is extended to meet $BC$ at $D$.", (-1, 7.4, -1, 5.4), width=310)
polygon(f, [A, B, C]); f.seg(A, O, "key"); f.seg(B, O, "key"); f.seg(C, O, "key"); f.seg(O, D, "aux"); names(f, [A, B, C], "ABC"); f.point(O, "O", at=20); f.point(D, "D", at=-90); keep(f)
# 1978 AHSME 12
A = (0, 0); a = 10; B = (3, 0); C = (2 * 3 * math.cos(math.radians(a)) * math.cos(math.radians(a)), 2 * 3 * math.cos(math.radians(a)) * math.sin(math.radians(a)))
D = (2 * C[0] - B[0], 0); E = pt(A, unit(C), 2 * dot(D, unit(C)) - norm(C)); assert all(close(z, 3) for z in (dist(B, C), dist(C, D), dist(D, E))) and close(ang(D, A, E), 140)
f = Fig("ahsme78", "A thin triangle ADE with B on AD and C on AE; the zigzag A, B, C, D, E has four equal segments", "$AB=BC=CD=DE$.", (-1, 13, -1.4, 3.4), width=440)
f.seg(A, D); f.seg(A, E); path(f, [B, C], "key"); f.seg(C, D, "key"); f.seg(D, E, "key"); f.point(A, "A", at=180); f.point(B, "B", at=-90); f.point(C, "C", at=100); f.point(D, "D", at=-60); f.point(E, "E", at=90); keep(f)
# 2003 Cayley 25: the middle triangle, for 36 degrees
A = (0, 0); a = 36; u = ray(A, a); X1 = (3, 0); X2 = mul(u, 2 * 3 * math.cos(math.radians(a))); X4 = mul(u, 3); X3 = (2 * 3 * math.cos(math.radians(a)), 0); assert close(dist(X1, X2), 3) and close(dist(X2, X3), 3) and close(dist(X3, X4), 3)
f = Fig("lace", "A 36 degree angle at A with X1 and X3 on one side and X2 and X4 on the other, and the closed path A, X1, X2, X3, X4, A of five equal segments", "The path $AX_1X_2X_3X_4A$ for $36^\\circ$: five equal segments.", (-1, 6.6, -1, 4.4), width=340)
f.seg(A, (6, 0)); f.seg(A, mul(u, 6)); f.seg(X1, X2, "key"); f.seg(X2, X3, "key"); f.seg(X3, X4, "key"); f.point(A, "A", at=200); f.point(X1, "X₁", at=-90); f.point(X3, "X₃", at=-90); f.point(X2, "X₂", at=120); f.point(X4, "X₄", at=120); keep(f)
# Distance from a bisector's foot to the hypotenuse
C, B = (0, 0), (6, 0); D = (2.5, 0); a_ = 2.5  # D is on the bisector of A when dist(D, AB) = CD
hh = 6 * 2.5 / math.sqrt(3.5 ** 2 - 2.5 ** 2); A = (0, hh); G = foot(D, A, B); assert close(dist(D, G), 2.5) and close(ang(A, C, D), ang(A, D, B))
f = Fig("rightbis", "Right triangle ABC with the right angle at C and the bisector of angle A meeting BC at D", "$\\angle C=90^\\circ$ and $AD$ bisects $\\angle A$.", (-1, 7, -1, 7.2), width=270)
polygon(f, [A, B, C]); f.seg(A, D, "key"); f.right(C, A, B); f.angle(A, C, D, 1, 36); f.angle(A, D, B, 1, 44); f.point(A, "A", at=100); f.point(B, "B", at=-20); f.point(C, "C", at=225); f.point(D, "D", at=-90); keep(f)
# Equal radii
O = (0, 0); A, B, C = ray(O, 62, 3), ray(O, -58, 3), (6.2, .2); assert not close(dist(C, A), dist(C, B))
f = Fig("radii", "Circle with center O and points A and B on it; point C outside the circle joined to A and B, with O also joined to A and B", "$O$ is the center of the circle. $A$ and $B$ are on it, and $C$ is not.", (-3.6, 7.2, -3.6, 3.6), width=330)
f.circle(O, 3); polygon(f, [A, B, C]); f.seg(O, A, "key"); f.seg(O, B, "key"); f.point(O, "O", at=180); f.point(A, "A", at=80); f.point(B, "B", at=-80); f.point(C, "C", at=0); keep(f)
# 2024 MBMT 7
a = 180 / 7; A = (0, 0); D = (3, 0); E = ray(A, a, 6 * math.cos(math.radians(a))); B = (2 * E[0] - 3, 0); C = inter(B, add(B, ray((0, 0), 180 - 3 * a, 1)), A, E); assert close(dist(D, E), 3) and close(dist(B, E), 3) and close(dist(B, C), 3) and close(ang(B, C, E), a)
f = Fig("mbmt24", "Triangle ABC with D on AB and E on AC; the segments AD, DE, EB and BC are equal", "$AD=DE=EB=BC$.", (-1, 9, -1, 5), width=370)
polygon(f, [A, B, C]); f.seg(D, E, "key"); f.seg(E, B, "key"); f.ticks(A, D); f.ticks(D, E); f.ticks(E, B); f.ticks(B, C); f.point(A, "A", at=200); f.point(B, "B", at=-20); f.point(C, "C", at=60); f.point(D, "D", at=-90); f.point(E, "E", at=110); keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
Z = {"A": O, "B": (3.0, 0.0), "C": (8.0, 0.0)}
keep(draw("c-degen", "Points A, B, C on one line with AB = 3 and BC = 5", "$3+5=8$: the point $B$ is on the segment $AC$.", Z, given="AC", lens="AB=3; BC=5", at={k: -90 for k in "ABC"}))
Z = {"P": O, "Q": (10.0, 0.0), "a": (3.0, 0.0), "b": (4.0, 0.0)}
keep(draw("p-utah17", "A segment of length 10 with arcs of radius 3 and 6 about its ends that do not meet", "Arcs of radius $3$ and $6$ about the ends of the side $10$ do not reach each other.", Z, given="PQ", key="Pa", key2="Qb", curves=[(arcp(O, 3, -45, 75), "key"), (arcp((10.0, 0.0), 6, 140, 205), "key2")], lens="Pa=3; Qb!=6", names={k: "" for k in "PQab"}, hide="a b"))
T = {"A": (2.4, 5.0), "B": O, "C": (6.0, 0.0)}; T = tri(11, 13, 17); Z = dict(T); Z.update({n: add(T[k], (19.0, 0.0)) for n, k in zip("DEF", "ABC")})
keep(draw("p-letters", "Two congruent triangles ABC and DEF with matching sides marked", "Matching letters give the matching sides.", Z, given="ABCA DEFD", ticks="AB DE BC*2 EF*2 CA*3 FD*3"))
Z = {"A": (0.0, 4.0), "B": (-2.4, 0.0), "C": (2.4, 0.0), "D": O}
keep(draw("c-perp", "Triangle ABC with the bisector AD of the angle at A perpendicular to BC", "Triangles $ABD$ and $ACD$ agree by ASA.", Z, given="ABCA", key="AD", right="D:AB", ang="A:BD A:DC", ticks="AB AC", rad=34))
T = {"A": (0.0, 3.4), "B": (-3.0, 0.0), "C": (3.0, 0.0), "M": O}; Z = dict(T); Z["H"], Z["N"] = foot(T["B"], T["A"], T["C"]), mid(T["A"], T["C"]); I = incen(T["A"], T["B"], T["C"]); Z["L"] = meet(T["B"], I, T["A"], T["C"])
keep(draw("p-ahsme57", "An isosceles triangle with the one line from its apex and the three lines from a base vertex", "One line from the apex, and three from $B$: altitude, bisector and median. $C$ has three as well.", Z, given="ABCA", key="AM BH BL BN", ticks="AB AC", names={k: "" for k in "MHNL"}))
Z = {"A": (2.0, 4.0), "B": O, "C": (7.4, 0.0)}; T = tri(8, 9, 5); Z = dict(T); Z["M"] = mid(T["B"], T["C"]); Z["D"] = sub(mul(Z["M"], 2), T["A"])
keep(draw("p-median", "Triangle ABC with the median AM doubled to D", "With $MD=AM$, triangle $ABD$ has sides $5$, $9$ and $2AM$.", Z, given="ABCA", key="AD", aux="BDC", ticks="AM MD BM*2 MC*2", lens="AB=5; AC=9"))
def iso(ap, x, w): h_ = 3.0 / 2 / math.tan(math.radians(ap / 2)); return {"p" + x: (w, 0.0), "q" + x: (w + 3.0, 0.0), "r" + x: (w + 1.5, h_)}
Z = {**iso(40, "₁", 0.0), **iso(70, "₂", 4.6), **iso(40, "₃", 9.2)}
keep(draw("ex-cases", "Three isosceles triangles with an angle of 70 degrees, showing the angle x in each", "From the left: $x=70$, $x=55$ and $x=40$.", Z, given="p₁-q₁-r₁-p₁ p₂-q₂-r₂-p₂ p₃-q₃-r₃-p₃", ticks="p₁-r₁ q₁-r₁ p₂-r₂ q₂-r₂ p₃-r₃ q₃-r₃", names={"p₁": "70°", "q₁": "x", "r₁": "", "p₂": "", "q₂": "x", "r₂": "70°", "p₃": "70°", "q₃": "", "r₃": "x"}, at={"p₁": -90, "q₁": -90, "q₂": -90, "r₂": 90, "p₃": -90, "r₃": 90}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
T = {"B": O, "C": (3.0, 0.0)}; T["A"] = meet(T["B"], deg(60), T["C"], add(T["C"], deg(130))); assert near(angle_at(T["A"], T["B"], T["C"]), 70)
Z = {**cp_("p", T), **cp_("q", T, 1.7, 5.0)}
keep(draw("c-open", "A small and a large triangle, both with angles 50, 60 and 70 degrees", "Both triangles have the angles of (A).", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), ang="qB:qC-qA qC:qA-qB*2 qA:qB-qC*3 pB:pC-pA pC:pA-pB*2 pA:pB-pC*3", rad=16, hide=" ".join(Z)))
T1, T2 = tri(11, 6, 6), tri(1, 11, 11); Z = {**cp_("p", T1), **cp_("q", T2, 1.0, 14.5)}
keep(draw("ex-iso23", "The isosceles triangles with sides 6, 6, 11 and 11, 11, 1", "The two extremes, with legs $6$ and legs $11$.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), lens=ol_("p", "AB=6 BC=11 CA=6") + "; " + ol_("q", "AB=11 BC=1 CA=11"), hide=" ".join(Z)))
T1, T2 = tri(1, 3, 3), tri(3, 2, 2); Z = {**cp_("p", T1), **cp_("q", T2, 1.0, 3.0)}
keep(draw("p-amc03", "The triangles with sides 3, 3, 1 and 3, 2, 2", "The only two triangles.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), lens=ol_("p", "AB=3 BC=1 CA=3") + "; " + ol_("q", "AB=2 BC=3 CA=2"), hide=" ".join(Z)))
Z = tri(21, 15, 7)
keep(draw("p-amc06", "The triangle with sides 7, 15 and 21", "The two shorter sides are together only $1$ longer than the longest.", Z, given="ABCA", lens="AB!=7; CA!=15; BC!=21", hide="A B C"))
T = {"A": O, "B": (1.0, 0.0), "C": (.5, s / 2)}; Z = {**cp_("p", T), **cp_("q", T, 2.0, 2.0)}
keep(draw("p-ahsme99", "Equilateral triangles with sides 1 and 2", "The angles are all $60^\\circ$, but the triangles are not congruent.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), lens="pA-pB!=1; qA-qB!=2", hide=" ".join(Z)))
Z = {"C": O, "A": (4.0, 0.0), "B": (0.0, 3.0), "I": (1.0, 1.0)}; assert near(pdist(Z["I"], Z["A"], Z["B"]), 1); Z["X"] = (5.2, 0.0); Z["Y"] = (0.0, 3.9)
keep(draw("p-ahsme56", "A right angle at C with a circle touching both arms and the tangent from A to the circle, meeting the other arm at B", "Case (D): from $A$ only one other line touches the circle.", Z, given="CX CY", key="AB", circ=[("I", 1, "key2")], right="C:AB", names={"I": ""}, hide="X Y", at={"A": -90, "B": 180}))
A_, D_ = O, (12.0, 0.0); B_ = mul(deg(38), 4); C_ = max(circle_circle(B_, 5, D_, 5), key=lambda p: p[1]); Z = {"A": A_, "B": B_, "C": C_, "D": D_}
keep(draw("r-amc23", "A quadrilateral with sides 12, 4, 5 and 5", "The side $12$ is shorter than the way around, $4+5+5=14$.", Z, given="ABCD", key="AD", lens="BA!=4; CB!=5; DC!=5; AD!=12", hide="A B C D"))
# ---- end of the figure pass ----
done()
