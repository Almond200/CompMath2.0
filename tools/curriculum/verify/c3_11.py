#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.11 (Combinatorial Synthesis: Late AIME and Beyond).

Ring colorings are listed and grouped into rotation classes directly; class probabilities are counted on
the classes, never through the weights the chapter teaches, and the weights, the least-period scaling and
the fixed-word averages are checked against those counts. Archive keys are recomputed by listing every
tuple, function, subset, permutation or placement, and the subtotals quoted in the 2026 AIME solution are
checked one by one. The shared end (verify/common.py) compares the chapter and the live keys; the archive
Examples are compared here.

usage: python3 tools/curriculum/verify/c3_11.py
"""
import sys
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial
from pathlib import Path
import sympy as sp
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def ring_classes(n):
    cl = {}
    for w in product((0, 1), repeat=n): cl.setdefault(min(w[i:] + w[:i] for i in range(n)), []).append(w)
    return cl
def pairs(w): return sum(1 for i in range(len(w)) if w[i] == w[(i + 1) % len(w)] == 1)
def least_period(w): n = len(w); return next(d for d in range(1, n + 1) if n % d == 0 and w[d:] + w[:d] == w)

C6 = ring_classes(6); assert len(C6) == 14
W6 = list(product((0, 1), repeat=6))
lab = F(sum(1 for w in W6 if pairs(w) == 2), 64); cls = F(sum(1 for k in C6 if pairs(k) == 2), len(C6))
assert (lab, cls) == (F(15, 64), F(3, 14))
V["c-open"] = F(sum(1 for k in C6 if pairs(k) == 0), len(C6))
# weights 1/|orbit| reproduce the class counts, for several n and properties
for n in range(2, 9):
    cl = ring_classes(n); size = {w: len(cl[min(w[i:] + w[:i] for i in range(n))]) for w in product((0, 1), repeat=n)}
    assert sum(F(1, s) for s in size.values()) == len(cl)
    for t in range(n + 1):
        assert sum(F(1, size[w]) for w in size if pairs(w) == t) == sum(1 for k in cl if pairs(k) == t)
V["e-weight"] = sum(F(1, len(C6[min(w[i:] + w[:i] for i in range(6))])) for w in W6 if pairs(w) == 2) / len(C6)
# uniform class, then a uniform rotation: site 1 black with probability 1/2
pr = sum(F(1, len(C6)) * F(1, 6) * sum(1 for r in range(6) if (k[r:] + k[:r])[0] == 1) for k in C6)
assert pr == F(1, 2)
V["c-rep"] = "C"
C4 = ring_classes(4); V["p-four"] = F(sum(1 for k in C4 if sum(k) == 2), len(C4)); assert F(6, 16) == F(3, 8)
y = sp.symbols("y"); T = sp.Matrix([[1, 1], [1, y]]); tr = sp.Poly(sp.expand((T ** 6).trace()), y)
assert tr.as_expr() == y ** 6 + 6 * y ** 4 + 6 * y ** 3 + 15 * y ** 2 + 18 * y + 18
cnt = Counter(pairs(w) for w in W6); assert all(tr.coeff_monomial(y ** k) == cnt[k] for k in range(7))
V["p-trace"] = cnt[1]; V["r-trace"] = cnt[0]
# least periods and scaling
for n in range(2, 11):
    for w in product((0, 1), repeat=n):
        d = least_period(w); assert pairs(w) == (n // d) * pairs(w[:d])
V["e-period"] = sum(1 for k in C6 if pairs(k) == 2)
V["e-mod"] = sum(1 for k in C6 if pairs(k) % 2 == 0)
fixed = [sum(1 for w in W6 if pairs(w) % 2 == 0 and w[r:] + w[:r] == w) for r in range(6)]
assert fixed == [40, 2, 4, 8, 4, 2] and F(sum(fixed), 6) == V["e-mod"]
C8 = ring_classes(8)
V["c-period"] = sum(1 for k in C8 if least_period(k) == 4 and pairs(k) == 2)
V["p-mod"] = sum(1 for k in C8 if pairs(k) % 4 == 0)
W8 = list(product((0, 1), repeat=8))
assert sum(1 for w in W8 if pairs(w) in (0, 4, 8)) == 76
assert sum(1 for w in W8 if pairs(w) in (0, 4, 8) and least_period(w) == 8) == 64
V["h-eight"] = F(sum(1 for k in C8 if pairs(k) == 2), len(C8)); assert len(C8) == 36 and sum(1 for w in W8 if pairs(w) == 2) == 60
C5 = ring_classes(5); V["r-weight"] = F(sum(1 for k in C5 if pairs(k) == 1), len(C5))
# Hall: three students on two chairs
V["c-hall"] = sum(1 for p in permutations(range(5)) if all(p[i] in (0, 1) for i in range(3)))
# counts modulo the prime that divides the denominator
def necklaces(n): return len(ring_classes(n))
for p_, iid in ((7, "e-modp"), (11, "c-modp"), (13, "r-modp")):
    N = necklaces(p_); assert N == (2 ** p_ + (p_ - 1) * 2) // p_
    via = ((pow(2, p_, p_ * p_) + (p_ - 1) * 2) % (p_ * p_)) // p_ % p_
    assert via == N % p_
    V[iid] = N % p_
V["c-modp"] = necklaces(11) % 11
V["r-modp"] = necklaces(13) % 13
# 2026 AIME II 15, with the subtotals by number of nonzero positions
LINES = [(1, 2, 4), (2, 3, 5), (3, 4, 6), (4, 5, 7), (5, 6, 1), (6, 7, 2), (7, 1, 3)]
assert all(sum(1 for L in LINES if a in L and b in L) == 1 for a, b in combinations(range(1, 8), 2))
assert all(len(set(L) & set(M)) == 1 for L, M in combinations(LINES, 2))
sub = Counter()
for a in product((1, 2, 3), repeat=7):
    if sum(a) % 3 == 0 and sum(a[i - 1] * a[j - 1] * a[k - 1] for i, j, k in LINES) % 3 == 0:
        sub[sum(1 for x in a if x != 3)] += 1
assert [sub[m] for m in range(8)] == [1, 0, 42, 56, 42, 168, 84, 0]
V["e-aime26"] = sum(sub.values())
# the m = 6 graph step: 3-edge graphs on K4 with exactly two odd vertices are the 12 paths
K4 = list(combinations(range(4), 2))
good = [S for S in combinations(K4, 3) if sum(1 for v in range(4) if sum(v in e for e in S) % 2) == 2]
assert len(good) == 12
# 2014 AIME II 13: every cycle of length at least 5
def cycle_lengths(p):
    seen, out = set(), []
    for i in range(len(p)):
        if i in seen: continue
        L = 0; j = i
        while j not in seen: seen.add(j); j = p[j]; L += 1
        out.append(L)
    return out
cnt10 = 0
from itertools import permutations as P
# 10! is large; count by cycle type with the standard formula, and check it by listing for n = 8
def count_types(n, ok):
    from sympy.utilities.iterables import partitions
    tot = 0
    for part in partitions(n):
        if not ok(part): continue
        denom = 1
        for k, m in part.items(): denom *= k ** m * factorial(m)
        tot += factorial(n) // denom
    return tot
assert count_types(8, lambda part: min(part) >= 4) == sum(1 for p in P(range(8)) if min(cycle_lengths(p)) >= 4)
good10 = count_types(10, lambda part: min(part) >= 5); assert good10 == 362880 + 72576
pr = F(good10, factorial(10)); V["p-aime14"] = pr.numerator + pr.denominator
V["p-aime17"] = sum(1 for m in range(1 << 10) if not (lambda S: any(a * b in S for a in S for b in S))({i + 1 for i in range(10) if m >> i & 1}))
V["p-aime18"] = sum(1 for f in product(range(5), repeat=5) if all(f[f[x]] == f[f[f[x]]] for x in range(5)))
assert V["p-aime18"] == 5 * 41 + 10 * 38 + 10 * 15 + 5 * 4 + 1
# the red and black game with the bottom card known to be black
@lru_cache(None)
def RB(r, b):
    if r == 0: return F(0)
    if b == 0: return F(r)
    return max(F(0), F(r, r + b) * (1 + RB(r - 1, b)) + F(b, r + b) * (-1 + RB(r, b - 1)))
def known_bottom():
    decks = set(d + ("B",) for d in permutations("RRB"))
    # optimal play knowing the bottom card: backward induction over (cards seen)
    @lru_cache(None)
    def val(r, b, left):
        if left == 1: return F(0)  # only the known black remains: stop
        go = F(0)
        if r: go += F(r, r + b - 1) * (1 + val(r - 1, b, left - 1))
        if b - 1: go += F(b - 1, r + b - 1) * (-1 + val(r, b - 1, left - 1))
        return max(F(0), go)
    return val(2, 2, 4)
V["p-info"] = known_bottom(); assert V["p-info"] == RB(2, 1) == F(4, 3)
# 2001 AIME I 15: faces of the octahedron as corners of the cube
faces = list(product((1, -1), repeat=3))
adj = [(i, j) for i, j in combinations(range(8), 2) if sum(a != b for a, b in zip(faces[i], faces[j])) == 1]
ok = sum(1 for p in permutations(range(1, 9)) if all((p[i] - p[j]) % 8 not in (1, 7) for i, j in adj))
assert ok == 30 * 16
pr = F(ok, factorial(8)); V["h-aime01"] = pr.numerator + pr.denominator

LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
assert str(one(LIVE["2026-aime-ii-15"])).strip('"') == str(V["e-aime26"])
assert (V["e-weight"], V["e-period"], V["e-mod"], V["e-modp"]) == (F(3, 14), 3, 10, 6)

# C3.11.3: rotation classes in three colors listed; the seven workers listed in full
V["p-three7"] = len({min(c_[i_:] + c_[:i_] for i_ in range(7)) for c_ in product(range(3), repeat=7)}) % 7
seven = [p_ for p_ in permutations(range(7)) if all((p_[i_] - i_) % 7 > 1 for i_ in range(7))]
V["p-seven"] = len(seven); assert len(seven) % 7 == 5 == sum(1 for p_ in seven if len({(p_[i_] - i_) % 7 for i_ in range(7)}) == 1)
assert [F(14, j_) * comb(13 - j_, j_ - 1) for j_ in range(1, 8)] == [14, 77, 210, 294, 196, 49, 2]

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
_c9 = [c for c in product((0, 1), repeat=9) if sum(c[i] & c[(i + 1) % 9] for i in range(9)) == 3]
assert len(_c9) == 93
V["p-nine3"] = len({min(c[i:] + c[:i] for i in range(9)) for c in _c9})

# 2023 HMMT November Theme 7: 3 rows, n columns, no rectangle with four corners of one color.
def _dots(n):
    cols = list(product((0, 1), repeat=3)); ok = lambda a, b: not any(a[i] == a[j] == b[i] == b[j] for i, j in combinations(range(3), 2))
    return sum(1 for g in product(cols, repeat=n) if all(ok(a, b) for a, b in combinations(g, 2)))
assert _dots(2) == 44
V["e-dots"] = _dots(4)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _ring(n):
    s = {}
    for w in product((0, 1), repeat=n): s.setdefault(min(w[i:] + w[:i] for i in range(n)), 0)
    return [sum(w[i] & w[(i + 1) % n] for i in range(n)) for w in s]
V["p-own-expected"] = F(sum(_ring(6)), len(_ring(6)))
V["p-own-ten"] = _ring(10).count(4)

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _rb(n):
    R = [r for r in range(1 << n) if all(bin(r >> i & 7).count("1") <= 1 for i in range(n - 2))]; d = Counter((a, b) for a in R for b in R)
    for _ in range(n - 2):
        e = Counter()
        for (a, b), m in d.items():
            for c in R:
                if all(sum(bin(r >> i & 7).count("1") for r in (a, b, c)) == 1 for i in range(n - 2)): e[b, c] += m
        d = e
    return sum(d.values())
assert all(_rb(3 * k) == 2 * 3 ** (k + 1) - 9 for k in (1, 2)); V["p-hmmt24"] = 2 * 3 ** 7 - 9

finish("combinatorics-3/C3.11", V, LETTER)
