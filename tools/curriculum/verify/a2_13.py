#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.13 (Advanced Polynomials and Symmetric Expressions).

Symmetric expressions in roots are recomputed from numerical roots (mpmath, 40 digits) and compared with the
exact value; identities are expanded by sympy; problems over integers are settled by exhaustive search; letter
answers by deciding every choice. The Examples, which have no answer box, are checked against the stored live
keys. The shared end (verify/common.py) compares the chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_13.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 40
V, LETTER, KEYS = {}, {}, live_keys()
R, S = sp.Rational, sp.sqrt
x, y, z, a, b, c, k, t = sp.symbols("x y z a b c k t")

def roots(P):
    """All complex roots of a polynomial in x, with multiplicity, to 40 digits."""
    cs = [mp.mpmathify(sp.N(q, 50)) for q in sp.Poly(sp.expand(P), x).all_coeffs()]
    return mp.polyroots(cs, maxsteps=400, extraprec=200)

def near(v, exact, tol=1e-25):
    return abs(complex(v) - complex(sp.N(exact, 40))) < tol if not isinstance(v, mp.mpc) else abs(v - mp.mpmathify(sp.N(exact, 50))) < tol

def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v

# ---- Opening ----
assert sp.expand((x - 1) * (x - 2) * (x - 4)) == x ** 3 - 7 * x ** 2 + 14 * x - 8
V["open-exp"] = 14
r3 = roots(x ** 3 - 3 * x + 1)
assert all(abs(mp.im(q)) < 1e-30 for q in r3)                       # three real roots
assert near(sum(q ** 2 for q in r3), 6) and near(sum(1 / q ** 2 for q in r3), 9)

# ---- A2.13.1 ----
# Vieta for degree n, checked symbolically for n = 1..5
for n in range(1, 6):
    rs = sp.symbols(f"r1:{n + 1}"); P = sp.Poly(sp.prod([x - q for q in rs]), x).all_coeffs()
    for kk in range(1, n + 1):
        ek = sum(sp.prod(cmb) for cmb in itertools.combinations(rs, kk))
        assert sp.expand(ek - (-1) ** kk * P[kk]) == 0
# Newton's identities, both parts, for n = 2..5 and k = 1..n+3
for n in range(2, 6):
    rs = sp.symbols(f"r1:{n + 1}")
    e = [1] + [sum(sp.prod(cmb) for cmb in itertools.combinations(rs, j)) for j in range(1, n + 1)]
    p = lambda kk: n if kk == 0 else sum(q ** kk for q in rs)
    for kk in range(1, n + 4):
        if kk >= n: rhs = sum((-1) ** (j - 1) * e[j] * p(kk - j) for j in range(1, n + 1))
        else: rhs = sum((-1) ** (j - 1) * e[j] * p(kk - j) for j in range(1, kk)) + (-1) ** (kk - 1) * kk * e[kk]
        assert sp.expand(p(kk) - rhs) == 0, (n, kk)
rr = roots(2 * x ** 3 - 3 * x ** 2 + 5 * x - 7)
assert near(rr[0] * rr[1] + rr[1] * rr[2] + rr[2] * rr[0], R(5, 2))
V["c-vieta"] = R(5, 2)
# 2022 AMC 10A 16 (Example)
P = 10 * x ** 3 - 39 * x ** 2 + 29 * x - 6
assert sp.factor(P) == (x - 3) * (2 * x - 1) * (5 * x - 2)
assert sp.prod([q + 2 for q in (3, R(1, 2), R(2, 5))]) == 30 == -P.subs(x, -2) / 10 and key("2022-amc-10a-16") == "D"
# 2013 SMT General 23 (Example)
ab = roots(x ** 2 - 7 * x + 17)
assert near(sum(q ** 4 for q in ab), -353) and str(key("2013-smt-general-23")) == "-353"
# 2017 CHMMC 11 (Example)
cr = [sp.cbrt(13), sp.cbrt(53), sp.cbrt(103)]
rr = roots(sp.expand(sp.prod([x - q for q in cr])) - R(1, 3))
assert all(abs(mp.im(q)) < 1e-30 for q in rr) and len({mp.nstr(mp.re(q), 15) for q in rr}) == 3
assert near(sum(q ** 3 for q in rr), 170) and str(key("2017-chmmc-individual-11")) == "170"
# 2004 Lehigh 20
rr = roots(x ** 3 - 2 * x ** 2 - 5 * x + 8)
assert near(1 / (rr[0] * rr[1]) + 1 / (rr[0] * rr[2]) + 1 / (rr[1] * rr[2]), R(-1, 4))
V["p-lehigh04"] = R(-1, 4)
# 2011 Lehigh 22: with alpha = 6 the roots include r and -r
P = 3 * x ** 3 + 6 * x ** 2 - 5 * x - 10
assert sp.factor(P) == (x + 2) * (3 * x ** 2 - 5)
sols = [al for al in range(-20, 21) if any(sp.Poly(3 * x ** 3 + al * x ** 2 - 5 * x - 10, x).eval(-q) == 0 for q in sp.solve(3 * x ** 3 + al * x ** 2 - 5 * x - 10, x) if q != 0)]
assert sols == [6]
V["p-lehigh11"] = 6
# 2007 UMD 20
e1, e2 = R(3, 2), R(3, 8); e3 = R(-1, 16)
rr = roots(x ** 3 - e1 * x ** 2 + e2 * x - e3)
for kk in (1, 2, 3): assert near(sum(q ** kk for q in rr), R(3, 2))
V["p-umd07"] = "B"; LETTER["2007-umd-hsmc-part-i-20"] = ("B", R(-1, 16))
# 2020 AMC 10A 14
xy = roots(x ** 2 - 4 * x - 2)
val = xy[0] + xy[1] + xy[0] ** 3 / xy[1] ** 2 + xy[1] ** 3 / xy[0] ** 2
assert near(val, 440)
V["p-amc20"] = "D"; LETTER["2020-amc-10a-14"] = ("D", 440)
# 2022 SMT General 11: s = 5, q = 7 is the only pair fitting the four data
sq = sp.solve([sp.Eq(20 * a - 11 * b, 23), sp.Eq(23 * a - 20 * b, -25)], [a, b])
assert sq == {a: 5, b: 7}
xy = roots(x ** 2 - 5 * x + 7)
assert [mp.nint(mp.re(sum(q ** kk for q in xy))) for kk in (2, 3, 4, 5, 6)] == [11, 20, 23, -25, -286]
V["p-smt22"] = -286

# ---- A2.13.2 ----
rs = sp.symbols("r1:4"); Pm = sp.prod([x - q for q in rs])
cc = sp.Symbol("cc", nonzero=True)
assert sp.expand(Pm.subs(x, x - cc) - sp.prod([x - (q + cc) for q in rs])) == 0
assert sp.expand(Pm.subs(x, x / cc) - sp.prod([x - cc * q for q in rs]) / cc ** 3) == 0
assert sp.expand(x ** 3 * Pm.subs(x, 1 / x) - sp.prod([-q for q in rs]) * sp.prod([x - 1 / q for q in rs])) == 0
assert sp.expand((-1) ** 3 * Pm * Pm.subs(x, -x) - sp.prod([x ** 2 - q ** 2 for q in rs])) == 0
V["c-rev"] = 3
assert near(sum(1 / q for q in r3), 3)
# 2005 AMC 10B 16 (Example): m = 2p, n = 8p
p_, m_ = 3, 6; rr = roots(x ** 2 + p_ * x + m_)
assert near(rr[0] * 2 + rr[1] * 2, -m_) and near(4 * rr[0] * rr[1], 8 * p_) and key("2005-amc-10b-16") == "D"
# 2010 UMD 23 (Example)
assert key("2010-umd-hsmc-part-i-23") == "E"
# 2023 BMT 5 (Example)
rr = roots(x ** 3 - 2 * x ** 2 + 3 * x - 2023)
newr = [rr[0] + rr[1], rr[0] + rr[2], rr[1] + rr[2]]
Q = lambda v: (v - newr[0]) * (v - newr[1]) * (v - newr[2])
assert near(Q(-1) + 1, 2006) and str(key("2023-bmt-algebra-5")) == "2006"
# 2016 PUMaC B3
rr = roots(x ** 3 - 13 * x ** 2 + 40 * x + 25 - 16)
assert near(sum(q + 20 for q in rr), 73)
V["p-pumacb16"] = 73
# 2004 UMD 16
assert sp.Poly(sp.expand(sp.prod([x - q ** 2 for q in sp.solve(x ** 2 - 9 * x + 3, x)])), x).all_coeffs() == [1, -75, 9]
V["p-umd04"] = "E"; LETTER["2004-umd-hsmc-part-i-16"] = ("E", None)
# 2021 Lehigh 15
P = 9 * x ** 4 - 3 * x ** 3 - 101 * x ** 2 + 195 * x - 100
assert sp.factor(P) == (x - 1) * (x + 4) * (3 * x - 5) ** 2
rl = [1, -4, R(5, 3), R(5, 3)]
val = sp.prod([sum(rl) - q for q in rl])
assert val == R(-416, 81) == P.subs(x, R(1, 3)) / 9
V["p-lehigh21"] = R(-416, 81)

# ---- A2.13.3 ----
assert all((x ** 2 + 1).subs(x, q) == v for q, v in ((0, 1), (1, 2), (2, 5)))
V["c-interp"] = 10
# 2003 Lehigh 15 (Example)
pq = sp.interpolate([(1, 1), (2, 2), (3, 4)], x)
assert sp.expand(pq - (x ** 2 - x + 2) / 2) == 0 and pq.subs(x, 5) == 11 and str(key("2003-lehigh-math-contest-15")) == "11"
# 2008 Columbus 42 (Example), checked on small analogues of the same shape and then by the formula
for N in range(2, 9):
    f = sp.interpolate([(kk, R(1, kk + 1)) for kk in range(1, N + 1)], x)
    assert sp.degree(f, x) <= N - 1
    cst = R(-1, sp.prod([(-1 - kk) for kk in range(1, N + 1)]))
    assert f.subs(x, -2) == -(cst * sp.prod([(-2 - kk) for kk in range(1, N + 1)])) - 1
N = 2008; cst = R(-1, sp.factorial(2009)); val = -(cst * sp.factorial(2010) / 2) - 1
assert val == 1004 and key("2008-columbus-state-tournament-42") == "A"
# 2019 CMIMC A3
cq = sp.symbols("cq"); A0, B0, C0 = sp.symbols("A0 B0 C0")
Pq = A0 + B0 * x + C0 * x ** 2
sol = sp.solve(sp.Poly(Pq - (Pq.subs(x, 0) + Pq.subs(x, 1) * x + Pq.subs(x, 2) * x ** 2), x).all_coeffs() + [Pq.subs(x, 3) - 7], [A0, B0, C0], dict=True)
assert len(sol) == 1 and Pq.subs(sol[0]).subs(x, -1) == R(7, 5)
V["p-cmimc19"] = R(7, 5)
# 1999 AHSME 17
Rq = sp.interpolate([(19, 99), (99, 19)], x)
assert sp.expand(Rq - (-x + 118)) == 0
V["p-ahsme99"] = "C"; LETTER["1999-ahsme-17"] = ("C", None)
# 2022 BMT Algebra 6: every degree 6 f with the data (two free parameters) gives 6723
cs = sp.symbols("f0:7"); f = sum(cs[i] * x ** i for i in range(7))
eqs = [f.subs(x, kk + 6) - f.subs(x, kk) - kk ** 4 for kk in range(1, 6)]
sol = sp.solve(eqs, cs[1:6], dict=True)[0]
assert sp.simplify((f.subs(x, 15) - f.subs(x, -3)).subs(sol) - 6723) == 0
V["p-bmt22"] = 6723

# ---- A2.13.4 ----
P = 2 * x ** 3 - x ** 2 + 5 * x + 3
cands = {sp.Rational(s0 * p0, q0) for p0 in (1, 3) for q0 in (1, 2) for s0 in (1, -1)}
assert len(cands) == 8 and [q for q in sorted(cands) if P.subs(x, q) == 0] == [R(-1, 2)]
assert sp.expand((2 * x + 1) * (x ** 2 - x + 3) - P) == 0
V["c-rrt"] = 8
# 2025 AMC 12B 8 (Example)
assert sp.expand((x ** 2 - 8 * x + 11) * (x + 3)) == x ** 3 - 5 * x ** 2 - 13 * x + 33
assert sp.expand((x ** 3 - 5 * x ** 2 - 13 * x + 33).subs(x, 4 + S(5))) == 0 and key("2025-amc-12b-8") == "C"
# 2023 AMC 12B 14 (Example)
pairs = set()
for tr in itertools.combinations(range(-6, 7), 3):
    if tr[0] * tr[1] * tr[2] == -6: pairs.add((-sum(tr), tr[0] * tr[1] + tr[0] * tr[2] + tr[1] * tr[2]))
assert len(pairs) == 5 and key("2023-amc-12b-14") == "A"
# 2019 SMT Algebra 4 (Example)
u = (350 + 90 * mp.sqrt(15)) ** (mp.mpf(1) / 3); v = (350 - 90 * mp.sqrt(15)) ** (mp.mpf(1) / 3)
assert abs(u + v - 10) < 1e-30 and sp.factor(t ** 3 - 30 * t - 700) == (t - 10) * (t ** 2 + 10 * t + 70) and str(key("2019-smt-algebra-4")) == "10"
# 2015 MMATHS 3
sols = {sp.expand((x - p0) * (x - q0) * (x - r0)).coeff(x, 1) for p0, q0, r0 in itertools.product(range(-3, 4), repeat=3)
        if sp.expand((x - p0) * (x - q0) * (x - r0)).coeff(x, 2) == 0 and sp.expand((x - p0) * (x - q0) * (x - r0)).coeff(x, 0) == -2}
assert sols == {-3}
V["p-mmaths15"] = -3
# 2012 PUMaC B3
u = (26 + 15 * mp.sqrt(3)) ** (mp.mpf(1) / 3); v = (26 - 15 * mp.sqrt(3)) ** (mp.mpf(1) / 3)
assert abs(u + v - 4) < 1e-30 and sp.factor(t ** 3 - 3 * t - 52) == (t - 4) * (t ** 2 + 4 * t + 13)
V["p-pumac12"] = 4
# pp-irr
assert sp.expand(((S(2) + S(3)) ** 4 - 10 * (S(2) + S(3)) ** 2 + 1)) == 0 and all(q ** 4 - 10 * q ** 2 + 1 != 0 for q in (1, -1))

# ---- A2.13.5 ----
# 2011 AMC 12A 20 (Example): every integer quadratic with the conditions has k = 3
found = set()
for a0 in range(-30, 31):
    for b0 in range(-200, 201):
        c0 = -a0 - b0
        f7, f8 = 49 * a0 + 7 * b0 + c0, 64 * a0 + 8 * b0 + c0
        if 50 < f7 < 60 and 70 < f8 < 80: found.add((10000 * a0 + 100 * b0 + c0) // 5000)
assert found == {3} and key("2011-amc-12a-20") == "C"
# the factor x - y and the identity of the Checkpoint
assert sp.expand(x ** 2 * (y - z) + y ** 2 * (z - x) + z ** 2 * (x - y) + (x - y) * (y - z) * (z - x)) == 0
V["c-multi"] = -1
# 2012 PUMaC A2 (Example)
num_ = x * y * (x - y) + y * z * (y - z) + z * x * (z - x)
assert sp.expand(num_ + (x - y) * (y - z) * (z - x)) == 0 and str(key("2012-pumac-division-a-algebra-2")) == "1976"
# 1986 AIME 5
assert max(n for n in range(1, 2000) if (n ** 3 + 100) % (n + 10) == 0) == 890
V["p-aime86"] = 890
# 2025 AIME II 2
assert sum(n for n in range(1, 5000) if (3 * (n + 3) * (n * n + 9)) % (n + 2) == 0) == 49
V["p-aime25"] = 49
# 2000 Lehigh 24: the only integer r compatible with P(2) = 13 and P(10) = 5
cand = [r0 for r0 in range(-100, 101) if r0 not in (2, 10) and 13 % abs(r0 - 2) == 0 and 5 % abs(r0 - 10) == 0]
assert cand == [15]
# a fifth-degree example with integer coefficients, root 15, P(2) = 13, P(10) = 5
Pe = -(x - 15) + (x - 2) * (x - 10) * (x - 15) * (x ** 2 + 1)
assert Pe.subs(x, 2) == 13 and Pe.subs(x, 10) == 5 and Pe.subs(x, 15) == 0 and sp.degree(Pe, x) == 5
V["p-lehigh00"] = 15
# 2018 Utah Senior 35: an integer root r would need |r - a_i| = 1 for three distinct a_i
assert all(len({ai for ai in range(r0 - 5, r0 + 6) if abs(r0 - ai) == 1}) < 3 for r0 in range(-10, 11))
# such polynomials exist: x(x-1)(x-2) + 1 takes the value 1 at 0, 1, 2 and has no integer root
assert all(sp.expand(x * (x - 1) * (x - 2) + 1).subs(x, n) != 0 for n in range(-50, 51))
V["p-utah18"] = "A"; LETTER["2018-utah-state-math-contest-senior-35"] = ("A", 0)

# ---- A2.13.6 ----
Pc = (x + 3) * (x - 1) ** 2 * (x - 4)
assert [n for n in range(-20, 21) if Pc.subs(x, n) < 0] == [-2, -1, 0, 2, 3]
V["c-sign"] = 5
# 2023 AMC 10B 12 (Example)
Pb = sp.prod([(x - j) ** j for j in range(1, 11)])
pts = [R(1, 2)] + [j + R(1, 2) for j in range(1, 11)]
assert sum(1 for q in pts if Pb.subs(x, q) > 0) == 6 and key("2023-amc-10b-12") == "C"
# 2010 AMC 12A 21 (Example)
cub = x ** 3 - 5 * x ** 2 + 2 * x + 8
sq_ = sp.Poly(sp.expand(cub ** 2), x).all_coeffs()
assert sq_[:4] == [1, -10, 29, -4] and sp.factor(cub) == (x - 4) * (x - 2) * (x + 1) and key("2010-amc-12a-21") == "A"
# 2004 Lehigh 21
assert [n for n in range(-100, 101) if n ** 4 + 6 * n < 6 * n ** 3 + n ** 2] == [2, 3, 4, 5]
V["p-lehigh04b"] = 4
# 2020 AMC 10A 17
cnt = 0
for n in range(-5, 10010):
    neg = sum(1 for j in range(1, 101) if n < j * j); zero = any(n == j * j for j in range(1, 101))
    cnt += zero or neg % 2 == 1
assert cnt == 5100
V["p-amc10a20"] = "E"; LETTER["2020-amc-10a-17"] = ("E", 5100)
# 1999 AHSME 12
assert sp.expand(x ** 4 - (x ** 4 - x ** 3 + x)) == x ** 3 - x
V["p-ahsme99b"] = "C"; LETTER["1999-ahsme-12"] = ("C", 3)

# ---- A2.13.7 ----
assert sp.expand((x ** 2 - 2 * x + 2) * (x ** 2 + 2 * x + 2)) == x ** 4 + 4
assert sp.expand((a ** 2 - 2 * a * b + 2 * b ** 2) * (a ** 2 + 2 * a * b + 2 * b ** 2)) == a ** 4 + 4 * b ** 4
for n in range(1, 9):
    assert sp.expand((a - b) * sum(a ** (n - 1 - i) * b ** i for i in range(n))) == a ** n - b ** n
    if n % 2: assert sp.expand((a + b) * sum((-1) ** i * a ** (n - 1 - i) * b ** i for i in range(n))) == a ** n + b ** n
assert 5 * 17 == 3 ** 4 + 4
V["c-germ"] = 5
# 1953 AHSME 18 (Example)
assert sp.rem(x ** 4 + 4, x ** 2 + 2) == 8 and sp.rem(x ** 4 + 4, x ** 2 - 4) == 20 and key("1953-ahsme-18") == "C"
# 2020 AMC 10B 22 (Example)
d_ = 2 ** 101 + 2 ** 51 + 1
assert (2 ** 202 + 1) % d_ == 0 and (2 ** 202 + 202) % d_ == 201 and key("2020-amc-10b-22") == "D"
# 2011 AMC 10A 16 (Example)
assert sp.expand((S(6) - S(3)) ** 2) == 9 - 6 * S(2) and abs(mp.sqrt(9 - 6 * mp.sqrt(2)) + mp.sqrt(9 + 6 * mp.sqrt(2)) - 2 * mp.sqrt(6)) < 1e-30
assert key("2011-amc-10a-16") == "B"
# the branch Example: the equation holds exactly on [1, 2]
F = lambda v: mp.sqrt(v + 2 * mp.sqrt(v - 1)) + mp.sqrt(v - 2 * mp.sqrt(v - 1))
assert all(abs(F(1 + mp.mpf(i) / 100) - 2) < 1e-30 for i in range(101))
assert all(F(2 + mp.mpf(i) / 10) > 2 + 1e-6 for i in range(1, 50))
# 1955 AHSME 25
assert sp.expand((x ** 2 - 2 * x + 3) * (x ** 2 + 2 * x + 3)) == x ** 4 + 2 * x ** 2 + 9
assert all(sp.rem(x ** 4 + 2 * x ** 2 + 9, d0) != 0 for d0 in (x ** 2 + 3, x + 1, x ** 2 - 3, x ** 2 - 2 * x - 3))
V["p-ahsme55"] = "E"; LETTER["1955-ahsme-25"] = ("E", None)
# 2011 Columbus 33
assert [n for n in range(1, 2000) if sp.isprime((n * n + 6) ** 2 - (4 * n + 2) ** 2)] == [1, 3]
V["p-columbus11"] = "D"; LETTER["2011-columbus-state-tournament-33"] = ("D", 2)
# 1990 AIME 2
assert abs((52 + 6 * mp.sqrt(43)) ** mp.mpf(1.5) - (52 - 6 * mp.sqrt(43)) ** mp.mpf(1.5) - 828) < 1e-25
V["p-aime90"] = 828
# 2020 GMY 5
assert abs(mp.sqrt(14 - mp.sqrt(52)) - mp.sqrt(14 + mp.sqrt(52)) + 2) < 1e-30
V["p-gmy20"] = -2
# pp-germ
for kk in range(1, 12):
    f1, f2 = 2 ** (2 * kk + 1) - 2 ** (kk + 1) + 1, 2 ** (2 * kk + 1) + 2 ** (kk + 1) + 1
    assert f1 * f2 == 2 ** (4 * kk + 2) + 1 and f1 >= 5

# ---- Review ----
# 2013 CHMMC 4
rr = roots(x ** 3 + x - 1)
assert near(sum(q ** 3 / (1 - q) for q in rr), 3)
V["r-chmmc13"] = 3
# 2001 AMC 12 19
P = x ** 3 + 6 * x ** 2 - 11 * x + 2
rr = roots(P)
assert near(sum(rr) / 3, -2) and near(rr[0] * rr[1] * rr[2], -2) and P.subs(x, 1) == -2
V["r-amc01"] = "A"; LETTER["2001-amc-12-19"] = ("A", -11)
# 1967 AHSME 35
rr = sorted(sp.solve(64 * x ** 3 - 144 * x ** 2 + 92 * x - 15, x))
assert rr == [R(1, 4), R(3, 4), R(5, 4)]
V["r-ahsme67"] = "B"; LETTER["1967-ahsme-35"] = ("B", 1)
# 2014 PUMaC NT 1
best = set()
dv_ = [d0 for d0 in range(2, 2016) if 2015 % d0 == 0]
for d1, d2 in itertools.combinations(dv_, 2):
    d3 = 2015 // (d1 * d2) if 2015 % (d1 * d2) == 0 else 0
    if d3 > d2: best.add((d1 - 1) * (d2 - 1) * (d3 - 1))
assert best == {1440}
V["r-pumac14"] = 1440
# 2024 MBMT Upper Algebra 5
dv = 240 - 100 * S(6)
rr = sorted(mp.re(q) for q in roots(x ** 3 - 10 * x ** 2 + 26 * x + dv))
assert all(q > 0 for q in rr) and abs(rr[0] ** 2 + rr[1] ** 2 - rr[2] ** 2) < 1e-25
V["r-mbmt24"] = dv
# 2025 AMC 12A 19, at several k
for kv in (1, 2, -3, R(1, 2)):
    rr = roots(x ** 3 + kv * x + 1)
    s_ = sum(rr[i] ** 3 * rr[j] ** 2 for i in range(3) for j in range(3) if i != j)
    assert near(s_, kv)
V["r-amc25"] = "E"; LETTER["2025-amc-12a-19"] = ("E", None)
# 2018 CHMMC 12
rr = roots(x ** 3 - 2 * x + 3)
assert near(sum(1 / (q ** 3 - 2) for q in rr), R(-67, 109))
V["r-chmmc18"] = R(-67, 109)
# 2017 MBMT Upper Algebra 4
rr = sorted((mp.re(q) for q in roots(x ** 4 - 24 * x ** 2 + 36)), reverse=True)
assert abs(rr[0] * rr[1] + rr[2] * rr[3] - 12) < 1e-30
V["r-mbmt17"] = 12
# 2003 HMMT February Algebra 4
assert abs(2 * mp.sqrt(1.5 + mp.sqrt(2)) - (1.5 + mp.sqrt(2)) - mp.mpf(1) / 2) < 1e-30
V["r-hmmt03"] = R(1, 2)
# 2020 SMT General 15
assert sp.expand((5 + 3 * S(2)) ** 2) == 43 + 30 * S(2)
assert abs(mp.sqrt(mp.mpf(43) / 4 + 15 / mp.sqrt(2)) - (5 + 3 * mp.sqrt(2)) / 2) < 1e-30
V["r-smt20"] = (5 + 3 * S(2)) / 2
# 2003 AMC 12A 21: d = product of the four nonzero roots; a and c can be 0
assert sp.expand(x * (x ** 2 - 1) * (x ** 2 - 4)).coeff(x, 4) == 0 and sp.expand(x * (x ** 2 - 1) * (x ** 2 - 4)).coeff(x, 2) == 0
V["r-amc03"] = "D"; LETTER["2003-amc-12a-21"] = ("D", None)
# rp-germ and rp-int
assert all(sp.expand((n * n - 2 * n + 2) * (n * n + 2 * n + 2)) == n ** 4 + 4 and n * n - 2 * n + 2 >= 2 for n in range(2, 50))

# ---- Challenge ----
g = lambda m: m * m + 9
assert all(q ** 4 + 324 == g(q - 3) * g(q + 3) for q in range(60))
num1 = math.prod(q ** 4 + 324 for q in (10, 22, 34, 46, 58)); den1 = math.prod(q ** 4 + 324 for q in (4, 16, 28, 40, 52))
assert num1 == 373 * den1
V["ch-aime87"] = 373
# 2021 HMMT February A4
kq = R(1, 12); Pp = lambda u, v, w: kq * (u - v) * (v - w) * (w - u) * (u + v + w)
assert Pp(1, 2, 3) == 1 and Pp(2, 4, 8) == 56 and sp.expand(Pp(x, y, z) - Pp(y, z, x)) == 0 and Pp(x, x, y) == 0
V["ch-hmmt21"] = 56
# 2013 SMT Algebra 9
Nn = a ** 4 * (b - c) + b ** 4 * (c - a) + c ** 4 * (a - b)
assert sp.expand(Nn + (a - b) * (b - c) * (c - a) * (a * a + b * b + c * c + a * b + b * c + c * a)) == 0
A_, B_, C_ = -S(3) + S(5) + S(7), S(3) - S(5) + S(7), S(3) + S(5) - S(7)
val = A_ ** 4 / ((A_ - B_) * (A_ - C_)) + B_ ** 4 / ((B_ - C_) * (B_ - A_)) + C_ ** 4 / ((C_ - A_) * (C_ - B_))
assert sp.simplify(val - 30) == 0
V["ch-smt13"] = 30
# 2009 Duke 8: the expression is (a + 1)^2 + 13
for av in (-3, -1, 0, 2, R(1, 3)):
    rr = roots(x ** 3 + 4 * x ** 2 - av * x + 1)
    assert near(sum((q + 1 / q) ** 2 for q in rr), (av + 1) ** 2 + 13)
V["ch-duke09"] = 13
# 2003 Lehigh 40: the only solution in a fine scan of x >= 1, and exact at the golden ratio
G = lambda v: mp.sqrt(v - 1 / v) + mp.sqrt(1 - 1 / v) - v
phi = (1 + mp.sqrt(5)) / 2
assert abs(G(phi)) < 1e-30
assert all(G(1 + mp.mpf(i) / 1000) < 0 for i in range(0, 5000) if abs(1 + i / 1000 - float(phi)) > 1e-2)
V["ch-lehigh03"] = (1 + S(5)) / 2
# 2017 AMC 12B 23
cv = R(-1, 5); f = x ** 2 + cv * (x - 2) * (x - 3) * (x - 4)
xs = []
for (p0, q0) in (((2, 4), (3, 9)), ((2, 4), (4, 16)), ((3, 9), (4, 16))):
    slope = R(q0[1] - p0[1], q0[0] - p0[0]); line = p0[1] + slope * (x - p0[0])
    rts = sp.roots(sp.Poly(sp.expand(f - line), x))
    other = [q for q in rts if q not in (p0[0], q0[0])]; assert len(other) == 1; xs.append(other[0])
assert sum(xs) == 24 and f.subs(x, 0) == R(24, 5)
V["ch-amc17b"] = "D"; LETTER["2017-amc-12b-23"] = ("D", R(24, 5))

# ---- A2.13.1, other symmetric expressions (teaching read, 2026-12-12) ----
# The opening cubic, Example: squares 6, reciprocal squares 9, (a+b)(b+c)(c+a) = 1, and the intermediate sums
assert near(sum(q ** 2 for q in r3), 6) and near(sum(1 / q ** 2 for q in r3), 9)
assert near(sum(1 / q for q in r3), 3) and near(1 / (r3[0] * r3[1]) + 1 / (r3[1] * r3[2]) + 1 / (r3[2] * r3[0]), 0)
assert near((r3[0] + r3[1]) * (r3[1] + r3[2]) * (r3[2] + r3[0]), 1) and near(r3[0] * r3[1] * r3[2], -1)
_r = roots(x ** 3 - 2 * x ** 2 + 3 * x - 5)
assert near(sum(_r[i] ** 2 * _r[j] for i in range(3) for j in range(3) if i != j), -9)
assert sp.expand((a + b + c) * (a * b + b * c + c * a) - 3 * a * b * c - (a**2*b + a**2*c + b**2*a + b**2*c + c**2*a + c**2*b)) == 0
V["c-sym"] = -9

# A2.13.5 Checkpoint c-intcoef: P(x) = x(x+1)/2 is integer-valued but a - b need not divide P(a) - P(b)
_P = lambda t: sp.Rational(t * (t + 1), 2)
assert all(_P(t).is_integer for t in range(-20, 21))
assert _P(3) - _P(1) == 5 and 5 % 2 == 1 and _P(1) - _P(0) == 1
_xq, _aq = sp.symbols("xq aq")
assert sp.simplify((_xq * (_xq + 1) / 2 - _aq * (_aq + 1) / 2) - (_xq - _aq) * (_xq + _aq + 1) / 2) == 0
V["c-intcoef"] = "B"
# A2.13.5 Checkpoint c-p10: P(3) = 5, 30 < P(10) < 40, 7 | P(10) - 5
_c = [v for v in range(31, 40) if (v - 5) % 7 == 0]; assert _c == [33] and 4 * 3 - 7 == 5 and 4 * 10 - 7 == 33
V["c-p10"] = _c[0]

finish("algebra-2/A2.13", V, LETTER)
