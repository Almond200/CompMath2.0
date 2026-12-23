#!/usr/bin/env python3
"""Figures for geometry-2/G2.1 (Polygons), drawn with figlib from exact coordinates. Each figure asserts
the relation it illustrates. Output: js/data/curriculum/geometry-2/g2.01-figures.js.

usage: python3 tools/curriculum/figures/g2_01.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "geometry-2/G2.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/geometry-2/g2.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def reg(n, r=1.0, start=90.0, c=(0.0, 0.0)): return [add(c, mul(deg(start + 360.0 * k / n), r)) for k in range(n)]
def polygon(f, pts, role="given"):
    for i in range(len(pts)): f.seg(pts[i], pts[(i + 1) % len(pts)], role)
def area(pts): return abs(sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[i][1] * pts[(i + 1) % len(pts)][0] for i in range(len(pts)))) / 2
def inter(p1, p2, p3, p4):
    d1, d2 = sub(p2, p1), sub(p4, p3); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den
    return pt(p1, d1, t)

# The center of a regular pentagon: circumradius to a vertex, apothem to the midpoint of a side.
P5 = reg(5, 4.0, 90); O = (0.0, 0.0); M = lerp(P5[2], P5[3], .5)
R_, a_ = dist(O, P5[2]), dist(O, M); s_ = dist(P5[2], P5[3])
assert close(R_ ** 2, a_ ** 2 + (s_ / 2) ** 2)
f = Fig("center", "A regular pentagon with its center O, a circumradius OC to a vertex and the apothem OM to the midpoint of side CD, at a right angle",
        "The center $O$ is equally far from the vertices ($R=OC$) and from the sides ($a=OM$). The right triangle $OMC$ gives $R^2=a^2+\\left(\\frac s2\\right)^2$.",
        (-5.2, 5.2, -4.6, 5.2), width=360)
f.circle(O, R_, "aux"); polygon(f, P5)
for X_ in P5:
    if X_ is not P5[2]: f.seg(O, X_, "aux")
f.seg(O, P5[2], "key"); f.seg(O, M, "key2"); f.right(M, O, P5[3], 9)
for X_, n in zip(P5, "ABCDE"): f.point(X_, n, O)
f.point(O, "O", at=150); f.point(M, "M", at=-90)
f.length(O, P5[2], "R", side=-1, italic=True); f.length(O, M, "a", side=1, italic=True)
keep(f)

# The regular hexagon as six equilateral triangles, with the triangular grid through the center.
H = reg(6, 4.0, 0)
assert all(close(dist(H[i], H[(i + 1) % 6]), 4.0) for i in range(6)) and close(area(H), 1.5 * math.sqrt(3) * 16)
f = Fig("hexagon", "A regular hexagon divided into six equilateral triangles by segments from its center, and the short diagonal AC drawn",
        "Six equilateral triangles of side $s$ meet at the center, so $R=s$. The short diagonal $AC$ has length $\\sqrt3\\,s$; opposite sides are $\\sqrt3\\,s$ apart.",
        (-5.2, 5.2, -4.6, 4.8), width=360)
polygon(f, H)
for X_ in H: f.seg(O, X_, "aux")
f.seg(H[0], H[2], "key")
for X_, n in zip(H, "ABCDEF"): f.point(X_, n, O)
f.point(O, "O", at=-90)
keep(f)

# Triangles sharing an angle: D on AB, E on AC (left), and E on the extension of CA beyond A (right).
A, B, C = (0.0, 0.0), (5.2, 0.0), (1.6, 3.6)
D, E = lerp(A, B, .55), lerp(A, C, .6)
A2 = (8.4, 0.0); B2 = add(A2, (5.2, 0.0)); C2 = add(A2, (1.6, 3.6)); D2 = lerp(A2, B2, .6); E2 = lerp(A2, C2, -.55)
for (a, b, c, dd, ee) in ((A, B, C, D, E), (A2, B2, C2, D2, E2)):
    ratio = area([a, dd, ee]) / area([a, b, c]); assert close(ratio, abs(dist(a, dd) / dist(a, b)) * dist(a, ee) / dist(a, c))
f = Fig("shared", "Two triangles ABC, each with a smaller triangle ADE sharing the vertex A; on the right, E lies on the extension of CA beyond A",
        "Left: $D$ on $AB$, $E$ on $AC$. Right: $E$ on the ray opposite to $AC$, so the angle at $A$ is supplementary. In both, $\\frac{[ADE]}{[ABC]}=\\frac{AD\\cdot AE}{AB\\cdot AC}$.",
        (-0.8, 14.4, -2.8, 4.4), width=540)
for (a, b, c, dd, ee) in ((A, B, C, D, E), (A2, B2, C2, D2, E2)):
    f.poly([a, dd, ee], "ff"); polygon(f, [a, b, c]); f.seg(dd, ee, "key")
f.seg(A2, E2, "aux")
for X_, n, at in ((A, "A", 210), (B, "B", -30), (C, "C", 90), (D, "D", -90), (E, "E", 150)): f.point(X_, n, at=at)
for X_, n, at in ((A2, "A", 120), (B2, "B", -30), (C2, "C", 90), (D2, "D", -90), (E2, "E", 210)): f.point(X_, n, at=at)
keep(f)

# The dodecagon: a central hexagon, six squares on its sides and six equilateral triangles in the gaps.
s = 2.0; Hx = reg(6, s, 0)
outer = []
for i in range(6):
    a, b = Hx[i], Hx[(i + 1) % 6]; u = unit(perp(sub(b, a)))
    if dot(u, lerp(a, b, .5)) < 0: u = mul(u, -1)
    outer += [add(a, mul(u, s)), add(b, mul(u, s))]
assert all(close(dist(outer[i], outer[(i + 1) % 12]), s) for i in range(12))
assert close(area(outer), (6 + 3 * math.sqrt(3)) * s * s)
f = Fig("dodecagon", "A regular dodecagon cut into a central regular hexagon, six squares on the hexagon's sides and six equilateral triangles between the squares",
        "A regular dodecagon of side $s$: a hexagon, six squares and six equilateral triangles, all of side $s$. Its area is $(6+3\\sqrt3)s^2$.",
        (-4.6, 4.6, -4.6, 4.6), width=360)
for i in range(6):
    a, b = Hx[i], Hx[(i + 1) % 6]; f.poly([a, b, outer[2 * i + 1], outer[2 * i]], "ff")
polygon(f, outer); polygon(f, Hx, "key")
for i in range(6): f.seg(Hx[i], outer[2 * i], "aux"); f.seg(Hx[(i + 1) % 6], outer[2 * i + 1], "aux")
keep(f)

# The octagon as a square with four isosceles right corners removed.
s = 2.0; L = s * (1 + math.sqrt(2)); c = s / math.sqrt(2)
oct_ = [(c, 0), (c + s, 0), (L, c), (L, c + s), (c + s, L), (c, L), (0, c + s), (0, c)]
assert all(close(dist(oct_[i], oct_[(i + 1) % 8]), s) for i in range(8)) and close(area(oct_), 2 * (1 + math.sqrt(2)) * s * s)
f = Fig("octagon", "A regular octagon inside a square, the four corners of the square cut off as isosceles right triangles",
        "Extending alternate sides of a regular octagon of side $s$ gives a square of side $(1+\\sqrt2)s$; each corner is an isosceles right triangle with hypotenuse $s$. The middle diagonal $BE$ runs straight across the square, so $BE=(1+\\sqrt2)s$.",
        (-1.4, 6.2, -1.4, 6.2), width=340)
sq = [(0, 0), (L, 0), (L, L), (0, L)]
for corner, i in zip(sq, (7, 1, 3, 5)): f.poly([oct_[i], corner, oct_[(i + 1) % 8]], "ff2")
polygon(f, sq, "aux"); polygon(f, oct_)
f.length(oct_[0], oct_[1], "s", side=-1, italic=True); f.length((0, 0), oct_[0], "s/√2", side=-1, italic=True)
f.seg(oct_[1], oct_[4], "key")
assert close(dist(oct_[1], oct_[4]), L)                                    # the middle diagonal BE is the distance across
for X_, n in zip(oct_, "ABCDEFGH"): f.point(X_, n, (L / 2, L / 2))
keep(f)

# The pentagon: diagonals AC and BE cross at P; triangle ABP is similar to EAB, and EP = EA.
Q = reg(5, 4.0, 90); A_, E_, D_, C_, B_ = Q[0], Q[1], Q[2], Q[3], Q[4]       # A at the top; B, C, D, E clockwise
P = inter(A_, C_, B_, E_); s5, d5 = dist(A_, B_), dist(A_, C_)
assert close(d5 / s5, (1 + math.sqrt(5)) / 2) and close(dist(E_, P), s5) and close(dist(B_, P), s5 * s5 / d5)
f = Fig("pentagon", "A regular pentagon ABCDE with diagonals AC and BE crossing at P; triangle ABP is shaded",
        "$\\triangle ABP\\sim\\triangle EAB$ (angles $36^\\circ,36^\\circ,108^\\circ$) and $EP=EA$, which give $\\frac{BE}{AB}=\\varphi$.",
        (-5.0, 5.0, -4.4, 5.0), width=360)
f.poly([A_, B_, P], "ff"); polygon(f, [A_, B_, C_, D_, E_]); f.seg(A_, C_, "key"); f.seg(B_, E_, "key2")
for X_, n in ((A_, "A"), (B_, "B"), (C_, "C"), (D_, "D"), (E_, "E")): f.point(X_, n, O)
f.point(P, "P", at=-60)
keep(f)

# An equiangular hexagon (sides 3, 1, 2, 2, 2, 1) and the equilateral triangle from three alternate sides.
def equi_hexagon(sides):
    pts = [(0.0, 0.0)]
    for i, Lh in enumerate(sides): pts.append(add(pts[-1], mul(deg(60 * i), Lh)))
    assert close(pts[-1][0], 0) and close(pts[-1][1], 0)
    hexe = pts[:6]
    T1 = inter(hexe[0], hexe[1], hexe[2], hexe[3]); T2 = inter(hexe[2], hexe[3], hexe[4], hexe[5]); T3 = inter(hexe[4], hexe[5], hexe[0], hexe[1])
    return hexe, (T1, T2, T3)
sides = [3, 1, 2, 2, 2, 1]; hexe, (T1, T2, T3) = equi_hexagon(sides)
assert all(close(dist(p, q), 5) for p, q in ((T1, T2), (T2, T3), (T3, T1)))
Gc = ((T1[0] + T2[0] + T3[0]) / 3, (T1[1] + T2[1] + T3[1]) / 3)
f = Fig("equiangular", "An equiangular hexagon with sides a1 to a6 whose alternate sides a1, a3, a5 are extended to form an equilateral triangle; the three cut-off corners are equilateral",
        "All angles $120^\\circ$. Extending the sides $a_1,a_3,a_5$ gives an equilateral triangle; the shaded corners are equilateral with sides $a_2,a_4,a_6$, so each side of the big triangle is a sum such as $a_6+a_1+a_2$.",
        (-1.3, 4.3, -0.6, 4.7), width=380)
for tri in ([hexe[1], T1, hexe[2]], [hexe[3], T2, hexe[4]], [hexe[5], T3, hexe[0]]): f.poly(tri, "ff2")
polygon(f, [T1, T2, T3], "aux"); polygon(f, hexe, "key")
for i in range(6): f.length(hexe[i], hexe[(i + 1) % 6], "a" + "₁₂₃₄₅₆"[i], side=1, italic=True)
keep(f)

# 1999 AHSME 23: sides 1, 4, 2, 4 given; closure gives 1 and 5; the triangle from AB, CD, EF has side 10.
sides = [1, 4, 2, 4, 1, 5]; hexe, (T1, T2, T3) = equi_hexagon(sides)
assert all(close(dist(p, q), 10) for p, q in ((T1, T2), (T2, T3), (T3, T1)))
assert close(area(hexe), 43 * math.sqrt(3) / 4)
Gc = ((T1[0] + T2[0] + T3[0]) / 3, (T1[1] + T2[1] + T3[1]) / 3)
f = Fig("ahsme99", "The equiangular hexagon ABCDEF with sides 1, 4, 2, 4, 1, 5 inside the equilateral triangle of side 10 formed by the lines AB, CD and EF",
        "The lines $AB$, $CD$, $EF$ form an equilateral triangle of side $10$; the corners cut off have sides $4$, $4$ and $5$.",
        (-7.0, 6.0, -1.6, 9.6), width=460)
for tri in ([hexe[1], T1, hexe[2]], [hexe[3], T2, hexe[4]], [hexe[5], T3, hexe[0]]): f.poly(tri, "ff2")
polygon(f, [T1, T2, T3], "aux"); polygon(f, hexe, "key")
for X_, n in zip(hexe, "ABCDEF"): f.point(X_, n, Gc)
for i in range(6): f.length(hexe[i], hexe[(i + 1) % 6], str(sides[i]), side=-1)
keep(f)

# The regular hexagon of side 4: a central triangle is equilateral, and the apothem is its height.
H4 = reg(6, 4.0, 0); M4 = lerp(H4[0], H4[1], .5)
assert close(dist(O, M4), 2 * math.sqrt(3)) and close(dist(O, H4[0]), 4)
f = Fig("hex4", "A regular hexagon of side 4 with its center O; one central triangle is shaded, with the circumradius and the apothem marked",
        "The central triangle $OAB$ is equilateral, so $R=4$; the apothem $OM$ is its height.",
        (-5.0, 5.0, -4.6, 4.6), width=320)
f.poly([O, H4[0], H4[1]], "ff"); polygon(f, H4)
for X_ in H4: f.seg(O, X_, "aux")
f.seg(O, H4[0], "key"); f.seg(O, M4, "key2"); f.right(M4, O, H4[1], 9)
f.point(O, "O", at=200); f.point(H4[0], "A", O); f.point(H4[1], "B", O); f.point(M4, "M", O)
f.length(O, H4[0], "R", side=-1, italic=True); f.length(O, M4, "a", side=1, italic=True); f.length(H4[3], H4[4], "4", side=1)
keep(f)

# 2023 HMMT February Geometry 1: P inside ABCD; its distances to BC and AD add up to half the width.
Hh = reg(6, 1.0, 180)            # A at the left, then B, C, D, E, F counterclockwise: BC is the bottom side
A6, B6, C6, D6, E6, F6 = Hh
w = math.sqrt(3) / 2; h1 = 40 / 63 * w; h2 = 23 / 63 * w
Pp = (-0.3, B6[1] + h1)
assert close(dist(foot(Pp, B6, C6), Pp), h1) and close(dist(foot(Pp, A6, D6), Pp), h2) and close(h1 + h2, w)
assert close(0.5 * h1 / (1.0 * h2), 20 / 23)                    # [PBC] : [PAD] = (s h1 / 2) : (s h2) with AD = 2s
f = Fig("hmmt23f", "A regular hexagon ABCDEF with a point P inside ABCD; the perpendiculars from P to BC and to the long diagonal AD are marked h1 and h2",
        "$BC\\parallel AD$, at distance half the hexagon's width: $h_1+h_2=\\frac{\\sqrt3}2s$, wherever $P$ is.",
        (-1.3, 1.3, -1.15, 1.15), width=400)
f.poly([Pp, B6, C6], "ff"); f.poly([Pp, A6, D6], "ff2"); polygon(f, Hh); f.seg(A6, D6, "given")
for X_ in (B6, C6): f.seg(Pp, X_, "given")
for X_ in (A6, D6): f.seg(Pp, X_, "given")
F1_, F2_ = foot(Pp, B6, C6), foot(Pp, A6, D6)
f.seg(Pp, F1_, "key"); f.seg(Pp, F2_, "key2"); f.right(F1_, Pp, C6, 9); f.right(F2_, Pp, D6, 9)
for X_, n in zip(Hh, "ABCDEF"): f.point(X_, n, O)
f.point(Pp, "P", at=150)
f.length(Pp, F1_, "h₁", side=-1, italic=True); f.length(Pp, F2_, "h₂", side=-1, italic=True)
keep(f)

# 2023 HMMT November General 2: the angle at P7 stands on the arc from P8 round to P1 (not to scale).
n_ = 20; Pn = reg(n_, 4.0, 90)
arcpts = [add(O, mul(deg(90 + 360.0 * k / (8 * n_)), 4.0)) for k in range(7 * 8, 8 * n_ + 1)]   # from P8 to P1 (= P_{n+1})
f = Fig("arc", "Part of a regular polygon on its circumcircle: the inscribed angle at P7 between P1 and P8 stands on the long arc from P8 round to P1",
        "Not to scale (a $20$-gon). $\\angle P_1P_7P_8$ is inscribed in the circumcircle and stands on the arc from $P_8$ round to $P_1$ that avoids $P_7$; that arc has $n-7$ sides.",
        (-5.2, 5.2, -5.2, 5.2), width=320)
f.circle(O, 4.0, "aux"); polygon(f, Pn); f.curve(arcpts, "key")
f.seg(Pn[6], Pn[0], "key2"); f.seg(Pn[6], Pn[7], "key2"); f.angle(Pn[6], Pn[0], Pn[7], 1, 20, "key2")
for k, n in ((0, "P₁"), (6, "P₇"), (7, "P₈")): f.point(Pn[k], n, O)
keep(f)

# 1962 AHSME 18: twelve central triangles with sides r, r and 30 degrees; the height to one side is r/2.
D12 = reg(12, 4.0, 0); Ft = foot(D12[1], O, D12[0])
assert close(dist(D12[1], Ft), 2.0) and close(area(D12), 3 * 16)
f = Fig("dodec-circle", "A regular dodecagon inscribed in a circle of radius r; one central triangle is shaded and its height from a vertex to the radius is r/2",
        "The central triangle $OAB$ has sides $r$, $r$ and a $30^\\circ$ angle at $O$; its height $BH$ to $OA$ is $\\frac r2$.",
        (-5.2, 5.2, -5.2, 5.2), width=320)
f.circle(O, 4.0, "aux"); f.poly([O, D12[0], D12[1]], "ff"); polygon(f, D12)
f.seg(O, D12[0], "given"); f.seg(O, D12[1], "given"); f.seg(D12[1], Ft, "key"); f.right(Ft, O, D12[1], 8)
f.angle(O, D12[0], D12[1], 1, 30)
f.point(O, "O", at=180); f.point(D12[0], "A", O); f.point(D12[1], "B", O); f.point(Ft, "H", at=-90)
f.length(O, D12[1], "r", side=1, italic=True); f.length(D12[1], Ft, "r/2", side=-1, italic=True)
keep(f)

# Cutting a diagonal: in the pentagon of side 1, AC and AD cut BE into 1/phi, 1/phi^2, 1/phi.
Q = reg(5, 1 / (2 * math.sin(math.pi / 5)), 90); A_, E_, D_, C_, B_ = Q[0], Q[1], Q[2], Q[3], Q[4]
phi = (1 + math.sqrt(5)) / 2
Pq = inter(A_, C_, B_, E_); Qq = inter(A_, D_, B_, E_)
assert close(dist(A_, B_), 1) and close(dist(B_, Pq), 1 / phi) and close(dist(Pq, Qq), 1 / phi ** 2) and close(dist(Qq, E_), 1 / phi)
f = Fig("pentagram", "A regular pentagon ABCDE of side 1; the diagonals AC and AD cross the diagonal BE at P and Q, cutting it into three pieces",
        "$AC$ and $AD$ cut $BE=\\varphi$ into $BP=\\frac1\\varphi$, $PQ=\\frac1{\\varphi^2}$ and $QE=\\frac1\\varphi$.",
        (-1.1, 1.1, -1.0, 1.1), width=360)
polygon(f, [A_, B_, C_, D_, E_]); f.seg(A_, C_, "given"); f.seg(A_, D_, "given"); f.seg(B_, E_, "aux")
f.seg(B_, Pq, "key"); f.seg(Pq, Qq, "key2"); f.seg(Qq, E_, "key")
for X_, n in ((A_, "A"), (B_, "B"), (C_, "C"), (D_, "D"), (E_, "E")): f.point(X_, n, O)
f.point(Pq, "P", at=60); f.point(Qq, "Q", at=120)
f.length(B_, Pq, "1/φ", side=-1); f.length(Qq, E_, "1/φ", side=-1); f.length(Pq, Qq, "1/φ²", side=-1)
keep(f)

# Lines and regions: four lines in general position (11 regions), and three concurrent plus one (10).
def clip_line(p, u, box):
    x0, x1, y0, y1 = box; ts = []
    for (k, lo, hi) in ((0, x0, x1), (1, y0, y1)):
        if abs(u[k]) > EPS:
            for b in (lo, hi):
                t = (b - p[k]) / u[k]; q = pt(p, u, t)
                if lo - 1e-9 <= q[k] <= hi + 1e-9 and box[2 * (1 - k)] - 1e-9 <= q[1 - k] <= box[2 * (1 - k) + 1] + 1e-9: ts.append(t)
    return pt(p, u, min(ts)), pt(p, u, max(ts))
gen = [((0, 0.3), deg(8)), ((0, 0), deg(68)), ((0.6, 0), deg(122)), ((0, -1.1), deg(160))]
conc = [((0, 0), deg(10)), ((0, 0), deg(70)), ((0, 0), deg(130)), ((0, -1.3), deg(165))]
def crossings(ls):
    out = []
    for i in range(len(ls)):
        for j in range(i + 1, len(ls)):
            (p1, u1), (p2, u2) = ls[i], ls[j]; out.append(inter(p1, add(p1, u1), p2, add(p2, u2)))
    return out
def distinct(ps):
    out = []
    for q in ps:
        if all(dist(q, r) > 1e-6 for r in out): out.append(q)
    return out
assert len(distinct(crossings(gen))) == 6 and len(distinct(crossings(conc))) == 4
f = Fig("lines", "Left: four lines in general position, with six crossing points. Right: four lines of which three pass through one point, with four crossing points",
        "Left: general position, $6$ crossings and $11$ regions. Right: three lines through one point, $4$ crossings and $10$ regions.",
        (-2.8, 8.8, -2.6, 2.6), width=460)
boxL = (-2.6, 2.6, -2.4, 2.4); boxR = (-2.6, 2.6, -2.4, 2.4)
for (p_, u_) in gen:
    a_, b_ = clip_line(p_, u_, boxL); f.seg(a_, b_, "given")
for q in distinct(crossings(gen)): f.dot(q)
for (p_, u_) in conc:
    a_, b_ = clip_line(p_, u_, boxR); f.seg(add(a_, (6.0, 0)), add(b_, (6.0, 0)), "given")
for q in distinct(crossings(conc)): f.dot(add(q, (6.0, 0)))
f.dot((6.0, 0), 5.0)
keep(f)

# 2009 PUMaC A G4: the midpoint Z of OA is 1/2 from O, P and Q, so the angle at P is half of angle OZQ = 60.
q18 = reg(18, 4.0, 90); A9, B9, C9, D9 = q18[17], q18[0], q18[1], q18[2]     # consecutive, counterclockwise
P9 = lerp(A9, C9, .5); Q9 = lerp(D9, O, .5); Z9 = lerp(O, A9, .5)
assert all(close(dist(Z9, X_), 2.0) for X_ in (O, P9, Q9)) and close(dist(O, Q9), 2.0)
def angle_at(v, a, b): u1, u2 = unit(sub(a, v)), unit(sub(b, v)); return math.degrees(math.acos(max(-1, min(1, dot(u1, u2)))))
assert abs(angle_at(P9, O, Q9) - 30) < 1e-9 and abs(angle_at(Z9, O, Q9) - 60) < 1e-9
f = Fig("pumac09", "Four consecutive vertices A, B, C, D of a regular 18-gon with center O; P is the midpoint of AC, Q of DO, and the circle centered at the midpoint Z of OA passes through O, P and Q",
        "Dashed: the circle centered at $Z$, the midpoint of $OA$, through $O$, $P$ and $Q$. $\\angle OPQ$ is half the central angle $\\angle OZQ$.",
        (-4.2, 3.2, -1.0, 4.6), width=360)
f.circle(Z9, 2.0, "aux")
for k in range(16, 21): f.seg(q18[k % 18], q18[(k + 1) % 18], "given")
f.seg(O, A9, "given"); f.seg(O, D9, "given"); f.seg(A9, C9, "given"); f.seg(O, B9, "given")
f.seg(P9, O, "key"); f.seg(P9, Q9, "key"); f.seg(Z9, O, "key2"); f.seg(Z9, Q9, "key2")
f.angle(P9, O, Q9, 1, 22); f.angle(Z9, O, Q9, 2, 18, "key2")
for X_, n in ((A9, "A"), (B9, "B"), (C9, "C"), (D9, "D")): f.point(X_, n, O)
f.point(O, "O", at=200); f.point(P9, "P", at=-30); f.point(Q9, "Q", at=150); f.point(Z9, "Z", at=-90)
keep(f)

# 2008 PUMaC A G3: the line AF is at distance ON from the center; the right triangles ONA and AMO are congruent, so ON = AM = s/2.
D12 = reg(12, 4.0, 90); A12, B12, F12 = D12[0], D12[11], D12[7]          # clockwise lettering: A, B, ..., F five steps on
N12 = foot(O, A12, F12); M12 = lerp(A12, B12, .5)
assert close(dist(O, N12), dist(A12, M12))
lines = [(D12[i], D12[(i + 5) % 12]) for i in range(12)]
inner = [inter(*lines[i], *lines[(i + 1) % 12]) for i in range(12)]
assert close(area(inner) / area(D12), 7 - 4 * math.sqrt(3))
f = Fig("pumac08", "A regular dodecagon with center O, its vertex A, the next vertex B and the vertex F five steps on; the foot N of the perpendicular from O to AF and the midpoint M of AB",
        "The right triangles $ONA$ and $AMO$ share the hypotenuse $OA$, and $\\angle OAN=\\angle AOM=15^\\circ$; so $ON=AM=\\frac s2$. Shaded: the inner dodecagon.",
        (-5.0, 5.0, -5.0, 5.0), width=360)
f.poly(inner, "ff2"); polygon(f, D12)
f.seg(A12, F12, "given"); f.seg(O, A12, "given")
f.seg(O, N12, "key"); f.seg(A12, M12, "key"); f.seg(O, M12, "key2")
f.right(N12, O, F12, 8); f.right(M12, O, B12, 8)
f.point(O, "O", at=-90); f.point(A12, "A", O); f.point(B12, "B", O); f.point(F12, "F", O)
f.point(N12, "N", at=200); f.point(M12, "M", O)
keep(f)

# 2022 HMMT November General 6: DA = DF = DN, so the circle through A, F, N is centered at D.
Bh, Ch = (0.0, 0.0), (1.0, 0.0); Ah = (0.5, math.sqrt(3) / 2); Eh, Dh = (0.0, -1.0), (1.0, -1.0)
dd = [Dh, Eh]
for _ in range(10):
    a_, b_ = dd[-2], dd[-1]; u_ = sub(b_, a_); c30, s30 = math.cos(math.pi / 6), math.sin(math.pi / 6)
    dd.append(add(b_, (u_[0] * c30 - u_[1] * s30, u_[0] * s30 + u_[1] * c30)))
assert close(dist(dd[-1], dd[0]), 1) and sum(p_[1] for p_ in dd) / 12 < -1
Fh, Nh, Oh = dd[2], dd[10], dd[11]
assert all(close(dist(Dh, X_) ** 2, 2 + math.sqrt(3)) for X_ in (Ah, Fh, Nh))
rr = math.sqrt(2 + math.sqrt(3))
f = Fig("hmmt22", "Equilateral triangle ABC on top of square BCDE, with a regular dodecagon DEF...NO below DE; the circle centered at D passes through A, F and N",
        "Dashed: the circle centered at $D$ through $A$, $F$ and $N$. The three isosceles triangles $ACD$, $FED$ and $NOD$ have legs $1$ and apex angle $150^\\circ$.",
        (-2.6, 3.4, -4.4, 2.0), width=360, crop=False)
f.circle(Dh, rr, "aux"); polygon(f, [Ah, Bh, Ch]); polygon(f, [Bh, Ch, Dh, Eh]); polygon(f, dd)
f.poly([Ah, Ch, Dh], "ff"); f.poly([Fh, Eh, Dh], "ff"); f.poly([Nh, Oh, Dh], "ff")
for X_ in (Ah, Fh, Nh): f.seg(Dh, X_, "key")
for X_, n, at in ((Ah, "A", 90), (Bh, "B", 150), (Ch, "C", 30), (Dh, "D", 20), (Eh, "E", 160), (Fh, "F", 180), (Nh, "N", 0), (Oh, "O", 0)): f.point(X_, n, at=at)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def named(pts, names): return dict(zip(names, pts))
H = named(ngon(6, 1, 120), "ABCDEF"); H["O"] = (0.0, 0.0)          # A at the upper left, then counterclockwise
hexg = "ABCDEFA"
a_ = math.sqrt(3) / 2
keep(draw("p-utah11", "A regular hexagon with its inscribed and circumscribed circles", "The inscribed circle has radius $OM$, the apothem. The circumscribed circle has radius $OC$.",
          {**H, "M": mid(H["C"], H["D"])}, given=hexg, key="OC", key2="OM", circ=[("O", 1, "given"), ("O", a_, "given")], hide="ABDEF", at={"O": 90, "M": 200}))
assert near(polyarea([H[x] for x in "ACE"]) * 2, polyarea([H[x] for x in "ABCDEF"]))
star = {f"~{i}": meet(H["ACE"[i // 2]], H["CEA"[i // 2]], H["BDF"[j // 2]], H["DFB"[j // 2]]) for i, j in ()}
X6 = [meet(H[p], H[q], H[r], H[s]) for p, q, r, s in ("ACBF", "ACBD", "CEBD", "CEDF", "EADF", "EABF")]
assert near(polyarea(X6) * 3, polyarea([H[x] for x in "ABCDEF"]))
keep(draw("p-bmt15", "A regular hexagon with triangles ACE and BDF, whose overlap is a smaller regular hexagon", "The overlap (shaded) is $6$ of the $9$ small triangles in $ACE$.",
          {**H, **{f"{k}": p for k, p in zip("uvwxyz", X6)}}, given=hexg, key="ACEA", key2="BDFB", aux="ux vy wz", fill="uvwxyz", hide="Ouvwxyz"))
P_ = {**H, "P": meet(H["A"], H["C"], H["O"], H["B"])}
assert near(polyarea([P_[x] for x in "OPCD"]), 3 * math.sqrt(3) / 8)
keep(draw("p-bmt14", "A regular hexagon with center O; AC and OB meet at P, and quadrilateral OPCD is shaded", "The quadrilateral $OPCD$ is triangle $OPC$ and the equilateral triangle $OCD$.",
          P_, given=hexg, key="OPCDO", aux="OC AP PB OA", fill="OPCD", at={"O": 0, "P": 80}))
T = tri(13, 12, 11); T["D"] = lerp(T["A"], T["B"], 1 / 3); T["E"] = mid(T["A"], T["C"])
keep(draw("c-shared", "Triangle ABC with D on AB and E on AC; triangle ADE is shaded", "$AD$ is a third of $AB$, and $AE$ is half of $AC$.", T, given="ABCA", key="DE", fill="ADE"))
T = tri(13, 12, 11); T["E"] = mid(T["A"], T["C"]); T["D"] = lerp(T["B"], T["A"], .3)
keep(draw("p-lehigh14b", "Triangle ABC with median BE and D on AB; triangle BED is shaded", "The median $BE$ halves the area. $BD$ is $\\frac3{10}$ of $BA$.", T, given="ABCA", key="BE", key2="ED", fill="BED"))
T = tri(3.2, 3.6, 3.6); u = unit(sub(T["C"], T["A"])); T["D"] = pt(T["A"], unit(sub(T["B"], T["A"])), 1.2); T["E"] = pt(T["A"], u, 10.8)
keep(draw("p-ahsme59", "Isosceles triangle ABC with D on AB and E on ray AC beyond C; triangle AED is shaded", "Triangles $AED$ and $ABC$ share the angle at $A$.", T, given="ABCA", key="DE", aux="CE", fill="AED", lens="AD=1.2", at={"A": 90, "C": 30, "D": 180}))
D12 = ngon(12, 1, 75); s_ = dist(D12[0], D12[1])
def apex(p, q, out):
    m = mid(p, q); return add(m, mul(unit(m), out * s_ * math.sqrt(3) / 2))
Bq = [apex(D12[i], D12[(i + 1) % 12], 1) for i in range(12)]; Cq = [apex(D12[i], D12[(i + 1) % 12], -1) for i in range(12)]
assert near((norm(Bq[0]) / norm(Cq[0])) ** 2, 4 + 2 * math.sqrt(3))
pp = {**{f"a{i}": D12[i] for i in range(12)}, **{f"b{i}": Bq[i] for i in range(12)}, **{f"c{i}": Cq[i] for i in range(12)}}
ring = lambda k: "-".join(f"{k}{i % 12}" for i in range(13))
keep(draw("p-smt23g", "A regular dodecagon with an equilateral triangle built outward and one built inward on each side; the outer tips form one dodecagon and the inner tips another",
          "On each side of the middle dodecagon stand two equilateral triangles. Their tips form the two dodecagons to compare.", pp, given=ring("a"), key=ring("b"), key2=ring("c"),
          aux=" ".join(f"a{i}-b{i}-a{(i + 1) % 12}-c{i}-a{i}" for i in range(12)), hide=" ".join(pp), width=320))
O8 = named(ngon(8, 1, 112.5), "ABCDEFGH")
assert near(polyarea([O8[x] for x in "ACEG"]) / polyarea([O8[x] for x in "ABCDEFGH"]), math.sqrt(2) / 2)
keep(draw("p-amc20", "A regular octagon with the square ACEG formed by every other vertex", "The square $ACEG$ has diagonal $2R$. The octagon is $8$ triangles like $OAB$.", {**O8, "O": (0.0, 0.0)}, given="ABCDEFGHA", key="ACEGA", aux="OA OB AE", fill="ACEG", fill2="OAB", at={"O": 0}))
Oc = named(ngon(8, 1, 247.5), "ABCDEFGH"); Oc["P"] = rot(Oc["B"], Oc["A"], 60)
assert near(angle_at(Oc["P"], Oc["A"], Oc["C"]), 112.5)
keep(draw("p-lehigh09", "A regular octagon with an equilateral triangle ABP inside on side AB, and segment PC", "$BP=BA=BC$, so triangle $PBC$ is isosceles.", Oc, given="ABCDEFGHA", key="ABPA", key2="PC", ticks="AB BC BP", at={"P": 90}))
P5a = named(ngon(5, 1, 90), "AEDCB"); tips = [meet(P5a["ABCDE"[i]], P5a["ABCDE"[(i + 1) % 5]], P5a["ABCDE"[(i + 2) % 5]], P5a["ABCDE"[(i + 3) % 5]]) for i in range(5)]
f5 = {**P5a, **{f"t{i}": tips[i] for i in range(5)}}
keep(draw("p-amc13", "A pentagon ABCDE and the five-pointed star formed by extending its sides", "Each tip stands on a side of the pentagon, with base angles $72^\\circ$.", f5, given="ABCDEA", key="B-t0-C C-t1-D D-t2-E E-t3-A A-t4-B", fill="B-t0-C",
          ang="B:C-t0 C:B-t0", hide="t0 t1 t2 t3 t4"))
P5b = named(ngon(5, 1, 90), "AEDCB"); lo, hi = 0.0, 1.0
for _ in range(80):
    m = (lo + hi) / 2; F_ = lerp(P5b["B"], P5b["C"], m); G_ = (-F_[0], F_[1])
    if angle_at(P5b["A"], F_, G_) > 60: lo = m
    else: hi = m
P5b["F"], P5b["G"] = F_, G_; assert near(angle_at(F_, P5b["A"], P5b["B"]), 48)
keep(draw("p-smt18", "A regular pentagon ABCDE with an equilateral triangle AFG inside, F on BC and G on DE", "Triangle $AFG$ is equilateral, and the figure is symmetric about the line through $A$ and the midpoint of $CD$.", P5b, given="ABCDEA", key="AFGA", ang="A:FG=60°", ang2="A:BF A:GE"))
def through(c, a): return (sub(c, deg(a)), add(c, deg(a)))
L5 = [through((0, 0), 20), through((0, 0), 60), through((0, 0), 150), through((1.4, 0), 100), through((0, -1), 165)]
pts5 = {}
for i in range(5):
    for j in range(i + 1, 5):
        q = meet(*L5[i], *L5[j])
        if not any(dist(q, r) < 1e-9 for r in pts5.values()): pts5[f"p{len(pts5)}"] = q
assert len(pts5) == 8
lin = {}
for i in range(5):                                                      # each line runs a little past its outermost crossings
    p, q = L5[i]; u = unit(sub(q, p)); tt = [dot(sub(r, p), u) for r in pts5.values() if near(dist(r, foot(r, p, q)), 0)]
    lin[f"a{i}"], lin[f"z{i}"] = pt(p, u, min(tt) - .5), pt(p, u, max(tt) + .5)
f = draw("c-concurrent", "Five lines, three of them through one point, with all the crossing points marked", "Three lines pass through one point, which replaces three separate crossings.", lin, given="a3-z3 a4-z4", key="a0-z0 a1-z1 a2-z2", hide=" ".join(lin),
         circ=[(q, .06, "given") for q in pts5.values()])
keep(f)
C4 = [(-.75, 0.0), (-.25, 0.0), (.25, 0.0), (.75, 0.0)]
keep(draw("p-amc02b", "Four equal circles with centers on a segment, every two crossing twice", "Four equal circles whose centers are close together: each of the $6$ pairs crosses at $2$ points.", {str(i): c for i, c in enumerate(C4)}, circ=[(str(i), 1.2, "given") for i in range(4)], hide="0123"))
T6 = {"A": (0.0, math.sqrt(3)), "B": (-1.0, 0.0), "C": (1.0, 0.0)}; c0 = (0.0, math.sqrt(3) / 3)
for n, (p, q) in zip("PQR", (("A", "B"), ("B", "C"), ("C", "A"))): m = mid(T6[p], T6[q]); T6[n] = add(m, mul(unit(sub(m, c0)), .16))
assert all(angle_at(T6[v], T6[a], T6[b]) < 90 for v, a, b in ("ARP", "BPQ", "CQR")) and all(90 < angle_at(T6[v], T6[a], T6[b]) < 180 for v, a, b in ("PAB", "QBC", "RCA"))
keep(draw("r-ahsme99b", "A convex hexagon with three acute angles, made from an equilateral triangle by pushing the midpoints of its sides outward", "Each midpoint of the dashed triangle is pushed slightly outward. The three marked angles are acute.", T6, given="APBQCRA", aux="ABCA", ang="A:PR B:PQ C:QR", hide="ABCPQR"))
# r-lehigh14: five sides of a regular decagon and three of a regular hexagon on the same diameter AF
A_, F_ = (-1.0, 0.0), (1.0, 0.0); dec = [mul(deg(180 - 36 * k), 1) for k in range(6)]; hx = [mul(deg(180 + 60 * k), 1) for k in range(4)]
s10, s6 = dist(dec[0], dec[1]), dist(hx[0], hx[1])
Oh = {n: p for n, p in zip("ABCDEF", dec)}; Oh["H"], Oh["G"] = hx[1], hx[2]
assert near(angle_at(Oh["A"], Oh["C"], Oh["H"]), 114)
keep(draw("r-lehigh14", "An octagon ABCDEFGH whose upper five sides are half of a regular decagon and whose lower three sides are half of a regular hexagon", "Above the diameter $AF$ is half of a regular decagon, and below it half of a regular hexagon.", Oh, given="ABCDEFGHA", key="CAH", aux="AF", ang="A:CH"))
r2 = math.sqrt(2); W8 = dict(zip("ABCDEFGH", [(r2, 0), (2 + r2, 0), (2 + 2 * r2, r2), (2 + 2 * r2, 2 + r2), (2 + r2, 2 + 2 * r2), (r2, 2 + 2 * r2), (0, 2 + r2), (0, r2)]))
assert near(polyarea([W8[x] for x in "ADG"]), 4 + 3 * r2)
W8["Q"] = (r2, 2 + r2)
keep(draw("r-amc02", "A regular octagon with triangle ADG and the vertical height from A to DG", "$DG$ is horizontal and spans the octagon. The dashed height from $A$ has length $2+\\sqrt2$.", W8, given="ABCDEFGHA", key="ADGA", aux="AQ", fill="ADG", right="Q:AD", hide="Q"))
c1, c2 = (-1.6, 0.0), (1.6, 0.0); si = 2 / 3.2; co = math.sqrt(1 - si * si); l_ = 2.9
keep(draw("r-lehigh99", "Two separate circles of equal radius with their four common tangent lines", "Two disjoint coins have four common tangents: two outside (solid) and two that cross between them.",
          {"p": (-l_, 1), "q": (l_, 1), "r": (-l_, -1), "s": (l_, -1), "t": (-2.5, -2.5 * si / co), "u": (2.5, 2.5 * si / co), "v": (-2.5, 2.5 * si / co), "w": (2.5, -2.5 * si / co)},
          key="pq rs", key2="tu vw", circ=[(c1, 1, "given"), (c2, 1, "given")], hide="pqrstuvw"))
Q8 = {n: p for n, p in zip("abcdefgh", [(.5, 0), (1.5, 0), (2, .5), (2, 1.5), (1.5, 2), (.5, 2), (0, 1.5), (0, .5)])}; Q8.update(w=(0, 0), x=(2, 0), y=(2, 2), z=(0, 2))
assert near(polyarea([Q8[k] for k in "abcdefgh"]), 3.5)
keep(draw("r-amc05", "An equiangular octagon inside a square of side 2, with four isosceles right corners cut off", "The four corners have legs $\\frac12$, and the square has side $2$.", Q8, given="abcdefgha", aux="wxyzw", fill2="awh bxc dye fzg", lens="ab=1; bx=½; cd=1", hide="abcdefghwxyz"))
Hp = {**H, "P": mid(H["A"], H["B"]), "Q": mid(H["C"], H["D"]), "R": mid(H["E"], H["F"])}; assert near(polyarea([Hp[x] for x in "PQR"]) / polyarea([H[x] for x in "ABCDEF"]), 3 / 8)
keep(draw("r-smt13", "A regular hexagon with the triangle PQR joining the midpoints of alternate sides", "$OP$, $OQ$ and $OR$ are apothems, $120^\\circ$ apart.", Hp, given=hexg, key="PQRP", aux="OP OQ OR", fill="PQR", at={"O": 90}))
o1 = ngon(8, 1, 22.5); o2 = [mid(o1[i], o1[(i + 1) % 8]) for i in range(8)]; o8 = {**{f"a{i}": o1[i] for i in range(8)}, **{f"b{i}": o2[i] for i in range(8)}, "O": (0.0, 0.0)}
o8["R"] = o1[1]; o8["M"] = o2[1]
assert near(polyarea(o2) / polyarea(o1), .5 + math.sqrt(2) / 4)
keep(draw("r-umd01", "A regular octagon and the smaller regular octagon joining the midpoints of its sides", "The outer octagon has circumradius $OR$. The inner one has circumradius $OM$, the outer apothem.", o8,
          given="-".join(f"a{i % 8}" for i in range(9)), key="-".join(f"b{i % 8}" for i in range(9)), aux="OR", key2="OM", right="M:O-R", hide=" ".join([f"a{i}" for i in range(8)] + [f"b{i}" for i in range(8)]), at={"O": 200}))
P5c = named(ngon(5, 1, 90), "AEDCB")
keep(draw("r-proof", "A regular pentagon ABCDE with the diagonal BE", "Triangle $ABE$ is isosceles with base angles $36^\\circ$. The marked angles at $B$ and $C$ add to $180^\\circ$.", P5c, given="ABCDEA", key="BE", ang="B:EC C:BD*2", ang2="B:AE E:AB"))
# ch-amc10: the equiangular hexagon with sides 1, r, 1, r, 1, r inside its triangle, for r = 2
def equi(sides, start=0.0):
    p = [(0.0, 0.0)]
    for i, L_ in enumerate(sides[:-1]): p.append(add(p[-1], mul(deg(start + 60 * i), L_)))
    assert near(dist(p[-1], p[0]), sides[-1]); return p
E6 = named(equi([1, 2, 1, 2, 1, 2]), "ABCDEF")
E6["X"], E6["Y"], E6["Z"] = meet(E6["A"], E6["B"], E6["C"], E6["D"]), meet(E6["C"], E6["D"], E6["E"], E6["F"]), meet(E6["E"], E6["F"], E6["A"], E6["B"])
assert near(dist(E6["X"], E6["Y"]), 5)
keep(draw("ch-amc10", "An equiangular hexagon ABCDEF inside the equilateral triangle formed by extending AB, CD and EF, with triangle ACE drawn", "Extending $AB$, $CD$ and $EF$ gives an equilateral triangle of side $2r+1$.", E6, given="ABCDEFA", key="ACEA", aux="BXC DYE FZA", hide="XYZ", lens="AB=1; BC=r; CD=1; DE=r; EF=1; FA=r"))
E7 = named(equi([3, 2, 4, 1.5, 3.5, 2.5]), "ABCDEF")
E7["X"], E7["Y"], E7["Z"] = meet(E7["A"], E7["B"], E7["C"], E7["D"]), meet(E7["C"], E7["D"], E7["E"], E7["F"]), meet(E7["E"], E7["F"], E7["A"], E7["B"])
E7["U"], E7["V"], E7["W"] = meet(E7["B"], E7["C"], E7["D"], E7["E"]), meet(E7["D"], E7["E"], E7["F"], E7["A"]), meet(E7["F"], E7["A"], E7["B"], E7["C"])
assert near(dist(E7["X"], E7["Z"]), 3 + 2 + 2.5) and near(dist(E7["W"], E7["U"]), 3 + 2 + 4)
keep(draw("ch-amc21", "An equiangular hexagon with the two equilateral triangles formed by extending its sides", "The two triangles together make a star around the hexagon.", E7, given="ABCDEFA", key="BXC DYE FZA", key2="AWB CUD EVF", fill="BXC DYE FZA", fill2="AWB CUD EVF", hide="XYZUVW"))
s3 = math.sqrt(3); a, b, c = 5.5, 5.0, math.sqrt(72 - 30.25 - 25)
TT = {"A": (6.0, 6 * s3), "B": (0.0, 0.0), "C": (12.0, 0.0), "O": (6.0, 2 * s3)}
def onto(p, q, d): return pt(TT[p], unit(sub(TT[q], TT[p])), d)
TT["A₁"], TT["A₂"], TT["B₁"], TT["B₂"], TT["C₁"], TT["C₂"] = onto("A", "C", a), onto("A", "B", a), onto("B", "A", b), onto("B", "C", b), onto("C", "B", c), onto("C", "A", c)
TT["A₃"], TT["B₃"], TT["C₃"] = mid(TT["A₁"], TT["A₂"]), mid(TT["B₁"], TT["B₂"]), mid(TT["C₁"], TT["C₂"])
assert near(polyarea([TT[x] for x in ("A₁", "A₂", "B₁", "B₂", "C₁", "C₂")]), 18 * s3)
keep(draw("ch-smt23", "Equilateral triangle ABC with three corner triangles cut off, its center O, and the midpoints of the three cuts joined to O", "The segments from $O$ to the midpoints $A_3$, $B_3$, $C_3$ cut the hexagon into three pentagons. One is shaded.", TT, given="ABCA A₁A₂ B₁B₂ C₁C₂", key="OA₃ OB₃ OC₃", aux="AA₃ BB₃", fill="OA₃A₂B₁B₃", hide="A₁A₂B₁B₂C₁C₂", at={"O": 0}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/g2_01.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
