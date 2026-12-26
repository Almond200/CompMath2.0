#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.3 (Wilson's Theorem, Residue Products and Primitive Roots).

Every answer is recomputed by direct computation (exact factorials and products, Python's three-argument
pow, brute force over the stated range, exhaustive search over residues), never by the chapter's reduction;
the theorems are checked on all small moduli. The shared end (verify/common.py) compares the chapter and
the live keys.

usage: python3 tools/curriculum/verify/n2_03.py
"""
import math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def order(a, m):
    assert math.gcd(a, m) == 1
    return next(d for d in range(1, m + 1) if pow(a, d, m) == 1)
def units(m): return [a for a in range(1, m) if math.gcd(a, m) == 1]
def prod_mod(xs, m):
    r = 1
    for x in xs: r = r * x % m
    return r
def primroots(p): return [g for g in range(1, p) if order(g, p) == p - 1]

# ---- theorems on all small moduli ----
for p in sp.primerange(3, 80):
    assert [x for x in range(1, p) if x * x % p == 1] == [1, p - 1]                                  # lem-selfinv
    assert math.factorial(p - 1) % p == p - 1                                                        # thm-wilson
    for k in range(p):
        assert math.factorial(k) * math.factorial(p - 1 - k) % p == (-1) ** (k + 1) % p              # cor-factpair
    g = primroots(p); assert g                                                                       # thm-primroot
    assert sorted(pow(g[0], k, p) for k in range(1, p) if math.gcd(k, p - 1) == 1) == g
    qs = sp.primefactors(p - 1)
    for a in range(1, p):                                                                            # thm-prtest
        assert (order(a, p) == p - 1) == all(pow(a, (p - 1) // q, p) != 1 for q in qs)
    for k in range(1, 2 * p):                                                                        # thm-kth, thm-powersum
        e = math.gcd(k, p - 1)
        cnt = {}
        for x in range(1, p): cnt[pow(x, k, p)] = cnt.get(pow(x, k, p), 0) + 1
        assert len(cnt) == (p - 1) // e and all(c == e for c in cnt.values())
        assert sum(pow(x, k, p) for x in range(1, p)) % p == (p - 1 if k % (p - 1) == 0 else 0)
    for a in range(1, p):                                                                            # cor-primediv
        for kk in range(0, 5):
            if pow(a, 2 ** kk, p) == p - 1: assert order(a, p) == 2 ** (kk + 1) and (p - 1) % 2 ** (kk + 1) == 0
for n in range(2, 200):                                                                              # thm-wilson converse
    assert ((math.factorial(n - 1) + 1) % n == 0) == sp.isprime(n)
    if not sp.isprime(n) and n > 4: assert math.factorial(n - 1) % n == 0
for m in range(2, 200):                                                                              # thm-ordpow
    for a in units(m)[:12]:
        d = order(a, m)
        for k in range(1, 40): assert order(pow(a, k, m), m) == d // math.gcd(d, k)
for m in range(3, 400):                                                                              # thm-unitprod
    s = sum(1 for x in range(m) if x * x % m == 1)
    assert prod_mod(units(m), m) == (m - 1 if s == 2 else 1)
    assert (s == 2) == (m == 4 or any(m in (q ** j, 2 * q ** j) for q in sp.primerange(3, m + 1) for j in range(1, 9)))
assert all(order(a, 8) <= 2 for a in units(8))
assert [pow(2, k, 13) for k in range(12)] == [1, 2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7]                  # index table
assert {a: next(t for t in range(12) if pow(2, t, 13) == a) for a in range(1, 13)} == {1: 0, 2: 1, 3: 4, 4: 2, 5: 9, 6: 5, 7: 11, 8: 3, 9: 8, 10: 10, 11: 7, 12: 6}
assert [pow(2, k, 13) for k in (1, 5, 7, 11)] == [2, 6, 11, 7] and primroots(13) == [2, 6, 7, 11]
assert [pow(3, k, 7) for k in range(1, 7)] == [3, 2, 6, 4, 5, 1]
assert 3628800 == 329890 * 11 + 10 and 720 == 103 * 7 - 1 and math.factorial(5) % 6 == 0 and math.factorial(3) % 4 == 2
assert prod_mod([1, 3, 5, 7], 8) == 1 and prod_mod(units(9), 9) == 8

# ---- N2.3.1 ----
V["open-wil"] = math.factorial(10) % 11
V["c-wil12"] = math.factorial(12) % 13
assert math.factorial(98) % 101 == 50                                                                # ex-bmt20 (example)
x = 1
for k in range(1, 41): x = x * math.factorial(k) ** 2 % 41
assert x == 40 and sum(range(2, 41)) == 819                                                          # ex-mbmt23 (example)
V["p-mbmt16"] = math.factorial(6) % 7
LETTER["2018-utah-state-math-contest-senior-17"] = ("E", math.factorial(18) % 19); V["p-utah18"] = "E"
assert math.factorial(18) % 19 == 18
V["p-15fact"] = math.factorial(15) % 17
V["p-conv"] = sum(1 for n in range(2, 31) if (math.factorial(n - 1) + 1) % n == 0)

# ---- N2.3.2 ----
r = next(r for r in range(1, 1000) if (r * 8) % 12 == 0); V["c-ordpow"] = r                          # order of a^8, ord a = 12
assert V["c-ordpow"] == order(pow(2, 8, 13), 13)
assert next(q for q in sp.primerange(3, 1000) if (pow(2019, 8, q) + 1) % q == 0) == 97               # ex-aime19 (example)
assert pow(2019, 8, 17) == 1 and 2019 % 97 == 79
V["c-dec"] = order(10, 41)
assert 10 ** 5 // 41 == 2439 and (10 ** 5 - 1) % 41 == 0
ps = []; n = 2016 ** 239 - 1; q = 2                                                                  # ex-pumac16 (example)
while len(ps) < 4:
    if n % q == 0: ps.append(q)
    q = sp.nextprime(q)
assert ps == [5, 13, 31, 479] and sum(ps) == 528
qs = [q for q in sp.primerange(2, 100) if any((n * n + n + 1) % q == 0 for n in range(q))]
V["p-pumac10"] = qs[3]
V["p-ordpow"] = next(r for r in range(1, 100) if (12 * r) % 30 == 0)
V["p-ordcount"] = sum(1 for k in range(1, 31) if next(r for r in range(1, 31) if (k * r) % 30 == 0) == 30)
p31 = 31; g31 = primroots(31)[0]                                                                     # realize: an element of order 30
assert order(pow(g31, 12, 31), 31) == V["p-ordpow"] and sum(1 for k in range(1, 31) if order(pow(g31, k, 31), 31) == 30) == V["p-ordcount"]

# ---- N2.3.3 ----
assert primroots(23)[0] == 5 and pow(2, 11, 23) == 1 and pow(3, 11, 23) == 1 and pow(5, 11, 23) == 22  # ex-pr23 (example)
V["c-pr17"] = "A"; assert order(3, 17) == 16 and pow(3, 8, 17) == 16
V["c-mod15"] = max(order(a, 15) for a in units(15)); assert len(units(15)) == 8
V["p-count37"] = len(primroots(37))
V["p-pr41"] = primroots(41)[0]
assert pow(6, 20, 41) == 40 and pow(5, 20, 41) == 1 and pow(3, 8, 41) == 1 and pow(6, 8, 41) == 10
for p in sp.primerange(3, 60):                                                                       # the N2.2.2 necessity claim
    for k in range(2, 40):
        if (k - 1) % (p - 1): assert any(pow(n, k, p) != n % p for n in range(p))

# ---- N2.3.4 ----
assert [x for x in range(13) if pow(x, 3, 13) == 5] == [7, 8, 11]                                     # ex-x3 (example)
assert next(n for n in range(2021, 3000) if (30 * n ** 3 + 143 * n ** 2 + 117 * n - 56) % 13 == 0) == 2024  # ex-smt21
V["p-x5"] = next(x for x in range(13) if pow(x, 5, 13) == 3)
V["p-x6"] = sum(1 for x in range(31) if pow(x, 6, 31) == 1)
V["p-cubes"] = len({pow(x, 3, 31) for x in range(31)})
assert all(sum(pow(n, k, 1009) for n in range(1, 1009)) % 1009 == (1008 if k % 1008 == 0 else 0) for k in list(range(1, 40)) + [1008, 2016, 3024, 1009, 2018102])
# direct: the inner sum depends only on k mod 1008 (Fermat), so sum over one period times counts
inner = [sum(pow(n, k, 1009) for n in range(1, 1009)) % 1009 for k in range(1008)]
cnt = [0] * 1008
for k in range(1, 2018102 + 1): cnt[k % 1008] += 1
V["p-smt18"] = sum(c * v for c, v in zip(cnt, inner)) % 1009

# ---- N2.3.5 ----
V["c-prod15"] = prod_mod(units(15), 15)
assert (math.factorial(100) // math.factorial(4)) % 5050 == 2950                                     # ex-smt19 (example)
V["p-prod98"] = prod_mod(units(98), 98)
V["p-prod1000"] = prod_mod([a for a in range(1, 1000) if a % 2 and a % 5], 1000)

# ---- review ----
V["r-wil97"] = math.factorial(97) % 101
V["r-n25"] = math.factorial(24) % 25
a = sum(Fraction(1, math.comb(101, k)) for k in range(1, 11)) * math.factorial(101)
assert a.denominator == 1; V["r-bmt21"] = a.numerator % 101
cnt = 0
for p in sp.primerange(3, 100):
    E = math.factorial(p - 2)
    for a_ in range(1, p):
        # sum_{i=1}^{E} a^i mod p, by periodicity of a^i (period divides p-1) computed directly
        per = order(a_, p); full, rem = divmod(E, per)
        s = (full * sum(pow(a_, i, p) for i in range(1, per + 1)) + sum(pow(a_, i, p) for i in range(1, rem + 1))) % p
        cnt += s != 0
V["r-pumac15"] = cnt
assert len(list(sp.primerange(3, 100))) == 24
V["r-ord97"] = order(2, 97)
V["r-pr29"] = primroots(29)[0]
V["r-x10"] = sum(1 for x in range(101) if pow(x, 10, 101) == 1)
V["r-ps"] = sum(pow(x, 150, 101) for x in range(1, 101)) % 101
V["r-prodpr"] = prod_mod(primroots(13), 13)
V["r-prod45"] = prod_mod(units(45), 45)

# ---- challenge ----
V["ch-hmmt20f7"] = sum(n for n in range(1, 400) if (15 * math.factorial(n) ** 2 + 1) % (2 * n - 3) == 0)
# n up to 399 is enough: for n >= 3 the divisor must be a prime p = 2n-3 dividing 151 or 119 (checked here by brute force)
assert [n for n in range(1, 400) if (15 * math.factorial(n) ** 2 + 1) % (2 * n - 3) == 0] == [1, 2, 10, 77]
a = (31 - sum(Fraction(1, j) for j in range(1, 31))) * math.factorial(30)
s_ = 1 + sum(Fraction(k, k + 1) for k in range(1, 30))
assert a == s_ * math.factorial(30) and a.denominator == 1; V["ch-smt21nt7"] = a.numerator % 17
V["ch-hmmt24f6"] = sum(n for n in range(50, 101) if pow(2, math.factorial(n), 2 * n + 3) != 1 % (2 * n + 3))
assert [n for n in range(50, 101) if pow(2, math.factorial(n), 2 * n + 3) != 1] == [52, 82, 88]
V["ch-smt21nt10"] = next(n for n in range(1, 10 ** 6) if sum(1 for q in sp.primerange(2, 44) if (pow(n, 44, q) + 1) % q == 0) >= 3)
assert [n for n in range(17) if pow(n, 4, 17) == 16] == [2, 8, 9, 15] and [n for n in range(41) if pow(n, 4, 41) == 40] == [3, 14, 27, 38]
pr73 = primroots(73)
V["ch-pumac15a7"] = sum(1 for k in range(1, 2015) if sum(pow(g, k, 73) for g in pr73) % 73 == 0)
assert sum(1 for k in range(1, 2015) if k % 12 == 0) == 167
# 2022 CHMMC 12: sum over 1 <= a, k <= 2021 of a^k mod 2022, by the period of a^k in k modulo 2022
tot = 0
for a_ in range(1, 2022):
    seq = []; x = a_ % 2022; seen = {}
    k = 1
    while x not in seen:
        seen[x] = k; seq.append(x); x = x * a_ % 2022; k += 1
    start = seen[x] - 1; cyc = seq[start:]; L = len(cyc)
    pre = seq[:start]
    n_ = 2021
    if n_ <= len(pre): tot += sum(pre[:n_])
    else:
        r_ = n_ - len(pre); full, rem = divmod(r_, L)
        tot += sum(pre) + full * sum(cyc) + sum(cyc[:rem])
V["ch-chmmc22"] = tot % 2022

V = {k: (v if isinstance(v, str) else sp.Integer(v)) for k, v in V.items()}
LETTER = {k: (l, sp.nsimplify(v)) for k, (l, v) in LETTER.items()}
assert pow(2, 6, 13) == 77 % 13; V["c-index"] = 6

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add_roots(p):
    q = 1
    for g in range(1, p):
        if len({pow(g, k, p) for k in range(p - 1)}) == p - 1: q = q * g % p
    return q
V["p-own-prodroots"] = _add_roots(101)
def _add_units(m):
    q = 1
    for k in range(1, m):
        if math.gcd(k, m) == 1: q = q * k % m
    return q
V["p-own-which"] = sum(_add_units(m) == m - 1 for m in range(3, 101))

finish("number-theory-2/N2.3", V, LETTER)
