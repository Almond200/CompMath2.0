#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.10 (Expectations, Indicators and Random Processes).

The chapter computes with linearity, indicators, tail sums, first-step equations and variance rules. This script
avoids those shortcuts where it can: finite experiments are listed outcome by outcome with exact weights, so an
expectation is a weighted average of listed values; a process that can run forever is followed step by step as an
exact probability distribution for many steps, and the expectation is that partial sum with the leftover mass
bounded (the tail is checked to be below the gap to the claimed value); where a chain is solved as a linear system,
the solution is checked against the step-by-step distribution. Letter answers are located among the choices.

usage: python3 tools/curriculum/verify/c2_10.py [--print]
"""
import itertools, math, sys
from fractions import Fraction as Fr
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
def setL(slug, choices, value):
    hits = [k for k, v in choices.items() if sp.simplify(sp.nsimplify(v) - sp.nsimplify(value)) == 0]
    assert len(hits) == 1, (slug, value, hits)
    LETTER[slug] = (hits[0], sp.nsimplify(value)); return hits[0]
def closest(slug, choices, value):
    d = sorted((abs(float(sp.nsimplify(v)) - float(value)), k) for k, v in choices.items())
    assert d[0][0] < d[1][0] / 2, (slug, d)
    LETTER[slug] = (d[0][1], sp.nsimplify(choices[d[0][1]])); return d[0][1]
def ikey(slug, value): return value
def mn(p):
    p = Fr(p); return p.numerator + p.denominator
def mean(space):
    """space: list of (value, weight); the weights need not be normalized."""
    tot = sum(w for _, w in space); return sum(Fr(v) * w for v, w in space) / tot

def run(step, start, stop, f=lambda s: 0, steps=4000, tol=Fr(1, 10**12)):
    """Follow an exact distribution over states. step(s) -> list of (s', prob). stop(s) -> True for terminal states.
    Returns (P(absorbed in each terminal), E[number of steps], E[f(terminal)]) as floats-with-bounds: the partial
    values and the mass still running, which must be below tol."""
    dist = {start: Fr(1)}; hit = {}; et = Fr(0)
    for t in range(1, steps + 1):
        nd = {}
        for s, p in dist.items():
            for s2, q in step(s):
                if stop(s2):
                    hit[s2] = hit.get(s2, 0) + p * q; et += t * p * q
                else:
                    nd[s2] = nd.get(s2, 0) + p * q
        dist = nd
        if not dist: break
        # keep the numbers small: round the running mass down to 60 binary digits (it only feeds the bound)
        if t % 50 == 0:
            dist = {s: Fr(math.floor(p * 2**80), 2**80) for s, p in dist.items()}
    left = sum(dist.values())
    return hit, et, left, t

def near(value, partial, slack):
    """value is consistent with a partial sum that can still grow by at most slack."""
    return partial <= value + Fr(1, 10**15) and value - partial <= slack + Fr(1, 10**15)

def solve(states, eqs):
    """Solve x_s = c_s + sum_t a_st x_t over Fractions. eqs[s] = (c, {t: a})."""
    idx = {s: i for i, s in enumerate(states)}; n = len(states)
    M = [[Fr(0)] * (n + 1) for _ in range(n)]
    for s in states:
        c, row = eqs[s]; i = idx[s]; M[i][i] += 1; M[i][n] = Fr(c)
        for t, a in row.items(): M[i][idx[t]] -= Fr(a)
    for col in range(n):
        piv = next(r for r in range(col, n) if M[r][col] != 0); M[col], M[piv] = M[piv], M[col]
        pv = M[col][col]; M[col] = [x / pv for x in M[col]]
        for r in range(n):
            if r != col and M[r][col] != 0:
                k = M[r][col]; M[r] = [a - k * b for a, b in zip(M[r], M[col])]
    return {s: M[idx[s]][n] for s in states}

# ---------------- opening ----------------
def fixed_counts(n):
    """number of permutations of n with exactly k fixed points, by inclusion-exclusion on the non-fixed part"""
    D = lambda m: sum((-1)**j * math.factorial(m) // math.factorial(j) for j in range(m + 1))
    return [math.comb(n, k) * D(n - k) for k in range(n + 1)]
for n in range(1, 8):
    c = [0] * (n + 1)
    for p in itertools.permutations(range(n)): c[sum(p[i] == i for i in range(n))] += 1
    assert c == fixed_counts(n)
fc = fixed_counts(10)
V["open-hats"] = Fr(sum(k * c for k, c in enumerate(fc)), math.factorial(10))

# ---------------- C2.10.1 ----------------
V["c-dice"] = mean([(sum(r), 1) for r in itertools.product(range(1, 7), repeat=4)])
V["c-pairs"] = mean([(sum(s[i] == s[i + 1] == 1 for i in range(9)), 1) for s in itertools.product((0, 1), repeat=10)])
# c-indep: the overlapping events are dependent (1/8 != 1/16), yet the exact mean is 9/4
_seqs = list(itertools.product((0, 1), repeat=10))
_p12 = Fr(sum(1 for t in _seqs if t[0] == t[1] == 1), len(_seqs)); _p23 = Fr(sum(1 for t in _seqs if t[1] == t[2] == 1), len(_seqs))
_both = Fr(sum(1 for t in _seqs if t[0] == t[1] == t[2] == 1), len(_seqs))
assert _p12 == _p23 == Fr(1, 4) and _both == Fr(1, 8) != _p12 * _p23 and _both / _p12 > _p23
assert V["c-pairs"] == Fr(9, 4)
V["c-indep"] = "C"
# 1989 AHSME 30: every placement of the 7 boys among 20 places
tot = cnt = 0
for B in itertools.combinations(range(20), 7):
    b = [0] * 20
    for i in B: b[i] = 1
    tot += sum(b[i] != b[i + 1] for i in range(19)); cnt += 1
s89 = Fr(tot, cnt); assert s89 == Fr(91, 10)
V["ex-ahsme89"] = closest("1989-ahsme-30", {"A": 9, "B": 10, "C": 11, "D": 12, "E": 13}, s89)
# 2021 Fall AMC 12B 23
tot = cnt = 0
for A in itertools.combinations(range(1, 31), 5):
    tot += sum(A[i + 1] - A[i] == 1 for i in range(4)); cnt += 1
V["ex-amc21"] = setL("2021-fall-amc-12b-23", {"A": "2/3", "B": "29/36", "C": "5/6", "D": "29/30", "E": 1}, Fr(tot, cnt))
V["ex-lehigh26"] = ikey("2026-lehigh-math-contest-17", mean([(len(set(r)), 1) for r in itertools.product(range(10), repeat=4)]))
# 2009 HMMT C2: positions of the two jokers among 54
V["p-hmmt09"] = ikey("2009-hmmt-february-combinatorics-2", mean([(j - i - 1, 1) for i, j in itertools.combinations(range(54), 2)]))
# 2021 PUMaC A2: DP over arrangements of 5 B, 6 G, 7 W carrying (count, total of different adjacent pairs)
@lru_cache(None)
def masks(c, last):
    if sum(c) == 0: return (1, 0)
    n = t = 0
    for k in range(3):
        if c[k]:
            cc = list(c); cc[k] -= 1
            a, b = masks(tuple(cc), k); d = 1 if (last is not None and last != k) else 0
            n += a; t += b + d * a
    return (n, t)
n21, t21 = masks((5, 6, 7), None); assert n21 == math.factorial(18) // (math.factorial(5) * math.factorial(6) * math.factorial(7))
V["p-pumac21"] = ikey("2021-pumac-division-a-combinatorics-2", mn(Fr(t21, n21)))
# 2010 Duke 1: Bob waits for everyone before him and his own 7 minutes
cook = {"A": 5, "B": 7, "C": 1, "D": 12, "E": 5}
V["p-duke10"] = ikey("2010-duke-math-meet-individual-1",
                     mean([(sum(cook[x] for x in o[:o.index("B") + 1]), 1) for o in itertools.permutations("ABCDE")]))
# 2026 AMC 10B 23: all 3^8 colorings of the cube's vertices
verts = list(itertools.product((0, 1), repeat=3))
faces = [[v for v in verts if v[a] == s] for a in range(3) for s in (0, 1)]
tot = 0
for col in itertools.product(range(3), repeat=8):
    c = dict(zip(verts, col)); tot += sum(sum(c[v] == 2 for v in F) >= 2 for F in faces)
V["p-amc26"] = setL("2026-amc-10b-23", {"A": "16/27", "B": 2, "C": "58/27", "D": "22/9", "E": "212/81"}, Fr(tot, 3**8))
# 2026 HMMT Feb C2: four rolls of the relabelled die
tot = 0
for r in itertools.product(range(4), repeat=4):
    lab = [1, 2, 3, 4]; s = 0
    for f in r: s += lab[f]; lab[f] = 0
    tot += s
V["p-hmmt26"] = ikey("2026-hmmt-february-combinatorics-2", Fr(tot, 4**4))
# 2022 Lehigh 22: runs of exactly three sixes in ten rolls; only six / not six matters, weights 1/6, 5/6
tot = Fr(0)
for s in itertools.product((0, 1), repeat=10):
    w = Fr(1, 6)**sum(s) * Fr(5, 6)**(10 - sum(s))
    runs = [len(list(g)) for k, g in itertools.groupby(s) if k == 1]
    tot += w * sum(r == 3 for r in runs)
V["p-lehigh22"] = ikey("2022-lehigh-math-contest-22", tot)

# ---------------- C2.10.2 ----------------
hit, et, left, _ = run(lambda s: [("stop", Fr(1, 6)), ("go", Fr(5, 6))], "go", lambda s: s == "stop")
V["c-six"] = Fr(6); assert near(Fr(6), et, left * 10**4)
V["c-tail"] = mean([(max(a, b), 1) for a in range(1, 7) for b in range(1, 7)])
def both(p):
    """flips of a p-coin until both faces have appeared: state = set of faces seen"""
    step = lambda s: [(s | {1}, p), (s | {0}, 1 - p)]
    hit, et, left, t = run(step, frozenset(), lambda s: len(s) == 2, steps=3000)
    return et, left
et, left = both(Fr(1, 3)); assert near(Fr(7, 2), et, left * 10**4)
V["ex-amc25b"] = setL("2025-amc-12b-18", {"A": "5/2", "B": 3, "C": "16/5", "D": "7/2", "E": "15/4"}, Fr(7, 2))
# 2015 AIME I 12: least elements counted directly (and the method checked on small cases by listing)
for N, k in [(8, 3), (9, 4), (10, 2)]:
    L = [min(A) for A in itertools.combinations(range(1, N + 1), k)]
    assert Fr(sum(L), len(L)) == Fr(sum(m * math.comb(N - m, k - 1) for m in range(1, N + 1)), math.comb(N, k))
m15 = Fr(sum(m * math.comb(2015 - m, 999) for m in range(1, 1017)), math.comb(2015, 1000))
V["ex-aime15"] = ikey("2015-aime-i-12", mn(m15))
et, left = both(Fr(1, 17)); assert near(Fr(273, 16), et, left * 10**5)
V["p-smt13"] = ikey("2013-smt-advanced-5", Fr(273, 16))
# 2007 HMMT C7: 13 primes up to 42; exact distribution of the position of the first prime
pr = [p for p in range(2, 43) if all(p % d for d in range(2, p))]; assert len(pr) == 13
e = Fr(0); P_notyet = Fr(1)
for k in range(1, 31):
    left_cards = 42 - (k - 1); e += k * P_notyet * Fr(13, left_cards); P_notyet *= Fr(left_cards - 13, left_cards)
assert P_notyet == 0
V["p-hmmt07"] = ikey("2007-hmmt-february-combinatorics-7", e)
# 2009 PUMaC A7: the fourth largest of five is the second smallest
e = Fr(sum(k * (k - 1) * math.comb(90 - k, 3) for k in range(2, 88)), math.comb(90, 5))
V["p-pumac09"] = ikey("2009-pumac-division-a-combinatorics-7", math.floor(10 * e))
# 2019 SMT Discrete 4: the drawer always holds three socks; state = reds still in it
hit, et, left, _ = run(lambda r: [(r - 1, Fr(r, 3)), (r, Fr(3 - r, 3))], 2, lambda r: r == 0)
assert near(Fr(9, 2), et, left * 10**4)
V["p-smt19"] = ikey("2019-smt-discrete-4", Fr(9, 2))

# ---------------- C2.10.3 ----------------
def walk(N, start):
    """fair walk on 0..N: P(reach N), expected steps (linear solve, then checked step by step)"""
    S = list(range(1, N))
    P = solve(S, {k: (Fr(1, 2) if k == N - 1 else 0, {t: Fr(1, 2) for t in (k - 1, k + 1) if 0 < t < N}) for k in S})
    E = solve(S, {k: (1, {t: Fr(1, 2) for t in (k - 1, k + 1) if 0 < t < N}) for k in S})
    hit, et, left, _ = run(lambda k: [(k - 1, Fr(1, 2)), (k + 1, Fr(1, 2))], start, lambda k: k in (0, N))
    assert near(P[start], hit.get(N, 0), left) and near(E[start], et, left * 10**4)
    return P[start], E[start]
V["c-ruin"], V["c-dur"] = walk(5, 2)
for N in range(2, 9):
    for k in range(1, N): assert walk(N, k) == (Fr(k, N), k * (N - k))
# 2014 AMC 10B 25
step = lambda n: [(n - 1, Fr(n, 10)), (n + 1, 1 - Fr(n, 10))]
S = list(range(1, 10))
P = solve(S, {n: (1 - Fr(n, 10) if n == 9 else 0, {t: q for t, q in step(n) if 0 < t < 10}) for n in S})
hit, et, left, _ = run(step, 1, lambda n: n in (0, 10)); assert near(P[1], hit.get(10, 0), left)
V["ex-amc14"] = setL("2014-amc-10b-25", {"A": "32/79", "B": "161/384", "C": "63/146", "D": "7/16", "E": "1/2"}, P[1])
# 2003 HMMT C3: state = Daniel's lead
P = solve([-1, 0, 1], {d: (Fr(3, 5) if d == 1 else 0, {t: q for t, q in ((d + 1, Fr(3, 5)), (d - 1, Fr(2, 5))) if abs(t) < 2}) for d in (-1, 0, 1)})
hit, et, left, _ = run(lambda d: [(d + 1, Fr(3, 5)), (d - 1, Fr(2, 5))], 0, lambda d: abs(d) == 2)
assert near(P[0], hit.get(2, 0), left)
V["ex-hmmt03"] = ikey("2003-hmmt-february-combinatorics-3", P[0])
# 2012 SMT General 18: walk on the 3x3 grid until the centre
cells = [(i, j) for i in range(3) for j in range(3)]
nbr = lambda c: [(c[0] + a, c[1] + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= c[0] + a < 3 and 0 <= c[1] + b < 3]
hit, et, left, _ = run(lambda c: [(d, Fr(1, len(nbr(c)))) for d in nbr(c)], (0, 0), lambda c: c == (1, 1))
assert near(Fr(6), et, left * 10**4)
V["ex-smt12"] = ikey("2012-smt-general-18", Fr(6))
# 2019 AIME II 2: probability that the +1/+2 frog lands on 7
@lru_cache(None)
def visit7(k):
    if k == 7: return Fr(1)
    if k > 7: return Fr(0)
    return (visit7(k + 1) + visit7(k + 2)) / 2
V["p-aime19"] = ikey("2019-aime-ii-2", mn(visit7(1)))
# 2025 AMC 10B 24: state = position or 'gone'
def frog(n):
    if n == 0: return [(1, Fr(1, 2)), ("gone", Fr(1, 2))]
    return [(n + 1, Fr(1, 4)), (n - 1, Fr(1, 4)), ("gone", Fr(1, 2))]
hit, et, left, _ = run(frog, 0, lambda s: s in (4, "gone"))
P = solve([0, 1, 2, 3], {n: (Fr(1, 4) if n == 3 else 0, {t: q for t, q in frog(n) if t not in (4, "gone")}) for n in range(4)})
assert near(P[0], hit.get(4, 0), left)
V["p-amc25"] = setL("2025-amc-10b-24", {"A": "1/101", "B": "1/100", "C": "1/99", "D": "1/98", "E": "1/97"}, P[0])
# 2017 AMC 12A 22: eight-neighbour walk inside |x|,|y| <= 1 until it reaches the square of side 4
inside = [(x, y) for x in (-1, 0, 1) for y in (-1, 0, 1)]
king = lambda c: [((c[0] + a, c[1] + b), Fr(1, 8)) for a in (-1, 0, 1) for b in (-1, 0, 1) if (a, b) != (0, 0)]
P = solve(inside, {c: (sum(q for d, q in king(c) if d not in inside and abs(d[0]) == abs(d[1]) == 2),
                       {d: q for d, q in king(c) if d in inside}) for c in inside})
hit, et, left, _ = run(king, (0, 0), lambda c: c not in inside)
assert near(P[(0, 0)], sum(v for c, v in hit.items() if abs(c[0]) == abs(c[1]) == 2), left)
V["p-amc17"] = setL("2017-amc-12a-22", {"A": 4, "B": 5, "C": 7, "D": 15, "E": 39}, mn(P[(0, 0)]))
# 1981 AHSME 26: turn order A, B, C until the first six
hit, et, left, _ = run(lambda s: [(("six", s), Fr(1, 6)), ((s + 1) % 3, Fr(5, 6))], 0, lambda s: isinstance(s, tuple))
pc = hit.get(("six", 2), 0); assert near(Fr(25, 91), pc, left)
V["p-ahsme81"] = setL("1981-ahsme-26", {"A": "1/3", "B": "2/9", "C": "5/18", "D": "25/91", "E": "36/91"}, Fr(25, 91))
# 2019 AIME I 5
@lru_cache(None)
def origin(a, b):
    if a == 0 or b == 0: return Fr(1) if a == b == 0 else Fr(0)
    return (origin(a - 1, b) + origin(a, b - 1) + origin(a - 1, b - 1)) / 3
o = origin(4, 4); m = o * 3**7; assert m.denominator == 1 and m % 3 != 0 and o == Fr(int(m), 3**7)
V["p-aime19b"] = ikey("2019-aime-i-5", int(m) + 7)

# ---------------- C2.10.4 ----------------
die = [(k, 1) for k in range(1, 7)]
V["c-var"] = mean([(k * k, 1) for k in range(1, 7)]) - mean(die)**2
heads = [Fr(1)]
for _ in range(100): heads = [(heads[k] if k < len(heads) else Fr(0)) / 2 + (heads[k - 1] if k else Fr(0)) / 2 for k in range(len(heads) + 1)]
mu = sum(k * p for k, p in enumerate(heads)); V["c-binvar"] = sum(k * k * p for k, p in enumerate(heads)) - mu**2
# 2021 Lehigh 23: E[n^2], n = rolls before the first six, step by step
hit, et, left, _ = run(lambda n: [(("won", n), Fr(1, 6)), (n + 1, Fr(5, 6))], 0, lambda s: isinstance(s, tuple), steps=3000)
e2 = sum(s[1]**2 * p for s, p in hit.items()); assert near(Fr(55), e2, left * 10**6)
V["ex-lehigh21"] = ikey("2021-lehigh-math-contest-23", Fr(55))
# 2017 HMMT Nov Theme 7: distribution of the base-7 digit sum of 20 digits, by convolution
d = [1]
for _ in range(20): d = [sum(d[j] for j in range(max(0, k - 6), min(k, len(d) - 1) + 1)) for k in range(len(d) + 6)]
assert sum(d) == 7**20
V["ex-hmmt17"] = ikey("2017-hmmt-november-theme-7", Fr(sum(k * k * c for k, c in enumerate(d)), 7**20))
# models with the same mean: 20 fair flips counted, versus one flip worth 20
A = [Fr(math.comb(20, k), 2**20) for k in range(21)]
varA = sum(k * k * p for k, p in enumerate(A)) - sum(k * p for k, p in enumerate(A))**2
varB = mean([(400 * x * x, 1) for x in (0, 1)]) - mean([(20 * x, 1) for x in (0, 1)])**2
V["p-models"] = varB / varA
# two dice: S = sum, D = difference; Var(S + D)
two = [(a, b) for a in range(1, 7) for b in range(1, 7)]
SD = [((a + b) + (a - b), 1) for a, b in two]
V["p-sumdiff"] = mean([(x * x, w) for x, w in SD]) - mean(SD)**2
assert mean([((a + b) * (a - b), 1) for a, b in two]) == mean([(a + b, 1) for a, b in two]) * mean([(a - b, 1) for a, b in two])
assert Fr(sum(1 for a, b in two if a + b == 2 and a - b == 0), 36) != Fr(1, 36) * Fr(6, 36)   # dependent
V["p-fixvar"] = mean([(sum(p[i] == i for i in range(7))**2, 1) for p in itertools.permutations(range(7))])
emp = [sum(b not in r for b in range(4)) for r in itertools.product(range(4), repeat=4)]
V["p-boxvar"] = Fr(sum(x * x for x in emp), len(emp)) - Fr(sum(emp), len(emp))**2

# ---------------- C2.10.5 ----------------
def pattern_wait(pat, alphabet, probs, steps=3000):
    """state = the last len(pat)-1 letters (or fewer); every string is followed, not a prefix automaton"""
    k = len(pat)
    def step(s):
        return [((s + a)[-(k):], p) for a, p in zip(alphabet, probs)]
    hit, et, left, _ = run(step, "", lambda s: s.endswith(pat), steps=steps)
    return et, left
for pat, val in (("HH", 6), ("HT", 4), ("HHH", 14), ("HTH", 10)):
    et, left = pattern_wait(pat, "HT", (Fr(1, 2), Fr(1, 2))); assert near(Fr(val), et, left * 10**4), pat
V["ex-hh"] = Fr(6); V["c-hhh"] = Fr(14); V["p-hth"] = Fr(10)
et, left = pattern_wait("MM", "HMT", (Fr(1, 4), Fr(1, 2), Fr(1, 4))); assert near(Fr(6), et, left * 10**4)
V["ex-hmmt16"] = ikey("2016-hmmt-february-combinatorics-2", Fr(6))
hit, et, left, _ = run(lambda s: [((s + a)[-2:], Fr(1, 2)) for a in "HT"], "", lambda s: s in ("HH", "TH"))
assert near(Fr(1, 4), hit.get("HH", 0), left)
V["ex-hmmt04"] = ikey("2004-hmmt-february-combinatorics-4", Fr(1, 4))
hit, et, left, _ = run(lambda s: [(("end", a, b), Fr(1, 4)) for a in (0, 1) for b in (0, 1) if a or b] + [("go", Fr(1, 4))], "go",
                       lambda s: s != "go")
assert near(Fr(1, 3), hit.get(("end", 1, 1), 0), left)
V["p-hmmt02"] = ikey("2002-hmmt-february-advanced-topics-4", Fr(1, 3))
tot = Fr(0)
for s in itertools.product("01", repeat=4):
    et, left = pattern_wait("".join(s), "01", (Fr(1, 2), Fr(1, 2)), steps=4000)
    tot += et / 16; assert left < Fr(1, 10**30)
assert abs(tot - 19) < Fr(1, 10**12)
V["p-pumac17"] = ikey("2017-pumac-division-a-combinatorics-8", Fr(19))
hit, et, left, _ = run(lambda s: [(("same",) if s == f else f, Fr(1, 6)) for f in range(1, 7)], 0, lambda s: isinstance(s, tuple))
assert near(Fr(7), et, left * 10**4)
V["p-repeat"] = Fr(7)

# ---------------- C2.10.6 ----------------
V["c-condexp"] = mean([(k, 1) for k in range(1, 7) if k % 2 == 0])
def coupon(n, steps=4000):
    hit, et, left, _ = run(lambda j: [(j + 1, Fr(n - j, n)), (j, Fr(j, n))], 0, lambda j: j == n, steps=steps)
    return et, left
et, left = coupon(6); assert near(Fr(147, 10), et, left * 10**4); V["c-coupon"] = Fr(147, 10)
V["ex-pumac13"] = ikey("2013-pumac-division-a-combinatorics-4",
                       mn(mean([(sum(r), 1) for r in itertools.product(range(1, 7), repeat=3) if max(r) == 5])))
et, left = coupon(7); assert near(Fr(363, 20), et, left * 10**4)
V["ex-lehigh20"] = ikey("2020-lehigh-math-contest-34", Fr(363, 20))
@lru_cache(None)
def guess(r, b):
    """largest expected number of correct guesses with r red and b black still to come (every strategy compared)"""
    if r + b == 0: return Fr(0)
    best = None
    for g in ("r", "b"):
        v = Fr(0)
        if r: v += Fr(r, r + b) * ((g == "r") + guess(r - 1, b))
        if b: v += Fr(b, r + b) * ((g == "b") + guess(r, b - 1))
        best = v if best is None else max(best, v)
    return best
V["ex-aime23"] = ikey("2023-aime-i-6", mn(guess(3, 3)))
# 2002 HMMT Adv 10: exact distributions of a, b, c by convolution
def dice_sum(n):
    d = [Fr(1)]
    for _ in range(n): d = [sum((d[j] for j in range(max(0, k - 6), min(k - 1, len(d) - 1) + 1)), Fr(0)) / 6 for k in range(len(d) + 6)]
    return d
bd = {}
for a in range(1, 7):
    for b, p in enumerate(dice_sum(a)):
        if p: bd[b] = bd.get(b, 0) + p / 6
ec = Fr(0)
for b, p in bd.items():
    ec += p * sum(c * q for c, q in enumerate(dice_sum(b)))
V["p-hmmt02b"] = ikey("2002-hmmt-february-advanced-topics-10", ec)
et, left = coupon(5); assert near(Fr(137, 12), et, left * 10**4)
V["p-mmaths15"] = ikey("2015-mmaths-individual-4", Fr(137, 12))
# 2012 PUMaC A5: track the last person's place; the front person is reinserted into one of 5 places
def line(pos):   # pos = 1 (front) .. 5; the front person goes to place j (1..5) with probability 1/5
    if pos == 1: return [(0, Fr(1))]
    return [(pos - 1, Fr(6 - pos, 5)), (pos, Fr(pos - 1, 5))]
hit, et, left, _ = run(line, 5, lambda p: p == 1, steps=4000)
assert near(Fr(125, 12), et, left * 10**4)
# the reinsertion rule checked by listing: front person x goes to position j of the line of 5
for pos in range(2, 6):
    moves = []
    for j in range(5):
        L = list(range(5)); tracked = pos - 1; x = L.pop(0); L.insert(j, x); moves.append(L.index(tracked) + 1)
    assert sorted(moves) == sorted([pos - 1] * (6 - pos) + [pos] * (pos - 1))
V["p-pumac12"] = ikey("2012-pumac-division-a-combinatorics-5", mn(Fr(125, 12)))
s = sp.symbols("s", positive=True)
V["p-hmmt15"] = ikey("2015-hmmt-february-combinatorics-1", sp.integrate(60 - (s + 10), (s, 0, 50)) / 50)
h = sp.symbols("h")
sol = sp.solve(sp.Eq(sp.Rational(5, 6) * (h + 1) + sp.Rational(1, 6) * (h - h / 3), h), h); assert sol == [15]
V["p-smt24"] = ikey("2024-smt-general-17", 15)
dist = {1: Fr(1)}
for _ in range(100):
    nd = {}
    for n, p in dist.items():
        nd[n + 1] = nd.get(n + 1, 0) + p * Fr(n, 100); nd[n] = nd.get(n, 0) + p * (1 - Fr(n, 100))
    dist = nd
assert sum(n * p for n, p in dist.items()) == Fr(101, 100)**100
V["p-hmmt19"] = sp.Rational(101, 100)**100

# ---------------- Review ----------------
V["r-amc25a"] = setL("2025-amc-10a-16", {"A": "4/3", "B": "39/27", "C": "5/3", "D": "17/9", "E": 2},
                     mean([(max(r.count(j) for j in range(3)), 1) for r in itertools.product(range(3), repeat=3)]))
# 2015 PUMaC A3: count index pairs and value pairs by loops; each ordered pair of positions gets an ordered pair of
# distinct values uniformly
N = 2015
ip = sum(N - d for d in range(156, N)); vp = sum(N - d for d in range(267, N))
exp15 = Fr(ip * vp, N * (N - 1))
for n, a, b in [(6, 1, 2), (7, 2, 1)]:   # the same count checked by listing small permutations
    perms = list(itertools.permutations(range(1, n + 1)))
    lst = Fr(sum(sum(1 for i in range(n) for j in range(n) if i - j > a and p[i] - p[j] > b) for p in perms), len(perms))
    assert lst == Fr(sum(n - d for d in range(a + 1, n)) * sum(n - d for d in range(b + 1, n)), n * (n - 1))
assert exp15.denominator == 1
V["r-pumac15"] = ikey("2015-pumac-division-a-combinatorics-3", exp15)
def med_avg(n):
    tot = cnt = 0
    for k in range(1, n + 1):
        for A in itertools.combinations(range(1, n + 1), k):
            tot += Fr(A[(k - 1) // 2] + A[k // 2], 2); cnt += 1
    return tot / cnt
for n in range(1, 13): assert med_avg(n) == Fr(n + 1, 2)
V["r-hmmt08"] = ikey("2008-hmmt-february-combinatorics-2", Fr(2009, 2))
def cyc(n):
    """expected length of the cycle through 1, following f from 1 step by step"""
    e = Fr(0); alive = Fr(1)
    for k in range(1, n + 1):
        back = Fr(1, n - k + 1)   # the k-th new image is 1 with this probability (all unused values alike)
        e += k * alive * back; alive *= 1 - back
    return e
for n in range(1, 8):
    lst = []
    for p in itertools.permutations(range(n)):
        x, k = p[0], 1
        while x != 0: x, k = p[x], k + 1
        lst.append(k)
    assert Fr(sum(lst), len(lst)) == cyc(n)
V["r-hmmtnov16"] = ikey("2016-hmmt-november-general-8", cyc(2016))
# 1993 AIME 11: chance that the first player of a game wins, step by step, then six games
hit, et, left, _ = run(lambda s: [(("win", s), Fr(1, 2)), (1 - s, Fr(1, 2))], 0, lambda s: isinstance(s, tuple))
w1 = Fr(2, 3); assert near(w1, hit[("win", 0)], left)
pA_first = Fr(1)   # probability that Alfred goes first in the current game
for g in range(6):
    pA_win = pA_first * w1 + (1 - pA_first) * (1 - w1)
    pA_first = 1 - pA_win   # the loser goes first next time
V["r-aime93"] = ikey("1993-aime-11", mn(pA_win) % 1000)
# 2018 BMT 8: the walk around 10 seats followed step by step until all have held the bottle
def bottle(s):
    l, r, x = s   # covered arc from l to r (offsets from Moor), holder at x
    out = []
    for y in (x - 1, x + 1):
        out.append(((min(l, y), max(r, y), y), Fr(1, 2)))
    return out
hit, et, left, _ = run(bottle, (0, 0, 0), lambda s: s[1] - s[0] == 9, steps=6000)
ed = sum(p * min(s[2] % 10, 10 - s[2] % 10) for s, p in hit.items())
assert near(Fr(25, 9), ed, left * 10)
V["r-bmt18"] = ikey("2018-bmt-discrete-math-8", Fr(25, 9))
# 2018 HMMT C5: the joint weights of (number of draws, no ugly) step by step
hit, et, left, _ = run(lambda s: [(("sp",), Fr(1, 20)), ("go", Fr(9, 20)), (("ugly",), Fr(10, 20))], "go",
                       lambda s: isinstance(s, tuple), steps=3000)
# E[T | no ugly]: recompute the partial sums restricted to paths with no ugly draw
num_ = den_ = Fr(0); w = Fr(1)
for k in range(1, 400): num_ += k * w * Fr(1, 20); den_ += w * Fr(1, 20); w *= Fr(9, 20)
assert abs(num_ / den_ - Fr(20, 11)) < Fr(1, 10**30)
V["r-hmmt18"] = ikey("2018-hmmt-february-combinatorics-5", Fr(20, 11))
# 2019 PUMaC A4: Kelvin's purchases; state = (other cards seen, copies of the fixed card capped at 2)
def kel(s):
    j, c = s; out = []
    if j < 5: out.append(((j + 1, c), Fr(5 - j, 6)))
    if j: out.append(((j, c), Fr(j, 6)))
    out.append(((j, min(c + 1, 2)), Fr(1, 6)))
    return out
hit, et, left, _ = run(kel, (0, 0), lambda s: s[0] == 5 and s[1] >= 1, steps=4000)
p2 = sum(p for s, p in hit.items() if s[1] == 2)
cand = Fr(p2).limit_denominator(10000); assert near(cand, p2, left) and mn(cand) == 191
V["r-pumac19"] = ikey("2019-pumac-division-a-combinatorics-4", 191)
# 2003 Lehigh 30: the total is the same for every shuffle; checked on many shuffles
import random
rng = random.Random(7)
for _ in range(200):
    top = list(range(52)); rng.shuffle(top)
    tot = sum((52 + c) - top.index(c) - 1 for c in range(52))
    assert tot == 2652
V["r-lehigh03"] = ikey("2003-lehigh-math-contest-30", 2652)
# 2026 AIME II 7: rolls followed until Carol's first coin
hit, et, left, _ = run(lambda s: [((min(s[0] + 1, 2), s[1]), Fr(1, 3)), ((s[0], min(s[1] + 1, 2)), Fr(1, 3)), (("C",) + s, Fr(1, 3))],
                       (0, 0), lambda s: s[0] == "C", steps=3000)
pab = hit.get(("C", 2, 2), 0)
cand = Fr(pab).limit_denominator(1000); assert near(cand, pab, left)
V["r-aime26"] = ikey("2026-aime-ii-7", 100 * cand.numerator + cand.denominator)
V["r-records"] = None; V["r-method"] = None

# ---------------- Challenge ----------------
# 2016 AIME I 13: only the height matters; follow it step by step
def fred(y):
    if y == 0: return [(1, Fr(1, 3)), (0, Fr(2, 3))]
    return [(y + 1, Fr(1, 4)), (y - 1, Fr(1, 4)), (y, Fr(1, 2))]
E = solve(list(range(24)), {y: (1, {t: q for t, q in fred(y) if t < 24}) for y in range(24)})
hit, et, left, _ = run(fred, 21, lambda y: y == 24, steps=20000)
assert near(E[21], et, left * 10**5), (E[21], et, left)
V["ch-aime16"] = ikey("2016-aime-i-13", E[21])
# 2021 AIME I 12: the three frogs' positions mod 12, step by step
def frogs(s):
    out = {}
    for d in itertools.product((-1, 1), repeat=3):
        t = tuple(sorted((s[i] + d[i]) % 12 for i in range(3)))
        out[t] = out.get(t, 0) + Fr(1, 8)
    return list(out.items())
hit, et, left, _ = run(frogs, (3, 7, 11), lambda s: len(set(s)) < 3, steps=3000)
assert near(Fr(16, 3), et, left * 10**4)
V["ch-aime21"] = ikey("2021-aime-i-12", mn(Fr(16, 3)))
# 2018 AIME II 13: parity of the stopping time for 1-2-3
def misha(s):
    st, par = s; out = {}
    for f in range(1, 7):
        w = (st + str(f))[-3:]
        if w == "123": nxt = ("done", 1 - par)
        else: nxt = (w[-2:], 1 - par)
        out[nxt] = out.get(nxt, 0) + Fr(1, 6)
    return list(out.items())
hit, et, left, _ = run(misha, ("", 0), lambda s: s[0] == "done", steps=4000)
podd = hit.get(("done", 1), 0); cand = Fr(podd).limit_denominator(10**4); assert near(cand, podd, left)
V["ch-aime18"] = ikey("2018-aime-ii-13", mn(cand))
# 2025 AIME I 13: regions = 1 + segments + crossings; crossing chances from the cyclic order of endpoints
def chord_pairs():
    """P(two random chords cross): quadrant pair of each chord uniform over the 6, and points within a quadrant
    in uniformly random relative order; positions on the circle are (quadrant, rank)."""
    qp = list(itertools.combinations(range(4), 2)); tot = Fr(0)
    for c1 in qp:
        for c2 in qp:
            pts = [(c1[0], "a"), (c1[1], "a"), (c2[0], "b"), (c2[1], "b")]
            by_q = {}
            for q, lab in pts: by_q.setdefault(q, []).append(lab)
            orders = [list(itertools.permutations(v)) for k, v in sorted(by_q.items())]
            combos = list(itertools.product(*orders)); good = 0
            for combo in combos:
                seq = [lab for part in combo for lab in part]
                ia = [i for i, x in enumerate(seq) if x == "a"]
                good += sum(1 for i, x in enumerate(seq) if x == "b" and ia[0] < i < ia[1]) == 1
            tot += Fr(good, len(combos)) / 36
    return tot
pc = chord_pairs(); assert pc == Fr(17, 36)
diam = Fr(sum(1 if (b - a) % 2 == 1 else 2 for a, b in itertools.combinations(range(4), 2)), 6)
V["ch-aime25"] = ikey("2025-aime-i-13", 4 + 25 + 25 * diam + math.comb(25, 2) * pc)
V["ch-aime16b"] = ikey("2016-aime-ii-13", mn(mean([(min(i + p[i] for i in range(6)) + 2, 1) for p in itertools.permutations(range(6))])))
# 2022 PUMaC A7: E[X^2] over all pairs of 4-sets of 8 vertices, as a polynomial in p
p = sp.symbols("p")
quads = list(itertools.combinations(range(8), 4))
edges = lambda S: set(itertools.combinations(S, 2))
from collections import Counter
EX2 = sum(c * p**k for k, c in Counter(len(edges(S) | edges(T)) for S in quads for T in quads).items())
var = sp.expand(EX2 - (len(quads) * p**6)**2)
V["ch-pumac22"] = ikey("2022-pumac-division-a-combinatorics-7", sum(abs(c) for c in sp.Poly(var, p).coeffs()))

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if (v is None or isinstance(v, (str, sp.Basic))) else sp.nsimplify(v)) for k, v in V.items()}
V = {k: v for k, v in V.items() if v is not None}
finish("combinatorics-2/C2.10", V, LETTER)
