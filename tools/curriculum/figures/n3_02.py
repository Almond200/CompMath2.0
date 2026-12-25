#!/usr/bin/env python3
"""Figures for number-theory-3/N3.2 (Orders, Power Towers and Periodic Residues): the tail and cycle
of 12^n modulo 320, the three levels of the tower 2^(3^(4^5)) modulo 1000, and the two observers of
2^n modulo 56. Each figure asserts what it shows.
Output: js/data/curriculum/number-theory-3/n3.02-figures.js.

usage: python3 tools/curriculum/figures/n3_02.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.2"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.02-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
def short(a, b, k=0.32):
    """The segment from a to b, pulled back by k at both ends so arrows stop short of the dots."""
    u = unit(sub(b, a)); return add(a, mul(u, k)), sub(b, mul(u, k))

# ---- rho: 12^n mod 320, tail 1, 12, 144 and cycle 128, 256, 192, 64 ----
seq = [pow(12, n, 320) for n in range(12)]
assert seq[:7] == [1, 12, 144, 128, 256, 192, 64] and seq[7] == seq[3]
assert all(seq[n + 4] == seq[n] for n in range(3, 8)) and seq[2] != seq[6]          # onset 3, period 4
f = Fig("rho", "Seven labeled dots. Three dots in a row, labeled 1, 12 and 144, are joined by arrows from left to right; the last arrow enters a loop of four dots labeled 128, 256, 192 and 64, joined by arrows around the loop and back to 128",
        "The powers $12^n$ modulo $320$: a tail of three terms ($n=0,1,2$), then a cycle of four from $12^3\\equiv128$. The onset is $3$ and the period is $4$.",
        (-0.6, 8.4, -2.4, 2.4), width=460)
tail = [(0, 0), (1.7, 0), (3.4, 0)]
c, r = (6.2, 0), 1.45
cyc = [(c[0] - r, 0), (c[0], r), (c[0] + r, 0), (c[0], -r)]
pts = tail + cyc
for i in range(6):
    a, b = short(pts[i], pts[i + 1]); f.arrow(a, b, "given" if i < 2 else "key")
a, b = short(cyc[3], cyc[0]); f.arrow(a, b, "key")
for p in pts: f.dot(p)
offs = [(0, 0.42), (0, 0.42), (0, 0.42), (-0.5, -0.55), (0, 0.42), (0.66, 0.36), (0, -0.62)]
for p, (dx, dy), v in zip(pts, offs, seq[:7]):
    x, y = f.X((p[0] + dx, p[1] + dy)); f.free(x, y + 5, str(v), size=16)
for i, p in enumerate(tail):
    x, y = f.X((p[0], p[1] - 0.55)); f.free(x, y + 5, f"n = {i}", size=13)
keep(f)

# ---- ladder: 2^(3^(4^5)) mod 1000 ----
assert pow(4, 5, 20) == 4 and pow(3, 4, 100) == 81 and pow(2, 81, 1000) == 352
assert pow(3, 4 ** 5, 100) == 81                                                          # 3^(4^5) = 3^4 mod 100
assert pow(2, 3 ** (4 ** 5), 1000) == 352
f = Fig("ladder", "Three boxes stacked vertically. Top: base 2, modulus 1000, onset 3, period 100. Middle: base 3, modulus 100, onset 0, period 20. Bottom: 4 to the 5th modulo 20 equals 4. Dashed arrows on the left point down, labeled exponent mod 100 and exponent mod 20; arrows on the right point up, labeled 3 to the 4th is 81 and 2 to the 81st is 352",
        "Down the left: each level asks for the exponent modulo its period. Up the right: each answer is the exponent of the level above. The size of each exponent is far above the onset.",
        (-0.4, 11.0, -0.6, 6.2), width=480)
rows = [5.2, 2.9, 0.6]
texts = ["base 2, mod 1000:  onset 3, period 100", "base 3, mod 100:  onset 0, period 20", "4⁵ ≡ 4  (mod 20)"]
for y0, t in zip(rows, texts):
    for (p, q) in [((2.0, y0 - 0.45), (8.0, y0 - 0.45)), ((8.0, y0 - 0.45), (8.0, y0 + 0.45)), ((8.0, y0 + 0.45), (2.0, y0 + 0.45)), ((2.0, y0 + 0.45), (2.0, y0 - 0.45))]:
        f.seg(p, q, "given")
    x, y = f.X((5.0, y0)); f.free(x, y + 5, t, size=13)
for i in range(2):
    f.arrow((2.6, rows[i] - 0.5), (2.6, rows[i + 1] + 0.5), "aux")
    f.arrow((7.4, rows[i + 1] + 0.5), (7.4, rows[i] - 0.5), "key")
x, y = f.X((4.3, (rows[0] + rows[1]) / 2)); f.free(x, y + 5, "exponent mod 100?", size=13)
x, y = f.X((4.3, (rows[1] + rows[2]) / 2)); f.free(x, y + 5, "exponent mod 20?", size=13)
x, y = f.X((9.3, (rows[1] + rows[2]) / 2)); f.free(x, y + 5, "3⁴ = 81", size=13)
x, y = f.X((9.3, (rows[0] + rows[1]) / 2)); f.free(x, y + 5, "2⁸¹ ≡ 352", size=13)
keep(f)

# ---- strip: 2^n mod 56 for n = 0..10, the samples n = 1 + 2j and n = 1 + 3j ----
vals = [pow(2, n, 56) for n in range(11)]
assert vals == [1, 2, 4, 8, 16, 32, 8, 16, 32, 8, 16]
y1 = [vals[n] for n in range(1, 11, 2)]; z1 = [vals[n] for n in range(1, 11, 3)]
assert y1 == [2, 8, 32, 16, 8] and z1 == [2, 16, 16, 16]
f = Fig("strip", "A row of eleven values, the residues of 2 to the n modulo 56 for n from 0 to 10: 1, 2, 4, 8, 16, 32, 8, 16, 32, 8, 16. Below, a first row of dots marks the odd n, and a second row marks n equal to 1, 4, 7 and 10; each mark repeats the value above it",
        "First observer ($n=1,3,5,\\dots$): $2,8,32,16,8,\\dots$, onset $1$ and period $3$. Second observer ($n=1,4,7,\\dots$): $2,16,16,\\dots$, onset $1$ and period $1$.",
        (-1.6, 11.0, -3.2, 1.6), width=520)
for n, v in enumerate(vals):
    x, y = f.X((n, 1.0)); f.free(x, y + 4, str(n), size=15)
    x, y = f.X((n, 0.2)); f.free(x, y + 5, str(v), size=15)
x, y = f.X((-1.0, 1.0)); f.free(x, y + 4, "n", size=15, italic=True)
for n in range(1, 11, 2):
    f.seg((n, -0.25), (n, -1.0), "key"); f.dot((n, -1.15))
    x, y = f.X((n + 0.45, -1.15)); f.free(x, y + 5, str(vals[n]), size=15)
for n in range(1, 11, 3):
    f.seg((n, -1.45), (n, -2.2), "key2"); f.dot((n, -2.35))
    x, y = f.X((n + 0.45, -2.35)); f.free(x, y + 5, str(vals[n]), size=15)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
# more figures, 2026-12-25
O = (0.0, 0.0); g = "given"

st = [(5 + 6 * j) % 20 for j in range(10)]; assert len(set(st)) == 10 and (5 + 60) % 20 == 5 and all(x % 2 for x in st)
Z = cyc(["q%d" % i for i in range(20)], [90 - 18 * i for i in range(20)], 3.0)
keep(draw("p-stride", "The exponents 0 to 19 on a circle with steps of 6 starting at 5", "The exponents modulo $20$. Steps of $6$ from $5$ visit the ten odd ones.", Z, key="-".join("q%d" % x for x in st + st[:1]), circ=[(O, 3.0, g)], names={"q%d" % i: str(i) for i in range(20)}))
# ---- end of the figure pass ----
js = ("// Generated by tools/curriculum/figures/n3_02.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
