#!/usr/bin/env python3
"""Independent verification of number-theory-3/N3.9 (Advanced Integer Extremes, Floors and Mixed Number Theory).

Every answer is recomputed by direct search: floor sums by summing the floors, fraction counts by listing the
fractions, remainders by dividing, representable integers by dynamic programming, densities by sampling one
full period, never by the chapter's exchange recursion, Farey bound or residue table. The theorems of the
chapter are checked on small cases. The shared end (verify/common.py) compares the chapter and the live keys;
the archive Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/n3_09.py
"""
import math, random, sys
from decimal import Decimal, getcontext
from fractions import Fraction as F
from itertools import combinations
from math import comb, gcd, isqrt, lcm
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def fs(a, b, m, n): return sum((a * x + b) // m for x in range(n))
def reps(gens, lim):
    ok = [False] * lim; ok[0] = True
    for n in range(1, lim): ok[n] = any(n >= g and ok[n - g] for g in gens)
    return ok
def frob(gens, lim=600):
    ok = reps(gens, lim); non = [n for n in range(lim) if not ok[n]]
    assert not non or non[-1] < lim // 2
    return non
def least_den(lo, hi):
    for y in range(1, 1000):
        for x in range(math.floor(lo * y), math.floor(hi * y) + 1):
            if lo < F(x, y) < hi: return y, F(x, y)

# ---------------- theorems on small cases ----------------
random.seed(9)
def rec(a, b, m, n):                                               # the chapter's algorithm, parts 1 to 3
    if n == 0: return 0
    q, a2 = divmod(a, m); r, b2 = divmod(b, m)
    out = q * comb(n, 2) + r * n
    if a2 == 0: return out
    Y = (a2 * (n - 1) + b2) // m
    if Y == 0: return out
    return out + n * Y - rec(m, m - b2 + a2 - 1, a2, Y)
for _ in range(4000):
    m = random.randint(1, 40); a = random.randint(0, 90); b = random.randint(0, 90); n = random.randint(0, 60)
    assert rec(a, b, m, n) == fs(a, b, m, n), (a, b, m, n)
for a in range(1, 30):                                             # part 4, reciprocity
    for m in range(1, 30):
        assert 2 * fs(a, 0, m, m) == (a - 1) * (m - 1) + gcd(a, m) - 1
for A_, B_ in ((8, 6), (12, 5), (9, 9), (10, 4)):                  # part 5 for g(x) = Bx/A and g(x) = Bx^2/A^2
    for g, gi in ((lambda x: F(B_ * x, A_), lambda y: F(A_ * y, B_)),):
        L = sum(1 for i in range(1, A_ + 1) if g(i).denominator == 1)
        assert sum(math.floor(g(i)) for i in range(1, A_ + 1)) + sum(math.floor(gi(j)) for j in range(1, B_ + 1)) == A_ * B_ + L
    L = sum(1 for i in range(1, A_ + 1) if (B_ * i * i) % (A_ * A_) == 0)
    lhs2 = sum(B_ * i * i // (A_ * A_) for i in range(1, A_ + 1)) + sum(
        max(x for x in range(A_ + 1) if B_ * x * x <= A_ * A_ * j) for j in range(1, B_ + 1))
    assert lhs2 == A_ * B_ + L
for p, q in ((2, 3), (3, 5), (5, 7), (1, 2), (7, 4)):              # farey parts 1 and 2
    al = F(p, q)
    for n in range(1, 25):
        Fn = sum(math.floor(al * b) for b in range(1, n + 1))
        R = lambda k: sum(1 for b in range(1, k + 1) for a in range(1, math.floor(al * b) + 1) if gcd(a, b) == 1)
        assert Fn == sum(R(n // d) for d in range(1, n + 1))
        strict_red = sum(1 for b in range(1, n + 1) for a in range(1, math.floor(al * b) + 1) if gcd(a, b) == 1 and F(a, b) < al)
        assert R(n) - strict_red == (1 if q <= n else 0)
        assert Fn - sum(1 for b in range(1, n + 1) for a in range(1, math.floor(al * b) + 1) if F(a, b) < al) == n // q
for _ in range(300):                                               # farey part 3
    b, d = random.randint(1, 15), random.randint(1, 15)
    for a in range(0, 3 * b):
        for c in range(0, 3 * d):
            if b * c - a * d == 1:
                y, fr = least_den(F(a, b), F(c, d))
                assert y == b + d and fr == F(a + c, b + d)
for N in range(1, 400):                                            # blocks parts 1 and 2
    assert len({N // k for k in range(1, N + 1)}) <= 2 * math.sqrt(N)
    for q in set(N // k for k in range(1, N + 1)):
        blk = [k for k in range(1, N + 1) if N // k == q]
        assert blk == list(range(N // (q + 1) + 1, N // q + 1)) and max(blk, key=lambda k: (N % k, -k)) == blk[0]
for gens in ((5, 7), (6, 10, 15), (7, 10, 12), (8, 9, 19), (4, 6, 9)):   # table part 2
    a = min(gens); ok = reps(gens, 600)
    t = [min(n for n in range(600) if ok[n] and n % a == r) for r in range(a)]
    non = [n for n in range(1, 600) if not ok[n]]
    assert max(non) == max(t) - a and len(non) == sum((t[r] - r) // a for r in range(a))

# ---------------- opening and section 1 ----------------
V["e-open"] = sum(1 for x in range(1, 9) for y in range(1, 7) if 4 * y <= 3 * x)
V["c-open"] = sum(1 for x in range(1, 9) for y in range(1, 7) if 4 * y < 3 * x)
V["c-norm"] = fs(7, 3, 4, 10)
V["e-euclid"] = fs(7, 2, 10, 25)
V["e-lehigh11"] = sum(729 * n // 1000 for n in range(1, 1000))
V["c-recip"] = sum(5 * x // 12 for x in range(1, 12))
def icbrt(n):
    r = round(n ** (1 / 3))
    while r ** 3 > n: r -= 1
    while (r + 1) ** 3 <= n: r += 1
    return r
V["e-lehigh25"] = sum(isqrt(i ** 3) for i in range(101)) + sum(icbrt(i * i) for i in range(1001))
V["p-gcd"] = fs(12, 0, 18, 18)
V["p-aime07"] = sum(1 for x in range(224) for y in range(10) if 9 * (x + 1) + 223 * (y + 1) <= 2007)
def f19(n): return sum(i.bit_length() - 1 for i in range(1, n + 1))
V["p-pumac19"] = max(n for n in range(1, 2018) if f19(n) % n == 0)
V["p-lehigh21"] = sum(1 for m in range(1, 1001) for n in range(1, 1001)
                      if m * m < 2 * (n + 1) ** 2 and 2 * n * n < (m + 1) ** 2)   # the square (m,m+1)x(n,n+1) meets x = sqrt2 y

# ---------------- section 2 ----------------
V["e-farey"] = sum(1 for b in range(1, 11) for a in range(1, b) if gcd(a, b) == 1 and F(a, b) <= F(2, 3))
V["c-strict"] = sum(1 for b in range(1, 11) for a in range(1, b) if gcd(a, b) == 1 and F(a, b) < F(2, 3))
assert sum(1 for b in range(1, 11) for a in range(1, b) if F(a, b) <= F(2, 3)) == 33
assert sum(1 for b in range(1, 11) for a in range(1, b) if F(a, b) == F(2, 3)) == 3
V["c-mediant"] = least_den(F(3, 5), F(2, 3))[0]
y, fr = least_den(F(5, 9), F(4, 7)); V["e-amc18"] = fr.denominator - fr.numerator
cands = sorted({F(k, x) for x in range(1, 101) for k in range(0, 101) if F(k, x) > F(1, 2)})
V["p-amc11"] = cands[0]; LETTER["2011-amc-10b-24"] = ("B", F(50, 99))
def cnt300(m): return sum(min(30, math.floor(m * x)) for x in range(1, 31))
ms = sorted({F(y_, x) for x in range(1, 31) for y_ in range(1, 31)})
lo = min(m for m in ms if cnt300(m) == 300); hi = min(m for m in ms if cnt300(m) > 300)
assert (lo, hi) == (F(2, 3), F(19, 28))
V["p-amc21"] = (hi - lo).numerator + (hi - lo).denominator; LETTER["2021-spring-amc-10b-25"] = ("E", 85)
V["p-count"] = sum(1 for b in range(1, 13) for a in range(1, b) if gcd(a, b) == 1 and F(1, 3) < F(a, b) < F(1, 2))

# ---------------- section 3 ----------------
V["c-blocks"] = len({100 // k for k in range(1, 101)})
V["e-maxrem"] = max(100 % k for k in range(1, 51))
V["c-odd"] = max(1000 % k for k in range(1, 501, 2))
V["e-lehigh10"] = len({n * n // 2010 for n in range(1, 2011)})
for k in range(1, 100):
    ns = [n for n in range(k ** 3, (k + 1) ** 3) if n % k == 0]
    if len(ns) == 70: V["p-aime07b"] = max(ns) // k
def can(L): return -(-L // 2021) > L // 2000                     # extremes of the two counts occur together (CRT)
def cnt(d, m, L): return (m + L - 1) // d - (m - 1) // d
for a, b in ((20, 21), (6, 7), (10, 13)):                          # the CRT reduction on small analogues
    assert max(L for L in range(1, 3 * a * b) for m in range(1, a * b + 1) if cnt(b, m, L) > cnt(a, m, L)) == \
           max(L for L in range(1, 3 * a * b) if -(-L // b) > L // a)
V["p-hmmt21"] = max(L for L in range(1, 3 * 10 ** 6) if can(L))
def pN(N): return F(sum(1 for a in range(1, N + 1) for b in range(1, N + 1) if a * b % 10 == 0), N * N)
best = max((pN(N), N) for N in range(1, 130))
assert best[0] == F(27, 100)
V["p-hmmt21c"] = 100 * best[0].numerator + best[0].denominator

# ---------------- section 4 ----------------
assert frob((5, 7))[-1] == 23 and len(frob((5, 7))) == 12
V["c-table"] = frob((5, 7))[-1]
# c-empty: with 6, 10, 14 no odd sum exists, and 8 is the largest missing even integer
okE = [True] + [False] * 400
for n in range(1, 401): okE[n] = any(n >= p and okE[n - p] for p in (6, 10, 14))
assert not any(okE[1::2]) and max(n for n in range(0, 401, 2) if not okE[n]) == 8 and [n for n in range(2, 401, 2) if not okE[n]] == [2, 4, 8]; V["c-empty"] = "B"
non = frob((8, 9, 19)); V["e-hmmt98"] = non[-1] * non[-2]
V["p-table"] = frob((6, 10, 15))[-1]
ok = [False] * 300; ok[1] = True
inc = [n * n - 1 for n in range(2, 18)]
for n in range(2, 300): ok[n] = any(n - c >= 1 and ok[n - c] for c in inc)
assert all(ok[150:])
V["p-lehigh20"] = sum(n for n in range(1, 300) if not ok[n])
facts = [1, 2, 6, 24, 120, 720]
best = [0] + [99] * 2000
for n in range(1, 2001): best[n] = min(best[n - f] + 1 for f in facts if f <= n)
V["p-lehigh13"] = next(n for n in range(1, 2001) if best[n] > 11)
def search(n, lo, rem):
    """n distinct terms congruent to 2 mod 3, all >= lo, with reciprocals adding to rem (complete)."""
    if rem <= 0: return None
    if n == 1:
        return [rem.denominator] if rem.numerator == 1 and rem.denominator >= lo and rem.denominator % 3 == 2 else None
    a = max(lo, math.ceil(1 / rem))
    while a % 3 != 2: a += 1
    while F(n, a) >= rem:
        r = search(n - 1, a + 3, rem - F(1, a))
        if r: return [a] + r
        a += 3
    return None
assert search(2, 2, F(1)) is None and search(5, 2, F(1)) is None
w = [2, 5, 8, 11, 20, 41, 110, 1640]
assert sum(F(1, a) for a in w) == 1 and all(a % 3 == 2 for a in w) and len(set(w)) == 8
V["p-pumac14"] = len(w)

# ---------------- section 5 ----------------
bestS = 0
for m in range(1, 1000):
    divs = [d for d in range(1, m + 1) if m % d == 0]; sums = {}
    for x, y_ in combinations(divs, 2): sums.setdefault(x + y_, []).append((x, y_))
    for s, ps in sums.items():
        if s > bestS:
            for P, Q in combinations(ps, 2):
                if len({*P, *Q}) == 4 and lcm(*P, *Q) < 1000: bestS = s; break
V["e-hmmt23"] = bestS
V["e-transient"] = pow(2, 2 ** 2026, 100)
getcontext().prec = 4000
xd = (Decimal(10) ** 2002 + 1) ** (Decimal(10) / Decimal(7))
V["p-aime02"] = int(str(xd - int(xd))[2:5])
def nd(k):
    r = isqrt(k); return min(k - r * r, (r + 1) ** 2 - k)
s = 0
for n in range(1, 10 ** 6):
    s += nd(n)
    if s == 100 * n: V["p-hmmt22"] = n; break
pairs = set()
for a in range(6):                                                 # every start modulo 6
    c2 = c3 = 0
    for L in range(1, 700):
        x = a + L - 1; c2 += x % 2 == 0; c3 += x % 3 == 0
        if c2 <= 100 and c3 <= 100: pairs.add((c2, c3))
V["p-amc26"] = len(pairs); LETTER["2026-amc-10a-23"] = ("D", 235)

# ---------------- review ----------------
def area_lt(t):
    t = F(t)
    if t <= 0: return F(0)
    if t <= 4: return t * t / 2
    if t <= 8: return 16 - (8 - t) ** 2 / 2
    return F(16)
V["r-arml12"] = sum(k * (area_lt(k + 1) - area_lt(k)) for k in range(9))
V["r-sum"] = fs(9, 4, 14, 41)
assert rec(9, 4, 14, 41) == 520 and fs(4, 3, 5, 13) == 65 and fs(5, 0, 9, 26) == 169 and fs(14, 18, 9, 26) == 546
V["r-near"] = least_den(F(7, 10), F(5, 7))[0]
R30 = lambda n: sum(1 for b in range(1, n + 1) for a in range(1, b) if gcd(a, b) == 1 and 3 * a <= 2 * b)
assert [R30(k) for k in (1, 2, 3, 4, 5, 6, 7, 10, 15)] == [0, 1, 3, 4, 7, 8, 12, 21, 48]
assert [sum(2 * b // 3 for b in range(1, k + 1)) for k in (4, 5, 7, 10, 15, 30)] == [5, 8, 16, 33, 75, 300]
V["r-farey30"] = R30(30)
V["r-distinct"] = len({n * n // 100 for n in range(1, 101)})
non = frob((7, 10, 12)); V["r-frob"] = non[-1]
V["r-last"] = pow(6, 2026, 100)

# ---------------- challenge ----------------
fr_ = sorted({F(j, i) for i in range(1, 11) for j in range(0, 3 * i + 1)})
vals = {sum(math.floor(i * x) + 1 for i in range(1, 11)) for p in fr_ for x in (p, p + F(1, 10 ** 6))}
V["h-hmmt20"] = F(len([v for v in vals if 65 <= v < 120]), 55)
assert 1 + sum(1 for i in range(2, 11) for j in range(1, i) if gcd(i, j) == 1) == 32
for a in range(1, 3000):
    U = sum((n * n - n * a) // 5 for n in range(1, 2024))
    if -1000 < U < 1000: V["h-aime23"] = a + U; assert (a, U) == (1349, -405); break
def Fn(n): return max(n % k for k in range(1, n // 2 + 1))
assert all(Fn(n) == n // 3 + n % 3 - 2 for n in range(20, 101))
V["h-aime13"] = sum(Fn(n) for n in range(20, 101)) % 1000
gen = {8 * a + 9 * b for a in range(20) for b in range(20)}
gaps = [g for g in range(1, 60) if g not in gen]
assert len(gaps) == 28 and sorted(gaps) == sorted(9 * y_ - 8 * u for y_ in range(1, 8) for u in range(1, y_ + 1))
def dfs(i, S):
    if i == len(gaps): return 1
    g = gaps[i]
    if (g - 8) in S or (g - 9) in S: return dfs(i + 1, S | {g})   # forced in
    return dfs(i + 1, S | {g}) + dfs(i + 1, S)
V["h-hmmt07"] = dfs(0, frozenset(gen))
assert V["h-hmmt07"] == comb(16, 8) // 9
def Aint(n):
    tot, x = F(0), 1
    while x < n:
        k = isqrt(x); nxt = min(n, (k + 1) ** 2)
        tot += F(k) * F(nxt * nxt - x * x, 2); x = nxt
    return tot
V["h-aime15"] = sum(1 for n in range(2, 1001) if Aint(n).denominator == 1)

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-lehigh11", "2011-lehigh-math-contest-37"), ("e-lehigh25", "2025-lehigh-math-contest-14"),
                  ("e-lehigh10", "2010-lehigh-math-contest-33"), ("e-hmmt98", "1998-hmmt-february-advanced-topics-7"),
                  ("e-hmmt23", "2023-hmmt-february-algebra-and-number-theory-7")]:
    got = str(one(LIVE[slug])).strip('"').replace(" ", "")
    assert got == str(V[iid]).replace(" ", ""), (iid, LIVE[slug], V[iid])
assert str(one(LIVE["2018-amc-12b-17"])).strip('"') == "A" and V["e-amc18"] == 7
V["e-amc18"] = "A"
assert (V["e-open"], V["c-open"], V["e-euclid"], V["e-farey"], V["e-maxrem"], V["e-transient"]) == (24, 22, 204, 21, 32, 16)

# CR-20, Beatty's theorem: exact floors with integer square roots
r2, r3 = [isqrt(2 * n * n) for n in range(1, 20001)], [isqrt(3 * n * n) for n in range(1, 2001)]
assert sorted(r2[:10000] + [2 * n + isqrt(2 * n * n) for n in range(1, 4200)])[:14000] == list(range(1, 14001))
assert [x for x in range(1, 1000) if x not in set(r2)][99] == 341
V["c-ratbeatty"] = "B"; assert sorted([3 * n // 2 for n in range(1, 5)] + [3, 6]) == [1, 3, 3, 4, 6, 6]
V["p-root3"] = 1000 - sum(x <= 1000 for x in r3)
gold = lambda n: (n + isqrt(5 * n * n)) // 2
V["p-golden"] = next(n for n in range(1, 3000) if 2026 in (gold(n), gold(n) + n)); assert gold(774) == 1252
import sympy as _sp
_a = _sp.Symbol("a", positive=True); V["p-partner"] = _sp.solve(1 / _a + 1 / (_a + 3) - 1, _a)[0]
_d = Decimal(13).sqrt() / 2 - Decimal(1) / 2
assert sorted([int(n * _d) for n in range(1, 2000)] + [int(n * (_d + 3)) for n in range(1, 700)])[:2500] == list(range(1, 2501))
finish("number-theory-3/N3.9", V, LETTER)
