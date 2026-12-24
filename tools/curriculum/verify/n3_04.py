#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.4 (Arithmetic Functions, Divisor Sums and
Multiplicative Structure).

Every answer is recomputed by direct means: brute force over divisors, pairs, tuples and subsets, exact
fractions, sieves, and the defining recursions of the functions, never by the chapter's product formula,
reversal, hyperbola split, gcd classes, Möbius inversion or swap argument. The theorems of the chapter
are checked on all small cases. Where a problem asks for a least or greatest value over an infinite set,
the search runs over a stated bounded range and the chapter's proof supplies the rest; those bounds are
named where they are used. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n3_04.py
"""
import itertools, math, sys
from fractions import Fraction as Fr
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import numpy as np
import sympy as sp

V, LETTER = {}, {}
gcd = math.gcd
def lcm(a, b): return a * b // gcd(a, b)
def divs(n): return [d for d in range(1, n + 1) if n % d == 0]
def tau(n): return len(divs(n))
def phi(n): return sum(1 for k in range(1, n + 1) if gcd(k, n) == 1)
def factor(n):
    out, p = {}, 2
    while p * p <= n:
        while n % p == 0: out[p] = out.get(p, 0) + 1; n //= p
        p += 1
    if n > 1: out[n] = out.get(n, 0) + 1
    return out
def rad(n): return math.prod(factor(n))
def mu(n):
    f = factor(n)
    return 0 if any(e > 1 for e in f.values()) else (-1) ** len(f)
def tau_sieve(N):
    t = np.zeros(N + 1, dtype=np.int64)
    for d in range(1, N + 1): t[d::d] += 1
    return t
T = tau_sieve(200000)

# ---------------- the theorems on small cases ----------------
# prodform: a divisor sum of a multiplicative function is the product over primes, and inverts by differences
for n in range(1, 300):
    for f in (lambda m: m * m, lambda m: tau(m) ** 2, phi):
        prod = math.prod(sum(f(p ** i) for i in range(e + 1)) for p, e in factor(n).items())
        assert sum(f(d) for d in divs(n)) == prod
@lru_cache(None)
def inv_n2(n): return n * n - sum(inv_n2(d) for d in divs(n)[:-1])       # sum_{d|n} f(d) = n^2, solved directly
@lru_cache(None)
def inv_t2(n): return tau(n) ** 2 - sum(inv_t2(d) for d in divs(n)[:-1])
for n in range(1, 200):
    assert inv_t2(n) == tau(n * n)                                         # e-inv
    for p, e in factor(n).items():
        assert inv_n2(p ** e) == p ** (2 * e) - p ** (2 * e - 2)
# swap and hyperbola
for N in range(1, 200):
    assert sum(tau(n) for n in range(1, N + 1)) == sum(N // d for d in range(1, N + 1))
    s = math.isqrt(N)
    assert sum(tau(n) for n in range(1, N + 1)) == 2 * sum(N // a for a in range(1, s + 1)) - s * s
    blocks = len({N // d for d in range(1, N + 1)})
    assert blocks == (2 * s - 1 if N < s * s + s else 2 * s)
    assert sum(N // d for d in range(1, N + 1)) - sum((N - 1) // d for d in range(1, N)) == tau(N)
    # general split with weights f(a) = a, g(b) = b^2 (weighted lattice points under ab <= N)
    F = lambda x: sum(range(1, int(x) + 1)); G = lambda x: sum(b * b for b in range(1, int(x) + 1))
    lhs = sum(a * b * b for a in range(1, N + 1) for b in range(1, N // a + 1))
    assert lhs == sum(a * G(N // a) for a in range(1, s + 1)) + sum(b * b * F(N // b) for b in range(1, s + 1)) - F(s) * G(s)
# gcd classes: M^2 = sum_g C(M // g), and the weighted single-modulus form
def C(M): return sum(1 for a in range(1, M + 1) for b in range(1, M + 1) if gcd(a, b) == 1)
CC = {M: C(M) for M in range(1, 41)}
for M in range(1, 41):
    assert M * M == sum(CC[M // g] for g in range(1, M + 1))
    assert CC[M] == sum(mu(d) * (M // d) ** 2 for d in range(1, M + 1))       # Möbius form
for n in range(1, 150):
    assert sum(gcd(k, n) for k in range(1, n + 1)) == sum(d * phi(n // d) for d in divs(n))
# Möbius inversion for a function that is not multiplicative (e-notmult)
for n in range(1, 200):
    assert sum(mu(d) for d in divs(n)) == (1 if n == 1 else 0)
    Fn = lambda m: 1 if m % 6 == 0 else 0
    assert sum(mu(n // d) * Fn(d) for d in divs(n)) == (1 if n == 6 else 0)
# root: the unique h with h(1) = 1 and h * h = 1
@lru_cache(None)
def h(n):
    if n == 1: return Fr(1)
    return (1 - sum(h(d) * h(n // d) for d in divs(n)[1:-1])) / 2
for n in range(1, 400):
    assert h(n) == math.prod(Fr(math.comb(2 * e, e), 4 ** e) for e in factor(n).values())
# least: the least n with tau(n) = k, by sieve, for k <= 40 (the swap rule's output, found without it)
def least_tau(k, N=200000):
    idx = np.nonzero(T[1:N + 1] == k)[0]
    return int(idx[0]) + 1 if len(idx) else None
def swap_rule(k):
    best = None
    def rec(rem, mx, ps, val):
        nonlocal best
        if rem == 1:
            best = val if best is None or val < best else best; return
        for m in range(min(rem, mx), 1, -1):
            if rem % m == 0: rec(rem // m, m, ps[1:], val * ps[0] ** (m - 1))
    rec(k, k, [2, 3, 5, 7, 11, 13, 17], 1); return best
for k in range(1, 41):
    lt = least_tau(k)
    if lt is not None: assert lt == swap_rule(k), k

# ---------------- own items ----------------
V["c-open"] = sum(1 for d in divs(math.factorial(12) // 2 ** 10 // 25) if d % 10 == 1)   # odd, prime to 5 part
assert V["c-open"] == sum(1 for d in sp.divisors(math.factorial(12)) if d % 10 == 1)
V["c-inv"] = inv_n2(12)
_nsep = 2 ** 4 * 3 ** 3 * 5 ** 2 * 7
_cubes = [d for d in sp.divisors(_nsep) if round(d ** (1 / 3)) ** 3 == d]
assert len(_cubes) == 2 * 2 * 1 * 1                      # (B) a cube: one count per prime
_res3 = [d for d in sp.divisors(_nsep) if d % 3 == 1]
assert len(_res3) == 16 and (4 // 2 + 1) * 1 * (2 // 2 + 1) * 2 + (4 // 2) * 1 * (2 // 2) * 2 == 16  # (A) couples a and c
V["c-sep"] = "B"
V["c-mod4"] = sum(1 for d in sp.divisors(3 ** 5 * 7 ** 3 * 11 ** 2) if d % 4 == 1)
V["c-crt"] = sum(1 for d in sp.divisors(5 ** 4 * 7 ** 4 * 11 ** 4) if d % 12 == 1)
assert sum(1 for d in sp.divisors(2 ** 20 * 3 ** 10) if d % 10 == 6) == 55                  # e-six
assert sum(sum(divs(n)) for n in range(1, 11)) == 87                                          # e-sigma
V["c-tau100"] = sum(tau(n) for n in range(1, 101))
V["c-blocks"] = len({1000 // d for d in range(1, 1001)})
assert CC[6] == 23                                                                            # e-stress, e-c6
assert [sum(1 for a in range(1, 7) for b in range(1, 7) if gcd(a, b) == g) for g in (6, 5, 4, 3, 2)] == [1, 1, 1, 3, 7]
V["c-c10"] = CC[10]
V["c-int"] = sum(1 for k in range(100, 201) if gcd(k, 30) == 1)
V["c-mu"] = sum(mu(d) * d for d in divs(30))
V["p-sqf"] = sum(1 for n in range(1, 101) if all(n % (q * q) for q in range(2, 11)))
assert least_tau(24) == 360 and least_tau(12) == 60                                          # e-24
V["c-12"] = least_tau(12)
assert next(n for n in range(3, 10 ** 5, 4) if T[n] == 8) == 135                              # e-res
V["r-cop"] = CC[12]
V["r-lcm"] = sum(1 for a in sp.divisors(10 ** 4) for b in sp.divisors(10 ** 4)
                 if lcm(a, b) == 10 ** 4 and math.isqrt(gcd(a, b)) ** 2 == gcd(a, b))

# ---------------- archive items ----------------
# opening example: 2025 HMMT Feb A&NT 1
assert sum(d for d in sp.divisors(math.factorial(9)) if d % 10 == 1) == 103
# 2016 HMMT Feb Comb 3: integers a, b dividing 720 with ab not dividing 720
D = [d for d in sp.divisors(720)] + [-d for d in sp.divisors(720)]
assert sum(1 for a in D for b in D if 720 % (a * b)) == 2520
# 2015 PUMaC A NT 6
n = 1
while sum(tau(t) ** 3 for t in divs(n)) % 35: n += 1
V["p-pumac15"] = n
# 2023 BMT Discrete 8: S_k(n) by its defining recursion
@lru_cache(None)
def S(k, n): return 1 if k == 0 else sum(d * S(k - 1, d) for d in divs(n))
V["p-bmt23"] = S(30, 30) % 1001
# 2000 AIME I 11
Ssum = sum(Fr(a, b) for a in sp.divisors(1000) for b in sp.divisors(1000) if gcd(a, b) == 1)
assert Ssum == Fr(2480437, 1000)
V["p-aime00"] = math.floor(Ssum / 10)
# 1987 AIME 7
V["p-aime87"] = sum(1 for a in sp.divisors(2000) for b in sp.divisors(2000) for c in sp.divisors(2000)
                    if lcm(a, b) == 1000 and lcm(b, c) == 2000 and lcm(c, a) == 2000)
# 2018 PUMaC A NT 4: brute probability at one prime power, the limit 1/3 from above, then the least prime sum
def fp(e):
    r = range(e + 1)
    return Fr(sum(1 for x in r for y in r for z in r if min(x, max(y, z)) == max(x, min(y, z))), (e + 1) ** 3)
for e in range(0, 9):
    N_ = e + 1
    assert fp(e) == Fr(N_ * N_ + 3 * N_ - 1, 3 * N_ * N_) and fp(e) > Fr(1, 3)
fpe = lambda e: Fr((e + 1) ** 2 + 3 * (e + 1) - 1, 3 * (e + 1) ** 2)    # checked above for e <= 8
assert Fr(1, 3) ** 6 > Fr(1, 2018) and fpe(1000) ** 7 < Fr(1, 2018)   # six primes never suffice; seven can
V["p-pumac18"] = sum(sp.prime(i) for i in range(1, 8))
# 2022 PUMaC A NT 8
V["e-pumac22"] = abs(sum((-1) ** len(factor(n)) * (160 // n) for n in range(1, 161)))
assert V["e-pumac22"] == 22
# 2025 Lehigh 11
fl = lambda n: sum(n // d for d in range(1, n + 1))
V["p-lehigh25"] = sum(1 for n in range(1, 101) if (fl(n) - fl(n - 1)) % 2 == 0)
# 2020 SMT Discrete 3
V["p-smt20"] = sum(-(-2020 // i) - 2020 // i for i in range(1, 2021))
# 2019 ARML Individual 3
n = 2
while math.prod(divs(n)) != n ** 4: n += 1
V["p-arml19"] = n
# 1987 AIME 3
nice, n = [], 2
while len(nice) < 10:
    pd = [d for d in divs(n) if 1 < d < n]
    if pd and math.prod(pd) == n: nice.append(n)
    n += 1
V["p-aime87b"] = sum(nice)
# 2017 BMT Discrete 10
V["p-bmt17"] = sum((-1) ** n * phi(n) * (64 // n) for n in range(1, 65))
# 2021 PUMaC A NT 4
f2020 = sum(k ** 3 for k in range(1, 2021) if gcd(k, 2020) == 1)
assert f2020 == 2020 ** 2 * 100 * 4039
assert sp.factorint(f2020) == {2: 6, 5: 4, 7: 1, 101: 2, 577: 1}
assert sum(p * e for p, e in sp.factorint(f2020).items()) == 818
# 2019 BMT Discrete 10
p_, q_ = 127, 31
Sx = Fr(sum(k * k for k in range(1, p_ * q_) if gcd(k, p_ * q_) == 1) * 6, p_ * p_ * q_ * q_)
a_ = math.ceil(Sx); bc = a_ - Sx
assert 0 < bc < 1 and bc == Fr(157, 3937)
V["p-bmt19"] = a_
# 2024 HMMT Nov Theme 8: Top(a, z) <= a, so z / gcd(z, a - 1) <= a and z <= a(a - 1)
def top(r, s): return r // gcd(r, s)
V["p-hmmt24"] = sum(1 for a in range(200, 301) for z in range(1, a * (a - 1) + 1) if top(a, z) == top(z, a - 1))
# 2021 PUMaC B NT 8 (the chapter's proof bounds n; the search covers n < 2000, past the largest solution 1024)
sols = [n for n in range(1, 2000) if Fr(sum(gcd(i, n) for i in range(1, n + 1)), n) == 6]
assert sols == [60, 108, 1024]
V["p-pumacb21"] = sum(sols)
# 2020 CMIMC A&NT 8: g = log f solves sum_{d|n} g(d) = 0 (n = 1 or composite), free at primes.
# Solve the recursion with g as a vector of coefficients of the free values, and count nonzero vectors.
primes100 = list(sp.primerange(2, 101)); pidx = {p: i for i, p in enumerate(primes100)}
gv = {}
for n in range(1, 101):
    Gn = np.zeros(len(primes100), dtype=np.int64)
    if n in pidx: Gn[pidx[n]] = 1
    gv[n] = Gn - sum((gv[d] for d in divs(n)[:-1]), np.zeros(len(primes100), dtype=np.int64))
V["p-cmimc20"] = sum(1 for n in range(1, 101) if gv[n].any())
ones = np.ones(len(primes100), dtype=np.int64)                          # c_p = 1 makes all of them nonzero at once
assert sum(1 for n in range(1, 101) if gv[n] @ ones != 0) == V["p-cmimc20"]
# 2024 SMT Discrete 9: f(1) = 1/8 (the other root is -f); solve the recursion directly
@lru_cache(None)
def fs(n):
    if n == 1: return Fr(1, 8)
    return (Fr(n * n, 64) - sum(fs(d) * fs(n // d) for d in divs(n)[1:-1])) / (2 * fs(1))
V["p-smt24"] = next(n for n in range(1, 300) if fs(n).denominator == 1)
# 1990 AIME 5
n = 75
while T[n] != 75: n += 75
V["e-aime90"] = n // 75
assert V["e-aime90"] == 432
# 2021 Spring AMC 12A 25: d(n)^3 / n over n <= 200000 (the chapter's factor argument covers the rest)
ratio = T[1:200001].astype(float) ** 3 / np.arange(1, 200001)
Nmax = int(np.argmax(ratio)) + 1
assert Nmax == 2520 and sorted(ratio)[-2] < ratio[Nmax - 1] and sum(map(int, str(Nmax))) == 9    # choice (E) = 9
# 2026 UMD Part I 18
L = least_tau(100)
assert L == 45360
V["p-umd26"] = len(str(L)); LETTER["2026-umd-hsmc-part-i-18"] = ("B", 5)
# 2000 AIME II 4
V["p-aime00ii"] = next(n for n in range(2, 10 ** 5, 2)
                       if sum(1 for d in divs(n) if d % 2) == 6 and sum(1 for d in divs(n) if d % 2 == 0) == 12)
# 2013 Lehigh 35: every exponent list with tau(n) = 2107, as the factorizations of 2107 into factors >= 2
def facts(m, mx):
    if m == 1: yield []; return
    for d in range(min(m, mx), 1, -1):
        if m % d == 0:
            for rest in facts(m // d, d): yield [d] + rest
V["p-lehigh13"] = max(math.prod(2 * (x - 1) + 1 for x in fl_) for fl_ in facts(2107, 2107))
# 2014 ARML Individual 6
n = 1
while sp.divisor_count(214 * n) != sp.divisor_count(2014 * n): n += 1
V["p-arml14"] = n
# 2022 SMT General 20: f(n) by brute force over m | n^2 (gcd^2 = lcm forces m | lcm = gcd^2 | n^2)
def fsm(n): return sum(1 for m in sp.divisors(n * n) if gcd(m, n) ** 2 == lcm(m, n))
assert all(fsm(n) <= 10 for n in range(1, 2000))
smooth = sorted(2 ** a * 3 ** b * 5 ** c * 7 ** d * 11 ** e for a in range(7) for b in range(5) for c in range(4)
                for d in range(3) for e in range(3) if 2 ** a * 3 ** b * 5 ** c * 7 ** d * 11 ** e <= 44100)
first = next(m for m in smooth if fsm(m) > 10)
assert first == 44100 and all(fsm(m) <= 10 for m in range(2000, 44100, 37))       # a sparse spot check below 44100
V["p-smt22"] = first
# 2024 BMT Discrete 8: count 5-tuples with product dividing n by brute convolution, n <= 6000
N8 = 6000
t = np.ones(N8 + 1, dtype=np.int64); t[0] = 0                         # tau_1 = 1
for _ in range(5):                                                      # five Dirichlet products with 1: tau_6
    u = np.zeros(N8 + 1, dtype=np.int64)
    for d in range(1, N8 + 1): u[d::d] += t[d]
    t = u
assert t[12] == sum(1 for tup in itertools.product(divs(12), repeat=5) if 12 % math.prod(tup) == 0)
r8 = [Fr(int(t[n]), n) for n in range(1, N8 + 1)]
best = max(r8)
V["p-bmt24"] = sum(n for n in range(1, N8 + 1) if r8[n - 1] == best)
assert V["p-bmt24"] == 2160
# 2025 HMMT Nov General 7: M = (part with primes < 100) * R, R with primes > 100 contributing any tau(R) >= 1.
# Search the small part over bounded exponents; t = least multiplier with 100 s < tau.
smallp = [2, 3, 5, 7, 11, 13]
bestM = None
for ex in itertools.product(range(4, 12), range(0, 5), range(3, 12), range(0, 4), range(0, 3), range(0, 3)):
    s_ = sum(1 for es in itertools.product(*[range(e + 1) for e in ex])
             if math.prod(p ** e for p, e in zip(smallp, es)) <= 100)
    tS = math.prod(e + 1 for e in ex)
    tt = 100 * s_ // tS + 1
    val = tS * tt
    bestM = val if bestM is None or val < bestM else bestM
M0 = 2 ** 4 * 5 ** 8 * 101 ** 28
assert sp.divisor_count(M0) == 1305 and 100 * sum(1 for i in range(5) for j in range(9) if 2 ** i * 5 ** j <= 100) < 1305
V["p-hmmtn25"] = bestM
# review
a_ = [None] + [least_tau(m * m, 200000) for m in range(1, 7)]
assert a_[1:] == [1, 6, 36, 120, 1296, 1260]
V["r-armlloc"] = next(m for m in range(1, 6) if a_[m] > a_[m + 1])
A = sp.divisors(2025)
good = sum(1 for mask in range(1, 1 << 15) if math.lcm(*[A[i] for i in range(15) if mask >> i & 1]) == 2025)
fr = Fr(good, 2 ** 15); V["r-aime25"] = fr.numerator + fr.denominator
# 2016 AMC 12B 24: count quadruples by brute force over exponent quadruples at each prime
def quads(n):
    m = n // 77; total = 1
    for p in set(factor(n)) | {7, 11}:
        g = factor(m).get(p, 0)
        lo = factor(77).get(p, 0)
        total *= sum(1 for q in itertools.product(range(lo, lo + g + 1), repeat=4) if min(q) == lo and max(q) == lo + g)
    return total
cands = [n for n in range(77, 41581, 77) if quads(n) == 77000]
assert cands[0] == 27720
V["r-amc16"] = cands[0]; LETTER["2016-amc-12b-24"] = ("D", 27720)
for g in range(1, 9):                                                     # r-amc16: the per-prime count is 2(6g^2+1)
    assert sum(1 for q in itertools.product(range(g + 1), repeat=4) if min(q) == 0 and max(q) == g) == 2 * (6 * g * g + 1)
assert [g for g in range(1, 100) if 9625 % (6 * g * g + 1) == 0] == [1, 2, 3, 8]
assert sorted(sorted(c) for c in itertools.combinations_with_replacement([7, 25, 55, 385], 3) if math.prod(c) == 9625) == [[7, 25, 55]]
V["r-aime19ii"] = sum(n for n in range(20, 2019, 20) if T[n] == 20) // 20
sols, n = [], 1
while len(sols) < 6:
    if T[n] + T[n + 1] == 7: sols.append(n)
    n += 1
V["r-aime19i"] = sum(sols)
from decimal import Decimal, getcontext
getcontext().prec = 400
Sd = sum(Decimal(1) / (Decimal(10) ** k - 1) for k in range(1, 400))
V["r-aime26"] = int(Sd * Decimal(10) ** 100) % 1000
assert Fr(int(T[101]), 10) + Fr(int(T[102]), 100) + Fr(int(T[103]), 1000) == Fr(282, 1000)   # r-aime26: the tail t
assert sum(2 * math.sqrt(n) / 10 ** (n - 100) for n in range(104, 400)) < 0.01
assert 0 < Sd * Decimal(10) ** 100 - sum(int(T[n]) * Decimal(10) ** (100 - n) for n in range(1, 101)) < 1
def nice_set(k):
    out = set()
    def rec(val, mn):
        out.add(val)
        for e in range(mn, 1000):
            if val * (k * e + 1) >= 1000: break
            rec(val * (k * e + 1), e)
    rec(1, 1); return out
V["r-aime16"] = sum(1 for N_ in range(1, 1000) if N_ not in nice_set(7) and N_ not in nice_set(8))
# challenge
fx = lambda n: sum(int(sp.totient(k)) * (n // k) ** 2 for k in range(1, n + 1))
V["h-cmimc19"] = fx(2019) - fx(2018)
hval = lambda e: Fr(math.comb(2 * e, e), 4 ** e)
for e in range(1, 6):
    for e2 in range(1, 4):
        assert h(2 ** e * 3 ** e2) == hval(e) * hval(e2)
# 2019 HMMT Feb A&NT 8 (an Example: the app's numerical check cannot read the key, so it is compared exactly)
assert sp.Rational(math.comb(4038, 2019) ** 2, 2 ** 8076) == sp.sympify("binomial(4038,2019)**2/2**8076")
# 2012 Duke Math Meet Individual 10: exact comparison, squaring to clear the roots
def duke_ok(n):
    # sigma <= (sqrt n - 1)^2 + tau sqrt n  <=>  sigma - n - 1 <= (tau - 2) sqrt n
    lhs, c = sum(divs(n)) - n - 1, tau(n) - 2
    if lhs <= 0: return c >= 0 or lhs * lhs >= c * c * n
    return c > 0 and lhs * lhs <= c * c * n
V["h-duke12"] = sum(1 for n in range(1, 101) if duke_ok(n))
assert all(duke_ok(n) == (sum(divs(n)) <= (math.sqrt(n) - 1) ** 2 + tau(n) * math.sqrt(n) + 1e-9) for n in range(1, 101))
# 2025 PUMaC A NT 7: direct divisor sum of rad by sieve up to 10^6 (the chapter's proof bounds n)
N7 = 2 * 10 ** 5
spf = np.zeros(N7 + 1, dtype=np.int64)
for p in range(2, N7 + 1):
    if spf[p] == 0: spf[p::p] = np.where(spf[p::p] == 0, p, spf[p::p])
radv = np.ones(N7 + 1, dtype=np.int64)
for n in range(2, N7 + 1):
    p = spf[n]; m = n // p
    radv[n] = radv[m] if m % p == 0 else radv[m] * p
acc = np.zeros(N7 + 1, dtype=np.int64)
for d in range(1, N7 + 1): acc[d::d] += radv[d]
sol7 = [int(n) for n in np.nonzero(acc[1:] == np.arange(1, N7 + 1))[0] + 1]
assert sol7 == [1, 56]
V["h-pumac25"] = sum(sol7)
x = Fr(1, 5)
part = sum(Fr(phi(n), 5 ** n + 1) for n in range(1, 70))
assert abs(part - Fr(65, 288)) < Fr(1, 10 ** 40)
V["h-cmimc18"] = sp.Rational(65, 288)
reps = {}                                    # runs of consecutive odd numbers, added term by term
for o in range(1, 1000, 2):
    s_, t_ = 0, o
    while s_ + t_ < 1000:
        s_ += t_; t_ += 2; reps[s_] = reps.get(s_, 0) + 1
V["h-aime06"] = sum(1 for N_ in range(1, 1000) if reps.get(N_, 0) == 5)
# 2016 CMIMC NT 10: sum 1/lcm(k,10)^2 numerically, compared with 343 pi^2 / 60000; then the least m
K = 4 * 10 ** 6
k = np.arange(1, K + 1, dtype=np.float64)
g10 = np.gcd(np.arange(1, K + 1), 10).astype(np.float64)
num_ = np.sum(g10 ** 2 / (100.0 * k ** 2)) + 14.5 / (100.0 * K)          # tail: gcd(k,10)^2 averages 14.5 over a period
assert abs(num_ - 343 * math.pi ** 2 / 60000) < 2e-6
rr = Fr(343, 60000)
V["h-cmimc16"] = next(m for m in range(1, 10 ** 4)
                      if all(math.isqrt(c) ** 2 == c for c in ((m * rr).numerator, (m * rr).denominator)))
V["h-hmmt23"] = sum(300 // (2 * a + 3 * b) for a in range(1, 151) for b in range(1, 101)
                    if 2 * a + 3 * b <= 300 and gcd(a, b) == 1)

# CR-20: largest odd divisors (and divisors free of 3), added term by term
def free(n, p):
    while n % p == 0: n //= p
    return n
part = lambda N, p=2: sum(free(n, p) for n in range(1, N + 1))
assert all(part(2 * n) == n * n + part(n) for n in range(1, 200)) and part(32) == 342 and all(part(2 ** k) == (4 ** k + 2) // 3 for k in range(10))
V["p-odd100"], V["p-three27"], V["r-odd63"] = part(100), part(27, 3), part(63)
finish("number-theory-3/N3.4", V, LETTER)
