#!/usr/bin/env python3
"""Independent verification of the Number Theory II Review set
(js/data/curriculum/number-theory-2/review.js). Each answer is recomputed by direct search, exact big-integer
arithmetic or a count over residues, not by the argument the written solution gives; then common.finish
compares the file's answers and the archive's stored keys.

usage: python3 tools/curriculum/verify/n2_review.py
"""
import math, sys
from fractions import Fraction as F
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}

# 2011 AMC 12B 15: two-digit factors of 2^24 - 1.
V["rv-amc11"] = sum(1 for d in range(10, 100) if (2**24 - 1) % d == 0)
LETTER["2011-amc-12b-15"] = ("D", 12)
# 2017 AMC 10B 23: 123456789101112...4344 mod 45.
V["rv-amc17"] = int("".join(str(i) for i in range(1, 45))) % 45
LETTER["2017-amc-10b-23"] = ("C", 9)
# 2002 Lehigh 33: 4^x - 9^y = 55 in nonnegative integers (beyond x = 20 the gap 4^x - 9^y can't be 55: checked
# by the size of the nearest power of 9 below).
V["rv-lehigh02"] = sum(1 for x in range(0, 60) for y in range(0, 60) if 4**x - 9**y == 55)
# 2018 HMMT February A&NT 3: primes p with 5p = floor(n^2/5).
ps = sorted({n * n // 5 // 5 for n in range(1, 200000) if (n * n // 5) % 5 == 0 and sp.isprime(n * n // 5 // 5)})
assert len(ps) == 2, ps
V["rv-hmmt18"] = sum(ps)
# 2006 AIME I 3: least N with N = 29 * (N without its leftmost digit).
V["rv-aime06"] = next(N for N in range(10, 10**7) if 29 * int(str(N)[1:]) == N)
# 2013 ARML I-9: least base b with 16_b prime and 97_b a square (the digit 9 needs b >= 10).
V["rv-arml13"] = next(b for b in range(10, 10**5) if sp.isprime(b + 6) and math.isqrt(9 * b + 7) ** 2 == 9 * b + 7)
# 2010 AIME I 5: a > b > c > d, a+b+c+d = 2010, a^2-b^2+c^2-d^2 = 2010; count values of a.
vals = set()
for a in range(4, 2010):
    for b in range(1, a):
        s = 2010 - a - b
        if s < 3: break
        rest = 2010 - (a - b) * (a + b)
        if rest <= 0 or rest % s: continue
        t = rest // s                     # c - d
        if (s + t) % 2: continue
        c, d = (s + t) // 2, (s - t) // 2
        if b > c > d >= 1: vals.add(a)
V["rv-aime10"] = len(vals)
# 2012 HMMT November Theme 5: repeated base-12 digit sums of 7^(6^(5^(4^(3^(2^1))))).
def tower_mod(base, exps, m):
    """base^(e1^(e2^...)) mod m, for a tower whose exponent is far larger than log2(m)."""
    if m == 1: return 0
    if not exps: return base % m
    lam = int(sp.reduced_totient(m))
    e = tower_mod(exps[0], exps[1:], lam) + 50 * lam   # exponent is huge: reduce mod lambda, keep it large
    return pow(base, e, m)
def digital_root12(n):
    while n >= 12: n = sum(int(c, 12) for c in sp.ntheory.digits(n, 12)[1:] and [format(x, "x") for x in sp.ntheory.digits(n, 12)[1:]])
    return n
# The value is too big to write out; its residue mod 11 decides its repeated base-12 digit sum. Check the
# digit-sum rule on small powers first, then apply it.
for k in range(1, 300):
    v, r = 7**k, None
    while v >= 12:
        v = sum(sp.ntheory.digits(v, 12)[1:])
    assert v % 11 == pow(7, k, 11) or (v == 11 and pow(7, k, 11) == 0)
r = tower_mod(7, [6, 5, 4, 3, 2, 1], 11)
V["rv-hmmt12"] = r if r else 11
# 2018 MMATHS 10: primes p dividing sigma(37^p p^37).
def sigma_mod(p):
    s1 = sum(pow(37, i, p) for i in range(p + 1)) % p
    s2 = sum(pow(p, j, p) for j in range(38)) % p
    return s1 * s2 % p
V["rv-mmaths18"] = sum(p for p in sp.primerange(2, 20000) if sigma_mod(p) == 0)
# 2006 Lehigh 32: product of the divisors of 60^5 is 60^e.
N = 60**5
prod = 1
for d in sp.divisors(N): prod *= d
e = 0
while prod % 60 == 0: prod //= 60; e += 1
assert prod == 1
V["rv-lehigh06"] = e
# 2004 AIME II 8: divisors of 2004^2004 = 2^4008 3^2004 167^2004 with exactly 2004 divisors.
V["rv-aime04"] = sum(1 for a in range(4009) for b in range(2005) if 2004 % ((a + 1) * (b + 1)) == 0
                     and 2004 // ((a + 1) * (b + 1)) - 1 <= 2004)
# 2018 SMT Discrete 8: least n = a^2 - b^2 in at least 12 ways with a, b positive.
def reps(n):
    return sum(1 for a in range(1, n + 1) if a * a > n and math.isqrt(a * a - n) ** 2 == a * a - n and a * a - n > 0)
V["rv-smt18"] = next(n for n in range(1, 5000) if reps(n) >= 12)
# 2008 PUMaC NT A5: last two digits of f(17)+f(18)+f(19)+f(20), f(x) = x^(x^(x^x)).
V["rv-pumac08"] = sum(tower_mod(x, [x, x, x], 100) for x in (17, 18, 19, 20)) % 100
# 2019 AMC 10A 25: n in 1..50 with (n^2-1)!/(n!)^n an integer.
V["rv-amc19"] = sum(1 for n in range(1, 51) if math.factorial(n * n - 1) % math.factorial(n) ** n == 0)
LETTER["2019-amc-10a-25"] = ("D", 34)
# 2009 PUMaC NT A7: the largest p/q < 1257/2009 with q <= 2009.
best = F(0)
for q in range(1, 2010):
    p = (1257 * q - 1) // 2009
    if p > 0 and F(p, q) > best: best = F(p, q)
V["rv-pumac09"] = best.numerator + best.denominator
# 2005 AIME I 12: S(n) = tau(1)+...+tau(n); |#odd - #even| for n <= 2005.
S, odd = 0, 0
for n in range(1, 2006):
    S += sp.divisor_count(n); odd += S % 2
V["rv-aime05"] = abs(odd - (2005 - odd))
# 2013 AIME II 6: least N with no square in 1000N, ..., 1000N + 999.
V["rv-aime13"] = next(N for N in range(1, 10**4) if math.isqrt(1000 * N + 999) == math.isqrt(1000 * N - 1))
# 2018 PUMaC NT A5: product of 2^i + 5, i = 1..1903, mod 1000.
r = 1
for i in range(1, 1904): r = r * (2**i + 5) % 1000
V["rv-pumac18"] = r
# 2023 PUMaC NT A8: S_n = S_{n-1} + 5 S_{n-2}; the five smallest primes p with p | S_{p-1}.
found = []
for p in sp.primerange(2, 1000):
    a, b = 0, 1
    for _ in range(p - 2): a, b = b, (b + 5 * a) % p
    s = b if p >= 2 else a        # S_{p-1}
    if p == 2: s = 1              # S_1 = 1
    if s % p == 0: found.append(p)
    if len(found) == 5: break
V["rv-pumac23"] = sum(found)
# 2016 CMIMC NT 6: tasty residues a of 2016 (1 < a < 2016, a^m = a mod 2016 for some m > 1).
def tasty(a, n=2016):
    x = a * a % n
    for _ in range(2, 4100):
        if x == a: return True
        x = x * a % n
    return False
V["rv-cmimc16"] = sum(1 for a in range(2, 2016) if tasty(a))
# 2020 BMT Discrete 10: psi(n) = number of residues x^2 + x takes mod n.
tot = sum(len({(x * x + x) % (3**i * 5**j) for x in range(3**i * 5**j)}) for i in range(5) for j in range(5))
V["rv-bmt20"] = sum(sp.primefactors(tot))
# 2023 MMATHS 8: pairs (m, n) in [0, 2023]^2 with m^2 = sum over d | 2023 of n^d mod 2024.
sq = [0] * 2024
for m in range(2024): sq[m * m % 2024] += 1
ds = sp.divisors(2023)
V["rv-mmaths23"] = sum(sq[sum(pow(n, d, 2024) for d in ds) % 2024] for n in range(2024))
# 2022 PUMaC NT A5: sweet numbers l. With n = D*10^k + m (D the leading digit, m < 10^k, k digits kept),
# n = m*l means D*10^k = m(l-1). Brute-force the set of l - 1 up to a bound, check it is {t * 2^a 5^c > t :
# t in {1,3,7,9}} there, then sum 1/(l-1) over that set exactly.
LIM = 20000
brute = {v for v in range(1, LIM) for D in range(1, 10) for k in range(1, 12)
         if (D * 10**k) % v == 0 and 1 <= D * 10**k // v < 10**k}
form = {t * 2**a * 5**c for t in (1, 3, 7, 9) for a in range(16) for c in range(8) if (a, c) != (0, 0)}
assert brute == {v for v in form if v < LIM}
tot = (F(1) + F(1, 3) + F(1, 7) + F(1, 9)) * (F(2) * F(5, 4) - 1)
V["rv-pumac22"] = tot.numerator + tot.denominator
# 2025 HMMT February A&NT 6: r = (2017^(2025!) - 1) mod 2025!; r / 2025!.
Fct = math.factorial(2025)
V["rv-hmmt25"] = sp.Rational((pow(2017, Fct, Fct) - 1) % Fct, Fct)
# 2024 HMMT February A&NT 7: d = gcd of P(n) = prod (n - k^3), k = 1..40, over n > 2023; count prime factors.
g = 0
for n in range(2024, 2024 + 6000):
    P = 1
    for k in range(1, 41): P *= n - k**3
    g = math.gcd(g, P)
V["rv-hmmt24"] = sum(sp.factorint(g).values())
# 2023 BMT Discrete 10: floor(alpha^1000) mod 997, alpha the positive root of x^2 - 3x - 2.
from decimal import Decimal, getcontext
getcontext().prec = 1200   # 552 digits before the point and beta^1000 ~ 10^-252 after it
alpha = (Decimal(3) + Decimal(17).sqrt()) / 2
V["rv-bmt23"] = int(alpha ** 1000) % 997

for k, v in V.items(): print(k, v)
finish("number-theory-2/review", V, LETTER)
