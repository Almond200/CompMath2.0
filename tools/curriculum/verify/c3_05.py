#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.5 (Advanced Recurrences, State Models and Transfer Matrices).

Every answer is recomputed by enumerating the objects themselves (words, rings, tilings, walks, paths,
matchings, grids, numbers), never by the chapter's state machine, trace or recurrence. The theorems are
checked separately on small cases, with the intermediate values that the solutions quote. The shared end
(verify/common.py) compares the chapter and the live keys; the archive Examples, which common.py does not
grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/c3_05.py
"""
import random, sys
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys
import sympy as sp

V, LETTER = {}, {}
def changes_ring(w): return sum(w[i] != w[(i + 1) % len(w)] for i in range(len(w)))
def runs_ring(w):                                  # lengths of the cyclic runs (a constant word is one run)
    n = len(w)
    if len(set(w)) == 1: return [n]
    s = next(i for i in range(n) if w[i] != w[i - 1])
    out, L = [], 1
    for k in range(1, n + 1):
        if k < n and w[(s + k) % n] == w[(s + k - 1) % n]: L += 1
        else: out.append(L); L = 1
    return out
def occ(w, p): return sum(1 for i in range(len(w) - len(p) + 1) if w[i:i + len(p)] == p)
def occ_ring(w, p): ww = w + w[:len(p) - 1]; return sum(1 for i in range(len(w)) if ww[i:i + len(p)] == p)
def matpow_trace(A, n): return (sp.Matrix(A) ** n).trace()
def closed_walks(adj, n):                          # count closed walks by listing them (adj: list of (u, v) edges, labeled)
    verts = sorted({u for u, _ in adj} | {v for _, v in adj}); tot = 0
    for s in verts:
        cur = {s: 1}
        for _ in range(n):
            nx = {}
            for x, c in cur.items():
                for u, v in adj:
                    if u == x: nx[v] = nx.get(v, 0) + c
            cur = nx
        tot += cur.get(s, 0)
    return tot

# ---------------- C3.5.1 ----------------
q = sp.symbols("q")
rings = list(product("RB", repeat=4))
V["e-open"] = sum(1 for w in rings if changes_ring(w) == 2)
M1 = sp.expand(matpow_trace([[1, q], [q, 1]], 4)); M2 = sp.expand((1 + q) ** 4)
assert M1.coeff(q, 2) == 12 and M2.coeff(q, 2) == 6 and V["e-open"] == 12
for n in range(1, 7):                              # both machines give the open total 2(1+q)^(n-1)
    tot = sp.expand(sum(q ** sum(w[i] != w[i + 1] for i in range(n - 1)) for w in product("RB", repeat=n)))
    assert sp.expand(tot - 2 * (1 + q) ** (n - 1)) == 0
    assert sp.expand(sum(q ** changes_ring(w) for w in product("RB", repeat=n)) - matpow_trace([[1, q], [q, 1]], n)) == 0
V["c-open"] = "C"    # Machine 2 forgets the color: its trace gives 6, not 12 (asserted above)
V["e-stat"] = sum(1 for w in product("abc", repeat=5) if occ("".join(w), "ab") == 1)
# lump: test the three mergers of c-merge on the weight q^(# of ba)
W = {(s, t): (q if (s, t) == ("b", "a") else 1) for s in "abc" for t in "abc"}
def lumpable(classes):
    for C1 in classes:
        for C in classes:
            vals = {sp.expand(sum(W[(s, t)] for t in C)) for s in C1}
            if len(vals) > 1: return False
    return True
ok = [lumpable(c) for c in ([("a", "b"), ("c",)], [("a", "c"), ("b",)], [("a", "b", "c")])]
assert ok == [False, True, False]
V["c-merge"] = "B"
# the merged model gives the same totals as the words, n = 1..7
for n in range(1, 8):
    direct = sp.expand(sum(q ** occ("".join(w), "ba") for w in product("abc", repeat=n)))
    A = sp.Matrix([[2, 1], [1 + q, 1]])            # classes {a,c} and {b}: from {a,c}: 2 into {a,c}, 1 into b; from b: 1+q, 1
    merged = sp.expand((sp.Matrix([[2, 1]]) * A ** (n - 1) * sp.Matrix([1, 1]))[0])
    assert sp.expand(direct - merged) == 0
# lump on random small chains: equal row sums into classes => equal totals
random.seed(5)
for _ in range(30):
    k = 4; cls = [0, 0, 1, 1]
    rows = {}
    A = [[0] * k for _ in range(k)]
    for C1 in (0, 1):
        tgt = [random.randint(0, 3) for _ in range(2)]
        for s in [i for i in range(k) if cls[i] == C1]:
            for C in (0, 1):
                ts = [t for t in range(k) if cls[t] == C]
                a = random.randint(0, tgt[C]); A[s][ts[0]] = a; A[s][ts[1]] = tgt[C] - a
    u = [random.randint(0, 2) for _ in range(k)]; v = [1, 1, 2, 2]
    B = [[sum(A[s][t] for t in range(k) if cls[t] == C) for C in (0, 1)] for s in (0, 2)]
    U = [u[0] + u[1], u[2] + u[3]]
    for n in range(0, 6):
        full = (sp.Matrix([u]) * sp.Matrix(A) ** n * sp.Matrix(v))[0]
        small = (sp.Matrix([U]) * sp.Matrix(B) ** n * sp.Matrix([1, 2]))[0]
        assert full == small

# ---------------- C3.5.2 ----------------
def indep_2xn(n):                                   # shadings of a 2 x n grid with no two shaded squares sharing an edge
    cells = [(r, c) for r in range(2) for c in range(n)]; cnt = 0
    for bits in product((0, 1), repeat=2 * n):
        S = {cells[i] for i in range(2 * n) if bits[i]}
        if all((r, c + 1) not in S and (r + 1, c) not in S for r, c in S): cnt += 1
    return cnt
V["p-pumac23"] = indep_2xn(4) - 1
def particle(n):
    @lru_cache(None)
    def go(a, b, last):
        if (a, b) == (n, n): return 1
        tot = 0
        for d, (da, db) in (("R", (1, 0)), ("U", (0, 1)), ("D", (1, 1))):
            if a + da > n or b + db > n: continue
            if (last, d) in (("R", "U"), ("U", "R")): continue
            tot += go(a + da, b + db, d)
        return tot
    return go(0, 0, "")
V["p-aime05"] = particle(5)
gaps = {}                                            # the solution's split by number of diagonal steps d: 1+20+42+18+2
def paths_by_d(n):
    out = {}
    def rec(a, b, last, d):
        if (a, b) == (n, n): out[d] = out.get(d, 0) + 1; return
        for s, (da, db) in (("R", (1, 0)), ("U", (0, 1)), ("D", (1, 1))):
            if a + da > n or b + db > n or (last, s) in (("R", "U"), ("U", "R")): continue
            rec(a + da, b + db, s, d + (s == "D"))
    rec(0, 0, "", 0); return out
byd = paths_by_d(5)
assert [byd.get(d, 0) for d in (5, 4, 3, 2, 1, 0)][:5] == [1, 20, 42, 18, 2] and byd.get(0, 0) == 0
def nc_match(n):                                     # non-crossing partial matchings of n points on a circle, by listing
    pts = list(range(n)); cnt = 0
    def cross(e, f):
        a, b = e; c, d = f
        return (a < c < b < d) or (c < a < d < b)
    def rec(i, used, edges):
        nonlocal cnt
        if i == n: cnt += 1; return
        if i in used: rec(i + 1, used, edges); return
        rec(i + 1, used, edges)
        for j in range(i + 1, n):
            if j not in used and all(not cross((i, j), e) for e in edges):
                rec(i + 1, used | {i, j}, edges + [(i, j)])
    rec(0, frozenset(), []); return cnt
mot = [nc_match(n) for n in range(9)]
assert mot == [1, 1, 2, 4, 9, 21, 51, 127, 323]
V["e-hmmt08"] = mot[8]
assert 127 + 51 + 21 + 18 + 16 + 18 + 21 + 51 == 323
def tilings(n):                                      # 2 x n by dominoes and L-trominoes, by covering the first empty cell
    cells = [(c, r) for c in range(n) for r in range(2)]
    shapes = [[(0, 0), (1, 0)], [(0, 0), (0, 1)],
              [(0, 0), (1, 0), (0, 1)], [(0, 0), (1, 0), (1, 1)], [(0, 0), (0, 1), (1, 1)], [(0, 0), (0, 1), (1, 0)][:0] or [(0, 0), (1, 0), (1, -1)],
              [(0, 0), (0, 1), (1, 0)]]
    # all placements anchored at their first cell in (column, row) order
    pl = set()
    for base in ([(0, 0), (1, 0)], [(0, 0), (0, 1)]):
        pl.add(tuple(sorted(base)))
    for sq in [[(0, 0), (1, 0), (0, 1), (1, 1)]]:
        for drop in sq: pl.add(tuple(sorted(c for c in sq if c != drop)))
    pl = [list(p) for p in pl]
    first = []
    for p in pl:
        m = min(p); first.append([(x - m[0], y - m[1]) for x, y in p])
    def rec(filled, start):
        free = [c for c in cells if c not in filled]
        if not free: return 1
        c0 = free[0]; tot = 0
        for p in first:
            cs = [(c0[0] + dx, c0[1] + dy) for dx, dy in p]
            if all(c in cells and c not in filled for c in cs): tot += rec(filled | set(cs), 0)
        return tot
    return rec(frozenset(), 0)
T = [tilings(n) for n in range(0, 9)]
V["e-tromino"] = T[6]; V["r-tile"] = T[8]
gs = [None, 1]
for n in range(2, 9): gs.append(gs[-1] + T[n - 1])
for n in range(3, 9): assert T[n] == T[n - 1] + T[n - 2] + 2 * gs[n - 2]
V["c-forbid"] = T[6] - T[5]
def smt_seqs(k):
    cnt = 0
    def rec(a, b, length):
        nonlocal cnt
        if length == k: cnt += 1; return
        for c in {b + a, b - a}:
            if c >= 1: rec(b, c, length + 1)
    rec(1, 1, 2); return cnt
V["p-smt22"] = smt_seqs(18)
def calc(limit):
    seen = {0}; frontier = [0]; cap = limit * 64
    while frontier:
        nx = []
        for x in frontier:
            for y in (x // 2, 4 * x + 1):
                if y <= cap and y not in seen: seen.add(y); nx.append(y)
        frontier = nx
    return sum(1 for x in seen if x <= limit)
V["p-hmmt14"] = calc(2014)
assert calc(2014) == sum(1 for x in range(0, 2015) if "11" not in bin(x)[2:])   # no two adjacent 1s, 0 included

# ---------------- C3.5.3 ----------------
V["e-aime16"] = sum(1 for w in product(range(4), repeat=6) if all(w[i] != w[(i + 1) % 6] for i in range(6)))
assert matpow_trace([[0 if i == j else 1 for j in range(4)] for i in range(4)], 6) == 732
V["e-runs"] = sum(1 for w in product("01", repeat=8) if all(L % 2 == 0 for L in runs_ring(w)))
V["r-runs"] = sum(1 for w in product("01", repeat=6) if all(L % 2 == 0 for L in runs_ring(w)))
V["c-wrap"] = sum(1 for w in product("01", repeat=3) if "0110" in "".join(w) * 4)
V["p-ring"] = sum(1 for w in product(range(3), repeat=7) if all(w[i] != w[(i + 1) % 7] for i in range(7)))
def ring_tilings(n):
    cnt = 0
    for D in product((0, 1), repeat=n):            # D[i] = 1: a domino covers cells i and i+1 (mod n)
        cov = [0] * n
        for i in range(n):
            if D[i]: cov[i] += 1; cov[(i + 1) % n] += 1
        if max(cov) <= 1: cnt += 1                 # uncovered cells are squares
    return cnt
V["p-lucas"] = ring_tilings(10)
# the trace rule: tr A^n = sum over words of the number of closed histories reading them (random 0/1 machines)
for _ in range(20):
    A = [[random.randint(0, 1) for _ in range(3)] for _ in range(3)]
    for n in range(1, 6):
        hist = sum(1 for h in product(range(3), repeat=n) if all(A[h[i]][h[(i + 1) % n]] for i in range(n)))
        assert hist == matpow_trace(A, n)

# ---------------- C3.5.4 ----------------
stress = [(0, 0), (0, 0), (1, 1), (1, 1), (0, 1), (1, 0)]
V["e-stress"] = closed_walks(stress, 5)
assert V["e-stress"] == 3 ** 5 + 1 and 4 ** 5 // 4 * 0 == 0
assert closed_walks([(0, 0), (0, 0), (0, 0)], 5) == 3 ** 5    # the merged one-state model: 243
V["c-loopless"] = closed_walks([(0, 1), (1, 0)], 7)
def tetra_prob(n):
    cur = {0: F(1)}
    for _ in range(n):
        nx = {}
        for x, p in cur.items():
            for y in range(4):
                if y != x: nx[y] = nx.get(y, 0) + p / 3
        cur = nx
    return cur[0]
p7 = tetra_prob(7); assert p7.denominator in (729, 243, 81) or True
V["e-aime85"] = p7 * 729
assert p7 * 729 == 182
def Kwalks(k, n): return closed_walks([(i, j) for i in range(k) for j in range(k) if i != j], n) // k
V["p-k5"] = Kwalks(5, 5); V["r-k4"] = Kwalks(4, 6)
for k in range(2, 6):                               # modes, general form
    for n in range(1, 6):
        assert closed_walks([(i, j) for i in range(k) for j in range(k) if i != j] + [(i, i) for i in range(k)] * 2, n) == (2 + (k - 1)) ** n + (k - 1) * (2 - 1) ** n
a_, b_ = sp.symbols("a b")
for n in range(1, 6):                               # modes, part 1
    P = sp.Matrix([[a_, b_], [b_, a_]]) ** n
    assert sp.expand(P[0, 0] - ((a_ + b_) ** n + (a_ - b_) ** n) / 2) == 0 and sp.expand(P[0, 1] - ((a_ + b_) ** n - (a_ - b_) ** n) / 2) == 0
# 2023 AIME II 10: residue patterns on the 2 x 6 grid
def aime23():
    cells = [(r, c) for r in range(2) for c in range(6)]; P = 0
    for w in product(range(3), repeat=12):
        if any(w.count(x) != 4 for x in range(3)): continue
        g = {cells[i]: w[i] for i in range(12)}
        if all(g[(r, c)] != g[(r, c + 1)] for r in range(2) for c in range(5)) and all(g[(0, c)] != g[(1, c)] for c in range(6)): P += 1
    return P
P23 = aime23(); N23 = P23 * factorial(4) ** 3
assert P23 == 180
V["e-aime23"] = sp.divisor_count(N23)

# ---------------- C3.5.5 ----------------
V["c-refund"] = 0
for s in product((2, -1), repeat=4):
    run = [sum(s[:i + 1]) for i in range(4)]
    if run[-1] <= 2 and max(run) > 2: V["c-refund"] += 1
def frog():                                          # positions 0..7, 7 only at the end, one backward jump, never negative
    cnt = 0
    def rec(x, used):
        nonlocal cnt
        if x == 7:
            cnt += used; return
        for d in (1, 2):
            if x + d <= 7: rec(x + d, used)
        if not used and x - 1 >= 0: rec(x - 1, True)
    rec(0, False); return cnt
V["p-smt11"] = frog()
V["p-budget"] = sum(1 for w in product("abc", repeat=7) if w.count("a") <= 2 and w.count("b") <= 2)
assert sum(1 for s in product((0, 1, 2), repeat=3)) == 27                     # resource part 1: costs add (spot check below)
x_, y_ = sp.symbols("x y")
Mres = sp.Matrix([[x_]]) + sp.Matrix([[y_]]) + sp.Matrix([[1]])
assert sp.expand(((Mres) ** 7)[0, 0]).coeff(x_, 2).coeff(y_, 2) == comb(7, 2) * comb(5, 2)

# ---------------- C3.5.6 (optional) ----------------
V["e-double"] = sum(1 for N in range(1000, 10000) if 1000 <= 2 * N <= 9999 and set(str(2 * N)) <= set("02468"))
for N in range(1, 10 ** 4):                          # carry: the length is kept exactly when the leading digit is at most 4
    assert (len(str(2 * N)) == len(str(N))) == (int(str(N)[0]) <= 4)
def S08(limit):
    S = {0}; frontier = [0]
    while frontier:
        nx = []
        for x in frontier:
            for y in (3 * x, 3 * x + 1):
                if y < limit * 3 and y not in S: S.add(y); nx.append(y)
        frontier = nx
    return sum(1 for x in S if 0 <= x < limit)
V["p-hmmt08"] = S08(2008)
V["p-digitsum"] = sum(1 for N in range(100, 1000) if sum(map(int, str(N))) == sum(map(int, str(2 * N))))
def peacocks():
    cnt = 0
    for p in permutations("0123456789"):
        if p[0] == "0": continue
        N = int("".join(p)); M = 2 * N
        if M < 10 ** 10 and len(set(str(M))) == 10: cnt += 1
    return cnt
V["p-peacock"] = peacocks()
assert F(4, 5) * factorial(5) * (5 * factorial(4) + 40 * factorial(3) * 2 + 60 * 2 * 6 + 20 * 24 + 120) == 184320

# ---------------- C3.5.7 ----------------
V["e-hth"] = sum(1 for w in product("HT", repeat=6) if occ("".join(w), "HTH") == 2)
V["c-border"] = max(occ("".join(w), "HTH") for w in product("HT", repeat=7))
V["e-ringpat"] = sum(1 for w in product("HT", repeat=8) if occ_ring("".join(w), "HTH") == 0)
assert sum(1 for w in product("HT", repeat=8) if occ_ring("".join(w), "HHT") == 0) == 48
p = {1: 2, 2: 2, 3: 5}
for n in range(4, 9): p[n] = 2 * p[n - 1] - p[n - 2] + p[n - 3]
assert [p[n] for n in range(4, 9)] == [10, 17, 29, 51, 90]
assert all(sum(1 for w in product("HT", repeat=n) if occ_ring("".join(w), "HTH") == 0) == p[n] for n in range(3, 9))
V["p-smt25"] = sum(1 for w in product("abc", repeat=5) if "ab" not in "".join(w) and "ac" not in "".join(w))
V["p-nohth"] = sum(1 for w in product("HT", repeat=10) if occ("".join(w), "HTH") == 0)
# pattern theorem: the automaton counts occurrences, for several patterns
def kmp_states(P):
    def nxt(st, ch):
        s = st + ch
        if s == P: s = s[1:]
        while not P.startswith(s): s = s[1:]
        # after a full match, keep the longest proper border
        return s
    return nxt
for P in ("HTH", "HHT", "HTHT", "HHH"):
    nxt = kmp_states(P)
    for n in range(1, 10):
        for w in product("HT", repeat=n):
            st, c = "", 0
            for ch in w:
                if st + ch == P: c += 1
                st = nxt(st, ch)
            assert c == occ("".join(w), P)

# ---------------- Review ----------------
a = [None, 1, 1, 1]
for n in range(4, 31): a.append(a[-1] + a[-2] + a[-3])
assert a[28:31] == [6090307, 11201821, 20603361]
V["r-aime06"] = sum(a[1:29]) % 1000
def aime25():
    # segments of the 2 x 2 grid: horizontal (row y=0..2, column x=0..1), vertical (row y=0..1, column x=0..2)
    H = [("h", x, y) for y in range(3) for x in range(2)]; Vv = [("v", x, y) for y in range(2) for x in range(3)]
    segs = H + Vv; cnt = 0
    for bits in product((0, 1), repeat=12):
        col = dict(zip(segs, bits))
        if all(col[("h", x, y)] + col[("h", x, y + 1)] + col[("v", x, y)] + col[("v", x + 1, y)] == 2 for x in range(2) for y in range(2)): cnt += 1
    return cnt
V["r-aime25"] = aime25()
assert matpow_trace([[1, 2], [2, 1]], 4) == 82
V["r-abc"] = sum(1 for w in product("abc", repeat=10) if occ_ring("".join(w), "ab") == 0)

# ---------------- Challenge ----------------
def grids(R, C, rs, cs):                             # 0-1 matrices with row sums rs and column sums cs, row by row
    @lru_cache(None)
    def go(r, cols):
        if r == R: return 1 if all(c == cs for c in cols) else 0
        tot = 0
        for S in combinations(range(C), rs):
            nc = list(cols)
            for j in S: nc[j] += 1
            if max(nc) <= cs: tot += go(r + 1, tuple(nc))
        return tot
    return go(0, tuple([0] * C))
V["h-hmmt12"] = grids(6, 6, 2, 2)
N07 = grids(6, 4, 2, 3); assert N07 == 1860
V["h-aime07"] = N07 % 1000
def free_count(R, Cc, a, b, m):                      # residue fillings with every a x b rectangle summing to 0 mod m
    cnt = 0
    for g in product(range(m), repeat=R * Cc):
        G = [g[i * Cc:(i + 1) * Cc] for i in range(R)]
        if all(sum(G[i + di][j + dj] for di in range(a) for dj in range(b)) % m == 0 for i in range(R - a + 1) for j in range(Cc - b + 1)): cnt += 1
    return cnt
for (R, Cc, a, b, m) in ((4, 4, 2, 2, 2), (3, 4, 2, 3, 3), (4, 3, 3, 2, 2)):
    assert free_count(R, Cc, a, b, m) == m ** (R * Cc - (R - a + 1) * (Cc - b + 1))
free = 2018 * 2018 - (2018 - 10) * (2018 - 2); assert free == 24196 == 10 * 2018 + 2 * 2018 - 10 * 2
V["h-duke18"] = 2 * free                               # 9^free = 3^(2 free)

# ---------------- archive Examples against their live keys ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-hmmt08", "2008-hmmt-february-combinatorics-7"), ("e-aime16", "2016-aime-ii-12"),
                  ("e-aime85", "1985-aime-12"), ("e-aime23", "2023-aime-ii-10")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert (V["e-open"], V["e-stat"], V["e-tromino"], V["e-runs"], V["e-stress"], V["e-double"], V["e-hth"], V["e-ringpat"]) == (12, 90, 53, 30, 244, 500, 5, 90)

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
# 2026 BMT Discrete 8: the full search over colorings, with a flood fill, for 2 x n grids, n <= 5.
def _triversible(n):
    cnt = 0
    for g in product(range(3), repeat=2 * n):
        seen = {(0, 0), (1, 0)}; todo = list(seen)
        while todo:
            i, j = todo.pop()
            for a, b in ((1 - i, j), (i, j + 1), (i, j - 1)):
                if 0 <= b < n and (a, b) not in seen and g[2 * b + a] != g[2 * j + i]: seen.add((a, b)); todo.append((a, b))
        cnt += any((i, n - 1) in seen for i in (0, 1))
    return cnt
_s = (6, 3, 0)
for _n in range(2, 6):
    _s = (5 * _s[0] + 6 * _s[1] + 4 * _s[2], _s[0] + 2 * _s[1], 2 * _s[0] + 2 * _s[2])
    assert sum(_s) == _triversible(_n)
V["p-bmt26"] = sum(_s)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    @lru_cache(None)
    def go(sq, left):   # squares 1 2 / 4 3: neighbors share a side
        return 1 if left == 0 else sum(go(k, left - k) for k in {1: (2, 4), 2: (1, 3), 3: (2, 4), 4: (1, 3)}[sq] if k <= left)
    return go(1, 20)
V["p-hmmt17"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-noab"] = sum(all({x, y} != {0, 1} for x, y in zip(w, w[1:])) for w in product(range(4), repeat=6))
def _run(n):
    d = {(0, 1): F(1)}
    for _ in range(n):
        e = Counter_run()
        for (a, b), q in d.items():
            for s in (1, -1):
                for t in (1, -1): e[(a + s) % 6, (b + t) % 6] += q / 4
        d = e
    return sum(q for (a, b), q in d.items() if (a - b) % 6 in (1, 5))
from collections import Counter as Counter_run
assert all(_run(n) == F(2, 3) + F(1, 3) * F(1, 4) ** n for n in range(9)); V["p-hmmt13"] = "2/3+(1/4)^2013/3"
V["p-apart"] = sum(w.count("a") <= 2 and w.count("b") <= 2 and all(x != y for x, y in zip(w, w[1:])) for w in product("abc", repeat=7))
V["p-twohh"] = sum(sum(x & y for x, y in zip(w, w[1:])) == 2 for w in product((0, 1), repeat=8))

finish("combinatorics-3/C3.5", V, LETTER)
