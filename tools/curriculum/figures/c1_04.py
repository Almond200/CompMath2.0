"""Figures of C1.4: Pascal's triangle, the hockey stick, two staircases, layers of balls, weights of blocks."""
import math
from geometry1 import *
keep, done = book("C1.4", "combinatorics-1")

def tri(f, rows, mark=(), extra=()):
    for n in range(rows):
        for k in range(n + 1):
            x, y = 1.1 * (k - n / 2), -0.9 * n
            if (n, k) in mark: f.circle((x, y), 0.42, "key")
            if (n, k) in extra: f.circle((x, y), 0.42, "key2")
            put(f, (x, y), str(math.comb(n, k)), 16)

f = Fig("pascal", "The rows 0 to 6 of Pascal's triangle, centered under each other: 1; 1, 1; 1, 2, 1; 1, 3, 3, 1; 1, 4, 6, 4, 1; 1, 5, 10, 10, 5, 1; 1, 6, 15, 20, 15, 6, 1.",
        "Row $n$ holds the numbers $\\binom n0,\\binom n1,\\dots,\\binom nn$, here for $n=0$ to $6$.", (-5.2, 4.2, -6, 0.6), width=400)
tri(f, 7)
for n in range(7): put(f, (-4.6, -0.9 * n), "row %d" % n if n == 0 else str(n), 14)
keep(f)

f = Fig("stick", "Rows 2 to 9 of Pascal's triangle written as far as needed. The numbers 1, 3, 6, 10, 15, 21, 28 along a slanted line that begins at the edge are circled, and the number 84 one row below, next to the end of the line, is circled in another color.",
        "$1+3+6+10+15+21+28=84$. The triangle is cut off at both sides.", (-3.2, 3.4, -9.3, -0.9), width=360)
for n in range(1, 10):
    for k in range(n + 1):
        x, y = 1.05 * (k - n / 2) + 0.55 * 1.0, -0.95 * n
        x = 1.05 * (k - n / 2)
        if abs(x) > 3.0 : continue
        if k == n - 0 and n < 1: continue
        if n >= 2 and n <= 8 and k == 2: f.circle((x, y), 0.44, "key")
        if (n, k) == (9, 3): f.circle((x, y), 0.44, "key2")
        put(f, (x, y), str(math.comb(n, k)), 15)
keep(f)

f = Fig("stairs", "A rectangle with 5 rows and 6 columns of unit squares. A staircase with 1, 2, 3, 4 and 5 squares in its columns is shaded. The other squares form the same staircase turned by half a turn.",
        "Two equal staircases fill a rectangle with $5\\cdot6$ squares.", (-0.4, 6.4, -0.4, 5.4), width=320)
for j in range(5):
    f.poly([(j, 0), (j + 1, 0), (j + 1, j + 1), (j, j + 1)], "ff")
for i in range(7): f.seg((i, 0), (i, 5), "given")
for i in range(6): f.seg((0, i), (6, i), "given")
for j in range(5):
    f.seg((j, j + 1), (j + 1, j + 1), "key"); f.seg((j, j), (j, j + 1), "key")
f.seg((5, 0), (5, 5), "key")
keep(f)

f = Fig("layers", "The first four layers of a pile of balls, seen from above: a single ball, a triangle of 3, a triangle of 6 and a triangle of 10.",
        "The first four layers, seen from above: $1$, $3$, $6$ and $10$ balls.", (-0.8, 12.4, -0.8, 3.5), width=440)
x0 = 0
for n in range(1, 5):
    for r in range(n):
        for k in range(n - r):
            f.circle((x0 + k + r / 2, r * math.sqrt(3) / 2), 0.5, "given")
    x0 += n + 0.7
keep(f)

f = Fig("weights", "The ten bottom blocks as a triangle with rows of 1, 2, 3 and 4 blocks. The corner blocks carry the number 1, the block in the middle 6, and the other six blocks 3.",
        "How often the number on each of the ten bottom blocks is counted in the top block.", (-2.6, 2.6, -3.6, 0.7), width=260)
for n in range(4):
    for k in range(n + 1):
        x, y = 1.15 * (k - n / 2), -1.0 * n
        c = (n - k, k, 3 - n)
        w = 6 // (math.factorial(c[0]) * math.factorial(c[1]) * math.factorial(c[2]))
        polygon(f, [(x - .5, y - .42), (x + .5, y - .42), (x + .5, y + .42), (x - .5, y + .42)], "key" if w == 6 else "given")
        put(f, (x, y), str(w), 17)
keep(f)
done()
