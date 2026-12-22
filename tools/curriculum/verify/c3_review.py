#!/usr/bin/env python3
"""Independent verification of the Combinatorics & Probability III Review
(js/data/curriculum/combinatorics-3/review.js). Each answer is recomputed by exhaustive enumeration, an
exact recursion over outcomes or states, or brute force on small cases that confirms a formula used at
full size; none follows the route its solution takes. common.finish then compares the file's answers and
the live answer keys.

usage: python3 tools/curriculum/verify/c3_review.py
"""
import itertools, math, sys
from fractions import Fraction as F
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V = {}

# rv-hmmt04: the three positions of the queen, as a Markov chain, raised to the 2004th power exactly.
# States L, C, R (the queen's place). From C the queen moves to L or R; from L (or R) the dealer picks the
# queen's edge with probability 1/2, bringing it back to the center.
T = sp.Matrix([[sp.Rational(1, 2), sp.Rational(1, 2), 0], [sp.Rational(1, 2), 0, sp.Rational(1, 2)], [0, sp.Rational(1, 2), sp.Rational(1, 2)]])
v = sp.Matrix([[0, 1, 0]]) * T**2004
V["rv-hmmt04"] = sp.Rational(v[1])
assert V["rv-hmmt04"] == sp.Rational(1, 3) + sp.Rational(1, 3 * 2**2003)

# rv-cmimc18a: exact expectation over the shuffled deck, card by card (4 aces, 2 jokers, 48 others).
@lru_cache(None)
def pile(a, j, o, size):
    tot = a + j + o
    r = F(0)
    if a: r += F(a, tot) * (size + 1)
    if j: r += F(j, tot) * pile(a, j - 1, o, 0)
    if o: r += F(o, tot) * pile(a, j, o - 1, size + 1)
    return r
V["rv-cmimc18a"] = pile(4, 2, 48, 0)

# rv-cmimc16: every placement of the 13 slips (5 Shen, 4 Ling, 4 Ru).
win = tot = 0
for s in itertools.combinations(range(13), 5):
    rest = [i for i in range(13) if i not in s]
    for l in itertools.combinations(rest, 4):
        r = [i for i in rest if i not in l]
        tot += 1
        win += s[3] < l[3] and s[3] < r[3]
p = F(win, tot); V["rv-cmimc16"] = p.numerator + p.denominator

# rv-smt20: paths point by point.
@lru_cache(None)
def joey(x, y):
    if (x, y) == (0, 0): return 1
    if x < 0 or y < 0 or (x + y) % 3 == 0: return 0
    return joey(x - 1, y) + joey(x, y - 1) + joey(x - 1, y - 1)
V["rv-smt20"] = joey(20, 20)

# rv-ballot: every order of 6 votes for A and 4 for B.
strict = weak = 0
for pos in itertools.combinations(range(10), 4):
    lead, ok_s, ok_w = 0, True, True
    for i in range(10):
        lead += -1 if i in pos else 1
        ok_s &= lead > 0; ok_w &= lead >= 0
    strict += ok_s; weak += ok_w
V["rv-ballot"] = F(strict, weak)

# rv-hmmt08: every sequence of 8 subsets of {1,2}.
subsets = [frozenset(), frozenset({1}), frozenset({2}), frozenset({1, 2})]
V["rv-hmmt08"] = sum(1 for A in itertools.product(subsets, repeat=8)
                     if all(A[n - 1] <= A[m - 1] for m in range(1, 9) for n in range(1, 9) if n % m == 0))

# rv-pumac17: first check on a 4 x 4 board, by brute force over all placements of 8 rooks, that
# "each rook attacks exactly two" forces two rooks in every row and column; then count the 8 x 8
# boards with two in every row and column row by row (by the remaining column capacities).
def two_each(n):
    cells = [(i, j) for i in range(n) for j in range(n)]
    good = forced = 0
    for S in itertools.combinations(cells, 2 * n):
        rows = [sum(1 for c in S if c[0] == i) for i in range(n)]
        cols = [sum(1 for c in S if c[1] == j) for j in range(n)]
        if all(rows[i] + cols[j] - 2 == 2 for i, j in S):
            good += 1; forced += all(r == 2 for r in rows) and all(c == 2 for c in cols)
    return good, forced
g4, f4 = two_each(4); assert g4 == f4 == 90
@lru_cache(None)
def fill(rows, n1, n2):
    if n1 < 0 or n2 < 0: return 0
    if rows == 0: return int(n1 == 0 and n2 == 0)
    return (math.comb(n2, 2) * fill(rows - 1, n1 + 2, n2 - 2) + n2 * n1 * fill(rows - 1, n1, n2 - 1)
            + math.comb(n1, 2) * fill(rows - 1, n1 - 2, n2))
V["rv-pumac17"] = fill(8, 0, 8) % 1000

# rv-smt25: all 8! permutations.
tot = 0
for perm in itertools.permutations(range(1, 9)):
    L = perm[0]
    for k in range(1, 8):
        new = math.lcm(L, perm[k]); tot += new > L; L = new
V["rv-smt25"] = F(tot, math.factorial(8))

# rv-hmmt19: all 4^8 choices of lines, reflecting exactly (center at the origin, side 2).
def reflect(P, line):
    x, y = P
    return {0: (x, 2 - y), 1: (2 - x, y), 2: (x, -2 - y), 3: (-2 - x, y)}[line]
back = 0
for seq in itertools.product(range(4), repeat=8):
    P = (0, 0)
    for line in seq: P = reflect(P, line)
    back += P == (0, 0)
V["rv-hmmt19"] = F(back, 4**8)

# rv-aime97: every ordered pair of distinct roots, compared numerically with a safe margin.
n = 1997; bound = math.sqrt(2 + math.sqrt(3)); good = 0
for k in range(1, n):
    val = abs(complex(1, 0) + complex(math.cos(2 * math.pi * k / n), math.sin(2 * math.pi * k / n)))
    assert abs(val - bound) > 1e-9
    good += val >= bound
p = F(good, n - 1); V["rv-aime97"] = p.numerator + p.denominator

# rv-necklace: all 3^8 colorings, grouped into rotation classes.
cols = [c for c in itertools.product("RGB", repeat=8) if all(c[i] != c[(i + 1) % 8] for i in range(8))]
classes = {min(c[r:] + c[:r] for r in range(8)) for c in cols}
assert len(classes) == 36
V["rv-necklace"] = F(sum(1 for c in classes if c.count("R") == 4), len(classes))

# rv-pumac21: the exact chain on the counts of the three names.
@lru_cache(None)
def names(c):
    if min(c) >= 2: return F(0)
    stay, go = 0, F(0)
    for i in range(3):
        if c[i] >= 2: stay += 1; continue
        d = list(c); d[i] += 1; go += F(1, 3) * names(tuple(sorted(d)))
    return (1 + go) / (1 - F(stay, 3))
p = names((0, 0, 0)); V["rv-pumac21"] = p.numerator + p.denominator

# rv-hmmt16: the exact distribution of M modulo 64.
dist = {0: F(1)}
for k in range(6):
    nd = {}
    for m, q in dist.items():
        for a in range(1, 101):
            r = (m + 2**k * a) % 64; nd[r] = nd.get(r, 0) + q / 100
    dist = nd
V["rv-hmmt16"] = sum(r * q for r, q in dist.items())

# rv-hmmt05: the chain on the last digit, all four states, solved exactly.
primes = {2, 3, 5, 7}
u = sp.symbols("u1:5")
eqs = [sp.Eq(u[d - 1], sum(sp.Rational(1, 4) * ((1 if e == 1 else 0) if d + e in primes else u[e - 1]) for e in range(1, 5)))
       for d in range(1, 5)]
s = sp.solve(eqs, u)
V["rv-hmmt05"] = sum(s[x] for x in u) / 4

# rv-cmimc17: every run of Andrew's process.
def andrew(seq):
    a = seq[-1]; opts = [x for x in (a - 1, a + 1, -a) if 0 < abs(x) < 7 and x not in seq]
    if not opts: return F(int(6 in seq))
    return sum(andrew(seq + [x]) for x in opts) / len(opts)
V["rv-cmimc17"] = andrew([1])

# rv-cmimc18b: the chain on x modulo 13 itself (no logarithms), solved exactly.
w = sp.symbols("w1:13")
eqs = []
for x in range(1, 13):
    if x == 12: eqs.append(sp.Eq(w[x - 1], 1))
    elif x == 10: eqs.append(sp.Eq(w[x - 1], 0))
    else: eqs.append(sp.Eq(w[x - 1], sum(w[x * r % 13 - 1] for r in (3, 5, 8, 9)) / 4))
V["rv-cmimc18b"] = sp.solve(eqs, w)[w[0]]

# rv-hmmtn22: the exact chain on (lower and higher players left, who is active).
@lru_cache(None)
def alice_active(L, H):
    if L + H == 0: return F(0)
    return F(L, L + H) * (1 + alice_active(L - 1, H)) + (F(H, L + H) if H else 0)
@lru_cache(None)
def alice_waiting(L, H, higher_active):
    tot = L + H + 1
    r = F(1, tot) * (1 if higher_active else 1 + alice_active(L, H))
    if L: r += F(L, tot) * alice_waiting(L - 1, H, higher_active)
    if H: r += F(H, tot) * alice_waiting(L, H - 1, True)
    return r
V["rv-hmmtn22"] = (F(1, 21) * alice_active(10, 10) + F(10, 21) * alice_waiting(9, 10, False)
                   + F(10, 21) * alice_waiting(10, 9, True))

# rv-lehigh12: states = the current run, all of them, solved exactly.
h = sp.symbols("h1:4"); t = sp.symbols("t1:6")
eqs = []
for k in range(1, 4):  # k heads in a row
    eqs.append(sp.Eq(h[k - 1], sp.Rational(1, 2) * (1 if k == 3 else h[k]) + sp.Rational(1, 2) * t[0]))
for k in range(1, 6):  # k tails in a row
    eqs.append(sp.Eq(t[k - 1], sp.Rational(1, 2) * h[0] + sp.Rational(1, 2) * (0 if k == 5 else t[k])))
s = sp.solve(eqs, h + t)
V["rv-lehigh12"] = (s[h[0]] + s[t[0]]) / 2

# rv-pumac20: brute force on figure-eights with loops of L pieces for L = 1..5, every set of kept
# sections, compared with V/2 - E/4 + 2/2^(L+1); then the formula for L = 1010.
def comps(L, keep):
    nodes = [v for v in range(2 * L + 1) if keep[v]]
    adj = {v: set() for v in range(2 * L + 1)}
    for loop in (range(1, L + 1), range(L + 1, 2 * L + 1)):
        cyc = [0] + list(loop)
        for i in range(len(cyc)):
            a, b = cyc[i], cyc[(i + 1) % len(cyc)]
            if a != b: adj[a].add(b); adj[b].add(a)
    seen, c = set(), 0
    for v in nodes:
        if v in seen: continue
        c += 1; stack = [v]
        while stack:
            x = stack.pop()
            if x in seen: continue
            seen.add(x); stack.extend(y for y in adj[x] if keep[y] and y not in seen)
    return c
for L in range(1, 6):
    Vn, En = 2 * L + 1, 2 * (L + 1) if L > 1 else 2
    exact = F(sum(comps(L, keep) for keep in itertools.product((0, 1), repeat=2 * L + 1)), 2**(2 * L + 1))
    if L > 1: assert exact == F(Vn, 2) - F(En, 4) + F(2, 2**(L + 1)), (L, exact)
Eb = F(2021, 2) - F(2022, 4) + F(2, 2**1011)
k = next(k for k in range(1, 2000) if 2**k * (Eb - math.floor(Eb)) >= 1)
V["rv-pumac20"] = math.floor(Eb) + k

# rv-hmmt03: all 2^15 subsets.
tot = 0
for S in range(1 << 15):
    mem = [(S >> i) & 1 for i in range(15)]; size = sum(mem)
    tot += sum(1 for i in range(15) if mem[i] and i + size < 15 and mem[i + size])
V["rv-hmmt03"] = F(tot, 2**15)

# rv-aime10: all 126 grids.
lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
V["rv-aime10"] = sum(1 for ones in itertools.combinations(range(9), 5)
                     if sum(1 for ln in lines if len({i in ones for i in ln}) == 1) <= 1)

# rv-aime11: the line as a string of men and women, built letter by letter, for each number of women.
def p_aime11(w):
    @lru_cache(None)
    def go(m, f, run, four, bad):
        # m men and f women left; run = length of the current block of men; four = a block of 4 seen
        if m == 0 and f == 0:
            if run == 1: bad = True
            four = four or run >= 4
            return (0, 0) if bad else ((1, 1) if four else (1, 0))
        cond = good = 0
        if m:
            c, g = go(m - 1, f, run + 1, four, bad); cond += c; good += g
        if f:
            c, g = go(m, f - 1, 0, four or run >= 4, bad or run == 1); cond += c; good += g
        return cond, good
    c, g = go(6, w, 0, False, False)
    return F(g, c)
assert p_aime11(593) > F(1, 100) >= p_aime11(594)
assert all(p_aime11(w) > p_aime11(w + 1) for w in range(1, 40))
V["rv-aime11"] = 594

# rv-aime18: the bug's walks, step by step (inner index moves +1, outer index moves -1).
cnt = {(0, 0): 1}
for _ in range(15):
    nc = {}
    for (circ, i), c in cnt.items():
        for nxt in [(1 - circ, i), (circ, (i + 1) % 5 if circ == 0 else (i - 1) % 5)]:
            nc[nxt] = nc.get(nxt, 0) + c
    cnt = nc
V["rv-aime18"] = cnt[(0, 0)] % 1000

# rv-bmt18: f**n = r forces f to commute with r, so search the 46080 permutations that commute with r.
r = tuple(12 - i for i in range(13))
def compose(a, b): return tuple(a[b[i]] for i in range(13))
pairs = [(i, 12 - i) for i in range(6)]
found = 0
for order in itertools.permutations(range(6)):
    for flips in itertools.product((0, 1), repeat=6):
        f = [0] * 13; f[6] = 6
        for i in range(6):
            a, b = pairs[i]; c, d = pairs[order[i]]
            if flips[i]: c, d = d, c
            f[a], f[b] = c, d
        f = tuple(f); g = f
        while True:
            if g == r: found += 1; break
            g = compose(f, g)
            if g == f: break
# sanity: on 5 elements, compare with a search over all 120 permutations
def all_perm(n):
    rr = tuple(n - 1 - i for i in range(n)); c = 0
    for f in itertools.permutations(range(n)):
        g = f; seen = set()
        while g not in seen:
            if g == rr: c += 1; break
            seen.add(g); g = tuple(f[g[i]] for i in range(n))
    return c
assert all_perm(5) == 3 and all_perm(7) == 9
def centralizer_count(n):
    m = n // 2; rr = tuple(n - 1 - i for i in range(n)); prs = [(i, n - 1 - i) for i in range(m)]; c = 0
    for order in itertools.permutations(range(m)):
        for flips in itertools.product((0, 1), repeat=m):
            f = list(range(n))
            for i in range(m):
                a, b = prs[i]; x, y = prs[order[i]]
                if flips[i]: x, y = y, x
                f[a], f[b] = x, y
            f = tuple(f); g = f
            while True:
                if g == rr: c += 1; break
                g = tuple(f[g[i]] for i in range(n))
                if g == f: break
    return c
assert centralizer_count(5) == all_perm(5) and centralizer_count(7) == all_perm(7)
V["rv-bmt18"] = found

# rv-hmmt20: exact expectation over the order of the 16 cards, kept as the set of parity vectors drawn.
primes2002 = [2, 7, 11, 13]
divs = [math.prod(q) for k in range(5) for q in itertools.combinations(primes2002, k)]
assert len(divs) == 16
def square_subset(hand):
    return any(math.isqrt(math.prod(sub)) ** 2 == math.prod(sub)
               for k in range(1, len(hand) + 1) for sub in itertools.combinations(hand, k))
@lru_cache(None)
def hand_value(hand):
    hand = list(hand)
    if hand and square_subset(hand): return F(len(hand))
    left = [d for d in divs if d not in hand]
    return sum(hand_value(tuple(sorted(hand + [d]))) for d in left) / len(left)
V["rv-hmmt20"] = hand_value(())

finish("combinatorics-3/review", V)
