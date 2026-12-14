#!/usr/bin/env python3
"""Figures for algebra-2/A2.15 (Introduction to Trigonometry): drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.15-figures.js.

usage: python3 tools/curriculum/figures/a2_15.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.15"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.15-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def angle_at(v, a, b):
    u, w = sub(a, v), sub(b, v)
    return math.degrees(math.acos(dot(u, w) / (norm(u) * norm(w))))

# 1. The unit quarter circle: P = (cos t, sin t), the foot H = (cos t, 0), and the tangent line x = 1 meeting the ray OP
#    at T = (1, tan t). OHP and OAT are similar right triangles with the angle t at O.
t = math.radians(38)
O, A = (0.0, 0.0), (1.0, 0.0)
P, H, T = (math.cos(t), math.sin(t)), (math.cos(t), 0.0), (1.0, math.tan(t))
assert close(dist(O, P), 1) and close(T[1] / 1, P[1] / P[0]) and close(angle_at(O, A, T), 38)
f = Fig("unit", "A quarter of the unit circle centered at O. A ray from O at an acute angle theta meets the circle at P and the vertical tangent line at A = (1, 0) at T. The drop from P to the horizontal axis has foot H. OH has length cos theta, HP has length sin theta, AT has length tan theta, and OP has length 1",
        "The unit quarter circle. The ray at angle $\\theta$ meets the circle at $P=(\\cos\\theta,\\sin\\theta)$ and the tangent line $x=1$ at $T=(1,\\tan\\theta)$.",
        (-0.2, 1.35, -0.25, 1.12), width=360)
f.arrow((-0.1, 0), (1.32, 0)); f.arrow((0, -0.1), (0, 1.1))
f.curve([deg(a) for a in [i * 90 / 60 for i in range(61)]], "given")
f.seg((1, 0), (1, 1.02), "aux"); f.seg(O, T, "given"); f.seg(P, H, "key"); f.seg(A, T, "key2")
f.right(H, O, P, 9); f.right(A, O, T, 9); f.angle(O, A, P, 1, 30); f.angle_label(O, A, P, "θ", 30)
for X_, n, at in ((O, "O", 225), (H, "H", -90), (A, "A", -60), (P, "P", 120), (T, "T", 0)): f.point(X_, n, at=at)
f.length(O, H, "cos θ", side=-1); f.length(H, P, "sin θ", side=-1); f.length(A, T, "tan θ", side=-1); f.length(O, P, "1", side=1)
keep(f)

# 2. Halving an angle: the 30-60-90 triangle ABC (right angle at C, 30 degrees at A), with CA extended past A to D so that
#    AD = AB. Then ABD is isosceles and the angle at D is 15 degrees: tan 15 = BC/DC = 1/(2 + sqrt 3) = 2 - sqrt 3.
C, B = (0.0, 0.0), (0.0, 1.0)
A2 = (-math.sqrt(3), 0.0); D = (-math.sqrt(3) - 2, 0.0)
assert close(dist(A2, B), 2) and close(dist(A2, D), 2) and close(angle_at(A2, C, B), 30) and close(angle_at(D, C, B), 15)
assert close(math.tan(math.radians(15)), 2 - math.sqrt(3))
f = Fig("half", "A right triangle ABC with the right angle at C, BC = 1, CA = square root of 3 and AB = 2, so the angle at A is 30 degrees. The side CA is extended beyond A to D with AD = 2. The segment BD is drawn; the angle at D is 15 degrees",
        "Extend $CA$ by $AD=AB$. Triangle $ABD$ is isosceles, so its base angles are each half of the exterior angle $30^\\circ$ at $A$: $\\angle D=15^\\circ$.",
        (-4.1, 0.3, -0.45, 1.3), width=440)
f.poly([D, A2, B], "ff"); f.seg(C, B); f.seg(B, A2); f.seg(A2, C); f.seg(D, A2, "aux"); f.seg(D, B, "key")
f.right(C, B, A2, 9); f.angle(A2, C, B, 1, 44); f.angle_label(A2, C, B, "30°", 62); f.angle(D, C, B, 1, 70, "key"); f.angle_label(D, C, B, "15°", 100)
f.ticks(A2, B, 1); f.ticks(D, A2, 1)
for X_, n, at in ((C, "C", -45), (B, "B", 90), (A2, "A", -90), (D, "D", 210)): f.point(X_, n, at=at)
f.length(C, B, "1", side=-1); f.length(A2, C, "√3", side=-1); f.length(D, A2, "2", side=-1); f.length(B, A2, "2", side=-1)
keep(f)

# 3. The golden triangle: AB = AC = 1, angle A = 36 degrees, BC = x = (sqrt 5 - 1)/2. The bisector BD of angle B meets AC at D;
#    then BD = BC = AD = x and DC = 1 - x, and BCD is similar to ABC, so x^2 = 1 - x.
x = (math.sqrt(5) - 1) / 2
A3 = (0.0, math.cos(math.radians(18)))
B3, C3 = (-x / 2, 0.0), (x / 2, 0.0)
assert close(dist(A3, B3), 1) and close(dist(B3, C3), x) and close(angle_at(A3, B3, C3), 36)
D3 = lerp(A3, C3, x)                       # AD = x on AC
assert close(dist(B3, D3), x) and close(dist(A3, D3), x) and close(angle_at(B3, A3, D3), 36) and close(angle_at(B3, D3, C3), 36)
assert close(x * x, 1 - x) and close(math.sin(math.radians(18)), x / 2) and close(math.cos(math.radians(36)), 1 / (2 * x))
f = Fig("golden", "An isosceles triangle ABC with apex A, AB = AC = 1 and the angle at A equal to 36 degrees, so the base angles are 72 degrees. The bisector of the angle at B meets AC at D. The segments AD, DB and BC are equal, each of length x, and DC has length 1 minus x",
        "The golden triangle: $AB=AC=1$, $\\angle A=36^\\circ$. The bisector $BD$ makes $ABD$ and $BCD$ isosceles, so $AD=BD=BC=x$, and $BCD\\sim ABC$.",
        (-0.75, 0.75, -0.2, 1.08), width=300)
f.poly([B3, C3, D3], "ff"); f.seg(A3, B3); f.seg(B3, C3); f.seg(C3, A3); f.seg(B3, D3, "key")
f.angle(A3, B3, C3, 1, 34); f.angle(B3, A3, D3, 1, 34); f.angle(B3, D3, C3, 1, 40)
f.ticks(A3, D3, 1); f.ticks(B3, D3, 1); f.ticks(B3, C3, 1)
for X_, n, at in ((A3, "A", 90), (B3, "B", 210), (C3, "C", -30), (D3, "D", 0)): f.point(X_, n, at=at)
f.length(A3, B3, "1", side=1); f.length(B3, C3, "x", side=-1, italic=True); f.length(D3, C3, "1 − x", side=1)
keep(f)

# 4. An altitude splits a triangle with angles B = 45 and C = 30 degrees into two right triangles: BD = AD = h and DC = h sqrt 3.
h = 1.0
D4 = (0.0, 0.0); A4 = (0.0, h); B4 = (-h, 0.0); C4 = (h * math.sqrt(3), 0.0)
assert close(angle_at(B4, A4, C4), 45) and close(angle_at(C4, A4, B4), 30) and close(dist(D4, C4), h * math.sqrt(3))
f = Fig("alt", "A triangle ABC with the angle at B equal to 45 degrees and the angle at C equal to 30 degrees. The altitude AD from A meets BC at D. AD and BD both have length h, and DC has length h times the square root of 3",
        "The altitude $AD$ splits the triangle into a $45^\\circ$ right triangle and a $30^\\circ$ right triangle that share the leg $h$.",
        (-1.4, 2.0, -0.4, 1.3), width=400)
f.seg(A4, B4); f.seg(B4, C4); f.seg(C4, A4); f.seg(A4, D4, "aux"); f.right(D4, A4, C4, 9)
f.angle(B4, A4, C4, 1, 28); f.angle_label(B4, A4, C4, "45°", 28); f.angle(C4, A4, B4, 1, 40); f.angle_label(C4, A4, B4, "30°", 40)
for X_, n, at in ((A4, "A", 90), (B4, "B", 210), (C4, "C", -30), (D4, "D", -90)): f.point(X_, n, at=at)
f.length(D4, A4, "h", side=1, italic=True); f.length(B4, D4, "h", side=1, italic=True); f.length(D4, C4, "h√3", side=1)
keep(f)

# 5. Two sightings of a tower FT from P and Q on level ground in line with its foot F: angles of elevation alpha at P and beta at Q,
#    PQ = d. Then PF = h cot(alpha) and QF = h cot(beta), so d = h (cot alpha - cot beta).
al, be = math.radians(28), math.radians(52)
hh = 1.0
F5, T5 = (0.0, 0.0), (0.0, hh)
Q5 = (-hh / math.tan(be), 0.0); P5 = (-hh / math.tan(al), 0.0)
assert close(angle_at(P5, F5, T5), 28) and close(angle_at(Q5, F5, T5), 52)
assert close(dist(P5, Q5), hh * (1 / math.tan(al) - 1 / math.tan(be)))
f = Fig("two", "A vertical tower FT of height h stands on level ground. Two points P and Q lie on the ground in line with its foot F, with Q nearer the tower. The angle of elevation of the top T is alpha from P and beta from Q, and PQ has length d",
        "Two sightings of the top $T$ of a tower. From the right triangles $PFT$ and $QFT$, $PF=h\\cot\\alpha$ and $QF=h\\cot\\beta$.",
        (-2.3, 0.4, -0.35, 1.25), width=420)
f.seg(P5, F5); f.seg(F5, T5, "key"); f.seg(P5, T5, "aux"); f.seg(Q5, T5, "aux"); f.right(F5, T5, P5, 9)
f.angle(P5, F5, T5, 1, 40); f.angle_label(P5, F5, T5, "α", 40); f.angle(Q5, F5, T5, 1, 26); f.angle_label(Q5, F5, T5, "β", 26)
for X_, n, at in ((P5, "P", -90), (Q5, "Q", -90), (F5, "F", -45), (T5, "T", 90)): f.point(X_, n, at=at)
f.length(P5, Q5, "d", side=-1, italic=True); f.length(F5, T5, "h", side=-1, italic=True)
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
def ang(v, a, b): return math.degrees(math.acos(dot(unit(sub(a, v)), unit(sub(b, v)))))

# square-equi (2019 UMD Part I 16; 2006 AIME II 6): the equilateral triangle AEF in the unit square, with
# angle BAE = angle DAF = 15 degrees; for the AIME problem, the small square on B with its corner P on AE.
r3 = math.sqrt(3)
Aq, Bq, Cq, Dq = (0.0, 1.0), (0.0, 0.0), (1.0, 0.0), (1.0, 1.0)
Eq, Fq_ = (2 - r3, 0.0), (1.0, r3 - 1)
assert close(dist(Aq, Eq), dist(Eq, Fq_)) and close(dist(Aq, Eq), dist(Aq, Fq_))
assert close(ang(Aq, Bq, Eq), 15) and close(ang(Aq, Dq, Fq_), 15)
assert close(r3 / 4 * dist(Aq, Eq) ** 2, 2 * r3 - 3)
sq = (3 - r3) / 6; Pq = (sq, sq)
assert close(Pq[0], (2 - r3) * (1 - Pq[1]))                # P lies on AE
def square_fig(name, title, caption, small):
    f = Fig(name, title, caption, (-0.25, 1.25, -0.22, 1.25), width=330)
    for p, q in ((Aq, Bq), (Bq, Cq), (Cq, Dq), (Dq, Aq)): f.seg(p, q)
    f.poly([Aq, Eq, Fq_], "ff")
    for p, q in ((Aq, Eq), (Eq, Fq_), (Fq_, Aq)): f.seg(p, q, "key")
    f.angle(Aq, Bq, Eq, r=74, role="key2"); f.angle(Aq, Dq, Fq_, r=74, role="key2")
    tx(f, add(Aq, mul(deg(277.5), 0.64)), "15°", 16); tx(f, add(Aq, mul(deg(-7.5), 0.5)), "15°", 16)
    if small:
        for p, q in (((0, sq), Pq), (Pq, (sq, 0))): f.seg(p, q, "aux")
        f.point(Pq, "P", at=-20)
    f.point(Aq, "A", at=135); f.point(Bq, "B", at=225); f.point(Cq, "C", at=-45); f.point(Dq, "D", at=45)
    f.point(Eq, "E", at=270); f.point(Fq_, "F", at=0)
    return f
keep(square_fig("square-equi", "A unit square ABCD with A at the top left, B at the bottom left, C at the bottom right and D at the top right. E lies on the bottom side BC and F on the right side CD, and the shaded triangle AEF is equilateral. The angles BAE and DAF at A are marked 15 degrees",
                "The congruent right triangles $ABE$ and $ADF$ leave $90^\\circ-60^\\circ$ at $A$ to share: $\\angle BAE=\\angle DAF=15^\\circ$.", False))
keep(square_fig("square-small", "The unit square ABCD with the equilateral triangle AEF as before, the angles BAE and DAF marked 15 degrees, and a small dashed square in the corner B whose opposite corner P lies on AE",
                "The equilateral triangle $AEF$, with $\\angle BAE=15^\\circ$, and the small square with corner $B$ (dashed); its opposite corner $P=(s,s)$ lies on $AE$.", True))

js = ("// Generated by tools/curriculum/figures/a2_15.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
