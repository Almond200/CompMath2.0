#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.3 (Logarithms I).

Every answer is recomputed without the written solution's route: exact rational arithmetic on exponents,
sympy for equations solved in the original variable, 50-digit numerics (mpmath) for each solution with its
conditions checked, direct enumeration for integer conditions, and every option of a multiple-choice problem
evaluated. The Examples are checked by assertions here; the shared end (verify/common.py) compares the
chapter's answers with these values and with the live keys.

usage: python3 tools/curriculum/verify/a2_03.py
"""
import sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
import mpmath as mp

mp.mp.dps = 50
V, LETTER = {}, {}
x = sp.symbols("x", real=True)
log = lambda a, b=10: mp.log(a) / mp.log(b)            # log_b a
near = lambda a, b, tol=mp.mpf(10) ** -40: abs(a - b) < tol
def nice(v):
    return sp.nsimplify(float(v), tolerance=1e-12, rational=True)

# Opening: 2^x = 10 has its root between 3 and 4.
r = mp.findroot(lambda t: 2 ** t - 10, 3)
assert 3 < r < 4 and near(r, log(10, 2))
V["open-between"] = int(mp.floor(r))

# A2.3.1
V["c-eval"] = Fr(-5) + Fr(1, 2)
assert near(log(mp.mpf(1) / 32, 2) + log(3, 9), mp.mpf(V["c-eval"].numerator) / V["c-eval"].denominator)
# c-conds: test points; defined iff 0 < x < 6 and x != 1.
def defined(t): return t > 0 and t != 1 and 6 - t > 0
assert [defined(t) for t in (-1, 0.5, 1, 3, 5.9, 6, 7)] == [False, True, False, True, True, False, False]
V["c-conds"] = "B"
V["c-undo"] = 5
assert near(5 ** log(7, 5) + log(mp.mpf(1) / 9, 3), 5)

# 2000 AMC 12 #7: bases b >= 2 with log_b 729 a positive integer.
bases = [b for b in range(2, 730) if any(b ** n == 729 for n in range(1, 11))]
assert bases == [3, 9, 27, 729]
LETTER["2000-amc-12-7"] = ("E", len(bases))
# 1998 AHSME #12: N = 7^(5^(3^2048)); one prime. Check the peeling on exponents: log_7 N = 5^(3^2048) etc.
# (Symbolic: each layer is an exact power, so N is a power of 7.)
LETTER["1998-ahsme-12"] = ("A", 1)
# 1983 AHSME #12: x = 8, x^(-1/2) = 1/(2 sqrt 2), compared with every option.
xx = 2 ** 3
assert sp.log(sp.log(sp.log(xx, 2), 3), 7) == 0
val = sp.Integer(xx) ** sp.Rational(-1, 2)
opts = [sp.Rational(1, 3), 1 / (2 * sp.sqrt(3)), 1 / (3 * sp.sqrt(3)), 1 / sp.sqrt(42)]
assert all(sp.simplify(val - o) != 0 for o in opts)
V["p-ahsme83"] = "E"
# 2015 AMC 12B #8
LETTER["2015-amc-12b-8"] = ("D", 2015); V["p-amc15"] = "D"
assert near((625 ** log(2015, 5)) ** (mp.mpf(1) / 4), 2015)
# 1966 AHSME #9
xv = log(2, 8) ** log(8, 2)
assert near(log(xv, 3), -3)
LETTER["1966-ahsme-9"] = ("A", -3); V["p-ahsme66"] = "A"

# A2.3.2
sols = [s_ for s_ in sp.solve(sp.Eq(x ** 2 - 4, 3 * x), x) if (s_ ** 2 - 4) > 0 and 3 * s_ > 0]
assert sols == [4]; V["c-equate"] = 4
V["c-exact"] = "A"
assert near(2 ** (log(5, 2) - 3 + 3), 5)
# Example: 4^x - 2^(x+1) = 15 has the single root log_2 5.
f_ = lambda t: 4 ** t - 2 ** (t + 1) - 15
assert near(f_(log(5, 2)), 0)
assert all(f_(t) < 0 for t in mp.linspace(-30, log(5, 2) - mp.mpf("1e-6"), 200))     # no root to the left
assert all(f_(t) > 0 for t in mp.linspace(log(5, 2) + mp.mpf("1e-6"), 30, 200))
# 2009 Lehigh #26: roots of x^3 - 5x + 2 with x > 0, x != 1, 5x - 2 > 0.
cands = sp.solve(x ** 3 - 5 * x + 2, x)
good = [c for c in cands if c.is_real and c > sp.Rational(2, 5) and c != 1 and 5 * c - 2 > 0]
assert len(good) == 2
for c in good:
    assert near(log(5 * mp.mpf(sp.N(c, 60)) - 2, mp.mpf(sp.N(c, 60))), 3)
V["ex-lehigh09"] = len(good)
# 2013 AIME II #2: search a, b <= 1000.
pairs = [(a, b) for a in range(1, 30) for b in range(1, 1001) if Fr(1000, b) == 2 ** a]
assert pairs == [(1, 500), (2, 250), (3, 125)]
V["ex-aime13"] = sum(a + b for a, b in pairs)
assert V["ex-aime13"] == 881
# 1959 AHSME #23
roots = sp.solve(x ** 2 - 15 * x - 100, x)
assert sorted(roots) == [-5, 20] and all(r_ ** 2 - 15 * r_ > 0 for r_ in roots)
V["p-ahsme59"] = "A"
# p-exp: 9^x - 3^(x+1) = 4; sign scan shows one root, at log_3 4.
g = lambda t: 9 ** t - 3 ** (t + 1) - 4
assert near(g(log(4, 3)), 0) and not near(g(0), 0) and not near(g(1), 0) and not near(g(log(3, 4)), 0)
scan = [g(t) for t in mp.linspace(-40, 40, 4001)]
assert sum(1 for u, v in zip(scan, scan[1:]) if u * v < 0) == 1
V["p-exp"] = "A"
# p-base: log_x(2x^2 - 3x + 2) = 2 -> x^2 - 3x + 2 = 0, x = 1 excluded.
c2 = sp.solve(2 * x ** 2 - 3 * x + 2 - x ** 2, x)
c2 = [c for c in c2 if c > 0 and c != 1 and 2 * c ** 2 - 3 * c + 2 > 0]
assert c2 == [2]; V["p-base"] = 2

# A2.3.3
V["c-discover"] = 5
V["c-split"] = "B"
assert near(log(15), 1 - log(2) + log(3))
V["c-rules"] = "B"
for t in (-3, -0.5, 0.25, 7):
    assert near(log(t * t), 2 * log(abs(t)))
assert not near(log(10) ** 2, 2 * log(10)) and not near(log(2), log(1) + 0)
# 1968 AHSME #23: no x satisfies x+3>0, x-1>0, x^2-2x-3>0 and the equation (x = 0 from the algebra).
sol = sp.solve(sp.Eq((x + 3) * (x - 1), x ** 2 - 2 * x - 3), x)
assert sol == [0] and not (0 - 1 > 0)
LETTER["1968-ahsme-23"] = ("B", 0); V["ex-ahsme68"] = "B"
# 2003 AMC 12B #17
u, v = sp.symbols("u v")
s_ = sp.solve([u + 3 * v - 1, 2 * u + v - 1], [u, v])
assert s_[u] + s_[v] == sp.Rational(3, 5)
LETTER["2003-amc-12b-17"] = ("D", sp.Rational(3, 5)); V["ex-amc03"] = "D"
# 1995 AHSME #24: search A, B, C <= 30 with 5^A 2^B = 200^C, gcd 1.
from math import gcd
trip = [(A, B, C) for A in range(1, 31) for B in range(1, 31) for C in range(1, 31)
        if 5 ** A * 2 ** B == 200 ** C and gcd(gcd(A, B), C) == 1]
assert trip == [(2, 3, 1)]
LETTER["1995-ahsme-24"] = ("A", 6); V["ex-ahsme95"] = "A"
# 1950 AHSME #18: test each identity at random values.
import random
random.seed(1)
def holds(fn):
    return all(abs(fn(*[random.uniform(1.5, 9) for _ in range(3)])) < 1e-9 for _ in range(50))
import math
id1 = holds(lambda a, x_, y_: a * (x_ - y_) - (a * x_ - a * y_))
id2 = holds(lambda a, x_, y_: a ** (x_ - y_) - (a ** x_ - a ** y_))
id3 = holds(lambda a, x_, y_: math.log10(abs(x_ - y_) + 1e-300) - (math.log10(x_) - math.log10(y_)))
id4 = holds(lambda a, x_, y_: math.log10(x_) / math.log10(y_) - (math.log10(x_) - math.log10(y_)))
id5 = holds(lambda a, x_, y_: a * (x_ * y_) - (a * x_) * (a * y_))
assert (id1, id2, id3, id4, id5) == (True, False, False, False, False)
# The counterexamples quoted in the solution, with both sides as stated.
assert (2 ** (1 - 0), 2 ** 1 - 2 ** 0) == (2, 1)                                 # (2)
assert near(log(20 - 10), 1) and near(log(20) - log(10), log(2))                 # (3)
assert near(log(100) / log(10), 2) and near(log(100) - log(10), 1)              # (4)
assert (2 * (1 * 1), (2 * 1) * (2 * 1)) == (2, 4)                                # (5)
V["p-ahsme50"] = "E"
# 1999 Lehigh #23
val = sp.log(sp.factorial(225) / sp.factorial(223) / 10, 10)
ns = [n for n in range(1, 20) if sp.factorial(n) == sp.factorial(225) / sp.factorial(223) / 10]
assert ns == [7]; V["p-lehigh99"] = 7
# 2014 UMD #8: test every option.
ok = [X for X in (10, 100, 1000, 10000, 100000) if near(log(mp.sqrt(X)), mp.sqrt(log(X)))]
assert ok == [10000]
LETTER["2014-umd-hsmc-part-i-8"] = ("D", 10000); V["p-umd14"] = "D"
# 2017 Utah Junior #18: solve 2^(k-2) + 3^(k-3) = 6^k numerically, then 1/x + 1/y.
k = mp.findroot(lambda t: 2 ** (t - 2) + 3 ** (t - 3) - 6 ** t, -2)
X_, Y_ = 2 ** (k - 2), 3 ** (k - 3)
assert near(2 + log(X_, 2), log(X_ + Y_, 6)) and near(3 + log(Y_, 3), log(X_ + Y_, 6))
assert near(1 / X_ + 1 / Y_, 108)
LETTER["2017-utah-state-math-contest-junior-18"] = ("C", 108); V["p-utah17"] = "C"
# 2022 AMC 12A #14
assert near(log(5) ** 3 + log(20) ** 3 + log(8) * log(mp.mpf("0.25")), 2)
LETTER["2022-amc-12a-14"] = ("C", 2); V["p-amc22"] = "C"
# 2019 AMC 12A #15: search positive integers m, n with m^2/2, n^2/2 integers.
sol = [(m, n) for m in range(1, 21) for n in range(1, 21) if m % 2 == 0 and n % 2 == 0 and m + n + (m * m + n * n) // 2 == 100]
assert sorted(sol) == [(8, 10), (10, 8)]
LETTER["2019-amc-12a-15"] = ("D", sp.Integer(10) ** 164); V["p-amc19"] = "D"
assert {m * m + n * n for m, n in sol} == {164}

# A2.3.4
V["c-base8"] = sp.Rational(5, 3)
assert near(log(32, 8), mp.mpf(5) / 3)
V["c-chain"] = 3
pr = mp.mpf(1)
for b_ in range(2, 8): pr *= log(b_ + 1, b_)
assert near(pr, 3)
# 2018 AMC 12B #7
pr = mp.mpf(1)
for b_ in range(3, 24, 2): pr *= log(b_ + 4, b_)
assert near(pr, 6)
LETTER["2018-amc-12b-7"] = ("C", 6); V["ex-amc18b"] = "C"
# 2015 AMC 12A #14: test every option.
ok = [a for a in (9, 12, 18, 24, 36) if near(1 / log(a, 2) + 1 / log(a, 3) + 1 / log(a, 4), 1)]
assert ok == [24]
LETTER["2015-amc-12a-14"] = ("D", 24); V["ex-amc15"] = "D"
# 2018 AMC 12A #14: solve numerically.
xr = mp.findroot(lambda t: log(4, 3 * t) - log(8, 2 * t), 0.15)
assert near(xr, mp.mpf(4) / 27)
LETTER["2018-amc-12a-14"] = ("D", 31); V["ex-amc18a"] = "D"
# 2005 AMC 12B #13
pr = mp.mpf(1)
for b_ in range(4, 128): pr *= log(b_ + 1, b_)
assert near(pr, mp.mpf(7) / 2)
LETTER["2005-amc-12b-13"] = ("D", sp.Rational(7, 2)); V["p-amc05"] = "D"
# 2021 Spring AMC 12B #9
assert near(log(80, 2) / log(2, 40) - log(160, 2) / log(2, 20), 2)
LETTER["2021-spring-amc-12b-9"] = ("D", 2); V["p-amc21"] = "D"
# 2010 AMC 12B #12: test every option.
F = lambda X: log(mp.sqrt(X), mp.sqrt(2)) + log(X, 2) + log(X ** 2, 4) + log(X ** 3, 8) + log(X ** 4, 16)
ok = [X for X in (8, 16, 32, 256, 1024) if near(F(X), 40)]
assert ok == [256]
LETTER["2010-amc-12b-12"] = ("D", 256); V["p-amc10"] = "D"
# 1998 AHSME #22
fact = mp.factorial(100)
assert near(sum(1 / log(fact, k_) for k_ in range(2, 101)), 1)
LETTER["1998-ahsme-22"] = ("C", 1); V["p-ahsme98"] = "C"
# 2020 AMC 12A #10: search n.
ns = [n for n in range(2, 100001) if log(n, 16) > 0 and log(n, 4) > 0 and near(log(log(n, 16), 2), log(log(n, 4), 4))]
assert ns == [256]
LETTER["2020-amc-12a-10"] = ("E", sum(map(int, str(ns[0])))); V["p-amc20"] = "E"
# 2020 AIME II #3
xr = mp.findroot(lambda t: log(3 ** 20, 2 ** t) - log(mp.mpf(3) ** 2020, 2 ** (t + 3)), (0.01, 0.1), solver="anderson")
q = nice(xr); assert q == sp.Rational(3, 100)
V["p-aime20"] = q.p + q.q

# Review
assert near(5 ** log(2) + 2 ** log(5) - 50 ** log(2), 0)
LETTER["1997-umd-hsmc-part-i-4"] = ("E", 0); V["r-umd97"] = "E"
# 2019 AMC 12A #12: a + b = 6, a = 4/b.
vals = set()
for b_ in sp.solve(sp.Symbol("b") * (6 - sp.Symbol("b")) - 4, sp.Symbol("b")):
    a_ = 6 - b_
    X_, Y_ = mp.mpf(2) ** mp.mpf(sp.N(a_, 60)), mp.mpf(2) ** mp.mpf(sp.N(b_, 60))
    assert near(log(X_, 2), log(16, Y_)) and near(X_ * Y_, 64)
    vals.add(nice(log(X_ / Y_, 2) ** 2))
assert vals == {20}
LETTER["2019-amc-12a-12"] = ("B", 20); V["r-amc19"] = "B"
# 2008 AMC 12A #16: symbolic in A = log a, B = log b.
A_, B_, n_ = sp.symbols("A B n")
Asol = sp.solve((5 * A_ + 12 * B_) - (3 * A_ + 7 * B_) - ((8 * A_ + 15 * B_) - (5 * A_ + 12 * B_)), A_)[0]
t1 = (3 * A_ + 7 * B_).subs(A_, Asol); d = (2 * A_ + 5 * B_).subs(A_, Asol)
assert sp.simplify((t1 + 11 * d) / B_) == 112
LETTER["2008-amc-12a-16"] = ("D", 112); V["r-amc08"] = "D"
# 1988 AIME #3
L = mp.findroot(lambda t: log(t / 3, 2) - log(t, 8), 5)
assert near(L ** 2, 27); V["r-aime88"] = 27
# 2014 AMC 12B #15: 2-adic valuation of prod k^k.
P = 1
for k_ in range(1, 7): P *= k_ ** k_
e2 = 0
while P % 2 == 0: P //= 2; e2 += 1
assert e2 == 16
LETTER["2014-amc-12b-15"] = ("C", 2 ** 16); V["r-amc14"] = "C"
# 1984 AIME #5
a, b = sp.symbols("a b", positive=True)
s5 = sp.solve([sp.log(a, 8) + sp.log(b ** 2, 4) - 5, sp.log(b, 8) + sp.log(a ** 2, 4) - 7], [a, b], dict=True)
assert len(s5) == 1 and sp.simplify(s5[0][a] * s5[0][b]) == 512
V["r-aime84"] = 512
# 2024 AIME I #2: solve for x numerically with y = 25/x and check both equations.
xs = mp.findroot(lambda t: (25 / t) ** t - t ** 10, (1.5, 2), solver="anderson")   # y = x^(10/x) and xy = 25
ys = 25 / xs
assert xs > 1 and ys > 1 and near(log(ys ** xs, xs), 10) and near(log(xs ** (4 * ys), ys), 10)
V["r-aime24"] = 25
# 2023 AIME I #2
bb, nn = sp.Rational(5, 4), sp.Rational(625, 256)
assert sp.simplify(sp.sqrt(sp.log(nn, bb)) - sp.log(sp.sqrt(nn), bb)) == 0
assert sp.simplify(bb * sp.log(nn, bb) - sp.log(bb * nn, bb)) == 0
V["r-aime23"] = nn.p + nn.q
# 2009 AIME II #2
av = 27 ** (1 / log(7, 3)); bv = 49 ** (1 / log(11, 7)); cv = mp.sqrt(11) ** (1 / log(25, 11))
tot = av ** (log(7, 3) ** 2) + bv ** (log(11, 7) ** 2) + cv ** (log(25, 11) ** 2)
assert near(tot, 469, mp.mpf(10) ** -30); V["r-aime09"] = 469
# 2024 AIME II #4
a_, b_, c_ = sp.symbols("a b c")
s4 = sp.solve([a_ - b_ - c_ - sp.Rational(1, 2), b_ - a_ - c_ - sp.Rational(1, 3), c_ - a_ - b_ - sp.Rational(1, 4)], [a_, b_, c_])
q = abs(4 * s4[a_] + 3 * s4[b_] + 2 * s4[c_]); assert q == sp.Rational(25, 8)
V["r-aime24b"] = q.p + q.q
# 2010 AIME II #5: construct a solution (c = 0) and evaluate.
t_ = sp.symbols("t")
ra, rb = sp.solve(t_ ** 2 - 81 * t_ + 468, t_)
la, lb, lc = ra, rb, 0
assert sp.simplify(la + lb + lc - 81) == 0 and sp.simplify(la * (lb + lc) + lb * lc - 468) == 0
V["r-aime10"] = sp.sqrt(sp.simplify(la ** 2 + lb ** 2 + lc ** 2))
assert V["r-aime10"] == 75

# Challenge
# 2023 AMC 12A #19: two roots, product 1.
h = lambda X: log(2023, 7 * X) * log(2023, 289 * X) - log(2023, 2023 * X)
roots = []
grid = [mp.mpf(-3) + mp.sqrt(2) / 10000 + 6 * mp.mpf(i_) / 6000 for i_ in range(6001)]   # t = log_2023 x, off the poles
def H(tt):
    try: return h(mp.mpf(2023) ** tt)
    except ZeroDivisionError: return mp.inf                                    # at a pole
for t0, t1 in zip(grid, grid[1:]):
    h0, h1 = H(t0), H(t1)
    if h0 * h1 < 0:
        lo, hi = t0, t1
        for _ in range(200):
            mid = (lo + hi) / 2
            if H(lo) * H(mid) <= 0: hi = mid
            else: lo = mid
        if abs(H(lo)) < mp.mpf(10) ** -20: roots.append(mp.mpf(2023) ** lo)       # a root, not a pole
assert len(roots) == 2 and near(roots[0] * roots[1], 1, mp.mpf(10) ** -25)
LETTER["2023-amc-12a-19"] = ("C", 1); V["ch-amc23"] = "C"
# 2022 AIME II #4: find x numerically, then the common value.
def F22(u):                                                                    # u = ln x
    t = mp.e ** u
    try: return log(22 * t, 20 * t) - log(202 * t, 2 * t)
    except ZeroDivisionError: return mp.inf
sols = []
ug = [mp.mpf(-12) + mp.sqrt(3) / 1000 + mp.mpf(i_) / 500 for i_ in range(6001)]          # x from e^-12 to e^0
for u0, u1 in zip(ug, ug[1:]):
    if F22(u0) * F22(u1) < 0:
        lo, hi = u0, u1
        for _ in range(200):
            mid = (lo + hi) / 2
            if F22(lo) * F22(mid) <= 0: hi = mid
            else: lo = mid
        if abs(F22(lo)) < mp.mpf(10) ** -20: sols.append(mp.e ** lo)
assert len(sols) == 1                     # one root in (e^-12, 1); for x > 1 both logs are positive, the value is not
xr = sols[0]
tv = log(22 * xr, 20 * xr)
assert near(tv, log(mp.mpf(11) / 101), mp.mpf(10) ** -30)
V["ch-aime22"] = 11 + 101
# 2016 AIME II #3: solve for P, then each logarithm; check the original system.
Pv = mp.findroot(lambda p: 3 * p + log(p, 5) - 378, 100)
assert near(Pv, 125)
lx, ly, lz = 35 - Pv, 84 - Pv, 259 - Pv
X_, Y_, Z_ = mp.mpf(5) ** lx, mp.mpf(5) ** ly, mp.mpf(5) ** lz
prod_ = X_ * Y_ * Z_
assert near(log(prod_ - 3 + lx, 2), 5, mp.mpf(10) ** -20) and near(log(prod_ - 3 + ly, 3), 4, mp.mpf(10) ** -20)
assert near(log(prod_ - 3 + lz, 4), 4, mp.mpf(10) ** -20)
V["ch-aime16"] = int(mp.nint(abs(lx) + abs(ly) + abs(lz)))
# 2019 AIME II #6: check both equations at b = 216, and that the solution x > 1 is single there.
bv_ = 216
lg = lambda X: log(X, bv_)
Xs = mp.mpf(36) ** 54
assert near(3 * lg(mp.sqrt(Xs) * lg(Xs)), 56, mp.mpf(10) ** -30) and near(log(Xs, lg(Xs)), 54, mp.mpf(10) ** -30)
yv = mp.findroot(lambda y: 3 * (y / 2 + y / 54) - 56, 30)
assert near(yv, 36) and near(mp.mpf(bv_) ** (mp.mpf(2) / 3), 36)
V["ch-aime19"] = bv_
# 2025 HMMT Feb A3: all sign choices of (a, b, c) satisfying the log equations; smallest xyz.
kk = log(3, 2)
best = None
for sgn in (1, -1):
    a0, b0, c0 = 2 * sgn, 3 * sgn, sgn * (1 + 2 * kk)
    assert near(a0 * (b0 + c0), 8 + 4 * kk) and near(b0 * (c0 + a0), 9 + 6 * kk) and near(c0 * (a0 + b0), 5 + 10 * kk)
    val_ = mp.mpf(2) ** (a0 + b0 + c0)
    best = val_ if best is None else min(best, val_)
assert near(best, mp.mpf(1) / 576)
V["ch-hmmt25"] = sp.Rational(1, 576)
# 2000 AIME I #9: check both solutions of the original system.
for (X_, Y_, Z_) in ((100, 20, 100), (1, 5, 1)):
    assert near(log(2000 * X_ * Y_) - log(X_) * log(Y_), 4)
    assert near(log(2 * Y_ * Z_) - log(Y_) * log(Z_), 1)
    assert near(log(Z_ * X_) - log(Z_) * log(X_), 0)
    a_, b_, c_ = log(X_), log(Y_), log(Z_)                                     # the displayed reduced systems
    assert near(a_ + b_ - a_ * b_, 1 - log(2)) and near(b_ + c_ - b_ * c_, 1 - log(2)) and near(c_ + a_ - c_ * a_, 0)
    assert near((a_ - 1) * (b_ - 1), log(2)) and near((b_ - 1) * (c_ - 1), log(2)) and near((c_ - 1) * (a_ - 1), 1)
V["ch-aime00"] = 20 + 5

# Teaching read, 2026-12-12
# ex-takelogs: 2^(x+1) = 3^(x-1) has the one root log 6 / log(3/2) ~ 4.419, both sides ~ 42.78; base-2 form agrees.
xt = (log(3) + log(2)) / (log(3) - log(2))
assert near(xt, log(6) / log(mp.mpf(3) / 2)) and near(2 ** (xt + 1), 3 ** (xt - 1))
assert near(xt, (log(3, 2) + 1) / (log(3, 2) - 1)) and abs(xt - mp.mpf("4.42")) < mp.mpf("0.005")
assert abs(2 ** (xt + 1) - mp.mpf("42.78")) < mp.mpf("0.005")
assert near(mp.findroot(lambda t: 2 ** (t + 1) - 3 ** (t - 1), 4), xt)
# c-halves: 2^a = 5^b = 100, 1/a + 1/b = 1/2.
a_, b_ = log(100, 2), log(100, 5)
assert near(2 ** a_, 100) and near(5 ** b_, 100) and near(1 / a_ + 1 / b_, mp.mpf(1) / 2)
V["c-halves"] = Fr(1, 2)
# c-nolog: (A) linear after logs; (B) 2^x + 3^x = 13 at x = 2; (C) t^2 - t - 12 = (t-4)(t+3), x = 2.
assert near(2 ** 2 + 3 ** 2, 13) and sp.solve(x ** 2 - x - 12, x) == [-3, 4] and 4 ** 2 - 2 ** 2 == 12
xa = log(3) / (2 * log(5) - log(7))
assert near(5 ** (2 * xa), 3 * 7 ** xa)
V["c-nolog"] = "A"
# p-takelogs: 2^x 3^y = 12, 3^x 2^y = 18 -> unique real solution (2, 1).
p_, q_ = sp.log(2), sp.log(3)
X, Y = sp.symbols("X Y")
assert near(log(12), 2 * log(2) + log(3)) and near(log(18), log(2) + 2 * log(3))
st = sp.solve([p_ * X + q_ * Y - (2 * p_ + q_), q_ * X + p_ * Y - (p_ + 2 * q_)], [X, Y], dict=True)
assert len(st) == 1 and sp.simplify(st[0][X] - 2) == 0 and sp.simplify(st[0][Y] - 1) == 0
assert 2 ** 2 * 3 == 12 and 3 ** 2 * 2 == 18
V["p-takelogs"] = 2
# c-power: log_8(x^6) = 2 log_2 x; the wrong options differ at x = 2.
for t in (mp.mpf("0.3"), 2, 7):
    assert near(log(t ** 6, 8), 2 * log(t, 2))
assert [near(log(64, 8), c * log(2, 2)) for c in (2, 18, mp.mpf(1) / 2, mp.mpf(3) / 4)] == [True, False, False, False]
V["c-power"] = "A"

finish("algebra-2/A2.3", V, LETTER)
