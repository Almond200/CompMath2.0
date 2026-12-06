#!/usr/bin/env python3
"""Figures for algebra-2/A2.1 (Sets and Mappings): Venn regions, a number line, a partition strip,
arrow diagrams of mappings and three graphs. Each figure asserts the relation it illustrates.
Output: js/data/curriculum/algebra-2/a2.01-figures.js.

usage: python3 tools/curriculum/figures/a2_01.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.1"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.01-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-7): return abs(a - b) < tol
def ellipse(c, rx, ry, n=96): return [(c[0] + rx * math.cos(2 * math.pi * i / n), c[1] + ry * math.sin(2 * math.pi * i / n)) for i in range(n + 1)]
def text_at(f, p, text, size=LENGTH_SIZE, italic=False):
    x, y = f.X(p); f.free(x, y + size * 0.3, text, size, italic=italic)

# Two sets and their three regions: |A ∪ B| = x + y + z, |A| = x + y, |B| = y + z.
f = Fig("venn", "Two overlapping circles A and B inside a rectangle U; the regions are marked x (only A), y (both) and z (only B)",
        "The regions of two sets. $A$ has $x+y$ elements, $B$ has $y+z$, $A\\cap B$ has $y$ and $A\\cup B$ has $x+y+z$.",
        (-4.4, 4.4, -2.9, 2.9), width=420)
cA, cB, r = (-0.9, 0), (0.9, 0), 2.0
for p, q in (((-4.2, -2.7), (4.2, -2.7)), ((4.2, -2.7), (4.2, 2.7)), ((4.2, 2.7), (-4.2, 2.7)), ((-4.2, 2.7), (-4.2, -2.7))): f.seg(p, q)
lens = [p for p in ellipse(cA, r, r, 400) if dist(p, cB) <= r + 1e-9]
lens = sorted(lens, key=lambda p: math.atan2(p[1], p[0] - cA[0]))
lens2 = [p for p in ellipse(cB, r, r, 400) if dist(p, cA) <= r + 1e-9]
lens2 = sorted(lens2, key=lambda p: -math.atan2(p[1], p[0] - cB[0]) % (2 * math.pi))
f.poly(lens + lens2, "ff")
f.circle(cA, r, "key"); f.circle(cB, r, "key2")
text_at(f, (-1.9, -0.05), "x", italic=True); text_at(f, (0, -0.05), "y", italic=True); text_at(f, (1.9, -0.05), "z", italic=True)
f.tag((-2.5, 1.65), "A", at=135); f.tag((2.5, 1.65), "B", at=45); text_at(f, (-3.75, 2.2), "U", POINT_SIZE, italic=True)
assert close(dist(cA, cB), 1.8) and dist(cA, cB) < 2 * r
keep(f)

# A solution set on the number line: x^2 < 2x + 3 on the reals is (-1, 3); on the integers {0, 1, 2}.
f = Fig("numline", "A number line from -3 to 5; the open interval from -1 to 3 is thick, and the integers 0, 1 and 2 are marked",
        "$\\{x\\in\\mathbb R: x^2<2x+3\\}$ is the open interval $(-1,3)$ (thick, endpoints open). Its integers are $0$, $1$ and $2$ (dots).",
        (-3.4, 5.4, -1.0, 1.0), width=440)
f.arrow((-3.3, 0), (5.3, 0))
for k in range(-3, 6):
    f.seg((k, -0.12), (k, 0.12)); text_at(f, (k, -0.62), str(k).replace("-", "−"))
f.seg((-1 + 0.13, 0), (3 - 0.13, 0), "key")
f.circle((-1, 0), 0.13, "key"); f.circle((3, 0), 0.13, "key")
for k in (0, 1, 2):
    assert k * k < 2 * k + 3; f.dot((k, 0.45), 4)
assert (-1) ** 2 == 2 * (-1) + 3 and 3 ** 2 == 2 * 3 + 3
keep(f)

# Lehigh 2021: the four complements have 10 + 20 + 30 + 40 = 100 students and are disjoint.
f = Fig("strip", "A bar of 100 students split into four blocks of 10, 20, 30 and 40, labelled S, F, G and I; G and I are shaded",
        "Each of the $100$ students misses exactly one language. The blocks are the students missing Spanish ($S$), French ($F$), German ($G$) and Italian ($I$); the shaded blocks, $G$ and $I$, are the students who study both Spanish and French.",
        (0, 100, -9, 9), width=440)
miss = [("S", 10), ("F", 20), ("G", 30), ("I", 40)]
assert sum(m for _, m in miss) == 100
x0 = 0
for i, (name, m) in enumerate(miss):
    if name in "GI": f.poly([(x0, 0), (x0 + m, 0), (x0 + m, 6), (x0, 6)], "ff")
    f.seg((x0, 0), (x0, 6)); text_at(f, (x0 + m / 2, 3), str(m)); text_at(f, (x0 + m / 2, -4.6), name, italic=True)
    x0 += m
f.seg((100, 0), (100, 6)); f.seg((0, 0), (100, 0)); f.seg((0, 6), (100, 6))
keep(f)

# Two mappings: f is one-to-one, g is onto but not one-to-one.
f = Fig("maps", "Two arrow diagrams. Left: 1, 2, 3 sent to b, a, d in a, b, c, d. Right: 1, 2, 3 sent to a, a, b in a, b",
        "Left: $f:\\{1,2,3\\}\\to\\{a,b,c,d\\}$ is one-to-one but not onto ($c$ has no preimage). Right: $g:\\{1,2,3\\}\\to\\{a,b\\}$ is onto but not one-to-one, since $g(1)=g(2)=a$.",
        (-0.6, 12.6, -0.6, 5.6), width=460)
def diagram(ox, dom, cod, arrows):
    f.curve(ellipse((ox + 0.9, 2.5), 1.15, 2.4))
    f.curve(ellipse((ox + 4.1, 2.5), 1.15, 2.4))
    P = {d: (ox + 1.25, 4.0 - 1.5 * i) for i, d in enumerate(dom)}
    step = 3.0 / max(len(cod) - 1, 1)
    Q = {c: (ox + 3.75, 4.0 - step * i) for i, c in enumerate(cod)}
    for d, p in P.items(): f.dot(p); text_at(f, (p[0] - 0.42, p[1]), d, POINT_SIZE)
    for c, q in Q.items(): f.dot(q); f.tag(q, c, at=0)
    for d, c in arrows.items():
        a, b = P[d], Q[c]; u = unit(sub(b, a)); f.arrow(pt(a, u, 0.18), pt(b, u, -0.2), "key")
    return P, Q
fm = {"1": "b", "2": "a", "3": "d"}; gm = {"1": "a", "2": "a", "3": "b"}
assert len(set(fm.values())) == 3 and set(gm.values()) == {"a", "b"}
diagram(0, ["1", "2", "3"], ["a", "b", "c", "d"], fm)
diagram(7.0, ["1", "2", "3"], ["a", "b"], gm)
keep(f)

# An idempotent function on {1,...,5}: image {1, 2} fixed, 3 -> 1, 4 -> 2, 5 -> 2.
f = Fig("idem", "Five points: 1 and 2 on top are fixed; arrows send 3 to 1 and 4 and 5 to 2",
        "A function with $f(f(x))=f(x)$: its image $\\{1,2\\}$ is fixed, and every other point is sent into the image in one step.",
        (-0.6, 6.6, -0.8, 3.4), width=380)
F = {1: 1, 2: 2, 3: 1, 4: 2, 5: 2}
assert all(F[F[x]] == F[x] for x in F)
top = {1: (1.5, 2.6), 2: (4.5, 2.6)}; bot = {3: (0.5, 0), 4: (3.0, 0), 5: (5.5, 0)}
for k, p in top.items(): f.dot(p, 5); text_at(f, (p[0], p[1] + 0.5), str(k), POINT_SIZE)
for k, p in bot.items():
    f.dot(p); text_at(f, (p[0], p[1] - 0.5), str(k), POINT_SIZE)
    a, b = p, top[F[k]]; u = unit(sub(b, a)); f.arrow(pt(a, u, 0.2), pt(b, u, -0.28), "key")
keep(f)

# 1992 AHSME 14: three different graphs.
f = Fig("graphs", "Three graphs side by side, labelled I, II and III below: the line y = x - 2; the same line with a hole at (-2, -4); the line together with the vertical line x = -2",
        "I: the line $y=x-2$. II: the same line without the point $(-2,-4)$ (open circle). III: the line together with the whole vertical line $x=-2$.",
        (-0.4, 21.4, -7.0, 3.6), width=460)
for i, ox in enumerate((4.0, 11.0, 18.0)):
    f.seg((ox - 3.2, 0), (ox + 3.2, 0)); f.seg((ox, -5.4), (ox, 3.4))
    if i == 1:
        f.seg((ox - 3.2, -5.2), (ox - 2.16, -4.16), "key"); f.seg((ox - 1.84, -3.84), (ox + 3.2, 1.2), "key")
        f.circle((ox - 2, -4), 0.16, "key")
    else:
        f.seg((ox - 3.2, -5.2), (ox + 3.2, 1.2), "key")
    if i == 2: f.seg((ox - 2, -5.4), (ox - 2, 3.4), "key2")
    text_at(f, (ox, -6.4), ["I", "II", "III"][i])
for xv in (-3.0, 0.5, 2.0):
    assert close((xv * xv - 4) / (xv + 2), xv - 2)
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_01.py from exact formulas; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print("written:", ", ".join(FIGS))
