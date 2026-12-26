// Number Theory III · curriculum/packets/N3.6.md and tools/curriculum/verify/n3_06.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.6"] = {
  title: "Advanced Diophantine Equations and Integer Bounds",
  opening: {
    body: String.raw`Number Theory II solved integer equations by factoring, by testing residues and by bounding (N2.7, N2.8). Each of those tools ends a problem the same way: it leaves finitely many candidates, and a check finishes. This chapter is about the equations where that is not enough. Some have infinitely many solutions, and the answer is a description of all of them. Others have finitely many, but no single modulus or factorization proves it.

Start with a search. Which pairs of positive integers $x\le y$ satisfy $x^2+y^2+1=3xy$?

{{item:e-open}}

{{item:c-open}}

The search finds eight pairs below $1{,}000$ and suggests a rule: each pair $(x,y)$ leads to $(y,3y-x)$. But no search shows that the rule produces every solution. A ninth pair, unrelated to the others, could appear at $y=10^9$. Section 4 proves that it cannot, by running the rule backwards. From any solution, the move $(x,y)\to(3x-y,x)$ gives a smaller solution, until $(1,1)$ is reached. The proof needs two facts about the reverse move: it produces positive integers, and it strictly decreases. Both are inequalities, and the chapter keeps returning to the same two questions. What must decrease, and which assumptions make the step legal?

The other sections make the same demand on finite problems. A count of solutions of a linear equation needs exact endpoints (Section 1). A reciprocal equation is classified by divisors without listing them (Section 2). A quadratic form is parametrized completely, including the point the parametrization misses (Section 3). The largest sum that several coin values cannot make is certified by a table that proves its own minimality (Section 5). Section 6 uses orders and valuations to cut an exponential equation down to a finite search.

### What you need

The chapter uses linear Diophantine equations (N1.8), the factoring and bounding of Chapter N2.8, the rational line through a point of a conic (N2.7), Vieta's formulas (A1.5.4), and orders and valuations (N3.2, N3.3).

- If $g=\gcd(a,b)$ divides $n$, then $ax+by=n$ has integer solutions, and any two differ by a multiple of $\left(\frac bg,-\frac ag\right)$ (N1.8).
- An equation that can be written as $XY=N$ has one solution for each way of writing $N$ as a product of two factors (N2.8).
- The primitive Pythagorean triples come from a rational line through a point of the unit circle (N2.7).
- The roots of $x^2-sx+q$ add to $s$ and multiply to $q$ (A1.5.4).
- For coprime coins $a$ and $b$, the largest amount that cannot be paid is $ab-a-b$ (N2.8).`
  },
  sections: {
    "N3.6.1": {
      body: String.raw`### The parameter of a linear equation

Number Theory II solved $ax+by=n$ (N2.8, and N3.1 for the inverse that produces a first solution). Every solution comes from one solution by a single integer parameter. A count of the solutions that meet extra conditions is therefore a count of integers $t$. The work is to turn each condition into a condition on $t$.

:::theorem lin | Linear families
Let $a$ and $b$ be positive integers, $g=\gcd(a,b)$, $g\mid n$, and $(x_0,y_0)$ one integer solution of $ax+by=n$. Put $a'=\frac ag$ and $b'=\frac bg$.
1. The integer solutions are $x=x_0+b't$, $y=y_0-a't$, one for each integer $t$.
2. A bound on $x$ or on $y$ is an interval for $t$. The positive solutions are the integers $t$ with $\frac{1-x_0}{b'}\le t\le\frac{y_0-1}{a'}$.
3. A residue condition $x\equiv r\pmod m$ becomes $b't\equiv r-x_0\pmod m$. It has a solution exactly when $\gcd(b',m)\mid r-x_0$, and then $t$ fills one class modulo $\frac m{\gcd(b',m)}$. Two residue conditions intersect by the Chinese remainder theorem, and the intersection may be empty.
:::

__Proof.__ 1. If $(x,y)$ is a solution, then $a(x-x_0)=-b(y-y_0)$, so $a'(x-x_0)=-b'(y-y_0)$. As $\gcd(a',b')=1$, $b'\mid x-x_0$. Write $x-x_0=b't$; then $y-y_0=-a't$. Conversely each $t$ gives a solution, and different $t$ give different $x$.

2. $x\ge1$ means $b't\ge1-x_0$, and $y\ge1$ means $a't\le y_0-1$.

3. This is the solvability of a linear congruence (N2.1). If $d=\gcd(b',m)$ divides $r-x_0$, dividing by $d$ leaves a congruence modulo $\frac md$ with a unit coefficient. $\square$

Part 2 says that $y$ falls as $x$ rises: the step in $y$ is $-a'$. An exact count needs both endpoints, rounded the right way.

{{item:e-smt23}}

{{item:c-lin}}

### Residue conditions and empty intersections

A residue condition on $x$ selects one class of $t$, and a residue condition on $y$ selects another. Whether both can hold together is a question about the modulus, not about the size of the interval.

{{item:e-band}}

{{fig:band}}

{{item:c-xy}}

### Varying a bound

The same parametrization answers the reverse question: how large must $n$ be before the family has enough room? The residue class of $t$ is fixed by $n$ modulo the moduli involved, and the interval has length roughly $\frac n{ab}$. So the least feasible $n$ is found by testing the few $n$ just above a size estimate.

### More than two variables

With three variables, fix one of them and count the solutions of the two-variable equation that remains. The count is a sum of interval lengths, and the parity or residue of the fixed variable decides which interval applies.

{{item:c-3var}}

### Practice

{{item:p-amc26}}

{{item:p-first}}

{{item:p-hmmt15}}

{{item:p-aime09}}`
    },
    "N3.6.2": {
      body: String.raw`### Clearing denominators with a coefficient

Chapter N2.8 cleared the denominators in $\frac1x+\frac1y=\frac1n$ and found $(x-n)(y-n)=n^2$. With a numerator $m>1$ the same move needs one more factor. Let $m$ and $n$ be coprime positive integers, and multiply $\frac1x+\frac1y=\frac mn$ by $mnxy$:
$$\begin{gathered}mn(x+y)=m^2xy,\\(mx-n)(my-n)=n^2.\end{gathered}$$
The product is the same $n^2$, but now each factor must also be $\equiv-n\pmod m$, since $mx-n\equiv-n$.

:::theorem recip | Reciprocal pairs
Let $m$ and $n$ be coprime positive integers.
1. Positive integers $x$ and $y$ satisfy $\frac1x+\frac1y=\frac mn$ exactly when $d=mx-n$ and $e=my-n$ are positive and $de=n^2$.
2. So the ordered solutions match the divisors $d$ of $n^2$ with $d\equiv-n\pmod m$, by $x=\frac{d+n}m$ and $y=\frac{n^2/d+n}m$. The test on $d$ forces the same test on $\frac{n^2}d$.
3. The diagonal $x=y$ comes from $d=n$, which passes the test only when $m\mid2n$, that is, $m=1$ or $m=2$. For $m\ge3$ the unordered solutions are exactly half the ordered ones.
:::

__Proof.__ 1. The identity above gives $de=n^2$. Positivity: $\frac1x<\frac mn$, so $x>\frac nm$ and $d>0$; in the same way $e>0$. Conversely, if $d$ and $e$ are positive with $de=n^2$ and $m$ divides $d+n$ and $e+n$, then $x=\frac{d+n}m$ and $y=\frac{e+n}m$ are positive integers, and the identity read backwards gives $\frac1x+\frac1y=\frac mn$.

2. The point is the claim about $e=\frac{n^2}d$. Since $\gcd(m,n)=1$, $n$ is a unit modulo $m$, and so is $d$ when $d\equiv-n$. Then $e\equiv n^2d^{-1}\equiv n^2(-n)^{-1}=-n$. (For $m=1$ every congruence holds.)

3. $n\equiv-n\pmod m$ means $m\mid2n$, and as $\gcd(m,n)=1$, $m\mid2$. $\square$

The test is decided prime by prime, as the divisor counts of Chapter N3.4 were. A divisor $d$ of $n^2$ is a product of prime powers, and its residue modulo $m$ is the product of their residues. When each prime of $n$ has a small order modulo $m$, the test becomes a condition on the exponents, and the count needs no list.

{{item:e-egypt}}

{{item:c-egypt200}}

{{item:e-seven}}

{{item:c-m1}}

### Other factorizations

The same three questions come with every product equation. What is the product? Which sign and size conditions make each factor positive, or force it to be small? Which congruence must each factor satisfy? An identity produces the product: $a^3+b^3+c^3-3abc=(a+b+c)\left(a^2+b^2+c^2-ab-bc-ca\right)$, a difference of squares, or a quadratic form that splits over the integers.

### Practice

{{item:p-five}}

{{item:p-mbmt17}}

{{item:p-chmmc26}}

{{item:p-umd18}}

{{item:p-ahsme99}}

{{item:p-cmimc17}}`
    },
    "N3.6.3": {
      body: String.raw`### A rational line through a known point

Chapter N2.7 found every Pythagorean triple from one rational point on the unit circle: a line through $(-1,0)$ with rational slope meets the circle again at a rational point, and every rational point arises this way. The method works for any conic with one known rational point, but two steps need care on other conics. The first is the point the family of lines misses. The second is the common factor that may appear when denominators are cleared.

The conic here is $X^2+XY+Y^2=1$. By the law of cosines, a triangle with sides $x$, $y$ and $z$ and a $120^\circ$ angle between $x$ and $y$ has $z^2=x^2+xy+y^2$, so the integer solutions are the integer triangles with a $120^\circ$ angle. Dividing by $z^2$ gives a rational point $(X,Y)=\left(\frac xz,\frac yz\right)$ on the conic.

Try two lines through $(-1,0)$. The line of slope $\frac12$ meets the conic again at $\left(\frac37,\frac57\right)$, as {{ref:fig:conic}} shows: the triangle with sides $3$, $5$ and $7$. The line of slope $\frac14$ meets it at $\left(\frac57,\frac37\right)$, the same triangle with $x$ and $y$ exchanged. Computed from the slope, that point comes out as $\left(\frac{15}{21},\frac9{21}\right)$, and clearing the denominator gives $(15,9,21)=3\cdot(5,3,7)$. So both steps that need care already show: a common factor $3$, and a triangle that appears twice.

{{fig:conic}}

:::theorem eis | Triangles with a $120^\circ$ angle
1. The line through $(-1,0)$ with slope $t$ meets $X^2+XY+Y^2=1$ again at $X=\frac{1-t^2}{1+t+t^2}$, $Y=\frac{t(2+t)}{1+t+t^2}$. Every rational point other than $(-1,0)$ and $(-1,1)$ comes from exactly one rational $t$; the point $(-1,1)$ lies on the vertical line, which has no slope.
2. Let $m>n>0$ be coprime. The numbers $m^2-n^2$, $2mn+n^2$ and $m^2+mn+n^2$ have greatest common divisor $3$ if $m\equiv n\pmod3$ and $1$ otherwise.
3. The primitive solutions of $x^2+xy+y^2=z^2$ in positive integers, with $\{x,y\}$ unordered, are exactly $\{x,y\}=\left\{m^2-n^2,2mn+n^2\right\}$ and $z=m^2+mn+n^2$ for coprime $m>n>0$ with $m\not\equiv n\pmod3$, each triangle once. The perimeter is $(2m+n)(m+n)$.
:::

__Proof.__ __Part 1.__ Substitute $Y=t(X+1)$. The equation becomes $X^2-1+tX(X+1)+t^2(X+1)^2=0$, and $X+1$ divides each term:
$$(X+1)\left[(X-1)+tX+t^2(X+1)\right]=0.$$
The second factor gives $X(1+t+t^2)=1-t^2$, which is the formula, and then $Y=t(X+1)$. Conversely a rational point with $X\ne-1$ lies on the line of slope $t=\frac Y{X+1}$, a rational number. The points with $X=-1$ satisfy $Y^2-Y=0$, so they are $(-1,0)$ and $(-1,1)$.

__Part 2.__ A prime $p$ dividing $m^2-n^2$ and $n(2m+n)$ does not divide $n$, or it would divide $m$. So $p\mid2m+n$. If $p\mid m+n$, then $p$ divides $(2m+n)-(m+n)=m$, which is impossible; so $p\mid m-n$, and then $p$ divides $(2m+n)-2(m-n)=3n$, so $p=3$. Conversely $m\equiv n\pmod3$ makes $3$ divide all three numbers: $m-n$, $2m+n=2(m-n)+3n$ and $m^2+mn+n^2=(m-n)^2+3mn$. And $9$ cannot divide both of the first two. Since $3\nmid n$ (it would divide $m$ too), $m+n\equiv2n\not\equiv0$, and the power of $3$ in $m^2-n^2$ is the power in $m-n$. If $9\nmid m-n$, that power is $3^1$. If $9\mid m-n$, then $2m+n=2(m-n)+3n$ is divisible by $3$ exactly once, and so is $n(2m+n)$.

__Part 3.__ A positive solution gives a point with $X,Y>0$. $Y>0$ needs $t>0$ or $t<-2$, and $X>0$ needs $-1<t<1$; together, $0<t<1$. Write $t=\frac nm$ in lowest terms, so $m>n>0$. Clearing denominators shows that $(x,y,z)$ is proportional to $\left(m^2-n^2,\,2mn+n^2,\,m^2+mn+n^2\right)$, so a primitive solution is this triple divided by the factor of part 2. $\square$

When $m\equiv n\pmod3$ the reduced triangle is already on the list, with $x$ and $y$ exchanged. Put $m'=\frac{m+2n}3$ and $n'=\frac{m-n}3$. Then $m'>n'>0$, $m=m'+2n'$ and $n=m'-n'$, so $\gcd(m',n')=1$, and $m'-n'=n$ is not divisible by $3$. A short computation gives
$$\begin{aligned}m'^2-n'^2&=\tfrac13\left(2mn+n^2\right),\\2m'n'+n'^2&=\tfrac13\left(m^2-n^2\right).\end{aligned}$$
So each unordered triangle comes from one pair with $m\not\equiv n$, giving $(x,y)$, and one with $m\equiv n$, giving $(y,x)$. Listing only the pairs with $m\not\equiv n\pmod 3$ gives every triangle once. Finally $(m^2-n^2)+(2mn+n^2)+(m^2+mn+n^2)=2m^2+3mn+n^2=(2m+n)(m+n)$.

{{item:e-120}}

{{item:c-52}}

{{item:e-120count}}

The same steps work for $x^2+2y^2=z^2$, through the point $(-1,0)$ of $X^2+2Y^2=1$. There the common factor is $2$, and it appears when $m$ is even.

### Practice

{{item:p-x2y2}}

{{item:p-z91}}

{{item:p-aime11}}`
    },
    "N3.6.4": {
      body: String.raw`### The other root

A symmetric quadratic equation in $x$ and $y$ is a quadratic in each variable. Fix $x$, and $y$ is a root of a quadratic with integer coefficients. Its other root, by Vieta's formulas (A1.5.4), is an integer expression in $x$ and $y$, and it is a second solution. The opening's rule $(x,y)\to(y,3y-x)$ is this move.

:::theorem jump | Vieta descent
Let $k$ and $c$ be integers.
1. If $(x,y)$ is an integer solution of $x^2-kxy+y^2+c=0$, so is $(x,kx-y)$, and $y(kx-y)=x^2+c$.
2. If $x<y$ are positive integers with $x^2+y^2+1=kxy$, then $y'=kx-y$ satisfies $1\le y'\le x$. So $(y',x)$ is a positive solution whose larger entry is smaller than $y$.
3. The equation $x^2+y^2+1=kxy$ has positive solutions only for $k=3$, and every positive solution with $x\le y$ comes from $(1,1)$ by repeating $(x,y)\to(y,3y-x)$.
:::

__Proof.__ 1. As a quadratic in $y$, the equation is $y^2-kx\cdot y+\left(x^2+c\right)=0$. Its two roots have sum $kx$ and product $x^2+c$.

2. Here $c=1$, so $y'=\frac{x^2+1}y>0$, and $y'$ is an integer. As $y\ge x+1$, $y'\le\frac{x^2+1}{x+1}=x-1+\frac2{x+1}$, which is less than $x$ for $x\ge2$ and equal to $1$ for $x=1$.

3. Start from any positive solution with $x\le y$ and apply part 2 while $x<y$. The larger entry strictly decreases, so the process stops, at a solution with $x=y$. Then $2x^2+1=kx^2$, so $x^2\mid1$: $x=1$ and $k=3$. Each step of the descent is undone by $(x,y)\to(y,3y-x)$, so running the steps backwards from $(1,1)$ reaches the solution we started from. $\square$

Three facts made the descent work, and each must be checked again in a new equation. The other root is an integer (part 1). It is positive. And it is strictly smaller, except at explicit __seeds__ where the move does not decrease; the seeds are solved directly. Here the only seed is $x=y$. {{ref:fig:jump}} draws the descent from $(5,13)$: each move keeps one entry and drops the other to the second point on the curve, until it reaches $(1,1)$.

{{fig:jump}}

{{item:e-hmmt17}}

### Three variables and fixed roots

With three variables, each variable has its own move. In Markov's equation $x^2+y^2+z^2=3xyz$, replacing $z$ by the other root $z'=3xy-z$ keeps a solution. Descent replaces the largest entry, and the seeds are the solutions where that replacement does not make it smaller.

{{item:e-markov}}

{{item:c-markov}}

### Bound first, then search

A finite solution set calls for two parts. The bound must be complete: it covers every case, including every ordering of the variables. Only then does a search finish the problem, and the search checks every surviving candidate. Useful bounds come from comparing a product with a sum, from the AM–GM inequality (A2.11.1), and from the ordering of the variables.

### Practice

{{item:p-k2}}

{{item:p-hmmt09}}

{{item:p-gimy}}`
    },
    "N3.6.5": {
      body: String.raw`### Least representatives

Chapter N2.8 found the largest amount that two coprime coins cannot pay, $ab-a-b$. For more coins it suggested a method: in each remainder class modulo the smallest coin, find the first amount that can be paid. A search finds such a table quickly. The question here is how to prove the table correct, since a search shows only that each entry can be paid, not that nothing smaller in its class can.

:::theorem apery | Least representatives
Let $g_1<g_2<\dots<g_k$ be positive integers with $\gcd$ equal to $1$, let $a=g_1$, and let $S$ be the set of sums of the $g_i$, with repetition, including $0$.
1. For each residue $r$ modulo $a$ let $m_r$ be the least element of $S$ in the class of $r$. Then $n\in S$ exactly when $n\ge m_{n\bmod a}$. The largest integer not in $S$ is $\max_r m_r-a$, and the number of positive integers not in $S$ is $\sum_r\left\lfloor\frac{m_r}a\right\rfloor$.
2. (A certificate.) Suppose $M_0=0,M_1,\dots,M_{a-1}$ satisfy $M_r\equiv r\pmod a$ and $M_r\in S$, and $M_r+g_i\ge M_{(r+g_i)\bmod a}$ for every $r$ and every $i$. Then $M_r=m_r$ for every $r$.
3. If the $g_i$ have greatest common divisor $d>1$, every element of $S$ is a multiple of $d$, and $dn'\in S$ exactly when $n'$ is a sum of the $\frac{g_i}d$.
:::

__Proof.__ 1. Adding $a$ keeps a sum in $S$, so every $n\ge m_r$ in the class of $r$ is in $S$; a smaller $n$ in that class is not, by the choice of $m_r$. In the class of $r$ the integers not in $S$ are $m_r-a,m_r-2a,\dots$, and the positive ones number $\left\lfloor\frac{m_r}a\right\rfloor$.

2. Every $s\in S$ satisfies $s\ge M_{s\bmod a}$, by induction on the number of terms in a sum for $s$. For $s=0$ this is $M_0=0$. If $s=s'+g_i$ and $s'\ge M_{r'}$ with $r'=s'\bmod a$, then $s\ge M_{r'}+g_i\ge M_{(r'+g_i)\bmod a}$. So $m_r\ge M_r$, and $M_r\in S$ gives $m_r\le M_r$.

3. Divide every sum by $d$. $\square$

The certificate is a finite check: one inequality for each class and each generator, and $g_1=a$ never changes the class. It supplies the lower bound that a search cannot.

{{item:e-6711}}

{{item:c-gaps}}

{{item:c-cert}}

{{item:e-common}}

### Classes without a closed set of generators

The idea of least representatives in each class works even when the set of usable numbers is not all sums of a few generators. In 1984 AIME 14 the usable numbers are the odd composites, and the classes are taken modulo $6$.

### Practice

{{item:p-8}}

{{item:p-aime84}}

{{item:p-bmt13}}`
    },
    "N3.6.6": {
      body: String.raw`### Orders, valuations and size

An exponential equation such as $2^a+1=3^b$ has two quantities that grow at different rates and rarely meet. Three tools from earlier chapters combine to prove that they meet only finitely often.

- __An exact order__ turns a congruence into a residue class of the exponent (N3.2). If $2^a\equiv-1\pmod{27}$, the order $18$ of $2$ modulo $27$ forces $a\equiv9\pmod{18}$.
- __A valuation__ computed by lifting the exponent grows only like the logarithm of the exponent (N3.3). An equation that needs $2^n\mid3^n-1$ asks a linear quantity to be at most a logarithmic one, so $n$ is small.
- __Size__ finishes: a number trapped strictly between consecutive squares is not a square.

The order step often needs a second modulus. A residue class of the exponent fixes the power modulo every prime $p$ for which the order of the base modulo $p$ divides the period. Choosing such a prime where the equation fails gives the contradiction.

{{item:e-pow}}

{{item:c-sign}}

{{item:e-v2}}

{{item:c-plus}}

### Valuations and size together

{{item:e-cmimc18}}

### Choosing the filter

Given an unfamiliar equation, list the available filters before using any of them: parity, residues modulo small primes and prime powers, a factorization, valuations, and size. Then ask which one cuts the search most. A filter that leaves infinitely many candidates is only a first step. The work is done when a complete bound leaves a finite list, and every member of the list has been checked.

### Practice

{{item:p-17}}

{{item:p-umd10}}

{{item:p-pumac25}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- The solutions of $ax+by=n$ form one family in a parameter $t$; bounds give an interval of $t$, residue conditions give classes of $t$, and two classes may not meet ({{ref:lin}}).
- $\frac1x+\frac1y=\frac mn$ with $\gcd(m,n)=1$ becomes $(mx-n)(my-n)=n^2$ with both factors positive and $\equiv-n\pmod m$; the diagonal exists only for $m\le2$ ({{ref:recip}}).
- The primitive integer triangles with a $120^\circ$ angle are $\left\{m^2-n^2,2mn+n^2\right\}$, $z=m^2+mn+n^2$, for coprime $m>n$ with $m\not\equiv n\pmod3$; the pairs with $m\equiv n$ give the same triangles divided by $3$ ({{ref:eis}}).
- The other root of a symmetric quadratic gives a second solution; positivity and strict decrease outside explicit seeds prove that every solution descends to a seed ({{ref:jump}}).
- The least sums in each class modulo the smallest generator settle every gap, and a table that passes one inequality per class and generator is certified ({{ref:apery}}).
- An exponential equation yields to an order (a class of the exponent), a second prime with the same period (a contradiction), valuations (a logarithmic bound) and size.

### Signals to look for

- A count of solutions of a linear equation under extra conditions: parametrize, then turn each condition into an interval or a class of the parameter.
- $\frac1x+\frac1y$ equal to a fraction: multiply out and factor, then classify the divisors by their residues.
- "Integer triangle with a $120^\circ$ (or $60^\circ$) angle", or $x^2+xy+y^2$ equal to a square: the rational line through a known point.
- A symmetric equation of degree $2$ in each variable, with infinitely many solutions or a large search box: Vieta jumping.
- "The largest amount that cannot be made": least representatives modulo the smallest coin, and the certificate.
- Powers of two different primes in one equation: an order, then a second modulus; or a valuation bound.

### Where this goes next

Chapter N3.7 replaces the integer descent step by multiplication by a unit: the solutions of $x^2-dy^2=1$ form one family generated by the fundamental unit, and the question becomes whether one starting point still suffices for $x^2-dy^2=c$.

### Reference cards

- [[bezouts-identity]] Bézout's identity and linear equations.
- [[factor-pair-counting]] Listing the factor pairs of a constant.
- [[pythagorean-triples]] Right triangles with integer sides, by a parametrization.
- [[vieta-jumping]] Replacing one root of a quadratic by the other.
- [[infinite-descent]] A smaller solution from every solution, so there is none.
- [[bounding-diophantine]] Bounding the variables, then checking the cases left.
- [[chicken-mcnugget]] The largest amount two coprime coins cannot pay.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "A search for $x^2+y^2+1=3xy$",
      answer: "8",
      problem: String.raw`Find all pairs of positive integers $(x,y)$ with $x\le y\le1{,}000$ and $x^2+y^2+1=3xy$. How many are there?`,
      solution: String.raw`__A quadratic in $y$.__ For fixed $x$, $y^2-3x\cdot y+\left(x^2+1\right)=0$, with discriminant $9x^2-4\left(x^2+1\right)=5x^2-4$. So $y=\frac{3x\pm\sqrt{5x^2-4}}2$, and $5x^2-4$ must be a perfect square.

__The search.__ $x=1$ gives $1$ and $y=1$ or $2$. $x=2$ gives $16$ and $y=1$ or $5$. $x=5$ gives $121$ and $y=2$ or $13$. $x=13$ gives $841=29^2$ and $y=5$ or $34$. Checking every $x\le1{,}000$ finds $5x^2-4$ square only for $x=1,2,5,13,34,89,233,610$, and the pairs with $x\le y\le1{,}000$ are
$$\begin{gathered}(1,1),(1,2),(2,5),(5,13),\\(13,34),(34,89),(89,233),(233,610),\end{gathered}$$
so there are $\boxed{8}$. The next pair, $(610,\ 1{,}597)$, is too large.

__A pattern.__ In each pair the larger entry of one pair is the smaller entry of the next, and the new entry is $3y-x$: $3\cdot5-2=13$, $3\cdot13-5=34$. The entries are the Fibonacci numbers $F_1,F_3,F_5,\dots$. A check up to $1{,}000$ cannot show that the pattern continues forever, or that nothing else appears; Section 4 proves both.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "1597",
      q: String.raw`Apply the rule $(x,y)\to(y,3y-x)$ to $(233,610)$. What is the larger entry of the new pair? Check that the new pair satisfies $x^2+y^2+1=3xy$.`,
      solution: String.raw`$3\cdot610-233=\boxed{1{,}597}$. Check: $610^2+1{,}597^2+1=372{,}100+2{,}550{,}409+1=2{,}922{,}510$ and $3\cdot610\cdot1{,}597=2{,}922{,}510$.`
    },
    "e-smt23": {
      kind: "example",
      slug: "2023-smt-general-7",
      answer: "45",
      solution: String.raw`__One solution.__ Modulo $43$, $47y\equiv4y\equiv2023-43\cdot47=2$, so $4y\equiv2$. The inverse of $4$ is $11$ ($44\equiv1$), so $y\equiv22\pmod{43}$. Then $47\cdot22=1034$ and $2023-1034=989=43\cdot23$: $(x,y)=(23,22)$.

__The family.__ By {{ref:lin}}, $x=23+47t$ and $y=22-43t$. Positivity needs $t\ge0$ (from $x\ge1$: $t\ge-\frac{22}{47}$) and $t\le0$ (from $y\ge1$: $t\le\frac{21}{43}$). The interval holds the single integer $t=0$.

__The minimum.__ There is only one positive solution, so the minimum of $x+y$ is $23+22=\boxed{45}$. Even without the count, $x+y=\frac{2023-4y}{43}$ shows that the least sum comes with the largest $y$.`
    },
    "c-lin": {
      kind: "checkpoint",
      answer: "13",
      q: String.raw`How many solutions in positive integers does $7x+11y=1{,}000$ have?`,
      solution: String.raw`Modulo $11$, $1{,}000\equiv10$, and $7^{-1}\equiv8$ ($56\equiv1$), so $x\equiv80\equiv3$. With $x=3$, $y=\frac{979}{11}=89$. So $x=3+11t$, $y=89-7t$, and positivity needs $0\le t\le12$: $\boxed{13}$ solutions.`
    },
    "e-band": {
      kind: "example",
      title: "A residue condition on a linear family",
      answer: "2",
      problem: String.raw`How many pairs of positive integers $(x,y)$ satisfy $7x+12y=1{,}000$ and $x\equiv3\pmod5$? Show that none of the positive solutions has $x\equiv y\equiv3\pmod5$.`,
      solution: String.raw`__The family.__ $(4,81)$ is a solution: $28+972=1{,}000$. By {{ref:lin}}, $x=4+12t$ and $y=81-7t$, a step of $+12$ in $x$ and $-7$ in $y$. Positivity needs $t\ge0$ and $81-7t\ge1$, that is, $0\le t\le11$: twelve positive solutions.

__The residue condition.__ $x=4+12t\equiv4+2t\pmod5$, so $x\equiv3$ means $2t\equiv4$, that is, $t\equiv2\pmod5$. In $0\le t\le11$ this gives $t=2$ and $t=7$: the solutions $(28,67)$ and $(88,32)$. So there are $\boxed{2}$.

__An empty intersection.__ $y=81-7t\equiv1-2t\pmod5$, so $y\equiv3$ means $t\equiv4\pmod5$. That class does not meet $t\equiv2$, whatever the interval. The reason lies in the equation: $x\equiv y\equiv3$ would give $7x+12y\equiv2\cdot3+2\cdot3\equiv2\pmod5$, while $1{,}000\equiv0$. {{ref:fig:band}} shows the twelve solutions and the two in the class.`
    },
    "c-xy": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`How many positive solutions of $7x+12y=1{,}000$ have both $x>y$ and $x\equiv3\pmod5$?`,
      solution: String.raw`$x>y$ means $4+12t>81-7t$, that is, $19t>77$, so $t\ge5$. With $t\equiv2\pmod5$ and $t\le11$, only $t=7$ remains: $(88,32)$, so $\boxed{1}$.`
    },
    "p-first": {
      kind: "practice",
      title: "The first bound with room for three",
      answer: "1002",
      problem: String.raw`Find the least integer $N\ge1{,}000$ for which $7x+12y=N$ has at least three solutions in positive integers $(x,y)$ with $x\equiv3\pmod5$.`,
      solution: String.raw`__The class of $x$.__ Modulo $12$, $7x\equiv N$ and $7^{-1}\equiv7$ ($49\equiv1$), so $x\equiv7N\pmod{12}$. With $x\equiv3\pmod5$, $x$ lies in one class modulo $60$. Let $x_0$ be its least positive member, $1\le x_0\le60$.

__Room for three.__ The admissible solutions are $x=x_0+60s$, and $y=\frac{N-7x}{12}$ falls by $35$ at each step. There are at least three positive ones exactly when the third, $x=x_0+120$, has $y\ge1$:
$$7\left(x_0+120\right)+12\le N,$$
that is, $N\ge7x_0+852$.

__The first $N$.__
- $N=1{,}000$: $7N\equiv4\pmod{12}$, and $x\equiv4\pmod{12}$, $x\equiv3\pmod5$ give $x_0=28$. The bound $7\cdot28+852=1{,}048$ exceeds $1{,}000$.
- $N=1{,}001$: $7N\equiv11$, so $x_0=23$, and $161+852=1{,}013>1{,}001$.
- $N=1{,}002$: $7N\equiv6$, so $x_0=18$, and $126+852=978\le1{,}002$.

The three solutions for $N=1{,}002$ are $(18,73)$, $(78,38)$ and $(138,3)$. So $N=\boxed{1{,}002}$.`
    },
    "c-3var": {
      kind: "checkpoint",
      answer: "61",
      q: String.raw`How many solutions in positive integers does $x+2y+3z=30$ have?`,
      solution: String.raw`Fix $z$ and put $r=30-3z$. The equation $x+2y=r$ has $\left\lfloor\frac{r-1}2\right\rfloor$ positive solutions, since $y$ runs from $1$ to the largest value with $x=r-2y\ge1$. For $z=1,\dots,9$, $r=27,24,\dots,3$, giving
$$13+11+10+8+7+5+4+2+1=\boxed{61}.$$`
    },
    "p-amc26": {
      kind: "practice",
      slug: "2026-amc-12b-9",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Divide by $2$: $10a+13b=1013$. Modulo $10$, $3b\equiv3$, so $b\equiv1\pmod{10}$. Then $a+b=\frac{1013-13b}{10}+b=\frac{1013-3b}{10}$, which is least when $b$ is largest. Positivity of $a$ needs $13b\le1003$, so $b\le77$, and the largest $b\equiv1\pmod{10}$ is $71$. Then $a=\frac{1013-923}{10}=9$ and $a+b=80$, answer $\boxed{\text{(B)}}$.`
    },
    "p-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-algebra-6",
      answer: "153",
      solution: String.raw`__An exchange.__ The coins are $5^{4-i}2^i$ for $i=0,\dots,4$, and two coins of one kind are worth five of the next: $2\cdot5^{4-i}2^i=5\cdot5^{3-i}2^{i+1}$. Each such exchange keeps the total and adds $3$ coins. So in a maximal choice, $a,b,c,d\le1$.

__Parity.__ $625a$ is the only odd term, and $15^3=3{,}375$ is odd, so $a=1$. Then $250b+100c+40d+16e=2{,}750$ with $b,c,d\in\{0,1\}$.

__Modulo $16$.__ $2{,}750\equiv14$, and $250\equiv10$, $100\equiv4$, $40\equiv8$. So $10b+4c+8d\equiv14\pmod{16}$. The left side is $\equiv2b\pmod4$, so $b=1$, and then $4c+8d\equiv4$, so $c=1$ and $d=0$. Then $16e=2{,}750-350=2{,}400$, $e=150$.

__Total.__ $1+1+1+0+150=\boxed{153}$.`
    },
    "p-aime09": {
      kind: "practice",
      slug: "2009-aime-ii-9",
      answer: "0",
      hints: [String.raw`What does parity say about $y$ in each equation? Once both equations are in the same shape, which solutions does one have that the other lacks?`],
      solution: String.raw`__Parity.__ $4x+2z$ is even, so $3y$ has the parity of the right side: $y$ is odd for $2009$ and even for $2000$.

__One equation in both cases.__ For $2009$ put $y=2k+1$ with $k\ge0$: $4x+6k+2z=2006$, that is, $2x+3k+z=1003$. For $2000$ put $y=2k+2$ with $k\ge0$: $2x+3k+z=997$. In both, $x,z\ge1$ and $k\ge0$. Let $f(N)$ count the solutions of $2x+3k+z=N$, so $m=f(1003)$ and $n=f(997)$.

__Shift the parameter.__ The solutions of $2x+3k+z=1003$ with $k\ge2$ match those of $2x+3k+z=997$ by $k\to k-2$. So $m-n$ counts the solutions for $1003$ with $k=0$ or $k=1$.
- $k=0$: $2x+z=1003$, with $1\le x\le501$: $501$ solutions.
- $k=1$: $2x+z=1000$, with $1\le x\le499$: $499$ solutions.

So $m-n=1000\equiv\boxed{0}\pmod{1000}$.`
    },
    "e-egypt": {
      kind: "example",
      title: "Counting $\\frac1x+\\frac1y=\\frac3n$ without a list",
      answer: "16",
      problem: String.raw`Let $n=2^a5^b$ with $a,b\ge0$. Find a formula for the number of unordered pairs of positive integers $\{x,y\}$ with $\frac1x+\frac1y=\frac3n$. Evaluate it for $n=2000$, and check it for $n=10$ by listing the pairs.`,
      solution: String.raw`__The test.__ By {{ref:recip}} with $m=3$, the ordered solutions match the divisors $d=2^i5^j$ of $n^2$ ($0\le i\le2a$, $0\le j\le2b$) with $d\equiv-n\pmod3$. Both primes are $\equiv-1\pmod3$, so $d\equiv(-1)^{i+j}$ and $-n\equiv(-1)^{a+b+1}$. The test is a parity condition: $i+j\equiv a+b+1\pmod2$.

__Counting by parity.__ Among $0,\dots,2a$ there are $a+1$ even and $a$ odd values of $i$; likewise $b+1$ and $b$ for $j$. So
$$\begin{aligned}\#\{i+j\text{ even}\}&=(a+1)(b+1)+ab,\\\#\{i+j\text{ odd}\}&=a(b+1)+(a+1)b.\end{aligned}$$
If $a+b$ is odd the test asks for $i+j$ even, and if $a+b$ is even it asks for $i+j$ odd.

__Unordered pairs.__ Here $m=3$, so there is no diagonal solution, and the unordered count is half the ordered count:
$$\begin{cases}\frac12\left(2ab+a+b+1\right)&\text{if }a+b\text{ is odd},\\ab+\frac{a+b}2&\text{if }a+b\text{ is even}.\end{cases}$$

__$n=2000$.__ $2000=2^45^3$, $a+b=7$ is odd, and the count is $\frac12(24+4+3+1)=\boxed{16}$.

__A check at $n=10$.__ Here $a=b=1$, and the formula gives $1+1=2$. Directly, $(3x-10)(3y-10)=100$ with $d\equiv-10\equiv2\pmod3$: $d\in\{2,5,20,50\}$, so $x=\frac{d+10}3\in\{4,5,10,20\}$. The pairs are $\{4,20\}$ and $\{5,10\}$, and indeed $\frac14+\frac1{20}=\frac15+\frac1{10}=\frac3{10}$.`
    },
    "c-egypt200": {
      kind: "checkpoint",
      answer: "9",
      q: String.raw`How many unordered pairs of positive integers $\{x,y\}$ satisfy $\frac1x+\frac1y=\frac3{200}$?`,
      solution: String.raw`$200=2^35^2$, so $a+b=5$ is odd and the count is $\frac12(2\cdot6+3+2+1)=\boxed{9}$.`
    },
    "e-seven": {
      kind: "example",
      title: "When one prime stops mattering",
      answer: "10",
      problem: String.raw`Repeat the count for $n=2^a7^b$: how many unordered pairs $\{x,y\}$ of positive integers satisfy $\frac1x+\frac1y=\frac3n$? Evaluate it for $n=392$.`,
      solution: String.raw`__The test.__ Now $7\equiv1\pmod3$, so $d=2^i7^j\equiv(-1)^i$, and $-n\equiv(-1)^{a+1}$. The test is $i\equiv a+1\pmod2$, and $j$ is free: the exponent of $7$ no longer changes the residue.

__The count.__ If $a$ is odd, $i$ must be even: $a+1$ choices. If $a$ is even, $i$ must be odd: $a$ choices. Each combines with $2b+1$ choices of $j$, and the unordered count is half:
$$\begin{cases}\frac12(a+1)(2b+1)&\text{if }a\text{ is odd},\\\frac12a(2b+1)&\text{if }a\text{ is even}.\end{cases}$$
In particular $a=0$ gives no solutions at all: $\frac1x+\frac1y=\frac3{7^b}$ is impossible.

__$n=392$.__ $392=2^37^2$, $a=3$ is odd, and the count is $\frac12\cdot4\cdot5=\boxed{10}$.`
    },
    "c-m1": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`How many unordered pairs of positive integers $\{x,y\}$ satisfy $\frac1x+\frac1y=\frac1{12}$?`,
      solution: String.raw`With $m=1$ every divisor of $144$ passes, and the diagonal $d=12$ exists. There are $\tau(144)=15$ ordered pairs, one of them diagonal, so $\frac{15+1}2=\boxed{8}$ unordered pairs.`
    },
    "p-five": {
      kind: "practice",
      title: "A test by orders modulo $5$",
      answer: "15",
      problem: String.raw`How many unordered pairs of positive integers $\{x,y\}$ satisfy $\frac1x+\frac1y=\frac5{2^63^4}$?`,
      solution: String.raw`__The test.__ By {{ref:recip}}, count the divisors $d=2^i3^j$ of $n^2$ ($0\le i\le12$, $0\le j\le8$) with $d\equiv-n\pmod5$. Modulo $5$, $2$ has order $4$ and $3\equiv2^3$, so $d\equiv2^{i+3j}$. Also $-n\equiv-2^6\cdot2^{12}=-2^{18}\equiv-2^2\equiv1=2^0$. So the test is $i+3j\equiv0\pmod4$, that is, $i\equiv j\pmod4$.

__The count.__ The values of $i$ in each class modulo $4$ number $4,3,3,3$ (classes $0,1,2,3$), and the values of $j$ number $3,2,2,2$. Matching classes give $4\cdot3+3\cdot2+3\cdot2+3\cdot2=30$ ordered solutions.

__Unordered.__ $m=5$, so there is no diagonal, and there are $\boxed{15}$ unordered pairs.`
    },
    "p-mbmt17": {
      kind: "practice",
      slug: "2017-mbmt-upper-number-theory-7",
      answer: "220",
      solution: String.raw`__Size.__ $\frac{2018}{2017}=1+\frac1{2017}$. Two entries equal to $1$ would make the sum exceed $2$. If no entry is $1$, all are at least $2$.

__One entry equal to $1$.__ The others satisfy $\frac1y+\frac1z=\frac1{2017}$, so $(y-2017)(z-2017)=2017^2$, with positive factors. As $2017$ is prime, $d\in\left\{1,2017,2017^2\right\}$, giving $(y,z)=(2018,2017\cdot2018)$, $(4{,}034,\ 4{,}034)$ and $(2017\cdot2018,2018)$. The entry $1$ can sit in any of the three places: $9$ triples.

__No entry equal to $1$.__ If all entries are at least $3$, the sum is at most $1$. So some entry is $2$, say $x=2$, and $\frac1y+\frac1z=\frac12+\frac1{2017}$ with $2\le y\le z$. If $y\ge4$, the left side is at most $\frac12$. If $y=3$, then $\frac1z=\frac16+\frac1{2017}$, so $z<6$; but $\frac1z-\frac16$ is $\frac16$, $\frac1{12}$ or $\frac1{30}$ for $z=3,4,5$. So $y=2$ and $z=2017$: $3$ triples, the arrangements of $(2,2,2017)$.

__The sum.__ The first case gives $3\left[2\left(1+2018+2017\cdot2018\right)+\left(1+8{,}068\right)\right]=3\cdot8{,}152{,}719=24{,}458{,}157$, and the second gives $3\cdot2021=6{,}063$. The total $24{,}464{,}220$ leaves remainder $\boxed{220}$.`
    },
    "p-chmmc26": {
      kind: "practice",
      slug: "2026-chmmc-individual-9",
      answer: "3",
      solution: String.raw`__Clear denominators.__ $\frac1c=\frac1{2026}-\frac a{b^2}=\frac D{2026b^2}$ with $D=b^2-2026a$. So $D>0$ and $D\mid2026b^2$. Since $b^2=D+2026a$, $D\mid2026\left(D+2026a\right)$ gives $D\mid2026^2a$.

__$a=1$.__ $D$ divides $2026^2=4\cdot1{,}013^2$ ($1{,}013$ is prime), and $b^2=2026+D$. The nine divisors give $b^2\in\{2027,\ 2028,\ 2030,\ 3{,}039,\ 4{,}052,\ 6{,}078,\ 1{,}028{,}195,\ 2{,}054{,}364,\ 4{,}106{,}702\}$, and none is a square ($45^2=2025$, $46^2=2{,}116$, $55^2=3{,}025$, $56^2=3{,}136$, $63^2=3{,}969$, $64^2=4{,}096$, $77^2=5{,}929$, $78^2=6{,}084$, $1{,}014^2=1{,}028{,}196$, $1{,}433^2=2{,}053{,}489$, $1{,}434^2=2{,}056{,}356$, $2026^2=4{,}104{,}676$, $2027^2=4{,}108{,}729$).

__$a=2$.__ $D\mid8\cdot1{,}013^2$ and $b^2=4{,}052+D$. The twelve divisors give $4{,}053$, $4{,}054$, $4{,}056$, $4{,}060$, $5{,}065$, $6{,}078$, $8{,}104$, $12{,}156$, $1{,}030{,}221$, $2{,}056{,}390$, $4{,}108{,}728$ and $8{,}213{,}404$. None is a square: they lie strictly between $63^2$ and $64^2$, $71^2$ and $72^2$, $77^2$ and $78^2$, $90^2$ and $91^2$, $110^2$ and $111^2$, $1{,}014^2$ and $1{,}015^2$, $1{,}434^2$ and $1{,}435^2$, $2026^2$ and $2027^2$, $2{,}865^2$ and $2{,}866^2$.

__$a=3$.__ $b=78$ gives $D=6{,}084-6{,}078=6$, and $c=\frac{2026\cdot6{,}084}6=2{,}054{,}364$. So the least $a$ is $\boxed{3}$.`
    },
    "p-umd18": {
      kind: "practice",
      slug: "2018-umd-hsmc-part-i-25",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__Factor.__ $3x^2+16xy+21y^2=(3x+7y)(x+3y)$. Put $u=3x+7y$ and $v=x+3y$; the determinant of this change is $9-7=2$, and solving gives $x=\frac{3u-7v}2$, $y=\frac{3v-u}2$.

__The test.__ $x$ and $y$ are integers exactly when $u\equiv v\pmod2$. As $uv=2\cdot10^6=2^75^6$ is even, both must be even: $u=\pm2^i5^j$ with $1\le i\le6$ and $0\le j\le6$, and $v=\frac{2\cdot10^6}u$ is then even too.

__Count.__ $6\cdot7\cdot2=84$ choices, each giving one pair $(x,y)$: answer $\boxed{\text{(D)}}$.`
    },
    "p-ahsme99": {
      kind: "practice",
      slug: "1999-ahsme-30",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__The identity.__ With $c=-33$, $m^3+n^3+c^3-3mnc=m^3+n^3-33^3+99mn$, so the equation says $m^3+n^3+c^3-3mnc=0$. This factors as $(m+n+c)\,Q=0$, where
$$Q=\tfrac12\left[(m-n)^2+(n-c)^2+(c-m)^2\right].$$

__Two cases.__ $Q$ vanishes only when $m=n=c=-33$, and $(-33)(-33)\ge0$. Otherwise $m+n=33$. With $mn\ge0$ both are nonnegative (if both were negative their sum could not be $33$), so $m=0,1,\dots,33$: $34$ pairs.

__Total.__ $34+1=35$, answer $\boxed{\text{(D)}}$.`
    },
    "p-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-number-theory-9",
      answer: "23",
      solution: String.raw`__Factor.__ $\left(b^2-a\right)\left(b^2+a\right)=p^3$ with $0<b^2-a<b^2+a$. So $b^2-a=1$ and $b^2+a=p^3$, or $b^2-a=p$ and $b^2+a=p^2$.

__The second case fails.__ It gives $2b^2=p(p+1)$. For $p=2$, $b^2=3$. For odd $p$, $p\mid b$, so $p^2\mid2b^2=p(p+1)$, which forces $p\mid p+1$.

__The first case.__ $2b^2=p^3+1$. Try the primes in order: $p^3+1$ is $9$, $28$, $126$, $344$, $1{,}332$, $2{,}198$, $4{,}914$, $6{,}860$ for $p=2,\dots,19$, and half of each even one is $14$, $63$, $172$, $666$, $1{,}099$, $2{,}457$, $3{,}430$, none a square. For $p=23$, $\frac{12{,}168}2=6{,}084=78^2$, with $a=78^2-1=6{,}083$. So $p=\boxed{23}$.`
    },
    "e-120": {
      kind: "example",
      title: "The first triangles with a $120^\\circ$ angle",
      problem: String.raw`Use {{ref:eis}} to list the primitive integer triangles with a $120^\circ$ angle from the pairs $(m,n)=(2,1)$, $(3,1)$, $(3,2)$ and $(4,1)$.`,
      solution: String.raw`__$(2,1)$.__ $m^2-n^2=3$, $2mn+n^2=5$, $m^2+mn+n^2=7$: the triangle $3,5,7$ ({{ref:fig:e-120}}). Check: $9+15+25=49$.

__$(3,1)$.__ $8$, $7$ and $13$: $64+56+49=169$.

__$(3,2)$.__ $5$, $16$ and $19$: $25+80+256=361$.

__$(4,1)$.__ Here $m\equiv n\pmod3$, and the numbers $15$, $9$, $21$ share the factor $3$. Dividing gives $5,3,7$: the first triangle again, with $x$ and $y$ exchanged. The pair that maps to it is $m'=\frac{4+2}3=2$, $n'=\frac{4-1}3=1$.

{{fig:e-120}}`
    },
    "c-52": {
      kind: "checkpoint",
      answer: "13",
      q: String.raw`Which primitive triangle does $(m,n)=(5,2)$ give after the common factor is removed? Enter its longest side.`,
      solution: String.raw`$m^2-n^2=21$, $2mn+n^2=24$, $m^2+mn+n^2=39$, all divisible by $3$ since $5\equiv2\pmod3$. Dividing gives $7,8,13$, the triangle of $(3,1)$ with $x$ and $y$ exchanged; the longest side is $\boxed{13}$.`
    },
    "e-120count": {
      kind: "example",
      title: "Counting under a perimeter bound",
      answer: "6",
      problem: String.raw`How many primitive integer triangles with a $120^\circ$ angle have perimeter at most $100$? Compare with the count that forgets the factor $3$.`,
      solution: String.raw`__The condition.__ By part 3 of {{ref:eis}}, count the coprime pairs $m>n>0$ with $m\not\equiv n\pmod3$ and $(2m+n)(m+n)\le100$. As $(2m+n)(m+n)\ge(2m+1)(m+1)$, $m\le6$.

__The pairs.__
- $m=2$: $(2,1)$, perimeter $15$.
- $m=3$: $(3,1)$ and $(3,2)$, perimeters $28$ and $40$.
- $m=4$: $(4,1)$ has $m\equiv n$; $(4,3)$ gives $77$.
- $m=5$: $(5,1)$ gives $66$; $(5,2)$ has $m\equiv n$; $(5,3)$ and $(5,4)$ give $104$ and $126$.
- $m=6$: $(6,1)$ gives $91$; $(6,5)$ gives $187$.

So there are $\boxed{6}$. In the order of the pairs above, the triangles are $3,5,7$; $8,7,13$; $5,16,19$; $7,33,37$; $24,11,31$; and $35,13,43$.

__Forgetting the factor.__ Counting every coprime pair with $(2m+n)(m+n)\le100$ adds $(4,1)$ and $(5,2)$, with perimeters $45$ and $84$, and gives $8$. But those two triples are $3$ times the triangles $5,3,7$ and $7,8,13$, which are already counted. The removed factor changes the count.`
    },
    "p-x2y2": {
      kind: "practice",
      title: "Primitive solutions of $x^2+2y^2=z^2$",
      answer: "23",
      problem: String.raw`How many triples of positive integers $(x,y,z)$ with $\gcd(x,y)=1$ and $z\le100$ satisfy $x^2+2y^2=z^2$?`,
      solution: String.raw`__The line.__ The line $Y=t(X+1)$ through $(-1,0)$ meets $X^2+2Y^2=1$ where $(X+1)\left[(X-1)+2t^2(X+1)\right]=0$, so $X=\frac{1-2t^2}{1+2t^2}$ and $Y=\frac{2t}{1+2t^2}$. With $t=\frac nm$ in lowest terms, $(x,y,z)$ is proportional to $\left(m^2-2n^2,\,2mn,\,m^2+2n^2\right)$.

__The common factor.__ An odd prime dividing all three numbers divides their sum $2m^2$ and difference $4n^2$, so it divides $m$ and $n$, which are coprime. So the only possible common factor is $2$, and $2$ divides all three exactly when $m$ is even; then $m^2-2n^2\equiv2\pmod4$, so the factor is exactly $2$. Then $m=2k$ with $n$ odd, and dividing by $2$ gives $\left(2k^2-n^2,\,2kn,\,n^2+2k^2\right)$, the same shape with $(n,k)$ in place of $(m,n)$ and the sign of the first entry changed. So the primitive positive solutions are
$$x=\left|m^2-2n^2\right|,\quad y=2mn,\quad z=m^2+2n^2$$
for coprime $m,n\ge1$ with $m$ odd, each once ($t>0$ for $Y>0$; the sign of $X$ only changes the sign of $x$).

__Count with $m^2+2n^2\le100$.__
- $n=1$: $m=1,3,5,7,9$, so $5$.
- $n=2$: $m=1,3,5,7,9$, so $5$.
- $n=3$: $m=1,5,7$ (not $9$, not coprime), so $3$.
- $n=4$: $m=1,3,5,7$, so $4$.
- $n=5$: $m=1,3,7$, so $3$.
- $n=6$: $m=1,5$, so $2$.
- $n=7$: $m=1$, so $1$.

The total is $\boxed{23}$; the first few are $(1,2,3)$, $(7,4,9)$, $(7,6,11)$, $(1,12,17)$ and $(17,6,19)$.`
    },
    "p-z91": {
      kind: "practice",
      answer: "4",
      problem: String.raw`A triangle has integer sides, a $120^\circ$ angle and longest side $91$. How many such triangles are there?`,
      solution: String.raw`The side opposite the $120^\circ$ angle is the longest, so the other sides satisfy $x^2+xy+y^2=91^2$.

__Primitive or not.__ Divide the three sides by their greatest common divisor. This gives a primitive triangle whose longest side $z$ divides $91$, so $z$ is $7$, $13$ or $91$ ($z=1$ is impossible). Conversely, each primitive triangle with such a $z$ gives one triangle, scaled by $\frac{91}z$. So we count the primitive triangles for each $z$.

__The pairs.__ By {{ref:eis}} they come from coprime $m>n>0$ with $m^2+mn+n^2=z$ and $m\not\equiv n\pmod3$. Write the equation as $(2m+n)^2+3n^2=4z$, where $3n^2<z$ because $m>n$.

- $z=7$: $n=1$ gives $25=5^2$, so $m=2$. The sides $3,5,7$ become $39,65,91$.
- $z=13$: $n=1$ gives $49=7^2$, so $m=3$, and $n=2$ gives $40$, not a square. The sides $7,8,13$ become $49,56,91$.
- $z=91$: for $n=1,2,3,4,5$ the number $364-3n^2$ is $361,352,337,316,289$. The squares are $19^2$ and $17^2$, so $(m,n)=(9,1)$ and $(6,5)$. The sides are $19,80,91$ and $11,85,91$.

Every pair found satisfies $m\not\equiv n\pmod3$. In all there are $\boxed4$ triangles.`
    },
    "p-aime11": {
      kind: "practice",
      slug: "2011-aime-i-15",
      answer: "98",
      hints: [String.raw`What do Vieta's formulas say about $a+b+c$ and $ab+bc+ca$? Once $c$ is gone, which quadratic form in $a$ and $b$ is fixed?`],
      solution: String.raw`__The form.__ By Vieta's formulas $a+b+c=0$ and $ab+bc+ca=-2011$. With $c=-a-b$, $ab+c(a+b)=ab-(a+b)^2=-\left(a^2+ab+b^2\right)$, so $a^2+ab+b^2=2011$.

__Complete the square.__ $4\cdot2011=(2a+b)^2+3b^2=8{,}044$, so $3b^2\le8{,}044$ and $|b|\le51$. By symmetry take $b\ge0$. Among $b=0,\dots,51$, $8{,}044-3b^2$ is a square only for $b=10$ ($7{,}744=88^2$), $b=39$ ($3{,}481=59^2$) and $b=49$ ($841=29^2$).

__The roots.__ $b=10$ and $2a+10=\pm88$ give $a=39$ or $a=-49$; in both cases the three roots are $\{39,10,-49\}$. The other values of $b$ give the same set, up to order and sign. So $|a|+|b|+|c|=39+10+49=\boxed{98}$, and $m=-abc=-(39\cdot10\cdot(-49))=19{,}110$.`
    },
    "e-hmmt17": {
      kind: "example",
      slug: "2017-hmmt-february-algebra-and-number-theory-8",
      answer: "(35,90)",
      solution: String.raw`__The equation.__ Let $k=\frac{(a+b)(a+b+1)}{ab}$. Then $a^2+b^2+2ab+a+b=kab$, that is,
$$b^2-\left((k-2)a-1\right)b+\left(a^2+a\right)=0.$$

__The jump.__ By Vieta's formulas, as in part 1 of {{ref:jump}}, the other root is $b'=(k-2)a-1-b=\frac{a^2+a}b$, a positive integer. If $a<b$, then $b\ge a+1$ and $b'=\frac{a(a+1)}b\le a$. So $(b',a)$ is a solution with the same $k$ and a smaller larger entry.

__Seeds.__ The descent stops at a solution with $a=b$: $k=\frac{2(2a+1)}a$, so $a\mid2$. The seed $a=b=1$ gives $k=6$, and $a=b=2$ gives $k=5$.

__The two chains.__ Run the move backwards: $(a,b)\to\left(b,(k-2)b-1-a\right)$.
- $k=5$: $(2,2)\to(2,3)\to(3,6)\to(6,14)\to(14,35)\to(35,90)\to(90,\dots)$.
- $k=6$: $(1,1)\to(1,2)\to(2,6)\to(6,21)\to(21,77)\to(77,\dots)$.

The next entries, $3\cdot90-1-35=234$ and $4\cdot77-1-21=286$, exceed $100$. Every solution lies on a chain, so the pair with the largest $b\le100$ is $\boxed{(35,90)}$.`
    },
    "p-k2": {
      kind: "practice",
      title: "A second Vieta equation",
      answer: "6",
      problem: String.raw`How many pairs of positive integers $(x,y)$ with $x\le y\le1{,}000$ have $x^2+y^2+2$ divisible by $xy$?`,
      solution: String.raw`__The jump.__ Write $x^2+y^2+2=kxy$. By {{ref:jump}}, $y'=kx-y=\frac{x^2+2}y$ is a positive integer.

__Descent.__ Let $x<y$. For $x\ge3$, $y'\le\frac{x^2+2}{x+1}=x-1+\frac3{x+1}<x$. For $x=1$, $y\mid3$, so $y=3$ and $y'=1$. For $x=2$, $y\mid6$ with $y\ge3$, but $(2,3)$ and $(2,6)$ give $15$ and $42$, not multiples of $6$ and $12$. So the descent $(x,y)\to(y',x)$ always continues and ends at a seed with $x=y$.

__The seed.__ $2x^2+2=kx^2$ gives $x^2\mid2$, so $x=1$ and $k=4$.

__The chain.__ From $(1,1)$ the reverse move $(x,y)\to(y,4y-x)$ gives $(1,3)$, $(3,11)$, $(11,41)$, $(41,153)$, $(153,571)$, $(571,\ 2{,}131)$. Together with $(1,1)$, six pairs have $y\le1{,}000$: $\boxed{6}$.`
    },
    "e-markov": {
      kind: "example",
      title: "Markov triples in a box",
      answer: "13",
      problem: String.raw`How many triples of positive integers $x\le y\le z\le1{,}000$ satisfy $x^2+y^2+z^2=3xyz$?`,
      solution: String.raw`__The move.__ As a quadratic in $z$, the equation has roots $z$ and $z'=3xy-z=\frac{x^2+y^2}z$. So $(x,y,z')$ is a positive integer solution.

__Descent.__ Let $f(t)=t^2-3xyt+x^2+y^2$, whose roots are $z$ and $z'$. Then
$$f(y)=2y^2+x^2-3xy^2\le3y^2-3xy^2=3y^2(1-x).$$
If $x\ge2$, $f(y)<0$, so $y$ lies strictly between the roots: $z'<y<z$. If $x=1$, $f(y)=1-y^2<0$ unless $y=1$. So whenever $y\ge2$, replacing $z$ by $z'$ gives a solution with a smaller largest entry.

__Seeds.__ The descent stops only at $y=1$, that is, $(1,1,z)$ with $z^2-3z+2=0$: the seeds $(1,1,1)$ and $(1,1,2)$.

__The tree.__ Run the moves backwards. From a sorted triple $(x,y,z)$ the new triples are $(y,z,3yz-x)$ and $(x,z,3xz-y)$, and both have largest entry above $z$:
- from $(1,1,2)$: $(1,2,5)$;
- from $(1,2,5)$: $(2,5,29)$ and $(1,5,13)$;
- from $(1,5,13)$: $(5,13,194)$ and $(1,13,34)$;
- from $(2,5,29)$: $(5,29,433)$ and $(2,29,169)$;
- from $(2,29,169)$: $(2,169,985)$;
- along the edge $x=1$: $(1,34,89)$, $(1,89,233)$, $(1,233,610)$.

Every other new triple exceeds $1{,}000$; for instance $(13,\ 34,\ 1{,}325)$ and $(1,\ 610,\ 1{,}597)$. With the two seeds the count is $\boxed{13}$.`
    },
    "c-markov": {
      kind: "checkpoint",
      answer: "14701",
      q: String.raw`In the Markov triple $(2,29,169)$, replace $2$ by the other root of the quadratic in that variable. What is the new entry?`,
      solution: String.raw`The other root is $3\cdot29\cdot169-2=14{,}703-2=\boxed{14{,}701}$, and it is the new largest entry, so this triple lies outside the box of {{ref:e-markov}}. Check: $29^2+169^2+14{,}701^2=216{,}148{,}803=3\cdot29\cdot169\cdot14{,}701$.`
    },
    "p-hmmt09": {
      kind: "practice",
      slug: "2009-hmmt-february-combinatorics-6",
      answer: "116",
      solution: String.raw`__Bound.__ Sort by how many entries exceed $1$. If the entries above $1$ are $u_1,\dots,u_j$, the condition is $\prod u_i\le(5-j)+\sum u_i\le10$.

__Cases.__
- $j=0$: $(1,1,1,1,1)$, $1$ sequence.
- $j=1$: $u\le6$ from the sum; the product condition $u\le4+u$ always holds. $5$ values in $5$ places: $25$.
- $j=2$: $u+v\le7$ and $uv\le3+u+v$, that is, $(u-1)(v-1)\le4$. The multisets are $\{2,2\},\{2,3\},\{2,4\},\{2,5\},\{3,3\}$ ($\{3,4\}$ has product $12>10$), giving $10+20+20+20+10=80$.
- $j=3$: $\{2,2,2\}$ has product $8$ and sum $8$; $\{2,2,3\}$ has product $12>9$. So $\binom53=10$.
- $j\ge4$: the product is at least $16$, the sum at most $10$.

__Total.__ $1+25+80+10=\boxed{116}$.`
    },
    "p-gimy": {
      kind: "practice",
      slug: "2024-girls-in-math-at-yale-individual-8",
      answer: "227",
      solution: String.raw`__A bound before the search.__ By the AM–GM inequality, $\left(\prod\frac1{k_i}\right)^{1/n}\le\frac1n\sum\frac1{k_i}=\frac1n$, so $\prod k_i\ge n^n$. As $5^5=3125>2024$, $n\le4$.

__$n\le3$.__ $n=1$: $(1)$. $n=2$: $\{2,2\}$, one tuple. $n=3$: $\{3,3,3\}$, $\{2,4,4\}$, $\{2,3,6\}$, giving $1+3+6=10$ tuples.

__$n=4$.__ The unordered solutions of $\frac1a+\frac1b+\frac1c+\frac1d=1$ are fourteen:
$$\begin{gathered}\{2,3,7,42\},\ \{2,3,8,24\},\ \{2,3,9,18\},\\\{2,3,10,15\},\ \{2,3,12,12\},\ \{2,4,5,20\},\\\{2,4,6,12\},\ \{2,4,8,8\},\ \{2,5,5,10\},\\\{2,6,6,6\},\ \{3,3,4,12\},\ \{3,3,6,6\},\\\{3,4,4,6\},\ \{4,4,4,4\}.\end{gathered}$$
(With $a\le b\le c\le d$: $a\le4$; for each $a$, $b$ is bounded the same way, and then $c$ and $d$ come from a two-variable reciprocal equation.) Their products are at most $2\cdot3\cdot7\cdot42=1764$, all within $2024$. Counting arrangements: six sets with four distinct entries give $6\cdot24=144$; five with exactly one repeated pair give $5\cdot12=60$; $\{2,6,6,6\}$ gives $4$, $\{3,3,6,6\}$ gives $6$, $\{4,4,4,4\}$ gives $1$. That is $215$.

__Total.__ $1+1+10+215=\boxed{227}$.`
    },
    "e-6711": {
      kind: "example",
      title: "Coins of $6$, $7$ and $11$",
      answer: "16",
      problem: String.raw`Find the largest amount that cannot be paid with coins of $6$, $7$ and $11$, and prove that the table of least amounts is correct.`,
      solution: String.raw`__The table.__ Modulo $6$, $7\equiv1$ and $11\equiv5$. The least amounts found in each class are
$$\begin{gathered}M_0=0,\ M_1=7,\ M_2=14,\\M_3=21,\ M_4=22=11+11,\ M_5=11.\end{gathered}$$
Each is a sum of coins, so the table is attainable.

__The certificate.__ By part 2 of {{ref:apery}}, check $M_r+7\ge M_{r+1}$ and $M_r+11\ge M_{r+5}$ for every $r$ (indices modulo $6$):
- $r=0$: $7\ge7$ and $11\ge11$;
- $r=1$: $14\ge14$ and $18\ge0$;
- $r=2$: $21\ge21$ and $25\ge7$;
- $r=3$: $28\ge22$ and $32\ge14$;
- $r=4$: $29\ge11$ and $33\ge21$;
- $r=5$: $18\ge0$ and $22\ge22$.

All twelve hold, so the table is the table of least amounts.

__The answer.__ The largest amount that cannot be paid is $\max M_r-6=22-6=\boxed{16}$. A search alone, listing amounts that can be paid, would never prove that $16$ cannot be.`
    },
    "c-gaps": {
      kind: "checkpoint",
      answer: "10",
      q: String.raw`How many positive amounts cannot be paid with coins of $6$, $7$ and $11$?`,
      solution: String.raw`By part 1 of {{ref:apery}}, $\sum\left\lfloor\frac{M_r}6\right\rfloor=0+1+2+3+3+1=\boxed{10}$. They are $1,2,3,4,5,8,9,10,15,16$.`
    },
    "c-cert": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For coins of $5$, $7$ and $9$, a student's search finds $M_0=0$, $M_1=21$, $M_2=7$, $M_3=18$, $M_4=9$, each a sum of coins, and concludes that the largest amount that cannot be paid is $21-5=16$. Which is right?`,
      choices: [String.raw`The conclusion is right: every $M_r$ is a sum of coins, so the table is the table of least amounts.`, String.raw`The conclusion is wrong: the certificate fails, since $M_2+9=16<M_1$, and the largest amount that cannot be paid is $13$.`, String.raw`The conclusion is wrong: the largest amount that cannot be paid is $\max M_r=21$ itself.`, String.raw`No table can settle it; only a list of every amount up to $21$ can.`],
      solution: String.raw`(B). The tempting (A) treats a payable amount as a least one, which is exactly what a search cannot show: $16=7+9$ is a smaller payable amount in the class of $1$, and the certificate of {{ref:apery}} catches it at $M_2+9=16<21$. With $M_1=16$ every inequality holds, $\max M_r=M_3=18$, and the answer is $18-5=13$. (C) forgets that $M_r$ itself is payable; the largest gap in its class is $M_r-5$. (D) ignores part 2 of {{ref:apery}}: ten inequalities replace the list.`
    },
    "e-common": {
      kind: "example",
      title: "A common divisor",
      answer: "46",
      problem: String.raw`Which positive integers can be written as $12a+18b+20c$ with nonnegative integers $a,b,c$? Find the largest even integer that cannot.`,
      solution: String.raw`__Divide out.__ The generators have greatest common divisor $2$, so every sum is even, and every odd number fails. By part 3 of {{ref:apery}}, $2n'$ is a sum exactly when $n'$ is a sum of $6$, $9$ and $10$.

__The table for $6,9,10$.__ Modulo $6$, $9\equiv3$ and $10\equiv4$:
$$\begin{gathered}M_0=0,\ M_1=19,\ M_2=20,\\M_3=9,\ M_4=10,\ M_5=29.\end{gathered}$$
Here $19=9+10$, $20=10+10$ and $29=9+10+10$. The certificate checks $M_r+9\ge M_{r+3}$ and $M_r+10\ge M_{r+4}$: for $r=0,\dots,5$ the pairs are $9\ge9,10\ge10$; $28\ge10,29\ge29$; $29\ge29,30\ge0$; $18\ge0,19\ge19$; $19\ge19,20\ge20$; $38\ge20,39\ge9$.

__The answer.__ The largest integer that is not a sum of $6$, $9$ and $10$ is $29-6=23$. So the largest even integer that is not a sum of $12$, $18$ and $20$ is $2\cdot23=\boxed{46}$.`
    },
    "p-8": {
      kind: "practice",
      title: "Coins of $8$, $11$ and $13$",
      answer: "36",
      problem: String.raw`Find the largest amount that cannot be paid with coins of $8$, $11$ and $13$.`,
      solution: String.raw`__The table.__ Modulo $8$, $11\equiv3$ and $13\equiv5$. The least amounts are
$$\begin{gathered}M_0=0,\ M_1=33,\ M_2=26,\ M_3=11,\\M_4=44,\ M_5=13,\ M_6=22,\ M_7=39,\end{gathered}$$
with $33=3\cdot11$, $26=2\cdot13$, $44=4\cdot11$, $22=2\cdot11$ and $39=3\cdot13$.

__The certificate.__ Check $M_r+11\ge M_{r+3}$ and $M_r+13\ge M_{r+5}$ for $r=0,\dots,7$:
$$\begin{gathered}11\ge11,\ 13\ge13;\quad44\ge44,\ 46\ge22;\\37\ge13,\ 39\ge39;\quad22\ge22,\ 24\ge0;\\55\ge39,\ 57\ge33;\quad24\ge0,\ 26\ge26;\\33\ge33,\ 35\ge11;\quad50\ge26,\ 52\ge44.\end{gathered}$$
All sixteen hold.

__The answer.__ $\max M_r-8=44-8=\boxed{36}$.`
    },
    "p-aime84": {
      kind: "practice",
      slug: "1984-aime-14",
      answer: "38",
      solution: String.raw`__Least representatives modulo $6$.__ An odd multiple of $3$ that is at least $9$ is an odd composite. For an even $n$, pick an odd composite $c$ with $n-c\equiv3\pmod6$; then $n-c$ is an odd multiple of $3$, and composite once $n-c\ge9$.
- $n\equiv0\pmod6$: $c=9$, so every such $n\ge18$ works.
- $n\equiv4\pmod6$: $c=25$, so every such $n\ge34$ works.
- $n\equiv2\pmod6$: $c=35$, so every such $n\ge44$ works.

__The gap.__ So every even $n\ge44$ works, and $40=15+25$, $42=9+33$. But $38$ fails: the odd numbers below $38$ that are composite are $9,15,21,25,27,33,35$, and $38$ minus them gives $29,23,17,13,11,5,3$, all prime. So the answer is $\boxed{38}$.`
    },
    "p-bmt13": {
      kind: "practice",
      slug: "2013-bmt-discrete-math-7",
      answer: "238",
      solution: String.raw`__Generators suffice.__ $S(3,x)$ is closed under addition. So $S(18,32)\subseteq S(3,x)$ exactly when $18$ and $32$ lie in $S(3,x)$. And $18=3\cdot6$ always does.

__The test for $32$.__ $32=3m+xn$ with $n\ge1$ (as $3\nmid32$), so $x$ divides one of $32-3m$ for $m=0,\dots,10$: $32,29,26,23,20,17,14,11,8,5,2$.

__Collect.__ The divisors of these numbers are $1,2,4,5,7,8,10,11,13,14,16,17,20,23,26,29,32$, with sum $\boxed{238}$.`
    },
    "e-pow": {
      kind: "example",
      title: "$2^a+1=3^b$",
      answer: "9",
      problem: String.raw`Find all pairs of positive integers $(a,b)$ with $2^a+1=3^b$. What is the largest value of $3^b$?`,
      solution: String.raw`__Small cases.__ $b=1$ gives $a=1$, and $b=2$ gives $2^a=8$, $a=3$.

__An order.__ Suppose $b\ge3$. Then $2^a\equiv-1\pmod{27}$. Now $2^9=512=18\cdot27+26\equiv-1$, so the order of $2$ divides $18$ but not $9$; as $2^2=4$ and $2^6=64\equiv10$, it is $18$, and $2^a\equiv-1$ exactly when $a\equiv9\pmod{18}$.

__A second prime.__ Modulo $19$ the powers of $2$ also repeat with period $18$, by Fermat, and $2^9=512=26\cdot19+18\equiv-1$. So $a\equiv9\pmod{18}$ gives $2^a\equiv-1\pmod{19}$, and $19\mid2^a+1=3^b$, which is impossible.

The solutions are $(1,1)$ and $(3,2)$, and the largest $3^b$ is $\boxed{9}$.`
    },
    "c-sign": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`Change the sign: find all pairs of positive integers $(a,b)$ with $2^a-1=3^b$. Enter $a$.`,
      solution: String.raw`If $b\ge3$, then $2^a\equiv1\pmod{27}$, so $18\mid a$. Then $2^6-1=63$ divides $2^a-1$, and $7\mid3^b$, impossible. $b=1$ gives $a=\boxed{2}$, and $b=2$ gives $2^a=10$. The order condition changed from $a\equiv9$ to $a\equiv0\pmod{18}$, and the prime that rules it out changed from $19$ to $7$.`
    },
    "e-v2": {
      kind: "example",
      title: "A valuation against a linear exponent",
      answer: "7",
      problem: String.raw`Find the sum of all positive integers $n$ such that $2^n$ divides $3^n-1$.`,
      solution: String.raw`__The valuation.__ By lifting the exponent (N3.3): for odd $n$, $v_2\left(3^n-1\right)=v_2(3-1)=1$; for even $n$,
$$\begin{aligned}v_2\left(3^n-1\right)&=v_2(3-1)+v_2(3+1)+v_2(n)-1\\&=2+v_2(n).\end{aligned}$$

__The comparison.__ Odd $n$ needs $n\le1$. Even $n$ needs $n\le2+v_2(n)\le2+\log_2n$. For $n=5$ the right side is below $5$, and when $n$ increases by $1$ the left side grows by $1$ and the right side by less than $1$, so $n>2+\log_2n$ for every $n\ge5$. So $n\le4$, and $n=2$ ($2\le3$) and $n=4$ ($4\le4$) work.

So $n\in\{1,2,4\}$, with sum $\boxed{7}$.`
    },
    "p-17": {
      kind: "practice",
      title: "$2^n\\mid17^n-1$",
      answer: "10",
      problem: String.raw`Find the sum of all positive integers $n$ such that $2^n$ divides $17^n-1$.`,
      solution: String.raw`__The valuation.__ For odd $n$, $v_2\left(17^n-1\right)=v_2(16)=4$. For even $n$, $v_2\left(17^n-1\right)=v_2(16)+v_2(18)+v_2(n)-1=4+v_2(n)$.

__Odd $n$.__ $n\le4$: $n=1,3$.

__Even $n$.__ $n\le4+v_2(n)$. $n=2$ ($2\le5$) and $n=4$ ($4\le6$) work; $n=6$ ($6>5$) and $n=8$ ($8>7$) fail, and for $n\ge8$, $n>4+\log_2n\ge4+v_2(n)$, since the left side gains $1$ per step and the right side less.

The sum is $1+2+3+4=\boxed{10}$.`
    },
    "c-plus": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`Now a plus sign: find the largest positive integer $n$ such that $2^n$ divides $17^n+1$.`,
      solution: String.raw`$17^n\equiv1\pmod4$, so $17^n+1\equiv2\pmod4$ and $v_2\left(17^n+1\right)=1$ for every $n$. Only $n=\boxed{1}$ works.`
    },
    "e-cmimc18": {
      kind: "example",
      slug: "2018-cmimc-number-theory-2",
      answer: "-1,0,1,4",
      solution: String.raw`__Negative $n$.__ For $n=-m<0$ the expression is $1-\frac{m+1}{2^m}$, an integer only when $2^m\mid m+1$, that is, $m=1$. Then it is $0$, a square: $n=-1$.

__Small $n\ge0$.__ $n=0,1,2,3,4$ give $0,1,5,17,49$: squares for $n=0,1,4$.

__$n\ge5$.__ Let $(n-1)2^n+1=k^2$ with $k$ odd, so $(k-1)(k+1)=(n-1)2^n$. The two factors are even and differ by $2$, so one of them is $2s$ with $s$ odd. The other then carries at least $2^{n-1}$; write it as $2^{n-1}t$ with $t$ a positive integer. Then $st=n-1$ and $\left|2^{n-1}t-2s\right|=2$, so $s=2^{n-2}t\pm1\ge2^{n-2}-1$. But $s\le st=n-1$, so $2^{n-2}\le n$, which fails for $n\ge5$.

So $n\in\{-1,0,1,4\}$.`
    },
    "p-umd10": {
      kind: "practice",
      slug: "2010-umd-hsmc-part-i-25",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`__Divide by $4^{37}$.__ The number is a square exactly when $N=1+2^{1926}+2^{2m}$ is, where $m=n-37$.

__A square of the right shape.__ $(2^m+1)^2=2^{2m}+2^{m+1}+1$, which equals $N$ when $m+1=1926$, that is, $m=1925$ and $n=1962$.

__Larger $n$ fail.__ If $m>1925$, then $2^{m+1}>2^{1926}$, so
$$\left(2^m\right)^2<N<\left(2^m+1\right)^2,$$
and $N$ is not a square. So the largest $n$ is $1962$, answer $\boxed{\text{(C)}}$.`
    },
    "p-pumac25": {
      kind: "practice",
      slug: "2025-pumac-division-a-number-theory-5",
      answer: "380",
      solution: String.raw`__$x=1$.__ Then $y^{y-1}=1$, so $y=1$ works.

__$x\ge2$.__ The right side must exceed $1$, so $y>x$. For each prime $p$, $(x+y)v_p(x)=(y-x)v_p(y)$, so $x$ and $y$ have the same primes and $v_p(y)=r\,v_p(x)$ with $r=\frac{x+y}{y-x}>1$ the same for every $p$. So $y=x^r$, and $r(y-x)=x+y$ gives $y=x\cdot\frac{r+1}{r-1}$. With $s=r-1$, $x^s=1+\frac2s$.

__The rational exponent.__ Write $s=\frac uv$ in lowest terms. Then $x^u=\left(\frac{u+2v}u\right)^v$, and the right side must be an integer.
- If $u$ is odd, $\gcd(u+2v,u)=\gcd(2v,u)=1$, so $u=1$ and $x=(2v+1)^v$: $3,\ 25,\ 343,\ 6{,}561,\ \dots$
- If $u=2w$ is even, $v$ is odd, the fraction is $\frac{w+v}w$ in lowest terms, so $w=1$ and $x^2=(v+1)^v$. With $v$ odd, $v+1$ must be a square: $v=3$ gives $x=8$; the next, $v=15$, gives $x=2^{30}$.

The smallest five are $1,3,8,25,343$, with sum $\boxed{380}$. For example $x=8$, $y=32$: $8^{40}=2^{120}=32^{24}$.`
    },
    "h-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-number-theory-9",
      answer: "18",
      hints: [String.raw`Without fractions the condition is a quadratic equation in $a$ and $b$. What curve is it, and where is its center?`],
      solution: String.raw`__A circle.__ Multiplying by $ab$ gives $a^2+b^2=n(a+b)$, and completing squares, $(2a-n)^2+(2b-n)^2=2n^2$. Put $u=2a-n$ and $v=2b-n$.

__Halve the sum of squares.__ $u^2+v^2$ is even, so $u\equiv v\pmod2$, and $s=\frac{u+v}2$, $r=\frac{u-v}2$ are integers with $s^2+r^2=\frac{u^2+v^2}2=n^2$. Distinct $a,b$ means $r\ne0$. If $s=0$, then $u=-v=\pm n$, and $a$ or $b$ is $0$. So a solution gives $n^2=s^2+r^2$ with $s,r$ nonzero.

__Conversely.__ If $n^2=s^2+r^2$ with $s,r>0$, put $a=\frac{n+s+r}2$ and $b=\frac{n+s-r}2$. These are integers, since $n^2=s^2+r^2$ gives $n\equiv s+r\pmod2$; they are positive, since $r<n$; and they are distinct. Then $2a-n=s+r$, $2b-n=s-r$, and $(s+r)^2+(s-r)^2=2n^2$.

__The count.__ So $n$ works exactly when $n$ is the hypotenuse of a right triangle with integer legs, that is, when $n$ has a prime factor $\equiv1\pmod4$ (N2.7). Up to $50$ these are $5,10,13,15,17,20,25,26,29,30,34,35,37,39,40,41,45,50$: $\boxed{18}$ values.`
    },
    "h-smt22": {
      kind: "practice",
      slug: "2022-smt-discrete-10",
      answer: "13",
      hints: [String.raw`Each variable has its own Vieta move. Since $y$ enters as $2y^2$, which entry should count as the largest when you look for a descent?`],
      solution: String.raw`__Moves.__ As quadratics, $x^2-yz\,x+\left(2y^2+z^2\right)=0$, $2y^2-xz\,y+\left(x^2+z^2\right)=0$ and $z^2-xy\,z+\left(x^2+2y^2\right)=0$. So $x\to yz-x$, $y\to\frac{xz}2-y$ and $z\to xy-z$ give new solutions, by {{ref:jump}}. The new entries are positive (the product of the two roots is positive) and even ($4\mid xz$).

__Balanced sizes.__ Put $(p,q,r)$ for the three numbers $x$, $\sqrt2y$, $z$ in increasing order. The equation reads $p^2+q^2+r^2=\frac{pqr}{\sqrt2}$, and the move on the variable of $r$ replaces $r$ by $r'=\frac{pq}{\sqrt2}-r=\frac{p^2+q^2}r$.

__No small entry.__ If $p\le2\sqrt2$, then $q^2+r^2\ge2qr\ge\frac{pqr}{\sqrt2}$, and the left side exceeds the right. So $p>2\sqrt2$. The possible sizes are even integers and $\sqrt2$ times even integers, so $p\ge4$.

__Descent.__ Let $g(t)=t^2-\frac{pq}{\sqrt2}t+p^2+q^2$, with roots $r$ and $r'$. Then $g(q)=p^2-q^2\left(\frac p{\sqrt2}-2\right)$.
- If $p>3\sqrt2$, then $g(q)\le p^2\left(3-\frac p{\sqrt2}\right)<0$.
- If $p=4$ (the only size in $\left(2\sqrt2,3\sqrt2\right]$), then $g(q)<0$ once $q^2>\frac{16}{2\sqrt2-2}\approx19.3$, which holds for every size $q\ge4$ except $q=4$.

When $g(q)<0$, $q$ lies strictly between the roots, so $r'<q<r$: the move lowers the largest size. The sizes lie in a discrete set, so the descent ends. The exception $p=q=4$ means $x=z=4$, and then $y=4$. So every solution descends to the seed $(4,4,4)$.

__Back up the tree.__ The sizes only grow when the moves are reversed, so every solution in the box is reached from $(4,4,4)$ through sizes at most $200\sqrt2$. Running the moves gives
$$\begin{gathered}(4,4,4),\ (4,4,12),\ (12,4,4),\\(4,20,12),\ (12,20,4),\ (12,4,44),\\(44,4,12),\ (4,20,68),\ (68,20,4),\\(4,116,68),\ (68,116,4),\ (44,4,164),\\(164,4,44),\end{gathered}$$
and every further move leaves the box. So there are $\boxed{13}$ solutions.`
    },
    "h-aime04": {
      kind: "practice",
      slug: "2004-aime-ii-14",
      answer: "108",
      hints: [String.raw`Which lengths of term can appear in the sum, and how does $n$ depend on how many terms of each length are used?`],
      solution: String.raw`__The equation.__ A term $7777$ exceeds $7000$, so the terms are $7$, $77$ and $777$, say $a$, $b$ and $c$ of them. Dividing by $7$: $a+11b+111c=1000$, and the number of sevens is $n=a+2b+3c=1000-9b-108c=1000-9s$ with $s=b+12c$.

__Feasibility of $s$.__ $n$ depends only on $s$, so count the values of $s$ that occur. For a given $s$, choose $c$ to make $a=1000-11b-111c=1000-11s+21c$ as large as possible: take $c=\left\lfloor\frac s{12}\right\rfloor$. Writing $s=12q+r$ with $0\le r\le11$, the condition $a\ge0$ becomes $111q+11r\le1000$.

__Count.__ For $q=0,\dots,7$, $111q\le777$ leaves room for all $12$ values of $r$ ($11\cdot11=121\le223$). For $q=8$, $11r\le112$ allows $r\le10$: $11$ values. For $q=9$, $11r\le1$ allows only $r=0$. So there are $8\cdot12+11+1=\boxed{108}$ values of $n$.`
    },
    "h-bmt25": {
      kind: "practice",
      slug: "2025-bmt-discrete-math-10",
      answer: "1998",
      hints: [
        String.raw`How many factors of $3$ does the number have when $p+q$ is $0$, $1$, or at least $2$?`,
        String.raw`Once the factors of $3$ are handled, what do residues modulo $8$ say about the exponents? Which small values of $r$ behave differently from the rest?`
      ],
      solution: String.raw`Let $E=3^{p+q}7^q+9\cdot2^r$ and $s=p+q$. Many filters are available here (parity, residues modulo $3$, $8$ and $49$, factoring, orders); the work is to apply them in an order that leaves finitely many cases.

__$s=0$.__ $E=1+9\cdot2^r=k^2$; $r=0$ gives $10$, so $r\ge1$ and $(k-1)(k+1)=9\cdot2^r$. The factors are even and differ by $2$, so one of them has a single factor $2$, and $9$ lies in one of them. If $9$ lies in the factor with a single $2$, that factor is $18$, and the other is a power of $2$ equal to $16$ or $20$: so it is $16=2^{r-1}$ and $r=5$, giving $(0,0,5)$. Otherwise the factors are $2$ and $9\cdot2^{r-1}$, which cannot differ by $2$.

__$s=1$.__ $E$ is divisible by $3$ but not by $9$, so it is not a square.

__$s\ge2$.__ $E=9F$ with $F=3^t7^q+2^r$ and $t=s-2\ge0$. Put $A=3^t7^q$, odd, and $F=m^2$.

__$r=0$.__ $(m-1)(m+1)=A$, odd factors differing by $2$, hence coprime. Either $m-1=1$, so $A=3$: $(t,q)=(1,0)$, giving $(3,0,0)$. Or the factors are $3^t$ and $7^q$ with $|3^t-7^q|=2$. Modulo $3$, $7^q-3^t=2$ is impossible. $3^t-7^q=2$ has $q=1$, $t=2$, giving $(3,1,0)$, and no solution with $q\ge2$. Modulo $49$, $3^t\equiv2$ forces $t\equiv26\pmod{42}$; modulo $9$, $7^q\equiv7$ forces $q\equiv1\pmod3$; and modulo $43$, $3^t-2\equiv13$ while $7^q\in\{7,36\}$.

__$r=1$.__ $m^2\equiv1\pmod8$ needs $A\equiv7$, so $q$ is odd. Modulo $3$, $F\equiv2$ unless $t=0$. Then $p+q=2$ with $q$ odd: $p=q=1$, and $F=9$: $(1,1,1)$.

__$r=2$.__ $A\equiv5\pmod8$, so $t$ and $q$ are odd, and $(m-2)(m+2)=A$ with coprime factors. $m-2=1$ gives $A=5$, impossible. Otherwise $|7^q-3^t|=4$. Modulo $3$, $3^t-7^q=4$ fails. $7^q-3^t=4$ has $q=t=1$, giving $(2,1,2)$, and no solution with $q\ge2$. Modulo $49$, $3^t\equiv-4$ forces $t\equiv31\pmod{42}$, so $t\equiv1\pmod3$ and $3^t\equiv3\pmod{13}$; then $7^q\equiv7\pmod{13}$ forces $q\equiv1\pmod{12}$. But modulo $9$, $7^q\equiv4$ forces $q\equiv2\pmod3$.

__$r\ge3$.__ $A\equiv F\equiv1\pmod8$, so $t$ and $q$ are even and $A=a^2$ with $a=3^{t/2}7^{q/2}$. Then $(m-a)(m+a)=2^r$, so $m-a=2^i$ and $m+a=2^{r-i}$, and $a=2^{r-i-1}-2^{i-1}$ is odd only for $i=1$: $a=2^k-1$ with $k=r-2$. Now solve $2^k-1=3^u7^v$.
- $k$ odd: $3\nmid2^k-1$, so $2^k-1=7^v$. Here $v=0$ or $1$ gives $k=1$ or $3$. For $v\ge2$, $2$ has order $21$ modulo $49$, so $21\mid k$ and $127=2^7-1$ divides $2^k-1$, a contradiction.
- $k=2j$ even: $(2^j-1)(2^j+1)=3^u7^v$ with coprime factors. Powers of $2$ are $1,2,4\pmod7$, so $7\nmid2^j+1$, and $2^j+1$ is a power of $3$. By {{ref:e-pow}}, $j=1$ or $j=3$, giving $3$ and $63=9\cdot7$.

So $k\in\{1,2,3,6\}$, $a\in\{1,3,7,63\}$, and $(t,q,r)=(0,0,3),(2,0,4),(0,2,5),(4,2,8)$. With $p=t+2-q$ these are $(2,0,3)$, $(4,0,4)$, $(0,2,5)$ and $(4,2,8)$.

__The sum.__ The nine triples give $5+300+310+111+212+203+404+25+428=\boxed{1998}$.`
    },
    "h-aime22": {
      kind: "practice",
      slug: "2022-aime-ii-14",
      answer: "188",
      hints: [
        String.raw`What must $a$ be? Which amounts below $b$, and which below $c$, have to be made without the larger stamps?`,
        String.raw`Can one more small stamp ever save more than one $c$-cent stamp? For which sizes of $c$ is $97$ stamps too few, and for which is it more than enough?`
      ],
      solution: String.raw`__The conditions.__ A $1$-cent value needs $a=1$. Take $x$, $y$, $z\ge1$ stamps of $1$, $b$ and $c$ cents. Making $b-1$ cents uses only $1$-cent stamps, so $x\ge b-1$. Making $c-1$ uses no $c$-cent stamp, so $x+by\ge c-1$. And $x+by+cz\ge1000$. These suffice: with $x\ge b-1$ the $1$- and $b$-cent stamps make every amount from $0$ to $x+by$, and with $x+by\ge c-1$ adding $c$-cent stamps fills every amount up to $x+by+cz$.

__The minimum for given $b$ and $c$.__ One more $1$-cent or $b$-cent stamp adds less than $c$ to the total, so it saves at most one $c$-cent stamp. So the minimum takes $x=b-1$ and $y=y_0=\max\left(1,\left\lceil\frac cb\right\rceil-1\right)$, the least allowed values, and
$$f(1,b,c)=b-1+y_0+\left\lceil\frac{1001-b\left(1+y_0\right)}c\right\rceil,$$
where $b(1+y_0)\ge c$ in all cases.

__$c\le10$.__ $x+by\le10(x+y)$ as $b<c\le10$, so $z\ge\frac{1000-(x+by)}{10}\ge100-(x+y)$, and $f\ge100$.

__$c=11$.__ $b=7$ gives $x=6$, $y_0=1$, and $z=\left\lceil\frac{1000-13}{11}\right\rceil=90$: $f=97$.

__$12\le c\le87$.__ For every $b<c$, $b-1+y_0\le c-1$, with equality only for $b=c-1$, and the last term is at most $\left\lceil\frac{1001-c}c\right\rceil=\left\lceil\frac{1001}c\right\rceil-1$. So $f\le c+\left\lceil\frac{1001}c\right\rceil-2$, which is at most $96$ for $12\le c\le86$. For $c=87$, $b=86$ gives $85+1+\left\lceil\frac{829}{87}\right\rceil=96$, and every other $b$ gives at most $85+11=96$. So $f\ne97$.

__$c=88$ and $c=89$.__ $b=87$ gives $f=86+1+\left\lceil\frac{827}{88}\right\rceil=97$ and $86+1+\left\lceil\frac{827}{89}\right\rceil=97$.

So the three least values of $c$ are $11$, $88$ and $89$, with sum $\boxed{188}$.`
    },
    "r-aime10": {
      kind: "practice",
      slug: "2010-aime-i-10",
      answer: "202",
      solution: String.raw`__Two free digits.__ Choose $a_3$ and $a_1$. The remainder $R=2010-1000a_3-10a_1$ must equal $100a_2+a_0$ with $0\le a_0\le99$, so $a_0$ is the remainder of $R$ modulo $100$ and $a_2=\left\lfloor\frac R{100}\right\rfloor$. That works exactly when $R\ge0$, since then $a_2\le20\le99$.

__Count.__ $a_3=0$ allows every $a_1\le99$: $100$. $a_3=1$ needs $10a_1\le1010$: $100$. $a_3=2$ needs $10a_1\le10$: $2$. So $N=\boxed{202}$.`
    },
    "r-amc18": {
      kind: "practice",
      slug: "2018-amc-10b-23",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__The gcd.__ Let $d=\gcd(a,b)$, $a=dx$, $b=dy$ with $\gcd(x,y)=1$, so $\operatorname{lcm}(a,b)=dxy$. The equation is $d^2xy+63=20dxy+12d$, so $d\mid63$, and $xy\cdot d(d-20)=12d-63$.

__Cases.__ For $d=1,3,7,9$ the left side is negative and the right side is $-51,-27,21,45$; only $d=1$ and $d=3$ have a negative right side, and they give $-19xy=-51$ and $-51xy=-27$, impossible. For $d=63$, $63\cdot43\,xy=693$ is impossible. For $d=21$, $21xy=189$, $xy=9$, and the coprime ordered pairs are $(1,9)$ and $(9,1)$.

The pairs are $(a,b)=(21,189)$ and $(189,21)$: $2$ pairs, answer $\boxed{\text{(B)}}$.`
    },
    "r-aime03": {
      kind: "practice",
      slug: "2003-aime-ii-10",
      answer: "156",
      solution: String.raw`__The square root.__ Let the integers be $b$ and $a=b+60$. If $\sqrt a+\sqrt b=\sqrt c$, then $c=a+b+2\sqrt{ab}$, so $\sqrt{ab}$ is rational, hence an integer $k$.

__Factor.__ $b(b+60)=k^2$ gives $(b+30)^2-k^2=900$, so $(b+30-k)(b+30+k)=900$. The factors have the same parity, so both are even: $4uv=900$, $uv=225$ with $u<v$, and $b+30=u+v$.
- $(u,v)=(1,225)$: $b=196$, $a=256$, $c=900$, a square.
- $(3,75)$: $b=48$, $a=108$, $c=156+144=300$.
- $(5,45)$: $b=20$, $a=80$, $c=100+80=180$.
- $(9,25)$: $b=4$, $a=64$, $c=100$, a square.

The largest admissible sum is $48+108=\boxed{156}$.`
    },
    "r-smt21": {
      kind: "practice",
      slug: "2021-smt-number-theory-9",
      answer: "28",
      hints: [String.raw`For a given $k$, which $k$ distinct integers make the product as small as possible?`],
      solution: String.raw`__A bound.__ No $n_i$ equals $1$, since that factor is $0$. The factor $1-\frac1n$ increases with $n$, so $k$ distinct integers greater than $1$ give a product at least $\prod_{j=2}^{k+1}\frac{j-1}j=\frac1{k+1}$. So $\frac{72}{2021}\ge\frac1{k+1}$, $k+1\ge\frac{2021}{72}>28$, and $k\ge28$.

__A construction with $28$.__ A block of consecutive integers telescopes: $\prod_{n=a}^b\frac{n-1}n=\frac{a-1}b$. Take $2,\dots,23$, then $25,\dots,28$, then $43$ and $47$, which is $22+4+2=28$ numbers:
$$\frac1{23}\cdot\frac{24}{28}\cdot\frac{42}{43}\cdot\frac{46}{47}=\frac{72}{2021}.$$
So the least $k$ is $\boxed{28}$.`
    },
    "r-frob": {
      kind: "practice",
      title: "Coins of $9$, $10$ and $14$",
      answer: "35",
      problem: String.raw`Find the largest amount that cannot be paid with coins of $9$, $10$ and $14$, with a certificate for your table.`,
      solution: String.raw`__The table.__ Modulo $9$, $10\equiv1$ and $14\equiv5$. The least amounts are
$$\begin{gathered}M_0=0,\ M_1=10,\ M_2=20,\\M_3=30,\ M_4=40,\ M_5=14,\\M_6=24,\ M_7=34,\ M_8=44,\end{gathered}$$
with $24=10+14$, $34=20+14$ and $44=30+14$.

__The certificate.__ $M_r+10\ge M_{r+1}$ and $M_r+14\ge M_{r+5}$: for $r=0,1,2,3$ these are equalities or $14\ge14$, $24\ge24$, $34\ge34$, $44\ge44$. For $r=4,\dots,8$: $50\ge14$, $54\ge0$; $24\ge24$, $28\ge10$; $34\ge34$, $38\ge20$; $44\ge44$, $48\ge30$; $54\ge0$, $58\ge40$.

So the largest missing amount is $44-9=\boxed{35}$.`
    },
    "r-two": {
      kind: "practice",
      title: "A numerator of $2$",
      answer: "18",
      problem: String.raw`How many unordered pairs of positive integers $\{x,y\}$ satisfy $\frac1x+\frac1y=\frac2{675}$?`,
      solution: String.raw`By {{ref:recip}} with $m=2$, $n=675=3^35^2$, the test $d\equiv-n\pmod2$ says $d$ is odd, and every divisor of $n^2$ is odd. So there are $\tau\left(3^65^4\right)=7\cdot5=35$ ordered solutions. Now $m=2$, so the diagonal $x=y=675$ exists, and the unordered count is $\frac{35+1}2=\boxed{18}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-two", "r-frob", "r-aime10", "r-amc18", "r-aime03", "r-smt21"] },
  challenge: { title: "Challenge Problems", items: ["h-cmimc16", "h-smt22", "h-aime04", "h-bmt25", "h-aime22"] },
  marks: { hard: ["p-aime11", "p-k2", "h-smt22", "h-aime04"], veryHard: ["h-bmt25", "h-aime22"] }
};
