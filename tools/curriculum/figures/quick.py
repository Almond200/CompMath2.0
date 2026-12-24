"""Short notation for a problem's figure, on top of figlib (curriculum/AUTHORING-STANDARD.md §9).

`draw` takes a dictionary of computed points and says which of them are joined, in words of point names:

    P = tri(13, 14, 15)                      # A, B, C from the sides a = BC, b = CA, c = AB
    P["D"] = foot(P["A"], P["B"], P["C"])
    keep(draw("alt", "Triangle ABC with its altitude AD", "The altitude $AD$.", P,
              given="ABCA", key="AD", right="D:AC", lens="BC=13; AD=h"))

A word is a path ("ABCA" is a closed triangle); a point with a longer name takes hyphens ("A-D1"). `D:AC` is the
angle at D between DA and DC; `D:AC*2` has two arcs and `D:AC=60°` a label. A length is upright when it is a
number and italic when it is a variable. Labels go outward from the middle of the drawing unless `at` gives an
angle. The figure takes the smallest width at which every label finds a clear place.
"""
import math, re
from figlib import Fig, W, add, sub, mul, dot, norm, unit, dist, perp, lerp, deg, foot, circle_circle, line_circle, pt, sort_angle  # noqa: F401

def tri(a, b, c):
    """Triangle with BC = a on the x-axis, CA = b, AB = c, and A above."""
    x = (a * a + c * c - b * b) / (2 * a); y2 = c * c - x * x; assert y2 > 0
    return {"A": (x, math.sqrt(y2)), "B": (0.0, 0.0), "C": (float(a), 0.0)}
def mid(a, b): return lerp(a, b, .5)
def meet(a, b, c, d):
    """The point where lines ab and cd meet."""
    u, v = sub(b, a), sub(d, c); den = u[0] * v[1] - u[1] * v[0]; assert abs(den) > 1e-12
    return pt(a, u, ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / den)
def circum(a, b, c): return meet(mid(a, b), add(mid(a, b), perp(sub(b, a))), mid(b, c), add(mid(b, c), perp(sub(c, b))))
def incen(a, b, c):
    p, q, r = dist(b, c), dist(c, a), dist(a, b); s = p + q + r
    return ((p * a[0] + q * b[0] + r * c[0]) / s, (p * a[1] + q * b[1] + r * c[1]) / s)
def excen(a, b, c):
    """The excenter opposite a."""
    p, q, r = -dist(b, c), dist(c, a), dist(a, b); s = p + q + r
    return ((p * a[0] + q * b[0] + r * c[0]) / s, (p * a[1] + q * b[1] + r * c[1]) / s)
def orth(a, b, c): return meet(a, foot(a, b, c), b, foot(b, c, a))
def pdist(p, a, b): return dist(p, foot(p, a, b))
def refl(p, a, b): return sub(mul(foot(p, a, b), 2), p)
def rot(p, c, d):
    """p turned by d degrees about c, counterclockwise."""
    k, s = deg(d); x, y = sub(p, c); return (c[0] + k * x - s * y, c[1] + s * x + k * y)
def ngon(n, r=1.0, start=90.0, c=(0.0, 0.0)): return [add(c, mul(deg(start + 360.0 * k / n), r)) for k in range(n)]
def second(p, a, c):
    """The second point in which line pa meets the circle with center c through a."""
    u = unit(sub(a, p)); f = foot(c, p, a); return sub(mul(f, 2), a)
def tangents(p, c, r):
    """The two points where the tangents from p touch the circle (c, r)."""
    d = dist(p, c); return circle_circle(p, math.sqrt(d * d - r * r), c, r)
def polyarea(q): return abs(sum(q[i][0] * q[(i + 1) % len(q)][1] - q[i][1] * q[(i + 1) % len(q)][0] for i in range(len(q)))) / 2
def near(a, b, tol=1e-6): return abs(a - b) < tol
def angle_at(v, a, b): return math.degrees(math.acos(max(-1, min(1, dot(unit(sub(a, v)), unit(sub(b, v)))))))
def graph(fn, a, b, n=120): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]
def param(fn, a, b, n=160): return [fn(a + (b - a) * i / n) for i in range(n + 1)]
def cube(p, k=.42, d=35):
    """Oblique projection of a point in space: y goes back to the right."""
    x, y, z = p; e = mul(deg(d), k * y); return (x + e[0], z + e[1])

def octant(p, k=.5, h=.38):
    """A point in space seen from the first octant: x comes forward to the left, y goes right, z goes up."""
    x, y, z = p; return (y - k * x, z - h * x)

def _word(w): return w.split("-") if "-" in w else re.findall(r".[′″₀-₉]*", w)
def _items(s): return [x.strip() for x in s.split(";") if x.strip()] if isinstance(s, str) else list(s)
class _Done:
    def __init__(self, name, out): self.name, self._o = name, out
    def svg(self): return self._o

def draw(name, title, caption, P, given="", key="", key2="", aux="", circ=(), right="", ang="", ang2="", lens="", fill="", fill2="",
         ticks="", at=None, hide="", curves=(), box=None, width=None, dots="", axes=None, crop=False, arrows="", tags=(), rad=26, nodot="", names=None, text=()):
    """circ: (center, radius or a point on it, role); curves: (points, role); axes: (x0, x1, y0, y1) draws dashed axes named x and y;
    names: what a point is called in the figure when that is not its key ("" for a dot alone);
    hide: points used only for drawing; nodot: points labelled without a dot; tags: (position, text, angle);
    text: (position, text) or (position, text, size), upright and centered there."""
    at = at or {}; hidden = set(_word(hide)) if hide and " " not in hide else set(hide.split()); nd = set(nodot.split()) if " " in nodot else set(_word(nodot)) if nodot else set()
    g = lambda x: P[x] if isinstance(x, str) else x
    cs = [(g(c), dist(g(c), g(r)) if isinstance(r, (str, tuple)) else r, role) for c, r, role in circ]
    used = {n for s in (given, key, key2, aux, arrows, fill, fill2) for w in s.split() for n in _word(w)} | {c for c, _, _ in circ if isinstance(c, str)} | set(dots.split()) | (set(P) - hidden)
    xs = [P[n][0] for n in used] + [v for c, r, _ in cs for v in (c[0] - r, c[0] + r)] + [p[0] for q, _ in curves for p in q]
    ys = [P[n][1] for n in used] + [v for c, r, _ in cs for v in (c[1] - r, c[1] + r)] + [p[1] for q, _ in curves for p in q]
    if axes: xs += axes[:2]; ys += axes[2:]
    shown = [P[n] for n in P if n not in hidden]
    ctr = (sum(p[0] for p in shown) / len(shown), sum(p[1] for p in shown) / len(shown)) if shown else (0, 0)
    w0, h0 = max(xs) - min(xs), max(ys) - min(ys); err = None
    widths = [width] if width else [w for w in (310, 340, 370, 400, 430, 460)]
    for w in widths:
        s = (w - 88) / max(w0, .72 * h0); m = 32 / s
        bx = box or (min(xs) - m, max(xs) + m, min(ys) - m, max(ys) + m)
        f = Fig(name, title, caption, bx, width=round((bx[1] - bx[0]) * s) if not box else w, pad=12, crop=crop)
        if axes:
            f.seg((axes[0], 0), (axes[1], 0), "aux"); f.seg((0, axes[2]), (0, axes[3]), "aux")
        for s_, fl in ((fill, "ff"), (fill2, "ff2")):
            for wd in s_.split(): f.poly([P[n] for n in _word(wd)], fl)
        for c, r, role in cs: f.circle(c, r, role)
        for q, role in curves: f.curve(q, role)
        for s_, role in ((aux, "aux"), (given, "given"), (key2, "key2"), (key, "key")):
            for wd in s_.split():
                q = _word(wd)
                for a, b in zip(q, q[1:]): f.seg(P[a], P[b], role)
        for wd in arrows.split():
            q = _word(wd); f.arrow(P[q[0]], P[q[1]], "key")
        for wd in right.split():
            v, ab = wd.split(":"); a, b = _word(ab); assert abs(dot(unit(sub(P[a], P[v])), unit(sub(P[b], P[v])))) < 1e-6, (name, wd)
            f.right(P[v], P[a], P[b], 9)
        for s_, role in ((ang, "key"), (ang2, "key2")):
            for it in re.split(r"[;\s]+", s_.strip()):
                if not it: continue
                spec, _, lab = it.partition("="); spec, _, n = spec.partition("*"); v, ab = spec.split(":"); a, b = _word(ab); n = int(n or 1)
                f.angle(P[v], P[a], P[b], n, r=rad, role=role)
                if lab: f.angle_label(P[v], P[a], P[b], lab, r=rad, n=n)
        for wd in ticks.split():
            sg, _, n = wd.partition("*"); a, b = _word(sg); f.ticks(P[a], P[b], int(n or 1))
        for n, p in P.items():
            if n in hidden: continue
            nm = (names or {}).get(n, n.lstrip("~"))
            if not nm: f.dot(p); continue
            if n in nd: f.tag(p, nm, toward=ctr if n not in at else None, at=at.get(n)) if n in at or dist(p, ctr) > 1e-9 else f.tag(p, nm, at=90)
            elif n in at: f.point(p, nm, at=at[n])
            else: f.point(p, nm, toward=ctr)
        for p, t, a in tags: _tag(f, p, t, a)
        for p, t, *z in text: put(f, p, t, *z)
        if axes: f.tag((axes[1], 0), "x", at=-60); f.tag((0, axes[3]), "y", at=180)
        for it in _items(lens):
            sg, _, t = it.partition("="); sd = 1
            if sg[-1] in "+!": sd = -1 if sg[-1] == "!" else 1; auto = False; sg = sg[:-1]
            else: auto = True
            a, b = _word(sg); a, b = P[a], P[b]
            if auto: sd = 1 if dot(perp(sub(b, a)), sub(mid(a, b), ctr)) >= 0 else -1
            f.length(a, b, t, side=sd, italic=bool(re.fullmatch(r"[a-zA-Z][₀-₉′]?", t)))
        try: return _Done(name, f.svg())
        except AssertionError as e: err = e
    raise err

def cyc(names, angs, r=1.0, c=(0.0, 0.0)):
    """Named points of a circle at the given angles in degrees."""
    return {n: add(c, mul(deg(a), r)) for n, a in zip(names, angs)}
def chord(p, a, r, c=(0.0, 0.0)):
    """The two points where the line through p in direction a (degrees) meets the circle (c, r), nearer to p first."""
    t = sorted(line_circle(p, deg(a), c, r), key=abs); return pt(p, deg(a), t[0]), pt(p, deg(a), t[1])
def bisect(fn, lo, hi):
    """A root of fn between lo and hi, where its signs differ."""
    s = fn(lo); assert s * fn(hi) < 0
    for _ in range(200):
        m = (lo + hi) / 2
        if fn(m) * s > 0: lo = m
        else: hi = m
    return (lo + hi) / 2
def pline(p, a, l0, l1): return (pt(p, deg(a), l0), pt(p, deg(a), l1))

def _tag(f, p, text, at):
    """A label by a point: numbers, coordinates and words upright, names italic."""
    f.tag(p, text, at=at)
    if re.fullmatch(r"[\d(),./° −√-]+", text) or re.search(r"[A-Za-z]{3}| cm$", text): f.pending[-1] = (*f.pending[-1][:-1], False)
def put(f, p, text, size=15, italic=False):
    """Upright text centered at a point of the figure."""
    x, y = f.X(p); f.free(x, y + size * .35, text, size, italic=italic)
def _cell(f, p, s, size): put(f, p, s.lstrip("_"), size, italic=s[0] == "_" or bool(re.fullmatch("[a-z]", s)))
def _board(f, ox, oy, w=1, h=1, fill=(), fill2=(), text=None, num=None, dom=(), lines=(), dots=None, tags=None, grid="given", cap="", size=16, numat=(.2, .2)):
    z = lambda p: (p[0] + ox, p[1] + oy)
    for cells, cl in ((fill, "ff"), (fill2, "ff2")):
        for x, y in cells: f.poly([z((x, y)), z((x + 1, y)), z((x + 1, y + 1)), z((x, y + 1))], cl)
    for x, y, a, b in dom: f.poly([z((x + .1, y + .1)), z((x + a - .1, y + .1)), z((x + a - .1, y + b - .1)), z((x + .1, y + b - .1))], "ff")
    if grid:
        for i in range(w + 1): f.seg(z((i, 0)), z((i, h)), "given" if i in (0, w) else grid)
        for j in range(h + 1): f.seg(z((0, j)), z((w, j)), "given" if j in (0, h) else grid)
    for x, y, a, b in dom:
        q = [(x + .1, y + .1), (x + a - .1, y + .1), (x + a - .1, y + b - .1), (x + .1, y + b - .1), (x + .1, y + .1)]; f.curve([z(p) for p in q], "key")
    for q, role in lines:
        for a, b in zip(q, q[1:]): f.seg(z(a), z(b), role)
    for p, n in (dots or {}).items(): f.dot(z(p))
    for (x, y), s in (text or {}).items(): _cell(f, z((x + .5, y + .5)), str(s), size)
    for (x, y), s in (num or {}).items(): put(f, z((x + numat[0], y + numat[1])), str(s), 13)
    for p, n in (dots or {}).items():
        if n: _tag(f, z(p), *n)
    for p, n in (tags or {}).items(): _tag(f, z(p), *n)
    if cap: put(f, z((w / 2, -.45)), cap, 14)
def board(name, title, caption, *bs, k=36, gap=1.0, cols=9, pad=.7):
    """Boards of unit cells side by side (`cols` in a row, `k` pixels a cell). Each is a dict: w, h; fill, fill2: cells
    (column, row) from the lower left, counted from 0; text {cell: text in it, italic for a lowercase letter or after "_"}; num {crossing: number beside it};
    dom: tiles (column, row, width, height); lines: (crossings, role); dots, tags {crossing: (label, angle) or None}; cap: text below."""
    rows = [bs[i:i + cols] for i in range(0, len(bs), cols)]; y = 0; put_ = []; W_ = 0
    for r in rows:
        x = 0; y -= max(b.get("h", 1) for b in r)
        for b in r: put_.append((b, x, y)); x += b.get("w", 1) + gap
        W_ = max(W_, x - gap); y -= gap if not any(b.get("cap") for b in r) else gap + .5
    y += gap; bx = (-pad, W_ + pad, y - pad, pad); f = Fig(name, title, caption, bx, width=round((W_ + 2 * pad) * k) + 24, pad=12)
    for b, x, yy in put_: _board(f, x, yy, **b)
    return _Done(name, f.svg())
def way(p, word):
    """The crossings on a path of steps E, N, W, S from p."""
    q = [p]
    for c in word: q.append(add(q[-1], {"E": (1, 0), "N": (0, 1), "W": (-1, 0), "S": (0, -1)}[c]))
    return q

def plot(name, title, caption, box, *fs, pts=None, sy=None, segs=(), xt=None, yt=None, fill=(), width=None, tags=(), axes=True, names=("x", "y")):
    """Graphs in the plane. box: (x0, x1, y0, y1); fs: (function or points, from, to, role) or (function, role), cut off at the box;
    pts: {(x, y): (label, angle) or None}; segs: (p, q, role); xt, yt: numbers marked on the axes {number: label};
    fill: polygons; sy: vertical scale (default: the box becomes about square; 1 keeps equal scales)."""
    x0, x1, y0, y1 = box; sy = sy or .85 * (x1 - x0) / (y1 - y0); z = lambda p: (p[0], p[1] * sy); err = None
    for w in ([width] if width else (300, 330, 360, 400, 440)):
        s = (w - 60) / (x1 - x0); m = 26 / s
        f = Fig(name, title, caption, (x0 - m, x1 + m, y0 * sy - m, y1 * sy + m), width=w, pad=4)
        for q in fill: f.poly([z(p) for p in q], "ff")
        if axes:
            if y0 <= 0 <= y1: f.seg((x0, 0), (x1, 0), "aux")
            if x0 <= 0 <= x1: f.seg((0, y0 * sy), (0, y1 * sy), "aux")
        for it in fs:
            fn, role = it[0], it[-1]; q = fn if not callable(fn) else graph(fn, *(it[1:3] if len(it) > 2 else (x0, x1)), n=400); run = []
            for p in q + [None]:
                if p is not None and y0 - 1e-9 <= p[1] <= y1 + 1e-9: run.append(z(p))
                else:
                    if len(run) > 1: f.curve(run, role)
                    run = []
        for a, b, role in segs: f.seg(z(a), z(b), role)
        for p in (pts or {}): f.dot(z(p))
        for p, n in (pts or {}).items():
            if n: _tag(f, z(p), *n)
        for p, t, a in tags: _tag(f, z(p), t, a)
        for x, t in (xt or {}).items(): f.seg((x, -4 / s), (x, 4 / s), "given"); _tag(f, (x, -2 / s), t, -90)
        for y, t in (yt or {}).items(): f.seg((-4 / s, y * sy), (4 / s, y * sy), "given"); _tag(f, (-2 / s, y * sy), t, 180)
        if axes and names:
            if y0 <= 0 <= y1: f.tag((x1, 0), names[0], at=-60)
            if x0 <= 0 <= x1: f.tag((0, y1 * sy), names[1], at=180)
        try: return _Done(name, f.svg())
        except AssertionError as e: err = e
    raise err
