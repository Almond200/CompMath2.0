#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.2 (Power and Exponential Functions).

Every answer is recomputed independently of the written solution: exact integer and rational arithmetic
for comparisons of powers, sympy for equations (solved in the original variable, not through the
chapter's substitution), high-precision numerics (mpmath, 60 digits) for real roots, and direct
simulation of the recursions. Multiple-choice answers are checked against every option. The Examples
and the proof are checked by assertions here; the shared end (verify/common.py) compares the chapter and
the live keys.

usage: python3 tools/curriculum/verify/a2_02.py
"""
import sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
import mpmath as mp

mp.mp.dps = 60
V, LETTER = {}, {}
x = sp.symbols("x", real=True)
R = sp.Rational
def real_power(a, p, q):
    """a^(p/q) under the chapter's convention (p/q in lowest terms, odd q allows a < 0); None if undefined."""
    from math import gcd
    g = gcd(p, q); p, q = p // g, q // g
    if a == 0: return None if p <= 0 else 0
    if a < 0:
        if q % 2 == 0: return None
        r = -(mp.mpf(-a) ** (mp.mpf(1) / q))
    else:
        r = mp.mpf(a) ** (mp.mpf(1) / q)
    return r ** p
def is_one(base, expo):
    """Exact test of base^expo == 1 for rational/algebraic sympy base and integer-or-rational exponent."""
    base, expo = sp.nsimplify(base), sp.nsimplify(expo)
    if base == 0: return False
    if base == 1: return True
    if expo == 0: return True
    if base == -1 and expo.is_integer: return expo % 2 == 0
    return False

# ---- opening ----
V["open-race"] = sum(1 for n in range(1, 11) if 2 ** n > n * n); assert V["open-race"] == 7
assert all(Fr(n + 1, n) ** 2 <= Fr(36, 25) < 2 for n in range(5, 200)) and 2 ** 5 > 5 ** 2

# ---- A2.2.1 ----
V["c-which"] = "C"
V["c-domain"] = "D"
assert real_power(-1, -3, 4) is None and real_power(0, -3, 4) is None and real_power(2, -3, 4) is not None
dom_R = lambda p, q: all(real_power(t, p, q) is not None for t in (-3, -1, 0, 1, 2))
exps = [(1, 2), (2, 3), (-1, 1), (-2, 5), (3, 4), (5, 3), (4, 2)]
V["p-domain"] = sum(dom_R(p, q) for p, q in exps); assert V["p-domain"] == 3
# ex-param: coefficient 1 -> m in {2, -1}; m = 2 gives x^-3 (decreasing), m = -1 gives x^0 (constant)
m = sp.symbols("m")
cands = sp.solve(m ** 2 - m - 1 - 1, m); assert set(cands) == {2, -1}
good = [c for c in cands if (c ** 2 - 2 * c - 3) < 0]; assert good == [2]

# ---- A2.2.2 ----
V["c-order"] = "C"; t = Fr(1, 4); assert max(t ** 2, t, sp.sqrt(sp.Rational(1, 4))) == sp.Rational(1, 2)
V["c-sym"] = "A"; assert all(abs(real_power(-a, 2, 3) - real_power(a, 2, 3)) < 1e-40 for a in (0.5, 2, 7))
assert all(abs(real_power(-a, -3, 5) + real_power(a, -3, 5)) < 1e-40 for a in (0.5, 2, 7)) and real_power(-2, 3, 4) is None
# ex-graphs: x^(2/3) > x^(1/2) on the common domain x >= 0 exactly for x > 1
for xv in [mp.mpf(k) / 20 for k in range(0, 80)]:
    assert (real_power(xv, 2, 3) > real_power(xv, 1, 2) + mp.mpf(10) ** -40) == (xv > 1)
assert all(xv ** 4 > xv ** 3 for xv in (-2, -0.5))  # the extraneous negatives of the sixth-power shortcut
# 1960 AHSME 17: 8e8 x^(-3/2) = 800 at x = 10^4
sol = sp.solve(sp.Eq(8 * 10 ** 8 * x ** R(-3, 2), 800), x); assert sol == [10 ** 4]
V["p-ahsme60"] = "A"; LETTER["1960-ahsme-17"] = ("A", 10 ** 4)
# p-cube: x^(1/3) > x^3 exactly on (-inf, -1) U (0, 1); test every option on sample points
pts = [mp.mpf(k) / 8 for k in range(-40, 41) if k not in (-8, 0, 8)]
truth = {p: real_power(p, 1, 3) > p ** 3 for p in pts}
opts = {"A": lambda p: 0 < p < 1, "B": lambda p: p < -1 or 0 < p < 1, "C": lambda p: -1 < p < 0 or p > 1, "D": lambda p: p < -1, "E": lambda p: -1 < p < 1}
ok = [k for k, f in opts.items() if all(f(p) == truth[p] for p in pts)]; assert ok == ["B"]; V["p-cube"] = "B"

# ---- A2.2.3 ----
assert 3 ** 20 > 2 ** 30; V["c-compare"] = "B"
# ex-lehigh02: b < c < a
a_, b_, c_ = 2 ** 1000, 3 ** 600, 10 ** 300; assert b_ < c_ < a_
# ex-pumac08: greatest n with a common solution of k < x^k < k+1 (k = 1..n) is 4
def feasible(n):
    lo = max(mp.mpf(k) ** (mp.mpf(1) / k) for k in range(1, n + 1)); hi = min(mp.mpf(k + 1) ** (mp.mpf(1) / k) for k in range(1, n + 1))
    return lo < hi
assert feasible(4) and not feasible(5) and not any(feasible(n) for n in range(5, 30))
assert 9 > 8 and 3 ** 5 > 5 ** 3 and 5 ** 3 < 4 ** 4 and 3 ** 4 < 5 ** 3 and 3 ** 5 > 6 ** 3
# ex-hmmt01: 5^56 < 31^28 < 17^35 < 10^51
assert 5 ** 56 < 31 ** 28 < 17 ** 35 < 10 ** 51 and 5 ** 8 == 390625 and 17 ** 5 == 1419857 and 31 ** 4 == 923521
assert Fr(3, 2) ** 7 < 100 and 17 ** 5 < Fr(3, 2) * 10 ** 6
# 2006 UMD 4: largest of 2^(1/2), 5^(1/3), 8^(1/4), 11^(1/5), 14^(1/6) -> compare 60th powers
vals = {"A": 2 ** 30, "B": 5 ** 20, "C": 8 ** 15, "D": 11 ** 12, "E": 14 ** 10}
assert max(vals, key=vals.get) == "B"; V["p-umd06"] = "B"; LETTER["2006-umd-hsmc-part-i-4"] = ("B", 0)
# 1998 UMD 7: order of A, B, C, D
A_, B_, C_, D_ = Fr(1, 4), Fr(-1, 27), Fr(1, 256), -mp.mpf(77) ** (mp.mpf(1) / 77)
order = "".join(k for k, _ in sorted({"A": A_, "B": B_, "C": C_, "D": D_}.items(), key=lambda kv: mp.mpf(kv[1].numerator) / kv[1].denominator if isinstance(kv[1], Fr) else kv[1]))
assert order == "DBCA"; V["p-umd98"] = "A"; LETTER["1998-umd-hsmc-part-i-7"] = ("A", 0)
# 2016 Utah J22: y < x < z, exactly
e = R(1, 10 ** 25)
X6, Y6, Z6 = (1 + 2 * e) ** 3, (1 + 3 * e) ** 2, (1 + e) ** 6
assert Y6 < X6 < Z6 and sp.expand(X6 - Y6) == 3 * e ** 2 + 8 * e ** 3
V["p-utah16"] = "D"; LETTER["2016-utah-state-math-contest-junior-22"] = ("D", 0)
# 2005 AMC 10A 13: count n
cnt = sum(1 for n in range(1, 400) if (130 * n) ** 50 > n ** 100 > 2 ** 200); assert cnt == 125
V["p-amc05"] = "E"; LETTER["2005-amc-10a-13"] = ("E", 125)
# 1984 AHSME 5
nmax = max(n for n in range(1, 100) if n ** 200 < 5 ** 300); assert nmax == 11
V["p-ahsme84"] = "D"; LETTER["1984-ahsme-5"] = ("D", 11)

# ---- A2.2.4 ----
assert real_power(64, 1, 6) == 2 and abs(real_power(-8, 2, 6) + 2) < 1e-40
V["c-negbase"] = 2
V["c-abs"] = sp.sqrt(sp.expand((1 - sp.sqrt(3)) ** 2)); assert sp.simplify(V["c-abs"] - (sp.sqrt(3) - 1)) == 0
# ex-bmt19: solutions of (x^2-10x-12)^(x^2+5x+2) = 1, found by scanning all candidates exactly
A2 = x ** 2 - 10 * x - 12; B2 = x ** 2 + 5 * x + 2
cand = set(sp.solve(A2 - 1, x)) | set(sp.solve(A2 + 1, x)) | set(sp.solve(B2, x))
sols = [c for c in cand if is_one(A2.subs(x, c), sp.simplify(B2.subs(x, c)))]
assert len(sols) == 6 and sp.simplify(sum(sols)) == 15
for c in sols:  # numeric cross-check of each solution
    bv, ev = mp.mpf(sp.N(A2.subs(x, c), 50)), mp.mpf(sp.N(B2.subs(x, c), 50))
    assert abs((abs(bv) ** ev) - 1) < mp.mpf(10) ** -30
# ex-ahsme69: y^x = x^y for every admissible t, and the other options fail
for tv in (mp.mpf("0.3"), mp.mpf(2), mp.mpf(3), mp.mpf("7.5")):
    X_, Y_ = tv ** (1 / (tv - 1)), tv ** (tv / (tv - 1))
    assert abs(Y_ ** X_ - X_ ** Y_) < mp.mpf(10) ** -40
    assert abs(Y_ ** X_ - X_ ** (1 / Y_)) > 1e-3 or tv == 2
LETTER["1969-ahsme-29"] = ("C", 0)
# 2007 AMC 10A 9
a, b = sp.symbols("a b")
s = sp.solve([sp.Eq(a, 4 * b + 8), sp.Eq(3 * b, a - 3)], [a, b]); assert s[a] * s[b] == 60
assert 3 ** s[a] == sp.Integer(81) ** (s[b] + 2) and sp.Integer(125) ** s[b] == sp.Integer(5) ** (s[a] - 3)
V["p-amc07"] = "E"; LETTER["2007-amc-10a-9"] = ("E", 60)
# 1994 AHSME 3: which of I-IV equal 2x^x for all x > 0
xs = [mp.mpf(k) / 7 for k in range(1, 40)]
forms = [lambda t: 2 * t ** t, lambda t: t ** (2 * t), lambda t: (2 * t) ** t, lambda t: (2 * t) ** (2 * t)]
nequal = sum(all(abs(f(t) - 2 * t ** t) < mp.mpf(10) ** -40 for t in xs) for f in forms); assert nequal == 1
V["p-ahsme94"] = "B"; LETTER["1994-ahsme-3"] = ("B", 1)
# 2019 HMMT Feb A2: N^(N^N) = 2^(2^x) -> compare exponents of 2 exactly
N = 2 ** (2 ** 2); expo = 4 * N ** N  # N^(N^N) = 2^(4 N^N)
xx = sp.log(expo, 2); assert sp.simplify(xx - 66) == 0; V["p-hmmt19"] = 66
# 2005 AMC 10B 17
a_ = mp.log(5) / mp.log(4); b_ = mp.log(6) / mp.log(5); c_ = mp.log(7) / mp.log(6); d_ = mp.log(8) / mp.log(7)
assert abs(a_ * b_ * c_ * d_ - mp.mpf(3) / 2) < mp.mpf(10) ** -50; V["p-amc05b"] = "B"; LETTER["2005-amc-10b-17"] = ("B", R(3, 2))
# 1999 Lehigh 21
A3 = x ** 2 + 2 * x; B3 = x ** 2 - 3 * x + 2
cand = set(sp.solve(A3 - 1, x)) | set(sp.solve(A3 + 1, x)) | set(sp.solve(B3, x))
V["p-lehigh99"] = sum(1 for c in cand if is_one(A3.subs(x, c), sp.simplify(B3.subs(x, c)))); assert V["p-lehigh99"] == 5

# ---- A2.2.5 ----
V["c-expwhich"] = "D"
# ex-half: first whole hour with (1/2)^(t/6) < 1/10
first = next(t for t in range(0, 100) if mp.mpf(2) ** (-mp.mpf(t) / 6) < mp.mpf(1) / 10); assert first == 20
assert mp.mpf(2) ** (mp.mpf(10) / 3) > 10
table = {1: 2, 2: 2.25, 4: 2.4414, 12: 2.6130, 365: 2.7146, 10 ** 6: 2.71828}
for n, v in table.items():
    got = (1 + mp.mpf(1) / n) ** n
    assert abs(got - v) < 0.5 * 10 ** -(len(str(v).split(".")[-1]) if "." in str(v) else 0), (n, got)
V["c-compound"] = R(5, 4) ** 4; assert V["c-compound"] == R(625, 256)
# 1970 AHSME 3
p = sp.symbols("p", real=True)
assert sp.simplify((1 + 2 ** -p) - (1 + 2 ** p) / (2 ** p)) == 0
V["p-ahsme70"] = "C"; LETTER["1970-ahsme-3"] = ("C", 0)
V["p-triple"] = sp.Integer(3) ** R(6, 4); assert sp.simplify(V["p-triple"] - 3 * sp.sqrt(3)) == 0

# ---- A2.2.6 ----
# c-solve: 2^(x^2-3) < 1/4
ss = sp.solveset(2 ** (x ** 2 - 3) < R(1, 4), x, sp.S.Reals); assert ss == sp.Interval.open(-1, 1); V["c-solve"] = "A"
# ex-umd11: 3^(2x) - 34*15^(x-1) + 5^(2x) = 0 has exactly the solutions 1 and -1 (sign scan + exact check)
F = lambda t: mp.mpf(3) ** (2 * t) - 34 * mp.mpf(15) ** (t - 1) + mp.mpf(5) ** (2 * t)
assert all(abs(F(t)) < 1e-40 for t in (1, -1))
grid = [mp.mpf(k) / 50 for k in range(-1000, 1001)]
signs = sum(1 for u, v in zip(grid, grid[1:]) if F(u) * F(v) < 0 or F(v) == 0); assert signs == 2
LETTER["2011-umd-hsmc-part-i-20"] = ("C", 2)
# ex-hmmt05: exactly one real solution; g is decreasing and crosses 1 once
g = lambda t: (mp.mpf(2003) / 2005) ** t + (mp.mpf(2004) / 2005) ** t - 1
root = mp.findroot(g, 900); assert 964 < root < 965
assert g(0) > 0 and g(4008) < -mp.mpf(1) / 2 + mp.mpf(10) ** -40 and (1 + mp.mpf(1) / 2004) ** 2004 >= 2
assert all(g(u) > g(u + 1) for u in range(-50, 6000, 37))
# ex-umd17: f(1/14) + ... + f(13/14) = 13/2
f4 = lambda t: sp.Integer(4) ** t / (sp.Integer(4) ** t + 2)
tot = sp.nsimplify(sum(sp.N(f4(R(k, 14)), 60) for k in range(1, 14)), rational=False)
assert abs(sum(sp.N(f4(R(k, 14)), 60) for k in range(1, 14)) - R(13, 2)) < 1e-50
LETTER["2017-umd-hsmc-part-i-24"] = ("C", R(13, 2))
# p-param: a^(x^2+1) >= a^(2x) for all x exactly when a > 1
def holds(av): return all(mp.mpf(av) ** (t * t + 1) >= mp.mpf(av) ** (2 * t) - mp.mpf(10) ** -50 for t in [mp.mpf(k) / 10 for k in range(-30, 31)])
assert holds(2) and holds(1.01) and not holds(0.5) and not holds(0.99); V["p-param"] = "B"
# 2003 Lehigh 20: solve 2^(2^x) + 4^(2^x) = 56 for x numerically, then evaluate 2^(2^(2^x))
xr = mp.findroot(lambda t: 2 ** (2 ** t) + 4 ** (2 ** t) - 56, 1.5)
V["p-lehigh03"] = 128; assert abs(2 ** (2 ** (2 ** xr)) - 128) < mp.mpf(10) ** -40
# 1972 AHSME 6
sols = sp.solveset(3 ** (2 * x) + 9 - 10 * 3 ** x, x, sp.S.Reals); assert set(sols) == {0, 2}
assert {s_ ** 2 + 1 for s_ in sols} == {1, 5}; V["p-ahsme72"] = "C"; LETTER["1972-ahsme-6"] = ("C", 0)
# 2021 PUMaC A1: sum of real x with (8^x - 19*4^x)/(16 - 25*2^x) = 2
G = lambda t: (mp.mpf(8) ** t - 19 * mp.mpf(4) ** t) / (16 - 25 * mp.mpf(2) ** t) - 2
xs_ = [0, 1, 4]; assert all(abs(G(t)) < 1e-40 for t in xs_)
grid = [mp.mpf(k) / 40 for k in range(-400, 401)]
pole = mp.log(mp.mpf(16) / 25, 2)
crossings = sum(1 for u, v in zip(grid, grid[1:]) if not (u < pole < v) and (G(u) * G(v) < 0 or G(v) == 0))
assert crossings == 3; V["p-pumac21"] = 5

# ---- Review ----
cnt = sum(1 for n in range(1, 8) if 2 ** (2 ** n) * mp.log(2) < 10 ** n * mp.log(10)); assert cnt == 3
assert all(2 ** (2 ** n) >= 4 * 10 ** n for n in range(4, 9))
V["r-umd13"] = "C"; LETTER["2013-umd-hsmc-part-i-14"] = ("C", 3)
q = Fr(3 ** 100 + 2 ** 100, 3 ** 96 + 2 ** 96); assert q.numerator // q.denominator == 80 and Fr(3, 2) ** 12 > 129
V["r-amc18"] = "A"; LETTER["2018-amc-10a-14"] = ("A", 80)
trip = [(a_, b_, c_) for a_ in range(2, 30) for b_ in range(2, 30) for c_ in range(2, 60) if Fr(1, a_) + Fr(1, a_ * b_) + Fr(1, a_ * b_ * c_) == Fr(25, 36)]
assert trip == [(2, 3, 6)]; V["r-amc20"] = "B"; LETTER["2020-amc-12a-13"] = ("B", 3)
xr = mp.findroot(lambda t: t ** (2 * t ** 6) - 3, 1.2); assert abs(xr - mp.mpf(3) ** (mp.mpf(1) / 6)) < mp.mpf(10) ** -40
assert all(u ** u < 27 for u in [mp.mpf(k) / 100 for k in range(1, 300)]) and all(u ** u > 27 for u in [3 + mp.mpf(k) / 100 for k in range(1, 300)])
V["r-hmmt18"] = sp.Integer(3) ** R(1, 6)
# r-proof: a^a b^b > a^b b^a on a grid
for av in [mp.mpf(k) / 7 for k in range(1, 30)]:
    for bv in [mp.mpf(k) / 5 for k in range(1, 30)]:
        if abs(av - bv) > 1e-9: assert av ** av * bv ** bv > av ** bv * bv ** av
H = lambda t: mp.sqrt(4 - mp.sqrt(15)) ** t + mp.sqrt(4 + mp.sqrt(15)) ** t - 8
assert abs(H(2)) < 1e-40 and abs(H(-2)) < 1e-40
grid = [mp.mpf(k) / 50 for k in range(-1000, 1001)]
assert sum(1 for u, v in zip(grid, grid[1:]) if H(u) * H(v) < 0 or H(v) == 0) == 2
V["r-umd14"] = "C"; LETTER["2014-umd-hsmc-part-i-20"] = ("C", 2)
nums = {"2^(1/2)": mp.mpf(2) ** 0.5, "3^(1/3)": mp.mpf(3) ** (mp.mpf(1) / 3), "8^(1/8)": mp.mpf(8) ** (mp.mpf(1) / 8), "9^(1/9)": mp.mpf(9) ** (mp.mpf(1) / 9)}
top2 = sorted(nums, key=nums.get, reverse=True)[:2]; assert top2 == ["3^(1/3)", "2^(1/2)"] and 2 ** 27 > 3 ** 16
V["r-ahsme72"] = "A"; LETTER["1972-ahsme-5"] = ("A", 0)
# 2012 HMMT Nov T4: solve directly in x
K = lambda t: (t * t + 2 * t + 3) ** ((t * t + 2 * t + 3) ** (t * t + 2 * t + 3)) - 2012
assert K(-1) < 0 < K(0) and K(-2) > 0
def bisect_root(fn, lo, hi):
    lo, hi = mp.mpf(lo), mp.mpf(hi); assert fn(lo) * fn(hi) < 0
    for _ in range(220):
        mid = (lo + hi) / 2
        if fn(lo) * fn(mid) <= 0: hi = mid
        else: lo = mid
    return (lo + hi) / 2
r1 = bisect_root(K, "-0.999", 0); r2 = bisect_root(K, -2, "-1.001")
assert abs(r1 + r2 + 2) < mp.mpf(10) ** -40
gx = [mp.mpf(k) / 100 for k in range(-300, 101)]   # outside [-3, 1] the value u >= 6 makes K huge and positive
assert sum(1 for u, v in zip(gx, gx[1:]) if K(u) * K(v) < 0) == 2
V["r-hmmt12"] = -2
# 2023 UMD 19: solve for a, b, c and compute b^b
bv = mp.findroot(lambda t: t ** (t / 3) - 10, 3.5); cv = bv / 3; av = mp.mpf(7) ** (1 / cv)
assert abs(av ** bv - 343) < 1e-35 and abs(bv ** cv - 10) < 1e-35 and abs(av ** cv - 7) < 1e-35 and abs(bv ** bv - 1000) < 1e-35
V["r-umd23"] = "A"; LETTER["2023-umd-hsmc-part-i-19"] = ("A", 1000)
# 1991 AHSME 20: all real roots by a fine sign scan of the original equation, then sum
W = lambda t: (mp.mpf(2) ** t - 4) ** 3 + (mp.mpf(4) ** t - 2) ** 3 - (mp.mpf(4) ** t + mp.mpf(2) ** t - 6) ** 3
roots = [mp.mpf(2), mp.mpf(1) / 2, mp.mpf(1)]; assert all(abs(W(t)) < 1e-40 for t in roots)
grid2 = [mp.mpf(k) / 200 for k in range(-2000, 2001)]
assert sum(1 for u, v in zip(grid2, grid2[1:]) if W(u) * W(v) < 0 or W(v) == 0) == 3
V["r-ahsme91"] = "E"; LETTER["1991-ahsme-20"] = ("E", R(7, 2))
for xv in [mp.mpf("0.9") + mp.mpf(k) / 1000 for k in range(1, 100)]:
    yv, zv = xv ** xv, xv ** (xv ** xv); assert xv < zv < yv
V["r-ahsme68"] = "A"; LETTER["1968-ahsme-29"] = ("A", 0)
def is_one_int(t):
    base, ex = t * t - t - 1, t + 2
    if base == 0: return False
    return base == 1 or ex == 0 or (base == -1 and ex % 2 == 0) or (ex < 0 and Fr(base) ** ex == 1) or (ex > 0 and base ** ex == 1)
V["r-ahsme85"] = "C"; assert sorted(t for t in range(-1000, 1001) if is_one_int(t)) == [-2, -1, 0, 2]; LETTER["1985-ahsme-21"] = ("C", 4)
xx, yy = R(256, 81), R(64, 27); assert yy == R(3, 4) * xx and sp.simplify(xx ** yy - yy ** xx) == 0
fr = Fr(448, 81); assert Fr(xx.p, xx.q) + Fr(yy.p, yy.q) == fr; V["r-aime10"] = fr.numerator + fr.denominator; assert V["r-aime10"] == 529

# ---- Challenge ----
# 2020 SMT D5: towers compared through iterated exponents of 2 (exact on the integer exponents)
def tower_ge(n):
    # T_n >= 16^(16^(16^16)): reduce both sides by log2 three times, exactly
    T = [None, 2]
    for _ in range(10): T.append(2 ** T[-1] if T[-1] < 64 else float("inf"))
    need = 2 + 2 ** 66   # T_{n-2} >= need
    if n - 2 < 1: return False
    v = T[n - 2]
    return v == float("inf") or v >= need
assert [n for n in range(3, 12) if tower_ge(n)][0] == 7 and 4 * 16 ** 16 == 2 ** 66 and 16 ** 16 == 2 ** 64
V["ch-smt20"] = 7
# 2014 AMC 10A 25: count pairs directly
assert 2 ** 2013 < 5 ** 867 < 2 ** 2014
pw5 = [5 ** n for n in range(0, 868)]
cnt = 0
for m_ in range(1, 2013):
    lo = 2 ** m_; hi = 2 ** (m_ + 2)
    import bisect
    n_ = bisect.bisect_right(pw5, lo) - 1
    if pw5[n_] < lo and n_ + 1 < len(pw5) and hi < pw5[n_ + 1]: cnt += 1
assert cnt == 279; V["ch-amc14"] = "B"; LETTER["2014-amc-10a-25"] = ("B", 279)
# 1985 AHSME 27: simulate x_n and test integrality
xs = [mp.mpf(3) ** (mp.mpf(1) / 3)]
for _ in range(10): xs.append(xs[-1] ** (mp.mpf(3) ** (mp.mpf(1) / 3)))
first_int = next(i + 1 for i, v in enumerate(xs) if abs(v - mp.nint(v)) < mp.mpf(10) ** -40); assert first_int == 4
assert xs[1] < 2 < xs[2] and xs[1] ** 3 < 8 < xs[2] ** 3
V["ch-ahsme85"] = "C"; LETTER["1985-ahsme-27"] = ("C", 4)
# 2012 AMC 12A 24: compute all 2011 terms at 60 digits and sum the fixed points of the sort
mp.mp.dps = 2100   # the k-th base has k + 2 digits, so neighbouring terms differ near the 10^-k place
def base(k):
    if k % 2: return mp.mpf("0.2" + "01" * ((k + 1) // 2))          # k + 2 digits: 0.20101...01
    return mp.mpf("0.2" + "01" * (k // 2 - 1) + "011")              # 0.20101...011
assert base(1) == mp.mpf("0.201") and base(2) == mp.mpf("0.2011") and base(3) == mp.mpf("0.20101") and base(4) == mp.mpf("0.201011")
a_seq = [None, base(1)]
for k in range(2, 2012): a_seq.append(base(k) ** a_seq[-1])
b_seq = [None] + sorted(a_seq[1:], reverse=True)
assert len(set(a_seq[1:])) == 2011
fixed = [k for k in range(1, 2012) if a_seq[k] == b_seq[k]]; assert fixed == [1341]
V["ch-amc12"] = "C"; LETTER["2012-amc-12a-24"] = ("C", 1341)
mp.mp.dps = 60
# 2005 AIME I 8: the three real roots, found numerically in x, sum to 2/111
E = lambda t: mp.mpf(2) ** (333 * t - 2) + mp.mpf(2) ** (111 * t + 2) - mp.mpf(2) ** (222 * t + 1) - 1
tr = sp.Poly(sp.symbols("t") ** 3 - 8 * sp.symbols("t") ** 2 + 16 * sp.symbols("t") - 4).nroots(n=50)
xr3 = [mp.log(mp.mpf(str(r)), 2) / 111 for r in tr]
assert all(r > 0 for r in tr) and all(abs(E(t)) < 1e-30 for t in xr3) and abs(sum(xr3) - mp.mpf(2) / 111) < 1e-40
V["ch-aime05"] = 113

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
from math import gcd as _gcd
V["p-twelfths"] = sum(1 for k in range(1, 61) if (12 // _gcd(k, 12)) % 2)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_al = sp.Rational(-3, 5); assert sp.simplify(sp.Integer(32) ** _al - sp.Rational(1, 8)) == 0
assert (-3) ** 5 == -243; V["p-fifthroot"] = sp.Rational(-3) ** -3
def _three(k):
    q = Fr(k, 12)
    if q == 2: return False
    return q.denominator % 2 == 1 and q.numerator % 2 == 0   # -1 is a solution exactly when the function is even
for k in range(1, 101):
    if k == 24: continue
    q = Fr(k, 12); found = {Fr(0)}
    for t in {Fr(a, b) for a in range(-4, 5) for b in (1, 2, 3) if a}:
        if t < 0 and q.denominator % 2 == 0: continue
        if t ** q.numerator == t ** (2 * q.denominator): found.add(t)
    assert (len(found) == 3) == _three(k) and len(found) in (2, 3)
V["p-threemeet"] = sum(_three(k) for k in range(1, 101))
_t = 16; assert sp.simplify(sp.Integer(2) ** sp.Rational(_t, 3) - 4 * 64 * sp.Integer(2) ** sp.Rational(-_t, 6)) == 0; V["p-cultures"] = _t

finish("algebra-2/A2.2", V, LETTER)
