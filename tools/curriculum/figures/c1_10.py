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
# Section C1.10.5: games
def stone(f, p, r, shade=False):
    if shade: f.poly([ray(p, 10 * j, r) for j in range(36)], "ff")
    f.circle(p, r, "key" if shade else "given")


bad = [0]
for n in range(1, 13):
    if all(n - m not in bad for m in (1, 2, 3) if m <= n): bad.append(n)
assert bad == [0, 4, 8, 12]
f = Fig("stones", "The numbers from 1 to 12 in a row of circles. The circles with 4, 8 and 12 are shaded. Lines from 5, 6 and 7 join and lead with an arrow to 4.",
        "The numbers of stones. The shaded numbers are bad for the player whose turn it is. From $5$, $6$ and $7$ we can leave $4$.", (.4, 12.6, -.7, 1.3), width=480)
for n in range(1, 13): stone(f, (n, 0), .36, n in bad); put(f, (n, 0), str(n), 14)
for m in (1, 2, 3): f.seg((4 + m, .4), (4 + m, .95))
f.seg((7, .95), (4, .95)); f.arrow((4, .95), (4, .4))
keep(f)

f = Fig("copy", "Two piles of seven stones, drawn as two columns. In the left pile the top three stones are crossed out by a dashed frame with the label first, in the right pile the top three have a frame with the label second.",
        "The first player takes three stones from one pile. The second player takes three from the other, and the piles are equal again.", (-1.6, 6.6, -.7, 7.3), width=300)
for x in (0, 5):
    for k in range(7): stone(f, (x, k), .4, k < 4)
    for a, b in (((x - .6, 3.5), (x + .6, 3.5)), ((x + .6, 3.5), (x + .6, 6.6)), ((x + .6, 6.6), (x - .6, 6.6)), ((x - .6, 6.6), (x - .6, 3.5))): f.seg(a, b, "aux")
put(f, (1.45, 5), "first", 15); put(f, (3.4, 5), "second", 15)
keep(f)

P = [ray((0, 0), 40, 2.6), ray((0, 0), 150, 2.4)]; Q = [mul(p, -1) for p in P]; rc = .8
allc = [(0, 0)] + P + Q
assert all(math.dist(a, b) >= 2 * rc for i, a in enumerate(allc) for b in allc[:i]) and all(math.hypot(*a) + rc <= 4 for a in allc)
f = Fig("coins", "A round table with a coin in the center. A coin with middle P lies on one side and its copy with middle P prime at the opposite place. A second pair of coins lies in the same way. A dashed line joins P and P prime through the center.",
        "After the coin in the center, each coin with the middle $P$ is answered by a coin with the middle $P'$.", (-4.2, 4.2, -4.2, 4.2), width=290)
f.circle((0, 0), 4, "given"); stone(f, (0, 0), rc, True); f.dot((0, 0))
for a in allc[1:]: f.circle(a, rc, "given")
f.seg(P[0], Q[0], "aux"); f.dot(P[0]); f.dot(Q[0]); f.point(P[0], "P", at=100); f.point(Q[0], "P′", at=-80)
keep(f)

f = Fig("rook", "A board with eight columns and eight rows. A rook, drawn as a circle with the letter R, stands in the third column of the bottom row. Arrows lead from it to the right and up. The top right square is shaded.",
        "The rook $R$ and the shaded corner.", (-.2, 8.2, -.2, 8.2), width=260)
cell(f, 7, 7); grid(f, 8, 8); f.circle((2.5, .5), .36, "key"); put(f, (2.5, .5), "R", 14)
f.arrow((2.95, .5), (4.5, .5), "key"); f.arrow((2.5, .95), (2.5, 2.5), "key")
keep(f)
done()
