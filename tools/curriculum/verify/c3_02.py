#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.2 (Advanced Inclusion-Exclusion and Restricted Permutations).

Every answer is recomputed by enumerating the objects themselves (permutations, functions, colorings, sets,
seatings), never by the chapter's inversion formulas, marked counts, rook polynomials or patterns. Those
are checked separately on small cases, with the intermediate values the solutions quote. The shared end
(verify/common.py) compares the chapter and the live keys; the archive Examples, which common.py does not
grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/c3_02.py
"""
import random, sys
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def cycles(p):
    seen, L = set(), []
    for i in range(len(p)):
        if i in seen: continue
        j, l = i, 0
        while j not in seen: seen.add(j); j = p[j]; l += 1
        L.append(l)
    return L
def derange(n): return sum(1 for p in permutations(range(n)) if all(p[i] != i for i in range(n)))

# ---------------- theorems on small cases ----------------
random.seed(32)
for _ in range(200):                                               # marked: random events on a random set
    X = range(random.randint(1, 12)); n = random.randint(1, 5)
    A = [{x for x in X if random.random() < 0.5} for _ in range(n)]
    v = [sum(x in a for a in A) for x in X]
    e = [v.count(k) for k in range(n + 1)]
    S = [sum(len(set(X).intersection(*[A[i] for i in J])) if J else len(X) for J in combinations(range(n), j)) for j in range(n + 1)]
    assert all(S[j] == sum(comb(k, j) * e[k] for k in range(n + 1)) for j in range(n + 1))
    assert all(e[k] == sum((-1) ** (j - k) * comb(j, k) * S[j] for j in range(k, n + 1)) for k in range(n + 1))
    for k in range(1, n + 1):
        assert sum(e[k:]) == sum((-1) ** (j - k) * comb(j - 1, k - 1) * S[j] for j in range(k, n + 1))
for j in range(1, 9):
    for k in range(1, j + 1):
        assert sum((-1) ** (j - i) * comb(j, i) for i in range(k, j + 1)) == (-1) ** (j - k) * comb(j - 1, k - 1)
for n, k in ((4, 3), (5, 4), (6, 6), (5, 7), (6, 10)):            # singletons: T_j, inversion, and no n-1 singletons
    e = [0] * (k + 1)
    for f in product(range(k), repeat=n): e[sum(1 for b in range(k) if f.count(b) == 1)] += 1
    T = [comb(k, j) * factorial(n) // factorial(n - j) * (k - j) ** (n - j) if j <= n else 0 for j in range(k + 1)]
    assert all(e[m] == sum((-1) ** (j - m) * comb(j, m) * T[j] for j in range(m, k + 1)) for m in range(k + 1))
    if n - 1 <= k: assert e[n - 1] == 0
    assert sum(1 for f in product(range(k), repeat=n) if len(set(f)) == k) == sum((-1) ** j * comb(k, j) * (k - j) ** n for j in range(k + 1))
for n in range(2, 8):                                              # cycles2: M(i, j) and the double inversion
    cnt = {}
    for p in permutations(range(n)):
        c = cycles(p); key = (c.count(1), c.count(2)); cnt[key] = cnt.get(key, 0) + 1
    M = lambda i, j: factorial(n) // (factorial(i) * factorial(j) * 2 ** j)
    for i in range(n + 1):
        for j in range((n - i) // 2 + 1):
            assert M(i, j) == sum(v * comb(a, i) * comb(b, j) for (a, b), v in cnt.items())
    for (a, b), v in cnt.items():
        assert v == sum((-1) ** (i - a + j - b) * comb(i, a) * comb(j, b) * M(i, j)
                        for i in range(a, n + 1) for j in range(b, (n - i) // 2 + 1))
def rook(B):
    cells = sorted(B); r = [0] * (len(cells) + 1)
    for k in range(len(cells) + 1):
        for S_ in combinations(cells, k):
            if len({c[0] for c in S_}) == k and len({c[1] for c in S_}) == k: r[k] += 1
    while len(r) > 1 and r[-1] == 0: r.pop()
    return r
def hits(B, n):
    e = [0] * (n + 1)
    for p in permutations(range(n)): e[sum((i, p[i]) in B for i in range(n))] += 1
    return e
for _ in range(60):                                                # rook: deletion, product, hits
    n = random.randint(2, 5)
    B = {(i, j) for i in range(n) for j in range(n) if random.random() < 0.4}
    if not B: continue
    r = rook(B)
    e = hits(B, n)
    assert all(e[h] == sum((-1) ** (k - h) * comb(k, h) * r[k] * factorial(n - k) for k in range(h, len(r))) for h in range(n + 1))
    c = min(B); Bc = {x for x in B if x[0] != c[0] and x[1] != c[1]}
    rd, rc = rook(B - {c}) if B - {c} else [1], rook(Bc) if Bc else [1]
    assert all(r[k] == (rd[k] if k < len(rd) else 0) + (rc[k - 1] if 0 < k <= len(rc) else 0) for k in range(len(r)))
path = lambda m: [comb(m + 1 - k, k) for k in range(m // 2 + 2) if comb(m + 1 - k, k)]
B7 = {(i, i) for i in range(4)} | {(i, i + 1) for i in range(3)}
assert rook(B7) == path(7) == [1, 7, 15, 10, 1] and [path(m) for m in (3, 4, 5, 6)] == [[1, 3, 1], [1, 4, 3], [1, 5, 6, 1], [1, 6, 10, 4]]

# ---------------- opening and Section 1 ----------------
fp = [0] * 5
for p in permutations(range(4)): fp[sum(p[i] == i for i in range(4))] += 1
assert fp == [9, 8, 6, 0, 1] and [comb(4, j) * factorial(4 - j) for j in range(5)] == [24, 24, 12, 4, 1]
V["e-open"] = fp[1]; V["c-open"] = fp[2]
e235 = [0] * 4
for x in range(1, 1001): e235[sum(x % p == 0 for p in (2, 3, 5))] += 1
assert e235 == [266, 468, 233, 33]
V["e-235"] = e235[2]; V["c-atleast"] = e235[2] + e235[3]; V["c-moment"] = "B"
V["p-exact"] = sum(1 for x in range(1, 2027) if sum(x % p == 0 for p in (4, 6, 9)) == 2)
assert (2026 // 12, 2026 // 36, 2026 // 18) == (168, 56, 112)
num = sum(1 for A in range(64) for B in range(64) if B & ~A & 63 == 0 or B & A == 0)
pr = F(num, 4 ** 6); assert num == 1394 and pr == F(697, 2 ** 11)
V["p-aime07"] = 697 + 2 + 11
pairs = {frozenset((a, b)) for a in range(1, 1 << 10) for b in range(1, 1 << 10) if a & b == 0}
V["p-aime02"] = len(pairs) % 1000

# ---------------- Section 2 ----------------
sing = [0] * 5
for f in product(range(4), repeat=5): sing[sum(1 for b in range(4) if f.count(b) == 1)] += 1
assert sing == [124, 420, 240, 240, 0]
V["e-boxes"] = sing[2]
V["c-onto"] = sum(1 for f in product(range(3), repeat=5) if len(set(f)) == 3)
V["c-imposs"] = "D"
assert sum(1 for f in product(range(10), repeat=6) if sum(1 for b in set(f) if f.count(b) == 1) == 5) == 0
V["p-hmmt03"] = sum(1 for col in product(range(3), repeat=10)
                    if all(col[a] != col[b] for a in range(10) for b in range(10) if (a - b) % 2))
d6 = [0] * 7
for r in product(range(6), repeat=6): d6[sum(1 for v in range(6) if r.count(v) == 1)] += 1
assert d6[5] == 0
T6 = [comb(6, j) * factorial(6) // factorial(6 - j) * (6 - j) ** (6 - j) for j in range(7)]
assert T6[1:] == [112500, 115200, 64800, 21600, 4320, 720]
V["p-dice"] = d6[1]

# ---------------- Section 3 ----------------
dist = [0] * 6
for p in permutations(range(5)):
    c = cycles(p)
    if 2 not in c: dist[c.count(1)] += 1
assert dist == [24, 30, 20, 0, 0, 1]
assert [sum((-1) ** j * factorial(5) // (factorial(i) * factorial(j) * 2 ** j) for j in range((5 - i) // 2 + 1)) for i in range(6)] == [75, 75, 30, 10, 5, 1]
V["e-stress"] = dist[2]; V["c-fix"] = dist[1]
for n in range(4, 9):
    assert sum(sum(p[i] == i for i in range(n)) ** 4 for p in permutations(range(n))) == 15 * factorial(n)
import sympy as sp
x = sp.symbols("x")
assert sp.expand(x * (x - 1) * (x - 2) * (x - 3) + 6 * x * (x - 1) * (x - 2) + 7 * x * (x - 1) + x - x ** 4) == 0
V["e-hmmt13"] = "15*2013!"
V["p-2cyc"] = sum(1 for p in permutations(range(6)) if 1 not in cycles(p) and cycles(p).count(2) == 1)
assert V["p-2cyc"] == sum((-1) ** (i + j - 1) * j * factorial(6) // (factorial(i) * factorial(j) * 2 ** j)
                          for i in range(7) for j in range(1, (6 - i) // 2 + 1))
def settles(p):
    p = list(p)
    for _ in range(10):
        if all(p[i] == i for i in range(len(p))): return True
        p = [p[p[i]] for i in range(len(p))]
    return False
V["p-cmimc17"] = F(sum(settles(p) for p in permutations(range(6))), 720)

# ---------------- Section 4 ----------------
corn = {(0, 0), (0, 7), (7, 0), (7, 7)}
V["e-hmmt04"] = sum(1 for p in permutations(range(8)) if all((i, p[i]) not in corn for i in range(8)))
V["c-rook"] = rook({(i, j) for i in range(3) for j in range(3)})[2]
eB7 = hits(B7, 4)
assert eB7 == [3, 8, 6, 6, 1]
V["e-stair"] = eB7[0]
V["p-amc07"] = "C"; LETTER["2007-amc-10b-20"] = ("C", sum(1 for t in combinations(range(25), 3) if len({c // 5 for c in t}) == 3 and len({c % 5 for c in t}) == 3))
Bb = {(0, 0), (0, 1), (1, 0), (2, 2), (2, 3), (3, 2), (3, 3)}
assert rook(Bb) == [1, 7, 15, 10, 2]
V["p-blocks"] = hits(Bb, 4)[0]
V["p-hmmt20"] = sum(1 for p in permutations(range(8)) if sum((i + p[i]) % 2 for i in range(8)) == 4)

# ---------------- Section 5 ----------------
V["c-pattern"] = len({(0, 0), (0, 1), (1, 0), (1, 1)} | {(1, 1), (1, 2), (2, 1), (2, 2)})
good = sum(1 for g in product(range(2), repeat=9)
           if not any(all(g[3 * (r + a) + (s + b)] for a in (0, 1) for b in (0, 1)) for r in (0, 1) for s in (0, 1)))
pr = F(good, 512); assert good == 417
V["e-aime01"] = pr.numerator + pr.denominator
V["e-aime20"] = sum(1 for p in permutations(range(6)) if all(abs(p.index(i) - p.index(i + 1)) != 1 for i in range(5)))
tot, NJ = 0, {}
for J in range(32):
    js = [i for i in range(5) if J >> i & 1]; j = len(js); b = sum(1 for i in js if i - 1 not in js)
    NJ[(j, b)] = NJ.get((j, b), 0) + 1
    tot += (-1) ** j * factorial(6 - j) * 2 ** b
assert tot == 90 and all(v == comb(j - 1, b - 1) * comb(6 - j, b) for (j, b), v in NJ.items() if j)
E15 = list(combinations(range(6), 2))
V["p-cmimc17c5"] = sum(1 for S_ in combinations(E15, 5)
                       if not any({(a, b), (a, c), (b, c)} <= set(S_) for a, b, c in combinations(range(6), 3)))

# ---------------- review ----------------
V["r-onto"] = sum(1 for f in product(range(3), repeat=6) if len(set(f)) == 3)
V["r-237"] = sum(1 for x in range(1, 101) if sum(x % p == 0 for p in (2, 3, 7)) == 1)
V["r-env"] = sum(1 for p in permutations(range(8)) if sum(p[i] == i for i in range(8)) == 3)
perms4 = list(permutations(range(4)))
V["r-hmmt05"] = sum(1 for p in perms4 for q in perms4 if all(p[i] != q[i] for i in range(4)))
c = sum(1 for p in permutations(range(5)) if not any(p[i] < p[i + 1] < p[i + 2] for i in range(3)))
pr = F(c, 120); V["r-smt21"] = pr.numerator + pr.denominator
V["r-aime21"] = sum(1 for A in range(32) for B in range(32)
                    if bin(A).count("1") * bin(B).count("1") == bin(A & B).count("1") * bin(A | B).count("1"))
socks = [0, 0, 0, 1, 1, 1, 2, 2, 2]
V["r-bmt16"] = sum(1 for a in product(range(3), repeat=9)
                   if all(a[i] != socks[i] for i in range(9)) and all(a.count(q) == 3 for q in range(3)))

# ---------------- challenge ----------------
V["h-n7"] = sum(1 for p in permutations(range(7)) if min(cycles(p)) >= 3)
assert [factorial(7) // (factorial(j) * 2 ** j * factorial(7 - 2 * j)) * derange(7 - 2 * j) for j in range(4)] == [1854, 924, 210, 0]
V["h-smt19"] = sum(1 for g in product(range(3), repeat=9)
                   if any(g[3 * i] == g[3 * i + 1] == g[3 * i + 2] for i in range(3)) and any(g[i] == g[i + 3] == g[i + 6] for i in range(3)))
V["h-aime18"] = sum(1 for S_ in combinations(range(1, 21), 4)
                    if any(a + b == 16 for a, b in combinations(S_, 2)) and any(a + b == 24 for a, b in combinations(S_, 2)))
seat = {p for p in permutations([0, 0, 0, 1, 1, 1, 2, 2, 2])}
ok = sum(1 for p in seat if all(p[(i - 1) % 9] != p[i] or p[(i + 1) % 9] != p[i] for i in range(9)))
pr = F(ok, len(seat)); assert len(seat) == 1680 and ok == 1230
V["h-aime11"] = pr.numerator + pr.denominator

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-hmmt04", "2004-hmmt-february-combinatorics-2"), ("e-aime01", "2001-aime-ii-9"), ("e-aime20", "2020-aime-ii-9")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert str(one(LIVE["2013-hmmt-february-combinatorics-9"])).replace(" ", "") in ("15*2013!", "15\\cdot2013!", "15(2013!)"), LIVE["2013-hmmt-february-combinatorics-9"]
assert (V["e-open"], V["e-235"], V["e-boxes"], V["e-stress"], V["e-stair"]) == (8, 233, 240, 20, 3)

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
V["p-lines34"] = sum(1 for m in product((0, 1), repeat=12) if not any(all(m[4 * i:4 * i + 4]) for i in range(3)) and not any(all(m[j::4]) for j in range(4)))

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    n = 0
    for p in permutations(range(1, 8)):
        d = [0] * 8
        for i, x in enumerate((0,) + p): d[(x - i) % 8] += 1
        n += max(d) <= 3
    return n
V["p-pumac13"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-lastface"] = sum(len(set(w)) == 4 and len(set(w[:6])) == 3 for w in product(range(4), repeat=7))
_an = sum(all(p[i] // 2 != i // 2 for i in range(6)) for p in permutations(range(6))); assert F(_an, 4 ** 6) == F(5, 256)
V["p-amc05ants"] = "A"; LETTER["2005-amc-12b-25"] = ("A", F(5, 256))

finish("combinatorics-3/C3.2", V, LETTER)
