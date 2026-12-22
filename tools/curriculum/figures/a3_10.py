"""Algebra III, Chapter 10 (A3.10): figures computed from exact data. Rebuild with Python or compare with --check."""
import cmath, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403
from math import cos, sin, pi, sqrt

KEY = "algebra-3/A3.10"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-3/a3.10-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def cyc(pts, f, role): [f.seg(pts[i], pts[(i + 1) % len(pts)], role) for i in range(len(pts))]
def graph(g, a, b, n=300): return [(a + (b - a) * i / n, g(a + (b - a) * i / n)) for i in range(n + 1)]
def hollow(f, p, r=4.6):
    x, y = f.X(p); f.parts.append(f'<circle cx="{f.f(x)}" cy="{f.f(y)}" r="{r}" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.8"/>')

def lab(f, a, b, t, near):
    """Label ab on the side away from the point `near`."""
    f.length(a, b, t, side=-1 if (b[0] - a[0]) * (near[1] - a[1]) - (b[1] - a[1]) * (near[0] - a[0]) > 0 else 1)

# ---- two rings of samples ----
f = Fig("rings", "Two circles about 0 of radii 1 and 2 with four points on each, on the axes.",
        r"The values at the four inner points see only the totals $a_r+a_{r+4}$. The values at the four outer points see $2^r\left(a_r+16a_{r+4}\right)$. Together they give every coefficient.",
        (-2.5, 2.5, -2.4, 2.4), width=300)
f.circle((0, 0), 1, "key"); f.circle((0, 0), 2, "key2"); f.dot((0, 0), 2)
for r in (1, 2):
    for k in range(4): f.dot((r * cos(pi * k / 2), r * sin(pi * k / 2)))
for p, t, a in (((1, 0), "1", 45), ((0, 1), "i", 45), ((2, 0), "2", 0), ((0, 2), "2i", 90)): f.tag(p, t, at=a)
keep(f)

# ---- 2008 AIME I 13: two members of the family through eight points and a ninth ----
def fam(a1, a2): return lambda x, y: a1 * (x - x ** 3) + a2 * (y - y ** 3) - 1.5 * (a1 + a2) * x * y * (1 - x)
EIGHT = [(0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (2, 2)]; NINE = (5 / 19, 16 / 19)
f = Fig("nine", "Three lines, and a hyperbola with a further line, all passing through the eight given points; they also meet at one further point near (0.26, 0.84).",
        r"Two cubics from the family. For $(a_1,a_2)=(1,0)$ the cubic is three lines, for $(0,1)$ a line and a hyperbola. Both contain the eight given points and also $\left(\frac5{19},\frac{16}{19}\right)$, marked with a ring.",
        (-1.7, 2.45, -1.7, 2.45), width=380)
g1, g2 = fam(1, 0), fam(0, 1); assert all(close(g(*p), 0) for g in (g1, g2) for p in EIGHT + [NINE])
hyp = lambda x: sqrt(1 - 1.5 * x * (1 - x))
for x in (-1.5, -.4, .3, 1.6, 2.1):
    assert close(g1(0, x), 0) and close(g1(1, x), 0) and close(g1(x, 2 * (1 + x) / 3), 0) and close(g2(x, 0), 0) and close(g2(x, hyp(x)), 0) and close(g2(x, -hyp(x)), 0)
f.seg((0, -1.6), (0, 2.38), "key"); f.seg((1, -1.6), (1, 2.38), "key"); f.seg((-1.6, -.4), (2.38, 2 * 3.38 / 3), "key")
f.seg((-1.6, 0), (2.38, 0), "key2")
f.curve(graph(hyp, -1.4, 2.4), "key2"); f.curve(graph(lambda x: -hyp(x), -.62, 1.62), "key2")
for p in EIGHT: f.dot(p)
hollow(f, NINE)
keep(f)

# ---- 2015 AIME I 10 ----
g = lambda x: 12 - 2 * (x - 1) * (x - 5) * (x - 6)
assert all(close(g(x), 12) for x in (1, 5, 6)) and all(close(g(x), -12) for x in (2, 3, 7)) and close(g(0), 72)
s_ = 0.12
f = Fig("levels", "The graph of a cubic that crosses the upper horizontal line at 1, 5, 6 and the lower horizontal line at 2, 3, 7.",
        r"The cubic with $c=-2$. It meets the level $12$ at $1,5,6$ and the level $-12$ at $2,3,7$. The vertical scale is compressed.",
        (0.2, 7.9, -3.2, 3.2), width=420)
f.seg((0.5, 12 * s_), (7.6, 12 * s_)); f.seg((0.5, -12 * s_), (7.6, -12 * s_))
f.curve([(x, y * s_) for x, y in graph(g, 0.83, 7.13)], "key")
for x in (1, 5, 6): f.dot((x, 12 * s_)); f.tag((x, 12 * s_), str(x), at=45 if x != 5 else 135)
for x in (2, 3, 7): f.dot((x, -12 * s_)); f.tag((x, -12 * s_), str(x), at=-135 if x != 3 else -45)
f.tag((0.5, 12 * s_), "12", at=180); f.tag((0.5, -12 * s_), "−12", at=180)
keep(f)

# ---- 2007 HMMT Algebra 6 ----
g = lambda x: x ** 3 + x * x - x + 2
assert close(g(-1), 3) and close(g(1 / 3), 49 / 27) and close(g(1), 3) and close(g(-5 / 3), 49 / 27)
f = Fig("cubic", "The graph of y = x cubed + x squared - x + 2 with the horizontal lines at its turning levels 3 and 49/27.",
        r"The graph of $P$ and the levels $3$ and $\frac{49}{27}$. A level strictly between them is met three times, and the two levels themselves are touched once and crossed once.",
        (-2.5, 2.2, 0.1, 4.3), width=360)
f.seg((-2.2, 3), (1.6, 3), "key2"); f.seg((-2.2, 49 / 27), (1.6, 49 / 27), "key2")
f.curve(graph(g, -2, 1.22), "key")
for x in (-1, 1, 1 / 3, -5 / 3): f.dot((x, g(x)))
f.tag((1.6, 3), "3", at=0); f.tag((1.6, 49 / 27), "49/27", at=-60); f.tag((-1, 3), "x=−1", at=90); f.tag((1 / 3, 49 / 27), "x=⅓", at=-90)
keep(f)

# ---- 2025 AIME I 12: the plane x + y + z = 75, drawn true to size ----
u1, u2 = (1 / sqrt(2), -1 / sqrt(2), 0), (1 / sqrt(6), 1 / sqrt(6), -2 / sqrt(6))
def pl(p):
    q = [c - 25 for c in p]; return (sum(a * b for a, b in zip(q, u2)) / 10, sum(a * b for a, b in zip(q, u1)) / 10)
A, B, C = (25, 25, 25), (-1, 38, 38), (-1, -1, 77)
a, b, c = pl(A), pl(B), pl(C)
ab, bc = (a[0] - b[0], a[1] - b[1]), (c[0] - b[0], c[1] - b[1])
assert close(ab[0] * bc[0] + ab[1] * bc[1], 0) and close(abs(ab[0] * bc[1] - ab[1] * bc[0]) / 2 * 100, 507 * sqrt(3))
f = Fig("plane", "A right triangle with vertices A, B and C, right angle at B, in the plane x + y + z = 75.",
        r"The finite region, seen in the plane $x+y+z=75$. $A=(25,25,25)$, $B=(-1,38,38)$, $C=(-1,-1,77)$.",
        (min(a[0], b[0], c[0]) - .9, max(a[0], b[0], c[0]) + .9, min(a[1], b[1], c[1]) - .9, max(a[1], b[1], c[1]) + .9), width=340)
f.poly([a, b, c], "ff"); f.seg(a, b, "key"); f.seg(b, c, "key"); f.seg(c, a, "key"); f.right(b, a, c)
cen = ((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3)
for p, t in ((a, "A"), (b, "B"), (c, "C")): f.dot(p); f.point(p, t, at=math.degrees(math.atan2(p[1] - cen[1], p[0] - cen[0])))
keep(f)

# ---- 2008 HMMT Algebra 9 ----
f = Fig("square", "The unit square in the ab-plane with the triangle with vertices (1,0), (1,1), (1/2,1) shaded.",
        r"The square $0\le a,b\le1$. The line $2a+b=2$ cuts off the triangle where a real root exists.",
        (-0.2, 1.25, -0.2, 1.25), width=280)
f.poly([(1, 0), (1, 1), (0.5, 1)], "ff"); cyc([(0, 0), (1, 0), (1, 1), (0, 1)], f, "given"); f.seg((1, 0), (0.5, 1), "key")
for p, t, at in (((0, 0), "0", -135), ((1, 0), "(1,0)", -90), ((0.5, 1), "(½,1)", 90), ((1, 1), "(1,1)", 45)): f.dot(p, 3); f.tag(p, t, at=at)
keep(f)

# ---- 1998 AIME 3 ----
T = 1 / 10; Q = [(0, 20), (20, -20), (0, -20), (-20, 20)]
eq = lambda x, y: y * y + 2 * x * y + 40 * abs(x) - 400
assert all(close(eq(*p), 0) for p in Q) and close(abs(sum(Q[i][0] * Q[(i + 1) % 4][1] - Q[(i + 1) % 4][0] * Q[i][1] for i in range(4))) / 2, 800)
S = lambda p: (p[0] * T, p[1] * T)
f = Fig("four", "The horizontal rays y = -20 to the right and y = 20 to the left, and two slanted rays; they bound a parallelogram.",
        r"The four rays of the graph. The shaded parallelogram has vertices $(0,20)$, $(20,-20)$, $(0,-20)$, $(-20,20)$.",
        (-4, 4, -4.1, 4.1), width=320)
f.poly([S(p) for p in Q], "ff"); f.seg((-3.6, 0), (3.6, 0), "aux"); f.seg((0, -3.8), (0, 3.8), "aux")
for p, q in (((0, -20), (36, -20)), ((0, 20), (29, -38)), ((0, 20), (-36, 20)), ((0, -20), (-29, 38))):
    assert close(eq(*q), 0); f.seg(S(p), S(q), "key")
for p in Q: f.dot(S(p))
f.tag(S((0, 20)), "20", at=45); f.tag(S((0, -20)), "−20", at=-135)
keep(f)

# ---- 1991 AIME 15 ----
n = 4; ks = [2 * k - 1 for k in range(1, n + 1)]; xs = [k * k for k in range(n + 1)]
ups = [5, 2, 6, 4]; assert sum(ups) == 17 and xs[-1] == sum(ks)
P_ = [(0, 0)]
for k, u in zip(ks, ups): P_.append((P_[-1][0] + k, P_[-1][1] + u))
f = Fig("path", "A broken path of four segments from the lower left corner to the point 16 across and 17 up, and the straight segment between the same ends.",
        r"The case $n=4$. The segments go $1,3,5,7$ across and $17$ up in all. The straight path is the shortest.",
        (-1.5, 18.5, -1.8, 18.6), width=300)
for i, k in enumerate(ks): f.seg(P_[i], (P_[i][0] + k, P_[i][1]), "aux"); f.seg((P_[i][0] + k, P_[i][1]), P_[i + 1], "aux")
f.curve(P_, "key"); f.seg((0, 0), (16, 17), "key2")
for p in P_: f.dot(p)
f.tag((16, 17), "(16,17)", at=90)
keep(f)

# ---- 2006 AIME II 15: sides 4, 5, 6 ----
B_, C_ = (0, 0), (4, 0); y_, z_ = 5, 6   # sides x = 4 (base), y and z
ax = (z_ ** 2 - y_ ** 2 + 16) / 8; A_ = (ax, sqrt(z_ ** 2 - ax ** 2)); D = (ax, 0)
assert 0 < ax < 4 and close(dist(A_, C_), y_) and close(dist(A_, B_), z_) and close(4 * A_[1], 15 * sqrt(7) / 2)
f = Fig("alt", "An acute triangle with base x and sides y and z, and the altitude of length 1/4 to the base.",
        r"The altitude to $x$ cuts it into $\sqrt{z^2-\frac1{16}}$ and $\sqrt{y^2-\frac1{16}}$. The triangle is drawn in its true shape, $x:y:z=4:5:6$.",
        (-0.8, 5.0, -0.9, 5.6), width=280)
cyc([A_, B_, C_], f, "given"); f.seg(A_, D, "key"); f.right(D, A_, C_)
lab(f, A_, C_, "y", lerp(B_, D, .5)); lab(f, A_, B_, "z", C_); lab(f, B_, C_, "x", A_); lab(f, A_, D, "¼", C_)
keep(f)

# ---- 2004 HMMT Geometry 5 ----
H = [(.5, 0), (.5, -.5), (0, -.5), (-.5, 0), (-.5, .5), (0, .5)]
assert all(close(abs(x) + abs(y) + abs(x + y), 1) for x, y in H) and close(abs(sum(H[i][0] * H[(i + 1) % 6][1] - H[(i + 1) % 6][0] * H[i][1] for i in range(6))) / 2, 0.75)
f = Fig("hex", "A hexagon made of two squares of side 1/2 in the second and fourth quadrants and two right triangles in the first and third.",
        r"The region $|x|+|y|+|x+y|\le1$: two squares of side $\frac12$ and two right triangles with legs $\frac12$.",
        (-.8, .8, -.75, .75), width=280)
f.poly(H, "ff"); cyc(H, f, "key"); f.seg((-.72, 0), (.72, 0)); f.seg((0, -.68), (0, .68))
f.dot((.5, 0)); f.dot((0, .5)); f.tag((.5, 0), "½", at=30); f.tag((0, .5), "½", at=30)
keep(f)

# ---- 1997 AIME 13 ----
f = Fig("wire", "Sixteen squares standing on their corners in a four by four array, touching at corners.",
        r"The set $S$: sixteen squares centered at the points with both coordinates in $\{\pm1,\pm3\}$, each of perimeter $4\sqrt2$.",
        (-4.4, 4.4, -4.4, 4.4), width=300)
f.seg((-4.3, 0), (4.3, 0), "aux"); f.seg((0, -4.3), (0, 4.3), "aux")
h_ = lambda t: abs(abs(abs(t) - 2) - 1)
for cx in (-3, -1, 1, 3):
    for cy in (-3, -1, 1, 3):
        q = [(cx + 1, cy), (cx, cy + 1), (cx - 1, cy), (cx, cy - 1)]
        assert all(close(h_((q[i][0] + q[(i + 1) % 4][0]) / 2) + h_((q[i][1] + q[(i + 1) % 4][1]) / 2), 1) for i in range(4))
        cyc(q, f, "key")
keep(f)

# ---- 2016 HMMT Algebra 10: the point with three angles of 120 degrees ----
def solve3():
    lo, hi = 0.0, 3.0                              # a in (0, 3): b from the first equation, c from the third
    root = lambda a, S: (-a + sqrt(4 * S - 3 * a * a)) / 2
    F = lambda a: root(a, 9) ** 2 + root(a, 9) * root(a, 49) + root(a, 49) ** 2 - 52
    for _ in range(200):
        mid = (lo + hi) / 2; lo, hi = (mid, hi) if F(mid) > 0 else (lo, mid)
    return lo, root(lo, 9), root(lo, 49)
a, b, c = solve3(); assert close(a * b + b * c + c * a, 24) and close((49 * b * b - 33 * b * c + 9 * c * c) / a ** 2, 52, 1e-7)
pa, pb, pc = (a * cos(pi / 2), a * sin(pi / 2)), (b * cos(7 * pi / 6), b * sin(7 * pi / 6)), (c * cos(-pi / 6), c * sin(-pi / 6))
assert close(dist(pa, pb), 3) and close(dist(pb, pc), sqrt(52)) and close(dist(pc, pa), 7)
f = Fig("tripod", "A triangle with sides 3, 7 and 2 root 13, and a point P inside joined to the three vertices by segments a, b and c making equal angles.",
        r"Segments $a,b,c$ from $P$ with angles of $120^\circ$ between them. Their ends form a triangle with sides $3$, $7$ and $2\sqrt{13}$.",
        (pb[0] - .8, pc[0] + .8, pc[1] - 1.0, pa[1] + .9), width=420)
cyc([pa, pb, pc], f, "given")
for p, t, sd in ((pa, "a", pc), (pb, "b", pa), (pc, "c", pa)): f.seg((0, 0), p, "key"); lab(f, (0, 0), p, t, sd)
lab(f, pa, pb, "3", (0, 0)); lab(f, pa, pc, "7", (0, 0)); lab(f, pb, pc, "2√13", (0, 0))
f.dot((0, 0)); f.point((0, 0), "P", at=-90); f.point(pa, "A", at=90)
keep(f)

# ---- 2021 HMMT ANT 9: f(x) = x^3 - 3x in its box ----
g = lambda x: x ** 3 - 3 * x
assert close(g(-1), 2) and close(g(2), 2)
f = Fig("nested", "The graph of y = x cubed minus 3x inside the square from -2 to 2; it touches the top at x = -1 and reaches the top corner at x = 2.",
        r"The graph of $f(x)=x^3-3x$ and the square $|x|,|y|\le2$. The local maximum has the height $2$ at which the graph leaves the square.",
        (-2.8, 2.8, -2.8, 2.8), width=300)
f.seg((-2.6, 0), (2.6, 0), "aux"); f.seg((0, -2.6), (0, 2.6), "aux"); cyc([(-2, -2), (2, -2), (2, 2), (-2, 2)], f, "given")
f.curve(graph(g, -2.06, 2.06), "key")
for x in (-2, -1, 1, 2): f.dot((x, g(x)))
f.tag((-1, 2), "(−1,2)", at=90); f.tag((2, 2), "(2,2)", at=0)
keep(f)

js = ("// Generated by tools/curriculum/figures/a3_10.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
