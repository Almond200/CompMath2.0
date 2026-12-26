#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.5 (Quadratic Residues and Modular Solvability).

Every answer is recomputed by brute force over residues, pairs and triples, by direct factorization or
by search, never by the chapter's character sums, completing-the-square theorem, lifting counts or
reciprocity. The theorems of the chapter are checked on all small cases. Where a problem asks for a
least value over an infinite set, the search runs far enough to reach it and the chapter's bound proves
the rest. The shared end (verify/common.py) compares the chapter and the live keys; the archive Examples,
which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/n3_05.py
"""
import itertools, math, sys
from collections import Counter
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

V, LETTER = {}, {}
def nsol(f, m, k=1):
    return sum(1 for t in itertools.product(range(m), repeat=k) if f(*t) % m == 0)
def leg(a, p):
    a %= p
    if a == 0: return 0
    return 1 if any(x * x % p == a for x in range(1, p)) else -1          # by a table of squares
def squares(m): return {x * x % m for x in range(m)}
odd_primes = list(sp.primerange(3, 60))

# ---------------- the theorems on small cases ----------------
for p in odd_primes:
    h = (p - 1) // 2
    Q = {x * x % p for x in range(1, p)}
    for a in range(p):                                                    # char
        assert leg(a, p) % p == pow(a, h, p) % p
        assert nsol(lambda x: x * x - a, p) == 1 + leg(a, p)
        for b in range(p): assert leg(a * b, p) == leg(a, p) * leg(b, p)
    assert sum(leg(a, p) for a in range(p)) == 0
    X = sp.symbols("X")
    assert sp.Poly(sp.prod([X - s for s in Q]) - (X ** h - 1), X, modulus=p).is_zero
    if p > 23: continue
    for a in range(1, p):                                                 # conic
        for b in range(1, p):
            cnt = Counter((a * x * x + b * y * y) % p for x in range(p) for y in range(p))
            for c in range(1, p): assert cnt[c] == p - leg(-a * b, p)
            assert cnt[0] == 1 + (p - 1) * (1 + leg(-a * b, p))
    for c in range(1, p): assert sum(leg(x, p) * leg(x + c, p) for x in range(p)) == -1
    for a in range(1, p):                                                 # gauss
        mu = sum(1 for k in range(1, h + 1) if (k * a) % p > p / 2)
        assert leg(a, p) == (-1) ** mu
        if a % 2: assert leg(a, p) == (-1) ** sum(k * a // p for k in range(1, h + 1))
    assert leg(-1, p) == (-1) ** h and leg(2, p) == (-1) ** ((p * p - 1) // 8)   # supp
for p, q in itertools.combinations(odd_primes, 2):                       # recip
    assert leg(p, q) * leg(q, p) == (-1) ** ((p - 1) // 2 * (q - 1) // 2)
for m in range(1, 40):                                                    # complete
    for a in (1, 2, 3, 4, -2, 6):
        for b in range(-3, 4):
            for c in range(-3, 4):
                D = b * b - 4 * a * c; M = 4 * abs(a) * m; R = 2 * abs(a) * m
                ys = [y for y in range(R) if (y - b) % (2 * abs(a)) == 0 and (y * y - D) % M == 0]
                assert len(ys) == nsol(lambda x: a * x * x + b * x + c, m)
                assert all((y * y - (y + R) ** 2) % M == 0 for y in range(R))
def sqcount_formula(b, p, k):                                             # oddlift / twolift
    b %= p ** k
    if b == 0: return p ** (k // 2)
    v = 0
    while b % p == 0: b //= p; v += 1
    if v % 2: return 0
    t, e = v // 2, k - v
    if p > 2: base = 1 + leg(b, p)
    else: base = 1 if e == 1 else (2 if b % 4 == 1 else 0) if e == 2 else (4 if b % 8 == 1 else 0)
    return base * p ** t
for p in (2, 3, 5, 7):
    for k in range(1, 8 if p < 5 else 5):
        m = p ** k; cnt = Counter(x * x % m for x in range(m))
        for b in range(m): assert cnt[b] == sqcount_formula(b, p, k), (p, k, b)
for k in range(3, 12):                                                    # twolift part 3
    for x in range(1, 2 ** k, 2):
        a1, a2 = x * x % 2 ** (k + 1), (x + 2 ** (k - 1)) ** 2 % 2 ** (k + 1)
        assert (a2 - a1) % 2 ** (k + 1) == 2 ** k

# ---------------- opening and Section 1 ----------------
assert nsol(lambda x: x * x - 28, 81) == 2 and nsol(lambda x: x * x - 27, 81) == 0
V["e-open"] = nsol(lambda x: x * x - 9, 81)
assert sorted(x for x in range(81) if (x * x - 9) % 81 == 0) == [3, 24, 30, 51, 57, 78]
V["c-open"] = nsol(lambda x: x * x, 81)
V["c-euler"] = pow(3, 15, 31); assert leg(3, 31) == -1
V["c-prod"] = math.prod({x * x % 13 for x in range(1, 13)}) % 13
assert nsol(lambda x, y: x * x + y * y - 1, 7, 2) == 8 and nsol(lambda x, y: x * x + y * y - 1, 13, 2) == 12
V["c-conic"] = nsol(lambda x, y: 2 * x * x + 3 * y * y - 5, 11, 2)
def consec(p):
    Q = {x * x % p for x in range(1, p)}
    return sum(1 for x in range(p) if x in Q and (x + 1) % p in Q)
V["e-consec"] = consec(23); V["c-consec"] = consec(29); V["p-consec"] = consec(101)
for p in odd_primes: assert consec(p) == (p - 4 - leg(-1, p)) // 4
V["e-bmt24"] = pow(sum(pow(4, k * k, 83) for k in range(1, 83)), 2, 83)
V["p-cmimc21"] = next(n for n in range(1, 1000) if len({i * i % n for i in range(1, 161)}) == 160)
V["p-sphere"] = nsol(lambda x, y, z: x * x + y * y + z * z, 11, 3)
N = 2167; cx = Counter(3 * x * x % N for x in range(N)); cy = Counter(27 * y * y % N for y in range(N))
V["p-pumac20"] = sum(cx[a] * cy[(-2021 - a) % N] for a in cx)

# ---------------- Section 2 ----------------
V["e-ahsme94"] = "B"; LETTER["1994-ahsme-15"] = ("B", 20)
assert sum(1 for n in range(1, 101) if (n * n // 10) % 2 == 1) == 20
s9 = [x for x in range(243) if (3 * x * x + x + 1) % 243 == 0]; assert s9 == [167]
V["e-nine"] = s9[0]
V["c-twelve"] = nsol(lambda x: 3 * x * x + 5 * x + 2, 12)
V["c-tri"] = len({n * (n + 1) // 2 % 11 for n in range(22)})
V["p-72"] = nsol(lambda x: 4 * x * x + x + 4, 72)
p_ = 2017; A, B, C = (5, 5), (2, 6), (7, 11)
d2 = lambda P, Q: ((P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2) % p_
O = next((x, y) for x in range(p_) for y in [((5 + 3 * x) % p_ - 10) % p_]    # y = 3x - 5
         if d2((x, y), A) == d2((x, y), B) == d2((x, y), C))
V["p-hmmt16"] = d2(O, A)

# ---------------- Section 3 ----------------
V["e-729"] = nsol(lambda x: x * x - 81, 729)
assert nsol(lambda x: x * x - 27, 729) == 0 and nsol(lambda x: x * x, 729) == 27
assert [nsol(lambda x: x * x - 81, 3 ** k) for k in range(1, 9)] == [1, 3, 3, 9, 18, 18, 18, 18]
V["c-36"] = nsol(lambda x: x * x - 36, 243)
V["c-32"] = nsol(lambda x: x * x - 4, 32)
# c-lift: (A), (B), (D) fail on an example and (C) holds for p <= 13, k <= 3
cl = {}
cl["A"] = all(nsol(lambda x: x * x - b, p ** k) <= 2 for p in (3, 5) for k in (2, 3) for b in range(p ** k))
cl["B"] = all(nsol(lambda x: x * x - b, p ** k) > 0 for p in (3, 5, 7) for k in (2, 3) for b in range(p ** k)
              if nsol(lambda x: x * x - b, p) > 0)
cl["C"] = all(nsol(lambda x: x * x - b, p ** k) == 2 for p in (3, 5, 7, 11, 13) for k in (2, 3) for b in range(p ** k)
              if b % p and nsol(lambda x: x * x - b, p) > 0)
cl["D"] = all(nsol(lambda x: x * x, p ** k) == 1 for p in (3, 5, 7) for k in (2, 3))
assert nsol(lambda x: x * x - 3, 9) == 0 and nsol(lambda x: x * x - 3, 3) == 1   # (B) fails at b = p
assert [k for k, ok in cl.items() if ok] == ["C"]
V["c-lift"] = "C"
cnt = Counter(n * (n + 1) // 2 % 64 for n in range(128)); assert len(cnt) == 64 and set(cnt.values()) == {2}
s24 = [x for x in range(1000) if x * x % 1000 == 24]; assert s24 == [32, 468, 532, 968]
V["e-smt24"] = max(s24)
V["p-2pow"] = nsol(lambda x: x * x - 64 * 17, 1024)
V["p-crt"] = nsol(lambda x: x * x - 144, 128 * 243)
sp2 = [x for x in range(1, 128) if (x * x + x + 2) % 128 == 0]; assert sp2 == [37, 90]
assert 181 ** 2 % 512 == 505 and 53 ** 2 % 256 == 249 and 21 ** 2 % 64 == 57
V["p-pow2"] = sp2[0]
V["p-tri"] = len({n * (n + 1) // 2 % 1000 for n in range(2000)})
f9 = lambda k: len(squares(9 ** k)); f25 = lambda k: len(squares(25 ** k))
for k in (1, 2): assert len(squares(225 ** k)) == f9(k) * f25(k)
lim = sp.Rational(3, 8) * sp.Rational(5, 12)
for p in (3, 5, 7):                       # the exact count of squares modulo p^n, and its limit
    for n in range(1, 8 if p == 3 else 6):
        frac = sp.Rational(len(squares(p ** n)), p ** n)
        assert frac == sp.Rational(1, p ** n) + sum(sp.Rational(p - 1, 2 * p) / p ** (2 * t) for t in range(n) if 2 * t < n)
        assert 0 < sp.Rational(p, 2 * (p + 1)) - frac + sp.Rational(1, p ** n) <= sp.Rational(1, p ** (n - 1))
V["p-pumac22"] = lim.p + lim.q

# ---------------- Section 4 ----------------
flip = {(p, q): (leg(p, q), leg(q, p)) for p, q in itertools.combinations((3, 5, 7, 11), 2)}   # c-flip, by tables
assert flip == {(3, 5): (-1, -1), (3, 7): (-1, 1), (3, 11): (1, -1), (5, 7): (-1, -1), (5, 11): (1, 1), (7, 11): (-1, 1)}
assert [pq for pq, (s1, s2) in flip.items() if s1 != s2] == [pq for pq in flip if pq[0] % 4 == pq[1] % 4 == 3]
V["c-flip"] = sum(1 for s1, s2 in flip.values() if s1 != s2)
V["c-gauss"] = sum(1 for k in range(1, 7) if (3 * k) % 13 > 6.5)
assert (leg(3, 103), leg(5, 103), leg(15, 103)) == (-1, -1, 1) and 18 ** 2 % 103 == 15
V["c-recip"] = sum(1 for p in sp.primerange(5, 100) if leg(3, p) == 1)
def factors_mod(p):              # x^2 - 2xy - y^2 == (ax + by + c)(dx + ey + f), compared coefficientwise
    for a, b, d, e in itertools.product(range(p), repeat=4):
        if (a * d - 1) % p == 0 and (a * e + b * d + 2) % p == 0 and (b * e + 1) % p == 0: return True
    return False
V["e-pumac25"] = sum(p for p in sp.primerange(2, 50) if factors_mod(p))
V["p-seven"] = sum(p for p in sp.primerange(3, 100) if p != 7 and leg(7, p) == 1)
best = next(m * m + 1 for m in range(1, 10 ** 4)
            if len(sp.factorint(m * m + 1)) == 3 and sum(sp.factorint(m * m + 1).values()) == 3
            and 10 <= min(sp.factorint(m * m + 1)) <= 99)
V["p-smt20"] = best
cands = [m for m in range(82, 173, 2) if m % 5 not in (2, 3)
         and (m % 13 in (5, 8) or m % 17 in (4, 13) or m % 29 in (12, 17))]
assert cands == [86, 96, 104, 106, 140, 164, 166]
assert all(len(sp.factorint(m * m + 1)) == 2 for m in cands) and sp.factorint(30277) == {13: 1, 17: 1, 137: 1}

# ---------------- Section 5 ----------------
r1625 = [n for n in range(1, 1625) if (n * n + 1) % 1625 == 0]; assert r1625 == [57, 307, 1318, 1568]
V["e-1625"] = r1625[0]
V["c-650"] = nsol(lambda n: n * n + 1, 650)
V["e-aime16"] = next(m for m in range(1, 10 ** 5) if sum(sp.factorint(m * m - m + 11).values()) >= 4)
assert all(leg(-43, p) == -1 for p in (3, 5, 7))
V["p-euler41"] = next(m for m in range(1, 1000) if not sp.isprime(m * m + m + 41))
assert all(leg(-163, p) == -1 for p in sp.primerange(3, 41))
assert [(-163) % p for p in sp.primerange(3, 41)] == [2, 2, 5, 2, 6, 7, 8, 21, 11, 23, 22]
diffs = {x * x - y * y for x in range(502) for y in range(x)}
V["p-lehigh08"] = sum(1 for n in range(1, 1001) if n not in diffs)
def missing(b): S = {(x ** 3 + y ** 4) % b for x in range(b) for y in range(b)}; return [a for a in range(b) if a not in S]
bmin = next(b for b in range(1, 100) if missing(b)); V["p-pumac11"] = bmin * missing(bmin)[0]
assert bmin == 13 and missing(13) == [7]
def P17(n): return n ** 4 - 6 * n * n - 160
tot = 0
for n in range(1, 2018):
    q = abs(P17(n - 30) * P17(n + 30))
    tot += 3 if q == 0 else next(r for r in sp.primerange(3, 10 ** 6) if q % r == 0)
V["p-pumac17"] = tot

# ---------------- Review ----------------
V["r-aime94"] = [n * n - 1 for n in range(2, 5000) if (n * n - 1) % 3 == 0][1993] % 1000
V["r-zero"] = nsol(lambda x: x * x, 128 * 81)
V["r-minus2"] = sum(p for p in sp.primerange(3, 60) if leg(-2, p) == 1)
V["r-quad"] = nsol(lambda x: x * x + x + 5, 6125)
V["r-sumsq"] = nsol(lambda x, y: x * x - 3 * y * y, 13, 2)

# ---------------- Challenge ----------------
def circle(m):
    sq = Counter(x * x % m for x in range(m)); return sum(sq[a] * sq[(1 - a) % m] for a in sq)
assert circle(7) == 8 and circle(17) == 16 and circle(289) == 272
V["h-circle"] = circle(2023)
pr = 1
for n in range(2, 100): pr = pr * (1 - n * n + n ** 4) * (1 - 2 * n * n + n ** 4) % 101
V["h-pumac18"] = pr
assert leg(26, 101) == -1 and math.prod((u * u - 26) for u in range(101)) % 101 == (-104) % 101
P_ = 17; g = lambda y: (y * y + 15) % P_
kids = {v: [x for x in range(P_) if x * x % P_ == v and x != v] for v in range(P_)}
@lru_cache(None)
def ways(v, c):
    r = 1
    for w in kids[v]: r *= sum(ways(w, y) for y in range(P_) if g(y) == c)
    return r
fix = [c for c in range(P_) if g(c) == c]; assert fix == [2, 16]
assert {c: ways(1, c) for c in fix} == {2: 5777, 16: 256}
V["h-hmmt17"] = sum(ways(0, c) for c in fix) * sum(ways(1, c) for c in fix)
V["h-hmmt15"] = len({((2 * c * d) % 35, (c * c - d * d) % 35) for c in range(35) for d in range(35)})
x_ = sp.symbols("x")
def splits_mod(n, p): return not sp.Poly(x_ ** 4 + 16 * x_ ** 2 + n, x_, modulus=p).is_irreducible
good = []
for n in range(1, 101):
    witness = next((p for p in sp.primerange(2, 38) if not splits_mod(n, p)), None)
    if witness is None:
        assert all(splits_mod(n, p) for p in sp.primerange(38, 400))      # no failure further out either
        good.append(n)
    else:
        assert n % witness and (64 - n) % witness and leg(n, witness) == leg(64 - n, witness) == -1
squares_ = [s * s for s in range(1, 11)]; others = [64 - r * r for r in range(8)]
assert sorted(set(squares_ + others)) == good and len(good) == 17
V["h-hmmt24"] = sum(good)

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-bmt24", "2024-bmt-discrete-math-9"), ("e-smt24", "2024-smt-general-12"),
                  ("e-pumac25", "2025-pumac-division-a-number-theory-3"), ("e-aime16", "2016-aime-i-12")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert one(LIVE["1994-ahsme-15"]) == "B"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-own-minussix"] = sum(any((n * n + 6) % p == 0 for n in range(p)) for p in sp.primerange(2, 100))

finish("number-theory-3/N3.5", V, LETTER)
