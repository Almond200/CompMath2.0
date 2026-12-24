#!/usr/bin/env python3
"""Figures for algebra-2/A2.20 (Complex Numbers and Roots of Unity): drawn with figlib from exact formulas. Each figure
asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.20-figures.js.

usage: python3 tools/curriculum/figures/a2_20.py [--check]
"""
import cmath, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.20"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.20-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def P(z): return (z.real, z.imag)
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)
def axes(f, x0, x1, y0, y1):
    f.arrow((x0, 0), (x1, 0)); f.arrow((0, y0), (0, y1))

# 1. a + bi as a point: modulus r, argument theta, the conjugate as the reflection in the real axis.
z = complex(3, 2); r = abs(z); th = cmath.phase(z)
assert close(r, math.sqrt(13)) and close(z * z.conjugate(), r * r) and close(r * math.cos(th), 3) and close(r * math.sin(th), 2)
f = Fig("plane", "The complex plane with the real axis across and the imaginary axis up. The point z = a + b i sits at (a, b) in the first quadrant, joined to the origin by a segment of length r. Dashed lines drop from z to the real axis at a and across to the imaginary axis at b. An arc at the origin marks the angle theta from the positive real axis to the segment. The conjugate of z is the mirror image of z in the real axis, below it",
        "$z=a+bi$ is the point $(a,b)$. Its modulus $r=|z|=\\sqrt{a^2+b^2}$ is its distance from $0$, and its argument $\\theta$ is the angle from the positive real axis. The conjugate $\\bar z=a-bi$ is its reflection in the real axis.",
        (-1.2, 4.6, -2.9, 3.1), width=320)
axes(f, -0.9, 4.3, -2.6, 2.9)
f.seg((0, 0), P(z), "key"); f.seg((0, 0), P(z.conjugate()), "aux")
f.seg(P(z), (3, 0), "aux"); f.seg(P(z), (0, 2), "aux")
f.angle((0, 0), (1, 0), P(z), r=30); f.angle_label((0, 0), (1, 0), P(z), "θ", r=30)
f.point(P(z), "z", at=45); f.point(P(z.conjugate()), "z̄", at=-45)
f.length((0, 0), P(z), "r", side=1, italic=True)
text_at(f, (3, -0.32), "a", italic=True); text_at(f, (-0.3, 2), "b", italic=True)
text_at(f, (4.25, 0.32), "Re"); text_at(f, (0.42, 2.85), "Im")
keep(f)

# 2. Multiplication: moduli multiply and arguments add, so zw is z turned through arg w and stretched by |w|.
a, b = math.radians(28), math.radians(42)
z = 1.3 * cmath.exp(1j * a); w = 1.5 * cmath.exp(1j * b); zw = z * w
assert close(abs(zw), abs(z) * abs(w)) and close(cmath.phase(zw), a + b)
f = Fig("mult", "Three segments from the origin. The shortest goes to z at angle alpha above the positive real axis; a longer one goes to w at angle beta; the longest goes to the product z w at angle alpha plus beta. An arc at the origin marks alpha from the real axis to z, and a larger arc marks beta from z to z w",
        "Here $\\arg z=\\alpha$ and $\\arg w=\\beta$. Then $|zw|=|z|\\,|w|$ and $\\arg(zw)=\\alpha+\\beta$: multiplying by $w$ turns $z$ through the angle $\\beta$ and stretches it by $|w|$.",
        (-0.5, 2.4, -0.5, 2.4), width=380)
axes(f, -0.3, 2.3, -0.3, 2.25)
for p, nm, role in ((z, "z", "key"), (w, "w", "key2"), (zw, "zw", "key")):
    f.seg((0, 0), P(p), role); f.point(P(p), nm, at=math.degrees(cmath.phase(p)) + 10)
f.angle((0, 0), (1, 0), P(z), r=62); f.angle_label((0, 0), (1, 0), P(z), "α", r=62)
f.angle((0, 0), P(z), P(zw), r=150, role="key2"); f.angle_label((0, 0), P(z), P(zw), "β", r=150)
keep(f)

# 3. The cube roots of 8i: modulus 2, arguments 30, 150 and 270 degrees, an equilateral triangle on the circle of radius 2.
roots = [2 * cmath.exp(1j * math.radians(30 + 120 * k)) for k in range(3)]
assert all(close(q ** 3, 8j) for q in roots)
assert close(roots[0], complex(math.sqrt(3), 1)) and close(roots[1], complex(-math.sqrt(3), 1)) and close(roots[2], -2j)
assert all(close(abs(roots[i] - roots[(i + 1) % 3]), 2 * math.sqrt(3)) for i in range(3))
f = Fig("roots", "A circle of radius 2 about the origin, with axes. Three points on it, square root of 3 plus i up and to the right, minus square root of 3 plus i up and to the left, and minus 2 i at the bottom, are the corners of a dashed equilateral triangle. The point 8 i is marked far up the imaginary axis",
        "The three cube roots of $8i$ have modulus $\\sqrt[3]8=2$ and arguments $30^\\circ$, $150^\\circ$ and $270^\\circ$, a third of a turn apart: they are the vertices of an equilateral triangle on the circle $|z|=2$.",
        (-3.2, 3.2, -2.9, 3.0), width=330)
axes(f, -2.9, 2.9, -2.7, 2.85)
f.circle((0, 0), 2)
for i in range(3): f.seg(P(roots[i]), P(roots[(i + 1) % 3]), "aux")
f.point(P(roots[0]), "√3 + i", at=20); f.point(P(roots[1]), "−√3 + i", at=160); f.point(P(roots[2]), "−2i", at=-20)
keep(f)

# 4. The fifth roots of unity, and the same five numbers added head to tail: the path closes, so the sum is 0.
zeta = cmath.exp(2j * math.pi / 5); fifth = [zeta ** k for k in range(5)]
assert all(close(q ** 5, 1) for q in fifth) and close(sum(fifth), 0)
f = Fig("unity", "On the left, the unit circle with the five fifth roots of unity, 1 and zeta to zeta to the fourth, at the corners of a regular pentagon, each joined to the origin. On the right, the same five numbers drawn as arrows placed head to tail, starting and ending at the same point, so that they form a closed regular pentagon",
        "Left: the fifth roots of unity $1,\\zeta,\\zeta^2,\\zeta^3,\\zeta^4$ with $\\zeta=\\cos72^\\circ+i\\sin72^\\circ$. Right: the same numbers added head to tail. Each arrow turns $72^\\circ$ from the last, so after five the path is back where it began: $1+\\zeta+\\zeta^2+\\zeta^3+\\zeta^4=0$.",
        (-1.6, 4.6, -1.6, 1.9), width=430)
f.circle((0, 0), 1)
f.seg((-1.35, 0), (1.35, 0), "aux"); f.seg((0, -1.35), (0, 1.35), "aux")
names = ["1", "ζ", "ζ²", "ζ³", "ζ⁴"]
for k, q in enumerate(fifth):
    f.seg((0, 0), P(q), "key"); f.point(P(q), names[k], at=math.degrees(cmath.phase(q)))
start = complex(2.75, -1.05); cur = start; path = [start]
for k, q in enumerate(fifth):
    f.arrow(P(cur), P(cur + q), "key2"); cur = cur + q; path.append(cur)
assert close(cur, start)
f.dot(P(start)); f.tag(P(start), "start", at=-90)
keep(f)

# --- Added for visual problems (diagram rule, owner 2026-12-12) ---

# ex-ahsme84 (1984 AHSME #10): three corners 1 + 2i, -2 + i, -1 - 2i of a square. The longest distance, sqrt 20, is a
#    diagonal; the diagonals bisect each other at 0, so the fourth corner is -(-2 + i) = 2 - i.
z1, z2, z3 = complex(1, 2), complex(-2, 1), complex(-1, -2); z4 = z1 + z3 - z2
assert close(abs(z1 - z2), math.sqrt(10)) and close(abs(z2 - z3), math.sqrt(10)) and close(abs(z1 - z3), math.sqrt(20))
assert z4 == complex(2, -1) and close(abs(z4 - z1), math.sqrt(10)) and close(abs(z4 - z3), math.sqrt(10)) and (z1 + z3) / 2 == 0
f = Fig("square-corners", "The complex plane with three points 1 plus 2 i, minus 2 plus i and minus 1 minus 2 i joined by two sides of length root 10. The dashed diagonal from 1 plus 2 i to minus 1 minus 2 i passes through 0, and the other dashed diagonal from minus 2 plus i passes through 0 to the fourth corner 2 minus i, which completes the square",
        "The longest distance, $\\sqrt{20}$, joins opposite corners, and the diagonals of a square bisect each other at $0$. So the fourth corner is the reflection of $-2+i$ through $0$.",
        (-3.4, 3.4, -3.0, 3.0), width=320)
axes(f, -2.9, 2.9, -2.7, 2.7)
f.poly([P(z1), P(z2), P(z3), P(z4)], "ff")
f.seg(P(z1), P(z2), "given"); f.seg(P(z2), P(z3), "given"); f.seg(P(z3), P(z4), "key"); f.seg(P(z4), P(z1), "key")
f.seg(P(z1), P(z3), "aux"); f.seg(P(z2), P(z4), "aux")
f.point(P(z1), "1 + 2i", at=45); f.point(P(z2), "−2 + i", at=150); f.point(P(z3), "−1 − 2i", at=225); f.point(P(z4), "2 − i", at=-20)
f.dot((0, 0))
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
import cmath
xy = lambda z: (z.real, z.imag); w6 = cmath.exp(1j * math.pi / 3)
P = {"O": O, "A": (21 * s, 11), "B": (5 * s, 37)}; assert near(dist(P["A"], P["B"]), norm(P["A"])) and near(norm(P["A"]), norm(P["B"]))
keep(draw("ex-aime94", "The equilateral triangle with vertices O, A at the height 11 and B at the height 37", "Turning $a+11i$ through $60^\\circ$ gives $b+37i$.", P, given="OABO", ang="O:AB", axes=(-4, 42, -4, 41), at={"O": -135}, rad=40, text=[(mul(deg(46.8), 12.5), "60°")]))
u, v = (math.sqrt(10), math.sqrt(6)), (s, 1); P = {"~u": u, "~v": v, "~U": mul(u, -1), "~V": mul(v, -1), "O": O}
keep(draw("ex-amc18a", "The parallelogram with the vertices u, v, -u, -v and the center O", "The square roots $\\pm u$ and $\\pm v$.", P, given="~u-~v-~U-~V-~u", aux="~u-~U ~v-~V", names={"~U": "−u", "~V": "−v", "O": ""}, fill="~u-~v-~U-~V"))
th = math.asin(.75); z = 2 * cmath.exp(1j * th); P = {"O": O, "~z": xy(z), "~a": xy(z * z), "~b": xy(z ** 3)}; assert near(polyarea([P[k] for k in P]), 15)
keep(draw("p-amc24", "The quadrilateral with the vertices 0, z, z squared and z cubed at the distances 2, 4 and 8 from 0; the angles at 0 are equal", "Two triangles with the angle $\\theta$ at $0$.", P, given="O-~z-~a-~b-O", key="O-~a", fill="O-~z-~a-~b", ang="O:~z-~a; O:~a-~b", names={"O": "0", "~a": "z²", "~b": "z³"}, axes=(-8.5, 2.5, -1, 6), at={"O": -60}, rad=34, text=[(mul(deg(math.degrees(1.5 * th)), 1.05), "θ", 15), (mul(deg(math.degrees(2.5 * th)), 1.05), "θ", 15)]))
a_, b_ = 12 ** (1 / 3), 18 ** (1 / 3); P = {f"P{i + 1}": mul(deg(60 * i), b_ if i % 2 else a_) for i in range(6)}
keep(draw("p-hmmtn16", "The convex hexagon whose vertices are alternately at the distances a and b from 0, 60 degrees apart", "The distances from $0$ alternate between $a=\\sqrt[3]{12}$ and $b=\\sqrt[3]{18}$.", {"O": O, **P}, given="-".join(f"P{i % 6 + 1}" for i in range(7)), aux=" ".join(f"O-P{i}" for i in range(1, 7)), names={"O": "", **{k: "" for k in P}}, lens="O-P2=b; O-P3=a", ang="O:P1-P2=60°"))
P = {f"~{k}": mul(deg(45 * k), s) for k in range(8)}
keep(draw("p-amc18b", "A regular octagon with center -6; the triangle with three vertices next to one another is shaded", "The least area belongs to three vertices in a row.", {**P, "O": O}, given="-".join(f"~{k % 8}" for k in range(9)), key="~1-~2-~3-~1", fill="~1-~2-~3", aux="~1-O-~3 O-~2", names={**{k: "" for k in P}, "~3": "A", "~2": "B", "~1": "C", "O": "−6"}, hide="~0 ~4 ~5 ~6 ~7", at={"O": -90}))
zs = [sg * cmath.exp(1j * e * math.pi / 6) for sg in (1, -1) for e in (1, -1)]; assert all(near(abs(z ** 3 - z), 1) for z in zs)
z = zs[0]
keep(draw("p-amc19b", "The unit circle with the four solutions z; for z at 30 degrees z cubed is i, and 0, z, i form an equilateral triangle", "The four solutions, and the triangle for one of them.", {"O": O, "~z": xy(z), "~i": (0, 1), **{f"~{k}": xy(q) for k, q in enumerate(zs[1:])}}, circ=[("O", 1, g)], key="O-~z-~i-O", names={"O": "0", "~i": "z³", "~0": "", "~1": "", "~2": ""}, axes=(-1.25, 1.35, -1.2, 1.25), at={"O": -135, "~i": 45, "~z": 0}, ang="O:~z-~i=60°"))
P = {"A": (-2, 0), "B": (1, 2), "C": (1, -2), "M": (1, 0)}
keep(draw("r-amc25a", "The triangle with vertices -2 and 1 + 2i and 1 - 2i: a vertical side of length 4 and the height 3", "The roots $w=-2$ and $w=1\\pm2i$.", P, given="ABCA", key="AM", right="M:AB", lens="BC+=4; AM=3", names={"A": "−2", "B": "1+2i", "C": "1−2i", "M": ""}, axes=(-3, 2.5, -2.8, 2.8), hide="M", at={"B": 90, "C": -90, "A": 135}))
R = 2 ** (1 / 8); P = {f"~{k}": add(mul(deg(11.25 + 90 * k), R), (0, -1)) for k in range(4)}
for k in P: q = complex(*P[k]); assert abs(q ** 4 + 4j * q ** 3 - 6 * q * q - 4j * q - 1j) < 1e-9
keep(draw("ch-amc08", "The square of the four solutions with the center -i and the circumradius R", "The four solutions form a square with the center $-i$.", {**P, "C": (0, -1)}, given="~0-~1-~2-~3-~0", key="C-~0", circ=[("C", R, "aux")], lens="C-~0=R", names={**{k: "" for k in P}, "C": "−i"}, axes=(-1.6, 1.7, -2.4, .6), at={"C": 200}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_20.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
