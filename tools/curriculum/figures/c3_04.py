#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.4 (Restricted Distributions, Partitions and Lattice Paths):
open     - a ten-step walk in the band from -2 to 2, with the walls at 3 and -3;
box      - the partition 3 + 2 + 1 in a 3 x 3 square, its boundary path and its complement;
images   - the walls 0 and 6, the start 3 and its images 3 + 12k (plus) and -3 + 12k (minus);
handouts - 2006 HMMT February C5: fifteen seats in a circle, six handouts, gaps of at most two;
area     - the set {2, 5, 8} of {1, ..., 10} as the partition 5 + 3 + 1 in a 3 x 7 rectangle;
table12  - 2019 AIME II 5: twelve chairs, ambassadors in even chairs with their advisors beside them;
grid33   - 2009 HMMT February C9: one labeling of the 3 x 3 grid by divisors of 2009.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.04-figures.js.

usage: python3 tools/curriculum/figures/c3_04.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.4"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.04-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)

# ---- open ----
w = [1, 1, -1, -1, -1, -1, 1, 1, 1, -1]
S = [0]
for st in w: S.append(S[-1] + st)
assert S[-1] == 0 and max(S) <= 2 and min(S) >= -2 and len(w) == 10
f = Fig("open", "A walk of ten steps plotted with time across and height up: heights 0, 1, 2, 1, 0, -1, -2, -1, 0, 1, 0. Dashed horizontal lines mark the walls at heights 3 and -3",
        "A ten-step walk that stays between $-2$ and $2$. The walls are the dashed lines at $3$ and $-3$; a bad walk touches one of them.",
        (-1.0, 11.0, -3.8, 3.8), width=380)
f.seg((0, -3.5), (0, 3.5)); f.seg((-0.4, 0), (10.6, 0))
for h in (3, -3): f.seg((0, h), (10.6, h), "aux")
for t in range(10): f.seg((t, S[t]), (t + 1, S[t + 1]), "key")
for t in range(11): f.dot((t, S[t]), 2.6)
f.tag((10.6, 3), "3", at=0); f.tag((10.6, -3), "−3", at=0)
keep(f)

# ---- box ----
lam = [3, 2, 1]
comp = sorted([3 - x for x in lam])        # rotated missing cells, read from the top
assert sum(lam) == 6 and sum(comp) == 3 and comp == [0, 1, 2]
f = Fig("box", "A 3 by 3 square of cells. The top row has 3 shaded cells, the middle row 2 and the bottom row 1, forming a staircase. A heavy path runs along the edge between the shaded and unshaded cells from the bottom left corner to the top right corner",
        "The partition $3+2+1$ in the $3\\times3$ square (shaded) and its boundary path. The three unshaded cells, turned through a half turn, are the partition $2+1$.",
        (-0.4, 3.4, -0.4, 3.4), width=190)
for i, L in enumerate(lam):
    y0 = 2 - i
    if L: f.poly([(0, y0), (L, y0), (L, y0 + 1), (0, y0 + 1)], "ff")
for c in range(4): f.seg((c, 0), (c, 3))
for r in range(4): f.seg((0, r), (3, r))
path = [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2), (3, 3)]
for a, b in zip(path, path[1:]): f.seg(a, b, "key")
keep(f)

# ---- images ----
m, a = 6, 3
plus = [a + 2 * k * m for k in (-1, 0, 1)]; minus = [-a + 2 * k * m for k in (-1, 0, 1)]
assert plus == [-9, 3, 15] and minus == [-15, -3, 9]
f = Fig("images", "A number line from -16 to 16. Heavy ticks mark the walls at 0 and 6 and their copies at -12, -6, 12. The start 3 and its images at -9 and 15 are marked plus; the images -15, -3 and 9 are marked minus",
        "Walls at $0$ and $6$ (and their reflections at multiples of $6$). The start $3$ has images $3+12k$, counted with $+$, and $-3+12k$, counted with $-$.",
        (-16.5, 16.5, -1.6, 1.6), width=520)
f.seg((-16, 0), (16, 0))
for x in range(-12, 13, 6): f.seg((x, -0.5), (x, 0.5), "key2" if x in (0, 6) else "aux")
for x in plus: f.dot((x, 0), 4.5); text_at(f, (x, 0.95), "+", 17)
for x in minus: f.circle((x, 0), 0.32, "key"); text_at(f, (x, 0.95), "−", 17)
for x in (-12, -6, 0, 6, 12): text_at(f, (x, -1.05), str(x).replace("-", "−"), 12)
keep(f)

# ---- handouts ----
chosen = [0, 3, 5, 8, 10, 13]
gaps = [(chosen[(i + 1) % 6] - chosen[i]) % 15 - 1 for i in range(6)]
assert sum(gaps) == 9 and all(0 <= g <= 2 for g in gaps)
assert all(i in chosen or (i - 1) % 15 in chosen or (i + 1) % 15 in chosen for i in range(15))
f = Fig("handouts", "Fifteen seats in a circle. Six of them, filled in, hold handouts; between consecutive filled seats there are 2, 1, 2, 1, 2 and 1 empty seats",
        "One distribution: six handouts (filled) among fifteen seats. Each gap holds at most two freshmen without a handout, so each of them has a neighbour with one.",
        (-1.5, 1.5, -1.5, 1.5), width=220)
for k in range(15):
    p = (1.15 * math.cos(math.radians(90 - 24 * k)), 1.15 * math.sin(math.radians(90 - 24 * k)))
    if k in chosen: f.dot(p, 7)
    else: f.circle(p, 0.09)
keep(f)

# ---- area ----
s = [2, 5, 8]; lam = sorted([s[i] - (i + 1) for i in range(3)], reverse=True)
assert lam == [5, 3, 1] and sum(s) == 15 and sum(lam) == 9
f = Fig("area", "A 3 by 7 rectangle of cells. Rows hold 5, 3 and 1 shaded cells from top to bottom",
        "The set $\\{2,5,8\\}$: subtracting $1,2,3$ gives $1,3,5$, the partition $5+3+1$ of $15-6=9$ in a $3\\times7$ rectangle.",
        (-0.4, 7.4, -0.4, 3.4), width=320)
for i, L in enumerate(lam):
    y0 = 2 - i; f.poly([(0, y0), (L, y0), (L, y0 + 1), (0, y0 + 1)], "ff")
for c in range(8): f.seg((c, 0), (c, 3))
for r in range(4): f.seg((0, r), (7, r))
keep(f)

# ---- table12 ----
amb = {2: "A", 4: "B", 8: "C", 10: "D"}; adv = {1: "a", 5: "b", 9: "c", 11: "d"}
assert all(c % 2 == 0 for c in amb) and all(min(abs(c - k), 12 - abs(c - k)) == 1 for c, n in amb.items() for k, nn in adv.items() if nn == n.lower())
f = Fig("table12", "Twelve chairs numbered 1 to 12 around a round table. Ambassadors A, B, C, D sit in chairs 2, 4, 8 and 10; their advisors a, b, c, d sit in chairs 1, 5, 9 and 11",
        "One seating: ambassadors $A,B,C,D$ in even chairs and advisors $a,b,c,d$ beside them. The empty even chairs $6$ and $12$ split the ambassadors into two runs.",
        (-1.8, 1.8, -1.8, 1.8), width=260)
f.circle((0, 0), 0.7)
for k in range(1, 13):
    p = (1.25 * math.cos(math.radians(90 - 30 * k)), 1.25 * math.sin(math.radians(90 - 30 * k)))
    q = (1.62 * math.cos(math.radians(90 - 30 * k)), 1.62 * math.sin(math.radians(90 - 30 * k)))
    lab = amb.get(k) or adv.get(k) or ""
    if lab: text_at(f, p, lab, 16, italic=True)
    else: f.circle(p, 0.08)
    text_at(f, q, str(k), 11)
keep(f)

# ---- grid33 ----
G = [[1, 7, 7], [7, 287, 2009], [7, 2009, 2009]]
assert G[0][0] == 1 and G[2][2] == 2009 and all(2009 % v == 0 for r in G for v in r)
assert all(G[r][c + 1] % G[r][c] == 0 for r in range(3) for c in range(2)) and all(G[r + 1][c] % G[r][c] == 0 for r in range(2) for c in range(3))
f = Fig("grid33", "A 3 by 3 grid with the labels 1, 7, 7 in the top row, 7, 287, 2009 in the middle row and 7, 2009, 2009 in the bottom row",
        "One labeling: each label divides the labels to its right and below it. The exponents of $7$ and of $41$ each increase along rows and down columns.",
        (-0.3, 3.3, -0.3, 3.3), width=210)
for c in range(4): f.seg((c, 0), (c, 3))
for r in range(4): f.seg((0, r), (3, r))
for r in range(3):
    for c in range(3): text_at(f, (c + 0.5, 2.5 - r), str(G[r][c]), 15)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- circ12, onegap (p-circ, p-onegap) ----
def seats(f, n, chosen, start=90):
    f.circle((0, 0), 0.78, "aux")
    for k in range(n):
        p = deg(start - 360 * k / n)
        if k in chosen: f.dot(p, 7)
        else: f.circle(p, 0.09)
def gaps(S, n): S = sorted(S); return [(S[(i + 1) % len(S)] - S[i]) % n - 1 for i in range(len(S))]
S1, S2 = {0, 2, 5, 9}, {0, 2, 5, 8}
assert gaps(S1, 12) == [1, 2, 3, 2] and gaps(S2, 12) == [1, 2, 2, 3]
f = Fig("circ12", "Twelve seats around a round table; four of them are filled, with 1, 2, 3 and 2 empty seats between them",
        "One choice: the gaps between the four chosen seats, clockwise from the top, are $1,2,3,2$, all at least $1$, and add to $8$.",
        (-1.25, 1.25, -1.25, 1.25), width=230)
seats(f, 12, S1); keep(f)
f = Fig("onegap", "Twelve seats around a round table; four of them are filled, with 1, 2, 2 and 3 empty seats between them. The seat at the start of the gap of 1 is marked",
        "One set: the gaps, clockwise from the top, are $1,2,2,3$. The marked seat is where the single short gap starts.",
        (-1.5, 1.5, -1.35, 1.5), width=240)
seats(f, 12, S2); f.circle((0, 1), 0.2, "key"); keep(f)

# ---- aime09 (h-aime09) ----
WORD = "MMMVVEMMVVVEEEE"
assert all(WORD.count(c) == 5 for c in "MVE") and WORD[0] == "M" and WORD[14] == "E"
assert not any(WORD[i] + WORD[(i + 1) % 15] in ("ME", "VM", "EV") for i in range(15))
f = Fig("aime09", "Fifteen chairs around a round table, numbered clockwise from the top. The letters read M, M, M, V, V, E, M, M, V, V, V, E, E, E, E",
        "A seating with $k=2$ rounds, from chair $1$ clockwise: Martian blocks of $3$ and $2$, Venusian blocks of $2$ and $3$, Earthling blocks of $1$ and $4$.",
        (-1.5, 1.5, -1.5, 1.5), width=280)
f.circle((0, 0), 0.8, "given")
for k, c in enumerate(WORD):
    d = deg(90 - 24 * k); text_at(f, mul(d, 1.02), c, 17, italic=False); text_at(f, mul(d, 1.32), str(k + 1), 12)
keep(f)

js = ("// Generated by tools/curriculum/figures/c3_04.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
