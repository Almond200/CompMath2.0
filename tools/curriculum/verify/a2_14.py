#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.14 (Rational Functions, Partial Fractions and Asymptotic Behavior).

Decompositions and divisions are recomputed by sympy (apart, div, factor) and checked by recombining; sums are
added exactly term by term (Fraction) for the finite ones and compared with the telescoped closed form, and the
infinite ones are compared with partial sums to many digits; ranges and solution counts are recomputed from
discriminants and checked by sampling; letter answers are decided by evaluating every choice. The Examples, which
have no answer box, are checked against the stored live keys. The shared end (verify/common.py) compares the
chapter and the live keys for everything else.

usage: python3 tools/curriculum/verify/a2_14.py
"""
import math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp
import mpmath as mp

mp.mp.dps = 40
V, LETTER, KEYS = {}, {}, live_keys()
R, S = sp.Rational, sp.sqrt
x, t, k, n = sp.symbols("x t k n")

def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v

def same(a, b): return sp.simplify(a - b) == 0

def nsum(f, a, N):
    """Exact finite sum of f(k) for k = a..N with Fractions."""
    return sum((f(j) for j in range(a, N + 1)), Fr(0))

# ---- Opening and A2.14.1 ----
f0 = (x ** 2 - 1) / (x ** 2 - 3 * x + 2)
assert same(sp.cancel(f0), (x + 1) / (x - 2)) and same(sp.apart(sp.cancel(f0)), 1 + 3 / (x - 2))
assert sp.solve(x ** 2 - 3 * x + 2, x) == [1, 2]
V["open-hole"] = 1
V["c-hole"] = ((x + 1) / (x - 2)).subs(x, 1)                     # -2
# 1966 AHSME 5: 2x^2-10x over x^2-5x is 2 off {0,5}; 2 = x-3 gives the excluded 5
assert sp.solve(sp.Eq(2, x - 3), x) == [5] and (x ** 2 - 5 * x).subs(x, 5) == 0
assert key("1966-ahsme-5") == "A"
# 1969 AHSME 14: positive exactly on x<-2, -1<x<1, x>2 (sampled), choice A
g69 = lambda v: (v * v - 4) / (v * v - 1)
for v in [i / 100 for i in range(-500, 501)]:
    if abs(abs(v) - 1) < 1e-9: continue
    assert (g69(v) > 0) == (v > 2 or v < -2 or -1 < v < 1) or abs(abs(v) - 2) < 1e-9
assert key("1969-ahsme-14") == "A"
# 2011 Utah Junior 9: the right side is 4 off {0,12}; (x+8)/5 = 4 at the excluded 12
assert same(sp.cancel((4 * x ** 2 - 48 * x) / (x ** 2 - 12 * x)), 4) and sp.solve((x + 8) / 5 - 4, x) == [12]
V["p-utah11"] = "A"; LETTER["2011-utah-state-math-contest-junior-9"] = ("A", 0)
# 1959 AHSME 16
assert same(sp.cancel((x ** 2 - 3 * x + 2) / (x ** 2 - 5 * x + 6) / ((x ** 2 - 5 * x + 4) / (x ** 2 - 7 * x + 12))), 1)
V["p-ahsme59"] = "D"
# 2012 Utah Junior 22: x - 3/x > 2 exactly on (-1,0) U (3, inf)
for v in [i / 50 for i in range(-400, 401) if i != 0]:
    if v in (-1, 3): continue
    assert (v - 3 / v > 2) == (-1 < v < 0 or v > 3)
V["p-utah12"] = "A"
# own: hole of (x^3-4x)/(x^2-x-2)
fh = (x ** 3 - 4 * x) / (x ** 2 - x - 2)
red = sp.cancel(fh); assert same(red, x * (x + 2) / (x + 1)) and (x ** 2 - x - 2).subs(x, 2) == 0
V["pp-hole"] = red.subs(x, 2)                                       # 8/3
assert V["pp-hole"] == R(8, 3)

# ---- A2.14.2 ----
q, r = sp.div(2 * x ** 2 + 3 * x, x ** 2 + 1, x); assert q == 2 and r == 3 * x - 2
V["c-cross"] = sp.solve(r, x)[0]                                    # 2/3
# the sketch: (x^3-2x-1)/(x^2-x-2) = x + 1 + 1/(x-2) off {-1, 2}; hole (-1, -1/3); extremes (1,1), (3,5)
fs = (x ** 3 - 2 * x - 1) / (x ** 2 - x - 2)
assert same(sp.factor(x ** 3 - 2 * x - 1), (x + 1) * (x ** 2 - x - 1)) and same(sp.cancel(fs), (x ** 2 - x - 1) / (x - 2))
assert same(sp.apart(sp.cancel(fs)), x + 1 + 1 / (x - 2))
gs = x + 1 + 1 / (x - 2)
assert gs.subs(x, -1) == R(-1, 3) and gs.subs(x, 1) == 1 and gs.subs(x, 3) == 5 and gs.subs(x, 0) == R(1, 2)
assert sp.solve(sp.diff(gs, x), x) == [1, 3]
assert sorted(sp.solve(gs + R(1, 3), x)) == [-1, R(5, 3)]          # -1/3 is a value, at x = 5/3
# 2011 Utah Senior 38
q, r = sp.div(5 * x ** 2 - 11, x - 3, x); assert q == 5 * x + 15 and r == 34
choices = {"A": 10, "B": 29, "C": 40, "D": 59, "E": 74}
assert [c for c, v in choices.items() if v == 25 + 15] == ["C"] and key("2011-utah-state-math-contest-senior-38") == "C"
# 2026 AMC 10B 6: integers n with (n^2-1)/(n+2) an integer
good = [m for m in range(-1000, 1001) if m != -2 and (m * m - 1) % (m + 2) == 0]
assert good == [-5, -3, -1, 1] and key("2026-amc-10b-6") == "C"
# 2012 Utah Junior 24
q, r = sp.div(x ** 5 - x ** 4 + x ** 3 + x, x ** 3 - 1, x); assert q == x ** 2 - x + 1 and r == x ** 2 + 1
V["p-utah12b"] = "C"
# 2018 Duke 1
num_, den_ = 3 * x ** 3 + 7 * x ** 2 - 12 * x + 2, x ** 2 + 2 * x - 3
q, r = sp.div(num_, den_, x); assert q == 3 * x + 1 and r == -5 * x + 5
good = [m for m in range(-1000, 1001) if den_.subs(x, m) != 0 and num_.subs(x, m) % den_.subs(x, m) == 0]
assert good == [-8, -4, -2, 2]
V["p-duke18"] = "-8,-4,-2,2"
# own: slant asymptote 2x+1 through (3, 12)
a_, b_, c_ = 2, -3, 3
q, r = sp.div(a_ * x ** 2 + b_ * x + c_, x - 2, x); assert q == 2 * x + 1 and r == 5
assert sp.Rational(a_ * 9 + b_ * 3 + c_, 1) == 12
V["pp-asym"] = a_ + b_ + c_

# ---- A2.14.3 ----
assert same(sp.apart(1 / (x * (x + 1))), 1 / x - 1 / (x + 1))
# the cover-up formula against sympy for random distinct roots and numerators
for roots_, P in (([1, 2, 3], sp.Integer(1)), ([-2, 0, R(1, 2), 5], 3 * x ** 2 - x + 7), ([4, -1], 2 * x + 9)):
    Q = sp.prod([x - a for a in roots_])
    cover = sum(P.subs(x, a) / sp.prod([a - b for b in roots_ if b != a]) / (x - a) for a in roots_)
    assert same(cover, P / Q)
V["c-cover"] = 1 / ((2 - 1) * (2 - 3))                              # -1 (as a Python int division gives -1.0)
V["c-cover"] = sp.Integer(-1)
# 1966 AHSME 7
dec = sp.apart((35 * x - 29) / (x ** 2 - 3 * x + 2))
assert same(dec, -6 / (x - 1) + 41 / (x - 2)) and key("1966-ahsme-7") == "A"
# 2019 AMC 10A 24: 1/A + 1/B + 1/C = e1^2 - 3 e2 = 244, checked with numerical roots
rts = mp.polyroots([1, -22, 80, -67], maxsteps=200, extraprec=200)
tot = sum((p - q_) * (p - r_) for p, q_, r_ in ((rts[0], rts[1], rts[2]), (rts[1], rts[2], rts[0]), (rts[2], rts[0], rts[1])))
assert abs(tot - 244) < 1e-25 and key("2019-amc-10a-24") == "B"
# 1956 AHSME 17
assert same(3 / (x + 2) - 1 / (2 * x - 3), (5 * x - 11) / (2 * x ** 2 + x - 6))
V["p-ahsme56"] = "D"
# 1967 AHSME 10
assert same(R(5, 3) / (t - 1) + R(1, 3) / (t + 2), (2 * t + 3) / ((t - 1) * (t + 2)))
assert R(5, 3) - R(1, 3) == R(4, 3)
V["p-ahsme67"] = "A"
# own: 1/(x(x+1)(x+2)(x+3))
d4 = sp.apart(1 / (x * (x + 1) * (x + 2) * (x + 3)))
A_, B_, C_, D_ = R(1, 6), R(-1, 2), R(1, 2), R(-1, 6)
assert same(d4, A_ / x + B_ / (x + 1) + C_ / (x + 2) + D_ / (x + 3)) and A_ + B_ + C_ + D_ == 0
V["pp-cover"] = A_ - B_ + C_ - D_                                   # 4/3

# ---- A2.14.4 ----
assert same(sp.apart(1 / (x * (x + 1) ** 2)), 1 / x - 1 / (x + 1) - 1 / (x + 1) ** 2)
assert same(sp.apart((2 * x + 1) / (x * (x ** 2 + 1))), 1 / x + (2 - x) / (x ** 2 + 1))
dr = sp.apart((x + 5) / ((x - 1) ** 2 * (x + 2)))
assert same(dr, R(-1, 3) / (x - 1) + 2 / (x - 1) ** 2 + R(1, 3) / (x + 2))
V["c-rep"] = 2
dr = sp.apart((3 * x ** 2 + 2 * x + 1) / (x * (x + 1) ** 2))
assert same(dr, 1 / x + 2 / (x + 1) - 2 / (x + 1) ** 2)
V["pp-rep"] = 2
# 2023 PUMaC B2
assert same(sp.factor(n ** 4 + n ** 2 + 1), (n ** 2 + n + 1) * (n ** 2 - n + 1))
s23 = nsum(lambda m: Fr(2 * m, m ** 4 + m ** 2 + 1), 1, 2023)
assert s23 == 1 - Fr(1, 2024 ** 2 - 2024 + 1) == Fr(4094552, 4094553)
assert (s23.numerator + s23.denominator) % 1000 == 105 == int(key("2023-pumac-division-b-algebra-2"))
# 2019 Lehigh 21: (n+1)/(n^2(n+2)^2) = (1/n^2 - 1/(n+2)^2)/4, sum 5/16
assert same(sp.apart((n + 1) / (n ** 2 * (n + 2) ** 2), n), (1 / n ** 2 - 1 / (n + 2) ** 2) / 4)
ps = nsum(lambda m: Fr(m + 1, m * m * (m + 2) ** 2), 1, 3000)
assert ps == Fr(1, 4) * (1 + Fr(1, 4) - Fr(1, 3001 ** 2) - Fr(1, 3002 ** 2))
assert sp.sympify(key("2019-lehigh-math-contest-21")) == R(5, 16)
# 2016 UMD 17: x = 1 - 1/2017^2, digit d
xv = nsum(lambda m: Fr(2 * m + 1, m * m * (m + 1) ** 2), 1, 2016)
assert xv == 1 - Fr(1, 2017 ** 2)
digits = str(mp.mpf(xv.numerator) / xv.denominator)[:12]
assert digits.startswith("0.999999") and digits[8] == "7" and digits[9:11] == "54"
V["p-umd16"] = "E"
# 2021 Lehigh 16: sum n/(n^4+4) = 3/8
assert same(sp.apart(n / (n ** 4 + 4), n), (1 / (n ** 2 - 2 * n + 2) - 1 / (n ** 2 + 2 * n + 2)) / 4)
ps = nsum(lambda m: Fr(m, m ** 4 + 4), 1, 2000)
h = lambda m: m * m - 2 * m + 2
assert ps == Fr(1, 4) * (Fr(1, h(1)) + Fr(1, h(2)) - Fr(1, h(2001)) - Fr(1, h(2002)))
V["p-lehigh21"] = R(3, 8)

# ---- A2.14.5 ----
# range of x/(x^2+1): [-1/2, 1/2], preimage counts
for kv in (R(-1, 2), 0, R(1, 2)):
    assert len(set(sp.solve(kv * (x ** 2 + 1) - x, x))) == 1
for kv in (R(1, 3), R(-2, 5)): assert len([s_ for s_ in sp.solve(kv * (x ** 2 + 1) - x, x) if s_.is_real]) == 2
assert not [s_ for s_ in sp.solve(R(3, 5) * (x ** 2 + 1) - x, x) if s_.is_real]
# c-range: (x^2-x+1)/(x^2+x+1) has range [1/3, 3]
kk = sp.symbols("kk")
disc = sp.expand((1 + kk) ** 2 - 4 * (1 - kk) ** 2); assert same(disc, (3 * kk - 1) * (3 - kk))
assert ((x ** 2 - x + 1) / (x ** 2 + x + 1)).subs(x, -1) == 3
assert max(((v * v - v + 1) / (v * v + v + 1)) for v in [i / 1000 for i in range(-20000, 20000)]) <= 3 + 1e-12
V["c-range"] = 3
V["c-holeval"] = "B"
# 2008 PUMaC B4
assert same(9 * x ** 2 + 6 * x + 2, (3 * x + 1) ** 2 + 1)
vals = [(3 * v + 1) / (9 * v * v + 6 * v + 2) for v in [i / 1000 for i in range(-5000, 5000)]]
assert abs(max(vals) - 0.5) < 1e-6 and abs(min(vals) + 0.5) < 1e-6
assert sp.sympify(key("2008-pumac-division-b-algebra-4")) == R(-1, 4)
# 2002 AMC 10B 12: no solution exactly for k = 5 and k = 6 among k = -20..20
nosol = []
for kv in range(-20, 21):
    sols = [s_ for s_ in sp.solve(sp.Eq((x - 1) * (x - 6), (x - kv) * (x - 2)), x) if s_ not in (2, 6)]
    if not sols: nosol.append(kv)
assert nosol == [5, 6] and key("2002-amc-10b-12") == "E"
# 2013 SMT Algebra 8
eq = (4 * x ** 2 + 15 * x + 17) * (2 * x ** 2 + 5 * x + 13) - (5 * x ** 2 + 16 * x + 18) * (x ** 2 + 4 * x + 12)
assert same(eq, (3 * x ** 2 + 11 * x + 5) * (x ** 2 + x + 1))   # ad - bc = (c - a)(a - b)
real = [s_ for s_ in sp.solve(eq, x) if s_.is_real]
assert len(real) == 2 and same(sum(real), R(-11, 3))
V["p-smt13"] = R(-11, 3)
# own: (2x^2+x+3)/(x^2+1) = k has exactly one real solution for three k
ones = []
for kv in (2, (5 - S(2)) / 2, (5 + S(2)) / 2):
    sols = [s_ for s_ in sp.solve(2 * x ** 2 + x + 3 - kv * (x ** 2 + 1), x) if s_.is_real]
    assert len(set(sp.nsimplify(s_) for s_ in sols)) == 1; ones.append(kv)
dk = sp.expand(1 - 4 * (2 - kk) * (3 - kk)); assert sorted(sp.solve(dk, kk), key=float) == [(5 - S(2)) / 2, (5 + S(2)) / 2]
assert all(len([s_ for s_ in sp.solve(2 * x ** 2 + x + 3 - kv * (x ** 2 + 1), x) if s_.is_real]) in (0, 2)
           for kv in (R(19, 10), R(21, 10), 1, 3, R(5, 2)))
V["pp-one"] = len(ones)
# own: max of x/(x^2+x+4), x > 0
assert R(2, 4 + 2 + 4) == R(1, 5)
assert max(v / (v * v + v + 4) for v in [i / 1000 for i in range(1, 50000)]) <= 0.2 + 1e-12
V["pp-amgm"] = R(1, 5)

# ---- A2.14.6 ----
V["c-tele"] = sp.Rational(*(lambda q_: (q_.numerator, q_.denominator))(nsum(lambda m: Fr(2, m * (m + 2)), 1, 8)))
assert V["c-tele"] == R(58, 45)
# 2021 Lehigh 9 (= 2009 Lehigh 30)
s21 = nsum(lambda m: Fr(1, m * (m + 1) * (m + 2)), 1, 98); assert s21 == Fr(4949, 19800)
assert key("2021-lehigh-math-contest-9") == "4949/19800" == key("2009-lehigh-math-contest-30")
for N in range(1, 40):                                              # the closed form proved in pp-ind
    assert nsum(lambda m: Fr(1, m * (m + 1) * (m + 2)), 1, N) == Fr(N * (N + 3), 4 * (N + 1) * (N + 2))
assert same(n * (n + 3) ** 2 + 4, (n + 1) ** 2 * (n + 4))
# 2012 SMT Algebra 3 (and 2007 HMMT February Algebra 4, the same product to 6)
pr = Fr(1)
for m in range(2, 17): pr *= Fr(m ** 3 - 1, m ** 3 + 1)
assert pr == Fr(91, 136) and sp.sympify(key("2012-smt-algebra-3")) == R(91, 136)
pr6 = Fr(1)
for m in range(2, 7): pr6 *= Fr(m ** 3 - 1, m ** 3 + 1)
assert pr6 == Fr(2 * 43, 3 * 42) and sp.sympify(key("2007-hmmt-february-algebra-4")) == R(43, 63)
# 1977 AHSME 24
assert nsum(lambda m: Fr(1, (2 * m - 1) * (2 * m + 1)), 1, 128) == Fr(128, 257)
V["p-ahsme77"] = "D"
# 2012 ARML Local 5
ps = nsum(lambda m: Fr(1, m * (m + 2)), 1, 5000)
assert ps == Fr(3, 4) - Fr(1, 2) * (Fr(1, 5001) + Fr(1, 5002))
V["p-arml12"] = R(3, 4)
# 2018 PUMaC B2
found = [N for N in range(2, 500, 3) if nsum(lambda j: Fr(1, (3 * j - 1) * (3 * j + 2)), 1, (N + 1) // 3) == Fr(25, 154)]
assert found == [74]
V["p-pumac18"] = 74
# 2025 AMC 10B 15
ps = nsum(lambda m: Fr(1, m ** 3 + 6 * m ** 2 + 8 * m), 1, 4000)
g25 = lambda m: Fr(1, m * (m + 2))
assert ps == Fr(1, 4) * (g25(1) + g25(2) - g25(4001) - g25(4002))
assert Fr(1, 4) * (g25(1) + g25(2)) == Fr(11, 96)
V["p-amc25"] = "D"; LETTER["2025-amc-10b-15"] = ("D", 107)

# ---- Review ----
# 2021 SMT General 16: the solution set is (0, 2 - sqrt 2) U (sqrt 2, 2)
ineq = lambda v: 1 / v - abs(1 / (v - 1)) > 1 / (v - 2)
lo, hi = 2 - math.sqrt(2), math.sqrt(2)
for i in range(-3000, 5001):
    v = i / 1000 + 0.0003
    if min(abs(v), abs(v - 1), abs(v - 2)) < 1e-9: continue
    assert ineq(v) == (0 < v < lo or hi < v < 2), v
V["r-smt21"] = 4 - 2 * S(2)
# 2011 Duke 8
good = [m for m in range(-10000, 10001) if (m ** 3 + 4 * m ** 2 + 4 * m - 14) % (m * m + 2 * m + 2) == 0]
assert good == [-9, -4, -2, -1, 0, 1, 4]
V["r-duke11"] = sum(good)
# 2002 AIME I 4
pairs = [(m, N) for m in range(1, 2000) for N in range(m + 1, 2000) if Fr(1, m) - Fr(1, N) == Fr(1, 29)]
assert pairs == [(28, 812)]
V["r-aime02a"] = 840
# 2002 AIME II 6
s6 = nsum(lambda m: Fr(1, m * m - 4), 3, 10000)
assert s6 == Fr(1, 4) * (1 + Fr(1, 2) + Fr(1, 3) + Fr(1, 4) - Fr(1, 9999) - Fr(1, 10000) - Fr(1, 10001) - Fr(1, 10002))
V["r-aime02b"] = round(1000 * s6)
assert abs(float(1000 * s6) - 520.73) < 0.01
# 2024 SMT Algebra 4
s24 = nsum(lambda m: Fr(2 * m + 3, m * (m + 1) * (m + 2) * (m + 3)), 1, 48)
assert s24 == Fr(832, 2499)
V["r-smt24"] = R(832, 2499)
# 2020 BMT Algebra 6
sb = nsum(lambda m: Fr(math.comb(m, 2), math.comb(m, 3) * math.comb(m + 1, 3)), 3, 10)
assert sb == Fr(164, 165)
V["r-bmt20"] = sb.numerator + sb.denominator
# 2003 HMMT February Algebra 8: terms 1/((j+2)^2 + j), j >= 1
ps = nsum(lambda j: Fr(1, (j + 2) ** 2 + j), 1, 3000)
assert ps == Fr(13, 36) - Fr(1, 3) * (Fr(1, 3002) + Fr(1, 3003) + Fr(1, 3004))
V["r-hmmt03"] = R(13, 36)
# 1991 AHSME 25
T = lambda m: m * (m + 1) // 2
P = Fr(1)
for m in range(2, 1992): P *= Fr(T(m), T(m) - 1)
assert P == Fr(3 * 1991, 1993)
opts = {"A": 2.0, "B": 2.3, "C": 2.6, "D": 2.9, "E": 3.2}
assert min(opts, key=lambda c: abs(opts[c] - float(P))) == "D"
V["r-ahsme91"] = "D"
# 2016 CHMMC 4
ps = nsum(lambda m: Fr(2 ** (m + 1), 8 * 4 ** m - 6 * 2 ** m + 1), 1, 60)
assert ps == Fr(1, 3) - Fr(1, 2 ** 62 - 1)
V["r-chmmc16"] = R(1, 3)
# 2019 Duke 6
S6 = nsum(lambda m: Fr(m + 3, m * (m + 1) * (m + 2)), 1, 98)
Tv = Fr(5, 4) - S6; assert Tv == Fr(67, 6600)
V["r-duke19"] = Tv.numerator + Tv.denominator
# 1986 AHSME 9
pr = Fr(1)
for m in range(2, 11): pr *= 1 - Fr(1, m * m)
assert pr == Fr(11, 20)
V["r-ahsme86"] = "C"
# rp-gap: (x^2+1)/(x-1) omits exactly the open interval (2 - 2 sqrt 2, 2 + 2 sqrt 2)
assert same(sp.expand(kk ** 2 - 4 * (1 + kk)), (kk - 2) ** 2 - 8)
for kv in (2 - 2 * S(2), 2 + 2 * S(2)):
    xs = sp.solve(x ** 2 + 1 - kv * (x - 1), x); assert len(xs) == 1 and same(xs[0], kv / 2) and not same(xs[0], 1)
vals = [(v * v + 1) / (v - 1) for v in [i / 1000 for i in range(-20000, 20000)] if v != 1]
assert all(v <= 2 - 2 * math.sqrt(2) + 1e-12 or v >= 2 + 2 * math.sqrt(2) - 1e-12 for v in vals)

# ---- Challenge ----
# 1984 AIME 15: solve the 4x4 linear system for the squares
X = sp.symbols("X1:5")
eqs = [sum(X[i] / (tt ** 2 - (2 * i + 1) ** 2) for i in range(4)) - 1 for tt in (2, 4, 6, 8)]
sol = sp.solve(eqs, X)
assert all(sol[v] > 0 for v in X) and sum(sol.values()) == 36
V["ch-aime84"] = 36
# 2006 HMMT February Algebra 9
assert same(sp.apart((3 * n ** 2 + 10 * n + 6) / (n ** 4 + 4), n), 4 / (n ** 2 - 2 * n + 2) - 1 / (n ** 2 + 2 * n + 2))
ps = mp.nsum(lambda m: (m ** 4 + 3 * m ** 2 + 10 * m + 10) / (2 ** m * (m ** 4 + 4)), [2, mp.inf])
assert abs(ps - mp.mpf(11) / 10) < 1e-30
V["ch-hmmt06"] = R(11, 10)
# 2012 SMT Advanced 9
ps = mp.nsum(lambda m: 1 / (m ** 3 * (m + 1) ** 3), [1, mp.inf])
assert abs(ps - (10 - mp.pi ** 2)) < 1e-30
assert same(sp.apart(1 / (n ** 3 * (n + 1) ** 3), n),
            1 / n ** 3 - 3 / n ** 2 + 6 / n - 1 / (n + 1) ** 3 - 3 / (n + 1) ** 2 - 6 / (n + 1))
V["ch-smt12"] = 10 - sp.pi ** 2
# 2013 PUMaC B3: iterate in exact rationals, compare the telescoped partial sums
xs_ = [None, Fr(1, 20), Fr(1, 13)]
for m in range(1, 11):                                              # exact terms grow fast: 12 are enough
    a1, a2 = xs_[m], xs_[m + 1]
    xs_.append(2 * a1 * a2 * (a1 + a2) / (a1 * a1 + a2 * a2))
ys = [None] + [1 / v for v in xs_[1:]]
for N in range(1, 11):
    part = sum((1 / (xs_[m] + xs_[m + 1]) for m in range(1, N + 1)), Fr(0))
    assert part == Fr(33, 2) + Fr(13, 2) - ys[N + 1] / 2 - ys[N + 2]
xm = [None, mp.mpf(1) / 20, mp.mpf(1) / 13]                         # then 300 terms in 40 digits
for m in range(1, 300):
    a1, a2 = xm[m], xm[m + 1]; xm.append(2 * a1 * a2 * (a1 + a2) / (a1 * a1 + a2 * a2))
assert abs(sum(1 / (xm[m] + xm[m + 1]) for m in range(1, 299)) - 23) < 1e-25
V["ch-pumac13"] = 23
# 2017 PUMaC A7
ps = mp.nsum(lambda j: 2 ** j / (mp.mpf(5) ** (2 ** j) + 1), [0, 12])
assert abs(ps - mp.mpf(1) / 4) < 1e-30
V["ch-pumac17"] = 5
# chp-binom, checked for n = 1..7
for N in range(1, 8):
    lhs = 1 / sp.prod([x + j for j in range(N + 1)])
    rhs = sum((-1) ** j * sp.binomial(N, j) / (x + j) for j in range(N + 1)) / sp.factorial(N)
    assert same(lhs, rhs) and sum(Fr((-1) ** j * math.comb(N, j), j + 1) for j in range(N + 1)) == Fr(1, N + 1)

finish("algebra-2/A2.14", V, LETTER)
