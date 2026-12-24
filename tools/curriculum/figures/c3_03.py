#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.3 (Bijections, Double Counting and Combinatorial Identities):
open     - the opening: a meeting pair of paths A1 -> B1, A2 -> B2 and the pair after switching tails;
noadj    - the places 3t+2 that decide the toggle, and the one fixed set for n = 20;
dividers - 2007 HMMT February C9: five chosen positions out of 19, two dividers and three marks;
levels   - the walk of (1,-2,1,1,1,-1,1) continued for two periods, with its last visits;
direct   - the network with four direct edges from two sources to two sinks;
hmmt14   - 2014 HMMT February C10: one disjoint pair of paths;
lgv33    - one disjoint pair of paths (0,0) -> (3,3), (1,0) -> (4,3);
rotate   - 2014 AIME I 11: the four moves in the coordinates u = x + y, v = x - y.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.03-figures.js.

usage: python3 tools/curriculum/figures/c3_03.py [--check]
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.3"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.03-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def lattice(f, ox, oy, w, h):
    for x in range(w + 1): f.seg((ox + x, oy), (ox + x, oy + h), "aux")
    for y in range(h + 1): f.seg((ox, oy + y), (ox + w, oy + y), "aux")
def path(f, pts, role, ox=0, oy=0):
    for a, b in zip(pts, pts[1:]): f.seg((a[0] + ox, a[1] + oy), (b[0] + ox, b[1] + oy), role)
def walk(start, moves):
    p = [start]
    for m in moves: x, y = p[-1]; p.append((x + 1, y) if m == "E" else (x, y + 1))
    return p
def ok_path(p): return all((b[0] - a[0], b[1] - a[1]) in ((1, 0), (0, 1)) for a, b in zip(p, p[1:]))

# ---- open ----
A1, A2, B1, B2 = (0, 0), (0, 1), (2, 1), (2, 2)
P = walk(A1, "EEN"); Q = walk(A2, "EEN")
v = next(x for x in P if x in Q)
assert v == (2, 1) and P[-1] == B1 and Q[-1] == B2
P2 = P[:P.index(v) + 1] + Q[Q.index(v) + 1:]; Q2 = Q[:Q.index(v) + 1] + P[P.index(v) + 1:]
assert ok_path(P2) and ok_path(Q2) and P2[-1] == B2 and Q2[-1] == B1 and next(x for x in P2 if x in Q2) == v
f = Fig("open", "Two copies of a 2 by 2 grid of lattice points. Left: a path from A1 at (0,0) along the bottom to B1 at (2,1), and a path from A2 at (0,1) along y = 1 to (2,1) and up to B2 at (2,2); they first meet at (2,1). Right: after the switch, the first path runs along the bottom and up the right side to B2, and the second runs along y = 1 and stops at B1",
        "Left: a pair from $A_1$ to $B_1$ and from $A_2$ to $B_2$ that first meet at $(2,1)$. Right: the same pair after the parts after $(2,1)$ are swapped, a pair from $A_1$ to $B_2$ and from $A_2$ to $B_1$.",
        (-0.8, 6.9, -0.7, 2.7), width=360)
for ox, (p1, p2) in ((0, (P, Q)), (4.1, (P2, Q2))):
    lattice(f, ox, 0, 2, 2)
    path(f, p1, "key", ox); path(f, p2, "key2", ox)
    for p, nm, at in ((A1, "A₁", 225), (A2, "A₂", 180), (B1, "B₁", 0), (B2, "B₂", 45)):
        f.point((p[0] + ox, p[1]), nm, at=at)
keep(f)

# ---- noadj ----
n = 20
fixed = [3 * t + 2 for t in range(7)]
assert all(3 * t + 2 <= n for t in range(7)) and 3 * 7 + 1 > n
assert all(abs(a - b) > 1 for a in fixed for b in fixed if a != b)
assert all(any(abs(x - y) == 1 for y in fixed) for x in range(1, n + 1) if x not in fixed)
f = Fig("noadj", "A row of twenty cells numbered 1 to 20. The cells 2, 5, 8, 11, 14, 17 and 20 are shaded",
        "The cells $3t+2$ (shaded) decide the toggle: the first $t$ with $3t+2\\notin S$ picks the element $3t+1$. For $n=20$ the only fixed set is the shaded set $\\{2,5,\\dots,20\\}$.",
        (-0.3, 20.3, -0.3, 1.3), width=480)
for c in fixed: f.poly([(c - 1, 0), (c, 0), (c, 1), (c - 1, 1)], "ff")
for c in range(n + 1): f.seg((c, 0), (c, 1))
f.seg((0, 0), (n, 0)); f.seg((0, 1), (n, 1))
for c in range(1, n + 1): text_at(f, (c - 0.5, 0.5), str(c), 12.5)
keep(f)

# ---- dividers ----
a = [2, 6, 10, 14, 17]
i, j, k = a[1] - 1, a[3] - a[1] - 1, 19 - a[3]
assert (i, j, k) == (5, 7, 5) and i + j + k == 17 and 1 <= a[0] < a[1] < a[2] < a[3] < a[4] <= 19
f = Fig("dividers", "Nineteen positions in a row. Positions 6 and 14 are dividers, drawn as vertical bars; positions 2, 10 and 17 are marked with filled dots; the other positions are small open circles. Below, the three blocks are labeled 5, 7 and 5",
        "The $5$-element set $\\{2,6,10,14,17\\}$ of $\\{1,\\dots,19\\}$: the dividers $6$ and $14$ cut the other $17$ positions into blocks of sizes $5$, $7$, $5$, and $2$, $10$, $17$ are the marks.",
        (0.2, 19.8, -1.2, 1.0), width=520)
for x in range(1, 20):
    if x in (a[1], a[3]): f.seg((x, -0.45), (x, 0.45), "key2")
    elif x in (a[0], a[2], a[4]): f.dot((x, 0), 5)
    else: f.circle((x, 0), 0.16)
for (lo, hi), nm in (((1, 5), "5"), ((7, 13), "7"), ((15, 19), "5")):
    f.seg((lo - 0.3, -0.7), (hi + 0.3, -0.7), "aux")
    text_at(f, ((lo + hi) / 2, -1.0), nm, 14)
keep(f)

# ---- levels ----
x = [1, -2, 1, 1, 1, -1, 1]; N = len(x); K = sum(x)
S = [0]
for t in range(4 * N): S.append(S[-1] + x[t % N])
last = [t for t in range(2 * N) if all(S[u] > S[t] for u in range(t + 1, 4 * N + 1))]
S = S[:2 * N + 1]
assert K == 2 and min(S) == -1 and last == [2, 3, 9, 10]
good = [i0 for i0 in range(N) if all(sum(x[(i0 + s) % N] for s in range(m + 1)) > 0 for m in range(N))]
assert good == [2, 3]
f = Fig("levels", "A walk plotted for t from 0 to 14 with heights 0, 1, -1, 0, 1, 2, 1, 2, 3, 1, 2, 3, 4, 3, 4. Dashed horizontal lines mark the levels -1 and 0. The points at t = 2, 3, 9 and 10 are drawn larger and labeled",
        "The partial sums of $(1,-2,1,1,1,-1,1)$ over two periods. The last visits to the levels $-1,0,1,2$ are at $t=2,3,9,10$; the good starts in one period are $2$ and $3$.",
        (-0.8, 14.8, -1.8, 4.8), width=460)
f.seg((0, -1.5), (0, 4.5)); f.seg((-0.5, 0), (14.5, 0))
f.seg((0, -1), (14.5, -1), "aux")
path(f, [(t, S[t]) for t in range(2 * N + 1)], "key")
for t in range(2 * N + 1): f.dot((t, S[t]), 2.6)
for t in last: f.point((t, S[t]), f"t={t}", at=-90 if t in (2, 9) else 90)
keep(f)

# ---- direct ----
a1, a2, b1, b2 = (0, 1.6), (0, 0), (3, 1.6), (3, 0)
f = Fig("direct", "Four vertices: a1 and a2 on the left, b1 and b2 on the right. Arrows go from a1 to b1, a1 to b2, a2 to b1 and a2 to b2",
        "Four direct edges. The straight pair $a_1\\to b_1$, $a_2\\to b_2$ and the crossed pair $a_1\\to b_2$, $a_2\\to b_1$ are both disjoint.",
        (-0.9, 3.9, -0.6, 2.2), width=260)
for s_, t_, r in ((a1, b1, "key"), (a2, b2, "key"), (a1, b2, "key2"), (a2, b1, "key2")):
    f.arrow(lerp(s_, t_, 0.06), lerp(s_, t_, 0.94), r)
for p, nm, at in ((a1, "a₁", 180), (a2, "a₂", 180), (b1, "b₁", 0), (b2, "b₂", 0)): f.point(p, nm, at=at)
keep(f)

# ---- hmmt14 ----
PA = walk((0, 0), "ENNENENE"); PB = walk((2, 0), "ENENENEN")
assert PA[-1] == (4, 4) and PB[-1] == (6, 4) and not set(PA) & set(PB)
f = Fig("hmmt14", "A 6 by 4 grid. One up-right path runs from (0,0) to (4,4) and another from (2,0) to (6,4); they share no point",
        "One disjoint pair: $A$ from $(0,0)$ to $(4,4)$ and $B$ from $(2,0)$ to $(6,4)$. A path from $(0,0)$ to $(6,4)$ and a path from $(2,0)$ to $(4,4)$ always meet.",
        (-0.9, 6.9, -0.7, 4.7), width=380)
lattice(f, 0, 0, 6, 4); path(f, PA, "key"); path(f, PB, "key2")
for p, nm, at in (((0, 0), "(0,0)", 225), ((4, 4), "(4,4)", 90), ((2, 0), "(2,0)", -90), ((6, 4), "(6,4)", 45)): f.point(p, nm, at=at)
keep(f)

# ---- lgv33 ----
PP = walk((0, 0), "NENENE"); QQ = walk((1, 0), "ENENEN")
assert PP[-1] == (3, 3) and QQ[-1] == (4, 3) and not set(PP) & set(QQ)
f = Fig("lgv33", "A 4 by 3 grid. One east-north path runs from (0,0) to (3,3) as a staircase starting north; another runs from (1,0) to (4,3) as a staircase starting east; they share no point",
        "One disjoint pair: from $(0,0)$ to $(3,3)$ and from $(1,0)$ to $(4,3)$.",
        (-1.2, 5.6, -0.8, 3.9), width=300)
lattice(f, 0, 0, 4, 3); path(f, PP, "key"); path(f, QQ, "key2")
for p, nm, at in (((0, 0), "(0,0)", 225), ((3, 3), "(3,3)", 90), ((1, 0), "(1,0)", -90), ((4, 3), "(4,3)", 45)): f.point(p, nm, at=at)
keep(f)

# ---- rotate ----
moves = {(1, 0): (1, 1), (-1, 0): (-1, -1), (0, 1): (1, -1), (0, -1): (-1, 1)}
assert all((mx + my, mx - my) == uv for (mx, my), uv in moves.items()) and sorted(moves.values()) == sorted((s1, s2) for s1 in (1, -1) for s2 in (1, -1))
f = Fig("rotate", "Coordinate axes with the lines y = x and y = -x drawn heavier. Four arrows from the origin of length one point east, west, north and south, labeled with the changes in (u, v): east (+1,+1), west (-1,-1), north (+1,-1), south (-1,+1)",
        "With $u=x+y$ and $v=x-y$, the four moves change $(u,v)$ by every pair of signs once. The lines $|y|=|x|$ are $u=0$ and $v=0$.",
        (-3.0, 3.0, -2.6, 2.6), width=300)
f.seg((-2.6, 0), (2.6, 0)); f.seg((0, -2.3), (0, 2.3))
f.seg((-2.2, -2.2), (2.2, 2.2), "key"); f.seg((-2.2, 2.2), (2.2, -2.2), "key")
lab = {(1, 0): "(+1,+1)", (-1, 0): "(−1,−1)", (0, 1): "(+1,−1)", (0, -1): "(−1,+1)"}
for (mx, my), t in lab.items():
    f.arrow((0, 0), (1.2 * mx, 1.2 * my), "key2")
    text_at(f, (1.95 * mx + (0.0 if mx else 0.75), 1.55 * my + (0.0 if my else 0.32)), t, 13)
f.tag((2.2, 2.2), "v = 0", at=0); f.tag((2.2, -2.2), "u = 0", at=0)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- rlgv (r-rlgv) ----
P1 = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3), (2, 4), (3, 4)]
Q1 = [(1, 0), (2, 0), (2, 1), (3, 1), (3, 2), (4, 2), (4, 3)]
assert ok_path(P1) and ok_path(Q1) and not set(P1) & set(Q1)
f = Fig("rlgv", "A grid with two east-north paths that share no point: one from (0,1) to (3,4) and one from (1,0) to (4,3)",
        "One disjoint pair: $P$ from $(0,1)$ to $(3,4)$ and $Q$ from $(1,0)$ to $(4,3)$.",
        (-0.8, 4.8, -0.8, 4.8), width=260)
lattice(f, 0, 0, 4, 4); path(f, P1, "key"); path(f, Q1, "key2")
f.point(P1[0], "", at=180); f.point(P1[-1], "P", at=90); f.point(Q1[0], "", at=270); f.point(Q1[-1], "Q", at=0)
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
keep(board("c-open", "The grid from (0,0) to (3,2) with A1 = (0,0), A2 = (0,1), B1 = (3,1), B2 = (3,2) and two paths without a common point", "One of the six pairs of paths without a common point.", dict(w=3, h=2, dots={(0, 0): ("A₁", 180), (0, 1): ("A₂", 180), (3, 1): ("B₁", 0), (3, 2): ("B₂", 0)}, lines=[(way((0, 0), "EENE"), "key"), (way((0, 1), "ENEE"), "key2")]), k=62, pad=.9))
keep(board("c-order", "The grid from (0,0) to (2,2); the only path from A2 = (0,1) to B1 = (2,1) is the middle line, and a path from A1 = (0,0) to B2 = (2,2) meets it", "The path from $A_2$ to $B_1$ is the line $y=1$, and every path from $A_1$ to $B_2$ meets it.", dict(w=2, h=2, dots={(0, 0): ("A₁", 180), (0, 1): ("A₂", 180), (2, 1): ("B₁", 0), (2, 2): ("B₂", 0)}, lines=[(way((0, 1), "EE"), "key2"), (way((0, 0), "ENNE"), "key")]), k=66, pad=.9))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c3_03.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
