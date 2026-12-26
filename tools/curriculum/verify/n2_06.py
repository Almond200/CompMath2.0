#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.6 (Quadratic Residues and Modular Obstructions).

Every answer is recomputed by exhaustive search: residues by squaring every residue class, congruences by
trying every x, Diophantine equations by trying every value up to a proved bound, and point counts by
counting all pairs. Euler's criterion, Lagrange's theorem and the square-root-of-1 count are checked on all
small cases, never used. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_06.py
"""
import math, sys
from itertools import product
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
isp = sp.isprime
def sq(m): return sorted({x * x % m for x in range(m)})
def roots(f, m): return [x for x in range(m) if f(x) % m == 0]

# ---- theorems on small cases ----
assert sq(3) == [0, 1] and sq(4) == [0, 1] and sq(5) == [0, 1, 4] and sq(8) == [0, 1, 4]
assert sq(9) == [0, 1, 4, 7] and sq(16) == [0, 1, 4, 9] and sq(10) == [0, 1, 4, 5, 6, 9]
assert all(x * x % 8 == 1 for x in range(1, 1000, 2))
for p in sp.primerange(3, 200):                                                  # thm-half, thm-euler
    R = sq(p)[1:]; assert len(R) == (p - 1) // 2
    for a in range(1, p): assert pow(a, (p - 1) // 2, p) == (1 if a in R else p - 1)
    assert ((p - 1) in R) == (p % 4 == 1)                                       # cor-minus1
for m in range(2, 400):                                                         # thm-sq1
    f = sp.factorint(m); r = sum(1 for q in f if q > 2); e = f.get(2, 0)
    want = 2 ** r * (1 if e <= 1 else 2 if e == 2 else 4)
    assert len(roots(lambda x: x * x - 1, m)) == want
for p in (5, 7, 11, 13):                                                         # thm-lagrange on all cubics
    for c in product(range(p), repeat=3):
        assert len(roots(lambda x: x ** 3 + c[0] * x * x + c[1] * x + c[2], p)) <= 3
assert {x ** 3 % 7 for x in range(7)} == {0, 1, 6} and {x ** 3 % 9 for x in range(9)} == {0, 1, 8}   # lem-powres
assert {x ** 4 % 5 for x in range(5)} == {0, 1} and {x ** 4 % 16 for x in range(16)} == {0, 1}
s2 = {(a + b) % 8 for a in sq(8) for b in sq(8)}; s3 = {(a + b + c) % 8 for a in sq(8) for b in sq(8) for c in sq(8)}
assert 3 not in s2 and 6 not in s2 and 7 not in s2 and 7 not in s3             # cor-sums

# ---- N2.6.1 ----
V["open-11"] = len(sq(11))
def sum_sq(n, k):
    r = math.isqrt(n)
    return any(sum(t) == n for t in product([i * i for i in range(r + 1)], repeat=k))
not3 = [n for n in (2023, 2025, 2026, 2027) if not sum_sq(n, 3)]
assert not3 == [2023]; V["c-mod8"] = "A"
assert [n for n in range(1, 12) if math.isqrt(int("4" * n)) ** 2 == int("4" * n)] == [1]        # ex-utah20
assert all(not isp(p * p + 26) for p in sp.primerange(2, 5000))                                 # ex-amc18
assert all(any(isp(p * p + c) for p in sp.primerange(2, 100)) for c in (16, 24, 46, 96))
V["p-ajhsme90"] = "E"; LETTER["1990-ajhsme-4"] = ("E", 8)
assert 8 not in {x * x % 10 for x in range(10)}
p2009 = sp.nextprime(10 ** 2008)
V["p-umd09"] = "A"; LETTER["2009-umd-hsmc-part-i-14"] = ("A", p2009 * p2009 % 12)
V["p-smt14"] = math.gcd(*[p * p - 1 for p in sp.primerange(5, 2000)])
V["p-lehigh07"] = sum(1 for p in sp.primerange(2, 20000) if isp(p * p + 3 * p - 1))
V["p-mmaths16"] = max(p for p in sp.primerange(2, 20000) if all(isp(p * p + c) for c in (-8, -2, 10)))
cs = set()
for n in range(1, 64):
    m = n * n; ds = []
    while m: ds.append(m % 8); m //= 8
    if len(ds) == 4 and ds[1] == 3: cs.add(ds[0])
assert cs == {1}
V["p-ahsme82"] = "B"; LETTER["1982-ahsme-26"] = ("B", 1)
fs = 0; ok = []
for n in range(1, 60):
    fs += math.factorial(n)
    if math.isqrt(fs) ** 2 == fs: ok.append(n)
V["p-pumac09"] = sum(ok)
V["p-mod32"] = len(sq(32))

# ---- N2.6.2 ----
V["c-sq60"] = len(roots(lambda x: x * x - 1, 60)); assert roots(lambda x: x * x - 1, 60) == [1, 11, 19, 29, 31, 41, 49, 59]
assert roots(lambda x: x * x - 11, 35) == [9, 16, 19, 26]                                      # ex-sq11
assert [n for n in range(1, 500) if all((x * x - 1) % n == 0 for x in range(1, n + 1) if math.gcd(x, n) == 1)] == [1, 2, 3, 4, 6, 8, 12, 24]
V["p-bmmt17"] = min(x for x in range(2, 100) if x * x % 7 == 1)
V["p-sq120"] = len(roots(lambda x: x * x - 1, 120))
V["p-sq105"] = len(roots(lambda x: x * x - 4, 105))
V["p-chmmc16"] = min(n for n in range(1, 10000) if all(n % q for q in (5, 7, 11, 13))
                     and n * n % 5 < n * n % 7 < n * n % 11 < n * n % 13)
V["p-cmimc21"] = min(n for n in range(1, 2000) if len({i * i % n for i in range(1, 161)}) == 160)
for n, (i, j) in {321: (52, 55), 322: (16, 30), 323: (39, 56), 324: (24, 30), 325: (30, 35), 320: (40, 120)}.items():
    assert (j * j - i * i) % n == 0

# ---- N2.6.3 ----
V["c-euler"] = pow(3, 5, 11)
assert pow(5, 14, 29) == 1 and pow(2, 14, 29) == 28 and 11 * 11 % 29 == 5 and pow(10, 14, 29) == 28  # ex-euler29
assert sum(1 for p in sp.primerange(2, 100) if any((n * n + n + 1) % p == 0 for n in range(p))) == 12  # ex-chmmc10
V["p-euler17"] = pow(2, 8, 17)
V["p-minus1"] = sum(1 for p in sp.primerange(2, 100) if any((x * x + 1) % p == 0 for x in range(p)))
V["p-n2p1"] = sum(1 for n in range(1, 101) if (n * n + 1) % 13 == 0)
V["p-x4"] = len(roots(lambda x: x ** 4 - 1, 13))

# ---- N2.6.4 ----
assert not any((x ** 3 + 6 * x * x + 8 * x - 3 * y * y - 9 * y - 1) == 0 for x in range(-60, 60) for y in range(-500, 500))
assert all((x ** 3 + 6 * x * x + 8 * x) % 3 == 0 for x in range(3))                              # ex-utah17
ns = [n for n in range(1, 30) if math.isqrt(6 * (math.factorial(n) + 3) - 5) ** 2 == 6 * (math.factorial(n) + 3) - 5]
assert ns == [2, 3]                                                                               # ex-lehigh08
squares = sorted({2 ** a + 3 ** b for a in range(80) for b in range(60) if math.isqrt(2 ** a + 3 ** b) ** 2 == 2 ** a + 3 ** b})
assert squares == [4, 9, 25]                                                                      # ex-smt11
S = [(n - 1) ** 2 + n * n + (n + 1) ** 2 for n in range(-200, 200)]
assert not any(s % 3 == 0 for s in S) and any(s % 11 == 0 for s in S) and any(s % 7 == 0 for s in S) and any(s % 2 == 0 for s in S)
V["p-ahsme70"] = "B"
V["p-cube9"] = sum(1 for n in range(1, 101) if n % 9 not in {(a + b + c) % 9 for a in (0, 1, 8) for b in (0, 1, 8) for c in (0, 1, 8)})
P = list(sp.primerange(2, 12))
lp = {a ** 4 + b ** 4 + c ** 4 - 3 for a in P for b in P for c in P if isp(a ** 4 + b ** 4 + c ** 4 - 3)}
assert all(not isp(a ** 4 + b ** 4 + c ** 4 - 3) for a in sp.primerange(2, 60) for b in sp.primerange(2, 60) for c in sp.primerange(2, 60) if max(a, b, c) > 11)
assert len(lp) == 1; V["p-lehigh15"] = lp.pop()
sols = [(x, y, z) for x in range(-12, 13) for y in range(-12, 13) for z in range(-12, 13)
        if x * x - 3 * x * y + 2 * y * y - z * z == 31 and -x * x + 6 * y * z + 2 * z * z == 44 and x * x + x * y + 8 * z * z == 100]
assert sols == []; V["p-ahsme80"] = "A"
V["p-duke12"] = min(2 ** (2 * m + 1) - math.isqrt(2 ** (2 * m + 1)) ** 2 for m in range(2, 400))   # largest n with n^2 < 2^(2m+1)

# ---- N2.6.5 ----
assert [(A, B, C) for A in range(1, 10) for B in range(10) for C in range(10) if (10 * A + B) ** 2 + (10 * A + C) ** 2 == 1313] in ([(2, 3, 8), (2, 8, 3)],)
assert not any((x * x + y * y) % 3 == 0 and math.isqrt((x * x + y * y) // 3) ** 2 * 3 == x * x + y * y for x in range(1, 400) for y in range(1, 400))
V["c-test"] = "B"
V["p-col12"] = "E"; LETTER["2012-columbus-state-tournament-47"] = ("E", sum(1 for a in range(1, 45) for b in range(1, 45) for c in range(1, 45) if a * a + b * b + c * c == 2012))
V["p-lehigh13"] = sorted({x + y for x in range(1, 12) for y in range(1, 12) if x ** 4 + y ** 4 == 15266})[0]
assert len({x + y for x in range(1, 12) for y in range(1, 12) if x ** 4 + y ** 4 == 15266}) == 1
V["p-x23"] = sum(1 for x in range(1, 46) for y in range(1, 27) if x * x + 3 * y * y == 2026)
V["p-x3"] = sum(1 for x in range(1, 46) for y in range(1, 27) if x * x + 3 * y * y == 2028)

# ---- Review ----
V["r-mod45"] = len(sq(45))
V["r-sum3"] = min(n for n in range(1, 100) if not sum_sq(n, 3))
V["r-sq64"] = len(roots(lambda x: x * x - 1, 64))
V["r-sq1000"] = len(roots(lambda x: x * x - 1, 1000))
V["r-cube37"] = len(roots(lambda x: x ** 3 - 1, 37))
V["r-p101"] = min(p for p in sp.primerange(101, 1000) if any((n * n + 1) % p == 0 for n in range(p)))
nums = [4751006864295101, 3669517136205224, 2512339789576516, 1898732825398318, 5901643220186107]
sqs = [i for i, n in enumerate(nums) if math.isqrt(n) ** 2 == n]
assert sqs == [2]; V["r-utah16"] = "C"
V["r-lehigh02"] = max(len(str(s)) - len(str(s).rstrip("0")) for s in (1 + 2 ** n + 3 ** n + 4 ** n for n in range(1, 400)))
V["r-hmmt22"] = sum(p for p in sp.primerange(10, 100) if any(isp(q) for q in sp.primerange(2, 20000) if math.isqrt(100 * q + p) ** 2 == 100 * q + p))
prod = 1
SQI = {(n * n + n) % 103 for n in range(103)}
for x in range(1, 103):
    if x in SQI: prod = prod * x % 103
V["r-smt23"] = prod

# ---- Challenge ----
V["ch-hmmt14"] = sum(1 for m in range(1, 50) if any((pow(n, n + 1, m) + 1) % m == 0 for n in range(0, 4 * m * m + 4)))
x1 = min(x for x in range(1, 7 ** 1 + 1) if (x * x - 2) % 7 == 0)
x2 = min(x for x in range(1, 7 ** 2 + 1) if (x * x - 2) % 49 == 0)
x3 = min(x for x in range(1, 7 ** 3 + 1) if (x * x - 2) % 343 == 0)
V["ch-cmimc19"] = x1 + x2 + x3
cnt = 0
for a in range(17):
    for b in range(17):
        N = sum(1 for x in range(17) for y in range(17) if (y * y - x ** 3 - a * x - b) % 17 == 0)
        cnt += N % 2 == 0
V["ch-pumac17"] = cnt
V["ch-pumac25"] = sum(1 for x in range(47) for y in range(1, 47) if (y * y - (x * x - 4 * x + 1) * (x ** 3 - 6 * x * x + 16)) % 47 == 0)
p = 2017
from collections import Counter
cntsq = Counter(a * a % p for a in range(1, p))
pair = Counter()
for u, cu in cntsq.items():
    for w, cw in cntsq.items(): pair[(u + w) % p] += cu * cw
N = sum(cu * pair[(-u) % p] for u, cu in cntsq.items())
assert N == (p - 1) * (p - 5)
V["ch-cmimc17"] = N % 1000
def ways4(n):   # unordered multisets {a,b,c,d} of positive integers with a^2+b^2+c^2+d^2 = n
    r = math.isqrt(n); k = 0
    for a in range(1, r + 1):
        for b in range(a, r + 1):
            for c in range(b, r + 1):
                e = n - a * a - b * b - c * c
                if e < c * c: break
                d = math.isqrt(e); k += d * d == e
    return k
assert [ways4(4 ** k) for k in range(1, 7)] == [1] * 6
assert not any(sum(x * x for x in t) % 8 == 0 and any(x % 2 for x in t) for t in product(range(8), repeat=4))
V["ch-pumac12"] = 1

LETTER = {k: (l, sp.nsimplify(val)) for k, (l, val) in LETTER.items()}
assert [m for m in (3, 4, 5, 9) if not any((x**3 + 9*y - 4) % m == 0 for x in range(m) for y in range(m))] == [9]; V["c-modulus"] = "D"
finish("number-theory-2/N2.6", V, LETTER)
