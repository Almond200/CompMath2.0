// Algebra III · curriculum/packets/A3.1.md and tools/curriculum/verify/a3_01.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.1"] = {
  title: "Strategic Substitutions and Hidden Variables",
  opening: {
    body: String.raw`Algebra II gave the tools this chapter starts from: the range of a quadratic (A2.6.2), the polynomial whose roots are a transformation of another's (A2.13.2), and the habit of checking a rational equation against its domain (A2.14.1, A2.14.5). A substitution replaces a complicated expression by one letter, and the equation in that letter is usually easier. What is easy to forget is that the letter has its own range, and that one value of it can come from several original inputs, or from none.

Here is a machine with two dials, drawn in {{ref:fig:dials}}. Each dial takes the number it receives and shows that number plus its reciprocal. The first dial receives a nonzero real number $x$; the second receives the first dial's reading.

{{fig:dials}}

{{item:c-open}}

Now hide the first dial and look only at the second. Which starting numbers make it show $\frac{29}{10}$? The equation $u+\frac1u=\frac{29}{10}$ has two solutions, and each of them, as a reading of the first dial, is again an equation of the same kind with two solutions. Clearing denominators turns the whole question into a polynomial of degree $4$, so four starting numbers is a reasonable guess. Try to decide before reading on.

{{item:c-open2}}

The equation $u+\frac1u=\frac{29}{10}$ has the roots $u=\frac52$ and $u=\frac25$. The first is a reading the first dial can show, from $x=2$ or $x=\frac12$. The second is not: $x+\frac1x=\frac25$ has no real solution, because a number plus its reciprocal is never strictly between $-2$ and $2$. The quartic has four roots, two of them not real. Nothing was wrong with the algebra. The substitution $u=x+\frac1x$ was simply not onto, and the count of inputs depends on which intermediate values actually occur.

This chapter is about that bookkeeping. A new variable can hide several inputs under one name, and a problem may need all of them, only their sum or product, or none of them. The sections build substitutions for reciprocal pairs (Section A3.1.1), conjugate radicals (Section A3.1.2), homogeneous systems (Section A3.1.3), exponentials and logarithms (Section A3.1.4), and paired factors (Section A3.1.6), and Section A3.1.5 asks when the hidden inputs can be ignored altogether.

### What you need

- The values a quadratic takes on an interval (A2.6.2).
- The polynomial whose roots are a transformation of another polynomial's roots (A2.13.2).
- A rational equation is solved on its domain, and every candidate is tested there (A2.14.1, A2.14.5).
- Exponentials take only positive values and are one-to-one (A2.2.6); the rules for logarithms and the change of base (A2.3.3, A2.3.4).`
  },
  sections: {
    "A3.1.1": {
      body: String.raw`### One reciprocal map

Fix a real number $a$ and look at the map $x\mapsto x+\frac ax$ on the nonzero real numbers. A real number $x\ne0$ with $x+\frac ax=u$ is a __preimage__ of $u$. Multiplying by $x$ gives $x^2-ux+a=0$, but before using it we should ask whether clearing the denominator was safe: could the quadratic have the root $0$, which is not an input? Its roots have product $a$, so when $a\ne0$ neither root is $0$, and every real root is an input.

:::theorem lifts | Preimages of a reciprocal map | ; preimage count of $x+\frac ax$
Let $a\ne0$. The equation $x+\frac ax=u$ has two nonzero real solutions, one, or none, according as $u^2-4a$ is positive, zero or negative. When there are two, their product is $a$ and their sum is $u$.
- If $a<0$, every real $u$ has exactly two preimages, one positive and one negative.
- If $a>0$, the values with a preimage are $u\ge2\sqrt a$ and $u\le-2\sqrt a$; the values $u=\pm2\sqrt a$ have one preimage each, $x=\pm\sqrt a$.
:::

__Proof.__ The solutions are the roots of $x^2-ux+a=0$, and none is $0$ because their product is $a\ne0$. The discriminant $u^2-4a$ counts the distinct real roots, and Vieta's formulas give the sum and product. If $a<0$ the discriminant is positive for every $u$, and the product $a<0$ puts the roots on opposite sides of $0$. If $a>0$ the discriminant is nonnegative exactly when $|u|\ge2\sqrt a$, and at $u=\pm2\sqrt a$ the double root is $\frac u2=\pm\sqrt a$. $\square$

The case $a=0$ is different: the map is $x\mapsto x$ on the nonzero reals, every $u\ne0$ has one preimage and $u=0$ has none. The polynomial $x^2-ux=0$ would wrongly offer the root $x=0$ for every $u$, which is why the theorem excludes it.

For $a>0$ the two preimages of $u$ are partners: $x$ and $\frac ax$. They coincide only at $x=\pm\sqrt a$, where the graph turns back; {{ref:fig:recip}} shows the case $a=1$. Every horizontal line above $2\sqrt a$ meets the right branch twice, the line at $2\sqrt a$ touches it, and a line strictly between $-2\sqrt a$ and $2\sqrt a$ misses the graph.

{{fig:recip}}

{{item:c-gap}}

### Two maps in succession

Now compose. Suppose $u=f(x)$ and $t=g(u)$, and we want the number of real $x$ with $g(f(x))=t$. Each input $x$ has exactly one intermediate value $f(x)$, so the inputs are sorted into disjoint groups by their intermediate values. That gives the rule we shall use throughout the chapter.

:::theorem compose | Counting through a composition | ; counting rule for a composition
Let $f$ and $g$ be functions and $t$ a value. The number of inputs $x$ with $g(f(x))=t$ is the sum, over the distinct values $u$ with $g(u)=t$, of the number of preimages of $u$ under $f$.
:::

__Proof.__ The set of solutions is the union of the sets $f^{-1}(u)$ over the distinct $u$ with $g(u)=t$. Two of these sets are disjoint, since an input has only one value of $f$. So the sizes add. $\square$

The theorem does not multiply degrees, and it does not count a value $u$ twice when the outer equation has a double root. Both habits come from clearing denominators: the cleared polynomial counts nonreal roots and repeated roots, and its degree says nothing about how many of the outer roots lie in the range of $f$.

{{item:e-same}}

{{fig:same}}

In {{ref:e-same}} the two outer roots had product $1$, so they could never both be at least $2$, and four inputs never happened. Change only the second dial.

{{item:e-nine}}

{{fig:nine}}

The two breakpoints in {{ref:e-nine}} come from two different events, and a problem can hide either of them. At $t=6$ the two outer roots coincide, so two intermediate values merge into one. At $t=\frac{13}2$ an outer root reaches the edge $u=2$ of the range of the first dial, so its two preimages merge into one. Clearing denominators gives a quartic in $x$, and in both cases it has repeated roots, but for different reasons: at $t=6$ the one remaining value of $u$ counts twice, and so do both roots $x$ that it gives, while at $t=\frac{13}2$ only the root at the edge is repeated.

{{item:c-three}}

### Practice

{{item:p-cmimc18}}

{{item:p-reverse}}

{{item:p-cmimc16}}

{{item:p-lehigh19}}`
    },
    "A3.1.2": {
      body: String.raw`### A difference that cannot happen

Solve $\sqrt{x+7}-\sqrt x=3$. The usual method moves a radical across and squares: $x+7=9+6\sqrt x+x$, so $\sqrt x=-\frac13$, and squaring again would give $x=\frac19$. But $\sqrt{\frac19+7}-\sqrt{\frac19}=\frac83-\frac13=\frac73$, not $3$. The second squaring hid a sign, and in fact the equation has no solution. A shorter argument sees this at once.

{{item:c-conj}}

The two radicals $P=\sqrt{x+h}$ and $Q=\sqrt x$ are linked by $P^2-Q^2=h$, a number that does not depend on $x$. So their difference determines their sum, and the two together determine both radicals.

:::theorem conj | Conjugate radicals | ; conjugate-radical inverse
Let $h>0$. For $x\ge0$ put $P=\sqrt{x+h}$ and $Q=\sqrt x$, so that $P^2-Q^2=h$.
1. If $P-Q=d$, then $d>0$ and $P+Q=\frac hd$, so $P=\frac12\left(\frac hd+d\right)$ and $Q=\frac12\left(\frac hd-d\right)$.
2. The equation $\sqrt{x+h}-\sqrt x=d$ has a solution $x\ge0$ exactly when $0<d\le\sqrt h$, and then it has one: $x=\left(\dfrac{h-d^2}{2d}\right)^2$.
:::

__Proof.__ 1. Since $P>Q\ge0$, $d=P-Q>0$, and $(P-Q)(P+Q)=h$ gives $P+Q=\frac hd$. Adding and subtracting the two equations gives $P$ and $Q$.

2. If $x$ is a solution, part 1 gives $Q=\frac{h-d^2}{2d}$, which must be at least $0$; so $d^2\le h$, and $x=Q^2$ is the stated number. Conversely, if $0<d\le\sqrt h$, put $Q=\frac{h-d^2}{2d}\ge0$ and $x=Q^2$. Then $x+h=Q^2+h=\left(\frac{h+d^2}{2d}\right)^2$, since the two squares differ by $\frac{4hd^2}{4d^2}=h$. So $\sqrt{x+h}=\frac{h+d^2}{2d}$ and the difference of the radicals is $\frac{2d^2}{2d}=d$. $\square$

So the image of $x\mapsto\sqrt{x+h}-\sqrt x$ on $[0,\infty)$ is the interval $\left(0,\sqrt h\right]$: the value $\sqrt h$ occurs at $x=0$, and as $x$ grows the difference falls toward $0$ without reaching it. Squaring twice loses exactly this information. The proof also shows the method to use in a problem: replace two radicals with a fixed difference of squares by their sum and difference.

{{item:c-neg}}

{{item:e-hmmt11}}

The same idea works on a sum. If $S=\sqrt{A+B}+\sqrt{A-B}$, then $S^2=2A+2\sqrt{A^2-B^2}$, and the product of the two conjugates has lost one radical.

{{item:e-hmmt18}}

### Cube roots

For square roots the useful pair was the difference and the sum. For cube roots it is the sum and the product. If $a=\sqrt[3]{p}$ and $b=\sqrt[3]{q}$ are real cube roots with $s=a+b$, then
$$s^3=a^3+b^3+3ab(a+b)=p+q+3\sqrt[3]{pq}\,s.$$
When $p+q$ and $pq$ are rational and $pq$ is a perfect cube, this is a cubic with rational coefficients for $s$, and $s$ is one of its real roots.

{{item:e-lehigh10}}

The cubic in {{ref:e-lehigh10}} had one real root, so it decided $s$. A cubic with three real roots would not, and then the sizes of $a$ and $b$ must choose among them.

### Practice

{{item:p-utah}}

{{item:p-ahsme63}}

{{item:p-ahsme81}}

{{item:p-umd18}}`
    },
    "A3.1.3": {
      body: String.raw`### Direction and scale

An expression such as $x^2-3xy+y^2$ is __homogeneous__ of degree $2$: every term has total degree $2$, so replacing $(x,y)$ by $(\lambda x,\lambda y)$ multiplies it by $\lambda^2$. A homogeneous equation $F(x,y)=0$ therefore says nothing about the size of $(x,y)$, only about its direction. A homogeneous expression set equal to a nonzero constant fixes the size once the direction is known.

{{item:c-ratio}}

The quotient in {{ref:c-ratio}} worked because both left sides had degree $2$, so their ratio depended only on the direction $t=\frac yx$. This is the general mechanism.

:::theorem hom | Direction and scale | ; direction-and-scale reduction
Let $F$ and $G$ be homogeneous polynomials in $x$ and $y$ of degrees $m\le n$, and let $a,b$ be nonzero numbers. Every solution of $F(x,y)=a$, $G(x,y)=b$ with $x\ne0$ has the form $(x,tx)$, where
$$x^mF(1,t)=a\quad\text{and}\quad x^nG(1,t)=b.$$
1. If $m=n$, the direction satisfies the homogeneous equation $bF(1,t)-aG(1,t)=0$, and each admissible $t$ gives $x^m=\frac a{F(1,t)}$.
2. If $n=m+k$ with $k\ge1$, then $x^k=\dfrac{b\,F(1,t)}{a\,G(1,t)}$. For odd $k$ each $t$ gives one real $x$; for even $k$ it gives two, $\pm x$, when the right side is positive, and none otherwise. Substituting into either equation leaves one equation for $t$.

Solutions with $x=0$ are not of this form and must be checked separately.
:::

__Proof.__ For $x\ne0$ put $t=\frac yx$. Each monomial $x^iy^j$ of $F$ with $i+j=m$ equals $x^m t^j$, so $F(x,y)=x^mF(1,t)$, and likewise for $G$. In part 1, $bF(x,y)-aG(x,y)=x^m\left(bF(1,t)-aG(1,t)\right)$ vanishes at a solution, and $x^m\ne0$. In part 2, dividing the second equation by the first (both sides are nonzero) gives $x^k$, and a real $k$th root exists and is unique for odd $k$, while for even $k$ it needs a positive radicand and comes with both signs. $\square$

The theorem separates two decisions. The direction is found from an equation in one variable, and the scale is then recovered with its allowed signs. A solution of the original system also needs the two scales to agree, which is the remaining equation in part 2.

{{item:e-four}}

{{item:c-axis}}

When the degrees differ, part 2 of {{ref:hom}} replaces a search for two numbers by an equation for the direction. The next system is symmetric in $x$ and $y$, so a shorter route exists, and the Example compares the two.

{{item:e-deg}}

Raise the second degree from $3$ to $4$. The difference $k=2$ is now even, and each admissible direction gives a scale with both signs.

{{item:c-even}}

### Practice

{{item:p-aime25}}

{{item:p-hmmt00}}

{{item:p-folium}}`
    },
    "A3.1.4": {
      body: String.raw`### Two quantities on one curve

The numbers $p=2^x$ and $q=2^{-x}$ look like two unknowns, but they always satisfy $pq=1$, so the point $(p,q)$ lies on one branch of a hyperbola. An expression that treats $p$ and $q$ alike is a function of $u=p+q$ alone: for instance $4^x+4^{-x}=p^2+q^2=u^2-2$. So an equation in $4^x$, $2^x$ and their reciprocals may become a quadratic in $u$. But $u$ is a number plus its reciprocal, so {{ref:lifts}} with $a=1$ already tells us which values of $u$ occur and how often.

:::theorem expo | Exponential pairs | ; preimages of $b^x\pm b^{-x}$
Let $b>0$ and $b\ne1$.
1. The equation $b^x+b^{-x}=u$ has two real solutions if $u>2$, one ($x=0$) if $u=2$, and none if $u<2$. The two solutions are $x$ and $-x$.
2. The equation $b^x-b^{-x}=v$ has exactly one real solution for every real $v$.
:::

__Proof.__ The map $x\mapsto b^x$ is a one-to-one correspondence between the real numbers and the positive numbers (A2.2.6). For part 1, the solutions correspond to the positive $p$ with $p+\frac1p=u$. By {{ref:lifts}} there are two such $p$ when $u>2$, namely $p$ and $\frac1p$, which give $x$ and $-x$; one, $p=1$, when $u=2$; and none when $u<2$, since a positive number plus its reciprocal is at least $2$. For part 2, $p-\frac1p=v$ means $p^2-vp-1=0$, whose roots have product $-1$, so exactly one is positive. $\square$

The two parts differ for the same reason as the two cases of {{ref:lifts}}: the product of the two partners is $+1$ in part 1 and $-1$ in part 2. {{ref:fig:expo}} shows the two graphs.

{{fig:expo}}

{{item:e-exp}}

{{item:c-minus}}

### A shifted square

A quadratic that appears both inside a radical and outside it is a disguised variable. Here the lift from the new variable back to $x$ is a quadratic, and whether it has two real solutions depends on the vertex.

{{item:e-aime83}}

The same move applies to logarithms whose arguments differ by known factors. If $a=\log_23$, then $\log_26=a+1$ and $\log_212=a+2$, and an expression in several logarithms is a polynomial in one.

### Practice

{{item:p-aime86}}

{{item:p-lift}}

{{item:p-hmmt14}}

{{item:p-umd08}}

{{item:p-hmmt20}}`
    },
    "A3.1.5": {
      body: String.raw`### When the inputs can be forgotten

A substitution sorts the inputs by their intermediate values. Sometimes the question asks for something that the intermediate value already determines, and then the inputs never need to be found. Sometimes it asks for something that is the same for all the inputs above one intermediate value, such as their sum, and then each intermediate value contributes a number we can read off without solving. And sometimes it asks for something, such as how many inputs are positive, that splits the inputs above one value, and then a little more work is needed.

{{item:c-econ}}

The sum in {{ref:c-econ}} came from Vieta's formulas applied to $x^2+x-u=0$, one intermediate value at a time, and from the observation that only $u=2$ has real lifts. Neither step extracted a root.

{{item:c-stat}}

{{item:e-amc05}}

In {{ref:e-amc05}} the answer was a symmetric function of $x$ and $y$, so it was a function of the two quantities the equations controlled. The next Example has three unknowns and three equations, and the variable that makes it simple is not any of them.

{{item:e-aime10}}

### Sums and signs

Asking for the number of positive solutions instead of their sum changes what each intermediate value must supply. The sum of the two lifts of $u$ is enough for the sum; for the signs we also need their product.

### Practice

{{item:p-sum}}

{{item:p-pos}}

{{item:p-bmt15}}`
    },
    "A3.1.6": {
      body: String.raw`### Pairing four factors

A product of four linear factors is a quartic, but it can sometimes be written as a quadratic in a quadratic. The product $(x+1)(x+4)=x^2+5x+4$ and the product $(x+2)(x+3)=x^2+5x+6$ differ by the constant $2$, because the two pairs have the same sum of shifts, $1+4=2+3$. With $v=x^2+5x+4$ the product of all four factors is $v(v+2)$.

:::theorem pair | Pairing shifted factors | ; midpoint criterion for four factors
Let $a,b,c,d$ be numbers with $a+d=b+c$, and let $m=\frac{a+d}2$ be the common midpoint of the two pairs. Then with $y=x+m$,
$$\begin{gathered}(x+a)(x+b)(x+c)(x+d)\\=\left(y^2-p^2\right)\left(y^2-q^2\right),\\p=\frac{d-a}2,\quad q=\frac{c-b}2.\end{gathered}$$
Equivalently, with $v=(x+a)(x+d)$ the product is $v\,(v+bc-ad)$. If no two of the shifts have the same sum as the other two, no pairing of the factors gives two quadratics that differ by a constant.
:::

__Proof.__ Since $x+a=y-p$ and $x+d=y+p$, their product is $y^2-p^2$, and likewise $(x+b)(x+c)=y^2-q^2$. The difference of the two quadratics is $p^2-q^2=bc-ad$. For the last statement, two monic quadratics $(x+a)(x+d)$ and $(x+b)(x+c)$ differ by a constant exactly when their $x$ coefficients agree, that is when $a+d=b+c$. $\square$

The midpoint $-m$ is the center of symmetry of the four roots $-a,-b,-c,-d$, and $y$ measures distance from it. The quartic then depends only on $y^2$, which is the second substitution of the chapter hiding inside the first: a value of $y^2$ lifts to two values of $x$, symmetric about $-m$, or to one.

{{item:e-amc19}}

{{item:e-lehigh09}}

{{item:e-smt25}}

{{item:c-perturb}}

### When integers are required

A pairing gives real solutions easily, because every value of $v$ above the minimum of the quadratic lifts to real $x$. An integer problem asks for more: the lift must be an integer, so a discriminant must be a perfect square. Counting the real reconstructions would overcount.

### Practice

{{item:p-lehigh18}}

{{item:p-cmimc16b}}

{{item:p-arml12}}

{{item:p-square}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Counting through a substitution.__ The inputs of $g(f(x))=t$ are counted by summing, over the distinct intermediate values that solve the outer equation, their numbers of preimages ({{ref:compose}}). For $x+\frac ax$ the count is read from $u^2-4a$ ({{ref:lifts}}); a breakpoint occurs where two outer roots coincide or where an outer root reaches the edge of the range.
- __Conjugates.__ Two radicals with a fixed difference of squares are recovered from their difference; the image of $\sqrt{x+h}-\sqrt x$ is $\left(0,\sqrt h\right]$ ({{ref:conj}}). For cube roots the sum and product give a cubic.
- __Homogeneity.__ A homogeneous system splits into a direction, found from an equation in $t=\frac yx$, and a scale, whose signs depend on the parity of the difference of the degrees; the axis $x=0$ is checked separately ({{ref:hom}}).
- __Linearizing.__ Two quantities tied by a fixed relation, such as $2^x$ and $2^{-x}$, are one variable on a curve, with its own range ({{ref:expo}}).
- __Economy.__ When the requested quantity is the same for all inputs above one intermediate value, it is computed from the intermediate values alone; a count of positive inputs also needs the product of the lifts.
- __Pairing.__ Four shifted factors with a common midpoint become a quadratic in a quadratic ({{ref:pair}}); integer solutions need a square discriminant as well.

### Signals to look for

Look for an expression that appears more than once, or two quantities with a fixed relation (a product, a difference of squares, a common block). Before solving in the new variable, find its range. After solving, decide what the question needs: every input, a statistic of the inputs above each value, or nothing more.

### Where this goes next

Chapter A3.2 applies the same questions to systems: a symmetric system is solved in its sum and product, and the decision there is which combination to eliminate and how to recover the ordered solutions, including those on an exceptional line such as $x=y$. Chapter A3.8 counts the inputs of a trigonometric substitution on a given interval in the same way.

### Reference cards

- [[substitute-repeated-block]] Replacing a repeated expression by one letter.
- [[reciprocal-power-sums]] Power sums of a number and its reciprocal.
- [[rationalizing]] Multiplying by a conjugate.
- [[denesting-radicals]] Writing a nested radical as a sum of simpler ones.
- [[normalization]] Fixing the scale of a homogeneous expression.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`The first dial receives $x=2$. What does the second dial show?`,
      answer: "29/10",
      solution: String.raw`The first dial shows $2+\frac12=\frac52$, and the second shows $\frac52+\frac25=\frac{29}{10}$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`How many nonzero real numbers $x$ make the second dial show $\frac{29}{10}$?`,
      answer: "2",
      solution: String.raw`The second dial shows $\frac{29}{10}$ exactly when its input is $\frac52$ or $\frac25$. The first dial shows $\frac52$ for $x=2$ and $x=\frac12$, and it never shows $\frac25$, since $x^2-\frac25x+1=0$ has negative discriminant. So there are $2$ starting numbers, not $4$.`
    },
    "c-gap": {
      kind: "checkpoint",
      q: String.raw`Let $a>0$. Which outputs of the map $x\mapsto x+\frac ax$ have exactly one preimage?`,
      choices: [String.raw`Only $u=0$.`, String.raw`$u=2\sqrt a$ and $u=-2\sqrt a$.`, String.raw`Only $u=\sqrt a$.`, String.raw`Every output, because the map is one-to-one on the positive numbers.`],
      answer: "B",
      solution: String.raw`One preimage means a zero discriminant, $u^2=4a$, so $u=\pm2\sqrt a$, reached at $x=\pm\sqrt a$. Choice (D) is the tempting one: on the positive numbers the map is not one-to-one, because $x$ and $\frac ax$ give the same output; it falls until $x=\sqrt a$ and then rises. The output $0$ has no preimage at all when $a>0$.`
    },
    "e-same": {
      kind: "example",
      title: "Two identical dials",
      problem: String.raw`Let $f(x)=x+\frac1x$. For each real number $t$, how many nonzero real numbers $x$ satisfy $f(f(x))=t$?`,
      solution: String.raw`__The outer equation.__ By {{ref:compose}} we first find the intermediate values: $u+\frac1u=t$. Since $f(-x)=-f(x)$, the count for $-t$ equals the count for $t$, so take $t\ge0$. For $0\le t<2$ there is no real $u$, and the count is $0$. For $t\ge2$ the two roots are
$$u_\pm=\frac{t\pm\sqrt{t^2-4}}2,$$
both positive, with $u_+u_-=1$.

__Which intermediate values occur.__ By {{ref:lifts}} with $a=1$, a positive $u$ has preimages only if $u\ge2$, two if $u>2$ and one if $u=2$. The smaller root satisfies $u_-\le1$, so it never occurs. The larger root $u_+$ is at least $2$ exactly when $t=u_++\frac1{u_+}\ge2+\frac12=\frac52$, because $u+\frac1u$ increases for $u\ge1$ (if $1\le u<w$ then $w+\frac1w-u-\frac1u=(w-u)\left(1-\frac1{uw}\right)>0$).

__The count.__ For $|t|<\frac52$ there is no input; for $|t|=\frac52$ there is one ($x=\pm1$); for $|t|>\frac52$ there are two. {{ref:fig:same}} plots the two outer roots against $t$: only the upper curve ever rises above the line $u=2$. The opening value $t=\frac{29}{10}$ lies beyond $\frac52$, so it had two inputs.`
    },
    "e-nine": {
      kind: "example",
      title: "A second dial with a different constant",
      problem: String.raw`Keep $f(x)=x+\frac1x$ and let $g(u)=u+\frac9u$. For each $t>0$, how many nonzero real numbers $x$ satisfy $g(f(x))=t$?`,
      solution: String.raw`__The intermediate values.__ The outer equation $u^2-tu+9=0$ has real roots exactly when $t\ge6$ (for $t>0$). Its roots $u_1\le u_2$ are positive with $u_1u_2=9$, so $u_1\le3\le u_2$. As $t$ grows from $6$, the larger root $u_2=\frac{t+\sqrt{t^2-36}}2$ grows, so $u_1=\frac9{u_2}$ falls from $3$.

__Their preimages.__ A positive intermediate value has two preimages if it exceeds $2$, one if it equals $2$ and none below. The larger root is at least $3$, so it always contributes two. The smaller root contributes two while $u_1>2$, one when $u_1=2$, that is at $t=2+\frac92=\frac{13}2$, and none after.

__The count.__ Adding over the distinct intermediate values ({{ref:compose}}):
- $0<t<6$: no input;
- $t=6$: one intermediate value, $u=3$, so $2$ inputs;
- $6<t<\frac{13}2$: two intermediate values above $2$, so $4$ inputs;
- $t=\frac{13}2$: $u=2$ gives $x=1$ and $u=\frac92$ gives two, so $3$ inputs;
- $t>\frac{13}2$: only $u_2$ occurs, so $2$ inputs.

{{ref:fig:nine}} shows both roots against $t$ and the line $u=2$. The count jumps where the curves meet each other and where the lower curve crosses the line.`
    },
    "c-three": {
      kind: "checkpoint",
      q: String.raw`At $t=\frac{13}2$ the equation of {{ref:e-nine}}, cleared of denominators, is a polynomial equation of degree $4$ in $x$. Why does it have only three distinct real solutions?`,
      choices: [String.raw`One of its four roots is not real.`, String.raw`The intermediate value $u=2$ is at the edge of the range of $f$, so $x=1$ is a double root.`, String.raw`One of its roots is $x=0$, which is not allowed.`, String.raw`Two different intermediate values give the same $x$.`],
      answer: "B",
      solution: String.raw`The value $u=2$ has the single preimage $x=1$, where $x$ and $\frac1x$ coincide, so the quartic has a double root there and four real roots counted with multiplicity. Choice (D) is impossible by {{ref:compose}}: an input has only one intermediate value. Choice (C) fails because the quartic's constant term is $1$, and (A) would leave three roots counted with multiplicity, not four.`
    },
    "p-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-algebra-3",
      answer: "3-sqrt(3)",
      solution: String.raw`__The intermediate values.__ $P(u)=0$ at $u=-2\pm\sqrt3$. The equation $P(x)=u$ is $x^2+4x+1-u=0$, with discriminant $4(3+u)$.

__Which ones lift.__ For $u=-2+\sqrt3$, $3+u=1+\sqrt3>0$, so there are two real roots, with product $1-u=3-\sqrt3$. For $u=-2-\sqrt3$, $3+u=1-\sqrt3<0$, so there are none. The product of the real solutions is $\boxed{3-\sqrt3}$.

Vieta's formulas on the quartic $P(P(x))$ would give $(1-u_1)(1-u_2)=6$, the product of all four roots, two of which are not real.`
    },
    "p-reverse": {
      kind: "practice",
      title: "When four inputs first appear",
      answer: "5",
      problem: String.raw`Let $f(x)=x+\frac1x$ and $g(u)=u+\frac ku$, where $k>0$. Find the least integer $k$ for which some real $t$ has exactly four nonzero real numbers $x$ with $g(f(x))=t$.`,
      solution: String.raw`__What four inputs need.__ By {{ref:compose}} four inputs need two distinct intermediate values with two preimages each, that is two distinct values above $2$ (or below $-2$; by symmetry take $t>0$). The outer roots $u_1<u_2$ are positive with $u_1u_2=k$, so $u_1<\sqrt k$. If both exceed $2$, then $2<u_1<\sqrt k$ and $k>4$.

__$k=5$ works.__ The numbers $\frac{20}9$ and $\frac94$ have product $5$, so both are roots of $g(u)=t$ for $t=\frac{20}9+\frac94=\frac{161}{36}$, and both exceed $2$. That $t$ has four inputs. The answer is $\boxed{5}$.

For $k=4$ the roots satisfy $u_1\le2\le u_2$, and $u_1=2$ forces $u_2=2$, so at most two inputs ever occur.`
    },
    "p-lehigh19": {
      kind: "practice",
      slug: "2019-lehigh-math-contest-34",
      answer: "0",
      solution: String.raw`__Lifts.__ $f(x)=u$ means $(x+2)^2=u+4-c$, so a value $u$ has two, one or no preimages as $u$ is greater than, equal to or less than $c-4$.

__Three roots.__ $f(f(x))=0$ needs $f(u)=0$, so $u=-2\pm s$ with $s=\sqrt{4-c}$ (and $c\le4$). Three distinct roots means one outer root lifts once and the other twice, so the outer roots are distinct ($s>0$) and one of them equals $c-4=-s^2$.
- If $-2+s=-s^2$, then $s=1$, and the other root $-3$ is below $c-4=-1$: only one root in total.
- If $-2-s=-s^2$, then $s=2$ and $c=0$. The outer roots are $-4=c-4$ (one preimage, $x=-2$) and $0$ (two, $x=0$ and $x=-4$).

So $c=\boxed{0}$, and the three roots are $0$, $-2$ and $-4$.`
    },
    "p-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-algebra-3",
      answer: "62",
      solution: String.raw`__An invariant combination.__ $\ell\ne0$, since $\ell=0$ gives $1$ on the left. Dividing numerator and denominator by $\ell$,
$$\frac{(1+\ell)^2}{1+\ell^2}=1+\frac{2\ell}{1+\ell^2}=1+\frac2s,\qquad s=\ell+\frac1\ell.$$
So $\frac2s=\frac{13}{37}-1=-\frac{24}{37}$ and $s=-\frac{37}{12}$. Since $|s|\ge2$, real $\ell$ exist (two of them, $\ell$ and $\frac1\ell$).

__The target.__ $\ell\ne-1$, so cancel $1+\ell$ and divide by $\ell$ again:
$$\frac{(1+\ell)^3}{1+\ell^3}=\frac{(1+\ell)^2}{1-\ell+\ell^2}=\frac{s+2}{s-1}=\frac{-13/12}{-49/12}=\frac{13}{49}.$$
Both values of $\ell$ give the same answer, because it depends only on $s$. So $m+n=\boxed{62}$.`
    },
    "c-conj": {
      kind: "checkpoint",
      q: String.raw`If $\sqrt{x+7}-\sqrt x=3$, what would $\sqrt{x+7}+\sqrt x$ equal?`,
      answer: "7/3",
      solution: String.raw`The product of the difference and the sum is $(x+7)-x=7$, so the sum would be $\frac73$. But the sum of two nonnegative numbers is at least their difference, and $\frac73<3$. So the equation has no solution.`
    },
    "c-neg": {
      kind: "checkpoint",
      q: String.raw`For $x\ge5$, what is the set of values of $\sqrt{x-5}-\sqrt x$?`,
      choices: [String.raw`$\left(0,\sqrt5\right]$`, String.raw`$\left[-\sqrt5,\sqrt5\right]$`, String.raw`$\left[-\sqrt5,0\right)$`, String.raw`$(-\infty,0)$`],
      answer: "C",
      solution: String.raw`Put $w=x-5\ge0$. Then $\sqrt{x-5}-\sqrt x=-\left(\sqrt{w+5}-\sqrt w\right)$, and by {{ref:conj}} the bracket takes every value in $\left(0,\sqrt5\right]$. So the values are $\left[-\sqrt5,0\right)$. Choice (D) is the tempting one: the difference does not grow without bound as $x$ grows; it shrinks toward $0$, because the sum of the radicals grows.`
    },
    "e-hmmt11": {
      kind: "example",
      slug: "2011-hmmt-november-general-5",
      answer: "257/16",
      solution: String.raw`__What signaled the method.__ Each denominator is a sum of two radicals whose squares differ by $2$. Multiplying by the conjugate turns each fraction into a difference of radicals:
$$\begin{aligned}\frac1{\sqrt x+\sqrt{x-2}}&=\frac{\sqrt x-\sqrt{x-2}}2,\\\frac1{\sqrt{x+2}+\sqrt x}&=\frac{\sqrt{x+2}-\sqrt x}2.\end{aligned}$$
The sum telescopes, and the equation becomes $\sqrt{x+2}-\sqrt{x-2}=\frac12$.

__Recovering $x$.__ The squares of $P=\sqrt{x+2}$ and $Q=\sqrt{x-2}$ differ by $4$, so $P+Q=\frac4{1/2}=8$ by {{ref:conj}} (with $x-2$ in the role of $x$). Then $P=\frac12\left(8+\frac12\right)=\frac{17}4$ and $x=\frac{289}{16}-2=\boxed{\frac{257}{16}}$. As a check, $Q=\frac{15}4$ and $Q^2=\frac{225}{16}=x-2$. Squaring the equation twice would also reach $x$, but it would not show that the solution is unique and positive.`
    },
    "e-hmmt18": {
      kind: "example",
      slug: "2018-hmmt-november-general-5",
      answer: "6156",
      solution: String.raw`__Squaring a conjugate sum.__ Let $S=\sqrt{100+\sqrt n}+\sqrt{100-\sqrt n}$, defined for $n\le10{,}000$. The product of the two radicals is $\sqrt{10{,}000-n}$, so
$$S^2=200+2\sqrt{10{,}000-n}.$$

__The possible integers.__ For $0<n\le10{,}000$ the root $\sqrt{10{,}000-n}$ lies in $[0,100)$, so $200\le S^2<400$ and $S\in\{15,16,17,18,19\}$. Then $\sqrt{10{,}000-n}=r$ with $r=\frac{S^2-200}2$, and $n=10{,}000-r^2$ is an integer exactly when $r$ is: for odd $S$, $r$ is half an odd integer and $r^2$ is not an integer.

__The smallest $n$.__ $n$ decreases as $S$ increases, so take the largest even $S$: $S=18$ gives $r=62$ and $n=10{,}000-3{,}844=\boxed{6{,}156}$.`
    },
    "e-lehigh10": {
      kind: "example",
      slug: "2010-lehigh-math-contest-35",
      answer: "3",
      solution: String.raw`__The cubic.__ Let $a=\sqrt[3]{9+4\sqrt5}$ and $b=\sqrt[3]{9-4\sqrt5}$. Then $a^3+b^3=18$ and $ab=\sqrt[3]{81-80}=1$. With $s=a+b$,
$$s^3=a^3+b^3+3ab\,s=18+3s,$$
so $s^3-3s-18=0$, which factors as $(s-3)\left(s^2+3s+6\right)=0$.

__Choosing the root.__ The quadratic factor has discriminant $9-24<0$, so the only real root is $s=\boxed{3}$. Denesting directly is also possible here, since $9+4\sqrt5=\left(\frac{3+\sqrt5}2\right)^3$, but finding the cube is harder than solving the cubic.`
    },
    "p-utah": {
      kind: "practice",
      slug: "2017-utah-state-math-contest-junior-38",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Let $a=\sqrt[3]{2\sqrt{13}+5}$ and $b=\sqrt[3]{2\sqrt{13}-5}$, so $a^3-b^3=10$ and $ab=\sqrt[3]{52-25}=3$. With $d=a-b$, $d^3=a^3-b^3-3ab\,d=10-9d$, so $d^3+9d-10=(d-1)\left(d^2+d+10\right)=0$. The quadratic has no real root, so $d=1$, choice $\boxed{\text{(D)}}$.`
    },
    "p-ahsme63": {
      kind: "practice",
      slug: "1963-ahsme-40",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Let $a=\sqrt[3]{x+9}$ and $b=\sqrt[3]{x-9}$. Then $a-b=3$ and $a^3-b^3=18$. Since $a^3-b^3=(a-b)^3+3ab(a-b)$, $18=27+9ab$ and $ab=-1$. So $\sqrt[3]{x^2-81}=-1$ and $x^2=80$, between $75$ and $85$: choice $\boxed{\text{(C)}}$.`
    },
    "p-ahsme81": {
      kind: "practice",
      slug: "1981-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      hints: [String.raw`Which two equations link $x$ and $\sqrt{a+x}$?`],
      solution: String.raw`__A hidden variable.__ Let $y=\sqrt{a+x}\ge0$. A solution has $x\ge0$, $x^2=a-y$ and $y^2=a+x$. Subtracting, $y^2-x^2=x+y$, so $(y-x)(y+x)=x+y$. If $x+y=0$ then $x=y=0$ and $a=0$, which is excluded, so $y=x+1$.

__Back to $x$.__ Then $x^2=a-x-1$, that is $x^2+x+1-a=0$, whose only nonnegative root is $x=\frac{\sqrt{4a-3}-1}2$ (the other root is negative). Conversely, for this $x$, $y=x+1$ satisfies $y^2=x^2+2x+1=a+x$, and $a-y=x^2\ge0$ with $\sqrt{a-y}=x$. There is exactly one solution, so the sum is $\frac{\sqrt{4a-3}-1}2$, choice $\boxed{\text{(E)}}$.`
    },
    "p-umd18": {
      kind: "practice",
      slug: "2018-umd-hsmc-part-i-24",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      hints: [String.raw`The sum of the two cube roots is an integer. How large can it be when both cube roots are real?`],
      solution: String.raw`__Sum and product.__ Let $a=\sqrt[3]{2+x}$ and $b=\sqrt[3]{2-x}$, with $s=a+b$ and $p=ab=\sqrt[3]{4-x^2}$. Then $a^3+b^3=4$ gives $s^3-3ps=4$. For $x>0$, $2+x>|2-x|$, so $a>|b|$ and $s>0$; then $p=\frac{s^3-4}{3s}$.

__Which integers.__ The real numbers $a$ and $b$ are the roots of $z^2-sz+p$, so $s^2\ge4p=\frac{4\left(s^3-4\right)}{3s}$, which gives $s^3\le16$ and $s\le2\sqrt[3]2<3$. So $s=1$ or $s=2$.

__Recovering $x$.__ For $s=1$, $p=-1$ and $4-x^2=-1$, so $x=\sqrt5$. For $s=2$, $p=\frac23$ and $4-x^2=\frac8{27}$, so $x=\frac{10}{3\sqrt3}$. Conversely, at these $x$ the cubic $s^3-3ps-4$ has $1$, respectively $2$, as its only real root ($s^3+3s-4$ and $s^3-2s-4$ have quadratic factors $s^2+s+4$ and $s^2+2s+2$ with no real roots), so the sum is an integer there. The answer is $\sqrt5+\frac{10}{3\sqrt3}=\frac{3\sqrt{15}+10}{3\sqrt3}$, choice $\boxed{\text{(D)}}$.`
    },
    "c-ratio": {
      kind: "checkpoint",
      q: String.raw`Real numbers $x$ and $y$ satisfy $x^2+xy=15$ and $xy+y^2=10$. What is $\frac xy$?`,
      answer: "3/2",
      solution: String.raw`The equations are $x(x+y)=15$ and $y(x+y)=10$, and $x+y\ne0$. Dividing, $\frac xy=\frac32$. Adding the equations gives $(x+y)^2=25$, so the solutions are $(3,2)$ and $(-3,-2)$.`
    },
    "e-four": {
      kind: "example",
      title: "Two equations of degree two",
      answer: "4",
      problem: String.raw`How many ordered pairs of real numbers $(x,y)$ satisfy $x^2+xy+y^2=7$ and $x^2-2xy+6y^2=21$?`,
      solution: String.raw`__What signaled the method.__ Both left sides are homogeneous of degree $2$ and both constants are nonzero, so part 1 of {{ref:hom}} applies: a combination that cancels the constants leaves a homogeneous equation.

__The direction.__ Three times the first equation minus the second gives
$$2x^2+5xy-3y^2=(2x-y)(x+3y)=0.$$
So every solution has $y=2x$ or $x=-3y$. The axis $x=0$ gives $y^2=7$ and $6y^2=21$, which are inconsistent, so nothing is lost.

__The scale.__ On $y=2x$ the first equation is $7x^2=7$, so $x=\pm1$: the pairs $(1,2)$ and $(-1,-2)$. On $x=-3y$ it is $7y^2=7$: the pairs $(-3,1)$ and $(3,-1)$. All four satisfy the second equation (for instance $9+6+6=21$), so there are $\boxed4$ solutions.

Eliminating one variable directly, for instance by solving the first equation for $x$, would bring in a square root and a quartic. The homogeneous combination found the two directions with no radical at all.`
    },
    "c-axis": {
      kind: "checkpoint",
      q: String.raw`The substitution $y=tx$ assumes $x\ne0$. Which solutions of a homogeneous system can it miss?`,
      choices: [String.raw`Solutions with $x=0$.`, String.raw`Solutions with $y=0$.`, String.raw`None, since every line through the origin has the form $y=tx$.`, String.raw`Solutions with $x=y$.`],
      answer: "A",
      solution: String.raw`The line $x=0$, the $y$-axis, is the one line through the origin that is not $y=tx$ for any $t$; it would need an infinite slope. Choice (C) forgets it. Solutions with $y=0$ have $t=0$ and $x=y$ has $t=1$, so neither is missed. Using $x=sy$ instead would miss the $x$-axis, which is why the excluded axis is checked first.`
    },
    "e-deg": {
      kind: "example",
      title: "Degrees two and three",
      answer: "4",
      problem: String.raw`How many ordered pairs of real numbers $(x,y)$ satisfy $x^2+y^2=5$ and $x^3+y^3=9$?`,
      solution: String.raw`__Direction and scale.__ The axis $x=0$ gives $y^2=5$ and $y^3=9$, which are inconsistent. Otherwise put $y=tx$: $x^2\left(1+t^2\right)=5$ and $x^3\left(1+t^3\right)=9$, so $t\ne-1$. The degrees differ by $1$, so part 2 of {{ref:hom}} gives the scale with no choice of sign:
$$x=\frac{9\left(1+t^2\right)}{5\left(1+t^3\right)}.$$
Substituting into the first equation, $81\left(1+t^2\right)^3=125\left(1+t^3\right)^2$, that is
$$44t^6-243t^4+250t^3-243t^2+44=0.$$

__A reciprocal equation.__ The coefficients read the same in both directions, because swapping $x$ and $y$ replaces $t$ by $\frac1t$. Dividing by $t^3$ and writing $w=t+\frac1t$, with $t^2+\frac1{t^2}=w^2-2$ and $t^3+\frac1{t^3}=w^3-3w$, gives $44w^3-375w+250=0$, which factors as $(2w-5)\left(22w^2+55w-50\right)=0$. By {{ref:lifts}}, a real $t$ needs $|w|\ge2$: $w=\frac52$ qualifies, and of $w=\frac{-55\pm15\sqrt{33}}{44}$, approximately $0.71$ and $-3.21$, only the second does. Each admissible $w$ gives two directions $t$ and $\frac1t$, and each direction one point. So there are $\boxed4$ solutions.

__The shorter route.__ The system is symmetric, so $s=x+y$ and $p=xy$ are natural: $s^2-2p=5$ and $s^3-3ps=9$ give $s^3-15s+18=(s-3)\left(s^2+3s-6\right)=0$. Real $x$ and $y$ need $s^2\ge4p=2s^2-10$, that is $s^2\le10$, which keeps $s=3$ and $s=\frac{-3+\sqrt{33}}2$ and rejects the third root. Each kept $s$ gives two ordered pairs. The symmetric route is shorter here; the direction route works for any homogeneous system, symmetric or not. Chapter A3.2 develops the symmetric one.`
    },
    "c-even": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of real numbers $(x,y)$ satisfy $x^2+y^2=5$ and $x^4+y^4=17$?`,
      answer: "8",
      solution: String.raw`Since $x^4+y^4=\left(x^2+y^2\right)^2-2x^2y^2$, $x^2y^2=4$ and $xy=\pm2$. If $xy=2$, then $(x+y)^2=9$, giving $(1,2)$, $(2,1)$, $(-1,-2)$, $(-2,-1)$. If $xy=-2$, then $(x+y)^2=1$, giving $(2,-1)$, $(-1,2)$, $(1,-2)$, $(-2,1)$. There are $8$. The difference of the degrees is now even, so in {{ref:hom}} each admissible direction comes with both signs, and the solutions occur in pairs $\pm(x,y)$.`
    },
    "p-hmmt00": {
      kind: "practice",
      slug: "2000-hmmt-february-advanced-topics-7",
      answer: "108",
      solution: String.raw`The ratios fix the directions: $a=3k$, $c=4k$, $b=3m$, $d=4m$ for positive integers $k$ and $m$. Then $\sqrt{a^2+c^2}=5k$ and $\sqrt{b^2+d^2}=5m$, so $k-m=3$. The target factors: $ac+bd-ad-bc=(a-b)(c-d)=3(k-m)\cdot4(k-m)=12\cdot9=\boxed{108}$.`
    },
    "p-folium": {
      kind: "practice",
      answer: "4",
      problem: String.raw`How many ordered pairs of integers $(x,y)$ satisfy $x^3+y^3=14xy$?`,
      solution: String.raw`__Direction and scale.__ If $x=0$ then $y=0$, and the reverse, so $(0,0)$ is one solution. Otherwise let $\frac yx=\frac qp$ in lowest terms, with $p>0$ and $q\ne0$. Then $x=kp$ and $y=kq$ for a nonzero integer $k$, and the equation, of degree $3$ on the left and $2$ on the right, gives
$$k\left(p^3+q^3\right)=14pq.$$
A common prime factor of $p^3+q^3$ and $p$ would divide $q$, so $p^3+q^3$ has no common factor with $p$, and none with $q$. Therefore $p^3+q^3$ divides $14$. (It is not $0$, because the right side is not.)

__The directions.__ Factor $p^3+q^3=(p+q)N$ with $N=p^2-pq+q^2$. Since $p$ and $q$ are not both even, $N$ is odd, and it is positive, so $N$ is $1$ or $7$. Use $4N=(2p-q)^2+3q^2$.
- $N=1$: $3q^2\le4$ gives $q=\pm1$ and $2p-q=\pm1$. With $p>0$ only $(p,q)=(1,1)$ remains, and $p^3+q^3=2$ divides $14$.
- $N=7$: $3q^2\le28$ gives $|q|\le3$, and with $p>0$ the pairs are $(3,1)$, $(1,3)$, $(3,2)$, $(2,3)$, $(1,-2)$ and $(2,-1)$. Now $p+q$ must divide $2$, which leaves $(1,-2)$ and $(2,-1)$.

__The scale.__ From $k=\frac{14pq}{p^3+q^3}$, the direction $(1,1)$ has $k=7$, the direction $(1,-2)$ has $k=\frac{-28}{-7}=4$, and $(2,-1)$ has $k=\frac{-28}7=-4$. The solutions are
$$(0,0),\quad(7,7),\quad(4,-8),\quad(-8,4),$$
so there are $4$.`
    },
    "p-aime25": {
      kind: "practice",
      slug: "2025-aime-i-4",
      answer: "117",
      solution: String.raw`The equation is homogeneous, so it fixes directions: $12x^2-xy-6y^2=(4x-3y)(3x+2y)=0$. On $4x=3y$ the integer points are $(3k,4k)$, and $|4k|\le100$ allows $51$ values of $k$. On $3x=-2y$ they are $(2k,-3k)$, and $|3k|\le100$ allows $67$. Only $(0,0)$ is on both lines, so the count is $51+67-1=\boxed{117}$.`
    },
    "e-exp": {
      kind: "example",
      title: "Powers of two and their reciprocals",
      answer: "3",
      problem: String.raw`How many real numbers $x$ satisfy $4^x+4^{-x}-5\left(2^x+2^{-x}\right)+8=0$?`,
      solution: String.raw`__One variable on a curve.__ With $u=2^x+2^{-x}$, $4^x+4^{-x}=u^2-2$, so the equation is $u^2-5u+6=0$, with roots $u=2$ and $u=3$.

__The lifts.__ By {{ref:expo}}, $u=2$ has one preimage, $x=0$, and $u=3$ has two, $x=\pm\log_2\frac{3+\sqrt5}2$. The answer is $\boxed3$.

Written in $p=2^x$, the equation is the quartic $p^4-5p^3+8p^2-5p+1=0$, and $p=1$ is a double root. A count of positive roots of the quartic would have to notice that; the substitution $u$ shows it as the edge of the range.`
    },
    "c-minus": {
      kind: "checkpoint",
      q: String.raw`How many real numbers $x$ satisfy $2^x-2^{-x}=3$?`,
      answer: "1",
      solution: String.raw`By part 2 of {{ref:expo}}, exactly one. With $p=2^x$, $p^2-3p-1=0$ has roots of product $-1$, so one is positive and gives one $x$.`
    },
    "e-aime83": {
      kind: "example",
      slug: "1983-aime-3",
      answer: "20",
      solution: String.raw`__The hidden variable.__ The quadratic $x^2+18x$ appears inside and outside the radical. Let $y=\sqrt{x^2+18x+45}\ge0$; then $x^2+18x+30=y^2-15$, and the equation is $y^2-15=2y$, so $y=5$ or $y=-3$. A square root is not negative, so $y=5$.

__The lift.__ Then $x^2+18x+45=25$, that is $x^2+18x+20=0$. Its discriminant $324-80$ is positive, so both roots are real, and both are solutions because each gives $y=5$. Their product is $\boxed{20}$.

Squaring the original equation would give a quartic that also contains the roots of $x^2+18x+45=9$, the lifts of the rejected value $y=-3$. Those two real numbers are not solutions.`
    },
    "p-aime86": {
      kind: "practice",
      slug: "1986-aime-1",
      answer: "337",
      solution: String.raw`Let $y=\sqrt[4]x\ge0$. Then $y(7-y)=12$, so $y^2-7y+12=0$ and $y=3$ or $y=4$, both nonnegative and with $7-y\ne0$. So $x=81$ or $x=256$, and the sum is $\boxed{337}$.`
    },
    "p-lift": {
      kind: "practice",
      title: "A double root in disguise",
      answer: "3",
      problem: String.raw`Find the sum of the distinct real solutions of $\left(x^2-2x\right)^2-2\left(x^2-2x\right)=3$.`,
      solution: String.raw`Let $u=x^2-2x=(x-1)^2-1\ge-1$. Then $u^2-2u-3=0$, so $u=3$ or $u=-1$. The value $u=3$ lifts to $x=3$ and $x=-1$. The value $u=-1$ is the vertex and lifts to $x=1$ only. The distinct solutions are $3$, $-1$, $1$, with sum $\boxed3$. Vieta's formulas on the quartic would give $4$, counting $x=1$ twice.`
    },
    "p-hmmt14": {
      kind: "practice",
      slug: "2014-hmmt-february-algebra-3",
      answer: "72",
      solution: String.raw`Let $a=\log_23$. The four logarithms are $a$, $a+1$, $a+2$ and $a+3$. In $a^3-(a+1)^3-(a+2)^3+(a+3)^3$ the terms in $a^3$ and $a^2$ cancel, leaving $12a+18$. So $A=2a+3$ and $2^A=\left(2^a\right)^2\cdot8=9\cdot8=\boxed{72}$.`
    },
    "p-umd08": {
      kind: "practice",
      slug: "2008-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Let $y=\sqrt x\ge0$. The right side $y^2-1$ must be nonnegative, so $y\ge1$. Squaring, $1+y=\left(y^2-1\right)^2=(y-1)^2(y+1)^2$, and dividing by $y+1>0$ gives $(y-1)^2(y+1)=1$. For $y\ge1$ the left side is a product of increasing nonnegative factors, rising from $0$ without bound, so it equals $1$ exactly once. On $y\ge1$ the squaring step was reversible, because both sides of $\sqrt{1+y}=y^2-1$ are nonnegative there. There is one solution, choice $\boxed{\text{(B)}}$.`
    },
    "p-hmmt20": {
      kind: "practice",
      slug: "2020-hmmt-february-algebra-and-number-theory-3",
      answer: "2^32",
      hints: [String.raw`How does $\log_{a^2}y$ compare with $\log_ay$?`],
      solution: String.raw`__One base.__ $\log_{a^2}y=\frac12\log_ay$, and with $a=2^8$, $\log_a\frac12=-\frac18$. Let $u=\log_ax$ and $v=\log_au$. Then
$$\begin{aligned}\log_{a^2}\log_{a^2}\log_{a^2}x&=\tfrac12\log_a\left(\tfrac12\log_a\tfrac u2\right)\\&=\tfrac12\left(-\tfrac18+\log_a\left(v-\tfrac18\right)\right),\end{aligned}$$
using $\log_a\frac u2=v-\frac18$. The left side of the equation is $\log_av$.

__A square.__ So $2\log_av+\frac18=\log_a\left(v-\frac18\right)$, that is $v^2a^{1/8}=v-\frac18$. Since $a^{1/8}=2$, $16v^2-8v+1=0$, so $(4v-1)^2=0$ and $v=\frac14$. Then $u=a^{1/4}=4$ and $x=a^4=\boxed{2^{32}}$, which exceeds $a^2$.`
    },
    "c-econ": {
      kind: "checkpoint",
      q: String.raw`Find the sum of the real solutions of $\left(x^2+x\right)^2+\left(x^2+x\right)=6$.`,
      answer: "-1",
      solution: String.raw`With $u=x^2+x\ge-\frac14$, $u^2+u-6=0$ gives $u=2$ or $u=-3$, and $u=-3$ has no real lifts. The lifts of $u=2$ are the roots of $x^2+x-2=0$, which are real with sum $-1$. Vieta's formulas on the quartic would give $-2$, including the two nonreal lifts of $u=-3$.`
    },
    "c-stat": {
      kind: "checkpoint",
      q: String.raw`Real numbers $x$, $y$ and $z$ satisfy $x+y=10^z$ and $x^2+y^2=10^{z+1}$. Which of these is determined by $z$ alone?`,
      choices: [String.raw`$x$`, String.raw`$x-y$`, String.raw`$x^3+y^3$`, String.raw`$\frac xy$`],
      answer: "C",
      solution: String.raw`The equations do not change when $x$ and $y$ are swapped, so a quantity that changes under the swap, such as $x$, $\frac xy$ or $x-y$ (which changes sign), cannot be determined. A symmetric polynomial is a polynomial in $x+y$ and $xy$, and both are fixed by $z$. Choice (B) is tempting because $(x-y)^2$ is determined; its sign is not.`
    },
    "e-amc05": {
      kind: "example",
      slug: "2005-amc-12b-23",
      answer: "B",
      solution: String.raw`__Only the symmetric data are needed.__ Let $s=x+y=10^z$. The second equation says $x^2+y^2=10s$, so $xy=\frac{s^2-10s}2$. The target is symmetric, so it is a function of $s$:
$$\begin{aligned}x^3+y^3&=s\left(x^2+y^2-xy\right)\\&=s\left(10s-\frac{s^2-10s}2\right)=-\frac12s^3+15s^2.\end{aligned}$$
So $a=-\frac12$ and $b=15$, and $a+b=\frac{29}2$, choice $\boxed{\text{(B)}}$.

The individual numbers $x$ and $y$ are the roots of $w^2-sw+xy$, and finding them would add a square root that cancels at the end.`
    },
    "e-aime10": {
      kind: "example",
      slug: "2010-aime-i-9",
      answer: "158",
      solution: String.raw`__The common block.__ The product $xyz$ appears in all three equations. Call its value $p$. A solution has $a^3=p+2$, $b^3=p+6$, $c^3=p+20$, and multiplying, $p^3=(p+2)(p+6)(p+20)$. Expanding, $28p^2+172p+240=0$, that is $7p^2+43p+60=(7p+15)(p+4)=0$.

__Every value is attained.__ For either root $p$, take the real cube roots $a=\sqrt[3]{p+2}$, $b=\sqrt[3]{p+6}$, $c=\sqrt[3]{p+20}$. Their product is the real cube root of $(p+2)(p+6)(p+20)=p^3$, which is $p$, so all three equations hold.

__The target.__ $a^3+b^3+c^3=3p+28$, which is $\frac{151}7$ for $p=-\frac{15}7$ and $16$ for $p=-4$. The greatest value is $\frac{151}7$, and $m+n=\boxed{158}$. The solution never found $a$, $b$ or $c$; the target depended only on $p$.`
    },
    "p-sum": {
      kind: "practice",
      title: "A sum over all lifts",
      answer: "-6",
      problem: String.raw`Find the sum of the real solutions of $\left(x^2+3x\right)^2-2\left(x^2+3x\right)=8$.`,
      solution: String.raw`Let $u=x^2+3x$, so $u\ge-\frac94$. Then $u^2-2u-8=0$ gives $u=4$ or $u=-2$, and both are at least $-\frac94$, so each has two real lifts (the discriminants $9+4u$ are $25$ and $1$). The two lifts of each $u$ have sum $-3$, so the total is $\boxed{-6}$.`
    },
    "p-pos": {
      kind: "practice",
      title: "Counting positive lifts",
      answer: "1",
      problem: String.raw`How many of the real solutions of $\left(x^2+3x\right)^2-2\left(x^2+3x\right)=8$ are positive?`,
      solution: String.raw`As in {{ref:p-sum}}, $u=4$ and $u=-2$, each with two real lifts. The lifts of $u$ are the roots of $x^2+3x-u=0$, with product $-u$. For $u=4$ the product is $-4$, so one lift is positive and one negative. For $u=-2$ the product is $2$ and the sum is $-3$, so both are negative. Exactly $\boxed1$ solution is positive (it is $x=1$). The sum needed only the sum of each pair of lifts; the sign count also needed the product.`
    },
    "p-bmt15": {
      kind: "practice",
      slug: "2015-bmt-analysis-6",
      answer: "243",
      solution: String.raw`Write the roots as $ar^{-2},ar^{-1},a,ar,ar^2$, centered on the middle one, and let $T=r^{-2}+r^{-1}+1+r+r^2$. The sum of the roots is $aT=180$ and the sum of their reciprocals is $\frac Ta=20$, so $T\ne0$ and $a^2=9$. The product of the roots is $a^5$, so $|D|=|a|^5=\boxed{243}$. Neither $r$ nor the roots were needed.`
    },
    "e-amc19": {
      kind: "example",
      slug: "2019-amc-10a-19",
      answer: "B",
      solution: String.raw`__The pairing.__ The shifts $1,2,3,4$ pair as $1+4=2+3$, so by {{ref:pair}} the two quadratics $(x+1)(x+4)=x^2+5x+4$ and $(x+2)(x+3)=x^2+5x+6$ differ by $2$. With $v=x^2+5x+4$ the expression is
$$v(v+2)+2019=(v+1)^2+2018.$$

__Is the minimum attained?__ The value $(v+1)^2$ is $0$ when $v=-1$, and $v$ takes the value $-1$ because the range of $v$ is $v\ge-\frac94$; the lifts are the real roots of $x^2+5x+5=0$. The least value is $2018$, choice $\boxed{\text{(B)}}$.

Expanding to a quartic and minimizing it would need the methods of a later chapter; the pairing reduced it to a square.`
    },
    "e-lehigh09": {
      kind: "example",
      slug: "2009-lehigh-math-contest-38",
      answer: "4034036",
      solution: String.raw`__What signaled the pairing.__ The four numbers $2000$, $2008$, $2009$, $2017$ satisfy $2000+2017=2008+2009$, and $1{,}296=36^2$. Let $v=2000\cdot2017=4{,}034{,}000$. Then $2008\cdot2009=4{,}034{,}072=v+72$, so the radicand is
$$v(v+72)+36^2=(v+36)^2.$$
The square root is $v+36=\boxed{4{,}034{,}036}$.

The pairing is the numerical form of {{ref:pair}}: the four numbers are $x+a,\dots,x+d$ for $x=2000$ and shifts $0,8,9,17$, whose two pairs have the same sum.`
    },
    "e-smt25": {
      kind: "example",
      slug: "2025-smt-algebra-4",
      answer: "-20",
      solution: String.raw`__Finding the shifts.__ Each quadratic factors: $x^2+16x+48=(x+4)(x+12)$ and $x^2+24x+128=(x+8)(x+16)$. The shifts $4,8,12,16$ pair as $4+16=8+12=20$, with midpoint $10$. With $y=x+10$, {{ref:pair}} gives
$$\begin{aligned}&(x+4)(x+16)(x+8)(x+12)\\&\quad=\left(y^2-36\right)\left(y^2-4\right).\end{aligned}$$

__One admissible value of $y^2$.__ Let $w=y^2\ge0$ and $N=44^{2^{2025}}$. The equation $w^2-40w+144-N=0$ has roots with product $144-N<0$, so exactly one root $w_+$ is positive and the other is negative. The negative root has no real lift. The positive one lifts to $y=\pm\sqrt{w_+}$, two distinct real roots $x=-10\pm\sqrt{w_+}$, each of multiplicity one.

__The sum.__ The two real roots are symmetric about $-10$, so their sum is $\boxed{-20}$. The enormous right side mattered only through one fact: it is larger than $144$.`
    },
    "c-perturb": {
      kind: "checkpoint",
      q: String.raw`Which statement about $(x+1)(x+2)(x+3)(x+5)$ is true?`,
      choices: [String.raw`$(x+1)(x+5)$ and $(x+2)(x+3)$ differ by a constant.`, String.raw`$(x+1)(x+2)$ and $(x+3)(x+5)$ differ by a constant.`, String.raw`$(x+1)(x+3)$ and $(x+2)(x+5)$ differ by a constant.`, String.raw`No pairing of the factors gives two quadratics that differ by a constant.`],
      answer: "D",
      solution: String.raw`The pair sums are $6$ and $5$, $3$ and $8$, $4$ and $7$; none of the three pairings has equal sums, so by {{ref:pair}} no pairing works. Choice (A) is the tempting one, because it pairs the outer factors as in the symmetric case, but $1+5\ne2+3$: the quadratics are $x^2+6x+5$ and $x^2+5x+6$, which differ by $x-1$. An equation in this product needs another method, such as a rational root of the quartic.`
    },
    "p-arml12": {
      kind: "practice",
      slug: "2012-arml-individual-5",
      answer: "-50",
      solution: String.raw`There is no $x^3$ term, so the roots sum to $0$, and an arithmetic progression with sum $0$ is symmetric about $0$: $-3d,-d,d,3d$ with $d>0$. The midpoint criterion in reverse gives the polynomial as $\left(x^2-d^2\right)\left(x^2-9d^2\right)=x^4-10d^2x^2+9d^4$. So $9d^4=225$, $d^2=5$ and $j=-10d^2=\boxed{-50}$ (with $k=0$).`
    },
    "p-cmimc16b": {
      kind: "practice",
      slug: "2016-cmimc-algebra-5",
      answer: "-31",
      solution: String.raw`A common point satisfies both equations, so it satisfies their sum: $x+y=x^2+15x+32+y^2+49y+593$, that is $x^2+14x+y^2+48y+625=0$, or
$$(x+7)^2+(y+24)^2=49+576-625=0.$$
So $x=-7$ and $y=-24$, and indeed $49-105+32=-24$ and $576-1{,}176+593=-7$ ({{ref:fig:p-cmimc16b}}). The sum is $\boxed{-31}$. The sum of squares also proves that this is the only common point.

{{fig:p-cmimc16b}}`
    },
    "p-lehigh18": {
      kind: "practice",
      slug: "2018-lehigh-math-contest-21",
      answer: "17, 44", prompt: "Enter all values, separated by commas.",
      hints: [String.raw`The four denominators in $y=\sqrt{x-8}$ have shifts $\pm9$ and $\pm4$. Which two fractions belong together?`],
      solution: String.raw`__Pairing opposite shifts.__ Let $y=\sqrt{x-8}\ge0$. Then
$$\begin{gathered}\frac6{y-9}+\frac{12}{y+9}=\frac{18(y-3)}{y^2-81},\\\frac1{y-4}+\frac7{y+4}=\frac{8(y-3)}{y^2-16}.\end{gathered}$$
So the equation is $(y-3)\left(\frac{18}{y^2-81}+\frac8{y^2-16}\right)=0$.

__The two factors.__ $y=3$ gives $x=17$. Otherwise $18\left(y^2-16\right)+8\left(y^2-81\right)=0$, so $26y^2=936$, $y^2=36$ and $y=6$, giving $x=44$. Neither value makes a denominator zero. The solutions are $\boxed{17,44}$.`
    },
    "p-square": {
      kind: "practice",
      title: "Four consecutive integers",
      answer: "4",
      problem: String.raw`For how many integers $n$ is $n(n+1)(n+2)(n+3)$ a perfect square?`,
      solution: String.raw`Pair the outer and inner factors: with $v=n^2+3n$, the product is $v(v+2)=(v+1)^2-1$. If this equals $m^2$ with $m\ge0$, then $(v+1-m)(v+1+m)=1$, so $v+1-m=v+1+m=\pm1$, forcing $m=0$ and $v=0$ or $v=-2$. Then $n^2+3n=0$ gives $n=0,-3$, and $n^2+3n=-2$ gives $n=-1,-2$. So there are $\boxed4$ integers, each making the product $0$. Every real $v\ge-\frac94$ has real lifts; the integer condition is what cuts the count down to these.`
    },
    "r-amc02": {
      kind: "practice",
      slug: "2002-amc-12a-13",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`A positive number differing from its reciprocal by $1$ satisfies $a-\frac1a=1$ or $\frac1a-a=1$. Each equation has one positive root, since the roots of $a^2-a-1$ and of $a^2+a-1$ have product $-1$: they are $\frac{1+\sqrt5}2$ and $\frac{\sqrt5-1}2$. The two numbers are different, and their sum is $\sqrt5$, choice $\boxed{\text{(C)}}$.`
    },
    "r-ahsme57": {
      kind: "practice",
      slug: "1957-ahsme-22",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The equation says $\sqrt{x+1}-\sqrt{x-1}=1$. The squares differ by $2$, so the sum of the radicals is $2$, and $\sqrt{x+1}=\frac32$. Then $x=\frac54$, which satisfies $\sqrt{x-1}=\frac12$, and $4x=5$: choice $\boxed{\text{(A)}}$.`
    },
    "r-lehigh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-10",
      answer: "sqrt(22)",
      solution: String.raw`The difference $D$ is positive, and $D^2=38-2\sqrt{19^2-297}=38-2\cdot8=22$. So $D=\boxed{\sqrt{22}}$.`
    },
    "r-ahsme54": {
      kind: "practice",
      slug: "1954-ahsme-40",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Let $s=a+\frac1a$, so $s^2=3$. Then $a^3+\frac1{a^3}=s^3-3s=s\left(s^2-3\right)=0$, choice $\boxed{\text{(C)}}$, for either sign of $s$. Here $|s|=\sqrt3<2$, so by {{ref:lifts}} $a$ is not real; the identity holds for complex numbers all the same.`
    },
    "r-own-dial": {
      kind: "practice",
      title: "An intermediate value at the edge",
      answer: "3",
      problem: String.raw`Let $y=x+\frac4x$. How many nonzero real numbers $x$ satisfy $y+\frac{20}y=9$?`,
      solution: String.raw`The outer equation $y^2-9y+20=0$ gives $y=4$ or $y=5$. The values of $x+\frac4x$ satisfy $|y|\ge4$. The value $y=4$ is at the edge, with the one preimage $x=2$; the value $y=5$ has two, $x=1$ and $x=4$. So there are $\boxed3$ solutions.`
    },
    "r-ahsme70": {
      kind: "practice",
      slug: "1970-ahsme-18",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Since $3\pm2\sqrt2=\left(\sqrt2\pm1\right)^2$, the expression is $\left(\sqrt2+1\right)-\left(\sqrt2-1\right)=2$, choice $\boxed{\text{(A)}}$. Squaring the difference gives the same: $6-2\sqrt{9-8}=4$.`
    },
    "r-umd25": {
      kind: "practice",
      slug: "2025-umd-hsmc-part-i-17",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Let $a=\sqrt[3]{x+1}$ and $b=\sqrt[3]{x+2}$. Then $a^3+b^3=2x+3$, so the equation says $a+b=\sqrt[3]{a^3+b^3}$, that is $(a+b)^3=a^3+b^3$, or $3ab(a+b)=0$. So $a=0$, $b=0$ or $b=-a$, giving $x=-1$, $x=-2$ and $x=-\frac32$. Cubing is reversible for real numbers, so all three are solutions: choice $\boxed{\text{(B)}}$.`
    },
    "r-own-hom": {
      kind: "practice",
      title: "A system with two directions",
      answer: "4",
      problem: String.raw`How many ordered pairs of real numbers $(x,y)$ satisfy $x^2+3xy=28$ and $xy+4y^2=8$?`,
      solution: String.raw`Neither variable is $0$ (if $y=0$ the second equation fails; if $x=0$, $4y^2=8$ but $0=28$). Both sides are homogeneous of degree $2$: $2\left(x^2+3xy\right)=7\left(xy+4y^2\right)$ gives $2x^2-xy-28y^2=(x-4y)(2x+7y)=0$. On $x=4y$, $8y^2=8$, giving $(4,1)$ and $(-4,-1)$. On $x=-\frac72y$, $\frac12y^2=8$, giving $(-14,4)$ and $(14,-4)$. There are $\boxed4$ solutions.`
    },
    "r-amc24": {
      kind: "practice",
      slug: "2024-amc-10b-13",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Here $1183=7\cdot13^2$, so the equation is $\sqrt x+\sqrt y=13\sqrt7$. Then $x=\left(13\sqrt7-\sqrt y\right)^2=1183+y-26\sqrt{7y}$, so $\sqrt{7y}$ is rational, hence an integer, and $y=7b^2$; likewise $x=7a^2$, with $a+b=13$ and $a,b\ge1$. Then $x+y=7\left(a^2+b^2\right)$ is least when $a$ and $b$ are $6$ and $7$: $7\cdot85=595$, choice $\boxed{\text{(B)}}$.`
    },
    "r-umd15": {
      kind: "practice",
      slug: "2015-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`For a real $t$ let $\varphi(t)=t+\sqrt{t^2+1}>0$. Its conjugate is $\sqrt{t^2+1}-t=\frac1{\varphi(t)}$, so $\varphi(t)-\frac1{\varphi(t)}=2t$, and $\varphi(-t)=\frac1{\varphi(t)}$. The equation says $\varphi(y)=\frac1{\varphi(x)}=\varphi(-x)$. Applying $t=\frac12\left(\varphi-\frac1\varphi\right)$ to both sides gives $y=-x$. So $x+y=0$ always, and (A) is too strong, since $x=1$, $y=-1$ works: choice $\boxed{\text{(B)}}$.`
    },
    "r-lehigh10b": {
      kind: "practice",
      slug: "2010-lehigh-math-contest-19",
      answer: "1-sqrt(3)/2",
      solution: String.raw`Squaring, $2-x=1+2\sqrt x+x$, so $1-2x=2\sqrt x$, which needs $x\le\frac12$. With $s=\sqrt x\ge0$, $2s^2+2s-1=0$ and $s=\frac{\sqrt3-1}2$, so $x=s^2=1-\frac{\sqrt3}2$, which is at most $\frac12$. Check: $\left(1+s\right)^2=\left(\frac{1+\sqrt3}2\right)^2=1+\frac{\sqrt3}2=2-x$. The solution is $\boxed{1-\frac{\sqrt3}2}$.`
    },
    "r-aime08": {
      kind: "practice",
      slug: "2008-aime-ii-1",
      answer: "100",
      solution: String.raw`Group the terms in blocks of four, $(4k)^2+(4k-1)^2-(4k-2)^2-(4k-3)^2$ for $k=1,\dots,25$. Pairing each square with the one two places later, $(4k)^2-(4k-2)^2=2(8k-2)$ and $(4k-1)^2-(4k-3)^2=2(8k-4)$, so a block is $32k-12$. The total is $32\cdot325-25\cdot12=10{,}100$, with remainder $\boxed{100}$.`
    },
    "r-aime00": {
      kind: "practice",
      slug: "2000-aime-i-6",
      answer: "997",
      hints: [String.raw`Which perfect square appears when the condition on the means is rearranged?`],
      solution: String.raw`The condition $\frac{x+y}2=\sqrt{xy}+2$ rearranges to $\left(\sqrt y-\sqrt x\right)^2=4$, so $\sqrt y=\sqrt x+2$ since $y>x$. Squaring, $y=x+4\sqrt x+4$, so $\sqrt x$ is rational, and therefore an integer $a\ge1$; then $y=(a+2)^2$. The condition $y<10^6$ is $a+2\le999$, so there are $\boxed{997}$ pairs.`
    },
    "h-umd09": {
      kind: "practice",
      slug: "2009-umd-hsmc-part-i-24",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      hints: [String.raw`How are the two radicands related?`],
      solution: String.raw`__The domain.__ For $x<0$ the radicands need $-1\le x<0$, and then the right side is nonnegative while $x$ is negative. So $x\ge1$.

__Conjugates.__ Let $P=\sqrt{x-\frac1x}$ and $Q=\sqrt{1-\frac1x}$. Then $P^2-Q^2=x-1$ and the equation says $P+Q=x$, so $P-Q=\frac{x-1}x=Q^2$. Adding the two expressions for $P$, $x=2Q+Q^2$, and since $Q^2=1-\frac1x$, $2Q=x-1+\frac1x$. Squaring and multiplying by $x^2$,
$$\left(x^2-x+1\right)^2=4x(x-1).$$

__A hidden square.__ With $z=x^2-x$ this is $(z+1)^2=4z$, that is $(z-1)^2=0$. So $x^2-x-1=0$ and $x=\frac{1+\sqrt5}2$, the only root with $x\ge1$. It satisfies the equation: $x^2=x+1$ gives $x-\frac1x=1$, so $P=1$, and $Q^2=\frac{x-1}x=\frac1{x^2}$, so $Q=\frac1x$; then $P+Q=\frac{x+1}x=\frac{x^2}x=x$. There is one solution, choice $\boxed{\text{(B)}}$.`
    },
    "h-cmimc20": {
      kind: "practice",
      slug: "2020-cmimc-algebra-and-number-theory-7",
      answer: "sqrt(25+8sqrt(3))",
      hints: [String.raw`Which pairs of the six shifts have the same sum?`],
      solution: String.raw`__Three pairs.__ The shifts pair as $1+8=2+7=4+5=9$: $(x-1)(x-8)=x^2-9x+8$, $(x-2)(x-7)=x^2-9x+14$ and $(x-4)(x-5)=x^2-9x+20$. With $w=x^2-9x+14$ the equation is
$$\begin{aligned}(w-6)\,w\,(w+6)+48\sqrt3&=w^3-36w+48\sqrt3\\&=0.\end{aligned}$$

__The cubic.__ Trying a multiple of $\sqrt3$, $w=2\sqrt3$ is a root, and $w^3-36w+48\sqrt3=\left(w-2\sqrt3\right)^2\left(w+4\sqrt3\right)$.

__The lifts.__ The equation $x^2-9x+14=w$ has discriminant $81-4(14-w)=25+4w$. For $w=2\sqrt3$ it is $25+8\sqrt3>0$, giving two real $x$ whose difference is $\sqrt{25+8\sqrt3}$. For $w=-4\sqrt3$ it is $25-16\sqrt3<0$, since $16\sqrt3>27$. So the two real solutions differ by $\boxed{\sqrt{25+8\sqrt3}}$.`
    },
    "h-umd19": {
      kind: "practice",
      slug: "2019-umd-hsmc-part-i-25",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      hints: [String.raw`What are the cubic terms in terms of $x+y$ and $x-y$?`],
      solution: String.raw`__New coordinates.__ The cubic terms are $x^3-y^3+x^2y-xy^2=(x-y)(x+y)^2$. Let $s=x+y$ and $d=x-y$, so $x=\frac{s+d}2$ and $y=\frac{s-d}2$. Then
$$\begin{gathered}-2xy-7x^2+5y^2=-s^2-6sd,\\11x+y=6s+5d.\end{gathered}$$

__The factorization.__ The equation becomes $ds^2-s^2-6sd+6s+5d-5=0$, that is $(d-1)\left(s^2-6s+5\right)=(d-1)(s-1)(s-5)=0$. So the solutions lie on the lines $x-y=1$, $x+y=1$ and $x+y=5$.

__Counting.__ In $0\le x,y\le100$ the line $x-y=1$ has $100$ lattice points, $x+y=1$ has $2$ and $x+y=5$ has $6$. The points $(1,0)$ and $(3,2)$ lie on two lines each, so the count is $100+2+6-2=106$, choice $\boxed{\text{(E)}}$.`
    },
    "h-bmt18": {
      kind: "practice",
      slug: "2018-bmt-algebra-9",
      answer: "20",
      hints: [String.raw`Where does each pair of factors have its midpoint?`],
      solution: String.raw`__One variable.__ Each pair of factors is symmetric about $1$: with $y=(x-1)^2$,
$$(x+k)(x-k-2)=y-(k+1)^2.$$
So the fractions are $\frac{y-4}{y-9}$, $\frac{y-16}{y-25}$ and $\frac{y-36}{y-49}$, and each is $1+\frac{2n+1}{y-(n+1)^2}$ with $n=2,4,6$.

__The constants cancel.__ Since $\frac15+\frac19-\frac2{13}=\frac{92}{585}$, the equation becomes
$$\frac1{y-9}+\frac1{y-25}-\frac2{y-49}=0.$$
With $z=y-25$, $z(z-24)+(z+16)(z-24)-2z(z+16)=-64z-384=0$, so $z=-6$ and $y=19$.

__The lift.__ $(x-1)^2=19$ gives $x=1\pm\sqrt{19}$, and the positive one is $1+\sqrt{19}$, which makes no denominator zero. So $a+b=1+19=\boxed{20}$.`
    },
    "h-smt23": {
      kind: "practice",
      slug: "2023-smt-algebra-8",
      answer: "-1",
      hints: [String.raw`What happens to the value when $x$ and $y$ are both doubled? If the minimum is $m$, what is true of every pair $(x,y)$?`],
      solution: String.raw`__Homogeneous of degree $0$.__ Numerator and denominator both have degree $4$, so the expression depends only on the direction; with $t=\frac xy$ (the axis $y=0$ gives $0$) it is $E(t)=\frac{4t\left(3t^2+10t+6\right)}{t^4+4}$.

__A square.__ $E\ge m$ means $4t\left(3t^2+10t+6\right)-m\left(t^4+4\right)\ge0$ for all $t$. For $m=-1$ the left side is
$$t^4+12t^3+40t^2+24t+4=\left(t^2+6t+2\right)^2\ge0.$$
So $E\ge-1$, with equality when $t^2+6t+2=0$, at the real values $t=-3\pm\sqrt7$. The minimum is $\boxed{-1}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc02", "r-ahsme57", "r-lehigh08", "r-ahsme54", "r-own-dial", "r-ahsme70", "r-umd25", "r-own-hom", "r-amc24", "r-umd15", "r-lehigh10b", "r-aime08", "r-aime00"] },
  challenge: { title: "Challenge Problems", items: ["h-umd09", "h-cmimc20", "h-umd19", "h-bmt18", "h-smt23"] },
  marks: { hard: ["p-reverse"] }
};
