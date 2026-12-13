#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.9 (Conditional Probability and Probability Distributions).

The chapter computes with Bayes' theorem, the binomial and hypergeometric formulas, symmetry and areas. This
script avoids those shortcuts where it can: finite experiments are listed outcome by outcome with exact weights
(every die roll, every draw order, every seating), conditional probabilities are ratios of listed weights,
infinite waiting-time sums are exact partial sums with the tail bounded, and areas are exact integrals checked
against a fine grid count. Letter answers are located among the choices.

usage: python3 tools/curriculum/verify/c2_09.py [--print]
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
    """The choice nearest to value (for 'closest to' questions); the runner-up must be clearly farther."""
    d = sorted((abs(float(sp.nsimplify(v)) - float(value)), k) for k, v in choices.items())
    assert d[0][0] < d[1][0] / 2, (slug, d)
    LETTER[slug] = (d[0][1], sp.nsimplify(choices[d[0][1]])); return d[0][1]
def ikey(slug, value): return value
def mn(p):
    p = Fr(p); return p.numerator + p.denominator
def cond(space, A, B):
    """P(A | B) over a list of (outcome, weight)."""
    pb = sum(w for o, w in space if B(o)); return sum(w for o, w in space if B(o) and A(o)) / pb
def product_space(*factors):
    """Independent stages: each factor a list of (value, weight); outcomes are tuples."""
    out = [((), Fr(1))]
    for f in factors: out = [(o + (v,), w * x) for o, w in out for v, x in f]
    return out
DIE = [(i, Fr(1, 6)) for i in range(1, 7)]
def grid_area(pred, n=600, box=(0, 1, 0, 1)):
    """Fraction of an n-by-n grid of cell centres in box satisfying pred (a check on an exact area)."""
    x0, x1, y0, y1 = box; c = 0
    for i in range(n):
        x = x0 + (x1 - x0) * (i + .5) / n
        for j in range(n):
            if pred(x, y0 + (y1 - y0) * (j + .5) / n): c += 1
    return c / n / n

# ---------------- Opening: three cards, a red face showing ----------------
cards = [("R", "R"), ("B", "B"), ("R", "B")]
faces = [((c, s), Fr(1, 6)) for c in range(3) for s in range(2)]       # a card, then a side up, uniformly
V["open-cards"] = cond(faces, lambda o: cards[o[0]][1 - o[1]] == "R", lambda o: cards[o[0]][o[1]] == "R")
assert V["open-cards"] == Fr(2, 3)

# ---------------- C2.9.1 Total probability and Bayes ----------------
urn = product_space([(1, Fr(1, 2)), (2, Fr(1, 2))], [(k, Fr(1, 4)) for k in range(4)])  # ball k of 4; urn 1: 3 red, urn 2: 1 red
red = lambda o: (o[1] < 3) if o[0] == 1 else (o[1] < 1)
V["c-urn"] = cond(urn, lambda o: o[0] == 1, red)
# 2015 AIME II 2: 100 students by class, Latin takers listed
students = [(c, l) for c, n, lat in (("fr", 40, 40), ("so", 30, 24), ("ju", 20, 10), ("se", 10, 2)) for l in [True] * lat + [False] * (n - lat)]
p = Fr(sum(1 for c, l in students if l and c == "so"), sum(1 for c, l in students if l))
V["ex-aime15"] = ikey("2015-aime-ii-2", mn(p))
# 2012 AMC 10B 18: a population of 500*50 people, the test outcomes listed in proportion
N = 500 * 50
sick = N // 500; well = N - sick
pos_sick, pos_well = sick, well * 2 // 100
assert well * 2 % 100 == 0
V["ex-amc12"] = closest("2012-amc-10b-18", {"A": "1/98", "B": "1/9", "C": "1/11", "D": "49/99", "E": "98/99"}, Fr(pos_sick, pos_sick + pos_well))
assert Fr(pos_sick, pos_sick + pos_well) == Fr(50, 549)
# own: machine A makes 60% of the parts, 2% of them faulty; machine B 40%, 5% faulty (1000 parts listed)
parts = [("A", i < 12) for i in range(600)] + [("B", i < 20) for i in range(400)]
V["c-tree"] = Fr(sum(1 for mch, bad in parts if bad and mch == "B"), sum(1 for mch, bad in parts if bad))
# 2019 BMT 2: ten coins, a side up
coins = [((c, s), Fr(1, 20)) for c in range(10) for s in range(2)]
tails = lambda o: o[0] == 9 or o[1] == 1
V["p-bmt19"] = cond(coins, lambda o: o[0] == 9, tails)
# 2017 AMC 10B 11: 100 students
st = [("like", "like")] * 48 + [("like", "dis")] * 12 + [("dis", "dis")] * 36 + [("dis", "like")] * 4
V["p-amc17"] = setL("2017-amc-10b-11", {"A": "1/10", "B": "12/100", "C": "1/5", "D": "1/4", "E": "1/3"},
                    Fr(sum(1 for a, s in st if s == "dis" and a == "like"), sum(1 for a, s in st if s == "dis")))
# 1994 AHSME 27: 18 kernels in proportion (12 white, 6 yellow)
kern = [("w", i < 6) for i in range(12)] + [("y", i < 4) for i in range(6)]
V["p-ahsme94"] = setL("1994-ahsme-27", {"A": "1/2", "B": "5/9", "C": "4/7", "D": "3/5", "E": "2/3"},
                      Fr(sum(1 for c, pp in kern if pp and c == "w"), sum(1 for c, pp in kern if pp)))
# 2016 AIME II 2: solve for the conditional chance, then list the four weather outcomes
q = sp.symbols("q"); qv = sp.solve(sp.Rational(4, 10) * 2 * q + sp.Rational(6, 10) * q - sp.Rational(3, 10), q)[0]
qv = Fr(int(sp.fraction(qv)[0]), int(sp.fraction(qv)[1]))
wx = {(1, 1): Fr(4, 10) * 2 * qv, (1, 0): Fr(4, 10) * (1 - 2 * qv), (0, 1): Fr(6, 10) * qv, (0, 0): Fr(6, 10) * (1 - qv)}
assert wx[(1, 1)] + wx[(0, 1)] == Fr(3, 10) and wx[(1, 1)] == 2 * qv * Fr(4, 10)
V["p-aime16"] = ikey("2016-aime-ii-2", mn(1 - wx[(0, 0)]))
# 2022 AIME II 2: every pairing and every match outcome listed
def beats(x, y):
    pAC = Fr(2, 3); strong = {"A", "C"}
    if {x, y} == {"A", "C"}: return pAC if x == "A" else 1 - pAC
    if x in strong and y not in strong: return Fr(3, 4)
    if y in strong and x not in strong: return Fr(1, 4)
    return Fr(1, 2)
tot = Fr(0)
for pair in (("A", "C", "J", "S"), ("A", "J", "C", "S"), ("A", "S", "C", "J")):
    for w1 in pair[:2]:
        for w2 in pair[2:]:
            l1 = pair[1] if w1 == pair[0] else pair[0]; l2 = pair[3] if w2 == pair[2] else pair[2]
            pr = Fr(1, 3) * beats(w1, l1) * beats(w2, l2)
            if w1 == "C": tot += pr * beats("C", w2)
            if w2 == "C": tot += pr * beats("C", w1)
V["p-aime22"] = ikey("2022-aime-ii-2", mn(tot))

# ---------------- C2.9.2 Binomial and hypergeometric ----------------
def binom_listed(n, p, k):
    """P(exactly k successes) by listing all 2^n success patterns."""
    return sum(p ** sum(s) * (1 - p) ** (n - sum(s)) for s in itertools.product((0, 1), repeat=n) if sum(s) == k)
V["c-binom"] = binom_listed(5, Fr(1, 3), 2)
# with and without replacement: 4 red and 6 blue, three draws
balls = ["r"] * 4 + ["b"] * 6
V["c-repl"] = Fr(sum(1 for t in itertools.permutations(range(10), 3) if sum(balls[i] == "r" for i in t) == 2), 10 * 9 * 8)
with_repl = Fr(sum(1 for t in itertools.product(range(10), repeat=3) if sum(balls[i] == "r" for i in t) == 2), 1000)
assert V["c-repl"] == Fr(3, 10) and with_repl == Fr(288, 1000)
# 2009 AIME I 3: solve, then check against the listed probabilities
pp = sp.symbols("p", positive=True)
sol = [s for s in sp.solve(sp.Eq(math.comb(8, 3) * pp ** 3 * (1 - pp) ** 5 * 25, math.comb(8, 5) * pp ** 5 * (1 - pp) ** 3), pp) if 0 < s < 1]
assert len(sol) == 1; p9 = Fr(str(sol[0]))
assert binom_listed(8, p9, 3) * 25 == binom_listed(8, p9, 5)
V["ex-aime09"] = ikey("2009-aime-i-3", mn(p9))
sol = [s for s in sp.solve(sp.Eq(5 * pp * (1 - pp) ** 4, 10 * pp ** 2 * (1 - pp) ** 3), pp) if 0 < s < 1]
assert len(sol) == 1; p89 = Fr(str(sol[0]))
assert binom_listed(5, p89, 1) == binom_listed(5, p89, 2) != 0
V["ex-aime89"] = ikey("1989-aime-5", mn(binom_listed(5, p89, 3)))
# 2024 AIME I 4: every draw of four from ten
jen = {0, 1, 2, 3}
draws = list(itertools.combinations(range(10), 4))
prize = [d for d in draws if len(jen & set(d)) >= 2]
V["ex-aime24"] = ikey("2024-aime-i-4", mn(Fr(sum(1 for d in prize if len(jen & set(d)) == 4), len(prize))))
assert len(prize) == 115
# practice
assert binom_listed(3, Fr(7, 10), 1) == Fr(189, 1000)   # 2008 AMC 10B 17, (B): left for Volume I level
six = Fr(sum(1 for r in itertools.product(range(1, 7), repeat=6) if sum(x >= 5 for x in r) >= 5), 6 ** 6)
V["p-ahsme74"] = setL("1974-ahsme-24", {"A": "13/729", "B": "12/729", "C": "2/729", "D": "3/729"}, six)
ns = [n for n in range(3, 40) if math.comb(n, 2) * 3 == math.comb(n, 3)]   # C(n,2)(1/4)^2(3/4)^(n-2) = C(n,3)(1/4)^3(3/4)^(n-3)
assert ns == [11] and binom_listed(11, Fr(1, 4), 2) == binom_listed(11, Fr(1, 4), 3)
V["p-amc15"] = setL("2015-amc-12b-17", {"A": 5, "B": 8, "C": 10, "D": 11, "E": 13}, 11)
sol = [s for s in sp.solve(sp.Eq(6 * pp ** 2 * (1 - pp) ** 2, sp.Rational(1, 6)), pp) if s < sp.Rational(1, 2)]
assert len(sol) == 1
V["p-amc10"] = setL("2010-amc-12a-15", {"A": "(sqrt(15)-3)/6", "B": "(6-sqrt(6*sqrt(6)+2))/12", "C": "(sqrt(2)-1)/2", "D": "(3-sqrt(3))/6", "E": "(sqrt(3)-1)/2"}, sol[0])
dele = ["M"] * 2 + ["C"] * 3 + ["U"] * 4
tri = list(itertools.combinations(range(9), 3))
V["p-aime15"] = ikey("2015-aime-i-2", mn(Fr(sum(1 for t in tri if len({dele[i] for i in t}) == 2), len(tri))))
# 2026 AMC 10A 16: every 7-subset of the 14 balls
urn14 = ["R"] * 6 + ["B"] * 4 + ["W"] * 4
def score(s):
    c = {k: sum(urn14[i] == k for i in s) for k in "RBW"}; return min(c["R"], 3) + min(c["B"], 2) + min(c["W"], 2)
sev = list(itertools.combinations(range(14), 7)); lo = min(map(score, sev))
assert lo == 4
V["r-amc26"] = setL("2026-amc-10a-16", {"A": "1/858", "B": "5/3432", "C": "1/312", "D": "2/429", "E": "5/264"},
                    Fr(sum(1 for s in sev if score(s) == lo), len(sev)))

# ---------------- C2.9.3 Conditional counting and symmetry ----------------
# the fifth card of a shuffled deck is an ace: all orders of 4 aces among 52 positions, as position sets
V["c-ace"] = Fr(sum(1 for s in itertools.combinations(range(52), 4) if 4 in s), math.comb(52, 4))
# 2018 HMMT November General 2: Zack, Mihir and Andrew's seats among 27 (teams of nine)
team = lambda i: i // 9
trip = [(z, m, a) for z, m, a in itertools.permutations(range(27), 3)]
V["ex-hmmt18"] = cond([(t, Fr(1)) for t in trip], lambda t: team(t[0]) == team(t[2]), lambda t: team(t[0]) != team(t[1]) and team(t[1]) != team(t[2]))
# 2021 Spring AMC 10B 18: exact by the first-new-type recursion over the set of evens seen, and by partial sums
@lru_cache(None)
def allev(seen):
    if seen == frozenset({2, 4, 6}): return Fr(1)   # an odd will come; success then
    # next roll: odd ends in failure; a seen even repeats; an unseen even adds
    new = [e for e in (2, 4, 6) if e not in seen]
    stay = Fr(len(seen), 6); return sum(Fr(1, 6) * allev(seen | {e}) for e in new) / (1 - stay)
V["ex-amc21"] = setL("2021-spring-amc-10b-18", {"A": "1/120", "B": "1/32", "C": "1/20", "D": "3/20", "E": "1/6"}, allev(frozenset()))
# brute force on sequences of length <= 12 (the remaining weight bounded)
acc = Fr(0)
for L in range(3, 13):
    for s in itertools.product((2, 4, 6), repeat=L):
        if set(s) == {2, 4, 6}: acc += Fr(1, 6) ** L * Fr(1, 2)
assert 0 <= Fr(1, 20) - acc < Fr(1, 2) ** 12   # what is missing needs twelve evens first
# the lemma's numbers: first new type among the relevant outcomes
# a die is rolled until a 1, 2 or 6 appears: it is a 1 or a 2 (five rolls listed, given that one of them appears)
V["c-first"] = cond(product_space(*[DIE] * 5), lambda o: [x for x in o if x in (1, 2, 6)][0] in (1, 2), lambda o: any(x in (1, 2, 6) for x in o))
assert Fr(3, 5) == cond(product_space(DIE, DIE, DIE), lambda o: len(set(o)) == 3, lambda o: sum(o) == 6)
V["p-ahsme96"] = setL("1996-ahsme-16", {"A": "1/6", "B": "91/216", "C": "1/2", "D": "8/15", "E": "7/12"},
                      cond(product_space(DIE, DIE, DIE), lambda o: 2 in o, lambda o: o[0] + o[1] == o[2]))
# 2023 AIME I 1: positions of the five men among 14
men = list(itertools.combinations(range(14), 5))
V["p-aime23"] = ikey("2023-aime-i-1", mn(Fr(sum(1 for s in men if all((i + 7) % 14 not in s for i in s)), len(men))))
# 2026 AMC 10A 12: exact by counting color sequences with the last three of the given form
def socks(n):
    """P(exactly 2 left) for n red and n blue, over all C(2n,n) colorings of positions (listed for small n)."""
    tot = good = 0
    for reds in itertools.combinations(range(2 * n), n):
        s = ["b"] * (2 * n)
        for i in reds: s[i] = "r"
        tot += 1
        # removal stops when one color is exhausted: the left-over socks are the final run of the other color
        j = 2 * n - 1
        while j > 0 and s[j - 1] == s[2 * n - 1]: j -= 1
        if 2 * n - j == 2: good += 1
    return Fr(good, tot)
for n in range(2, 8):   # the formula 2*C(2n-3,n-2)/C(2n,n), = n/(2(2n-1)) for n>=2, matches the listing
    assert socks(n) == Fr(2 * math.comb(2 * n - 3, n - 2), math.comb(2 * n, n))
s100 = Fr(2 * math.comb(197, 98), math.comb(200, 100))
V["p-socks"] = setL("2026-amc-10a-12", {"A": "27/196", "B": "49/198", "C": "247/990", "D": "50/199", "E": "25/99"}, s100)
# 2016 HMMT November General 6: every arrangement of 1..11 is too many; list by the middle value and the
# sets of numbers on each side (the counts of orders inside each side are the same for every choice)
num = den = 0
for m in range(1, 12):
    others = [x for x in range(1, 12) if x != m]
    for left in itertools.combinations(others, 5):
        right = [x for x in others if x not in left]
        if sum(x < m for x in left) == 1:
            den += 1
            if sum(x < m for x in right) == 1: num += 1
V["r-hmmt16"] = Fr(num, den)

# ---------------- C2.9.4 Geometric probability ----------------
x, y, z, m = sp.symbols("x y z m", real=True)
# two people meet within 15 minutes of an hour
# c-disk: uniform in the unit disk, P(r <= t) = area ratio = t^2; at t = 1/2 it is 1/4, not 1/2
_t, _r, _th = sp.symbols("t r theta", positive=True)
_cdf = sp.integrate(sp.integrate(_r, (_r, 0, _t)), (_th, 0, 2 * sp.pi)) / sp.pi
assert sp.simplify(_cdf - _t**2) == 0 and _cdf.subs(_t, sp.Rational(1, 2)) == sp.Rational(1, 4)
assert (sp.pi * sp.Rational(1, 2)**2) / sp.pi == sp.Rational(1, 4)
V["c-disk"] = "B"
V["c-meet"] = 1 - Fr(45, 60) ** 2
assert abs(grid_area(lambda a, b: abs(a - b) <= .25) - 7 / 16) < 3e-3
# Bertrand: three models of a random chord in the unit circle, P(chord longer than sqrt 3)
th = sp.symbols("theta")
ends = sp.integrate(sp.Piecewise((1, (th > 2 * sp.pi / 3) & (th < 4 * sp.pi / 3)), (0, True)), (th, 0, 2 * sp.pi)) / (2 * sp.pi)
assert sp.simplify(ends - sp.Rational(1, 3)) == 0
assert abs(grid_area(lambda a, b: 2 * math.sin(math.pi * abs(a - b)) > math.sqrt(3)) - 1 / 3) < 3e-3   # two uniform endpoints
assert abs(grid_area(lambda a, b: a < .5) - .5) < 1e-9   # radius model: distance from centre uniform on [0,1], need d < 1/2
mid = grid_area(lambda a, b: a * a + b * b < .25 if a * a + b * b < 1 else False, box=(-1, 1, -1, 1)) / grid_area(lambda a, b: a * a + b * b < 1, box=(-1, 1, -1, 1))
assert abs(mid - .25) < 3e-3
V["ex-bertrand"] = None
# 1998 AIME 9
msol = [s for s in sp.solve(sp.Eq(1 - (60 - m) ** 2 / 3600, sp.Rational(2, 5)), m) if 0 < s < 60]
assert len(msol) == 1 and sp.simplify(msol[0] - (60 - 12 * sp.sqrt(15))) == 0
assert abs(grid_area(lambda a, b: abs(a - b) * 60 <= float(msol[0])) - .4) < 3e-3
V["ex-aime98"] = ikey("1998-aime-9", 60 + 12 + 15)
# 2015 HMMT November General 2: obtuse with sides a, b, 1 (1 the longest since a, b <= 1)
ob = sp.pi / 4 - sp.Rational(1, 2)
assert abs(grid_area(lambda a, b: a + b > 1 and a * a + b * b < 1) - float(ob)) < 3e-3
V["ex-hmmt15"] = ikey("2015-hmmt-november-general-2", (sp.pi - 2) / 4)
assert sp.simplify(V["ex-hmmt15"] - ob) == 0
# practice
V["p-amc17a"] = setL("2017-amc-10a-15", {"A": "1/2", "B": "2/3", "C": "3/4", "D": "5/6", "E": "7/8"},
                     sp.integrate(sp.integrate(1, (y, x, 4034)), (x, 0, 2017)) / (2017 * 4034))
inner = lambda s: (1 - 2 * s) ** 2
V["p-aime10"] = ikey("2010-aime-ii-2", mn(inner(Fr(1, 5)) - inner(Fr(1, 3))))
assert abs(grid_area(lambda a, b: .2 <= min(a, b, 1 - a, 1 - b) <= 1 / 3) - float(inner(Fr(1, 5)) - inner(Fr(1, 3)))) < 3e-3
# 2020 AIME II 2: area of {slope >= 1/2} exactly, by integrating in x on each side of 5/8
a0, b0 = sp.Rational(5, 8), sp.Rational(3, 8)
right = sp.integrate(1 - sp.Max(0, sp.Min(1, b0 + (x - a0) / 2)), (x, a0, 1))   # above the line, x > 5/8
left = sp.integrate(sp.Min(1, sp.Max(0, b0 + (x - a0) / 2)), (x, 0, a0))        # below the line, x < 5/8
area = sp.nsimplify(right + left)
assert abs(grid_area(lambda a, b: (b - .375) / (a - .625) >= .5 if a != .625 else True) - float(area)) < 3e-3
V["p-aime20"] = ikey("2020-aime-ii-2", mn(Fr(int(sp.fraction(area)[0]), int(sp.fraction(area)[1]))))
# 2003 AMC 12B 25: three points; fix the first at angle 0, the other two uniform; all chords < radius
# means all central angles between pairs < 60 degrees
p3 = grid_area(lambda a, b: all(min(abs(u - v), 1 - abs(u - v)) < 1 / 6 for u, v in ((0, a), (0, b), (a, b))))
V["p-amc03"] = setL("2003-amc-12b-25", {"A": "1/36", "B": "1/24", "C": "1/18", "D": "1/12", "E": "1/9"}, Fr(1, 12))
assert abs(p3 - 1 / 12) < 3e-3
# 2026 AMC 10B 13: the chord PQ of the radius-2 circle stays >= 1 from O iff the central angle <= 120 degrees
p26 = grid_area(lambda a, b: 2 * math.cos(math.pi * min(abs(a - b), 1 - abs(a - b))) >= 1)
V["p-amc26b"] = setL("2026-amc-10b-13", {"A": "1/3", "B": "1-pi/6", "C": "1/2", "D": "pi/6", "E": "2/3"}, Fr(2, 3))
assert abs(p26 - 2 / 3) < 3e-3
# review: 2019 AMC 10A 22 (mixed model, exact by cases)
pts = [(0, Fr(1, 4), "p"), (1, Fr(1, 4), "p"), (None, Fr(1, 2), "u")]
tot = Fr(0)
for (u, wu, _), (v, wv, _) in itertools.product(pts, pts):
    if u is not None and v is not None: pr = Fr(1) if abs(u - v) > Fr(1, 2) else Fr(0)
    elif u is not None or v is not None: pr = Fr(1, 2)                       # |c - U| > 1/2 for c in {0,1}
    else: pr = Fr(1, 4)                                                       # two uniforms: two corner triangles
    tot += wu * wv * pr
assert abs(grid_area(lambda a, b: abs(a - b) > .5) - .25) < 3e-3
V["r-amc19"] = setL("2019-amc-10a-22", {"A": "1/3", "B": "7/16", "C": "1/2", "D": "9/16", "E": "2/3"}, tot)
# 2012 AMC 10A 25: P = (n-2)^3/n^3 > 1/2 (shift away the gaps), checked on a grid for n = 10
assert all(((n - 2) ** 3 / n ** 3 > .5) == (n >= 10) for n in range(3, 20))
c = 0; nn = 10; g = 67
for i in range(g):
    for j in range(g):
        for k in range(g):
            a, b, cc = sorted((nn * (i + .5) / g, nn * (j + .5) / g, nn * (k + .5) / g))
            if b - a > 1 and cc - b > 1: c += 1
assert abs(c / g ** 3 - .512) < 2e-2
V["r-amc12"] = setL("2012-amc-10a-25", {"A": 7, "B": 8, "C": 9, "D": 10, "E": 11}, 10)

# ---------------- C2.9.5 Inference from repeated or partial observations ----------------
# own check: box A has 2 red 1 blue, box B 1 red 2 blue; a box at random, two draws with replacement, both red
boxA, boxB = Fr(2, 3), Fr(1, 3)
post = (boxA ** 2) / (boxA ** 2 + boxB ** 2)
V["c-post"] = post
assert post == Fr(4, 5)
# 2014 AIME II 6: rolls listed for each die
fair = DIE; bias = [(6, Fr(2, 3))] + [(i, Fr(1, 15)) for i in range(1, 6)]
space = [((d,) + o, Fr(1, 2) * w) for d, f in (("f", fair), ("b", bias)) for o, w in product_space(f, f, f)]
V["ex-aime14"] = ikey("2014-aime-ii-6", mn(cond(space, lambda o: o[3] == 6, lambda o: o[1] == 6 and o[2] == 6)))
# 2012 PUMaC A3: two die choices and two rolls listed
dA = [(i, Fr(1, 6)) for i in range(1, 7)]; dB = [(i, Fr(1, 6)) for i in range(3, 9)]
sp2 = [((c1, c2, r1, r2), Fr(1, 4) * w1 * w2) for c1, f1 in (("A", dA), ("B", dB)) for c2, f2 in (("A", dA), ("B", dB))
       for r1, w1 in f1 for r2, w2 in f2]
V["ex-pumac12"] = ikey("2012-pumac-division-a-combinatorics-3", mn(cond(sp2, lambda o: o[0] == o[1], lambda o: o[2] + o[3] == 9)))
# own example: one coin is fair, the other lands heads with probability 3/4; three tosses of one coin give two heads
coinF = [(1, Fr(1, 2)), (0, Fr(1, 2))]; coinB = [(1, Fr(3, 4)), (0, Fr(1, 4))]
sp3 = [((c,) + o, Fr(1, 2) * w) for c, f in (("F", coinF), ("B", coinB)) for o, w in product_space(f, f, f)]
V["ex-report"] = None
ordered = cond(sp3, lambda o: o[0] == "B", lambda o: o[1:] == (1, 1, 0))
unordered = cond(sp3, lambda o: o[0] == "B", lambda o: sum(o[1:]) == 2)
assert ordered == unordered == Fr(9, 17)
assert cond([((c,) + o, Fr(1, 2) * w) for c, f in (("F", coinF), ("B", coinB)) for o, w in product_space(f, f, f, f)], lambda o: o[4] == 1, lambda o: sum(o[1:4]) == 2) == Fr(43, 68)
# 2010 CHMMC Fall 11: the weighted face and five rolls listed (6^5 sequences for each hypothesis)
def wdie(h): return [(f, Fr(1, 2) if f == h else Fr(1, 10)) for f in range(1, 7)]
sp4 = [((h,) + o, Fr(1, 6) * w) for h in range(1, 7) for o, w in product_space(*[wdie(h)] * 5)]
obs = lambda o: sorted(o[1:6]) == [1, 2, 3, 4, 5]
postw = {h: cond(sp4, lambda o, h=h: o[0] == h, obs) for h in range(1, 7)}
assert postw[6] == Fr(1, 26) and sum(postw.values()) == 1
V["p-chmmc10"] = sum(postw[h] * dict(wdie(h))[6] for h in range(1, 7))
# 2019 HMMT February C2: five d20s, at least three 20s; first two show 20, 19
# (outcome classes: 20 or not, with the 19 tracked for the first two dice only)
D20 = [(20, Fr(1, 20)), (19, Fr(1, 20)), (0, Fr(18, 20))]
sp5 = product_space(*[D20] * 5)
V["p-hmmt19"] = cond(sp5, lambda o: o[2:] == (20, 20, 20), lambda o: sum(v == 20 for v in o) >= 3 and o[0] == 20 and o[1] == 19)
# 2020 Lehigh 20: children as (sex, day), listed
kids = [(s, d) for s in "BG" for d in range(7)]
fam = [(k1, k2) for k1 in kids for k2 in kids]
V["p-lehigh20"] = Fr(sum(1 for f in fam if ("B", 0) in f and all(k[0] == "B" for k in f)), sum(1 for f in fam if ("B", 0) in f))
# 2016 CMIMC C3: Zachary's three markers listed, the orange added, one drawn
mk = [((cols, i), Fr(1, 8) * Fr(1, 4)) for cols in itertools.product("BO", repeat=3) for i in range(4)]
hat = lambda o: list(o[0]) + ["O"]
V["p-cmimc16"] = ikey("2016-cmimc-combinatorics-3", mn(cond(mk, lambda o: hat(o).count("O") >= 2, lambda o: hat(o)[o[1]] == "O")))
# review: 2004 HMMT February C8, every urn choice and draw listed (without replacement)
def hmmt04():
    out = []
    for u1 in "AB":
        U = {"A": ["W"] * 4 + ["R"] * 2, "B": ["R"] * 3 + ["K"] * 3}
        for i1 in range(6):
            b1 = U[u1][i1]
            U2 = {k: list(v) for k, v in U.items()}; del U2[u1][i1]
            for u2 in "AB":
                for i2 in range(len(U2[u2])):
                    out.append(((b1, U2[u2][i2]), Fr(1, 2) * Fr(1, 6) * Fr(1, 2) * Fr(1, len(U2[u2]))))
    return out
V["r-hmmt04"] = cond(hmmt04(), lambda o: o[0] == "R", lambda o: o[1] == "K")
# 2014 AIME I 2
Ns = [N for N in range(0, 400) if Fr(4, 10) * Fr(16, 16 + N) + Fr(6, 10) * Fr(N, 16 + N) == Fr(58, 100)]
V["r-aime14"] = ikey("2014-aime-i-2", Ns[0])
assert Ns == [144]

# ---------------- C2.9.6 Geometric and negative binomial ----------------
def tail_sum(term, K):
    """Exact partial sum to K and the claimed limit compared by the caller."""
    return sum(term(k) for k in range(1, K + 1))
V["c-geo"] = Fr(5, 6) ** 3
assert V["c-geo"] == Fr(sum(1 for r in itertools.product(range(1, 7), repeat=3) if 6 not in r), 216)
V["c-negbin"] = Fr(sum(1 for s in itertools.product((0, 1), repeat=7) if s[-1] == 1 and sum(s) == 3), 2 ** 7)
# 2009 AIME II 8: P(|D - L| <= 1), the pair sum truncated with the tail bounded
g = lambda k: Fr(5, 6) ** (k - 1) * Fr(1, 6)
K = 160
part = sum(g(a) * g(b) for a in range(1, K) for b in range(1, K) if abs(a - b) <= 1)
assert 0 < Fr(8, 33) - part < Fr(5, 6) ** (K - 2)
V["ex-aime09b"] = ikey("2009-aime-ii-8", mn(Fr(8, 33)))
# 2004 HMMT February C5: all 2^7 game strings of length 7, the series stopping at five wins
def series_len(seq):
    a = b = 0
    for i, s in enumerate(seq):
        a += s; b += 1 - s
        if a == 5 or b == 5: return i + 1
    return None
pr7 = sum(Fr(2, 3) ** sum(s) * Fr(1, 3) ** (9 - sum(s)) for s in itertools.product((0, 1), repeat=9) if series_len(s) == 7)
V["ex-hmmt04"] = pr7
# practice
part = tail_sum(lambda k: (Fr(1, 2) ** k) ** 3, 60)
assert 0 < Fr(1, 7) - part < Fr(1, 8) ** 59
V["p-amc16b"] = setL("2016-amc-12b-19", {"A": "1/8", "B": "1/7", "C": "1/6", "D": "1/4", "E": "1/3"}, Fr(1, 7))
part = tail_sum(lambda k: (Fr(2, 3) * Fr(3, 5)) ** (k - 1) * Fr(1, 3), 80)
assert 0 < Fr(5, 9) - part < Fr(2, 5) ** 78
V["p-amc17b"] = setL("2017-amc-10a-18", {"A": 1, "B": 2, "C": 3, "D": 4, "E": 5}, 9 - 5)
part = tail_sum(lambda k: Fr(27, 64) ** (k - 1) * Fr(3, 4) * Fr(1, 4), 80)
assert 0 < Fr(12, 37) - part < Fr(27, 64) ** 78
V["p-hmmt07"] = Fr(12, 37)
part = sum(g(n) * (1 - Fr(5, 6) ** n) for n in range(1, 200))
assert 0 < Fr(6, 11) - part < Fr(5, 6) ** 198
V["p-bmt23"] = Fr(6, 11)
# 2024 AMC 10A 17: games listed, then p solved
P = sp.symbols("P")
wins = 0
for g3 in itertools.product((1, 0), repeat=3):
    pr = (sp.Rational(2, 3) if g3[0] else sp.Rational(1, 3)) * (P if g3[1] else 1 - P) * (P if g3[2] else 1 - P)
    a = b = 0
    for s in g3:
        a += s; b += 1 - s
        if a == 2: wins += pr; break
        if b == 2: break
sol = [s for s in sp.solve(sp.Eq(sp.expand(wins), sp.Rational(1, 2)), P) if 0 <= s <= 1]
assert len(sol) == 1 and sp.simplify(sol[0] - (4 - sp.sqrt(10)) / 2) == 0
V["p-amc24"] = setL("2024-amc-10a-17", {"A": 10, "B": 11, "C": 12, "D": 13, "E": 14}, 4 + 10)
# own: a best-of-seven series, the team winning each game with probability 2/3, two ways
b7 = sum(Fr(2, 3) ** sum(s) * Fr(1, 3) ** (7 - sum(s)) for s in itertools.product((0, 1), repeat=7) if sum(s) >= 4)
nb = sum(math.comb(3 + j, 3) * Fr(2, 3) ** 4 * Fr(1, 3) ** j for j in range(4))
assert b7 == nb
V["p-series"] = b7
# review: 2019 AMC 10B 21, flip strings until HH or TT, listed to length 16 (longer ones have weight below 2^-15)
tot = Fr(0)
for L in range(2, 17):
    for s in itertools.product("HT", repeat=L):
        st_ = "".join(s)
        if st_.endswith("HH") and "HH" not in st_[:-1] and "TT" not in st_:
            t2 = [i for i, ch in enumerate(st_) if ch == "T"][1:2]; h2 = [i for i, ch in enumerate(st_) if ch == "H"][1]
            if t2 and t2[0] < h2: tot += Fr(1, 2) ** L
assert 0 < Fr(1, 24) - tot < Fr(1, 2) ** 15
V["r-amc19b"] = setL("2019-amc-10b-21", {"A": "1/36", "B": "1/24", "C": "1/18", "D": "1/12", "E": "1/6"}, Fr(1, 24))
# review: 2026 AIME II 5: C(r,4)C(b,3) = C(r,5)C(b,2) with r, b >= 7 means 5(b-2) = 3(r-4), i.e. 3r - 5b = 2
vals = sorted(r + b for r in range(7, 400) for b in range(7, 400) if math.comb(r, 4) * math.comb(b, 3) == math.comb(r, 5) * math.comb(b, 2))
V["r-aime26"] = ikey("2026-aime-ii-5", sum(vals[:5]))
# review: 1991 AIME 13, largest red count with total <= 1991
best = max(r for t in range(2, 1992) for r in range(t + 1) if 2 * (r * (r - 1) + (t - r) * (t - r - 1)) == t * (t - 1))
V["r-aime91"] = ikey("1991-aime-13", best)
# review: 2001 AIME II 11, all 3^6 seasons
seas = list(itertools.product("WLT", repeat=6))
V["r-aime01"] = ikey("2001-aime-ii-11", mn(Fr(sum(1 for s in seas if s.count("W") > s.count("L")), len(seas))))

# ---------------- Challenge ----------------
# 2018 CMIMC C6: the race to 20 primes or 2 evens; on a roll, prime-only (3, 5) p=1/3, even-only (4, 6) 1/3,
# both (2) 1/6, neither (1) 1/6. Exact by recursion on (primes, evens).
@lru_cache(None)
def race(pr, ev):
    if pr >= 20 or ev >= 2: return None
    # P(last roll prime | state) by conditioning on the next roll that is not a 1
    res = Fr(0)
    for dp, de, w in ((1, 0, Fr(2, 5)), (0, 1, Fr(2, 5)), (1, 1, Fr(1, 5))):     # 3,5 / 4,6 / 2 among {2,...,6}
        nxt = race(pr + dp, ev + de)
        if nxt is None: res += w * (1 if dp else 0)
        else: res += w * nxt
    return res
V["ch-cmimc18"] = race(0, 0)
assert V["ch-cmimc18"] == Fr(31789157162171, 95367431640625)
# 2006 AIME II 10: A and B each have five other games; A wins the first
P5 = [Fr(math.comb(5, k), 32) for k in range(6)]
pa = sum(P5[a] * P5[b] for a in range(6) for b in range(6) if a + 1 > b)
V["ch-aime06"] = ikey("2006-aime-ii-10", mn(pa))
# 2015 HMMT February C9: draws of 65 from 50 R, 50 B, 30 Y with r = b + 5; next ball red
num = den = Fr(0)
for b in range(0, 51):
    r = b + 5; yy = 65 - r - b
    if not (0 <= r <= 50 and 0 <= yy <= 30): continue
    w = math.comb(50, r) * math.comb(50, b) * math.comb(30, yy)
    den += w; num += w * Fr(50 - r, 130 - 65)
V["ch-hmmt15"] = num / den
# 2004 AIME I 10: centre uniform in the 13-by-34 inner rectangle; distance to line AC (12y = 5x... scaled) >= 1
# exact: the bad band around the diagonal, computed as 1 - (area of two triangles similar to the corner triangles)
X0, Y0 = 36, 15
def dist_line(px, py): return abs(15 * px - 36 * py) / 39   # A=(0,0), C=(36,15)
c = 0; g = 600
for i in range(g):
    for j in range(g):
        px = 1 + 34 * (i + .5) / g; py = 1 + 13 * (j + .5) / g
        if dist_line(px, py) > 1: c += 1
# the good region is two right triangles: below the diagonal, 15x - 36y >= 39 inside [1,35]x[1,14] has corners
# (5,1), (35,1), (35,27/2); the other is its image under the half-turn about the centre
assert Fr(15 * 5 - 36 * 1) == 39 and Fr(15 * 35) - 36 * Fr(27, 2) == 39
tri_area = sp.Rational(1, 2) * 30 * sp.Rational(25, 2)
pexact = 2 * tri_area / (34 * 13)
assert abs(c / g / g - float(pexact)) < 3e-3
V["ch-aime04"] = ikey("2004-aime-i-10", mn(Fr(int(sp.fraction(pexact)[0]), int(sp.fraction(pexact)[1]))))
# 2017 AIME I 8: Q, R on the circle with diameter OP; QR = 200 sin(|a-b|) <= 100 iff |a-b| <= 30
p17 = 1 - Fr(45, 75) ** 2
assert abs(grid_area(lambda a, b: 200 * math.sin(math.radians(abs(a - b) * 75)) <= 100) - float(p17)) < 3e-3
V["ch-aime17"] = ikey("2017-aime-i-8", mn(p17))
# 2010 AIME II 13: p(a) by listing Blair and Corey's cards
def p10(a):
    rest = [c for c in range(1, 53) if c not in (a, a + 9)]
    good = tot = 0
    for bc in itertools.permutations(rest, 2):
        tot += 1
        good += all(c > a + 9 for c in bc) or all(c < a for c in bc)
    return Fr(good, tot)
vals = [p10(a) for a in range(1, 44)]
V["ch-aime10"] = ikey("2010-aime-ii-13", mn(min(v for v in vals if v >= Fr(1, 2))))

# ---------------- proofs (no values) ----------------
V["r-pos"] = None; V["r-memory"] = None

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if (v is None or isinstance(v, (str, sp.Basic))) else sp.nsimplify(v)) for k, v in V.items()}
V = {k: v for k, v in V.items() if v is not None}
finish("combinatorics-2/C2.9", V, LETTER)
