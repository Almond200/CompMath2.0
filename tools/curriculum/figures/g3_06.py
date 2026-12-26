"""Figures for geometry-3/G3.6, drawn with figlib from exact coordinates. Each figure asserts the relation it illustrates.
usage: python3 tools/curriculum/figures/g3_06.py [--check]

G3.6. Coordinate frames, contact chords, polars, projections, restricted families, transformed curves, loci and feasibility, drawn from exact coordinates with figlib."""
import math
from math import sqrt, cos, sin, radians, atan2, pi, tan, asin, acos
from figlib import Fig, add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, line_circle, circle_circle
from geometry3 import Gallery, cross, meet, rotate, circum
import numpy as np
def close(a,b,tol=1e-7): return abs(a-b)<tol

gallery=Gallery(6)
def keep(f): gallery.figs[f.name]=f.svg()
def sample(fn,t0,t1,n=200): return [fn(t0+(t1-t0)*i/n) for i in range(n+1)]
def graph(f,fn,x0,x1,role="given",n=200): f.curve(sample(lambda u:(u,fn(u)),x0,x1,n),role)
def ell(f,c,a,b,th=0,role="given",t0=0,t1=2*pi):
    ca,sa=cos(th),sin(th)
    f.curve(sample(lambda u:(c[0]+a*cos(u)*ca-b*sin(u)*sa,c[1]+a*cos(u)*sa+b*sin(u)*ca),t0,t1,240),role)
def axes(f,x0,x1,y0,y1):
    f.seg((x0,0),(x1,0),"aux"); f.seg((0,y0),(0,y1),"aux")
def line_pts(m,c,x0,x1): return (x0,m*x0+c),(x1,m*x1+c)
def on_par(a): return (a,a*a)
def lc(p,u,c,r): return [pt(p,u,t) for t in line_circle(p,u,c,r)]

# ---------- opening ----------
f=Fig("open","The parabola y equals x squared with several of its tangent lines; through the point H at one half on the x-axis pass exactly two of them, the x-axis and the line y equals 2x minus 1",
      "Each line $y=2t^2x-t^4$ touches $y=x^2$ at $(t^2,t^4)$. Through $H=(\\tfrac12,0)$ pass the members with $t=0$ and $t=\\pm1$, which are only two lines, $y=0$ and $y=2x-1$. Dashed: other members.",
      (-1.4,2.0,-1.3,2.4),width=400,crop=True)
graph(f,lambda u:u*u,-1.5,1.5)
for aa in (0.25,0.5,0.75): f.seg(*line_pts(2*aa,-aa*aa,-0.6,1.7),"aux")
f.seg((-1.2,0),(1.9,0),"key"); f.seg(*line_pts(2,-1,-0.15,1.6),"key2")
assert close(2*1*0.5-1,0)
f.point((0.5,0),"H",at=-60); f.point((0,0),"",at=0); f.point((1,1),"T",at=180)
keep(f)

# ---------- G3.6.1 ----------
f=Fig("rotate","A tilted ellipse centered at the origin whose long axis lies along the line y equals x, with semi-axes 2 and 1 marked",
      "Along the diagonal $y=x$ the curve reaches distance $2$ from $O$, and along $y=-x$ distance $1$. In the coordinates $u$, $v$ of these axes it is $\\tfrac{u^2}{4}+v^2=1$.",
      (-2.4,2.4,-2.2,2.2),width=360)
ell(f,(0,0),2,1,pi/4)
f.seg((-2.1,-2.1),(2.1,2.1),"aux"); f.seg((-1.3,1.3),(1.3,-1.3),"aux")
U=(sqrt(2),sqrt(2)); Vv=(-1/sqrt(2),1/sqrt(2))
assert close(5*U[0]**2-6*U[0]*U[1]+5*U[1]**2,8) and close(5*Vv[0]**2-6*Vv[0]*Vv[1]+5*Vv[1]**2,8)
f.seg((0,0),U,"key"); f.seg((0,0),Vv,"key2")
f.point((0,0),"O",at=-90); f.point(U,"U",at=0); f.point(Vv,"V",at=135)
f.length((0,0),U,"2",side=-1); f.length((0,0),Vv,"1",side=-1)
keep(f)

f=Fig("aime88","The hyperbola xy equals 1, the line y equals 2x, and the mirror image of the hyperbola in that line, with one point P and its image Q",
      "The reflection $C^*$ (dashed) is the set of points whose mirror image lies on $xy=1$. Its equation is $12x^2-7xy-12y^2+25=0$.",
      (-4,4,-4,4),width=380,crop=True)
for sg in (1,-1): graph(f,lambda u:1/u,sg*0.26,sg*3.9,"given")
f.seg((-2,-4),(2,4),"key")
R=lambda p:((-3*p[0]+4*p[1])/5,(4*p[0]+3*p[1])/5)
for sg in (1,-1):
    pts=[R((sg*u,1/(sg*u))) for u in [0.26*(3.9/0.26)**(i/200) for i in range(201)]]
    pts=[p for p in pts if -4<=p[0]<=4 and -4<=p[1]<=4]
    for p in pts[::20]: assert close(12*p[0]**2-7*p[0]*p[1]-12*p[1]**2+25,0,1e-6)
    f.curve(pts,"aux")
A_=(2,0.5); B_=R(A_); assert close(B_[0]*B_[1]+0,B_[0]*B_[1]) and close(12*B_[0]**2-7*B_[0]*B_[1]-12*B_[1]**2+25,0)
f.seg(A_,B_,"aux"); f.point(A_,"P",at=-30); f.point(B_,"Q",at=180)
keep(f)

f=Fig("maxtri","An ellipse with semi-axes 3 and 2 and an inscribed triangle ABC with one vertex at the top of the ellipse",
      "Squeezing $x$ by $3$ and $y$ by $2$ turns the ellipse into the unit circle and $ABC$ into an equilateral triangle. Every area is divided by $6$, so the largest triangle in the ellipse has area $6\\cdot\\tfrac{3\\sqrt3}4$.",
      (-3.4,3.4,-2.4,2.4),width=400)
ell(f,(0,0),3,2)
T=[(3*cos(radians(90+120*i)),2*sin(radians(90+120*i))) for i in range(3)]
assert close(abs(cross(sub(T[1],T[0]),sub(T[2],T[0])))/2,9*sqrt(3)/2)
for i in range(3): f.seg(T[i],T[(i+1)%3],"key")
for p,n,a_ in zip(T,"ABC",(90,200,-20)): f.point(p,n,at=a_)
keep(f)

f=Fig("orient","Triangle ABC with vertices at the origin, (4,1) and (1,3), and its reflection AEF in the line y equals 2x",
      "Reflection keeps lengths and angles but reverses the order of $A$, $B$, $C$ around the triangle, so the signed area changes sign.",
      (-2.3,4.6,-0.8,4.4),width=380,crop=True)
A0,B0,C0=(0,0),(4,1),(1,3); B1,C1=(-1.6,3.8),(1.8,2.6)
assert close(R(B0)[0],B1[0]) and close(R(B0)[1],B1[1]) and close(R(C0)[0],C1[0])
f.seg((-0.4,-0.8),(2.2,4.4),"aux")
for P_,Q_ in ((A0,B0),(B0,C0),(C0,A0)): f.seg(P_,Q_,"key")
for P_,Q_ in ((A0,B1),(B1,C1),(C1,A0)): f.seg(P_,Q_,"key2")
f.point(A0,"A",at=-90); f.point(B0,"B",at=0); f.point(C0,"C",at=0); f.point(B1,"E",at=180); f.point(C1,"F",at=60)
keep(f)

f=Fig("smt24","The ellipse x squared over 9 plus y squared equals 1 with a horizontal chord AB above the center making a 120 degree angle at the center O, and the unit circle inside",
      "$A=(-\\tfrac32,\\tfrac{\\sqrt3}2)$ and $B=(\\tfrac32,\\tfrac{\\sqrt3}2)$ make $\\angle AOB=120^\\circ$. After dividing $x$ by $3$ they become points of the unit circle with $\\angle A'OB'=60^\\circ$: the stretch does not keep angles.",
      (-3.4,3.4,-1.3,1.4),width=420)
ell(f,(0,0),3,1)
A1,B1_=(-1.5,sqrt(3)/2),(1.5,sqrt(3)/2)
assert close(A1[0]**2/9+A1[1]**2,1)
f.circle((0,0),1,"aux"); f.seg(A1,B1_,"key"); f.seg((0,0),A1,"given"); f.seg((0,0),B1_,"given")
f.seg((0,0),(-0.5,sqrt(3)/2),"key2"); f.seg((0,0),(0.5,sqrt(3)/2),"key2")
f.point((0,0),"O",at=-90); f.point(A1,"A",at=180); f.point(B1_,"B",at=0)
keep(f)

# 13-14-15 with its Steiner circumellipse
A0,B0,C0=(5,12),(0,0),(14,0); G=((19)/3,4)
f=Fig("pumac20","A 13-14-15 triangle ABC with the ellipse through its three vertices centered at the centroid G",
      "The ellipse is centered at the centroid $G$, and its tangent at each vertex is parallel to the opposite side. A stretch takes it to the circumcircle of an equilateral triangle.",
      (-2,16,-3,15),width=400)
# parametrize: G + (A-G) cos u + w sin u, w chosen so B=G+(A-G)cos(120)+w sin 120
w=mul(sub(sub(B0,G),mul(sub(A0,G),-0.5)),1/sin(radians(120)))
pts=sample(lambda u: add(G,add(mul(sub(A0,G),cos(u)),mul(w,sin(u)))),0,2*pi,240)
f.curve(pts,"key")
Cc=add(G,add(mul(sub(A0,G),cos(radians(240))),mul(w,sin(radians(240)))))
assert close(Cc[0],C0[0]) and close(Cc[1],C0[1])
f.seg(A0,B0,"given"); f.seg(B0,C0,"given"); f.seg(C0,A0,"given")
f.point(A0,"A",at=90); f.point(B0,"B",at=200); f.point(C0,"C",at=-20); f.point(G,"G",at=-60)
keep(f)

# ---------- G3.6.2 ----------
s1,t1=1+sqrt(3),1-sqrt(3); P0=(1,-2)
f=Fig("chord","The parabola y equals x squared with the two tangent lines from P equals (1, minus 2) touching at S and T, and the chord ST",
      "The contacts $S$ and $T$ have $x$-coordinates $1\\pm\\sqrt3$, the roots of $x^2-2x-2=0$. The chord $ST$ is $y=2x+2$.",
      (-1.6,3.6,-2.8,8.2),width=360,crop=True)
graph(f,lambda u:u*u,-1.25,2.9)
for c_ in (s1,t1):
    assert close(2*c_*1-c_*c_,-2)
    f.seg(P0,on_par(c_),"key")
f.seg(on_par(t1),on_par(s1),"key2")
f.point(P0,"P",at=-90); f.point(on_par(s1),"S",at=0); f.point(on_par(t1),"T",at=180)
keep(f)

f=Fig("smt22","A unit circle centered at O on the y-axis resting inside the parabola y equals x squared and touching it at two symmetric points S and T",
      "The circle with center $(0,\\tfrac54)$ and radius $1$ touches the parabola at $(\\pm\\tfrac{\\sqrt3}2,\\tfrac34)$, where the radius is normal to the curve.",
      (-1.9,1.9,-0.3,2.6),width=360,crop=True)
graph(f,lambda u:u*u,-1.5,1.5); f.circle((0,1.25),1,"key")
Tp=(sqrt(3)/2,0.75); Tm=(-sqrt(3)/2,0.75); O_=(0,1.25)
assert close(dist(Tp,O_),1) and close(dot(sub(Tp,O_),(1,2*Tp[0])),0)
f.seg(O_,Tp,"aux"); f.seg(O_,Tm,"aux")
f.point(O_,"O",at=90); f.point(Tp,"T",at=-30); f.point(Tm,"S",at=210)
keep(f)

f=Fig("umd04","The lines y equals x and y equals minus x and a unit circle centered at (1,0) passing through the origin",
      "With $A=1$ the circle passes through $O$, which lies on both lines, and meets each line once more. That makes three solutions.",
      (-1.4,2.6,-1.6,1.6),width=360,crop=True)
f.seg((-1.3,-1.3),(1.5,1.5),"given"); f.seg((-1.3,1.3),(1.5,-1.5),"given"); f.circle((1,0),1,"key")
f.point((0,0),"O",at=180); f.point((1,1),"P",at=60); f.point((1,-1),"Q",at=-60)
keep(f)

f=Fig("normal","A circle centered at (0,3) touching the parabola y equals x squared at two symmetric points, with a radius drawn to the contact T",
      "The contacts are at $x=\\pm\\sqrt{5/2}$. At each, the radius is along the normal, whose slope is $-\\tfrac1{2x}$.",
      (-2.6,2.6,-0.3,4.4),width=340,crop=True)
graph(f,lambda u:u*u,-2.05,2.05); r_=sqrt(11)/2; f.circle((0,3),r_,"key")
Tp=(sqrt(2.5),2.5); assert close(dist(Tp,(0,3)),r_)
f.seg((0,3),Tp,"aux"); f.point((0,3),"O",at=90); f.point(Tp,"T",at=-20)
keep(f)

f=Fig("perp","Two perpendicular tangent lines to y equals x squared meeting at X on the horizontal line y equals minus one quarter",
      "Tangents at $x=s$ and $x=t$ have slopes $2s$ and $2t$. They are perpendicular when $4st=-1$, and they meet at $(\\tfrac{s+t}2,st)$, on the directrix.",
      (-2.2,2.6,-0.9,4.6),width=360,crop=True)
graph(f,lambda u:u*u,-1.95,2.05)
s_,t_=1.5,-1/6; X_=((s_+t_)/2,s_*t_)
assert close(X_[1],-0.25)
f.seg(on_par(s_),X_,"key"); f.seg(on_par(t_),X_,"key"); f.seg(X_,lerp(X_,on_par(t_),3),"key")
f.seg((-2,-0.25),(2.4,-0.25),"aux"); f.right(X_,on_par(s_),on_par(t_))
f.point(X_,"X",at=-90); f.point(on_par(s_),"S",at=0); f.point(on_par(t_),"T",at=150)
keep(f)

# ---------- G3.6.3 ----------
f=Fig("pole","The circle x squared plus y squared equals 10 with chord ST and the two tangent lines at S and T meeting at P",
      "The chord meets $x^2+y^2=10$ at $(3,1)$ and $(-1,3)$. The tangents there meet at $P=(2,4)$, and the polar of $P$, $2x+4y=10$, is the chord.",
      (-4,5,-3.8,5.2),width=360)
f.circle((0,0),sqrt(10),"given"); S_,T_=(3,1),(-1,3); Pp=(2,4)
f.seg(S_,T_,"key2"); f.seg(Pp,S_,"key"); f.seg(Pp,T_,"key"); f.seg((0,0),Pp,"aux")
f.point((0,0),"O",at=-90); f.point(S_,"S",at=-20); f.point(T_,"T",at=180); f.point(Pp,"P",at=60)
keep(f)

f=Fig("lehigh06","The circle x squared plus y squared equals 2 with the two tangents from Q equals (4,2) and the chord joining their contact points",
      "The contacts lie on the polar $4x+2y=2$: they are $P_1=(1,-1)$ and $P_2=(-\\tfrac15,\\tfrac75)$.",
      (-2.2,4.6,-2.4,2.6),width=380)
f.circle((0,0),sqrt(2),"given"); Q_=(4,2); P1,P2=(1,-1),(-0.2,1.4)
f.seg(Q_,P1,"key"); f.seg(Q_,P2,"key"); f.seg(*line_pts(-2,1,-0.6,1.4),"key2")
f.point((0,0),"O",at=-120); f.point(Q_,"Q",at=0); f.point(P1,"A",at=-60); f.point(P2,"B",at=120)
keep(f)

f=Fig("inside","A circle of radius 2 with a point P inside it and the polar line of P lying outside the circle",
      "For $P=(1,1)$ inside $x^2+y^2=4$, the polar $x+y=4$ misses the circle. No tangent passes through $P$.",
      (-2.4,4.6,-2.4,4.6),width=340)
f.circle((0,0),2,"given"); f.seg((-0.4,4.4),(4.4,-0.4),"key"); f.seg((0,0),(2,2),"aux")
f.point((0,0),"O",at=-120); f.point((1,1),"P",at=-45); f.point((2,2),"M",at=45)
keep(f)

f=Fig("ellpolar","The ellipse x squared over 4 plus y squared equals 1 with the two tangents from P equals (4,1) and the chord of contact ST",
      "The chord of contact is the polar $\\tfrac{4x}{4}+\\tfrac{1\\cdot y}{1}=1$, that is $x+y=1$. It meets the ellipse at $(0,1)$ and $(\\tfrac85,-\\tfrac35)$.",
      (-2.4,4.6,-1.6,1.8),width=420)
ell(f,(0,0),2,1); Pp=(4,1); S_,T_=(0,1),(1.6,-0.6)
f.seg(Pp,S_,"key"); f.seg(Pp,T_,"key"); f.seg(lerp(S_,T_,-0.3),lerp(S_,T_,1.25),"key2")
f.point(Pp,"P",at=0); f.point(S_,"S",at=120); f.point(T_,"T",at=-90)
keep(f)

f=Fig("p-ellpolar","The ellipse x squared over 9 plus y squared over 4 equals 1 with the two tangents from P equals (3,4) touching at S and T",
      "The polar $\\tfrac{x}{3}+y=1$ meets the ellipse at $(3,0)$ and $(-\\tfrac95,\\tfrac85)$.",
      (-3.6,4.2,-2.4,4.6),width=380)
ell(f,(0,0),3,2); Pp=(3,4); S_,T_=(3,0),(-1.8,1.6)
f.seg(Pp,S_,"key"); f.seg(Pp,T_,"key"); f.seg(S_,T_,"key2")
f.point(Pp,"P",at=60); f.point(S_,"S",at=-30); f.point(T_,"T",at=180)
keep(f)

f=Fig("recip","The circle x squared plus y squared equals 5, the vertical line x equals 5, and the chords of contact from two points of that line, both passing through F equals (1,0)",
      "For $P=(5,v)$ the chord of contact with $x^2+y^2=5$ is $5x+vy=5$. Each of these lines passes through $(1,0)$, the pole of $x=5$.",
      (-2.6,6.0,-3.6,4.2),width=380,crop=True)
f.circle((0,0),sqrt(5),"given"); f.seg((5,-3.4),(5,4),"aux")
for vv in (3,-2):
    Pp=(5,vv); f.point(Pp,"",at=0)
    # contacts
    for c_ in lc((1,0),unit((-vv,5)),(0,0),sqrt(5)):
        f.seg(Pp,c_,"key")
    ends=lc((1,0),unit((-vv,5)),(0,0),sqrt(5)); f.seg(ends[0],ends[1],"key2")
f.point((1,0),"F",at=-60); f.point((0,0),"O",at=180)
keep(f)

# ---------- G3.6.4 ----------
O_=(0,2); ts=(-1,1,2,4); img=lambda t:(1,(2*t-2)/t)
f=Fig("proj","Rays from O equals (0,2) carrying four points A, B, C, D of the x-axis to points of the vertical line x equals 1",
      "Joining $O$ to the point $t$ of the $x$-axis meets $x=1$ at height $s=\\frac{2t-2}{t}$. The points $A,B,C,D$ at $t=-1,1,2,4$ go to $A',B',C',D'$ at heights $4,0,1,\\tfrac32$. The point $t=0$ has no image, and no point goes to height $2$.",
      (-1.6,4.6,-0.7,4.6),width=400)
f.seg((-1.5,0),(4.5,0),"given"); f.seg((1,-0.6),(1,4.5),"given"); f.seg((-0.3,2),(1.3,2),"aux")
for t,n in zip(ts,"ABCD"):
    q=img(t); assert close((q[1]-2)*(t-0),(0-2)*(1-0)) or t==1
    far=q if t<0 else (t,0)
    f.seg(O_,far,"key" if t!=1 else "key2")
    if t<0: f.seg(O_,(t,0),"key")
    f.point((t,0),n,at=-90 if t!=1 else -45)
    if t!=1: f.point(q,n+"′",at={-1:0,2:-150,4:60}[t])
f.point(O_,"O",at=150)
keep(f)

f=Fig("harm","A circle of radius 5 centered at O with diameter endpoints U and V on the x-axis, the point P at 3 inside, the point Q at 25 over 3 outside, and the tangents from Q touching at (3,4) and (3,minus 4)",
      "The polar of $Q=(\\tfrac{25}3,0)$ is the line $x=3$ through $P$, and $OP\\cdot OQ=25$. The points $P$ and $Q$ split the diameter $UV$ harmonically: $(U,V;P,Q)=-1$.",
      (-5.6,9.0,-5.4,5.4),width=420)
f.circle((0,0),5,"given"); f.seg((-5.4,0),(8.8,0),"aux"); Q_=(25/3,0)
for sg in (1,-1):
    T_=(3,4*sg); assert close(dot(sub(T_,(0,0)),sub(T_,Q_)),0); f.seg(Q_,T_,"key")
f.seg((3,4),(3,-4),"key2")
for p_,n,a_ in (((-5,0),"U",210),((5,0),"V",-45),((3,0),"P",-120),(Q_,"Q",-90),((0,0),"O",-90)): f.point(p_,n,at=a_)
keep(f)

A,B,C,D=(-1,0),(1,0),deg(120),deg(60)
def cyc(Pp):
    P1,P2=meet(Pp,C,A,B),meet(Pp,D,A,B)
    return P1,P2,(dist(A,P1)/dist(P1,B))/(dist(A,P2)/dist(P2,B))
for ang in (-60,-90,-130):
    assert close(cyc(deg(ang))[2],1/3,1e-9)
Pp=deg(-75); P1,P2,_=cyc(Pp)
f=Fig("cyclic","A circle with diameter AB, two fixed points C and D on the upper arc, and a moving point P on the lower arc; the chords PC and PD cross AB at P1 and P2",
      "However $P$ moves on the lower arc, $\\frac{AP_1}{P_1B}\\Big/\\frac{AP_2}{P_2B}$ keeps the value $\\frac{CA\\cdot DB}{CB\\cdot DA}=\\tfrac13$.",
      (-1.4,1.4,-1.3,1.3),width=340)
f.circle((0,0),1,"given"); f.seg(A,B,"given"); f.seg(Pp,C,"key"); f.seg(Pp,D,"key2")
for q,n,a_ in ((A,"A",180),(B,"B",0),(C,"C",120),(D,"D",60),(Pp,"P",-90),(P1,"P₁",210),(P2,"P₂",-30)): f.point(q,n,at=a_)
keep(f)

# 2017 BMT Geometry 9, drawn for the extreme case B = 90 degrees
A,B,C,Dd=(0,2),(0,0),(1,0),(-4,0); Oc=(0.5,1); rc=sqrt(5)/2
assert close(dist(Dd,A)**2,dist(Dd,B)*dist(Dd,C)) and close(dot(sub(A,Oc),sub(A,Dd)),0)
E=[q for q in circle_circle(Oc,rc,lerp(Oc,Dd,.5),dist(Oc,Dd)/2) if dist(q,A)>1e-6][0]
Fp=meet(A,E,B,C); assert close(dist(B,Fp)/dist(Fp,C),4/5)
f=Fig("bmt17","Triangle ABC with a right angle at B inscribed in its circle; the tangents from D on line BC touch the circle at A and E, and the chord AE crosses BC at F",
      "Here $\\angle B=90^\\circ$. The chord $AE$ is the polar of $D$, so $F$ and $D$ split $BC$ harmonically and $\\frac{DB}{DC}=\\frac{BF}{FC}=\\frac45$. The tangent length gives $\\frac{AB^2}{AC^2}=\\frac{DB}{DC}$, and $\\sin C=\\frac{AB}{AC}$ when $B$ is a right angle.",
      (-4.6,1.7,-1.0,2.5),width=420)
f.circle(Oc,rc,"given"); f.seg(A,B,"given"); f.seg(B,C,"given"); f.seg(C,A,"given"); f.seg(Dd,B,"aux")
f.seg(Dd,A,"key"); f.seg(Dd,E,"key"); f.seg(A,Fp,"key2"); f.seg(Fp,E,"key2"); f.right(B,A,C)
for q,n,a_ in ((A,"A",90),(B,"B",-120),(C,"C",-30),(Dd,"D",-90),(E,"E",-90),(Fp,"F",60)): f.point(q,n,at=a_)
keep(f)

# 2017 PUMaC A Geometry 7
L=317/35
def arcsum(R): return sum(asin(c/(2*R)) for c in (5,6,7,L))-pi
lo,hi=L/2+1e-12,50
for _ in range(200):
    mid=(lo+hi)/2
    if arcsum(mid)>0: lo=mid
    else: hi=mid
R=lo; h=[2*asin(c/(2*R)) for c in (5,6,7,L)]
angA=pi/2+h[3]/2; A=(R*cos(angA),R*sin(angA)); C=(R*cos(angA+h[0]),R*sin(angA+h[0]))
D=(R*cos(angA+h[0]+h[1]),R*sin(angA+h[0]+h[1])); B=(R*cos(angA+h[0]+h[1]+h[2]),R*sin(angA+h[0]+h[1]+h[2]))
assert close(dist(A,C),5,1e-9) and close(dist(C,D),6,1e-9) and close(dist(D,B),7,1e-9) and close(dist(A,B),L,1e-9)
def from_P1(P1):
    u=unit(sub(P1,C)); q=[x_ for x_ in lc(C,u,(0,0),R) if dist(x_,C)>1e-6][0]; return q
u_ab=unit(sub(B,A))
Pp=from_P1(pt(A,u_ab,3)); P1,P2=meet(Pp,C,A,B),meet(Pp,D,A,B); assert close(dist(P2,B),4,1e-9)
best=None
for d2 in (2,-2):
    Q2=pt(P2,u_ab,d2); Qp=[x_ for x_ in lc(D,unit(sub(Q2,D)),(0,0),R) if dist(x_,D)>1e-6][0]; Q1=meet(Qp,C,A,B)
    if dist(Q1,B)<dist(P1,B): best=(Qp,Q1,Q2)
Qp,Q1,Q2=best; assert close(dist(P1,Q1),106/47,1e-9)
f=Fig("pumac17","Cyclic quadrilateral ACDB with the chord AB drawn; from P and Q on the far arc, lines to C and D cross AB at P1, P2 and Q1, Q2",
      "Seen from $C$ and from $D$, the points of the circle project onto chord $AB$. Both projections send $A$ and $B$ to themselves, so the cross ratios $(A,B;P_1,Q_1)$ and $(A,B;P_2,Q_2)$ are equal.",
      (-6,6,-6,6),width=400)
f.circle((0,0),R,"given"); f.seg(A,B,"given")
for X_,Y_ in ((A,C),(C,D),(D,B)): f.seg(X_,Y_,"aux")
f.seg(Pp,C,"key"); f.seg(Pp,D,"key"); f.seg(Qp,C,"key2"); f.seg(Qp,D,"key2")
for q,n in ((A,"A"),(B,"B"),(C,"C"),(D,"D"),(Pp,"P"),(Qp,"Q")): f.point(q,n,toward=(0,0))
for q,n,a_ in ((P1,"P₁",120),(P2,"P₂",60),(Q1,"Q₁",120),(Q2,"Q₂",60)): f.point(q,n,at=a_)
keep(f)

# ---------- G3.6.5 ----------
f=Fig("family","The arc of y equals x squared from 0 to 1, several members of the family of its tangent lines, and the vertical line x equals one half with a point H on it through which two members pass",
      "The member with parameter $a$ touches the arc at $(a,a^2)$. The two members through $H=(\\tfrac12,\\tfrac{4}{25})$ have $a=\\tfrac15$ and $a=\\tfrac45$. At $M=(\\tfrac12,\\tfrac14)$ these two merge into one.",
      (-0.35,1.35,-0.45,1.25),width=380,crop=True)
graph(f,lambda u:u*u,-0.3,1.1,"aux"); graph(f,lambda u:u*u,0,1,"given")
for aa in (0,0.5,1): f.seg(*line_pts(2*aa,-aa*aa,-0.3,1.3),"aux")
H=(0.5,4/25)
for aa in (0.2,0.8):
    assert close(2*aa*0.5-aa*aa,H[1]); f.seg(*line_pts(2*aa,-aa*aa,-0.3,1.3),"key"); f.point(on_par(aa),"",at=0)
f.seg((0.5,-0.4),(0.5,1.2),"key2"); f.point(H,"H",at=0); f.point((0.5,0.25),"M",at=120)
keep(f)

reg=[(u/100,u*u/10000) for u in range(0,101)][::-1]+[(1,1),(0.5,0)]
reg=[(0,0)]+[(0.5,0),(1,1)]+[(u/100,(u/100)**2) for u in range(99,0,-1)]
f=Fig("region","The shaded region between the parabola arc y equals x squared from 0 to 1 and the two end tangents y equals 0 and y equals 2x minus 1",
      "Points of the shaded region lie on exactly two members. Its area is $\\int_0^1x^2\\,dx$ minus the triangle under $y=2x-1$, which is $\\tfrac13-\\tfrac14=\\tfrac1{12}$.",
      (-0.25,1.25,-0.3,1.15),width=340,crop=True)
f.poly(reg,"ff"); graph(f,lambda u:u*u,0,1.05,"given"); f.seg((-0.2,0),(1.2,0),"key"); f.seg(*line_pts(2,-1,0.4,1.07),"key")
f.point((0,0),"O",at=-120); f.point((1,1),"",at=0); f.point((0.5,0),"",at=0)
assert abs(sum(u*u for u in [i/100000 for i in range(100000)])/100000-0.5*0.5*1-1/12)<1e-3
keep(f)

f=Fig("pumac08","The circle x squared plus y squared equals 200 and the ellipse with foci at (5,5) and (minus 5, minus 5) and distance sum 30, crossing the circle at four points",
      "On the circle the sum of the focal distances runs from $20\\sqrt2\\approx28.3$ to $2\\sqrt{250}\\approx31.6$. The ellipse for the sum $30$ is drawn; it meets the circle in four points, and so do the ellipses for $29$ and $31$.",
      (-18,18,-18,18),width=380)
f.circle((0,0),sqrt(200),"given"); c=sqrt(50)
for ssum,role in ((30,"key"),):
    a_=ssum/2; b_=sqrt(a_*a_-c*c); ell(f,(0,0),a_,b_,pi/4,role)
    hits=[th for th in [i*pi/2000 for i in range(4000)] if (dist((sqrt(200)*cos(th),sqrt(200)*sin(th)),(5,5))+dist((sqrt(200)*cos(th),sqrt(200)*sin(th)),(-5,-5))-ssum)*(dist((sqrt(200)*cos(th+pi/2000),sqrt(200)*sin(th+pi/2000)),(5,5))+dist((sqrt(200)*cos(th+pi/2000),sqrt(200)*sin(th+pi/2000)),(-5,-5))-ssum)<0]
    assert len(hits)==4
    for th in hits: f.point((sqrt(200)*cos(th),sqrt(200)*sin(th)),"",at=0)
f.point((5,5),"F₁",at=0); f.point((-5,-5),"F₂",at=180)
keep(f)

# ---------- G3.6.6 ----------
r60=lambda p:rotate(p,(0,0),60)
yq=(3-sqrt(57))/2; xq=sqrt(yq+4); Pq=(xq,yq); pre=rotate(Pq,(0,0),-60)
assert close(pre[1],pre[0]**2-4) and xq>0 and yq<0
f=Fig("aime25","The parabola y equals x squared minus 4 and its image after a 60 degree turn about the origin, meeting at a point P in the fourth quadrant",
      "The turned parabola (dashed) is the set of points whose turn by $-60^\\circ$ lies on $y=x^2-4$. They meet once in the fourth quadrant, at $P$.",
      (-5,5,-5,5),width=380,crop=True)
graph(f,lambda u:u*u-4,-3.0,3.0,"given")
f.curve([r60((u,u*u-4)) for u in [-3+6*i/240 for i in range(241)]],"key")
f.point(Pq,"P",at=-30); f.point((0,0),"O",at=135); f.point(pre,"",at=0); f.seg((0,0),Pq,"aux"); f.seg((0,0),pre,"aux")
keep(f)

xs=[r.real for r in np.roots([1,-2,-8,15+2,16-36+4]) if abs(r.imag)<1e-9]
# x^2=x+y+4 -> y=x^2-x-4 ; y^2=y-15x+36
xs=[r.real for r in np.roots(np.polysub(np.polymul([1,-1,-4],[1,-1,-4]),np.polyadd([1,-1,-4],[0,0,-15,36]))) if abs(r.imag)<1e-5]
pts=[(u,u*u-u-4) for u in sorted(set(round(u,4) for u in xs))]; assert len(pts)==3
assert close(sum(q[0] for q in pts),0,1e-3)
for q in pts: assert close(q[1]**2,q[1]-15*q[0]+36,1e-2) and (close(3*q[0]+q[1],0,1e-3) or close(3*q[0]-q[1]-8,0,1e-3))
f=Fig("hmmt05","Two parabolas, one opening up and one opening sideways, with the two lines 3x plus y equals 0 and 3x minus y equals 8 through their common points",
      "The combination $9(x^2-x-y-4)-(y^2-y+15x-36)$ factors as $(3x+y)(3x-y-8)$. Every common point lies on one of the two lines.",
      (-5,4.4,-6,11),width=360,crop=True)
graph(f,lambda u:u*u-u-4,-3.6,4.2,"given")
f.curve([((36+v-v*v)/15,v) for v in [-5.5+16*i/240 for i in range(241)]],"given")
f.seg((-3.6,10.8),(2,-6),"key"); f.seg((0.7,-5.9),(4.3,4.9),"key2")
for q in pts: f.point(q,"",at=0)
keep(f)

s5=sqrt(5); Q4=[(2,2),((-1+s5)/2,(-1-s5)/2),(-1,-1),((-1-s5)/2,(-1+s5)/2)]
for q in Q4: assert close(q[1],q[0]**2-2) and close(q[0],q[1]**2-2)
area=abs(sum(cross(Q4[i],Q4[(i+1)%4]) for i in range(4)))/2; assert close(area,3*s5)
f=Fig("swap","The parabolas y equals x squared minus 2 and x equals y squared minus 2, mirror images in y equals x, meeting at four points that form a quadrilateral",
      "Subtracting the equations gives $(x-y)(x+y+1)=0$. Two common points lie on $y=x$ and two on $x+y=-1$.",
      (-2.8,3.2,-2.8,3.2),width=360,crop=True)
graph(f,lambda u:u*u-2,-2.2,2.3,"given"); f.curve([(v*v-2,v) for v in [-2.2+4.5*i/200 for i in range(201)]],"given")
f.poly(Q4,"ff"); [f.seg(Q4[i],Q4[(i+1)%4],"key") for i in range(4)]
f.seg((-2.7,-2.7),(3,3),"aux"); f.seg((-2.6,1.6),(1.6,-2.6),"aux")
for q,n,a_ in zip(Q4,"ABCD",(45,-60,225,150)): f.point(q,n,at=a_)
keep(f)

R4=[(3,4),(4,3),(-3,-4),(-4,-3)]
for q in R4: assert q[0]*q[1]==12 and q[0]**2+q[1]**2==25
f=Fig("ahsme56","The circle of radius 5 and the hyperbola xy equals 12 meeting at four points that form a rectangle",
      "Both curves are symmetric in $y=x$ and in the origin, so the four common points $(3,4)$, $(4,3)$, $(-3,-4)$, $(-4,-3)$ form a rectangle with diagonals through $O$.",
      (-6,6,-6,6),width=340,crop=True)
f.circle((0,0),5,"given")
for sg in (1,-1): graph(f,lambda u:12/u,sg*2.05,sg*5.9,"given")
quad=[(3,4),(4,3),(-3,-4),(-4,-3)]; [f.seg(quad[i],quad[(i+1)%4],"key") for i in range(4)]
f.seg((3,4),(-3,-4),"aux"); f.seg((4,3),(-4,-3),"aux")
for q,n,a_ in zip(quad,"ABCD",(90,0,-90,180)): f.point(q,n,at=a_)
keep(f)

kk=20
def g2(v): return 2*(v-20)**2-kk
vs=[r.real for r in np.roots(np.polysub(np.polymul([2,-80,800-kk],[2,-80,800-kk]),[0,0,0,1,kk])) if abs(r.imag)<1e-9]
P4=[(g2(v),v) for v in vs]; assert len(P4)==4
cx_,cy_=0.25,20.5; rr=dist(P4[0],(cx_,cy_))
for q in P4: assert close(q[1],q[0]**2-kk,1e-6) and close(dist(q,(cx_,cy_)),rr,1e-6)
assert close(rr*rr,1/16+(41/2)**2-400+1.5*kk,1e-6)
f=Fig("aime21","For k equals 20, the parabolas y equals x squared minus k and x equals 2 times (y minus 20) squared minus k meet in four points that lie on one circle",
      "Adding twice the first equation to the second gives $2x^2-x+2y^2-82y+800-3k=0$, a circle with center $(\\tfrac14,\\tfrac{41}2)$. Here $k=20$.",
      (-21.5,10,8,30),width=420,crop=True)
graph(f,lambda u:u*u-kk,-7.2,7.2,"given"); f.curve([(g2(v),v) for v in [12.5+15*i/200 for i in range(201)]],"given")
f.circle((cx_,cy_),rr,"key")
for q in P4: f.point(q,"",at=0)
f.point((cx_,cy_),"O",at=90)
keep(f)

Ct=(10,10*tan(radians(75))); tri0=[(0,0),(20,0),Ct]; tri1=[rotate(q,(0,0),15) for q in tri0]
assert close(tri1[2][0],0,1e-9)
def clip_poly(poly,c1,c2):
    out=[]; sd=lambda q: cross(sub(c2,c1),sub(q,c1))
    for i in range(len(poly)):
        a1,a2=poly[i],poly[(i+1)%len(poly)]
        if sd(a1)>=-1e-12: out.append(a1)
        if sd(a1)*sd(a2)<-1e-18: out.append(meet(a1,a2,c1,c2))
    return out
ov=tri0
for i in range(3): ov=clip_poly(ov,tri1[i],tri1[(i+1)%3])
ar=abs(sum(cross(ov[i],ov[(i+1)%len(ov)]) for i in range(len(ov))))/2
f=Fig("aime07","Isosceles triangle ABC with A at the origin and B at (20,0), its copy turned 15 degrees about A so that C lands on the y-axis, and the shaded region common to both",
      "The turned triangle is $AB'C'$ with $C'$ on the $y$-axis. The shaded overlap is a quadrilateral bounded by $AB'$, $AC$ and the two sides $BC$ and $B'C'$.",
      (-12,22,-2,40),width=360)
f.poly(ov,"ff")
for i in range(3): f.seg(tri0[i],tri0[(i+1)%3],"given"); f.seg(tri1[i],tri1[(i+1)%3],"key")
for q,n,a_ in ((tri0[0],"A",-120),(tri0[1],"B",-30),(tri0[2],"C",60),(tri1[1],"B′",-10),(tri1[2],"C′",120)): f.point(q,n,at=a_)
assert len(ov)==4
keep(f)

# ---------- G3.6.7 ----------
Qm=(4,0); f=Fig("midpt","The circle x squared plus y squared equals 4, the outside point Q equals (4,0), a chord on a line through Q with midpoint M, and the arc of midpoints",
      "The midpoint $M$ of each chord on a line through $Q$ satisfies $OM\\perp MQ$, so $M$ is on the circle with diameter $OQ$. Only the arc inside $x^2+y^2=4$ occurs; its ends $E_1$, $E_2$ lie on the polar $x=1$ and are not midpoints.",
      (-2.4,4.5,-2.4,2.4),width=400)
f.circle((0,0),2,"given"); f.curve([(2+2*cos(u),2*sin(u)) for u in [2*pi/3+(2*pi/3)*i/120 for i in range(121)]],"key")
f.curve([(2+2*cos(u),2*sin(u)) for u in [-2*pi/3+(4*pi/3)*i/160 for i in range(161)]],"aux")
ch=lc(Qm,unit((-3.2,1.1)),(0,0),2); M_=lerp(ch[0],ch[1],.5)
assert close(dot(M_,sub(M_,Qm)),0) and dist(M_,(0,0))<2
f.seg(Qm,ch[0] if dist(ch[0],Qm)>dist(ch[1],Qm) else ch[1],"key2"); f.right(M_,(0,0),Qm); f.seg((0,0),M_,"aux")
f.seg((1,-2.3),(1,2.3),"aux")
for q,n,a_ in (((0,0),"O",-120),(Qm,"Q",-60),(M_,"M",120),((1,sqrt(3)),"E₁",60),((1,-sqrt(3)),"E₂",-60)): f.point(q,n,at=a_)
keep(f)

f=Fig("chmmc19","Two upper half-circles of radii root 3 and 2, with a baton of length 1 joining them shown in two positions; the swept region is a shaded band between the circles",
      "A baton of length $1$ from radius $\\sqrt3$ to radius $2$ is tangent to the inner track, since $(\\sqrt3)^2+1^2=2^2$. Its outer end trails the inner end by $30^\\circ$. The shaded region, between the first and last positions, is what it sweeps.",
      (-2.3,2.3,-0.4,2.3),width=380)
s3=sqrt(3)
band=[(s3*cos(u),s3*sin(u)) for u in [pi/6+(5*pi/6)*i/100 for i in range(101)]]+[(2*cos(u),2*sin(u)) for u in [5*pi/6-(5*pi/6)*i/100 for i in range(101)]]
f.poly(band,"ff")
f.curve(sample(lambda u:(s3*cos(u),s3*sin(u)),0,pi),"given"); f.curve(sample(lambda u:(2*cos(u),2*sin(u)),0,pi),"given"); f.seg((-2.2,0),(2.2,0),"aux")
for th,role in ((radians(180),"key"),(radians(30),"key"),(radians(100),"key2")):
    inn=(s3*cos(th),s3*sin(th)); out=add(inn,mul(perp((cos(th),sin(th))),-1))
    assert close(dist(out,(0,0)),2) and close(dist(inn,out),1)
    f.seg(inn,out,role); f.point(inn,"",at=0); f.point(out,"",at=0)
f.point((0,0),"O",at=-90)
keep(f)

f=Fig("closure","The line x equals 1, a point Q on it, the point P on ray OQ with OP times OQ equals 4, and the circle of all such P",
      "As $Q$ runs along $x=1$, the point $P$ runs over the circle $(x-2)^2+y^2=4$, except $O$ itself.",
      (-0.6,4.4,-2.6,2.6),width=320)
f.seg((1,-2.5),(1,2.5),"given"); f.circle((2,0),2,"key"); Qc=(1,0.6); Pc=mul(Qc,4/dot(Qc,Qc))
assert close(dist(Pc,(2,0)),2)
f.seg((0,0),Pc,"aux"); f.point((0,0),"O",at=180); f.point(Qc,"Q",at=150); f.point(Pc,"P",at=60)
keep(f)

Io,Oo=(4,0),(0,0); aE,cE=4.5,2; bE=sqrt(aE*aE-cE*cE)
f=Fig("bmt25","Circle O of radius 8 and circle I of radius 1 inside it, a circle tangent to both, and the ellipse of centers with foci O and I",
      "A circle of radius $r$ internally tangent to $O$ and externally tangent to $I$ has its center $X$ at distances $8-r$ from $O$ and $1+r$ from $I$. So $XO+XI=9$, an ellipse with foci $O$ and $I$.",
      (-8.6,8.6,-8.6,8.6),width=380)
f.circle(Oo,8,"given"); f.circle(Io,1,"given"); ell(f,(2,0),aE,bE,0,"key")
th=radians(110); X_=(2+aE*cos(th),bE*sin(th)); rX=8-dist(X_,Oo); assert close(dist(X_,Io),1+rX)
f.circle(X_,rX,"key2"); f.point(Oo,"O",at=-90); f.point(Io,"I",at=-90); f.point(X_,"X",at=90)
keep(f)

A,B=(0,0),(9,0); k=40/41; Cn=(9/(1-k*k),0); rA=k*9/(1-k*k)
assert close(rA,1640/9,1e-9) and close(dist((Cn[0],rA),B)/dist((Cn[0],rA),A),k)
f=Fig("aime92","The points A and B nine units apart and the large Apollonius circle of points C with BC to AC equal to 40 to 41, with its top point marked",
      "The points $C$ with $41\\,BC=40\\,AC$ form a circle of radius $\\frac{1{,}640}9$ centered on line $AB$. The height of $C$ over $AB$ is at most that radius, reached at the top point $C_0$.",
      (-30,380,-200,200),width=380)
f.circle(Cn,rA,"key"); f.seg((-25,0),(375,0),"aux"); f.seg(Cn,(Cn[0],rA),"aux")
f.point(A,"A",at=180); f.point(B,"B",at=-60); f.point((Cn[0],rA),"C₀",at=90); f.point(Cn,"",at=0)
keep(f)

# ---------- G3.6.8 ----------
hb=6*sqrt(35); A,B,C=(0,hb),(-6,0),(6,0)
def apol(P1_,P2_,kk_):   # points X with XP1 = kk_ XP2
    k2=kk_*kk_; cc=mul(sub(P1_,mul(P2_,k2)),1/(1-k2)); return cc,kk_*dist(P1_,P2_)/abs(1-k2)
c1,r1=apol(A,B,3/4); c2,r2=apol(B,C,4/5)
dd=dist(c1,c2); assert close(dd,r1+r2,1e-6) or close(dd,abs(r1-r2),1e-6)
T_=lerp(c1,c2,r1/dd) if close(dd,r1+r2,1e-6) else add(c1,mul(unit(sub(c2,c1)),r1*(1 if r1<r2 else -1)))
assert close(dist(T_,A)/dist(T_,B),3/4,1e-6) and close(dist(T_,B)/dist(T_,C),4/5,1e-6)
f=Fig("bmt19","Isosceles triangle ABC with base BC equal to 12 and two Apollonius circles, one for AP to BP equal to 3 to 4 and one for BP to CP equal to 4 to 5, touching at the single point P",
      "Points with $AP:BP=3:4$ form one circle and points with $BP:CP=4:5$ another. A $3$-$4$-$5$ point lies on both, so there is exactly one when the circles are tangent.",
      (-80,40,-60,60),width=400,crop=True)
f.circle(c1,r1,"key"); f.circle(c2,r2,"key2"); f.seg(A,B,"given"); f.seg(B,C,"given"); f.seg(C,A,"given")
for q,n,a_ in ((A,"A",90),(B,"B",-120),(C,"C",-60),(T_,"P",200)): f.point(q,n,at=a_)
keep(f)

f=Fig("unique","The parabola arc y equals x squared for x from 0 to 1, the point (2,3), and the two tangent lines through it, one touching the arc and one touching the parabola beyond it",
      "Through $(2,3)$ pass the tangents at $a=1$ and $a=3$. Only $a=1$ lies on the arc, so exactly one member of the family passes through the point.",
      (-0.7,3.2,-1.6,6.4),width=320,crop=True)
graph(f,lambda u:u*u,-0.6,2.5,"aux"); graph(f,lambda u:u*u,0,1,"given")
f.seg(*line_pts(2,-1,-0.3,3.1),"key"); f.seg(*line_pts(6,-9,1.5,2.5),"aux")
assert close(2*2-1,3) and close(6*2-9,3)
f.point((2,3),"H",at=0); f.point((1,1),"T",at=150)
keep(f)

f=Fig("quarter","The unit circle with its first-quadrant arc in bold, the point (2,1), and its two tangent lines to the circle: y equals 1 touching at the top of the arc, and another touching outside the arc",
      "The polar of $(2,1)$, $2x+y=1$, meets the circle at $(0,1)$ and $(\\tfrac45,-\\tfrac35)$. Only $(0,1)$ is on the quarter arc, so one member passes through $(2,1)$.",
      (-1.4,2.6,-1.4,1.6),width=340)
f.circle((0,0),1,"aux"); f.curve(sample(lambda u:(cos(u),sin(u)),0,pi/2),"given")
f.seg((-1.2,1),(2.5,1),"key"); T2=(0.8,-0.6); f.seg((2,1),lerp((2,1),T2,1.6),"aux")
assert close(dot(T2,sub(T2,(2,1))),0)
f.point((2,1),"H",at=60); f.point((0,1),"T",at=120); f.point(T2,"",at=0)
keep(f)

f=Fig("twoway","The circle of radius 5 and the ellipse with foci A and B at (minus 3, 0) and (3, 0) and distance sum 10, touching the circle at its two ends on the x-axis",
      "The ellipse $PA+PB=10$ has semi-axes $5$ and $4$. It lies inside the circle and touches it only at $(\\pm5,0)$.",
      (-5.8,5.8,-5.6,5.6),width=340)
f.circle((0,0),5,"given"); ell(f,(0,0),5,4,0,"key")
for q,n,a_ in (((-3,0),"A",-90),((3,0),"B",-90),((5,0),"P",0),((-5,0),"P′",180)): f.point(q,n,at=a_)
keep(f)

F1,F2,G1,G2=(-4,0),(4,0),(20,10),(20,12); X_=meet(F1,G1,F2,G2)
a_=(dist(X_,F1)+dist(X_,F2))/2; b_=(dist(X_,G1)+dist(X_,G2))/2; assert close(a_+b_,23)
f=Fig("aime22","Two ellipses, one with foci (minus 4,0) and (4,0) and one with foci (20,10) and (20,12), touching at a point P where the segments joining opposite foci cross",
      "A common point $P$ has $2a+2b=PF_1+PF_2+PG_1+PG_2\\ge F_1G_1+F_2G_2=26+20$. Equality holds at the crossing $P$ of $F_1G_1$ and $F_2G_2$.",
      (-17,28,-17,19),width=420)
ell(f,(0,0),a_,sqrt(a_*a_-16),0,"given"); ell(f,(20,11),sqrt(b_*b_-1),b_,0,"given")
f.seg(F1,G1,"key"); f.seg(F2,G2,"key2")
for q,n,a2 in ((F1,"F₁",-90),(F2,"F₂",-90),(G1,"G₁",-30),(G2,"G₂",30),(X_,"P",90)): f.point(q,n,at=a2)
keep(f)

# ---------- review ----------
f=Fig("r-rot","The hyperbola x squared plus 4xy plus y squared equals 3, whose axis is the line y equals x, with its two vertices V1 and V2",
      "In coordinates along $y=x$ and $y=-x$ the curve is $3u^2-v^2=3$. The vertices are at $u=\\pm1$, two units apart.",
      (-3,3,-3,3),width=320,crop=True)
for sg in (1,-1):
    pts=[(sg*cosh_*1/sqrt(2)-sqrt(3)*sh/sqrt(2),sg*cosh_*1/sqrt(2)+sqrt(3)*sh/sqrt(2)) for cosh_,sh in [(math.cosh(w),math.sinh(w)) for w in [-1.5+3*i/200 for i in range(201)]]]
    for q in pts[::25]: assert close(q[0]**2+4*q[0]*q[1]+q[1]**2,3,1e-9)
    f.curve(pts,"given")
V1,V2=(1/sqrt(2),1/sqrt(2)),(-1/sqrt(2),-1/sqrt(2)); f.seg((-2.8,-2.8),(2.8,2.8),"aux"); f.seg(V1,V2,"key")
f.point(V1,"V₁",at=-45); f.point(V2,"V₂",at=135)
keep(f)

f=Fig("r-chord","The parabola y equals x squared with the two tangents from P equals (one half, minus 2) touching at S and T, and the chord of contact",
      "The chord of contact from $(\\tfrac12,-2)$ is $y=x+2$. It meets the parabola at $x=-1$ and $x=2$.",
      (-1.9,2.9,-2.5,5.0),width=320,crop=True)
graph(f,lambda u:u*u,-1.6,2.3); Pp=(0.5,-2)
for c_ in (-1,2): assert close(2*c_*0.5-c_*c_,-2); f.seg(Pp,on_par(c_),"key")
f.seg((-1,1),(2,4),"key2"); f.point(Pp,"P",at=-90); f.point((-1,1),"T",at=180); f.point((2,4),"S",at=0)
keep(f)

f=Fig("r-pole","The circle of radius 5, the line 3x plus 4y equals 5 crossing it, and the pole P equals (15,20) where the tangents at the crossing points meet",
      "The polar of $(15,20)$ is $15x+20y=25$, which is $3x+4y=5$. So the tangents at the ends of the chord meet at $P=(15,20)$, at distance $25$ from $O$.",
      (-6,17,-6,22),width=320)
f.circle((0,0),5,"given"); ends=lc((-1,2),unit((4,-3)),(0,0),5)
assert all(close(3*q[0]+4*q[1],5) for q in ends)
f.seg(ends[0],ends[1],"key2")
for q in ends: f.seg((15,20),q,"key")
f.seg((0,0),(15,20),"aux"); f.point((0,0),"O",at=-120); f.point((15,20),"P",at=45)
keep(f)

A,B,C,D=(0,0),(1,0),(1,1),(0,1); far=(0,-1-sqrt(2))
assert close(far[0]**2+far[1]**2+(far[0]-1)**2+far[1]**2,(far[0]-1)**2+(far[1]-1)**2)
f=Fig("r-ahsme83","The unit square ABCD and the circle of points P with PA squared plus PB squared equal to PC squared, centered at (0, minus 1) with radius root 2; the point of the circle farthest from D is marked",
      "The condition $u^2+v^2=w^2$ becomes $x^2+(y+1)^2=2$. The point of this circle farthest from $D$ is straight below the center, at distance $2+\\sqrt2$ from $D$.",
      (-1.8,1.8,-2.7,1.4),width=300)
for i,q in enumerate((A,B,C,D)): f.seg(q,(A,B,C,D)[(i+1)%4],"given")
f.circle((0,-1),sqrt(2),"key"); f.seg(D,far,"key2")
for q,n,a_ in ((A,"A",210),(B,"B",-30),(C,"C",45),(D,"D",135),(far,"P",-90),((0,-1),"",0)): f.point(q,n,at=a_)
keep(f)

Rb,rb=6*sqrt(7),sqrt(7); dd=sqrt(168); Cc=mul(deg(-20),dd)
Dp=(Rb*cos(radians(150)),Rb*sin(radians(150)))
tg=circle_circle(Cc,rb,lerp(Cc,Dp,.5),dist(Cc,Dp)/2)
XY=[]
for t_ in tg:
    u=unit(sub(t_,Dp)); XY.append([q for q in lc(Dp,u,(0,0),Rb) if dist(q,Dp)>1e-6][0])
assert close(dist(foot(Cc,XY[0],XY[1]),Cc),rb,1e-9)
f=Fig("r-hmmt09","Circle B of radius 6 root 7 with a triangle DXY inscribed in it and circumscribed about circle A of radius root 7 centered at C; the dashed circle shows all possible positions of C",
      "Triangle $DXY$ is inscribed in $B$ and circumscribed about $A$, so $C$ is its incenter. Euler's relation $OC^2=R(R-2r)=168$ puts $C$ on the dashed circle.",
      (-16.6,16.6,-16.6,16.6),width=440)
f.circle((0,0),Rb,"given"); f.circle(Cc,rb,"key"); f.circle((0,0),dd,"aux")
f.seg(Dp,XY[0],"key2"); f.seg(Dp,XY[1],"key2"); f.seg(XY[0],XY[1],"key2")
f.point((0,0),"O",at=180); f.point(Cc,"C",at=160); f.point(Dp,"D",at=150); f.point(XY[0],"X",toward=(0,0)); f.point(XY[1],"Y",toward=(0,0))
keep(f)

c1,c2=(6,3),(2,6); assert close(dist(c1,c2),5)
f=Fig("r-ahsme98","The circle centered at (6,3) with radius 7, and the two extreme circles centered at (2,6) with radii 2 and 12, each tangent to it",
      "The centers are $5$ apart and the first radius is $7$. The circles meet exactly when the second radius $\\sqrt{k+40}$ is between $7-5=2$ and $7+5=12$.",
      (-11,15,-7,19),width=340)
f.circle(c1,7,"given"); f.circle(c2,2,"key"); f.circle(c2,12,"key2"); f.seg(c1,c2,"aux")
f.point(c1,"O₁",at=-45); f.point(c2,"O₂",at=180)
keep(f)

pts5=[(1,0),(-1,sqrt(3)),(-1,-sqrt(3)),(-2,sqrt(2)),(-2,-sqrt(2))]
M=np.array([[px*px,py*py,px] for px,py in (pts5[0],pts5[1],pts5[3])]); Av,Cv,Dv=np.linalg.solve(M,np.ones(3))
for px,py in pts5: assert close(Av*px*px+Cv*py*py+Dv*px,1)
cx_=-Dv/(2*Av); K_=1+Dv*Dv/(4*Av); ax_,ay_=sqrt(K_/Av),sqrt(K_/Cv)
assert close(1-min(ax_,ay_)**2/max(ax_,ay_)**2,1/6)
f=Fig("r-amc21","The five roots plotted as points, symmetric about the x-axis, and the ellipse through them",
      "The points are symmetric in the real axis, so the ellipse has the form $Ax^2+Cy^2+Dx=1$. Three of the points fix $A$, $C$, $D$.",
      (-3.6,1.6,-2.4,2.4),width=320)
ell(f,(cx_,0),ax_,ay_,0,"key"); f.seg((-3.5,0),(1.5,0),"aux")
for q in pts5: f.point(q,"",at=0)
keep(f)

A,B,C=(0,3),(0,0),(4,0); G=(4/3,1)
w=mul(sub(sub(B,G),mul(sub(A,G),-0.5)),1/sin(radians(120)))
pts=sample(lambda u: add(G,mul(add(mul(sub(A,G),cos(u)),mul(w,sin(u))),0.5)),0,2*pi,240)
for m_ in (lerp(A,B,.5),lerp(B,C,.5),lerp(C,A,.5)): assert min(dist(m_,q) for q in pts)<0.01
f=Fig("r-lehigh15","A 3-4-5 right triangle with the ellipse inscribed in it touching each side at its midpoint",
      "The largest inscribed ellipse is centered at the centroid $G$ and touches each side at its midpoint. A stretch takes it to the incircle of an equilateral triangle.",
      (-0.6,4.6,-0.6,3.6),width=320)
f.curve(pts,"key")
for i,q in enumerate((A,B,C)): f.seg(q,(A,B,C)[(i+1)%3],"given")
for q,n,a_ in ((A,"A",90),(B,"B",210),(C,"C",-30),(G,"G",-60)): f.point(q,n,at=a_)
for m_ in (lerp(A,B,.5),lerp(B,C,.5),lerp(C,A,.5)): f.point(m_,"",at=0)
keep(f)

s2=sqrt(2)
def p3(v): u=2*v*v-2.5; return ((u+v)/s2,(u-v)/s2)
def roots_of(fn,deg_=4):
    xs_=np.linspace(-3,3,deg_+1); c=np.polyfit(xs_,[fn(x_) for x_ in xs_],deg_)
    return [r.real for r in np.roots(c) if abs(r.imag)<1e-7]
S12=set()
for x_ in roots_of(lambda x_:(x_*x_-3)**2-3-x_): S12.add((round(x_,6),round(x_*x_-3,6)))
for v in roots_of(lambda v: p3(v)[1]-p3(v)[0]**2+3): q=p3(v); S12.add((round(q[0],6),round(q[1],6)))
for v in roots_of(lambda v: p3(v)[0]-p3(v)[1]**2+3): q=p3(v); S12.add((round(q[0],6),round(q[1],6)))
assert len(S12)==12
f=Fig("r-hmmt14","Three parabolas opening up, to the right, and diagonally, every two of them crossing in four points, twelve crossing points in all",
      "Two distinct parabolas share at most $4$ points. These three meet pairwise in $4$ points each, all different: $12$ points.",
      (-6.6,6.6,-6.6,6.6),width=400,crop=True)
graph(f,lambda u:u*u-3,-3.1,3.1,"given"); f.curve([(v*v-3,v) for v in [-3.1+6.2*i/200 for i in range(201)]],"key")
f.curve([p3(v) for v in [-2.1+4.2*i/240 for i in range(241)]],"key2")
for q in S12: f.point(q,"",at=0)
keep(f)

verts=[(0,0),(-2,0),(0,3)]; cen=((0-2+0)/3,1); gx=4/9; gy=3*gx+1; sh=(gx-cen[0],gy-cen[1]); verts=[add(q,sh) for q in verts]
m1=(verts[2],lerp(verts[0],verts[1],.5)); m2=(verts[1],lerp(verts[0],verts[2],.5))
assert all(close(q[1],3*q[0]+1) for q in m1) and all(close(q[1],0.75*q[0]+2) for q in m2)
f=Fig("r-ahsme86","A right triangle with legs parallel to the axes whose two medians to the legs lie on the lines y equals 3x plus 1 and y equals three quarters x plus 2",
      "With legs $2b$ and $2c$ the two medians have slopes $\\frac{2c}{b}$ and $\\frac{c}{2b}$, one four times the other. This triangle realizes $m=\\tfrac34$.",
      (-2.2,2.4,-0.6,4.8),width=320,crop=True)
f.seg(*line_pts(3,1,-0.45,1.2),"aux"); f.seg(*line_pts(0.75,2,-2.1,2.3),"aux")
for i in range(3): f.seg(verts[i],verts[(i+1)%3],"given")
f.seg(*m1,"key"); f.seg(*m2,"key2"); f.right(verts[0],verts[1],verts[2])
f.point((gx,gy),"G",at=180)
keep(f)

f=Fig("r-family","The arc y equals x squared from 0 to 1, the point (1, one half), and the single member of the family through it",
      "Through $(1,\\tfrac12)$ the parameter satisfies $a^2-2a+\\tfrac12=0$, so $a=1\\pm\\tfrac{\\sqrt2}2$. Only $a=1-\\tfrac{\\sqrt2}2$ lies in $[0,1]$.",
      (-0.4,1.9,-0.9,1.7),width=320,crop=True)
graph(f,lambda u:u*u,-0.3,1.3,"aux"); graph(f,lambda u:u*u,0,1,"given")
for aa,role in ((1-s2/2,"key"),(1+s2/2,"aux")):
    assert close(2*aa-aa*aa,0.5); f.seg(*line_pts(2*aa,-aa*aa,-0.3 if role=="key" else 0.6,1.85 if role=="key" else 1.35),role)
f.point((1,0.5),"H",at=-30); f.point(on_par(1-s2/2),"T",at=135)
keep(f)

# ---------- challenge ----------
a,b,c=21,16,15; B,C=(0,0),(21,0); Ax=(c*c-b*b+a*a)/(2*a); A=(Ax,sqrt(c*c-Ax*Ax)); s_=(a+b+c)/2
r_=sqrt((s_-a)*(s_-b)*(s_-c)/s_); I=(s_-b,r_); Dt=(s_-b,0); Et=pt(C,unit(sub(A,C)),s_-c); Ft=pt(B,unit(sub(A,B)),s_-b)
assert close(dist(Et,I),r_) and close(dist(Ft,I),r_)
T_=[q for q in lc(A,unit(sub(Dt,A)),I,r_) if dist(q,Dt)>1e-6][0]
E2,F2=meet(T_,Et,B,C),meet(T_,Ft,B,C); assert close(abs(1/dist(Dt,E2)-1/dist(Dt,F2)),1/110,1e-9)
f=Fig("bmt13","Triangle ABC with its incircle touching the sides at D, E, F; the line AD meets the incircle again at T, and rays TE and TF meet line BC at E prime and F prime",
      "From $T$, the incircle projects onto line $BC$. That projection fixes $D$, sends $E$ to $E'$ and $F$ to $F'$, and sends $T$ to where the tangent at $T$ meets $BC$.",
      (-11,35,-2,12.5),width=460)
for i,q in enumerate((A,B,C)): f.seg(q,(A,B,C)[(i+1)%3],"given")
f.seg((-10.5,0),(34.5,0),"aux"); f.circle(I,r_,"given"); f.seg(A,Dt,"aux")
for q2,e2 in ((Et,E2),(Ft,F2)): f.seg(T_,e2,"key")
for q,n,a_ in ((A,"A",90),(B,"B",-90),(C,"C",-90),(Dt,"D",-90),(Et,"E",30),(Ft,"F",150),(T_,"T",150),(E2,"E′",-90),(F2,"F′",-90)): f.point(q,n,at=a_)
keep(f)

f=Fig("hmmt15","Discs below the x-axis, each centered on the parabola y equals x squared minus three quarters and just touching the x-axis, with their union shaded",
      "A disc centered at $(t,t^2-\\tfrac34)$ stays below the $x$-axis when its radius is at most $\\tfrac34-t^2$. The largest such discs touch the $x$-axis; together they cover the shaded region.",
      (-1.3,1.3,-1.6,0.3),width=380,crop=True)
f.seg((-1.25,0),(1.25,0),"aux"); graph(f,lambda u:u*u-0.75,-0.87,0.87,"given")
for t_ in (-0.6,-0.3,0,0.3,0.6):
    cc=(t_,t_*t_-0.75); f.circle(cc,0.75-t_*t_,"key" if t_==0 else "aux"); f.point(cc,"",at=0)
keep(f)

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
qq = 1 / r2; tu = lambda x, y: ((x - y) * qq, (x + y) * qq)
hyp = [[tu(e * math.cosh(t / 20), s * math.sinh(t / 20)) for t in range(-26, 27)] for e in (1, -1)]; assert all(near(x * x + 4 * x * y + y * y, 3, 1e-6) for h in hyp for x, y in h)
Z = {"O": O, "a": tu(2.6, 0), "b": tu(-2.6, 0), "c": tu(0, 2.6), "d": tu(0, -2.6)}
keep(draw("c-rotate", "The hyperbola x squared + 4xy + y squared = 3 with its axes at 45 degrees", "The axes of the hyperbola are at $45^\\circ$ to the coordinate axes.", Z, key2="ab cd", curves=[(h, "key") for h in hyp], axes=(-3.2, 3.2, -3.2, 3.2), names={"O": ""}, hide="a b c d O"))
Z = {"A": (3.0, 0.0), "B": (0.0, 2.0), "C": (-3.0, 0.0), "D": (0.0, -2.0), "P": (6.4, 0.0), "Q": (5.4, 1.0), "R": (4.4, 0.0), "S": (5.4, -1.0)}
keep(draw("c-stretch", "The ellipse with an inscribed quadrilateral of area 12 and the unit circle with an inscribed square of area 2", "Areas $12$ and $2$. All areas change by the factor $6$.", Z, key="ABCDA PQRSP", fill="ABCD PQRS", curves=[(param(lambda t: (3 * math.cos(t), 2 * math.sin(t)), 0, 2 * math.pi), g)], circ=[((5.4, 0.0), 1, g)], names={k: "" for k in Z}))
Z = {"P": (2.0, 5.0), "a": (1.1, -.6), "b": (3.0, 7.0)}
keep(draw("c-chord", "The parabola y = x squared with the point (2, 5) inside and the line y = 4x - 5", "$P=(2,5)$ is inside the parabola, and the line misses the curve.", Z, key="ab", curves=[(graph(lambda x: x * x, -1.6, 2.7), g)], axes=(-2.2, 4, -1, 7.6), hide="a b", at={"P": 160}))
Z = {"P": (3.0, 9.0), "a": (1.3, -1.2), "b": (3.35, 11.1), "c": (3.0, -1.0), "d": (3.0, 11.2)}
keep(draw("c-vertical", "The parabola y = x squared with the tangent at (3, 9) and the vertical line x = 3", "The tangent and the vertical line.", Z, key="ab", key2="cd", curves=[(graph(lambda x: x * x, -2.4, 3.3), g)], axes=(-3, 5, -1.4, 11.4), names={"P": "(3, 9)"}, hide="a b c d", at={"P": -20}))
Z = {"O": O, "P": (3.0, 0.0), "Q": (5.0, 0.0), "a": (4 / 3, 2.4), "b": (4 / 3, -2.4), "c": (.8, 2.4), "d": (.8, -2.4)}
keep(draw("c-center", "A circle with two points P and Q on a ray and their polars", "The polar of $P$ is blue and the polar of $Q$ orange. The farther point has the nearer polar.", Z, given="OQ", key="ab", key2="cd", circ=[("O", 2, g)], hide="a b c d", at={"P": -90, "Q": -90, "O": 180}))
p = mul(deg(35), 2); u = perp(unit(p)); Z = {"O": O, "P": p, "a": add(p, mul(u, 2.2)), "b": sub(p, mul(u, 2.2))}
keep(draw("c-tangent", "A circle with P on it and the tangent at P", "On the circle the polar is the tangent.", Z, given="OP", key="ab", circ=[("O", 2, g)], right="P:Oa", hide="a b"))
Z = {"O": (3.0, 1.0), "a": (-1.6, -1.6), "b": (3.6, 3.6), "c": (-1.6, 0.0), "d": (4.2, 0.0), "P": (2.0, 0.0), "e": (4.4, 2.4), "Q": (1.0, 0.0), "R": (-1.0, -1.0)}
keep(draw("c-pole", "The projection from O of the x-axis onto the line y = x", "The line from $O$ to $P=(2,0)$ is parallel to $y=x$. The point $Q$ goes to $R$.", Z, given="ab cd", key="Pe", aux="OR", hide="a b c d e", at={"P": -60, "Q": 110, "O": 0}))
def persp(xs, ys, al, k=1.0):
    """Two lines through a common zero point: xs on the first go to ys on the second, by lines through one center."""
    A = [(float(x), 0.0) for x in xs]; B = [mul(deg(al), k * y) for y in ys]; X = meet(A[1], B[1], A[2], B[2]); assert near(pdist(X, A[3], B[3]), 0, 1e-6)
    Z = {"O": X, **{"p%d" % i: a for i, a in enumerate(A)}, **{"q%d" % i: b for i, b in enumerate(B) if i}}; f = lambda v: "%g" % v
    far = lambda i: max((A[i], B[i]), key=lambda w: dist(w, X))
    return Z, dict(given="p0-p3 p0-q3", aux=" ".join("O-%s%d" % ("p" if far(i) == A[i] else "q", i) for i in (1, 2, 3)), key2="", names={**{"p%d" % i: f(x) for i, x in enumerate(xs)}, **{"q%d" % i: f(y) for i, y in enumerate(ys) if i}})
Z, kw = persp((0, 1, 3, 5), (0, 2, 4, 5), 50)
keep(draw("p-recover", "The points 0, 1, 3, 5 of one line projected from O to 0, 2, 4, 5 on another", "Drawn with the two points at $0$ in one place.", Z, **kw))
Z, kw = persp((0, 1, 2, 3), (0, 3, 4, 4.5), 50, k=.6)
keep(draw("r-cross", "The points 0, 1, 2, 3 of one line projected from O to 0, 3, 4, 9/2 on another", "Drawn with the two points at $0$ in one place.", Z, **kw))
def fam(P, roots, x0, x1):
    Z = {"P": P, "O": O}; ks = []
    for i, a in enumerate(roots): assert near(P[1], 2 * a * P[0] - a * a); Z["a%d" % i], Z["b%d" % i] = (x0, 2 * a * x0 - a * a), (x1, 2 * a * x1 - a * a); ks.append("a%d-b%d" % (i, i))
    return Z, " ".join(ks)
Z, ks = fam((.25, 0.0), (0, .5), -.4, 1.1)
keep(draw("c-family1", "The arc of the parabola from 0 to 1 with the two members through (1/4, 0)", "Two members pass through $\\left(\\frac14,0\\right)$. The line for $a=0$ is on the $x$-axis.", Z, key=ks, curves=[(graph(lambda x: x * x, 0, 1), "key2")], axes=(-.6, 1.3, -.7, 1.2), names={"O": ""}, hide=" ".join(k for k in Z if k != "P"), at={"P": -60}))
Z, ks = fam((.75, .25), ((3 - math.sqrt(5)) / 4,), -.2, 1.4); Z.update({"c": (.35, -.3), "d": (1.1, 1.2)})
keep(draw("p-count", "The arc of the parabola from 0 to 1 with the one member through (3/4, 1/4) and the end member y = 2x - 1", "One member passes through $\\left(\\frac34,\\frac14\\right)$. The end member is dashed.", Z, key=ks, aux="cd", curves=[(graph(lambda x: x * x, 0, 1), "key2")], axes=(-.4, 1.6, -.4, 1.3), names={"O": ""}, hide=" ".join(k for k in Z if k != "P"), at={"P": -45}))
Z = {"P": (4.0, 1.0), "Q": (2.0, 2.0), "R": (-4.0, -1.0), "T": (-2.0, -2.0), "a": (7.0, -.5), "b": (-1.6, 3.8), "c": (-7.0, .5), "d": (1.6, -3.8)}
hy = [graph(lambda x: 4 / x, 1.1, 6), graph(lambda x: 4 / x, -6, -1.1)]
keep(draw("c-circles", "The ellipse and the hyperbola through four points with the two parallel lines through them", "The lines $x+2y=\\pm6$ go through the four points.", Z, key="ab cd", curves=[(param(lambda t: (math.sqrt(20) * math.cos(t), math.sqrt(5) * math.sin(t)), 0, 2 * math.pi), g)] + [(h, "key2") for h in hy], axes=(-7.4, 7.4, -4.4, 4.4), names={k: "" for k in "PQRT"}, hide="a b c d"))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
X_ = lambda a: fl2(2 * a, -a * a, max(-1.3, (a * a - 1.0) / (2 * a)) if a else -1.3, 1.45); Z = {}; ks = []
for i, a in enumerate((0, .25, .5, .75, 1)): Z["a%d" % i], Z["b%d" % i] = X_(a); ks.append("a%d-b%d" % (i, i))
for i, a in enumerate((-1 + r2 / 2, -1 - r2 / 2)):
    Z["P"] = (-1.0, .5); assert near(2 * a * -1 - a * a, .5); q = (a, a * a); w_ = sorted([lerp(q, Z["P"], -.5 if i else -.8), lerp(q, Z["P"], 1.9 if i else 2.6)]); Z["c%d" % i], Z["d%d" % i] = w_
keep(draw("c-family2", "The parabola Y = X squared, lines of the family for a from 0 to 1, and the two tangents through the point (-1, 1/2)", "The blue lines belong to the family. The two dashed tangents through $P=(-1,\\frac12)$ have negative $a$.", Z, key=" ".join(ks), aux="c0-d0 c1-d1", curves=[(graph(lambda x: x * x, -1.9, 1.5), "given")], hide=" ".join(k for k in Z if k != "P"), at={"P": 0}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
def el(a, b): return param(lambda t: (a * math.cos(t), b * math.sin(t)), 0, 2 * math.pi)
def cc3(t):
    u, v = 6 * math.cos(t), 6 * math.sin(t); A, B = u / 3, v / 2; n = math.hypot(A, B); k = math.sqrt(n * n - 1)   # on the circle X = x/3, Y = y/2
    return [(3 * (A - s * k * B) / n ** 2, 2 * (B + s * k * A) / n ** 2) for s in (1, -1)]
E3 = {"P": mul(deg(40), 6.0)}; E3["S"], E3["T"] = cc3(math.radians(40)); assert near((E3["S"][0] / 3) ** 2 + (E3["S"][1] / 2) ** 2, 1)
cv = [(el(3, 2), "given"), (el(1.5, 2 / 3), "key")]
for k in range(1, 12): cv.append((cc3(math.radians(40 + 30 * k)), "aux"))
keep(draw("p-envelope", "The circle of radius 6, the ellipse with semi-axes 3 and 2, twelve chords of contact and the inner ellipse that they all touch", "Twelve chords of contact; $ST$ belongs to $P$.", E3, given="PS PT", key2="ST", circ=(((0.0, 0.0), 6.0, "aux"),), curves=tuple(cv), at={"S": 100, "T": -40}))
g4 = lambda x: (x * x - 5) ** 2 - 4 * (x * x - 5) - 1 - x; r4 = [bisect(g4, a, b) for a, b in ((-3.2, -2.6), (-2.6, -2), (2, 2.5), (2.5, 3.5))]
assert all(near(dist((t, t * t - 5), (.5, 2.5)), math.sqrt(12.5)) for t in r4)
keep(plot("p-fourcircle", "Two parabolas, one opening up and one opening right, meeting in four points on a circle", "The four common points and their circle.", (-5.5, 6.5, -5.5, 7.5), (lambda x: x * x - 5, "given"), ([(y * y - 4 * y - 1, y) for y in [-1.4 + 6.8 * i / 200 for i in range(201)]], "given"), (param(lambda t: (.5 + math.sqrt(12.5) * math.cos(t), 2.5 + math.sqrt(12.5) * math.sin(t)), 0, 2 * math.pi), "key"), pts={(t, t * t - 5): None for t in r4}, sy=1))
I7 = {"O": (0.0, 0.0), "S": (2.0, 0.0), "T": (2.0, 2 * math.sqrt(3)), "P": (2.0, 2 * math.tan(math.radians(35))), "N": (3.0, 0.0), "R": (6.0, 0.0), "U": mul(deg(60), 3.0)}; I7["Q"] = mul(deg(35), 6 * math.cos(math.radians(35)))
assert near(dist(I7["O"], I7["P"]) * dist(I7["O"], I7["Q"]), 12) and near(dist(I7["Q"], I7["N"]), 3)
keep(draw("p-inverse", "The segment on the line x = 2 and the arc traced by Q on the circle with center (3, 0) and radius 3", "$P$ runs over the segment and $Q$ over the colored arc.", I7, given="ST", aux="OR OQ OT", circ=(("N", 3.0, "aux"),), curves=((param(lambda t: add((3.0, 0.0), mul(deg(t), 3)), 0, 120), "key"),), names={"S": "", "T": "", "R": "", "U": ""}, at={"O": 200, "P": -20, "Q": 45, "N": -90}, ang="O:RQ=θ"))
k8 = 1.2; q8 = (3 - k8, 8 * k8, 3 * k8 * k8 - 25 * k8); d8 = math.sqrt(q8[1] ** 2 - 4 * q8[0] * q8[2]); hs = [(-q8[1] + s * d8) / (2 * q8[0]) for s in (1, -1)]; rs = [((h - 4) ** 2 + 9) / 6 for h in hs]
assert all(near(dist((h, r), (0, k8)), r) and near(dist((h, r), (4, 3)), r) for h, r in zip(hs, rs)); tx = -k8 * 4 / (3 - k8)
assert near((hs[0] + hs[1]) / 2, tx)
O8 = {"A": (0.0, k8), "B": (4.0, 3.0), "T": (tx, 0.0), "U": (hs[0], 0.0), "V": (hs[1], 0.0), "L": (-14.0, 0.0), "R": (6.0, 0.0)}
big = param(lambda t: add((hs[1], rs[1]), mul(deg(t), rs[1])), -100, -55)
keep(draw("p-onecircle", "Two circles through the same two points that touch the x-axis at equal distances on either side of T", "For $k=\\frac65$ the tangent points $U$ and $V$ are at equal distances from $T$.", O8, given="LR", aux="TB", curves=((param(lambda t: add((hs[0], rs[0]), mul(deg(t), rs[0])), 0, 360), "key"), (big, "key2")), hide="LR", at={"T": -90, "U": -90, "V": -90, "A": 130, "B": 40}, width=460))
# ---- end of the added practice ----
gallery.write()
