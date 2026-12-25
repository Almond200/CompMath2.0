// New curriculum, Algebra III, Chapter A3.10: Algebraic Synthesis: Late AIME and Beyond (algebra-3/A3.10).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.10.md.
// Every number is checked by tools/curriculum/verify/a3_10.py; figures by tools/curriculum/figures/a3_10.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.10"] = {
  title: "Algebraic Synthesis: Late AIME and Beyond",
  opening: { body: String.raw`Ana and Ben each think of a polynomial of degree at most $7$. They compare values at the four points $1,i,-1,-i$, and all four agree. Ana's polynomial is $x+2$. Ben's might be the same one, or $x^5+2$, or $x+1+x^4$. Now you may ask both of them one question about their polynomials. Can their answers differ?

{{item:c-open}}

Whether four measurements are enough depends on the question. Two polynomials that nobody could tell apart from these values may still be forced to give the same answer. Late contest problems use this constantly. They give too little information to find the object, and ask only for something that the information does determine.

That is the theme of this last chapter. Section A3.10.1 finds exactly which questions a set of values answers, and Section A3.10.2 changes the measurements, or adds a rule, until the object itself is determined. Section A3.10.3 goes back over finished solutions: a correct number can come from an argument that would fail on the next problem. Section A3.10.4 mixes problems without labels and compares two possible starts for each. Section A3.10.5 turns algebraic conditions into counting and geometry.

The chapter uses the whole book. It leans most on the weighted filter and the class totals (Section A3.9.3), finite differences and remainders (Sections A3.3.3 and A3.3.4), equality cases (Section A3.4.1), the half-angle substitution with its missing point (Section A3.8.3) and square roots of permutations (Section A3.5.2).

### What you need

- Finite differences, and remainders from roots (A3.3.3, A3.3.4).
- A bound is an answer only when its equality case is allowed (A3.4.1).
- Which permutations are squares (A3.5.2).
- The half-angle substitution and the point it misses (A3.8.3).
- The weighted filter and the class totals (A3.9.3).` },
  sections: {
    "A3.10.1": { body: String.raw`### The polynomials that cannot be seen

If two polynomials agree at $1,i,-1,-i$, their difference vanishes at all four points, so it is a multiple of $x^4-1$. Conversely, adding a multiple of $x^4-1$ changes none of the four values. So $x^4-1$, $x\left(x^4-1\right)$ and their relatives are exactly what the measurements cannot see. A question has a definite answer when these invisible polynomials do not affect it.

Most questions about a polynomial $P(x)=a_0+a_1x+\dots+a_Nx^N$ ask for a __linear statistic__: a fixed combination $L(P)=\lambda_0a_0+\lambda_1a_1+\dots+\lambda_Na_N$. The value at a point $w$ is one, with $\lambda_k=w^k$. So are a single coefficient, the sum of the coefficients and $\sum ka_k$.

:::theorem kernel | Which questions the values answer | invisibility test
Let $z_1,\dots,z_n$ be distinct numbers, let $M(x)=(x-z_1)\cdots(x-z_n)$, and let $L$ be a linear statistic on polynomials of degree at most $N$. The values $P(z_1),\dots,P(z_n)$ determine $L(P)$ if and only if
$$L\left(x^jM(x)\right)=0\quad\text{for }0\le j\le N-n.$$
If $N<n$ there is no condition: the values determine $P$ itself.
:::

__Proof.__ Suppose the condition holds and $P$, $Q$ agree at every $z_i$. By the factor theorem $P-Q=M\cdot(q_0+q_1x+\dots+q_{N-n}x^{N-n})$, so $L(P)-L(Q)=\sum_jq_jL\left(x^jM\right)=0$. If $N<n$, the difference has more roots than its degree allows, so it is $0$. Conversely, if $L\left(x^jM\right)\ne0$ for some $j$, then $0$ and $x^jM$ have the same values at every $z_i$ and different statistics. $\square$

When a question passes the test, there is a safe way to answer it. Replace $P$ by any convenient polynomial with the same values, such as the one of degree less than $n$. When it fails, the proof supplies two polynomials with the same values and different answers.

:::corollary polygon | Values on a regular polygon | polygon test
Let $c\ne0$. The values of $P$ at the $n$ solutions of $z^n=c^n$ determine $\sum\lambda_ka_k$ if and only if $\lambda_{k+n}=c^n\lambda_k$ for $0\le k\le N-n$.
:::

__Proof.__ Here $M=x^n-c^n$ and $L\left(x^kM\right)=\lambda_{k+n}-c^n\lambda_k$. $\square$

For a value $P(w)$ the condition is $w^k\left(w^n-c^n\right)=0$ for every $k$ up to $N-n$, so when $N\ge n$ it holds only if $w$ is itself a vertex. The polygon never predicts the value at a new point.

{{item:e-own-stat}}

{{item:c-value}}

### Equally spaced points

If the points are consecutive integers, one more value is determined for polynomials of small degree. A polynomial of degree less than $n$ has $n$th difference $0$ (A3.3.3):
$$\sum_{i=0}^n(-1)^{n-i}\binom niP(m+i)=0.$$
This finds the next value without finding $P$. If the degree is exactly $n$ with leading coefficient $a$, the right side is $n!\,a$ instead.

{{item:c-diff}}

{{item:e-hmmt20}}

### A point that comes for free

The same idea works in two variables. Conditions that leave a whole family of polynomials may still force every member of the family to vanish at one more point.

{{item:e-aime08}}

{{fig:nine}}

### Practice

{{item:p-hmmt99}}

{{item:p-amc10}}

{{item:p-cmimc21}}

{{item:p-hmmt11}}` },
    "A3.10.2": { body: String.raw`### Another polygon

When the question fails the test, change the measurements. Suppose we also have the values at the fourth roots of $16$, the points $\pm2,\pm2i$ ({{ref:fig:rings}}). An invisible polynomial must now vanish at all eight points, so it is a multiple of $\left(x^4-1\right)\left(x^4-16\right)$. Below degree $8$ there is none except $0$.

{{fig:rings}}

:::theorem rings | Several polygons | several-polygon rule
Let $c_1,\dots,c_s$ be nonzero numbers whose $n$th powers are all different. The values of $P$ at the $sn$ points with $z^n=c_i^n$ for some $i$ determine every polynomial of degree less than $sn$. Two polynomials of larger degree have the same values exactly when their difference is a multiple of $\left(x^n-c_1^n\right)\cdots\left(x^n-c_s^n\right)$.
:::

__Proof.__ Different $n$th powers give disjoint sets of $n$ points each. The product in the statement is the polynomial $M$ of the {{ref:kernel}} for all $sn$ points. $\square$

If $c_2^n=c_1^n$, the second polygon is the first one again. For example, multiplying every fourth root of unity by $-1$ only permutes the four points. Such a measurement looks like a new measurement and adds nothing. So before counting measurements, check that they are independent.

{{item:c-dim}}

{{item:e-own-two}}

### A rule in place of a measurement

Extra information need not be a value. If the coefficients follow a rule with only a few free numbers, a few values may be enough. The test is the same: does any nonzero polynomial in the family have all measured values $0$?

{{item:e-own-fib}}

{{item:c-extra}}

### Measurements of an integer

A measurement can also be a rounded value. Then the question "which inputs give the same reading?" is answered by looking for the places where the reading changes.

{{item:e-aime22}}

### Practice

{{item:p-aime10}}

{{item:p-aime17}}

{{item:p-cmimc18}}

{{item:p-aime15}}

{{item:p-aime09}}` },
    "A3.10.3": { body: String.raw`### A right number from a wrong list

A numerical answer checks only the last line. Some mistakes happen to leave the asked quantity unchanged, and the same mistake will change the next one.

{{item:e-own-pole}}

Three kinds of step need to be undone at the end.
- __Clearing a denominator, squaring, or multiplying by an expression__ can add solutions. Substitute back, or note the excluded values first.
- __Dividing by an expression, or changing variable__ can lose solutions: the values where the divisor is $0$, or a point the new variable never reaches.
- __Combining bounds__ is safe, but a bound is a minimum only if one input makes every step an equality.

{{item:c-lost}}

{{item:c-false}}

{{item:e-lehigh15}}

### Boundary cases

When the answer is a set of parameters, the mistake usually sits at an endpoint. Test each endpoint in the original statement, not in the derived inequality.

{{item:e-hmmt07}}

{{fig:cubic}}

### Practice

{{item:p-amc21}}

{{item:p-hmmt13}}

{{item:p-aime16}}` },
    "A3.10.4": { body: String.raw`### Two starts

The problems in this section are not grouped by method. Before working on one, write down two possible first steps and ask three questions about each.
- How many unknowns does it introduce, and does the question need all of them?
- Does it treat the unknowns symmetrically? If the question is symmetric and the start is not, there will be cases.
- How will the answer be checked?

A start that introduces four unknowns for a question about their sum is probably not the best one. A start with an obstruction, such as a parity or a degree, can end the problem at once.

{{item:c-start}}

{{item:e-own-root}}

{{item:e-aime20}}

### When a start fails

If a start has not produced a simpler equation after a few lines, change the representation, not the algebra: roots instead of coefficients, a graph instead of an equation, a difference $P(x)-P(2)$ instead of $P$. Come back to a problem you could not solve after a day or two, and begin with the start you did not try. When you first solve a problem here, work without a clock. A second reading, some weeks later, is the time to set one: choose three problems, and start with the one whose first step you can already see.

### Practice

{{item:p-aime07}}

{{item:p-aime10b}}

{{item:p-amc05}}

{{item:p-aime14}}

{{item:p-aime23}}

{{item:p-aime01}}

{{item:p-hmmt10}}` },
    "A3.10.5": { body: String.raw`### Factor first, then count

A symmetric condition on integers is rarely solved by searching. The aim is an equation of the form (product) $=0$ or (product) $=$ constant. Then the solutions fall into families, and counting them is a separate problem, with its own danger: families that overlap.

{{item:e-aime24}}

{{item:c-pos}}

### Conditions as regions

An inequality between quadratic expressions often factors into inequalities between linear ones, and those cut a plane into regions with straight sides. A question about the roots of a family of equations may likewise become a question about where a parameter point lies.

{{item:e-aime25}}

{{item:e-hmmt08}}

### Radicals as lengths

An expression $\sqrt{u^2+v^2}$ is the length of a hypotenuse, $\sqrt{y^2-h^2}$ is the leg of a right triangle, and $a^2+ab+b^2$ is the square of the third side of a triangle with sides $a$, $b$ and an angle of $120^\circ$. When several such expressions share variables, try to draw them in one figure. A picture replaces the algebra only if every solution of the equations gives such a figure, so check signs and the possibility of the triangle before using it.

After solving a problem in this section, write one sentence that would have told you which translation to try. Then ask what would change if "positive" or "integer" were removed.

### Practice

{{item:p-aime98}}

{{item:p-aime18}}

{{item:p-aime91}}

{{item:p-aime06}}` }
  },
  close: { body: String.raw`### What this chapter established

- __What values determine.__ A linear question about $P$ is answered by the values at $z_1,\dots,z_n$ exactly when it gives $0$ on every multiple of $\prod(x-z_i)$ of allowed degree ({{ref:kernel}}). On a polygon this is a condition on weights $n$ places apart ({{ref:polygon}}).
- __Better measurements.__ A second polygon helps when its $n$th power is new ({{ref:rings}}). A rule on the coefficients can replace measurements, if no nonzero member of the family is invisible.
- __Repairing solutions.__ Undo each step that can add or lose solutions, and look for one input that makes every bound an equality.
- __Two starts.__ Compare two first steps by the unknowns they introduce, their symmetry and the check they allow.
- __Transfer.__ Factor before counting, and count overlaps. Read products of linear inequalities as regions, and radicals as lengths.

### Signals to look for

- Too few conditions to find the object: ask what the question needs, and test it on the invisible objects.
- Values at consecutive integers: use a difference of high order.
- An answer that came from clearing a denominator: substitute it back.
- A set of parameters as the answer: test the endpoints.
- A symmetric system in integers: look for a factored form before listing cases.

### Where this goes next

This is the last chapter of Algebra III. The Algebra III Review draws on every chapter of the book without saying which one a problem comes from. Work it in several sittings, and for each problem you miss, write down the start you would try next time.

### Reference cards

- [[lagrange-interpolation]] Recovering a polynomial from its values.
- [[roots-of-unity-filter]] Selecting terms by residue class.
- [[vietas-general]] Coefficients and symmetric functions of roots.
- [[finite-differences]] Differences of polynomial values.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Two polynomials of degree at most $7$ agree at $1,i,-1,-i$. Which of these must be the same for both?`,
      choices: [String.raw`The degree`, String.raw`The sum of the coefficients`, String.raw`The coefficient of $x$`, String.raw`The value at $2$`],
      answer: "B",
      solution: String.raw`(B). The sum of the coefficients is the value at $1$, which is one of the four measured values. The tempting (C) fails for $x+2$ and $x^5+2$: the coefficients of $x$ are $1$ and $0$. The same pair has different degrees and different values at $2$, namely $4$ and $34$.`
    },
    "e-own-stat": {
      kind: "example",
      title: "Four questions about unseen coefficients",
      problem: String.raw`The values of $P(x)=a_0+a_1x+\dots+a_7x^7$ at $1,i,-1,-i$ are known. Which of the following do they determine?
$$\begin{gathered}\text{(1)}\ \ a_0-a_2+a_4-a_6,\qquad\text{(2)}\ \ \sum ka_k,\\\text{(3)}\ \ a_0+16a_4,\qquad\text{(4)}\ \ \sum a_k^2.\end{gathered}$$`,
      solution: String.raw`By the {{ref:polygon}} with $n=4$ and $c=1$, a linear statistic is determined exactly when its weights repeat after four places.

__(1)__ The weights are $1,0,-1,0,1,0,-1,0$. They repeat, so the quantity is determined. It is the real-coefficient part of $P(i)$, or in general $\frac12\left(P(i)+P(-i)\right)$.

__(2)__ The weights are $0,1,\dots,7$, which do not repeat. The polynomials $1$ and $x^4$ have the same four values, and their totals are $0$ and $4$. Not determined.

__(3)__ The weights $1$ and $16$ in places $0$ and $4$ differ. Again $1$ and $x^4$ give $1$ and $16$. Not determined. It would be determined by the values at the four solutions of $z^4=16$.

__(4)__ This is not a linear statistic, so the test does not apply, and two polynomials must be compared directly. $2$ and $1+x^4$ have the same four values, and their sums of squares are $4$ and $2$. Not determined.

Only $\boxed{(1)}$ is determined.`
    },
    "c-value": {
      kind: "checkpoint",
      q: String.raw`$P$ has degree at most $5$ and is known at the four solutions of $z^4=81$. For what number $t$ is $ta_0+a_4$ determined?`,
      answer: "1/81",
      solution: String.raw`The {{ref:polygon}} needs $\lambda_4=81\lambda_0$. With $\lambda_4=1$ and $\lambda_0=t$ this is $t=\frac1{81}$. The other condition, $\lambda_5=81\lambda_1$, holds because both are $0$.`
    },
    "c-diff": {
      kind: "checkpoint",
      q: String.raw`A polynomial of degree at most $2$ has values $1,4,11$ at $0,1,2$. Find its value at $3$ without finding the polynomial.`,
      answer: "22",
      solution: String.raw`The third difference is $0$: $P(3)-3P(2)+3P(1)-P(0)=0$. So $P(3)=33-12+1=22$. The polynomial is $2x^2+x+1$.`
    },
    "e-hmmt20": {
      kind: "example",
      slug: "2020-hmmt-february-algebra-and-number-theory-8",
      solution: String.raw`Let $n=2020$. We want $P\left((n+1)^2\right)$, where $P\left(k^2\right)=k$ for $0\le k\le n$.

__Make the points equally spaced.__ Let $Q(x)=P\left(x^2\right)$, of degree at most $2n$. It is even, so $Q(k)=|k|$ at all $2n+1$ integers from $-n$ to $n$. Its difference of order $2n+1$ is $0$, so $Q(n+1)$ is determined:
$$\sum_{k=-n}^{n+1}(-1)^{n+1-k}\binom{2n+1}{n+1-k}Q(k)=0.$$

__Compare with a simpler polynomial.__ The polynomial $x$ satisfies the same relation. Subtracting, we may replace $Q(k)$ by $Q(k)-k$, which is $0$ for $0\le k\le n$ and $2j$ at $k=-j$. With $\binom{2n+1}{n+1+j}=\binom{2n+1}{n-j}$ and $i=n-j$,
$$Q(n+1)-(n+1)=2\sum_{i=0}^{n-1}(-1)^i(n-i)\binom{2n+1}i.$$

__Sum.__ The factor $n-i$ counts the integers $m$ with $i\le m\le n-1$. So the sum adds the partial sums $\sum_{i\le m}(-1)^i\binom{2n+1}i=(-1)^m\binom{2n}m$ over $m\le n-1$. That is once more an alternating partial sum:
$$\begin{aligned}2\sum_{m=0}^{n-1}(-1)^m\binom{2n}m&=2(-1)^{n-1}\binom{2n-1}{n-1}\\&=(-1)^{n-1}\binom{2n}n.\end{aligned}$$

__Result.__ For $n=2020$ the sign is negative, and the value is $\boxed{2021-\dbinom{4040}{2020}}$.

__Small cases.__ For $n=1$, $P(x)=x$ and $P(4)=4=2+\binom21$. For $n=2$, the quadratic through $(0,0)$, $(1,1)$, $(4,2)$ has $P(9)=-3=3-\binom42$.`
    },
    "e-aime08": {
      kind: "example",
      slug: "2008-aime-i-13",
      solution: String.raw`There are ten coefficients and eight conditions, so $p$ is not determined. The question asks for a point where every such $p$ vanishes.

__Find the family.__ $p(0,0)=0$ gives $a_0=0$. From $p(\pm1,0)=0$, $a_3=0$ and $a_6=-a_1$. From $p(0,\pm1)=0$, $a_5=0$ and $a_9=-a_2$. Then $p(1,1)=p(1,-1)=0$ become $a_4+a_7+a_8=0$ and $-a_4-a_7+a_8=0$, so $a_8=0$ and $a_7=-a_4$. Therefore
$$p=a_1\left(x-x^3\right)+a_2\left(y-y^3\right)+a_4\,xy(1-x).$$
Finally $p(2,2)=-6a_1-6a_2-4a_4=0$, so $a_4=-\frac32(a_1+a_2)$.

__A common zero.__ The numbers $a_1$ and $a_2$ are free, so the coefficients of both must vanish:
$$\begin{gathered}x(1-x)(1+x)=\tfrac32xy(1-x),\\y\left(1-y^2\right)=\tfrac32xy(1-x).\end{gathered}$$
At a point with $x\ne0,1$ and $y\ne0$ the first gives $1+x=\frac32y$, and the second gives $1-y^2=\frac32x(1-x)$. Substituting $y=\frac23(1+x)$ and clearing fractions,
$$19x^2-43x+10=0,\qquad(19x-5)(x-2)=0.$$
The root $x=2$ is the given point $(2,2)$. The new one is $x=\frac5{19}$, $y=\frac{16}{19}$, so $a+b+c=5+16+19=\boxed{40}$.

{{ref:fig:nine}} shows two members of the family. They have the eight given points in common, and one more.`
    },
    "p-hmmt99": {
      kind: "practice",
      slug: "1999-hmmt-february-algebra-8",
      answer: "23",
      solution: String.raw`The four values are those of $-x^2$. So $f(x)+x^2$ is a monic quartic that vanishes at $-1,2,-3,4$, and
$$f(x)=(x+1)(x-2)(x+3)(x-4)-x^2.$$
At $x=1$ this is $2\cdot(-1)\cdot4\cdot(-3)-1=\boxed{23}$. The four values alone would not determine $f(1)$; the word "monic" removes the freedom to add multiples of the quartic.`
    },
    "p-amc10": {
      kind: "practice",
      slug: "2010-amc-10b-25",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__What the first four values say.__ $P(x)-a=(x-1)(x-3)(x-5)(x-7)Q(x)$, where $Q$ has integer coefficients because the divisor is monic.

__The other four.__ At $x=2,4,6,8$ the product of the four factors is $-15$, $9$, $-15$, $105$, and $P(x)-a=-2a$. So
$$2a=15Q(2)=-9Q(4)=15Q(6)=-105Q(8).$$
Hence $2a$ is a positive even multiple of $\operatorname{lcm}(15,9,105)=315$, and $a\ge315$.

__It can be reached.__ With $2a=630$ we need $Q(2)=42$, $Q(4)=-70$, $Q(6)=42$, $Q(8)=-6$. The differences are $-112,112,-48$, then $224,-160$, then $-384$. Dividing the first of each by $2$, $2^2\cdot2!$ and $2^3\cdot3!$ gives $-56$, $28$ and $-8$, so
$$\begin{aligned}Q(x)&=42-56(x-2)+28(x-2)(x-4)\\&\qquad-8(x-2)(x-4)(x-6)\end{aligned}$$
has the four values, and its coefficients are integers. The least value is $315$, choice $\boxed{\text{(B)}}$.`
    },
    "p-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-algebra-and-number-theory-division-1-5",
      answer: "3^43-2^43-1",
      solution: String.raw`__What is determined.__ Let $g(x)=\sum_{j=0}^{46}f(x+43j)$, also of degree at most $42$. The terms of $g(43)-g(0)$ cancel in pairs, leaving $f(47\cdot43)-f(0)=f(2021)-f(0)$. So we need two values of $g$, although $f$ itself never has to be found.

__The next value.__ $g(i)=(-2)^i$ for $0\le i\le42$, and the $43$rd difference of $g$ is $0$:
$$\begin{aligned}g(43)&=-\sum_{i=0}^{42}(-1)^{43-i}\binom{43}i(-2)^i\\&=\sum_{i=0}^{42}\binom{43}i2^i=3^{43}-2^{43}.\end{aligned}$$

__Result.__ $g(43)-g(0)=\boxed{3^{43}-2^{43}-1}$.`
    },
    "p-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-february-algebra-and-combinatorics-13",
      answer: "86400000",
      hints: [String.raw`Once $P(0),\dots,P(k-1)$ are chosen, how can $P(k)$ change?`],
      solution: String.raw`__Which value lists occur.__ An integer polynomial of degree at most $5$ can be written with integers $c_0,\dots,c_5$ as
$$\begin{aligned}P(x)&=c_0+c_1x+c_2x(x-1)\\&\qquad+\dots+c_5x(x-1)\cdots(x-4).\end{aligned}$$
(Divide by $x$, then by $x-1$, and so on; all the divisors are monic.) Once $c_0,\dots,c_{k-1}$ are fixed, the values $P(0),\dots,P(k-1)$ are fixed, and $P(k)$ equals a fixed integer plus $k!\,c_k$.

__Choices for each value.__ So $P(k)$ may be any number in a fixed residue class modulo $k!$. Since $k!$ divides $120$ for $k\le5$, there are exactly $\frac{120}{k!}$ choices in the range $0\le P(k)<120$. In all
$$120\cdot120\cdot60\cdot20\cdot5\cdot1=\boxed{86{,}400{,}000}.$$`
    },
    "c-dim": {
      kind: "checkpoint",
      q: String.raw`Polynomials of degree at most $11$ are measured at the solutions of $z^4=1$ and of $z^4=16$. How many free coefficients does an invisible polynomial have?`,
      answer: "4",
      solution: String.raw`An invisible polynomial is $\left(x^4-1\right)\left(x^4-16\right)Q(x)$ with $\deg Q\le3$, and $Q$ has $4$ free coefficients. So four further independent measurements would be needed, for example a third circle.`
    },
    "e-own-two": {
      kind: "example",
      title: "Two values too few",
      problem: String.raw`A polynomial $P$ of degree at most $5$ has the values of $x+2$ at $1,i,-1,-i$. How many further values are needed to determine $P$, at points of your choice? Find $P$ if $P(2)=49$ and $P(-2)=-15$.`,
      solution: String.raw`__The unknown part.__ $P(x)=x+2+(u+vx)\left(x^4-1\right)$, with $u$ and $v$ free. One value at a new point $w$ gives one equation $u+vw=\text{const}$, which leaves infinitely many pairs. Two values at different new points $w\ne w'$ determine the linear polynomial $u+vx$. So $\boxed2$ more values are needed, and any two new points will do.

__The two values.__ At $x=2$: $4+15(u+2v)=49$, so $u+2v=3$. At $x=-2$: $0+15(u-2v)=-15$, so $u-2v=-1$. Hence $u=v=1$ and
$$P(x)=x+2+(1+x)\left(x^4-1\right)=\boxed{x^5+x^4+1}.$$

__Check.__ $32+16+1=49$ and $-32+16+1=-15$. At $x=i$ the value is $i+1+1=i+2$, as required.`
    },
    "e-own-fib": {
      kind: "example",
      title: "Eight coefficients from two values",
      problem: String.raw`The coefficients of $P(x)=a_0+a_1x+\dots+a_7x^7$ satisfy $a_{k+2}=a_{k+1}+a_k$ for $0\le k\le5$. If $P(1)=75$ and $P(-1)=-15$, find $a_0$ and $a_1$. Would the two values be enough if the rule were $a_{k+2}=-a_k$?`,
      solution: String.raw`__The family.__ Everything is determined by $s=a_0$ and $t=a_1$. The coefficients are
$$\begin{gathered}s,\ t,\ s+t,\ s+2t,\ 2s+3t,\\3s+5t,\ 5s+8t,\ 8s+13t.\end{gathered}$$
Adding, $P(1)=21s+33t$. With alternating signs, $P(-1)=-3s-9t$.

__Solve.__ $21s+33t=75$ and $-3s-9t=-15$ become $7s+11t=25$ and $s+3t=5$. So $\boxed{s=2,\ t=1}$. The two equations are independent, since $7\cdot3\ne11\cdot1$.

__The other rule.__ Now the coefficients are $s,t,-s,-t,s,t,-s,-t$, and $P(1)=P(-1)=0$ for every $s$ and $t$. In fact $P(x)=(s+tx)\left(1-x^2+x^4-x^6\right)$, and the second factor vanishes at $\pm1$. The two values say nothing at all. Two unknowns and two measurements are not enough of a check: the measurements must be tested on the family.`
    },
    "c-extra": {
      kind: "checkpoint",
      q: String.raw`$P$ has degree at most $5$ and is known at $1,i,-1,-i$. Which extra information determines $P$?`,
      choices: [String.raw`$P$ is an odd polynomial.`, String.raw`$P$ is an even polynomial.`, String.raw`$P$ has degree $5$ and leading coefficient $1$, and $P(2)$ is known.`, String.raw`The sum of the coefficients of $P$ is known.`],
      answer: "C",
      solution: String.raw`(C). The unknown part is $(u+vx)\left(x^4-1\right)$. The leading coefficient fixes $v$, and $P(2)$ then fixes $u$. For (A) the odd part $vx\left(x^4-1\right)$ stays free, and for (B) the even part $u\left(x^4-1\right)$. The tempting (D) is the value $P(1)$, which was already known.`
    },
    "e-aime22": {
      kind: "example",
      slug: "2022-aime-ii-8",
      solution: String.raw`__When two integers give the same reading.__ Each of the three floors never decreases as $n$ grows. So if $n$ shares its reading with some other integer, it shares it with every integer in between, in particular with $n-1$ or $n+1$. It is enough to look at the neighbors.

__When the reading changes.__ The reading of $n$ differs from that of $n-1$ exactly when $n$ is a multiple of $4$, $5$ or $6$. So $n$ is determined exactly when both $n$ and $n+1$ are multiples of at least one of $4,5,6$.

__One block of $60$.__ The pattern repeats modulo $60$. The multiples up to $60$ are $4,5,6,8,10,12,15,16,18,20,24,25,28,30$ and their reflections $60-n$, with $60$. The consecutive pairs start at
$$4,\ 5,\ 15,\ 24,\ 35,\ 44,\ 54,\ 55.$$
That is $8$ values of $n$ in each block of $60$. None of them is $0$ or $59$ modulo $60$, so the ends of the blocks cause no trouble. The numbers $1,2,3$ share the reading $0,0,0$ and are not determined. Up to $600$ there are $8\cdot10=\boxed{80}$.`
    },
    "p-aime10": {
      kind: "practice",
      slug: "2010-aime-i-6",
      answer: "406",
      solution: String.raw`The bounds are $(x-1)^2+1$ and $2(x-1)^2+1$. At $x=1$ both equal $1$, so $P(1)=1$, and $P(x)-1$ is a quadratic that is nonnegative with a zero at $1$. So $P(x)=c(x-1)^2+1$. From $P(11)=100c+1=181$, $c=\frac95$, which lies between $1$ and $2$ as it must. Then $P(16)=225\cdot\frac95+1=\boxed{406}$.`
    },
    "p-aime17": {
      kind: "practice",
      slug: "2017-aime-ii-5",
      answer: "791",
      solution: String.raw`__Complementary pairs.__ The six sums form three pairs with the same total $T$, the sum of all four numbers. No two disjoint pairs among $189,234,287,320$ have equal totals ($509$ and $521$, $476$ and $554$, $423$ and $607$), so $x$ and $y$ are not complementary to each other. Hence exactly one complementary pair lies among the four known sums, which add to $1{,}030$. The other two known sums add to $1{,}030-T$, and each of them is completed to $T$ by $x$ or $y$. So $x+y=2T-(1{,}030-T)=3T-1{,}030$.

__Maximize.__ The largest possible $T$ is $287+320=607$, giving $x+y=1{,}821-1{,}030=\boxed{791}$.

__It occurs.__ Then $x=607-189=418$ and $y=607-234=373$. The numbers $51.5,\ 137.5,\ 182.5,\ 235.5$ have the six sums $189,234,287,320,373,418$.`
    },
    "p-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-algebra-8",
      answer: "-4/3",
      solution: String.raw`Let $F=x^3-2x+1$ and $G=2x^3-5x^2+4$. The condition says that $P(x)$ always lies between $F(x)$ and $G(x)$, so $P=F=G$ wherever $F=G$.

__Three forced values.__ $G-F=x^3-5x^2+2x+3$ takes the values $-5,3,1,-5,13$ at $-1,0,1,2,5$. So it has three different real roots, and $P-F$ vanishes at all three. As its degree is at most $3$, $P-F=\lambda(G-F)$ for a constant $\lambda$.

__One more value.__ At $x=0$: $3-1=\lambda(4-1)$, so $\lambda=\frac23$, which lies between $0$ and $1$, so the condition holds. At $x=-1$: $F=2$ and $G=-3$, and $P(-1)=2+\frac23(-5)=\boxed{-\dfrac43}$.`
    },
    "p-aime15": {
      kind: "practice",
      slug: "2015-aime-i-10",
      answer: "72",
      hints: [String.raw`How many times can a cubic take the value $12$? What do $f-12$ and $f+12$ have in common?`],
      solution: String.raw`__Three and three.__ A cubic takes each of the values $12$ and $-12$ at most three times, so it takes each exactly three times on $\{1,2,3,5,6,7\}$ ({{ref:fig:levels}}).

__Which three.__ $f-12$ and $f+12$ differ only in the constant term, so their roots have equal sums and equal sums of squares. The six points add to $24$, so each triple adds to $12$. The only split is $\{1,5,6\}$ and $\{2,3,7\}$. The sums of squares are both $62$, as required.

__The cubic.__ Replacing $f$ by $-f$ if necessary,
$$\begin{aligned}f(x)&=12+c(x-1)(x-5)(x-6)\\&=-12+c(x-2)(x-3)(x-7).\end{aligned}$$
The constant terms give $12-30c=-12-42c$, so $c=-2$ and $f(0)=12+60=72$. In either case $|f(0)|=\boxed{72}$.

{{fig:levels}}`
    },
    "p-aime09": {
      kind: "practice",
      slug: "2009-aime-i-14",
      answer: "905",
      hints: [String.raw`How many unknown counts are there, and how many equations? What do two solutions differ by?`],
      solution: String.raw`__Unknowns.__ Let $n_j$ be the number of terms equal to $j$. Then
$$\begin{aligned}n_1+n_2+n_3+n_4&=350,\\n_1+2n_2+3n_3+4n_4&=513,\\n_1+16n_2+81n_3+256n_4&=4745.\end{aligned}$$
Three equations leave one free number, and $S_2$ depends on it.

__Reduce.__ Subtracting the first equation from the others gives $n_2+2n_3+3n_4=163$ and $15n_2+80n_3+255n_4=4395$, or $3n_2+16n_3+51n_4=879$. Eliminating $n_2$, $10n_3+42n_4=390$, so
$$5n_3+21n_4=195.$$
Hence $5\mid n_4$, and $n_4\le9$. So $n_4=0$ with $n_3=39$, $n_2=85$, $n_1=226$, or $n_4=5$ with $n_3=18$, $n_2=112$, $n_1=215$.

__Compare.__ $S_2=350+3n_2+8n_3+15n_4$ is $350+255+312=917$ in the first case and $350+336+144+75=905$ in the second. The minimum is $\boxed{905}$.`
    },
    "e-own-pole": {
      kind: "example",
      title: "The product is right",
      problem: String.raw`A student is asked for the product of all solutions of
$$\frac{x^2+5}{x-1}-\frac6{x-1}=x^2-5.$$
The student multiplies by $x-1$, obtains $x^3-2x^2-5x+6=0$, and answers $-6$ by Vieta's formulas. The answer is correct. Is the solution? What would the same method give for the sum?`,
      solution: String.raw`__What happened.__ The cubic is $(x-1)(x-3)(x+2)$, so its roots are $1,3,-2$. But $x=1$ makes the denominators $0$, so the equation has only the solutions $3$ and $-2$. The step "multiply by $x-1$" is reversible only for $x\ne1$.

__Why the product survived.__ The extra root is $1$, and multiplying by $1$ changes nothing. This is an accident.

__The sum.__ Vieta's formulas for the cubic give $2$. The correct sum is $3-2=\boxed1$.

__The repair.__ For $x\ne1$ the left side is $\frac{x^2-1}{x-1}=x+1$, so $x^2-x-6=0$ and no extra root appears. Or keep the cubic, and substitute each root back before using the list.`
    },
    "c-lost": {
      kind: "checkpoint",
      q: String.raw`With $t=\tan\frac\theta2$ the equation $\cos\theta+\sin\theta=-1$ becomes $1-t^2+2t=-1-t^2$, so $t=-1$. How many solutions does the original equation have with $0\le\theta<2\pi$?`,
      answer: "2",
      solution: String.raw`$t=-1$ gives $\theta=\frac{3\pi}2$. The substitution misses $\theta=\pi$ (A3.8.3), and $\cos\pi+\sin\pi=-1$, so that is a second solution. The sign that something is missing: the $t^2$ terms canceled, so an expected quadratic had only one root.`
    },
    "c-false": {
      kind: "checkpoint",
      q: String.raw`Let $x,y>0$ with $x+y=1$. To minimize $\left(x+\frac1x\right)\left(y+\frac1y\right)$, a student writes four lines. Which is the first false one?`,
      choices: [String.raw`$x+\frac1x\ge2$`, String.raw`$y+\frac1y\ge2$`, String.raw`The product is always at least $4$.`, String.raw`The minimum of the product is $4$.`],
      answer: "D",
      solution: String.raw`(D). The first two lines are true for all positive numbers, and multiplying them is allowed, so the tempting (C) is true as well. But equality needs $x=1$ and $y=1$, which contradicts $x+y=1$. With $p=xy\le\frac14$ the product is $p+\frac2p-2$, which decreases on this range, so the minimum is $\frac{25}4$, at $x=y=\frac12$.`
    },
    "e-lehigh15": {
      kind: "example",
      slug: "2015-lehigh-math-contest-34",
      solution: String.raw`__Where it makes sense.__ We need $1+2x\ge0$ and $1-\sqrt{1+2x}\ne0$. So $x\ge-\frac12$ and $x\ne0$.

__Simplify.__ Let $r=\sqrt{1+2x}$, so $r\ge0$, $r\ne1$ and $2x=r^2-1$. The left side is
$$\left(\frac{r^2-1}{1-r}\right)^2=(r+1)^2.$$
The inequality becomes $r^2+2r+1<r^2-1+9$, or $r<\frac72$.

__Return to $x$.__ $0\le r<\frac72$ with $r\ne1$ means $-\frac12\le x<\frac12\left(\frac{49}4-1\right)=\frac{45}8$ with $x\ne0$. The solution set is $\boxed{\left[-\frac12,0\right)\cup\left(0,\frac{45}8\right)}$.

After the cancellation the inequality is true at $x=0$ as well. Nothing in the simplified form recalls the excluded point, so it has to be recorded before simplifying.`
    },
    "e-hmmt07": {
      kind: "example",
      slug: "2007-hmmt-february-algebra-6",
      solution: String.raw`__Restate.__ $P(z)=r$ has a nonreal solution exactly when the cubic $P(x)-r$ does not have three real roots, counted with multiplicity.

__The turning levels.__ A horizontal line $y=r$ meets the cubic in a double root where $P(x)-r=(x-u)^2(x-v)$. Comparing coefficients with $x^3+x^2-x+(2-r)$: $2u+v=-1$ and $u^2+2uv=-1$. So $u^2-2u(1+2u)=-1$, or $3u^2+2u-1=0$, and $u=-1$ or $u=\frac13$. The levels are $P(-1)=3$ and $P\left(\frac13\right)=\frac{49}{27}$.

__How many real roots.__ For $r$ strictly between the two levels there are three different real roots ({{ref:fig:cubic}}). For $r$ outside, the line meets the graph once, at a simple root, and the other two roots are not real.

__The endpoints.__ At $r=3$ the roots are $-1,-1,1$, and at $r=\frac{49}{27}$ they are $\frac13,\frac13,-\frac53$. All are real. A double root is still two real roots, so both endpoints are excluded from the answer:
$$\boxed{r<\tfrac{49}{27}\ \text{ or }\ r>3}.$$`
    },
    "p-amc21": {
      kind: "practice",
      slug: "2021-fall-amc-12b-21",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Let $z=\cos x+i\sin x$. The equation is $1+z-z^2+z^3=0$, or $1+z=z^2(1-z)$. Taking absolute values with $|z|=1$, $|1+z|=|1-z|$, so $z$ is equally far from $1$ and $-1$, and $z=\pm i$.

This was a necessary condition only, so substitute back. For $z=i$ the sum is $1+i+1-i=2$, and for $z=-i$ it is also $2$. Neither works. There are $0$ solutions, choice $\boxed{\text{(A)}}$.`
    },
    "p-hmmt13": {
      kind: "practice",
      slug: "2013-hmmt-february-algebra-4",
      answer: "-7",
      solution: String.raw`__Use that they are distinct.__ $x_1$ and $x_2$ are two different roots of $x^2+x-A=0$, so they are its two roots: $x_1+x_2=-1$ and $x_1x_2=-A$.

__The third equation.__ Divide the difference by $x_1-x_2\ne0$:
$$\begin{aligned}&(x_1+x_2)\left(x_1^2+x_2^2\right)+3\left(x_1^2+x_1x_2+x_2^2\right)+5\\&\qquad=-(1+2A)+3(1+A)+5=A+7.\end{aligned}$$
So $A=\boxed{-7}$. The numbers are distinct, because the discriminant $1+4A=-27$ is not $0$.

Without the word "distinct" every $A$ would work, with $x_1=x_2$. The value $A=-\frac14$, where the quadratic has a double root, would need separate attention if the equation had allowed it.`
    },
    "p-aime16": {
      kind: "practice",
      slug: "2016-aime-i-7",
      answer: "103",
      hints: [String.raw`When is $\sqrt{ab+2016}$ itself not real? Which pairs make the expression undefined?`],
      solution: String.raw`The expression needs $ab\ne-100$.

__$ab\ge-2016$.__ Both square roots are real, so the imaginary part must vanish: $a+b=0$. Then $-a^2\ge-2016$, so $|a|\le44$, which is $89$ values. The pairs $(10,-10)$ and $(-10,10)$ have $ab=-100$ and are excluded. This leaves $87$.

__$ab<-2016$.__ Now $\sqrt{ab+2016}=i\sqrt{-ab-2016}$, and the number is real when $-ab-2016=|a+b|$.
- If $a+b\ge0$, then $ab+a+b=-2016$, or $(a+1)(b+1)=-2015=-5\cdot13\cdot31$. One factor is positive and one negative, and $(a+1)+(b+1)\ge2$, so the positive factor has the larger absolute value. There are $4$ ways to split $2015$ into two factors and $2$ orders: $8$ pairs.
- If $a+b<0$, then $(-a,-b)$ satisfies the first case. That gives $8$ more pairs.

In these pairs $a+b\ne0$, since $a^2=2016$ has no integer solution, so $ab<-2016$ as required.

The total is $87+16=\boxed{103}$.`
    },
    "c-start": {
      kind: "checkpoint",
      q: String.raw`Let $r,s,t$ be the roots of $x^3-5x^2+3x+7$, with $r$ the largest. Which quantity cannot be found from symmetric functions of the roots alone, so that the order of the roots matters?`,
      choices: [String.raw`$r^2+s^2+t^2$`, String.raw`$\left(r^2+1\right)\left(s^2+1\right)\left(t^2+1\right)$`, String.raw`$\frac1{r-2}+\frac1{s-2}+\frac1{t-2}$`, String.raw`$r-s$`],
      answer: "D",
      solution: String.raw`(D). Exchanging $r$ and $s$ changes the sign of $r-s$, and exchanging $s$ and $t$ gives another number, so it is not a symmetric function. (A) comes from Vieta's formulas, (B) is the product of the polynomial's values at $i$ and $-i$ up to sign, and (C) is $-\frac{P'(2)}{P(2)}$ or can be found from the polynomial with roots $r-2,s-2,t-2$. The expression in (B) looks the hardest and is a one-line evaluation.`
    },
    "e-own-root": {
      kind: "example",
      title: "A rule applied twice",
      problem: String.raw`Let $S=\{0,1,\dots,11\}$, with addition modulo $12$. For how many functions $f:S\to S$ is $f(f(x))=x+3$ for every $x$? For how many is $f(f(x))=x+2$?`,
      solution: String.raw`__Two starts.__ One could look for $f(x)=x+c$ with $2c=3$, and find that there is none. That does not finish the problem, since $f$ need not be a translation. The other start looks at cycles, and it answers both questions.

__The obstruction.__ $x\mapsto x+3$ is a bijection, so $f$ is one. It consists of three cycles of length $4$. When a permutation is squared, a cycle of odd length stays one cycle, and a cycle of even length $2\ell$ splits into two cycles of length $\ell$ (A3.5.2). So cycles of even length in $f\circ f$ come in pairs. Three is odd, and there are $\boxed0$ functions.

__The other translation.__ $x\mapsto x+2$ has two cycles of length $6$: the even and the odd numbers. They must come from one cycle of length $12$ that alternates between them. Such an $f$ is determined by $f(0)$, which may be any of the $6$ odd numbers: then $f(2k)=f(0)+2k$, and $f$ of an odd number is found from $f(f(x))=x+2$. All of these work, so there are $\boxed6$ functions. Only two of them, $x+1$ and $x+7$, are translations.`
    },
    "e-aime20": {
      kind: "example",
      slug: "2020-aime-i-14",
      solution: String.raw`__Two starts.__ Writing $P(x)=x^2+ux+v$ and expanding $P(P(x))$ gives a quartic with four conditions and no visible structure. Instead, let $P$ have roots $r$ and $s$. Then $P(P(x))=0$ splits into $P(x)=r$ and $P(x)=s$. These are two quadratics with the same first two coefficients as $P$, so in each the solutions add to $r+s$.

__The solutions $3$ and $4$ together.__ If both solve the same quadratic, then $r+s=7$, and $a+b=7$ too. So $(a+b)^2=49$. (This happens: $r+s=7$ and $3\cdot4=rs-r$ give a quadratic for $r$, and its solutions lead to four distinct numbers.)

__The solutions $3$ and $4$ apart.__ Say $P(3)=P(a)=r$ and $P(4)=P(b)=s$. Subtracting,
$$\begin{aligned}s-r&=P(4)-P(3)\\&=(16-9)-(r+s)(4-3)=7-(r+s),\end{aligned}$$
so $s=\frac72$. Now $P(4)=s$ says $(4-r)(4-s)=s$, that is $\frac12(4-r)=\frac72$, so $r=-3$. Then $r+s=\frac12$, and
$$a+b=2(r+s)-7=-6,\qquad(a+b)^2=36.$$
Here $a=-\frac52$ and $b=-\frac72$, and the four solutions are distinct.

__Result.__ $49+36=\boxed{85}$.`
    },
    "p-aime07": {
      kind: "practice",
      slug: "2007-aime-i-8",
      answer: "30",
      solution: String.raw`$P$ has three roots and the two quadratics have four, so they share a root $x$. (If they shared both, $Q_2$ would be $2Q_1$, which is impossible for $k\ne0$, and for $k=0$ the linear terms differ.) At a common root
$$0=Q_2(x)-2Q_1(x)=15x+3k,\qquad x=-\frac k5.$$
Substituting in $Q_1$: $\frac{k^2}{25}-\frac{k(k-29)}5-k=0$. So $k=0$, or $k-5(k-29)-25=0$, which gives $k=30$. For $k=30$ the quadratics are $(x+6)(x-5)$ and $(x+6)(2x+5)$, both factors of a cubic. The largest value is $\boxed{30}$.`
    },
    "p-aime10b": {
      kind: "practice",
      slug: "2010-aime-ii-6",
      answer: "8",
      solution: String.raw`Leading coefficients can be taken to be $1$.

__Two quadratics.__ There is no $x^3$ term, so the factors are $x^2+px+q$ and $x^2-px+r$ with
$$q+r=p^2,\qquad qr=63,\qquad p(r-q)=-n.$$
Since $qr>0$ and $q+r\ge0$, both are positive. The sums for $1\cdot63$, $3\cdot21$, $7\cdot9$ are $64,24,16$. So $p=\pm8$ with $n=8\cdot62$, or $p=\pm4$ with $n=4\cdot2=8$.

__A linear factor.__ An integer root $x$ satisfies $n=x^3+\frac{63}x$, so $x\mid63$, and $x>0$ because $n>0$. The smallest values are $1+63=64$ and $27+21=48$.

The least $n$ is $\boxed8$: $x^4-8x+63=\left(x^2+4x+9\right)\left(x^2-4x+7\right)$.`
    },
    "p-amc05": {
      kind: "practice",
      slug: "2005-amc-12a-24",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__What divisibility means.__ $P(x)$ divides $P(Q(x))$ exactly when $Q(1),Q(2),Q(3)$ are all roots of $P$, that is, all in $\{1,2,3\}$. The quotient has degree $3$ exactly when $P(Q(x))$ has degree $6$, so $Q$ must be a quadratic.

__The degree of $Q$.__ Each of the $27$ choices of three values gives one polynomial $Q$ of degree at most $2$. It has smaller degree when the three values are in arithmetic progression: $(1,1,1)$, $(2,2,2)$, $(3,3,3)$, $(1,2,3)$, $(3,2,1)$. That leaves $27-5=22$, choice $\boxed{\text{(B)}}$.`
    },
    "p-aime14": {
      kind: "practice",
      slug: "2014-aime-ii-5",
      answer: "420",
      solution: String.raw`__The third roots.__ We read the statement as naming two of the three roots of each cubic: $r,s$ are two entries in the list of roots of $p$, and $r+4,s-3$ are two entries in the list for $q$. Neither cubic has an $x^2$ term, so the third roots are $-(r+s)$ and $-(r+s+1)$.

__Equal coefficients of $x$.__ The coefficient is (product of two roots) $-$ (their sum)$^2$:
$$rs-(r+s)^2=(r+4)(s-3)-(r+s+1)^2.$$
This simplifies to $2s=5r+13$.

__The constant terms.__ $b=rs(r+s)$ and $b+240=(r+4)(s-3)(r+s+1)$. Since $(r+4)(s-3)=rs-3r+4s-12=rs+7r+14$, subtracting gives
$$240=rs+7(r+2)(r+s+1).$$
With $s=\frac{5r+13}2$ and $r+s+1=\frac{7r+15}2$ this becomes $54r^2+216r-270=0$, or $(r+5)(r-1)=0$.

__The values.__ $r=1$ gives $s=9$ and $b=90$. $r=-5$ gives $s=-6$ and $b=30\cdot(-11)=-330$. The sum of $|b|$ is $\boxed{420}$.

(If $r+4$ and $s-3$ could be the same simple root of $q$, or $r$ and $s$ the same simple root of $p$, more values of $b$ would appear, such as $390$ from $r=3$, $s=10$. Here $r$ and $s$ are meant as two roots of $p$, and $r+4$ and $s-3$ as two roots of $q$.)`
    },
    "p-aime23": {
      kind: "practice",
      slug: "2023-aime-i-9",
      answer: "738",
      hints: [String.raw`Which polynomial has $2$ as a root for every $a,b,c$? What does its other factor have to look like?`],
      solution: String.raw`__Subtract.__ $p(x)-p(2)=(x-2)q(x)$ with
$$q(x)=x^2+(a+2)x+(2a+b+4).$$
There must be exactly one integer $m\ne2$ with $q(m)=0$. If $m$ is one root, the other root is an integer too, so it is $m$ or $2$.

__Both roots $m$.__ $a+2=-2m$ and $2a+b+4=m^2$, so $a=-2m-2$ and $b=m^2+4m=(m+2)^2-4$. From $|b|\le20$, $(m+2)^2\le24$, so $-6\le m\le2$. Then $|a|\le20$ holds. Without $m=2$ there are $8$ values.

__Roots $m$ and $2$.__ $a+2=-(m+2)$ and $2a+b+4=2m$, so $a=-m-4$ and $b=4m+4$. From $|b|\le20$, $-6\le m\le4$, and then $|a|\le20$ holds. Without $m=2$ there are $10$ values.

Each of the $18$ pairs $(a,b)$ goes with $41$ values of $c$: $18\cdot41=\boxed{738}$.`
    },
    "p-aime01": {
      kind: "practice",
      slug: "2001-aime-ii-14",
      answer: "840",
      hints: [String.raw`Two numbers of modulus $1$ differ by $1$. What are their arguments?`],
      solution: String.raw`__Two unit numbers.__ $z^{28}-z^8=1$ with $|z^{28}|=|z^8|=1$. The points $0,z^8,z^{28}$ then satisfy: $z^{28}$ is $z^8$ moved one unit to the right, and both are on the unit circle. So their imaginary parts are equal and their real parts are $-\frac12$ and $\frac12$. That is, $z^{28}$ has argument $\pm60^\circ$ and $z^8$ has argument $\pm120^\circ$, with the same sign.

__Combine.__ Take the upper sign. $z^{20}=\frac{z^{28}}{z^8}$ has argument $-60^\circ$, and $z^4=\frac{z^{20}}{\left(z^8\right)^2}$ has argument $-60^\circ-240^\circ$, that is $60^\circ$. Conversely, if $z^4$ has argument $60^\circ$, then $z^8$ has $120^\circ$ and $z^{28}$ has $420^\circ$, that is $60^\circ$, so the equation holds. The lower sign gives the conjugates.

__List.__ $4\theta\equiv60^\circ$ gives $15^\circ,105^\circ,195^\circ,285^\circ$, and $4\theta\equiv300^\circ$ gives $75^\circ,165^\circ,255^\circ,345^\circ$. In order, the angles in even places are $75,165,255,345$, with sum $\boxed{840}$.`
    },
    "p-hmmt10": {
      kind: "practice",
      slug: "2010-hmmt-february-algebra-8",
      answer: "714",
      hints: [String.raw`Every permutation comes from one polynomial of degree at most $5$. Which statistic of the values tells whether the degree is less than $5$?`],
      solution: String.raw`__All permutations.__ Six values at six points determine exactly one polynomial of degree at most $5$, so there are $720$ in all. We remove those of degree less than $5$, whose fifth difference is $0$. With $p_k=P(k)$,
$$p_6-5p_5+10p_4-10p_3+5p_2-p_1=0.$$

__Modulo $5$.__ $p_6\equiv p_1$, and among $1,\dots,6$ only $1$ and $6$ are congruent. So $p_6-p_1=\pm5$, and dividing by $5$,
$$(p_5-p_2)-2(p_4-p_3)=\pm1,$$
where $p_2,p_3,p_4,p_5$ are $2,3,4,5$ in some order.

__The sign $+$.__ The difference $p_5-p_2$ is odd.
- If it is $3$, then $(p_2,p_5)=(2,5)$ and $p_4-p_3=1$ works with $(3,4)$: the identity.
- If it is $1$, then $p_4=p_3$, impossible.
- If it is $-1$, then $p_4-p_3=-1$, so the four numbers split into two pairs of neighbors, $\{2,3\}$ and $\{4,5\}$, in $2$ ways.
- If it is $-3$, then $p_4-p_3=-2$, but $3$ and $4$ differ by $1$.

That is $3$ permutations. The sign $-$ gives $3$ more, by replacing every $p$ by $7-p$.

The answer is $720-6=\boxed{714}$.`
    },
    "e-aime24": {
      kind: "example",
      slug: "2024-aime-ii-11",
      solution: String.raw`__Symmetric functions.__ Let $s=a+b+c=300$, $q=ab+bc+ca$ and $p=abc$. The second expression is $sq-3p$, so $300q-3p=6{,}000{,}000$, or
$$p=100q-2{,}000{,}000.$$

__A product.__ The relation between $p$ and $q$ is linear with factor $100$, which suggests shifting every variable by $100$:
$$\begin{aligned}&(a-100)(b-100)(c-100)\\&\qquad=p-100q+100^2\cdot300-100^3\\&\qquad=-2{,}000{,}000+3{,}000{,}000-1{,}000{,}000=0.\end{aligned}$$
So the condition says exactly that at least one of the numbers is $100$.

__Three overlapping families.__ If $a=100$, then $b+c=200$, with $201$ solutions. The same holds for $b=100$ and $c=100$. If two of the numbers are $100$, so is the third, so the three families share exactly one triple, and any two of them share only that one. The count is $3\cdot201-3+1=\boxed{601}$.`
    },
    "c-pos": {
      kind: "checkpoint",
      q: String.raw`In {{ref:e-aime24}}, replace "nonnegative integers" by "integers". How many triples are there?`,
      choices: [String.raw`$601$`, String.raw`$1{,}201$`, String.raw`Infinitely many`, String.raw`None beyond those with a zero`],
      answer: "C",
      solution: String.raw`(C). The factorization did not use signs, so the condition is still that one number is $100$. Then $b+c=200$ has infinitely many integer solutions, such as $(100,200+k,-k)$. Nonnegativity was used only in the count. The tempting (A) assumes that the answer came from the equation alone.`
    },
    "e-aime25": {
      kind: "example",
      slug: "2025-aime-i-12",
      solution: String.raw`__Factor the inequalities.__
$$\begin{gathered}x-yz<y-zx\iff(x-y)(1+z)<0,\\y-zx<z-xy\iff(y-z)(1+x)<0.\end{gathered}$$

__The regions.__ The first inequality holds when $x<y$ and $z>-1$, or when $x>y$ and $z<-1$. The second holds when $y<z$ and $x>-1$, or when $y>z$ and $x<-1$. Combine them on the plane $x+y+z=75$.
- $x<y$, $z>-1$, $y<z$, $x>-1$: that is, $-1<x<y<z$. All three numbers are bounded, since they are greater than $-1$ and add to $75$.
- $x<y$, $z>-1$, $y>z$, $x<-1$: that is, $x<-1<z<y$. Here $x$ can be arbitrarily negative, with $y$ large.
- $x>y$, $z<-1$, $y<z$, $x>-1$: that is, $y<z<-1<x$, also unbounded.
- $x>y$, $z<-1$, $y>z$, $x<-1$: all three numbers are less than $-1$, impossible with sum $75$.

__The finite region.__ It is the triangle bounded by $x=-1$, $x=y$ and $y=z$ ({{ref:fig:plane}}). Two of the three equations and the sum $75$ give each vertex: $A=(25,25,25)$, $B=(-1,38,38)$ and $C=(-1,-1,77)$.

__Area.__ The vectors are $\overrightarrow{BA}=(26,-13,-13)$ and $\overrightarrow{BC}=(0,-39,39)$. Their dot product is $0$, so the angle at $B$ is right. The lengths are $13\sqrt6$ and $39\sqrt2$, and the area is $\frac12\cdot13\sqrt6\cdot39\sqrt2=507\sqrt3$. So $a+b=\boxed{510}$.

{{fig:plane}}`
    },
    "e-hmmt08": {
      kind: "example",
      slug: "2008-hmmt-february-algebra-9",
      solution: String.raw`__One variable.__ $x=0$ is not a root. Divide by $x^2$ and let $t=x+\frac1x$:
$$g(t)=t^2+at-(b+2)=0.$$
A real $x$ exists exactly when some real root $t$ of $g$ has $|t|\ge2$.

__Where the roots are.__ The product of the two roots is $-(b+2)<0$, so one is negative and one positive. Their sum is $-a\le0$, so the negative one has the larger absolute value. The condition is that the negative root is at most $-2$. Since $g$ is negative exactly between its roots, this happens when $g(-2)\le0$:
$$4-2a-b-2\le0,\qquad2a+b\ge2.$$

__The region.__ In the unit square, $2a+b\ge2$ is the triangle with vertices $(1,0)$, $(1,1)$, $\left(\frac12,1\right)$ ({{ref:fig:square}}). Its area is $\frac12\cdot1\cdot\frac12=\boxed{\dfrac14}$.

{{fig:square}}`
    },
    "p-aime98": {
      kind: "practice",
      slug: "1998-aime-3",
      answer: "800",
      solution: String.raw`__Factor.__ For $x\ge0$ the equation is $y^2-400+2x(y+20)=0$, or $(y+20)(y-20+2x)=0$. For $x<0$ it is $y^2-400+2x(y-20)=0$, or $(y-20)(y+20+2x)=0$. So the graph consists of four rays ({{ref:fig:four}}).

__The bounded region.__ On the right, $y=-20$ and $y=20-2x$ meet at $(20,-20)$, and they start on the $y$-axis at $(0,-20)$ and $(0,20)$. On the left, $y=20$ and $y=-20-2x$ meet at $(-20,20)$. The bounded region is a parallelogram with horizontal sides of length $20$ at distance $40$. Its area is $\boxed{800}$.

{{fig:four}}`
    },
    "p-aime18": {
      kind: "practice",
      slug: "2018-aime-ii-6",
      answer: "37",
      solution: String.raw`__Separate the parameter.__ The terms with $a$ are $2a\left(x^3+x^2-2x\right)=2ax(x-1)(x+2)$. The others are
$$\begin{aligned}&x^4-2x^2+3x-2\\&\qquad=(x-1)(x+2)\left(x^2-x+1\right).\end{aligned}$$
So the polynomial is $(x-1)(x+2)\left(x^2+(2a-1)x+1\right)$.

__Real roots.__ We need $(2a-1)^2\ge4$, so $a\ge\frac32$ or $a\le-\frac12$. In $[-20,18]$ only the interval $\left(-\frac12,\frac32\right)$ of length $2$ fails. The probability is $\frac{36}{38}=\frac{18}{19}$, and $m+n=\boxed{37}$.`
    },
    "p-aime91": {
      kind: "practice",
      slug: "1991-aime-15",
      answer: "12",
      solution: String.raw`__A path.__ $\sqrt{(2k-1)^2+a_k^2}$ is the length of a segment that goes $2k-1$ across and $a_k$ up. Placed end to end, the $n$ segments lead from $(0,0)$ to $\left(1+3+\dots+(2n-1),\,17\right)=\left(n^2,17\right)$ ({{ref:fig:path}}). The path is at least as long as the straight segment, and it can be straight, with $a_k=\frac{17(2k-1)}{n^2}>0$. So $S_n=\sqrt{n^4+289}$.

__An integer.__ $\left(S_n-n^2\right)\left(S_n+n^2\right)=289=17^2$. The factors are different, so they are $1$ and $289$, and $2n^2=288$. So $n=\boxed{12}$, with $S_{12}=145$.

{{fig:path}}`
    },
    "p-aime06": {
      kind: "practice",
      slug: "2006-aime-ii-15",
      answer: "9",
      hints: [String.raw`In which figure is $\sqrt{y^2-\frac1{16}}+\sqrt{z^2-\frac1{16}}$ a single length?`],
      solution: String.raw`__One triangle.__ The numbers are positive, since they are sums of square roots and $y^2\ge\frac1{16}$, and so on. Draw a segment of length $\sqrt{y^2-\frac1{16}}$ and continue it by $\sqrt{z^2-\frac1{16}}$, with a perpendicular of length $\frac14$ at the common point. This gives a triangle with sides $x$, $y$, $z$ in which the altitude to $x$ is $\frac14$ ({{ref:fig:alt}}). The second and third equations say in the same way that a triangle with sides $x,y,z$ has altitudes $\frac15$ to $y$ and $\frac16$ to $z$. Triangles with the same sides are congruent, so it is one triangle.

__Its shape.__ Twice the area is $\frac x4=\frac y5=\frac z6=k$, so the sides are $4k,5k,6k$. By Heron's formula twice the area is
$$2\sqrt{\frac{15k}2\cdot\frac{7k}2\cdot\frac{5k}2\cdot\frac{3k}2}=\frac{15\sqrt7}2k^2.$$
Setting this equal to $k$ gives $k=\frac2{15\sqrt7}$, and $x+y+z=15k=\frac2{\sqrt7}$.

__It occurs.__ The equations need the foot of each altitude to lie inside its side, that is, an acute triangle. Since $4^2+5^2>6^2$, it is acute. So $m+n=\boxed9$.

{{fig:alt}}`
    },
    "r-own-weight": {
      kind: "practice",
      problem: String.raw`$P(x)=a_0+a_1x+\dots+a_5x^5$ is known at the three solutions of $z^3=8$. For what number $t$ do these values determine $a_1+ta_4$?`,
      answer: "8",
      solution: String.raw`By the {{ref:polygon}} with $n=3$ and $c=2$, the weights must satisfy $\lambda_4=8\lambda_1$. So $t=\boxed8$. Indeed the class total with weights $2a_1+16a_4$ is what the filter returns.`
    },
    "r-own-clear": {
      kind: "practice",
      problem: String.raw`Find the sum of all solutions of $\dfrac{x^2+3}{x-2}-\dfrac7{x-2}=x^2-10$.`,
      answer: "1",
      solution: String.raw`For $x\ne2$ the left side is $\frac{x^2-4}{x-2}=x+2$, so $x^2-x-12=0$ and $x=4$ or $x=-3$. Neither is $2$. The sum is $\boxed1$. Multiplying by $x-2$ would give a cubic with the extra root $2$.`
    },
    "r-own-shift": {
      kind: "practice",
      problem: String.raw`Find the number of triples $(a,b,c)$ of nonnegative integers with $a+b+c=12$ and $abc=4(ab+bc+ca)-128$.`,
      answer: "25",
      solution: String.raw`Since $(a-4)(b-4)(c-4)=abc-4(ab+bc+ca)+16\cdot12-64$, the second condition says that this product is $0$. So one of the numbers is $4$. If $a=4$, then $b+c=8$ has $9$ solutions, and the same holds for $b$ and $c$. The triple $(4,4,4)$ is in all three families, and it is the only triple in more than one, because two fours force the third. The number is $27-3+1=\boxed{25}$.`
    },
    "r-hmmt04": {
      kind: "practice",
      slug: "2004-hmmt-february-geometry-5",
      answer: "3/4",
      solution: String.raw`__Where $x$ and $y$ have the same sign,__ $|x|+|y|=|x+y|$, so the condition is $|x|+|y|\le\frac12$. In each of these two quadrants it gives a right triangle with legs $\frac12$, of area $\frac18$.

__Where the signs differ,__ $|x|+|y|+|x+y|=2\max(|x|,|y|)$, so the condition is $|x|,|y|\le\frac12$. In each of these two quadrants it gives a square of area $\frac14$.

The total is $2\cdot\frac18+2\cdot\frac14=\boxed{\dfrac34}$ ({{ref:fig:hex}}).

{{fig:hex}}`
    },
    "r-aime18": {
      kind: "practice",
      slug: "2018-aime-i-6",
      answer: "440",
      solution: String.raw`Let $z$ have argument $\theta$. The imaginary part is $0$ when $\sin720\theta=\sin120\theta$. So one of two things happens.
- $720\theta$ and $120\theta$ differ by a multiple of $2\pi$: $600\theta=2\pi k$, which has $600$ solutions with $0\le\theta<2\pi$.
- $720\theta$ and $120\theta$ add to an odd multiple of $\pi$: $840\theta=(2k+1)\pi$, which has $840$ solutions.

__Overlap.__ If both hold, $\theta=\frac{\pi k}{300}$ and $840\theta=\frac{14k}5\pi$. For this to be an integer multiple of $\pi$, $5\mid k$, and then it is an even multiple. So there is no overlap.

$N=1440$, and the remainder is $\boxed{440}$.`
    },
    "r-aime97": {
      kind: "practice",
      slug: "1997-aime-13",
      answer: "66",
      solution: String.raw`__One piece.__ $|u|+|v|=1$ is a square with vertices $(\pm1,0),(0,\pm1)$ and perimeter $4\sqrt2$.

__Undo the absolute values.__ Here $u=\bigl||x|-2\bigr|-1$, which is $0$ for $|x|=1$ and $|x|=3$, that is, for $x=\pm1,\pm3$. Near each of these four numbers, on an interval of radius $1$, $|u|$ is the distance to it. The four intervals together cover $-4\le x\le4$ and meet only at endpoints, and for $|x|>4$, $|u|>1$. The same holds for $y$. So $S$ consists of $16$ such squares, centered at the points $(\pm1,\pm1)$, $(\pm1,\pm3)$, $(\pm3,\pm1)$, $(\pm3,\pm3)$ ({{ref:fig:wire}}). They touch only at corners.

The length is $16\cdot4\sqrt2=64\sqrt2$, and $a+b=\boxed{66}$.

{{fig:wire}}`
    },
    "h-aime07": {
      kind: "practice",
      slug: "2007-aime-ii-14",
      answer: "676",
      hints: [String.raw`If $r$ is a root, which other number must be a root? What does that do to its modulus?`],
      solution: String.raw`$f$ is not constant, since a constant $1$ would give $f(2)+f(3)=2$.

__Leading coefficient and roots.__ If $f$ has degree $n$ and leading coefficient $a$, comparing leading coefficients gives $a\cdot a2^n=a2^n$, so $a=1$. As $f(0)=1$, the roots have product $\pm1$, and none is $0$.

__Moduli.__ If $r$ is a root, then $f\left(2r^3+r\right)=0$, so $r\left(2r^2+1\right)$ is a root too. Suppose some root has $|r|>1$. Then $\left|2r^2+1\right|\ge2|r|^2-1>1$, so the new root has a larger modulus, and repeating this gives infinitely many roots. That is impossible, so every root has $|r|\le1$, and since the product of the moduli is $1$, every $|r|=1$.

__The roots.__ So $\left|2r^2+1\right|=1$ with $\left|2r^2\right|=2$. By the triangle inequality $\left|2r^2+1\right|\ge2-1$, with equality only when $r^2=-1$. The coefficients are real, so $f(x)=\left(x^2+1\right)^m$.

__Determine $m$.__ $5^m+10^m=125$ gives $m=2$. This $f$ satisfies the equation, because $\left(x^2+1\right)\left(4x^4+1\right)=4x^6+4x^4+x^2+1=\left(2x^3+x\right)^2+1$. So $f(5)=26^2=\boxed{676}$.`
    },
    "h-pumac25": {
      kind: "practice",
      slug: "2025-pumac-division-a-algebra-5",
      answer: "1013",
      hints: [String.raw`Which substitution makes the $N$-fold composition easy? How many roots does it give, and in what order do they lie?`, String.raw`The median is the mean of two nearby cosines. How large is it compared with $2^{-2N}$?`],
      solution: String.raw`__All the roots.__ Let $m=2^N$ and $x=\cos\theta$ with $0\le\theta\le\pi$. Then $f(x)=\cos2\theta$, and the equation is $\cos m\theta=\cos\theta$. So $\theta=\frac{2\pi k}{m-1}$ or $\theta=\frac{2\pi k}{m+1}$. In $[0,\pi]$ the first family has $\frac m2$ members and the second $\frac m2+1$. Since $m-1$ and $m+1$ are odd and differ by $2$, they are relatively prime, and the families share only $\theta=0$. That is $m$ different roots, all the polynomial can have.

__Their order.__ Let $\alpha_k=\frac{2\pi k}{m-1}$ and $\beta_k=\frac{2\pi k}{m+1}$. For $1\le k<\frac m2$ we have $\beta_k<\alpha_k<\beta_{k+1}$, because $k(m+1)<(k+1)(m-1)$ means $2k<m-1$. So the angles in order are $0,\beta_1,\alpha_1,\beta_2,\alpha_2,\dots$

__The median.__ For $N\ge2$ the middle two of the $m$ angles, in places $\frac m2$ and $\frac m2+1$, are $\beta_{m/4}$ and $\alpha_{m/4}$. Their mean is $\frac\pi2+\frac\pi{2\left(m^2-1\right)}$ and half their difference is $\frac{\pi m}{2\left(m^2-1\right)}$. So the median, half the sum of the two cosines, has absolute value
$$\sin\frac\pi{2\left(m^2-1\right)}\cdot\cos\frac{\pi m}{2\left(m^2-1\right)}.$$

__Bounds.__ Let $\delta=\frac\pi{2\left(m^2-1\right)}$, and let $m\ge4$. Since $\sin\delta<\delta$, the median is less than $\frac\pi2\cdot\frac{16}{15}\cdot\frac1{m^2}<\frac2{m^2}$. On the other side the graph of sine lies above its chord on $\left[0,\frac\pi2\right]$, so $\sin\delta\ge\frac{2\delta}\pi=\frac1{m^2-1}>\frac1{m^2}$, and the cosine is at least $\cos\frac{2\pi}{15}>\frac12$. So
$$\frac1{2m^2}<|\text{median}|<\frac2{m^2},$$
that is, between $2^{-2N-1}$ and $2^{-2N+1}$.

__The threshold.__ For $N=1{,}013$ the upper bound is $2^{-2025}$, so the condition holds. For $2\le N\le1{,}012$ the lower bound is at least $2^{-2025}$, so it fails. For $N=1$ the roots are $1$ and $-\frac12$, with median $\frac14$. The answer is $\boxed{1{,}013}$.`
    },
    "h-hmmt16": {
      kind: "practice",
      slug: "2016-hmmt-february-algebra-10",
      answer: "52",
      hints: [String.raw`Which figure contains three segments $a,b,c$ from one point at equal angles? What is its area in two ways?`],
      solution: String.raw`__A triangle.__ Draw segments of lengths $a,b,c$ from a point $P$, with angles of $120^\circ$ between them. By the law of cosines their ends form a triangle with sides $3$, $2\sqrt{13}$ and $7$ ({{ref:fig:tripod}}). The angle $A$ at the end of $a$ lies between the sides $3$ and $7$, so
$$\cos A=\frac{9+49-52}{42}=\frac17,\qquad\sin A=\frac{4\sqrt3}7,$$
and the area is $\frac12\cdot21\cdot\frac{4\sqrt3}7=6\sqrt3$. Around $P$ the area is $\frac{\sqrt3}4(ab+bc+ca)$. So $ab+bc+ca=24$.

__The other combination.__ Adding the first and third equations and subtracting the second,
$$2a^2+ab+ca-bc=6.$$

__The numerator.__ Replace $49$ by $c^2+ca+a^2$, $9$ by $a^2+ab+b^2$, and compare with $52a^2=a^2\left(b^2+bc+c^2\right)$:
$$\begin{aligned}&49b^2-33bc+9c^2-52a^2\\&\qquad=bc\left(2bc+ca+ab-a^2-33\right).\end{aligned}$$
From the previous step $a^2=3-\frac12(ab+ca-bc)$. So the last bracket is
$$\tfrac32(ab+bc+ca)-3-33=36-36=0.$$
Therefore $49b^2-33bc+9c^2=52a^2$, and the value is $\boxed{52}$.

__Why it is not an accident.__ $\frac{33}{42}=\frac{11}{14}=\cos\left(120^\circ-A\right)$. The three numbers $\sqrt{52}\,a$, $7b$, $3c$ are the sides of a triangle whose angle opposite the first is $120^\circ-A$, and the identity is its law of cosines.

{{fig:tripod}}`
    },
    "h-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-algebra-and-number-theory-9",
      answer: "970",
      hints: [String.raw`How many solutions does $f(u)=y$ have for each $y$? What must happen at the exact height where that number changes?`],
      solution: String.raw`__The shape of $f$.__ $f$ is odd and monic, so $f(x)=x^3-ax$. If $a\le0$, $f$ is increasing and $g$ is always $1$. So $a>0$. Then $f$ has a local maximum $M$ at $x=-h$ and a local minimum $-M$ at $x=h$, where $h=\sqrt{\frac a3}$ and $M=2h^3$. The equation $f(u)=v$ has $1$, $2$ or $3$ solutions as $|v|>M$, $|v|=M$ or $|v|<M$. The largest place where $f=M$ is $x=2h$, since $x^3-3h^2x-2h^3=(x+h)^2(x-2h)$.

__Large heights.__ $g(y)$ adds the number of solutions of $f(x)=u$ over all $u$ with $f(u)=y$. For $y>M$ there is one such $u$, and $u>2h$. If $2h<M$, some $y>M$ would have $u<M$, and then $g(y)=3$, which is not allowed. So $2h\ge M$.

__The height $M$.__ For $y=M$ the values are $u=2h$ and $u=-h$.
- If $2h>M$, then $u=2h$ gives $1$ solution and $u=-h$ gives $1$, $2$ or $3$. So $g(M)\in\{2,3,4\}$, which is not allowed.
- So $2h=M=2h^3$, and $h=1$, $a=3$.

__Check.__ For $f(x)=x^3-3x$ we have $M=2$ ({{ref:fig:nested}}). If $|y|>2$, $g(y)=1$. If $y=2$, then $u=2$ gives $2$ solutions and $u=-1$ gives $3$: together $5$. If $|y|<2$, all three $u$ lie strictly between $-2$ and $2$, and $g(y)=9$. By symmetry $g(-2)=5$. So the set of values is $\{1,5,9\}$.

There is one such $f$, and $f(10)=1{,}000-30=\boxed{970}$.

{{fig:nested}}`
    },
    "h-hmmt13": {
      kind: "practice",
      slug: "2013-hmmt-february-algebra-8",
      answer: "10±2sqrt(17)",
      hints: [String.raw`Which two symmetric quantities determine all the sums $x^k+y^k$? How are consecutive sums related?`],
      solution: String.raw`Let $s=x+y$, $p=xy$ and $S_k=x^k+y^k$, so $S_{k+1}=sS_k-pS_{k-1}$.

__The first condition.__ $s^2-2p=4s$, so $p=\frac{s^2-4s}2$, with $s\ne0$.

__The second condition.__ $S_2=4s$, so $S_4=S_2^2-2p^2=16s^2-\frac{s^2(s-4)^2}2$, and $S_3=s\left(S_2-p\right)=6s^2-\frac{s^3}2$. Dividing $S_4=2S_3$ by $s^2$,
$$16-\frac{(s-4)^2}2=12-s,\qquad s^2-10s+8=0.$$
So $s=5\pm\sqrt{17}$.

__The target.__ With $S_4=2S_3$,
$$\begin{gathered}S_5=sS_4-pS_3=(2s-p)S_3,\\S_6=sS_5-pS_4=\left(2s^2-sp-2p\right)S_3.\end{gathered}$$
From $s^2=10s-8$ we get $p=3s-4$ and $sp=3s^2-4s=26s-24$. So
$$\begin{aligned}\frac{S_6}{S_5}&=\frac{(20s-16)-(26s-24)-(6s-8)}{2s-(3s-4)}\\&=\frac{16-12s}{4-s}=\frac{12s-16}{s-4}.\end{aligned}$$

__Evaluate.__ For $s=5\pm\sqrt{17}$ this is $\dfrac{44\pm12\sqrt{17}}{1\pm\sqrt{17}}$. Multiplying numerator and denominator by $1\mp\sqrt{17}$ gives $\dfrac{-160\mp32\sqrt{17}}{-16}=\boxed{10\pm2\sqrt{17}}$. Both values occur: $x$ and $y$ are the roots of $t^2-st+p$, and the denominators $s$, $S_3=s^2\left(6-\frac s2\right)$ and $S_5$ are not $0$.`
    }
  },
  review: { title: "Review Problems", items: ["r-own-weight", "r-own-clear", "r-own-shift", "r-hmmt04", "r-aime18", "r-aime97"] },
  challenge: { title: "Challenge Problems", items: ["h-pumac25", "h-aime07", "h-hmmt16", "h-hmmt21", "h-hmmt13"] },
  marks: { hard: ["p-hmmt11", "p-aime15", "p-aime01", "p-aime06", "h-hmmt16"], veryHard: ["p-hmmt10", "h-hmmt21", "h-hmmt13"] }
};
