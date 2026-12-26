// New curriculum, Algebra III, Chapter A3.4: Advanced Inequalities and Constrained Optimization
// (algebra-3/A3.4). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.4.md.
// Every number is checked by tools/curriculum/verify/a3_04.py; figures by tools/curriculum/figures/a3_04.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.4"] = {
  title: "Advanced Inequalities and Constrained Optimization",
  opening: { body: String.raw`Three nonnegative numbers add to $6$, and their squares add to $14$. How large can their product be?

The triple $1,2,3$ satisfies both conditions and has product $6$. The AM–GM inequality says the product is at most $\left(\frac63\right)^3=8$, with equality only for $2,2,2$. But the squares of $2,2,2$ add to $12$, not $14$, so the bound $8$ is never reached. A correct inequality can still give the wrong answer, because its equality case is not allowed.

{{item:c-open}}

A natural way to improve $1,2,3$ is to move two of the entries while holding the third fixed.

{{item:c-open2}}

So no pair of entries can be moved on its own: a better triple must change all three at once. Chapter A3.2 recovered a triple from its sum, its sum of products and its product, as the roots of $X^3-6X^2+11X-r$. Here the question runs the other way: for which values of $r$ does this cubic have three nonnegative real roots? Section A3.4.4 answers it, and the largest product turns out to be $6+\frac{2\sqrt3}9$, at a triple with two equal entries.

Keep a second question in mind. Under the same two conditions, how large can $r(12-r)$ be? Its answer, $36$, is attained at $1,2,3$, where no two entries are equal. Many solutions of symmetric problems begin "suppose two of the variables are equal". This chapter asks when that step is justified.

The chapter builds on the classical inequalities of Algebra II (A2.11 and A2.12), on multiplicity (A3.3.2) and on reconstructing a triple (A3.2.1). Section A3.4.1 chooses a bound by its equality case. Section A3.4.2 builds supporting lines and uses them to prove the power-mean inequality. Section A3.4.3 compares weighted sums by summation by parts. Sections A3.4.4 and A3.4.5 find the exact range of a symmetric quantity and decide where an objective is largest on it. Section A3.4.6 optimizes over integers, and Section A3.4.7 (optional) proves Schur's inequality and tests the two-equal reduction.

### What you need

- The AM–GM inequality with its equality case (A2.11.1).
- The Cauchy–Schwarz inequality, weighted AM–GM and rearrangement (A2.12.1, A2.12.3, A2.12.4).
- A polynomial changes sign at a real root exactly when the multiplicity is odd (A3.3.2).
- Three numbers are determined, up to order, by their sum, sum of products in pairs and product (A3.2.1).` },
  sections: {
    "A3.4.1": { body: String.raw`### Equality first

Two numbers $x$ and $y$ are nonnegative with $x+y=10$. Guess that the largest product is $25$. The gap between the guess and the product is
$$25-x(10-x)=(x-5)^2.$$
A square is nonnegative, so the guess is a bound, and it is attained at $x=5$, so it is the maximum. Why should the gap be a square? Because the maximum is at an interior point, and a polynomial that stays on one side of zero near a root must have a root of even multiplicity there.

:::theorem contact | Contact at an interior maximum | contact principle
Let $g$ be a nonconstant polynomial, and suppose that on an interval $I$ it is largest at a point $a$ that is not an endpoint of $I$, with largest value $M$. Then $a$ is a root of even multiplicity of $M-g$. At an endpoint of $I$ this can fail: the root may be simple.
:::

__Proof.__ The polynomial $M-g$ is at least $0$ on $I$ and vanishes at $a$. If $a$ had odd multiplicity, $M-g$ would change sign at $a$ (A3.3.2), so it would be negative at points of $I$ just to one side of $a$. Both sides of $a$ contain points of $I$, because $a$ is not an endpoint. So the multiplicity is even. At an endpoint only one side is in $I$, so a sign change there does no harm. $\square$

The theorem turns into a method. If you do not know $M$, write the gap $M-g$ with an unknown double root $(x-a)^2$ and compare coefficients: for $x(10-x)$, the gap $M-10x+x^2$ is monic, so it must be $(x-a)^2$, which forces $2a=10$ and $M=a^2=25$. Then read the identity backwards: the factored gap is nonnegative on $I$ and vanishes at a point of $I$. That second reading is the proof. The first was only a search.

{{item:c-cap}}

With the extra condition $x\le3$, the gap from $21$ is $(3-x)(7-x)$. It vanishes at $x=3$ with multiplicity one, which is allowed because $3$ is an endpoint. On the open condition $0<x<3$ the number $21$ is still the least upper bound, because the gap $(3-x)(7-x)$ can be made as small as we like, but it is no longer attained: there is no maximum.

{{item:e-hmmt03}}

### Choosing a bound by its equality case

When a solution combines several inequalities, each one has its own equality case, and the combined bound is attained only if all of them hold at the same point. So write down the equality conditions before carrying out the estimate. If they cannot hold together, the bound is not sharp, and one of the steps must be replaced.

{{item:e-mbmt}}

### Practice

{{item:p-own-cube}}

{{item:p-amc24}}

{{item:p-ahsme93}}

{{item:p-amc11}}

{{item:p-pumac09}}` },
    "A3.4.2": { body: String.raw`### A line that touches a cubic

Which line $y=mx+k$ touches the graph of $x^3$ at $x=a$, where $a>0$, and stays below it for $x\ge0$? The difference $x^3-mx-k$ must have a double root at $a$, so it is $(x-a)^2(x+b)$ for some $b$. Its $x^2$ coefficient is $0$, which forces $b=2a$. Multiplying out:

:::theorem support | The supporting line of a cube | tangent-line bound
For every real $a$,
$$x^3-3a^2x+2a^3=(x-a)^2(x+2a).$$
So $x^3\ge3a^2x-2a^3$ for all $x\ge-2a$, with equality only at $x=a$ (and at $x=-2a$).
:::

The proof is the multiplication; {{ref:fig:support}} shows the case $a=1$. The line can also be found by division: dividing $x^3$ by $(x-a)^2$ leaves the remainder $3a^2x-2a^3$, and that remainder is the only line with double contact at $a$.

{{fig:support}}

The value of a supporting line is that it is linear. If several variables satisfy a linear condition, the supporting lines can be added, and the variables disappear from the right side.

{{item:e-cube}}

{{item:c-sign}}

The same idea works when the constraint is on squares rather than on the variables: choose a supporting curve that is linear in the constrained quantity.

{{item:e-sq}}

### Weighted sums

When the constraint has weights, the supporting lines must have matching slopes. For $x+y=8$ and the target $x^3+4y^3$, a support for $x^3$ at $a$ has slope $3a^2$, and a support for $4y^3$ at $b$ has slope $12b^2$. The sum of the two lines depends only on $x+y$ exactly when the slopes agree, $a=2b$. Together with $a+b=8$ this picks the contact points. The weighted AM–GM inequality (A2.12.3) works the same way: its equality case says that the weighted terms are equal, and the weights are chosen to make that possible.

{{item:e-chmmc10}}

### The power-mean inequality

For nonnegative numbers $x_1,\dots,x_n$, positive weights $w_i$ with $w_1+\dots+w_n=1$ and $p>0$, the __power mean__ of order $p$ is
$$M_p=\left(w_1x_1^p+\dots+w_nx_n^p\right)^{1/p}.$$
Algebra II compared $M_p$ with $M_{2p}$ (A2.12.3). Repeating that comparison goes from $1$ to $2$ to $4$, but never reaches $3$. A supporting line does every pair of orders at once.

:::theorem bernoulli | A supporting line for a power | Bernoulli's inequality
Let $r>1$ be rational. Then $t^r\ge1+r(t-1)$ for every $t\ge0$, with equality only at $t=1$.
:::

__Proof.__ Write $r=\frac mn$ with $m>n\ge1$. The AM–GM inequality for the $m$ numbers made of $n$ copies of $t^r$ and $m-n$ copies of $1$ gives
$$\frac{n\,t^r+(m-n)}m\ge\left(t^{rn}\right)^{1/m}=t.$$
Multiplying by $\frac mn=r$ gives $t^r+r-1\ge rt$, which is the claim. Equality in AM–GM needs all $m$ numbers equal, so $t^r=1$ and $t=1$. $\square$

:::theorem means | Power means | the power-mean inequality
If $0<p<q$ with $\frac qp$ rational, then $M_p\le M_q$, with equality exactly when all the $x_i$ are equal.
:::

__Proof.__ If every $x_i$ is $0$, both means are $0$. Otherwise $M_p>0$; put $t_i=\left(\frac{x_i}{M_p}\right)^p$ and $r=\frac qp>1$. The weighted average of the $t_i$ is $\frac{M_p^p}{M_p^p}=1$. By {{ref:bernoulli}}, $t_i^r\ge1+r(t_i-1)$; multiplying by $w_i$ and adding,
$$\sum w_it_i^r\ge1+r(1-1)=1.$$
The left side is $\frac{\sum w_ix_i^q}{M_p^q}=\left(\frac{M_q}{M_p}\right)^q$, so $M_q\ge M_p$. Equality needs every $t_i=1$, that is, every $x_i=M_p$. $\square$

The theorem also holds when $\frac qp$ is irrational, by approximating with rational orders, but contest problems use rational orders, and nothing later in the book needs more.

### Practice

{{item:p-utah14}}

{{item:p-own-mix}}

{{item:p-own-mean}}` },
    "A3.4.3": { body: String.raw`### Comparing two lists against the same weights

The rearrangement inequality (A2.12.4) compares two orders of one list. Here is a comparison it cannot make. The lists $(5,2,2)$ and $(4,3,2)$ have the same total. Against weights $w_1\ge w_2\ge w_3$, which earns more? The difference is
$$(5-4)w_1+(2-3)w_2+(2-2)w_3=w_1-w_2\ge0.$$
The first list moved one unit from the second place to the first, where the weight is at least as large. To see this in general, keep a running balance.

:::theorem parts | Summation by parts | = Abel summation
For numbers $w_i$, $a_i$, $b_i$ ($1\le i\le n$), let $D_0=0$ and $D_j=\sum_{i=1}^j(a_i-b_i)$. Then
$$\begin{aligned}\sum_{i=1}^nw_i(a_i-b_i)&=w_nD_n\\&\quad+\sum_{i=1}^{n-1}(w_i-w_{i+1})D_i.\end{aligned}$$
Consequently, if $w_1\ge w_2\ge\dots\ge w_n$, the totals are equal ($D_n=0$) and every running balance $D_1,\dots,D_{n-1}$ is at least $0$, then $\sum w_ia_i\ge\sum w_ib_i$. Equality holds exactly when $D_i=0$ at every $i$ with $w_i>w_{i+1}$.
:::

__Proof.__ Replace $a_i-b_i$ by $D_i-D_{i-1}$:
$$\sum_{i=1}^nw_i(D_i-D_{i-1})=\sum_{i=1}^nw_iD_i-\sum_{i=1}^{n-1}w_{i+1}D_i,$$
using $D_0=0$ in the second sum. Collecting the coefficient of each $D_i$ gives the identity. Under the hypotheses, $w_nD_n=0$ and each $(w_i-w_{i+1})D_i$ is a product of two nonnegative numbers; the sum is $0$ exactly when each such product is $0$. $\square$

Two classical inequalities follow at once. If $a$ lists numbers in decreasing order and $b$ is any rearrangement of them, the first $j$ entries of $a$ are the $j$ largest, so every $D_j\ge0$: that is the rearrangement inequality. If $b$ is the constant list of the mean of $a$, then $D_j\ge0$ says that the average of the first $j$ entries is at least the overall average, which holds for a decreasing list; the result $\sum w_ia_i\ge\frac1n\sum a_i\sum w_i$ is __Chebyshev's inequality__ for two lists ordered the same way.

{{item:c-dot}}

The condition on the running balances is also necessary. If some $D_k<0$, give the first $k$ places weight $1$ and the others weight $0$: the difference of the weighted sums is $D_k<0$. So a list beats another against every decreasing set of weights exactly when all its running balances are nonnegative.

### Ordering as a tool

Often the useful step is only to sort the unknowns. Once $x_1\le x_2\le\dots\le x_n$, each $x_k$ is at least the average of $x_1,\dots,x_k$ and at most the average of $x_k,\dots,x_n$, and these averages are often controlled by the constraints.

{{item:e-aime22}}

### Practice

{{item:p-own-order}}

{{item:p-hmmt00}}

{{item:p-umd06}}

{{item:p-ahsme72}}` },
    "A3.4.4": { body: String.raw`### Three numbers with a given sum and sum of products

Return to the opening. Nonnegative numbers with sum $s$ and sum of products $P$ are the roots of
$$X^3-sX^2+PX-r,$$
where $r$ is their product (A3.2.1). Changing $r$ moves the graph of this cubic up and down without changing its shape. For which $r$ does it cross the axis three times, counting a touch as two? First remove the $X^2$ term. Put $X=z+\frac s3$; expanding,
$$\begin{gathered}X^3-sX^2+PX-r=z^3+pz+q,\\ p=P-\frac{s^2}3,\qquad q=\frac{sP}3-\frac{2s^3}{27}-r.\end{gathered}$$
So $p$ does not depend on $r$, and $q$ falls by exactly as much as $r$ rises.

:::theorem disc | The discriminant of a cubic | ; discriminant
Let $z^3+pz+q$ have real coefficients and roots $z_1$, $z_2$, $z_3$. Then
$$\begin{aligned}\Delta&=\left[(z_1-z_2)(z_2-z_3)(z_3-z_1)\right]^2\\&=-4p^3-27q^2,\end{aligned}$$
and all three roots are real exactly when $\Delta\ge0$.
:::

__Proof.__ __The formula.__ The roots add to $0$, so write them $u$, $v$, $-u-v$. Then $p=uv-(u+v)^2=-(u^2+uv+v^2)$ and $q=uv(u+v)$, while the three differences are $u-v$, $u+2v$ and $-(2u+v)$. Multiplying out,
$$\begin{aligned}&(u-v)^2(2u+v)^2(u+2v)^2\\&\quad=4\left(u^2+uv+v^2\right)^3-27u^2v^2(u+v)^2,\end{aligned}$$
which is $-4p^3-27q^2$.

__The sign.__ If the roots are real, $\Delta$ is the square of a real number, so $\Delta\ge0$. Otherwise there is a nonreal root $z_1=\alpha+\beta i$ with $\beta\ne0$, and its conjugate is also a root (A2.20.1), say $z_2=\alpha-\beta i$; the third root $z_3$ is then real, since a real cubic has a real root. Now $(z_1-z_2)^2=(2\beta i)^2=-4\beta^2<0$ and $(z_2-z_3)(z_3-z_1)$ is the product of $z_3-z_2$ and its conjugate, up to sign, so its square is $\lvert z_3-z_2\rvert^4>0$. Hence $\Delta<0$. $\square$

With $p$ fixed and $p<0$, put $h=\sqrt{-p/3}$ and $m=\frac{sP}3-\frac{2s^3}{27}$, so that $q=m-r$ and $-4p^3=108h^6$. The condition $\Delta\ge0$ becomes $27(m-r)^2\le108h^6$, that is,
$$m-2h^3\le r\le m+2h^3.$$
At either end $\Delta=0$, so two roots are equal. If $p>0$ there are no real triples at all, and if $p=0$ the three numbers are all equal to $\frac s3$. {{ref:fig:band}} shows the opening's case, where the roots are the crossings of $y=z^3-z$ with the line $y=r-6$.

{{fig:band}}

:::theorem prodrange | The range of the product | ; product interval
Let $s\ge0$ and $P\ge0$ with $s^2\ge3P$. The products of the nonnegative triples with sum $s$ and sum of products $P$ are exactly the numbers $r\ge0$ in the interval $\left[m-2h^3,\;m+2h^3\right]$. At an end of this interval two of the numbers are equal; at $r=0$ one of them is $0$.
:::

__Proof.__ By {{ref:disc}}, the cubic has three real roots exactly for $r$ in the interval. A triple with product $r<0$ has a negative entry, so only $r\ge0$ can occur. Conversely, if $r\ge0$, then for every $X<0$ each of $X^3$, $-sX^2$, $PX$ and $-r$ is at most $0$ and the first is negative, so the cubic is negative there: none of its real roots is negative. So every $r\ge0$ in the interval is the product of a nonnegative triple with the given $s$ and $P$. The hypothesis $s^2\ge3P$ is $p\le0$. $\square$

{{item:e-stress}}

{{item:c-real}}

{{item:e-zero}}

### Practice

{{item:p-own-z}}

{{item:p-own-q}}

{{item:p-umd21}}` },
    "A3.4.5": { body: String.raw`### Where on the interval?

Section A3.4.4 turns a symmetric problem with fixed $s$ and $P$ into a problem about one number $r$ on a known interval. If the objective is a function $F(r)$ that only rises (or only falls) as $r$ grows, its extreme values are at the ends of the interval, where two entries are equal or one is $0$. That is the honest form of "suppose two of the variables are equal": the reduction is valid because $F$ is monotonic in $r$, and the ends of the interval are exactly where the cubic has a repeated root or a zero root.

To test monotonicity, factor a difference. For $r_2>r_1$, $F(r_2)-F(r_1)$ should have one sign on the whole interval.

{{item:e-turn}}

{{item:c-mono}}

### One parameter, then monotonicity

The same pattern appears whenever a symmetric quantity is reduced to one parameter: find the exact range of the parameter, then show that the objective moves in one direction across it. Only then is the endpoint the answer.

{{item:e-bmt23}}

### Practice

{{item:p-ahsme84}}

{{item:p-own-vary}}

{{item:p-chmmc26}}` },
    "A3.4.6": { body: String.raw`### Moving one unit at a time

Two whole numbers add to $8$. The pair $2,6$ has squares adding to $40$; moving one unit gives $3,5$ and $34$; one more gives $4,4$ and $32$. Each move from a larger entry to a smaller one lowered the sum of squares, until the entries were within one of each other. To see when this works for other costs, look at the cost of each additional unit.

{{item:c-unit}}

Let $f$ be a function on the integers and put $d_j=f(j+1)-f(j)$, the cost of raising an entry from $j$ to $j+1$. Say that $f$ has __increasing differences__ if $d_0<d_1<d_2<\cdots$. For $f(j)=j^2$, $d_j=2j+1$.

:::theorem balance | Balancing integer entries | ; discrete smoothing
Let $f$ have increasing differences. Among all lists of $m$ nonnegative integers with a fixed total $N$, the sum $f(n_1)+\dots+f(n_m)$ is least exactly for the lists whose entries differ pairwise by at most $1$. Writing $N=mk+e$ with $0\le e<m$, these are the lists with $e$ entries equal to $k+1$ and the rest equal to $k$.
:::

__Proof.__ __A supporting line.__ For every integer $n\ge0$, $f(n)\ge f(k)+(n-k)d_k$, with equality only for $n=k$ and $n=k+1$. Indeed, if $n>k$, then $f(n)-f(k)=d_k+\dots+d_{n-1}\ge(n-k)d_k$, with equality only if $n=k+1$; if $n<k$, then $f(k)-f(n)=d_n+\dots+d_{k-1}<(k-n)d_k$.

__Adding.__ Summing over the $m$ entries, $\sum f(n_i)\ge mf(k)+(N-mk)d_k=mf(k)+e\,d_k$, and the balanced lists attain this value. Equality needs every entry to be $k$ or $k+1$, and there is only one way to do that with total $N$, up to order. $\square$

This is the discrete form of the supporting lines of Section A3.4.2. The second approach, moving units, is often easier to apply. Moving one unit from an entry $b$ to an entry $a$ with $b\ge a+2$ changes the cost by $d_a-d_{b-1}<0$, so the cost falls until no such move is possible, that is, until the list is balanced. When some entries have caps, move units only where the caps allow; the process still stops, and a comparison of removals and additions shows that the final list is optimal.

{{item:e-cap}}

{{item:e-amc00}}

### Integers in a short range

When every entry lies in a small set, such as $\{-1,0,1,2\}$, only the number of entries of each kind matters. The constraints become linear equations in those numbers, and the objective is linear in them too.

{{item:e-ahsme99}}

### Practice

{{item:p-own-cap}}

{{item:p-pumac09b}}

{{item:p-smt18}}

{{item:p-amc05}}

{{item:p-hmmt12}}

{{item:p-smt23}}` },
    "A3.4.7": { body: String.raw`### An inequality with two equality cases

The AM–GM inequality is an equality only when all its terms are equal. Section A2.11.4 stated Schur's inequality, whose equality cases are three equal numbers and also two equal numbers with the third $0$, and observed that no sum of AM–GM steps can prove it. Ordering the variables does.

{{item:c-schur}}

:::theorem schur | Schur's inequality | Schur's inequality
Let $a,b,c\ge0$ and $t>0$. Then
$$\begin{aligned}&a^t(a-b)(a-c)+b^t(b-c)(b-a)\\&\quad+c^t(c-a)(c-b)\ge0.\end{aligned}$$
Equality holds exactly when $a=b=c$, or when two of the numbers are equal and the third is $0$.
:::

__Proof.__ The left side is symmetric, so assume $a\ge b\ge c$. The first two terms together are
$$(a-b)\left[a^t(a-c)-b^t(b-c)\right],$$
and $a^t\ge b^t\ge0$, $a-c\ge b-c\ge0$, so the bracket is at least $0$. The third term is $c^t(a-c)(b-c)\ge0$. So the sum is at least $0$. It is $0$ only if both parts are $0$: the first needs $a=b$ (the bracket is positive when $a>b$ and $a>c$), and then the third needs $c=0$ or $c=b$. $\square$

For $t=1$ it helps to write Schur's inequality in the quantities of Section A3.4.4. With $s=a+b+c$, $P=ab+bc+ca$ and $r=abc$, the left side is
$$s^3-4sP+9r\ge0.$$

{{item:e-schur3}}

### When symmetry breaks

A symmetric constraint with a weighted objective needs care: the constraint may force several variables to be equal, but the weights then decide which ones.

{{item:e-bmt24}}

### Practice

{{item:p-chmmc20}}

{{item:p-own-schur}}

{{item:p-sixabc}}` },
  },
  close: { body: String.raw`### What this chapter established

- __Equality first.__ At an interior extremum the gap between a polynomial and its extreme value has a root of even multiplicity ({{ref:contact}}); at an endpoint the root may be simple. A bound built from several inequalities is sharp only if their equality cases hold together.
- __Supporting lines.__ A line with double contact bounds a cubic on one side ({{ref:support}}); with matching slopes, supports add over a linear constraint. Bernoulli's inequality ({{ref:bernoulli}}) gives the power-mean inequality for all orders ({{ref:means}}).
- __Running balances.__ Summation by parts ({{ref:parts}}) compares two lists against decreasing weights through their running balances; it contains the rearrangement and Chebyshev inequalities.
- __The product interval.__ With sum and sum of products fixed, the products of real triples form an interval whose ends are repeated roots ({{ref:disc}}, {{ref:prodrange}}); nonnegative triples add only $r\ge0$.
- __Endpoints need monotonicity.__ An objective in $r$ is extreme at an end of the interval only when it is monotonic there; otherwise the turning point may be interior, with no two entries equal.
- __Integers.__ With increasing differences, balanced lists are optimal ({{ref:balance}}).
- __Schur.__ Ordering proves Schur's inequality ({{ref:schur}}), whose second equality case, two equal and one zero, is invisible to AM–GM.

### Signals to look for

- A guessed extreme value: factor the gap; expect a square at an interior point.
- A sum of powers under a linear constraint: supporting lines with matching slopes.
- Two lists and decreasing weights: running balances.
- Symmetric conditions on three numbers: the cubic, its discriminant, and the sign at negative inputs.
- "Assume two are equal": first prove the objective is monotonic in the remaining parameter.
- Integer entries with a convex cost: balance them, then respect the caps.

### Where this goes next

Chapter A3.5 asks whether equations that hold locally around a cycle can hold all together, and meets the same distinction between a forced candidate and an actual solution. Chapter A3.8 restricts an angle to an interval before optimizing a polynomial in it, and Chapter A3.10 repairs arguments whose bounds are never reached.

### Reference cards

- [[am-gm]] The arithmetic and geometric means, with equality cases.
- [[power-mean-inequality]] Comparing means of different orders.
- [[rearrangement]] Matching two lists in the same order.
- [[schurs-inequality]] Schur's inequality and its equality cases.
- [[smoothing-method]] Moving entries toward each other.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Three numbers have sum $6$ and their squares add to $14$. What is the sum of their pairwise products $ab+bc+ca$?`,
      answer: "11",
      solution: String.raw`$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$, so $36=14+2(ab+bc+ca)$ and $ab+bc+ca=11$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`Keep $c$ fixed, and change $a$ and $b$ so that the sum is still $6$ and the sum of squares is still $14$. What happens to the product $abc$?`,
      choices: [String.raw`It can increase.`, String.raw`It cannot change.`, String.raw`It must decrease.`, String.raw`It can take any value up to $8$.`],
      answer: "B",
      solution: String.raw`With $c$ fixed, $a+b=6-c$ and $a^2+b^2=14-c^2$ are fixed, so $ab=\frac{(a+b)^2-(a^2+b^2)}2$ is fixed too. Then $a$ and $b$ are the two roots of one quadratic: they can only exchange places, and $abc$ stays the same.`
    },
    "c-cap": {
      kind: "checkpoint",
      q: String.raw`Two nonnegative numbers $x$ and $y$ satisfy $x+y=10$ and $x\le3$. What is the largest possible value of $xy$?`,
      answer: "21",
      solution: String.raw`$xy=x(10-x)=25-(x-5)^2$, and on $0\le x\le3$ the distance from $5$ is least at $x=3$. So the largest value is $25-4=21$. The unconstrained equality case $x=5$ is not allowed, and the maximum moves to the endpoint.`
    },
    "e-hmmt03": {
      kind: "example",
      slug: "2003-hmmt-february-algebra-1",
      solution: String.raw`__The gap.__ Write $u=\sqrt a$, so $u$ ranges over all $u\ge0$. The condition is that $u^2-14u+x\ge0$ for every $u\ge0$.

__Contact.__ The smallest admissible $x$ makes this quadratic touch $0$ somewhere. Its smallest value over all real $u$ is at $u=7$, which is an allowed value of $u$ (an interior point of $u\ge0$), so by {{ref:contact}} the quadratic must be $(u-7)^2$ at the best $x$. Comparing constant terms, $x=49$.

__Proof that $49$ works and nothing smaller does.__ For $x=49$ the gap is $(u-7)^2\ge0$. For $x<49$ the gap at $u=7$, that is at $a=49$, is $x-49<0$. So the answer is $x=\boxed{49}$.`
    },
    "e-mbmt": {
      kind: "example",
      slug: "2018-mbmt-upper-algebra-8",
      solution: String.raw`__A tempting bound.__ Put $t=a+\frac8a$. The expression is $t+\frac8t$, and AM–GM gives $t+\frac8t\ge2\sqrt8=4\sqrt2$, with equality at $t=\sqrt8$. But AM–GM also gives $t=a+\frac8a\ge4\sqrt2$, with equality at $a=\sqrt8$. The two equality cases cannot hold together: the first needs $t=2\sqrt2$, the second says $t\ge4\sqrt2$. So the bound $4\sqrt2$ is not attained.

__Use what $t$ can be.__ The variable $t$ takes exactly the values $t\ge4\sqrt2$. On that range $t+\frac8t$ increases: for $t_2>t_1\ge4\sqrt2$,
$$\left(t_2+\tfrac8{t_2}\right)-\left(t_1+\tfrac8{t_1}\right)=(t_2-t_1)\left(1-\tfrac8{t_1t_2}\right)>0,$$
since $t_1t_2>32>8$. So the minimum is at $t=4\sqrt2$, that is $a=2\sqrt2$, and equals $4\sqrt2+\frac8{4\sqrt2}=4\sqrt2+\sqrt2=\boxed{5\sqrt2}$.`
    },
    "p-own-cube": {
      kind: "practice",
      title: "A cubic on an interval",
      answer: "32",
      problem: String.raw`Find the largest value of $x(6-x)^2$ for $0\le x\le6$, and prove that it is the largest.`,
      solution: String.raw`The endpoints give $0$, so the maximum $M$ is at an interior point $a$, and $M-x(6-x)^2=M-36x+12x^2-x^3$ has a double root there: it equals $-(x-a)^2(x-b)$ for some $b$. Comparing the coefficients of $x^2$ and $x$: $2a+b=12$ and $a^2+2ab=36$. Substituting $b=12-2a$ gives $-3a^2+24a-36=0$, so $a=2$ or $a=6$; the interior point is $a=2$, with $b=8$ and $M=a^2b=32$.

__Proof.__ $32-x(6-x)^2=-(x-2)^2(x-8)=(x-2)^2(8-x)\ge0$ for $x\le8$, so on $[0,6]$ the value never exceeds $\boxed{32}$, and $x=2$ attains it.`
    },
    "p-amc24": {
      kind: "practice",
      slug: "2024-amc-12b-13",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Adding the equations, $h+k=2x^2+2y^2-16x-4y=2(x-4)^2+2(y-1)^2-34$. Every real $x$, $y$ gives some $h$ and $k$, so the smallest value is $-34$, at $x=4$, $y=1$: choice $\boxed{\text{(C)}}$.`
    },
    "p-ahsme93": {
      kind: "practice",
      slug: "1993-ahsme-26",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`__Domain.__ $8x-x^2\ge0$ means $0\le x\le8$, and $14x-x^2-48=(x-6)(8-x)\ge0$ means $6\le x\le8$. So $6\le x\le8$.

__The function falls.__ $f(x)=\sqrt{8-x}\left(\sqrt x-\sqrt{x-6}\right)$. On $[6,8]$ the factor $\sqrt{8-x}$ decreases, and $\sqrt x-\sqrt{x-6}=\frac6{\sqrt x+\sqrt{x-6}}$ decreases too; both are nonnegative. So $f$ is largest at the endpoint $x=6$: $f(6)=\sqrt{12}=2\sqrt3$, choice $\boxed{\text{(C)}}$. The maximum is at an end of the domain, where no square appears in the gap.`
    },
    "p-amc11": {
      kind: "practice",
      slug: "2011-amc-12a-18",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__The curve.__ The numbers $\lvert x+y\rvert$ and $\lvert x-y\rvert$ are, in some order, $\lvert x\rvert+\lvert y\rvert$ and $\bigl\lvert\lvert x\rvert-\lvert y\rvert\bigr\rvert$, so their sum is $2\max(\lvert x\rvert,\lvert y\rvert)$. The condition says $\max(\lvert x\rvert,\lvert y\rvert)=1$: the boundary of the square with vertices $(\pm1,\pm1)$.

__The bound.__ On it, $x^2\le1$, $-6x\le6$ and $y^2\le1$, so $x^2-6x+y^2\le8$. All three are equalities at $x=-1$, $y=\pm1$, which are on the square. The maximum is $8$, choice $\boxed{\text{(D)}}$: it sits at a corner, where three separate equality conditions meet. Geometrically, $x^2-6x+y^2+9$ is the squared distance from $(3,0)$, and the corners $(-1,\pm1)$ are the farthest points of the square ({{ref:fig:amc11}}).

{{fig:amc11}}`
    },
    "p-pumac09": {
      kind: "practice",
      slug: "2009-pumac-division-a-algebra-8",
      answer: "125",
      hints: [String.raw`The left side is a sum of squares plus $1$. Which single expression in $x$, $y$, $z$ does the equation really constrain?`],
      solution: String.raw`__Squares.__ The quadratic part is $Q=(x+y-z)^2+(x+y)^2+y^2$. Let $u=\sqrt{y+z-t}\ge0$, so $t=y+z-u^2$. The equation becomes $y+z-u^2+u=Q+1$, that is,
$$(y+z)-Q=u^2-u+1=\left(u-\tfrac12\right)^2+\tfrac34\ge\tfrac34.$$

__The other side is at most $\frac34$.__ Put $m=x+y$. Then $(y+z)-Q=\left(y-y^2\right)+\left(z-(m-z)^2\right)-m^2$, and completing squares,
$$\begin{aligned}y-y^2&\le\tfrac14,\\ z-(m-z)^2&\le m+\tfrac14,\\ m-m^2&\le\tfrac14,\end{aligned}$$
so $(y+z)-Q\le\frac34$. Equality holds only for $y=\frac12$, $z=m+\frac12$, $m=\frac12$, that is $(x,y,z)=\left(0,\frac12,1\right)$.

__Everything is forced.__ Both sides equal $\frac34$, so $u=\frac12$ and $t=y+z-u^2=\frac32-\frac14=\frac54$. This is the only possible $t$, so the maximum is $\frac54$ and the answer is $\boxed{125}$.`
    },
    "e-cube": {
      kind: "example",
      title: "Adding supporting lines",
      problem: String.raw`Nonnegative numbers $x$, $y$, $z$ satisfy $x+y+z=6$. Find the least possible value of $x^3+y^3+z^3$.`,
      answer: "24",
      solution: String.raw`__Guess the equality case.__ The condition and the target are symmetric, so try $x=y=z=2$, which gives $24$.

__Support at $2$.__ By {{ref:support}} with $a=2$, $x^3\ge12x-16$ for $x\ge-4$, in particular for $x\ge0$, with equality at $x=2$. Adding the three supports,
$$x^3+y^3+z^3\ge12(x+y+z)-48=72-48=24.$$
The right side no longer depends on the variables, because the supports are linear and the constraint is linear. Equality needs $x=y=z=2$. The least value is $\boxed{24}$.`
    },
    "c-sign": {
      kind: "checkpoint",
      q: String.raw`For which real $x$ does $x^3\ge12x-16$ hold?`,
      choices: [String.raw`For all real $x$.`, String.raw`For $x\ge0$ only.`, String.raw`Exactly for $x\ge-4$.`, String.raw`Exactly for $x\le2$.`],
      answer: "C",
      solution: String.raw`$x^3-12x+16=(x-2)^2(x+4)$, which is at least $0$ exactly when $x\ge-4$. A supporting line is only one-sided. If a variable may be below $-4$, the added supports prove nothing, and the bound can fail: $x=-20$, $y=z=13$ has sum $6$ but $x^3+y^3+z^3=-3{,}606$.`
    },
    "e-sq": {
      kind: "example",
      title: "A constraint on squares",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ satisfy $a^2+b^2+c^2=12$. Find the least possible value of $a^3+b^3+c^3$.`,
      answer: "24",
      solution: String.raw`__The guess.__ $a=b=c=2$ gives $24$.

__A support in $x^2$.__ The constrained quantity is $x^2$, so look for $x^3\ge\lambda x^2+\mu$ with contact at $2$. The cubic $x^3-\lambda x^2-\mu$ must have a double root at $2$; trying $\lambda=3$, $\mu=-4$,
$$x^3-3x^2+4=(x-2)^2(x+1)\ge0\quad\text{for }x\ge-1.$$
Adding over $a$, $b$, $c$: $a^3+b^3+c^3\ge3\cdot12-12=24$, with equality only at $a=b=c=2$. The least value is $\boxed{24}$.

The power-mean inequality gives the same result: $M_2=\sqrt{\frac{12}3}=2$, so $M_3\ge2$ and $a^3+b^3+c^3=3M_3^3\ge24$.`
    },
    "e-chmmc10": {
      kind: "example",
      slug: "2010-chmmc-winter-individual-12",
      solution: String.raw`__The constraint.__ By Heron's formula the triangle has $s=24$ and area $\sqrt{24\cdot14\cdot7\cdot3}=84$. Splitting the triangle at $P$ into three triangles with bases $21$, $17$, $10$,
$$21x+17y+10z=2\cdot84=168.$$
Conversely, every positive $x$, $y$, $z$ with this sum are the distances from some interior point, since the three small areas then add to the whole.

__Equal parts.__ The product $xyz$ is $\frac{(21x)(17y)(10z)}{21\cdot17\cdot10}$, and the three numbers $21x$, $17y$, $10z$ have fixed sum $168$. By AM–GM their product is at most $56^3$, with equality when each is $56$. So
$$xyz\le\frac{56^3}{3{,}570}=\boxed{\frac{12{,}544}{255}},$$
attained at $x=\frac83$, $y=\frac{56}{17}$, $z=\frac{28}5$ ({{ref:fig:chmmc10}}). The weights were chosen so that the equality case of AM–GM is reachable.

{{fig:chmmc10}}`
    },
    "p-utah14": {
      kind: "practice",
      slug: "2014-utah-state-math-contest-senior-5",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`The given inequality is a supporting line of the exponential at $x=e$, and its right side is $\frac xe$. So $e^{x/e-1}\ge\frac xe$, that is $e^{x/e}\ge x$. For $x>0$, raising both sides to the power $\frac1x$ gives $e^{1/e}\ge x^{1/x}$. Equality in the given fact holds only at $x=e$, so $\sqrt[x]x$ is largest at $x=e$, choice $\boxed{\text{(E)}}$.`
    },
    "p-own-mix": {
      kind: "practice",
      title: "Matching the slopes",
      answer: "2048/9",
      hints: [String.raw`Which pairs of supporting lines have a sum that depends only on $x+y$?`],
      problem: String.raw`Nonnegative numbers $x$ and $y$ satisfy $x+y=8$. Find the least possible value of $x^3+4y^3$.`,
      solution: String.raw`__The contact points.__ By {{ref:support}}, $x^3\ge3a^2x-2a^3$ and $4y^3\ge12b^2y-8b^3$, for $x,y\ge0$ and $a,b>0$. The sum of the right sides depends only on $x+y$ when $3a^2=12b^2$, that is $a=2b$; with $a+b=8$, $a=\frac{16}3$ and $b=\frac83$.

__The bound.__ Then the slopes are both $3a^2=\frac{256}3$, and
$$\begin{aligned}x^3+4y^3&\ge\tfrac{256}3\cdot8-2a^3-8b^3\\&=\tfrac{2{,}048}3-\tfrac{8{,}192}{27}-\tfrac{4{,}096}{27}=\tfrac{2{,}048}9.\end{aligned}$$
Equality holds at $x=\frac{16}3$, $y=\frac83$, which satisfy $x+y=8$. The least value is $\boxed{\frac{2{,}048}9}$.`
    },
    "p-own-mean": {
      kind: "practice",
      title: "A sum from a sum of cubes",
      answer: "6",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ satisfy $a^3+b^3+c^3=24$. Find the largest possible value of $a+b+c$.`,
      solution: String.raw`With equal weights $\frac13$, $M_3=\sqrt[3]{\frac{24}3}=2$. By {{ref:means}}, $M_1\le M_3=2$, so $a+b+c=3M_1\le6$, with equality only at $a=b=c=2$. The largest value is $\boxed6$.`
    },
    "c-dot": {
      kind: "checkpoint",
      q: String.raw`The numbers $1,2,4$ are placed against the weights $3,2,1$ in some order. What is the largest possible value of the weighted sum?`,
      answer: "17",
      solution: String.raw`By {{ref:parts}}, the decreasing order $4,2,1$ has nonnegative running balances against every other order, so it wins: $4\cdot3+2\cdot2+1\cdot1=17$.`
    },
    "e-aime22": {
      kind: "example",
      slug: "2022-aime-ii-6",
      solution: String.raw`__Split the mass.__ The sum is $0$ and the absolute values add to $1$, so the negative entries add to $-\frac12$ and the positive entries add to $\frac12$.

__Sort, then average.__ Since the list is sorted, $x_{16}$ is the largest of $x_1,\dots,x_{16}$, so $16x_{16}\ge x_1+\dots+x_{16}\ge-\frac12$, the sum of all the negative entries. Hence $x_{16}\ge-\frac1{32}$. In the same way $x_{76}$ is the smallest of $x_{76},\dots,x_{100}$, so $25x_{76}\le x_{76}+\dots+x_{100}\le\frac12$, and $x_{76}\le\frac1{50}$. Therefore
$$x_{76}-x_{16}\le\frac1{50}+\frac1{32}=\frac{41}{800}.$$

__Equality.__ Both averaging steps are equalities when $x_1=\dots=x_{16}=-\frac1{32}$ and $x_{76}=\dots=x_{100}=\frac1{50}$, with the other $59$ entries $0$. This list satisfies both conditions. So the greatest value is $\frac{41}{800}$ and $m+n=\boxed{841}$.`
    },
    "p-own-order": {
      kind: "practice",
      title: "No winner for all weights",
      proof: true,
      problem: String.raw`The lists $(6,3,3)$ and $(5,5,2)$ have the same total. Show that each list earns more than the other against some strictly decreasing list of positive weights.`,
      solution: String.raw`The running balances of $(6,3,3)$ minus $(5,5,2)$ are $D_1=1$, $D_2=-1$, $D_3=0$. By {{ref:parts}} the difference of the weighted sums is $(w_1-w_2)D_1+(w_2-w_3)D_2=(w_1-w_2)-(w_2-w_3)$. The weights $4,2,1$ give $2-1=1>0$, so $(6,3,3)$ wins; the weights $4,3,1$ give $1-2=-1<0$, so $(5,5,2)$ wins. Because one balance is positive and another negative, neither list wins against all decreasing weights.`
    },
    "p-hmmt00": {
      kind: "practice",
      slug: "2000-hmmt-february-algebra-3",
      answer: "40",
      solution: String.raw`Sort the scores $s_1\le\dots\le s_5$; the median is $m=s_3$. The three largest scores are at least $m$ and the two smallest are at least $0$, so the mean is at least $\frac{3m}5$ and the median exceeds the mean by at most $\frac{2m}5\le40$. Replacing every score $s$ by $100-s$ turns "mean minus median" into "median minus mean", so that difference is at most $40$ too. The scores $0,0,100,100,100$ give exactly $40$. The answer is $\boxed{40}$.`
    },
    "p-ahsme72": {
      kind: "practice",
      slug: "1972-ahsme-33",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`For the digits $a$, $b$, $c$ (hundreds, tens, units),
$$\frac{100a+10b+c}{a+b+c}=1+\frac{9(11a+b)}{a+b+c}.$$
For fixed $a$ and $b$, a larger $c$ makes this smaller, so $c=9$. Then with $a=1$ the value is $1+9\left(1+\frac1{10+b}\right)$, smallest for the largest allowed $b$, which is $8$: $1+9\cdot\frac{19}{18}=10.5$. Any $a\ge2$ gives at least $1+\frac{9\cdot22}{19}>10.5$. The large digits go to the places of small weight. The minimum is $10.5$, choice $\boxed{\text{(C)}}$.`
    },
    "p-umd06": {
      kind: "practice",
      slug: "2006-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      hints: [String.raw`When $p$ grows, $x$ falls. What happens to $x$ when the part below $q$ grows, and when the part below $r$ grows?`],
      solution: String.raw`__Alternating directions.__ Write $x=\dfrac1{p+\frac1{T_q}}$, where $T_q=q+\frac1{T_r}$, $T_r=r+\frac1{T_s}$ and $T_s=s+\frac1t$. Making $p$ larger makes $x$ smaller. Making $T_q$ larger makes $\frac1{T_q}$ smaller and $x$ larger. In the same way $x$ increases with $T_s$ and decreases with $T_r$. So $x$ falls as $p$, $r$ or $t$ grows and rises as $q$ or $s$ grows.

__Assign the numbers from the outside in.__ Each of $\frac1{T_q}$, $\frac1{T_r}$, $\frac1{T_s}$ lies between $0$ and $1$, so the outermost number always decides first. The smallest $p+\frac1{T_q}$ needs $p=1$. Then the largest $T_q=q+\frac1{T_r}$ needs $q=5$, the smallest $T_r=r+\frac1{T_s}$ needs $r=2$, and the largest $T_s=s+\frac1t$ needs $s=4$. So $t=3$ (and $x=\frac{158}{187}$), choice $\boxed{\text{(C)}}$.`
    },
    "e-stress": {
      kind: "example",
      title: "The opening, finished",
      problem: String.raw`Nonnegative numbers have sum $6$ and sum of squares $14$. Find all possible values of their product, and the triples at the ends of that range.`,
      answer: "6+2sqrt(3)/9",
      solution: String.raw`__The depressed cubic.__ Here $s=6$ and $P=11$. Then $p=11-12=-1$, $h=\frac1{\sqrt3}$, $m=22-16=6$, so the shifted cubic is $z^3-z+(6-r)$ with $X=z+2$.

__The interval.__ By {{ref:prodrange}}, the products are exactly the $r\ge0$ with $\lvert r-6\rvert\le2h^3=\frac2{3\sqrt3}=\frac{2\sqrt3}9$. Both ends are positive, so every product from $6-\frac{2\sqrt3}9$ to $6+\frac{2\sqrt3}9$ occurs.

__The ends.__ At an end $\Delta=0$, so $z^3-z+(6-r)=(z-k)^2(z+2k)$ for some $k$; comparing the $z$ coefficients, $-3k^2=-1$ and $k=\pm\frac1{\sqrt3}$. With $X=z+2$: the largest product $6+\frac{2\sqrt3}9$ comes from $k=-\frac1{\sqrt3}$, the triple $2-\frac1{\sqrt3},\,2-\frac1{\sqrt3},\,2+\frac2{\sqrt3}$; the smallest from $k=\frac1{\sqrt3}$, the triple $2+\frac1{\sqrt3},\,2+\frac1{\sqrt3},\,2-\frac2{\sqrt3}$. The largest product is $\boxed{6+\frac{2\sqrt3}9}$, and both ends have two equal entries.`
    },
    "c-real": {
      kind: "checkpoint",
      q: String.raw`A cubic $X^3-sX^2+PX-r$ with real coefficients has $\Delta\ge0$. What does that guarantee?`,
      choices: [String.raw`Three nonnegative real roots.`, String.raw`Three real roots, possibly with a repeat, but not necessarily nonnegative.`, String.raw`Three distinct real roots.`, String.raw`At least one positive root.`],
      answer: "B",
      solution: String.raw`{{ref:disc}} decides only whether the roots are real; $\Delta=0$ allows a repeated root. Signs need a separate test: $X^3-X$ has $\Delta=4>0$ and the root $-1$. That is why {{ref:prodrange}} also checks the sign of the cubic at negative inputs.`
    },
    "e-zero": {
      kind: "example",
      title: "When zero is an end",
      problem: String.raw`Nonnegative numbers have sum $5$ and sum of products $4$. Find the range of their product.`,
      answer: "(26sqrt(13)-70)/27",
      solution: String.raw`__The interval.__ Here $p=4-\frac{25}3=-\frac{13}3$, so $h=\frac{\sqrt{13}}3$ and $2h^3=\frac{26\sqrt{13}}{27}$, and $m=\frac{20}3-\frac{250}{27}=-\frac{70}{27}$. The real triples have products in $\left[\frac{-70-26\sqrt{13}}{27},\frac{-70+26\sqrt{13}}{27}\right]$.

__Intersect with $r\ge0$.__ The lower end is negative, so by {{ref:prodrange}} the products of nonnegative triples are exactly $0\le r\le\frac{26\sqrt{13}-70}{27}\approx0.879$.

__The two ends are different in kind.__ At $r=0$ the cubic is $X(X^2-5X+4)=X(X-1)(X-4)$: the triple $0,1,4$, with no repeated entry. The upper end has $\Delta=0$, so two entries are equal there. A solution that tried only "two equal entries" would find the upper end and miss that the lower end is the boundary $r=0$. The range is $\boxed{\left[0,\frac{26\sqrt{13}-70}{27}\right]}$.`
    },
    "p-own-z": {
      kind: "practice",
      title: "The largest entry",
      answer: "13/3",
      problem: String.raw`Real numbers satisfy $x+y+z=5$ and $xy+yz+zx=3$. Find the largest possible value of $z$.`,
      solution: String.raw`For a given $z$, the numbers $x$ and $y$ have sum $5-z$ and product $3-z(5-z)$, so they are real exactly when $(5-z)^2\ge4\left(3-5z+z^2\right)$, that is $3z^2-10z-13\le0$, or $(3z-13)(z+1)\le0$. So $-1\le z\le\frac{13}3$, and $z=\frac{13}3$ occurs with $x=y=\frac13$. The largest value is $\boxed{\frac{13}3}$. At the end of the range, the other two entries are equal.`
    },
    "p-own-q": {
      kind: "practice",
      title: "Three real roots",
      answer: "-16",
      problem: String.raw`Find the least real $q$ for which $z^3-12z+q$ has three real roots, counted with multiplicity.`,
      solution: String.raw`By {{ref:disc}}, $\Delta=-4(-12)^3-27q^2=6{,}912-27q^2\ge0$, that is $q^2\le256$. The least value is $q=\boxed{-16}$, where $z^3-12z-16=(z-4)(z+2)^2$ has a double root.`
    },
    "p-umd21": {
      kind: "practice",
      slug: "2021-umd-hsmc-part-i-16",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`__Necessary.__ Two distinct real roots each need $a^2>4b$ and $b^2>4a$. Then $a^4>16b^2>64a$, so $a^3>64$ and $a>4$.

__Sufficient.__ For $a>4$ choose $b$ with $2\sqrt a<b<\frac{a^2}4$; such a $b$ exists because $\frac{a^2}4>2\sqrt a$ is $a^{3/2}>8$, true for $a>4$. Then $b^2>4a$ and $a^2>4b$. So the possible values are exactly $a>4$, choice $\boxed{\text{(E)}}$.`
    },
    "e-turn": {
      kind: "example",
      title: "An interior winner",
      problem: String.raw`Nonnegative numbers have sum $6$ and sum of squares $14$, and their product is $r$. Find the largest possible value of $r(12-r)$.`,
      answer: "36",
      solution: String.raw`__Not an endpoint.__ $r(12-r)=36-(r-6)^2$. For $r_2>r_1$, $F(r_2)-F(r_1)=(r_2-r_1)(12-r_1-r_2)$, which is positive while $r_1+r_2<12$ and negative after: $F$ rises up to $r=6$ and falls after it. The turning point $r=6$ lies inside the interval $\left[6-\frac{2\sqrt3}9,6+\frac{2\sqrt3}9\right]$ of the opening.

__The triple.__ The product $6$ comes from $1,2,3$, and then $r(12-r)=\boxed{36}$. No two entries are equal. The ends of the interval, where two entries are equal, give only $36-\frac4{27}$: checking "two equal entries" would have missed the answer.`
    },
    "c-mono": {
      kind: "checkpoint",
      q: String.raw`For nonnegative triples with fixed sum and fixed sum of products, which objective is certainly largest at a triple with two equal entries or with a zero entry?`,
      choices: [String.raw`$r^2+r$, where $r$ is the product.`, String.raw`$r(12-r)$.`, String.raw`$(r-6)^2$ only when the interval contains $6$.`, String.raw`Every function of $r$.`],
      answer: "A",
      solution: String.raw`$r^2+r$ increases with $r$ for $r\ge0$, so its largest value is at the upper end of the product interval, where two entries are equal ({{ref:prodrange}}). Choice (B) can turn inside the interval, as in the last Example. Choice (C) is largest at an end, but the condition attached to it is wrong. Choice (D) fails for (B).`
    },
    "e-bmt23": {
      kind: "example",
      slug: "2023-bmt-algebra-8",
      solution: String.raw`__What $t$ is.__ Let the roots be $p$, $q$, $r$ with $p^2+q^2=r^2$. By Vieta, $a=p+q+r$, $b=pq+qr+rp$ and $\frac{ab}t=pqr$, so $t=\frac{(p+q+r)(pq+qr+rp)}{pqr}$. This is unchanged by scaling, so take $r=1$, $p=\cos\theta$, $q=\sin\theta$ with $0<\theta<\frac\pi2$.

__One parameter.__ Let $u=\cos\theta+\sin\theta$. Then $pq=\frac{u^2-1}2$, and as $\theta$ ranges over $\left(0,\frac\pi2\right)$, $u$ takes exactly the values $1<u\le\sqrt2$. Substituting,
$$t=\frac{(1+u)\left(\frac{u^2-1}2+u\right)}{\frac{u^2-1}2}=\frac{u^2+2u-1}{u-1}.$$

__Monotonic.__ For $1<u_1<u_2\le\sqrt2$,
$$t(u_2)-t(u_1)=\frac{(u_2-u_1)\left(u_1u_2-u_1-u_2-1\right)}{(u_1-1)(u_2-1)},$$
and $u_1u_2-u_1-u_2-1=(u_1-1)(u_2-1)-2<0$ because both factors are less than $\sqrt2-1$. So $t$ falls as $u$ rises, and its least value is at the end $u=\sqrt2$, the isosceles right triangle:
$$t=\frac{1+2\sqrt2}{\sqrt2-1}=(1+2\sqrt2)(\sqrt2+1)=\boxed{5+3\sqrt2}.$$
The symmetric guess $p=q$ is right here, but only because $t$ is monotonic in $u$.`
    },
    "p-ahsme84": {
      kind: "practice",
      slug: "1984-ahsme-24",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`Real roots need $a^2\ge8b$ and $4b^2\ge4a$, that is $b^2\ge a$. Then $a^4\ge64b^2\ge64a$, so $a\ge4$, and $b\ge\sqrt a\ge2$. Hence $a+b\ge6$. Both equalities hold at $a=4$, $b=2$, where $16=8\cdot2$ and $4=4$. The smallest value is $6$, choice $\boxed{\text{(E)}}$.`
    },
    "p-chmmc26": {
      kind: "practice", slug: "2026-chmmc-individual-11",
      answer: "14",
      solution: String.raw`__Name the quantities.__ The coefficients are real, so the roots are two conjugate pairs. Let their absolute values be $r$ and $s$ and their real parts $u$ and $v$. The polynomial is
$$\left(x^2-2ux+r^2\right)\left(x^2-2vx+s^2\right).$$
The constant term gives $r^2s^2=100$, so $rs=10$. The coefficient of $x^2$ gives
$$r^2+s^2+4uv=69.$$

__What is feasible.__ The roots are not real exactly when $|u|<r$ and $|v|<s$. Then $4uv$ lies strictly between $-4rs=-40$ and $40$, and every value in between occurs. So $r$ and $s$ are possible exactly when $rs=10$ and
$$29<r^2+s^2<109.$$

__The objective.__ The sum of the four absolute values is $T=2(r+s)$, and $(r+s)^2=r^2+s^2+20$. So $(r+s)^2$ takes exactly the values between $49$ and $129$. (Here $r^2+s^2$ must also be at least $2rs=20$, which holds.) As $T$ increases with $r+s$, it fills the open interval from $2\cdot7$ to $2\sqrt{129}$, and $m=14$.`
    },
    "p-own-vary": {
      kind: "practice",
      title: "A turning point inside",
      answer: "1/4",
      problem: String.raw`Nonnegative numbers have sum $5$ and sum of products $4$, and their product is $r$. Find the largest possible value of $r(1-r)$. Is it attained at a triple with two equal entries?`,
      solution: String.raw`$r(1-r)=\frac14-\left(r-\frac12\right)^2\le\frac14$, with equality at $r=\frac12$. By {{ref:e-zero}}, the products fill $\left[0,\frac{26\sqrt{13}-70}{27}\right]$, and $\frac12$ lies strictly inside, since $26\sqrt{13}>83.5$. So the largest value is $\boxed{\frac14}$. It is attained at a triple with product $\frac12$, which is not an end of the interval, so $\Delta>0$ there and the three entries are distinct.`
    },
    "c-unit": {
      kind: "checkpoint",
      q: String.raw`Two entries of a list of whole numbers are $9$ and $5$. By how much does the sum of the squares of the list fall when one unit is moved from the $9$ to the $5$?`,
      answer: "6",
      solution: String.raw`Removing a unit from $9$ saves $81-64=17$, and adding it to $5$ costs $36-25=11$. The net saving is $17-11=6$. In the notation below it is $d_8-d_5=17-11$.`
    },
    "e-cap": {
      kind: "example",
      title: "Balancing under a cap",
      problem: String.raw`Three nonnegative whole numbers add to $11$. Find the least possible sum of their squares, and then the least possible sum if the first number is at most $2$.`,
      answer: "45",
      solution: String.raw`__No cap.__ Here $11=3\cdot3+2$, so by {{ref:balance}} the best list is $3,4,4$, with $9+16+16=41$. Rounding the real optimum $\frac{11}3$ to $4,4,4$ would break the total.

__The cap.__ With the first entry at most $2$, any list with first entry below $2$ can move a unit into it from a larger entry and lower the cost, so the first entry is $2$. The other two add to $9$ and are balanced: $4,5$. The least sum is $4+16+25=\boxed{45}$. To see that no other list does better, compare any list $(2,b,c)$ with $b+c=9$: by {{ref:balance}} for two entries, $b^2+c^2\ge16+25$.`
    },
    "e-amc00": {
      kind: "example",
      slug: "2000-amc-10-20",
      solution: String.raw`__A product.__ Adding $A+M+C+1=11$ to the expression gives $(A+1)(M+1)(C+1)$. So we maximize a product of three positive integers with sum $13$.

__Balance.__ If two factors $u\le v-2$, replacing them by $u+1$ and $v-1$ changes their product by $(u+1)(v-1)-uv=v-u-1>0$, and the third factor is positive. So at the maximum the factors differ by at most $1$: they are $4,4,5$, with product $80$. The answer is $80-11=69$, choice $\boxed{\text{(C)}}$, at $A=M=3$, $C=4$ in some order.`
    },
    "e-ahsme99": {
      kind: "example",
      slug: "1999-ahsme-28",
      solution: String.raw`__Count kinds.__ Let the sequence have $a$ entries $-1$, $b$ entries $1$ and $c$ entries $2$; zeros change nothing. Then
$$-a+b+2c=19,\qquad a+b+4c=99.$$
Subtracting, $2a+2c=80$, so $a=40-c$ and $b=19+a-2c=59-3c$.

__The objective is linear in $c$.__ $\sum x_i^3=-a+b+8c=-(40-c)+(59-3c)+8c=19+6c$. The constraints $a\ge0$ and $b\ge0$ allow exactly $0\le c\le19$. So $m=19$ (at $c=0$) and $M=19+114=133$ (at $c=19$), and $\frac Mm=7$, choice $\boxed{\text{(E)}}$.`
    },
    "p-own-cap": {
      kind: "practice",
      title: "Three places, one cap",
      answer: "154",
      problem: String.raw`Three positive whole numbers add to $20$, and the first is at most $3$. Find the least possible value of the sum of their squares.`,
      solution: String.raw`As in {{ref:e-cap}}, the cap is filled: a first entry below $3$ could take a unit from a larger entry and lower the cost. The other two add to $17$ and are balanced: $8,9$. The least value is $9+64+81=\boxed{154}$.`
    },
    "p-smt18": {
      kind: "practice",
      slug: "2018-smt-algebra-6",
      answer: "49",
      solution: String.raw`Let $S=a_1+\dots+a_{2018}$. Since each $a_k^2=1$, $S^2=2018+2\sum_{i<j}a_ia_j$, so the sum is $\frac{S^2-2018}2$. It is positive exactly when $S^2>2018$. Now $S$ is the number of $+1$'s minus the number of $-1$'s, and these add to $2018$, so $S$ is even. The least even $\lvert S\rvert$ with $S^2>2018$ is $46$, since $44^2=1936$ and $46^2=2116$. It occurs with $1032$ plus signs and $986$ minus signs. The smallest positive value is $\frac{2116-2018}2=\boxed{49}$.`
    },
    "p-pumac09b": {
      kind: "practice",
      slug: "2009-pumac-division-a-algebra-7",
      answer: "511",
      solution: String.raw`With $a$ entries $-1$, $b$ entries $1$ and $c$ entries $2$: $-a+b+2c=7$ and $a+b+256c=2009$. Subtracting, $2a+254c=2002$, so $a=1001-127c$ and $b=1008-129c$; these are nonnegative exactly for $0\le c\le7$. The sum of ninth powers is $-a+b+512c=7+510c$, from $m=7$ to $M=3577$, and $\frac Mm=\boxed{511}$.`
    },
    "p-amc05": {
      kind: "practice",
      slug: "2005-amc-12b-20",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`__Balance.__ The eight numbers add to $8$. If one group adds to $u$, the value is $u^2+(8-u)^2=2(u-4)^2+32$, smallest when $u$ is as close to $4$ as possible.

__Can $u=4$?__ The group containing $13$ would need three other numbers adding to $-9$. An odd total needs an odd number of odd entries among $-7,-5,-3$. All three give $-15$. One odd entry and two of $-2,2,4,6$ would need the two even entries to add to $-2$, $-4$ or $-6$, and no two of them do. So $u\ne4$.

__$u=3$ works.__ $13-7-5+2=3$, and the rest add to $5$. The least value is $2+32=34$, choice $\boxed{\text{(C)}}$.`
    },
    "p-hmmt12": {
      kind: "practice",
      slug: "2012-hmmt-february-algebra-2",
      answer: "168",
      solution: String.raw`With $r$ red, $b$ blue and $y$ yellow cards, $r+b+y=15$ and the score is $r+2rb+3by$. For a fixed $b$, put $y=15-b-r$: the score is $r(1-b)+3b(15-b)$. For $b\ge2$ it is largest with $r=0$, giving $3b(15-b)$, which is largest for the balanced split $b=7$ or $b=8$: $3\cdot56=168$. For $b=0$ and $b=1$ the score is at most $15$ and $42$. The maximum is $\boxed{168}$.`
    },
    "p-smt23": {
      kind: "practice",
      slug: "2023-smt-algebra-3",
      answer: "5339",
      hints: [String.raw`Number the added columns $1$ to $19$ and the added rows $1$ to $19$. For one column and one row, which is added first, and how does that order show up in the costs?`],
      solution: String.raw`__The cost as a sum over pairs.__ Call the step that raises the width from $i$ to $i+1$ column $i$, and the step that raises the height from $j$ to $j+1$ row $j$. Column $i$ costs $h^2$, where $h$ is the height at that moment, and $h^2=1+\sum(2j+1)$ over the rows $j$ already added. Likewise row $j$ costs $1+\sum(2i+1)$ over the columns $i$ already added. For each pair $(i,j)$ exactly one of the two steps comes first: if row $j$ comes first it adds $c_{ij}=2j+1$ to the cost of column $i$, and otherwise column $i$ adds $c_{ij}=2i+1$ to the cost of row $j$. The $38$ steps also cost $1$ each, so the cost is $38+\sum c_{ij}$. Since $c_{ij}\ge2\min(i,j)+1$,
$$\text{cost}\ge38+\sum_{i,j=1}^{19}\bigl(2\min(i,j)+1\bigr).$$

__Equality.__ Adding a column and a row alternately makes the step with the smaller index come first in every pair. The bound is $38+361+2\sum_{i,j}\min(i,j)=399+2\cdot2{,}470=\boxed{5{,}339}$, using $\sum_{i,j=1}^n\min(i,j)=\frac{n(n+1)(2n+1)}6$.`
    },
    "c-schur": {
      kind: "checkpoint",
      q: String.raw`For $a=5$, $b=4$, $c=3$ and $t=1$, how many of the three terms $a(a-b)(a-c)$, $b(b-c)(b-a)$, $c(c-a)(c-b)$ are positive?`,
      answer: "2",
      solution: String.raw`The terms are $5\cdot1\cdot2=10$, $4\cdot1\cdot(-1)=-4$ and $3\cdot(-2)\cdot(-1)=6$. The largest and smallest numbers give products of like signs; only the middle one gives a negative term, which the proof pays for with the first term.`
    },
    "e-schur3": {
      kind: "example",
      title: "Two equality cases",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ satisfy $a+b+c=2$. Find the largest possible value of $8(ab+bc+ca)-9abc$, and every triple where it is attained.`,
      answer: "8",
      solution: String.raw`__Schur in symmetric form.__ For $t=1$, expanding the three terms of {{ref:schur}} gives
$$\begin{aligned}&a^3+b^3+c^3+3abc\\&\quad-\left(a^2b+a^2c+b^2a+b^2c+c^2a+c^2b\right)\ge0.\end{aligned}$$
With $s=a+b+c$, $P=ab+bc+ca$, $r=abc$, the cubes add to $s^3-3sP+3r$ and the six mixed terms to $sP-3r$, so this is $s^3-4sP+9r\ge0$.

__Apply it.__ With $s=2$: $8-8P+9r\ge0$, that is $8P-9r\le8$. Equality holds exactly in Schur's equality cases: $a=b=c=\frac23$, or two entries equal to $1$ and the third $0$. Both give $8$: $8\cdot\frac43-9\cdot\frac8{27}=8$ and $8\cdot1-0=8$. The largest value is $\boxed8$.

__Why the two-equal guess is safe here.__ For a fixed $P$, the objective $8P-9r$ falls as $r$ rises, so it is largest at the least product of the interval in {{ref:prodrange}}: either $r=0$ or a repeated pair. Both kinds of end appear among the equality cases.`
    },
    "e-bmt24": {
      kind: "example",
      slug: "2024-bmt-algebra-8",
      solution: String.raw`__The constraint forces three equal.__ Subtracting the equations in pairs,
$$\begin{gathered}(w-z)(x-y)=0,\qquad(w-y)(x-z)=0,\\(w-x)(y-z)=0.\end{gathered}$$
Suppose no three of $w,x,y,z$ are equal. The first equation gives $w=z$ or $x=y$; say $x=y$ (the case $w=z$ is the same with the roles exchanged). Then the third gives $w=x$ or $y=z$, either of which makes three equal. So three of the four are equal; call the common value $v$ and the fourth $u$. Each equation then reads $uv+v^2=\alpha$, so $u=\frac{\alpha-v^2}v$, with $0<v<\sqrt\alpha$.

__The weights decide which three.__ The objective is $w+2x+3y+4z$. If the odd one is $w$, it is $u+9v=\frac\alpha v+8v$; if it is $x$, $y$ or $z$, it is $2u+8v$, $3u+7v$ or $4u+6v$, that is $\frac{2\alpha}v+6v$, $\frac{3\alpha}v+4v$, $\frac{4\alpha}v+2v$. By AM–GM these are at least $2\sqrt{8\alpha}$, $2\sqrt{12\alpha}$, $2\sqrt{12\alpha}$, $2\sqrt{8\alpha}$. The least is $4\sqrt{2\alpha}$, attained for example at $v=\sqrt{\alpha/8}$ with $w=u$, where $u=\frac{7\alpha/8}{\sqrt{\alpha/8}}>0$.

__Solve.__ $4\sqrt{2\alpha}=\frac\alpha2$ gives $\sqrt\alpha=8\sqrt2$ and $\alpha=\boxed{128}$. The constraints are symmetric, but the minimum is not at a symmetric point: the large weight $4$ must sit on a small entry.`
    },
    "p-chmmc20": {
      kind: "practice",
      slug: "2020-chmmc-individual-13",
      answer: "-8",
      hints: [String.raw`The left side sees only differences. How many of them are independent, and what do they add to?`],
      solution: String.raw`__Gaps.__ Let $p=a-b$, $q=b-c$, $u=c-d$, all at least $0$, and $S=p+q+u=a-d$. With $e_2=pq+qu+up$ and $e_3=pqu$, the identities $p^3+q^3+u^3=S^3-3Se_2+3e_3$ and $12S^2-12\left(p^2+q^2+u^2\right)=24e_2$ turn the left side into
$$L=3S^3-(3S-24)e_2+(3+2020S)e_3.$$
We want the largest $S$ for which $L=1536$ is possible.

__A lower bound.__ Always $e_3\ge0$ and $e_2\le\frac{S^2}3$. If $S>8$, the coefficient $3S-24$ is positive, so
$$\begin{aligned}L&\ge3S^3-(3S-24)\frac{S^2}3=2S^3+8S^2\\&>2\cdot512+8\cdot64=1536.\end{aligned}$$
So $L=1536$ forces $S\le8$.

__Attained.__ At $S=8$ the gaps $(8,0,0)$ give $L=3\cdot512=1536$. So $d-a=-S\ge-8$, and the minimum is $\boxed{-8}$, for example at $a=8$, $b=c=d=0$.`
    },
    "p-sixabc": {
      kind: "practice",
      answer: "1/4",
      problem: String.raw`Find the largest number $k$ such that
$$a^3+b^3+c^3+6abc\ge k(a+b+c)^3$$
for all $a,b,c\ge0$.`,
      solution: String.raw`Both sides have degree $3$, so assume $a+b+c=1$ (the case where all three are $0$ is clear). Let $P=ab+bc+ca$ and $r=abc$. From $a^3+b^3+c^3=1-3P+3r$, the left side is
$$L=1-3P+9r.$$

__An upper bound for $k$.__ At $\left(\frac12,\frac12,0\right)$, $P=\frac14$ and $r=0$, so $L=\frac14$. Hence $k\le\frac14$. The equal case $a=b=c$ gives only $L=\frac39=\frac13$, so it is not the worst case here.

__The bound holds.__ Two estimates are available: $r\ge0$ gives $L\ge1-3P$, and Schur's inequality, $1-4P+9r\ge0$, gives $L\ge P$.
- If $P\le\frac14$, then $L\ge1-3P\ge\frac14$.
- If $P\ge\frac14$, then $L\ge P\ge\frac14$.

So the largest $k$ is $\frac14$. (Equality needs $r=0$ and $P=\frac14$, that is, two equal numbers and a third equal to $0$.)`
    },
    "p-own-schur": {
      kind: "practice",
      title: "Schur in a classical inequality",
      proof: true,
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ satisfy $a+b+c=1$. Prove that $ab+bc+ca-2abc\le\frac7{27}$.`,
      solution: String.raw`Let $P=ab+bc+ca$ and $r=abc$. By the symmetric form of Schur's inequality with $s=1$, $1-4P+9r\ge0$, so $r\ge\frac{4P-1}9$. If $4P\ge1$, then
$$\begin{aligned}P-2r&\le P-\frac{2(4P-1)}9=\frac{P+2}9\\&\le\frac{\frac13+2}9=\frac7{27},\end{aligned}$$
using $P\le\frac{s^2}3=\frac13$. If $4P<1$, then $P-2r\le P<\frac14<\frac7{27}$. Equality holds at $a=b=c=\frac13$.`
    },
    "r-own-support": {
      kind: "practice",
      title: "The best supporting line",
      answer: "3",
      problem: String.raw`Find the largest $k$ such that $x^3\ge kx-2$ for every $x\ge0$.`,
      solution: String.raw`At $x=1$ the inequality says $1\ge k-2$, so $k\le3$. For $k=3$, $x^3-3x+2=(x-1)^2(x+2)\ge0$ for $x\ge0$. The largest $k$ is $\boxed3$, the slope of the supporting line at the contact point $1$.`
    },
    "r-own-disc": {
      kind: "practice",
      title: "Distinct real roots",
      answer: "3",
      problem: String.raw`For how many integers $q$ does $z^3-3z+q$ have three distinct real roots?`,
      solution: String.raw`By {{ref:disc}}, the roots are real and distinct exactly when $\Delta=-4(-3)^3-27q^2=108-27q^2>0$, that is $q^2<4$. The integers are $-1$, $0$, $1$: there are $\boxed3$. At $q=\pm2$ two roots coincide.`
    },
    "r-amc10": {
      kind: "practice",
      slug: "2010-amc-12b-14",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`The sums $a+b$, $c+d$ and $d+e$ are each at most $M$, and together they cover $a+b+c+d+e=2010$ with $d$ counted twice. So $2010<(a+b)+(c+d)+(d+e)\le3M$, and $M\ge671$. The list $670,1,670,1,668$ has sum $2010$ and largest adjacent sum $671$. The answer is $671$, choice $\boxed{\text{(B)}}$.`
    },
    "r-own-int": {
      kind: "practice",
      title: "Whole numbers in the opening",
      answer: "36",
      problem: String.raw`Nonnegative whole numbers $a$, $b$, $c$ have sum $6$ and sum of squares $14$. Let $r=abc$. Find the largest possible value of $r(12-r)$.`,
      solution: String.raw`Whole numbers with squares adding to $14$ and sum $6$: each square is at most $14$, so each number is at most $3$, and the only possibility up to order is $1,2,3$ (since $9+4+1=14$). So $r=6$ and $r(12-r)=\boxed{36}$. The whole interval of real products collapses to one point.`
    },
    "r-umd07": {
      kind: "practice",
      slug: "2007-umd-hsmc-part-i-24",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Let $T=x_1+\dots+x_{2007}$ and let $k$ be the number of nonzero $x_i$. Then $T^2=k+2S$, so $S=\frac{T^2-k}2\ge\frac{-2007}2$, and since $S$ is a whole number, $S\ge-1003$. Taking $1003$ entries $1$, $1003$ entries $-1$ and one $0$ gives $T=0$, $k=2006$ and $S=-1003$, choice $\boxed{\text{(A)}}$.`
    },
    "r-own-range": {
      kind: "practice",
      title: "The largest product",
      answer: "2sqrt(3)/9",
      problem: String.raw`Nonnegative numbers $a$, $b$, $c$ satisfy $a+b+c=3$ and $ab+bc+ca=2$. Find the largest possible value of $abc$.`,
      solution: String.raw`Here $p=2-3=-1$, so $h=\frac1{\sqrt3}$ and $2h^3=\frac{2\sqrt3}9$, and $m=2-2=0$. By {{ref:prodrange}} the products are exactly $0\le r\le\frac{2\sqrt3}9$. The largest is $\boxed{\frac{2\sqrt3}9}$, at the triple $1-\frac1{\sqrt3},\,1-\frac1{\sqrt3},\,1+\frac2{\sqrt3}$.`
    },
    "r-pumac18": {
      kind: "practice",
      slug: "2018-pumac-division-a-algebra-5",
      answer: "174762",
      solution: String.raw`Let $S=\sum_{k=0}^9\epsilon_k2^k$. Then $S^2=\sum_k4^k+2\sum_{i>j}\epsilon_i\epsilon_j2^{i+j}$, so the double sum is $\frac{S^2-\sum_k4^k}2=\frac{S^2-349{,}525}2$, using $\sum_{k=0}^94^k=\frac{4^{10}-1}3$. Now $S$ is odd, so $S^2\ge1$, and $S=1$ occurs: $512-(1+2+\dots+256)=1$. So $m=\frac{1-349{,}525}2=-174{,}762$ and $\lvert m\rvert=\boxed{174{,}762}$.`
    },
    "r-lehigh16": {
      kind: "practice",
      slug: "2016-lehigh-math-contest-40",
      answer: "200sqrt(3)/63",
      solution: String.raw`For a point inside the triangle, call its distances to the sides of lengths $5$, $7$, $8$ by $x$, $y$, $z$. The triangle has area $\sqrt{10\cdot5\cdot3\cdot2}=10\sqrt3$, so $5x+7y+8z=20\sqrt3$, and every positive solution comes from an interior point. By AM–GM on $5x$, $7y$, $8z$, their product is at most $\left(\frac{20\sqrt3}3\right)^3$, with equality when all three equal $\frac{20\sqrt3}3$. So the largest product is
$$xyz=\frac{\left(\frac{20\sqrt3}3\right)^3}{280}=\boxed{\frac{200\sqrt3}{63}}.$$

{{ref:fig:lehigh16}} shows the three distances.

{{fig:lehigh16}}`
    },
    "h-hmmt13": {
      kind: "practice",
      slug: "2013-hmmt-february-algebra-5",
      answer: "1+sqrt(5)",
      hints: [String.raw`The roots of $g$ are squares. Of which numbers is $-1$ the square?`],
      solution: String.raw`__Evaluate at $i$.__ $g(-1)=\prod\left(-1-r^2\right)=-\prod(i-r)(-i-r)$. Since $f(x)=\prod(x-r)$, this is $-f(i)f(-i)$, and $f(-i)$ is the conjugate of $f(i)$ because $a$ and $b$ are real. With $f(i)=-i-a+bi-1=-(a+1)+(b-1)i$,
$$g(-1)=-\left[(a+1)^2+(b-1)^2\right]=-5.$$

__The largest $b$.__ So $(a+1)^2+(b-1)^2=5$, and $b\le1+\sqrt5$, with equality at $a=-1$. Any real $a$, $b$ give a cubic with some roots, so the maximum is $b=\boxed{1+\sqrt5}$.`
    },
    "h-hmmt14": {
      kind: "practice",
      slug: "2014-hmmt-february-algebra-7",
      answer: "5151/50",
      hints: [String.raw`Suppose $M>0$. How many of the numbers are at least $M$, and what can you say about the sum of the others?`],
      solution: String.raw`__Reduce.__ If $M=0$ there is nothing to prove; replacing every $x_i$ by $-x_i$ changes the sign of $M$, so assume $M>0$. Sort the numbers; the $51$ largest are at least $M$, and the other $50$ add to $-T$, where $T$ is the sum of the $51$ largest, so $T\ge51M$.

__Two bounds.__ The $51$ largest have squares adding to at least $51M^2$. The other $50$ add to $-T$, so by the QM–AM inequality their squares add to at least $\frac{T^2}{50}\ge\frac{51^2M^2}{50}$. Together,
$$\sum x_i^2\ge51M^2+\frac{2{,}601}{50}M^2=\frac{5{,}151}{50}M^2.$$

__Sharp.__ Fifty numbers equal to $-\frac{51}{50}$ and fifty-one equal to $1$ add to $0$, have median $1$, and give equality. So $c=\boxed{\frac{5{,}151}{50}}$.`
    },
    "h-arml14": {
      kind: "practice",
      slug: "2014-arml-individual-10",
      answer: "136",
      hints: [String.raw`Let $m$ be the smallest of $g(1),\dots,g(20)$. Which lower bound does each $g(k)$ satisfy in terms of $m$?`],
      solution: String.raw`__Reduce to one parameter.__ Taking $x=y$ gives $2g(y)>y^2$, so every value of $g$ is positive and $g(y)\ge221$ for $y\ge21$. Let $m$ be the least of $g(1),\dots,g(20)$, attained at $y_0$. For $k\le20$, taking $x=k$ and $y=y_0$ gives $g(k)>k^2-m$, so
$$g(k)\ge F_k(m)=\max\left(m,\;k^2+1-m\right).$$
Conversely, for any integer $m$ with $1\le m\le221$, the function equal to $F_k(m)$ at $k\le20$ and to $x^2$ at $x\ge21$ is tenuous. So the least possible sum is the least value of $F(m)=\sum_{k=1}^{20}F_k(m)$, and a function with the least sum must equal $F_k(m)$ at every $k\le20$, where $m$ is its own least value there.

__Balance the two kinds of term.__ When $m$ rises by $1$, a term with $k^2+1\le2m$ rises by $1$, and a term with $k^2+1\ge2m+2$ falls by $1$. For $51\le m\le60$, the ten terms $k\le10$ rise ($k^2+1\le101$) and the ten terms $k\ge11$ fall ($k^2+1\ge122$), so $F$ is constant from $m=51$ to $m=61$. Below $51$ more terms fall than rise, and above $61$ more rise, so these are exactly the minimizing values. The least sum is $F(51)=10\cdot51+\sum_{k=11}^{20}\left(k^2-50\right)=510+1{,}985=2{,}495$.

__The value at $14$.__ For $51\le m\le61$, $g(14)=\max(m,197-m)=197-m$, which is least at $m=61$: $g(14)=\boxed{136}$.`
    },
    "h-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-algebra-8",
      answer: "286",
      hints: [String.raw`The averages are fixed. Near which values of $k$ should the weight sit to make the sum of $k^2a_k$ small?`, String.raw`Which quadratic in $k$ is $0$ at exactly those values, and what is its sign at the other integers?`],
      solution: String.raw`__A supporting quadratic for the minimum.__ The quadratic $(k-5)(k-6)$ is at least $0$ at every integer $k$. Since $(k-5)(k-6)=k^2-11k+30$,
$$\begin{aligned}&\sum k^2a_k\\&\quad=\sum(k-5)(k-6)a_k+11\cdot80-30\cdot15\\&\quad\ge430,\end{aligned}$$
with equality when every $a_k$ with $k\ne5,6$ is $0$: $a_5+a_6=15$ and $5a_5+6a_6=80$ give $a_5=10$, $a_6=5$. So $m=430$.

__The maximum.__ Now $(k-1)(k-10)=k^2-11k+10\le0$ for $1\le k\le10$, so
$$\begin{aligned}\sum k^2a_k&=\sum(k-1)(k-10)a_k+880-150\\&\le730,\end{aligned}$$
with equality only if all the weight is at $k=1$ and $k=10$. That needs $a_1+a_{10}=15$ and $a_1+10a_{10}=80$, so $9a_{10}=65$, which is impossible. The penalty $\sum(k-1)(k-10)a_k$ is a sum of terms $-8,-14,-18,\dots$ at $k=2,3,4,\dots$, and the constraints say $\sum(k-1)a_k=65$. Putting $a_{10}=7$ uses $63$ of it; the remaining $2$ is one entry at $k=3$ (penalty $-14$) or two at $k=2$ (penalty $-16$). Any other choice uses fewer tens and pays more. So $M=730-14=716$ at $a_1=7$, $a_3=1$, $a_{10}=7$. Then $M-m=\boxed{286}$.`
    },
    "h-hmmt99": {
      kind: "practice",
      slug: "1999-hmmt-february-advanced-topics-10",
      answer: "4/9",
      hints: [String.raw`What do the three quantities add to?`, String.raw`All three depend only on $x+y$ and $xy$. Which condition on that pair have you not used yet?`],
      solution: String.raw`__The sum.__ With $s=x+y$ and $p=xy$, the three quantities are $p$, $1-s+p$ and $s-2p$, and they add to $1$. So the largest is at least $\frac13$, but equality would need $s=1$ and $p=\frac13$, and then $s^2<4p$: no real $x$, $y$.

__The bound.__ Suppose all three are less than $\frac49$. Then $s<\frac49+2p$ and $s>\frac59+p$, so $p>\frac19$. Real $x$ and $y$ need $s^2\ge4p$, so $\left(\frac49+2p\right)^2>4p$, that is $81p^2-45p+4>0$, or $(9p-1)(9p-4)>0$. With $p>\frac19$ this gives $p>\frac49$, contradicting $p<\frac49$. So the largest quantity is at least $\frac49$.

__Attained.__ At $x=y=\frac23$ the quantities are $\frac49$, $\frac19$, $\frac49$. The minimum is $\boxed{\frac49}$. The extremum sits where the realness condition $s^2=4p$ is an equality, that is where $x=y$.`
    }
  },
  review: { title: "Review Problems", items: ["r-own-support", "r-own-disc", "r-amc10", "r-own-int", "r-umd07", "r-own-range", "r-pumac18", "r-lehigh16"] },
  challenge: { title: "Challenge Problems", items: ["h-hmmt13", "h-hmmt14", "h-arml14", "h-cmimc17", "h-hmmt99"] },
  marks: { hard: ["h-arml14", "h-cmimc17"], veryHard: ["h-hmmt99"] }
};
