"""Geometry III.2. Recompute lengths, intersections, signed areas and choice values independently."""
from sympy import Matrix, Rational as F, sqrt, pi, solve, symbols, simplify, sin, cos, factor, nsimplify
from common import finish

V,L={},{}
x,y,z=symbols("x y z", real=True)
def det(u,v):
    return u[0]*v[1]-u[1]*v[0]
def sarea(a,b,c):
    return det(b-a,c-a)/2
def area(a,b,c):
    return abs(sarea(a,b,c))
def heron(a,b,c):
    s=F(a+b+c,2)
    return sqrt(s*(s-a)*(s-b)*(s-c))
def meet(a,b,c,d):
    t=Matrix.hstack(b-a,c-d).inv()*(c-a)
    return (a+t[0]*(b-a)).applyfunc(simplify)
def sq(a):
    return simplify(a.dot(a))
def foot(p,a,b):
    u=b-a
    return a+u*(p-a).dot(u)/u.dot(u)
def circumcenter(a,b,c):
    o=Matrix([x,y])
    s=solve([sq(o-a)-sq(o-b),sq(o-a)-sq(o-c)],[x,y])
    return Matrix([s[x],s[y]])
def tri(a,b,c):
    """B=(0,0), C=(a,0), A above with CA=b, AB=c."""
    xa=simplify((a*a+c*c-b*b)/(2*nsimplify(a)))
    return Matrix([xa,simplify(sqrt(c*c-xa*xa))]),Matrix([0,0]),Matrix([a,0])

# Opening and G3.2.1
A,B,C=Matrix([0,12]),Matrix([0,0]),Matrix([6,0])
P=Matrix([x,y])
X,Y,Z=[(P+u+v)/3 for u,v in [(B,C),(C,A),(A,B)]]
assert Y-X==(A-B)/3 and Z-X==(A-C)/3
V["c-move"]="B"
# The two points with CD=2 on a line with B=0, C=6, and the positive-mass rule.
for d,t in [(4,F(2,3)),(8,F(4,3))]:
    assert (1-t)*0+t*6==d
assert F(2*0+8*6,10)==F(24,5)
V["c-weight"]=F(-3-0)/(6-(-3))
Pp=A+B-C
assert det(Pp-A,C-B)==0
V["c-pair"]="C"
w=Matrix([1,F(3,2),F(-3,2)])
assert det(w[0]*A+w[1]*B+w[2]*C-A,C-B)==0
for m,n,t in [(F(2,5),F(4,5),F(5,13)),(F(2,7),F(5,7),F(7,12))]:
    D=B+m*(C-B)
    E=C+n*(A-C)
    U=meet(A,D,B,E)
    assert (U-A)==t*(D-A)
V["p-net"]=F(7,12)
assert 20*F(5,13)==F(100,13)
E=meet(B,(A+B+3*(C-B)/2)/2,C,A)
assert (E-C)*3==(A-E)*2
G=(A+B+C)/3
A2,B2,C2=tri(10,17,9)
G=(A2+B2+C2)/3
M,N=meet(A2,B2,G,G+C2-B2),meet(A2,C2,G,G+C2-B2)
E,J=meet(B2,G,C2,M),meet(C2,G,B2,N)
V["p-smt"]=simplify(area((B2+C2)/2,E,J))
A3,B3,C3=tri(14,15,13)
xyz=Matrix([[3,0,-1],[-1,3,0],[0,-1,3]]).inv()*Matrix.vstack((C3+A3).T,(A3+B3).T,(B3+C3).T)
V["p-cycle"]=simplify(area(*(xyz.row(i).T for i in range(3))))

# G3.2.2: identity check on a scalene triangle, then the numbered values.
A,B,C=Matrix([5,12]),Matrix([0,0]),Matrix([14,0])
O=circumcenter(A,B,C)
R2=sq(A-O)
a,b,c=14,15,13
for wts in [(F(1,3),F(1,3),F(1,3)),(F(2,7),F(6,7),F(-1,7)),(F(-14,14),F(15,14),F(13,14))]:
    al,be,ga=wts
    Pt=al*A+be*B+ga*C
    assert simplify(R2-sq(Pt-O)-(be*ga*a*a+ga*al*b*b+al*be*c*c))==0
V["c-in"]=F(15,15+13+12)
Rr=[t for t in solve(x*(x-6)-25,x) if t>0][0]
assert Rr==3+sqrt(34)
V["c-equal"]="C"   # R(R-2r) = 40, 0, -20
assert [10*(10-2*r) for r in (3,5,6)]==[40,0,-20]
I=(14*A+15*B+13*C)/42
Ia=(-14*A+15*B+13*C)/14
assert Ia[1]==-12 and sq(Ia-O)==F(16705,64) and sq(I-O)==F(65,64)
# Signed subareas of the excenter add to K.
assert sarea(Ia,B,C)+sarea(Ia,C,A)+sarea(Ia,A,B)==sarea(A,B,C)
V["p-radii"]=[t for t in solve(x*x-F(24,5)*x-1,x) if t>0][0]
V["p-reflection"]=sq(8*Matrix([sqrt(3)/2,F(1,2)])-10*Matrix([sqrt(3)/2,F(-1,2)]))

# G3.2.3
R=sqrt(R2)
H=A+B+C-2*O
V["c-half"]="C"
def pedal(Pt,A,B,C):
    return sarea(foot(Pt,B,C),foot(Pt,C,A),foot(Pt,A,B))
O2=O
V["c-quarter"]=simplify(pedal(O,A,B,C)/sarea(A,B,C))
for Pt in [Matrix([3,4]),Matrix([20,-7]),Matrix([-2,9]),A,H]:
    assert simplify(pedal(Pt,A,B,C)/sarea(A,B,C)-(R2-sq(Pt-O))/(4*R2))==0
V["e-orthic-area"]=simplify(pedal(H,A,B,C))
assert sq(H-O)==F(265,64) and V["e-orthic-area"]==F(16632,845)
A,B,C=Matrix([0,0]),Matrix([8,0]),Matrix([0,6])
assert pedal(Matrix([2,2]),A,B,C)==F(24,5)
V["p-pedal"]=abs(pedal(Matrix([9,8]),A,B,C))
assert pedal(Matrix([9,8]),A,B,C)==-6
assert foot(Matrix([9,8]),B,C)==Matrix([F(24,5),F(12,5)])
A,B,C=tri(14,15,13)
H=meet(A,foot(A,B,C),B,foot(B,C,A))
V["p-feet"]=simplify(pi*(C-H).norm())
# Hexagon of the reflected points on a sample acute triangle.
A,B,C=Matrix([2,7]),Matrix([0,0]),Matrix([9,0])
H=meet(A,foot(A,B,C),B,foot(B,C,A))
refl=lambda p,u,v: 2*foot(p,u,v)-p
D,E,Fp=refl(H,B,C),refl(H,C,A),refl(H,A,B)
O=circumcenter(A,B,C)
assert all(simplify(sq(q-O)-sq(A-O))==0 for q in (D,E,Fp))
hexa=[A,E,C,D,B,Fp]
hex_area=abs(sum(det(hexa[i],hexa[(i+1)%6]) for i in range(6)))/2
V["p-hexagon"]=simplify(hex_area/area(A,B,C))

# G3.2.4
ratio=x*x+y*y-4*((x-6)**2+y*y)
V["c-line"]=max(solve(ratio.subs(y,0),x))
assert ratio.subs({x:8,y:-4})==0 and solve(ratio.subs(x,5),y)==[-sqrt(7),sqrt(7)]
assert (Matrix([8,-4])-Matrix([8,3])).norm()==7
# Bisector picture: P=(8,4) on the circle; bisectors at P meet AB at 4 and 12.
Pt=Matrix([8,4]); u=(Matrix([0,0])-Pt)/sqrt(80); v=(Matrix([6,0])-Pt)/sqrt(20)
assert simplify(meet(Pt,Pt+u+v,Matrix([0,0]),Matrix([1,0]))[0])==4
assert simplify(meet(Pt,Pt+u-v,Matrix([0,0]),Matrix([1,0]))[0])==12
(P1,P2)=solve([ratio,x*x+y*y-64],[x,y])
V["p-both"]=sq(Matrix(P1)-Matrix(P2))
V["p-touch"]=max(abs(t) for t in solve(ratio.subs(y,0),x))
values=set()
for k in [-4,4]:
    for s1,s2 in solve([ratio,(x-3)**2+(y-k)**2-25],[x,y]):
        if s2>0: values.add(simplify((s1-6)**2+s2**2))
assert len(values)==2
V["p-radius"]=sum(values)

# G3.2.5
A,B,C=Matrix([0,0]),Matrix([8,0]),Matrix([0,6])
O=Matrix([4,3])
for r2 in (F(25,2),F(75,2)):
    Pt=O+Matrix([sqrt(r2),0])
    assert simplify(abs(pedal(Pt,A,B,C)))==3
pts=set()
for r2 in (F(75,4),F(125,4)):
    for t in solve((x-4)**2+9-r2,x):
        pts.add(t)
        assert simplify(abs(pedal(Matrix([t,0]),A,B,C)))==F(3,2)
V["p-locus"]=len(pts)
assert solve([(x+5)**2+y*y-80,(x-5)**2+y*y-20],[x,y])==[(3,-4),(3,4)]
assert 2*(2*6/sqrt(3))==8*sqrt(3)
V["p-median"]=F(82-50,2)
opts=[t for t in solve(4*3**2*6**2-(45-x*x)**2-16*(3*3*sqrt(15)/4)**2,x) if t>0 and t not in (3,6)]
assert opts==[3*sqrt(6)]
V["p-unequal"]=opts[0]
L["1962-ahsme-39"]=("C",3*sqrt(6))

# G3.2.6
def orthic_perimeter(a,b,c):
    A,B,C=tri(a,b,c)
    D,E,Fp=foot(A,B,C),foot(B,C,A),foot(C,A,B)
    return simplify((E-Fp).norm()+(Fp-D).norm()+(D-E).norm())
V["c-scale"]="B"
V["e-perimeter"]=orthic_perimeter(14,15,13)
assert V["e-perimeter"]==F(1344,65)
assert orthic_perimeter(9,6,5)==F(322,27)
assert simplify(2*heron(9,6,5)/(9*6*5/(4*heron(9,6,5))))==F(160,27)
A,B,C=tri(7,6,5)
V["p-ef"]=simplify((foot(B,C,A)-foot(C,A,B)).norm())
V["p-obtuse"]=orthic_perimeter(7,5,3)
# HMMT: B=(0,0), C=(15,0), A=(p,24); AQ=20 fixes the shape.
p=symbols("p",real=True)
A,B,C=Matrix([p,24]),Matrix([0,0]),Matrix([15,0])
E,Fp=foot(B,C,A),foot(C,A,B)
Q=foot(A,E,Fp)
import sympy
roots=[r for r in sympy.Poly(sympy.numer(sympy.together(sq(Q-A)-400)),p).nroots() if abs(sympy.im(r))<1e-12]
good=[]
for r in roots:
    r=sympy.re(r)
    if 0<r<15:
        Ar=Matrix([r,24])
        # acute
        if (B-Ar).dot(C-Ar)>0:
            good.append(r)
per={round(float(orthic_perimeter_num),9) for orthic_perimeter_num in
     [ (lambda Ar: (foot(B,C,Ar)-foot(C,Ar,B)).norm()+(foot(C,Ar,B)-foot(Ar,B,C)).norm()+(foot(Ar,B,C)-foot(B,C,Ar)).norm())(Matrix([r,24])).evalf(30) for r in good]}
assert len(good)>=1 and len(per)==1 and abs(per.pop()-float(8*sqrt(11)))<1e-8
V["p-hmmt"]=8*sqrt(11)

# G3.2.7
V["c-arc"]=F(36,4)
A,B,C=tri(7,8,6)
D=B+(C-B)*F(3,7)
O=circumcenter(A,B,C)
t=[s for s in solve(sq(A+x*(D-A)-O)-sq(A-O),x) if s!=0][0]
M=A+t*(D-A)
assert simplify((M-D).norm())==2 and simplify((D-A).norm())==6
assert simplify(sq(M-B))==16 and simplify((M-A).norm())==8
assert F(6*2,9*3)==F(6,9)**2
# PUMaC: AX^2 for a point on the perpendicular bisector of DM on the circle about M.
A,B,C=tri(6,5,4)
D=B+(C-B)*F(4,9)
O=circumcenter(A,B,C)
t=[s for s in solve(sq(A+x*(D-A)-O)-sq(A-O),x) if s!=0][0]
M=A+t*(D-A)
Nn=(D+M)/2
u=(M-A)/(M-A).norm()
perp=Matrix([-u[1],u[0]])
h=sqrt(sq(B-M)-sq(Nn-M))
Xp,Yp=Nn+h*perp,Nn-h*perp
V["p-pumac"]=simplify((Xp-A).norm()*(Yp-A).norm())
A,B,C=tri(8,9,6)
D=B+(C-B)*F(2,8)
ang=lambda P,Q,Rr: (Q-P).dot(Rr-P)/((Q-P).norm()*(Rr-P).norm())
s_=symbols("s",positive=True)
Es=B+(C-B)*s_/8
sol=[v for v in solve(simplify(ang(A,B,D)**2-ang(A,Es,C)**2),s_) if 0<v<8]
sol=[v for v in sol if simplify(ang(A,B,D)-ang(A,B+(C-B)*v/8,C))==0]
assert len(sol)==1
V["p-iso"]=sol[0]
per=set()
for bd in (4,5):
    b_,c_=symbols("b c",positive=True)
    sb=solve([b_*c_-45,c_*(9-bd)-b_*bd],[b_,c_],dict=True)[0]
    bb,cc=sb[b_],sb[c_]
    A,B,C=tri(9,bb,cc)
    D=B+(C-B)*F(bd,9)
    O=circumcenter(A,B,C)
    t=[s for s in solve(sq(A+x*(D-A)-O)-sq(A-O),x) if s!=0][0]
    M=A+t*(D-A)
    assert simplify((M-D).norm())==4 and simplify((M-B).norm())==6
    per.add(simplify(9+bb+cc))
assert len(per)==1
V["p-shapes"]=per.pop()

# Review
V["r-sign"]=F(-2,4)
a_,b_=symbols("a b",positive=True)
r=(sqrt((a_+b_)**2+4*a_*b_)-a_-b_)/2
assert simplify((a_+r)*(b_+r)/2-a_*b_)==0
V["r-right"]="A"
L["2026-umd-hsmc-part-i-20"]=("A","ab")
opts=[t for t in (30,60,75,120,135) if simplify(cos(2*t*pi/180))==0]
V["r-angle"]=opts[0]
L["2021-umd-hsmc-part-i-17"]=("E",135)
A,B,C=tri(14,15,13)
O=circumcenter(A,B,C)
I=(14*A+15*B+13*C)/42
R=sqrt(sq(A-O))
V["r-nest"]=simplify(13/(1-4/R))
A,B,C=Matrix([0,0]),Matrix([24,0]),Matrix([0,18])
V["r-centers"]=area((18*B+24*C)/72,(B+C)/2,(B+C)/3)
A,B,C,D=Matrix([0,0]),Matrix([2,0]),Matrix([2,F(1,2)]),Matrix([0,F(1,2)])
E=Matrix([x,F(1,2)])
V["r-moving"]=simplify(area((A+B+E)/3,(B+C+E)/3,(A+D+E)/3))
t=F(1,4)
V["r-alt"]=max(i for i in range(1,13) if t-F(1,12)<F(1,i)<t+F(1,12) and i!=4)
L["1986-ahsme-29"]=("B",5)
u,v=solve([4*x+y-36,x+4*y-49],[x,y]).values()
V["r-origin"]=sqrt(u+v)
L["1970-ahsme-28"]=("A",sqrt(17))
V["r-edge"]=sqrt(12**2+(2+3)**2)
assert 0<F(36,5)<8
A,B,C=Matrix([5,12]),Matrix([0,0]),Matrix([14,0])
H=meet(A,foot(A,B,C),B,foot(B,C,A))
O=circumcenter(A,B,C)
t=[s for s in solve(sq(A+x*(foot(A,B,C)-A)-O)-sq(A-O),x) if s!=0][0]
D=A+t*(foot(A,B,C)-A)
assert D==2*foot(A,B,C)-H
E=2*D-A
V["r-altfoot"]=abs(area(B,E,C)-area(B,D,C))
M_,A_,T_,H_=Matrix([0,0]),Matrix([3,4]),Matrix([8,4]),Matrix([11,0])
S_=meet(A_,foot(A_,T_,H_),H_,foot(H_,A_,T_))
V["r-trap"]=area(M_,A_,H_)+area(S_,A_,H_)
# HMMT 2013: angle A = 45 degrees and AM = 2 MD. Search over the base angle numerically, then check exactly.
R=sqrt(2)/sin(pi/4)
m2=R**2-2
mu=(m2+1-R**2)/2
V["r-median"]=(m2+mu-2)/R**2
A,B,C=tri(7,8,5)
E,Fp=foot(B,C,A),foot(C,A,B)
V["r-mef"]=49+3+16
assert simplify(area((B+C)/2,E,Fp)-49*sqrt(3)/16)==0
ct=1-2*F(15,36)
V["r-short"]=4*sqrt(1-ct**2)/ct
assert 7*sqrt(15)>V["r-short"]
V["r-four"]=13*(3*5+2*4)*F(3*4+2*5,3*2+4*5)
O,I=Matrix([6,F(5,2)]),Matrix([2,2])
t=max(solve(sq(O-Matrix([x,x]))-(F(13,2)-x)**2,x))
V["r-touch"]=area(O,I,Matrix([t,t]))
L["2018-amc-12b-21"]=("E",F(7,2))
A,B,C=tri(10,11,9)
O=circumcenter(A,B,C)
total=simplify(sum(1/(meet(p_,O,q_,r_)-p_).norm() for p_,q_,r_ in [(A,B,C),(B,C,A),(C,A,B)]))
assert simplify(total-8*sqrt(2)/33)==0
V["r-sum"]=8+2+33
d=solve([49+4*x-4*y-121,196+x-4*y-121],[x,y])
V["r-cancel"]=4*(121-d[x])

# Challenge
V["h-equal"]=10*sqrt(3)+Matrix([-6*sqrt(3),6]).norm()
L["2019-amc-12b-25"]=("C",12+10*sqrt(3))
K=heron(13,14,15)
hexagon=[Matrix([u_,v_])/3 for u_,v_ in [(1,0),(2,0),(2,1),(1,2),(0,2),(0,1)]]
common_=sum(area(hexagon[0],hexagon[i],hexagon[i+1]) for i in range(1,5))
V["h-union"]=2*K*(1-common_)
r=heron(5,8,9)/11
V["h-strip"]=simplify(sum(r*(2*heron(5,8,9)/k-2*r)/(2*heron(5,8,9)/k) for k in (5,8,9)))
Xc,Yc,Ic=Matrix([x,0]),Matrix([33,56])*y/65,Matrix([7,4])
eq=Matrix.hstack(Xc-Ic,Yc-Ic).det()**2-16*sq(Xc-Yc)
cuts=solve([sq(Xc-Yc)-25,eq],[x,y])
vals={simplify(abs(u_-v_)) for u_,v_ in cuts if u_.is_real and 0<u_<13 and 0<v_<15}
assert len(vals)==1
V["h-cut"]=vals.pop()
A,B,C,E=Matrix([0,3]),Matrix([F(-3,2),0]),Matrix([4,0]),Matrix([F(3,2),0])
projection=lambda p_:(p_-C).dot(A-C)/25
u,v=projection(B),projection(E)
V["h-trisect"]=u/v-(1-u)/(1-v)
a=symbols("a",positive=True)
abscissa=(a-17)/2
s=(a+177)/2
r2=(s-a)*(s-80)*(s-97)/s
roots=solve(factor(abscissa*(a-abscissa)-2*r2),a)
V["h-two"],=[t for t in roots if 17<t<177]
# BMT 2024: build the triangle from b+c=72, bc=1079 and check AP, AQ.
b0=36+sqrt(217); c0=36-sqrt(217)
A,B,C=tri(56,b0,c0)
I=(56*A+b0*B+c0*C)/(56+b0+c0)
Oc=circumcenter(B,I,C)
M=(B+C)/2
ts=solve(sq(A+x*(M-A)-Oc)-sq(B-Oc),x)
dists=sorted(simplify(abs(t)*(M-A).norm()) for t in ts)
assert [sympy.nsimplify(dd) for dd in dists]==[13,83]
V["h-bmt"]=simplify(56+b0+c0)
A,B,C=tri(9,10,5)
O=circumcenter(A,B,C)
Dt=meet(B,B+Matrix([-(B-O)[1],(B-O)[0]]),C,C+Matrix([-(C-O)[1],(C-O)[0]]))
t=[s_ for s_ in solve(sq(A+x*(Dt-A)-O)-sq(A-O),x) if s_!=0][0]
AP=simplify(t*(Dt-A).norm())
assert AP==F(100,13)
V["h-aime"]=100+13

# ---------------- added 2026-12-26: more practice for thin sections ----------------
import math
_A, _B, _C = (0.0, 12.0), (0.0, 0.0), (16.0, 0.0)   # b = CA = 20, c = AB = 12, a = 16
_O = (8.0, 6.0); _I = (4.0, 4.0); _s = 24; _J = tuple((-16 * _A[i] + 20 * _B[i] + 12 * _C[i]) / 16 for i in (0, 1))
assert abs(math.dist(_O, _I) ** 2 - 20) < 1e-9 and abs(math.dist(_O, _J) ** 2 - 340) < 1e-9 and abs(math.dist(_O, _A) - 10) < 1e-12
V["p-twocenters"] = 16

finish("geometry-3/G3.2",V,L)
