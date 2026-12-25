// New curriculum, Algebra II, Chapter A2.6: Advanced Quadratic Functions (algebra-2/A2.6).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.6.md (batch plan:
// curriculum/batches/B8-functions-ii.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_06.py; figures by figures/a2_06.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.6"] = {
  title: "Advanced Quadratic Functions",
  opening: {
    body: String.raw`Volume I solved quadratic equations, drew parabolas and bounded a quadratic by completing the square. In most contest problems about a quadratic, though, the roots are not what is asked. The question is about a value, a least or greatest value, where the roots lie, or whether some number is an integer, and the quadratic is only the means.

{{item:open-equal}}

In standard form $ax^2+bx+c$ the problem has three unknowns and needs three equations. Written around the two equal values it has one. Choosing the form is the first decision in almost every problem of this chapter.

Section A2.6.1 sets out the four forms of a quadratic and what each one shows. Section A2.6.2 uses the vertex form to decide where a quadratic rises and falls, its extreme values on an interval, and where its roots lie. Section A2.6.3 adds integer conditions, and Section A2.6.4 turns quadratics into tools of proof.

### What you need

- Completing the square, the quadratic formula, the discriminant and Vieta's formulas (A1.5); the graph of a quadratic (A1.6.2); vertex-form bounds (A1.8.4).
- Increasing and decreasing functions and symmetry in a line (Sections A2.5.1 and A2.5.4).
- Factor pairs, parity and perfect squares (N1.1, N1.4), in Section A2.6.3.`
  },
  sections: {
    "A2.6.1": {
      body: String.raw`A quadratic function is $f(x)=ax^2+bx+c$ with $a\ne0$. Its graph is a parabola (A1.6.2), and three numbers determine it. There are several useful ways to choose the three numbers, and each puts different information in plain view.

:::theorem thm-forms | Forms of a quadratic | ; forms of a quadratic
Let $f(x)=ax^2+bx+c$ with $a\ne0$, and let $\Delta=b^2-4ac$.
1. (Vertex form) $f(x)=a(x-h)^2+k$, where $h=-\dfrac b{2a}$ and $k=f(h)=-\dfrac{\Delta}{4a}$.
2. (Factored form) $f(x)=a(x-r_1)(x-r_2)$ with real numbers $r_1$, $r_2$ exactly when $\Delta\ge0$, and then $r_1$ and $r_2$ are the roots of $f$.
3. (Equal-values form) If $f(p)=f(q)=k$ with $p\ne q$, then $f(x)=a(x-p)(x-q)+k$, and the axis is $x=\dfrac{p+q}2$.

In every form the leading coefficient is the same $a$.
:::

__Proof.__ Part 1 is completing the square:
$$ax^2+bx+c=a\left(x+\frac b{2a}\right)^2+c-\frac{b^2}{4a},$$
and $c-\dfrac{b^2}{4a}=-\dfrac{\Delta}{4a}$. For part 2, if $\Delta\ge0$ the quadratic formula (A1.5) gives real roots with $r_1+r_2=-\frac ba$ and $r_1r_2=\frac ca$, so $a(x-r_1)(x-r_2)=ax^2-a(r_1+r_2)x+ar_1r_2=ax^2+bx+c$. If $\Delta<0$, part 1 gives $a\,f(x)=a^2(x-h)^2-\frac{\Delta}4>0$ for every $x$, so $f$ has no root, while a real factored form has the roots $r_1$ and $r_2$. For part 3, $f(x)-k$ has leading coefficient $a$ and the roots $p$ and $q$, so by part 2 it equals $a(x-p)(x-q)$. Its coefficient of $x$ is $-a(p+q)$, so $h=-\frac b{2a}=\frac{p+q}2$. $\square$

Each form makes something visible.

- __Standard form__ $ax^2+bx+c$: the values $f(0)=c$, $f(1)=a+b+c$ and $f(-1)=a-b+c$.
- __Vertex form__ $a(x-h)^2+k$: the axis $x=h$, the extreme value $k$, and the symmetry $f(h+t)=f(h-t)$ (Section A2.5.4).
- __Factored form__ $a(x-r_1)(x-r_2)$: the roots, and the sign of $f$ between and outside them.
- __Equal-values form__ $a(x-p)(x-q)+k$: two points at the same height, with the axis halfway between them.

{{fig:forms}}

The graph shows the four forms of one function ({{ref:fig:forms}}). A problem about a quadratic usually gives some of these features; the form to use is the one in which the given features are the parameters, so that only the leading coefficient is left to find.

{{item:c-vertex}}

{{item:c-factored}}

### Choosing the form

{{item:ex-amc06b}}

{{item:c-which}}

{{item:ex-smt20}}

### Practice

{{item:p-ahsme86}}

{{item:p-lehigh04}}

{{item:p-amc01}}

{{item:p-own-recon}}`
    },
    "A2.6.2": {
      body: String.raw`The vertex form shows the whole shape of the graph: a parabola falls to its vertex and then rises (or the reverse), and two inputs at the same distance from the axis give the same value. Section A2.5.1 gives the words for this.

:::theorem thm-vertex | Monotonicity of a quadratic | the monotonicity of a quadratic
Let $f(x)=a(x-h)^2+k$ with $a>0$.
1. $f$ is decreasing on $(-\infty,h]$ and increasing on $[h,\infty)$. Its least value is $k=f(h)$, and it has no greatest value.
2. For any $u$ and $v$, $f(u)<f(v)$ exactly when $|u-h|<|v-h|$: of two inputs, the one nearer the axis gives the smaller value.

For $a<0$ every inequality between values is reversed: $f$ increases up to $h$ and decreases after it, its greatest value is $k$, and the input nearer the axis gives the larger value.
:::

__Proof.__ Write $f(x)=a\,|x-h|^2+k$. The function $d\mapsto ad^2$ is increasing for $d\ge0$, so $f(u)<f(v)$ exactly when $|u-h|<|v-h|$ (Section A2.5.1): that is part 2. On $[h,\infty)$, $|x-h|=x-h$ is increasing, so $f$ is increasing there; on $(-\infty,h]$, $|x-h|=h-x$ is decreasing, so $f$ is decreasing (the composition rule, Section A2.5.1). Every value is at least $k$, with equality only at $h$, and $f(h+t)=at^2+k$ exceeds any given number for large $t$. For $a<0$, apply this to $-f$. $\square$

{{item:c-compare}}

### Extreme values on an interval

:::corollary cor-interval | Extreme values on an interval | ; extreme values of a quadratic on an interval
Let $f(x)=a(x-h)^2+k$ with $a>0$, on an interval $[m,n]$.
1. If $h$ lies in $[m,n]$, the least value is $k=f(h)$; otherwise it is the value at the endpoint nearer to $h$.
2. The greatest value is the value at the endpoint farther from $h$ (at both, if they are equally far).
:::

__Proof.__ By {{ref:thm-vertex}}, part 2, the least value on $[m,n]$ is taken at the point of the interval nearest to $h$, and the greatest at the point farthest from $h$. The nearest point is $h$ itself if it lies in the interval and the nearer endpoint if not; the farthest point is always an endpoint. For $a<0$ the two parts exchange roles. $\square$

{{item:c-interval}}

When a coefficient contains a parameter, the axis moves, and the answer depends on where it falls relative to the interval. There are three cases: the axis to the left of the interval, inside it, and to the right.

{{item:ex-own-axis}}

{{fig:moving}}

The same three cases arise when the interval moves and the axis is fixed. In either case, each answer must be checked against the case it came from.

### The vertex as a moving point

{{item:ex-ahsme84}}

### A quadratic inside another expression

When an expression is a quadratic in some other quantity $u$, the vertex still decides its extreme values, but only over the values that $u$ can actually take.

{{item:ex-amc20}}

{{item:ex-hmmt14}}

### Where the roots lie

Many problems ask not for the roots but for where they are: on which side of a number, or inside an interval. The sign of $f$ at that number decides.

:::theorem thm-loc | Locating the roots | ; location of the roots of a quadratic
Let $f(x)=ax^2+bx+c$ with $a>0$, let $h=-\dfrac b{2a}$, and let $m<n$.
1. $f(m)<0$ exactly when $f$ has two real roots $r_1<r_2$ with $r_1<m<r_2$.
2. Both roots are real and greater than $m$ (equal roots allowed) exactly when $\Delta\ge0$, $h>m$ and $f(m)>0$.
3. If $f(m)$ and $f(n)$ have opposite signs, exactly one root lies strictly between $m$ and $n$.

For $a<0$, apply the theorem to $-f$, which has the same roots.
:::

__Proof.__ For part 1, if $f(m)<0$ then $f(h)\le f(m)<0$ ({{ref:thm-vertex}}), so $\Delta=-4a\,f(h)>0$ and there are two real roots; and $f(m)=a(m-r_1)(m-r_2)<0$ makes the two factors of opposite signs, so $r_1<m<r_2$. Conversely, $r_1<m<r_2$ makes the factors of opposite signs, so $f(m)<0$. For part 2, if $m<r_1\le r_2$ then $\Delta\ge0$, $h=\frac{r_1+r_2}2>m$, and $f(m)>0$ because both factors are negative. Conversely, $\Delta\ge0$ gives real roots, and $f(m)>0$ means $m$ is neither a root nor between the roots (part 1), so $m$ is less than both or greater than both; since their midpoint $h$ is greater than $m$, it is less than both. For part 3, say $f(m)<0<f(n)$. By part 1, $r_1<m<r_2$, and $n$ is not in $[r_1,r_2]$; as $n>m>r_1$, we get $n>r_2$. So $r_2$ lies in $(m,n)$ and $r_1$ does not. The case $f(m)>0>f(n)$ is the same with the roles of $r_1$ and $r_2$ exchanged. $\square$

{{fig:between}}

A number between the roots is a number where the graph is below the axis ({{ref:fig:between}}).

{{item:c-between}}

{{item:ex-umd23}}

### Practice

{{item:p-ahsme98}}

{{item:p-amc05}}

{{item:p-ahsme57}}

{{item:p-own-roots}}

{{item:p-hmmt08}}

{{item:p-aime11}}`
    },
    "A2.6.3": {
      body: String.raw`When the coefficients are integers and the roots, or the values, must be integers too, the algebra of quadratics meets the number theory of Volume I.

:::theorem thm-int | Rational and integer roots | ; rational and integer roots of a quadratic
Let $f(x)=ax^2+bx+c$ with integers $a\ne0$, $b$, $c$.
1. The roots of $f$ are rational exactly when $\Delta=b^2-4ac$ is a perfect square.
2. If $a=1$ and one root is an integer, so is the other.
:::

__Proof.__ The roots are $\dfrac{-b\pm\sqrt\Delta}{2a}$, which are rational exactly when $\sqrt\Delta$ is rational, and the square root of a nonnegative integer is rational only when the integer is a perfect square (N1). For part 2, the two roots add up to the integer $-b$. $\square$

Three methods do most of the work.

- __Vieta and a factorization.__ If the roots $r$ and $s$ must be integers and the coefficients depend on a parameter, write $r+s$ and $rs$ in terms of the parameter, eliminate it, and arrange the result as a product of two integer factors equal to a constant.
- __Completing the square.__ If $f(n)$ must be a perfect square $m^2$, multiply by $4a$, complete the square, and factor the resulting difference of two squares.
- __Parity and sign.__ The two factors of a difference of squares $(u-v)(u+v)$ have the same parity, and their sum $2u$ fixes their sign. Both facts cut the list of factor pairs.

{{item:c-disc}}

{{item:ex-aime91}}

{{item:ex-aime99}}

### Integer values

A quadratic can take an integer value at every integer without having integer coefficients: $\frac{x(x-1)}2=\frac12x^2-\frac12x$ counts pairs and is always an integer.

:::theorem thm-intval | Integer-valued quadratics | ; integer-valued quadratic
For $f(x)=ax^2+bx+c$ with real coefficients, the following are equivalent:
1. $f(n)$ is an integer for every integer $n$;
2. $f(-1)$, $f(0)$ and $f(1)$ are integers;
3. $2a$, $a+b$ and $c$ are integers.
:::

__Proof.__ Statement 1 gives 2 at once. From 2, $c=f(0)$, $a+b=f(1)-f(0)$ and $2a=f(1)+f(-1)-2f(0)$ are integers. From 3,
$$f(n)=2a\cdot\frac{n(n-1)}2+(a+b)n+c,$$
and $\frac{n(n-1)}2$ is an integer because one of $n$ and $n-1$ is even. $\square$

{{item:c-intval}}

### Prime values

The quadratic $x^2+x+41$ is prime at $x=0,1,\dots,39$, but $40^2+40+41=41^2$. No quadratic does better than eventually failing.

{{item:ex-own-prime}}

### Practice

{{item:p-lehigh10}}

{{item:p-own-intval}}

{{item:p-ahsme75}}

{{item:p-hmmt25}}

{{item:p-amc14}}`
    },
    "A2.6.4": {
      body: String.raw`A quadratic can be an instrument rather than the object of a problem: build one from the data, and use what is true of every quadratic.

:::theorem thm-nonneg | Nonnegative quadratics | ; nonnegative quadratic
Let $f(x)=ax^2+bx+c$ with real coefficients and $\Delta=b^2-4ac$. Then $f(x)\ge0$ for every real $x$ exactly when either $a>0$ and $\Delta\le0$, or $a=b=0$ and $c\ge0$. When $a>0$, $f(x)>0$ for every $x$ exactly when $\Delta<0$.
:::

__Proof.__ If $a=0$, then $f(x)=bx+c$, which takes negative values unless $b=0$, and then $f=c$. If $a<0$, then $f(h+t)=at^2+f(h)$ is negative for large $t$. If $a>0$, the least value of $f$ is $f(h)=-\frac{\Delta}{4a}$ ({{ref:thm-vertex}}), which is at least $0$ exactly when $\Delta\le0$ and positive exactly when $\Delta<0$. $\square$

Two uses recur.

- __Real numbers are the roots of a real quadratic.__ If $u$ and $v$ are real with $u+v=s$ and $uv=p$, then $u$ and $v$ are the roots of $x^2-sx+p$, so $s^2-4p\ge0$. This bounds a third quantity on which $s$ and $p$ depend.
- __An inequality for every $x$ is a condition on a discriminant.__ If a quadratic in $x$ must be nonnegative for every $x$, its leading coefficient is positive and its discriminant is at most $0$.

{{item:c-nonneg}}

{{item:ex-own-bound}}

{{item:ex-hmmt23}}

### Existence from a sign

Part 1 of {{ref:thm-loc}} proves that a root exists, and on which side of a number it lies, from one value of $f$. This turns some questions of existence into a single computation.

{{item:ex-own-tri}}

### Compositions

A number $x$ with $f(x)=x$ is a __fixed point__ of $f$. If $f(x)=x$, then $f(f(x))=f(x)=x$: a fixed point of $f$ is a fixed point of $f\circ f$. For a quadratic $f(x)=ax^2+bx+c$ this is an identity between polynomials. Since $f(u)-f(v)=(u-v)\big(a(u+v)+b\big)$, taking $u=f(x)$ and $v=x$ gives
$$\begin{aligned}f(f(x))-x&=\big[f(f(x))-f(x)\big]+\big[f(x)-x\big]\\&=\big(f(x)-x\big)\big(a\,(f(x)+x)+b+1\big).\end{aligned}$$
So the quartic equation $f(f(x))=x$ splits into two quadratic equations.

{{item:ex-own-comp}}

### Practice

{{item:p-ahsme74}}

{{item:p-pumac22}}

{{item:p-own-max}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A quadratic has a vertex form, a factored form (exactly when $\Delta\ge0$) and an equal-values form, all with the same leading coefficient ({{ref:thm-forms}}); the right form is the one whose parameters are the given features. For $a>0$ a quadratic decreases up to its axis and increases after it, and the input nearer the axis gives the smaller value ({{ref:thm-vertex}}); on an interval its least value is at the vertex or the nearer endpoint and its greatest at the farther endpoint ({{ref:cor-interval}}). The sign of $f$ at a number decides whether the number lies between the roots, and three conditions decide whether both roots exceed it ({{ref:thm-loc}}). With integer coefficients, rational roots need a square discriminant ({{ref:thm-int}}), and a quadratic is integer-valued exactly when $2a$, $a+b$ and $c$ are integers ({{ref:thm-intval}}). A quadratic is nonnegative everywhere exactly when its leading coefficient is positive and its discriminant is at most $0$ ({{ref:thm-nonneg}}).

### Signals to look for

- Two points at the same height: use the equal-values form, and the axis is halfway between them.
- A vertex, or a least or greatest value: use the vertex form.
- An extreme value on an interval with a parameter: compare the axis with the interval, case by case, and check each answer against its case.
- An expression that is a quadratic in $t/2^t$, $x^2-x$ or some other block: find the vertex in the block, then check that the block can take that value.
- "Both roots greater than $m$", "one root on each side": evaluate $f$ at the boundary numbers.
- Integer roots with a parameter: Vieta, eliminate the parameter, factor.
- "$f(n)$ is a perfect square": multiply by $4a$, complete the square, factor a difference of squares.
- Real numbers with a given sum and product: they are the roots of a quadratic, so its discriminant is nonnegative.
- An inequality for every $x$: a discriminant at most $0$.
- $f(f(x))=x$: divide by $f(x)-x$.

### Where this goes next

Chapter A2.7 studies functions whose rule changes from one part of the line to another: piecewise functions, absolute values, the floor function, and the maximum and minimum of several functions. Their pieces are often linear or quadratic, and this chapter's vertex and interval results apply to each piece. The discriminant inequality returns in Chapter A2.12, where it proves the Cauchy–Schwarz inequality.

### Reference cards

- [[vertex-form]] The vertex of a parabola and the least or greatest value it gives.
- [[quadratic-root-location]] Placing the roots of a quadratic by its sign at a number.
- [[quadratic-perfect-square]] A quadratic in an integer that must be a perfect square.
- [[vietas-quadratic]] The sum and product of the roots, read from the coefficients.`
  },
  items: {
    "open-equal": {
      kind: "checkpoint",
      q: String.raw`A quadratic $f$ satisfies $f(-1)=f(7)=10$ and $f(3)=-6$. What is $f(0)$?`,
      answer: "3",
      solution: String.raw`The quadratic $f(x)-10$ has the roots $-1$ and $7$, so $f(x)=a(x+1)(x-7)+10$ for some $a\ne0$. Then $f(3)=a\cdot4\cdot(-4)+10=-16a+10=-6$, so $a=1$, and $f(0)=1\cdot1\cdot(-7)+10=3$.`
    },
    "c-vertex": {
      kind: "checkpoint",
      q: String.raw`What is the vertex of the graph of $y=2x^2-12x+5$?`,
      choices: [String.raw`$(3,-13)$`, String.raw`$(-3,59)$`, String.raw`$(3,5)$`, String.raw`$(6,5)$`],
      answer: "A",
      solution: String.raw`$h=-\frac{-12}{2\cdot2}=3$ and $f(3)=18-36+5=-13$; in vertex form, $y=2(x-3)^2-13$ ({{ref:fig:c-vertex}}). Choice (D) is the second point at the height of the $y$-intercept $(0,5)$, mirrored in the axis.

{{fig:c-vertex}}`
    },
    "c-factored": {
      kind: "checkpoint",
      q: String.raw`Which of these quadratics has no factored form $a(x-r_1)(x-r_2)$ with real $r_1$, $r_2$?`,
      choices: [String.raw`$x^2-4x+4$`, String.raw`$2x^2+3x-1$`, String.raw`$x^2+x+1$`, String.raw`$-x^2+5$`],
      answer: "C",
      solution: String.raw`The discriminants are $0$, $17$, $-3$ and $20$. Only (C) has $\Delta<0$ ({{ref:thm-forms}}, part 2). A zero discriminant, as in (A), still gives a factored form, $(x-2)(x-2)$.`
    },
    "ex-amc06b": {
      kind: "example", slug: "2006-amc-12b-12",
      title: "The vertex form with a parameter",
      solution: String.raw`The vertex is given, so use the vertex form: $y=a(x-p)^2+p$ ({{ref:fig:ex-amc06b}}). The $y$-intercept gives $ap^2+p=-p$, so $a=-\frac2p$ (allowed, since $p\ne0$). The coefficient of $x$ in $a(x-p)^2+p$ is $-2ap$, so
$$b=-2ap=-2\cdot\left(-\frac2p\right)p=4,$$
whatever $p$ is: choice (D). As a check, $p=1$ gives $y=-2(x-1)^2+1=-2x^2+4x-1$, with vertex $(1,1)$ and $y$-intercept $-1$.

{{fig:ex-amc06b}}`
    },
    "c-which": {
      kind: "checkpoint",
      q: String.raw`A quadratic $f$ satisfies $f(-2)=f(6)=5$ and $f(0)=-7$. What is $f(2)$?`,
      answer: "-11",
      solution: String.raw`The equal-values form: $f(x)=a(x+2)(x-6)+5$. Then $f(0)=-12a+5=-7$ gives $a=1$, and $f(2)=1\cdot4\cdot(-4)+5=-11$. Since $2$ is halfway between $-2$ and $6$, this is the vertex: $f(2)$ is the least value of $f$.`
    },
    "ex-smt20": {
      kind: "example", slug: "2020-smt-algebra-5",
      title: "Four equal absolute values",
      solution: String.raw`Write $f(x)=(x-h)^2+k$. The condition $|f(x)|=2020$ means $f(x)=2020$ or $f(x)=-2020$, and each of these equations has at most two solutions, symmetric about $h$. Four distinct solutions require two of each, so $k<-2020$, and then
$$\begin{aligned}f(x)=-2020&\iff x=h\pm u,\\f(x)=2020&\iff x=h\pm v,\end{aligned}$$
with $u=\sqrt{-2020-k}$ and $v=\sqrt{2020-k}$, so $0<u<v$. In increasing order the four solutions are $h-v$, $h-u$, $h+u$, $h+v$ ({{ref:fig:abs-levels}}). The gaps are $v-u$, $2u$, $v-u$, so the progression needs $v-u=2u$, that is, $v=3u$:
$$\begin{gathered}2020-k=9(-2020-k),\\8k=-20{,}200,\qquad k=-2{,}525.\end{gathered}$$
The roots of $f$ are $h\pm\sqrt{2{,}525}$, and their difference is $2\sqrt{2{,}525}=10\sqrt{101}$. As a check, $u^2=505$ and $v^2=4{,}545=9\cdot505$.

The vertex form made the symmetry visible; the rest was one equation in $k$.

{{fig:abs-levels}}`
    },
    "p-ahsme86": {
      kind: "practice", slug: "1986-ahsme-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Vertex form: $y=a(x-4)^2+2$ ({{ref:fig:p-ahsme86}}). The point $(2,0)$ gives $4a+2=0$, so $a=-\frac12$, and
$$y=-\tfrac12(x^2-8x+16)+2=-\tfrac12x^2+4x-6.$$
So $abc=\left(-\frac12\right)\cdot4\cdot(-6)=12$: choice (E).

{{fig:p-ahsme86}}`
    },
    "p-lehigh04": {
      kind: "practice", slug: "2004-lehigh-math-contest-14",
      answer: "12", prompt: "Enter the value.",
      solution: String.raw`Since $f(x)\ge0$ everywhere and $f(1)=0$, the least value of $f$ is $0$, taken at $1$: the vertex is $(1,0)$. So $f(x)=a(x-1)^2$, and $f(3)=4a=3$ gives $a=\frac34$. Then $f(5)=16a=12$.`
    },
    "p-amc01": {
      kind: "practice", slug: "2001-amc-12-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $f(x)=a(x-h)^2+k$ ({{ref:fig:p-amc01}}). Reflecting in the line $y=k$ sends the height $y$ to $2k-y$, so the new parabola is $g(x)=2k-f(x)$. Then $a+b+c=f(1)$ and $d+e+f=g(1)=2k-f(1)$, and the sum is $2k$: choice (E).

{{fig:p-amc01}}`
    },
    "p-own-recon": {
      kind: "practice",
      problem: String.raw`A parabola $y=f(x)$ has the axis $x=2$, crosses the $x$-axis at two points $6$ units apart, and passes through $(0,-10)$. Find $f(3)$.`,
      answer: "-16", prompt: "Enter the value.",
      solution: String.raw`The roots are symmetric about the axis and $6$ apart, so they are $2\pm3$, that is, $-1$ and $5$ ({{ref:fig:p-own-recon}}). In factored form $f(x)=a(x+1)(x-5)$, and $f(0)=-5a=-10$ gives $a=2$. So $f(3)=2\cdot4\cdot(-2)=-16$.

{{fig:p-own-recon}}`
    },
    "c-compare": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=-x^2+4x+1$. Which is the correct order?`,
      choices: [String.raw`$f(-1)<f(4.2)<f(1.5)$`, String.raw`$f(4.2)<f(-1)<f(1.5)$`, String.raw`$f(1.5)<f(4.2)<f(-1)$`, String.raw`$f(-1)<f(1.5)<f(4.2)$`],
      answer: "A",
      solution: String.raw`The axis is $x=2$ and $a<0$, so the input nearer the axis gives the larger value ({{ref:thm-vertex}}). The distances are $3$, $2.2$ and $0.5$ for $-1$, $4.2$ and $1.5$. So $f(-1)<f(4.2)<f(1.5)$; indeed the values are $-4$, $0.16$ and $4.75$.`
    },
    "c-interval": {
      kind: "checkpoint",
      q: String.raw`Find the greatest value minus the least value of $f(x)=x^2-4x+1$ on $[-1,3]$.`,
      answer: "9",
      solution: String.raw`$f(x)=(x-2)^2-3$. The axis $x=2$ lies in the interval, so the least value is $f(2)=-3$. The endpoint farther from $2$ is $-1$, so the greatest value is $f(-1)=6$ ({{ref:cor-interval}}). The difference is $9$.`
    },
    "ex-own-axis": {
      kind: "example",
      title: "A moving axis",
      problem: String.raw`For each real number $t$, let $g(t)$ be the least value of $f(x)=x^2-2tx+3$ on the interval $[0,2]$. Find $g(t)$, and find all $t$ with $g(t)=2$.`,
      solution: String.raw`In vertex form $f(x)=(x-t)^2+3-t^2$, so the axis is $x=t$, and {{ref:cor-interval}} gives three cases.

- If $t\le0$, the axis is at or left of the interval and the nearer endpoint is $0$: $g(t)=f(0)=3$.
- If $0<t<2$, the axis is inside: $g(t)=f(t)=3-t^2$.
- If $t\ge2$, the nearer endpoint is $2$: $g(t)=f(2)=7-4t$.

The pieces agree where they meet ($g(0)=3$ and $g(2)=-1$), so the graph of $g$ has no breaks ({{ref:fig:moving}}).

For $g(t)=2$: the first case never gives $2$. In the second, $3-t^2=2$ gives $t=\pm1$, and only $t=1$ lies in $(0,2)$. In the third, $7-4t=2$ gives $t=\frac54$, which is not at least $2$. So $t=1$ only. The values $t=-1$ and $t=\frac54$ solve the equations but belong to other cases, which is why each answer is checked against its own case.`
    },
    "ex-ahsme84": {
      kind: "example", slug: "1984-ahsme-22",
      title: "Where the vertex goes",
      solution: String.raw`The vertex of $y=ax^2+tx+c$ is at
$$x_t=-\frac t{2a},\qquad y_t=c-\frac{t^2}{4a}.$$
Eliminate $t$: from the first, $t=-2a\,x_t$, and then $y_t=c-\frac{4a^2x_t^2}{4a}=c-a\,x_t^2$. So every vertex lies on the parabola $y=c-ax^2$. As $t$ runs through all real numbers, $x_t=-\frac t{2a}$ does too, so every point of that parabola is a vertex. The set is a whole parabola: choice (B), not (C). {{ref:fig:vertex-path}} shows five of the parabolas and the path of their vertices.

{{fig:vertex-path}}`
    },
    "ex-amc20": {
      kind: "example", slug: "2020-amc-12b-22",
      title: "A quadratic in $t/2^t$",
      solution: String.raw`Since $4^t=\left(2^t\right)^2$,
$$\frac{(2^t-3t)\,t}{4^t}=\frac t{2^t}-3\left(\frac t{2^t}\right)^2=u-3u^2,\qquad u=\frac t{2^t}.$$
As a function of $u$, $u-3u^2=-3\left(u-\frac16\right)^2+\frac1{12}$, whose greatest value is $\frac1{12}$, at $u=\frac16$ ({{ref:thm-vertex}}).

It remains to check that $u=\frac t{2^t}$ really takes the value $\frac16$. At $t=0$ it is $0$ and at $t=1$ it is $\frac12$, and its graph has no breaks (Section A2.2.6), so some $t$ between $0$ and $1$ gives $u=\frac16$. The greatest value is $\frac1{12}$: choice (C).`
    },
    "ex-hmmt14": {
      kind: "example", slug: "2014-hmmt-february-algebra-5",
      title: "A quadratic inside a quartic",
      solution: String.raw`The coefficients $5,-10,10,-5$ suggest grouping in $x^2-x$:
$$5\left(x^2-x\right)^2+5\left(x^2-x\right)=5x^4-10x^3+10x^2-5x.$$
So with $y=x^2-x$ the equation is $5y^2+5y-11=0$, whose roots are
$$y=\frac{-5\pm\sqrt{245}}{10}=\frac{-5\pm7\sqrt5}{10}.$$
Now $x^2-x=y$ has a real solution exactly when $y$ is at least the least value of $x^2-x$, which is $-\frac14$, at $x=\frac12$. The root $y_1=\frac{-5+7\sqrt5}{10}\approx1.07$ qualifies and gives two real $x$, with sum $1$ (Vieta). The root $y_2=\frac{-5-7\sqrt5}{10}\approx-2.07$ is below $-\frac14$ and gives none. The sum of the real solutions is $1$.

The two real solutions are symmetric about $x=\frac12$, the axis of the inner quadratic.`
    },
    "c-between": {
      kind: "checkpoint",
      q: String.raw`For which $k$ does $2$ lie strictly between the roots of $x^2+kx-10$?`,
      choices: [String.raw`$k<3$`, String.raw`$k>3$`, String.raw`every real $k$`, String.raw`$k>-3$`],
      answer: "A",
      solution: String.raw`By {{ref:thm-loc}}, part 1, exactly when $f(2)=4+2k-10=2k-6<0$, that is, $k<3$ ({{ref:fig:c-between}}).

{{fig:c-between}}`
    },
    "ex-umd23": {
      kind: "example", slug: "2023-umd-hsmc-part-i-14",
      title: "One root on each side of a number",
      solution: String.raw`__(I).__ $\Delta=16m^2-4(m+1)(m-3)=12m^2+8m+12=4\left(3m^2+2m+3\right)$, and $3m^2+2m+3$ opens upward with vertex value $3\cdot\frac19-\frac23+3=\frac83>0$ (at $m=-\frac13$), so it is always positive. So both roots are real: (I) is true.

__(II).__ Divide by $m+1$ to get a quadratic with leading coefficient $1$ and the same roots:
$$g(x)=x^2+\frac{4m}{m+1}x+\frac{m-3}{m+1}.$$
Then $g(-1)=\dfrac{(m+1)-4m+(m-3)}{m+1}=\dfrac{-2(m+1)}{m+1}=-2<0$, so by {{ref:thm-loc}}, part 1, $-1$ lies strictly between the roots, for every $m$: (II) is true.

__(III).__ $g(1)=\dfrac{6m-2}{m+1}$ can be positive. For $m=1$ the equation is $2x^2+4x-2=0$, with roots $-1\pm\sqrt2\approx-2.41$ and $0.41$, neither greater than $1$. So (III) is false, and the answer is choice (B).`
    },
    "p-ahsme98": {
      kind: "practice", slug: "1998-ahsme-14",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The vertex $(4,-5)$ is below the axis and the graph meets the axis, so the vertex is the lowest point: $a>0$ ({{ref:fig:p-ahsme98}}). The number $0$ lies between the roots, so $c=f(0)<0$ ({{ref:thm-loc}}, part 1). And $4=-\frac b{2a}$ gives $b=-8a<0$. Only $a$ is positive: choice (A).

{{fig:p-ahsme98}}`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-12b-8",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The vertex of $y=x^2+a^2$ is $(0,a^2)$, and it lies on $y=x+a$ exactly when $a^2=a$, that is, $a=0$ or $a=1$: two values, choice (C) ({{ref:fig:p-amc05}}).

{{fig:p-amc05}}`
    },
    "p-ahsme57": {
      kind: "practice", slug: "1957-ahsme-40",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The vertex is on the $x$-axis exactly when the vertex value $-\frac{\Delta}{4a}$ is $0$, that is, $\Delta=b^2-32=0$ ({{ref:fig:p-ahsme57}}). So $b=\pm4\sqrt2$, which may be positive or negative and is irrational: choice (D).

{{fig:p-ahsme57}}`
    },
    "p-hmmt08": {
      kind: "practice", slug: "2008-hmmt-february-algebra-3",
      answer: "1, 2", prompt: "Enter all values, separated by commas.",
      solution: String.raw`Let $q(x)=x^2+2ax+3a$, which opens upward with least value $k=q(-a)=3a-a^2$. If $k>2$, no $x$ satisfies $|q(x)|\le2$. If $k<2$, the equation $q(x)=2$ has two solutions ({{ref:thm-loc}}, part 1, applied to $q-2$), and both satisfy the inequality, so there are at least two. If $k=2$, then $q(x)\ge2$ with equality only at $x=-a$, so there is exactly one solution: the graph meets the band $|y|\le2$ only at its vertex ({{ref:fig:band}}). So $3a-a^2=2$, that is, $(a-1)(a-2)=0$: $a=1$ or $a=2$.

{{fig:band}}`
    },
    "p-aime11": {
      kind: "practice", slug: "2011-aime-i-6",
      hints: [String.raw`$a+b+c$ is a value of the function. Which one?`],
      answer: "11", prompt: "Enter the integer answer.",
      solution: String.raw`Vertex form: $y=a\left(x-\frac14\right)^2-\frac98$. Then $a+b+c$ is the value at $x=1$:
$$a+b+c=\frac9{16}a-\frac98=n,$$
an integer, so $a=\dfrac{16n+18}9$. The condition $a>0$ means $n>-\frac98$, so $n\ge-1$, and the least $a$ is $\frac29$, at $n=-1$. So $p+q=2+9=11$.`
    },
    "p-own-roots": {
      kind: "practice",
      problem: String.raw`For how many integers $m$ are both roots of $x^2-2mx+m+6$ real and greater than $1$?`,
      answer: "4", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-loc}}, part 2, three conditions. The discriminant: $4m^2-4(m+6)\ge0$, that is, $(m-3)(m+2)\ge0$, so $m\le-2$ or $m\ge3$. The axis: $h=m>1$. The value at $1$: $f(1)=7-m>0$, so $m<7$. Together, $3\le m<7$: the four integers $3$, $4$, $5$, $6$. At $m=3$ the roots are equal ($x=3$); at $m=6$ they are $6\pm2\sqrt6$, the smaller about $1.10$; at $m=7$ the root $1$ is not greater than $1$.`
    },
    "c-disc": {
      kind: "checkpoint",
      q: String.raw`For how many integers $k$ does $x^2+kx-12$ factor as $(x-r)(x-s)$ with integers $r$ and $s$?`,
      answer: "6",
      solution: String.raw`$rs=-12$ and $k=-(r+s)$. The unordered pairs with product $-12$ are $\{1,-12\}$, $\{-1,12\}$, $\{2,-6\}$, $\{-2,6\}$, $\{3,-4\}$, $\{-3,4\}$, with sums $-11$, $11$, $-4$, $4$, $-1$, $1$, all different. So $6$ values of $k$.`
    },
    "ex-aime91": {
      kind: "example", slug: "1991-aime-8",
      title: "A parameter in both coefficients",
      solution: String.raw`Let the roots be the integers $r$ and $s$. By Vieta, $r+s=-a$ and $rs=6a$. Eliminate $a$: $rs=-6(r+s)$, that is,
$$rs+6r+6s+36=36,\qquad (r+6)(s+6)=36.$$
Each $a$ comes from an unordered pair $\{r,s\}$, through $a=-(r+s)$. The unordered factorizations of $36$ into two integers are $1\cdot36$, $2\cdot18$, $3\cdot12$, $4\cdot9$, $6\cdot6$ and their negatives: $10$ in all. They give different values of $r+s=(d+\frac{36}d)-12$, since $d+\frac{36}d$ takes the values $37$, $20$, $15$, $13$, $12$ and their negatives. So there are $10$ values of $a$.

The problem allowed any real $a$; the integer roots forced $a$ to be an integer.`
    },
    "ex-aime99": {
      kind: "example", slug: "1999-aime-3",
      title: "When is a quadratic a perfect square?",
      solution: String.raw`Suppose $n^2-19n+99=m^2$ with $m\ge0$. Multiply by $4$ and complete the square:
$$\begin{gathered}(2n-19)^2+35=4m^2,\\(2m-2n+19)(2m+2n-19)=35.\end{gathered}$$
The two factors have the sum $4m\ge0$ and a positive product, so both are positive: they are $1$ and $35$, or $5$ and $7$, in some order. Their difference, second minus first, is $4n-38$, so $4n-38\in\{34,-34,2,-2\}$, and $n\in\{18,1,10,9\}$. Each works: the values are $81$, $81$, $9$, $9$. The sum is $1+9+10+18=38$.`
    },
    "c-intval": {
      kind: "checkpoint",
      q: String.raw`Which of these takes an integer value at every integer?`,
      choices: [String.raw`$\dfrac{x^2+x}2$`, String.raw`$\dfrac{x^2+1}2$`, String.raw`$\dfrac{x^2}3$`, String.raw`$\dfrac{x^2+3x+1}2$`],
      answer: "A",
      solution: String.raw`Test $2a$, $a+b$ and $c$ ({{ref:thm-intval}}). (A): $1$, $1$, $0$, all integers. (B): $a+b=\frac12$. (C): $2a=\frac23$. (D): $c=\frac12$; indeed its value at $0$ is $\frac12$.`
    },
    "ex-own-prime": {
      kind: "example",
      title: "No quadratic is always prime",
      problem: String.raw`Let $f(x)=ax^2+bx+c$ with integer coefficients and $a\ne0$. Prove that $f(n)$ is not prime for every positive integer $n$.`,
      solution: String.raw`Suppose $f(n)$ is prime for every positive integer $n$, and let $p=f(1)$. For each integer $k\ge0$,
$$\begin{aligned}f(1+kp)-f(1)&=a\big((1+kp)^2-1\big)+b\,kp\\&=kp\,\big(a(2+kp)+b\big),\end{aligned}$$
which is divisible by $p$. So $p$ divides $f(1+kp)$. Since $f(1+kp)$ is prime and divisible by the prime $p$, it equals $p$. Then $f(x)=p$ for the infinitely many values $x=1,1+p,1+2p,\dots$, but $f(x)-p$ is a quadratic and has at most two roots. This contradiction proves the claim.

The proof also shows where to look for a failure. For $x^2+x+41$, $p=f(1)=43$, and $f(44)=44\cdot45+41=2021=43\cdot47$. (The first failure, $f(40)=41^2$, comes from the same idea started at $f(-1)=41$: $41$ divides $f(-1+41)$.)`
    },
    "p-lehigh10": {
      kind: "practice", slug: "2010-lehigh-math-contest-29",
      answer: "-5, 10", prompt: "Enter all values, separated by commas.",
      solution: String.raw`Let $x^2-5x-1=m^2$ with $m\ge0$. Multiply by $4$: $(2x-5)^2-29=4m^2$, so
$$(2x-5-2m)(2x-5+2m)=29.$$
Since $29$ is prime, the factors are $1$ and $29$ or $-1$ and $-29$, in some order. Their sum is $2(2x-5)$, so $2(2x-5)=\pm30$ and $x=10$ or $x=-5$. Both work: $100-50-1=49$ and $25+25-1=49$.`
    },
    "p-ahsme75": {
      kind: "practice", slug: "1975-ahsme-22",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the roots be positive integers $r<s$. Then $rs=q$ is prime, so $r=1$ and $s=q$, and $p=r+s=q+1$. Two primes that differ by $1$ are $2$ and $3$, so $q=2$, $p=3$, and the roots are $1$ and $2$. Then I: $2-1=1$ is odd. II: $2$ is prime. III: $p^2-q=7$ is prime. IV: $p+q=5$ is prime. All are true: choice (E).`
    },
    "p-amc14": {
      kind: "practice", slug: "2014-amc-12a-19",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`An integer solution $n$ is not $0$, since the constant term is $12$. It gives $k=-\dfrac{5n^2+12}n=-\left(5n+\dfrac{12}n\right)$, which is rational; conversely, each nonzero integer $n$ gives a rational $k$ with $n$ as a solution. Since $5n$ and $\frac{12}n$ have the same sign, $|k|=5|n|+\frac{12}{|n|}$, which is below $200$ for $|n|\le39$ (at $39$ it is about $195.3$) and above it for $|n|\ge40$. Different $n$ give different $k$: if $5n+\frac{12}n=5m+\frac{12}m$ with $n\ne m$, then $nm=\frac{12}5$, impossible for integers. So $N=78$: choice (E).`
    },
    "p-hmmt25": {
      kind: "practice", slug: "2025-hmmt-november-general-4",
      answer: "31", prompt: "Enter the number.",
      solution: String.raw`Write $x^2+ax+b=(x-h)^2-k$ with $h=-\frac a2$, so $2h$ is an integer. For $c\le0$ there are at most two solutions, so $c>0$, and $|x^2+ax+b|=c$ means
$$(x-h)^2=k+c\quad\text{or}\quad(x-h)^2=k-c.$$
Each equation has two solutions $h\pm s$, one solution $h$ (when its right side is $0$), or none. Two solutions $h\pm s$ are both integers or neither, since their sum $2h$ is an integer. To get exactly three integer solutions, one equation must have one solution and the other two; as $k+c>k-c$, this means $k=c$, with $x=h$ an integer, and $(x-h)^2=2c$ with integer solutions $h\pm s$. Then $s=\sqrt{2c}$ is an integer, necessarily even, and $c=2t^2$ for a positive integer $t$.

Conversely, $c=2t^2$ works: $|x^2-2t^2|=2t^2$ has exactly the solutions $0$ and $\pm2t$. The condition $2t^2\le2025$ allows $t=1,\dots,31$ (as $2\cdot31^2=1922$ and $2\cdot32^2=2048$): $31$ values.`
    },
    "p-own-intval": {
      kind: "practice",
      problem: String.raw`A quadratic $f$ satisfies $f(-1)=7$, $f(0)=3$ and $f(1)=4$. Find $f(10)$.`,
      answer: "238", prompt: "Enter the value.",
      solution: String.raw`With $f(x)=ax^2+bx+c$: $c=3$, $a+b=f(1)-f(0)=1$ and $2a=f(1)+f(-1)-2f(0)=5$. By the formula in {{ref:thm-intval}},
$$\begin{aligned}f(10)&=5\cdot\frac{10\cdot9}2+1\cdot10+3\\&=225+10+3=238.\end{aligned}$$
Here $a=\frac52$ and $b=-\frac32$ are not integers, yet every value at an integer is.`
    },
    "c-nonneg": {
      kind: "checkpoint",
      q: String.raw`For which $k$ is $x^2+kx+4\ge0$ for every real $x$?`,
      choices: [String.raw`$-4\le k\le4$`, String.raw`$k\ge-4$`, String.raw`$-2\le k\le2$`, String.raw`every real $k$`],
      answer: "A",
      solution: String.raw`The leading coefficient is positive, so by {{ref:thm-nonneg}} the condition is $\Delta=k^2-16\le0$, that is, $-4\le k\le4$.`
    },
    "ex-own-bound": {
      kind: "example",
      title: "A bound from real roots",
      problem: String.raw`Real numbers $a$, $b$, $c$ satisfy $a+b+c=5$ and $ab+bc+ca=8$. Find the least and greatest possible values of $c$.`,
      solution: String.raw`Fix $c$. Then $a+b=5-c$ and $ab=8-c(a+b)=c^2-5c+8$, so $a$ and $b$ are the roots of
$$x^2-(5-c)x+\left(c^2-5c+8\right).$$
They are real, so the discriminant is nonnegative:
$$\begin{gathered}(5-c)^2-4\left(c^2-5c+8\right)\ge0,\\3c^2-10c+7\le0,\qquad (3c-7)(c-1)\le0.\end{gathered}$$
So $1\le c\le\frac73$. Both ends occur, with a zero discriminant and so $a=b$: $c=1$ with $a=b=2$, and $c=\frac73$ with $a=b=\frac43$; in each case $a+b+c=5$ and $ab+bc+ca=8$. The least value is $1$ and the greatest $\frac73$.

Conversely, every $c$ in $\left[1,\frac73\right]$ occurs, since the discriminant condition is exactly what makes $a$ and $b$ real.`
    },
    "ex-hmmt23": {
      kind: "example", slug: "2023-hmmt-november-theme-6",
      title: "Above two parabolas",
      solution: String.raw`The function $d(x)=f(x)-(x+3)^2$ has degree at most $2$, is at least $0$ everywhere, and $d(1)=16-16=0$. By {{ref:thm-nonneg}}, either $d$ is a constant (necessarily $0$), or it has a positive leading coefficient and $\Delta\le0$; having a root, it has $\Delta=0$ and a double root at $1$. Either way $d(x)=A(x-1)^2$ with $A\ge0$, so
$$f(x)=(x+3)^2+A(x-1)^2.$$
The second condition is $f(x)-(x^2+9)=6x+A(x-1)^2\ge0$ for every $x$, that is,
$$Ax^2+(6-2A)x+A\ge0.$$
With $A=0$ this is $6x\ge0$, false for $x<0$. So $A>0$ and $(6-2A)^2-4A^2\le0$, which is $36-24A\le0$, that is, $A\ge\frac32$. Then $f(0)=9+A\ge\frac{21}2$, with equality for $A=\frac32$. The least value of $f(0)$ is $\frac{21}2$.`
    },
    "ex-own-tri": {
      kind: "example",
      title: "Making a triangle right",
      problem: String.raw`A triangle has side lengths $a\le b<c$. Prove that there is exactly one real number $t>-a$ such that $a+t$, $b+t$ and $c+t$ are the sides of a right triangle.`,
      solution: String.raw`The three numbers are positive exactly when $t>-a$, and then they are the sides of a right triangle exactly when $(a+t)^2+(b+t)^2=(c+t)^2$, since the largest, $c+t$, must be the hypotenuse. (Positive numbers with $x^2+y^2=z^2$ satisfy the triangle inequality, as $(x+y)^2>x^2+y^2=z^2$.) Expanding, the condition is $g(t)=0$, where
$$g(t)=t^2+2(a+b-c)\,t+\left(a^2+b^2-c^2\right).$$
At $t=-a$,
$$\begin{aligned}g(-a)&=a^2-2a(a+b-c)+a^2+b^2-c^2\\&=(b-c)(b+c-2a).\end{aligned}$$
Here $b-c<0$ and $b+c-2a>0$ (since $c>b\ge a$), so $g(-a)<0$. By {{ref:thm-loc}}, part 1, $g$ has two real roots, one less than $-a$ and one greater. So exactly one $t>-a$ works.

For the sides $4$, $5$, $6$: $g(t)=t^2+6t+5$, with roots $-5$ and $-1$, and $t=-1$ gives $3$, $4$, $5$.`
    },
    "ex-own-comp": {
      kind: "example",
      title: "Fixed points of a composition",
      problem: String.raw`Solve $\left(x^2-2\right)^2-2=x$.`,
      solution: String.raw`With $f(x)=x^2-2$ the equation is $f(f(x))=x$, and by the identity above (with $a=1$, $b=0$)
$$\begin{aligned}f(f(x))-x&=\big(f(x)-x\big)\big(f(x)+x+1\big)\\&=\left(x^2-x-2\right)\left(x^2+x-1\right).\end{aligned}$$
Expanding the right side gives $x^4-4x^2-x+2$, which is $\left(x^2-2\right)^2-2-x$. The first factor gives $x=2$ and $x=-1$, the fixed points of $f$; the second gives $x=\frac{-1\pm\sqrt5}2$. These four numbers are the solutions.

The second pair are not fixed points of $f$: $f$ exchanges them, since their sum is $-1$ and $f(x)=-1-x$ on them.`
    },
    "p-pumac22": {
      kind: "practice", slug: "2022-pumac-division-a-algebra-1",
      answer: "184", prompt: "Enter the value.",
      solution: String.raw`The line $y=mx+k$ separates the graphs when two quadratics are nonnegative for every $x$:
$$\begin{gathered}x^2-(2+m)x+(5-k)\ge0,\\x^2+mx+(k-1)\ge0.\end{gathered}$$
By {{ref:thm-nonneg}}, $(2+m)^2\le4(5-k)$ and $m^2\le4(k-1)$, that is,
$$1+\frac{m^2}4\le k\le5-\frac{(2+m)^2}4.$$
A $k$ exists exactly when $4+m^2\le20-(2+m)^2$, that is, $m^2+2m-6\le0$, so $m\in\left[-1-\sqrt7,\,-1+\sqrt7\right]$ ({{ref:fig:p-pumac22}}). Then $a^2=8+2\sqrt7$ and $b^2=8-2\sqrt7$, so
$$\begin{aligned}a^4+b^4&=\left(a^2+b^2\right)^2-2a^2b^2\\&=256-2\cdot36=184.\end{aligned}$$

{{fig:p-pumac22}}`
    },
    "p-ahsme74": {
      kind: "practice", slug: "1974-ahsme-10",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The equation is $(2k-1)x^2-8x+6=0$. If $2k-1=0$ it is linear and has a root. Otherwise it has no real roots exactly when $\Delta=64-24(2k-1)<0$, that is, $2k-1>\frac83$, so $k>\frac{11}6$. The smallest integer is $2$: choice (B).`
    },
    "p-own-max": {
      kind: "practice",
      problem: String.raw`Real numbers $a$, $b$, $c$ satisfy $a+b+c=6$ and $a^2+b^2+c^2=14$. Find the greatest possible value of $c$.`,
      answer: "2+2sqrt(3)/3", prompt: "Enter the exact value.",
      solution: String.raw`Here $a+b=6-c$ and $2ab=(a+b)^2-\left(a^2+b^2\right)=(6-c)^2-\left(14-c^2\right)$, so $ab=c^2-6c+11$. As in {{ref:ex-own-bound}}, $a$ and $b$ are real roots of a quadratic, so
$$\begin{gathered}(6-c)^2-4\left(c^2-6c+11\right)\ge0,\\3c^2-12c+8\le0.\end{gathered}$$
The roots of $3c^2-12c+8$ are $2\pm\frac{2\sqrt3}3$, so $c\le2+\frac{2\sqrt3}3$, with equality when $a=b=2-\frac{\sqrt3}3$. The greatest value is $2+\frac{2\sqrt3}3$.`
    },
    "r-ahsme69": {
      kind: "practice", slug: "1969-ahsme-12",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$F=x^2+\frac83x+\frac m2$, a quadratic with leading coefficient $1$. It is the square of a linear expression exactly when it has a double root, that is, $\Delta=\frac{64}9-2m=0$. So $m=\frac{32}9\approx3.56$: choice (A).`
    },
    "r-own-sym": {
      kind: "practice",
      problem: String.raw`A quadratic $f(x)=x^2+bx+c$ has $f(1)=f(7)$, and its least value is $-5$. Find $f(0)$.`,
      answer: "11", prompt: "Enter the value.",
      solution: String.raw`The axis is halfway between $1$ and $7$, at $x=4$, and the least value is the vertex value, so $f(x)=(x-4)^2-5$ and $f(0)=16-5=11$.`
    },
    "r-amc13": {
      kind: "practice", slug: "2013-amc-10b-19",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The arithmetic sequence gives $b=\frac{a+c}2$, and one root means $\Delta=b^2-4ac=0$. So $(a+c)^2=16ac$, that is, $a^2-14ac+c^2=0$. Here $c\ne0$ (else $a=0$), so $\frac ac=7\pm4\sqrt3$, and $a\ge c$ gives $\frac ac=7+4\sqrt3$, so $\frac ca=7-4\sqrt3$. The double root is
$$\begin{aligned}-\frac b{2a}&=-\frac{a+c}{4a}=-\frac{1+\frac ca}4\\&=-\frac{8-4\sqrt3}4=-2+\sqrt3,\end{aligned}$$
choice (D).`
    },
    "r-own-interval": {
      kind: "practice",
      problem: String.raw`The greatest value of $f(x)=-x^2+2ax$ on $[0,1]$ is $\frac34$. Find $a$.`,
      answer: "sqrt(3)/2", prompt: "Enter the exact value.",
      solution: String.raw`$f(x)=-(x-a)^2+a^2$ opens downward with axis $x=a$, so the greatest value on $[0,1]$ is at the point of the interval nearest to $a$ ({{ref:cor-interval}}). If $a\le0$ it is $f(0)=0$, not $\frac34$. If $0<a<1$ it is $a^2=\frac34$, so $a=\frac{\sqrt3}2$, which lies in $(0,1)$. If $a\ge1$ it is $f(1)=2a-1=\frac34$, so $a=\frac78$, which is not at least $1$. So $a=\frac{\sqrt3}2$.`
    },
    "r-hmmt22": {
      kind: "practice", slug: "2022-hmmt-february-algebra-and-number-theory-1",
      answer: "64", prompt: "Enter the value.",
      solution: String.raw`Exactly one real solution means $b^2=4ac$, and then $r=\frac b{2a}$. With $a=k^\alpha$, $b=k^\beta$, $c=k^\gamma$, the condition reads $k^{2\beta}=4k^{\alpha+\gamma}$, so $4$ is a power of $k$: $k=2$ or $k=4$. For $k=2$, $r=2^{\beta-\alpha-1}$ is a power of $2$, at most $64$ below $100$; and $64$ occurs, for $x^2-128x+4{,}096=(x-64)^2$, with $a=1$, $b=2^7$, $c=2^{12}$. For $k=4$, $r=\frac{4^{\beta-\alpha}}2$, at most $32$ below $100$. The answer is $64$.`
    },
    "r-own-int": {
      kind: "practice",
      problem: String.raw`For how many integers $k$ does $x^2-kx+k+4=0$ have two integer roots (possibly equal)?`,
      answer: "2", prompt: "Enter the number.",
      solution: String.raw`By Vieta, $r+s=k$ and $rs=k+4$. Eliminating $k$: $rs-r-s=4$, that is, $(r-1)(s-1)=5$. The unordered factorizations are $1\cdot5$ and $(-1)(-5)$, giving $\{r,s\}=\{2,6\}$ with $k=8$, and $\{0,-4\}$ with $k=-4$. Two values.`
    },
    "r-ahsme79": {
      kind: "practice", slug: "1979-ahsme-27",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Two distinct positive real roots means $\Delta=b^2-4c>0$ and, by Vieta, a positive sum $-b$ and a positive product $c$. So $b<0$, $c>0$ and $c<\frac{b^2}4$. For $b=-1$ and $b=-2$ no $c\ge1$ works; $b=-3$ allows $c=1,2$; $b=-4$ allows $c=1,2,3$; $b=-5$ allows $c=1,\dots,5$. That is $10$ of the $121$ pairs, so the probability of not having distinct positive roots is $\frac{111}{121}$, which is not listed: choice (E).`
    },
    "r-own-loc": {
      kind: "practice",
      problem: String.raw`For which $m$ does $x^2-2mx+4m-3$ have one root in $(0,1)$ and the other in $(1,2)$?`,
      choices: [String.raw`$\tfrac34<m<1$`, String.raw`$m<1$`, String.raw`$1<m<\tfrac32$`, String.raw`no value of $m$`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The condition is $f(0)>0$, $f(1)<0$ and $f(2)>0$. Necessary: $1$ is between the roots, and $0$ and $2$ are not. Sufficient: by {{ref:thm-loc}}, part 1, $f(1)<0$ puts $1$ between the roots $r_1<r_2$, and $f(0)>0$ and $f(2)>0$ put $0$ and $2$ outside $[r_1,r_2]$, so $0<r_1<1<r_2<2$. Here $f(0)=4m-3$, $f(1)=2m-2$ and $f(2)=1$, so $\frac34<m<1$: choice (A).`
    },
    "r-umd22": {
      kind: "practice", slug: "2022-umd-hsmc-part-i-21",
      hints: [String.raw`What happens to the equation when $x$ is replaced by $\frac1x$?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $x>0$ be a root. Dividing by $x^2$ gives $a\left(x^2+\frac1{x^2}\right)+b\left(x+\frac1x\right)+1=0$. Put $t=x+\frac1x$; since $(x-1)^2\ge0$, $x^2+1\ge2x$, so $t\ge2$. Then $x^2+\frac1{x^2}=t^2-2$ and
$$a\left(t^2-2\right)+bt+1=0,\qquad b=\frac{2a-1-at^2}t.$$
So $a+b=a(1-t)+\dfrac{2a-1}t$. For $t\ge2$, $a(1-t)\le-a$, and $\frac{2a-1}t\le\frac{2a-1}2$ because $2a-1>0$. So $a+b\le-a+a-\frac12=-\frac12$, with equality at $t=2$, that is, $x=1$; for example $a=1$, $b=-\frac32$ has the root $1$. The greatest value is $-\frac12$: choice (D).`
    },
    "r-smt13": {
      kind: "practice", slug: "2013-smt-algebra-3",
      answer: "8960", prompt: "Enter the value.",
      solution: String.raw`Such a polynomial is $(x-17)(x-r)$, and its coefficient of $x$ is $-(17+r)$, so $r$ is an integer ({{ref:thm-int}}, part 2); the condition $|r-17|\le17$ means $0\le r\le34$. The sum of the coefficients is the value at $1$: $(1-17)(1-r)=16(r-1)$. Summing over $r=0,\dots,34$:
$$16\left(\sum_{r=0}^{34}r-35\right)=16(595-35)=8{,}960.$$`
    },
    "r-own-comp": {
      kind: "practice",
      problem: String.raw`Find the sum of the squares of all real solutions of $\left(x^2-6\right)^2-6=x$.`,
      answer: "24", prompt: "Enter the value.",
      solution: String.raw`With $f(x)=x^2-6$, the identity of Section A2.6.4 gives
$$f(f(x))-x=\left(x^2-x-6\right)\left(x^2+x-5\right).$$
The first factor has the roots $3$ and $-2$. The second has discriminant $21>0$, so two real roots, with sum $-1$ and product $-5$, and the sum of their squares is $(-1)^2-2(-5)=11$. The total is $9+4+11=24$.`
    },
    "r-proof": {
      kind: "practice", proof: true,
      hints: [String.raw`Is there a combination of $f(1)$, $f(2)$ and $f(3)$ that does not depend on $p$ and $q$?`],
      problem: String.raw`Let $f(x)=x^2+px+q$ with real $p$ and $q$. Prove that at least one of $|f(1)|$, $|f(2)|$, $|f(3)|$ is at least $\frac12$.`,
      solution: String.raw`Compute
$$\begin{aligned}&f(1)-2f(2)+f(3)\\&\quad=(1-8+9)+p(1-4+3)+q(1-2+1)\\&\quad=2.\end{aligned}$$
If all three absolute values were less than $\frac12$, then
$$\begin{aligned}2&=|f(1)-2f(2)+f(3)|\\&\le|f(1)|+2|f(2)|+|f(3)|\\&<\tfrac12+1+\tfrac12=2,\end{aligned}$$
a contradiction. The bound $\frac12$ cannot be improved: $f(x)=(x-2)^2-\frac12$ has $f(1)=f(3)=\frac12$ and $f(2)=-\frac12$.`
    },
    "ch-amc09": {
      kind: "practice", slug: "2009-amc-12a-23",
      hints: [String.raw`How is the graph of $g$ obtained from the graph of $f$, and where is its vertex?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $f(x)=a(x-h)^2+k$. Then
$$g(x)=-f(100-x)=-a\big(x-(100-h)\big)^2-k,$$
the same parabola turned upside down, with vertex $(100-h,-k)$. The graph of $g$ passes through $(h,k)$: $-a(100-2h)^2-k=k$, so $-\frac ka=\frac{D^2}2$ with $D=|100-2h|$, the distance between the two axes. ($D>0$, since $D=0$ would give $k=0$ and only two intercepts.) So the roots of $f$ are $h\pm w$ and those of $g$ are $100-h\pm w$, with $w=\frac D{\sqrt2}$.

{{fig:two-parabolas}}

Take $h<50$ ({{ref:fig:two-parabolas}}); the case $h>50$ is the mirror image in $x=50$ and has the same gaps. The roots are $h-w$, $h+w$, $h+D-w$, $h+D+w$, and since $D<2w$ (as $\sqrt2<2$), the order is
$$\begin{gathered}x_1=h-w,\qquad x_2=h+D-w,\\x_3=h+w,\qquad x_4=h+D+w.\end{gathered}$$
So $x_3-x_2=2w-D=D(\sqrt2-1)=150$ and
$$\begin{aligned}x_4-x_1&=D(\sqrt2+1)=\frac{150(\sqrt2+1)}{\sqrt2-1}\\&=150\left(\sqrt2+1\right)^2=450+300\sqrt2.\end{aligned}$$
So $m+n+p=450+300+2=752$: choice (D).`
    },
    "ch-arml11": {
      kind: "practice", slug: "2011-arml-individual-8",
      hints: [String.raw`For which numbers $r$ does $f(x)=r$ have exactly one solution?`],
      answer: "-32/9", prompt: "Enter the value.",
      solution: String.raw`Let the roots of $f$ be $2$ and $r$ (real, since one root is). Then $f(f(x))=0$ exactly when $f(x)=2$ or $f(x)=r$. If $r=2$, the solutions of $f(x)=2$ are symmetric about the axis $x=2$, so $\{5\}$ cannot be the whole solution set. So $r\ne2$, the two equations have no common solution, and together they have only the solution $5$. So one of them has the single solution $5$, which makes $5$ the axis and the vertex value $f(5)$ equal to $2$ or $r$; and the other has no solution. The axis is halfway between the roots: $\frac{2+r}2=5$, so $r=8$, and $f(x)=a(x-2)(x-8)$ with $f(5)=-9a$.

If $f(5)=2$, then $a=-\frac29$, $f$ opens downward with greatest value $2$, and $f(x)=8$ has no solution, as required. If $f(5)=8$, then $a=-\frac89$, the greatest value is $8$, and $f(x)=2$ has two solutions, which is not allowed. So $f(x)=-\frac29(x-2)(x-8)$ and $f(0)=-\frac29\cdot16=-\frac{32}9$.`
    },
    "ch-hmmt11": {
      kind: "practice", slug: "2011-hmmt-february-algebra-and-combinatorics-11",
      hints: [String.raw`Which values must $f(x)$ take when $f(f(x))=0$? How can three solutions be shared out among them?`],
      answer: "(11-sqrt(13))/2", prompt: "Enter the exact value.",
      solution: String.raw`$f(x)=(x+3)^2+c-9$, with vertex value $c-9$. If $c\ge9$, the roots of $f$ are at most $-3$ (or absent), and $f(x)=r$ with $r\le-3<0\le c-9$ has no solution; so $c<9$. Then the roots of $f$ are $r_1=-3-s<r_2=-3+s$ with $s=\sqrt{9-c}>0$, and $f(f(x))=0$ means $f(x)=r_1$ or $f(x)=r_2$. The equation $f(x)=r$ has two, one or no solutions as $r$ is above, equal to or below $c-9$, and the two equations share no solution. Three solutions in all need one equation with one solution and the other with two: since $r_1<r_2$, this means $r_1=c-9<r_2$. (If $r_2=c-9$, then $r_1<c-9$ and there is only one solution.)

Now $c-9=-s^2$, so $-3-s=-s^2$, that is, $s^2-s-3=0$, and $s=\frac{1+\sqrt{13}}2$. Then $c=9-s^2=9-(s+3)=6-s=\dfrac{11-\sqrt{13}}2$.`
    },
    "ch-arml13": {
      kind: "practice", slug: "2013-arml-individual-7",
      hints: [String.raw`What does the point $(0,0)$ say about $c$, and what is the second root?`],
      answer: "8", prompt: "Enter the number.",
      solution: String.raw`The point $(0,0)$ gives $c=0$, so $f(x)=x(ax+b)$, with roots $0$ and $r=-\frac ba$, which must be an integer. The point $(15,225)$ gives $15(15a+b)=225$, so $b=15-15a$. Then $r=-\frac ba=15-\frac{15}a$, an integer exactly when $a$ divides $15$. So $a\in\{\pm1,\pm3,\pm5,\pm15\}$, each with integer $b$ and $r$: $8$ functions. For instance $a=-1$ gives $f(x)=-x^2+30x$, with roots $0$ and $30$.`
    },
    "ch-aime17": {
      kind: "practice", slug: "2017-aime-ii-6",
      hints: [String.raw`Which perfect square is $n^2+85n$ close to, and how can the fraction in it be avoided?`],
      answer: "195", prompt: "Enter the integer answer.",
      solution: String.raw`Let $n^2+85n+2017=m^2$ with $m>0$. Multiply by $4$ and complete the square: $(2n+85)^2+843=4m^2$, so
$$(2m-2n-85)(2m+2n+85)=843=3\cdot281,$$
with $281$ prime. The second factor is positive, so the first is too, and it is the smaller: the pairs are $(1,843)$ and $(3,281)$. Subtracting, $4n+170=842$ or $278$, so $n=168$ or $n=27$. Both work: $27^2+85\cdot27+2017=5{,}041=71^2$ and $168^2+85\cdot168+2017=44{,}521=211^2$. The sum is $195$.`
    },
    "ch-own-abc": {
      kind: "practice",
      hints: [String.raw`At which three points is the condition $|f(x)|\le1$ easiest to use, and what do they say about $a$, $b$, $c$?`],
      problem: String.raw`A quadratic $f(x)=ax^2+bx+c$ satisfies $|f(x)|\le1$ for every $x$ in $[-1,1]$. Find the greatest possible value of $|a|+|b|+|c|$.`,
      answer: "3", prompt: "Enter the value.",
      solution: String.raw`Let $p=f(1)$, $q=f(-1)$, $r=f(0)$, each in $[-1,1]$. Then $c=r$, $b=\frac{p-q}2$ and $a=\frac{p+q}2-r$, so
$$|a|+|b|+|c|\le\left|\frac{p+q}2\right|+\left|\frac{p-q}2\right|+2|r|.$$
For real $u$ and $v$, one of $|u+v|$ and $|u-v|$ is $|u|+|v|$ and the other is $\big||u|-|v|\big|$, so $\frac{|u+v|+|u-v|}2=\max(|u|,|v|)$. Hence the bound is $\max(|p|,|q|)+2|r|\le3$. It is reached by $f(x)=2x^2-1$: for $x$ in $[-1,1]$, $0\le x^2\le1$ gives $-1\le2x^2-1\le1$, and $|a|+|b|+|c|=2+0+1=3$. The greatest value is $3$.`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme69", "r-own-sym", "r-amc13", "r-own-interval", "r-hmmt22", "r-own-int", "r-ahsme79", "r-own-loc", "r-umd22", "r-smt13", "r-own-comp", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-arml13", "ch-amc09", "ch-aime17", "ch-arml11", "ch-hmmt11", "ch-own-abc"] },
  marks: { hard: ["ch-arml11", "ch-hmmt11", "ch-own-abc"] }
};
