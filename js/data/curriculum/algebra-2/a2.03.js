// New curriculum, Algebra II, Chapter A2.3: Logarithms I (algebra-2/A2.3).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.3.md (batch plan:
// curriculum/batches/B7-functions-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_03.py; figures by figures/a2_03.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.3"] = {
  title: "Logarithms I",
  opening: {
    body: String.raw`Chapter A2.2 solved $2^x=32$ by writing $32=2^5$. The equation $2^x=10$ is harder, because $10$ is not a power of $2$ with a rational exponent.

{{item:open-between}}

{{fig:level}}

The graph of $2^x$ rises through every positive height, and it passes each height exactly once (Chapter A2.2, monotonicity of exponential functions; see {{ref:fig:level}}). So there is exactly one $x$ with $2^x=10$, a number a little above $3.3$. It has no name yet, and this chapter gives it one: $\log_210$, "the exponent to which $2$ must be raised to give $10$".

Section A2.3.1 defines logarithms and the conditions they need. Section A2.3.2 turns the uniqueness of the exponent into a method for equations, with a check that the method makes necessary. Sections A2.3.3 and A2.3.4 derive the laws of logarithms from the laws of exponents: products become sums, and any base can be exchanged for any other.

### What you need

- The exponent laws for positive bases (A1.4, Section A2.2.4).
- Exponential functions: for $b>0$, $b\ne1$, the function $b^x$ takes every positive value exactly once (Section A2.2.6).
- Quadratic equations (A1.5) and unique factorization into primes (N1.2.2).`
  },
  sections: {
    "A2.3.1": {
      body: String.raw`:::definition def-log | Logarithm | ; logarithm
Let $b>0$ with $b\ne1$, and let $a>0$. The __logarithm of $a$ to the base $b$__, written $\log_ba$, is the exponent $x$ for which $b^x=a$:
$$\log_ba=x\quad\text{exactly when}\quad b^x=a.$$
:::

The definition makes sense because $b^x$ takes the positive value $a$ for exactly one $x$ (Section A2.2.6). Every condition in it is needed:

- if $b=1$, then $1^x=1$ for every $x$, so no exponent gives $a\ne1$ and every exponent gives $a=1$;
- if $b\le0$, then $b^x$ is undefined for many $x$ (for instance $(-2)^{1/2}$), so the base is kept positive;
- if $a\le0$, no exponent works, because $b^x>0$ for every $x$.

So a logarithm is an exponent. To evaluate one, ask the question it names: $\log_381=4$ because $3^4=81$, $\log_2\frac18=-3$ because $2^{-3}=\frac18$, and $\log_{25}5=\frac12$ because $25^{1/2}=5$.

{{item:c-eval}}

{{item:c-conds}}

Two bases have their own notation. The __common logarithm__ $\log a$, with no base written, has base $10$; the __natural logarithm__ $\ln a$ has base $e$ (Section A2.2.5). Contest problems follow this convention unless they say otherwise.

:::theorem thm-inverse | Logarithms undo powers | log–exponential identities
Let $b>0$, $b\ne1$. Then
$$b^{\log_ba}=a\ \ (a>0),\qquad \log_b\left(b^x\right)=x\ \ (x\text{ real}).$$
In particular $\log_b1=0$ and $\log_bb=1$.
:::

__Proof.__ The first identity is the definition read aloud: $\log_ba$ is the exponent that turns $b$ into $a$. For the second, $b^x$ is a positive number, and the exponent that turns $b$ into it is $x$. Then $b^0=1$ and $b^1=b$ give the special values. $\square$

{{item:c-undo}}

### A variable base

When the base is the unknown, the condition $b>0$, $b\ne1$ is part of the problem.

{{item:ex-amc00}}

### Nested logarithms

A logarithm of a logarithm is undone from the outside in: each layer, rewritten as a power, gives the argument of the next.

{{item:ex-ahsme98}}

### Practice

{{item:p-ahsme66}}

{{item:p-amc15}}

{{item:p-ahsme83}}`
    },
    "A2.3.2": {
      body: String.raw`The exponent in $b^x=a$ is unique, and that single fact becomes a method for equations.

:::theorem thm-one | One-to-one property | the one-to-one property of logarithms
Let $b>0$, $b\ne1$.
1. For real $u$ and $v$: $b^u=b^v$ exactly when $u=v$.
2. For $M>0$ and $N>0$: $\log_bM=\log_bN$ exactly when $M=N$.
3. For $c>0$, the only solution of $b^u=c$ is $u=\log_bc$.
:::

__Proof.__ Part 1 is part 2 of Chapter A2.2's theorem on the monotonicity of exponential functions. For part 2, if $\log_bM=\log_bN$, then by {{ref:thm-inverse}} $M=b^{\log_bM}=b^{\log_bN}=N$; the converse is clear. Part 3 is the definition. $\square$

{{item:c-equate}}

### Equations: drop the logarithms, then check

Part 2 lets us replace $\log_bf(x)=\log_bg(x)$ by $f(x)=g(x)$, and the definition lets us replace $\log_bf(x)=c$ by $f(x)=b^c$. These replacements are reversible only where the logarithms exist, so the new equation can have solutions the old one does not. They never lose a solution. So the method has four steps:

1. write down the conditions of the original equation: every argument positive, every base positive and different from $1$;
2. remove the logarithms;
3. solve the resulting equation;
4. keep only the solutions that satisfy the conditions of step 1.

Step 4 is not optional. In {{ref:c-equate}}, the root $x=-1$ satisfies $x^2-4=3x$ but makes both arguments negative.

### Exact answers for exponential equations

Part 3 finishes equations that Chapter A2.2 could only finish when the right side happened to be a power of the base.

{{item:c-exact}}

{{item:ex-exact}}

### A root that survives the check

{{item:ex-lehigh09}}

### Integers inside the logarithms

{{item:ex-aime13}}

### Practice

{{item:p-ahsme59}}

{{item:p-exp}}

{{item:p-base}}`
    },
    "A2.3.3": {
      body: String.raw`Logarithms are exponents, so the laws of exponents become laws of logarithms.

{{item:c-discover}}

:::theorem thm-laws | Laws of logarithms | the laws of logarithms
Let $b>0$, $b\ne1$, let $M>0$ and $N>0$, and let $k$ be real. Then
1. $\log_b(MN)=\log_bM+\log_bN$;
2. $\log_b\dfrac MN=\log_bM-\log_bN$;
3. $\log_b\left(M^k\right)=k\log_bM$.
:::

__Proof.__ Let $m=\log_bM$ and $n=\log_bN$, so $M=b^m$ and $N=b^n$ ({{ref:thm-inverse}}). By the exponent laws for the positive base $b$ (Chapter A2.2, the exponent laws),
$$\begin{gathered}MN=b^{m+n},\qquad \frac MN=b^{m-n},\\ M^k=\left(b^m\right)^k=b^{km}.\end{gathered}$$
Taking $\log_b$ of each and using {{ref:thm-inverse}} gives $m+n$, $m-n$ and $km$, which are the three laws. $\square$

{{item:c-split}}

{{fig:scale}}

The product law is why logarithms were invented. Before calculators, a table of logarithms turned a long multiplication into an addition and a lookup, and a slide rule did the same mechanically with two scales like the one in {{ref:fig:scale}}.

### What the laws do not say

Each law has a shape, and nothing else of a similar look is true. There is no law for $\log_b(M+N)$; in general
$$\begin{gathered}\log_b(M+N)\ne\log_bM+\log_bN,\\ \log_bM\cdot\log_bN\ne\log_b(MN),\\ \frac{\log_bM}{\log_bN}\ne\log_b\frac MN,\qquad \left(\log_bM\right)^k\ne k\log_bM.\end{gathered}$$
The conditions matter as well. The laws need $M>0$ and $N>0$. For $x\ne0$ the expression $\log_b\left(x^2\right)$ exists, but $2\log_bx$ exists only for $x>0$; the correct statement for every $x\ne0$ is $\log_b\left(x^2\right)=2\log_b|x|$.

{{item:c-rules}}

Using a law to combine two logarithms into one can enlarge the set where the expression is defined, and then step 4 of Section A2.3.2 catches the intruders.

{{item:ex-ahsme68}}

### Taking logarithms of both sides

Section A2.3.2 finished $2^x=5$ because the unknown sat in the exponent of a single base. In $2^{x+1}=3^{x-1}$ there are two bases, and neither can be rewritten as a power of the other: $3$ is not a power of $2$ with a rational exponent ({{ref:r-proof}}). Writing both sides with one base, the move of Chapter A2.2, is no longer available.

Two equal positive numbers have equal logarithms ({{ref:thm-one}}, part 2), and the power law turns each exponent into a coefficient. So taking the logarithm of both sides moves the unknown out of the exponents, and what remains is an ordinary equation in $x$.

{{item:ex-takelogs}}

The same move handles several equations at once, and often the unknowns are never needed individually.

{{item:c-halves}}

The move has a limit. It works when each side is a product of powers, because the product and power laws then split the logarithm into a sum of multiples. The logarithm of a sum does not split, so in $2^x+3^x=13$ taking logarithms gives $\log\left(2^x+3^x\right)=\log13$ and nothing more.

{{item:c-nolog}}

### Products become sums

Taking logarithms turns a product of powers into a sum of multiples, so a system of multiplicative equations becomes a linear system in the logarithms. In {{ref:ex-amc03}} the logarithms are already taken; in {{ref:p-takelogs}} you take them yourself.

{{item:ex-amc03}}

### Logarithms of primes

By unique factorization, different products of prime powers are different numbers. Through the product law, this says that logarithms of different primes cannot be traded for one another with rational coefficients.

{{item:ex-ahsme95}}

### Practice

{{item:p-ahsme50}}

{{item:p-lehigh99}}

{{item:p-umd14}}

{{item:p-takelogs}}

{{item:p-utah17}}

{{item:p-amc22}}

{{item:p-amc19}}`
    },
    "A2.3.4": {
      body: String.raw`A table of logarithms has one base, usually $10$. A problem may have several. One formula converts between them.

{{item:c-base8}}

:::theorem thm-cob | Change of base | the change of base formula
Let $a$ and $c$ be positive and different from $1$, and let $b>0$. Then
$$\log_ab=\frac{\log_cb}{\log_ca}.$$
:::

__Proof.__ Let $x=\log_ab$, so $a^x=b$. Equal positive numbers have equal logarithms, so $\log_c\left(a^x\right)=\log_cb$, and by the power law $x\log_ca=\log_cb$. Since $a\ne1$, $\log_ca\ne0$ ({{ref:thm-one}}), and dividing gives the formula. $\square$

So every logarithm is a ratio of two logarithms in any base we like, and three consequences follow by writing everything in one base.

:::corollary cor-cob | Consequences of change of base | ; change-of-base consequences
Let $a$, $b$, $c$ be positive, with $a\ne1$, and $b\ne1$ wherever $b$ is a base.
1. $\log_ab\cdot\log_ba=1$: the logarithms of $a$ and $b$ to each other's base are reciprocals.
2. $\log_ab\cdot\log_bc=\log_ac$: a chain collapses to its first base and its last argument.
3. $\log_{a^m}\left(b^n\right)=\dfrac nm\log_ab$ for real $m\ne0$ and real $n$.
:::

__Proof.__ With any common base, (1) is $\dfrac{\log b}{\log a}\cdot\dfrac{\log a}{\log b}=1$, (2) is $\dfrac{\log b}{\log a}\cdot\dfrac{\log c}{\log b}=\dfrac{\log c}{\log a}$, and (3) is $\dfrac{n\log b}{m\log a}$ by the power law. $\square$

{{item:c-chain}}

{{item:c-power}}

The signal for change of base is a problem with several bases, or with an unknown in a base. Choose one base, usually the smallest prime that appears or the one in which the given numbers are powers, and write everything in it.

### Chains that telescope

{{item:ex-amc18b}}

### Reciprocals

Part 1 turns $\dfrac1{\log_ab}$ into $\log_ba$, which moves the variable out of the base and into the argument, where the laws of Section A2.3.3 apply.

{{item:ex-amc15}}

### Unknowns in two bases

{{item:ex-amc18a}}

### Practice

{{item:p-amc05}}

{{item:p-amc21}}

{{item:p-amc10}}

{{item:p-ahsme98}}

{{item:p-amc20}}

{{item:p-aime20}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

For $b>0$, $b\ne1$ and $a>0$, the logarithm $\log_ba$ is the unique exponent with $b^{\log_ba}=a$ ({{ref:def-log}}, {{ref:thm-inverse}}). Equal powers of one base have equal exponents, and equal logarithms in one base have equal arguments ({{ref:thm-one}}), so equations are solved by removing the logarithms and then checking every candidate against the conditions of the original equation. The laws $\log_b(MN)=\log_bM+\log_bN$, $\log_b\frac MN=\log_bM-\log_bN$ and $\log_bM^k=k\log_bM$ hold for positive $M$ and $N$ ({{ref:thm-laws}}); nothing similar holds for sums. Any base can be exchanged for any other, $\log_ab=\frac{\log_cb}{\log_ca}$ ({{ref:thm-cob}}), which gives reciprocals, chains and powers of the base ({{ref:cor-cob}}).

### Signals to look for

- An unknown in an exponent: take a logarithm, or write both sides as powers of one base.
- A logarithm set equal to a number: rewrite it as a power.
- Nested logarithms: peel from the outside in.
- Products, quotients and powers inside logarithms: split them with the laws, often into logarithms of primes.
- Several equations with products of powers: take logarithms and solve a linear system.
- Several bases, or a variable base: change everything to one base.
- A product of logarithms whose bases and arguments overlap: a chain that telescopes.
- $\dfrac1{\log_xc}$: replace it by $\log_cx$.
- Always: list the conditions first and check the candidates last.

### Where this goes next

Chapter A2.4 treats $\log_bx$ as a function of $x$: its domain, its graph (the reflection of the graph of $b^x$), the base deciding whether an inequality is kept or reversed, equations with parameters, and the number of digits of a large integer.

### Reference cards

- [[log-rules]] The laws for the logarithm of a product, a quotient and a power.
- [[change-of-base]] Rewriting a logarithm in any other base.
- [[log-substitution]] Naming a logarithm to turn an equation into a polynomial one.
- [[take-logs-linearize]] Taking logarithms to turn products and powers into a linear system.`
  },
  items: {
    "open-between": {
      kind: "checkpoint",
      q: String.raw`The equation $2^x=10$ has exactly one solution. What is the greatest integer less than that solution?`,
      answer: "3",
      solution: String.raw`$2^3=8<10<16=2^4$, and $2^x$ is increasing, so the solution lies strictly between $3$ and $4$. The greatest integer below it is $3$. (The solution is $\log_210\approx3.32$.)`
    },
    "c-eval": {
      kind: "checkpoint",
      q: String.raw`Evaluate $\log_2\dfrac1{32}+\log_93$.`,
      answer: "-9/2",
      solution: String.raw`$2^{-5}=\frac1{32}$, so $\log_2\frac1{32}=-5$; and $9^{1/2}=3$, so $\log_93=\frac12$. The sum is $-\frac92$.`
    },
    "c-conds": {
      kind: "checkpoint",
      q: String.raw`For which real numbers $x$ is $\log_x(6-x)$ defined?`,
      choices: [String.raw`$0<x<6$`, String.raw`$0<x<6$ and $x\ne1$`, String.raw`$x<6$ and $x\ne1$`, String.raw`$x>0$ and $x\ne1$`],
      answer: "B",
      solution: String.raw`The base must satisfy $x>0$ and $x\ne1$, and the argument must satisfy $6-x>0$, that is, $x<6$. Together: $0<x<6$ with $x\ne1$.`
    },
    "c-undo": {
      kind: "checkpoint",
      q: String.raw`Evaluate $5^{\log_57}+\log_3\dfrac19$.`,
      answer: "5",
      solution: String.raw`By {{ref:thm-inverse}}, $5^{\log_57}=7$, and $\log_3\frac19=\log_3\left(3^{-2}\right)=-2$. The sum is $5$.`
    },
    "ex-amc00": {
      kind: "example", slug: "2000-amc-12-7",
      title: "Which bases give an integer",
      solution: String.raw`$\log_b729=n$ means $b^n=729=3^6$, where $b$ is a positive integer different from $1$ and $n$ is a positive integer. By unique factorization, a positive integer whose power is $3^6$ is itself a power of $3$, say $b=3^k$ with $k\ge1$, and then $3^{kn}=3^6$, so $kn=6$.

So $k$ is a divisor of $6$: $k=1,2,3,6$, giving $b=3,9,27,729$ with $n=6,3,2,1$. There are $4$ such bases, choice (E).

The base condition did not remove a candidate here, but it had to be checked: $b=1$ would make $1^n=729$ impossible anyway.`
    },
    "ex-ahsme98": {
      kind: "example", slug: "1998-ahsme-12",
      title: "Peeling nested logarithms",
      solution: String.raw`Rewrite the outermost logarithm as a power, and repeat:
$$\begin{aligned}\log_3(\log_5(\log_7N))&=2^{11},\\ \log_5(\log_7N)&=3^{2^{11}},\\ \log_7N&=5^{3^{2^{11}}},\\ N&=7^{5^{3^{2^{11}}}}.\end{aligned}$$
So $N$ is a power of $7$, and exactly one prime divides it: choice (A).

The work went from the outside in. Starting from the inside, with $\log_7N$, leads nowhere, because nothing is known about it until the outer layers are removed.`
    },
    "p-ahsme83": {
      kind: "practice", slug: "1983-ahsme-12",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Peel from the outside: $\log_3(\log_2x)=7^0=1$, so $\log_2x=3$ and $x=8$. Then $x^{-1/2}=\dfrac1{\sqrt8}=\dfrac1{2\sqrt2}$, which is none of the listed values: choice (E).`
    },
    "p-amc15": {
      kind: "practice", slug: "2015-amc-12b-8",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $y=\log_52015$. By the exponent laws, $\left(625^{y}\right)^{1/4}=625^{y/4}=\left(625^{1/4}\right)^y=5^y$, and $5^{\log_52015}=2015$ by {{ref:thm-inverse}}: choice (D).`
    },
    "p-ahsme66": {
      kind: "practice", slug: "1966-ahsme-9",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$8^{1/3}=2$, so $\log_82=\frac13$, and $2^3=8$, so $\log_28=3$. Then $x=\left(\frac13\right)^3=3^{-3}$ and $\log_3x=-3$: choice (A).`
    },
    "c-equate": {
      kind: "checkpoint",
      q: String.raw`Solve $\log_3\left(x^2-4\right)=\log_3(3x)$.`,
      answer: "4",
      solution: String.raw`By {{ref:thm-one}}, $x^2-4=3x$, so $(x-4)(x+1)=0$. The candidate $x=4$ gives arguments $12$ and $12$, both positive. The candidate $x=-1$ gives $-3$ and $-3$: the equation $x^2-4=3x$ holds, but neither logarithm exists. The only solution is $4$.`
    },
    "c-exact": {
      kind: "checkpoint",
      q: String.raw`Which number solves $2^{x+3}=5$?`,
      choices: [String.raw`$\log_25-3$`, String.raw`$\log_2(5-3)$`, String.raw`$\tfrac58$`, String.raw`$\log_52-3$`],
      answer: "A",
      solution: String.raw`By {{ref:thm-one}}, part 3, $x+3=\log_25$, so $x=\log_25-3$. Choice (B) would solve $2^x+3=5$; choice (C) treats the exponent as a factor.`
    },
    "ex-exact": {
      kind: "example",
      title: "Finishing an exponential equation",
      problem: String.raw`Solve $4^x-2^{x+1}=15$.`,
      solution: String.raw`With $t=2^x>0$, the equation is $t^2-2t-15=0$, that is, $(t-5)(t+3)=0$. The root $t=-3$ is impossible because $2^x>0$, so $2^x=5$, and by {{ref:thm-one}}, part 3, the only solution is
$$x=\log_25\approx2.32.$$
Chapter A2.2 could reduce the equation to $2^x=5$ but could not name the answer. A check without a calculator: $4^{\log_25}=\left(2^{\log_25}\right)^2=25$ and $2^{\log_25+1}=10$, and $25-10=15$.`
    },
    "ex-lehigh09": {
      kind: "example", slug: "2009-lehigh-math-contest-26",
      title: "A variable base and a cubic",
      solution: String.raw`__The conditions.__ The base needs $x>0$ and $x\ne1$; the argument needs $5x-2>0$, which is the given $x>\frac25$.

__Removing the logarithm.__ By the definition, the equation says $x^3=5x-2$, that is, $x^3-5x+2=0$. Trying small integers, $x=2$ is a root, and dividing,
$$x^3-5x+2=(x-2)\left(x^2+2x-1\right),$$
so the candidates are $x=2$ and $x=-1\pm\sqrt2$.

__The check.__ $x=2$ satisfies every condition (and $\log_28=3$). $x=-1-\sqrt2$ is negative. $x=-1+\sqrt2$ is positive and not $1$, and $5x-2=5\sqrt2-7>0$ because $(5\sqrt2)^2=50>49$; so it also satisfies every condition. The equation has $2$ solutions.

The second solution is easy to lose: it is only about $0.414$, barely above $\frac25$, and with $x$ rounded to $0.4$ the argument $5x-2$ would look like $0$. Squaring decided its sign exactly.`
    },
    "ex-aime13": {
      kind: "example", slug: "2013-aime-ii-2",
      title: "Nested logarithms with integer conditions",
      solution: String.raw`Peel from the outside. The outer equation gives $\log_{2^a}\left(\log_{2^b}\left(2^{1000}\right)\right)=2^0=1$, so
$$\log_{2^b}\left(2^{1000}\right)=2^a.$$
The inner logarithm is an exponent we can name: $\left(2^b\right)^{1000/b}=2^{1000}$, so $\log_{2^b}\left(2^{1000}\right)=\frac{1000}b$. Hence $\frac{1000}b=2^a$, that is, $b=\dfrac{1000}{2^a}=\dfrac{2^3\cdot125}{2^a}$.

For $b$ to be a positive integer we need $a\le3$, and $a\ge1$ is given. So $(a,b)$ is $(1,500)$, $(2,250)$ or $(3,125)$. Every base is a power of $2$ larger than $1$ and every argument is positive, so all three are valid. The sums $a+b$ are $501$, $252$ and $128$, and their total is $881$.`
    },
    "p-ahsme59": {
      kind: "practice", slug: "1959-ahsme-23",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The equation says $a^2-15a=10^2=100$, so $(a-20)(a+5)=0$. Both candidates give the argument $100>0$, so both are solutions, and both are integers: choice (A). Here the check removes nothing, because the argument equals $100$ at every root of the new equation.`
    },
    "p-exp": {
      kind: "practice",
      problem: String.raw`Which describes the real solutions of $9^x-3^{x+1}=4$?`,
      choices: [String.raw`$x=\log_34$ only`, String.raw`$x=1$ only`, String.raw`$x=\log_43$ only`, String.raw`$x=\log_34$ and $x=0$`, String.raw`there are none`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $t=3^x>0$, the equation is $t^2-3t-4=0$, so $t=4$ or $t=-1$. Only $t=4$ is possible, and $3^x=4$ gives $x=\log_34$ by {{ref:thm-one}}: choice (A).`
    },
    "p-base": {
      kind: "practice",
      problem: String.raw`Solve $\log_x\left(2x^2-3x+2\right)=2$.`,
      answer: "2", prompt: "Enter the solution.",
      solution: String.raw`The conditions are $x>0$, $x\ne1$ and $2x^2-3x+2>0$ (the last holds for every $x$, since the discriminant is $9-16<0$). The equation says $2x^2-3x+2=x^2$, that is, $(x-1)(x-2)=0$. The candidate $x=1$ is not an allowed base, even though $1^2=1=2-3+2$. The only solution is $x=2$, and indeed $\log_24=2$.`
    },
    "c-discover": {
      kind: "checkpoint",
      q: String.raw`$\log_28=3$ and $\log_24=2$. What is $\log_232$?`,
      answer: "5",
      solution: String.raw`$2^5=32$, so $\log_232=5$. Notice that $32=8\cdot4$ and $5=3+2$: multiplying the numbers added their logarithms, because multiplying powers of $2$ adds their exponents.`
    },
    "c-split": {
      kind: "checkpoint",
      q: String.raw`Let $a=\log2$ and $b=\log3$ (base $10$). Which expression equals $\log15$?`,
      choices: [String.raw`$a+b$`, String.raw`$1-a+b$`, String.raw`$1+a-b$`, String.raw`$ab+1$`, String.raw`$2b-a$`],
      answer: "B",
      solution: String.raw`$15=\dfrac{3\cdot10}2$, so $\log15=\log3+\log10-\log2=b+1-a$. The $5$ in $15$ is reached through $5=\frac{10}2$, the usual way to bring $\log5$ into base $10$: $\log5=1-\log2$.`
    },
    "c-rules": {
      kind: "checkpoint",
      q: String.raw`Which statement is true for every real $x\ne0$?`,
      choices: [String.raw`$\log\left(x^2\right)=2\log x$`, String.raw`$\log\left(x^2\right)=2\log|x|$`, String.raw`$\left(\log x\right)^2=2\log x$`, String.raw`$\log\left(x^2+1\right)=\log\left(x^2\right)+\log 1$`],
      answer: "B",
      solution: String.raw`$x^2=|x|^2$ with $|x|>0$, so the power law gives $\log\left(x^2\right)=2\log|x|$. Choice (A) fails for $x<0$, where $\log x$ does not exist. Choice (C) confuses the square of a logarithm with the logarithm of a square ($x=10$ gives $1$ and $2$). Choice (D) treats a sum as a product ($x=1$ gives $\log2\ne0$).`
    },
    "ex-ahsme68": {
      kind: "example", slug: "1968-ahsme-23",
      title: "The domain trap",
      solution: String.raw`__The conditions.__ The three logarithms need $x+3>0$, $x-1>0$ and $x^2-2x-3=(x-3)(x+1)>0$. Together, $x>3$.

__Solving.__ For such $x$ the product law applies to the left side:
$$\log\big((x+3)(x-1)\big)=\log\left(x^2+2x-3\right),$$
and by {{ref:thm-one}} the equation becomes $x^2+2x-3=x^2-2x-3$, so $x=0$.

__The check.__ $x=0$ fails the conditions: $\log(0-1)$ does not exist. So no real $x$ satisfies the equation: choice (B).

The trap is choice (D): the algebra produces $x=0$, and a solver who never wrote down the conditions would report it. Combining $\log(x+3)+\log(x-1)$ into $\log\big((x+3)(x-1)\big)$ also enlarges the domain, to include $x<-3$, where both factors are negative. So the conditions must be read from the original equation, before any law is used.`
    },
    "ex-takelogs": {
      kind: "example",
      title: "Two bases that cannot be matched",
      problem: String.raw`Solve $2^{x+1}=3^{x-1}$.`,
      solution: String.raw`The signal is an unknown in the exponents of two different bases that are not powers of a common base. Both sides are positive for every $x$, so the equation holds exactly when their common logarithms are equal ({{ref:thm-one}}, part 2). By the power law that is
$$(x+1)\log2=(x-1)\log3.$$
The exponents have become coefficients, and the equation is linear in $x$. Collecting the terms in $x$,
$$x(\log3-\log2)=\log3+\log2.$$
Here $\log3-\log2\ne0$, because equal logarithms would need $3=2$. Dividing, and using the product and quotient laws,
$$x=\frac{\log3+\log2}{\log3-\log2}=\frac{\log6}{\log\frac32}\approx4.42.$$
Each step can be reversed, so this is the only solution. As a check, both sides at $x\approx4.419$ are about $42.78$.

Base $10$ was a choice, not a requirement. Taking $\log_2$ instead gives $x+1=(x-1)\log_23$ and $x=\dfrac{\log_23+1}{\log_23-1}$, the same number in another form. Section A2.3.4 explains why every base gives the same answer.`
    },
    "c-halves": {
      kind: "checkpoint",
      q: String.raw`Real numbers $a$ and $b$ satisfy $2^a=5^b=100$. Find $\dfrac1a+\dfrac1b$.`,
      answer: "1/2",
      solution: String.raw`Taking common logarithms, $a\log2=2$ and $b\log5=2$. So $\dfrac1a=\dfrac{\log2}2$ and $\dfrac1b=\dfrac{\log5}2$, and the sum is $\dfrac{\log2+\log5}2=\dfrac{\log10}2=\dfrac12$. Neither $a$ nor $b$ had to be computed: the reciprocals are what the logarithms give directly.`
    },
    "c-nolog": {
      kind: "checkpoint",
      q: String.raw`For which equation does taking the common logarithm of both sides lead directly to a linear equation in $x$?`,
      choices: [String.raw`$5^{2x}=3\cdot7^x$`, String.raw`$2^x+3^x=13$`, String.raw`$4^x-2^x=12$`, String.raw`$x^x=27$`],
      answer: "A",
      solution: String.raw`In (A) each side is a product of powers, and the laws give $2x\log5=\log3+x\log7$, which is linear. In (B) and (C) one side is a sum or a difference, and $\log\left(2^x+3^x\right)$ does not split. (B) is solved by $x=2$ (and by no other $x$, since both terms increase with $x$); (C) is a quadratic in $t=2^x$, $t^2-t-12=0$, whose only positive root is $t=4$, so $x=2$. In (D) taking logarithms gives $x\log x=\log27$, which is not linear because $x$ appears both outside and inside the logarithm.`
    },
    "p-takelogs": {
      kind: "practice",
      problem: String.raw`Real numbers $x$ and $y$ satisfy $2^x3^y=12$ and $3^x2^y=18$. Find $x$.`,
      answer: "2", prompt: "Enter $x$.",
      solution: String.raw`Write $p=\log2$ and $q=\log3$. Since $12=2^2\cdot3$ and $18=2\cdot3^2$, taking common logarithms gives
$$\begin{aligned}px+qy&=2p+q,\\ qx+py&=p+2q.\end{aligned}$$
Adding, $(p+q)(x+y)=3(p+q)$, and $p+q=\log6\ne0$, so $x+y=3$. Subtracting the second from the first, $(p-q)(x-y)=p-q$, and $p-q=\log\frac23\ne0$, so $x-y=1$. Hence $x=2$ and $y=1$, and indeed $2^2\cdot3=12$ and $3^2\cdot2=18$.

Guessing $x=2$, $y=1$ from the factorizations finds a solution. The logarithms show it is the only one among all real numbers, not only among integers.`
    },
    "ex-amc03": {
      kind: "example", slug: "2003-amc-12b-17",
      title: "A linear system in disguise",
      solution: String.raw`Let $u=\log x$ and $v=\log y$. By the laws, the equations are
$$u+3v=1,\qquad 2u+v=1.$$
From the second, $v=1-2u$, and then the first gives $u+3-6u=1$, so $u=\frac25$ and $v=\frac15$. Then $\log(xy)=u+v=\frac35$: choice (D).

__Without solving.__ We want $u+v$ as a combination $\alpha(u+3v)+\beta(2u+v)$, which needs $\alpha+2\beta=1$ and $3\alpha+\beta=1$, so $\alpha=\frac15$, $\beta=\frac25$, and $u+v=\frac15+\frac25=\frac35$. In the original variables this is the identity $(xy^3)^{1/5}(x^2y)^{2/5}=xy$. Either way, the logarithms turned powers into coefficients.`
    },
    "ex-ahsme95": {
      kind: "example", slug: "1995-ahsme-24",
      title: "Logarithms of primes are independent",
      solution: String.raw`By the laws, $A\log_{200}5+B\log_{200}2=\log_{200}\left(5^A2^B\right)$, and this equals $C$ exactly when
$$5^A2^B=200^C=2^{3C}5^{2C}.$$
By unique factorization the exponents of each prime agree: $A=2C$ and $B=3C$. The three numbers have no common factor greater than $1$, so $C=1$, $A=2$, $B=3$, and $A+B+C=6$: choice (A).

The equation looked like one condition on three unknowns, which would leave many solutions. Unique factorization made it two conditions, one for each prime.`
    },
    "p-ahsme50": {
      kind: "practice", slug: "1950-ahsme-18",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Only (1), the distributive law, is an identity. The others fail at simple values: (2) at $a=2$, $x=1$, $y=0$ gives $2\ne1$; (3) at $x=20$, $y=10$ gives $\log10=1$ on the left and $\log20-\log10=\log2\ne1$ on the right; (4) at $x=100$, $y=10$ gives $2\ne1$; (5) at $a=2$, $x=y=1$ gives $2\ne4$. Choice (E).`
    },
    "p-lehigh99": {
      kind: "practice", slug: "1999-lehigh-math-contest-23",
      answer: "7", prompt: "Enter $n$.",
      solution: String.raw`By the quotient law the left side is $\log\dfrac{225!}{223!}=\log(225\cdot224)=\log50{,}400$. The right side is $\log\left(10\cdot n!\right)$. By {{ref:thm-one}}, $10\cdot n!=50{,}400$, so $n!=5{,}040=7!$, and $n=7$.`
    },
    "p-umd14": {
      kind: "practice", slug: "2014-umd-hsmc-part-i-8",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $L=\log_{10}x$, which is positive because $x>1$. By the power law $\log_{10}\sqrt x=\frac L2$, so $\frac L2=\sqrt L$. Squaring, $\frac{L^2}4=L$, and since $L\ne0$, $L=4$ (which does satisfy $\frac42=\sqrt4$). So $x=10^4=10000$: choice (D).`
    },
    "p-utah17": {
      kind: "practice", slug: "2017-utah-state-math-contest-junior-18",
      hints: [String.raw`How is $\dfrac1x+\dfrac1y$ related to $x+y$ and $xy$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $k$ be the common value. Then $\log_2x=k-2$, $\log_3y=k-3$ and $\log_6(x+y)=k$, so
$$x=2^{k-2},\qquad y=3^{k-3},\qquad x+y=6^k.$$
The quantity asked for is $\dfrac1x+\dfrac1y=\dfrac{x+y}{xy}$, and $xy=2^{k-2}3^{k-3}=\dfrac{6^k}{4\cdot27}$. So
$$\frac1x+\frac1y=\frac{6^k}{6^k/108}=108,$$
choice (c). The value of $k$ is never needed; the problem asserts that such $x$ and $y$ exist.`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-12a-14",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Every number here is built from $2$ and $10$. With $t=\log2$: $\log5=1-t$, $\log20=1+t$, $\log8=3t$ and $\log0.25=-2t$. So the expression is
$$(1-t)^3+(1+t)^3-6t^2=\left(2+6t^2\right)-6t^2=2,$$
choice (C).`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-12a-15",
      hints: [String.raw`All four terms are positive integers. What does that force on $\log a$ and $\log b$ themselves?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $m=\sqrt{\log a}$ and $n=\sqrt{\log b}$, positive integers. By the power law $\log\sqrt a=\frac{m^2}2$ and $\log\sqrt b=\frac{n^2}2$, which must also be integers, so $m$ and $n$ are even. The equation is
$$m+n+\frac{m^2+n^2}2=100,$$
that is, $(m+1)^2+(n+1)^2=202$. Checking the squares below $202$, the only way to write $202$ as a sum of two squares of integers greater than $1$ is $81+121$, so $\{m,n\}=\{8,10\}$, both even as required. Then $\log(ab)=\log a+\log b=m^2+n^2=164$, and $ab=10^{164}$: choice (D).`
    },
    "c-base8": {
      kind: "checkpoint",
      q: String.raw`Find $\log_832$.`,
      answer: "5/3",
      solution: String.raw`If $8^x=32$, then $2^{3x}=2^5$, so $x=\frac53$. Notice that $\frac53=\dfrac{\log_232}{\log_28}$: a logarithm in base $8$ is a ratio of two logarithms in base $2$.`
    },
    "c-chain": {
      kind: "checkpoint",
      q: String.raw`Evaluate $\log_23\cdot\log_34\cdot\log_45\cdot\log_56\cdot\log_67\cdot\log_78$.`,
      answer: "3",
      solution: String.raw`By {{ref:cor-cob}}, part 2, applied five times, the chain collapses to $\log_28=3$. In base $10$ it is $\dfrac{\log3}{\log2}\cdot\dfrac{\log4}{\log3}\cdots\dfrac{\log8}{\log7}=\dfrac{\log8}{\log2}$.`
    },
    "c-power": {
      kind: "checkpoint",
      q: String.raw`Which expression equals $\log_8\left(x^6\right)$ for every $x>0$?`,
      choices: [String.raw`$2\log_2x$`, String.raw`$18\log_2x$`, String.raw`$\tfrac12\log_2x$`, String.raw`$\tfrac34\log_2x$`],
      answer: "A",
      solution: String.raw`Since $8=2^3$, {{ref:cor-cob}}, part 3, with $m=3$ and $n=6$ gives $\log_{2^3}\left(x^6\right)=\dfrac63\log_2x=2\log_2x$. At $x=2$: $\log_864=2$ and $2\log_22=2$. Choice (B) multiplies the exponents instead of dividing, (C) divides them the wrong way round, and (D) divides by the base $8$ instead of by its exponent $3$.`
    },
    "ex-amc18b": {
      kind: "example", slug: "2018-amc-12b-7",
      title: "A chain with gaps",
      solution: String.raw`The bases $3,5,7,\dots,23$ and the arguments $7,9,11,\dots,27$ are odd numbers, each argument $4$ more than its base, so the factors do not link up one after another as in {{ref:c-chain}}. Writing everything in base $10$ still cancels:
$$\frac{\log7\cdot\log9\cdots\log25\cdot\log27}{\log3\cdot\log5\cdots\log21\cdot\log23}.$$
The numerator has the odd numbers from $7$ to $27$, the denominator those from $3$ to $23$, so everything from $7$ to $23$ cancels and
$$\frac{\log25\cdot\log27}{\log3\cdot\log5}=\frac{2\log5\cdot3\log3}{\log3\cdot\log5}=6,$$
choice (C).

Thinking of it as two interleaved chains gives the same: $\log_37\cdot\log_711\cdots\log_{23}27=\log_327=3$ and $\log_59\cdot\log_913\cdots\log_{21}25=\log_525=2$.`
    },
    "ex-amc15": {
      kind: "example", slug: "2015-amc-12a-14",
      title: "Reciprocals move the unknown",
      solution: String.raw`The unknown is in three bases. By {{ref:cor-cob}}, part 1, $\dfrac1{\log_ka}=\log_ak$, so the equation is
$$\log_a2+\log_a3+\log_a4=1,$$
and by the product law $\log_a24=1$, that is, $a=24$: choice (D). The candidate is valid: $24>0$, $24\ne1$, and each $\log_k24$ is defined and nonzero.

Without the reciprocal trick one writes $\dfrac1{\log_ka}=\dfrac{\log k}{\log a}$ in base $10$, gets $\dfrac{\log2+\log3+\log4}{\log a}=1$, and arrives at the same place. The reciprocal is the same computation, done once in general.`
    },
    "ex-amc18a": {
      kind: "example", slug: "2018-amc-12a-14",
      title: "Two variable bases",
      solution: String.raw`Bring both sides to base $2$, in which $4$ and $8$ are powers: $\log_{3x}4=\dfrac{2}{\log_2(3x)}$ and $\log_{2x}8=\dfrac3{\log_2(2x)}$. With $u=\log_2x$ and $c=\log_23$, the equation is
$$\frac2{c+u}=\frac3{1+u},$$
so $2+2u=3c+3u$ and $u=2-3c=\log_24-\log_227=\log_2\frac4{27}$. Hence $x=\frac4{27}$, and $p+q=31$: choice (D).

The excluded values matter. $x=\frac13$ and $x=\frac12$ would make a base equal to $1$, which is why the problem rules them out; $x=\frac4{27}$ is neither, and both sides equal $\frac2{\log_2(4/9)}$, a well-defined negative number.`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-12b-13",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each equation says $x_k=\log_{k+3}(k+4)$, so the product is the chain $\log_45\cdot\log_56\cdots\log_{127}128$, which collapses to $\log_4128=\log_{2^2}2^7=\frac72$ by {{ref:cor-cob}}: choice (D).`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-spring-amc-12b-9",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the reciprocal identity, $\dfrac1{\log_{40}2}=\log_240$ and $\dfrac1{\log_{20}2}=\log_220$. With $u=\log_25$, the expression is
$$\begin{aligned}&(4+u)(3+u)-(5+u)(2+u)\\&\quad=\left(12+7u+u^2\right)-\left(10+7u+u^2\right)=2,\end{aligned}$$
choice (D).`
    },
    "p-amc10": {
      kind: "practice", slug: "2010-amc-12b-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:cor-cob}}, part 3, every term equals $\log_2x$: $\log_{2^{1/2}}x^{1/2}$, $\log_2x$, $\log_{2^2}x^2$, $\log_{2^3}x^3$, $\log_{2^4}x^4$ each have equal powers on base and argument. So $5\log_2x=40$, $\log_2x=8$, and $x=256$: choice (D).`
    },
    "p-ahsme98": {
      kind: "practice", slug: "1998-ahsme-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`By the reciprocal identity, $\dfrac1{\log_k100!}=\log_{100!}k$. The sum is $\log_{100!}2+\log_{100!}3+\cdots+\log_{100!}100=\log_{100!}(2\cdot3\cdots100)=\log_{100!}100!=1$: choice (C).`
    },
    "p-amc20": {
      kind: "practice", slug: "2020-amc-12a-10",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $L=\log_2n$. Then $\log_{16}n=\frac L4$ and $\log_4n=\frac L2$, so the equation is $\log_2\frac L4=\log_4\frac L2=\frac12\log_2\frac L2$. With $s=\log_2L$: $s-2=\frac12(s-1)$, so $s=3$, $L=8$ and $n=256$. Its digit sum is $13$: choice (E).`
    },
    "p-aime20": {
      kind: "practice", slug: "2020-aime-ii-3",
      answer: "103", prompt: "Enter $m+n$.",
      solution: String.raw`By {{ref:cor-cob}}, part 3, the equation is $\dfrac{20}x\log_23=\dfrac{2020}{x+3}\log_23$. Since $\log_23\ne0$, $20(x+3)=2020x$, so $x=\frac{60}{2000}=\frac3{100}$, and $m+n=103$.`
    },
    "r-umd97": {
      kind: "practice", slug: "1997-umd-hsmc-part-i-4",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Two of the terms are equal: $\log\left(5^{\log2}\right)=\log2\cdot\log5=\log\left(2^{\log5}\right)$, so $5^{\log2}=2^{\log5}$ by {{ref:thm-one}}. (In general $a^{\log_cb}=b^{\log_ca}$, by the same argument.) And $50^{\log2}=5^{\log2}\cdot10^{\log2}=2\cdot5^{\log2}$. The expression is $5^{\log2}+5^{\log2}-2\cdot5^{\log2}=0$: choice (E).`
    },
    "r-amc19": {
      kind: "practice", slug: "2019-amc-12a-12",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $a=\log_2x$ and $b=\log_2y$. Then $\log_y16=\frac4b$, so the conditions are $a=\frac4b$ and $a+b=\log_2(xy)=6$, that is, $ab=4$ and $a+b=6$. So
$$\begin{aligned}\left(\log_2\frac xy\right)^2&=(a-b)^2=(a+b)^2-4ab\\&=36-16=20,\end{aligned}$$
choice (B).`
    },
    "r-amc08": {
      kind: "practice", slug: "2008-amc-12a-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $A=\log a$ and $B=\log b$ the terms are $3A+7B$, $5A+12B$, $8A+15B$. Equal differences give $2A+5B=3A+3B$, so $A=2B$, and the terms are $13B$, $22B$, $31B$, with difference $9B$. The $12$th term is $13B+11\cdot9B=112B=\log\left(b^{112}\right)$, so $n=112$: choice (D).`
    },
    "r-aime88": {
      kind: "practice", slug: "1988-aime-3",
      answer: "27", prompt: "Enter the value.",
      solution: String.raw`Let $L=\log_2x$; then $\log_8x=\frac L3$. Changing the right side to base $2$, the equation is $\log_2\frac L3=\frac13\log_2L$, that is, $\log_2L-\log_23=\frac13\log_2L$. So $\log_2L=\frac32\log_23$, $L=3^{3/2}$, and $L^2=27$.`
    },
    "r-amc14": {
      kind: "practice", slug: "2014-amc-12b-15",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$e^{k\ln k}=\left(e^{\ln k}\right)^k=k^k$, so $e^p=1^1\cdot2^2\cdot3^3\cdot4^4\cdot5^5\cdot6^6$. The factors of $2$ come from $2^2$, from $4^4=2^8$ and from $6^6=2^6\cdot3^6$: $2+8+6=16$. The answer is $2^{16}$, choice (C).`
    },
    "r-aime84": {
      kind: "practice", slug: "1984-aime-5",
      answer: "512", prompt: "Enter ab.",
      solution: String.raw`Let $A=\log_2a$ and $B=\log_2b$. By {{ref:cor-cob}}, part 3, $\log_8a=\frac A3$ and $\log_4b^2=B$, so the equations are $\frac A3+B=5$ and $\frac B3+A=7$. Adding, $\frac43(A+B)=12$, so $A+B=9$ and $ab=2^9=512$.`
    },
    "r-aime24": {
      kind: "practice", slug: "2024-aime-i-2",
      answer: "25", prompt: "Enter xy.",
      solution: String.raw`By the power law the equations are $x\log_xy=10$ and $4y\log_yx=10$. Multiplying them and using $\log_xy\cdot\log_yx=1$ gives $4xy=100$, so $xy=25$. Neither $x$ nor $y$ had to be found.`
    },
    "r-aime23": {
      kind: "practice", slug: "2023-aime-i-2",
      answer: "881", prompt: "Enter $j+k$.",
      solution: String.raw`Let $L=\log_bn$. The first equation is $\sqrt L=\frac L2$, so $L=0$ or $L=4$. The second is $bL=\log_bb+\log_bn=1+L$. With $L=0$ it reads $0=1$, so $L=4$ and $4b=5$, $b=\frac54$. Then $n=b^4=\frac{625}{256}$ and $j+k=881$.`
    },
    "r-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\log_23$ is irrational.`,
      solution: String.raw`Suppose $\log_23=\frac pq$ with integers $p$ and $q>0$. Then $2^{p/q}=3$, and raising to the power $q$, $2^p=3^q$. Since $q\ge1$, the right side is an odd integer at least $3$. If $p\le0$, then $2^p\le1<3$; if $p\ge1$, then $2^p$ is even. Either way $2^p\ne3^q$, a contradiction. So $\log_23$ is irrational.

The same argument shows that $\log_ab$ is irrational whenever $a$ and $b$ are integers greater than $1$ with different sets of prime factors.`
    },
    "r-aime09": {
      kind: "practice", slug: "2009-aime-ii-2",
      hints: [String.raw`How is $a^{(\log_37)^2}$ related to the given number $a^{\log_37}$?`],
      answer: "469", prompt: "Enter the value.",
      solution: String.raw`By the exponent laws, $a^{(\log_37)^2}=\left(a^{\log_37}\right)^{\log_37}=27^{\log_37}=\left(3^{\log_37}\right)^3=7^3=343$. In the same way,
$$\begin{aligned}b^{(\log_711)^2}&=49^{\log_711}=11^2=121,\\ c^{(\log_{11}25)^2}&=\sqrt{11}^{\,\log_{11}25}=25^{1/2}=5.\end{aligned}$$
The sum is $343+121+5=469$.`
    },
    "r-aime24b": {
      kind: "practice", slug: "2024-aime-ii-4",
      answer: "33", prompt: "Enter $m+n$.",
      solution: String.raw`Let $a=\log_2x$, $b=\log_2y$, $c=\log_2z$, and $s=a+b+c$. The equations are
$$a-b-c=\tfrac12,\quad b-a-c=\tfrac13,\quad c-a-b=\tfrac14,$$
and their sum is $-s=\frac{13}{12}$. Each equation is $2a-s=\frac12$ and so on, so $a=-\frac7{24}$, $b=-\frac38$, $c=-\frac5{12}$. Then $\log_2\left(x^4y^3z^2\right)=4a+3b+2c=-\frac76-\frac98-\frac56=-\frac{25}8$, the absolute value is $\frac{25}8$, and $m+n=33$.`
    },
    "r-aime10": {
      kind: "practice", slug: "2010-aime-ii-5",
      hints: [String.raw`In terms of the three logarithms, which symmetric expressions do the two conditions give?`],
      answer: "75", prompt: "Enter the value.",
      solution: String.raw`Let $a=\log x$, $b=\log y$, $c=\log z$. The first condition gives $a+b+c=81$. The second is $a(b+c)+bc=ab+bc+ca=468$. So
$$\begin{aligned}a^2+b^2+c^2&=(a+b+c)^2-2(ab+bc+ca)\\&=6{,}561-936=5{,}625,\end{aligned}$$
and the answer is $\sqrt{5{,}625}=75$. (Such numbers exist: with $c=0$, $a$ and $b$ are the roots of $t^2-81t+468=0$, whose discriminant $6{,}561-1{,}872$ is positive.)`
    },
    "ch-amc23": {
      kind: "practice", slug: "2023-amc-12a-19",
      hints: [String.raw`How are $7$ and $289$ related to $2023$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $2023=7\cdot17^2=7\cdot289$, base $2023$ is the natural choice. Let $t=\log_{2023}x$, $a=\log_{2023}7$ and $b=\log_{2023}289$; then $a+b=\log_{2023}2023=1$, and $0<a,b<1$. By the reciprocal identity $\log_{7x}2023=\dfrac1{a+t}$, and similarly for the others, so the equation is
$$\frac1{(a+t)(b+t)}=\frac1{1+t}.$$
Cross-multiplying, $t^2+(a+b)t+ab=1+t$, that is, $t^2=1-ab$. Since $0<ab<1$, there are two solutions $t=\pm\sqrt{1-ab}$, and neither makes a base equal to $1$. That would need $t=-a$, $t=-b$ or $t=-1$. If $t=-a$, then $a^2=1-ab$ gives $a(a+b)=1$, so $a=1$, which is false; $t=-b$ fails in the same way; and $t=-1$ would need $ab=0$. The product of the two values of $x$ is $2023^{t_1+t_2}=2023^0=1$: choice (C).`
    },
    "ch-aime22": {
      kind: "practice", slug: "2022-aime-ii-4",
      hints: [String.raw`How are the bases $20x$ and $2x$ related, and how are the arguments $22x$ and $202x$?`],
      answer: "112", prompt: "Enter $m+n$.",
      solution: String.raw`Let $t$ be the common value. By the definition,
$$(20x)^t=22x,\qquad (2x)^t=202x.$$
Dividing the first by the second, $10^t=\dfrac{22}{202}=\dfrac{11}{101}$, so $t=\log_{10}\dfrac{11}{101}$, and $m+n=112$.

The division removed $x$ because both sides of each equation are proportional to the same powers of $x$: $x^t$ on the left and $x$ on the right. The problem asserts that such an $x$ exists; it can be found from either equation once $t$ is known.`
    },
    "ch-aime16": {
      kind: "practice", slug: "2016-aime-ii-3",
      hints: [String.raw`Which quantity appears in all three equations, and how is it related to $\log_5x+\log_5y+\log_5z$?`],
      answer: "265", prompt: "Enter the value.",
      solution: String.raw`Removing the outer logarithms,
$$\begin{aligned}xyz-3+\log_5x&=32,\\ xyz-3+\log_5y&=81,\\ xyz-3+\log_5z&=256.\end{aligned}$$
Let $P=xyz$, positive because $x$, $y$, $z$ are. Adding, and using $\log_5x+\log_5y+\log_5z=\log_5P$,
$$3P+\log_5P=378.$$
$P=125$ works: $375+3=378$. No other $P$ does: if $P>125$, then $\log_5P>3$ (otherwise $P=5^{\log_5P}\le5^3$ since $5^x$ is increasing), and the left side exceeds $378$; if $P<125$, it falls short in the same way.

So $\log_5x=32+3-125=-90$, $\log_5y=81+3-125=-41$, $\log_5z=256+3-125=134$ (their sum is $3=\log_5125$, as it must be), and the answer is $90+41+134=265$.`
    },
    "ch-aime19": {
      kind: "practice", slug: "2019-aime-ii-6",
      hints: [String.raw`What does the second equation say about $x$ in terms of $\log x$?`],
      answer: "216", prompt: "Enter $b$.",
      solution: String.raw`Let $y=\log x$ (base $b$), positive since $x>1$. The second equation says $x=y^{54}$, so $y=\log x=54\log y$. The first is $3\left(\frac12\log x+\log y\right)=56$, that is,
$$3\left(\frac y2+\frac y{54}\right)=56.$$
So $\frac{28y}{18}=56$, $y=36$, and $\log_b36=\frac{36}{54}=\frac23$. Hence $b^{2/3}=36$ and $b=36^{3/2}=216$.

A check: $x=36^{54}$, and $\log_{216}x=54\log_{216}36=54\cdot\frac23=36=y$, as required.`
    },
    "ch-hmmt25": {
      kind: "practice", slug: "2025-hmmt-february-algebra-and-number-theory-3",
      hints: [
        String.raw`What do the equations say about the numbers $\log_2x$, $\log_2y$ and $\log_2z$?`,
        String.raw`Can you find the three products $\log_2x\log_2y$, $\log_2y\log_2z$ and $\log_2z\log_2x$ one at a time?`
      ],
      answer: "1/576", prompt: "Enter the smallest value.",
      solution: String.raw`Let $a=\log_2x$, $b=\log_2y$, $c=\log_2z$ and $k=\log_23$. Taking $\log_2$ of each equation, by the power law,
$$\begin{aligned}a(b+c)&=8+4k,\\ b(c+a)&=9+6k,\\ c(a+b)&=5+10k.\end{aligned}$$
The sum is $2(ab+bc+ca)=22+20k$, so $ab+bc+ca=11+10k$. Subtracting each equation from this,
$$bc=3+6k,\qquad ca=2+4k,\qquad ab=6.$$
Multiplying, $(abc)^2=6\cdot3(1+2k)\cdot2(1+2k)=36(1+2k)^2$, so $abc=\pm6(1+2k)$, and then
$$\begin{gathered}a=\frac{abc}{bc}=\pm2,\qquad b=\frac{abc}{ca}=\pm3,\\ c=\frac{abc}{ab}=\pm(1+2k),\end{gathered}$$
all with the same sign. So $a+b+c=\pm(6+2k)$, and $xyz=2^{a+b+c}$ is smallest for the minus sign:
$$xyz=2^{-6-2k}=\frac1{2^6\cdot3^2}=\frac1{576}.$$`
    },
    "ch-aime00": {
      kind: "practice", slug: "2000-aime-i-9",
      hints: [
        String.raw`In terms of $\log x$, $\log y$ and $\log z$, what do the left sides look like? Where have you met two numbers, their sum and their product side by side?`,
        String.raw`Two of the equations have the same right side. What does that say about $a$ and $c$?`
      ],
      answer: "25", prompt: "Enter the sum.",
      solution: String.raw`Let $a=\log x$, $b=\log y$, $c=\log z$ (base $10$). Since $\log2000=3+\log2$ and $\log(2yz)=\log2+b+c$, the equations are
$$\begin{aligned}a+b-ab&=1-\log2,\\ b+c-bc&=1-\log2,\\ c+a-ca&=0.\end{aligned}$$
Each left side is $1-(1-u)(1-v)$ for its pair, so
$$\begin{aligned}(a-1)(b-1)&=\log2,\\ (b-1)(c-1)&=\log2,\\ (c-1)(a-1)&=1.\end{aligned}$$
The first two give $(a-1)(b-1)=(b-1)(c-1)$, and $b\ne1$ because the right side $\log2$ is not $0$; so $a=c$. The third is then $(a-1)^2=1$, so $a-1=\pm1$, and the first gives $b-1=\dfrac{\log2}{a-1}=\pm\log2$, with the same sign.

With the plus sign, $a=c=2$ and $b=1+\log2$: $(x,y,z)=(100,20,100)$. With the minus sign, $a=c=0$ and $b=1-\log2$: $(x,y,z)=(1,5,1)$. Every step can be reversed, so these are the two solutions, and $y_1+y_2=20+5=25$.`
    }
  },
  review: { title: "Review Problems", items: ["r-umd97", "r-amc19", "r-amc08", "r-aime88", "r-amc14", "r-aime84", "r-aime24", "r-aime23", "r-proof", "r-aime09", "r-aime24b", "r-aime10"] },
  challenge: { title: "Challenge Problems", items: ["ch-amc23", "ch-aime16", "ch-aime22", "ch-aime19", "ch-hmmt25", "ch-aime00"] },
  marks: { hard: ["ch-aime00"] }
};
