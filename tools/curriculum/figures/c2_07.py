#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.7 (Restricted Distributions, Lattice Paths and Catalan Structure): the reflection
of a path's first segment, and the first-return decomposition of a Dyck path. Each figure asserts what it shows.
Output: js/data/curriculum/combinatorics-2/c2.07-figures.js.

usage: python3 tools/curriculum/figures/c2_07.py [--check]
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.7"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.07-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def walk(start, word):
    pts = [start]
    for c in word:
        x, y = pts[-1]; pts.append((x + 1, y) if c == "R" else (x, y + 1))
    return pts

# The reflection: a path from A = (0,0) to B = (5,5) touching y = x + 1 first at P = (1,2); its first part RUU
# reflects to URR from A' = (-1,1).
word = "RUUURRURRU"
path = walk((0, 0), word)
assert path[-1] == (5, 5) and word.count("R") == 5
first = next(i for i, (x, y) in enumerate(path) if y == x + 1)
P = path[first]
assert P == (1, 2) and word[:first] == "RUU"
refl = walk((-1, 1), "".join("U" if c == "R" else "R" for c in word[:first]))
assert refl[-1] == P and all(y != x + 1 for x, y in refl[:-1])
f = Fig("reflect", "A lattice grid with the line y = x + 1. A path from A at the origin to B at (5, 5) first touches the line at P = (1, 2); its first three steps, right, up, up, are reflected in the line to up, right, right, starting from A' = (-1, 1)",
        "The first part of the path, from $A$ to the first point $P$ on $y=x+1$, is reflected in the line; the rest is kept. The result is a path from $A'=(-1,1)$ to $B$.",
        (-2.2, 6.4, -0.9, 6.6), width=360)
for i in range(-1, 6): f.seg((i, 0), (i, 5), "aux")
for j in range(0, 6): f.seg((-1, j), (5, j), "aux")
f.seg((-1.6, -0.6), (5.0, 6.0), "given")
f.free(*f.X((5.25, 6.35)), "y = x + 1", size=16)
f.curve(path[first:], "key")
f.curve(path[:first + 1], "key")
f.curve(refl, "key2")
f.point((0, 0), "A", at=-90)
f.point((5, 5), "B", at=0)
f.point(P, "P", at=0)
f.point((-1, 1), "A′", at=180)
keep(f)

# First return: a Dyck path of semilength 5, R (RURU) U (RRUU), first back on the diagonal at (3,3).
word = "R" + "RURU" + "U" + "RRUU"
path = walk((0, 0), word)
assert path[-1] == (5, 5) and all(y <= x for x, y in path)
ret = next(i for i, (x, y) in enumerate(path) if i > 0 and x == y)
assert path[ret] == (3, 3) and all(y <= x - 1 for x, y in path[1:ret])
f = Fig("firstret", "A Dyck path from the origin to (5, 5) below the diagonal. Its first step right, a part from (1, 0) to (3, 2) that stays on or below the line y = x - 1, an up step to (3, 3), and then a Dyck path from (3, 3) to (5, 5)",
        "The first return to the diagonal is at $F=(k+1,k+1)=(3,3)$. Between the first step $R$ and the step $U$ into it, the path stays on or below the dashed line $y=x-1$: a Dyck path of semilength $k=2$, shifted. After it comes a Dyck path of semilength $n-1-k=2$.",
        (-0.9, 6.2, -0.9, 5.8), width=340)
for i in range(0, 6): f.seg((i, 0), (i, 5), "aux")
for j in range(0, 6): f.seg((0, j), (5, j), "aux")
f.seg((0, 0), (5.4, 5.4), "given")
f.seg((1, 0), (4.75, 3.75), "aux")
f.free(*f.X((5.7, 5.75)), "y = x", size=16)
f.curve(path[:ret + 1], "key")
f.curve(path[ret:], "key2")
f.point((0, 0), "O", at=180)
f.point((3, 3), "F", at=135)
f.point((5, 5), "", at=0)
keep(f)

# ---- Added in the diagram pass (2026-12-13): the remaining visual problems of C2.7 ----
import itertools, math
from math import comb
def text_at(f, p, text, size=18, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def catalan(n): return comb(2 * n, n) // (n + 1)

# shift (our Example): bad paths touch y = x + 3; the first part reflects to start at A' = (-3, 3).
def count(end, ok, start=(0, 0)):
    F = {}
    for x in range(start[0], end[0] + 1):
        for y in range(start[1], end[1] + 1):
            p = (x, y)
            F[p] = 0 if not ok(p) else (1 if p == start else F.get((x - 1, y), 0) + F.get((x, y - 1), 0))
    return F[end]
assert count((6, 6), lambda p: p[1] <= p[0] + 2) == 704 == comb(12, 6) - comb(12, 3)
word = "RUUUU" + "RRURRUR"
path = walk((0, 0), word)
assert path[-1] == (6, 6) and word.count("R") == 6
first = next(i for i, (x, y) in enumerate(path) if y == x + 3)
P = path[first]
assert P == (1, 4)
refl = walk((-3, 3), "".join("U" if c == "R" else "R" for c in word[:first]))
assert refl[-1] == P
f = Fig("shift", "A lattice grid with the lines y = x + 2 and y = x + 3. A path from A at the origin to B at (6, 6) goes above y = x + 2 and first touches y = x + 3 at P = (1, 4). Its first part, right then four steps up, is reflected in y = x + 3 to up then four steps right, starting from A' = (-3, 3)",
        "A bad path first touches $y=x+3$ at $P$. Reflecting its part from $A$ to $P$ in that line gives a path from $A'=(-3,3)$ to $B$; the dashed line $y=x+2$ is the one the good paths may touch.",
        (-4.4, 7.8, -0.9, 7.4), width=420)
for i in range(-3, 7): f.seg((i, 0), (i, 6), "aux")
for j in range(0, 7): f.seg((-3, j), (6, j), "aux")
f.seg((-2.4, -0.4), (4.4, 6.4), "aux")
f.seg((-3.4, -0.4), (3.4, 6.4), "given")
f.free(*f.X((5.6, 6.6)), "y = x + 2", size=16)
f.free(*f.X((1.9, 6.75)), "y = x + 3", size=16)
f.curve(path, "key")
f.curve(refl, "key2")
f.point((0, 0), "A", at=-90); f.point((6, 6), "B", at=0); f.point(P, "P", at=180); f.point((-3, 3), "A′", at=180)
keep(f)

# triang (our Example): the triangle on the side from 6 to 1 splits the hexagon.
def triangulations(m):
    V = list(range(m)); diags = [(i, j) for i in V for j in V if i < j and j - i not in (1, m - 1)]
    cross = lambda a, b: (a[0] < b[0] < a[1] < b[1]) or (b[0] < a[0] < b[1] < a[1])
    return sum(1 for S in itertools.combinations(diags, m - 3) if not any(cross(a, b) for a, b in itertools.combinations(S, 2)))
T = {2: 1}
for m in range(3, 7): T[m] = sum(T[k] * T[m + 1 - k] for k in range(2, m))
assert T[6] == triangulations(6) == 14 == catalan(4)
assert T[3] * T[4] == 2      # k = 3: the triangle 1, 2, 3 and the quadrilateral 3, 4, 5, 6
H = {k: mul(deg(300 + 60 * (k - 1)), 1.6) for k in range(1, 7)}
f = Fig("triang", "A convex hexagon with vertices numbered 1 to 6 counterclockwise, the side from 6 to 1 at the bottom. The triangle with vertices 6, 1 and 3 is shaded. It leaves the triangle 1, 2, 3 on one side and the quadrilateral 3, 4, 5, 6 on the other",
        "The triangle on the side from $6$ to $1$ (shaded), here with third vertex $k=3$. It leaves the polygon $1,2,3$ on one side and the polygon $3,4,5,6$ on the other; each is triangulated on its own.",
        (-2.4, 2.4, -2.1, 2.1), width=260)
f.poly([H[6], H[1], H[3]], "ff")
for k in range(1, 7): f.seg(H[k], H[k % 6 + 1], "key2" if k == 6 else "given")
f.seg(H[1], H[3], "key"); f.seg(H[3], H[6], "key")
for k in range(1, 7):
    f.dot(H[k]); text_at(f, mul(H[k], 1.22), str(k), size=20)
keep(f)

# motzkin (2022 PuMAC A Combinatorics 6): delete the level moves of an elevator path to get a Dyck path.
assert sum(comb(8, 2 * k) * catalan(k) for k in range(5)) == 323 and catalan(4) == 14
mv = "ULUDLDUD"
h = [0]
for c in mv: h.append(h[-1] + {"U": 1, "D": -1, "L": 0}[c])
assert min(h) == 0 and h[-1] == 0
dy = [c for c in mv if c != "L"]; hd = [0]
for c in dy: hd.append(hd[-1] + (1 if c == "U" else -1))
assert min(hd) == 0 and hd[-1] == 0 and len(dy) == 6
f = Fig("motzkin", "Above, an elevator path of 8 seconds: up, level, up, down, level, down, up, down, with its two level moves in the second color. Below, the same path with the level moves deleted: up, up, down, down, up, down, a mountain range of 6 moves",
        "An elevator path (above) and what is left when its level moves (orange) are deleted (below): a Dyck path in the mountain picture.",
        (-0.4, 8.4, -0.6, 6.2), width=360)
oy = 3.6
for x in range(9): f.seg((x, oy), (x, oy + 2), "aux")
for y in range(3): f.seg((0, oy + y), (8, oy + y), "aux")
for i, c in enumerate(mv): f.seg((i, oy + h[i]), (i + 1, oy + h[i + 1]), "key2" if c == "L" else "key")
ox = 1
for x in range(7): f.seg((ox + x, 0), (ox + x, 2), "aux")
for y in range(3): f.seg((ox, y), (ox + 6, y), "aux")
f.curve([(ox + i, hd[i]) for i in range(7)], "key")
keep(f)

# cuts (2013 AIME II 9): the statement's tiling as cuts at 4 of the 6 gaps, and a color per tile.
tiles = [(1, "R"), (2, "G"), (1, "G"), (2, "B"), (1, "G")]
assert sum(L for L, _ in tiles) == 7
N = sum(comb(6, k - 1) * (3 ** k - 3 * 2 ** k + 3) for k in range(1, 8))
assert N == 8106
f = Fig("cuts", "A 7 by 1 board with its six gaps between squares. Heavy lines cut it at four gaps into tiles of lengths 1, 2, 1, 2, 1, colored R, G, G, B, G; the other two gaps are dashed",
        "The tiling of the statement: heavy cuts at $4$ of the $6$ gaps between squares make $5$ tiles, and each tile gets a color.",
        (-0.3, 7.3, -0.3, 1.3), width=380)
x = 0
f.seg((0, 0), (7, 0)); f.seg((0, 1), (7, 1)); f.seg((0, 0), (0, 1)); f.seg((7, 0), (7, 1))
for k, (L, col) in enumerate(tiles):
    for g in range(1, L): f.seg((x + g, 0), (x + g, 1), "aux")
    if x + L < 7: f.seg((x + L, -0.15), (x + L, 1.15), "key")
    text_at(f, (x + L / 2, 0.5), col, size=20, italic=True); x += L
keep(f)

# targets (1990 AIME 8): the three hanging columns.
from math import factorial
assert factorial(8) // (factorial(3) * factorial(3) * factorial(2)) == 560
cols = [("A", 3), ("B", 3), ("C", 2)]
f = Fig("targets", "A bar with three hanging columns of targets: column A and column B have three targets each and column C has two. Each column is labeled below its lowest target",
        "The three columns, named $A$, $B$ and $C$. A shot at a column always breaks its lowest remaining target.",
        (-0.8, 4.3, -4.4, 0.5), width=220)
f.seg((-0.5, 0), (3.5, 0), "given")
for k, (nm, cnt_) in enumerate(cols):
    x = 1.5 * k
    f.seg((x, 0), (x, -0.7), "given")
    for t in range(cnt_):
        c = (x, -1.0 - t)
        f.circle(c, 0.28, "key")
        if t: f.seg((x, -1.0 - t + 0.72), (x, -1.0 - t + 0.28), "given")
    text_at(f, (x, -1.0 - cnt_ + 0.25), nm, size=22, italic=True)
keep(f)

# strip (2018 PuMAC A Combinatorics 2): the lead A - B stays between -2 and 2.
from functools import lru_cache
@lru_cache(None)
def ways(n, lead):
    if abs(lead) > 2: return 0
    if n == 0: return 1 if lead == 0 else 0
    return ways(n - 1, lead + 1) + ways(n - 1, lead - 1)
assert ways(12, 0) == 486
votes = "AABBABBABABA"
lead = [0]
for v in votes: lead.append(lead[-1] + (1 if v == "A" else -1))
assert max(map(abs, lead)) <= 2 and lead[-1] == 0
f = Fig("strip", "A walk over 12 votes of the lead A minus B, for the order AABBABBABABA: it rises to 2, falls to minus 1, and ends at 0. Horizontal lines at heights 2 and minus 2 bound the strip it stays in",
        "The order $AABBABBABABA$ as a walk of the lead $A-B$: it stays in the strip between $-2$ and $2$ (solid lines) and ends at $0$.",
        (-1.4, 12.4, -2.6, 2.6), width=440)
for x in range(13): f.seg((x, -2), (x, 2), "aux")
f.seg((0, 0), (12, 0), "aux"); f.seg((0, 1), (12, 1), "aux"); f.seg((0, -1), (12, -1), "aux")
f.seg((0, 2), (12, 2), "given"); f.seg((0, -2), (12, -2), "given")
f.curve([(i, lead[i]) for i in range(13)], "key")
for yv, t in ((2, "2"), (0, "0"), (-2, "−2")):
    x_, y_ = f.X((0, yv)); f.free(x_ - 16, y_ + 6, t, size=16)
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
def reflect(name, title, cap, end, s, word, k=44, start=(0, 0), below=True, ln=None):
    """A bad path and its reflected first part in the line y = x + s."""
    q = way(start, word); assert q[-1] == end; i = next(j for j, (x, y) in enumerate(q) if y == x + s)
    r = [(y - s, x + s) for x, y in q[:i + 1]]; x0 = min(0, *(p[0] for p in r)); y0 = min(0, *(p[1] for p in r)); sh = lambda p: (p[0] - x0, p[1] - y0)
    w, h = end[0] - x0, end[1] - y0; a = max(x0, y0 - s); b = min(end[0], end[1] - s)
    nm = lambda p: "(%d, %d)" % p
    return board(name, title, cap, dict(w=w, h=h, grid="", lines=[([sh((a, a + s)), sh((b, b + s))], "given"), ([sh(p) for p in q], "key"), ([sh(p) for p in r], "key2")],
                 dots={sh(start): (nm(start).replace("-", "−"), ln or -45), sh(r[0]): (nm(r[0]).replace("-", "−"), 180 if s > 0 else 0), sh(end): (nm(end), 90)}), k=k, pad=76 / k)
keep(reflect("c-strict", "A bad path from (0,0) to (3,3) touches the line y = x + 1; its first part reflected in the line starts at (-1,1)", "A path that touches $y=x+1$, with its first part reflected.", (3, 3), 1, "ENNNEE", k=52))
keep(reflect("c-touch", "A path from (0,0) to (4,4) that touches the line y = x + 1; the reflected first part starts at (-1,1)", "A path that touches $y=x+1$, with its first part reflected.", (4, 4), 1, "EENNNNEE", k=46))
keep(reflect("ex-smt21", "The path from (0,0) crosses the river y = x - 6 and touches the line y = x - 7; its reflected first part starts at (7,-7) and leads to the same end (13,7)", "A path that crosses the river and touches $y=x-7$ (black line), with its first part reflected.", (13, 7), -7, "EEENEEEEENNNNEEEEENN", k=24, ln=135))
keep(reflect("p-below", "A bad path from (0,0) to (8,5) touches the line y = x + 1; its reflected first part starts at (-1,1)", "A bad path touches $y=x+1$. Its first part is reflected.", (8, 5), 1, "EENNNEENEEENE", k=36))
keep(reflect("p-river", "A bad path from (0,0) to (9,6) touches the line y = x - 4; its reflected first part starts at (4,-4)", "A bad path touches $y=x-4$. Its first part is reflected.", (9, 6), -4, "ENEEEENNEENENNE", k=32, ln=135))
keep(reflect("p-shift", "A bad path from (0,0) to (7,7) touches the line y = x + 2; its reflected first part starts at (-2,2)", "A bad path touches $y=x+2$. Its first part is reflected.", (7, 7), 2, "NENNEENENEENEN", k=34))
q = way((0, 0), "EENENENENN"); assert q[-1] == (5, 5) and all(x > y for x, y in q[1:-1])
keep(board("p-prime", "A path from (0,0) to (5,5) below the diagonal; between its first and last step it stays on or below the dashed line y = x - 1", "Between the first and the last step the path never goes above $y=x-1$ (dashed).", dict(w=5, h=5, grid="", lines=[([(0, 0), (5, 5)], "given"), ([(1, 0), (5, 4)], "aux"), (q[:2], "key2"), (q[-2:], "key2"), (q[1:-1], "key")], dots={(0, 0): ("(0, 0)", 180), (5, 5): ("(5, 5)", 90), (1, 0): None, (5, 4): None}), k=46, pad=1.0))
keep(board("r-ends", "The two paths from (0,0) to (2,2) that meet the diagonal only at their ends: right, right, up, up and up, up, right, right", "For $n=2$ there are $2C_1=2$ paths.", dict(w=2, h=2, grid="aux", lines=[([(0, 0), (2, 2)], "given"), (way((0, 0), "EENN"), "key"), (way((0, 0), "NNEE"), "key2")]), k=60))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c2_07.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
