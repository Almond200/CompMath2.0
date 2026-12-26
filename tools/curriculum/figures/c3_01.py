#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.1 (Advanced Enumeration and Multi-Constraint Casework):
margins  - the five 0/1 fillings of a 3 x 3 grid with row sums 2, 1, 1 and column sums 2, 1, 1,
           grouped by their first row (opening);
profiles - 1997 AIME 8: the three kinds of second row against a fixed first row, with the remaining
           column capacities under each;
pennies  - 2019 MMATHS 12: a 5 x 5 grid with two heads in each row and column (one example);
lines4   - 1993 AHSME 28: the 16 points of the 4 x 4 grid and the fourteen lines through three or more of them;
sides    - 2017 AIME I 1: a triangle with 3, 4 and 5 extra points on its sides;
grid5    - 2017 AMC 10A 23: the 25 points with one triangle;
cube27   - 2014 SMT Advanced 5: the 27 points with coordinates in {-1, 0, 1};
layers   - 2018 CMIMC 2: the three horizontal layers of the 3 x 3 x 3 cube, with a row, a column and a
           vertical line marked;
smt13    - 2013 SMT General 25: the 3 x 6 grid with its two halves;
zigzag   - 2002 HMMT Advanced 6 for an octagon: the forced arrangement 1, 3, 5, 7, 8, 6, 4, 2;
maxima   - 2023 HMMT February C6: a labeling with all five digits recorded;
gon24    - 2025 AIME II 11: the 24 vertices with one admissible set of 12 chords (step 3);
sum7     - 2019 HMMT February C9: one filling with row and column sums 7;
hmmt8    - 2021 HMMT February C8: the 8 x 8 grid with one 2 x 2 block filled;
desks    - 2004 HMMT February C9: one admissible arrangement of occupied desks;
medians  - 2017 AIME I 11: one arrangement with row medians 3, 5, 7.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.01-figures.js.

usage: python3 tools/curriculum/figures/c3_01.py [--check]
"""
import itertools, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def grid(f, ox, oy, rows, cols, entries=None, shade=(), heavy_v=(), size=16, role="given"):
    """A rows x cols grid with its lower left corner at (ox, oy); entries[r][c] is drawn in cell (r, c),
    row 0 at the top. Cells in `shade` are filled. Vertical lines after the columns in heavy_v are key."""
    for (r, c) in shade:
        y0 = oy + rows - r - 1
        f.poly([(ox + c, y0), (ox + c + 1, y0), (ox + c + 1, y0 + 1), (ox + c, y0 + 1)], "ff")
    for c in range(cols + 1):
        f.seg((ox + c, oy), (ox + c, oy + rows), "key" if c in heavy_v else role)
    for r in range(rows + 1): f.seg((ox, oy + r), (ox + cols, oy + r), role)
    if entries:
        for r in range(rows):
            for c in range(cols):
                v = entries[r][c]
                if v is not None and v != "": text_at(f, (ox + c + 0.5, oy + rows - r - 0.5), str(v), size)

# ---- margins: row sums 2,1,1 and column sums 2,1,1 ----
def fills(rs, cs):
    out = []
    for rows in itertools.product(*[[r for r in itertools.product((0, 1), repeat=len(cs)) if sum(r) == s] for s in rs]):
        if all(sum(row[j] for row in rows) == cs[j] for j in range(len(cs))): out.append(rows)
    return out
M = fills((2, 1, 1), (2, 1, 1))
assert len(M) == 5 and sorted(sum(1 for m in M if m[0] == r) for r in {m[0] for m in M}) == [1, 2, 2]
order = sorted(M, key=lambda m: (-m[0][0], -m[0][1], m[1]))
f = Fig("margins", "Five 3 by 3 grids of zeros and ones, each with row sums 2, 1, 1 and column sums 2, 1, 1. The first two have first row 1 1 0, the next two have first row 1 0 1, and the last has first row 0 1 1. The first row of each grid is shaded",
        "The five fillings with row sums $2,1,1$ and column sums $2,1,1$, grouped by the first row (shaded). The rows $110$ and $101$ each have two completions; the row $011$ has one.",
        (-0.3, 19.5, -1.6, 3.3), width=460)
xs = [0, 3.6, 8.0, 11.6, 16.0]
for x0, m in zip(xs, order):
    grid(f, x0, 0, 3, 3, m, shade=[(0, 0), (0, 1), (0, 2)], size=15)
for x0, t in ((3.3, "2"), (11.3, "2"), (17.5, "1")):
    text_at(f, (x0, -0.85), t, 15)
keep(f)

# ---- profiles: 1997 AIME 8 ----
caps_after = []
for row2 in ([1, 1, 0, 0], [1, 0, 1, 0], [0, 0, 1, 1]):
    caps_after.append([2 - 1 - row2[0], 2 - 1 - row2[1], 2 - row2[2], 2 - row2[3]])
assert caps_after == [[0, 0, 2, 2], [0, 1, 1, 2], [1, 1, 1, 1]]
f = Fig("profiles", "Three 2 by 4 grids. In each, the first row has ones in columns 1 and 2. The second row has ones in columns 1 and 2 in the first grid, in columns 1 and 3 in the second, and in columns 3 and 4 in the third. Under each column is the number of ones it still needs: 0 0 2 2, then 0 1 1 2, then 1 1 1 1",
        "Three kinds of second row against the first row $1100$, with the number of ones each column still needs written below it. The profiles are two $0$s and two $2$s, then one each of $0$, $2$ and two $1$s, then four $1$s.",
        (-0.3, 14.6, -1.6, 2.3), width=460)
for x0, row2, cap in zip((0, 5, 10), ([1, 1, 0, 0], [1, 0, 1, 0], [0, 0, 1, 1]), caps_after):
    grid(f, x0, 0, 2, 4, [[1, 1, 0, 0], row2], shade=[(0, 0), (0, 1)], size=15)
    for c, v in enumerate(cap): text_at(f, (x0 + c + 0.5, -0.8), str(v), 14)
keep(f)

# ---- pennies: 2019 MMATHS 12 ----
P = [[1, 1, 0, 0, 0], [1, 0, 1, 0, 0], [0, 1, 0, 1, 0], [0, 0, 1, 0, 1], [0, 0, 0, 1, 1]]
assert all(sum(r) == 2 for r in P) and all(sum(P[i][j] for i in range(5)) == 2 for j in range(5))
f = Fig("pennies", "A 5 by 5 grid of pennies, each marked H for heads or T for tails, with exactly two H in every row and every column",
        "One arrangement of the $25$ pennies with two heads in each row and each column.",
        (-0.3, 5.3, -0.3, 5.3), width=230)
grid(f, 0, 0, 5, 5, [["H" if v else "T" for v in r] for r in P], shade=[(i, j) for i in range(5) for j in range(5) if P[i][j]], size=15)
keep(f)

# ---- lines4: 1993 AHSME 28 ----
pts = [(x, y) for x in range(4) for y in range(4)]
lines = []
for a, b in itertools.combinations(pts, 2):
    on = sorted(p for p in pts if (b[0] - a[0]) * (p[1] - a[1]) == (b[1] - a[1]) * (p[0] - a[0]))
    if len(on) >= 3 and on not in lines: lines.append(on)
assert len(lines) == 14 and sum(math.comb(len(l), 3) for l in lines) == 44
f = Fig("lines4", "The 16 points of a 4 by 4 grid. Drawn through them are the four rows and four columns of four points, the two long diagonals of four points, and four short diagonals of three points each",
        "The fourteen lines through three or more points of the $4\\times4$ grid: four rows and four columns (in the book's color), the two diagonals of four points and the four of three points (orange). They hold $16+16+8+4=44$ collinear triples.",
        (-0.6, 3.6, -0.6, 3.6), width=250)
for l in lines:
    a, b = l[0], l[-1]
    role = "key" if a[0] == b[0] or a[1] == b[1] else "key2"
    f.seg(a, b, role)
for p in pts: f.dot(p, 4.0)
keep(f)

# ---- sides: 2017 AIME I 1 ----
A, B, C = (0.0, 0.0), (6.0, 0.0), (2.2, 4.6)
f = Fig("sides", "Triangle ABC with three extra points on side AB, four on side BC and five on side CA, all drawn as dots",
        "The $15$ points: the vertices, $3$ points inside $\\overline{AB}$, $4$ inside $\\overline{BC}$ and $5$ inside $\\overline{CA}$.",
        (-1.2, 7.2, -1.2, 5.8), width=300)
f.seg(A, B); f.seg(B, C); f.seg(C, A)
for (P1, P2, k) in ((A, B, 3), (B, C, 4), (C, A, 5)):
    for i in range(1, k + 1): f.dot(lerp(P1, P2, i / (k + 1)), 3.6)
f.point(A, "A", toward=(3, 2)); f.point(B, "B", toward=(3, 2)); f.point(C, "C", toward=(3, 2))
keep(f)

# ---- grid5: 2017 AMC 10A 23 ----
f = Fig("grid5", "The 25 points (i, j) with i and j from 1 to 5, with one triangle drawn on three of them",
        "The $25$ points $(i,j)$ with $1\\le i,j\\le5$ and one of the triangles.",
        (0.4, 5.6, 0.4, 5.6), width=230)
tri = [(1, 2), (4, 1), (3, 5)]
assert (tri[1][0] - tri[0][0]) * (tri[2][1] - tri[0][1]) != (tri[1][1] - tri[0][1]) * (tri[2][0] - tri[0][0])
f.poly(tri, "ff")
for i in range(3): f.seg(tri[i], tri[(i + 1) % 3], "key")
for x in range(1, 6):
    for y in range(1, 6): f.dot((x, y), 3.6)
keep(f)

# ---- cube27: 2014 SMT ----
def proj(p): x, y, z = p; return (x + 0.45 * y, z + 0.32 * y)
f = Fig("cube27", "The 27 points with all coordinates in the set minus one, zero, one, drawn in perspective inside the dashed edges of a cube",
        "The $27$ points whose coordinates are all in $\\{-1,0,1\\}$, inside the cube they span (dashed).",
        (-1.8, 1.8, -1.6, 1.7), width=250)
corners = list(itertools.product((-1, 1), repeat=3))
for a, b in itertools.combinations(corners, 2):
    if sum(1 for i in range(3) if a[i] != b[i]) == 1: f.seg(proj(a), proj(b), "aux")
for p in itertools.product((-1, 0, 1), repeat=3): f.dot(proj(p), 3.4)
keep(f)

# ---- layers: 2018 CMIMC 2 ----
f = Fig("layers", "Three 3 by 3 grids side by side, labeled bottom, middle and top: the three horizontal layers of a 3 by 3 by 3 cube. A row of the bottom layer and a column of the middle layer are shaded, and the same corner cell is shaded in all three layers to show one vertical line",
        "The three horizontal layers of the cube. A line of three cubes is a row of a layer (shaded in the bottom layer), a column of a layer (shaded in the middle layer) or the same cell in all three layers (the shaded corner).",
        (-0.3, 11.4, -1.5, 3.3), width=430)
shades = [[(2, 0), (2, 1), (2, 2), (0, 2)], [(0, 1), (1, 1), (2, 1), (0, 2)], [(0, 2)]]
for k, (x0, name) in enumerate(((0, "bottom"), (4, "middle"), (8, "top"))):
    grid(f, x0, 0, 3, 3, shade=shades[k])
    text_at(f, (x0 + 1.5, -0.8), name, 15)
keep(f)

# ---- smt13: 3 x 6 grid ----
f = Fig("smt13", "A 3 by 6 grid of empty cells, with a heavy vertical line separating the first three columns from the last three",
        "The $3\\times6$ grid; each half, outlined by the heavy line, holds $1$ through $9$ once.",
        (-0.3, 6.3, -0.3, 3.3), width=300)
grid(f, 0, 0, 3, 6, heavy_v=(0, 3, 6))
keep(f)

# ---- zigzag: the octagon ----
n = 8
seq = [1, 3, 5, 7, 8, 6, 4, 2]
assert all(abs(seq[i] - seq[(i + 1) % n]) <= 2 for i in range(n))
f = Fig("zigzag", "A regular octagon with the numbers 1, 3, 5, 7, 8, 6, 4, 2 at its vertices in order around it",
        "The octagon with $1$ at the top: once $2$ and $3$ sit beside $1$, the odd numbers run down one side, the even numbers down the other, and $7$ and $8$ meet at the bottom.",
        (-1.6, 1.6, -1.6, 1.6), width=240)
V = [(math.cos(math.radians(90 - 45 * k)), math.sin(math.radians(90 - 45 * k))) for k in range(n)]
for k in range(n): f.seg(V[k], V[(k + 1) % n], "key" if seq[k] + seq[(k + 1) % n] in (3, 4) else "given")
for k in range(n):
    f.dot(V[k], 3.6); text_at(f, mul(V[k], 1.27), str(seq[k]), 17)
keep(f)

# ---- maxima: 2023 HMMT February C6 ----
G = [[5, 2, 3], [4, 2, 1], [1, 1, 1]]
rmax = [max(r) for r in G]; cmax = [max(G[i][j] for i in range(3)) for j in range(3)]
assert sorted(set(rmax + cmax)) == [1, 2, 3, 4, 5]
f = Fig("maxima", "A 3 by 3 grid with rows 5 2 3, then 4 2 1, then 1 1 1. The row maxima 5, 4, 1 are written to the right and the column maxima 5, 2, 3 below",
        "A labeling in which every digit is recorded: the row maxima ($5,4,1$, right) and the column maxima ($5,2,3$, below).",
        (-0.3, 4.3, -1.3, 3.3), width=210)
grid(f, 0, 0, 3, 3, G)
for i, v in enumerate(rmax): text_at(f, (3.6, 2.5 - i), str(v), 15)
for j, v in enumerate(cmax): text_at(f, (j + 0.5, -0.65), str(v), 15)
keep(f)

# ---- gon24: 2025 AIME II 11 ----
n = 24
W24 = [(math.cos(2 * math.pi * k / n), math.sin(2 * math.pi * k / n)) for k in range(n)]
chords = []
used = set()
for k in range(n):
    if k in used: continue
    j = (k + 3) % n
    assert j not in used
    chords.append((k, j)); used |= {k, j}
assert len(chords) == 12 and len(used) == 24
f = Fig("gon24", "The 24 vertices of a regular 24-gon on a dashed circle, joined in pairs by 12 chords of equal length, each joining vertices three steps apart",
        "The vertices of the regular $24$-gon and one admissible set of $12$ equal chords, each joining vertices three steps apart.",
        (-1.3, 1.3, -1.3, 1.3), width=260)
f.circle((0, 0), 1, "aux")
for a, b in chords: f.seg(W24[a], W24[b], "key")
for p in W24: f.dot(p, 3.2)
keep(f)

# ---- sum7: 2019 HMMT February C9 ----
S7 = [[1, 2, 4], [2, 4, 1], [4, 1, 2]]
assert all(sum(r) == 7 for r in S7) and all(sum(S7[i][j] for i in range(3)) == 7 for j in range(3))
f = Fig("sum7", "A 3 by 3 grid with rows 1 2 4, then 2 4 1, then 4 1 2: every row and column sums to 7",
        "One filling: every row and every column sums to $7$, and no nonzero number repeats in a row or a column.",
        (-0.3, 3.3, -0.3, 3.3), width=150)
grid(f, 0, 0, 3, 3, S7)
keep(f)

# ---- hmmt8: 8 x 8 grid ----
f = Fig("hmmt8", "An 8 by 8 grid of empty cells; in the top left 2 by 2 block the letters H, M, M and T are written, and the block is shaded",
        "The $8\\times8$ grid. Every $2\\times2$ block, such as the shaded one, must hold $H$, $M$, $M$ and $T$ in some order.",
        (-0.3, 8.3, -0.3, 8.3), width=300)
E = [[None] * 8 for _ in range(8)]; E[0][0], E[0][1], E[1][0], E[1][1] = "H", "M", "M", "T"
grid(f, 0, 0, 8, 8, E, shade=[(0, 0), (0, 1), (1, 0), (1, 1)], size=15)
keep(f)

# ---- desks: 2004 HMMT February C9 ----
R_, C_ = {1, 3}, {4}
D = [[1 if (r in R_ or c in C_) else 0 for c in range(5)] for r in range(5)]
def admissible(S):
    for r in range(5):
        for c in range(5):
            if S[r][c] and not (all(S[r][k] for k in range(5) if k != c) or all(S[k][c] for k in range(5) if k != r)): return False
    return True
assert admissible(D)
f = Fig("desks", "A 5 by 5 array of desks. The desks of rows 2 and 4 and of column 5 are shaded as occupied; the rest are empty",
        "One possible arrangement: the occupied desks (shaded) fill rows $2$ and $4$ and column $5$.",
        (-0.3, 5.3, -0.3, 5.3), width=200)
grid(f, 0, 0, 5, 5, shade=[(r, c) for r in range(5) for c in range(5) if D[r][c]])
keep(f)

# ---- medians: 2017 AIME I 11 ----
A3 = [[1, 5, 9], [2, 3, 4], [6, 7, 8]]
med = [sorted(r)[1] for r in A3]
assert med == [5, 3, 7] and sorted(med)[1] == 5
f = Fig("medians", "A 3 by 3 array with rows 1 5 9, then 2 3 4, then 6 7 8. The row medians 5, 3 and 7 are written to the right",
        "One arrangement, with the medians of the rows ($5$, $3$ and $7$) at the right. Their median is $5$.",
        (-0.3, 4.3, -0.3, 3.3), width=200)
grid(f, 0, 0, 3, 3, A3)
for i, v in enumerate(med): text_at(f, (3.6, 2.5 - i), str(v), 15)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- tri53 (r-tri53) ----
P53 = [(x, y) for x in range(5) for y in range(3)]
f = Fig("tri53", "Five columns and three rows of points, a triangle with three of the points as vertices, and a slanted line through three other points",
        "The $15$ points, a triangle, and three collinear points: from $(0,0)$ to $(4,2)$ the greatest common divisor of $4$ and $2$ is $2$, so one point lies between.",
        (-0.4, 4.4, -0.4, 2.4), width=300)
assert math.gcd(4, 2) - 1 == 1 and (2, 1) in P53
for a, b in (((1, 2), (4, 0)), ((4, 0), (3, 2)), ((3, 2), (1, 2))): f.seg(a, b, "key")
f.seg((0, 0), (4, 2), "aux")
for p in P53: f.dot(p, 3.2)
keep(f)

# ---- tower (r-tower) ----
T = (1, 3, 5, 7, 8, 6, 4, 2)          # from the bottom up
assert sorted(T) == list(range(1, 9)) and all(b <= a + 2 for a, b in zip(T, T[1:]))
f = Fig("tower", "Eight squares stacked in a tower, seen from the front, with edge lengths 1, 3, 5, 7, 8, 6, 4, 2 from the bottom up",
        "One allowed tower, seen from the front: the edge lengths from the bottom up are $1,3,5,7,8,6,4,2$, and no cube is more than $2$ longer than the one below it.",
        (-5, 7, -0.5, 36.5), width=190)
y = 0
for k in T:
    f.seg((-k / 2, y), (k / 2, y)); f.seg((k / 2, y), (k / 2, y + k)); f.seg((k / 2, y + k), (-k / 2, y + k)); f.seg((-k / 2, y + k), (-k / 2, y))
    text_at(f, (5.6, y + k / 2), str(k), 13); y += k
assert y == 36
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
C = [[(x + .5, .5 + i) for x in (0, 1, 2)] for i in range(3)]
keep(board("c-mid", "Three pictures of nine points: the two diagonals and two middle lines through the center; the four sides", "Four lines through the center and four sides.", *[dict(w=2, h=2, grid="", dots={(x, y): None for x in range(3) for y in range(3)}, lines=l) for l in ([([a, b], "key") for a, b in (((0, 0), (2, 2)), ((0, 2), (2, 0)), ((1, 0), (1, 2)), ((0, 1), (2, 1)))], [([(0, 0), (2, 0), (2, 2), (0, 2), (0, 0)], "key")])], k=52))
P = {f"~{i}": deg(112.5 - 45 * i) for i in range(8)}; lab = {1: 2, 2: 1, 3: 3, 4: 4, 0: "?"}
keep(draw("c-deadend", "A regular octagon with 2, 1, 3, 4 at consecutive vertices; the empty neighbor of 2 has a question mark", "The vertex next to $2$ has no possible number.", P, given="-".join(f"~{i}" for i in (0, 1, 2, 3, 4, 5, 6, 7, 0)), circ=[(P["~0"], .1, "key")], names={k: "" for k in P}, tags=[(P[f"~{i}"], str(v), 112.5 - 45 * i) for i, v in lab.items()]))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
keep(board("p-mini4", "A 4 by 4 grid in four blocks. The first row reads 1, 2, 3, 4, the first column 1, 3, 2, 4, and the second cell of the second row is 4", "The representative. The shaded cells are filled last.", dict(w=4, h=4, text={(0, 3): 1, (1, 3): 2, (2, 3): 3, (3, 3): 4, (0, 2): 3, (1, 2): 4, (0, 1): 2, (0, 0): 4}, fill=[(2, 0), (3, 0), (2, 1), (3, 1)], grid="aux", lines=[([(2, 0), (2, 4)], "given"), ([(0, 2), (4, 2)], "given")]), k=44))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/c3_01.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
