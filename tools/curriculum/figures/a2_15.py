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
P = {"~A": (0, 0), "~C": (4, 0), "~B": (4, 3), "~P": (6.2, 0), "~R": (18.2, 0), "~Q": (18.2, 9)}
keep(draw("open-ratio", "Two similar right triangles; one with sides 3, 4, 5, the other three times as large with the hypotenuse 15", "The second triangle is $3$ times as large.", P, given="~A-~C-~B-~A ~P-~R-~Q-~P", ang="~A:~C-~B; ~P:~R-~Q", hide=" ".join(P), lens="~C-~B=3; ~A-~C!=4; ~A-~B+=5; ~P-~Q+=15; ~R-~Q=9", width=430))
def rt(name, title, cap, a, b, la, lb, lc, th="θ", **k):
    P = {"A": (0, 0), "C": (b, 0), "B": (b, a)}
    return draw(name, title, cap, P, given="ACBA", right="C:AB", lens=f"CB={la}; AC={lb}; AB+={lc}", ang="A:BC" + (f"={th}" if th else ""), **k)
keep(rt("c-ratio", "A right triangle with legs 8 and 15 and the hypotenuse 17; the angle opposite 8 is marked", "The smaller angle $\\theta$ is opposite the leg $8$.", 8, 15, 8, 15, 17, names={"A": "", "B": "", "C": ""}, rad=44))
P = {"C": (0, 0), "A": (math.sqrt(5), 0), "B": (0, 2)}
keep(draw("ex-ahsme83", "The right triangle with the hypotenuse AB = 3 and the legs BC = 2 and AC = sqrt 5", "The triangle with the hypotenuse $3$.", P, given="ABCA", right="C:AB", lens="AB=3; CB=2; CA=√5"))
P = {"A": (0, 0), "B": (5, 0), "H": (4, 0), "C": (4, 2)}
keep(draw("pp-alt", "Right triangle ABC with the altitude CH = 2 to the hypotenuse AB; AH = 4 and HB = 1", "The altitude $CH$. With $\\cot A=2$ the parts of $AB$ are $4$ and $1$.", P, given="ABCA", key="CH", right="C:AB H:CA", lens="CH=2; AH=4; HB=1", at={"H": -90, "C": 90}))
P = {"A": (0, 5), "B": (-5 * s, 0), "C": (5 * s, 0), "D": (0, 0)}
keep(draw("c-iso", "Isosceles triangle ABC with legs 10 and the apex angle 120 degrees; the altitude AD divides it into two right triangles", "The altitude halves the apex angle and the base.", P, given="ABCA", key="AD", right="D:AC", lens="AB=10; AC=10", ang="A:BD=60°; A:DC=60°", at={"D": -90}, rad=18))
aa, bb = 8 * sn(15), 8 * cs(15); assert near(aa * bb, 16)
keep(rt("ex-lehigh05", "A right triangle with legs a and b and the hypotenuse 8; its smallest angle is opposite a", "The smallest angle is opposite the shorter leg $a$.", aa, bb, "a", "b", 8, th="", names={"A": "", "B": "", "C": ""}, rad=60))
hh = 6 / (math.pi * (3 / math.pi) ** 2); al = math.degrees(math.asin(hh / 6)); assert near(sn(al), math.pi / 9)
P = {"B": (0, 0), "C": (6, 0), "A": (6 * cs(al), 6 * sn(al)), "D": (6 + 6 * cs(al), 6 * sn(al))}; P["H"] = (P["A"][0], 0)
keep(draw("p-amc07", "Rhombus ABCD with side 6 and the height h from A to BC; the sides BC and AD become the two circles", "The sides $AD$ and $BC$ become the circles, and $h$ becomes the height of the cylinder.", P, given="ABCDA", key="AH", right="H:AC", lens="AH=h; AB=6; BC=6", at={"H": -90}))
th = 64; P = {"O": O, "A": mul(deg(90 + th / 2), 6), "B": mul(deg(90 - th / 2), 6)}; P["K"] = circum(P["O"], P["A"], P["B"]); P["M"] = mid(P["O"], P["A"]); assert near(dist(P["K"], P["O"]), 3 / cs(th / 2))
keep(draw("p-ahsme73", "The sector OAB and the circle through O, A and B with center K on the bisector of the angle; M is the midpoint of OA", "The center $K$ is on the bisector, and $KM\\perp OA$ at the midpoint of $OA$.", P, given="AOB", circ=[("K", dist(P["K"], O), g)], curves=[(arcp(O, 6, 90 - th / 2, 90 + th / 2), "given")], key="OKM", right="M:KO", lens="OM=3", at={"O": -90, "K": 20, "M": 200}))
P = {"A": (0, 0), "B": (12, 0), "C": (9, 3 * s), "D": (3, 3 * s)}; assert near(dot(sub(P["D"], P["A"]), sub(P["D"], P["B"])), 0)
keep(draw("pp-trap", "Isosceles trapezoid ABCD with AB = 12 and CD = 6; the diagonal BD is perpendicular to AD", "Triangle $ABD$ has the angles $60^\\circ$, $90^\\circ$ and $30^\\circ$.", P, given="ABCDA", key="BD", right="D:AB", ang="A:BD=60°", lens="AD=6; BC=6; CD=6; AB=12"))
P = {"A": (0, 0), "C": (3, 0), "B": (3, 9 / 4), "D": (3, 1)}; assert near(angle_at(P["A"], P["C"], P["D"]) * 2, angle_at(P["A"], P["C"], P["B"]))
keep(draw("pp-bis", "Right triangle ABC with AC = 3; the bisector from A meets BC at D with CD = 1", "The bisector of $\\angle A$ meets $BC$ at $D$.", P, given="ABCA", key="AD", right="C:AB", lens="AC=3; CD=1", ang="A:CD; A:DB", rad=46))
def ground(name, title, cap, top, pts, angs, w=None, extra="", lens="", **k):
    """A height at x = 0 and observers on the ground to the right."""
    P = {"F": (0, 0), "T": (0, top), **{n: (x, 0) for n, x in pts.items()}}
    last = max(pts, key=pts.get)
    return draw(name, title, cap, P, given=f"T-F-{last}", key=" ".join("T" + n for n in pts), right=f"F:T-{last}", ang="; ".join(f"{n}:TF={a}°" for n, a in angs.items()), lens=lens, width=w, at={"F": -90, **{n: -90 for n in pts}}, **{"rad": 52, **k})
keep(ground("c-dep", "A tower FT of height 30 and a car C on the ground; the angle at C is 30 degrees", "The angle of elevation at the car $C$ is $30^\\circ$, too.", 30, {"C": 30 * s}, {"C": 30}, lens="F-T=30"))
keep(draw("ex-umd06", "Pooh P at height H in the tree with foot T and the friends F 200 feet away; the angle at F is 15 degrees", "Pooh is at $P$, his friends are at $F$.", {"F": (0, 0), "T": (200, 0), "P": (200, 200 * tn(15))}, given="FTP", key="FP", right="T:FP", ang="F:TP=15°", lens="FT=200; TP=H", rad=100))
ht = 50 * s
keep(ground("ex-two", "A tower FT; the angle of elevation is 30 degrees at A and 60 degrees at B, 100 m closer", "The two points of observation $A$ and $B$. Triangle $ABT$ is isosceles.", ht, {"B": 50, "A": 150}, {"A": 30, "B": 60}, lens="B-A!=100"))
h2 = 10 * (s + 1)
keep(ground("p-lehigh18", "A building FT; the angle of elevation is 45 degrees at B and 30 degrees at A, 20 feet farther away", "The angles $45^\\circ$ at $B$ and $30^\\circ$ at $A$.", h2, {"B": h2, "A": h2 * s}, {"B": 45, "A": 30}, lens="B-A!=20")); assert near(h2 * s - h2, 20)
keep(ground("pp-cliff", "A cliff FT of height 60 and two buoys at B and A with the angles 45 and 30 degrees", "The buoys $B$ and $A$ and the cliff.", 60, {"B": 60, "A": 60 * s}, {"B": 45, "A": 30}, lens="F-T=60"))
d_ = 20 * s; P = {"P": (0, 20), "~g": (0, 0), "C": (d_, 40), "R": (d_, -40), "E": (d_, 20), "~w": (d_, 0), "~x": (-8, 0), "~y": (d_ + 10, 0)}; assert near(tn(30), 20 / d_) and near(tn(60), 60 / d_)
keep(draw("pp-cloud", "The observer P 20 m above the lake, the cloud C above and its reflection R as far below the surface; the angles at P are 30 and 60 degrees", "The cloud $C$, its reflection $R$ and the observer $P$. The surface of the lake is the lower dashed line.", P, given="C-R P-~g", key="PC PR", aux="~x-~y PE", ang="P:EC=30°; P:RE=60°", lens="P-~g=20", hide="~g ~w ~x ~y", at={"P": 150, "E": 0}, rad=44))
ha = 90 - 9.75 * 30; P = {"O": O, "~h": mul(deg(ha), .55), "~m": mul(deg(180), .8)}; assert near(180 - (ha % 360), 22.5)
keep(draw("r-amc25", "A clock at a quarter to ten; the minute hand points to 9, the hour hand is three quarters of the way from 9 to 10", "At $9{:}45$ the hour hand is $22.5^\\circ$ past the $9$.", P, circ=[(O, 1.12, g)], given="O-~h", key="O-~m", hide="~h ~m", names={"O": ""}, text=[(mul(deg(90 - 30 * i), .97), str(i or 12)) for i in range(12)], ang="O:~h-~m"))
tt = 2 + s; P = {"A": (0, tt), "B": (-1, 0), "C": (1, 0), "D": (0, 0)}
keep(draw("r-iso", "Isosceles triangle ABC with the base 2 and the apex angle 30 degrees; the altitude AD makes two right triangles with the angle 15 degrees", "The altitude divides the angle into $15^\\circ$ and $15^\\circ$.", P, given="ABCA", key="AD", right="D:AC", lens="BD=1; DC=1", ang="A:BD; A:DC", at={"D": -90}, rad=60))
P = {f"~{i}": deg(75 + 30 * i) for i in range(12)}; P |= {"O": O, "M": mul(deg(90), cs(15)), "A": deg(105), "B": deg(75)}
keep(draw("r-dodec", "A regular 12-gon with center O; triangle OAB for one side AB with the angle 30 degrees at O and the midpoint M of AB", "One side $AB$ and the triangle $OAB$ with $30^\\circ$ at $O$.", {k: P[k] for k in P if k not in ("~0", "~1")}, given="-".join(["B", "A"] + [f"~{i}" for i in range(2, 12)] + ["B"]), key="AOB", aux="OM", ang="O:AB", names={f"~{i}": "" for i in range(2, 12)}, hide=" ".join(f"~{i}" for i in range(2, 12)), lens="OA=1", at={"O": -90, "M": 90}, rad=60))
hb = 5 * (s + 1); P = {"X": (0, 0), "F": (hb, 0), "R": (hb, hb), "T": (hb, hb + 10)}
keep(draw("r-flag", "A building FR with a flagpole RT of 10 m on top; from X the angles of elevation are 45 degrees to R and 60 degrees to T", "The building $FR$ and the pole $RT$ seen from $X$.", P, given="XFT", key="XR XT", right="F:XR", lens="R-T!=10; F-R!=h", ang="X:FR=45°", ang2="X:FT", at={"X": -120, "F": -60, "R": 0}, rad=40))
top = 20 + 20 * s / 3; P = {"A": (0, 0), "P": (0, 20), "F": (20, 0), "E": (20, 20), "T": (20, top)}
keep(draw("r-build", "The first building AP of height 20 and the second building FT; from P the horizontal line meets the second building at E; T is 30 degrees above it, F 45 degrees below", "The view from the top $P$ of the first building.", P, given="PAFT", key="PT PF", aux="PE", ang="P:ET=30°; P:FE=45°", lens="A-P=20; F-E!=20", at={"A": -120, "F": -60, "E": 0}, right="E:PT", rad=44))
P = {"B": (0, 0), "D": (3, 0), "A": (3, 3 * s), "C": (3 + 3 * s, 0)}
keep(draw("r-alt", "Triangle ABC with the altitude AD; AB = 6, the angles at B and C are 60 and 45 degrees", "The altitude $AD$ is in both right triangles.", P, given="ABCA", key="AD", right="D:AC", lens="AB=6; AD+=3√3", ang="B:CA=60°; C:AB=45°", at={"D": -90}))
P = {"A": (0, 0), "B": (10, 0), "C": (10 * cs(15) ** 2, 2.5)}; P["H"] = (P["C"][0], 0); P["M"] = (5, 0); assert near(dist(P["M"], P["C"]), 5)
keep(draw("r-area15", "The right triangle ABC with hypotenuse 10 and the angle 15 degrees at A; the altitude from C has length 5/2", "The altitude to the hypotenuse is $\\frac52$.", P, given="ABCA", key="CH", right="C:AB H:CA", ang="A:BC=15°", lens="AB=10", names={"M": ""}, hide="M", at={"H": -90}, rad=100))
P = {"C": (0, 0), "A": (0, 3), "B": (4, 0)}; P["D"] = foot(P["C"], P["A"], P["B"])
keep(draw("ch-aime94", "Right triangle ABC with the right angle at C and the altitude CD to the hypotenuse; the angle B is in the triangles BDC and BCA", "The angle $B$ is in both right triangles $BDC$ and $BCA$.", P, given="ABCA", key="CD", right="C:AB D:CB", ang="B:AC", rad=36))
P = {"C": (0, 0), "B": (15, 0)}; D = mul(deg(60), 8); P["D"] = D; P["A"] = meet(P["B"], D, O, (0, 1)); P["E"] = meet(O, deg(30), P["B"], D); P["F"] = (4, 0); assert near(dist(P["D"], P["E"]) / dist(P["E"], P["B"]), 8 / 15)
keep(draw("ch-aime12", "Right triangle ABC with the trisectors CD and CE of the right angle; CB = 15, CD = 8 and the perpendicular DF to CB", "The trisectors $CD$ and $CE$, with $CB=15$ and $CD=8$.", P, given="ABCA", key="CD CE", aux="DF", right="F:DB", lens="CD=8; CB=15", ang="C:BE; C:ED; C:DA", at={"F": -90}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
c22 = math.sqrt(24) / 5; P22 = {"P": (0.0, 0.0), "Q": (-100 * c22, 20.0)}; P22["Z"] = add(P22["Q"], (30.0, 150 * c22)); P22["W"] = (30.0, 150 * c22); P22["H"] = (P22["Z"][0], 20.0); P22["F"] = (P22["Q"][0], 0.0)
assert near(dist(P22["Q"], P22["Z"]), 150) and near(dot(sub(P22["Z"], P22["Q"]), sub(P22["P"], P22["Q"])), 0) and near(P22["Z"][1], 20 + 60 * math.sqrt(6))
keep(draw("p-fermat22", "The tilted rectangle with its lowest corner P, the corner Q at height 20 and the corner Z; the angle theta appears at P and at Z", "The same angle $\\theta$ at $P$ and at $Z$.", P22, given="PQZWP FP", key="ZH", aux="QF QH", right="F:QP H:ZQ", ang="P:QF=θ Z:QH=θ", lens="PQ!=100; QZ+=150; QF=20", names={"W": "", "H": "", "F": ""}))
# ---- end of the added practice ----
js = ("// Generated by tools/curriculum/figures/a2_15.py from exact coordinates; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
