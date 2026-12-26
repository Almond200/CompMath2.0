#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.4 (Euler's Totient Function and Arithmetic Functions).

Every answer is recomputed by direct computation (gcd counts over the stated range, exact fractions, divisor
lists, exhaustive search for orders and inverse totients), never by the chapter's formulas; the theorems are
checked on all small n. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_04.py
"""
import math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def phi(n): return sum(1 for k in range(1, n + 1) if math.gcd(k, n) == 1)
def divisors(n): return [d for d in range(1, n + 1) if n % d == 0]
def tau(n): return len(divisors(n))
def sig(n): return sum(divisors(n))
def order(a, m):
    assert math.gcd(a, m) == 1
    return next(d for d in range(1, m + 1) if pow(a, d, m) == 1)
def lcm(*xs): return math.lcm(*xs)

# ---- theorems on all small n ----
for n in range(1, 300):
    ps = sp.primefactors(n)
    assert phi(n) == n * math.prod(Fraction(p - 1, p) for p in ps)                                     # thm-phiformula
    assert sum(phi(d) for d in divisors(n)) == n                                                       # thm-gauss
    if n >= 2: assert 2 * sum(k for k in range(1, n + 1) if math.gcd(k, n) == 1) == n * phi(n)         # thm-unitsum
    if n >= 3: assert phi(n) % 2 == 0
for m in range(1, 40):
    for n in range(1, 40):
        if math.gcd(m, n) == 1:                                                                        # thm-multfn
            assert (phi(m * n), tau(m * n), sig(m * n)) == (phi(m) * phi(n), tau(m) * tau(n), sig(m) * sig(n))
            f = lambda k: phi(k) * k                                                                   # thm-divsumfn, one instance
            F = lambda k: sum(f(d) for d in divisors(k))
            assert F(m * n) == F(m) * F(n)
assert (phi(4), tau(4), sig(4)) == (2, 3, 7)
for n in range(2, 300):                                                                                # thm-lcmexp
    L = lcm(*[phi(p ** e) for p, e in sp.factorint(n).items()])
    assert all(L % order(a, n) == 0 for a in range(1, n) if math.gcd(a, n) == 1)
for p in sp.primerange(2, 80):                                                                         # thm-ordcount
    for d in divisors(p - 1):
        assert sum(1 for a in range(1, p) if order(a, p) == d) == phi(d)

# ---- prose ----
assert phi(36) == 12 and phi(105) == 48 and pow(2, phi(12), 12) == 4 and phi(8) == 4
assert {order(a, 8) for a in (3, 5, 7)} == {2}
assert [sum(1 for a in range(1, 13) if order(a, 13) == d) for d in (1, 2, 3, 4, 6, 12)] == [1, 1, 2, 2, 2, 4]
assert 60 - (30 + 20 + 12) + (10 + 6 + 4) - 2 == 16 == phi(60)
assert lcm(phi(4), phi(3), phi(5)) == 4 and order(7, 60) == 4 and order(11, 60) == 2 and pow(7, 100, 60) == 1
assert max(order(a, 60) for a in range(1, 60) if math.gcd(a, 60) == 1) == 4
assert sum(Fraction(k, 60) for k in range(1, 60) if math.gcd(k, 60) == 1) == 8
assert lcm(phi(9), phi(7)) == 6 and phi(63) == 36 and pow(2, 6, 63) == 1

# ---- N2.4.1 ----
V["open-36"] = sum(1 for k in range(1, 37) if math.gcd(k, 36) == 1)
V["c-phi84"] = phi(84)
assert sum(1 for k in range(1, 2021) if math.gcd(k, 2021) == 1) == 1932                                 # ex-smt21g6
assert sum(1 for k in range(1, 1008) if math.gcd(k, 2015 - k) == 1) == 720                              # ex-pumac14
V["p-mbmt24"] = sum(1 for k in range(1, 23) if math.gcd(k, 23) == 1)
V["p-phi1001"] = sum(1 for k in range(1, 1001) if math.gcd(k, 1001) == 1)
V["p-red72"] = sum(1 for k in range(1, 72) if Fraction(k, 72).denominator == 72)
V["p-int1000"] = sum(1 for k in range(1, 1001) if math.gcd(k, 30) == 1)
V["p-phipk"] = phi(243)

# ---- N2.4.2 ----
V["c-mult"] = phi(13 * 11); assert phi(13) == 12 and phi(11) == 10
assert [2 ** a * 3 ** b for a in range(12) for b in range(8) if sig(2 ** a * 3 ** b) == 1815] == [648]   # ex-pumac11
def liou(d): return (-1) ** sum(sp.factorint(d).values())
assert sum(sum(liou(d) for d in divisors(i)) for i in range(1, 2020)) == 44                           # ex-pumac19
amc21 = Fraction(sig(768), 768) - Fraction(sig(384), 384); assert amc21 == Fraction(1, 192)
V["p-amc21"] = "B"; LETTER["2021-fall-amc-12b-12"] = ("B", amc21)
V["p-hmmt02"] = sum(d for d in divisors(1000) if d % 2 == 0)
s28 = [n for n in range(1, 29) if sig(n) == 28]; assert s28 == [12]; V["p-pumac10s"] = max(s28)
smt = [n for n in range(1, 5000) if tau(n) == 4 and sig(n) == 2112 and phi(n) == 1932]
assert smt == [2021]; V["p-smt21"] = sig(2021) - 2021
s186 = [n for n in range(1, 187) if sig(n) == 186]; assert s186 == [80, 122]; V["p-pumac22"] = sum(s186)

# ---- N2.4.3 ----
V["c-lcm72"] = lcm(phi(8), phi(9)); assert max(order(a, 72) for a in range(1, 72) if math.gcd(a, 72) == 1) == 6
assert pow(2, 1000, 63) == 16                                                                          # ex-ord63
d13 = math.gcd(2 ** (30 ** 2) - 2, 2 ** (30 ** 3) - 2); assert d13 == 2 * (2 ** 29 - 1)              # the same reduction with 30^2, 30^3
for a in range(2, 7):
    for m in range(1, 13):
        for n in range(1, 13): assert math.gcd(a ** m - 1, a ** n - 1) == a ** math.gcd(m, n) - 1
assert math.gcd(30 ** 10 - 1, 30 ** 45 - 1) == 30 ** 5 - 1
assert (2 * (pow(2, 30 ** 5 - 1, 2013) - 1)) % 2013 == 2012 and lcm(2, 10, 60) == 60                   # ex-pumac13g
assert (30 ** 5) % 1200 == 0
V["c-ord17"] = sum(1 for a in range(1, 17) if order(a, 17) == 8)
assert [a for a in range(1, 13) if order(a, 13) == 4] == [5, 8]
V["p-7pow"] = pow(7, 2026, 72); assert pow(7, 6, 72) == 1
V["p-pr61"] = sum(1 for a in range(1, 61) if order(a, 61) == 60)
V["p-ord6"] = sum(1 for a in range(1, 31) if order(a, 31) == 6)
N = 2024 ** 2 - 1
V["p-smt24"] = sum(1 for n in sp.divisors(N) if pow(2024, 2, n) == 1 % n and (2024 - 1) % n != 0)

# ---- N2.4.4 ----
V["c-phisum"] = sum(phi(d) for d in divisors(36))
assert [n for n in range(1, 500) if phi(n) == 8] == [15, 16, 20, 24, 30]                              # ex-inv8
assert sum(n for n in range(2, 100) if n % phi(n) == 0) == 492                                         # ex-cmimc18
V["p-bmmt22"] = sum(k for k in range(1, 198) if math.gcd(k, 198) == 1)
k8 = math.prod(sp.primerange(2, 20)); assert len(list(sp.primerange(2, 20))) == 8
fk = sum(math.gcd(i, k8) for i in range(1, k8 + 1)); V["p-mbmt26"] = int(sp.divisor_count(fk))
Ncol = Fraction(sum(n for n in range(1, 2022) if math.gcd(n, 2022) == 1), 2022); assert Ncol == 336
V["p-columbus22"] = "D"; LETTER["2022-columbus-state-tournament-2"] = ("D", sum(map(int, str(Ncol.numerator))))
s12 = [n for n in range(1, 500) if phi(n) == 12]; assert s12 == [13, 21, 26, 28, 36, 42]; V["p-inv12"] = len(s12)

# ---- N2.4.5 ----
V["c-units"] = "B"; assert {order(a, 84) for a in range(1, 84) if math.gcd(a, 84) == 1} == {1, 2, 3, 6}
assert all(pow(a, 4, 60) == 1 for a in range(1, 60) if math.gcd(a, 60) == 1)
assert not all(pow(a, 2, 60) == 1 for a in range(1, 60) if math.gcd(a, 60) == 1)
assert 16 not in {order(a, 60) for a in range(1, 60) if math.gcd(a, 60) == 1}
assert sum(1 for a in range(1, 11) for b in range(1, 11) if math.gcd(a, b) == 1) == 63 == 1 + 2 * sum(phi(n) for n in range(2, 11))  # ex-smt11
c21 = sum(Fraction(k, 2021) for k in range(0, 2022) if Fraction(k, 2021).denominator == 2021)
V["p-columbus21"] = "B"; LETTER["2021-columbus-state-tournament-24"] = ("B", c21)
V["p-frac60"] = sum(Fraction(k, 60) for k in range(1, 60) if math.gcd(k, 60) == 1)

# ---- Review ----
V["r-phi1000"] = phi(1000)
V["r-sigma360"] = sig(360)
V["r-80"] = pow(3, 2026, 80)
V["r-ord10"] = sum(1 for a in range(1, 41) if order(a, 41) == 10)
V["r-sumunits100"] = sum(k for k in range(1, 100) if math.gcd(k, 100) == 1)
s24 = [n for n in range(1, 400) if phi(n) == 24]
assert s24 == [35, 39, 45, 52, 56, 70, 72, 78, 84, 90]; V["r-inv24"] = max(s24)
V["r-half"] = sum(1 for n in range(1, 1001) if 2 * phi(n) == n)
tot = 0
for d in divisors(math.factorial(8)):
    a = b = 1
    for p, e in sp.factorint(d).items(): a *= p ** (e // 2); b *= p ** (e % 2)
    assert a * a * b == d
    tot += a + b
V["r-hmmt23"] = tot
n10 = math.prod(sp.primerange(2, 30)); assert len(list(sp.primerange(2, 30))) == 10
S = sum(int(sp.totient(x)) * y for x in sp.divisors(n10) for y in sp.divisors(n10 // x))
assert S % n10 == 0; V["r-hmmt21"] = S // n10
V["r-lehigh21"] = sum(1 for n in range(1, 2021) if n % phi(n) == 0)
f = {1: 1}
def Fv(n):
    if n not in f: f[n] = 1 - sum(d * Fv(n // d) for d in sp.divisors(n) if d > 1)
    return f[n]
assert all(Fv(n) == math.prod(1 - p for p in sp.primefactors(n)) for n in range(1, 300))
V["r-amc23"] = "B"; LETTER["2023-amc-12a-22"] = ("B", Fv(2023))

# ---- Challenge ----
sq = [n for n in range(1, 5000) if math.isqrt(n * int(sp.totient(n))) ** 2 == n * int(sp.totient(n))]
assert sq == [1]; V["ch-pumac10"] = 1
V["ch-pumac25"] = sum(1 for n in range(3, 10 ** 4 + 1, 2) if not sp.isprime(n) and int(sp.totient(n)) % 4 != 0)
V["ch-hmmt17"] = sum(a + b + 2310 // (a * b) for a in sp.divisors(2310) for b in sp.divisors(2310 // a))
V["ch-chmmc21"] = max(n for n in range(1, 50000) if sp.totient(n) < 484) + 1
assert all(sp.totient(n) >= 484 for n in range(2311, 50000)) and sp.totient(2310) == 480
p = 2017
V["ch-pumac16"] = sum(1 for n in range(p, p * p + 1) if pow(n, n, p) == 1)
assert sum(phi(d) * (2016 // d) for d in divisors(2016)) == 30576
assert order(2, 125) == 100
V["ch-chmmc12s"] = sum(1 for a in range(1, 126) for b in range(1, 101) if pow(a, b, 125) == 1)
assert sum(math.gcd(b, 100) for b in range(1, 101)) == 520

# CR-20: parity of sigma, by listing divisors
sig = [0] * 1001
for d in range(1, 1001):
    for m in range(d, 1001, d): sig[m] += d
assert [n for n in range(1, 1001) if sig[n] % 2] == sorted({k * k for k in range(1, 32)} | {2 * k * k for k in range(1, 23)}) and sum(s % 2 for s in sig[1:]) == 53
V["p-proper"] = sum((sig[n] - n) % 2 for n in range(1, 1001))
def sg(f): return math.prod(sum(p ** j for j in range(e + 1)) for p, e in f)
def h_odd(a, b, c):  # h(3^a 5^b 101^c) modulo 2, straight from the definition
    return sum(1 for i in range(a + 1) for j in range(b + 1) for k in range(c + 1) if sg(((3, i), (5, j), (101, k))) % 2 == 0) % 2
assert 2025 * 202 ** 5 * 20 ** 25 == 2 ** 55 * 3 ** 4 * 5 ** 27 * 101 ** 5
V["ch-bmt25"] = 56 * sum(h_odd(a, b, c) for a in range(5) for b in range(28) for c in range(6))
V = {k: (v if isinstance(v, str) else sp.nsimplify(v)) for k, v in V.items()}
LETTER = {k: (l, sp.nsimplify(v)) for k, (l, v) in LETTER.items()}

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-chmmc10"] = ", ".join(str(n) for n in range(1, 3000) if sum(k for k in range(1, n) if math.gcd(k, n) == 1) == 2 * n)

finish("number-theory-2/N2.4", V, LETTER)
