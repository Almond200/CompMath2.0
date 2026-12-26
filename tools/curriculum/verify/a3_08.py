#!/usr/bin/env python3
"""Independent verification of algebra-3/A3.8 (Advanced Trigonometric Algebra).

Chebyshev polynomials are built from their recurrence and compared with cos(nx) at many angles; the
factorizations the chapter uses are expanded by sympy. Angle counts are made by exact arithmetic on
multiples of pi (Fractions) or by sign changes on fine grids with the endpoints handled exactly. Products and
sums of equally spaced values are compared with their closed forms in high precision. Archive keys are
recomputed independently; the shared end (verify/common.py) compares them with the live keys.

usage: python3 tools/curriculum/verify/a3_08.py
"""
import math, random, sys, itertools
from fractions import Fraction as F
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
sys.set_int_max_str_digits(100000)
random.seed(20261222)
V, LETTER = {}, {}
u, x, t = sp.symbols("u x t")
mp = __import__("mpmath"); mp.mp.dps = 50

def T(n):
    a, b = sp.Integer(1), u
    if n == 0: return a
    for _ in range(n - 1): a, b = b, sp.expand(2 * u * b - a)
    return b
for n in range(1, 12):
    P = T(n)
    assert sp.Poly(P, u).LC() == 2 ** (n - 1) and sp.degree(P, u) == n
    for _ in range(5):
        th = random.uniform(0, 7)
        assert abs(float(P.subs(u, math.cos(th))) - math.cos(n * th)) < 1e-9
assert sp.expand(T(2).subs(u, T(3)) - T(6)) == 0 and sp.expand(T(3).subs(u, T(4)) - T(12)) == 0

def count_cos(n, c, closed=False):
    """number of x in [0, 2pi) (or [0, 2pi]) with cos(n x) = c, c = cos(pi*r) given as r (Fraction)"""
    sols = set()
    for k in range(-2 * n, 2 * n + 1):
        for s in (c, -c):
            a = (s + 2 * k) / n          # x / pi
            if 0 <= a < 2 or (closed and a == 2): sols.add(a)
    return len(sols)

# ---------- opening ----------
V["c-open"] = count_cos(5, F(1, 3)); assert V["c-open"] == 10        # cos 5x = 1/2 = cos(pi/3)
assert count_cos(5, F(0)) == 5 and count_cos(5, F(1)) == 5
V["c-open2"] = "C"                                                    # Five

# ---------- A3.8.1 ----------
V["c-lead"] = sp.Poly(T(7), u).LC(); assert V["c-lead"] == 64
assert sp.factor(T(5) - 1) == (u - 1) * (4 * u ** 2 + 2 * u - 1) ** 2
assert sp.factor(T(5) + 1) == (u + 1) * (4 * u ** 2 - 2 * u - 1) ** 2
assert sp.factor(T(7) + 1) == (u + 1) * (8 * u ** 3 - 4 * u ** 2 - 4 * u + 1) ** 2
V["c-ext"] = len(set(sp.Poly(T(6) - 1, u).ground_roots())); assert V["c-ext"] == 4
# 2000 Lehigh 26: T4 = 7
assert sp.expand(T(4) - (8 * u ** 4 - 8 * u ** 2 + 1)) == 0
r4 = set(sp.solve(T(4) - 7, u)); assert r4 == {sp.sqrt(sp.Rational(3, 2)), -sp.sqrt(sp.Rational(3, 2)), sp.I * sp.sqrt(2) / 2, -sp.I * sp.sqrt(2) / 2}
# 1975 AHSME 30
assert sp.nsimplify(sp.cos(sp.pi / 5) - sp.cos(2 * sp.pi / 5)) == sp.Rational(1, 2)
LETTER["1975-ahsme-30"] = ("B", F(1, 2)); V["p-ahsme75"] = "B"
assert set(sp.solve(4 * u ** 2 + 2 * u - 1, u)) == {(-1 + sp.sqrt(5)) / 4, (-1 - sp.sqrt(5)) / 4}
# 2024 MBMT upper 8: (2cos x + 1)(4 sin x - 3) = 0
xx = sp.symbols("xx")
assert sp.simplify(sp.expand_trig(4 * sp.sin(2 * xx) + 4 * sp.sin(xx) + 12 * sp.sin(xx / 2) ** 2 - 9 - (2 * sp.cos(xx) + 1) * (4 * sp.sin(xx) - 3))) == 0
V["p-mbmt24"] = sp.sqrt(7) / 4
# 2012 Lehigh 25
A = sp.symbols("A")
for _ in range(5):
    th = random.uniform(0, 6); a_ = math.sin(th) + math.cos(th)
    assert abs(math.sin(th) ** 4 + math.cos(th) ** 4 - (0.5 + a_ ** 2 - a_ ** 4 / 2)) < 1e-12
V["p-lehigh12"] = sp.Rational(1, 2) + A ** 2 - A ** 4 / 2
# 2019 AIME I 8
s = sp.symbols("s")
p = {0: sp.Integer(2), 1: sp.Integer(1)}
for k in range(1, 6): p[k + 1] = sp.expand(p[k] - s * p[k - 1])
roots = sp.solve(p[5] - sp.Rational(11, 36), s); assert set(roots) == {sp.Rational(1, 6), sp.Rational(5, 6)}
sv = sp.Rational(1, 6)                                                # s = sin^2 cos^2 is at most 1/4
p6 = p[6].subs(s, sv); assert p6 == sp.Rational(13, 54)
V["p-aime19"] = p6.p + p6.q; assert V["p-aime19"] == 67
# 2013 BMT Analysis 6
f7 = sp.Poly(8 * u ** 3 - 4 * u ** 2 - 4 * u + 1, u)
assert abs(float(f7.eval(sp.cos(sp.pi / 7)))) < 1e-12 and f7.is_irreducible
V["p-bmt13"] = (f7.monic()).eval(-1); assert V["p-bmt13"] == sp.Rational(-7, 8)
# 2023 AMC 12A 25: a_n is the imaginary part of the top coefficient of (1 + i t)^n
tr = sp.symbols("tr", real=True)
for n in (3, 5, 7, 9):
    num = sp.im(sp.expand((1 + sp.I * tr) ** n)); assert sp.Poly(num, tr).LC() == (-1) ** ((n - 1) // 2)
    for _ in range(3):
        th = random.uniform(0.01, 0.15)
        den = sp.re(sp.expand((1 + sp.I * tr) ** n))
        assert abs(float(num.subs(tr, math.tan(th)) / den.subs(tr, math.tan(th))) - math.tan(n * th)) < 1e-8
assert (-1) ** ((2023 - 1) // 2) == -1
V["p-amc23"] = "C"; LETTER["2023-amc-12a-25"] = ("C", -1)

# ---------- A3.8.2 ----------
def count_grid(fn, a, b, N=400000):
    xs = [a + (b - a) * i / N for i in range(N + 1)]
    c = 0; pv = fn(xs[0])
    for q in xs[1:]:
        v = fn(q)
        if v == 0 or (pv < 0) != (v < 0): c += 1
        pv = v
    return c
# cos 5x = cos 3x  <=>  sin 4x sin x = 0, on [0, 2pi)
fam = {F(k, 4) for k in range(8)} | {F(k) for k in range(2)}
V["e-own-freq"] = len(fam); assert V["e-own-freq"] == 8
assert len(fam | {F(2)}) == 9
for a_ in fam: assert abs(math.cos(5 * math.pi * a_) - math.cos(3 * math.pi * a_)) < 1e-12
# cos 6x = cos 2x  <=>  sin 4x sin 2x = 0
fam2 = {F(k, 4) for k in range(8)} | {F(k, 2) for k in range(4)}
V["c-coinc"] = len(fam2); assert V["c-coinc"] == 8
# 2024 SMT Algebra 7: |xy(x+y)(x-y)| = r^4 |sin 4 th| / 4
for _ in range(5):
    r_, th = random.uniform(0.5, 2), random.uniform(0, 6)
    X, Y = r_ * math.cos(th), r_ * math.sin(th)
    assert abs(abs(X * Y * (X + Y) * (X - Y)) - r_ ** 4 * abs(math.sin(4 * th)) / 4) < 1e-12
lines = [k for k in range(64) if all(abs(abs(math.sin(4 * (2 * k * math.pi / 64 - q))) - abs(math.sin(4 * q))) < 1e-9 for q in (0.1, 0.37, 1.3))]
V["e-smt24"] = len(lines); assert V["e-smt24"] == 8                  # angles k*pi/64, symmetric only at multiples of pi/8
# 2009 PuMaC A4
def all_neg(al): return all((al * 2 ** n) % 360 > 90 and (al * 2 ** n) % 360 < 270 for n in range(80))
assert all_neg(F(120)) and not any(all_neg(F(k, 64)) for k in range(90 * 64, 120 * 64))
V["e-pumac09"] = 120
# 2020 Columbus 39: x = (2k+1)pi/7, but x = pi is excluded
cands = [F(2 * k + 1, 7) for k in range(7)]
ok = [a_ for a_ in cands if a_ != 1]
assert len(cands) == 7 and len(ok) == 6
for a_ in ok: assert abs(math.tan(math.pi * a_ / 2) - 1 / math.tan(3 * math.pi * a_)) < 1e-9
V["p-columbus20"] = "D"; LETTER["2020-columbus-state-tournament-39"] = ("D", 6)
# 2019 AIME II 10
th = F(540, 7); assert all(((th * 2 ** n) % 180 < 90) == (n % 3 == 0) for n in range(60))
uniq = [F(k, 7) for k in range(1, 630) if all(((F(k, 7) * 2 ** n) % 180 < 90) == (n % 3 == 0) for n in range(40))]
assert uniq == [th]
V["p-aime19ii"] = 540 + 7
# 2025 AMC 12B 24
g = lambda q: math.sin(20 * math.pi * q) - math.log(q, 20)
c1 = count_grid(g, 1 / 20, 0.999999, 400000); c2 = count_grid(g, 1.000001, 20, 2000000)
assert c1 == 19 and c2 == 379
V["p-amc25b"] = "D"; LETTER["2025-amc-12b-24"] = ("D", c1 + 1 + c2); assert c1 + 1 + c2 == 399
# ---------- A3.8.3 ----------
V["c-half"] = F(2 * F(1, 2), 1 + F(1, 4)); assert V["c-half"] == F(4, 5)
# own: 2 sin + cos = 1 gives t = 0, 2 ; 2 sin - cos = 1 gives t = 1/2 and loses theta = pi
assert set(sp.solve(4 * t + 1 - t ** 2 - (1 + t ** 2), t)) == {0, 2}
assert sp.solve(4 * t - (1 - t ** 2) - (1 + t ** 2), t) == [sp.Rational(1, 2)]
assert abs(2 * math.sin(math.pi) - math.cos(math.pi) - 1) < 1e-12
# sin + cos = -1 : t = -1 and theta = pi
assert sp.solve(2 * t + 1 - t ** 2 + 1 + t ** 2, t) == [-1]
V["c-miss"] = 2
# 2018 Lehigh 40: p = s + c with p^2 + p - 1 = 0 ; p = (-1 - sqrt5)/2 has p^2 > 2
pp = (sp.sqrt(5) - 1) / 2; pm = (-1 - sp.sqrt(5)) / 2
assert sp.simplify(pm ** 2 - 2) > 0 and sp.simplify(pp ** 2 - 2) < 0
smax = (pp + sp.sqrt(2 - pp ** 2)) / 2
want = sp.sqrt(2 + sp.sqrt(2 * (sp.sqrt(5) - 1))) / 2
assert abs(float(smax - want)) < 1e-14
xs_ = [q / 10000 * 2 * math.pi for q in range(10000)]
best = max(math.sin(q) for q in xs_ if abs(math.sin(q) + math.sin(2 * q) + math.cos(q)) < 2e-3)
assert abs(best - float(want)) < 2e-3
# 1988 AHSME 13
V["p-ahsme88"] = "E"; LETTER["1988-ahsme-13"] = ("E", F(3, 10)); assert F(3, 1 + 9) == F(3, 10)
# 2017 Utah 7
sc = (F(2, 5) - 1) / 2; assert sc == F(-3, 10)
V["p-utah17"] = "B"; LETTER["2017-utah-state-math-contest-senior-7"] = ("B", 1 / sc)
# 2020 Utah 35: sin = -1/2, (sec - tan)^2 = (1 - sin)/(1 + sin) = 3, doubled 6
sn = F(-1, 2); assert (1 - sn) / (1 + sn) == 3
V["p-utah20"] = "E"; LETTER["2020-utah-state-math-contest-senior-35"] = ("E", None)
# 2020 Lehigh 36: with t = x/y = tan(theta): t^8 - 14 t^4 + 1 = 0
tp = sp.symbols("tp", positive=True)
expr = sp.simplify(sp.cos(sp.atan(tp)) ** 4 / tp ** 4 + sp.sin(sp.atan(tp)) ** 4 - 7 * sp.sin(2 * sp.atan(tp)) / (tp ** 3 + tp))
assert sp.simplify(sp.numer(sp.together(expr)) - (tp ** 8 - 14 * tp ** 4 + 1)) == 0
for r_ in sp.Poly(tp ** 8 - 14 * tp ** 4 + 1, tp).nroots():
    if abs(sp.im(r_)) < 1e-12 and sp.re(r_) > 0:
        assert abs(float(sp.re(r_) + 1 / sp.re(r_)) - math.sqrt(6)) < 1e-12
V["p-lehigh20"] = sp.sqrt(6)
# 1998 HMMT adv 4: f = 3 + cos^2 A
for _ in range(20):
    a_ = random.uniform(0.01, 6.2)
    if min(abs(a_ - k * math.pi / 2) for k in range(5)) < 1e-3: continue
    sA, cA = math.sin(a_), math.cos(a_)
    val = sA * (3 * cA ** 2 + cA ** 4 + 3 * sA ** 2 + sA ** 2 * cA ** 2) / (math.tan(a_) * (1 / cA - sA * math.tan(a_)))
    assert abs(val - (3 + cA ** 2)) < 1e-8
# 2010 AMC 12B 20
xr = sp.nsolve(sp.cos(x) ** 3 - sp.sin(x) ** 2, x, 0.8)
sv_, cv_ = float(sp.sin(xr)), float(sp.cos(xr))
assert [k for k in range(1, 12) if abs(sv_ * (cv_ / sv_) ** (k - 1) - (1 + cv_)) < 1e-9] == [8]
V["p-amc10"] = "E"; LETTER["2010-amc-12b-20"] = ("E", 8)

# ---------- A3.8.4 ----------
for n in range(2, 9):
    for _ in range(3):
        th = random.uniform(0, 3); uu = random.uniform(-2, 2)
        lhs = math.prod(uu - math.cos(th + 2 * math.pi * k / n) for k in range(n))
        assert abs(lhs - (float(T(n).subs(u, uu)) - math.cos(n * th)) / 2 ** (n - 1)) < 1e-9
    assert abs(math.prod(math.sin(k * math.pi / n) for k in range(1, n)) - n / 2 ** (n - 1)) < 1e-12
V["c-prod"] = F(6, 2 ** 5); assert V["c-prod"] == F(3, 16)
assert abs(math.prod(math.sin(k * math.pi / 6) for k in range(1, 6)) - 3 / 16) < 1e-15
# 2021 CHMMC 9: P(1) = 2023^2 / 2^2022
for n in (3, 5, 7, 9):
    Pn = sp.cancel((T(n) - 1) / (2 ** (n - 1) * (u - 1)))
    assert Pn.subs(u, 1) == sp.Rational(n * n, 2 ** (n - 1))
    rts = sp.Poly(sp.expand(sp.cancel((T(n) - 1) / (u - 1))), u).nroots()
    want_r = sorted(math.cos(2 * math.pi * k / n) for k in range(1, n))
    assert all(abs(float(sp.re(a_)) - b_) < 1e-6 for a_, b_ in zip(sorted(float(sp.re(z)) for z in rts), want_r))
m_, n_ = 2023 ** 2, 2 ** 2022; assert math.gcd(m_, n_) == 1
V["e-chmmc21"] = (m_ + n_) % 100; assert V["e-chmmc21"] == 33
# 2025 CHMMC 6: product telescopes to 1 / (3^N sin(pi/(2 3^N))) -> 2/pi
for a_ in (0.3, 0.7, 1.1): assert abs(math.sin(3 * a_) - math.sin(a_) * (1 + 2 * math.cos(2 * a_))) < 1e-12
pr = mp.mpf(1)
for k in range(1, 40): pr *= (1 + 2 * mp.cos(mp.pi / mp.mpf(3) ** k)) / 3
assert abs(pr - 2 / mp.pi) < mp.mpf(10) ** -30
# 2017 Columbus 36
S_ = sum(math.cos(math.radians(2 * k - 1)) for k in range(1, 16)) * math.sin(math.radians(1))
assert abs(S_ - 0.25) < 1e-12
V["p-columbus17"] = "D"; LETTER["2017-columbus-state-tournament-36"] = ("D", F(1, 4))
# 2015 AIME I 13
pr = mp.mpf(1)
for k in range(1, 46): pr /= mp.sin(mp.radians(2 * k - 1)) ** 2
assert abs(pr - mp.mpf(2) ** 89) < mp.mpf(10) ** -10 * pr
V["p-aime15"] = 2 + 89
# 2021 PuMaC A5: S = cot(pi/4042) = tan(1010 pi / 2021)
Ssum = mp.fsum(abs(mp.sin(2 * mp.pi * j / 2021)) for j in range(1, 2022))
assert abs(Ssum - mp.tan(1010 * mp.pi / 2021)) < mp.mpf(10) ** -30 and math.gcd(1010, 2021) == 1
V["p-pumac21"] = 1010 + 2021
# 2021 PuMaC A7
inner = mp.fsum(k * mp.log(mp.sin(mp.pi * k / 2020), 2) for k in range(1, 2020))
assert abs(inner - 1010 * (mp.log(2020, 2) - 2019)) < mp.mpf(10) ** -25
Sval = mp.log(abs(mp.mpf(2019) / 2 * inner), 2)
V["p-pumac21b"] = int(mp.ceil(Sval)); assert V["p-pumac21b"] == 31
# 2020 Lehigh 39 and 2022 BMT Geometry 8: products of secants
r_ = mp.mpf(1)
for n in range(1, 60): r_ /= mp.cos(mp.pi / mp.mpf(2) ** (n + 1))
assert abs(r_ - mp.pi / 2) < mp.mpf(10) ** -30
V["p-lehigh20b"] = sp.pi / 2
V["r-bmt22"] = sp.pi ** 3 / 4; assert abs(mp.pi * r_ ** 2 - mp.pi ** 3 / 4) < mp.mpf(10) ** -25
# 1998 AIME 5
Ak = lambda k: (k * (k - 1) // 2) * (-1) ** (k * (k - 1) // 2)
V["p-aime98"] = abs(sum(Ak(k) for k in range(19, 99))); assert V["p-aime98"] == 40

# ---------- A3.8.5 ----------
# 2006 AMC 12B 24: the region is the square less three triangles
pts = 0; N = 1200
for i in range(N):
    for j in range(N):
        X = (i + .5) * math.pi / 2 / N; Y = (j + .5) * math.pi / 2 / N
        a_, b_ = math.sin(X), math.sin(Y)
        ins = a_ * a_ - a_ * b_ + b_ * b_ <= .75
        pred = abs(X - Y) <= math.pi / 3 and X + Y <= 2 * math.pi / 3
        if abs(abs(X - Y) - math.pi / 3) > 2e-3 and abs(X + Y - 2 * math.pi / 3) > 2e-3: assert ins == pred
area = (sp.pi / 2) ** 2 - 2 * (sp.pi / 6) ** 2 / 2 - (sp.pi / 3) ** 2 / 2
assert sp.simplify(area - sp.pi ** 2 / 6) == 0
V["e-amc06"] = "C"; LETTER["2006-amc-12b-24"] = ("C", None)
# 2022 PuMaC A5: the expression is -sin(a+b+c)
for _ in range(5):
    a_, b_, c_ = [random.uniform(0, math.pi / 2) for _ in range(3)]
    X, Y, Z = math.sin(a_) ** 2, math.sin(b_) ** 2, math.sin(c_) ** 2
    e_ = math.sqrt(X * Y * Z) - math.sqrt((1 - X) * (1 - Y) * Z) - math.sqrt((1 - X) * Y * (1 - Z)) - math.sqrt(X * (1 - Y) * (1 - Z))
    assert abs(e_ + math.sin(a_ + b_ + c_)) < 1e-12
best = (2 + sp.sqrt(3)) / 4
assert abs(float(sp.sin(5 * sp.pi / 12) ** 2 - best)) < 1e-15
grid = max(math.sin(a_) * math.sin(b_) for a_ in [i * math.pi / 2 / 300 for i in range(301)] for b_ in [j * math.pi / 2 / 300 for j in range(301)]
           if 0 <= 5 * math.pi / 6 - a_ - b_ <= math.pi / 2 or 0 <= math.pi / 6 - a_ - b_ <= math.pi / 2)
assert abs(grid - float(best)) < 1e-6
V["e-pumac22"] = 2 ** 2 + 3 ** 2 + 4 ** 2; assert V["e-pumac22"] == 29
# 2022 SMT General 9: 4xy - 8xy^3 = sin 4t
for _ in range(5):
    th = random.uniform(0, 6); X, Y = math.cos(th), math.sin(th)
    assert abs(4 * X * Y - 8 * X * Y ** 3 - math.sin(4 * th)) < 1e-12
# own: f = (1 + sin)/(2 + cos) = (1+t)^2/(3+t^2) has range [0, 4/3]; on (0, pi) the infimum 1/3 is not attained
fv = [(1 + math.sin(q)) / (2 + math.cos(q)) for q in [i * 2 * math.pi / 20000 for i in range(20000)]]
assert abs(max(fv) - 4 / 3) < 1e-6 and abs(min(fv)) < 1e-6
f_open = [(1 + math.sin(q)) / (2 + math.cos(q)) for q in [i * math.pi / 20000 for i in range(1, 20000)]]
assert min(f_open) > 1 / 3 and min(f_open) < 1 / 3 + 1e-3
V["c-punct"] = F(1, 3)
# own: largest 3 sin + 4 cos on (0, pi/6]: 5 sin(theta + phi) is increasing there since theta + phi < pi/2
phi = math.atan2(4, 3); assert math.pi / 6 + phi < math.pi / 2
vals_ = [3 * math.sin(q) + 4 * math.cos(q) for q in [i * math.pi / 6 / 20000 for i in range(1, 20001)]]
assert abs(max(vals_) - (1.5 + 2 * math.sqrt(3))) < 1e-12
V["p-own-arc"] = sp.Rational(3, 2) + 2 * sp.sqrt(3)

# ---------- review ----------
ang = sum(math.atan(1 / q) for q in (3, 7, 13, 21)); V["r-aime84"] = round(10 / math.tan(ang)); assert V["r-aime84"] == 15
assert abs(10 / math.tan(ang) - 15) < 1e-9
V["r-ahsme79"] = "C"; LETTER["1979-ahsme-20"] = ("C", None); assert abs(math.atan(.5) + math.atan(1 / 3) - math.pi / 4) < 1e-15
sc = F(1, 5); V["r-duke12"] = sp.sqrt(35) / 25
assert abs(math.sqrt(float(1 + 2 * sc)) * float(sc) - math.sqrt(35) / 25) < 1e-15
V["r-ahsme80"] = "D"; LETTER["1980-ahsme-18"] = ("D", None)
V["r-umd17"] = "A"; LETTER["2017-umd-hsmc-part-i-10"] = ("A", -1)
assert abs(sum(math.cos(math.radians(k)) for k in range(1, 90)) + sum(math.cos(math.radians(k)) for k in range(91, 180))) < 1e-12

# ---------- challenge ----------
# 2012 SMT Algebra 7: zero sets are the multiples of g or the odd multiples of g; b must be a power of 2
for M in (20, 40, 64):
    fams = [{n for n in range(1, M + 1) if n % g == 0 and (not o or (n // g) % 2)} for g in range(1, M + 1) for o in (0, 1)]
    good = [b for b in range(1, M + 1) if all(any(n in S and b not in S for S in fams) for n in range(1, M + 1) if n != b)]
    assert good == [2 ** k for k in range(M.bit_length()) if 2 ** k <= M]
V["h-smt12"] = sum(2 ** k for k in range(11)); assert V["h-smt12"] == 2047 and 2 ** 10 <= 2012 < 2 ** 11
# 2022 AIME I 15: x = 2 sin^2 A etc.; both admissible branches give 1/32
vals = set()
for s1, s2, s3 in itertools.product((sp.pi / 6, 5 * sp.pi / 6), (sp.pi / 4, 3 * sp.pi / 4), (sp.pi / 3, 2 * sp.pi / 3)):
    tot = (s1 + s2 + s3) / 2; Aa, Bb, Cc = tot - s2, tot - s3, tot - s1
    if all(0 < float(v) < float(sp.pi / 2) for v in (Aa, Bb, Cc)):
        xv, yv, zv = [2 * sp.sin(v) ** 2 for v in (Aa, Bb, Cc)]
        for (pa, pb, rhs) in ((xv, yv, 1), (yv, zv, sp.sqrt(2)), (zv, xv, sp.sqrt(3))):
            assert abs(float(sp.sqrt(2 * pa - pa * pb) + sp.sqrt(2 * pb - pa * pb) - rhs)) < 1e-12
        vals.add(sp.nsimplify(sp.simplify(((1 - xv) * (1 - yv) * (1 - zv)) ** 2)))
assert vals == {sp.Rational(1, 32)}
V["h-aime22"] = 33
# 2018 PuMaC A6: b = tan(alpha + gamma - pi/2), maximum 81/7
gam = math.asin(2 / 7); al = (math.pi / 2 - gam) / 2; be = al + gam - math.pi / 2
a_, b_, c_ = math.tan(al), math.tan(be), math.tan(gam)
assert abs(1 / (a_ * b_ * c_) + 1 / a_ + 1 / c_ - 1 / b_) < 1e-9
assert abs(4 / (a_ * a_ + 1) + 4 / (b_ * b_ + 1) + 7 / (c_ * c_ + 1) - 81 / 7) < 1e-9
for _ in range(100000):
    a_, c_ = random.uniform(-30, 30), random.uniform(-30, 30)
    if abs(a_ + c_) < 1e-6 or abs(a_ * c_ - 1) < 1e-6: continue
    b_ = (a_ * c_ - 1) / (a_ + c_)
    assert 4 / (a_ * a_ + 1) + 4 / (b_ * b_ + 1) + 7 / (c_ * c_ + 1) <= 81 / 7 + 1e-9
V["h-pumac18"] = 81 + 7
# 2025 HMMT Feb ANT 7: sides sqrt2, sqrt3, 2; sum of cotangents (a^2+b^2+c^2)/(4K)
K2 = sp.Rational(1, 16) * (2 * (2 * 3 + 3 * 4 + 4 * 2) - (4 + 9 + 16)); assert K2 == sp.Rational(23, 16)
val = sp.Integer(9) / (4 * sp.sqrt(K2)); assert sp.simplify(val - 9 / sp.sqrt(23)) == 0
lam = sp.symbols("lam", positive=True)
aa, bb, cc = sp.sqrt(lam / 2 - 1), sp.sqrt(lam / 3 - 1), sp.sqrt(lam / 4 - 1)
lv = sp.nsolve(aa * bb + bb * cc + cc * aa - 1, lam, 5)
assert abs(float((aa + bb + cc).subs(lam, lv)) - 9 / math.sqrt(23)) < 1e-12
V["h-hmmt25"] = 9 / sp.sqrt(23)

# ---------- archive examples against live keys ----------
LIVE = live_keys()
one = lambda k: k[0] if isinstance(k, list) and len(k) == 1 else k
for slug, want in (("2024-smt-algebra-7", 8), ("2009-pumac-division-a-algebra-4", 120), ("2021-chmmc-individual-9", 33),
                   ("2022-pumac-division-a-algebra-5", 29)):
    assert str(one(LIVE[slug])) == str(want), (slug, LIVE[slug])
LEH40 = sp.sqrt(2 + sp.sqrt(2 * (sp.sqrt(5) - 1))) / 2
for slug, wv in (("2025-chmmc-individual-6", 2 / sp.pi), ("2018-lehigh-math-contest-40", LEH40)):
    got = sp.sympify(str(one(LIVE[slug])).replace("^", "**"))
    assert abs(sp.N(got - wv, 40)) < 1e-35, slug
assert str(one(LIVE["2006-amc-12b-24"])) == "C"

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
# 2002 AMC 12B 24: the bound (24+28)(32+45)/2 = 2002 is met only by right angles; coordinates on two perpendicular lines.
_pts = [(24, 0), (0, 32), (-28, 0), (0, -45)]
assert sp.Rational(abs(sum(_pts[i][0] * _pts[(i + 1) % 4][1] - _pts[(i + 1) % 4][0] * _pts[i][1] for i in range(4))), 2) == 2002
_per = sum(sp.sqrt((_pts[i][0] - _pts[(i + 1) % 4][0]) ** 2 + (_pts[i][1] - _pts[(i + 1) % 4][1]) ** 2) for i in range(4))
assert sp.simplify(_per - 4 * (36 + sp.sqrt(113))) == 0
LETTER["2002-amc-12b-24"] = ("E", _per); V["p-amc02b"] = "E"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _bp2(c):   # C = (c, 0), A = (9, 0), B = (-9, 0)
    tx = 81 / c; ty = math.sqrt(81 - tx * tx); dx, dy = tx - c, ty; L = dx * dx + dy * dy; k = ((9 - c) * dx) / L
    px, py = c + k * dx, k * dy; return (px + 9) ** 2 + py ** 2
_best = max((_bp2(9 + i / 100), 9 + i / 100) for i in range(1, 20000)); assert abs(_best[0] - 432) < 1e-6 and abs(_best[1] - 27) < .02; V["p-aime08"] = 432

finish("algebra-3/A3.8", V, LETTER)
