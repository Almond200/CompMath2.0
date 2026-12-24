#!/usr/bin/env python3
"""Figures for algebra-1/A1.6 (Functions, Graphs and Coordinate Interpretation): a parabola from a table, arrows of squaring, opening of parabolas, a shift, a root and a line, a taxi fare, a drive with a rest, a quartic with horizontal lines, and the graphs of seven solutions; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_06.py [--check]
"""
import sys
from math import isclose, sqrt
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.6", "algebra-1")
def path(f, P, s="given"):
    for p, q in zip(P, P[1:]): f.seg(p, q, s)
def curve(f, g, a, b, s="key", sx=1, sy=1, n=60): path(f, [((a + (b - a) * i / n) * sx, g(a + (b - a) * i / n) * sy) for i in range(n + 1)], s)
def axes(f, x0, x1, y0, y1, xn="x", yn="y", d=.35):
    f.arrow((x0, 0), (x1, 0), "given", 7); f.arrow((0, y0), (0, y1), "given", 7); put(f, (x1 - d * .4, -d * 1.3), xn); put(f, (-d * 1.3, y1 - d * .4), yn)
def ticks(f, X, Y, h=.08, ex=.42, ey=.42, sx=1, sy=1, skip=()):
    for v in X:
        f.seg((v * sx, -h), (v * sx, h))
        if v not in skip: put(f, (v * sx, -ex), str(v).replace("-", "−"))
    for v in Y: f.seg((-h, v * sy), (h, v * sy)); put(f, (-ey, v * sy), str(v).replace("-", "−"))
def hole(f, p, r=.11): f.circle(p, r, "key")

# opening: the table of x^2 - 6x + 5
g = lambda x: x * x - 6 * x + 5; assert [g(x) for x in range(7)] == [5, 0, -3, -4, -3, 0, 5]
f = Fig("para", "The parabola y = x squared minus 6x plus 5 with the points for x = 0 to 6; it crosses the axis at 1 and 5 and has its lowest point at (3, −4)", "The points of the table and the curve $y=x^2-6x+5$.", (-1.2, 7.4, -5, 6.6), width=300)
axes(f, -.8, 7.1, -4.7, 6.3); curve(f, g, -.12, 6.12)
for x in range(7): f.dot((x, g(x)))
f.seg((3, -4.8), (3, 5.6), "aux"); ticks(f, (1, 2, 3, 4, 5, 6), (5, -4), skip=(1, 3, 5)); put(f, (3.4, -.42), "3"); put(f, (.68, -.42), "1"); put(f, (5.32, -.42), "5"); keep(f)

# A1.6.1: squaring on two sets
f = Fig("arrows", "Left: arrows from the inputs 0, 1, 2, 3 to the outputs 0, 1, 4, 9. Right: arrows from the inputs −2 to 2 to the outputs 0, 1, 4; two arrows arrive at 4 and two at 1", "Squaring on two sets of inputs. On the right two arrows arrive at $4$ and two at $1$.", (-.8, 10.3, -.8, 5.6), width=380)
def arrows(x, I, O):
    top = 4.4; a = {v: top - i * top / (len(I) - 1) for i, v in enumerate(I)}; b = {v: top - .55 - i * (top - 1.1) / (len(O) - 1) for i, v in enumerate(O)}
    assert {v * v for v in I} == set(O)
    for v in I: put(f, (x, a[v]), str(v).replace("-", "−")); f.arrow((x + .4, a[v]), (x + 2.6, b[v * v]), "key", 7)
    for v in O: put(f, (x + 3, b[v]), str(v))
    put(f, (x, 5.2), "input"); put(f, (x + 3, 5.2), "output")
arrows(0, (0, 1, 2, 3), (0, 1, 4, 9)); arrows(6.2, (-2, -1, 0, 1, 2), (0, 1, 4)); keep(f)

# A1.6.2: what a does
f = Fig("open", "Four parabolas with the vertex at the origin: y = 2x² narrow, y = x², y = x²/3 wide, and y = −x² opening downwards", "The graphs of $y=ax^2$ for $a=2$, $a=1$, $a=\\frac13$ and $a=-1$.", (-4, 5.4, -4.4, 5.8), width=310)
axes(f, -3.8, 3.9, -4.2, 5)
for a, m, s in ((2, 1.5, "key"), (1, 2.08, "given"), (1 / 3, 3.5, "key2"), (-1, 2, "given")): curve(f, lambda x: a * x * x, -m, m, s)
put(f, (1.1, 5.25), "a = 2"); put(f, (2.95, 4.75), "a = 1"); put(f, (4.6, 3.55), "a = 1/3"); put(f, (3.2, -3.7), "a = −1"); keep(f)

# A1.6.3: x^2 and (x - 3)^2 + 1
f = Fig("shift", "The parabola y = x² and the same parabola moved 3 to the right and 1 up; arrows join the points (0,0), (1,1), (2,4) with (3,1), (4,2), (5,5)", "The graphs of $y=x^2$ and $y=(x-3)^2+1$. Every point goes $3$ to the right and $1$ up.", (-2.8, 6.4, -1, 6.7), width=330)
axes(f, -2.6, 6.2, -.7, 6.5); curve(f, lambda x: x * x, -2.3, 2.3, "given"); curve(f, lambda x: (x - 3) ** 2 + 1, .75, 5.25)
for u in (0, 1, 2): assert (u + 3 - 3) ** 2 + 1 == u * u + 1; f.arrow((u, u * u), (u + 3, u * u + 1), "aux", 7); f.dot((u, u * u)); f.dot((u + 3, u * u + 1))
ticks(f, (1, 2, 3, 4, 5), ()); keep(f)

# A1.6.4: root and line
assert [x for x in range(20) if (x - 2) ** 2 == x] == [1, 4] and sqrt(4) == 4 - 2 and sqrt(1) != 1 - 2
f = Fig("cross", "The graph of the square root of x and the line y = x − 2 meet at (4, 2); the line passes through (1, −1), where only the dashed lower half of the sideways parabola is", "The line meets the graph of $\\sqrt x$ only at $(4,2)$. The point $(1,-1)$ lies on the dashed half.", (-1.2, 7, -2.8, 3.6), width=360)
axes(f, -.8, 6.7, -2.5, 3.4); path(f, [(t * t / 400, t / 20) for t in range(0, 51)], "key"); path(f, [(t * t / 400, -t / 20) for t in range(0, 47)], "aux"); f.seg((-.4, -2.4), (5.3, 3.3))
f.dot((4, 2)); f.dot((1, -1)); ticks(f, (1, 4), ()); put(f, (6.2, 2.9), "y = √x"); put(f, (3.6, 3.15), "y = x − 2"); put(f, (2.4, -.62), "(1, −1)"); put(f, (4.75, 1.7), "(4, 2)"); keep(f)

# A1.6.5: the fare
F = lambda x: 5 if x <= 2 else 2 * x + 1; assert [F(x) for x in (1, 2, 3, 5, 10)] == [5, 5, 7, 11, 21] and 2 * 2 + 1 == 5
f = Fig("fare", "The fare is horizontal at 5 dollars up to 2 km and then rises along a line through (5, 11)", "The price of a ride of $x$ km.", (-1, 7.4, -1, 7), width=310)
axes(f, -.4, 7.1, -.4, 6.8, "km", "$", .45); f.seg((0, 2.5), (2, 2.5), "key"); f.seg((2, 2.5), (5.8, 6.3), "key"); hole(f, (0, 2.5)); f.dot((2, 2.5)); f.dot((5, 5.5))
f.seg((5, 0), (5, 5.5), "aux"); f.seg((0, 5.5), (5, 5.5), "aux"); f.seg((2, 0), (2, 2.5), "aux"); ticks(f, (1, 2, 3, 4, 5, 6), ()); put(f, (-.45, 2.5), "5"); put(f, (-.5, 5.5), "11"); keep(f)

# A1.6.6: the drive
D = lambda t: 60 * t if t <= 1 else 60 if t <= 1.5 else 60 + 60 * (t - 1.5); assert D(3) == 150 and (D(3) - D(0)) / 3 == 50 and (D(3) - D(1.5)) / 1.5 == 60
f = Fig("trip", "Distance against time: up to 60 km after 1 hour, horizontal until 1.5 hours, then up to 150 km after 3 hours; a dashed line joins the start with the end", "The drive. The dashed line has the slope $50$, the average speed of the whole trip.", (-1.3, 7.2, -1.1, 5.9), width=340)
axes(f, -.4, 7, -.4, 5.7, "h", "km", .5); P = [(2 * t, D(t) / 30) for t in (0, 1, 1.5, 3)]; path(f, P, "key"); f.seg(P[0], P[3], "aux")
for p in P: f.dot(p)
for t in (1, 2, 3): f.seg((2 * t, -.08), (2 * t, .08)); put(f, (2 * t, -.45), str(t))
for k in (60, 150): f.seg((-.08, k / 30), (.08, k / 30)); put(f, (-.65, k / 30), str(k))
keep(f)

# A1.6.6: x^4 - 4x^2
h = lambda x: x ** 4 - 4 * x * x; assert isclose(h(sqrt(2)), -4) and h(2) == h(0) == 0
f = Fig("hor", "A curve in the shape of a W with zeros −2, 0 and 2 and two lowest points at the height −4; horizontal dashed lines at the heights 2, 0, −2 and −4 meet it 2, 3, 4 and 2 times", "The graph of $y=x^4-4x^2$ and four horizontal lines.", (-3.9, 4.9, -5.1, 4), width=330)
f.arrow((-3.6, 0), (3.9, 0), "given", 7); f.arrow((0, -4.8), (0, 3.9), "given", 7); curve(f, h, -2.2, 2.2, n=90)
for k, n in ((2, 2), (-2, 4), (-4, 2)):
    f.seg((-3, k), (2.8, k), "aux"); put(f, (4, k), f"{n} points"); t = [2 + s * sqrt(4 + k) for s in ((1, -1) if k > -4 else (1,))]; X = sorted({s * sqrt(v) for v in t if v >= 0 for s in (1, -1)}); assert len(X) == n
    for x in X: f.dot((x, k))
for x in (-2, 0, 2): f.dot((x, 0))
put(f, (4.1, .45), "3 points"); keep(f)

# follow the corners
P = [(-2, 0), (0, 4), (3, 1)]; Q = [(u + 1, 3 - 2 * v) for u, v in P]; assert Q == [(-1, 3), (1, -5), (4, 1)]
f = Fig("follow", "The graph of f with corners (−2, 0), (0, 4), (3, 1) and the graph of g with corners (−1, 3), (1, −5), (4, 1)", "The graph of $f$ (thin) and the graph of $g$ (thick).", (-4, 6.3, -5.9, 5.3), width=310)
axes(f, -3.2, 5.4, -5.6, 5); path(f, P); path(f, Q, "key")
for p, dx, dy in zip(P, (-.75, 1.05, .8), (-.55, .15, .75)): f.dot(p); put(f, (p[0] + dx, p[1] + dy), f"({p[0]}, {p[1]})".replace("-", "−"))
for p, dx, dy in zip(Q, (-1.3, 1.25, 1.15), (.2, -.1, -.4)): f.dot(p); put(f, (p[0] + dx, p[1] + dy), f"({p[0]}, {p[1]})".replace("-", "−"))
keep(f)

# 2025 AMC 10A 9, heights divided by 20
c = lambda t: 100 * t * (t - 1) * (t - 2); assert c(.5) == 37.5 and c(1) == 0
f = Fig("cubic", "The graph of 100t(t−1)(t−2) with zeros 0, 1, 2 and the horizontal line at height 25, which it meets three times", "The line $y=25$ meets the graph of $f$ three times.", (-1.3, 5.6, -3, 3.3), width=330)
axes(f, -.8, 5.3, -2.8, 3.1, "t", "y"); curve(f, c, -.14, 2.24, sx=2, sy=1 / 20); f.seg((-.7, 1.25), (5, 1.25), "aux"); put(f, (5.2, 1.55), "25")
def zero(a, b):
    s = c(a) < 25
    for _ in range(60):
        m = (a + b) / 2
        if (c(m) < 25) == s: a = m
        else: b = m
    return a
R = [zero(0, .4), zero(.5, 1), zero(2, 2.3)]
for t in R: assert isclose(c(t), 25, abs_tol=1e-6); f.dot((2 * t, 1.25))
ticks(f, (1, 2), (), sx=2, skip=(1, 2)); put(f, (1.65, -.42), "1"); put(f, (4.35, -.42), "2"); keep(f)

# the machine
f = Fig("mach", "The graph of (x−2)² for x from 0 to 5; the line at height 4 meets it at x = 0 and x = 4, the line at height 9 only at the end x = 5", "The outputs of $(x-2)^2$ for $0\\le x\\le5$, with the heights $4$ and $9$.", (-1.1, 6.3, -.9, 6.1), width=300)
axes(f, -.6, 6, -.4, 5.9); curve(f, lambda x: (x - 2) ** 2, 0, 5, sy=.5); f.seg((-.2, 2), (5.7, 2), "aux"); f.seg((-.2, 4.5), (5.7, 4.5), "aux")
for x in (0, 4, 5): assert (x - 2) ** 2 in (4, 9); f.dot((x, (x - 2) ** 2 / 2))
ticks(f, (1, 2, 3, 4, 5), ()); put(f, (-.45, 2), "4"); put(f, (-.45, 4.5), "9"); keep(f)

# 1998 Fermat 25
A, B, C = (lambda x: 2 * x + 2), (lambda x: x / 2 + 1), (lambda x: 7 - .75 * x); m = lambda x: min(A(x), B(x), C(x)); assert isclose(m(4.8), 3.4) and max(m(i / 100) for i in range(-500, 1200)) <= 3.4 + 1e-9
f = Fig("three", "Three lines: 2x+2 and x/2+1 rise, −3x/4+7 falls; the thick lowest path has its top at (24/5, 17/5)", "The thick path is the smallest of the three numbers.", (-3.9, 10.4, -2.7, 7.4), width=360)
axes(f, -3.6, 10, -2.4, 7.1); f.seg((-2.1, A(-2.1)), (2.3, A(2.3))); f.seg((-3.4, B(-3.4)), (9.5, B(9.5))); f.seg((.4, C(.4)), (8.8, C(8.8)))
path(f, [(-2.1, A(-2.1)), (-2 / 3, A(-2 / 3)), (4.8, 3.4), (8.8, C(8.8))], "key"); f.dot((4.8, 3.4)); f.seg((4.8, 0), (4.8, 3.4), "aux"); put(f, (4.8, -.6), "24/5"); put(f, (4.8, 4.8), "17/5"); keep(f)

# 2017 AMC 10A 12
inS = lambda x, y: any(p == q and r <= p for p, q, r in ((3, x + 2, y - 4), (3, y - 4, x + 2), (x + 2, y - 4, 3)))
G = {(x, y) for x in range(-20, 21) for y in range(-20, 21) if inS(x, y)}; assert G == {(x, y) for x in range(-20, 21) for y in range(-20, 21) if (x == 1 and y <= 7) or (y == 7 and x <= 1) or (y == x + 6 and x >= 1)}
f = Fig("rays", "Three rays from the point (1, 7): one straight down, one to the left, one up to the right", "The three rays start at $(1,7)$.", (-4.6, 5.4, -.9, 11.3), width=230)
axes(f, -4.3, 5, -.6, 11)
for q in ((1, .4), (-4, 7), (4.6, 10.6)): f.arrow((1, 7), q, "key", 8)
f.dot((1, 7)); put(f, (2.9, 6.4), "(1, 7)"); ticks(f, (1,), (), ex=.6); keep(f)

# 2009 Columbus 47
k = 5 / 12; d = abs(3 - 2 * k) / sqrt(1 + k * k); assert isclose(d, 2); T = (-2 * k / sqrt(1 + k * k), 1 + 2 / sqrt(1 + k * k)); assert isclose(T[1] - 4, k * (T[0] - 2)) and isclose((4 - 1) / 4, .75)
from math import cos, sin, pi
f = Fig("semi", "The upper half of a circle with ends (−2, 1) and (2, 1) and two lines from (2, 4): one touches the half circle, the other passes through its left end", "The two special lines through $(2,4)$.", (-3.9, 3.9, -.9, 4.9), width=330)
axes(f, -3.5, 3.6, -.6, 4.7); path(f, [(2 * cos(pi * i / 60), 1 + 2 * sin(pi * i / 60)) for i in range(61)], "key"); f.seg((2.6, 4.45), (-3.2, .1)); f.seg((3, 4 + k), (-3.4, 4 - 5.4 * k))
for p in ((2, 4), (-2, 1), (2, 1), T): f.dot(p)
put(f, (2.75, 3.8), "(2, 4)"); put(f, (-3.05, 1.2), "(−2, 1)"); put(f, (2.1, .55), "(2, 1)"); keep(f)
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
q2 = lambda a, h, k: (lambda x: a * (x - h) ** 2 + k)
sq_ = lambda x: x * x
keep(plot("c-gr", "Two parabolas through (1, 5) and (9, 5), one opening upward and one downward, both with the axis x = 5", "Two of the possible graphs. Both have the axis $x=5$.", (-1, 11, -1, 11), (q2(.3, 5, .2), "key"), (q2(-.3, 5, 9.8), "key2"), pts={(1, 5): ("(1, 5)", 180), (9, 5): ("(9, 5)", 0)}, segs=[((5, -1), (5, 11), "aux")]))
keep(plot("ex-06h", "The parabola y = x^2 - 6x + 11 and the horizontal line of height 3 through the points (2, 3) and (4, 3)", "The points at the height $3$ have the inputs $2$ and $4$.", (-.5, 6.5, -.5, 12), (q2(1, 3, 2), "key"), segs=[((-.5, 3), (6.5, 3), "aux")], pts={(2, 3): ("(2, 3)", 200), (4, 3): ("(4, 3)", -20), (0, 11): ("(0, 11)", 0)}))
keep(plot("p-10i", "The line y = -x + 4 with the axes; the triangle between them has two legs of length 4", "The line $y=-x+4$ makes a triangle with two legs of length $4$.", (-1, 5.5, -1, 5.5), (lambda x: 4 - x, "key"), pts={(4, 0): ("4", -90), (0, 4): ("4", 0)}, fill=[[(0, 0), (4, 0), (0, 4)]], sy=1))
keep(plot("p-24m", "The segment from (4, 202) to (20, 24) and the lines from the origin to its ends, with a line y = mx between them that meets the segment", "The lines from the origin to the ends of the segment, and one line between them.", (-2, 34, -15, 220), (lambda x: 50.5 * x, 0, 4, "given"), (lambda x: 1.2 * x, 0, 20, "given"), (lambda x: 9 * x, 0, 22, "key2"), ([(4, 202), (20, 24)], "key"), pts={(4, 202): ("(4, 202)", 10), (20, 24): ("(20, 24)", 20)}, width=360))
keep(plot("p-64g", "The two lines x = 2y and x = -2y through the origin", "The graph is a pair of lines.", (-4, 4, -2.5, 2.5), (lambda x: x / 2, "key"), (lambda x: -x / 2, "key"), pts={(2, 1): ("(2, 1)", 110), (2, -1): ("(2, −1)", -110)}, sy=1))
keep(plot("p-16v", "The parabola y = x^2 - 2x + 3 with the vertex (1, 2)", "The vertex is $(1,2)$.", (-2, 4, -1, 10), (q2(1, 1, 2), "key"), pts={(1, 2): ("(1, 2)", -90)}))
keep(plot("ex-23p", "The parabola y = x^2 with vertex at the origin and the image, a parabola opening downward with vertex (44, 16) and roots 40 and 48; the center (22, 8) is the midpoint of the vertices", "The center $C(22,8)$ is the midpoint of the two vertices.", (-7, 53, -8, 26), (sq_, "key"), (q2(-1, 44, 16), "key2"), segs=[((0, 0), (44, 16), "aux")], pts={(0, 0): None, (44, 16): ("(44, 16)", 90), (22, 8): ("C", 120), (40, 0): ("40", -130), (48, 0): ("48", -50)}, sy=1, width=440))
keep(plot("ex-03r", "A parabola moved to the right, its reflection moved to the left, and their sum, a line through the origin", "An example with $a>0$ and $h=0$: $f$ (blue), $g$ (red) and the line $f+g$ (black).", (-12, 12, -9, 9), (q2(.15, 5, 1.5), "key"), (q2(-.15, -5, -1.5), "key2"), (lambda x: -3 * x, "given")))
assert near(q2(.15, 5, 1.5)(2) + q2(-.15, -5, -1.5)(2), -6)
keep(plot("p-o31", "The parabola with vertex (2, -3) and the same parabola moved 3 to the left and 2 up, with vertex (-1, -1)", "The graph moves $3$ to the left and $2$ up.", (-4.5, 5.5, -4.5, 7), (q2(1, 2, -3), "given"), (q2(1, -1, -1), "key"), segs=[((2, -3), (-1, -3), "aux"), ((-1, -3), (-1, -1), "aux")], pts={(2, -3): ("(2, −3)", -30), (-1, -1): ("(−1, −1)", 200)}))
keep(plot("p-12b", "The parabola y = 5x^2 and three graphs below it: 5x^2 - 2, 2x^2 - 2 and -3x^2 - 2", "The graph of $y=5x^2$ (black) and three graphs with $b=-2$: $a=5$, $a=2$ and $a=-3$.", (-2.2, 2.2, -10, 12), (lambda x: 5 * x * x, "given"), (lambda x: 5 * x * x - 2, "key"), (lambda x: 2 * x * x - 2, "key"), (lambda x: -3 * x * x - 2, "key")))
d8 = lambda x: 4 - x * x / 8
keep(plot("ex-08k", "The fixed parabola y = 4 - x^2/8 and three moving parabolas y = x^2 - k: for k = -4 they touch at (0, 4), for k = 32 they meet on the x-axis", "The fixed parabola (black) and $y=x^2-k$ for $k=-4$, $k=8$ and $k=32$.", (-8, 8, -33, 16), (d8, "given"), (lambda x: x * x + 4, "key"), (lambda x: x * x - 8, "key"), (lambda x: x * x - 32, "key2"), pts={(0, 4): None, (math.sqrt(32), 0): None, (-math.sqrt(32), 0): None, (math.sqrt(32 / 3), 8 / 3): None, (-math.sqrt(32 / 3), 8 / 3): None}))
assert near(d8(math.sqrt(32 / 3)), 32 / 3 - 8)
keep(plot("ex-26m", "The parabola y = x^2 and the line y = 3x + 7/4, which meet at x = -1/2 and x = 7/2; a right triangle with legs 4 and 12 between the common points", "The common points are $4$ apart in the $x$-direction and $12$ apart in the $y$-direction.", (-3.2, 4.6, -1, 15), (sq_, "key"), (lambda x: 3 * x + 1.75, "given"), segs=[((-.5, .25), (3.5, .25), "key2"), ((3.5, .25), (3.5, 12.25), "key2")], pts={(-.5, .25): None, (3.5, 12.25): None}, tags=[((2.2, .25), "4", -90), ((3.5, 6), "12", 0)]))
keep(plot("p-o43", "The graph of y = sqrt(x+6) and the line y = x; they meet only at (3, 3)", "The graphs meet only at $(3,3)$.", (-7, 7, -3, 6), (lambda x: math.sqrt(max(0, x + 6)), -6, 7, "key"), (lambda x: x, "key2"), pts={(3, 3): ("(3, 3)", -30), (-2, 2): ("(−2, 2)", 110), (-2, -2): ("(−2, −2)", 180)}, segs=[((-2, 2), (-2, -2), "aux")], sy=1))
keep(plot("p-02i", "The parabola y = 3x - x^2 and the line y = 3 - x meet at (1, 2) and (3, 0)", "The common points are $(1,2)$ and $(3,0)$.", (-1, 4, -3, 4), (lambda x: 3 * x - x * x, "key"), (lambda x: 3 - x, "key2"), pts={(1, 2): ("(1, 2)", 60), (3, 0): ("(3, 0)", 45)}, sy=1))
keep(plot("p-09d", "The parabola y = x^2 + x and the line y = 3x - 1, which touches it at (1, 2)", "The path of the dog touches the line at $(1,2)$.", (-3, 3.4, -2, 9), (lambda x: x * x + x, "key"), (lambda x: 3 * x - 1, "given"), pts={(1, 2): ("(1, 2)", -20), (3, 8): ("(3, 8)", -20)}))
keep(plot("p-57d", "Near the top, the curve x^2 + y = 10 and the line x + y = 10 meet at (0, 10) and (1, 9)", "The two common points $(0,10)$ and $(1,9)$.", (-1.6, 1.9, 7.4, 10.7), (lambda x: 10 - x * x, "key"), (lambda x: 10 - x, "key2"), segs=[((0, 10), (0, 9), "aux"), ((0, 9), (1, 9), "aux")], pts={(0, 10): ("(0, 10)", 60), (1, 9): ("(1, 9)", 20)}, sy=1, names=None, axes=False, tags=[((0, 9.5), "1", 180), ((.5, 9), "1", -90)]))
keep(plot("p-06s", "The parabolas y = x^2 and y = 2x^2 - 3x + 2 meet at (1, 1) and (2, 4); the line through these points is drawn", "The line through $(1,1)$ and $(2,4)$ rises $3$ in one step.", (-.8, 2.8, -1.2, 7), (sq_, "key"), (lambda x: 2 * x * x - 3 * x + 2, "key2"), (lambda x: 3 * x - 2, "given"), pts={(1, 1): ("(1, 1)", -30), (2, 4): ("(2, 4)", -20)}))
keep(plot("p-55l", "Four lines through the point (2, 2/3): a rising line, a falling line, a horizontal and a vertical line", "All four lines pass through $\\left(2,\\frac23\\right)$.", (-.8, 4.5, -2, 3), (lambda x: 2 - 2 * x / 3, "key"), (lambda x: (4 * x - 6) / 3, "key"), (lambda x: 2 / 3, "given"), segs=[((2, -2), (2, 3), "given")], pts={(2, 2 / 3): None}, sy=1))
keep(plot("p-60c", "The circle with radius 3 around the origin and the horizontal lines y = 3 and y = -3, which touch it", "The lines $y=3$ and $y=-3$ touch the circle.", (-4.2, 4.2, -4, 4), (arcp(O, 3, 0, 360), "key"), (lambda x: 3, "given"), (lambda x: -3, "given"), pts={(0, 3): ("(0, 3)", 55), (0, -3): ("(0, −3)", -55)}, sy=1))
a_, b_ = 5 - math.sqrt(76), 5 + math.sqrt(76)
keep(plot("p-23m", "The parabola y = x^2 and the line y = 10x + 51 with the common points A and B and their midpoint M at (5, 101)", "The midpoint $M(5,101)$ of $AB$ is on the line.", (-9, 17, -20, 230), (sq_, "key"), (lambda x: 10 * x + 51, "given"), pts={(a_, a_ * a_): ("A", 180), (b_, b_ * b_): ("B", 180), (5, 101): ("M", -40)}))
rt = math.sqrt(7); ce = (3, 1.5); assert near(dist(ce, (0, 2)), dist(ce, (3 + rt, 0)))
keep(plot("r-20c", "The parabola y = x^2 - 6x + 2, the circle through its two points on the x-axis and the point (0, 2), and their fourth common point (6, 2), symmetric about the line x = 3", "Both curves are symmetric about the line $x=3$.", (-1.5, 7.5, -7.5, 6), (q2(1, 3, -7), "key"), (arcp(ce, dist(ce, (0, 2)), 0, 360), "key2"), segs=[((3, -7.5), (3, 6), "aux")], pts={(0, 2): ("(0, 2)", 180), (6, 2): ("(6, 2)", 0), (3 + rt, 0): None, (3 - rt, 0): None}, sy=1))
f3 = lambda x: 2 * x * x - 3 * x - 1; assert f3(-1) == 4 and f3(2) == 1
keep(plot("r-14p", "The parabola y = 2x^2 - 3x - 1 through (-1, 4) and (2, 1), with two points on the x-axis, and the parabola for a = 1, which only touches the axis", "The graph for $a=2$ (blue). For $a=1$ (dashed) the graph only touches the $x$-axis.", (-2.2, 3.4, -3, 7), (f3, "key"), (lambda x: x * x - 2 * x + 1, "aux"), pts={(-1, 4): ("(−1, 4)", 200), (2, 1): ("(2, 1)", -20)}))
keep(plot("r-20p", "The parabola y = x^2 - 3 and a line y = mx through the origin that meets it at two points on different sides of the y-axis", "A line through the origin meets the parabola on both sides of the $y$-axis.", (-3.4, 3.6, -4, 6), (lambda x: x * x - 3, "key"), (lambda x: x / 2 , "given"), (lambda x: 2 * x, "given"), pts={(-1.5, -.75): None, (2, 1): None, (3, 6): None, (-1, -2): None}))
keep(plot("r-70l", "Four lines with different slopes through the point (2, 3); two belong to the first graph and two to the second", "All four lines pass through $(2,3)$.", (-1.2, 5.2, -.6, 6), (lambda x: 5 - x, "key"), (lambda x: (2 * x + 5) / 3, "key"), (lambda x: x + 1, "key2"), (lambda x: (12 - 3 * x) / 2, "key2"), pts={(2, 3): None}, tags=[((2, 3), "(2, 3)", -90)], sy=1))
keep(plot("r-19v", "The graph of y = |x| above the parabola y = -x^2 - 3x - 2; the shortest vertical segment between them is at x = -1, from (-1, 0) to (-1, 1)", "The shortest segment is at $x=-1$ and has the length $1$.", (-3.6, 1.6, -4, 3.6), (abs, "key"), (lambda x: -x * x - 3 * x - 2, "key2"), segs=[((-1, 0), (-1, 1), "given")], pts={(-1, 1): ("A", 60), (-1, 0): ("B", -110)}, sy=1))
l5 = lambda x: 5 * x + 3
keep(plot("r-01m", "The line y = 5x + 3 with three points on it, the point Q = (3, -2) and the midpoints, which lie on a parallel line", "The midpoints lie on a line parallel to $y=5x+3$.", (-2.4, 4, -8, 10), (l5, "key"), (lambda x: 5 * x - 7, "key2"), segs=[((p_, l5(p_)), (3, -2), "aux") for p_ in (-1.5, 0, 1)], pts={(3, -2): ("Q", -30), **{(p_, l5(p_)): None for p_ in (-1.5, 0, 1)}, **{((p_ + 3) / 2, (l5(p_) - 2) / 2): None for p_ in (-1.5, 0, 1)}}))
# ---- end of the figure pass ----
done()
