#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.7 (Sums of Squares and Integer Quadratic Forms).

Every answer is recomputed by brute force: representations by trying every x up to the square root,
equations by trying every value inside a proved bound, and lattice points by counting all pairs. The
difference-of-squares test, the two-squares theorem and the count 4(e1+1)(e2+1)... are checked on every
n below a bound, never used. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_07.py
"""
import math, sys
from fractions import Fraction
from itertools import combinations, product
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
isp = sp.isprime
def issq(n): return n >= 0 and math.isqrt(n) ** 2 == n
def r2(n): return sum(1 for x in range(-math.isqrt(n), math.isqrt(n) + 1) if issq(n - x * x) for s in ({1} if n == x * x else {1, -1}))
def r2_formula(n):
    out = 4
    for p, e in sp.factorint(n).items():
        if p % 4 == 3 and e % 2: return 0
        if p % 4 == 1: out *= e + 1
    return out
def diffs(n):   # pairs x > y >= 0 (or x >= y >= 0) with x^2 - y^2 = n
    return [(x, y) for y in range(n) for x in [math.isqrt(n + y * y)] if x * x == n + y * y and 2 * y + 1 <= n]

# ---- theorems on small cases ----
D = {x * x - y * y for x in range(1001) for y in range(x + 1)}
assert all((n in D) == (n % 4 != 2) for n in range(1, 2000))                 # thm-diff
for n in range(1, 400):                                                         # representations <-> factor pairs
    pairs = [(d, n // d) for d in range(1, math.isqrt(n) + 1) if n % d == 0 and (d - n // d) % 2 == 0]
    assert sorted(((e + d) // 2, (e - d) // 2) for d, e in pairs) == sorted(diffs(n))
for a, b, c, d in product(range(-6, 7), repeat=4):                              # thm-bf
    assert (a * a + b * b) * (c * c + d * d) == (a * c - b * d) ** 2 + (a * d + b * c) ** 2
for p in sp.primerange(3, 200):                                                 # thm-p3
    if p % 4 == 3: assert all(a % p == 0 and b % p == 0 for a in range(p) for b in range(p) if (a * a + b * b) % p == 0)
    if p % 4 == 1: assert any(a * a + b * b == p for a in range(15) for b in range(15))   # thm-fermat
for n in range(1, 3000):                                                        # thm-two-sq and thm-r2
    assert r2(n) == r2_formula(n)
assert r2(25) == 12 and r2(65) == 16
for m in range(2, 12):                                                          # thm-ppt
    for n in range(1, m):
        if math.gcd(m, n) == 1 and (m - n) % 2: assert math.gcd(m * m - n * n, 2 * m * n) == 1
prim = {(a, b, c) for c in range(1, 200) for a in range(1, c) for b in range(a, c) if a * a + b * b == c * c and math.gcd(a, b) == 1}
para = {tuple(sorted((m * m - n * n, 2 * m * n))) + (m * m + n * n,) for m in range(2, 15) for n in range(1, m) if math.gcd(m, n) == 1 and (m - n) % 2}
assert prim == {t for t in para if t[2] < 200}
t = Fraction(1, 2); assert ((1 - t * t) / (1 + t * t), 2 * t / (1 + t * t)) == (Fraction(3, 5), Fraction(4, 5))

# ---- opening and section text ----
V["open-sq"] = sum(1 for n in range(1, 11) if r2(n))
assert [n for n in range(1, 11) if r2(n)] == [1, 2, 4, 5, 8, 9, 10]
assert 7 ** 2 - 3 ** 2 == 4 * 10 and (1 * 1 + 2 * 2) * (2 * 2 + 3 * 3) == 65 == 4 ** 2 + 7 ** 2 == 8 ** 2 + 1 ** 2
V["c-2022"] = "A"; assert [n for n in (2022, 2023, 2024, 2025) if n % 4 == 2] == [2022]
V["c-85"] = sum(1 for x in range(1, 10) if issq(85 - x * x) and 85 - x * x > 0)
V["c-r2"] = r2(325)
V["c-ppt"] = next(m + n for m in range(2, 10) for n in range(1, m) if sorted((m * m - n * n, 2 * m * n)) == [20, 21] and m * m + n * n == 29)
V["c-bound"] = sum(1 for x in range(-5, 6) for y in range(-4, 5) if x * x + 2 * y * y == 18)
assert 2026 == 45 ** 2 + 1 and 2027 % 4 == 3

# ---- examples (answers recomputed for the printed solutions) ----
assert sum(1 for n in range(1, 1001) if diffs(n)) == 750                          # 1997 AIME 1
assert [(x, y) for x in range(1, 500) for y in range(1, 600) if x * x + 84 * x + 2008 == y * y] == [(18, 62)]   # 2008 AIME I 4
s = sorted(n for n in range(1, 125) if issq(15380 - n * n) and 15380 - n * n > 0); assert s == [2, 76, 98, 124] and sum(s) == 300 and sp.factorint(15380) == {2: 2, 5: 1, 769: 1}
assert [(x, y) for x in range(1, 258) for y in range(x, 258) if x * x + y * y == 33 * 2013] == [(165, 198)]
P25 = [(a, b) for a in range(-5, 6) for b in range(-5, 6) if a * a + b * b == 25]
irr = [(p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 for p, q in combinations(P25, 2)]
irr = [d for d in irr if not issq(d)]; assert max(irr) == 98 and min(irr) == 2     # 2017 AMC 10A 17: ratio 7
assert sp.factorint(32045) == {5: 1, 13: 1, 17: 1, 29: 1} and sum(1 for x in range(180) for y in range(180) if x * x + y * y == 32045) == 16
assert [(a, b) for a in range(1, 2014) for b in range(1, a) if a * a + b * b == 2014 ** 2] == [(1710, 1064)]
assert min(a for a in range(1, 400) for c in range(1, 400) if a * a + 17 * 17 == c * c) == 144
E28 = [(x, y) for x in range(-10, 11) for y in range(-10, 11) if x * x + x * y + y * y == 28]; assert len(E28) == 12
F = [(x, y) for x in range(0, 60) for y in range(x, 120) if 5 * x * x - 4 * x * y + 2 * x + y * y == 624]; assert len(F) == 7
assert sorted(F) == [(6, 36), (14, 48), (19, 23), (19, 53), (23, 39), (23, 53), (24, 48)]

# ---- practice (own items) ----
V["p-221"] = sum(a + b for a in range(1, 15) for b in range(a + 1, 15) if a * a + b * b == 221)
assert [(a, b) for a in range(1, 15) for b in range(a + 1, 15) if a * a + b * b == 221] == [(5, 14), (10, 11)]
V["p-which"] = "C"; assert [n for n in (2023, 2024, 2025, 2027) if r2(n)] == [2025]
V["p-x3y"] = sum(1 for x in range(-10, 11) for y in range(-6, 7) if x * x + 3 * y * y == 84)
assert sorted((x, y) for x in range(0, 10) for y in range(0, 6) if x * x + 3 * y * y == 84) == [(3, 5), (6, 4), (9, 1)]
V["r-1105"] = "B"; assert [n for n in (1001, 1105, 1155, 2013) if r2(n)] == [1105]
V["r-lat"] = r2(1105)

# ---- archive problems, by brute force ----
V["p-amc07"] = sum(1 for m in range(1, 100) for n in range(1, m) if m * m - n * n == 96); LETTER["2007-amc-10a-23"] = ("B", 4)
V["p-arml10"] = sum(1 for n in range(1, 25) if not diffs(n))
V["p-lehigh04"] = sum(x for x in range(1, 1002) for y in range(1, x) if x * x - y * y == 1001)
V["p-hmmt09"] = next(a + b for b in range(1, 10) for a in [math.isqrt(2009 + b ** 4)] if a * a - b ** 4 == 2009)
M = max(m for x in range(0, 1300) for m in [x * x - 1213] if m >= -1213 and issq(m + 3773)); assert M == 407108
V["p-amc24"] = M % 10; LETTER["2024-amc-10a-15"] = ("E", 8)
V["p-lehigh12"] = next(n for n in range(1, 200) if sum(1 for x, y in diffs(n) if y > 0) >= 3)
V["p-col09"] = r2(2009); LETTER["2009-columbus-state-tournament-36"] = ("D", 8)
a_, b_, c_ = sp.symbols("a b c")
sol = sp.solve([a_ - 7 * b_ + 8 * c_ - 4, 8 * a_ + 4 * b_ - c_ - 7], [a_, c_], dict=True)[0]
V["p-amc02"] = sp.simplify((a_ ** 2 - b_ ** 2 + c_ ** 2).subs(sol)); LETTER["2002-amc-10b-20"] = ("B", 1)
assert sum(1 for x in range(1, 45) for y in range(x + 1, 45) if x * x + y * y == 2020) == 2
V["p-lehigh12b"] = sum(1 for x in range(-20, 20) for y in range(-20, 20) if x * x + 6 * x + y * y == 16)
pts = [(a, b) for a in range(-20, 20) for b in range(-20, 20) if a * a - 4 * a + b * b - 8 * b == 30]; assert len(pts) == 12
V["p-bmt19"] = sum(a + b for a, b in pts)
V["p-lehigh01"] = sum(1 for p in sp.primerange(2, 3000) for q in sp.primerange(p, 3000) if issq(p * p + q * q))
assert all(not issq(4 + q * q) for q in range(1, 10 ** 4))
cay = sorted({a for a in range(1, 101) for b in range(1, 10 ** 4) for c2 in [Fraction(a * a * b * b, a * a + b * b)] if c2.denominator == 1 and issq(c2.numerator)})
assert cay == [15, 20, 30, 40, 45, 60, 65, 75, 80, 90, 100]
V["p-cayley05"] = sum(cay); LETTER["2005-cayley-contest-25"] = ("E", 620)
V["p-utah14"] = "E"; assert [(x, y) for x in range(1, 200) for y in range(x, 200) if 18 * 18 + x * x == y * y] == [(24, 30), (80, 82)]
V["p-col13b"] = max(x + y for x in range(1, 45) for y in range(1, 8) if x * x + 41 * y * y == 2013); LETTER["2013-columbus-state-tournament-35"] = ("D", 45)
V["p-pumac14"] = sum(1 for x in range(-50, 50) for y in range(-50, 50) if (x - y + 2) * (x - y - 2) == -(x - 2) * (y - 2))
assert sum(1 for x in range(-500, 500) for y in range(-500, 500) if (x - y + 2) * (x - y - 2) == -(x - 2) * (y - 2)) == 6

# ---- review ----
a2 = [a for a in range(1, 300) if issq(a * a + 150 - 9) and issq(a * a + 300)]; assert a2 == [22]
pct = Fraction(300, 22 * 22) * 100; assert 61.9 < pct < 62
V["r-amc11"] = "E"; LETTER["2011-amc-10a-19"] = ("E", 62)
N = 2000 ** 2
cnt = 0
for d in sp.divisors(N):
    e = N // d
    if (d - e) % 2 == 0: cnt += 2          # (x - y, x + y) = (d, e) or (-d, -e)
V["r-aime00"] = cnt
for Nn in (120 ** 2, 360 ** 2):    # the same divisor count, checked against a direct count of lattice points on x^2 - y^2 = Nn
    direct = sum((1 if x * x == Nn else 2) for x in range(-Nn, Nn + 1) if x * x >= Nn and issq(x * x - Nn))
    assert direct == 2 * sum(1 for d in sp.divisors(Nn) if (d - Nn // d) % 2 == 0)
V["r-arml12"] = max(p + q for p in sp.primerange(10, 100) for q in sp.primerange(10, 100) if p * p - q * q == 2 * p + 6 * q + 8)
pop = [a for a in range(1, 1000) if issq(a * a + 99) and issq(a * a + 200)]; assert pop == [49]
V["r-ahsme62"] = "B"; LETTER["1962-ahsme-38"] = ("B", 7)
V["r-mbmt15"] = sum(1 for n in range(1, 401) if len([1 for x, y in diffs(n)]) >= 2)
V["r-pumac14"] = sum(1 for n in range(1, 2015) if any(n * (k * k + 1) % (k * k - 1) == 0 for k in range(3, 200, 2)))
assert all((n % 4 == 0) == any(n * (k * k + 1) % (k * k - 1) == 0 for k in range(3, 400, 2)) for n in range(1, 2015))
V["r-lehigh09"] = 1
s2, s3 = math.sqrt(2), math.sqrt(3)    # two lattice points equidistant from (sqrt2, sqrt3) would need x1 = x2 and y1 = y2
assert not any(abs((x1 - s2) ** 2 + (y1 - s3) ** 2 - (x2 - s2) ** 2 - (y2 - s3) ** 2) < 1e-9 for x1, y1, x2, y2 in product(range(-6, 7), repeat=4) if (x1, y1) != (x2, y2))
S3 = lambda n: not any(a * a + b * b + c * c == n for a in range(math.isqrt(n) + 1) for b in range(a, math.isqrt(n) + 1) for c in range(b, math.isqrt(n) + 1))
V["r-cmimc18"] = next(n for n in range(1, 500) if S3(n) and S3(n + 1))

# ---- challenge ----
P50 = [(x, y) for x in range(-8, 9) for y in range(-8, 9) if x * x + y * y == 50]; assert len(P50) == 12
lines = set()
for (x1, y1), (x2, y2) in combinations(P50, 2):
    a, b = y2 - y1, x1 - x2; c = a * x1 + b * y1        # line a x + b y = c
    if c: lines.add((Fraction(a, c), Fraction(b, c)))
for x, y in P50: lines.add((Fraction(x, 50), Fraction(y, 50)))   # tangent x0 x + y0 y = 50
V["ch-aime94"] = len(lines)
V["ch-bmt22"] = sum(r2(d) for d in sp.divisors(math.factorial(10)))
best = 0
for a in range(1, 32):
    for b in range(1, a):
        p = a * a + b * b
        if p < 1000 and isp(p):
            X, Y = abs(a ** 3 - 3 * a * b * b), abs(3 * a * a * b - b ** 3)
            if X and Y and abs(X - Y) < p:
                best = max(best, p)
                assert (a + b) * abs((a - 2 * b) ** 2 - 3 * b * b) < p         # the condition used in the solution
assert sorted(a * a + b * b for a in range(1, 32) for b in range(1, a) if a * a + b * b < 1000 and isp(a * a + b * b) and abs(abs(a ** 3 - 3 * a * b * b) - abs(3 * a * a * b - b ** 3)) < a * a + b * b) == [17, 53, 241, 349]
V["ch-aime23"] = best
def ways(n): return len(diffs(n))
V["ch-lehigh26"] = next(n for n in range(1, 6000) if ways(n) == 13)
V["ch-bmt19"] = sum(1 for x in range(-100, 101) for u in range(-3, 4) for v in range(-3, 4)
                    if u * u + v * v + 2 * (u - v) ** 2 < 5 and abs(u - x) <= 100 and abs(v - x) <= 100)
assert sum(1 for x, y, z in product(range(-12, 13), repeat=3) if 2*x*x + 3*y*y + 3*z*z + 2*x*y + 2*x*z - 4*y*z < 5) == 25 + 6 * 24
cm = set()
for p in sp.primerange(2, 60):
    for q in sp.primerange(2, 400):
        for r in sp.primerange(q + 1, 400):
            d = r * r - q * q; n = 0
            while d % p == 0: d //= p; n += 1
            if d == 1 and n: cm.add(n)
assert cm == {1, 4}
V["ch-cmimc16"] = sum(cm)
A, B, C, Dd = (0, 28), (30, 28), (30, 0), (0, 0)
sols = [(bp, cq) for bp in range(1, 28) for cq in range(1, 30) if issq(900 + bp * bp) and issq((28 - bp) ** 2 + cq * cq) and issq(28 * 28 + (30 - cq) ** 2)]
assert sols == [(16, 9)]
per = math.isqrt(900 + 16 ** 2) + math.isqrt(12 ** 2 + 9 ** 2) + math.isqrt(28 ** 2 + 21 ** 2); assert per == 84
V["ch-amc23"] = per; LETTER["2023-amc-10a-17"] = ("A", 84)
LETTER["2013-columbus-state-tournament-48"] = ("D", 363); LETTER["2014-columbus-state-tournament-47"] = ("B", 646)
LETTER["2002-umd-hsmc-part-i-23"] = ("E", 144); LETTER["2017-amc-10a-17"] = ("D", 7)
LETTER["2015-fermat-contest-23"] = ("E", 7)

LETTER = {k: (l, sp.nsimplify(val)) for k, (l, val) in LETTER.items()}
finish("number-theory-2/N2.7", V, LETTER)
