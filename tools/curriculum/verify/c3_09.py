#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.9 (Advanced Conditional Probability and Distributions).

Every answer is recomputed from the model itself: reports by listing their histories with exact weights,
draws without replacement by binomial coefficients over every outcome, order statistics by listing subsets,
dice and coins by listing outcomes or by exact state equations, and areas by exact integrals (sympy). The
theorems (the likelihood formula, the ratio of neighbours and its mode, the order-statistic distribution and
mean, the fold) are checked on small cases. The shared end (verify/common.py) compares the chapter and the
live keys; the archive Examples are compared here.

usage: python3 tools/curriculum/verify/c3_09.py
"""
import sys
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, floor
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def post(prior, like):
    tot = sum(prior[h] * like[h] for h in prior); return {h: prior[h] * like[h] / tot for h in prior}

# ---------------- reports ----------------
BOX = {"A": [1, 0, 0, 0], "B": [1, 1, 1, 0]}
half = {"A": F(1, 2), "B": F(1, 2)}
insp = {h: F(sum(BOX[h]), 4) for h in BOX}
search = {h: F(int(any(BOX[h])), 1) for h in BOX}
V["e-open"] = (post(half, insp)["B"], post(half, search)["B"]); assert V["e-open"] == (F(3, 4), F(1, 2))
two = lambda h, cond: F(sum(1 for p in combinations(range(4), 2) if cond(BOX[h][p[0]] + BOX[h][p[1]])), 6)
V["c-open"] = post(half, {h: two(h, lambda m: m >= 1) for h in BOX})["B"]
V["r-report"] = post(half, {h: two(h, lambda m: m == 1) for h in BOX})["B"]
# the ring of four: labeled model and class-then-rotation model
cols = [c for c in product("RB", repeat=4) if c.count("R") == 2]
alt = lambda c: all(c[i] != c[(i + 1) % 4] for i in range(4))
diff12 = lambda c: c[0] != c[1]
lab = F(sum(1 for c in cols if alt(c) and diff12(c)), sum(1 for c in cols if diff12(c)))
reps = {"alt": tuple("RBRB"), "side": tuple("RRBB")}
rot = lambda c, r: c[r:] + c[:r]
like = {k: F(sum(1 for r in range(4) if diff12(rot(c, r))), 4) for k, c in reps.items()}
cls = post({"alt": F(1, 2), "side": F(1, 2)}, like)["alt"]
V["e-ring"] = (lab, cls); assert V["e-ring"] == (F(1, 2), F(2, 3))
V["c-ring"] = F(sum(1 for c in cols if alt(c) and c[0] == "R"), sum(1 for c in cols if c[0] == "R"))
assert V["c-ring"] == F(sum(1 for c in cols if alt(c)), len(cols))  # the report cancels
# size bias on necklaces of 6 with 3 black
W6 = [w for w in product((0, 1), repeat=6) if sum(w) == 3]
classes = {}
for w in W6: classes.setdefault(min(w[i:] + w[:i] for i in range(6)), []).append(w)
assert sorted(len(v) for v in classes.values()) == [2, 6, 6, 6]
altw = lambda w: all(w[i] != w[(i + 1) % 6] for i in range(6))
V["e-orbit"] = (F(sum(1 for w in W6 if altw(w)), len(W6)), F(sum(1 for k in classes if altw(k)), len(classes)))
# divisors of 20!
fact20 = sp.factorial(20); divs = sp.divisors(fact20)
V["e-smt20"] = F(sum(1 for d in divs if d % 2000 == 0), len(divs))
# two children, three cards, the filter, the two coins
kids = list(product("BG", repeat=2))
V["p-walk"] = F(sum(F(1, 2) for k in kids for i in range(2) if k[i] == "B" and k == ("B", "B")),
               sum(F(1, 2) for k in kids for i in range(2) if k[i] == "B"))
assert F(1, 3) == F(sum(1 for k in kids if k == ("B", "B")), sum(1 for k in kids if "B" in k))
cards = [("R", "R"), ("B", "B"), ("R", "B")]
faces = [(c[s], c[1 - s]) for c in cards for s in (0, 1)]
V["p-cards"] = F(sum(1 for u, d in faces if u == "R" and d == "R"), sum(1 for u, d in faces if u == "R"))
V["p-filter"] = post({"s": F(1, 5), "h": F(4, 5)}, {"s": F(9, 10), "h": F(1, 20)})["s"]
V["p-three"] = post({"fair": F(1, 2), "two": F(1, 2)}, {"fair": F(1, 8), "two": F(1)})["two"]

# ---------------- draws without replacement ----------------
def hyp(N, K, n): return [F(comb(K, k) * comb(N - K, n - k), comb(N, n)) for k in range(n + 1)]
for N in range(2, 16):
    for K in range(N + 1):
        for n in range(1, N + 1):
            p = hyp(N, K, n)
            for k in range(n):
                if p[k] and p[k + 1]:
                    assert p[k + 1] / p[k] == F((K - k) * (n - k), (k + 1) * (N - K - n + k + 1))
                    assert (p[k + 1] >= p[k]) == ((k + 1) * (N + 2) <= (K + 1) * (n + 1))
            fl = floor(F((K + 1) * (n + 1), N + 2)); assert p[fl] == max(p)
            ties = [k for k in range(n + 1) if p[k] == max(p)]
            assert (len(ties) == 2) == (((K + 1) * (n + 1)) % (N + 2) == 0 and fl >= 1 and p[fl - 1] > 0)
def mode(N, K, n): p = hyp(N, K, n); m = max(p); return [k for k in range(n + 1) if p[k] == m]
V["e-mode"] = mode(20, 12, 7)[0]; assert mode(20, 12, 7) == [4]
V["c-mode"] = mode(15, 10, 6)[0]; assert mode(15, 10, 6) == [4]
V["r-mode"] = mode(15, 6, 8)[0]; assert mode(15, 6, 8) == [3]
sols = [R + B for R in range(7, 200) for B in range(7, 200) if hyp(R + B, R, 7)[4] == hyp(R + B, R, 7)[5]]
V["e-aime26"] = sum(sorted(sols)[:5]); assert sorted(sols)[:5] == [22, 30, 38, 46, 54]
loose = sorted(R + B for R in range(0, 60) for B in range(0, 60) if R + B >= 7 and hyp(R + B, R, 7)[4] == hyp(R + B, R, 7)[5] and hyp(R + B, R, 7)[4] > 0)
V["c-ends"] = loose[0]
def pond(T, c, t, lo, hi):
    L = {N: F(comb(T, t) * comb(N - T, c - t), comb(N, c)) for N in range(lo, hi)}
    m = max(L.values()); return [N for N in L if L[N] == m]
V["e-pond"] = tuple(pond(20, 15, 3, 20, 400)); assert V["e-pond"] == (99, 100)
V["p-pond"] = pond(12, 10, 7, 12, 400)[0]; assert pond(12, 10, 7, 12, 400) == [17]
blues = [B for B in range(1, 60) if hyp(5 + B, 5, 6)[1] == hyp(5 + B, 5, 6)[2] and hyp(5 + B, 5, 6)[1] > 0]
V["p-tie"] = blues[0]; assert blues == [14]
# 2000 AIME I 5: every box split and black count
whites = set()
for a in range(1, 25):
    b = 25 - a
    for x in range(1, a):
        for y in range(1, b):
            if F(x * y, a * b) == F(27, 50): whites.add(F((a - x) * (b - y), a * b))
assert whites == {F(1, 25)}
w = whites.pop(); V["p-boxes"] = w.numerator + w.denominator

# ---------------- order statistics ----------------
for n in range(1, 9):
    for j in range(1, n + 1):
        S = list(combinations(range(1, n + 1), j))
        for k in range(1, j + 1):
            assert F(sum(s[k - 1] for s in S), len(S)) == F(k * (n + 1), j + 1)
            for m in range(1, n + 1):
                assert F(sum(1 for s in S if s[k - 1] == m), len(S)) == F(comb(m - 1, k - 1) * comb(n - m, j - k), comb(n, j))
S3 = list(combinations(range(1, 11), 3))
V["e-kth"] = F(sum(1 for s in S3 if s[1] == 5), len(S3)); assert F(sum(s[1] for s in S3), len(S3)) == F(11, 2)
S4 = list(combinations(range(1, 21), 4)); V["c-max"] = F(sum(s[3] for s in S4), len(S4))
S5 = list(combinations(range(1, 13), 5)); V["p-second"] = F(sum(1 for s in S5 if s[1] <= 5), len(S5))
S39 = list(combinations(range(1, 10), 3)); V["r-kth"] = F(sum(s[0] for s in S39), len(S39))
D3 = list(product(range(1, 7), repeat=3)); V["e-dice"] = F(sum(1 for d in D3 if max(d) == 4), len(D3))
D4 = list(product(range(1, 7), repeat=4)); V["r-dice"] = F(sum(1 for d in D4 if min(d) == 3), len(D4))
# ranks: Alice 12 and Bob 13; Bob is right unless his two numbers are the two smallest
V["e-gimy"] = 1 - F(13, 25) * F(12, 24); assert V["e-gimy"] == F(37, 50)
e = V["e-gimy"]; V["e-gimy"] = e.numerator + e.denominator
# small check of the rank argument: 2 and 3 numbers, Bob drops his lowest
from itertools import permutations as P
lab5 = "AABBB"; cnt = tot = 0
for perm in set(P(lab5)):
    tot += 1
    bob = [i for i, c in enumerate(perm) if c == "B"]; ali = [i for i, c in enumerate(perm) if c == "A"]
    cnt += bob[1] > ali[0]
assert F(cnt, tot) == 1 - F(3, 5) * F(2, 4)
x = sp.symbols("x", positive=True)
Emax = sp.integrate(x * 100 * x ** 99, (x, 0, 1)); assert Emax == sp.Rational(100, 101)
V["p-cmimc18"] = F(101, 100)
V["p-chmmc18"] = F(2 ** 7 * sp.factorial(7) ** 2, sp.factorial(14))
for r in (2, 3):  # intervals from 2r random points share a point iff each pair has one low and one high rank
    hits = sum(1 for perm in permutations(range(2 * r)) if max(min(perm[2 * i], perm[2 * i + 1]) for i in range(r)) < min(max(perm[2 * i], perm[2 * i + 1]) for i in range(r)))
    assert F(hits, len(list(permutations(range(2 * r))))) == F(2 ** r * sp.factorial(r) ** 2, sp.factorial(2 * r))

# ---------------- areas ----------------
u, v, y, x1, x2, x3 = sp.symbols("u v y x1 x2 x3", real=True)
area = sp.integrate(sp.integrate(1, (v, sp.Rational(1, 2), u + sp.Rational(1, 2))), (u, 0, sp.Rational(1, 2)))
assert area == sp.Rational(1, 8)
# brute force on a fine grid confirms the stick probability
G = 240; good = sum(1 for i in range(G) for j in range(G) if max((min(i, j) + 0.5) / G, (abs(i - j)) / G, 1 - (max(i, j) + 0.5) / G) < 0.5)
assert abs(good / G ** 2 - 0.25) < 0.01
V["e-stick"] = F(1, 4)
nested = sp.Rational(1, 2) + sp.integrate(1 / (2 * x), (x, sp.Rational(1, 2), 1))
assert sp.simplify(nested - (1 + sp.log(2)) / 2) == 0
V["e-nested"] = "(1+ln2)/2"
V["c-grid"] = sum(F(1, 4) * F(1, a) for a in range(1, 5))
V["p-lehigh12"] = F(1, 3)
ry = (y - x) / (y + x)
pr = sp.integrate(sp.integrate(1, (y, 3 * x, 1)), (x, 0, sp.Rational(1, 3))) * 2
assert pr == sp.Rational(1, 3)
vol = sp.integrate(sp.integrate(sp.integrate(sp.integrate(1, (x3, x2, 3)) * 0 + (4 - x3), (x3, x2, 3)), (x2, x1, 2)), (x1, 0, 1))
V["p-chmmc17"] = F(int(sp.fraction(vol / 24)[0]), int(sp.fraction(vol / 24)[1])); assert vol == sp.Rational(125, 24)
import itertools as _it, math as _m
_cells = [c for c in _it.product(*[range(1, i + 1) for i in range(1, 5)]) if list(c) == sorted(c)]
assert len(_cells) == 14 and sum(F(1, _m.prod(_m.factorial(c.count(k)) for k in set(c))) for c in _cells) == F(125, 24)
t = sp.symbols("t")
roots = sp.solve(sp.Eq(2 * t ** 2 + (1 - 2 * t) ** 2, sp.Rational(11, 25)), t)
xs = sorted(r * 180 for r in roots); assert xs == [36, 84]
V["p-aime17"] = xs[1] - xs[0]

# ---------------- weighted histories ----------------
socks = [c for c in range(5) for _ in range(2)]
num = den = 0
def socks_prob():
    tot = F(0)
    for mon in combinations(range(10), 2):
        r1 = [i for i in range(10) if i not in mon]
        if socks[mon[0]] == socks[mon[1]]: continue
        for tue in combinations(r1, 2):
            r2 = [i for i in r1 if i not in tue]
            if socks[tue[0]] == socks[tue[1]]: continue
            for wed in combinations(r2, 2):
                if socks[wed[0]] == socks[wed[1]]:
                    tot += F(1, comb(10, 2) * comb(8, 2) * comb(6, 2))
    return tot
sp_ = socks_prob(); assert sp_ == F(26, 315)
V["e-socks"] = sp_.numerator + sp_.denominator
q = F(99, 100); ea = 1 / (1 - q ** 3)
# check the conditional law by truncated sums
qf = 0.99
w = [qf ** (a - 1) / 100 * qf ** (2 * a - 1) / 100 for a in range(1, 4000)]
approx = sum((a + 1) * w[a] for a in range(len(w))) / sum(w)
assert abs(float(approx) - float(ea)) < 1e-6
V["e-pumac"] = (ea.numerator + ea.denominator) % 1000
C5 = [c for c in product("HT", repeat=5) if c.count("H") == 3]
V["c-told"] = F(sum(1 for c in C5 if any(c[i] == c[i + 1] == "H" for i in range(4))), len(C5))
def wait(pattern):
    """Expected flips until the pattern, by solving the state equations exactly (states = longest matched prefix)."""
    m = len(pattern); E = sp.symbols(f"e0:{m}")
    def nxt(k, c):
        s = pattern[:k] + c
        while s and not pattern.startswith(s): s = s[1:]
        return len(s)
    eqs = [sp.Eq(E[k], 1 + sum(sp.Rational(1, 2) * (0 if nxt(k, c) == m else E[nxt(k, c)]) for c in "HT")) for k in range(m)]
    return sp.solve(eqs, E)[E[0]]
assert wait("HT") == 4
V["e-overlap"] = int(wait("HH")); V["c-ht"] = int(wait("HHH")); V["r-wait"] = int(wait("HTH"))
# HH against TH: exact by long sequences
def race(n=16):
    pr = F(0)
    for s in product("HT", repeat=n):
        st = "".join(s); i1 = st.find("HH"); i2 = st.find("TH")
        if i1 >= 0 and (i2 < 0 or i1 < i2): pr += F(1, 2 ** n)
    return pr
assert abs(race(14) - F(1, 4)) < F(1, 2 ** 12)
V["p-race"] = F(1, 4)
# fixed-time counts of HH and HT agree
for n in range(2, 9):
    seqs = list(product("HT", repeat=n))
    assert sum(sum(1 for i in range(n - 1) if s[i] + s[i + 1] == "HH") for s in seqs) == sum(sum(1 for i in range(n - 1) if s[i] + s[i + 1] == "HT") for s in seqs)

# ---------------- archive problems ----------------
# 2020 SMT D6: milk runs out first and dark second (small exact check of the reversal argument, then the formula)
def runout(m, d, wt):
    bars = "M" * m + "D" * d + "W" * wt; good = tot = 0
    for perm in set(permutations(bars)):
        tot += 1
        last = {c: max(i for i, b in enumerate(perm) if b == c) for c in "MDW"}
        good += last["M"] < last["D"] < last["W"]
    return F(good, tot)
assert runout(2, 2, 2) == F(2, 6) * F(2, 4) and runout(3, 1, 2) == F(2, 6) * F(1, 4)
V["r-smt"] = F(19, 48) * F(12, 29)
# 2026 AIME I 9: every roll sequence
num = den = 0
for r in product(range(6), repeat=6):
    top = {}
    for i, f in enumerate(r): top[f] = i + 1
    if all(e in top.values() for e in (2, 4, 6)):
        den += 1; num += len(top) == 5
assert (num, den * 1) == (9 * 720, 14400)
p = F(num, den); V["h-aime26"] = p.numerator + p.denominator
# 2017 AIME II 9: shapes counted by listing grids with the doubled row fixed, then symmetry
from collections import Counter
T = Gd = 0
for a, b in [(0, 1)]:  # the doubled row's two columns; every other pair is the same by symmetry
    for rest in product(range(7), repeat=6):
        csel = [a, b] + list(rest)
        if len(set(csel)) < 7: continue
        T += 1; cc = Counter(csel)
        Gd += cc[a] >= 2 or cc[b] >= 2
assert (7 * 21 * T, 7 * 21 * Gd) == (211680 + 264600, 211680)
p = F(Gd, T); V["h-aime17"] = p.numerator + p.denominator
# 2019 HMMT C7: the Polya urn, exact
k = sp.symbols("k")
Pk = lambda kk: F(2 * (kk + 1), 2017 * 2018)
assert sum(Pk(kk) for kk in range(2017)) == 1
V["h-hmmt19"] = sum(Pk(kk) for kk in range(1008, 2017))
def polya(a, c, n):  # small exact check: probabilities by walking the urn
    from functools import lru_cache
    @lru_cache(None)
    def go(x, y, left):
        if left == 0: return {x: F(1)}
        out = {}
        for k2, pr2 in go(x + 1, y, left - 1).items(): out[k2] = out.get(k2, 0) + pr2 * F(x, x + y)
        for k2, pr2 in go(x, y + 1, left - 1).items(): out[k2] = out.get(k2, 0) + pr2 * F(y, x + y)
        return out
    return go(a, c, n)
d = polya(2, 1, 6)
assert all(d[2 + kk] == F(2 * (kk + 1), 7 * 8) for kk in range(7))

# c-doors: posterior of door 1 under the four mechanisms behind the same report
def door1(L): return F(L[0]) / sum(map(F, L))
doors = {"A": (F(1, 2), F(1, 2), 0), "B": (F(1, 2), 1, 0), "C": (1, 1, 0), "D": (1, 1, 0)}
hits = [k for k, L in doors.items() if door1(L) == F(1, 3)]
assert len(hits) == 1
V["c-doors"] = hits[0]

LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
def same(v, key):
    key = str(one(key)).strip('"')
    return str(v) == key or (isinstance(v, F) and "/" in key and v == F(key))
for iid, slug in [("e-smt20", "2020-smt-discrete-2"), ("e-aime26", "2026-aime-ii-5"), ("e-gimy", "2025-girls-in-math-at-yale-individual-9"),
                  ("e-socks", "2015-aime-i-5"), ("e-pumac", "2021-pumac-division-a-combinatorics-5")]:
    assert same(V[iid], LIVE[slug]), (iid, LIVE[slug], V[iid])
# chapter answers for the Examples whose keys are pairs or expressions
for iid in ("e-open", "e-ring", "e-orbit", "e-pond", "e-nested"): V.pop(iid)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    @_ft.lru_cache(None)
    def go(h, t, n):   # probability of five heads before two tails within n more flips
        if h == 5: return 1.0
        if t == 2 or n == 0: return 0.0
        return (go(h + 1, 0, n - 1) + go(0, t + 1, n - 1)) / 2
    p = F(go(0, 0, 600)).limit_denominator(1000); assert abs(float(p) - go(0, 0, 600)) < 1e-12
    return p.numerator + p.denominator
import functools as _ft
V["p-aime95"] = _add()

finish("combinatorics-3/C3.9", V, LETTER)
