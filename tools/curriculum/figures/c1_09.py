"""Figures of C1.9."""
import math
from geometry1 import *

keep, done = book("C1.9", "combinatorics-1")


def grid(f, w, h, x0=0, y0=0):
    for i in range(w + 1): f.seg((x0 + i, y0), (x0 + i, y0 + h), "given")
    for j in range(h + 1): f.seg((x0, y0 + j), (x0 + w, y0 + j), "given")


def sq(f, x, y, s=1): f.poly([(x, y), (x + s, y), (x + s, y + s), (x, y + s)], "ff")


f = Fig("three", "A table with six rows and six columns, both numbered 1 to 6. The six squares with the sum 7 are shaded; they lie on a falling diagonal. The six squares with two equal numbers carry a dot; they lie on the rising diagonal.",
        "The $36$ ordered pairs. The shaded ones have the sum $7$, and the ones with a dot are doubles.", (-.7, 6.2, -.7, 6.2), width=290)
for i in range(6): sq(f, i, 5 - i)
grid(f, 6, 6)
for i in range(6):
    f.dot((i + .5, i + .5)); put(f, (i + .5, -.35), str(i + 1), 16); put(f, (-.35, i + .5), str(i + 1), 16)
keep(f)

f = Fig("ring", "A circle with twenty seats. The seat at the top is taken. The two seats next to it are crossed out. The seventeen other seats form an arc below.",
        "One seat is taken, two are forbidden, and $17$ seats are left in a row.", (-1.6, 1.6, -1.6, 1.7), width=250)
f.circle((0, 0), 1.25, "aux")
for i in range(20):
    p = ray((0, 0), 90 - 18 * i, 1.25)
    if i == 0: f.circle(p, .13, "key"); f.dot(p)
    elif i in (1, 19):
        for d in (1, -1): f.seg((p[0] - .1, p[1] - .1 * d), (p[0] + .1, p[1] + .1 * d), "key")
    else: f.dot(p)
keep(f)

f = Fig("series", "A tree for a series after the first two games. The branch L, L goes on with J, J, J. The branch J, L goes on with J, J, or with J, L, J, or with L, J, J.",
        "The four possible series, with $L$ for a win of the Lakers and $J$ for a win of the Jazz.", (-.3, 8.4, -.5, 4.2), width=400)
rowsx = [("LLJJJ", "1/32", 3.6), ("JLJJ", "1/16", 2.4), ("JLJLJ", "1/32", 1.2), ("JLLJJ", "1/32", 0)]
for w, t, y in rowsx:
    for i, c in enumerate(w):
        if c == "L": f.poly([(i, y - .4), (i + .8, y - .4), (i + .8, y + .4), (i, y + .4)], "ff")
        polygon(f, [(i, y - .4), (i + .8, y - .4), (i + .8, y + .4), (i, y + .4)], "given"); put(f, (i + .4, y), c, 16)
    put(f, (6.4, y), t, 17)
keep(f)

f = Fig("cakes", "Six round cakes, each cut into four pieces. The first has no cherry. The second has one. The third has two on neighboring pieces, the fourth two on opposite pieces. The fifth has three and the sixth four. Under the cakes are the numbers 1, 4, 4, 2, 4, 1.",
        "The six cakes, and the number of positions of each one.", (-1.2, 14.7, -1.9, 1.2), width=450)
for k, (on, n) in enumerate((((), 1), ((0,), 4), ((0, 1), 4), ((0, 2), 2), ((0, 1, 2), 4), ((0, 1, 2, 3), 1))):
    c = (2.7 * k, 0); f.circle(c, 1, "given"); f.seg((c[0] - 1, 0), (c[0] + 1, 0), "given"); f.seg((c[0], -1), (c[0], 1), "given")
    for i in on: f.dot(ray(c, 45 + 90 * i, .55))
    put(f, (c[0], -1.5), str(n), 18)
keep(f)

f = Fig("turn", "A 3 by 3 board. Arrows lead from corner to corner in a circle, and from the middle of one side to the middle of the next side.",
        "The two circles of four squares.", (-.1, 6.8, -.1, 3.1), width=360)
for x0, pts in ((0, ((.5, 2.5), (2.5, 2.5), (2.5, .5), (.5, .5))), (3.7, ((1.5, 2.5), (2.5, 1.5), (1.5, .5), (.5, 1.5)))):
    for p in pts: sq(f, x0 + p[0] - .5, p[1] - .5)
    grid(f, 3, 3, x0)
    for a, b in zip(pts, pts[1:] + pts[:1]):
        d = math.dist(a, b); u = ((b[0] - a[0]) / d, (b[1] - a[1]) / d)
        f.arrow((x0 + a[0] + .22 * u[0], a[1] + .22 * u[1]), (x0 + b[0] - .22 * u[0], b[1] - .22 * u[1]), "key")
keep(f)

f = Fig("frustum", "A solid between two parallel squares. The small square at x = 0 has the side one half, the large square at x = one half has the side 1. Dashed lines extend the solid to a point at x = minus one half.",
        "The square grows with $x$. The dashed part completes the pyramid.", (-3.4, 4.1, -.5, 4.3), width=330)
def sqr(x, s): return [(x * 6 + .55 * a, .35 * a + b * 3.2) for a, b in ((0, 0), (s * 2, 0), (s * 2, s), (0, s))]
A, B2, top = sqr(0, .5), sqr(.5, 1), (-3, 0)
f.poly(B2, "ff"); polygon(f, B2, "given")
for i in range(4): f.seg(A[i], B2[i], "aux" if i == 1 else "given"); f.seg(top, A[i], "aux")
for i in range(4): f.seg(A[i], A[(i + 1) % 4], "aux" if i in (0, 1) else "given")
f.dot(top); put(f, (0, -.35), "x = 0", 15); put(f, (3, -.35), "x = 1/2", 15)
keep(f)

f = Fig("chairs", "Six chairs numbered 0 to 5 around a circle. The chairs 0, 2 and 4 are joined to a triangle, and the chairs 1, 3 and 5 to another one. Dashed lines join opposite chairs.",
        "Moves by two chairs stay in a triangle. The dashed moves change the triangle.", (-1.6, 1.6, -1.6, 1.6), width=250)
q = [ray((0, 0), 90 - 60 * i, 1.2) for i in range(6)]
for i in range(6): f.seg(q[i], q[(i + 2) % 6], "key" if i % 2 == 0 else "given")
for i in range(3): f.seg(q[i], q[i + 3], "aux")
for i, p in enumerate(q): f.dot(p); put(f, ray((0, 0), 90 - 60 * i, 1.45), str(i), 17)
keep(f)
# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
keep(board("a-08", "A 3 by 3 block with the three rising diagonals of 2, 3 and 2 squares drawn through the centers", "An upright $3\\times3$ block with the diagonals of one direction. They have $2$, $3$ and $2$ squares.", dict(w=3, h=3, dots={(x + .5, y + .5): None for x in range(3) for y in range(3)}, lines=[([(.5, 1.5), (1.5, 2.5)], "key"), ([(.5, .5), (2.5, 2.5)], "key"), ([(1.5, .5), (2.5, 1.5)], "key")]), k=52))
P = {f"~{i}": deg(90 - 60 * i) for i in range(6)}
keep(draw("d-17", "A round table with six seats; Bob's seat is at the top, and the two seats next to it are ringed", "Two of the other five seats are next to Bob.", P, circ=[(O, 1, g), (P["~1"], .12, "key"), (P["~5"], .12, "key")], names={k: ("Bob" if k == "~0" else "") for k in P}))
P = {f"~{i}": p for i, p in enumerate([(1, 2.4), (2, 2.4), (3, 2.4), (1, -.4), (2, -.4), (3, -.4), (-.4, 1), (4.4, 1)])}; P |= {"~a": (0, 0), "~b": (4, 0), "~c": (4, 2), "~d": (0, 2)}
keep(draw("d-25", "A rectangular table with three seats at each long side and one at each short side; the two pairs of neighboring seats at each long side are joined", "The four pairs of neighbors at the long sides.", P, given="~a-~b-~c-~d-~a", key="~0-~1-~2 ~3-~4-~5", hide="~a ~b ~c ~d", names={k: "" for k in P}))
def ch3(i, B, C, D):
    c = (2.9 * i, 0); q = [add(c, deg(a)) for a in (130, 40, -35, -140)]; return q
P = {}; tg = []; gv = []; 
for i, (o, cs) in enumerate((("ABCD", ((0, 1), (2, 3))), ("ACBD", ((0, 2), (1, 3))), ("ACDB", ((0, 3), (1, 2))))):
    for k, a in enumerate((130, 40, -35, -140)): P[f"~{i}{k}"] = add((2.9 * i, 0), deg(a)); tg.append((P[f"~{i}{k}"], o[k], a))
    gv += [f"~{i}{a}-~{i}{b}" for a, b in cs]; assert all({o[a], o[b]} in ({"A", "B"}, {"C", "D"}) for a, b in cs)
keep(draw("f-96", "Three circles with the same four points; the partner B of A is the next point, the opposite point, or the last point, and only in the middle picture the chords AB and CD cross", "The three possible places for $B$. The chords cross only in the middle picture.", P, circ=[((2.9 * i, 0.0), 1, g) for i in range(3)], given=f"{gv[0]} {gv[1]} {gv[4]} {gv[5]}", key=f"{gv[2]} {gv[3]}", names={k: "" for k in P}, tags=tg, width=460))
keep(board("ex-nine", "A 3 by 3 grid; the squares where rows 1 and 3 meet columns 1 and 2 are shaded and marked E, the others O", "Even numbers (E) in two rows and two columns. Every row and every column has $0$ or $2$ of them.", dict(w=3, h=3, fill=[(0, 0), (1, 0), (0, 2), (1, 2)], text={(x, y): "E" if y != 1 and x < 2 else "O" for x in range(3) for y in range(3)}), k=48))
P = {f"~{i}": deg(90 - 60 * i) for i in range(6)}
keep(draw("g-99", "Six points on a circle; four of them are joined to form a convex quadrilateral", "One of the $15$ quadrilaterals.", P, circ=[(O, 1, g)], key="~0-~1-~3-~4-~0", names={k: "" for k in P}))
def tilt(k, j): return [(.5 + j, .5), (.5 + k, .5 + j), (.5 + k - j, .5 + k), (.5, .5 + k - j), (.5 + j, .5)]
keep(board("g-15", "Three copies of a 4 by 4 part of the grid; in each an upright square of 3 steps is dashed and one of its three inscribed squares is drawn", "The case $k=3$: one upright square of centers holds three squares.", *[dict(w=4, h=4, lines=[(tilt(3, 0), "aux"), (tilt(3, j), "key")], dots={p: None for p in tilt(3, j)[:4]}) for j in range(3)], k=28, gap=.8))
keep(board("g-24", "Two 3 by 3 grids; in the first the middle row is 0 0 0 with one more zero, in the second the middle row and middle column are all ones and the corners are zeros", "Left: a line of zeros. Right: two crossing lines of ones use all five ones.", dict(w=3, h=3, fill=[(0, 1), (1, 1), (2, 1)], text={(x, y): "0" if y == 1 or (x, y) == (2, 2) else "1" for x in range(3) for y in range(3)}), dict(w=3, h=3, fill=[(0, 1), (1, 1), (2, 1), (1, 0), (1, 2)], text={(x, y): "1" if y == 1 or x == 1 else "0" for x in range(3) for y in range(3)}), k=40))
P = {f"~{i}": deg(90 - 360 * i / 21) for i in range(21)}
keep(draw("g-18", "The 21 vertices of a regular polygon; two segments share a vertex, and two others cross inside", "Two segments with a common vertex (green) and two that cross inside (orange).", P, given="-".join(f"~{i}" for i in list(range(21)) + [0]), key="~14-~17-~11", key2="~1-~6 ~3-~9", names={k: "" for k in P}, circ=[]))
keep(board("r-o5", "A grid from (0,0) to (3,3) with the point (1,1) marked and a path through it", "A path through $(1,1)$.", dict(w=3, h=3, dots={(0, 0): ("(0, 0)", -90), (3, 3): ("(3, 3)", 90), (1, 1): None}, lines=[(way((0, 0), "NEENEN"), "key")]), k=50))
Z = bx(1, 1, 1)
keep(draw("ch-19", "A cube with three visible faces that meet at the corner V: the front, the right and the top face", "At a corner such as $V$ three faces meet, one from each pair of opposite faces.", Z, given=vis, aux=inv, fill="000-100-101-001", fill2="100-110-111-101", names={**{k: "" for k in Z}, "101": "V"}, hide="000 100 010 001 110 011 111", at={"101": 150}))
keep(board("ch-23", "A 3 by 3 grid; the middle cell S is shaded, the two others in its row are marked smaller, the two others in its column larger", "The cell $S$ is a saddle point when the others in its row are smaller and the others in its column are larger.", dict(w=3, h=3, fill=[(1, 1)], text={(1, 1): "_S", (0, 1): "smaller", (2, 1): "smaller", (1, 0): "larger", (1, 2): "larger"}, size=14), k=60))
# ---- end of the figure pass ----
done()
