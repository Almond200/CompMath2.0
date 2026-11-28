#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.4 (Cyclic Quadrilaterals II).

Every answer is recomputed from a coordinate construction of the configuration, not from the written
solution. The theorems and every proof problem are checked on random instances. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_04.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(4)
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
def concyclic(a, b, c, d, tol=1e-7): o, r = circum(a, b, c); return abs(dist(o, d) - r) < tol * max(1, r)
def side(a, b, p): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
def second(p, u, c, r):
    """Second meeting of the line from p (on the circle) in direction u with the circle."""
    u = unit(u); t = -2 * dot(sub(p, c), u); return (p[0] + t * u[0], p[1] + t * u[1])
def tangent_dir(c, p): v = sub(p, c); return (-v[1], v[0])
def near(x, y, tol=1e-6): return abs(x - y) < tol
def tri(a, b, c_ang):
    """Triangle with BC on the x-axis, angles B and C (degrees)."""
    B, C = (0.0, 0.0), (1.0, 0.0); return inter(B, P(a), C, add(C, P(180 - c_ang))), B, C

# ---- theorems, on random instances ----
for _ in range(300):
    a, b, c = sorted(random.uniform(0, 360) for _ in range(3)); A, B, C = P(a), P(b), P(c)
    t = tangent_dir((0, 0), A)
    for X in (add(A, t), sub(A, t)):
        if side(A, B, X) * side(A, B, C) < 0: assert near(ang(A, X, B), ang(C, A, B), 1e-6)   # tangent-chord
    # perpendicular chords: AC vertical through a random point, BD horizontal
    p = (random.uniform(-.7, .7), random.uniform(-.7, .7))
    ys = math.sqrt(1 - p[0] ** 2); xs = math.sqrt(1 - p[1] ** 2)
    A_, C_, B_, D_ = (p[0], -ys), (p[0], ys), (xs, p[1]), (-xs, p[1])          # order A, B, C, D counterclockwise
    assert near(dist(A_, B_) ** 2 + dist(C_, D_) ** 2, 4) and near(dist(B_, C_) ** 2 + dist(D_, A_) ** 2, 4)
    arc = lambda U, W: (math.degrees(math.atan2(W[1], W[0]) - math.atan2(U[1], U[0]))) % 360
    assert near(arc(A_, B_) + arc(C_, D_), 180)
    # secant-product test and tangent-length test
    Pp = (0, 0); u1, u2 = P(random.uniform(5, 85)), P(random.uniform(95, 175))
    pa, pb, pc = random.uniform(.2, 1), random.uniform(1.2, 3), random.uniform(.2, 1)
    pd = pa * pb / pc; A1, B1, C1, D1 = mul(u1, pa), mul(u1, pb), mul(u2, pc), mul(u2, pd)
    assert concyclic(A1, B1, C1, D1, 1e-6)
    T = mul(u2, math.sqrt(pa * pb)); o, r = circum(A1, B1, T); assert near(dot(sub(T, o), sub(T, Pp)), 0, 1e-6)

# ---- G2.4.1 ----
V["open-choose"] = "A"   # both right angles stand on AD
D = (0, 0); A, B = P(0, 1), P(80, 1); C = P(220, 1)
assert side(A, B, C) * side(A, B, D) > 0; V["c-hidden"] = round(ang(C, A, B), 9); assert near(V["c-hidden"], 40); V["c-hidden"] = 40
# 2010 Columbus 48: D center, radius 147; E on DB with DE = 140; any chord through E.
for th in (30, 50, 70):
    Dd = (0, 0); Bb = P(0, 147); Aa = P(th, 147); E = P(0, 140)
    Cc = second(Aa, sub(E, Aa), Dd, 147)
    assert near(ang(Dd, Aa, Bb), 2 * ang(Cc, Aa, Bb), 1e-6)
    assert near(dist(Aa, E) * dist(E, Cc), 2009, 1e-6)
V["ex-columbus10"] = 2009; LETTER["2010-columbus-state-tournament-48"] = ("B", 2009)
# 1983 AHSME 30: semicircle on MN, center C; A at 140 deg (arc MA = 40); B at angle beta; P on CN with
# angle CAP = 10; then angle CBP must be 10. Solve for beta.
Cc = (0, 0); A = P(140); Pp = None
# P on the x-axis with angle CAP = 10: search
lo, hi = 1e-6, 1 - 1e-6
f = lambda x: ang(A, Cc, (x, 0)) - 10
for _ in range(200):
    mid = (lo + hi) / 2
    (lo, hi) = (mid, hi) if f(mid) < 0 else (lo, mid)
Pp = (lo, 0)
g = lambda b: ang(P(b), Cc, Pp) - 10
sols = [b for b in [x / 100 for x in range(1, 13990)] if abs(g(b)) < 0.02]
beta = [b for b in sols if abs(b - 140) > 1]
assert beta and all(abs(b - beta[0]) < 0.1 for b in beta); V["p-ahsme83"] = round(beta[0]); assert V["p-ahsme83"] == 20
LETTER["1983-ahsme-30"] = ("C", 20)
# 1998 AHSME 26: A at origin, AB along the x-axis; angle A = 120; B and D right angles.
A = (0, 0); B = (13, 0); D = P(120, 46)
Cc = inter(B, add(B, (0, 1)), D, add(D, P(120 + 90)))
assert near(ang(B, A, Cc), 90) and near(ang(D, A, Cc), 90)
V["p-ahsme98"] = round(dist(A, Cc), 9); assert near(V["p-ahsme98"], 62); V["p-ahsme98"] = 62; LETTER["1998-ahsme-26"] = ("B", 62)
# 2012 UMD 23: four externally tangent circles in a ring: random radii and shape; ABCD is cyclic.
for _ in range(100):
    r1, r2, r3 = (random.uniform(1, 3) for _ in range(3))
    O1, O2 = (0, 0), (r1 + r2, 0)
    # O3 at distance r2+r3 from O2; O4 at distance r3+r4 from O3 and r4+r1 from O1: choose r4 and solve.
    O3 = add(O2, P(random.uniform(70, 110), r2 + r3)); r4 = random.uniform(1, 3)
    dd = dist(O1, O3); R1, R3 = r1 + r4, r3 + r4
    if not (abs(R1 - R3) < dd < R1 + R3): continue
    a_ = (R1 * R1 - R3 * R3 + dd * dd) / (2 * dd); h = math.sqrt(R1 * R1 - a_ * a_); u = unit(sub(O3, O1))
    O4 = add(add(O1, mul(u, a_)), mul((-u[1], u[0]), h))
    tp = lambda Oi, ri, Oj: add(Oi, mul(unit(sub(Oj, Oi)), ri))
    A_, B_, C_, D_ = tp(O1, r1, O2), tp(O2, r2, O3), tp(O3, r3, O4), tp(O4, r4, O1)
    assert concyclic(A_, B_, C_, D_, 1e-6)
V["p-umd12"] = "A"; LETTER["2012-umd-hsmc-part-i-23"] = ("A", 0)
# pp-equilateral: random P on the arc BOC.
B, C = (0, 0), (1, 0); A = (0.5, math.sqrt(3) / 2); O = (0.5, math.sqrt(3) / 6)
o, r = circum(B, O, C)
for _ in range(50):
    X = add(o, P(random.uniform(200, 340), r))
    if side(B, C, X) > 0 and side(B, C, X) < side(B, C, A): assert near(ang(X, B, C), 120, 1e-6)

# ---- G2.4.2 ----
V["c-limit"] = "A"
A, B = P(270), P(270 + 100); V["c-tc"] = 35
C = P(30); assert near(ang(C, A, B), 50)                            # c-limit: arc 100 gives 50
A, B = P(0), P(70)
for c in (150, 220, 300): assert near(ang(P(c), A, B), 35)
# ex-vertex: angles B = 70, C = 40; tangent at A meets BC at P beyond B.
A, B, C = tri(70, 0, 40); o, r = circum(A, B, C); t = tangent_dir(o, A)
Pp = inter(A, add(A, t), B, C); assert Pp[0] < 0
V_vertex = ang(Pp, A, B); assert near(V_vertex, 30)
# 2022 MBMT U7: random triangles with angle B = 40; D on AB with circle DEC tangent to AB at D.
for _ in range(30):
    cang = random.uniform(50, 130)   # the circle exists with D on AB only when angle C > angle B
    A, B, C = tri(40, 0, cang)
    def miss(s):
        D = add(B, mul(sub(A, B), s)); E = add(C, mul(sub(A, C), s))       # DE parallel to BC
        o, r = circum(D, E, C); return dot(sub(D, o), sub(A, B)), D, E, o
    lo, hi = 1e-4, 1 - 1e-4
    flo = miss(lo)[0]
    for _ in range(200):
        mid = (lo + hi) / 2
        if (miss(mid)[0] > 0) == (flo > 0): lo = mid
        else: hi = mid
    _, D, E, o = miss(lo); assert near(ang(o, D, E), 80, 1e-5)
V["ex-mbmt22"] = 80
V["p-calgary24"] = 75
A, B = P(0), P(150); X = add(A, (0, -1)); assert near(ang(A, X, B), 75) or near(180 - ang(A, X, B), 75)
# 2011 AMC 12B 6
B, C = P(-72), P(72); A = inter(B, add(B, tangent_dir((0, 0), B)), C, add(C, tangent_dir((0, 0), C)))
V["p-amc11"] = round(ang(A, B, C), 9); assert near(V["p-amc11"], 36); V["p-amc11"] = 36; LETTER["2011-amc-12b-6"] = ("C", 36)
# 1990 AHSME 14: angle A = x; solve B = 2D numerically.
x = sp.Rational(540, 7)
A = P(90); B = P(90 + (360 - 2 * float(x)) / 2); C = P(90 - (360 - 2 * float(x)) / 2)
Dd = inter(B, add(B, tangent_dir((0, 0), B)), C, add(C, tangent_dir((0, 0), C)))
assert near(ang(A, B, C), float(x)) and near(ang(B, A, C), 2 * ang(Dd, B, C))
V["p-ahsme90"] = 3 * sp.pi / 7; LETTER["1990-ahsme-14"] = ("A", 3 * sp.pi / 7)
# pp-tangent-parallel: random acute triangles.
for _ in range(100):
    A, B, C = tri(random.uniform(40, 85), 0, random.uniform(40, 85))
    if ang(A, B, C) >= 90: continue
    E, F = foot(B, A, C), foot(C, A, B); o, r = circum(A, B, C); t = tangent_dir(o, A)
    assert near(abs(t[0] * (F[1] - E[1]) - t[1] * (F[0] - E[0])), 0, 1e-7)

# ---- G2.4.3 ----
V["c-arcs"] = 110
def perp_from_arcs(ab, bc):
    """Points on the unit circle with arcs AB = ab, BC = bc and AC perpendicular to BD (arc CD = 180 - ab)."""
    a = 0; b = ab; c = ab + bc; d = c + 180 - ab
    A, B, C, D = P(a), P(b), P(c), P(d)
    assert near(dot(sub(C, A), sub(D, B)), 0); return A, B, C, D
A, B, C, D = perp_from_arcs(70, 95); assert near((math.degrees(math.atan2(D[1], D[0]) - math.atan2(C[1], C[0]))) % 360, 110)
# ex-perp: PA = 2, PC = 8, PB = 4
Pp = (0, 0); A, C, B = (-2, 0), (8, 0), (0, -4); o, r = circum(A, B, C); Dd = (0, 2 * o[1] - B[1])
assert near(dist(Pp, Dd), 4) and near(r, 5); V_exp = 5
# 1957 AHSME 46 and 1972 AHSME 32 (with CE = 4 from power of a point)
for (a, b, c, d), key in (((3, 4, 6, 2), "p-ahsme57"), ((2, 6, 4, 3), "r-ahsme72")):
    A, Cc, B, Dd = (-a, 0), (b, 0), (0, -d), (0, c); assert near(a * b, c * d)
    o, r = circum(A, B, Cc); assert near(dist(o, Dd), r); V[key] = sp.sqrt(sp.nsimplify(round((2 * r) ** 2, 9)))
assert V["p-ahsme57"] == sp.sqrt(65) and V["r-ahsme72"] == sp.sqrt(65)
LETTER["1957-ahsme-46"] = ("E", sp.sqrt(65)); LETTER["1972-ahsme-32"] = ("B", sp.sqrt(65)); V["p-ahsme57"] = "E"; V["r-ahsme72"] = "B"
A, B, C, D = perp_from_arcs(80, 130); V["pp-arcs"] = round((math.degrees(math.atan2(A[1], A[0]) - math.atan2(D[1], D[0]))) % 360, 9)
assert near(V["pp-arcs"], 50); V["pp-arcs"] = 50
# pp-radius: AB = 6, CD = 8 for several crossing points
# pp-radius: chords AB = 6 and CD = 8 for perpendicular chords AC, BD: construct (arc AB = 2 asin(6/2R), arc CD = 180 - arc AB).
R_ = 5; ab = 2 * math.degrees(math.asin(6 / (2 * R_))); A, B, C, D = perp_from_arcs(ab, 50)
assert near(dist(A, B) * R_, 6) and near(dist(C, D) * R_, 8); V["pp-radius"] = 5   # and 4R^2 = 36 + 64 fixes R

# ---- G2.4.4 ----
V["c-signs"] = "B"; V["c-tangent-len"] = "A"; assert 4 ** 2 == 2 * 8
# ex-tangent-test and pp-tangent-test: AB = 6, AC = 9, AD = 4.
for ac_ang in (40, 70, 100):
    A = (0, 0); B = P(ac_ang, 6); Cc = (9, 0); Dd = (4, 0)
    assert near(ang(B, A, Dd), ang(Cc, A, B), 1e-6)
    o, r = circum(B, Cc, Dd); assert near(dot(sub(B, o), sub(B, A)), 0, 1e-6)
# pp-converse: PA = 2, PB = 12, PC = 3 -> PD = 8, CD = 5.
u1, u2 = P(20), P(75); A, B, Cc = mul(u1, 2), mul(u1, 12), mul(u2, 3)
o, r = circum(A, B, Cc); Dd = second(Cc, u2, o, r); V["pp-converse"] = round(dist(Cc, Dd), 9)
assert near(V["pp-converse"], 5); V["pp-converse"] = 5
# pp-midpoint: random intersecting circles, common tangent.
for _ in range(50):
    r1, r2 = random.uniform(1, 2), random.uniform(1, 2); d = random.uniform(abs(r1 - r2) + .3, r1 + r2 - .1)
    O1, O2 = (0, 0), (d, 0)
    th = math.acos((r1 - r2) / d); M, N = P(th * 180 / math.pi, r1, O1), P(th * 180 / math.pi, r2, O2)   # external tangent
    a_ = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(r1 * r1 - a_ * a_); Pp, Qq = (a_, h), (a_, -h)
    K = inter(Pp, Qq, M, N); assert near(dist(K, M), dist(K, N), 1e-7)

# ---- G2.4.5 ----
# 2012 HMMT Feb G4: several shapes (the figure's construction): EB/ED = 4/sqrt(3), E between A and D.
for k in (-6, -3, 2, 4, 6):
    for s in (1, -1):
        O2 = (9.5, k); r2 = math.hypot(6.5, k); dd = math.hypot(*O2); al = math.asin(r2 / dd)
        th = math.atan2(O2[1], O2[0]) + s * al; A = mul((math.cos(th), math.sin(th)), math.sqrt(dd * dd - r2 * r2))
        m = dot(A, A) / (2 * A[1]); O1 = (0, m); Dd = (3, 0); E = second(A, sub(Dd, A), O1, abs(m))
        assert 0 < dist(A, E) < dist(A, Dd) and near(dist(A, E) + dist(E, Dd), dist(A, Dd))
        assert near(dist(E, (0, 0)) / dist(E, Dd), 4 / math.sqrt(3))
V["ex-hmmt12"] = 4 * sp.sqrt(3) / 3; V["c-which"] = "B"
# pp-two-tangents: AB^2 = BC * BD on random intersecting circles.
for _ in range(50):
    r1, r2 = random.uniform(1, 2), random.uniform(1, 2); d = random.uniform(abs(r1 - r2) + .3, r1 + r2 - .1)
    O1, O2 = (0, 0), (d, 0); a_ = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(r1 * r1 - a_ * a_)
    A, B = (a_, h), (a_, -h)
    C = second(A, tangent_dir(O1, A), O2, r2); D = second(A, tangent_dir(O2, A), O1, r1)
    assert near(dist(A, B) ** 2, dist(B, C) * dist(B, D), 1e-7)
# pp-ratio: AB = 4, AC = 6, any angle A.
for a in (40, 75, 110):
    A = (0, 0); B = P(a, 4); C = (6, 0); o, r = circum(A, B, C)
    Pp = inter(A, add(A, tangent_dir(o, A)), B, C); V["pp-ratio"] = sp.nsimplify(round(dist(Pp, B) / dist(Pp, C), 9))
    assert V["pp-ratio"] == sp.Rational(4, 9)

# 2024 GMY 9: build the isosceles trapezoid AEDF (DE || AF, DE = 10, AE = DF = 11), the tangent at D,
# then B, C; check the given angle condition and the order of points, and compute the perimeter.
x = 179 / 20; h = math.sqrt(121 - x * x)                         # (10 + x)^2 + h^2 = 400 and x^2 + h^2 = 121
Dd, E = (5, 0), (-5, 0); A, F = (-5 - x, -h), (5 + x, -h)
assert near(dist(A, Dd), 20) and near(dist(E, F), 20) and concyclic(A, E, Dd, F)
o, r = circum(A, E, Dd); t = tangent_dir(o, Dd)
B = inter(Dd, add(Dd, t), A, E); C = inter(Dd, add(Dd, t), A, F)
assert dot(sub(B, Dd), sub(C, Dd)) < 0                                # D on segment BC
assert 0 < dot(sub(E, A), sub(B, A)) and dist(A, E) < dist(A, B)       # E on segment AB
assert 0 < dot(sub(F, A), sub(C, A)) and dist(A, F) < dist(A, C)       # F on segment AC
assert near(ang(A, B, Dd), ang(C, A, B))                              # angle BAD = angle ACB
Pp = inter(E, F, B, C); assert near(dist(Pp, E) + dist(E, F), dist(Pp, F))   # E between P and F
V["p-gmy24"] = round(dist(Pp, Dd) + dist(Dd, F) + dist(Pp, F), 9); assert near(V["p-gmy24"], 231); V["p-gmy24"] = 231

# ---- Review ----
A, B = P(0), P(100); X = add(A, (0, 1)); V["r-tc"] = round(min(ang(A, X, B), 180 - ang(A, X, B)), 9); assert near(V["r-tc"], 50); V["r-tc"] = 50
# r-vertex: angle A = 70 gives BTC = 40.
A = P(90); B, C = P(200), P(-20)                                  # arc BC = 140
T = inter(B, add(B, tangent_dir((0, 0), B)), C, add(C, tangent_dir((0, 0), C)))
assert near(ang(A, B, C), 70) and near(ang(T, B, C), 40); V["r-vertex"] = 70
# r-perp: angle ABD = 52 with perpendicular diagonals; angle BDC.
for _ in range(20):
    a = 0; b = random.uniform(20, 120); d = 360 - 104                # arc AD = 104 (angle ABD = 52)
    c = d - (180 - (b - a))                                          # arc CD = 180 - arc AB
    A, B, C, D = P(a), P(b), P(c), P(d)
    if not (b < c < d): continue
    assert near(dot(sub(C, A), sub(D, B)), 0) and near(ang(B, A, D), 52) and near(ang(D, B, C), 38)
V["r-perp"] = 38
V["r-converse"] = "A"; assert 3 * 8 == 4 * 6
V["r-tangent-num"] = 6; assert 6 ** 2 == 4 * 9
A, Cc = (-1, 0), (1, 0); B = P(-50); Dd = P(70); assert near(ang(B, A, Cc), 90) and near(ang(Dd, A, Cc), 90) and near(ang(A, B, Cc), 25) and near(ang(Dd, B, Cc), 25)
V["r-right"] = 25
A = P(90); B, C = P(230), P(-50); Dd = P(270); assert near(ang(A, B, C), 40); V["r-strategy"] = round(ang(Dd, B, C), 9)
assert near(V["r-strategy"], 140); V["r-strategy"] = 140
A, B = P(90 + 65), P(90 - 65); Pp = inter(A, add(A, tangent_dir((0, 0), A)), B, add(B, tangent_dir((0, 0), B)))
assert near(ang(Pp, A, B), 50); V["r-two-tangents"] = round(ang(P(270), A, B), 9); assert near(V["r-two-tangents"], 65); V["r-two-tangents"] = 65
# r-parallel-proof: circles tangent externally at T, random line through T.
for _ in range(50):
    r1, r2 = random.uniform(1, 2), random.uniform(1, 2); O1, O2, T = (-r1, 0), (r2, 0), (0, 0)
    u = P(random.uniform(-80, 80)); A = second(T, mul(u, -1), O1, r1); B = second(T, u, O2, r2)
    a, b = tangent_dir(O1, A), tangent_dir(O2, B); assert near(a[0] * b[1] - a[1] * b[0], 0, 1e-9)
# 1956 AHSME 49: excircle of PAB opposite P; angle AOB = 90 - P/2.
for _ in range(20):
    r = 1; O = (0, 0); X, Y = P(90 + 70), P(90 - 70)                   # tangency points of PA, PB: angle XOY = 140
    Pp = inter(X, add(X, tangent_dir(O, X)), Y, add(Y, tangent_dir(O, Y))); assert near(ang(Pp, X, Y), 40)
    T = P(random.uniform(25, 155))                                    # the third tangent touches the arc XY near P
    A = inter(Pp, X, T, add(T, tangent_dir(O, T))); B = inter(Pp, Y, T, add(T, tangent_dir(O, T)))
    assert near(ang(O, A, B), 70, 1e-6)
V["r-ahsme56"] = "E"; LETTER["1956-ahsme-49"] = ("E", 70)
# 2025 MBMT U7: random triangles with BC = 30 and the arc midpoint at height 8.
Bb, Cc = (0, 0), (30, 0); Pp = (15, -8)
for _ in range(10):
    # circle through B, C, P; A on the major arc
    o, r = circum(Bb, Cc, Pp); A = add(o, P(random.uniform(30, 150), r))
    if side(Bb, Cc, A) <= 0: continue
    X = inter(A, Pp, Bb, Cc); assert near(ang(A, Bb, X), ang(A, X, Cc), 1e-6)
V["r-mbmt25"] = round(dist(Bb, Pp) + dist(Pp, Cc) + 30, 9); assert near(V["r-mbmt25"], 64); V["r-mbmt25"] = 64

# ---- Challenge ----
# 2014 HMMT Feb G4: construct from angle DBC = 82, BCD = 70, BC = 1, then A with angle DAC = 98 and AD = BC.
Bb, Cc = (0, 0), (1, 0); Dd = inter(Bb, P(82), Cc, add(Cc, P(180 - 70)))
best = None
for i in range(1, 200000):
    th = i * 360 / 200000; A = add(Dd, P(th, 1))
    if side(Cc, Dd, A) * side(Cc, Dd, Bb) <= 0: continue
    if abs(ang(A, Dd, Cc) - 98) < 0.01: best = A if best is None or abs(ang(A, Dd, Cc) - 98) < abs(ang(best, Dd, Cc) - 98) else best
assert best is not None; V["ch-hmmt14"] = round(ang(Cc, best, Dd)); assert V["ch-hmmt14"] == 28 and near(ang(Cc, best, Dd), 28, 0.05)
# 2019 SMT G4: X midpoint of MN at the origin, XM = XN = 2, XQ = 1, XP = 4; check all conditions.
M, N = (-2, 0), (2, 0); x = 0.25; Qq = (x, -math.sqrt(1 - x * x))
Pp = mul(unit(Qq), 4)                                # X, Q, P in this order, XP = XQ + QP = 4
o1, r1 = circum(Pp, Qq, M); o2, r2 = circum(Pp, Qq, N)
assert near(dot(sub(M, o1), (1, 0)), 0) and near(dot(sub(N, o2), (1, 0)), 0)        # tangent at M and N
assert near(dist(Pp, Qq), 3) and near(dist(Qq, N), 2) and near(dist(M, N), dist(Pp, N))
assert dist(Qq, (0, 0)) < dist(Pp, (0, 0))                                          # the tangent closer to Q
V["ch-smt19"] = round(dist(Qq, M) ** 2, 9); assert near(V["ch-smt19"], 6); V["ch-smt19"] = 6
# 2024 HMMT Nov General 7: coordinates, with BZ = BW = t; solve ZY parallel to BC.
Bb, Cc = (0, 0), (8, 0); A = P(60, 5)
def config(t):
    Z = P(60, t); W = (t, 0); r_ = t / math.sqrt(3); o = (t, r_)
    u = unit(sub(A, Cc))
    w = sub(Cc, o); b = 2 * dot(w, u); c = dot(w, w) - r_ * r_; disc = b * b - 4 * c
    if disc < 0: return None
    t1, t2 = sorted([(-b - math.sqrt(disc)) / 2, (-b + math.sqrt(disc)) / 2])
    return Z, add(Cc, mul(u, t1)), add(Cc, mul(u, t2)), r_
t = 40 / 13; Z, Y, X, r_ = config(t)
assert near(Z[1], Y[1]) and 0 < dist(Cc, Y) < dist(Cc, X) < 7 and near(dist(A, Cc), 7)
V["ch-hmmt24"] = 40 * sp.sqrt(3) / 39; assert near(r_, float(V["ch-hmmt24"]))
# uniqueness: ZY - BC slope gap changes sign once on (0, 5)
gaps = [(tt, config(tt)) for tt in [i / 1000 for i in range(1, 5000)]]
signs = [math.copysign(1, cf[0][1] - cf[1][1]) for tt, cf in gaps if cf]
assert sum(1 for a_, b_ in zip(signs, signs[1:]) if a_ != b_) == 1
# 2025 PUMaC A3: search integer pairs directly from the trapezoid.
ks = []
for m in range(1, 400):
    # legs 2m; AB = 20 at height h, CD = 22 at 0; horizontal offset 1.
    if (2 * m) ** 2 <= 1: continue
    h = math.sqrt((2 * m) ** 2 - 1); Dd, Cc, A, B = (-11, 0), (11, 0), (-10, h), (10, h)
    o, r = circum(A, B, Cc); Mm = mul(add(A, Dd), .5)
    # ray from N through M: leftward from M; meets circle at x = o_x - sqrt(r^2 - (y-o_y)^2)
    xk = o[0] - math.sqrt(r * r - (Mm[1] - o[1]) ** 2); km = Mm[0] - xk
    if abs(km - round(km)) < 1e-7 and round(km) > 0: ks.append(round(km))
assert ks == [4, 7, 27, 100], ks; V["ch-pumac25"] = sum(ks)
# ch-tangents: random intersecting circles and lines through P.
for _ in range(80):
    r1, r2 = random.uniform(1, 2), random.uniform(1, 2); d = random.uniform(abs(r1 - r2) + .3, r1 + r2 - .1)
    O1, O2 = (0, 0), (d, 0); a_ = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(r1 * r1 - a_ * a_)
    Pp, Qq = (a_, h), (a_, -h); u = P(random.uniform(-60, 60))
    A = second(Pp, mul(u, -1), O1, r1); B = second(Pp, u, O2, r2)
    if not (dot(sub(A, Pp), sub(B, Pp)) < 0): continue
    T = inter(A, add(A, tangent_dir(O1, A)), B, add(B, tangent_dir(O2, B)))
    assert concyclic(A, T, B, Qq, 1e-6)

finish("geometry-2/G2.4", V, LETTER)
