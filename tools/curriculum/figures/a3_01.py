"""Algebra III, Chapter 1 (A3.1): figures computed from exact formulas. Rebuild with Python or compare with --check."""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-3/A3.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-3/a3.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def sample(fn, a, b, n=240): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def axes(f, x0, x1, y0, y1, xn="x", yn="y"):
    f.arrow((x0, 0), (x1, 0)); f.arrow((0, y0), (0, y1))
    f.tag((x1, 0), xn, at=-60); f.tag((0, y1), yn, at=180)
def num(f, p, text, dx=0, dy=0):
    X, Y = f.X(p); f.free(X + dx, Y + dy, text)

# ---- the two dials ----
f = Fig("dials", "Two dials in succession, from x to u to t.",
        r"Each dial shows its input plus the reciprocal of its input.", (-0.6, 10.6, -1.6, 1.6), width=420)
for c in (3, 7):
    f.circle((c, 0), 1.05, "key")
f.arrow((0.2, 0), (1.85, 0)); f.arrow((4.15, 0), (5.85, 0)); f.arrow((8.15, 0), (9.8, 0))
f.tag((0, 0), "x", at=180); f.tag((5, 0), "u", at=90); f.tag((10.1, 0), "t", at=0)
X, Y = f.X((3, 0)); f.free(X, Y + 7, "dial 1")
X, Y = f.X((7, 0)); f.free(X, Y + 7, "dial 2")
keep(f)

# ---- the graph of x + 1/x ----
g = lambda x: x + 1 / x
f = Fig("recip", "The graph of x + 1/x and three horizontal lines.",
        r"The graph of $u=x+\frac1x$. A line above $u=2$ meets the right branch twice, the line $u=2$ touches it at $x=1$, and a line between $-2$ and $2$ misses the graph.",
        (-4.6, 4.8, -5.4, 5.6), width=380)
axes(f, -4.4, 4.6, -5.2, 5.4, "x", "u")
f.curve(sample(g, 0.19, 4.3), "key"); f.curve(sample(g, -4.3, -0.19), "key")
for level, role in ((2, "key2"), (2.5, "aux"), (1, "aux")):
    f.seg((-4.2, level), (4.4, level), role)
assert abs(g(1) - 2) < 1e-12 and abs(g(2) - 2.5) < 1e-12 and abs(g(0.5) - 2.5) < 1e-12
f.dot((1, 2)); f.dot((0.5, 2.5)); f.dot((2, 2.5))
num(f, (-0.35, 2), "2", dy=6)
keep(f)

# ---- the outer roots against t for two identical dials ----
f = Fig("same", "The two roots of u + 1/u = t against t, and the line u = 2.",
        r"The roots $u_\pm$ of $u+\frac1u=t$ for $t\ge2$. Only $u_+$ rises above the line $u=2$ (dashed), and it crosses it at $t=\frac52$.",
        (-0.4, 6.4, -0.6, 6.4), width=360)
axes(f, -0.2, 6.2, -0.4, 6.2, "t", "u")
up = lambda t: (t + math.sqrt(max(t * t - 4, 0))) / 2
um = lambda t: (t - math.sqrt(max(t * t - 4, 0))) / 2
f.curve(sample(up, 2, 6, 300), "key"); f.curve(sample(um, 2, 6, 300), "key2")
f.seg((0, 2), (6.1, 2), "aux")
assert abs(up(2.5) - 2) < 1e-12
f.dot((2.5, 2)); f.seg((2.5, 0), (2.5, 2), "aux")
num(f, (2.5, 0), "5/2", dy=22); num(f, (0, 2), "2", dx=-12, dy=6)
f.tag((5.6, up(5.6)), "u₊", at=110); f.tag((5.6, um(5.6)), "u₋", at=90)
keep(f)

# ---- the outer roots for the second dial u + 9/u ----
f = Fig("nine", "The two roots of u + 9/u = t against t, and the line u = 2.",
        r"The roots $u_1\le u_2$ of $u+\frac9u=t$ for $t\ge6$. They meet at $t=6$; the lower one crosses $u=2$ (dashed) at $t=\frac{13}2$.",
        (-0.4, 9.4, -0.6, 8.4), width=380)
axes(f, -0.2, 9.2, -0.4, 8.2, "t", "u")
u2 = lambda t: (t + math.sqrt(max(t * t - 36, 0))) / 2
u1 = lambda t: (t - math.sqrt(max(t * t - 36, 0))) / 2
f.curve(sample(u2, 6, 9, 400), "key"); f.curve(sample(u1, 6, 9, 400), "key2")
f.seg((0, 2), (9.1, 2), "aux")
assert abs(u1(6.5) - 2) < 1e-12 and abs(u2(6.5) - 4.5) < 1e-12 and abs(u1(6) - 3) < 1e-12
f.dot((6, 3)); f.dot((6.5, 2)); f.seg((6.5, 0), (6.5, 2), "aux"); f.seg((6, 0), (6, 3), "aux")
num(f, (6, 0), "6", dx=-8, dy=22); num(f, (6.5, 0), "13/2", dx=16, dy=22); num(f, (0, 2), "2", dx=-12, dy=6)
f.tag((8.7, u2(8.7)), "u₂", at=110); f.tag((8.7, u1(8.7)), "u₁", at=-80)
keep(f)

# ---- 2^x + 2^-x and 2^x - 2^-x ----
f = Fig("expo", "The graphs of 2^x + 2^-x and 2^x - 2^-x.",
        r"Solid: $u=2^x+2^{-x}$, at least $2$, with each value above $2$ taken twice. Dashed: $v=2^x-2^{-x}$, which takes every value once.",
        (-3.4, 3.4, -4.6, 5.4), width=360)
axes(f, -3.2, 3.2, -4.4, 5.2, "x", "y")
cosh2 = lambda x: 2 ** x + 2 ** (-x); sinh2 = lambda x: 2 ** x - 2 ** (-x)
f.curve(sample(cosh2, -2.25, 2.25), "key"); f.curve(sample(sinh2, -2.1, 2.1), "key2")
f.dot((0, 2)); num(f, (0, 2), "2", dx=-12, dy=-6)
assert abs(cosh2(0) - 2) < 1e-12 and abs(sinh2(0)) < 1e-12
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
keep(plot("p-cmimc16b", "The parabolas y = x^2 + 15x + 32 and x = y^2 + 49y + 593 touch at the point (-7, -24)", "The two parabolas touch at $(-7,-24)$.", (-11, -3.4, -27, -21), (lambda x: x * x + 15 * x + 32, "key"), ([(y * y + 49 * y + 593, y) for y in [-26.4 + .02 * i for i in range(191)]], "key2"), pts={(-7, -24): ("(−7, −24)", 180)}, axes=False, sy=1))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a3_01.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
