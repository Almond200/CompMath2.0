#!/usr/bin/env python3
"""Figures for number-theory-1/N1.4 (Divisors, Factorials and Prime Exponents): the divisors of 36 and of 72 in tables, factors of 2 in 16!, dots and bars; each asserts what it shows.

usage: python3 tools/curriculum/figures/n1_04.py [--check]
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geometry1 import *  # noqa: F401,F403
keep, done = book("N1.4", "number-theory-1")
def disk(f, p, r, role="key", fill="ff"): f.poly([ray(p, 10 * j, r) for j in range(36)], fill); f.circle(p, r, role)
def box(f, x, y, w, h, s="given", fill=None):
    if fill: f.poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], fill)
    polygon(f, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], s)
def table(f, a, b, w=1.3, h=.9):
    for i in range(a + 1):
        for j in range(b + 1): box(f, w * i, h * j, w, h); put(f, (w * (i + .5), h * (j + .5)), str(2**i * 3**j))

assert sorted(2**i * 3**j for i in range(3) for j in range(3)) == [d for d in range(1, 37) if 36 % d == 0]
f = Fig("grid36", "A table with three columns for 0, 1, 2 factors 2 and three rows for 0, 1, 2 factors 3; it contains the nine divisors of 36", "The divisors of $36$: factors $2$ to the right, factors $3$ upward.", (-1.5, 4.2, -1.4, 3.5), width=270)
table(f, 2, 2)
for i in range(3): put(f, (1.3 * i + .65, -.4), str(i), 12); put(f, (-.4, .9 * i + .45), str(i), 12)
put(f, (1.95, -1.05), "exponent of 2", 12); put(f, (-.4, 3.1), "exponent of 3", 12); keep(f)

rows = [sum(2**i * 3**j for i in range(4)) for j in range(3)]; assert rows == [15, 45, 135] and sum(rows) == 195 == sum(d for d in range(1, 73) if 72 % d == 0)
f = Fig("sigma", "A table of the divisors of 72 with four columns and three rows; to the right the row sums 15, 45 and 135", "The divisors of $72$ with the sum of each row.", (-.2, 8.2, -.2, 2.9), width=380)
table(f, 3, 2)
for j, r in enumerate(rows): put(f, (6.7, .9 * j + .45), f"15 · {3**j} = {r}")
keep(f)

v = lambda n: 0 if n % 2 else 1 + v(n // 2)
assert [sum(v(n) >= k for n in range(1, 17)) for k in (1, 2, 3, 4)] == [8, 4, 2, 1] and sum(map(v, range(1, 17))) == 15
f = Fig("legendre", "The numbers 1 to 16 in a row; above each number stand as many boxes as it has factors 2, for example three above 8 and four above 16; the rows contain 8, 4, 2 and 1 boxes", "The factors $2$ in $1,2,\\dots,16$. The rows contain $8,4,2,1$ boxes.", (-.2, 17.6, -1.2, 3.9), width=470)
f.seg((0, -.12), (16, -.12), "aux")
for n in range(1, 17):
    put(f, (n - .5, -.65), str(n), 12)
    for k in range(v(n)): box(f, n - .9, .9 * k, .8, .75, "key", "ff")
for k, c in enumerate((8, 4, 2, 1)): put(f, (17, .9 * k + .38), str(c))
keep(f)

P = [(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)]; X = []
f = Fig("dots", "Six rows with two dots and two bars each; next to each row the numbers of dots in the three boxes", "Two dots and two bars. The bars separate the boxes $x$, $y$ and $z$.", (-.6, 11.2, -3.2, .7), width=440)
for m, q in enumerate(P):
    x0, y = (6 if m > 2 else 0), -1.25 * (m % 3); c = [0, 0, 0]; b = 0
    for i in range(4):
        if i in q: f.seg((x0 + .75 * i, y - .38), (x0 + .75 * i, y + .38), "key2"); b += 1
        else: disk(f, (x0 + .75 * i, y), .17); c[b] += 1
    X.append(tuple(c)); put(f, (x0 + 3.9, y), ", ".join(map(str, c)))
assert sorted(X) == sorted((a, b, 2 - a - b) for a in range(3) for b in range(3 - a)); keep(f)
done()
