#!/usr/bin/env python3
"""Figures for algebra-2/A2.16 (Trigonometric Identities I): drawn with figlib from exact coordinates.
Each figure asserts the relation it illustrates. Output: js/data/curriculum/algebra-2/a2.16-figures.js.

usage: python3 tools/curriculum/figures/a2_16.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "algebra-2/A2.16"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/algebra-2/a2.16-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def close(a, b, tol=1e-9): return abs(a - b) < tol
def angle_at(v, a, b):
    u, w = sub(a, v), sub(b, v)
    return math.degrees(math.acos(dot(u, w) / (norm(u) * norm(w))))
def arc(c, r, a0, a1, n=60): return [add(c, mul(deg(a0 + (a1 - a0) * i / n), r)) for i in range(n + 1)]

# 1. One radian: on a circle of radius r about O, the arc from A to B has length r, so the angle AOB is 1 radian.
O = (0.0, 0.0); r = 1.0; one = math.degrees(1.0)
A, B = (r, 0.0), mul(deg(one), r)
assert close(r * math.radians(angle_at(O, A, B)), r)
f = Fig("rad", "A circle with center O and radius r. Two radii OA and OB cut off an arc AB whose length equals the radius r. The angle AOB at the center is one radian, about 57.3 degrees",
        "One radian: the central angle whose arc is as long as the radius.",
        (-1.25, 1.3, -1.25, 1.25), width=320)
f.circle(O, r); f.seg(O, A, "given"); f.seg(O, B, "given")
f.curve(arc(O, r, 0, one), "key")
f.angle(O, A, B, 1, 30); f.angle_label(O, A, B, "1", 30)
for X_, n, at in ((O, "O", 200), (A, "A", 0), (B, "B", 60)): f.point(X_, n, at=at)
f.length(O, A, "r", side=-1, italic=True); f.length(O, B, "r", side=1, italic=True)
f.tag(mul(deg(one / 2), r), "r", at=one / 2)
keep(f)

# 2. The unit circle: the terminal side of theta = 140 degrees meets the circle at P = (cos theta, sin theta) in
#    Quadrant II; the foot H of the perpendicular from P to the x-axis gives the reference angle 40 degrees at O.
th = 140.0
P = deg(th); H = (P[0], 0.0); Xn = (-1.0, 0.0)
assert close(angle_at(O, Xn, P), 180 - th) and P[0] < 0 < P[1]
f = Fig("circle", "The unit circle centered at the origin O with the coordinate axes. The terminal side of an angle theta in Quadrant II meets the circle at P, whose coordinates are cos theta, which is negative, and sin theta. The perpendicular from P meets the x-axis at H. The acute angle between OP and the negative x-axis is the reference angle. The quadrants are numbered I to IV counterclockwise",
        "The unit circle. The terminal side of $\\theta$ meets it at $P=(\\cos\\theta,\\sin\\theta)$; here $\\theta$ is in Quadrant II, so $\\cos\\theta<0<\\sin\\theta$. The angle $\\theta'$ is the reference angle.",
        (-1.45, 1.45, -1.3, 1.3), width=400)
f.arrow((-1.35, 0), (1.38, 0)); f.arrow((0, -1.25), (0, 1.3))
f.circle(O, 1.0); f.seg(O, P, "key"); f.seg(P, H, "aux"); f.right(H, O, P, 9)
f.curve(arc(O, 0.2, 0, th, 50), "key2")
f.angle(O, Xn, P, 1, 44, role="key"); f.angle_label(O, Xn, P, "θ′", 44)
f.angle_label(O, (1, 0), P, "θ", 24)
for X_, n, at in ((O, "O", -45), (P, "P", 120), (H, "H", -90)): f.point(X_, n, at=at)
for (x, y), q in (((0.72, 0.62), "I"), ((-0.42, 0.95), "II"), ((-0.72, -0.62), "III"), ((0.72, -0.62), "IV")):
    X0, Y0 = f.X((x, y)); f.free(X0, Y0, q, size=20)
keep(f)

# 3. Symmetries of the unit circle: P at theta = 35 degrees and its images at 180 - theta (reflection in the y-axis),
#    180 + theta (half-turn about O) and -theta (reflection in the x-axis).
t = 35.0
P, Q, R, S = deg(t), deg(180 - t), deg(180 + t), deg(-t)
assert close(Q[0], -P[0]) and close(Q[1], P[1]) and close(R[0], -P[0]) and close(R[1], -P[1]) and close(S[0], P[0]) and close(S[1], -P[1])
f = Fig("sym", "The unit circle with center O. The point P at angle theta in Quadrant I has three mirror images on the circle: Q at angle 180 degrees minus theta, the reflection of P in the y-axis; R at angle 180 degrees plus theta, the reflection of P through O; and S at angle minus theta, the reflection of P in the x-axis. PQRS is a rectangle centered at O",
        "The symmetries of the circle. From $P=(x,y)$ at angle $\\theta$: $Q=(-x,y)$ at $180^\\circ-\\theta$, $R=(-x,-y)$ at $180^\\circ+\\theta$, $S=(x,-y)$ at $-\\theta$.",
        (-1.45, 1.45, -1.3, 1.3), width=400)
f.arrow((-1.35, 0), (1.38, 0)); f.arrow((0, -1.25), (0, 1.3))
f.circle(O, 1.0)
f.seg(O, P, "key"); f.seg(O, Q, "key2"); f.seg(O, R, "aux"); f.seg(O, S, "aux")
f.seg(P, Q, "aux"); f.seg(P, S, "aux")
f.angle(O, (1, 0), P, 1, 34); f.angle_label(O, (1, 0), P, "θ", 34)
f.angle(O, (-1, 0), Q, 1, 34, role="key2"); f.angle_label(O, (-1, 0), Q, "θ", 34)
for X_, n, at in ((O, "O", -60), (P, "P", 35), (Q, "Q", 145), (R, "R", 215), (S, "S", -35)): f.point(X_, n, at=at)
keep(f)

# 4. The cosine of a difference: P at alpha and Q at beta on the unit circle (left); after rotating through -beta,
#    Q goes to Q' = (1, 0) and P to P' at alpha - beta (right). The chords PQ and P'Q' are equal.
al, be = 115.0, 40.0
P, Q = deg(al), deg(be)
C2 = (2.75, 0.0); P2, Q2 = add(C2, deg(al - be)), add(C2, (1.0, 0.0))
assert close(dist(P, Q), dist(P2, Q2)) and close(dist(P, Q) ** 2, 2 - 2 * math.cos(math.radians(al - be)))
f = Fig("dist", "Two unit circles side by side. On the left, P at angle alpha and Q at angle beta, with the chord PQ. On the right, the same picture rotated about the center through minus beta: Q goes to Q prime on the positive x-axis and P to P prime at angle alpha minus beta. The chords PQ and P prime Q prime have the same length",
        "Rotating through $-\\beta$ carries $Q$ to $Q'=(1,0)$ and $P$ to $P'$ at angle $\\alpha-\\beta$, and keeps the chord's length.",
        (-1.3, 4.0, -1.25, 1.35), width=460)
for c, pp, qq, a_lab in ((O, P, Q, None), (C2, P2, Q2, None)):
    f.circle(c, 1.0); f.seg(add(c, (-1.2, 0)), add(c, (1.25, 0)), "aux")
    f.seg(c, pp, "given"); f.seg(c, qq, "given"); f.seg(pp, qq, "key")
f.angle(O, (1, 0), Q, 1, 22, role="key2"); f.angle_label(O, (1, 0), Q, "β", 22)
f.angle(O, Q, P, 1, 30); f.angle_label(O, Q, P, "α−β", 30)
f.angle(C2, Q2, P2, 1, 30); f.angle_label(C2, Q2, P2, "α−β", 30)
for X_, n, at in ((O, "O", -90), (P, "P", 115), (Q, "Q", 40), (C2, "O", -90), (P2, "P′", 75), (Q2, "Q′", -30)): f.point(X_, n, at=at)
keep(f)

# 5. The angle between two lines: l1 through A with inclination alpha (slope 2), l2 through B with inclination beta
#    (slope 1/3); they meet at P = (1, 1), and the angle APB is alpha - beta = 45 degrees (exterior angle at A).
A, B, P = (0.5, 0.0), (-2.0, 0.0), (1.0, 1.0)
al, be = math.degrees(math.atan(2)), math.degrees(math.atan(1 / 3))
assert close((P[1] - A[1]) / (P[0] - A[0]), 2) and close((P[1] - B[1]) / (P[0] - B[0]), 1 / 3)
assert close(angle_at(P, A, B), al - be) and close(al - be, 45)
L1a, L1b = pt(A, unit((1, 2)), -0.35), pt(A, unit((1, 2)), 1.55)
L2a, L2b = pt(B, unit((3, 1)), -0.3), pt(B, unit((3, 1)), 3.9)
f = Fig("lines", "Two lines cross the x-axis at B and A, with B to the left of A, and meet above the axis at P. The line through A rises at the angle alpha to the positive x-direction and the line through B at the smaller angle beta. In the triangle ABP the angle at P equals alpha minus beta",
        "Lines with inclinations $\\alpha>\\beta$ meet at the angle $\\alpha-\\beta$: in triangle $ABP$, the exterior angle at $A$ is $\\alpha=\\beta+\\angle APB$.",
        (-2.6, 2.0, -0.45, 2.1), width=420)
f.arrow((-2.5, 0), (1.9, 0)); f.seg(L1a, L1b, "key"); f.seg(L2a, L2b, "key2")
f.angle(A, (1.5, 0), P, 1, 26); f.angle_label(A, (1.5, 0), P, "α", 26)
f.angle(B, (1.5, 0), P, 1, 44, role="key2"); f.angle_label(B, (1.5, 0), P, "β", 44)
f.angle(P, A, B, 1, 30, role="given"); f.angle_label(P, A, B, "α−β", 30)
for X_, n, at in ((A, "A", -60), (B, "B", -90), (P, "P", 100)): f.point(X_, n, at=at)
keep(f)

# --- Added for visual problems (diagram rule, owner 2026-12-12) ---

# p-duke18 (2018 Duke Math Meet Individual #6): right angle at B, D on AB with DB = 1 and AD = 3, BC = a.
#    The angle ACD is the difference of the angles ACB and DCB. Drawn with the answer a = 2.
B, C, A, D = (0.0, 0.0), (2.0, 0.0), (0.0, 4.0), (0.0, 1.0)
t1, t2 = math.radians(angle_at(C, B, A)), math.radians(angle_at(C, B, D))
assert close(math.tan(t1), 4 / 2) and close(math.tan(t2), 1 / 2) and close(math.sin(t1 - t2), 3 / 5)
f = Fig("difference", "A right triangle ABC with the right angle at B: B at the lower left, C to its right, A above B. The point D lies on AB, 1 above B and 3 below A. Segments from C to A and to D make the angle ACD between them",
        "The angle $ACD$ is the angle $ACB$ minus the angle $DCB$, and $\\tan\\angle ACB=\\frac4a$, $\\tan\\angle DCB=\\frac1a$.",
        (-1.0, 3.0, -0.8, 4.6), width=260)
f.seg(A, B); f.seg(B, C); f.seg(A, C); f.seg(D, C, "key"); f.right(B, C, A, 9)
f.angle(C, D, A, 1, 34, role="key2")
f.length(A, D, "3", side=1); f.length(D, B, "1", side=1); f.length(B, C, "a", side=-1, italic=True)
for X_, n, at in ((A, "A", 90), (B, "B", 225), (C, "C", -30), (D, "D", 180)): f.point(X_, n, at=at)
keep(f)

# r-smt21 (2021 SMT Geometry #5): square ABCD of side 1; E on ray AB beyond B with angle BCE = 20 degrees, F on ray
#    AD beyond D with angle DCF = 25 degrees. AE = 1 + tan 20, AF = 1 + tan 25 and (1 + tan 20)(1 + tan 25) = 2.
A, B, C, D = (0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)
E = (1 + math.tan(math.radians(20)), 0.0); F = (0.0, 1 + math.tan(math.radians(25)))
assert close(angle_at(C, B, E), 20) and close(angle_at(C, D, F), 25) and close(E[0] * F[1] / 2, 1)
f = Fig("tan-square", "A unit square ABCD with A at the lower left, B lower right, C upper right and D upper left. The line AB is extended past B to E and the line AD past D to F. The segment CE makes the angle 20 degrees with CB, and CF makes 25 degrees with CD. The right triangle EAF is shaded",
        "$BE=\\tan20^\\circ$ and $DF=\\tan25^\\circ$, so the right triangle $EAF$ has legs $1+\\tan20^\\circ$ and $1+\\tan25^\\circ$.",
        (-0.4, 1.7, -0.35, 1.75), width=300)
f.poly([A, E, F], "ff")
f.seg(A, E); f.seg(A, F); f.seg(B, C); f.seg(C, D); f.seg(C, E, "key"); f.seg(C, F, "key"); f.seg(E, F, "aux")
f.angle(C, B, E, 1, 30); f.angle_label(C, B, E, "20°", 30)
f.angle(C, D, F, 1, 30, role="key2"); f.angle_label(C, D, F, "25°", 30)
for X_, n, at in ((A, "A", 225), (B, "B", -90), (C, "C", 45), (D, "D", 180), (E, "E", -60), (F, "F", 150)): f.point(X_, n, at=at)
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
sn = lambda d: math.sin(math.radians(d)); cs = lambda d: math.cos(math.radians(d)); tn = lambda d: math.tan(math.radians(d))
UC = (arcp(O, 1, 0, 360), "given")
t_ = math.degrees(2); P = {"O": O, "A": (5, 0), "B": mul(deg(t_), 5)}
keep(draw("ex-sector", "A sector with the radii r and the angle theta", "The best sector, with $r=5$ and $\\theta=2$.", P, given="AOB", curves=[(arcp(O, 5, 0, t_), "key")], lens="OA=r; OB=r", ang="O:AB=θ", names={"A": "", "B": ""}, at={"O": -90}))
P = {"O": O, "A": deg(120), "B": deg(60)}
keep(draw("pp-seg", "A circle with center O and a chord AB as long as the radius; triangle OAB is equilateral, and the region between the chord and the arc is shaded", "The region is the sector $OAB$ without the triangle.", {**P, **{f"~{i}": deg(60 + 3 * i) for i in range(21)}}, circ=[("O", 1, g)], given="AOB", key="AB", fill="-".join(f"~{i}" for i in range(21)), hide=" ".join(f"~{i}" for i in range(21)), lens="OA=6; AB!=6", ang="O:AB=60°", at={"O": -90}))
P = {"A": (-5, 0), "B": (5, 0)}; sc = [(5 * x, y) for x in (cs(math.degrees(math.asin(.4))), -cs(math.degrees(math.asin(.4)))) for y in (2, -2)]
P |= {f"~{i}": p for i, p in enumerate(sc)}; assert all(near(norm(p), 5) for p in sc)
keep(draw("ex-ahsme98", "The circle with diameter AB = 10; the lines at the distance 2 above and below AB meet it in four points", "The four third vertices are on the lines at the distance $2$ from $AB$.", P, circ=[(O, 5, g)], given="AB A-~0-B", aux="~0-~2 ~1-~3", names={f"~{i}": "" for i in range(4)}))
P = {"O": O, "P": deg(100), "Q": deg(40), "~e": (1, 0)}
keep(draw("c-chord", "The unit circle with P at 100 degrees and Q at 40 degrees; triangle OPQ is equilateral", "Triangle $OPQ$ has the angle $60^\\circ$ at $O$ and two equal sides.", P, circ=[("O", 1, g)], given="POQ", aux="O-~e", key="PQ", ang="O:PQ=60°", hide="~e", names={"~e": ""}, at={"O": -120}))
P = {"A": O, "B": deg(30), "D": deg(120), "C": mul(deg(75), r2), "~l": (-1, 0), "~r": (1.4, 0)}; P["F"] = (P["C"][0], 0)
keep(draw("p-umd18", "The square ABCD above the line l through A; AB makes 30 degrees with l; CF is the distance from C to l", "The distance from $C$ to $\\ell$ is $CF$, and $AC$ makes $75^\\circ$ with $\\ell$.", P, given="ABCDA ~l-~r", key="CF", aux="AC", right="F:C-~r", ang="A:~r-B=30°", hide="~l ~r", at={"A": -90, "F": -90, "C": 90}, rad=56))
P = {"O": O, "A": (6, 2), "B": rot((6, 2), O, 60)}
keep(draw("ex-rot", "The equilateral triangle with vertices O = (0,0), A = (6,2) and the third vertex B above OA", "Turning $A$ about $O$ through $60^\\circ$ gives $B$.", P, given="OABO", ang="O:AB", rad=40, axes=(-1, 7, -1, 7), at={"O": -135}, text=[(mul(deg(48.4), 2.2), "60°")]))
P = {"D": (0, 0), "B": (-3, 0), "C": (17, 0), "A": (0, 11)}; assert near(tn(angle_at(P["A"], P["B"], P["C"])), 22 / 7)
keep(draw("ex-aime88", "Triangle ABC with the altitude AD = 11; BD = 3 and DC = 17", "The altitude $AD$ splits $\\angle A$ into two acute angles.", P, given="ABCA", key="AD", right="D:AC", lens="BD=3; DC=17; AD=h", ang="A:BD; A:DC*2", at={"D": -90}))
keep(plot("p-amc23", "The lines y = 2x and y = x/3 through the origin; the angle between them is 45 degrees", "The lines with the slopes $2$ and $\\frac13$.", (-1.2, 3.4, -1, 3.2), (lambda x: 2 * x, "key"), (lambda x: x / 3, "key2"), (arcp(O, .8, math.degrees(math.atan(1 / 3)), math.degrees(math.atan(2))), "given"), tags=[(mul(deg(40), .85), "45°", 40)], sy=1))
al = math.degrees(math.atan(.6)); assert near(tn(al + 45), 4)
keep(plot("p-amc20", "The line l with slope 3/5 and the line k with slope 4 through (20, 20); k meets the x-axis at 15", "The line $k$ through $(20,20)$ meets the $x$-axis at $15$.", (-4, 38, -5, 34), (lambda x: (3 * x + 40) / 5, "key"), (lambda x: 4 * (x - 15), "key2"), (arcp((20, 20), 6, al, al + 45), "given"), pts={(20, 20): ("(20, 20)", -40), (15, 0): ("15", -40)}, tags=[((36, 29.6), "ℓ", -80), ((23, 32), "k", 0), (add((20, 20), mul(deg(al + 22), 6)), "45°", al + 22)], sy=1))
P = {"O": O, "B": (4, 2), "C": (5, 1)}; assert near(tn(angle_at(P["B"], O, P["C"])), -3)
keep(draw("r-lehigh10", "The triangle with vertices O = (0,0), B = (4,2), C = (5,1); the angle at B is obtuse", "The angle at $B(4,2)$ is obtuse.", P, given="OBCO", ang="B:OC", axes=(-1, 6, -.6, 2.8), at={"O": -135, "B": 90, "C": 0}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_16.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
