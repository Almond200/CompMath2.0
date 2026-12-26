#!/usr/bin/env python3
"""Independent verification of number-theory-2/N2.1 (Modular Inverses and the Chinese Remainder Theorem).

Every answer is recomputed by exhaustive search over residues or over the stated range, never by the
chapter's construction; the theorems are checked on all small moduli. The shared end
(verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/n2_01.py
"""
import itertools, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
I = sp.Integer
def omega(m): return len(sp.factorint(m))

# ---- theorems on all small moduli ----
for m in range(2, 61):
    for a in range(m):
        inv = [b for b in range(m) if a * b % m == 1]
        assert (len(inv) == 1) == (math.gcd(a, m) == 1) and len(inv) <= 1                        # thm-unit
        for b in range(m):
            sols = [x for x in range(m) if a * x % m == b]
            d = math.gcd(a, m)
            assert len(sols) == (d if b % d == 0 else 0)                                            # thm-linear
    assert sum(1 for x in range(m) if x * x % m == x) == 2 ** omega(m)                              # thm-idem
for m in range(2, 25):
    for n in range(2, 25):
        g, L = math.gcd(m, n), m * n // math.gcd(m, n)
        for a in range(m):
            for b in range(n):
                sols = [x for x in range(L) if x % m == a and x % n == b]
                assert len(sols) == (1 if (a - b) % g == 0 else 0)                                  # thm-compat / thm-crt
for m1, m2 in [(4, 9), (8, 15), (7, 10)]:
    for coeffs in itertools.product(range(-2, 3), repeat=3):
        N = lambda m: sum(1 for x in range(m) if (coeffs[0] * x * x + coeffs[1] * x + coeffs[2]) % m == 0)
        assert N(m1 * m2) == N(m1) * N(m2)                                                          # thm-mult
table = {(x % 3, x % 5): x for x in range(15)}; assert len(table) == 15 and table[(0, 1)] == 6 and table[(2, 3)] == 8

# ---- opening and N2.1.1 ----
V["open-bus"] = min(t for t in range(200) if t % 7 == 3 and t % 5 == 1)
assert [t for t in range(110) if t % 7 == 3 and t % 5 == 1] == [31, 66, 101]
V["c-inv7"] = next(b for b in range(11) if 7 * b % 11 == 1)
assert next(b for b in range(100) if 23 * b % 100 == 1) == 87                                     # ex-euclid
V["c-unit"] = "A"; assert [a for a in (7, 6, 10, 9) if math.gcd(a, 15) == 1] == [7]
xy = [(x, y) for x in range(1, 10) for y in range(1, 20) if 57 * x + 22 * y == 400]
assert xy == [(2, 13)]; LETTER["2025-amc-12b-5"] = ("E", 15)                                      # ex-amc25
V["p-inv101"] = next(b for b in range(101) if 37 * b % 101 == 1)
V["p-lehigh10"] = next(n for n in range(1, 10 ** 5) if 19999 * n % 10000 == 2010)
units5 = {a for a in range(5) if any(a * b % 5 == 1 for b in range(5))}
assert units5 == {1, 2, 3, 4}; V["p-utah14"] = "A"; LETTER["2014-utah-state-math-contest-senior-27"] = ("A", 0)

# ---- N2.1.2 ----
assert [x for x in range(30) if 12 * x % 30 == 18] == [4, 9, 14, 19, 24, 29]                     # ex-lin
assert not any(2 * x % 30 == 3 for x in range(30))
V["c-solv"] = sum(1 for x in range(9) if 6 * x % 9 == 4)
V["p-lin14"] = next(x for x in range(1, 100) if 14 * x % 36 == 22)
V["p-lin15"] = sum(1 for x in range(40) if 15 * x % 40 == 25)

# ---- N2.1.3 ----
V["c-crt"] = next(x for x in range(15) if x % 3 == 2 and x % 5 == 4)
best = None                                                                                        # ex-exponents, by search
for a in range(60):
    for b in range(60):
        for c in range(60):
            if (a - 1) % 2 == 0 and b % 2 == 0 and c % 2 == 0 and a % 3 == 0 and (b - 1) % 3 == 0 and c % 3 == 0 \
               and a % 5 == 0 and b % 5 == 0 and (c - 1) % 5 == 0:
                v = a * math.log(2) + b * math.log(3) + c * math.log(5)
                if best is None or v < best[0]: best = (v, a, b, c)
assert best[1:] == (15, 10, 6)
n6 = min(n for n in range(1, 1000) if n % 6 == 4 and n % 5 == 3); assert n6 == 28
V["p-amc06"] = "A"; LETTER["2006-amc-8-23"] = ("A", n6 % 7)
V["p-bmt13"] = [n for n in range(501, 1000) if n % 25 == 6 and n % 9 == 7 and n % 2][0]
inter = sorted({1 + 47 * k for k in range(200)} & {2 + 43 * k for k in range(200)})
V["p-columbus"] = "E"; LETTER["2021-columbus-state-tournament-6"] = ("E", sum(map(int, str(inter[1]))))

# ---- N2.1.4 ----
assert not any(x % 4 == 1 and x % 6 == 2 for x in range(24))                                     # ex-incompat
assert [x for x in range(24) if x % 4 == 1 and x % 6 == 3] == [9, 21]
V["c-clash"] = "A"; assert not any(x % 8 == 3 and x % 12 == 5 for x in range(24))
V["c-compat"] = next(x for x in range(36) if x % 12 == 5 and x % 18 == 11)
assert [n for n in range(1, 6000) if all((n + k - 3) % k == 0 for k in range(3, 10))][:2] == [3, 2523]   # ex-lehigh03
n51 = min(n for n in range(1, 10 ** 4) if all(n % k == k - 1 for k in range(2, 11)))
V["p-ahsme51"] = "D"; LETTER["1951-ahsme-37"] = ("D", n51)
c18 = sum(1 for n in range(100, 1000) if (n % 6, n % 9, n % 11) == (2, 5, 7))
V["p-amc18"] = "E"; LETTER["2018-amc-8-21"] = ("E", c18)
c26 = sum(1 for x in range(1, 2027) if x % 2 == 0 or x % 3 == 0 or x % 4 == 1 or x % 6 == 5 or x % 12 == 7)
V["p-amc26"] = "E"; LETTER["2026-amc-12a-12"] = ("E", c26)

# ---- N2.1.5 ----
sol = [x for x in range(1, 1001) if (x % 3, x % 5, x % 7) == (2, 3, 2)]
assert sol[0] == 23 and len(sol) == 10 and (2 * 35 * 2 + 3 * 21 + 2 * 15) % 105 == 23              # ex-full
assert not any((x % 6, x % 10, x % 14) == (2, 3, 2) for x in range(420))
V["c-range"] = sum(1 for x in range(1000, 2001) if x % 105 == 23)
assert min(n for n in range(501, 5000) if n % 21 == 5 and n % 22 == 3) == 509                     # ex-pumac12
V["p-smt21"] = min(n for n in range(1, 10 ** 5) if (n % 5, n % 7, n % 9, n % 13) == (1, 4, 5, 10))
V["p-pumac13"] = min(n for n in range(1, 10 ** 6) if (n % 3, n % 5, n % 7, n % 11, n % 13) == (1, 3, 5, 9, 2))
V["p-duke20"] = [n for n in range(2, 2020, 2) if (n % 7, n % 11, n % 13) == (1, 6, 3)][0]
assert len([n for n in range(2, 2020, 2) if (n % 7, n % 11, n % 13) == (1, 6, 3)]) == 1
V["p-bmt21"] = len({3 + 5 * k for k in range(500)} & {2021 - 4 * k for k in range(600)} & set(range(3, 2022)))

# ---- N2.1.6 ----
assert [x for x in range(60) if x * x % 60 == x] == [0, 1, 16, 21, 25, 36, 40, 45]                 # ex-mod60
V["c-idem"] = sum(1 for x in range(210) if x * x % 210 == x)
assert sum(1 for n in range(721) if n * n % 720 == 1) == 16                                        # ex-pumac08
assert [x for x in range(16) if x * x % 16 == 1] == [1, 7, 9, 15]
V["p-lehigh11"] = sum(1 for x in range(1, 92) if (x * x - 3 * x + 2) % 91 == 0)
V["p-hmmt17"] = sum(1 for n in range(1, 2018) if (n - 2) * n * (n - 1) * (n - 7) % 1001 == 0)
anderson = [k for k in range(2, 10000, 2) if k * k % 10 ** len(str(k)) == k]
assert anderson == [6, 76, 376, 9376]; V["p-pascal17"] = "E"; LETTER["2017-pascal-contest-23"] = ("E", sum(map(int, str(sum(anderson)))))
V["p-aime88"] = min(n for n in range(1, 10 ** 5) if n ** 3 % 1000 == 888)

# ---- review ----
V["r-lehigh21"] = min(P for P in range(1, 1000) if 19 * P % 7 == 4 and 19 * P % 11 == 1)
pr = [p for p in sp.primerange(2, 100) if p % 4 == 1 and p % 5 == 4]
V["r-ahsme99"] = "A"; LETTER["1999-ahsme-4"] = ("A", sum(pr))
u = sum(1 for x in range(1000, 10000) if (x % 7 == 2) != (x % 5 == 4))
V["r-utah17s"] = "B"; LETTER["2017-utah-state-math-contest-senior-22"] = ("B", u)
r66 = {n % 66 for n in range(1, 10 ** 4) if n % 11 == 7 and n % 12 == 10}; assert r66 == {40}
V["r-utah17j"] = "B"; LETTER["2017-utah-state-math-contest-junior-13"] = ("B", 40)
def consec(n, k): return any(sum(range(a, a + k)) == n for a in range(-n, n + 1))
V["r-aime93"] = min(n for n in range(1, 2000) if consec(n, 9) and consec(n, 10) and consec(n, 11))
V["r-mbmt18"] = min(n for n in range(1, 10 ** 6) if (n % 7, n % 11, n % 13, n % 17) == (3, 5, 6, 8))
V["r-smt23"] = min(n for n in range(1, 10 ** 6) if n % 13 == 7 and n % 11 == 5 and n % 7 == 1 and ((n - 8) // 7) % 2 == 0 and n >= 8)
V["r-mmaths18"] = min(n for n in range(1, 10 ** 5) if n % 14 == 5 and n * n % 12 == 1 and n ** 3 % 10 == 7)
V["r-pumac22"] = sum(sorted(n for n in range(1, 10 ** 5) if n % 23 == 4 and n % 100 == 23)[:23])
V["r-lin7"] = sum(1 for x in range(35) if 21 * x % 35 == 14)
V["r-units100"] = sum(1 for x in range(1, 101) if any(x * b % 100 == 1 for b in range(100)))
V["r-sq105"] = sum(1 for x in range(105) if x * x % 105 == 1)
assert all(n * n % 24 == 1 for n in range(1, 2000) if math.gcd(n, 6) == 1)                          # r-proof

# ---- challenge ----
abc = [(a, b) for a in range(5) for b in range(13) if (1 - 403 * a - 155 * b) % 65 == 0]
assert abc == [(2, 12)] and sp.Rational(2, 5) + sp.Rational(12, 13) + sp.Rational(-41, 31) == sp.Rational(1, 2015)
V["ch-hmmt15"] = sum(abc[0])
V["ch-hmmt20f"] = sum(1 for n in range(1, 421) if len({n % 5, n % 6, n % 7}) == 3)
V["ch-hmmt20n"] = sum(a for a in range(1, 27) if any((a + 23 * b + 15 * c - 2) % 26 == 0 and (2 * a + 5 * b + 14 * c - 8) % 26 == 0 for b in range(26) for c in range(26)))
# 2021 HMMT: the least |P(0)| over P(0) = 65 (mod 90), and P = 2x^2 + 3x - 25 attains -25
x = sp.Symbol("x"); P = 2 * x ** 2 + 3 * x - 25
assert (P.subs(x, -10), P.subs(x, 9), P.subs(x, 0)) == (145, 164, -25)
assert min(abs(v) for v in range(-200, 200) if (v - 145) % 10 == 0 and (164 - v) % 9 == 0) == 25
V["ch-hmmt21"] = 25
bs = [b for b in range(2, 1000) if sum(1 for n in range(b) if n * n % b == n) >= 10][:2]; V["ch-pumac16"] = sum(bs)
# 2013 PUMaC A7: the root-count factorization is forced, and the degree-50 construction has the right counts
facts = [(a, b, c) for a in range(1, 4) for b in range(1, 12) for c in range(1, 62) if a * b * c == 1000]
assert facts == [(2, 10, 50)]
def roots(poly, p): return sum(1 for r in range(p) if sp.Poly(poly, x).eval(r) % p == 0)
assert roots(x * (x - 1) * (x ** 2 + 1) ** 24, 3) == 2
assert roots(sp.prod([x - j for j in range(1, 11)]) * (x ** 2 + 1) ** 20, 11) == 10
assert roots(sp.prod([x - j for j in range(1, 51)]), 61) == 50
V["ch-pumac13"] = 50

# The bridge in ch-pumac13 (owner's correction, 2026-11-28): at most deg roots modulo a prime, not modulo 8
for p_ in (3, 5, 7, 11):
    for coeffs in itertools.product(range(p_), repeat=3):
        assert sum(1 for r in range(p_) if (r ** 3 + coeffs[0] * r * r + coeffs[1] * r + coeffs[2]) % p_ == 0) <= 3
assert [r for r in range(8) if r * r % 8 == 1] == [1, 3, 5, 7]
V = {k: (v if isinstance(v, str) else I(v)) for k, v in V.items()}
LETTER = {k: (l, sp.nsimplify(v)) for k, (l, v) in LETTER.items()}

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-own-solvable"] = sum(any((a * x - 18) % 60 == 0 for x in range(60)) for a in range(1, 61))

finish("number-theory-2/N2.1", V, LETTER)
