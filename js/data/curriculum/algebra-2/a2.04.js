// New curriculum, Algebra II, Chapter A2.4: Logarithms II (algebra-2/A2.4).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.4.md (batch plan:
// curriculum/batches/B7-functions-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_04.py; figures by figures/a2_04.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.4"] = {
  title: "Logarithms II",
  opening: {
    body: String.raw`Chapter A2.3 treated each logarithm as a number to be found: $\log_381=4$, $\log_{2^b}2^{1000}=\frac{1000}b$. Most logarithms cannot be found exactly, and a problem then asks something else: which of two logarithms is larger, for which $x$ an expression is defined, how many solutions an equation has, how many digits a number has. These are questions about $\log_bx$ as a function of $x$.

{{item:open-compare}}

The answer did not need the value of either logarithm, only on which side of $2$ each one lies. That comparison rests on a property of the function $\log_bx$ that this chapter proves first: it is increasing when $b>1$ and decreasing when $0<b<1$.

Section A2.4.1 defines the logarithmic function, proves its monotonicity and uses it to find domains of composite expressions. Section A2.4.2 draws the graphs and uses them to compare, locate and bound. Section A2.4.3 solves inequalities and equations whose number of solutions depends on a parameter. Section A2.4.4 counts the digits of large numbers.

### What you need

- Logarithms, their laws and change of base (Chapter A2.3).
- Monotonicity of exponential functions (Section A2.2.6).
- Quadratic inequalities and sign charts (A1.8); the greatest integer function $\lfloor x\rfloor$ (N1.6), in Section A2.4.4.`
  },
  sections: {
    "A2.4.1": {
      body: String.raw`:::definition def-logfn | Logarithmic function | ; logarithmic function
For a base $b>0$ with $b\ne1$, the __logarithmic function__ with base $b$ is $f(x)=\log_bx$. Its domain is $(0,\infty)$ and its range is all of $\mathbb R$.
:::

The domain is the set of positive numbers because only positive numbers have logarithms (Section A2.3.1). The range is all of $\mathbb R$ because every real $y$ is a value: $y=\log_b\left(b^y\right)$.

:::theorem thm-mono | Monotonicity of logarithmic functions | the monotonicity of logarithms
Let $b>0$, $b\ne1$, and let $M>0$, $N>0$.
1. If $b>1$, then $\log_bM<\log_bN$ exactly when $M<N$. If $0<b<1$, then $\log_bM<\log_bN$ exactly when $M>N$.
2. For every real $c$: if $b>1$, then $\log_bM>c$ exactly when $M>b^c$; if $0<b<1$, then $\log_bM>c$ exactly when $M<b^c$.
3. In particular, for $b>1$, $\log_bM>0$ exactly when $M>1$; for $0<b<1$, $\log_bM>0$ exactly when $M<1$.
:::

__Proof.__ Let $m=\log_bM$ and $n=\log_bN$, so that $M=b^m$ and $N=b^n$. If $b>1$, then $b^m<b^n$ exactly when $m<n$ (Chapter A2.2, monotonicity of exponential functions); that is, $M<N$ exactly when $\log_bM<\log_bN$. If $0<b<1$, the exponential function is decreasing and the direction reverses. Part 2 is part 1 with $N=b^c$, whose logarithm is $c$, and part 3 is part 2 with $c=0$. $\square$

So a base greater than $1$ keeps every inequality between arguments and a base between $0$ and $1$ reverses it. Part 2 is the form used most: it turns a condition on a logarithm into a condition on its argument.

### Domains of composite expressions

An expression built from logarithms, roots and fractions is defined exactly where every piece is: each logarithm has a positive argument and an allowed base, each even root a nonnegative radicand, each denominator a nonzero value. The domain is the set where all the conditions hold at once.

{{item:c-domain}}

{{item:c-quad}}

When logarithms are nested, the conditions come from the outside in. The outer logarithm needs a positive argument; that argument is itself a logarithm, and {{ref:thm-mono}}, part 2, turns "positive" into a condition on the next argument.

{{item:ex-amc04}}

### A quotient under a root

A root of a quotient needs a sign chart. Here the sign chart is easier in the variable $L=\log n$, and monotonicity translates the answer back to $n$.

{{item:ex-amc23b}}

### Zeros and fixed points

Since $\log_b1=0$ for every base, $\log_bg(x)=0$ exactly when $g(x)=1$, and every graph $y=\log_bx$ passes through $(1,0)$. A graph that involves an unknown base therefore has a point that does not depend on the base: the point where the argument equals $1$.

{{item:c-fixed}}

### Practice

{{item:p-umd15}}

{{item:p-umd24}}

{{item:p-umd25}}

{{item:p-ahsme75}}`
    },
    "A2.4.2": {
      body: String.raw`{{item:c-reflect}}

:::theorem thm-graph | Graphs of logarithmic functions | graph of a logarithmic function
Let $b>0$, $b\ne1$.
1. A point $(u,v)$ lies on the graph of $y=b^x$ exactly when $(v,u)$ lies on the graph of $y=\log_bx$. So the two graphs are reflections of each other in the line $y=x$.
2. For $x>0$, $\log_{1/b}x=-\log_bx$. So the graphs of $\log_bx$ and $\log_{1/b}x$ are reflections of each other in the $x$-axis.
3. Every graph $y=\log_bx$ passes through $(1,0)$ and $(b,1)$, lies entirely to the right of the $y$-axis, and meets every horizontal line exactly once.
:::

__Proof.__ Part 1 is the definition: $v=b^u$ exactly when $u=\log_bv$, and exchanging the coordinates of every point is the reflection in $y=x$. Part 2 is change of base: $\log_{1/b}x=\dfrac{\log_bx}{\log_b(1/b)}=\dfrac{\log_bx}{-1}$. In part 3, $\log_b1=0$ and $\log_bb=1$; the domain is $(0,\infty)$; and each height $y$ is reached at the single point $x=b^y$. $\square$

{{fig:graphs}}

{{ref:fig:graphs}} shows the shape. For $b>1$ the graph rises, slowly: it reaches height $10$ only at $x=b^{10}$. Toward $x=0$ it falls below every level, since $\log_bx<-k$ for $0<x<b^{-k}$, so it approaches the $y$-axis without meeting it.

### Ranges and comparisons

On an interval, a monotonic function takes its extreme values at the ends. A logarithm on $[p,q]$ has the range between $\log_bp$ and $\log_bq$, in an order the base decides.

{{item:c-range}}

To compare logarithms that cannot be computed, compare each with a benchmark: its sign (is the argument above or below $1$?), or a nearby integer (is the argument above or below a power of the base?).

{{item:c-compare}}

### A base below one reverses

{{item:ex-amc14}}

### Points on a graph

A point on $y=\log_bx$ is $(t,\log_bt)$: one unknown, not two. Conditions on such points become equations in $t$.

{{item:ex-amc23a}}

### Where graphs meet

{{item:ex-amc16}}

### A logarithm is smaller than its argument

Many arguments need a rough bound rather than a value. For $b\ge1$, $\log_{10}b<b$: if $n$ is the integer with $n\le b<n+1$, then $b<n+1\le10^n\le10^b$, because $n+1\le10^n$ for every integer $n\ge1$ (it holds for $n=1$, and multiplying by $10$ preserves it). Then $\log_{10}b<b$ by {{ref:thm-mono}}.

{{item:ex-amc07b}}

### Practice

{{item:p-ahsme97}}

{{item:p-ahsme91}}

{{item:p-umd04}}

{{item:p-ahsme69}}

{{item:p-ahsme65}}`
    },
    "A2.4.3": {
      body: String.raw`An inequality between logarithms in one base is an inequality between their arguments, kept or reversed by the base.

:::corollary cor-ineq | Logarithmic inequalities | ; logarithmic inequalities
Let $b>0$, $b\ne1$. If $b>1$, then $\log_bf<\log_bg$ exactly when $0<f<g$. If $0<b<1$, then $\log_bf<\log_bg$ exactly when $f>g>0$.
:::

This is {{ref:thm-mono}}, part 1, with the conditions that make both logarithms exist written in.

The method for an inequality is the method of Section A2.3.2 with one more decision:

1. write down the conditions of the original inequality;
2. bring each side to a single logarithm in one base;
3. compare the arguments, keeping the inequality if the base exceeds $1$ and reversing it if the base is below $1$; with an unknown base, treat the two cases separately;
4. intersect with the conditions of step 1.

As with equations, combining logarithms in step 2 can enlarge the domain, so the conditions must come from the original inequality.

{{item:c-ineq}}

{{item:c-case}}

### Counting integer solutions

{{item:ex-amc14b}}

### How many solutions: a parameter

When an equation contains a parameter, the question is often how many solutions it has. After the conditions are written down and the logarithms removed, the equation usually takes the form "parameter $=$ a function of $x$" on an interval, and the number of solutions is the number of times a horizontal line meets a graph.

{{item:ex-param}}

{{fig:arc}}

### A variable base and integer counts

{{item:ex-aime05}}

### Equations with the unknown in base and exponent

An equation such as $x^{\log x}=c$ has the unknown in two places. Taking the logarithm of both sides (both are positive) gives $(\log x)^2=\log c$, a quadratic in $\log x$; each root $t$ gives exactly one $x=10^t$.

### Practice

{{item:p-utah11}}

{{item:p-umd21}}

{{item:p-ahsme62}}

{{item:p-ahsme65b}}

{{item:p-aime95}}`
    },
    "A2.4.4": {
      body: String.raw`The number $999$ has three digits and $1000$ has four. Adding $1$ changed the length, but adding $1$ to $1000$ does not: the number of digits changes only at the powers of $10$.

{{item:c-four}}

:::theorem thm-digits | Number of digits | the digit count formula
Let $b\ge2$ be an integer. A positive integer $n$ has exactly $d$ digits in base $b$ exactly when
$$b^{d-1}\le n<b^d,\quad\text{that is,}\quad d-1\le\log_bn<d.$$
So $n$ has $\lfloor\log_bn\rfloor+1$ digits in base $b$.
:::

__Proof.__ The $d$-digit numerals in base $b$ are those with a nonzero first digit. The smallest is $1$ followed by $d-1$ zeros, which is $b^{d-1}$, and the largest has every digit equal to $b-1$, which is $b^d-1$. Every integer between them is written with exactly $d$ digits, because each positive integer has one base-$b$ representation, and a numeral with fewer digits is below $b^{d-1}$ while one with more is at least $b^d$. So $n$ has $d$ digits exactly when $b^{d-1}\le n\le b^d-1$, that is, $b^{d-1}\le n<b^d$. Taking $\log_b$, which is increasing ({{ref:thm-mono}}), gives $d-1\le\log_bn<d$, and the integer $d-1$ with this property is $\lfloor\log_bn\rfloor$. $\square$

The formula needs $\log_bn$ to the nearest integer and no closer, except when $\log_bn$ is very near an integer. Then a decimal approximation of the logarithm is not enough, and the comparison with a power of $b$ must be made exactly.

{{item:c-digits}}

### Bounds without tables

{{item:ex-umd08}}

### Another base

{{item:ex-amc24}}

### The first digit

The fractional part of $\log n$ decides the first digit of $n$. Write $n=10^k\cdot m$ with $k=\lfloor\log n\rfloor$ and $1\le m<10$; then $\log m=\log n-k$ is the fractional part of $\log n$, and the first digit of $n$ is the integer part of $m$. In particular, $n$ begins with $1$ exactly when $\log n-\lfloor\log n\rfloor<\log2$.

{{item:ex-smt12}}

### Practice

{{item:p-ahsme93}}

{{item:p-ahsme69b}}

{{item:p-chmmc10}}

{{item:p-aime96}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The logarithmic function $\log_bx$ has domain $(0,\infty)$ and range $\mathbb R$ ({{ref:def-logfn}}). It is increasing for $b>1$ and decreasing for $0<b<1$, so $\log_bM>c$ becomes $M>b^c$ or $M<b^c$ ({{ref:thm-mono}}); this turns the domains of nested expressions and every logarithmic inequality into conditions on the arguments ({{ref:cor-ineq}}). Its graph is the reflection of $b^x$ in $y=x$, and $\log_{1/b}x=-\log_bx$ ({{ref:thm-graph}}). A positive integer $n$ has $\lfloor\log_bn\rfloor+1$ digits in base $b$, because $b^{d-1}\le n<b^d$ ({{ref:thm-digits}}).

### Signals to look for

- A logarithm inside a logarithm: find the domain from the outside in, one condition per layer.
- A logarithm compared with a number: rewrite as a comparison of the argument with a power of the base, keeping or reversing the inequality.
- Several logarithms that cannot be computed: compare each with $0$ or with a nearby integer.
- A base that is a variable: split into base above $1$ and base below $1$.
- "How many solutions" with a parameter: isolate the parameter and count crossings of a horizontal line with a graph.
- The unknown in a base and an exponent: take logarithms and solve a quadratic in the logarithm.
- "How many digits": find the powers of the base on either side; use logarithms only when they are far from an integer.
- Always: write the conditions from the original expression, before any law changes it.

### Where this goes next

Chapter A2.5 studies symmetry and periodicity for functions in general. Inverse functions in general, of which $\log_b$ and $b^x$ are the first example, are in Chapter A2.8.

### Reference cards

- [[log-rules]] The laws of logarithms, which hold for positive arguments.
- [[log-substitution]] Naming a logarithm to turn an equation or inequality into a polynomial one.
- [[digit-count]] The number of digits of $n$ in base $b$, $\lfloor\log_bn\rfloor+1$.`
  },
  items: {
    "open-compare": {
      kind: "checkpoint",
      q: String.raw`Without a calculator, which is larger, $\log_25$ or $\log_37$?`,
      choices: [String.raw`$\log_25$`, String.raw`$\log_37$`, String.raw`they are equal`, String.raw`it cannot be decided without a calculator`],
      answer: "A",
      solution: String.raw`Compare each with $2$. If $\log_25\le2$, then $5=2^{\log_25}\le2^2=4$, because $2^x$ is increasing; that is false, so $\log_25>2$. If $\log_37\ge2$, then $7=3^{\log_37}\ge3^2=9$, also false, so $\log_37<2$. Hence $\log_25>2>\log_37$.`
    },
    "c-domain": {
      kind: "checkpoint",
      q: String.raw`What is the domain of $f(x)=\sqrt{2-x}+\ln(x-1)$?`,
      choices: [String.raw`$(1,2]$`, String.raw`$[1,2]$`, String.raw`$(1,2)$`, String.raw`$(-\infty,2]$`],
      answer: "A",
      solution: String.raw`The root needs $2-x\ge0$, that is, $x\le2$; the logarithm needs $x-1>0$, that is, $x>1$. Both hold exactly on $(1,2]$. The endpoint $2$ is included (the root of $0$ is $0$) and $1$ is not ($\ln0$ does not exist).`
    },
    "c-quad": {
      kind: "checkpoint",
      q: String.raw`What is the domain of $g(x)=\log_2\left(x^2-2x-3\right)$?`,
      choices: [String.raw`$(-1,3)$`, String.raw`$(-\infty,-1)\cup(3,\infty)$`, String.raw`$(3,\infty)$`, String.raw`$(-\infty,-3)\cup(1,\infty)$`],
      answer: "B",
      solution: String.raw`The argument must be positive: $x^2-2x-3=(x-3)(x+1)>0$. A product of two factors is positive when both have the same sign: $x>3$, or $x<-1$. Choice (B).`
    },
    "c-fixed": {
      kind: "checkpoint",
      q: String.raw`For every base $a>0$ with $a\ne1$, the graph of $y=\log_a(x-1)+2$ passes through one and the same point. Which point?`,
      choices: [String.raw`$(1,2)$`, String.raw`$(2,2)$`, String.raw`$(2,0)$`, String.raw`$(0,2)$`],
      answer: "B",
      solution: String.raw`The value of $\log_a(x-1)$ is independent of $a$ when the argument is $1$, that is, at $x=2$, where it is $0$ for every base. Then $y=0+2=2$: the point $(2,2)$.`
    },
    "ex-amc04": {
      kind: "example", slug: "2004-amc-12a-16",
      title: "Four nested logarithms",
      solution: String.raw`Name the layers: $w=\log_{2001}x$, $v=\log_{2002}w$ and $u=\log_{2003}v$, so the expression is $\log_{2004}u$. Work from the outside in, using {{ref:thm-mono}}, part 2, with bases greater than $1$ at every step:
$$\begin{aligned}\log_{2004}u\ \text{defined}&\iff u>0\iff v>1\\&\iff w>2002\\&\iff x>2001^{2002}.\end{aligned}$$
Each step also makes the inner logarithms defined: $x>2001^{2002}$ gives $x>0$, then $\log_{2001}x>0$, and so on. So $c=2001^{2002}$, choice (B).

The pattern "positive, greater than $1$, greater than the next base" is the whole problem: the outer logarithm needs a positive argument, and a logarithm is positive exactly when its argument exceeds $1$.`
    },
    "ex-amc23b": {
      kind: "example", slug: "2023-amc-12b-7",
      title: "A sign chart in the logarithm",
      solution: String.raw`__The conditions.__ The logarithms need $n>0$, so $n\ge1$. Write $L=\log n\ge0$; then $\log\left(n^2\right)=2L$, and the expression is
$$\sqrt{\frac{2L-L^2}{L-3}}=\sqrt{\frac{L(2-L)}{L-3}},$$
which is a real number exactly when $L\ne3$ and the quotient is at least $0$.

__The sign chart, in $L\ge0$.__ At $L=0$ and $L=2$ the quotient is $0$. For $0<L<2$ the numerator is positive and the denominator negative. For $2<L<3$ both are negative, so the quotient is positive. For $L>3$ the numerator is negative and the denominator positive. So $L=0$, $L=2$ or $2<L<3$.

__Back to $n$.__ By {{ref:thm-mono}}, $L=0$ means $n=1$, $L=2$ means $n=100$, and $2<L<3$ means $100<n<1000$, which gives $899$ integers. The total is $1+1+899=901$: choice (E).

The chart was drawn in $L$, where the expression is a rational function; monotonicity then carried the intervals back to $n$ without changing their order.`
    },
    "p-umd15": {
      kind: "practice", slug: "2015-umd-hsmc-part-i-14",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`From the outside in, each square root needs a nonnegative radicand and each logarithm a positive argument:
$$\begin{aligned}&\log\sqrt{\log\sqrt{\log x}}\ge0\\\iff{}&\sqrt{\log\sqrt{\log x}}\ge1\\\iff{}&\log\sqrt{\log x}\ge1\\\iff{}&\sqrt{\log x}\ge10\\\iff{}&\log x\ge100\iff x\ge10^{100}.\end{aligned}$$
Each step is {{ref:thm-mono}} (base $10$) or the fact that $\sqrt u\ge c$ exactly when $u\ge c^2$ for $c\ge0$. Every inner expression is then defined, so the condition is exactly $x\ge10^{100}$: choice (E).`
    },
    "p-umd24": {
      kind: "practice", slug: "2024-umd-hsmc-part-i-18",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The outer logarithm needs $\log\left(13-x-x^2\right)>0$, that is, $13-x-x^2>1$ by {{ref:thm-mono}}; this also makes the inner argument positive. So $x^2+x-12<0$, that is, $(x+4)(x-3)<0$, which holds exactly for $-4<x<3$. The domain is one interval of length $7$: choice (A).`
    },
    "p-umd25": {
      kind: "practice", slug: "2025-umd-hsmc-part-i-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Peeling the equation as in Chapter A2.3: $\log_3(\log_5(\log_{10}x))=1$, $\log_5(\log_{10}x)=3$, $\log_{10}x=125$. Now apply $\log_{10}$ repeatedly to $x$ and track only the size, with {{ref:thm-mono}}:
- once: $125$;
- twice: $\log125$, between $2$ and $3$ because $100<125<1{,}000$;
- three times: the logarithm of a number between $2$ and $3$, which is between $0$ and $1$ (above $\log 2>0$);
- four times: the logarithm of a number between $0$ and $1$, which is negative but real;
- five times: the logarithm of a negative number, which is not real.

So the score is $4$: choice (C).`
    },
    "p-ahsme75": {
      kind: "practice", slug: "1975-ahsme-19",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the chain identity $\log_ab\cdot\log_bc=\log_ac$ (Chapter A2.3), $(\log_3x)(\log_x5)=\log_35$ whenever both factors exist, that is, for every $x>0$ with $x\ne1$. At $x=1$ the factor $\log_15$ does not exist. So the equation holds exactly for all positive $x\ne1$: choice (D). An identity holds on its domain, and the domain is the whole answer.`
    },
    "c-reflect": {
      kind: "checkpoint",
      q: String.raw`The point $(3,8)$ lies on the graph of $y=2^x$. Which point lies on the graph of $y=\log_2x$?`,
      choices: [String.raw`$(3,8)$`, String.raw`$(8,3)$`, String.raw`$(-3,8)$`, String.raw`$(3,-8)$`],
      answer: "B",
      solution: String.raw`$2^3=8$ says $\log_28=3$, so $(8,3)$ is on the graph of $\log_2x$. The coordinates are exchanged: the same statement read the other way.`
    },
    "c-range": {
      kind: "checkpoint",
      q: String.raw`What is the range of $y=\log_{1/2}x$ for $\tfrac14\le x\le8$?`,
      choices: [String.raw`$[-2,3]$`, String.raw`$[-3,2]$`, String.raw`$\left[\tfrac14,8\right]$`, String.raw`$(-\infty,2]$`],
      answer: "B",
      solution: String.raw`The base is below $1$, so the function is decreasing ({{ref:thm-mono}}): its largest value is at the left end, $\log_{1/2}\frac14=2$, and its smallest at the right end, $\log_{1/2}8=-3$. Every value between is taken once, so the range is $[-3,2]$. Choice (A) is the range of $\log_2x$ on the same interval.`
    },
    "c-compare": {
      kind: "checkpoint",
      q: String.raw`Let $p=\log_{1/2}3$, $q=\log_32$ and $r=\log_23$. Which order is correct?`,
      choices: [String.raw`$p<q<r$`, String.raw`$q<p<r$`, String.raw`$p<r<q$`, String.raw`$q<r<p$`],
      answer: "A",
      solution: String.raw`$p<0$ because the base is below $1$ and $3>1$. $0<q<1$ because $1<2<3$ and the base $3$ exceeds $1$. $r>1$ because $3>2$. So $p<q<r$. (Also $q=\frac1r$ by Chapter A2.3, which agrees.)`
    },
    "ex-amc14": {
      kind: "example", slug: "2014-amc-12a-18",
      title: "Alternating bases",
      solution: String.raw`Peel from the outside, keeping each inequality for bases above $1$ and reversing it for bases below $1$ ({{ref:thm-mono}}, part 2).

- $\log_{1/2}(\cdots)$ needs $\log_4(\cdots)>0$, that is, $\log_{1/4}\left(\log_{16}\left(\log_{1/16}x\right)\right)>1$ (base $4>1$).
- Base $\frac14<1$ reverses: $0<\log_{16}\left(\log_{1/16}x\right)<\left(\tfrac14\right)^1=\tfrac14$.
- Base $16>1$ keeps: $1<\log_{1/16}x<16^{1/4}=2$.
- Base $\frac1{16}<1$ reverses: $\left(\tfrac1{16}\right)^2<x<\left(\tfrac1{16}\right)^1$, that is, $\tfrac1{256}<x<\tfrac1{16}$.

At each step the lower condition (the argument positive) was kept alongside the upper one. The domain is an interval of length $\frac1{16}-\frac1{256}=\frac{15}{256}$, so $m+n=271$: choice (C).

The bases alternate, so the inequalities flip at every second step; writing each step's direction down is what keeps the work right.`
    },
    "ex-amc23a": {
      kind: "example", slug: "2023-amc-12a-6",
      title: "A midpoint on the graph",
      solution: String.raw`Let $A=(p,\log_2p)$ and $B=(q,\log_2q)$ ({{ref:fig:ex-amc23a}}). The midpoint is $(6,2)$, so
$$p+q=12,\qquad \log_2p+\log_2q=4.$$
The second says $\log_2(pq)=4$, so $pq=16$. Then
$$(p-q)^2=(p+q)^2-4pq=144-64=80,$$
and the difference of the $x$-coordinates is $\sqrt{80}=4\sqrt5$: choice (D). Here $p$ and $q$ are the roots of $t^2-12t+16=0$, namely $6\pm2\sqrt5$, both positive, so both points exist.

{{fig:ex-amc23a}}`
    },
    "ex-amc16": {
      kind: "example", slug: "2016-amc-12a-16",
      title: "Four graphs, one variable",
      solution: String.raw`Write every function in terms of $t=\log_3x$. By {{ref:thm-graph}}, part 2, and the reciprocal identity of Chapter A2.3,
$$\begin{gathered}\log_3x=t,\qquad \log_{1/3}x=-t,\\ \log_x3=\frac1t,\qquad \log_x\tfrac13=-\frac1t,\end{gathered}$$
the last two only for $x\ne1$, that is, $t\ne0$. A point with positive $x$ lies on two graphs when two of these values agree; since $t$ determines $x$, count the pairs:

- $t=-t$: $t=0$, the point $(1,0)$, where the two reciprocals do not exist;
- $\frac1t=-\frac1t$: impossible;
- $t=\frac1t$: $t=\pm1$, the points $(3,1)$ and $\left(\frac13,-1\right)$;
- $-t=-\frac1t$: $t=\pm1$, the points $(3,-1)$ and $\left(\frac13,1\right)$;
- $t=-\frac1t$ or $-t=\frac1t$: $t^2=-1$, impossible.

The points found are all different, so there are $5$: choice (D). {{ref:fig:four}} shows them.

{{fig:four}}

Using one variable for all four functions turned a question about curves into a question about four expressions in $t$.`
    },
    "ex-amc07b": {
      kind: "example", slug: "2007-amc-12b-17",
      title: "Deciding a sign",
      solution: String.raw`__$a$ is negative.__ Suppose $a\ge1$. If $b\le1$, then $\log_{10}b\le0<ab^2$, which is impossible. If $b>1$, then $\log_{10}b<b<b^2\le ab^2$ by the bound above, again impossible. So $a\le-1$.

__Where $b$ lies.__ Now $\log_{10}b=ab^2<0$, so $0<b<1$ by {{ref:thm-mono}}, part 3, and then $\frac1b>1$.

__The median.__ The five numbers in order are $a<0<b<1<\frac1b$, so the median is $b$: choice (D).

No value of $a$ or $b$ was needed, only on which side of $0$ and $1$ each one lies.`
    },
    "p-ahsme97": {
      kind: "practice", slug: "1997-ahsme-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The two points are $(k,\log_5k)$ and $(k,\log_5(k+4))$, with $k>0$ ({{ref:fig:p-ahsme97}}). Since $k+4>k$, the second is higher ({{ref:thm-mono}}), so
$$\log_5(k+4)-\log_5k=\log_5\frac{k+4}k=\frac12,$$
that is, $\frac{k+4}k=\sqrt5$. Then $k=\frac4{\sqrt5-1}=\sqrt5+1$, so $a=1$, $b=5$ and $a+b=6$: choice (A).

{{fig:p-ahsme97}}`
    },
    "p-ahsme91": {
      kind: "practice", slug: "1991-ahsme-24",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A rotation of $90^\circ$ counterclockwise about the origin sends $(x,y)$ to $(-y,x)$. The points of $G$ are $(t,\log t)$ for $t>0$, so the points of $G'$ are $(X,Y)=(-\log t,\,t)$. Then $X=-\log Y$, that is, $\log Y=-X$ and $Y=10^{-X}$. So $G'$ is $y=10^{-x}$: choice (D). As a check, $(1,0)$ on $G$ goes to $(0,1)$, which is on $y=10^{-x}$.`
    },
    "p-umd04": {
      kind: "practice", slug: "2004-umd-hsmc-part-i-11",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $6>5$, $\log_56>1$, and since $1<5<6$, $0<\log_65<1$ ({{ref:thm-mono}}). Then, with the monotonicity of exponential functions (Chapter A2.2):
- (D) $3^{\log_56}>3^1=3$;
- (A) $2^{\log_56}<3^{\log_56}$, a smaller base with the same positive exponent;
- (B) $2^{\log_65}<2^1=2$ and (C) $3^{\log_65}<3^1=3$;
- (E) is $3$.

So (D) is the largest.`
    },
    "p-ahsme69": {
      kind: "practice", slug: "1969-ahsme-25",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The condition is $\log_2(ab)\ge6$, that is, $ab\ge64$ ({{ref:thm-mono}}). For positive $a$ and $b$, $\left(\sqrt a-\sqrt b\right)^2\ge0$ gives $a+b\ge2\sqrt{ab}\ge2\cdot8=16$. The value $16$ is reached at $a=b=8$, where $\log_28+\log_28=6$. So the least value is $16$: choice (D).`
    },
    "p-ahsme65": {
      kind: "practice", slug: "1965-ahsme-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x>0$ the expression is $\log_{10}\dfrac{x^2+3}{x^2}=\log_{10}\left(1+\dfrac3{x^2}\right)$. For $x>\frac23$ the argument lies between $1$ and $1+\frac{27}4<10$, so the value is positive and less than $1$: not (A), (B), (C) or (E). As $x$ grows the argument decreases toward $1$, and for any positive $\varepsilon$, taking $x$ with $\frac3{x^2}<10^\varepsilon-1$ makes the value less than $\varepsilon$ ({{ref:thm-mono}}). So the value can be smaller than any positive number: choice (D).`
    },
    "c-ineq": {
      kind: "checkpoint",
      q: String.raw`Solve $\log_{1/2}(x-1)>-2$.`,
      choices: [String.raw`$x>5$`, String.raw`$1<x<5$`, String.raw`$x<5$`, String.raw`$1<x<\tfrac54$`],
      answer: "B",
      solution: String.raw`The condition is $x>1$. Since $-2=\log_{1/2}4$ and the base is below $1$, the inequality reverses: $x-1<4$. Together, $1<x<5$. Choice (C) forgets the condition; choice (A) forgets to reverse.`
    },
    "c-case": {
      kind: "checkpoint",
      q: String.raw`For which $x>0$, $x\ne1$, is $\log_x2<1$?`,
      choices: [String.raw`$x>2$`, String.raw`$0<x<1$ or $x>2$`, String.raw`$1<x<2$`, String.raw`$0<x<2$, $x\ne1$`],
      answer: "B",
      solution: String.raw`The base is unknown, so split. If $x>1$, then $\log_x2<1=\log_xx$ means $2<x$. If $0<x<1$, the inequality reverses: $2>x$, which holds for every such $x$ (indeed $\log_x2<0$ there). Together: $0<x<1$ or $x>2$.`
    },
    "ex-amc14b": {
      kind: "example", slug: "2014-amc-12b-20",
      title: "An inequality with a gap",
      solution: String.raw`__The conditions.__ $x-40>0$ and $60-x>0$, so $40<x<60$.

__One logarithm, then the arguments.__ For such $x$ the inequality is $\log_{10}\big((x-40)(60-x)\big)<2=\log_{10}100$, and the base exceeds $1$, so
$$\begin{aligned}&(x-40)(60-x)<100\\\iff{}&x^2-100x+2{,}500>0\\\iff{}&(x-50)^2>0.\end{aligned}$$
That holds for every $x\ne50$.

__Intersect.__ The solutions are $40<x<60$ with $x\ne50$; the integers are $41,\dots,59$ without $50$, which is $18$: choice (B).

The product $(x-40)(60-x)$ is largest, exactly $100$, at $x=50$; that single point fails.`
    },
    "ex-param": {
      kind: "example",
      title: "Exactly one solution",
      problem: String.raw`For which real numbers $a$ does the equation $\log(x-1)+\log(3-x)=\log(a-x)$ have exactly one real solution?`,
      solution: String.raw`__The conditions.__ $x-1>0$, $3-x>0$ and $a-x>0$: so $1<x<3$, and $x<a$.

__Removing the logarithms.__ For $1<x<3$ the left side is $\log\big((x-1)(3-x)\big)$, and the equation becomes $(x-1)(3-x)=a-x$. This already makes $a-x$ positive, so the third condition takes care of itself. Solving for $a$:
$$a=x+(x-1)(3-x)=-x^2+5x-3,$$
with $1<x<3$.

__Counting.__ The number of solutions is the number of times the horizontal line $y=a$ meets the arc $y=-x^2+5x-3$, $1<x<3$, drawn in {{ref:fig:arc}}. The parabola has its vertex at $x=\frac52$, where $y=\frac{13}4$; it rises from $(1,1)$ to the vertex and falls to $(3,3)$, and both ends are open.
- For $a\le1$ or $a>\frac{13}4$ the line misses the arc.
- For $1<a\le3$ it meets the rising part once and misses the falling part, which stays above $3$ (its end $(3,3)$ is not on the arc).
- For $3<a<\frac{13}4$ it meets both parts: two solutions.
- For $a=\frac{13}4$ it touches the vertex: one solution.

So there is exactly one solution when $1<a\le3$ or $a=\frac{13}4$.

The case $a=3$ shows why the open end matters: $-x^2+5x-3=3$ gives $x=2$ or $x=3$, and $x=3$ is excluded, so $a=3$ has exactly one solution.`
    },
    "ex-aime05": {
      kind: "example", slug: "2005-aime-ii-5",
      title: "Two bases, two cases",
      solution: String.raw`With $t=\log_ab$, the reciprocal identity gives $\log_ba=\frac1t$ (both $a$ and $b$ are at least $2$, so $t>0$). The equation is $t+\frac6t=5$, that is, $t^2-5t+6=0$, so $t=2$ or $t=3$: $b=a^2$ or $b=a^3$.

__Counting.__ $b=a^2\le2005$ allows $2\le a\le44$, since $44^2=1936$ and $45^2=2025$: $43$ pairs. $b=a^3\le2005$ allows $2\le a\le12$, since $12^3=1728$ and $13^3=2197$: $11$ pairs. No pair is counted twice, because $a^2\ne a^3$ for $a\ge2$. The answer is $43+11=54$.

The size bound $b\le2005$, not the equation, decided the count: monotonicity of $a^2$ and $a^3$ turned it into a bound on $a$.`
    },
    "p-utah11": {
      kind: "practice", slug: "2011-utah-state-math-contest-senior-16",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The conditions are $2<x<9$. Then the inequality is $\log\big((x-2)(9-x)\big)\le1=\log10$, so $(x-2)(9-x)\le10$ ({{ref:cor-ineq}}), that is, $x^2-11x+28\ge0$, or $(x-4)(x-7)\ge0$: $x\le4$ or $x\ge7$. With the conditions, $2<x\le4$ or $7\le x<9$, and the integers are $3$, $4$, $7$, $8$: four values, choice (a).`
    },
    "p-ahsme65b": {
      kind: "practice", slug: "1965-ahsme-31",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write everything in base $10$: with $L=\log x$, $A=\log a$ and $B=\log b$ (both nonzero), the equation is $\dfrac LA\cdot\dfrac LB=\dfrac BA$, that is, $L^2=B^2$. So $L=B$ or $L=-B$: $x=b$ or $x=\frac1b$. These are different because $b\ne1$, and both are positive, so both are solutions: there are $2$, choice (C).`
    },
    "p-umd21": {
      kind: "practice", slug: "2021-umd-hsmc-part-i-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Both sides are positive for $x>0$; taking $\log_{10}$, $(\log x)^2=25$, so $\log x=\pm5$ and $x=10^5$ or $x=10^{-5}$. Their sum is $100{,}000.00001>10^5$: choice (E).`
    },
    "p-ahsme62": {
      kind: "practice", slug: "1962-ahsme-28",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x>0$, take $\log_{10}$ of both sides: $(\log x)^2=3\log x-2$, so $(\log x-1)(\log x-2)=0$ and $x=10$ or $x=100$. Both check: $10^1=\frac{1{,}000}{100}$ and $100^2=\frac{10^6}{100}$. Choice (D).`
    },
    "p-aime95": {
      kind: "practice", slug: "1995-aime-2",
      hints: [String.raw`What does the equation say about $\log_{1995}x$?`],
      answer: "25", prompt: "Enter the last three digits (without leading zeros).",
      solution: String.raw`Both sides are positive for $x>0$. Taking $\log_{1995}$ and writing $t=\log_{1995}x$:
$$\frac12+t^2=2t,\qquad\text{that is,}\qquad t^2-2t+\frac12=0.$$
The discriminant is $4-2=2>0$, so there are two real values of $t$, and each gives one positive $x=1995^t$. The sum of the two values of $t$ is $2$, so the product of the two roots is $1995^{t_1+t_2}=1995^2=3980025$. Its last three digits are $025$.`
    },
    "c-four": {
      kind: "checkpoint",
      q: String.raw`Which condition describes exactly the positive integers $n$ with four digits?`,
      choices: [String.raw`$10^3\le n<10^4$`, String.raw`$10^3<n\le10^4$`, String.raw`$3\le\log n\le4$`, String.raw`$3<\log n<4$`],
      answer: "A",
      solution: String.raw`The smallest four-digit number is $1000=10^3$ and the largest is $9999$, the integer just below $10^4$. Choice (B) excludes $1000$ and includes $10^4$, which has five digits; (C) includes $10^4$; (D) excludes $1000$, whose logarithm is exactly $3$.`
    },
    "c-digits": {
      kind: "checkpoint",
      q: String.raw`Given $2^{10}=1024$, how many digits does $2^{30}$ have?`,
      answer: "10",
      solution: String.raw`$2^{30}=1024^3$. On one side, $1024^3>1000^3=10^9$. On the other, $1024<1100$, so $1024^3<1100^3=1.331\cdot10^9<10^{10}$. So $10^9<2^{30}<10^{10}$, and $2^{30}$ has $10$ digits ({{ref:thm-digits}}).`
    },
    "ex-umd08": {
      kind: "example", slug: "2008-umd-hsmc-part-i-14",
      title: "Pinning $2^{100}$ between powers of ten",
      solution: String.raw`__A lower bound.__ $2^{100}=\left(2^{10}\right)^{10}=1024^{10}>1000^{10}=10^{30}$.

__An upper bound.__ $2^{13}=8192<10^4$, and $2^9=512<10^3$. So
$$2^{100}=\left(2^{13}\right)^7\cdot2^9<10^{28}\cdot10^3=10^{31}.$$
Hence $10^{30}<2^{100}<10^{31}$, and by {{ref:thm-digits}} $2^{100}$ has $D=31$ digits: choice (D).

In logarithms this says $30<100\log2<31$, that is, $0.30<\log2<0.31$. The two inequalities came from two exact comparisons, $2^{10}>10^3$ and $2^{13}<10^4$, which is all a contest expects you to know about $\log2$.`
    },
    "ex-amc24": {
      kind: "example", slug: "2024-amc-12b-6",
      title: "Digits in base five",
      solution: String.raw`__With the approximation.__ By {{ref:thm-digits}} the number of base-$5$ digits is $\lfloor\log_5(5\cdot10^{13})\rfloor+1$, and
$$\begin{aligned}\log_5\left(5\cdot10^{13}\right)&=1+13\log_510=1+\frac{13}{\log_{10}5}\\&\approx1+\frac{13}{0.7}\approx19.6.\end{aligned}$$
So the number has $19+1=20$ digits: choice (B). The value $19.6$ is far from an integer, so the rough value $0.7$ for $\log_{10}5\approx0.699$ cannot change the answer.

__Exactly.__ $5\cdot10^{13}=5^{14}\cdot2^{13}$, and the claim is $5^{19}\le5^{14}\cdot2^{13}<5^{20}$. Dividing by $5^{14}$, this is $5^5\le2^{13}<5^6$, that is, $3125\le8192<15625$, which is true. So the number has exactly $20$ base-$5$ digits.`
    },
    "ex-smt12": {
      kind: "example", slug: "2012-smt-advanced-3",
      title: "When $2^{10n}$ stops beginning with $1$",
      solution: String.raw`Write $10\log2=3+\delta$. Since $2^{10}=1024$ lies between $10^3$ and $10^4$, $0<\delta<1$, and from $\log2\approx0.30103$, $\delta\approx0.0103$. Then
$$\log2^{10n}=10n\log2=3n+n\delta.$$
While $n\delta<1$, the fractional part of $\log2^{10n}$ is $n\delta$, so $2^{10n}$ begins with $1$ exactly when $n\delta<\log2$, that is, $n<\dfrac{\log2}\delta\approx\dfrac{0.30103}{0.0103}\approx29.2$.

So $2^{10n}$ begins with $1$ for $n\le29$ and not for $n=30$; the answer is $30$.

__Is the approximation safe?__ The given value is correct to five decimals, so $0.301025<\log2<0.301035$ and $0.01025<\delta<0.01035$. Then $29\delta<0.30015<\log2$ and $30\delta>0.3075>\log2$: the conclusion holds for every value consistent with the data. (In fact $2^{300}$ begins with $2$.)`
    },
    "p-ahsme93": {
      kind: "practice", slug: "1993-ahsme-11",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Peeling: $\log_2(\log_2x)=2^2=4$, $\log_2x=2^4=16$, $x=2^{16}=65536$. Since $10^4\le65536<10^5$, it has $5$ digits: choice (A).`
    },
    "p-ahsme69b": {
      kind: "practice", slug: "1969-ahsme-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The first factor has $19$ digits and the second $15$, so they are $a\cdot10^{18}$ and $b\cdot10^{14}$ with $a=3.659\ldots$ and $b=3.429\ldots$. Then $P=ab\cdot10^{32}$, and $3.6\cdot3.4<ab<3.7\cdot3.5$, so $12.24<ab<12.95$: in particular $10<ab<100$. Hence $10^{33}<P<10^{34}$, and $P$ has $34$ digits: choice (C).`
    },
    "p-chmmc10": {
      kind: "practice", slug: "2010-chmmc-winter-individual-6",
      hints: [String.raw`For which $d$ can a number have $d$ digits both in base $5$ and in base $7$?`],
      answer: "3124", prompt: "Enter the integer.",
      solution: String.raw`By {{ref:thm-digits}}, $n$ has $d$ digits in both bases exactly when $5^{d-1}\le n<5^d$ and $7^{d-1}\le n<7^d$, that is, $7^{d-1}\le n<5^d$ (since $5^{d-1}<7^{d-1}$ and $5^d<7^d$). This interval is nonempty only if $7^{d-1}<5^d$. For $d=5$: $7^4=2401<3125=5^5$. For $d=6$: $7^5=16807>15625=5^6$, and for larger $d$ the gap only grows, because each step multiplies $7^{d-1}$ by $7$ and $5^d$ by $5$. So the largest such $n$ is $5^5-1=3124$.`
    },
    "p-aime96": {
      kind: "practice", slug: "1996-aime-2",
      answer: "340", prompt: "Enter the count.",
      solution: String.raw`$\lfloor\log_2n\rfloor=k$ exactly when $2^k\le n<2^{k+1}$, which is $2^k$ integers. The positive even values with $2^k<1000$ are $k=2,4,6,8$ ($k=10$ would need $n\ge1024$). The count is $4+16+64+256=340$.`
    },
    "r-amc21f": {
      kind: "practice", slug: "2021-fall-amc-12a-9",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Edge lengths are positive, so $x>1$ ({{ref:thm-mono}}). With $a=\log_2x$, $b=\log_3x$, $c=\log_4x$, the condition $2(ab+bc+ca)=abc$ divided by $abc$ is $2\left(\frac1a+\frac1b+\frac1c\right)=1$. By the reciprocal identity, $\frac1a+\frac1b+\frac1c=\log_x2+\log_x3+\log_x4=\log_x24$, so $\log_x24=\frac12$ and $x=24^2=576$, which does exceed $1$: choice (E).`
    },
    "r-arml13l": {
      kind: "practice", slug: "2013-arml-local-individual-7",
      answer: "6017", prompt: "Enter the sum.",
      solution: String.raw`By {{ref:thm-mono}}, $\log_2n>1$ exactly when $n>2$; $\log_2\log_2n>1$ exactly when $\log_2n>2$, that is, $n>4$; three iterations exceed $1$ exactly when $n>2^4=16$; four exactly when $n>2^{16}=65{,}536$. So for $2\le n\le2013$:
- $f(2)=0$;
- $f(n)=1$ for $n=3,4$;
- $f(n)=2$ for $5\le n\le16$ ($12$ values);
- $f(n)=3$ for $17\le n\le2013$ ($1997$ values).

The sum is $0+2+24+5{,}991=6{,}017$.`
    },
    "r-amc22": {
      kind: "practice", slug: "2022-amc-12b-16",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $u=\log_2y$, so $y=2^u$. The first equation gives $y\log_2x=64$, so $\log_2x=\frac{64}{2^u}=2^{6-u}$, which is positive. Then $\log_2(\log_2x)=6-u$, and the second equation, after taking $\log_2$, is $u(6-u)=7$. So $u^2-6u+7=0$ and $u=3\pm\sqrt2$. The greatest value is $3+\sqrt2$: choice (C).`
    },
    "r-aime94": {
      kind: "practice", slug: "1994-aime-4",
      answer: "312", prompt: "Enter $n$.",
      solution: String.raw`$\lfloor\log_2k\rfloor=j$ for the $2^j$ integers $2^j\le k<2^{j+1}$, which contribute $j\cdot2^j$. The blocks $j=0,1,\dots,7$ contribute $0,2,8,24,64,160,384,896$, with running totals $0,2,10,34,98,258,642,1538$; so the sum up to $k=255$ is $1538$. Each further term, up to $k=511$, adds $8$, and $1994-1538=456=8\cdot57$. So $n=255+57=312$.`
    },
    "r-amc07a": {
      kind: "practice", slug: "2007-amc-12a-23",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $A=(p,\log_ap)$ and $B=(q,2\log_aq)$ ({{ref:fig:r-amc07a}}). Since $AB$ is horizontal, $\log_ap=2\log_aq=\log_aq^2$, so $p=q^2$. Since $AB=6$, $|q^2-q|=6$; $q^2-q+6=0$ has no real root, so $q^2-q-6=0$, and since $q>0$ (not $-2$), $q=3$ and $p=9$. Then $C$ is directly above or below $B$, at $(3,3\log_a3)$, and $BC=|3\log_a3-2\log_a3|=|\log_a3|=6$. So $a=3^{1/6}$ or $a=3^{-1/6}$, and the listed one is $\sqrt[6]3$: choice (A).

{{fig:r-amc07a}}`
    },
    "r-amc17b": {
      kind: "practice", slug: "2017-amc-12b-20",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $0<x<1$, $\lfloor\log_2x\rfloor=-k$ with $k\ge1$ exactly when $-k\le\log_2x<-k+1$, that is, $2^{-k}\le x<2^{-k+1}$ ({{ref:thm-mono}}), an interval of length $2^{-k}$. The point $(x,y)$ is uniform in the unit square, and both numbers fall in the same interval with probability $\left(2^{-k}\right)^2=4^{-k}$. Summing the geometric series, the probability is $\frac14+\frac1{16}+\cdots=\frac{1/4}{1-1/4}=\frac13$: choice (D).`
    },
    "r-amc17": {
      kind: "practice", slug: "2017-amc-12a-20",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`For a fixed base $b$, let $t=\log_ba$, which can be any real number, each for exactly one $a>0$. The equation is $t^{2017}=2017t$, so $t=0$ or $t^{2016}=2017$, that is, $t=\pm2017^{1/2016}$: three values of $t$, hence three values of $a$. There are $199$ bases from $2$ to $200$, so $3\cdot199=597$ pairs: choice (E).`
    },
    "r-ahsme90": {
      kind: "practice", slug: "1990-ahsme-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Both $x$ and $y$ are bases, so they are positive and different from $1$. With $t=\log_yx$, the first equation is $t+\frac1t=\frac{10}3$, so $t=3$ or $t=\frac13$: one of $x$, $y$ is the cube of the other. Say $x=y^3$. Then $xy=y^4=144$, so $y=\sqrt{12}=2\sqrt3$ and $x=24\sqrt3$, and $\frac{x+y}2=13\sqrt3$. The other case exchanges $x$ and $y$ and gives the same average: choice (B).`
    },
    "r-amc11": {
      kind: "practice", slug: "2011-amc-12a-19",
      hints: [String.raw`For which $N$ does $\lfloor\log_2(N-1)\rfloor$ equal a given integer $k$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $k=\lfloor\log_2(N-1)\rfloor$, so $2^k\le N-1<2^{k+1}$. The number of elite players is $2^{k+1}-N=19$, so $N=2^{k+1}-19$, and the condition becomes $2^k\le2^{k+1}-20<2^{k+1}$, that is, $2^k\ge20$, or $k\ge5$. The two smallest values are $k=5$, $N=64-19=45$, and $k=6$, $N=128-19=109$. Their sum is $154$: choice (C).`
    },
    "r-amc03": {
      kind: "practice", slug: "2003-amc-12a-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the laws, $\log_a\frac ab+\log_b\frac ba=1-\log_ab+1-\log_ba=2-\left(t+\frac1t\right)$, where $t=\log_ab$. Since $a\ge b>1$, $0<t\le1$ ({{ref:thm-mono}}). For $t>0$, $t+\frac1t-2=\frac{(t-1)^2}t\ge0$, so the expression is at most $0$, with equality at $t=1$, that is, $a=b$. The largest value is $0$: choice (B).`
    },
    "r-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\log_n(n+1)>\log_{n+1}(n+2)$ for every real $n>1$. Deduce that $\log_23>\log_34>\log_45$.`,
      solution: String.raw`Both logarithms are positive, since their bases and arguments exceed $1$. By the reciprocal identity, $\log_n(n+1)=\dfrac1{\log_{n+1}n}$, so the claim is equivalent to
$$\log_{n+1}n\cdot\log_{n+1}(n+2)<1.$$
Let $u=\log_{n+1}n$ and $v=\log_{n+1}(n+2)$, both positive. Since $(u-v)^2\ge0$, $uv\le\left(\dfrac{u+v}2\right)^2$. By the product law, $u+v=\log_{n+1}\big(n(n+2)\big)$, and $n(n+2)=(n+1)^2-1<(n+1)^2$, so $u+v<\log_{n+1}(n+1)^2=2$ by {{ref:thm-mono}}. Hence $uv<1$, which is the claim.

Taking $n=2$ and $n=3$ gives $\log_23>\log_34$ and $\log_34>\log_45$.`
    },
    "r-aime26": {
      kind: "practice", slug: "2026-aime-i-6",
      hints: [String.raw`What does the equation say about $\log_{2026}x$? The question asks for a product of solutions: which property of the roots does that need?`],
      answer: "441", prompt: "Enter the number of divisors.",
      solution: String.raw`Both sides are positive for $x>0$. Taking $\log_{2026}$ and writing $t=\log_{2026}x$, the left side gives $\frac1{20}t^2$, so
$$t^2-20t-20\log_{2026}26=0.$$
The constant term is negative, so there are two real roots, of opposite signs, and each gives one positive $x$. Their sum is $20$, so $P=2026^{t_1+t_2}=2026^{20}$. Since $2026=2\cdot1{,}013$ and $1{,}013$ is prime (no prime up to $31$ divides it, and $37^2>1{,}013$), $P=2^{20}\cdot1{,}013^{20}$ has $21\cdot21=441$ divisors.`
    },
    "ch-arml13": {
      kind: "practice", slug: "2013-arml-individual-5",
      hints: [String.raw`What are $X$ and $Y$ exactly?`],
      answer: "13", prompt: "Enter the integer.",
      solution: String.raw`$100^{1000^{10000}}=10^{2\cdot10^{30000}}$, and $10^m$ has $m+1$ digits, so $X=2\cdot10^{30000}+1$. Likewise $1000^{10000^{100000}}=10^{3\cdot10^{400000}}$, so $Y=3\cdot10^{400000}+1$. Hence
$$\begin{gathered}30000+\log2<\log X<30000+\log3,\\ 400000+\log3<\log Y<400000+\log4.\end{gathered}$$
Using $\log3<0.48$ and $\log2>0.3$: $13\log X<13\cdot30000.48<390007<\log Y$, and $14\log X>14\cdot30000.3>420004>\log Y$. So $13<\dfrac{\log Y}{\log X}<14$, and $\lfloor\log_XY\rfloor=13$.`
    },
    "ch-amc13": {
      kind: "practice", slug: "2013-amc-12a-21",
      hints: [String.raw`Between which two integers must each inner expression lie?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $x_2=\log2$ and $x_k=\log(k+x_{k-1})$ for $k=3,\dots,2013$, so $A=x_{2013}$.

__Every $x_k$ is between $0$ and $4$.__ This holds for $x_2$. If $0<x_{k-1}<4$, then $1<k<k+x_{k-1}<k+4\le2017<10^4$, so $0<x_k<4$ by {{ref:thm-mono}}.

__The last steps.__ Then $\log2011<x_{2011}<\log2015$; in particular $3<x_{2011}<4$, since $10^3<2011$ and $2015<10^4$. So $2015<2012+x_{2011}<2016$, giving $\log2015<x_{2012}<\log2016$, and again $3<x_{2012}<4$. Finally $2016<2013+x_{2012}<2017$, so $\log2016<A<\log2017$: choice (A).

Only the first digit of each inner value mattered, and monotonicity carried the bounds outward.`
    },
    "ch-amc13b": {
      kind: "practice", slug: "2013-amc-12b-22",
      hints: [String.raw`In terms of $\log x$, what kind of equation is this? What does the product of the solutions $x$ correspond to?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $u=\log x$, $p=\log n>0$ and $q=\log m>0$. Then $\log_nx=\frac up$ and $\log_mx=\frac uq$, and multiplying the equation by $pq$,
$$8u^2-(7q+6p)u-2013pq=0.$$
The constant term is negative, so there are two real roots, and each gives one solution $x=10^u$. The product of the solutions is $10^{u_1+u_2}$, and $u_1+u_2=\frac{7q+6p}8$, so the product is $\left(m^7n^6\right)^{1/8}$.

__Making it an integer.__ This is an integer exactly when $m^7n^6$ is the eighth power of an integer. For each prime $r$, with exponents $\alpha$ in $m$ and $\beta$ in $n$, $7\alpha+6\beta$ must be divisible by $8$, and $r$ contributes $r^{(7\alpha+6\beta)/8}$. Since $m>1$, some prime $r$ divides $m$, with $\alpha\ge1$. Then $\alpha$ must be even, since $6\beta$ and $8$ are even. With $\beta=0$, $8\mid7\alpha$ forces $\alpha\ge8$ and an exponent of at least $7$. With $\beta\ge1$, the smallest choice is $\alpha=2$, $\beta=3$, exponent $\frac{14+18}8=4$ (for $\alpha=2$ the condition is $6\beta\equiv2\pmod8$, so $\beta\equiv3\pmod4$; larger $\alpha$ give larger exponents). So the product is at least $r^4\ge2^4=16$, with equality only for $m=2^2=4$ and $n=2^3=8$. Then $m+n=12$: choice (A).`
    },
    "ch-aime07": {
      kind: "practice", slug: "2007-aime-i-7",
      hints: [String.raw`For which $k$ is $\lceil t\rceil-\lfloor t\rfloor$ equal to $0$, where $t=\log_{\sqrt2}k$?`],
      answer: "477", prompt: "Enter the remainder.",
      solution: String.raw`For any real $t$, $\lceil t\rceil-\lfloor t\rfloor$ is $0$ when $t$ is an integer and $1$ otherwise. Here $t=\log_{\sqrt2}k=2\log_2k$, which is an integer $m$ exactly when $k=2^{m/2}$. For odd $m$, $2^{m/2}=2^{(m-1)/2}\sqrt2$ is irrational, so the integers $k$ with integer $t$ are exactly the powers of $2$: $1,2,4,\dots,512$, whose sum is $1{,}023$. So
$$\begin{aligned}N=\sum_{k=1}^{1000}k-1{,}023&=500{,}500-1{,}023\\&=499{,}477,\end{aligned}$$
and the remainder is $477$.`
    },
    "ch-amc09": {
      kind: "practice", slug: "2009-amc-12a-24",
      hints: [
        String.raw`How is $\log_2T(n+1)$ related to $T(n)$?`,
        String.raw`If a number lies strictly between $T(n)$ and $T(n)+1$, where does its base-$2$ logarithm lie?`
      ],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $T_n=T(n)$, so $\log_2T_{n+1}=T_n$. Then $A=T_{2009}^{T_{2009}}$ has $\log_2A=T_{2009}T_{2008}$, and $B=T_{2009}^A$ has
$$\begin{gathered}\log_2B=A\,T_{2008},\\ \log_2\log_2B=T_{2009}T_{2008}+T_{2007}.\end{gathered}$$
Since $T_{2009}T_{2008}=2^{T_{2008}+T_{2007}}$, the next logarithm is
$$\log_2\left(2^{T_{2008}+T_{2007}}+T_{2007}\right),$$
which lies strictly between $T_{2008}+T_{2007}$ and $T_{2008}+T_{2007}+1$ ({{ref:thm-mono}}; the added $T_{2007}$ is far smaller than $2^{T_{2008}+T_{2007}}$). That is three logarithms. The fourth lies strictly between $T_{2007}$ and $T_{2007}+1$, because $T_{2008}<T_{2008}+T_{2007}+1<2T_{2008}$.

From here each logarithm drops one level: if a number is strictly between $T_n$ and $T_n+1$ (with $n\ge2$), its logarithm is strictly between $T_{n-1}$ and $\log_2(T_n+1)<T_{n-1}+1$, since $T_n+1<2T_n$. So the $j$th logarithm, for $4\le j\le2010$, is strictly between $T_{2011-j}$ and $T_{2011-j}+1$; the $2010$th is between $T_1=2$ and $3$.

The $2011$th is between $1$ and $\log_23<2$, the $2012$th between $0$ and $1$, and the $2013$th is negative but defined. The $2014$th would be the logarithm of a negative number. So $k=2013$: choice (E).`
    },
    "ch-aime17": {
      kind: "practice", slug: "2017-aime-ii-7",
      hints: [
        String.raw`Which conditions must a solution satisfy besides the equation without logarithms?`,
        String.raw`For $k<0$, where must the roots of the resulting quadratic lie relative to $-2$ and $0$?`
      ],
      answer: "501", prompt: "Enter the count.",
      solution: String.raw`__The conditions.__ $x+2>0$ and $kx>0$. Under them the equation is $\log(kx)=\log(x+2)^2$, that is,
$$kx=(x+2)^2\iff x^2+(4-k)x+4=0,$$
and a root with $x>-2$ automatically has $kx=(x+2)^2>0$. So the solutions are the roots of this quadratic with $x>-2$ and $x\ne0$ (and $x=0$ is never a root). The discriminant is $(4-k)^2-16=k(k-8)$, and the product of the roots is $4$.

__$k>0$.__ Then $x>0$ is needed. For $0<k<8$ there is no real root; for $k=8$ there is the double root $x=2$; for $k>8$ two distinct roots with product $4$ and sum $k-4>0$, both positive. So only $k=8$ works.

__$k=0$.__ The condition $kx>0$ fails: no solution.

__$k<0$.__ The discriminant is positive and the roots have sum $k-4<0$ and product $4$, so both are negative and distinct. They cannot both have absolute value at least $2$ unless both equal $-2$, and they cannot both be inside $(-2,0)$ since their product is $4$. So exactly one lies in $(-2,0)$, where $kx>0$ holds: exactly one solution for every $k<0$.

So the values are $k=-500,\dots,-1$ and $k=8$: $500+1=501$.`
    }
  },
  review: { title: "Review Problems", items: ["r-amc21f", "r-arml13l", "r-amc22", "r-aime94", "r-amc07a", "r-amc17b", "r-amc17", "r-ahsme90", "r-amc11", "r-amc03", "r-proof", "r-aime26"] },
  challenge: { title: "Challenge Problems", items: ["ch-arml13", "ch-amc13", "ch-amc13b", "ch-aime07", "ch-amc09", "ch-aime17"] },
  marks: { hard: ["r-proof", "ch-amc09", "ch-aime17"] }
};
