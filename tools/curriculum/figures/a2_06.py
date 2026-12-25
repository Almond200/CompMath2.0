#!/usr/bin/env python3
"""Figures for algebra-2/A2.6 (Advanced Quadratic Functions): drawn with figlib from exact formulas.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.06-figures.js.

usage: python3 tools/curriculum/figures/a2_06.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.6"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.06-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def samples(a, b, n=400): return [a + (b - a) * i / n for i in range(n + 1)]

# 1. One parabola, four forms: f(x) = x^2 - 6x + 5 = (x-3)^2 - 4 = (x-1)(x-5) = x(x-6) + 5.
fq = lambda x: x * x - 6 * x + 5
for x in samples(-1, 7, 80):
    assert close(fq(x), (x - 3) ** 2 - 4) and close(fq(x), (x - 1) * (x - 5)) and close(fq(x), x * (x - 6) + 5)
VS = 0.6
P = lambda x, y: (x, VS * y)
f = Fig("forms", "A parabola opening upward with its axis x = 3 dashed. Its vertex V = (3, -4), its x-intercepts R = (1, 0) and S = (5, 0), and the two points A = (0, 5) and B = (6, 5) at equal height, joined by a dashed horizontal segment, are marked",
        "The graph of $f(x)=x^2-6x+5$. The vertex form $(x-3)^2-4$ shows $V$ and the axis; the factored form $(x-1)(x-5)$ shows the roots $R$ and $S$; the equal-values form $x(x-6)+5$ shows $A$ and $B$, two points at height $5$. Each pair of marked points is symmetric in the axis $x=3$.",
        (-1.6, 7.6, -3.4, 4.4), width=400)
f.arrow((-1.2, 0), (7.4, 0)); f.arrow((0, -3.2), (0, 4.2))
f.seg(P(3, -4.6), P(3, 6.6), "aux")
f.curve([P(x, fq(x)) for x in samples(-0.35, 6.35)], "key")
V, R, S, A, B = P(3, -4), P(1, 0), P(5, 0), P(0, 5), P(6, 5)
f.seg(A, B, "aux")
for q in (V, R, S, A, B): f.dot(q)
f.tag(V, "V", at=270); f.tag(R, "R", at=135); f.tag(S, "S", at=45)
f.tag(A, "A", at=180); f.tag(B, "B", at=0)
keep(f)

# 2. The minimum of x^2 - 2tx + 3 on [0, 2] as a function of t.
def gmin(t): return min((x * x - 2 * t * x + 3) for x in samples(0, 2, 2000))
def g(t): return 3 if t <= 0 else (3 - t * t if t < 2 else 7 - 4 * t)
for t in samples(-1.5, 3, 90):
    assert abs(gmin(t) - g(t)) < 1e-5
f = Fig("moving", "The graph of g(t), the minimum of x squared minus 2tx plus 3 on the interval from 0 to 2: a horizontal ray at height 3 for t at most 0, then the arc 3 minus t squared from (0, 3) down to (2, -1), then the line 7 minus 4t falling from (2, -1). Dashed vertical lines at t = 0 and t = 2 separate the three pieces",
        "$g(t)$, the minimum of $x^2-2tx+3$ on $[0,2]$. For $t\\le0$ the axis $x=t$ lies left of the interval and the minimum is at $x=0$; for $0<t<2$ it is at the vertex; for $t\\ge2$ it is at $x=2$. The pieces join at $t=0$ and $t=2$.",
        (-2.0, 3.6, -2.6, 4.2), width=400)
f.arrow((-1.8, 0), (3.4, 0)); f.arrow((0, -2.4), (0, 4.0))
f.seg((2, -2.2), (2, 3.6), "aux")
f.curve([(t, g(t)) for t in samples(-1.7, 0, 20)], "key")
f.curve([(t, g(t)) for t in samples(0, 2, 200)], "key")
f.curve([(t, g(t)) for t in samples(2, 2.3, 20)], "key")
f.dot((0, 3)); f.dot((2, -1))
f.tag((0, 3), "(0, 3)", at=45); f.tag((2, -1), "(2, −1)", at=0)
text_at(f, (3.2, -0.45), "t", italic=True)
keep(f)

# 3. A number m between the roots: f(m) < 0 for a parabola opening upward.
fb = lambda x: 0.5 * (x - 1) * (x - 5)
m = 2.2
assert fb(m) < 0 and 1 < m < 5
f = Fig("between", "A parabola opening upward crossing the x-axis at R and S. A number m on the x-axis between them is joined by a dashed vertical segment to the point of the graph directly below it, which lies under the axis",
        "If the parabola opens upward, a number $m$ lies strictly between the roots exactly when $f(m)<0$: the graph is below the axis only between $R$ and $S$.",
        (-0.6, 6.6, -2.6, 3.0), width=360)
f.arrow((-0.4, 0), (6.4, 0))
f.curve([(x, fb(x)) for x in samples(-0.2, 6.2)], "key")
f.seg((m, 0), (m, fb(m)), "aux")
f.dot((1, 0)); f.dot((5, 0)); f.dot((m, 0)); f.dot((m, fb(m)))
f.tag((1, 0), "R", at=135); f.tag((5, 0), "S", at=45); f.tag((m, 0), "m", at=90)
f.tag((m, fb(m)), "f(m)", at=270)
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
def window(fn, a, b, lo, hi, n=600):
    """Sample y = fn(x) on [a, b], keeping the points with lo <= y <= hi (one run for a parabola)."""
    return [(x, fn(x)) for x in smp(a, b, n) if lo <= fn(x) <= hi]

# abs-levels (2020 SMT Algebra 5): f = (x-h)^2 + k with k = -2525 meets y = 2020 and y = -2020 in an arithmetic progression.
k0 = -2525; u0, v0 = math.sqrt(-2020 - k0), math.sqrt(2020 - k0)
assert close(v0, 3 * u0) and close(u0 * u0, 505)
xs = [-v0, -u0, u0, v0]
assert all(close(b - a, 2 * u0) for a, b in zip(xs, xs[1:]))
L = lambda x, y: (x / 10, y / 1000)
f = Fig("abs-levels", "An upward parabola with its axis x = h dashed and its vertex below the line y = -2020. The horizontal lines y = 2020 and y = -2020 are dashed. The parabola crosses the upper line at h - v and h + v and the lower line at h - u and h + u; the four crossing points are equally spaced from left to right",
        "The graph of $f(x)=(x-h)^2+k$ and the lines $y=\\pm2020$ (dashed). The lower line is crossed at $h\\pm u$ and the upper one at $h\\pm v$, so in order the four solutions are $h-v$, $h-u$, $h+u$, $h+v$.",
        (-9.2, 10.9, -3.6, 4.0), width=440)
f.arrow(L(-88, 0), L(88, 0))
f.seg(L(0, -3000), L(0, 3600), "aux")
for c in (2020, -2020): f.seg(L(-86, c), L(86, c), "aux")
f.curve([L(x, y) for x, y in window(lambda x: x * x + k0, -78, 78, -2600, 3500)], "key")
for x, nm in zip(xs, ("h − v", "h − u", "h + u", "h + v")):
    y = x * x + k0; assert close(abs(y), 2020)
    f.dot(L(x, y)); f.tag(L(x, y), nm, at=(160 if x < 0 else 20) if y > 0 else (200 if x < 0 else -20))
tx(f, L(0, 3850), "x = h", italic=False)
tx(f, L(100, 2020), "2020"); tx(f, L(102.5, -2020), "−2020")
keep(f)

# vertex-path (1984 AHSME 22): the vertices of y = x^2 + t x + 1 (a = c = 1) lie on y = 1 - x^2.
ts = (-3, -1.5, 0, 1.5, 3)
for t in ts:
    vx, vy = -t / 2, 1 - t * t / 4
    assert close(vy, 1 - vx * vx) and close(vx * vx + t * vx + 1, vy)
f = Fig("vertex-path", "Five upward parabolas y = x squared + t x + 1 for t = -3, -1.5, 0, 1.5 and 3, all through the point (0, 1). Their vertices are marked, and the downward parabola y = 1 - x squared, drawn heavier, passes through all five vertices",
        "The parabolas $y=x^2+tx+1$ for $t=-3,-1.5,0,1.5,3$ (here $a=c=1$). Their vertices lie on the parabola $y=1-x^2$ (heavier), and every point of it is the vertex for one $t$.",
        (-3.4, 3.4, -2.0, 3.4), width=420)
gaxes(f, -3.2, 3.2, -1.8, 3.1, xt=(-2, -1, 1, 2), yt=())
for t in ts:
    f.curve(window(lambda x: x * x + t * x + 1, -3.2, 3.2, -1.8, 3.0))
f.curve(window(lambda x: 1 - x * x, -3.2, 3.2, -1.8, 3.0), "key")
for t in ts: f.dot((-t / 2, 1 - t * t / 4))
tx(f, (2.55, -1.55), "y = 1 − x²")
keep(f)

# band (2008 HMMT February Algebra 3): |q(x)| <= 2 for q = x^2 + 2ax + 3a; a = 1 touches the band once.
q1 = lambda x: x * x + 2 * x + 3; q0 = lambda x: x * x
assert close(q1(-1), 2) and min(q1(x) for x in smp(-4, 2, 600)) >= 2 - 1e-12
assert [round(x, 6) for x in smp(-3, 3, 600) if abs(q1(x)) <= 2] == [-1.0]
f = Fig("band", "The horizontal band between the dashed lines y = -2 and y = 2 is shaded. The parabola y = x squared + 2x + 3, drawn heavier, has its vertex (-1, 2) on the upper edge of the band and otherwise stays above it. The parabola y = x squared dips into the band, staying inside it for a whole interval of x",
        "The band $|y|\\le2$ (shaded). For $a=1$ the graph of $q(x)=x^2+2x+3$ (heavier) touches the band only at its vertex $(-1,2)$: one solution. For $a=0$ the graph of $q(x)=x^2$ runs inside the band over a whole interval.",
        (-4.2, 4.4, -2.9, 5.0), width=420)
f.poly([(-3.9, -2), (2.9, -2), (2.9, 2), (-3.9, 2)], "ff")
gaxes(f, -4.0, 3.2, -2.7, 4.9, xt=(-1,))
for c in (2, -2): f.seg((-3.9, c), (2.9, c), "aux")
f.curve(window(q1, -4, 2.2, -3, 4.6), "key")
f.curve(window(q0, -3, 3, -3, 4.6), "key2")
f.dot((-1, 2))
tx(f, (3.62, 2.3), "y = 2"); tx(f, (3.55, -1.7), "y = −2")
tx(f, (-3.3, 3.9), "a = 1"); tx(f, (1.45, 4.3), "a = 0")
keep(f)

# two-parabolas (2009 AMC 12A 23): g(x) = -f(100 - x); g passes through the vertex of f. Drawn with the
# distance between the axes as the unit and the axis of f at 0: f = 1/2 - x^2, g = (x - 1)^2 - 1/2.
F2 = lambda x: 0.5 - x * x; G2 = lambda x: (x - 1) ** 2 - 0.5
assert close(G2(0), F2(0))                                      # the vertex of f is on g
for x in smp(-2, 3, 50): assert close(G2(x), -F2(1 - x))        # g is f turned about (1/2, 0)
w = 1 / math.sqrt(2); X4 = [-w, 1 - w, w, 1 + w]
assert all(close(F2(x), 0) or close(G2(x), 0) for x in X4) and X4 == sorted(X4)
assert close((X4[3] - X4[0]) / (X4[2] - X4[1]), (math.sqrt(2) + 1) / (math.sqrt(2) - 1))
S2 = lambda x, y: (2.2 * x, 2.2 * y)
f = Fig("two-parabolas", "A downward parabola with vertex V above the x-axis and an upward parabola with vertex W below it, the second the first turned upside down about a point of the x-axis halfway between their axes. The upward parabola passes through V. The four x-intercepts are marked x1, x2, x3, x4 from left to right: x1 and x3 belong to the downward parabola, x2 and x4 to the upward one",
        "The graphs of $f$ (heavier, vertex $V$) and $g$ (vertex $W$). The graph of $g$ passes through $V$; the intercepts alternate between the two graphs, so $x_3-x_2$ is the overlap of the two intervals between roots.",
        (-2.3, 4.6, -1.7, 1.8), width=420)
f.arrow(S2(-1.0, 0), S2(2.05, 0))
f.curve([S2(x, y) for x, y in window(F2, -1.0, 2.0, -0.75, 0.75)], "key")
f.curve([S2(x, y) for x, y in window(G2, -1.0, 2.0, -0.75, 0.75)], "key2")
f.point(S2(0, 0.5), "V", at=90); f.point(S2(1, -0.5), "W", at=270)
for x, nm, a in zip(X4, ("x₁", "x₂", "x₃", "x₄"), (225, 135, 45, 315)):
    f.dot(S2(x, 0)); f.tag(S2(x, 0), nm, at=a)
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
q2 = lambda a, h, k: (lambda x: a * (x - h) ** 2 + k)
keep(plot("p-ahsme86", "A parabola opening downward with vertex (4, 2) through (2, 0) and (6, 0)", "The vertex $(4,2)$ and the point $(2,0)$.", (-1, 8.5, -7, 3), (q2(-.5, 4, 2), "key"), pts={(4, 2): ("(4, 2)", 90), (2, 0): ("(2, 0)", 120), (0, -6): ("(0, −6)", 0)}))
keep(plot("p-amc01", "A parabola with vertex (h, k) and its reflection in the horizontal line y = k", "The parabola and its reflection in the line $y=k$. At $x=1$ the two heights have the sum $2k$.", (-1.5, 6.5, -4, 9), (q2(.8, 3, 2.5), "key"), (q2(-.8, 3, 2.5), "key2"), segs=[((-1.5, 2.5), (6.5, 2.5), "aux"), ((1, 5.7), (1, -.7), "given")], pts={(3, 2.5): None, (1, 5.7): None, (1, -.7): None}, tags=[((3, 2.5), "(h, k)", 70), ((5.8, 2.5), "y = k", 90)]))
f_ = lambda x: 2 * (x + 1) * (x - 5)
keep(plot("p-own-recon", "The parabola 2(x+1)(x-5) with roots -1 and 5, the axis x = 2 and the points (0, -10) and (3, -16)", "The roots are $3$ to the left and $3$ to the right of the axis.", (-2.5, 6.5, -20, 8), (f_, "key"), segs=[((2, -20), (2, 8), "aux")], pts={(-1, 0): ("−1", -135), (5, 0): ("5", -45), (0, -10): ("(0, −10)", 180), (3, -16): ("(3, −16)", 0)}))
keep(plot("p-amc05", "For a = 0 and for a = 1 the line y = x + a passes through the vertex of the parabola y = x^2 + a^2", "The two cases: $a=0$ (red) and $a=1$ (orange).", (-2, 2.4, -1.5, 5), (lambda x: x * x, "key"), (lambda x: x, "key"), (lambda x: x * x + 1, "key2"), (lambda x: x + 1, "key2"), pts={(0, 0): None, (0, 1): None}, sy=1))
keep(plot("p-ahsme98", "A parabola opening upward with vertex (4, -5), one negative and one positive root and a negative y-intercept", "The vertex is below the $x$-axis, and $0$ lies between the roots.", (-2, 10, -6.5, 4), (q2(.25, 4, -5), "key"), pts={(4, -5): ("(4, −5)", -90), (0, -1): ("(0, c)", 200)}, sy=1))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
g = "given"
keep(plot("c-vertex", "The parabola y = 2x squared - 12x + 5 with vertex (3, -13) and the points at height 5", "The vertex $(3,-13)$ is halfway between the two points of height $5$.", (-1.2, 7.4, -15, 14), (lambda x: 2 * x * x - 12 * x + 5, "key"), segs=(((0, 5), (6, 5), "aux"),), pts={(3, -13): ("(3, −13)", -90), (0, 5): ("5", 200), (6, 5): ("(6, 5)", 0)}))
pa = lambda x: -(x - 2) ** 2 + 2; assert pa(0) == -2 and near(-2 / 2, -1)
keep(plot("ex-amc06b", "A parabola with vertex (p, p) and y-intercept -p", "Drawn for $p=2$.", (-1, 5, -5, 3), (pa, "key"), pts={(2, 2): ("(p, p)", 90), (0, -2): ("−p", 180)}))
keep(plot("c-between", "The parabola y = x squared - 10, which is below the x-axis at x = 2", "Drawn for $k=0$: at $x=2$ the parabola is below the axis.", (-5, 5, -12, 10), (lambda x: x * x - 10, "key"), segs=(((2, 0), (2, -6), "aux"),), pts={(2, -6): ("(2, −6)", -30), (2, 0): None}))
b_ = 4 * math.sqrt(2)
keep(plot("p-ahsme57", "The two parabolas y = -x squared plus or minus 4 root 2 x - 8, which touch the x-axis from below", "The two parabolas for $b=\\pm4\\sqrt2$.", (-5.5, 5.5, -11, 2), (lambda x: -x * x + b_ * x - 8, "key"), (lambda x: -x * x - b_ * x - 8, "key2"), pts={(b_ / 2, 0): None, (-b_ / 2, 0): None, (0, -8): ("−8", 0)}))
m1, m2 = -1 - math.sqrt(7), -1 + math.sqrt(7)
for m in (m1, m2): assert near(1 + m * m / 4, 5 - (2 + m) ** 2 / 4)
keep(plot("p-pumac22", "Two parabolas, one above the other, with the two steepest lines between them", "Drawn for $f=x^2-2x+5$ and $g=1-x^2$. The two lines with the extreme slopes touch both graphs.", (-3, 4, -5, 11), (lambda x: x * x - 2 * x + 5, "key"), (lambda x: 1 - x * x, "key2"), (lambda x: m1 * x + 1 + m1 * m1 / 4, "given"), (lambda x: m2 * x + 1 + m2 * m2 / 4, "given")))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_06.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
