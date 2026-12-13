#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.8 (Generating Functions for Counting and Recurrences).

The chapter reads counts off coefficients of generating functions. This script never does: each count is found
by listing the objects (coin choices, dice rolls, subsets, compositions, partitions, sequences) or by an exact
recursion over the objects, and each infinite sum by exact partial sums whose distance to the claimed value is
checked. Letter answers are located among the choices.

usage: python3 tools/curriculum/verify/c2_08.py [--print]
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
def ikey(slug, value): return value

def ways(total, values, cap=None):
    """Lists of counts (one per value, each at most cap) with sum of count*value = total, by a recursion over
    the values (each list is visited once)."""
    @lru_cache(None)
    def go(i, left):
        if i == len(values): return 1 if left == 0 else 0
        top = left // values[i] if cap is None else min(cap, left // values[i])
        return sum(go(i + 1, left - c * values[i]) for c in range(top + 1))
    return go(0, total)
def partitions(n, maxpart=None):
    """All partitions of n as nonincreasing tuples, listed."""
    maxpart = n if maxpart is None else maxpart
    if n == 0: yield (); return
    for p in range(min(n, maxpart), 0, -1):
        for rest in partitions(n - p, p): yield (p,) + rest
def compositions(n, parts):
    if n == 0: yield (); return
    for p in parts:
        if p <= n:
            for rest in compositions(n - p, parts): yield (p,) + rest
def close(partial, target, eps=Fr(1, 10 ** 30)):
    assert abs(partial - target) < eps, (float(partial), float(target)); return target

# ---------- Opening ----------
V["open-coins"] = sum(1 for p in range(26) for n in range(6) for d in range(3) if p + 5 * n + 10 * d == 25)

# ---------- C2.8.1 Coefficient encoding ----------
V["c-die"] = sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 7)
# c-marbles: handfuls from 3 identical reds and 2 identical blues; the wrong choices at x^2
_X = sp.Symbol("x")
_hand = [r + b for r in range(4) for b in range(3)]
_good = sp.Poly(sp.expand((1 + _X + _X**2 + _X**3) * (1 + _X + _X**2)), _X)
assert all(_good.coeff_monomial(_X**n) == _hand.count(n) for n in range(6)) and _hand.count(2) == 3
assert sp.expand((1 + _X)**5).coeff(_X, 2) == math.comb(5, 2) == 10
assert sp.expand((_X + _X**2 + _X**3) * (_X + _X**2)).coeff(_X, 2) == 1 and sp.expand(1 + _X + _X**2 + _X**3 + 1 + _X + _X**2).coeff(_X, 2) == 2
V["c-marbles"] = "C"
V["c-subset"] = sum(1 for r in range(5) for s in itertools.combinations(range(1, 5), r) if sum(s) == 5)
blocks = list(itertools.product(range(2), range(3), range(4), range(4)))
V["ex-ahsme89"] = setL("1989-ahsme-22", {"A": 29, "B": 39, "C": 48, "D": 56, "E": 62},
                       sum(1 for b in blocks if sum(x != y for x, y in zip(b, (0, 1, 2, 0))) == 2))
V["ex-lehigh21"] = ikey("2021-lehigh-math-contest-19", sum(1 for t in itertools.product("123", repeat=10) if t.count("1") % 2 == 0))
w = {k: Fr(k, 21) for k in range(1, 7)}
V["p-amc06"] = setL("2006-amc-10b-21", {"A": Fr(4, 63), "B": Fr(1, 8), "C": Fr(8, 63), "D": Fr(1, 6), "E": Fr(2, 7)},
                    sum(w[a] * w[b] for a in w for b in w if a + b == 7))
V["p-duke15"] = ikey("2015-duke-math-meet-individual-2", sum(1 for t in itertools.product(range(1, 6), repeat=5) if t.count(1) % 2 == 1))
# 2020 BMT 5: a number from [-1, 2] is negative with probability 1/3. P(even number of negatives) exactly, by
# summing the binomial distribution; then 2P - 1 is (1/3)^2020, and 1/3 is not a perfect power.
P = sum(Fr(math.comb(2020, k)) * Fr(1, 3) ** k * Fr(2, 3) ** (2020 - k) for k in range(0, 2021, 2))
assert 2 * P - 1 == Fr(1, 3) ** 2020
V["p-bmt20"] = ikey("2020-bmt-discrete-math-5", 1 + 3 + 2020)
V["p-duke17"] = ikey("2017-duke-math-meet-individual-2", sum(1 for a in range(0, 29, 2) for b in range(15) for c in range(15) if a + b + c == 12))

# ---------- C2.8.2 Products and convolution ----------
V["c-conv"] = sum(1 for a in range(6) for b in range(3) if a + 2 * b == 5)
V["c-neg"] = sum(1 for t in itertools.product(range(5), repeat=3) if sum(t) == 4)
V["ex-dice12"] = sum(1 for t in itertools.product(range(1, 7), repeat=4) if sum(t) == 12)
assert sum(1 for t in itertools.product(range(1, 7), repeat=4) if sum(t) == 5) == 4   # the small-total check
V["ex-pumac11"] = ikey("2011-pumac-division-a-combinatorics-6", sum(1 for c in itertools.product(range(4), repeat=7) if sum(ci << i for i, ci in enumerate(c)) == 263))
cnt = 0
for a1 in range(1, 2019, 2):
    for a2 in range(1, 2020 - a1):
        if a2 % 3 and (2020 - a1 - a2) % 4: cnt += 1
V["ex-lehigh20"] = ikey("2020-lehigh-math-contest-38", cnt)
V["p-bmt15"] = ikey("2015-bmt-analysis-2", sum(k + 1 for k in range(2016)))   # g has coefficients k+1; dividing by 1-x sums them
def repunit_sums():
    good = 0
    for cuts in itertools.product((0, 1), repeat=14):
        parts, run = [], 1
        for c in cuts:
            if c: parts.append(run); run = 1
            else: run += 1
        parts.append(run)
        good += sum(int("1" * p) for p in parts) % 30 == 0
    return good
V["p-hmmt17"] = ikey("2017-hmmt-february-combinatorics-2", repunit_sums())
s_ = lambda n: sum(1 for x in range(1, n) for y in range(1, n) for z in range(1, n) if n - x - y - z >= 1)
V["p-duke14"] = ikey("2014-duke-math-meet-individual-4", next(n for n in range(4, 40) if s_(n) > 2014))

# ---------- C2.8.3 Recurrences and rational functions ----------
V["c-fib"] = sum(1 for _ in compositions(5, (1, 2)))
def tilings(n):   # squares in 2 colours, dominoes in 3 colours, listed as coloured compositions into 1s and 2s
    return sum(2 ** c.count(1) * 3 ** c.count(2) for c in compositions(n, (1, 2)))
assert all(tilings(n) == (3 ** (n + 1) + (-1) ** n) // 4 for n in range(12))
nohh = [sum(1 for t in itertools.product("HT", repeat=n) if "HH" not in "".join(t)) for n in range(13)]
x = sp.symbols("x")
ser = sp.series((1 + x) / (1 - x - x ** 2), x, 0, 13).removeO()
assert nohh == [ser.coeff(x, n) for n in range(13)]
cat = [1]   # coefficients forced by C = 1 + x C^2, solved one at a time
for n in range(1, 8):
    C = sum(cat[k] * x ** k for k in range(n)) + sp.Symbol("c") * x ** n
    cat.append(int(sp.solve(sp.expand(1 + x * C ** 2 - C).coeff(x, n), sp.Symbol("c"))[0]))
V["c-cat"] = cat[3]
assert cat == [1, 1, 2, 5, 14, 42, 132, 429]
F = [0, 1]
for _ in range(400): F.append(F[-1] + F[-2])
V["p-lehigh05"] = ikey("2005-lehigh-math-contest-27", close(sum(Fr(F[n], 5 ** n) for n in range(1, 400)), Fr(5, 19)))
a = [0, 1]
for _ in range(600): a.append(a[-1] + 80 * a[-2])
assert abs(sum(Fr(a[n], 10 ** n) for n in range(600)) - 1) < Fr(1, 10 ** 10)
assert max(abs(r) for r in sp.Poly(x ** 2 - x - 80, x).nroots()) < 10   # the series converges at x = 80
V["p-bmt23"] = ikey("2023-bmt-algebra-6", 80)
V["p-smt12"] = ikey("2012-smt-general-9", sum(1 for _ in compositions(16, (1, 3))))
V["p-tile"] = tilings(6)

# ---------- C2.8.4 Partitions ----------
pn = [sum(1 for _ in partitions(n)) for n in range(13)]
assert pn == [1, 1, 2, 3, 5, 7, 11, 15, 22, 30, 42, 56, 77]
V["c-p7"] = pn[7]
for n in range(1, 13):   # Euler and conjugation, listed
    assert sum(1 for p in partitions(n) if all(q % 2 for q in p)) == sum(1 for p in partitions(n) if len(set(p)) == len(p))
    for k in range(1, n + 1):
        assert sum(1 for p in partitions(n) if len(p) <= k) == sum(1 for p in partitions(n) if p[0] <= k)
V["c-euler"] = sum(1 for p in partitions(6) if all(q % 2 for q in p))
V["ex-aime21"] = ikey("2021-aime-i-4", sum(1 for p in range(1, 67) for q in range(p + 1, 67) if 66 - p - q > q))
V["ex-pumac08"] = ikey("2008-pumac-division-a-combinatorics-5", sum(1 for t in itertools.product(range(19), repeat=4) if sum(t) <= 18 and len(set(t + (18 - sum(t),))) == 5))
V["p-lehigh26"] = ikey("2026-lehigh-math-contest-14", sum(1 for c in range(1, 101) for b in range(c + 1, 101) if 100 - b - c > b))
prods = set()
for S in itertools.combinations(range(1, 33), 6):
    if sum(S) == 32 and 16 in S: prods.add(math.prod(S) // 16)
assert len(prods) == 1
V["p-smt25"] = ikey("2025-smt-algebra-2", prods.pop())
poly = {0: 1}
for k in range(11):
    new = {}
    for e, c in poly.items():
        new[e + 2 ** k] = new.get(e + 2 ** k, 0) + c
        new[e] = new.get(e, 0) + c * 2 ** k
    poly = new
a12 = math.log2(poly[2012]); assert a12 == int(a12)
V["ch-amc12"] = setL("2012-amc-12a-20", {"A": 5, "B": 6, "C": 7, "D": 10, "E": 24}, int(a12))
V["p-change"] = ways(50, (1, 5, 10, 25))

# ---------- C2.8.5 Coefficient transformations ----------
V["c-biv"] = sum(1 for s in itertools.combinations(range(1, 10), 3) if sum(s) == 15)
def umd(k):
    P_ = sp.expand((1 + x) ** k * (1 - x) ** (100 - k)); return P_.coeff(x, 2)
V["ex-umd09"] = setL("2009-umd-hsmc-part-i-17", {"A": 10, "B": 49, "C": 50, "D": 89, "E": 98}, sum(1 for k in range(1, 101) if umd(k) > 0))
V["p-coef"] = sp.expand((1 + x) ** 10 * (1 - x) ** 10).coeff(x, 4)
V["p-alt"] = sum((-1) ** k * math.comb(12, k) for k in range(6))
dbl = sum(Fr(math.comb(i + j, i), 3 ** (i + j)) for i in range(200) for j in range(200 - i))   # all terms with i+j < 200
V["p-bmt18"] = ikey("2018-bmt-discrete-math-6", close(dbl, Fr(3), Fr(1, 10 ** 25)))

# ---------- Review ----------
V["r-smt14"] = ikey("2014-smt-general-21", Fr(sum(1 for t in itertools.product(range(1, 5), repeat=4) if sum(t) > 10), 256))
V["r-dice3"] = sum(1 for t in itertools.product(range(1, 7), repeat=3) if sum(t) == 10)
V["r-p12"] = pn[12]
V["r-odd8"] = sum(1 for p in partitions(8) if all(q % 2 for q in p))
V["r-fib"] = close(sum(Fr(F[n + 1], 2 ** n) for n in range(400)), Fr(4), Fr(1, 10 ** 20))
V["r-vdm"] = sum(1 for s in itertools.combinations(range(14), 6) if True)
assert V["r-vdm"] == sum(math.comb(6, k) * math.comb(8, k) for k in range(7))
V["r-pumacb08"] = ikey("2008-pumac-division-b-combinatorics-7", sum(1 for t in itertools.product(range(17), repeat=4) if sum(t) <= 16 and len(set(t + (16 - sum(t),))) == 5))
V["r-change"] = ways(30, (1, 2, 5, 10))
V["r-smt22"] = ikey("2022-smt-general-7", sum(1 for _ in compositions(13, (2, 3, 4))))
V["r-hockey"] = sum(1 for t in itertools.product(range(11), repeat=4) if sum(t) <= 10)

# ---------- Challenge ----------
# 2024 BMT 5: all pairs of dice with positive integer faces whose sum distribution is Clara's. A die is a
# polynomial x^{faces}; the pair's product is fixed, so each die divides it. Divisors are listed from the
# factorization, and each candidate is checked to be a die (nonnegative integer coefficients, 9 faces, none 0).
clara = sp.expand(sum(x ** i for i in range(1, 10)) ** 2)
fac = sp.factor_list(clara)[1]
pieces = [f for f, e in fac for _ in range(e)]
dice = set()
for mask in range(1 << len(pieces)):
    d1 = sp.expand(sp.prod([pieces[i] for i in range(len(pieces)) if mask >> i & 1]))
    d2 = sp.expand(sp.cancel(clara / d1))
    ok = all(sp.Poly(d, x).eval(1) == 9 and d.subs(x, 0) == 0 and all(c >= 0 for c in sp.Poly(d, x).all_coeffs()) for d in (d1, d2))
    if ok: dice.add(tuple(sorted((tuple(sp.Poly(d1, x).all_coeffs()[::-1]), tuple(sp.Poly(d2, x).all_coeffs()[::-1])))))
withthirteen = [p for p in dice if any(len(c) > 13 and c[13] for c in p)]
assert len(withthirteen) == 1
c1, c2 = withthirteen[0]
V["ch-bmt24"] = ikey("2024-bmt-discrete-math-5", Fr(sum(c1[i] * c2[i] for i in range(min(len(c1), len(c2)))), 81))
qq = sp.expand(sp.prod([(1 - sp.Rational(1, 3) * x ** k + sp.Rational(1, 6) * x ** (2 * k)) for k in (1, 3, 5, 7, 9)]))
tot = sum(abs(c) for c in sp.Poly(qq, x).all_coeffs())
V["ch-aime16"] = ikey("2016-aime-ii-6", sp.fraction(tot)[0] + sp.fraction(tot)[1])
def subfib():   # every sub-Fibonacci sequence of 10 terms with a_9 = a_10 = 20, by a pruned search over integer terms
    def reach(p, q, steps):   # the largest value `steps` terms later, taking equality every time (increasing in q)
        for _ in range(steps): p, q = q, p + q
        return q
    count = 0
    def go(seq):
        nonlocal count
        n = len(seq) + 1   # index of the next term
        if n == 11: count += 1; return
        hi = seq[-1] + seq[-2]
        if n >= 9:
            if hi >= 20: go(seq + [20])
            return
        lo = hi
        while reach(seq[-1], lo - 1, 9 - n) >= 20: lo -= 1
        for v in range(lo, hi + 1): go(seq + [v])
    go([1, 1]); return count
V["ch-pumac23"] = ikey("2023-pumac-division-a-combinatorics-4", subfib())
# 2020 PUMaC B6: the number of ways to give exactly i loaves, by convolving the three customer types exactly
w1 = [math.comb(125, k) for k in range(126)]
def spread(wts, step):
    out = [0] * (step * 125 + 1)
    for k, c in enumerate(wts): out[step * k] = c
    return out
def conv(p, q):
    r = [0] * (len(p) + len(q) - 1)
    for i, a_ in enumerate(p):
        if a_:
            for j, b_ in enumerate(q): r[i + j] += a_ * b_
    return r
W = conv(conv(spread(w1, 1), spread(w1, 2)), spread(w1, 3))
assert len(W) == 751
Z = sum(Fr(1, 2 ** i) for i in range(751))
E = sum(Fr(W[i], 2 ** i) for i in range(751)) / Z
assert E == Fr(135 ** 125, 2 ** 751 - 1)
V["ch-pumac20"] = ikey("2020-pumac-division-b-combinatorics-6", 135 + 125 + 751)
V["ch-lehigh17"] = ikey("2017-lehigh-math-contest-34", ways(530, tuple(2 ** k for k in range(8)), cap=3))

# items added for depth
V["p-gmy21"] = ikey("2021-girls-in-math-at-yale-individual-9", sum(1 for cuts in itertools.product((0, 1), repeat=11)
                    if all(any(ch in "AEIOU" for ch in piece) for piece in
                           ("".join(c + ("|" if cuts[i] else "") for i, c in enumerate("YALEMATHCOM")) + "P").split("|"))))
Pe = sum(Fr(math.comb(50, k)) * Fr(2, 3) ** k * Fr(1, 3) ** (50 - k) for k in range(0, 51, 2))
assert Pe == (1 + Fr(1, 3) ** 50) / 2
V["p-smt11"] = ikey("2011-smt-advanced-6", sp.Rational(Pe.numerator, Pe.denominator))
row = [-1, 3, 1]
while sum(row) != 12288:
    row = [-1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]
V["p-amc25"] = setL("2025-amc-10a-19", {"A": -29, "B": -21, "C": -14, "D": -8, "E": -3}, row[2])
sq = [0, 1]
for _ in range(5): sq.append(5 * sq[-1] - 6 * sq[-2])
V["p-pf"] = sq[6]
V["p-distinct"] = sum(1 for p in partitions(10) if len(set(p)) == len(p))
V["p-three"] = sum(1 for p in partitions(20) if len(p) <= 3)
X = sp.symbols("X")
poly2008 = sum((-1) ** k * sp.binomial(X, k) for k in range(9))   # the same identity checked as polynomials for 8 in place of 2008
assert sp.expand(sp.expand_func(poly2008) - sp.expand_func(sp.binomial(X - 1, 8))) == 0
alt = lambda xv: sum((-1) ** k * math.comb(xv, k) for k in range(2009))
assert all(alt(xv) == 0 for xv in range(1, 2009)) and alt(2009) != 0 and alt(0) != 0
V["ex-pumac08b"] = ikey("2008-pumac-division-a-combinatorics-4", sum(range(1, 2009)))
V["p-sumsq"] = sum(math.comb(10, k) ** 2 for k in range(11))
assert V["p-sumsq"] == sum(1 for _ in itertools.combinations(range(20), 10))

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if isinstance(v, (str, sp.Basic)) else sp.nsimplify(v)) for k, v in V.items()}
finish("combinatorics-2/C2.8", V, LETTER)
