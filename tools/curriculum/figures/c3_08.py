#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.8 (Advanced Graph-Based Counting and Discrete Structures):
slots   - five players and five slots, with the group 1, 2, 3, 4 that has only three slots;
forbid  - the 5 x 5 table of workers and tasks with the ten forbidden cells shaded;
wheel   - a hub joined to the five vertices of a 5-cycle;
k5      - K5 with the pentagon in one color and the pentagram in the other;
path4   - the labels 2, 4, 1, 3 on a path, with the differences on the edges;
grid23  - the 2 x 3 grid labeled so that every edge joins a high label to a low one;
hmmt    - two disjoint complete graphs on four vertices beside the graph of a cube;
islands - the eight islands and twelve bridges of the 2020 CMIMC construction.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.08-figures.js.

usage: python3 tools/curriculum/figures/c3_08.py [--check]
"""
import json, math, sys
from itertools import combinations, permutations
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.8"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.08-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)

# ---- slots ----
ELIG = {1: (1, 2), 2: (2, 3), 3: (1, 3), 4: (1, 2, 3), 5: (4, 5)}
GROUP = (1, 2, 3, 4)
assert sorted({s for p in GROUP for s in ELIG[p]}) == [1, 2, 3]
f = Fig("slots", "Five players on the left and five slots on the right, with a line from each player to each slot the player can use. Players 1 to 4 are joined only to slots 1, 2 and 3; player 5 is joined to slots 4 and 5",
        "Players $1,2,3,4$ have only the slots $1,2,3$ between them (heavy lines), so one of them is left out. Player $5$ uses slot $4$.",
        (-0.8, 3.8, -0.6, 4.6), width=260)
P = {p: (0, 5 - p) for p in ELIG}
S = {s: (3, 5 - s) for s in range(1, 6)}
for p in ELIG:
    for s in ELIG[p]:
        f.seg(P[p], S[s], "key" if p in GROUP else "given")
for p in ELIG: f.point(P[p], str(p), at=180)
for s in S: f.point(S[s], str(s), at=0)
keep(f)

# ---- forbid ----
FORB = sorted({(i, i % 5) for i in range(5)} | {(i, (i + 1) % 5) for i in range(5)})
assert len(FORB) == 10
f = Fig("forbid", "A five by five table with rows for workers 0 to 4 and columns for tasks 0 to 4. In each row the cell on the diagonal and the cell just to its right, wrapping around, are shaded",
        "The ten forbidden cells. Following them in order, (worker $0$, task $0$), (worker $0$, task $1$), (worker $1$, task $1$), $\\dots$, each shares a row or a column with the next, and the last, (worker $4$, task $0$), shares a column with the first: a cycle of length $10$.",
        (-1.0, 5.3, -0.4, 6.0), width=250)
for (i, j) in FORB:
    x, y = j, 4 - i
    f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")
for k in range(6):
    f.seg((0, k), (5, k), "given"); f.seg((k, 0), (k, 5), "given")
for k in range(5):
    text_at(f, (k + 0.5, 5.45), str(k), size=14)
    text_at(f, (-0.45, 4.5 - k), str(k), size=14)
keep(f)

# ---- wheel ----
rim = [deg(90 - 72 * k) for k in range(5)]
f = Fig("wheel", "A pentagon with a point at its center joined to all five corners",
        "The wheel: the hub, at the center, is joined to every vertex of the $5$-cycle, so once the hub has its color the rim uses the other three.",
        (-1.4, 1.4, -1.3, 1.35), width=200)
for k in range(5):
    f.seg(rim[k], rim[(k + 1) % 5], "key"); f.seg((0, 0), rim[k], "given")
for p in rim: f.dot(p)
f.dot((0, 0))
keep(f)

# ---- k5 ----
pent = [deg(90 - 72 * k) for k in range(5)]
red = [frozenset((k, (k + 1) % 5)) for k in range(5)]
blue = [frozenset((k, (k + 2) % 5)) for k in range(5)]
def tri_free(E):
    return not any(all(frozenset(e) in E for e in combinations(t, 2)) for t in combinations(range(5), 3))
assert tri_free(set(red)) and tri_free(set(blue)) and len(set(red) | set(blue)) == 10
f = Fig("k5", "Five points at the corners of a regular pentagon. The five sides are drawn in one color and the five diagonals, forming a star, in another",
        "A coloring of $K_5$ with no monochromatic triangle: the sides form one $5$-cycle and the diagonals another.",
        (-1.35, 1.35, -1.2, 1.35), width=200)
for e in red:
    a, b = sorted(e); f.seg(pent[a], pent[b], "key")
for e in blue:
    a, b = sorted(e); f.seg(pent[a], pent[b], "key2")
for p in pent: f.dot(p)
keep(f)

# ---- path4 ----
LAB = (2, 4, 1, 3)
assert sum(abs(LAB[i] - LAB[i + 1]) for i in range(3)) == 7
assert max(sum(abs(q[i] - q[i + 1]) for i in range(3)) for q in permutations(range(1, 5))) == 7
f = Fig("path4", "Four points in a row joined by three segments, labeled 2, 4, 1, 3 from left to right. The segments are marked 2, 3 and 2",
        "The labels $2,4,1,3$: the differences $2,3,2$ add up to $7$. The largest label sits inside the path, and the two largest are at the two inner vertices.",
        (-0.5, 3.5, -0.7, 0.8), width=260)
pts = [(k, 0) for k in range(4)]
for k in range(3):
    f.seg(pts[k], pts[k + 1], "given"); f.length(pts[k], pts[k + 1], str(abs(LAB[k] - LAB[k + 1])), side=-1)
for k in range(4): f.point(pts[k], str(LAB[k]), at=90)
keep(f)

# ---- grid23 ----
G = {(0, 0): 2, (0, 1): 6, (0, 2): 3, (1, 0): 5, (1, 1): 1, (1, 2): 4}
edges = [(a, b) for a in G for b in G if a < b and abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1]
assert len(edges) == 7
assert all((G[a] > 3) != (G[b] > 3) for a, b in edges)
assert sum(abs(G[a] - G[b]) for a, b in edges) == 23
f = Fig("grid23", "A grid of two rows and three columns. Top row: 2, 6, 3. Bottom row: 5, 1, 4. The cells holding 4, 5 and 6 are shaded",
        "Every two cells that share a side hold one label from $4,5,6$ (shaded) and one from $1,2,3$, and the middle cells, with three neighbors each, hold $6$ and $1$. The differences add up to $23$.",
        (-0.3, 3.3, -0.3, 2.3), width=210)
for (r, c), v in G.items():
    x, y = c, 1 - r
    if v > 3: f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")
for k in range(3): f.seg((0, k), (3, k), "given")
for k in range(4): f.seg((k, 0), (k, 2), "given")
for (r, c), v in G.items(): text_at(f, (c + 0.5, 1.5 - r), str(v), size=18)
keep(f)

# ---- hmmt ----
def common_ok(E, n):
    adj = {v: {u for u in range(n) if frozenset((u, v)) in E} for v in range(n)}
    return all(len(adj[v]) == 3 for v in range(n)) and all(len(adj[a] & adj[b]) in (0, 2) for a, b in combinations(range(n), 2))
twoK4 = {frozenset(e) for blk in ((0, 1, 2, 3), (4, 5, 6, 7)) for e in combinations(blk, 2)}
cubeV = [(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]
cubeE = {frozenset((i, j)) for i, j in combinations(range(8), 2) if sum(abs(a - b) for a, b in zip(cubeV[i], cubeV[j])) == 1}
assert common_ok(twoK4, 8) and common_ok(cubeE, 8) and len(cubeE) == 12
f = Fig("hmmt", "Left: two separate groups of four points, each group with all six lines between its points. Right: the eight corners and twelve edges of a cube",
        "The two road maps up to relabeling: two separate groups of four cities, each joined in all ways, and the cube. In both, every city has three roads and any two cities share $0$ or $2$ neighbors.",
        (-0.3, 6.6, -0.4, 3.4), width=380)
for off in ((0, 1.6), (0, 0)):
    sq = [add(off, p) for p in ((0, 0), (1.3, 0), (1.3, 1.3), (0, 1.3))]
    for a, b in combinations(range(4), 2): f.seg(sq[a], sq[b], "key" if off[1] else "key2")
    for p in sq: f.dot(p)
def C3(v): x, y, z = v; return (3.9 + 1.7 * x + 0.75 * z, 0.2 + 1.7 * y + 0.75 * z)
for e in sorted(cubeE, key=sorted):
    i, j = sorted(e); f.seg(C3(cubeV[i]), C3(cubeV[j]), "given")
for v in cubeV: f.dot(C3(v))
keep(f)

# ---- islands ----
BR = [(0, 1), (0, 2), (0, 3), (1, 2), (1, 4), (2, 5), (3, 4), (3, 6), (4, 7), (5, 6), (5, 7), (6, 7)]
adj = {v: {u for e in BR for u in e if v in e and u != v} for v in range(8)}
assert all(len(adj[v]) == 3 for v in range(8))
def hamcycle(vs):
    vs = list(vs); s = vs[0]
    return any(all(q[i + 1] in adj[q[i]] for i in range(len(q) - 1)) and q[0] in adj[q[-1]]
               for q in ((s,) + p for p in permutations(vs[1:])))
assert all(hamcycle([u for u in range(8) if u != v]) for v in range(8))
pos = {0: (0, 2.2), 1: (-1.6, 1.1), 2: (1.6, 1.1), 3: (0, 0.9), 4: (-1.6, -0.6), 5: (1.6, -0.6), 6: (0.7, -0.4), 7: (0, -1.6)}
f = Fig("islands", "Eight points labeled 0 to 7, each joined to exactly three others by twelve segments in all",
        "Twelve bridges, three at each island. Whichever island is lost, the other seven still lie on one tour.",
        (-2.2, 2.2, -2.1, 2.7), width=240)
for a, b in BR: f.seg(pos[a], pos[b], "given")
for v, p in pos.items(): f.point(p, str(v), toward=(0, 0.3))
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- tree7 (e-degree) ----
def decode(code):
    n = len(code) + 2; d = {v: 1 + code.count(v) for v in range(1, n + 1)}; E = []
    for c in code:
        leaf = min(v for v in d if d[v] == 1); E.append((leaf, c)); d[c] -= 1; del d[leaf]
    E.append(tuple(sorted(d))); return E
E7 = decode([1, 2, 1, 3, 4])
assert sum(1 in e for e in E7) == 3 and len(E7) == 6
f = Fig("tree7", "A tree on the vertices 1 to 7 in which vertex 1 is joined to 2, 3 and 5; 2 is joined to 6, 3 to 4, and 4 to 7",
        "The tree of the sequence $1,2,1,3,4$, in which $1$ appears twice: vertex $1$ has degree $3$.",
        (-2.4, 3.4, -1.5, 1.6), width=300)
P7 = {1: (0, 0), 5: (0, 1), 2: (-1, -0.5), 6: (-2, -0.5), 3: (1, -0.5), 4: (2, -0.5), 7: (3, -0.5)}
for a, b in E7: f.seg(P7[a], P7[b], "key" if 1 in (a, b) else "given")
for v, p in P7.items(): f.point(p, str(v), at=0 if v == 5 else 270)
keep(f)

# ---- parity (e-cmimc20) ----
XX = [add((0, 0), mul(deg(45 + 90 * k), 1)) for k in range(4)]; YY = [add((3.6, 0), mul(deg(180 + 120 * k), 0.95)) for k in range(3)]
G = [0] * 4 + [1] * 3; ALL = XX + YY
assert all((sum(G[a] == G[b] for a, b in combinations(t, 2))) % 2 for t in combinations(range(7), 3))
f = Fig("parity", "Seven points in two groups, one of four and one of three. Points in the same group are joined by heavy lines, points in different groups by dashed lines",
        "Seven vertices in two classes: marking every edge inside a class (heavy) and none between the classes (dashed) gives each triangle one or three marked edges.",
        (-1.1, 4.8, -1.1, 1.1), width=380)
for a, b in combinations(range(7), 2): f.seg(ALL[a], ALL[b], "key" if G[a] == G[b] else "aux")
for p in ALL: f.dot(p, 3.6)
keep(f)

# ---- grid88 (e-aime26) ----
f = Fig("grid88", "An eight by eight board colored like a checkerboard, with the inner six by six square outlined",
        "The construction: the shaded cells hold $33,\\dots,64$, the largest of them inside the outlined $6\\times6$ square and the smallest in the corners; the plain cells hold $1,\\dots,32$, the smallest inside.",
        (-0.2, 8.2, -0.2, 8.2), width=250)
hi = [(x, y) for x in range(8) for y in range(8) if (x + y) % 2 == 0]
inn = [c for c in hi if 1 <= c[0] <= 6 and 1 <= c[1] <= 6]; cor = [c for c in hi if c[0] in (0, 7) and c[1] in (0, 7)]
assert (len(hi), len(inn), len(cor)) == (32, 18, 2)
for x, y in hi: f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")
for k in range(9): f.seg((0, k), (8, k)); f.seg((k, 0), (k, 8))
for a, b in (((1, 1), (7, 1)), ((7, 1), (7, 7)), ((7, 7), (1, 7)), ((1, 7), (1, 1))): f.seg(a, b, "key")
keep(f)

# ---- cycle6, path6, path5 (p-cycle6, p-path6, r-path5) ----
def score(L, closed): return sum(abs(L[i] - L[(i + 1) % len(L)]) for i in range(len(L) - (not closed)))
C6 = [4, 1, 5, 2, 6, 3]
assert score(C6, True) == 18 == max(score((6,) + p, True) for p in permutations(range(1, 6)))
f = Fig("cycle6", "A hexagon with the labels 4, 1, 5, 2, 6, 3 at its vertices and the differences 3, 4, 3, 4, 3, 1 on its sides",
        "The labels $4,1,5,2,6,3$ around the cycle, with the differences on the edges: $3+4+3+4+3+1=18$.",
        (-1.5, 1.5, -1.45, 1.45), width=250)
H6 = [deg(120 - 60 * k) for k in range(6)]
D6 = [abs(C6[k] - C6[(k + 1) % 6]) for k in range(6)]; assert D6 == [3, 4, 3, 4, 3, 1]
for k in range(6): f.seg(H6[k], H6[(k + 1) % 6]); text_at(f, mul(add(H6[k], H6[(k + 1) % 6]), 0.36), str(D6[k]), 14)
for k in range(6): f.dot(H6[k], 4); text_at(f, mul(H6[k], 1.25), str(C6[k]), 17)
keep(f)
for name, L, best in (("path6", [3, 5, 1, 6, 2, 4], 17), ("path5", [2, 4, 1, 5, 3], 11)):
    n = len(L); D = [abs(a - b) for a, b in zip(L, L[1:])]
    assert score(L, False) == best == max(score(p, False) for p in permutations(range(1, n + 1)))
    f = Fig(name, f"A path of {n} vertices labeled {', '.join(map(str, L))}, with the differences {', '.join(map(str, D))} below its edges",
            f"The labels ${','.join(map(str, L))}$ along the path, with the differences below the edges: ${'+'.join(map(str, D))}={best}$.",
            (-0.4, n - 0.6, -0.7, 0.7), width=70 * n)
    f.seg((0, 0), (n - 1, 0))
    for k in range(n): f.dot((k, 0), 4); text_at(f, (k, 0.36), str(L[k]), 17)
    for k in range(n - 1): text_at(f, (k + 0.5, -0.3), str(D[k]), 14)
    keep(f)

# ---- k56 (r-mantel) ----
f = Fig("k56", "Five points in a row above six points in a row, with every upper point joined to every lower point",
        "The complete bipartite graph with parts of $5$ and $6$ vertices: $30$ edges and no triangle.", (-0.3, 5.3, -0.3, 2.3), width=320)
U5 = [(k + 0.5, 2) for k in range(5)]; W6 = [(k, 0) for k in range(6)]
assert len(U5) * len(W6) == 30
for a in U5:
    for b in W6: f.seg(a, b)
for p in U5 + W6: f.dot(p, 4)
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
P = {f"~{i}": deg(90 - 72 * i) for i in range(5)}
keep(draw("e-k5", "Five vertices; the five sides of the pentagon are red and the five diagonals are blue", "A red $5$-cycle leaves a blue $5$-cycle.", P, key2="~0-~1-~2-~3-~4-~0", key="~0-~2-~4-~1-~3-~0", names={k: "" for k in P}))
P = {f"a{i}": (0, 3 - i * 1.0) for i in range(4)} | {f"b{i}": (3, 3.5 - i * 1.0) for i in range(5)}
keep(draw("c-mantel", "Four vertices on the left and five on the right; every left vertex is joined to every right one", "The $4\\cdot5=20$ edges between the two parts.", P, given=" ".join(f"a{i}-b{j}" for i in range(4) for j in range(5)), names={k: "" for k in P}))
P = {f"~{i}": p for i, p in enumerate([(0, 1), (1, 1), (1, 0), (0, 0)])}; w4 = [1, 3, 2, 4]; assert sum(abs(w4[i] - w4[i - 1]) for i in range(4)) == 8
keep(draw("c-cycle", "A square with 1, 3, 2, 4 at its vertices and the differences 2, 1, 2, 3 at its sides", "The order $1,3,2,4$ has the differences $2+1+2+3=8$.", P, given="~0-~1-~2-~3-~0", names={k: "" for k in P}, tags=[(P[f"~{i}"], str(w4[i]), a) for i, a in enumerate((135, 45, -45, -135))], lens="~0-~1=2; ~1-~2=1; ~2-~3=2; ~3-~0=3"))
P = {f"~{i}": deg(90 - 60 * i) for i in range(6)}; red = lambda i, j: (i < 3) == (j < 3)
keep(draw("p-goodman", "Six vertices in two groups of three; the two triangles inside the groups are red, all nine edges between the groups are blue", "Two red triangles, and no blue triangle.", {f"~{i}": ((0, 1.0 - i) if i == 1 else (.55 * (-1 if i < 3 else 1) + (0 if i < 3 else 2.6), (1.0 - i % 3) * 1.25)) if i not in (1, 4) else ((-1.3, 0) if i == 1 else (4.4, 0)) for i in range(6)}, key2="~0-~1-~2-~0 ~3-~4-~5-~3", key="~0-~3 ~0-~5 ~2-~3 ~2-~5 ~0-~4 ~2-~4 ~1-~3 ~1-~5", names={f"~{i}": "" for i in range(6)}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/c3_08.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
