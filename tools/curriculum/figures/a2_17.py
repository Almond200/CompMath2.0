#!/usr/bin/env python3
"""Figures for algebra-2/A2.17 (Trigonometric Identities II): drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.17-figures.js.

usage: python3 tools/curriculum/figures/a2_17.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.17"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.17-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def angle_at(v, a, b):
    u, w = sub(a, v), sub(b, v)
    return math.degrees(math.acos(dot(u, w) / (norm(u) * norm(w))))
def arc(c, r, a0, a1, n=60): return [add(c, mul(deg(a0 + (a1 - a0) * i / n), r)) for i in range(n + 1)]
def foot(p, a, b):
    d = sub(b, a); t = dot(sub(p, a), d) / dot(d, d); return add(a, mul(d, t))

# 1. The opening: the 3-4-5 triangle ACB (right angle at C, AC = 4, CB = 3) and its mirror image ACB' in the leg AC.
#    The angle BAB' is 2 alpha; the altitude B'F to AB has length 24/5, so sin 2 alpha = 24/25 and cos 2 alpha = 7/25.
A, C, B, B2 = (0.0, 0.0), (4.0, 0.0), (4.0, 3.0), (4.0, -3.0)
F = foot(B2, A, B)
al = math.degrees(math.atan2(3, 4))
assert close(angle_at(A, B, B2), 2 * al) and close(dist(B2, F), 24 / 5) and close(dist(A, F), 7 / 5)
assert close(math.sin(math.radians(2 * al)), 24 / 25)
f = Fig("open", "A right triangle ACB with legs AC of length 4 and CB of length 3, right angle at C, and its mirror image ACB prime in the leg AC. Together they form an isosceles triangle ABB prime with sides 5, 5 and 6 and apex angle 2 alpha at A. The altitude from B prime meets AB at F",
        "Reflecting the $3$–$4$–$5$ triangle in its leg $AC$ doubles the angle $\\alpha$ at $A$. The altitude $B'F$ gives $\\sin2\\alpha$.",
        (-0.6, 4.9, -3.6, 3.6), width=330)
f.seg(A, B, "given"); f.seg(A, B2, "given"); f.seg(B, B2, "given"); f.seg(A, C, "aux")
f.seg(B2, F, "key"); f.right(F, A, B2, 9); f.right(C, A, B, 9)
f.angle(A, C, B, 1, 40); f.angle_label(A, C, B, "α", 40)
f.angle(A, B2, C, 1, 54, role="key2"); f.angle_label(A, B2, C, "α", 54)
f.length(C, B, "3", side=-1); f.length(C, B2, "3", side=1); f.length(A, B, "5", side=1); f.length(A, C, "4", side=1)
for X_, n, at in ((A, "A", 180), (B, "B", 60), (B2, "B′", -60), (C, "C", 0), (F, "F", 120)): f.point(X_, n, at=at)
keep(f)

# 2. The half angle: P = (cos theta, sin theta) on the unit circle, A = (-1, 0). The inscribed angle PAO is theta/2,
#    and in the right triangle AHP, tan(theta/2) = PH / AH = sin theta / (1 + cos theta).
th = 70.0
O, A, P = (0.0, 0.0), (-1.0, 0.0), deg(th); H = (P[0], 0.0)
assert close(angle_at(A, O, P), th / 2) and close(math.tan(math.radians(th / 2)), P[1] / (1 + P[0]))
f = Fig("half", "The unit circle with center O and the point A at minus 1 on the x-axis. The point P on the circle makes the angle theta with the positive x-axis at O. The chord AP makes the angle theta over 2 with the x-axis at A. The perpendicular from P meets the x-axis at H, so AH is 1 plus cos theta and PH is sin theta",
        "The angle at $A$ is half the angle at $O$, and $\\tan\\frac\\theta2=\\frac{PH}{AH}=\\frac{\\sin\\theta}{1+\\cos\\theta}$.",
        (-1.4, 1.4, -1.2, 1.3), width=360)
f.arrow((-1.35, 0), (1.38, 0)); f.circle(O, 1.0)
f.seg(O, P, "given"); f.seg(A, P, "key"); f.seg(P, H, "aux"); f.right(H, O, P, 8)
f.angle(O, (1, 0), P, 1, 24); f.angle_label(O, (1, 0), P, "θ", 24)
f.angle(A, O, P, 1, 46, role="key2"); f.angle_label(A, O, P, "θ/2", 46)
for X_, n, at in ((O, "O", -100), (A, "A", 200), (P, "P", 70), (H, "H", -80)): f.point(X_, n, at=at)
keep(f)

# 3. The auxiliary angle: the point (a, b) = (3, 4) lies at distance R = 5 from O, at the angle phi with
#    cos phi = a/R and sin phi = b/R; so 3 sin x + 4 cos x = 5 sin(x + phi).
a, b = 3.0, 4.0; R = math.hypot(a, b); Q = (a, b); K = (a, 0.0)
ph = math.degrees(math.atan2(b, a))
assert close(R, 5) and close(math.cos(math.radians(ph)), a / R) and close(math.sin(math.radians(ph)), b / R)
for x in (0.3, 1.7, 4.0):
    assert close(a * math.sin(x) + b * math.cos(x), R * math.sin(x + math.radians(ph)))
f = Fig("aux", "Coordinate axes with the point (a, b), here (3, 4), joined to the origin O by a segment of length R equal to the square root of a squared plus b squared, here 5. The segment makes the angle phi with the positive x-axis; the legs of the right triangle below it are a and b",
        "The coefficients of $a\\sin x+b\\cos x$ as a point: $(a,b)=(R\\cos\\varphi,R\\sin\\varphi)$ with $R=\\sqrt{a^2+b^2}$.",
        (-0.8, 4.4, -0.8, 4.7), width=300)
f.arrow((-0.6, 0), (4.3, 0)); f.arrow((0, -0.6), (0, 4.6))
f.seg(O, Q, "key"); f.seg(Q, K, "aux"); f.right(K, O, Q, 9)
f.angle(O, (1, 0), Q, 1, 30); f.angle_label(O, (1, 0), Q, "φ", 30)
f.length(O, Q, "R", side=1, italic=True); f.length(O, K, "a", side=-1, italic=True); f.length(K, Q, "b", side=-1, italic=True)
for X_, n, at in ((O, "O", 225), (Q, "(a, b)", 45)): f.point(X_, n, at=at)
keep(f)

js = ("// Generated by tools/curriculum/figures/a2_17.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
