// New curriculum, Combinatorics & Probability II, Chapter C2.8: Generating Functions for Counting and Recurrences
// (combinatorics-2/C2.8). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.8.md
// (batch plan: curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_08.py (listing the objects themselves); figures by figures/c2_08.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.8"] = {
  title: "Generating Functions for Counting and Recurrences",
  opening: {
    body: String.raw`{{item:open-coins}}

Write a term $x^{p}$ for paying $p$ cents in pennies, $x^{5n}$ for $n$ nickels, $x^{10d}$ for $d$ dimes, and multiply:
$$\begin{gathered}(1+x+x^2+\cdots)\\ \times(1+x^5+x^{10}+\cdots)\\ \times(1+x^{10}+x^{20}+\cdots).\end{gathered}$$
Expanding the product chooses one term from each factor, that is, a number of pennies, of nickels and of dimes, and the term chosen is $x$ to the total value. So the coefficient of $x^{25}$ is the number of ways to pay $25$ cents: the casework of the opening problem has been done by multiplication.

That is the idea of this chapter. A sequence of counts $a_0,a_1,a_2,\dots$ is stored as the coefficients of a single expression, its __generating function__. Independent choices multiply; a recurrence becomes an equation; a restriction on the parts of a partition becomes a restriction on the factors. The algebra does the bookkeeping, and the answer is read off a coefficient.

Nothing here needs calculus or convergence. A generating function is a way of writing a sequence, and $x$ is never given a value except where a sum of numbers is wanted, and then only in a finite expression or where the sum is known to converge.

### What you need

- Stars and bars and bounded stars and bars (C1.3.3, C2.7.1); multinomial counts (C2.7.4).
- The binomial theorem and binomial identities (C1.4, C2.3).
- Recurrences from the last piece (C2.5.1) and state graphs (C2.6).
- Polynomial multiplication and factoring (A1.1, A1.10); geometric series (A1.9.5).`
  },
  sections: {
    "C2.8.1": {
      body: String.raw`:::definition def-gf | Generating function | ; generating function; formal power series; coefficient extraction
The __generating function__ of a sequence $a_0,a_1,a_2,\dots$ is the formal power series
$$F(x)=\sum_{n\ge0}a_nx^n=a_0+a_1x+a_2x^2+\cdots.$$
The coefficient $a_n$ is written $[x^n]F(x)$. Two formal power series are equal when all their coefficients are equal; they are added term by term and multiplied as polynomials are, by collecting the terms of each degree. When only finitely many $a_n$ are nonzero, $F$ is a polynomial.
:::

In counting, $a_n$ is the number of objects of size $n$: the value of a set of coins, the total of some dice, the sum of a subset. A single die is $x+x^2+x^3+x^4+x^5+x^6$: one way to show each total from $1$ to $6$. A choice of $0$, $1$ or $2$ identical units is $1+x+x^2$.

:::theorem thm-encode | Independent choices multiply | ; product rule for generating functions; independent choices multiply
Suppose an object is made by choosing one option from each of several lists, independently, and its size is the sum of the sizes of the options chosen. If $F_i(x)=\sum(\text{options of size }s\text{ in list }i)\,x^s$, then the objects of size $n$ number
$$[x^n]\,F_1(x)F_2(x)\cdots F_k(x).$$
:::

__Proof.__ Expanding the product $F_1F_2\cdots F_k$ term by term chooses one term from each factor, that is, one option from each list, and produces $x$ to the sum of their sizes. Each object gives exactly one such product of terms, and collecting the terms of degree $n$ counts the objects of size $n$. $\square$

The coefficient counts combinations of choices; it is not the value of anything at a number $x$. In $(x+\cdots+x^6)^2$ the coefficient of $x^7$ is $6$ because there are six ordered pairs of faces adding to $7$, and the $x$ is only a label that keeps the totals apart.

{{item:c-die}}

{{item:c-subset}}

{{item:c-marbles}}

{{item:ex-ahsme89}}

### Evaluating at $1$ and at $-1$

Sometimes a sum of coefficients is wanted, and then $x$ is given a value. For a polynomial $F(x)=\sum a_nx^n$:

:::theorem thm-eval | Evaluating a generating function | ; sum of coefficients; parity filter; F(1) and F(-1)
$F(1)=\sum a_n$ is the total number of objects. $F(-1)=\sum(-1)^na_n$ is the number of objects of even size minus the number of odd size, so the objects of even size number $\frac{F(1)+F(-1)}{2}$ and those of odd size $\frac{F(1)-F(-1)}{2}$.
:::

__Proof.__ Substitute: $1^n=1$ for all $n$, and $(-1)^n$ is $1$ for even $n$ and $-1$ for odd $n$. Adding and subtracting the two equations isolates the two kinds. $\square$

Here "size" can be anything you choose to mark with $x$. To count strings with an even number of $1$'s, mark only the $1$'s.

{{item:ex-lehigh21}}

Splitting by residues modulo $3$ or more uses the cube roots of unity in place of $-1$ (A2.20); this chapter needs only $\pm1$.

### Practice

{{item:p-amc06}}

{{item:p-gmy21}}

{{item:p-duke15}}

{{item:p-smt11}}

{{item:p-bmt20}}

{{item:p-duke17}}

{{item:p-amc25}}`
    },
    "C2.8.2": {
      body: String.raw`The product of two generating functions has a coefficient formula, and it is worth stating, because it says what the product counts.

:::theorem thm-conv | Convolution | ; convolution; product of generating functions
If $A(x)=\sum a_nx^n$ and $B(x)=\sum b_nx^n$, then
$$[x^n]\,A(x)B(x)=\sum_{k=0}^{n}a_kb_{n-k}.$$
If $a_k$ counts objects of one kind of size $k$ and $b_m$ objects of another kind of size $m$, this counts the pairs whose sizes add up to $n$.
:::

__Proof.__ The terms of degree $n$ in the product are $a_kx^k\cdot b_{n-k}x^{n-k}$ for $k=0,\dots,n$: finitely many, even for infinite series. The count of pairs is the sum over the size $k$ of the first member. $\square$

{{item:c-conv}}

### Geometric series and stars and bars

The series $1+x+x^2+\cdots$ times $1-x$ is $1$: every coefficient of degree $n\ge1$ is $1-1=0$. So, as formal power series,
$$\frac{1}{1-x}=\sum_{n\ge0}x^n,\qquad 1+x+\cdots+x^c=\frac{1-x^{c+1}}{1-x},$$
the second because $(1-x)(1+x+\cdots+x^c)=1-x^{c+1}$. A factor $\frac1{1-x}$ is "any number of units"; a factor $\frac{1-x^{c+1}}{1-x}$ is "at most $c$ units".

:::theorem thm-neg | Stars and bars by generating functions | ; negative binomial series; 1/(1-x)^m
For $m\ge1$,
$$\frac{1}{(1-x)^m}=\sum_{n\ge0}\binom{n+m-1}{m-1}x^n.$$
:::

__Proof.__ By {{ref:thm-encode}} applied to $m$ copies of $\frac1{1-x}=1+x+x^2+\cdots$, the coefficient of $x^n$ counts the ways to choose $x_1,\dots,x_m\ge0$ with $x_1+\cdots+x_m=n$, which is $\binom{n+m-1}{m-1}$ by stars and bars (C1.3.3). $\square$

{{item:c-neg}}

With caps, the generating function is a product of finite geometric sums, and {{ref:thm-neg}} turns it into the inclusion–exclusion of Section C2.7.1. For $k$ variables with $0\le x_i\le c$,
$$\Bigl(\frac{1-x^{c+1}}{1-x}\Bigr)^k=(1-x^{c+1})^k\cdot\frac1{(1-x)^k},$$
and the convolution of the binomial expansion of $(1-x^{c+1})^k$ with {{ref:thm-neg}} is exactly the bounded stars and bars formula (C2.7.1). The algebra explains the signs: they are the signs of $(1-x^{c+1})^k$.

{{item:ex-dice12}}

The real gain comes when the factors are not all alike. Then the product can often be simplified before any coefficient is extracted, and factors cancel that no casework would have noticed.

{{item:ex-pumac11}}

{{item:ex-lehigh20}}

### Practice

{{item:p-bmt15}}

{{item:p-duke14}}

{{item:p-hmmt17}}`
    },
    "C2.8.3": {
      body: String.raw`A recurrence says how each term is built from earlier ones. Multiplying it by $x^n$ and adding over $n$ turns it into one equation for the generating function.

Take $a_0=a_1=1$ and $a_n=a_{n-1}+a_{n-2}$ for $n\ge2$ (the tilings of a $1\times n$ board by squares and dominoes, C2.5.1). Let $F(x)=\sum a_nx^n$. Then
$$\begin{aligned}&F(x)-xF(x)-x^2F(x)\\&\quad=\sum_{n\ge0}(a_n-a_{n-1}-a_{n-2})x^n\\&\quad=a_0+(a_1-a_0)x=1,\end{aligned}$$
with $a_{-1}=a_{-2}=0$: for $n\ge2$ the coefficient is $0$ by the recurrence, and only the first two terms survive. So $F(x)=\dfrac{1}{1-x-x^2}$. The initial terms are where errors happen. With $a_0=0$, $a_1=1$ instead, the same computation leaves $a_0+(a_1-a_0)x=x$, and $F(x)=\frac{x}{1-x-x^2}$.

:::theorem thm-rational | Recurrences give rational functions | rational generating function; linear recurrence and generating function
Let $c_1,\dots,c_k$ be numbers with $c_k\ne0$ and $Q(x)=1-c_1x-\cdots-c_kx^k$. A sequence satisfies $a_n=c_1a_{n-1}+\cdots+c_ka_{n-k}$ for all $n\ge k$ exactly when $Q(x)F(x)=P(x)$ for a polynomial $P$ of degree less than $k$. Then $P$ is determined by $a_0,\dots,a_{k-1}$, and $F=P/Q$.
:::

__Proof.__ The coefficient of $x^n$ in $Q(x)F(x)$ is $a_n-c_1a_{n-1}-\cdots-c_ka_{n-k}$, with $a_j=0$ for $j<0$. For $n\ge k$ it is $0$ exactly when the recurrence holds at $n$. For $n<k$ it involves only $a_0,\dots,a_{k-1}$. So the product is a polynomial of degree less than $k$ exactly when the recurrence holds for all $n\ge k$, and its coefficients are computed from the initial terms. Since $Q$ has constant term $1$, it has an inverse series (solve for its coefficients one at a time), so $F=P\cdot Q^{-1}$. $\square$

{{item:c-fib}}

### Closed forms by partial fractions

When $Q$ factors into distinct linear factors, partial fractions turn $P/Q$ into a sum of geometric series, and each coefficient into a closed form. Chapter A2.10 gets the same closed forms from the characteristic equation; the two methods agree, since $1-c_1x-\cdots-c_kx^k=\prod(1-r_ix)$ exactly when the $r_i$ are the roots of $t^k-c_1t^{k-1}-\cdots-c_k$.

{{item:ex-pf}}

### From a state graph

A state graph (C2.6) gives one equation per state. Let $A_s(x)=\sum_n(\text{objects of length }n\text{ ending in state }s)\,x^n$. Every object is either the start or an object one step shorter followed by an arrow, so
$$A_t(x)=[t\text{ is the start}]+x\sum_{\text{arrows }s\to t}A_s(x).$$
These are linear equations in the $A_s$, and solving them gives the generating function, a rational function.

{{item:ex-hh}}

A recurrence that is not linear becomes an equation that is not linear. The first-return recurrence of the Catalan numbers (C2.7.3), $C_{n+1}=\sum_{k}C_kC_{n-k}$ with $C_0=1$, says that $C(x)=\sum C_nx^n$ satisfies
$$C(x)=1+x\,C(x)^2,$$
since the coefficient of $x^{n+1}$ in $xC(x)^2$ is $\sum_kC_kC_{n-k}$ by {{ref:thm-conv}}. This quadratic equation determines every coefficient in turn, and solving it in closed form is the beginning of the theory in C3.

{{item:c-cat}}

### Practice

{{item:p-lehigh05}}

{{item:p-bmt23}}

{{item:p-smt12}}

{{item:p-tile}}

{{item:p-pf}}`
    },
    "C2.8.4": {
      body: String.raw`A __partition__ of $n$ is a way of writing $n$ as a sum of positive integers, its __parts__, in which the order does not matter: $4=3+1=1+3$ is one partition. Write $p(n)$ for the number of partitions of $n$, with $p(0)=1$. Unlike the compositions of Section C1.3.3, partitions have no simple formula; generating functions are how they are counted.

A partition is decided by how many times each size $k$ is used, and these multiplicities are independent choices. Using the part $k$ some $m$ times contributes $mk$ to the total, so the list for size $k$ is $1+x^k+x^{2k}+\cdots=\frac1{1-x^k}$.

:::theorem thm-part | Partition generating functions | partition generating function; distinct parts; parts from a set
Let $S$ be a set of positive integers. The partitions of $n$ with all parts in $S$ number $[x^n]\prod_{k\in S}\frac1{1-x^k}$; those with all parts in $S$ and different number $[x^n]\prod_{k\in S}(1+x^k)$; and those in which each part of $S$ is used at most $m$ times number $[x^n]\prod_{k\in S}(1+x^k+\cdots+x^{mk})$.
:::

__Proof.__ {{ref:thm-encode}}, with one list per part size $k\in S$: the list is the possible multiplicities of $k$, and using $k$ exactly $m$ times contributes $x^{mk}$. The three cases allow multiplicities $0,1,2,\dots$; $0$ or $1$; and $0$ to $m$. (For infinite $S$, the coefficient of $x^n$ involves only the factors with $k\le n$, so the product makes sense.) $\square$

The same product counts making change: paying $n$ cents with coins of values in $S$ is a partition of $n$ with parts in $S$.

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
| $p(n)$ | $1$ | $1$ | $2$ | $3$ | $5$ | $7$ | $11$ | $15$ | $22$ | $30$ | $42$ | $56$ | $77$ |

{{item:c-p7}}

### Ferrers diagrams

Draw a partition as rows of dots, one row per part, longest first: its __Ferrers diagram__. Reading the diagram by columns instead of rows gives another partition of the same number, the __conjugate__.

{{fig:ferrers}}

:::theorem thm-conj | Conjugation | ; conjugate partition; Ferrers diagram; at most k parts
The partitions of $n$ into at most $k$ parts are as many as the partitions of $n$ with every part at most $k$. Their generating function is $\prod_{j=1}^{k}\frac1{1-x^j}$.
:::

__Proof.__ The number of parts is the number of rows of the diagram and the largest part is the number of columns; conjugation swaps rows and columns, and conjugating twice gives back the partition, so it is a bijection between the two families. The generating function is that of {{ref:thm-part}} with $S=\{1,\dots,k\}$. $\square$

{{ref:fig:ferrers}} shows $5+3+1$ and its conjugate $3+2+2+1+1$.

Different parts, or "no two people get the same amount", are handled by subtracting a staircase. If $b_1>b_2>\cdots>b_k\ge1$ add up to $n$, then the numbers $b_i-(k-i)$ are positive and weakly decreasing, a partition of $n-\binom k2$ into exactly $k$ parts; adding the staircase back reverses this. The examples use this shift together with {{ref:thm-conj}}.

{{item:ex-aime21}}

{{item:ex-pumac08}}

### Euler's theorem

:::theorem thm-euler | Odd parts and distinct parts | Euler's partition theorem; odd parts equal distinct parts
For every $n$, the partitions of $n$ into odd parts are as many as the partitions of $n$ into different parts.
:::

__Proof.__ By {{ref:thm-part}}, the two generating functions are $\prod_{k\text{ odd}}\frac1{1-x^k}$ and $\prod_{k\ge1}(1+x^k)$. Since $1+x^k=\frac{1-x^{2k}}{1-x^k}$,
$$\prod_{k\ge1}(1+x^k)=\prod_{k\ge1}\frac{1-x^{2k}}{1-x^k}.$$
Each factor $1-x^{2k}$ in the numerator cancels the factor with the even exponent $2k$ in the denominator, and every even exponent is canceled exactly once, leaving $\prod_{k\text{ odd}}\frac1{1-x^k}$. To make this exact for the coefficient of $x^n$, use only the factors with exponents at most $2n$ on both sides; the others do not affect that coefficient. $\square$

{{item:c-euler}}

The algebra proves the equality but does not give a matching. One exists: in a partition into odd parts, write the number of copies of each part in binary and merge, so $3+3+3$ (three $3$'s, $3=2+1$) becomes $6+3$. {{ref:r-binary}} proves the fact that makes this work.

### Practice

{{item:p-lehigh26}}

{{item:p-smt25}}

{{item:p-change}}

{{item:p-distinct}}

{{item:p-three}}`
    },
    "C2.8.5": {
      body: String.raw`Many identities come from computing one coefficient in two ways. The point is to identify a coefficient without expanding the whole product.

:::theorem thm-vdm | Vandermonde's identity by coefficients | Vandermonde's identity; Vandermonde by generating functions
For integers $m,n,r\ge0$,
$$\sum_{k=0}^{r}\binom mk\binom n{r-k}=\binom{m+n}{r}.$$
In particular $\sum_k\binom nk^2=\binom{2n}{n}$.
:::

__Proof.__ $(1+x)^m(1+x)^n=(1+x)^{m+n}$. The coefficient of $x^r$ on the right is $\binom{m+n}r$; on the left it is $\sum_k\binom mk\binom n{r-k}$ by {{ref:thm-conv}}. For the special case take $m=n=r$ and use $\binom n{n-k}=\binom nk$. $\square$

Chapter C2.3 proved the same identity by choosing $r$ people from $m$ women and $n$ men. The two proofs are one proof: $(1+x)^m$ is the generating function of the subsets of the women by size, and multiplying is choosing independently.

The same device gives alternating sums. The coefficient of $x^r$ in $\frac{(1-x)^n}{1-x}=(1-x)^{n-1}$ is, on one side, $\sum_{k\le r}(-1)^k\binom nk$, the partial sums of the coefficients of $(1-x)^n$ (multiplying by $\frac1{1-x}$ adds up the coefficients so far); on the other side it is $(-1)^r\binom{n-1}{r}$. So
$$\sum_{k=0}^{r}(-1)^k\binom nk=(-1)^r\binom{n-1}{r}.$$

{{item:ex-umd09}}

{{item:ex-pumac08b}}

### Marking two things at once

A second variable can mark a second statistic. In
$$\prod_{k=1}^{N}(1+y\,x^k),$$
choosing the term $yx^k$ from factor $k$ is choosing the element $k$; the power of $x$ records the sum of the chosen elements and the power of $y$ records how many there are. So $[x^sy^j]$ counts the $j$-element subsets of $\{1,\dots,N\}$ with sum $s$. In the same way, $\frac1{1-x-y}=\sum_{n}(x+y)^n$ has $\binom{i+j}{i}$ as the coefficient of $x^iy^j$: words with $i$ letters of one kind and $j$ of the other. Chapter C3 develops this.

{{item:c-biv}}

### Practice

{{item:p-coef}}

{{item:p-alt}}

{{item:p-sumsq}}

{{item:p-bmt18}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A generating function stores a sequence of counts as coefficients ({{ref:def-gf}}); independent choices multiply ({{ref:thm-encode}}), and a coefficient of a product is a sum over the ways to split the size ({{ref:thm-conv}}). Evaluating at $1$ and $-1$ gives totals and parity counts ({{ref:thm-eval}}). The geometric series gives $\frac1{(1-x)^m}$, which is stars and bars ({{ref:thm-neg}}), and finite geometric sums give caps, whose inclusion–exclusion signs are those of $(1-x^{c+1})^k$. A linear recurrence is a rational generating function whose numerator is fixed by the initial terms ({{ref:thm-rational}}); partial fractions give closed forms, and a state graph gives a linear system. Partitions are counted by products of $\frac1{1-x^k}$ or $1+x^k$ ({{ref:thm-part}}); conjugation swaps the number of parts and the largest part ({{ref:thm-conj}}); a cancellation of factors proves Euler's theorem ({{ref:thm-euler}}). Comparing one coefficient in two expressions proves Vandermonde's identity and alternating sums ({{ref:thm-vdm}}).

### Signals to look for

- Several independent choices whose sizes add up: a product of generating functions.
- "At most $c$" on a variable: the factor $\frac{1-x^{c+1}}{1-x}$; factors that are not all alike, simplify before extracting.
- "Even number of" or "odd number of": evaluate at $-1$.
- A linear recurrence and a weighted infinite sum $\sum a_n/b^n$: the generating function evaluated at $1/b$.
- Order does not matter and the parts may repeat: partitions; "different amounts": subtract a staircase first.
- An identity with a sum of products of binomial coefficients: find the product whose coefficient it is.

### Where this goes next

Chapter C2.9 uses the same products for probability distributions: the generating function of a die is its distribution. Chapter C3.6 takes generating functions further: product design for coefficient extraction, rational functions and partial fractions, partition identities, the roots-of-unity filter and the Catalan generating function.

### Reference cards

- [[generating-function-method]] Encoding a count as the coefficients of a polynomial or series.
- [[coefficient-extraction]] Reading a coefficient, or a sum of coefficients, from a product.
- [[stars-bars-upper-bound]] Bounded selections as coefficients of a product of finite sums.
- [[partitions]] Partitions and compositions as products of geometric series.
- [[vandermonde]] The identity read from the product of two binomial powers.
- [[binomial-theorem]] The expansion of $(1+x)^n$ and the identities it gives.`
  },
  items: {
    "open-coins": {
      kind: "checkpoint",
      q: String.raw`In how many ways can you pay exactly $25$ cents using pennies, nickels and dimes (any number of each)?`,
      answer: "12",
      solution: String.raw`Case on the dimes. With $0$ dimes, the nickels can be $0$ to $5$ ($6$ ways, pennies make up the rest); with $1$ dime, $0$ to $3$ nickels ($4$ ways); with $2$ dimes, $0$ or $1$ nickel ($2$ ways). Total $12$.`
    },
    "c-die": {
      kind: "checkpoint",
      q: String.raw`What is the coefficient of $x^7$ in $(x+x^2+x^3+x^4+x^5+x^6)^2$?`,
      answer: "6",
      solution: String.raw`By {{ref:thm-encode}} it is the number of ordered pairs of faces adding to $7$: $(1,6),(2,5),\dots,(6,1)$, six of them.`
    },
    "c-marbles": {
      kind: "checkpoint",
      q: String.raw`A bag holds $3$ identical red marbles and $2$ identical blue ones. Which generating function has as its coefficient of $x^n$ the number of different handfuls of $n$ marbles (the empty handful included)?`,
      choices: [String.raw`$(1+x)^5$`, String.raw`$(x+x^2+x^3)(x+x^2)$`, String.raw`$(1+x+x^2+x^3)(1+x+x^2)$`, String.raw`$(1+x+x^2+x^3)+(1+x+x^2)$`],
      answer: "C",
      solution: String.raw`A handful is decided by how many reds it has ($0$ to $3$) and how many blues ($0$ to $2$): two independent choices whose sizes add. By {{ref:thm-encode}} each color gives a list that starts with $1$ (take none of that color), and the lists multiply. For $n=2$ the coefficient is $3$: two reds, one of each, or two blues. The tempting $(1+x)^5$ has one factor for each marble, so it treats the five marbles as different: its coefficient of $x^2$ is $\binom52=10$, though only $3$ handfuls look different. Leaving out the $1$s forces at least one marble of each color, and adding the lists instead of multiplying counts the handfuls of a single color.`
    },
    "c-subset": {
      kind: "checkpoint",
      q: String.raw`What is the coefficient of $x^5$ in $(1+x)(1+x^2)(1+x^3)(1+x^4)$, and what does it count?`,
      answer: "2",
      solution: String.raw`Factor $k$ offers $1$ (leave $k$ out) or $x^k$ (take $k$), so the coefficient of $x^5$ counts the subsets of $\{1,2,3,4\}$ with sum $5$: $\{1,4\}$ and $\{2,3\}$. It is $2$.`
    },
    "ex-ahsme89": {
      kind: "example", slug: "1989-ahsme-22",
      title: "Marking the attributes that differ",
      solution: String.raw`__One factor per attribute.__ Mark with $x$ each attribute in which a block differs from the plastic medium red circle. For the material there is $1$ way to agree and $1$ to differ: $1+x$. For the size, $1+2x$. For the color and the shape, $1+3x$ each. A block is one choice from each list, so by {{ref:thm-encode}} the blocks differing in exactly $j$ ways number $[x^j]$ of
$$(1+x)(1+2x)(1+3x)^2.$$

__The coefficient.__ $(1+x)(1+2x)=1+3x+2x^2$ and $(1+3x)^2=1+6x+9x^2$, so the coefficient of $x^2$ is $1\cdot9+3\cdot6+2\cdot1=29$, (A). (Check: the value at $x=1$ is $2\cdot3\cdot4\cdot4=96$, all the blocks.)`
    },
    "ex-lehigh21": {
      kind: "example", slug: "2021-lehigh-math-contest-19",
      title: "An even number of ones",
      solution: String.raw`__The generating function.__ Mark each digit $1$ with $x$: each place offers $x$ (a $1$) or $2$ (a $2$ or a $3$), so $F(x)=(x+2)^{10}$, and $[x^j]F$ counts the strings with $j$ ones.

__Evaluate.__ By {{ref:thm-eval}} the strings with an even number of ones number
$$\frac{F(1)+F(-1)}{2}=\frac{3^{10}+1^{10}}{2}=\frac{59049+1}{2}=29525.$$`
    },
    "p-amc06": {
      kind: "practice", slug: "2006-amc-10b-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The probability of $k$ is $\frac{k}{21}$. The probability of a total of $7$ is the coefficient of $x^7$ in $\bigl(\frac{1}{21}\sum_kkx^k\bigr)^2$: $\frac{1}{441}\sum_{k=1}^6k(7-k)=\frac{6+10+12+12+10+6}{441}=\frac{56}{441}=\frac8{63}$, (C).`
    },
    "p-duke15": {
      kind: "practice", slug: "2015-duke-math-meet-individual-2",
      answer: "1441", prompt: "Enter the number of passwords.",
      solution: String.raw`Mark the $1$'s: $F(x)=(x+4)^5$. The passwords with an odd number of $1$'s number $\frac{F(1)-F(-1)}2=\frac{5^5-3^5}2=\frac{3125-243}2=1441$.`
    },
    "p-bmt20": {
      kind: "practice", slug: "2020-bmt-discrete-math-5",
      answer: "2024", prompt: "Enter $m+n+b$.",
      solution: String.raw`Each number is negative with probability $\frac13$ and positive with probability $\frac23$ (zero has probability $0$). The product is positive when an even number are negative. With $F(x)=\bigl(\frac23+\frac13x\bigr)^{2020}$, marking the negatives, $P=\frac{F(1)+F(-1)}{2}$, so $2P-1=F(-1)=\bigl(\frac13\bigr)^{2020}$. Since $3$ is prime, $\frac13$ is not a square, cube or higher power of a fraction, so $b=2020$ is as large as possible: $m=1$, $n=3$, $b=2020$, and $m+n+b=2024$.`
    },
    "p-duke17": {
      kind: "practice", slug: "2017-duke-math-meet-individual-2",
      answer: "49", prompt: "Enter the coefficient.",
      solution: String.raw`The coefficient counts $(a,b,c)$ with $a$ even, $0\le a\le28$, $0\le b,c\le14$ and $a+b+c=12$; the caps cannot be reached. For $a=2j$, $j=0,\dots,6$, the pairs $(b,c)$ number $13-2j$. Total $13+11+9+7+5+3+1=49$.`
    },
    "c-conv": {
      kind: "checkpoint",
      q: String.raw`What is $[x^5]\dfrac{1}{(1-x)(1-x^2)}$?`,
      answer: "3",
      solution: String.raw`By {{ref:thm-conv}} it counts pairs $(a,b)$ with $a+2b=5$, $a,b\ge0$: $b=0,1,2$. It is $3$.`
    },
    "c-neg": {
      kind: "checkpoint",
      q: String.raw`What is $[x^4]\dfrac{1}{(1-x)^3}$?`,
      answer: "15",
      solution: String.raw`By {{ref:thm-neg}}, $\binom{4+2}{2}=15$.`
    },
    "ex-dice12": {
      kind: "example",
      title: "Four dice, two ways",
      problem: String.raw`Four standard dice are rolled. In how many of the $6^4$ outcomes is the total $12$?`,
      solution: String.raw`__The generating function.__ One die is $x+\cdots+x^6=x\,\frac{1-x^6}{1-x}$, so four dice give
$$x^4(1-x^6)^4\cdot\frac{1}{(1-x)^4}.$$

__Extract.__ We need $[x^8]$ of $(1-x^6)^4(1-x)^{-4}$. The first factor contributes $1$ or $-4x^6$ (higher terms are too large); by {{ref:thm-neg}},
$$[x^8]=\binom{11}3-4\binom53=165-40=125.$$

__Check on a small total.__ A total of $5$ needs $[x^1]$: $\binom43=4$, and indeed the outcomes are the four arrangements of $2,1,1,1$.`
    },
    "ex-pumac11": {
      kind: "example", slug: "2011-pumac-division-a-combinatorics-6",
      title: "A product that telescopes",
      solution: String.raw`__The product.__ Using the weight $2^n$ some $0$ to $3$ times gives the factor $1+y+y^2+y^3$ with $y=x^{2^n}$, which is $\frac{1-y^4}{1-y}=\frac{1-x^{2^{n+2}}}{1-x^{2^n}}$. Multiplying for $n=0,\dots,6$, each numerator cancels the denominator two factors later:
$$\prod_{n=0}^{6}\frac{1-x^{2^{n+2}}}{1-x^{2^n}}=\frac{(1-x^{128})(1-x^{256})}{(1-x)(1-x^2)}.$$

__Extract.__ Let $c_m=[x^m]\frac1{(1-x)(1-x^2)}$, the number of ways to write $m=a+2b$: $c_m=\lfloor m/2\rfloor+1$. The numerator is $1-x^{128}-x^{256}+x^{384}$, so
$$[x^{263}]=c_{263}-c_{135}-c_{7}=132-68-4=60.$$`
    },
    "ex-lehigh20": {
      kind: "example", slug: "2020-lehigh-math-contest-38",
      title: "Factors that cancel",
      solution: String.raw`__One factor per variable.__ The odd positive integers give $\frac{x}{1-x^2}$. The positive integers not divisible by $3$ give $\frac{x+x^2}{1-x^3}$, and those not divisible by $4$ give $\frac{x+x^2+x^3}{1-x^4}$.

__Simplify first.__ Since $1-x^2=(1-x)(1+x)$ and $1-x^3=(1-x)(1+x+x^2)$,
$$\begin{gathered}\frac{x}{1-x^2}\cdot\frac{x(1+x)}{1-x^3}=\frac{x^2}{(1-x)(1-x^3)},\\ \frac{x(1+x+x^2)}{1-x^4}=\frac{x(1-x^3)}{(1-x)(1-x^4)}.\end{gathered}$$
The factor $1-x^3$ cancels, and the product is $\dfrac{x^3}{(1-x)^2(1-x^4)}$.

__Extract.__ $[x^{2020}]$ is $[x^{2017}]\frac1{(1-x)^2}\cdot\frac1{1-x^4}$. By {{ref:thm-conv}}, with $[x^m]\frac1{(1-x)^2}=m+1$ and the second factor contributing $x^{4j}$,
$$\begin{aligned}\sum_{j=0}^{504}(2018-4j)&=505\cdot2018-4\cdot\frac{504\cdot505}2\\&=1{,}019{,}090-509{,}040=510{,}050.\end{aligned}$$
Inclusion–exclusion over three divisibility conditions would also work, but the cancellation shows that the problem is really about two unrestricted variables and one multiple of $4$.`
    },
    "p-bmt15": {
      kind: "practice", slug: "2015-bmt-analysis-2",
      answer: "choose(2017,2)", prompt: "Enter the coefficient.",
      solution: String.raw`$g(x)=\sum(n+1)x^n=\frac1{(1-x)^2}$ by {{ref:thm-neg}}, so $f(x)=\frac1{(1-x)^3}$ and $[x^{2015}]f=\binom{2017}{2}$.`
    },
    "p-hmmt17": {
      kind: "practice", slug: "2017-hmmt-february-combinatorics-2",
      answer: "2002", prompt: "Enter the number of ways.",
      solution: String.raw`The plus signs cut the fifteen $1$'s into $k$ numbers $11\ldots1$. Their sum has units digit $k$ (mod $10$), and it is divisible by $3$ because its digit sum is $15$. So it is a multiple of $30$ exactly when $10\mid k$, that is $k=10$. The ways to cut $15$ into $10$ positive lengths are $[x^{15}]\bigl(\frac{x}{1-x}\bigr)^{10}=[x^5](1-x)^{-10}=\binom{14}9=2002$.`
    },
    "p-duke14": {
      kind: "practice", slug: "2014-duke-math-meet-individual-4",
      answer: "25", prompt: "Enter $n$.",
      solution: String.raw`$s(n)=[x^n]\bigl(\frac x{1-x}\bigr)^4=[x^{n-4}](1-x)^{-4}=\binom{n-1}3$. Since $\binom{23}3=1771$ and $\binom{24}3=2024$, the smallest $n$ is $25$.`
    },
    "c-fib": {
      kind: "checkpoint",
      q: String.raw`What is $[x^5]\dfrac{1}{1-x-x^2}$?`,
      answer: "8",
      solution: String.raw`The coefficients satisfy $a_0=a_1=1$, $a_n=a_{n-1}+a_{n-2}$: $1,1,2,3,5,8$. So $8$, the number of tilings of a $1\times5$ board by squares and dominoes.`
    },
    "ex-pf": {
      kind: "example",
      title: "A closed form by partial fractions",
      problem: String.raw`A $1\times n$ board is tiled by squares, each red or blue, and dominoes, each in one of three colors. Find the number $t_n$ of tilings in closed form.`,
      solution: String.raw`__The recurrence.__ The last tile is a square ($2$ colors) or a domino ($3$ colors) ({{ref:fig:last-tile}}), so $t_n=2t_{n-1}+3t_{n-2}$ for $n\ge2$, with $t_0=1$, $t_1=2$.

__The generating function.__ By {{ref:thm-rational}}, $(1-2x-3x^2)T(x)=t_0+(t_1-2t_0)x=1$, so
$$T(x)=\frac1{1-2x-3x^2}=\frac{1}{(1-3x)(1+x)}.$$

__Partial fractions.__ $\frac1{(1-3x)(1+x)}=\frac{3/4}{1-3x}+\frac{1/4}{1+x}$ (check at $x=0$: $\frac34+\frac14=1$). Each term is a geometric series, so
$$t_n=\frac34\cdot3^n+\frac14(-1)^n=\frac{3^{n+1}+(-1)^n}{4}.$$
Check: $t_0=1$, $t_1=2$, $t_2=7$ ($4$ square pairs and $3$ dominoes). The roots $3$ and $-1$ are the roots of the characteristic equation $t^2=2t+3$ of Chapter A2.10.

{{fig:last-tile}}`
    },
    "ex-hh": {
      kind: "example",
      title: "A generating function from a state graph",
      problem: String.raw`Find the generating function of the number of strings of $H$ and $T$ of length $n$ with no two consecutive $H$'s.`,
      solution: String.raw`__States.__ As in Section C2.6.3, the state is whether the string ends in $H$. Let $A(x)$ count the strings ending in $T$, together with the empty string, and $B(x)$ those ending in $H$. A $T$ may follow anything; an $H$ may follow only a string in $A$. So
$$A=1+x(A+B),\qquad B=xA.$$

__Solve.__ Substituting, $A=1+xA+x^2A$, so $A=\frac1{1-x-x^2}$ and $B=\frac{x}{1-x-x^2}$. The answer is
$$A+B=\frac{1+x}{1-x-x^2},$$
whose coefficients $1,2,3,5,8,\dots$ are the Fibonacci numbers shifted by two places.`
    },
    "c-cat": {
      kind: "checkpoint",
      q: String.raw`Write $C(x)=1+c_1x+c_2x^2+c_3x^3+\cdots$ and use $C=1+xC^2$ to find $c_3$.`,
      answer: "5",
      solution: String.raw`Comparing coefficients: $c_1=[x^0]C^2=1$; $c_2=[x^1]C^2=2c_1=2$; $c_3=[x^2]C^2=2c_2+c_1^2=4+1=5$.`
    },
    "p-lehigh05": {
      kind: "practice", slug: "2005-lehigh-math-contest-27",
      answer: "5/19", prompt: "Enter the fraction.",
      solution: String.raw`The numerators are the Fibonacci numbers $F_1=F_2=1$, $F_n=F_{n-1}+F_{n-2}$, whose generating function is $\sum_{n\ge1}F_nx^n=\frac{x}{1-x-x^2}$ (initial terms $0,1$). The terms are positive and grow more slowly than $2^n$, so the series converges at $x=\frac15$, and $S=\frac{1/5}{1-1/5-1/25}=\frac{1/5}{19/25}=\frac5{19}$.`
    },
    "p-bmt23": {
      kind: "practice", slug: "2023-bmt-algebra-6",
      answer: "80", prompt: "Enter $x$.",
      solution: String.raw`Write $t$ for the variable to keep it apart from the given $x$. By {{ref:thm-rational}}, $\sum a_nt^n=\frac{t}{1-t-xt^2}$ (initial terms $0,1$). At $t=\frac1{10}$ the sum is $1$: $\frac1{10}=1-\frac1{10}-\frac{x}{100}$, so $x=80$. Then $a_n=\frac{r^n-s^n}{r-s}$ with $r,s=\frac{1\pm\sqrt{321}}2$, both of size less than $10$, so the series does converge.`
    },
    "p-smt12": {
      kind: "practice", slug: "2012-smt-general-9",
      answer: "277", prompt: "Enter the number of sequences.",
      solution: String.raw`The sequences summing to $n$ satisfy $a_n=a_{n-1}+a_{n-3}$ (by the last term), with $a_0=a_1=a_2=1$; the generating function is $\frac1{1-x-x^3}$. The values for $n=0,\dots,16$ are $1,1,1,2,3,4,6,9,13,19,28,41,60,88,129,189,277$.`
    },
    "p-tile": {
      kind: "practice",
      problem: String.raw`Using the closed form of {{ref:ex-pf}}, how many tilings has a $1\times6$ board?`,
      answer: "547", prompt: "Enter the number of tilings.",
      solution: String.raw`$t_6=\frac{3^7+1}{4}=\frac{2{,}188}{4}=547$. By the recurrence: $1,2,7,20,61,182,547$.`
    },
    "c-p7": {
      kind: "checkpoint",
      q: String.raw`List the partitions of $7$ and count them.`,
      answer: "15",
      solution: String.raw`By largest part: $7$; $6+1$; $5+2$, $5+1+1$; $4+3$, $4+2+1$, $4+1+1+1$; $3+3+1$, $3+2+2$, $3+2+1+1$, $3+1+1+1+1$; $2+2+2+1$, $2+2+1+1+1$, $2+1+1+1+1+1$; $1+\dots+1$. That is $15$.`
    },
    "ex-aime21": {
      kind: "example", slug: "2021-aime-i-4",
      title: "Three different parts",
      solution: String.raw`__Gaps.__ Write the piles as $a<b<c$ with $b=a+p$ and $c=b+q$, where $a,p,q\ge1$. Then $a+b+c=3a+2p+q=66$. So we need $[x^{66}]$ of $\frac{x^3}{1-x^3}\cdot\frac{x^2}{1-x^2}\cdot\frac{x}{1-x}$, that is, the number of $(a',p',q')\ge0$ with $3a'+2p'+q'=60$.

__Extract.__ For each $a'=0,\dots,20$, the pairs with $2p'+q'=60-3a'$ number $\lfloor(60-3a')/2\rfloor+1$. These are $31,29,28,26,25,\dots$: for even $a'=2i$ it is $31-3i$, and for odd $a'=2i+1$ it is $29-3i$. Summing, $\sum_{i=0}^{10}(31-3i)+\sum_{i=0}^{9}(29-3i)=176+155=331$.

The factor for $a$ is $\frac1{1-x^3}$ because increasing the smallest pile by one adds a coin to all three piles: the staircase shift in action.`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-a-combinatorics-5",
      title: "Different amounts and conjugation",
      solution: String.raw`__Order first.__ The five amounts are different, so the people can be listed by amount in $5!=120$ ways, and it remains to count the sets of five different nonnegative amounts adding to $18$.

__Subtract the staircase.__ If $b_1>b_2>\cdots>b_5\ge0$, then $b_i-(5-i)$ is weakly decreasing and nonnegative, adding to $18-(4+3+2+1+0)=8$. Conversely, adding the staircase back gives different amounts. So we need the partitions of $8$ into at most $5$ parts.

__Conjugate.__ By {{ref:thm-conj}} these are the partitions of $8$ with every part at most $5$: all $22$ partitions of $8$ except $8$, $7+1$, $6+2$, $6+1+1$, that is $18$. The answer is $120\cdot18=2{,}160$.`
    },
    "c-euler": {
      kind: "checkpoint",
      q: String.raw`How many partitions of $6$ have only odd parts? List the partitions of $6$ into different parts to check {{ref:thm-euler}}.`,
      answer: "4",
      solution: String.raw`Odd parts: $5+1$, $3+3$, $3+1+1+1$, $1+1+1+1+1+1$. Different parts: $6$, $5+1$, $4+2$, $3+2+1$. Four each.`
    },
    "p-lehigh26": {
      kind: "practice", slug: "2026-lehigh-math-contest-14",
      answer: "784", prompt: "Enter the number of triples.",
      solution: String.raw`As in {{ref:ex-aime21}}, $c=u$, $b=u+p$, $a=b+q$ with $u,p,q\ge1$ give $3u+2p+q=100$, that is $3u'+2p'+q'=94$ in nonnegative integers. For $u'=0,\dots,31$ there are $\lfloor(94-3u')/2\rfloor+1$ pairs: $48,46,45,43,\dots$. For even $u'=2i$ it is $48-3i$ ($i\le15$) and for odd $u'=2i+1$ it is $46-3i$ ($i\le15$): $408+376=784$.`
    },
    "p-smt25": {
      kind: "practice", slug: "2025-smt-algebra-2",
      answer: "144", prompt: "Enter the product.",
      solution: String.raw`The champion drinks half of $32$, that is $16$, and the other five drink different positive amounts adding to $16$. Subtract the staircase $1,2,3,4,5$ from them in increasing order: what is left is a weakly increasing list of five nonnegative numbers adding to $16-15=1$, so it is $0,0,0,0,1$. The amounts are $1,2,3,4,6$, all different from $16$, and their product is $144$.`
    },
    "ch-amc12": {
      kind: "practice", slug: "2012-amc-12a-20",
      hints: [String.raw`Each term of the expanded product takes one part from every factor. Which choices give $x^{2012}$?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Choosing $x^{2^k}$ or $2^k$ from each factor, the power of $x$ is the sum of the chosen powers of $2$. Every number has one binary representation, so $x^{2012}$ arises once: the powers of $2$ left unchosen add up to $2047-2012=35=32+2+1$, that is $k=5,1,0$. The coefficient is $2^{5}\cdot2^1\cdot2^0=2^6$, (B).`
    },
    "p-change": {
      kind: "practice",
      problem: String.raw`In how many ways can $50$ cents be paid with pennies, nickels, dimes and quarters?`,
      answer: "49", prompt: "Enter the number of ways.",
      solution: String.raw`This is $[x^{50}]\frac{1}{(1-x)(1-x^5)(1-x^{10})(1-x^{25})}$. The pennies are determined by the rest, so count nickels, dimes and quarters worth at most $50$. With $q$ quarters, the nickels and dimes are worth at most $50-25q$ in multiples of $5$: with $m=10-5q$ nickel units, the pairs $(n,d)$ with $n+2d\le m$ number $\sum_{d\le m/2}(m-2d+1)$: $36$ for $m=10$, $12$ for $m=5$, $1$ for $m=0$. Total $49$.`
    },
    "c-biv": {
      kind: "checkpoint",
      q: String.raw`What is the coefficient of $x^{15}y^3$ in $\prod_{k=1}^{9}(1+yx^k)$?`,
      answer: "8",
      solution: String.raw`It counts the $3$-element subsets of $\{1,\dots,9\}$ with sum $15$: $\{1,5,9\},\{1,6,8\},\{2,4,9\},\{2,5,8\},\{2,6,7\},\{3,4,8\},\{3,5,7\},\{4,5,6\}$. There are $8$ (the lines of the $3\times3$ magic square).`
    },
    "ex-umd09": {
      kind: "example", slug: "2009-umd-hsmc-part-i-17",
      title: "One coefficient of a product",
      solution: String.raw`__Find $b$ without expanding.__ Write $n=100$ and $j=n-k$. By {{ref:thm-conv}},
$$b=[x^2](1+x)^k(1-x)^{j}=\binom k2-kj+\binom j2.$$
Since $\binom k2+\binom j2=\frac{k^2+j^2-(k+j)}2$, this is
$$b=\frac{(k-j)^2-(k+j)}{2}=\frac{(2k-100)^2-100}{2}.$$

__Count.__ $b>0$ exactly when $|2k-100|>10$, that is $|k-50|>5$: $k\le44$ or $k\ge56$. For $1\le k\le100$ that is $44+45=89$ times, (D).`
    },
    "p-coef": {
      kind: "practice",
      problem: String.raw`What is the coefficient of $x^4$ in $(1+x)^{10}(1-x)^{10}$?`,
      answer: "45", prompt: "Enter the coefficient.",
      solution: String.raw`$(1+x)^{10}(1-x)^{10}=(1-x^2)^{10}$, whose coefficient of $x^4$ is $\binom{10}{2}=45$. (By {{ref:thm-conv}} directly it is $\sum_k(-1)^k\binom{10}{4-k}\binom{10}{k}$, five terms with signs.)`
    },
    "p-alt": {
      kind: "practice",
      problem: String.raw`Compute $\binom{12}0-\binom{12}1+\binom{12}2-\binom{12}3+\binom{12}4-\binom{12}5$.`,
      answer: "-462", prompt: "Enter the value.",
      solution: String.raw`By the alternating partial sum formula with $n=12$, $r=5$: $(-1)^5\binom{11}5=-462$. Check: $1-12+66-220+495-792=-462$.`
    },
    "p-gmy21": {
      kind: "practice", slug: "2021-girls-in-math-at-yale-individual-9",
      answer: "45", prompt: "Enter the number of pronunciations.",
      solution: String.raw`The vowels are the $A$ (second letter), $E$ (fourth), $A$ (sixth) and $O$ (tenth). Every piece needs a vowel, so between two consecutive vowels there is at most one cut, and it can be in any of the gaps between them; before the first vowel and after the last there is none. The choices are independent: $1+2$ between the first two vowels, $1+2$ between the next two, and $1+4$ between the last two. By {{ref:thm-encode}} (each cut marked by $x$, then $x=1$), the total is $3\cdot3\cdot5=45$.`
    },
    "p-smt11": {
      kind: "practice", slug: "2011-smt-advanced-6",
      answer: "(1+(1/3)^50)/2", prompt: "Enter the probability.",
      solution: String.raw`Mark heads with $x$: $F(x)=\bigl(\frac13+\frac23x\bigr)^{50}$, where $[x^j]F$ is the probability of $j$ heads. By {{ref:thm-eval}} the probability of an even number is $\frac{F(1)+F(-1)}2=\frac{1+(-1/3)^{50}}2=\frac{1+(1/3)^{50}}{2}$.`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10a-19",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write row $r$ as the coefficients of a polynomial. Summing neighbors, with the end numbers kept, is multiplying by $1+x$, so row $r$ is $(-1+3x+x^2)(1+x)^{r-1}$. Its sum, the value at $x=1$, is $3\cdot2^{r-1}=12{,}288$, so $r-1=12$. The third number is
$$\begin{aligned}&[x^2](-1+3x+x^2)(1+x)^{12}\\&\quad=-\binom{12}2+3\binom{12}1+1\\&\quad=-66+36+1=-29,\end{aligned}$$
(A).`
    },
    "p-pf": {
      kind: "practice",
      problem: String.raw`A sequence has $a_0=0$, $a_1=1$ and $a_n=5a_{n-1}-6a_{n-2}$ for $n\ge2$. Find $a_n$ in closed form by partial fractions, and give $a_6$.`,
      answer: "665", prompt: "Enter $a_6$.",
      solution: String.raw`By {{ref:thm-rational}}, $(1-5x+6x^2)A(x)=a_0+(a_1-5a_0)x=x$, so $A(x)=\frac{x}{(1-2x)(1-3x)}=\frac{1}{1-3x}-\frac{1}{1-2x}$. Hence $a_n=3^n-2^n$ and $a_6=729-64=665$.`
    },
    "p-distinct": {
      kind: "practice",
      problem: String.raw`How many partitions of $10$ have all parts different?`,
      answer: "10", prompt: "Enter the number.",
      solution: String.raw`By the number of parts: one part, $10$; two parts, $9+1,8+2,7+3,6+4$; three parts, $7+2+1,6+3+1,5+4+1,5+3+2$; four parts, $4+3+2+1$. That is $1+4+4+1=10$. By {{ref:thm-euler}}, $10$ is also the number of partitions of $10$ into odd parts.`
    },
    "p-three": {
      kind: "practice",
      problem: String.raw`How many partitions of $20$ have at most $3$ parts?`,
      answer: "44", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-conj}} this is $[x^{20}]\frac1{(1-x)(1-x^2)(1-x^3)}$, the ways to write $20=a+2b+3c$. For $c=0,\dots,6$ the pairs $(a,b)$ number $\lfloor(20-3c)/2\rfloor+1$: $11,9,8,6,5,3,2$. Total $44$.`
    },
    "ex-pumac08b": {
      kind: "example", slug: "2008-pumac-division-a-combinatorics-4",
      title: "An alternating sum as a polynomial",
      solution: String.raw`__The sum in closed form.__ For a nonnegative integer $x$, the alternating partial sum formula with $n=x$, $r=2008$ gives
$$\sum_{k=0}^{2008}(-1)^k\binom xk=\binom{x-1}{2008},$$
since $(-1)^{2008}=1$. Both sides are polynomials in $x$ of degree $2008$ (with $\binom xk=\frac{x(x-1)\cdots(x-k+1)}{k!}$), and they agree at infinitely many integers $x\ge2009$, so they are the same polynomial.

__The roots.__ $\binom{x-1}{2008}=\frac{(x-1)(x-2)\cdots(x-2008)}{2008!}$ vanishes exactly at $x=1,2,\dots,2008$. Their sum is $\frac{2008\cdot2009}{2}=2{,}017{,}036$.`
    },
    "p-sumsq": {
      kind: "practice",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^{10}\binom{10}{k}^2$.`,
      answer: "184756", prompt: "Enter the value.",
      solution: String.raw`By {{ref:thm-vdm}}, $\binom{20}{10}=184{,}756$.`
    },
    "p-bmt18": {
      kind: "practice", slug: "2018-bmt-discrete-math-6",
      answer: "3", prompt: "Enter the value.",
      solution: String.raw`Group the terms by $n=i+j$. For fixed $n$, $\sum_i\binom ni=2^n$, so the sum is $\sum_n\frac{2^n}{3^n}=\frac1{1-2/3}=3$; all terms are positive, so regrouping is allowed. In the language of two variables: $\sum\binom{i+j}{i}x^iy^j=\frac1{1-x-y}$, evaluated at $x=y=\frac13$.`
    },
    "r-smt14": {
      kind: "practice", slug: "2014-smt-general-21",
      answer: "53/128", prompt: "Enter the probability.",
      solution: String.raw`The total is the sum of four numbers each uniform on $\{1,2,3,4\}$, with generating function $\frac1{256}(x+x^2+x^3+x^4)^4$. Its coefficients are symmetric about $10$ (replace each $k$ by $5-k$), so $P(\text{total}>10)=\frac12\bigl(1-P(10)\bigr)$. $P(10)=\frac1{256}[x^6]\Bigl(\frac{1-x^4}{1-x}\Bigr)^4=\frac{\binom93-4\binom53}{256}=\frac{44}{256}$. So the answer is $\frac{212}{512}=\frac{53}{128}$.`
    },
    "r-dice3": {
      kind: "practice",
      problem: String.raw`Three standard dice are rolled. In how many of the $216$ outcomes is the total $10$?`,
      answer: "27", prompt: "Enter the number of outcomes.",
      solution: String.raw`$[x^{10}]x^3(1-x^6)^3(1-x)^{-3}=[x^7](1-3x^6)(1-x)^{-3}=\binom92-3\binom32=36-9=27$.`
    },
    "r-p12": {
      kind: "practice",
      problem: String.raw`Compute $p(12)$, the number of partitions of $12$, by counting the partitions with each largest part.`,
      answer: "77", prompt: "Enter $p(12)$.",
      solution: String.raw`Let $p(n,k)$ be the partitions of $n$ with parts at most $k$; then $p(n,k)=p(n,k-1)+p(n-k,k)$ (either no part equals $k$, or remove one part $k$). The partitions of $12$ with largest part exactly $k$ number $p(12-k,k)$: for $k=1,\dots,12$ these are $1,6,12,15,13,11,7,5,3,2,1,1$. Their sum is $77$.`
    },
    "r-odd8": {
      kind: "practice",
      problem: String.raw`How many partitions of $8$ have only odd parts?`,
      answer: "6", prompt: "Enter the number.",
      solution: String.raw`By {{ref:thm-euler}} they are as many as the partitions of $8$ into different parts: $8$, $7+1$, $6+2$, $5+3$, $5+2+1$, $4+3+1$. That is $6$. Directly: $7+1$, $5+3$, $5+1+1+1$, $3+3+1+1$, $3+1+\dots+1$, $1+\dots+1$.`
    },
    "r-fib": {
      kind: "practice",
      problem: String.raw`With $F_1=F_2=1$ and $F_{n}=F_{n-1}+F_{n-2}$, compute $\sum_{n\ge0}\dfrac{F_{n+1}}{2^n}=1+\frac12+\frac24+\frac38+\frac5{16}+\cdots$.`,
      answer: "4", prompt: "Enter the sum.",
      solution: String.raw`$\sum_{n\ge0}F_{n+1}x^n=\frac1{1-x-x^2}$ (initial terms $1,1$). By induction $F_{n+1}\le(5/3)^n$ (since $(5/3)^{n}+(5/3)^{n-1}=\frac83(5/3)^{n-1}\le(5/3)^{n+1}$), so the terms are at most $(5/6)^n$ and the series converges, and at $x=\frac12$ the sum is $\dfrac{1}{1-\frac12-\frac14}=4$.`
    },
    "r-vdm": {
      kind: "practice",
      problem: String.raw`Compute $\displaystyle\sum_{k=0}^{6}\binom6k\binom8k$.`,
      answer: "3003", prompt: "Enter the value.",
      solution: String.raw`Write $\binom8k=\binom8{8-k}$. By Vandermonde's identity (C2.3.3) with $m=6$, $n=8$, $r=8$: $\sum_k\binom6k\binom8{8-k}=\binom{14}8=3{,}003$.`
    },
    "r-pumacb08": {
      kind: "practice", slug: "2008-pumac-division-b-combinatorics-7",
      answer: "1200", prompt: "Enter the number of ways.",
      solution: String.raw`As in {{ref:ex-pumac08}}: order the five people by amount ($120$ ways), subtract the staircase $4,3,2,1,0$ to get a partition of $16-10=6$ into at most $5$ parts, that is, with parts at most $5$: all $11$ partitions of $6$ except $6$ itself, $10$. The answer is $1{,}200$.`
    },
    "r-change": {
      kind: "practice",
      problem: String.raw`In how many ways can $30$ cents be paid with coins worth $1$, $2$, $5$ and $10$ cents?`,
      answer: "98", prompt: "Enter the number of ways.",
      solution: String.raw`With $c_m=[x^m]\frac1{(1-x)(1-x^2)}=\lfloor m/2\rfloor+1$, the count is $\sum c_{30-5f-10t}$ over the fives $f$ and tens $t$ with $5f+10t\le30$. The remainders $30-5f-10t$ and how often they occur: $30$ once, $25$ once, $20$ twice, $15$ twice, $10$ three times, $5$ three times, $0$ four times. So $16+13+2\cdot11+2\cdot8+3\cdot6+3\cdot3+4\cdot1=98$.`
    },
    "r-smt22": {
      kind: "practice", slug: "2022-smt-general-7",
      answer: "52", prompt: "Enter the number of sequences.",
      solution: String.raw`By the last shot, $a_n=a_{n-2}+a_{n-3}+a_{n-4}$ with $a_0=1$ and $a_j=0$ for $j<0$; the generating function is $\frac1{1-x^2-x^3-x^4}$. From $a_0,\dots,a_3=1,0,1,1$: $2,2,4,5,8,11,17,24,36,52$ for $n=4,\dots,13$. The answer is $52$.`
    },
    "r-hockey": {
      kind: "practice",
      problem: String.raw`Compute $\displaystyle\sum_{j=0}^{10}\binom{j+3}{3}$ by generating functions.`,
      answer: "1001", prompt: "Enter the value.",
      solution: String.raw`$\binom{j+3}3=[x^j](1-x)^{-4}$, and multiplying by $\frac1{1-x}=1+x+x^2+\cdots$ adds up the coefficients so far: the sum is $[x^{10}](1-x)^{-5}=\binom{14}4=1{,}001$.`
    },
    "r-binary": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\prod_{k\ge0}(1+x^{2^k})=\frac1{1-x}$, and deduce that every positive integer is a sum of different powers of $2$ in exactly one way.`,
      solution: String.raw`For each $m$, $(1-x)\prod_{k=0}^{m}(1+x^{2^k})=1-x^{2^{m+1}}$, by induction: multiplying $1-x^{2^{m}}$ by $1+x^{2^m}$ gives $1-x^{2^{m+1}}$. So $\prod_{k=0}^{m}(1+x^{2^k})$ agrees with $\frac{1}{1-x}=1+x+x^2+\cdots$ in every coefficient below $2^{m+1}$; the factors with $k>m$ do not change those coefficients. Hence the infinite product is $\frac1{1-x}$, and every coefficient is $1$. By {{ref:thm-part}}, $[x^n]\prod(1+x^{2^k})$ counts the ways to write $n$ as a sum of different powers of $2$, so there is exactly one. $\square$`
    },
    "r-glaisher": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that for every $n$ the partitions of $n$ with no part divisible by $3$ are as many as the partitions of $n$ in which no part appears three or more times.`,
      solution: String.raw`By {{ref:thm-part}} the second family has generating function $\prod_{k\ge1}(1+x^k+x^{2k})=\prod_{k\ge1}\frac{1-x^{3k}}{1-x^k}$. The numerators cancel the denominators with exponents divisible by $3$, each exactly once, leaving $\prod_{3\nmid k}\frac1{1-x^k}$, the generating function of the first family. As in the proof of {{ref:thm-euler}}, for the coefficient of $x^n$ only the finitely many factors with exponent at most $3n$ matter, so the cancellation is exact. $\square$`
    },
    "ch-bmt24": {
      kind: "practice", slug: "2024-bmt-discrete-math-5",
      hints: [String.raw`Which polynomial records the faces of a die, and what must the product be for a pair? How does $1+x+\cdots+x^8$ factor?`],
      answer: "5/81", prompt: "Enter the probability.",
      solution: String.raw`__Factor.__ $1+x+\cdots+x^8=\frac{1-x^9}{1-x}=(1+x+x^2)(1+x^3+x^6)$, and both factors are irreducible over the integers. So Justin's dice $d_1,d_2$ satisfy $d_1d_2=x^2(1+x+x^2)^2(1+x^3+x^6)^2$, and since integer polynomials factor uniquely, $d_1=x\,(1+x+x^2)^a(1+x^3+x^6)^b$ and $d_2$ the rest (each die needs one factor $x$, as $d(0)=0$). Each factor equals $3$ at $x=1$ and $d_1(1)=9$, so $a+b=2$.

__The dice.__ $a=b=1$ gives the standard dice, with no $13$. So one die is $x(1+x+x^2)^2=x+2x^2+3x^3+2x^4+x^5$, faces $1,2,2,3,3,3,4,4,5$, and the other is $x(1+x^3+x^6)^2=x+2x^4+3x^7+2x^{10}+x^{13}$, faces $1,4,4,7,7,7,10,10,13$.

__Equal results.__ Both show $1$ in $1\cdot1$ way and both show $4$ in $2\cdot2$ ways: $\frac{5}{81}$.`
    },
    "ch-aime16": {
      kind: "practice", slug: "2016-aime-ii-6",
      hints: [String.raw`What are the signs of the coefficients $a_i$?`],
      answer: "275", prompt: "Enter $m+n$.",
      solution: String.raw`In $P(-x)=1+\frac13x+\frac16x^2$ all coefficients are positive, and $Q(-x)=P(-x)P(-x^3)P(-x^5)P(-x^7)P(-x^9)$ because the exponents $1,3,5,7,9$ are odd. So the coefficients of $Q(-x)$ are positive; they are $(-1)^ia_i$, that is $|a_i|$. Hence $\sum|a_i|=Q(-1)=P(-1)^5=\bigl(\frac32\bigr)^5=\frac{243}{32}$, and $m+n=275$.`
    },
    "ch-pumac23": {
      kind: "practice", slug: "2023-pumac-division-a-combinatorics-4",
      hints: [String.raw`By how much does each term fall short of the Fibonacci rule, and how does an early shortfall affect the later terms?`],
      answer: "238", prompt: "Enter the number of sequences.",
      solution: String.raw`__The shortfalls.__ Let $d_i=a_{i-1}+a_{i-2}-a_i\ge0$ for $i\ge3$. By induction on $n$, $a_n=F_n-\sum_{i=3}^{n}d_iF_{n-i+1}$ (Fibonacci numbers $F_1=F_2=1$): each shortfall $d_i$ lowers $a_i$ by $d_i$ and is then carried forward by the Fibonacci rule. The sequences correspond to the choices of $d_3,d_4,\dots\ge0$.

__The conditions.__ $a_9=20$ means $\sum_{i=3}^{9}d_iF_{10-i}=34-20=14$, that is
$$13d_3+8d_4+5d_5+3d_6+2d_7+d_8+d_9=14.$$
Then $a_{10}=20$ fixes $d_{10}=a_9+a_8-20=a_8$, which is allowed exactly when $a_8\ge0$; and $a_8=21-\sum_{i=3}^{8}d_iF_{9-i}\ge21-14>0$, since $F_{9-i}\le F_{10-i}$.

__Count.__ The number of solutions is $[x^{14}]\dfrac{1}{(1-x)^2(1-x^2)(1-x^3)(1-x^5)(1-x^8)(1-x^{13})}$. Split off the three largest coins: $13d_3+8d_4+5d_5\le14$ takes the values $0$, $5$, $8$, $10$, and $13$ in two ways ($d_3=1$, or $d_4=d_5=1$), leaving $14$, $9$, $6$, $4$, $1$, $1$ for $3d_6+2d_7+d_8+d_9$. Let $g(m)=[x^m]\frac1{(1-x)^2(1-x^2)(1-x^3)}$. First $h(m)=[x^m]\frac{1}{(1-x)^2(1-x^2)}$ is $1,2,4,6,9,12,16,20,25,30,36,42,49,56,64$ for $m=0,\dots,14$, and $g(m)=h(m)+h(m-3)+h(m-6)+\cdots$, giving $g(1)=2$, $g(4)=11$, $g(6)=23$, $g(9)=53$, $g(14)=147$. The answer is $147+53+23+11+2\cdot2=238$.`
    },
    "ch-pumac20": {
      kind: "practice", slug: "2020-pumac-division-b-combinatorics-6",
      hints: [String.raw`Which polynomial has the number of ways to give exactly $i$ loaves as a coefficient? What does weighting by $2^{-i}$ do to it?`],
      answer: "1011", prompt: "Enter $a+b+c$.",
      solution: String.raw`__The loaves.__ Billy makes $125(1+2+3)=750$ loaves, and $P(i)=\frac{2^{-i}}{Z}$ for $0\le i\le750$, where $Z=\sum_{i=0}^{750}2^{-i}=\frac{2^{751}-1}{2^{750}}$.

__The ways.__ Giving exactly $i$ loaves to a set of customers, each receiving a full bundle, is choosing some of the $125$ customers of each type with total bundle size $i$. By {{ref:thm-encode}} the number of ways is $w_i=[x^i]G(x)$ with $G(x)=(1+x)^{125}(1+x^2)^{125}(1+x^3)^{125}$, a polynomial of degree $750$.

__The expectation.__
$$\begin{aligned}\sum_i P(i)w_i&=\frac1Z\sum_iw_i2^{-i}=\frac{G(1/2)}{Z}\\&=\frac{\bigl(\frac32\cdot\frac54\cdot\frac98\bigr)^{125}}{Z}\\&=\frac{135^{125}/2^{750}}{(2^{751}-1)/2^{750}}\\&=\frac{135^{125}}{2^{751}-1}.\end{aligned}$$
So $a+b+c=135+125+751=1{,}011$.`
    },
    "ch-lehigh17": {
      kind: "practice", slug: "2017-lehigh-math-contest-34",
      hints: [String.raw`Which polynomial has the number of ways as a coefficient? Can each of its factors be written as a quotient?`],
      answer: "118", prompt: "Enter the number of ways.",
      solution: String.raw`As in {{ref:ex-pumac11}}, the product $\prod_{k=0}^{7}(1+x^{2^k}+x^{2\cdot2^k}+x^{3\cdot2^k})$ telescopes to
$$\frac{(1-x^{256})(1-x^{512})}{(1-x)(1-x^2)}.$$
With $c_m=\lfloor m/2\rfloor+1$, the numerator $1-x^{256}-x^{512}+x^{768}$ gives $[x^{530}]=c_{530}-c_{274}-c_{18}=266-138-10=118$.`
    }
  },
  review: { title: "Review Problems", items: ["r-dice3", "r-odd8", "r-p12", "r-hockey", "r-vdm", "r-fib", "r-change", "r-smt22", "r-pumacb08", "r-smt14", "r-binary", "r-glaisher"] },
  challenge: { title: "Challenge Problems", items: ["ch-bmt24", "ch-amc12", "ch-aime16", "ch-pumac23", "ch-pumac20", "ch-lehigh17"] },
  marks: { hard: ["r-binary", "ch-pumac23", "ch-lehigh17"], veryHard: ["ch-pumac20"] }
};
