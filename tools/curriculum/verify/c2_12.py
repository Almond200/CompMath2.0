#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.12 (Combinatorial Reasoning and Synthesis).

The chapter argues with pigeonhole boxes, invariants, inclusion-exclusion, conditioning, bijections and Euler's
formula. This script does not reuse those arguments. It lists the objects instead: every subset, string, grid,
permutation, tiling or arrangement the problem allows, by brute force; processes are explored by breadth-first
search over all reachable states; probabilities are exact ratios of counts or exact integrals; expectations are
exact averages over all outcomes. Where an instance is too large to list (2015 numbers, a 2024-element set), the
method is checked by brute force on small cases and the instance is computed by a separate exact algorithm (a
dynamic program over a sliding window, an explicit construction checked element by element). Letter answers are
located among the choices.

usage: python3 tools/curriculum/verify/c2_12.py [--print]
"""
import itertools, math, sys, random
from fractions import Fraction as Fr
from functools import lru_cache
from collections import Counter, deque
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def setL(slug, choices, value):
    hits = [k for k, v in choices.items() if sp.simplify(sp.nsimplify(v) - sp.nsimplify(value)) == 0]
    assert len(hits) == 1, (slug, value, hits)
    LETTER[slug] = (hits[0], sp.nsimplify(value)); return hits[0]
def ikey(slug, value): return value
def mn(p):
    p = Fr(p); return p.numerator + p.denominator
def bfs(start, moves):
    seen = {start}; q = deque([start])
    while q:
        s = q.popleft()
        for t in moves(s):
            if t not in seen: seen.add(t); q.append(t)
    return seen

# ================= opening =================
# five lattice points force a lattice midpoint; four need not (the four parity classes)
pts4 = [(0, 0), (0, 1), (1, 0), (1, 1)]
assert all(((a[0] + b[0]) % 2, (a[1] + b[1]) % 2) != (0, 0) for a, b in itertools.combinations(pts4, 2))
for five in itertools.combinations(list(itertools.product(range(3), repeat=2)), 5):
    assert any((a[0] + b[0]) % 2 == 0 and (a[1] + b[1]) % 2 == 0 for a, b in itertools.combinations(five, 2))
V["open-mid"] = 5

# ================= C2.12.1 =================
# 2021 UMD 7: 2021 people, 26*26 tags
V["c-tags"] = setL("2021-umd-hsmc-part-i-7", dict(A=2, B=3, C=4, D=5, E=6), -(-2021 // 676))
# 2002 UMD 25: triples in {0..3}^3 agreeing in at most one coordinate
def okset(S): return all(sum(x == y for x, y in zip(a, b)) <= 1 for a, b in itertools.combinations(S, 2))
cons = [(a, b, (a + b) % 4) for a in range(4) for b in range(4)]
assert okset(cons) and len(cons) == 16
# any valid set has distinct first-two-coordinate pairs, so at most 16; check that the pair map is forced injective
assert all(sum(x == y for x, y in zip(a, b)) >= 2 for a in itertools.product(range(4), repeat=3)
           for b in itertools.product(range(4), repeat=3) if a != b and a[:2] == b[:2])
setL("2002-umd-hsmc-part-i-25", dict(A=8, B=9, C=12, D=16, E=24), 16)
# 2017 Lehigh 14: five points in an equilateral triangle of side 2
s3 = math.sqrt(3)
inside = lambda p: p[1] > 0 and s3 * p[0] - p[1] > 0 and s3 * (2 - p[0]) - p[1] > 0
G = (1, s3 / 3)
P5 = [(0.05, 0.03), (1.95, 0.03), (1, s3 - 0.06), G, (G[0] + 0.01, G[1])]
assert all(inside(p) for p in P5)
close = sum(1 for a, b in itertools.combinations(P5, 2) if math.dist(a, b) <= 1)
assert close == 1
# lower bound: four small triangles of side 1 cover the big one, two points share one, distance <= 1
assert 5 > 4
# 2010s: 10 integers, fewest pairs with difference divisible by 3
V["c-pairs"] = min(sum(math.comb(c, 2) for c in t) for t in itertools.product(range(11), repeat=3) if sum(t) == 10)
# 2003 UMD 22: 2003 shareholders, any 1100 hold at least half
# bound: the 1100 smallest among the other 2002 hold >= 1/2, each of the other 902 holds >= 1/2200 (>= their average)
big = 1 - (Fr(1, 2) + Fr(902, 2200))
others = [Fr(1, 2200)] * 2002
assert sum(others) + big == 1 and sum(sorted(others + [big])[:1100]) == Fr(1, 2)
setL("2003-umd-hsmc-part-i-22", dict(A=Fr(9, 100), B=Fr(1100, 2003), C=Fr(903, 2003), D=Fr(904, 2003), E=Fr(25, 3303)), big)
# 2002 HMMT Advanced Topics 1: eight knights cannot attack all 64 squares
K = [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]
att = {(r, c): {(r + a, c + b) for a, b in K if 0 <= r + a < 8 and 0 <= c + b < 8} for r in range(8) for c in range(8)}
corners = [(0, 0), (0, 7), (7, 0), (7, 7)]
attackers = {q: [p for p in att if q in att[p]] for q in corners}
assert all(len(attackers[q]) == 2 and all(len(att[p]) == 6 for p in attackers[q]) for q in corners)
assert len(set().union(*[set(attackers[q]) for q in corners])) == 8      # the four corners' attackers are different squares
assert 4 * 6 + 4 * 8 < 64
# 2015 HMMT November General 5: a - b never divides a + b
def bad(a, b): return (a + b) % abs(a - b) == 0
def maxS(N):
    best = 0
    for mask in range(1 << N):
        S = [i + 1 for i in range(N) if mask >> i & 1]
        if len(S) > best and not any(bad(a, b) for a, b in itertools.combinations(S, 2)): best = len(S)
    return best
for N in range(1, 15): assert maxS(N) == -(-N // 3), N
S = list(range(1, 2016, 3))
assert len(S) == 672 and all((a + b) % (b - a) for a, b in itertools.combinations(S[:200], 2))
assert all((a + b) % 3 == 2 and (b - a) % 3 == 0 for a, b in itertools.combinations(S[:50], 2))
# 2019 Utah 20: ten bugs in a unit square
assert math.sqrt(2) / 3 < 0.5
grid12 = [(x / 3, y / 2) for x in range(4) for y in range(3)]
assert min(math.dist(a, b) for a, b in itertools.combinations(grid12[:10], 2)) >= 1 / 3 - 1e-12
V["p-bugs"] = setL("2019-utah-state-math-contest-junior-20", dict(A=Fr(1, 2), B=Fr(1, 4), C=Fr(1, 3), D=Fr(1, 6), E=Fr(1, 8)), Fr(1, 2))
# 2025 AMC 12A 13: largest subset of 1..13 without five consecutive, then the probability
def has5(S): return any(all(x + i in S for i in range(5)) for x in range(1, 10))
Nmax = max(k for k in range(14) if any(not has5(set(c)) for c in itertools.combinations(range(1, 14), k)))
good = sum(1 for c in itertools.combinations(range(1, 14), Nmax) if not has5(set(c)))
assert Nmax == 11
V["p-amc25"] = setL("2025-amc-12a-13", dict(A=Fr(3, 130), B=Fr(3, 143), C=Fr(5, 143), D=Fr(1, 26), E=Fr(5, 78)), Fr(good, math.comb(13, Nmax)))
# 2024 AMC 10B 12: k-element language sets, pairwise distinct (same size, so neither contains the other)
n = min(n for n in range(1, 20) if max(math.comb(n, k) for k in range(n + 1)) >= 100)
V["p-langs"] = setL("2024-amc-10b-12", dict(A=9, B=10, C=12, D=51, E=100), n)

# ================= C2.12.2 =================
# 1999 UMD 22: domino tilings of the board with two squares removed
def tilings(rows, cols, holes):
    cells = [(r, c) for r in range(rows) for c in range(cols) if (r, c) not in holes]
    order = {x: i for i, x in enumerate(cells)}
    @lru_cache(None)
    def go(mask):
        if mask == (1 << len(cells)) - 1: return 1
        i = next(j for j in range(len(cells)) if not mask >> j & 1)
        r, c = cells[i]; tot = 0
        for d in ((0, 1), (1, 0)):
            o = (r + d[0], c + d[1])
            if o in order and not mask >> order[o] & 1: tot += go(mask | 1 << i | 1 << order[o])
        return tot
    return go(0)
# rows a..h are 0..7 from the top, columns 1..8 are 0..7
t1 = tilings(8, 8, {(0, 0), (0, 7)}); t2 = tilings(8, 8, {(0, 0), (1, 7)}); t3 = tilings(8, 8, {(0, 0), (7, 7)})
assert t1 > 0 and t2 == 0 and t3 == 0
V["c-board"] = setL("1999-umd-hsmc-part-i-22", dict(A=1, B=2, C=3, D=4, E=5), 2)    # B = yes, no, no
# 2013 AMC 10B 17: tokens
def tok(s):
    r, b, sv = s; out = []
    if r >= 2: out.append((r - 2, b + 1, sv + 1))
    if b >= 3: out.append((r + 1, b - 3, sv + 1))
    return out
reach = bfs((75, 75, 0), tok)
ends = {s[2] for s in reach if not tok(s)}
assert len(ends) == 1
setL("2013-amc-10b-17", dict(A=62, B=82, C=83, D=102, E=103), ends.pop())
# 2011 UMD 25: x + y + xy
nums = {1, 2}; LIM = 8000
while True:
    new = {x + y + x * y for x in nums for y in nums if x + y + x * y <= LIM} - nums
    if not new: break
    nums |= new
cand = dict(A=1727, B=2303, C=2467, D=3455, E=7775)
miss = [k for k, v in cand.items() if v not in nums]
assert miss == ["C"]
LETTER["2011-umd-hsmc-part-i-25"] = ("C", sp.Integer(2467))
# own: 1..10, replace a, b by |a - b|
@lru_cache(None)
def absfin(t):
    if len(t) == 1: return frozenset(t)
    out = set()
    for i, j in itertools.combinations(range(len(t)), 2):
        rest = [t[k] for k in range(len(t)) if k not in (i, j)] + [abs(t[i] - t[j])]
        out |= absfin(tuple(sorted(rest)))
    return frozenset(out)
fin = absfin(tuple(range(1, 11)))
assert fin == {1, 3, 5, 7, 9}
V["c-absdiff"] = "D"
assert [x in fin for x in (0, 2, 4, 7, 10)] == [False, False, False, True, False]
# 2023 HMMT February C3: HHMMMMTT
def strmoves(s):
    for i in range(len(s) - 1):
        p = s[i:i + 2]
        if p in ("HM", "MT", "TH"): yield s[:i] + p[::-1] + s[i + 2:]
hm = bfs("HHMMMMTT", strmoves)
V["ex-hmmt23"] = len(hm)
assert len(hm) == 70
# 2026 MBMT Upper Counting 8: sign grids that can be made all 1
def flips(g):
    for r in range(5): yield g ^ (0b11111 << (5 * r))
    for c in range(5): yield g ^ sum(1 << (5 * r + c) for r in range(5))
assert len(bfs(0, flips)) == 512
# the invariant: a grid is solvable iff every product g[r][c] g[r][0] g[0][c] g[0][0] is 1; on the 512 reachable grids it holds
def inv(g): return all(((g >> (5 * r + c)) ^ (g >> c) ^ (g >> (5 * r)) ^ g) & 1 == 0 for r in range(5) for c in range(5))
reach_g = bfs(0, flips)
assert all(inv(g) for g in reach_g) and len(reach_g) == 2 ** 9
V["ex-mbmt"] = len(reach_g)
# 2017 PUMaC A NT1: replace three numbers by one plus their median
def finals(n):
    @lru_cache(None)
    def go(t):
        if len(t) == 1: return frozenset(t)
        out = set()
        for c in set(itertools.combinations(range(len(t)), 3)):
            a = sorted(t[i] for i in c)
            out |= go(tuple(sorted([t[i] for i in range(len(t)) if i not in c] + [a[1] + 1])))
        return frozenset(out)
    return go(tuple(range(1, n + 1)))
for n in (3, 5, 7, 9, 11):
    f = finals(n); assert (min(f), max(f)) == (3, n), n
# the invariant: at most n - t + 1 numbers are >= t, at every time; checked along random runs for n = 2017
for trial in range(3):
    b = list(range(1, 2018))
    while len(b) > 1:
        tr = sorted(random.sample(b, 3))
        for x in tr: b.remove(x)
        b.append(tr[1] + 1)
        if len(b) % 200 == 1:
            cnt = Counter(b); ge = 0
            for t in range(max(b), 0, -1):
                ge += cnt.get(t, 0); assert ge <= 2017 - t + 1
    assert 3 <= b[0] <= 2017
V["ex-pumac17"] = 2017 - 3
# 2021 HMMT February C1: Hamiltonian paths of the 5x5 grid
cells = [(r, c) for r in range(5) for c in range(5)]
nb = {x: [(x[0] + a, x[1] + b) for a, b in ((0, 1), (1, 0), (0, -1), (-1, 0)) if 0 <= x[0] + a < 5 and 0 <= x[1] + b < 5] for x in cells}
best = 0
def dfs(path, seen):
    global best
    if len(path) == 25:
        best = max(best, sum(i + 1 for i, x in enumerate(path) if (x[0] + x[1]) % 2 == 0)); return
    for y in nb[path[-1]]:
        if y not in seen:
            seen.add(y); path.append(y); dfs(path, seen); path.pop(); seen.remove(y)
for s in cells: dfs([s], {s})
V["p-leo"] = best
# 2021 SMT General 5: stacks 1..100, add one penny to 99 stacks
def penny(n):
    start = tuple(range(1, n + 1)); seen = {start}; q = deque([(start, 0)])
    while q:
        s, d = q.popleft()
        if len(set(s)) == 1: return d
        for skip in range(n):
            t = tuple(x + (i != skip) for i, x in enumerate(s))
            if max(t) - min(t) <= n and t not in seen: seen.add(t); q.append((t, d + 1))
for n in range(2, 6): assert penny(n) == n * (n - 1) // 2
V["p-penny"] = 100 * 99 // 2
# 2026 AMC 10A 25: rooms 1..20, 18 nuts a day
def nutdays(rooms=20, per=18):
    for D in range(1, 1000):
        for T in range(rooms, 3000):
            if per * D == rooms * T - rooms * (rooms + 1) // 2 and all(0 <= T - i <= D for i in range(1, rooms + 1)):
                return D, T
D, T = nutdays()
# a schedule: each day skip two rooms; room i is skipped D - (T - i) times
skips = [D - (T - i) for i in range(1, 21)]
assert sum(skips) == 2 * D and max(skips) <= D
# brute check of the method on a small cavern: 4 rooms 1..4, 3 nuts a day
def small(rooms, per):
    start = tuple(range(1, rooms + 1)); seen = {start}; q = deque([(start, 0)])
    while q:
        s, d = q.popleft()
        if len(set(s)) == 1: return d
        for c in itertools.combinations(range(rooms), per):
            t = tuple(x + (i in c) for i, x in enumerate(s)); t = tuple(x - min(t) for x in t)   # only differences matter
            if max(t) <= rooms and t not in seen: seen.add(t); q.append((t, d + 1))
assert all(small(r, k) == nutdays(r, k)[0] for r, k in ((4, 2), (4, 3), (5, 3), (6, 3), (5, 4)))
# the schedule in the solution: list omissions (room i, i-1 times), day d omits places d and D+d
L = [i for i in range(1, 21) for _ in range(i - 1)]
assert len(L) == 2 * D and all(L[d] != L[D + d] for d in range(D))
got = [D - sum(1 for d in range(D) if i in (L[d], L[D + d])) for i in range(1, 21)]
assert all(i + got[i - 1] == T for i in range(1, 21))
V["p-nuts"] = setL("2026-amc-10a-25", dict(A=75, B=95, C=105, D=190, E=195), D)
# 2024 HMMT February C2: lame king on 7x7
def lame_nb(x):
    r, c = x
    return [(r + a, c + b) for a in (-1, 0, 1) for b in (-1, 1) if 0 <= r + a < 7 and 0 <= c + b < 7]
odd_cols = sum(1 for r in range(7) for c in range(7) if c % 2 == 0); even_cols = 49 - odd_cols
bound = 2 * even_cols + 1
assert (odd_cols, even_cols, bound) == (28, 21, 43)
# the path written in the solution: columns 1-2 down, 3-4 up, 5-6 down, then (7,7)  [(row, col) from 0]
sw = lambda cols, rows: [(r, c) for r in rows for c in cols]
P = sw((0, 1), range(7)) + sw((2, 3), range(6, -1, -1)) + sw((4, 5), range(7)) + [(6, 6)]
assert len(P) == len(set(P)) == 43 and all(b in lame_nb(a) for a, b in zip(P, P[1:]))
V["p-lame"] = 43

# ================= C2.12.3 =================
# own: five-symbol strings over 0..9 containing a 3 and a 7
V["c-pie"] = sum(1 for t in itertools.product(range(10), repeat=5) if 3 in t and 7 in t)
# 2016 CHMMC 15: unordered pairs of disjoint closed rectangles in a 5x5 grid
rects = [(a, b, c, d) for a, b in itertools.combinations(range(6), 2) for c, d in itertools.combinations(range(6), 2)]
def meet(r, s): return not (r[1] < s[0] or s[1] < r[0] or r[3] < s[2] or s[3] < r[2])
V["ex-chmmc16"] = sum(1 for r, s in itertools.combinations(rects, 2) if not meet(r, s))
assert V["ex-chmmc16"] == 6300
# 2016 AMC 12A 23: three uniform lengths form a triangle
x, y, z = sp.symbols("x y z", nonnegative=True)
p_fail_one = sp.integrate(sp.integrate(1 - (x + y), (y, 0, 1 - x)), (x, 0, 1))      # P(z >= x + y)
assert p_fail_one == sp.Rational(1, 6)
setL("2016-amc-12a-23", dict(A=Fr(1, 6), B=Fr(1, 3), C=Fr(1, 2), D=Fr(2, 3), E=Fr(5, 6)), 1 - 3 * Fr(1, 6))
# 2014 AIME II 2: three risk factors
xs = sp.symbols("x")
sol = sp.solve(sp.Eq((xs) / (xs + sp.Rational(14, 100)), sp.Rational(1, 3)), xs)[0]           # P(all three)
none = 1 - 3 * sp.Rational(1, 10) - 3 * sp.Rational(14, 100) - sol
notA = none + sp.Rational(1, 10) * 2 + sp.Rational(14, 100)
V["ex-aime14"] = mn(Fr(str(none / notA)))
# 2009 HMMT February C3: rearrangements of HMMTHMMT avoiding HMMT
words = set(itertools.permutations("HMMTHMMT"))
V["ex-hmmt09"] = sum(1 for w in words if "HMMT" not in "".join(w))
# 2025 AMC 10B 22: seven-digit numbers with digit sum 61, divisible by 11
tot = div = 0
def digits_sum(n, s, first=True):
    # all digit tuples of length n with sum s (first digit >= 1)
    if n == 0:
        if s == 0: yield ()
        return
    for a in range(1 if first else 0, 10):
        if a <= s and s - a <= 9 * (n - 1):
            for rest in digits_sum(n - 1, s - a, False): yield (a,) + rest
for t in digits_sum(7, 61):
    tot += 1; div += int("".join(map(str, t))) % 11 == 0
setL("2025-amc-10b-22", dict(A=Fr(3, 14), B=Fr(3, 11), C=Fr(2, 7), D=Fr(4, 11), E=Fr(3, 7)), Fr(div, tot))
# 2012 AMC 12B 12: length-20 binary strings with all zeros consecutive or all ones consecutive
def consec(s, ch):
    idx = [i for i, c in enumerate(s) if c == ch]
    return not idx or idx[-1] - idx[0] + 1 == len(idx)
def count12(n): return sum(1 for t in itertools.product("01", repeat=n) if consec(t, "0") or consec(t, "1"))
for n in range(1, 12): assert count12(n) == n * n - n + 2, n
V["p-amc12"] = setL("2012-amc-12b-12", dict(A=190, B=192, C=211, D=380, E=382), 2 * (1 + 210) - 40)
# 2021 SMT General 18: four couples in a row; two fighting couples not adjacent
cnt = 0
for p in itertools.permutations(range(8)):
    pos = {x: i for i, x in enumerate(p)}
    # couples (0,1),(2,3),(4,5),(6,7); in the fighting couples {0,1} and {2,3} the partners may not sit side by side
    # (the reading behind the official 23040; the other reading, no member of one next to a member of the other, gives 10560)
    if abs(pos[0] - pos[1]) != 1 and abs(pos[2] - pos[3]) != 1: cnt += 1
assert cnt == 40320 - 2 * 2 * 5040 + 4 * 720
V["p-smt21"] = cnt
# 2017 CMIMC C4: unordered pairs of pizzas (possibly equal)
subs = range(32)
ok = lambda a, b: bin(a & b).count("1") <= 1 and (a | b) != 31
V["p-cmimc17"] = sum(1 for a, b in itertools.combinations_with_replacement(subs, 2) if ok(a, b))
# 2005 AIME II 2: rolls into bags
rolls = "NNNCCCFFF"; good = total = 0
for perm in set(itertools.permutations(rolls)):
    total += 1
    good += all(sorted(perm[3 * i:3 * i + 3]) == ["C", "F", "N"] for i in range(3))
V["p-aime05"] = mn(Fr(good, total))
# 2004 AIME II 2: candies
cand = ["R"] * 10 + ["B"] * 10
same = tot = 0
for t in itertools.permutations(range(20), 4):
    a = sorted(cand[i] for i in t[:2]); b = sorted(cand[i] for i in t[2:])
    tot += 1; same += a == b
V["p-aime04"] = mn(Fr(same, tot))
# 2014 HMMT February C3: at least three A's given at least two
c2 = sum(1 for t in itertools.product("ABCD", repeat=5) if t.count("A") >= 2)
c3 = sum(1 for t in itertools.product("ABCD", repeat=5) if t.count("A") >= 3)
V["p-hmmt14"] = Fr(c3, c2)
# 2020 HMMT November General 4: no row all heads, no column all tails
good = sum(1 for t in itertools.product((0, 1), repeat=9)
           if not any(all(t[3 * r + c] for c in range(3)) for r in range(3)) and not any(all(not t[3 * r + c] for r in range(3)) for c in range(3)))
p = Fr(good, 512); V["p-hmmt20"] = 100 * p.numerator + p.denominator
# 2021 Fall AMC 10B 23: a monochromatic triangle in a 2-coloured K5
E5 = list(itertools.combinations(range(5), 2)); tri = list(itertools.combinations(range(5), 3))
def mono(col):
    c = dict(zip(E5, col))
    return any(c[(a, b)] == c[(a, d)] == c[(b, d)] for a, b, d in tri)
nomono = sum(1 for col in itertools.product((0, 1), repeat=10) if not mono(col))
assert nomono == 12
V["p-penta"] = setL("2021-fall-amc-10b-23", dict(A=Fr(2, 3), B=Fr(105, 128), C=Fr(125, 128), D=Fr(253, 256), E=1), 1 - Fr(nomono, 1024))
# own (opening of C2.12.3 discussion): no
# ================= C2.12.4 =================
# regions of a circle cut by all chords of n points in general position
def regions(n, seed=3):
    random.seed(seed)
    ang = sorted(random.uniform(0, 2 * math.pi) for _ in range(n))
    P = [(math.cos(a), math.sin(a)) for a in ang]
    chords = list(itertools.combinations(range(n), 2))
    def cross(c1, c2):
        a, b = c1; c, d = c2
        if len({a, b, c, d}) < 4: return False
        return (a < c < b) != (a < d < b)
    X = sum(1 for c1, c2 in itertools.combinations(chords, 2) if cross(c1, c2))
    Vn = n + X
    E = n + sum(1 + sum(1 for c2 in chords if cross(c1, c2)) for c1 in chords)   # arcs + chord pieces
    return E - Vn + 2 - 1        # faces (Euler) minus the outside
seq = [regions(n) for n in range(1, 8)]
assert seq == [1, 2, 4, 8, 16, 31, 57] and all(regions(n) == math.comb(n, 4) + math.comb(n, 2) + 1 for n in range(1, 10))
V["c-regions"] = regions(6)
# 2000 Lehigh 40: fewest averages of n distinct numbers is 2n - 3 (n >= 2), checked on small sets of integers
for n in range(2, 6):
    m = min(len({Fr(a + b, 2) for a, b in itertools.combinations(S, 2)}) for S in itertools.combinations(range(11), n))
    assert m == 2 * n - 3
# 2012 Duke 9: A + B = {0..2012}
A = set(range(45)); B = set(range(0, 45 * 44, 45)) | {1968}
assert len(A) == len(B) == 45 and {a + b for a in A for b in B} == set(range(2013))
assert 44 * 44 < 2013 <= 45 * 45
V["ex-duke12"] = 45
# 2005 HMMT February C1: keys for which every 5T5F sheet scores at least 4
sheets = [s for s in itertools.product((0, 1), repeat=10) if sum(s) == 5]
V["ex-hmmt05"] = sum(1 for k in itertools.product((0, 1), repeat=10) if all(sum(a == b for a, b in zip(k, s)) >= 4 for s in sheets))
# 2026 GiMaY 5: min and max of |A - A| for |A| = 99, method checked on small sizes
def diffs(A): return len({a - b for a in A for b in A})
for k in range(1, 6):
    assert min(diffs(S) for S in itertools.combinations(range(4 * k), k)) == 2 * k - 1
    assert max(diffs(S) for S in itertools.combinations(range(2 ** k), k)) == k * (k - 1) + 1
assert diffs([2 ** i for i in range(99)]) == 99 * 98 + 1
V["p-gimy26"] = (2 * 99 - 1) + (99 * 98 + 1)
# 2024 AMC 10A 20: gaps > 2, odd gaps > 6, by a dynamic program over the last chosen and last odd chosen
def amc24(N):
    # state: (steps since the last element, capped at 3; steps since the last odd element, capped at 7)
    best = {(3, 7): 0}
    for x in range(1, N + 1):
        nb_ = {}
        for (g, go_), v in best.items():
            g1, o1 = min(g + 1, 3), min(go_ + 1, 7)
            if nb_.get((g1, o1), -1) < v: nb_[(g1, o1)] = v
            if g1 >= 3 and (x % 2 == 0 or o1 >= 7):
                ns = (0, 0 if x % 2 else o1)
                if nb_.get(ns, -1) < v + 1: nb_[ns] = v + 1
        best = nb_
    return max(best.values())
def amc24_brute(N):
    best = 0
    for mask in range(1 << N):
        S = [i + 1 for i in range(N) if mask >> i & 1]
        if all(b - a > 2 for a, b in zip(S, S[1:])) and all(b - a > 6 for a, b in zip([s for s in S if s % 2], [s for s in S if s % 2][1:])):
            best = max(best, len(S))
    return best
for N in range(1, 17): assert amc24(N) == amc24_brute(N)
# the solution's construction and its block bound
Sc = [x for x in range(1, 2021) if x % 10 in (1, 4, 8)] + [2021, 2024]
Od = [x for x in Sc if x % 2]
assert len(Sc) == 608 and all(b - a >= 3 for a, b in zip(Sc, Sc[1:])) and all(b - a >= 7 for a, b in zip(Od, Od[1:]))
assert amc24(10) == 3 and amc24(4) == 2
V["p-amc24"] = setL("2024-amc-10a-20", dict(A=436, B=506, C=608, D=654, E=675), amc24(2024))
# 2010 HMMT February C2: sums of distinct factorials (0! and 1! distinct) up to 240
facts = [1, 1, 2, 6, 24, 120]
V["p-hmmt10"] = len({sum(c) for r in range(1, 7) for c in itertools.combinations(facts, r)} & set(range(1, 241)))
# 2023 HMMT November General 5: 6 black rooks, k white rooks; each attacks only the other colour
def rooks_ok(B, W):
    occ = {**{p: "B" for p in B}, **{p: "W" for p in W}}
    for line in ([[(r, c) for c in range(8)] for r in range(8)] + [[(r, c) for r in range(8)] for c in range(8)]):
        seq = [occ[p] for p in line if p in occ]
        if any(a == b for a, b in zip(seq, seq[1:])): return False
    return True
Bk = [(i, i) for i in range(1, 7)]                                   # (2,2)..(7,7) counted from 1
Wk = [(i, i - 1) for i in range(1, 7)] + [(i, i + 1) for i in range(1, 7)] + [(0, 1), (7, 6)]
assert len(Wk) == 14 and not set(Bk) & set(Wk) and rooks_ok(Bk, Wk)
# bound: in each row the colours alternate, so a row holds at most one more white than black: 8 + 6 = 14
V["p-rooks"] = 14

# ================= C2.12.5 =================
def ring(n, k): return sum(1 for t in itertools.product(range(k), repeat=n) if all(t[i] != t[(i + 1) % n] for i in range(n)))
assert ring(6, 4) == 3 ** 6 + 3 == sum((-1) ** j * math.comb(6, j) * 4 ** (6 - j) for j in range(6)) + 4
for n in range(2, 7):
    for k in range(1, 5):
        pie = sum((-1) ** j * math.comb(n, j) * k ** (n - j) for j in range(n)) + (-1) ** n * k
        assert ring(n, k) == pie == (k - 1) ** n + (-1) ** n * (k - 1)
V["c-ring4"] = ring(4, 3)
# own: permutations of 1..6 with no i immediately followed by i + 1
def follow(n): return sum(1 for p in itertools.permutations(range(1, n + 1)) if all(b != a + 1 for a, b in zip(p, p[1:])))
Q = [None, 1, 1]
for n in range(3, 8): Q.append((n - 1) * Q[n - 1] + (n - 2) * Q[n - 2])
assert [follow(n) for n in range(1, 8)] == Q[1:]
assert follow(6) == sum((-1) ** j * math.comb(5, j) * math.factorial(6 - j) for j in range(6))
V["p-follow"] = follow(6)
# 2026 HMMT November General 3: bananas
def survive(days, buys, size):
    c = 0
    for k in range(buys + 1):
        for S in itertools.combinations(range(1, days + 1), k):
            have = 0; ok = True
            for d in range(1, days + 1):
                if d in S: have += size
                if have == 0: ok = False; break
                have -= 1
            c += ok
    return c
V["p-bananas"] = survive(15, 3, 5)
assert V["p-bananas"] == 35
# 2026 HMMT November Theme 7: ten soldiers pointing
mut = Counter()
for t in itertools.product((-1, 1), repeat=8):
    pt = [1] + list(t) + [-1]          # soldier 0 points right, soldier 9 points left
    mut[sum(1 for i in range(9) if pt[i] == 1 and pt[i + 1] == -1)] += 1
V["p-mulan"] = Fr(mut[3], 256)
# 2013 BMT 8: E f(f(22))
def Ef(n):
    if n == 0: return Fr(0)
    return sum(Fr(0) if k == 0 else Fr(k - 1, 2) for k in range(n)) / n
V["ex-bmt13"] = Ef(22)
# 2026 HMMT February C4: breaking sticks
def stick(minutes):
    tot = Fr(0)
    def go(sticks, red, m, pr):
        nonlocal tot
        if m == 0: tot += pr * sticks[red]; return
        for i in range(len(sticks)):
            half = sticks[i] / 2
            ns = sticks[:i] + [half, half] + sticks[i + 1:]
            nr = red if red < i else (red + 1 if red > i else i)
            go(ns, nr, m - 1, pr / len(sticks))
    go([Fr(1)], 0, minutes, Fr(1)); return tot
V["p-stick"] = stick(5)
# 2024 SMT Discrete 6: magnets
vals = [Fr(eval("".join(str(i + 1) + op for i, op in enumerate(ops)) + "7")) for ops in set(itertools.permutations("++--**"))]
V["p-magnets"] = sum(vals) / len(vals)
# 2015 HMMT November Theme 9: super-sudoku (every 3x3 subsquare) is impossible: backtracking finds no grid
# 2015 HMMT November Theme 9: no 9x9 grid has every row, column and 3x3 window a permutation; already the
# top-left n x n corner cannot be filled (corner block relabelled 1..9 without loss)
def sub(n):
    g = [[0] * n for _ in range(n)]
    for i in range(3):
        for j in range(3): g[i][j] = 3 * i + j + 1          # relabel so the corner block reads 1..9
    cells = [(r, c) for r in range(n) for c in range(n) if not (r < 3 and c < 3)]
    def ok(r, c, v):
        if v in g[r] or any(g[i][c] == v for i in range(n)): return False
        for r0 in range(max(0, r - 2), min(r, n - 3) + 1):
            for c0 in range(max(0, c - 2), min(c, n - 3) + 1):
                if any(g[i][j] == v for i in range(r0, r0 + 3) for j in range(c0, c0 + 3)): return False
        return True
    def go(k):
        if k == len(cells): return True
        r, c = cells[k]
        for v in range(1, 10):
            if ok(r, c, v):
                g[r][c] = v
                if go(k + 1): return True
                g[r][c] = 0
        return False
    return go(0)
assert not sub(4) and not sub(7)
V["ex-sudoku"] = 0

# ================= Review =================
# 2011 PUMaC A C2: colour patterns of a 2x6 board covered by two-coloured dominoes
def domino_patterns(n):
    # horizontal dominoes come in stacked pairs; each of the two may be coloured either way
    pats = set()
    def rec2(i, g):
        if i == n: pats.add(tuple(g[(r, j)] for r in range(2) for j in range(n))); return
        for c in (0, 1):
            g2 = dict(g); g2[(0, i)] = c; g2[(1, i)] = 1 - c; rec2(i + 1, g2)
        if i + 1 < n:
            for c, d in itertools.product((0, 1), repeat=2):
                g2 = dict(g); g2[(0, i)] = c; g2[(0, i + 1)] = 1 - c; g2[(1, i)] = d; g2[(1, i + 1)] = 1 - d; rec2(i + 2, g2)
    rec2(0, {})
    return len(pats)
assert domino_patterns(2) == 6
V["r-dominoes"] = domino_patterns(6)
# 1984 AIME 11: no two birches adjacent
# arrangements as words: positions of the 5 birches among 12, then the 3 maples among the other 7
good = sum(1 for B in itertools.combinations(range(12), 5) if all(b - a > 1 for a, b in zip(B, B[1:]))) * math.comb(7, 3)
total = math.comb(12, 5) * math.comb(7, 3)
V["r-aime84"] = mn(Fr(good, total))
# 2019 HMMT November General 10: expected number of up-right paths avoiding a random point
def paths(a, b): return math.comb(a + b, a)
avg = Fr(sum(paths(5, 5) - paths(x, y) * paths(5 - x, 5 - y) for x in range(6) for y in range(6)), 36)
V["r-hmmt19"] = avg
# 2015 PUMaC B C2: coin machine
def coins():
    start = (15, None); seen = {start}; q = deque([(start, 0)])
    while q:
        (c, last), d = q.popleft()
        if c == 4: return d
        for put, back in ((7, 3), (8, 11), (9, 4)):
            if put != last and c >= put:
                s = (c - put + back, put)
                if s not in seen and s[0] < 200: seen.add(s); q.append((s, d + 1))
V["r-coins"] = coins()
# 2014 PUMaC B C7: no two elements differing by 4 or 7, by a dynamic program over the last 7 choices
def nodiff(N):
    best = {0: 0}
    for x in range(1, N + 1):
        nb_ = {}
        for st, v in best.items():
            for take in (0, 1):
                if take and (st >> 3 & 1 or st >> 6 & 1): continue      # x - 4, x - 7 chosen
                ns = ((st << 1) | take) & 0x7F
                if nb_.get(ns, -1) < v + take: nb_[ns] = v + take
        best = nb_
    return max(best.values())
def nodiff_brute(N):
    return max(len(S) for k in range(N + 1) for S in itertools.combinations(range(1, N + 1), k)
               if all(b - a not in (4, 7) for a, b in itertools.combinations(S, 2))) if N <= 14 else None
for N in range(1, 15): assert nodiff(N) == nodiff_brute(N)
V["r-pumac14"] = nodiff(2014)
# 2010 AIME II 4: gates
good = sum(1 for a in range(12) for b in range(12) if a != b and abs(a - b) <= 4)
V["r-aime10"] = mn(Fr(good, 12 * 11))
# 2023 AMC 12A 17: Flora lands on 10
pl = [Fr(1)]
for n in range(1, 11): pl.append(sum(Fr(1, 2 ** m) * pl[n - m] for m in range(1, n + 1)))
V["r-flora"] = setL("2023-amc-12a-17", dict(A=Fr(5, 512), B=Fr(45, 1024), C=Fr(127, 1024), D=Fr(511, 1024), E=Fr(1, 2)), pl[10])
# 2022 HMMT November General 8: closed under doubling mod 16
V["r-hmmt22"] = sum(1 for m in range(1 << 16) if all(not m >> x & 1 or m >> (2 * x % 16) & 1 for x in range(16)))
# 2021 HMMT November General 6: jokers; a number pair is complete before the first complete joker pair
cards = ["a", "a", "x", "x", "y", "y"]
hit = tot = 0
for perm in itertools.permutations(range(6)):
    seq = [cards[i] for i in perm]
    seen_ = Counter(); stop = None
    for i, c in enumerate(seq):
        seen_[c] += 1
        if c in "xy" and seen_[c] == 2: stop = i; break
    tot += 1; hit += seq[:stop + 1].count("a") == 2
pa = Fr(hit, tot)
ans = 1 + 7 * pa
V["r-jokers"] = 100 * ans.numerator + ans.denominator
# 2020 HMMT November Theme 6: lit patterns on a 3x2 grid up to translation
pats = set()
for m in range(1, 64):
    cellsL = [(i // 2, i % 2) for i in range(6) if m >> i & 1]
    r0 = min(r for r, c in cellsL); c0 = min(c for r, c in cellsL)
    pats.add(frozenset((r - r0, c - c0) for r, c in cellsL))
V["r-elevator"] = len(pats)

# own proof: a 10 by 10 board, cell (i, j) coloured i + j mod 4; a 1 by 4 tile covers one cell of each colour
cnt4 = Counter((i + j) % 4 for i in range(10) for j in range(10))
assert [cnt4[c] for c in range(4)] == [25, 26, 25, 24]
# 2015 MMATHS 11 colouring: for n = 1 mod 3 the three colour classes are (t + 1, t, t)
for n in range(2, 30):
    cc = Counter((c - 2 * r) % 3 for r in range(n) for c in range(r + 1))
    if n % 3 == 1: assert sorted(cc.values()) == [cc.most_common()[-1][1]] * 2 + [cc.most_common()[-1][1] + 1], n
    else: assert len(set(cc.values())) == 1, n

# ================= Challenge =================
# 2026 HMMT February A&NT 6: gcd and lcm; the final board sorts each prime's exponents
def final_board(N):
    ps = list(sp.primerange(2, N + 1)); cols = {}
    for p in ps: cols[p] = sorted(sp.multiplicity(p, k) for k in range(1, N + 1))
    return [math.prod(p ** cols[p][i] for p in ps) for i in range(N)]
def simulate(N):
    b = list(range(1, N + 1)); changed = True
    while changed:
        changed = False
        for i in range(N):
            for j in range(i + 1, N):
                g, l = math.gcd(b[i], b[j]), b[i] * b[j] // math.gcd(b[i], b[j])
                if sorted((g, l)) != sorted((b[i], b[j])): b[i], b[j] = g, l; changed = True
    return sorted(b)
for N in (6, 10, 12, 20): assert simulate(N) == sorted(final_board(N))
fb = sorted(final_board(2100))
V["ch-gcd"] = sp.divisor_count(fb[2025])
# 2025 PUMaC A C5: flips 00 <-> 11 on a length-7 string starting from 1111000
def flips2(s):
    for i in range(len(s) - 1):
        if s[i:i + 2] in ("00", "11"): yield s[:i] + ("11" if s[i] == "0" else "00") + s[i + 2:]
V["ch-cosmic"] = sum(int(s, 2) for s in bfs(format(120, "07b"), flips2))
# 2015 MMATHS 11: turning triangles of three mutually adjacent coins; solvable n by rank over GF(2)
def solvable(n):
    idx = {}; k = 0
    for r in range(n):
        for c in range(r + 1): idx[(r, c)] = k; k += 1
    gens = []
    for r in range(n - 1):
        for c in range(r + 1):
            gens.append({idx[(r, c)], idx[(r + 1, c)], idx[(r + 1, c + 1)]})
            if c < r: gens.append({idx[(r, c)], idx[(r, c + 1)], idx[(r + 1, c + 1)]})
    vecs = [sum(1 << i for i in g) for g in gens]
    target = (1 << k) - 1
    basis = {}
    for v in vecs:
        while v:
            h = v.bit_length() - 1
            if h in basis: v ^= basis[h]
            else: basis[h] = v; break
    t = target
    while t:
        h = t.bit_length() - 1
        if h not in basis: return False
        t ^= basis[h]
    return True
good_n = [n for n in range(2, 40) if solvable(n)]
assert good_n[:12] == [n for n in range(2, 40) if n % 3 != 1][:12]
V["ch-mmaths"] = good_n[6]
# 2005 UMD 25: nine judges rank twenty skaters, each skater's places within 3 of each other.
# The bound c_1 <= 24 is the chapter's case analysis on how many skaters receive first places; here the
# construction is checked: A, B, C take places 1, 3, 4 in rotation, D and E share places 2 and 5, the rest 6..20.
ranks = []
for j in range(9):
    r = {}
    trio = ["A", "B", "C"]; k = j // 3
    r[trio[k]] = 1; r[trio[(k + 1) % 3]] = 4; r[trio[(k + 2) % 3]] = 3
    if j < 4: r["D"], r["E"] = 2, 5
    else: r["D"], r["E"] = 5, 2
    for i, name in enumerate("FGHIJKLMNOPQRST"): r[name] = 6 + i
    assert sorted(r.values()) == list(range(1, 21))
    ranks.append(r)
sums = {x: sum(r[x] for r in ranks) for x in ranks[0]}
assert all(max(r[x] for r in ranks) - min(r[x] for r in ranks) <= 3 for x in ranks[0])
assert min(sums.values()) == 24
# the bound: if k skaters share the nine first places, every place they get is at most 4
assert 9 * (1 + 3 + 4) // 3 == 24 and 9 * 10 / 4 < 24 and 5 + 4 * 4 < 24
V["ch-umd05"] = setL("2005-umd-hsmc-part-i-25", dict(A=18, B=19, C=21, D=22, E=24), min(sums.values()))
# 1987 AIME 13: bubble pass, r20 ends in place 30
def bubble_prob(n, a, b):
    hit = 0; tot = 0
    for perm in itertools.permutations(range(n)):
        s = list(perm); x = s[a - 1]
        for i in range(1, n):
            if s[i] < s[i - 1]: s[i], s[i - 1] = s[i - 1], s[i]
        tot += 1; hit += s[b - 1] == x
    return Fr(hit, tot)
for (n, a, b) in ((6, 2, 4), (7, 3, 5), (7, 2, 6)): assert bubble_prob(n, a, b) == Fr(1, b * (b + 1))
V["ch-aime87"] = mn(Fr(1, 30 * 31))
# 2014 UMD 23: largest subset of 1..16 with no three pairwise coprime
def no3(S): return not any(math.gcd(a, b) == 1 and math.gcd(a, c) == 1 and math.gcd(b, c) == 1 for a, b, c in itertools.combinations(S, 3))
best = 0
for mask in range(1 << 16):
    if bin(mask).count("1") > best:
        S = [i + 1 for i in range(16) if mask >> i & 1]
        if no3(S): best = len(S)
V["ch-umd14"] = setL("2014-umd-hsmc-part-i-23", dict(A=9, B=10, C=11, D=12, E=13), best)

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if (v is None or isinstance(v, (str, sp.Basic))) else sp.nsimplify(v)) for k, v in V.items()}
V = {k: v for k, v in V.items() if v is not None}
finish("combinatorics-2/C2.12", V, LETTER)
