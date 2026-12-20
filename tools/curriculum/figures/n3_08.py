#!/usr/bin/env python3
"""Figures for number-theory-3/N3.8 (Advanced Digits, Bases and Carry Problems):
columns - the addition abcd + dcba = 11110 set out in columns, with the carries c1..c4 written above the
          columns they enter and the solved values a + d = 10, b + c = 10, c1 = ... = c4 = 1 beneath;
wheel   - the six digits of 142857 around a circle; reading clockwise from the digit marked k gives
          k * 142857 for k = 1..6.
Each figure asserts what it shows. Output: js/data/curriculum/number-theory-3/n3.08-figures.js.

usage: python3 tools/curriculum/figures/n3_08.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.8"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.08-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()

# ---- columns: abcd + dcba = 11110 ----
sols = [(a, b, c, d) for a in range(1, 10) for b in range(10) for c in range(10) for d in range(10)
        if 1000 * a + 100 * b + 10 * c + d + 1000 * d + 100 * c + 10 * b + a == 11110]
assert len(sols) == 81 and all(a + d == 10 and b + c == 10 for a, b, c, d in sols)
def carries(x, y):
    out, c = [], 0
    for j in range(4):
        c = (x // 10 ** j % 10 + y // 10 ** j % 10 + c) // 10; out.append(c)
    return out
assert all(carries(1000 * a + 100 * b + 10 * c + d, 1000 * d + 100 * c + 10 * b + a) == [1, 1, 1, 1]
           for a, b, c, d in sols)                                    # every carry is 1
f = Fig("columns", "A column addition. The top row is the digits a, b, c, d; the second row, after a plus sign, is d, c, b, a; under a rule the total is 1, 1, 1, 1, 0. Above the columns, the carries c4, c3, c2, c1 sit over the ten-thousands, thousands, hundreds and tens columns, each with an arrow from the column on its right. The units and thousands columns, which both hold a and d, are ringed in the book's colour; the tens and hundreds columns, which both hold b and c, in orange",
        "The addition $\\underline a\\,\\underline b\\,\\underline c\\,\\underline d+\\underline d\\,\\underline c\\,\\underline b\\,\\underline a=11110$. Each carry $c_j$ leaves one column and enters the next. The rings pair the columns that hold the same two digits: the outer pair in the book's colour, the inner pair in orange. Every solution has $a+d=b+c=10$ and $c_1=c_2=c_3=c_4=1$.",
        (-0.8, 6.8, -1.4, 2.6), width=400)
G = 1.5                                                              # column spacing
def cx(j): return G * (4 - j)                                        # column j (units j = 0)
top = ["a", "b", "c", "d"]; bot = ["d", "c", "b", "a"]
for i in range(4):
    X, Y = f.X((cx(3 - i), 1.0)); f.free(X, Y + 7, top[i], size=20, italic=True)
    X, Y = f.X((cx(3 - i), 0.2)); f.free(X, Y + 7, bot[i], size=20, italic=True)
X, Y = f.X((cx(4), 0.2)); f.free(X, Y + 7, "+", size=20)
f.seg((cx(4) - 0.5, -0.25), (cx(0) + 0.6, -0.25))
for j, ch in enumerate("01111"):
    X, Y = f.X((cx(j), -0.8)); f.free(X, Y + 7, ch, size=20)
for j in range(1, 5):                                                # carry c_j enters column j
    X, Y = f.X((cx(j), 2.0)); f.free(X, Y + 6, f"c{'₁₂₃₄'[j - 1]}", size=17, italic=True)
    f.arrow((cx(j - 1) - 0.35, 1.75), (cx(j) + 0.4, 2.05), "aux", head=8)
for j, role in ((0, "key"), (3, "key"), (1, "key2"), (2, "key2")):
    f.circle((cx(j), 0.62), 0.66, role)
keep(f)

# ---- wheel: the rotations of 142857 ----
W = "142857"; M = 10 ** 6 - 1
rots = [W[r:] + W[:r] for r in range(6)]
mult = {int(s) * 7 // M: r for r, s in enumerate(rots)}             # k = value / 142857
assert all(int(s) % 142857 == 0 for s in rots) and sorted(mult) == [1, 2, 3, 4, 5, 6]
assert [int(rots[r]) // 142857 for r in range(6)] == [pow(10, r, 7) for r in range(6)]
f = Fig("wheel", "Six digits, 1, 4, 2, 8, 5, 7, placed clockwise around a circle starting at the top. Outside each digit is a small italic number k: 1 by the digit 1, 3 by 4, 2 by 2, 6 by 8, 4 by 5 and 5 by 7. Reading the six digits clockwise starting from the digit marked k gives k times 142857; for example starting at 8 gives 857142, which is 6 times 142857",
        "The digits of $142857$ around a circle. Reading clockwise from the digit marked $k$ gives $k\\cdot142857$: from $1$ it is $142857$, from $2$ it is $285714=2\\cdot142857$, from $8$ it is $857142=6\\cdot142857$. The marks are $10^r\\bmod7$ for the $r$-th rotation.",
        (-2.2, 2.2, -2.2, 2.2), width=300)
f.circle((0, 0), 1.0, "given")
for r in range(6):
    t = math.pi / 2 - r * math.pi / 3
    p = (1.0 * math.cos(t), 1.0 * math.sin(t)); f.dot(p, 3.0)
    X, Y = f.X((0.68 * math.cos(t), 0.68 * math.sin(t))); f.free(X, Y + 7, W[r], size=19)
    X, Y = f.X((1.42 * math.cos(t), 1.42 * math.sin(t))); f.free(X, Y + 6, str(int(rots[r]) // 142857), size=15, italic=True)
arc = [(1.95 * math.cos(math.radians(a)), 1.95 * math.sin(math.radians(a))) for a in range(75, 44, -2)]
f.curve(arc, "key2"); f.arrow(arc[-2], arc[-1], "key2", head=8)          # reading direction: clockwise
keep(f)

js = ("// Generated by tools/curriculum/figures/n3_08.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
