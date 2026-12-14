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

js = ("// Generated by tools/curriculum/figures/a2_20.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
