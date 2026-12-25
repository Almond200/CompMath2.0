// New curriculum, Algebra II, Chapter A2.13: Advanced Polynomials and Symmetric Expressions (algebra-2/A2.13).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.13.md (batch plan:
// curriculum/batches/B10-polynomials-and-rational-functions.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_13.py; the figure by figures/a2_13.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.13"] = {
  title: "Advanced Polynomials and Symmetric Expressions",
  opening: {
    body: String.raw`The equation $x^3-3x+1=0$ has three real roots $a$, $b$, $c$, and none of them can be written with square roots of real numbers. Yet $a^2+b^2+c^2=6$ exactly, and $\frac1{a^2}+\frac1{b^2}+\frac1{c^2}=9$. How can we know a sum of squares of numbers we cannot write down?

{{item:open-exp}}

The coefficients of a polynomial are built from its roots, and the expressions in the roots that the coefficients determine are exactly the __symmetric__ ones: those that do not change when the roots are relabeled. This chapter extends Volume I's quadratics to any degree. It finds symmetric expressions in roots without solving (A2.13.1–A2.13.2), shows how few values determine a polynomial (A2.13.3), restricts roots and factors when the coefficients are integers (A2.13.4–A2.13.5), reads the graph from the factored form (A2.13.6), and builds factorizations that are engineered to exist (A2.13.7).

### What you need

- Quadratic equations, the discriminant and Vieta's formulas for two roots (A1.5).
- Polynomial arithmetic, division, the factor and remainder theorems, and $x+y$, $xy$ as building blocks (A1.10).
- The cube identities and difference of squares (A1.1); radicals (A1.4).
- Induction (A2.9.2) and sequences defined by recurrences (A2.10).`
  },
  sections: {
    "A2.13.1": {
      body: String.raw`Expand a product of linear factors and collect powers of $x$. Each term of the expansion chooses, from every factor $x-r_i$, either $x$ or $-r_i$. The terms with $x^{n-k}$ are those that choose $-r_i$ from exactly $k$ factors.

__Notation.__ For numbers $r_1,\dots,r_n$, the __elementary symmetric sums__ are
$$\begin{gathered}e_1=\sum_i r_i,\qquad e_2=\sum_{i<j}r_ir_j,\\e_3=\sum_{i<j<k}r_ir_jr_k,\quad\dots,\quad e_n=r_1r_2\cdots r_n.\end{gathered}$$
So $e_k$ adds the products of the roots taken $k$ at a time.

:::theorem thm-vieta | Vieta's formulas | Vieta's formulas
If $P(x)=a_nx^n+a_{n-1}x^{n-1}+\dots+a_0=a_n(x-r_1)(x-r_2)\cdots(x-r_n)$ with $a_n\ne0$, then for $k=1,\dots,n$
$$e_k=(-1)^k\frac{a_{n-k}}{a_n}.$$
In particular $r_1+\dots+r_n=-\frac{a_{n-1}}{a_n}$ and $r_1r_2\cdots r_n=(-1)^n\frac{a_0}{a_n}$.
:::

__Proof.__ Choosing $-r_i$ from the factors with $i$ in a set $S$ of size $k$ and $x$ from the others gives $(-1)^k\prod_{i\in S}r_i\cdot x^{n-k}$. Adding over all sets $S$ of size $k$, the coefficient of $x^{n-k}$ in $(x-r_1)\cdots(x-r_n)$ is $(-1)^ke_k$. Multiplying by $a_n$ and comparing with $P$, $a_{n-k}=a_n(-1)^ke_k$. $\square$

Every polynomial of degree $n$ does factor this way, if the roots are allowed to be non-real numbers, and a root may appear more than once (the fundamental theorem of algebra, A2.13.6). The roots are listed __with multiplicity__: the root $1$ of $(x-1)^2(x+3)$ is listed twice. Vieta needs nothing more: the formulas hold whether or not the roots are real, so __we never assume they are__. When the coefficients are real, every $e_k$ is real even if the roots are not.

{{item:c-vieta}}

One more consequence of the factorization is used constantly: for any number $c$,
$$P(c)=a_n(c-r_1)(c-r_2)\cdots(c-r_n).$$
So a product of the form $\prod(c-r_i)$ is a single value of $P$, not a computation with roots.

{{item:ex-amc22}}

### Power sums

Write $p_k=r_1^k+r_2^k+\dots+r_n^k$ for the __power sums__, with $p_0=n$. Every symmetric polynomial in the roots can be written in terms of $e_1,\dots,e_n$ (A3.3 says more), and for power sums there is a recurrence.

:::theorem thm-newton | Newton's identities | Newton's identities
Let $r_1,\dots,r_n$ be the roots of $x^n-e_1x^{n-1}+e_2x^{n-2}-\dots+(-1)^ne_n$, with power sums $p_k$ and $p_0=n$.

1. For every $k\ge n$, $p_k=e_1p_{k-1}-e_2p_{k-2}+\dots+(-1)^{n-1}e_np_{k-n}$.
2. For $1\le k\le n$, $p_k=e_1p_{k-1}-e_2p_{k-2}+\dots+(-1)^{k-2}e_{k-1}p_1+(-1)^{k-1}ke_k$.
:::

__Proof of part 1.__ Each root satisfies $r^n=e_1r^{n-1}-e_2r^{n-2}+\dots+(-1)^{n-1}e_n$. Multiply by $r^{k-n}$ and add over the $n$ roots; the constant term $e_n$ is added $n$ times, which is $e_np_0$ because $p_0=n$. $\square$

__Proof of part 2.__ The identity in part 2 is a polynomial identity in $r_1,\dots,r_n$, and both sides are symmetric of degree $k$. A monomial of degree $k$ contains at most $k$ different variables, so its coefficient on each side does not change when every variable outside it is set to $0$. Setting $n-k$ of the variables to $0$ turns each $e_j$ and $p_j$ into the same sums for the remaining $k$ variables (and $e_j=0$ for $j>k$), and turns part 2 into part 1 for $k$ variables with $k=n$, where the last term is $(-1)^{k-1}e_kp_0=(-1)^{k-1}ke_k$. So every coefficient agrees. $\square$

For a cubic the first three are
$$\begin{gathered}p_1=e_1,\qquad p_2=e_1p_1-2e_2,\\p_3=e_1p_2-e_2p_1+3e_3.\end{gathered}$$
The common slip is the factor $k$ in front of $e_k$: $p_2=e_1^2-2e_2$, not $e_1^2-e_2$. For two numbers $x$, $y$ with $s=x+y$ and $q=xy$, part 1 reads $p_k=sp_{k-1}-qp_{k-2}$: the power sums are a second-order linear recurrence (A2.10.4) whose characteristic roots are $x$ and $y$.

{{item:ex-smt13}}

{{item:ex-chmmc17}}

### Other symmetric expressions

Power sums have a recurrence; other symmetric expressions are rewritten by hand, and three moves do most of the work. A sum that leaves out one root is $e_1$ minus that root, so a product of such sums is a value of $P$. A sum of reciprocals goes over the common denominator $e_n$. And a product such as $e_1e_2$, expanded, contains the expression we want plus terms we already know; counting terms keeps the bookkeeping honest.

{{item:ex-open}}

{{item:c-sym}}

### Practice

{{item:p-lehigh04}}

{{item:p-lehigh11}}

{{item:p-umd07}}

{{item:p-amc20}}

{{item:p-smt22}}`
    },
    "A2.13.2": {
      body: String.raw`Sometimes the quantity we want is symmetric in new numbers made from the roots: their reciprocals, their squares, the roots shifted by a constant. Rather than transform each root, transform the polynomial.

:::theorem thm-transform | Transforming the roots | ; root transformations
Let $P$ have degree $n$ and roots $r_1,\dots,r_n$ (with multiplicity).

1. __Shift.__ $P(x-c)$ has roots $r_i+c$.
2. __Scale.__ For $c\ne0$, $P\left(\frac xc\right)$ has roots $cr_i$.
3. __Reciprocal.__ If $P(0)\ne0$, then $x^nP\left(\frac1x\right)$, the polynomial with the coefficients of $P$ in reverse order, has degree $n$ and roots $\frac1{r_i}$.
4. __Square.__ $Q(x^2)=(-1)^nP(x)P(-x)$ defines a polynomial $Q$ of degree $n$ with roots $r_i^2$.
:::

__Proof.__ Write $P(x)=a\prod(x-r_i)$. Then $P(x-c)=a\prod\left(x-(r_i+c)\right)$, and $P\left(\frac xc\right)=\frac a{c^n}\prod(x-cr_i)$. If $P(0)\ne0$, no $r_i$ is $0$, and $x^nP\left(\frac1x\right)=a\prod(1-r_ix)=a\prod(-r_i)\cdot\prod\left(x-\frac1{r_i}\right)$, whose leading coefficient $a\prod(-r_i)=P(0)$ is not $0$. Finally $(-1)^nP(x)P(-x)=a^2\prod(x-r_i)(x+r_i)=a^2\prod\left(x^2-r_i^2\right)$, a polynomial in $x^2$. $\square$

__The cautions.__ If $0$ is a root, it has no reciprocal: $x^nP\left(\frac1x\right)$ then has degree less than $n$, and the root is lost. And in part 3 the reversed polynomial keeps every coefficient, zeros included: the reverse of $x^3-3x+1$ is $x^3-3x^2+0x+1$, not $x^2-3x+1$.

{{item:c-rev}}

{{item:ex-amc05}}

{{item:ex-umd10}}

{{item:ex-bmt23}}

### Practice

{{item:p-pumacb16}}

{{item:p-umd04}}

{{item:p-lehigh21}}`
    },
    "A2.13.3": {
      body: String.raw`How much information fixes a polynomial? Two points fix a line, three a parabola. The general statement comes from counting roots.

:::theorem thm-roots | Counting roots | ; roots of a polynomial, number of
A nonzero polynomial of degree $n$ has at most $n$ different roots.
:::

__Proof.__ By induction on $n$. A nonzero constant has no root. If $P$ has degree $n\ge1$ and a root $r$, the factor theorem (A1.10.2) gives $P(x)=(x-r)Q(x)$ with $Q$ nonzero of degree $n-1$. Any other root $s\ne r$ makes $(s-r)Q(s)=0$, so $Q(s)=0$; by induction $Q$ has at most $n-1$ different roots, so $P$ has at most $n$. $\square$

:::theorem thm-identity | Determination by values | the identity principle
1. If two polynomials of degree at most $n$ agree at $n+1$ different numbers, they are the same polynomial.
2. For any $n+1$ different numbers $x_0,\dots,x_n$ and any values $y_0,\dots,y_n$, exactly one polynomial of degree at most $n$ takes the value $y_i$ at $x_i$ for every $i$.
:::

__Proof.__ (1) The difference has degree at most $n$ and $n+1$ roots, so by {{ref:thm-roots}} it is the zero polynomial. (2) Uniqueness is part 1. For existence, build the polynomial one point at a time: $P_0(x)=y_0$, and given $P_k$ through the first $k+1$ points, let
$$P_{k+1}(x)=P_k(x)+c\,(x-x_0)(x-x_1)\cdots(x-x_k).$$
The added term is $0$ at $x_0,\dots,x_k$, so the old values survive, and since $x_{k+1}$ differs from them, one value of $c$ makes $P_{k+1}(x_{k+1})=y_{k+1}$. $\square$

Part 1 is the __identity principle__ in its most useful form: an equation between polynomials that holds for infinitely many $x$ (or for more values than the degree) holds for every $x$, and its coefficients match. Part 2 also says what __too little data__ does: a quadratic with $p(1)=1$ and $p(2)=2$ is $x+c(x-1)(x-2)$ for any $c$, infinitely many polynomials.

{{item:c-interp}}

{{item:ex-lehigh03}}

__Make the unknown polynomial vanish.__ When the values of $f$ follow a pattern, look for a related polynomial that is $0$ at every given point. Its roots are then known, so it is a constant times a known product, and one more value fixes the constant.

{{item:ex-columbus08}}

### Practice

{{item:p-cmimc19}}

{{item:p-ahsme99}}

{{item:p-bmt22}}`
    },
    "A2.13.4": {
      body: String.raw`When the coefficients are integers, the roots are constrained before we find them.

:::theorem thm-rrt | The rational root theorem | the rational root theorem
Let $P(x)=a_nx^n+\dots+a_1x+a_0$ have integer coefficients, $a_n\ne0$. If $\frac pq$ is a root in lowest terms, then $p\mid a_0$ and $q\mid a_n$. In particular, if $P$ is monic, every rational root is an integer that divides $a_0$.
:::

__Proof.__ Multiply $P\left(\frac pq\right)=0$ by $q^n$:
$$a_np^n+a_{n-1}p^{n-1}q+\dots+a_1pq^{n-1}+a_0q^n=0.$$
Every term but the last is a multiple of $p$, so $p\mid a_0q^n$; since $\gcd(p,q)=1$, $p\mid a_0$. Every term but the first is a multiple of $q$, so likewise $q\mid a_n$. $\square$

The theorem gives a finite list of candidates, and the factor theorem tests them. Vieta gives more when all the roots are integers: their product and their sums are then fixed integers, so the roots come from the factorizations of a known number.

:::theorem thm-conj | Conjugate radicals | the conjugate root theorem
Let $P$ have rational coefficients, and let $a$, $b$, $d$ be rational with $b\ne0$ and $\sqrt d$ irrational. If $a+b\sqrt d$ is a root of $P$, so is $a-b\sqrt d$, with the same multiplicity.
:::

__Proof.__ The quadratic $D(x)=(x-a)^2-b^2d$ has rational coefficients and roots $a\pm b\sqrt d$. Divide: $P(x)=D(x)Q(x)+ux+v$ with $Q$, $u$, $v$ rational (A1.10.5). At $x=a+b\sqrt d$ this gives $u\left(a+b\sqrt d\right)+v=0$, that is, $(ua+v)+ub\sqrt d=0$. Since $\sqrt d$ is irrational, $ub=0$ and then $ua+v=0$; so $u=v=0$, and $D$ divides $P$. Repeat with $Q$ for the multiplicity. $\square$

{{item:c-rrt}}

{{item:ex-amc25b}}

{{item:ex-amc23b}}

__A cube root as a root.__ To evaluate $\sqrt[3]{A+\sqrt B}+\sqrt[3]{A-\sqrt B}$, call it $t$ and cube: $(u+v)^3=u^3+v^3+3uv(u+v)$ turns the sum into a cubic equation for $t$, and the rational root theorem finds its root.

{{item:ex-smt19}}

### Practice

{{item:p-mmaths15}}

{{item:p-pumac12}}

{{item:pp-irr}}`
    },
    "A2.13.5": {
      body: String.raw`The factor theorem says $x-a$ divides $P(x)-P(a)$. With integer coefficients, that divisibility survives when $x$ is an integer, and it gives a test that every integer root must pass.

:::theorem thm-diff | Differences of values | ; differences of values
1. For every polynomial $P$ and number $a$, $P(x)-P(a)=(x-a)Q(x)$ for a polynomial $Q$.
2. If $P$ has integer coefficients, then $Q$ does too, and $a-b\mid P(a)-P(b)$ for all integers $a\ne b$.
:::

__Proof.__ $P(x)-P(a)=\sum_kc_k\left(x^k-a^k\right)$, and each $x^k-a^k=(x-a)\left(x^{k-1}+x^{k-2}a+\dots+a^{k-1}\right)$. The quotients have integer coefficients when $a$ and the $c_k$ are integers. $\square$

So an integer root $r$ of $P$ makes $r-b$ divide $P(b)$ for every integer $b$: each value of $P$ restricts where the root can be.

{{item:c-intcoef}}

{{item:c-p10}}

{{item:ex-amc11}}

### Several variables

The factor theorem works in several variables. Treat $P(x,y,z)$ as a polynomial in $x$ whose coefficients are polynomials in $y$ and $z$. Dividing by the monic $x-y$ leaves a remainder that does not contain $x$, and it equals $P(y,y,z)$. So:

:::theorem thm-multi | A factor from a substitution | ; factor theorem in several variables
If $P(x,y,z)=0$ whenever $x=y$, then $P(x,y,z)=(x-y)Q(x,y,z)$ for a polynomial $Q$.
:::

__Proof.__ An expression that changes sign when two variables are swapped vanishes when they are equal, so it has the factor $x-y$. If it changes sign under every swap, it has all three factors $(x-y)(y-z)(z-x)$, and the degree tells how much is left. $\square$

{{item:c-multi}}

{{item:ex-pumac12a}}

### Practice

{{item:p-lehigh00}}

{{item:p-utah18}}

{{item:p-aime25}}

{{item:p-aime86}}`
    },
    "A2.13.6": {
      body: String.raw`This section reads the graph of a polynomial from its factored form. Its sign charts are used again for rational functions in Chapter A2.14.

If $P(x)=(x-r)^mQ(x)$ with $Q(r)\ne0$, the root $r$ has __multiplicity__ $m$; a root of multiplicity $1$ is __simple__, of multiplicity $2$ __double__.

:::theorem thm-mult | Crossing and touching | ; multiplicity of a root
Let $r$ be a root of multiplicity $m$ of a real polynomial $P$.

1. If $m$ is odd, $P$ changes sign at $r$: the graph crosses the axis.
2. If $m$ is even, $P$ has the same sign on both sides of $r$, close to $r$: the graph touches the axis.
:::

__Proof.__ Write $P(x)=(x-r)^mQ(x)$ with $Q(r)\ne0$. A polynomial is continuous, so $Q$ keeps the sign of $Q(r)$ on some interval around $r$ (as in A2.6.4). There the sign of $P$ is the sign of $Q(r)$ times the sign of $(x-r)^m$, which changes at $r$ when $m$ is odd and does not when $m$ is even. $\square$

__End behavior.__ For large $|x|$ the leading term $a_nx^n$ outweighs the rest, so $P(x)$ has the sign of $a_nx^n$: positive at both ends when $n$ is even and $a_n>0$, and opposite signs at the two ends when $n$ is odd.

{{fig:mult}}

__The sign chart.__ Mark the real roots on a line. Start at the right end, where $P$ has the sign of $a_n$, and move left; the sign changes at each root of odd multiplicity and stays at each root of even multiplicity. This solves polynomial inequalities without testing points ({{ref:fig:mult}}).

__How many roots.__ {{ref:thm-roots}} bounds the number of different roots by the degree. Counted with multiplicity, a polynomial of degree $n$ has exactly $n$ roots among the complex numbers: this is the __fundamental theorem of algebra__, which we state without proof (A2.20 says more). It does not say that any root is real; real roots come from sign changes, as in Section A2.6.4.

{{item:c-sign}}

{{item:ex-amc10b23}}

__A double root is a tangency.__ If a graph lies on one side of a line and meets it, the difference of the two functions does not change sign there, so it has a root of even multiplicity.

{{item:ex-amc12a10}}

### Practice

{{item:p-lehigh04b}}

{{item:p-amc10a20}}

{{item:p-ahsme99b}}`
    },
    "A2.13.7": {
      body: String.raw`Is $x^4+4$ a product of two quadratics with integer coefficients? It has no real roots, so it has no linear factor. But a square can be added and taken away:
$$\begin{aligned}x^4+4&=\left(x^2+2\right)^2-4x^2\\&=\left(x^2-2x+2\right)\left(x^2+2x+2\right).\end{aligned}$$
The form was engineered: $\left(x^2+2\right)^2$ supplies $x^4+4$ and a middle term $4x^2$, which is itself a square, so the result is a difference of squares.

{{item:c-germ}}

:::theorem thm-factor | Engineered factorizations | the Sophie Germain identity
1. $a^n-b^n=(a-b)\left(a^{n-1}+a^{n-2}b+\dots+b^{n-1}\right)$ for every $n\ge1$.
2. $a^n+b^n=(a+b)\left(a^{n-1}-a^{n-2}b+\dots+b^{n-1}\right)$ for every odd $n$.
3. (Sophie Germain) $a^4+4b^4=\left(a^2-2ab+2b^2\right)\left(a^2+2ab+2b^2\right)$.
:::

__Proof.__ (1) Multiply out: the products telescope to $a^n-b^n$. (2) Replace $b$ by $-b$ in (1); for odd $n$, $(-b)^n=-b^n$. (3) $a^4+4b^4=\left(a^2+2b^2\right)^2-(2ab)^2$. $\square$

These are less formulas to memorize than a habit: when a sum will not factor, ask which square would make it a difference of squares. They also turn questions about primes into algebra, because a number written as a product of two factors greater than $1$ is not prime.

{{item:ex-ahsme53}}

{{item:ex-amc20b}}

### Nested radicals

The same reverse reading applies to square roots. Since $\left(\sqrt p\pm\sqrt q\right)^2=p+q\pm2\sqrt{pq}$, for $p\ge q\ge0$
$$\sqrt{u\pm2\sqrt v}=\sqrt p\pm\sqrt q\quad\text{when }p+q=u,\ pq=v.$$
So $p$ and $q$ are the roots of $t^2-ut+v$, and the radical __denests__ when they are rational (or simpler). The branch matters: $\sqrt{\ }$ is never negative, so the minus sign needs $\sqrt p\ge\sqrt q$, and in general $\sqrt{\left(\sqrt p-\sqrt q\right)^2}=\left|\sqrt p-\sqrt q\right|$.

{{item:ex-amc11a}}

{{item:ex-branch}}

### Practice

{{item:p-ahsme55}}

{{item:p-gmy20}}

{{item:p-aime90}}

{{item:p-columbus11}}

{{item:pp-germ}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The coefficients of a polynomial are, up to sign, the elementary symmetric sums of its roots ({{ref:thm-vieta}}), whether or not the roots are real, and a product $\prod(c-r_i)$ is a value of the polynomial. Power sums follow from the coefficients by Newton's identities ({{ref:thm-newton}}). Shifting, scaling, reversing and squaring the roots are done on the polynomial ({{ref:thm-transform}}), with care for a zero root. A nonzero polynomial of degree $n$ has at most $n$ roots ({{ref:thm-roots}}), so $n+1$ values determine it, and an identity that holds at enough points holds everywhere ({{ref:thm-identity}}). With integer coefficients, rational roots have restricted numerators and denominators ({{ref:thm-rrt}}), radical roots come in conjugate pairs ({{ref:thm-conj}}), and $a-b\mid P(a)-P(b)$ ({{ref:thm-diff}}); an expression that vanishes when two variables are equal has their difference as a factor ({{ref:thm-multi}}). Odd multiplicity crosses the axis, even multiplicity touches it ({{ref:thm-mult}}). Differences of powers, sums of odd powers and Sophie Germain's identity are built to factor ({{ref:thm-factor}}), and nested radicals denest through the same squares.

### Signals to look for

- A symmetric expression in the roots of a given polynomial: write it in $e_1,\dots,e_n$; do not solve.
- A product $\prod(c-r_i)$ or $\prod(r_i+c)$: it is $\pm\frac{P(\mp c)}{a_n}$ or a value of $P$, by the factored form.
- Higher powers of roots: Newton's identities, or reduce with the equation each root satisfies.
- The same expression applied to every root ($\frac1r$, $r+c$, $r^2$, $e_1-r$): transform the polynomial.
- Values of a polynomial in a pattern: find the related polynomial that vanishes at the given points.
- Integer coefficients and an integer root: $r-b\mid P(b)$; integer roots and Vieta: factor the constant term.
- A root $a+b\sqrt d$ of a rational polynomial: its conjugate is a root too.
- An expression that vanishes when two variables are equal: their difference is a factor; then compare degrees.
- A graph that lies on one side of a line and meets it: double roots.
- $a^4+4b^4$, or a sum that is almost a square: add and subtract the missing square.
- $\sqrt{u\pm2\sqrt v}$: look for $p+q=u$, $pq=v$, and keep the branch nonnegative.

### Where this goes next

Chapter A2.14 divides one polynomial by another. Chapter A2.20 supplies the complex roots that the fundamental theorem counts, conjugate pairs of complex roots, and roots of unity. Chapter A3.3 uses Newton sums and transformed roots strategically, builds interpolating polynomials by Lagrange's formula and finite differences, and locates real roots. Chapter N2.5 returns to $a^n-b^n$ for divisibility.

### Reference cards

- [[vietas-general]] The coefficients as the elementary symmetric sums of the roots.
- [[newtons-sums]] Power sums of the roots, found from the coefficients.
- [[root-transformations]] Shifting, scaling, reversing or squaring the roots by changing the polynomial.
- [[lagrange-interpolation]] A polynomial of degree $n$, determined by $n+1$ values.
- [[factor-remainder-theorem]] $P(a)$ as the remainder on division by $x-a$.
- [[sophie-germain]] Sophie Germain's identity, which factors $a^4+4b^4$.
- [[denesting-radicals]] Denesting $\sqrt{a\pm\sqrt b}$ through the square of a sum.`
  },
  items: {
    "open-exp": {
      kind: "checkpoint",
      q: String.raw`Expand $(x-1)(x-2)(x-4)$. What is the coefficient of $x$?`,
      answer: "14",
      solution: String.raw`$(x-1)(x-2)(x-4)=x^3-7x^2+14x-8$. The coefficient of $x$ is $1\cdot2+1\cdot4+2\cdot4=14$, the sum of the products of the roots two at a time; the coefficient of $x^2$ is minus their sum, and the constant is minus their product. Section A2.13.1 proves this for every degree.`
    },
    "c-vieta": {
      kind: "checkpoint",
      q: String.raw`The roots of $2x^3-3x^2+5x-7$ are $r$, $s$, $t$. What is $rs+st+tr$?`,
      answer: "5/2",
      solution: String.raw`By {{ref:thm-vieta}} with $k=2$, $e_2=(-1)^2\frac{a_1}{a_3}=\frac52$. (Also $r+s+t=\frac32$ and $rst=\frac72$.)`
    },
    "ex-amc22": {
      kind: "example", slug: "2022-amc-10a-16",
      title: "A product as a value",
      solution: String.raw`With roots $h$, $\ell$, $w$, the polynomial is $10(x-h)(x-\ell)(x-w)$. The new volume is $(h+2)(\ell+2)(w+2)$. At $x=-2$,
$$\begin{aligned}P(-2)&=10(-2-h)(-2-\ell)(-2-w)\\&=-10(h+2)(\ell+2)(w+2).\end{aligned}$$
And $P(-2)=-80-156-58-6=-300$, so the new volume is $\frac{300}{10}=30$: choice (D). No root was found, and none needed to be. (The roots are $\frac25$, $\frac12$ and $3$, so the new box is $\frac{12}5\times\frac52\times5$; the method did not need them.)`
    },
    "ex-smt13": {
      kind: "example", slug: "2013-smt-general-23",
      title: "Power sums of roots that are not real",
      solution: String.raw`Here $e_1=a+b=7$ and $e_2=ab=17$. The discriminant $49-68$ is negative, so $a$ and $b$ are not real; Vieta does not care. With $p_k=7p_{k-1}-17p_{k-2}$ and $p_0=2$, $p_1=7$:
$$\begin{aligned}p_2&=49-34=15,\\p_3&=7\cdot15-17\cdot7=-14,\\p_4&=7(-14)-17\cdot15=-353.\end{aligned}$$
Equivalently $a^4+b^4=\left(a^2+b^2\right)^2-2(ab)^2=225-578=-353$. A sum of fourth powers is negative because the numbers are not real.`
    },
    "ex-chmmc17": {
      kind: "example", slug: "2017-chmmc-individual-11",
      title: "Two cubics with nearly the same coefficients",
      solution: String.raw`__The roots of the related cubic.__ Let $\alpha=\sqrt[3]{13}$, $\beta=\sqrt[3]{53}$, $\gamma=\sqrt[3]{103}$. The equation is $(x-\alpha)(x-\beta)(x-\gamma)-\frac13=0$. Subtracting a constant changes only the constant term, so $r$, $s$, $t$ have the same $e_1$ and $e_2$ as $\alpha$, $\beta$, $\gamma$, and $e_3(r,s,t)=\alpha\beta\gamma+\frac13$.

__The sum of cubes.__ By {{ref:thm-newton}}, $p_3=e_1^3-3e_1e_2+3e_3$. The same formula for $\alpha,\beta,\gamma$ gives $\alpha^3+\beta^3+\gamma^3$, with $3\alpha\beta\gamma$ in place of $3\left(\alpha\beta\gamma+\frac13\right)$. So
$$\begin{aligned}r^3+s^3+t^3&=\left(\alpha^3+\beta^3+\gamma^3\right)+3\cdot\tfrac13\\&=13+53+103+1=170.\end{aligned}$$`
    },
    "ex-open": {
      kind: "example",
      title: "The numbers the opening promised",
      problem: String.raw`The roots of $x^3-3x+1$ are $a$, $b$, $c$. Find $a^2+b^2+c^2$, $\dfrac1{a^2}+\dfrac1{b^2}+\dfrac1{c^2}$ and $(a+b)(b+c)(c+a)$.`,
      solution: String.raw`The cubic is $x^3+0x^2-3x+1$, so by {{ref:thm-vieta}} $e_1=0$, $e_2=-3$ and $e_3=(-1)^3\cdot1=-1$.

__The squares.__ By {{ref:thm-newton}}, $a^2+b^2+c^2=e_1^2-2e_2=0+6=6$.

__The reciprocals.__ Over the common denominator,
$$\begin{gathered}\frac1a+\frac1b+\frac1c=\frac{ab+bc+ca}{abc}=\frac{e_2}{e_3}=3,\\ \frac1{ab}+\frac1{bc}+\frac1{ca}=\frac{a+b+c}{abc}=\frac{e_1}{e_3}=0.\end{gathered}$$
So $\frac1a$, $\frac1b$, $\frac1c$ are three numbers whose sum is $3$ and whose products two at a time add up to $0$, and the sum of their squares is $3^2-2\cdot0=9$. Those are the two values the opening claimed, found without a single root.

__The product.__ Each factor leaves out one root: $a+b=e_1-c=-c$, and so on. So $(a+b)(b+c)(c+a)=(-c)(-a)(-b)=-abc=1$. In general $(e_1-a)(e_1-b)(e_1-c)=P(e_1)$ for the monic $P$, and here $P(0)=1$. Expanding gives a check: $(a+b)(b+c)(c+a)=e_1e_2-e_3=0-(-1)=1$.`
    },
    "c-sym": {
      kind: "checkpoint",
      q: String.raw`The roots of $x^3-2x^2+3x-5$ are $a$, $b$, $c$. Find $a^2b+a^2c+b^2a+b^2c+c^2a+c^2b$.`,
      answer: "-9",
      solution: String.raw`Here $e_1=2$, $e_2=3$, $e_3=5$. The product $e_1e_2=(a+b+c)(ab+bc+ca)$ has $3\cdot3=9$ terms: the six wanted, and $abc$ three times. So the sum is $e_1e_2-3e_3=6-15=-9$.`
    },
    "p-lehigh04": {
      kind: "practice", slug: "2004-lehigh-math-contest-20",
      answer: "-1/4", prompt: "Enter the exact value.",
      solution: String.raw`$\frac1{ab}+\frac1{ac}+\frac1{bc}=\frac{a+b+c}{abc}$. By {{ref:thm-vieta}}, $a+b+c=2$ and $abc=-8$, so the value is $-\frac14$.`
    },
    "p-lehigh11": {
      kind: "practice", slug: "2011-lehigh-math-contest-22",
      answer: "6", prompt: "Enter $\\alpha$.",
      solution: String.raw`Let the third root be $s$. Vieta: $r+(-r)+s=-\frac\alpha3$, $r(-r)+rs+(-r)s=-r^2=-\frac53$, and $r(-r)s=\frac{10}3$. So $r^2=\frac53$, then $s=-\frac{10}{3r^2}=-2$, and $\alpha=-3s=6$.`
    },
    "p-umd07": {
      kind: "practice", slug: "2007-umd-hsmc-part-i-20",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$e_1=p_1=\frac32$, and $p_2=e_1^2-2e_2$ gives $e_2=\frac12\left(\frac94-\frac32\right)=\frac38$. Then $p_3=e_1^3-3e_1e_2+3e_3$:
$$\tfrac32=\tfrac{27}8-\tfrac{27}{16}+3e_3,$$
so $3e_3=-\frac3{16}$ and $abc=e_3=-\frac1{16}$: choice (B).`
    },
    "p-amc20": {
      kind: "practice", slug: "2020-amc-10a-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Over the common denominator $x^2y^2=4$, the expression is $x+y+\frac{x^5+y^5}{4}$. With $s=4$, $q=-2$, the power sums satisfy $p_k=4p_{k-1}+2p_{k-2}$, from $p_0=2$, $p_1=4$: $p_2=20$, $p_3=88$, $p_4=392$, $p_5=1{,}744$. So the value is $4+436=440$: choice (D).`
    },
    "p-smt22": {
      kind: "practice", slug: "2022-smt-general-11",
      answer: "-286", prompt: "Enter the value.",
      hints: [String.raw`If $x+y$ and $xy$ were known, how would each power sum follow from the two before it? Which of the data could find those two numbers?`],
      solution: String.raw`__Find $s$ and $q$.__ With $s=x+y$, $q=xy$, the power sums satisfy $p_k=sp_{k-1}-qp_{k-2}$ ({{ref:thm-newton}}). For $k=4$ and $k=5$:
$$23=20s-11q,\qquad-25=23s-20q.$$
Eliminating $q$: $20\cdot23-11\cdot(-25)=(400-253)s$, so $735=147s$, $s=5$, and $q=\frac{100-23}{11}=7$. Check against the first data: $s^2-2q=11$ and $s\cdot11-q\cdot5=20$.

__The next power sum.__ $p_6=5\cdot(-25)-7\cdot23=-286$.`
    },
    "c-rev": {
      kind: "checkpoint",
      q: String.raw`The roots of $x^3-3x+1$ are $a$, $b$, $c$. Using the reversed polynomial, find $\frac1a+\frac1b+\frac1c$.`,
      answer: "3",
      solution: String.raw`The constant term is $1\ne0$, so {{ref:thm-transform}} applies: the reciprocals are the roots of $x^3\left(\frac1{x^3}-\frac3x+1\right)=x^3-3x^2+1$, whose roots sum to $3$. (Directly: $\frac{ab+bc+ca}{abc}=\frac{-3}{-1}=3$.)`
    },
    "ex-amc05": {
      kind: "example", slug: "2005-amc-10b-16",
      title: "Doubled roots",
      solution: String.raw`If $r$, $s$ are the roots of $x^2+px+m$, then $2r$, $2s$ are the roots of the scaled polynomial $\left(\frac x2\right)^2+p\cdot\frac x2+m$, that is, of $x^2+2px+4m$ ({{ref:thm-transform}}, part 2, after multiplying by $4$). Both are monic with the same roots, so $m=2p$ and $n=4m=8p$. Hence $\frac np=8$: choice (D).`
    },
    "ex-umd10": {
      kind: "example", slug: "2010-umd-hsmc-part-i-23",
      title: "Reciprocals, then squares",
      solution: String.raw`The reciprocals $\frac1a,\frac1b,\frac1c$ are the roots of the reversed polynomial $x^3-3x^2+0x+1$ (the coefficient $0$ is kept). For it $e_1=3$ and $e_2=0$, so
$$\frac1{a^2}+\frac1{b^2}+\frac1{c^2}=e_1^2-2e_2=9.$$
Choice (E). {{ref:ex-open}} reached the same $9$ by putting the reciprocal sums over the denominator $abc$; the reversed polynomial does that bookkeeping once, and its $e_1$, $e_2$ go straight into Newton's identities.`
    },
    "ex-bmt23": {
      kind: "example", slug: "2023-bmt-algebra-5",
      title: "Sums of two roots",
      solution: String.raw`__Name the transformation.__ Since $p+q+r=2$, the new roots are $2-r$, $2-q$, $2-p$: each is $2$ minus a root. So the new polynomial is a constant times $P(2-x)$, where $P(x)=x^3-2x^2+3x-2023$:
$$P(2-x)=\prod\left((2-x)-p\right)=-\prod\left(x-(2-p)\right),$$
and the monic one is $Q(x)=-P(2-x)$.

__Read off $B-M+T$.__ $Q(-1)=-1+B-M+T$, so $B-M+T=Q(-1)+1=-P(3)+1$. And $P(3)=27-18+9-2023=-2005$, so the answer is $2006$.`
    },
    "p-pumacb16": {
      kind: "practice", slug: "2016-pumac-division-b-algebra-3",
      answer: "73", prompt: "Enter the sum.",
      solution: String.raw`A point $(x,y)$ has new coordinates $(x+20,\,y-16)$. A new $x$-intercept is a point with $y=16$, that is, $x^3-13x^2+40x+9=0$, at new coordinate $x+20$. The three roots of this cubic sum to $13$, so the new intercepts sum to $13+3\cdot20=73$.`
    },
    "p-umd04": {
      kind: "practice", slug: "2004-umd-hsmc-part-i-16",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$r+s=9$, $rs=3$. Then $r^2+s^2=81-6=75$ and $r^2s^2=9$, so the monic quadratic with roots $r^2$, $s^2$ is $X^2-75X+9$: $(b,c)=(-75,9)$, choice (E).`
    },
    "p-lehigh21": {
      kind: "practice", slug: "2021-lehigh-math-contest-15",
      answer: "-416/81", prompt: "Enter the exact value.",
      hints: [String.raw`How is each factor related to the sum of all four roots?`],
      solution: String.raw`The four roots sum to $\frac39=\frac13$, so the factors are $\frac13-r_i$, and their product is $\prod\left(\frac13-r_i\right)=\dfrac{P\left(\frac13\right)}9$. Now
$$P\left(\tfrac13\right)=\tfrac19-\tfrac19-\tfrac{101}9+65-100=-\tfrac{416}9,$$
so the product is $-\frac{416}{81}$.`
    },
    "c-interp": {
      kind: "checkpoint",
      q: String.raw`A polynomial $p$ of degree at most $2$ has $p(0)=1$, $p(1)=2$, $p(2)=5$. What is $p(3)$?`,
      answer: "10",
      solution: String.raw`$x^2+1$ takes these three values, and by {{ref:thm-identity}} it is the only polynomial of degree at most $2$ that does. So $p(3)=10$.`
    },
    "ex-lehigh03": {
      kind: "example", slug: "2003-lehigh-math-contest-15",
      title: "Three values fix a quadratic",
      solution: String.raw`Build $p$ one point at a time, as in the proof of {{ref:thm-identity}}: $p(x)=1+c_1(x-1)+c_2(x-1)(x-2)$. Then $p(2)=1+c_1=2$ gives $c_1=1$, and $p(3)=1+2+2c_2=4$ gives $c_2=\frac12$. So
$$p(5)=1+4+\tfrac12\cdot4\cdot3=11.$$
Solving three linear equations in $a$, $b$, $c$ gives the same $p(x)=\frac12x^2-\frac12x+1$; the step-by-step form avoids the system.`
    },
    "ex-columbus08": {
      kind: "example", slug: "2008-columbus-state-tournament-42",
      title: "A polynomial that vanishes at the data",
      solution: String.raw`__The vanishing polynomial.__ Let $Q(x)=(x+1)f(x)-1$. It has degree $2008$ and $Q(k)=0$ for $k=1,\dots,2008$, so by the factor theorem
$$Q(x)=c(x-1)(x-2)\cdots(x-2008).$$

__The constant.__ At $x=-1$: $Q(-1)=-1$, and $(-2)(-3)\cdots(-2009)=2009!$ (an even number of negative factors). So $c=-\frac1{2009!}$.

__The value.__ At $x=-2$: $Q(-2)=-f(-2)-1$, and $(-3)(-4)\cdots(-2010)=\frac{2010!}2$. So
$$-f(-2)-1=-\frac{2010!}{2\cdot2009!}=-1005,$$
and $f(-2)=1004$: choice (A).`
    },
    "p-cmimc19": {
      kind: "practice", slug: "2019-cmimc-algebra-and-number-theory-3",
      answer: "7/5", prompt: "Enter the exact value.",
      solution: String.raw`Write $P(x)=a+bx+cx^2$. The identity holds for all $x$, so its coefficients match ({{ref:thm-identity}}): $a=P(0)=a$, $b=P(1)=a+b+c$, $c=P(2)=a+2b+4c$. The second gives $a=-c$, then the third gives $b=-c$. So $P(x)=c\left(x^2-x-1\right)$, and $P(3)=5c=7$ gives $c=\frac75$. Then $P(-1)=c(1+1-1)=\frac75$.`
    },
    "p-ahsme99": {
      kind: "practice", slug: "1999-ahsme-17",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$P(x)=(x-19)(x-99)Q(x)+R(x)$ with $R$ of degree at most $1$. At $19$ and $99$, $R(19)=99$ and $R(99)=19$, and by {{ref:thm-identity}} these two values fix $R$: $R(x)=-x+118$, choice (C).`
    },
    "p-bmt22": {
      kind: "practice", slug: "2022-bmt-algebra-6",
      answer: "6723", prompt: "Enter the value.",
      hints: [String.raw`Each datum compares $f$ at two points $6$ apart. What can be said about the polynomial $f(x+6)-f(x)$?`],
      solution: String.raw`__A difference polynomial.__ $g(x)=f(x+6)-f(x)$ has degree $5$, and the data say $g(k)=k^4$ for $k=1,\dots,5$. So $g(x)-x^4$, of degree $5$, vanishes at $1,\dots,5$:
$$\begin{aligned}g(x)&=x^4+c(x-1)(x-2)\\&\qquad\cdot(x-3)(x-4)(x-5).\end{aligned}$$

__Telescope.__ $f(15)-f(-3)=g(9)+g(3)+g(-3)$. The products are $8\cdot7\cdot6\cdot5\cdot4=6{,}720$ at $9$, $0$ at $3$, and $(-4)(-5)(-6)(-7)(-8)=-6{,}720$ at $-3$, so $c$ cancels:
$$\begin{aligned}f(15)-f(-3)&=9^4+3^4+(-3)^4\\&=6{,}561+81+81=6{,}723.\end{aligned}$$`
    },
    "c-rrt": {
      kind: "checkpoint",
      q: String.raw`How many numbers are on the list of candidates that {{ref:thm-rrt}} gives for the rational roots of $2x^3-x^2+5x+3$?`,
      answer: "8",
      solution: String.raw`$p\mid3$ and $q\mid2$: $\pm1,\pm3,\pm\frac12,\pm\frac32$, eight candidates. Testing them, only $-\frac12$ is a root: $2x^3-x^2+5x+3=(2x+1)\left(x^2-x+3\right)$.`
    },
    "ex-amc25b": {
      kind: "example", slug: "2025-amc-12b-8",
      title: "A conjugate root",
      solution: String.raw`The coefficients are integers, so by {{ref:thm-conj}} $4-\sqrt5$ is also a root. The pair has sum $8$ and product $11$, so $x^2-8x+11$ is a factor. The three roots sum to $5$, so the third root is $5-8=-3$, and
$$\begin{aligned}x^3-5x^2+ax+b&=\left(x^2-8x+11\right)(x+3)\\&=x^3-5x^2-13x+33.\end{aligned}$$
So $a+b=20$: choice (C).`
    },
    "ex-amc23b": {
      kind: "example", slug: "2023-amc-12b-14",
      title: "Integer roots from a product",
      solution: String.raw`__The roots.__ If the roots are integers $r$, $s$, $t$, Vieta gives $rst=-6$, and then $a=-(r+s+t)$ and $b=rs+st+tr$ are integers automatically. So we count sets of three distinct integers with product $-6$.

__The count.__ The absolute values multiply to $6$ and are $1$, $1$, $6$ or $1$, $2$, $3$ (the values $1$, $1$, $6$ need $1$ and $-1$ to be distinct). With $\{1,-1,6\}$ the product is $-6$; $\{1,-1,-6\}$ gives $6$. Among signs of $\{1,2,3\}$, an odd number of minus signs: $\{-1,2,3\}$, $\{1,-2,3\}$, $\{1,2,-3\}$, $\{-1,-2,-3\}$. The ordered pair $(a,b)$ depends only on the set of roots, and different sets give different polynomials, so there are $5$ pairs: choice (A).`
    },
    "ex-smt19": {
      kind: "example", slug: "2019-smt-algebra-4",
      title: "A sum of cube roots",
      solution: String.raw`Let $u$, $v$ be the two cube roots and $t=u+v$. Then $u^3+v^3=700$ and $uv=\sqrt[3]{350^2-90^2\cdot15}=\sqrt[3]{1{,}000}=10$. So
$$t^3=u^3+v^3+3uv(u+v)=700+30t.$$
By {{ref:thm-rrt}} an integer root of $t^3-30t-700$ divides $700$, and $t=10$ works: $1{,}000-300-700=0$. The other factor $t^2+10t+70$ has negative discriminant, so $10$ is the only real root, and $t=10$.`
    },
    "p-mmaths15": {
      kind: "practice", slug: "2015-mmaths-individual-3",
      answer: "-3", prompt: "Enter $c$.",
      solution: String.raw`The integer roots have sum $0$ and product $2$. Their absolute values multiply to $2$: $1$, $1$, $2$. Sum $0$ forces $\{-1,-1,2\}$ (or $\{1,1,-2\}$, whose product is $-2$). So $c=e_2=1-2-2=-3$.`
    },
    "p-pumac12": {
      kind: "practice", slug: "2012-pumac-division-b-algebra-3",
      answer: "4", prompt: "Enter the value.",
      solution: String.raw`With $t$ the sum and $uv=\sqrt[3]{26^2-15^2\cdot3}=\sqrt[3]1=1$: $t^3=52+3t$. The rational candidates divide $52$, and $t=4$ works; $t^2+4t+13$ has no real root. So the value is $4$.`
    },
    "pp-irr": {
      kind: "practice", proof: true,
      problem: String.raw`Show that $x=\sqrt2+\sqrt3$ is a root of $x^4-10x^2+1$, and use {{ref:thm-rrt}} to prove that $\sqrt2+\sqrt3$ is irrational.`,
      solution: String.raw`__The polynomial.__ $x^2=5+2\sqrt6$, so $\left(x^2-5\right)^2=24$, that is, $x^4-10x^2+1=0$.

__No rational root.__ The polynomial is monic with integer coefficients, so a rational root is an integer dividing $1$: $\pm1$. But $1-10+1=-8\ne0$. So the polynomial has no rational root, and its root $\sqrt2+\sqrt3$ is irrational.`
    },
    "c-intcoef": {
      kind: "checkpoint",
      q: String.raw`The polynomial $P(x)=\dfrac{x(x+1)}2$ takes an integer value at every integer. Does $a-b$ divide $P(a)-P(b)$ for all integers $a\ne b$?`,
      choices: [String.raw`Yes: $P$ takes integer values at the integers, and that is all the proof uses.`, String.raw`No: integer values at the integers are not enough.`, String.raw`Yes, by part 1: $P(x)-P(a)=(x-a)Q(x)$ for every polynomial.`, String.raw`No: it fails for every pair $a\ne b$.`],
      answer: "B",
      solution: String.raw`$P(3)-P(1)=6-1=5$, which is not a multiple of $3-1=2$. Part 2 needs integer coefficients, because the proof divides each $x^k-a^k$ by $x-a$ coefficient by coefficient. Here the quotient is $Q(x)=\frac{x+a+1}2$, which is not an integer when $x+a$ is even.

The tempting "yes, by part 1" forgets that part 1 says nothing about whether $Q(b)$ is an integer. The divisibility does not fail for every pair either: for $a=1$, $b=0$, $P(1)-P(0)=1$ is a multiple of $1$.`
    },
    "c-p10": {
      kind: "checkpoint",
      q: String.raw`A polynomial $P$ with integer coefficients has $P(3)=5$ and $30<P(10)<40$. Find $P(10)$.`,
      answer: "33",
      solution: String.raw`By {{ref:thm-diff}}, $10-3=7$ divides $P(10)-5$, so $P(10)$ is in the list $\dots,26,33,40,\dots$. Only $33$ lies strictly between $30$ and $40$. Such a $P$ exists: $P(x)=4x-7$ has $P(3)=5$ and $P(10)=33$.`
    },
    "ex-amc11": {
      kind: "example", slug: "2011-amc-12a-20",
      title: "Values that must be multiples",
      solution: String.raw`__Divisibility.__ By {{ref:thm-diff}}, $7-1\mid f(7)-f(1)=f(7)$ and $8-1\mid f(8)$. The only multiple of $6$ strictly between $50$ and $60$ is $54$, and the only multiple of $7$ between $70$ and $80$ is $77$.

__The polynomial.__ $f(x)=(x-1)(ax+d)$ with integers $a$, $d$. Then $6(7a+d)=54$ and $7(8a+d)=77$, so $7a+d=9$ and $8a+d=11$: $a=2$, $d=-5$. So $f(x)=(x-1)(2x-5)$ and $f(100)=99\cdot195=19{,}305$, between $15{,}000$ and $20{,}000$: $k=3$, choice (C).`
    },
    "c-multi": {
      kind: "checkpoint",
      q: String.raw`$x^2(y-z)+y^2(z-x)+z^2(x-y)=c(x-y)(y-z)(z-x)$ for a constant $c$. Find $c$ by choosing values.`,
      answer: "-1",
      solution: String.raw`The left side is $0$ when $x=y$ (it becomes $x^2(x-z)+x^2(z-x)=0$), and likewise for $y=z$ and $z=x$, so by {{ref:thm-multi}} it has the three factors; both sides have degree $3$, so the rest is a constant. At $(x,y,z)=(0,1,2)$: the left side is $0+2-4=-2$ and the product is $(-1)(-1)(2)=2$. So $c=-1$.`
    },
    "ex-pumac12a": {
      kind: "example", slug: "2012-pumac-division-a-algebra-2",
      title: "A sum that is a product",
      solution: String.raw`__The sum over one denominator.__
$$\begin{aligned}&\frac{x-y}z+\frac{y-z}x+\frac{z-x}y\\&\quad=\frac{xy(x-y)+yz(y-z)+zx(z-x)}{xyz}.\end{aligned}$$
The numerator vanishes when $x=y$, when $y=z$ and when $z=x$, so it is $c(x-y)(y-z)(z-x)$ with $c$ a constant (degree $3$ on both sides). At $(0,1,2)$ the numerator is $0+2\cdot(-1)+0=-2$ and the product is $2$, so $c=-1$.

__The product.__ So the sum is $-\frac{(x-y)(y-z)(z-x)}{xyz}$, which is minus the product $\frac{x-y}z\cdot\frac{y-z}x\cdot\frac{z-x}y$. The sum is $36$, so the product is $-36$, and the answer is $2012-36=1976$.`
    },
    "p-aime86": {
      kind: "practice", slug: "1986-aime-5",
      answer: "890", prompt: "Enter $n$.",
      solution: String.raw`By {{ref:thm-diff}} with $a=n$ and $b=-10$, $n+10\mid\left(n^3+100\right)-\left((-10)^3+100\right)$, so $n^3+100\equiv-900\pmod{n+10}$. Hence $n+10\mid n^3+100$ exactly when $n+10\mid900$, and the largest $n$ is $900-10=890$.`
    },
    "p-aime25": {
      kind: "practice", slug: "2025-aime-ii-2",
      answer: "49", prompt: "Enter the sum.",
      solution: String.raw`Modulo $n+2$, $n\equiv-2$, so $3(n+3)\left(n^2+9\right)\equiv3\cdot1\cdot13=39$. So $n+2\mid39$ with $n+2\ge3$: $n+2\in\{3,13,39\}$, $n\in\{1,11,37\}$, sum $49$.`
    },
    "p-lehigh00": {
      kind: "practice", slug: "2000-lehigh-math-contest-24",
      answer: "15", prompt: "Enter the value of $x$.",
      solution: String.raw`Let $r$ be an integer root. By {{ref:thm-diff}}, $r-2\mid P(r)-P(2)=-13$ and $r-10\mid-5$. So $r\in\{1,3,-11,15\}$ and $r\in\{5,9,11,15\}$: $r=15$.`
    },
    "p-utah18": {
      kind: "practice", slug: "2018-utah-state-math-contest-senior-35",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`If $r$ is an integer root, then $r-a_i\mid P(r)-P(a_i)=-1$, so $r-a_i=\pm1$ for $i=1,2,3$. Three distinct integers $a_i$ cannot all lie at distance $1$ from $r$; there are only two such integers. So $p$ has no integer root: choice (a).`
    },
    "c-sign": {
      kind: "checkpoint",
      q: String.raw`For how many integers $x$ is $(x+3)(x-1)^2(x-4)<0$?`,
      answer: "5",
      solution: String.raw`At the right end the sign is $+$. Moving left, it changes at $4$ (simple), stays at $1$ (double) and changes at $-3$. So the expression is negative on $(-3,1)$ and $(1,4)$: the integers $-2,-1,0,2,3$, five of them. ($x=1$ gives $0$.)`
    },
    "ex-amc10b23": {
      kind: "example", slug: "2023-amc-10b-12",
      title: "A sign chart with many multiplicities",
      solution: String.raw`On $(10,\infty)$, $P$ is positive. Moving left across $k$, the sign changes exactly when the multiplicity $k$ is odd ({{ref:thm-mult}}). So the signs on $(10,\infty)$, $(9,10)$, $(8,9)$, $\dots$, $(1,2)$, $(-\infty,1)$ are
$$+,\ +,\ -,\ -,\ +,\ +,\ -,\ -,\ +,\ +,\ -.$$
Six intervals are positive: choice (C). {{ref:fig:signs}} shows the signs on the number line.

{{fig:signs}}`
    },
    "ex-amc12a10": {
      kind: "example", slug: "2010-amc-12a-21",
      title: "Three double roots",
      solution: String.raw`__The difference has three double roots.__ $D(x)=x^6-10x^5+29x^4-4x^3+ax^2-bx-c$ is never negative and is $0$ at three numbers. Each is a root of even multiplicity ({{ref:thm-mult}}); a degree $6$ polynomial has room for exactly three double roots, so $D(x)=\left(x^3+Ax^2+Bx+C\right)^2$.

__Compare coefficients.__ $\left(x^3+Ax^2+Bx+C\right)^2=x^6+2Ax^5+\left(A^2+2B\right)x^4+(2C+2AB)x^3+\dots$. So $A=-5$, $25+2B=29$ gives $B=2$, and $2C-20=-4$ gives $C=8$.

__The roots.__ $x^3-5x^2+2x+8=(x+1)(x-2)(x-4)$. The largest is $4$: choice (A). Expanding the square gives $a=-76$, $b=-32$, $c=-64$; {{ref:fig:touch-line}} shows the graph resting on the line at the three double roots.

{{fig:touch-line}}`
    },
    "p-lehigh04b": {
      kind: "practice", slug: "2004-lehigh-math-contest-21",
      answer: "4", prompt: "Enter the number of integers.",
      solution: String.raw`The inequality is $n^4-6n^3-n^2+6n<0$, and $n^4-6n^3-n^2+6n=n(n-6)(n-1)(n+1)$. The four simple roots $-1,0,1,6$ give the signs $+,-,+,-,+$ from the left, so the product is negative on $(-1,0)$ and $(1,6)$. The integers are $2,3,4,5$: four.`
    },
    "p-amc10a20": {
      kind: "practice", slug: "2020-amc-10a-17",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$P(n)=0$ at the $100$ squares. Between them, $P(n)<0$ when an odd number of factors are negative, that is, when $n<k^2$ for an odd number of $k$. That happens on $(1,4)$, $(9,16)$, $\dots$, $\left(99^2,100^2\right)$: on $\left(m^2,(m+1)^2\right)$ for odd $m$, which holds $2m$ integers. So the count is $100+\sum_{m\text{ odd}<100}2m=100+2\cdot2500=5100$: choice (E).`
    },
    "p-ahsme99b": {
      kind: "practice", slug: "1999-ahsme-12",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The intersections are the roots of $p-q$. The $x^4$ terms cancel, and $p\ne q$, so $p-q$ is a nonzero polynomial of degree at most $3$, with at most $3$ roots ({{ref:thm-roots}}). Three occur: $p(x)=x^4$ and $q(x)=x^4-x^3+x$ differ by $x^3-x=x(x-1)(x+1)$. Choice (C).`
    },
    "c-germ": {
      kind: "checkpoint",
      q: String.raw`Use the factorization of $x^4+4$ to write $3^4+4=85$ as a product of two integers greater than $1$. What is the smaller one?`,
      answer: "5",
      solution: String.raw`At $x=3$, $x^2-2x+2=5$ and $x^2+2x+2=17$, and $5\cdot17=85$.`
    },
    "ex-ahsme53": {
      kind: "example", slug: "1953-ahsme-18",
      title: "The model factorization",
      solution: String.raw`$x^4+4=\left(x^2+2\right)^2-(2x)^2=\left(x^2-2x+2\right)\left(x^2+2x+2\right)$, so $x^2-2x+2$ is a factor: choice (C). The others fail: $x^4+4$ has no real root, so no linear factor; and dividing by $x^2+2$ or $x^2-4$ leaves the remainder $8$ or $20$.`
    },
    "ex-amc20b": {
      kind: "example", slug: "2020-amc-10b-22",
      title: "A divisor from Sophie Germain",
      solution: String.raw`__The divisor is a factor.__ Write $2^{202}+1=4\left(2^{50}\right)^4+1$, which is $a^4+4b^4$ with $a=1$ and $b=2^{50}$. By {{ref:thm-factor}},
$$\begin{aligned}2^{202}+1&=\left(1-2^{51}+2^{101}\right)\left(1+2^{51}+2^{101}\right).\end{aligned}$$
So $2^{101}+2^{51}+1$ divides $2^{202}+1$.

__The remainder.__ $2^{202}+202=\left(2^{202}+1\right)+201$, and $201$ is smaller than the divisor, so the remainder is $201$: choice (D).`
    },
    "ex-amc11a": {
      kind: "example", slug: "2011-amc-10a-16",
      title: "Denesting both radicals",
      solution: String.raw`For $9\pm6\sqrt2=9\pm2\sqrt{18}$ we want $p+q=9$, $pq=18$: $p=6$, $q=3$. So $9+6\sqrt2=\left(\sqrt6+\sqrt3\right)^2$ and $9-6\sqrt2=\left(\sqrt6-\sqrt3\right)^2$, with $\sqrt6-\sqrt3>0$. The sum is $\left(\sqrt6-\sqrt3\right)+\left(\sqrt6+\sqrt3\right)=2\sqrt6$: choice (B).`
    },
    "ex-branch": {
      kind: "example",
      problem: String.raw`Find every real $x$ with $\sqrt{x+2\sqrt{x-1}}+\sqrt{x-2\sqrt{x-1}}=2$.`,
      title: "The branch decides",
      solution: String.raw`__Denest.__ The domain is $x\ge1$. Let $s=\sqrt{x-1}\ge0$, so $x=s^2+1$ and $x\pm2\sqrt{x-1}=(s\pm1)^2$. Then
$$\begin{aligned}&\sqrt{x+2\sqrt{x-1}}+\sqrt{x-2\sqrt{x-1}}\\&\quad=(s+1)+|s-1|.\end{aligned}$$

__The two branches.__ If $s\ge1$, this is $2s$, which equals $2$ only at $s=1$. If $s\le1$, it is $(s+1)+(1-s)=2$ for every such $s$. So the equation holds exactly when $0\le s\le1$, that is, for every $x$ with $1\le x\le2$.

Writing $\sqrt{(s-1)^2}=s-1$ without the absolute value would give $2s=2$ and only $x=2$: a whole interval of solutions would be lost.`
    },
    "p-ahsme55": {
      kind: "practice", slug: "1955-ahsme-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Add and subtract: $x^4+2x^2+9=\left(x^2+3\right)^2-4x^2=\left(x^2-2x+3\right)\left(x^2+2x+3\right)$. Neither quadratic has a real root, and none of the listed expressions is one of them: (A) and (C) leave remainders $12$ and $24$, (B) and (D) vanish at $-1$, where the quartic is $12$. Choice (E).`
    },
    "p-columbus11": {
      kind: "practice", slug: "2011-columbus-state-tournament-33",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A difference of squares: $N=\left(n^2-4n+4\right)\left(n^2+4n+8\right)=(n-2)^2\left(n^2+4n+8\right)$. The second factor is at least $13$ for $n\ge1$, so $N$ is prime only when $(n-2)^2=1$: $n=1$ gives $13$ and $n=3$ gives $29$, both prime. Two values: choice (D).`
    },
    "p-aime90": {
      kind: "practice", slug: "1990-aime-2",
      answer: "828", prompt: "Enter the value.",
      solution: String.raw`$52\pm6\sqrt{43}=\left(\sqrt{43}\pm3\right)^2$ since $43+9=52$ and $2\cdot3\sqrt{43}=6\sqrt{43}$; and $\sqrt{43}-3>0$. So the expression is $\left(\sqrt{43}+3\right)^3-\left(\sqrt{43}-3\right)^3=2\left(3\cdot43\cdot3+27\right)=828$.`
    },
    "p-gmy20": {
      kind: "practice", slug: "2020-girls-in-math-at-yale-individual-5",
      answer: "-2", prompt: "Enter the value.",
      solution: String.raw`$\sqrt{52}=2\sqrt{13}$, and $14\pm2\sqrt{13}=\left(\sqrt{13}\pm1\right)^2$. Both bases are positive, so the expression is $\left(\sqrt{13}-1\right)-\left(\sqrt{13}+1\right)=-2$.`
    },
    "pp-germ": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $2^{4k+2}+1$ is not prime for any integer $k\ge1$.`,
      solution: String.raw`$2^{4k+2}+1=1+4\left(2^k\right)^4$, which is $a^4+4b^4$ with $a=1$, $b=2^k$. By {{ref:thm-factor}},
$$\begin{aligned}&2^{4k+2}+1\\&\quad=\left(2^{2k+1}-2^{k+1}+1\right)\left(2^{2k+1}+2^{k+1}+1\right).\end{aligned}$$
The smaller factor is $2^{k+1}\left(2^k-1\right)+1\ge2\cdot2\cdot1+1=5$ for $k\ge1$, so both factors exceed $1$ and the number is composite. (For $k=0$ the number is $5$, which is prime: the smaller factor is $1$.)`
    },
    "r-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-number-theory-1",
      answer: "1440", prompt: "Enter $c$.",
      solution: String.raw`With roots $-u$, $-v$, $-w$ for distinct positive integers, $f(1)=1+a+b+c=2015$ and $f(1)=(1+u)(1+v)(1+w)$. Now $2015=5\cdot13\cdot31$, and three distinct factors greater than $1$ must be these primes. So $u,v,w=4,12,30$ and $c=f(0)=uvw=1440$.`
    },
    "r-mbmt24": {
      kind: "practice", slug: "2024-mbmt-upper-algebra-5",
      answer: "240-100sqrt(6)", prompt: "Enter the exact value.",
      hints: [String.raw`What is the sum of the squares of the three roots, and how is it related to the hypotenuse?`],
      solution: String.raw`__The hypotenuse.__ The sides $a$, $b$, $c$ (with $c$ the hypotenuse) satisfy $a^2+b^2+c^2=10^2-2\cdot26=48$ and $a^2+b^2=c^2$, so $2c^2=48$ and $c=2\sqrt6$.

__The product.__ $ab=e_2-c(a+b)=26-2\sqrt6\left(10-2\sqrt6\right)=50-20\sqrt6$, so $abc=100\sqrt6-240$, and $d=-abc=240-100\sqrt6$. (The legs are the roots of $t^2-\left(10-2\sqrt6\right)t+50-20\sqrt6$, which are positive and less than $c$, so the triangle exists.)`
    },
    "r-amc01": {
      kind: "practice", slug: "2001-amc-12-19",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$c=P(0)=2$, so the product of the zeros is $-2$. The mean of the zeros is $-\frac a3=-2$, so $a=6$. The sum of coefficients is $1+6+b+2=-2$, so $b=-11$: choice (A).`
    },
    "r-ahsme67": {
      kind: "practice", slug: "1967-ahsme-35",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write the roots as $m-d$, $m$, $m+d$. Their sum $3m=\frac{144}{64}$ gives $m=\frac34$. Their product $m\left(m^2-d^2\right)=\frac{15}{64}$ gives $\frac9{16}-d^2=\frac5{16}$, so $d=\frac12$ and the difference is $2d=1$: choice (B).`
    },
    "r-amc25": {
      kind: "practice", slug: "2025-amc-12a-19",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The sum is $\sum_{i\ne j}r_i^3r_j^2=p_3p_2-p_5$. Here $e_1=0$, $e_2=k$, $e_3=-1$. By {{ref:thm-newton}}: $p_2=-2k$, $p_3=3e_3=-3$, and $p_5=e_1p_4-e_2p_3+e_3p_2=3k+2k=5k$. So the sum is $6k-5k=k$: choice (E).`
    },
    "r-chmmc18": {
      kind: "practice", slug: "2018-chmmc-individual-12",
      answer: "-67/109", prompt: "Enter the exact value.",
      hints: [String.raw`What is $r^3-2$ equal to, using the equation that $r$ satisfies?`],
      solution: String.raw`__Reduce.__ $r^3=2r-3$, so $r^3-2=2r-5$, and the sum is $\sum\frac1{y_i}$ with $y_i=2r_i-5$.

__Transform.__ The $y_i$ are the roots of the polynomial obtained by substituting $r=\frac{y+5}2$ and multiplying by $8$:
$$\begin{aligned}&(y+5)^3-8(y+5)+24\\&\quad=y^3+15y^2+67y+109.\end{aligned}$$
Then $\sum\frac1{y_i}=\frac{e_2}{e_3}=\frac{67}{-109}=-\frac{67}{109}$.`
    },
    "r-mbmt17": {
      kind: "practice", slug: "2017-mbmt-upper-algebra-4",
      answer: "12", prompt: "Enter the value.",
      solution: String.raw`$x^2=12\pm\sqrt{108}=12\pm6\sqrt3=\left(3\pm\sqrt3\right)^2$ (since $9+3=12$ and $2\cdot3\sqrt3=6\sqrt3$). So the roots are $\pm\left(3+\sqrt3\right)$, $\pm\left(3-\sqrt3\right)$, and in order $a=3+\sqrt3$, $b=3-\sqrt3$, $c=-\left(3-\sqrt3\right)$, $d=-\left(3+\sqrt3\right)$. Then $ab=6$ and $cd=6$, so $ab+cd=12$.`
    },
    "r-chmmc13": {
      kind: "practice", slug: "2013-chmmc-individual-4",
      answer: "3", prompt: "Enter the value.",
      solution: String.raw`Each root satisfies $\alpha^3=1-\alpha$, and $\alpha\ne1$ (since $f(1)=1$). So each fraction is $\frac{1-\alpha}{1-\alpha}=1$, and the sum is $3$. Reduce with the equation before reaching for Vieta.`
    },
    "r-hmmt03": {
      kind: "practice", slug: "2003-hmmt-february-algebra-4",
      answer: "1/2", prompt: "Enter the exact value.",
      solution: String.raw`$1.5+\sqrt2=\frac{3+2\sqrt2}2=\frac{\left(1+\sqrt2\right)^2}2$, so $2\sqrt{1.5+\sqrt2}=\frac{2\left(1+\sqrt2\right)}{\sqrt2}=\sqrt2+2$. The expression is $\sqrt2+2-1.5-\sqrt2=\frac12$.`
    },
    "r-amc03": {
      kind: "practice", slug: "2003-amc-12a-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$e=P(0)=0$, so $P(x)=x\left(x^4+ax^3+bx^2+cx+d\right)$, and the quartic has the other four intercepts as roots: four distinct nonzero numbers. Their product is $d$, which therefore is not $0$: choice (D). The others can be $0$; for example $x(x^2-1)(x^2-4)$ has $a=c=0$.`
    },
    "r-smt20": {
      kind: "practice", slug: "2020-smt-general-15",
      answer: "(5+3sqrt(2))/2", prompt: "Enter the expression.",
      solution: String.raw`$\frac{43}4+\frac{15}{\sqrt2}=\frac{43+30\sqrt2}4$. Denest $43+30\sqrt2=43+2\sqrt{450}$: $p+q=43$, $pq=450$ gives $p=25$, $q=18$, so it is $\left(5+3\sqrt2\right)^2$. The value is $\frac{5+3\sqrt2}2$.`
    },
    "rp-germ": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $n^4+4$ is not prime for any integer $n>1$.`,
      solution: String.raw`$n^4+4=\left(n^2-2n+2\right)\left(n^2+2n+2\right)$ ({{ref:thm-factor}} with $b=1$). The smaller factor is $(n-1)^2+1\ge2$ for $n>1$, and the larger is bigger still, so $n^4+4$ is a product of two integers greater than $1$.`
    },
    "rp-int": {
      kind: "practice", proof: true,
      problem: String.raw`A polynomial $P$ with integer coefficients takes the value $2$ at three different integers $a$, $b$, $c$. Prove that $P(n)\ne3$ for every integer $n$.`,
      solution: String.raw`By {{ref:thm-diff}}, $P(x)-2=(x-a)Q_1(x)$ with $Q_1$ having integer coefficients. At $x=b$, $(b-a)Q_1(b)=0$, so $Q_1(b)=0$ and $Q_1(x)=(x-b)Q_2(x)$, again with integer coefficients; likewise $Q_2(c)=0$. So $P(x)-2=(x-a)(x-b)(x-c)Q(x)$ with $Q$ having integer coefficients, and $Q(n)$ is an integer for every integer $n$. If $P(n)=3$, then $(n-a)(n-b)(n-c)Q(n)=1$, so each of the three integers $n-a$, $n-b$, $n-c$ is $\pm1$. They are different, and only two values are available: a contradiction.`
    },
    "ch-aime87": {
      kind: "practice", slug: "1987-aime-14",
      hints: [String.raw`How does $x^4+324$ factor, and can each factor be written as a square plus a constant?`, String.raw`Which factors of the numerator also appear in the denominator?`],
      answer: "373", prompt: "Enter the value.",
      solution: String.raw`__Factor.__ With $b=3$, $x^4+324=\left(x^2-6x+18\right)\left(x^2+6x+18\right)=\left((x-3)^2+9\right)\left((x+3)^2+9\right)$.

__Telescope.__ Write $g(m)=m^2+9$. The numerator's $x=10,22,34,46,58$ give the factors $g(7)g(13),\ g(19)g(25),\ \dots,\ g(55)g(61)$; the denominator's $x=4,16,28,40,52$ give $g(1)g(7),\ g(13)g(19),\ \dots,\ g(49)g(55)$. Every factor cancels except $g(61)$ above and $g(1)$ below:
$$\frac{g(61)}{g(1)}=\frac{3{,}730}{10}=373.$$`
    },
    "ch-hmmt21": {
      kind: "practice", slug: "2021-hmmt-february-algebra-and-number-theory-4",
      hints: [String.raw`$P(a,a,b)=0$ for all $a$, $b$. With the cyclic symmetry, at which other pairs of equal variables does $P$ vanish?`, String.raw`After the three linear factors, what degree is left, and what does the cyclic symmetry say about it?`],
      answer: "56", prompt: "Enter the value.",
      solution: String.raw`__The factors.__ $P$ vanishes when $x=y$, and by the cyclic symmetry also when $y=z$ and when $z=x$. By {{ref:thm-multi}}, $P=(x-y)R$; at $y=z$ the factor $x-y$ is generally nonzero, so $R$ vanishes when $y=z$, and likewise when $z=x$. So
$$P(x,y,z)=(x-y)(y-z)(z-x)L(x,y,z),$$
with $L$ homogeneous of degree $1$.

__The linear factor.__ The product $(x-y)(y-z)(z-x)$ is unchanged by the cycle $x\to y\to z\to x$, so $L$ is too: $L=\alpha x+\beta y+\gamma z$ with $\alpha=\beta=\gamma$, that is, $L=k(x+y+z)$.

__The values.__ $P(1,2,3)=k(-1)(-1)(2)(6)=12k=1$, so $k=\frac1{12}$. Then $P(2,4,8)=\frac1{12}(-2)(-4)(6)(14)=56$.`
    },
    "ch-smt13": {
      kind: "practice", slug: "2013-smt-algebra-9",
      hints: [String.raw`Over a common denominator, when does the numerator vanish? What does that say about its factors?`],
      answer: "30", prompt: "Enter the value.",
      solution: String.raw`__An identity.__ Over the common denominator $(a-b)(b-c)(c-a)$, the sum is $-\frac N{(a-b)(b-c)(c-a)}$, where $N=a^4(b-c)+b^4(c-a)+c^4(a-b)$. $N$ vanishes when any two variables are equal, so by {{ref:thm-multi}} it is $(a-b)(b-c)(c-a)$ times a symmetric polynomial of degree $2$, which has the form $\lambda\left(a^2+b^2+c^2\right)+\mu(ab+bc+ca)$.

- At $(0,1,2)$: $N=2-16=-14$ and the product is $2$, so $5\lambda+2\mu=-7$.
- At $(0,1,-1)$: $N=-1-1=-2$ and the product is $2$, so $2\lambda-\mu=-1$.

So $\lambda=\mu=-1$, and the sum equals $a^2+b^2+c^2+ab+bc+ca$.

__The values.__ Let $s=\sqrt3+\sqrt5+\sqrt7$. Then $a=s-2\sqrt3$, $b=s-2\sqrt5$, $c=s-2\sqrt7$, so $a+b+c=s$ and
$$\begin{aligned}a^2+b^2+c^2&=3s^2-4s\cdot s+4(3+5+7)\\&=60-s^2.\end{aligned}$$
Then $ab+bc+ca=\frac{s^2-\left(60-s^2\right)}2=s^2-30$, and the sum is $\left(60-s^2\right)+\left(s^2-30\right)=30$.`
    },
    "ch-duke09": {
      kind: "practice", slug: "2009-duke-math-meet-individual-8",
      hints: [String.raw`What does each square contribute once expanded? Which polynomial has the roots $\frac1{r_i}$?`],
      answer: "13", prompt: "Enter the minimum.",
      solution: String.raw`__Expand.__ $\sum\left(r_i+\frac1{r_i}\right)^2=\sum r_i^2+6+\sum\frac1{r_i^2}$, and no root is $0$ since the constant term is $1$.

__Two power sums.__ For $x^3+4x^2-ax+1$: $e_1=-4$, $e_2=-a$, so $\sum r_i^2=16+2a$. The reciprocals are the roots of the reversed polynomial $x^3-ax^2+4x+1$, with $e_1=a$, $e_2=4$, so $\sum\frac1{r_i^2}=a^2-8$.

__Minimize.__ The total is $16+2a+6+a^2-8=(a+1)^2+13$, which is least, $13$, at $a=-1$. The roots need not be real: the question asks only for this symmetric expression, which is $13$ at $a=-1$.`
    },
    "ch-lehigh03": {
      kind: "practice", slug: "2003-lehigh-math-contest-40",
      hints: [String.raw`Which $x$ are possible: what sign must $x$ have, and what does each radicand require?`, String.raw`Which radical is better isolated before squaring? What expression in $x$ then appears twice?`],
      answer: "(1+sqrt(5))/2", prompt: "Enter the exact value.",
      solution: String.raw`__The domain.__ The right side is nonnegative, so $x\ge0$, and $x\ne0$; then $1-\frac1x\ge0$ forces $x\ge1$.

__Square once.__ $x-\sqrt{1-\frac1x}=\sqrt{x-\frac1x}$. Squaring,
$$x^2-2x\sqrt{1-\tfrac1x}+1-\tfrac1x=x-\tfrac1x,$$
so $x^2-x+1=2x\sqrt{1-\frac1x}=2\sqrt{x^2-x}$ (as $x>0$). With $u=x^2-x\ge0$: $u+1=2\sqrt u$, that is, $\left(\sqrt u-1\right)^2=0$, so $x^2-x=1$ and $x=\frac{1+\sqrt5}2$ (the other root is negative).

__Check the branch.__ Squaring can add solutions, so check: at $x=\frac{1+\sqrt5}2$, $x^2=x+1$, so $1-\frac1x=\frac{x-1}x=\frac1{x^2}$ and $x-\frac1x=1$. The right side is $1+\frac1x=x$. So $x=\frac{1+\sqrt5}2$ is the only solution.`
    },
    "ch-amc17b": {
      kind: "practice", slug: "2017-amc-12b-23",
      hints: [String.raw`The three given points lie on a familiar curve. What does $f$ have in common with it?`, String.raw`Where does $f$ meet the line $AB$? Which two roots of that equation are already known?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The form of $f$.__ $f(x)-x^2$ has degree $3$ and vanishes at $2$, $3$, $4$, so $f(x)=x^2+c(x-2)(x-3)(x-4)$ with $c\ne0$.

__The third intersections.__ Line $AB$ is $y=5x-6$, and $x^2-5x+6=(x-2)(x-3)$. So
$$\begin{aligned}&f(x)-(5x-6)\\&\quad=(x-2)(x-3)\left(1+c(x-4)\right),\end{aligned}$$
and $D$ has $x=4-\frac1c$. Likewise line $AC$ ($y=6x-8$) gives $E$ at $x=3-\frac1c$, and line $BC$ ($y=7x-12$) gives $F$ at $x=2-\frac1c$ ({{ref:fig:chords}} shows the case found below).

{{fig:chords}}

__Solve.__ $9-\frac3c=24$ gives $c=-\frac15$, and $f(0)=c(-2)(-3)(-4)=-24c=\frac{24}5$: choice (D).`
    }
  },
  review: { title: "Review Problems", items: ["r-chmmc13", "r-amc01", "r-ahsme67", "r-pumac14", "r-mbmt24", "r-amc25", "r-chmmc18", "r-mbmt17", "r-hmmt03", "r-smt20", "r-amc03", "rp-germ", "rp-int"] },
  challenge: { title: "Challenge Problems", items: ["ch-lehigh03", "ch-smt13", "ch-hmmt21", "ch-duke09", "ch-amc17b", "ch-aime87"] }
};
