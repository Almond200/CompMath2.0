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
done()
