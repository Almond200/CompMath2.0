#!/usr/bin/env python3
"""Figures for number-theory-2/N2.9 (Rational Approximation, Continued Fractions and Pell Equations).

- farey: the reduced fractions in [0, 1] with denominator at most 5, each drawn one row lower per unit
  of denominator and joined to the two neighbors whose mediant it is.
- euclid: a 26 by 21 rectangle cut into the largest squares possible: one 21-square, four 5-squares,
  five 1-squares, so 26/21 = [1; 4, 5].
- sqrt2: the lattice points (q, p) = (1, 1), (2, 3), (5, 7), (12, 17) for the convergents of sqrt 2,
  alternating below and above the line p = sqrt(2) q.
- legs: a right triangle with legs 20 and 21 and hypotenuse 29, the second consecutive-leg triple.
- heron: 2018 BMT Geometry 9, the triangle with sides 51, 52, 53, its altitude 45 to the side 52, and
  the feet dividing that side into 24 and 28.
Output: js/data/curriculum/number-theory-2/n2.09-figures.js.

usage: python3 tools/curriculum/figures/n2_09.py [--check]
"""
import json, math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-2/N2.9"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-2/n2.09-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def txt(f, p, text): f.free(*f.X(p), text)   # free() takes svg coordinates

# ---- farey ----
# Build the Farey fractions of order 5 by inserting mediants, remembering each one's two parents.
row = [Fr(0, 1), Fr(1, 1)]
parents = {}
for n in range(2, 6):
    new = [row[0]]
    for a, b in zip(row, row[1:]):
        if a.denominator + b.denominator == n:
            m = Fr(a.numerator + b.numerator, a.denominator + b.denominator)
            parents[m] = (a, b); new.append(m)
        new.append(b)
    row = new
assert [str(x) for x in row] == ["0", "1/5", "1/4", "1/3", "2/5", "1/2", "3/5", "2/3", "3/4", "4/5", "1"]
for m, (a, b) in parents.items():   # neighbors: bc - ad = 1
    assert b.numerator * a.denominator - a.numerator * b.denominator == 1
XS = 12   # horizontal scale
def fpos(x): return (float(x) * XS, -x.denominator * 1.6)
f = Fig("farey", "The fractions 0 over 1 and 1 over 1 at the top corners. Below them, one row per denominator: 1 over 2; then 1 over 3 and 2 over 3; then 1 over 4 and 3 over 4; then 1 over 5, 2 over 5, 3 over 5 and 4 over 5. Each fraction sits at its value from left to right and is joined by lines to the two fractions above it whose mediant it is",
        "Each fraction with denominator at most $5$ is the mediant of the two fractions it is joined to, and those two are neighbors: $bc-ad=1$. Read left to right, the dots are the order-$5$ Farey fractions.",
        (-1.8, 13.8, -8.9, -0.6), width=400)
for m, (a, b) in parents.items():
    f.seg(fpos(a), fpos(m), "aux"); f.seg(fpos(b), fpos(m), "aux")
for x in row:
    f.dot(fpos(x), r=3.4)
LAB = {"0": "0/1", "1": "1/1"}
for x in row:
    s = LAB.get(str(x), str(x))
    p = fpos(x)
    txt(f, (p[0], p[1] - 0.75), s) if x.denominator >= 3 else f.tag(p, s, at=90)
keep(f)

# ---- euclid ----
W_, H_ = 26, 21
squares = []   # (x, y, side)
x0, y0, w, h = 0, 0, W_, H_
while w and h:
    s = min(w, h)
    if w >= h:
        k = w // h
        for i in range(k): squares.append((x0 + i * h, y0, h))
        x0 += k * h; w -= k * h
    else:
        k = h // w
        for i in range(k): squares.append((x0, y0 + i * w, w))
        y0 += k * w; h -= k * w
sides = [s for _, _, s in squares]
assert sides == [21] + [5] * 4 + [1] * 5
f = Fig("euclid", "A rectangle 26 wide and 21 tall. A 21 by 21 square fills its left part. The strip on the right, 5 wide and 21 tall, holds four 5 by 5 squares stacked from the bottom, which leave a 5 by 1 strip at the top; that strip holds five 1 by 1 squares. The squares are labeled 21, 5 and 1",
        "Cutting the largest possible squares from a $26\\times21$ rectangle: one $21$-square, four $5$-squares, five $1$-squares. The counts are the partial quotients, $\\frac{26}{21}=[1;4,5]$, and the steps are the Euclidean algorithm.",
        (-2.5, 28.5, -2.6, 23.0), width=380)
f.poly([(21, 20), (26, 20), (26, 21), (21, 21)], "ff")
for (x, y, s) in squares:
    for p, q in (((x, y), (x + s, y)), ((x + s, y), (x + s, y + s)), ((x + s, y + s), (x, y + s)), ((x, y + s), (x, y))):
        f.seg(p, q, "key" if s == 21 else "given")
txt(f, (10.5, 10.1), "21")
for i in range(4): txt(f, (23.5, 5 * i + 2.1), "5")
f.length((0, 0), (26, 0), "26", side=-1); f.length((0, 0), (0, 21), "21", side=1)
keep(f)

# ---- sqrt2 ----
CONV = [(1, 1), (2, 3), (5, 7), (12, 17)]   # (q, p)
for k, (q, p) in enumerate(CONV):
    assert (p * p - 2 * q * q) == (-1) ** (k + 1)
f = Fig("sqrt2", "Axes with q across and p up, and a dashed line through the origin of slope root 2. Dots at (1, 1), (2, 3), (5, 7) and (12, 17), labeled 1 over 1, 3 over 2, 7 over 5 and 17 over 12. The first and third lie just below the line and the second and fourth just above it",
        "The convergents $\\frac pq$ of $\\sqrt2$ as lattice points $(q,p)$. They lie alternately below and above the line $p=\\sqrt2\\,q$, closer each time, since $p^2-2q^2=\\pm1$.",
        (-1.3, 14.5, -1.4, 20.5), width=340)
f.seg((-0.6, 0), (14, 0), "aux"); f.seg((0, -0.6), (0, 20), "aux")
f.seg((0, 0), (14, 14 * math.sqrt(2)), "key")
for (q, p) in CONV: f.dot((q, p), r=3.8)
f.tag((1, 1), "1/1", at=-30); f.tag((2, 3), "3/2", at=150); f.tag((5, 7), "7/5", at=-30); f.tag((12, 17), "17/12", at=150)
txt(f, (13.6, 0.8), "q"); txt(f, (0.6, 19.6), "p")
keep(f)

# ---- legs ----
assert 20 ** 2 + 21 ** 2 == 29 ** 2
f = Fig("legs", "A right triangle with the right angle at the bottom left, a horizontal leg of length 21 and a vertical leg of length 20, and the hypotenuse 29",
        "Legs $a$ and $a+1$ with integer hypotenuse $b$: here $20^2+21^2=29^2$. With $x=2a+1$, the condition is $x^2-2b^2=-1$.",
        (-3.5, 25, -3.5, 23), width=300)
A, B, C = (0, 0), (21, 0), (0, 20)
f.seg(A, B); f.seg(B, C); f.seg(C, A); f.right(A, B, C)
f.length(A, B, "21", side=-1); f.length(A, C, "20", side=1); f.length(B, C, "29", side=1)
keep(f)

# ---- heron ----
a = 52
P, Q = (0, 0), (a, 0)
R = (24, 45)
assert math.dist(P, R) == a - 1 and math.dist(Q, R) == a + 1 and 52 * 45 % 2 == 0
F = (24, 0)
f = Fig("heron", "A triangle with base 52 along the bottom, left side 51 and right side 53. A dashed altitude of length 45 drops from the top vertex to the base, meeting it at a point that divides the base into 24 on the left and 28 on the right",
        "The triangle with sides $a-1,a,a+1$ for $a=52$. The altitude $h$ to the middle side cuts it into $\\frac a2-2$ and $\\frac a2+2$, and $h^2=\\frac{3a^2}4-3$.",
        (-6, 58, -8, 51), width=360)
f.seg(P, Q); f.seg(Q, R); f.seg(R, P); f.seg(R, F, "aux"); f.right(F, Q, R)
f.length(P, R, "51", side=1); f.length(R, Q, "53", side=1)
f.length(P, F, "24", side=-1); f.length(F, Q, "28", side=-1); f.length(F, R, "45", side=1)
keep(f)

js = ("// Generated by tools/curriculum/figures/n2_09.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
