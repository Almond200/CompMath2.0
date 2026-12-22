#!/usr/bin/env python3
"""Figures for combinatorics-3/C3.9 (Advanced Conditional Probability and Distributions):
boxes  - box A with one marked object of four, box B with three of four;
ring4  - the two rotation classes of two red and two blue on a ring of four sites, labeled 1 to 4;
fold   - the triangle 0 <= u <= v <= 1 with the region where the three pieces of a stick form a triangle;
nested - the triangle 0 <= y <= x <= 1 cut by the line y = 1/2;
lehigh - the unit square with the triangles y > 3x and x > 3y;
chord  - a circle through the vertices of an isosceles triangle, the three arcs marked 2x, 2x, 360 - 4x.
Each figure asserts what it shows. Output: js/data/curriculum/combinatorics-3/c3.09-figures.js.

usage: python3 tools/curriculum/figures/c3_09.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-3/C3.9"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-3/c3.09-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def text_at(f, p, text, size=16, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size, italic=italic)
def bead(f, p, on, r=0.16):
    if on: f.dot(p, r * f.s)
    else: f.circle(p, r)
def tri_area(P):
    return abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1])) / 2

# ---- boxes ----
MARKS = {"A": (1, 0, 0, 0), "B": (1, 1, 1, 0)}
assert sum(MARKS["A"]) == 1 and sum(MARKS["B"]) == 3
f = Fig("boxes", "Two boxes side by side, each holding four objects drawn as circles. In box A one circle is filled; in box B three are filled",
        "Box $A$ has one marked object (filled) and box $B$ three. A random inspection finds a mark with probability $\\frac14$ or $\\frac34$; a search finds one in either box.",
        (-0.3, 5.3, -0.6, 1.7), width=320)
for x0, name in ((0, "A"), (2.9, "B")):
    f.seg((x0, 0), (x0 + 2.1, 0)); f.seg((x0 + 2.1, 0), (x0 + 2.1, 1.1)); f.seg((x0 + 2.1, 1.1), (x0, 1.1)); f.seg((x0, 1.1), (x0, 0))
    for k, on in enumerate(MARKS[name]): bead(f, (x0 + 0.35 + 0.47 * k, 0.55), on)
    text_at(f, (x0 + 1.05, 1.45), name, italic=True)
keep(f)

# ---- ring4 ----
ALT, SIDE = "RBRB", "RRBB"
assert ALT.count("R") == SIDE.count("R") == 2
f = Fig("ring4", "Two rings of four sites numbered 1 to 4 clockwise from the top. Left: red, blue, red, blue. Right: red, red, blue, blue. Red sites are filled",
        "The two rotation classes: alternating (left, $2$ colorings) and the reds side by side (right, $4$ colorings). Filled sites are red.",
        (-1.6, 5.1, -1.6, 1.6), width=330)
for cx, W in ((0, ALT), (3.5, SIDE)):
    pts = [add((cx, 0), deg(90 - 90 * k)) for k in range(4)]
    for k in range(4): f.seg(pts[k], pts[(k + 1) % 4], "aux")
    for k in range(4):
        bead(f, pts[k], W[k] == "R")
        f.tag(pts[k], str(k + 1), toward=(cx, 0))
keep(f)

# ---- fold ----
good = [(0, 0.5), (0.5, 0.5), (0.5, 1)]
assert abs(tri_area(good) - 1 / 8) < 1e-12
f = Fig("fold", "A unit square with its diagonal from the bottom left to the top right. The triangle above the diagonal is outlined, and inside it a smaller triangle with corners (0, 1/2), (1/2, 1/2) and (1/2, 1) is shaded",
        "The ordered break points $(u,v)$ are uniform on the triangle above the diagonal. The shaded triangle, where every piece is shorter than $\\frac12$, has area $\\frac18$, a quarter of the triangle.",
        (-0.25, 1.2, -0.25, 1.2), width=230)
f.poly(good, "ff")
f.seg((0, 0), (1, 0), "aux"); f.seg((1, 0), (1, 1), "aux")
f.seg((0, 0), (0, 1)); f.seg((0, 1), (1, 1)); f.seg((0, 0), (1, 1))
text_at(f, (1.1, -0.12), "u", italic=True); text_at(f, (-0.12, 1.1), "v", italic=True)
text_at(f, (0.5, -0.14), "½", size=14); text_at(f, (-0.14, 0.5), "½", size=14)
keep(f)

# ---- nested ----
f = Fig("nested", "A right triangle with corners (0, 0), (1, 0) and (1, 1), cut by a horizontal line at height 1/2. The small triangle above the line is shaded",
        "$(X,Y)$ lies in the triangle $0\\le y\\le x\\le1$. The shaded part, $Y>\\frac12$, is a quarter of the area but has probability $\\frac{1-\\ln2}2\\approx0.15$: the procedure crowds the points toward small $x$.",
        (-0.25, 1.25, -0.25, 1.2), width=230)
f.poly([(0.5, 0.5), (1, 0.5), (1, 1)], "ff")
f.seg((0, 0), (1, 0)); f.seg((1, 0), (1, 1)); f.seg((0, 0), (1, 1)); f.seg((0.5, 0.5), (1, 0.5), "key")
text_at(f, (1.12, -0.12), "x", italic=True); text_at(f, (1.15, 0.5), "½", size=14)
keep(f)

# ---- lehigh ----
f = Fig("lehigh", "The unit square with two lines from the origin, y = 3x and x = 3y. The thin triangles between each line and the nearer side of the square are shaded",
        "The nearest integer to $\\frac{y-x}{y+x}$ is odd in the two shaded triangles, $y>3x$ and $x>3y$, each of area $\\frac16$.",
        (-0.2, 1.2, -0.2, 1.2), width=220)
T1, T2 = [(0, 0), (1 / 3, 1), (0, 1)], [(0, 0), (1, 0), (1, 1 / 3)]
assert abs(tri_area(T1) - 1 / 6) < 1e-12 and abs(tri_area(T2) - 1 / 6) < 1e-12
f.poly(T1, "ff"); f.poly(T2, "ff")
for a, b in (((0, 0), (1, 0)), ((1, 0), (1, 1)), ((1, 1), (0, 1)), ((0, 1), (0, 0))): f.seg(a, b)
f.seg((0, 0), (1 / 3, 1), "key"); f.seg((0, 0), (1, 1 / 3), "key")
text_at(f, (1.1, -0.1), "x", italic=True); text_at(f, (-0.1, 1.1), "y", italic=True)
keep(f)

# ---- chord ----
xdeg = 36
A = deg(90)
# apex at the top; base angles x, so the apex angle is 180 - 2x and the base subtends an arc of 360 - 4x
half = 180 - 2 * xdeg  # arc of the base, halved, measured from the bottom
Bp, Cp = deg(-90 - half), deg(-90 + half)
arcs = sorted([2 * xdeg, 2 * xdeg, 360 - 4 * xdeg])
def arc_between(p, q): return round(math.degrees(math.acos(max(-1, min(1, dot(p, q))))), 6)
assert sorted([arc_between(A, Bp), arc_between(A, Cp), 360 - arc_between(A, Bp) - arc_between(A, Cp)]) == arcs
f = Fig("chord", "A circle with an inscribed isosceles triangle whose apex is at the top. The two equal sides cut off two equal arcs, and the base cuts off the arc at the bottom",
        "The vertices cut the circle into arcs of $2x$, $2x$ and $360-4x$ degrees (drawn for $x=36$). A chord misses the triangle exactly when both its ends lie on one arc.",
        (-1.35, 1.35, -1.3, 1.35), width=220)
f.circle((0, 0), 1)
f.seg(A, Bp, "key"); f.seg(Bp, Cp, "key"); f.seg(Cp, A, "key")
for p in (A, Bp, Cp): f.dot(p)
keep(f)

js = ("// Generated by tools/curriculum/figures/c3_09.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
