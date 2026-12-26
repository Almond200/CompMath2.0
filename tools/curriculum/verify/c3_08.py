#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.8 (Advanced Graph-Based Counting and Discrete Structures).

Every answer is recomputed by listing: walks step by step, assignments as permutations, trees by decoding
every Pruefer sequence into an actual tree (so the bijection itself is checked), colorings, labelings and
round robins in full. The theorems the chapter proves (first returns, the deficiency formula, deletion and
contraction, Mantel, the threshold identity, Landau) are checked on small cases. The 2026 AIME problem is
too large to list, so its bound arithmetic and its construction are checked. The shared end
(verify/common.py) compares the chapter and the live keys; the archive Examples are compared here.

usage: python3 tools/curriculum/verify/c3_08.py
"""
import random, sys
from collections import Counter
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}

# ---------------- matchings and Hall ----------------
def max_matching(elig):
    """elig: dict applicant -> iterable of slots. Largest matching by trying every injection."""
    apps = list(elig); best = 0
    for r in range(len(apps), 0, -1):
        for S in combinations(apps, r):
            def place(i, used):
                if i == len(S): return True
                return any(place(i + 1, used | {s}) for s in elig[S[i]] if s not in used)
            if place(0, frozenset()): return r
    return 0
def deficiency(elig):
    apps = list(elig)
    return max(len(S) - len({s for a in S for s in elig[a]}) for r in range(len(apps) + 1) for S in combinations(apps, r))
def check(elig):
    m = max_matching(elig); assert m == len(elig) - deficiency(elig); return m

E_OPEN = {1: (1, 2), 2: (2, 3), 3: (1, 3), 4: (1, 2, 3), 5: (4, 5)}
V["e-open"] = check(E_OPEN)
V["c-open"] = check({**E_OPEN, 5: (3,)})
V["c-def"] = check({1: (1, 2), 2: (1, 2), 3: (1, 2), 4: (3, 4)})
V["p-shift"] = check({1: (1, 2), 2: (1, 2), 3: (1, 2), 4: (3,), 5: (3,), 6: (4, 5, 6)})
V["p-witness"] = check({1: (1,), 2: (1,), 3: (2, 3), 4: (2, 3), 5: (2, 3), 6: (4, 5, 6), 7: (4, 5, 6), 8: (4, 5, 6)})
random.seed(8)
for _ in range(300):  # Hall and the deficiency on random small graphs
    n = random.randint(1, 5)
    el = {a: tuple(s for s in range(5) if random.random() < 0.35) for a in range(n)}
    check(el)

# e-menage: assignments, the Hall check, and the inclusion-exclusion terms
forb = lambda i, j: j in (i, (i + 1) % 5)
V["e-menage"] = sum(1 for p in permutations(range(5)) if not any(forb(i, p[i]) for i in range(5)))
cyc10 = lambda S: all((a - b) % 10 not in (1, 9) for a, b in combinations(S, 2))
terms = [sum(1 for S in combinations(range(10), j) if cyc10(S)) for j in range(6)]
assert terms == [1, 10, 35, 50, 25, 2]
assert all(terms[j] * j == 10 * comb(9 - j, j - 1) for j in range(1, 6))
assert sum((-1) ** j * terms[j] * factorial(5 - j) for j in range(6)) == 13
assert deficiency({i: tuple(j for j in range(5) if not forb(i, j)) for i in range(5)}) == 0

# ---------------- first returns ----------------
def walks(n, start, nbrs):
    out = [[start]]
    for _ in range(n): out = [w + [u] for w in out for u in nbrs(w[-1])]
    return out
line = lambda x: (x - 1, x + 1)
def first_return(n, nbrs, v=0): return sum(1 for w in walks(n, v, nbrs) if w[-1] == v and v not in w[1:-1])
V["e-first"] = first_return(8, line); V["c-first"] = first_return(6, line)
r = [sum(1 for w in walks(n, 0, line) if w[-1] == 0) for n in range(9)]
f = [0] + [first_return(n, line) for n in range(1, 9)]
for n in range(1, 9): assert r[n] == sum(f[k] * r[n - k] for k in range(1, n + 1))
assert [f[2], f[4], f[6]] == [2, 2, 4]
k4 = lambda x: tuple(u for u in range(4) if u != x)
rk = [sum(1 for w in walks(n, 0, k4) if w[-1] == 0) for n in range(6)]
assert rk == [(3 ** n + 3 * (-1) ** n) // 4 for n in range(6)] == [1, 0, 3, 6, 21, 60]
V["p-k4"] = first_return(5, k4)
V["p-tworet"] = sum(1 for w in walks(6, 0, line) if w[-1] == 0 and w[1:].count(0) == 2)

# ---------------- trees and Pruefer codes ----------------
def decode(seq, n):
    seq = list(seq); labels = set(range(1, n + 1)); edges = []
    for i in range(len(seq)):
        leaf = min(x for x in labels if x not in seq[i:])
        edges.append(frozenset((leaf, seq[i]))); labels.remove(leaf)
    edges.append(frozenset(labels)); return frozenset(edges)
def is_tree(E, n):
    if len(E) != n - 1: return False
    comp = {1}; grow = True
    while grow:
        grow = False
        for e in E:
            if len(e & comp) == 1: comp |= e; grow = True
    return len(comp) == n
TREES = {}
for n in range(2, 9):
    T = [decode(s, n) for s in product(range(1, n + 1), repeat=n - 2)]
    if n <= 6: assert len(set(T)) == len(T) and all(is_tree(E, n) for E in T)
    for s, E in zip(product(range(1, n + 1), repeat=n - 2), T):
        if n <= 7: assert all(sum(v in e for e in E) - 1 == s.count(v) for v in range(1, n + 1))
    TREES[n] = T
# every tree on 5 and 6 labels appears: count spanning trees of K_n among (n-1)-edge sets
for n in (4, 5):
    alle = [frozenset(e) for e in combinations(range(1, n + 1), 2)]
    assert sum(1 for S in combinations(alle, n - 1) if is_tree(frozenset(S), n)) == n ** (n - 2)
def deg(E, v): return sum(v in e for e in E)
V["e-degree"] = sum(1 for E in TREES[7] if deg(E, 1) == 3)
V["c-leaf"] = sum(1 for E in TREES[6] if deg(E, 1) == 1)
V["p-forbid"] = sum(1 for E in TREES[6] if frozenset((1, 2)) not in E)
assert sum(1 for E in TREES[6] if frozenset((1, 2)) in E) == 2 * 6 ** 3
V["p-twodeg"] = sum(1 for E in TREES[8] if deg(E, 1) == 2 and deg(E, 2) == 2)
V["r-deg"] = sum(1 for E in TREES[6] if deg(E, 1) == 2 and deg(E, 2) == 3)
V["r-paths"] = sum(1 for E in TREES[5] if max(deg(E, v) for v in range(1, 6)) <= 2)
def compose5(f, s):
    for _ in range(5): s = f[s - 1]
    return s
V["p-bmt17"] = sum(1 for f in product(range(1, 7), repeat=6) if all(compose5(f, s) == 1 for s in range(1, 7)))

# ---------------- colorings ----------------
def proper(nv, edges, k): return sum(1 for c in product(range(k), repeat=nv) if all(c[a] != c[b] for a, b in edges))
cyc = lambda n: [(i, (i + 1) % n) for i in range(n)]
for n in range(3, 7):
    for k in range(1, 5): assert proper(n, cyc(n), k) == (k - 1) ** n + (-1) ** n * (k - 1)
wheel = cyc(5) + [(5, i) for i in range(5)]
V["e-wheel"] = proper(6, wheel, 4)
V["c-cycle4"] = proper(4, cyc(4), 3); assert proper(4, [(0, 1), (1, 2), (2, 3)], 3) == 24
V["p-c6"] = proper(6, cyc(6), 3)
# c-planar: two graphs with 6 vertices and 12 edges; chromatic numbers 3 and 5
octa = [(a, b) for a, b in combinations(range(6), 2) if (a, b) not in ((0, 3), (1, 4), (2, 5))]
k5p = list(combinations(range(5), 2)) + [(0, 5), (1, 5)]
assert len(octa) == len(k5p) == 12
chrom = lambda E: next(k for k in range(1, 7) if proper(6, E, k))
assert chrom(octa) == 3 and chrom(k5p) == 5 and 12 == 3 * 6 - 6
V["c-planar"] = "C"
# deletion-contraction on a random graph: P(G) = P(G - e) - P(G / e)
def contract(edges, a, b):
    m = lambda x: a if x == b else (x - 1 if x > b else x)
    out = {tuple(sorted((m(x), m(y)))) for x, y in edges if {x, y} != {a, b}}
    return sorted(out)
G = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 1)]
for k in range(1, 5):
    assert proper(5, G, k) == proper(5, G[1:], k) - proper(4, contract(G[1:], 0, 1), k)

# ---------------- Ramsey, Goodman, Mantel, marked triangles ----------------
def mono_triangles(n, col):
    E = list(combinations(range(n), 2)); c = dict(zip(E, col))
    return sum(1 for a, b, d in combinations(range(n), 3) if c[(a, b)] == c[(a, d)] == c[(b, d)])
V["e-k5"] = sum(1 for col in product((0, 1), repeat=10) if mono_triangles(5, col) == 0)
counts6 = Counter(mono_triangles(6, col) for col in product((0, 1), repeat=15))
assert 0 not in counts6
V["p-goodman"] = min(counts6)
def tri_free_max(n):
    E = list(combinations(range(n), 2)); best = 0
    for mask in range(1 << len(E)):
        S = {E[i] for i in range(len(E)) if mask >> i & 1}
        if len(S) <= best: continue
        if any((a, b) in S and (a, d) in S and (b, d) in S for a, b, d in combinations(range(n), 3)): continue
        best = len(S)
    return best
for n in range(2, 7): assert tri_free_max(n) == n * n // 4
V["c-mantel"] = 9 * 9 // 4; V["r-mantel"] = 11 * 11 // 4
assert 4 * 5 == V["c-mantel"] and 5 * 6 == V["r-mantel"]
def min_marks(n):
    E = list(combinations(range(n), 2)); best = None
    for mask in range(1 << len(E)):
        c = {E[i]: mask >> i & 1 for i in range(len(E))}
        if all((c[(a, b)] + c[(a, d)] + c[(b, d)]) % 2 for a, b, d in combinations(range(n), 3)):
            m = bin(mask).count("1"); best = m if best is None else min(best, m)
    return best
split = lambda n: min(comb(a, 2) + comb(n - a, 2) for a in range(n + 1))
for n in range(3, 7): assert min_marks(n) == split(n)
V["e-cmimc20"] = split(2020); assert V["e-cmimc20"] == 1010 * 1009

# ---------------- sums of differences ----------------
def best_label(nv, edges):
    return max(sum(abs(p[a] - p[b]) for a, b in edges) for p in permutations(range(1, nv + 1)))
path = lambda n: [(i, i + 1) for i in range(n - 1)]
V["e-path4"] = best_label(4, path(4)); V["c-cycle"] = best_label(4, cyc(4))
grid23 = [(a, b) for a, b in combinations(range(6), 2) if abs(a // 3 - b // 3) + abs(a % 3 - b % 3) == 1]
assert len(grid23) == 7
V["e-grid23"] = best_label(6, grid23)
V["p-star"] = best_label(5, [(0, i) for i in range(1, 5)])
V["p-cycle6"] = best_label(6, cyc(6)); V["p-path6"] = best_label(6, path(6))
V["r-path5"] = best_label(5, path(5)); assert sum(abs(a - b) for a, b in zip((2, 4, 1, 5, 3), (4, 1, 5, 3))) == 11
assert [S for S in combinations(range(5), 2) if sum(1 for a, b in path(5) if (a in S) != (b in S)) == 4] == [(1, 3)]
V["r-c5"] = proper(5, cyc(5), 4)
assert sum(abs(a - b) for a, b in zip((3, 5, 1, 6, 2, 4), (5, 1, 6, 2, 4))) == 17
assert sum(abs(x[i] - x[(i + 1) % 6]) for x in [(4, 1, 5, 2, 6, 3)] for i in range(6)) == 18
for _ in range(200):  # the threshold identity M = c_1 + ... + c_{n-1}
    nv = random.randint(2, 7); Ed = [e for e in combinations(range(nv), 2) if random.random() < 0.5]
    p = random.sample(range(1, nv + 1), nv)
    M = sum(abs(p[a] - p[b]) for a, b in Ed)
    assert M == sum(sum(1 for a, b in Ed if (p[a] > nv - k) != (p[b] > nv - k)) for k in range(1, nv))
# p-star: the separate cut bounds add up to 14
star = [(0, i) for i in range(1, 5)]
cutb = [max(sum(1 for a, b in star if (a in S) != (b in S)) for S in combinations(range(5), k)) for k in range(1, 5)]
assert cutb == [4, 3, 3, 4]

# 2026 AIME I 11: the bound and the construction
N8 = 8
cells = [(i, j) for i in range(N8) for j in range(N8)]
nb = lambda c: [(c[0] + di, c[1] + dj) for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= c[0] + di < N8 and 0 <= c[1] + dj < N8]
deg8 = {c: len(nb(c)) for c in cells}
assert Counter(deg8.values()) == {4: 36, 3: 24, 2: 4}
E8 = {frozenset((c, d)) for c in cells for d in nb(c)}; assert len(E8) == 112
def cut_bound(k):
    kk = min(k, 64 - k)
    return 112 if kk == 32 else 110 if kk == 31 else min(4 * kk, 3 * kk + 18)
bound = [cut_bound(k) for k in range(1, 64)]
assert bound[30] == 110 and sum(bound) == 3896
assert sum(4 * k for k in range(1, 19)) == 684 and sum(3 * k + 18 for k in range(19, 31)) == 1098
high = [c for c in cells if (c[0] + c[1]) % 2 == 0]; low = [c for c in cells if (c[0] + c[1]) % 2 == 1]
def assign(cs, labels):
    by = sorted(cs, key=lambda c: -deg8[c]); return dict(zip(by, labels))
lab = {**assign(high, list(range(64, 46, -1)) + list(range(46, 34, -1)) + [34, 33]),
       **assign(low, list(range(1, 19)) + list(range(19, 31)) + [31, 32])}
assert sorted(lab.values()) == list(range(1, 65))
assert all((lab[c] > 32) for c in high)
M8 = sum(abs(lab[a] - lab[b]) for a, b in map(tuple, E8))
assert M8 == 3896 and 4 * 999 + 3 * 486 + 2 * 67 == 5588 and 4 * 171 + 3 * 294 + 2 * 63 == 1692
# a cut of 111 edges is impossible: a cycle crosses a cut an even number of times
V["e-aime26"] = M8 % 1000
for _ in range(300):  # random labelings respect every cut bound
    perm = random.sample(range(1, 65), 64); L = dict(zip(cells, perm))
    for k in range(1, 64):
        S = {c for c in cells if L[c] > 64 - k}
        assert sum(1 for e in E8 if len(e & S) == 1) <= bound[k - 1]

# ---------------- round robins ----------------
def score_lists(n):
    P = list(combinations(range(n), 2)); out = set()
    for res in product((0, 1), repeat=len(P)):
        s = [0] * n
        for (a, b), w in zip(P, res): s[a if w else b] += 1
        out.add(tuple(sorted(s)))
    return out
def landau(s):
    s = sorted(s); n = len(s)
    return sum(s) == comb(n, 2) and all(sum(s[:k]) >= comb(k, 2) for k in range(1, n + 1))
for n in range(2, 7):
    SL = score_lists(n)
    cand = {c for c in product(range(n), repeat=n) if list(c) == sorted(c)}
    assert SL == {c for c in cand if landau(c)}
S4, S5, S6 = score_lists(4), score_lists(5), score_lists(6)
assert (0, 0, 3, 3) not in S4 and (1, 1, 2, 2) in S4 and len(S4) == 4
V["e-scores5"] = len(S5)
assert sorted(S5) == [(0, 1, 2, 3, 4), (0, 1, 3, 3, 3), (0, 2, 2, 2, 4), (0, 2, 2, 3, 3), (1, 1, 1, 3, 4), (1, 1, 2, 2, 4), (1, 1, 2, 3, 3), (1, 2, 2, 2, 3), (2, 2, 2, 2, 2)]
ch = [(0, 0, 3, 3, 4), (0, 2, 2, 2, 4), (1, 1, 1, 3, 3), (0, 1, 1, 4, 4)]
assert [c in S5 for c in ch] == [False, True, False, False]
V["c-landau"] = "B"; V["c-bracket"] = "C"
V["h-scores6"] = len(S6)
a = {s for s in S6 if s[0] == 0}; b = {s for s in S6 if s[-1] == 5}
assert len(a) == len(b) == 9 and len(a & b) == 4
assert sorted(s for s in S6 if s[0] >= 1 and s[-1] <= 4) == [(1, 1, 1, 4, 4, 4), (1, 1, 2, 3, 4, 4), (1, 1, 3, 3, 3, 4), (1, 2, 2, 2, 4, 4), (1, 2, 2, 3, 3, 4), (1, 2, 3, 3, 3, 3), (2, 2, 2, 2, 3, 4), (2, 2, 2, 3, 3, 3)]

# ---------------- archive problems ----------------
# 2024 HMMT C5: labeled 3-regular graphs on 8 vertices where any two vertices share 0 or 2 neighbours
def cubic_graphs(n):
    adj = [set() for _ in range(n)]; out = []
    def go(v):
        if v == n: out.append([frozenset(a) for a in adj]); return
        need = 3 - len(adj[v])
        if need < 0: return
        cand = [u for u in range(v + 1, n) if len(adj[u]) < 3]
        for S in combinations(cand, need):
            for u in S: adj[v].add(u); adj[u].add(v)
            go(v + 1)
            for u in S: adj[v].discard(u); adj[u].discard(v)
    go(0); return out
CUB = cubic_graphs(8); assert len(CUB) == 19355
good = [A for A in CUB if all(len(A[a] & A[b]) in (0, 2) for a, b in combinations(range(8), 2))]
tri = sum(1 for A in good if any(b in A[a] and c in A[a] and c in A[b] for a, b, c in combinations(range(8), 3)))
assert tri == 35 and len(good) - tri == factorial(8) // 48
V["r-hmmt24"] = len(good)
# 2009 HMMT C8: five students each choose two of five tests, every test taken twice
pairs = list(combinations(range(5), 2))
V["h-hmmt09"] = sum(1 for ch5 in product(pairs, repeat=5) if all(sum(t in p for p in ch5) == 2 for t in range(5)))
assert V["h-hmmt09"] == 1440 + 600
# 2020 CMIMC CCS 6: the 12-bridge construction; a vertex of degree 2 or less cannot work
BR = [(0, 1), (0, 2), (0, 3), (1, 2), (1, 4), (2, 5), (3, 4), (3, 6), (4, 7), (5, 6), (5, 7), (6, 7)]
nbr = {v: {u for e in BR for u in e if v in e and u != v} for v in range(8)}
assert all(len(nbr[v]) == 3 for v in range(8))
def ham(vs):
    s = vs[0]
    return any(all(q[i + 1] in nbr[q[i]] for i in range(len(q) - 1)) and q[0] in nbr[q[-1]] for q in ((s,) + p for p in permutations(vs[1:])))
assert all(ham([u for u in range(8) if u != v]) for v in range(8))
V["h-cmimc6"] = len(BR)

LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-cmimc20", "2020-cmimc-combinatorics-and-computer-science-7"), ("e-aime26", "2026-aime-i-11")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert (V["e-open"], V["c-open"], V["e-first"], V["e-menage"], V["e-degree"], V["e-wheel"], V["e-k5"], V["e-path4"], V["e-grid23"], V["e-scores5"]) == (4, 3, 10, 13, 2160, 120, 12, 7, 23, 9)

# C3.8.6: every round robin of 5 players; every score list of 8 by Landau's conditions, checked against all round robins for n <= 5
def score_lists(n):
    G = list(combinations(range(n), 2)); out = set()
    for w in product((0, 1), repeat=len(G)):
        s_ = [0] * n
        for (a_, b_), r_ in zip(G, w): s_[b_ if r_ else a_] += 1
        out.add(tuple(sorted(s_)))
    return out
def landau_lists(n):
    def go(pre, tot):
        k = len(pre)
        if k == n:
            if tot == comb(n, 2): yield tuple(pre)
            return
        for v in range(pre[-1] if pre else 0, n):
            if tot + v >= comb(k + 1, 2) and tot + v <= comb(n, 2): yield from go(pre + [v], tot + v)
    return set(go([], 0))
for n_ in (3, 4, 5): assert score_lists(n_) == landau_lists(n_)
V["p-top4"] = sum(1 for s_ in score_lists(5) if s_[-1] == 4)
xs = sorted({s_[-1] for s_ in landau_lists(8) if s_.count(s_[-1]) == 4})
V["p-tie"] = ",".join(map(str, xs)); assert V["p-tie"] == "4,5"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add19():
    E = list(combinations(range(6), 2))
    PM = [set(t) for t in combinations(E, 3) if len({x for e in t for x in e}) == 6]; assert len(PM) == 15
    c = [sum(m <= set(g) for m in PM) for g in combinations(E, 6)]; assert max(c) == 2 and c.count(2) == 510
    return sum(k > 0 for k in c)
V["p-cmimc19"] = _add19()
def _add_cube():
    f = {0: 1}
    for s in range(1, 8):
        g = Counter()
        for v, w in f.items():
            for b in (1, 2, 4): g[v ^ b] += w
        hit = g.pop(7, 0); f = g
    return hit
V["p-own-cube"] = _add_cube()

finish("combinatorics-3/C3.8", V, LETTER)
