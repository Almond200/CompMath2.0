#!/usr/bin/env python3
"""Independent checks for combinatorics-1/C1.2 (Permutations and Combinations).

Counts are found by listing the outcomes of the statement wherever that is possible; volume1.py compares each value
with the printed choices, the chapter's answer and the live key.

usage: python3 tools/curriculum/verify/c1_02.py
"""
from collections import Counter
from volume1 import *
let, ex, done = chapter("combinatorics-1/C1.2")
P, X, S, C = itertools.permutations, itertools.product, itertools.combinations, math.comb
cnt = lambda it: sum(1 for _ in it)
def words(m): return len(set(P(m))) if len(m) < 9 else math.factorial(len(m)) // math.prod(math.factorial(v) for v in Counter(m).values())
def numbers(m): return len({p for p in P(m) if p[0] != "0"})
def matchings(v, ok=lambda a, b: True):
    if not v: return [[]]
    a = v[0]; return [[(a, b)] + r for b in v[1:] if ok(a, b) for r in matchings([x for x in v[1:] if x != b], ok)]
inc = lambda n: all(a < b for a, b in zip(str(n), str(n)[1:]))
dec = lambda n: all(a > b for a, b in zip(str(n), str(n)[1:]))
diag = lambda n: cnt(e for e in S(R(n), 2) if (e[1] - e[0]) % n not in (1, n - 1))
rects = lambda a, b: cnt(1 for x in S(R(a + 1), 2) for y in S(R(b + 1), 2))

# opening and C1.2.1
assert (cnt(P(R(5), 2)), cnt(S(R(5), 2))) == (20, 10); let("c-open", "C")
ex("ex-12u", cnt(P(R(12), 3))); ex("ex-00l", cnt(P(R(10), 4)))
assert cnt(P("ABCDE", 3)) == 60 and cnt(X("ABCDE", repeat=3)) == 125 and cnt(S("ABCDE", 3)) == 10; let("c-perm", "B")
ex("ex-03a8", cnt(p for p in P("BCDE") if p[0] in "BC")); ex("ex-15a8", cnt(p for p in P(["b1", "b2", "g1", "g2", "g3"]) if p[0][0] == p[4][0] == "b"))
rank = lambda w: sorted(P(sorted(w))).index(tuple(w)) + 1
at = lambda w, k: "".join(sorted(P(w))[k - 1])
ex("ex-02b", rank("USAMO")); assert rank("SPQR") == 19; let("c-dict", "B")
let("a-15m", cnt(P(R(4)))); let("a-23b", cnt(P(R(3)))); let("a-17m", cnt(P(R(6)))); let("a-code", cnt(P(R(26), 3)))
let("a-18c", numbers("2018")); N4 = [int("".join(p)) for p in P("0123") if p[0] != "0"]; let("a-13c", max(N4) - min(N4))
Ev = [int("".join(p)) for p in P("12569") if p[4] in "26"]; let("a-05p", max(Ev) - min(Ev))
near = min((abs(int("".join(p)) - 30000), int("".join(p))) for p in P("23578")); let("a-19f", near[1] // 10 % 10)
let("a-17u", cnt(P(R(6)))); let("a-06b", cnt(p for p in P("MLcd") if p[0] in "ML"))
seat = cnt(p for p in P(["R", "a", "b", "k1", "k2"]) if p[0] in "ab" and p[1][0] != "k"); let("a-09m", seat)
let("a-20b", cnt(p for p in P("ABCDE") if p[0] != "B")); let("a-03cs", sum(int("".join(p)) for p in P("1234")))
let("a-14c", cnt(p for p in P((1, 3, 5, 7, 9)) if p[1] > p[2] and p[1] > p[0] and p[3] > p[2] and p[3] > p[4]))
let("a-90a", int(at("2457", 17))); let("a-06cs", int(at("12345", 55))); let("a-24m", rank("lewis"))
assert at("AEHMS", 86)[-1] == "E"; let("a-86a", "E"); let("a-13s", int(at("1234567", 2013)))

# C1.2.2
ex("ex-16bm", cnt(s for s in S("123456789", 8))); ex("ex-12a8", only(n for n in R(2, 50) if C(n, 2) == 21)); ex("ex-dodec", diag(12)); ex("ex-rect", rects(5, 5))
assert len({tuple(sorted(d)) for d in X(R(6), repeat=2)}) == 21; let("c-div", "D")
assert C(8, 5) == C(8, 3) == 56 != 8 * 7 * 6; let("c-sym", "C")
let("b-21b", C(7, 2)); let("b-19b", C(3, 2)); let("b-17m", C(4, 2)); let("b-04a", cnt(S(R(4), 3))); let("b-16c", 3 * cnt(S(R(5), 2)))
let("b-24p", C(4, 2)); let("b-04cs", 2 * C(4, 2)); let("b-17l", C(12, 2)); let("b-52a", C(12, 2)); let("b-96a", cnt(S(list(X((0, 1), repeat=3)), 2)))
let("b-13u", only(n for n in R(2, 99) if C(n, 2) == 66)); let("b-12u", 2 * C(12, 2)); let("b-14a8", 2 * C(8, 2) + 32)
let("b-05a8", sum(2 if (a < 6) == (b < 6) else 1 for a, b in S(R(12), 2))); let("b-13a", C(only(n for n in R(2, 99) if C(n, 2) == 10), 3))
let("b-13s", cnt(S(R(8), 5))); let("b-08c", next(n for n in R(4, 99) if C(n, 4) >= 12)); let("b-16u", diag(200))
let("b-20cs", next(n for n in R(3, 999) if n * (n - 3) // 2 >= 2020)); let("b-05l", only(n for n in R(3, 99) if diag(n) in (44, 45)))
let("b-05p", cnt(n for n in R(101, 500) if dec(n))); let("b-24s", cnt(n for n in R(10000, 100000) if dec(n))); let("b-03um", cnt(n for n in R(1000, 10000) if dec(n)))
let("b-20a8", cnt(n for n in R(2021, 2400) if inc(n))); let("b-06b", cnt(n for n in R(100, 1000, 2) if inc(n))); let("b-89a", cnt(S(R(25), 2)))
let("b-05b", cnt(S(R(2, 10), 7))); let("b-10l", cnt(n for n in R(401, 5000) if inc(n))); let("b-17bm", rects(4, 4)); let("b-10um", rects(4, 2)); let("b-00h", rects(8, 8))
big = {"A": (98, 263, 35, 199), "B": (16, 206, 157, 240), "C": (181, 247, 92, 363)}     # the drawing of 2011 AMC 8 19
def drawn_h(x0, x1, y): return any(y in (a[2], a[3]) and a[0] <= x0 and x1 <= a[1] for a in big.values())
def drawn_v(y0, y1, x): return any(x in (a[0], a[1]) and a[2] <= y0 and y1 <= a[3] for a in big.values())
xs = sorted({v for a in big.values() for v in a[:2]}); ys = sorted({v for a in big.values() for v in a[2:]})
let("b-11a8", cnt(1 for x0, x1 in S(xs, 2) for y0, y1 in S(ys, 2) if drawn_h(x0, x1, y0) and drawn_h(x0, x1, y1) and drawn_v(y0, y1, x0) and drawn_v(y0, y1, x1)))

# C1.2.3
ex("ex-pepper", words("PEPPER")); ex("ex-05l", numbers("3053354")); ex("ex-17pu", cnt(p for p in P("PUMaC") if p.index("M") < p.index("a") < p.index("C")))
ex("ex-01a", "D"); assert cnt(p for p in P(["s1", "h1", "s2", "h2", "s3", "h3"]) if all(p.index(f"s{i}") < p.index(f"h{i}") for i in (1, 2, 3))) == 720 // 2**3
assert words("AAABB") == 10; let("c-aabc", "A"); assert words("00112") == 30 and numbers("00112") == 18; let("c-lead", "C")
let("c-04a8", numbers("2004")); let("c-25m", cnt(p for p in P("PTO") if p.index("P") > p.index("O"))); let("c-12um", words("BANANA")); let("c-04cs", words("112233"))
let("c-12cs", words("W" * 5 + "DDDLL")); let("c-20b", words("BPGGYYY")); let("c-miss", words("MISSISSIPPI")); let("c-10u", words("UNUSUAL")); let("c-08cs", words("MATHEMATICS"))
assert words("RRNNBBQK") == math.factorial(7); let("c-21um", "C"); assert words("3141592653") == math.factorial(10) // 8; let("c-12ut", "B")
let("c-12a8", cnt(p for p in set(P("2012")) if int("".join(p)) > 1000)); let("c-09b", cnt(p for p in set(P("2233555")) if p == p[::-1]))
let("c-13p", cnt(1 for p, q, r, s, t in P(R(5)) if p < s and q < s and r < t and s < t)); let("c-85a", len({w for w in P("CONTEST") if set(w[:2]) == {"O", "E"}}))
let("c-23bt", words("PPSSJJ")); let("c-14ar", cnt(p for p in P("GPBMJC") if p.index("G") < p.index("P") < p.index("B") and p.index("M") < p.index("J") < p.index("C")))
let("c-15d", cnt(p for p in P(["t", "w", "p", "s1", "h1", "s2", "h2"]) if p.index("s1") < p.index("h1") and p.index("s2") < p.index("h2")))
let("c-25l", cnt(w for w in set(P("CYCLIC")) if (lambda c: c[1] - c[0] == c[2] - c[1])([i for i, x in enumerate(w) if x == "C"])))

# C1.2.4
ex("ex-21bt", cnt(s for s in S(["r1", "r2", "r3", "b1", "b2", "b3"], 3) if len({c[0] for c in s}) == 2))
com = [s for s in S(["j"] * 6 + ["s"] * 5, 4) if s.count("s") >= 2]
assert len(com) == 215 == C(5, 2) * C(6, 2) + C(5, 3) * 6 + C(5, 4) and {C(5, 2) * C(9, 2), C(11, 4) - C(6, 4), C(5, 2) * C(6, 2)} == {360, 315, 150}; let("c-split", "B")
assert cnt(s for s in S(R(14), 5) if not {0, 1} <= set(s)) == 2 * C(12, 4) + C(12, 5) == 1782; ex("ex-05cs", "D")
ex("ex-00p", cnt(s for s in S(R(7), 3) if max(s) > 3)); ex("ex-17a", cnt(e for e in S(R(30), 2) if e[1] >= 20))
prof = [(d, g, i) for d in R(3) for g in "MF" for i in R(2)]
ex("ex-12ai", cnt(s for s in S(prof, 6) if sum(p[1] == "M" for p in s) == 3 and all(sum(p[0] == d for p in s) == 2 for d in R(3))))
sub = lambda u: (s for k in R(len(u) + 1) for s in S(u, k))
let("d-12cs", cnt(s for s in sub(R(1, 8)) if {1, 3, 4} <= set(s))); let("d-17d", cnt(s for s in sub("DUKE") if len(s) % 2)); let("d-09u", cnt(s for s in sub(R(4)) if s))
let("d-91a", cnt(s for s in S(R(1, 10), 3) if sum(s) == 15 and 5 in s)); let("d-09p", cnt(s for s in S(R(1, 10), 5) if sum(s) == 33)); let("d-20u", C(12, 4) * C(8, 3))
dots = [(x, y) for x in R(3) for y in R(2)]; area = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
let("d-05a8", cnt(t for t in S(dots, 3) if area(*t))); let("d-15cs", cnt(s for s in S(R(12), 3) if max(s) > 4)); let("d-96a", cnt(s for s in S((89, 95, 99, 132, 166, 173), 3) if sum(s) % 2 == 0))
sq = list(X(R(3), repeat=2)); let("d-24a8", cnt((a, b) for a in sq for b in sq if max(abs(a[0] - b[0]), abs(a[1] - b[1])) > 1))
let("d-20u5", cnt(1 for a in S(R(4), 3) for b in S(R(4), 2) for r in P(R(13), 2))); let("d-16bm", cnt(1 for a in S(R(10), 3) for b in S(R(10), 3) if len(set(a) & set(b)) <= 1))
let("d-15u", cnt(c for c in set(P("SSPPO")) if c[0] == c[1] and c[2] != c[3])); D4 = R(1000, 10000)
let("d-11a8", cnt(n for n in D4 if len(set(str(n))) == 4 and n % 5 == 0 and max(str(n)) == "5")); let("d-02h", cnt(n for n in D4 if len(set(str(n))) < 4))
let("d-13l", cnt(n for n in R(1, 1200) if len(set(str(n))) == len(str(n)))); let("d-13ch", cnt(s for s in S(R(10), 3) if sum(s) % 3 == 0))
let("d-07h", cnt(s for s in S(R(9), 5) if (0 in s) == (1 in s) and not (2 in s and 3 in s)))

# C1.2.5
assert cnt(1 for s in S(R(7), 3) for c in s) == 105 == 7 * C(6, 2) == 7 * 6 * 5 // 2
ex("ex-18mm", words("AABBC")); ex("ex-26m", len(set(S("RRBBYY", 2))) if len(set(S("RRBBYY", 2))) == 6 else None)
ex("ex-14h", cnt(1 for s in S(R(10), 5) for k in R(1, 5) for l in S(s, k))); ex("ex-04a8", 16 - 1)
def results(k): return len({tuple(sorted(set(r)).index(x) for x in r) for r in X(R(k), repeat=k) if sum(1 for v in Counter(r).values() if v > 1) <= 1})
ex("ex-24b", results(5)); assert cnt(1 for a in S(R(8), 2) for b in S(set(R(8)) - set(a), 2)) == 6 * C(8, 4); let("c-desc", "B")
n, races = 216, 0
while n > 1: races += n // 6; n //= 6
let("e-16a8", races); assert C(4, 2) == 6; let("e-59a", "D"); let("e-chair", cnt(1 for s in S(R(9), 4) for r in P(s, 2)))
let("e-19p", len(set(P("RRRRGGG", 4)))); let("e-09u", len({tuple(sorted(d)) for d in X(R(13), repeat=2)})); let("e-15pu", len(set(P("combo", 3))))
let("e-08cs", len(set(P("MATHEMATICS", 3)))); let("e-99um", len(set(P("BOOKKEEPER", 3))))
let("e-09l", cnt(1 for a, b in S(R(4), 2) for c, d in S(R(5), 2) for u, v in (((a, c), (b, d)), ((a, d), (b, c))) if (u[1] - v[1]) * (u[0] - v[0]) < 0))
assert all(k * C(n, k) == n * C(n - 1, k - 1) for n in R(1, 15) for k in R(1, n + 1))

# C1.2.6
M = lambda n: len(matchings(list(R(2 * n)))); assert [M(n) for n in R(1, 6)] == [1, 3, 15, 105, 945] == [math.factorial(2 * n) // (2**n * math.factorial(n)) for n in R(1, 6)]
assert words("112233") == 90 and 90 * 8 == 720; assert len(matchings(list(R(8)), lambda a, b: (a, b) != (0, 1))) == 90
assert cnt(1 for m in matchings(list(R(6))) for p in m) == 45; let("c-pair", "B")
ex("ex-16u", len({frozenset([frozenset(p[:2]), frozenset(p[2:4]), frozenset(p[4:])]) for p in P(R(7))})); ex("ex-20u", cnt(P(R(4))))
ex("ex-20b17", len(matchings(list(R(10)), lambda a, b: (b - a) in (1, 9, 5)))); let("f-18b", len({p[0] * p[1] + p[2] * p[3] for p in P(R(1, 5))}))
let("f-21b", (75 - (57 - 46)) // 2); let("f-12c", 60 - 12 - 13 - 14); let("f-p8", cnt(s for s in S(R(8), 4) if 0 in s))
let("f-court", len({(frozenset([frozenset(p[:2]), frozenset(p[2:4])]), frozenset([frozenset(p[4:6]), frozenset(p[6:])])) for p in P(R(8))}))
let("f-tog", cnt(m for m in matchings(list(R(10))) if (0, 1) in m)); trip = lambda v: 1 if not v else sum(trip([x for x in v[1:] if x not in s]) for s in S(v[1:], 2)); let("f-3s", trip(list(R(9))))
let("f-22f", cnt(m for m in R(3, 30) if cnt(1 for a in R(1, 16) if a < m - a <= 15) >= 3))
E6 = list(S(R(6), 2)); let("f-10p", cnt(s for s in S(E6, 9) if all(sum(v in e for e in s) == 3 for v in R(6))))

# Review
let("r-51a", only(n for n in R(2, 99) if C(n, 2) == 28)); let("r-17a8", 2 + 3 + 3 - 4 - 3); let("r-06a8", C(6, 2) - 13)
deg = {"P": 1, "Q": 2, "R": 3, "S": 4, "T": 5}; G = list(S("PQRSTW", 2))
let("r-07c", only({sum("W" in e for e in s) for k in R(8, 11) for s in S(G, k) if all(sum(t in e for e in s) == d for t, d in deg.items())}))
ppl = [(c, g) for c in R(13) for g in "MF"]; let("r-90a", cnt(1 for a, b in S(ppl, 2) if a[0] != b[0] and "M" in (a[1], b[1])))
let("r-11am", 18 * 16 // 2 + 18 * 15 // 2 + 18 * 9); let("r-22g", cnt(p for p in P(R(1, 5)) if max(abs(p[0] - p[1]), abs(p[2] - p[3]), abs(p[0] - p[2]), abs(p[1] - p[3])) <= 2))
let("r-o1", cnt(s for s in S(R(11), 5) if 0 in s and sum(x < 4 for x in s) in (2, 3)))
let("r-21h", cnt(p for p in P(["RR", "RB", "BR", "BB"]) if all(a[1] == b[0] for a, b in zip(p, p[1:]))))
assert len(set(S("RRRRRBBBBB", 2))) != C(10, 2) and cnt(s for s in S(R(6), 3) if 0 in s) == 10 != C(6, 3) and C(10, 3) == C(10, 7) and words("NOON") == 6 != 12; let("r-claim", "C")
let("r-05ai", only(n for n in R(6, 200) if C(n, 6) == 6 * C(n, 3))); let("r-20l", cnt(n for n in R(10000, 100000) if len(set(str(n))) == 5 and n % 10 == ds(n // 10)))
let("r-09ar", only({b + r for b in R(1, 60) for r in R(1, 60) if C(b, 2) * r + C(r, 2) * b == 25})); let("r-88ai", sum(C(10, k) for k in R(1, 10)) - C(10, 5))
let("r-09al", cnt(p for p in P(R(1, 8)) if p[0] < p[1] < p[2] > p[3] < p[4] > p[5] > p[6])); let("r-92a", C(10, 2) * C(5, 2))

# Challenge
tot = 0
for L in R(1, 14):
    for a, b in X(R(L + 1), repeat=2):
        if a + b <= L and math.factorial(L) // (math.factorial(a) * math.factorial(b) * math.factorial(L - a - b)) == 12: tot += 12
let("ch-21bm", tot); let("ch-15pa", sum(len(set(P("combo", L))) for L in R(1, 6)))
let("ch-16mm", only(n for n in R(4, 60) if sum(C(n, k) * C(n - k, n - 4) for k in R(5)) == 2016)); let("ch-08a", cnt(p for p in P(R(1, 6)) if p[0] + p[1] < p[3] + p[4]))
blk = lambda no: Counter((w.count("A"), w.count("B"), w.count("C")) for w in map("".join, X([c for c in "ABC" if c != no], repeat=5)))
b1, b2, b3 = blk("A"), blk("B"), blk("C"); n3 = sum(x * y * z for u, x in b1.items() for v, y in b2.items() for w, z in b3.items() if all(u[i] + v[i] + w[i] == 5 for i in R(3)))
assert n3 == sum(C(5, k)**3 for k in R(6)); let("ch-03a", "A")
st = Counter({(0,) * 6: 1})
for _ in R(5):
    nx = Counter()
    for d, c in st.items():
        for t in S(R(6), 3): nx[tuple(v + (i in t) for i, v in enumerate(d))] += c
    st = nx
let("ch-20pa", sum(c for d, c in st.items() if sorted(d) == list(R(6)))); let("ch-13h", cnt(p for p in P(R(1, 9)) if sum(p[::2]) == 18))
mono = lambda s: list(s) == sorted(s) or list(s) == sorted(s, reverse=True)
let("ch-20ai", cnt(p for p in P(R(1, 7)) if any(mono(p[:i] + p[i + 1:]) for i in R(6))))
done()
