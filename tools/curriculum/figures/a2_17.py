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

# --- Added for visual problems (diagram rule, owner 2026-12-12) ---

# 4. ex-amc14 (2014 AMC 12A #12): two circles meet at A and B; the minor arc AB is 30 degrees on the larger
#    circle and 60 degrees on the smaller. Each chord is 2 r sin(theta/2), split by the perpendicular from the center.
r = 1.0; R = r * math.sin(math.radians(30)) / math.sin(math.radians(15))
A, B = (0.0, 0.5), (0.0, -0.5)
c1 = (-r * math.cos(math.radians(30)), 0.0); c2 = (R * math.cos(math.radians(15)), 0.0)
assert close(dist(c1, A), r) and close(dist(c2, A), R) and close(angle_at(c1, A, B), 60) and close(angle_at(c2, A, B), 30)
assert close(R * R / (r * r), 2 + math.sqrt(3))
M = (0.0, 0.0)
f = Fig("two-circles", "Two intersecting circles, a small one on the left with center O1 and a large one on the right with center O2, crossing at A above and B below. Radii from each center to A and B make the angle 60 degrees at O1 and 30 degrees at O2. The common chord AB meets the line of centers at a right angle",
        "The chord $AB$ seen from both centers: $60^\\circ$ at the small circle's center and $30^\\circ$ at the large one's. Each half of the isosceles triangle is a right triangle, so $AB=2r\\sin30^\\circ=2R\\sin15^\\circ$.",
        (-2.0, 3.95, -1.25, 1.25), width=440, crop=True)
f.circle(c1, r); f.curve(arc(c2, R, 150, 210), "given")
f.seg(A, B, "key"); f.seg(c1, A, "aux"); f.seg(c1, B, "aux"); f.seg(c2, A, "aux"); f.seg(c2, B, "aux"); f.seg(c1, c2, "aux")
f.right(M, c2, A, 7)
f.angle(c1, A, B, 1, 22); f.angle_label(c1, A, B, "60°", 22)
f.angle(c2, A, B, 1, 60, role="key2"); f.angle_label(c2, A, B, "30°", 60)
for X_, n, at in ((A, "A", 100), (B, "B", -100), (c1, "O₁", 180), (c2, "O₂", 0)): f.point(X_, n, at=at)
keep(f)

# 5. ex-arml17 (2017 ARML Individual #4): right angle at A, AB = 5, AC = 1, so tan(angle CBA) = 1/5; D on ray AC
#    beyond C with angle DBC = 2 theta, so angle DBA = 3 theta and AD = 5 tan 3 theta.
th = math.atan(1 / 5)
A, B, C = (0.0, 0.0), (5.0, 0.0), (0.0, 1.0)
D = (0.0, 5 * math.tan(3 * th))
assert close(D[1], 37 / 11) and close(angle_at(B, C, D), 2 * math.degrees(th)) and close(angle_at(B, A, D), 3 * math.degrees(th))
f = Fig("triple", "A right triangle with the right angle at A, A at the lower left, B to the right with AB of length 5, and C above A with AC of length 1. The point D lies higher on the line AC, beyond C. At B, the angle CBA is theta and the angle DBC is 2 theta",
        "$\\tan\\theta=\\frac15$ in the triangle $ABC$. The ray $BD$ turns a further $2\\theta$, so $\\angle DBA=3\\theta$ and $AD=AB\\tan3\\theta$.",
        (-1.0, 5.8, -0.8, 3.9), width=420)
f.seg(A, B); f.seg(A, D); f.seg(B, C); f.seg(B, D, "key"); f.right(A, B, D, 9)
f.angle(B, A, C, 1, 120); f.angle_label(B, A, C, "θ", 120)
f.angle(B, C, D, 2, 82, role="key2"); f.angle_label(B, C, D, "2θ", 82, n=2)
f.length(A, B, "5", side=-1); f.length(A, C, "1", side=1)
for X_, n, at in ((A, "A", 225), (B, "B", -30), (C, "C", 180), (D, "D", 135)): f.point(X_, n, at=at)
keep(f)

# 6. ex-amc16 (2016 AMC 10A #24): a quadrilateral in a circle of radius 200 sqrt 2 with three sides of 200. Each
#    side of 200 cuts off an arc 2 phi with sin phi = 1/(2 sqrt 2); the fourth side cuts off 360 - 6 phi.
Rr = 200 * math.sqrt(2); ph = math.degrees(math.asin(1 / (2 * math.sqrt(2))))
s0 = 270 - 3 * ph
Q = [mul(deg(s0 + 2 * ph * i), Rr / 100) for i in range(4)]
O = (0.0, 0.0)
for i in range(3): assert close(dist(Q[i], Q[i + 1]) * 100, 200, 1e-7)
assert close(dist(Q[3], Q[0]) * 100, 500, 1e-7)
f = Fig("three-chords", "A circle with center O and an inscribed quadrilateral. Three consecutive sides, each of length 200, cut off equal arcs at the bottom of the circle; each subtends the angle 2 phi at O. The fourth side closes the quadrilateral across the top",
        "Each side of $200$ subtends $2\\varphi$ at the center $O$, with $\\sin\\varphi=\\frac{200}{2R}$. The three equal sides take $6\\varphi$ of the circle, and the fourth side has the rest.",
        (-3.1, 3.1, -3.1, 3.1), width=340)
f.circle(O, Rr / 100)
for i in range(3): f.seg(Q[i], Q[i + 1], "key"); f.length(Q[i], Q[i + 1], "200", side=-1)
f.seg(Q[3], Q[0], "given")
for q in Q: f.seg(O, q, "aux")
f.angle(O, Q[1], Q[2], 1, 30, role="key2"); f.angle_label(O, Q[1], Q[2], "2φ", 30)
f.point(O, "O", at=90)
for q in Q: f.dot(q)
keep(f)

# 7. ch-aime15i (2015 AIME I #11): AB = AC, the bisectors of B and C meet at I with BI = 8, and M is the midpoint of
#    BC. The right triangles BMI and BMA share the leg BM = a/2. Drawn as a generic isosceles triangle (not to
#    scale: the answer's triangle is very tall); I is its true incenter, so the two angles at B are equal.
B, C, A, M = (-6.0, 0.0), (6.0, 0.0), (0.0, 13.0), (0.0, 0.0)
I = (0.0, 6.0 * math.tan(math.atan2(13.0, 6.0) / 2))
assert close(angle_at(B, M, I), angle_at(B, I, A))
a, b = 12.0, 48.0; assert close(b, 64 * a / (a * a - 128)) and close(math.cos(math.atan2(math.sqrt(b * b - 36), 6) / 2), a / 16)
f = Fig("bisect", "An isosceles triangle ABC with apex A at the top and base BC at the bottom. M is the midpoint of BC, and A, I and M lie on the altitude AM. The segment BI, of length 8, bisects the angle at B, so the angles IBM and IBA are both theta. BM is a over 2",
        "Not to scale. The bisector $BI$ splits the angle at $B$ into two angles $\\theta$. The right triangles $BMI$ and $BMA$ share the leg $BM=\\frac a2$: $\\cos\\theta=\\frac{a/2}{8}$ and $\\cos B=\\frac{a/2}{b}$.",
        (-7.6, 7.6, -1.6, 14.0), width=320)
f.seg(A, B); f.seg(A, C); f.seg(B, C); f.seg(A, M, "aux"); f.seg(B, I, "key"); f.seg(C, I, "aux")
f.right(M, C, A, 8)
f.angle(B, C, I, 1, 44); f.angle_label(B, C, I, "θ", 44); f.angle(B, I, A, 1, 44); f.angle_label(B, I, A, "θ", 44)
f.length(B, I, "8", side=1); f.length(B, M, "a/2", side=-1, italic=True); f.length(B, A, "b", side=1, italic=True)
for X_, n, at in ((A, "A", 90), (B, "B", 200), (C, "C", -20), (I, "I", 0), (M, "M", -90)): f.point(X_, n, at=at)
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
P = {f"~{i}": deg(75 + 30 * i) for i in range(12)}; Q = {f"m{i}": mid(P[f"~{i}"], P[f"~{(i + 1) % 12}"]) for i in range(12)}; P |= Q; P |= {"O": O}
keep(draw("p-pumac12", "A regular 12-gon and the 12-gon of the midpoints of its sides, with the center O, a vertex A and a midpoint M", "$OM=OA\\cos15^\\circ$.", P, given="-".join(f"~{i}" for i in list(range(12)) + [0]) + " O-~1", key="-".join(f"m{i}" for i in list(range(12)) + [0]) + " O-m0", hide=" ".join(k for k in P if k not in ("O", "~1", "m0")), names={"~1": "A", "m0": "M"}, right="m0:O-~1", at={"O": -90, "~1": 105, "m0": 80}))
n = 1 / r2
keep(plot("r-ahsme80", "The lines L1 with slope 4n and L2 with slope n; L2 bisects the angle between the x-axis and L1", "$L_1$ makes twice the angle of $L_2$, and it is $4$ times as steep.", (-1, 3.4, -.8, 3.2), (lambda x: 4 * n * x, "key"), (lambda x: n * x, "key2"), (arcp(O, .7, 0, math.degrees(math.atan(n))), "given"), (arcp(O, .8, math.degrees(math.atan(n)), 2 * math.degrees(math.atan(n))), "given"), tags=[((1.05, 1.05 * 4 * n), "L₁", 0), ((3, 3 * n), "L₂", -60)], sy=1)); assert near(2 * math.atan(n), math.atan(4 * n))
R = bisect(lambda r: math.asin(1 / r) + math.asin(1.5 / r) - math.asin(2 / r), 2.02, 9); assert near(math.cos(2 * math.asin(1 / R)), 17 / 32)
P = {"O": O}; ks = []
for i, (l, sg) in enumerate(((2, 1), (3, -1), (4, 1))): h = math.sqrt(R * R - l * l / 4) * sg; P |= {f"~a{i}": (-l / 2, h), f"~b{i}": (l / 2, h)}; ks.append(f"~a{i}-~b{i}")
keep(draw("r-aime85", "A circle with three parallel chords of lengths 2, 3 and 4 and the radii to their ends", "The parallel chords and their central angles.", P, circ=[("O", R, g)], key=" ".join(ks), aux="~a0-O-~b0 ~a1-O-~b1 ~a2-O-~b2", names={k: "" for k in P}, lens="~a0-~b0+=2; ~a1-~b1=3; ~a2-~b2!=4"))
sx = lambda x: abs(sn(x) + cs(x) - 1 / tn(x) - tn(x)); 
def trap(x): c, s_, t, k = cs(x), sn(x), tn(x), 1 / tn(x); return (c + s_) - (t + k)
def pairs(x): c, s_, t, k = cs(x), sn(x), tn(x), 1 / tn(x); return [(c + k) - (s_ + t), (c + t) - (s_ + k), (c + s_) - (t + k)]
rts = []
for j in range(3):
    xs = [135.01 + i * .01 for i in range(4498)]
    for a, b in zip(xs, xs[1:]):
        if pairs(a)[j] * pairs(b)[j] < 0: r0 = bisect(lambda x: pairs(x)[j], a, b); rts.append((j, r0))
good = [(j, x) for j, x in rts if near(sn(2 * x), 2 - 2 * r2, 1e-5)]; assert good, rts
j, x = good[0]; F = {"P": cs(x), "Q": 1 / tn(x), "R": sn(x), "S": tn(x)}; pr = [("PQ", "RS"), ("PS", "RQ"), ("PR", "QS")][j]
keep(plot("r-amc13", "Four points on the parabola y = t^2 with the two parallel chords drawn", "The four points on the parabola $y=t^2$. The two blue chords are parallel.", (-2.1, 1.3, -.2, 4), (lambda t: t * t, "given"), segs=[((F[w[0]], F[w[0]] ** 2), (F[w[1]], F[w[1]] ** 2), "key") for w in pr], pts={(F[k], F[k] ** 2): (k, 180 if F[k] < 0 else -20) for k in F}, names=("t", "y")))
ad = 2 ** (1 / 3) - 1; ab = 1 + ad; ac = math.sqrt(1 - ad * ad); P = {"A": O, "B": (ab, 0), "C": (0, ac), "D": (ad, 0)}; P["E"] = foot(O, P["B"], P["C"]); assert near(dist(P["B"], P["E"]), 1)
keep(draw("r-hmmt07", "Right triangle ABC with the right angle at A, D on AB with BD = CD = 1 and the altitude AE with BE = 1", "$BD=CD=BE=1$.", P, given="ABCA", key="CD AE", right="A:BC E:AB", lens="BD=1; CD=1; BE=1", ang="B:AC=β; C:DB=β", at={"D": -90}))
t = math.degrees(math.atan(1 / math.sqrt(5))); P = {"C": O, "A": (0, 1), "D": (tn(2 * t), 0), "B": (tn(3 * t), 0)}; assert near(dist(P["A"], P["D"]), 1.5)
keep(draw("r-ahsme98", "Right triangle ABC with the right angle at C and D on BC; angle CAD is twice angle DAB; AC to AD is 2 to 3", "$\\angle CAD=2\\theta$ and $\\angle DAB=\\theta$.", P, given="ABCA", key="AD", right="C:AB", ang="A:CD*2=2θ; A:DB=θ", at={"D": -90, "C": -120}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/a2_17.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
