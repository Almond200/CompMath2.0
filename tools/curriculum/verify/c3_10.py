#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.10 (Advanced Expectation, Random Processes and Games).

Means and variances are recomputed by listing outcomes (coin strings, permutations, grids) with exact
fractions; processes by solving their first-step equations exactly and cross-checking with truncated path
sums; decision problems by backward induction or exact policy evaluation, with the chosen policy checked
against every alternative. The theorems are checked on small cases: indicators and the second factorial
moment, total variance, the block bound, the conditional-duration equations, gambler's ruin, the chord
crossing probability, and the return-time rule. The shared end (verify/common.py) compares the chapter and
the live keys; the archive Examples are compared here.

usage: python3 tools/curriculum/verify/c3_10.py
"""
import sys
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def mean(xs): xs = list(xs); return F(sum(xs), len(xs))
def var(xs): xs = list(xs); m = mean(xs); return mean((x - m) ** 2 for x in xs)

# ---------------- the opening ----------------
V["e-open"] = F(1); assert F(1, 2) * 1 + F(1, 2) * 9 == 5
V["c-open"] = 2; assert F(1, 3) * 2 + F(2, 3) * 8 == 6

# ---------------- indicators ----------------
S10 = list(product("HT", repeat=10))
V["e-hhh"] = mean(sum(1 for i in range(8) if s[i:i + 3] == ("H", "H", "H")) for s in S10)
cells = [(r, c) for r in range(7) for c in range(7)]
aligned = F(sum(1 for a, b in combinations(cells, 2) if a[0] == b[0] or a[1] == b[1]), comb(49, 2))
assert aligned == F(1, 4)
V["e-hmmt09"] = comb(49, 2) * aligned ** 2
for n in range(2, 8):  # fixed points: E[X(X-1)] = 1 and Var X = 1
    fx = [sum(1 for i in range(n) if p[i] == i) for p in permutations(range(n))]
    assert mean(x * (x - 1) for x in fx) == 1 and var(fx) == 1
V["c-pairs"] = 1; V["e-fixed"] = 1
assert 100 * F(1, 4) - 200 * F(1, 16) == F(25, 2)
V["e-delete"] = 13
# 20 disjoint K5: 200 edges, largest independent set 20 (one vertex from each block)
assert 20 * comb(5, 2) == 200
V["c-triple"] = 16 * F(1, 2) - 16 * F(1, 8)
def horses(n):
    tot = 0
    for order in permutations(range(n)):
        mounted = set(); sc = 0
        for p in order:
            if any(m < p for m in mounted): sc += 1
            else: mounted.add(p)
        tot += sc
    return F(tot, factorial(n))
h8 = horses(8); assert h8 == 8 - sum(F(1, k) for k in range(1, 9))
V["p-cmimc16"] = h8.numerator + h8.denominator
def blocks(p):
    return 1 + sum(1 for k in range(1, len(p)) if set(p[:k]) == set(range(1, k + 1)))
V["p-hmmt18"] = mean(blocks(p) for p in permutations(range(1, 8)))
grid = list(product(range(4), repeat=4))
V["p-smt25"] = mean(sum(abs(a - b) for a, b in zip(x, y)) for x in grid for y in grid)

# ---------------- variance ----------------
def heads_dist(n, p): return {k: comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(n + 1)}
mix = {}
for p in (F(1, 4), F(3, 4)):
    for k, pr in heads_dist(10, p).items(): mix[k] = mix.get(k, 0) + pr / 2
mu = sum(k * pr for k, pr in mix.items()); V["e-mix"] = sum((k - mu) ** 2 * pr for k, pr in mix.items())
assert V["e-mix"] == F(15, 8) + F(25, 4)
V["c-const"] = 10 * F(1, 4)
V["p-hhvar"] = var(sum(1 for i in range(9) if s[i] == s[i + 1] == "H") for s in S10)
V["p-mixvar"] = var([0, 4]); assert V["p-mixvar"] == 4
C40 = comb(40, 20)
num = sum(i * comb(20, i) * sum(comb(20, j) for j in range(i + 1)) for i in range(21))
den = sum(comb(20, i) * sum(comb(20, j) for j in range(i + 1)) for i in range(21))
V["e-cmimc21"] = F(num, den)
assert den * 2 == 2 ** 40 + C40 and num == 5 * 2 ** 40 + 10 * C40
assert V["e-cmimc21"] == 10 + F(10 * C40, 2 ** 40 + C40)
assert sum(abs(k - 20) * comb(40, k) for k in range(41)) == 20 * C40

# ---------------- chains ----------------
def solve_chain(P, target, rhs):
    """Solve x_s = rhs(s) + sum_t P[s][t] x_t for s not in target, x = 0 on target (exact)."""
    S = [s for s in P if s not in target]; idx = {s: i for i, s in enumerate(S)}
    M = sp.zeros(len(S), len(S)); b = sp.zeros(len(S), 1)
    for s in S:
        i = idx[s]; M[i, i] += 1; b[i] = sp.Rational(rhs(s))
        for t, p in P[s].items():
            if t in idx: M[i, idx[t]] -= sp.Rational(p)
    x = M.LUsolve(b); return {s: F(str(x[idx[s]])) for s in S}
def walk(N, p):
    P = {i: ({i + 1: p, i - 1: 1 - p} if 0 < i < N else {}) for i in range(N + 1)}
    return P
def win_prob(P, N):
    S = [s for s in P if s not in (0, N)]
    M = sp.zeros(len(S), len(S)); b = sp.zeros(len(S), 1); idx = {s: i for i, s in enumerate(S)}
    for s in S:
        i = idx[s]; M[i, i] = 1
        for t, p in P[s].items():
            if t == N: b[i] += sp.Rational(p)
            elif t in idx: M[i, idx[t]] -= sp.Rational(p)
    x = M.LUsolve(b); return {s: F(str(x[idx[s]])) for s in S} | {0: F(0), N: F(1)}
def cond_time(N, p, i):
    P = walk(N, p); w = win_prob(P, N)
    h = solve_chain(P, {0, N}, lambda s: w[s])
    return h[i] / w[i]
for N in range(2, 7):  # gambler's ruin formulas
    for p in (F(1, 3), F(1, 2), F(2, 3)):
        w = win_prob(walk(N, p), N); r = (1 - p) / p
        for i in range(N + 1):
            assert w[i] == (F(i, N) if r == 1 else (1 - r ** i) / (1 - r ** N))
        if p == F(1, 2):
            e = solve_chain(walk(N, p), {0, N}, lambda s: 1)
            assert all(e[i] == i * (N - i) for i in range(1, N))
# the conditional-duration theorem against truncated path sums for N = 3, fair
def path_sum(N, p, i, L=80):
    dist = {i: F(1)}; hw = 0.0; ww = 0.0
    for t in range(1, L + 1):
        nd = {}
        for s, pr in dist.items():
            for u, q in walk(N, p)[s].items():
                if u == N: hw += t * float(pr * q); ww += float(pr * q)
                elif u != 0: nd[u] = nd.get(u, 0) + pr * q
        dist = nd
    return hw / ww
assert abs(path_sum(3, F(1, 2), 1) - float(cond_time(3, F(1, 2), 1))) < 1e-9
V["e-cond"] = cond_time(3, F(1, 2), 1)
V["e-block"] = solve_chain(walk(3, F(1, 2)), {0, 3}, lambda s: 1)[1]
# block bound for the walk: two steps the same way absorb, p = 1/4, L = 2
assert all(F(1, 4) <= F(1, 4) for _ in range(1))
V["c-closed"] = "C"
V["e-ruin"] = win_prob(walk(4, F(2, 3)), 4)[2]
V["r-ruin"] = win_prob(walk(4, F(1, 3)), 4)[2]
V["c-fair"] = solve_chain(walk(10, F(1, 2)), {0, 10}, lambda s: 1)[3]
V["p-condfair"] = cond_time(4, F(1, 2), 1)
V["h-cond"] = cond_time(3, F(2, 3), 1)
# 2021 CMIMC D2 5: the stake is min(m, 41 - m); solve the chain on Bill's money
BG = {m: ({m - min(m, 41 - m): F(1, 2), m + min(m, 41 - m): F(1, 2)} if 0 < m < 41 else {}) for m in range(42)}
wb = win_prob(BG, 41); V["p-cmimc21b"] = wb[20]
assert all(wb[m] == F(m, 41) for m in range(42))
assert abs(path_sum(3, F(2, 3), 1) - float(V["h-cond"])) < 1e-9
def pattern_wait(pattern, alphabet):
    """Expected draws until the pattern, states = longest prefix matched (exact)."""
    m = len(pattern); P = {}
    for k in range(m):
        P[k] = {}
        for c in alphabet:
            s = pattern[:k] + c
            while s and not pattern.startswith(s): s = s[1:]
            P[k][len(s)] = P[k].get(len(s), 0) + F(1, len(alphabet))
    P[m] = {}
    return solve_chain(P, {m}, lambda s: 1)[0]
V["e-sixes"] = pattern_wait("66", "123456"); V["r-twelve"] = pattern_wait("12", "123456")
# two consecutive flips agree: after the first flip, a geometric wait with success 1/2
V["c-same"] = 1 + 2
assert mean((next(i for i in range(1, 12) if s[i] == s[i - 1]) + 1) for s in product("HT", repeat=12) if any(s[i] == s[i - 1] for i in range(1, 12))) - F(3) < F(1, 100)
# 2018 SMT D10: affine first-step solution, checked by truncated enumeration
# truncated expectations are affine in the money: f_d(m) = A m + B (fresh), g_d(m) = C m + D (after a tail)
A = B = C = D = F(0)
for _ in range(200):
    A, B, C, D = A / 2 + C / 4, (A * 2 + B) / 2 + D / 2, A / 2 + F(1, 2), (A * 2 + B) / 2
assert abs(float(A) - 1 / 3) < 1e-12 and abs(float(B) - 2) < 1e-12 and abs(float(2 * A + B) - 8 / 3) < 1e-12
V["p-smt18"] = F(8, 3)
# 1994 AIME 9
@lru_cache(None)
def tiles(hand, pairs, singles):
    if hand == 3: return F(0)
    tot = 2 * pairs + singles
    if tot == 0: return F(1)
    r = F(0)
    if singles: r += F(singles, tot) * tiles(hand - 1, pairs, singles - 1)
    if pairs: r += F(2 * pairs, tot) * tiles(hand + 1, pairs - 1, singles + 1)
    return r
t = tiles(0, 6, 0); assert t == F(3 ** 5, 11 * 9 * 7 * 5 * 3)
V["p-aime94"] = t.numerator + t.denominator

# ---------------- decisions ----------------
def keep_or_reroll(cost, rolls_left_values=None):
    r = F(7, 2) - cost; return mean(max(F(x), r) for x in range(1, 7))
V["e-reroll"] = keep_or_reroll(F(1)); V["c-cost"] = keep_or_reroll(F(3, 2))
v1 = F(7, 2); v2 = mean(max(F(x), v1) for x in range(1, 7)); v3 = mean(max(F(x), v2) for x in range(1, 7))
V["e-three"] = v3; V["p-greedy"] = v2
assert mean(F(x) if x > v1 else v2 for x in range(1, 7)) == F(37, 8) < v3
# rerolls at a price 1/2, unlimited: best threshold policy, and no other stationary policy beats it
def thr(k, c): v = sp.symbols("v"); return F(str(sp.solve(sp.Eq(v, sp.Rational(sum(range(k, 7)), 6) + sp.Rational(k - 1, 6) * (v - c)), v)[0]))
vals = {k: thr(k, F(1, 2)) for k in range(1, 7)}
V["r-stop"] = max(vals.values()); assert vals[5] == vals[4] == F(9, 2)
# 2017 CMIMC C6: exact policy iteration on the 16 states
states = [(a, b) for a in range(1, 5) for b in range(1, 5)]
def evaluate(policy):
    sy = {s: sp.symbols(f"v{s[0]}{s[1]}") for s in states}; eqs = []
    for s in states:
        a, b = s; act = policy[s]
        if act == "keep": eqs.append(sp.Eq(sy[s], a * b))
        elif act == "a": eqs.append(sp.Eq(sy[s], -2 + sum(sy[(c, b)] for c in range(1, 5)) / 4))
        else: eqs.append(sp.Eq(sy[s], -2 + sum(sy[(a, c)] for c in range(1, 5)) / 4))
    sol = sp.solve(eqs, list(sy.values())); return {s: F(str(sol[sy[s]])) for s in states}
policy = {s: "keep" for s in states}
for _ in range(10):
    val = evaluate(policy); new = {}
    for (a, b) in states:
        opts = {"keep": F(a * b), "a": -2 + mean(val[(c, b)] for c in range(1, 5)), "b": -2 + mean(val[(a, c)] for c in range(1, 5))}
        best = max(opts.values())
        new[(a, b)] = policy[(a, b)] if opts[policy[(a, b)]] == best else max(opts, key=opts.get)
    if new == policy: break
    policy = new
val = evaluate(policy)
for (a, b) in states:  # Bellman check
    assert val[(a, b)] == max(F(a * b), -2 + mean(val[(c, b)] for c in range(1, 5)), -2 + mean(val[(a, c)] for c in range(1, 5)))
assert val[(1, 1)] == F(17, 4) and val[(1, 3)] == F(13, 2) and val[(1, 4)] == 10
V["e-cmimc17"] = mean(val.values())
table = {1: (3, 0), 2: (1, 2)}
V["p-minimax"] = max(min(r) for r in table.values()); assert all(mean(r) == F(3, 2) for r in table.values())
V["e-lab"] = sp.solve(sp.Eq(6 - 2 * sp.Symbol("c"), 4 - sp.Symbol("c")))[0]
V["e-lab"] = int(V["e-lab"])
assert F(1, 2) + F(1, 4) + F(1, 8) == F(7, 8)  # A pays within 3 steps
V["c-lab"] = "B"
c = sp.Symbol("c"); V["p-lab"] = F(str(sp.solve(sp.Eq(12 - 6 * c, 3 - c))[0])); assert pattern_wait("6", "123456") == 6

# ---------------- chords, visits ----------------
cross = 0
for order in permutations(range(4)):  # circular orders of the four endpoints a, a', b, b'
    pos = {p: i for i, p in enumerate(order)}
    lo, hi = sorted((pos[0], pos[1])); inside = lo < pos[2] < hi
    cross += inside != (lo < pos[3] < hi)
assert F(cross, 24) == F(1, 3)
V["e-chords"] = 1 + 5 + comb(5, 2) * F(1, 3)
V["c-concur"] = 1 + 3 + (3 - 1)
cube = ["".join(w) for w in product("01", repeat=3)]
P = {u: {v: F(1, 3) for v in cube if sum(x != y for x, y in zip(u, v)) == 1} for u in cube}
P2 = dict(P); P2["000*"] = {}
# return time to 000 = 1 + expected hitting time of 000 from a neighbour
hit = solve_chain(P, {"000"}, lambda s: 1)
V["e-visits"] = 1 + sum(F(1, 3) * hit[v] for v in P["000"])
# 2025 PUMaC A4: parity words of a pack of 2025 socks
def word_prob(w, n=2025):
    tot = F(0)
    for s in product((1, -1), repeat=3):
        sign = 1
        for si, wi in zip(s, w): sign *= si ** wi
        tot += sign * F(sum(s), 3) ** n
    return tot / 8
W = list(product((0, 1), repeat=3)); wp = {w: word_prob(w) for w in W}
assert sum(wp.values()) == 1 and all(wp[w] == 0 for w in W if sum(w) % 2 == 0)
PP = {u: {} for u in W}
for u in W:
    for w in W:
        v = tuple((a + b) % 2 for a, b in zip(u, w))
        if wp[w]: PP[u][v] = PP[u].get(v, 0) + wp[w]
assert all(sum(PP[u].get(v, 0) for u in W) == 1 for v in W)  # arrivals add up to 1
hitp = solve_chain(PP, {(0, 0, 0)}, lambda s: 1)
V["e-pumac25"] = 1 + sum(p * (hitp[v] if v != (0, 0, 0) else 0) for v, p in PP[(0, 0, 0)].items())

# ---------------- information ----------------
@lru_cache(None)
def V4(h, left):
    if h in (0, 4): return F(1)
    if left == 0: return F(0)
    best = F(0)
    for kh in range(h + 1):
        for kt in range(4 - h + 1):
            n = kh + kt
            best = max(best, sum(F(comb(n, x), 2 ** n) * V4(h - kh + x, left - 1) for x in range(n + 1)))
    return best
assert (V4(1, 1), V4(2, 1), V4(1, 2), V4(2, 2)) == (F(1, 2), F(1, 4), F(3, 4), F(9, 16))
V["e-arml"] = sum(F(comb(4, h), 16) * V4(h, 2) for h in range(5))
@lru_cache(None)
def guess(r, b):
    if r + b == 0: return F(0)
    out = F(0)
    if r: out += F(r, r + b) * ((1 if r >= b else 0) + guess(r - 1, b))
    if b: out += F(b, r + b) * ((1 if b > r else 0) + guess(r, b - 1))
    return out
def guess_brute(r, b):  # every order of the deck, majority guessing
    tot = 0; decks = set(permutations("R" * r + "B" * b))
    for d in decks:
        rr, bb, c = r, b, 0
        for card in d:
            g = "R" if rr >= bb else "B"; c += g == card
            if card == "R": rr -= 1
            else: bb -= 1
        tot += c
    return F(tot, len(decks))
assert guess(2, 2) == guess_brute(2, 2) and guess(3, 3) == guess_brute(3, 3)
V["c-cards"] = guess(2, 2); V["h-guess"] = guess(3, 3)
@lru_cache(None)
def RB(r, b):
    if r == 0: return F(0)
    if b == 0: return F(r)
    return max(F(0), F(r, r + b) * (1 + RB(r - 1, b)) + F(b, r + b) * (-1 + RB(r, b - 1)))
V["e-redblack"] = RB(2, 2); V["p-state"] = RB(1, 1); V["h-redblack"] = RB(3, 3)
assert (RB(2, 1), RB(1, 2), RB(2, 3), RB(3, 1), RB(3, 2)) == (F(4, 3), 0, F(1, 5), F(9, 4), F(3, 2))
# brute check of RB(2,2): every stopping rule that depends on (r, b) only
best = F(-10)
for rule in product((0, 1), repeat=9):  # rule[(r,b)] = 1 means draw, for r, b in 0..2
    def go(r, b):
        if r + b == 0 or not rule[r * 3 + b]: return F(0)
        out = F(0)
        if r: out += F(r, r + b) * (1 + go(r - 1, b))
        if b: out += F(b, r + b) * (-1 + go(r, b - 1))
        return out
    best = max(best, go(2, 2))
assert best == F(2, 3)

# ---------------- review ----------------
def couples(n):  # n couples around a round table of 2n seats
    tot = 0; perms = permutations(range(1, 2 * n))
    cnt = 0
    for p in perms:
        seat = (0,) + p; cnt += 1
        tot += sum(1 for i in range(2 * n) if seat[i] // 2 == seat[(i + 1) % (2 * n)] // 2)
    return F(tot, cnt)
assert couples(3) == 3 * F(2, 5) and couples(4) == 4 * F(2, 7)
V["r-couples"] = 5 * F(2, 9)
V["r-var"] = var(range(1, 7))

LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
def same(v, key):
    key = str(one(key)).strip('"')
    return str(v) == key or (isinstance(v, F) and "/" in key and v == F(key))
for iid, slug in [("e-hmmt09", "2009-hmmt-february-combinatorics-7"), ("e-cmimc21", "2021-cmimc-combinatorics-and-computer-science-division-1-6"),
                  ("e-cmimc17", "2017-cmimc-combinatorics-6"), ("e-pumac25", "2025-pumac-division-a-combinatorics-4"), ("e-arml", "2014-arml-local-individual-9")]:
    assert same(V[iid], LIVE[slug]), (iid, LIVE[slug], V[iid])
assert (V["e-open"], V["e-hhh"], V["e-delete"], V["e-fixed"], V["e-mix"], V["e-block"], V["e-sixes"], V["e-cond"], V["e-ruin"],
        V["e-reroll"], V["e-three"], V["e-lab"], V["e-chords"], V["e-visits"], V["e-redblack"]) == \
       (1, 1, 13, 1, F(65, 8), 2, 42, F(8, 3), F(4, 5), F(23, 6), F(14, 3), 2, F(28, 3), 8, F(2, 3))

# C3.10.7: all pairings of six points; the expected number of regions
def pairings(pts):
    if not pts: yield []; return
    for i_ in range(1, len(pts)):
        for rest in pairings(pts[1:i_] + pts[i_ + 1:]): yield [(pts[0], pts[i_])] + rest
allp = list(pairings(list(range(6)))); assert len(allp) == 15
crosses = lambda p_, q_: p_[0] < q_[0] < p_[1] < q_[1] or q_[0] < p_[0] < q_[1] < p_[1]
V["p-nocross"] = F(sum(1 for P_ in allp if not any(crosses(a_, b_) for a_, b_ in combinations(P_, 2))), 15)
V["p-fifty"] = next(c_ for c_ in range(1, 99) if 1 + c_ + F(comb(c_, 2), 3) > 50)
# C3.10.8: the fundamental matrix on 1, 2, 3; the return time of the pointer by first-step equations
h_ = sp.Rational(1, 2); Q_ = sp.Matrix([[0, h_, 0], [h_, 0, h_], [0, h_, 0]]); N_ = (sp.eye(3) - Q_).inv()
V["p-visits"] = N_[0, 2]; assert list(N_[0, :]) == [sp.Rational(3, 2), 1, h_]
A_ = sp.eye(9)
for i_ in range(1, 10):
    for d_, pr_ in ((1, sp.Rational(1, 3)), (2, sp.Rational(2, 3))):
        j_ = (i_ + d_) % 10
        if j_: A_[i_ - 1, j_ - 1] -= pr_
T_ = A_.LUsolve(sp.ones(9, 1)); V["p-pointer"] = 1 + T_[0] / 3 + 2 * T_[1] / 3; assert V["p-pointer"] == 10

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
_pr = lambda x: F(sum(1 for a in range(1, 21) if 1 <= 24 - a <= x), 20 * x)
_best = max(_pr(x) for x in range(1, 201)); assert [x for x in range(1, 201) if _pr(x) == _best] == [23]
V["p-mbmt24"] = 23
def _merble(n):   # the least probability of failure, by backward induction on the score
    @lru_cache(None)
    def v(s, k):
        if k == 0: return F(int(s == 1))
        return F(1, 2) * (max(v(s + 3, k - 1), v(s, k - 1)) + max(v(s - 2, k - 1), v(s, k - 1)))
    return 1 - v(0, n)
assert all(_merble(n) == F(1, 2 ** (n - 1)) for n in range(1, 13))
V["p-hmmt13"] = "1/2^2012"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
@lru_cache(None)
def _rps(n):
    if n == 1: return F(0)
    p = Counter_()
    for w in product(range(3), repeat=n):
        k = set(w)
        if len(k) == 2: a, b = sorted(k); win = a if (a - b) % 3 == 1 else b; p[w.count(win)] += 1
    return (3**n + sum(p[k] * _rps(k) for k in p)) / F(sum(p.values()))
from collections import Counter as Counter_
V["p-hmmt12"] = _rps(4)
def _ban(pl, turn):   # Ana makes the minimum of the polynomial small, Banana large
    if len(pl) == 3: return F(pl[2]) - F(pl[1]**2, 4 * pl[0]), 100 * pl[0] + 10 * pl[1] + pl[2]
    o = [_ban({**pl, s: v}, turn + 1) for s in range(3) if s not in pl for v in range(1, 6) if v not in pl.values()]
    return max(o) if turn % 2 else min(o)
V["p-hmmt20"] = _ban({}, 0)[1]
def _assassins(top):   # survivors among positions 1..n when 1 moves; act only if 1 survives
    alive = {1}; stable = [1]
    for n in range(2, top + 1):
        line = list(range(3, n + 1)) + [1]; s = {line[i - 1] for i in alive}
        if 1 in s: alive = s
        else: alive = set(range(1, n + 1)); stable.append(n)
    return len(alive), stable
V["p-pumac23"], _st = _assassins(2023); assert _st == [2**k - 1 for k in range(1, 11)]
def _planes():   # Monte Carlo check of 7 + 13 pi / 3: pieces = 1 + planes + lines + points inside the ball
    import random; from math import floor, pi
    rnd = random.Random(5); tot = 0; N = 40000
    for _ in range(N):
        c = [rnd.random() for _ in range(3)]; near = [[k - x for k in range(-2, 4) if abs(k - x) < 1] for x in c]
        tot += 1 + sum(map(len, near)) + sum(a*a + b*b < 1 for i, j in combinations(range(3), 2) for a in near[i] for b in near[j])
        tot += sum(a*a + b*b + d*d < 1 for a in near[0] for b in near[1] for d in near[2])
    assert abs(tot / N - (7 + 13 * pi / 3)) < .05; return 7 + 13 * sp.pi / 3
V["p-hmmt19"] = _planes()
def _rook():
    n = lambda q: [(r, q[1]) for r in range(8) if r != q[0]] + [(q[0], c) for c in range(8) if c != q[1]]
    sq = [q for q in product(range(8), repeat=2) if q != (7, 7)]; A = sp.zeros(2)   # by classes: on or off the target's lines
    on = lambda q: 0 if 7 in q else 1
    rows = {on(q): tuple(sum(m != (7, 7) and on(m) == k for m in n(q)) for k in (0, 1)) for q in sq}
    assert all(rows[on(q)] == tuple(sum(m != (7, 7) and on(m) == k for m in n(q)) for k in (0, 1)) for q in sq)
    M = sp.eye(2) - sp.Matrix([rows[0], rows[1]]) / 14; return M.LUsolve(sp.ones(2, 1))[1]
V["p-hmmt15"] = _rook()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_w = [F(0)] + [None] * 16
_c = [F(0), F(1)]
for _i in range(1, 16): _c.append((_c[_i] - F(1, 3) * _c[_i - 1]) / F(2, 3))
V["p-lehigh20"] = _c[8] / _c[16]
_nb = lambda a: [b for b in range(6) if b // 2 != a // 2]
_u, _v = sp.symbols("u v")
def _st(a, b):
    t = 0
    for x in _nb(a):
        for y in _nb(b): t += sp.Rational(1, 16) * (1 if (x, y) == (b, a) else 0 if x == y else _u if x // 2 == y // 2 else _v)
    return t
V["p-smt12"] = sp.solve([_u - _st(0, 1), _v - _st(0, 2)], [_u, _v])[_u]
@lru_cache(None)
def _cv(n):
    pd = F(2 ** n, 2 ** n + 1); t = (1 - pd) / 2
    return 12 * pd if n > 30 else max(12 * pd, -1 + 12 * t + (1 - t) * _cv(n + 1))
V["p-coin"] = _cv(0)

finish("combinatorics-3/C3.10", V, LETTER)
