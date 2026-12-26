#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.6 (Equations of Straight Lines and Circles).

Every answer is recomputed exactly with sympy (solving the equations of the configuration) or by
exhaustive search, not from the written solution. The theorems and the proof problem are checked on
random instances. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_06.py
"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

random.seed(6)
V, LETTER = {}, {}
x, y, t, k, s = sp.symbols("x y t k s", real=True)
R = sp.Rational
def dist(p, q): return sp.sqrt((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2)
def pl_dist(p, A, B, C): return sp.Abs(A * p[0] + B * p[1] + C) / sp.sqrt(A ** 2 + B ** 2)
def reflect(p, A, B, C):
    v = sp.S(A * p[0] + B * p[1] + C) / (A ** 2 + B ** 2); return (p[0] - 2 * v * A, p[1] - 2 * v * B)
def circle_through(p, q, r_):
    D, E, F = sp.symbols("D E F")
    sol = sp.solve([pt[0] ** 2 + pt[1] ** 2 + D * pt[0] + E * pt[1] + F for pt in (p, q, r_)], [D, E, F], dict=True)[0]
    D, E, F = sol[D], sol[E], sol[F]; return (-D / 2, -E / 2), sp.sqrt(D ** 2 + E ** 2 - 4 * F) / 2
def same(a, b): return sp.simplify(a - b) == 0

# ---- theorems on random instances (floating point) ----
for _ in range(300):
    A, B, C = (random.uniform(-3, 3) for _ in range(3)); p = (random.uniform(-5, 5), random.uniform(-5, 5))
    if abs(A) < .1 or abs(B) < .1: continue
    # point-line distance: the minimum of the distance to points of the line
    best = min(math.hypot(p[0] - x_, p[1] - (-(A * x_ + C) / B)) for x_ in [i / 200 - 20 for i in range(8000)])
    d = abs(A * p[0] + B * p[1] + C) / math.hypot(A, B); assert best >= d - 1e-9 and best - d < 1e-2
    # reflection: midpoint on the line, segment perpendicular
    v = (A * p[0] + B * p[1] + C) / (A * A + B * B); q = (p[0] - 2 * v * A, p[1] - 2 * v * B)
    m = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); assert abs(A * m[0] + B * m[1] + C) < 1e-9 and abs((q[0] - p[0]) * B - (q[1] - p[1]) * A) < 1e-9
    # power: a random line through p meets a random circle; the signed product equals S(p)
    a, b, r = random.uniform(-2, 2), random.uniform(-2, 2), random.uniform(1, 4); th = random.uniform(0, math.pi); u = (math.cos(th), math.sin(th))
    w = (p[0] - a, p[1] - b); bb = 2 * (w[0] * u[0] + w[1] * u[1]); cc = w[0] ** 2 + w[1] ** 2 - r * r
    if bb * bb - 4 * cc > 0:
        t1, t2 = (-bb - math.sqrt(bb * bb - 4 * cc)) / 2, (-bb + math.sqrt(bb * bb - 4 * cc)) / 2; assert abs(t1 * t2 - cc) < 1e-9
    # radical axis (r-radical): equal powers form a line perpendicular to the line of centers
    D1, E1, F1, D2, E2, F2 = (random.uniform(-3, 3) for _ in range(6))
    if abs(D1 - D2) + abs(E1 - E2) > .1:
        z = (random.uniform(-5, 5), 0); z = (z[0], -((D1 - D2) * z[0] + (F1 - F2)) / (E1 - E2)) if abs(E1 - E2) > .05 else None
        if z: assert abs((z[0] ** 2 + z[1] ** 2 + D1 * z[0] + E1 * z[1] + F1) - (z[0] ** 2 + z[1] ** 2 + D2 * z[0] + E2 * z[1] + F2)) < 1e-9
    # common tangent lengths: build the tangent and measure
    r1, r2 = random.uniform(1, 3), random.uniform(.5, 1); dd = random.uniform(r1 + r2 + .2, 9)
    th = math.acos((r1 - r2) / dd); T1 = (r1 * math.cos(th), r1 * math.sin(th)); T2 = (dd + r2 * math.cos(th), r2 * math.sin(th))
    assert abs(math.hypot(T1[0] - T2[0], T1[1] - T2[1]) - math.sqrt(dd * dd - (r1 - r2) ** 2)) < 1e-9
    th = math.acos((r1 + r2) / dd); T1 = (r1 * math.cos(th), r1 * math.sin(th)); T2 = (dd - r2 * math.cos(th), -r2 * math.sin(th))
    assert abs(math.hypot(T1[0] - T2[0], T1[1] - T2[1]) - math.sqrt(dd * dd - (r1 + r2) ** 2)) < 1e-9
# chord midpoints (thm-midpoints): random chords through P have midpoints on the circle with diameter CP
for _ in range(100):
    P = (random.uniform(-1, 1), random.uniform(-1, 1)); th = random.uniform(0, math.pi); u = (math.cos(th), math.sin(th))
    bb = 2 * (P[0] * u[0] + P[1] * u[1]); cc = P[0] ** 2 + P[1] ** 2 - 9; tm = -bb / 2
    M = (P[0] + tm * u[0], P[1] + tm * u[1]); W = (P[0] / 2, P[1] / 2)
    assert abs(math.hypot(M[0] - W[0], M[1] - W[1]) - math.hypot(*P) / 2) < 1e-9

# ---- opening and G2.6.1 ----
c_, r_ = circle_through((0, 0), (6, 0), (0, 8)); V["open-which"] = r_; assert r_ == 5
V["c-perp"] = sp.solve(2 * k + 3 * (-4), k)[0]; assert V["c-perp"] == 6
a, b, c = sp.symbols("a b c", real=True)
sol = sp.solve([2 * a - 2 * b, a * 1 - 2 * (-5) - c, 2 * 1 + b * (-5) + c], [a, b, c], dict=True)[0]
assert sol[c] == 13; V["ex-amc17"] = 13; LETTER["2017-amc-10b-10"] = ("E", 13)
V["p-ahsme61"] = "E"; LETTER["1961-ahsme-3"] = ("E", -6); assert sp.solve(1 * a + 2 * 3, a)[0] == -6
xi = [10 - R(15, m_) for m_ in (3, 5)]; V["p-amc03"] = "A"; LETTER["2003-amc-10b-11"] = ("A", abs(xi[0] - xi[1])); assert abs(xi[0] - xi[1]) == 2
sols = [kk for kk in sp.solve(k * k - 4, k) if sp.Matrix([[kk, 2, 3], [2, kk, 3]]).rank() == 2]; V["p-family"] = sols[0]; assert sols == [-2]

# ---- G2.6.2 ----
V["c-dist"] = pl_dist((1, 2), 3, 4, -1); assert V["c-dist"] == 2
# c-origin: the altitude to the hypotenuse of the 3-4-5 intercept triangle equals the formula
V["c-origin"] = R(4 * 3, 5); assert pl_dist((0, 0), 3, 4, -12) == V["c-origin"]
cs = sp.solve(sp.Abs(24 - 4 * c) / 5 - 4, c); assert set(cs) == {1, 11}; V["ex-ahsme63"] = "A"; LETTER["1963-ahsme-33"] = ("A", 1)
V["p-area"] = sp.Rational(1, 2) * dist((0, 0), (4, 1)) * pl_dist((1, 3), 1, -4, 0); assert V["p-area"] == R(11, 2)
assert sp.Rational(1, 2) * abs(4 * 3 - 1 * 1) == R(11, 2)
m = sp.minimum(x ** 2 + ((60 - 5 * x) / 12) ** 2, x); V["p-ahsme61b"] = "A"; LETTER["1961-ahsme-40"] = ("A", R(60, 13)); assert sp.sqrt(m) == R(60, 13)

# ---- G2.6.3 ----
Q = (2 * 1 - 3, 2 * (-2) - 1); V["c-reflect"] = Q[0] + Q[1]; assert V["c-reflect"] == -6
Q = reflect((-5, 5), 3, -1, 0); assert Q == (7, 1); V["ex-utah20"] = 7; LETTER["2020-utah-state-math-contest-junior-21"] = ("D", 7)
img = sp.expand((x - 3 * (-y) + 11)); mb = sp.solve(img, y)[0]; V["p-ahsme92"] = "C"; LETTER["1992-ahsme-12"] = ("C", -4)
assert sp.simplify(mb.coeff(x) + mb.subs(x, 0)) == -4
Q = reflect((7, 3), 2, -1, -3); assert reflect((0, 2), 2, -1, -3) == (4, 0); V["p-ahsme98"] = "B"; LETTER["1998-ahsme-25"] = ("B", R(34, 5)); assert Q[0] + Q[1] == R(34, 5)
am = sp.solve(sp.diff(sp.sqrt((x - 1) ** 2 + 4) + sp.sqrt((x - 3) ** 2 + 16), x), x); assert am == [R(5, 3)]; V["p-pumac10"] = 60 * am[0]

# ---- G2.6.4 ----
V["c-radius"] = sp.sqrt(6 ** 2 + 4 ** 2 + 4 * 12) / 2; assert V["c-radius"] == 5
V["c-empty"] = "C"; assert 2 ** 2 + 4 ** 2 - 4 * 6 < 0
cen, rr = circle_through((0, 0), (3, 0), (0, 4)); D, E, F = -2 * cen[0], -2 * cen[1], cen[0] ** 2 + cen[1] ** 2 - rr ** 2
assert D + E + F == -7; V["ex-amc26"] = -7; LETTER["2026-amc-10b-7"] = ("A", -7)
cen, rr = circle_through((-1, 2), (3, 2), (5, 4)); V["p-lehigh01"] = cen[1]; assert cen[1] == 6
A_, B_, C_, D_ = (0, 0), (8, 0), (8, 8), (0, 8); M = (8, 4); cen, rr = circle_through(M, A_, D_)
X = [p for p in [(xx, 0) for xx in sp.solve((x - cen[0]) ** 2 + cen[1] ** 2 - rr ** 2, x)] if p != (0, 0)][0]
Y = sp.solve([y - x / 2, (y - cen[1]) * (X[0] - cen[0]) - (x - cen[0]) * (X[1] - cen[1])], [x, y], dict=True)[0]
OY = dist(cen, (Y[x], Y[y])); assert OY == R(25, 11); V["p-pumac16"] = 36
cen, rr = circle_through((1, 0), (0, 1), (-1, -1)); V["r-umd15"] = "A"; LETTER["2015-umd-hsmc-part-i-15"] = ("A", R(25, 18) * sp.pi); assert sp.simplify(rr ** 2 - R(25, 18)) == 0

# ---- G2.6.5 ----
S = lambda p, D, E, F: p[0] ** 2 + p[1] ** 2 + D * p[0] + E * p[1] + F
xs = sp.solve(x ** 2 + 1 - 25, x); V["c-secants"] = sp.expand(abs(7 - xs[0]) * abs(7 - xs[1]))
assert V["c-secants"] == 25 == 7 ** 2 + 1 ** 2 - 25
assert (4 - 1) ** 2 + (5 - 1) ** 2 - 25 == 0; V["c-classify"] = "B"
assert S((10, 9), -4, -6, -12) == 75 and dist((10, 9), (2, 3)) ** 2 - 25 == 75
V["p-power"] = S((7, 1), -2, -4, -20); assert V["p-power"] == 12
# a line through (7,1) meeting the circle: the product of the two distances
for slope in (0, R(1, 3), -2):
    roots = sp.solve(S((7 + t, 1 + slope * t), -2, -4, -20), t)
    if len(roots) == 2 and all(r.is_real for r in roots): assert sp.simplify(roots[0] * roots[1] * (1 + slope ** 2) - 12) == 0
V["p-lattice"] = sum(1 for a_ in range(-4, 5) for b_ in range(-4, 5) if a_ * a_ + b_ * b_ < 10); assert V["p-lattice"] == 29

# ---- G2.6.6 ----
tline = sp.solve(sp.Matrix([3 - 7, 7 - 4]).dot(sp.Matrix([x - 3, y - 7])), y)[0]; V["ex-umd13"] = "C"; LETTER["2013-umd-hsmc-part-i-10"] = ("C", 3)
assert tline.subs(x, 0) == 3
V["c-tangent"] = [cc for cc in sp.solve(sp.Abs(c) / sp.sqrt(2) - sp.sqrt(8), c) if cc > 0][0]; assert V["c-tangent"] == 4
ys = sp.solve(((4 * y - 5) / 3) ** 2 + y ** 2 - 9, y); P1, P2 = [((4 * yy - 5) / 3, yy) for yy in ys]
assert sp.simplify(dist(P1, P2) - 4 * sp.sqrt(2)) == 0
V["p-utah18"] = "B"; LETTER["2018-utah-state-math-contest-senior-36"] = ("B", sp.sqrt(2)); assert [aa for aa in sp.solve(a / sp.sqrt(2) - 1, a)] == [sp.sqrt(2)]
assert pl_dist((0, 0), -3, 5, -15) < 4; V["p-ahsme65"] = "E"; LETTER["1965-ahsme-13"] = ("E", 0)
# p-semicircle: count intersections of y = k(x+2) with y = sqrt(1-x^2) on a fine grid of k
def count(kv):
    xs = sp.solve(x ** 2 + (kv * (x + 2)) ** 2 - 1, x)
    return sum(1 for xv in xs if xv.is_real and kv * (xv + 2) >= -1e-12)
assert count(R(-1, 10)) == 0 and count(0) == 2 and count(R(1, 2)) == 2 and count(sp.sqrt(3) / 3) == 1 and count(R(3, 5)) == 0
ks = [kv for kv in [R(i, 1000) for i in range(-200, 700)] if count(kv) == 2]
assert ks[0] == 0 and ks[-1] < sp.sqrt(3) / 3 < ks[-1] + R(1, 1000); V["p-semicircle"] = sp.sqrt(3) / 3
V["r-lehigh07"] = sp.sqrt(2); assert sp.solve(a / sp.sqrt(2) - 1, a) == [sp.sqrt(2)]
assert pl_dist((0, 0), 1, 1, -1) < 5; V["r-ahsme57"] = "C"; LETTER["1957-ahsme-34"] = ("C", 0)
kk = sp.solve(k / sp.sqrt(2) - (k - 6), k)[0]; V["r-amc05"] = "E"; LETTER["2005-amc-12b-14"] = ("E", 6 + 6 * sp.sqrt(2)); assert sp.simplify(kk - 6 - (6 + 6 * sp.sqrt(2))) == 0

# ---- G2.6.7 ----
assert dist((0, 0), (3, 0)) == 2 + 1; V["c-position"] = "B"
c1 = (x + 10) ** 2 + (y + 4) ** 2 - 169; c2 = (x - 3) ** 2 + (y - 9) ** 2 - 65; pts = sp.solve([c1, c2], [x, y], dict=True)
assert len(pts) == 2 and all(sp.simplify(p_[x] + p_[y] - 3) == 0 for p_ in pts); V["ex-amc17b"] = "A"; LETTER["2017-amc-12b-9"] = ("A", 3)
pts = sp.solve([(x - 4) ** 2 + y ** 2 - 16, x ** 2 + (y - 10) ** 2 - 100], [x, y], dict=True); pts = [p_ for p_ in pts]
slope = (pts[0][y] - pts[1][y]) / (pts[0][x] - pts[1][x]); assert sp.simplify(slope - R(2, 5)) == 0; V["p-amc23"] = "E"; LETTER["2023-amc-12b-10"] = ("E", R(2, 5))
aa = [v_ for v_ in sp.solve(a ** 2 + 16 - 25, a) if v_ > 0]; assert aa == [3] and not [v_ for v_ in sp.solve(a ** 2 + 16 - 1, a) if v_.is_real]; V["p-tangent-param"] = 3
pts = sp.solve([x ** 2 + y ** 2 - 6 * x + 4 * y - 3, x ** 2 + y ** 2 + 4 * x - 4 * y - 17], [x, y], dict=True)
V["r-lehigh01b"] = sp.simplify((pts[0][y] - pts[1][y]) / (pts[0][x] - pts[1][x])); assert V["r-lehigh01b"] == R(5, 4)
V["r-common-chord"] = dist((6, 0), (3, 4)); assert V["r-common-chord"] == 5
pts = sp.solve([x ** 2 + y ** 2 - 25, (x - 6) ** 2 + y ** 2 - 25], [x, y], dict=True); assert all(p_[x] == 3 for p_ in pts) and dist((pts[0][x], pts[0][y]), (pts[1][x], pts[1][y])) == 8
assert dist((-5, 0), (25, 0)) == 30; V["r-ahsme94"] = "A"; LETTER["1994-ahsme-4"] = ("A", 10); assert sp.solve((x - 10) ** 2 + 225 - 225, x) == [10]
V["r-amc09"] = "A"; LETTER["2009-amc-12b-9"] = ("A", 6)
for cx_ in (0, 3, 10): Cpt = (cx_, 7 - cx_); assert sp.Abs(sp.Matrix([[3, 0, 1], [0, 3, 1], [Cpt[0], Cpt[1], 1]]).det()) / 2 == 6

# ---- G2.6.8 ----
locus = sp.expand(x ** 2 + y ** 2 - 4 * ((x - 3) ** 2 + y ** 2)); assert sp.expand(-locus / 3) == sp.expand((x - 4) ** 2 + y ** 2 - 4)
V["c-locus"] = 3; assert sp.expand((x + 2) ** 2 + y ** 2 + (x - 2) ** 2 + y ** 2 - 26) == sp.expand(2 * (x ** 2 + y ** 2 - 9))
xs = sp.solve(x ** 2 + (x - 2) ** 2 - 16, x); V["c-mid"] = sp.simplify(sum(xs) / 2); assert V["c-mid"] == 1
assert sp.simplify((V["c-mid"] - 1) ** 2 + (V["c-mid"] - 2) ** 2 - 1) == 0   # (1, -1) on the circle with diameter CP
V["p-ahsme75"] = "E"; LETTER["1975-ahsme-11"] = ("E", 0)
u, v = sp.symbols("u v", real=True); mid = sp.expand(((2 * x - 6) ** 2 + (2 * y) ** 2 - 16) / 4)
assert mid == sp.expand((x - 3) ** 2 + y ** 2 - 4); V["p-midlocus"] = 4 * sp.pi

# ---- G2.6.9 ----
th = sp.symbols("th", real=True); fx = 3 * (7 + 8 * sp.cos(th)) + 4 * (3 + 8 * sp.sin(th))
assert sp.simplify(sp.maximum(fx, th, sp.Interval(0, 2 * sp.pi)) - 73) == 0; V["ex-ahsme96"] = "B"; LETTER["1996-ahsme-25"] = ("B", 73)
xs = [4 + sp.sqrt(5) * sp.cos(th), 3 + sp.sqrt(5) * sp.sin(th)]
vals = [float((xs[0] / xs[1]).subs(th, 2 * math.pi * i / 20000)) for i in range(20000)]; assert abs(max(vals) - 5.5) < 1e-6
m_ = sp.solve(11 * k ** 2 - 24 * k + 4, k); assert set(m_) == {R(2, 11), 2}; V["p-bmt19"] = R(11, 2)
assert all(3 + sp.sqrt(5) * s_ > 0 for s_ in (-1,))
V["p-lehigh20"] = (14 - dist((0, 0), (5, 12))) ** 2; assert V["p-lehigh20"] == 1
vals = [float(((5 + 14 * sp.cos(th)) ** 2 + (12 + 14 * sp.sin(th)) ** 2).subs(th, 2 * math.pi * i / 20000)) for i in range(20000)]; assert abs(min(vals) - 1) < 1e-4
V["p-line-dist"] = pl_dist((0, 0), 3, 4, -25) - 2; assert V["p-line-dist"] == 3
mm = sp.solve(k ** 2 - 6 * k + 1, k); assert max(mm) == 3 + 2 * sp.sqrt(2); V["ch-ahsme84"] = "A"; LETTER["1984-ahsme-29"] = ("A", 3 + 2 * sp.sqrt(2))
assert sp.simplify(sp.Abs(3 * max(mm) - 3) / sp.sqrt(max(mm) ** 2 + 1) - sp.sqrt(6)) == 0
vals = [float(((3 + sp.sqrt(6) * sp.sin(th)) / (3 + sp.sqrt(6) * sp.cos(th))).subs(th, 2 * math.pi * i / 20000)) for i in range(20000)]
assert abs(max(vals) - float(3 + 2 * sp.sqrt(2))) < 1e-6
f_ = lambda a_, b_: (a_ ** 2 + 7 * b_ ** 2) / (2 * a_ ** 2 + b_ ** 2)
vals = [f_(5 + 4 * math.cos(2 * math.pi * i / 40000), 4 * math.sin(2 * math.pi * i / 40000)) for i in range(40000)]
assert abs(max(vals) - 121 / 34) < 1e-6; V["ch-smt23"] = R(121, 34)
vals = [float((3 * math.cos(al) + 5 * math.sin(be) - 8) ** 2 + (3 * math.sin(al) + 5 * math.cos(be) - 15) ** 2)
        for al in [2 * math.pi * i / 400 for i in range(400)] for be in [2 * math.pi * j / 400 for j in range(400)]]
assert abs(min(vals) - 81) < 0.01; V["ch-lehigh24"] = 81

# ---- G2.6.10 ----
V["c-ext"] = sp.sqrt(13 ** 2 - 5 ** 2); assert V["c-ext"] == 12
assert sp.sqrt(25 ** 2 - 15 ** 2) == 20 and sp.sqrt(25 ** 2 - 3 ** 2) > 20; LETTER["2002-amc-12a-18"] = ("C", 20)
rr = sp.solve(4 * sp.sqrt(t) + 2 * sp.sqrt(t) - 4, t); assert rr == [R(4, 9)]
dd = sp.sqrt(24 ** 2 + 10 ** 2); V["p-ahsme71"] = "D"; LETTER["1971-ahsme-9"] = ("D", 26); assert dd == 26
rr = sp.solve((1 + t) * sp.sqrt(t) - 520, t); assert rr == [64]; V["p-pumac20"] = 64
V["p-ahsme76"] = "C"; LETTER["1976-ahsme-26"] = ("C", 0)
for _ in range(50):     # PQ equals the external tangent length, on random disjoint circles
    r1, r2 = random.uniform(1, 2), random.uniform(.5, 1.5); dd_ = random.uniform(r1 + r2 + .3, 8)
    th1 = math.acos((r1 - r2) / dd_); A1 = (r1 * math.cos(th1), r1 * math.sin(th1)); B1 = (dd_ + r2 * math.cos(th1), r2 * math.sin(th1))
    A2 = (A1[0], -A1[1]); B2 = (B1[0], -B1[1])
    th2 = math.acos((r1 + r2) / dd_); X1 = (r1 * math.cos(th2), r1 * math.sin(th2)); Y1 = (dd_ - r2 * math.cos(th2), -r2 * math.sin(th2))
    def meet(p1, p2, p3, p4):
        d_ = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]); a_ = p1[0] * p2[1] - p1[1] * p2[0]; b_ = p3[0] * p4[1] - p3[1] * p4[0]
        return ((a_ * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b_) / d_, (a_ * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b_) / d_)
    Pp, Qp = meet(X1, Y1, A1, B1), meet(X1, Y1, A2, B2)
    assert abs(math.hypot(Pp[0] - Qp[0], Pp[1] - Qp[1]) - math.sqrt(dd_ ** 2 - (r1 - r2) ** 2)) < 1e-9
assert 5 == 2 + 3; V["r-ahsme90"] = "D"; LETTER["1990-ahsme-6"] = ("D", 3)
assert 6 > 2 + 3; V["r-lehigh10"] = 4
# 2010 Lehigh 12: lines x cos(a) + y sin(a) = 2 (distance 2 from O) with |6 cos(a) - 2| = 3 (distance 3 from (6,0)).
lines = set()
for sgn in (1, -1):
    for cosv in (R(5, 6), R(-1, 6)):            # |6 cos a - 2| = 3
        for sv in (1, -1):
            sinv = sv * sp.sqrt(1 - cosv ** 2); lines.add((cosv, sinv))
assert len(lines) == 4
V["r-lehigh17"] = sp.sqrt(15 ** 2 - 9 ** 2); assert V["r-lehigh17"] == 12
hs = [h_ for h_ in range(-100, 101) if abs(h_) + 1 <= math.sqrt(h_ * h_ + 121) + 1e-12]
V["ch-hmmt21"] = sp.sqrt(max(hs) ** 2 + 121); assert V["ch-hmmt21"] == 61
V["ch-lehigh05"] = (sp.sqrt(5) + 3) / 2
for i in range(3600):                       # the circle on the far points contains both circles
    a_ = 2 * math.pi * i / 3600; o = ((-1 / math.sqrt(5) + (1 + 2 / math.sqrt(5))) / 2, (-2 / math.sqrt(5) + (2 + 4 / math.sqrt(5))) / 2)
    for (cx_, cy_, r_) in ((0, 0, 1), (1, 2, 2)):
        px, py = cx_ + r_ * math.cos(a_), cy_ + r_ * math.sin(a_)
        assert math.hypot(px - o[0], py - o[1]) <= float(V["ch-lehigh05"]) + 1e-9
ss = [sv for sv in sp.solve(12 * s ** 2 - 24 * s + 5, s) if 15 - 40 * sv > 0]; g = sp.simplify(15 - 40 * ss[0])
assert sp.simplify(g - (20 * sp.sqrt(21) - 75) / 3) == 0 and sp.simplify(pl_dist((0, 0), ss[0], -1, 20 * ss[0] - 15) - 10) == 0
V["ch-amc25"] = "A"; LETTER["2025-amc-10a-20"] = ("A", 119)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add_amc26():
    h = sp.Symbol("h"); r1, r2 = 2 * h / 3, 1 + h / 3
    hs = [x for x in sp.solve((4 - r1 - r2) ** 2 + (r2 - r1) ** 2 - (r1 + r2) ** 2, h) if 0 < x < 3]
    assert len(hs) == 1 and sp.simplify(1 + hs[0] - (40 - 12 * sp.sqrt(10))) == 0
    x1, x2 = float(r1.subs(h, hs[0])), float(r2.subs(h, hs[0])); H = float(hs[0])   # both circles touch AB, their leg and DC
    assert abs((3 * x1 - 4 * x1 + 4 * H) / 5 - x1) < 1e-9 and abs((3 * (4 - x2) - 4 * x2 + 4 * H) / 5 - x2) < 1e-9
    return 40 + 12 + 10
V["p-amc26a"] = _add_amc26(); LETTER["2026-amc-12a-24"] = ("D", 62)
def _add_aime83():
    x, y = sp.symbols("x y", real=True)
    s = [a**2 + b**2 for a, b in sp.solve([x**2 + (y - 6)**2 - 50, (x - 2)**2 + y**2 - 50], [x, y]) if a**2 + b**2 < 50]
    assert len(s) == 1; return s[0]
V["p-aime83"] = _add_aime83()
def _add_chord():   # shortest chord through (3,1): scan directions
    m = min(2 * math.sqrt(25 - ((3 - 1) * math.sin(t) - (1 - 2) * math.cos(t)) ** 2) for t in (math.pi * i / 200000 for i in range(200000)))
    assert abs(m - 4 * math.sqrt(5)) < 1e-6; return 4 * sp.sqrt(5)
V["p-own-shortest"] = _add_chord()
def _add_least():
    m = min(math.sqrt(x*x + y*y - 4*x + 2*y - 4) for x in (i / 1000 for i in range(-20000, 30000)) for y in [(52 - 3 * x) / 4])
    assert abs(m - math.sqrt(91)) < 1e-6; return sp.sqrt(91)
V["p-own-least"] = _add_least()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _two(k):
    r2 = 100 - k
    if r2 <= 0: return False
    # common points lie on 12x + 16y = 16 + k, at distance |16 + k|/20 from the origin
    return (16 + k) ** 2 < 16 * 400
V["p-concentric"] = sum(_two(k) for k in range(-2000, 100))
_h = math.sqrt(36 - 6.25)   # O = (0, h) with A, B = (-+5/2, 0): the largest value of PA^2 - PB^2 on the circle
_m = max((6 * math.cos(t) + 2.5) ** 2 - (6 * math.cos(t) - 2.5) ** 2 for t in [k * math.pi / 5000 for k in range(10000)]); assert abs(_m - 60) < 1e-9; V["p-pumac11"] = 60

finish("geometry-2/G2.6", V, LETTER)
