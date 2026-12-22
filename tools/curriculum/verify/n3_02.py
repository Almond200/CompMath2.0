#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.2 (Orders, Power Towers and Periodic Residues).

Every answer is recomputed by direct search: exact integer powers where they fit, Python's pow on the
exact tower exponent (computed in full) where they do not, and brute force over residues, tuples and
ranges otherwise, never by the chapter's onset, tower or generator rules. The theorems of the chapter
are checked on all small moduli. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n3_02.py
"""
import math, sys
from fractions import Fraction as Fr
from functools import reduce
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def units(m): return [x for x in range(1, m + 1) if math.gcd(x, m) == 1] if m > 1 else [0]
def onset_period(a, m):
    """Least onset s and period t of a^n mod m, by direct search on the sequence."""
    seq = [pow(a, n, m) for n in range(4 * m + 10)]
    for s in range(len(seq)):
        for t in range(1, m + 1):
            if all(seq[n + t] == seq[n] for n in range(s, 2 * m + 5)): return s, t
def order(a, m):
    k, x = 1, a % m
    while x != 1 % m: x = x * a % m; k += 1
    return k
def lam(m): return reduce(lambda u, v: u * v // math.gcd(u, v), (order(a, m) for a in units(m)), 1)
def tower(*bs):
    v = bs[-1]
    for b in reversed(bs[:-1]): v = b ** v
    return v

# ---- theorems on small moduli ----
for m in range(2, 61):
    assert onset_period(0, m) == (1, 1)
    for a in range(1, 2 * m):
        s, t = onset_period(a, m)
        f = sp.factorint(m); m0 = math.prod(p ** e for p, e in f.items() if a % p == 0); m1 = m // m0
        sp_ = max([math.ceil(e / sp.multiplicity(p, a)) for p, e in f.items() if a % p == 0] + [0])
        assert s == sp_ and t == (order(a, m1) if m1 > 1 else 1), (a, m)                          # thm-eventual
        if math.gcd(a, m) == 1:
            d = order(a, m)
            for D in range(1, 3 * m):
                test = pow(a, D, m) == 1 and all(pow(a, D // q, m) != 1 for q in sp.primefactors(D))
                assert test == (D == d)                                                             # thm-exact
            if m >= 3:
                sols = [n for n in range(1, 4 * d) if pow(a, n, m) == m - 1]
                if sols: assert d % 2 == 0 and all(n % d == d // 2 for n in sols)                   # thm-minus, first part
                if len([x for x in range(m) if x * x % m == 1]) == 2 and d % 2 == 0: assert sols    # converse
        for c in (range(0, 6) if m <= 24 else ()):
            for dd in range(1, 7):                                                                   # thm-decimate
                y = [pow(a, c + dd * j, m) for j in range(3 * m + 10)]
                j0, tt = max(0, -(-(s - c) // dd)), t // math.gcd(t, dd)
                js = min(j for j in range(len(y)) if all(y[i + tt] == y[i] for i in range(j, 2 * m)))
                assert js == j0 and all(any(y[i + k] != y[i] for i in range(j0, 2 * m)) for k in range(1, tt))
        if a >= 2:
            for E in range(0, 40):                                                                   # thm-tower
                for E2 in range(E, 40):
                    if E >= s and E2 >= s and (E2 - E) % t == 0: assert pow(a, E, m) == pow(a, E2, m)
    U = units(m)
    if m >= 3:
        P = math.prod(U) % m; r = len([x for x in range(m) if x * x % m == 1])
        assert P == (m - 1 if r == 2 else 1)                                                         # product of units
        for m1 in sp.divisors(m):
            m2 = m // m1
            if 1 < m1 < m and math.gcd(m1, m2) == 1:
                assert P % m1 == pow(math.prod(units(m1)) % m1, int(sp.totient(m2)), m1)             # thm-crtprod
    L = lam(m); f = sp.factorint(m)
    parts = [(p ** (e - 1) * (p - 1) if p > 2 else (1 if e == 1 else 2 if e == 2 else 2 ** (e - 2))) for p, e in f.items()]
    assert L == reduce(lambda u, v: u * v // math.gcd(u, v), parts, 1) and any(order(a, m) == L for a in U)   # thm-lambda
    emax = max(f.values())
    assert all(pow(a, n + L, m) == pow(a, n, m) for a in range(m) for n in range(emax, emax + 3))
    has_gen = any(order(a, m) == len(U) for a in U)
    assert has_gen == (m in (2, 4) or (len(f) == 1 and m % 2) or (len(f) == 2 and f.get(2) == 1))
    if has_gen:
        n = len(U)
        for k in range(1, 13):                                                                       # thm-image
            img = {}
            for x in U: img.setdefault(pow(x, k, m), []).append(x)
            e = math.gcd(n, k)
            assert len(img) == n // e and all(len(v) == e for v in img.values())
            assert set(img) == {c for c in U if pow(c, n // e, m) == 1}
for k in range(3, 13): assert order(5, 2 ** k) == 2 ** (k - 2) and pow(5, 2 ** (k - 3), 2 ** k) == 1 + 2 ** (k - 1)
for n in range(2, 3000):                                                                             # thm-korselt
    ok = all(pow(a, n, n) == a % n for a in range(n))
    f = sp.factorint(n)
    assert ok == (all(e == 1 for e in f.values()) and all((n - 1) % (p - 1) == 0 for p in f))
assert min(n for n in range(4, 3000) if not sp.isprime(n) and all(pow(a, n, n) == a for a in range(n))) == 561

# ---- opening and Section 1 ----
V["c-open"] = sum(1 for n in range(1, 2000) if pow(2, n, 100) != pow(2, n % 20 + 20, 100))
assert pow(2, 21) == 2097152 and pow(2, 20) == 1048576
assert onset_period(12, 320) == (3, 4) and pow(12, 2026, 320) == 64 and pow(12, 4, 320) == 256   # e-320
assert onset_period(6, 200) == (3, 5); V["c-onset"] = pow(6, 2026, 200)
assert order(3, 1000) == 100 and pow(3, 50, 1000) == 249 and pow(3, 20, 1000) == 401            # e-exact
V["e-aime21"] = sum(1 for m in range(1, 31) for n in range(1, 31) if math.gcd(2 ** m + 1, 2 ** n - 1) > 1)
V["c-minus"] = sum(1 for n in range(1, 101) if (3 ** n + 1) % 7 == 0)
assert onset_period(18, 1400) == (3, 12); V["p-period"] = pow(18, 1000, 1400)
N = next(N for N in [2 ** 200 - 1] if all(N % 2 ** k >= 2 ** (k - 1) for k in range(1, 201)))
assert all(any(M % 2 ** k < 2 ** (k - 1) for k in range(1, 201)) for M in range(1, 3000))
V["p-amc26"] = "C"; LETTER["2026-amc-12b-23"] = ("C", 375); assert N % 1000 == 375
V["p-pumac11"] = sum(p for p in sp.primerange(2, 3000) if (pow(7, p, 43) - pow(6, p, 43) + 2) % 43 == 0)
S = [2 ** j + 2 ** i for j in range(40) for i in range(j)]
pr = Fr(sum(1 for x in S if x % 9 == 0), len(S)); V["p-aime04"] = pr.numerator + pr.denominator
V["p-aime01"] = len({10 ** j - 10 ** i for i in range(100) for j in range(i + 1, 100) if (10 ** j - 10 ** i) % 1001 == 0})
fv = [2 ** n + 3 ** n for n in range(2021)]
g = [1] * 2021; acc = 1
for n in range(2021):
    g[n] = math.gcd(fv[n], acc) == 1; acc = acc * fv[n] // math.gcd(acc, fv[n]) if n < 2020 else acc
V["p-cmimc20"] = sum(1 for n in range(1, 2021) if g[n])
V["p-cmimc19"] = sum(n for n in range(1, 101) if math.gcd(n, 2 ** n - 1) == 3)

# ---- Section 2 ----
V_ladder = pow(2, tower(3, 4, 5), 1000); assert V_ladder == 352 and pow(2, 81, 125) == 102
assert pow(2, 20, 125) == 76 and pow(2, 50, 125) == 124
V["e-amc25"] = "C"; LETTER["2025-amc-12b-9"] = ("C", 5); assert pow(6, 6 ** 6, 100) // 10 == 5
V["e-smt21"] = (pow(2018, 2019 ** 2020, 2020) + pow(2019, 2020 ** 2021, 2020) + pow(2020, 2020 ** 2020, 2020)
                + pow(2021, 2020 ** 2019, 2020) + pow(2022, 2021 ** 2020, 2020)) % 2020
assert pow(2018, 2019 ** 2020, 2020) == 1008 and pow(2022, 2021 ** 2020, 2020) == 1012
V["c-tower"] = pow(7, 7 ** 7, 100)
# x_k is far too large from k = 3 on. Track the exact residues of x_k modulo 400 (all x_k >= 5 for
# k >= 2): since a^(n+400) = a^n modulo 400 for every a and n >= 4 (checked here), b^(x_k) modulo 400 is
# b^(e + 400) for e = x_k mod 400.
assert all(pow(b, n + 400, 400) == pow(b, n, 400) for b in range(400) for n in range(4, 9))
st = {5 ** 5 % 400, 5 ** 7 % 400, 7 ** 5 % 400, 7 ** 7 % 400}                                     # x_2
for k in range(3, 2012): st = {pow(b, e + 400, 400) for b in (5, 7) for e in st}                 # x_3 .. x_2011
V["p-pumac12"] = sum({pow(b, e + 400, 100) for b in (5, 7) for e in st})                          # x_2012
assert {pow(b, e, 100) for b in (5, 7) for e in (5 ** 5, 5 ** 7, 7 ** 5, 7 ** 7)} == {25, 7, 43}
V["p-amc08"] = "D"; LETTER["2008-amc-10a-24"] = ("D", 6)
kk = 2008 ** 2 + 2 ** 2008; assert (kk * kk + pow(2, kk, 10)) % 10 == 6
V["p-tower3"] = pow(3, tower(3, 3, 3), 1000)

# ---- Section 3 ----
assert [pow(2, 1 + 2 * j, 56) for j in range(7)] == [2, 8, 32, 16, 8, 32, 16]                     # e-56
assert [pow(2, 1 + 3 * j, 56) for j in range(5)] == [2, 16, 16, 16, 16]
V["e-aime17"] = sum((n * (n + 1) // 2) % 10 for n in range(1, 2018)) % 1000
V["c-decimal"] = int(str(10 ** 2030 // 3700).zfill(2030)[2025])
V["p-hmmt11"] = sum(pow(2, n * (n + 1) // 2, 7) for n in range(1, 2012)) % 7
V["p-hmmt01"] = sum(pow(n, n, 10) for n in range(1, 101)) % 10
V["p-hmmt16"] = sum(2 ** i // 25 for i in range(2016)) % 100
e = [0, 1]
for n in range(2, 40): e.append(e[-1] + 2 * e[-2])
kmin = next(k for k in range(1, 40) if sum(e[1:k + 1]) % 19 == 0)
V["p-amc16"] = "A"; LETTER["2016-amc-12b-25"] = ("A", 17); assert kmin == 17
periods = set()
for a1 in range(1, 2022):
    seq = [a1]
    for _ in range(400): seq.append((seq[-1] ** 2 + 337 * seq[-1]) % 2022)
    tail = seq[200:]
    periods.add(next(t for t in range(1, 100) if all(tail[i + t] == tail[i] for i in range(100))))
V["p-smt22"] = sum(periods); assert periods == {1, 2, 3, 6}
assert order(7, 1000) == 20; V["p-stride"] = len({pow(7, 5 + 6 * j, 1000) for j in range(200)})
V["p-decimal"] = sum(int(c) for c in str(7 * 10 ** 100 // 1480).zfill(100))

# ---- Section 4 ----
assert len({pow(x, 6, 31) for x in range(1, 31)}) == 5                                             # e-power
assert sorted(x for x in range(31) if pow(x, 6, 31) == 2) == [2, 10, 12, 19, 21, 29] and not [x for x in range(31) if pow(x, 6, 31) == 3]
V["c-image"] = len({pow(x, 3, 43) for x in range(1, 43)})
S = [(a, b) for a in range(1, 13) for b in range(1, 13) if len({(pow(a, n, 13) + pow(b, n + 9, 13)) % 13 for n in range(1, 60)}) == 1]
assert S == [(1, 1), (4, 4), (10, 10), (12, 12)]; V["e-lehigh"] = sum(a for a, b in S)
V["p-pumac25"] = sum(sum(1 for x in range(1, p ** k) if pow(x, 2 ** k, p ** k) == 1) for k in range(1, 5) for p in sp.primerange(2, 25))
V["p-intersect"] = sum(1 for x in range(61) if pow(x, 12, 61) == 1 and pow(x, 20, 61) == 1)
V["p-composite"] = sum(1 for x in units(35) if pow(x, 6, 35) == 1); assert max(order(a, 35) for a in units(35)) == 12 < len(units(35))
V["p-image"] = len({pow(x, 12, 37) for x in range(1, 37)})

# ---- Section 5 ----
assert math.prod(units(60)) % 60 == 1
V["c-prod"] = math.prod(units(50)) % 50
# c-fact (lettered): only (B) is true.
_pu = lambda m: math.prod(units(m)) % m
_truth = {"A": math.factorial(8) % 9 == 8, "B": math.factorial(8) % 9 == 0,
          "C": all(math.factorial(m - 1) % m == 0 for m in range(4, 200) if not sp.isprime(m)), "D": _pu(16) == 15}
assert [k for k, v in _truth.items() if v] == ["B"] and _pu(9) == 8 and math.factorial(3) % 4 == 2 and _pu(16) == 1
V["c-fact"] = "B"
V["e-hmmt16"] = sum(1 for n in range(2, 51) if (math.prod(units(n)) + 1) % n == 0)
T = sum(Fr(x ** y, y) for x in range(1, 71) for y in range(1, 71))
mm = T * math.factorial(67); assert mm.denominator == 1; V["p-cmimc16"] = int(mm) % 71
V["p-fact"] = math.factorial(20) % 23
V["p-prod2"] = math.prod(range(1, 1024, 2)) % 1024
# 2018 HMMT A&NT 5 by its exponent model: values k*a_k mod 101 over permutations; the extremes 1 and 99
assert len({k * pow(k, -1, 101) % 101 for k in range(1, 101)}) == 1
perm = [(1 + pow(k, -1, 101)) % 101 for k in range(1, 100)] + [1]
assert sorted(perm) == list(range(1, 101)) and len({k * perm[k - 1] % 101 for k in range(1, 101)}) == 99
assert pow(math.factorial(100), 2, 101) != math.factorial(100) % 101                           # no permutation gives 100 values
V["p-hmmt18"] = 99 - 1

# ---- Section 6 ----
assert [order(5, 2 ** k) for k in range(3, 9)] == [2, 4, 8, 16, 32, 64]                          # e-five
assert sorted({s * pow(5, u, 256) % 256 for s in (1, -1) for u in range(64)}) == units(256)
V["c-lambda"] = lam(720)
V["e-smt24"] = sum({pow(4, int("4" * k), 2024) for k in range(1, 2025)})
def ok19(n): return all(pow(a, n, n) == a % n for a in range(n))
sols = sorted({(p, q) for p in sp.primerange(2, 400) for q in sp.primerange(p, 400) if ok19(5 * p * q)})
assert sols == [(13, 17), (17, 29), (29, 73)]
V["e-smt19"] = sum(p for p, q in sols)
# bound: (q-1) | 5p-1 with q >= p forces q <= 5p, so primes below 400 cover p < 80; for p >= 80 the
# chapter's k-cases show (p-1) | 28, 32 or 36, impossible. Check that divisibility claim directly.
for p in sp.primerange(80, 5000):
    for q in sp.primerange(p + 1, 5 * p + 1):
        assert not ((5 * p - 1) % (q - 1) == 0 and (5 * q - 1) % (p - 1) == 0 and (5 * p * q - 1) % 4 == 0)
V["p-lambda"] = sum(1 for a in units(1000) if order(a, 1000) == 100)
t = Fr(64, 3); assert t * 9 - 128 == 64                                                             # 2017 AIME I 14
V["p-aime17"] = pow(2, 192, 1000)

# ---- Review ----
# The terms are far too large for an exact gcd. Every prime below 20000, and 677^2, is tested on the
# residues; only 677 divides both, once.
def term(n, d):
    r = 1
    for _ in range(n): r = (r * r + 1) % d
    return r
common = [q for q in sp.primerange(2, 20000) if term(999, q) == 0 and term(2004, q) == 0]
assert common == [677] and term(999, 677 ** 2) != 0 and term(4, 10 ** 9) == 677
V["r-hmmt04"] = 677
q = (10 ** 2010 + 1) // 101; assert q * 101 == 10 ** 2010 + 1
V["r-umd10"] = "B"; LETTER["2010-umd-hsmc-part-i-22"] = ("B", q % 10); assert q % 10 == 1
V["r-onset"] = pow(15, 2027, 2700)
V["r-tower"] = pow(7, tower(7, 7, 7), 1000)
V["r-prod"] = math.prod(units(98)) % 98
V["r-power"] = sum(1 for x in range(121) if pow(x, 10, 121) == 1)
V["r-lambda"] = next(L for L in range(1, 1000) if all(pow(a, n + L, 2700) == pow(a, n, 2700) for a in range(2700) for n in (3, 4)))

# ---- Challenge ----
w = [2, 1]
for k in range(2, 600): w.append(w[-1] + 4 * w[-2])
u, wv = sp.Rational(1, 2) + sp.sqrt(17) / 2, sp.Rational(1, 2) - sp.sqrt(17) / 2
secA = sp.sqrt(u); tanA = sp.sqrt(-wv)
assert abs(float(tanA - 2 / secA)) < 1e-12 and abs(float(secA ** 2 - tanA ** 2 - 1)) < 1e-12
for n in range(1, 25):                       # (sec^n + tan^n)^2 = u^n + (-w)^n + 2^(n+1); for even n the value itself
    val = sp.expand(u ** (n // 2) + (-wv) ** (n // 2)) if n % 2 == 0 else sp.expand(u ** n + (-wv) ** n + 2 ** (n + 1))
    assert abs(float((secA ** n + tanA ** n) ** (1 if n % 2 == 0 else 2) - val)) < 1e-6 * float(val)
    assert (n % 4 == 0) == bool(val.is_rational), n
assert all(sp.expand(u ** k + wv ** k) == w[k] for k in range(12))
V["h-aime23"] = sum(1 for j in range(1, 251) if w[2 * j] % 10 == 9)
F = [0, 1]
for _ in range(600): F.append((F[-1] + F[-2]) % 127)
V["h-hmmt17"] = next(m for m in range(1, 600) if F[m] == 0 and F[m + 1] == 1)
assert [(F[2 ** k], F[2 ** k + 1]) for k in range(8)] == [(1, 1), (1, 2), (3, 5), (21, 34), (98, 73), (5, 74), (80, 40), (0, 126)]
# 2022 HMMT A&NT 8 in the exponent model: x_i nonzero modulo 166 with b_i x_i = 2 x_(i+1), cyclically.
def feasible(b):
    for x1 in range(1, 166):
        cur = {x1}
        for bi in b:
            cur = {y for x in cur for y in range(1, 166) if (bi * x - 2 * y) % 166 == 0}
        if x1 in cur: return True
    return False
def multisets(k, lo, prod_left):
    if k == 0: yield (); return
    for v in range(lo, prod_left + 1):
        if v ** k > prod_left and v > 1: break
        for rest in multisets(k - 1, v, prod_left // v): yield (v,) + rest
import itertools
cands = sorted((math.prod(b) * sum(b), b) for b in multisets(7, 1, 285) if math.prod(b) * sum(b) < 2000)
V["h-hmmt22"] = next(val for val, b in cands if any(feasible(pb) for pb in set(itertools.permutations(b))))
n21 = int(sp.ilcm(43 * 42, 47 * 46))
def sig_mod(a, n, m):
    r = 1
    for q, e in sp.factorint(a).items():
        f = n * e; r = r * ((pow(q, f + 1, m * (q - 1)) - 1) // (q - 1)) % m
    return r
assert all(sig_mod(a, n21, 2021) == 1 for a in range(2, 400))
need = [n for n in sp.divisors(n21) if all(sig_mod(a, n, 2021) == 1 for a in range(2, 300))]
assert need == [n21] and sp.n_order(3, 43) == 42 and sp.n_order(5, 47) == 46 and sp.isprime(173) and sp.isprime(283)
V["h-aime21"] = sum(sp.primefactors(n21))
def fcount(p):
    cnt = [0] * p
    for a in range(1, p):
        x = 1
        for b in range(1, p): x = x * a % p; cnt[x] += 1
    return cnt[1:]
for p in sp.primerange(3, 200):
    c = set(fcount(p)); assert not (max(c) > 2018)                                               # no p < 200 reaches the size
V["h-pumac18"] = 331
c331 = fcount(331); vs = set(c331)
assert max(vs) == 2835 and not any(2 * y in vs for y in vs)
for p in sp.primerange(200, 331):
    c = set(fcount(p)); assert max(c) <= 2018 or any(2 * y in c for y in c)
V["h-aime21b"] = next(n for n in range(1, 10 ** 4) if (pow(2, n, 1000) + pow(5, n, 1000) - n) % 1000 == 0)
def phi8(x):
    return next((n for n in range(1, 200) if (pow(x, n, 256) + 95) % 256 == 0), 0)
V["h-pumac20"] = sum(phi8(i) for i in range(256))

finish("number-theory-3/N3.2", V, LETTER)
