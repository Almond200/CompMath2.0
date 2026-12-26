#!/usr/bin/env python3
"""Independent verification of combinatorics-3/C3.1 (Advanced Enumeration and Multi-Constraint Casework).

Every answer is recomputed by direct enumeration of the objects (grids, permutations, numbers, point
triples, pairings), never by the chapter's profiles, first-violation sums, prefix blocks, gcd sums or
forced chains. Those are checked separately on small cases, together with the intermediate values the
solutions quote. The shared end (verify/common.py) compares the chapter and the live keys; the archive
Examples, which common.py does not grade, are compared with their live keys here.

usage: python3 tools/curriculum/verify/c3_01.py
"""
import sys
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, permutations, product
from math import comb, factorial, gcd, prod
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish, live_keys

V, LETTER = {}, {}
def grids(rs, cs, forbid=frozenset()):
    """All 0/1 grids with row sums rs and column sums cs, avoiding the forbidden cells."""
    n = len(cs); out = []
    rows = [[r for r in product((0, 1), repeat=n) if sum(r) == s] for s in rs]
    for g in product(*rows):
        if all(sum(g[i][j] for i in range(len(rs))) == cs[j] for j in range(n)) and not any(g[i][j] for i, j in forbid):
            out.append(g)
    return out
def df(n): return prod(range(n, 0, -2)) if n > 0 else 1
def collinear(P):
    def col(a, b, c):
        u = [b[i] - a[i] for i in range(len(a))]; v = [c[i] - a[i] for i in range(len(a))]
        return all(u[i] * v[j] == u[j] * v[i] for i in range(len(a)) for j in range(len(a)))
    return sum(1 for a, b, c in combinations(P, 3) if col(a, b, c))
def matchings(items):
    if not items: yield []; return
    a = items[0]
    for i in range(1, len(items)):
        for rest in matchings(items[1:i] + items[i + 1:]): yield [(a, items[i])] + rest

# ---------------- theorems on small cases ----------------
# record, part 3: ordered digit triples with sum 9 against their sorted records
ordered = [t for t in product(range(10), repeat=3) if sum(t) == 9]
fib = {}
for t in ordered: fib.setdefault(tuple(sorted(t)), []).append(t)
assert len(ordered) == 55 and sorted({len(v) for v in fib.values()}) == [1, 3, 6] and 55 % 6
# profile, part 1: completions depend only on the profile (random margins, all first rows)
import random
random.seed(31)
for _ in range(60):
    n = random.randint(3, 5); m = random.randint(2, 4)
    cs = [random.randint(0, m) for _ in range(n)]
    tot = sum(cs)
    rs = [0] * m
    for _ in range(tot): rs[random.randrange(m)] += 1
    if max(rs) > n: continue
    seen = {}
    for r in product((0, 1), repeat=n):
        if sum(r) != rs[0] or any(r[j] > cs[j] for j in range(n)): continue
        cap = [cs[j] - r[j] for j in range(n)]
        cnt = len(grids(rs[1:], cap)) if m > 1 else int(all(c == 0 for c in cap))
        key = tuple(sorted(cap))
        assert seen.setdefault(key, cnt) == cnt, (rs, cs, r)
# profile, part 3: a forbidden cell breaks it (the opening with the top left cell forbidden)
assert len(grids((2, 1, 1), (2, 1, 1), frozenset({(0, 0)}))) == 1
# firstfail: indecomposable permutations by the recursion and by search
def blockfree(k): return sum(1 for p in permutations(range(1, k + 1)) if all(max(p[:j]) > j for j in range(1, k)))
f = [None, 1]
for k in range(2, 7): f.append(factorial(k) - sum(f[j] * factorial(k - j) for j in range(1, k)))
assert f[1:] == [blockfree(k) for k in range(1, 7)] == [1, 1, 3, 13, 71, 461]
assert sum(f[k] * factorial(6 - k) for k in range(1, 6)) == 259
# collinear: outer-pair gcd sum equals the direct count in boxes
for a, b in ((3, 3), (4, 4), (5, 5), (5, 3), (6, 4)):
    P = list(product(range(a), range(b)))
    assert collinear(P) == sum(gcd(abs(p[0] - q[0]), abs(p[1] - q[1])) - 1 for p, q in combinations(P, 2))
P3 = list(product((-1, 0, 1), repeat=3))
assert collinear(P3) == sum(gcd(gcd(abs(p[0] - q[0]), abs(p[1] - q[1])), abs(p[2] - q[2])) - 1 for p, q in combinations(P3, 2))
# pairings, parts 1 to 3: by enumeration of matchings of a + b labeled objects
for a, b in ((4, 4), (3, 5), (2, 4), (5, 3), (6, 2)):
    objs = list(range(a + b)); grp = lambda x: x < a
    Mk = {}
    for mt in matchings(objs):
        k = sum(1 for x, y in mt if grp(x) != grp(y)); Mk[k] = Mk.get(k, 0) + 1
    assert sum(Mk.values()) == df(a + b - 1)
    for k in range(0, min(a, b) + 1):
        want = comb(a, k) * comb(b, k) * factorial(k) * df(a - k - 1) * df(b - k - 1) if (a - k) % 2 == 0 else 0
        assert Mk.get(k, 0) == want, (a, b, k)
    assert sum(k * v for k, v in Mk.items()) == a * b * df(a + b - 3)

# ---------------- opening and Section 1 ----------------
M = grids((2, 1, 1), (2, 1, 1)); V["e-open"] = len(M)
assert sorted(sum(1 for g in M if g[0] == r) for r in {g[0] for g in M}) == [1, 2, 2]
V["c-open"] = "B"
V["c-multiset"] = len(fib)
assert sum(1 for k in fib if len(set(k)) == 2) == 4 and sum(1 for k in fib if len(set(k)) == 3) == 7
V["c-relabel"] = "C"
cards = list(product(range(3), repeat=3))
V["e-cards"] = sum(1 for t in combinations(cards, 3) if all(len({c[i] for c in t}) in (1, 3) for i in range(3)))
assert 27 * 26 // 6 == V["e-cards"] == 27 + 54 + 36
Q = 0
for p in permutations(range(1, 10)):
    meds = sorted(sorted(p[3 * i:3 * i + 3])[1] for i in range(3))
    if meds[1] == 5: Q += 1
assert Q == 3 * 16 * 6 * 720
V["e-medians"] = Q % 1000
def divisions(people, sizes):
    """Unlabeled divisions of `people` into groups of the given sizes, by direct enumeration of sets."""
    out = set()
    def rec(rest, sizes, acc):
        if not sizes: out.add(frozenset(acc)); return
        for g in combinations(rest, sizes[0]):
            rec([x for x in rest if x not in g], sizes[1:], acc + [frozenset(g)])
    rec(people, sizes, []); return out
V["p-groups"] = len(divisions(list(range(10)), [3, 3, 2, 2]))
o15 = [t for t in product(range(1, 10), repeat=3) if sum(t) == 15]
assert len(o15) == 61
V["p-ms15"] = len({tuple(sorted(t)) for t in o15})

# ---------------- Section 2 ----------------
V["e-aime97"] = len(grids((2,) * 4, (2,) * 4))
V["c-forbid"] = len(grids((2, 1, 1), (2, 1, 1), frozenset({(0, 0)})))
V["e-diag"] = len(grids((2,) * 4, (2,) * 4, frozenset((i, i) for i in range(4))))
assert V["e-diag"] == sum(1 for p in permutations(range(4)) if all(p[i] != i for i in range(4)))
V["p-margin"] = len(grids((2, 2, 2), (2, 2, 1, 1)))
V["p-mmaths"] = len(grids((2,) * 5, (2,) * 5))
assert len(grids((2, 2, 2), (2, 1, 1, 1, 1))) == 36 and len(grids((2, 2, 2), (1, 1, 1, 1, 2))) == 36
assert len(grids((2, 2, 2), (2, 2, 2))) == 6 and 10 * (3 * 36 + 6 * 15 + 6) == 2040

# ---------------- Section 3 ----------------
V["e-aime18"] = sum(1 for p in permutations(range(1, 7)) if all(max(p[:k]) > k for k in range(1, 6)))
V["c-overcount"] = sum(sum(1 for p in permutations(range(1, 7)) if sorted(p[:k]) == list(range(1, k + 1))) for k in range(1, 6))
V["p-indec"] = blockfree(5)
def succ(a, b): return 0 < a - b <= 9 or b - a > 9
n13 = sum(1 for x, y, z in product(range(1, 20), repeat=3) if succ(x, y) and succ(y, z) and succ(z, x))
assert n13 == 855
V["p-amc13"] = "B"; LETTER["2013-amc-12a-20"] = ("B", 855)

# ---------------- Section 4 ----------------
L = [n for n in range(100, 423) if n % 3 == 0 and len(set(str(n))) == 3 and set(str(n)) <= set("01234")]
assert len(L) == 18 and [n for n in range(100, 424) if n % 3 == 0 and len(set(str(n))) == 3 and set(str(n)) <= set("01234")][-1] == 423
V["e-rank"] = L[17]; V["c-rank"] = L[9]
def rice():
    c = 0
    def rec(x, k):
        nonlocal c
        if k == 6: c += 1; return
        for d in range(1, 10):
            if (10 * x + d) % (k + 1) == 0: rec(10 * x + d, k + 1)
    rec(0, 0); return c
V["e-rice"] = rice()
L4 = [n for n in range(1000, 10000) if n % 5 == 0 and len(set(str(n))) == 4 and set(str(n)) <= set("012345")]
V["p-rank4"] = L4[49]
V["p-aime06"] = sum(1 for a in range(1, 1000) if "0" not in str(a) and "0" not in str(1000 - a))
def snake(n):
    d = str(n); return len(set(d)) == 4 and d[0] < d[1] > d[2] < d[3]
V["p-snake"] = sum(1 for n in range(1000, 10000) if snake(n))
def stacked(n):
    m = 2 * n
    return len(str(m)) == len(str(n)) and all((int(y) % int(x) == 0) if x != "0" else y == "0" for x, y in zip(str(n), str(m)))
V["p-stacked"] = sum(1 for n in range(1, 1000) if stacked(n))
assert [sum(1 for n in range(lo, hi) if stacked(n)) for lo, hi in ((1, 10), (10, 100), (100, 1000))] == [4, 21, 110]

# ---------------- Section 5 ----------------
V["c-mid"] = collinear(list(product(range(3), range(3))))
g4 = list(product(range(4), range(4)))
assert collinear(g4) == 44
V["e-ahsme93"] = "D"; LETTER["1993-ahsme-28"] = ("D", comb(16, 3) - collinear(g4))
A, B, C = (0, 0), (60, 0), (0, 60)
pts = [A, B, C] + [(15 * i, 0) for i in range(1, 4)] + [(60 - 12 * i, 12 * i) for i in range(1, 5)] + [(0, 10 * i) for i in range(1, 6)]
assert len(set(pts)) == 15
V["p-aime17"] = comb(15, 3) - collinear(pts)
g5 = list(product(range(1, 6), range(1, 6)))
assert collinear(g5) == 152
V["p-amc17"] = "B"; LETTER["2017-amc-10a-23"] = ("B", comb(25, 3) - collinear(g5))

# ---------------- Section 6 ----------------
U = set(range(1, 10)); Bk = [set(range(1, 4)), set(range(4, 7)), set(range(7, 10))]
sets2 = 0
for s0 in combinations(sorted(U - Bk[0]), 3):
    for s1 in combinations(sorted(U - Bk[1] - set(s0)), 3):
        s2 = U - set(s0) - set(s1)
        if not s2 & Bk[2]: sets2 += 1
assert sets2 == 56 == sum(comb(3, k) ** 3 for k in range(4))
def band_count():
    """Completions of the band with first row 1..9, by search over the rows 2 and 3 cell by cell."""
    first = list(range(1, 10)); cnt = 0
    for r2 in permutations(range(1, 10)):
        if any(r2[c] in Bk[c // 3] for c in range(9)): continue
        r3 = []
        ok = True
        for b in range(3):
            rest = sorted(U - Bk[b] - set(r2[3 * b:3 * b + 3]))
            r3 += rest
        if sorted(r3) != first: continue
        cnt += 6 ** 3
    return cnt
bc = band_count()
assert bc == 56 * 6 ** 6
N10 = factorial(9) * bc
fac = {}
x = N10
for p_ in (2, 3, 5, 7):
    while x % p_ == 0: fac[p_] = fac.get(p_, 0) + 1; x //= p_
assert x == 1 and fac == {2: 16, 3: 10, 5: 1, 7: 2}
V["e-band"] = sum(p_ * a for p_, a in fac.items())
c18 = 0
for lay in product(permutations(range(3)), repeat=3):
    if all(sum(1 for z in range(3) if lay[z][i] == j) == 1 for i in range(3) for j in range(3)): c18 += 1
V["p-cmimc18"] = c18
Nsmt = factorial(9) * sets2 * 6 ** 3
k2 = 0
while Nsmt % 2 == 0: Nsmt //= 2; k2 += 1
V["p-smt13"] = k2

# ---------------- Section 7 ----------------
bg = list(range(8)); Mk = {}
for mt in matchings(bg):
    k = sum(1 for x, y in mt if (x < 4) != (y < 4)); Mk[k] = Mk.get(k, 0) + 1
assert Mk == {0: 9, 2: 72, 4: 24}
V["e-pairs"] = sum(Mk.values())
Mk35 = {}
for mt in matchings(list(range(8))):
    k = sum(1 for x, y in mt if (x < 3) != (y < 3)); Mk35[k] = Mk35.get(k, 0) + 1
assert Mk35 == {1: 45, 3: 60}
V["c-marked"] = Mk35[1]
sp = [0] * 5 + [1] * 4 + [2] * 7
@lru_cache(None)
def cross(rem):
    if not rem: return 1
    a = rem[0]
    return sum(cross(rem[1:i] + rem[i + 1:]) for i in range(1, len(rem)) if sp[rem[i]] != sp[a])
V["e-hmmt08"] = cross(tuple(range(16)))
good = tot = 0
for mt in matchings(list("ABCDEFGHIJKL")):
    w = sorted(a + b for a, b in mt); tot += 1; good += "G" in w[-1]
pr = F(good, tot)
assert tot == 10395 and good == 1920
V["p-aime25i7"] = pr.numerator + pr.denominator

# ---------------- Section 8 ----------------
def ring(n): return sum(1 for p in permutations(range(1, n + 1)) if all(abs(p[i] - p[(i + 1) % n]) <= 2 for i in range(n)))
assert [ring(n) for n in range(5, 10)] == [2 * n for n in range(5, 10)]
V["e-hmmt02"] = 2 * 2002
V["c-deadend"] = "C"
def qi(n): return sum(1 for p in permutations(range(1, n + 1)) if all(p[k] <= p[k + 1] + 2 for k in range(n - 1)))
V["e-qi"] = qi(7)
c23 = 0
for g in product(range(1, 6), repeat=9):
    rec = [max(g[3 * i:3 * i + 3]) for i in range(3)] + [max(g[i::3]) for i in range(3)]
    if set(rec) == {1, 2, 3, 4, 5}: c23 += 1
assert c23 == 36 * 74
V["p-hmmt23"] = c23

# ---------------- review ----------------
V["r-margin2"] = len(grids((3, 3, 2), (2, 2, 2, 2)))
V["r-mixed"] = Mk[2]
V["r-dist"] = sum(1 for n in range(1, 2027) if len(set(str(n))) == len(str(n)))
g53 = list(product(range(5), range(3)))
assert collinear(g53) == 43
V["r-tri53"] = comb(15, 3) - collinear(g53)
V["r-smt14"] = collinear(P3)
def tower(n): return sum(1 for p in permutations(range(1, n + 1)) if all(p[k + 1] <= p[k] + 2 for k in range(n - 1)))
V["r-tower"] = tower(8) % 1000
def kelvin(n):
    d = str(n); return sum(1 for i in range(len(d) - 1) if d[i] <= d[i + 1]) <= 1
V["r-hmmt17"] = sum(1 for n in range(10000, 100000) if kelvin(n))

# ---------------- challenge ----------------
def admissible(S):
    for r in range(5):
        for c in range(5):
            if S >> (5 * r + c) & 1:
                rowfull = all(S >> (5 * r + k) & 1 for k in range(5) if k != c)
                colfull = all(S >> (5 * k + c) & 1 for k in range(5) if k != r)
                if not (rowfull or colfull): return False
    return True
unions = set()
for R in range(32):
    for Cc in range(32):
        unions.add(sum(1 << (5 * r + c) for r in range(5) for c in range(5) if R >> r & 1 or Cc >> c & 1))
assert all(admissible(S) for S in unions)
for _ in range(20000):                                             # random sets outside the unions are not admissible
    S = random.getrandbits(25)
    assert admissible(S) == (S in unions)
V["h-hmmt04"] = len(unions)
V["h-hmmt15"] = sum(1 for a, b, c in product(range(1, 8), repeat=3)
                    if any(int(s) % 7 == 0 for s in (f"{a}{b}{c}", f"{b}{c}{a}", f"{c}{a}{b}")))
tot24 = 0
for k in range(1, 13):
    @lru_cache(None)
    def mm(mask, k=k):
        if mask == (1 << 24) - 1: return 1
        i = 0
        while mask >> i & 1: i += 1
        nb = {(i + k) % 24, (i - k) % 24}
        return sum(mm(mask | 1 << i | 1 << j) for j in nb if not mask >> j & 1 and j != i)
    tot24 += mm(0)
V["h-gon24"] = tot24
rowsets = [t for t in product(range(8), repeat=3) if sum(t) == 7 and len([x for x in t if x]) == len({x for x in t if x})]
c19 = 0
for g in product(rowsets, repeat=3):
    cols = [[g[i][j] for i in range(3)] for j in range(3)]
    if all(sum(c) == 7 and len([x for x in c if x]) == len({x for x in c if x}) for c in cols): c19 += 1
V["h-hmmt19"] = c19
rows8 = list(product("HMT", repeat=8))
def okpair(r, s): return all(sorted(r[j:j + 2] + s[j:j + 2]) == sorted("HMMT") for j in range(7))
cand = [r for r in rows8 if any(okpair(r, s) for s in rows8)]
nxt = {r: [s for s in cand if okpair(r, s)] for r in cand}
@lru_cache(None)
def go(r, k): return 1 if k == 8 else sum(go(s, k + 1) for s in nxt[r])
V["h-hmmt21"] = sum(go(r, 1) for r in cand)

# ---------------- archive Examples against their live keys (common.py skips Examples) ----------------
LIVE = live_keys()
def one(k): return k[0] if isinstance(k, list) and len(k) == 1 else k
for iid, slug in [("e-cards", "1997-aime-10"), ("e-medians", "2017-aime-i-11"), ("e-aime97", "1997-aime-8"),
                  ("e-aime18", "2018-aime-ii-11"), ("e-rice", "1998-hmmt-february-advanced-topics-9"),
                  ("e-band", "2025-aime-i-10"), ("e-hmmt08", "2008-hmmt-february-combinatorics-3"),
                  ("e-hmmt02", "2002-hmmt-february-advanced-topics-6"), ("e-qi", "2015-aime-ii-10")]:
    got = str(one(LIVE[slug])).strip('"')
    assert got == str(V[iid]), (iid, LIVE[slug], V[iid])
assert str(one(LIVE["1993-ahsme-28"])).strip('"') == "D" and LETTER["1993-ahsme-28"][1] == 516
assert (V["e-open"], V["e-diag"], V["e-rank"], V["e-pairs"]) == (5, 9, 420, 105)

# ---------------- added 2026-12-26: more practice for sections with one problem ----------------
# 2003 HMMT February Combinatorics 2: columns empty, top or bottom.
V["p-hmmt03"] = sum(1 for c in product(range(3), repeat=10) if c.count(0) == 1 and all(not (a and a == b) for a, b in zip(c, c[1:])))
# 2018 HMMT February Combinatorics 3: row by row, every pane with exactly two neighbors of its color.
def _windows():
    rows = list(product(range(3), repeat=4)); same = lambda r, j: (j > 0 and r[j - 1] == r[j]) + (j < 3 and r[j + 1] == r[j])
    ok = lambda up, r, dn: all(same(r, j) + (up is not None and up[j] == r[j]) + (dn is not None and dn[j] == r[j]) == 2 for j in range(4))
    st = {(None, r): 1 for r in rows}
    for _ in range(3):
        new = {}
        for (u, r), w in st.items():
            for d in rows:
                if ok(u, r, d): new[(r, d)] = new.get((r, d), 0) + w
        st = new
    return sum(w for (u, r), w in st.items() if ok(u, r, None))
V["p-hmmt18c"] = _windows()
# 2017 HMMT February Combinatorics 7: all friend choices for 3, 4 and 5 frogs give the values 0 and 2^c, 1 <= c <= n/2.
for n in (3, 4, 5):
    prs = list(combinations(range(n), 2)); vals = set()
    for g in product(prs, repeat=n):
        vals.add(sum(1 for ch in product((0, 1), repeat=n) if len({g[i][ch[i]] for i in range(n)}) == n))
        if vals == {0} | {2 ** c for c in range(1, n // 2 + 1)} and n == 5: break
    assert vals == {0} | {2 ** c for c in range(1, n // 2 + 1)}, (n, vals)
_vals = [0] + [2 ** c for c in range(1, 2017 // 2 + 1)]
assert (len(_vals), sum(_vals)) == (1009, 2 ** 1009 - 2)
V["p-frogs"] = "(1009, 2^1009-2)"

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add25(balls):
    if not balls: return 1
    a = balls[0]
    return sum(_add25([b for b in balls if b not in g]) for r in combinations(balls[1:], 3) for g in [(a,) + r]
               if all(x - 1 in g or x + 1 in g for x in g))
V["p-hmmt25"] = _add25(list(range(1, 17)))
def _add24():
    f = [{(i, x) for i, x in enumerate(c) if x != 1} for c in product(range(3), repeat=3)]
    return sum(len(a | b) == 4 for a, b in combinations(f, 2))
V["p-hmmt24"] = _add24()
def _add10(av, k=0):   # free blocks by layer
    if k == 5: return 1
    t = 0
    for l, n in enumerate(av):
        if n:
            a = list(av); a[l] -= 1
            if l < 3: a[l + 1] += 4
            t += n * _add10(a, k + 1)
    return t
V["p-hmmt10"] = _add10([1, 0, 0, 0])
V["p-aime96"] = 1 + len({F(k, n) for n in (150, 324, 375) for k in range(1, n)})

# ---------------- added 2026-12-26: more practice for thin sections ----------------
V["p-pumac15"] = sum(all(bin(a & b).count("1") < 2 and bin(15 & ~a & ~b).count("1") < 2 for a, b in combinations(q, 2)) for q in product(range(16), repeat=4))
_p4 = list(permutations(range(1, 5)))
V["p-mini4"] = sum(1 for a in _p4 for b in _p4 if len({*a[:2], *b[:2]}) == 4 == len({*a[2:], *b[2:]}) for c in _p4 if all(c[i] not in (a[i], b[i]) for i in range(4)) for d in _p4 if len({*c[:2], *d[:2]}) == 4 == len({*c[2:], *d[2:]}) and all(len({a[i], b[i], c[i], d[i]}) == 4 for i in range(4)))
def _mt(l):
    if not l: yield []; return
    for j in range(1, len(l)):
        for m in _mt(l[1:j] + l[j + 1:]): yield [(l[0], l[j])] + m
V["p-siblings"] = sum(1 for m in _mt(list(range(10))) if (0, 6) not in m and sum(a < 6 <= b for a, b in m) == 2)

finish("combinatorics-3/C3.1", V, LETTER)
