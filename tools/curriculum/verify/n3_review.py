#!/usr/bin/env python3
"""Independent verification of the Number Theory III Review set
(js/data/curriculum/number-theory-3/review.js). Each answer is recomputed by direct search, exact big-integer
arithmetic, linear algebra over GF(257) or a count over residues, not by the argument the written solution gives;
then common.finish compares the file's answers and the archive's stored keys.

usage: python3 tools/curriculum/verify/n3_review.py
"""
import math, sys
from fractions import Fraction as F
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import numpy as np
import sympy as sp

V, LETTER = {}, {}

def digit_sum(n, b):
    s = 0
    while n: s += n % b; n //= b
    return s

# 2020 PUMaC A4: f(x, y) = least d dividing exactly one of x, y; count pairs with gcd(f, gcd(x, y)) = 2.
def f_least(a, b): return next(d for d in range(1, 10**6) if (a % d == 0) != (b % d == 0))
V["rv-pumac20"] = sum(1 for a in range(1, 101) for b in range(1, 101)
                      if a != b and math.gcd(f_least(a, b), math.gcd(a, b)) == 2)
# 2025 AMC 12B 23: z > 1 with the remainders of 2025x increasing for 0 <= x < z (z > 2025 fails at x = 2 by
# 4050 - z < 2025, and the search runs well past that).
def increasing(z):
    prev = -1
    for x in range(z):
        r = 2025 * x % z
        if r <= prev: return False
        prev = r
    return True
V["rv-amc25"] = sum(z for z in range(2, 9000) if increasing(z))
LETTER["2025-amc-12b-23"] = ("E", 4319)
# 2008 Duke 8: last two digits of sum k C(2008, k).
V["rv-duke08"] = sum(k * math.comb(2008, k) for k in range(1, 2009)) % 100
# 2022 CHMMC 15: S_396 directly.
n = 396
V["rv-chmmc22"] = sum(m % d for d in sp.divisors(n) for m in range(1, n + 1) if math.gcd(m, n) == 1)
# 2017 CMIMC NT 5: f(K) counts pairs of fractions a/b, c/d in (0, 1), lowest terms, with gcd(ad, bc)/(bd) = 1/K.
# The gcd condition forces b, d | K (checked by an unrestricted search for small K); the count for K = 2016 and
# 2017 then runs over divisor pairs, with numpy for the gcds.
def f17(K):
    tot = 0
    for b in sp.divisors(K):
        if b < 2: continue
        A = np.array([a for a in range(1, b) if math.gcd(a, b) == 1], dtype=np.int64)
        for d in sp.divisors(K):
            if d < 2: continue
            C = np.array([c for c in range(1, d) if math.gcd(c, d) == 1], dtype=np.int64)
            g = np.gcd.outer(A * d, C * b)
            tot += int(np.count_nonzero(g * K == b * d))
    return tot
def f17_any(K, L):
    return sum(1 for b in range(2, L) for a in range(1, b) if math.gcd(a, b) == 1
               for d in range(2, L) for c in range(1, d) if math.gcd(c, d) == 1 and math.gcd(a * d, b * c) * K == b * d)
for K in (6, 7, 12): assert f17(K) == f17_any(K, 3 * K + 3), K
V["rv-cmimc17g"] = f17(2017) - f17(2016)
# 2017 CMIMC NT 6: largest multiple of 7 such that every swap of two digits leaves a non-multiple. Beyond seven
# digits the places 10^0 and 10^6 are congruent modulo 7, so swapping those two digits keeps the residue unless
# they differ by 7; that case is covered by the search on fewer digits only if it cannot occur, so the search goes
# to eight digits and checks that nothing with seven or eight digits qualifies.
def swap_ok(N):
    s = str(N)
    if len(set(s)) < len(s): return False       # swapping two equal digits gives N back
    for i in range(len(s)):
        for j in range(i + 1, len(s)):
            l = list(s); l[i], l[j] = l[j], l[i]
            if int("".join(l)) % 7 == 0: return False
    return True
import itertools
best = 0
for k in range(1, 9):
    for digs in itertools.permutations("0123456789", k):
        if digs[0] == "0": continue
        N = int("".join(digs))
        if N % 7 == 0 and N > best and swap_ok(N): best = N
assert len(str(best)) <= 6
V["rv-cmimc17s"] = best
# 2014 SMT Advanced 8: a_n = lcm of a_i a_(n-i), exact integers.
a = [1, 1, 2, 6]
for m in range(4, 2015):
    L = 1
    for i in range(1, m):
        L = L * (a[i] * a[m - i]) // math.gcd(L, a[i] * a[m - i])
    a.append(L)
A2014 = a[2014]
x2, x3 = sp.multiplicity(2, A2014), sp.multiplicity(3, A2014)
assert A2014 == 2**x2 * 3**x3
V["rv-smt14"] = f"{x2}, {x3}"   # the book asks for the two exponents; the live key is checked below
# 2021 CMIMC A&NT D2 7: sigma(3n) >= sigma(n) + sigma(2n).
sig = lambda m: int(sp.divisor_sigma(m))
V["rv-cmimc21s"] = sum(1 for m in range(1, 2022) if sig(3 * m) >= sig(m) + sig(2 * m))
# 2020 AIME II 5: least n with the base-8 digit sum of its base-4 digit sum at least 10.
N = next(m for m in range(1, 3 * 10**6) if digit_sum(digit_sum(m, 4), 8) >= 10)
V["rv-aime20"] = N % 1000
# 2017 AIME I 13: Q(m) by scanning n directly for m <= 9, and from the cube blocks for every m (the two agree).
def Q_blocks(m):
    worst = 0
    for k in range(1, 2000):
        hi = -(-(k + 1)**3 // m) - 1
        if hi >= k**3: worst = max(worst, hi)
    return worst + 1
import bisect
cubes = [k**3 for k in range(1, 200)]
for m in range(2, 10):
    bad = [x for x in range(1, 100000) if cubes[bisect.bisect_right(cubes, x)] > m * x]
    assert (max(bad) + 1 if bad else 1) == Q_blocks(m), m
V["rv-aime17"] = sum(Q_blocks(m) for m in range(2, 2018)) % 1000
# 2008 PUMaC A10: least n with n distinct odd integers > 1 whose reciprocals sum to 1 (depth-first search with
# exact fractions; each next denominator lies between the previous one and k/r).
def egyptian(k, r, lo):
    if k == 1: return r.numerator == 1 and r.denominator >= lo and r.denominator % 2 == 1
    d = max(lo, math.floor(1 / r) + 1)
    if d % 2 == 0: d += 1
    while F(k, d) > r:
        if r - F(1, d) > 0 and egyptian(k - 1, r - F(1, d), d + 2): return True
        d += 2
    return False
V["rv-pumac08"] = next(k for k in range(1, 12) if egyptian(k, F(1), 3))
# Ours: balanced n < 10^100 (n(n+1)/2 a square) divisible by 7; the Pell chain, each member checked.
cnt, xs = 0, [1, 3]
while xs[-1] < 2 * 10**100 + 1:
    x = xs[-1]; nn = (x - 1) // 2; t = nn * (nn + 1) // 2
    assert math.isqrt(t) ** 2 == t
    cnt += nn % 7 == 0
    xs.append(6 * xs[-1] - xs[-2])
assert [m for m in range(1, 400000) if math.isqrt(m * (m + 1) // 2) ** 2 == m * (m + 1) // 2] == [(x - 1) // 2 for x in xs[1:9]]
V["rv-balanced"] = cnt
# 2013 SMT Advanced 10: for each prime, an exponent e with e = v_p(17) mod 17, v_p(18) mod 18, v_p(b) mod b.
cnt = 0
for b in range(1, 2014):
    if b in (17, 18): continue
    fb, ok = sp.factorint(b), True
    for p in {2, 3, 17} | set(fb):
        r17, r18, rb = (1 if p == 17 else 0), {2: 1, 3: 2}.get(p, 0), fb.get(p, 0)
        base = next(e for e in range(306) if e % 17 == r17 and e % 18 == r18)
        if not any((base + 306 * k - rb) % b == 0 for k in range(b)): ok = False; break
    cnt += ok
V["rv-smt13"] = cnt
# 1999 AIME 7: simulate the 1000 switches (advances = number of labels each label divides).
labels = [2**x * 3**y * 5**z for x in range(10) for y in range(10) for z in range(10)]
V["rv-aime99"] = sum(1 for L in labels if sum(1 for M_ in labels if M_ % L == 0) % 4 == 0)
# 2018 CMIMC NT 8: primes p < q < r with p^3 + q^3 + r^3 = 249(p + q + r); r^3 < 747 r bounds the search.
P = list(sp.primerange(2, 1000))
sols = [(p, q, r) for p in P for q in P if q > p for r in P if r > q and p**3 + q**3 + r**3 == 249 * (p + q + r)]
assert len(sols) == 1, sols
V["rv-cmimc18"] = sols[0][2]
# 2023 AIME II 5: rationals a/b with equal numerator + denominator sums for r and 55r.
S = set()
for a_ in range(1, 600):
    for b_ in range(1, 600):
        if math.gcd(a_, b_) == 1:
            r = F(a_, b_); s = 55 * r
            if r.numerator + r.denominator == s.numerator + s.denominator: S.add(r)
tot = sum(S, F(0))
V["rv-aime23"] = tot.numerator + tot.denominator
# 2021 CMIMC A&NT D1 6: exact.
V["rv-cmimc21f"] = ((149**151 + 151**149) // 22499) % 10**4
# 2016 ARML I-10: factor.
V["rv-arml16"] = max(sp.factorint(13**4 + 16**5 - 172**2))
# 2026 AMC 12B 25: towers, counted recursively over the perfect-power exponents (checked against f(16) = 4).
@lru_cache(None)
def towers(m):
    g = 0
    for e in sp.factorint(m).values(): g = math.gcd(g, e)
    return 1 + sum(towers(E) for E in sp.divisors(g) if E >= 2)
assert towers(16) == 4
V["rv-amc26"] = towers(2**8192)
LETTER["2026-amc-12b-25"] = ("D", 43)
# 2021 Fall AMC 12B 25: R(n) = R(n + 1) for two-digit n.
R = lambda m: sum(m % k for k in range(2, 11))
V["rv-amc21"] = sum(1 for m in range(10, 100) if R(m) == R(m + 1))
LETTER["2021-fall-amc-12b-25"] = ("C", 2)
# 2002 AIME I 9: simulate the fence for all h, t, u < 20 (larger moduli leave picket 4 or 5 unpainted).
tot = 0
for h in range(1, 20):
    for t in range(1, 20):
        for u in range(1, 20):
            c = [0] * 600
            for s0, st in ((1, h), (2, t), (3, u)):
                for i in range(s0, 600, st): c[i] += 1
            if all(v == 1 for v in c[1:]): tot += 100 * h + 10 * t + u
V["rv-aime02"] = tot
# 2024 SMT Discrete 8: the conditions are linear in the 257 coefficients; rank over GF(257), power sums computed
# directly (j = 1..256 suffice, since k^j depends on j modulo 256 for k != 0 and 0^j = 0).
q = 257
rows = [[sum(1 if (k == 0 and i * j == 0) else pow(k, i * j, q) for k in range(q)) % q for i in range(q)]
        for j in range(1, 257)]
A, rank = [r[:] for r in rows], 0
for col in range(q):
    piv = next((r for r in range(rank, len(A)) if A[r][col] % q), None)
    if piv is None: continue
    A[rank], A[piv] = A[piv], A[rank]
    inv = pow(A[rank][col], -1, q); A[rank] = [v * inv % q for v in A[rank]]
    for r in range(len(A)):
        if r != rank and A[r][col]:
            fct = A[r][col]; A[r] = [(x - fct * y) % q for x, y in zip(A[r], A[rank])]
    rank += 1
V["rv-smt24"] = q - rank        # the book asks for the exponent of 257; the live key is checked below
# 2020 CMIMC A&NT 9: count pairs modulo p = 10009 directly.
p = 10009
ys = np.arange(1, p + 1, dtype=np.int64); y3 = ys**3 % p
V["rv-cmimc20"] = sum(int(np.count_nonzero((x**3 - 3 * x * ys + y3 + 1) % p == 0)) for x in range(1, p + 1))
# 2019 AIME II 12: progressive sequences with sum 360, by a direct recursion on (remaining sum, last term).
@lru_cache(None)
def prog(s, last):
    tot = 0
    for d in range(2 * last if last else 1, s + 1):
        if last and d % last: continue
        if d == s: tot += 1
        elif d < s: tot += prog(s - d, d)
    return tot
V["rv-aime19"] = prog(360, 0)
# 2019 CMIMC A&NT 10: multiply out prod (x - k) over the units modulo n and compare with x^phi - 1.
def polymul(u, v, m):
    out = [0] * (len(u) + len(v) - 1)
    for i, x in enumerate(u):
        for j, y in enumerate(v): out[i + j] = (out[i + j] + x * y) % m
    return out
good = []
for m in range(2, 51):
    Pm = [1]
    for k in range(1, m + 1):
        if math.gcd(k, m) == 1: Pm = polymul(Pm, [-k % m, 1], m)
    ph = len(Pm) - 1
    if all((x - y) % m == 0 for x, y in zip([(-1) % m] + [0] * (ph - 1) + [1], Pm)): good.append(m)
V["rv-cmimc19"] = len(good)

# The two keys too large for the app's numerical comparison: compared here exactly with the computed values.
from common import live_keys
keys = live_keys()
def one(k): return k[0] if isinstance(k, list) else k
assert sp.sympify(one(keys["2014-smt-advanced-8"]).replace("^", "**")) == A2014
assert sp.sympify(one(keys["2024-smt-discrete-8"]).replace("^", "**")) == sp.Integer(q) ** (q - rank)
KNOWN = {"2014-smt-advanced-8": "key 2^1007*3^671 equals the computed a_2014 exactly (asserted above)",
         "2024-smt-discrete-8": "key 257^248 equals the computed count exactly (asserted above)"}
for k, v in V.items(): print(k, v)
finish("number-theory-3/review", V, LETTER, KNOWN_KEY_ISSUES=KNOWN)
