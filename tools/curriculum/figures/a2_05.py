#!/usr/bin/env python3
"""Figures for algebra-2/A2.5 (Odd, Even and Periodic Functions): drawn with figlib from exact formulas.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.05-figures.js.

usage: python3 tools/curriculum/figures/a2_05.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]

# 1. An even and an odd function, each with a point and its partner.
ev = lambda x: (x * x - 2) ** 2 / 2 - 1
od = lambda x: x ** 3 / 2 - 1.5 * x
for x in samples(-2.2, 2.2, 40):
    assert close(ev(-x), ev(x)) and close(od(-x), -od(x))
D = 3.7                                                  # half the distance between the two panels
f = Fig("parity", "Two graphs side by side. On the left, an even function: a W-shaped curve symmetric in the y-axis, with the points P = (2, 1) and P' = (-2, 1) marked and joined by a dashed horizontal segment. On the right, an odd function: an S-shaped curve symmetric about the origin, with the points Q = (2, 1) and Q' = (-2, -1) marked and joined by a dashed segment through the origin",
        "Left: an even function. With $P=(x,y)$ on the graph, so is $P'=(-x,y)$: the graph is symmetric in the $y$-axis. Right: an odd function. With $Q=(x,y)$ on the graph, so is $Q'=(-x,-y)$: the graph is symmetric about the origin. Dashed: each point joined to its partner.",
        (-D - 3.2, D + 3.2, -2.8, 3.6), width=440)
for c, fn, role in ((-D, ev, "key"), (D, od, "key2")):
    f.arrow((c - 2.5, 0), (c + 2.5, 0)); f.arrow((c, -2.3), (c, 3.2))
    xs = samples(-2.15, 2.15) if fn is ev else samples(-2.3, 2.3)
    f.curve([(c + x, fn(x)) for x in xs], role)
    p, q = (c + 2, fn(2)), (c - 2, fn(-2))
    f.seg(p, q, "aux"); f.dot(p); f.dot(q)
assert close(ev(2), 1) and close(od(2), 1) and close(od(-2), -1)
f.tag((-D + 2, 1), "P", at=60); f.tag((-D - 2, 1), "P′", at=120)
f.tag((D + 2, 1), "Q", at=0); f.tag((D - 2, -1), "Q′", at=180)
keep(f)

# 2. The center of the cubic x^3 - 6x^2 + 9x - 1 and a symmetric pair of points.
cu = lambda x: x ** 3 - 6 * x * x + 9 * x - 1
for t in samples(-2.5, 2.5, 50):
    assert close(cu(2 + t) + cu(2 - t), 2) and close(cu(2 + t), t ** 3 - 3 * t + 1)
VS = 0.55                                                # vertical scale
P = lambda x, y: (x, VS * y)
f = Fig("cubic", "The graph of y = x cubed minus 6x squared plus 9x minus 1, rising, then falling, then rising again. Its center C = (2, 1) is marked, and the points A and B at x = 0 and x = 4 are joined by a dashed segment whose midpoint is the center",
        "The graph of $f(x)=x^3-6x^2+9x-1$ (vertical scale compressed) is symmetric about its center $C=(2,1)$. The points $A$ and $B$ at $x=2-t$ and $x=2+t$ (here $t=2$) are mirror images through $C$, and $f(2-t)+f(2+t)=2$.",
        (-0.9, 4.9, -2.6, 3.8), width=400)
f.arrow((-0.7, 0), (4.7, 0)); f.arrow((0, -2.5), (0, 3.6))
f.curve([P(x, cu(x)) for x in samples(-0.25, 4.25)], "key")
A, B = P(0, cu(0)), P(4, cu(4))
f.seg(A, B, "aux"); f.dot(A); f.dot(B); f.dot(P(2, 1))
f.tag(P(2, 1), "C", at=60)
f.tag(A, "A", at=180); f.tag(B, "B", at=0)
for k in (1, 2, 3, 4):                                   # below the axis where the curve is above it, and vice versa
    f.seg((k, -0.07), (k, 0.07)); text_at(f, (k, -0.42 if VS * cu(k) > 0 else 0.25), str(k))
keep(f)

# 3. 1984 AIME 12: two axes, x = 2 and x = 7, and the forced roots.
roots = [x for x in range(-8, 19) if x % 10 in (0, 4)]
for r in roots:                                          # each reflection maps the set of roots to itself
    assert (4 - r) % 10 in (0, 4) and (14 - r) % 10 in (0, 4)
f = Fig("axes", "A number line from -7 to 17 with dots at the roots -6, 0, 4, 10 and 14, and dashed vertical lines at x = -3, 2, 7 and 12, the mirror lines; each pair of roots is placed symmetrically about one of the lines",
        "The axes $x=2$ and $x=7$ (dashed) and their images $x=-3$ and $x=12$ under the period $10$. The root $0$ reflects to $4$ in $x=2$, and $4$ reflects to $10$ in $x=7$: the roots are the numbers congruent to $0$ or $4$ modulo $10$.",
        (-7.6, 17.6, -1.6, 1.8), width=440)
f.arrow((-7.4, 0), (17.4, 0))
for a in (-3, 2, 7, 12):
    f.seg((a, -1.0), (a, 0.95), "aux")
for r in roots:
    if -7 <= r <= 17: f.dot((r, 0))
for r in (-6, 0, 4, 10, 14):
    text_at(f, (r, -0.75), str(r).replace("-", "−"))
for a in (2, 7):
    text_at(f, (a, 1.4), f"x = {a}", italic=False)
keep(f)

# 4. 2017 Utah State Senior 21: the odd function with f(x+2) = -f(x) and f(x) = 2x on [0, 1].
def zz(x):
    u = (x + 1) % 4 - 1                                  # reduce to [-1, 3)
    return 2 * u if u <= 1 else 2 * (2 - u)
for x in samples(-5, 7, 240):
    assert close(zz(x + 2), -zz(x)) and close(zz(-x), -zz(x)) and close(zz(1 + x), zz(1 - x))
    if 0 <= x <= 1: assert close(zz(x), 2 * x)
f = Fig("zigzag", "A zigzag graph made of straight segments between the points (-3, 2), (-1, -2), (1, 2), (3, -2) and (5, 2), with a dashed vertical line at x = 1 and the given piece from (0, 0) to (1, 2) drawn heavier",
        "The odd function with $f(x+2)=-f(x)$ and $f(x)=2x$ on $[0,1]$ (heavier). It has period $4$ and the axis $x=1$ (dashed); on $[1,2]$, $f(x)=2(2-x)$.",
        (-4.4, 6.4, -2.9, 3.0), width=440)
f.arrow((-4.2, 0), (6.2, 0)); f.arrow((0, -2.7), (0, 2.8))
f.seg((1, -2.4), (1, 2.5), "aux")
f.curve([(x, zz(x)) for x in [-4, -3, -1, 1, 3, 5, 6]])
f.curve([(0, 0), (1, 2)], "key")
for k in (-3, -1, 1, 3, 5):
    f.dot((k, zz(k)))
for k in (-2, 2, 4):                                     # beside the crossing, on the side away from the line
    f.seg((k, -0.1), (k, 0.1)); side = -0.4 if zz(k + 0.1) < 0 else 0.4
    text_at(f, (k + side, -0.55), str(k).replace("-", "−"))
f.tag((1, 2), "(1, 2)", at=0); f.tag((3, -2), "(3, −2)", at=0)
keep(f)

# ---- Added in the diagram pass (2026-12-13): pictures for the visual problems ----
def tx(f, p, text, size=LENGTH_SIZE, italic=False):
    """Fixed text centered at the figure point p."""
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def smp(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]
def neg(v): return (f"{v:g}").replace("-", "−")
def gaxes(f, x0, x1, y0, y1, xt=(), yt=(), S=lambda x, y: (x, y), xabove=(), yright=()):
    """Coordinate axes as arrows, with small ticks and upright tick labels: below the x-axis and left of the
    y-axis, or above (the values in xabove) and right (values in yright)."""
    f.arrow(S(x0, 0), S(x1, 0)); f.arrow(S(0, y0), S(0, y1))
    for v in xt:
        p = S(v, 0); px, py = f.X(p); q = 4 / f.s
        f.seg((p[0], p[1] - q), (p[0], p[1] + q))
        f.free(px, py - 8 if v in xabove else py + 20, neg(v), 16)
    for v in yt:
        p = S(0, v); px, py = f.X(p); q = 4 / f.s
        f.seg((p[0] - q, p[1]), (p[0] + q, p[1]))
        f.free(px + (14 if v in yright else -14), py + 5.5, neg(v), 16)

# even-periodic (own Example): the even function of period 4 with f(x) = x^2 on [0, 2].
def ep(x):
    u = x - 4 * round(x / 4)                             # the representative in [-2, 2]
    return u * u
for x in smp(-6, 6, 240):
    assert close(ep(-x), ep(x)) and close(ep(x + 4), ep(x)) and close(ep(4 - x), ep(x))
    if 0 <= x <= 2: assert close(ep(x), x * x)
assert close(ep(2027.5), 0.25) and close(ep(-9.25), 1.5625) and close(ep(2.75), ep(1.25))
VE = 0.55
E = lambda x, y: (x, VE * y)
f = Fig("even-periodic", "The graph of an even function of period 4 from x = -6 to x = 6: arches of the parabola y = x squared, each rising from 0 at a multiple of 4 to 4 at the next odd multiple of 2 and falling again, so the graph meets the x-axis at -4, 0 and 4 and reaches 4 at -6, -2, 2 and 6. The piece on [0, 2] is drawn heavier. A dashed vertical line at x = 2 is a mirror line; the points of the graph at x = 1.25 and x = 2.75 lie at the same height 1.5625 and are joined by a dashed segment",
        "The graph of $f$: the given piece $y=x^2$ on $[0,2]$ (heavier), its mirror image in the $y$-axis, and copies every $4$. The graph is also symmetric in the line $x=2$ (dashed), so $f(2.75)=f(1.25)$.",
        (-6.8, 6.8, -1.6, 3.2), width=440)
gaxes(f, -6.6, 6.6, -0.8, 5.2, xt=(-4, -2, 2, 4), yt=(4,), S=E)
f.seg(E(2, -0.4), E(2, 4.6), "aux")
f.curve([E(x, ep(x)) for x in smp(-6.2, 6.2, 600)])
f.curve([E(x, x * x) for x in smp(0, 2, 100)], "key")
f.seg(E(1.25, 1.5625), E(2.75, 1.5625), "aux")
f.dot(E(1.25, 1.5625)); f.dot(E(2.75, 1.5625))
tx(f, E(2.75, 4.95), "x = 2")
keep(f)

# axis-and-center (own Practice): axis x = 1, center (3, 0), f(x) = 3 - x on [1, 3]; period 8.
def ac(x):
    u = (x + 3) % 8 - 3                                  # reduce to [-3, 5)
    return 1 + u if u <= 1 else 3 - u
for x in smp(-3, 10, 260):
    assert close(ac(2 - x), ac(x)) and close(ac(6 - x), -ac(x)) and close(ac(x + 8), ac(x))
    if 1 <= x <= 3: assert close(ac(x), 3 - x)
assert close(ac(5.5), -ac(0.5)) and close(ac(0.5), ac(1.5)) and close(ac(1.5), 1.5) and close(ac(2029.5), -1.5)
f = Fig("axis-center", "A zigzag graph of straight segments through (-3, -2), (1, 2), (5, -2) and (9, 2), crossing the x-axis at -1, 3 and 7. The given piece from (1, 2) to (3, 0) is drawn heavier. A dashed vertical line at x = 1 is the axis; the center (3, 0) is marked. Dots mark the points of the graph at x = 0.5 and x = 1.5, at the same height 1.5, and at x = 5.5, at height -1.5",
        "The graph of $f$: the given piece $3-x$ on $[1,3]$ (heavier), reflected in the axis $x=1$ (dashed) and turned through $180^\\circ$ about the center $(3,0)$. The two symmetries repeat it every $8$.",
        (-3.8, 10.2, -2.9, 3.0), width=440)
gaxes(f, -3.6, 10.0, -2.7, 2.8, xt=(-1, 3, 5, 7, 9), yt=(2, -2), xabove=(5, 9))
f.seg((1, -2.4), (1, 2.6), "aux")
f.curve([(x, ac(x)) for x in (-3.3, -3, 1, 5, 9, 9.3)])
f.curve([(1, 2), (3, 0)], "key")
for x in (0.5, 1.5, 5.5): f.dot((x, ac(x)))
f.dot((3, 0))
f.tag((5.5, -1.5), "(5.5, −1.5)", at=-30)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def bx(a, b, c, x0=0.0, y0=0.0, z0=0.0, n="", sh=O, f=cube):
    return {n + "%d%d%d" % (i, j, k): add(f((x0 + a * i, y0 + b * j, z0 + c * k)), sh) for i in (0, 1) for j in (0, 1) for k in (0, 1)}
vis, inv = "000-100-101-001-000 100-110-111-101 111-011-001", "000-010-110 010-011"
def tilings(w, h, tiles):
    out = []
    def go(done, used):
        fr = [(x, y) for x in range(w) for y in range(h) if (x, y) not in used]
        if not fr: out.append(tuple(done)); return
        x, y = fr[0]
        for a, b in tiles:
            c = {(x + i, y + j) for i in range(a) for j in range(b)}
            if x + a <= w and y + b <= h and not c & used: go(done + [(x, y, a, b)], used | c)
    go([], set()); return out
fe = lambda x: math.exp(x + 1) + math.exp(-x) - 2; assert near(fe(-.5 + .7), fe(-.5 - .7))
keep(plot("p-amc24", "The graph of e^(x+1) + e^(-x) - 2 with its axis x = -1/2; the points (-1, 1/2) and (0, 1/2) are symmetric", "The axis $x=-\\frac12$ and the two symmetric points.", (-2.6, 1.8, -.6, 4), (fe, "key"), segs=[((-.5, -.6), (-.5, 4), "key2"), ((-1, .5), (0, .5), "aux")], pts={(-1, .5): ("(−1, 0.5)", 200), (0, .5): ("(0, 0.5)", -20)}, sy=1))
fa = lambda x: abs(x - 1) + abs(x - 5)
keep(plot("p-abs-own", "The graph of |x-1| + |x-5|, flat between 1 and 5 at the height 4, with the axis x = 3", "For $a=5$ the lowest part goes from $1$ to $5$, and its middle is $3$.", (-1.5, 7.5, -1, 9), ([(-1.5, fa(-1.5)), (1, 4), (5, 4), (7.5, fa(7.5))], "key"), segs=[((3, -1), (3, 9), "key2")], pts={(1, 4): ("(1, 4)", -110), (5, 4): ("(5, 4)", -70)}))
keep(plot("r-ahsme54", "The two parabolas with vertices at x = 1/4 and x = -1/4, mirror images in the y-axis", "Graph (1) is red and graph (2) orange. They are mirror images in the $y$-axis.", (-1.5, 1.5, 1.4, 4.4), (lambda x: x * x - x / 2 + 2, "key"), (lambda x: x * x + x / 2 + 2, "key2"), segs=[((0, 1.4), (0, 4.4), "aux")], pts={(.25, 31 / 16): None, (-.25, 31 / 16): None}, axes=False))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
fh = lambda x: (x % 4) * (4 - x % 4)
keep(plot("p-humps", "Six arches of height 4 and the line y = x/5, which meets each of the first five arches twice", "The line reaches the height $4$ at $x=20$, after five arches.", (-1.5, 22, -.6, 4.8), (fh, "given"), (lambda x: x / 5, "key"), xt={4: "4", 8: "8", 12: "12", 16: "16", 20: "20"}, pts={(4 * n + u, (4 * n + u) / 5): None for n in range(5) for u in ((19 - math.sqrt(361 - 80 * n)) / 10, (19 + math.sqrt(361 - 80 * n)) / 10)}, sy=1.6, width=440))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/a2_05.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
