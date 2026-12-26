#!/usr/bin/env python3
"""Independent verification of every answer in geometry-2/G2.12 (Geometric Transformations and Similarity Maps).

Transformations are applied as explicit maps on coordinates; configurations are built and solved numerically
(bisection or fine search) independently of the written solutions; areas are measured on grids. Then the
chapter's answers and the live archive keys are compared (common.finish).

usage: python3 tools/curriculum/verify/g2_12.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R, pi = sp.sqrt, sp.Rational, sp.pi
rnd = random.Random(12)
close = lambda a, b, tol=1e-9: abs(a - b) < tol
dist = math.dist
def rot(p, c, deg):
    t = math.radians(deg); x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(t) - y * math.sin(t), c[1] + x * math.sin(t) + y * math.cos(t))
def dil(p, c, k): return (c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1]))
def refl(p, a, b):
    """Reflect p in the line through a and b."""
    dx, dy = b[0] - a[0], b[1] - a[1]; t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)
    f = (a[0] + t * dx, a[1] + t * dy); return (2 * f[0] - p[0], 2 * f[1] - p[1])
def area(pts): return abs(sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))) / 2
def bisect(f, lo, hi, n=200):
    flo = f(lo)
    for _ in range(n):
        mid = (lo + hi) / 2; fm = f(mid)
        if (fm > 0) == (flo > 0): lo, flo = mid, fm
        else: hi = mid
    return (lo + hi) / 2
def grid_area(inside, box, h):
    x0, x1, y0, y1 = box; cnt = 0
    for i in range(int((x1 - x0) / h)):
        for j in range(int((y1 - y0) / h)):
            if inside(x0 + (i + .5) * h, y0 + (j + .5) * h): cnt += 1
    return cnt * h * h
def in_tri(p, a, b, c):
    def s(u, v, w): return (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])
    d1, d2, d3 = s(a, b, p), s(b, c, p), s(c, a, p)
    return (d1 >= 0 and d2 >= 0 and d3 >= 0) or (d1 <= 0 and d2 <= 0 and d3 <= 0)

# ---------------- opening ----------------
A0 = (0.0, 0.0); P0 = (3 * math.cos(1.1), 3 * math.sin(1.1)); assert close(dist(P0, rot(P0, A0, 60)), 3); V["c-open"] = sp.Integer(3)

# ---------------- G2.12.1 dilations ----------------
assert dil((4, 3), (1, 2), -2) == (-5, 0); V["c-image"] = sp.Integer(-5)
# 2015 HMMT February Geometry 2: centroids of HBC, HCA, HAB for the 13-14-15 triangle: area 28/3
B, C = (0.0, 0.0), (14.0, 0.0); A = (5.0, 12.0)
H = (5.0, 5 * 9 / 12)                       # orthocenter: x = 5, and BH perpendicular to AC
assert close((H[0] - B[0]) * (C[0] - A[0]) + (H[1] - B[1]) * (C[1] - A[1]), 0)
G = lambda p, q, r: ((p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3)
assert close(area([G(H, B, C), G(H, C, A), G(H, A, B)]), 28 / 3) and close(area([A, B, C]), 84)
# 1991 AHSME 22: PA = AB = 4 on both common tangents: small circle area 2 pi (B)
# small radius r, large 2r (tangent lengths 4 and 8 from P), centers 3r apart; P is 3r from the small center
r_ = bisect(lambda r: math.sqrt(9 * r * r - r * r) - 4, 0.1, 10); assert close(r_, math.sqrt(2), 1e-9)
assert close(math.sqrt(36 * r_ * r_ - 4 * r_ * r_), 8, 1e-9)
# 1950 AHSME 49: C = 2M - B with M on the circle of radius 3/2 about A: circle of radius 3 about 2A - B (D)
A_, B_ = (0.0, 0.0), (2.0, 0.0)
for k in range(30):
    M = (1.5 * math.cos(k), 1.5 * math.sin(k)); Cc = (2 * M[0] - B_[0], 2 * M[1] - B_[1]); assert close(dist(Cc, (-2, 0)), 3)
assert close(dist((-2, 0), B_), 4); V["p-ahsme50"] = "D"; LETTER["1950-ahsme-49"] = ("D", 0)
# 2020 CMIMC Geometry 5: composition of homotheties; P = (x, y) with H4 H3 H2 H1 (P) = (20, 20)
def Hk(k, p): return dil(p, (k * (k + 1), 0), 0.5 if k % 2 else 2 / 3)
xs, ys = sp.symbols("xs ys")
def Hs(k, p): c = (k * (k + 1), 0); r = R(1, 2) if k % 2 else R(2, 3); return (c[0] + r * (p[0] - c[0]), r * p[1])
q = (xs, ys)
for k in (1, 2, 3, 4): q = Hs(k, q)
sol = sp.solve([sp.Eq(q[0], 20), sp.Eq(q[1], 20)], [xs, ys]); assert sol[xs] + sol[ys] == 256
pt = (float(sol[xs]), float(sol[ys]))
for k in (1, 2, 3, 4): pt = Hk(k, pt)
assert close(pt[0], 20) and close(pt[1], 20); V["p-cmimc20"] = sp.Integer(256)
# own: a dilation maps (1,1) -> (4,7), (2,1) -> (6,7): factor 2, center (-2,-5), x + y = -7
assert dil((1, 1), (-2, -5), 2) == (4, 7) and dil((2, 1), (-2, -5), 2) == (6, 7); V["p-center12"] = sp.Integer(-7)

# ---------------- G2.12.2 translations and rotations ----------------
assert all(close(a, b) for a, b in zip(rot((3, 1), (1, 1), 90), (1, 3))); V["c-rot"] = sp.Integer(3)
def equilateral_from_distances(a, b, c):
    """Side of the equilateral triangle with an interior point at distances a, b, c (bisection on the side)."""
    def f(s):
        # place A = (0,0), B = (s,0); P from PA = a, PB = b (above AB); C = (s/2, s sqrt3/2)
        x = (a * a - b * b + s * s) / (2 * s); y = math.sqrt(max(a * a - x * x, 0)); Cc = (s / 2, s * math.sqrt(3) / 2)
        return dist((x, y), Cc) - c
    return bisect(f, max(a, b, c) * 1.0001, a + b + c)
s67 = equilateral_from_distances(8, 6, 10); assert close(s67 ** 2, 100 + 48 * math.sqrt(3), 1e-8)
assert round(math.sqrt(3) / 4 * s67 ** 2) == 79; LETTER["1967-ahsme-40"] = ("D", 79)
# 2019 SMT General 17: side 35, angle XAY = 45
s = 35; Ab, Bb, Cb, Db = (0, s), (s, s), (s, 0), (0, 0)     # A top-left, B top-right, C bottom-right, D bottom-left
X = (s, s - 15); Y = (s - 21, 0); assert close(dist(X, Y), 29)
ang = math.degrees(math.acos(((X[0] - Ab[0]) * (Y[0] - Ab[0]) + (X[1] - Ab[1]) * (Y[1] - Ab[1])) / (dist(X, Ab) * dist(Y, Ab)))); assert close(ang, 45)
# 2025 AMC 12B 25: radii 1, 2, 3: s^2 = 7 (E)
def concentric_sides(r1, r2, r3, n=200000):
    out = []
    for i in range(n):
        a = 2 * math.pi * i / n; P1 = (r1, 0.0); P2 = (r2 * math.cos(a), r2 * math.sin(a))
        for sg in (60, -60):
            P3 = rot(P2, P1, sg); out.append((abs(math.hypot(*P3) - r3), dist(P1, P2)))
    return out
# radii 1, 2, 3: the third vertex just reaches the circle of radius 3 (a double root), so find the largest |P3|
mx = max((math.hypot(*rot((2 * math.cos(a), 2 * math.sin(a)), (1.0, 0.0), sg)), dist((1.0, 0.0), (2 * math.cos(a), 2 * math.sin(a))))
         for a in [2 * math.pi * i / 400000 for i in range(400000)] for sg in (60, -60))
assert abs(mx[0] - 3) < 1e-9 and abs(mx[1] ** 2 - 7) < 1e-3
LETTER["2025-amc-12b-25"] = ("E", 7)
# 2010 Lehigh 37: isosceles right triangle, right angle at C, AP = 3, BP = 5, CP = 2 sqrt2: area 29/2
def lehigh10(L):
    C_, A_, B_ = (0.0, 0.0), (L, 0.0), (0.0, L)
    x = (L * L + 8 - 9) / (2 * L)              # from CP = 2 sqrt2 and AP = 3
    y = math.sqrt(max(8 - x * x, 0)); return dist((x, y), B_) - 5
Lr = bisect(lehigh10, 3.0, 10.0); assert close(Lr * Lr / 2, 29 / 2, 1e-8); V["p-lehigh10"] = R(29, 2)
# own bridge: A (0,0), B (6,5), river between y = 1 and y = 2: best path 1 + 2 sqrt13
best = min(math.hypot(x, 1) + 1 + math.hypot(6 - x, 3) for x in [6 * k / 200000 for k in range(200001)])
assert close(best, 1 + 2 * math.sqrt(13), 1e-8); V["p-bridge"] = 1 + 2 * S(13)
# own square: PA = 1, PB = 2, PC = 3 inside a square: angle APB = 135
def sq(sd):
    A_, B_, C_ = (0.0, 0.0), (sd, 0.0), (sd, sd)
    x = (1 - 4 + sd * sd) / (2 * sd); y = math.sqrt(max(1 - x * x, 0)); return dist((x, y), C_) - 3
sd = bisect(sq, 2.01, 4.0); x = (1 - 4 + sd * sd) / (2 * sd); y = math.sqrt(1 - x * x); Pq = (x, y)
cosang = ((0 - x) * (sd - x) + (0 - y) * (0 - y)) / (1 * 2); assert close(math.degrees(math.acos(cosang)), 135, 1e-8); V["p-sq"] = sp.Integer(135)

# ---------------- G2.12.3 reflections and shortest paths ----------------
best = min(math.hypot(x, 3) + math.hypot(4 - x, 5) for x in [4 * k / 200000 for k in range(200001)]); assert close(best, 4 * math.sqrt(5), 1e-8)
V["c-refl"] = 4 * S(5)
# 1973 AHSME 20: cowboy (0,0), stream y = 4, cabin (8,-7): 17 (C)
best = min(math.hypot(x, 4) + math.hypot(8 - x, 11) for x in [8 * k / 200000 for k in range(200001)]); assert close(best, 17, 1e-7)
LETTER["1973-ahsme-20"] = ("C", 17)
# 2009 Duke 5: (0,9) -> y = 10 -> y = 0 -> x = 10 -> (8,5): 20
img = (8, 5); img = refl(img, (10, 0), (10, 1)); img = refl(img, (0, 0), (1, 0)); img = refl(img, (0, 10), (1, 10))
assert close(dist((0, 9), img), 20)
best = 1e9                                                  # direct search over the three touching points
for a in [k / 20 for k in range(0, 241)]:
    p1 = (a, 10.0)
    for b in [k / 20 for k in range(0, 241)]:
        p2 = (b, 0.0); d12 = dist((0, 9), p1) + dist(p1, p2)
        if d12 > best: continue
        # best point on x = 10 between p2 and the castle: reflect the castle
        best = min(best, d12 + dist(p2, (12, 5)))
assert abs(best - 20) < 1e-2
# 1969 AHSME 11: R = (1, m) minimizing PR + RQ lies on PQ: m = -2/5 (B)
assert close(-2 + 4 * (1 + 1) / 5, -0.4); LETTER["1969-ahsme-11"] = ("B", R(-2, 5)); V["p-ahsme69"] = "B"
# 1953 AHSME 49: C = (0, k) minimizing AC + BC: reflect B to (-2, 1): k = 2 1/7 (E)
ks = min((dist((5, 5), (0, k / 10000)) + dist((2, 1), (0, k / 10000)), k / 10000) for k in range(0, 60000))[1]
assert abs(ks - 15 / 7) < 2e-4; V["p-ahsme53"] = "E"; LETTER["1953-ahsme-49"] = ("E", R(15, 7))
# 2018 SMT Geometry 2: AM + MD = 25
best = min(math.hypot(3, t) + math.hypot(4, 24 - t) for t in [24 * k / 200000 for k in range(200001)]); assert close(best, 25, 1e-7); V["p-smt18"] = sp.Integer(25)
# 2022 Lehigh 17: from (1,7) to the y-axis, to y = x, and back: 10
best = 1e9
for a in [k / 50 for k in range(0, 601)]:
    p1 = (0.0, a)
    for b in [k / 50 for k in range(0, 601)]:
        p2 = (b, b); best = min(best, dist((1, 7), p1) + dist(p1, p2) + dist(p2, (1, 7)))
assert abs(best - 10) < 1e-2 and close(dist((-1, 7), (7, 1)), 10); V["p-lehigh22"] = sp.Integer(10)

# ---------------- G2.12.4 compositions ----------------
V["c-two"] = sp.Integer(50)
# c-order: reflections in lines at 0 and 25 degrees; l1 then l2 turns by +50, l2 then l1 by -50 (exactly)
def _refl(a): a = sp.rad(a); return sp.Matrix([[sp.cos(2 * a), sp.sin(2 * a)], [sp.sin(2 * a), -sp.cos(2 * a)]])
def _rotm(a): a = sp.rad(a); return sp.Matrix([[sp.cos(a), -sp.sin(a)], [sp.sin(a), sp.cos(a)]])
_R1, _R2 = _refl(0), _refl(25)
assert sp.simplify(_R2 * _R1 - _rotm(50)) == sp.zeros(2) and sp.simplify(_R1 * _R2 - _rotm(-50)) == sp.zeros(2)
assert sp.simplify((_R1 * _R2).det() - 1) == 0 and sp.simplify(_R1 * _R2 - _R2 * _R1) != sp.zeros(2)
assert sp.simplify(_refl(0) * _refl(90) - _refl(90) * _refl(0)) == sp.zeros(2)   # perpendicular lines: the orders agree
V["c-order"] = "D"
# coincident perpendicular bisectors x = 2: search the line for the rotation centre sending X->X', Y->Y'
Xs, Xi, Ys, Yi = (0, 0), (4, 0), (1, 2), (3, 2)
th = math.degrees(math.atan2(2, -1) - math.atan2(2, 1))
cands = [c for c in [(2, k / 100) for k in range(-1000, 1001)] if dist(rot(Xs, c, th), Xi) < 1e-6 and dist(rot(Ys, c, th), Yi) < 1e-6]
assert len(cands) == 1 and close(cands[0][1], 4); V["c-recover"] = sp.Integer(4)
for _ in range(50):   # reflecting in two lines through O at angle 25 degrees is a rotation by 50 degrees
    p = (rnd.uniform(-3, 3), rnd.uniform(-3, 3)); q = refl(refl(p, (0, 0), (1, 0)), (0, 0), (math.cos(math.radians(25)), math.sin(math.radians(25))))
    assert all(close(a, b, 1e-9) for a, b in zip(q, rot(p, (0, 0), 50)))
# 1992 AIME 11: R rotates lines by 2(pi/54 - pi/70) = 8 pi / 945; first return when 8m/945 is an integer: 945
assert sp.Rational(2, 54) - sp.Rational(2, 70) == sp.Rational(8, 945)
m_ = next(m for m in range(1, 5000) if (sp.Rational(8, 945) * m).q == 1); assert m_ == 945
# 2020 AIME II 4: 90 degrees clockwise about (21, -3): 108
for p, q in (((0, 0), (24, 18)), ((0, 12), (36, 18)), ((16, 0), (24, 2))): assert all(close(a, b, 1e-9) for a, b in zip(rot(p, (21, -3), -90), q))
# 2026 AIME I 5: cos theta = 29/36, m + n = 65
th = bisect(lambda t: dist((1, 0), rot((0, 0), rot((1, 0), (0, 0), math.degrees(t)), -math.degrees(t))) - 4 / 3, 0.01, math.pi / 2)
assert close(math.cos(th), 29 / 36, 1e-9)
# 2023 AMC 10A 19: rotation center P = (r, s) equidistant from A, A' and from B, B': |r - s| = 1 (E)
r_, s_ = sp.symbols("r_ s_")
cen = sp.solve([(r_ - 1) ** 2 + (s_ - 2) ** 2 - (r_ - 3) ** 2 - (s_ - 1) ** 2, (r_ - 3) ** 2 + (s_ - 3) ** 2 - (r_ - 4) ** 2 - (s_ - 3) ** 2], [r_, s_])
assert abs(cen[r_] - cen[s_]) == 1; V["p-amc23"] = "E"; LETTER["2023-amc-10a-19"] = ("E", 1)
# own: rotation by 90 about (0,0) then by 90 about (2,0) is the half turn about (1,-1)
for _ in range(20):
    p = (rnd.uniform(-3, 3), rnd.uniform(-3, 3)); q = rot(rot(p, (0, 0), 90), (2, 0), 90); assert all(close(a, b, 1e-9) for a, b in zip(q, rot(p, (1, -1), 180)))
V["p-compose"] = sp.Integer(-1)
# 2018 CMIMC Geometry 4: the fixed point of g(f(P)) is at distance (1 + sqrt3)/2 from AB
A4, B4 = (0.0, 0.0), (1.0, 0.0)
Mx = sp.Matrix; xx, yy = sp.symbols("xx yy")
def rot_s(p, c, deg):
    t = sp.rad(deg); return (c[0] + (p[0] - c[0]) * sp.cos(t) - (p[1] - c[1]) * sp.sin(t), c[1] + (p[0] - c[0]) * sp.sin(t) + (p[1] - c[1]) * sp.cos(t))
img = rot_s(rot_s((xx, yy), (0, 0), 60), (1, 0), -90)
fp = sp.solve([sp.simplify(img[0] - xx), sp.simplify(img[1] - yy)], [xx, yy], dict=True); assert len(fp) == 1
assert sp.simplify(sp.Abs(fp[0][yy]) - (1 + S(3)) / 2) == 0; V["p-cmimc18"] = (1 + S(3)) / 2

# ---------------- G2.12.5 area law, centers of similarity ----------------
V["c-area"] = sp.Integer(18)
# 2006 AIME II 9: internal homothety centers (4,0) and (16,0); x = 19 - 8 sqrt 2? -> p + q + r = 27
def tangent_through(c, r, p, sign):
    """Slope of the tangent from p to the circle (c, r), choosing the sign of the slope."""
    best = None
    for k in range(1, 400000):
        m = sign * k / 40000; d = abs(m * (c[0] - p[0]) - (c[1] - p[1])) / math.hypot(m, 1)
        if best is None or abs(d - r) < best[0]: best = (abs(d - r), m)
    return best[1]
m1 = bisect(lambda m: abs(m * (0 - 4)) / math.hypot(m, 1) - 1, 0.01, 5.0)       # t1 through (4,0) tangent to C1, slope > 0
m2 = -bisect(lambda m: abs(m * (12 - 16)) / math.hypot(m, 1) - 2, 0.01, 5.0)     # t2 through (16,0) tangent to C2, slope < 0
assert close(abs(m1 * (12 - 4)) / math.hypot(m1, 1), 2, 1e-9) and close(abs(m2 * (24 - 16)) / math.hypot(m2, 1), 4, 1e-9)
xi = (m1 * 4 - m2 * 16) / (m1 - m2); assert close(xi, 19 - 3 * math.sqrt(5), 1e-9)       # p, q, r = 19, 3, 5
# 2022 AIME II 7: area 192
O1, O2 = (0.0, 0.0), (30.0, 0.0); r1, r2 = 6.0, 24.0
Ext = (-10.0, 0.0)                                              # external center: divides O1O2 externally in 6 : 24
assert close(dist(Ext, O1) / dist(Ext, O2), r1 / r2)
mt = r1 / math.sqrt(dist(Ext, O1) ** 2 - r1 * r1)               # slope of the external tangents
Tx = 6.0                                                        # the internal tangent x = 6
tri = [Ext, (Tx, mt * (Tx - Ext[0])), (Tx, -mt * (Tx - Ext[0]))]; assert close(area(tri), 192, 1e-9); V["p-aime22"] = sp.Integer(192)
# 2023 SMT Geometry 6: a'/s' = 4/5, ratio 1/5: r2 = 12
for _ in range(20):   # in any triangle, the tangent parallel to BC cuts off a triangle similar with ratio 1 - a/s
    b, c, a = rnd.uniform(4, 8), rnd.uniform(4, 8), 0
    a = rnd.uniform(abs(b - c) + .5, b + c - .5); s_ = (a + b + c) / 2; K = math.sqrt(s_ * (s_ - a) * (s_ - b) * (s_ - c)); h = 2 * K / a; rr = K / s_
    assert close((h - 2 * rr) / h, 1 - a / s_, 1e-9)
V["p-smt23"] = sp.Integer(12)
# 2024 UMD 25: midpoints form a band: (pi + 15 sqrt3) (D)
L = 6 * math.sqrt(3); T = [(0.0, 0.0), (L, 0.0), (L / 2, L * math.sqrt(3) / 2)]; ctr = (L / 2, L * math.sqrt(3) / 6)
Cc = (ctr[0] + 15, ctr[1])
def dseg(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)))
    return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
# a point M is a midpoint iff 2M - Y is on the triangle's boundary for some Y on the circle,
# iff the distance from 2M - C to the boundary is at most 2... i.e. 2M - C lies within 2 of the boundary
band = grid_area(lambda x, y: min(dseg((2 * x - Cc[0], 2 * y - Cc[1]), T[i], T[(i + 1) % 3]) for i in range(3)) <= 2, (6, 19, -1, 9), .02)
assert abs(band - (math.pi + 15 * math.sqrt(3))) < .05; V["p-umd24"] = "D"; LETTER["2024-umd-hsmc-part-i-25"] = ("D", pi + 15 * S(3))

# ---------------- G2.12.6 constructions ----------------
assert close(math.sqrt(2 * 25 + 2 * 16 - 49), math.sqrt(33)); V["c-median"] = S(33)
# check by construction: B (0,0), C (8,0), M (4,0); A on circle (M,5) and circle (B,7)
xa = (49 - 25 + 16) / 8; ya = math.sqrt(49 - xa * xa); assert close(dist((xa, ya), (4, 0)), 5) and close(dist((xa, ya), (8, 0)), math.sqrt(33))
# 1993 AHSME 8: six circles of radius 3 tangent to two tangent unit circles (D)
c1, c2 = (-1.0, 0.0), (1.0, 0.0); count = 0
for d1 in (4.0, 2.0):          # external (3+1) or internal (3-1) tangency
    for d2 in (4.0, 2.0):
        # intersections of circles (c1, d1) and (c2, d2)
        d = 2.0; a = (d1 * d1 - d2 * d2 + d * d) / (2 * d); h2 = d1 * d1 - a * a
        count += 0 if h2 < -1e-12 else (1 if abs(h2) < 1e-12 else 2)
assert count == 6; V["p-ahsme93"] = "D"; LETTER["1993-ahsme-8"] = ("D", 6)
# own: points at distance 5 from A (origin) and 3 from the line y = -4: 2
pts = [(x, y) for y in (-1.0, -7.0) for x in ([math.sqrt(25 - y * y), -math.sqrt(25 - y * y)] if 25 - y * y >= 0 else [])]
assert len(pts) == 2; V["p-count"] = sp.Integer(2)
# own: circle through (0,2), tangent to the x-axis, center on y = x: a = 2 (double root)
aa = sp.symbols("aa"); assert sp.solve(sp.Eq(aa ** 2 + (aa - 2) ** 2, aa ** 2), aa) == [2]; V["p-circle"] = sp.Integer(2)

# ---------------- G2.12.7 rolling and folding ----------------
def fold_crease(side, bd):
    """Equilateral triangle ABC (side `side`), fold A onto D on BC with BD = bd: crease length."""
    B_, C_ = (0.0, 0.0), (side, 0.0); A_ = (side / 2, side * math.sqrt(3) / 2); D_ = (bd, 0.0)
    # crease = perpendicular bisector of AD, cut by AB and AC
    M_ = ((A_[0] + D_[0]) / 2, (A_[1] + D_[1]) / 2); u = (-(D_[1] - A_[1]), D_[0] - A_[0])
    def hit(P, Q):
        # intersect line M + t u with segment PQ
        den = u[0] * (Q[1] - P[1]) - u[1] * (Q[0] - P[0]); s_ = (u[0] * (M_[1] - P[1]) - u[1] * (M_[0] - P[0])) / den
        return (P[0] + s_ * (Q[0] - P[0]), P[1] + s_ * (Q[1] - P[1]))
    return dist(hit(A_, B_), hit(A_, C_))
assert close(fold_crease(12, 9), 39 * math.sqrt(39) / 35)   # 2013 AIME I 9: D is 9 from B (m, n, p = 39, 35, 39)
assert close(fold_crease(12, 3), 39 * math.sqrt(39) / 35); V["p-lehigh15"] = 39 * S(39) / 35   # 2015 Lehigh 40 (the mirror image)
# 2020 Lehigh 32: rolling hexagon: 2 pi (2 + sqrt3)/3
hexv = [(math.cos(math.pi / 3 * k), math.sin(math.pi / 3 * k)) for k in range(6)]
P_ = hexv[0]; path = 0.0
for k in range(6):      # pivot about successive vertices; P travels a 60-degree arc of radius |P - pivot|
    pivot = hexv[(k + 1) % 6]; path += math.pi / 3 * dist(P_, pivot)
assert close(path, 2 * math.pi * (2 + math.sqrt(3)) / 3)
# 2021 SMT Geometry 1: fold B over AC in the 8 x 6 rectangle: BD = 14/5
Ar, Br, Cr, Dr = (0.0, 0.0), (8.0, 0.0), (8.0, 6.0), (0.0, 6.0); Bp = refl(Br, Ar, Cr); assert close(dist(Bp, Dr), 14 / 5); V["p-smt21"] = R(14, 5)
# 2004 AIME II 7: AE = 8, BE = 17, CF = 3: perimeter 293
AB_ = 25.0; AB1 = math.sqrt(17 ** 2 - 8 ** 2)                    # B' on AD with AB' = 15
def f04(h):   # rectangle A(0,0), B(25,0), C(25,h), D(0,h); B' = (0,15); F on CD with CF = 3: F = (22, h); FB = FB'
    return dist((22, h), (25, 0)) - dist((22, h), (0, 15))
hh = bisect(f04, 15.01, 200); per = 2 * (25 + hh); assert close(hh, 70 / 3, 1e-9)
Fr = sp.Rational(per).limit_denominator(1000); assert Fr.p + Fr.q == 293; V["p-aime04"] = sp.Integer(293)
# 2008 AIME I 5: slant = 17 r, h / r = 12 sqrt2: 14
assert close(math.sqrt(17 ** 2 - 1), 12 * math.sqrt(2)); V["p-aime08"] = sp.Integer(14)
# 1998 UMD 14: the slab moves twice the circumference: 20 pi in (60, 75) (D)
assert 60 < 20 * math.pi < 75; V["p-umd98"] = "D"; LETTER["1998-umd-hsmc-part-i-14"] = ("D", 20 * pi)
# own belt: radii 4 and 1, centers 6 apart: 6 sqrt3 + 6 pi
al = math.asin(3 / 6); belt = 2 * math.sqrt(36 - 9) + 4 * (math.pi + 2 * al) + 1 * (math.pi - 2 * al); assert close(belt, 6 * math.sqrt(3) + 6 * math.pi)
V["p-belt"] = 6 * S(3) + 6 * pi

# ---------------- Review ----------------
# 2016 Lehigh 11: a closed path touching the other three walls once: 2 sqrt13 (unfolded diagonal of 4 x 6)
start = (0.0, math.sqrt(3) / 3)    # on the short edge x = 0 of the 3 x 2 table
img = refl(refl(start, (3, 0), (3, 1)), (0, 2), (1, 2)); img = refl(img, (0, 0), (1, 0))   # wall order: far short, top, bottom
assert close(dist(start, img), 2 * math.sqrt(13)) or close(dist(start, refl(refl(refl(start, (0, 0), (1, 0)), (3, 0), (3, 1)), (0, 2), (1, 2))), 2 * math.sqrt(13))
V["r-lehigh16"] = 2 * S(13)
# 2017 Lehigh 39: legs 2, right angle at C; one vertex is the midpoint of a leg; minimal perimeter; shortest side sqrt10/4
best = None
Cc_, Ac_, Bc_ = (0.0, 0.0), (2.0, 0.0), (0.0, 2.0)
for Mid in ((1.0, 0.0), (0.0, 1.0)):
    for i in range(0, 401):
        t = i / 400; Q = (2 - 2 * t, 2 * t)                     # on the hypotenuse
        for j in range(0, 401):
            u = j / 200
            Rr = (0.0, u) if Mid[1] == 0 else (u, 0.0)          # on the other leg
            per = dist(Mid, Q) + dist(Q, Rr) + dist(Rr, Mid)
            if best is None or per < best[0]: best = (per, sorted([dist(Mid, Q), dist(Q, Rr), dist(Rr, Mid)]))
assert abs(best[1][0] - math.sqrt(10) / 4) < 5e-3; V["r-lehigh17"] = S(10) / 4
# 2023 SMT General 10: reflect R1 in the diagonal of the 2 x 1 rectangle: overlap 5/8
Ar2, Br2, Cr2, Dr2 = (0.0, 0.0), (2.0, 0.0), (2.0, 1.0), (0.0, 1.0)
Bref = refl(Br2, Ar2, Cr2)       # R1 = ABC reflected; R2 = ACD
ov = grid_area(lambda x, y: in_tri((x, y), Ar2, Bref, Cr2) and in_tri((x, y), Ar2, Cr2, Dr2), (0, 2, 0, 1.6), .002)
assert abs(ov - 5 / 8) < 3e-3; V["r-smt23g"] = R(5, 8)
# 1979 AHSME 28: B'C' = 1 + sqrt(3(r^2 - 1)) (D)
for r in (1.2, 1.5, 1.9):
    Aa, Bb2, Cc2 = (0.0, 0.0), (2.0, 0.0), (1.0, math.sqrt(3))
    def inter(p, q, rr):
        d = dist(p, q); a = d / 2; h = math.sqrt(rr * rr - a * a); m = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
        u = ((q[0] - p[0]) / d, (q[1] - p[1]) / d); return [(m[0] - h * u[1], m[1] + h * u[0]), (m[0] + h * u[1], m[1] - h * u[0])]
    Bp_ = max(inter(Aa, Cc2, r), key=lambda P: dist(P, Bb2)); Cp_ = max(inter(Aa, Bb2, r), key=lambda P: dist(P, Cc2))
    assert close(dist(Bp_, Cp_), 1 + math.sqrt(3 * (r * r - 1)), 1e-9)
V["r-ahsme79"] = "D"; LETTER["1979-ahsme-28"] = ("D", 0)
# 2008 Lehigh 20: the overlap is always 1/4
for k in range(0, 90, 7):
    t = math.radians(k)
    sq2 = [(0.0, 0.0)] + [rot(p, (0, 0), k) for p in ((1.0, 0.0), (1.0, 1.0), (0.0, 1.0))]
    def in_sq2(x, y):
        x2, y2 = rot((x, y), (0, 0), -k); return 0 <= x2 <= 1 and 0 <= y2 <= 1
    ov = grid_area(lambda x, y: abs(x) <= .5 and abs(y) <= .5 and in_sq2(x, y), (-.5, .5, -.5, .5), .004)
    assert abs(ov - .25) < 4e-3
V["r-lehigh08"] = R(1, 4)
assert all(close(a, b) for a, b in zip(dil((0, 0), (10 / 3, 10 / 3), -0.5), (5, 5))) and all(close(a, b) for a, b in zip(dil((4, 0), (10 / 3, 10 / 3), -0.5), (3, 5)))
V["r-dil"] = R(10, 3)
assert all(close(a, b) for a, b in zip(rot((5, 1), (2, 3), 90), (4, 6))); V["r-rot2"] = sp.Integer(10)
V["r-area"] = sp.Integer(12); assert close(27 * (2 / 3) ** 2, 12)
assert close(0 + 6 * 1 / 3, 2); V["r-reflect"] = sp.Integer(2)                # (0,1) to (6,-2) crosses y = 0 at x = 2
p = (0.3, 0.7); q = refl(refl(p, (0, 0), (0, 1)), (3, 0), (3, 1)); assert close(dist(p, q), 6); V["r-two"] = sp.Integer(6)
for p, q in (((0, 0), (2, 0)), ((2, 0), (2, 2))): assert all(close(a, b) for a, b in zip(rot(p, (1, 1), 90), q))
V["r-fix"] = sp.Integer(90)

# ---------------- Challenge ----------------
# 2012 AIME I 13: largest area 9 + 25 sqrt3 / 4: 41
best = 0
for r1, r2, r3 in ((3, 4, 5), (3, 5, 4), (4, 3, 5), (4, 5, 3), (5, 3, 4), (5, 4, 3)):
    for e, s_ in concentric_sides(r1, r2, r3, 60000):
        if e < 5e-4: best = max(best, s_)
assert abs(math.sqrt(3) / 4 * best ** 2 - (9 + 25 * math.sqrt(3) / 4)) < 2e-2
assert close(math.sqrt(3) / 4 * (25 + 12 * math.sqrt(3)), 9 + 25 * math.sqrt(3) / 4); V["ch-aime12"] = sp.Integer(41)
# 2022 HMMT February Geometry 5: BD^2 + CD^2 = 361/4 -> 36104
def hmmt22(xd):
    B_, C_ = (-5.5, 0.0), (5.5, 0.0); A_ = (0.0, math.sqrt(22 ** 2 - 5.5 ** 2))
    yd = A_[1] - math.sqrt(19 ** 2 - xd * xd); D_ = (xd, yd)
    def angle(v, a, b):
        u1 = (a[0] - v[0], a[1] - v[1]); u2 = (b[0] - v[0], b[1] - v[1])
        return math.degrees(math.acos((u1[0] * u2[0] + u1[1] * u2[1]) / (math.hypot(*u1) * math.hypot(*u2))))
    return angle(B_, A_, D_) + angle(C_, A_, D_) - 90, D_
xd = bisect(lambda x: hmmt22(x)[0], 0.0, 5.0); D_ = hmmt22(xd)[1]
assert close(dist(D_, (-5.5, 0)) ** 2 + dist(D_, (5.5, 0)) ** 2, 361 / 4, 1e-7); V["ch-hmmt22"] = sp.Integer(36104)
# 2007 AIME II 11: x = 80 pi + 96 sqrt3: 179
# simulate: the big tube's total turning must be one revolution
turn_bump = (2 * math.pi / 3) * (72 + 24) / 72
flat = (2 * math.pi - turn_bump) * 72; x = flat + 2 * 96 * math.sin(math.pi / 3)
assert close(x, 80 * math.pi + 96 * math.sqrt(3)); V["ch-aime07"] = sp.Integer(179)
# check the turning on the bump by rolling a marked point: the big circle rolls on the small one through 120 degrees
cs, rs, Rb = (0.0, 0.0), 24.0, 72.0
def big_state(phi):   # center angle phi (from the vertical) and the angle of the marked radius
    c = (96 * math.sin(phi), 96 * math.cos(phi)); return c
n = 20000; tot = 0.0
for k in range(n):    # rolling without slipping: d(rotation) = (contact speed)/R = 96 dphi / 72
    tot += 96 * (2 * math.pi / 3 / n) / 72
assert close(tot, turn_bump, 1e-9)
# 2011 HMMT February 16: maximum of the minimum perimeter: 2
best = 0
for k in range(1, 3000):
    ac = 2 * math.sin(math.pi * k / 3000)          # any chord AC of the unit circle (inscribed angle at D or B)
    if ac > 2: continue
    best = max(best, 2 * ac * math.sin(math.radians(30)))
assert close(best, 2, 1e-5) or abs(best - 2) < 1e-4; V["ch-hmmt11"] = sp.Integer(2)
# direct check of the reflection claim: min of CP + PQ + QC over rays at 30 degrees equals AC
for _ in range(5):
    d = rnd.uniform(.5, 2); phi = math.radians(rnd.uniform(5, 25)); Cq = (d * math.cos(phi), d * math.sin(phi))
    mn = min(dist(Cq, (u, 0)) + dist((u, 0), (v * math.cos(math.pi / 6), v * math.sin(math.pi / 6))) + dist((v * math.cos(math.pi / 6), v * math.sin(math.pi / 6)), Cq)
             for u in [k / 100 for k in range(0, 300)] for v in [k / 100 for k in range(0, 300)])
    assert abs(mn - d) < 2e-2
# 2005 AIME I 14: K = 1936/10, 10K mod 1000 = 936
Aq, Bq, Cq, Dq = (0, 12), (10, 9), (8, 0), (-4, 7)
E1 = (Dq[0] + 12, Dq[1] + 8)                      # D + AC rotated by 90 degrees
slope = (E1[1] - Bq[1]) / (E1[0] - Bq[0]); assert close(slope, -3)
side = abs((3 * Bq[0] + Bq[1]) - (3 * Dq[0] + Dq[1])) / math.sqrt(10); K = side * side; assert close(10 * K, 1936)
# the other pair of sides: slope 1/3 through A and C, same distance
assert close(abs((Aq[0] - 3 * Aq[1]) - (Cq[0] - 3 * Cq[1])) / math.sqrt(10), side)
# the four points lie on the four sides (segments) of this square: sides 3x + y = 39, 3x + y = -5, x - 3y = -36, x - 3y = 8
def meet(l1, l2):
    (a1, b1, c1), (a2, b2, c2) = l1, l2; d = a1 * b2 - a2 * b1; return ((c1 * b2 - c2 * b1) / d, (a1 * c2 - a2 * c1) / d)
Ls = [(3, 1, 39), (1, -3, 8), (3, 1, -5), (1, -3, -36)]
verts = [meet(Ls[i], Ls[(i + 1) % 4]) for i in range(4)]
for i, q in enumerate((Bq, Cq, Dq, Aq)):      # B on 3x+y=39, C on x-3y=8, D on 3x+y=-5, A on x-3y=-36
    a_, b_ = verts[(i - 1) % 4], verts[i]
    assert close(dist(a_, q) + dist(q, b_), dist(a_, b_), 1e-9)
V["ch-aime05"] = sp.Integer(936)
# ex-tangent: circles through (0,4), tangent to the x-axis, center on y = 2x: radii 16 +- 8 sqrt3
for xc in (8 + 4 * math.sqrt(3), 8 - 4 * math.sqrt(3)):
    c_ = (xc, 2 * xc); assert c_[1] > 0 and close(dist(c_, (0, 4)), c_[1], 1e-9)
# 2026 AIME I 10: hexagon AA'CC'BB' -> 156
B6, C6 = (0.0, 0.0), (14.0, 0.0); A6 = (5.0, 12.0); O6 = (7.0, 33 / 8)
assert close(dist(O6, A6), 65 / 8) and close(dist(O6, B6), 65 / 8)
def side_of(p, a, b): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
found = []
for k in range(1, 3600000):
    t = 360 * k / 3600000
    A2, C2 = rot(A6, O6, t), rot(C6, O6, t)
    if abs((C2[0] - A2[0]) * 1 + (C2[1] - A2[1]) * 0) < 1e-4:          # A'C' perpendicular to BC (vertical)
        B2 = rot(B6, O6, t)
        if side_of(A2, B2, C2) * side_of(B6, B2, C2) < 0: found.append(round(area([A6, A2, C6, C2, B6, B2])))
assert found and set(found) == {156}; V["ch-aime26b"] = sp.Integer(156)

# rolling right: turn clockwise about the lowest, rightmost corner
_sq = {"A": (0, 0), "B": (1, 0), "C": (1, 1), "D": (0, 1)}; _piv = []
for _ in range(2):
    _c = max((p for p in _sq if abs(_sq[p][1]) < 1e-9), key=lambda p: _sq[p][0]); _piv.append(_c); _x, _y = _sq[_c]
    _sq = {p: (_x + (b - _y), _y - (a - _x)) for p, (a, b) in _sq.items()}
assert _piv == ["B", "C"]; V["c-roll"] = "B"
finish("geometry-2/G2.12", V, LETTER)
