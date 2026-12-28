#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.6 (States and Transitions): two state graphs and the three ways a 3-row
domino tiling can start. Each figure asserts the transitions or the count it shows.
Output: js/data/curriculum/combinatorics-2/c2.06-figures.js.

usage: python3 tools/curriculum/figures/c2_06.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.6"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.06-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
R = 0.42   # radius of a state's circle

def node(f, p, text):
    f.circle(p, R)
    size = POINT_SIZE if len(text) == 1 else POINT_SIZE - 4
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size)
def edge(f, a, b, bend=0.0):
    """An arrow between two state circles, shifted sideways by `bend` (for a pair of opposite arrows)."""
    u = unit(sub(b, a)); off = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, R + 0.06)), off), add(sub(b, mul(u, R + 0.06)), off), "key", head=9)
def label(f, p, text):
    x, y = f.X(p); f.free(x, y + 5, text, size=15)
def arc(f, c, r, a0, a1, n=40):
    """An arc of the circle (c, r) from angle a0 to a1 (degrees) with an arrowhead at a1."""
    pts = [add(c, mul(deg(a0 + (a1 - a0) * k / n), r)) for k in range(n + 1)]
    f.curve(pts, "key")
    f.arrow(pts[-3], pts[-1], "key", head=9)

# --- mail: the states of 2001 AIME I 14 ------------------------------------------------------------------
# A pattern is a word in M (mail) and E (empty): no MM, no EEE. The state is how the word ends.
def state(w):
    if w.endswith("M"): return "M"
    return "EE" if w.endswith("EE") else "E"
arrows = set()
for n in range(1, 7):
    for w in map("".join, itertools.product("ME", repeat=n)):
        if "MM" in w or "EEE" in w: continue
        for c in "ME":
            if "MM" not in w + c and "EEE" not in w + c: arrows.add((state(w), state(w + c)))
assert arrows == {("M", "E"), ("E", "M"), ("E", "EE"), ("EE", "M")}
pos = {"M": (0.0, 1.5), "E": (-1.3, 0.0), "EE": (1.3, 0.0)}
f = Fig("mail", "Three circles labeled M, E and EE. Arrows go from M to E and from E back to M, from E to EE, and from EE to M",
        "The state graph for the mail carrier: a pattern ends in $M$ (mail), in exactly one empty house $E$, or in two empty houses $EE$. Each arrow adds one house.",
        (-2.0, 2.0, -0.6, 2.05), width=300)
for s, p in pos.items(): node(f, p, s)
edge(f, pos["M"], pos["E"], 0.1); edge(f, pos["E"], pos["M"], 0.1)
edge(f, pos["E"], pos["EE"]); edge(f, pos["EE"], pos["M"])
keep(f)

# --- hth: the pattern graph for avoiding HTH -------------------------------------------------------------
W = "HTH"
def st(s):
    return max((k for k in range(len(W)) if s.endswith(W[:k])), default=0)
trans = {}
for n in range(0, 7):
    for s in map("".join, itertools.product("HT", repeat=n)):
        if W in s: continue
        for c in "HT":
            trans.setdefault((st(s), c), set()).add(None if W in s + c else st(s + c))
assert {k: v for k, v in trans.items()} == {(0, "H"): {1}, (0, "T"): {0}, (1, "H"): {1}, (1, "T"): {2}, (2, "T"): {0}, (2, "H"): {None}}
P = [(0.0, 0.0), (2.0, 0.0), (4.0, 0.0)]
f = Fig("hth", "Three circles in a row labeled empty set, H and HT. An arrow labeled H goes from the empty state to H, and one labeled T from H to HT. A loop labeled T sits on the empty state and a loop labeled H on the state H. A curved arrow labeled T runs below from HT back to the empty state. There is no arrow for H out of HT",
        "Strings avoiding $HTH$: the state is the longest end of the string that begins $HTH$. From $HT$ the letter $H$ would finish the pattern, so it has no arrow.",
        (-0.9, 4.9, -1.75, 1.35), width=380)
for p, t in zip(P, ("∅", "H", "HT")): node(f, p, t)
edge(f, P[0], P[1]); label(f, (1.0, 0.17), "H")
edge(f, P[1], P[2]); label(f, (3.0, 0.17), "T")
for p, t in ((P[0], "T"), (P[1], "H")):
    arc(f, add(p, (0, R + 0.24)), 0.3, -40, 220)
    label(f, add(p, (0, R + 0.78)), t)
# HT -> empty, below: an arc of a large circle through the two lower points
c, r = (2.0, 1.9), math.hypot(1.85, 1.9 + 0.3)
a0 = math.degrees(math.atan2(-0.3 - 1.9, 1.85)); a1 = math.degrees(math.atan2(-0.3 - 1.9, -1.85))
arc(f, c, r, a0, a1 - 360 if a1 > a0 else a1)
label(f, (2.0, -1.22), "T")
keep(f)

# --- start3: how a 3-row domino tiling can begin -----------------------------------------------------------
def rect(f, x0, y0, x1, y1, role="given", fill=None):
    if fill: f.poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], fill)
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
# The left column of a 3 x n board: count the ways its three cells can be covered (cells are (row, col), row 0 at top).
starts = []
cells = [(0, 0), (1, 0), (2, 0)]
for choice in itertools.product(("v", "h"), repeat=3):
    used, ok, tiles = set(), True, []
    for r in range(3):
        if (r, 0) in used: continue
        kind = choice[r]
        if kind == "h": tiles.append(((r, 0), (r, 1))); used |= {(r, 0), (r, 1)}
        elif r + 1 < 3 and (r + 1, 0) not in used: tiles.append(((r, 0), (r + 1, 0))); used |= {(r, 0), (r + 1, 0)}
        else: ok = False
    if ok and tuple(tiles) not in starts: starts.append(tuple(tiles))
assert len(starts) == 3
f = Fig("start3", "Three 3 by 4 boards. In the first, three horizontal dominoes fill the first two columns. In the second, a vertical domino covers the top two cells of the first column and a horizontal domino covers its bottom cell and the cell beside it. The third is the second turned upside down",
        "The left column of a $3\\times n$ board: three horizontal dominoes leave a $3\\times(n-2)$ board; otherwise one horizontal domino sticks into column $2$ at the top or the bottom, and what is left is a $3\\times(n-1)$ board with a corner cell missing.",
        (-0.3, 14.3, -1.3, 3.3), width=560)
def draw(ox, tiles):
    for c in range(5): f.seg((ox + c, 0), (ox + c, 3), "aux")
    for r in range(4): f.seg((ox, r), (ox + 4, r), "aux")
    rect(f, ox, 0, ox + 4, 3)
    for k, ((r0, c0), (r1, c1)) in enumerate(tiles):
        y0, y1 = 3 - max(r0, r1) - 1, 3 - min(r0, r1)
        rect(f, ox + c0, y0, ox + c1 + 1, y1, "key" if k % 2 == 0 else "key2", "ff" if k % 2 == 0 else "ff2")
order = sorted(starts, key=lambda t: -sum(1 for a, b in t if a[1] != b[1]))
for ox, tiles in zip((0, 5, 10), (order[0], [s for s in order[1:] if s[0][0] == (0, 0) and s[0][1] == (1, 0)][0],
                                  [s for s in order[1:] if s[-1][0] == (1, 0) and s[-1][1] == (2, 0)][0])):
    draw(ox, tiles)
for ox, t in ((0, "3 × (n − 2)"), (5, "corner missing"), (10, "corner missing")):
    x, y = f.X((ox + 2, -0.8)); f.free(x, y, t)
keep(f)

# ---- Added in the diagram pass (2026-12-13): the remaining visual problems of C2.6 ----
from fractions import Fraction as Fr
def text_at(f, p, text, size=18, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def cross(f, p, h=0.11, role="key2"):
    f.seg((p[0] - h, p[1] - h), (p[0] + h, p[1] + h), role); f.seg((p[0] - h, p[1] + h), (p[0] + h, p[1] - h), role)
def piece(f, cells, ox, oy, role, fill):
    """A polyomino given by cells (col, row from the bottom), shifted by (ox, oy): filled, with its outline only."""
    cs = set(cells)
    for (c, r) in cs: f.poly([(ox + c, oy + r), (ox + c + 1, oy + r), (ox + c + 1, oy + r + 1), (ox + c, oy + r + 1)], fill)
    for (c, r) in cs:
        for (dc, dr), a, b in (((0, -1), (0, 0), (1, 0)), ((1, 0), (1, 0), (1, 1)), ((0, 1), (1, 1), (0, 1)), ((-1, 0), (0, 1), (0, 0))):
            if (c + dc, r + dr) not in cs: f.seg((ox + c + a[0], oy + r + a[1]), (ox + c + b[0], oy + r + b[1]), role)
def board(f, ox, oy, cols, rows):
    for c in range(cols + 1): f.seg((ox + c, oy), (ox + c, oy + rows), "aux")
    for r in range(rows + 1): f.seg((ox, oy + r), (ox + cols, oy + r), "aux")
    rect(f, ox, oy, ox + cols, oy + rows)
def orients(shape):
    out = set()
    for k in range(4):
        for fl in (False, True):
            pts = [(x, -y) if fl else (x, y) for x, y in shape]
            for _ in range(k): pts = [(-y, x) for x, y in pts]
            mx, my = min(x for x, _ in pts), min(y for _, y in pts)
            out.add(frozenset((x - mx, y - my) for x, y in pts))
    return out
def tilings(cells, shapes):
    """Exact covers of the cell set by translated copies of the shapes (each a set of orientations)."""
    cells = frozenset(cells); forms = set().union(*[orients(sh) for sh in shapes]); memo = {}
    def go(left):
        if not left: return 1
        if left in memo: return memo[left]
        c0 = min(left); t = 0
        for fm in forms:
            for ax, ay in fm:
                pl = frozenset((c0[0] + x - ax, c0[1] + y - ay) for x, y in fm)
                if pl <= left: t += go(left - pl)
        memo[left] = t; return t
    return go(cells)
DOM, LTRI = [(0, 0), (1, 0)], [(0, 0), (1, 0), (0, 1)]

# teleport (2018 CMIMC Combinatorics 3): two copies of the grid, joined by the first use of a device.
def tele():
    from functools import lru_cache
    @lru_cache(None)
    def go(x, y, used):
        if (x, y) == (5, 5): return 1
        t = 0
        for q in ((x + 1, y), (x, y + 1)):
            if q[0] > 5 or q[1] > 5: continue
            if not used and q in ((2, 2), (3, 3)): t += go(*((3, 3) if q == (2, 2) else (2, 2)), True)
            else: t += go(*q, used)
        return t
    return go(0, 0, False)
assert tele() == 280
f = Fig("teleport", "Two copies of the 5 by 5 lattice grid side by side, the left one marked unused and the right one used. In the unused copy the points (2, 2) and (3, 3) are crossed out. Arrows run from (2, 2) in the unused copy to (3, 3) in the used copy, and from (3, 3) in the unused copy to (2, 2) in the used copy",
        "Two copies of the grid. Michelle starts in the unused copy, where the device points are crossed out: stepping onto one moves her (arrows) to the other device's point in the used copy, where the grid is ordinary.",
        (-0.6, 12.6, -1.6, 7.8), width=460)
for ox in (0, 7):
    for i in range(6): f.seg((ox + i, 0), (ox + i, 5), "aux")
    for j in range(6): f.seg((ox, j), (ox + 5, j), "aux")
for p_ in ((2, 2), (3, 3)): cross(f, p_)
f.dot((0, 0)); f.dot((12, 5)); f.dot((9, 2), r=5); f.dot((10, 3), r=5)
for a, b, h, role in (((2, 2), (10, 3), 1.6, "key"), ((3, 3), (9, 2), 3.3, "key2")):
    mid = (lerp(a, b, 0.5)[0], max(a[1], b[1]) + h)
    pts = [add(add(mul(a, (1 - t) ** 2), mul(mid, 2 * t * (1 - t))), mul(b, t * t)) for t in [k / 60 for k in range(3, 57)]]
    f.curve(pts, role); f.arrow(pts[-3], pts[-1], role, head=9)
for ox, t in ((2.5, "unused"), (9.5, "used")):
    x, y = f.X((ox, -0.85)); f.free(x, y, t, size=18)
keep(f)

# hexagon (2017 CMIMC Combinatorics 3): vertices labeled by their distance from the start.
H6 = [deg(90 - 60 * k) for k in range(6)]
H6 = [mul(p_, 1.6) for p_ in H6]
dist6 = [min(k, 6 - k) for k in range(6)]
assert dist6 == [0, 1, 2, 3, 2, 1]
d0, d1, d2, d3 = 1, 0, 0, 0
for _ in range(10): d0, d1, d2, d3 = d1, 2 * d0 + d2, d1 + 2 * d3, d2
assert d0 == 342
f = Fig("hexagon", "A regular hexagon. The start, at the top, is a large dot labeled 0; going around in either direction the vertices are labeled 1, 2 and then 3 at the bottom vertex",
        "Each vertex labeled with its distance from the start (large dot). Vertices with the same label send the same numbers of edges into each group.",
        (-2.6, 2.6, -2.6, 2.6), width=240)
for k in range(6): f.seg(H6[k], H6[(k + 1) % 6], "key")
for k in range(6):
    f.dot(H6[k], r=6 if k == 0 else 3.4)
    text_at(f, mul(H6[k], 1.36), str(dist6[k]), size=20)
keep(f)

# profiles (our Example): the five ways to fill a column with an empty profile, and the profile each leaves.
def fills(covered):
    """Ways to finish a column of 2 cells whose covered cells are given; returns the next profiles."""
    free = [c for c in (0, 1) if c not in covered]; out = []
    def go(i, used, nxt):
        if i == len(free): out.append(frozenset(nxt)); return
        c = free[i]
        if c in used: go(i + 1, used, nxt); return
        go(i + 1, used | {c}, nxt)                    # a square
        go(i + 1, used | {c}, nxt | {c})              # a horizontal domino sticking out
        if c == 0 and 1 in free and 1 not in used: go(i + 1, used | {0, 1}, nxt)  # a vertical domino
    go(0, frozenset(), frozenset()); return out
kind = lambda pr: "e" if not pr else ("f" if len(pr) == 2 else "o")
from collections import Counter
assert Counter(map(kind, fills(set()))) == {"e": 2, "o": 2, "f": 1}
assert Counter(map(kind, fills({0}))) == {"e": 1, "o": 1} and Counter(map(kind, fills({0, 1}))) == {"e": 1}
e, o, f_ = 1, 0, 0
for _ in range(4): e, o, f_ = 2 * e + o + f_, 2 * e + o, e
assert e == 71
f = Fig("profiles", "Five 2 by 2 blocks, each showing how the first column is filled and what sticks into the second. First, a vertical domino; second, two squares; both leave the empty profile e. Third, a square on top and a horizontal domino below; fourth, a horizontal domino on top and a square below; both leave profile o. Fifth, two horizontal dominoes, leaving the full profile f",
        "From an empty profile, the five ways to fill a column, and the profile each leaves in the next column: $e$ (empty), $o$ (one cell covered) or $f$ (full).",
        (-0.3, 13.3, -1.3, 2.3), width=460)
starts = [[("V", (0, 0))], [("S", (0, 0)), ("S", (0, 1))], [("S", (0, 1)), ("H", (0, 0))], [("H", (0, 1)), ("S", (0, 0))], [("H", (0, 1)), ("H", (0, 0))]]
shp = {"S": [(0, 0)], "H": [(0, 0), (1, 0)], "V": [(0, 0), (0, 1)]}
for k, st_ in enumerate(starts):
    ox = 2.8 * k
    board(f, ox, 0, 2, 2)
    for kk, (t, (c, r)) in enumerate(st_):
        piece(f, [(c + a, r + b) for a, b in shp[t]], ox, 0, "key" if t != "S" else "key2", "ff" if t != "S" else "ff2")
    nxt = frozenset(r for t, (c, r) in st_ if t == "H")
    text_at(f, (ox + 1, -0.7), kind(nxt), size=20, italic=True)
keep(f)

# ltri (our problem): the four ways the first column of a 2 x n board can be covered.
assert tilings([(c, r) for c in range(6) for r in range(2)], [DOM, LTRI]) == 53
f = Fig("ltri", "Four 2 by 4 boards. In the first a vertical domino covers the first column; in the second two horizontal dominoes cover the first two columns; in the third an L-tromino covers the first column and the top cell of the second; in the fourth an L-tromino covers the first column and the bottom cell of the second",
        "How the first column of a $2\\times n$ board can be covered: a vertical domino, two horizontal dominoes, or an L-tromino reaching into column $2$ at the top or at the bottom, which leaves a board with a corner missing.",
        (-0.3, 18.3, -0.3, 2.3), width=460)
fstarts = [[[(0, 0), (0, 1)]], [[(0, 1), (1, 1)], [(0, 0), (1, 0)]], [[(0, 0), (0, 1), (1, 1)]], [[(0, 0), (0, 1), (1, 0)]]]
for k, ps in enumerate(fstarts):
    ox = 4.7 * k; board(f, ox, 0, 4, 2)
    for j, pc in enumerate(ps): piece(f, pc, ox, 0, "key" if len(pc) == 2 else "key2", "ff" if len(pc) == 2 else "ff2")
keep(f)

# hole (our problem): the forced dominoes on the 3 x 5 board with a hole.
cells = {(c, r) for c in range(5) for r in range(3)} - {(1, 1)}       # r = 0 bottom, 2 top
assert tilings(cells, [DOM]) == 8
forced = [[(0, 2), (0, 1)], [(0, 0), (1, 0)], [(1, 2), (2, 2)]]
rest = cells - {c for d in forced for c in d}
assert tilings(rest, [DOM]) == 4 and rest == {(2, 0), (2, 1)} | {(c, r) for c in (3, 4) for r in range(3)}
f = Fig("hole", "A 3 by 5 board with the middle cell of the second column removed and crossed out. Three dominoes are drawn: a vertical one covering the top and middle cells of the first column, a horizontal one covering the bottom cells of the first two columns, and a horizontal one covering the top cells of the second and third columns. The rest of the board, columns 3 to 5 without the top cell of column 3, is outlined",
        "The top case: the hole (crossed out) forces three dominoes, and what is left is a $3\\times3$ board with a corner missing (outlined).",
        (-0.3, 5.3, -0.3, 3.3), width=280)
board(f, 0, 0, 5, 3)
cross(f, (1.5, 1.5), h=0.25, role="given")
for d in forced: piece(f, d, 0, 0, "key2", "ff2")
piece(f, rest, 0, 0, "key", "ff")
keep(f)

# tri-grid (2021 Fall AMC 12B 17): the hexagon of neighbors; the moves from a neighbor.
nb6 = [deg(60 * k) for k in range(6)]
N0 = nb6[0]
outs = [add(N0, d) for d in nb6]
stay = [q for q in outs if norm(q) < 1e-9 or any(dist(q, w) < 1e-9 for w in nb6)]
leave = [q for q in outs if q not in stay]
assert len(stay) == 3 and len(leave) == 3
o_, n_ = 1, 0
for _ in range(5): o_, n_ = n_, 6 * o_ + 2 * n_
assert o_ + n_ == 936 and Fr(936, 6 ** 5) == Fr(13, 108)
f = Fig("tri-grid", "Part of a grid of equilateral triangles around the start O. Its six neighbors form a regular hexagon, drawn heavy. From the neighbor N to the right of O, three arrows stay in the region: to O and to the two neighbors next to N. Three more arrows, in the second color, leave the region",
        "The start $O$ and its six neighbors (heavy hexagon). From a neighbor $N$, $1$ move returns to $O$, $2$ stay on the hexagon and $3$ (orange) leave the region.",
        (-2.4, 2.6, -2.2, 2.2), width=400)
lat = [add(mul(deg(0), i), mul(deg(60), j)) for i in range(-4, 5) for j in range(-4, 5)]
lat = [q for q in lat if norm(q) < 2.05]
for q in lat:
    for d in (deg(0), deg(60), deg(120)):
        r_ = add(q, d)
        if any(dist(r_, w) < 1e-9 for w in lat): f.seg(q, r_, "aux")
for k in range(6): f.seg(nb6[k], nb6[(k + 1) % 6], "key")
for q in stay + leave:
    u = unit(sub(q, N0)); f.arrow(add(N0, mul(u, 0.12)), sub(q, mul(u, 0.16)), "key" if q in stay else "key2", head=8)
f.point((0, 0), "O", at=150); f.point(N0, "N", at=-30)
keep(f)

# bulbs (2018 CMIMC Combinatorics 7): the ring cut between bulbs 9 and 1.
def ring_ok(bits, k):            # bits[i] = 1 for on; no k consecutive offs around the ring
    m = len(bits)
    return not any(all(bits[(i + j) % m] == 0 for j in range(k)) for i in range(m))
import itertools as it
assert sum(ring_ok(b, 4) for b in it.product((0, 1), repeat=9)) == 367
assert 1024 - sum(ring_ok(b, 3) for b in it.product((0, 1), repeat=10)) == 581   # 2014 AIME II 9, the same cut (0 = chosen chair)
ex = [0, 1, 0, 0, 1, 0, 1, 0, 0]          # bulbs 1..9
assert ring_ok(ex, 4) and (ex[0], ex[7], ex[8]) == (0, 0, 0) and ex[1] == ex[6] == 1
f = Fig("bulbs", "Nine bulbs in a circle numbered 1 to 9; bulbs 2, 5 and 7 are on (filled) and the others are off (hollow). A dashed line cuts the circle between bulbs 9 and 1. The off bulbs at the two ends of the cut row, 8, 9 and 1, are consecutive around the ring",
        "Cutting the ring between bulbs $9$ and $1$. Filled: on; hollow: off. The off bulbs at the ends of the row ($8$, $9$ and $1$ here) are consecutive around the ring, so there are at most $3$ of them.",
        (-2.4, 2.4, -2.4, 2.4), width=240)
pos9 = [mul(deg(90 - 40 * k - 20), 1.5) for k in range(9)]
for k in range(9):
    if ex[k]: f.dot(pos9[k], r=7)
    else: f.circle(pos9[k], 0.14, "given")
    text_at(f, mul(pos9[k], 1.33), str(k + 1), size=17)
f.seg((0, 0.35), (0, 2.3), "aux")
keep(f)
# chairs10 (2014 AIME II 9): the ring of ten chairs cut between chairs 10 and 1.
ch10 = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1]     # chairs 1..10; 1 = chosen
assert ring_ok([1 - b for b in ch10], 3) and (ch10[9], ch10[0], ch10[1], ch10[8]) == (1, 1, 0, 0)
W3 = [sum(all(w[i:i + 3] != (1, 1, 1) for i in range(n_ - 2)) for w in it.product((0, 1), repeat=n_)) for n_ in range(9)]
assert W3 == [1, 2, 4, 7, 13, 24, 44, 81, 149] and sum((s_ + 1) * W3[8 - s_] for s_ in range(3)) == 443
f = Fig("chairs10", "Ten chairs in a circle numbered 1 to 10; chairs 1, 4, 5, 7 and 10 are chosen (filled) and the others are not (hollow). A dashed line cuts the circle between chairs 10 and 1. The chosen chairs 10 and 1 at the two ends of the cut row are next to each other around the ring",
        "Cutting the ring between chairs $10$ and $1$. Filled: chosen. Here chairs $1$ and $10$, at the two ends of the row, are chosen, so $s=2$, and chairs $2$ and $9$ are not.",
        (-2.4, 2.4, -2.4, 2.4), width=240)
pos10 = [mul(deg(90 - 36 * k - 18), 1.5) for k in range(10)]
for k in range(10):
    if ch10[k]: f.dot(pos10[k], r=7)
    else: f.circle(pos10[k], 0.14, "given")
    text_at(f, mul(pos10[k], 1.33), str(k + 1), size=17)
f.seg((0, 0.35), (0, 2.3), "aux")
keep(f)

# heptagon (2018 AIME I 14): the path P4 P5 S P1 P2 P3 and the two jumps into E.
names7 = ["S", "P₁", "P₂", "P₃", "E", "P₄", "P₅"]
pos7 = {n_: mul(deg(90 - 360 / 7 * k), 1.6) for k, n_ in enumerate(names7)}
line6 = ["P₄", "P₅", "S", "P₁", "P₂", "P₃"]
cnt = {v: 0 for v in range(1, 7)}; cnt[3] = 1; total = 0
for k in range(1, 13):
    total += cnt[1] + cnt[6]
    cnt = {v: cnt.get(v - 1, 0) + cnt.get(v + 1, 0) for v in range(1, 7)}
assert total == 351
f = Fig("heptagon", "A heptagon with vertices S, P1, P2, P3, E, P4, P5 in order. The six edges of the path P4, P5, S, P1, P2, P3 are heavy. Arrows in the second color run from P3 and from P4 into E",
        "Without $E$ the heptagon is a path of six vertices (heavy). The frog can enter $E$ only from the two ends of the path, $P_3$ and $P_4$ (arrows).",
        (-2.4, 2.4, -2.4, 2.4), width=270)
for a, b in zip(line6, line6[1:]): f.seg(pos7[a], pos7[b], "key")
for a in ("P₃", "P₄"):
    u = unit(sub(pos7["E"], pos7[a])); f.arrow(add(pos7[a], mul(u, 0.1)), sub(pos7["E"], mul(u, 0.12)), "key2", head=9)
for n_, p_ in pos7.items(): f.point(p_, n_, toward=(0, 0))
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
def tilings(w, h, tiles):
    out = []
    def go(done, used):
        fr = [(x, y) for x in range(w) for y in range(h) if (x, y) not in used]
        if not fr: out.append(tuple(done)); return
        x, y = fr[0]
        for a, b in tiles:
            c = {(x + i, y + j) for i in range(a) for j in range(b)}
            if x + a <= w and y + b <= h and not c & used: go(done + [(x, y, a, b)], used | c)
    go([], set()); return out
from itertools import product, combinations
W5 = [w for w in ("".join("N" * n[i] + "E" * (i < 4) for i in range(5)) for n in product((0, 1), repeat=5)) if w.count("N") == 4]; assert len(W5) == 5
keep(board("open-uu", "The five paths from (0,0) to (4,4) that never go up twice in a row", "The five paths.", *[dict(w=4, h=4, grid="aux", lines=[(way((0, 0), w), "key")]) for w in W5], k=22, cols=3))
T = tilings(2, 3, [(1, 2), (2, 1)]); assert len(T) == 3
keep(board("c-profile", "The three tilings of a board with three rows and two columns", "The three tilings.", *[dict(w=2, h=3, grid="", dom=t) for t in T], k=36))
B = {(0, 0): 1}
for x in range(5):
    for y in range(x + 1):
        if (x, y) != (0, 0): B[x, y] = (B[x - 1, y] if y <= x - 1 else 0) + (B[x, y - 1] if y else 0)
assert B[4, 4] == 14
keep(board("c-diag", "The grid from (0,0) to (4,4) with its diagonal; the crossings on and below the diagonal carry the numbers of paths, 14 at (4,4)", "The number of allowed paths to each crossing on or below $y=x$.", dict(w=4, h=4, num=B, numat=(.17, -.16), dots={p: None for p in B}, lines=[([(0, 0), (4, 4)], "key")]), k=54))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_06.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
