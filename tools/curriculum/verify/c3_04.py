#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.4 (Restricted Distributions, Partitions and Lattice Paths).

Every answer is recomputed by enumerating the objects (solutions, partitions, walks, seatings, subsets,
assignments) or by a step-by-step recursion over the walk, never by the chapter's cap formula, area
recursion, image sum or marking. Those are checked separately on small cases, with the intermediate values
the solutions quote. The shared end (verify/common.py) compares the chapter and the live keys; the archive
Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/c3_04.py
"""
import random, sys
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def walks(n, a, b, lo, hi):                                       # step-by-step count, never the image sum
    cur = {a: 1}
    for _ in range(n):
        nx = {}
        for x, c in cur.items():
            for y in (x - 1, x + 1):
                if lo <= y <= hi: nx[y] = nx.get(y, 0) + c
        cur = nx
    return cur.get(b, 0)
def sols(N, caps): return sum(1 for x in product(*[range(c + 1) for c in caps]) if sum(x) == N)
@lru_cache(None)
def pbox(n, k, m):                                                # partitions of n into at most k parts, each at most m
    if n == 0: return 1
    if k == 0 or m == 0: return 0
    return sum(pbox(n - j, k - 1, j) for j in range(1, min(m, n) + 1))
def C(M, r): return comb(M, r) if M >= r >= 0 else 0
def Nn(n, d): return comb(n, (n + d) // 2) if (n + d) % 2 == 0 and abs(d) <= n else 0
def cyc(n, k, g): return sum(1 for S in combinations(range(n), k) if all((S[(i + 1) % k] - S[i] - 1) % n >= g for i in range(k)))

# ---------------- theorems on small cases ----------------
random.seed(34)
for _ in range(200):                                              # caps
    n = random.randint(1, 4); caps = [random.randint(0, 4) for _ in range(n)]; N = random.randint(0, 12)
    f_ = sum((-1) ** len(J) * C(N - sum(caps[i] + 1 for i in J) + n - 1, n - 1) for r in range(n + 1) for J in combinations(range(n), r))
    assert f_ == sols(N, caps)
assert sum((-1) ** (j + l) * comb(2, j) * comb(2, l) * C(15 - 4 * j - 6 * l, 3) for j in range(3) for l in range(3)) == 33
assert C(7, 2) - C(6, 2) == 6 and (sols(8, [4] * 3), sols(4, [4] * 2), sols(0, [4])) == (15, 5, 1)
assert 4 * 15 - 2 * 6 * 5 + 3 * 4 * 1 == 12
for a in range(0, 6):                                             # area polynomial: recursion, symmetry, staircase
    for b in range(0, 6):
        for N_ in range(a * b + 1): assert pbox(N_, a, b) == pbox(a * b - N_, a, b)
        if a and b:
            for N_ in range(a * b + 1): assert pbox(N_, a, b) == pbox(N_, a, b - 1) + (pbox(N_ - b, a - 1, b) if N_ >= b else 0)
        assert sum(pbox(N_, a, b) for N_ in range(a * b + 1)) == comb(a + b, a)
for N_ in range(1, 25):
    for k in range(1, 6): assert sum(1 for S in combinations(range(1, N_ + 1), k) if sum(S) == N_) == pbox(N_ - k * (k + 1) // 2, k, N_) if N_ >= k * (k + 1) // 2 else True
assert [pbox(N_, 3, 3) for N_ in range(10)] == [1, 1, 2, 3, 3, 3, 3, 2, 1, 1]
for m in range(2, 9):                                             # images
    for a in range(1, m):
        for b in range(1, m):
            for n in range(0, 16):
                assert walks(n, a, b, 1, m - 1) == sum(Nn(n, b - a - 2 * k * m) - Nn(n, b + a - 2 * k * m) for k in range(-4, 5))
for n in range(3, 13):                                            # cyclic selections
    for k in range(1, 5):
        for g in range(0, 3):
            if n >= k * (g + 1): assert cyc(n, k, g) * k == n * C(n - k * g - 1, k - 1)
for n in range(1, 11):                                            # sums of positions
    for k in range(0, n + 1):
        for s in range(0, n * (n + 1) // 2 + 1):
            c_ = sum(1 for S in combinations(range(1, n + 1), k) if sum(S) == s)
            sh = s - k * (k + 1) // 2
            assert c_ == (pbox(sh, k, n - k) if sh >= 0 else 0)
            assert c_ == sum(1 for S in combinations(range(1, n + 1), k) if sum(S) == k * (n + 1) - s)
            c2 = sum(1 for S in combinations(range(1, n + 1), k) if sum(S) == s and all(y - x > 1 for x, y in zip(S, S[1:])))
            assert c2 == (pbox(s - k * k, k, n - 2 * k + 1) if s >= k * k and n - 2 * k + 1 >= 0 else 0)

# ---------------- opening ----------------
V["e-open"] = walks(10, 0, 0, -2, 2); assert comb(10, 5) - 2 * comb(10, 2) == V["e-open"]
both = 0
for wv in product((1, -1), repeat=12):
    s, hit = 0, set()
    for st in wv: s += st; hit.add(s)
    both += s == 0 and 3 in hit and -3 in hit
V["c-open"] = both
assert walks(12, 0, 0, -2, 2) == 924 - 440 + 2

# ---------------- section 1 ----------------
V["e-hetero"] = sols(12, [3, 3, 5, 5])
V["c-group"] = "B"
V["c-zero"] = sols(5, [0, 5, 5])
V["e-sat"] = sum(1 for x in product(range(5), repeat=4) if sum(x) == 12 and x.count(4) == 1)
V["p-dice"] = sum(1 for x in product(range(1, 7), repeat=5) if sum(x) == 20)
V["p-aime98"] = sum(1 for a in range(1, 98, 2) for b in range(1, 98, 2) for c in range(1, 98, 2) if 98 - a - b - c > 0 and (98 - a - b - c) % 2) // 100
c = 0
for L in range(1, 14):
    for d in product(range(1, 10), repeat=(L + 1) // 2):
        if sum(list(d) + list(reversed(d[:L // 2]))) == 13: c += 1
V["p-aime26"] = c
V["p-aime07"] = sum(1 for a in range(1, 100) for b in range(a, 100, a) if 100 - a - b > 0 and (100 - a - b) % a == 0)

# ---------------- section 2 ----------------
def parts(n, k, m):                                               # explicit list of partitions (independent of pbox)
    out = []
    def rec(left, mx, cur):
        if left == 0: out.append(cur); return
        if len(cur) == k: return
        for j in range(min(mx, left), 0, -1): rec(left - j, j, cur + [j])
    rec(n, m, []); return out
V["e-box"] = len(parts(6, 3, 3)); assert sorted(parts(6, 3, 3)) == sorted([[3, 3], [3, 2, 1], [2, 2, 2]])
V["c-comp"] = len(parts(7, 3, 3))
V["c-distinct"] = sum(1 for S in combinations(range(1, 16), 4) if sum(S) == 15)
nn = 6                                                            # e-hmmt13 on a smaller size: the condition means nonincreasing
fs = [f_ for f_ in product(range(1, nn + 1), repeat=nn) if all(f_[j] < f_[i] + j - i for i in range(nn) for j in range(i + 1, nn))]
assert len(fs) == comb(2 * nn - 1, nn) and all(all(f_[i + 1] <= f_[i] for i in range(nn - 1)) for f_ in fs)
V["p-umd"] = "B"; LETTER["2011-umd-hsmc-part-i-22"] = ("B", sum(1 for a in range(1, 1001) for b in range(a + 1, 1001) if 1001 - a - b > b))
assert LETTER["2011-umd-hsmc-part-i-22"][1] == (comb(1000, 2) - 1500) // 6

# ---------------- section 3 ----------------
V["e-twelve"] = walks(12, 0, 0, -2, 2)
V["c-images"] = walks(11, 1, 4, 1, 5)
V["p-gamble"] = walks(8, 2, 2, 1, 4)
V["p-long"] = walks(14, 0, 0, -2, 2); assert V["p-long"] == 3432 - 2 * 1001 + 2 * 14

# ---------------- section 4 ----------------
V["e-hmmt06"] = sum(1 for S in combinations(range(15), 6) if all(i in S or (i - 1) % 15 in S or (i + 1) % 15 in S for i in range(15)))
assert sum(1 for x in product(range(3), repeat=6) if sum(x) == 9) == 50 == 2002 - 2772 + 840 - 20
V["c-period"] = cyc(6, 2, 2)
V["p-circ"] = cyc(12, 4, 1)
c = 0
for S in combinations(range(12), 4):
    gaps = [(S[(i + 1) % 4] - S[i]) % 12 - 1 for i in range(4)]
    c += gaps.count(1) == 1 and all(g_ >= 2 for g_ in gaps if g_ != 1)
V["p-onegap"] = c
V["p-aime09"] = (comb(14, 5) - sum(1 for S in combinations(range(1, 15), 5) if all(y - x > 1 for x, y in zip(S, S[1:])))) % 1000
V["p-aime23"] = sum(1 for r in range(11) for S in combinations(range(1, 11), r) if sum(1 for x, y in zip(S, S[1:]) if y - x == 1) == 1)
V["p-amc06"] = "E"; LETTER["2006-amc-12a-25"] = ("E", sum(1 for r in range(1, 16) for S in combinations(range(1, 16), r) if all(y - x > 1 for x, y in zip(S, S[1:])) and min(S) >= r))

# ---------------- section 5 ----------------
V["e-sum"] = sum(1 for S in combinations(range(1, 11), 3) if sum(S) == 15)
t16 = 0                                                           # e-cmimc21 on a smaller size, then the formula at size 16 by a direct count of the selection polynomial
for kk in range(1, 7):
    cnt = sum(1 for a in product(range(kk + 1), repeat=kk) if all(a[i] <= a[i + 1] for i in range(kk - 1)) and sum(a) % 2 == 0)
    if kk % 4 in (0, 1) or True:
        sh = kk * (kk + 1) // 2
        signed = sum((-1) ** sum(S) for S in combinations(range(1, 2 * kk + 1), kk))
        assert cnt == (comb(2 * kk, kk) + (1 if sh % 2 == 0 else -1) * signed) // 2
poly = [1]
for i in range(1, 33):
    sgn = -1 if i % 2 else 1; poly = [(poly[j] if j < len(poly) else 0) + sgn * (poly[j - 1] if j >= 1 else 0) for j in range(len(poly) + 1)]
assert poly[16] == comb(16, 8)
V["c-shift"] = sum(1 for a1 in range(6) for a2 in range(a1, 6) if (a1 + a2) % 2 == 0)
t = [sum(S) for S in combinations(range(1, 13), 4)]; assert t.count(26) == 33
V["p-complement"] = sum(1 for s in t if s > 26)
V["p-sep"] = sum(1 for S in combinations(range(1, 13), 3) if sum(S) == 20 and all(y - x > 1 for x, y in zip(S, S[1:])))
V["p-duke"] = 0
cnt = [0] * 32                                                    # subset sums of 1..20 modulo 32, by a running count
cnt[0] = 1
for x in range(1, 21): cnt = [cnt[r] + cnt[(r - x) % 32] for r in range(32)]
V["p-duke"] = cnt[10]

# ---------------- section 6 ----------------
def multisets_parts(n, k, cap):                                   # occupancies of k identical boxes: sorted tuples
    return {tuple(sorted(x, reverse=True)) for x in product(range(min(cap, n) + 1), repeat=k) if sum(x) == n}
V["e-classes"] = sum(len(multisets_parts(r, 2, 3)) * len(multisets_parts(8 - r, 3, 8)) for r in range(9))
nprod = 11 * 21 * 31 * 41 * 51 * 61
dv = [d for d in range(1, int(nprod ** 0.5) + 2) if nprod % d == 0]
V["e-aime16"] = sum(1 for a in dv for b in dv if b > a and (nprod // a) % b == 0 and nprod // a // b > b)
def setparts(items, k):                                           # set partitions into at most k nonempty blocks
    items = list(items)
    if not items: return 1
    res = set()
    for lab in product(range(k), repeat=len(items)):
        blocks = {}
        for it, l in zip(items, lab): blocks.setdefault(l, []).append(it)
        res.add(frozenset(frozenset(b) for b in blocks.values()))
    return len(res)
V["c-empty"] = setparts(range(5), 3)
res = set()
for lab in product(range(3), repeat=6):
    R1 = tuple(i for i in range(6) if lab[i] == 0); R2 = tuple(i for i in range(6) if lab[i] == 1); B = tuple(i for i in range(6) if lab[i] == 2)
    res.add((tuple(sorted([R1, R2])), B))
V["p-red"] = len(res)
c = 0                                                             # p-hmmt06: 2-regular graphs on 8 labeled vertices
edges = list(combinations(range(8), 2))
def two_regular(n):
    tot = 0
    for E in combinations(range(len(edges)), n):
        deg = [0] * 8
        for e_ in E:
            u, v = edges[e_]; deg[u] += 1; deg[v] += 1
        tot += all(d == 2 for d in deg)
    return tot
V["p-hmmt06"] = two_regular(8)

# ---------------- review and challenge ----------------
V["r-caps"] = sols(10, [4] * 4)
V["r-part"] = sum(1 for S in combinations(range(1, 9), 3) if sum(S) == 12)
V["r-wall"] = walks(10, 0, 0, 0, 4)
V["r-aime90"] = 0
cnt = sum(1 for wv in product((0, 1), repeat=10) if all(not (wv[i] and wv[i + 1]) for i in range(9)))
pr = F(cnt, 1024); V["r-aime90"] = pr.numerator + pr.denominator; assert cnt == 144
pr = F(sum(1 for S in combinations(range(16), 4) if any(y - x == 1 for x, y in zip(S, S[1:]))), comb(16, 4))
V["r-amc08"] = "E"; LETTER["2008-amc-12b-22"] = ("E", pr); assert pr == F(17, 28)
c = 0
for amb in permutations([2, 4, 6, 8, 10, 12], 4):                 # r-aime19: chairs 1..12
    for adv in product((-1, 1), repeat=4):
        chairs = [(amb[i] + adv[i] - 1) % 12 + 1 for i in range(4)]
        c += len(set(chairs)) == 4
V["r-aime19"] = c % 1000; assert c == 2520
def pole(b, g): return C(b + 1, g)
N8 = 0
for b in range(11):                                               # r-aime08: enumerate poles directly
    for g in range(10):
        if b + g >= 1 and 19 - b - g >= 1:
            left = sum(1 for pos in combinations(range(b + g), g) if all(y - x > 1 for x, y in zip(pos, pos[1:])))
            right = sum(1 for pos in combinations(range(19 - b - g), 9 - g) if all(y - x > 1 for x, y in zip(pos, pos[1:])))
            N8 += left * right
V["r-aime08"] = N8 % 1000; assert N8 == 2310
V["h-wall"] = walks(20, 0, 0, -3, 3); assert V["h-wall"] == 184756 - 2 * 38760 + 2 * 190
divs = [d for d in range(1, 2010) if 2009 % d == 0]
cg = 0
for g in product(divs, repeat=7):
    G = [1] + list(g) + [2009]
    if all(G[3 * r + c_ + 1] % G[3 * r + c_] == 0 for r in range(3) for c_ in range(2)) and all(G[3 * (r + 1) + c_] % G[3 * r + c_] == 0 for r in range(2) for c_ in range(3)): cg += 1
V["h-hmmt09"] = cg
def mono(e):                                                      # monotone 3x3 arrays with values 0..e
    return [g for g in product(range(e + 1), repeat=9) if all(g[3 * r + c_] <= g[3 * r + c_ + 1] for r in range(3) for c_ in range(2)) and all(g[3 * r + c_] <= g[3 * (r + 1) + c_] for r in range(2) for c_ in range(3))]
assert len(mono(1)) == 20 and len(mono(2)) == 175 and sum(1 for g in mono(2) if g[0] == 0 and g[8] == 2) == 136
c = 0
for p in product("MVE", repeat=13):
    s = ("M",) + p + ("E",)
    if s.count("M") != 5 or s.count("V") != 5: continue
    c += all((s[i], s[(i + 1) % 15]) not in (("M", "E"), ("V", "M"), ("E", "V")) for i in range(15))
V["h-aime09"] = c
def halfthink(N_):                                                # brute force on a small analogue, then the structure at full size
    S_all = range(1, N_ + 1); k = N_ // 2; target = N_ * (N_ + 1) // 4
    out = set()
    for A in combinations(S_all, k):
        if sum(A) * 4 != N_ * (N_ + 1): continue
        adj = [x for x, y in zip(A, A[1:]) if y - x == 1]
        if len(adj) == 1: out.add(adj[0])
    return out
def halfthink_struct(N_):
    k = N_ // 2; out = set(); base = k * (k + 1) // 2 + (k - 1) * k // 2 - k; target = N_ * (N_ + 1) // 4
    for z in range(1, k):
        for e1 in range(0, k + 1):
            for e2 in range(e1, k + 1):
                if z in (e1, e2): continue
                if base + z + (k - e1) + (k - e2) == target: out.add(2 * z - 1 + sum(1 for e in (e1, e2) if e < z))
    return out
for N_ in (12, 16, 20): assert halfthink(N_) == halfthink_struct(N_)
ach = halfthink_struct(1984)
prod_ = 1
for n_ in range(1, 1984):
    if n_ not in ach: prod_ *= n_
assert sorted(set(range(1, 1984)) - ach) == [989, 991, 993, 995]
V["h-gimy"] = prod_ % 1000

# ---------------- archive Examples against their live keys ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-hmmt06", "2006-hmmt-february-combinatorics-5"), ("e-aime16", "2016-aime-ii-8")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert one(LIVE["2013-hmmt-november-general-10"]).replace(" ", "") == "choose(4025,2013)"
assert one(LIVE["2021-cmimc-combinatorics-and-computer-science-division-1-7"]).replace(" ", "") == "(choose(32,16)+choose(16,8))/2"
assert (V["e-open"], V["e-hetero"], V["e-sat"], V["e-box"], V["e-twelve"], V["e-sum"], V["e-classes"]) == (162, 33, 12, 3, 486, 10, 55)

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
V["p-lehigh26"] = sum(1 for a in product(range(4), repeat=7) if sum(x << i for i, x in enumerate(a)) == 263)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    f = {(0, 0): 1}
    for x in range(9):
        for y in range(7):
            if (x, y) != (0, 0): f[x, y] = (f.get((x - 1, y), 0) + f.get((x, y - 1), 0)) if x - 4 < y < x + 2 else 0
    return f[8, 6]
V["p-own-lines"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-six47"] = sum(sum(s) == 47 for s in combinations(range(1, 13), 6))
def _gp(l):
    if not l: yield []; return
    for k in (1, 2, 3):
        for r in combinations(l[1:], k):
            for s in _gp([x for x in l[1:] if x not in r]): yield [(l[0],) + r] + s
V["p-groups9"] = sum(1 for s in _gp(list(range(9))) if len(s) == 3 and not any(0 in g and 1 in g for g in s))

finish("combinatorics-3/C3.4", V, LETTER)
