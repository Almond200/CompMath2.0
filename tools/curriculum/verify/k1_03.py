#!/usr/bin/env python3
"""Independent verification of calculus/K1.3 (Sums over the Roots).

Every sum is taken over the roots themselves, found numerically to 60 digits, and the value is recognized as a
fraction afterwards; P'/P is not used for the answers. The shared end (verify/common.py) compares the chapter
and the live keys.

usage: python3 tools/curriculum/verify/k1_03.py
"""
import itertools, random, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import mpmath as mp
import sympy as sp

mp.mp.dps = 60
random.seed(13)
V, LETTER = {}, {}
x = sp.Symbol("x"); R = sp.Rational
def roots(*c): return mp.polyroots([mp.mpf(v) for v in c], maxsteps=500, extraprec=400)
def unity(n): return [mp.expjpi(mp.mpf(2 * k) / n) for k in range(n)]
def frac(v, top=10 ** 6):
    v = mp.mpc(v); assert abs(v.imag) < mp.mpf(10) ** -35, v
    f = Fraction(str(mp.nstr(v.real, 50))).limit_denominator(top); assert abs(mp.mpf(f.numerator) / f.denominator - v.real) < mp.mpf(10) ** -30, v
    return R(f.numerator, f.denominator)
def S(f, rs, **k): return frac(mp.fsum(f(r) for r in rs), **k)
def prod(f, it): return mp.fprod(f(r) for r in it)
def dr(r, rs): return mp.fprod(r - s for s in rs if s is not r)       # the product of the differences, P'(r) for a monic P

# ---- theorems on random polynomials ----
for _ in range(6):
    n = random.randint(2, 5); c = [1] + [random.randint(-6, 6) for _ in range(n)]; P = sp.Poly(c, x)
    if P.discriminant() == 0: continue
    rs = roots(*c); at = R(random.randint(20, 40), 3); val = lambda k: mp.mpf(str(sp.N(P.diff((x, k)).eval(at) if k else P.eval(at), 55))); X = mp.mpf(at.p) / at.q
    assert abs(mp.fsum(1 / (X - r) for r in rs) - val(1) / val(0)) < 1e-40
    assert abs(mp.fsum(1 / (X - r) ** 2 for r in rs) - ((val(1) / val(0)) ** 2 - val(2) / val(0))) < 1e-40
    assert abs(mp.fsum(1 / (X - r) / (X - s) for r, s in itertools.combinations(rs, 2)) - val(2) / (2 * val(0))) < 1e-40
    for m in range(n + 1): assert abs(mp.fsum(r ** m / dr(r, rs) for r in rs) - (0 if m < n - 1 else 1 if m == n - 1 else -c[1])) < 1e-30
    assert abs(prod(lambda q: (q[0] - q[1]) ** 2, itertools.combinations(rs, 2)) - int(P.discriminant())) < 1e-25

c0 = roots(1, 0, -1, 1)
assert S(lambda r: 1 / (2 - r), c0) == R(11, 7); V["c-open"] = S(lambda r: 1 / (1 - r), c0); V["ex-hmmt09a"] = S(lambda r: 1 / (r + 1), c0)
V["c-sign"] = "B"
t = sp.Symbol("t"); V["ex-hmmt09c"] = sp.solve(sp.diff((x - 1) * (x - 3) * (x - 5) * (x - t), x).subs(x, 7), t)[0]
def third(P): return [r for r in sp.roots(sp.diff(P, x), x) if P.subs(x, r) != 0][0]
assert sp.simplify(sp.diff((x - 1) ** 30 * (x - 6) ** 20, x).subs(x, 4)) == 0
V["p-first"] = 10; V["p-sum1"] = S(lambda r: 1 / (r - 1), roots(1, -4, 1, 7))
P = sum(x ** k for k in range(1, 2019)) - 1345; V["p-smt18"] = R(sum(range(1, 2019)), 2018 - 1345)
small = lambda n, C: (S(lambda r: 1 / (1 - r), roots(*([1] * n + [-C]))), R(n * (n + 1), 2 * (n - C))); assert small(12, 5)[0] == small(12, 5)[1]
V["p-num"] = S(lambda r: r / (r - 2), roots(1, 0, -3, 5))
for n in (5, 9, 14): assert abs((2 ** n - 1) * mp.fsum(1 / (2 - w) for w in unity(n)[1:]) - ((n - 2) * 2 ** (n - 1) + 1)) < 1e-40
V["p-hmmt07"] = sp.Integer(2005) * 2 ** 2006 + 1
rs = roots(2, -1, 1, -1); assert all(abs(r) < 1 for r in rs); V["p-mmaths"] = S(lambda r: r / (1 - r), rs)

V["ex-bmt22"] = S(lambda r: 1 / (1 - r * r), roots(1, -2022, 2022, 2022), top=10 ** 5)
f = S(lambda r: 1 / (r * r + 1), roots(*([1] + [0] * 16 + [-7, 0, 0, 1]))); assert f == R(187, 53); V["ex-cmimc16"] = f.p + f.q
V["c-plan"] = "B"
v = mp.fsum((5 + mp.cos(mp.pi * k / 1009)) / (26 + 10 * mp.cos(mp.pi * k / 1009)) for k in range(2018)); w = mp.mpf(2018) * mp.mpf(5) ** 2017 / (mp.mpf(5) ** 2018 - 1); assert abs(v - w) < 1e-40
V["ex-cmimc18"] = "2018*5^2017/(5^2018-1)"
V["p-r24"] = S(lambda r: 1 / (r * r - 4), roots(1, 0, 1, -1)); V["p-chmmc18"] = S(lambda r: 1 / (r ** 3 - 2), roots(1, 0, -2, 3))
V["p-bmt21"] = S(lambda z: 1 / (1 - z ** 2020), unity(2021)[1:])
z = mp.expjpi(mp.mpf(1) / 4); v = mp.fsum(1 / (1 - z * mp.expjpi(mp.mpf(k) / 7)) for k in range(14)); V["p-bmt19"] = frac(v.real) - frac(v.imag); assert frac(v.real) == 7
a, b, c = roots(1, -2, 3, -4); V["p-cmimc19"] = frac(sum(1 / (p * (q * q + r * r - p * p)) for p, q, r in ((a, b, c), (b, c, a), (c, a, b))))

V["ex-pumac10"] = S(lambda r: 1 / (r - 2) ** 2, roots(3, -5, 2, -6)); assert S(lambda r: 1 / r ** 2, roots(1, 2, -4, 1, 3, 2, 1)) == -2
V["c-neg"] = "B"; V["p-smt11"] = S(lambda r: 1 / r ** 2, roots(1, 3, 0, 3, 2)); V["p-negsq"] = S(lambda r: 1 / (r - 1) ** 2, roots(1, -2, 1, 3))
V["p-pairs"] = frac(mp.fsum(1 / (1 - r) / (1 - s) for r, s in itertools.combinations(roots(1, 0, -5, 3, 7), 2)))
best = max(sum(u * v for u, v in itertools.combinations(q, 2)) for _ in range(20000) for w in [[random.uniform(-3, 1) for _ in range(3)]] for q in [w + [-4 - sum(w)]]); assert best < 6.000001; V["p-real4"] = 6

rs = roots(1, -22, 80, -67); v = S(lambda r: dr(r, rs), rs); V["ex-amc19"] = "B"; LETTER["2019-amc-10a-24"] = ("B", v); assert v == 244
q3, q5, q7 = mp.sqrt(3), mp.sqrt(5), mp.sqrt(7); rs = [-q3 + q5 + q7, q3 - q5 + q7, q3 + q5 - q7]; V["ex-smt13"] = S(lambda r: r ** 4 / dr(r, rs), rs)
V["c-sgn"] = "B"; rs = [mp.mpf(k) for k in (1, 2, 5, 9)]; assert [dr(r, rs) > 0 for r in rs] == [False, True, False, True]
rs = roots(1, -4, 2, 5); V["p-h1"] = S(lambda r: r ** 3 / dr(r, rs), rs)
sq = lambda rs: frac(prod(lambda q: (q[0] - q[1]) ** 2, itertools.combinations(rs, 2)))
V["p-disc1"] = sq(roots(1, 0, -3, 1)); V["p-bmt25"] = sq(unity(5)); V["p-prod"] = frac(prod(lambda r: r * r + 1, roots(1, 0, -2, 3))); V["p-quintic"] = sq(roots(1, 0, 0, 0, -1, -1))

V["r-one"] = S(lambda r: 1 / (3 - r), roots(1, 0, -6, 2)); V["r-bal"] = third((x - 2) ** 3 * (x + 4) ** 6)
V["r-miss"] = sp.solve(sp.diff((x - 1) * (x - 2) * (x - t), x).subs(x, 4), t)[0]; V["r-unity"] = S(lambda z: 1 / (2 - z), unity(6)); V["r-sq0"] = S(lambda r: 1 / r ** 2, roots(1, 0, 3, -1))
V["r-dif"] = S(lambda r: 1 / (r * r - 1), roots(1, 2, -1, 4)); V["r-disc"] = sq(roots(1, 0, -4, -1)); V["r-four"] = frac(prod(lambda r: 4 * r ** 3, roots(1, 0, 0, 0, -2)))
rs = roots(1, -5, 2, 1); V["r-h2"] = S(lambda r: r ** 4 / dr(r, rs), rs); V["r-four4"] = S(lambda r: 1 / (r * r + 4), roots(1, 0, 0, 1, 1))
V["r-cos"] = S(lambda k: 1 / (5 - 4 * mp.cos(2 * mp.pi * k / 5)), range(5))

V["ch-fourth"] = 1 / -(R(1, 2) - R(1, 3) + R(1, 6))
A, B, C = sp.symbols("A B C"); sols = sp.solve([(-A) * (-B) * (-C) - 2, A * (A - B) * (A - C) + 3, B * (B - A) * (B - C) - 6], [A, B, C], dict=True)   # such a quartic exists
assert sols and any(abs(complex(sp.N((C * (C - A) * (C - B)).subs(s))) + 3) < 1e-9 for s in sols)
rs = roots(1, 0, -3, 1); V["ch-recsq"] = frac(mp.fsum(1 / (u - v) ** 2 for u, v in itertools.combinations(rs, 2)))
f = lambda X: mp.fsum(mp.mpf(k) / (X - k) for k in range(1, 21)) - 2
def bis(lo, hi):
    for _ in range(190):
        mid = (lo + hi) / 2; lo, hi = (mid, hi) if f(mid) > 0 else (lo, mid)
    return lo
V["ch-len"] = frac(mp.fsum(bis(mp.mpf(k) + mp.mpf(10) ** -50, mp.mpf(k + 1) - mp.mpf(10) ** -50 if k < 20 else mp.mpf(1000)) - k for k in range(1, 21)))
rs = roots(*([1] + [0] * 8 + [5, 1])); V["ch-inv"] = S(lambda r: 1 / dr(r, rs) / (r - 1), rs)
V["ch-hmmt13"] = S(lambda z: 1 / (1 + z + z * z), unity(23))
sys.exit(finish("calculus/K1.3", V, LETTER))
