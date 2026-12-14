#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.10 (Expectations, Indicators and Random Processes): the fair walk on 0 to 5 with
its absorption probabilities, the state graph for waiting for HH, and the merged states of the 3 by 3 grid walk. Each figure asserts what it shows.
Output: js/data/curriculum/combinatorics-2/c2.10-figures.js.

usage: python3 tools/curriculum/figures/c2_10.py [--check]
"""
import itertools, json, math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.10"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.10-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
R = 0.42   # radius of a state's circle

def node(f, p, text, terminal=False):
    f.circle(p, R)
    if terminal: f.circle(p, R - 0.09)
    size = POINT_SIZE if len(text) == 1 else POINT_SIZE - 4
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size)
def edge(f, a, b, bend=0.0):
    u = unit(sub(b, a)); off = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, R + 0.06)), off), add(sub(b, mul(u, R + 0.06)), off), "key", head=9)
def label(f, p, text, size=15):
    x, y = f.X(p); f.free(x, y + 5, text, size=size)
def arc(f, c, r, a0, a1, n=40):
    pts = [add(c, mul(deg(a0 + (a1 - a0) * k / n), r)) for k in range(n + 1)]
    f.curve(pts, "key")
    f.arrow(pts[-3], pts[-1], "key", head=9)

# --- ruin: the fair walk on 0..5 ---------------------------------------------------------------------------
N = 5
# absorption probabilities by following the walk step by step (exact distribution, many steps)
dist = {2: Fr(1)}; top = {k: None for k in range(N + 1)}
def absorb(start, steps=400):
    d = {start: Fr(1)}; hit = Fr(0)
    for _ in range(steps):
        nd = {}
        for k, p in d.items():
            for j in (k - 1, k + 1):
                if j == N: hit += p / 2
                elif j > 0: nd[j] = nd.get(j, 0) + p / 2
        d = nd
    return hit, sum(d.values())
for k in range(1, N):
    hit, left = absorb(k); assert abs(hit - Fr(k, N)) <= left + Fr(1, 10**12)
probs = ["0", "1/5", "2/5", "3/5", "4/5", "1"]
f = Fig("ruin", "Six circles in a row labeled 0 to 5; the circles 0 and 5 are drawn double. Between each pair of neighboring circles there are two arrows, one each way, and every arrow out of 1, 2, 3 or 4 is labeled one half. Under the circles are the numbers 0, 1/5, 2/5, 3/5, 4/5 and 1",
        "The fair walk on $0$ to $5$. From each inner state it steps up or down with probability $\\frac12$; $0$ and $5$ end the walk. Under each state is the probability $\\frac k5$ of ending at $5$.",
        (-0.7, 10.7, -1.45, 1.0), width=560)
P = [(2.0 * k, 0.0) for k in range(N + 1)]
for k, p in enumerate(P): node(f, p, str(k), terminal=k in (0, N))
for k in range(N):
    if k > 0: edge(f, P[k], P[k + 1], 0.13); label(f, (2 * k + 1.0, 0.33), "½", 14)
    if k + 1 < N: edge(f, P[k + 1], P[k], 0.13); label(f, (2 * k + 1.0, -0.5), "½", 14)
for k, p in enumerate(P): label(f, (p[0], -1.12), probs[k], 14)
keep(f)

# --- hh: waiting for HH ------------------------------------------------------------------------------------
W = "HH"
def st(s): return max(k for k in range(len(W)) if s.endswith(W[:k]))
trans = {}
for n in range(0, 7):
    for s in map("".join, itertools.product("HT", repeat=n)):
        if W in s: continue
        for c in "HT": trans.setdefault((st(s), c), set()).add("end" if W in s + c else st(s + c))
assert trans == {(0, "H"): {1}, (0, "T"): {0}, (1, "H"): {"end"}, (1, "T"): {0}}
P = [(0.0, 0.0), (2.0, 0.0), (4.0, 0.0)]
f = Fig("hh", "Three circles in a row labeled empty set, H and HH; the circle HH is drawn double. An arrow labeled H goes from the empty state to H, and another labeled H from H to HH. A loop labeled T sits on the empty state. A curved arrow labeled T runs below from H back to the empty state",
        "Waiting for $HH$: the state is the longest end of the tosses so far that begins $HH$. Each arrow is one toss, with probability $\\frac12$; a tail always returns to $\\varnothing$.",
        (-0.9, 4.9, -1.45, 1.35), width=380)
for p, t, term in zip(P, ("∅", "H", "HH"), (False, False, True)): node(f, p, t, term)
edge(f, P[0], P[1]); label(f, (1.0, 0.17), "H")
edge(f, P[1], P[2]); label(f, (3.0, 0.17), "H")
arc(f, add(P[0], (0, R + 0.24)), 0.3, -40, 220); label(f, add(P[0], (0, R + 0.78)), "T")
c, r = (1.0, 1.2), math.hypot(0.9, 1.2 + 0.3)
a0 = math.degrees(math.atan2(-0.3 - 1.2, 0.9)); a1 = math.degrees(math.atan2(-0.3 - 1.2, -0.9))
arc(f, c, r, a0, a1)
label(f, (1.0, -0.98), "T")
keep(f)

# --- grid-states (2012 SMT General 18): the 3 by 3 grid merged into the states C, E and the center O -------------
cells = [(i, j) for i in range(3) for j in range(3)]
kind = lambda c: "O" if c == (1, 1) else ("C" if c[0] != 1 and c[1] != 1 else "E")
nbrs = lambda c: [d for d in cells if abs(d[0] - c[0]) + abs(d[1] - c[1]) == 1]
step = {}
for c in cells:
    if kind(c) == "O": continue
    t = {}
    for d in nbrs(c): t[kind(d)] = t.get(kind(d), 0) + Fr(1, len(nbrs(c)))
    assert step.setdefault(kind(c), t) == t      # every square of a kind moves the same way: the merge is exact
assert step == {"C": {"E": Fr(1)}, "E": {"C": Fr(2, 3), "O": Fr(1, 3)}}
mC = Fr(2) / (1 - Fr(2, 3)); mE = mC - 1       # m_C = 1 + m_E and m_E = 1 + (2/3) m_C
assert mC == 6 and mE == 1 + Fr(2, 3) * mC
f = Fig("grid-states", "Left: a 3 by 3 grid whose four corner squares are labeled C, four edge squares E and center square O. Right: three circles C, E and O, with O drawn double. An arrow labeled 1 goes from C to E, an arrow labeled 2/3 from E back to C, and an arrow labeled 1/3 from E to O",
        "By symmetry every corner square behaves alike, and so does every edge square: the walk becomes three states. From a corner both moves lead to an edge square; from an edge square two of the three moves lead to a corner and one to the center $O$, where the walk stops.",
        (-0.3, 10.0, -0.4, 3.3), width=460)
for k in range(4):
    f.seg((k, 0), (k, 3)); f.seg((0, k), (3, k))
for c in cells:
    x, y = f.X((c[0] + 0.5, c[1] + 0.5)); f.free(x, y + 7, kind(c), size=20, italic=True)
D = {"C": (4.9, 1.5), "E": (7.1, 1.5), "O": (9.3, 1.5)}
for t, p in D.items(): node(f, p, t, terminal=(t == "O"))
edge(f, D["C"], D["E"], 0.16); label(f, (6.0, 1.93), "1")
edge(f, D["E"], D["C"], 0.16); label(f, (6.0, 0.86), "2/3")
edge(f, D["E"], D["O"]); label(f, (8.2, 1.77), "1/3")
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems of C2.10 ----
def txt(f, p, text, dx=0, dy=0, size=15, italic=False):
    x, y = f.X(p); f.free(x + dx, y + dy, text, size=size, italic=italic)
def hop(f, a, b, r=0.5, role="key"):
    """A jump along the number line from a to b, drawn as an arched arrow above it."""
    c = ((a + b) / 2, 0.0); r = abs(b - a) / 2
    a0, a1 = (180, 0) if a < b else (0, 180)
    pts = [add(c, mul(deg(a0 + (a1 - a0) * k / 40), r)) for k in range(4, 37)]
    f.curve(pts, role); f.arrow(pts[-3], pts[-1], role, head=8)
def small(f, p, text, r=0.3, size=18, terminal=False):
    f.circle(p, r)
    if terminal: f.circle(p, r - 0.07)
    x, y = f.X(p); f.free(x, y + size * 0.34, text, size=size)
def sq(f, x0, y0, x1, y1, role="given"):
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))): f.seg(a, b, role)
def cross(p1, p2, p3, p4):
    """The interior crossing point of segments p1p2 and p3p4, or None."""
    d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0])
    if abs(d) < 1e-12: return None
    t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d
    u = ((p3[0] - p1[0]) * (p2[1] - p1[1]) - (p3[1] - p1[1]) * (p2[0] - p1[0])) / d
    return lerp(p1, p2, t) if 1e-9 < t < 1 - 1e-9 and 1e-9 < u < 1 - 1e-9 else None

# disk-chords (2025 AIME I 13): two diameters and three chords; every crossing adds a region.
diam = [(deg(0), deg(180)), (deg(90), deg(270))]
chords = [(deg(25), deg(140)), (deg(115), deg(305)), (deg(200), deg(330))]
segs_ = diam + chords
X_ = {}
for i in range(len(segs_)):
    for j in range(i + 1, len(segs_)):
        q = cross(*segs_[i], *segs_[j])
        if q: X_[i, j] = q
cd = sum(1 for (i, j) in X_ if i < 2 <= j); cc = sum(1 for (i, j) in X_ if i >= 2)
assert (cd, cc) == (4, 2)
assert [sum(1 for (i, j) in X_ if i < 2 and j == k) for k in (2, 3, 4)] == [1, 2, 1]
# Euler: inside faces = E - V + 1 for the connected drawing with the circle
inner = {k: [q for (i, j), q in X_.items() if k in (i, j)] for k in range(5)}
V = 4 + 6 + len(X_)          # 4 diameter ends, 6 chord ends, the crossings (the center is one of them)
E = sum(len(inner[k]) + 1 for k in range(5)) + 10   # pieces of the five segments, and 10 arcs of the circle
assert (0, 0) in [tuple(round(c, 9) for c in q) for q in X_.values()]
assert E - V + 1 == 4 + 3 + cd + cc == 13
f = Fig("disk-chords", "A disk cut into quadrants by two perpendicular diameters, with three more chords. The first chord joins two adjacent quadrants and crosses one diameter; the second joins opposite quadrants and crosses both; the third joins adjacent quadrants and crosses one diameter. The first two chords cross each other, as do the second and third. Every crossing point is marked with a dot",
        "Two diameters and three of the chords. Each dot is a crossing: a chord joining adjacent quadrants crosses one diameter, a chord joining opposite quadrants crosses both, and two chords may cross each other. Each crossing adds one region.",
        (-1.3, 1.3, -1.3, 1.3), width=280)
f.circle((0, 0), 1)
for a, b in diam: f.seg(a, b)
for a, b in chords: f.seg(a, b, "key")
for (i, j), q in X_.items():
    if i >= 2 or j >= 2: f.dot(q, r=4.2)
keep(f)

# lily-pads (2014 AMC 10B 25): the jumps out of pads 1, 5 and 9.
f = Fig("lily-pads", "Eleven pads in a row, numbered 0 to 10, with 0 marked snake and 10 marked exit. Arched arrows show the jumps out of pad 1 (to 0 with probability 1/10, to 2 with probability 9/10), out of pad 5 (1/2 each way) and out of pad 9 (to 8 with probability 9/10, to 10 with probability 1/10)",
        "From pad $n$ the frog jumps left with probability $\\frac n{10}$ and right with probability $1-\\frac n{10}$. Pads $1$ and $9$ are mirror images, and pad $5$ is even.",
        (-0.8, 10.8, -1.5, 1.2), width=460)
f.seg((0, 0), (10, 0), "aux")
for k in range(11): f.dot((k, 0), r=5 if k in (0, 10) else 3.4); txt(f, (k, 0), str(k), 0, 22, 14)
txt(f, (0, 0), "snake", 0, 42, 14); txt(f, (10, 0), "exit", 0, 42, 14)
for n_, prs in ((1, ("1/10", "9/10")), (5, ("1/2", "1/2")), (9, ("9/10", "1/10"))):
    assert prs == tuple(str(Fr(x)) if Fr(x).denominator != 1 else "" for x in (Fr(n_, 10), 1 - Fr(n_, 10))) or n_ == 5
    hop(f, n_, n_ - 1); hop(f, n_, n_ + 1)
    txt(f, (n_ - 0.5, 0.5), prs[0], 0, -8, 13); txt(f, (n_ + 0.5, 0.5), prs[1], 0, -8, 13)
keep(f)

# win-by-two (2003 HMMT February Combinatorics 3): Daniel's lead.
D = [(2.0 * k, 0.0) for k in range(5)]
names = ["−2", "−1", "0", "1", "2"]
a0 = Fr(9, 13); a1 = Fr(6, 10) + Fr(4, 10) * a0; am = Fr(6, 10) * a0
assert a0 == Fr(6, 10) * a1 + Fr(4, 10) * am
f = Fig("win-by-two", "Five circles in a row labeled minus 2, minus 1, 0, 1 and 2, Daniel's lead; the end circles are drawn double, marked Scott wins and Daniel wins. Between neighboring inner states, arrows to the right are labeled 0.6 and arrows to the left 0.4",
        "Daniel's lead $d$. Each point moves it right with probability $0.6$ or left with probability $0.4$; the game ends at $\\pm2$.",
        (-0.8, 8.8, -1.6, 1.0), width=440)
for k, p_ in enumerate(D): node(f, p_, "", terminal=k in (0, 4)); x_, y_ = f.X(p_); f.free(x_, y_ + 5, names[k], size=15)
for k in range(4):
    if k > 0: edge(f, D[k], D[k + 1], 0.13); label(f, (2 * k + 1.0, 0.33), "0.6", 14)
    if k < 3: edge(f, D[k + 1], D[k], 0.13); label(f, (2 * k + 1.0, -0.5), "0.4", 14)
label(f, (0, -0.85), "Scott wins", 13); label(f, (8, -0.85), "Daniel wins", 13)
keep(f)

# frogs12 (2021 AIME I 12): the dodecagon, the frogs at A4, A8, A12, and the gaps.
f = Fig("frogs12", "A regular dodecagon with vertices A1 to A12 in order. Frogs, drawn as large dots, sit at A4, A8 and A12. Each of the three arcs between consecutive frogs spans four edges and is labeled 4",
        "The three frogs split the $12$-gon into three gaps, here $(4,4,4)$. Each minute every gap changes by $-2$, $0$ or $+2$; the frogs stop when a gap reaches $0$.",
        (-1.45, 1.45, -1.45, 1.45), width=280)
V12 = {k: deg(90 - 30 * k) for k in range(1, 13)}
for k in range(1, 13): f.seg(V12[k], V12[k % 12 + 1]); f.dot(V12[k], r=2.6)
for k in (4, 8, 12): f.dot(V12[k], r=7)
for k, at in ((4, 300), (8, 210), (12, 90)): f.tag(V12[k], "A" + "₀₁₂₃₄₅₆₇₈₉"[k // 10] * (k >= 10) + "₀₁₂₃₄₅₆₇₈₉"[k % 10], at=at)
for mid in (2, 6, 10): txt(f, mul(V12[mid], 0.68), "4", 0, 6, 16)
assert all((b - a) % 12 == 4 for a, b in ((4, 8), (8, 12), (12, 4)))
keep(f)

# particle (2017 AMC 12A 22): the nine inner points in three kinds, and the eight moves from a corner point K.
kind = lambda x, y: "O" if (x, y) == (0, 0) else ("K" if x and y else "E")
f = Fig("particle", "The square with corners (2, 2), (-2, 2), (-2, -2) and (2, -2), drawn heavy, with all 25 lattice points from -2 to 2 marked; the square's four corners are larger dots. Three inner points are drawn as circles: the origin O, the edge point E at (1, 0) and the corner point K at (1, 1). Eight short arrows lead from K to its eight neighbors",
        "The particle moves among the nine inner points until it reaches the square. By symmetry they are of three kinds: the origin $O$, edge points such as $E$, corner points such as $K$. The arrows are the eight moves from $K$: one reaches a corner of the square, four reach the inside of a side.",
        (-2.6, 2.6, -2.6, 2.6), width=300)
sq(f, -2, -2, 2, 2, "key")
for x in range(-2, 3):
    for y in range(-2, 3):
        if (x, y) not in ((0, 0), (1, 0), (1, 1)): f.dot((x, y), r=6 if abs(x) == abs(y) == 2 else 3.4)
nb = [(1 + dx, 1 + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1) if dx or dy]
assert sum(1 for q in nb if abs(q[0]) == abs(q[1]) == 2) == 1 and sum(1 for q in nb if max(map(abs, q)) == 2) == 5
for q in nb:
    u = unit(sub(q, (1, 1))); f.arrow(add((1, 1), mul(u, 0.36)), sub(q, mul(u, 0.36 if q in ((0, 0), (1, 0)) else 0.14)), "key2", head=8)
for q, t in (((0, 0), "O"), ((1, 0), "E"), ((1, 1), "K")): small(f, q, t)
keep(f)

# rooks6 (2016 AIME II 13): square values i + j, and the squares of value less than 4.
perm_ok = lambda s_: sum(1 for pm in itertools.permutations(range(1, 7)) if all(i + pm[i - 1] >= s_ for i in range(1, 7)))
assert [perm_ok(s_) for s_ in range(3, 9)] == [600, 384, 162, 32, 1, 0]
f = Fig("rooks6", "A 6 by 6 board with rows and columns numbered 1 to 6; each square shows its value, row plus column. The six squares of value 2 or 3, in the corner where row 1 meets column 1, are shaded",
        "Each square shows its value, row plus column. A score of at least $4$ means no rook on a shaded square: row $1$ may use $4$ columns, row $2$ may use $5$, and every later row all $6$.",
        (-0.9, 6.3, -0.3, 6.9), width=300)
for i in range(1, 7):
    for j in range(1, 7):
        x0, y0 = j - 1, 6 - i
        if i + j < 4: f.poly([(x0, y0), (x0 + 1, y0), (x0 + 1, y0 + 1), (x0, y0 + 1)], "ff")
        txt(f, (x0 + 0.5, y0 + 0.5), str(i + j), 0, 6, 16)
for k in range(7): f.seg((k, 0), (k, 6), "aux" if 0 < k < 6 else "given"); f.seg((0, k), (6, k), "aux" if 0 < k < 6 else "given")
for k in range(1, 7): txt(f, (k - 0.5, 6), str(k), 0, -8, 13); txt(f, (0, 6.5 - k), str(k), -12, 5, 13)
keep(f)

# overlap (2022 PUMaC A Combinatorics 7): two four-sets that share two vertices, or three.
f = Fig("overlap", "Left: two complete graphs on four vertices that share two vertices, and so one edge, drawn heavy. Right: two complete graphs on four vertices that share three vertices, and so a triangle of three edges, drawn heavy",
        "Two good-set indicators are dependent only when the four-sets share an edge. Sharing two vertices (left) means one common edge, so both sets need $6+6-1=11$ edges; sharing three (right) means three common edges, so $9$.",
        (-0.4, 7.6, -1.0, 1.4), width=440)
def k4(f, P4, skip=()):
    for i in range(4):
        for j in range(i + 1, 4):
            if {i, j} not in [set(e) for e in skip]: f.seg(P4[i], P4[j], "aux")
S1 = [(0, 0), (1.2, 0), (1.2, 1.2), (0, 1.2)]; T1 = [(1.2, 0), (2.4, 0), (2.4, 1.2), (1.2, 1.2)]
k4(f, S1); k4(f, T1); f.seg(S1[1], S1[2], "key")
c_ = (5.6, 0.25); S2 = [add(c_, deg(90 + 120 * k)) for k in range(3)]
A2 = add(c_, (-1.6, 0.2)); B2 = add(c_, (1.6, 0.2))
for q in S2: f.seg(A2, q, "aux"); f.seg(B2, q, "aux")
for i in range(3): f.seg(S2[i], S2[(i + 1) % 3], "key")
for q in S1 + T1 + S2 + [A2, B2]: f.dot(q)
shared = lambda a, b: len(set(map(frozenset, itertools.combinations(a, 2))) & set(map(frozenset, itertools.combinations(b, 2))))
assert shared("abcd", "cdef") == 1 and shared("abcd", "bcde") == 3 and 12 - 1 == 11 and 12 - 3 == 9
txt(f, (1.2, -0.75), "2 shared", 0, 8, 14); txt(f, (c_[0], -0.75), "3 shared", 0, 8, 14)
keep(f)

# river (2016 AIME I 13): the jumps above the fence and on it.
f = Fig("river", "Not to scale. A fence along the bottom, the line y = 0, and the river along the top, the line y = 24, with lattice points between. From a point above the fence four arrows go up, down, left and right, each labeled 1/4. From a point on the fence three arrows go up, left and right, each labeled 1/3",
        "Not to scale. Above the fence each of the four directions has probability $\\frac14$; on the fence the downward direction is lost and each of the other three has probability $\\frac13$. Only the height matters.",
        (-0.6, 9.6, -1.1, 4.4), width=380)
f.seg((0, 0), (9, 0)); f.seg((0, 3.4), (9, 3.4), "key")
for x in range(10):
    for y in range(3): f.dot((x, y), r=2.4)
txt(f, (9, 0), "y = 0", 0, 24, 14); txt(f, (9, 3.4), "y = 24", 0, -10, 14)
P0 = (2, 1)
for d_ in ((0, 1), (0, -1), (1, 0), (-1, 0)): f.arrow(add(P0, mul(d_, 0.12)), add(P0, mul(d_, 0.88)), "key2", head=8)
for q, dx, dy in (((2, 1.5), 16, 5), ((2, 0.5), -16, 5), ((2.5, 1), 0, 20), ((1.5, 1), 0, -8)): txt(f, q, "1/4", dx, dy, 13)
P1 = (7, 0)
for d_ in ((0, 1), (1, 0), (-1, 0)): f.arrow(add(P1, mul(d_, 0.12)), add(P1, mul(d_, 0.88)), "key2", head=8)
for q, dx, dy in (((7, 0.5), 16, 5), ((7.5, 0), 0, 20), ((6.5, 0), 0, -8)): txt(f, q, "1/3", dx, dy, 13)
f.dot(P0, r=5); f.dot(P1, r=5)
keep(f)

js = ("// Generated by tools/curriculum/figures/c2_10.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
