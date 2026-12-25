"""G3.4. Direct similarities of ordered segments, spiral centers, fixed points, compositions, indirect maps and hidden correspondences."""
import math, re
from math import sqrt, cos, sin, radians, atan2, pi
from figlib import add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, on_circle, circle_circle, line_circle
from geometry3 import Gallery, close, cross, meet, rotate, circum

gallery=Gallery(4)
def draw(*args, **kw):
    """Draw, and if a label finds no clear place, try other preferred directions for that label."""
    prefs=dict(kw.pop('prefs',None) or {})
    tried={}
    while True:
        try:
            return gallery.draw(*args, prefs=prefs, **kw)
        except AssertionError as e:
            m=re.search(r"no clear place for label '(.)'",str(e))
            if not m: raise
            k=m.group(1); n=tried.get(k,0)
            if n>=12: raise
            tried[k]=n+1; prefs[k]=30*n+15
def direct(a,b,c,d):
    """The direct similarity taking a to c and b to d."""
    u,v=sub(b,a),sub(d,c); n=dot(u,u)
    p,q=dot(u,v)/n,cross(u,v)/n
    return lambda X: add(c,(p*(X[0]-a[0])-q*(X[1]-a[1]),q*(X[0]-a[0])+p*(X[1]-a[1])))
def reflect(X,a,b):
    f=foot(X,a,b); return sub(mul(f,2),X)
def area(a,b,c): return abs(cross(sub(b,a),sub(c,a)))/2
def newton(fun,x0,steps=60,h=1e-7):
    """One-variable Newton iteration with a numerical derivative."""
    x=x0
    for _ in range(steps):
        fx=fun(x); d=(fun(x+h)-fx)/h
        x-=fx/d
    assert abs(fun(x))<1e-9
    return x

# ---------- opening: a map lying on a smaller copy of itself ----------
A,B,C,D=(0,0),(12,0),(12,12),(0,12)
f=direct(A,B,(8,2),(8,8))
E,F,G,H=[f(p) for p in (A,B,C,D)]
S=(28/5,24/5); assert close(dist(f(S),S),0)
draw('open','A map and its turned, halved copy','The copy is the large map turned a quarter-turn and halved. Corner $A$ of the large map is printed at $E$, and $B$ at $F$.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,G=G,H=H,S=S),'ABCDA','EFGHE','','',prefs={'S':200})

# ---------- G3.4.1 ----------
A,B,E,C,D=(0,0),(4,0),(2,3),(1,2),(3,6)
f=direct(A,B,C,D); Fd=f(E); Gm=f(reflect(E,A,B))
assert close(dist(Fd,(-1,5.5)),0) and close(dist(Gm,(5,2.5)),0)
draw('mirror','Two triangles on the same segment $CD$','Both $CDF$ and $CDG$ have the side lengths of $ABE$ scaled by $\\sqrt5/2$. Only $CDF$ has the same orientation as $ABE$.',
     dict(A=A,B=B,E=E,C=C,D=D,F=Fd,G=Gm),'ABEA','CDFC','CGD','',prefs={'G':0,'F':180})

# ---------- G3.4.2 ----------
A,B,C,D,X=(0,0),(2,0),(1,1),(1,5),(1,0)
S=(-0.2,0.6); k1=circum(A,C,X); k2=circum(B,D,X)
assert close(dist(S,k1),dist(A,k1)) and close(dist(S,k2),dist(B,k2))
draw('center','Two angle circles through the crossing of the supports','The circle through $A$, $C$, $X$ and the circle through $B$, $D$, $X$ meet again at the center $S$.',
     dict(A=A,B=B,C=C,D=D,X=X,S=S),'AB XD','SA SC','SB SD','',circles=[(k1,dist(A,k1),'aux'),(k2,dist(B,k2),'aux')],prefs={'X':300,'S':180,'C':0})
A,B,C,D,H=(0,0),(2,0),(1,3),(5,3),(-1,-3)
draw('parallel','Parallel supports pointing the same way','Lines $AC$ and $BD$ meet at the center $H$, and $HC=2HA$.',
     dict(A=A,B=B,C=C,D=D,H=H),'AB CD','','','HC HD',prefs={'H':270})
A,B,C,E,K=(0,0),(2,0),(1,3),(-3,3),(1/3,1)
assert close(cross(sub(C,A),sub(K,A)),0) and close(cross(sub(E,B),sub(K,B)),0)
draw('opposite','Parallel supports pointing opposite ways','The image $CE$ runs the other way, so the center $K$ lies between $A$ and $C$.',
     dict(A=A,B=B,C=C,E=E,K=K),'AB CE','','','AC BE',prefs={'K':0})

# ---------- G3.4.3 ----------
A,B,C,D=(0,0),(2,0),(1,1),(1,5)
S,T=(-0.2,0.6),(2.2,0.6)
draw('two','Two candidate centers','One candidate is the center for $A\\to C$, $B\\to D$; the other serves the reversed pairing.',
     dict(A=A,B=B,C=C,D=D,S=S,T=T),'AB CD','SA SC','TA TC','',prefs={'S':180,'T':0,'C':45})
c=(5,5+5*sqrt(2)); P0=(5,0); Q=(-5*sqrt(2),5+5*sqrt(2))
draw('aime08','The fixed point of the move','After $150$ moves the particle has turned $270^\\circ$ about $S$, from $P$ to $Q$.',
     dict(O=(0,0),P=P0,S=c,Q=Q),'OP','SP SQ','','',right='PSQ',prefs={'O':225})

# ---------- G3.4.4 ----------
O,Q,X,Y,Z=(0,0),(2,0),(1,1),(-1,1),(3,3)
draw('chain','A quarter-turn and a quarter-turn back','Turning $X$ a quarter-turn about $O$ gives $Y$; turning $Y$ a quarter-turn back about $Q$ gives $Z$, and $XZ$ is a translation.',
     dict(O=O,Q=Q,X=X,Y=Y,Z=Z),'OQ','XZ','','OX OY QY QZ',right='XOY YQZ',prefs={'O':270,'Q':270})
P0,Q0=(0,0),(1,0); P1=(1.5,sqrt(3)/2)
draw('amc26','Where Polly ends','Polly finishes at her position after her first move, $\\sqrt3$ from her start.',
     dict(P=P0,Q=Q0,F=P1),'PQ','PF','','QF',lengths=[('PQ','1',-1),('QF','1',-1),('PF','\\sqrt3',1)])

# ---------- G3.4.5 ----------
A,B,E,C,D=(0,0),(4,0),(2,2),(6,0),(6,4)
draw('reflected','The reflected placement is the valid one','Only $F$ is on the right of line $CD$; the direct image $G$ is on the left.',
     dict(A=A,B=B,E=E,C=C,D=D,F=(8,2),G=(4,2)),'ABEA','CDFC','','CG DG',prefs={'G':90})
draw('glide','A glide reflection applied twice','Each step reflects in the axis and moves $2$ along it, so $P$ goes to $Q$ and then to $R$, a translation by $4$.',
     dict(P=(0,1),Q=(2,-1),R=(4,1),a=(-1,0),b=(5,0)),'ab','PQR','','')
Pp=(-1,4); P1=reflect(Pp,(0,0),(1,5)); assert close(dist(P1,(32/13,43/13)),0)
draw('fall21','Two reflections in lines through the origin','Reflecting in $\\ell$ and then in $m$ turns every point by twice the angle from $\\ell$ to $m$.',
     dict(O=(0,0),P=Pp,Q=P1,R=(4,1),a=(-0.8,-4),b=(0.95,4.75),c=(-3,-2),d=(5.4,3.6)),'ab cd','OP OR','','PQ QR',prefs={'O':300})
a=sqrt(16/sqrt(7)); bb,cc=a/sqrt(2),a/2
Bv,Cv=(0,0),(a,0); xa=(a*a+cc*cc-bb*bb)/(2*a); Av=(xa,sqrt(cc*cc-xa*xa))
def image(U,W,X,Up,Wp,flip): return direct(U,W,Up,Wp)(reflect(X,U,W) if flip else X)
found=None
for f1 in (0,1):
    for f2 in (0,1):
        Dv=image(Av,Cv,Bv,Bv,Cv,f1); Ev=image(Av,Bv,Cv,Cv,Bv,f2)
        if Dv[1]<0 and Ev[1]<0: found=(Dv,Ev)
Dv,Ev=found
Fv=meet(Bv,add(Bv,perp(sub(Cv,Dv))),Cv,add(Cv,perp(sub(Ev,Bv))))
Hv=(Fv[0],-Fv[1])
assert close(area(Bv,Dv,Cv),2) and close(area(Cv,Bv,Ev),4) and close(dist(Av,Fv),11/7**0.75)
draw('chmmc','Triangles reflected across $BC$','$CD$ is the reflection of line $CA$ in $BC$, and $BE$ is the reflection of line $BA$. The point $F$ is the reflection of the orthocenter $H$.',
     dict(A=Av,B=Bv,C=Cv,D=Dv,E=Ev,F=Fv,H=Hv),'ABCA BDC CEB','AF','','BF CF BH CH',prefs={'H':90})

# ---------- G3.4.6 and the problems ----------
# 2021 HMMT February Geometry 7 with r = 13
O,Aa=(0,0),(30,0); rr=13
def gap(th):
    Bp=(rr*cos(th),rr*sin(th)); Cp=rotate(Aa,Bp,90); return dist(Cp,O)-rr
th=newton(gap,1.2); Bp=(rr*cos(th),rr*sin(th)); Cp=rotate(Aa,Bp,90)
Op=rotate(Aa,O,0); Op=add(O,(0,30)) if close(dist(Cp,(0,30)),rr*sqrt(2)) else (0,-30)
assert close(dist(Cp,Op),rr*sqrt(2))
draw('hmmt7','The circle that $C$ runs along','As $B$ moves on $\\Gamma$, the point $C$ moves on a circle of radius $r\\sqrt2$ whose center $P$ is $30$ from $O$.',
     dict(O=O,A=Aa,B=Bp,C=Cp,P=Op),'OA','AB BC','','OP',circles=[(O,rr,'given'),(Op,rr*sqrt(2),'aux')],right='ABC')
# 2021 HMMT February Geometry 5
hh=sqrt(21**2-100); Ap,Ep,Fp=(0,0),(-10,-hh),(10,-hh)
def solveC(lam):
    Bp,Dp=mul(Ep,lam),mul(Fp,lam)
    Cs=circle_circle(Bp,3,Dp,4); Cs=[q for q in Cs if q[1]<Bp[1]]
    return Bp,Dp,Cs[0]
def cyc(lam):
    Bp,Dp,Cp=solveC(lam); o=circum(Ap,Bp,Dp); return dist(o,Cp)-dist(o,Ap)
lam=newton(cyc,0.3); Bp,Dp,Cp=solveC(lam)
ang=atan2(cross(Bp,Dp),dot(Bp,Dp))*180/pi
Gp=rotate(Cp,Ap,ang)
assert close(dist(rotate(Bp,Ap,ang),Dp),0) and close(cross(sub(Gp,Dp),sub(Cp,Dp)),0)
draw('hmmt5','Turning triangle $ABC$ onto $AD$','The rotation about $A$ taking $B$ to $D$ takes $C$ to $G$ on line $CD$, with $DG=3$.',
     dict(A=Ap,E=Ep,F=Fp,B=Bp,D=Dp,C=Cp,G=Gp),'AEFA BD','BCDG','','AC AG',prefs={'G':0,'C':270})
# 2018 HMMT November General 8, circumradius 3
Rr=3
def onc(a): return (Rr*cos(a),Rr*sin(a))
Aq,Bq,Cq=onc(pi/2),onc(pi/2+2*pi/3),onc(pi/2-2*pi/3)
def ratio(xd):
    Dq,Eq=onc(pi/2+xd),onc(pi/2+xd-2*pi/3); return area(Aq,Cq,Dq)/area(Aq,Bq,Eq)-4/3
xd=newton(ratio,1.0); Dq,Eq=onc(pi/2+xd),onc(pi/2+xd-2*pi/3)
assert close(dist(Dq,Eq),dist(Bq,Cq))
draw('hmmt18','Equal chords $BC$ and $DE$','The rotation about $O$ by $120^\\circ$ that takes $A$ to $C$ takes $D$ to $E$ and $C$ to $B$.',
     dict(A=Aq,B=Bq,C=Cq,D=Dq,E=Eq,O=(0,0)),'ABCA','DE','','AD DC AE EB',circles=[((0,0),Rr,'given')],prefs={'O':270})
# contact example: radius 1 at (0,0), radius 3 at (8,0)
P1,Q1=(0,0),(8,0); Hx,Kx=(-4,0),(2,0)
a_=math.asin(1/4); T=pt(P1,(-sin(a_),cos(a_)),1); U=pt(Q1,(-sin(a_),cos(a_)),3)
assert close(cross(sub(T,Hx),sub(U,Hx)),0)
draw('contact','The two centers of similarity','The external center $H$ lies on the common external tangents; the internal center $K$ divides $PQ$ in the ratio $1:3$.',
     dict(P=P1,Q=Q1,H=Hx,K=Kx,T=T,U=U),'HQ','HU','','PT QU',circles=[(P1,1,'given'),(Q1,3,'given')],right='HTP HUQ',prefs={'K':270,'H':180})
A,B,C,D,E,Fq,G,X=(0,0),(2,0),(2,2),(0,2),(1,3),(-2,4),(-3,1),(1.2,2.4)
draw('squares','Two squares sharing the vertex $A$','Lines $BE$ and $DG$ meet at $X$, the second common point of the two circumcircles.',
     dict(A=A,B=B,C=C,D=D,E=E,F=Fq,G=G,X=X),'ABCDA AEFGA','BE DG','','',circles=[((1,1),sqrt(2),'aux'),((-1,2),sqrt(5),'aux')],prefs={'X':45})
xx=2+sqrt(5)
Bv,Cv,Av,Dv=(0,0),(1,0),(0,xx),(1,1/xx); Ev=(1/(1+xx*xx),xx/(1+xx*xx))
draw('amc17','The point $E$ on the circle with diameter $BC$','Triangles $ABE$, $BCE$ and $CDE$ have equal areas.',
     dict(A=Av,B=Bv,C=Cv,D=Dv,E=Ev),'ABCDA','AE ED','','BE CE',right='ABC BCD BEC',prefs={'E':45})
# 2016 BMT Geometry 9: legs 8 and sqrt(105)
Cv,Bv,Av=(0,0),(8,0),(0,sqrt(105))
def outward(U,W,third):
    for sg in (90,-90):
        w2=rotate(U,W,sg)
        if cross(sub(W,U),sub(w2,U))*cross(sub(W,U),sub(third,U))<0: return w2,add(U,sub(w2,W))
Dv,Ev=outward(Av,Bv,Cv); Fv,Gv=outward(Bv,Cv,Av); Iv,Hv=outward(Cv,Av,Bv)
assert close(dist(Dv,Gv),19) and close(dist(Ev,Iv),22) and close(dist(Fv,Hv),13)
draw('bmt','Three squares on a right triangle','The flank triangles at $A$ and $B$ give $EI$ and $DG$; the one at $C$ is a copy of $ABC$.',
     dict(A=Av,B=Bv,C=Cv,D=Dv,E=Ev,F=Fv,G=Gv,H=Hv,I=Iv),'ABCA','DG EI FH','','ABDEA BCFGB ACHIA')
# 2022 PUMaC A4
s75,s45,s60=sin(radians(75)),sin(radians(45)),sin(radians(60))
p,q,r=1,0.5,sqrt(3)/2
side=(p*s75+q*s45)/s60
Ap,Bp,Cp=(0,0),(side,0),(side/2,side*s60)
Dp=lerp(Ap,Bp,(p*s75/s60)/side); Ep=lerp(Bp,Cp,(q*s75/s60)/side); Fp=lerp(Cp,Ap,(r*s45/s60)/side)
assert close(dist(Dp,Fp),p) and close(dist(Ep,Dp),q) and close(dist(Ep,Fp),r)
draw('pumac','Three similar corner triangles','The angles of $DEF$ are $60^\\circ$ at $D$, $90^\\circ$ at $E$ and $30^\\circ$ at $F$.',
     dict(A=Ap,B=Bp,C=Cp,D=Dp,E=Ep,F=Fp),'ABCA','DEFD','','',right='DEF')
# 2020 AMC 12A 24
s7=sqrt(7); Av,Bv,Cv=(0,0),(s7,0),(s7/2,s7*sqrt(3)/2)
Pv=circle_circle(Av,1,Bv,sqrt(3)); Pv=[u for u in Pv if u[1]>0][0]
Qv=rotate(Pv,Av,60)
assert close(dist(Pv,Cv),2) and close(dist(Qv,Cv),sqrt(3))
draw('amc20a','Turning $P$ about $A$','The rotation about $A$ by $60^\\circ$ takes $B$ to $C$ and $P$ to $Q$, so $CQ=BP$.',
     dict(A=Av,B=Bv,C=Cv,P=Pv,Q=Qv),'ABCA','PQ QC PC','','AP AQ BP',right='PQC',prefs={'Q':90})
# 2006 AMC 12B 23
sv=sqrt(85+42*sqrt(2)); Cv,Av,Bv=(0,0),(sv,0),(0,sv)
Pv=circle_circle(Cv,6,Av,11); Pv=[u for u in Pv if u[1]>0][0]
Qv=rotate(Pv,Cv,90)
assert close(dist(Pv,Bv),7) and close(dist(Qv,Bv),11)
draw('amc06','Turning $P$ about $C$','The quarter-turn about $C$ taking $A$ to $B$ takes $P$ to $Q$, so $BQ=11$ and $PQ=6\\sqrt2$.',
     dict(A=Av,B=Bv,C=Cv,P=Pv,Q=Qv),'ABCA','PQ BQ BP','','CP CQ AP',right='PCQ BPQ',prefs={'Q':180})
# 2019 CMIMC Geometry 10
u_=2*sqrt(10); best=None
for Bv in ((u_,3),(-u_,3)):
    Cv=(-Bv[0],-Bv[1])
    for P1,Q1 in (((-6,6),(6,6)),((6,6),(-6,6))):
        for tr in (90,-90):
            Av=rotate(Cv,P1,tr)
            if not close(dist(Q1,Av),dist(Q1,Bv)) or not close(dot(sub(Av,Q1),sub(Bv,Q1)),0): continue
            out=lambda Qp,U,W,T: cross(sub(W,U),sub(Qp,U))*cross(sub(W,U),sub(T,U))<0
            if out(P1,Av,Cv,Bv) and out(Q1,Av,Bv,Cv): best=(Av,Bv,Cv,P1,Q1)
Av,Bv,Cv,P1,Q1=best
assert close(area(Av,Bv,Cv),24*sqrt(10)-49)
draw('cmimc','Half-turn about the midpoint of $BC$','The quarter-turns about $P$ and $Q$ compose to the half-turn about $N$, so $PNQ$ is a right isosceles triangle.',
     dict(A=Av,B=Bv,C=Cv,P=P1,Q=Q1,M=(0,6),N=(0,0)),'ABCA APC AQB','PQ NP NQ','BM CM','NM',right='PNQ APC AQB',prefs={'N':270,'M':90})
# 2009 HMMT February Geometry 4
t=(1+sqrt(5))/2; ac=sqrt(1+t*t); al=atan2(1,t)
Ak,Ck=(0,0),(ac,0); Bk=(t*cos(al),t*sin(al)); Dk=(Bk[0],-Bk[1])
rin=t/(1+t); Ik=(rin/sin(al),0)
Mk=pt(Ak,unit(Bk),rin/math.tan(al)); Nk=pt(Bk,unit(sub(Ck,Bk)),rin)
k=1/rin; Kk=mul(Nk,k); Pk,Qk,Rk=mul(Bk,k),mul(Ck,k),mul(Dk,k)
assert close(Mk[1],Kk[1]) and close(dist(Ck,foot(Ck,Ak,Bk)),1)
draw('kite','Two similar kites with a common vertex','The incircle of $ABCD$ touches $AB$ at $M$ and $BC$ at $N$. The homothety about $A$ taking the incircle to $\\omega$ takes $N$ to $K$.',
     dict(A=Ak,B=Bk,C=Ck,D=Dk,M=Mk,N=Nk,K=Kk,P=Pk,Q=Qk,R=Rk,I=Ik),'ABCDA APQRA','MK','','AQ',circles=[(Ik,rin,'aux'),(Ck,1,'aux')],prefs={'I':270,'K':90})
# 2013 AIME I 13
kk=336/625
Ap,Bp,Cp=(0,0),(9.6,7.2),(25,0)
B1,C1,B2,C2=mul(Bp,kk),mul(Cp,kk),mul(Bp,kk*kk),mul(Cp,kk*kk)
draw('aime13','Similar triangles shrinking toward $A$','Each triangle $B_{n-1}C_nB_n$ is the previous one scaled by $336/625$ about $A$. Here $B=B_0$, $C=C_0$, $D=B_1$, $E=C_1$, $F=B_2$, $G=C_2$.',
     dict(A=Ap,B=Bp,C=Cp,D=B1,E=C1,F=B2,G=C2),'ABCA','BED','DGF','',prefs={'A':180})

# == Figures added in the volume review (2026-12-22) ==
# 2020 AMC 10B 23, p-side and p-contact
draw('amc20','The square of the transformations','The square $ABCD$ and the two axes of the reflections. Each of the four transformations moves every vertex to a neighboring corner.',
     dict(A=(1,1),B=(-1,1),C=(-1,-1),D=(1,-1),a=(-1.5,0),b=(1.5,0),c=(0,-1.5),d=(0,1.5)),'ABCDA','','','ab cd',width=230)
As,Bs,Es,Cs,Ds,Fs=(0,0),(2,0),(0,1),(1,1),(1,5),(3,1)
assert close(dist(Cs,Fs),2*dist(As,Es)) and close(dist(Ds,Fs),2*dist(Bs,Es)) and close(dist(Cs,Ds),2*dist(As,Bs))
draw('side','Two similar triangles with opposite orientations','$ABE$ runs counterclockwise and $CDF$ clockwise, so the similarity includes a reflection.',
     dict(A=As,B=Bs,E=Es,C=Cs,D=Ds,F=Fs),'ABEA','CDFC',width=260,prefs={'C':200,'E':135,'A':200})
Hc=(-4,0); dc=12; tl=sqrt(108); th=math.asin(6/12); Tc=(-4+tl*cos(th),tl*sin(th)); Uc=(-4+tl/3*cos(th),tl/3*sin(th))
assert close(dist(Tc,(8,0)),6) and close(dist(Uc,(0,0)),2) and close(dist(Hc,Tc),6*sqrt(3))
draw('touching','Two touching circles and their external center','The circles touch at $(2,0)$. The common tangent through $H=(-4,0)$ touches the larger circle at $T$, and $HT=6\\sqrt3$.',
     dict(H=Hc,O=(8,0),T=Tc,p=(0,0),q=Uc),'HO','HT','','OT pq',circles=[((0,0),2,'given'),((8,0),6,'given')],right='HTO',width=360,prefs={'H':180,'O':-60})

# r-reverse: AB = 1, BC = 2 and the direction turns by 120 degrees at B
Ar,Br=(0,0),(1,0); Cr=add(Br,mul(deg(120),2)); assert close(dist(Ar,Cr),sqrt(3)) and close(Cr[0],0)
draw('rturn','A turn of $120^\\circ$ at $B$','$AB=1$, $BC=2$, and $D$ is on the extension of $AB$. The turn from $AB$ to $BC$ is the exterior angle $DBC=120^\\circ$.',
     dict(A=Ar,B=Br,C=Cr,D=(1.8,0)),'ABC','AC','','BD',width=240,prefs={'A':200,'B':-90,'D':-90})

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def sim(A, B, C, D):
    """The direct similarity taking A to C and B to D, and its fixed point."""
    a, b, c, d = (complex(*p) for p in (A, B, C, D)); m = (d - c) / (b - a); S = (c - m * a) / (1 - m); f = lambda p: (lambda w: (w.real, w.imag))(m * complex(*p) + c - m * a); return f, (S.real, S.imag), m
def cn(p): f = lambda v: ("%g" % round(v, 6)).replace("-", "−"); return "(%s, %s)" % (f(p[0]), f(p[1]))
P4 = {"A": O, "B": (4.0, 0.0), "C": (1.0, 2.0), "D": (3.0, 6.0), "E": (2.0, 3.0)}; f, _, m = sim(*(P4[k] for k in "ABCD")); Z = {**P4, "E′": f(P4["E"])}; assert near(Z["E′"][0], -1) and near(Z["E′"][1], 5.5)
keep(draw("e-map", "Triangle ABE and its image CDE' under the direct similarity", "Triangle $ABE$ goes to triangle $CDE'$ (blue).", Z, given="ABEA", key="C-D-E′-C", axes=(-2, 5, -.8, 7)))
P4 = {"A": (1.0, 1.0), "B": (3.0, 2.0), "C": O, "D": (-1.0, 3.0), "E": (2.0, 4.0)}; f, _, m = sim(*(P4[k] for k in "ABCD")); Z = {**P4, "E′": f(P4["E"])}; assert near(Z["E′"][0], -4) and near(Z["E′"][1], 2)
keep(draw("p-image", "Triangle ABE and its image CDE' under the direct similarity", "Triangle $ABE$ goes to triangle $CDE'$, with $E'=(-4,2)$.", Z, given="ABEA", key="C-D-E′-C", axes=(-5, 4, -.8, 5), at={"C": -45}))
P4 = {"A": O, "B": (4.0, 0.0), "C": (5.0, 2.0), "D": (5.0, 6.0)}; f, S_, m = sim(*(P4[k] for k in "ABCD")); assert near(S_[0], 1.5) and near(S_[1], 3.5); Z = {**P4, "S": S_, "X": (5.0, 0.0)}; c1, c2 = circum(Z["A"], Z["C"], Z["X"]), circum(Z["B"], Z["D"], Z["X"])
keep(draw("p-locate", "The segments AB and CD with the two circles that meet at X and at the center S", "The two circles meet at $X$ and at $S=\\left(\\frac32,\\frac72\\right)$.", Z, given="AX CX", key="AB CD", aux="SA SC", circ=[(c1, dist(c1, Z["A"]), "key2"), (c2, dist(c2, Z["B"]), "key2")]))
Z = {"S": O, "A": (3.0, 0.0), "C": mul(deg(60), 6), "B": mul(deg(-50), 4), "D": mul(deg(10), 8)}; assert near(dist(Z["A"], Z["C"]) + dist(Z["B"], Z["D"]), 7 * s)
keep(draw("p-ratio", "The triangles SAC and SBD with right angles at A and B", "The two triangles are similar, with $60^\\circ$ at $S$ and right angles at $A$ and $B$.", Z, given="SA SB", aux="SC SD", key="AC BD", ang="S:AC S:BD", right="A:SC B:SD", lens="SA=3; SB=4"))
def homo(nm, pts, title, cap, **k):
    f, S_, m = sim(*(pts[q] for q in "ABCD")); assert abs(m + 2) < 1e-9; return nm, title, cap, {**pts, "H": S_}
a_ = homo("p-parallel", {"A": O, "B": (3.0, 0.0), "C": (2.0, 4.0), "D": (-4.0, 4.0)}, "The segments AB and CD with AC and BD meeting at H", "The homothety with ratio $-2$: $HC=2HA$ and $HD=2HB$.")
keep(draw("p-parallel", a_[1], a_[2], a_[3], given="AB", key="CD", aux="AC BD"))
a_ = homo("p-homcenter", {"A": O, "B": (2.0, 0.0), "C": (3.0, 3.0), "D": (-1.0, 3.0)}, "The segments AB and CD with AC and BD meeting at H = (1, 1)", "The homothety with ratio $-2$ about $H=(1,1)$.")
keep(draw("p-homcenter", a_[1], a_[2], a_[3], given="AB", key="CD", aux="AC BD"))
Z = {"A": O, "B": (2.0, 0.0), "C": (3.0, 1.0), "D": (3.0, 3.0), "S": (1.0, 2.0), "T": (3.0, 0.0)}; f, S_, m = sim(*(Z[k] for k in "ABCD")); assert near(S_[0], 1) and near(S_[1], 2)
keep(draw("p-twocenters", "The segments AB and CD with the center S = (1, 2) and the other candidate (3, 0)", "$S=(1,2)$: both $\\angle ASC$ and $\\angle BSD$ are right.", Z, given="AB", key="CD", aux="SA SC SB SD", right="S:AC S:BD", names={"T": "(3, 0)"}, at={"T": -90}))
Z = {"P": O, "Q": (2.0, 0.0), "Z": (1.0, -1 / s), "R": (1.0, -s)}; assert near(angle_at(Z["Z"], Z["P"], Z["R"]), 120)
keep(draw("p-compose1", "The centers P = (0, 0), Q = (2, 0) and the center Z of the composition", "$P$ stays and then goes to $R=(1,-\\sqrt3)$. The turn about $Z$ is $120^\\circ$.", Z, given="PQ", key="ZP ZR", aux="PRQ", ang="Z:PR=120°", names={"P": "P", "Q": "Q"}))
p0 = (5.0, 5.0); h1, h2 = (1.0, 2.0), (4.0, -1.0); q_ = [p0]
for c_ in (h1, h2, h1, h2): q_.append(sub(mul(c_, 2), q_[-1]))
assert q_[-1] == (17.0, -7.0); Z = {"X": q_[0], "a": q_[1], "b": q_[2], "c": q_[3], "Y": q_[4], "P": h1, "Q": h2}
keep(draw("p-halfturns", "The path of (5, 5) under the two half-turns applied twice, ending at (17, -7)", "Half-turns about $P$, $Q$, $P$, $Q$. Each pair moves the point by $(6,-6)$.", Z, aux="XabcY", key="XbY", names={"a": "", "b": "", "c": "", "X": "(5, 5)", "Y": "(17, −7)"}, at={"X": 60, "Y": -60}))
Z = {"P": O, "Q": (2.0, 0.0), "U": (1.0, -1.0), "V": (1.0, 1.0)}
keep(draw("p-order", "The centers P and Q of the quarter turns and the centers (1, -1) and (1, 1) of the two compositions", "$g\\circ f$ is the half-turn about $(1,-1)$, and $f\\circ g$ about $(1,1)$.", Z, given="PQ", key="UV", aux="PUQVP", names={"U": "(1, −1)", "V": "(1, 1)"}))
Z = {"F": O, "X": (2.0, 0.0), "Y": mul(deg(70), 6), "W": (18.0, 0.0), "m": mul(deg(35), 9)}
keep(draw("c-scaled", "The fixed point F with X at distance 2, its image at distance 6 and the second image at distance 18", "$FX=2$, $F\\,h(X)=6$ and $F\\,h(h(X))=18$.", Z, given="FW", key="F-Y", aux="Fm", names={"Y": "h(X)", "W": "h(h(X))", "m": ""}, hide="m", lens="FX=2; FY=6", at={"W": 90, "X": -90}))
Z = {"O": O, "A": (1.0, 0.0), "B": (2.0, 0.0), "C": (-2.0, 0.0)}; Z = {k: rot(p, O, 25) for k, p in Z.items()}
keep(draw("c-contact", "Two circles with center O and the point A of the small one with its images B and C", "The ratios $2$ and $-2$ about $O$ take $A$ to $B$ and to $C$.", Z, key="CB", circ=[("O", 1, g), ("O", 2, g)], at={"O": -65}))
P4 = {"A": O, "B": (2.0, 1.0), "C": (1.0, 0.0), "D": (1.0, 4.0), "E": (1.0, 3.0)}; f, _, m = sim(*(P4[k] for k in "ABCD")); Z = {**P4, "E′": f(P4["E"])}; assert near(Z["E′"][0], -3) and near(Z["E′"][1], 4)
keep(draw("r-image", "Triangle ABE and its image CDE' under the direct similarity", "Triangle $ABE$ goes to triangle $CDE'$.", Z, given="ABEA", key="C-D-E′-C", at={"A": -90, "C": -90}))
P4 = {"A": O, "B": (3.0, 0.0), "C": (4.0, 1.0), "D": (4.0, 4.0)}; f, S_, m = sim(*(P4[k] for k in "ABCD")); assert near(S_[0], 1.5) and near(S_[1], 2.5)
keep(draw("r-center", "The segments AB and CD with the center S of the quarter turn", "A quarter turn about $S$.", {**P4, "S": S_}, given="AB", key="CD", aux="SA SC SB SD", right="S:AC S:BD"))
Z = {"O": O, "P": (1.0, 0.0), "Q": (0.0, 1.0), "a": (1.0, -1.0), "b": (2.0, 2.0), "Z": (1.0, 1.0)}
keep(draw("r-fix", "The origin turned about (1, 0) to (1, -1) and then about (0, 1) to (2, 2)", "The origin goes to $(1,-1)$ and then to $(2,2)$. The center $Z$ is halfway.", Z, aux="OPa aQb", key="Ob", right="P:Oa Q:ab", ticks="OZ Zb", names={"a": "(1, −1)", "b": "(2, 2)"}, at={"Z": -45, "O": 200, "Q": 140, "P": 45}))
Z = {"p%d" % i: (3.0 * i, 4.0 * (i % 2)) for i in range(6)}; Z.update({"a": (-1.0, 2.0), "b": (16.0, 2.0)})
keep(draw("r-glide", "The points of the glide reflection in y = 2 from (0, 0) to (15, 4)", "Each step moves $3$ to the right and changes sides of $y=2$.", Z, aux="-".join("p%d" % i for i in range(6)), given="ab", key="p0-p5", names={**{"p%d" % i: "" for i in range(6)}, "p0": "(0, 0)", "p5": "(15, 4)"}, hide="a b", at={"p0": -90, "p5": 90}))
Z = {"F": (-1.0, 1.0), "p": O, "q": (1.0, 3.0), "r": (3.0, -3.0), "t": (7.0, 9.0)}
keep(draw("r-scaled", "The points (0, 0), (1, 3), (3, -3), (7, 9) and the fixed point F = (-1, 1)", "Each step doubles the distance from $F=(-1,1)$.", Z, given="pqrt", aux="Fp Fr", key="Fq Ft", names={"p": "(0, 0)", "q": "(1, 3)", "r": "(3, −3)", "t": "(7, 9)"}, at={"F": 180, "p": -110, "q": 90, "r": -90, "t": 90}))
def tl(p, c, r, L, L0=0.0): q = tangents(p, c, r); return [(add(p, mul(unit(sub(t, p)), -L0)), add(p, mul(unit(sub(t, p)), L))) for t in q]
Z = {"H": (-3.0, 0.0), "K": (1.5, 0.0), "P": O, "Q": (6.0, 0.0)}; l1, l2 = tl(Z["H"], O, 1, 10.2), tl(Z["K"], O, 1, 2.6, 6.0)
keep(draw("r-homs", "Circles with radii 1 and 3 with their common tangents meeting at H and K", "The outer tangents meet at $H$ and the inner ones at $K$.", Z, given="HQ", curves=[(list(q), "key") for q in l1] + [(list(q), "key2") for q in l2], circ=[("P", 1, g), ("Q", 3, g)], lens="PQ!=6", names={"P": "", "Q": ""}, at={"K": -90}))
Z = {"A": O, "B": (2.0, 0.0), "C": (1.0, 1.0), "D": (1.0, 3.0), "E": (1.0, 1.0), "F": (1.0, -1.0), "G": (2.0, 2.0)}; del Z["E"]
keep(draw("r-indirect", "E = C = (1, 1) reflected in AB to (1, -1) and then moved to (2, 2)", "Here $E$ is the point $C$. It is reflected to $E_1$, and the direct map takes $E_1$ to $E'$.", Z, given="AB", key="CD", aux="CF", key2="", names={"C": "C = E", "F": "E₁", "G": "E′"}, at={"C": 180, "D": 90, "G": 0}))
Z = {"S": O, "A": (2.0, 0.0), "B": mul(deg(55), 5), "C": mul(deg(40), 3.0), "D": mul(deg(95), 7.5)}
keep(draw("r-two", "S with A, B and their images C, D under the spiral similarity", "$SA:SB=SC:SD=2:5$, with equal angles $ASB$ and $CSD$.", Z, given="SABS", key="SCDS", lens="SA=2"))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = {"A": O, "B": (1.5, .3), "C": (4.6, .6)}; Z["D"] = add(Z["C"], rot(mul(sub(Z["B"], Z["A"]), 1.7), O, 50))
keep(draw("c-reverse", "The segments AB and CD, where CD is AB turned by 50 degrees and scaled", "From $\\overrightarrow{AB}$ to $\\overrightarrow{CD}$ is a turn of $50^\\circ$. From $\\overrightarrow{CD}$ to $\\overrightarrow{BA}$ is another one.", {**Z, "u": add(Z["C"], (1.8, .36))}, arrows="AB CD", aux="Cu", ang="C:uD=50°", hide="u"))
Z = {"A": O, "B": (1.0, 0.0), "C": (2.6, 0.0)}; Z["D"] = add(Z["C"], mul(deg(70), 3)); Z["u"] = (4.4, 0.0); Z["v"] = add(Z["D"], (1.8, 0.0)); assert near(angle_at(Z["D"], Z["C"], Z["v"]), 110)
keep(draw("p-turn", "The vector from A to B and the vector from C to D, three times as long and turned by 70 degrees", "$\\overrightarrow{CD}$ is turned by $70^\\circ$, so $\\overrightarrow{DC}$ is turned by $70^\\circ+180^\\circ$.", Z, arrows="AB CD", aux="Cu", ang="C:uD=70°", hide="u v", at={"A": -90, "B": -90, "C": -90}))
T = {"A": (.6, 1.5), "B": O, "C": (1.7, 0.0)}; Z = {**cp_("p", T), **cp_("q", T, 2.0, 2.4), **cp_("r", {k: (-x, y) for k, (x, y) in T.items()}, 2.0, 10.0)}
nm = {n + k: v for n, w in (("p", "ABC"), ("q", "DEF"), ("r", "DEF")) for k, v in zip("ABC", w)}
keep(draw("c-prop", "Triangle ABC with two triangles DEF twice as large, one of them mirrored", "Both triangles $DEF$ have twice the sides of $ABC$. The orange one is mirrored.", Z, given=cl_("p", "ABCA"), key=cl_("q", "ABCA"), key2=cl_("r", "ABCA"), names=nm, width=460, at={"pB": -90, "pC": -90, "qB": -90, "qC": -90, "rB": -90, "rC": -90, "pA": 90, "qA": 90, "rA": 90}))
# ---- end of the figure pass ----
gallery.write()
