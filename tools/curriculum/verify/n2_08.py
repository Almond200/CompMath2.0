#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.8 (Advanced Diophantine Equations and Bounds).

Every answer is recomputed by exhaustive search inside a range that contains every solution (the
chapter proves each bound; the search ranges here are wider). The theorems (reciprocal counts, the
two-coin largest gap and gap count, the norm identity, the Pell recurrences and the D=2 descent) are
checked on many small cases, never used. The shared end (verify/common.py) compares the chapter and
the live keys.

usage: python3 tools/curriculum/verify/n2_08.py
"""
import math, sys
from itertools import product
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
tau = lambda n: sp.divisor_count(n)
def issq(n): return n >= 0 and math.isqrt(n) ** 2 == n
def payable(coins, N):
    ok = [False] * (N + 1); ok[0] = True
    for n in range(1, N + 1): ok[n] = any(n >= c and ok[n - c] for c in coins)
    return ok
def frob(coins, N=3000):
    ok = payable(coins, N); return max(i for i in range(N + 1) if not ok[i])
def pick(value, choices):   # the one letter whose choice equals the value
    hits = [l for l, c in zip("ABCDE", choices) if c == value]; assert len(hits) == 1, (value, choices); return hits[0]

# ---- theorems on small cases ----
for n in range(1, 40):                                                              # thm-recip
    pos = [(x, y) for x in range(n + 1, n * n + n + 1) if (n * x) % (x - n) == 0 for y in [n * x // (x - n)]]
    assert len(pos) == tau(n * n)
    allp = [(x, y) for x in range(-n * n - n, n * n + n + 1) if x not in (0, n) and (n * x) % (x - n) == 0 for y in [n * x // (x - n)] if y != 0]
    assert len(allp) == 2 * tau(n * n) - 1
for a in range(2, 30):                                                              # thm-frob
    for b in range(2, 30):
        if math.gcd(a, b) != 1: continue
        ok = payable([a, b], a * b + 1)
        assert not ok[a * b - a - b] and all(ok[a * b - a - b + 1:]) and ok.count(False) == (a - 1) * (b - 1) // 2
for a, b, c, d, D in product(range(-4, 5), range(-4, 5), range(-4, 5), range(-4, 5), range(-3, 8)):  # thm-norm
    assert (a * a - D * b * b) * (c * c - D * d * d) == (a * c + D * b * d) ** 2 - D * (a * d + b * c) ** 2
for D in [2, 3, 5, 6, 7, 8, 10, 11, 12, 13]:                                        # thm-pell: powers of the smallest solution are all solutions
    sols = [(x, y) for y in range(1, 3000) for x in [math.isqrt(D * y * y + 1)] if x * x == D * y * y + 1]
    x1, y1 = sols[0]; gen, (x, y) = [], (x1, y1)
    while y < 3000: gen.append((x, y)); x, y = x1 * x + D * y1 * y, y1 * x + x1 * y
    assert gen == sols, D
for x, y in [(x, y) for y in range(1, 5000) for x in [math.isqrt(2 * y * y + 1)] if x * x == 2 * y * y + 1]:   # descent for D=2
    u, v = 3 * x - 4 * y, 3 * y - 2 * x
    assert u * u - 2 * v * v == 1 and 0 <= v < y and u > 0
assert [(x, y) for x in range(40) for y in range(40) if x * x - 2 * y * y == -1][:2] == [(1, 1), (7, 5)]
assert not [(x, y) for x in range(300) for y in range(300) if x * x - 3 * y * y == -1]

# ---- N2.8.1 ----
V["open-xy"] = sum(1 for x in range(1, 100) for y in range(1, 100) if x * y == 2 * x + 3 * y)
V["c-recip12"] = sum(1 for x in range(13, 200) if (12 * x) % (x - 12) == 0)
def recip_nonzero(n, R):
    return sum(1 for x in range(-R, R + 1) if x not in (0, n) and (n * x) % (x - n) == 0 and n * x // (x - n) != 0)
V["p-lehigh15"] = recip_nonzero(4, 100)
V["p-smt18"] = recip_nonzero(2018, 2018 * 2018 + 2018)
V["p-bmt19"] = [a + b for a in range(1, 101) for b in range(1, a) if 35 * (a + b) == 2 * a * b][0]
assert len([1 for a in range(1, 101) for b in range(1, a) if 35 * (a + b) == 2 * a * b]) == 1

# ---- N2.8.2 ----
assert frob([5, 8]) == 27 and payable([5, 8], 40).count(False) == 14
V["c-frob"] = frob([4, 7])
assert frob([6, 9, 20]) == 43 and frob([6, 10, 15]) == 29
ok = payable([10, 14], 300); V_smt23 = sum(1 for v in range(100, 201) if ok[v - 99]); assert V_smt23 == 38
V["p-aime12"] = sum(1 for m in range(1, 101) for n in range(1, 168) if 20 * m + 12 * n == 2012)
y = frob([6, 9, 10]); V["p-umd26"] = pick(True, [y < 10, 10 < y < 15, 15 < y < 20, 20 < y < 25, 25 < y]); LETTER["2026-umd-hsmc-part-i-12"] = ("D", None)
V["p-pumac13"] = frob([13, 17, 23])
V["p-smt12"] = len({4 * h + 3 * (n - h) for n in range(6, 11) for h in range(n + 1)})

# ---- N2.8.3 ----
V["c-pell2"] = [x for y in range(1, 3000) for x in [math.isqrt(2 * y * y + 1)] if x * x == 2 * y * y + 1][4]
b13 = [b for b in range(1, 10 ** 6) if issq(13 * b * b + 1)]   # a < 10^8 needs b < 2.8e7; the next b after these is 649*233640 + 180*842401 > 3e8
assert b13 == [180, 233640] and math.isqrt(13 * 233640 ** 2 + 1) == 842401
assert 649 * 842401 + 13 * 180 * 233640 > 10 ** 8   # the next solution (thm-pell; all solutions are powers, checked above for D=13 up to y < 3000)
negpell = [any(x * x - D * y * y == -1 for x in range(400) for y in range(1, 200)) for D in (3, 6, 5, 7)]
V["c-negpell"] = "ABCD"[negpell.index(True)]; assert negpell.count(True) == 1
V["p-pell6"] = [x for y in range(1, 100) for x in [math.isqrt(6 * y * y + 1)] if x * x == 6 * y * y + 1][1]
p3 = [(x, y) for y in range(1, 300) for x in [math.isqrt(3 * y * y + 1)] if x * x == 3 * y * y + 1]
assert p3[:4] == [(2, 1), (7, 4), (26, 15), (97, 56)]
V["p-pell3"] = sum(p3[4])
V["p-pellcount"] = sum(1 for n in range(1, 1001) if issq(2 * n * n + 1))

# ---- N2.8.4 ----
V["c-egypt"] = sum(1 for a in range(1, 50) for b in range(1, 50) for c in range(1, 50) if b * c + a * c + a * b == a * b * c)
assert sum(1 for a in range(1, 50) for b in range(1, 50) for c in range(1, 200) if a * b * c == 2 * (a + b + c) + 4) == 15
assert sum(1 for a in range(1, 50) for b in range(a, 200) for c in range(b, 2000) if a * b * c == 2 * (a * b + b * c + c * a)) == 10
assert [k for k in range(1, 2000) if round((k ** 3 + k * k + 11 * k + 1) ** (1 / 3)) ** 3 == k ** 3 + k * k + 11 * k + 1] == [4]
V["p-pumac23"] = [x for x in range(1, 1000) if 135 ** 3 + 138 ** 3 == x ** 3 - 1][0]
n69 = sum(1 for x in range(1, 20) for y in range(1, 20) if x ** 4 * y ** 4 - 10 * x * x * y * y + 9 == 0)
V["p-ahsme69"] = n69; LETTER["1969-ahsme-19"] = ("B", 3)
V["p-pumac09"] = sum({x for x in range(-300, 301) for y in range(-300, 301) if x ** 3 - y ** 3 == x * y + 61})

# ---- N2.8.5 ----
V["c-11"] = sum(1 for x in range(-20, 20) for y in range(-20, 20) if x * y + x + y == 11)
assert sum(1 for a in range(-2400, 2400) if a + 16 != 0 and (2016 - 20 * a) % (a + 16) == 0) == 24
assert [(a, b, c, d) for a in range(1, 525) for b in range(1, 525) if a * b + a + b == 524 for c in range(1, 147) if b * c + b + c == 146
        for d in range(1, 105) if c * d + c + d == 104 and a * b * c * d == math.factorial(8)] == [(24, 20, 6, 14)]
assert {3 * x * x * y * y for x in range(-30, 31) for y in range(-100, 101) if y * y + 3 * x * x * y * y == 30 * x * x + 517} == {588}
V["p-ahsme77"] = sum(1 for m in range(-50, 50) for n in range(-50, 50) if m + n == m * n); LETTER["1977-ahsme-14"] = ("B", 2)
V["p-umd14"] = sum(1 for a in range(1, 200) for b in range(1, a + 1) if a * b == 10 * (a + b)); LETTER["2014-umd-hsmc-part-i-18"] = ("D", 5)
V["p-aime97"] = [a + b for a in range(10, 100) for b in range(100, 1000) if 1000 * a + b == 9 * a * b][0]
V["p-amc08"] = sum(1 for a in range(1, 100) for b in range(a + 1, 200) if 2 * (a - 2) * (b - 2) == a * b); LETTER["2008-amc-10b-23"] = ("B", 2)
V["p-umd23"] = sum(1 for a in range(-60, 61) for b in range(-60, 61) if a + b * (17 - a * b) == 19); LETTER["2023-umd-hsmc-part-i-18"] = ("B", 3)

# ---- N2.8.6 ----
assert sum(1 for m in range(1, 100) for n in range(1, 100) if 4 * n + 2 * m == m * n) == 4
n96 = 6 ** 20; assert (tau(n96 * n96 // 4) - 1) // 2 == 799
assert sum(1 for x in range(1, 200) for y in range(x, 400) if 2 * x * y == 20 * (x + y)) == (tau(100) + 1) // 2   # the parity method on a small case
V["p-amc15"] = sum(1 for x in range(1, 200) for y in range(1, 200) if math.gcd(x, y) == 1 and 10 * y * (x + 1) == 11 * x * (y + 1)); LETTER["2015-amc-10a-15"] = ("B", 1)
V["p-count15"] = min(n for n in range(1, 1000) if sum(1 for x in range(n + 1, n * n + n + 1) if (n * x) % (x - n) == 0) == 15)

# ---- N2.8.7 ----
assert [(m, n) for m in range(1, 60) for n in range(1, 100) if 3 ** m == 2 ** n + 1] == [(1, 1), (2, 3)]
V["c-27"] = sum(1 for m in range(1, 60) for n in range(1, 100) if 3 ** m == 2 ** n + 7)
assert [(m, n) for m in range(-300, 300) for n in range(0, 60) if m * m + 2 * m - 35 == 2 ** n] == [(-11, 6), (9, 6)]
assert sorted(a + b for a in range(0, 60) for b in range(0, 120) if issq(4 ** a + 2 ** b + 5)) == [4, 5]
V["p-lehigh03"] = sum(1 for x in range(-3000, 3000) for y in range(0, 40) if (x - 4) * (x - 10) == 2 ** y)
V["p-ahsme62"] = sum(1 for x in range(-3000, 3000) for y in range(0, 40) if (x - 8) * (x - 10) == 2 ** y); LETTER["1962-ahsme-36"] = ("C", 2)
# negative y would make 2^y a non-integer; the product of integers is an integer, so y >= 0 in both
umd10 = [b - d for a in range(2, 3000) for c in [a - 9] if c >= 1 for b in [math.isqrt(a ** 3)] if b * b == a ** 3 for d in [round(c ** 1.25)] if d ** 4 == c ** 5]
V["p-umd10"] = umd10[0]; assert len(umd10) == 1; LETTER["2010-umd-hsmc-part-i-20"] = ("D", 93)
V["p-hmmt01"] = sum(1 for n in range(2, 2001) for z in range(1, 12) if n ** z < 2001 for x in range(1, z) for y in range(1, z) if n ** x + n ** y == n ** z)
def interesting(a):   # x = 2^s, x - 3y = 2^(a-s) > 0, 3 | 2^s - 2^(a-s)
    return any((2 ** s - 2 ** (a - s)) % 3 == 0 and 2 ** s > 2 ** (a - s) for s in range(a + 1))
assert [a for a in range(1, 13) if any(x * x - 3 * x * y == 2 ** a for x in range(1, 2 ** a + 1) for y in range(1, x))] == [a for a in range(1, 13) if interesting(a)]
V["p-umd25"] = sum(1 for a in range(1, 2026) if interesting(a)); LETTER["2025-umd-hsmc-part-i-12"] = ("D", 1012)

# ---- review ----
V["r-lehigh06"] = sum(1 for x in range(1, 501) for y in range(1, 143) if 2 * x + 7 * y == 1000)
V["r-ahsme63"] = sum(1 for x in range(1, 382) for y in range(1, 255) if 2 * x + 3 * y == 763); LETTER["1963-ahsme-31"] = ("D", 127)
V["r-ahsme68"] = sum(1 for d in range(1, 100) for q in range(1, 40) if 10 * d + 25 * q == 1000); LETTER["1968-ahsme-19"] = ("E", 19)
s58 = [(s, c) for s in range(1, 41) for c in range(1, 39) if 25 * s + 26 * c == 1000]
V["r-ahsme58"] = "E" if len(s58) == 1 and s58[0][1] > s58[0][0] else "?"; LETTER["1958-ahsme-32"] = ("E", None)
amc24 = {a * b + b * c + c * a for a in range(-110, 111) for b in range(-110, 111) for c in [100 - a * b] if b * c + a == 87 and c * a + b == 60}
V["r-amc24"] = amc24.pop(); assert not amc24; LETTER["2024-amc-10a-23"] = ("D", 276)
V["r-duke15"] = sum(1 for a in range(0, 80) for b in range(0, 50) if issq(2 ** a * 3 ** b + 9))
V["r-pumac20"] = sum(1 for a in range(-60, 61) for b in range(-60, 61) for c in range(-300, 301) if a * b * c != 0 and 2 * a * b * c == a + b + c + 4)
V["r-aime26"] = len({a + b + a * b for a in range(1, 101) for b in range(a + 1, 101) if a + b + a * b <= 100})
V["r-bmt20"] = sum(1 for a in range(1, 60) for b in range(1, 200) for c in range(1, 2000) if a + b + c + a * b + b * c + a * c == a * b * c + 1)
cs = {}
for c in range(31):
    for w in range(31 - c): cs.setdefault(30 + 4 * c - w, set()).add(c)
V["r-aime84"] = min(t for t in cs if t > 80 and len(cs[t]) == 1)
assert all(len(cs[t]) > 1 for t in range(81, 119))
cnt = lambda n: sum(1 for x in range(1, n) for y in range(1, n) if n - 2 * x - 2 * y >= 1)
ns = [n for n in range(1, 60) if cnt(n) == 28]
V["r-ahsme89"] = pick(ns, [[14, 15], [15, 16], [16, 17], [17, 18], [18, 19]]); LETTER["1989-ahsme-27"] = ("D", None)

# ---- challenge ----
V["ch-aime94"] = len({4 * a + 10 * b + 19 * (94 - a - b) for a in range(95) for b in range(95 - a)})
V["ch-aime19"] = sum(n for n in range(2, 300) if frob([5, n, n + 1]) == 91)
pm = [(127, 24)]
while len(pm) < 2015: x, y = pm[-1]; pm.append((127 * x + 28 * 24 * y, 24 * x + 127 * y))
assert [a for a in range(1, 400000) if issq(28 * a * a + 1)] == [y for _, y in pm if y < 400000]
V["ch-mmaths15"] = sum(1 for m, a in pm if not issq(2 + 2 * m))
V["ch-pumac08"] = sum(1 for x in range(1, 40) for y in range(1, 40) for z in range(1, 40) if (x * x + 2) * (y * y + 3) * (z * z + 4) == 60 * x * y * z)
def sum_of_powers(m, terms, total):   # can `total` be written as a sum of `terms` powers of m?
    digits, t = 0, total                # fewest terms: the base-m digit sum; each split of m^e (e >= 1) adds m - 1
    while t: digits += t % m; t //= m
    return digits <= terms <= total and (terms - digits) % (m - 1) == 0
ms = [m for m in range(2, 5000) for x0 in range(0, 40) if sum_of_powers(m, 2011, m ** x0)]
V["ch-aime11"] = len(set(ms))
for m in range(2, 5):                   # sum_of_powers against a direct count of multisets of powers
    reach = {(0, 0)}
    for p in [m ** e for e in range(8) if m ** e <= 40]:
        new = set(reach)
        for k, T in reach:
            while T + p <= 40: k, T = k + 1, T + p; new.add((k, T))
        reach = new
    assert all(((k, T) in reach) == sum_of_powers(m, k, T) for k in range(1, 41) for T in range(1, 41))
def nsol(n): return sum(1 for y in range(n // 3 + 1) if (n - 3 * y) % 2 == 0)
V["ch-smt11"] = sum(n for n in range(0, 13000) if nsol(n) == 2011)
assert all(nsol(n) < 2011 for n in range(0, 12060)) and all(nsol(n) > 2011 for n in range(12068, 12080))

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-congr"] = sum(1 for x in range(1, 200) for y in range(1, 200) if 5 * y + 8 * x == 3 * x * y)

finish("number-theory-2/N2.8", V, LETTER)
