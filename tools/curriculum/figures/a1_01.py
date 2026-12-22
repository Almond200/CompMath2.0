#!/usr/bin/env python3
"""Figures for algebra-1/A1.1 (Expressions, Identities and Factoring): areas cut into parts; each asserts what it shows.

usage: python3 tools/curriculum/figures/a1_01.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("A1.1", "algebra-1")
def box(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
def shade(f, *p): f.poly(list(p), "ff")
def mid(p): return (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))
def table(f, xs, ys, cells, top, left):
    """A rectangle cut at xs and ys; cells[row from the top][column], with side names above and on the left."""
    for x in xs: f.seg((x, ys[0]), (x, ys[-1]))
    for y in ys: f.seg((xs[0], y), (xs[-1], y))
    n = len(ys) - 1
    for i in range(n):
        for j in range(len(xs) - 1): put(f, ((xs[j] + xs[j + 1]) / 2, (ys[n - i] + ys[n - i - 1]) / 2), cells[i][j])
    for j, t in enumerate(top): f.length((xs[j], ys[-1]), (xs[j + 1], ys[-1]), t, 1, True)
    for i, t in enumerate(left): f.length((xs[0], ys[n - i - 1]), (xs[0], ys[n - i]), t, 1, True)

# A1.1.1: the distance from -2/3 to 3/4
a, b = -2 / 3, 3 / 4; assert close(b - a, 17 / 12)
f = Fig("line", "A number line with marks at minus two thirds, 0 and three quarters; the way from minus two thirds to 0 has length two thirds, and from 0 to three quarters it is three quarters",
        "From $-\\frac23$ to $0$ is $\\frac23$, and from $0$ to $\\frac34$ is $\\frac34$.", (-1.15, 1.15, -.32, .3), width=440)
f.arrow((-1.1, 0), (1.1, 0), "given", 8)
for x, t in ((-1, "−1"), (0, "0"), (1, "1"), (a, "−2/3"), (b, "3/4")):
    f.seg((x, -.03), (x, .03)); put(f, (x, -.14), t)
f.seg((a, 0), (0, 0), "key"); f.seg((0, 0), (b, 0), "key2")
put(f, (a / 2, .11), "2/3"); put(f, (b / 2, .11), "3/4")
keep(f)

# A1.1.2: how 3(x + 2)^2 - 5 is built
f = Fig("tree", "A tree: at the top the subtraction, below it 3 times the square and the number 5; the product splits into 3 and the square; the square comes from x plus 2",
        "How $3(x+2)^2-5$ is built. The operation at the top is done last.", (-2.1, 3.1, -3.5, .5), width=360)
N = {"minus": (1, 0, "subtract"), "times": (0, -1, "multiply"), "five": (2, -1, "5"), "three": (-1, -2, "3"), "sq": (1, -2, "square"), "plus": (1, -3, "x + 2")}
for p, q in (("minus", "times"), ("minus", "five"), ("times", "three"), ("times", "sq"), ("sq", "plus")):
    A, B = N[p][:2], N[q][:2]; f.seg((A[0], A[1] - .2), (B[0], B[1] + .24))
for x, y, t in N.values(): put(f, (x, y), t)
keep(f)

# A1.1.3: distributive law and squares
f = Fig("dist", "A rectangle of height a and width b + c, cut into rectangles ab and ac", "The whole rectangle is $a(b+c)$, and the parts are $ab$ and $ac$.", (-.7, 5.2, -.2, 2.7), width=330)
shade(f, *box(0, 0, 3, 2)); table(f, [0, 3, 5], [0, 2], [["ab", "ac"]], ["b", "c"], ["a"]); assert 2 * 5 == 2 * 3 + 2 * 2; keep(f)

p, q = 3, 1.4
f = Fig("sq", "A square of side a + b cut into the squares a squared and b squared and two rectangles ab", "$(a+b)^2$ consists of $a^2$, $b^2$ and two rectangles $ab$.", (-.7, 4.6, -.2, 5.1), width=270)
shade(f, *box(0, q, p, p + q)); shade(f, *box(p, 0, p + q, q)); table(f, [0, p, p + q], [0, q, p + q], [["a²", "ab"], ["ab", "b²"]], ["a", "b"], ["a", "b"]); keep(f)

# a^2 - b^2: cut the L-shape along the height of b, turn the right part and put it on top
a, b = 4.0, 1.5; g = 6.2
f = Fig("dos", "Left: a square of side a with a square of side b removed at the lower right, and the rest cut into two rectangles. Right: the same two rectangles side by side as one rectangle with the sides a + b and a minus b",
        "The two parts of $a^2-b^2$ fill a rectangle with the sides $a+b$ and $a-b$.", (-.7, g + a + b + .3, -.9, 4.7), width=520)
P1 = box(0, b, a, a); P2 = box(0, 0, a - b, b); assert close(area(P1) + area(P2), a * a - b * b)
shade(f, *P1); polygon(f, P1); polygon(f, P2); f.seg((a - b, 0), (a, 0), "aux"); f.seg((a, 0), (a, b), "aux")
put(f, mid(P1), "1"); put(f, mid(P2), "2"); f.length((0, a), (a, a), "a", 1, True); f.length((0, 0), (0, a), "a", 1, True)
f.length((a - b, 0), (a, 0), "b", -1, True); f.length((a, 0), (a, b), "b", -1, True)
y = .75; Q1 = box(g, y, g + a, y + a - b); Q2 = box(g + a, y, g + a + b, y + a - b); assert close(area(Q1), area(P1)) and close(area(Q2), area(P2)) and close(area(Q1) + area(Q2), (a + b) * (a - b))
shade(f, *Q1); polygon(f, Q1); polygon(f, Q2); put(f, mid(Q1), "1"); put(f, mid(Q2), "2")
f.length((g, y + a - b), (g + a, y + a - b), "a", 1, True); f.length((g + a, y + a - b), (g + a + b, y + a - b), "b", 1, True); f.length((g, y), (g, y + a - b), "a − b", 1, True)
keep(f)

X = [0, 2.6, 4.4, 5.6]; Y = [0, 1.2, 3.0, 5.6]
f = Fig("tri", "A square of side a + b + c cut into nine parts: the squares of a, b and c on the diagonal, and each of the products ab, bc and ca twice",
        "Three squares lie on the diagonal, and each product occurs twice.", (-.7, 5.8, -.2, 6.3), width=300)
for i in range(3): shade(f, *box(X[i], Y[2 - i], X[i + 1], Y[3 - i])); assert close(X[i + 1] - X[i], Y[3 - i] - Y[2 - i])
table(f, X, Y, [["a²", "ab", "ca"], ["ab", "b²", "bc"], ["ca", "bc", "c²"]], ["a", "b", "c"], ["a", "b", "c"]); keep(f)

# A1.1.4: grouping
f = Fig("box", "A rectangle with the sides x + 2 and y + 3 cut into the parts xy, 3x, 2y and 6", "$xy+3x+2y+6=(x+2)(y+3)$.", (-.8, 5.5, -.2, 4.4), width=300)
table(f, [0, 3.4, 5.3], [0, 1.4, 3.7], [["xy", "3x"], ["2y", "6"]], ["y", "3"], ["x", "2"]); keep(f)

# A1.1.6: four rectangles around a square
a, b = 3.4, 1.4; s = a + b
f = Fig("four", "A square of side a + b filled by four rectangles with the sides a and b around a small square of side a minus b", "Four rectangles $ab$ and the square $(a-b)^2$ fill the square $(a+b)^2$.", (-.7, s + .2, -.2, s + .7), width=280)
R = [box(0, b, b, s), box(b, a, s, s), box(a, 0, s, a), box(0, 0, a, b)]; C = box(b, b, a, a); assert all(close(area(r), a * b) for r in R) and close(area(C), (a - b) ** 2) and close(4 * a * b + (a - b) ** 2, s * s)
shade(f, *C); polygon(f, box(0, 0, s, s)); f.seg((b, b), (b, s)); f.seg((b, a), (s, a)); f.seg((a, 0), (a, a)); f.seg((0, b), (a, b))
for r in R: put(f, mid(r), "ab")
put(f, mid(C), "(a − b)²"); f.length((0, s), (b, s), "b", 1, True); f.length((b, s), (s, s), "a", 1, True); f.length((0, b), (0, s), "a", 1, True); f.length((0, 0), (0, b), "b", 1, True)
keep(f)

A, B, C, D = box(0, 0, 24, 7); assert close(dist(A, C), 25)
f = Fig("lot", "A rectangle with the sides a and b and a diagonal of length 25", "$a^2+b^2=25^2$ and $ab=168$.", (-2.5, 25, -2.8, 8), width=360)
shade(f, A, B, C, D); polygon(f, [A, B, C, D]); f.seg(A, C, "key"); f.length(A, B, "a", -1, True); f.length(B, C, "b", -1, True); f.length(A, C, "25", 1); keep(f)

f = Fig("twosq", "Two squares next to each other, with the sides a and b", "The areas have the sum $85$, and the sides have the sum $13$.", (-.5, 14.4, -2, 8), width=330)
polygon(f, box(0, 0, 7, 7)); polygon(f, box(8, 0, 14, 6)); assert 49 + 36 == 85 and 4 * 13 == 52
put(f, (3.5, 3.5), "a²"); put(f, (11, 3), "b²"); f.length((0, 0), (7, 0), "a", -1, True); f.length((8, 0), (14, 0), "b", -1, True); keep(f)

f = Fig("lines", "Three lines in the plane: y = x, y = minus x, and y = minus x minus 1; the last two are parallel", "$y=x$ crosses the two parallel lines at different points.", (-2.6, 2.6, -2.6, 2.6), width=330)
f.arrow((-2.4, 0), (2.4, 0), "given", 7); f.arrow((0, -2.4), (0, 2.4), "given", 7); f.tag((2.4, 0), "x", at=-90); f.tag((0, 2.4), "y", at=0)
f.seg((-2, -2), (2, 2), "key"); f.seg((-2, 2), (2, -2), "key2"); f.seg((-2.3, 1.3), (1.3, -2.3), "key2"); f.dot((0, 0)); f.dot((-.5, -.5)); keep(f)

c = 59 / 4; import cmath
u, v = 32 - c, 40; d = math.sqrt(u * u - 4 * v); p, q = (u + d) / 2, (u - d) / 2; assert close(p * p + q * q, c * c) and close(p + q + c, 32) and close(p * q / 2, 20)
A, B, C = (0, 0), (p, 0), (0, q)
f = Fig("right", "A right triangle with the legs a and b and the hypotenuse c", "The perimeter is $32$ and the area is $20$.", (-1.4, p + .7, -1.4, q + .8), width=400)
shade(f, A, B, C); polygon(f, [A, B, C]); f.right(A, B, C); f.length(A, B, "a", -1, True); f.length(A, C, "b", 1, True); f.length(B, C, "c", -1, True); keep(f)
done()
