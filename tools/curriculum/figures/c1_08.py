"""Figures of C1.8."""
import math
from geometry1 import *

keep, done = book("C1.8", "combinatorics-1")


def grid(f, w, h, x0=0, y0=0, k=1):
    for i in range(w + 1): f.seg((x0 + i * k, y0), (x0 + i * k, y0 + h * k), "given")
    for j in range(h + 1): f.seg((x0, y0 + j * k), (x0 + w * k, y0 + j * k), "given")


def way(f, p, word, role="key"):
    for c in word:
        q = (p[0] + (c == "E"), p[1] + (c == "N"))
        f.seg(p, q, role); p = q


def numbers(f, tab, dx=.2, dy=.22, size=14):
    for (x, y), n in tab.items(): put(f, (x + dx, y + dy), str(n), size)


f = Fig("bike", "A grid with four blocks from west to east and three blocks from south to north. A is the lower left corner, B the upper right corner. A thick route goes east, east, north, east, north, north, east.",
        "One of Kim's routes.", (-.5, 4.5, -.5, 3.5), width=320)
grid(f, 4, 3); way(f, (0, 0), "EENENNE")
f.dot((0, 0)); f.dot((4, 3)); put(f, (-.25, -.25), "A", 17); put(f, (4.25, 3.25), "B", 17)
keep(f)

f = Fig("park", "Samantha's house is two blocks west and one block south of the lower left corner of a square park. The school is two blocks east and two blocks north of its upper right corner. The diagonal of the park joins the two corners.",
        "The house $H$, the park and the school $S$.", (-.5, 6.6, -.5, 5.6), width=330)
grid(f, 2, 1); f.poly([(2, 1), (4, 1), (4, 3), (2, 3)], "ff"); polygon(f, [(2, 1), (4, 1), (4, 3), (2, 3)], "given")
grid(f, 2, 2, 4, 3); f.seg((2, 1), (4, 3), "key"); f.dot((0, 0)); f.dot((6, 5)); f.dot((2, 1)); f.dot((4, 3))
put(f, (-.25, -.2), "H", 17); put(f, (6.3, 5.2), "S", 17); put(f, (3.4, 1.5), "park", 15)
keep(f)

T = {(x, y): math.comb(x + y, x) for x in range(5) for y in range(4)}
f = Fig("numbers", "The grid with a number at each crossing. The lowest row and the left column have only ones. The next row is 1, 2, 3, 4, 5, then 1, 3, 6, 10, 15, then 1, 4, 10, 20, 35.",
        "The number of shortest paths from $A$ to each crossing.", (-.6, 4.7, -.5, 3.6), width=340)
grid(f, 4, 3); f.dot((0, 0)); put(f, (-.3, -.25), "A", 17); numbers(f, T); keep(f)

f = Fig("dom", "Two boards with two rows. In the first one an upright domino covers the last column, and the rest is marked n minus 1 columns. In the second one two lying dominoes cover the last two columns, and the rest is marked n minus 2 columns.",
        "The two possible right ends.", (-.3, 13.3, -.4, 2.5), width=440)
for x0, k, t in ((0, 5, "n − 1 columns"), (7, 4, "n − 2 columns")):
    polygon(f, [(x0, 0), (x0 + 6, 0), (x0 + 6, 2), (x0, 2)], "given")
    f.poly([(x0 + k, 0), (x0 + 6, 0), (x0 + 6, 2), (x0 + k, 2)], "ff")
    f.seg((x0 + k, 0), (x0 + k, 2), "given")
    if k == 4: f.seg((x0 + 4, 1), (x0 + 6, 1), "given")
    polygon(f, [(x0 + k, 0), (x0 + 6, 0), (x0 + 6, 2), (x0 + k, 2)], "given")
    put(f, (x0 + k / 2, 1), t, 15)
keep(f)

f = Fig("circles", "Two circles that meet in two points, and a third, thicker circle. The third circle meets each of the first two in two points, and these four points divide it into four arcs.",
        "The third circle has four arcs. Each of them divides an old region.", (-2.2, 2.2, -1.9, 2.2), width=260)
f.circle((-.55, .35), 1.2, "given"); f.circle((.55, .35), 1.2, "given"); f.circle((0, -.5), 1.2, "key")
def meet(p, q, r):
    m = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); d = math.dist(p, q); h = math.sqrt(r * r - d * d / 4)
    n = (-(q[1] - p[1]) / d, (q[0] - p[0]) / d); return [(m[0] + s * h * n[0], m[1] + s * h * n[1]) for s in (1, -1)]
for c in ((-.55, .35), (.55, .35)):
    for p in meet(c, (0, -.5), 1.2): f.dot(p)
keep(f)

f = Fig("graph", "A graph with four vertices. P, Q and R are joined to each other, and S is joined only to R.",
        "Four vertices and four edges.", (-.5, 4.5, -.5, 2.5), width=280)
P, Q, RR, S = (0, 0), (0, 2), (2, 1), (4, 1)
for a, b in ((P, Q), (P, RR), (Q, RR), (RR, S)): f.seg(a, b, "given")
for p, t, d in ((P, "P", (-.3, 0)), (Q, "Q", (-.3, 0)), (RR, "R", (.1, .35)), (S, "S", (.3, 0))): f.dot(p); put(f, (p[0] + d[0], p[1] + d[1]), t, 17)
keep(f)

f = Fig("states", "Two circles, one for a single digit at the end and one for a double digit. An arrow leads from single to double with the text: repeat. An arrow leads back with the text: other digit. A loop at single has the text: other digit.",
        "The two states and the possible next digits.", (-3.4, 7.2, -1.9, 1.9), width=430)
f.circle((0, 0), 1.05, "given"); f.circle((5.5, 0), 1.05, "given"); put(f, (0, 0), "single", 16); put(f, (5.5, 0), "double", 16)
f.arrow((1.05, .35), (4.42, .35), "key"); f.arrow((4.42, -.35), (1.05, -.35), "key")
put(f, (2.75, .8), "repeat", 15); put(f, (2.75, -.85), "other digit", 15)
arc = [(-1.35 + .65 * math.cos(math.radians(t)), .62 * math.sin(math.radians(t))) for t in range(50, 311, 10)]
for a, b in zip(arc[:-2], arc[1:-1]): f.seg(a, b, "key")
f.arrow(arc[-2], (-.9, -.52), "key"); put(f, (-2.4, 1.05), "other digit", 15)
keep(f)

H = {}
for y in range(4):
    for x in range(6): H[x, y] = 0 if (x, y) == (1, 1) else 1 if (x, y) == (0, 0) else H.get((x - 1, y), 0) + H.get((x, y - 1), 0)
assert H[5, 3] == 26
f = Fig("hole", "A grid with five blocks to the right and three up, and a number at each crossing. The closed point one right and one up has 0. The second row is 1, 0, 1, 2, 3, 4, the third row 1, 1, 2, 4, 7, 11, and the top row 1, 2, 4, 8, 15, 26.",
        "The closed crossing gets the number $0$.", (-.6, 5.7, -.5, 3.6), width=380)
grid(f, 5, 3); f.dot((0, 0)); f.dot((1, 1)); put(f, (-.3, -.25), "A", 17); numbers(f, H); keep(f)

f = Fig("rabbit", "Points with numbers from left to right. At x = 0 there is 1, at x = 1 there is 1 at height 1, at x = 2 there are 1 and 1, at x = 3 there are 2 and 1, at x = 4 there are 2 and 3, at x = 5 there is 5 at height 1, and at x = 6 there is 5 at height 0.",
        "The number of ways to each point.", (-.5, 6.6, -.5, 4.6), width=360)
W = {(0, 0): 1}
for x in range(1, 7):
    for y in range(0, 5):
        n = W.get((x - 1, y - 1), 0) + W.get((x - 1, y + 1), 0)
        if n and y <= 6 - x + (0 if x > 2 else 9): W[x, y] = n
for (x, y) in W:
    for d in (1, -1):
        if (x + 1, y + d) in W: f.seg((x, y), (x + 1, y + d), "given")
f.seg((0, 0), (6, 0), "aux")
for p in W: f.dot(p)
numbers(f, W, .0, .36, 15)
assert W[6, 0] == 5
keep(f)

f = Fig("cube", "A cube with a number at each vertex: the distance from the start S along the edges. The start has 0, its three neighbors have 1, the next three vertices have 2 and the opposite vertex has 3.",
        "The distances from the start.", (-.6, 3.7, -.6, 3.6), width=250)
def pt(x, y, z): return (2 * x + 1.05 * y, 2 * z + .85 * y)
V = [(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]
for a in V:
    for i in range(3):
        if a[i] == 0:
            b = list(a); b[i] = 1; hid = a[1] == 1 and tuple(b)[1] == 1 and (a == (0, 1, 0)) or (a == (0, 0, 0) and i == 1)
            f.seg(pt(*a), pt(*b), "aux" if hid else "given")
for a in V:
    f.dot(pt(*a)); q = pt(*a); off = {(1, 0, 1): (-.25, -.28), (0, 1, 0): (.25, .28)}.get(a, (-.28 if a[0] == 0 else .28, .25 if a[2] else -.25))
    put(f, (q[0] + off[0], q[1] + off[1]), str(sum(a)), 17)
keep(f)

f = Fig("frieda", "A 3 by 3 board. The corner squares are shaded. The middle square is marked c, and the four squares at the middles of the sides are marked m.",
        "The three kinds of squares.", (-.2, 3.2, -.2, 3.2), width=200)
for p in ((0, 0), (2, 0), (0, 2), (2, 2)): f.poly([p, (p[0] + 1, p[1]), (p[0] + 1, p[1] + 1), (p[0], p[1] + 1)], "ff")
grid(f, 3, 3)
for p, t in (((1.5, 1.5), "c"), ((1.5, .5), "m"), ((1.5, 2.5), "m"), ((.5, 1.5), "m"), ((2.5, 1.5), "m")): put(f, p, t, 17)
keep(f)

f = Fig("diag", "A grid with 4 by 4 points. Slanted lines join the points with the same sum of coordinates. The sums 0 to 6 occur on 1, 2, 3, 4, 3, 2 and 1 points.",
        "On each slanted line $x+y$ is constant.", (-.5, 3.6, -.5, 3.6), width=240)
grid(f, 3, 3)
for s in range(1, 6):
    a = (max(0, s - 3), min(3, s)); b = (min(3, s), max(0, s - 3)); f.seg(a, b, "key")
for x in range(4):
    for y in range(4): f.dot((x, y))
keep(f)

rows = [set(range(10)), {0, 1, 3, 4, 6, 7, 9}, set(range(10)), {0, 3, 6, 7, 9}, set(range(10))]
N = {}
for r in range(5):
    for c in range(10):
        if c in rows[r]: N[c, r] = 1 if r == c == 0 else N.get((c - 1, r), 0) + N.get((c, r - 1), 0) + N.get((c - 1, r - 1), 0)
assert N[9, 4] == 372
f = Fig("cal", "The dots of the calendar with the number of paths at each dot. Row by row: ten ones; 1, 3, gap, 2, 4, gap, 2, 4, gap, 2; then 1, 5, 8, 10, 16, 20, 22, 28, 32, 34; then 1, 18, 42, 92, 66 at the dots that exist; then 1, 2, 2, 20, 38, 38, 80, 214, 306, 372.",
        "The number of paths to each dot.", (-.5, 9.6, -4.5, .5), width=440)
for (c, r), n in N.items(): put(f, (c, -r), str(n), 14)
keep(f)

f = Fig("arc", "A circle with eight points. The visited points form a block of four neighbors, joined by a zigzag path. The two points next to the block are marked as possible next points.",
        "The visited points form a block. The next point is one of the two ringed ones.", (-1.5, 1.5, -1.5, 1.5), width=230)
f.circle((0, 0), 1.2, "aux"); q = [ray((0, 0), 90 - 45 * i, 1.2) for i in range(8)]
for a, b in ((1, 2), (2, 0), (0, 3)): f.seg(q[a], q[b], "key")
for p in q: f.dot(p)
for i in (7, 4): f.circle(q[i], .16, "key2")
keep(f)

f = Fig("cross", "A 4 by 4 board. In the first two rows a lying tile crosses the vertical middle line. In the left half the first column of these rows is covered by an upright tile, and a square of 2 by 2 is left below. The right half is the mirror image.",
        "Two tiles cross the middle line in the first two rows.", (-.3, 4.3, -.3, 4.3), width=230)
for a in ((1, 3, 3, 4), (1, 2, 3, 3)):
    f.poly([(a[0], a[1]), (a[2], a[1]), (a[2], a[3]), (a[0], a[3])], "ff")
polygon(f, [(0, 0), (4, 0), (4, 4), (0, 4)], "given")
f.seg((0, 2), (4, 2), "given"); f.seg((1, 2), (1, 4), "given"); f.seg((3, 2), (3, 4), "given"); f.seg((1, 3), (3, 3), "given")
f.seg((2, 0), (2, 4), "key"); put(f, (1, 1), "2 ways", 15); put(f, (3, 1), "2 ways", 15)
keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
AB = lambda p, q: {p: ("A", -135), q: ("B", 45)}
keep(board("c-mult", "A grid with four steps in each direction from A to B, with the points (3,0), (2,1), (1,2), (0,3) marked on a falling diagonal", "After three steps every path is at one of the four marked points.",
           dict(w=4, h=4, dots={(0, 0): ("(0, 0)", -90), (4, 4): ("(4, 4)", 90), (2, 1): None, (1, 2): None, (3, 0): None, (0, 3): None}, lines=[([(0, 3), (3, 0)], "aux"), (way((0, 0), "ENNEENNE"), "key")]), k=48))
keep(board("a-02", "A grid with six blocks from west to east and three blocks from south to north, with a route from the lower left to the upper right corner", "Seven avenues and four streets, with one of the shortest paths.",
           dict(w=6, h=3, dots=AB((0, 0), (6, 3)), lines=[(way((0, 0), "EENEENEEN"), "key")]), k=46))
D22 = dict(w=4, h=2, grid="aux")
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
T = tilings(4, 2, [(1, 2), (2, 1), (2, 2)]); assert len(T) == 11
keep(board("c-rec", "The three endings of a board with two rows: an upright domino, two lying dominoes, a two by two square", "The three possible endings at the right.", *[dict(w=4, h=2, grid="aux", dom=d) for d in ([(3, 0, 1, 2)], [(2, 0, 2, 1), (2, 1, 2, 1)], [(2, 0, 2, 2)])], k=26, gap=.9))
Z = bx(1, 1, 1)
keep(draw("d-19", "A cube with the corners A and B at the ends of a space diagonal and a path of three edges from A to B", "One of the paths of length $3$ from $A$ to $B$.", Z, given=vis, aux=inv, key="000-100-110-111", names={**{k: "" for k in Z}, "000": "A", "111": "B"}, nodot="", hide="100 010 001 110 101 011", at={"000": -135, "111": 45}))
keep(draw("c-walk", "A cube with a vertex V and its three neighbors joined to it by thick edges", "The first step goes along one of the three edges at $V$, and the second step goes back.", Z, given=vis, aux=inv, key="000-100 000-001 000-010", names={**{k: "" for k in Z}, "000": "V"}, hide="110 101 011 111", at={"000": -135}))
P = {c: deg(60 - 60 * i) for i, c in enumerate("ABCDEF")}
keep(draw("f-23", "A regular hexagon ABCDEF; the food points C and E are ringed in one color, the crocodile points B and D in another", "Food at $C$ and $E$ (green), crocodiles at $B$ and $D$ (orange).", P, given="ABCDEFA", circ=[(P[c], .1, "key") for c in "CE"] + [(P[c], .1, "key2") for c in "BD"]))
keep(board("g-21", "A grid from (1,1) to (5,5) with the point (3,3) in the middle crossed out; a path goes around it", "A path from $(1,1)$ to $(5,5)$ that avoids $(3,3)$.", dict(w=4, h=4, dots={(0, 0): ("(1, 1)", -90), (4, 4): ("(5, 5)", 90)}, lines=[(way((0, 0), "ENEENNNE"), "key"), ([(1.8, 1.8), (2.2, 2.2)], "key2"), ([(1.8, 2.2), (2.2, 1.8)], "key2")]), k=48))
keep(board("r-11", "A grid with three steps to the right and four steps up and a path from (0,0) to (3,4)", "One of the paths from $(0,0)$ to $(3,4)$.", dict(w=3, h=4, dots={(0, 0): ("(0, 0)", -90), (3, 4): ("(3, 4)", 90)}, lines=[(way((0, 0), "NENNENE"), "key")]), k=46))
W5 = [w for w in ("".join("N" * n[i] + "E" * (i < 4) for i in range(5)) for n in __import__("itertools").product((0, 1), repeat=5)) if w.count("N") == 4]; assert len(W5) == 5
keep(board("r-o1", "The five paths from (0,0) to (4,4) that never go up twice in a row", "The five paths.", *[dict(w=4, h=4, grid="aux", lines=[(way((0, 0), w), "key")]) for w in W5], k=22, gap=1, cols=3))
keep(board("r-o2", "A board with two rows and seven columns with an upright domino in the fourth column; three columns are left on each side", "An upright domino in the fourth column leaves two boards with three columns.", dict(w=7, h=2, dom=[(3, 0, 1, 2)], tags={(1.5, 0): ("3 ways", -90), (5.5, 0): ("3 ways", -90)}), k=40))
T = [t for t in tilings(4, 3, [(1, 2), (2, 1)]) if any(x == 1 and a == 2 for x, y, a, b in t)]; assert len(T) == 2 and len(tilings(4, 3, [(1, 2), (2, 1)])) == 11
keep(board("r-o5", "The two coverings of a board with three rows and four columns in which two dominoes cross the middle line", "The two coverings in which dominoes cross the middle line.", *[dict(w=4, h=3, grid="aux", dom=t) for t in T], k=36))
R3 = [(x, y) for x in range(-3, 4) for y in range(-3, 4) if abs(x) + abs(y) <= 3 and (x + y) % 2]; assert len(R3) == 16
keep(draw("r-08", "The points Kermit can reach in exactly 3 hops: 16 points that form a tilted square with 4 points on each side", "With $3$ Joules there are $4^2=16$ places, a tilted square of points.", {f"~{i}": p for i, p in enumerate(R3)}, names={f"~{i}": "" for i in range(16)}, axes=(-4, 4, -4, 4)))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
import itertools
keep(board("c-open", "Two routes from A over one block east and one block north", "The two routes: north and then east, or east and then north.", *[dict(w=1, h=1, grid="aux", lines=[(way((0, 0), w), "key")], tags={(0, 0): ("A", 225)}, dots={(0, 0): None, (1, 1): None}) for w in ("NE", "EN")], k=64))
gr = lambda a, b: [(0, y) for y in range(2 - a, 2)] + [(1, y) for y in range(2 - b, 2)]; ps = [(a, b) for a in range(3) for b in range(3) if a <= b]; assert len(ps) == 6
keep(board("a-94", "The six paintings, with the green squares marked", "The six paintings. The marked squares are green.", *[dict(w=2, h=2, fill=gr(a, b)) for a, b in ps], k=26, cols=6))
keep(board("b-col", "Three of the coverings of a strip with 5 squares", "Three of the coverings. A long tile is green, a small one R (red) or B (blue).", *[dict(w=5, h=1, grid="aux", dom=d, text=t) for d, t in (([(0, 0, 1, 1), (1, 0, 2, 1), (3, 0, 1, 1), (4, 0, 1, 1)], {(0, 0): "R", (3, 0): "B", (4, 0): "R"}), ([(0, 0, 2, 1), (2, 0, 2, 1), (4, 0, 1, 1)], {(4, 0): "B"}), ([(i, 0, 1, 1) for i in range(5)], {(i, 0): "RRBRB"[i] for i in range(5)}))], cols=1, gap=.6))
w_ = "NNNESSENNNESSSSENNNN"; W_ = way((0, 0), w_); assert W_[-1] == (4, 4) and len(set(W_)) == len(W_) and w_.count("E") == 4 and all(0 <= x <= 4 and 0 <= y <= 4 for x, y in W_)
keep(board("d-19b", "One of Sally's ways from (0,0) to (4,4)", "One of the ways. She leaves the columns at the heights $3$, $1$, $4$ and $0$.", dict(w=4, h=4, grid="aux", lines=[(W_, "key")], dots={(0, 0): ("(0, 0)", -90), (4, 4): ("(4, 4)", 90)})))
keep(board("d-22u", "The square with the center, the four middles M and the four corners C of the inner square", "The inner points: the center, four middles $M$ and four corners $C$.", dict(w=4, h=4, grid="aux", dots={(2, 2): None, **{p: ("M", 45) for p in ((1, 2), (3, 2), (2, 1), (2, 3))}, **{p: ("C", 45) for p in ((1, 1), (1, 3), (3, 1), (3, 3))}}), k=46))
N_ = [w for w in {"".join(p) for p in itertools.permutations("EEENN")} if (1, 1) not in way((0, 0), w)]; assert len(N_) == 4
def cnt(w, h, ok, steps):
    f = {}
    for y in range(h + 1):
        for x in range(w + 1): f[x, y] = 0 if not ok((x, y)) else 1 if (x, y) == (0, 0) else sum(f.get((x - a, y - b), 0) for a, b in steps)
    return f
f_ = cnt(3, 2, lambda p: p != (1, 1), ((1, 0), (0, 1))); assert f_[3, 2] == 4
keep(board("g-14", "The crossings from Jack's house to Jill's house with the number of ways to each", "The number of ways to each crossing. The dangerous one counts $0$.", dict(w=3, h=2, grid="aux", dots={p: (str(v), 135) for p, v in f_.items()}), k=54))
f_ = cnt(2, 3, lambda p: True, ((1, 0), (0, 1), (0, 2))); assert f_[2, 3] == 22 and [f_[1, y] for y in range(4)] == [1, 2, 5, 10]
keep(board("ex-new", "The points from (0,0) to (2,3) with the number of ways to each", "The number of ways to each point.", dict(w=2, h=3, grid="aux", dots={p: (str(v), 135) for p, v in f_.items()}), k=54))
# ---- end of the figure pass ----
done()
