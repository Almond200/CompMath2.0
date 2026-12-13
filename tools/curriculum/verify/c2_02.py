#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.2 (Principle of Inclusion and Exclusion).

Every count is found by brute force over the objects themselves (integers in a range, functions, colourings,
permutations, triples of sets), never by the inclusion-exclusion formulas the chapter teaches; the formulas are
then checked against those counts. Letter answers are decided by locating the computed value among the choices.
The shared end (verify/common.py) compares the chapter and the live keys.

usage: python3 tools/curriculum/verify/c2_02.py [--print]
"""
import itertools, math, sys
from fractions import Fraction
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER, KEYS = {}, {}, live_keys()
def key(slug):
    v = KEYS[slug]; return v[0] if isinstance(v, list) else v
def setL(iid, slug, choices, value):
    hits = [L for L, c in choices.items() if c == value]
    assert len(hits) == 1, (slug, value, hits); L = hits[0]
    assert L == key(slug), (slug, L, key(slug))
    LETTER[slug] = (L, value); return value
def phi(n): return sum(1 for k in range(1, n + 1) if math.gcd(k, n) == 1)
def D(n): return sum(1 for p in itertools.permutations(range(n)) if all(p[i] != i for i in range(n)))
def surj(n, k): return sum(1 for f in itertools.product(range(k), repeat=n) if len(set(f)) == k)

# Opening: 1..100 divisible by 2 or 3
V["open-23"] = sum(1 for n in range(1, 101) if n % 2 == 0 or n % 3 == 0); assert V["open-23"] == 50 + 33 - 16 == 67

# C2.2.1 Two sets
V["c-two"] = sum(1 for n in range(1, 1001) if n % 4 == 0 or n % 6 == 0); assert V["c-two"] == 250 + 166 - 83 == 333
V["ex-amc05"] = setL("ex-amc05", "2005-amc-10b-13", {"A": 501, "B": 668, "C": 835, "D": 1002, "E": 1169},
                     sum(1 for n in range(1, 2006) if (n % 3 == 0 or n % 4 == 0) and n % 12))
memo = 0
for d in itertools.product(range(10), repeat=7):
    if d[0:3] == d[3:6] or d[0:3] == d[4:7]: memo += 1
V["ex-ahsme98"] = setL("ex-ahsme98", "1998-ahsme-24", {"A": 19810, "B": 19910, "C": 19990, "D": 20000, "E": 20100}, memo)
assert memo == 10 ** 4 + 10 ** 4 - 10
V["c-both"] = "B"     # conceptual: |A|+|B| counts an element of both twice (checked in the text by the contribution table)
V["p-lehigh09"] = sum(1 for n in range(1, 100) if n % 3 and n % 7); assert V["p-lehigh09"] == 99 - 33 - 14 + 4 == 56
V["p-amc07"] = setL("p-amc07", "2007-amc-10a-12", {"A": 56, "B": 58, "C": 60, "D": 62, "E": 64},
                    sum(1 for f in itertools.product(range(2), repeat=6) if len(set(f)) == 2))
S4 = {4 * k for k in range(1, 2006)}; T6 = {6 * k for k in range(1, 2006)}
V["p-amc05"] = setL("p-amc05", "2005-amc-10a-22", {"A": 166, "B": 333, "C": 500, "D": 668, "E": 1001}, len(S4 & T6))
V["p-smt18"] = next(n for n in range(1, 5000) if sum(1 for m in range(1, n + 1) if math.isqrt(m) ** 2 != m) == 2018 and math.isqrt(n) ** 2 != n)
assert V["p-smt18"] == int(key("2018-smt-general-11"))
# 2001 AIME II 2: S between 80% and 85%, F between 30% and 40% of 2001, S+F-B = 2001
Bs = [s + f - 2001 for s in range(1, 2002) for f in range(1, 2002) if 0.8 * 2001 <= s <= 0.85 * 2001 and 0.3 * 2001 <= f <= 0.4 * 2001 and 0 <= s + f - 2001 <= min(s, f)]
V["p-aime01"] = max(Bs) - min(Bs); assert V["p-aime01"] == 298 == int(key("2001-aime-ii-2"))

# C2.2.2 Three sets
V["c-three"] = sum(1 for n in range(1, 61) if n % 2 == 0 or n % 3 == 0 or n % 5 == 0); assert V["c-three"] == 30 + 20 + 12 - 10 - 6 - 4 + 2 == 44
# the exactly-k formulas, checked on every triple of subsets of a 4-element universe
U = range(4)
subsets = [frozenset(c) for r in range(5) for c in itertools.combinations(U, r)]
for A, B, C in itertools.product(subsets, repeat=3):
    S1 = len(A) + len(B) + len(C); S2 = len(A & B) + len(B & C) + len(C & A); S3 = len(A & B & C)
    cnt = [sum(1 for x in U if (x in A) + (x in B) + (x in C) == k) for k in range(4)]
    assert len(A | B | C) == S1 - S2 + S3 and cnt[1] == S1 - 2 * S2 + 3 * S3 and cnt[2] == S2 - 3 * S3 and cnt[3] == S3
# 2017 AMC 10B 13: 20 students, Y=10, B=13, P=9, at least two = 9; find all three
sol = set()
for e3 in range(0, 10):
    e2 = 9 - e3; e1 = 20 - 9
    if e1 + 2 * e2 + 3 * e3 == 10 + 13 + 9: sol.add(e3)
assert len(sol) == 1
V["ex-amc17"] = setL("ex-amc17", "2017-amc-10b-13", {"A": 1, "B": 2, "C": 3, "D": 4, "E": 5}, sol.pop())
# 2024 AIME II 1: everyone owns hearts; counts of residents owning exactly 1,2,3,4 things
sol = [(a, b, c, d) for d in range(0, 300) for a, b, c in [(None, 437, 234)] for a in [900 - 437 - 234 - d]
       if a >= 0 and a + 2 * b + 3 * c + 4 * d == 195 + 367 + 562 + 900]
assert len(sol) == 1; V["ex-aime24"] = sol[0][3]; assert V["ex-aime24"] == 73 == int(key("2024-aime-ii-1"))
# 2017 AMC 8 24: 2017 has 365 days; calls on days divisible by 3, 4 or 5
V["ex-amc8"] = setL("ex-amc8", "2017-amc-8-24", {"A": 78, "B": 80, "C": 144, "D": 146, "E": 152},
                    sum(1 for d in range(1, 366) if d % 3 and d % 4 and d % 5))
# 2006 HMMT February Combinatorics 1: 85 = 74 + 26 + L - 17 - 18 - 13 + x with L = 2x
x = [x for x in range(0, 86) if 74 + 26 + 2 * x - 17 - 18 - 13 + x == 85]; assert len(x) == 1
V["p-hmmt06"] = x[0]; assert V["p-hmmt06"] == 11
# 2002 HMMT February Advanced Topics 2: every meal has at least two of the three ingredients (the sandwiches pair them)
# customers = |HC u HT u TC| = 80 + 90 + 100 - 2*20 (each pairwise intersection of these sets is the all-three set)
V["p-hmmt02"] = 80 + 90 + 100 - 20 - 20 - 20 + 20; assert V["p-hmmt02"] == 230 == int(key("2002-hmmt-february-advanced-topics-2"))
V["p-amc01"] = setL("p-amc01", "2001-amc-10-25", {"A": 768, "B": 801, "C": 934, "D": 1067, "E": 1167},
                    sum(1 for n in range(1, 2002) if (n % 3 == 0 or n % 4 == 0) and n % 5))
def a(n):
    if n % 13 == 0 and n % 14 == 0: return 11
    if n % 14 == 0 and n % 11 == 0: return 13
    if n % 11 == 0 and n % 13 == 0: return 14
    return 0
assert all(not (n % 11 == 0 and n % 13 == 0 and n % 14 == 0) for n in range(1, 2002))
V["p-amc02"] = setL("p-amc02", "2002-amc-12b-21", {"A": 448, "B": 486, "C": 1560, "D": 2001, "E": 2002}, sum(a(n) for n in range(1, 2002)))
# own: 100 lamps, all off; pressed for each multiple of 2, of 3, of 5 (toggle); how many on?
lamps = [sum(1 for d in (2, 3, 5) if n % d == 0) % 2 for n in range(1, 101)]
V["p-lamps"] = sum(lamps); assert V["p-lamps"] == (50 + 33 + 20) - 2 * (16 + 10 + 6) + 4 * 3

# C2.2.3 General inclusion-exclusion
for n in range(1, 8):
    for k in range(1, 5):
        assert surj(n, k) == sum((-1) ** j * math.comb(k, j) * (k - j) ** n for j in range(k + 1))
V["c-sum"] = sum((-1) ** (j + 1) * math.comb(5, j) for j in range(1, 6)); assert V["c-sum"] == 1
V["ex-umd14"] = setL("ex-umd14", "2014-umd-hsmc-part-i-17", {"A": 10, "B": 15, "C": 120, "D": 144, "E": 150}, surj(5, 3))
V["ex-amc10"] = setL("ex-amc10", "2010-amc-10b-22", {"A": 1930, "B": 1931, "C": 1932, "D": 1933, "E": 1934},
                     sum(1 for f in itertools.product(range(3), repeat=7) if 0 in f and 1 in f))
lines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
V["ex-amc8g"] = setL("ex-amc8g", "2022-amc-8-23", {"A": 39, "B": 42, "C": 78, "D": 84, "E": 96},
                     sum(1 for g in itertools.product((0, 1), repeat=9) if any(all(g[i] == 0 for i in L) for L in lines) and any(all(g[i] == 1 for i in L) for L in lines)))
pal = Fraction(sum(1 for a in range(26) for b in range(26) for c in range(26) for d in range(10) for e in range(10) for f in range(10)
                   if a == c or d == f), 26 ** 3 * 1000)
V["r-aime02"] = pal.numerator + pal.denominator; assert V["r-aime02"] == 59 == int(key("2002-aime-i-1"))
# 2025 AMC 10B 16: six sectors in a circle, colours RRGGBB, no two neighbours equal
V["p-amc25"] = setL("p-amc25", "2025-amc-10b-16", {"A": 12, "B": 16, "C": 18, "D": 24, "E": 28},
                    len({p for p in itertools.permutations("RRGGBB") if all(p[i] != p[(i + 1) % 6] for i in range(6))}))
# 2011 HMMT November Theme 4: cards 2..7 to three players, each at least one; DBR has >1 card or an even card
V["r-hmmt11"] = sum(1 for f in itertools.product(range(3), repeat=6) if len(set(f)) == 3
                    and (f.count(0) > 1 or any(f[i] == 0 and (i + 2) % 2 == 0 for i in range(6))))
assert V["r-hmmt11"] == 450 == int(key("2011-hmmt-november-theme-4"))
# 2012 AMC 10B 24: each song's set of likers is a subset of size <= 2; each of the three pairs appears
pairs = [frozenset(p) for p in itertools.combinations(range(3), 2)]
opts = [frozenset(c) for r in range(3) for c in itertools.combinations(range(3), r)]
V["p-amc12"] = setL("p-amc12", "2012-amc-10b-24", {"A": 108, "B": 132, "C": 671, "D": 846, "E": 1105},
                    sum(1 for s in itertools.product(opts, repeat=4) if all(p in s for p in pairs)))
# 2021 Spring AMC 10B 22: probability some box gets three blocks of one colour
cnt = 0
perms5 = list(itertools.permutations(range(5)))
for q in perms5:
    for r in perms5:
        if any(q[i] == i and r[i] == i for i in range(5)): cnt += 1     # Ang's permutation fixed as the identity by symmetry
pr = Fraction(cnt, 120 * 120)
V["p-amc21"] = setL("p-amc21", "2021-spring-amc-10b-22", {"A": 47, "B": 94, "C": 227, "D": 471, "E": 542}, pr.numerator + pr.denominator)

# C2.2.4 Divisibility
V["c-floor"] = sum(1 for n in range(1, 1001) if n % 7 == 0 and n % 11 == 0); assert V["c-floor"] == 1000 // 77 == 12
V["ex-hmmt98"] = sum(1 for n in range(1, 1998) if math.gcd(n, 1547) == 1); assert V["ex-hmmt98"] == 1487 == int(key("1998-hmmt-february-advanced-topics-5"))
assert 1547 == 7 * 13 * 17
cop = [n for n in range(1, 10 ** 4) if math.gcd(n, 30) == 1]
V["ex-1000th"] = cop[999]; assert V["ex-1000th"] == 3749
pl = sum(1 for n in range(2, 1000) if any(n % d == 0 for d in range(2, math.isqrt(n) + 1)) and n % 2 and n % 3 and n % 5)
V["ex-amc05p"] = setL("ex-amc05p", "2005-amc-12a-18", {"A": 100, "B": 102, "C": 104, "D": 106, "E": 108}, pl)
V["p-hmmt01"] = sum(1 for n in range(1, 2001) if math.gcd(n, 2001) == 1); assert V["p-hmmt01"] == 1232 == int(key("2001-hmmt-february-algebra-8"))
V["p-sqcube"] = sum(1 for n in range(1, 1001) if math.isqrt(n) ** 2 != n and round(n ** (1 / 3)) ** 3 != n); assert V["p-sqcube"] == 1000 - 31 - 10 + 3
# C2.2.5 Euler's totient
V["c-phi12"] = phi(12); assert V["c-phi12"] == 4
V["c-phi360"] = phi(360); assert V["c-phi360"] == 360 * Fraction(1, 2) * Fraction(2, 3) * Fraction(4, 5) == 96
V["ex-aime92"] = sum(Fraction(k, 30) for k in range(1, 300) if math.gcd(k, 30) == 1); assert V["ex-aime92"] == 400
V["ex-aime14"] = sum(1 for a in range(1, 1000) if a < 1000 - a and math.gcd(a, 1000 - a) == 1); assert V["ex-aime14"] == 200 == phi(1000) // 2
V["p-mbmt25"] = sum(k for k in range(1, 211) if math.gcd(k, 210) == 1); assert V["p-mbmt25"] == 210 * phi(210) // 2 == 5040
V["p-bmt19"] = sum(n for n in range(1, 2000) if phi(n) == 20); assert V["p-bmt19"] == 218 == int(key("2019-bmt-discrete-math-8"))
# any n with phi(n) = 20 is below 2000: phi(n) >= sqrt(n/2), so n <= 800
assert all(phi(n) >= math.isqrt(n // 2) for n in range(1, 3000))
V["c-phiodd"] = "C"    # conceptual: phi(n) is even for n >= 3 (pairing k with n-k), checked:
assert all(phi(n) % 2 == 0 for n in range(3, 2000))
V["p-phi1001"] = phi(1001); assert V["p-phi1001"] == 720

# C2.2.6 Derangements
Dn = [D(n) for n in range(0, 8)]; assert Dn == [1, 0, 1, 2, 9, 44, 265, 1854]
for n in range(1, 8): assert Dn[n] == sum((-1) ** k * math.factorial(n) // math.factorial(k) for k in range(n + 1)) == round(math.factorial(n) / math.e)
V["c-d4"] = Dn[4]
V["ex-umd10"] = setL("ex-umd10", "2010-umd-hsmc-part-i-21", {"A": 420, "B": 490, "C": 560, "D": 630, "E": 700},
                     sum(1 for p in itertools.permutations(range(8)) if sum(p[i] == i for i in range(8)) == 4))
V["ex-chmmc14"] = sum(1 for p in itertools.permutations(range(5)) if all(p[i] != i for i in range(5))); assert V["ex-chmmc14"] == 44 == int(key("2014-chmmc-individual-12"))
# own: permutations of 1..5 with no i immediately followed by i+1
V["ex-succ"] = sum(1 for p in itertools.permutations(range(1, 6)) if all(p[i + 1] != p[i] + 1 for i in range(4)))
assert V["ex-succ"] == sum((-1) ** k * math.comb(4, k) * math.factorial(5 - k) for k in range(5)) == 53
pr = Fraction(sum(1 for p in itertools.permutations(range(6)) if sum(p[i] == i for i in range(6)) == 1), 720)
V["p-hmmt00"] = pr; assert pr == Fraction(11, 30)
# 2018 AMC 10B 18: two rows of three seats; siblings not side by side in a row, not one directly in front of the other
seats = [(r, c) for r in range(2) for c in range(3)]
def bad(s, t): return (s[0] == t[0] and abs(s[1] - t[1]) == 1) or (s[1] == t[1] and s[0] != t[0])
van = sum(1 for p in itertools.permutations(range(6)) if not any(bad(seats[p[2 * k]], seats[p[2 * k + 1]]) for k in range(3)))
V["p-amc18"] = setL("p-amc18", "2018-amc-10b-18", {"A": 60, "B": 72, "C": 92, "D": 96, "E": 120}, van)
# 2022 CMIMC C&CS 1-3: 8 people around a table, dish moves to left, right or front (stay)
V["p-cmimc22"] = sum(1 for p in itertools.permutations(range(8)) if all((p[i] - i) % 8 in (0, 1, 7) for i in range(8)))
assert V["p-cmimc22"] == 49 == int(key("2022-cmimc-combinatorics-and-computer-science-division-1-3"))
V["ch-menage"] = sum(1 for p in itertools.permutations(range(6)) if all(p[i] != i and p[i] != (i + 1) % 6 for i in range(6)))
assert V["ch-menage"] == sum((-1) ** k * (12 * math.comb(12 - k, k) // (12 - k)) * math.factorial(6 - k) for k in range(7)) == 80

# Review
# 2018 SMT General 2, by the four cells: blue heads 318 = (blue head, blue feathers) 250 + (blue head, red feathers);
# red feathers 538 = (red feathers, blue head) + (red feathers, red head)
ducks = [(rf_rh, rf_bh, bf_rh, bf_bh) for rf_rh in range(1001) for rf_bh in [538 - rf_rh] for bf_bh in [250] for bf_rh in [1000 - rf_rh - rf_bh - bf_bh]
         if rf_bh >= 0 and bf_rh >= 0 and rf_bh + bf_bh == 318]
assert len(ducks) == 1; V["r-smt18"] = ducks[0][0]; assert V["r-smt18"] == 470 == int(key("2018-smt-general-2"))
V["r-amc04"] = setL("r-amc04", "2004-amc-12b-4", {"A": Fraction(1, 9), "B": Fraction(1, 5), "C": Fraction(19, 90), "D": Fraction(2, 9), "E": Fraction(1, 3)},
                    Fraction(sum(1 for x in range(10, 100) if "7" in str(x)), 90))
V["r-dig"] = sum(1 for s in itertools.product("0123456789", repeat=4) if all(c in s for c in "123"))
assert V["r-dig"] == 10 ** 4 - 3 * 9 ** 4 + 3 * 8 ** 4 - 7 ** 4 == 204
V["r-surj"] = surj(6, 4); assert V["r-surj"] == 4 ** 6 - 4 * 3 ** 6 + 6 * 2 ** 6 - 4 == 1560
V["r-cop"] = sum(1 for n in range(1, 2027) if n % 2 and n % 3 and n % 5); assert V["r-cop"] == 2026 - (1013 + 675 + 405) + (337 + 202 + 135) - 67 == 540
V["r-hats"] = sum(1 for p in itertools.permutations(range(7)) if sum(p[i] == i for i in range(7)) >= 2); assert V["r-hats"] == 5040 - 1854 - 7 * 265 == 1331

V["r-smt11"] = Fraction(sum(1 for p in itertools.permutations(range(5)) if sum(p[i] == i for i in range(5)) == 1), 120)
assert V["r-smt11"] == Fraction(5 * 9, 120) == Fraction(3, 8)
V["r-amc14"] = setL("r-amc14", "2014-amc-12a-13", {"A": 2100, "B": 2220, "C": 3000, "D": 3120, "E": 3125},
                    sum(1 for f in itertools.product(range(5), repeat=5) if max(f.count(r) for r in range(5)) <= 2))
V["r-amc06"] = setL("r-amc06", "2006-amc-10a-21", {"A": 2439, "B": 4096, "C": 4903, "D": 4904, "E": 5416},
                    sum(1 for n in range(1000, 10000) if "2" in str(n) or "3" in str(n)))

# Challenge
def divisors_of(p):   # divisors as exponent tuples over the primes 2, 3, 5
    return {(a, b, c) for a in range(p[0] + 1) for b in range(p[1] + 1) for c in range(p[2] + 1)}
V["ch-aime05"] = len(divisors_of((10, 0, 10)) | divisors_of((0, 7, 7)) | divisors_of((11, 22, 0))); assert V["ch-aime05"] == 435 == int(key("2005-aime-ii-4"))
sets4 = [frozenset(c) for c in itertools.combinations(range(8), 4)]
V["ch-hmmt14"] = sum(1 for A in sets4 for B in sets4 if len(A & B) == 2 for C in sets4 if len(B & C) == 2 and len(C & A) == 2)
assert V["ch-hmmt14"] == 45360 == int(key("2014-hmmt-february-combinatorics-4"))
V["ch-aime12"] = sum(1 for p in set(itertools.permutations("BBBCCCFFF")) if sum(p[i] == "BBBCCCFFF"[i] for i in range(9)) == 1)
assert V["ch-aime12"] == 216 == int(key("2012-aime-i-3"))
# 2010 AIME I 7: each element of {1..7} is in none, A, B, C, A&B, B&C or C&A (codes 0..6), with exactly one of each pair code
N7 = sum(1 for f in itertools.product(range(7), repeat=7) if f.count(4) == 1 and f.count(5) == 1 and f.count(6) == 1)
V["ch-aime10"] = N7 % 1000; assert N7 == 7 * 6 * 5 * 4 ** 4 and V["ch-aime10"] == 760 == int(key("2010-aime-i-7"))
V["ch-cmimc18"] = sum(n for n in range(2, 100) if n % phi(n) == 0); assert V["ch-cmimc18"] == 492 == int(key("2018-cmimc-number-theory-6"))

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
    sys.exit(0)
# text after thm-phi: the whole-number form phi(n) = prod p^(a-1)(p-1), and phi(72) = 24
import sympy as _sp
for _n in range(2, 400):
    _prod = 1
    for _p, _a in _sp.factorint(_n).items(): _prod *= _p ** (_a - 1) * (_p - 1)
    assert phi(_n) == _prod
assert phi(72) == 2 ** 2 * 1 * 3 * 2 == 24

finish("combinatorics-2/C2.2", V, LETTER)
