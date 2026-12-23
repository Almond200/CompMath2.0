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
done()
