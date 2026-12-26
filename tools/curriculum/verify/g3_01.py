"""Independent exact checks for the first G3 chapter. Archive letters include the value printed."""
from sympy import Matrix, Rational as F, sqrt, pi, sin, cos, tan, solve, symbols, simplify, acos
from common import finish

V, L = {}, {}
x,y,z = symbols("x y z", positive=True)
def unique(expr, var=x):
    roots = [t for t in solve(expr,var) if t.is_positive]
    assert len(roots)==1, roots
    return roots[0]
def det(a,b):
    return a[0]*b[1]-a[1]*b[0]
def area(points):
    return abs(sum(det(a,b) for a,b in zip(points,points[1:]+points[:1])))/2
def length2(p):
    return simplify(p.dot(p))

A=Matrix([0,0])
B=Matrix([12,0])
for sign in [1,-1]:
    C=Matrix([5*sign,5*sqrt(3)])
    D=B*C.dot(B)/144
    E=C*B.dot(C)/100
    assert (D-B).dot(D-C)==(E-B).dot(E-C)==0
    assert D.norm()==5 and E.norm()==6
    assert sign*det(B-E,C-E)*det(B-E,D-E)<0
V["open"]="C"
V["c-turn"]=(360-120)//2
assert (22-147)%180==55 and 180-35-72==73
V["p-rotate-lines"]=(-(133-48+90))%180
# Arc AB is 80 degrees. Arc ED is also 80 by the parallel chords.
# E to B on the lower semicircle less arc ED leaves arc DB = 100.
V["p-circle"]=(360-(180-2*40))//2
L["2011-amc-10b-17"]=("C",130)

# Arbitrary affine frame A=(0,1), B=(0,0), C=(1,0). E=(ut,1-u).
V["c-parallel"]="B"
fraction=lambda u: (u*F(2,5))/(1-u+u*F(2,5))
assert fraction(F(1,2))==F(2,7)
V["p-reverse"]=unique(fraction(x)-F(3,8))
assert F(49+25-40,70)==F(17,35)
# Reflection in the x axis. M=((14+19)cos/2,(14-19)sin/2).
u=Matrix([F(3,5),F(4,5)])
v=Matrix([u[0],-u[1]])
assert (u.dot(v))**2<1
V["p-reflect"]=((14*u+19*v)/2-Matrix([14*u[0],0])).norm()
L["1981-ahsme-19"]=("B",F(5,2))
# A=(0,0), C=(3,0), B=(0,240), E=(1/2,120). AE parameter at BC.
t=unique(x/6+x/2-1)
V["p-scale"]=area([Matrix([F(1,2),120]), Matrix([0,240]),Matrix([t/2,120*t])])
L["2019-amc-8-24"]=("B",30)
# Unit square, line DP: y=1-x/2. CQ: y=(1+x)/2.
u=unique(1-x/2-(1+x)/2)
V["p-extend"]=3*(1-u/2)/2
L["1974-ahsme-25"]=("C",F(9,8))

V["c-wrong"]="A"
# Base BC horizontal, area 84 by Heron.
B,C,A=Matrix([0,0]),Matrix([15,0]),Matrix([F(33,5),F(56,5)])
D=A+(B-A)*(C-A).dot(B-A)/169
E=A+(C-A)*(B-A).dot(C-A)/196
V["p-foot"]=simplify((E-D).norm())
# Diameter gives matching right angles, E shared. F midpoint of hypotenuse AC
# in ADC gives angle FDA=A, FDC=90-A, different when A=30.
V["p-diameter"]="A"
V["p-bisect"]="B"
assert 90-30!=30
# Both turns copy AP. Only the clockwise one sends C to B.
clockwise=Matrix([[1,sqrt(3)],[-sqrt(3),1]])/2
assert clockwise*Matrix([1,sqrt(3)])==Matrix([2,0])
assert clockwise.T*Matrix([1,sqrt(3)])!=Matrix([2,0])
assert sqrt(2-2*cos(pi/3))==1
V["c-image"]="A"
# Equilateral base s. Reconstruct P from distances to A and B, then test PC.
s=sqrt(25+12*sqrt(3))
px=(s*s-7)/(2*s)
py=(s*s-16-s*px)/(sqrt(3)*s)
assert simplify(px**2+py**2-9)==0 and min(float(px),float(py))>0
assert float(py)<sqrt(3)*min(float(px),float(s-px))
assert 4**2+7**2+4*7==93 and (4+7)**2==121
# B origin. For DE=x, D=(1-x/sqrt(3),0); F=D+(-sqrt(3)x/2,x/2).
d=1-x/sqrt(3)
V["p-inner"]=simplify(unique(x/2-sqrt(3)*(d-sqrt(3)*x/2))**2)
L["1995-ahsme-19"]=("C",F(1,3))
# Distances of the two opposite vertices to line AE give area ratio BF:FD.
ratio=sin(pi/3)/sin(pi/6)
V["p-diagonal"]=simplify((1+sqrt(3))*ratio/(1+ratio)/2)
L["1978-ahsme-23"]=("C",sqrt(3)/2)
# Intersect AB, AC with the perpendicular bisector in base coordinates.
A=Matrix([F(3,2),3*sqrt(3)/2])
T=Matrix([1,0])
def crease(b):
    p=A+x*(Matrix([b,0])-A)
    t=unique(length2(p-A)-length2(p-T))
    assert t<1
    return p.subs(x,t)
V["p-fold"]=simplify((crease(0)-crease(3)).norm())
L["1991-ahsme-29"]=("B",7*sqrt(21)/20)

assert F(3+5,2)*(4+F(15,4))==31 and F(14*13,28)-5==F(3,2)
# Independent route. Project a moving base point onto both sides.
A,B,C,D=Matrix([5,12]),Matrix([0,0]),Matrix([14,0]),Matrix([x,0])
def projection(b):
    return A+(b-A)*(D-A).dot(b-A)/length2(b-A)
gap=length2(projection(B)-projection(C))
assert simplify(gap-F(56,65)**2*((x-5)**2+144))==0 and 0<5<14
V["p-slide"]=sqrt(gap.subs(x,5))
# Direct center coordinates of the exterior squares, with B on the positive x axis.
cx=F(7**2+15**2-20**2,14)
cy=sqrt(15**2-cx**2)
X=Matrix([7,-7])/2
Y=Matrix([cx-cy,cy+cx])/2
assert (cx,cy)==(-9,12)
V["p-square-centers"]=length2(X-Y)
assert 2*V["p-square-centers"]==(7+cy)**2+cx**2
# Both possible orders of the points. The lengths have to be positive.
paths=set()
for step in (-4,4):
    for pos,u in solve([y**2-x**2-25,(15-y)**2-(13-x-step)**2-49],(x,y)):
        if u.is_real and 0<u<15:
            paths.add((pos,pos+step,u))
assert paths=={(F(15,4),F(31,4),F(25,4))}
V["p-tracks"]=sum(u*(15-u) for _,_,u in paths)
# Over 0 <= HP <= 3, the derivative of the forward sum is strictly negative
# using that t/sqrt(t^2+h^2) increases for t >= 0. Reverse order is >= 17.
assert 3/sqrt(34) < 6/sqrt(85)
V["p-limit"]=Matrix([3,5]).norm()+Matrix([13-3-4,7]).norm()
assert 15<V["p-limit"]<17
# Intersect AH with lines from B, C in directions given by sums of unit vectors.
h=sqrt(49-4)
V["p-altitude"]=simplify(6*(h/9)/(1+F(6,9))-2*(h/7)/(1+F(2,7)))
L["2016-amc-12b-17"]=("D",8*sqrt(5)/15)
# Solve for E from distances. F is the point opposite E about the square center.
a,b=solve([x*x+y*y-144,(x-13)**2+y*y-25],(x,y))[0]
V["p-exterior"]=(2*a-13)**2+(2*b+13)**2
assert sqrt(17)>4 and simplify(25+12*sqrt(3)-4-(3+2*sqrt(3))**2)==0
V["c-locus"]="B"  # inscribed angles on opposite arcs sum to 180
V["c-boundary"]="A"
# Test the constructed intersection, its location and the orientation of the turn.
# AB horizontal, K below. The circle has radius 2 sqrt(3) and center (0,-sqrt(3)).
A,B,K=Matrix([-3,0]),Matrix([3,0]),Matrix([0,-3*sqrt(3)])
O=Matrix([0,-sqrt(3)])
for C in [Matrix([2,5]),Matrix([-4,3]),Matrix([0,2])]:
    ray=C-K
    t=-K[1]/ray[1]
    w=simplify(2*(O-K).dot(ray)/length2(ray))
    assert 0<t<w<1 and abs((K+t*ray)[0])<3
    P=K+w*ray
    Q=A+clockwise*(P-A)
    assert simplify(length2(P-O))==12
    assert simplify(det(ray,Q-K))==0 and 0<simplify((Q-K).dot(ray)/length2(ray))<w
    assert simplify(length2(P-A)-length2(Q-P))==0
    assert simplify(length2(P-B)-length2(Q-K))==0
# At C=120 degrees the second intersection is C itself.
assert length2(Matrix([0,sqrt(3)])-O)==12
# Build external equilateral on AB rather than BC. In a horizontal AB frame,
# C has projection (225+169-196)/26 and perpendicular height 168/13.
V["p-min"]=simplify((F(198,26)-F(13,2))**2+(F(168,13)+13*sqrt(3)/2)**2)
# Vertex C wins iff cos C <= -1/2, i.e. d^2 >= 9+16+12; A wins iff 16 >= 9+d^2+3d.
V["p-threshold"]=sqrt(9+16+12)
assert sqrt(37)<7 and (sqrt(37)-3)/2>1

# An incenter lies r/h = base/perimeter of the way up.
V["r-perimeter"]=54*(1-F(24,54))
L["1982-ahsme-10"]=("A",30)
# A=(0,0), B=(2,0), E=(0,1). Project C onto BE.
B,C,E=Matrix([2,0]),Matrix([2,2]),Matrix([0,1])
T=B+(E-B)*(C-B).dot(E-B)/5
V["r-square"]=area([C,Matrix([0,2]),E,T])
L["1997-ahsme-9"]=("C",F(11,5))
u=sin(pi/12)/cos(pi/12)
V["r-corner"]=simplify((1-u)**2/u)
L["2004-amc-10a-20"]=("D",2)
# Translate one leg so the two legs form a triangle with the base difference.
V["r-extend"]=acos(F(36+64-100,96))*180/pi
V["r-project"]=sum(F(3*5+12*4,5*13).as_numer_denom())
L["1991-ahsme-19"]=("B",128)
# Right triangle with legs 1, t. Orthogonal medians intersect at centroid.
# Squared distances from centroid to B,C sum to 1.
t=unique((4+x*x)/9+(1+x*x)/9-1)
V["r-medians"]=sqrt(1+t*t/4)
L["1982-ahsme-21"]=("E",sqrt(6)/2)
# In the coordinates of the two projections, solve for X on BC directly.
a,b,c=Matrix([0,0]), Matrix([20,0]), Matrix([F(72,5),F(96,5)])
d,e=b*c.dot(b)/length2(b),c*b.dot(c)/length2(c)
assert (d/2-e/2).norm()==6 and (b-c).norm()==20
k=symbols("k",real=True)
w=b+k*(c-b)
root,=solve(length2(w-d)-length2(w-e),k)
assert 0<root<1
V["r-pair"]=area([d,w.subs(k,root),e])
# F=(0,y), B=(1,0) as an affine frame. Fractions of FB at G and E.
t=unique((x/(1+x))/( (1+x)/(2+x) )-F(24,32))
V["r-cross"]=32/(1+t)
L["1963-ahsme-38"]=("E",16)
# Equal diagonals force BD=AC=6. Horizontal component of BD is one.
V["r-trapezoid"]=3*sqrt(36-1)
L["2021-fall-amc-12a-21"]=("C",3*sqrt(35))
V["r-three"]=unique(sum(sqrt(k/x) for k in [4,9,49])-1)
# B=(0,0), F=(x,0), C=(x+1,0), A=(x,sqrt(x)). DC=1, DB=1 gives D_x=(x+1)/2.
t=unique((x+1)**2*(x+1)-4)
V["r-units"]=simplify(sqrt(1+t))
L["1984-ahsme-27"]=("C",2**F(1,3))
# Realize the triangle with AD horizontal, area DEGF=288 and AC sloping left.
# DEGF has area (25-1)*4*h/2, where h is the height of F.
h=unique((25-1)*4*x/2-288)
A,D,T=Matrix([0,0]),Matrix([4,0]),Matrix([-sqrt(169-h*h),h])
E,B,G,C=5*D,7*D,5*T,7*T
assert area([D,E,G,T])==288
N,M=2*E-G,2*T-D
V["r-oblique"]=area([A,T,N,B,C,E,M])
# Similarity: NS/NE = NA/NB.
V["r-altitudes"]=5*sqrt(F(70,8)**2-49)

u=unique(x*(x+7)-30)
v=solve([x*y-(16-u)*(9-u),(16-x)*(16-y)-14],(x,y))
assert len(v)==2 and all(0<a<16 and 0<b<16 for a,b in v)
V["h-products"]=abs(v[0][0]-v[0][1])
L["1982-ahsme-24"]=("A",2*sqrt(22))
# A=(0,0), y downward. P on second circle, AP² = 25+XP².
# AX makes cosine 5/(4sqrt(3)) with downward direction.
c=5/(4*sqrt(3))
ys=5*c+x*sqrt(1-c*c)
roots=solve(25+x*x-8*sqrt(3)*ys+36,x)
valid=[t for t in roots if 0<ys.subs(x,t)<3*sqrt(3)]
assert len(valid)==1
V["h-second"]=valid[0]
# Parameterize the right triangle by altitude h and hypotenuse c.
# ab=hc=21s and c²=s²-42s.
c=sqrt(x*x-42*x)
h=21*x/c
V["h-squares"]=unique(1/c+1/h-1/sqrt(440))
assert V["h-squares"]>84
# D=(0,0), C=(2,0), A=(-1,0), B on unit circle, also radius 2 about C.
u=unique((x-2)**2+1-x*x-4)
V["h-isosceles"]=sqrt(1-u*u)/sqrt(2+2*u)
# With BD=x and AC=2, tan(A/3)=x/AB. Apply the tangent triple angle equation.
q=4-(x+1)**2
v=unique((x+1)*(q-3*x*x)-x*(3*q-x*x))
assert v<1 and q.subs(x,v)>3*v*v
V["h-third"]=v
# P origin, U=(6,0), V=(-11/3,sqrt(455)/3). Chord direction perpendicular to U+V.
U=Matrix([6,0])
W=Matrix([-F(11,3),sqrt(455)/3])
d=Matrix([-(U+W)[1],(U+W)[0]])
assert (U-W).norm()==12 and W.norm()==8
V["h-chords"]=simplify(4*U.dot(d)**2/length2(d))
# CR-20: the phantom point section, in coordinates
def meet_angles(a, b, w=1):  # apex over AB, A=(0,0), B=(w,0), with the angles a, b (degrees)
    ta, tb = tan(pi*a/180), tan(pi*b/180); u=w*tb/(ta+tb); return Matrix([u, u*ta])
P=meet_angles(15,15); assert all(simplify(length2(P-Matrix(q))-1)==0 for q in ([0,1],[1,1]))
V["c-phantom"]="B"
P=meet_angles(75,75,6); V["p-far"]=simplify(sqrt(simplify(length2(P-Matrix([6,6])))))
R=Matrix([10,23+sqrt(23**2-100)]); X=R-Matrix([0,23]); assert all(simplify(length2(X-Matrix(q)))==529 for q in ([0,0],[20,0])) and length2(X-R)==529
A,P=meet_angles(50,50),meet_angles(10,30)
import math
f=lambda z:[float(c) for c in z.evalf(30)]
(ax,ay),(px,py)=f(A),f(P); ang=math.degrees(math.atan2(-ay,-ax)-math.atan2(py-ay,px-ax)); V["p-ten"]=round(abs(ang)); assert abs(abs(ang)-round(abs(ang)))<1e-9

# ---------------- added 2026-12-26: more practice for thin sections ----------------
import cmath as _cm, math as _m
def _dir(p, q): return _m.degrees(_cm.phase(q - p)) % 180
def _far(p, d):   # the second point of the unit circle on the line through p in direction d
    u = _cm.exp(1j * _m.radians(d)); return p - 2 * (p * u.conjugate()).real * u
_XX = _cm.exp(1j * _m.radians(200)); _AA = _far(_XX, 25); _BB = _far(_XX, 140)
_XX, _AA, _BB = [z * _cm.exp(1j * _m.radians(0)) for z in (_XX, _AA, _BB)]
# the shape is fixed by the directions of XA and XB; choose X so that AB has the direction 100
_lo = min(range(0, 3600), key=lambda t: (lambda X: abs(((_dir(_far(X, 25), _far(X, 140)) - 100 + 90) % 180) - 90))(_cm.exp(1j * _m.radians(t / 10))))
_XX = _cm.exp(1j * _m.radians(_lo / 10)); _AA = _far(_XX, 25); _BB = _far(_XX, 140); _YY = _far(_AA, 70)
assert abs(_dir(_AA, _BB) - 100) < 1e-9 and abs(_dir(_XX, _YY) - 110) < 1e-9; V["p-direction"] = 110
_pb = math.sqrt(48); _A = 8 + 0j; _w = complex(-.5, math.sqrt(3) / 2); _B = _pb * _w; _C = 6 * _w * _w
_z = (_A - _B) / (_C - _B); assert abs(abs(math.degrees(math.atan2(_z.imag, _z.real))) - 60) < 1e-9; V["p-columbus14"] = "D"; assert abs(_pb - 4 * math.sqrt(3)) < 1e-12

finish("geometry-3/G3.1",V,L)
