#!/usr/bin/env python3
"""Figures for number-theory-3/N3.1 (Strategic Modular Arithmetic and Simultaneous Constraints):
the compatible pairs of two root sets, the reconstruction lines a = 15b - 37k through the box of
fractions, and the two numberings of the 2001 AIME I 11 array. Each figure asserts what it shows.
Output: js/data/curriculum/number-theory-3/n3.01-figures.js.

usage: python3 tools/curriculum/figures/n3_01.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- pairs: R1 = roots of x^2 = 1 mod 8, R2 = roots of x^2 = x mod 6, paired modulo gcd 2 ----
R1 = [x for x in range(8) if (x * x - 1) % 8 == 0]; R2 = [x for x in range(6) if (x * x - x) % 6 == 0]
assert R1 == [1, 3, 5, 7] and R2 == [0, 1, 3, 4]
pairs = [(a, b) for a in R1 for b in R2 if (a - b) % 2 == 0]
assert len(pairs) == 8
sols = [x for x in range(24) if (x * x - 1) % 8 == 0 and (x * x - x) % 6 == 0]
assert len(sols) == 8 and sorted(sols) == [1, 3, 7, 9, 13, 15, 19, 21]
f = Fig("pairs", "Two columns of residues. Left, modulo 8: 1, 3, 5, 7. Right, modulo 6: 1 and 3 at the top, 0 and 4 below. Each left residue is joined to 1 and to 3, eight lines in all; 0 and 4 are joined to nothing",
        "Pair only residues that agree modulo $\\gcd(8,6)=2$: every odd root modulo $8$ meets the odd roots $1$ and $3$ modulo $6$, giving $8$ classes modulo $24$.",
        (-0.6, 5.0, -0.6, 4.0), width=380)
L = {a: (0.6, 3.3 - 0.95 * i) for i, a in enumerate(R1)}
Rpos = {1: (3.8, 3.3), 3: (3.8, 2.35), 0: (3.8, 1.2), 4: (3.8, 0.25)}
for a, b in pairs: f.seg(L[a], Rpos[b], "key")
for a, p in L.items():
    f.dot(p); x, y = f.X(p); f.free(x - 18, y + 6, str(a), size=17)
for b, p in Rpos.items():
    f.dot(p); x, y = f.X(p); f.free(x + 18, y + 6, str(b), size=17)
x, y = f.X((0.6, 3.75)); f.free(x, y, "mod 8", size=15)
x, y = f.X((3.8, 3.75)); f.free(x, y, "mod 6", size=15)
keep(f)

# ---- box: a = 15b - 37k for k = 0, 1, 2 against the lattice points |a| <= 3, 1 <= b <= 5 ----
A, B, r, m = 3, 5, 15, 37
hits = [(a, b) for b in range(1, B + 1) for a in range(-A, A + 1) if (a - r * b) % m == 0 and math.gcd(a, b) == 1]
assert hits == [(1, 5)]
f = Fig("box", "Lattice points of a box with b from 1 to 5 across and a from minus 3 to 3 up. Three steep lines a = 15b minus 37k, for k = 0, 1, 2, cross the box; the first passes left of b = 1, the second between b = 2 and b = 3, and only the third meets a point, at b = 5, a = 1",
        "The lines $a=15b-37k$ for $k=0,1,2$. Only $k=2$ meets a point of the box: $b=5$, $a=1$, the fraction $\\tfrac15$.",
        (-1.4, 6.2, -4.4, 4.4), width=420)
f.seg((-0.3, 0), (5.7, 0), "aux")
for b in range(1, B + 1):
    for a in range(-A, A + 1):
        if (a, b) != (1, 5): f.dot((b, a), r=2.4)
    x, y = f.X((b, -A)); f.free(x, y + 22, str(b), size=15)
for a in (-3, 0, 3):
    x, y = f.X((-0.45, a)); f.free(x, y + 5, str(a).replace("-", "−"), size=15, anchor="end")
x, y = f.X((-0.45, 1.5)); f.free(x - 8, y + 5, "a", size=16, italic=True)
for k in range(3):
    lo, hi = (37 * k - 3.6) / 15, (37 * k + 3.6) / 15
    f.seg((lo, -3.6), (hi, 3.6), "key" if k == 2 else "given")
    x, y = f.X((hi, 3.6)); f.free(x, y - 8, f"k = {k}", size=15)
f.point((5, 1), "")
x, y = f.X((5, 1)); f.free(x + 14, y + 5, "1/5", size=16, anchor="start")
x, y = f.X((3, -A)); f.free(x, y + 42, "b", size=16, italic=True)
keep(f)

# ---- grid: the two numberings of a 5-row array (drawn with N = 6 columns) ----
N = 6
xnum = lambda i, c: (i - 1) * N + c          # row i, column c, numbered row by row
ynum = lambda i, c: 5 * (c - 1) + i          # numbered column by column
assert sorted(xnum(i, c) for i in range(1, 6) for c in range(1, N + 1)) == list(range(1, 5 * N + 1))
assert sorted(ynum(i, c) for i in range(1, 6) for c in range(1, N + 1)) == list(range(1, 5 * N + 1))
f = Fig("grid", "Two copies of an array of dots with 5 rows and 6 columns. In the left copy the dots are numbered 1 to 6 along the first row, 7 to 12 along the second, and so on to 30. In the right copy they are numbered 1 to 5 down the first column, 6 to 10 down the second, and so on to 30",
        "Left: $x$, numbered row by row, so row $i$, column $c$ gets $(i-1)N+c$. Right: $y$, numbered column by column, so it gets $5(c-1)+i$. Here $N=6$.",
        (-0.4, 13.4, -0.6, 5.6), width=480)
for off, num in ((0, xnum), (7, ynum)):
    for i in range(1, 6):
        for c in range(1, N + 1):
            p = (off + c - 0.5, 5.4 - i)
            f.dot(p, r=2.2); x, y = f.X(p); f.free(x, y - 6, str(num(i, c)), size=13)
x, y = f.X((3.0, 0.05)); f.free(x, y + 4, "x", size=16, italic=True)
x, y = f.X((10.0, 0.05)); f.free(x, y + 4, "y", size=16, italic=True)
keep(f)

# ---- seats: 2012 AIME I 15 with n = 11, a = 2; the pair in seats 2 and 5 moves to seats 4 and 10 ----
n, a, s1, s2 = 11, 2, 2, 5
t1, t2 = s1 * a % n, s2 * a % n
def between(u, v): return ((v - u) % n - 1, (u - v) % n - 1)   # people between, clockwise from u and from v
assert (t1, t2) == (4, 10) and between(s1, s2) == (2, 7) and between(t1, t2) == (5, 4)
assert sorted(k * a % n or n for k in range(1, n + 1)) == list(range(1, n + 1))      # condition (1) for a = 2
assert not set(between(t1, t2)) & set(between(s1, s2))                              # condition (2) for this pair
f = Fig("seats", "Two round tables with 11 seats numbered 1 to 11 clockwise from the top. Left, before the break: seats 2 and 5 are marked, with the short arc through seats 3 and 4 drawn and labeled 2, the number of people between them that way, and the other arc labeled 7. Right, after the break with a = 2: the same two mathematicians are in seats 4 and 10, and the arcs between them are labeled 5 and 4",
        "Before the break (left) the pair in seats $2$ and $5$ is $d=3$ apart, with $2$ and $7$ people between them (the numbers inside). After it, with $a=2$ (right), they are in seats $4$ and $10$, $ad=6$ apart, with $5$ and $4$ between: both counts are new.",
        (-2.9, 9.9, -2.9, 2.9), width=480)
def seat(c, k): return add(c, mul(deg(90 - 360 * (k - 1) / n), 2.0))
for c, (u, v) in (((0, 0), (s1, s2)), ((7, 0), (t1, t2))):
    f.circle(c, 2.0, "aux")
    steps = (v - u) % n
    f.curve([add(c, mul(deg(90 - 360 * (u - 1 + steps * i / 40) / n), 2.0)) for i in range(41)], "key")
    for k in range(1, n + 1):
        p = seat(c, k)
        f.dot(p, r=4.2 if k in (u, v) else 2.6)
        x, y = f.X(add(c, mul(deg(90 - 360 * (k - 1) / n), 2.45))); f.free(x, y + 5, str(k), size=14)
    inner, outer = between(u, v)
    x, y = f.X(add(c, mul(deg(90 - 360 * (u - 1 + steps / 2) / n), 1.45))); f.free(x, y + 6, str(inner), size=17)
    x, y = f.X(add(c, mul(deg(90 - 360 * (u - 1 + steps + (n - steps) / 2) / n), 1.45))); f.free(x, y + 6, str(outer), size=17)
keep(f)

js = ("// Generated by tools/curriculum/figures/n3_01.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
