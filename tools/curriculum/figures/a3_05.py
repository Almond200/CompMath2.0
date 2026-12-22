"""Algebra III, Chapter 5 (A3.5): figures computed from exact data. Rebuild with Python or compare with --check."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-3/A3.5"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-3/a3.05-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def sample(fn, a, b, n=200): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def axes(f, x0, x1, y0, y1):
    f.seg((x0, 0), (x1, 0)); f.seg((0, y0), (0, y1))
    f.tag((x1, 0), "x", at=-60); f.tag((0, y1), "y", at=180)

import math
def shrink(p, q, t=0.16):
    return (p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])), (q[0] - t * (q[0] - p[0]), q[1] - t * (q[1] - p[1]))

# ---- the opening shuffle (a c b d) and its square ----
pos = {"a": (-1, 1), "c": (1, 1), "b": (1, -1), "d": (-1, -1)}
g = {"a": "c", "c": "b", "b": "d", "d": "a"}
gg = {k: g[g[k]] for k in g}
assert gg == {"a": "b", "b": "a", "c": "d", "d": "c"}
f = Fig("shuffle", "Four positions a, c, b, d at the corners of a square. Solid arrows run a to c to b to d to a; dashed arrows join a with b and c with d.",
        r"One shuffle moves each card one step along the solid arrows. Two shuffles move it two steps, along a dashed arrow: $a$ and $b$ exchange, and so do $c$ and $d$.",
        (-1.8, 1.8, -1.7, 1.7), width=260)
for k in g:
    p, q = shrink(pos[k], pos[g[k]])
    f.arrow(p, q, "key")
for k in ("a", "c"):
    p, q = shrink(pos[k], pos[gg[k]], 0.2)
    f.arrow(p, q, "aux"); f.arrow(q, p, "aux")
for k, at in (("a", 135), ("c", 45), ("b", -45), ("d", -135)):
    f.dot(pos[k]); f.point(pos[k], k, at=at)
keep(f)

# ---- squaring a 6-cycle gives two 3-cycles ----
P6 = [(math.cos(math.pi / 2 - 2 * math.pi * i / 6), math.sin(math.pi / 2 - 2 * math.pi * i / 6)) for i in range(6)]
cyc = list(range(6)); sq = {i: (i + 2) % 6 for i in cyc}
assert sorted({frozenset((i, sq[i], sq[sq[i]])) for i in cyc}, key=min) == [frozenset({0, 2, 4}), frozenset({1, 3, 5})]
f = Fig("square", "Six points around a circle labelled 1 to 6. Solid arrows go from each point to the next; dashed arrows go two steps, forming two triangles 1, 3, 5 and 2, 4, 6.",
        r"The cycle $(1\,2\,3\,4\,5\,6)$ (solid) and its square (dashed). Two steps at a time visit $1,3,5$ and, separately, $2,4,6$: an even cycle splits into two cycles of half the length.",
        (-1.5, 1.5, -1.45, 1.45), width=260)
for i in cyc:
    p, q = shrink(P6[i], P6[(i + 1) % 6], 0.14); f.arrow(p, q, "key")
    p, q = shrink(P6[i], P6[sq[i]], 0.12); f.arrow(p, q, "aux")
for i in cyc:
    f.dot(P6[i]); f.point(P6[i], str(i + 1), at=90 - 60 * i)
keep(f)

# ---- one orbit of the square root of negation ----
def fneg(z):
    if z == 0: return 0
    if z < 0: return -fneg(-z)
    return z + 1 if math.ceil(z) % 2 == 1 else 1 - z
t0 = 0.4
orbit = [t0]
for _ in range(4): orbit.append(fneg(orbit[-1]))
assert all(abs(u - v) < 1e-12 for u, v in zip(orbit, [0.4, 1.4, -0.4, -1.4, 0.4]))
f = Fig("model", "A number line from -2 to 2 with the points 0.4, 1.4, -0.4 and -1.4, and curved arrows from 0.4 to 1.4, from 1.4 to -0.4, from -0.4 to -1.4 and from -1.4 back to 0.4.",
        r"The orbit of $t=0.4$: $f$ sends $t\to t+1\to-t\to-t-1\to t$. Two steps always land at the negative of the start.",
        (-2.3, 2.3, -1.35, 1.35), width=360)
f.seg((-2.2, 0), (2.2, 0))
for k in (-2, -1, 0, 1, 2):
    f.seg((k, -0.06), (k, 0.06)); f.tag((k, 0), str(k).replace("-", "−"), at=-90)
def arc(p, q, h):
    pts = [((1 - s) * p + s * q, h * math.sin(math.pi * s)) for s in [i / 60 for i in range(61)]]
    pts = pts[4:-4]
    f.curve(pts[:-1], "key"); f.arrow(pts[-3], pts[-1], "key")
for (p, q), h in zip(zip(orbit, orbit[1:]), (0.55, 0.95, -0.55, -0.95)):
    arc(p, q, h)
for u in orbit[:4]:
    f.dot((u, 0))
keep(f)

# ---- 2013 PUMaC: the n = 3 term f_3 + g_3 ----
def fn(z, k):
    for _ in range(k): z = 1 - abs(z)
    return z
def term(z, n): return fn(z, n) + abs(n - abs(z))
pts = [(-3.6 + 7.2 * i / 720, term(-3.6 + 7.2 * i / 720, 3)) for i in range(721)]
for z, v in ((0, 4), (1, 2), (2, 2), (3, 0), (3.5, 0), (-1, 2)):
    assert close(term(z, 3), v)
area = sum((pts[i][1] + pts[i + 1][1]) / 2 * 0.01 for i in range(720))
assert close(area, 12, 1e-9)
f = Fig("pumac", "The graph of f_3 + g_3 for x from -3.5 to 3.5: it is 4 at x = 0, 2 at x = 1 and 2, falls to 0 at x = 3, and is 0 beyond; the region under it is shaded.",
        r"The term $f_3+g_3$: a zigzag on $[0,2]$ added to $3-x$, then $2(3-x)$ on $[2,3]$, then $0$. Its area over $x\ge0$ is $\frac{3\cdot4}2=6$, so $12$ in all.",
        (-4.0, 4.0, -0.8, 4.8), width=340)
f.poly([(x_, y_) for x_, y_ in pts if abs(x_) <= 3.0001] + [(3, 0), (-3, 0)], "ff")
axes(f, -3.8, 3.9, -0.5, 4.6)
f.curve(pts, "key")
for z in (1, 2, 3):
    f.seg((z, -0.08), (z, 0.08)); f.tag((z, 0), str(z), at=-90)
f.dot((0, 4)); f.tag((0, 4), "4", at=30)
keep(f)

# ---- 2024 AMC 12A 25: a hyperbola symmetric about y = x ----
h = lambda z: (z + 1) / (z - 1)
for z in (-3, 0.5, 2, 4):
    assert close(h(h(z)), z)
f = Fig("amc24", "The graph of y = (x + 1)/(x - 1), a hyperbola with asymptotes x = 1 and y = 1, and the dashed line y = x, which is an axis of symmetry of the graph.",
        r"With $a=1$, $b=1$, $c=1$, $d=-1$, the map $y=\dfrac{x+1}{x-1}$ has $a+d=0$, so it is its own inverse and its graph is symmetric about $y=x$.",
        (-4.4, 5.4, -4.4, 5.4), width=320)
axes(f, -4.2, 5.2, -4.2, 5.2)
f.seg((-4.0, -4.0), (5.0, 5.0), "aux")
f.seg((1, -4.0), (1, 5.0), "key2"); f.seg((-4.0, 1), (5.0, 1), "key2")
f.curve([(z, h(z)) for z in [-4.0 + 4.75 * i / 200 for i in range(201)] if h(z) >= -4.0], "key")
f.curve([(z, h(z)) for z in [1.5 + 3.5 * i / 200 for i in range(201)] if h(z) <= 5.0], "key")
keep(f)

js = ("// Generated by tools/curriculum/figures/a3_05.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
