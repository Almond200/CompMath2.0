// A3.9 · Advanced Complex Numbers and Roots of Unity — see curriculum/packets/A3.9.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.9"] = {
  title: "Advanced Complex Numbers and Roots of Unity",
  opening: { body: String.raw`Multiply the five distances from $2$ to the vertices in {{ref:fig:pentagon}}. Can we avoid finding the coordinates?

{{fig:pentagon}}

{{item:c1}}

### What you need

Recover products from roots (A3.2.4), use complex arguments (A2.20.2) and recall the three-class average (A3.7.5).` },
  sections: {
    "A3.9.1": { body: String.raw`__Builds on__ A3.2.4, A2.20.3.

If $F$ has many roots but $G$ has two, which would you rather evaluate? Let their degrees be $m,n$, their leading coefficients $a,b$, and roots $\alpha_i,\beta_j$ with multiplicities.

:::theorem reverse | Reversing a root product | product over roots
$$a^n\prod_i G(\alpha_i)=(-1)^{mn}b^m\prod_j F(\beta_j).$$
:::

__Proof.__ Both sides contain $a^nb^m$. Every remaining factor on the left is $\alpha_i-\beta_j$. Reversing all $mn$ factors gives the sign. Repetitions and zero factors need no exception. $\square$

{{item:e1}}

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}` },
    "A3.9.2": { body: String.raw`__Builds on__ A3.9.1, A3.3.4.

The product of $1-z$ over all $n$th roots vanishes. What if the root one is omitted? Divide $X^n-1$ by $X-1$ first. Evaluating the quotient at one gives $n$. Now move the evaluation to $1+h$.

$$\prod_{z\ne1}\left(1+\frac h{1-z}\right)=\frac{(1+h)^n-1}{nh}.$$

Here and throughout this calculation $z$ runs over $n$th roots. The quotient is a polynomial after cancellation. Comparing linear and quadratic coefficients gives the reciprocal sum $S=(n-1)/2$ and the pair sum $B=(n-1)(n-2)/6$. The sum of reciprocal squares is $S^2-2B$.

{{item:e3}}

{{item:e4}}

### Practice

{{item:p3}}

{{item:p4}}` },
    "A3.9.3": { body: String.raw`__Builds on__ A3.7.5, A3.9.2.

Four samples cannot distinguish $x$ and $x^5$ at fourth roots of unity. What do they measure exactly? Let $\omega$ be a primitive $n$th root, meaning its least positive power giving one is $n$. Put $P(x)=\sum a_kx^k$.

:::theorem filter | Weighted extraction | roots-of-unity filter
For nonzero complex $c$ define
$$B_r=\frac1n\sum_{j=0}^{n-1}\omega^{-rj}P(c\omega^j).$$
Then $B_r=\sum_{k\equiv r\bmod n}a_kc^k$ and $P(c\omega^j)=\sum_{r=0}^{n-1}B_r\omega^{jr}$.
:::

__Proof.__ In the average each term has multiplier the mean of powers of $\omega^{k-r}$. It is one if the base is one and zero otherwise by geometric summation. Regrouping the surviving terms proves the inverse. $\square$

{{item:e5}}

{{item:e6}}

{{item:c2}}

### Practice

{{item:p5}}

{{item:p6}}` },
    "A3.9.4": { body: String.raw`__Builds on__ A3.5.3, A2.20.2.

Under $w=(az+b)/(cz+d)$ with $ad-bc\ne0$, where does a circle go? Write its real equation as $A|z|^2+2\Re(Bz)+C=0$. This also describes a line for $A=0$, $B\ne0$. Set $U=dw-b,V=a-cw$. Substitute $z=U/V$ and multiply by $|V|^2$.

$$A|U|^2+2\Re(BU\bar V)+C|V|^2=0.$$

Only a squared modulus, linear terms and a constant remain. Complete the square if the quadratic coefficient is nonzero. For $c\ne0$ that coefficient equals $|c|^2$ times the original left side at $-d/c$. Thus a circle through the pole gives a line. Always remove $w=a/c$ when $c\ne0$ since the inverse fails there.

{{item:e7}}

{{fig:image}}

{{item:e8}}

{{fig:hole}}

### Practice

{{item:p7}}

{{item:p8}}` },
    "A3.9.5": { body: String.raw`__Builds on__ A3.6.5, A3.9.3, A2.21.5.

Suppose position $j$ adds the old entry at position $j+1$ modulo $n$, as in {{ref:fig:ring}}. Which lists keep their shape?

{{fig:ring}}

The list with entries $\omega^{rj}$ is multiplied by $1+\omega^r$. Every initial list $u_j$ is a unique combination of these lists by {{ref:filter}}, with coefficients $b_r=\sum_j u_j\omega^{-rj}/n$. Applying the average to any zero combination forces every coefficient zero, proving independence. After $k$ steps multiply each coefficient by $(1+\omega^r)^k$ and reconstruct.

{{item:e9}}

{{item:e10}}

### Practice

{{item:p9}}

{{item:p10}}` },
  },
  close: { body: String.raw`### What this chapter established

{{ref:reverse}} exchanges the two root lists. {{ref:filter}} recovers class totals and separates a cyclic update into independent lists.

### Choosing a representation

For a product evaluate on the shorter list. For a sum ask which exponents must survive. For a locus check the inverse at every candidate.

### Where this goes next

A3.10 asks which other targets can be known from exactly the same samples.

### Reference cards

[[roots-of-unity]] summarizes the geometric sum. [[complex-modulus-argument]] relates products to distances.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: "What is the product?",
      answer: "31",
      solution: String.raw`The vertices are the roots of $z^5-1$. Evaluate at two and take the modulus to obtain $31$.`
    },
    "e1": {
      kind: "example",
      problem: String.raw`Multiply $z^2+1$ over $z^5=2$.`,
      title: "A shorter product",
      solution: String.raw`The two roots of the sampled quadratic are $i,-i$. Reversing gives $(i-2)(-i-2)=5$. Pairing the original conjugates would still require their real parts.`
    },
    "e2": {
      kind: "example",
      problem: String.raw`Multiply $3z-6$ over $z^3=1$.`,
      title: "Leading factors and sign",
      solution: String.raw`Pull out $3^3$. The remaining factors are $z-2$, giving $-(2^3-1)$ since the degree is odd. Thus $-189$.`
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Multiply $z-3$ over $z^4=1$.`,
      answer: "80",
      solution: String.raw`The sign is positive, giving $3^4-1=80$.`
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Multiply $(z-1)^2$ over $z^3=4$.`,
      answer: "9",
      solution: String.raw`The sign disappears on squaring. The result is $(1-4)^2=9$.`
    },
    "e3": {
      kind: "example",
      problem: String.raw`Compare squares and absolute squares for $n=5$.`,
      title: "Two different squares",
      solution: String.raw`Here $S=B=2$, so the square sum is zero. Write $w=1/(1-z)$. Since $\bar z=1/z$, $\bar w=1-w$. Thus $|w|^2=w-w^2$, summing to two. Cancellation cannot occur among positive distances.`
    },
    "e4": {
      kind: "example",
      problem: String.raw`Can we replace every denominator by $1+z$?`,
      title: "A parity obstruction",
      solution: String.raw`At even order $-1$ is included and gives a pole. At odd order negating the roots gives roots of $X^n+1$, so the product of $1+z$ over all original roots is $2$.`
    },
    "p3": {
      kind: "practice",
      problem: String.raw`For $n=7$ find $S$.`,
      answer: "3",
      solution: "The coefficient gives three."
    },
    "p4": {
      kind: "practice",
      problem: String.raw`For $n=4$ find the sum of reciprocal squares excluding one.`,
      answer: "1/4",
      solution: String.raw`The coefficients give $9/4-2=1/4$.`
    },
    "e5": {
      kind: "example",
      problem: String.raw`What does doubling the radius tell us for $P=ax+bx^5$ at order four?`,
      title: "Changing the weights",
      solution: String.raw`The first reading is $a+b$ at unit radius. The new one is $2a+32b$. Subtract twice the first to recover $30b$.`
    },
    "e6": {
      kind: "example",
      problem: "What about rotating by a quarter turn at unit radius?",
      title: "Changing only the order",
      solution: String.raw`Now $c=i$ and the reading is $i(a+b)$. The samples are merely permuted, so no new information appears.`
    },
    "c2": {
      kind: "checkpoint",
      q: String.raw`Does knowing all fourth-root samples always determine $a_0$ for degree at most four?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`Adding $x^4-1$ changes the constant without changing a sample. Four measurements recover four class totals, leaving one ambiguity.`
    },
    "p5": {
      kind: "practice",
      problem: String.raw`Sum coefficients at multiples of four in $(1+x)^8$.`,
      answer: "72",
      solution: String.raw`They are $1,70,1$, totaling $72$.`
    },
    "p6": {
      kind: "practice",
      problem: String.raw`At order three and $c=2$ find $B_1$ for $x+x^4+x^7$.`,
      answer: "146",
      solution: String.raw`All terms survive with weights $2,16,128$, giving $146$.`
    },
    "e7": {
      kind: "example",
      problem: String.raw`Map $|z|=1$, $z\ne1$, by $w=1/(1-z)$.`,
      title: "A perpendicular bisector",
      solution: String.raw`The inverse gives $|w-1|=|w|$, a distance equality. Squaring gives $\Re w=1/2$, and every point there is nonzero so the inverse works. See {{ref:fig:image}}.`
    },
    "e8": {
      kind: "example",
      problem: "Map the imaginary axis by the same rule.",
      title: "A missing point",
      solution: String.raw`The condition $\Re(1-1/w)=0$ becomes $|w|^2=\Re w$. This circle has center $1/2$ and radius $1/2$. Remove zero. The inverse recovers every other point. See {{ref:fig:hole}}.`
    },
    "p7": {
      kind: "practice",
      problem: String.raw`For $|z|=1$, $z\ne1$, find $\Re(2/(1-z))$ using {{ref:fig:image}}.`,
      answer: "1",
      solution: "Doubling the real part gives one."
    },
    "p8": {
      kind: "practice",
      problem: "Find the diameter of the image circle in {{ref:fig:hole}} before deletion.",
      answer: "1",
      solution: String.raw`The completed square has radius $1/2$, giving diameter one.`
    },
    "e9": {
      kind: "example",
      problem: String.raw`Start $(1,0,0)$ and recover position zero after six steps.`,
      title: "One component",
      solution: String.raw`Each coefficient is $1/3$. The two nontrivial factors $1+\omega,1+\omega^2$ have sixth power one, so the result is $(64+2)/3=22$. Equivalently expand the sixth power of identity plus shift. Only shifts by multiples of three return, giving $1+20+1$.`
    },
    "e10": {
      kind: "example",
      problem: "What if only the total matters?",
      title: "A simpler observation",
      solution: "Each old entry is counted twice. The total doubles and every nonconstant mode sums to zero. A first-order recurrence suffices as in A3.6.5."
    },
    "p9": {
      kind: "practice",
      problem: "From the same start find position zero after four steps.",
      answer: "5",
      solution: String.raw`Shifts zero and three give $1+4=5$.`
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Find the total after ten steps from $(1,2,3)$.`,
      answer: "6144",
      solution: String.raw`The initial six doubles ten times, giving $6144$.`
    },
    "r1": {
      kind: "practice",
      problem: String.raw`Multiply $1-z$ over nonidentity seventh roots.`,
      answer: "7",
      solution: "Evaluate the geometric polynomial at one to get seven."
    },
    "r2": {
      kind: "practice",
      problem: String.raw`Find the real part of $1/(1-i)$.`,
      answer: "1/2",
      solution: String.raw`Rationalizing gives $1/2$.`
    },
    "r3": {
      kind: "practice",
      problem: String.raw`Sum $z^6$ over fourth roots.`,
      answer: "0",
      solution: "Four does not divide six, so zero."
    },
    "r4": {
      kind: "practice",
      problem: String.raw`Multiply $2-z$ over $z^3=5$.`,
      answer: "3",
      solution: String.raw`Evaluation gives $8-5=3$.`
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Find the sum of reciprocal squares for $n=3$ as in A3.9.2.`,
      answer: "1/3",
      solution: String.raw`The answer is $1-2/3=1/3$.`
    },
    "r6": {
      kind: "practice",
      problem: String.raw`Find $B_0$ at $c=-1$, order three, for $1+2x^3+3x^6$.`,
      answer: "2",
      solution: String.raw`Substitute the signed weights for $1-2+3=2$.`
    },
    "r7": {
      kind: "practice",
      problem: String.raw`What is the order of $i^{14}$?`,
      answer: "2",
      solution: String.raw`It is $-1$, of order two.`
    },
    "r8": {
      kind: "practice",
      problem: String.raw`Find the coefficient sum in class two modulo four for $(1+x)^6$.`,
      answer: "16",
      solution: String.raw`Add $15$ and $1$ for $16$.`
    },
    "r9": {
      kind: "practice",
      problem: String.raw`Multiply $z^2+1$ over $z^4=2$.`,
      answer: "1",
      solution: String.raw`Each of $\pm i$ contributes $-1$, giving one.`
    },
    "r10": {
      kind: "practice",
      problem: String.raw`Sum $1/(1-z)$ over the ten nonidentity eleventh roots.`,
      answer: "5",
      solution: "The linear coefficient gives five."
    },
    "r11": {
      kind: "practice",
      problem: String.raw`For $T(z)=1/(1-z)$ compute $T^3(2)$.`,
      answer: "2",
      solution: String.raw`The orbit goes to $-1,1/2,2$, avoiding the pole.`
    },
    "r12": {
      kind: "practice",
      problem: String.raw`For $n=5$ find the sum of all $B_r$ if $c=1$, $P=(1+x)^7$.`,
      answer: "128",
      solution: String.raw`The inverse at index zero gives $P(1)=128$.`
    },
    "h1": {
      kind: "practice",
      problem: String.raw`Find $\prod_{z^6=1}(3-z^2)$.`,
      answer: "676",
      hints: ["How many distinct squares occur?"],
      solution: String.raw`Each cube root occurs twice. Evaluate $(3^3-1)^2=676$.`
    },
    "h2": {
      kind: "practice",
      problem: String.raw`Sum $1/|1-z|^2$ over nonidentity seventh roots.`,
      answer: "4",
      hints: ["How does conjugation change the reciprocal?"],
      solution: String.raw`Subtract the ordinary square sum $9-10=-1$ from the reciprocal sum $3$, giving four.`
    },
    "h3": {
      kind: "practice",
      problem: String.raw`Find the sum of coefficients at multiples of four in $(1+x)^{16}$.`,
      answer: "16512",
      hints: ["What is the fourth power of each nonreal base?"],
      solution: String.raw`Average $2^{16},0,(1+i)^{16},(1-i)^{16}$ to get $16512$.`
    },
    "h4": {
      kind: "practice",
      slug: "2024-aime-ii-13",
      answer: "321",
      hints: ["Which polynomial has fewer roots?"],
      solution: String.raw`The sampled quadratic has roots $1\pm i$. Reversal gives $|(1+i)^{13}-1|^2$. Since $(1+i)^{12}=-64$, the norm is $65^2+64^2=8321$, with remainder $321$.`
    },
    "h5": {
      kind: "practice",
      slug: "2024-smt-algebra-9",
      answer: "1030301/2",
      hints: ["How often does one difference occur?"],
      solution: String.raw`Each difference modulo $n=101$ occurs $n$ times. For odd $n$, expand $T_n(-1+h)-1$. Its constant is $-2$ and its linear coefficient is $n^2$. Indeed the recurrence gives linear coefficients $L_0=0,L_1=1$ and $L_{k+1}=2(-1)^k-2L_k-L_{k-1}$, so $L_k=(-1)^{k-1}k^2$ by substitution.

By A3.8.4 the linear coefficient divided by the constant is the sum of $1/(-1-\cos(2\pi j/n))$, counting repetitions. Negate and multiply by $n$ to get $101^3/2=1030301/2$. Even order would introduce a pole.`
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Find the product of $z+2$ over $z^5=1$.`,
      answer: "33",
      solution: String.raw`Evaluate at $-2$ and change sign five times for $33$.`
    },
    "m2": {
      kind: "practice",
      problem: String.raw`A degree-five polynomial has coefficients $a_j$. At fourth roots its class-one total is $5$, and at twice those roots the weighted total is $40$. Find $a_5$.`,
      answer: "1",
      solution: String.raw`Subtract twice the first equation from the second. Then $30a_5=30$, giving one.`
    },
  },
  review: { title: "Review Problems", items: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10", "r11", "r12"] },
  challenge: { title: "Challenge Problems", items: ["h1", "h2", "h3", "h4", "h5"] },
  mixed: { title: "Mixed Problems", items: ["m1", "m2"] },
};
