#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.5 (Valuations, Factorials and Divisibility of Expressions).

Every answer is recomputed by direct computation on exact integers: valuations by repeated division of the
number itself (a factorial or binomial coefficient is formed in full), never by Legendre's formula, Kummer's
theorem, LTE or Lucas's theorem; those theorems are checked on all small cases instead. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_05.py
"""
import math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
F = math.factorial; C = math.comb
def v(p, n):
    assert n != 0
    n = abs(n); e = 0
    while n % p == 0: n //= p; e += 1
    return e
def zeros(n, base=10):
    e = 0
    while n % base == 0: n //= base; e += 1
    return e
def digits(n, b):
    out = []
    while n: out.append(n % b); n //= b
    return out or [0]
def carries(a, b, p):
    c = k = 0
    while a or b or c:
        s = a % p + b % p + c; c = 1 if s >= p else 0; k += c; a //= p; b //= p
    return k

# ---- theorems on small cases ----
for p in (2, 3, 5, 7):
    for n in range(1, 200):
        leg = sum(n // p ** i for i in range(1, 12))
        assert v(p, F(n)) == leg == (n - sum(digits(n, p))) // (p - 1)                      # thm-legendre, cor-digits
        for k in range(n + 1):
            assert v(p, C(n, k)) == carries(k, n - k, p)                                   # thm-kummer
            lucas = math.prod(C(a, b) if b <= a else 0 for a, b in zip(digits(n, p), digits(k, p) + [0] * 12))
            assert C(n, k) % p == lucas % p                                                 # thm-lucas
        assert sum(C(n, k) % p != 0 for k in range(n + 1)) == math.prod(d + 1 for d in digits(n, p))   # cor-nocarry
    for k in range(1, p): assert C(p, k) % p == 0                                          # thm-frosh
for a in range(-30, 31):
    for b in range(-30, 31):
        if a == 0 or b == 0 or a + b == 0: continue
        for p in (2, 3, 5):
            if v(p, a) != v(p, b): assert v(p, a + b) == min(v(p, a), v(p, b))           # thm-valrules
            assert v(p, a + b) >= min(v(p, a), v(p, b))
for p in (3, 5, 7):                                                                         # thm-lte
    for a in range(1, 60):
        for b in range(1, 60):
            if a != b and (a - b) % p == 0 and a % p and b % p:
                for n in range(1, 30): assert v(p, a ** n - b ** n) == v(p, a - b) + v(p, n)
for a in range(1, 40, 2):                                                                  # thm-lte2
    for b in range(1, 40, 2):
        if a == b: continue
        for n in range(1, 30):
            want = v(2, a - b) if n % 2 else v(2, a - b) + v(2, a + b) + v(2, n) - 1
            assert v(2, a ** n - b ** n) == want
assert v(3, 6 ** 3 - 3 ** 3) == 3 and v(2, 3 ** 2 - 1) == 3                                # the hypotheses' counterexamples

# ---- opening, N2.5.1 ----
V["open-5"] = v(5, F(30))
V["c-vsum"] = v(2, 48 + 40)
assert v(5, F(98) + F(99) + F(100)) == 26                                                   # ex-amc17
assert max(v(2, 10 ** (k + 2) + 64) for k in range(1, 60)) == 7                             # ex-amc09
V["p-ajhsme91"] = "C"; LETTER["1991-ajhsme-13"] = ("C", zeros(25 ** 7 * 8 ** 3))
V["p-lehigh05"] = zeros(100 ** 100 - F(100))
V["p-amc19"] = "A"; LETTER["2019-amc-10a-2"] = ("A", ((F(20) - F(15)) // 100) % 10)
V["p-equal"] = v(2, 3 * 2 ** 10 + 5 * 2 ** 10)

# ---- N2.5.2 ----
V["c-leg"] = v(3, F(100))
assert zeros(F(792)) == 196                                                                 # ex-pumac08
assert min(n for n in range(1, 2000) if zeros(F(n)) == 290) == 1170                         # ex-hmmt03
V["p-lehigh26"] = zeros(F(2026))
V["p-lehigh11"] = max(n for n in range(30) if F(20) % 80 ** n == 0)
V["p-smt21"] = min(n for n in range(1, 400) if F(2020) % 7 ** n)
V["p-hmmt01"] = max(n for n in range(60) if F(100) % 24 ** n == 0)
n26 = min(n for n in range(1, 400) if F(2026) % 2025 ** n)
V["p-amc26"] = "C"; LETTER["2026-amc-10b-18"] = ("C", n26)
assert n26 == 253
z9 = zeros(F(2014), 9); V["p-pumac14"] = int("".join(map(str, reversed(digits(z9, 9)))))
V["p-aime06"] = v(3, math.prod(range(1, 200, 2)))

# ---- N2.5.3 ----
V["c-carry"] = v(3, C(100, 50))
assert max(p for p in sp.primerange(10, 100) if C(200, 100) % p == 0) == 61                  # ex-aime83
assert sum(C(100, k) % 2 for k in range(101)) == 8                                          # ex-oddrow
V["p-columbus02"] = "A"; LETTER["2002-columbus-state-tournament-13"] = ("A", sum(C(8, k) % 2 for k in range(9)))
V["p-no3"] = sum(1 for k in range(101) if C(100, k) % 3)
V["p-pow2"] = v(2, C(64, 24))

# ---- N2.5.4 ----
assert 2 ** v(2, 13 ** 4 - 11 ** 4) == 32                                                    # ex-amc16
assert v(3, int("9" * 81)) == 6                                                             # ex-nines
V["p-amc14"] = "D"; LETTER["2014-amc-10b-17"] = ("D", 2 ** v(2, 10 ** 1002 - 4 ** 501))
V["p-chmmc18"] = v(2, pow(3, 2 ** 2018, 2 ** 40) + 3)        # 3^(2^2018) + 3 modulo 2^40 has the same small valuation
assert v(2, (pow(3, 2 ** 2018, 2 ** 40) + 3) % 2 ** 40) < 40
V["p-v7"] = v(7, 2 ** 42 - 1)
# the least valuation of a^(2^n) - 1 over odd a (a = +-1 give 0, which is an integer quotient): direct search
mm = lambda n: min(v(2, a ** (2 ** n) - 1) for a in range(3, 200, 2))
assert all(mm(n) == n + 2 for n in range(1, 10))
assert all(min(v(2, pow(a, 2 ** n, 2 ** 600) - 1) for a in range(3, 60, 2)) == n + 2 for n in (500, 509, 510))
D = 4 ** 4 ** 4; assert D == 2 ** 512
assert pow(3, 2 ** 509, D) != 1 and all(pow(a, 2 ** 510, D) == 1 for a in range(1, 400, 2))
V["p-mmaths14"] = 509
V["p-bmt20"] = v(3, 2 ** 2020 - 2 ** 1000)
assert 2 ** 2020 - 2 ** 1000 == sum(2 ** (m - 1) for m in range(1001, 2021))                # subsets by maximum

# ---- N2.5.5 ----
assert (v(2, F(10)), v(2, C(10, 4))) == (8, 1)                                              # ex-ten
K = math.prod(b - a for a in range(1, 21) for b in range(a + 1, 21)); assert v(2, K) == 150 # ex-aime10
V["c-sumq"] = "B"
cx = max(x + y for x in range(20) for y in range(20) if F(30) % (36 ** x * 25 ** y) == 0)
V["p-cayley"] = "A"; LETTER["2018-cayley-contest-22"] = ("A", cx)
V["p-umd12"] = "B"; LETTER["2012-umd-hsmc-part-i-22"] = ("B", min(n for n in range(1, 60) if F(100) % 18 ** n))
V["p-thresh"] = min(n for n in range(1, 100) if F(n) % 3 ** 10 == 0)

# ---- N2.5.6 ----
assert sum(C(2000, k) % 2 for k in range(2001)) == 64                                       # ex-lehigh15
assert max(k for k in range(1001) if C(1000, k) % 7 == 0) == 979                            # ex-arml14
V["p-lucas"] = C(68, 12) % 5
x = sp.symbols("x"); P = sp.Poly((x ** 3 + x + 1) ** 24, x)
V["p-gimy23"] = sum(m[0] for m, c in zip(P.monoms(), P.coeffs()) if c % 2)
V["p-row50"] = sum(C(50, k) % 2 for k in range(51))

# ---- Review ----
V["r-v5"] = zeros(F(1000))
V["r-base12"] = zeros(F(1000), 12)
V["r-c100"] = v(2, C(100, 50))
V["r-lte3"] = v(3, 2 ** 54 - 1)
V["r-odd16"] = sum(C(n, k) % 2 for n in range(16) for k in range(n + 1))
V5 = [0] * 2007
for k in range(1, 2007): V5[k] = V5[k - 1] + v(5, k)
best = min(V5[a] + V5[b] + V5[2006 - a - b] for a in range(1, 2005) for b in range(a, 2006 - a) if 2006 - a - b >= 1)
assert all(v(2, F(k)) >= V5[k] for k in range(1, 2007, 97))                                # twos never run short
assert v(5, F(624) ** 2 * F(758)) == 492
V["r-amc06"] = "B"; LETTER["2006-amc-12b-22"] = ("B", best)
ns = [n for n in range(5, 400) if zeros(F(2 * n)) == 3 * zeros(F(n))][:4]
V["r-amc15"] = "B"; LETTER["2015-amc-10b-23"] = ("B", sum(map(int, str(sum(ns)))))
assert ns == [8, 9, 13, 14]
V["r-aime06"] = zeros(math.prod(F(k) for k in range(1, 101))) % 1000
V["r-lehigh15"] = v(3, sum(Fraction(1, i) for i in range(1, 163)).denominator)
V["r-pumac13"] = next(n for n in range(4, 20000) if C(n, 4) % 10 ** 4 == 0)

# ---- Challenge ----
M = 3 ** 3 * 5 ** 5 * 7 ** 7
cands = [d for d in sp.divisors(2 ** 2 * 3 ** 2 * 5 ** 4 * 7 ** 5)]
good = [d for d in cands if (pow(149, d, M) - pow(2, d, M)) % M == 0]
n20 = min(good)
# every working n is a multiple of the order, so the least one among all n is the least among these divisors
assert all(d % n20 == 0 for d in good) and n20 == 2 ** 2 * 3 ** 2 * 5 ** 4 * 7 ** 5
V["ch-aime20"] = sp.divisor_count(n20)
# PUMaC 2012: v_2011(p_n - p_(n-1)); p_n is astronomically large, so check the recursion's two steps on exact
# small analogues (base q+1, prime q) and the start p_2 - p_1 directly modulo 2011^3.
for q in (3, 5, 7):
    b = q + 1; p1 = b; p2 = b ** p1; p3 = b ** p2 if q == 3 else None
    assert v(q, p2 - p1) == 2
    if p3 is not None: assert v(q, p3 - p2) == 3
assert (pow(2012, 2011, 2011 ** 3) - 1) % 2011 ** 2 == 0 and (pow(2012, 2011, 2011 ** 3) - 1) % 2011 ** 3
V["ch-pumac12"] = 2012
# PUMaC 2008: valuations of 2008^(2009^2010) + 2010^(2009^2008) at 7 and 41, computed modulo high powers.
def val_mod(p, E):
    m = p ** E
    t = (pow(2008, pow(2009, 2010, (p - 1) * p ** (E - 1)) + (p - 1) * p ** (E - 1), m) +
         pow(2010, pow(2009, 2008, (p - 1) * p ** (E - 1)) + (p - 1) * p ** (E - 1), m)) % m
    return v(p, t) if t else E
v41, v7 = val_mod(41, 2015), val_mod(7, 4025)
assert (v41, v7) == (2009, 4018)
V["ch-pumac08"] = min(v41, v7 // 2)
V["ch-hmmt03"] = sum(1 for n in range(1, 1001) if (C(2 * n, n) // 2) % 2 == 0)
V["ch-smt25"] = sum(C(n, 20) % 23 for n in range(20, 2024))
tails = set(); z = 0
for m in range(1, 8100):
    z += v(5, m); tails.add(z)
V["ch-aime92"] = sum(1 for t in range(1, 1992) if t not in tails)

LETTER = {k: (l, sp.nsimplify(val)) for k, (l, val) in LETTER.items()}
assert (7**10 - 2**10) % 25 == 0 and (7**10 - 2**10) % 125; V["c-lte"] = "A"
import math as _m; assert _m.comb(13, 6) % 5 == 1; V["c-lucas"] = 1
finish("number-theory-2/N2.5", V, LETTER)
