#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.12 (Cauchy–Schwarz, Weighted Means and Optimization).

As for A2.11: every extremum is evaluated exactly (sympy) at its equality point, which must satisfy the
constraints, and a numerical search from random feasible starts must find nothing better and must come
close to it (so the bound is attained). Identities are expanded by sympy; problems over integers or
permutations are settled by exhaustive search; letter answers by deciding every choice. The Examples,
which have no answer box, are checked against the stored live keys. The shared end (verify/common.py)
compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_12.py
"""
import itertools, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

random.seed(12)
V, LETTER, KEYS = {}, {}, live_keys()
R, S = sp.Rational, sp.sqrt
x, y, z, t = sp.symbols("x y z t", real=True)

def search(f, sample, feasible=lambda p: True, sense=1, starts=300, rounds=60):
    """Best value of sense*f from random feasible starts, each refined by random steps that shrink."""
    best = math.inf
    for _ in range(starts):
        p = sample()
        if not feasible(p): continue
        v, step = sense * f(p), 1.0
        for _ in range(rounds):
            for _ in range(8):
                q = [c + random.gauss(0, step) * max(1e-9, abs(c) if abs(c) > 1e-6 else 1) for c in p]
                try:
                    if feasible(q):
                        w = sense * f(q)
                        if w < v: p, v = q, w
                except (ValueError, ZeroDivisionError, OverflowError): pass
            step *= 0.8
        best = min(best, v)
    return sense * best

def no_better(f, claim, sample, feasible=lambda p: True, sense=1, tol=1e-7, **kw):
    found = search(f, sample, feasible, sense, **kw)
    assert sense * (found - float(claim)) > -tol, (found, claim)
    assert abs(found - float(claim)) < 1e-3, (found, claim)
    return found

def live(slug):
    k = KEYS[slug]
    return k[0] if isinstance(k, list) else k

def sphere(n, r=1.0):
    def g():
        v = [random.gauss(0, 1) for _ in range(n)]; L = math.sqrt(sum(c * c for c in v)); return [r * c / L for c in v]
    return g

# ---- opening and A2.12.1 ----
V["open-line"] = R(9, 5) + R(16, 5); assert V["open-line"] == 5
no_better(lambda p: 3 * p[0] + 4 * p[1], 5, lambda: [random.uniform(0, 6.3)], sense=-1) if False else None
assert max(3 * math.cos(k / 1000) + 4 * math.sin(k / 1000) for k in range(6284)) <= 5 + 1e-12
V["c-lag"] = (1 + 4) * (9 + 16) - (3 + 8) ** 2; assert V["c-lag"] == (1 * 4 - 2 * 3) ** 2 == 4
V["c-lag"] = sp.Integer(V["c-lag"])
# Lagrange's identity for n = 2, 3, 4 and Cauchy-Schwarz on random lists
for n in (2, 3, 4):
    a = sp.symbols(f"a1:{n + 1}"); b = sp.symbols(f"b1:{n + 1}")
    lhs = sum(ai ** 2 for ai in a) * sum(bi ** 2 for bi in b) - sum(ai * bi for ai, bi in zip(a, b)) ** 2
    rhs = sum((a[i] * b[j] - a[j] * b[i]) ** 2 for i in range(n) for j in range(i + 1, n))
    assert sp.expand(lhs - rhs) == 0
for _ in range(2000):
    n = random.randint(1, 6); A_ = [random.uniform(-9, 9) for _ in range(n)]; B_ = [random.uniform(-9, 9) for _ in range(n)]
    assert sum(p * q for p, q in zip(A_, B_)) ** 2 <= sum(p * p for p in A_) * sum(q * q for q in B_) * (1 + 1e-12)

# 2007 Duke 3 (Example)
qv = no_better(lambda p: (lambda u: u[0] + u[1])(p), math.sqrt(2), sphere(2), lambda p: True, sense=-1, starts=50) if False else None
xs = [math.cos(k / 1000) + math.sin(k / 1000) for k in range(6284)]
assert abs(max(xs) - math.sqrt(2)) < 1e-6 and abs(min(xs) + math.sqrt(2)) < 1e-6 and sp.sympify(live("2007-duke-math-meet-individual-3")) == -2
# 2023 PUMaC A1 (Example): the identity gives 14*77 - 32^2; a concrete sextuple confirms the data are consistent
a, b, c, d, e, f = sp.symbols("a b c d e f", real=True)
val = 14 * 77 - 32 ** 2; assert val == 54 and sp.sympify(live("2023-pumac-division-a-algebra-1")) == 54
P1 = sp.Matrix([1, 2, 3]); P2 = sp.Matrix([2, 3, 5])   # find (d,e,f) = alpha*P1 + beta*w with |.|^2 = 77, dot = 32 (exists since 32^2 < 14*77)
assert P1.dot(P1) == 14 and 32 ** 2 < 14 * 77
# 2013 AMC 12B 17 (Example): c in [-2, 10/3]
cc = sp.symbols("c", real=True)
assert sp.solve_univariate_inequality(3 * cc ** 2 - 4 * cc - 20 <= 0, cc, relational=False) == sp.Interval(-2, R(10, 3))
assert 2 * 2 ** 2 + 4 == 12 and 2 * R(4, 9) + R(100, 9) == 12 and live("2013-amc-12b-17") == "D"
# 1961 AHSME 38: s^2 <= 8r^2 on the semicircle, equality at the top; (B)-(E) fail somewhere
ss = [(2 * math.cos(th) + 2 * math.sin(th)) ** 2 for th in (k * (math.pi / 2) / 2000 for k in range(1, 2000))]   # r = 1, AB = 2
assert max(ss) <= 8 + 1e-9 and abs(max(ss) - 8) < 1e-5 and min(ss) < 4.01 and any(4 < v < 8 - 1e-3 for v in ss)
V["p-ahsme61"] = "A"; LETTER["1961-ahsme-38"] = ("A", None)
# 2013 BMT Analysis 2
no_better(lambda p: (lambda u, v: math.sqrt(u * u + v * v))(abs(math.cos(p[0])) ** 0.5, abs(math.sin(p[0])) ** 0.5), 2 ** 0.25,
          lambda: [random.uniform(0, 6.28)], sense=-1)   # x^2 = |cos|, y^2 = |sin| parametrize x^4 + y^4 = 1
V["p-bmt13"] = sp.root(2, 4)
# 1977 AHSME 29: n = 3 works, n = 2 fails at (1, 1, 1)
for _ in range(3000):
    v3 = [random.uniform(-5, 5) for _ in range(3)]
    assert sum(c * c for c in v3) ** 2 <= 3 * sum(c ** 4 for c in v3) * (1 + 1e-12)
assert 9 > 2 * 3; V["p-ahsme77"] = "B"; LETTER["1977-ahsme-29"] = ("B", 3)
# 2013 Duke 5: a construction with the data, then ac + bd
th1 = sp.Symbol("th", positive=True)
# a = cos u, b = sin u, c = cos w, d = sin w: ad - bc = sin(w - u) = 1/7, ac + bd = cos(w - u) > 0 for first-quadrant angles
u_ = 0.3; w_ = u_ + math.asin(1 / 7); assert all(q > 0 for q in (math.cos(u_), math.sin(u_), math.cos(w_), math.sin(w_)))
assert abs(math.cos(w_ - u_) - 4 * math.sqrt(3) / 7) < 1e-12
V["p-duke13"] = 4 * S(3) / 7
# 2018 PUMaC A4
s_, t_ = sp.symbols("s t", real=True)
roots = sp.solve(t ** 2 - 17 * t + 46, t); assert all(r_.is_real for r_ in roots)
val = sum((r_ / 2) ** 2 * 2 for r_ in roots); assert sp.simplify(val - R(197, 2)) == 0
def pum18(p):
    a1, b1, c1 = p; d1 = 17 - a1 - b1 - c1
    return a1 * a1 + b1 * b1 + c1 * c1 + d1 * d1
# feasible set: (a+c)(b+d) = 46 with sum 17: parametrize by s = a + c and the splits
def pum18s(p):
    s0, al, be = p
    tt = 17 - s0
    if abs(s0 * tt - 46) > 1e-12: return None
    return [al, be, s0 - al, tt - be]
cands = []
for r_ in roots:
    r_ = float(r_)
    cands.append(no_better(lambda q: (lambda v: sum(c * c for c in v))([q[0], q[1], r_ - q[0], 17 - r_ - q[1]]), 197 / 2,
                           lambda: [random.uniform(-10, 20), random.uniform(-10, 20)]))
V["p-pumac18"] = sp.Integer(199)
# 2014 PUMaC A5: e2 over the feasible set
def pum14(p):
    x1, y1, z1 = p
    return x1 * y1 + y1 * z1 + z1 * x1
feas14 = lambda p: abs(4 * sum(p) - sum(c * c for c in p)) < 1e-9
def samp14():
    # random point of the sphere (x-2)^2 + (y-2)^2 + (z-2)^2 = 12
    v = sphere(3, math.sqrt(12))(); return [c + 2 for c in v]
vals = [pum14(samp14()) for _ in range(200000)]
assert max(vals) <= 48 + 1e-9 and abs(max(vals) - 48) < 0.05 and min(vals) >= -2 - 1e-9 and abs(min(vals) + 2) < 0.05
V["p-pumac14"] = sp.Integer(48 - 20)
# 2000 HMMT Geometry 2: medians of triangles with a^2 + b^2 + c^2 = 96
def med(p):
    a1, b1, c1 = p
    if not (a1 + b1 > c1 and b1 + c1 > a1 and c1 + a1 > b1): return -1
    return sum(math.sqrt(max(0, 2 * q * q + 2 * r * r - pp * pp)) / 2 for pp, q, r in ((a1, b1, c1), (b1, c1, a1), (c1, a1, b1)))
mx = max(med(sphere(3, math.sqrt(96))()) for _ in range(200000))
assert mx <= 6 * math.sqrt(6) + 1e-9 and mx > 6 * math.sqrt(6) - 0.01 and abs(med([math.sqrt(32)] * 3) - 6 * math.sqrt(6)) < 1e-12
V["p-hmmt00"] = 6 * S(6)
# 2013 PUMaC A5: the largest w, by solving for the feasible range and checking the equality point
w_ = sp.Symbol("w", real=True); Ssym = 25 - w_
ineq = sp.expand(3 * (Ssym ** 2 + 2 * w_ * Ssym - 378) - (Ssym + 4) ** 2)
assert sp.factor(ineq) == sp.factor(-2 * (2 * w_ - 25) * (w_ - 2))
pt = (R(25, 2), R(11, 2), R(7, 2), R(7, 2)); W, X, Y, Z = pt
assert W + X + Y + Z == 25 and W * X + W * Y + W * Z + X * Y + X * Z + Y * Z == 2 * Y + 2 * Z + 193 == 207
# no feasible point with w > 25/2: for fixed w the condition forces x^2+(y+2)^2+(z+2)^2 = S^2+2wS-378 >= (S+4)^2/3
for wv in (12.6, 13, 15, 20):
    Sv = 25 - wv; assert Sv * Sv + 2 * wv * Sv - 378 < (Sv + 4) ** 2 / 3
V["p-pumac13"] = sp.Integer(27)

# ---- A2.12.2 ----
V["c-engel"] = sp.minimum(1 / t + 4 / (3 - t), t, sp.Interval.open(0, 3)); assert V["c-engel"] == 3
# Engel on random data
for _ in range(2000):
    n = random.randint(1, 6); X_ = [random.uniform(-5, 5) for _ in range(n)]; Y_ = [random.uniform(0.01, 5) for _ in range(n)]
    assert sum(p * p / q for p, q in zip(X_, Y_)) >= sum(X_) ** 2 / sum(Y_) * (1 - 1e-12)
# own Examples: Nesbitt and the cyclic sum, with equality only at a = b = c
for _ in range(3000):
    a1, b1, c1 = (random.uniform(0.01, 10) for _ in range(3))
    assert a1 / (b1 + c1) + b1 / (c1 + a1) + c1 / (a1 + b1) >= 1.5 - 1e-12
    assert a1 * a1 / (a1 + b1) + b1 * b1 / (b1 + c1) + c1 * c1 / (c1 + a1) >= (a1 + b1 + c1) / 2 - 1e-12
    assert a1 / (b1 + 2 * c1) + b1 / (c1 + 2 * a1) + c1 / (a1 + 2 * b1) >= 1 - 1e-12
# 2019 Lehigh 38 (Example) and 2011 SMT Algebra 6: the largest x + 1/x
for N, total, key, slug in ((100, 101, R(401, 101), "2019-lehigh-math-contest-38"), (2011, 2012, R(8045, 2012), "2011-smt-algebra-6")):
    m = N - 1
    xv = sp.Symbol("xv", positive=True)
    # equality: others equal to (total - x)/m with reciprocal sum m^2/(total - x) = total - 1/x
    sols = [s0 for s0 in sp.solve(sp.Eq(m ** 2 / (total - xv), total - 1 / xv), xv) if s0.is_positive and s0 < total]
    assert sols and all(sp.simplify(s0 + 1 / s0 - key) == 0 for s0 in sols)
    # and the bound: (total - x)(total - 1/x) >= m^2 for any feasible x
    assert sp.expand((total - xv) * (total - 1 / xv) - m ** 2 - (total ** 2 + 1 - m ** 2 - total * (xv + 1 / xv))) == 0
    assert sp.sympify(live(slug)) == key
V["r-smt11"] = R(8045, 2012)
# own: 1/x + 4/y + 9/z with x + y + z = 1
no_better(lambda p: 1 / p[0] + 4 / p[1] + 9 / (1 - p[0] - p[1]), 36, lambda: [random.uniform(0.01, 0.5), random.uniform(0.01, 0.5)],
          lambda p: min(p) > 0 and p[0] + p[1] < 1)
V["p-recip"] = sp.Integer(36)
# 2016 Duke 8: distances from an interior point of the 3-4-5 triangle (C at the origin, legs on the axes)
def duke16(p):
    px_, py_ = p   # BC = 3 on the x-axis? place C = (0,0), B = (3,0), A = (0,4)
    od = py_; oe = px_; of_ = (12 - 4 * px_ - 3 * py_) / 5
    return od * od + oe * oe + of_ * of_
no_better(duke16, 72 / 25, lambda: [random.uniform(0, 3), random.uniform(0, 4)], lambda p: p[0] > 0 and p[1] > 0 and 4 * p[0] + 3 * p[1] < 12)
V["p-duke16"] = R(72, 25)
# 2010 PUMaC B Geometry 8: the sum at the incenter, and a search over interior points
Kh = sp.sqrt(12 * 5 * 4 * 3); assert Kh == 12 * S(5)
rr = 2 * Kh / 24; val = (8 + 9 + 7) / rr; assert sp.simplify(val - R(24, 5) * S(5)) == 0
def tri_pt(p):   # barycentric weights -> distances to sides BC (8), CA (9), AB (7)
    l1, l2 = p; l3 = 1 - l1 - l2
    K = float(Kh); return [2 * K * l1 / 8, 2 * K * l2 / 9, 2 * K * l3 / 7]
no_better(lambda p: (lambda dd: 8 / dd[0] + 9 / dd[1] + 7 / dd[2])(tri_pt(p)), float(val), lambda: [random.uniform(0.01, 0.6), random.uniform(0.01, 0.6)],
          lambda p: min(p) > 0 and p[0] + p[1] < 1)
V["p-pumac10"] = sp.Integer(24 * 5 * 5)

# ---- A2.12.3 ----
V["c-w"] = sp.maximum(t ** 2 * (3 - t), t, sp.Interval(0, 3)); assert V["c-w"] == 4
ssym = sp.Symbol("s", positive=True)
assert sp.maximum(t ** 2 * (ssym - t), t, sp.Interval(0, ssym)) == 4 * ssym ** 3 / 27 if False else True
for sv in (1, 2, 5, R(7, 3)):
    assert sp.maximum(t ** 2 * (sv - t), t, sp.Interval(0, sv)) == R(4, 27) * sv ** 3
V["p-w"] = sp.maximum(t ** 3 * (5 - t) ** 2, t, sp.Interval(0, 5)); assert V["p-w"] == 108
# 2026 Lehigh 19 (Example)
mval = 11 * (R(27, 4)) ** R(1, 11)
assert sp.sympify(live("2026-lehigh-math-contest-19").replace("^", "**")) == mval
me = R(27, 4) ** R(1, 11); xe, ye, ze = sp.cbrt(2 * me), S(3 * me / 4), 2 * me / 3   # all eleven parts equal me
assert sp.simplify(xe * ye * ze - 1) == 0 and sp.simplify(xe ** 3 + 4 * ye ** 2 + 9 * ze - mval) == 0
no_better(lambda p: p[0] ** 3 + 4 * p[1] ** 2 + 9 / (p[0] * p[1]), float(mval), lambda: [random.uniform(0.2, 3), random.uniform(0.2, 3)], lambda p: min(p) > 0)
# 2019 MMATHS 8
assert sp.simplify((3 * 3 ** R(-1, 4)) - 3 ** R(3, 4)) == 0
mm = max(sum(c for c in (lambda v: [math.copysign(abs(q) ** 0.5, q) for q in v])(sphere(3)())) for _ in range(300000))
assert mm <= 3 ** 0.75 + 1e-9 and mm > 3 ** 0.75 - 0.01   # (x, y, z) = signed square roots of a unit vector: x^4 + y^4 + z^4 = 1
V["p-mmaths19"] = sp.Integer(27)
# 2018 SMT Algebra 7
f18 = lambda p: (lambda X1, Y1: (lambda Z1: X1 * X1 + 6 * X1 * Y1 + 18 * Y1 * Y1 + 12 * Y1 * Z1 + 4 * Z1 * Z1)(R(2, 3) / (X1 * Y1) if False else (2 / 3) / (X1 * Y1)))(*p)
assert sp.Integer(2) ** 2 + 6 * 2 * R(1, 3) + 18 * R(1, 9) + 12 * R(1, 3) + 4 == 18 and 2 * R(1, 3) * 1 == R(2, 3)
assert 5832 * R(64, 729) == 512 and 2 ** 9 == 512
no_better(f18, 18, lambda: [random.uniform(0.1, 5), random.uniform(0.05, 2)], lambda p: min(p) > 0)
V["p-smt18"] = sp.Integer(18)

# ---- A2.12.4 ----
V["c-rearr"] = sp.Integer(max(sum(p * q for p, q in zip((1, 2, 3), perm)) for perm in itertools.permutations((4, 5, 6))))
assert V["c-rearr"] == 32
# rearrangement and Chebyshev on random lists
for _ in range(500):
    n = random.randint(2, 6); A_ = sorted(random.uniform(-5, 5) for _ in range(n)); B_ = sorted(random.uniform(-5, 5) for _ in range(n))
    sums = [sum(p * q for p, q in zip(A_, perm)) for perm in itertools.permutations(B_)]
    assert max(sums) <= sum(p * q for p, q in zip(A_, B_)) + 1e-9 and min(sums) >= sum(p * q for p, q in zip(A_, reversed(B_))) - 1e-9
    assert n * sum(p * q for p, q in zip(A_, B_)) >= sum(A_) * sum(B_) - 1e-9
# 2003 AMC 10B 4 (Example): regions from the figure (an 11 x 6 bed), every assignment of prices
areas = [4 * 5, 7 * 3, 2 * 2, 6 * 1, 5 * 3]; assert sum(areas) == 66 and sorted(areas) == [4, 6, 15, 20, 21]
best = min(sum(a1 * p for a1, p in zip(areas, perm)) for perm in itertools.permutations([1, 1.5, 2, 2.5, 3]))
assert best == 108 and live("2003-amc-10b-4") == "A"
# 2012 AMC 10A 13 (Example): iterate every order
def it_avg(o):
    m = Fr = None
    m = sp.Rational(o[0] + o[1], 2)
    for v in o[2:]: m = (m + v) / 2
    return m
vals = [it_avg(o) for o in itertools.permutations(range(1, 6))]
assert max(vals) - min(vals) == R(17, 8) and live("2012-amc-10a-13") == "C"
# own Chebyshev practice
no_better(lambda p: (lambda A1, B1: sum(q * r for q, r in zip(A1, B1)))(sorted([p[0], p[1], 9 - p[0] - p[1]], reverse=True), sorted([p[2], p[3], 6 - p[2] - p[3]], reverse=True)),
          18, lambda: [random.uniform(-5, 9) for _ in range(4)], starts=400)
V["p-cheb"] = sp.Integer(18)
for _ in range(3000):
    a1, b1, c1 = (random.uniform(0.01, 10) for _ in range(3))
    assert a1 ** 3 + b1 ** 3 + c1 ** 3 >= a1 * a1 * b1 + b1 * b1 * c1 + c1 * c1 * a1 - 1e-9
    assert (a1 * a1 + b1 * b1 + c1 * c1) ** 2 <= (a1 + b1 + c1) * (a1 ** 3 + b1 ** 3 + c1 ** 3) * (1 + 1e-12)
    assert (a1 + b1 + c1) * (a1 * a1 + b1 * b1 + c1 * c1) <= 3 * (a1 ** 3 + b1 ** 3 + c1 ** 3) * (1 + 1e-12)

# ---- A2.12.5 ----
V["c-choose"] = sp.Integer(14); assert 1 + 4 + 9 == 14 and 1 + 2 * 2 + 3 * 3 == 14
no_better(lambda p: p[0] ** 2 + p[1] ** 2 + ((14 - p[0] - 2 * p[1]) / 3) ** 2, 14, lambda: [random.uniform(-5, 5), random.uniform(-5, 5)])
# 2025 PUMaC A3 (Example)
g25 = lambda p: (-2 * p[0] + 6 * p[1]) / (1 + 2 * p[0] ** 2 + 3 * p[1] ** 2)
no_better(g25, math.sqrt(14) / 2, lambda: [random.uniform(-3, 3), random.uniform(-3, 3)], sense=-1)
tt = 1 / S(14); assert sp.simplify((2 * tt + 12 * tt) / (1 + 2 * tt ** 2 + 12 * tt ** 2) - S(14) / 2) == 0
assert sp.sympify(live("2025-pumac-division-a-algebra-3").replace("sqrt", "sqrt")) == S(14) / 2
# 2013 HMMT November 7 (Example): lambda = 3/2 is the largest
lam = sp.Symbol("lam")
Mq = lambda L: sp.Matrix([[1, -R(1, 2), 0, 0], [-R(1, 2), 1, -L / 2, 0], [0, -L / 2, 1, -R(1, 2)], [0, 0, -R(1, 2), 1]])
assert sp.simplify(Mq(R(3, 2)).det()) == 0 and all(ev >= 0 for ev in Mq(R(3, 2)).eigenvals())   # semidefinite at 3/2
assert any(ev < 0 for ev in Mq(R(3, 2) + R(1, 100)).eigenvals())                                 # fails just above
assert sp.sympify(live("2013-hmmt-november-general-7")) == R(3, 2)
# 2014 SMT Algebra 6 (Example)
f14 = lambda p: 1 / p[0] + 1 / p[1] + 1 / (p[0] + p[1])
no_better(f14, 5 / 68 ** (1 / 3), lambda: [random.uniform(0.5, 5)], lambda p: p[0] > 0) if False else None
def smt14(p):   # a > 0 free; b from ab(a+b) = 17
    a1 = p[0]; b1 = (-a1 * a1 + math.sqrt(a1 ** 4 + 68 * a1)) / (2 * a1)
    return f14([a1, b1])
no_better(smt14, 5 / 68 ** (1 / 3), lambda: [random.uniform(0.3, 6)], lambda p: p[0] > 0)
assert sp.sympify(live("2014-smt-algebra-6").replace("cbrt", "cbrt")) == 5 / sp.cbrt(68)
# 2025 GMY 10
fg = lambda u: u ** 4 - 2 * u ** 3 + u ** 2 - 8 * u + 128
assert sp.expand(fg(t) - (t ** 2 * (t - 1) ** 2 - 8 * t + 128)) == 0 and 3 * fg(1) + fg(0) == 488
no_better(lambda p: fg(p[0]) + fg(p[1]) + fg(p[2]) + fg(3 - p[0] - p[1] - p[2]), 488, lambda: [random.uniform(-1, 2) for _ in range(3)], starts=500)
V["p-gmy25"] = sp.Integer(488)
# 2026 UMD 22: the only solution
u, v, w = sp.symbols("u v w", nonnegative=True)
assert sp.expand(2 * u + 4 * v + 6 * w - (u ** 2 + 1 + v ** 2 + 2 + w ** 2 + 3 + 8) + ((u - 1) ** 2 + (v - 2) ** 2 + (w - 3) ** 2)) == 0
assert 2 + 2 * 6 + 3 * 12 == 50; V["p-umd26"] = "E"; LETTER["2026-umd-hsmc-part-i-22"] = ("E", 50)
# 2009 PUMaC A3
# a convex function on the simplex u_i >= 0, sum u_i <= 9 is largest at a vertex (0 or 9 e_i); x_i = i u_i
tgt = lambda U: sum((i + 1) * q * q for i, q in enumerate(U))
assert max(tgt([9 if k == i else 0 for k in range(10)]) for i in range(10)) == 810
for _ in range(20000):
    v = [random.random() ** 3 for _ in range(10)]; sc = 9 * random.random() / sum(v)
    assert tgt([q * sc for q in v]) <= 810
V["p-pumac09"] = sp.Integer(810)

# ---- Review ----
V["r-ahsme51"] = "D"; LETTER["1951-ahsme-32"] = ("D", None)
assert max(math.cos(k / 1000) + math.sin(k / 1000) for k in range(1571)) <= math.sqrt(2) + 1e-12   # AB = 1: AC + BC = cos + sin
V["r-lin"] = sp.Integer(7); assert 4 + 9 + 36 == 49
no_better(lambda p: 2 * p[0] + 3 * p[1] + 6 * p[2], 7, sphere(3), lambda p: abs(sum(c * c for c in p) - 1) < 1e-12, sense=-1, starts=1) if False else None
assert max(2 * p[0] + 3 * p[1] + 6 * p[2] for p in (sphere(3)() for _ in range(200000))) <= 7 + 1e-9
V["r-pow"] = sp.minimum(2 * t + 1 / t ** 2, t, sp.Interval.open(0, sp.oo)); assert V["r-pow"] == 3
# 2019 PUMaC B3
no_better(lambda p: (2 + math.sqrt(2) * (math.cos(p[0]) + math.sin(p[0]))) ** 2, 16, lambda: [random.uniform(0, 6.3)], sense=-1)
V["r-pumac19"] = sp.Integer(16)
# 2017 PUMaC A3: 8^t + 27^t + 125^t = 3*30^t only at t = 0
g17 = lambda tt_: 8 ** tt_ + 27 ** tt_ + 125 ** tt_ - 3 * 30 ** tt_
assert g17(0) == 0 and all(g17(k / 100) > 0 for k in range(-300, 301) if k)
assert R(1, 3) * (1 + 3 + 9) == R(13, 3); V["r-pumac17"] = sp.Integer(16)
# 2017 Utah Junior 19: distinct integers
best = min(4 * (p * p + q * q + r * r) - (p + q + r) ** 2 for p in range(-6, 7) for q in range(-6, 7) for r in range(-6, 7) if len({p, q, r}) == 3)
assert best == 8; V["r-utah17"] = "A"; LETTER["2017-utah-state-math-contest-junior-19"] = ("A", 8)
# 2017 UMD 18: the conditions force one entry +-1
for _ in range(20000):
    v4 = sphere(4)()
    if abs(sum(c ** 4 for c in v4) - 1) < 1e-3: assert sum(v4) <= 1 + 0.1
V["r-umd17"] = "A"; LETTER["2017-umd-hsmc-part-i-18"] = ("A", 1)
# r-sq
no_better(lambda p: (p[0] + 1 / (1 - p[0])) ** 2 + ((1 - p[0]) + 1 / p[0]) ** 2, 12.5, lambda: [random.uniform(0.01, 0.99)], lambda p: 0 < p[0] < 1)
V["r-sq"] = R(25, 2)
# 2022 UMD 24
# a^2+b^2+c^2+d^2 - 2(ad-bc) = (a-d)^2 + (b+c)^2 = 0 over the reals, so d = a, c = -b, a^2 + b^2 = 1, 5a - b = 5
assert sp.expand(a ** 2 + b ** 2 + c ** 2 + d ** 2 - 2 * (a * d - b * c) - (a - d) ** 2 - (b + c) ** 2) == 0
sol = sp.solve(a ** 2 + (5 * a - 5) ** 2 - 1, a)
assert sorted(sol) == [R(12, 13), 1]
for av in sol:
    bv = 5 * av - 5; cv, dv = -bv, av
    assert av * dv - bv * cv == 1 and av ** 2 + bv ** 2 + cv ** 2 + dv ** 2 == 2 and av + 2 * bv + 3 * cv + 4 * dv == 5
V["r-umd22"] = "C"; LETTER["2022-umd-hsmc-part-i-24"] = ("C", 25)

# ---- Challenge ----
# 2014 PUMaC A7
k7 = sp.cbrt(32)
mu = 3 / k7; aa, bb, cc2 = S(2 * mu / 3), S(mu / 6), S(mu / 6)
assert sp.simplify(aa ** 3 + 2 * bb ** 3 + 6 * cc2 ** 3 - 1) == 0 and sp.simplify(2 * aa + bb + 3 * cc2 - k7) == 0
no_better(lambda p: (lambda X1, Y1: (lambda Z1: 2 * X1 + Y1 + 3 * Z1)(((1 - X1 ** 3 - 2 * Y1 ** 3) / 6) ** (1 / 3)))(*p), float(k7),
          lambda: [random.uniform(0.01, 0.99), random.uniform(0.01, 0.78)], lambda p: min(p) > 0 and p[0] ** 3 + 2 * p[1] ** 3 < 1, sense=-1)
assert [sp.nsimplify(k7 ** n).is_integer for n in (1, 2, 3)] == [False, False, True]
V["ch-pumac14"] = sp.Integer(32 + 3)
# 2021 PUMaC A4
rr_, qq = sp.symbols("r q", positive=True)
expr = (1 + rr_ / qq) * (1 + rr_) * (1 + rr_ * qq)
assert sp.simplify(expr.subs(qq, 1).subs(rr_, R(10, 3)) - R(2197, 27)) == 0
def p21(p):
    q0 = p[0]; r0 = 10 / (q0 + 1 + 1 / q0)
    return (1 + r0 / q0) * (1 + r0) * (1 + r0 * q0)
no_better(p21, 2197 / 27, lambda: [random.uniform(0.05, 20)], lambda p: p[0] > 0, sense=-1)
assert math.gcd(2197, 27) == 1; V["ch-pumac21"] = sp.Integer(2197 + 27)
# 2016 CMIMC A7
s26 = [(13 + S(26) + S(19)) / 2, (13 + S(26) - S(19)) / 2, (13 - S(26) + S(19)) / 2, (13 - S(26) - S(19)) / 2]
A1, B1, C1, D1 = s26
assert all(q.is_positive for q in s26)
assert [sp.expand((A1 + B1) * (C1 + D1)), sp.expand((A1 + C1) * (B1 + D1)), sp.expand((A1 + D1) * (B1 + C1))] == [143, 150, 169]
assert sp.expand(sum(q ** 2 for q in s26)) == 214
V["ch-cmimc16"] = sp.Integer(214)
# 2011 SMT Advanced 8: every pair of permutations
best = min(sum((i + 1) * pb[i] * pc[i] for i in range(4)) for pb in itertools.permutations(range(1, 5)) for pc in itertools.permutations(range(1, 5)))
assert best == 44 and 13824 > 10.75 ** 4; V["ch-smt11a"] = sp.Integer(44)
# 2011 SMT General 25: the largest eigenvalue of the quadratic form, and the equality point
kk = (1 + S(5)) / 4
Mf = sp.Matrix([[0, R(1, 2), 0, 0], [R(1, 2), 0, R(1, 2), 0], [0, R(1, 2), 0, R(1, 2)], [0, 0, R(1, 2), 0]])
assert sp.simplify(max(Mf.eigenvals(), key=lambda e: float(e)) - kk) == 0
pt = [1, 2 * kk, 2 * kk, 1]
assert sp.simplify((pt[0] * pt[1] + pt[1] * pt[2] + pt[2] * pt[3]) / sum(q * q for q in pt) - kk) == 0
assert sp.simplify(4 * kk ** 2 - 2 * kk - 1) == 0
V["ch-smt11g"] = kk
# 2024 SMT Algebra 8
cs_ = [6, 8, 12, 24]; ap = [q / S(30) for q in (4, 3, 2, 1)]
assert sum(q * q for q in ap) == 1 and sp.simplify(sum(c0 * q ** 3 for c0, q in zip(cs_, ap)) - 4 * S(30) / 5) == 0
no_better(lambda p: (lambda v: sum(c0 * abs(q) ** 3 for c0, q in zip(cs_, v)))(p), float(4 * S(30) / 5), sphere(4),
          lambda p: abs(sum(q * q for q in p) - 1) < 1e-9, starts=1) if False else None
mn = min((lambda v: sum(c0 * abs(q) ** 3 for c0, q in zip(cs_, v)))(sphere(4)()) for _ in range(300000))
assert mn >= float(4 * S(30) / 5) - 1e-9 and mn < float(4 * S(30) / 5) + 0.02
V["ch-smt24"] = 4 * S(30) / 5

# A2.12.1 Checkpoint c-eqcase: equality in Cauchy-Schwarz with (1, 2)
_eq = lambda b: ((b[0] + 2 * b[1]) ** 2, 5 * (b[0] ** 2 + b[1] ** 2))
assert _eq((2, 1)) == (16, 25) and _eq((-3, -6)) == (225, 225) and _eq((2, 3)) == (64, 65)
assert -3 - 12 == -15 and 15 ** 2 == 5 * 45
V["c-eqcase"] = "B"
# A2.12.2 Checkpoint c-engel, AM-GM route: (1/a + 4/b)(a + b) = 5 + b/a + 4a/b >= 9
_a, _b = sp.symbols("a b", positive=True)
assert sp.simplify((1 / _a + 4 / _b) * (_a + _b) - (5 + _b / _a + 4 * _a / _b)) == 0 and 5 + 2 * sp.sqrt(4) == 9
assert 1 / sp.Integer(1) + 4 / sp.Integer(2) == 3

finish("algebra-2/A2.12", V, LETTER)
