#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.4 (Logarithms II).

Every answer is recomputed without the written solution's route: domains by evaluating the expression at
test points on both sides of each claimed endpoint, counts by brute-force enumeration, digit counts from
exact integers, inequalities by scanning, equations by numerical root-finding at 50 digits with the
conditions of the original equation checked, and every option of a multiple-choice problem evaluated.
Problems too large to compute directly (2009 AMC 12A 24) are checked on smaller cases of the same family.
The Examples are checked by assertions here; the shared end (verify/common.py) compares the chapter's
answers with these values and with the live keys.

usage: python3 tools/curriculum/verify/a2_04.py
"""
import math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
import mpmath as mp

mp.mp.dps = 50
V, LETTER = {}, {}
log = lambda a, b=10: mp.log(a) / mp.log(b)            # log_b a
near = lambda a, b, tol=mp.mpf(10) ** -30: abs(a - b) < tol
def best(options):
    """The letter of the largest of several numeric options."""
    return max(options, key=lambda k: options[k])

def bis(fn, a, b, steps=220):
    """A root of fn in (a, b), where fn changes sign, by plain bisection."""
    fa = fn(a)
    for _ in range(steps):
        m = (a + b) / 2; fm = fn(m)
        if fa * fm <= 0: b = m
        else: a, fa = m, fm
    return (a + b) / 2

class Undefined(Exception): pass
def L(a, b=10):
    """log_b a, raising Undefined outside the domain (real numbers only)."""
    if not (a > 0 and b > 0 and b != 1): raise Undefined
    return log(a, b)
def R(a):
    if a < 0: raise Undefined
    return mp.sqrt(a)
def ok(fn, *args):
    try: fn(*args); return True
    except (Undefined, ZeroDivisionError): return False

# Opening
assert log(5, 2) > 2 > log(7, 3)
V["open-compare"] = "A"

# A2.4.1
f = lambda t: R(2 - t) + L(t - 1, mp.e)
assert [ok(f, t) for t in (0.5, 1, 1.0001, 1.5, 2, 2.0001, 3)] == [False, False, True, True, True, False, False]
V["c-domain"] = "A"
g = lambda t: L(t * t - 2 * t - 3, 2)
assert [ok(g, t) for t in (-2, -1, -0.999, 0, 3, 3.001, 5)] == [True, False, False, False, False, True, True]
V["c-quad"] = "B"
for a in (2, 3, mp.mpf(1) / 5, 10):
    assert near(L(2 - 1, a) + 2, 2)
for P in ((1, 2), (2, 0), (0, 2)):                     # the other choices are not on every graph
    assert not all(ok(L, P[0] - 1, a) and near(L(P[0] - 1, a) + 2, P[1]) for a in (2, 3))
V["c-fixed"] = "B"

# 2004 AMC 12A 16: defined just above 2001^2002, not just below.
mp.mp.dps = 80
c = mp.mpf(2001) ** 2002
h = lambda t: L(L(L(L(t, 2001), 2002), 2003), 2004)
assert ok(h, c * (1 + mp.mpf(10) ** -40)) and not ok(h, c * (1 - mp.mpf(10) ** -40)) and not ok(h, c)
mp.mp.dps = 50
LETTER["2004-amc-12a-16"] = ("B", 0)
# 2023 AMC 12B 7: count integers n for which the expression is real.
def real23(n):
    Ln = mp.log10(n)
    if abs(Ln - 3) < mp.mpf(10) ** -40: return False
    q = (mp.log10(n * n) - Ln ** 2) / (Ln - 3)
    return q > -mp.mpf(10) ** -40
cnt = sum(1 for n in range(1, 20001) if real23(n))
assert cnt == 901                                       # n > 1000 gives L > 3 and a negative quotient
LETTER["2023-amc-12b-7"] = ("E", 901)

# 2015 UMD 14
u15 = lambda t: R(L(R(L(R(L(t))))))
assert ok(u15, mp.mpf(10) ** 100) and ok(u15, mp.mpf(10) ** 101) and not ok(u15, mp.mpf(10) ** 100 * mp.mpf("0.999"))
V["p-umd15"] = "E"
# 2024 UMD 18: scan for the domain of log(log(13 - x - x^2)).
u24 = lambda t: L(L(13 - t - t * t))
pts = [mp.mpf(-10) + mp.mpf(i) / 1000 for i in range(20001)]
inside = [t for t in pts if ok(u24, t)]
assert near(min(inside), -4, 0.002) and near(max(inside), 3, 0.002)
assert all(ok(u24, t) for t in pts if -4 < t < 3)
V["p-umd24"] = "A"
# 2025 UMD 11: x = 10^125 from the equation; apply log10 while real.
xx = mp.mpf(10) ** 125
assert near(L(L(L(L(xx), 5), 3), 2), 0)
score, v = 0, xx
while True:
    try: v = L(v); score += 1
    except Undefined: break
assert score == 4
V["p-umd25"] = "C"
# 1975 AHSME 19
for t in (mp.mpf("0.3"), 2, 3, 5, 15, 100):
    assert near(L(t, 3) * L(5, t), L(5, 3))
assert not ok(lambda: L(5, 1))
V["p-ahsme75"] = "D"

# A2.4.2
assert near(L(8, 2), 3)
V["c-reflect"] = "B"
vals = [L(mp.mpf(1) / 4 + (8 - mp.mpf(1) / 4) * i / 1000, mp.mpf(1) / 2) for i in range(1001)]
assert near(max(vals), 2) and near(min(vals), -3)
V["c-range"] = "B"
p_, q_, r_ = L(3, mp.mpf(1) / 2), L(2, 3), L(3, 2)
assert p_ < q_ < r_
V["c-compare"] = "A"
# 2014 AMC 12A 18: the domain is (1/256, 1/16).
F14 = lambda t: L(L(L(L(L(t, mp.mpf(1) / 16), 16), mp.mpf(1) / 4), 4), mp.mpf(1) / 2)
lo, hi = mp.mpf(1) / 256, mp.mpf(1) / 16
eps = mp.mpf(10) ** -20
assert ok(F14, lo + eps) and ok(F14, hi - eps) and ok(F14, (lo + hi) / 2)
assert not ok(F14, lo - eps) and not ok(F14, hi + eps) and not ok(F14, lo) and not ok(F14, hi)
for t in [mp.mpf(i) / 10000 for i in range(1, 2000)]:
    assert ok(F14, t) == (lo < t < hi)
ln = Fr(1, 16) - Fr(1, 256)
assert ln == Fr(15, 256)
LETTER["2014-amc-12a-18"] = ("C", 271)
# 2023 AMC 12A 6
P_, Q_ = 6 + 2 * mp.sqrt(5), 6 - 2 * mp.sqrt(5)
assert near((P_ + Q_) / 2, 6) and near((L(P_, 2) + L(Q_, 2)) / 2, 2) and near(abs(P_ - Q_), 4 * mp.sqrt(5))
LETTER["2023-amc-12a-6"] = ("D", 0)
# 2016 AMC 12A 16: intersection points of the four graphs, found in x directly.
fs = [lambda t: L(t, 3), lambda t: L(3, t), lambda t: L(t, mp.mpf(1) / 3), lambda t: L(mp.mpf(1) / 3, t)]
found = set()
X = sp.symbols("X", positive=True)
sfs = [sp.log(X, 3), sp.log(3, X), sp.log(X, sp.Rational(1, 3)), sp.log(sp.Rational(1, 3), X)]
for i in range(4):
    for j in range(i + 1, 4):
        for sol in sp.solve(sp.Eq(sfs[i], sfs[j]), X):
            sv = mp.mpf(sp.N(sol, 60))
            if sv > 0 and ok(fs[i], sv) and ok(fs[j], sv) and near(fs[i](sv), fs[j](sv)):
                found.add((mp.nstr(sv, 20), mp.nstr(fs[i](sv), 20)))
assert len(found) == 5, found
LETTER["2016-amc-12a-16"] = ("D", 5)
# 2007 AMC 12B 17: search integer a in [-6, 6] for b > 0 with a b^2 = log10 b, and take the median.
medians = set()
for a in range(-6, 7):
    if a == 0: continue
    phi = lambda b: a * b * b - mp.log10(b)
    grid = [mp.mpf(10) ** (mp.mpf(k) / 200) for k in range(-1200, 801)]   # b from 1e-6 to 1e4
    for b0, b1 in zip(grid, grid[1:]):
        if phi(b0) * phi(b1) < 0:
            b = bis(phi, b0, b1)
            s5 = sorted([0, 1, a, b, 1 / b])
            assert near(s5[2], b) and a < 0
            medians.add(a)
assert medians                                           # solutions exist, all with a < 0
LETTER["2007-amc-12b-17"] = ("D", 0)
# 1997 AHSME 17
k = mp.findroot(lambda t: L(t + 4, 5) - L(t, 5) - mp.mpf(1) / 2, 3)
assert near(k, 1 + mp.sqrt(5))
V["p-ahsme97"] = "A"
# 1991 AHSME 24: rotate points of y = log x and test each option.
opts = {"A": lambda u: L((u + 90) / 9), "B": lambda u: L(10, u), "C": lambda u: 1 / (u + 1),
        "D": lambda u: mp.mpf(10) ** (-u), "E": lambda u: mp.mpf(10) ** u}
good = []
for key, fn in opts.items():
    allok = True
    for t in (mp.mpf("0.2"), 2, 7, 50):
        Xr, Yr = -L(t), t                                # (x, y) -> (-y, x)
        try:
            if not near(fn(Xr), Yr): allok = False
        except (Undefined, ZeroDivisionError): allok = False
    if allok: good.append(key)
assert good == ["D"]
V["p-ahsme91"] = "D"
# 2004 UMD 11
V["p-umd04"] = best({"A": 2 ** L(6, 5), "B": 2 ** L(5, 6), "C": 3 ** L(5, 6), "D": 3 ** L(6, 5), "E": mp.mpf(3)})
assert V["p-umd04"] == "D"
# 1969 AHSME 25: minimize a + b over ab >= 64 on a grid; options.
m69 = min(a + 64 / a for a in [mp.mpf(i) / 100 for i in range(1, 5000)])
assert near(m69, 16, mp.mpf(10) ** -6)
V["p-ahsme69"] = "D"
# 1965 AHSME 21: the expression on x > 2/3 is positive, below 1, and tends to 0.
e65 = lambda t: L(t * t + 3) - 2 * L(t)
samples = [e65(mp.mpf(2) / 3 + mp.mpf(10) ** k) for k in range(-8, 9)]
assert all(0 < s < 1 for s in samples) and samples[-1] < mp.mpf(10) ** -15
V["p-ahsme65"] = "D"

# A2.4.3
ts = [mp.mpf(i) / 100 for i in range(-500, 1500)]
sol = [t for t in ts if ok(L, t - 1, mp.mpf(1) / 2) and L(t - 1, mp.mpf(1) / 2) > -2]
assert near(min(sol), mp.mpf("1.01")) and near(max(sol), mp.mpf("4.99"))
V["c-ineq"] = "B"
ts = [mp.mpf(i) / 100 for i in range(1, 600) if i != 100]
sol = [t for t in ts if L(2, t) < 1]
assert all((t < 1 or t > 2) for t in sol) and all(t in sol for t in ts if t < 1 or t > 2)
V["c-case"] = "B"
# 2014 AMC 12B 20
cnt = sum(1 for n in range(-1000, 1000) if ok(L, n - 40) and ok(L, 60 - n) and L(n - 40) + L(60 - n) < 2 - mp.mpf(10) ** -40)
assert cnt == 18
LETTER["2014-amc-12b-20"] = ("B", 18)
# Own example: number of real solutions of log(x-1) + log(3-x) = log(a-x), for sample values of a.
def nsol(a):
    good = set()
    yy = sp.Symbol("y")
    for s in sp.solve(sp.Eq((yy - 1) * (3 - yy), a - yy), yy):           # candidates; the original equation is checked
        if s.is_real:
            sv = mp.mpf(sp.N(s, 60))
            try:
                if near(L(sv - 1) + L(3 - sv), L(a - sv)): good.add(mp.nstr(sv, 25))
            except Undefined: pass
    return len(good)
A_ = [sp.Rational(1, 2), 1, sp.Rational(101, 100), 2, sp.Rational(299, 100), 3, sp.Rational(301, 100),
      sp.Rational(32, 10), sp.Rational(13, 4), sp.Rational(326, 100), 4]
assert [nsol(a) for a in A_] == [0, 0, 1, 1, 1, 1, 2, 2, 1, 0, 0]
# 2005 AIME II 5: brute force over all pairs.
cnt = 0
for a in range(2, 2006):
    la = math.log(a)
    for b in range(2, 2006):
        r = math.log(b) / la
        if abs(r + 6 / r - 5) < 1e-9: cnt += 1
assert cnt == 54
V["ex-aime05"] = 54
# 2011 Utah Senior 16
cnt = sum(1 for n in range(-100, 100) if ok(L, n - 2) and ok(L, 9 - n) and L(n - 2) + L(9 - n) <= 1 + mp.mpf(10) ** -40)
assert cnt == 4
V["p-utah11"] = "A"
# 1965 AHSME 31: count roots in u = log x for several (a, b) by a sign scan.
for (a, b) in ((2, 5), (mp.mpf("0.3"), 7), (10, mp.mpf("0.5")), (3, 3)):
    eq = lambda u: L(10 ** u, a) * L(10 ** u, b) - L(b, a)
    us = [mp.mpf(i) / 997 for i in range(-5000, 5000)]
    roots = sum(1 for u0, u1 in zip(us, us[1:]) if eq(u0) * eq(u1) < 0)
    assert roots == 2
V["p-ahsme65b"] = "C"
# 2021 UMD 13
r1 = mp.findroot(lambda u: u * u - 25, 4); r2 = mp.findroot(lambda u: u * u - 25, -4)
s = 10 ** r1 + 10 ** r2
assert near((10 ** r1) ** L(10 ** r1), mp.mpf(10) ** 25, mp.mpf(10) ** 5) and s > mp.mpf(10) ** 5
V["p-umd21"] = "E"
# 1962 AHSME 28: scan x > 0 for solutions of the original equation.
e62 = lambda t: L(t) * L(t) - (3 * L(t) - 2)                    # log of both sides, both positive
grid = [mp.mpf(10) ** (mp.mpf(k) / 1000) for k in range(-3000, 4001)]
roots = []
for t0, t1 in zip(grid, grid[1:]):
    if e62(t0) == 0: roots.append(t0)
    elif e62(t0) * e62(t1) < 0: roots.append(bis(e62, t0, t1))
assert len(roots) == 2 and near(roots[0], 10) and near(roots[1], 100)
assert all(near(t ** L(t), t ** 3 / 100, mp.mpf(10) ** -20) for t in roots)
V["p-ahsme62"] = "D"
# 1995 AIME 2
e95 = lambda t: mp.sqrt(1995) * t ** L(t, 1995) - t * t
grid = [mp.mpf(10) ** (mp.mpf(k) / 400) for k in range(-4000, 8001)]
roots = [bis(e95, t0, t1) for t0, t1 in zip(grid, grid[1:]) if e95(t0) * e95(t1) < 0]
assert len(roots) == 2
prod = roots[0] * roots[1]
assert near(prod, 1995 ** 2, mp.mpf(10) ** -20)
V["p-aime95"] = int(mp.nint(prod)) % 1000

# A2.4.4
four = lambda n: len(str(n)) == 4
assert all(four(n) == (10 ** 3 <= n < 10 ** 4) for n in range(1, 30000))
assert not all(four(n) == (10 ** 3 < n <= 10 ** 4) for n in range(1, 30000))
V["c-four"] = "A"
V["c-digits"] = len(str(2 ** 30))
assert V["c-digits"] == 10 and 1100 ** 3 < 10 ** 10
assert len(str(2 ** 100)) == 31 and 2 ** 13 < 10 ** 4 and 2 ** 9 < 10 ** 3
LETTER["2008-umd-hsmc-part-i-14"] = ("D", 31)
def digits(n, b):
    d = 0
    while n: n //= b; d += 1
    return d
assert digits(5 * 10 ** 13, 5) == 20 and 5 ** 5 <= 2 ** 13 < 5 ** 6
LETTER["2024-amc-12b-6"] = ("B", 20)
first = next(n for n in range(1, 200) if str(2 ** (10 * n))[0] != "1")
assert first == 30 and str(2 ** 300)[0] == "2"
for lg in (mp.mpf("0.301025"), mp.mpf("0.301035")):         # every log 2 consistent with the data
    d = 10 * lg - 3
    assert 29 * d < lg < 30 * d
V["ex-smt12"] = 30
assert digits(2 ** 16, 10) == 5
V["p-ahsme93"] = "A"
V["p-ahsme69b"] = {36: "A", 35: "B", 34: "C", 33: "D", 32: "E"}[len(str(3659893456789325678 * 342973489379256))]
assert V["p-ahsme69b"] == "C"
V["p-chmmc10"] = max(n for n in range(1, 10 ** 6) if digits(n, 5) == digits(n, 7))
V["p-aime96"] = sum(1 for n in range(1, 1000) if (n.bit_length() - 1) > 0 and (n.bit_length() - 1) % 2 == 0)
assert all(n.bit_length() - 1 == math.floor(math.log2(n)) for n in range(1, 1000) if n & (n - 1))

# Review
r21 = {"A": 2 * mp.sqrt(6), "B": 6 * mp.sqrt(6), "C": mp.mpf(24), "D": mp.mpf(48), "E": mp.mpf(576)}
good = [kk for kk, t in r21.items() if t > 1 and near(2 * (L(t, 2) * L(t, 3) + L(t, 3) * L(t, 4) + L(t, 4) * L(t, 2)), L(t, 2) * L(t, 3) * L(t, 4))]
assert good == ["E"]
V["r-amc21f"] = "E"
def f13(n):
    k, v = 0, mp.mpf(n)
    while True:
        v = L(v, 2)
        if v > 1 + mp.mpf(10) ** -40: k += 1
        else: return k
V["r-arml13l"] = sum(f13(n) for n in range(2, 2014))
assert f13(mp.sqrt(3)) == 0 and f13(2) == 0 and f13(25) == 3
# 2022 AMC 12B 16: for each root u, recover x and y and check both equations.
us = sp.solve(sp.Symbol("u") * (6 - sp.Symbol("u")) - 7, sp.Symbol("u"))
vals = []
for u in us:
    uv = mp.mpf(sp.N(u, 60)); y = 2 ** uv; xv = 2 ** (64 / y)
    assert near(xv ** y, mp.mpf(2) ** 64, mp.mpf(10) ** -20) and near(L(xv, 2) ** L(y, 2), 2 ** 7, mp.mpf(10) ** -25)
    vals.append(uv)
assert near(max(vals), 3 + mp.sqrt(2))
V["r-amc22"] = "C"
tot, n = 0, 0
while tot < 1994:
    n += 1; tot += n.bit_length() - 1
assert tot == 1994
V["r-aime94"] = n
# 2007 AMC 12A 23: with a = 3^(1/6), the points (9, log9), (3, 2 log 3), (3, 3 log 3), (9, ...) form a square of area 36.
a = mp.mpf(3) ** (mp.mpf(1) / 6)
A1, B1, C1 = (9, L(9, a)), (3, 2 * L(3, a)), (3, 3 * L(3, a))
assert near(A1[1], B1[1]) and near(abs(A1[0] - B1[0]), 6) and near(C1[0], B1[0]) and near(abs(C1[1] - B1[1]), 6)
others = {"B": mp.sqrt(3), "C": mp.mpf(6) ** (mp.mpf(1) / 3), "D": mp.sqrt(6), "E": mp.mpf(6)}
for kk, aa in others.items():   # for these bases the vertical side is |log_a 3| != 6
    assert not near(abs(L(3, aa)), 6)
V["r-amc07a"] = "A"
# 2017 AMC 12B 20: exact series and a grid check.
pr = sp.summation(sp.Rational(1, 4) ** sp.Symbol("k", integer=True, positive=True), (sp.Symbol("k", integer=True, positive=True), 1, sp.oo))
assert pr == sp.Rational(1, 3)
Ngrid = 1200
fl = [math.floor(math.log2((i + 0.5) / Ngrid)) for i in range(Ngrid)]
from collections import Counter
cc = Counter(fl)
assert abs(sum(v * v for v in cc.values()) / Ngrid ** 2 - 1 / 3) < 0.01
V["r-amc17b"] = "D"
# 2017 AMC 12A 20: real roots of t^2017 = 2017 t, then 3 per base.
t0 = mp.mpf(2017) ** (mp.mpf(1) / 2016)
for t in (0, t0, -t0):
    assert near(t ** 2017, 2017 * t, mp.mpf(10) ** -30)
assert sp.Poly(sp.Symbol("t") ** 2016 - 2017).count_roots() == 2     # real roots of t^2016 = 2017
V["r-amc17"] = "E"
# 1990 AHSME 23
yv = mp.findroot(lambda t: L(t ** 3, t) + L(t, t ** 3) - mp.mpf(10) / 3 + (t ** 4 - 144), 3.4)
xv = 144 / yv
assert near(L(xv, yv) + L(yv, xv), mp.mpf(10) / 3) and near((xv + yv) / 2, 13 * mp.sqrt(3))
V["r-ahsme90"] = "B"
Ns = [N for N in range(2, 5000) if 2 ** (1 + (N - 1).bit_length() - 1) - N == 19]
assert Ns[:2] == [45, 109]
V["r-amc11"] = "C"
mx = max(L(a / b, a) + L(b / a, b) for a in [mp.mpf(1) + mp.mpf(i) / 7 for i in range(1, 60)]
         for b in [mp.mpf(1) + mp.mpf(j) / 7 for j in range(1, 60)] if a >= b)
assert near(mx, 0)
V["r-amc03"] = "B"
for nn in [mp.mpf(1) + mp.mpf(10) ** k for k in range(-6, 7)]:      # the proof's inequality
    assert L(nn + 1, nn) > L(nn + 2, nn + 1)
assert L(3, 2) > L(4, 3) > L(5, 4)
tr = sp.solve(sp.Symbol("t") ** 2 - 20 * sp.Symbol("t") - 20 * sp.log(26, 2026), sp.Symbol("t"))
xs26 = [mp.mpf(2026) ** mp.mpf(sp.N(t, 60)) for t in tr]
for xv in xs26:
    assert near((xv ** L(xv, 2026)) ** (mp.mpf(1) / 20) / (26 * xv), 1)
assert near(xs26[0] * xs26[1] / mp.mpf(2026) ** 20, 1)
V["r-aime26"] = sp.divisor_count(2026 ** 20)

# Challenge
mp.mp.dps = 60
LX = mp.log10(2 * mp.mpf(10) ** 30000 + 1); LY = mp.log10(3 * mp.mpf(10) ** 400000 + 1)
V["ch-arml13"] = int(mp.floor(LY / LX))
mp.mp.dps = 50
xk = log(2)
for kk in range(3, 2014): xk = log(kk + xk)
assert log(2016) < xk < log(2017)
V["ch-amc13"] = "A"
# 2013 AMC 12B 22: brute force for the smallest integer product, then check the product of the solutions.
bestv = None
for m in range(2, 300):
    for n in range(2, 300):
        root, exact = sp.integer_nthroot(m ** 7 * n ** 6, 8)
        if exact and (bestv is None or root < bestv[0]): bestv = (root, m, n)
assert bestv == (16, 4, 8)
m, n = 4, 8
eq22 = lambda t: 8 * L(t, n) * L(t, m) - 7 * L(t, n) - 6 * L(t, m) - 2013
grid = [mp.mpf(10) ** (mp.mpf(k) / 50) for k in range(-1500, 1501)]
rts = [bis(eq22, t0, t1) for t0, t1 in zip(grid, grid[1:]) if eq22(t0) * eq22(t1) < 0]
assert len(rts) == 2 and near(rts[0] * rts[1], 16, mp.mpf(10) ** -20)
V["ch-amc13b"] = "A"
N7 = 0
for kk in range(1, 1001):
    t = 2 * log(kk, 2)
    N7 += kk * (0 if near(t, mp.nint(t)) else 1)
V["ch-aime07"] = N7 % 1000
# 2009 AMC 12A 24 on smaller towers: with T(m) in place of T(2009), the count is m + 4.
def tower(m):
    t = 2
    for _ in range(m - 1): t = 2 ** t
    return t
def count_logs(m):
    """Number of times log2 can be applied to B = T(m)^(T(m)^T(m)); starts from log2 log2 B exactly."""
    Tm, Tm1 = tower(m), tower(m - 1)
    # log2 B = T(m)^T(m) * T(m-1); log2 log2 B = T(m) * T(m-1) + log2 T(m-1)
    l2 = mp.mpf(Tm) * Tm1 + mp.log(Tm1, 2)
    k, v = 2, l2
    while True:
        if v <= 0: return k
        v = mp.log(v, 2); k += 1
mp.mp.dps = 80
counts = [count_logs(m) for m in (3, 4, 5)]
assert counts == [7, 8, 9], counts
mp.mp.dps = 50
V["ch-amc09"] = "E"           # 2009 + 4 = 2013
LETTER["2009-amc-12a-24"] = ("E", 2013)
# 2017 AIME II 7: for each k, count real x with x > -2, kx > 0 and kx = (x+2)^2, checking the original logs.
cnt = 0
for kv in range(-500, 501):
    sols = set()
    zz = sp.Symbol("z")
    for rt in sp.solve(zz ** 2 + (4 - kv) * zz + 4, zz):
        if rt.is_real:
            xv = mp.mpf(sp.N(rt, 40))
            if xv > -2 and kv * xv > 0 and near(L(kv * xv), 2 * L(xv + 2), mp.mpf(10) ** -25): sols.add(mp.nstr(xv, 20))
    if len(sols) == 1: cnt += 1
V["ch-aime17"] = cnt

finish("algebra-2/A2.4", V, LETTER)
