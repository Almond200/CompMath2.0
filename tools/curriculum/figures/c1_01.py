#!/usr/bin/env python3
"""Figures for combinatorics-1/C1.1 (Counting Objects, Sets and Cases): the table of two dice, Venn diagrams, nested
sets, a tree of amounts, lights, boards, a tree of outfits and the pairs with sum 11. Each figure asserts what it shows.

usage: python3 tools/curriculum/figures/c1_01.py [--check]
"""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("C1.1", "combinatorics-1")
def rect(f, x0, y0, x1, y1, role="given"): polygon(f, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], role)
def cell(f, x, y, s=1.0, fill=None, role="given"):
    if fill: f.poly([(x, y), (x + s, y), (x + s, y + s), (x, y + s)], fill)
    rect(f, x, y, x + s, y + s, role)
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)

# opening: the table of two dice, cells on or above the diagonal shaded, each cell showing the sum
S = {(r, b) for r in range(1, 7) for b in range(1, 7)}
assert len(S) == 36 and len({(min(p), max(p)) for p in S}) == 21 and len({r + b for r, b in S}) == 11
f = Fig("dice", "A 6 by 6 table: the rows are the red numbers 1 to 6, the columns the blue numbers 1 to 6, and each cell shows the sum; the 21 cells on and above the diagonal are shaded",
        "Each cell is an ordered pair (red, blue) and shows its sum. The $21$ shaded cells, on and above the diagonal, are the outcomes when the dice cannot be told apart.", (-1.6, 6.3, -0.3, 7.5), width=380)
for r in range(1, 7):
    for b in range(1, 7):
        x, y = b - 1, 6 - r
        cell(f, x, y, 1, "ff" if b >= r else None)
        put(f, (x + .5, y + .5), str(r + b), 15)
    put(f, (-.5, 6 - r + .5), str(r), 15)
for b in range(1, 7): put(f, (b - .5, 6.5), str(b), 15)
put(f, (-1.1, 7.05), "red", 14); put(f, (3, 7.15), "blue", 14)
keep(f)

# Venn diagram with the four pieces
f = Fig("venn", "A rectangle U containing two overlapping circles A and B; the four pieces are marked: A only, both, B only, neither",
        "Two sets in a universe $U$ cut it into four pieces: $A$ only, both, $B$ only, and neither.", (-4.6, 4.6, -3.0, 3.0), width=380)
rect(f, -4.4, -2.8, 4.4, 2.8)
f.poly([(-0.0 + 2 * math.cos(math.radians(t)) - 1.0, 2 * math.sin(math.radians(t))) for t in range(0, 360, 10)], "ff")
f.circle((-1.0, 0), 2.0, "key"); f.circle((1.0, 0), 2.0, "key2")
put(f, (-2.0, 0), "A only", 14); put(f, (0, 0), "both", 14); put(f, (2.0, 0), "B only", 14); put(f, (3.4, -2.3), "neither", 14)
put(f, (-2.6, 1.9), "A", 18); put(f, (2.6, 1.9), "B", 18); put(f, (-3.9, 2.3), "U", 18)
keep(f)

# an implication as nested sets
f = Fig("nest", "A large circle labeled Q containing a smaller circle labeled P",
        "\"If $P$, then $Q$\": the objects with property $P$ lie inside those with property $Q$. The converse would put the larger set inside the smaller one.", (-3.4, 3.4, -2.6, 2.6), width=300)
f.circle((0, 0), 2.4, "given"); f.poly([ray((-0.6, -0.3), 10 * j, 1.2) for j in range(36)], "ff"); f.circle((-0.6, -0.3), 1.2, "key")
put(f, (-0.6, -0.3), "P", 20); put(f, (1.4, 1.0), "Q", 20)
keep(f)

# Taye's amounts as a tree
T = [[2]]
for _ in range(3): T.append([v for u in T[-1] for v in (u + 3, 2 * u)])
assert T[1] == [5, 4] and T[2] == [8, 10, 7, 8] and sorted(set(T[3])) == [10, 11, 13, 14, 16, 20] and len(T[3]) == 8
f = Fig("taye", "A tree: 2 at the top; below it 5 and 4; below 5 the values 8 and 10, below 4 the values 7 and 8; on the last level 11, 16, 13, 20, 10, 14, 11, 16",
        "Each level is a day; the left branch adds $3$, the right branch doubles. Paths: $8$. Different Thursday amounts: fewer.", (-0.5, 15.5, -0.6, 7.0), width=440)
pos = {}
for lev, row in enumerate(T):
    n = len(row)
    for i, v in enumerate(row):
        x = (i + .5) * 15 / n; y = 6 - 2 * lev; pos[(lev, i)] = (x, y)
        if lev: path(f, [(pos[(lev - 1, i // 2)][0], pos[(lev - 1, i // 2)][1] - .42), (x, y + .42)], "aux")
        put(f, (x, y), str(v), 16)
for lev, d in enumerate(["Mon", "Tue", "Wed", "Thu"]): put(f, (-0.1, 6 - 2 * lev + 0.6), d, 13)
keep(f)

# lights: the rule of part (c) never touches light 4
f = Fig("lights", "Five lights numbered 1 to 5 in a row; brackets join lights 1 and 2 and lights 2 and 3, the only pairs a move may switch; lights 4 and 5 are joined to nothing",
        "Under the rule of part (c) a move switches lights $1,2$ or lights $2,3$. Light $4$ is never switched.", (-0.6, 9.6, -1.6, 1.4), width=380)
for k in range(5):
    p = (2 * k, 0)
    if k == 3: disk(f, p, .55, "key2", "ff2")
    else: f.circle(p, .55, "given")
    put(f, p, str(k + 1), 16)
path(f, [(0, .75), (0, 1.1), (2, 1.1), (2, .75)], "key"); path(f, [(2.2, -.75), (2.2, -1.1), (4, -1.1), (4, -.75)], "key")
keep(f)

# the 8 by 8 board of 1999 UMD 22
def dark(c, r): return (c + r) % 2 == 0
assert dark(1, 1) and not dark(8, 1) and dark(8, 2) and dark(8, 8)
f = Fig("board8", "An 8 by 8 board colored like a chessboard; columns 1 to 8 from left to right, rows a to h from top to bottom; the squares 1a, 8a, 8b and 8h are marked",
        "Columns $1$ to $8$, rows a to h. The marked squares 1a, 8a, 8b and 8h are the ones the problem may remove.", (-1.4, 8.3, -0.3, 9.4), width=360)
for c in range(1, 9):
    for r in range(1, 9):
        x, y = c - 1, 8 - r
        cell(f, x, y, 1, "ff2" if dark(c, r) else None)
for (c, r) in [(1, 1), (8, 1), (8, 2), (8, 8)]: rect(f, c - 1 + .12, 8 - r + .12, c - .12, 9 - r - .12, "key")
for c in range(1, 9): put(f, (c - .5, 8.5), str(c), 14)
for r in range(1, 9): put(f, (-.55, 8 - r + .5), "abcdefgh"[r - 1], 15, italic=True)
keep(f)

# 2019 AMC 8 11 as a Venn diagram
both = 70 + 54 - 93; assert (70 - both, both, 54 - both) == (39, 31, 23)
f = Fig("venn19", "Two overlapping circles, Math and Language, inside a rectangle for the 93 students; the pieces hold 39, 31 and 23 students",
        "The $93$ students in three pieces: $39$ only math, $31$ both, $23$ only a language.", (-4.6, 4.6, -3.0, 3.0), width=380)
rect(f, -4.4, -2.8, 4.4, 2.8)
f.circle((-1.0, 0), 2.0, "key"); f.circle((1.0, 0), 2.0, "key2")
put(f, (-2.0, 0), "39", 18); put(f, (0, 0), "31", 18); put(f, (2.0, 0), "23", 18)
put(f, (-2.4, 2.25), "Math", 15); put(f, (2.6, 2.25), "Language", 15)
keep(f)

# a tree of outfits: 3 shirts, then 2 pants
f = Fig("tree", "A tree: a starting point with three branches to shirts S1, S2, S3, and each shirt with two branches to pants P1 and P2; six leaves",
        "Each of the $3$ shirt branches splits into $2$ pants branches: $3\\cdot2=6$ paths.", (-0.5, 12.5, -0.6, 4.6), width=420)
top = (6, 4.1); put(f, top, "start", 13)
leaves = 0
for i in range(3):
    s = (2 + 4 * i, 2.2); path(f, [(top[0], top[1] - .35), (s[0], s[1] + .35)]); put(f, s, f"S{i + 1}", 15)
    for j in range(2):
        p = (s[0] - 1 + 2 * j, 0.2); path(f, [(s[0], s[1] - .35), (p[0], p[1] + .35)], "key" if j == 0 else "key2"); put(f, p, f"P{j + 1}", 15); leaves += 1
assert leaves == 6
keep(f)

# a 3 by 3 board with one black and one white piece
f = Fig("board3", "A 3 by 3 board with a black piece in the top-left square and a white piece in the middle square of the right column",
        "One placement: the pieces are in different rows and different columns.", (-0.3, 3.3, -0.3, 3.3), width=220)
for c in range(3):
    for r in range(3): cell(f, c, r)
f.poly([ray((.5, 2.5), 10 * j, .3) for j in range(36)], "ff"); f.circle((.5, 2.5), .3, "key")
f.circle((2.5, 1.5), .3, "given")
keep(f)

# 2022 PUMaC: a 4 by 4 box of chocolates
f = Fig("box4", "A 4 by 4 box with a chocolate, drawn as a circle, in each of the 16 places",
        "The box: $4$ rows of $4$ chocolates.", (-0.3, 4.3, -0.3, 4.3), width=240)
for c in range(4):
    for r in range(4): cell(f, c, r); f.circle((c + .5, r + .5), .32, "given")
keep(f)

# the five pairs with sum 11
P = [(k, 11 - k) for k in range(1, 6)]; assert all(a + b == 11 for a, b in P) and sorted(x for p in P for x in p) == list(range(1, 11))
f = Fig("pairs", "Five boxes in a row holding the pairs 1 and 10, 2 and 9, 3 and 8, 4 and 7, 5 and 6",
        "Five boxes; the two numbers in each box add up to $11$.", (-0.3, 12.3, -0.3, 2.3), width=420)
for i, (a, b) in enumerate(P):
    x = 2.5 * i; f.poly([(x, 0), (x + 2, 0), (x + 2, 2), (x, 2)], "ff"); rect(f, x, 0, x + 2, 2, "key")
    put(f, (x + .55, 1), str(a), 17); put(f, (x + 1.45, 1), str(b), 17)
keep(f)
done()
