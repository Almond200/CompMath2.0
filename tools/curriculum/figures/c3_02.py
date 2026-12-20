#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.2 (Advanced Inclusion-Exclusion and Restricted Permutations):
venn235  - the integers 1 to 1000 by divisibility by 2, 3 and 5, with the count of each region;
squares3 - 2001 AIME II 9: the four 2 x 2 squares of the 3 x 3 grid, two adjacent and two diagonal;
k6       - 2017 CMIMC 5: six points with all fifteen segments;
paths    - 2018 AIME I 9: the pairs with sum 16 and the pairs with sum 24 as a graph on 1, ..., 20;
corners  - 2004 HMMT February C2: the 8 x 8 board with its four corner squares forbidden;
checker  - 2020 HMMT February C4: the 8 x 8 checkerboard;
blocks5  - 2007 AMC 10B 20: three blocks of the 5 x 5 square in different rows and columns;
stair    - the staircase board of seven forbidden cells in a 4 x 4 grid;
grid44   - 2005 HMMT February C4: one placement of four purple and four green balls;
table9   - 2011 AIME II 12: nine chairs around a round table;
chairs   - 2020 AIME II 9: the six chairs and the order before the break;
board3   - 2019 SMT Discrete 9: one coloring with a one-colored row and a one-colored column.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.02-figures.js.

usage: python3 tools/curriculum/figures/c3_02.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.2"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.02-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def grid(f, ox, oy, rows, cols, entries=None, shade=(), size=16, role="given"):
    for (r, c) in shade:
        y0 = oy + rows - r - 1
        f.poly([(ox + c, y0), (ox + c + 1, y0), (ox + c + 1, y0 + 1), (ox + c, y0 + 1)], "ff")
    for c in range(cols + 1): f.seg((ox + c, oy), (ox + c, oy + rows), role)
    for r in range(rows + 1): f.seg((ox, oy + r), (ox + cols, oy + r), role)
    if entries:
        for r in range(rows):
            for c in range(cols):
                v = entries[r][c]
                if v not in (None, ""): text_at(f, (ox + c + 0.5, oy + rows - r - 0.5), str(v), size)

# ---- venn235 ----
reg = {}
for x in range(1, 1001):
    key = tuple(x % p == 0 for p in (2, 3, 5)); reg[key] = reg.get(key, 0) + 1
assert reg[(True, True, True)] == 33 and sum(v for k, v in reg.items() if sum(k) == 2) == 233
f = Fig("venn235", "Three overlapping circles labelled divisible by 2, by 3 and by 5 inside a rectangle. The counts in the regions are: only 2, 267; only 3, 134; only 5, 67; 2 and 3 only, 133; 2 and 5 only, 67; 3 and 5 only, 33; all three, 33; outside, 266",
        "The integers from $1$ to $1000$ by divisibility by $2$, $3$ and $5$. The regions in exactly two circles hold $133+67+33=233$ integers.",
        (-3.2, 3.2, -3.0, 3.3), width=360)
C2, C3, C5 = (-0.75, 0.55), (0.75, 0.55), (0.0, -0.75)
R = 1.45
f.seg((-3.0, -2.8), (3.0, -2.8)); f.seg((3.0, -2.8), (3.0, 3.1)); f.seg((3.0, 3.1), (-3.0, 3.1)); f.seg((-3.0, 3.1), (-3.0, -2.8))
for c in (C2, C3, C5): f.circle(c, R, "key")
spots = {(True, False, False): (-1.45, 0.95), (False, True, False): (1.45, 0.95), (False, False, True): (0.0, -1.65),
         (True, True, False): (0.0, 1.2), (True, False, True): (-0.95, -0.55), (False, True, True): (0.95, -0.55),
         (True, True, True): (0.0, 0.1), (False, False, False): (-2.45, -2.35)}
for k, p in spots.items(): text_at(f, p, str(reg[k]), 15)
for c, t, d in ((C2, "2", (-1.35, 1.35)), (C3, "3", (1.35, 1.35)), (C5, "5", (1.35, -1.6))):
    text_at(f, add(c, d), t, 17, italic=False)
keep(f)

# ---- squares3 ----
f = Fig("squares3", "Four 3 by 3 grids. In each, one 2 by 2 square is outlined: top left, top right, bottom left and bottom right. The top left and top right squares share two cells; the top left and bottom right share only the center cell",
        "The four $2\\times2$ squares of the $3\\times3$ grid. Two that are side by side share two cells; two that are diagonal share only the center.",
        (-0.3, 15.3, -0.3, 3.3), width=440)
for k, (r0, c0) in enumerate(((0, 0), (0, 1), (1, 0), (1, 1))):
    ox = 4 * k
    grid(f, ox, 0, 3, 3, shade=[(r0 + a, c0 + b) for a in (0, 1) for b in (0, 1)])
    y0, y1 = 3 - r0 - 2, 3 - r0
    for a_, b_ in (((ox + c0, y0), (ox + c0 + 2, y0)), ((ox + c0 + 2, y0), (ox + c0 + 2, y1)), ((ox + c0 + 2, y1), (ox + c0, y1)), ((ox + c0, y1), (ox + c0, y0))):
        f.seg(a_, b_, "key")
keep(f)

# ---- k6 ----
P6 = [(math.cos(math.radians(90 + 60 * k)), math.sin(math.radians(90 + 60 * k))) for k in range(6)]
f = Fig("k6", "Six points at the vertices of a regular hexagon, with all fifteen segments joining them drawn",
        "Six points, no three in a line, and the fifteen segments joining them. Five of the segments are to be colored red.",
        (-1.3, 1.3, -1.3, 1.3), width=230)
for a, b in itertools.combinations(range(6), 2): f.seg(P6[a], P6[b])
for p in P6: f.dot(p, 4.0)
keep(f)

# ---- paths: the 16- and 24-pairs ----
pairs16 = [(a, 16 - a) for a in range(1, 8)]
pairs24 = [(b, 24 - b) for b in range(4, 12)]
adj = {v: [] for v in range(1, 21)}
for a, b in pairs16 + pairs24: adj[a].append(b); adj[b].append(a)
comps, seen = [], set()
for v in range(1, 21):
    if v in seen or not adj[v]: continue
    stack, comp = [v], []
    while stack:
        u = stack.pop()
        if u in seen: continue
        seen.add(u); comp.append(u); stack += adj[u]
    comps.append(comp)
assert sorted(len(c) for c in comps) == [2, 3, 5, 5, 5] and all(len(adj[v]) <= 2 for v in adj)
def order(comp):
    ends = [v for v in comp if len(adj[v]) == 1]
    path, prev, cur = [], None, max(ends)
    while cur is not None:
        path.append(cur); nxt = [w for w in adj[cur] if w != prev]; prev, cur = cur, (nxt[0] if nxt else None)
    return path
rows = [order(c) for c in sorted(comps, key=lambda c: (-len(c), min(c)))]
f = Fig("paths", "Five paths of numbers. 17, 7, 9, 15, 1; 18, 6, 10, 14, 2; 19, 5, 11, 13, 3; 20, 4, 12; and 16, 8. Consecutive numbers in a path have sum 24 (orange) or sum 16 (in the book's colour), alternating",
        "The pairs with sum $16$ (in the book's colour) and with sum $24$ (orange) form five paths in which the two kinds alternate. A set needs one edge of each kind.",
        (-0.6, 9.0, -5.2, 0.6), width=420)
for i, row in enumerate(rows):
    y = -1.2 * i
    for j, v in enumerate(row):
        p = (2 * j, y)
        if j:
            role = "key" if row[j - 1] + v == 16 else "key2"
            assert row[j - 1] + v in (16, 24)
            f.seg((2 * (j - 1) + 0.38, y), (2 * j - 0.38, y), role)
        text_at(f, p, str(v), 16)
keep(f)

# ---- corners ----
f = Fig("corners", "An 8 by 8 board with its four corner squares shaded",
        "The $8\\times8$ board; the four shaded corner squares may not be marked.",
        (-0.3, 8.3, -0.3, 8.3), width=230)
grid(f, 0, 0, 8, 8, shade=[(0, 0), (0, 7), (7, 0), (7, 7)])
keep(f)

# ---- checker ----
f = Fig("checker", "An 8 by 8 checkerboard with alternating shaded and unshaded squares",
        "The $8\\times8$ checkerboard; the shaded squares are the black ones.",
        (-0.3, 8.3, -0.3, 8.3), width=230)
grid(f, 0, 0, 8, 8, shade=[(r, c) for r in range(8) for c in range(8) if (r + c) % 2 == 1])
keep(f)

# ---- blocks5 ----
f = Fig("blocks5", "A 5 by 5 square of blocks with three blocks shaded, no two in the same row or column",
        "Three blocks of the $5\\times5$ square, no two in a row or a column.",
        (-0.3, 5.3, -0.3, 5.3), width=180)
grid(f, 0, 0, 5, 5, shade=[(0, 1), (2, 4), (3, 0)])
keep(f)

# ---- stair ----
B = {(i, i) for i in range(4)} | {(i, i + 1) for i in range(3)}
f = Fig("stair", "A 4 by 4 grid in which seven cells are shaded: the four diagonal cells and the three cells just to the right of the diagonal, forming a staircase",
        "The forbidden board: person $i$ may not take job $i$ or job $i+1$. The seven cells form a staircase in which each cell attacks the next.",
        (-1.0, 4.3, -0.3, 5.0), width=210)
grid(f, 0, 0, 4, 4, shade=sorted(B))
for i in range(4):
    text_at(f, (-0.5, 3.5 - i), str(i + 1), 15); text_at(f, (i + 0.5, 4.5), str(i + 1), 15)
keep(f)

# ---- grid44 ----
Pp = [0, 1, 2, 3]; Gq = [1, 0, 3, 2]
assert all(Pp[i] != Gq[i] for i in range(4))
E = [["" for _ in range(4)] for _ in range(4)]
for i in range(4): E[i][Pp[i]] = "P"; E[i][Gq[i]] = "G"
f = Fig("grid44", "A 4 by 4 grid with a P (purple) in each diagonal cell and a G (green) in the cells (1,2), (2,1), (3,4) and (4,3)",
        "One placement: $P$ for purple and $G$ for green, one of each in every row and every column.",
        (-0.3, 4.3, -0.3, 4.3), width=170)
grid(f, 0, 0, 4, 4, E)
keep(f)

# ---- table9 ----
f = Fig("table9", "A round table with nine chairs equally spaced around it",
        "The round table with its nine chairs.",
        (-1.6, 1.6, -1.6, 1.6), width=200)
f.circle((0, 0), 1.0)
for k in range(9):
    p = (1.3 * math.cos(math.radians(90 + 40 * k)), 1.3 * math.sin(math.radians(90 + 40 * k)))
    f.circle(p, 0.14, "key")
keep(f)

# ---- chairs ----
names = ["A", "B", "C", "D", "E", "F"]
f = Fig("chairs", "A row of six chairs with Ayako, Billy, Carlos, Dahlia, Ehuang and Frank, labelled A to F, seated in order before the break",
        "Before the break: $A,B,C,D,E,F$ in that order. The five pairs of neighbours may not be neighbours afterwards.",
        (-0.3, 6.3, -0.3, 1.3), width=300)
grid(f, 0, 0, 1, 6, [names], size=17)
keep(f)

# ---- board3 ----
G = [[0, 0, 0], [1, 0, 2], [2, 0, 1]]
assert G[0][0] == G[0][1] == G[0][2] and G[0][1] == G[1][1] == G[2][1]
f = Fig("board3", "A 3 by 3 board colored with three colors, labelled 1, 2 and 3: the top row is all color 1 and the middle column is all color 1",
        "One coloring that counts: the top row and the middle column are each one color (here the same one).",
        (-0.3, 3.3, -0.3, 3.3), width=150)
grid(f, 0, 0, 3, 3, [[str(v + 1) for v in r] for r in G], shade=[(0, 0), (0, 1), (0, 2), (1, 1), (2, 1)])
keep(f)

js = ("// Generated by tools/curriculum/figures/c3_02.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
