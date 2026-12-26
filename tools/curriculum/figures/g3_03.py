"""G3.3. Radical axes, radical centers, tangent contacts, hidden circles, chains, Miquel points, coaxial families and contact constraints."""
import math, re
from math import sqrt, cos, sin, radians, asin, atan2
from figlib import add, sub, mul, dot, deg, dist, lerp, pt, foot, unit, perp, on_circle, circle_circle, line_circle
from geometry3 import Gallery, close, cross, meet, rotate, circum

gallery=Gallery(3)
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
mid=lambda a,b: lerp(a,b,.5)
power=lambda p,o,r: dist(p,o)**2-r*r
def ext(p,q,s=.25):
    """Two points beyond the ends of segment pq, for drawing a longer line."""
    return lerp(p,q,-s),lerp(p,q,1+s)
def tangent_point(c,r,u):
    """The point of circle (c,r) in direction u from the center."""
    return pt(c,unit(u),r)
def ext_tangents(c1,r1,c2,r2,sign=1):
    """Contact points of a common external tangent (sign picks one of the two)."""
    d=dist(c1,c2); u=unit(sub(c2,c1)); a=math.acos((r1-r2)/d)
    n=(cos(sign*a)*u[0]-sin(sign*a)*u[1],sin(sign*a)*u[0]+cos(sign*a)*u[1])
    return pt(c1,n,r1),pt(c2,n,r2)
def int_tangents(c1,r1,c2,r2,sign=1):
    d=dist(c1,c2); u=unit(sub(c2,c1)); a=math.acos((r1+r2)/d)
    n=(cos(sign*a)*u[0]-sin(sign*a)*u[1],sin(sign*a)*u[0]+cos(sign*a)*u[1])
    return pt(c1,n,r1),pt(c2,n,-r2)

# ---------- opening: radii 3, 4, 9 ----------
K,L=(-3,0),(4,0)
O=(9/7,sqrt(36-(9/7+3)**2))
A=pt(O,unit(sub(K,O)),9); B=pt(O,unit(sub(L,O)),9)
X=meet(A,add(A,perp(sub(A,O))),B,add(B,perp(sub(B,O))))
assert close(X[0],0) and close(power(X,K,3),power(X,O,9)) and close(power(X,L,4),power(X,O,9))
P,Q=[pt((0,0),(0,1),s) for s in line_circle((0,0),(0,1),O,9)]
draw('open','Two small circles inside a large one','The circles of radii $3$ and $4$ touch each other at $C$ and touch the circle of radius $9$ at $A$ and $B$.',
     dict(A=A,B=B,C=(0,0),X=X,P=P,Q=Q),'XA XB','PQ',circles=[(K,3,'given'),(L,4,'given'),(O,9,'given')],prefs={'C':200,'P':270,'Q':90})
draw('open2','Centers and the vertical line through the contact','The center of the large circle is $6$ from one small center and $5$ from the other.',
     dict(K=K,L=L,O=O,C=(0,0),P=P,Q=Q,M=(0,O[1])),'KL','PQ','','KO LO OM',circles=[(K,3,'given'),(L,4,'given'),(O,9,'given')],right='OMQ',
     lengths=[('KO','6',1),('OL','5',1)],prefs={'C':225,'M':150})

# ---------- G3.3.1 ----------
c1,c2=(0,0),(6,0); h=13/4; Pt=(1,5)
F=(h,5); 
draw('axis','The equal-power line of two separate circles','The line is perpendicular to the line of centers at $x=13/4$; the point $P$ is $9/4$ to its left.',
     dict(K=c1,L=c2,P=Pt,F=F,H=(h,0),a=(h,-3),b=(h,6.4)),'KL','ab','PF',circles=[(c1,2,'given'),(c2,1,'given')],right='PFa',prefs={'H':315,'F':45})
draw('nested','A circle inside another and their equal-power line','The line $x=11$ misses both circles.',
     dict(K=(0,0),L=(1,0),H=(11,0),a=(11,-6),b=(11,6)),'KH','ab',circles=[((0,0),5,'given'),((1,0),2,'given')],prefs={'H':315})
# 2021 AIME I 13, drawn with omega of radius 300
D=672; hh=(D*D+961**2-625**2)/(2*D); rw=600
W=(hh+rw/2,-sqrt((961+rw)**2-(hh+rw/2)**2))
assert close(dist(W,(D,0)),625+rw)
y0=sqrt(961**2-hh**2)
Pw,Qw=[pt((hh,0),(0,1),s) for s in line_circle((hh,0),(0,1),W,rw)]
Pw,Qw=Qw,Pw
draw('aime','The equal-power line cuts a $120^\\circ$ arc','The circle $\\omega$ touches the two larger circles from outside; its center is $r/2$ from line $AB$.',
     dict(K=(0,0),L=(D,0),A=(hh,y0),B=(hh,-y0),W=W,P=Pw,Q=Qw,b=(hh,W[1]-rw*1.1)),'KL','Ab','WP WQ','KW LW',
     circles=[((0,0),961,'given'),((D,0),625,'given'),(W,rw,'key')],prefs={'A':45,'B':300,'P':150,'Q':210,'W':0})
# 2019 PUMaC A4
xX=5/3; Xp=(xX,sqrt(9-xX*xX)); Ap=(xX,sqrt(247-(3-xX)**2))
draw('pumac4','A perpendicular through a point off the base','The line $AX$ is perpendicular to $BC$, and $F$ is the midpoint of $BC$.',
     dict(A=Ap,B=(0,0),C=(6,0),X=Xp,F=(3,0),G=(xX,0)),'BC BXC','AG','AF','AB AC',right='AGC',lengths=[('BX','3',1),('XC','5',1)],prefs={'G':270,'X':0})
# 2025 HMMT November Theme 8
S,R=(0,0),(22,0); M=(4,sqrt(240)); Ah=(15,sqrt(240)); Xt=(4+8.5,sqrt(240)); N=(11,0)
k1=circum(M,Xt,S); k2=circum(Ah,Xt,R)
Y=circle_circle(k1,dist(k1,S),k2,dist(k2,R)); Y=[q for q in Y if not close(dist(q,Xt),0)][0]
assert close(cross(sub(N,Xt),sub(Y,Xt)),0)
draw('trap','Two circles through $X$ whose common chord passes through the midpoint of $RS$','Each circle meets line $RS$ a second time, and the common chord $XY$ passes through the midpoint $N$ of $RS$.',
     dict(M=M,A=Ah,R=R,S=S,X=Xt,N=N,Y=Y),'MARSM','XN',circles=[(k1,dist(k1,S),'aux'),(k2,dist(k2,R),'aux')],prefs={'N':270,'Y':0})
# 2022 MMATHS 12
Am,Bm,Cm=(6,8),(0,0),(21,0); Im=(7,3.5); Dm,Em=(4,0),(10,0)
m1=circum(Bm,Im,Em); m2=circum(Cm,Im,Dm)
Pm=[q for q in circle_circle(m1,dist(m1,Bm),m2,dist(m2,Cm)) if not close(dist(q,Im),0)][0]
Xm=meet(Im,Pm,(6,0),Am); Zm=meet(Im,Pm,Bm,Cm)
assert close(Xm[0],6) and close(Xm[1],1) and close(Zm[0],5.6)
draw('mmaths','The line $IP$ is the equal-power line of the two circles','It meets $BC$ at $Z$ and the altitude at $X$.',
     dict(A=Am,B=Bm,C=Cm,I=Im,D=Dm,E=Em,P=Pm,X=Xm,Z=Zm,H=(6,0)),'ABCA','PZ','DX EX','AH',
     circles=[(m1,dist(m1,Bm),'aux'),(m2,dist(m2,Cm),'aux')],right='AHC',prefs={'H':270,'Z':270,'D':270,'E':270})
draw('outside','Two separate circles and their equal-power line','The line passes between the circles.',
     dict(K=(0,0),L=(7,0),H=((49+9-4)/14,0),a=((49+9-4)/14,-3.5),b=((49+9-4)/14,3.5)),'KL','ab',circles=[((0,0),3,'given'),((7,0),2,'given')],prefs={'H':315})

# ---------- G3.3.2 ----------
q1,q2,q3=(0,0),(6,0),(0,8); Rc=(11/4,7/2)
draw('center','Three equal-power lines through one point','The three circles have radii $1$, $2$ and $3$; each line is perpendicular to the segment joining its two centers.',
     dict(k=q1,l=q2,m=q3,P=Rc,a=(11/4,-2.5),b=(11/4,9.5),c=(-1.5,7/2),d=(8,7/2),e=add(Rc,mul(unit((4,3)),-3.2)),f=add(Rc,mul(unit((4,3)),5.5))),
     'klmk','ab cd ef',circles=[(q1,1,'given'),(q2,2,'given'),(q3,3,'given')],prefs={'P':60})
draw('collinear','Collinear centers give parallel lines','Unit circles centered at $0$, $4$ and $10$ on a line.',
     dict(k=(-1.6,0),m=(11.6,0),a=(2,-2),b=(2,2),c=(5,-2),d=(5,2),e=(7,-2),f=(7,2)),'km','ab cd ef',circles=[((0,0),1,'given'),((4,0),1,'given'),((10,0),1,'given')])
# 2024 HMMT February Geometry 6
cA=16/65; sA=63/65; u=(cA,sA)
B,Bp,C,Cp=(18,0),(8,0),mul(u,36),mul(u,4)
O=circum(B,C,Bp); k,K2=(13,0),mul(u,20)
T=lerp(k,K2,5/21)
assert close(dist((0,0),T),12) and close(dist(O,(0,0)),65/3)
draw('hmmt24','Three circles with a common power at $A$','$A$ has power $144$ with respect to $\\omega$ and to both circles on diameters.',
     dict(A=(0,0),B=B,C=C,D=Bp,E=Cp,T=T,O=O),'ABCA','AT','AO',circles=[(O,dist(O,B),'given'),(k,5,'aux'),(K2,16,'aux')],prefs={'D':270,'E':150,'T':100})
# p-chords
g1,g2,g3=(0,0),(8,0),(2,6); Pc=(3,7/3)
pairs=[]
for (o1,s1),(o2,s2) in [((g1,25),(g2,41)),((g1,25),(g3,25)),((g2,41),(g3,25))]:
    pairs+=list(circle_circle(o1,sqrt(s1),o2,sqrt(s2)))
for i in range(0,6,2):
    assert close(cross(sub(pairs[i],Pc),sub(pairs[i+1],Pc)),0)
draw('chords','Three common chords through one point','Each chord joins the two common points of a pair of circles.',
     dict(P=Pc,a=pairs[0],b=pairs[1],c=pairs[2],d=pairs[3],e=pairs[4],f=pairs[5]),'','ab cd ef',
     circles=[(g1,5,'given'),(g2,sqrt(41),'given'),(g3,5,'given')],prefs={'P':45})
# 2020 PUMaC A5
xa=(22**2+15**2-20**2)/44; Aq=(xa,sqrt(225-xa*xa)); Bq,Cq=(0,0),(22,0); Dq=(6,0)
Kq=lerp(Aq,Dq,11/18); Eq=meet(Bq,Kq,Aq,Cq); Fq=meet(Cq,Kq,Aq,Bq)
n1=circum(Bq,Fq,Kq); n2=circum(Cq,Eq,Kq)
Lq=[q for q in circle_circle(n1,dist(n1,Bq),n2,dist(n2,Cq)) if not close(dist(q,Kq),0)][0]
assert close(cross(sub(Lq,Aq),sub(Kq,Aq)),0)
draw('pumac5','$A$ lies on the common chord $KL$','$AF\\cdot AB=AE\\cdot AC$, so $A$ has equal power with respect to both circles.',
     dict(A=Aq,B=Bq,C=Cq,D=Dq,E=Eq,F=Fq,K=Kq,L=Lq),'ABCA','AL','','BE CF AD',
     circles=[(n1,dist(n1,Bq),'aux'),(n2,dist(n2,Cq),'aux')],prefs={'L':270,'K':20})

# ---------- G3.3.3 ----------
o1,o2=(0,0),(7,0); r1,r2=4,5
Pi,Qi=circle_circle(o1,r1,o2,r2)
Mt,Nt=ext_tangents(o1,r1,o2,r2,1)
Kt=meet(Pi,Qi,Mt,Nt)
assert close(dist(Kt,Mt),dist(Kt,Nt))
draw('midtan','The common chord bisects a common tangent','$KM^2=KP\\cdot KQ=KN^2$.',
     dict(P=Pi,Q=Qi,M=Mt,N=Nt,K=Kt),'MN','KQ',circles=[(o1,r1,'given'),(o2,r2,'given')],ticks='KM,KN',prefs={'K':90})
o1,o2=(0,0),(13,0)
U,Vt=ext_tangents(o1,4,o2,9,-1)
Dt=(4,0); Mc=meet(Dt,(4,1),U,Vt)
assert close(dist(Mc,Dt),6)
draw('contact','The tangent at the contact point bisects $UV$','The line at $D$ is the common tangent of the two touching circles.',
     dict(U=U,V=Vt,D=Dt,M=Mc,a=(4,-3)),'UV','Ma',circles=[(o1,4,'given'),(o2,9,'given')],ticks='MU,MD,MV',prefs={'D':0})
# 2025 HMMT November General 8
sphi=0.9; cphi=sqrt(1-sphi*sphi)
Pg,Qg=(0,5),(0,-5); M1,M2=(0,5+10/3),(0,-5-10/3)
d1,d2=(sphi,-cphi),(sphi,cphi)
def dl(p,a,u): return abs(cross(u,sub(p,a)))
assert close(dl(Pg,M1,d1),3) and close(dl(Pg,M2,d2),12)
cs=[]
for sgn in (1,-1):
    # (c^2+25) = dl((c,0),M1,d1)^2, solved numerically by bisection on each side
    f=lambda c: c*c+25-dl((c,0),M1,d1)**2
    lo,hi=(0.0,200.0) if sgn>0 else (-200.0,0.0)
    for _ in range(200):
        m_=(lo+hi)/2
        if (f(lo)>0)==(f(m_)>0): lo=m_
        else: hi=m_
    cs.append(lo)
ft=lambda c,a,u: pt(a,u,dot(sub((c,0),a),u))
U1,U2,V1,V2=ft(cs[1],M1,d1),ft(cs[1],M2,d2),ft(cs[0],M1,d1),ft(cs[0],M2,d2)
ra,rb=dist((cs[1],0),Pg),dist((cs[0],0),Pg)
poly=[U1,U2,V2,V1]; quadarea=abs(sum(cross(poly[i],poly[(i+1)%4]) for i in range(4)))/2
draw('hmmtgen','Two external tangents and the common chord','The line $PQ$ meets the tangents at the midpoints $M$ and $N$ of the two tangent segments; $U,V$ lie on one tangent and $W,Z$ on the other.',
     dict(P=Pg,Q=Qg,M=M1,N=M2,U=U1,W=U2,V=V1,Z=V2),'UV WZ','MN','UWZVU',circles=[((cs[1],0),ra,'given'),((cs[0],0),rb,'given')],prefs={'M':180,'N':180})
assert close(quadarea,200)
# 2008 HMMT February Geometry 7: R=8, O3=(8/5,-24/5), T=(0,4)
O3=(8/5,-24/5)
Aa=pt(O3,unit(sub((-2,0),O3)),8); Bb=pt(O3,unit(sub((3,0),O3)),8)
assert close(dist((0,4),Aa),4) and close(dist((0,4),Bb),4)
draw('hmmt08','The point $T$ has the same power for all three circles','$T$ lies on the common tangent at $D$ of the two small circles, with $TD=TA=TB=4$.',
     dict(T=(0,4),A=Aa,B=Bb,D=(0,0),O=O3),'TA TB','TD','','OA OB',circles=[((-2,0),2,'given'),((3,0),3,'given'),(O3,8,'given')],prefs={'D':300})
# 2022 CMIMC D1 6
Pk,Qk,Bk=(0,0),(5,0),(3,0); ax=(25+225/4-25)/10; Ak=(ax,sqrt(225/4-ax*ax))
h1=circum(Ak,Pk,Bk); h2=circum(Ak,Qk,Bk)
Ck=meet(Pk,add(Pk,perp(sub(Pk,h1))),Qk,add(Qk,perp(sub(Qk,h2))))
assert close(cross(sub(Ck,Ak),sub(Bk,Ak)),0)
draw('cmimc22','Equal tangents from a point of $AB$','$CP=CQ$ because $C$ lies on the common chord.',
     dict(A=Ak,B=Bk,C=Ck,P=Pk,Q=Qk,O=h1),'AC','CP CQ','PQ','AP AQ',circles=[(h1,dist(h1,Pk),'given'),(h2,dist(h2,Qk),'given')],ticks='CP,CQ',prefs={'B':45})

# ---------- G3.3.4 ----------
O=(0,0); Rr=5
A,B=pt(O,deg(150),Rr),pt(O,deg(20),Rr); C,D=pt(O,deg(210),Rr),pt(O,deg(70),Rr)
P=meet(A,B,C,D)
draw('signed','Two lines through $P$ meeting a circle','When $P$ is outside, $P$ lies outside both chords; when inside, between both pairs.',
     dict(A=A,B=B,C=C,D=D,P=P),'PA PC','AB CD',circles=[(O,Rr,'given')])
# 2022 SMT Geometry 5
As_,Cs_,Bs_=(0,0),(25,0),(16,12); Ds_=(23.04,-6.72); Ns_=meet(Bs_,Ds_,As_,Cs_)
draw('smt22','Two right angles on the diagonal $AC$','$ABCD$ is inscribed in the circle with diameter $AC$.',
     dict(A=As_,B=Bs_,C=Cs_,D=Ds_,M=(12.5,0),N=Ns_),'ABCDA','AC','BD',circles=[((12.5,0),12.5,'aux')],right='ABC ADC',prefs={'M':270,'N':60})
# 2011 ARML 10
cB=-161/289; Bv=(0,0); Av=(37,0); Cv=mul((cB,sqrt(1-cB*cB)),7)
o2c=circum(Av,Bv,Cv)
bis=sub(mul(Av,1/37),mul(Cv,1/7))
ts=line_circle(Bv,unit(bis),o2c,dist(o2c,Bv)); Ov=pt(Bv,unit(bis),[s for s in ts if abs(s)>1e-6][0])
assert close(dist(Ov,Bv),17) and close(dist(Ov,Av)**2,548)
draw('arml','The center $O$ of $\\omega_1$ lies on $\\omega_2$','$O$ is the midpoint of the arc $AC$ that contains $B$.',
     dict(A=Av,B=Bv,C=Cv,O=Ov),'BA BC BO','OA OC','AC',circles=[(o2c,dist(o2c,Bv),'given'),(Ov,sqrt(548),'aux')],lengths=[('BA','37',-1),('BC','7',1),('BO','17',1)])
# p-ptolemy
Ap,Cp,Bp,Dp=(0,0),(5,0),(9/5,12/5),(49/125,-168/125)
draw('ptolemy','Four points on a circle with diameter $AC$','$D$ is on the arc that does not contain $B$.',
     dict(A=Ap,B=Bp,C=Cp,D=Dp),'ABCDA','BD','AC',circles=[((2.5,0),2.5,'given')],lengths=[('AB','3',1),('BC','4',1),('AD','7/5',-1)])
# 2014 SMT Geometry 9 with BC=4, CD=6
BD2=16+36-48*7/18; bd=sqrt(BD2); k2=BD2/25
Bw,Dw=(0,0),(bd,0); cx=(16-36+BD2)/(2*bd); Cw=(cx,-sqrt(16-cx*cx)); Aw=(bd/2,sqrt(9*k2-BD2/4))
ow=circum(Aw,Bw,Dw); assert close(dist(Aw,Cw),6)
draw('smt14','$A$ is the midpoint of arc $BD$','The diagonal $AC$ bisects angle $BCD$.',
     dict(A=Aw,B=Bw,C=Cw,D=Dw),'ABCDA','AC','BD',circles=[(ow,dist(ow,Bw),'given')],ticks='AB,AD')
# 2020 CMIMC 6
ra_=sqrt((289+sqrt(289**2-4*85**2))/2); rb_=85/ra_
Aa,Bb=(0,0),(17,0); px=(289+ra_**2-rb_**2)/34; Pp=(px,sqrt(ra_**2-px*px))
tg=perp(sub(Pp,(8.5,0)))
Xx=pt(Pp,unit(tg),[s for s in line_circle(Pp,unit(tg),Aa,ra_) if abs(s)>1e-6][0])
Yy=pt(Pp,unit(tg),[s for s in line_circle(Pp,unit(tg),Bb,rb_) if abs(s)>1e-6][0])
assert close(dist(Xx,Yy),20)
draw('cmimc20','The tangent at $P$ to the circle on diameter $AB$','$\\angle APB$ is right because $A,B,P,Q$ are concyclic and $AB$ is a diameter.',
     dict(A=Aa,B=Bb,P=Pp,X=Xx,Y=Yy),'AB','XY','AP BP',circles=[(Aa,ra_,'given'),(Bb,rb_,'given'),((8.5,0),8.5,'aux')],right='APB')
draw('perp','Diagonals with equal products','$PA\\cdot PC=PB\\cdot PD=24$.',
     dict(A=(-4,0),B=(0,3),C=(6,0),D=(0,-8),P=(0,0)),'ABCDA','AC BD',circles=[((1,-2.5),sqrt(125/4),'aux')],right='APB',prefs={'P':225})
cA=1/4; Ah=(0,0); Bh=(7,0); Ch=mul((cA,sqrt(1-cA*cA)),8)
Fh=foot(Ch,Ah,Bh); Eh=foot(Bh,Ah,Ch)
draw('rhidden','Two altitudes and the circle on diameter $BC$','$E$ and $F$ see $BC$ at right angles.',
     dict(A=Ah,B=Bh,C=Ch,E=Eh,F=Fh),'ABCA','BE CF','',circles=[(mid(Bh,Ch),dist(Bh,Ch)/2,'aux')],right='BEC CFB')

# ---------- G3.3.5 ----------
draw('chain','Two circles touching a line and each other','With radii $a=1$ and $b=4$, the right triangle $KEL$ has hypotenuse $a+b=5$ and leg $b-a=3$, so $AB=KE=4$.',
     dict(K=(0,1),L=(4,4),A=(0,0),B=(4,0),E=(4,1)),'AB','KE','KL','KA LB',circles=[((0,1),1,'given'),((4,4),4,'given')],right='KEL',lengths=[('AB','4',-1)])
r3=4/9
draw('three','A third circle in the gap','Its contact divides $AB$ into $2\\sqrt{c}$ and $4\\sqrt{c}$.',
     dict(A=(0,0),B=(4,0),C=(2*sqrt(r3),0)),'AB',circles=[((0,1),1,'given'),((4,4),4,'given'),((2*sqrt(r3),r3),r3,'key')],prefs={'C':270})
draw('far','A circle on the other side of the small one','The radius-$1$ circle is now the middle one of the three.',
     dict(A=(0,0),B=(4,0),C=(-4,0)),'CB',circles=[((0,1),1,'given'),((4,4),4,'given'),((-4,4),4,'key')],prefs={'A':270,'B':270,'C':270})
# 2018 CMIMC 6
Rg=18+2*sqrt(21); cth=1-324/(2*Rg*Rg)
X1=(Rg,0); X2=mul((cth,sqrt(1-cth*cth)),Rg)
O1,O2=mul(X1,(Rg-12)/Rg),mul(X2,(Rg-15)/Rg)
Y1,Y2=ext_tangents(O1,12,O2,15,1)
assert close(dist(Y1,Y2),9) and close(dist(X1,X2),18)
draw('cmimc18','Two circles inside $\\Gamma$ and their common tangent','The centers lie on the radii to $X$ and $Y$.',
     dict(X=X1,Y=X2,K=O1,L=O2,O=(0,0),U=Y1,V=Y2),'XY UV','KL','','OX OY',circles=[((0,0),Rg,'given'),(O1,12,'given'),(O2,15,'given')],prefs={'O':200})
# 1997 AIME 4 and the enclosing circle
draw('aime97','A small circle among three touching circles','By symmetry its center is on the vertical line through the contact of the two equal circles.',
     dict(K=(-5,0),L=(5,0),M=(0,12),S=(0,4-8/9)),'KL','KM LM','SK SM',circles=[((-5,0),5,'given'),((5,0),5,'given'),((0,12),8,'given'),((0,4-8/9),8/9,'key')],prefs={'S':0})
draw('enclose','The other root of Descartes','A circle of radius $40/3$ encloses all three and touches each of them.',
     dict(K=(-5,0),L=(5,0),M=(0,12),E=(0,20/3)),'KL KM LM',circles=[((-5,0),5,'given'),((5,0),5,'given'),((0,12),8,'given'),((0,20/3),40/3,'key')],prefs={'E':0})
draw('rchain','Three circles on one line','The middle circle touches both larger circles and the line.',
     dict(A=(0,0),B=(24,0)),'AB',circles=[((0,16),16,'given'),((24,9),9,'given'),((2*sqrt(16*144/49),144/49),144/49,'key')],prefs={'A':270,'B':270})

# ---------- G3.3.6 ----------
A,B,C=(1.5,5),(0,0),(7,0)
D,E,F=lerp(B,C,.55),lerp(C,A,.4),lerp(A,B,.35)
w1,w2=circum(A,E,F),circum(B,F,D)
M=[q for q in circle_circle(w1,dist(w1,A),w2,dist(w2,B)) if not close(dist(q,F),0)][0]
w3=circum(C,D,E); assert on_circle(w3,dist(w3,C),M,1e-6)
draw('miquel','Three circles through one point','Each circle passes through a vertex and the two chosen points on the sides at that vertex.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,M=M),'ABCA','','','MD ME MF',circles=[(w1,dist(w1,A),'aux'),(w2,dist(w2,B),'aux'),(w3,dist(w3,C),'aux')],prefs={'M':30})
D=lerp(B,C,1.35)
w1,w2=circum(A,E,F),circum(B,F,D)
M=[q for q in circle_circle(w1,dist(w1,A),w2,dist(w2,B)) if not close(dist(q,F),0)][0]
w3=circum(C,D,E); assert on_circle(w3,dist(w3,C),M,1e-6)
draw('miquel2','The same theorem with $D$ beyond $C$','Directed angles cover this order without a new case.',
     dict(A=A,B=B,C=C,D=D,E=E,F=F,M=M),'ABCA CD','','','MD ME MF',circles=[(w1,dist(w1,A),'aux'),(w2,dist(w2,B),'aux'),(w3,dist(w3,C),'aux')])
Ab,Bb,Cb=(0,0),(20,0),(0,21); Fb,Eb=(10,0),(0,10); Db=lerp(Bb,Cb,12/29)
v1,v2=circum(Bb,Fb,Db),circum(Cb,Eb,Db)
Xb=[q for q in circle_circle(v1,dist(v1,Bb),v2,dist(v2,Cb)) if not close(dist(q,Db),0)][0]
draw('bmt13','The second common point $X$ lies on circle $AEF$','The angle at $A$ is right, so $EF$ is a diameter of that circle.',
     dict(A=Ab,B=Bb,C=Cb,D=Db,E=Eb,F=Fb,X=Xb),'ABCA','EF','','XD XE XF',circles=[(v1,dist(v1,Bb),'aux'),(v2,dist(v2,Cb),'aux'),(mid(Eb,Fb),dist(Eb,Fb)/2,'key')],right='EAF',prefs={'A':225})
Ar,Br,Cr,Fr,Er=(0,4),(0,0),(6,0),(0,1),(3,2)
z1=circum(Ar,Er,Fr); z2=(2,.5)
Mr=[q for q in circle_circle(z1,dist(z1,Ar),z2,dist(z2,Br)) if not close(dist(q,Fr),0)][0]
z3=circum(Cr,Er,Mr); assert on_circle(z3,dist(z3,Cr),(4,0),1e-6)
draw('recover','The circle through $C$, $E$ and $M$ meets $BC$ again at $D$','$D$ is the point where the first small circle meets $BC$.',
     dict(A=Ar,B=Br,C=Cr,E=Er,F=Fr,M=Mr,D=(4,0)),'ABCA','','',circles=[(z1,dist(z1,Ar),'aux'),(z2,dist(z2,Br),'aux'),(z3,dist(z3,Cr),'key')],prefs={'D':270})
def frame(a,b,c):
    x=(a*a+c*c-b*b)/(2*a); return (x,sqrt(c*c-x*x)),(0,0),(a,0)
A,B,C=frame(14,15,13); Om=circum(A,B,C)
Ma,Mb,Mc=mid(B,C),mid(C,A),mid(A,B)
draw('medial','Circles through a vertex and two midpoints','All three pass through the circumcenter $O$.',
     dict(A=A,B=B,C=C,D=Ma,E=Mb,F=Mc,O=Om),'ABCA','','','OD OE OF',circles=[(mid(A,Om),dist(A,Om)/2,'aux'),(mid(B,Om),dist(B,Om)/2,'aux'),(mid(C,Om),dist(C,Om)/2,'aux')],right='ODB OEC OFA')
Df,Ef,Ff=foot(A,B,C),foot(B,C,A),foot(C,A,B); Hm=meet(A,Df,B,Ef)
draw('feet','Circles through a vertex and two feet of altitudes','All three pass through the orthocenter $H$.',
     dict(A=A,B=B,C=C,D=Df,E=Ef,F=Ff,H=Hm),'ABCA','AD BE CF','',circles=[(mid(A,Hm),dist(A,Hm)/2,'aux'),(mid(B,Hm),dist(B,Hm)/2,'aux'),(mid(C,Hm),dist(C,Hm)/2,'aux')],right='ADB BEC CFA',prefs={'H':20})

# ---------- G3.3.7 ----------
circs=[((t,0),sqrt(t*t-1),'given') for t in (1.7,3,-1.7,-3)]
draw('family','A family of circles with no common point','Every member $x^2+y^2-2tx+1=0$ has equal power $1$ at the origin; the points $(\\pm1,0)$ are members of radius zero.',
     dict(U=(1,0),V=(-1,0),a=(0,-3.6),b=(0,3.6)),'ab','',circles=circs,prefs={'U':270,'V':270})
ts=[-2+2*sqrt(6),-2-2*sqrt(6)]
circs=[((-t/2,0),3,'key') for t in ts]+[((0,0),2,'given')]
draw('through','Circles through two fixed points that touch $y=3$','The two members of the family have centers $1\\mp\\sqrt6$ on the $x$-axis.',
     dict(A=(1,sqrt(3)),B=(1,-sqrt(3)),a=(-5,3),b=(5,3),c=(1,-4.2),d=(1,4.2)),'ab','cd',circles=circs,prefs={'A':0,'B':0})
draw('rfam','A circle through $(0,\\pm3)$ touching $x=5$','Its center is on the $x$-axis.',
     dict(A=(0,3),B=(0,-3),T=(5,0),K=(8/5,0),a=(5,-4),b=(5,4)),'ab','KT','',circles=[((8/5,0),17/5,'key'),((0,0),3,'given')],prefs={'K':270,'T':0})
draw('coax','Three circles through the same two points','The common chord is $x=1/4$.',
     dict(A=(.25,sqrt(15)/4),B=(.25,-sqrt(15)/4)),'AB',circles=[((0,0),1,'given'),((2,0),2,'given'),((5,0),sqrt(47/2),'key')],prefs={'A':135,'B':225})
h_=5/3
draw('rchord','Common chord of two circles','The centers are $6$ apart.',
     dict(K=(0,0),L=(6,0),P=(h_,sqrt(9-h_*h_)),Q=(h_,-sqrt(9-h_*h_)),H=(h_,0)),'KL','PQ','',circles=[((0,0),3,'given'),((6,0),5,'given')],prefs={'H':315})
# r-tangents: equal tangents from the point (3,3)
Pt3=(3,3); tps={}
for nm,(c,rr) in zip('UVW',[((0,0),3),((5,0),2),((0,4),1)]):
    dd=dist(Pt3,c); ang=math.acos(rr/dd); u0=unit(sub(Pt3,c))
    tps[nm]=pt(c,(cos(ang)*u0[0]-sin(ang)*u0[1],sin(ang)*u0[0]+cos(ang)*u0[1]),rr)
    assert close(dist(Pt3,tps[nm]),3)
draw('rtan','Three equal tangents from one point','Each segment from $P$ touches one of the circles and has length $3$.',
     dict(P=Pt3,**tps),'PU PV PW',circles=[((0,0),3,'given'),((5,0),2,'given'),((0,4),1,'given')],prefs={'P':45})

# ---------- G3.3.8 ----------
c3=(5,0)
rad3=[]
for rr_,cd in [(3,5),(5,3)]:
    for tg in [rr_+sqrt(3),abs(rr_-sqrt(3))]:
        xx=(cd*cd-tg*tg+25)/10
        if xx*xx<cd*cd: rad3.append(((xx,sqrt(cd*cd-xx*xx)),rr_))
assert len(rad3)==4
draw('amc22','Two of the eight circles','One lies in the ring between the two centered circles; the other surrounds the inner one.',
     dict(O=(0,0),T=c3),'',circles=[((0,0),2,'given'),((0,0),8,'given'),(c3,sqrt(3),'given'),(rad3[0][0],3,'key'),(rad3[2][0],5,'key2')],prefs={'O':225,'T':270})
E1,E2=ext_tangents((0,0),2,(12,0),6,1); E3,E4=ext_tangents((0,0),2,(12,0),6,-1)
I1,I2=int_tangents((0,0),2,(12,0),6,1); I3,I4=int_tangents((0,0),2,(12,0),6,-1)
assert close(meet(E1,E2,E3,E4)[0],-6) and close(meet(I1,I2,I3,I4)[0],3)
draw('hom','Two centers of similarity','The external tangents meet at $E$ and the internal tangents at $I$.',
     dict(E=(-6,0),I=(3,0),a=E2,b=E4,c=lerp(I1,I2,1.25),d=lerp(I3,I4,1.25),e=lerp(I2,I1,1.6),f=lerp(I4,I3,1.6),k=(0,0),l=(12,0)),'kl','Ea Eb','ce df',circles=[((0,0),2,'given'),((12,0),6,'given')],prefs={'E':270,'I':270})
B5,C5,A5=(0,0),(15,0),(0,8); r5=5/7
draw('bmt23','Two circles in a right triangle','The smaller circle sits in the corner at $B$, the larger in the corner at $C$.',
     dict(A=A5,B=B5,C=C5),'ABCA','','',circles=[((r5,r5),r5,'key'),((15-16*r5,4*r5),4*r5,'key')],right='ABC')
draw('amc09','Circles in the corner touching a unit circle','The two answers have centers $(r,r)$ with $r=4\\pm2\\sqrt2$.',
     dict(O=(0,0),a=(0,9),b=(9,0)),'Oa Ob',circles=[((3,0),1,'given'),((4-2*sqrt(2),4-2*sqrt(2)),4-2*sqrt(2),'key'),((4+2*sqrt(2),4+2*sqrt(2)),4+2*sqrt(2),'key')],prefs={'O':225})
Rg_=6+3*sqrt(6); cg=(Rg_+6)/sqrt(3)
draw('gimy','Two circles inside a semicircle on $\\ell$','The large circle has its center on $\\ell$.',
     dict(A=(cg-Rg_,0),B=(cg+Rg_,0)),'AB',circles=[((0,2),2,'given'),((4*sqrt(3),6),6,'given'),((cg,0),Rg_,'key')],prefs={'A':270,'B':270})
o1,o2=(0,0),(10,0)
Mx,Nx=ext_tangents(o1,2,o2,4,1); Kx=mid(Mx,Nx)
assert close(Kx[0],22/5)
draw('rmid','The midpoint of a common tangent segment','It lies on the equal-power line $x=22/5$.',
     dict(M=Mx,N=Nx,K=Kx,a=(22/5,-5),b=(22/5,5.6)),'MN','ab','',circles=[(o1,2,'given'),(o2,4,'given')],prefs={'K':45})
Pd=circle_circle((0,0),6,(13,0),9)[0]
draw('tandist','A point at distances $6$ and $9$ from the centers','The two circles touch at $D$.',
     dict(K=(0,0),L=(13,0),P=Pd,D=(4,0),a=(4,-9.5),b=(4,9.5)),'KL','ab','PK PL',circles=[((0,0),4,'given'),((13,0),9,'given')],prefs={'D':315})
assert close(dist((-6,6.5),(0,4)),6.5) and close(dist((-6,6.5),(0,9)),6.5)
draw('kp','A common tangent and a common chord','$K$ is the midpoint of $MN$.',
     dict(M=(-6,0),N=(6,0),K=(0,0),P=(0,4),Q=(0,9)),'MN','KQ','',circles=[((-6,6.5),6.5,'given'),((6,6.5),6.5,'given')],prefs={'K':270})

# ---------- heptagon ----------
hep=[pt((0,0),deg(90+360*i/7),1) for i in range(7)]
draw('hept','A quadrilateral cut from a regular heptagon','Its sides are $a,a,b,c$ and its diagonals are $b$ and $c$.',
     dict(A=hep[0],B=hep[1],C=hep[2],D=hep[3],E=hep[4],F=hep[5],G=hep[6]),'ABCDEFGA','ABCEA','AC BE')

# ---------- challenge ----------
cx=(16+36-25)/8; Ac,Bc,Cc=(0,0),(4,0),(cx,sqrt(36-cx*cx))
Gc=(21/4,0); dv=21/4+5/(2*sqrt(2)); ev=21/4+21/(2*sqrt(2))
o1,o2=circum(Ac,Cc,(dv,0)),circum((ev,0),Bc,Cc)
Fc=[q for q in circle_circle(o1,dist(o1,Ac),o2,dist(o2,Bc)) if not close(dist(q,Cc),0)][0]
assert close(dist(Fc,(dv,0)),2) and close(dist(Fc,(ev,0)),7) and close(cross(sub(Fc,Cc),sub(Gc,Cc)),0)
draw('aime19','Two circles through $C$ and $F$','Line $CF$ meets line $AB$ at $G$, where the two circles have equal power.',
     dict(A=Ac,B=Bc,C=Cc,D=(dv,0),E=(ev,0),F=Fc,G=Gc),'ABCA AE','CF','DF EF',circles=[(o1,dist(o1,Ac),'aux'),(o2,dist(o2,Bc),'aux')],prefs={'G':270,'D':270,'E':270,'B':270})
m=sqrt(0.69); xc=96*m/(2*(3+4*0.69)); cen=(xc,m*xc); rad=16-dist(cen,(-5,12))
draw('aime05','A circle inside one given circle and outside the other','Its center is on an ellipse with foci at the two given centers.',
     dict(K=(-5,12),L=(5,12),Z=cen,O=(0,0)),'OZ','KZ LZ',circles=[((-5,12),16,'given'),((5,12),4,'given'),(cen,rad,'key')],prefs={'O':225})
pv=sqrt(72); al=asin(4/pv); be=asin(8/pv)
Xz=meet((0,0),deg(math.degrees(al)),(1.5*pv,0),add((1.5*pv,0),(cos(be),sin(be))))
Yz=meet((0,0),deg(-math.degrees(al)),(1.5*pv,0),add((1.5*pv,0),(cos(be),sin(be))))
oc=circum((0,0),Xz,Yz)
assert close(dist(oc,Xz),9) and close(dist(Xz,Yz),4*sqrt(14))
R3=4*3
far=pt((0,0),deg(math.degrees(al)),2*pv*cos(al)*1.9); far2=pt((0,0),deg(-math.degrees(al)),2*pv*cos(al)*1.9)
draw('cmimc17','An internal tangent cutting the two external tangents','$\\omega$ is the incircle of $PXY$ and $\\Omega$ is an excircle.',
     dict(P=(0,0),X=Xz,Y=Yz,a=far,b=far2),'Pa Pb','XY','',circles=[((pv,0),4,'given'),((3*pv,0),R3,'given')],prefs={'P':180})
q=44-6*sqrt(35)
draw('aime08','Two circles in the base corners','Circle $P$ has radius $16$ and circle $Q$ is externally tangent to it.',
     dict(A=(28,96),B=(0,0),C=(56,0)),'ABCA',circles=[((104/3,16),16,'given'),((4*q/3,q),q,'key')])

# == Figures added in the volume review (2026-12-22) ==
# The two members tangent to y = x + 3 (p-member)
t1,t2=3-2*sqrt(5),3+2*sqrt(5)
r1,r2=sqrt(t1*t1-1),sqrt(t2*t2-1)
assert close(abs(t1+3)/sqrt(2),r1) and close(abs(t2+3)/sqrt(2),r2) and close(r1*r1+r2*r2,56)
f1,f2=foot((t1,0),(0,3),(1,4)),foot((t2,0),(0,3),(1,4))
from figlib import Fig
fm=Fig('member','The line y equals x plus 3 and the two circles of the family that touch it, with centers on the x-axis','The two members of the family that touch $y=x+3$, with centers $(3\\pm2\\sqrt5,0)$. All members meet the $x$-axis at points $x_1$, $x_2$ with $x_1x_2=1$.',(-4,15.2,-7.6,12),width=330)
fm.seg((-3.5,0),(15,0)); fm.seg((0,-5),(0,11)); fm.seg((-3.7,-.7),(7.5,10.5),'key')
for t,r,q in ((t1,r1,f1),(t2,r2,f2)): fm.circle((t,0),r); fm.dot((t,0),2.8); fm.dot(q,2.8); fm.seg((t,0),q,'aux')
gallery.figs['member']=fm.svg()

# ---- problems drawn in the figure pass (2026-12-23) ----
from quick import *  # noqa: F401,F403,E402
def keep(f):
    assert f.name not in gallery.figs, f.name
    gallery.figs[f.name] = f.svg()
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
R, a, b = 4.0, 1.8, 1.4; al = math.degrees(math.acos((2.2 ** 2 + 2.6 ** 2 - 3.2 ** 2) / (2 * 2.2 * 2.6))); t0 = 90 + al / 2; t1 = 90 - al / 2
Z = {"P": mul(deg(t0), 2.2), "Q": mul(deg(t1), 2.6), "A": mul(deg(t0), 4), "B": mul(deg(t1), 4), "X": (0.0, 4 / math.cos(math.radians(al / 2)))}; Z["C"] = lerp(Z["P"], Z["Q"], a / 3.2); assert near(dist(Z["P"], Z["Q"]), 3.2) and near(dot(sub(Z["X"], Z["C"]), sub(Z["Q"], Z["P"])), 0)
keep(draw("c-open", "Two circles inside a large one, touching it at A and B and each other at C, with the tangents XA, XB and the line XC", "$XA=XB=XC$, and $XC$ is the common tangent at $C$.", Z, given="XA XB", key="XC", aux="PQ", circ=[(O, 4, g), ("P", a, g), ("Q", b, g)], right="C:XQ", names={"P": "", "Q": ""}))
Z = {"O": O, "Q": (6.0, 0.0), "H": (13 / 4, 0.0), "a": (13 / 4, 2.6), "b": (13 / 4, -2.6)}; assert near(Z["H"][0] ** 2 - 4, (Z["H"][0] - 6) ** 2 - 1)
keep(draw("c-sign", "The circles with radii 2 and 1 and centers 6 apart with their radical axis", "The axis crosses at $x=\\frac{13}4$, nearer the larger circle.", Z, given="OQ", key="ab", circ=[("O", 2, g), ("Q", 1, g)], right="H:aQ", lens="OH=13/4", names={"O": "", "Q": "", "H": ""}, hide="a b"))
A, B, C = (-1.0, 1.0), (5.0, 1.0), (-1.0, 4.0); Z = {"A": A, "B": B, "C": C, "R": (3.0, -2.0), "a": (3.0, -5.0), "b": (3.0, 6.0), "c": (-6.5, -2.0), "d": (8.0, -2.0), "e": (1.6, -4.8), "f": (6.9, 5.8)}; pw = [dist(Z["R"], p) ** 2 - q for p, q in ((A, 16), (B, 4), (C, 43))]; assert near(pw[0], pw[1]) and near(pw[0], pw[2])
keep(draw("c-third", "Three circles with their three radical axes meeting at (3, -2)", "The axes $x=3$, $y=-2$ and $y=2x-8$ (blue) meet at $(3,-2)$.", Z, aux="ab cd", key="ef", circ=[("A", 4, g), ("B", 2, g), ("C", math.sqrt(43), g)], names={"A": "", "B": "", "C": "", "R": ""}, hide="a b c d e f"))
Z = {"U": O, "V": (12.0, 0.0), "P": (0.0, 4.0), "Q": (12.0, 9.0), "M": (6.0, 0.0)}; Z["D"] = lerp(Z["P"], Z["Q"], 4 / 13); assert near(dist(Z["M"], Z["D"]), 6)
keep(draw("c-mid", "Two touching circles with radii 4 and 9 with their common tangents meeting at M", "$MU=MD=MV=6$.", Z, given="UV PQ", key="MD", aux="PU QV", circ=[("P", 4, g), ("Q", 9, g)], right="D:MQ", lens="UM=6; MV=6; PU=4; QV=9", names={"P": "", "Q": ""}))
Z = {"U": O, "V": (6.0, 0.0), "P": (0.0, 1.0), "Q": (6.0, 9.0), "H": (6.0, 1.0)}; assert near(dist(Z["P"], Z["Q"]), 10)
keep(draw("c-touch", "Circles with radii 1 and 9 on a line, touching each other", "The right triangle has hypotenuse $10$ and legs $8$ and $6$.", Z, given="UV", key="PQ", aux="PH QV PU", circ=[("P", 1, g), ("Q", 9, g)], right="H:PQ", lens="PQ=10; HQ=8; UV=6", names={"P": "", "Q": "", "H": ""}))
u_ = deg(60); Z = {"P": O, "A": (-2.0, 0.0), "B": (3.0, 0.0), "C": mul(u_, 1.5), "D": mul(u_, 4.0)}; Q = circum(Z["A"], Z["B"], Z["C"]); Z["X"] = second(O, Z["C"], Q)
keep(draw("c-order", "P between A and B but outside the segment CD, with the circle through A, B and C", "$PA\\cdot PB=PC\\cdot PD=6$, but the circle through $A$, $B$, $C$ meets line $CD$ again on the other side of $P$.", Z, given="AB", key="CD", aux="CX", circ=[(Q, dist(Q, Z["A"]), "aux")], names={"X": ""}))
T = tri(7, 6.2, 6.6); A_ = angle_at(T["A"], T["B"], T["C"]); T = {"B": O, "C": (7.0, 0.0)}; T["A"] = meet(O, deg(68), T["C"], add(T["C"], deg(180 - 62))); assert near(angle_at(T["A"], T["B"], T["C"]), 50)
Z = {**T, "D": lerp(T["B"], T["C"], .45), "E": lerp(T["C"], T["A"], .5), "F": lerp(T["A"], T["B"], .55)}; c1, c2, c3 = circum(Z["A"], Z["E"], Z["F"]), circum(Z["B"], Z["D"], Z["F"]), circum(Z["C"], Z["D"], Z["E"]); Z["M"] = refl(Z["F"], c1, c2); assert near(dist(Z["M"], c3), dist(c3, Z["D"])) and near(angle_at(Z["M"], Z["E"], Z["F"]), 130)
keep(draw("c-miquel", "Triangle ABC with the three circles through a vertex and the two points on its sides, meeting at M", "The three circles meet at $M$. Here $\\angle A=50^\\circ$.", Z, given="ABCA", key="ME MF", circ=[(c1, dist(c1, Z["A"]), "key2"), (c2, dist(c2, Z["B"]), "aux"), (c3, dist(c3, Z["C"]), "aux")], ang="M:EF=130°", ang2="A:BC"))
Z = {"O": O, "C": (5 / 3, 0.0), "P": (3.0, 0.0)}; cs = [((5 / 3, 0.0), 4 / 3, "key")] + [((t, 0.0), math.sqrt(t * t - 1), "aux") for t in (1.15, 2.3, -1.15, -5 / 3)]
keep(draw("c-radius", "Members of the family of circles with the one through (3, 0)", "Members of the family. The one through $(3,0)$ has center $\\left(\\frac53,0\\right)$.", Z, key="CP", circ=cs, axes=(-3.6, 5, -2.4, 2.4), names={k: "" for k in "OCP"}))
# more figures, 2026-12-25
def ol_(n, s_): return "; ".join("%s%s-%s%s!=%s" % (n, w[0], n, w[1], w[3:]) for w in s_.split())   # labels outside a counterclockwise polygon
def cp_(n, T, k=1.0, dx=0.0, dy=0.0): return {n + m: add(mul(p, k), (dx, dy)) for m, p in T.items()}   # a copy with names in front, k times as large
def cl_(n, ks): return "-".join(n + q for q in ks)
from quick import *  # noqa: F401,F403,E402
O = (0.0, 0.0); s = math.sqrt(3); g = "given"; r2 = math.sqrt(2)
def arcp(c, r, a, b): return param(lambda t: add(c, mul(deg(t), r)), a, b)
def fl2(a, b, x0, x1): return ((x0, a * x0 + b), (x1, a * x1 + b))
def lnx(p, q, a, b): return (lerp(p, q, a), lerp(p, q, b))
Z = {"O": O, "a": (2.0, 0.0), "b": mul(deg(120), 3)}
keep(draw("c-concentric", "Two concentric circles with radii 2 and 3", "Same center, radii $2$ and $3$.", Z, key="Oa", key2="Ob", circ=[("O", 2, "key"), ("O", 3, "key2")], lens="Oa=2; Ob=3", names={"O": ""}, hide="a b"))
Z = {"O": O, "Q": (3.0, 0.0), "u": (1.5, 2.6), "v": (1.5, -2.6), "p": (2.0, 2.6), "q": (2.0, -2.6)}
for x, r_ in ((1.5, 1.0), (2.0, 2.0)): assert near(x * x - r_ ** 2, (x - 3) ** 2 - 1)
keep(draw("c-empty", "The circles with center O and radii 1 and 2, the circle with center (3, 0) and radius 1, and two parallel radical axes", "The third circle has a radical axis with each of the other two. These axes are parallel.", Z, aux="uv pq", circ=[("O", 1, g), ("O", 2, "key"), ("Q", 1, "key2")], hide="u v p q", names={"O": "", "Q": ""}))
# ---- end of the figure pass ----
# ---- more practice for thin sections (2026-12-26) ----
a5 = math.sqrt(205); Y25 = tri(a5, 25, 20); Y25["D"] = mid(Y25["A"], Y25["B"]); Y25["E"] = mid(Y25["A"], Y25["C"]); Y25["F"] = (.7 * a5, 0.0); Y25["G"] = meet(Y25["B"], Y25["E"], Y25["C"], Y25["D"])
o1, o2 = circum(Y25["B"], Y25["F"], Y25["E"]), circum(Y25["C"], Y25["F"], Y25["D"]); Y25["P"] = refl(Y25["F"], o1, o2); assert near(dot(sub(Y25["D"], Y25["P"]), sub(Y25["E"], Y25["P"])), 0) and near(dot(sub(Y25["D"], Y25["G"]), sub(Y25["E"], Y25["G"])), 0)
keep(draw("p-yale25", "Triangle ABC with midpoints D and E, the medians BE and CD meeting at G, the circles BFE and CFD, and the circle through G, D, E and P", "The circles $BFE$ and $CFD$ meet again at $P$, on the circle $GDE$.", Y25, given="ABCA", key="BE CD", circ=((o1, "B", "aux"), (o2, "C", "aux"), (circum(Y25["G"], Y25["D"], Y25["E"]), "G", "key2")), width=460))
H3 = {"B": (0.0, 0.0), "C": (2.0, 0.0), "D": (1.0, 0.0)}; H3["A"] = meet(H3["B"], deg(50), H3["C"], add(H3["C"], deg(110))); th = math.atan2(H3["A"][1], H3["A"][0] - 1)
rb, rc = math.tan((math.pi - th) / 2), math.tan(th / 2); cB, cC = (0.0, rb), (2.0, rc); H3["X"] = add(H3["D"], unit(sub(H3["A"], H3["D"])))
H3["P"] = mul(deg(50), 2 * rb * math.sin(math.radians(50))); H3["Q"] = add(H3["C"], mul(deg(110), 2 * rc * math.sin(math.radians(70)))); assert near(dist(cB, H3["X"]), rb) and near(dist(cC, H3["X"]), rc) and near(angle_at(H3["P"], H3["A"], H3["Q"]), 70)
keep(draw("p-hmmt03", "Triangle ABC with the median AD, the two circles touching BC at B and C and touching AD at the same point X, and the points P and Q", "Both circles touch $AD$ at $X$.", H3, given="ABCA AD", key="PQ", circ=((cB, "B", "aux"), (cC, "C", "aux")), at={"X": 60, "D": -90, "P": 120, "Q": 30, "B": -110, "C": -70}, width=430))
# ---- end of the added practice ----
gallery.write()
