// New curriculum, Number Theory II, Chapter N2.7: Sums of Squares and Integer Quadratic Forms
// (number-theory-2/N2.7). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.7.md
// (batch plan: curriculum/batches/B22-number-theory-ii-squares-and-diophantine-equations.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_07.py (exhaustive search over representations and solutions); the figures by figures/n2_07.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.7"] = {
  title: "Sums of Squares and Integer Quadratic Forms",
  opening: {
    body: String.raw`{{item:open-sq}}

Three old questions meet in this chapter. Which numbers are differences of two squares? Which are sums of two squares? Which right triangles have whole-number sides? The first has a one-line answer from factoring. The second ended Chapter N2.6 with a puzzle: $2026$ and $21$ pass every small modulus, yet only $2026=45^2+1^2$ is a sum of two squares. Here the reason is found, and it is a statement about primes: a prime $p\equiv3\pmod4$ can divide $a^2+b^2$ only by dividing both $a$ and $b$. With that, and one product identity, the sums of two squares are known exactly and can be counted, which also counts lattice points on circles and integer right triangles with a given side.

The last section turns to equations like $x^2+xy+y^2=28$. When the quadratic part is a sum of squares in disguise, the variables are bounded and a finite search, cut down by congruences, finishes the problem.

### What you need

- Prime factorization and the divisor count (N1.2.2, N1.4.1); factoring $xy=n$ type equations (N1.8).
- Squares modulo $4$ and $8$ (N2.6.1) and the fact that $-1$ is a square modulo an odd prime $p$ exactly when $p\equiv1\pmod4$ (N2.6.3).
- The Pythagorean theorem (G1.4), and the primitive Pythagorean triples found by factoring (N1.8.4), which Section N2.7.4 finds again by a second route.`
  },
  sections: {
    "N2.7.1": {
      body: String.raw`Consecutive squares are $2x+1$ apart: $(x+1)^2-x^2=2x+1$. So between $x^2$ and $(x+1)^2$ there is no square, and a number squeezed strictly between two consecutive squares is not a square. This is the simplest square test, and it combines with the residue tests (N2.6). Most questions in this section, though, are about the factorization
$$x^2-y^2=(x-y)(x+y).$$

The two factors $x-y$ and $x+y$ differ by $2y$, so they have the same parity: both odd, or both even. That one observation decides everything; {{ref:fig:gnomon}} shows the factorization as a cut-and-paste of areas.

:::theorem thm-diff | Differences of two squares | ; difference of two squares
An integer $n$ is a difference of two squares of integers exactly when $n\not\equiv2\pmod4$, that is, when $n$ is odd or a multiple of $4$.

More precisely, for $n\ge1$ the pairs $x>y\ge0$ (or $x\ge y\ge0$) with $x^2-y^2=n$ correspond one to one to the factorizations $n=de$ with $1\le d\le e$ and $d\equiv e\pmod2$, by
$$x=\frac{e+d}{2},\qquad y=\frac{e-d}{2}.$$
:::

__Proof.__ If $x^2-y^2=n$, put $d=x-y$ and $e=x+y$; then $de=n$, $d\le e$, and $d,e$ have the same parity. Conversely, from such $d,e$ the formulas give integers $x\ge y\ge0$ with $x-y=d$ and $x+y=e$. If $n\equiv2\pmod4$, then $d$ and $e$ cannot both be odd (the product would be odd) or both be even (the product would be a multiple of $4$), so there is no representation. If $n$ is odd, $d=1,e=n$ works: $n=\left(\frac{n+1}2\right)^2-\left(\frac{n-1}2\right)^2$. If $n=4m$, $d=2,e=2m$ works: $n=(m+1)^2-(m-1)^2$. $\square$

{{fig:gnomon}}

So the number of representations is a divisor count. For odd $n$ every factor pair works; for $n=4m$ the pairs are $(2d',2e')$ with $d'e'=m$. Zero and negative values only add signs: the pairs with $y=0$ come from $d=e$, that is, from $n$ being a square.

{{item:c-2022}}

{{item:ex-aime97}}

{{item:ex-aime08}}

### Practice

{{item:p-amc07}}

{{item:p-arml10}}

{{item:p-lehigh04}}

{{item:p-hmmt09}}

{{item:p-amc24}}

{{item:p-lehigh12}}`
    },
    "N2.7.2": {
      body: String.raw`Sums of two squares are closed under multiplication, and the identity that shows it is the main construction tool.

:::theorem thm-bf | The two-squares product identity | the Brahmagupta–Fibonacci identity
For all integers $a,b,c,d$,
$$\begin{aligned}\left(a^2+b^2\right)\left(c^2+d^2\right)&=(ac-bd)^2+(ad+bc)^2\\&=(ac+bd)^2+(ad-bc)^2.\end{aligned}$$
:::

__Proof.__ Expand: both right sides equal $a^2c^2+b^2d^2+a^2d^2+b^2c^2$, since the cross terms $\pm2abcd$ cancel. In complex numbers this is $|z|^2|w|^2=|zw|^2$ for $z=a+bi$ and $w=c+di$; the second line uses $\overline w$ in place of $w$. $\square$

For example, $5=1^2+2^2$ and $13=2^2+3^2$ give $65=(2-6)^2+(3+4)^2=4^2+7^2$ and $65=(2+6)^2+(3-4)^2=8^2+1^2$. Two different representations of the factors' product come out, and that is typical.

The obstruction goes the other way. Modulo $4$, sums of two squares miss $3$. Modulo a prime $p\equiv3\pmod4$ they miss nothing, but they can be $0$ only in a trivial way.

:::theorem thm-p3 | Primes 3 mod 4 dividing a sum of two squares | ; prime 3 mod 4 dividing a sum of two squares
Let $p$ be a prime with $p\equiv3\pmod4$. If $p\mid a^2+b^2$, then $p\mid a$ and $p\mid b$.
:::

__Proof.__ Suppose $p\nmid b$. Then $b$ has an inverse $\bar b$ modulo $p$, and $a^2\equiv-b^2$ gives $\left(a\bar b\right)^2\equiv-1\pmod p$. But $-1$ is not a square modulo a prime $p\equiv3\pmod4$ (N2.6.3). So $p\mid b$, and then $p\mid a^2$, so $p\mid a$. $\square$

:::corollary cor-even | Even exponents | ; prime 3 mod 4 in a sum of two squares
If $n=a^2+b^2$ and $p\equiv3\pmod4$ divides $n$, then $p^2\mid n$ and $\frac n{p^2}=\left(\frac ap\right)^2+\left(\frac bp\right)^2$. Repeating, every prime $p\equiv3\pmod4$ divides $n$ to an even power, and divides $a$ and $b$ to half that power.
:::

So $21=3\cdot7$ is not a sum of two squares, and neither is $2024=2^3\cdot11\cdot23$. When the exponent is even the corollary does more than allow a representation: it forces both squares to be multiples of $p$, which shrinks the search.

{{item:c-85}}

{{item:ex-smt21}}

{{item:ex-col13}}

### Practice

{{item:p-col09}}

{{item:p-221}}

{{item:p-amc02}}`
    },
    "N2.7.3": {
      body: String.raw`The identity builds sums of two squares from smaller ones, and {{ref:cor-even}} says which primes can appear. The missing piece is that every prime $p\equiv1\pmod4$ is itself a sum of two squares: $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$, $29=2^2+5^2$, $37=1^2+6^2$, $41=4^2+5^2$.

:::theorem thm-fermat | Fermat's two-squares theorem | Fermat's two-squares theorem
Every prime $p\equiv1\pmod4$ is a sum of two squares of integers.
:::

__Optional proof.__ Since $p\equiv1\pmod4$, there is an $x$ with $x^2\equiv-1\pmod p$ (N2.6.3). Let $k=\left\lfloor\sqrt p\right\rfloor$, so $k<\sqrt p<k+1$ ($p$ is not a square). The $(k+1)^2>p$ numbers $u+xv$ with $0\le u,v\le k$ cannot all be different modulo $p$, so two of them agree: $u_1+xv_1\equiv u_2+xv_2$. Put $a=u_1-u_2$ and $b=v_1-v_2$; they are not both $0$, and $a\equiv-xb$, so $a^2\equiv x^2b^2\equiv-b^2$, that is, $p\mid a^2+b^2$. Also $|a|,|b|\le k<\sqrt p$, so $0<a^2+b^2<2p$. The only multiple of $p$ there is $p$ itself, so $a^2+b^2=p$. $\square$

:::theorem thm-two-sq | Which numbers are sums of two squares | the sum of two squares theorem
A positive integer $n$ is a sum of two squares of integers exactly when every prime $p\equiv3\pmod4$ divides $n$ to an even power.
:::

__Proof.__ Necessity is {{ref:cor-even}}. For sufficiency, write $n$ as a product of the factors $2=1^2+1^2$, primes $p\equiv1\pmod4$ (sums of two squares by {{ref:thm-fermat}}) and squares $q^2=q^2+0^2$ of primes $q\equiv3\pmod4$, and combine them with {{ref:thm-bf}}. $\square$

The same factorization also counts the representations. We state the count; its proof uses unique factorization in the Gaussian integers $a+bi$, which is beyond this book.

:::theorem thm-r2 | Counting representations
Write $n=2^a\,p_1^{e_1}\cdots p_k^{e_k}\,m$, where the $p_i$ are the primes $\equiv1\pmod4$ and $m$ is the part made of primes $\equiv3\pmod4$. If $m$ is a perfect square, the number of ordered pairs of integers $(x,y)$ with $x^2+y^2=n$ is
$$4\,(e_1+1)(e_2+1)\cdots(e_k+1).$$
If $m$ is not a perfect square, there are none.
:::

The $4$ counts the signs and order of one representation: $(x,y)$, $(-y,x)$, $(-x,-y)$, $(y,-x)$. The factors $2$ and $m$ change nothing. Check: $25=5^2$ gives $4\cdot3=12$ points ({{ref:fig:circle25}}), $65=5\cdot13$ gives $4\cdot2\cdot2=16$, and $50=2\cdot5^2$ gives $12$ again.

{{fig:circle25}}

To count the ordered pairs of positive integers, remove the points on the axes ($4$ of them when $n$ is a square, none otherwise) and divide by $4$.

{{item:c-r2}}

{{item:ex-col20}}

{{item:ex-amc17}}

{{item:ex-pumac21}}

### Practice

{{item:p-which}}

{{item:p-bmt19}}

{{item:p-lehigh12b}}`
    },
    "N2.7.4": {
      body: String.raw`Number Theory I found the primitive triples by factoring $c^2-a^2$ (N1.8.4). This section finds them again by a route that also works for other curves. A right triangle with integer sides is a solution of $a^2+b^2=c^2$. Dividing by $c^2$ turns it into a point $\left(\frac ac,\frac bc\right)$ with rational coordinates on the unit circle $x^2+y^2=1$, and rational points are easy to find with one known point and lines.

Take $A=(-1,0)$ and the line through $A$ with slope $t$: $y=t(x+1)$. Substituting, $x^2+t^2(x+1)^2=1$, which factors as $(x+1)\left((1+t^2)x-(1-t^2)\right)=0$. Besides $x=-1$ the line meets the circle at
$$P=\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right).$$
If $t$ is rational, so is $P$; and if $P\ne A$ is rational, so is the slope $t$ of $AP$. So these formulas give every rational point except $A$; {{ref:fig:ratpt}} shows $t=\frac12$.

{{fig:ratpt}}

Writing $t=\frac nm$ in lowest terms gives $P=\left(\frac{m^2-n^2}{m^2+n^2},\frac{2mn}{m^2+n^2}\right)$, and so the triple $\left(m^2-n^2,\,2mn,\,m^2+n^2\right)$. A triple is __primitive__ when $\gcd(a,b,c)=1$.

:::theorem thm-ppt | Primitive Pythagorean triples | ; primitive Pythagorean triples
The primitive triples $a^2+b^2=c^2$ with $a,b,c>0$ and $b$ even are exactly
$$a=m^2-n^2,\qquad b=2mn,\qquad c=m^2+n^2,$$
with $m>n>0$, $\gcd(m,n)=1$ and $m-n$ odd. Every triple is a multiple $k(a,b,c)$ of a primitive one.
:::

__Proof.__ In a primitive triple $a$ and $b$ are not both even, and not both odd, since then $c^2\equiv2\pmod4$. So exactly one leg is even; call it $b$. Then $a$ and $c$ are odd and $b^2=(c-a)(c+a)$, so $\left(\frac b2\right)^2=\frac{c-a}2\cdot\frac{c+a}2$. The two factors are coprime: a common prime divides their sum $c$ and difference $a$. So each is a square, $\frac{c+a}2=m^2$ and $\frac{c-a}2=n^2$, which gives the formulas; $\gcd(m,n)=1$, and $m-n$ is odd because $c=m^2+n^2$ is odd. Conversely, these conditions make $a,c$ odd and any prime dividing $a$ and $c$ divide $2m^2$ and $2n^2$, which is impossible, so the triple is primitive. $\square$

Two consequences connect back to the earlier sections. A leg $a$ with $a^2=c^2-b^2$ is a difference of squares, so all triangles with a given leg come from the factor pairs of $a^2$ ({{ref:thm-diff}}). A hypotenuse $c$ with $c^2=a^2+b^2$ is a sum of two squares, so all triangles with a given hypotenuse come from the representations of $c^2$ ({{ref:thm-r2}}): there is one with integer legs exactly when $c$ has a prime factor $p\equiv1\pmod4$.

{{item:c-ppt}}

{{item:ex-col14}}

{{item:ex-umd02}}

### Practice

{{item:p-utah14}}

{{item:p-lehigh01}}

{{item:p-cayley05}}`
    },
    "N2.7.5": {
      body: String.raw`An equation $ax^2+bxy+cy^2+dx+ey=f$ whose quadratic part is positive for every $(x,y)\ne(0,0)$ has only finitely many integer solutions. The method is to complete squares until the left side is a sum of squares with positive coefficients; then each square is at most the right side, every variable is bounded, and a short list of cases remains. For example,
$$x^2+xy+y^2=28\iff(2x+y)^2+3y^2=112,$$
so $3y^2\le112$ and $|y|\le6$ ({{ref:fig:ellipse28}}).

Congruences then cut the list. In $(2x+y)^2+3y^2=112$, an odd $y$ makes $2x+y$ odd too, so the left side is $\equiv1+3=4\pmod8$, while $112\equiv0\pmod8$. So $y$ is even, and only $y\in\{0,\pm2,\pm4,\pm6\}$ remain. Keep the two kinds of reasoning apart: a congruence can only remove cases, and the answer comes from checking the cases that survive.

{{fig:ellipse28}}

{{item:c-bound}}

{{item:ex-pumac09}}

{{item:ex-fermat15}}

When the quadratic part takes both signs, as in $x^2-2y^2=1$, no bound exists: $(3,2)$, $(17,12)$, $(99,70)$ are the start of an infinite list. Such equations are Pell equations. Chapter N2.8 shows how one solution generates the rest, and Chapter N2.9 finds the first one with continued fractions.

### Practice

{{item:p-pumac14}}

{{item:p-x3y}}

{{item:p-col13b}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A number is a difference of two squares exactly when it is not $\equiv2\pmod4$, and its representations match its factor pairs of equal parity ({{ref:thm-diff}}). Sums of two squares multiply ({{ref:thm-bf}}); a prime $p\equiv3\pmod4$ divides $a^2+b^2$ only by dividing $a$ and $b$ ({{ref:thm-p3}}), so it appears to an even power ({{ref:cor-even}}). Every prime $p\equiv1\pmod4$ is a sum of two squares ({{ref:thm-fermat}}), which gives the full criterion ({{ref:thm-two-sq}}) and the count $4\prod(e_i+1)$ of lattice points on $x^2+y^2=n$ ({{ref:thm-r2}}). Lines through $(-1,0)$ give all rational points on the unit circle, and with them all primitive Pythagorean triples ({{ref:thm-ppt}}). A positive quadratic form bounds its variables; completing squares finds the bound, and congruences cut the cases.

### Signals to look for

- $x^2-y^2$, or two squares a fixed amount apart: factor and match parities.
- "Perfect square" after adding a constant: complete the square, then factor a difference.
- $x^2+y^2=n$: factor $n$; primes $\equiv3\pmod4$ must divide $x$ and $y$; count with $4\prod(e_i+1)$.
- Lattice points on a circle, or integer distances between them: the same count, plus a picture.
- A right triangle with integer sides and one side given: factor pairs for a leg, representations of $c^2$ for the hypotenuse.
- A quadratic equation with positive quadratic part: complete squares, bound, then test the cases.

### Where this goes next

Chapter N2.8 combines these tools with bounding and factoring for harder Diophantine equations, and introduces Pell equations such as $x^2-2y^2=1$, where one solution generates infinitely many. Chapter N2.9 finds the first solution with continued fractions.

### Reference cards

- [[difference-of-squares-rep]] Which numbers are differences of two squares, and in how many ways.
- [[sum-of-two-squares]] Which numbers are sums of two squares.
- [[brahmagupta-fibonacci]] A product of sums of two squares is a sum of two squares.
- [[lattice-points-circle]] The number of lattice points on $x^2+y^2=n$.
- [[pythagorean-triples]] Every primitive Pythagorean triple, from the rational points of the circle.`
  },
  items: {
    "open-sq": {
      kind: "checkpoint",
      q: String.raw`How many of the numbers $1,2,\dots,10$ can be written as $x^2+y^2$ with integers $x$ and $y$? (Zero is allowed.)`,
      answer: "7", prompt: "Enter the number.",
      solution: String.raw`$1=1^2+0^2$, $2=1^2+1^2$, $4=2^2+0^2$, $5=2^2+1^2$, $8=2^2+2^2$, $9=3^2+0^2$ and $10=3^2+1^2$: seven numbers. The others, $3$, $6$ and $7$, are not; $3$ and $7$ are $\equiv3\pmod4$, and $6$ fails by {{ref:thm-two-sq}} because $3$ divides it once.`
    },
    "c-2022": {
      kind: "checkpoint",
      q: String.raw`Exactly one of these numbers is not a difference of two squares of integers. Which?`,
      choices: [String.raw`$2022$`, String.raw`$2023$`, String.raw`$2024$`, String.raw`$2025$`],
      answer: "A",
      solution: String.raw`$2022\equiv2\pmod4$, so it is not one ({{ref:thm-diff}}). The others are: $2023=1{,}012^2-1{,}011^2$, $2024=507^2-505^2$, $2025=45^2-0^2$.`
    },
    "ex-aime97": {
      kind: "example", slug: "1997-aime-1",
      title: "Counting differences of squares",
      solution: String.raw`By {{ref:thm-diff}}, $n$ is a difference of squares of nonnegative integers exactly when $n\not\equiv2\pmod4$. Among $1,\dots,1000$ there are $250$ numbers $\equiv2\pmod4$ ($2,6,\dots,998$), so the answer is $1000-250=750$.`
    },
    "ex-aime08": {
      kind: "example", slug: "2008-aime-i-4",
      title: "Complete the square, then factor",
      solution: String.raw`Complete the square: $x^2+84x+2008=(x+42)^2+244$. So $y^2-(x+42)^2=244$, that is, $(y-x-42)(y+x+42)=244$. The factors have the same parity, so both are even: $244=2\cdot122$ is the only such factorization ($244=4\cdot61$ has an odd factor). With $y+x+42>0$ the smaller factor is $2$: $y-x-42=2$ and $y+x+42=122$, so $y=62$ and $x=18$. Then $x+y=80$.`
    },
    "p-amc07": {
      kind: "practice", slug: "2007-amc-10a-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(m-n)(m+n)=96$ with both factors even and $m-n<m+n$: $2\cdot48$, $4\cdot24$, $6\cdot16$, $8\cdot12$. Each gives a pair: $(25,23)$, $(14,10)$, $(11,5)$, $(10,2)$. That is $4$ pairs, choice (B).`
    },
    "p-arml10": {
      kind: "practice", slug: "2010-arml-individual-1",
      answer: "6", prompt: "Enter the number.",
      solution: String.raw`The numbers that are not differences of two squares are those $\equiv2\pmod4$ ({{ref:thm-diff}}): $2,6,10,14,18,22$. There are $6$.`
    },
    "p-lehigh04": {
      kind: "practice", slug: "2004-lehigh-math-contest-27",
      answer: "672", prompt: "Enter the number.",
      solution: String.raw`$1001=7\cdot11\cdot13$ is odd, so every factor pair $d<e$ works, and $x=\frac{d+e}2$: the pairs $(1,1001)$, $(7,143)$, $(11,91)$, $(13,77)$ give $x=501,75,51,45$ (with $y=500,68,40,32$, all positive). The sum is $672$.`
    },
    "p-hmmt09": {
      kind: "practice", slug: "2009-hmmt-february-algebra-1",
      answer: "47", prompt: "Enter the number.",
      solution: String.raw`$\left(a-b^2\right)\left(a+b^2\right)=2009=7^2\cdot41$. The factor pairs $d<e$ are $(1,2009)$, $(7,287)$ and $(41,49)$, and $b^2=\frac{e-d}2$ is $1004$, $140$ or $4$. Only $4$ is a square, so $b=2$ and $a=\frac{41+49}2=45$. Then $a+b=47$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-10a-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $M+1213=x^2$ and $M+3773=y^2$ with $x,y\ge0$. Then $(y-x)(y+x)=2560$, with both factors even. To make $M$ largest, make $x$ largest, which means making $y-x$ smallest: $y-x=2$, $y+x=1280$, so $x=639$. Then $M=639^2-1213=407108$, with units digit $8$, choice (E).`
    },
    "p-lehigh12": {
      kind: "practice", slug: "2012-lehigh-math-contest-29",
      answer: "45", prompt: "Enter the number.",
      hints: [String.raw`Which factor pairs of $n$ come from a difference of two positive squares? How many divisors does that ask of $n$?`],
      solution: String.raw`Three representations with $y\ge1$ need three factor pairs $d<e$ of equal parity. An odd $n$ then needs at least $6$ divisors, and the smallest odd numbers with $6$ divisors are $45=3^2\cdot5$ and $63$; for $n=4m$ the number $m$ needs $6$ divisors, so $n\ge4\cdot12=48$. Even numbers $\equiv2\pmod4$ have none. So the answer is $45$: $45=23^2-22^2=9^2-6^2=7^2-2^2$.`
    },
    "c-85": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of positive integers $(x,y)$ satisfy $x^2+y^2=85$?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`$85=5\cdot17=\left(1^2+2^2\right)\left(1^2+4^2\right)$, so {{ref:thm-bf}} gives $85=7^2+6^2=9^2+2^2$, and trying $x=1,\dots,9$ finds no others. The ordered pairs are $(2,9)$, $(9,2)$, $(6,7)$, $(7,6)$: $4$ of them.`
    },
    "ex-smt21": {
      kind: "example", slug: "2021-smt-number-theory-5",
      title: "Building representations with the identity",
      solution: String.raw`$15380=10\cdot1538=\left(1^2+3^2\right)\left(13^2+37^2\right)$. The two forms of {{ref:thm-bf}} give
$$\begin{aligned}(13-111)^2+(37+39)^2&=98^2+76^2,\\(13+111)^2+(37-39)^2&=124^2+2^2.\end{aligned}$$
So $n$ can be $2$, $76$, $98$ and $124$, and the problem says there are exactly four. Their sum is $300$.

That four is right agrees with {{ref:thm-r2}}: $15380=2^2\cdot5\cdot769$, with $769\equiv1\pmod4$ prime, so there are $4\cdot2\cdot2=16$ ordered integer pairs, none on an axis, and $16/4=4$ positive values of $n$.`
    },
    "ex-col13": {
      kind: "example", slug: "2013-columbus-state-tournament-48",
      title: "Dividing out the primes 3 mod 4",
      solution: String.raw`The equation is $x^2+y^2=33\cdot2013=3^2\cdot11^2\cdot61$. Both $3$ and $11$ are $\equiv3\pmod4$, so by {{ref:thm-p3}} they divide $x$ and $y$: $x=33u$, $y=33v$ with $u^2+v^2=61$. The only way is $\{u,v\}=\{5,6\}$, so $\{x,y\}=\{165,198\}$ and $x+y=363$, choice (D).

Without the theorem this is a search over $x$ up to $257$; with it, over $u$ up to $7$.`
    },
    "p-col09": {
      kind: "practice", slug: "2009-columbus-state-tournament-36",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2009=7^2\cdot41$, and $7\equiv3\pmod4$, so $x=7u$, $y=7v$ with $u^2+v^2=41=4^2+5^2$ ({{ref:thm-p3}}). The integer solutions are $(u,v)=(\pm4,\pm5),(\pm5,\pm4)$, so there are $8$ pairs $(x,y)$, choice (D).`
    },
    "p-221": {
      kind: "practice",
      problem: String.raw`Use $13=2^2+3^2$ and $17=1^2+4^2$ to write $221=13\cdot17$ as $a^2+b^2$ with $0<a<b$ in two different ways. Enter the sum of all four numbers $a,b$ that appear.`,
      answer: "40", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-bf}}, $(2\cdot1-3\cdot4)^2+(2\cdot4+3\cdot1)^2=10^2+11^2$ and $(2\cdot1+3\cdot4)^2+(2\cdot4-3\cdot1)^2=14^2+5^2$. Both equal $221$. The sum is $10+11+5+14=40$.`
    },
    "p-amc02": {
      kind: "practice", slug: "2002-amc-10b-20",
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Each equation sets an expression in $a$ and $c$ against one in $b$. What is the sum of the squares of the two expressions in $a$ and $c$?`],
      solution: String.raw`The equations say $a+8c=4+7b$ and $8a-c=7-4b$. Square and add; the cross terms cancel exactly as in {{ref:thm-bf}}:
$$(a+8c)^2+(8a-c)^2=65\left(a^2+c^2\right),$$
$$(4+7b)^2+(7-4b)^2=65\left(1+b^2\right).$$
So $a^2+c^2=1+b^2$, and $a^2-b^2+c^2=1$, choice (B).`
    },
    "c-r2": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of integers $(x,y)$ satisfy $x^2+y^2=325$?`,
      answer: "24", prompt: "Enter the number.",
      solution: String.raw`$325=5^2\cdot13$, with both primes $\equiv1\pmod4$, so {{ref:thm-r2}} gives $4\cdot3\cdot2=24$. They come from $325=1^2+18^2=6^2+17^2=10^2+15^2$, each with $8$ signs and orders.`
    },
    "ex-col20": {
      kind: "example", slug: "2020-columbus-state-tournament-44",
      title: "Count first, then construct",
      solution: String.raw`$2020=2^2\cdot5\cdot101$, with $5$ and $101$ both $\equiv1\pmod4$. By {{ref:thm-r2}} there are $4\cdot2\cdot2=16$ ordered integer pairs. $2020$ is not a square, so none is on an axis, and $16/4=4$ are positive ordered pairs. No pair has $x=y$, since $2020/2=1010$ is not a square, so exactly $2$ have $x<y$: choice (B).

To find them, use {{ref:thm-bf}}: $5=1^2+2^2$ and $101=1^2+10^2$ give $505=19^2+12^2=21^2+8^2$, and doubling with $2^2$ gives $2020=24^2+38^2=16^2+42^2$.`
    },
    "ex-amc17": {
      kind: "example", slug: "2017-amc-10a-17",
      title: "Lattice points on a circle",
      solution: String.raw`{{fig:chords25}}

The twelve lattice points on $x^2+y^2=25$ ({{ref:fig:chords25}}) are $(\pm5,0)$, $(0,\pm5)$, $(\pm3,\pm4)$, $(\pm4,\pm3)$ ({{ref:thm-r2}} predicts $12$). The square of a distance between two of them is an integer, and the distance is irrational when that integer is not a square.

The largest irrational distance: the diameter $10$ is rational, and the next longest chords join a point to a near-opposite one. From $(3,4)$ the points $(-4,-3)$ and $(-3,-4)$ give $7^2+7^2=98$ and $6^2+8^2=100$, so $\sqrt{98}=7\sqrt2$ is the largest irrational value. The smallest: neighbors such as $(4,3)$ and $(3,4)$ are $\sqrt2$ apart, and no two points are closer. The ratio is $\frac{7\sqrt2}{\sqrt2}=7$, choice (D).`
    },
    "ex-pumac21": {
      kind: "example", slug: "2021-pumac-division-a-number-theory-3",
      title: "Counting with the formula",
      solution: String.raw`$32045=5\cdot13\cdot17\cdot29$, a product of four different primes, all $\equiv1\pmod4$. By {{ref:thm-r2}} there are $4\cdot2^4=64$ ordered integer pairs. $32045$ is not a square, so no pair has a zero coordinate, and the four quadrants hold equal shares: $64/4=16$ pairs of nonnegative integers.`
    },
    "p-which": {
      kind: "practice",
      problem: String.raw`Exactly one of these numbers is a sum of two squares of integers. Which?`,
      choices: [String.raw`$2023$`, String.raw`$2024$`, String.raw`$2025$`, String.raw`$2027$`],
      answer: "C",
      solution: String.raw`$2023=7\cdot17^2$ has $7$ to the first power, $2024=2^3\cdot11\cdot23$ has $11$ and $23$ to the first power, and $2027$ is a prime $\equiv3\pmod4$. So none of these is a sum of two squares ({{ref:thm-two-sq}}). But $2025=45^2+0^2=27^2+36^2$.`
    },
    "p-lehigh12b": {
      kind: "practice", slug: "2012-lehigh-math-contest-17",
      answer: "12", prompt: "Enter the number.",
      solution: String.raw`Complete the square: $(x+3)^2+y^2=25$. The pairs $(x+3,y)$ are the $12$ lattice points on the circle of radius $5$ ({{ref:fig:circle25}} shows them), so there are $12$ pairs $(x,y)$.`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-algebra-3",
      answer: "72", prompt: "Enter the number.",
      solution: String.raw`Complete the squares: $(a-2)^2+(b-4)^2=50$ ({{ref:fig:p-bmt19}}). By {{ref:thm-r2}}, $50=2\cdot5^2$ has $12$ representations $u^2+v^2$: $(\pm1,\pm7)$, $(\pm7,\pm1)$, $(\pm5,\pm5)$. The points are $(a,b)=(2+u,4+v)$. The $u$ and $v$ values cancel in pairs, so the total of $a+b$ is $12\cdot(2+4)=72$.

{{fig:p-bmt19}}`
    },
    "c-ppt": {
      kind: "checkpoint",
      q: String.raw`The triple $(21,20,29)$ is primitive. Find $m$ and $n$ in {{ref:thm-ppt}} that give it, and enter $m+n$.`,
      answer: "7", prompt: "Enter $m+n$.",
      solution: String.raw`$c=m^2+n^2=29$ and $b=2mn=20$, so $mn=10$ and $m=5$, $n=2$: indeed $m^2-n^2=21$. So $m+n=7$.`
    },
    "ex-col14": {
      kind: "example", slug: "2014-columbus-state-tournament-47",
      title: "A triangle with a given hypotenuse",
      solution: String.raw`$2014=2\cdot19\cdot53$. Writing $2014^2=a^2+b^2$: the prime $19\equiv3\pmod4$ divides $a$ and $b$ ({{ref:thm-p3}}), so $a=19a'$, $b=19b'$ with $a'^2+b'^2=106^2=2^2\cdot53^2$. By {{ref:thm-r2}} this has $4\cdot3=12$ integer solutions, $4$ of them on the axes, so $2$ ordered positive pairs: one triangle. Again $a'$ and $b'$ are even ($106^2\equiv0\pmod4$ forces it), and $53^2=(2^2+7^2)^2=(4-49)^2+(2\cdot2\cdot7)^2=45^2+28^2$. So $(a,b)=38\cdot(45,28)=(1710,1064)$, and $a-b=646$, choice (B).`
    },
    "ex-umd02": {
      kind: "example", slug: "2002-umd-hsmc-part-i-23",
      title: "A triangle with a given leg",
      solution: String.raw`Here $17$ is a leg and $c$ the hypotenuse, so $c^2-a^2=17^2=289$ and $(c-a)(c+a)=289$. The factor pairs are $1\cdot289$, giving $c=145$, $a=144$, and $17\cdot17$, giving $a=0$. So the only triangle has $a=144$, choice (E).

The familiar $8$-$15$-$17$ triangle does not count: there $17$ is the hypotenuse.`
    },
    "p-lehigh01": {
      kind: "practice", slug: "2001-lehigh-math-contest-7",
      answer: "0", prompt: "Enter the number.",
      solution: String.raw`In any Pythagorean triple one leg is even (the proof of {{ref:thm-ppt}}: two odd legs give $c^2\equiv2\pmod4$). The only even prime is $2$, and $2^2+q^2=c^2$ means $(c-q)(c+q)=4$, which has no solution with $q\ge1$ (the factors would have to be $2$ and $2$). So there are $0$ such triangles.`
    },
    "p-utah14": {
      kind: "practice", slug: "2014-utah-state-math-contest-junior-24",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The pattern $(4k)^2+\left(4k^2-1\right)^2=\left(4k^2+1\right)^2$ needs a leg divisible by $4$, and $18$ is not. Factor instead: $(y-x)(y+x)=18^2=324$ with both factors even and $y-x<y+x$ gives $2\cdot162$ or $6\cdot54$, that is, $(x,y)=(80,82)$ or $(24,30)$. Only $(80,82)$ lies in one of the sets, $\{78,\dots,82\}$: choice (E).`
    },
    "p-cayley05": {
      kind: "practice", slug: "2005-cayley-contest-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      hints: [String.raw`With the fractions cleared, which Pythagorean triple is hiding in the equation?`],
      solution: String.raw`Multiplying by $a^2b^2$ gives $a^2+b^2=\left(\frac{ab}c\right)^2$, so $d=\frac{ab}c$ is rational with $d^2$ an integer, hence an integer, and $(a,b,d)$ is a Pythagorean triple with $c=\frac{ab}d$. Write $(a,b,d)=k\left(a_0,b_0,d_0\right)$ with the triple primitive. Then $c=\frac{k\,a_0b_0}{d_0}$, and $\gcd(d_0,a_0b_0)=1$, so $d_0\mid k$. So $a$ is a multiple of $d_0a_0$, a leg times the hypotenuse of a primitive triple, and every such multiple works. With $a\le100$: $(3,4,5)$ gives multiples of $15$ and $20$; $(5,12,13)$ gives $65$; every other product is over $100$. The values are $15,30,45,60,75,90,20,40,80,100,65$ (with $60$ counted once), and their sum is $620$, choice (E).`
    },
    "c-bound": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of integers $(x,y)$ satisfy $x^2+2y^2=18$?`,
      answer: "6", prompt: "Enter the number.",
      solution: String.raw`$2y^2\le18$ gives $|y|\le3$. Then $x^2=18-2y^2$ is $18,16,10,0$ for $|y|=0,1,2,3$; the squares are $16$ and $0$. So the pairs are $(\pm4,\pm1)$ and $(0,\pm3)$: $6$ of them.`
    },
    "ex-pumac09": {
      kind: "example", slug: "2009-pumac-division-b-number-theory-1",
      title: "Complete the square, bound, check",
      solution: String.raw`As in the text, $(2x+y)^2+3y^2=112$, so $|y|\le6$ and $y$ is even. For $y=0$, $112$ is not a square. For $y=\pm2$, $(2x+y)^2=100$; for $y=\pm4$, $(2x+y)^2=64$; for $y=\pm6$, $(2x+y)^2=4$. Each of these gives two values of $2x+y$, and $x$ is an integer each time because $y$ is even. So there are $6\cdot2=12$ pairs, the integer points in {{ref:fig:ellipse28}}.`
    },
    "ex-fermat15": {
      kind: "example", slug: "2015-fermat-contest-23",
      title: "A disguised sum of two squares",
      solution: String.raw`Complete squares: $5x^2-4xy+2x+y^2=(y-2x)^2+(x+1)^2-1$. So with $u=y-2x$ and $v=x+1$, the equation is $u^2+v^2=625=5^4$. Its solutions have $|u|,|v|$ from $\{0,25\}$, $\{7,24\}$, $\{15,20\}$. Now $x=v-1\ge0$ needs $v\ge1$, and $x\le y$ means $u\ge-x$:
- $v=25$, $u=0$: $(24,48)$.
- $v=24$, $u=\pm7$: $(23,53)$, $(23,39)$.
- $v=20$, $u=\pm15$: $(19,53)$, $(19,23)$.
- $v=15$, $u=20$: $(14,48)$; $u=-20<-14$ fails.
- $v=7$, $u=24$: $(6,36)$; $u=-24$ fails.

That is $7$ pairs, choice (E).`
    },
    "p-col13b": {
      kind: "practice", slug: "2013-columbus-state-tournament-35",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$41y^2<2013$ gives $1\le y\le7$. Then $x^2=2013-41y^2$ is $1972,1849,1644,1357,988,537,4$ for $y=1,\dots,7$, and the squares are $1849=43^2$ and $4=2^2$. So the pairs are $(43,2)$ and $(2,7)$, and the larger sum is $45$, choice (D).

A congruence gives a shorter route from the other side: modulo $41$, $x^2\equiv2013=41\cdot49+4\equiv4$, so $x\equiv\pm2\pmod{41}$. With $x\le44$ that leaves $x=2,39,43$, and $39^2=1521$ gives $41y^2=492$, $y^2=12$, which fails.`
    },
    "p-x3y": {
      kind: "practice",
      problem: String.raw`How many ordered pairs of integers $(x,y)$ satisfy $x^2+3y^2=84$?`,
      answer: "12", prompt: "Enter the number.",
      solution: String.raw`$3y^2\le84$ gives $|y|\le5$. Modulo $3$, $x^2\equiv84\equiv0$, so $3\mid x$, and $x\in\{0,\pm3,\pm6,\pm9\}$. Then $3y^2=84-x^2$ is $84,75,48,3$, so $y^2=28,25,16,1$: the squares give $(\pm3,\pm5)$, $(\pm6,\pm4)$, $(\pm9,\pm1)$, which is $12$ pairs.`
    },
    "p-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-number-theory-5",
      answer: "6", prompt: "Enter the number.",
      hints: [String.raw`Once everything is on one side, can the equation be written as a sum of two squares equal to a constant?`],
      solution: String.raw`Expand: $(x-y)^2-4=-(xy-2x-2y+4)$, so $x^2-xy+y^2-2x-2y=0$. Multiply by $4$ and complete squares in $u=x+y$ and $w=x-y$: since $x^2-xy+y^2=\frac{u^2+3w^2}4$,
$$u^2+3w^2-8u=0,\qquad (u-4)^2+3w^2=16.$$
So $|w|\le2$. For $w=0$, $(u-4)^2=16$ and $u=0$ or $8$; for $w=\pm1$, $(u-4)^2=13$, impossible; for $w=\pm2$, $(u-4)^2=4$ and $u=2$ or $6$. In each case $u\equiv w\pmod2$, so $x=\frac{u+w}2$ and $y=\frac{u-w}2$ are integers. The solutions are $(0,0)$, $(4,4)$, $(2,0)$, $(0,2)$, $(4,2)$, $(2,4)$: there are $6$.`
    },
    "r-amc11": {
      kind: "practice", slug: "2011-amc-10a-19",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the populations be $a^2$, $a^2+150=b^2+9$ and $a^2+300=c^2$. Then $(b-a)(b+a)=141=3\cdot47$, so $(a,b)=(70,71)$ or $(22,25)$. For $a=70$, $4900+300=5200$ is not a square; for $a=22$, $484+300=784=28^2$. So the growth is $\frac{300}{484}\approx62\%$, choice (E).`
    },
    "r-aime00": {
      kind: "practice", slug: "2000-aime-ii-2",
      answer: "98", prompt: "Enter the number.",
      solution: String.raw`$(x-y)(x+y)=2000^2=2^8\cdot5^6$ with both factors even (equal parity, even product). Write $x-y=2d$ and $x+y=2e$ with $de=2^6\cdot5^6$. The ordered pairs $(d,e)$ of positive divisors number $7\cdot7=49$, and both may also be negative, so there are $98$ lattice points.`
    },
    "r-arml12": {
      kind: "practice", slug: "2012-arml-individual-4",
      answer: "162", prompt: "Enter the number.",
      solution: String.raw`Complete squares: $(p-1)^2-(q+3)^2=p^2-2p+1-q^2-6q-9=0$. So $p-1=q+3$, that is, $p=q+4$. The largest two-digit primes four apart are $q=79$ and $p=83$, so $p+q=162$.`
    },
    "r-ahsme62": {
      kind: "practice", slug: "1962-ahsme-38",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the populations be $a^2$, $a^2+100=b^2+1$, $a^2+200=c^2$. Then $(b-a)(b+a)=99$, so $(a,b)=(49,50)$, $(15,18)$ or $(1,10)$. Only $a=49$ makes $a^2+200=2{,}601=51^2$ a square. The original population $2{,}401=7^4$ is a multiple of $7$, choice (B).`
    },
    "r-mbmt15": {
      kind: "practice", slug: "2015-mbmt-upper-number-theory-8",
      answer: "196", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-diff}}, odd $n$ has one representation per factor pair, and $n=4m$ one per factor pair of $m$. At least two pairs means at least $3$ divisors, so neither $1$ nor a prime. Odd $n\le400$: $200$ numbers, minus $1$ and the $77$ odd primes, gives $122$. Multiples of $4$: $m\le100$, minus $m=1$ and the $25$ primes, gives $74$. In all, $196$.`
    },
    "r-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-number-theory-7",
      answer: "503", prompt: "Enter the number.",
      solution: String.raw`Let $\frac{x+n}{x-n}=k^2$ with $k$ odd; $k=1$ forces $n=0$, so $k\ge3$. Solving, $x=\frac{n\left(k^2+1\right)}{k^2-1}$. Since $k$ is odd, $8\mid k^2-1$ and $\gcd\left(k^2+1,k^2-1\right)=2$, so $x$ is an integer exactly when $\frac{k^2-1}2\mid n$. For $k=3$ that is $4\mid n$, and every larger $k$ needs a multiple of $4$ as well. So the condition is $4\mid n$, and $503$ values of $n\le2014$ work.`
    },
    "r-lehigh09": {
      kind: "practice", slug: "2009-lehigh-math-contest-31",
      answer: "1", prompt: "Enter the number.",
      solution: String.raw`If two lattice points $(x_1,y_1)\ne(x_2,y_2)$ were the same distance from $\left(\sqrt2,\sqrt3\right)$, expanding would give
$$\begin{aligned}&2\sqrt2\,(x_1-x_2)+2\sqrt3\,(y_1-y_2)\\&\qquad=x_1^2+y_1^2-x_2^2-y_2^2.\end{aligned}$$
The right side is an integer. Since $\sqrt2$, $\sqrt3$ and $\sqrt6$ are irrational, an equation $a\sqrt2+b\sqrt3=c$ with integers forces $a=b=0$ (squaring gives $2ab\sqrt6=c^2-2a^2-3b^2$). So $x_1=x_2$ and $y_1=y_2$. A circle centered there can pass through one lattice point, and no more: the answer is $1$.`
    },
    "r-cmimc18": {
      kind: "practice", slug: "2018-cmimc-number-theory-3",
      answer: "111", prompt: "Enter the number.",
      solution: String.raw`One of $n$ and $n+1$ is odd, so it is $\equiv7\pmod8$. If $n$ is odd, $n+1\equiv0\pmod8$ is in the set only as $4^a(8b+7)$ with $a\ge2$, so $n+1\ge16\cdot7=112$; and $n=111\equiv7$, $n+1=112=16\cdot7$ works. If $n$ is even, then $n\equiv6\pmod8$, which is neither $\equiv7\pmod8$ nor a multiple of $4$. So the answer is $111$.`
    },
    "r-1105": {
      kind: "practice",
      problem: String.raw`Exactly one of these numbers is a sum of two squares of integers. Which?`,
      choices: [String.raw`$1{,}001$`, String.raw`$1{,}105$`, String.raw`$1{,}155$`, String.raw`$2013$`],
      answer: "B",
      solution: String.raw`$1{,}001=7\cdot11\cdot13$, $1{,}155=3\cdot5\cdot7\cdot11$ and $2013=3\cdot11\cdot61$ each have a prime $\equiv3\pmod4$ to the first power. But $1{,}105=5\cdot13\cdot17$ has only primes $\equiv1\pmod4$, so it is a sum of two squares ({{ref:thm-two-sq}}); for example $1{,}105=33^2+4^2$.`
    },
    "r-lat": {
      kind: "practice",
      problem: String.raw`How many lattice points lie on the circle $x^2+y^2=1{,}105$?`,
      answer: "32", prompt: "Enter the number.",
      solution: String.raw`$1{,}105=5\cdot13\cdot17$, so {{ref:thm-r2}} gives $4\cdot2\cdot2\cdot2=32$.`
    },
    "ch-aime94": {
      kind: "practice", slug: "1994-aime-7",
      answer: "72", prompt: "Enter the number.",
      hints: [String.raw`How many lattice points does the circle have? Where can a line meet the circle so that every common point is one of them?`],
      solution: String.raw`The circle $x^2+y^2=50$ has $12$ lattice points ({{ref:thm-r2}}: $50=2\cdot5^2$), namely $(\pm1,\pm7)$, $(\pm7,\pm1)$, $(\pm5,\pm5)$. The line $ax+by=1$ meets the circle in one or two points, and all must be lattice points. So it is a line through two of the $12$ points, or the tangent at one of them. There are $\binom{12}2=66$ lines through two points, but the $6$ through opposite points pass through the origin and cannot have the form $ax+by=1$. Every other such line misses the origin, and so has exactly one equation $ax+by=1$. With the $12$ tangents that makes $66-6+12=72$.`
    },
    "ch-bmt22": {
      kind: "practice", slug: "2022-bmt-discrete-math-10",
      answer: "648", prompt: "Enter the number.",
      hints: [String.raw`For each divisor $d$ of $10!$, how many pairs have $a^2+b^2=d$?`],
      solution: String.raw`$10!=2^8\cdot3^4\cdot5^2\cdot7$. The pairs $(a,b)$ with $a^2+b^2=d$ for a divisor $d=2^i3^j5^k7^l$ number $4(k+1)$ when $j$ is even and $l=0$, and none otherwise ({{ref:thm-r2}}). Summing over $i\in\{0,\dots,8\}$, $j\in\{0,2,4\}$, $k\in\{0,1,2\}$:
$$9\cdot3\cdot4(1+2+3)=648.$$`
    },
    "ch-aime23": {
      kind: "practice", slug: "2023-aime-i-15",
      answer: "349", prompt: "Enter the number.",
      hints: [String.raw`If $X$ and $Y$ are the real and imaginary parts of $z^3$, how do $X^2+Y^2$ and $p$ compare? Which of the three triangle inequalities can fail?`],
      solution: String.raw`Let $z=a+bi$, so $p=a^2+b^2$ (a prime, so $p\equiv1\pmod4$ or $p=2$, and $a,b\ne0$ with $a\ne b$ unless $p=2$). Replacing $z$ by $\pm z$, $\pm iz$ or their conjugates changes the signs of the parts of $z^3$ and can swap them, so we may take $a>b>0$ and only ask for a triangle with sides $p$, $|X|$, $|Y|$, where
$$X=a^3-3ab^2,\qquad Y=3a^2b-b^3.$$
Since $X^2+Y^2=\left|z^3\right|^2=p^3>p^2$, we get $|X|+|Y|>p$, and the condition left is $\bigl||X|-|Y|\bigr|<p$. Now
$$\begin{aligned}X-Y&=(a+b)\left(a^2-4ab+b^2\right),\\X+Y&=(a-b)\left(a^2+4ab+b^2\right).\end{aligned}$$
The second has absolute value more than $p$ (as $a-b\ge1$), so the parts must have the same sign and $|X-Y|<p$:
$$(a+b)\left|(a-2b)^2-3b^2\right|<a^2+b^2.$$
The middle factor is a nonzero integer, and since $a+b>\sqrt{a^2+b^2}$ it must be small; so $\frac{a-2b}b$ is close to $\sqrt3$ and $\frac ab$ close to $2+\sqrt3\approx3.73$. With $p<1000$, $b\le8$. For these $b$ the inequality holds only when $a$ is within $1$ of $3.73b$. Trying those $a$ for $b=1,\dots,8$, the pairs with $a^2+b^2$ prime that pass are $(4,1)$, $(7,2)$, $(15,4)$ and $(18,5)$, giving $p=17,53,241,349$. The largest is $349$: there $X=4482$, $Y=4735$, and $4735-4482=253<349$.`
    },
    "ch-lehigh26": {
      kind: "practice", slug: "2026-lehigh-math-contest-23",
      answer: "5184", prompt: "Enter the number.",
      hints: [String.raw`How is the number of ways related to the number of divisors? Which divisor counts give exactly $13$?`],
      solution: String.raw`By {{ref:thm-diff}}, an odd $n$ has $\left\lceil\frac{\tau(n)}2\right\rceil$ representations (one per factor pair $d\le e$), $n=4m$ has $\left\lceil\frac{\tau(m)}2\right\rceil$, and $n\equiv2\pmod4$ has none. Exactly $13$ means $\tau=25$ or $26$. The smallest odd number with $25$ or $26$ divisors is $3^4\cdot5^4=50{,}625$. The smallest $m$ with $25$ divisors is $2^4\cdot3^4=1{,}296$, and with $26$ it is $2^{12}\cdot3$; so the best multiple of $4$ is $4\cdot1{,}296=5{,}184$, which is the answer.`
    },
    "ch-bmt19": {
      kind: "practice", slug: "2019-bmt-algebra-10",
      answer: "1401", prompt: "Enter the number.",
      hints: [String.raw`Can the left side be written as a sum of squares? Which pairs of variables belong together?`],
      solution: String.raw`The left side is $(x+y)^2+(x+z)^2+2(y-z)^2$. With $u=x+y$ and $v=x+z$, $y-z=u-v$, so the condition is $u^2+v^2+2(u-v)^2<5$, that is, $3u^2-4uv+3v^2<5$. This positive form allows only $(u,v)=(0,0)$, $(\pm1,0)$, $(0,\pm1)$, $(1,1)$, $(-1,-1)$ (each other small pair gives at least $7$). For each, $y=u-x$ and $z=v-x$, and $x$ ranges over the values with $|x|,|u-x|,|v-x|\le100$: $201$ values for $(0,0)$ and $200$ for each of the other six. The total is $201+6\cdot200=1{,}401$.`
    },
    "ch-cmimc16": {
      kind: "practice", slug: "2016-cmimc-number-theory-5",
      answer: "5", prompt: "Enter the number.",
      hints: [String.raw`What does $r^2-q^2$ factor into, and what can the factors be when their product is a power of a prime?`],
      solution: String.raw`$p^n=(r-q)(r+q)$, so $r-q=p^i$ and $r+q=p^j$ with $i<j$, $i+j=n$.

If $q=2$, then $r$ is odd and $p^j-p^i=4$, so $p$ is odd and $i=0$: $r=3$ and $p^n=5$, giving $n=1$.

If $q$ is odd, then $r$ is odd and $r\pm q$ are even, so $p=2$. Then $q=2^{i-1}\left(2^{j-i}-1\right)$ is an odd prime, so $i=1$, and $q=2^{k}-1$, $r=2^{k}+1$ with $k=j-1$. Among $2^k-1$, $2^k$, $2^k+1$ one is a multiple of $3$, so both primes are possible only for $k=2$: $q=3$, $r=5$, $n=1+3=4$.

So $n\in\{1,4\}$, and the sum is $5$.`
    },
    "ch-amc23": {
      kind: "practice", slug: "2023-amc-10a-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      hints: [String.raw`Which of the three right triangles has a known leg, and what limits its other leg?`],
      solution: String.raw`{{fig:rect30}}

In {{ref:fig:rect30}}, triangle $ABP$ is right with legs $30$ and $BP$, and $30^2=(AP-BP)(AP+BP)=900$ with both factors even ({{ref:thm-diff}}): the pairs $2\cdot450$, $6\cdot150$, $10\cdot90$, $18\cdot50$ give $BP=224,72,40,16$. Only $BP=16<28$ fits, with $AP=34$. Likewise triangle $QDA$ has legs $28$ and $DQ<30$, and $28^2=784$ gives $2\cdot392$, $4\cdot196$, $8\cdot98$, $14\cdot56$, that is, $DQ=195,96,45,21$; so $DQ=21$, $AQ=35$. Then $PC=12$, $CQ=9$, and $PQ=15$, an integer as required. The perimeter of $APQ$ is $34+15+35=84$, choice (A).`
    }
  },
  review: { title: "Review Problems", items: ["r-mbmt15", "r-pumac14", "r-amc11", "r-aime00", "r-arml12", "r-ahsme62", "r-lehigh09", "r-cmimc18", "r-1105", "r-lat"] },
  challenge: { title: "Challenge Problems", items: ["ch-amc23", "ch-lehigh26", "ch-cmimc16", "ch-aime94", "ch-bmt19", "ch-bmt22", "ch-aime23"] },
  marks: { hard: ["ch-bmt19", "ch-bmt22"], veryHard: ["ch-aime23"] }
};
