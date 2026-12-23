"""Figures of C1.10."""
import math
from geometry1 import *

keep, done = book("C1.10", "combinatorics-1")


def grid(f, w, h, x0=0, y0=0, role="given"):
    for i in range(w + 1): f.seg((x0 + i, y0), (x0 + i, y0 + h), role)
    for j in range(h + 1): f.seg((x0, y0 + j), (x0 + w, y0 + j), role)


def cell(f, x, y): f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], "ff")


f = Fig("orders", "Six rows of three boxes with the letters A, B, C in the six possible orders: ABC, ACB, BAC, BCA, CAB, CBA. The box of the winner is shaded.",
        "The six possible results. The winner is on the left.", (-.3, 9.8, -.3, 2.8), width=400)
for k, w in enumerate(("ABC", "ACB", "BAC", "BCA", "CAB", "CBA")):
    x0, y0 = 3.3 * (k % 3), 1.5 * (1 - k // 3)
    cell(f, x0, y0); grid(f, 3, 1, x0, y0)
    for i, c in enumerate(w): put(f, (x0 + i + .5, y0 + .5), c, 17)
keep(f)

f = Fig("match", "A table with the rows Ana, Ben, Cleo, Dan and the columns flute, guitar, piano, violin. Crosses: Ana flute and piano, Cleo flute and guitar, Dan flute and piano. All other places are empty.",
        "Crosses mark what the hints exclude.", (-2, 6.2, -.3, 4.9), width=330)
k = 1.5
for i in range(5): f.seg((i * k, 0), (i * k, 4), "given"); f.seg((0, i), (4 * k, i), "given")
for i, t in enumerate(("flute", "guitar", "piano", "violin")): put(f, ((i + .5) * k, 4.45), t, 15)
for j, t in enumerate(("Ana", "Ben", "Cleo", "Dan")): put(f, (-.95, 3.5 - j), t, 15)
for r, c in ((0, 0), (0, 2), (2, 0), (2, 1), (3, 0), (3, 2)):
    x, y = (c + .5) * k, 3.5 - r
    for d in (1, -1): f.seg((x - .22, y - .22 * d), (x + .22, y + .22 * d), "key")
keep(f)

f = Fig("latin", "The 5 by 5 square with the given letters. The places that we fill have the numbers 1 to 10. The square with the star is number 10.",
        "The numbers show the order in which we fill the places.", (-.2, 5.2, -.2, 5.2), width=260)
G = {(0, 0): "A", (0, 4): "E", (1, 2): "C", (1, 3): "A", (2, 0): "E", (2, 2): "B", (2, 3): "C", (4, 0): "B", (4, 3): "D"}
O = [(0, 3), (0, 2), (0, 1), (3, 3), (1, 0), (3, 0), (1, 1), (4, 1), (2, 1), (3, 1)]
for (r, c) in O: cell(f, c, 4 - r)
grid(f, 5, 5)
for (r, c), t in G.items(): put(f, (c + .5, 4.5 - r), t, 19)
for i, (r, c) in enumerate(O): put(f, (c + .5, 4.5 - r), str(i + 1), 14)
keep(f)

f = Fig("branch", "Two completed 4 by 4 squares. First: TLCA, CATL, ACLT, LTAC. Second: TCAL, LACT, CTLA, ALTC. The given letters are T, A, L, C on the falling diagonal, and the two branch places are shaded.",
        "The two branches. The shaded places are where they begin.", (-.2, 10, -.2, 4.2), width=400)
for x0, rows in ((0, ("TLCA", "CATL", "ACLT", "LTAC")), (5.6, ("TCAL", "LACT", "CTLA", "ALTC"))):
    cell(f, x0 + 1, 3); cell(f, x0, 2); grid(f, 4, 4, x0)
    for i in (0, 2, 4): f.seg((x0 + i, 0), (x0 + i, 4), "key"); f.seg((x0, i), (x0 + 4, i), "key")
    for r, w in enumerate(rows):
        for c, t in enumerate(w): put(f, (x0 + c + .5, 3.5 - r), t, 18)
keep(f)

f = Fig("center", "A 3 by 3 square whose middle square is shaded. Four lines run through the middle: along the middle row, along the middle column and along both diagonals.",
        "Four lines go through the center.", (-.5, 3.5, -.5, 3.5), width=210)
cell(f, 1, 1); grid(f, 3, 3)
for a, b in (((-.3, 1.5), (3.3, 1.5)), ((1.5, -.3), (1.5, 3.3)), ((-.3, -.3), (3.3, 3.3)), ((-.3, 3.3), (3.3, -.3))): f.seg(a, b, "key")
keep(f)

f = Fig("round", "A circle with twelve places. Going counterclockwise from the top: 3, 1, 2, 4, 6, 8, 10, 12, 11, 9, 7, 5. The even numbers are on the left and at the bottom, the odd ones on the right and at the top.",
        "The only possible circle.", (-1.7, 1.7, -1.7, 1.7), width=250)
f.circle((0, 0), 1.1, "aux")
for i, n in enumerate((3, 1, 2, 4, 6, 8, 10, 12, 11, 9, 7, 5)):
    f.dot(ray((0, 0), 90 + 30 * i, 1.1)); put(f, ray((0, 0), 90 + 30 * i, 1.4), str(n), 17)
keep(f)

f = Fig("line", "A line with five points at 0, 2, 7, 15 and 19. The distances between neighbors are 2, 5, 8 and 4.",
        "The five points, with the distances between neighbors.", (-1, 20, -2.6, 2.3), width=400)
P = (0, 2, 7, 15, 19); f.seg((0, 0), (19, 0), "key")
for p in P: f.dot((p, 0)); put(f, (p, -1.4), str(p), 16)
for a, b in zip(P, P[1:]): put(f, ((a + b) / 2, 1.1), str(b - a), 16)
keep(f)
done()
