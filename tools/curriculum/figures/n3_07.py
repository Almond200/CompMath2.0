#!/usr/bin/env python3
"""Figures for number-theory-3/N3.7 (Pell Equations, Norms and Structured Integer Sequences):
hyper - the right branch of x^2 - 2y^2 = 7 with its solutions for -3 <= y <= 9, ringed by chain:
        (5,-3), (3,1), (13,9) in the chain of 3 + sqrt2 and (3,-1), (5,3) in the chain of 3 - sqrt2;
orbit - the positive solutions of x^2 - 2y^2 = 7 on a logarithmic scale in base 3 + 2sqrt2, one member of
        each chain in each window [eps^k, eps^(k+1)).
Each figure asserts what it shows. Output: js/data/curriculum/number-theory-3/n3.07-figures.js.

usage: python3 tools/curriculum/figures/n3_07.py [--check]
"""
import json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "number-theory-3/N3.7"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/number-theory-3/n3.07-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
R2 = math.sqrt(2); EPS = 3 + 2 * R2
def mul(p): return (3 * p[0] + 4 * p[1], 2 * p[0] + 3 * p[1])       # times 3 + 2sqrt2
def val(p): return p[0] + p[1] * R2

# the two chains, by exact integer arithmetic
A = [(5, -3)]
for _ in range(3): A.append(mul(A[-1]))
B = [(3, -1)]
for _ in range(2): B.append(mul(B[-1]))
assert A == [(5, -3), (3, 1), (13, 9), (75, 53)] and B == [(3, -1), (5, 3), (27, 19)]
assert all(x * x - 2 * y * y == 7 for x, y in A + B)
sols = sorted({(x, y) for y in range(-3, 10) for x in range(1, 30) if x * x - 2 * y * y == 7}, key=lambda p: p[1])
assert sols == [(5, -3), (3, -1), (3, 1), (5, 3), (13, 9)]          # every solution in the strip, in order of y
assert [p in A for p in sols] == [True, False, True, False, True]   # the chains interleave

# ---- hyper ----
br = [(math.sqrt(7 + 2 * y * y), y) for y in [-4 + k * 14.2 / 400 for k in range(401)]]
assert all(abs(x * x - 2 * y * y - 7) < 1e-9 for x, y in br)
f = Fig("hyper", "The right branch of the hyperbola x squared minus 2 y squared equals 7, opening to the right, for y from -4 to 10. Five lattice points on it are marked: (5, -3), (3, -1), (3, 1), (5, 3) and (13, 9). The points (5, -3), (3, 1) and (13, 9) are ringed in the book's colour: one chain, each obtained from the previous one by multiplying by 3 + 2 root 2. The points (3, -1) and (5, 3) are ringed in orange: the second chain. Going up the branch the two chains alternate",
        "The solutions of $x^2-2y^2=7$ with $-3\\le y\\le9$. Orange rings: the chain of $3-\\sqrt2$, with $(3,-1)\\to(5,3)$ under multiplication by $3+2\\sqrt2$. The other rings: the chain of $3+\\sqrt2$, with $(5,-3)\\to(3,1)\\to(13,9)$. The two chains alternate along the branch.",
        (-1.5, 16, -5.2, 11), width=440)
f.arrow((0, 0), (16, 0)); f.arrow((0, -5), (0, 11))
f.curve(br)
for p in sols: f.dot(p, 3.2)
for p in sols: f.circle(p, 0.42, "key" if p in A else "key2")
f.tag((5, -3), "(5, −3)", at=0)
f.tag((3, -1), "(3, −1)", at=200)
f.tag((3, 1), "(3, 1)", at=160)
f.tag((5, 3), "(5, 3)", at=0)
f.tag((13, 9), "(13, 9)", at=-20)
X, Y = f.X((16, -0.9)); f.free(X, Y + 5, "x", size=14, italic=True)
X, Y = f.X((-0.9, 11)); f.free(X, Y + 5, "y", size=14, italic=True)
keep(f)

# ---- orbit: logarithmic positions u = log(alpha) / log(eps) ----
pos = sorted([(math.log(val(p)) / math.log(EPS), p, "key") for p in A] +
             [(math.log(val(p)) / math.log(EPS), p, "key2") for p in B])
for k in range(0, 3):                                                # one member of each chain per window
    inw = [c for u, _, c in pos if k <= u < k + 1]
    assert sorted(inw) == ["key", "key2"], (k, inw)
seeds = [p for u, p, _ in pos if 0 <= u < 1]
assert seeds == [(3, -1), (3, 1)]                                    # 3 - sqrt2 and 3 + sqrt2
f = Fig("orbit", "A horizontal number line on a logarithmic scale, with marks at 1, epsilon, epsilon squared and epsilon cubed, where epsilon is 3 + 2 root 2, about 5.83, equally spaced. The solutions of x squared minus 2 y squared equals 7 are dots on the line: (5, -3) just below 1; (3, -1) and (3, 1) between 1 and epsilon; (5, 3) and (13, 9) between epsilon and epsilon squared; (27, 19) and (75, 53) between epsilon squared and epsilon cubed. Orange rings mark the chain of 3 - root 2 and rings in the book's colour the chain of 3 + root 2: each window between consecutive marks holds one dot of each chain",
        "The positive solutions of $x^2-2y^2=7$, ringed by chain, placed at $\\log_\\varepsilon(x+y\\sqrt2)$ with $\\varepsilon=3+2\\sqrt2$. Multiplying by $\\varepsilon$ moves one window to the right. Each window $\\left[\\varepsilon^k,\\varepsilon^{k+1}\\right)$ holds one member of each chain; the seeds are the two in $[1,\\varepsilon)$.",
        (-0.55, 3.25, -0.55, 0.55), width=520)
f.arrow((-0.45, 0), (3.2, 0))
for k, lab in enumerate(["1", "ε", "ε²", "ε³"]):
    f.seg((k, -0.12), (k, 0.12))
    X, Y = f.X((k, -0.3)); f.free(X, Y + 5, lab, size=14, italic=k > 0)
for i, (u, p, c) in enumerate(pos):
    f.dot((u, 0), 3.2); f.circle((u, 0), 0.05, c)
    X, Y = f.X((u, 0.22 if i % 2 == 0 else 0.4)); f.free(X, Y + 5, f"({p[0]}, {p[1]})".replace("-", "−"), size=12)
keep(f)

js = ("// Generated by tools/curriculum/figures/n3_07.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
