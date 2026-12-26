#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.7 (Restricted Distributions, Lattice Paths and Catalan
Structure).

The chapter counts by inclusion-exclusion, reflection and formulas. This script never uses them: each count is
found by listing the solutions, paths, words, partitions or functions themselves (or, where they are too many,
by a different exact method named at the item), and each probability by listing equally likely outcomes with
exact fractions. Letter answers are located among the choices.

usage: python3 tools/curriculum/verify/c2_07.py [--print]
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

def solutions(k, n, lo=0, hi=None):
    """All k-tuples of integers in [lo, hi] with sum n (listed)."""
    hi = n if hi is None else hi
    return [t for t in itertools.product(range(lo, hi + 1), repeat=k) if sum(t) == n]
def paths(m, n):
    """All R/U words with m R's and n U's, as lists of points visited."""
    for pos in itertools.combinations(range(m + n), m):
        x = y = 0; pts = [(0, 0)]
        for i in range(m + n):
            if i in pos: x += 1
            else: y += 1
            pts.append((x, y))
        yield pts

# ---------- Opening ----------
V["open-cap"] = len(solutions(3, 10, 0, 4))

# ---------- C2.7.1 Bounded stars and bars ----------
V["c-shift"] = sum(1 for x, y, z in solutions(3, 12) if x >= 2 and y >= 1)
V["c-cap"] = len(solutions(4, 10, 0, 3))
V["ex-lehigh11"] = ikey("2011-lehigh-math-contest-39", len(solutions(5, 18, 1, 6)))
V["ex-hmmt14"] = ikey("2014-hmmt-february-combinatorics-5", sum(1 for t in solutions(4, 16, 1) if all(2 * x <= 16 for x in t)))
polys = sum(1 for c in itertools.product(range(10), repeat=4) if c[0] - c[1] + c[2] - c[3] == -9)
V["ex-amc18"] = setL("2018-amc-12b-22", {"A": 110, "B": 143, "C": 165, "D": 220, "E": 286}, polys)
V["p-amc19"] = setL("2019-amc-8-25", {"A": 105, "B": 114, "C": 190, "D": 210, "E": 380}, len(solutions(3, 24, 2)))
dice = sum(1 for t in itertools.product(range(1, 7), repeat=7) if sum(t) == 10)
V["p-amc18"] = setL("2018-amc-10a-11", {"A": 42, "B": 49, "C": 56, "D": 63, "E": 84}, dice)
V["p-hmmt13"] = ikey("2013-hmmt-november-general-3", sum(1 for h in range(24) for m in range(60) if h + m <= 59))
# 2014 MMATHS 6: child n gets at least n^2 of 390 pieces; count by a different method (polynomial coefficients)
poly = [1] + [0] * 390
for nn in range(1, 11):
    new = [0] * 391
    for s, c in enumerate(poly):
        if c:
            for g in range(nn * nn, 391 - s): new[s + g] += c
    poly = new
V["p-mmaths14"] = ikey("2014-mmaths-individual-6", poly[390])
coef = sum(1 for a in range(28) for b in range(15) for c in range(15) if a + b + c == 28)
V["p-amc08"] = setL("2008-amc-12a-19", {"A": 195, "B": 196, "C": 224, "D": 378, "E": 405}, coef)
def candy():   # 2019 PUMaC A5: person i takes an element of {i, i+5, ...} not above the remaining candy, or nothing if none
    @lru_cache(None)
    def go(i, left):
        if i == 6: return 1 if left >= 35 else 0
        opts = [t for t in range(i, left + 1, 5)]
        return go(i + 1, left) if not opts else sum(go(i + 1, left - t) for t in opts)
    return go(1, 100)
V["p-pumac19"] = ikey("2019-pumac-division-a-combinatorics-5", candy())

# ---------- C2.7.2 Constrained paths and forbidden regions ----------
# c-strict: paths to (3,3) never above y = x; the bad ones touch y = x + 1 (not y = x); halving would give 10
_all3 = list(paths(3, 3))
assert len(_all3) == 20
_bad3 = sum(1 for p in _all3 if any(y == x + 1 for x, y in p))
assert _bad3 == math.comb(6, 2) == 15 and sum(1 for p in _all3 if all(y <= x for x, y in p)) == 20 - 15 == 5 != 20 // 2
V["c-strict"] = "B"
V["c-touch"] = sum(1 for p in paths(4, 4) if any(y == x + 1 for x, y in p))
V["ex-smt21"] = ikey("2021-smt-combinatorics-6", sp.Rational(sum(1 for p in paths(13, 7) if all(y >= x - 6 for x, y in p)), 120))
def chomp(rows, cols):   # 1992 AIME 12: subsets closed under the bite rule are the staircases; listed as column heights
    return sum(1 for h in itertools.product(range(rows + 1), repeat=cols) if all(h[i] >= h[i + 1] for i in range(cols - 1)))
V["ex-aime92"] = ikey("1992-aime-12", chomp(5, 7))
def turns(p):
    steps = [(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) for i in range(len(p) - 1)]
    return sum(steps[i] != steps[i + 1] for i in range(len(steps) - 1))
V["p-aime24"] = ikey("2024-aime-i-6", sum(1 for p in paths(8, 8) if turns(p) == 4))
V["p-river"] = sum(1 for p in paths(9, 6) if all(y >= x - 3 for x, y in p))
V["p-below"] = sum(1 for p in paths(8, 5) if all(y <= x for x, y in p))

# ---------- C2.7.3 Catalan numbers ----------
def balanced(n):
    return sum(1 for w in itertools.product("()", repeat=2 * n)
               if all(w[:i].count("(") >= w[:i].count(")") for i in range(2 * n + 1)) and w.count("(") == n)
CAT = [balanced(n) for n in range(8)]
assert CAT == [1, 1, 2, 5, 14, 42, 132, 429]
cat_rec = [1]
for n in range(8): cat_rec.append(sum(cat_rec[k] * cat_rec[n - k] for k in range(n + 1)))
assert cat_rec == [1, 1, 2, 5, 14, 42, 132, 429, 1430]
assert all(math.comb(2 * n, n) // (n + 1) == cat_rec[n] for n in range(9))
assert sum(1 for p in paths(8, 8) if all(y <= x for x, y in p)) == 1430
V["c-paren"] = balanced(3)
def noncrossing(m):   # perfect matchings of m points on a circle with no crossing chords, listed
    pts = list(range(m))
    def match(rest):
        if not rest: yield []; return
        a = rest[0]
        for b in rest[1:]:
            for r in match([x for x in rest if x not in (a, b)]): yield [(a, b)] + r
    def cross(p, q):
        (a, b), (c, d) = sorted(p), sorted(q)
        return (a < c < b < d) or (c < a < d < b)
    return sum(1 for M in match(pts) if not any(cross(p, q) for p, q in itertools.combinations(M, 2)))
V["c-hand"] = noncrossing(8)
def triangulations(n):   # convex n-gon, listed as sets of n-3 pairwise non-crossing diagonals
    diags = [(i, j) for i in range(n) for j in range(i + 2, n) if not (i == 0 and j == n - 1)]
    def cross(p, q):
        (a, b), (c, d) = p, q
        return (a < c < b < d) or (c < a < d < b)
    return sum(1 for S in itertools.combinations(diags, n - 3) if not any(cross(p, q) for p, q in itertools.combinations(S, 2)))
V["ex-triang"] = triangulations(6)
def elevator(n):   # 2022 PUMaC A6: up, down or stay each second, never below the lowest floor, back at it after n seconds
    walks = [s for s in itertools.product((1, -1, 0), repeat=n) if sum(s) == 0 and all(p >= 0 for p in itertools.accumulate(s))]
    nostop = sum(1 for s in walks if 0 not in s)
    return Fr(nostop, len(walks))
pe = elevator(8)
V["ex-pumac22"] = ikey("2022-pumac-division-a-combinatorics-6", pe.numerator + pe.denominator)
hops = sum(1 for s in itertools.product((1, -1), repeat=6) if sum(s) == 0 and all(p >= 0 for p in itertools.accumulate(s)))
V["p-amc8"] = setL("2024-amc-8-13", {"A": 4, "B": 5, "C": 6, "D": 8, "E": 12}, hops)
def bracketings(n):   # full parenthesizations of a product of n factors, listed recursively as strings
    @lru_cache(None)
    def go(i, j):
        if i == j: return (str(i),)
        return tuple(f"({a}{b})" for k in range(i, j) for a in go(i, k) for b in go(k + 1, j))
    return len(set(go(0, n - 1)))
V["p-paren"] = bracketings(6)
V["p-prime"] = sum(1 for p in paths(5, 5) if all(y < x for x, y in p[1:-1]))   # touches the diagonal only at its ends

# ---------- C2.7.4 Multinomial and distribution identities ----------
def words(counts):   # distinct words, built letter by letter (no formula)
    @lru_cache(None)
    def go(c):
        return 1 if not any(c) else sum(go(c[:i] + (c[i] - 1,) + c[i + 1:]) for i in range(len(c)) if c[i])
    return go(tuple(counts))
V["c-word"] = words((1, 4, 4, 2))   # M, I, S, P
def pairings(items):   # unordered pairs, listed
    if not items: yield []; return
    a = items[0]
    for b in items[1:]:
        for r in pairings([x for x in items if x not in (a, b)]): yield [(a, b)] + r
V["c-pairs"] = sum(1 for _ in pairings(list(range(6))))
targets = len(set(itertools.permutations("AAABBBCC")))
V["ex-aime90"] = ikey("1990-aime-8", targets)
x, y, z = sp.symbols("x y z")
terms = len(sp.Poly(sp.expand((x + y + z) ** 12 + (x - y - z) ** 12), x, y, z).terms())
assert terms == sum(2 * k + 1 for k in range(7))   # the small case of the count used for 2006
V["ex-amc06"] = setL("2006-amc-12a-24", {"A": 6018, "B": 671676, "C": 1007514, "D": 1008016, "E": 2015028},
                     sum(1 for b in range(2007) for c in range(2007 - b) if (b + c) % 2 == 0))
towers = len(set(w for w in itertools.permutations("RRBBBGGGG", 8)))
V["p-amc19b"] = setL("2019-amc-10a-17", {"A": 24, "B": 288, "C": 312, "D": 1260, "E": 40320}, towers)
plates = len(set(itertools.permutations("AIME2007", 5)))
V["p-aime07"] = ikey("2007-aime-ii-1", plates // 10)
a, b, c, d = sp.symbols("a b c d")
def allfour(N):
    return sum(1 for i in range(1, N + 1) for j in range(1, N + 1) for k in range(1, N + 1) for l in range(1, N + 1) if i + j + k + l <= N)
V["p-amc16"] = setL("2016-amc-10a-20", {"A": 9, "B": 14, "C": 16, "D": 17, "E": 19},
                    next(N for N in (9, 14, 16, 17, 19) if allfour(N) == 1001))
flav = sum(1 for t in itertools.product("CVS", repeat=9) if t.count("C") > t.count("V") > t.count("S") >= 1)
V["p-aime25"] = ikey("2025-aime-i-3", flav % 1000)
# 2024 AMC 10B 22: the formula 16!/(4!^4 4!) (4*3)^4 is checked against listing for 8 people in 2 committees
def committees(n_people, size):
    k = n_people // size
    return math.factorial(n_people) // (math.factorial(size) ** k * math.factorial(k)) * (size * (size - 1)) ** k
listed = 0
for A in itertools.combinations(range(8), 4):
    if 0 not in A: continue   # committees are indistinguishable: the one holding person 0 is listed first
    B = [p for p in range(8) if p not in A]
    listed += len(list(itertools.permutations(A, 2))) * len(list(itertools.permutations(B, 2)))
assert listed == committees(8, 4)
Nc = committees(16, 4)
r3 = 0
while Nc % 3 == 0: Nc //= 3; r3 += 1
V["p-amc24"] = setL("2024-amc-10b-22", {"A": 5, "B": 6, "C": 7, "D": 8, "E": 9}, r3)

# ---------- C2.7.5 Catalan counts and boundary shifts ----------
V["c-c6"] = CAT[6]
V["ex-shift"] = sum(1 for p in paths(6, 6) if all(y <= x + 2 for x, y in p))
V["p-score"] = sum(1 for p in paths(7, 7) if all(y <= x for x, y in p))
V["p-shift"] = sum(1 for p in paths(7, 7) if all(y <= x + 1 for x, y in p))
def stack_perms(n):   # outputs of PUSH/POP sequences, listed
    outs = set()
    for w in itertools.product((1, 0), repeat=2 * n):
        stack, out, nxt, ok = [], [], 1, True
        for s in w:
            if s:
                if nxt > n: ok = False; break
                stack.append(nxt); nxt += 1
            else:
                if not stack: ok = False; break
                out.append(stack.pop())
        if ok and len(out) == n: outs.add(tuple(out))
    return len(outs)
assert [stack_perms(n) for n in range(1, 7)] == CAT[1:7]   # the example's claim, for small n

# ---------- C2.7.6 Ballot paths, reflections and boundary conventions ----------
def ballot(aa, bb, strict):
    good = 0
    for pos in itertools.combinations(range(aa + bb), aa):
        lead, ok = 0, True
        for i in range(aa + bb):
            lead += 1 if i in pos else -1
            if (strict and lead <= 0) or (not strict and lead < 0): ok = False; break
        good += ok
    return good
V["p-ballot"] = ballot(6, 4, True)
V["c-pos"] = sum(1 for t in itertools.product((1, -1), repeat=7) if all(q > 0 for q in itertools.accumulate(t)))
for m in range(1, 7):   # thm-ballot (c): nonnegative prefixes of length 2m, any end
    assert sum(1 for t in itertools.product((1, -1), repeat=2 * m) if all(q >= 0 for q in itertools.accumulate(t))) == math.comb(2 * m, m)
for aa in range(1, 8):   # thm-ballot (a), (b) and cor-shift against listing
    for bb in range(0, aa + 1):
        assert ballot(aa, bb, False) == math.comb(aa + bb, bb) - (math.comb(aa + bb, bb - 1) if bb >= 1 else 0)
        if aa > bb: assert ballot(aa, bb, True) * (aa + bb) == (aa - bb) * math.comb(aa + bb, aa)
for n_ in range(1, 7):
    for s_ in range(0, 4):
        assert sum(1 for p in paths(n_, n_) if all(y <= x + s_ for x, y in p)) == math.comb(2 * n_, n_) - (math.comb(2 * n_, n_ - s_ - 1) if n_ - s_ - 1 >= 0 else 0)
# the reflection figure's path and its reflected start
assert sum(1 for p in paths(5, 5) if any(y == x + 1 for x, y in p)) == math.comb(10, 4)
assert ballot(6, 4, False) == sp.Rational(6 - 4 + 1, 7) * math.comb(10, 4)
# 2010 CHMMC Fall 15: blue ever ahead of red, 2010 red and 1957 blue. Listed exactly for small cases; the closed form
# (r - b + 1)/(r + 1) for "never ahead" is checked on every r <= 9, b <= r, then applied.
for rr in range(1, 10):
    for bb in range(0, rr + 1):
        assert Fr(ballot(rr, bb, False), math.comb(rr + bb, bb)) == Fr(rr - bb + 1, rr + 1)
V["ex-chmmc10"] = ikey("2010-chmmc-fall-individual-15", 1 - sp.Rational(2010 - 1957 + 1, 2011))
flips = sum(1 for s in itertools.product((1, -1), repeat=6) if all(p <= 0 for p in itertools.accumulate(s)))
V["p-umd26"] = setL("2026-umd-hsmc-part-i-13", {"A": Fr(5, 16), "B": Fr(11, 32), "C": Fr(13, 64), "D": Fr(7, 32), "E": Fr(15, 64)}, Fr(flips, 64))
# 2021 PUMaC A3: follow every sequence of 13 bounces exactly
P = Fr(0)
for s in itertools.product((1, -1), repeat=13):   # +1: peak triples, -1: peak divided by 3
    k = list(itertools.accumulate(s))
    if all(v >= 0 for v in k[:12]) and k[12] == -1:   # height 12*3^k <= 4 first at bounce 13
        P += Fr(1, 5) ** s.count(1) * Fr(4, 5) ** s.count(-1)
fa = sp.factorint(P.numerator); fb = sp.factorint(P.denominator)
assert set(fa) | set(fb) <= {2, 3, 5, 7, 11}
V["ex-pumac21"] = ikey("2021-pumac-division-a-combinatorics-3", sum(fa.get(p, 0) + fb.get(p, 0) for p in (2, 3, 5, 7, 11)))

# ---------- C2.7.7 Set partitions and occupancy structures ----------
def set_partitions(items):
    if not items: yield []; return
    first, rest = items[0], items[1:]
    for p in set_partitions(rest):
        for i in range(len(p)): yield p[:i] + [[first] + p[i]] + p[i + 1:]
        yield [[first]] + p
def S(n, k): return sum(1 for p in set_partitions(list(range(n))) if len(p) == k)
V["c-rooms"] = S(3, 2)
assert sum(1 for f in itertools.product(range(2), repeat=3) if len(set(f)) == 2) == 6   # named rooms
STIR = {(n, k): S(n, k) for n in range(1, 8) for k in range(1, n + 1)}
assert [STIR[7, k] for k in range(1, 8)] == [1, 63, 301, 350, 140, 21, 1]
assert [STIR[6, k] for k in range(1, 7)] == [1, 31, 90, 65, 15, 1]
assert [sum(STIR[n, k] for k in range(1, n + 1)) for n in range(1, 8)] == [1, 2, 5, 15, 52, 203, 877]
for n in range(2, 8):
    for k in range(1, n + 1):
        assert STIR[n, k] == k * STIR.get((n - 1, k), 0) + STIR.get((n - 1, k - 1), 0)
        assert math.factorial(k) * STIR[n, k] == sum(1 for f in itertools.product(range(k), repeat=n) if len(set(f)) == k) if n <= 6 else True
# the four occupancy models for n = 4, k = 2: compositions, onto functions, set partitions, integer partitions
assert len(solutions(2, 4, 1)) == 3 and STIR[4, 2] == 7 and 2 * STIR[4, 2] == 14
assert len({tuple(sorted(t)) for t in solutions(2, 4, 1)}) == 2
assert sum(1 for t in itertools.product(range(3), repeat=5) if len(set(t)) == 3) == 150
V["c-s42"] = S(4, 2)
V["ex-lehigh12"] = ikey("2012-lehigh-math-contest-36", sum(1 for f in itertools.product(range(5), repeat=5)
                         if sorted(set(f)) == list(range(len(set(f))))))   # finishing places with ties: onto an initial segment
V["p-amc820"] = setL("2020-amc-8-23", {"A": 120, "B": 150, "C": 180, "D": 210, "E": 240},
                     sum(1 for f in itertools.product(range(3), repeat=5) if len(set(f)) == 3))
# 2000 AIME II 5: an ordered choice of 5 of the 8 rings, then how many go on each finger (listed)
n_rings = len(list(itertools.permutations(range(8), 5))) * len(solutions(4, 5))
V["p-aime00"] = ikey("2000-aime-ii-5", int("".join(ch for ch in str(n_rings) if ch != "0")[:3]))
rabbits = sum(1 for f in itertools.product(range(4), repeat=5) if not ({f[0], f[1]} & {f[2], f[3], f[4]}))
V["p-amc13"] = setL("2013-amc-12a-15", {"A": 96, "B": 108, "C": 156, "D": 204, "E": 372}, rabbits)
primes = [2, 3, 5, 7, 11, 13, 17]
boxes = set()
for a_ in sp.divisors(510510):
    for b_ in sp.divisors(510510 // a_):
        c_ = 510510 // a_ // b_
        if min(a_, b_, c_) >= 2: boxes.add(tuple(sorted((a_, b_, c_))))
V["p-amc26"] = setL("2026-amc-10a-20", {"A": 63, "B": 90, "C": 301, "D": 377, "E": 966}, len(boxes))
assert len(boxes) == S(7, 3)

# ---------- Review ----------
def bmt18():   # every team: 6 students each choosing 2 of 5 subjects; the distribution is the 5 subject counts
    pairs = list(itertools.combinations(range(5), 2)); out = set()
    for team in itertools.combinations_with_replacement(range(10), 6):
        cnt = [0] * 5
        for t in team:
            for s in pairs[t]: cnt[s] += 1
        out.add(tuple(cnt))
    return len(out)
V["r-bmt18"] = ikey("2018-bmt-discrete-math-2", bmt18())
seven = [n for n in range(1, 200000) if sum(map(int, str(n))) == 7]
V["r-lehigh20"] = ikey("2020-lehigh-math-contest-33", seven[9 * seven.index(1006) + 8])
@lru_cache(None)
def strings(d, total):   # digit strings of length d with digit sum total, by a digit-by-digit recursion
    return 1 if d == 0 and total == 0 else 0 if d == 0 else sum(strings(d - 1, total - t) for t in range(min(9, total) + 1))
assert strings(6, 3) == sum(1 for n in range(1, 10 ** 6) if sum(map(int, str(n))) == 3)
d_ = next(d for d in range(1, 100) if strings(d, 3) >= 2012)
V["r-lehigh12"] = ikey("2012-lehigh-math-contest-38", d_)
T = [len({(i, j, n - i - j) for i in range(n + 1) for j in range(n + 1 - i)}) for n in range(40)]
assert all(T[n] == math.comb(n + 2, 2) for n in range(40))   # listed for small n, then the count of (i, j)
T = [math.comb(n + 2, 2) for n in range(2011)]
V["r-smt11"] = ikey("2011-smt-advanced-4", sum((-1) ** k * T[k] for k in range(2011)))
# every crate, the first included, stands on a random face: all 3^10 equally likely height sequences
crate = sum(1 for t in itertools.product((3, 4, 6), repeat=10) if sum(t) == 41)
pc = Fr(crate, 3 ** 10)
V["r-aime08"] = ikey("2008-aime-i-9", pc.numerator)
def backgammon():   # 2013 AMC 10A 24: rounds as perfect matchings between the schools; each pair plays twice
    matchings = list(itertools.permutations(range(3)))
    out = 0
    for sched in itertools.product(matchings, repeat=6):
        cnt = {}
        for m in sched:
            for i, j in enumerate(m): cnt[(i, j)] = cnt.get((i, j), 0) + 1
        out += all(cnt.get((i, j), 0) == 2 for i in range(3) for j in range(3))
    return out
V["r-amc13"] = setL("2013-amc-10a-24", {"A": 540, "B": 600, "C": 720, "D": 810, "E": 900}, backgammon())
def tartan():   # 2016 CMIMC 1: letters of COLORFULTARTAN into two bags of different colours, no letter twice in a bag
    from collections import Counter
    cnt = Counter("COLORFULTARTAN")
    ways = 1
    for ch, m in cnt.items():
        ways *= sum(1 for k in range(m + 1) if k <= 1 and m - k <= 1)
    return ways
V["r-cmimc16"] = ikey("2016-cmimc-combinatorics-1", tartan())
def votes():   # 2018 PUMaC A2: orders of 6 A's and 6 B's with |lead| <= 2 throughout
    return sum(1 for pos in itertools.combinations(range(12), 6)
               if all(abs(sum(1 if i in pos else -1 for i in range(k))) <= 2 for k in range(13)))
V["r-pumac18"] = ikey("2018-pumac-division-a-combinatorics-2", votes())
V["r-dice"] = sum(1 for t in itertools.product(range(1, 7), repeat=4) if sum(t) == 15)
groups = set()
for A in itertools.combinations(range(1, 10), 3):
    if sum(A) != 15: continue
    rest = [n for n in range(1, 10) if n not in A]
    for B in itertools.combinations(rest, 3):
        if sum(B) == 15: groups.add(frozenset([A, B, tuple(n for n in rest if n not in B)]))
V["r-amc823"] = setL("2023-amc-8-21", {"A": 0, "B": 1, "C": 2, "D": 3, "E": 4}, len(groups))

# ---------- Challenge ----------
def hmmt26():   # down-sets T of the divisor grid of 10^9 with exactly one of s, 10^9/s; as column heights
    out = 0
    for hr in itertools.combinations_with_replacement(range(11), 10):   # h[a] = number of b with 2^a 5^b in T
        h = hr[::-1]   # nonincreasing in a: T is closed under taking divisors
        inT = lambda a_, b_: b_ < h[a_]
        if all(inT(a_, b_) != inT(9 - a_, 9 - b_) for a_ in range(10) for b_ in range(10)): out += 1
    return out
V["ch-hmmt26"] = ikey("2026-hmmt-february-combinatorics-5", hmmt26())
def aime22():   # 2022 AIME I 9: all 12!/2^6 arrangements of the multiset
    # an arrangement is a matching of the 12 positions into 6 pairs, then a colour for each pair
    from math import factorial
    def allpairs(free):
        if not free: return 1
        return sum(allpairs([p for p in free if p not in (free[0], j)]) for j in free[1:])
    assert allpairs(list(range(12))) * factorial(6) == factorial(12) // 2 ** 6
    tot = factorial(12) // 2 ** 6
    def place(free, k):
        if k == 0: return 1
        f0 = free[0]; t = 0
        for j in free[1:]:
            if (j - f0 - 1) % 2 == 0: t += place([p for p in free if p not in (f0, j)], k - 1)
        return t
    ev = place(list(range(12)), 6) * factorial(6)   # unordered position pairs, then the colours assigned to them
    return Fr(ev, tot)
pr = aime22()
V["ch-aime22"] = ikey("2022-aime-i-9", pr.numerator + pr.denominator)
def aime09():   # 2009 AIME I 9: every arrangement of 1111333 cut into three prices of 1 to 4 digits
    out = 0
    for w in set(itertools.permutations("1111333")):
        for i in range(1, 7):
            for j in range(i + 1, 7):
                parts = (w[:i], w[i:j], w[j:])
                if all(1 <= len(p) <= 4 for p in parts): out += 1
    return out
V["ch-aime09"] = ikey("2009-aime-i-9", aime09())
def aime13():   # 2013 AIME II 9: compositions of 7 with a colour per part, all three colours used
    out = 0
    for cuts in itertools.product((0, 1), repeat=6):
        parts = sum(cuts) + 1
        out += sum(1 for col in itertools.product(range(3), repeat=parts) if len(set(col)) == 3)
    return out
V["ch-aime13"] = ikey("2013-aime-ii-9", aime13() % 1000)
def hmmt08():
    out = 0
    for a_ in itertools.product(range(2), range(3), range(4), range(5)):
        rest = 19 - sum(a_)
        if rest < 0: continue
        for b1 in range(rest // 2 + 1):
            for b2 in range((rest - 2 * b1) // 3 + 1):
                for b3 in range((rest - 2 * b1 - 3 * b2) // 4 + 1):
                    if (rest - 2 * b1 - 3 * b2 - 4 * b3) % 5 == 0: out += 1
    return out
V["ch-hmmt08"] = ikey("2008-hmmt-february-combinatorics-10", hmmt08())
def aime14():
    funcs = list(itertools.product(range(4), repeat=4))
    from collections import Counter
    rng = Counter(frozenset(f) for f in funcs)
    good = sum(cf * cg for R, cf in rng.items() for S_, cg in rng.items() if not (R & S_))
    return Fr(good, 4 ** 8)
V["ch-aime14"] = ikey("2014-aime-i-12", aime14().numerator)

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if isinstance(v, str) or isinstance(v, sp.Basic) else sp.nsimplify(v)) for k, v in V.items()}

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    n = 0
    for S in itertools.combinations(range(12), 6):
        d = m = 0
        for i in range(12): d += 1 if i in S else -1; m = max(m, d)
        n += m == 2
    return n
V["p-own-lead"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
@lru_cache(None)
def _beh(a, b): return 0 if a < 0 or b < 0 or b - a > 2 else 1 if a == b == 0 else _beh(a - 1, b) + _beh(a, b - 1)
V["p-behind2"] = _beh(8, 5)

finish("combinatorics-2/C2.7", V, LETTER)
