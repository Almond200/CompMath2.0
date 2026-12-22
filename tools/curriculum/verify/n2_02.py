#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.2 (Modular Powers, Orders and Periodicity).

Every answer is recomputed by direct computation (Python's three-argument pow, brute force over the stated
range, or exhaustive search), never by the chapter's reduction; the theorems are checked on all small
moduli. The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_02.py
"""
import math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
I = sp.Integer
def order(a, m):
    assert math.gcd(a, m) == 1
    return next(d for d in range(1, m + 1) if pow(a, d, m) == 1)
def phi(m): return sum(1 for a in range(1, m + 1) if math.gcd(a, m) == 1)

# ---- theorems on all small moduli ----
for p in sp.primerange(2, 60):
    for a in range(-30, 60):
        assert pow(a, p, p) == a % p                                                                  # thm-flt
        if a % p: assert pow(a, p - 1, p) == 1 and (p - 1) % order(a % p, p) == 0                   # cor-ordp
for m in range(2, 80):
    for a in range(m):
        seq = [pow(a, n, m) for n in range(3 * m)]
        first = {}
        for i, v in enumerate(seq):
            if v in first: tail, per = first[v], i - first[v]; break
            first[v] = i
        assert all(seq[n] == seq[n + per] for n in range(tail, 2 * m))                              # thm-eventual
        if math.gcd(a, m) == 1:
            d = order(a, m); assert tail == 0 and per == d and phi(m) % d == 0                       # thm-eventual, thm-euler
            assert all((pow(a, n, m) == 1) == (n % d == 0) for n in range(1, 3 * m))                  # thm-orddiv
assert all(pow(a, 20, 100) == 1 for a in range(100) if math.gcd(a, 100) == 1) and phi(100) == 40
assert pow(2, 40, 100) != 1                                                                          # the warning in N2.2.5
assert sorted((3 * k) % 7 for k in range(1, 7)) == list(range(1, 7))

# ---- opening and N2.2.1 ----
V["open-pow"] = pow(3, 6, 7); assert all(pow(a, 6, 7) == 1 for a in range(1, 7)) and pow(3, 100, 7) == 4
assert pow(3, 45, 101) == 32 and [pow(3, 2 ** k, 101) for k in range(6)] == [3, 9, 81, 97, 16, 54]  # ex-sq
V["c-sq"] = pow(5, 13, 17)
V["p-sq101"] = pow(2, 50, 101)
LETTER["2005-columbus-state-tournament-23"] = ("A", (2 ** 2005 + 1) % 11); V["p-columbus05"] = "A"
V["p-smt19"] = pow(2019, 2019, 7)

# ---- N2.2.2 ----
V["c-flt"] = pow(5, 38, 11)
V["c-pdiv"] = "B"; assert pow(14, 7, 7) == 14 % 7 and pow(14, 6, 7) != 1
g = 0
for n in range(-50, 51): g = math.gcd(g, n ** 13 - n)
assert g == 2730                                                                                     # ex-smt12
assert sum(1 for x in range(2019) if (x ** 8 + 4 * x ** 6 - x * x + 3) % 7) == 289                   # ex-smt19d
g = 0
for n in range(1, 60): g = math.gcd(g, n ** 5 - n)
LETTER["1957-ahsme-32"] = ("E", g); V["p-ahsme57"] = "E"
LETTER["2019-utah-state-math-contest-junior-9"] = ("B", pow(2, 1000, 13)); V["p-utah19"] = "B"
LETTER["2017-amc-10b-14"] = ("D", Fraction(sum(1 for N in range(1, 2021) if pow(N, 16, 5) == 1), 2020)); V["p-amc17"] = "D"
LETTER["2015-fermat-contest-20"] = ("C", sum(1 for a in range(1, 11) if (a ** 2014 + a ** 2015) % 5 == 0)); V["p-fermat15"] = "C"

# ---- N2.2.3 ----
assert order(2, 43) == 14 and pow(2, 7, 43) == 42                                                   # ex-ord43
V["c-ord13"] = order(3, 13)
V["c-gcd"] = max(d for d in range(1, 21) if 20 % d == 0 and 12 % d == 0)
assert any(order(a, m) == 4 for m in range(2, 20) for a in range(m) if math.gcd(a, m) == 1 and pow(a, 20, m) == 1 and pow(a, 12, m) == 1)
cnt = sum(1 for n in range(2, 2020) if (10 ** n + 1) % 101 == 0); assert cnt == 505                 # ex-amc18
LETTER["2018-amc-10b-13"] = ("C", cnt)
V["p-ordrev"] = next(p for p in sp.primerange(3, 10 ** 4) if order(2, p) == 10)
V["p-mbmt19"] = sum(1 for k in range(1, 101) if (6 ** k + 2 * 5 ** k - 1) % 31 == 0)
V["p-pumac18"] = sum(1 for n in range(1, 2018) if (pow(25, n, 13) + pow(9, n, 13)) % 13 == 0)
V["p-pumac08"] = next(n for n in range(1, 10 ** 4) if (pow(32, n, 167) - 2) % 167 == 0)
assert order(2, 167) == 83

# ---- N2.2.4 ----
assert [pow(2, n, 40) for n in range(11)] == [1, 2, 4, 8, 16, 32, 24, 8, 16, 32, 24]
last = [pow(6, n, 100) for n in range(1, 40)]
V["c-period"] = next(p for p in range(1, 30) if all(last[n] == last[n + p] for n in range(5, 30)))
R = {pow(2, n, 1000) for n in range(0, 2000)}; assert len(R) == 103 and sum(R) % 1000 == 7       # ex-aime11
s2 = [pow(2, n, 100) for n in range(0, 200)]
V["p-lehigh11"] = min(p for p in range(1, 100) if any(all(s2[k + p] == s2[k] for k in range(n, n + 60)) for n in range(1, 40)))
V["p-lehigh09"] = pow(3, 2009, 21)
V["p-pumac21"] = (2 ** (3 ** 5) + 3 ** (5 ** 2) + 5 ** (2 ** 3)) % 30
V["p-cmimc16"] = sum(1 for a in range(0, 101) for b in range(a + 1, 101) if (2 ** b - 2 ** a) % 2016 == 0)

# ---- N2.2.5 ----
V["c-euler"] = pow(3, 24, 100); assert pow(3, 20, 100) == 1 and order(3, 31) == 30
N = pow(2022, 2022)
assert pow(2022, N, 100) == 56                                                                       # ex-smt22 (N has 6680 digits; pow handles it)
assert min(n for n in range(1, 1000) if pow(2013, n, 1000) == 1) == 100                              # ex-pumac13
LETTER["2024-amc-10b-18"] = ("B", len({pow(a, 100, 125) for a in range(125)})); V["p-amc24"] = "B"
V["p-pumac15"] = min(n for n in range(1, 100) if pow(n, 15, 29) == 20)
V["p-common"] = min(k for k in range(1, 101) if all(pow(a, k, 100) == 1 for a in range(100) if math.gcd(a, 100) == 1))
V["p-1003"] = pow(3, 1003, 100)

# ---- Review ----
LETTER["2011-columbus-state-tournament-44"] = ("B", sum(pow(k, 2011, 2011) for k in range(1, 2011)) % 2011); V["r-columbus11"] = "B"
V["r-lehigh18"] = min(n for n in range(2, 10 ** 4) if pow(3, n, 1000) == 3)
V["r-14"] = pow(14, 2026, 100)
V["r-77"] = pow(2, 2026, 77)
V["r-ord7"] = order(7, 1000)
V["r-pumacb15"] = sum(1 for p in sp.primerange(3, 100) for a in range(1, p) if (pow(a, p - 2, p) - a) % p == 0)
assert len(list(sp.primerange(3, 101))) == 24
sols = set()
P = list(sp.primerange(2, 60))
for a in P:
    for b in P:
        for c in P:
            v = a ** 4 + b ** 4 + c ** 4 - 3
            if sp.isprime(v): sols.add(v)
assert sols == {719}                                                                                 # small search; the solution's argument covers all primes
V["r-pumac09"] = sum(sols)
S = [2 ** i + 2 ** j for i in range(0, 21) for j in range(i + 1, 21) if 2 ** i + 2 ** j <= 2 ** 20]
V["r-duke13"] = sp.Rational(sum(1 for v in S if v % 9 == 0), len(S))
best = None
for n0 in range(124):
    seq = [n0]
    for k in range(300): seq.append((2 * seq[-1] + 1) % 124)
    if seq[1] == seq[0]: continue
    l = next((l for l in range(1, 300) if seq[l] == n0), None)
    if l is not None: best = l if best is None else min(best, l)
LETTER["2018-umd-hsmc-part-i-17"] = ("D", best); V["r-umd18"] = "D"
# 9^(8^(7^(6^(5^(4^(3^2)))))) mod 100: reduce with the exact cycle structure, checked against small towers
def tower_mod(bases, m):
    """b0^(b1^(...)) mod m by recursion on the eventual period of powers of b0 modulo m."""
    if len(bases) == 1: return bases[0] % m, bases[0]
    if m == 1 and len(bases) > 3: return 0, None   # a tower of height > 3 here is far above any tail
    seq, seen = [], {}
    x = 1
    for n in range(4 * m + 10):
        seq.append(x); x = x * bases[0] % m
    tail = next(t for t in range(4 * m) if any(all(seq[k] == seq[k + p] for k in range(t, t + 2 * m)) for p in range(1, m + 1)))
    per = next(p for p in range(1, m + 1) if all(seq[k] == seq[k + p] for k in range(tail, tail + 2 * m)))
    e_mod, e_big = tower_mod(bases[1:], per)
    e = e_mod if e_big is None or e_big >= tail + per else e_big
    while e < tail: e += per
    return seq[e] if e < len(seq) else pow(bases[0], e, m), None
for small in ([3, 2], [4, 3, 2], [2, 3, 2], [5, 4, 3, 2]):
    big = small[-1]
    for b in reversed(small[:-1]): big = b ** big
    assert tower_mod(small, 100)[0] == big % 100
V["r-bmt16"] = tower_mod([9, 8, 7, 6, 5, 4, 3, 2], 100)[0]
f = 2012
for k in range(2013): f = 2 * f - 2   # f_2013 = f_1 applied 2013 times
assert f == 2 ** 2013 * 2010 + 2
V["r-bmt13"] = f % 2011
def shuffle(d):
    new = []
    for i in range(5):
        new.append(d[i])
        if i < 4: new.append(d[5 + i])
    return new
deck = list(range(9)); d = shuffle(deck); k = 1
while d != deck: d = shuffle(d); k += 1
V["r-chmmc14"] = k
def pumac22(p):
    return (pow(p * p + p + 20, p * p + p + 2, p) + 4 * pow(p * p + p + 22, p * p - p + 4, p)) % p == 0
V["r-pumac22"] = sum(p for p in sp.primerange(2, 2000) if pumac22(p))
assert all(not pumac22(p) for p in sp.primerange(2000, 3000)) and 20 ** 4 + 4 * 22 ** 4 == 2248 * 488 == 2 ** 6 * 61 * 281

# ---- Challenge ----
V["ch-lehigh25"] = order((2 ** 16 + 1) % 641, 641); assert (2 ** 32 + 1) % 641 == 0
V["ch-aime18"] = order(3, 143 ** 2)
M = math.factorial(6) * 11
ok = lambda a, b, q: all((pow(x, a, q) - pow(x, b, q)) % q == 0 for x in range(q))
best = min((a + b, a, b) for b in range(1, 10) for a in range(b + 1, 200) if all(ok(a, b, q) for q in (16, 9, 5, 11)))
assert best[1:] == (64, 4) and ok(64, 4, M)          # the minimum, checked on every residue modulo 6!*11 directly
V["ch-chmmc22"] = best[0]
sys.setrecursionlimit(10000)
def hmmt16(n):
    # a_1 = 2^n and a_1000 = 2^2^...^2^n (1000 twos), both reduced modulo 100 by tower_mod
    return (tower_mod([2] * 1000 + [n], 100)[0] - pow(2, n, 100)) % 100 == 0
V["ch-hmmt16"] = sum(1 for n in range(1, 1001) if hmmt16(n))
V["ch-smt22d"] = sum(x for x in range(1, 1011) if (pow(x + 1, 1011, 1011) - pow(x, 1011, 1011) - 1) % 1011 == 0)
def chmmc15_ok(n):
    for p in (17, 31):
        if any(pow(u, n, p) != 1 for u in range(1, p)): return False
    return True
V["ch-chmmc15"] = min(n for n in range(1, 1000) if chmmc15_ok(n))
assert all((pow(3, k, 17) != 1) for k in range(1, 16)) and order(3, 31) == 30

V = {k: (v if isinstance(v, str) else (v if isinstance(v, sp.Rational) else I(v))) for k, v in V.items()}
LETTER = {k: (l, sp.nsimplify(v)) for k, (l, v) in LETTER.items()}
finish("number-theory-2/N2.2", V, LETTER)
