#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.1 (Enumeration Basics).

Every count is found by brute force over the objects themselves (all numbers in a range, all strings, all
colourings, all point triples, all pairings), never from the chapter's case analysis. Figures are rebuilt
from coordinates and their triangles, squares and rectangles enumerated directly. Letter answers are decided
by locating the computed value among the choices. The shared end (verify/common.py) compares the chapter
and the live keys.

usage: python3 tools/curriculum/verify/c2_01.py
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
def digits(n): return [int(c) for c in str(n)]
def strictly_inc(d): return all(a < b for a, b in zip(d, d[1:]))
def strictly_dec(d): return all(a > b for a, b in zip(d, d[1:]))

# Opening: ways to make 25 cents from pennies, nickels, dimes and quarters
V["open-coins"] = sum(1 for q in range(2) for d in range(3) for n in range(6) for p in range(26) if 25 * q + 10 * d + 5 * n + p == 25)
assert V["open-coins"] == 13

# C2.1.1 Lexicographic ordering
perms = sorted(itertools.permutations("12345")); V["c-rank"] = int("".join(perms[99])); assert V["c-rank"] == 51342
asc = [n for r in range(2, 10) for c in itertools.combinations(range(1, 10), r) for n in [int("".join(map(str, c)))]]
# every ascending number arises from exactly one subset: check against a direct scan up to 10^6, then count all
assert sorted(n for n in asc if n < 10 ** 6) == [n for n in range(10, 10 ** 6) if len(str(n)) >= 2 and strictly_inc(digits(n))]
V["ex-aime92"] = len(set(asc)); assert V["ex-aime92"] == 502 == int(key("1992-aime-2"))
V["c-dec"] = sum(1 for n in range(1000, 10000) if strictly_dec(digits(n))); assert V["c-dec"] == 210
rising5 = sorted(n for n in range(10000, 100000) if strictly_inc(digits(n))); assert len(rising5) == 126
r97 = rising5[96]; missing = [d for d in (4, 5, 6, 7, 8) if str(d) not in str(r97)]; assert len(missing) == 1
V["ex-ahsme97"] = setL("ex-ahsme97", "1997-ahsme-24", {"A": 4, "B": 5, "C": 6, "D": 7, "E": 8}, missing[0])
U = sum(1 for r in range(2, 10) for _ in itertools.combinations(range(1, 10), r))
D = sum(1 for r in range(2, 11) for c in itertools.combinations(range(10), r))   # a decreasing string ending in 0 is allowed
V["p-amc23"] = setL("p-amc23", "2023-amc-10b-16", {"A": 512, "B": 10, "C": 0, "D": 9, "E": 511}, abs(U - D))
mono = 9 + U + (D)                                       # one-digit numbers, increasing (2+ digits, no 0), decreasing (2+ digits)
assert mono == len({n for n in range(1, 10)} | {int("".join(map(str, c))) for r in range(2, 10) for c in itertools.combinations(range(1, 10), r)}
                   | {int("".join(map(str, sorted(c, reverse=True)))) for r in range(2, 11) for c in itertools.combinations(range(10), r)})
V["p-amc17"] = setL("p-amc17", "2017-amc-10b-17", {"A": 1024, "B": 1524, "C": 1533, "D": 1536, "E": 2048}, mono)
V["p-ahsme90"] = setL("p-ahsme90", "1990-ahsme-17", {"A": 120, "B": 168, "C": 204, "D": 216, "E": 240},
     sum(1 for n in range(100, 1000) if strictly_inc(digits(n)) or strictly_dec(digits(n))))
V["p-smt14"] = sum(1 for n in range(30000, 40000) for a, b, c, d, e in [digits(n)] if a > b > c and c < d < e); assert V["p-smt14"] == 100
gain = [n for n in range(1, 10 ** 5) if len(str(2 * n)) > len(str(n))]; V["p-arml11"] = gain[2010]; assert V["p-arml11"] == 6455

# C2.1.2 Tree diagrams
V["c-tree"] = sum(1 for s in itertools.product("abc", repeat=4) if all(x != y for x, y in zip(s, s[1:])) and s[0] != s[3]); assert V["c-tree"] == 18
menus = sum(1 for m in itertools.product(range(4), repeat=7) if m[5] == 0 and all(x != y for x, y in zip(m, m[1:])))
V["ex-amc12"] = setL("ex-amc12", "2012-amc-10b-11", {"A": 729, "B": 972, "C": 1024, "D": 2187, "E": 2304}, menus)
nums = list(range(2, 10)); cnt = 0
for col in itertools.product(range(3), repeat=8):
    c = dict(zip(nums, col))
    if all(c[a] != c[b] for a in nums for b in nums if a < b and b % a == 0): cnt += 1
V["ex-amc19"] = setL("ex-amc19", "2019-amc-12a-13", {"A": 144, "B": 216, "C": 256, "D": 384, "E": 432}, cnt)
V["p-hmmt07"] = sum(1 for a in range(1, 10) for c in range(10) for e in range(10) if a + c <= 9 and c + e <= 9); assert V["p-hmmt07"] == 330
pc = sum(1 for s in itertools.product(range(1, 10), repeat=4) if sum(d % 2 == 0 for d in s) == 1 and sum(d in (2, 3, 5, 7) for d in s) == 1)
V["p-amc25"] = setL("p-amc25", "2025-amc-10a-12", {"A": 176, "B": 192, "C": 432, "D": 464, "E": 608}, pc)
def pairings(items):
    if not items: yield []; return
    a = items[0]
    for i in range(1, len(items)):
        for rest in pairings(items[1:i] + items[i + 1:]): yield [(a, items[i])] + rest
pp = sum(1 for P in pairings(list(range(1, 15))) if all(max(p) >= 2 * min(p) for p in P))
V["p-amc22"] = setL("p-amc22", "2022-amc-10a-14", {"A": 108, "B": 120, "C": 126, "D": 132, "E": 144}, pp)

# C2.1.3 Counting figures
V["c-squares"] = sum((5 - k) ** 2 for k in range(1, 5)); assert V["c-squares"] == 30
pts = [(x, y) for x in range(5) for y in range(5)]; P = set(pts)
sq = set()
for (x, y) in pts:
    for (dx, dy) in [(a, b) for a in range(0, 5) for b in range(0, 5) if (a, b) != (0, 0)]:
        q = [(x, y), (x + dx, y + dy), (x + dx - dy, y + dy + dx), (x - dy, y + dx)]
        if all(t in P for t in q): sq.add(frozenset(q))
V["ex-tilted"] = len(sq); assert V["ex-tilted"] == 50
# 1995 AHSME 9: square with diagonals and midlines; count triangles among all point triples whose sides lie on drawn segments
segs = [((0, 0), (2, 0)), ((2, 0), (2, 2)), ((2, 2), (0, 2)), ((0, 2), (0, 0)), ((0, 0), (2, 2)), ((2, 0), (0, 2)), ((1, 0), (1, 2)), ((0, 1), (2, 1))]
F = Fraction
grid = [(F(i, 2), F(j, 2)) for i in range(5) for j in range(5)]
def on_seg(p, s):
    (x1, y1), (x2, y2) = s; x, y = p
    if (x2 - x1) * (y - y1) != (y2 - y1) * (x - x1): return False
    return min(x1, x2) <= x <= max(x1, x2) and min(y1, y2) <= y <= max(y1, y2)
nodes = [p for p in grid if sum(on_seg(p, s) for s in segs) >= 2]      # crossing points and segment ends
def joined(p, q): return any(on_seg(p, s) and on_seg(q, s) for s in segs)
tri = 0
for a, b, c in itertools.combinations(nodes, 3):
    if (b[0] - a[0]) * (c[1] - a[1]) == (b[1] - a[1]) * (c[0] - a[0]): continue
    if joined(a, b) and joined(b, c) and joined(a, c): tri += 1
V["ex-ahsme95"] = setL("ex-ahsme95", "1995-ahsme-9", {"A": 10, "B": 12, "C": 14, "D": 16, "E": 18}, tri)
V["p-amc04"] = setL("p-amc04", "2004-amc-10a-16", {"A": 12, "B": 15, "C": 17, "D": 19, "E": 20},
     sum(1 for k in range(1, 6) for x in range(6 - k) for y in range(6 - k) if x <= 2 < x + k and y <= 2 < y + k))
# 2001 AMC 12 14: equilateral triangles with at least two vertices among the 9 vertices of a regular nonagon
import cmath
Vn = [cmath.exp(2j * math.pi * k / 9) for k in range(9)]
def rk(z): return (round(z.real, 9), round(z.imag, 9))
eq = set()
for a, b in itertools.permutations(Vn, 2):
    c = a + (b - a) * cmath.exp(1j * math.pi / 3); eq.add(frozenset([rk(a), rk(b), rk(c)]))
V["p-amc01"] = setL("p-amc01", "2001-amc-12-14", {"A": 30, "B": 36, "C": 63, "D": 66, "E": 72}, len(eq))
# 2006 HMMT Feb C4: 3 vertices plus 2, 3, 7 dots on AB, BC, CA; triangles with vertices at the dots
A_, B_, C_ = (0, 0), (60, 0), (17, 41)
def on(p, q, k, n): return (p[0] + F(k, n + 1) * (q[0] - p[0]), p[1] + F(k, n + 1) * (q[1] - p[1]))
dots = {A_, B_, C_} | {on(A_, B_, k, 2) for k in (1, 2)} | {on(B_, C_, k, 3) for k in (1, 2, 3)} | {on(C_, A_, k, 7) for k in range(1, 8)}
V["p-hmmt06"] = sum(1 for a, b, c in itertools.combinations(dots, 3) if (b[0] - a[0]) * (c[1] - a[1]) != (b[1] - a[1]) * (c[0] - a[0]))
assert len(dots) == 15 and V["p-hmmt06"] == 357
cnt = 0
for k in range(1, 6):
    for x in range(0, 6):
        for y in range(0, 40):
            if x >= 0 and y >= 0 and x + k <= 5.1 and all(yy <= math.pi * xx for xx, yy in [(x, y + k), (x + k, y + k), (x, y), (x + k, y)]): cnt += 1
V["p-amc16"] = setL("p-amc16", "2016-amc-10b-14", {"A": 30, "B": 41, "C": 45, "D": 50, "E": 57}, cnt)
# 2019 AMC 10A 14: four distinct lines; the possible numbers of intersection points (by a search over small integer lines)
import random
vals = set(); random.seed(1)
cands = [(a, b, c) for a in range(-2, 3) for b in range(-2, 3) for c in range(-2, 3) if (a, b) != (0, 0) and math.gcd(math.gcd(a, b), c) == 1 and (a > 0 or (a == 0 and b > 0))]
for L4 in itertools.combinations(cands, 4):
    ptsI = set()
    for (a1, b1, c1), (a2, b2, c2) in itertools.combinations(L4, 2):
        d = a1 * b2 - a2 * b1
        if d: ptsI.add((F(c1 * b2 - c2 * b1, d), F(a1 * c2 - a2 * c1, d)))
    vals.add(len(ptsI))
assert vals == {0, 1, 3, 4, 5, 6}, vals
V["p-amc19l"] = setL("p-amc19l", "2019-amc-10a-14", {"A": 14, "B": 16, "C": 18, "D": 19, "E": 21}, sum(vals))

# C2.1.4 Advanced casework
V["c-odd"] = sum(1 for n in range(1000, 10000) if n % 2 and len(set(str(n))) == 4); assert V["c-odd"] == 2240
def tri_ok(d):
    if 0 in d: return False
    return all(x + y > z for x, y, z in itertools.permutations(d, 3))
V["ex-tri"] = sum(1 for n in range(100, 1000) if tri_ok(digits(n))); assert V["ex-tri"] == 9 + 156 + 204 == 369
V["ex-aime83"] = sum(1 for n in range(1000, 2000) if sorted(map(str(n).count, set(str(n)))) == [1, 1, 2]); assert V["ex-aime83"] == 432
V["p-aime93"] = sum(1 for n in range(4000, 7000) if n % 2 == 0 and len(set(str(n))) == 4); assert V["p-aime93"] == 728
V["p-amc07"] = setL("p-amc07", "2007-amc-12a-16", {"A": 96, "B": 104, "C": 112, "D": 120, "E": 256},
     sum(1 for n in range(100, 1000) for d in [digits(n)] if len(set(d)) == 3 and any(2 * d[i] == d[(i + 1) % 3] + d[(i + 2) % 3] for i in range(3))))
V["p-amc05"] = setL("p-amc05", "2005-amc-10a-14", {"A": 41, "B": 42, "C": 43, "D": 44, "E": 45}, sum(1 for n in range(100, 1000) for a, b, c in [digits(n)] if 2 * b == a + c))
V["p-lehigh18"] = sum(1 for n in range(100000, 200000) if sorted(map(str(n).count, set(str(n)))) == [1, 1, 2, 2]); assert V["p-lehigh18"] == 22680
V["p-ahsme82"] = setL("p-ahsme82", "1982-ahsme-11", {"A": 672, "B": 784, "C": 840, "D": 896, "E": 1008},
     sum(1 for n in range(1000, 10000) if len(set(str(n))) == 4 and abs(digits(n)[0] - digits(n)[3]) == 2))
V["p-amc26"] = setL("p-amc26", "2026-amc-10b-20", {"A": 139, "B": 140, "C": 142, "D": 143, "E": 145},
     sum(1 for t in itertools.product(range(1, 11), repeat=3) if sum(t) % 7 == 0))

# C2.1.5 Digit occurrences
V["c-ones"] = sum(str(n).count("1") for n in range(1, 1001)); assert V["c-ones"] == 301
V["c-zeros"] = sum(str(n).count("0") for n in range(1, 1000)); assert V["c-zeros"] == 189
V["ex-amc17"] = setL("ex-amc17", "2017-amc-10b-16", {"A": 469, "B": 471, "C": 475, "D": 478, "E": 481}, sum(1 for n in range(1, 2018) if "0" in str(n)))
V["ex-arml09"] = sum(n for n in range(100, 1000) if set(str(n)) <= set("01689")); assert V["ex-arml09"] == 65280
cost = 0; n = 0
while cost < 13794: n += 1; cost += 2 * len(str(n))
assert cost == 13794
V["p-ahsme99"] = setL("p-ahsme99", "1999-ahsme-11", {"A": 2001, "B": 2010, "C": 2100, "D": 2726, "E": 6897}, n)
s = "".join(str(k) for k in range(1, 3000))
V["p-umd10"] = setL("p-umd10", "2010-umd-hsmc-part-i-18", {"A": 0, "B": 1, "C": 6, "D": 7, "E": 9}, int(s[2009]))
def nocarry(a, b): return all(int(x) + int(y) <= 9 for x, y in zip(str(a).zfill(5), str(b).zfill(5)))
V["p-aime92"] = sum(1 for k in range(1000, 2000) if nocarry(k, k + 1)); assert V["p-aime92"] == 156
avg = Fraction(sum(int("".join(p)) for p in itertools.permutations("13578")), 120)
V["p-amc05b"] = setL("p-amc05b", "2005-amc-10b-20", {"A": Fraction(48000), "B": Fraction(999990, 20), "C": Fraction(533328, 10), "D": Fraction(55555), "E": Fraction(564328, 10)}, avg)
V["p-chmmc21"] = sum(1 for x in range(100, 1000) for y in range(100, x) if all(a >= b for a, b in zip(digits(x), digits(y)))); assert V["p-chmmc21"] == 135225
ok = [int("".join(p)) for p in itertools.permutations("12345")
      if abs(p.index("1") - p.index("3")) == 1 and abs(p.index("1") - p.index("5")) == 1 and p.index("2") < p.index("4")]
V["p-smt25"] = min(ok) + max(ok); assert V["p-smt25"] == 74478

# C2.1.3: routes without revisiting a point through a figure reduced to its connections (own Practice Problem p-paths;
# the chapter's figure has exactly these eight segments)
EDGES = [("S", "A"), ("S", "B"), ("A", "B"), ("A", "C"), ("B", "C"), ("C", "T"), ("A", "T"), ("B", "T")]
adj = {}
for u, w in EDGES: adj.setdefault(u, set()).add(w); adj.setdefault(w, set()).add(u)
def routes(u, seen):
    if u == "T": return 1
    return sum(routes(w, seen | {w}) for w in adj[u] if w not in seen)
V["p-paths"] = routes("S", {"S"})

# Review
def valley(n, k):   # permutations of 1..n decreasing for k terms then increasing
    return sum(1 for p in itertools.permutations(range(1, n + 1)) if all(p[i] > p[i + 1] for i in range(k - 1)) and all(p[i] < p[i + 1] for i in range(k - 1, n - 1)))
for n_, k_ in [(5, 2), (6, 3), (7, 3), (8, 4)]: assert valley(n_, k_) == math.comb(n_ - 1, k_ - 1)
V["r-aime06"] = math.comb(11, 5); assert V["r-aime06"] == 462
cols = 0
for g in itertools.product(range(4), repeat=9):
    G = [g[0:3], g[3:6], g[6:9]]
    if all(len({G[i][j], G[i][j + 1], G[i + 1][j], G[i + 1][j + 1]}) == 4 for i in range(2) for j in range(2)): cols += 1
V["r-amc23"] = setL("r-amc23", "2023-amc-10a-20", {"A": 24, "B": 48, "C": 60, "D": 72, "E": 96}, cols)
def b3(k):
    out = ""
    while k: out = str(k % 3) + out; k //= 3
    return out
st3 = "".join(b3(k) for k in range(1, 730))
V["r-hmmt17"] = sum(1 for i in range(len(st3) - 2) if st3[i:i + 3] == "012"); assert V["r-hmmt17"] == 148
V["r-arml18"] = sum(1 for n in range(100, 1000) if n % 3 == 0 and "0" not in str(n) and len(set(str(n))) == 3); assert V["r-arml18"] == 180
V["r-chmmc21"] = V.pop("p-chmmc21")
rects = math.comb(9, 2) ** 2; sqs = sum(k * k for k in range(1, 9)); fr = Fraction(sqs, rects)
V["r-aime97"] = fr.numerator + fr.denominator; assert V["r-aime97"] == 125
# 2001 AMC 8 23: equilateral triangle RST with midpoints XYZ; noncongruent triangles from the six points
h = math.sqrt(3)
six = [(0, 0), (4, 0), (2, 2 * h), (2, 0), (3, h), (1, h)]
shapes = set()
for a, b, c in itertools.combinations(six, 3):
    if abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 1e-9: continue
    shapes.add(tuple(sorted(round(math.dist(p, q), 6) for p, q in [(a, b), (b, c), (a, c)])))
V["r-amc01b"] = setL("r-amc01b", "2001-amc-8-23", {"A": 1, "B": 2, "C": 3, "D": 4, "E": 20}, len(shapes))
V["r-dig7"] = sum(str(n).count("7") for n in range(1, 2027))
# r-perm: the 2026th permutation of 1..7 in lexicographic order, as a number
perm7 = sorted(itertools.permutations("1234567")); V["r-perm"] = int("".join(perm7[2025]))

# Challenge
three = sorted(2 ** x + 2 ** y + 2 ** z for x, y, z in itertools.combinations(range(15), 3)); V["ch-hmmt13"] = three[99]; assert V["ch-hmmt13"] == 577
def parity_mono(d): return all((a < b) if a % 2 else (a > b) for a, b in zip(d, d[1:]))
V["ch-aime07"] = sum(1 for n in range(1000, 10000) if parity_mono(digits(n))); assert V["ch-aime07"] == 640
V["ch-aime04"] = sum(1 for n in range(1, 10000) if len(set(str(n))) <= 2); assert V["ch-aime04"] == 927
mult11 = [m for m in range(100, 1000) if m % 11 == 0]
have = sum(1 for n in range(100, 1000) if any(int("".join(p)) % 11 == 0 and p[0] != "0" for p in set(itertools.permutations(str(n)))))
V["ch-amc17"] = setL("ch-amc17", "2017-amc-10a-25", {"A": 226, "B": 243, "C": 270, "D": 469, "E": 486}, have)
def fair(n):
    d = digits(n)
    if 0 in d or len(set(d)) != len(d): return False
    return not any(d[i] < d[i - 1] and d[i] < d[i + 1] for i in range(1, len(d) - 1))
fairs = 0
for r in range(1, 10):
    for c in itertools.permutations(range(1, 10), r):
        if fair(int("".join(map(str, c)))): fairs += 1
V["ch-amc25"] = setL("ch-amc25", "2025-amc-10a-24", {"A": 511, "B": 2584, "C": 9841, "D": 17711, "E": 19682}, fairs)
V["ch-aime17"] = sum(1 for n in range(1, 2018) if "0" not in b3(n)); assert V["ch-aime17"] == 222

# ---- Additions of the chapter pass (2026-12-12) ----
# C2.1.1: the position of 35142 (ranking, the reverse of c-rank), from the sorted list
V["ex-rankof"] = perms.index(tuple("35142")) + 1; assert V["ex-rankof"] == 2 * 24 + 3 * 6 + 0 * 2 + 1 * 1 + 1 == 68
# conceptual: nondecreasing three-digit numbers are not determined by their digit sets (113 and 133), but by multisets
nondec = [n for n in range(100, 1000) if all(a <= b for a, b in zip(digits(n), digits(n)[1:]))]
assert set("113") == set("133") and 113 in nondec and 133 in nondec
assert len(nondec) == math.comb(11, 3) == 165    # multisets of 3 digits from 1..9, as in the solution's remark
V["c-nondec"] = "A"
# C2.1.2: 2012 HMMT February Combinatorics 3, the brick wall (five rows of five bricks, alternate rows shifted half a brick)
def brick_paths(rows=5, per=5):
    ivl = lambda r, i: (Fraction(i) + (Fraction(1, 2) if r % 2 else 0), Fraction(i + 1) + (Fraction(1, 2) if r % 2 else 0))
    adj = lambda r, i, j: min(ivl(r, i)[1], ivl(r + 1, j)[1]) > max(ivl(r, i)[0], ivl(r + 1, j)[0])
    return sum(1 for path in itertools.product(range(per), repeat=rows) if all(adj(r, path[r], path[r + 1]) for r in range(rows - 1)))
V["p-hmmt12"] = brick_paths(); assert V["p-hmmt12"] == 61 == int(key("2012-hmmt-february-combinatorics-3"))
# C2.1.3: 2016 AIME I 3, the icosahedron built as a graph (top, upper pentagon U, lower pentagon L, bottom)
E = set()
for i in range(5):
    E |= {("T", f"U{i}"), (f"U{i}", f"U{(i+1)%5}"), (f"U{i}", f"L{i}"), (f"U{i}", f"L{(i+1)%5}"), (f"L{i}", f"L{(i+1)%5}"), (f"L{i}", "B")}
assert len(E) == 30
nbr = {}
for a, b in E: nbr.setdefault(a, set()).add(b); nbr.setdefault(b, set()).add(a)
assert all(len(v) == 5 for v in nbr.values()) and len(nbr) == 12      # five triangles at every vertex
level = lambda v: {"T": 0, "U": 1, "L": 2, "B": 3}[v[0]]
def ico(v, seen):
    if v == "B": return 1
    return sum(ico(w, seen | {w}) for w in nbr[v] if w not in seen and level(w) >= level(v))
V["ex-aime16"] = ico("T", {"T"}); assert V["ex-aime16"] == 5 * 9 * 2 * 9 == 810 == int(key("2016-aime-i-3"))
# 2008 UMD Part I 24: closed tours of the cube's corners from a fixed corner (directed)
cube = list(itertools.product((0, 1), repeat=3)); adjc = lambda a, b: sum(x != y for x, y in zip(a, b)) == 1
tours = sum(1 for perm in itertools.permutations(cube[1:]) if all(adjc(a, b) for a, b in zip((cube[0],) + perm, perm + (cube[0],))))
V["p-umd08"] = setL("p-umd08", "2008-umd-hsmc-part-i-24", {"A": 6, "B": 8, "C": 12, "D": 24, "E": 27}, tours)
# C2.1.5: discovery checkpoint, the digit 3 in the strings 00 to 99
V["c-tens"] = sum(f"{n:02d}".count("3") for n in range(100)); assert V["c-tens"] == 20
# Review additions
V["r-smt12"] = sum(1 for n in range(1, 2013) if len(set(str(n))) == len(str(n))); assert V["r-smt12"] == 9 + 81 + 648 + 504 == int(key("2012-smt-general-10"))
V["r-umd09"] = setL("r-umd09", "2009-umd-hsmc-part-i-23", {"A": 10, "B": 20, "C": 30, "D": 40, "E": 50},
     sum(1 for n in range(10000, 100000) for d in [digits(n)] if sum(d) == math.prod(d)))
assert {tuple(sorted(digits(n))) for n in range(10000, 100000) if sum(digits(n)) == math.prod(digits(n))} == {(1, 1, 1, 2, 5), (1, 1, 2, 2, 2), (1, 1, 1, 3, 3)}
rep = sum(1 for n in range(124, 789) if len(set(str(n))) < 3)
assert rep == sum(1 for n in range(123, 790) if len(set(str(n))) < 3)      # the endpoints have distinct digits: "between" is not ambiguous
V["r-umd23"] = setL("r-umd23", "2023-umd-hsmc-part-i-16", {"A": 180, "B": 184, "C": 186, "D": 189, "E": 191}, rep)
ok2 = {m for m in range(10, 100) if m % 17 == 0 or m % 23 == 0}
pred = {b: [a for a in range(10) if 10 * a + b in ok2] for b in range(10)}
assert all(len(pred[b]) <= 1 for b in range(10))              # going backward, every step is forced
d, chain = 1, [1]
for _ in range(2014): assert pred[d], d; d = pred[d][0]; chain.append(d)
assert chain[-1] != 0
V["r-umd15"] = setL("r-umd15", "2015-umd-hsmc-part-i-17", {"A": 2, "B": 3, "C": 4, "D": 5, "E": 6}, chain[-1])
# proof rp-lex checked for n = 1..6: the k-th from the start and the k-th from the end are complements a -> n+1-a
for n in range(1, 7):
    L = sorted(itertools.permutations(range(1, n + 1)))
    assert all(L[-1 - k] == tuple(n + 1 - a for a in L[k]) for k in range(len(L)))

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
    sys.exit(0)
finish("combinatorics-2/C2.1", V, LETTER)
