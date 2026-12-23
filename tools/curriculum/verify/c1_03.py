#!/usr/bin/env python3
"""Independent checks for combinatorics-1/C1.3 (Restricted Arrangements and Distributions).

Counts are found by listing the outcomes of the statement wherever that is possible; volume1.py compares each value
with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/c1_03.py
"""
from fractions import Fraction as F
from volume1 import *
let, ex, done = chapter("combinatorics-1/C1.3")
P, X, S, C = itertools.permutations, itertools.product, itertools.combinations, math.comb
cnt = lambda it: sum(1 for _ in it)
words = lambda m: set(P(m))
near = lambda w, a, b: abs(w.index(a) - w.index(b)) == 1
apart = lambda s: all(b - a > 1 for a, b in zip(s, s[1:]))
sols = lambda n, k, lo=0, hi=99: cnt(t for t in X(R(lo, min(n, hi) + 1), repeat=k) if sum(t) == n)
sub = lambda u: (s for k in R(len(u) + 1) for s in S(u, k))
ring = lambda n: (("0",) + p for p in P([str(i) for i in R(1, n)]))      # seatings up to rotation
nb = lambda w, i: (w[i - 1], w[(i + 1) % len(w)])

# opening and C1.3.1
assert cnt(w for w in P("ABCD") if near(w, "A", "B")) == 12; assert cnt(w for w in P("ABCDE") if near(w, "A", "B")) == 48; let("c-open", "B")
assert cnt(w for w in P("ABCDEFGH") if max(map(w.index, "ABC")) - min(map(w.index, "ABC")) == 2) == 4320
together = lambda w, g: max(map(w.index, g)) - min(map(w.index, g)) == len(g) - 1
ex("ex-18a8", cnt(w for w in P("ABxyzSTUV") if together(w, "AB") and together(w, "STUV")))
assert cnt(w for w in P("ABCDE") if near(w, "A", "B") and near(w, "B", "C")) == 12; let("c-block", "A"); ex("ex-20a8", cnt(w for w in P("ABST") if not near(w, "S", "T")))
ex("ex-10pu", cnt(w for w in P("abcdeXYZ") if not (near(w, "X", "Y") or near(w, "Y", "Z") or near(w, "X", "Z"))))
assert cnt(w for w in P("ABCDE") if not (near(w, "A", "B") or near(w, "B", "C") or near(w, "A", "C"))) == 12; let("c-gap", "A")
assert all(cnt(s for s in S(R(n), k) if apart(s)) == C(n - k + 1, k) for n in R(1, 11) for k in R(0, n + 1)); ex("ex-20s", cnt(s for s in sub(R(1, 11)) if apart(s)))
let("a-09", max(len(s) for s in sub(R(1, 10)) if apart(s))); let("a-26", cnt(w for w in words("BMMT") if "MM" in "".join(w))); let("a-16", cnt(w for w in words("MILKTEA") if "TEA" in "".join(w)))
let("a-05", cnt(w for w in P("ABCDEFG") if "BAD" in "".join(w))); let("a-12", cnt(w for w in words("BERKELEY") if "EE" not in "".join(w)))
let("a-17", cnt(w for w in X("01", repeat=7) if "11" not in "".join(w))); let("a-18c", cnt(w for w in P("BbSs") if not near(w, "B", "b") and not near(w, "S", "s")))
let("a-19s", cnt(w for w in P("ABCD") if near(w, "A", "B"))); let("a-25", cnt(w for w in words("HHHHHHTTT") if sorted(len(r) for r in "".join(w).split("T") if r) == [1, 2, 3]))
let("a-11", cnt(w for w in P("PUMAC") if not near(w, "U", "A"))); let("a-18u", cnt(w for w in P("ABCD") if not near(w, "A", "B"))); let("a-18v", cnt(w for w in P("ABCDEF") if not near(w, "A", "B")))
let("a-13", cnt(w for w in P("ABCDEFGH") if near(w, "A", "B") and near(w, "C", "D"))); let("a-91", sum((n + 1) // 2 for n in R(10, 30)))
let("a-18a", cnt(1 for s in S(R(6), 3) if apart(s) for _ in P(s))); let("a-22", len({w for w in map("".join, (sum(z, ()) for z in ((("E",) + sum(((c, "E") for c in q), ()),) for q in P("BKPR"))))}))
let("a-20", 2 * 2 * 6 * 120 * 24); let("a-19p", cnt(w for w in words("AAABCCCD") if near(w, "B", "D"))); let("a-01", cnt(w for w in P("RJCBHP") if near(w, "R", "J") and not near(w, "C", "B")))
let("a-13p", cnt(s for s in sub(R(1, 11)) if apart((0,) + s))); let("a-19d", cnt(w for w in words("MSSSSPP")) * C(8, 4)); let("a-21", cnt(s for s in S(R(15), 5) if sum(b - a == 1 for a, b in zip(s, s[1:])) == 2))
assert all(cnt(s for s in S(R(n), k) if all(b - a >= 3 for a, b in zip(s, s[1:]))) == C(n - 2 * (k - 1), k) for n in R(1, 12) for k in R(1, 6) if n >= 2 * (k - 1))

# C1.3.2
six = list(ring(6)); beside = lambda w, a, b: a in nb(w, w.index(b)); assert len(six) == 120
assert (cnt(w for w in six if beside(w, "0", "1")), cnt(w for w in six if not beside(w, "0", "1"))) == (48, 72)
ex("ex-26", cnt(w for w in six if all(any((x in "012") != (w[i] in "012") for x in nb(w, i)) for i in R(6))))
canon = lambda w, flip: min(min(t[i:] + t[:i] for i in R(len(t))) for t in ((w, w[::-1]) if flip else (w,)))
assert len({canon(w, True) for w in P("ABCD")}) == 3; let("c-ring", "C"); assert len({canon(w, False) for w in words("RRBB")}) == 2
ex("ex-20", len({canon(w, True) for w in words("PPPPPPPRR")}))
wives = cnt(p for p in P(R(1, 10, 2)) if all((w - m) % 10 not in (1, 9, 5) for m, w in zip(R(0, 10, 2), p))); assert wives == 2; ex("ex-08", 2 * 120 * wives)
let("b-18", len({"".join(t[i:] + t[:i]) for t in ("DAVE", "EVAD") for i in R(4)}) - 1); let("b-11c", max(len(s) for s in sub(R(9)) if apart(s) and not {0, 8} <= set(s)))
let("b-key", len({canon(w, True) for w in P("ABCDE")}))
let("b-alt", cnt(w for w in ring(8) if all((w[i] in "0123") != (w[i - 1] in "0123") for i in R(8)))); let("b-couples", cnt(w for w in six if beside(w, "0", "1") and beside(w, "2", "3") and beside(w, "4", "5")))
teams = set()
for g in R(5):
    c = [(g + 1 + i) % 5 for i in R(5)]; c = ["J"] + c
    for i in R(6): t = frozenset(c[(i + j) % 6] for j in R(3)); teams.add(frozenset((t, frozenset(c) - t)))
let("b-11", len(teams)); let("b-15", cnt(s for s in sub(R(6)) if all(i in s or (i + 1) % 6 in s for i in R(6))))
N = cnt(c for c in X(R(5), repeat=5) if all(c[i] != c[i - 1] for i in R(5))); assert N == 1020; let("b-22c", 2 * N - 2022)
let("b-22", len({canon(w, True) for w in P(R(1, 7)) if sum(w[i] > max(nb(w, i)) for i in R(6)) == 3})); let("b-25", cnt(w for w in P(R(1, 8)) if all(w[i] * w[i - 1] <= 20 for i in R(7))))
arcs = lambda w: {sum(w[(i + j) % 5] for j in R(k)) for i in R(5) for k in R(1, 6)}
let("b-14", len({canon(w, True) for w in P(R(1, 6)) if not set(R(1, 16)) <= arcs(w)}))

# C1.3.3
assert sols(5, 3) == 21 and sols(4, 3) == 15; assert all(sols(n, k) == C(n + k - 1, k - 1) for n in R(0, 7) for k in R(1, 5)); assert all(sols(n, k, 1) == C(n - 1, k - 1) for n in R(1, 9) for k in R(1, min(n, 4) + 1))
ex("ex-01", sols(4, 3)); assert sols(8, 3) == C(10, 2); let("c-kind", "B"); ex("ex-04", sols(6, 3, 1)); ex("ex-17", sols(20, 5, 2, 12)); ex("ex-14", cnt(1 for a in R(16) for b in R(16 - a) for c in R(16 - a - b) for d in R(16 - a - b - c)))
assert cnt(1 for a in R(7) for b in R(11) if a + b <= 10) == 56; assert sols(10, 4, 1) == C(9, 3); let("c-bars", "D")
dsum = lambda n: sum(map(int, str(n)))
let("c-23m", sols(30, 2)); let("c-09", cnt(n for n in R(5000, 6000) if dsum(n) == 10)); let("c-14", cnt(n for n in R(11, 1000) if dsum(n) == 3)); assert sols(6, 3) == C(8, 2); let("c-05", "A")
let("c-16", sols(6, 4, 1)); let("c-07", C(2009, 2)); let("c-24", cnt(t for t in X(R(5, 16), repeat=3) if sum(t) <= 25)); let("c-16m", cnt(itertools.combinations_with_replacement(R(10), 3)))
let("c-19", cnt(itertools.combinations_with_replacement(R(12), 2))); let("c-18m", cnt(w for w in X("RBG", repeat=6) if all(b in {"R": "RBG", "B": "BG", "G": "G"}[a] for a, b in zip(w, w[1:]))))
let("c-15", sols(12, 8, 1, 5)); let("c-03", sols(6, 3)); let("c-13", sols(14, 4, 1)); let("c-17", cnt(n for n in R(1000, 10000) if list(str(n)) == sorted(str(n))))
let("c-23f", cnt(n for n in R(100, 1000) if 7 <= dsum(n) <= 11) % 100)
assert all(cnt(s for s in S(R(3 * n), n) if all(b - a >= 3 for a, b in zip(s, s[1:]))) == C(n + 2, 2) for n in R(1, 5)); let("c-18", ds(next(n for n in R(1, 9999) if C(n + 2, 2) > 10**6)))
big = "SUN" * 10; dp = [1, 0, 0, 0, 0]
for ch in big:
    for i in (3, 2, 1, 0): dp[i + 1] += dp[i] * ("SUNS"[i] == ch)
let("c-25", dp[4])

# C1.3.4
prime = lambda n: n > 1 and all(n % d for d in R(2, n)); ex("ex-18", cnt(s for s in sub(R(2, 10)) if any(map(prime, s)))); assert cnt(n for n in R(1, 31) if n % 2 and n % 5) == 12
ex("ex-06", cnt(n for n in R(1, 2007) if n % 2 and n % 5)); ex("ex-13p", cnt(m for m in X(R(4), repeat=5) if any(c & 1 for c in m) and any(c & 2 for c in m)))
assert (40 - 10, 40 - 25 - 18 + 10, 25 + 18 - 10, 25 + 18 - 20) == (30, 7, 33, 23); let("c-not", "B"); ex("ex-13b", 100 - (20 + 40 + 30))
ex("ex-18b", cnt(1 for a, b in S(R(9), 2) for c, d in S(R(9), 2) if not (a < 4 < b and c < 4 < d)))
cap = lambda n, m: cnt(1 for a in R(m + 1) for b in R(m + 1) if a + b <= n); assert (cap(12, 5), cap(11, 5), cap(8, 5)) == (36, 36, 33)
ex("ex-19", cnt(a for a in X(R(3), repeat=7) if len(set(a)) == 3)); assert cnt(n for n in R(100, 1000) if "5" in str(n)) == 252; let("c-over", "D")
let("d-23", 68 + 53 - (100 - 6)); let("d-11", cnt(n for n in R(1, 51) if n % 2 and n % 3)); let("d-22", cnt(n for n in R(1, 101) if "6" in str(n))); let("d-01", F(8 * 5 + 9 * 4) - 2 * F(3, 2)); let("d-24", 16 - 4)
let("d-22c", cnt(n for n in R(10001, 100000) if "178" in str(n))); let("d-18", 50 + 40 - 75); let("d-24u", 100 - (70 + 50 - 40)); let("d-17u", 90 - 75); let("d-04", cnt(n for n in R(10, 100) if "7" in str(n)))
let("d-88", 10 * 2 + 3 * 8 - 3 * 2); let("d-11a", max(20, 15)); n7 = cnt(n for n in R(1, 1000) if "7" in str(n)); assert n7 == 271 and 225 < n7 <= 275; let("d-98", "D")
let("d-16", cnt(n for n in R(100, 1000) if (lambda p: p > 0 and p % 3 == 0)(math.prod(map(int, str(n)))))); let("d-15", only(x for x in R(27) if 60 - (62 - x) == F(x, 3) + 4))
let("d-99", 500 + 450 + 350 - 50 - 100); let("d-16a", cnt(w for w in X(R(10), repeat=4) if w[:3] != (9, 1, 1))); let("d-22b", cnt(w for w in words("SUSBUS") if "SUS" in "".join(w)))
let("d-15a", 149 + 119 - (198 - 29)); let("d-11b", F(5, 25) * 100); let("d-13", cnt(s for s in S("EAGHRL", 4) if "E" in s and set(s) & set("AG"))); let("d-07", (2007 + 1001) // 2)
let("d-12", 40 - 30); let("d-09", cnt(n for n in R(1, 2010) if "1" not in str(n))); let("d-06", (26**3 - 25**3) * cnt(w for w in X(R(10), repeat=4) if w.count(4) == 2)); let("d-17", cnt(w for w in X(R(3), repeat=4) if len(set(w)) == 3))
xs = [120 - 2 * b for b in R(101) if 50 - b >= 0 and 70 - b >= 0 and b >= 20]; let("d-10", max(xs) - min(xs)); adj = {0: (1, 3), 1: (0, 2, 4), 2: (1, 5), 3: (0, 4), 4: (1, 3, 5), 5: (2, 4)}
let("d-19", cnt(p for p in P(R(6)) if all(sum(q in p[i + 1:] for q in adj[p[i]]) <= 2 for i in R(6))))
let("d-09f", max(b for k in R(1, 61) for b in R(2 * k + 1) if 3 * k <= 120 and 3 * k + 2 * k - b <= 120)); let("d-17p", 1182 - (1820 + 1651 + 1182 - 2 * 2017))
Sw, Sk = set(R(1, 8)), set(R(5, 11)); assert (len(Sw), len(Sk), len(Sw & Sk)) == (7, 6, 3)

# C1.3.5
assert cnt(w for w in P("ABCDEFGH") if near(w, "A", "B") and not near(w, "C", "D")) == 7200; assert cnt(s for s in S(R(8), 3) if apart(s)) == 20
ex("ex-17a", cnt(w for w in P("ABCDE") if not (near(w, "A", "B") or near(w, "A", "C") or near(w, "D", "E")))); assert len({tuple(sorted(t)) for t in X(R(1, 7), repeat=3) if sum(t) == 6}) == 3; let("c-box", "A")
assert sols(9, 3, 0, 4) == 10 and sols(5, 3, 0, 2) == 3; ex("ex-24", cnt(1 for s in S(R(14), 5) if {0, 1} <= set(s)) * 120)
let("e-09", cnt(1 for _ in X(R(2), repeat=7))); let("e-25", cnt(t for t in X(R(1, 8), repeat=4) if sum(t) == 10 and len(set(t)) < 4))
let("e-21", cnt(w for k in R(1, 6) for w in P("PUMAC", k) if set(w) & set("UA") and all((a in "UA") != (b in "UA") for a, b in zip(w, w[1:]))))
dist = lambda w: all(abs(a - b) > 1 for a, b in zip(w, w[1:])); let("e-15", cnt(w for w in P(R(4)) if dist(w))); let("e-26", cnt(w for w in P(R(4)) if dist(w)))
let("e-chairs", cnt(w for w in P("ABCxyz") if not (near(w, "A", "B") or near(w, "B", "C") or near(w, "A", "C")) and w.index("A") not in (0, 5))); let("e-kids", sols(12, 3, 2, 6))
let("e-11", cnt(w for w in P(R(5)) if dist(w))); cells = list(X(R(3), repeat=2)); let("e-22", cnt(s for s in S(cells, 3) if all(abs(a[0] - b[0]) + abs(a[1] - b[1]) > 1 for a, b in S(s, 2))))
let("e-19", cnt(s for s in sub(R(1, 12)) if not any(x + 2 in s for x in s))); let("e-21g", cnt(r for r in X(R(1, 7), repeat=6) if r.count(6) == 3 and math.prod(r[:3]) == math.prod(r[3:])))
def tile(free):
    if not free: return 1
    x, y = min(free); return sum(tile(free - {(x, y), q}) for q in ((x + 1, y), (x, y + 1)) if q in free)
let("e-07", tile({(x, y) for x in R(5) for y in R(2)}) * 120 * 32)

# Review
let("r-19", 36 - (38 - 28)); let("r-25", 20 - 3 - 8 - 5); let("r-24", 20 + 24 - 36); let("r-o1", cnt(w for w in P("TUVabcde") if w[0] in "TUV" and w[7] in "TUV" and w[1] not in "TUV" and w[6] not in "TUV"))
let("r-00", 63 - 22); let("r-10", 100 - 20 - 25 - 33 - 10); let("r-11", 15 + 24 - (80 - 45)); assert sols(7, 4) == sols(11, 4, 1) == C(10, 3); let("r-claim", "B"); let("r-16", cnt(s for s in S(R(1, 12), 3) if sum(s) % 3 == 0))
let("r-o2", cnt(w for w in ring(8) if sum((w[i] in "0123") != (w[i - 1] in "0123") for i in R(8)) == 2 and not beside(w, "0", "4"))); let("r-98", 64 - cnt(c for c in X(R(4), repeat=3) if c[0] in (1, 2) and c[1] in (1, 2) and c[2] > 0))
let("r-o3", cnt(p for p in P(R(10), 3) if apart(sorted(p)))); assert 5 + C(5, 2) == 15; let("r-05", "B"); let("r-25s", cnt(s for s in sub(R(1, 9)) if 2 * sum(map(prime, s)) > len(s)))
let("r-19a", cnt(d for d in P(R(10), 5) if d[0] > d[1] > d[2] < d[3] < d[4]))

# Challenge
ok = lambda t: 0 < sum(t) < 3; let("ch-16p", cnt(g for g in X(R(2), repeat=9) if all(ok(g[3 * i:3 * i + 3]) and ok(g[i::3]) for i in R(3))))
let("ch-20", cnt(w for w in {"".join(z) for z in P("111222334")} if w.index("1") < w.index("2") < w.index("3") < w.index("4") and "22" not in w))
let("ch-22b", cnt(p for p in P((1, 2, 3, 4, 6, 12)) if math.gcd(*(a * b for a, b in zip(p, (1, 2, 3, 4, 6, 12)))) > 1))
rk = 0
for cols in P(R(5)): rk += 1
let("ch-12", 2 * 5 * 3 * 4 * rk)
let("ch-21", cnt(w for w in P(R(5)) if all((b - a) * (c - b) < 0 for a, b, c in zip(w, w[1:], w[2:])))); let("ch-24", cnt(w for w in P([(s, i) for s in "LR" for i in R(3)]) if all(a[0] == b[0] or a[1] == b[1] for a, b in zip(w, w[1:]))))
let("ch-16", cnt(w for w in P(R(1, 7)) if all(b <= 2 * a for a, b in zip(w, w[1:])))); let("ch-11", F(cnt(w for w in P(R(1, 10)) if all((w[i] + w[i - 1] + w[i - 2]) % 3 == 0 for i in R(9))), 9))
def ap4(t): return any(q[1] - q[0] == q[2] - q[1] == q[3] - q[2] for q in S(t, 4))
let("ch-22", cnt((a, b) for a, b in S(R(6, 30), 2) if not ap4((3, 4, 5, a, b, 30, 40, 50))))
done()
