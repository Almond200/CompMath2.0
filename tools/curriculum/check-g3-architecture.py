"""Author-side stress tests for the G3 design. No exercise placements or key edits."""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import comb
from pathlib import Path
import json
import re

from sympy import I, Matrix, Rational as F, cos, sin, pi, sqrt, simplify, symbols, factor, solve, floor
from verify.common import live_keys

ROOT = Path(__file__).resolve().parents[2]
CUR = ROOT / "curriculum"


def dependencies():
    """Check the section map, including ranges, independently of the preview shelf."""
    course = (CUR / "G3-ARCHITECTURE.md").read_text()
    books = json.loads((CUR / "data/index.json").read_text())["books"]
    sections = {s["id"]: s["title"] for b in books for ch in b["chapters"] for s in ch["sections"]}
    g3 = next(book for book in books if book["prefix"] == "G3")
    assert [ch["id"] for ch in g3["chapters"]] == [f"G3.{i}" for i in range(1,13)]
    mapped = re.findall(r"^\| \[(G3\.\d+\.\d+)\]", course, re.M)
    assert mapped == [s["id"] for ch in g3["chapters"] for s in ch["sections"]]
    # These sections are extensions or second-pass material in the prerequisite books.
    extensions = {
        "A2.10.7", "A2.10.8", "A2.13.6", "A2.21.6", "A2.21.7",
        "G2.5.6", "G2.8.6", "G2.9.6", "G2.9.7", "G2.10.6", "G2.11.7",
        "G2.11.8", "G2.12.6", "G2.14.6", "G2.14.7", "G3.1.6",
    }
    assert extensions <= sections.keys()
    seen = set()
    for file in sorted((CUR / "books/geometry-3").glob("G3.*.md")):
        rows = re.findall(r"^### (G3\.\d+\.\d+) (.+)\n\n\*\*Builds on\*\* (.+)\.$", file.read_text(), re.M)
        assert rows, file
        for sid, title, req in rows:
            assert sections[sid] == title
            assert f"| [{sid}](books/geometry-3/{file.name}) | {title} | {req} |" in course, sid
            for item in req.split(", "):
                if item == "all earlier core sections":
                    assert sid == "G3.12.4"
                    continue
                start, *end = item.split("–")
                chapter, number = start.rsplit(".", 1)
                last = int(end[0]) if end else int(number)
                assert int(number) <= last
                for k in range(int(number), last + 1):
                    need = f"{chapter}.{k}"
                    assert need in sections, (sid, need)
                    assert need not in extensions, (sid, need)
                    if need.startswith("G3."):
                        assert need in seen, (sid, need)
            seen.add(sid)
    assert seen == set(mapped) and len(mapped) == len(seen)
    print(len(seen), "section prerequisites match, with no forward G3 edges or required second-pass sections")


keys = live_keys()
tested = set()


def check(slug, answer):
    key = keys[slug]
    if isinstance(key, list):
        key, = key
    # Parse only the expected simple exact forms in these specific repository keys.
    assert re.fullmatch(r"(?:sqrt|[0-9()+*/ -])+", key), (slug, key)
    assert simplify(answer - simplify(re.sub(r"(?<=[0-9])sqrt", "*sqrt", key))) == 0, (slug, answer, key)
    assert slug not in tested
    tested.add(slug)
    print(slug, "=", simplify(answer))


def norm2(p):
    return p.dot(p)


def cross(a, b):
    return a[0]*b[1] - a[1]*b[0]


def project(p, a, b):
    v = b-a
    return a + v*(p-a).dot(v)/norm2(v)


def planes():
    # Quarter-turn equality. Normalize the two radius vectors and attain the bound.
    b, c = Matrix([1, 0]), Matrix([-sqrt(2)/2, -sqrt(2)/2])
    j = Matrix([[0, -1], [1, 0]])
    a = b + j*(c-b)
    assert norm2(c) == norm2(b) == 1 and (a-b).dot(c-b) == 0
    assert simplify(norm2(a)-(1+sqrt(2))**2) == 0
    check("2021-hmmt-february-geometry-7", floor(30/(1+sqrt(2))))

    # With B=(0,0), C=(1,0), signed pedal area, for a general noncollinear A.
    x, y, u, v = symbols("x y u v", real=True)
    a, b, c, p = Matrix([u, v]), Matrix([0, 0]), Matrix([1, 0]), Matrix([x, y])
    o = Matrix([F(1, 2), (u*u+v*v-u)/(2*v)])
    d, e, f = project(p,b,c), project(p,c,a), project(p,a,b)
    assert factor(4*norm2(o)*cross(e-d,f-d)-v*(norm2(o)-norm2(p-o))) == 0
    # The same formula must reverse sign outside the circle.
    assert factor(cross(e-d,f-d).subs({u:0,v:1,x:2,y:2})) < 0

    # G3.12: triangles of different sizes. Weighted signed pedal areas differ
    # linearly, but unsigned equality recovers an additional circle.
    def weighted(a,b,c,center):
        d,e,f = project(p,b,c),project(p,c,a),project(p,a,b)
        return factor(4*norm2(center-a)*cross(e-d,f-d)/cross(b-a,c-a))
    small = weighted(Matrix([0,1]),b,c,Matrix([F(1,2),F(1,2)]))
    large = weighted(Matrix([1,2]),Matrix([1,0]),Matrix([3,0]),Matrix([2,1]))
    assert factor(small-large-(3-3*x-y)) == 0
    assert factor(small+large-(-2*x*x-2*y*y+5*x+3*y-3)) == 0
    assert (small+large).subs({x:1,y:F(3,2)})==0 and (small-large).subs({x:1,y:F(3,2)})!=0

    # Incenter lies on the common chord of the incircle and the BC diameter circle.
    s = (177+x)/2
    r2 = (s-x)*(s-80)*(s-97)/s
    roots = solve(factor((x*x-17**2)/4-2*r2), x)
    valid = [w for w in roots if 17 < w < 177 and r2.subs(x,w)>0]
    side, = valid
    check("2016-cmimc-geometry-7", side)

    # A shared power axis through the internal contact C. Its distance to O is 9/7.
    a,b = Matrix([-3,0]),Matrix([4,0])
    o = Matrix([F(9,7),12*sqrt(6)/7])
    assert simplify(norm2(o-a)) == 36 and simplify(norm2(o-b)) == 25
    t = solve(norm2(o-Matrix([0,y]))-81-y**2,y)[0]
    assert abs(t-o[1]) > 9
    check("2021-cmimc-geometry-division-1-5", 2*sqrt(81-o[0]**2))

    # With P on two crossing diagonals the four opposite angles have equal sines.
    check("2017-hmmt-february-geometry-5", 31+12-24)
    # Parallel cevians in the unit right triangle: D,E,F on BC, CA, AB.
    d,e,f = Matrix([F(1,3), F(2,3)]),Matrix([0,-2]),Matrix([F(-1,2),0])
    a,b,c = Matrix([0,0]), Matrix([1,0]), Matrix([0,1])
    assert all(cross(w, Matrix([1,2])) == 0 for w in [d-a,e-b,f-c])
    assert 2*F(-3,2)*F(-1,3) == 1 and cross(d-a,b-a) != 0

    # Inverse-rotated point on the same parabola. Check the full quartic.
    xp,yp = (x+sqrt(3)*y)/2,(y-sqrt(3)*x)/2
    poly = (xp**2-4-yp).subs(y,x*x-4)
    assert simplify(poly-(x*x+sqrt(3)*x-4)*(3*x*x-sqrt(3)*x-10)/4)==0
    roots = solve(x*x+sqrt(3)*x-4,x)+solve(3*x*x-sqrt(3)*x-10,x)
    height, = [simplify(t*t-4) for t in roots if t>0 and t*t<4]
    assert simplify(height-(3-sqrt(57))/2)==0
    check("2025-aime-i-9",3+57+2)
    # One admissible member with no repeated root, y=2tx-t^2, t in [0,1].
    assert solve(x*x-F(1,4),x)==[F(-1,2),F(1,2)]

    # A real coordinate check of the complex midpoint argument.
    a,b,c = Matrix([-2,12]),Matrix([-7,0]),Matrix([7,0])
    p,q = -F(49,148)*a,x*a
    # Equal ordinary angles on opposite orientations require this signed sine sum to vanish.
    angle = cross(p-b,q-b)*(p-c).dot(q-c)+cross(p-c,q-c)*(p-b).dot(q-b)
    k, = [w for w in solve(angle,x) if 0<=w<=1]
    assert q.subs(x,k)==-p
    assert simplify((1-k)*a.norm()-99/sqrt(148))==0
    check("2023-aime-ii-12",99+148)


def circle_count():
    # 36 axes, 84 disjoint triples of pairs of axes. Certify sharpness with rational data.
    circles = [(u,u*u,10**10+u) for u in (2**j for j in range(9))]
    lines = []
    for (x,y,r2),(u,v,s2) in combinations(circles,2):
        d2 = (x-u)**2+(y-v)**2
        assert r2!=s2 and (d2-r2-s2)**2 < 4*r2*s2
        lines.append((2*(x-u),2*(y-v),x*x+y*y-r2-u*u-v*v+s2))
    hits = Counter()
    for (a,b,c),(d,e,f) in combinations(lines,2):
        det = a*e-b*d
        assert det
        hits[Fraction(c*e-b*f,det), Fraction(a*f-c*d,det)] += 1
    assert Counter(hits.values()) == {1:378,3:84}
    assert len(hits) == comb(36,2)-2*comb(9,3)
    check("2016-hmmt-february-geometry-5",len(hits))


def orientations():
    # PUMaC: the same side lengths allow either handedness at the second apex.
    b = Matrix([14,0])
    ct,st = cos(5*pi/12),sin(5*pi/12)
    turn = sqrt(6)*Matrix([[ct,-st],[st,ct]])/2
    bb = turn*b
    def center(a,b,d):
        # All calls use noncollinear triples.
        m = Matrix.vstack((a-d).T, (b-d).T)
        return ((m.inv()*Matrix([norm2(a)-norm2(d), norm2(b)-norm2(d)]))/2).applyfunc(simplify)
    # Fix the positive turn by reflecting the whole picture if necessary.
    # The original and image triangles still have independent choices of side.
    for source, target in product((1,-1), repeat=2):
        c = Matrix([32,source*24])
        cc = turn*Matrix([32,target*24])
        assert norm2(c)==1600 and norm2(c-b)==900
        assert [simplify(norm2(w)) for w in [bb,cc,cc-bb]] == [294,2400,1350]
        w = simplify(cross(c-b,cc-c)/cross(bb-b,cc-c))
        d = (b+w*(bb-b)).applyfunc(simplify)
        assert simplify(cross(d-c,cc-c))==0
        length2 = simplify(norm2(center(b,c,d)-center(bb,cc,d)))
        if source==target:
            assert simplify(length2-(25*(1+sqrt(3))/2)**2)==0
        else:
            # If the distance is (a+b sqrt(c))/d, the nonzero sqrt(3)
            # coefficient in its square forces c=3. The product of that
            # square and its conjugate must then be a rational square.
            expected = 574-551*sqrt(3)/2 if source==1 else 54574+59449*sqrt(3)/2
            assert simplify(length2-expected)==0
            norm = simplify(length2*length2.subs(sqrt(3),-sqrt(3)))
            assert norm == F(407101 if source==1 else 1310735101,4)
            assert sqrt(norm).is_rational is False
    slug = "2023-pumac-division-a-geometry-6"
    assert keys[slug] == keys["2023-pumac-division-b-geometry-8"]
    check(slug,25+25+3+2)

    # CHMMC: certify both reflected correspondences and all interior conditions.
    b,c = I*sqrt(3)/2,1
    d = (3+2*sqrt(3)*I)/7
    p = (3+sqrt(3)*I)/12
    q,r = (3+3*sqrt(3)*I)/12,(3+sqrt(3)*I)/6
    assert simplify(q-d*(1-p.conjugate()))==0
    assert simplify(r-d-(1-d)*p.conjugate())==0
    assert simplify((p-q)/(r-q)-(1-I*sqrt(3))/2)==0
    def orient(u,v,w):
        return simplify(((v-u).conjugate()*(w-u)).expand(complex=True).as_real_imag()[1])
    for z,tri in [(p,[0,b,c]),(q,[0,b,d]),(r,[0,c,d])]:
        assert all(orient(u,v,z)*orient(*tri)>0 for u,v in zip(tri,tri[1:]+tri[:1]))
    assert simplify((p-c)/(b-c)/p).is_positive
    check("2025-chmmc-individual-11",abs(b))


def inversion_and_space():
    # Unit inversion, image strip 1/2 < x < 1. Check contacts after returning.
    last = None
    for n in range(101):
        image = Matrix([F(3,4),F(n,2)])
        den = norm2(image)-F(1,16)
        o, r = image/den, F(1,4)/den
        assert norm2(o-Matrix([1,0]))==(1-r)**2
        assert norm2(o-Matrix([F(1,2),0]))==(F(1,2)+r)**2
        if last:
            assert norm2(o-last[0])==(r+last[1])**2
        last = o,r
    check("2018-mmaths-individual-12",r)
    # Pairwise legal faces can fail to enclose a tetrahedron.
    base = Matrix([[4,2,2],[2,4,2],[2,2,F(121,100)]])
    assert base.det()/12 == F(-37,300)
    # Distinct contacts at three faces each force the four vertices of the offset tetrahedron.
    r = 1/(2+2*sqrt(6))
    assert simplify(1-2*sqrt(6)*r-2*r)==0
    check("2006-hmmt-february-geometry-9",r)
    # Orthogonal midpoint axes, with even sign changes. Equal distances and zero sum.
    u,v,w = sqrt(2),sqrt(194),sqrt(482)
    a,b,c,d = [Matrix(point) for point in [(u,v,w),(u,-v,-w),(-u,v,-w),(-u,-v,w)]]
    assert a+b+c+d==Matrix.zeros(3,1)
    assert [norm2(p-q) for p,q in combinations([a,b,c,d],2)] == [52**2,44**2,28**2,28**2,44**2,52**2]
    m = Matrix.hstack(b-a,c-a,d-a)
    assert (m.T*m).det()==m.det()**2>0 and norm2(a)==678
    check("2017-aime-ii-15",4+678)


def second_pass():
    # Distinct centers, shared axis x=0, no common point on that axis.
    x,y = symbols("x y",real=True)
    powers = [(x-t)**2+y*y-(t*t-1) for t in (2,3,5)]
    assert all(simplify(p.subs(x,0)-(y*y+1)) == 0 for p in powers)
    assert all(factor(p-q).subs(x,1)!=0 for p,q in combinations(powers,2))

    # Generic direct map with center S. The same S supports a second correspondence.
    a,b,s,k = 1+2*I, 3-I, 2+4*I, 2+I
    c,d = s+k*(a-s),s+k*(b-s)
    h = simplify((b-s)/(a-s))
    assert simplify((d-s)/(c-s)-h)==0 and h!=k
    assert simplify((c-k*a)/(1-k)-s)==0
    # Recover a real fixed-point system from each pair of images. Check both ranks.
    for image_a,image_b,ranks in [(a,b,(0,0)), (a+1+I,b+1+I,(0,1)), (c,d,(2,2))]:
        mult = simplify((image_b-image_a)/(b-a))
        re,im = mult.as_real_imag()
        lhs = Matrix([[1-re,im],[-im,1-re]])
        rhs = Matrix(simplify(image_a-mult*a).as_real_imag())
        assert (lhs.rank(),lhs.row_join(rhs).rank())==ranks
    # Reflection in a chord. The formula is an involution fixing both endpoints.
    u,v,z = 1, I, 2+3*I
    def reflect(p):
        return simplify(u+v-u*v*p.conjugate())
    assert all(reflect(p)==p for p in [u,v]) and reflect(reflect(z))==z
    assert simplify((z-reflect(z))/(v-u)).as_real_imag()[0]==0

    # Inverse contact: on y=x^2, the tangents at -1 and 3 intersect at (1,-3).
    assert solve(x*x-2*x-3,x)==[-1,3]
    assert all(t*t == 2*t+3 for t in [-1,3])

    # SMT 2014. Build a witness using B,D,C right at D and the two circles.
    bd,cd = 5*(sqrt(7)+1),5*(sqrt(7)-1)
    assert simplify(bd-cd)==10 and simplify(bd**2+cd**2)==400
    # D=(0,0), B=(bd,0), C=(0,cd), A in the opposite quadrant.
    B,C,D = Matrix([bd,0]),Matrix([0,cd]),Matrix([0,0])
    coords = solve([sqrt(3)*y+bd-x,sqrt(3)*x+cd-y],[x,y])
    A = Matrix([coords[x],coords[y]])
    assert max(A)<0 and (B-A).dot(C-A)>0
    assert simplify((B-A).dot(C-A)**2-3*norm2(B-A)*norm2(C-A)/4)==0
    def second_chord(p,q):
        # Circle through D, A, p. Parameter on line A + t(q-A).
        w = Matrix.vstack(A.T,p.T).inv()*Matrix([norm2(A),norm2(p)])
        return simplify(((w-2*A).dot(q-A))**2/norm2(q-A))
    assert simplify(second_chord(B,C)-bd**2)==simplify(second_chord(C,B)-cd**2)==0
    check("2014-smt-geometry-5",bd*cd)

    # G3.9.7: all eight possible signings. Test realizability before comparing volumes.
    counts = Counter()
    for u,v,w in product([-F(5,2),F(5,2)],repeat=3):
        gram = Matrix([[13,u,v],[u,13,w],[v,w,13]])
        assert gram[:2,:2].det()>0 and gram.det()>0
        for dot in (u,v,w):
            assert {26-2*dot,26+2*dot}=={21,31}
        counts[gram.det()] += 1
    assert counts == {F(3969,2):4,1922:4}
    m,n = sqrt(max(counts)/min(counts)).as_numer_denom()
    check("2023-aime-i-13",m+n)

    # SMT 2013. Midpoints of AB and CD lie on the vertical axis.
    height=sqrt(25-2**2-F(7,2)**2)
    a,b=Matrix([-2,0,0]),Matrix([2,0,0])
    c,d=Matrix([0,F(-7,2),height]),Matrix([0,F(7,2),height])
    assert all(norm2(p-q)==25 for p in (a,b) for q in (c,d))
    ia,ic = (7*b+5*c+5*d)/17,(4*d+5*a+5*b)/14
    def axis_intersection(p,q,dim):
        t=-p[dim]/(q-p)[dim]
        assert 0<t<1
        point=p+t*(q-p)
        assert point[0]==point[1]==0
        return point[2]
    check("2013-smt-geometry-9",axis_intersection(c,ic,1)-axis_intersection(a,ia,0))


def expanded_plan():
    # 2024 HMMT: build an acute triangle and recover its orthic perimeter by projection.
    x = symbols("x", real=True)
    a,b,c = Matrix([x,24]), Matrix([0,0]), Matrix([15,0])
    u,v = b-a,c-a
    d,e,f = project(a,b,c),project(b,c,a),project(c,a,b)
    # Keep the support variable until denominators cancel. These three scaled
    # side lengths are positive for 0 < x < 15.
    scale2 = norm2(u)*norm2(v)
    numerators = [x*norm2(v), (15-x)*norm2(u), 15*u.dot(v)]
    for (i,j),num in zip([(d,f),(d,e),(e,f)], numerators):
        assert factor(norm2(i-j)*scale2-num**2)==0
    assert factor(cross(a-e,f-e)**2*scale2-24**2*u.dot(v)**2*norm2(f-e))==0
    dot = 360*5/sqrt(11)  # cross = 360, cos A = 20/24
    assert 0 < 576-dot < F(225,4)  # two interior roots of x(15-x) = 576-dot
    assert factor(scale2-u.dot(v)**2)==360**2
    perimeter = factor(sum(numerators))/sqrt(dot**2+360**2)
    check("2024-hmmt-february-geometry-7",simplify(perimeter))

    # 2017 PUMaC: division ratios, including the order of the second projections.
    length, = [v for v in solve(12*(35+6*x)-35*(x-3)*(x-4),x) if v>7]
    def first(y):
        odds = 35*y/((35+6*length)*(length-y))
        return length*odds/(1+odds)
    assert first(length-4)==3 and first(length-6)<3<first(length-2)<length
    p,q = (first(length-2)-3).as_numer_denom()
    check("2017-pumac-division-a-geometry-7",p+q)

    # 2017 HMMT: the extrema are witnessed by an equilateral triple and a diameter.
    sites = [Matrix([cos(2*pi*k/3),sin(2*pi*k/3)]) for k in range(3)]
    assert sum(sites,Matrix.zeros(2,1))==Matrix.zeros(2,1)
    assert all(norm2(p)==1 for p in sites)
    low = max((p-q).norm() for p,q in combinations(sites,2))
    high = (sites[0]-(-sites[0])).norm()
    slug = "2017-hmmt-february-geometry-3"
    assert keys[slug]==[f"({low}, {high})"] and slug not in tested
    tested.add(slug)
    print(slug, "=", (low, high))

    # 2024 SMT: use actual edge midpoints of the unit-circumradius antiprism.
    ring = [Matrix([cos(pi*k/6),sin(pi*k/6)]) for k in range(12)]
    def area(vertices):
        return sum(cross(u,v) for u,v in zip(vertices,vertices[1:]+vertices[:1]))/2
    base = area(ring[::2])
    mid = area([(u+v)/2 for u,v in zip(ring,ring[1:]+ring[:1])])
    ratio = simplify((2*base+4*mid)/(6*base))
    # Independent sum of tetrahedra from the center at half-height.
    side_dets = [Matrix([[*ring[(i+j)%12],(-1)**(i+j)*F(1,2)] for j in range(3)]).det()
                 for i in range(12)]
    assert simplify((base/3+sum(map(abs,side_dets))/6)/base-ratio)==0
    check("2024-smt-geometry-9",ratio)

    # 2013 PUMaC: axis chords through the origin and a feasible center.
    powers = [F(k*k,4) for k in (5,6,7)]
    t = min(powers)
    off = [v-t for v in powers]
    r2 = t+sum(off)
    assert all(4*(r2-sum(off)+off[i])==k*k for i,k in enumerate((5,6,7)))
    assert min(off)==0 and sum(off)<r2
    check("2013-pumac-division-a-geometry-8",r2)

    # Projection from the origin between x=1 and x+y=1 sends y to y/(1+y).
    # A simple ratio changes but a ratio of ratios does not.
    values = [F(i) for i in (0,1,2,4)]
    images = [y/(1+y) for y in values]
    def cr(a,b,c,d):
        return (a-c)*(b-d)/((a-d)*(b-c))
    assert cr(*values)==cr(*images) and images[1]/images[2]!=values[1]/values[2]
    # Miquel incidence in a deliberately asymmetric example, with one side extended.
    def circle_eq(u,v,w):
        return Matrix([[*z,1] for z in (u,v,w)]).inv()*Matrix([norm2(z) for z in (u,v,w)])
    a,b,c = Matrix([0,0]),Matrix([7,0]),Matrix([0,5])
    d,e,f = (b+2*c)/3, Matrix([0,3]),Matrix([9,0])
    eqs = [circle_eq(*tri) for tri in [(a,e,f),(b,f,d),(c,d,e)]]
    diff = eqs[0]-eqs[1]
    direction = Matrix([-diff[1],diff[0]])
    other = f+x*direction
    t, = [root for root in solve(norm2(other)-eqs[0].dot(Matrix([*other,1])),x) if root!=0]
    m = other.subs(x,t)
    assert m not in [a,b,c,d,e,f]
    assert all(norm2(m)==eq.dot(Matrix([*m,1])) for eq in eqs)
    # Changing a hypothesis. A finite unit-square vertex has no finite isogonal
    # conjugate in the right triangle with vertices (0,0), (1,0), (0,1).
    w = Matrix([-1,1,1])
    assert sum(w)==1 and sum(F(a,b) for a,b in zip([2,1,1],w))==0
    # Unit inversion fixes the circle of center (5/4,0), radius 3/4 as a set.
    o = Matrix([F(5,4),0])
    p = Matrix([2,0])
    assert norm2(p-o)==norm2(p/norm2(p)-o)==F(9,16) and p!=p/norm2(p)
    # Clip [0,6] x [0,4] by x+y >= b. The radius-2 segment shrinks to (4,2).
    cutoff = 6-2*sqrt(2)
    assert simplify(cutoff+2*sqrt(2)-2)==4
    b = cutoff+1
    radius = simplify((10-b)/(2+sqrt(2)))
    assert 0<radius<2 and simplify((6-radius)+(4-radius)-b-radius*sqrt(2))==0




def pilot_cases():
    # The same divided chord and cevian length with and without a bisector.
    b,c,d = Matrix([0,0]), Matrix([9,0]), Matrix([4,0])
    m = Matrix([F(9,2),-3*sqrt(7)/2])
    for point,answer in [(m,36),(Matrix([4,-4]),32)]:
        a = d + F(5,4)*(d-point)
        assert norm2(a-d)==25 and norm2(d-point)==16
        assert norm2(point-b)==answer
        assert (25*norm2(a-b)==16*norm2(a-c)) == (point==m)
        assert Matrix([[*p,norm2(p),1] for p in (a,b,c,point)]).det()==0

    # Ordered pedal locus, linked circles and two different rotation-scales.
    r2 = symbols("r2", nonnegative=True)
    assert set(solve((16-r2)**2-(64*F(1,8))**2, r2))=={8,24}
    a,b,c = Matrix([0,0]),Matrix([6,0]),Matrix([0,8])
    d,e,f = Matrix([3,4]),Matrix([0,4]),Matrix([2,0])
    m = Matrix([F(32,13),F(48,13)])
    for u,v,w in ((a,e,f),(b,f,d),(c,d,e)):
        assert cross(v-u,w-u)!=0
        assert Matrix([[*p,norm2(p),1] for p in (u,v,w,m)]).det()==0
    a,b,c,d = 1,2*I,3*I,-6
    assert (3*I*a,3*I*b)==(c,d) and (2*I*a,2*I*c)==(b,d)
    z,u,v = symbols("z u v")
    def half_turn(center, point):
        return 2*center-point
    assert half_turn(v,half_turn(u,z))-z == 2*(v-u)

    # Secant polar, reflection of an interior intersection, transverse inversion.
    p,q = F(10),F(5,2)
    assert p*q==25 and (p+5)*(q-5)/((p-5)*(q+5))==-1
    z = F(1,2)
    reflected = 1+I-I*z.conjugate()
    assert reflected==1+I/2 and reflected!=1+I-I/z
    image = Matrix([F(1,2), F(1,4)])
    point = image/norm2(image)
    assert norm2(point)==2*point[0]==4*point[1]==F(16,5)

    # Contact switch. The circumcenter is feasible inside the triangle for t>2.
    t = symbols("t", positive=True)
    h = (t**2-4)/(2*t)
    assert factor((t-h)**2-4-h**2)==0
    assert factor(1-h/t-(t**2+4)/(2*t**2))==0
    assert factor(h.subs(t,t+2)).is_positive
    # Face-valid but impossible. A 2-2 split with two skew edges.
    gram = Matrix(3,3,lambda i,j: 1 if i==j else -F(3,4))
    assert gram.det()==-F(49,32) and sum(gram)==-F(3,2)
    u,v,w = Matrix([4,0,0]), Matrix([3*sqrt(3),3,0]), Matrix([0,0,3])
    assert norm2(v)==36 and (u/2).cross(v/2).norm()==3
    assert Matrix.hstack(u,v,w).det()/6==6
    assert 5/sqrt(2)<F(18,5)<1+2*sqrt(2)<4


def revision_checks():
    # G3.3.8. Unknown disk in the first quadrant, both external branches.
    t = symbols("t", positive=True)
    radii = solve(2*(t-4)**2-(t+1)**2, t)
    assert len(radii) == 2 and all(simplify(sqrt(2)*abs(r-4)-r-1) == 0 for r in radii)
    assert [r for r in radii if 2*r <= 10] == [9-5*sqrt(2)]

    # G3.5.6. Closed, simple paths with the same edges but different areas.
    e = [Matrix(p) for p in [(4,0), (0,3), (-2,-1), (-2,1), (0,-3)]]
    assert sum(e, Matrix([0,0])) == Matrix([0,0])
    def double_area(edges):
        return sum(cross(a,b) for a,b in combinations(edges,2))
    assert double_area(e) == 20
    e[2],e[3] = e[3],e[2]
    assert double_area(e) == 28

    # G3.10.6. With t=tan(theta) in [0,1], the long projection controls.
    for a,b,minimum in [(4,1,F(25,2)),(3,2,9)]:
        gap = ((a+b*t)**2-minimum*(1+t*t)).expand()
        assert gap.coeff(t,2)<0
        assert min(gap.subs(t,0),gap.subs(t,1)) == 0

    # 2024 AIME I 9. Both perpendicular rays must hit the hyperbola.
    bd2 = 4/(F(1,20)-t/24)*(1+t)
    assert factor(bd2-480-480*(6*t-5)/(6-5*t)) == 0
    assert (F(1,20)-1/(24*t)).subs(t,F(5,6)) == 0
    check("2024-aime-i-9", bd2.subs(t,F(5,6)))

    # 10. Solve for the tangents and the other intersection independently.
    a,b,c = Matrix([0,0]),Matrix([5,0]),Matrix([F(22,5),12*sqrt(14)/5])
    assert norm2(c)==100 and norm2(b-c)==81
    rows = Matrix.hstack(b,c).T
    o = rows.inv()*Matrix([norm2(b),norm2(c)])/2
    d = Matrix.hstack(b-o,c-o).T.inv()*Matrix([b.dot(b-o),c.dot(c-o)])
    lam = simplify(2*d.dot(o)/norm2(d))
    assert 0<lam<1
    p = lam*d
    assert norm2(p-o)==norm2(o) and norm2(p-c)==4*norm2(p-b)
    check("2024-aime-i-10", sum(sqrt(norm2(p)).as_numer_denom()))

    # 14. Equal opposite pairs. Check all four congruent faces and distances.
    a,b,c,d = [Matrix([4*i,F(5,2)*j,2*i*j]) for i,j in product([1,-1], repeat=2)]
    volume = abs(Matrix.hstack(b-a,c-a,d-a).det())/6
    assert volume == F(160,3) and a+b+c+d==Matrix.zeros(3,1)
    for x,y,z in combinations([a,b,c,d],3):
        assert sorted([norm2(x-y),norm2(y-z),norm2(z-x)])==[41,80,89]
        n = (x-y).cross(z-y)
        r = simplify(abs(n.dot(y))/sqrt(norm2(n)))
        assert r==20*sqrt(21)/63 and norm2(n)==4*36*21
    m,q = (r/sqrt(21)).as_numer_denom()
    check("2024-aime-i-14", m+21+q)

    # 15. Factor at the certified endpoint. All three roots must be positive.
    s = symbols("s")
    f = t**3-s*t**2+27*t-23
    top = F(39,4)
    assert factor(f-(t-2)**2*(t-F(23,4))+(s-top)*t**2)==0
    assert F(23,4)**3>23
    radius2 = (top**2-54)/4
    assert radius2 == (2**2+2**2+F(23,4)**2)/4
    check("2024-aime-i-15", sum(radius2.as_numer_denom()))


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    dependencies()
    planes()
    circle_count()
    orientations()
    inversion_and_space()
    second_pass()
    expanded_plan()
    pilot_cases()
    revision_checks()
    assert len(tested)==24
    print(len(tested),"archive problems checked, including all four PUMaC placements and both division keys")
