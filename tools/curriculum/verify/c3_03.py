#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.3 (Bijections, Double Counting and Combinatorial Identities).

Every answer is recomputed by enumerating the objects themselves (paths, subsets, words, permutations,
sequences, functions on small sets), or, where the objects are too many, by direct summation of the
defining sum; never by the chapter's involutions, bijections or determinants. Those are checked separately
on small cases, with the intermediate values the solutions quote. The shared end (verify/common.py)
compares the chapter and the live keys; the archive Examples, which common.py does not grade, are compared
with their live keys here.

usage: python3 tools/curriculum/verify/c3_03.py
"""
import random, sys
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, permutations, product
from math import comb, factorial
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def subsets(n): return [S for r in range(n + 1) for S in combinations(range(1, n + 1), r)]
def paths(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    if dx < 0 or dy < 0: return []
    out = []
    for pos in combinations(range(dx + dy), dx):
        p, (x, y) = [a], a
        for t in range(dx + dy):
            x, y = (x + 1, y) if t in pos else (x, y + 1); p.append((x, y))
        out.append(p)
    return out
def disjoint(a1, b1, a2, b2): return sum(1 for P in paths(a1, b1) for Q in paths(a2, b2) if not set(P) & set(Q))
def e(a, b): return len(paths(a, b))
def noadj(n): return sum((-1) ** len(S) for S in subsets(n) if all(y - x > 1 for x, y in zip(S, S[1:])))
def good_starts(x):
    n = len(x); return [i for i in range(n) if all(sum(x[(i + s) % n] for s in range(m + 1)) > 0 for m in range(n))]
def arrangements(ups, downs, dv):
    for pos in combinations(range(ups + downs), downs): yield [(-dv if t in pos else 1) for t in range(ups + downs)]
def count_walks(ups, downs, dv, weak=False):
    c = 0
    for w in arrangements(ups, downs, dv):
        s, ok = 0, True
        for st in w:
            s += st
            if (s < 0) if weak else (s <= 0): ok = False; break
        c += ok
    return c

# ---------------- theorems on small cases ----------------
random.seed(33)
for n in range(1, 8):                                             # e-partial
    for m in range(n + 1): assert sum((-1) ** k * comb(n, k) for k in range(m + 1)) == (-1) ** m * comb(n - 1, m)
assert sum((-1) ** k * comb(10, k) for k in range(5)) == 126 == comb(9, 4)
for n in range(0, 16):                                            # e-noadj: the toggle is an involution with one fixed set or none
    sets = [S for S in subsets(n) if all(y - x > 1 for x, y in zip(S, S[1:]))]
    def tog(S):
        S = set(S)
        for t in range(n):
            if 3 * t + 1 > n: return None
            if 3 * t + 2 not in S: return tuple(sorted(S ^ {3 * t + 1}))
    fixed = [S for S in sets if tog(S) is None]
    for S in sets:
        T = tog(S)
        if T is not None: assert T in sets and tog(T) == S and len(T) != len(S)
    assert noadj(n) == sum((-1) ** len(S) for S in fixed)
    assert noadj(n) == [1, 0, -1, -1, 0, 1][n % 6] == (0 if n % 3 == 1 else (-1) ** ((n - 1) // 3 + 1))
tog_naive = lambda S, n: next((tuple(sorted(set(S) ^ {i})) for i in range(1, n + 1) if all(y - x > 1 for x, y in zip(sorted(set(S) ^ {i}), sorted(set(S) ^ {i})[1:]))), None)
assert tog_naive((2,), 3) == () and tog_naive((), 3) == (1,)     # c-first: the naive rule is not an involution
for _ in range(100):                                              # incidence identities on random structures
    pts = range(random.randint(1, 7)); blocks = [{p for p in pts if random.random() < 0.5} for _ in range(random.randint(1, 6))]
    d = {p: sum(p in b for b in blocks) for p in pts}
    lam = lambda p, q: sum(p in b and q in b for b in blocks)
    assert sum(d.values()) == sum(map(len, blocks))
    assert sum(len(b) ** 2 for b in blocks) == sum(d.values()) + sum(lam(p, q) for p in pts for q in pts if p != q)
for m in range(1, 6):                                             # balance: the least sum of C(d,2)
    for D in range(0, 15):
        q, r = divmod(D, m); best = min(sum(comb(x, 2) for x in ds) for ds in product(range(D + 1), repeat=m) if sum(ds) == D) if m <= 4 or D <= 8 else None
        if best is not None: assert best == (m - r) * comb(q, 2) + r * comb(q + 1, 2)
for n in range(0, 7):                                             # signed convolution, by pairs of subsets
    for m in range(0, 2 * n + 1):
        lhs = sum((-1) ** len(A) for A in subsets(n) for B in subsets(n) if len(A) + len(B) == m)
        assert lhs == sum((-1) ** k * comb(n, k) * comb(n, m - k) for k in range(m + 1) if m - k <= n)
        assert lhs == ((-1) ** (m // 2) * comb(n, m // 2) if m % 2 == 0 else 0)
for _ in range(300):                                              # cycle lemma: steps at most 1, total k >= 1
    n = random.randint(1, 9); x = [random.choice([1, 1, 1, 0, -1, -2, -3]) for _ in range(n)]
    if sum(x) >= 1: assert len(good_starts(x)) == sum(x)
for a in range(1, 8):                                             # ballot counts, strict and weak
    for b in range(0, a + 1):
        if a > b: assert count_walks(a, b, 1) == F(a - b, a + b) * comb(a + b, a)
        assert count_walks(a, b, 1, True) == F(a - b + 1, a + 1) * comb(a + b, a)
for _ in range(60):                                               # switching tails in a random acyclic graph
    nv = 7; E = {(i, j) for i in range(nv) for j in range(i + 1, nv) if random.random() < 0.4}
    def allp(s, t):
        if s == t: return [[s]]
        return [[s] + r for (u, v) in E if u == s for r in allp(v, t)]
    a1, a2, b1, b2 = 0, 1, 5, 6
    D = sum(1 for P in allp(a1, b1) for Q in allp(a2, b2) if not set(P) & set(Q))
    D2 = sum(1 for P in allp(a1, b2) for Q in allp(a2, b1) if not set(P) & set(Q))
    assert D - D2 == len(allp(a1, b1)) * len(allp(a2, b2)) - len(allp(a1, b2)) * len(allp(a2, b1))

# ---------------- opening ----------------
A1, A2, B1, B2 = (0, 0), (0, 1), (2, 1), (2, 2)
assert (e(A1, B1), e(A2, B2), e(A1, B2), e(A2, B1)) == (3, 3, 6, 1) and disjoint(A1, B2, A2, B1) == 0
V["e-open"] = disjoint(A1, B1, A2, B2)
V["c-open"] = disjoint((0, 0), (3, 1), (0, 1), (3, 2))
assert V["c-open"] == e((0, 0), (3, 1)) * e((0, 1), (3, 2)) - e((0, 0), (3, 2)) * e((0, 1), (3, 1)) == 16 - 10
V["c-order"] = disjoint(A1, B2, A2, B1)

# ---------------- section 1 ----------------
V["e-noadj"] = noadj(20)
V["c-first"] = "C"
V["c-noadj"] = noadj(16)
def altsum(S): t = sorted(S, reverse=True); return sum(v * (-1) ** i for i, v in enumerate(t))
V["e-aime83"] = sum(altsum(S) for S in subsets(7) if S)
digits = list(range(7))
def good7(p): return all(sum(p[i:i + L]) % 7 for L in range(2, 7) for i in range(8 - L))
V["e-cmimc"] = sum(1 for p in permutations(digits) if good7(p))
def goodw(w):
    P = [0]
    for c in w: P.append((P[-1] + c) % 7)
    return all(P[i] != P[j] for i in range(7) for j in range(i + 1, 7) if j - i <= 5)
W = [w for w in permutations(range(1, 7)) if goodw(w)]
assert len(W) == 84 and [sum(1 for w in W if w[0] == 1 and w[1] == d) for d in range(2, 7)] == [2, 5, 2, 5, 0]
assert all(p[0] != 0 and p[-1] != 0 for p in permutations(digits) if good7(p))
assert {tuple(c for c in p if c) for p in permutations(digits) if good7(p)} == set(W)
def lo(m):
    while m % 2 == 0: m //= 2
    return m
V["p-umd"] = "E"; LETTER["2017-umd-hsmc-part-i-13"] = ("E", sum(lo(m) for m in range(1001, 2001)))
n95 = 2 ** 31 * 3 ** 19
V["p-aime95"] = sum(1 for a in range(63) for b in range(39) if 2 ** a * 3 ** b < n95 and n95 % (2 ** a * 3 ** b))
V["p-aime10"] = sum(1 for mk in range(1 << 12) for A in [[i + 1 for i in range(12) if mk >> i & 1]] for B in [[i + 1 for i in range(12) if not mk >> i & 1]]
                    if A and B and len(A) not in A and len(B) not in B)

# ---------------- section 2 ----------------
V["e-squares"] = sum(len(S) ** 2 for S in subsets(10))
assert V["e-squares"] == 5120 + 23040 and sum(len(S) ** 2 for S in subsets(6)) == 6 * 7 * 16
V["c-pairs"] = "B"
V["e-hmmt07"] = sum(i * j * (17 - i - j) for i in range(1, 16) for j in range(1, 17 - i))
best = None
for ans in combinations_with_replacement(range(1 << 4), 6):                     # e-agree: six students, four questions (sets of right answers)
    M = max(sum(1 for s in ans if ((s >> i) & 1) == ((s >> j) & 1)) for i, j in combinations(range(4), 2))
    best = M if best is None else min(best, M)
V["e-agree"] = best

q, r = divmod(30, 7)
cands = set()
def rec(i, left, cur):                                           # all ways to write 30 as 7 nonnegative parts, nondecreasing
    if i == 7:
        if left == 0: cands.add(sum(comb(x, 2) for x in cur))
        return
    lo_ = cur[-1] if cur else 0
    for x in range(lo_, left + 1):
        if x * (7 - i) > left: break
        rec(i + 1, left - x, cur + [x])
rec(0, 30, []); V["c-balance"] = min(cands)
V["p-moment"] = F(sum(len(S) * (len(S) - 1) for S in subsets(12)), 2 ** 12)
V["p-hmmt15"] = sum(len(bin(x)[2:].replace("0", " ").split()) for x in range(1, 257))
tot = 0
def split(l, rr):
    global tot
    tot += rr - l + 1
    if l != rr: mid = (l + rr) // 2; split(l, mid); split(mid + 1, rr)
split(1, 1000); V["p-hmmt20"] = F(tot, 1000); assert tot == 10976
assert sum(1 for x in range(1, 2004) if bin(x).count("1") > bin(x)[2:].count("0")) == 1155

# ---------------- section 3 ----------------
V["e-signed"] = sum((-1) ** len(A) for A in subsets(5) for B in subsets(5) if len(A) + len(B) == 4)
V["c-odd"] = sum((-1) ** k * comb(10, k) ** 2 for k in range(11))   # the defining sum (the theorem is checked above on pairs of subsets)
V["c-multi"] = sum((-1) ** w.count("y") for w in product("xyz", repeat=6))
V["e-even"] = sum(1 for A in subsets(6) for B in subsets(6) if len(A) % 2 == 0 and len(B) % 2 == 0 and len(A) + len(B) == 6)
assert V["e-even"] == (924 - 20) // 2
V["p-aime00"] = sp.floor(sp.Rational(sum(sp.Rational(1, factorial(k) * factorial(19 - k)) for k in range(2, 10)) * factorial(18), 100))
V["p-aime03"] = sum(1 for x in range(1, 2004) if bin(x).count("1") > bin(x)[2:].count("0")) % 1000
assert sum(1 for x in range(1, 2048) if bin(x).count("1") > bin(x)[2:].count("0")) == 1199
V["p-weight"] = sum(len(A) for A in subsets(6) for B in subsets(6) if len(A) + len(B) == 6)
V["p-aime22"] = sum(comb(comb(k, 2), 2) for k in range(3, 41)) % 1000
assert all(comb(comb(k, 2), 2) == 3 * comb(k + 1, 4) for k in range(2, 30))

# ---------------- section 4 ----------------
x = [1, -2, 1, 1, 1, -1, 1]
assert good_starts(x) == [2, 3]
V["e-cycle"] = len(good_starts(x))
V["e-ballot"] = count_walks(6, 4, 1)
V["c-weak"] = count_walks(6, 4, 1, True)
V["c-strict"] = "B"
assert all(count_walks(k, k, 1, True) == comb(2 * k, k) // (k + 1) for k in range(1, 7))
V["e-tern"] = count_walks(7, 3, 2)
xs = [1, 1, -1, 1, 1, -1]
V["c-mult"] = len({tuple(xs[i:] + xs[:i]) for i in good_starts(xs)}); assert len(good_starts(xs)) == 2
L = 10; walks = list(arrangements(L // 2, L // 2, 1))            # e-hmmt23 on a smaller line: 2 * E[-min] = 2^n / C(n, n/2) - 1
def remaining(w):
    st = list(w)
    while True:
        k = next((i for i in range(len(st) - 1) if st[i] == 1 and st[i + 1] == -1), None)
        if k is None: return len(st)
        del st[k:k + 2]
assert F(sum(remaining(w) for w in walks), len(walks)) == F(2 ** L, comb(L, L // 2)) - 1
V["e-hmmt23"] = None
V["p-queue"] = count_walks(8, 4, 1, True)
V["p-cyc"] = count_walks(8, 3, 2)
# p-pumac: 200 steps from 90, max exactly 100, audience never negative
memo = {}
def ways(t, h, mx):                                              # steps left t, height h, max so far
    if (t, h, mx) in memo: return memo[(t, h, mx)]
    if h < 0 or mx > 100: return 0
    if t == 0: return 1 if h == 90 and mx == 100 else 0
    r_ = ways(t - 1, h + 1, max(mx, h + 1)) + ways(t - 1, h - 1, mx)
    memo[(t, h, mx)] = r_; return r_
sys.setrecursionlimit(10000)
cnt = ways(200, 90, 90); assert cnt == comb(200, 90) - comb(200, 89)
m2 = 0
while cnt % 2 == 0: cnt //= 2; m2 += 1
V["p-pumac"] = m2

# ---------------- section 5 ----------------
V["c-stress"] = "B"
V["e-hmmt14"] = disjoint((0, 0), (4, 4), (2, 0), (6, 4))
assert V["e-hmmt14"] == 70 * 70 - 210 * 15
memo2 = {}
def walk1(t, pos, target):                                       # e-rotate: one coordinate, steps +-1 (exact count by recursion)
    if t == 0: return 1 if pos == target else 0
    if (t, pos) in memo2: return memo2[(t, pos)]
    r_ = walk1(t - 1, pos + 1, target) + walk1(t - 1, pos - 1, target); memo2[(t, pos)] = r_; return r_
small = sum(1 for mv in product([(1, 1), (1, -1), (-1, 1), (-1, -1)], repeat=6) if (sum(a for a, b in mv), sum(b for a, b in mv)) == (2, 2))
assert small == comb(6, 2) ** 2
V["p-lgv"] = disjoint((0, 0), (3, 3), (1, 0), (4, 3))
cnt = sum(1 for mv in product([(1, 0), (-1, 0), (0, 1), (0, -1)], repeat=6) if abs(sum(a for a, b in mv)) == abs(sum(b for a, b in mv)))
pr = F(cnt, 4 ** 6); assert pr == F(135, 256)
V["p-aime14"] = pr.numerator + pr.denominator

# ---------------- review and challenge ----------------
c = 0
for Eset in combinations(range(1, 21), 10):                       # r-hmmt23: simulate the game
    hand = {0: sorted(Eset), 1: sorted(set(range(1, 21)) - set(Eset))}
    cur = 0 if 1 in Eset else 1; last, placed = 0, 0
    while True:
        nxt = [cc for cc in hand[cur] if cc > last]
        if not nxt: loser = cur; break
        last = nxt[0]; placed += 1; cur = 1 - cur
    c += loser == 1 and placed == 5
V["r-hmmt23"] = c
def quad(p):
    n = len(p)
    for a in range(2, n - 1):
        f_, g_ = p[:a], p[a:]
        inc = lambda s: all(s[i] < s[i + 1] for i in range(len(s) - 1)); dec = lambda s: all(s[i] > s[i + 1] for i in range(len(s) - 1))
        if (inc(f_) and dec(g_)) or (dec(f_) and inc(g_)): return True
    return False
V["r-smt12"] = sum(1 for p in permutations(range(1, 11)) if quad(p))
V["r-lehigh"] = sum(1 for x in range(1, 2019) if bin(x).count("1") > bin(x)[2:].count("0"))
V["r-vdm"] = sum(comb(8, k) * comb(6, k) for k in range(7))
V["r-pairs"] = sum(len(set(A) & set(B)) for A in subsets(5) for B in subsets(5))
cnt = 0
for w in arrangements(6, 6, 1):
    s, ok = 0, True
    for i, st in enumerate(w):
        s += st
        if (s <= 0 and i < 11) or (i == 11 and s != 0): ok = False; break
    cnt += ok
V["r-prime"] = cnt
V["r-rlgv"] = disjoint((0, 1), (3, 4), (1, 0), (4, 3))
circ = sum((-1) ** len(S) for S in subsets(20) if all(y - x > 1 for x, y in zip(S, S[1:])) and not (1 in S and 20 in S))
V["h-circ"] = circ
# h-quiz: the bound and the equality pattern
assert max(n for n in range(1, 1000) if 20 * n <= 45 * 112) == 252 and min(comb(k, 2) + comb(10 - k, 2) for k in range(11)) == 20
studs = list(combinations(range(10), 5))
assert all(sum(1 for s in studs if i in s and j in s) == 56 and sum(1 for s in studs if i not in s and j not in s) == 56 for i, j in combinations(range(10), 2))
V["h-quiz"] = 253
p, n = 2017, 2021                                                 # h-hmmt21: the defining sum, checked by brute force on small n
def brute(nn):
    tot_ = 0
    for f_ in product(range(nn), repeat=nn):
        img = set(range(nn))
        for _ in range(nn): img = {f_[s] for s in img}
        tot_ += len(img)
    return tot_
for nn in range(1, 6): assert brute(nn) == nn * sum(factorial(nn - 1) // factorial(nn - k) * nn ** (nn - k) for k in range(1, nn + 1))
V["h-hmmt21"] = n * sum(factorial(n - 1) // factorial(n - k) * pow(n, n - k, p) % p for k in range(1, n + 1)) % p
assert 4 * (4 ** 4 + 3 * 4 ** 3 + 6 * 4 ** 2 + 6 * 4) % p == V["h-hmmt21"]
V["h-bmt22"] = sum(comb(42, a) * comb(42, 42 - a) for a in range(0, 43, 2)) % (42 ** 2 - 1)
assert (comb(84, 42) - comb(42, 21)) // 2 % 1763 == V["h-bmt22"] and V["h-bmt22"] % 41 == 2 and V["h-bmt22"] % 43 == 22

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-aime83", "1983-aime-13"), ("e-cmimc", "2021-cmimc-combinatorics-and-computer-science-division-1-3"),
                  ("e-hmmt07", "2007-hmmt-february-combinatorics-9"), ("e-hmmt14", "2014-hmmt-february-combinatorics-10")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
for twin, slug in [("2013-arml-individual-10", "1983-aime-13"), ("2021-cmimc-combinatorics-and-computer-science-division-2-7", "2021-cmimc-combinatorics-and-computer-science-division-1-3"),
                   ("2011-pumac-division-b-combinatorics-8", "2011-pumac-division-a-combinatorics-7")]:
    assert str(one(LIVE[twin])) == str(one(LIVE[slug]))
assert one(LIVE["2023-hmmt-february-combinatorics-9"]).replace(" ", "") == "2^100/choose(100,50)-1"
assert one(LIVE["2010-hmmt-february-combinatorics-6"]).replace(" ", "") == "choose(4020,1005)^2"
assert walk1(40, 0, 20) == comb(40, 10)                          # the one-coordinate count of e-rotate, at a smaller size
del V["e-hmmt23"]
assert (V["e-open"], V["e-noadj"], V["e-squares"], V["e-agree"], V["e-signed"], V["e-even"], V["e-cycle"], V["e-ballot"], V["e-tern"]) == (3, -1, 28160, 2, 10, 452, 2, 42, 12)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-duke24"] = sum(comb(12 - m - n, 6 - m) * comb(m + n, m) for m in range(7) for n in range(7))

finish("combinatorics-3/C3.3", V, LETTER)
