"""Figures of C1.7."""
import math
from geometry1 import *

keep, done = book("C1.7", "combinatorics-1")


def bar(f, x, w, h, cls="ff"):
    f.poly([(x - w, 0), (x + w, 0), (x + w, h), (x - w, h)], cls)
    polygon(f, [(x - w, 0), (x + w, 0), (x + w, h), (x - w, h)], "given")


f = Fig("games", "Two bar charts. Game A pays 0 dollars with probability one third and 3 dollars with probability two thirds. Game B pays 0 dollars with probability five sixths and 12 dollars with probability one sixth. In both charts an arrow marks 2 dollars.",
        "What the two games pay, and how likely it is. The arrow marks $2$ dollars.", (-1.2, 19.2, -3.2, 7.2), width=460)
for x0, vals, name in ((0, ((0, 1 / 3, "1/3"), (3, 2 / 3, "2/3")), "Game A"), (9, ((0, 5 / 6, "5/6"), (12, 1 / 6, "1/6")), "Game B")):
    f.seg((x0 - .8, 0), (x0 + 9.2 if x0 else 4.6, 0), "given")
    for v, p, t in vals:
        x = x0 + v * .7
        bar(f, x, .32, p * 6)
        put(f, (x, p * 6 + .6), t, 15)
        put(f, (x, -.7), str(v), 15)
    m = x0 + 2 * .7
    f.arrow((m, -1.9), (m, -.15), "key")
    put(f, (m, -2.5), "2", 15)
    put(f, (x0 + (6.2 if x0 else 3.0), 6.4), name, 16)
keep(f)

f = Fig("sum", "A bar chart. The sums 2 to 12 of two dice stand below, and the bars have the heights 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1.",
        "The sum of two dice. Each bar shows how many of the $36$ outcomes have this sum.", (1.2, 12.8, -1.1, 7.2), width=420)
f.seg((1.4, 0), (12.6, 0), "given")
for s in range(2, 13):
    n = 6 - abs(s - 7)
    bar(f, s, .4, n)
    put(f, (s, n + .45), str(n), 15); put(f, (s, -.55), str(s), 15)
keep(f)

f = Fig("target", "A target with five rings between circles of radius 1, 2, 3, 4 and 5. From the center outward the rings are labeled 5, 4, 3, 2 and 1.",
        "The points for the five parts of the target.", (-5.3, 5.3, -5.3, 5.3), width=280)
for r in range(1, 6):
    f.circle((0, 0), r, "given")
for i, n in enumerate((5, 4, 3, 2, 1)):
    put(f, (0, 0) if i == 0 else (i + .5, 0), str(n), 16)
keep(f)

f = Fig("pairs", "Four boxes for the tosses 1 to 4. Three brackets below join tosses 1 and 2, tosses 2 and 3, and tosses 3 and 4. Neighboring brackets share a toss.",
        "Four tosses have three places for a pair. Neighboring places share a toss.", (-.3, 8.3, -3.2, 2.4), width=340)
for i in range(4):
    polygon(f, [(2 * i, 0), (2 * i + 2, 0), (2 * i + 2, 2), (2 * i, 2)], "given")
    put(f, (2 * i + 1, 1), str(i + 1), 17)
for i, role in enumerate(("key", "key2", "key")):
    a, b = 2 * i + .35, 2 * i + 3.65
    y = (-.6, -1.6, -2.6)[i]
    f.seg((a, y), (b, y), role); f.seg((a, y), (a, y + .35), role); f.seg((b, y), (b, y + .35), role)
keep(f)

f = Fig("wait", "A tree of histories. From the start heads leads to the end H with probability 1/2, tails goes on. After tails, heads gives TH with 1/4. After two tails, heads gives TTH with 1/8, and after three tails the tree goes on.",
        "Tossing until the first head. Each branch has the probability $\\frac12$.", (-.6, 9.4, -4.2, 2.4), width=430)
x, y = 0, 0
for i, (lab, pr) in enumerate((("H", "1/2"), ("TH", "1/4"), ("TTH", "1/8"))):
    a = (2.4 * i, -1.1 * i)
    h = (a[0] + 1.7, a[1] + 1.2); t = (a[0] + 2.4, a[1] - 1.1)
    f.seg(a, h, "key"); f.seg(a, t, "given"); f.dot(a)
    put(f, (a[0] + .7, a[1] + .95), "H", 14); put(f, (a[0] + .95, a[1] - .95), "T", 14)
    put(f, (h[0] + .95, h[1] + .1), lab + ": " + pr, 15)
f.dot((7.2, -3.3)); put(f, (8.1, -3.5), ". . .", 18)
keep(f)

f = Fig("board", "A 4 by 4 board. Thicker lines divide it into four blocks of 2 by 2 squares.",
        "The four blocks of the board.", (-.3, 4.3, -.3, 4.3), width=220)
for i in range(5):
    f.seg((i, 0), (i, 4), "given"); f.seg((0, i), (4, i), "given")
f.poly([(0, 2), (2, 2), (2, 4), (0, 4)], "ff"); f.poly([(2, 0), (4, 0), (4, 2), (2, 2)], "ff")
f.seg((2, 0), (2, 4), "key"); f.seg((0, 2), (4, 2), "key")
keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
P = {"O": O, "A": (3, 0), "B": mul(deg(120), 4), "C": mul(deg(240), 5)}
keep(draw("d-13", "Three segments OA, OB, OC from O with angles of 120 degrees between them, and triangle ABC around them", "The case $OA=3$, $OB=4$, $OC=5$. The triangle $ABC$ consists of three triangles at $O$.", P, given="ABCA", key="OA OB OC", ang="O:AB=120°; O:BC; O:CA=120°", lens="OA=3; OB=4; OC=5", at={"O": 180}, rad=18, width=430))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
keep(board("ex-max", "The 36 outcomes of two dice with the larger number in each square", "Both numbers are at most $3$ in the $3\\times3$ corner. $X=3$ belongs to the marked squares.", dict(w=6, h=6, fill=[(x, y) for x in range(6) for y in range(6) if max(x, y) == 2], text={(x, y): max(x, y) + 1 for x in range(6) for y in range(6)}, tags={**{(x + .5, 0): (str(x + 1), -90) for x in range(6)}, **{(0, y + .5): (str(y + 1), 180) for y in range(6)}})))
assert sum(abs(x - y) == 1 for x in range(6) for y in range(6)) == 10
keep(board("g-mode", "The 36 outcomes of two throws with the difference in each square", "The difference $1$ fills the most squares.", dict(w=6, h=6, fill=[(x, y) for x in range(6) for y in range(6) if abs(x - y) == 1], text={(x, y): abs(x - y) for x in range(6) for y in range(6)}, tags={**{(x + .5, 0): (str(x + 1), -90) for x in range(6)}, **{(0, y + .5): (str(y + 1), 180) for y in range(6)}})))
# ---- end of the figure pass ----
done()
