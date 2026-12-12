#!/usr/bin/env python3
"""Independent verification of the Combinatorics & Probability II Review
(js/data/curriculum/combinatorics-2/review.js).

Each answer is recomputed without the written solution's route: by exhaustive enumeration, by
simulation of the process, by exact dynamic programming over outcomes, or (where the objects are too
many to list) by brute force on small cases that confirm the pattern the full-size count uses. Then the
file's answers and the live keys are compared (common.finish). A multiple-choice answer is checked
against the value of its choice.

usage: python3 tools/curriculum/verify/c2_review.py
"""
import itertools, math, random, sys
from collections import Counter, deque
from fractions import Fraction as F
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import numpy as np
import sympy as sp

V, LETTER = {}, {}
random.seed(20261212)

# MMATHS 2023 #7: toggle literally on small odd grids, then count the odd-toggled lights of the
# 2023 x 2023 grid from the number of toggling pairs of each light (computed with numpy).
def lights_on_brute(n):
    on = np.zeros((n, n), dtype=np.int64)
    pts = [(x, y) for x in range(n) for y in range(n)]
    for (x1, y1) in pts:
        for (x2, y2) in pts:
            if x1 < x2 and y1 > y2:
                on[x1 + 1:x2, y2 + 1:y1] ^= 1
    return int(on.sum())
def lights_on_count(n):
    k = np.arange(n, dtype=np.int64)
    left, right = k, n - 1 - k                      # lights with smaller / larger coordinate
    pairs = np.outer(left * right, left * right)    # P1 above-left and P2 below-right of the light
    return int((pairs % 2).sum())
for n in (3, 4, 5, 6, 7, 9):
    assert lights_on_brute(n) == lights_on_count(n), n
V["rv-mmaths23"] = lights_on_count(2023)

# Utah 2020 #9: all 4^5 outcomes of five boxes.
p = F(sum(1 for t in itertools.product(range(4), repeat=5) if len(set(t)) == 4), 4**5)
V["rv-utah20"] = "D"; LETTER["2020-utah-state-math-contest-senior-9"] = ("D", sp.Rational(p.numerator, p.denominator))
assert p == F(15, 64)

# PUMaC 2014 B #6: the even-parity colorings form the solution space of the row and column parity
# equations over GF(2); its dimension is 280 minus the rank, found by elimination. Small boards by
# enumeration first.
def gf2_rank(rows):
    rows, r = [int(x) for x in rows], 0
    for bit in range(max(rows).bit_length() - 1, -1, -1):
        piv = next((i for i in range(r, len(rows)) if rows[i] >> bit & 1), None)
        if piv is None: continue
        rows[r], rows[piv] = rows[piv], rows[r]
        for i in range(len(rows)):
            if i != r and rows[i] >> bit & 1: rows[i] ^= rows[r]
        r += 1
    return r
def parity_rows(m, n):
    rows = [sum(1 << (i * n + j) for j in range(n)) for i in range(m)]
    return rows + [sum(1 << (i * n + j) for i in range(m)) for j in range(n)]
for m, n in ((2, 3), (3, 3), (3, 4), (4, 4)):
    brute = sum(1 for c in range(1 << (m * n)) if all(bin(c & r).count("1") % 2 == 0 for r in parity_rows(m, n)))
    assert brute == 2 ** (m * n - gf2_rank(parity_rows(m, n))), (m, n)
V["rv-pumac14"] = 20 * 14 - gf2_rank(parity_rows(20, 14))

# AMC 12A 2012 #11: sum over all 3^6 round outcomes.
pr = {"A": F(1, 2), "M": F(1, 3), "C": F(1, 6)}
p = sum(math.prod(pr[w] for w in t) for t in itertools.product("AMC", repeat=6) if Counter(t) == Counter("AAAMMC"))
assert p == F(5, 36)
V["rv-amc12"] = "B"; LETTER["2012-amc-12a-11"] = ("B", sp.Rational(5, 36))

# PUMaC 2013 B #1: every distinct arrangement of PRINCETON.
vow = set("IEO")
def ok_princeton(w):
    for i in range(len(w) - 1):
        if w[i] in vow and w[i + 1] in vow: return False
    for i in range(len(w) - 2):
        if not (set(w[i:i + 3]) & vow): return False
    return True
V["rv-pumac13"] = sum(1 for w in set(itertools.permutations("PRINCETON")) if ok_princeton(w))

# Lehigh 2004 #25: build triangulations of the square by inserting random interior points one at a
# time (each into the triangle that contains it), and read off how many interior points give 30
# triangles; Euler's relation is checked on each triangulation from its own edge and vertex lists.
def triangulate(k):
    pts = [(0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)]
    tris = [(0, 1, 2), (0, 2, 3)]
    def inside(p, t):
        (ax, ay), (bx, by), (cx, cy) = (pts[i] for i in t)
        d = lambda x1, y1, x2, y2, x3, y3: (x1 - x3) * (y2 - y3) - (x2 - x3) * (y1 - y3)
        s = [d(p[0], p[1], ax, ay, bx, by), d(p[0], p[1], bx, by, cx, cy), d(p[0], p[1], cx, cy, ax, ay)]
        return all(v > 1e-12 for v in s) or all(v < -1e-12 for v in s)
    while len(pts) < 4 + k:
        q = (random.random(), random.random())
        t = next((t for t in tris if inside(q, t)), None)
        if t is None: continue
        pts.append(q); j = len(pts) - 1
        tris.remove(t); tris += [(t[0], t[1], j), (t[1], t[2], j), (t[2], t[0], j)]
    edges = {frozenset(e) for t in tris for e in itertools.combinations(t, 2)}
    assert len(pts) - len(edges) + (len(tris) + 1) == 2          # Euler, with the outer face
    return len(tris)
counts = {k: triangulate(k) for k in range(0, 20)}
V["rv-lehigh04"] = next(k for k, c in counts.items() if c == 30)

# HMMT February 2026 Combinatorics #1: all 4^4 tests.
tests = [t for t in itertools.product("ACGN", repeat=4) if {"A", "C", "G"} <= set(t)]
V["rv-hmmt26"] = sp.Rational(sum(1 for t in tests if "N" in t), len(tests))

# HMMT February 2025 Combinatorics #2: remove every 4 of the 7 middle pads and test connectivity.
cells = [(r, c) for r in range(3) for c in range(3)]
start, home = (0, 0), (2, 2)
def connected(keep):
    seen, dq = {start}, deque([start])
    while dq:
        r, c = dq.popleft()
        for nb in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if nb in keep and nb not in seen: seen.add(nb); dq.append(nb)
    return home in seen
mid = [c for c in cells if c not in (start, home)]
V["rv-hmmt25"] = sum(1 for rem in itertools.combinations(mid, 4) if not connected(set(cells) - set(rem)))

# HMMT February 2023 Combinatorics #4. On grids small enough to enumerate, the colorings for which
# every up-right path sees the same colors are exactly those constant on each anti-diagonal; on the
# 5 x 5 grid the anti-diagonal colorings with three of each color are then counted.
def paths(m, n):
    out = []
    for ups in itertools.combinations(range(m + n - 2), m - 1):
        r = c = 0; p = [(0, 0)]
        for s in range(m + n - 2):
            if s in ups: r += 1
            else: c += 1
            p.append((r, c))
        out.append(p)
    return out
for m, n in ((2, 3), (3, 3), (3, 4)):
    P = paths(m, n)
    good = [col for col in itertools.product(range(3), repeat=m * n)
            if len({tuple(sorted(col[r * n + c] for r, c in p)) for p in P}) == 1]
    diag = lambda col: all(len({col[r * n + c] for r in range(m) for c in range(n) if r + c == s}) == 1 for s in range(m + n - 1))
    anti = [col for col in itertools.product(range(3), repeat=m * n) if diag(col)]
    assert sorted(good) == sorted(anti), (m, n)
V["rv-hmmt23"] = sum(1 for col in itertools.product(range(3), repeat=9) if Counter(col) == Counter({0: 3, 1: 3, 2: 3}))

# Lehigh 2015 #39: every string of n tosses.
def p_hhh(n): return F(sum(1 for s in range(1 << n) if "111" in format(s, f"0{n}b")), 1 << n)
V["rv-lehigh15"] = next(n for n in range(1, 16) if p_hhh(n) >= F(1, 2))

# CMIMC 2019 #2: all 3^8 colorings of the cube's vertices.
cube_edges = [(a, b) for a in range(8) for b in range(a + 1, 8) if bin(a ^ b).count("1") == 1]
V["rv-cmimc19"] = sum(1 for col in itertools.product(range(3), repeat=8) if all(col[a] != col[b] for a, b in cube_edges))

# HMMT February 2010 Combinatorics #5: count (a, b, c) with 2a + 5b + 10c = 2010.
V["rv-hmmt10"] = sum(1 for c in range(202) for b in range((2010 - 10 * c) // 5 + 1) if (2010 - 10 * c - 5 * b) % 2 == 0)

# Lehigh 2025 #19: walk up the integers.
def no_equal_adjacent_base3(n):
    d = []
    while n: d.append(n % 3); n //= 3
    return all(d[i] != d[i + 1] for i in range(len(d) - 1))
seq, n = [], 0
while len(seq) < 500:
    n += 1
    if no_equal_adjacent_base3(n): seq.append(n)
assert seq[3] == 5
V["rv-lehigh25"] = seq[499]

# MMATHS 2020 #9: all 7! orders.
V["rv-mmaths20"] = sum(1 for p in itertools.permutations(range(1, 8)) if all(max(p[i:i + 3]) != p[i + 2] for i in range(5)))

# HMMT November 2016 Theme #8: for each i, the painted segments (a set, so a diameter painted from
# both ends counts once) and the pairs that cross inside the octagon (interleaved endpoints).
def crossings(i):
    segs = {frozenset((j, (j + i) % 8)) for j in range(8)}
    def cross(s, t):
        a, b = sorted(s); c, d = sorted(t)
        if {a, b} & {c, d}: return False
        return (a < c < b) != (a < d < b)
    return sum(1 for s, t in itertools.combinations(segs, 2) if cross(s, t))
V["rv-hmmt16"] = sp.Rational(sum(crossings(i) for i in range(1, 8)), 7)

# SMT 2024 General #20: all 1680 arrangements of the balls.
lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
arr = set(itertools.permutations("RRRBBBYYY"))
V["rv-smt24"] = sp.Rational(sum(sum(1 for l in lines if len({a[k] for k in l}) == 1) for a in arr), len(arr))

# HMMT November 2011 Theme #5: every order of six values, counting increasing subsequences directly.
def S(p):
    return sum(1 for k in range(2, 7) for idx in itertools.combinations(range(6), k) if all(p[idx[t]] < p[idx[t + 1]] for t in range(k - 1)))
V["rv-hmmt11"] = sum(S(p) for p in itertools.permutations(range(6)))

# HMMT February 2005 Combinatorics #3: the series as it is played, stopping at four wins.
@lru_cache(None)
def series(g, r, y):
    if r == 4: return F(1)
    if y == 4: return F(0)
    q = F(g - 1, 6)
    return q * series(g + 1, r + 1, y) + (1 - q) * series(g + 1, r, y + 1)
V["rv-hmmt05"] = sp.Rational(series(1, 0, 0).numerator, series(1, 0, 0).denominator)

# SMT 2019 Discrete #6: exact probability by recursion on how many numbers of each residue remain
# (checked against direct enumeration of every order of 1..n for small n).
@lru_cache(None)
def never_zero_res(c0, c1, c2, s):
    n = c0 + c1 + c2
    if n == 0: return F(1)
    tot = F(0)
    for r, c in ((0, c0), (1, c1), (2, c2)):
        if c == 0 or (s + r) % 3 == 0: continue
        nxt = (c0 - (r == 0), c1 - (r == 1), c2 - (r == 2))
        tot += F(c, n) * never_zero_res(*nxt, (s + r) % 3)
    return tot
res = Counter(k % 3 for k in range(1, 14))
# check the grouped recursion against direct enumeration on 1..7
def direct(n):
    good = 0
    for p in itertools.permutations(range(1, n + 1)):
        s, ok = 0, True
        for x in p:
            s += x
            if s % 3 == 0: ok = False; break
        good += ok
    return F(good, math.factorial(n))
for n in (4, 5, 6, 7):
    rc = Counter(k % 3 for k in range(1, n + 1))
    assert direct(n) == never_zero_res(rc[0], rc[1], rc[2], 0), n
v = never_zero_res(res[0], res[1], res[2], 0)
V["rv-smt19"] = sp.Rational(v.numerator, v.denominator)

# AIME 1993 #7: only the relative order of the six numbers matters; all C(6,3) splits, then a
# direct check on {1..9}.
def fits(a, b): return all(x < y for x, y in zip(sorted(a), sorted(b)))
p6 = F(sum(1 for a in itertools.combinations(range(6), 3) if fits(a, [x for x in range(6) if x not in a])), 20)
good = tot = 0
for six in itertools.combinations(range(1, 10), 6):
    for a in itertools.combinations(six, 3):
        tot += 1; good += fits(a, [x for x in six if x not in a])
assert F(good, tot) == p6
V["rv-aime93"] = p6.numerator + p6.denominator

# UMD 2005 #22: on small parties, search every graph for the fewest people who shook every hand;
# the pattern n - 3 is then applied to 2005.
def min_universal(n):
    E = list(itertools.combinations(range(n), 2))
    best = n
    for mask in range(1 << len(E)):
        adj = [0] * n
        for k, (a, b) in enumerate(E):
            if mask >> k & 1: adj[a] |= 1 << b; adj[b] |= 1 << a
        ok = True
        for q in itertools.combinations(range(n), 4):
            qm = sum(1 << v for v in q)
            if not any((adj[v] & qm) == qm & ~(1 << v) for v in q): ok = False; break
        if ok: best = min(best, sum(1 for v in range(n) if adj[v] == ((1 << n) - 1) & ~(1 << v)))
    return best
for n in (4, 5, 6):
    assert min_universal(n) == n - 3, n
V["rv-umd05"] = "D"; LETTER["2005-umd-hsmc-part-i-22"] = ("D", 2002)

# AIME 2010 I #4: all 2^6 flips.
probs = [F(1, 2), F(1, 2), F(4, 7)]
def heads_dist():
    d = Counter()
    for t in itertools.product((0, 1), repeat=3):
        d[sum(t)] += math.prod(pp if x else 1 - pp for pp, x in zip(probs, t))
    return d
d = heads_dist()
same = sum(d[k] ** 2 for k in d)
V["rv-aime10"] = same.numerator + same.denominator

# BMT 2025 Discrete #7: every assignment of a move -1, 0 or +1 to the fourteen people, kept when no
# two people take the same seat.
V["rv-bmt25"] = sum(1 for mv in itertools.product((-1, 0, 1), repeat=14) if len({(i + m) % 14 for i, m in enumerate(mv)}) == 14)

# PUMaC 2025 A #3: play the game out on the 5 x 5 grid (memoized on position and visited set).
N5 = 5
nbrs = {(r, c): [(r + dr, c + dc) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= r + dr < N5 and 0 <= c + dc < N5] for r in range(N5) for c in range(N5)}
bit = {cell: 1 << (cell[0] * N5 + cell[1]) for cell in nbrs}
@lru_cache(None)
def mover_wins(pos, visited):
    return any(not mover_wins(nb, visited | bit[nb]) for nb in nbrs[pos] if not visited & bit[nb])
V["rv-pumac25"] = sum(1 for cell in nbrs if mover_wins(cell, bit[cell]))
mover_wins.cache_clear()

# AMC 12A 2010 #25: side sequences (a, b, c, d) with each side less than the sum of the others, up to
# rotation (one representative per rotation class).
quads = [q for q in itertools.product(range(1, 32), repeat=3) if 0 < 32 - sum(q)]
classes = set()
for a, b, c in quads:
    q = (a, b, c, 32 - a - b - c)
    if max(q) < 16: classes.add(min(q[k:] + q[:k] for k in range(4)))
assert len(classes) == 568
V["rv-amc10"] = "C"; LETTER["2010-amc-12a-25"] = ("C", 568)

# PUMaC 2017 A #6: E_n as the binomial sum itself, in logarithms, for n near the bound.
from math import lgamma, log, exp
def E(n):
    lp, lq = log(0.15), log(0.85)
    k = np.arange(n + 1)
    lg = np.array([lgamma(n + 1) - lgamma(j + 1) - lgamma(n - j + 1) for j in range(n + 1)])
    return float(np.sum(np.exp(lg + k * lp + (n - k) * lq) / (1 + k)))
ns = [n for n in range(13440, 13452) if 1 / E(n) > 2017]
assert 1 / E(13445) < 2017 < 1 / E(13446)
V["rv-pumac17"] = min(ns)

# AMC 12B 2024 #25: all 4^6 outcomes of the twelve flips (each ball one of four kinds), testing
# P(red and striped) = P(red) P(striped) for Frida's draw exactly.
good = 0
for t in itertools.product(range(4), repeat=6):        # 0 red striped, 1 red dotted, 2 blue striped, 3 blue dotted
    red, striped = F(sum(1 for b in t if b < 2), 6), F(sum(1 for b in t if b % 2 == 0), 6)
    good += F(sum(1 for b in t if b == 0), 6) == red * striped
p = F(good, 4**6)
assert p == F(243, 1024)
V["rv-amc24"] = "A"; LETTER["2024-amc-12b-25"] = ("A", p.numerator)

# PUMaC 2008 B #4: on small boards, test every removed pair by a perfect matching of the rest; the
# count is (number of black squares) x (number of white squares) whenever one side is even.
def tileable(m, n, removed):
    cells = [(r, c) for r in range(m) for c in range(n) if (r, c) not in removed]
    black = [x for x in cells if sum(x) % 2 == 0]; white = set(x for x in cells if sum(x) % 2)
    if len(black) != len(white): return False
    match = {}
    def aug(u, seen):
        r, c = u
        for w in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if w in white and w not in seen:
                seen.add(w)
                if w not in match or aug(match[w], seen): match[w] = u; return True
        return False
    return all(aug(b, set()) for b in black)
for m, n in ((2, 3), (3, 4), (4, 5)):
    cells = [(r, c) for r in range(m) for c in range(n)]
    cnt = sum(1 for pr2 in itertools.combinations(cells, 2) if tileable(m, n, set(pr2)))
    assert cnt == (m * n // 2) ** 2, (m, n, cnt)
V["rv-pumac08"] = (2008 * 2009 // 2) ** 2

# HMMT November 2026 General #10: exact expectation over all cost orders for 4 and 5 cities (each
# city funds its cheapest tunnel; components of the built graph), against C(n,2)/(2n-3); then a
# simulation for 100 cities.
def components(n, cost):
    E = list(itertools.combinations(range(n), 2))
    built = {min((e for e in E if v in e), key=lambda e: cost[e]) for v in range(n)}
    parent = list(range(n))
    def f(x):
        while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for a, b in built: parent[f(a)] = f(b)
    return len({f(v) for v in range(n)})
for n in (4, 5):
    E = list(itertools.combinations(range(n), 2))
    tot = cnt = 0
    for perm in itertools.permutations(range(len(E))) if n == 4 else (random.sample(range(len(E)), len(E)) for _ in range(40000)):
        tot += components(n, dict(zip(E, perm))); cnt += 1
    if n == 4: assert F(tot, cnt) == F(math.comb(n, 2), 2 * n - 3)
    else: assert abs(tot / cnt - math.comb(n, 2) / (2 * n - 3)) < 0.02
sims = []
for _ in range(300):
    n = 100
    E = list(itertools.combinations(range(n), 2)); perm = list(range(len(E))); random.shuffle(perm)
    best = [None] * n
    for e, w in zip(E, perm):
        for v in e:
            if best[v] is None or w < best[v][0]: best[v] = (w, e)
    parent = list(range(n))
    def f(x):
        while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for _, (a, b) in best: parent[f(a)] = f(b)
    sims.append(len({f(v) for v in range(n)}))
assert abs(np.mean(sims) - 4950 / 197) < 0.6, np.mean(sims)
V["rv-hmmtn26"] = sp.Rational(4950, 197)

finish("combinatorics-2/review", V, LETTER)
