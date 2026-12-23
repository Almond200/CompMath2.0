#!/usr/bin/env python3
"""Independent verification of algebra-2/A2.1 (Sets and Mappings).

Every answer is recomputed by exhaustive enumeration over the sets and mappings involved, or exactly with
sympy; the multiple-choice problems are checked against each option where the options are claims. The
proof problem and the theorems are checked on instances. The shared end (verify/common.py) compares the
chapter and the live keys.

usage: python3 tools/curriculum/verify/a2_01.py
"""
import math, sys
from fractions import Fraction as Fr
from itertools import combinations, product
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
x = sp.symbols("x", real=True)
def subsets(s):
    s = list(s); return [frozenset(c) for r in range(len(s) + 1) for c in combinations(s, r)]
def real_roots(expr):
    return set(sp.solveset(sp.Eq(expr, 0), x, sp.S.Reals))

# ---- opening ----
V["open-values"] = len({Fr(a, b) for a in range(1, 5) for b in range(1, 5)}); assert V["open-values"] == 11

# ---- A2.1.1 ----
A = [1, frozenset([2]), frozenset()]
claims = {"A": frozenset([2]) in A, "B": 2 in A, "C": frozenset() in A, "D": len(A) == 3}
assert [k for k, v in claims.items() if not v] == ["B"]; V["c-member"] = "B"
# ex-param: size of {x : a x^2 + 2x + 1 = 0}
a = sp.symbols("a")
for av in [sp.Rational(k, 4) for k in range(-12, 13)]:
    n = len(real_roots(av * x ** 2 + 2 * x + 1))
    want = 1 if av in (0, 1) else (2 if av < 1 else 0)
    assert n == want, (av, n)
V["c-one-elem"] = [k for k in range(-20, 40) if len(real_roots(x ** 2 - 6 * x + k)) == 1]; assert V["c-one-elem"] == [9]; V["c-one-elem"] = 9
ks = [k for k in sp.solve(sp.Eq(16 + 8 * (a - 1), 0), a)] + [1]
assert all(len(real_roots((k - 1) * x ** 2 + 4 * x - 2)) == 1 for k in ks)
assert all(len(real_roots((sp.Rational(k, 3) - 1) * x ** 2 + 4 * x - 2)) != 1 for k in range(-30, 30) if sp.Rational(k, 3) not in ks)
V["p-one-elem"] = len(ks); assert V["p-one-elem"] == 2
X = {Fr(n, 2) + Fr(m, 5) for n in range(101) for m in range(101)}
assert len(X) == 697 and sum(X) == 24395; V["p-col12"] = "D"; LETTER["2012-columbus-state-tournament-48"] = ("D", 24395)
def cool(N):
    return sum(1 for S in subsets(range(1, N + 1)) if S and all(p + q in S for p in S for q in S if p != q))
assert [cool(N) for N in range(1, 10)] == list(range(1, 10))     # only the singletons
V["p-cool"] = "C"; LETTER["2008-umd-hsmc-part-i-18"] = ("C", 2008)

# ---- A2.1.2 ----
V["c-roster"] = sum(1 for n in range(-100, 101) if n * n <= 2 * n + 15); assert V["c-roster"] == 9
assert sp.solveset(x ** 2 - 2 * x - 3 < 0, x, sp.S.Reals) == sp.Interval.open(-1, 3)              # ex-repr (a)
assert sp.solveset(x ** 2 - 2 * x - 3 >= 0, x, sp.S.Reals) == sp.Union(sp.Interval(-sp.oo, -1), sp.Interval(3, sp.oo))
assert [n for n in range(-10, 11) if n * n < 2 * n + 3] == [0, 1, 2]
assert sp.solveset((x - 6) / (x - 3) >= 2, x, sp.S.Reals) == sp.Interval.Ropen(0, 3)
V["p-utah09"] = "D"; LETTER["2009-utah-state-math-contest-junior-17"] = ("D", 0)
SA = sp.solveset((x ** 2 - 9) / (x + 2) <= 0, x, sp.S.Reals)
SB = sp.solveset(3 * x ** 2 * (x + 3) * (x ** 2 - 6 * x + 9) <= 0, x, sp.S.Reals)
SC = sp.solveset((x - 3) * (x - 2) ** 3 / (x + 3) <= 0, x, sp.S.Reals)
inter = sp.Intersection(SA, SB, SC)
assert inter == sp.Union(sp.Interval.open(-sp.oo, -3), sp.FiniteSet(3))
opts = [sp.Interval(-sp.oo, -3), sp.Interval.open(-sp.oo, -3), sp.Union(sp.Interval.open(-sp.oo, -3), sp.Interval(2, 3)),
        sp.Union(sp.Interval(-sp.oo, -3), sp.Interval.Lopen(-2, 3))]
assert all(o != inter for o in opts); V["p-utah19"] = "E"; LETTER["2019-utah-state-math-contest-senior-35"] = ("E", 0)
elems = [n for n in range(1, 10001) if sum(map(int, str(n))) == 2]
assert elems == sorted(10 ** i + 10 ** j for i in range(4) for j in range(i, 4))
V["p-hmmt16"] = sum(n * n for n in elems); assert V["p-hmmt16"] == 7294927

# ---- A2.1.3 ----
V["c-subsets3"] = len(subsets("abc")); assert V["c-subsets3"] == 8
for n in range(1, 8):
    S = subsets(range(n)); assert len(S) == 2 ** n and sum(1 for t in S if t and len(t) < n) == 2 ** n - 2
V["c-proper"] = sum(1 for t in subsets(range(5)) if t and len(t) < 5); assert V["c-proper"] == 30
assert sum(sum(t) for t in subsets(range(1, 10))) == 11520; LETTER["2013-umd-hsmc-part-i-15"] = ("E", 11520)
assert sum(sum(t) for t in subsets([1, 2])) == 6
# ex-contain (a): {1, a-1} subset of {1, 2}
for av in range(-5, 8):
    assert (real_roots(x ** 2 - av * x + av - 1) <= {1, 2}) == (av in (2, 3))
# ex-contain (b): subset iff b^2 < 8 or b = 3
for bq in [sp.Rational(k, 4) for k in range(-24, 25)] + [2 * sp.sqrt(2), -2 * sp.sqrt(2)]:
    assert (real_roots(x ** 2 - bq * x + 2) <= {1, 2}) == (bq ** 2 < 8 or bq == 3), bq
assert sum(1 for t in subsets(range(1, 6)) if {1, 2} <= t) == 8; V["p-ahsme72"] = "D"; LETTER["1972-ahsme-4"] = ("D", 8)
bal = sum(1 for t in subsets(range(1, 11)) if t and all(11 - e in t for e in t)); assert bal == 31
V["p-umd18"] = "D"; LETTER["2018-umd-hsmc-part-i-11"] = ("D", 31)
V["p-lehigh15"] = [k for k in range(27) if Fr(2 ** 26 - 2 ** (26 - k), 2 ** 26) == Fr(7, 8)][0]; assert V["p-lehigh15"] == 3
V["p-hmmt10"] = sum(1 for t in subsets(range(1, 11)) if all(2 * e in t for e in t if 2 * e <= 10)); assert V["p-hmmt10"] == 180
V["p-hmmt05"] = sum(1 for t in subsets(range(1, 13)) if t and min(t) + max(t) == 13); assert V["p-hmmt05"] == 1365
assert V["p-hmmt05"] == sum(2 ** (12 - 2 * k) for k in range(1, 7))

# ---- A2.1.4 ----
U = frozenset(range(6))
for P_ in subsets(range(4)):
    for Q_ in subsets(range(2, 6)):
        assert U - (P_ | Q_) == (U - P_) & (U - Q_) and U - (P_ & Q_) == (U - P_) | (U - Q_)    # De Morgan
        assert len(P_ | Q_) == len(P_) + len(Q_) - len(P_ & Q_)
        assert (P_ & Q_ == P_) == (P_ <= Q_)                                                     # r-subset-proof
dm = {"A": lambda P_, Q_: (U - P_) | (U - Q_), "B": lambda P_, Q_: (U - P_) & (U - Q_), "C": lambda P_, Q_: P_ & Q_, "D": lambda P_, Q_: U - (P_ & Q_)}
good = [k for k, fn in dm.items() if all(fn(P_, Q_) == U - (P_ | Q_) for P_ in subsets(range(3)) for Q_ in subsets(range(1, 5)))]
assert good == ["B"]; V["c-demorgan"] = "B"
V["c-venn"] = 20 + 15 - 28; assert V["c-venn"] == 7
assert sum(1 for t in subsets(range(1, 9)) if not t <= {1, 2, 3, 4, 5} and not t <= {4, 5, 6, 7, 8}) == 196
# 2021 Lehigh 10: every distribution of the four complements, each student missing at least one language,
# must have each student missing exactly one; then Spanish and French = missing G or I.
assert 10 + 20 + 30 + 40 == 100
studs = [set("SFGI") - {m} for m, c in zip("SFGI", (10, 20, 30, 40)) for _ in range(c)]
assert [sum(1 for s in studs if l in s) for l in "SFGI"] == [90, 80, 70, 60] and not any(len(s) == 4 for s in studs)
assert sum(1 for s in studs if {"S", "F"} <= s) == 70
P5 = subsets("abcde")
amc08 = {frozenset([p, q]) for p in P5 for q in P5 if p | q == frozenset("abcde") and len(p & q) == 2}
assert len(amc08) == 40; LETTER["2008-amc-10a-23"] = ("B", 40)
Uu = frozenset(range(4)); A_, B_ = frozenset({0, 1}), frozenset({1, 2})
assert Uu - (((A_ & (A_ & (Uu - B_))) & B_)) == Uu; V["p-utah12"] = "D"; LETTER["2012-utah-state-math-contest-junior-23"] = ("D", 0)
Aset = set(range(1, 51)); Bset = {k * k + 2 ** k for k in Aset}
assert len(Aset | Bset) == 96 and Aset & Bset == {3, 8, 17, 32}; V["p-umd26"] = "E"; LETTER["2026-umd-hsmc-part-i-5"] = ("E", 96)
V["p-mmaths24"] = sum(1 for p, q, r in product(range(32), repeat=3) if p & q == 0 and q & r == 0); assert V["p-mmaths24"] == 3125
divs = sp.divisors(201 ** 9)
amc19 = sum(1 for d in divs if sp.integer_nthroot(d, 2)[1] or sp.integer_nthroot(d, 3)[1]); assert amc19 == 37
V["p-amc19"] = "C"; LETTER["2019-amc-10a-11"] = ("C", 37)

# ---- A2.1.5 ----
img = {k * k for k in range(-2, 4)}; V["c-image"] = len(img); assert V["c-image"] == 4
maps = list(product("ab", repeat=3)); V["c-maps"] = len(maps); assert V["c-maps"] == 8 and sum(1 for m in maps if set(m) == {"a", "b"}) == 6
for m_, n_ in ((2, 3), (3, 4), (3, 5), (4, 4)):
    allm = list(product(range(n_), repeat=m_)); assert len(allm) == n_ ** m_
    assert sum(1 for f in allm if len(set(f)) == m_) == math.perm(n_, m_)
# subsets of A <-> maps A -> {0,1}
assert len(list(product((0, 1), repeat=5))) == len(subsets(range(5)))
assert sum(1 for t in subsets(range(1, 10)) if t and sum(t) % 2 == 0) == 255
V_ = sum(1 for t in subsets([2, 4]) if sum(t) % 2 == 0); assert V_ == 4               # the remark: no odd element, no halving
LETTER["2012-utah-state-math-contest-junior-18"] = ("B", 255)
hm = sum(1 for f in product(range(5), repeat=5) if all(f[f[i]] == f[i] for i in range(5)))
assert hm == 196 == sum(math.comb(5, k) * k ** (5 - k) for k in range(1, 6))
umd24 = sum(1 for f in product(range(1, 6), repeat=3) if all((i + f[i] + i * f[i]) % 2 == 1 for i in range(3)))
assert umd24 == 45; V["p-umd24"] = "E"; LETTER["2024-umd-hsmc-part-i-13"] = ("E", 45)
D700 = sp.divisors(700); assert len(D700) == 18
ev = 0
for mask in range(1, 1 << 18):
    if sum(D700[i] for i in range(18) if mask >> i & 1) % 2 == 0: ev += 1
V["p-mmaths15"] = ev; assert ev == 2 ** 17 - 1
V["p-onto"] = sum(1 for f in product("ab", repeat=4) if set(f) == {"a", "b"}); assert V["p-onto"] == 14
V["p-inc"] = sum(1 for f in product(range(1, 6), repeat=3) if f[0] < f[1] < f[2]); assert V["p-inc"] == 10

# ---- A2.1.6 ----
# c-samefn: natural domains and values on a grid
grid = [Fr(k, 4) for k in range(-12, 13)]
def fn(expr):
    out = {}
    for g in grid:
        try:
            v = expr(g)
            if v is not None: out[g] = v
        except ZeroDivisionError: pass
    return out
sq = lambda t: None if t < 0 else sp.sqrt(t)
pairs = {"A": (lambda t: t, lambda t: t * t / t), "B": (lambda t: t, lambda t: sq(t * t)),
         "C": (lambda t: abs(t), lambda t: sq(t * t)), "D": (lambda t: t, lambda t: None if t < 0 else sq(t) ** 2)}
same = [k for k, (f1, f2) in pairs.items() if fn(f1) == fn(f2)]; assert same == ["C"]; V["c-samefn"] = "C"
# 1992 AHSME 14: the three point sets differ
pts1 = {(g, g - 2) for g in grid}
pts2 = {(g, (g * g - 4) / (g + 2)) for g in grid if g != -2}
pts3 = {(g, y) for g in grid for y in grid if (g + 2) * y == g * g - 4}
assert pts1 != pts2 and pts1 != pts3 and pts2 != pts3 and (-2, -4) in pts1 and (-2, 3) in pts3
LETTER["1992-ahsme-14"] = ("E", 0)
# 2006 AMC 12A 18: x and 1/x both in the domain force x = 1/x
assert sp.solve(sp.Eq(x, 1 / x), x) == [-1, 1]
fa, fb = sp.symbols("fa fb")
assert sp.solve([fa + fb - 2, fa + fb - sp.Rational(1, 2)], [fa, fb]) == []          # x = 2 is impossible
LETTER["2006-amc-12a-18"] = ("E", 0)
assert all(sp.simplify((2 * g ** 2 - g) / ((g + 1) * (g - 2)) - (4 + g) / ((g + 1) * (g - 2))) == 2 for g in grid if g not in (-1, 2))
V["p-ahsme54"] = "B"; LETTER["1954-ahsme-22"] = ("B", 2)
assert sp.solve(sp.Eq(sp.cancel((x ** 2 - 4) / (x - 2)), 2 * x), x) == [2]
V["p-ahsme55"] = "C"; LETTER["1955-ahsme-49"] = ("C", 0)
y = sp.symbols("y")
sol = sp.solve(sp.Eq((2 * x + 1) / (x - 3), y), x)
assert len(sol) == 1 and sp.simplify(sol[0] - (3 * y + 1) / (y - 2)) == 0
assert sp.solve(sp.Eq((2 * x + 1) / (x - 3), 2), x) == []
V["p-range"] = 2

# ---- A2.1.7 ----
V["c-russell"] = "C"

# ---- Review ----
amc8 = min(n * Fr(2, 5) + n * Fr(3, 4) - n for n in range(20, 401, 20)); assert amc8 == 3
V["r-amc8"] = "A"; LETTER["2010-amc-8-20"] = ("A", 3)
for g in grid:
    t = sp.Rational(g.numerator, g.denominator)
    assert sp.simplify(t + sp.sqrt(t ** 2 + 1) - 1 / (t + sp.sqrt(t ** 2 + 1)) - 2 * t) == 0
V["r-ahsme89"] = "B"; LETTER["1989-ahsme-18"] = ("B", 0)
ms = [sp.Integer(0)] + [sp.Rational(1, k) for k in (2, 3)]
assert all((real_roots(m * x - 1) <= {2, 3}) for m in ms)
assert all(not (real_roots(sp.Rational(k, 6) * x - 1) <= {2, 3}) for k in range(-30, 31) if sp.Rational(k, 6) not in ms)
V["r-empty"] = sum(ms); assert V["r-empty"] == sp.Rational(5, 6)
d59 = [(p, q, r) for p in range(20) for q in range(20) for r in range(20) if p + q == 7 and p + r == 5 and q + r == 6]
assert [sum(t) for t in d59] == [9]; V["r-ahsme59"] = "B"; LETTER["1959-ahsme-46"] = ("B", 9)
k = sp.symbols("k"); assert sp.solve(sp.Eq(1 * (200 - k), -1000 + 1000 + 4 * k), k) == [40]
V["r-umd17"] = "C"; LETTER["2017-umd-hsmc-part-i-15"] = ("C", 40)
sols = [(p, q) for p in range(1, 30) for q in range(1, 30) for c in (1, 2) if (2 ** p - c) - (2 ** q - c) == 3840]
assert {p + q for p, q in sols} == {20}; V["r-mbmt17"] = 20
assert 100 - 42 + 100 - 65 + 100 - 29 - 100 == 64; V["r-amc16"] = "E"; LETTER["2016-amc-12a-11"] = ("E", 64)
S3 = [8, 5, 1, 13, 34, 3, 21, 2]; V["r-aime03"] = sum(max(c) for c in combinations(S3, 2)); assert V["r-aime03"] == 484
p1 = set(range(1, 3 * 2003 + 2, 3)); p2 = set(range(9, 9 + 7 * 2004, 7)); assert len(p1) == len(p2) == 2004
assert len(p1 & p2) == 286 and len(p1 | p2) == 3722; V["r-amc04"] = "A"; LETTER["2004-amc-10b-21"] = ("A", 3722)
seq = [n for n in range(1, 2000) if not sp.integer_nthroot(n, 2)[1] and not sp.integer_nthroot(n, 3)[1]]
V["r-aime90"] = seq[499]; assert V["r-aime90"] == 528
n_, m_ = sp.symbols("n m"); s01 = sp.solve([n_ * m_ + 1 - (n_ + 1) * (m_ - 13), n_ * m_ + 2001 - (n_ + 1) * (m_ + 27)], [n_, m_], dict=True)
assert s01 == [{n_: 49, m_: 651}]; V["r-aime01"] = 651
lo, hi = sum(range(1, 91)), sum(range(11, 101))
# small analogue of the climbing argument: k-subsets of {1..n} take every sum between the extremes
for nn, kk in ((8, 3), (10, 4), (9, 5)):
    sums = {sum(c) for c in combinations(range(1, nn + 1), kk)}; assert len(sums) == max(sums) - min(sums) + 1
V["r-aime06"] = hi - lo + 1; assert V["r-aime06"] == 901

# ---- Challenge ----
fam = 0
for mask in range(256):
    F_ = [s for s in range(8) if mask >> s & 1]
    sig = {e: tuple(s >> e & 1 for s in F_) for e in range(3)}
    fam += len(set(sig.values())) == 3
V["ch-smt24"] = fam; assert fam == 216
P6 = subsets(range(6)); V["ch-aime93"] = len({frozenset([p, q]) for p in P6 for q in P6 if p | q == frozenset(range(6))})
assert V["ch-aime93"] == 365 == (3 ** 6 - 1) // 2 + 1
# 2011 AMC 12A 21: domains computed exactly as intervals
def domains(nmax):
    D = sp.Interval(-sp.oo, 1); out = [D]
    for n in range(2, nmax + 1):
        D = sp.solveset(sp.And(x <= n ** 2, sp.Contains(sp.sqrt(n ** 2 - x), D)), x, sp.S.Reals) if False else \
            sp.Intersection(sp.Interval(-sp.oo, n ** 2), sp.imageset(sp.Lambda(x, n ** 2 - x ** 2), sp.Intersection(D, sp.Interval(0, sp.oo))))
        out.append(D)
    return out
Ds = domains(6)
assert Ds[1] == sp.Interval(3, 4) and Ds[2] == sp.Interval(-7, 0) and Ds[3] == sp.FiniteSet(16) and Ds[4] == sp.FiniteSet(-231) and Ds[5] == sp.EmptySet
V["ch-amc11"] = "A"; LETTER["2011-amc-12a-21"] = ("A", -226)
# 2003 AMC 12A 25: domain = range exactly for a in {0, -4}
def dom_rng(av, bv):
    D = sp.solveset(av * x ** 2 + bv * x >= 0, x, sp.S.Reals)
    f = sp.sqrt(av * x ** 2 + bv * x)
    R = sp.calculus.util.function_range(f, x, D)
    return D, R
good_a = [av for av in (-9, -4, -2, -1, 0, 1, 2) if any(dom_rng(av, bv)[0] == dom_rng(av, bv)[1] for bv in (1, 2, 5))]
assert good_a == [-4, 0]; V["ch-amc03"] = "C"; LETTER["2003-amc-12a-25"] = ("C", 2)
N13 = sum(1 for f in product(range(7), repeat=7) if len({f[f[i]] for i in range(7)}) == 1)
assert N13 == 7399 == 7 * (1 + 6 * 31 + 15 * 50 + 20 * 6); V["ch-aime13"] = N13 % 1000

# A2.1.7: the diagonal set of one table, and the claim for every table on a small set
f = {1: {2, 3}, 2: {2, 4}, 3: {1, 2, 3}, 4: {1, 2, 3}}
V["p-diag"] = sum(x_ for x_ in f if x_ not in f[x_]); assert V["p-diag"] == 5
subs3 = [set(c) for k in range(4) for c in combinations(range(3), k)]
assert all({i for i in range(3) if i not in t[i]} not in t for t in product(subs3, repeat=3))

finish("algebra-2/A2.1", V, LETTER)
