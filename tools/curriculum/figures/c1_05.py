"""Figures of C1.5: the 36 outcomes of two dice, a pentagon, a cube, trees and weighted words, a ring of stripes."""
import math
from geometry1 import *
keep, done = book("C1.5", "combinatorics-1")

f = Fig("dice", "A square table with six rows and six columns. The columns belong to the numbers 1 to 6 of the red die and the rows to the numbers 1 to 6 of the blue die. Each cell holds the sum. The six cells with the sum 7 on a diagonal are shaded, and the one cell with the sum 12 is outlined.",
        "All $36$ outcomes for two dice, with their sums. The sum $7$ is shaded.", (-1.5, 6.3, -0.4, 7.4), width=330)
for a in range(6):
    b = 5 - a; f.poly([(a, b), (a + 1, b), (a + 1, b + 1), (a, b + 1)], "ff")
for i in range(7): f.seg((i, 0), (i, 6), "given"); f.seg((0, i), (6, i), "given")
for a in range(6):
    put(f, (a + .5, 6.4), str(a + 1), 16); put(f, (-.45, a + .5), str(a + 1), 16)
    for b in range(6): put(f, (a + .5, b + .5), str(a + b + 2), 16)
polygon(f, [(5, 5), (6, 5), (6, 6), (5, 6)], "key")
put(f, (3, 7.05), "red die", 15); put(f, (-1.1, 3), "blue", 15)
keep(f)

f = Fig("penta", "A regular pentagon with its five sides drawn in one style and its five diagonals in another.",
        "Five sides of one length and five diagonals of another.", (-1.25, 1.25, -1.05, 1.2), width=230)
P = [ray((0, 0), 90 + 72 * i, 1) for i in range(5)]
for i in range(5): f.seg(P[i], P[(i + 1) % 5], "key"); f.seg(P[i], P[(i + 2) % 5], "aux")
keep(f)

def cubept(x, y, z): return (x + 0.45 * y, z + 0.38 * y)
def cube(f, dx=0):
    V = {(x, y, z): tuple(a + b for a, b in zip(cubept(x, y, z), (dx, 0))) for x in (0, 1) for y in (0, 1) for z in (0, 1)}
    for p in V:
        for i in range(3):
            q = tuple(1 if j == i else p[j] for j in range(3))
            if q != p: f.seg(V[p], V[q], "aux" if (0, 1, 0) in (p, q) else "given")
    return V
f = Fig("cube", "Two cubes. On the left three vertices of the front face are marked and joined. On the right three vertices are marked that are pairwise ends of face diagonals, and the triangle through them cuts through the inside of the cube.",
        "Left: three vertices on one face. Right: a triangle through the inside.", (-0.2, 3.9, -0.2, 1.6), width=400)
V = cube(f); T = [V[0, 0, 0], V[1, 0, 0], V[1, 0, 1]]
polygon(f, T, "key"); [f.dot(p) for p in T]
V = cube(f, 2.3); T = [V[0, 0, 0], V[1, 1, 0], V[1, 0, 1]]
polygon(f, T, "key"); [f.dot(p) for p in T]
keep(f)

def tree(f, root, kids, size=15):
    """kids: list of (point, branch text, node text, kids)"""
    for p, t, n, sub in kids:
        f.seg(root, (p[0] - 0.55, p[1]), "given")
        m = ((root[0] * .45 + (p[0] - .55) * .55), (root[1] * .45 + p[1] * .55))
        put(f, (m[0], m[1] + (.3 if p[1] >= root[1] else -.3)), t, 14)
        put(f, p, n, size)
        if sub: tree(f, (p[0] + 0.55, p[1]), sub, size)

f = Fig("marble", "A tree. The first step has two branches with probability one half: gold and black leave Box 1. After gold, Box 2 gives gold with 2/4 or black with 2/4. After black, Box 2 gives gold with 1/4 or black with 3/4.",
        "The marble from Box 1 and then the marble from Box 2.", (-0.2, 6.2, -2.6, 2.8), width=400)
tree(f, (0, 0), [((2.4, 1.2), "1/2", "gold", [((5.2, 2.0), "2/4", "gold", []), ((5.2, .5), "2/4", "black", [])]),
                 ((2.4, -1.2), "1/2", "black", [((5.2, -.5), "1/4", "gold", []), ((5.2, -2.0), "3/4", "black", [])])])
put(f, (2.4, 2.6), "Box 1", 14); put(f, (5.2, 2.65), "Box 2", 14)
keep(f)

f = Fig("tree", "A tree. The first step chooses box A or box B with probability one half each. From A red has probability 2/3 and blue 1/3. From B red has probability 1/4 and blue 3/4. At the ends of the two red paths stand the products 1/3 and 1/8.",
        "The two paths that end with a red ball have the weights $\\frac13$ and $\\frac18$.", (-0.2, 7.6, -2.6, 2.4), width=430)
tree(f, (0, 0), [((2.4, 1.2), "1/2", "box A", [((5.2, 2.0), "2/3", "red", []), ((5.2, .5), "1/3", "blue", [])]),
                 ((2.4, -1.2), "1/2", "box B", [((5.2, -.5), "1/4", "red", []), ((5.2, -2.0), "3/4", "blue", [])])])
put(f, (6.8, 2.0), "1/3", 16); put(f, (6.8, -.5), "1/8", 16)
keep(f)

f = Fig("words", "Two rows of the same twelve words, each word as a bar. In the first row all twelve bars have the same width. In the second row the six words that begin with A share one third of the length, the three words that begin with B share one third, and the three words that begin with C share one third.",
        "The width of a word is its probability. Above: a random word. Below: a random first letter, then a word.", (-0.3, 12.3, -0.5, 4.6), width=440)
for i in range(12):
    f.poly([(i, 3), (i + 1, 3), (i + 1, 4), (i, 4)], "ff" if i < 6 else "f0") if i < 6 else None
for i in range(13): f.seg((i, 3), (i, 4), "given")
f.seg((0, 3), (12, 3), "given"); f.seg((0, 4), (12, 4), "given")
f.poly([(0, 0.6), (4, 0.6), (4, 1.6), (0, 1.6)], "ff")
xs = [i * 4 / 6 for i in range(6)] + [4 + i * 4 / 3 for i in range(3)] + [8 + i * 4 / 3 for i in range(4)]
for x in xs: f.seg((x, .6), (x, 1.6), "given")
f.seg((0, .6), (12, .6), "given"); f.seg((0, 1.6), (12, 1.6), "given")
for x, t in ((3, "A"), (7.5, "B"), (10.5, "C")): put(f, (x, 2.55), t, 16)
for x, t in ((2, "A"), (6, "B"), (10, "C")): put(f, (x, .1), t, 16)
for x in (6, 9): f.seg((x, 3), (x, 4), "key")
for x in (4, 8): f.seg((x, .6), (x, 1.6), "key")
keep(f)

f = Fig("stripe", "A cube with one stripe that runs over the front, the right side, the back and the left side, all at half the height, so that it closes to a ring.",
        "A ring over four faces. The top and the bottom do not matter for it.", (-0.2, 1.7, -0.2, 1.6), width=230)
V = cube(f); h = .5
q = lambda x, y: cubept(x, y, h)
f.seg(q(0, 0), q(1, 0), "key"); f.seg(q(1, 0), q(1, 1), "key"); f.seg(q(1, 1), q(0, 1), "aux"); f.seg(q(0, 1), q(0, 0), "aux")
keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
W15 = [(a, b) for a in range(1, 10) for b in range(1, 10) if b * (a + 1) > a ** 3]; assert len(W15) == 19
keep(board("r-11", "A board for a from 1 to 9 and b from 1 to 9; in column 1 all nine cells are shaded, in column 2 the cells from 3 up, in column 3 the cells 7, 8, 9", "The $19$ pairs $(a,b)$ that work, with $a$ to the right and $b$ upward.",
           dict(w=9, h=9, fill=[(a - 1, b - 1) for a, b in W15], tags={**{(i + .5, 0): (str(i + 1), -90) for i in range(9)}, **{(0, i + .5): (str(i + 1), 180) for i in range(9)}}), k=30, pad=1.1))
# ---- end of the figure pass ----
done()
