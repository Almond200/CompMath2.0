"""Algebra III, Chapter 9 (A3.9): figures computed from exact data. Rebuild with Python or compare with --check."""
import cmath, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403
from math import cos, sin, pi, sqrt

KEY = "algebra-3/A3.9"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-3/a3.09-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def P(z): return (z.real, z.imag)
def e(t): return cmath.exp(1j * t)
def cyc(pts, f, role): [f.seg(pts[i], pts[(i + 1) % len(pts)], role) for i in range(len(pts))]
def arc(c, r, a, b, n=120): return [(c[0] + r * cos(a + (b - a) * i / n), c[1] + r * sin(a + (b - a) * i / n)) for i in range(n + 1)]
def prod(it):
    p = 1
    for v in it: p *= v
    return p

# ---- opening: two pentagons and the point 2 ----
A = [e(2 * pi * k / 5) for k in range(5)]; B = [z * e(pi / 5) for z in A]
assert close(prod(abs(2 - z) for z in A), 31) and close(prod(abs(2 - z) for z in B), 33)
f = Fig("open", "A regular pentagon in the unit circle with a vertex at 1, the same pentagon turned by 36 degrees drawn dashed, and five segments from the point 2 to the vertices of the first.",
        r"The five distances from $2$ to the vertices of the first pentagon multiply to $31$. For the pentagon turned by $36^\circ$ (dashed) the product is $33$.",
        (-1.2, 2.3, -1.2, 1.2), width=360)
f.circle((0, 0), 1)
cyc([P(z) for z in A], f, "key2"); cyc([P(z) for z in B], f, "aux")
for z in A: f.seg((2, 0), P(z), "key")
for z in A: f.dot(P(z))
f.dot((2, 0)); f.dot((0, 0)); f.tag((2, 0), "2", at=0); f.tag((0, 0), "0", at=180)
keep(f)

# ---- hexagons: 2012 Lehigh 20 ----
H = [2 + e(pi * k / 3) for k in range(6)]
assert close(prod(abs(z) for z in H), 63)
f = Fig("hexes", "A regular hexagon with center 2 and vertices at 1 and 3 on the real axis, and six segments from 0 to its vertices.",
        r"The hexagon with center $2$ and a vertex at $3$. The six distances from $0$ multiply to $2^6-1=63$. Seen from the hexagon's center, $0$ is a point at distance $2$, the greatest distance allowed in the 2022 PUMaC problem.",
        (-0.3, 3.4, -1.2, 1.2), width=360)
f.circle((2, 0), 1); cyc([P(z) for z in H], f, "key2")
for z in H: f.seg((0, 0), P(z), "key"); f.dot(P(z))
f.dot((0, 0)); f.dot((2, 0)); f.tag((0, 0), "0", at=180); f.tag((2, 0), "2", at=60); f.tag((3, 0), "3", at=0)
keep(f)
# ---- 2022 PUMaC Division A Geometry 3: the six points at distance 2 with the greatest product ----
H6 = [e(pi * k / 3) for k in range(6)]; far = [2 * e(pi * (2 * k + 1) / 6) for k in range(6)]
assert all(close(z ** 6, -64) and close(prod(abs(z - v) for v in H6), 65) for z in far)
f = Fig("hexfar", "A regular hexagon in the unit circle with a vertex at 1, a dashed circle of radius 2 around the same center 0, and six points on it, each on the line from 0 through the middle of a side of the hexagon.",
        r"The hexagon and the $6$ solutions of $P^6=-64$, on the circle $|P|=2$. Each is straight out from the middle of a side.",
        (-2.4, 2.4, -2.4, 2.4), width=300)
f.circle((0, 0), 2, "aux"); cyc([P(z) for z in H6], f, "key2")
for z in far: f.seg((0, 0), P(z), "aux"); f.dot(P(z), r=5)
for z in H6: f.dot(P(z))
f.dot((0, 0)); f.tag((1, 0), "1", at=0)
keep(f)

# ---- 2020 CHMMC 11: which vertices are new ----
f = Fig("polygons", "A circle with the point A and the triangle, square and hexagon that share the vertex A; the vertex opposite A belongs to the square and to the hexagon.",
        r"The triangle, square and hexagon with common vertex $A$. The point opposite $A$ is new when the square is drawn, and no longer new for the hexagon.",
        (-1.35, 1.35, -1.2, 1.2), width=320)
f.circle((0, 0), 1, "aux")
for n, role in ((3, "given"), (4, "key"), (6, "key2")):
    cyc([P(e(2 * pi * k / n)) for k in range(n)], f, role)
assert close(abs(e(2 * pi * 2 / 4) - e(2 * pi * 3 / 6)), 0)
f.dot((1, 0)); f.dot((-1, 0)); f.point((1, 0), "A", at=0); f.tag((-1, 0), "−1", at=180)
keep(f)

# ---- images under w = 1/(1-z) ----
def W(z): return 1 / (1 - z)
for t in (0.3, 1.1, 2.9, 4.4):
    assert close(W(e(t)).real, 0.5) and close(abs(W(2 * e(t)) + 1 / 3), 2 / 3) and close(abs(W(1j * tan(t)) - 0.5) if (tan := math.tan) else 0, 0.5)
f = Fig("image", "The w-plane with the points 0 and 1, the vertical line Re w = 1/2, and the circle with center -1/3 and radius 2/3 crossing the real axis at -1 and 1/3.",
        r"The images under $w=\frac1{1-z}$. The unit circle goes to the line of points equally far from $0$ and $1$. The circle $|z|=2$ goes to the circle of points twice as far from $1$ as from $0$.",
        (-1.3, 1.4, -1.05, 1.05), width=460)
f.seg((-1.25, 0), (1.35, 0)); f.seg((0.5, -1), (0.5, 1), "key"); f.circle((-1 / 3, 0), 2 / 3, "key2")
for x, t, a in ((0, "0", -90), (1, "1", -90), (-1, "−1", -135), (1 / 3, "⅓", -135)): f.dot((x, 0)); f.tag((x, 0), t, at=a)
keep(f)

f = Fig("hole", "The circle with center 1/2 and radius 1/2 through 0 and 1, with an open dot at 0.",
        r"The image of the imaginary axis under $w=\frac1{1-z}$: the circle with diameter from $0$ to $1$, without the point $0$. The points $z=0$ and $z=\pm i$ go to $1$ and $\frac{1\pm i}2$.",
        (-0.35, 1.35, -0.7, 0.7), width=300)
f.seg((-0.3, 0), (1.3, 0)); f.circle((0.5, 0), 0.5, "key")
for z, t, a in ((0, "1", -30), (1j, "½+½i", 90), (-1j, "½−½i", -90)):
    w = W(z); assert close(abs(w - 0.5), 0.5); f.dot(P(w)); f.tag(P(w), t, at=a)
x, y = f.X((0, 0))
f.parts.append(f'<circle cx="{f.f(x)}" cy="{f.f(y)}" r="4.2" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.6"/>')
f.tag((0, 0), "0", at=-135)
keep(f)

# ---- 2022 PUMaC A4 ----
lo, hi = -6 - sqrt(35), -6 + sqrt(35)
assert close(lo + 1 / lo, -12) and close(hi + 1 / hi, -12) and 16 < 4 * pi / 3 + 2 * sqrt(35) < 17
f = Fig("joukowski", "The arc of the unit circle from 60 to 300 degrees and the segment of the negative real axis from about -11.92 to about -0.08, meeting at -1.",
        r"The curve for $(z+1)^2=az$ with $-10\le a\le3$: an arc of the unit circle and a segment of the real axis, meeting at $-1$.",
        (-13.4, 2.2, -1.9, 1.9), width=600)
f.circle((0, 0), 1, "aux"); f.curve(arc((0, 0), 1, pi / 3, 5 * pi / 3), "key"); f.seg((lo, 0), (hi, 0), "key2")
f.dot((-1, 0)); f.dot(P(e(pi / 3))); f.dot(P(e(-pi / 3))); f.dot((lo, 0)); f.dot((hi, 0))
f.tag((-1, 0), "−1", at=-135); f.tag((lo, 0), "−6−√35", at=60); f.tag(P(e(pi / 3)), "60°", at=30); f.tag(P(e(-pi / 3)), "300°", at=-30)
keep(f)

# ---- 2026 Lehigh 21: a ring ----
th = (0.5, 1.6, 0.2); s1 = 1 * e(th[0]); s2 = s1 + 2 * e(th[1]); s3 = s2 + 4 * e(th[2]); assert 1 <= abs(s3) <= 7
f = Fig("ring3", "Two circles about 0 of radii 1 and 7 with a chain of three arrows of lengths 1, 2 and 4 from 0 to a point between them.",
        r"A sum of three numbers of moduli $1$, $2$ and $4$ ends in the ring $1\le|s|\le7$. Folding the chain back gives modulus $4-2-1=1$, and straightening it gives $7$.",
        (-7.4, 7.4, -7.4, 7.4), width=320)
f.circle((0, 0), 7, "key2"); f.circle((0, 0), 1, "key2")
f.arrow((0, 0), P(s1), "key"); f.arrow(P(s1), P(s2), "key"); f.arrow(P(s2), P(s3), "key")
f.dot((0, 0)); f.dot(P(s3)); f.tag((0, 0), "0", at=-150); f.tag(P(s3), "s", at=0)
keep(f)

# ---- 2022 AMC 12A 22: the trapezoid at the maximum ----
z = complex(sqrt(5), sqrt(5)); assert close(abs(z) ** 2, 10) and close(1 / z, z.conjugate() / 10)
pts = [P(z), P(z.conjugate()), P(1 / z), P(1 / z.conjugate())]
f = Fig("trap", "An isosceles trapezoid with a long vertical side joining the two roots and a short vertical side joining their reciprocals near the origin.",
        r"The four points for $c=2\sqrt5$. The reciprocal of $z_1$ lies on the ray through $z_2=\bar z_1$, at one tenth of its distance.",
        (-0.5, 3.0, -2.6, 2.6), width=260)
f.seg((-0.4, 0), (2.9, 0)); f.seg((0, 0), pts[0], "aux"); f.seg((0, 0), pts[1], "aux")
f.poly([pts[0], pts[1], pts[2], pts[3]], "ff"); cyc([pts[0], pts[1], pts[2], pts[3]], f, "key")
assert close(pts[0][0], pts[1][0]) and close(pts[2][0], pts[3][0]) and pts[2][1] < 0 < pts[3][1]
for q in pts: f.dot(q)
f.dot((0, 0)); f.tag((0, 0), "0", at=180); f.point(pts[0], "z₁", at=20); f.point(pts[1], "z₂", at=-20)
keep(f)

# ---- 2012 ARML 8 ----
c2 = -12 / 37; t2 = math.acos(c2); z = e(t2 / 2); s = z + 1 / z
assert close(abs(math.sin(t2)), 35 / 37) and close(abs(s) ** 2, 50 / 37)
z = 1.35 * e(t2 / 2); q = 1 / z; s = z + q; area = abs((z.conjugate() * q).imag); assert close(area, 35 / 37)
f = Fig("para", "A parallelogram with vertices 0, z, z + 1/z and 1/z; z is above the real axis and 1/z below it at the same angle.",
        r"The parallelogram for $|z|=1.35$. The sides $z$ and $\frac1z$ make equal angles $\theta$ with the axis, so the angle between them is $2\theta$ for every $|z|$.",
        (-0.3, 1.9, -0.8, 1.2), width=320)
f.seg((-0.25, 0), (1.8, 0)); f.poly([(0, 0), P(z), P(s), P(q)], "ff")
f.seg((0, 0), P(z), "key"); f.seg((0, 0), P(q), "key2"); f.seg(P(z), P(s)); f.seg(P(q), P(s)); f.seg((0, 0), P(s), "aux")
f.angle((0, 0), (1, 0), P(z), r=26, role="key"); f.angle_label((0, 0), (1, 0), P(z), "θ", r=26)
f.angle((0, 0), P(q), (1, 0), r=32, role="key2"); f.angle_label((0, 0), P(q), (1, 0), "θ", r=32)
for v in (0j, z, q, s): f.dot(P(v))
f.tag((0, 0), "0", at=180); f.point(P(z), "z", at=90); f.tag(P(q), "1/z", at=-90); f.tag(P(s), "z+1/z", at=20)
keep(f)

# ---- the cyclic rule ----
f = Fig("ring", "Three places 0, 1 and 2 on a circle with the numbers u0, u1 and u2 and an arrow from each place to the one before it.",
        r"One step of the rule: every number is replaced by itself plus the next one, so $u_1$ is added into place $0$, $u_2$ into place $1$ and $u_0$ into place $2$.",
        (-1.5, 1.5, -1.25, 1.45), width=280)
V3 = [deg(90 + 120 * k) for k in range(3)]
for k in range(3):
    a, b = V3[(k + 1) % 3], V3[k]
    f.arrow(lerp(a, b, 0.12), lerp(a, b, 0.88), "key")
for k, (v, at) in enumerate(zip(V3, (90, 200, -20))): f.dot(v); f.tag(v, f"u{'₀₁₂'[k]}", at=at)
keep(f)

# ---- 1980 AHSME 13 ----
p, step, pts = 0j, 1 + 0j, [0j]
for _ in range(12): p += step; pts.append(p); step *= 0.5j
assert close(p, 0.8 + 0.4j, 1e-3)
f = Fig("spiral", "A path of segments from 0 to 1, then up by one half, left by one quarter, down by one eighth, spiraling in to a point at (4/5, 2/5).",
        r"The path of the bug. Each segment is the previous one multiplied by $\frac i2$, and the path closes in on $\frac45+\frac25i$.",
        (-0.15, 1.2, -0.15, 0.65), width=340)
for a, b in zip(pts, pts[1:7]): f.arrow(P(a), P(b), "key", head=6)
f.curve([P(v) for v in pts[6:]], "key")
f.dot((0, 0)); f.tag((0, 0), "0", at=180); f.dot((1, 0)); f.tag((1, 0), "1", at=0); f.tag((1, 0.5), "1+½i", at=30)
keep(f)

# ---- 2011 AIME II 8 ----
best = sum(max(cos(pi * k / 6), -sin(pi * k / 6)) for k in range(12)); assert close(8 * best, 16 + sqrt(768))
f = Fig("turn", "Twelve equally spaced points on a circle and the line y = -x; six points on or above the line are kept and six below it are marked to be turned by 90 degrees.",
        r"The twelve zeros on the circle of radius $8$ and the line $y=-x$. The six points above the line are kept. Turning each of the other six by $90^\circ$ moves it to the right.",
        (-1.3, 1.3, -1.3, 1.3), width=320)
f.seg((-1.2, 0), (1.2, 0)); f.seg((0, -1.2), (0, 1.2)); f.circle((0, 0), 1); f.seg((-0.85, 0.85), (0.85, -0.85), "aux")
up = 0
for k in range(12):
    q = e(pi * k / 6)
    if q.real > -q.imag + 1e-9: up += 1; f.dot(P(q), 5)
    else:
        x, y = f.X(P(q)); f.parts.append(f'<circle cx="{f.f(x)}" cy="{f.f(y)}" r="4.6" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/>')
assert up == 6
T = arc((0, 0), 0.72, pi * 210 / 180, pi * 300 / 180); f.curve(T[:-4], "key"); f.arrow(T[-9], T[-1], "key", head=8)
f.tag((-0.85, 0.85), "y=−x", at=135); f.tag((-0.3, -0.42), "90°", at=60)
keep(f)

# == Figures added in the volume review (2026-12-22) ==
# ---- amc17 (p-amc17) ----
V17 = [1j * sqrt(2), -1j * sqrt(2)] + [(a + b * 1j) / sqrt(8) for a in (1, -1) for b in (1, -1)]
assert sorted(round(abs(z), 9) for z in V17) == [0.5] * 4 + [round(sqrt(2), 9)] * 2
f = Fig("amc17", "The complex plane with two points at i root 2 and minus i root 2 on a dashed circle of radius root 2, and four points on a dashed circle of radius one half, on the two diagonals",
        "The hexagon and its vertices: two at distance $\\sqrt2$ from $0$ and four at distance $\\frac12$, on the lines at $45^\\circ$.",
        (-1.7, 1.7, -1.7, 1.7), width=260)
f.circle((0, 0), sqrt(2), "aux"); f.circle((0, 0), 0.5, "aux")
f.seg((-1.6, 0), (1.6, 0), "given"); f.seg((0, -1.6), (0, 1.6), "given")
cyc([P(z) for z in sorted(V17, key=cmath.phase)], f, "key")
for z in V17: f.dot(P(z), 3.6)
keep(f)

# ---- ownwalk (p-own-walk) ----
f = Fig("ownwalk", "A regular pentagon with one vertex named A and two arrows along the sides from A to its neighbors",
        "From each vertex the bug has two moves, one each way around. Mode $r$ is multiplied by $2\\cos\\frac{2\\pi r}5$ in each move.", (-1.3, 1.3, -1.1, 1.4), width=200)
P5 = [(cos(pi / 2 + 2 * pi * k / 5), sin(pi / 2 + 2 * pi * k / 5)) for k in range(5)]
cyc(P5, f, "given"); f.arrow(P5[0], lerp(P5[0], P5[1], 0.55), "key"); f.arrow(P5[0], lerp(P5[0], P5[4], 0.55), "key")
for k in range(5): f.point(P5[k], "A" if k == 0 else "", toward=(0, 0))
keep(f)

# ---- ownimage (r-own-image) ----
im = lambda z: (z + 1) / (z - 1)
assert all(close(abs(im(3 * e(t)) - 1.25), 0.75) for t in (0.3, 1.1, 2.5, 4.0)) and close(im(3), 2) and close(im(-3), 0.5)
f = Fig("ownimage", "The w-plane with the circle of center five fourths and radius three fourths, which meets the real axis at one half and 2",
        "The image in the $w$-plane: the circle with diameter from $w(-3)=\\frac12$ to $w(3)=2$.", (-0.5, 2.6, -1, 1), width=260)
f.seg((-0.4, 0), (2.5, 0)); f.seg((0, -0.9), (0, 0.9)); f.circle((1.25, 0), 0.75, "key")
f.point((0.5, 0), "½", at=225); f.point((2, 0), "2", at=-45); f.dot((1.25, 0), 2.6); f.tag((0, 0), "0", at=225)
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
P = {f"~{k}": deg(72 * k) for k in range(5)}; P["~t"] = (2, 0); assert near(math.prod(dist(P[f"~{k}"], (2, 0)) for k in range(5)), 31)
keep(draw("c-open", "The five fifth roots of 1 on the unit circle and the segments from the point 2 to each of them", "The five distances from $2$.", P, circ=[(O, 1, g)], key=" ".join(f"~t-~{k}" for k in range(5)), names={**{f"~{k}": "" for k in range(5)}, "~0": "1", "~t": "2"}, at={"~0": 135}))
im = [1 / (2 + complex(*deg(t))) for t in range(0, 360, 7)]; assert all(near(abs(z - 2 / 3), 1 / 3) for z in im)
keep(plot("c-inv", "The circle with center 2 and radius 1 and its image, the circle with center 2/3 and radius 1/3", "The circle and its image (red). The center $2$ goes to $\\frac12$, not to the center $\\frac23$ of the image.", (-.4, 3.3, -1.2, 1.3), (arcp((2, 0), 1, 0, 360), "given"), (arcp((2 / 3, 0), 1 / 3, 0, 360), "key"), pts={(2, 0): ("2", -90), (3, 0): ("3", -45), (1, 0): ("1", -50), (1 / 3, 0): ("1/3", -120)}, sy=1, names=None))
keep(plot("c-line", "The circles |z| = 1, |z| = 2, |z - 2| = 1 and |z + 1| = 2; only |z| = 2 passes through the point 2", "Only the circle $|z|=2$ (red) passes through the pole $2$.", (-3.3, 3.3, -2.3, 2.3), (arcp(O, 1, 0, 360), "given"), (arcp((2, 0), 1, 0, 360), "given"), (arcp((-1, 0), 2, 0, 360), "given"), (arcp(O, 2, 0, 360), "key"), pts={(2, 0): ("2", 30)}, sy=1, names=None))
# ---- the twelfth roots of unity by order (2026-12-24) ----
from math import gcd
R12 = [e(2 * pi * k / 12) for k in range(12)]; order = [12 // gcd(k, 12) for k in range(12)]
assert all(close(abs(z ** d - 1), 0) and all(abs(z ** j - 1) > .1 for j in range(1, d)) for z, d in zip(R12, order)) and order.count(12) == 4
f = Fig("orders", "The twelve twelfth roots of unity on the unit circle, each labeled with its order; the four of order 12 are joined to 0.",
        r"The roots of $z^{12}=1$, labeled with their orders. The four roots of order $12$, joined to $0$, are the roots of $\Phi_{12}(x)=x^4-x^2+1$.", (-1.45, 1.45, -1.35, 1.35), width=300)
f.circle((0, 0), 1)
for k, (z, d) in enumerate(zip(R12, order)):
    if d == 12: f.seg((0, 0), (z.real, z.imag), "key")
    f.dot((z.real, z.imag)); f.tag((z.real, z.imag), str(d), at=30 * k)
f.dot((0, 0)); keep(f)
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a3_09.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
