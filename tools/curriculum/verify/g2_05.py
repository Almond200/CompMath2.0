#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.5 (Ptolemy's Theorem and Stewart's Theorem).

Every answer is recomputed from a coordinate construction or an exhaustive search, not from the written
solution. The theorems and every proof problem are checked on random instances. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_05.py
"""
import math, random, sys, itertools
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(5)
V, LETTER = {}, {}
def P(d, r=1.0, c=(0.0, 0.0)): return (c[0] + r * math.cos(math.radians(d)), c[1] + r * math.sin(math.radians(d)))
def sub(a, b): return (a[0] - b[0], a[1] - b[1])
def add(a, b): return (a[0] + b[0], a[1] + b[1])
def mul(a, k): return (a[0] * k, a[1] * k)
def dot(a, b): return a[0] * b[0] + a[1] * b[1]
def dist(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def unit(a): n = math.hypot(*a); return (a[0] / n, a[1] / n)
def ang(v, a, b):
    u, w = sub(a, v), sub(b, v)
    return math.degrees(math.acos(max(-1, min(1, dot(u, w) / (math.hypot(*u) * math.hypot(*w))))))
def inter(p1, p2, p3, p4):
    d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    a = p1[0] * p2[1] - p1[1] * p2[0]; b = p3[0] * p4[1] - p3[1] * p4[0]
    return ((a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d)
def foot(p, a, b):
    u = sub(b, a); t = dot(sub(p, a), u) / dot(u, u); return (a[0] + t * u[0], a[1] + t * u[1])
def circum(a, b, c):
    d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
    ux = (dot(a, a) * (b[1] - c[1]) + dot(b, b) * (c[1] - a[1]) + dot(c, c) * (a[1] - b[1])) / d
    uy = (dot(a, a) * (c[0] - b[0]) + dot(b, b) * (a[0] - c[0]) + dot(c, c) * (b[0] - a[0])) / d
    return (ux, uy), math.hypot(a[0] - ux, a[1] - uy)
def side(a, b, p): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
def second(p, u, c, r):
    u = unit(u); t = -2 * dot(sub(p, c), u); return (p[0] + t * u[0], p[1] + t * u[1])
def near(x, y, tol=1e-6): return abs(x - y) < tol
def area(pts): return abs(sum(pts[i][0] * pts[i - 1][1] - pts[i - 1][0] * pts[i][1] for i in range(len(pts)))) / 2
def tri(a, b, c):
    """Triangle with BC = a on the x-axis, CA = b, AB = c: returns A, B, C."""
    x = (c * c - b * b + a * a) / (2 * a); return (x, math.sqrt(c * c - x * x)), (0.0, 0.0), (a, 0.0)
def bisect(f, lo, hi, n=200):
    flo = f(lo)
    for _ in range(n):
        mid = (lo + hi) / 2
        if (f(mid) > 0) == (flo > 0): lo = mid
        else: hi = mid
    return (lo + hi) / 2
def arcs_for(sides):
    """Central angles (degrees) of a cyclic polygon with these sides in order, and its radius."""
    m = max(sides); i = sides.index(m)
    S = lambda R: sum(2 * math.degrees(math.asin(min(1, x / (2 * R)))) for x in sides)
    if S(m / 2) >= 360:                       # the center is inside: every arc is minor
        R = bisect(lambda R_: S(R_) - 360, m / 2, 1e5)
        return [2 * math.degrees(math.asin(x / (2 * R))) for x in sides], R
    rest = lambda R: S(R) - 2 * 2 * math.degrees(math.asin(min(1, m / (2 * R))))   # others minus the largest
    R = bisect(rest, m / 2, 1e5)
    arcs = [2 * math.degrees(math.asin(x / (2 * R))) for x in sides]; arcs[i] = 360 - arcs[i]
    return arcs, R
def cyclic_quad(sides):
    """A cyclic polygon with the given sides in order: its vertices and circumradius."""
    arcs, R = arcs_for(sides); pts, t = [], 0.0
    for a in arcs: pts.append(P(t, R)); t += a
    assert near(t, 360, 1e-6); assert all(near(dist(pts[j - 1], pts[j]), sides[j - 1], 1e-6) for j in range(1, len(sides))); return pts, R
def ptolemy_gap(A, B, C, D): return dist(A, B) * dist(C, D) + dist(A, D) * dist(B, C) - dist(A, C) * dist(B, D)
def convex(Q): return all(side(Q[i], Q[(i + 1) % 4], Q[(i + 2) % 4]) > 0 for i in range(4)) or all(side(Q[i], Q[(i + 1) % 4], Q[(i + 2) % 4]) < 0 for i in range(4))

# ---- theorems on random instances ----
for _ in range(400):
    t = sorted(random.uniform(0, 360) for _ in range(4)); A, B, C, D = (P(x) for x in t)
    assert near(ptolemy_gap(A, B, C, D), 0, 1e-9)                                   # Ptolemy
    Q = [add(X, (random.uniform(-.3, .3), random.uniform(-.3, .3))) for X in (A, B, C, D)]
    if convex(Q): assert ptolemy_gap(*Q) > -1e-12                                    # inequality
    a, b, c = random.uniform(2, 5), random.uniform(2, 5), random.uniform(2, 5)
    if a + b > c and b + c > a and a + c > b:                                          # Stewart and the median
        Aa, Bb, Cc = tri(a, b, c); m = random.uniform(0.1, a - 0.1); n = a - m; Dd = (m, 0); d = dist(Aa, Dd)
        assert near(b * b * m + c * c * n, a * (d * d + m * n))
        assert near(dist(Aa, (a / 2, 0)) ** 2, (2 * b * b + 2 * c * c - a * a) / 4)
    sides = [random.uniform(1, 3) for _ in range(4)]
    if max(sides) < sum(sides) - max(sides):                                           # Brahmagupta
        pts, R = cyclic_quad(sides); s_ = sum(sides) / 2
        assert near(area(pts) ** 2, math.prod(s_ - x for x in sides), 1e-7)
# Simson, the arc-point corollary, pp-square, r-isosceles, the converse-bisect problem, ex-pompeiu, ch-fermat
for _ in range(200):
    a, b, c = sorted(random.uniform(0, 360) for _ in range(3)); A, B, C = P(a), P(b), P(c)
    Pp = P(random.uniform(0, 360))
    if min(dist(Pp, X) for X in (A, B, C)) < 1e-3: continue
    D, E, F = foot(Pp, B, C), foot(Pp, C, A), foot(Pp, A, B); assert near(side(D, E, F), 0, 1e-9)
    A, B, C = P(90), P(210), P(330); Pp = P(random.uniform(211, 329)); assert near(dist(Pp, A), dist(Pp, B) + dist(Pp, C))
    sq = [P(90), P(180), P(270), P(0)]; Pp = P(random.uniform(91, 179))                # P on minor arc AB of square ABCD
    Asq, Bsq, Csq, Dsq = sq; assert near(dist(Pp, Csq) + dist(Pp, Dsq), (1 + math.sqrt(2)) * (dist(Pp, Asq) + dist(Pp, Bsq)))
    h = random.uniform(10, 80); A, B, C = P(90), P(90 + 180 - h), P(90 - 180 + h)     # AB = AC
    Pp = P(random.uniform(90 + 181 - h, 90 + 179 + h - 360 + 360) % 360)
    if side(B, C, Pp) * side(B, C, A) < 0:
        assert near((dist(Pp, B) + dist(Pp, C)) / dist(Pp, A), dist(B, C) / dist(A, B))
    th = random.uniform(20, 150); A, B, D = P(90), P(90 + th), P(90 - th); C = P(random.uniform(90 + th + 1, 90 - th + 359))   # AB = AD
    if side(B, D, C) * side(B, D, A) < 0:
        assert near(ptolemy_gap(A, B, C, D), 0, 1e-9) and near(ang(C, A, B), ang(C, A, D))
# ex-pompeiu: points across BC inside angle BAC: PA <= PB + PC, equality on the arc only.
A, B, C = P(90), P(210), P(330)
for _ in range(500):
    Pp = (random.uniform(-1.2, 1.2), random.uniform(-2.5, -0.5))
    if side(A, B, Pp) * side(A, B, C) > 0 and side(A, C, Pp) * side(A, C, B) > 0 and side(B, C, Pp) * side(B, C, A) < 0:
        gap = dist(Pp, B) + dist(Pp, C) - dist(Pp, A); assert gap > -1e-12
        assert (gap < 1e-9) == near(math.hypot(*Pp), 1, 1e-6)
# ch-fermat: random triangles with angles < 120 and random interior P.
for _ in range(200):
    a, b, c = (random.uniform(2, 5) for _ in range(3))
    if not (a + b > c and b + c > a and a + c > b): continue
    A, B, C = tri(a, b, c)
    if max(ang(A, B, C), ang(B, A, C), ang(C, A, B)) >= 120: continue
    X = add(mul(add(B, C), .5), mul((0, -1), a * math.sqrt(3) / 2))                      # below BC, A above
    u, v = random.random(), random.random()
    if u + v > 1: u, v = 1 - u, 1 - v
    Pp = add(A, add(mul(sub(B, A), u), mul(sub(C, A), v)))
    assert dist(Pp, A) + dist(Pp, B) + dist(Pp, C) >= dist(A, X) - 1e-9
    Q = [Pp, B, X, C]; assert convex(Q)

# ---- opening and G2.5.1 ----
V["open-rect"] = round(3 * 3 + 4 * 4 - 5 * 5, 9)
V["c-order"] = "A"
t = sorted(random.uniform(0, 360) for _ in range(4)); Pq, Rq, Qq, Sq = (P(x) for x in t)                # order P, R, Q, S
assert near(dist(Pq, Qq) * dist(Rq, Sq), dist(Pq, Rq) * dist(Qq, Sq) + dist(Pq, Sq) * dist(Qq, Rq))
# c-equilateral and pp-largest: side 7, P on arc BC with PB = 3.
s7 = 7 / math.sqrt(3); A, B, C = P(90, s7), P(210, s7), P(330, s7)
Pp = P(bisect(lambda x: dist(P(x, s7), B) - 3, 211, 270), s7)
assert near(dist(Pp, C), 5) and near(dist(Pp, A), 8); V["c-equilateral"] = 8
x8 = bisect(lambda x: dist(P(x, s7), A) - 8, 211, 270); Pp = P(x8, s7)
assert near(dist(Pp, B) + dist(Pp, C), 8) and 2 * s7 > 8; V["pp-largest"] = 8
for _ in range(2000):                                                                  # no point of the region beats 8
    Pp = (random.uniform(-4, 4), random.uniform(-7, -1))
    if side(A, B, Pp) * side(A, B, C) > 0 and side(A, C, Pp) * side(A, C, B) > 0 and side(B, C, Pp) * side(B, C, A) < 0:
        assert dist(Pp, A) <= dist(Pp, B) + dist(Pp, C) + 1e-12
# ex-smt13: side 6, P on arc AC with AP*PC = 10.
s6 = 6 / math.sqrt(3); A, B, C = P(90, s6), P(210, s6), P(330, s6)
x = bisect(lambda t_: dist(P(t_, s6), A) * dist(P(t_, s6), C) - 10, 31, 89); Pp = P(x, s6)
assert near(dist(B, Pp) ** 2, 46)
# 1957 AHSME 48
A, B, C = P(90), P(210), P(330)
for _ in range(20): M = P(random.uniform(211, 329)); assert near(dist(A, M), dist(B, M) + dist(C, M))
V["p-ahsme57"] = "A"; LETTER["1957-ahsme-48"] = ("A", 0)
# 2004 AMC 10B 24: triangle 7, 8, 9.
A, B, C = tri(9, 8, 7); o, r = circum(A, B, C)
bis = add(unit(sub(B, A)), unit(sub(C, A))); D = second(A, bis, o, r)
V["p-amc04"] = "B"; LETTER["2004-amc-10b-24"] = ("B", sp.Rational(5, 3)); assert near(dist(A, D) / dist(C, D), 5 / 3)
# 2011 Lehigh 38
B = (0, 0); A, C = (4, 0), (0, 2); o, r = circum(A, B, C); D = second(B, add(unit(sub(A, B)), unit(sub(C, B))), o, r)
V["p-lehigh11"] = sp.nsimplify(round(dist(B, D) ** 2, 9)) ** sp.Rational(1, 2); assert V["p-lehigh11"] == 3 * sp.sqrt(2)
# 2018 MMATHS 7: search, then build the a = 4, d = 5 quadrilateral.
best = min((3 * a + d, a, d) for a in range(1, 30) for d in range(1, 3 * a) if math.isqrt(a * (a + d)) ** 2 == a * (a + d))
assert best == (17, 4, 5); pts, R = cyclic_quad([4, 4, 4, 5]); assert near(dist(pts[0], pts[2]), 6) and near(dist(pts[1], pts[3]), 6)
V["p-mmaths18"] = 17

# ---- G2.5.2 and G2.5.3 ----
V["c-ineq"] = "B"; assert 8 * 8 > 4 * 6 + 7 * 5
# ex-kite: largest AC*BD = 24 when AC = 5; check by flexing.
best = 0
for i in range(1, 2000):
    ac = 1 + 6 * i / 2000
    if not (ac < 7 and ac > 1): continue
    x = (9 - 16 + ac * ac) / (2 * ac); y = math.sqrt(max(9 - x * x, 0)); best = max(best, ac * 2 * y)
assert near(best, 24, 1e-3) and near(5 * 2 * (12 / 5) / 1, 24)
# pp-amgm: square of side 5/sqrt(2); random quadrilaterals never exceed.
for _ in range(2000):
    Q = [(random.uniform(-3, 3), random.uniform(-3, 3)) for _ in range(4)]
    if not convex(Q): continue
    S = sum(dist(Q[i], Q[(i + 1) % 4]) ** 2 for i in range(4)); k = math.sqrt(50 / S)
    assert dist(Q[0], Q[2]) * dist(Q[1], Q[3]) * k * k <= 25 + 1e-9
V["pp-amgm"] = 25
V["c-converse"] = "B"; assert 6 * 8 != 25 + 25
# 2001 HMMT Feb G8: side sqrt(229), E on arc BC with BE = 5.
sd = math.sqrt(229) / math.sqrt(3); A, B, C = P(90, sd), P(210, sd), P(330, sd)
E = P(bisect(lambda t_: dist(P(t_, sd), B) - 5, 211, 329), sd)
assert near(dist(C, E), 12) and near(ang(A, E, C), ang(B, E, C)); D = inter(A, E, B, C); assert 0 < dist(B, D) < dist(B, C)
V["p-hmmt01"] = round(dist(A, E), 9); assert near(V["p-hmmt01"], 17); V["p-hmmt01"] = 17
# 2016 MMATHS 11: BC = CD = 7, A on the arc BD opposite C with AC * BD = 36, AB != AD.
found = []
for tb in [20 + i * 0.5 for i in range(319)]:            # BD < AB + AD = 36/7 forces the arc BC past 137 degrees
    R = 7 / (2 * math.sin(math.radians(tb / 2)))
    C = P(90, R); B, D = P(90 + tb, R), P(90 - tb, R)
    f_ = lambda x: dist(P(x, R), C) * dist(B, D) - 36
    for lo, hi in ((90 + tb + 1e-6, 270), (270, 450 - tb - 1e-6)):
        if f_(lo) * f_(hi) < 0:
            A = P(bisect(f_, lo, hi), R)
            if abs(dist(A, B) - dist(A, D)) > 1e-3: found.append(dist(A, B) + dist(A, D))
assert found and all(near(v, 36 / 7, 1e-7) for v in found); V["p-mmaths16"] = sp.Rational(36, 7)

# ---- G2.5.4 ----
pent = [P(90 + 72 * i) for i in range(5)]; ratio = dist(pent[0], pent[2]) / dist(pent[0], pent[1])
assert near(ratio, (1 + math.sqrt(5)) / 2); V["c-pentagon"] = sp.sqrt(5) - 1; assert near(2 / ratio, float(V["c-pentagon"]))
A, B, C = P(100), P(200), P(330); Pp = mul(A, -1)
assert near(dist(foot(Pp, A, B), B), 0) and near(dist(foot(Pp, A, C), C), 0); V["c-simson"] = "A"
ns = [n for n in range(4, 200) if near(1 / math.sin(math.pi / n), 1 / math.sin(2 * math.pi / n) + 1 / math.sin(3 * math.pi / n), 1e-9)]
assert ns == [7]; V["p-lehigh18"] = 7
# pp-simson-parallel: the figure's configuration, and random configurations where its hypotheses hold.
cnt = 0
for (a, b, c, p) in [(100, 200, 330, 260)] + [(random.uniform(80, 120), random.uniform(190, 220), random.uniform(320, 350), random.uniform(230, 300)) for _ in range(300)]:
    A, B, C, Pp = P(a), P(b), P(c), P(p)
    D, E = foot(Pp, B, C), foot(Pp, C, A); Q = second(Pp, sub(D, Pp), (0, 0), 1)
    if dist(Q, A) < 1e-6: continue
    ok = side(Pp, E, D) * side(Pp, E, C) < 0 and side(Pp, A, Q) * side(Pp, A, C) > 0 and side(Pp, Q, E) * side(Pp, Q, A) < 0 and dist(Pp, D) < dist(Pp, Q)
    if ok:
        cnt += 1; assert near(sub(E, D)[0] * sub(A, Q)[1] - sub(E, D)[1] * sub(A, Q)[0], 0, 1e-9)
        assert near(ang(D, E, Q), ang(Q, A, D), 1e-6)
assert cnt > 50

# ---- G2.5.5 ----
V["c-median"] = 5; assert near(math.hypot(3, 4), 5) and near((2 * 36 + 2 * 64 - 100) / 4, 25)
# ex-lehigh05: triangle with AB = 4 on the axis: put A = (0,0), B = (4,0), C with CA = 6, CB = 5; D at 1 from A.
x = (36 - 25 + 16) / 8; Cc = (x, math.sqrt(36 - x * x)); assert near(dist(Cc, (1, 0)), 5.5)
# 2007 Lehigh 35: B = (0,0), C = (9,0), D = (8,0); A with AC = AD = 3.
A = (8.5, math.sqrt(9 - 0.25)); V["p-lehigh07"] = round(dist(A, (0, 0)), 9); assert near(V["p-lehigh07"], 9); V["p-lehigh07"] = 9
# 1989 AHSME 15: AB = 5, BC = 7, AC = 9; D on AC with BD = 5.
A, Cc = (0, 0), (9, 0); x = (25 - 49 + 81) / 18; B = (x, math.sqrt(25 - x * x)); D = (2 * x, 0)
assert near(dist(B, D), 5); V["p-ahsme89"] = "E"; LETTER["1989-ahsme-15"] = ("E", sp.Rational(19, 8)); assert near(dist(A, D) / dist(D, Cc), 19 / 8)
# 1981 AHSME 25: the triangle with sides 2sqrt10, 11, 6sqrt6 has trisectors at BD = 2, DE = 3, EC = 6.
A, B, C = tri(11, 6 * math.sqrt(6), 2 * math.sqrt(10)); D, E = (2, 0), (5, 0)
assert near(ang(A, B, D), ang(A, D, E), 1e-9) and near(ang(A, D, E), ang(A, E, C), 1e-9)
V["p-ahsme81"] = "A"; LETTER["1981-ahsme-25"] = ("A", 2 * sp.sqrt(10))
# uniqueness: AD bisects angle BAE and AE bisects angle DAC exactly when AB/AE = 2/3 and AD/AC = 1/2
# (angle bisector theorem and its converse); A is a common point of two Apollonius circles.
def apollonius(U, W, k):
    """Points X with |XU| = k |XW| (k != 1), U and W on the x-axis: center and radius."""
    u, w = U[0], W[0]; c = (u - k * k * w) / (1 - k * k); r2 = c * c - (u * u - k * k * w * w) / (1 - k * k); return (c, 0), math.sqrt(r2)
(c1, r1), (c2, r2) = apollonius((0, 0), (5, 0), 2 / 3), apollonius((2, 0), (11, 0), 1 / 2)
dd = dist(c1, c2); a_ = (r1 * r1 - r2 * r2 + dd * dd) / (2 * dd); hh = math.sqrt(r1 * r1 - a_ * a_)
X = (c1[0] + a_ * (c2[0] - c1[0]) / dd, hh)                   # the one intersection above the axis
A, B, C = tri(11, 6 * math.sqrt(6), 2 * math.sqrt(10)); assert near(dist(X, A), 0, 1e-9)

# ---- G2.5.6 ----
pts, R = cyclic_quad([2, 3, 4, 5]); V["c-brahmagupta"] = 2 * sp.sqrt(30); assert near(area(pts), float(V["c-brahmagupta"]))
pts, R = cyclic_quad([6, 7, 7, 6]); V["p-bmt16"] = round(area(pts), 9); assert near(V["p-bmt16"], 42); V["p-bmt16"] = 42
def tangential(tl, r):
    """Polygon around a circle of radius r with tangent lengths tl (from each vertex), if they close up."""
    pts, t = [], 0.0
    for x in tl: half = math.degrees(math.atan2(x, r)); pts.append(P(t + half, math.hypot(x, r))); t += 2 * half
    return pts, t
def tangential_r(tl):
    r = bisect(lambda r_: sum(2 * math.degrees(math.atan2(x, r_)) for x in tl) - 360, 1e-6, 1e4)
    return tangential(tl, r)[0], r
pts, r = tangential_r([2, 2, 3, 5])               # 2012 Lehigh 13: AB = 4, BC = 5, CD = 8 with q = 2
sides = [dist(pts[i - 1], pts[i]) for i in range(4)]
assert near(dist(pts[0], pts[1]), 4) and near(dist(pts[1], pts[2]), 5) and near(dist(pts[2], pts[3]), 8)
V["p-lehigh12b"] = round(dist(pts[3], pts[0]), 9); assert near(V["p-lehigh12b"], 7); V["p-lehigh12b"] = 7
# 2025 AIME I 6: bases r_, s_ with r = 3 and area 72.
for (r1, s1) in [(12 - 6 * math.sqrt(3), 12 + 6 * math.sqrt(3))]:
    Q = [(-s1 / 2, 0), (s1 / 2, 0), (r1 / 2, 6), (-r1 / 2, 6)]; o = (0, 3)
    assert near(area(Q), 72) and all(near(abs(side(Q[i], Q[(i + 1) % 4], o)) / dist(Q[i], Q[(i + 1) % 4]), 3) for i in range(4))
    V["p-aime25"] = round(r1 * r1 + s1 * s1, 9); assert near(V["p-aime25"], 504); V["p-aime25"] = 504
# ex-ahsme90: bicentric with sides 70, 90, 130, 110.
pts, R = cyclic_quad([70, 90, 130, 110])
def bis_dir(i): return add(unit(sub(pts[i - 1], pts[i])), unit(sub(pts[(i + 1) % 4], pts[i])))
I = inter(pts[0], add(pts[0], bis_dir(0)), pts[1], add(pts[1], bis_dir(1)))
dists = [abs(side(pts[i], pts[(i + 1) % 4], I)) / dist(pts[i], pts[(i + 1) % 4]) for i in range(4)]
assert max(dists) - min(dists) < 1e-7
T = foot(I, pts[2], pts[3]); assert near(abs(dist(T, pts[2]) - dist(T, pts[3])), 13)

# ---- Review ----
pts, R = cyclic_quad([3, 4, 5, 6]); V["r-ptolemy"] = round(dist(pts[0], pts[2]) * dist(pts[1], pts[3]), 9); assert near(V["r-ptolemy"], 39); V["r-ptolemy"] = 39
A, B, C = tri(6, 7, 5); V["r-median"] = sp.sqrt(sp.nsimplify(round(dist(A, (3, 0)) ** 2, 9))); assert V["r-median"] == 2 * sp.sqrt(7)
A, B, C = tri(4, 6, 3); D = (8, 0); V["r-lehigh12"] = sp.sqrt(sp.nsimplify(round(dist(A, D) ** 2, 9))); assert V["r-lehigh12"] == sp.sqrt(95)
q = bisect(lambda q_: sum(2 * math.degrees(math.atan2(x, 2)) for x in (5 - q_, q_, 6 - q_, 2 + q_)) - 360, 0.01, 4.99)
pts, t = tangential([5 - q, q, 6 - q, 2 + q], 2); assert near(t, 360, 1e-6)
sides = [dist(pts[i - 1], pts[i]) for i in range(4)]; assert sorted(round(x, 6) for x in sides) == [5, 6, 7, 8]
V["r-pitot"] = round(area(pts), 9); assert near(V["r-pitot"], 26); V["r-pitot"] = 26
A, Cc = (0, 0), (25, 0); B = (7 * 7 / 25, -7 * 24 / 25); D = (15 * 15 / 25, 15 * 20 / 25)
assert near(dist(A, B), 7) and near(dist(B, Cc), 24) and near(dist(Cc, D), 20) and near(dist(D, A), 15)
V["r-converse"] = round(dist(B, D), 9); assert near(V["r-converse"], 20); V["r-converse"] = 20
A, B, C = tri(4, 5, 6); V["r-lehigh16"] = sp.nsimplify(round(sum(dist(A, (t_, 0)) ** 2 for t_ in (1, 2, 3)), 9)); assert V["r-lehigh16"] == sp.Rational(163, 2)
l = 10; Q = [(-8, 0), (8, 0), (8 - 0.6 * l, 0.8 * l), (-8 + 0.6 * l, 0.8 * l)]; o = (0, 4)
assert all(near(abs(side(Q[i], Q[(i + 1) % 4], o)) / dist(Q[i], Q[(i + 1) % 4]), 4) for i in range(4)) and near(area(Q), 80)
V["r-ahsme88"] = "C"; LETTER["1988-ahsme-24"] = ("C", 80)
roots = sorted(complex(z).real for z in sp.Poly(sp.symbols("x") ** 4 - 10 * sp.symbols("x") ** 3 + 34 * sp.symbols("x") ** 2 - 45 * sp.symbols("x") + 19).nroots())
assert all(z > 0 for z in roots) and max(roots) < sum(roots) - max(roots)
pts, R = cyclic_quad(roots); V["r-chmmc14"] = sp.sqrt(19); assert near(area(pts), math.sqrt(19), 1e-7)
A, B, C = tri(14, 15, 13); D = (B[0] + 5, 0); assert near(dist(A, D), 12)
E = foot(D, A, C); F = foot(B, D, E)                       # AF perp BF with F on DE: F on circle with diameter AB
o_ = mul(add(A, B), .5); u = unit(sub(E, D)); t1 = -2 * dot(sub(D, o_), u); F = add(D, mul(u, t1))
assert near(dist(F, o_), dist(A, B) / 2) and near(dot(sub(F, A), sub(F, B)), 0) and 0 < t1 < dist(D, E)
assert near(dist(D, F), 16 / 5); V["r-amc13"] = "B"; LETTER["2013-amc-10b-23"] = ("B", 21)
for _ in range(20):
    p_, q_ = random.uniform(.5, 2), random.uniform(.5, 2); h = math.hypot(p_, q_); A, B, C = (0, 0), (p_, 0), (0, q_)
    T1, T2 = add(B, mul(sub(C, B), 1 / 3)), add(B, mul(sub(C, B), 2 / 3))
    assert near(dist(A, T1) ** 2 + dist(A, T2) ** 2, 5 * h * h / 9)
V["r-ahsme80"] = "C"; LETTER["1980-ahsme-23"] = ("C", 3 * sp.sqrt(5) / 5)
vals = set()
for (ab, ad) in ((7, 24), (24, 7), (15, 20), (20, 15)):
    for (cb, cd) in ((7, 24), (24, 7), (15, 20), (20, 15)):
        B, D = (0, 0), (25, 0)
        x = (ab * ab - ad * ad + 625) / 50; A = (x, math.sqrt(ab * ab - x * x))
        x = (cb * cb - cd * cd + 625) / 50; C = (x, -math.sqrt(cb * cb - x * x))
        ac = dist(A, C)
        if near(ac, round(ac)): vals.add(round(ac))
assert vals == {20, 24, 25}; V["r-lehigh09"] = "20,24,25"

# ---- Challenge ----
def cyclic_poly(sides): return cyclic_quad(sides)[0]
pts = cyclic_poly([3, 10, 3, 10, 14])                            # AB, BC, CD, DE, EA
diag = sum(dist(pts[i], pts[j]) for i in range(5) for j in range(i + 2, 5) if not (i == 0 and j == 4))
assert near(diag, 385 / 6, 1e-9); V["ch-amc14"] = "D"; LETTER["2014-amc-12b-24"] = ("D", 391)
pts = cyclic_poly([31, 81, 81, 81, 81, 81])
V["ch-aime91"] = round(dist(pts[0], pts[2]) + dist(pts[0], pts[3]) + dist(pts[0], pts[4]), 9); assert near(V["ch-aime91"], 384); V["ch-aime91"] = 384
A, B, C = tri(5, 6, 4); o, r = circum(A, B, C)
D = second(A, add(unit(sub(B, A)), unit(sub(C, A))), o, r); E = second(B, add(unit(sub(A, B)), unit(sub(C, B))), o, r)
prod = dist(B, A) * dist(A, E) * dist(E, C) * dist(C, D) * dist(D, B)
V["ch-gmy23"] = round(prod, 6); assert near(V["ch-gmy23"], 512, 1e-6); V["ch-gmy23"] = 512
per = []
for x in range(16, 400):
    for y in range(1, x):
        if x * x - y * y == 189: per.append(2 * x + 30)
assert sorted(per) == [64, 96, 220]; V["ch-aime03"] = sum(per)
A = (0, 0); C = (30, 0)
for x in (17, 33, 95): D = (15, math.sqrt(x * x - 225)); assert near(dist(D, (9, 0)), round(dist(D, (9, 0))))
# 2011 AMC 12A 24 (forward placement to G2.7): Brahmagupta's maximum, and random flexes never exceed it.
pts, R = cyclic_quad([14, 9, 7, 12]); Kmax = area(pts); assert near(Kmax, 42 * math.sqrt(6))
for i in range(1, 2000):
    bd = 0.1 + 20 * i / 2000                                       # flex by the diagonal BD
    try:
        A = (0, 0); D = (bd, 0)                                    # triangle ABD with AB = 14, AD = 12; triangle CBD with CB = 9, CD = 7
        x = (14 ** 2 - 12 ** 2 + bd ** 2) / (2 * bd); y = math.sqrt(14 ** 2 - x * x)
        x2 = (9 ** 2 - 7 ** 2 + bd ** 2) / (2 * bd); y2 = math.sqrt(9 ** 2 - x2 * x2)
        K = (bd * y + bd * y2) / 2; assert K <= Kmax + 1e-9
    except ValueError: pass
assert near(Kmax / 21, 2 * math.sqrt(6))   # 2011 AMC 12A 24 (C): placed forward to G2.7 (packet F1), checked here

# 2001 AIME I 13: four equally spaced points with chords 22 (d), y (2d), z (3d), y = z + 20.
zs = [zv for zv in sp.solve((sp.Symbol("z") + 20) ** 2 - 484 - 22 * sp.Symbol("z"), sp.Symbol("z")) if zv > 0]
assert zs == [-9 + sp.sqrt(165)]
R0 = bisect(lambda R: (2 * R * math.sin(2 * math.asin(11 / R)) - 2 * R * math.sin(3 * math.asin(11 / R)) - 20) if 3 * math.degrees(2 * math.asin(11 / R)) < 360 else 1, 11.0001, 1e4)
dang = 2 * math.asin(11 / R0); assert 3 * math.degrees(dang) < 360 and math.degrees(dang) < 120
assert near(2 * R0 * math.sin(1.5 * dang), float(zs[0]), 1e-7)
V["ch-aime01"] = 9 + 165

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():   # C at the origin, legs s; P with PA = 3, PB = 4 beyond AB; scan s
    best = 0
    for i in range(1, 100000):
        s = 7 / 2 ** .5 * i / 100000; d = s * 2 ** .5
        if d <= 1: continue
        x = (9 - 16 + d * d) / (2 * d); h = math.sqrt(max(0, 9 - x * x))   # foot from A, height beyond AB
        if 0 <= 9 - x * x: best = max(best, math.hypot(x - d / 2, h + d / 2))
    assert abs(best - 7 / 2 ** .5) < 1e-6
    return 7 * sp.sqrt(2) / 2
V["p-own-right"] = _add()

finish("geometry-2/G2.5", V, LETTER)
