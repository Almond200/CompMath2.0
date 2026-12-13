#!/usr/bin/env python3
"""Figures for combinatorics-2/C2.10 (Expectations, Indicators and Random Processes): the fair walk on 0 to 5 with
its absorption probabilities, the state graph for waiting for HH, and the merged states of the 3 by 3 grid walk. Each figure asserts what it shows.
Output: js/data/curriculum/combinatorics-2/c2.10-figures.js.

usage: python3 tools/curriculum/figures/c2_10.py [--check]
"""
import itertools, json, math, sys
from fractions import Fraction as Fr
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figlib import *  # noqa: F401,F403

KEY = "combinatorics-2/C2.10"
OUT = Path(__file__).resolve().parents[3] / "js/data/curriculum/combinatorics-2/c2.10-figures.js"
FIGS = {}
def keep(f): FIGS[f.name] = f.svg()
R = 0.42   # radius of a state's circle

def node(f, p, text, terminal=False):
    f.circle(p, R)
    if terminal: f.circle(p, R - 0.09)
    size = POINT_SIZE if len(text) == 1 else POINT_SIZE - 4
    x, y = f.X(p); f.free(x, y + size * 0.32, text, size=size)
def edge(f, a, b, bend=0.0):
    u = unit(sub(b, a)); off = mul(perp(u), bend)
    f.arrow(add(add(a, mul(u, R + 0.06)), off), add(sub(b, mul(u, R + 0.06)), off), "key", head=9)
def label(f, p, text, size=15):
    x, y = f.X(p); f.free(x, y + 5, text, size=size)
def arc(f, c, r, a0, a1, n=40):
    pts = [add(c, mul(deg(a0 + (a1 - a0) * k / n), r)) for k in range(n + 1)]
    f.curve(pts, "key")
    f.arrow(pts[-3], pts[-1], "key", head=9)

# --- ruin: the fair walk on 0..5 ---------------------------------------------------------------------------
N = 5
# absorption probabilities by following the walk step by step (exact distribution, many steps)
dist = {2: Fr(1)}; top = {k: None for k in range(N + 1)}
def absorb(start, steps=400):
    d = {start: Fr(1)}; hit = Fr(0)
    for _ in range(steps):
        nd = {}
        for k, p in d.items():
            for j in (k - 1, k + 1):
                if j == N: hit += p / 2
                elif j > 0: nd[j] = nd.get(j, 0) + p / 2
        d = nd
    return hit, sum(d.values())
for k in range(1, N):
    hit, left = absorb(k); assert abs(hit - Fr(k, N)) <= left + Fr(1, 10**12)
probs = ["0", "1/5", "2/5", "3/5", "4/5", "1"]
f = Fig("ruin", "Six circles in a row labeled 0 to 5; the circles 0 and 5 are drawn double. Between each pair of neighboring circles there are two arrows, one each way, and every arrow out of 1, 2, 3 or 4 is labeled one half. Under the circles are the numbers 0, 1/5, 2/5, 3/5, 4/5 and 1",
        "The fair walk on $0$ to $5$. From each inner state it steps up or down with probability $\\frac12$; $0$ and $5$ end the walk. Under each state is the probability $\\frac k5$ of ending at $5$.",
        (-0.7, 10.7, -1.45, 1.0), width=560)
P = [(2.0 * k, 0.0) for k in range(N + 1)]
for k, p in enumerate(P): node(f, p, str(k), terminal=k in (0, N))
for k in range(N):
    if k > 0: edge(f, P[k], P[k + 1], 0.13); label(f, (2 * k + 1.0, 0.33), "½", 14)
    if k + 1 < N: edge(f, P[k + 1], P[k], 0.13); label(f, (2 * k + 1.0, -0.5), "½", 14)
for k, p in enumerate(P): label(f, (p[0], -1.12), probs[k], 14)
keep(f)

# --- hh: waiting for HH ------------------------------------------------------------------------------------
W = "HH"
def st(s): return max(k for k in range(len(W)) if s.endswith(W[:k]))
trans = {}
for n in range(0, 7):
    for s in map("".join, itertools.product("HT", repeat=n)):
        if W in s: continue
        for c in "HT": trans.setdefault((st(s), c), set()).add("end" if W in s + c else st(s + c))
assert trans == {(0, "H"): {1}, (0, "T"): {0}, (1, "H"): {"end"}, (1, "T"): {0}}
P = [(0.0, 0.0), (2.0, 0.0), (4.0, 0.0)]
f = Fig("hh", "Three circles in a row labeled empty set, H and HH; the circle HH is drawn double. An arrow labeled H goes from the empty state to H, and another labeled H from H to HH. A loop labeled T sits on the empty state. A curved arrow labeled T runs below from H back to the empty state",
        "Waiting for $HH$: the state is the longest end of the tosses so far that begins $HH$. Each arrow is one toss, with probability $\\frac12$; a tail always returns to $\\varnothing$.",
        (-0.9, 4.9, -1.45, 1.35), width=380)
for p, t, term in zip(P, ("∅", "H", "HH"), (False, False, True)): node(f, p, t, term)
edge(f, P[0], P[1]); label(f, (1.0, 0.17), "H")
edge(f, P[1], P[2]); label(f, (3.0, 0.17), "H")
arc(f, add(P[0], (0, R + 0.24)), 0.3, -40, 220); label(f, add(P[0], (0, R + 0.78)), "T")
c, r = (1.0, 1.2), math.hypot(0.9, 1.2 + 0.3)
a0 = math.degrees(math.atan2(-0.3 - 1.2, 0.9)); a1 = math.degrees(math.atan2(-0.3 - 1.2, -0.9))
arc(f, c, r, a0, a1)
label(f, (1.0, -0.98), "T")
keep(f)

# --- grid-states (2012 SMT General 18): the 3 by 3 grid merged into the states C, E and the center O -------------
cells = [(i, j) for i in range(3) for j in range(3)]
kind = lambda c: "O" if c == (1, 1) else ("C" if c[0] != 1 and c[1] != 1 else "E")
nbrs = lambda c: [d for d in cells if abs(d[0] - c[0]) + abs(d[1] - c[1]) == 1]
step = {}
for c in cells:
    if kind(c) == "O": continue
    t = {}
    for d in nbrs(c): t[kind(d)] = t.get(kind(d), 0) + Fr(1, len(nbrs(c)))
    assert step.setdefault(kind(c), t) == t      # every square of a kind moves the same way: the merge is exact
assert step == {"C": {"E": Fr(1)}, "E": {"C": Fr(2, 3), "O": Fr(1, 3)}}
mC = Fr(2) / (1 - Fr(2, 3)); mE = mC - 1       # m_C = 1 + m_E and m_E = 1 + (2/3) m_C
assert mC == 6 and mE == 1 + Fr(2, 3) * mC
f = Fig("grid-states", "Left: a 3 by 3 grid whose four corner squares are labeled C, four edge squares E and center square O. Right: three circles C, E and O, with O drawn double. An arrow labeled 1 goes from C to E, an arrow labeled 2/3 from E back to C, and an arrow labeled 1/3 from E to O",
        "By symmetry every corner square behaves alike, and so does every edge square: the walk becomes three states. From a corner both moves lead to an edge square; from an edge square two of the three moves lead to a corner and one to the center $O$, where the walk stops.",
        (-0.3, 10.0, -0.4, 3.3), width=460)
for k in range(4):
    f.seg((k, 0), (k, 3)); f.seg((0, k), (3, k))
for c in cells:
    x, y = f.X((c[0] + 0.5, c[1] + 0.5)); f.free(x, y + 7, kind(c), size=20, italic=True)
D = {"C": (4.9, 1.5), "E": (7.1, 1.5), "O": (9.3, 1.5)}
for t, p in D.items(): node(f, p, t, terminal=(t == "O"))
edge(f, D["C"], D["E"], 0.16); label(f, (6.0, 1.93), "1")
edge(f, D["E"], D["C"], 0.16); label(f, (6.0, 0.86), "2/3")
edge(f, D["E"], D["O"]); label(f, (8.2, 1.77), "1/3")
keep(f)

js = ("// Generated by tools/curriculum/figures/c2_10.py; do not edit by hand.\n"
      "window.MATH_CURRICULUM_FIGURES = window.MATH_CURRICULUM_FIGURES || {};\n"
      f"window.MATH_CURRICULUM_FIGURES[\"{KEY}\"] = {json.dumps(FIGS, ensure_ascii=False, indent=1)};\n")
if "--check" in sys.argv:
    ok = OUT.exists() and OUT.read_text(encoding="utf-8") == js
    print("figures", "up to date" if ok else "STALE"); sys.exit(0 if ok else 1)
OUT.write_text(js, encoding="utf-8"); print(len(FIGS), "figures written")
