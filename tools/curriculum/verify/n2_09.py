#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.9 (Rational Approximation, Continued Fractions and
Pell Equations).

Every answer is recomputed by direct search with exact arithmetic (fractions, integer square roots,
sympy for the radicals), never from the chapter's method. The theorems (mediant and neighbors, the
two finite expansions, the convergent recurrences and determinant, the alternating error bounds, the
quoted best-approximation and Legendre statements, and the quoted Pell theorem on the period) are
checked on many cases. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_09.py
"""
import math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp
import mpmath as mm
mm.mp.dps = 80

V, LETTER = {}, {}
def issq(n): return n >= 0 and math.isqrt(n) ** 2 == n
def cf_rat(x):            # Euclidean algorithm
    x, out = Fr(x), []
    while True:
        a = math.floor(x); out.append(a)
        if x == a: return out
        x = 1 / (x - a)
def val(terms):
    x = Fr(terms[-1])
    for a in reversed(terms[:-1]): x = a + 1 / x
    return x
def convergents(terms):
    p2, p1, q2, q1, out = 0, 1, 1, 0, []
    for a in terms:
        p2, p1, q2, q1 = p1, a * p1 + p2, q1, a * q1 + q2; out.append((p1, q1))
    return out
def cf_sqrt(D, n):        # exact expansion of sqrt(D) by the (m, d, a) recurrence
    a0 = math.isqrt(D); m, d, a, out = 0, 1, a0, [a0]
    while len(out) < n:
        m = d * a - m; d = (D - m * m) // d; a = (a0 + m) // d; out.append(a)
    return out
def period(D):
    t = cf_sqrt(D, 400); a0 = t[0]
    for r in range(1, 200):
        if t[1:1 + 3 * r] == (t[1:1 + r] * 3) and t[r] == 2 * a0: return r
def less_sqrt(p, q, D):   # p/q < sqrt(D) exactly (q > 0)
    return p < 0 or p * p < D * q * q
def closer(p1, q1, p2, q2, D):   # is p1/q1 strictly closer to sqrt(D) than p2/q2? (exact, sympy)
    s = sp.sqrt(D); return sp.Abs(sp.Rational(p1, q1) - s) < sp.Abs(sp.Rational(p2, q2) - s)

# ---------- theorems ----------
for b in range(1, 13):                    # mediant and neighbors
    for d in range(1, 13):
        for a in range(0, 2 * b):
            for c in range(0, 2 * d):
                if Fr(a, b) >= Fr(c, d): continue
                m = Fr(a + c, b + d); assert Fr(a, b) < m < Fr(c, d)
                if b * c - a * d == 1:
                    qs = [q for q in range(1, b + d + 3) for p in range(0, 3 * q) if Fr(a, b) < Fr(p, q) < Fr(c, d)]
                    assert min(qs) == b + d and {Fr(p, b + d) for p in range(3 * (b + d)) if Fr(a, b) < Fr(p, b + d) < Fr(c, d)} == {m}
                    assert b * (a + c) - a * (b + d) == 1 and (b + d) * c - (a + c) * d == 1
for x in [Fr(u, v) for v in range(1, 60) for u in range(-30, 150)]:   # two finite expansions
    t = cf_rat(x); assert val(t) == x and (len(t) == 1 or t[-1] >= 2)
    if len(t) > 1 or True:
        alt = t[:-1] + [t[-1] - 1, 1]
        if len(t) == 1 or t[-1] >= 2: assert val(alt) == x
    pk = convergents(t)
    assert pk[-1] == (x.numerator, x.denominator)
    for k in range(len(pk)):
        prev = pk[k - 1] if k else (1, 0)
        assert pk[k][0] * prev[1] - prev[0] * pk[k][1] == (-1) ** (k - 1) and Fr(*pk[k]) == val(t[:k + 1])
def all_expansions(x, n, top=12):          # brute force: every [a0; a1..an] with 1 <= ai <= top equal to x
    out = []
    def rec(pref, rem):
        if rem == 0:
            if val(pref) == x: out.append(tuple(pref))
            return
        for a in range(1, top + 1): rec(pref + [a], rem - 1)
    for a0 in range(math.floor(x) - 1, math.floor(x) + 2): rec([a0], n)
    return out
for x in [Fr(26, 21), Fr(113, 50), Fr(8, 3), Fr(7, 3), Fr(43, 30)]:
    found = [e for n in range(0, 6) for e in all_expansions(x, n)]
    t = cf_rat(x); assert sorted(found) == sorted([tuple(t), tuple(t[:-1] + [t[-1] - 1, 1])]), (x, found)
for D in [2, 3, 5, 6, 7, 8, 10, 11, 13, 14, 19, 29, 31, 34, 46, 61, 94]:   # errors, best approximation, Legendre, Pell
    s = mm.sqrt(D); t = cf_sqrt(D, 14); pq = convergents(t)
    for k in range(len(pq) - 1):
        p, q = pq[k]; q1 = pq[k + 1][1]
        err = abs(s - mm.mpf(p) / q)
        assert less_sqrt(p, q, D) == (k % 2 == 0)
        assert mm.mpf(1) / (q * (q + q1)) < err < mm.mpf(1) / (q * q1) <= mm.mpf(1) / (q * q)
        if 1 <= k < 8 and q1 < 5000:
            e0 = abs(q * s - p)
            for qq in range(1, q1):
                pp = int(mm.floor(qq * s)); best = min(abs(qq * s - pp), abs(qq * s - pp - 1))
                assert best > e0 or qq == q
    convs = set(pq[:12])
    for q in range(1, 400):
        for p in (math.isqrt(D * q * q), math.isqrt(D * q * q) + 1):
            if abs(s - mm.mpf(p) / q) < mm.mpf(1) / (2 * q * q):
                g = math.gcd(p, q); assert (p // g, q // g) in convs
    r = period(D); pr = convergents(cf_sqrt(D, 2 * r + 2))
    x, y = pr[r - 1]; assert x * x - D * y * y == (-1) ** r
    sols = [(X, Y) for Y in range(1, 3000) for X in [math.isqrt(D * Y * Y + 1)] if X * X - D * Y * Y == 1]
    neg = [(X, Y) for Y in range(1, 3000) for X in [math.isqrt(D * Y * Y - 1)] if X * X - D * Y * Y == -1]
    fund = pr[r - 1] if r % 2 == 0 else pr[2 * r - 1]
    if sols: assert sols[0] == fund
    if r % 2 == 0: assert not neg
    elif neg: assert neg[0] == pr[r - 1]
    a, b = fund; X, Y = a, b                        # every solution found is a power of the fundamental one
    powers = set()
    while Y < 3000: powers.add((X, Y)); X, Y = a * X + D * b * Y, b * X + a * Y
    assert set(sols) == powers, D
assert period(34) == 4 and cf_sqrt(34, 5) == [5, 1, 4, 1, 10]
assert cf_sqrt(2, 3) == [1, 2, 2] and cf_sqrt(3, 5) == [1, 1, 2, 1, 2] and cf_sqrt(5, 3) == [2, 4, 4]
assert cf_sqrt(6, 5) == [2, 2, 4, 2, 4] and cf_sqrt(7, 6) == [2, 1, 1, 1, 4, 1] and cf_sqrt(8, 3) == [2, 1, 4]
assert cf_sqrt(10, 3) == [3, 6, 6] and cf_sqrt(11, 3) == [3, 3, 6] and cf_sqrt(13, 6) == [3, 1, 1, 1, 1, 6] and cf_sqrt(14, 5) == [3, 1, 2, 1, 6]

# ---------- answers ----------
def closest(target, qs, exclude=None):        # exact nearest reduced fraction
    best = None
    for q in qs:
        for p in range(0, 2 * q + 2):
            f = Fr(p, q)
            if math.gcd(p, q) != 1 or f == exclude: continue
            d = abs(f - target)
            if best is None or d < best[0]: best = (d, f)
    return best[1]
best = None                                   # opening: closest to sqrt 2 with q <= 10 (exact comparison)
for q in range(1, 11):
    for p in range(1, 2 * q):
        if best is None or closer(p, q, *best, 2): best = (p, q)
V["open-sqrt2"] = sp.Rational(*best)
def smallest_between(lo, hi):
    for q in range(1, 500):
        for p in range(0, 2 * q):
            if lo < Fr(p, q) < hi: return Fr(p, q)
V["c-mediant"] = sp.Rational(*smallest_between(Fr(3, 5), Fr(2, 3)).as_integer_ratio())

# c-medavg: the mediant lies strictly between; the average, lowest terms and the sum fail.
def _med(x, y): return Fr(x.numerator + y.numerator, x.denominator + y.denominator)
for a in range(0, 9):
    for b in range(1, 10):
        for c in range(1, 9):
            for d in range(1, 10):
                x, y = Fr(a, b), Fr(c, d)
                if x < y and (a, b) == (x.numerator, x.denominator) and (c, d) == (y.numerator, y.denominator):
                    assert x < _med(x, y) < y
assert _med(Fr(1, 3), Fr(1, 2)) == Fr(2, 5) != (Fr(1, 3) + Fr(1, 2)) / 2 == Fr(5, 12)
assert (1 + 3, 3 + 5) == (4, 8) and Fr(4, 8) == Fr(1, 2)          # 1/3, 3/5: mediant 4/8 is not reduced
assert Fr(1, 3) + Fr(1, 2) == Fr(5, 6) > Fr(1, 2)
V["c-medavg"] = "B"
ks = lambda n: [k for k in range(-2 * n, 2 * n) if n + k != 0 and Fr(8, 15) < Fr(n, n + k) < Fr(7, 13)]
V["ex-aime87"] = max(n for n in range(1, 2000) if len(ks(n)) == 1)
assert min(n for n in range(1, 50) if ks(n)) == 15
f = closest(Fr(5, 7), range(8, 100), Fr(5, 7)); V["ex-lehigh22"] = sp.Rational(f.numerator, f.denominator)
f = closest(Fr(3, 7), range(8, 100), Fr(3, 7)); V["p-lehigh10"] = sp.Rational(f.numerator, f.denominator)
V["p-farey-count"] = len({Fr(p, q) for q in range(1, 11) for p in range(q) if Fr(1, 3) < Fr(p, q) < Fr(1, 2)})
V["p-neighbors"] = sp.Rational(*smallest_between(Fr(13, 30), Fr(10, 23)).as_integer_ratio())
V["p-mediant2"] = smallest_between(Fr(19, 24), Fr(4, 5)).denominator
t = cf_rat(Fr(43, 30)); assert t[0] == 1 and len(t) == 4; V["c-cf"] = sum(t[1:])
sol = [(x, y, z) for x in range(1, 30) for y in range(1, 30) for z in range(1, 30) if x + 1 / (y + Fr(1, z)) == Fr(26, 21)]
assert sol == [(1, 4, 5)]; V["ex-col18"] = 20; LETTER["2018-columbus-state-tournament-15"] = ("A", 20)
sol = [(a, b, c, d, e) for a in range(0, 4) for b in range(1, 8) for c in range(1, 8) for d in range(1, 8) for e in range(1, 8) if val([a, b, c, d, e]) == Fr(113, 50)]
assert sol == [(2, 3, 1, 5, 2)]; V["ex-utah17"] = "A"; LETTER["2017-utah-state-math-contest-senior-31"] = ("A", None)
V["ex-bezout"] = min(x for x in range(1, 100) if (61 * x - 1) % 27 == 0)
assert val([0, 1, 2, 2]) == Fr(5, 7) and [val(c) for c in ([0, 1, 7, 5], [0, 1, 5, 1], [0, 2, 2, 1], [0, 1, 2, 1])].count(Fr(5, 7)) == 0
V["p-utah14"] = "E"; LETTER["2014-utah-state-math-contest-junior-6"] = ("E", None)
V["p-conv157"] = min(x for x in range(1, 200) if (157 * x - 1) % 68 == 0)
V["p-endings"] = len([e for n in range(0, 6) for e in all_expansions(Fr(7, 3), n)])
pq = convergents(cf_sqrt(2, 8)); assert pq[:6] == [(1, 1), (3, 2), (7, 5), (17, 12), (41, 29), (99, 70)]; V["c-next"] = sp.Rational(*pq[6])
assert cf_sqrt(10, 6) == [3] + [6] * 5; V["ex-utah14s"] = "B"; LETTER["2014-utah-state-math-contest-senior-9"] = ("B", None)
y = sp.symbols("y", positive=True)
sols = [r for r in sp.solve(sp.Eq(y, 3 + 1 / (4 + 1 / y)), y) if r > 3]; assert len(sols) == 1
V["ex-lehigh12"] = sp.nsimplify(sols[0]); assert sp.simplify(V["ex-lehigh12"] - (sp.Rational(3, 2) + sp.sqrt(3))) == 0
assert abs(float(val([3, 4] * 20)) - float(V["ex-lehigh12"])) < 1e-12
pq = convergents(cf_sqrt(3, 12))
V["ex-sqrt3"] = sp.Rational(*next((p, q) for p, q in pq if sp.Abs(sp.sqrt(3) - sp.Rational(p, q)) < sp.Rational(1, 1000)))
pq = convergents(cf_sqrt(5, 4)); V["p-sqrt5"] = sp.Rational(*pq[2])
V["p-value"] = sp.sqrt(3); assert abs(float(val([1] + [1, 2] * 25)) - 3 ** 0.5) < 1e-12
pq = convergents(cf_sqrt(2, 12))
V["p-err"] = sp.Rational(*next((p, q) for p, q in pq if sp.Abs(sp.sqrt(2) - sp.Rational(p, q)) < sp.Rational(1, 10000)))
def pell(D, k=1, sign=1):                    # k-th smallest positive solution, by search
    out = []
    for Y in range(1, 10 ** 6):
        X2 = D * Y * Y + sign
        if issq(X2): out.append((math.isqrt(X2), Y))
        if len(out) == k: return out[-1]
V["c-pell12"] = pell(12)[0]; assert cf_sqrt(12, 5) == [3, 2, 6, 2, 6] and pell(5) == (9, 4) and pell(6) == (5, 2)
V["ex-pell7"] = pell(7, 2)[0]; assert pell(7, 3) == (2024, 765)
V["ex-pell13"] = next(Y for Y in range(1, 10 ** 4) if issq(13 * Y * Y + 1)); assert pell(13, 1, -1) == (18, 5)
V["p-pell10"] = pell(10)[0]; V["p-pell11"] = pell(11)[0]; V["p-pell14"] = pell(14)[0]
tri = [n for n in range(1, 2 * 10 ** 6) if issq(n * (n + 1) // 2)]
V["c-tri"] = tri[5]; assert 2 * tri[5] + 1 == 19601 and 9800 * 9801 // 2 == 6930 ** 2
assert tri[:5] == [1, 8, 49, 288, 1681]
ts = [n * (n + 1) // 2 for n in tri]
V["ex-amc22"] = sum(map(int, str(ts[3]))); LETTER["2022-amc-12a-16"] = ("D", 18)
legs = [a for a in range(1, 10 ** 6) if issq(a * a + (a + 1) ** 2)]
V["ex-pumac10"] = legs[2]
u = (sp.sqrt(3) + sp.sqrt(2)) ** 6
V["ex-ahsme75"] = int(sp.floor(sp.N(u, 50))) + 1; LETTER["1975-ahsme-29"] = ("C", 970)
V["p-lehigh07"] = ",".join(map(str, tri[2:4]))
V["p-near"] = int(sp.floor(sp.N((2 + sp.sqrt(3)) ** 5, 50) + sp.Rational(1, 2)))
V["p-tricount"] = sum(1 for n in tri if n <= 10 ** 6)
phi = sp.Symbol("x", positive=True)
V["r-col08"] = "D"; LETTER["2008-columbus-state-tournament-50"] = ("D", (1 + sp.sqrt(5)) / 2)
assert abs(float(val([1] * 60)) - (1 + 5 ** 0.5) / 2) < 1e-12
assert cf_sqrt(2, 8) == [1] + [2] * 7; V["r-utah14"] = "A"; LETTER["2014-utah-state-math-contest-senior-7"] = ("A", None)
xs = [x for x in [Fr(3, 4), Fr(7, 8), Fr(14, 15), Fr(37, 38), Fr(52, 53)] if 2 + 1 / (1 + 1 / (2 + 2 / (3 + x))) == Fr(144, 53)]
assert xs == [Fr(3, 4)]; V["r-amc21"] = sp.Rational(3, 4); LETTER["2021-spring-amc-12b-3"] = ("A", sp.Rational(3, 4))
sol = [(x, y_, z) for x in range(1, 10) for y_ in range(1, 10) for z in range(1, 10) if x + 1 / (y_ + Fr(1, z)) == Fr(8, 3)]
assert sol == [(2, 1, 2)]; V["r-umd10"] = 2; LETTER["2010-umd-hsmc-part-i-17"] = ("B", 2)
V["r-farey"] = sp.Rational(*smallest_between(Fr(5, 8), Fr(2, 3)).as_integer_ratio())
V["r-mbmt16"] = sum(1 for b in range(-2016, 2017) if b % 2 for a in range(-2016, 2017) if a * a - 2 * b * b == 1)
Ks = [K for K in range(1, 20000) if issq(K * (K + 1) // 2) and math.isqrt(K * (K + 1) // 2) < 100]
assert Ks == [1, 8, 49]; V["r-ahsme56"] = "E"; LETTER["1956-ahsme-36"] = ("E", None)
V["r-pell8"] = pell(8, 2)[0]
V["r-legs"] = sum(1 for a in range(1, 1000) if issq(a * a + (a + 1) ** 2) and math.isqrt(a * a + (a + 1) ** 2) < 1000)
V["r-bezout"] = min(x for x in range(1, 100) if (100 * x - 1) % 37 == 0)
# HMMT 2015: k = p/q (q <= 2015) is possible iff no w/g < k < (w+1)/(g+1). Brute force for q <= 40,
# then the pattern p = q - 1 (checked) gives the product for q <= 2015.
def bad(k, G=200): return any(Fr(w, g) < k < Fr(w + 1, g + 1) for g in range(1, G) for w in range(0, g))
good = [Fr(p, q) for q in range(2, 41) for p in range(1, q) if math.gcd(p, q) == 1 and not bad(Fr(p, q))]
assert good == [Fr(q - 1, q) for q in range(2, 41)]
prod = Fr(1)
for q in range(2, 2016): prod *= Fr(q - 1, q)
V["ch-hmmt15"] = sp.Rational(prod.numerator, prod.denominator)
uu, vv = 15 + sp.sqrt(220), 15 - sp.sqrt(220)
s = [2, 30]
while len(s) < 83: s.append(30 * s[-1] - 5 * s[-2])
num_ = s[19] + s[82] - (vv ** 19 + vv ** 82)
assert 0 < sp.N(vv ** 19 + vv ** 82, 30) < 1
V["ch-ahsme82"] = (s[19] + s[82] - 1) % 10; LETTER["1982-ahsme-30"] = ("D", 9)
assert int(sp.floor(sp.N(uu ** 19 + uu ** 82, 200))) % 10 == 9
cube = lambda n: (n * (n + 1) // 2) ** 2
ks_ = [k for k in range(1, 1001) for n in range(k + 1, 3 * k + 10) if cube(n) - cube(k) == 3 * (k * (k + 1) // 2) ** 2]
V["ch-pumac11"] = sum(set(ks_)); assert sorted(set(ks_)) == [2, 14, 84, 492]
def heron2_16(a): return 3 * a * a * (a * a - 4)   # 16 * area^2
V["ch-bmt18"] = next(a for a in range(15, 10 ** 5) if heron2_16(a) % 16 == 0 and issq(heron2_16(a) // 16))
assert [a for a in range(3, 100) if heron2_16(a) % 16 == 0 and issq(heron2_16(a) // 16)] == [4, 14, 52]
V["ch-mean"] = next(n for n in range(2, 10 ** 6) if (n + 1) * (2 * n + 1) % 6 == 0 and issq((n + 1) * (2 * n + 1) // 6))
assert 338 * 675 // 6 == 195 ** 2
V["ch-forty"] = next(n for n in range(1, 10 ** 6) if issq(2 * n + 1) and issq(3 * n + 1))
assert [n for n in range(1, 10 ** 4) if issq(2 * n + 1) and issq(3 * n + 1)] == [40, 3960]

finish("number-theory-2/N2.9", V, LETTER)
