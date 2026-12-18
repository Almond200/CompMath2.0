// A3.1 · Strategic Substitutions and Hidden Variables — see curriculum/packets/A3.1.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.1"] = {
  title: "Strategic Substitutions and Hidden Variables",
  opening: { body: String.raw`In A2.21 a reciprocal pair gave us its powers almost for free. Given $x+1/x=5/2$, squaring and subtracting $2$ gives $x^2+1/x^2=17/4$. Even the hundredth power sum is determined. Yet we still cannot say whether $x$ is greater than $1$.

Two dials each replace the number they receive by the sum of that number and its reciprocal. The first receives a nonzero real number. As in {{ref:fig:dials}}, the second receives the first dial's reading.

{{fig:dials}}

{{item:c1}}

Now cover the first dial. Both $2$ and $1/2$ produce the reading you just found. Could a third starting number give that reading? Could four different starting numbers ever give the same reading? Try to settle these questions before going on. A quadratic equation enters twice, so four is a plausible guess.

The trouble with a new variable is also the reason for introducing it. Several inputs can acquire the same name. In this chapter we shall sometimes need to recover all of them, sometimes need only their sum, and sometimes be able to forget them altogether.

### What you need

Quadratic roots and ranges (A2.6.2), transformations of roots (A2.13.2) and restrictions on rational expressions (A2.14.1).` },
  sections: {
    "A3.1.1": { body: String.raw`__Builds on__ A2.6.2, A2.13.2.

Work backwards from $29/10$. A number and its reciprocal add to $29/10$ if they are the roots of
$$z^2-\frac{29}{10}z+1=0.$$
The two possible readings of the hidden dial appear to be $5/2$ and $2/5$. The first occurred in the opening. Try to make the second occur. The equation $x^2-\frac25x+1=0$ has negative discriminant. One of the two perfectly good solutions of the last equation in the chain was impossible at the preceding step.

__One dial.__ Call an input giving a specified output a __preimage__ of that output. A2.14.5 counted preimages by solving a polynomial equation at each proposed output. Here the constant term tells us at once whether clearing the denominator was safe.

:::theorem lifts | Counting real preimages | preimage
For $a\ne0$ the rule $x\mapsto x+a/x$ on nonzero real numbers gives $u$ twice, once or never according as $u^2-4a$ is positive, zero or negative. Two distinct inputs giving $u$ have product $a$.
:::

__Proof.__ The equation is $x^2-ux+a=0$. Neither root is zero since their product is $a$. Thus every real root gives a permissible input, and the discriminant counts the distinct ones. $\square$

For $a<0$ every reading occurs twice, once on each side of zero. For $a>0$ there is a gap between $-2\sqrt a$ and $2\sqrt a$. At an endpoint the two partners $x$ and $a/x$ coincide. For $a=0$ the formula reduces to $x$ on its original domain, so zero alone is missing. The polynomial would also supply a spurious zero root for every $u$.

{{item:c2}}

__Two dials.__ List the distinct possible intermediate readings. Add their preimage counts. Why add? A particular starting number has just one intermediate reading, so the lists of starting numbers are disjoint. Multiplying two degrees would count even nonreal roots and would keep repetitions.

{{item:e1}}

What made four impossible? The two candidates had product $1$, too small for both to reach $2$. Keep the first dial and change the second to $u+9/u$. At a final reading of $25/4$ the candidates are $4$ and $9/4$. Both now qualify. As the reading increases, will both continue to qualify?

{{item:edge}}

{{item:e2}}

The following problem has no reciprocals. What plays the part of the gap?

{{item:poly}}

### Practice

{{item:p1}}

{{item:p2}}

{{item:triple}}` },
    "A3.1.2": { body: String.raw`__Builds on__ A3.1.1, A2.14.1.

The equation $\sqrt{x+5}-\sqrt x=3$ looks routine. Move one radical across and square. This gives $5=6\sqrt x+9$, or $\sqrt x=-2/3$. Squaring again would supply $x=4/9$. Substitution gives $7/3-2/3=5/3$. Where did the $3$ go?

The two radicals have a known difference of squares. If their difference were $3$, their sum would be $5/3$, smaller than their difference. That is already impossible for two nonnegative numbers.

{{item:rad}}

__Recover the pair.__ Fix $h>0$ and write $A=\sqrt{x+h}$, $B=\sqrt x$, $d=A-B$. Since $A>B\ge0$, division by $d$ is safe. From $(A-B)(A+B)=h$ we get
$$A=\frac{h/d+d}{2},\qquad B=\frac{h/d-d}{2}.$$
The inequality $B\ge0$ now reads $d^2\le h$. Does every $d$ passing that test work?

:::theorem difference | Inverting a difference of radicals | conjugate
For $h>0$, the expression $\sqrt{x+h}-\sqrt x$ takes each value in $(0,\sqrt h]$ exactly once, at $x=(h/d-d)^2/4$ for the value $d$.
:::

__Proof.__ Given $0<d\le\sqrt h$, the two displayed numbers $A,B$ are nonnegative. Their squares differ by $h$, so for $x=B^2$ the principal square roots really are $A$ and $B$. Their difference is $d$. The preceding calculation forced $B$ and hence $x$, proving uniqueness. $\square$

At $d=\sqrt h$ we recover $x=0$. As $d$ decreases towards zero, $B$ becomes arbitrarily large. No finite input makes the radicals equal. The two ends have different status.

{{item:e3}}

{{item:e4}}

__A different conjugate.__ When a radical accompanies a linear term, look for a product that stays fixed. Then the same sum-and-difference calculation can recover the input.

{{item:conj}}

### Practice

{{item:p3}}

{{item:p4}}

{{item:cube}}

{{item:aime}}` },
    "A3.1.3": { body: String.raw`__Builds on__ A3.1.1, A2.6.4.

Suppose $x^2+y^2=5$. Knowing $y/x=2$ gives $5x^2=5$. The pairs $(1,2)$ and $(-1,-2)$ are still indistinguishable. Which kind of second equation could separate them?

A polynomial is __homogeneous of degree $m$__ if all its terms have total degree $m$. Thus $G(x,y)=x^3-3xy^2$ has degree three in this sense. Multiplying both coordinates by $k$ multiplies its value by $k^3$. This explains both the usefulness of a ratio and the information it discards.

{{item:sign}}

__Separate direction and scale.__ Consider $F(x,y)=A$, $G(x,y)=B$ with degrees two and three and $AB\ne0$. First substitute $x=0$ directly in both equations. For all remaining pairs set $t=y/x$. Homogeneity gives
$$x^2 F(1,t)=A,\qquad x^3G(1,t)=B.$$
A zero of either coefficient is impossible here. For a proposed ratio we now know two powers of the same number. How can we test them without choosing signs of square roots?

:::theorem compat | Recovering a common scale | homogeneity
Put $U=A/F(1,t)$ and $V=B/G(1,t)$. A ratio $t$ works exactly when $U>0$ and $U^3=V^2$. Its unique scale is $x=V/U$.
:::

__Proof.__ Both sides of the proposed equality have to equal $x^6$. Conversely $(V/U)^2=U$, so multiplying this square by $V/U$ gives $V$. Taking $y=tx$ recovers both original equations. $\square$

{{item:scale}}

__When to skip the ratio.__ Inspect the forms before cubing a denominator. Sometimes the equations give one coordinate directly.

{{item:e5}}

{{item:e6}}

For degrees two and four the analogous test is $U>0$, $V=U^2$. Both signs of $\sqrt U$ work. If one right side vanishes, a whole direction might solve its equation. The division used to define $U$ or $V$ could then be precisely the step that loses that direction.

### Practice

{{item:p5}}

{{item:p6}}

{{item:ratio}}

{{item:fourth}}` },
    "A3.1.4": { body: String.raw`__Builds on__ A3.1.2, A2.3.3.

The equation $2^x+2^{-x}=5$ becomes the linear equation $u+v=5$ on setting $u=2^x$, $v=2^{-x}$. There seem to be infinitely many positive pairs. For instance $(1,4)$ satisfies this equation, but $2^x=1$ forces $x=0$, hence $v=1$.

What second equation did the notation hide? The exponents add to zero, so $uv=1$. Conversely if $u>0$ and $uv=1$, take $x=\log_2u$. Then $2^{-x}=1/u=v$. This proves that no further condition is needed.

{{item:interval}}

__Build the interval first.__ With $a>1$ and $L\le x\le H$, the allowable values of $a^x$ are exactly $[a^L,a^H]$. With $0<a<1$ the order of the endpoints reverses. At $a=1$ the whole interval collapses to a single value and the logarithmic inverse ceases to exist.

{{item:e7}}

For a more informative comparison keep the same quadratic in $u$ and change only the way $u$ is made.

{{item:e8}}

__An equation with a parameter.__ For $1\le u\le4$ how many solutions can $u+4/u=t$ have? Rather than estimate both roots, compare two values:
$$\left(v+\frac4v\right)-\left(u+\frac4u\right)=(v-u)\left(1-\frac4{uv}\right).$$
For $1\le u<v\le2$ this is negative. For $2\le u<v\le4$ it is positive. The two ends give $5$, and $2$ gives $4$. Every $4<t\le5$ occurs twice. Indeed the quadratic has positive roots of product $4$, one below $2$ and one above, and a smaller root below $1$ would give a reading above $5$. Exactly $4$ occurs once. This argument also explains what cutting off part of the interval will do.

### Practice

{{item:p7}}

{{item:p8}}

{{item:cut}}

{{item:log}}` },
    "A3.1.5": { body: String.raw`__Builds on__ A3.1.3, A3.1.4.

A root of $x^2-5x+1=0$ is selected without telling us which. Can we calculate $x^2$? The two roots are positive and different, so their squares differ. Can we calculate $x^2+1/x^2$? It equals $5^2-2=23$ whichever root was chosen. Finally, can we sum $x^2$ over the two choices? The sum is also $23$, for a different reason. The other root is $1/x$.

{{item:fixed}}

__Test the target.__ A substitution $u=f(x)$ determines $T(x)$ exactly when any two permitted inputs with the same $u$ give the same $T$. Necessity follows because a rule in $u$ can return only one answer. For sufficiency choose any input above each attained $u$ and assign its target value. Agreement makes this definition independent of the choice.

For $u=x+a/x$ with $a\ne0$ the partner test is especially short. Replace $x$ by $a/x$ wherever both are allowed. For instance $x^3+a^3/x^3$ survives the interchange. Expanding $u^3$ shows its value is $u^3-3au$. The difference of the cubes changes sign. A single counterexample rules out a formula for the difference in $u$ alone.

{{item:e9}}

__A total over inputs.__ If $r,s$ are the two roots above $u$, then $r+s=u$ and $rs=a$. The totals $S_j=r^j+s^j$ obey
$$S_0=2,\quad S_1=u,\quad S_j=uS_{j-1}-aS_{j-2}\quad(j\ge2),$$
by multiplying each root equation by the appropriate power and adding. This formula counts a double root twice. At $u^2=4a$ replace the total by $(u/2)^j$ when summing over distinct inputs.

{{item:e10}}

### Practice

{{item:p9}}

{{item:p10}}

{{item:geom}}

{{item:stat}}` },
    "A3.1.6": { body: String.raw`__Builds on__ A3.1.5, A2.13.4.

Multiply $(x+1)(x+2)$ and $(x+4)(x+5)$. The two quadratics have different linear terms. Try the outside factors together and the inside factors together. The products are now $x^2+6x+5$ and $x^2+6x+8$. A quartic has become a quadratic in a single expression. Was that luck?

{{item:pair}}

__Which pairing can work?__ The difference of $(x+a)(x+b)$ and $(x+c)(x+d)$ is
$$(a+b-c-d)x+ab-cd.$$
It is constant exactly when the pairs have the same sum. For four distinct shifts in increasing order the smallest must go with the largest. Otherwise the pair containing the largest has a larger partner as well. Ties can allow different labels for the same products.

Write $m$ for the common midpoint. The paired shifts are $m\pm r$ and $m\pm s$. Now the reason for completing a square becomes visible:
$$[(x+m)^2-r^2][(x+m)^2-s^2]=K.$$
Putting $u=(x+m)^2$ records the restriction $u\ge0$ at the outset. A positive $u$ gives two inputs of sum $-2m$, while $u=0$ gives just one. Even with integral shifts $m$ may be a half-integer. For an integer solution check whether $-m\pm\sqrt u$ is integral.

{{item:e11}}

{{item:e12}}

__A product without an equation.__ In the next example pairing produces a near square. Look for the relationship between the two constant terms before multiplying large numbers.

{{item:large}}

### Practice

{{item:p11}}

{{item:p12}}

{{item:ap}}

{{item:perturb}}` },
  },
  close: { body: String.raw`### What this chapter established

For a chain of substitutions, solve backwards one stage at a time. At each stage keep only distinct intermediate values in the preceding range. Add the counts above those values. The opening problem changed twice when one pair of intermediate values separated and one of them later left the range.

A formula for the inverse must satisfy the original signs and domain. Reconstructing both radicals proves the exact interval for their difference. Recovering two powers of the same scale proves that a direction actually gives a solution.


### Signals to look for

1. When a reciprocal pair occurs, try interchanging its members in the target. An unchanged expression may be calculated without choosing a root.
2. When the question asks for a total, decide whether a double root contributes once or twice. Vieta counts multiplicity.
3. When terms have equal total degree within each equation, test a coordinate axis before taking a ratio. Compare the parity of the degrees before choosing signs.
4. Four shifted factors invite a check of the two extreme shifts against the middle two. If their sums disagree, the two quadratics retain different linear terms.


### Where this goes next

A3.2 replaces an ordered triple by its sum, pair sum and product. The resulting cubic will recover the entries with multiplicity. Will it tell us which entry followed which? Try interchanging two entries in $x^2y+y^2z+z^2x$ before reading on.

### Reference cards

[[vietas-quadratic]] gives the sum and product within a pair. [[quadratic-root-location]] helps decide which pairs survive.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`What does the second dial read for $x=2$?`,
      answer: "29/10",
      solution: String.raw`The first reads $5/2$, so the second reads $5/2+2/5=29/10$.`,
    },
    "e1": {
      kind: "example",
      problem: String.raw`Count the inputs for every final reading $t$ of the identical dials.`,
      title: "Two inversions",
      solution: String.raw`Since the two rules are odd, changing the sign of $x$ changes the sign of $t$. Take $t\ge0$. Any intermediate reading must be positive and at least $2$. The outer equation $u^2-tu+1=0$ has no real roots for $0\le t<2$. At $2$ it gives only $1$, which is too small. Above $2$ the smaller root is below $1$ because the product is $1$.

__When does the larger root qualify?__ Substitute $2$ into the outer polynomial. Its value is $5-2t$. Since $2$ is to the right of the smaller root, this value is positive until the larger root reaches $2$, zero there and negative afterwards. At equality $x=1$ is the sole input. Beyond it two inputs work. Thus the count is $0,1,2$ as $\lvert t\rvert$ is below, equal to or above $5/2$. The opening reading is in the last case.`,
    },
    "c2": {
      kind: "checkpoint",
      q: "If two different intermediate values have two and three predecessors respectively, how many original inputs work?",
      choices: [String.raw`$6$`, String.raw`$5$`, String.raw`Possibly fewer than $5$`],
      answer: "B",
      solution: "A single input has only one intermediate value. Add the two disjoint counts. Multiplication would give every first choice three further choices.",
    },
    "e2": {
      kind: "example",
      problem: String.raw`Change just the second rule to $u+9/u$. How many inputs give each $t$?`,
      title: "Two different thresholds",
      solution: String.raw`For $t\ge0$ the outer quadratic first has a root at $t=6$, a double $u=3$ giving two inputs. Above $6$ its larger root increases and the smaller decreases since their product stays $9$. The smaller hits $2$ when $t=2+9/2=13/2$. Equivalently, substituting $2$ in $u^2-tu+9$ gives $13-2t$, negative exactly when $2$ lies between the roots.

Thus for $|t|<6$, $=6$, between $6$ and $13/2$, at $13/2$, and beyond, the counts are $0,2,4,3,2$. At the second boundary the inner double root contributes once. Expanding to a quartic would hide which step caused the repetition.

As a check on the two special readings, at $6$ the cleared equation is $(x^2-3x+1)^2=0$. Both roots repeat. At $13/2$ it becomes $(x-1)^2(2x^2-9x+2)=0$ after multiplication by $2$. Just one root repeats. These are two quite different ways for a quartic to have fewer than four distinct real roots.`,
    },
    "p1": {
      kind: "practice",
      problem: String.raw`How many real $x$ give $x-4/x=-3$?`,
      answer: "2",
      solution: String.raw`The product is negative, so the two roots $1,-4$ both work.`,
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Take $u=x+4/x$. How many $x$ give $u+25/u=41/4$?`,
      answer: "3",
      solution: String.raw`The outer roots are $4,25/4$. One is the inner threshold and the other is beyond it, giving $1+2=3$.`,
    },
    "e3": {
      kind: "example",
      problem: String.raw`Recover $x$ when $h=7,d=1$.`,
      title: "Recovering both radicals",
      solution: String.raw`The value $1$ lies in $(0,\sqrt7]$, so there is exactly one solution. The two radicals have difference $1$ and product of sum and difference $7$. Thus their sum is $7$, giving $4$ and $3$ for the radicals. The smaller is $\sqrt x$, so $x=9$. Check $\sqrt{16}-\sqrt9=1$.`,
    },
    "e4": {
      kind: "example",
      problem: String.raw`What changes for $h=-4$?`,
      title: "Changing the order",
      solution: String.raw`Set $y=x-4\ge0$. The difference is the negative of $\sqrt{y+4}-\sqrt y$, so its image is $[-2,0)$. The left endpoint occurs at $x=4$.

In general, with $h=-k<0$, write $y=x-k$. The condition $y\ge0$ is equivalent to $x\ge k$, and the difference is $-(\sqrt{y+k}-\sqrt y)$. This shows both that $[-\sqrt k,0)$ is the exact image and that every value occurs once. When $h=0$ the only value is zero and every $x\ge0$ gives it.`,
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Find $x$ if $\sqrt{x+12}-\sqrt x=2$.`,
      answer: "4",
      solution: String.raw`The radicals have sum $6$ and difference $2$, so the smaller is $2$ and $x=4$.`,
    },
    "p4": {
      kind: "practice",
      problem: String.raw`How many integer differences occur for real $x$ in $\sqrt{x-30}-\sqrt x$?`,
      answer: "5",
      solution: String.raw`The range is $[-\sqrt{30},0)$, giving $-5$ through $-1$.`,
    },
    "e5": {
      kind: "example",
      problem: String.raw`Solve $x^2+y^2=5$, $x(x^2+y^2)=10$.`,
      title: "Recovering scale first",
      solution: String.raw`Division immediately fixes $x=2$, then $y=\pm1$. The general compatibility test works, but the common factor saves the cubing.`,
    },
    "e6": {
      kind: "example",
      problem: String.raw`Replace the second equation by $x^2(x^2+y^2)=20$.`,
      title: "An even constraint",
      solution: String.raw`Now $x^2=4$, so both signs of $2$ combine with both signs of $1$. All four satisfy both equations.`,
    },
    "p5": {
      kind: "practice",
      problem: String.raw`How many real pairs have $x^2+y^2=9$ and $xy^2=0$?`,
      answer: "4",
      solution: String.raw`One coordinate vanishes and the other is $\pm3$. Dividing by $x$ would lose half the four pairs.`,
    },
    "p6": {
      kind: "practice",
      problem: String.raw`Find the sum of $x$ over real pairs with $x^2+y^2=10$ and $y^2=9x^2$, $xy>0$.`,
      answer: "0",
      solution: String.raw`The ratio must be $3$, so $x=\pm1$. Both signs work and cancel.`,
    },
    "e7": {
      kind: "example",
      problem: String.raw`Count solutions of $3^x+3^{-x}=4$ for $x\ge0$.`,
      title: "A restricted exponent",
      solution: String.raw`The two positive roots of $u^2-4u+1=0$ straddle $1$. Only $2+\sqrt3$ is at least $1$, and gives one logarithm.

More explicitly, $u=3^x$ ranges over $[1,\infty)$, and $u+1/u=4$ gives $u=2\pm\sqrt3$. Thus $x=\log_3(2+\sqrt3)$. The other root would give the opposite exponent, a solution of the unrestricted equation.`,
    },
    "e8": {
      kind: "example",
      problem: String.raw`How many real $x$ satisfy $(x-1)^2+1/(x-1)^2=4$?`,
      title: "A shifted square",
      solution: String.raw`Both positive roots now work. Each permits two signs for $x-1$, giving four inputs. Taking only the principal square root would halve the answer.

Here $x=1$ was excluded before multiplication. For each $u=2\pm\sqrt3$ we have $x=1\pm\sqrt u$. The two signs are independent because neither $u$ vanishes. Different $u$ cannot produce the same $x$.`,
    },
    "p7": {
      kind: "practice",
      problem: String.raw`Count solutions of $4^x+4^{-x}=2$.`,
      answer: "1",
      solution: String.raw`The two candidates coincide at $1$ and $x=0$ is unique.`,
    },
    "p8": {
      kind: "practice",
      problem: String.raw`For $x>0$, find the sum of the solutions of $2^{2x}+8=6\cdot2^x$.`,
      answer: "3",
      solution: String.raw`The quadratic in $2^x$ has roots $2,4$. The exponents are $1,2$, with sum $3$.`,
    },
    "e9": {
      kind: "example",
      problem: String.raw`Sum the distinct real $x$ with $u=x+1/x$ and $(u-2)(u-4)=0$.`,
      title: "A repeated input",
      solution: String.raw`The root $2$ contributes only $1$. The two inputs for $4$ sum to $4$ by Vieta. The total is $5$. Adding both quadratic root sums would count $1$ twice.

The two equations are $x^2-2x+1=0$ and $x^2-4x+1=0$. The first contributes $1$, the second $2\pm\sqrt3$. This checks the total and explains why the sum of all four roots with multiplicity would have been $6$.`,
    },
    "e10": {
      kind: "example",
      problem: String.raw`For $u=x+1/x$ with $u^2=16$, how many positive inputs are there? What is the sum of all real inputs?`,
      title: "A sign-sensitive count",
      solution: String.raw`For either sign the product is $1$, so the two inputs have the sign of their sum. Only $u=4$ contributes, giving two.

For the sum over all inputs both readings matter. Each has two distinct roots, and their contributions are $4$ and $-4$. The total vanishes even though two inputs are positive.`,
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Sum the distinct inputs for $u^2-3u-10=0$, $u=x+1/x$.`,
      answer: "4",
      solution: String.raw`The readings $5,-2$ contribute $5,-1$, giving $4$.`,
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Sum the squares of distinct inputs for $u^2-3u-10=0$, $u=x+1/x$.`,
      answer: "24",
      solution: String.raw`The pair contributes $5^2-2=23$ and the singleton $1$, giving $24$.`,
    },
    "e11": {
      kind: "example",
      problem: String.raw`Solve $(x+1)(x+2)(x+4)(x+5)=40$ over the reals.`,
      title: "Centering four factors",
      solution: String.raw`With $u=(x+3)^2$ we need $(u-4)(u-1)=40$, giving $u=9,-4$. Only $9$ works, with $x=0,-6$.

A direct check at $0$ gives $1\cdot2\cdot4\cdot5=40$. Reflection in the center $-3$ exchanges the two factors of each pair and changes both signs, explaining why $-6$ works as well.`,
    },
    "e12": {
      kind: "example",
      problem: String.raw`For $(x+1)(x+2)(x+4)(x+6)=0$, can we still make the two products differ by a constant?`,
      title: "A broken symmetry",
      solution: String.raw`The sums $7,6$ differ. Eliminating $x$ through a square would require a sign choice. Here the original factors already give $-1,-2,-4,-6$.

To see the cost when the right side is nonzero, write $v=(x+3)^2$. The inner product is $v-1$, but the outer product is now $v-6+(x+3)$. Isolating $x+3$ and squaring introduces a sign condition and an equation of degree four in $v$. The proposed reduction saves no degree.`,
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Sum the real roots of $(x^2-1)(x^2-9)=0$.`,
      answer: "0",
      solution: "The four roots form opposite pairs, with total zero.",
    },
    "p12": {
      kind: "practice",
      problem: String.raw`Count integer roots of $(x^2-1)(x^2-9)=-7$.`,
      answer: "0",
      solution: String.raw`The reduced roots are $2,8$. Neither is a square of an integer, so none work.`,
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Count real solutions to $x+0/x=0$.`,
      answer: "0",
      solution: "Zero is excluded, leaving none.",
    },
    "r4": {
      kind: "practice",
      problem: String.raw`How many real pairs satisfy $x^2+y^2=2$ and $x^2=y^2$?`,
      answer: "4",
      solution: String.raw`Each coordinate is independently $\pm1$, giving four.`,
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Consider all solutions of $5^x+5^{-x}=7$. Enter the product of the corresponding $5^x$ values.`,
      answer: "1",
      solution: String.raw`The powers are the two positive roots of $u^2-7u+1$, with product $1$.`,
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Count positive roots of $x^4-7x^2+1=0$.`,
      answer: "2",
      solution: String.raw`Dividing by $x^2$ gives $(x+1/x)^2=9$. Only $3$ gives positive inputs, two of them.`,
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the greatest integer in the image of $\sqrt{x+17}-\sqrt x$.`,
      answer: "4",
      solution: String.raw`The image ends at $\sqrt{17}$ and contains $4$.`,
    },
    "r9": {
      kind: "practice",
      problem: String.raw`For $x-1/x=2$, sum $x^3$ over both inputs.`,
      answer: "14",
      solution: String.raw`The sum is $2^3-3(-1)2=14$.`,
    },
    "r10": {
      kind: "practice",
      problem: String.raw`How many real $x$ give $(x-2)^2+4/(x-2)^2=5$?`,
      answer: "4",
      solution: String.raw`The squares $1,4$ each give two, hence four.`,
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the number of integer roots of $x^4-10x^2+9=0$.`,
      answer: "4",
      solution: String.raw`The squares $1,9$ both work, giving four roots.`,
    },
    "h1": {
      kind: "practice",
      slug: "2025-smt-algebra-4",
      answer: "-20",
      hints: ["How far apart are the four zeros on the left?"],
      solution: String.raw`The four shifts are $4,12,8,16$. Center at $10$ to get $(u-36)(u-4)$ for $u=(x+10)^2$. The right side exceeds $144$, so the quadratic has opposite-sign roots. The positive one gives two simple real roots centered at $-10$, with sum $-20$.`,
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For $u=x+4/x$, how many distinct inputs solve $u^2-10u+24=0$?`,
      answer: "3",
      solution: String.raw`The reduced roots are $4,6$. At $4$ the equation is $(x-2)^2=0$, while $6$ gives $x=3\pm\sqrt5$. Both are nonzero and different from $2$, giving three distinct inputs.`,
    },
    "h3": {
      kind: "practice",
      problem: String.raw`For what positive $b$ does $u+ b/u=10$ with $u=x+1/x$ give exactly three real inputs?`,
      answer: "16",
      hints: ["Which step could give an odd count?"],
      solution: String.raw`There must be one double inner root. Its reading is $2$ since both readings are positive. Then the other is $8$ and $b=16$, which works.

Conversely the resulting equations are $(x-1)^2=0$ and $x^2-8x+1=0$. The latter has positive discriminant and neither root is $1$, so the required three distinct inputs really occur.`,
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the sum of all distinct real roots of $(x^2-4x+1)^2=4x^2$.`,
      answer: "7",
      solution: String.raw`The two signs give $x^2-6x+1=0$ or $x^2-2x+1=0$. A common solution would have $4x=0$, impossible. The first discriminant is positive, so those distinct roots contribute $6$. The second equation has just $x=1$. The sum is $7$. Direct Vieta on the expanded polynomial gives $8$ because it counts $1$ twice.`,
      hints: ["Which roots would Vieta count more than once?"],
    },
    "h5": {
      kind: "practice",
      problem: String.raw`How many real $x$ have $u=\sqrt{x+9}-\sqrt x$ and $u^2+4/u^2=5$?`,
      answer: "2",
      solution: String.raw`The equation in $u^2$ factors as $(u^2-1)(u^2-4)=0$. The difference is in $(0,3]$, leaving $1,2$. By {{ref:difference}} each is attained once. In fact the inputs are $16$ and $25/16$. They are distinct because they have different outputs, so the count is $2$.`,
      hints: ["Check which signs the original difference permits."],
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Find the sum of the fourth powers of the real solutions of $x^2-3x+1=0$.`,
      answer: "47",
      solution: String.raw`The squares sum to $7$ and multiply to $1$, so the answer is $49-2=47$.`,
    },
    "m2": {
      kind: "practice",
      problem: String.raw`How many integers $n$ satisfy $n(n+1)(n+5)(n+6)=84$?`,
      answer: "2",
      solution: String.raw`With $v=n(n+6)$ this is $v(v+5)=84$, so $v=7,-12$. Only $7$ is at least $-9$ and it gives $1,-7$, hence two.`,
    },
    edge: {
      kind: "checkpoint",
      q: String.raw`How many distinct starting numbers give $13/2$ under $u=x+1/x$, $t=u+9/u$?`,
      answer: "3",
      solution: String.raw`The equation $2u^2-13u+18=(u-2)(2u-9)=0$ gives $2$ and $9/2$. The former has only the input $1$. The latter has two different inputs. Counting both quadratic equations as contributing two would count $1$ twice.`,
    },
    poly: {
      kind: "example",
      slug: "2018-cmimc-algebra-3",
      title: "A quadratic inside itself",
      solution: String.raw`The two roots of $P$ are $-2\pm\sqrt3$. Before solving another pair of quadratics, ask which of these numbers $P(x)$ can equal. Since $P(x)=(x+2)^2-3$, the value $-2-\sqrt3$ is impossible. The other lies strictly above $-3$, so it gives two real inputs.

Their equation is $x^2+4x+3-\sqrt3=0$. Vieta gives the product $3-\sqrt3$. The constant term of the monic quartic would give the product including the two nonreal roots.`,
    },
    triple: {
      kind: "practice",
      problem: String.raw`Let $b>0$. Determine all $b$ for which $x+1/x+b/(x+1/x)=t$ has exactly three distinct real solutions for some real $t$. Give all such $t$.`,
      proof: true,
      hints: ["Which intermediate readings could contribute an odd number?"],
      solution: String.raw`Two different intermediate readings must contribute one and two inputs. By oddness take $t>0$. Both readings are positive, so the singleton requires $u=2$. Its partner is $b/2$, which must exceed $2$. Thus $b>4$. Conversely for any such $b$, $t=2+b/2$ gives exactly these two readings and hence three inputs. Negating $t$ works too. At $b=4$ the two readings merge and give just one input.`,
    },
    rad: {
      kind: "checkpoint",
      q: String.raw`How many of $-1,0,2,3$ could equal $\sqrt{x+5}-\sqrt x$ for a real $x$?`,
      answer: "1",
      solution: String.raw`The difference is positive and $3$ was just excluded. For $2$ the sum must be $5/2$, giving radicals $9/4,1/4$. Their squares differ by $5$, so $x=1/16$ works.`,
    },
    conj: {
      kind: "example",
      slug: "2015-umd-hsmc-part-i-22",
      title: "Recover an input from a product",
      solution: String.raw`Let $T(x)=x+\sqrt{x^2+1}$. Its conjugate gives $1/T(x)=\sqrt{x^2+1}-x=T(-x)$. Thus $T(y)=T(-x)$. To deduce equality of the inputs we still need uniqueness. Subtract the reciprocal from $T(z)$ to get $2z$, so the output determines $z$. Hence $y=-x$, choice (B). Conversely every such pair works. In particular $(1,-1)$ rules out (A).`,
    },
    cube: {
      kind: "practice",
      slug: "2025-umd-hsmc-part-i-17",
      answer: "B",
      hints: ["What extra terms appear on cubing a sum?"],
      solution: String.raw`Write $a,b$ for the cube roots on the left. The cube of the right side is $a^3+b^3$, so cubing gives $3ab(a+b)=0$. Cubing is reversible over the reals. The factors vanish at $x=-1,-2$ and $-3/2$ respectively, three distinct solutions, choice (B).`,
    },
    aime: {
      kind: "practice",
      slug: "1983-aime-3",
      answer: "20",
      solution: String.raw`The two occurrences of $x^2+18x$ suggest naming the radical itself. With $u=\sqrt{x^2+18x+45}\ge0$ the equation reads $u^2-15=2u$, so $u=5$ or $-3$. Only $5$ survives. The return equation $x^2+18x+20=0$ has positive discriminant, and both roots give the required principal square root. Their product is $20$.`,
    },
    sign: {
      kind: "checkpoint",
      q: String.raw`Of $(1,2)$ and $(-1,-2)$, how many can satisfy $x^3-3xy^2=11$?`,
      answer: "1",
      solution: String.raw`The first gives $1-12=-11$. The second reverses the signs of both terms, giving $11$. Any homogeneous equation of even degree would accept both or neither.`,
    },
    scale: {
      kind: "example",
      problem: String.raw`Solve $x^2+y^2=2$, $x^3-3xy^2=2$ over the reals.`,
      title: "Two powers must agree",
      solution: String.raw`At $x=0$ the cubic vanishes. Elsewhere $t=y/x$ gives $U=2/(1+t^2)$ and $V=2/(1-3t^2)$, with $1-3t^2\ne0$. Equating $U^3$ to $V^2$ and writing $z=t^2$ gives

$$(1+z)^3-2(1-3z)^2=(z-1)(z^2-14z+1)=0.$$

The three possible squares are $1,7-4\sqrt3,7+4\sqrt3$, all positive and none equal to $1/3$. Thus take each of $t=\pm1,\pm(2-\sqrt3),\pm(2+\sqrt3)$. For each the unique pair is

$$(x,y)=\frac{1+t^2}{1-3t^2}(1,t).$$

The converse in {{ref:compat}} checks all six pairs at once. For example $t=1$ gives $(-1,-1)$. Taking the positive square root of $U$ would have lost that solution.`,
    },
    ratio: {
      kind: "practice",
      slug: "2000-hmmt-february-advanced-topics-7",
      answer: "108",
      hints: ["Which combination of the two scale factors is fixed?"],
      solution: String.raw`Positivity allows $(a,c)=(3u,4u)$ and $(b,d)=(3v,4v)$ with $u,v>0$. The square roots become $5u$ and $5v$, so $u-v=3$. The requested expression factors as $(a-b)(c-d)=12(u-v)^2=108$. For example $u=4,v=1$ gives permissible integers.`,
    },
    fourth: {
      kind: "practice",
      problem: String.raw`Solve $x^2+y^2=5$, $x^4+y^4=17$ twice, once with a ratio and once without it. Why is the second method shorter?`,
      proof: true,
      solution: String.raw`Neither coordinate can vanish. With $z=(y/x)^2$ compatibility gives $25(1+z^2)=17(1+z)^2$, or $(4z-1)(z-4)=0$ after division by $2$. Thus $x^2=5/(1+z)$ is $4$ or $1$ and $y^2$ is the other.

Directly, squaring the first equation gives $2x^2y^2=8$. The squares have sum $5$ and product $4$, hence are $1,4$ in either order. All eight independent choices of signs and order work. The second route uses symmetry and never has to check an omitted axis.`,
    },
    interval: {
      kind: "checkpoint",
      q: String.raw`For $-1<x\le2$, how many of $1/2,1,8$ can equal $2^x$?`,
      answer: "1",
      solution: String.raw`The range is $(1/2,4]$. Only $1=2^0$ belongs. Treating both endpoints as included would let in $x=-1$.`,
    },
    cut: {
      kind: "practice",
      problem: String.raw`Classify the number of solutions of $2^x+4\cdot2^{-x}=t$ on $0<x\le3$ for all real $t$.`,
      proof: true,
      solution: String.raw`The interval for $u$ is $(1,8]$. On $(1,2]$ the reading decreases from the missing endpoint $5$ to $4$. On $[2,8]$ it increases from $4$ to $17/2$. Alternatively the roots have product $4$, and one leaves the interval when its partner reaches $4$. There are two solutions for $4<t<5$, one at $4$ and throughout $5\le t\le17/2$, none elsewhere. At $4$ the two lists share one input.`,
    },
    log: {
      kind: "practice",
      slug: "2014-hmmt-february-algebra-3",
      answer: "72",
      solution: String.raw`All four logarithms are translates of $u=\log_2 3$. Expand $u^3-(u+1)^3-(u+2)^3+(u+3)^3$. The cubic and quadratic terms cancel, leaving $12u+18$. Hence $A=2u+3$ and $2^A=3^2\cdot8=72$.`,
    },
    fixed: {
      kind: "checkpoint",
      q: String.raw`For $x+1/x=5$, how many of $x^2$, $x-1/x$, $(x-1/x)^2$, $x^3+1/x^3$ are determined without choosing a root?`,
      answer: "2",
      solution: String.raw`The two roots are distinct and positive. Interchanging them changes the first two expressions and preserves the last two. Their fixed values are $25-4=21$ and $125-15=110$.`,
    },
    geom: {
      kind: "practice",
      slug: "2015-bmt-analysis-6",
      answer: "243",
      hints: ["Compare a term with the one equally far from the other end."],
      solution: String.raw`Write the geometric progression as $m/q^2,m/q,m,mq,mq^2$. The product of any term and its mirror is $m^2$. Thus summing the reciprocals gives $180/m^2=20$, so $m^2=9$. The product of all five terms is $m^5$, and $\lvert D\rvert=3^5=243$. Neither the common ratio nor the sign of the middle term is needed.`,
    },
    stat: {
      kind: "practice",
      problem: String.raw`For real $k$ let $S$ be the sum of the distinct real roots of $x^4-kx^3+2x^2-kx+1=0$. Find $S$ as a function of $k$.`,
      proof: true,
      solution: String.raw`Zero is impossible. Divide by $x^2$ to get $u(u-k)=0$ for $u=x+1/x$. No real input gives $0$. Thus $S=0$ for $\lvert k\rvert<2$ (empty sum), $S=k/2$ at $\lvert k\rvert=2$ and $S=k$ for $\lvert k\rvert>2$. Vieta applied directly to the quartic would include the two nonreal inputs above zero and count multiplicities.`,
    },
    pair: {
      kind: "checkpoint",
      q: String.raw`Which $d>5$ makes $(x+1)(x+d)-(x+4)(x+5)$ independent of $x$?`,
      answer: "8",
      solution: String.raw`The $x^2$ terms already cancel. Matching linear coefficients gives $1+d=4+5$, so $d=8$. The remaining difference is $8-20=-12$.`,
    },
    large: {
      kind: "example",
      slug: "2009-lehigh-math-contest-38",
      title: "An exact square hidden in four factors",
      solution: String.raw`The outside pair has sum $4017$, as does the inside pair. Put $N=2000\cdot2017=4034000$. The other product is $(2000+8)(2017-8)=N+72$. Since $1296=36^2$, the radicand is $N(N+72)+36^2=(N+36)^2$. The positive square root is $4034036$.

The small added square was a clue to look for two products whose difference was twice $36$.`,
    },
    ap: {
      kind: "practice",
      slug: "2012-arml-individual-5",
      answer: "-50",
      solution: String.raw`The missing cubic term forces the center of the progression to be zero. Write the roots as $\pm d,\pm3d$ with $d>0$. The product gives $9d^4=225$, so $d^2=5$. Expanding $(x^2-d^2)(x^2-9d^2)$ gives $j=-10d^2=-50$.`,
    },
    perturb: {
      kind: "practice",
      problem: String.raw`Can $(x-1)(x-3)(x-7)(x-10)$ be a quadratic in some monic quadratic $x^2+px+q$? Justify your answer even if the factors are rearranged.`,
      proof: true,
      solution: String.raw`Such a polynomial would be unchanged by $x\mapsto-p-x$. Its smallest and largest roots would therefore have the same sum as its middle roots. But $1+10\ne3+7$. The obstruction applies to every quadratic substitution of this form, even one obtained without first pairing factors.`,
    },
    six: {
      kind: "practice",
      slug: "2020-cmimc-algebra-and-number-theory-7",
      answer: "sqrt(25+8sqrt(3))",
      hints: ["Which three products have the same linear term?", "Compare the least possible value of the middle product with each candidate."],
      solution: String.raw`The pairs $(1,8),(2,7),(4,5)$ all sum to $9$. Put $w=(x-2)(x-7)=(x-9/2)^2-25/4$. Then the equation becomes

$$\begin{aligned}0&=(w-6)w(w+6)+48\sqrt3\\&=(w-2\sqrt3)^2(w+4\sqrt3).\end{aligned}$$

To find the factorization try $w=c\sqrt3$, giving $c^3-12c+16=0$ with the small root $2$. The root $-4\sqrt3$ lies below $-25/4$ and is impossible. The double root $2\sqrt3$ gives two distinct inputs whose difference is $2\sqrt{25/4+2\sqrt3}=\sqrt{25+8\sqrt3}$.`,
    },
    fractions: {
      kind: "practice",
      slug: "2018-bmt-algebra-9",
      answer: "20",
      hints: ["How do the six products change under the same reflection?", "Separate the constant part of each quotient."],
      solution: String.raw`All products are centered at $1$. With $u=(x-1)^2$ the first quotient is $(u-4)/(u-9)=1+5/(u-9)$. The others are $1+9/(u-25)$ and $1+13/(u-49)$. The constant terms cancel the right side exactly, leaving

$$\frac1{u-9}+\frac1{u-25}=\frac2{u-49}.$$

Excluding the three poles, multiply through to get $(u-17)(u-49)=(u-9)(u-25)$. The quadratic terms cancel, leaving $32u=608$, or $u=19$. Only $1+\sqrt{19}$ is positive, so $a+b=20$.`,
    },
    radcube: {
      kind: "practice",
      slug: "1963-ahsme-40",
      answer: "C",
      solution: String.raw`Let $a,b$ be the two real cube roots. Then $a-b=3$ and $18=a^3-b^3=27+9ab$, so $ab=-1$. Hence $x^2-81=(ab)^3=-1$ and $x^2=80$, choice (C). For existence choose $b$ solving $b(b+3)=-1$, set $a=b+3$ and take $x$ to be the mean of their cubes.`,
    },
    inverse: {
      kind: "practice",
      problem: String.raw`Find all real $a$ such that $(x^2+ax+1)^2=4(x^2+ax+1)+a^2-3$ has exactly three distinct real roots.`,
      proof: true,
      hints: ["What is special about the level with only one input?"],
      solution: String.raw`Write $u=x^2+ax+1$. Three roots require two different levels, one at the minimum $m=1-a^2/4$ and one strictly above. Since the two levels sum to $4$ and $m\le1$, the other level automatically works if $m$ solves the equation. Substituting gives $a^4-8a^2=0$, so $a=0$ or $a=\pm2\sqrt2$. At $0$ the two levels are $1,3$. At either of the other two parameters they are $-1,5$. In each case the lower is the minimum and the upper is reached twice.`,
    },
  },
  review: {
    title: "Review Problems",
    items: ["r3", "r6", "h2", "r9", "r10", "radcube", "h5", "r8", "r5", "r4", "r12", "h4"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["h1", "h3", "fractions", "six", "inverse"],
  },
  mixed: {
    title: "Mixed Problems",
    items: ["m1", "m2"],
  },
};
