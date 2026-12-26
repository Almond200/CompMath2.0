#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.7 (Symmetry, Burnside's Lemma and Counting up to Equivalence).

Every answer is recomputed by listing the colorings and grouping them into classes under the actual
symmetries (rotation matrices for the cube, permutations for rings and grids), never by Burnside's average.
The averages, cycle counts and quotient graphs that the solutions quote are checked separately. The shared
end (verify/common.py) compares the chapter and the live keys; the archive Examples, which common.py does
not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/c3_07.py
"""
import sys
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import comb, gcd
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def orbits(cols, group):
    seen, n = set(), 0
    for c in cols:
        if c in seen: continue
        n += 1
        for g in group: seen.add(tuple(c[g[i]] for i in range(len(c))))
    return n
def orbit_sizes(cols, group):
    seen, out = set(), []
    for c in cols:
        if c in seen: continue
        o = {tuple(c[g[i]] for i in range(len(c))) for g in group}; seen |= o; out.append(len(o))
    return out
def fixed(cols, g): return sum(1 for c in cols if all(c[g[i]] == c[i] for i in range(len(c))))
def burn(cols, group): return F(sum(fixed(cols, g) for g in group), len(group))
def cyc(n): return [[(i + r) % n for i in range(n)] for r in range(n)]
def dih(n): return cyc(n) + [[(r - i) % n for i in range(n)] for r in range(n)]
def ncycles(g):
    seen, c = set(), 0
    for i in range(len(g)):
        if i in seen: continue
        c += 1; j = i
        while j not in seen: seen.add(j); j = g[j]
    return c
def compose(g, h): return [g[h[i]] for i in range(len(h))]
def is_group(G):
    S = {tuple(g) for g in G}
    return all(tuple(compose(g, h)) in S for g in G for h in G) and tuple(range(len(G[0]))) in S
# cube rotations as signed permutation matrices with determinant 1
def det3(M): return (M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]))
ROTS = []
for p in permutations(range(3)):
    for sg in product((1, -1), repeat=3):
        M = [[0] * 3 for _ in range(3)]
        for i in range(3): M[i][p[i]] = sg[i]
        if det3(M) == 1: ROTS.append(M)
assert len(ROTS) == 24
def act(M, v): return tuple(sum(M[i][j] * v[j] for j in range(3)) for i in range(3))
def perm_on(points): idx = {p: i for i, p in enumerate(points)}; return [[idx[act(M, p)] for p in points] for M in ROTS]
FACES = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
VERTS = list(product((1, -1), repeat=3))
GF, GV = perm_on(FACES), perm_on(VERTS)
assert is_group(GF) and is_group(GV)
# the five types of rotation, by trace (face 90: 1, face 180: -1 with a fixed face axis, vertex 120: 0, edge 180: -1)
types = Counter()
for M in ROTS:
    tr = M[0][0] + M[1][1] + M[2][2]
    types[tr] += 1
assert types == Counter({3: 1, 1: 6, -1: 9, 0: 8})            # identity, quarter turns, 3 + 6 half turns, vertex turns
face_cyc = sorted(Counter(ncycles(g) for g in GF).items()); assert face_cyc == [(2, 8), (3, 12), (4, 3), (6, 1)]
vert_cyc = sorted(Counter(ncycles(g) for g in GV).items()); assert vert_cyc == [(2, 6), (4, 17), (8, 1)]

# ---------------- opening and C3.7.1 ----------------
W6 = list(product((0, 1), repeat=6))
V["e-open"] = orbits(W6, cyc(6))
assert [fixed(W6, g) for g in cyc(6)] == [64, 2, 4, 8, 4, 2]
V["c-open"] = sum(1 for s in orbit_sizes(W6, cyc(6)) if s < 6)
def least(w):
    n = len(w); return next(d for d in range(1, n + 1) if n % d == 0 and w[d:] + w[:d] == w)
for k, n in ((2, 12), (3, 6), (2, 10), (4, 6)):           # primitive theorem: orbit size = least period; P by subtraction
    W = list(product(range(k), repeat=n))
    seen = set()
    for w in W:
        if w in seen: continue
        o = {w[r:] + w[:r] for r in range(n)}; seen |= o; assert len(o) == least(w)
    Pd = {}
    for d in sorted(x for x in range(1, n + 1) if n % x == 0): Pd[d] = k ** d - sum(Pd[e] for e in Pd if d % e == 0 and e < d)
    assert Pd[n] == sum(1 for w in W if least(w) == n)
    assert orbits(W, cyc(n)) == sum(F(Pd[d], d) for d in Pd)
W12 = list(product((0, 1), repeat=12))
V["e-prim"] = sum(1 for w in W12 if least(w) == 12) // 12
assert sum(1 for w in W12 if least(w) == 12) == 4020 and orbits(W12, cyc(12)) == 352
V["c-restrict"] = "C"
W8 = list(product((0, 1), repeat=8))
assert all(len({sum(w[r:] + w[:r]) for r in range(8)}) == 1 for w in W8)
assert any(len({(w[r:] + w[:r])[0] for r in range(8)}) == 2 for w in W8)
good = 0
for c in W8:
    B = {i for i in range(8) if c[i]}
    if any(not (B & {(b + r) % 8 for b in B}) for r in range(8)): good += 1
f24 = F(good, 256); assert f24 == F(115, 256)
V["e-aime24"] = f24.numerator + f24.denominator
fam4 = [B for B in combinations(range(8), 4)]
s4 = {B for B in fam4 if all((b + 4) % 8 not in B for b in B)}
s2 = {B for B in fam4 if all((b + 2) % 8 not in B for b in B) and set(B) == {(b + 4) % 8 for b in B}}
s1 = {B for B in fam4 if any(all((b + r) % 8 not in B for b in B) for r in (1, 3, 5, 7))}
assert (len(s4), len(s2), len(s1)) == (16, 4, 2) and not (s4 & s2) and not (s4 & s1) and not (s2 & s1)
V["p-neck5"] = orbits(list(product(range(3), repeat=5)), cyc(5))
cells = [(r, c) for r in range(4) for c in range(4)]
rot4 = [cells.index((c, 3 - r)) for (r, c) in cells]
G4 = [list(range(16))]
for _ in range(3): G4.append(compose(rot4, G4[-1]))
site_orbits = []
seen = set()
for i in range(16):
    if i in seen: continue
    o = {g[i] for g in G4}; seen |= o; site_orbits.append(sorted(o))
assert len(site_orbits) == 4 and all(len(o) == 4 for o in site_orbits)
quilts = 0
for col in product(range(3), repeat=4):
    q = [0] * 16
    for o, c in zip(site_orbits, col):
        for i in o: q[i] = c
    assert all(q[g[i]] == q[i] for g in G4 for i in range(16))
    if len(set(col)) == 3: quilts += 1
V["p-umd24"] = "B"; LETTER["2024-umd-hsmc-part-i-19"] = ("B", quilts)
L = ["".join(b) for n in range(1, 10) for b in product("01", repeat=n)]
def has_common_power(x, y):
    a = len(y) // gcd(len(x), len(y)); b = len(x) // gcd(len(x), len(y))
    return x * a == y * b
pairs = 0
for x in L:
    for y in L:
        if has_common_power(x, y): pairs += 1
V["p-cmimc19"] = pairs
cnt19 = Counter()
for w in L:
    d = least(w); cnt19[w[:d]] += 1
assert pairs == sum(v * v for v in cnt19.values())

# ---------------- C3.7.2 ----------------
chords = [w for w in W12 if sum(w) >= 2]
V["e-smt21"] = orbits(chords, cyc(12))
assert sum(fixed(W12, g) for g in cyc(12)) == 4224
V["c-fix"] = sum(1 for w in W12 if sum(w) == 6 and all(w[(i + 4) % 12] == w[i] for i in range(12)))
six = [w for w in W12 if sum(w) == 6]
V["e-inventory"] = orbits(six, cyc(12))
assert sum(fixed(six, g) for g in cyc(12)) == 960
W8_4 = [w for w in W8 if sum(w) == 4]
V["p-umd14"] = "B"; LETTER["2014-umd-hsmc-part-i-24"] = ("B", orbits(W8_4, cyc(8)))
seen, tot = set(), 0
for w in W6:
    if w in seen: continue
    o = {w[r:] + w[:r] for r in range(6)}; seen |= o; tot += sum(w)
V["p-weight"] = tot
for n, k in ((5, 3), (6, 2), (8, 2), (4, 4)):            # Burnside and the ring theorem on small cases
    W = list(product(range(k), repeat=n))
    assert orbits(W, cyc(n)) == burn(W, cyc(n)) and orbits(W, dih(n)) == burn(W, dih(n))
    for r in range(n): assert fixed(W, cyc(n)[r]) == k ** gcd(r, n) and ncycles(cyc(n)[r]) == gcd(r, n)

# ---------------- C3.7.3 ----------------
V["e-bracelet"] = orbits(W6, dih(6))
assert [fixed(W6, g) for g in dih(6)[6:]] == [16, 8, 16, 8, 16, 8]
chiral = [w for w in W6 if {w[r:] + w[:r] for r in range(6)} != {w[::-1][r:] + w[::-1][:r] for r in range(6)}]
assert len(chiral) == 12 and (1, 1, 0, 1, 0, 0) in chiral
for n in range(3, 10):                                      # reflection cycle types
    for g in dih(n)[n:]:
        fx = sum(1 for i in range(n) if g[i] == i)
        assert fx in ((1,) if n % 2 else (0, 2)) and ncycles(g) == fx + (n - fx) // 2
W73 = list(product(range(3), repeat=7))
neck7, brac7 = orbits(W73, cyc(7)), orbits(W73, dih(7))
assert (neck7, brac7) == (315, 198)
V["c-chiral"] = neck7 - brac7; V["p-pumac09"] = brac7
V["p-aime06"] = orbits(list(product(range(6), repeat=4)), [[0] + [1 + p[k] for k in range(3)] for p in permutations(range(3))])
def d4(n):
    cl = [(r, c) for r in range(n) for c in range(n)]
    ops = [lambda r, c: (r, c), lambda r, c: (c, n - 1 - r), lambda r, c: (n - 1 - r, n - 1 - c), lambda r, c: (n - 1 - c, r),
           lambda r, c: (r, n - 1 - c), lambda r, c: (n - 1 - r, c), lambda r, c: (c, r), lambda r, c: (n - 1 - c, n - 1 - r)]
    return [[cl.index(o(r, c)) for (r, c) in cl] for o in ops]
G33 = d4(3); assert is_group(G33) and sorted(ncycles(g) for g in G33) == [3, 3, 5, 6, 6, 6, 6, 9]
V["p-chmmc10"] = orbits(list(product((0, 1), repeat=9)), G33)

# ---------------- C3.7.4 ----------------
V["e-cube3"] = orbits(list(product(range(3), repeat=6)), GF)
V["c-vertex"] = orbits(W8, GV)
V["p-lehigh11"] = orbits(list(permutations(range(6))), GF)
assert orbits(list(permutations(range(8))), GV) == 1680
V["p-amc00"] = "E"; LETTER["2000-amc-12-25"] = ("E", 1680)
V["p-amc21"] = "A"; LETTER["2021-fall-amc-10b-24"] = ("A", orbits([w for w in W8 if sum(w) == 4], GV))
def bipy(n):
    G = []
    for r in range(n):
        G.append([(i + r) % n for i in range(n)] + [n + (i + r) % n for i in range(n)])
        G.append([n + (r - i) % n for i in range(n)] + [(r - i) % n for i in range(n)])
    return G
assert is_group(bipy(5)) and is_group(bipy(6))
V["p-pumac12"] = orbits(list(product((0, 1), repeat=10)), bipy(5))

# ---------------- C3.7.5 ----------------
def quotient_fixed(n, k, edges, g, allowed):              # colorings of the quotient graph, by the theorem's recipe
    cyc_of, cycles = {}, []
    for i in range(n):
        if i in cyc_of: continue
        j, c = i, []
        while j not in cyc_of: cyc_of[j] = len(cycles); c.append(j); j = g[j]
        cycles.append(c)
    qe = {(cyc_of[a], cyc_of[b]) for a, b in edges}
    return sum(1 for col in product(range(k), repeat=len(cycles)) if all(allowed(col[a], col[b]) for a, b in qe))
ring_edges = lambda n: [(i, (i + 1) % n) for i in range(n)] + [((i + 1) % n, i) for i in range(n)]
noadj = lambda n: [w for w in product((0, 1), repeat=n) if not any(w[i] and w[(i + 1) % n] for i in range(n))]
R6 = noadj(6); assert len(R6) == 18 and [fixed(R6, g) for g in cyc(6)] == [18, 1, 3, 4, 3, 1]
for g in cyc(6) + dih(6)[6:]:
    assert fixed(R6, g) == quotient_fixed(6, 2, ring_edges(6), g, lambda a, b: not (a and b))
V["e-ring6"] = orbits(R6, cyc(6)); assert orbits(R6, dih(6)) == 5
R9 = noadj(9); assert len(R9) == 76 and orbits(R9, cyc(9)) == 10
assert all(fixed(R9, g) == 8 for g in dih(9)[9:])
V["c-chiral9"] = orbits(R9, dih(9))
assert (1, 0, 1, 0, 0, 1, 0, 0, 0) in R9
P6 = [w for w in product(range(3), repeat=6) if all(w[i] != w[(i + 1) % 6] for i in range(6))]
assert len(P6) == 66 and [fixed(P6, g) for g in cyc(6)] == [66, 0, 6, 6, 6, 0]
for g in cyc(6): assert fixed(P6, g) == quotient_fixed(6, 3, ring_edges(6), g, lambda a, b: a != b)
V["e-proper6"] = orbits(P6, cyc(6))
P64 = [w for w in product(range(4), repeat=6) if all(w[i] != w[(i + 1) % 6] for i in range(6))]
assert len(P64) == 732
V["p-proper6"] = orbits(P64, cyc(6))
oct_adj = [(i, j) for i in range(8) for j in range(8) if sum(a != b for a, b in zip(VERTS[i], VERTS[j])) == 1]
O3 = [c for c in product(range(3), repeat=8) if all(c[i] != c[j] for i, j in oct_adj)]
assert len(O3) == 114
even = [i for i in range(8) if VERTS[i].count(-1) % 2 == 0]
split = Counter(tuple(sorted(Counter(c[i] for i in even).values())) for c in O3)
assert split == Counter({(4,): 48, (1, 3): 48, (2, 2): 18})
assert sorted(set(fixed(O3, g) for g in GV)) == [0, 18, 24, 114]
for g in GV: assert fixed(O3, g) == quotient_fixed(8, 3, oct_adj, g, lambda a, b: a != b)
V["e-octa"] = orbits(O3, GV)

# ---------------- Review and Challenge ----------------
V["r-neck4"] = orbits(list(product(range(3), repeat=4)), cyc(4))
V["r-bracelet5"] = orbits(list(product(range(3), repeat=5)), dih(5))
W2F = list(product((0, 1), repeat=6))
V["r-cube2"] = orbits(W2F, GF)
V["r-eight"] = orbits([w for w in W8 if sum(w) == 2], cyc(8))
three = [w for w in W6 if sum(w) == 3]
V["r-three"] = orbits(three, dih(6)); assert orbits(three, cyc(6)) == 4
sizes = sorted(orbit_sizes(W2F, GF)); assert sizes == sorted([1, 6, 12, 3, 8, 12, 12, 3, 6, 1])
pr = F(sum(s * s for s in sizes), 64 * 64); assert pr == F(147, 1024)
V["r-amc20"] = "D"; LETTER["2020-amc-12b-20"] = ("D", pr)
regions = list(product((0, 1), repeat=3))
GVenn = [[regions.index(tuple(r[p[k]] for k in range(3))) for r in regions] for p in permutations(range(3))]
VennC = [c for c in product(range(3), repeat=8) if len(set(c)) == 3]
assert sorted(fixed(VennC, g) for g in GVenn) == [36, 36, 540, 540, 540, 5796]
V["h-venn"] = orbits(VennC, GVenn)
face_adj = [(i, j) for i in range(6) for j in range(6) if i != j and FACES[i] != tuple(-v for v in FACES[j])]
C4 = [c for c in product(range(4), repeat=6) if all(c[i] != c[j] for i, j in face_adj)]
assert len(C4) == 96 and sorted(set(fixed(C4, g) for g in GF)) == [0, 48, 96]
for g in GF: assert fixed(C4, g) == quotient_fixed(6, 4, face_adj, g, lambda a, b: a != b)
V["h-cube4"] = orbits(C4, GF)
S12 = [c for c in product(range(3), repeat=12) if all(c[i] != c[(i + 1) % 6] for i in range(6)) and all(c[6 + i] != c[6 + (i + 1) % 6] for i in range(6))]
assert len(S12) == 66 * 66 and sum(fixed(S12, g) for g in bipy(6)) == 4860
V["h-smt23"] = orbits(S12, bipy(6))

# ---------------- archive Examples against their live keys ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-aime24", "2024-aime-i-11"), ("e-smt21", "2021-smt-combinatorics-10"), ("e-octa", "2014-pumac-division-a-combinatorics-3")]:
    assert str(one(LIVE[slug])).strip('"') == str(V[iid]), (iid, LIVE[slug], V[iid])
assert (V["e-open"], V["e-prim"], V["e-inventory"], V["e-bracelet"], V["e-cube3"], V["e-ring6"], V["e-proper6"]) == (14, 335, 80, 13, 57, 5, 14)

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
# 2025 AMC 10B 21: all colorings of the 3 x 3 grid up to the eight symmetries of the square.
_nb = {i: [j for j in range(9) if abs(i // 3 - j // 3) + abs(i % 3 - j % 3) == 1] for i in range(9)}
_ok = [c for c in product(range(3), repeat=9) if all(any(c[j] == (c[i] + 1) % 3 for j in _nb[i]) for i in range(9))]
_G = [tuple(range(9))]
for _ in range(3): _G.append(tuple(_G[-1][i] for i in (6, 3, 0, 7, 4, 1, 8, 5, 2)))
_G += [tuple(g[i] for i in (2, 1, 0, 5, 4, 3, 8, 7, 6)) for g in _G]
_cl = {min(tuple(c[g[i]] for i in range(9)) for g in _G) for c in _ok}
assert sum(1 for c in _cl if c[4] == 0) == 4
LETTER["2025-amc-10b-21"] = ("C", len(_cl)); V["p-amc25"] = "C"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add():
    c = len({min(w, w[::-1]) for w in product(range(3), repeat=7)}); assert c == (3**7 + 3**4) // 2   # the same count with 3 heights
    t = (9**7 + 9**4) // 2; return next(n for n in range(1, 2000) if 9 * n * (n + 1) // 2 == t)
V["p-hmmt01"] = _add()

# ---------------- added 2026-12-26: more practice for thin sections ----------------
_ok9 = [s for r in range(10) for s in map(frozenset, combinations(range(9), r)) if all(abs(a // 3 - b // 3) + abs(a % 3 - b % 3) != 1 for a, b in combinations(s, 2))]
def _orb9(s):
    o = set()
    for t in (s, frozenset(x // 3 * 3 + 2 - x % 3 for x in s)):
        for _ in range(4): o.add(tuple(sorted(t))); t = frozenset(x % 3 * 3 + 2 - x // 3 for x in t)
    return min(o)
assert len(_ok9) == 63; V["p-indep9"] = len({_orb9(s) for s in _ok9})

finish("combinatorics-3/C3.7", V, LETTER)
