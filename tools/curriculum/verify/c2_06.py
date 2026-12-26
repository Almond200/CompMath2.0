#!/usr/bin/env python3
"""Independent verification of combinatorics-2/C2.6 (States and Transitions).

The chapter computes every answer with a state table. This script never uses those tables: each count is found by
listing the objects themselves (strings, paths, tilings, subsets), and each probability by listing equally likely
outcomes with exact fractions. Where the objects are too many to list (the 2 x 2 x 8 box, subsets of 1..18, 2023
balls), the count is found by a different exact method, named at the item. Letter answers are located among the
choices.

usage: python3 tools/curriculum/verify/c2_06.py [--print]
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
def words(alpha, n): return map("".join, itertools.product(alpha, repeat=n))

def lattice_words(a, b, steps=("R", "U")):
    """Every word of a letters R and b letters U (as strings)."""
    for pos in itertools.combinations(range(a + b), a):
        yield "".join("R" if i in pos else "U" for i in range(a + b))
def points(w):
    x = y = 0; out = [(0, 0)]
    for c in w:
        x += c == "R"; y += c == "U"; out.append((x, y))
    return out

# ---------- Opening and C2.6.1 ----------
V["open-uu"] = sum(1 for w in lattice_words(4, 4) if "UU" not in w)
assert V["open-uu"] == math.comb(5, 4)
# the point alone is not enough: two paths to (2,1) with different futures
assert "UU" not in "RRU" and "UU" not in "RUR"
V["c-three"] = sum(1 for w in lattice_words(4, 4) if "RRR" not in w and "UUU" not in w)
# 2018 CMIMC Combinatorics 3: simulate every right/up move sequence with the teleporters
def michelle():
    out = 0
    def go(p, used):
        nonlocal out
        if p == (5, 5): out += 1; return
        for d in ((1, 0), (0, 1)):
            q = (p[0] + d[0], p[1] + d[1])
            if q[0] > 5 or q[1] > 5: continue
            u = used
            if not used and q in ((2, 2), (3, 3)):
                q = (3, 3) if q == (2, 2) else (2, 2); u = True
            go(q, u)
    go((0, 0), False); return out
V["ex-cmimc18"] = ikey("2018-cmimc-combinatorics-3", michelle())
V["ex-aime03"] = ikey("2003-aime-ii-3", sum(1 for w in words("ABC", 7) if not any(p in w for p in ("AB", "BC", "CA"))))
V["c-letter"] = "B"   # conceptual: the last letter decides the next allowed letters
V["p-smt25"] = ikey("2025-smt-discrete-2", sum(1 for w in words("abc", 5) if "ab" not in w and "ac" not in w))
V["p-umd25"] = setL("2025-umd-hsmc-part-i-16", {"A": 49, "B": 50, "C": 51, "D": 52, "E": 53},
                    sum(1 for w in words("23", 12) if "22" not in w and "333" not in w))

# ---------- C2.6.2 Choosing and merging states ----------
V["c-sufficient"] = "C"   # conceptual: equal states must have equal futures
V["ex-aime01"] = ikey("2001-aime-i-14", sum(1 for w in words("MN", 19) if "MM" not in w and "NNN" not in w))
def alice(n):   # V violin, P piano, B break; neither instrument missed three days running
    return sum(1 for w in words("VPB", n) if all("V" in w[i:i + 3] and "P" in w[i:i + 3] for i in range(n - 2)))
V["ex-smt21"] = ikey("2021-smt-combinatorics-9", alice(8))
V["p-aime15"] = ikey("2015-aime-ii-12", sum(1 for w in words("AB", 10) if "AAAA" not in w and "BBBB" not in w))
def runs(w): return [len(list(g)) for _, g in itertools.groupby(w)], [k for k, _ in itertools.groupby(w)]
def aime08(w):
    L, K = runs(w); return all((l % 2 == 0) if k == "A" else (l % 2 == 1) for l, k in zip(L, K))
V["p-aime08"] = ikey("2008-aime-i-11", sum(1 for w in words("AB", 14) if aime08(w)))
# own: rows of 10 squares, 4 colours, neighbours different, first and last square red
V["p-red"] = sum(1 for w in words("RGBY", 10) if w[0] == "R" and w[-1] == "R" and all(w[i] != w[i + 1] for i in range(9)))
# 2017 CMIMC Combinatorics 3: all 2^10 walks on the hexagon
hexret = sum(1 for s in itertools.product((1, -1), repeat=10) if sum(s) % 6 == 0)
V["ex-cmimc17"] = ikey("2017-cmimc-combinatorics-3", sp.Rational(hexret, 2 ** 10))
V["c-merge"] = 3 * 2 ** 6   # own: 3-colourings of a row of 7 with neighbours different
assert V["c-merge"] == sum(1 for w in words("RGB", 7) if all(w[i] != w[i + 1] for i in range(6)))

# ---------- C2.6.3 Strings with forbidden patterns ----------
V["c-hh"] = sum(1 for w in words("HT", 8) if "HH" not in w)
V["c-ht"] = sum(1 for w in words("HT", 8) if "HT" not in w)
assert (V["c-hh"], V["c-ht"]) == (55, 9)
V["ex-hth"] = sum(1 for w in words("HT", 8) if "HTH" not in w)
V["p-chmmc16"] = ikey("2016-chmmc-individual-6", sum(1 for w in words("01", 10) if "101" not in w and "010" not in w))
V["p-lehigh17"] = ikey("2017-lehigh-math-contest-29", sum(1 for w in words("AB", 9) if "ABBA" not in w))
def is_sub(pattern, w):
    it = iter(w); return all(c in it for c in pattern)
V["p-mbmt24"] = ikey("2024-mbmt-upper-counting-8", sum(1 for w in words("02", 7) if is_sub("2020", w)))
first12 = sum(1 for w in words("HT", 12) if w.endswith("HTT") and "HTT" not in w[:-1])
V["ex-bmt13"] = ikey("2013-bmt-discrete-math-6", sp.Rational(first12, 2 ** 12))
V["p-digits"] = sum(1 for w in words("0123456789", 5) if "13" not in w)   # own: no 13 among 5-digit strings

V["p-umd03"] = setL("2003-umd-hsmc-part-i-24", {"A": 8, "B": 27, "C": 28, "D": 32, "E": 50},
                    sum(1 for w in words("01", 7) if "000" in w and "0000" not in w))
# 2005 AIME I 5: colour patterns times orientation strings, each stack listed as (colour, face-up?) from the bottom
def coins():
    out = 0
    for col in set(itertools.permutations("GGGGSSSS")):
        for ori in itertools.product((0, 1), repeat=8):   # 1: face on top
            if not any(ori[i] == 1 and ori[i + 1] == 0 for i in range(7)): out += 1
    return out
V["p-aime05"] = ikey("2005-aime-i-5", coins())

# ---------- C2.6.4 Tilings and profiles ----------
def tilings(rows, cols, pieces):
    """Exact cover search: pieces is a list of shapes (sets of (dr, dc) offsets, all orientations given)."""
    cells = [(r, c) for c in range(cols) for r in range(rows)]
    @lru_cache(None)
    def go(filled):
        free = next((i for i, cell in enumerate(cells) if not filled >> i & 1), None)
        if free is None: return 1
        r0, c0 = cells[free]; t = 0
        for sh in pieces:
            # anchor the shape at its first cell in column-major order
            anchor = min(sh, key=lambda d: (d[1], d[0]))
            put = [(r0 + dr - anchor[0], c0 + dc - anchor[1]) for dr, dc in sh]
            if all(0 <= r < rows and 0 <= c < cols for r, c in put):
                idx = [c * rows + r for r, c in put]
                if all(not filled >> i & 1 for i in idx): t += go(filled | sum(1 << i for i in idx))
        return t
    return go(0)
DOM = [frozenset({(0, 0), (0, 1)}), frozenset({(0, 0), (1, 0)})]
LTRI = [frozenset(s) for s in ({(0, 0), (1, 0), (0, 1)}, {(0, 0), (1, 0), (1, 1)}, {(0, 0), (0, 1), (1, 1)}, {(1, 0), (0, 1), (1, 1)})]
SQ = [frozenset({(0, 0)})]
V["ex-squares"] = tilings(2, 4, DOM + SQ)
V["ex-hmmt99"] = ikey("1999-hmmt-february-algebra-9", tilings(3, 8, DOM)); assert tilings(3, 7, DOM) == 0
V["c-profile"] = tilings(3, 2, DOM)
V["p-ltri"] = tilings(2, 6, DOM + LTRI)
def tilings_hole(rows, cols, hole, pieces):
    cells = [(r, c) for c in range(cols) for r in range(rows) if (r, c) != hole]
    pos = {cell: i for i, cell in enumerate(cells)}
    @lru_cache(None)
    def go(filled):
        free = next((i for i, cell in enumerate(cells) if not filled >> i & 1), None)
        if free is None: return 1
        r0, c0 = cells[free]; t = 0
        for sh in pieces:
            anchor = min(sh, key=lambda d: (d[1], d[0]))
            put = [(r0 + dr - anchor[0], c0 + dc - anchor[1]) for dr, dc in sh]
            if all(p in pos for p in put) and all(not filled >> pos[p] & 1 for p in put): t += go(filled | sum(1 << pos[p] for p in put))
        return t
    return go(0)
V["p-hole"] = tilings_hole(3, 5, (1, 1), DOM)   # own: 3 x 5 board without the middle cell of column 2
assert tilings_hole(3, 3, (0, 0), DOM) == 4 and tilings_hole(3, 5, (0, 0), DOM) == 15   # g_3, g_5 of the 3 x n table
assert tilings_hole(3, 5, (1, 2), DOM) == 0   # the centre cell instead: colouring rules it out
# 2011 SMT Advanced 10: 2 x 2 x 8 box by 1 x 1 x 2 bricks, exact cover over 32 cells
def box(n):
    cells = [(x, a, b) for x in range(n) for a in range(2) for b in range(2)]
    idx = {c: i for i, c in enumerate(cells)}
    @lru_cache(None)
    def go(filled):
        free = next((i for i in range(len(cells)) if not filled >> i & 1), None)
        if free is None: return 1
        x, a, b = cells[free]; t = 0
        for d in ((1, 0, 0), (0, 1, 0), (0, 0, 1)):
            q = (x + d[0], a + d[1], b + d[2])
            if q in idx and not filled >> idx[q] & 1: t += go(filled | 1 << free | 1 << idx[q])
        return t
    return go(0)
V["ch-smt11"] = ikey("2011-smt-advanced-10", box(8))
assert [box(n) for n in (2, 4, 6)] == [tilings(3, n, DOM) ** 2 for n in (2, 4, 6)] == [9, 121, 1681]   # the remark on squares
assert box(8) == 153 ** 2

# ---------- C2.6.5 Paths that stay in a region ----------
V["c-diag"] = sum(1 for w in lattice_words(4, 4) if all(y <= x for x, y in points(w)))
assert V["c-diag"] == 14
def strip_walks(n, top):
    return sum(1 for s in itertools.product((1, -1), repeat=n) if all(0 <= p <= top for p in itertools.accumulate(s, initial=0)) and sum(s) == 0)
V["ex-elevator"] = strip_walks(10, 2)
def stock():   # 2015 PUMaC B3: 13 daily moves of +-1 from 2 to 9, never at 0
    return sum(1 for s in itertools.product((1, -1), repeat=13) if all(p > 0 for p in itertools.accumulate(s, initial=2)) and 2 + sum(s) == 9)
V["p-pumac15"] = ikey("2015-pumac-division-b-combinatorics-3", stock())
V["p-strip"] = strip_walks(12, 3)
# 2021 Fall AMC 12B 17: all 6^5 move sequences on the triangular lattice, in coordinates (a, b) with the six unit vectors
dirs = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]
near = {(0, 0)} | set(dirs)
good = sum(1 for s in itertools.product(dirs, repeat=5)
           if all(p in near for p in itertools.accumulate(s, lambda a, b: (a[0] + b[0], a[1] + b[1]), initial=(0, 0))))
V["p-amc21"] = setL("2021-fall-amc-12b-17", {"A": Fr(13, 108), "B": Fr(7, 54), "C": Fr(29, 216), "D": Fr(4, 27), "E": Fr(1, 16)}, Fr(good, 6 ** 5))
# 2018 AIME I 14: heptagon S P1 P2 P3 E P4 P5, sequences of at most 12 jumps ending at E (listed)
def aime18():
    out = 0; stack = [(0, 0)]
    while stack:
        v, k = stack.pop()
        if v == 4: out += 1; continue
        if k == 12: continue
        for w in ((v + 1) % 7, (v - 1) % 7): stack.append((w, k + 1))
    return out
V["ch-aime18"] = ikey("2018-aime-i-14", aime18())
# 2002 AIME II 12: shot sequences of length 10 with exactly 4 makes and at most 0.4 n makes after each n <= 9
seqs = [s for s in itertools.product((0, 1), repeat=10) if sum(s) == 4 and all(10 * sum(s[:n]) <= 4 * n for n in range(1, 10))]
P = sp.Rational(len(seqs)) * sp.Rational(2, 5) ** 4 * sp.Rational(3, 5) ** 6
fac = sp.factorint(P.p); fd = sp.factorint(P.q)
# write P as p^a q^b r / s^c with primes: 2^a 3^b r / 5^c
assert set(fd) == {5} and set(fac) <= {2, 3, 23}
a, b, r, c = fac.get(2, 0), fac.get(3, 0), 23 if 23 in fac else None, fd[5]
assert r == 23 and fac.get(23) == 1
V["ch-aime02"] = ikey("2002-aime-ii-12", (2 + 3 + 23 + 5) * (a + b + c))

# ---------- C2.6.6 Counters and transfer matrices ----------
V["c-mod3"] = sum(1 for w in words("012", 4) if sum(map(int, w)) % 3 == 0)
V["ex-digits"] = sum(1 for k in range(1, 1000) if sum(map(int, str(k))) % 3 == 0 and "0" not in str(k))
def streaks(w): return 1 + sum(w[i] != w[i + 1] for i in range(len(w) - 1))
V["p-bmt22"] = ikey("2022-bmt-discrete-math-4", sum(1 for w in words("RS", 10) if streaks(w) > 3))
V["p-bmt24"] = ikey("2024-bmt-discrete-math-4", sum(1 for s in itertools.product("GY", repeat=8) if len(set(s)) == 2
                    and all(s[i] == s[(i - 1) % 8] or s[i] == s[(i + 1) % 8] for i in range(8))))
V["p-chmmc17"] = ikey("2017-chmmc-individual-10", sum(1 for t in itertools.product(range(1, 7), repeat=5) if sum(t) % 7 == 1))
V["ex-exactly"] = sum(1 for w in words("HT", 8) if sum(w[i:i + 2] == "HH" for i in range(7)) == 2)
V["p-subsets"] = sum(1 for r in range(11) for c in itertools.combinations(range(1, 11), r) if sum(c) % 5 == 0)
# 2018 CMIMC Combinatorics 7: nine bulbs in a circle, no four consecutive off
V["p-cmimc18"] = ikey("2018-cmimc-combinatorics-7", sum(1 for s in itertools.product((0, 1), repeat=9)
                       if not any(all(s[(i + j) % 9] == 0 for j in range(4)) for i in range(9))))
# 2025 AIME II 10: 8-subsets of 16 chairs in a row with no three consecutive chairs chosen, listed
V["ch-aime25"] = ikey("2025-aime-ii-10", sum(1 for c in itertools.combinations(range(16), 8)
                      if not any(c[i + 2] == c[i] + 2 for i in range(6))) % 1000)
V["c-matrix"] = "A"   # conceptual: entry (i, j) of T^k counts k-step walks from i to j
# 2018 AIME I 12: subsets of 1..18 with sum divisible by 3, by exact polynomial multiplication (a different method)
poly = [1] + [0] * 171
for k in range(1, 19):
    poly = [poly[i] + (poly[i - k] if i >= k else 0) for i in range(172)]
m3 = sum(poly[i] for i in range(0, 172, 3))
pr = sp.Rational(m3, 2 ** 18)
V["ch-aime18b"] = ikey("2018-aime-i-12", pr.p)
# 2023 AMC 10B 21: exact probability that three bins all get an odd count, by the multinomial sum
odd = sum(math.comb(2023, a) * math.comb(2023 - a, b) for a in range(1, 2024, 2) for b in range(1, 2024 - a, 2) if (2023 - a - b) % 2 == 1)
p23 = Fr(odd, 3 ** 2023)
choices = {"A": Fr(2, 3), "B": Fr(3, 10), "C": Fr(1, 2), "D": Fr(1, 3), "E": Fr(1, 4)}
best = min(choices, key=lambda k: abs(choices[k] - p23))
LETTER["2023-amc-10b-21"] = (best, sp.Rational(1, 4)); V["r-amc23"] = best
assert best == "E"

# ---------- Review ----------
V["r-amc26"] = setL("2026-amc-8-20", {"A": 3, "B": 7, "C": 10, "D": 13, "E": 16},
                    sum(1 for n in range(9) for t in itertools.product((1, 3), repeat=n) if sum(t) == 8))
V["r-aime14"] = ikey("2014-aime-ii-9", sum(1 for s in itertools.product((0, 1), repeat=10)
                     if any(all(s[(i + j) % 10] for j in range(3)) for i in range(10))))
def hmmt15():
    out = 0
    for f in itertools.product("GB", repeat=22):
        if not any(f[y] == "G" and f[(y + 2) % 22] == "G" for y in range(22)): out += 1
    return out
# 2^22 = 4.2 million functions: count by splitting the period into its two residue classes mod 2 (listing 2^11 each)
ring11 = sum(1 for f in itertools.product("GB", repeat=11) if not any(f[y] == "G" and f[(y + 1) % 11] == "G" for y in range(11)))
V["ch-hmmt15"] = ikey("2015-hmmt-february-combinatorics-6", ring11 ** 2)
V["r-ternary"] = sum(1 for w in words("012", 6) if "00" not in w and sum(map(int, w)) % 3 == 0)
V["r-grid"] = sum(1 for w in lattice_words(5, 5) if "RRR" not in w and "UUU" not in w)
V["r-pair"] = sum(1 for w in words("01", 10) if not any(w[i] == "1" and (i == 0 or w[i - 1] == "0") and (i == 9 or w[i + 1] == "0") for i in range(10)))
V["r-pumac09"] = ikey("2009-pumac-division-a-combinatorics-3", sum(1 for w in words("01", 10) if w.count("1") % 2 == 0 and "00" not in w))
def embeddings(pat, text):
    return sum(1 for idx in itertools.combinations(range(len(text)), len(pat)) if all(text[i] == c for i, c in zip(idx, pat)))
V["r-chmmc18"] = ikey("2018-chmmc-individual-9", embeddings("01101", "01" * 8))
ring8 = sum(1 for s in itertools.product((0, 1), repeat=8) if not any(s[i] and s[(i + 1) % 8] for i in range(8)))
V["r-amc15"] = setL("2015-amc-10a-22", {"A": Fr(47, 256), "B": Fr(3, 16), "C": Fr(49, 256), "D": Fr(25, 128), "E": Fr(51, 256)}, Fr(ring8, 256))
def strand_ok(w): return not any({w[i], w[i + 1]} in ({"H", "M"}, {"N", "T"}) for i in range(4))
strands = [w for w in words("HMNT", 5) if strand_ok(w)]
V["r-hmmt17"] = ikey("2017-hmmt-november-theme-6", sum(1 for a in strands for b in strands if all(x != y for x, y in zip(a, b))))
V["r-pumac18"] = ikey("2018-pumac-division-a-combinatorics-1", sum(1 for w in itertools.product(range(5), repeat=5) if not any(w[i] == w[i + 1] == w[i + 2] for i in range(3))))

if "--print" in sys.argv:
    for k, v in V.items(): print(k, v)
V = {k: (v if isinstance(v, str) or isinstance(v, sp.Basic) else sp.nsimplify(v)) for k, v in V.items()}

# ---------------- added 2026-12-26: more practice for thin sections ----------------
def _add(rows, cols):   # fill the first free cell with a small or a large square
    def go(g):
        for c in range(cols):
            for r in range(rows):
                if not g >> (c * rows + r) & 1:
                    i = c * rows + r; n = go(g | 1 << i)
                    if c + 1 < cols and r + 1 < rows:
                        m = 1 << i | 1 << i + 1 | 1 << i + rows | 1 << i + rows + 1
                        if not g & m: n += go(g | m)
                    return n
        return 1
    return go(0)
V["p-own-big"] = _add(4, 5)

finish("combinatorics-2/C2.6", V, LETTER)
