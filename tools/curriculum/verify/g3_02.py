"""Geometry III.2. Recompute lengths, intersections, signed areas and choice values."""
from sympy import Matrix, Rational as F, sqrt, pi, solve, symbols, simplify, sin, cos, factor
from common import finish

V,L={},{}
x,y,z=symbols("x y z", real=True)
def area(a,b,c):
    return abs(Matrix.hstack(b-a,c-a).det())/2
def heron(a,b,c):
    s=F(a+b+c,2)
    return sqrt(s*(s-a)*(s-b)*(s-c))
def meet(a,b,c,d):
    t=Matrix.hstack(b-a,c-d).inv()*(c-a)
    return (a+t[0]*(b-a)).applyfunc(simplify)
def sq(a):
    return simplify(a.dot(a))

A,B,C=Matrix([0,12]),Matrix([0,0]),Matrix([6,0])
P=Matrix([x,y])
X,Y,Z=[(P+u+v)/3 for u,v in [(B,C),(C,A),(A,B)]]
assert Y-X==(A-B)/3 and Z-X==(A-C)/3
V["c-move"]="B"
V["c-weight"]=solve(2*x-3*(1-x),x)[0]
for m,n,t in [(F(2,5),F(4,5),F(5,13)),(F(2,7),F(5,7),F(7,12))]:
    D=B+m*(C-B)
    E=C+n*(A-C)
    U=meet(A,D,B,E)
    assert (U-A)==t*(D-A)
V["p-net"]=U[0]/D[0]
E=meet(B,(A+B+3*(C-B)/2)/2,C,A)
assert (E-C)*3==(A-E)*2
G=(A+B+C)/3
M,N=meet(A,B,G,G+C-B),meet(A,C,G,G+C-B)
E,J=meet(B,G,C,M),meet(C,G,B,N)
V["p-smt"]=area((B+C)/2,E,J)*heron(9,10,17)/area(A,B,C)
xyz=Matrix([[3,0,-1],[-1,3,0],[0,-1,3]]).inv()*Matrix.vstack((C+A).T,(A+B).T,(B+C).T)
K=heron(13,14,15)
V["p-cycle"]=area(*(xyz.row(i).T for i in range(3)))*K/area(A,B,C)

V["c-in"]=F(15,15+13+12)
assert solve(x*(x-6)-25,x)[1]==3+sqrt(34)
A,B,C=Matrix([5,12]),Matrix([0,0]),Matrix([14,0])
O=Matrix([7,solve(25+144-70-24*y,y)[0]])
I=(14*A+15*B+13*C)/42
Ia=(-14*A+15*B+13*C)/14
assert Ia[1]==-12 and sq(Ia-O)==F(16705,64)
V["p-test"]=sq(I-O)
R=O.norm()
V["p-nest"]=13/(1-I[1]/R)
# Let I lie on the horizontal ray and take AI=1. Reflections have x=1/2.
V["p-reflection"]=sq(8*Matrix([sqrt(3)/2,F(1,2)])-10*Matrix([sqrt(3)/2,F(-1,2)]))
H=A+B+C-2*O
V["c-half"]=(A/2-O/2).norm()/R
assert R/2==F(65,16)
assert area(Matrix([0,2]),Matrix([2,0]),Matrix([2,2])+F(10,25)*Matrix([3,4]))==F(24,5)
V["p-orth"]=(H-A).norm()
V["p-feet"]=pi*(C-H).norm()
# Ptolemy plus the ratio of diagonals AC/BD.
V["p-four"]=13*(3*5+2*4)*F(3*4+2*5,3*2+4*5)

ratio=x*x+y*y-4*((x-6)**2+y*y)
V["c-line"]=max(solve(ratio.subs(y,0),x))
assert ratio.subs({x:8,y:-4})==0 and solve(ratio.subs(x,5),y)==[-sqrt(7),sqrt(7)]
V["p-line"]=sqrt(solve(x*x-(8-x)**2,x)[0]**2+9)
(P,Q)=solve([ratio,x*x+y*y-64],[x,y])
V["p-both"]=sq(Matrix(P)-Matrix(Q))
V["p-touch"]=max(abs(t) for t in solve(ratio.subs(y,0),x))
values=set()
for k in [-4,4]:
    for a,b in solve([ratio,(x-3)**2+(y-k)**2-25],[x,y]):
        if b>0: values.add((a-6)**2+b**2)
assert len(values)==2
V["p-radius"]=sum(values)
assert solve([(x+5)**2+y*y-80,(x-5)**2+y*y-20],[x,y])==[(3,-4),(3,4)]
assert 2*sqrt(3)+2*sqrt(3)+4*sqrt(3)==8*sqrt(3)
V["p-median"]=F(82,2)-25
# Third side of triangle of medians, area 3/4 of original.
opts=[t for t in solve(4*3**2*6**2-(45-x*x)**2-16*(3*3*sqrt(15)/4)**2,x) if t>0 and t not in (3,6)]
assert opts==[3*sqrt(6)]
V["p-unequal"]=opts[0]
L["1962-ahsme-39"]=("C",3*sqrt(6))
assert 0<F(36,5)<8
V["p-edge"]=sqrt(12**2+(2+3)**2)
assert solve(14*x+15*2-13,x)==[F(-17,14)]
assert F(6*2,9*3)==F(6,9)**2
V["p-change"]=I[1]
# Intersect all three radii with their opposite sides.
B,C=Matrix([0,0]),Matrix([10,0])
A=Matrix([3,6*sqrt(2)])
O=Matrix([5,solve(sq(A-Matrix([5,y]))-25-y*y,y)[0]])
total=simplify(sum(1/(meet(a,O,b,c)-a).norm() for a,b,c in [(A,B,C),(B,C,A),(C,A,B)]))
assert total==8*sqrt(2)/33
V["p-sum"]=8+2+33


V["r-sign"]=solve(4*x+2,x)[0]
a,b=symbols("a b",positive=True)
r=(sqrt((a+b)**2+4*a*b)-a-b)/2
assert simplify((a+r)*(b+r)/2-a*b)==0
V["r-right"]="A"
L["2026-umd-hsmc-part-i-20"]=("A","ab")
opts=[t for t in (30,60,75,120,135) if simplify(cos(2*t*pi/180))==0]
V["r-angle"]=opts[0]
L["2021-umd-hsmc-part-i-17"]=("E",135)
A,B,C,D=Matrix([0,0]),Matrix([2,0]),Matrix([2,F(1,2)]),Matrix([0,F(1,2)])
E=Matrix([x,F(1,2)])
V["r-moving"]=area((A+B+E)/3,(B+C+E)/3,(A+D+E)/3)
u,v=solve([4*x+y-36,x+4*y-49],[x,y]).values()
V["r-origin"]=sqrt(u+v)
L["1970-ahsme-28"]=("A",sqrt(17))
t=F(1,4)
V["r-alt"]=max(i for i in range(1,13) if t-F(1,12)<F(1,i)<t+F(1,12) and i!=4)
L["1986-ahsme-29"]=("B",5)
ct=1-2*F(15,36)
V["r-short"]=4*sqrt(1-ct**2)/ct
assert 7*sqrt(15)>V["r-short"]
O,I=Matrix([6,F(5,2)]),Matrix([2,2])
t=max(solve(sq(O-Matrix([x,x]))-(F(13,2)-x)**2,x))
V["r-touch"]=area(O,I,Matrix([t,t]))
L["2018-amc-12b-21"]=("E",F(7,2))
M,A,T,H=Matrix([0,0]),Matrix([3,4]),Matrix([8,4]),Matrix([11,0])
S=meet(A,A+Matrix([4,3]),H,H+Matrix([0,1]))
V["r-trap"]=area(M,A,H)+area(S,A,H)
# x = OM^2 and y = M dot H
d=solve([49+4*x-4*y-121,196+x-4*y-121],[x,y])
V["r-cancel"]=4*(121-d[x])
# MD=1. The central dot product follows by expanding (M+2u).(M-u).
R=sqrt(2)/sin(pi/4)
m2=R**2-2
mu=(m2+1-R**2)/2
V["r-median"]=(m2+mu-2)/R**2
A,B,C=Matrix([0,0]),Matrix([24,0]),Matrix([0,18])
V["r-centers"]=area((18*B+24*C)/72,(B+C)/2,(B+C)/3)

# Maximize the dot product with the unit vector (-sqrt(3)/2,1/2).
V["h-equal"]=10*sqrt(3)+Matrix([-6*sqrt(3),6]).norm()
L["2019-amc-12b-25"]=("C",12+10*sqrt(3))
# On a unit right triangle, intersection boundary x,y,x+y = 0,1/3,2/3,1 as applicable.
hexagon=[Matrix([u,v])/3 for u,v in [(1,0),(2,0),(2,1),(1,2),(0,2),(0,1)]]
common=sum(area(hexagon[0],hexagon[i],hexagon[i+1]) for i in range(1,5))
V["h-union"]=2*K*(1-common)
r=heron(5,8,9)/11
V["h-strip"]=sum(r*(2*heron(5,8,9)/k-2*r)/(2*heron(5,8,9)/k) for k in (5,8,9))
# Circle center and the line through (x,0) and (33y/65,56y/65) in an AB frame.
X,Y,I=Matrix([x,0]),Matrix([33,56])*y/65,Matrix([7,4])
eq=Matrix.hstack(X-I,Y-I).det()**2-16*sq(X-Y)
cuts=solve([sq(X-Y)-25,eq],[x,y])
values={simplify(abs(u-v)) for u,v in cuts if u.is_real and 0<u<13 and 0<v<15}
assert len(values)==1
V["h-cut"]=values.pop()
A,B,C,E=Matrix([0,3]),Matrix([F(-3,2),0]),Matrix([4,0]),Matrix([F(3,2),0])
projection=lambda p:(p-C).dot(A-C)/25
u,v=projection(B),projection(E)
V["h-trisect"]=u/v-(1-u)/(1-v)
# Use coordinates B=0, C=a. I has abscissa (a-17)/2.
abscissa=(a-17)/2
s=(a+177)/2
r2=(s-a)*(s-80)*(s-97)/s
roots=solve(factor(abscissa*(a-abscissa)-2*r2),a)
V["h-two"],=[t for t in roots if 17<t<177]
finish("geometry-3/G3.2",V,L)
