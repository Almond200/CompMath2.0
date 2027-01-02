// New curriculum, Number Theory II, Chapter N2.8: Advanced Diophantine Equations and Bounds
// (number-theory-2/N2.8). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/N2.8.md
// (batch plan: curriculum/batches/B22-number-theory-ii-squares-and-diophantine-equations.md). Markup as in number-theory-2/n2.01.js.
// Every number is checked by tools/curriculum/verify/n2_08.py (exhaustive search inside proved bounds); the figures by figures/n2_08.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-2/N2.8"] = {
  title: "Advanced Diophantine Equations and Bounds",
  opening: {
    body: String.raw`{{item:open-xy}}

An equation in integers has no general formula. What it usually has is a shape, and each shape has a tool. A product equal to a fixed number is finished by listing divisors. A linear equation is finished by one solution and a step. A size bound turns an infinite search into a short list. A congruence rules a whole family out at once. This chapter is about recognizing the shape, and about the one question that separates a guess from a solution: are these all the solutions?

Every solution here ends with a completeness check. When a transformation is reversible, the solutions of the new equation are exactly the solutions of the old one. When it is not, the survivors must be tested in the original equation. When a search is cut short, a bound must say why nothing lies beyond it.

### What you need

- Factoring and divisor counts (N1.2, N1.4); Simon's factoring trick and the solution of $ax+by=c$ (N1.8).
- Congruences and square residues (N2.1, N2.6); valuations (N2.5).
- Differences and sums of two squares (N2.7.1, N2.7.2).`
  },
  sections: {
    "N2.8.1": {
      body: String.raw`An equation with reciprocals becomes a product equation once the denominators are cleared and the result is factored. The standard case is
$$\frac1x+\frac1y=\frac1n,$$
with $n$ a fixed positive integer. Multiply by $nxy$: $ny+nx=xy$, that is, $xy-nx-ny=0$. Adding $n^2$ to both sides factors the left side:
$$(x-n)(y-n)=n^2.$$
Each step can be undone as long as $x,y\ne0$, so the two equations have the same solutions with $x,y\ne0$.

:::theorem thm-recip | Reciprocal sums | ; reciprocal equation $1/x+1/y=1/n$
Let $n$ be a positive integer.

1. The solutions of $\frac1x+\frac1y=\frac1n$ in positive integers are $x=n+d$, $y=n+\frac{n^2}d$, one for each positive divisor $d$ of $n^2$. There are $\tau\left(n^2\right)$ of them.
2. The solutions in nonzero integers are these together with $x=n-d$, $y=n-\frac{n^2}d$ for each positive divisor $d\ne n$ of $n^2$. There are $2\tau\left(n^2\right)-1$ of them.
:::

__Proof.__ For positive solutions, $\frac1x<\frac1n$, so $x>n$, and likewise $y>n$. So $x-n$ and $y-n$ are positive divisors of $n^2$ with product $n^2$, and each positive divisor $d$ gives one solution. For integer solutions, $x-n$ and $y-n$ can also both be negative: $x-n=-d$, $y-n=-\frac{n^2}d$. This gives nonzero $x$ and $y$ except when $d=n$, which gives $x=y=0$. That one pair is not a solution, so it is removed. $\square$

{{fig:recip6}}

{{ref:fig:recip6}} shows the case $n=6$: $36$ has $9$ divisors, so there are $9$ positive solutions. The positivity step, $x>n$, is the part that is easy to forget. Without it the negative factor pairs must be checked one by one, as in the second example.

{{item:c-recip12}}

{{item:ex-hmmt98}}

{{item:ex-lehigh20}}

### Practice

{{item:p-bmt19}}

{{item:p-lehigh15}}

{{item:p-smt18}}`
    },
    "N2.8.2": {
      body: String.raw`The equation $ax+by=n$ with $\gcd(a,b)=1$ was solved in Chapter N1.8: from one solution $(x_0,y_0)$, all solutions are $x=x_0+bt$, $y=y_0-at$. With coins, stamps or packages, the unknowns cannot be negative, and the question changes from "which solutions?" to "which totals are possible at all?"

Fix coprime positive integers $a$ and $b$, and call $n$ __representable__ if $n=ax+by$ with $x,y\ge0$. Sort the numbers by their remainder modulo $a$. Adding $a$ keeps a number representable, so once a remainder class contains a representable number, everything above it in that class is representable too. The question is where each class starts.

:::theorem thm-frob | Two coins | ; Frobenius number; coin problem
Let $a,b$ be coprime positive integers. The largest integer that is not of the form $ax+by$ with $x,y\ge0$ is
$$ab-a-b.$$
Exactly $\frac{(a-1)(b-1)}2$ positive integers are not of this form.
:::

__Proof.__ The numbers $0,b,2b,\dots,(a-1)b$ have different remainders modulo $a$, since $a\mid ib-jb$ forces $a\mid i-j$. So each remainder class modulo $a$ contains exactly one of them, say $rb$. In that class, $rb$ is representable, so everything $rb,rb+a,rb+2a,\dots$ is too. Nothing smaller in the class is: a representation $ax+by$ in the class of $rb$ has $by\equiv rb\pmod a$, so $y\equiv r\pmod a$ and $y\ge r$, and then $ax+by\ge rb$.

So in the class of $rb$ the numbers that are not representable are $rb-a,rb-2a,\dots$, down to the last positive one. The largest of them over all classes comes from the largest $r=a-1$: it is $(a-1)b-a=ab-a-b$. The class of $rb$ has $\left\lfloor\frac{rb}a\right\rfloor$ positive numbers below $rb$. Summing over $r=0,\dots,a-1$ and pairing $r$ with $a-r$ (the two floors add up to $b-1$, since $rb/a$ is not an integer for $0<r<a$) gives $\frac{(a-1)(b-1)}2$. $\square$

{{fig:frob58}}

{{ref:fig:frob58}} draws the proof for $a=5$, $b=8$: the five columns start at $0,16,32,8,24$, and the last gap is $40-5-8=27$. There are $\frac{4\cdot7}2=14$ gaps in all.

With three or more coin values there is no formula. The method of the proof still works: choose one value $a$, find the smallest representable number in each class modulo $a$, and the answer is the largest of these minus $a$.

{{item:c-frob}}

{{item:ex-mcnugget}}

{{item:ex-coinland}}

{{item:ex-smt23}}

### Practice

{{item:p-smt12}}

{{item:p-aime12}}

{{item:p-umd26}}

{{item:p-pumac13}}`
    },
    "N2.8.3": {
      body: String.raw`Some equations have infinitely many solutions, and the work is to generate them. The model is __Pell's equation__
$$x^2-Dy^2=1,$$
where $D$ is a positive integer that is not a square. (If $D=m^2$, then $(x-my)(x+my)=1$ has only $x=\pm1$, $y=0$.) For $D=2$, a short search finds $(3,2)$: $9-8=1$. The key is to write a solution as the number $x+y\sqrt D$. Its __norm__ is $\left(x+y\sqrt D\right)\left(x-y\sqrt D\right)=x^2-Dy^2$, and norms multiply.

:::theorem thm-norm | Norms multiply | Brahmagupta's identity
For integers $a,b,c,d$ and any $D$,
$$\begin{aligned}\left(a^2-Db^2\right)\left(c^2-Dd^2\right)&=(ac+Dbd)^2\\&\quad-D(ad+bc)^2.\end{aligned}$$
:::

__Proof.__ Expand both sides; each equals $a^2c^2+D^2b^2d^2-Da^2d^2-Db^2c^2$. In terms of $\sqrt D$, the identity says that $\left(a+b\sqrt D\right)\left(c+d\sqrt D\right)=(ac+Dbd)+(ad+bc)\sqrt D$ has norm equal to the product of the two norms. For $D=-1$ this is the identity of Section N2.7.2. $\square$

:::theorem thm-pell | Generating solutions | ; Pell's equation
If $(x_1,y_1)$ is a solution of $x^2-Dy^2=1$ in positive integers, then so is every $(x_k,y_k)$ defined by
$$\begin{gathered}x_k+y_k\sqrt D=\left(x_1+y_1\sqrt D\right)^k,\\k=1,2,3,\dots\end{gathered}$$
These solutions are all different and increase, and they satisfy
$$x_{k+1}=x_1x_k+Dy_1y_k,\qquad y_{k+1}=y_1x_k+x_1y_k.$$
:::

__Proof.__ The recurrence is the multiplication $\left(x_k+y_k\sqrt D\right)\left(x_1+y_1\sqrt D\right)$ written out, and by {{ref:thm-norm}} the product has norm $1\cdot1=1$. Since all numbers involved are positive, $x_{k+1}>x_k$ and $y_{k+1}>y_k$. $\square$

{{fig:pell2}}

For $D=2$, starting from $3+2\sqrt2$: $(3+2\sqrt2)^2=17+12\sqrt2$, then $99+70\sqrt2$, then $577+408\sqrt2$. {{ref:fig:pell2}} shows the first points; they lie ever closer to the line $y=x/\sqrt2$, which is why Chapter N2.9 meets them again as approximations to $\sqrt2$.

__Generation is not completeness.__ {{ref:thm-pell}} produces infinitely many solutions; it does not say that there are no others. For $D=2$ there are none, by a descent. If $x^2-2y^2=1$ with $y\ge1$, then $(x',y')=(3x-4y,\,3y-2x)$ is again a solution (multiply by $3-2\sqrt2$, which has norm $1$), and one checks from $x^2=2y^2+1$ that $0\le y'<y$ and $x'>0$. Repeating reaches $y=0$, that is, $(1,0)$, in finitely many steps; reversing the steps shows that $(x,y)$ was a power of $3+2\sqrt2$. For general $D$, the same is true with $x_1+y_1\sqrt D$ the smallest solution, the __fundamental solution__. That fact, and the way to find the fundamental solution, belong to Chapter N2.9 and Number Theory III; here it is quoted, not used without saying so.

__Congruences restrict.__ The equation $x^2-Dy^2=-1$ (the negative Pell equation) can be impossible. Modulo any prime $p\mid D$ it says $x^2\equiv-1$, which needs $p=2$ or $p\equiv1\pmod4$ (N2.6.3). So $x^2-3y^2=-1$ has no solutions, while $x^2-2y^2=-1$ has $(1,1)$ and $(7,5)$.

{{item:c-pell2}}

{{item:ex-lehigh04}}

{{item:ex-pell3}}

{{item:c-negpell}}

### Practice

{{item:p-pell6}}

{{item:p-pell3}}

{{item:p-pellcount}}`
    },
    "N2.8.4": {
      body: String.raw`When an equation is symmetric in its unknowns, order them: assume $x\le y\le z$. Then the smallest unknown is usually trapped. In $\frac1x+\frac1y+\frac1z=1$ with $x\le y\le z$, the largest term is $\frac1x$, so $1\le\frac3x$ and $x\le3$; also $x\ge2$. Each value of $x$ leaves a two-variable equation, which Section N2.8.1 finishes, and the solutions are $(3,3,3)$, $(2,4,4)$ and $(2,3,6)$.

The pattern has three parts, and a complete solution needs all three.

1. __Order.__ Assume an order on the unknowns, and remember to count the rearrangements at the end.
2. __Bound.__ Find a bound on the smallest unknown, from the fact that the other terms cannot make up the difference.
3. __Cover.__ For each case under the bound, solve completely, often by factoring. The cases together must cover every possibility.

A second kind of bound traps a polynomial between consecutive powers. If $k^3<P(k)<(k+1)^3$ for all large $k$, then $P(k)$ is never a cube for large $k$, and only the small $k$ remain. The same argument with squares appeared in Section N2.7.1.

{{item:c-egypt}}

{{item:ex-pumac11}}

{{item:ex-box}}

{{item:ex-smt22}}

### Practice

{{item:p-pumac23}}

{{item:p-ahsme69}}

{{item:p-pumac09}}`
    },
    "N2.8.5": {
      body: String.raw`A __reversible transformation__ turns an equation into an equivalent one: every step can be undone, so the two have exactly the same solutions. Then solving the new equation, which may be a divisor list, solves the old one with no further checking. The standard case is Simon's factoring trick from Chapter N1.8.

:::theorem thm-sfft | Completing the product | Simon's factoring trick
For integers $a,b,c$,
$$\begin{aligned}&xy+ax+by=c\\&\quad\iff(x+b)(y+a)=c+ab.\end{aligned}$$
So when $c+ab\ne0$, the integer solutions correspond one to one to the ordered factorizations $c+ab=uv$ with $u,v$ integers, by $x=u-b$, $y=v-a$.
:::

__Proof.__ Expand: $(x+b)(y+a)=xy+ax+by+ab$. Adding $ab$ to both sides is reversible. $\square$

For example, $xy+x+y=11$ becomes $(x+1)(y+1)=12$, and the positive solutions come from factor pairs of $12$ with both factors at least $2$: $(2,6),(3,4),(4,3),(6,2)$, so $(x,y)=(1,5),(2,3),(3,2),(5,1)$.

Three things can go wrong, and each is a check to make.

- __Signs.__ Over all integers, negative factor pairs count too. Decide which signs are possible before listing.
- __A zero right side.__ If $c+ab=0$, the equation says $x=-b$ or $y=-a$: two whole lines of solutions. For instance $xy+2x+3y=-6$ means $(x+3)(y+2)=0$.
- __Constraints from elsewhere.__ When the factored equation is one of several conditions, each candidate must satisfy the others. A congruence often cuts the list first: $(x+1)(y+1)=12$ with $x$ and $y$ both even needs two odd factors of $12$, and there are none.

The same idea works for equations that are not linear in $x$ and $y$ separately, such as $y^2+3x^2y^2=30x^2+517$, where the factored form uses $x^2$ and $y^2$ as the unknowns.

{{item:c-11}}

{{item:ex-duke16}}

{{item:ex-amc01}}

{{item:ex-aime87}}

### Practice

{{item:p-umd14}}

{{item:p-amc08}}

{{item:p-ahsme77}}

{{item:p-umd23}}

{{item:p-aime97}}`
    },
    "N2.8.6": {
      body: String.raw`This section reuses the shift of Section N2.8.1 for unequal numerators and for counting questions.

For $\frac ax+\frac by=c$ with positive integers $a,b,c$, multiply by $xy$ and then by $c$:
$$\begin{aligned}&c^2xy-bcx-acy=0\\&\quad\iff(cx-a)(cy-b)=ab.\end{aligned}$$
The new unknowns $cx-a$ and $cy-b$ must be divisors of $ab$, but not every divisor pair works: $cx-a\equiv-a\pmod c$ and $cy-b\equiv-b\pmod c$. So the method is the same as in {{ref:thm-recip}}, with two extra checks.

1. __Signs.__ For positive $x,y$: $\frac ax<c$, so $cx-a>0$, and likewise $cy-b>0$. Only positive divisor pairs remain.
2. __Congruences.__ Keep only the pairs $(u,v)$ with $uv=ab$, $u\equiv-a$ and $v\equiv-b\pmod c$; then $x=\frac{u+a}c$ and $y=\frac{v+b}c$ are integers.

Counting questions turn into divisor counting. The number of ordered positive solutions of $\frac1x+\frac1y=\frac1n$ is $\tau\left(n^2\right)$, which is odd, and the unordered count is $\frac{\tau\left(n^2\right)+1}2$, since exactly one solution has $x=y$.

{{item:ex-ahsme93}}

{{item:ex-aime96}}

### Practice

{{item:p-amc15}}

{{item:p-count15}}

{{item:p-congr}}`
    },
    "N2.8.7": {
      body: String.raw`When unknowns appear in exponents, the solutions are usually few, and the work is to prove that the list is complete. Three tools do most of it.

1. __Congruences rule out classes.__ A power of $3$ is $1$ or $3$ modulo $8$; a power of $2$ from $2^3$ on is $0$ modulo $8$. Checking small moduli first splits the exponents by parity or residue.
2. __Factoring a difference of squares.__ If $c^2-m=2^n$ or $3^{2k}-1=2^n$, factor the left side. Two factors whose product is a power of a prime are both powers of that prime, and their difference is known, which leaves very few cases.
3. __Size.__ Two powers of $2$ that differ by $2$ are $2$ and $4$. Two numbers whose product is fixed are bounded. Bounding the exponents leaves a finite search, which must then be finished completely.

For example, $3^m=2^n+1$ in positive integers. Modulo $3$, $2^n\equiv-1$, so $n$ is odd. If $n=1$, then $m=1$. If $n\ge3$, then $3^m\equiv1\pmod8$, and since a power of $3$ is $3$ modulo $8$ when the exponent is odd, $m=2k$ is even. Then $\left(3^k-1\right)\left(3^k+1\right)=2^n$, and the two factors are powers of $2$ that differ by $2$: they are $2$ and $4$, so $k=1$, $m=2$, $n=3$. The solutions are $(1,1)$ and $(2,3)$.

Keep the necessary conditions apart from the solution. "$m$ must be even" is a necessary condition. The solution set is only known once every survivor has been tested and every case has been closed.

{{item:c-27}}

{{item:ex-smt18}}

{{item:ex-pumac12}}

### Practice

{{item:p-lehigh03}}

{{item:p-umd10}}

{{item:p-ahsme62}}

{{item:p-umd25}}

{{item:p-hmmt01}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- $\frac1x+\frac1y=\frac1n$ is $(x-n)(y-n)=n^2$: $\tau\left(n^2\right)$ positive solutions and $2\tau\left(n^2\right)-1$ nonzero integer ones ({{ref:thm-recip}}).
- With coprime coins $a$ and $b$, every amount above $ab-a-b$ can be paid, and exactly $\frac{(a-1)(b-1)}2$ amounts cannot ({{ref:thm-frob}}). With more coins, find the first payable amount in each remainder class.
- Norms multiply ({{ref:thm-norm}}), so one solution of $x^2-Dy^2=1$ generates infinitely many ({{ref:thm-pell}}). Completeness is a separate claim, proved here for $D=2$ by descent.
- Ordering the unknowns bounds the smallest one; a polynomial trapped between consecutive powers is not a power.
- A reversible transformation such as $(x+b)(y+a)=c+ab$ ({{ref:thm-sfft}}) gives all solutions at once; watch the signs and a zero product.
- Equations with exponents are closed by congruences, factoring and size, in that order.

### Signals to look for

- Reciprocals of unknowns: clear denominators and shift, $(x-n)(y-n)=n^2$ or $(cx-a)(cy-b)=ab$.
- "Largest amount that cannot be made": remainder classes modulo one of the values.
- $x^2-Dy^2=1$, or a condition that becomes one (two consecutive triangular numbers, a near-square): look for one small solution and multiply.
- Symmetric equations in three or more unknowns: order them and bound the smallest.
- $xy+ax+by=c$, or two such equations together: factor, then check the other conditions.
- Powers with unknown exponents: reduce modulo $3$, $4$, $8$ first, then factor a difference of squares.

### Where this goes next

Chapter N2.9 finds the fundamental solution of Pell's equation with continued fractions and uses Pell equations for triangular squares and similar questions. Number Theory III proves that the fundamental solution generates every solution and returns to coin problems and harder bounds.

### Reference cards

- [[sfft]] Completing a product, as in $(x+b)(y+a)=c+ab$.
- [[chicken-mcnugget]] The largest amount that two coprime coins cannot pay.
- [[pell-equation]] One solution of $x^2-Dy^2=1$, which generates infinitely many.
- [[coins-and-prices]] Totals made from items of fixed values.`
  },
  items: {
    "open-xy": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of positive integers $(x,y)$ satisfy $xy=2x+3y$?`,
      answer: "4",
      solution: String.raw`$xy-2x-3y=0$ becomes $(x-3)(y-2)=6$ ({{ref:thm-sfft}}). With $x,y$ positive, $x-3\ge-2$ and $y-2\ge-1$, so a negative factor pair would need $(x-3)(y-2)\le2$; it cannot reach $6$. The positive pairs $1\cdot6$, $2\cdot3$, $3\cdot2$, $6\cdot1$ give $(4,8)$, $(5,5)$, $(6,4)$, $(9,3)$: $4$ solutions.`
    },
    "c-recip12": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of positive integers $(x,y)$ satisfy $\frac1x+\frac1y=\frac1{12}$?`,
      answer: "15",
      solution: String.raw`By {{ref:thm-recip}}, the count is $\tau\left(144\right)=\tau\left(2^4\cdot3^2\right)=5\cdot3=15$.`
    },
    "ex-hmmt98": {
      kind: "example", slug: "1998-hmmt-february-algebra-6",
      title: "Unordered solutions",
      solution: String.raw`By {{ref:thm-recip}}, $(a-6)(b-6)=36$ with both factors positive. The pairs with $a\le b$ use $a-6\le\sqrt{36}=6$: the divisors $1,2,3,4,6$ give $(7,42)$, $(8,24)$, $(9,18)$, $(10,15)$, $(12,12)$, the points of {{ref:fig:recip6}} on one side of the diagonal. That is $5$ pairs, which is $\frac{\tau(36)+1}2$.`
    },
    "ex-lehigh20": {
      kind: "example", slug: "2020-lehigh-math-contest-18",
      title: "Negative solutions",
      solution: String.raw`$(a-24)(b-24)=576=2^6\cdot3^2$, which has $\tau=7\cdot3=21$ positive divisors. Both factors positive gives $21$ solutions. Both negative gives $21$ more, $a=24-d$, $b=24-\frac{576}d$, except $d=24$, which makes $a=b=0$. One factor positive and one negative is impossible, since the product is positive. So there are $21+20=41$ pairs, as in {{ref:thm-recip}}.`
    },
    "p-lehigh15": {
      kind: "practice", slug: "2015-lehigh-math-contest-25",
      answer: "9", prompt: "Enter the number.",
      solution: String.raw`$(x-4)(y-4)=16$, and $\tau(16)=5$. By {{ref:thm-recip}} there are $2\cdot5-1=9$ integer pairs: $(5,20),(6,12),(8,8),(12,6),(20,5)$ and $(3,-12),(2,-4),(-4,2),(-12,3)$.`
    },
    "p-smt18": {
      kind: "practice", slug: "2018-smt-general-18",
      answer: "17", prompt: "Enter the number.",
      solution: String.raw`$2018=2\cdot1009$ with $1009$ prime, so $2018^2=2^2\cdot1009^2$ has $3\cdot3=9$ divisors. By {{ref:thm-recip}} there are $2\cdot9-1=17$ integer pairs.`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-discrete-math-4",
      answer: "72", prompt: "Enter the number.",
      hints: [String.raw`With the fractions cleared, which product of two linear factors is the equation one step away from?`],
      solution: String.raw`$35(a+b)=2ab$, so $4ab-70a-70b=0$ and $(2a-35)(2b-35)=1{,}225=5^2\cdot7^2$. Both factors are positive (as in {{ref:thm-recip}}), odd, and below $2\cdot100-35=165$. With $a>b$ the pair is $(2a-35,2b-35)=(49,25)$; the pairs $(245,5)$ and $(1{,}225,\ 1)$ are too large, and $(35,35)$ has $a=b$. So $a=42$, $b=30$, and $a+b=72$.`
    },
    "c-frob": {
      kind: "checkpoint",
      q: String.raw`A game awards $4$ points or $7$ points per goal. What is the largest score that cannot be reached?`,
      answer: "17",
      solution: String.raw`$4$ and $7$ are coprime, so by {{ref:thm-frob}} the answer is $4\cdot7-4-7=17$. Indeed $18=4+7+7$, $19=4\cdot3+7$, $20=4\cdot5$ and $21=7\cdot3$, and adding $4$ reaches everything above.`
    },
    "ex-mcnugget": {
      kind: "example", slug: "2003-lehigh-math-contest-35",
      title: "Three package sizes",
      solution: String.raw`Work modulo $6$ and find the smallest total in each class. Modulo $6$, $9\equiv3$ and $20\equiv2$, so $i$ nines and $j$ twenties give $3i+2j$, which depends only on $i\bmod2$ and $j\bmod3$:
- class $0$: $0$; class $3$: one $9$; class $2$: one $20$;
- class $5$: a $9$ and a $20$, total $29$; class $4$: two $20$s, total $40$;
- class $1$: a $9$ and two $20$s, total $49$.

Each is the smallest in its class, since it uses the fewest $9$s and $20$s with the right remainders of $i$ and $j$. Adding $6$s reaches everything above each start, so the largest total that cannot be bought is $49-6=43$.`
    },
    "ex-coinland": {
      kind: "example", slug: "2023-amc-12b-16",
      title: "Coins with a common factor in pairs",
      solution: String.raw`Work modulo $6$, where $10\equiv4$ and $15\equiv3$. Smallest totals by class: $0$; $15$ (class $3$); $10$ (class $4$); $20$ (class $2$); $10+15=25$ (class $1$); $10+10+15=35$ (class $5$). Class $5$ is odd, so it needs a $15$, and then $4j\equiv2\pmod6$ needs two $10$s; so $35$ is the smallest there. Adding $6$s covers everything above each start, so the largest total that cannot be made is $35-6=29$, with digit sum $11$, choice (D).`
    },
    "ex-smt23": {
      kind: "example", slug: "2023-smt-general-19",
      title: "Counting the reachable totals",
      solution: String.raw`Bernie can add $10a+14b$ with $a,b\ge0$, and needs $1\le10a+14b\le101$. These totals are even, so write $10a+14b=2(5a+7b)$ with $1\le5a+7b\le50$. By {{ref:thm-frob}} for $5$ and $7$, every integer above $23$ is of the form $5a+7b$, and exactly $\frac{4\cdot6}2=12$ positive integers are not. So among $1,\dots,50$ there are $50-12=38$ values of $5a+7b$, and $38$ reachable IQ values.`
    },
    "p-aime12": {
      kind: "practice", slug: "2012-aime-ii-1",
      answer: "34", prompt: "Enter the number.",
      solution: String.raw`Divide by $4$: $5m+3n=503$. Modulo $3$, $5m\equiv503$ gives $2m\equiv2$, so $m\equiv1\pmod3$, $m=3t+1$, and $n=166-5t$. Both are positive for $t=0,1,\dots,33$: $34$ solutions.`
    },
    "p-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Modulo $6$: $9\equiv3$ and $10\equiv4$. Smallest totals by class: $0$, $9$ (class $3$), $10$ (class $4$), $20$ (class $2$), $9+10=19$ (class $1$), $9+20=29$ (class $5$). So the largest impossible amount is $29-6=23$, and $20<23<25$, choice (D).`
    },
    "p-pumac13": {
      kind: "practice", slug: "2013-pumac-division-a-number-theory-6",
      answer: "84", prompt: "Enter the number.",
      hints: [String.raw`Which modulus makes one of the three numbers disappear?`],
      solution: String.raw`Work modulo $13$, as in {{ref:thm-frob}}: for each remainder class find the smallest sum $17b+23c$ in it. The sums below $97$ are
$$\begin{gathered}0,17,23,34,40,46,51,57,\\63,68,69,74,80,85,86,91,92,\end{gathered}$$
with remainders $0,4,10,8,1,7,12,5,11,3,4,9,2,7,8,0,1$. Every class except $6$ appears, the last new one being class $2$ at $80$. Class $6$ first appears at $97=17\cdot3+23\cdot2$. So the largest number that cannot be expressed is $97-13=84$.`
    },
    "p-smt12": {
      kind: "practice", slug: "2012-smt-general-8",
      answer: "23", prompt: "Enter the number.",
      solution: String.raw`A team of $n$ with $h$ hamburgers pays $4h+3(n-h)=3n+h$, with $0\le h\le n$. So the possible costs are the integers from $3n$ to $4n$. For $n=6,\dots,10$ these intervals are $[18,24]$, $[21,28]$, $[24,32]$, $[27,36]$, $[30,40]$, which overlap and together cover $18$ to $40$: $23$ values.`
    },
    "c-pell2": {
      kind: "checkpoint",
      q: String.raw`The solutions of $x^2-2y^2=1$ in positive integers begin $(3,2)$, $(17,12)$, $(99,70)$, $(577,408)$. What is $x$ in the next one?`,
      answer: "3363",
      solution: String.raw`By {{ref:thm-pell}}, $x_5=3\cdot577+2\cdot2\cdot408=3{,}363$ and $y_5=2\cdot577+3\cdot408=2{,}378$. Check: $3{,}363^2-2\cdot2{,}378^2=11{,}309{,}769-11{,}309{,}768=1$.`
    },
    "ex-lehigh04": {
      kind: "example", slug: "2004-lehigh-math-contest-39",
      title: "Squaring a solution",
      solution: String.raw`Square $649+180\sqrt{13}$ ({{ref:thm-pell}}):
$$\begin{aligned}\left(649+180\sqrt{13}\right)^2&=649^2+13\cdot180^2\\&\quad+2\cdot649\cdot180\sqrt{13}\\&=842{,}401+233{,}640\sqrt{13}.\end{aligned}$$
So $a=842{,}401$, $b=233{,}640$ works, and $649<842{,}401<10^8$. This is the only answer: $649+180\sqrt{13}$ is the smallest solution, and the next power, about $1.09\cdot10^9$, is above $10^8$.`
    },
    "ex-pell3": {
      kind: "example",
      title: "Listing solutions of x² − 3y² = 1",
      problem: String.raw`Find the first four solutions of $x^2-3y^2=1$ in positive integers, and a recurrence for $x$ alone.`,
      solution: String.raw`Trying $y=1$ gives $x^2=4$, so $(2,1)$ is the smallest solution. By {{ref:thm-pell}} with $x_1+y_1\sqrt3=2+\sqrt3$:
$$x_{k+1}=2x_k+3y_k,\qquad y_{k+1}=x_k+2y_k,$$
giving $(2,1)$, $(7,4)$, $(26,15)$, $(97,56)$.

For $x$ alone: $x_{k+1}+y_{k+1}\sqrt3$ and $x_{k-1}+y_{k-1}\sqrt3$ are $\left(2+\sqrt3\right)^{\pm1}$ times $x_k+y_k\sqrt3$, and $\left(2+\sqrt3\right)+\left(2-\sqrt3\right)=4$, so $x_{k+1}=4x_k-x_{k-1}$. Check: $4\cdot26-7=97$.`
    },
    "c-negpell": {
      kind: "checkpoint",
      q: String.raw`Exactly one of these equations has a solution in integers. Which?`,
      choices: [String.raw`$x^2-3y^2=-1$`, String.raw`$x^2-6y^2=-1$`, String.raw`$x^2-5y^2=-1$`, String.raw`$x^2-7y^2=-1$`],
      answer: "C",
      solution: String.raw`For $D=3,6,7$, the prime $3$ or $7$ divides $D$ and is $\equiv3\pmod4$, so $x^2\equiv-1$ modulo that prime is impossible (N2.6.3). For $D=5$: $2^2-5\cdot1^2=-1$.`
    },
    "p-pell6": {
      kind: "practice",
      problem: String.raw`The smallest solution of $x^2-6y^2=1$ in positive integers is $(5,2)$. Find $x$ in the next solution.`,
      answer: "49", prompt: "Enter the number.",
      solution: String.raw`$\left(5+2\sqrt6\right)^2=25+24+20\sqrt6=49+20\sqrt6$ ({{ref:thm-pell}}). Check: $49^2-6\cdot20^2=2{,}401-2{,}400=1$.`
    },
    "p-pell3": {
      kind: "practice",
      problem: String.raw`List the solutions of $x^2-3y^2=1$ in positive integers in increasing order. What is $x+y$ for the fifth one?`,
      answer: "571", prompt: "Enter the number.",
      solution: String.raw`From the example, the fourth is $(97,56)$. The fifth is $x=2\cdot97+3\cdot56=362$, $y=97+2\cdot56=209$ ({{ref:thm-pell}}); check: $362^2-3\cdot209^2=131{,}044-131{,}043=1$. Since every solution is a power of $2+\sqrt3$ (quoted in the text), none was skipped. So $x+y=571$.`
    },
    "p-pellcount": {
      kind: "practice",
      problem: String.raw`For how many positive integers $n\le1{,}000$ is $2n^2+1$ a perfect square?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`$2n^2+1=m^2$ is $m^2-2n^2=1$. Its solutions with $n\ge1$ are exactly the powers of $3+2\sqrt2$ (the descent in the text), with $n=2,\ 12,\ 70,\ 408,\ 2{,}378,\ \dots$ Four of them are at most $1{,}000$.`
    },
    "c-egypt": {
      kind: "checkpoint",
      q: String.raw`How many ordered triples of positive integers $(a,b,c)$ satisfy $\frac1a+\frac1b+\frac1c=1$?`,
      answer: "10",
      solution: String.raw`The text found the sorted solutions $(3,3,3)$, $(2,4,4)$, $(2,3,6)$. They have $1$, $3$ and $6$ orderings: $10$ in all.`
    },
    "ex-pumac11": {
      kind: "example", slug: "2011-pumac-division-a-number-theory-4",
      title: "Order, bound, factor",
      solution: String.raw`Let the numbers be $a\le b\le c$ with $abc=2(a+b+c)+4$. Then $abc\le2\cdot3c+4\le10c$, so $ab\le10$.
- $a=1$: $bc=2b+2c+6$, so $(b-2)(c-2)=10$, and with $b\le c$: $(b,c)=(3,12)$ or $(4,7)$.
- $a=2$: $2bc=2b+2c+8$, so $(b-1)(c-1)=5$, and $(b,c)=(2,6)$.
- $a=3$: $b\ge3$ and $ab\le10$ force $b=3$, and then $9c=2c+16$ has no integer solution.

The sorted triples are $(1,3,12)$, $(1,4,7)$ and $(2,2,6)$, with $6$, $6$ and $3$ orderings: $15$ triples.`
    },
    "ex-box": {
      kind: "example", slug: "2015-amc-10b-25",
      title: "Volume equals surface area",
      solution: String.raw`{{fig:box}}

For the box of {{ref:fig:box}}, $abc=2(ab+bc+ca)$. Divide by $abc$: $\frac1a+\frac1b+\frac1c=\frac12$. With $a\le b\le c$, $\frac12\le\frac3a$, so $a\le6$; and $\frac1a<\frac12$, so $a\ge3$. For each $a$, the rest is a reciprocal equation (N2.8.1), solved with $a\le b\le c$:
- $a=3$: $\frac1b+\frac1c=\frac16$, $(b-6)(c-6)=36$ with $b-6\le6$: $b=7,8,9,10,12$, five triples (the points of {{ref:fig:recip6}} with $x\le y$).
- $a=4$: $\frac1b+\frac1c=\frac14$, $(b-4)(c-4)=16$ with $b-4\le4$: $b=5,6,8$, three triples.
- $a=5$: $\frac1b+\frac1c=\frac3{10}$, $(3b-10)(3c-10)=100$. Here $5\le3b-10\le10$ and $3b-10\equiv2\pmod3$, so $3b-10=5$: $(b,c)=(5,10)$, one triple.
- $a=6$: $\frac1b+\frac1c=\frac13$, $(b-3)(c-3)=9$ with $b\ge6$: only $b=c=6$, one triple.

The total is $10$, choice (B).`
    },
    "ex-smt22": {
      kind: "example", slug: "2022-smt-general-15",
      title: "Trapped between consecutive cubes",
      solution: String.raw`Compare $c=k^3+k^2+11k+1$ with $(k+1)^3=k^3+3k^2+3k+1$. The difference is $2k^2-8k=2k(k-4)$, positive for $k>4$. And $c>k^3$ always. So for $k>4$, $c$ lies strictly between $k^3$ and $(k+1)^3$ and is not a cube. Checking $k=1,2,3,4$ gives $14$, $35$, $70$, $125$, and only $125=5^3$ is a cube. (At $k=4$ the gap $2k(k-4)$ is $0$, which is exactly why $c=(k+1)^3$ there.)`
    },
    "p-pumac23": {
      kind: "practice", slug: "2023-pumac-division-a-number-theory-1",
      answer: "172", prompt: "Enter the number.",
      solution: String.raw`Factor the sum of cubes: with $a=135$ and $b=138$, $a^3+b^3=(a+b)\left(a^2-ab+b^2\right)$ and $a^2-ab+b^2=(b-a)^2+ab=9+18{,}630=18{,}639$. So $x^3=273\cdot18{,}639+1=5{,}088{,}448$. Then $170^3=4{,}913{,}000<x^3<175^3$, and a cube ending in $8$ has a root ending in $2$, so $x=172$; indeed $172^3=5{,}088{,}448$.`
    },
    "p-ahsme69": {
      kind: "practice", slug: "1969-ahsme-19",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $t=x^2y^2$, $t^2-10t+9=(t-1)(t-9)=0$, so $xy=1$ or $xy=3$. The positive pairs are $(1,1)$, $(1,3)$, $(3,1)$: $3$ pairs, choice (B).`
    },
    "p-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-number-theory-4",
      answer: "1", prompt: "Enter the number.",
      hints: [String.raw`How does $x^3-y^3$ factor? Which sign can $x-y$ have, and how large can it be?`],
      solution: String.raw`Let $d=x-y$. Then $x^3-y^3=d\left(x^2+xy+y^2\right)=d^3+3dxy$, so the equation is $(3d-1)xy=61-d^3$.

If $d\le0$, then $x^3-y^3\le0$, so $xy\le-61$ and $x<0<y$. With $u=-x>0$: $u^3+y^3=uy-61$, but $u^3+y^3\ge uy(u+y)>uy-61$. No solutions. So $d\ge1$.

Since $x^2+xy+y^2\ge0$, $d^2+3xy\ge0$, so $xy\ge-\frac{d^2}3$. For $d\ge4$, $61-d^3<0$, and $xy=\frac{61-d^3}{3d-1}\ge-\frac{d^2}3$ gives $3d^3-183\le3d^3-d^2$, that is, $d\le13$. Checking $d=1,\dots,13$, $3d-1$ divides $61-d^3$ only for $d=1$, with $xy=30$. Then $y(y+1)=30$, so $y=5$ or $y=-6$, and $x=6$ or $x=-5$. The sum of the values of $x$ is $1$.`
    },
    "c-11": {
      kind: "checkpoint",
      q: String.raw`How many ordered pairs of integers $(x,y)$, positive or not, satisfy $xy+x+y=11$?`,
      answer: "12",
      solution: String.raw`$(x+1)(y+1)=12$ ({{ref:thm-sfft}}). The number $12$ has $6$ positive divisors, so there are $6$ ordered factorizations into positive integers and $6$ into negative ones: $12$ pairs.`
    },
    "ex-duke16": {
      kind: "example", slug: "2016-duke-math-meet-individual-2",
      title: "All integer solutions",
      solution: String.raw`$ab+20a+16b=2016$ becomes $(a+16)(b+20)=2016+320=2336=2^5\cdot73$ ({{ref:thm-sfft}}). This has $6\cdot2=12$ positive divisors, and each divisor $u$ gives a solution $a=u-16$, $b=\frac{2336}u-20$, and so does each $-u$. So there are $24$ pairs.`
    },
    "ex-amc01": {
      kind: "example", slug: "2001-amc-12-21",
      title: "A chain of factored equations",
      solution: String.raw`Factor each equation: $(a+1)(b+1)=525$, $(b+1)(c+1)=147$, $(c+1)(d+1)=105$. Now $b+1$ divides $\gcd(525,147)=21$, and $c+1$ divides $\gcd(147,105)=21$, with $(b+1)(c+1)=147=7\cdot21$. So $\{b+1,c+1\}=\{7,21\}$.
- If $b+1=21$, $c+1=7$: then $a+1=25$, $d+1=15$, so $(a,b,c,d)=(24,20,6,14)$, with product $24\cdot20\cdot6\cdot14=40{,}320=8!$.
- If $b+1=7$, $c+1=21$: then $a+1=75$, $d+1=5$, giving $(74,6,20,4)$, with product $35{,}520\ne8!$.

So $a-d=24-14=10$, choice (D). The condition $abcd=8!$ was needed to choose between the two factorizations.`
    },
    "ex-aime87": {
      kind: "example", slug: "1987-aime-5",
      title: "Factoring in x² and y²",
      solution: String.raw`Move terms: $3x^2y^2+y^2-30x^2=517$. This is {{ref:thm-sfft}} with $x^2$ and $y^2$ as the unknowns: since $\left(3x^2+1\right)\left(y^2-10\right)=3x^2y^2-30x^2+y^2-10$, the equation becomes
$$\left(3x^2+1\right)\left(y^2-10\right)=507=3\cdot13^2.$$
Now $3x^2+1$ is a positive divisor of $507$ that is $\equiv1\pmod3$: $1$, $13$ or $169$. Then $1$ gives $x=0$ and $y^2=517$, not a square; $169$ gives $x^2=56$, not a square; $13$ gives $x^2=4$ and $y^2=10+39=49$. So $3x^2y^2=3\cdot4\cdot49=588$.`
    },
    "p-ahsme77": {
      kind: "practice", slug: "1977-ahsme-14",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$mn-m-n=0$ becomes $(m-1)(n-1)=1$. So $m-1=n-1=1$ or $m-1=n-1=-1$: $(2,2)$ and $(0,0)$. Two pairs, choice (B).`
    },
    "p-umd14": {
      kind: "practice", slug: "2014-umd-hsmc-part-i-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(a-10)(b-10)=100$. If both factors were negative, then $a,b<10$ and $(10-a)(10-b)\le81<100$. So both are positive, and with $a\ge b$ the pairs $(100,1),(50,2),(25,4),(20,5),(10,10)$ give $5$ solutions, choice (D).`
    },
    "p-aime97": {
      kind: "practice", slug: "1997-aime-3",
      answer: "126", prompt: "Enter the number.",
      hints: [String.raw`Which equation in the two numbers does the condition give? Which number must then divide what?`],
      solution: String.raw`With $a$ the two-digit and $b$ the three-digit number, $1000a+b=9ab$. Then $b(9a-1)=1000a$, and multiplying by $9$: $(9a-1)(9b-1000)=1000$. Since $10\le a\le99$, $9a-1$ is a divisor of $1000$ between $89$ and $890$ that is $\equiv8\pmod9$: the divisors $100,125,200,250,500$ are $1,8,2,7,5$ modulo $9$, so $9a-1=125$, $a=14$. Then $9b-1000=8$, $b=112$, and $a+b=126$.`
    },
    "p-amc08": {
      kind: "practice", slug: "2008-amc-10b-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`{{fig:floor}}

As in {{ref:fig:floor}}, the painted rectangle is $(a-2)\times(b-2)$ and is half the floor: $2(a-2)(b-2)=ab$. This gives $ab-4a-4b+8=0$, so $(a-4)(b-4)=8$. Both factors cannot be negative: each would be at least $-3$, and no two numbers from $-3,-2,-1$ multiply to $8$. With $b>a$: $(a-4,b-4)=(1,8)$ or $(2,4)$, so $(a,b)=(5,12)$ or $(6,8)$: $2$ pairs, choice (B).`
    },
    "p-umd23": {
      kind: "practice", slug: "2023-umd-hsmc-part-i-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What do the sum and the difference of the two equations look like?`],
      solution: String.raw`Adding: $ab+bc+a+c=36$, so $(a+c)(b+1)=36$. Subtracting: $ab-bc-a+c=-2$, so $(a-c)(b-1)=-2$. So $b-1$ divides $2$: $b\in\{-1,0,2,3\}$. Then $b+1$ must divide $36$, which rules out $b=-1$.
- $b=0$: $a-c=2$ and $a+c=36$: $(a,c)=(19,17)$.
- $b=2$: $a-c=-2$ and $a+c=12$: $(5,7)$.
- $b=3$: $a-c=-1$ and $a+c=9$: $(4,5)$.

Each satisfies both original equations: $3$ triples, choice (B).`
    },
    "ex-ahsme93": {
      kind: "example", slug: "1993-ahsme-19",
      title: "Unequal numerators",
      solution: String.raw`$4n+2m=mn$ becomes $(m-4)(n-2)=8$. Positivity: $\frac4m<1$ and $\frac2n<1$, so $m-4>0$ and $n-2>0$. The positive factor pairs of $8$ give $(m,n)=(5,10),(6,6),(8,4),(12,3)$: $4$ pairs, choice (D).`
    },
    "ex-aime96": {
      kind: "example", slug: "1996-aime-8",
      title: "A parity condition on the factors",
      solution: String.raw`The harmonic mean is $\frac{2xy}{x+y}=n$ with $n=6^{20}$. Then $2xy=nx+ny$, and $(2x-n)(2y-n)=n^2$ (the method of the text with $c=2$). Since $x,y>\frac n2$, both factors are positive, and since $n$ is even both factors are even. Writing them as $2u$, $2v$: $uv=\frac{n^2}4=2^{38}\cdot3^{40}$, with $39\cdot41=1{,}599$ ordered solutions. Exactly one has $x=y$, so the number with $x<y$ is $\frac{1{,}599-1}2=799$.`
    },
    "p-amc15": {
      kind: "practice", slug: "2015-amc-10a-15",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\frac{x+1}{y+1}=\frac{11x}{10y}$ gives $10y(x+1)=11x(y+1)$, so $xy+11x-10y=0$ and $(x-10)(y+11)=-110$. Since $y+11>0$, $x-10<0$, so $x-10\in\{-1,-2,-5\}$ (those are the divisors of $110$ above $-10$), giving $(x,y)=(9,99)$, $(8,44)$, $(5,11)$. Only $\frac5{11}$ has $\gcd(x,y)=1$: one fraction, choice (B).`
    },
    "p-congr": {
      kind: "practice",
      answer: "4",
      problem: String.raw`How many ordered pairs $(x,y)$ of positive integers satisfy $\frac5x+\frac8y=3$?`,
      solution: String.raw`Multiply by $3xy$ and factor, as in the text with $a=5$, $b=8$ and $c=3$:
$$(3x-5)(3y-8)=40.$$

__Signs.__ $\frac5x<3$ gives $3x-5>0$, and in the same way $3y-8>0$. So $u=3x-5$ and $v=3y-8$ are positive divisors of $40$ with $uv=40$: eight pairs.

__Congruences.__ $x$ is an integer only when $u\equiv-5\equiv1\pmod3$, and $y$ only when $v\equiv-8\equiv1\pmod3$. The divisors $1,4,10,40$ are $1$ modulo $3$, and $2,5,8,20$ are $2$. If $u\equiv1$, then $v\equiv1$ too, because $uv=40\equiv1$. So four pairs remain:

| $(u,v)$ | $(x,y)$ |
|---|---|
| $(1,40)$ | $(2,16)$ |
| $(4,10)$ | $(3,6)$ |
| $(10,4)$ | $(5,4)$ |
| $(40,1)$ | $(15,3)$ |

There are $\boxed4$.`
    },
    "p-count15": {
      kind: "practice",
      problem: String.raw`Find the smallest positive integer $n$ for which $\frac1x+\frac1y=\frac1n$ has exactly $15$ solutions in ordered pairs of positive integers.`,
      answer: "12", prompt: "Enter the number.",
      solution: String.raw`The count is $\tau\left(n^2\right)$ ({{ref:thm-recip}}). If $n=\prod p_i^{e_i}$, then $\tau\left(n^2\right)=\prod(2e_i+1)$. For $15$: either one prime with $2e+1=15$, so $n=p^7\ge128$, or two primes with exponents $2$ and $1$, so $n=p^2q\ge2^2\cdot3=12$. The smallest is $12$.`
    },
    "c-27": {
      kind: "checkpoint",
      q: String.raw`How many pairs of positive integers $(m,n)$ satisfy $3^m=2^n+7$?`,
      answer: "1",
      solution: String.raw`If $n\ge3$, then $3^m\equiv7\pmod8$, but a power of $3$ is $1$ or $3$ modulo $8$. So $n\le2$: $n=1$ gives $9=3^2$, and $n=2$ gives $11$, not a power of $3$. The only pair is $(2,1)$.`
    },
    "ex-smt18": {
      kind: "example", slug: "2018-smt-algebra-4",
      title: "A difference of squares equal to a power of 2",
      solution: String.raw`Complete the square: $(m+1)^2-36=2^n$, so $(m+1-6)(m+1+6)=2^n$, that is, $(m-5)(m+7)=2^n$. The left side is an integer, so $n\ge0$. The factors differ by $12$ and their product is a positive power of $2$, so they have the same sign, and each is a power of $2$ or the negative of one. The only powers of $2$ that differ by $12$ are $4$ and $16$: if $2^j-2^i=12$ with $i<j$, then $2^i\left(2^{j-i}-1\right)=4\cdot3$, and comparing odd parts gives $i=2$, $j=4$. So $(m-5,m+7)=(4,16)$, giving $m=9$, or $(-16,-4)$, giving $m=-11$. Both have $2^n=64$, $n=6$. The pairs are $(9,6)$ and $(-11,6)$.`
    },
    "ex-pumac12": {
      kind: "example", slug: "2012-pumac-division-a-number-theory-4",
      title: "Squeezing between squares",
      solution: String.raw`Let $4^a+2^b+5=c^2$. First, small $a$ and $b$ fail by residues modulo $4$: $a=0$ gives $2^b+6$, which is $7$, $8$ or $\equiv2\pmod4$; $b=0$ or $b=1$ gives $4^a+6\equiv2$ or $4^a+7\equiv3\pmod4$ (for $a\ge1$). So $a\ge1$, $b\ge2$, and $c$ is odd.

Now work modulo $8$, where an odd square is $1$. If $b\ge3$ and $a\ge2$, then $c^2\equiv5\pmod8$, impossible. So $b=2$ or $a=1$.
- $b=2$: $c^2-4^a=9$, so $\left(c-2^a\right)\left(c+2^a\right)=9$, which forces $c-2^a=1$, $c+2^a=9$: $a=2$.
- $a=1$: $c^2-9=2^b$, so $(c-3)(c+3)=2^b$, two powers of $2$ that differ by $6$: $2$ and $8$. So $c=5$ and $b=4$.

The pairs are $(2,2)$ and $(1,4)$, with sums $4$ and $5$, and the answer is $9$.`
    },
    "p-lehigh03": {
      kind: "practice", slug: "2003-lehigh-math-contest-34",
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`The right side is an integer, so $y\ge0$. The factors $x-4$ and $x-10$ differ by $6$ and multiply to a positive power of $2$, so they have the same sign and each is $\pm$ a power of $2$. Powers of $2$ that differ by $6$: from $2^i\left(2^{j-i}-1\right)=2\cdot3$, only $2$ and $8$. So $(x-4,x-10)=(8,2)$, $x=12$, or $(-2,-8)$, $x=2$. Both give $2^y=16$, so there are $2$ solutions.`
    },
    "p-ahsme62": {
      kind: "practice", slug: "1962-ahsme-36",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The factors $x-8$ and $x-10$ differ by $2$ and multiply to a power of $2$. Powers of $2$ differing by $2$ are $4$ and $2$. So $x-8=4$, $x=12$, or $x-10=-4$, $x=6$; both give $2^y=8$. Two solutions, choice (C).`
    },
    "p-umd10": {
      kind: "practice", slug: "2010-umd-hsmc-part-i-20",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$b=a^{3/2}$ is an integer only if $a$ is a perfect square, $a=s^2$, $b=s^3$. Likewise $d=c^{5/4}$ needs $c=t^4$, $d=t^5$. Then $s^2-t^4=9$, so $\left(s-t^2\right)\left(s+t^2\right)=9$ with $s+t^2>s-t^2>0$: $s-t^2=1$, $s+t^2=9$, so $s=5$, $t=2$. Then $b-d=125-32=93$, choice (D).`
    },
    "p-hmmt01": {
      kind: "practice", slug: "2001-hmmt-february-algebra-9",
      answer: "9", prompt: "Enter the number.",
      solution: String.raw`With $x\le y$, divide by $n^x$: $1+n^{y-x}=n^{z-x}$. The right side is a multiple of $n$ (as $z>x$), so $n\mid1+n^{y-x}$, which forces $y=x$ and $n\mid2$: $n=2$. Then $2\cdot2^x=2^z$, $z=x+1$. The condition $2^z<2001$ gives $z\le10$, so $x=y=1,\dots,9$: $9$ solutions.`
    },
    "p-umd25": {
      kind: "practice", slug: "2025-umd-hsmc-part-i-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$x(x-3y)=2^a$ with $x>0$ forces $x-3y>0$, so $x=2^s$ and $x-3y=2^t$ with $s>t\ge0$ and $s+t=a$. Then $3y=2^s-2^t=2^t\left(2^{s-t}-1\right)$, which is a positive multiple of $3$ exactly when $s-t$ is even. So $a=s+t$ works exactly when $a$ has a split with $s-t$ positive and even, that is, when $a$ is even and $a\ge2$. Between $1$ and $2025$ there are $1012$ even numbers, choice (D).`
    },
    "r-lehigh06": {
      kind: "practice", slug: "2006-lehigh-math-contest-7",
      answer: "71", prompt: "Enter the number.",
      solution: String.raw`$x=\frac{1000-7y}2$ is a positive integer exactly when $y$ is even and $7y<1000$. So $y=2,4,\dots,142$: $71$ values.`
    },
    "r-ahsme63": {
      kind: "practice", slug: "1963-ahsme-31",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2x=763-3y$ needs $y$ odd, and $x\ge1$ needs $3y\le761$, $y\le253$. The odd $y$ from $1$ to $253$ number $127$, choice (D).`
    },
    "r-ahsme68": {
      kind: "practice", slug: "1968-ahsme-19",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`In cents, $10d+25q=1{,}000$, that is, $2d+5q=200$. So $q$ is even, $q=2t$, $d=100-5t$, with $q\ge1$ and $d\ge1$: $t=1,\dots,19$. That is $19$ ways, choice (E).`
    },
    "r-ahsme58": {
      kind: "practice", slug: "1958-ahsme-32",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$25s+26c=1000$. Modulo $25$: $c\equiv0$, so $c=25$ (as $c\ge1$ and $26c<1000$), and then $s=14$. One solution, with $c>s$, choice (E).`
    },
    "r-amc24": {
      kind: "practice", slug: "2024-amc-10a-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      hints: [String.raw`What does the difference of two of the equations look like?`],
      solution: String.raw`Subtract the second equation from the first: $ab-bc+c-a=13$, that is, $(a-c)(b-1)=13$. So $b-1\in\{1,-1,13,-13\}$; in each case use the first equation with $c=a-(a-c)$:
- $b=2$, $c=a-13$: $3a-13=100$, no integer $a$.
- $b=0$, $c=a+13$: then $c=100$, $a=87$, but $ca+b=8{,}700\ne60$.
- $b=14$, $c=a-1$: $15a-1=100$, no integer $a$.
- $b=-12$, $c=a+1$: $-11a+1=100$, so $a=-9$, $c=-8$. Check: $bc+a=96-9=87$ and $ca+b=72-12=60$.

So $ab+bc+ca=108+96+72=276$, choice (D).`
    },
    "r-duke15": {
      kind: "practice", slug: "2015-duke-math-meet-individual-10",
      answer: "6", prompt: "Enter the number.",
      hints: [String.raw`Which two numbers, $6$ apart, multiply to $2^a3^b$?`],
      solution: String.raw`$(c-3)(c+3)=2^a3^b$, with factors $6$ apart.
- If $3\nmid c$, then $b=0$, and the factors are powers of $2$ that differ by $6$: $2$ and $8$, so $c=5$.
- If $3\mid c$, write $c=3e$; then $(e-1)(e+1)=2^a3^{b-2}$, and $e\ge2$. If $e$ is even, $e\pm1$ are odd and coprime, so they are powers of $3$ that differ by $2$: $1$ and $3$, $e=2$, $c=6$. If $e$ is odd, $e-1=2u$ and $e+1=2(u+1)$, where $u$ and $u+1$ are coprime, so one is a power of $2$ and the other a power of $3$. Consecutive such pairs are $(1,2)$, $(2,3)$, $(3,4)$, $(8,9)$ (the text's equation $3^m=2^n+1$, and $2^n=3^m+1$, which modulo $8$ forces $2^n\le4$). So $u=1,2,3,8$, $e=3,5,7,17$, and $c=9,15,21,51$.

Each $c$ gives one triple: $c=5,6,9,15,21,51$, that is, $6$ triples.`
    },
    "r-pumac20": {
      kind: "practice", slug: "2020-pumac-division-a-number-theory-2",
      answer: "6", prompt: "Enter the number.",
      hints: [String.raw`If the three numbers are ordered by absolute value, how large can the smallest be?`],
      solution: String.raw`Suppose $|a|\le|b|\le|c|$. If $|a|,|b|\ge2$, then $|2abc|\ge8|c|$, while $|a+b+c+4|\le3|c|+4$, so $8|c|\le3|c|+4$ and $|c|\le\frac45$, impossible. So $|a|=1$ (as $a\ne0$).
- $a=1$: $2bc=b+c+5$, so $(2b-1)(2c-1)=11$: $\{2b-1,2c-1\}=\{1,11\}$ or $\{-1,-11\}$, giving $\{b,c\}=\{1,6\}$ or $\{0,-5\}$; the second has a zero. So $(1,1,6)$.
- $a=-1$: $-2bc=b+c+3$, so $(2b+1)(2c+1)=-5$: $\{2b+1,2c+1\}=\{5,-1\}$ or $\{1,-5\}$, giving $\{b,c\}=\{2,-1\}$ or $\{0,-3\}$; the second has a zero. So $(-1,2,-1)$.

The solutions are the arrangements of $\{1,1,6\}$ (three) and of $\{-1,-1,2\}$ (three): $6$ ordered triples.`
    },
    "r-aime26": {
      kind: "practice", slug: "2026-aime-i-4",
      answer: "70", prompt: "Enter the number.",
      solution: String.raw`$a+b+ab=(a+1)(b+1)-1$. So $N\le100$ works exactly when $N+1\le101$ is a product $uv$ with $2\le u<v$. That fails exactly when $N+1$ is a prime or the square of a prime (the only factorizations then use $1$ or equal factors), or $N+1=1$. Among $2,\dots,101$ there are $26$ primes and $4$ prime squares ($4,9,25,49$), leaving $100-30=70$.`
    },
    "r-bmt20": {
      kind: "practice", slug: "2020-bmt-discrete-math-7",
      answer: "15", prompt: "Enter the number.",
      hints: [String.raw`What do $a-1$, $b-1$ and $c-1$ have to do with the equation?`],
      solution: String.raw`The equation says $abc-(ab+bc+ca)-(a+b+c)+1=0$. Since $(a-1)(b-1)(c-1)=abc-(ab+bc+ca)+(a+b+c)-1$, the left side equals $(a-1)(b-1)(c-1)-2(a+b+c)+2$, so $(a-1)(b-1)(c-1)=2(a+b+c)-2$. With $x=a-1$ etc.: $xyz=2(x+y+z)+4$. Here $x,y,z\ge0$, and if one of them is $0$ the left side is $0$ while the right side is at least $4$. So $x,y,z\ge1$, and this is the equation of the PUMaC example in Section N2.8.4, which has $15$ ordered triples.`
    },
    "r-aime84": {
      kind: "practice", slug: "1984-aime-10",
      answer: "119", prompt: "Enter the number.",
      hints: [String.raw`For a given score $s$, which numbers $c$ of correct answers are possible, with only $30$ questions?`],
      solution: String.raw`With $c$ correct, the score $s=30+4c-w$ ranges over $5c\le s\le4c+30$ (from $w=30-c$ down to $w=0$). The intervals $[5c,4c+30]$ and $[5(c+1),4(c+1)+30]$ overlap when $5c+5\le4c+30$, that is, for $c\le25$. So for $81\le s\le118$, the score lies in the interval for $c=\left\lfloor s/5\right\rfloor$ and also in the one for $c-1$, since $s\le4c+26$ (for $c\le22$ because $s\le5c+4$, and for $c=23$ because $s\le118$): two values of $c$ are possible, and John could not decide. The score $119$ lies in $[115,122]$ ($c=23$) but not in $[110,118]$ ($c=22$) or $[120,126]$ ($c=24$). So the answer is $119$.`
    },
    "r-ahsme89": {
      kind: "practice", slug: "1989-ahsme-27",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$z=n-2(x+y)\ge1$. With $s=x+y\ge2$ there are $s-1$ pairs $(x,y)$, and $2s\le n-1$. So the count is $\sum_{s=2}^{m}(s-1)=\frac{m(m-1)}2$ with $m=\left\lfloor\frac{n-1}2\right\rfloor$. Setting $\frac{m(m-1)}2=28$ gives $m=8$, so $n-1\in\{16,17\}$ and $n\in\{17,18\}$, choice (D).`
    },
    "ch-aime94": {
      kind: "practice", slug: "1994-aime-11",
      answer: "465", prompt: "Enter the number.",
      hints: [String.raw`How tall is the tower if every brick lies at its smallest height? Which extra heights can the other orientations add?`],
      solution: String.raw`With $b$ bricks contributing $10$ and $c$ contributing $19$, the height is $376+6b+15c=376+3(2b+5c)$ with $b+c\le94$. So count the values $v=2b+5c$ with $b,c\ge0$ and $b+c\le94$.

For $8\le v\le458$, choose $b\in\{0,1,2,3,4\}$ with $2b\equiv v\pmod5$ and $c=\frac{v-2b}5$; then $b+c=\frac{v+3b}5\le\frac{458+12}5=94$. The values $0,2,4,5,6,7$ are reachable and $1,3$ are not ({{ref:thm-frob}} for $2$ and $5$). Near the top, put $c=94-k$ and $b\le k$: $v=470-5k+2b$. With $k$ even $v$ is even and at most $470-3k$; with $k$ odd $v$ is odd and at most $470-3k$. So $470$ and $460,462,464$ are reached but not $466,468$; $465,467$ and $455,\dots,461$ are reached but not $463,469$.

So the gaps are $1,3,463,466,468,469$, and the number of heights is $471-6=465$.`
    },
    "ch-aime19": {
      kind: "practice", slug: "2019-aime-ii-14",
      answer: "71", prompt: "Enter the number.",
      hints: [String.raw`Which amounts can be paid with $n$ and $n+1$ alone? What do the $5$s add?`],
      solution: String.raw`With $k$ stamps of values $n$ and $n+1$, the amounts are exactly $kn,kn+1,\dots,kn+k$. With $5$s added, work modulo $5$ as in {{ref:thm-frob}}: the answer is the largest, over the classes, of the smallest payable amount in the class, minus $5$. So that smallest amount must be $96$ in class $1$ and at most $96$ in every other class.

The block $4n,\dots,4n+4$ meets every class, so every class starts by $4n+4$. Hence $96$ lies in one of the blocks for $k\le4$, and the classes are checked case by case:
- $k=4$, $n=23$ or $24$: for $n=23$, class $1$ already contains $2n=46$. For $n=24$, the blocks $24,25$; $48,49,50$; $72,\dots,75$ miss class $1$, and the other classes start at $24$, $48$, $72$: this works.
- $k=3$, $n=31$ or $32$: class $1$ contains $31$, or $66=2\cdot32+2$.
- $k=2$, $n=47$ or $48$: for $n=47$ the blocks $47,48$ and $94,95,96$ give classes $2,3,4,0,1$, with class $1$ starting at $96$: this works. For $n=48$, class $2$ starts at $97$, too late.
- $k=1$, $n=95$ or $96$: some class then starts above $96$.

So $n=24$ or $n=47$, and the sum is $71$.`
    },
    "ch-mmaths15": {
      kind: "practice", slug: "2015-mmaths-individual-12",
      answer: "0", prompt: "Enter the number.",
      hints: [String.raw`If $28a^2+1=m^2$, what can be said about $\frac{m-1}2$ and $\frac{m+1}2$?`],
      solution: String.raw`$2+2\sqrt{28a^2+1}$ is an integer exactly when $28a^2+1=m^2$ is a square, a Pell equation with $D=28$ and smallest solution $(127,24)$. Then $m$ is odd and
$$\frac{m-1}2\cdot\frac{m+1}2=7a^2.$$
The two factors are consecutive, so coprime, and their product is $7$ times a square. So one is $7u^2$ and the other $v^2$. If $\frac{m+1}2=7u^2$ and $\frac{m-1}2=v^2$, then $v^2+1=7u^2$, so $v^2\equiv-1\pmod7$, impossible (N2.6.3). Hence $\frac{m+1}2=v^2$ and $2+2m=4v^2$ is always a perfect square. The number of $a$ for which it is not a square is $0$.`
    },
    "ch-pumac08": {
      kind: "practice", slug: "2008-pumac-division-a-number-theory-9",
      answer: "8", prompt: "Enter the number.",
      hints: [String.raw`Each factor is at least a constant times its variable. Which constant, and when is there equality?`],
      solution: String.raw`Divide by $xyz$: $\left(x+\frac2x\right)\left(y+\frac3y\right)\left(z+\frac4z\right)=60$. By AM–GM (A2.11) the three factors are at least $2\sqrt2$, $2\sqrt3$ and $4$, which bounds each one from above:
$$\begin{gathered}x+\tfrac2x\le\tfrac{60}{8\sqrt3}<4.4,\\y+\tfrac3y\le\tfrac{60}{8\sqrt2}<5.4,\\z+\tfrac4z\le\tfrac{60}{4\sqrt6}<6.2.\end{gathered}$$
So $x\le3$, $y\le4$, $z\le5$. The possible values are $x+\frac2x\in\left\{3,\frac{11}3\right\}$, $y+\frac3y\in\left\{4,\frac72,\frac{19}4\right\}$ and $z+\frac4z\in\left\{5,4,\frac{13}3,\frac{29}5\right\}$. The factor $\frac{11}3$ would leave an $11$ in a denominator, so $x+\frac2x=3$ and the other two multiply to $20$; the only way is $4\cdot5$. So $x\in\{1,2\}$, $y\in\{1,3\}$, $z\in\{1,4\}$: $8$ solutions.`
    },
    "ch-aime11": {
      kind: "practice", slug: "2011-aime-i-7",
      answer: "16", prompt: "Enter the number.",
      hints: [String.raw`Which modulus turns every power of $m$ into $1$?`],
      solution: String.raw`Modulo $m-1$, every power of $m$ is $1$, so the equation gives $1\equiv2011\pmod{m-1}$, that is, $m-1\mid2010$. (And $m=1$ fails, since $1\ne2011$.)

Conversely, suppose $2010=(m-1)q$. Start from $m^q$ and split one term $m^j$ with $j\ge1$ into $m$ copies of $m^{j-1}$, $q$ times in a row (always splitting a term just created). Each split adds $m-1$ terms, so the result is a sum of $1+q(m-1)=2011$ powers of $m$ equal to $m^q$. So every $m$ with $m-1\mid2010$ works. Since $2010=2\cdot3\cdot5\cdot67$ has $16$ divisors, there are $16$ values of $m$.`
    },
    "ch-smt11": {
      kind: "practice", slug: "2011-smt-general-22",
      answer: "72381", prompt: "Enter the number.",
      hints: [String.raw`For which $y$ is $x=\frac{n-3y}2$ a nonnegative integer? How does the count depend on $n$ modulo $6$?`],
      solution: String.raw`For a given $n$, a solution is a choice of $y$ with $3y\le n$ and $n-3y$ even, that is, $y\equiv n\pmod2$. So $y$ runs through $y_0,y_0+2,y_0+4,\dots$ up to $\frac n3$, where $y_0\in\{0,1\}$ has the parity of $n$. Write $n=6k+r$ with $0\le r\le5$.
- $r=0,2,4$: $y_0=0$ and $y=0,2,\dots,2k$ (since $3(2k+2)=6k+6>n$): $k+1$ solutions.
- $r=3,5$: $y_0=1$ and $y=1,3,\dots,2k+1$ (since $3(2k+1)\le6k+3\le n$): $k+1$ solutions.
- $r=1$: $y_0=1$ and $y=1,3,\dots,2k-1$ (since $3(2k+1)=6k+3>n$): $k$ solutions.

So there are exactly $2011$ solutions when $k=2010$ and $r\ne1$, that is, $n=12{,}060,\ 12{,}062,\ 12{,}063,\ 12{,}064,\ 12{,}065$, or when $k=2011$ and $r=1$, that is, $n=12{,}067$. The sum is $5\cdot12{,}060+14+12{,}067=72{,}381$.`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme58", "r-lehigh06", "r-ahsme63", "r-ahsme68", "r-amc24", "r-duke15", "r-pumac20", "r-aime26", "r-bmt20", "r-aime84", "r-ahsme89"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac08", "ch-aime94", "ch-mmaths15", "ch-smt11", "ch-aime11", "ch-aime19"] },
  marks: { hard: ["r-bmt20", "r-aime84", "ch-aime11"], veryHard: ["ch-aime19"] }
};
