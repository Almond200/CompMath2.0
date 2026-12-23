import itertools as it, math
P=it.permutations; C=math.comb
# 2013 smt adv 4
print("smt", "".join(map(str,sorted(P(range(1,8)))[2012])))
w=sorted(set(P("lewis")));print("lewis",w.index(tuple("lewis"))+1)
print("43512",sorted(P("12345"))[54])
print("ahsme86",sorted(P("AHSME"))[85])
print("usamo",sorted(P("AMOSU")).index(tuple("USAMO"))+1)
print("2457 17th",sorted(P("2457"))[16])
# cayley 2014 22: digits abcde: d1 d2 d3 d4 d5: thousands(d2)>hundreds(d3), d2>d1, tens(d4)>d3, d4>d5
print("cay22",sum(1 for p in P([1,3,5,7,9]) if p[1]>p[2] and p[1]>p[0] and p[3]>p[2] and p[3]>p[4]))
print("lehigh19",sum(1 for n in range(10000,100000) if len(set(str(n)))==5 and int(str(n)[4])==sum(map(int,str(n)[:4]))))
print("lehigh12",sum(1 for n in range(1,1200) if len(set(str(n)))==len(str(n))))
print("amc8 23",sum(1 for n in range(1000,10000) if len(set(str(n)))==4 and n%5==0 and max(str(n))=="5"))
print("hmmt adv3",sum(1 for n in range(1000,10000) if len(set(str(n)))<4))
# 2015 utah j29: children A1 A2 B1 B2 C; cookies SS PP O
cs=set(P("SSPPO"));print("utah29",sum(1 for c in cs if c[0]==c[1] and c[2]!=c[3]))
# mmaths 2016 7
for n in range(4,20):
  t=sum(C(n,k)*C(n-k,n-4) for k in range(5))
  if t==2016: print("mmaths n",n)
# arml local 7: a<b<c>d<e>f>g
print("arml7",sum(1 for p in P(range(1,8)) if p[0]<p[1]<p[2]>p[3]<p[4]>p[5]>p[6]))
print("heavy",sum(1 for p in P(range(1,6)) if p[0]+p[1]<p[3]+p[4]))
print("hmmt4608",sum(1 for p in P(range(1,9)) if p[0]-p[1]+p[2]-p[3]+p[4]-p[5]+p[6]-p[7]==0))
print("15A",sum(1 for p in set(P("AAAAABBBBBCCCCC")) if "A" not in p[:5] and "B" not in p[5:10] and "C" not in p[10:]) if False else sum(C(5,k)**3 for k in range(6)))
def words(ms,L):
  return len(set(x for x in P(ms,L)))
print("combo3",words("combo",3),"all",sum(words("combo",L) for L in range(1,6)))
print("bookkeeper",words("BOOKKEEPER",3),"math3",words("MATHEMATICS",3))
# 2007 hmmt comb1: 9 people, B,J together or not, A,J2 not both
ppl=range(9)
print("hmmt41",sum(1 for s in it.combinations(ppl,5) if ((0 in s)==(1 in s)) and not (2 in s and 3 in s)))
# 2012 aime ii 3
prof=[(d,g,i) for d in range(3) for g in "MF" for i in range(2)]
print("aime88",sum(1 for s in it.combinations(prof,6) if sum(p[1]=="M" for p in s)==3 and all(sum(p[0]==d for p in s)==2 for d in range(3))))
# gimy 2x2 grid
print("gimy",sum(1 for p in P([1,2,3,4]) if abs(p[0]-p[1])<=2 and abs(p[2]-p[3])<=2 and abs(p[0]-p[2])<=2 and abs(p[1]-p[3])<=2))
dom=["RR","RB","BR","BB"];print("dominos",sum(1 for p in P(dom) if all(p[i][1]==p[i+1][0] for i in range(3))))
print("dominoes",len({frozenset([a,b]) if a!=b else (a,) for a in range(13) for b in range(13)}))
# pascal 2010 25: 6 teams each 3 games: 3-regular graphs on 6 labelled vertices
E=list(it.combinations(range(6),2))
print("cubic6",sum(1 for s in it.combinations(E,9) if all(sum(v in e for e in s)==3 for v in range(6))))
# bmmt 17 2021 words of B,M,T with exactly 12 perms
from collections import Counter
tot=0
for L in range(1,15):
  for cnts in it.product(range(L+1),repeat=3):
    if sum(cnts)!=L: continue
    m=math.factorial(L)//math.prod(math.factorial(c) for c in cnts)
    if m==12: tot+=m
print("bmt12",tot)
# 2020 pumac a comb2: 6 coins, choose 3 each time, eventually dot counts {0..5}: total dots 15 -> 5 steps
cnt=0
for seq in it.product(list(it.combinations(range(6),3)),repeat=5):
  d=[0]*6
  for t in seq:
    for c in t: d[c]+=1
  if sorted(d)==[0,1,2,3,4,5]: cnt+=1
print("pumac79200",cnt)
