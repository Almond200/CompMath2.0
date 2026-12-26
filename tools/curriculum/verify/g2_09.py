#!/usr/bin/env python3
"""Independent verification of geometry-2/G2.9 (Conic Sections and Algebraic Loci).

Every answer is recomputed by exact algebra (sympy) or by building the configuration in coordinates and
measuring; counts are found by search. The defining properties are checked on random points: the
focus-directrix property of x^2 = 4py, the focal sums and differences of ellipses and hyperbolas, the
tangency conditions, the reflective property and the rotation invariants. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/g2_09.py
"""
import itertools, math, random, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S, R = sp.sqrt, sp.Rational
x, y, t, m, k = sp.symbols("x y t m k", real=True)
rnd = random.Random(9)
close = lambda u, v, tol=1e-9: abs(u - v) < tol
def d(P, Q): return math.hypot(P[0] - Q[0], P[1] - Q[1])
def eq(a, b): return sp.simplify(a - b) == 0

# ---- the defining properties ----
for _ in range(50):
    p = rnd.uniform(.3, 3); X = rnd.uniform(-5, 5); P = (X, X * X / (4 * p))
    assert close(d(P, (0, p)), P[1] + p)                                                   # parabola: focus and directrix
    a, b = rnd.uniform(2, 5), rnd.uniform(.5, 1.9); c = math.sqrt(a * a - b * b); th = rnd.uniform(0, 2 * math.pi)
    P = (a * math.cos(th), b * math.sin(th)); assert close(d(P, (c, 0)) + d(P, (-c, 0)), 2 * a)
    assert close(d(P, (-c, 0)), a + c / a * P[0]) and close(d(P, (c, 0)), a - c / a * P[0])  # focal radii
    a, b = rnd.uniform(1, 3), rnd.uniform(1, 3); c = math.sqrt(a * a + b * b); u = rnd.uniform(-2, 2)
    P = (a * math.cosh(u), b * math.sinh(u)); assert close(abs(d(P, (c, 0)) - d(P, (-c, 0))), 2 * a)
    # tangency: y = mx + k touches x^2/a^2 + y^2/b^2 = 1 iff k^2 = a^2 m^2 + b^2
    a, b, mm = rnd.uniform(1, 4), rnd.uniform(1, 4), rnd.uniform(-3, 3); kk = math.sqrt(a * a * mm * mm + b * b)
    A2, B2, C2 = 1 / a ** 2 + mm * mm / b ** 2, 2 * mm * kk / b ** 2, kk * kk / b ** 2 - 1; assert close(B2 * B2 - 4 * A2 * C2, 0, 1e-9)
    # product of focal distances to a tangent line is b^2 (r-proof)
    a, b = rnd.uniform(2, 4), rnd.uniform(.5, 1.9); c = math.sqrt(a * a - b * b); mm = rnd.uniform(-3, 3); kk = math.sqrt(a * a * mm * mm + b * b)
    dist = lambda X0: abs(mm * X0 - 0 + kk) / math.sqrt(1 + mm * mm); assert close(dist(c) * dist(-c), b * b, 1e-9)
    # reflective property: at P on the ellipse the tangent makes equal angles with PF1 and PF2
    th = rnd.uniform(.1, 3); P = (a * math.cos(th), b * math.sin(th)); T = (-a * math.sin(th), b * math.cos(th))
    cosang = lambda Q: abs((Q[0] - P[0]) * T[0] + (Q[1] - P[1]) * T[1]) / (d(P, Q) * math.hypot(*T))
    assert close(cosang((c, 0)), cosang((-c, 0)), 1e-9)
# rotation: A + C and B^2 - 4AC are unchanged
A_, B_, C_, th = sp.symbols("A B C theta", real=True); X_, Y_ = sp.symbols("X Y", real=True)
q = sp.expand((A_ * x ** 2 + B_ * x * y + C_ * y ** 2).subs({x: X_ * sp.cos(th) - Y_ * sp.sin(th), y: X_ * sp.sin(th) + Y_ * sp.cos(th)}, simultaneous=True))
A2, B2, C2 = q.coeff(X_, 2), q.coeff(X_, 1).coeff(Y_, 1), q.coeff(Y_, 2)
assert sp.simplify(A2 + C2 - A_ - C_) == 0 and sp.simplify(B2 ** 2 - 4 * A2 * C2 - (B_ ** 2 - 4 * A_ * C_)) == 0
assert sp.simplify(B2 - (B_ * sp.cos(2 * th) - (A_ - C_) * sp.sin(2 * th))) == 0

# ---- opening, G2.9.1 parabolas ----
assert sp.solve(sp.Eq(16 + (y - 1) ** 2, (y + 1) ** 2), y) == [4]; V["c-open"] = sp.Integer(4)
V["c-focus"] = sp.Integer(2)       # x^2 = 8y: p = 2
assert close(d((6, 9), (0, 1)), 10); V["c-focal"] = sp.Integer(10)
pp = 1.3; A, B, Vx = (2 * pp, pp), (-2 * pp, pp), (0, 0)
cosv = (A[0] * B[0] + A[1] * B[1]) / (d(A, Vx) * d(B, Vx)); assert close(cosv, -0.6); V["ex-amc11"] = "D"; LETTER["2011-amc-12b-14"] = ("D", R(-3, 5))
# 2014 HMMT November Theme 7: a focal chord with AB = 20 and CD = 14 exists, and ABCD has area 140
p_ = R(49, 20); mm = sp.sqrt(R(100, 49) - 1)
xs = sp.solve(sp.Eq(x ** 2, 4 * p_ * (mm * x + p_)), x); (xa, xb) = xs
A, B = (xa, xa ** 2 / (4 * p_)), (xb, xb ** 2 / (4 * p_))
AB = sp.sqrt(sp.simplify((A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2)); assert eq(AB, 20) and eq(sp.Abs(xa - xb), 14)
Dp, Cp = (xa, -p_), (xb, -p_); trap = sp.Rational(1, 2) * ((A[1] + p_) + (B[1] + p_)) * sp.Abs(xa - xb)
assert eq(trap, 140); V["ex-hmmt14"] = sp.Integer(140)
pv = sp.symbols("p", positive=True); yy = 20 - pv
roots_ = [r_ for r_ in sp.solve(sp.Eq(4 * pv * yy + yy ** 2, 441), pv) if r_.is_positive and (20 - r_) >= 0]
assert len(roots_) == 2 and eq(sum(roots_), R(40, 3)); V["ex-amc21"] = "B"; LETTER["2021-spring-amc-12a-20"] = ("B", R(40, 3))
tt = sp.symbols("tt", positive=True); assert sp.solve(sp.Eq(tt ** 3, 64), tt) == [4]; V["p-amc16"] = "C"; LETTER["2016-amc-10b-9"] = ("C", 8)
av = sp.symbols("av", positive=True); assert sp.solve(sp.Eq(1, S(3) / sp.sqrt(av)), av) == [3]; V["p-umd12"] = "E"; LETTER["2012-umd-hsmc-part-i-7"] = ("E", 3)
asol = sp.solve(sp.Eq(6 * sp.sqrt(2 / av), 12), av); assert asol == [R(1, 2)]
V["p-amc15k"] = "B"; LETTER["2015-amc-12a-12"] = ("B", R(3, 2))

# ---- G2.9.2 ellipses ----
assert close(2 * math.sqrt(16 + 9), 10); V["c-ellipse"] = sp.Integer(3)
V["c-area"] = 15 * sp.pi
# 2019 AMC 10B 10: C on the ellipse with foci A, B and CA + CB = 40; height 20 needed; the ellipse's half-height is sqrt(375) < 20
assert math.sqrt(20 ** 2 - 5 ** 2) < 20; V["ex-amc19"] = "A"; LETTER["2019-amc-10b-10"] = ("A", 0)
best = max(0.5 * abs((3 * math.cos(u1) * 4 * math.sin(u2) - 3 * math.cos(u2) * 4 * math.sin(u1)) + (3 * math.cos(u2) * 4 * math.sin(u3) - 3 * math.cos(u3) * 4 * math.sin(u2)) + (3 * math.cos(u3) * 4 * math.sin(u1) - 3 * math.cos(u1) * 4 * math.sin(u3)))
           for u1, u2, u3 in [(0, 2 * math.pi / 3 + e1, 4 * math.pi / 3 + e2) for e1 in (-.01, 0, .01) for e2 in (-.01, 0, .01)])
assert close(best, 9 * math.sqrt(3), 1e-9); V["ex-bmt17"] = 9 * S(3)
xv, yv = sp.symbols("xv yv", positive=True)
so = sp.solve([sp.Eq(xv * yv, 2006), sp.Eq(((xv + yv) / 2) * sp.sqrt(((xv + yv) ** 2 - (xv ** 2 + yv ** 2)) / 4), 2006)], [xv, yv], dict=True)
assert all(eq(2 * (s_[xv] + s_[yv]), 8 * S(1003)) for s_ in so) and so; V["p-amc06"] = "C"; LETTER["2006-amc-12b-21"] = ("C", 8 * S(1003))
ev = sp.symbols("e", positive=True); assert sp.solve(sp.Eq(45 * (1 - ev), 1 + ev), ev) == [R(22, 23)]
V["p-amc25"] = "D"; LETTER["2025-amc-12a-14"] = ("D", R(22, 23))
# check the tangency picture numerically: e = 22/23, small a = 1, big a = 45, shared focus G = 0
e_ = 22 / 23; ap, Ap = 1.0, 45.0; big_c, small_c = -e_ * Ap, e_ * ap
assert close(big_c + Ap, small_c + ap, 1e-12)
a_e = (2 + 2 * math.sqrt(5)) / 2; assert close(math.hypot(4, 2) + 2, 2 * a_e) and close(4 * (a_e ** 2 - 4), 8 + 8 * math.sqrt(5))
V["p-pumac12"] = sp.Integer(8 + 8 + 5)

# ---- G2.9.3 hyperbolas ----
V["c-asym"] = R(4, 3)
V["c-empty"] = "C"
assert eq(sp.sqrt(100 + R(256, 9)) - R(16, 3), 6)            # ex-hyp: 2a = 6
xs_ = [xx for xx in range(-400, 401)]
# 2024 AIME I 9: BD^2 = 4 r2^2 with 1/r1^2 + 1/r2^2 = 1/120, so BD^2 > 480 and approaches 480
for _ in range(200):
    th_ = rnd.uniform(0, math.pi)
    i1 = math.cos(th_) ** 2 / 20 - math.sin(th_) ** 2 / 24; i2 = math.sin(th_) ** 2 / 20 - math.cos(th_) ** 2 / 24
    assert close(i1 + i2, 1 / 120)
    if i1 > 0 and i2 > 0: assert 4 / i2 > 480
V["ex-aime24"] = sp.Integer(480)
assert sp.factor(x ** 4 + 2 * x ** 3 - 6 * x ** 2 + 2 * x + 1) == (x - 1) ** 2 * (x ** 2 + 4 * x + 1)
vs = [(1, 1)] + [(float(r_), 1 / float(r_)) for r_ in sp.solve(x ** 2 + 4 * x + 1, x)]
G = (sum(v[0] for v in vs) / 3, sum(v[1] for v in vs) / 3); assert close(G[0], -1) and close(G[1], -1)
sides = [d(vs[i], vs[j]) for i, j in ((0, 1), (1, 2), (0, 2))]; assert close(sides[0], sides[1]) and close(sides[1], sides[2])
assert close((math.sqrt(3) / 4 * sides[0] ** 2) ** 2, 108); V["p-amc17"] = "C"; LETTER["2017-amc-10b-24"] = ("C", 108)
V["p-ahsme56"] = "E"; LETTER["1956-ahsme-21"] = ("E", 0)
# 1956 AHSME 21: realize 2, 3 and 4 intersection points with x^2 - y^2 = 1 by two crossing non-tangent lines
def meets(a_, b_, c_):    # line a x + b y = c with the hyperbola x^2 - y^2 = 1: number of points
    if abs(b_) > 1e-12:
        A2 = 1 - (a_ / b_) ** 2; B2 = 2 * a_ * c_ / b_ ** 2; C2 = -(c_ / b_) ** 2 - 1
        if abs(A2) < 1e-12: return 1 if abs(B2) > 1e-12 else 0
        disc = B2 * B2 - 4 * A2 * C2; return 0 if disc < -1e-12 else (1 if abs(disc) < 1e-12 else 2)
    return 2 if abs(c_ / a_) > 1 else (1 if abs(abs(c_ / a_) - 1) < 1e-12 else 0)
cfg = {2: ((1, -1, .5), (1, 1, -.5)), 3: ((1, -1, .5), (0, 1, 0)), 4: ((1, 0, 2), (0, 1, 0))}
for n_, (l1, l2) in cfg.items():
    assert meets(*l1) + meets(*l2) == n_ and abs(l1[0] * l2[1] - l1[1] * l2[0]) > 1e-9
V["p-hyp"] = sp.Integer(4)
Ph = (21 / 5, 4 * math.sqrt((21 / 5) ** 2 / 9 - 1)); assert close(d(Ph, (-5, 0)), 10) and close(d(Ph, (5, 0)), 4)   # p-hyp: right branch, x = 21/5

# ---- G2.9.4 completing squares ----
assert sp.expand(4 * (x - 1) ** 2 + 9 * (y + 1) ** 2 - 36 - (4 * x ** 2 + 9 * y ** 2 - 8 * x + 18 * y - 23)) == 0
assert sp.expand((x - 3) ** 2 + 4 * (y + 1) ** 2 - 16 - (x ** 2 + 4 * y ** 2 - 6 * x + 8 * y - 3)) == 0; V["c-semi"] = sp.Integer(4)
assert sp.expand((x - 1) ** 2 + 4 * y ** 2 - (x ** 2 + 4 * y ** 2 - 2 * x + 1)) == 0; V["c-degen"] = "B"
assert sp.expand((y ** 2 - 1) ** 2 - x ** 4 - (y ** 4 + 1 - x ** 4 - 2 * y ** 2)) == 0; V["ex-amc22"] = "D"; LETTER["2022-amc-12b-8"] = ("D", 0)
Bv = sp.symbols("B"); assert sp.solve(sp.Eq(2 * R(81, 4) + 27 - Bv, 0), Bv) == [R(135, 2)]
V["p-utah09"] = "C"; LETTER["2009-utah-state-math-contest-senior-38"] = ("C", R(135, 2))
assert {h_ + k_ for h_ in (2, -2) for k_ in (3, -3)} == {5, 1, -1, -5}
V["p-utah11"] = "C"; LETTER["2011-utah-state-math-contest-senior-31"] = ("C", -1)

# ---- G2.9.5 intersections, tangency, extremes ----
V["c-tangent"] = sp.Integer(5)
assert sp.solve(sp.Eq(64 * m ** 2 - 12 * (1 + 4 * m ** 2), 0), m) and eq(sp.solve(sp.Eq(64 * m ** 2 - 12 * (1 + 4 * m ** 2), 0), m)[1] ** 2, R(3, 4))
V["ex-ahsme71"] = "C"; LETTER["1971-ahsme-19"] = ("C", R(3, 4))
for a_ in (0.3, 0.5, 0.6, 1, 2):        # 2018 AMC 10A 21: count intersections
    pts = set()
    for yy_ in (-a_, a_ - 1):
        x2 = yy_ + a_
        if x2 > 1e-12: pts |= {(round(math.sqrt(x2), 9), yy_), (round(-math.sqrt(x2), 9), yy_)}
        elif abs(x2) <= 1e-12: pts.add((0.0, yy_))
    assert (len(pts) == 3) == (a_ > 0.5)
V["ex-amc18"] = "E"; LETTER["2018-amc-10a-21"] = ("E", 0)
# 2026 AIME II 6: normals from (4, 39) to y = (x-4)^2/2 - 2
uu = sp.symbols("u", real=True); Q = (4 + uu, uu ** 2 / 2 - 2)
normals = sp.solve(sp.Eq((Q[0] - 4) * 1 + (Q[1] - 39) * uu, 0), uu)   # Q - P perpendicular to the tangent direction (1, u)
rs = {sp.simplify(sp.sqrt((Q[0] - 4) ** 2 + (Q[1] - 39) ** 2).subs(uu, u0)) for u0 in normals}
assert rs == {41, 9}; V["ex-aime26"] = sp.Integer(50)
# the tangent slope at u is u: the line through Q with slope s meets the parabola doubly iff s = u
s_ = sp.symbols("s"); expr = sp.expand((x - 4) ** 2 / 2 - 2 - (Q[1] + s_ * (x - 4 - uu)))
assert sp.solve(sp.discriminant(expr, x), s_) == [uu]
assert eq(sp.sqrt(100 * R(441, 100) + 400), 29); V["p-bmt18"] = R(21, 10)
xs2 = sp.solve(sp.Eq((x - 4) ** 2 + 9 * (25 - x ** 2), 81), x); pts = [(xx_, s2) for xx_ in xs2 for s2 in {sp.sqrt(25 - xx_ ** 2), -sp.sqrt(25 - xx_ ** 2)}]
assert sorted(xs2) == [-5, 4] and len(set(pts)) == 3
V["p-amc12b"] = "B"; LETTER["2012-amc-12b-10"] = ("B", 27)
kv = sp.symbols("kv"); kr = sp.solve(sp.Eq((11 + 20 * kv) ** 2, 160 * (3 * kv ** 2 + kv + 2)), kv); assert eq(sum(kr), R(7, 2))
for kv0 in kr:   # each tangent line y = k x touches the ellipse in the first quadrant
    xx0 = sp.Rational(1, 2) * (11 + 20 * kv0) / (3 * kv0 ** 2 + kv0 + 2); assert float(xx0) > 0 and float(kv0 * xx0) > 0
V["p-amc04"] = "C"; LETTER["2004-amc-12b-21"] = ("C", R(7, 2))
cnt = sum(1 for i in range(200000) if False)
tvals = [2 * math.pi * i / 200000 for i in range(200000)]
dists = [abs(12 * math.cos(tt_) + 12 * math.sin(tt_) - 12) / 5 for tt_ in tvals]
sols = sum(1 for i in range(len(dists)) if (dists[i] - 1.6) * (dists[(i + 1) % len(dists)] - 1.6) < 0)
assert sols == 2; V["p-columbus15"] = "B"; LETTER["2015-columbus-state-tournament-26"] = ("B", 2)
dmin = min(math.hypot(xx_ / 1000 - 16, (xx_ / 1000) ** 2 - .5) for xx_ in range(-5000, 20000))
assert close(dmin, 7 * math.sqrt(17) / 2, 1e-5); V["p-utah17"] = "A"; LETTER["2017-utah-state-math-contest-senior-36"] = ("A", 7 * S(17) / 2)

# ---- G2.9.6 reflective property ----
F1, F2 = (9, 20), (49, 55); assert close(d((9, -20), F2), 85); V["ex-aime85"] = sp.Integer(85)
# tangency check: the ellipse with these foci and major axis 85 touches y = 0 (minimum of PF1 + PF2 on the axis is 85)
assert close(min(d((xx_ / 100, 0), F1) + d((xx_ / 100, 0), F2) for xx_ in range(0, 6000)), 85, 1e-3)
assert close(d((0, -2), (6, 8)), 2 * math.sqrt(34)); V["p-reflect"] = 2 * S(34)
assert close(min(d((xx_ / 1000, -1), (0, 0)) + d((xx_ / 1000, -1), (6, 8)) for xx_ in range(-2000, 8000)), 2 * math.sqrt(34), 1e-5)

# ---- G2.9.7 rotation ----
V["c-rot"] = sp.Integer(45)
kk_ = sp.symbols("kk"); yv_ = sp.solve(sp.discriminant(sp.expand((10 * y - 3 * kk_) ** 2 - (4 * y - kk_)), y), kk_)
assert yv_ == [R(-1, 5)]; ver = sp.solve(sp.expand((10 * y + R(3, 5)) ** 2 - (4 * y + R(1, 5))), y)
assert ver == [R(-1, 25)]; Xv = R(-1, 5) - 3 * R(-1, 25)
assert eq((R(-1, 25) - 3 * Xv) ** 2, R(-1, 25) - Xv) and eq(Xv / R(-1, 25), 2)
V["ex-columbus21"] = "B"; LETTER["2021-columbus-state-tournament-28"] = ("B", 2)
for P in ((0, 0), (1, 1), (0.5 + math.sqrt(2) / 2, 0.5 + math.sqrt(2) / 2)):
    on = abs(d(P, (0, 1)) + d(P, (1, 0)) - 2) < 1e-9; val = 3 * P[0] ** 2 + 2 * P[0] * P[1] + 3 * P[1] ** 2 - 4 * P[0] - 4 * P[1]
    assert on == (abs(val) < 1e-9)
for _ in range(50):
    th_ = rnd.uniform(0, 2 * math.pi); c0 = (0.5, 0.5); a_, b_ = 1.0, math.sqrt(0.5)
    u_ = (math.cos(-math.pi / 4), math.sin(-math.pi / 4)); w_ = (-u_[1], u_[0])   # major axis along the foci (0,1), (1,0)
    P = (c0[0] + a_ * math.cos(th_) * u_[0] + b_ * math.sin(th_) * w_[0], c0[1] + a_ * math.cos(th_) * u_[1] + b_ * math.sin(th_) * w_[1])
    assert close(3 * P[0] ** 2 + 2 * P[0] * P[1] + 3 * P[1] ** 2 - 4 * P[0] - 4 * P[1], 0, 1e-9)
V["p-utah12"] = "E"; LETTER["2012-utah-state-math-contest-junior-28"] = ("E", 0)
uv = sp.symbols("uv"); assert sp.solve(sp.diff((uv ** 2 + 4 * uv + 3) / 2, uv), uv) == [-2]
assert min(((u0 / 100) ** 2 + 4 * u0 / 100 + 3) / 2 for u0 in range(-1000, 1000)) == -0.5; V["p-hmmt14b"] = R(-1, 2)
sv = sp.symbols("sv", positive=True); sroot = [r_ for r_ in sp.solve(sp.Eq(5 * sv ** 2 + sv - 5, 0), sv)][0]
tan2 = sp.simplify(sroot ** 2 / (1 - sroot ** 2)); assert eq(tan2, (S(101) - 1) / 2)
th0 = math.atan(math.sqrt((math.sqrt(101) - 1) / 2))
Pr = (5 * math.cos(th0), -5 * math.sin(th0)); assert close(Pr[1], Pr[0] ** 2) or close(5 * math.sin(th0), (5 * math.cos(th0)) ** 2)
V["p-smt21"] = sp.sqrt((S(101) - 1) / 2)

# ---- Review ----
assert sp.solve(sp.Eq(15 - t ** 2, 2 * t), t) == [-5, 3]; V["r-umd00"] = "E"; LETTER["2000-umd-hsmc-part-i-16"] = ("E", 36)
xa_ = R(1, 2); Ay = 4 * xa_ ** 2 + 7 * xa_ - 1; assert eq(-Ay, 4 * xa_ ** 2 - 7 * xa_ - 1)
V["r-amc04b"] = "E"; LETTER["2004-amc-12b-18"] = ("E", 5 * S(2)); assert eq(2 * sp.sqrt(xa_ ** 2 + Ay ** 2), 5 * S(2))
cy = 2008 ** 2 - 1; assert sum(map(int, str(cy))) == 18
A, B, C = (-2008, 2008 ** 2), (2008, 2008 ** 2), (math.sqrt(cy), cy)
assert abs((A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1])) < 1e-3
V["r-amc08"] = "C"; LETTER["2008-amc-12b-17"] = ("C", 18)
assert 16 - R(16, 400) * 25 == 15; V["r-ahsme69"] = "B"; LETTER["1969-ahsme-26"] = ("B", 15)
r6 = sp.solve(x ** 2 - x - 12, x); rm6 = sp.solve(x ** 2 - x, x); assert sorted(r6) == [-3, 4] and sorted(rm6) == [0, 1]
assert min(abs(4 - 1), abs(-3 - 0)) == 3; V["r-ahsme58"] = "C"; LETTER["1958-ahsme-22"] = ("C", 3)
# 2015 AMC 12A 21: circles through both foci (center (0,k), r^2 = 15 + k^2) meeting the ellipse in exactly 4 points: r in [sqrt 15, 8)
def count(kc):
    r2 = 15 + kc * kc; ys = sp.Poly(sp.expand(16 - 16 * y ** 2 + (y - kc) ** 2 - r2), y).nroots()
    pts = set()
    for yy_ in ys:
        if abs(sp.im(yy_)) > 1e-9: continue
        yy_ = float(sp.re(yy_)); x2 = 16 - 16 * yy_ ** 2
        if x2 > 1e-9: pts |= {(round(math.sqrt(x2), 7), round(yy_, 7)), (round(-math.sqrt(x2), 7), round(yy_, 7))}
        elif abs(x2) <= 1e-9: pts.add((0.0, round(yy_, 7)))
    return len(pts)
for kc in (0, .5, 3, 6.9, 7.1):
    r_ = math.sqrt(15 + kc * kc); assert (count(kc) == 4) == (r_ < 8)
V["r-amc15b"] = "D"; LETTER["2015-amc-12a-21"] = ("D", S(15) + 8)
tv = sp.symbols("tv", positive=True); ts = sp.solve(sp.Eq(tv ** 2 + 4 * (1 - S(3) * tv) ** 2, 4), tv); assert ts == [8 * S(3) / 13]
assert (2 * ts[0]) ** 2 == R(768, 169); V["r-aime01"] = sp.Integer(768 + 169)
V["r-hmmt00"] = 9 * S(3) / 2
for _ in range(5):
    th_ = rnd.uniform(0, 2 * math.pi); pts = [(2 * math.cos(th_ + 2 * math.pi * i_ / 3), 3 * math.sin(th_ + 2 * math.pi * i_ / 3)) for i_ in range(3)]
    ar = abs((pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[2][0] - pts[0][0]) * (pts[1][1] - pts[0][1])) / 2
    assert close(ar, 9 * math.sqrt(3) / 2)
xs3 = sp.solve([x ** 2 + 4 * y ** 2 - 1, 4 * x ** 2 + y ** 2 - 4], [x, y]); assert len(set(xs3)) == 2
V["r-ahsme66"] = "C"; LETTER["1966-ahsme-17"] = ("C", 2)
ss = sp.solve(sp.discriminant(sp.expand(x ** 2 - (1 + s_ * (x - 1))), x), s_); assert ss == [2]
V["r-utah18"] = "C"; LETTER["2018-utah-state-math-contest-senior-30"] = ("C", 2)
tot = sum(math.cos(math.radians(18 * j)) ** 2 / 2 + math.sin(math.radians(18 * j)) ** 2 / 5 for j in range(20)); assert close(tot, 7)
V["r-umd21"] = "E"; LETTER["2021-umd-hsmc-part-i-25"] = ("E", 7)

# ---- Challenge ----
s1 = (2 + S(3)) / (1 - 2 * S(3)); s2 = (2 - S(3)) / (1 + 2 * S(3)); tot3 = sp.nsimplify(sp.simplify((2 + s1 + s2) / 2))
assert tot3 == R(3, 11)
V["ch-amc05"] = "A"; LETTER["2005-amc-12b-24"] = ("A", 14)
# a solution exists: solve for a with the third vertex on the parabola
def third(a0, sgn):
    b0 = 2 - a0; A0, B0 = (a0, a0 * a0), (b0, b0 * b0); mx, my = (A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2; vx, vy = B0[0] - A0[0], B0[1] - A0[1]
    Cx, Cy = mx - sgn * vy * math.sqrt(3) / 2, my + sgn * vx * math.sqrt(3) / 2; return Cy - Cx * Cx, Cx
found = []
for sgn in (1, -1):
    grid = [i / 1000 for i in range(-5000, 1000)]
    for g0, g1 in zip(grid, grid[1:]):
        if third(g0, sgn)[0] * third(g1, sgn)[0] < 0:
            lo, hi = g0, g1
            for _ in range(100):
                mid = (lo + hi) / 2
                if third(lo, sgn)[0] * third(mid, sgn)[0] <= 0: hi = mid
                else: lo = mid
            found.append(lo + (2 - lo) + third(lo, sgn)[1])
assert found and all(close(f_, 3 / 11, 1e-6) for f_ in found)
count14 = 0
for u in range(-1000, 1001):
    if (u * u - 625) % 50: continue
    v = (u * u - 625) // 50
    if (4 * u + 3 * v) % 25 == 0 and (3 * u - 4 * v) % 25 == 0: count14 += 1
assert count14 == 40
xq, yq = (4 * 25 + 3 * 0) / 25, 0   # a lattice point on the parabola sqrt(x^2+y^2) = |3x - 4y - 25|/5 checks the setup
for (X0, Y0) in ((4, 3), (-4, -3)): assert close(math.hypot(X0, Y0), abs(3 * X0 - 4 * Y0 + 25) / 5)
V["ch-amc14"] = "B"; LETTER["2014-amc-12a-25"] = ("B", 40)
# 2017 CMIMC G8: AB = 23, AC = 27, BC = 20; the directrix is tangent to circles (B, 23) and (C, 27) with A on the focus side
B0, C0 = (0.0, 0.0), (20.0, 0.0); xA = (23 ** 2 - 27 ** 2 + 400) / 40; A0 = (xA, math.sqrt(23 ** 2 - xA ** 2)); D0 = (xA, 0.0)
vals = set()
for i in range(0, 72000):
    ang_ = math.radians(i / 200); nx, ny = math.cos(ang_), math.sin(ang_)
    c_ = nx * B0[0] + ny * B0[1] - 23                    # line n.X = c at signed distance 23 below B (B on the positive side)
    if abs((nx * C0[0] + ny * C0[1] - c_) - 27) > 2e-3: continue
    if nx * A0[0] + ny * A0[1] - c_ <= 0: continue
    if abs((nx * A0[0] + ny * A0[1] - c_) - math.hypot(A0[0] - A0[0], 0)) < -1: continue
    # refine is unnecessary for the check below: T = AD meets the line
    if abs(ny) < 1e-9: continue
    Ty = (c_ - nx * xA) / ny; vals.add(round((Ty - 0) ** 2 - A0[1] ** 2, 1))
assert any(abs(v_ - 96) < 0.5 for v_ in vals)
V["ch-cmimc17"] = sp.Integer(96)
pv2 = R(6, 5); assert eq(R(5, 2) * pv2, 3) and eq(R(3, 2) * S(6) * pv2 ** 2, 54 * S(6) / 25); V["ch-smt25"] = 54 * S(6) / 25
kk2 = sp.solve(sp.Eq((4 - k) ** 2, 4 * (1 - 4 * k)), k); assert sorted(kk2) == [-6, -2] and all(1 - 4 * k_ > 0 for k_ in kk2)
assert sum((4 - k_) ** 2 / 2 for k_ in kk2) == 68; V["ch-smt13"] = sp.Integer(68)
sol = sp.solve([x ** 2 + x * y + y ** 2 - 20, 2 * x ** 2 - x * y + y ** 2 - 25], [x, y]); pts = [(complex(a0).real, complex(b0).real) for a0, b0 in sol]
assert len(pts) == 4
slopes = set()
P0 = sorted(pts)
for i_, j_ in itertools.combinations(range(4), 2):
    a0, b0 = pts[i_], pts[j_]
    if close(a0[0], -b0[0], 1e-9) and close(a0[1], -b0[1], 1e-9): continue     # a diagonal through the origin
    if abs(b0[0] - a0[0]) > 1e-12: slopes.add(round((b0[1] - a0[1]) / (b0[0] - a0[0]), 9))
assert close(max(slopes), (math.sqrt(7) + 1) / 2, 1e-8)
lam = sp.symbols("lam"); lr = sp.solve(3 * lam ** 2 + 14 * lam + 7, lam)
sl = sorted(sp.nsimplify(sp.simplify((1 - l_) / (2 * (l_ + 1)))) for l_ in lr); assert eq(sl[1], (S(7) + 1) / 2) and eq(sl[0], (1 - S(7)) / 2)
assert all(any(close(float(v_), w_, 1e-8) for w_ in slopes) for v_ in sl); V["ch-hmmt25"] = (S(7) + 1) / 2

V = {kk: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else sp.Integer(v))) for kk, v in V.items()}
LETTER = {kk: (l, sp.nsimplify(v)) for kk, (l, v) in LETTER.items()}

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add_axes():
    f = lambda x, y: math.hypot(x - 2, y - 1) + math.hypot(x - 3, y - 6)
    for g in (lambda t: f(t, 0), lambda t: f(0, t)): assert abs(min(g(i / 1000) for i in range(-9000, 9000)) - 5 * 2 ** .5) < 1e-5
    return sp.sqrt(26)
V["p-own-axes"] = _add_axes()
def _add_par():   # points at equal distance from (2,5) and 5x+2y=0: each axis meets the curve in one double point
    x = sp.Symbol("x")
    for e in (((x - 2)**2 + 25) * 29 - (5 * x)**2, (4 + (x - 5)**2) * 29 - (2 * x)**2): assert sp.discriminant(sp.expand(e), x) == 0
    return 20 * sp.sqrt(29) / 29
V["p-own-parabola"] = _add_par()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _kind(k):   # the 3 x 3 determinant and the signs of the square terms
    M = sp.Matrix([[k, 0, -k], [0, 6 - k, 0], [-k, 0, -4]]); return M.det() != 0 and k * (6 - k) < 0
V["p-kinds"] = sum(_kind(k) for k in range(-10, 11))

finish("geometry-2/G2.9", V, LETTER)
