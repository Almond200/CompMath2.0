#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.5 (Counting with Recurrence Relations).

Every answer is recomputed by brute-force enumeration (listing the objects themselves, never the
chapter's recurrence) or, for probabilities, by exact enumeration of the random process with fractions.
The theorems are checked on all small cases. The shared end (verify/common.py) compares the chapter and
the live keys.

usage: python3 tools/curriculum/verify/c2_05.py
"""
import itertools, math, sys
from fractions import Fraction as Fr
from functools import lru_cache
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import finish
import sympy as sp

V, LETTER = {}, {}
S = lambda q: sp.Rational(q.numerator, q.denominator) if isinstance(q, Fr) else sp.Integer(q)

# ---- tilings ----
def domino_tilings(rows, cols, squares=False):
    """Tilings of a rows x cols board by dominoes (and 2x2 squares), by filling the first empty cell."""
    @lru_cache(None)
    def go(filled):
        try: i = next(k for k in range(rows * cols) if not filled >> k & 1)
        except StopIteration: return 1
        r, c = divmod(i, cols); total = 0
        shapes = [[(0, 1)], [(1, 0)]] + ([[(0, 1), (1, 0), (1, 1)]] if squares else [])
        for sh in shapes:
            cells = [(r, c)] + [(r + dr, c + dc) for dr, dc in sh]
            if all(rr < rows and cc < cols and not filled >> (rr * cols + cc) & 1 for rr, cc in cells):
                total += go(filled | sum(1 << (rr * cols + cc) for rr, cc in cells))
        return total
    return go(0)
T = [domino_tilings(2, n) for n in range(13)]
assert T[:11] == [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89] and T[12] == 233
assert all(T[n] == T[n - 1] + T[n - 2] for n in range(2, 13))                     # thm-domino
assert domino_tilings(2, 30) > 10 ** 6                                              # opening remark
V["open-list"] = domino_tilings(2, 4)
def compositions(n, parts):
    return sum(1 for k in range(n + 1) for c in itertools.product(parts, repeat=k) if sum(c) == n)
V["c-stairs"] = compositions(5, (1, 2))
# 2014 PUMaC B5: 1x1 and horizontal 1x2 tiles on 2x10 (no rotation): rows independent
def strip(n, tiles):
    @lru_cache(None)
    def g(k): return 1 if k == 0 else sum(g(k - t) for t in tiles if t <= k)
    return g(n)
assert strip(10, (1, 2)) ** 2 == 7921                                               # ex-pumac14
V["p-amc8"] = "E"; LETTER["2010-amc-8-25"] = ("E", compositions(6, (1, 2, 3))); assert compositions(6, (1, 2, 3)) == 24
V["p-lehigh09"] = sum(1 for k in range(13) for c in itertools.product((1, 2), repeat=k)
                      if sum(c) == 12 and 8 not in itertools.accumulate(c))
# 2009 AMC 12B 21: permutations of 10 seats with |p(i) - i| <= 1
@lru_cache(None)
def reseat_count(n):   # enumerate permutations position by position with |p(i)-i|<=1
    def go(i, used):
        if i == n: return 1
        return sum(go(i + 1, used | 1 << j) for j in (i - 1, i, i + 1) if 0 <= j < n and not used >> j & 1)
    return go(0, 0)
assert reseat_count(10) == 89; V["p-amc09"] = "A"; LETTER["2009-amc-12b-21"] = ("A", 89)
V["r-lehigh00"] = strip(12, (1, 2))
V["r-umd17"] = "E"; LETTER["2017-umd-hsmc-part-i-14"] = ("E", T[10])
V["r-tiles"] = domino_tilings(2, 8, squares=True)
# 3 x 8 by dominoes
V["ch-3x8"] = domino_tilings(3, 8); assert domino_tilings(3, 7) == 0

# ---- colorings ----
def ring(n, k): return sum(1 for c in itertools.product(range(k), repeat=n) if all(c[i] != c[(i + 1) % n] for i in range(n)))
for n in range(2, 8):
    for k in range(2, 5): assert ring(n, k) == (k - 1) ** n + (-1) ** n * (k - 1)       # thm-ring
assert ring(5, 3) == 30                                                             # ex-ring
# the k = 3 table before thm-ring: a_n = 3*2^(n-1) - a_(n-1), a_2 = 6, and each a_n = 2^n +- 2
_a = {2: 6}
for n in range(3, 7): _a[n] = 3 * 2 ** (n - 1) - _a[n - 1]
assert [_a[n] for n in range(2, 7)] == [6, 6, 18, 30, 66] == [ring(n, 3) for n in range(2, 7)]
assert [3 * 2 ** (n - 1) for n in range(2, 7)] == [6, 12, 24, 48, 96]
assert [_a[n] - 2 ** n for n in range(2, 7)] == [2, -2, 2, -2, 2]
V["p-ring"] = ring(6, 4)
V["c-overcount"] = "A"; assert 3 * 2 ** 4 - ring(5, 3) == sum(1 for c in itertools.product(range(3), repeat=5)
                                                                if all(c[i] != c[i + 1] for i in range(4)) and c[0] == c[4])
V["p-pumac09"] = sum(1 for r in range(8) for c in itertools.combinations(range(1, 8), r) if all(c[i + 1] - c[i] > 1 for i in range(r - 1)))
def grid_colorings(n):
    cols = [(a, b) for a in range(3) for b in range(3) if a != b]
    cnt = {c: 1 for c in cols}
    for _ in range(n - 1): cnt = {d: sum(v for c, v in cnt.items() if c[0] != d[0] and c[1] != d[1]) for d in cols}
    return sum(cnt.values())
for n in range(1, 6):   # the column transfer agrees with direct listing on small boards
    assert grid_colorings(n) == sum(1 for g in itertools.product(range(3), repeat=2 * n)
                                    if all(g[2 * i] != g[2 * i + 1] for i in range(n)) and all(g[2 * i + j] != g[2 * i + 2 + j] for i in range(n - 1) for j in (0, 1)))
assert grid_colorings(100) == 2 * 3 ** 100; V["p-umd19"] = "C"; LETTER["2019-umd-hsmc-part-i-19"] = ("C", 2 * 3 ** 100)

# ---- walks ----
def walks(adj, start, n, end):
    cnt = {v: int(v == start) for v in adj}
    for _ in range(n): cnt = {v: sum(cnt[u] for u in adj[v]) for v in adj}
    return cnt[end]
cube = {v: [w for w in itertools.product((0, 1), repeat=3) if sum(a != b for a, b in zip(v, w)) == 1] for v in itertools.product((0, 1), repeat=3)}
def flip_walk(w):   # a cube walk is a sequence of coordinates to flip
    p = [0, 0, 0]
    for i in w: p[i] ^= 1
    return p == [0, 0, 0]
assert sum(map(flip_walk, itertools.product(range(3), repeat=4))) == 21 == walks(cube, (0, 0, 0), 4, (0, 0, 0))  # ex-cube
tri = {0: [1, 2], 1: [0, 2], 2: [0, 1]}
V["c-triangle"] = sum(1 for w in itertools.product((1, 2), repeat=3) if sum(w) % 3 == 0)   # each step +1 or +2 mod 3
assert walks(tri, 0, 7, 0) == 42 and sum(1 for w in itertools.product((1, 2), repeat=7) if sum(w) % 3 == 0) == 42  # ex-pumac09b
pairs = {n for n in range(10, 100) if math.isqrt(n) ** 2 == n or (n % 3 == 0 and math.isqrt(n // 3) ** 2 == n // 3)}
assert pairs == {16, 25, 36, 49, 64, 81, 12, 27, 48, 75}
cnt = {4: 1}; total = 0
for length in range(1, 101):
    total += cnt.get(5, 0)
    nxt = {}
    for d, v in cnt.items():
        for e in range(10):
            if 10 * d + e in pairs: nxt[e] = nxt.get(e, 0) + v
    cnt = nxt
V["p-calgary22"] = total
@lru_cache(None)
def king(r, c, m):
    if (r, c) == (4, 4): return int(m == 0)
    if m == 0: return 0
    return sum(king(r + dr, c + dc, m - 1) for dr, dc in ((0, 1), (1, 0), (1, 1)) if r + dr <= 4 and c + dc <= 4)
V["p-lehigh15"] = king(0, 0, 6)
G = ["LEHIGH", "ELEHIG", "HELEHI", "IHELEH", "GIHELE", "HGIHEL"]
def spell(r, c, k):
    if k == 5: return 1
    return sum(spell(a, b, k + 1) for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= a < 6 and 0 <= b < 6 and G[a][b] == "LEHIGH"[k + 1])
V["p-lehigh03"] = sum(spell(r, c, 0) for r in range(6) for c in range(6) if G[r][c] == "L")

# ---- lattice paths (listed as step sequences) ----
def paths(a, b, ok, start=(0, 0)):
    n = (a - start[0]) + (b - start[1]); c_ = 0
    for rs in itertools.combinations(range(n), a - start[0]):
        x, y = start; good = ok(x, y)
        for i in range(n):
            if i in rs: x += 1
            else: y += 1
            good = good and ok(x, y)
        c_ += good
    return c_
V["c-lattice"] = paths(3, 2, lambda x, y: True)
assert paths(4, 3, lambda x, y: (x, y) != (2, 1)) == 17                              # ex-lattice
V["p-avoid"] = paths(5, 5, lambda x, y: (x, y) not in ((2, 2), (3, 3)))
V["p-hmmt12"] = paths(8, 14, lambda x, y: not (x % 2 and y % 2))
amc10 = paths(4, 4, lambda x, y: not (-2 < x < 2 and -2 < y < 2), start=(-4, -4))
assert amc10 == 1698; V["ch-amc10"] = "D"; LETTER["2010-amc-12a-18"] = ("D", 1698)
def ant():   # 3x3 points; moves up, right, left; no edge twice
    def go(p, used):
        if p == (2, 2): return 1
        t = 0
        for d in ((0, 1), (1, 0), (-1, 0)):
            q = (p[0] + d[0], p[1] + d[1]); e = frozenset((p, q))
            if 0 <= q[0] <= 2 and 0 <= q[1] <= 2 and e not in used: t += go(q, used | {e})
        return t
    return go((0, 0), frozenset())
V["p-gmy19"] = ant()
good = sum(1 for s in itertools.product((1, -1), repeat=5) if all(x != 0 for x in itertools.accumulate(s, initial=1)))
assert Fr(good, 32) == Fr(5, 16); LETTER["2026-amc-10b-12"] = ("D", sp.Rational(5, 16))     # ex-amc26

# ---- states ----
spacy = sum(1 for r in range(13) for c in itertools.combinations(range(1, 13), r) if all(c[i + 1] - c[i] >= 3 for i in range(r - 1)))
assert spacy == 129                                                                  # ex-amc07
V["c-state"] = "A"; V["c-prob"] = "A"
V["p-bmt25"] = sum(1 for r in range(1, 13) for c in itertools.combinations(range(1, 13), r) if all((c[i] % 3 == 0) != (c[i + 1] % 3 == 0) for i in range(r - 1)))
def frog():
    @lru_cache(None)
    def p(n):
        if n in (3, 6) or n > 10: return Fr(0)
        if n == 10: return Fr(1)
        return Fr(1, 2) * p(n + 1) + Fr(1, 2) * p(n + 2)
    return p(0)
assert frog() == Fr(15, 256); V["p-amc19"] = "A"; LETTER["2019-amc-12b-16"] = ("A", sp.Rational(15, 256))
def kwu():   # all flip records of length 5 with their probabilities
    tot = Fr(0)
    for s in itertools.product("HT", repeat=5):
        pr = Fr(1)
        for i, f in enumerate(s):
            if i > 0 and s[i - 1] == "T": pr *= 1 if f == "H" else 0
            else: pr *= Fr(1, 2)
        if s[4] == "H": tot += pr
    return tot
V["p-mbmt23"] = S(kwu())
def seats(n):   # exact probability by following every choice
    def go(free, displaced):
        if displaced == n - 1: return Fr(1) if n - 1 in free else Fr(0)
        opts = sorted(free); res = Fr(0)
        for s_ in opts:
            f2 = free - {s_}; nxt = displaced + 1
            while nxt < n - 1 and nxt in f2: f2 = f2 - {nxt}; nxt += 1
            if nxt == n - 1: res += Fr(1, len(opts)) * (1 if n - 1 in f2 else 0)
            else: res += Fr(1, len(opts)) * go(f2, nxt)
        return res
    return go(frozenset(range(n)), 0)
assert all(seats(n) == Fr(1, 2) for n in range(2, 8))                                # ex-seats

# ---- derangements ----
def D(n): return sum(1 for p in itertools.permutations(range(n)) if all(p[i] != i for i in range(n)))
Dt = [D(n) for n in range(9)]
assert Dt == [1, 0, 1, 2, 9, 44, 265, 1854, 14833]
assert all(Dt[n] == (n - 1) * (Dt[n - 1] + Dt[n - 2]) and Dt[n] == n * Dt[n - 1] + (-1) ** n for n in range(2, 9))
assert all(Dt[n] == round(math.factorial(n) / math.e) for n in range(1, 9))
V["c-derange"] = Dt[6]
def fixed(n, j): return sum(1 for p in itertools.permutations(range(n)) if sum(p[i] == i for i in range(n)) == j)
assert Fr(fixed(6, 1), 720) == Fr(11, 30)                                            # ex-mmaths16
V["p-lehigh14"] = D(5)
assert Fr(fixed(6, 2), 720) == Fr(3, 16); V["p-amc25"] = "B"; LETTER["2025-amc-10b-11"] = ("B", sp.Rational(3, 16))
_D8 = D(8); assert _D8 == 8*1854 + 1 == 14833 == 7*13*163 and D(7) == 1854
_Dt = [1, 0]
for _n in range(2, 30): _Dt.append((_n - 1)*(_Dt[-1] + _Dt[-2]))
assert all((_Dt[_n] % 2 == 0) == (_n % 2 == 1) for _n in range(1, 30))   # r-proof: D_n even iff n odd
assert all(_Dt[_n] == _n*_Dt[_n-1] + (-1)**_n for _n in range(1, 30))
V["p-hats"] = sp.Rational(_D8, 40320); assert V["p-hats"] == sp.Rational(2119, 5760)
assert abs(float(V["p-hats"]) - 1/sp.E.evalf()) < 1e-5
V["r-umd16"] = "B"; LETTER["2016-umd-hsmc-part-i-12"] = ("B", D(4))

# ---- strings and runs ----
def switches(s): return sum(s[i] != s[i + 1] for i in range(len(s) - 1))
V["c-runs"] = sum(1 for s in itertools.product("01", repeat=8) if switches(s) == 2)
assert sum(1 for s in itertools.product("01", repeat=10) if switches(s) == 3) == 168              # ex-switch (a)
assert sum(1 for s in itertools.product("01", repeat=10) if switches(s) == 3 and s.count("1") == 4) == 30
def pc(s, a): return sum(s[i:i + 2] == a for i in range(len(s) - 1))
assert sum(1 for s in map("".join, itertools.product("HT", repeat=15))
           if (pc(s, "HH"), pc(s, "HT"), pc(s, "TH"), pc(s, "TT")) == (2, 3, 4, 5)) == 560        # ex-aime86
V["p-adjacent"] = sum(1 for c in itertools.combinations(range(1, 11), 4) if sum(c[i + 1] - c[i] == 1 for i in range(3)) == 1)
V["p-lehigh17"] = sum(1 for s in map("".join, itertools.product("AB", repeat=9)) if "ABBA" not in s)
V["p-pumac25"] = sum(1 for s in map("".join, itertools.product("012", repeat=7)) if "01" not in s and "12" not in s and s[0] != "2" and s[-1] != "0")
assert sum(1 for s in map("".join, itertools.product("012", repeat=3)) if "01" not in s and "12" not in s and s[0] != "2" and s[-1] != "0") == 5
V["r-lehigh14"] = sum(1 for s in map("".join, itertools.product("01", repeat=10)) if "00" not in s)
V["r-pumac13"] = sum(1 for a in itertools.product(range(1, 6), repeat=5) if a[0] < a[1] > a[2] < a[3] > a[4])
def Sm(n): return sum(1 for s in itertools.product((-1, 0, 1, 2), repeat=n) if s[0] % 2 == 0 and all((s[i] - s[i + 1]) % 2 for i in range(n - 1)) and all({s[i], s[i + 1]} != {-1, 2} for i in range(n - 1)))
Sv = [Sm(n) for n in range(1, 12)]
assert Sv.count(144) == 1; V["r-mmaths16"] = Sv.index(144) + 1
V["r-smt11"] = sum(1 for k in range(2 ** 17) if all(not (k >> i & 1 and (k >> (i + 1) & 1 or k >> (i + 2) & 1)) for i in range(17)))
V["r-runs"] = sum(1 for s in map("".join, itertools.product("XY", repeat=10)) if "XXX" not in s and "YYY" not in s)
V["r-round"] = sum(1 for c in itertools.combinations(range(10), 3) if all((b - a) % 10 not in (1, 9) for a, b in itertools.combinations(c, 2)))

# 2020 AMC 10A 13: exact solution of the averaging equations on the 3 x 3 interior
pts = [(x, y) for x in range(1, 4) for y in range(1, 4)]; sym = {p: sp.Symbol(f"q{p[0]}{p[1]}") for p in pts}
def val(x, y): return 1 if x in (0, 4) else 0 if y in (0, 4) else sym[(x, y)]
sol = sp.solve([sp.Eq(sym[(x, y)], sp.Rational(1, 4) * sum(val(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))) for x, y in pts], list(sym.values()))
assert sol[sym[(1, 2)]] == sp.Rational(5, 8); V["r-amc20"] = "B"; LETTER["2020-amc-10a-13"] = ("B", sp.Rational(5, 8))

# ---- challenge ----
cur = {"HMMT"}
for _ in range(10):
    nxt = set()
    for s in cur:
        for i, ch in enumerate(s):
            if ch == "H": nxt.add(s[:i] + "HM" + s[i + 1:])
            if ch == "T": nxt.add(s[:i] + "MT" + s[i + 1:])
            if s[i:i + 2] == "MM": nxt.add(s[:i] + "MOM" + s[i + 2:])
    cur = nxt
V["ch-hmmt22"] = len(cur)
pos = [(r, i) for r in range(2, 6) for i in range(6 - r)]; boxes = 0
for mask in range(1 << len(pos)):
    st = {pos[k] for k in range(len(pos)) if mask >> k & 1}
    if all(r == 2 or ((r - 1, i) in st and (r - 1, i + 1) in st) for r, i in st): boxes += 2 ** len(st)
V["ch-pumac13"] = boxes

amc19 = sum(1 for t in itertools.product("01", repeat=17) if (lambda w: "00" not in w and "111" not in w)("0" + "".join(t) + "0"))
assert amc19 == 65; V["ch-amc19"] = "C"; LETTER["2019-amc-10b-25"] = ("C", 65)
octa = {v: [w for w in range(6) if w != v and w != v ^ 1] for v in range(6)}   # opposite vertices are v and v^1
V["ch-lehigh21"] = sp.Rational(walks(octa, 0, 10, 0), 4 ** 10)

# ---- added with the grid lesson (C2.5.3, CR-10): every count by listing paths ----
V["c-block"] = paths(2, 2, lambda x, y: (x, y) != (1, 1))
V["c-arrive"] = paths(2, 2, lambda x, y: True); assert paths(1, 2, lambda x, y: True) == paths(2, 1, lambda x, y: True) == 3
V["p-pumac13"] = paths(3, 10, lambda x, y: (x, y) != (2, 4))
holes = {(1, 4), (2, 4), (1, 5), (2, 5), (3, 1), (4, 1), (3, 2), (4, 2)}
V["p-smt18"] = paths(6, 6, lambda x, y: (x, y) not in holes)
def jump_seqs(target, steps):   # every sequence of jumps from (0, 0) that lands exactly on target, by listing
    out = 0; stack = [(0, 0)]
    while stack:
        x, y = stack.pop()
        if (x, y) == target: out += 1; continue
        for dx, dy in steps:
            if x + dx <= target[0] and y + dy <= target[1]: stack.append((x + dx, y + dy))
    return out
V["ex-aime18"] = jump_seqs((4, 4), ((1, 0), (2, 0), (0, 1), (0, 2)))
def lehigh26():   # sequences of steps (1,0), (0,1), (1,1) to (14,14), no landing point with m+n divisible by 3
    out = 0; stack = [(0, 0)]
    while stack:
        x, y = stack.pop()
        if (x, y) == (14, 14): out += 1; continue
        for dx, dy in ((1, 0), (0, 1), (1, 1)):
            u, v = x + dx, y + dy
            if u <= 14 and v <= 14 and (u + v) % 3: stack.append((u, v))
    return out
V["p-lehigh26"] = lehigh26()
assert paths(4, 3, lambda x, y: y <= x) == 14                                   # ex-score
V["p-votes"] = paths(5, 3, lambda x, y: (x, y) == (0, 0) or x > y)
c_ = [1, 1, 2]
for _ in range(3, 2016): c_.append(c_[-1] + c_[-2] + c_[-3])
assert all(2 * c_[n] == sum(1 for t in itertools.product("AB", repeat=n) if "AAAA" not in "".join(t) and "BBBB" not in "".join(t)) for n in range(1, 13))
V["p-amc15"] = "D"; LETTER["2015-amc-12a-22"] = ("D", (2 * c_[2015]) % 12); assert (2 * c_[2015]) % 12 == 8
def frog39():   # every move sequence from 0 to 39, listed
    out = 0; stack = [0]
    while stack:
        q = stack.pop()
        if q == 39: out += 1; continue
        nxt = {min(x for x in range(q + 1, 40) if x % 3 == 0), min(x for x in range(q + 1, 40) if x % 13 == 0)}
        stack.extend(nxt)
    return out
V["ch-aime07"] = frog39()
V = {k: (v if isinstance(v, str) else (v if isinstance(v, sp.Basic) else S(v))) for k, v in V.items()}
V["c-behind"] = "A"
finish("combinatorics-2/C2.5", V, LETTER)
