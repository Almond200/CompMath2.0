// New curriculum, Algebra III, Chapter A3.6: Advanced Recurrences and Discrete Dynamics
// (algebra-3/A3.6). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.6.md.
// Every number is checked by tools/curriculum/verify/a3_06.py; figures by tools/curriculum/figures/a3_06.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.6"] = {
  title: "Advanced Recurrences and Discrete Dynamics",
  opening: { body: String.raw`Two sequences begin
$$0,\ 1,\ 4,\ 9,\ 16.$$
The first is the squares, $u_n=n^2$, which obey $u_{n+3}=3u_{n+2}-3u_{n+1}+u_n$. The second obeys a different rule of the same length:
$$v_{n+3}=2v_{n+2}+v_{n+1}-6v_n.$$
Each rule is a recurrence of order $3$: it gives each term from the three before it, and it holds from the very first term.

{{item:c-open}}

So five equal terms do not force the sixth to be equal. Is there a number of matching terms that does? Or could two sequences, each with its own rule of order at most $3$, agree for a hundred terms and then part?

{{item:c-open2}}

Section A3.6.2 answers the question with an operator that shifts a sequence one place, and Section A3.6.5 changes one assumption, that the rule holds from the first term, and finds that the answer changes completely.

The chapter builds on recursive sequences (Chapter A2.10), matrix powers (Section A2.21.5), partial fractions (Section A2.14.3) and the orbits of Chapter A3.5. Section A3.6.1 solves first-order recurrences whose coefficients change with $n$. Section A3.6.2 handles repeated roots and proves when matching terms force agreement. Section A3.6.3 turns nonlinear recurrences into linear ones. Section A3.6.4 studies sequences that must repeat, Section A3.6.5 reads recurrences off generating functions, and Section A3.6.6 asks when a sequence converges.

### What you need

- First-order recurrences solved by the fixed point, and second-order ones by the characteristic equation (A2.10.2, A2.10.4).
- Partial fractions with distinct and with repeated factors (A2.14.3, A2.14.4).
- Matrix powers as repeated steps of a recurrence (A2.21.5).
- Orbits, and fractional-linear maps through their fixed points (A3.5.1, A3.5.3).` },
  sections: {
    "A3.6.1": { body: String.raw`### A product as an integrating factor

A first-order linear recurrence has the form
$$x_{n+1}=c_nx_n+d_n.$$
When $c_n$ is a constant, Chapter A2.10 solves it. When $c_n$ changes with $n$, divide by the product of the multipliers so far.

:::theorem normalize | Normalizing by a product | ; integrating factor
Suppose $c_0,c_1,c_2,\ldots$ are all nonzero, and put $P_0=1$ and $P_n=c_0c_1\cdots c_{n-1}$. Then $y_n=\dfrac{x_n}{P_n}$ satisfies $y_{n+1}=y_n+\dfrac{d_n}{P_{n+1}}$, so
$$x_n=P_n\left(x_0+\sum_{k=0}^{n-1}\frac{d_k}{P_{k+1}}\right).$$
:::

__Proof.__ Divide the recurrence by $P_{n+1}=c_nP_n$: $\dfrac{x_{n+1}}{P_{n+1}}=\dfrac{x_n}{P_n}+\dfrac{d_n}{P_{n+1}}$. The new sequence changes by a known amount at each step, so it telescopes. $\square$

In practice one rarely writes $P_n$. Look at the two neighboring coefficients and divide by whatever makes them match. In $na_{n+1}=(n+1)a_n+\cdots$, dividing by $n(n+1)$ gives $\dfrac{a_{n+1}}{n+1}$ on one side and $\dfrac{a_n}n$ on the other: the same expression at neighboring indices.

{{item:e-own-norm}}

### A multiplier that vanishes

The theorem needs every $c_n\ne0$. If $c_k=0$, then $x_{k+1}=d_k$ whatever came before: the sequence forgets its past and restarts from a forced value. Split the index range there, and normalize from $k+1$ on.

{{item:c-restart}}

### Guessing a particular solution

When the multiplier is a constant $c\ne1$ and $d_n$ is a polynomial in $n$, there is a shortcut: a polynomial of the same degree as $d_n$ satisfies the recurrence for a suitable choice of coefficients. Any two solutions differ by a solution of $x_{n+1}=cx_n$, a multiple of $c^n$, so one particular polynomial and one geometric term give everything. Normalizing gives the same answer, but only after summing $\sum k/c^k$.

{{item:e-hmmt02}}

### Recurrences that use the whole history

Some rules use every earlier term, as in $a_n=a_{n-1}+2a_{n-2}+\cdots+(n-1)a_1$. Write the rule at $n$ and at $n-1$ and subtract: most of the history cancels, and a short recurrence is left. Check the first index at which the subtraction is valid, since the rule at $n-1$ must itself make sense.

### Practice

{{item:p-own-norm}}

{{item:p-mmaths21}}

{{item:p-ahsme95}}

{{item:p-amc08}}` },
    "A3.6.2": { body: String.raw`### The shift operator

Let $E$ act on sequences by moving them one place: $(Ex)_n=x_{n+1}$. A polynomial in $E$ acts by combining shifts; for example $\left(E^2-3E+2\right)x$ is the sequence $x_{n+2}-3x_{n+1}+2x_n$. A recurrence
$$x_{n+k}=c_1x_{n+k-1}+\cdots+c_kx_n$$
says exactly that $p(E)x=0$ for the __characteristic polynomial__ $p(X)=X^k-c_1X^{k-1}-\cdots-c_k$. We say that $p$ __kills__ the sequence. Two polynomials in $E$ can be applied in either order with the same result, $p(E)q(E)=q(E)p(E)$, because both are sums of terms $E^iE^j=E^{i+j}$.

:::theorem shift | Shifting past a geometric factor | shift identity
For a number $r$ and a polynomial $P$, $(E-r)$ applied to the sequence $r^nP(n)$ gives $r^{n+1}\bigl(P(n+1)-P(n)\bigr)$.
:::

__Proof.__ $r^{n+1}P(n+1)-r\cdot r^nP(n)=r^{n+1}\bigl(P(n+1)-P(n)\bigr)$.

The difference $P(n+1)-P(n)$ has degree one less than $P$. So $(E-r)^m$ kills $r^nP(n)$ whenever $P$ has degree less than $m$. A root $r$ of multiplicity $m$ in the characteristic polynomial therefore allows the terms $r^n,\ nr^n,\ \ldots,\ n^{m-1}r^n$: this is the extra degree needed at a repeated root, sometimes called __resonance__.

A recurrence of order $k$ gives each term from the previous $k$, so a solution is determined by its first $k$ terms. To find the solution, propose the right form, fit it to the first $k$ terms, and the uniqueness finishes the proof: the formula is a solution with the right start, so it is the solution. $\square$

{{item:e-lehigh02}}

### When matching terms force agreement

:::theorem agree | Agreement from an initial block | agreement theorem
Suppose $u$ is killed by a monic polynomial $p$ of degree $a$ and $v$ by a monic polynomial $q$ of degree $b$, both from the first term on. If $u_n=v_n$ for $n=0,1,\ldots,a+b-1$, then $u_n=v_n$ for every $n$. If $p=q$, the first $a$ terms are enough.
:::

__Proof.__ Let $w=u-v$. Since the polynomials commute,
$$p(E)q(E)w=q(E)\bigl(p(E)u\bigr)-p(E)\bigl(q(E)v\bigr)=0.$$
So $w$ obeys a recurrence of order $a+b$, whose characteristic polynomial $pq$ is monic, and its first $a+b$ terms are $0$. By uniqueness, every term of $w$ is $0$. If $p=q$, then $p(E)w=0$ already, and $a$ zero terms are enough. $\square$

For the opening, $a=b=3$, so six matching terms force agreement, and the opening's two sequences show that five do not. The bound $a+b$ cannot be lowered in general.

{{item:e-stress}}

{{item:c-agree}}

### Finding the recurrence from the data

When a sequence is known to be $Ax^n+By^n$, it obeys a recurrence of order $2$ with unknown coefficients. Four consecutive terms give two equations for those coefficients, and the recurrence then gives every later term, without ever finding $x$, $y$, $A$ or $B$.

{{item:e-hmmt09}}

### Practice

{{item:p-own-res}}

{{item:p-pumac14}}

{{item:p-amc13}}

{{item:p-ahsme92}}

{{item:p-cmimc22}}` },
    "A3.6.3": { body: String.raw`### Substitutions that linearize

Many nonlinear recurrences hide a linear one. Multiplying through by the denominator may show that a product of neighbors changes by a constant. Dividing by the previous term may show that a ratio does. A product rule such as $a_{n+2}=a_na_{n+1}$ becomes linear after taking logarithms, or after writing every term as a power of the first two. A quadratic rule may be squaring in disguise, as in Section A3.5.3.

{{item:e-lehigh18}}

### A conserved relation between neighbors

Suppose that every pair of consecutive terms satisfies the same symmetric quadratic relation
$$a_{n+1}^2-c\,a_na_{n+1}+a_n^2=k.$$
Fix $n$. The relation at the pair $(a_{n-1},a_n)$ and at the pair $(a_n,a_{n+1})$ says that both $a_{n-1}$ and $a_{n+1}$ are roots of
$$t^2-c\,a_nt+\left(a_n^2-k\right)=0.$$

:::theorem neighbors | Two neighbors as two roots | ; conserved quadratic relation
If consecutive terms satisfy $a_{n+1}^2-c\,a_na_{n+1}+a_n^2=k$ and $a_{n-1}\ne a_{n+1}$, then
$$\begin{gathered}a_{n+1}+a_{n-1}=c\,a_n\\\text{and}\quad a_{n+1}a_{n-1}=a_n^2-k.\end{gathered}$$
:::

__Proof.__ The quadratic has the two different roots $a_{n-1}$ and $a_{n+1}$, so their sum and product are given by Vieta's formulas. $\square$

The hypothesis $a_{n-1}\ne a_{n+1}$ matters. The relation alone allows the sequence to step back: $a_{n+1}=a_{n-1}$ satisfies it too. A rule that defines $a_{n+1}$ by the larger root, with a square root, chooses the other root at every step, and that is what turns the relation into the linear recurrence. The same relation runs backwards: given $a_n$ and $a_{n+1}$, the smaller root of the quadratic in $t$ is the term before.

{{item:e-smt25}}

{{item:c-back}}

### Practice

{{item:p-amc8}}

{{item:p-umd19}}

{{item:p-aime08}}

{{item:p-aime05}}` },
    "A3.6.4": { body: String.raw`### Finite states must repeat

A __state__ is whatever information determines the future: for a recurrence of order $3$ it is three consecutive terms. When the terms are residues modulo $m$, there are only finitely many states.

:::theorem repeat | Finite states repeat | ; eventual periodicity
Let $T$ map a finite set $S$ to itself, and let $s_{n+1}=T(s_n)$. Then the sequence is eventually periodic: for some $N$ and $p\ge1$, $s_{n+p}=s_n$ for all $n\ge N$. If $T$ is a bijection, it is periodic from the start.
:::

__Proof.__ Among $s_0,s_1,\ldots,s_{\lvert S\rvert}$ two are equal, say $s_N=s_{N+p}$ with $p\ge1$. Applying $T$ repeatedly gives $s_{n+p}=s_n$ for all $n\ge N$. If $T$ is a bijection, take $N$ as small as possible. If $N\ge1$, then $T(s_{N-1})=s_N=s_{N+p}=T(s_{N+p-1})$, so $s_{N-1}=s_{N+p-1}$, against the choice of $N$. So $N=0$. $\square$

For a recurrence $a_n\equiv c_1a_{n-1}+\cdots+c_ka_{n-k}\pmod m$, the map on states $(a_{n-k},\ldots,a_{n-1})$ is a bijection when the oldest coefficient $c_k$ is invertible modulo $m$: the oldest term can then be recovered from the others. A rule like $a_{n+1}=a_n^2+1$ is not invertible, and its sequence may run along a tail before it enters a cycle.

{{item:e-aime18}}

### An observation is not a state

Often we watch a single term rather than the whole state. The terms repeat whenever the states do, so the period of the terms divides the period of the states; it may be smaller. But two equal terms need not have equal futures, so a repeated term proves nothing by itself.

{{item:c-output}}

### Periods from algebra

Some real recurrences are periodic for every start. The rule $x_n=\dfrac{1+x_{n-1}}{x_{n-2}}$ returns to its first two terms after five steps, and the fractional-linear maps of finite order from Section A3.5.3 give periods $2$, $3$, $4$ and $6$. Compute the terms symbolically until the first two come back.

{{item:e-pumac18}}

### Practice

{{item:p-own-mod}}

{{item:p-ahsme89}}

{{item:p-amc01}}

{{item:p-gimy23}}` },
    "A3.6.5": { body: String.raw`### Formal power series

The __generating function__ of a sequence $a_0,a_1,a_2,\ldots$ is the formal power series $F(x)=a_0+a_1x+a_2x^2+\cdots$. "Formal" means that $x$ is only a placeholder: two series are equal when every coefficient agrees, and no question of convergence arises. Series are multiplied like polynomials; the coefficient of $x^n$ in a product $\left(\sum a_ix^i\right)\left(\sum b_jx^j\right)$ is the finite sum $\sum_{i=0}^na_ib_{n-i}$.

Division works when the constant term is $1$. If $Q(0)=1$ and $P$ is any series, the equation $QF=P$ determines the coefficients of $F$ one at a time: the coefficient of $x^n$ reads $f_n+q_1f_{n-1}+\cdots+q_nf_0=p_n$, and it gives $f_n$ from the earlier ones. So $F=\dfrac PQ$ makes sense with no limits at all.

### Recurrences and denominators

Let $Q(x)=1-c_1x-\cdots-c_kx^k$. The coefficient of $x^n$ in $Q(x)F(x)$ is $a_n-c_1a_{n-1}-\cdots-c_ka_{n-k}$ for $n\ge k$. So the recurrence $a_n=c_1a_{n-1}+\cdots+c_ka_{n-k}$ holds for every $n\ge N$ (with $N\ge k$) exactly when $Q(x)F(x)$ is a polynomial of degree less than $N$. The recurrence may fail for a few early indices; the polynomial $QF$ records those failures.

:::theorem least-order | The least order is the reduced denominator | minimal recurrence
Let $F=\dfrac PQ$ with $P$ and $Q$ polynomials with no common factor and $Q(0)=1$. If $D(0)=1$ and $DF$ is a polynomial, then $Q$ divides $D$. So the least order of a recurrence that the coefficients satisfy from some index on is the degree of $Q$.
:::

__Proof.__ $DF=\dfrac{DP}Q$ is a polynomial, so $Q$ divides $DP$. Since $Q$ has no factor in common with $P$, it divides $D$. A recurrence of order $k$ that holds from some index on gives such a $D$ of degree at most $k$ (its polynomial $1-c_1x-\cdots-c_kx^k$), so $k\ge\deg Q$; and $Q$ itself gives a recurrence of order $\deg Q$. $\square$

The theorem separates two questions. The reduced denominator decides the least order. The numerator decides where the recurrence starts: if $\deg P<\deg Q$, the recurrence of $Q$ holds from the first index at which it makes sense; a larger numerator leaves a __transient__ of early terms that break it.

{{item:e-lehigh12}}

{{item:c-cancel}}

{{item:e-impulse}}

### The opening, with one assumption removed

The agreement theorem assumed that each rule holds from the first term. If a rule is only promised to hold from some unknown index on, no number of matching terms is enough.

{{item:e-own-long}}

### Practice

{{item:p-own-gf}}

{{item:p-own-order}}

{{item:p-bmt18}}

{{item:p-pumac22}}` },
    "A3.6.6": { body: String.raw`### A fixed point is not enough

The recurrence $x_{n+1}=1-x_n$ has the fixed point $\frac12$, and a sequence started there stays there. Started anywhere else, it jumps back and forth forever.

{{item:c-osc}}

### Contraction

For $x_{n+1}=f(x_n)$ with a fixed point $L$, track the error $e_n=x_n-L$. Then $e_{n+1}=f(x_n)-f(L)$. If the terms stay in an interval on which $\lvert f(x)-f(L)\rvert\le\lambda\lvert x-L\rvert$ for a constant $\lambda<1$, then $\lvert e_n\rvert\le\lambda^n\lvert e_0\rvert$, and the sequence converges to $L$. Two checks are needed: the bound on the interval, and that the terms never leave the interval (for a fraction, that the denominator stays away from $0$).

{{fig:cobweb}}

{{item:e-own-phi}}

### Growing and dying modes

A linear recurrence with distinct characteristic roots has solutions $\sum A_ir_i^n$, and as $n$ grows the roots of largest absolute value dominate. A sequence converges when every other mode has $\lvert r\rvert<1$, and the root $1$, if present, supplies the limit. A conserved quantity often finds that limit without solving anything: it equals its value at the start, and also its value in the limit.

{{item:e-amc26}}

The coefficient of a growing mode depends on the starting values, and one choice of start can make it $0$.

{{item:c-kill}}

### Practice

{{item:p-ahsme65}}

{{item:p-duke09}}

{{item:p-bmt22}}` }
  },
  close: { body: String.raw`### What this chapter established

- __Normalizing.__ Dividing $x_{n+1}=c_nx_n+d_n$ by the product of the multipliers turns it into a telescoping sum ({{ref:normalize}}). A multiplier $0$ restarts the sequence from a forced value.
- __Shifts.__ $(E-r)$ lowers the degree of the polynomial in $r^nP(n)$ ({{ref:shift}}), so a root of multiplicity $m$ allows $r^n,\ldots,n^{m-1}r^n$. A solution is determined by its first $k$ terms.
- __Agreement.__ Sequences killed by $p$ and $q$ from the first term agree forever once they agree on $\deg p+\deg q$ terms ({{ref:agree}}), and that number cannot be lowered.
- __Linearizing.__ Products, ratios and logarithms of terms can obey linear rules; a symmetric quadratic relation between neighbors gives $a_{n+1}+a_{n-1}=c\,a_n$ when the neighbors differ ({{ref:neighbors}}).
- __Repetition.__ Finite states repeat, from the start when the update is invertible ({{ref:repeat}}). A repeated term is not a repeated state.
- __Generating functions.__ The reduced denominator gives the least order of a recurrence, and the numerator decides where it starts ({{ref:least-order}}).
- __Convergence.__ A fixed point is not enough; a contraction or dying modes are.

### Signals to look for

- A coefficient that changes with $n$: divide by the product of multipliers.
- A rule that uses every earlier term: subtract the rule at the previous index.
- A square root in a recurrence: square it, look for a relation symmetric in neighbors.
- A recurrence modulo $m$: the state, its number of values, and whether the update can be reversed.
- A sum of $a_nx^n$ for a recurrent sequence: the generating function at a number.

### Where this goes next

Chapter A3.7 sums and multiplies along recurrent sequences, using telescoping like the one that finished the 2025 SMT problem. Chapter A3.9 finds the modes of a cyclic averaging rule, and how fast each one dies, with complex roots of unity.

### Reference cards

- [[first-order-recurrence]] Solving $x_{n+1}=cx_n+d$ and its variants.
- [[linear-recurrence]] Characteristic roots, repeated roots and initial conditions.
- [[periodic-sequences]] Recognizing and using a period.
- [[generating-function-method]] Coefficients and recurrences from rational series.
- [[telescoping]] Sums that collapse.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`The second sequence starts $v_0=0$, $v_1=1$, $v_2=4$ and obeys $v_{n+3}=2v_{n+2}+v_{n+1}-6v_n$. Check that $v_3=9$ and $v_4=16$. What is $v_5$?`,
      answer: "17",
      solution: String.raw`$v_3=2\cdot4+1-0=9$, $v_4=2\cdot9+4-6=16$ and $v_5=2\cdot16+9-6\cdot4=17$. The squares continue with $25$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`Predict: two sequences each obey a recurrence of order at most $3$ from the first term on. How many equal initial terms guarantee that they are equal forever?`,
      choices: [String.raw`Five`, String.raw`Six`, String.raw`Seven`, String.raw`No number of terms is enough`],
      answer: "B",
      solution: String.raw`Six. Section A3.6.2 proves that agreement on $3+3$ terms forces agreement forever ({{ref:agree}}), and the opening shows that five are not enough. If the rules were only promised to hold from some later index, no number would be enough (Section A3.6.5).`
    },
    "e-own-norm": {
      kind: "example",
      title: "Matching neighboring coefficients",
      answer: "100",
      problem: String.raw`A sequence has $a_1=1$ and $na_{n+1}=(n+1)a_n+n(n+1)$ for every $n\ge1$. Find $a_{10}$.`,
      solution: String.raw`__Match the neighbors.__ Divide by $n(n+1)$:
$$\frac{a_{n+1}}{n+1}=\frac{a_n}n+1.$$
So $\dfrac{a_n}n$ increases by $1$ at each step. (This is {{ref:normalize}} with $c_n=\frac{n+1}n$, whose products are $P_n=n$.)

__Telescope.__ $\dfrac{a_n}n=\dfrac{a_1}1+(n-1)=n$, so $a_n=n^2$ and $a_{10}=\boxed{100}$.`
    },
    "c-restart": {
      kind: "checkpoint",
      q: String.raw`A sequence satisfies $x_{n+1}=(n-5)x_n+1$ for every $n\ge0$, but $x_0$ is not known. What is $x_8$?`,
      answer: "5",
      solution: String.raw`At $n=5$ the multiplier is $0$, so $x_6=1$ whatever $x_0$ was. Then $x_7=1\cdot x_6+1=2$ and $x_8=2\cdot x_7+1=5$.`
    },
    "e-hmmt02": {
      kind: "example",
      slug: "2002-hmmt-february-algebra-10",
      solution: String.raw`__A recurrence.__ Work from the inside out: $x_2=2$ and $x_k=k+\frac12x_{k-1}$ for $k\ge3$. The expression is $x_{2002}$.

__A particular solution.__ The multiplier $\frac12$ is constant and $k$ has degree $1$, so try $x_k=\alpha k+\beta$:
$$\alpha k+\beta=k+\tfrac12\bigl(\alpha(k-1)+\beta\bigr).$$
Matching $k$ gives $\alpha=1+\frac\alpha2$, so $\alpha=2$; matching constants gives $\beta=\frac{\beta-2}2$, so $\beta=-2$.

__All solutions.__ Every solution is $2k-2+\dfrac C{2^k}$. At $k=2$, $2=2+\dfrac C4$, so $C=0$ and $x_k=2k-2$ exactly. The value is $x_{2002}=\boxed{4002}$. Normalizing by $2^k$ would give $2^kx_k=8+\sum_{j=3}^kj2^j$, the same answer after a harder sum.`
    },
    "p-ahsme95": {
      kind: "practice",
      slug: "1995-ahsme-27",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`__A recurrence for the row sums.__ Each interior entry of row $n$ is the sum of two neighbors in row $n-1$, so the interior entries add to twice $f(n-1)$ minus the two ends of row $n-1$, which are $n-2$ each. The two ends of row $n$ add $2(n-1)$. So
$$\begin{aligned}f(n)&=2f(n-1)-2(n-2)+2(n-1)\\&=2f(n-1)+2.\end{aligned}$$
__Solve.__ $f(n)+2=2\bigl(f(n-1)+2\bigr)$ and $f(1)=0$, so $f(n)=2^n-2$.

__The remainder.__ $2^{100}\equiv0\pmod4$, and $2^{20}=(2^{10})^2\equiv(-1)^2=1\pmod{25}$ since $2^{10}=1{,}024\equiv-1$, so $2^{100}\equiv1\pmod{25}$. Hence $2^{100}\equiv76\pmod{100}$ and $f(100)\equiv74$, choice $\boxed{\text{(E)}}$.`
    },
    "p-own-norm": {
      kind: "practice",
      title: "A shrinking factor",
      answer: "1/210",
      problem: String.raw`A sequence has $a_1=1$ and $a_{n+1}=\dfrac n{n+2}\,a_n$ for every $n\ge1$. Find $a_{20}$.`,
      solution: String.raw`Multiply by $(n+1)(n+2)$: $(n+1)(n+2)a_{n+1}=n(n+1)a_n$. So $n(n+1)a_n$ never changes, and it equals $1\cdot2\cdot a_1=2$. Then $a_n=\dfrac2{n(n+1)}$ and $a_{20}=\dfrac2{420}=\boxed{\dfrac1{210}}$.`
    },
    "p-amc08": {
      kind: "practice",
      slug: "2008-amc-12b-24",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      hints: [String.raw`What equation says that $B_n$ lies on the curve, and how does it compare with the one for $B_{n+1}$?`],
      solution: String.raw`__The equations.__ Let $A_n=(x_n,0)$ and let $s_n=x_n-x_{n-1}$ be the side of the $n$th triangle. Its top vertex is $B_n=\left(x_{n-1}+\frac{s_n}2,\ \frac{\sqrt3}2s_n\right)$, on $y=\sqrt x$, so
$$\tfrac34s_n^2=x_{n-1}+\tfrac12s_n.$$
__Subtract neighbors.__ The same equation for $n+1$ minus this one, using $x_n-x_{n-1}=s_n$, gives
$$\tfrac34\left(s_{n+1}^2-s_n^2\right)=\tfrac12\left(s_n+s_{n+1}\right).$$
Divide by $s_n+s_{n+1}>0$: $s_{n+1}-s_n=\frac23$. The first equation at $n=1$, with $x_0=0$, gives $s_1=\frac23$. So $s_n=\frac{2n}3$ and $A_0A_n=x_n=\frac{n(n+1)}3$. {{ref:fig:amc08}} shows the first four triangles.

{{fig:amc08}}

$\frac{n(n+1)}3\ge100$ means $n(n+1)\ge300$: $16\cdot17=272$ is too small and $17\cdot18=306$ is enough. The least $n$ is $17$, choice $\boxed{\text{(C)}}$.`
    },
    "p-mmaths21": {
      kind: "practice",
      slug: "2021-mmaths-individual-5",
      answer: "2022",
      hints: [String.raw`How do the rules for $a_{n-1}$ and $a_n$ compare, and from which $n$ on do both hold?`],
      solution: String.raw`__Subtract neighbors.__ For $n\ge3$ both $a_n=\sum_{k=1}^{n-1}(n-k)a_k$ and $a_{n-1}=\sum_{k=1}^{n-2}(n-1-k)a_k$ hold, and subtracting leaves
$$a_n-a_{n-1}=a_{n-1}+\sum_{k=1}^{n-2}a_k=b_{n-1}.$$
At $n=2$ this fails: $a_2=a_1=1$, but $b_1=1$.

__Telescope.__ Adding $a_{m+1}-a_m=b_m$ for $m=2,\ldots,2021$ gives $b_2+\cdots+b_{2021}=a_{2022}-a_2=a_{2022}-1$. Adding $b_1=1$, the whole sum is $a_{2022}$, so $k=\boxed{2022}$.`
    },
    "e-lehigh02": {
      kind: "example",
      slug: "2002-lehigh-math-contest-31",
      solution: String.raw`__The form.__ The characteristic polynomial is $X^3-3X^2+3X-1=(X-1)^3$: the root $1$ with multiplicity $3$. By {{ref:shift}} with $r=1$, every quadratic $An^2+Bn+C$ is killed by $(E-1)^3$, so it solves the recurrence.

__Fit the start.__ $a_0=C=1$, $a_1=A+B+1=3$, $a_2=4A+2B+1=7$. So $A+B=2$ and $2A+B=3$, giving $A=B=1$.

__Uniqueness.__ $n^2+n+1$ solves the recurrence and has the right first three terms, and a recurrence of order $3$ is determined by its first three terms. So $a_n=\boxed{n^2+n+1}$.`
    },
    "e-stress": {
      kind: "example",
      title: "The shortest rule",
      answer: "3",
      problem: String.raw`What is the least order of a linear recurrence with constant coefficients that $u_n=2^n+n$ satisfies for every $n\ge0$?`,
      solution: String.raw`__Order $3$ works.__ $(E-2)$ kills $2^n$ and $(E-1)^2$ kills $n$, so $(E-2)(E-1)^2=E^3-4E^2+5E-2$ kills $u$: $u_{n+3}=4u_{n+2}-5u_{n+1}+2u_n$.

__Order $2$ does not.__ The terms are $1,3,6,11,20$. A rule $u_{n+2}=\alpha u_{n+1}+\beta u_n$ would need $6=3\alpha+\beta$ and $11=6\alpha+3\beta$, so $\alpha=\frac73$ and $\beta=-1$; but then $\frac73\cdot11-6=\frac{59}3\ne20$. Order $1$ fails too ($3=\alpha$ but $6\ne3\cdot3$). The least order is $\boxed{3}$.

__Parts can be shorter.__ With $v_n=2^n-n$, the sum $u_n+v_n=2^{n+1}$ needs only order $1$, and the difference $u_n-v_n=2n$ needs order $2$: it is not geometric (its first term is $0$ and its second is $2$), but $(E-1)^2$ kills it. A recurrence that works is not the same as the shortest one; Section A3.6.5 finds the shortest one directly.`
    },
    "c-agree": {
      kind: "checkpoint",
      q: String.raw`A sequence $u$ obeys a recurrence of order $2$ and a sequence $v$ obeys a different recurrence of order $3$, both from the first term on. How many equal initial terms guarantee $u=v$?`,
      answer: "5",
      solution: String.raw`By {{ref:agree}}, $2+3=5$ equal terms are enough: the difference is killed by a monic polynomial of degree $5$.`
    },
    "e-hmmt09": {
      kind: "example",
      slug: "2009-hmmt-february-algebra-8",
      solution: String.raw`__A recurrence without the roots.__ Let $s_n=ax^n+by^n$. Both $x^n$ and $y^n$ are killed by $(E-x)(E-y)=E^2-pE-q$, where $p=x+y$ and $q=-xy$, so $s_{n+2}=ps_{n+1}+qs_n$.

__Find $p$ and $q$ from the data.__ With $s_1=3$, $s_2=7$, $s_3=16$, $s_4=42$:
$$\begin{aligned}16&=7p+3q,\\ 42&=16p+7q.\end{aligned}$$
Then $p=-14$ and $q=38$.

__The next term.__ $s_5=-14\cdot42+38\cdot16=-588+608=\boxed{20}$.`
    },
    "p-own-res": {
      kind: "practice",
      title: "A repeated root",
      answer: "11264",
      problem: String.raw`A sequence has $a_0=1$, $a_1=4$ and $a_{n+2}=4a_{n+1}-4a_n$. Find $a_{10}$.`,
      solution: String.raw`The characteristic polynomial is $(X-2)^2$, so try $a_n=(A+Bn)2^n$. Then $a_0=A=1$ and $a_1=2(1+B)=4$, so $B=1$ and $a_n=(n+1)2^n$. This solves the recurrence and starts correctly, so it is the sequence: $a_{10}=11\cdot1{,}024=\boxed{11{,}264}$.`
    },
    "p-ahsme92": {
      kind: "practice",
      slug: "1992-ahsme-18",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Every term is a combination of the first two: $a_7=5a_1+8a_2=120$ and $a_8=8a_1+13a_2$. Here $a_1=\dfrac{120-8a_2}5$ must be a positive integer, so $a_2$ is $5$ or $10$; $a_2=5$ gives $a_1=16>a_2$, so $a_2=10$ and $a_1=8$. Then $a_8=64+130=194$, choice $\boxed{\text{(D)}}$.`
    },
    "p-amc13": {
      kind: "practice",
      slug: "2013-amc-10b-21",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`With first terms $a\le b$, the seventh term is $N=5a+8b$. Two sequences with $a<a'$ need $5a+8b=5a'+8b'$, so $5(a'-a)=8(b-b')$: then $a'-a$ is a multiple of $8$ and $b-b'$ the same multiple of $5$. The smallest case is $a'=a+8$, $b'=b-5$, and $a'\le b'$ needs $b\ge a+13$. The least $N$ comes from $a=0$, $b=13$: $N=104$, choice $\boxed{\text{(C)}}$ (the sequences start $0,13$ and $8,8$).`
    },
    "p-pumac14": {
      kind: "practice",
      slug: "2014-pumac-division-b-algebra-5",
      answer: "1048596",
      solution: String.raw`__Guess.__ The rule gives $a_n$ from the two before it, since the coefficient of $a_n$ is $a_{n-2}+1$. From $a_0=1$, $a_1=3$ it gives $a_2=6$, $a_3=11$, $a_4=20$: these are $2^n+n$.

__Check.__ With $a_k=2^k+k$,
$$\begin{aligned}a_na_{n-2}-a_{n-1}^2&=2^{n-2}(n-4)-1,\\ a_n-na_{n-2}&=2^{n-2}(4-n)-n^2+3n,\end{aligned}$$
and the sum is $-n^2+3n-1$, as required.

__Uniqueness.__ Each $a_n$ is determined by $a_{n-1}$ and $a_{n-2}$, because $a_{n-2}+1>0$, so the formula is the sequence: $a_{20}=2^{20}+20=\boxed{1{,}048{,}596}$.`
    },
    "p-cmimc22": {
      kind: "practice",
      slug: "2022-cmimc-combinatorics-and-computer-science-division-1-2",
      answer: "2008",
      hints: [String.raw`How does the difference between consecutive terms change from step to step, and when does it stop being a whole number?`],
      solution: String.raw`__The differences.__ From $a_{k+2}=\frac{a_k+a_{k+1}}2$, $a_{k+2}-a_{k+1}=-\frac12(a_{k+1}-a_k)$. The characteristic roots are $1$ and $-\frac12$, so with $d=a_2-a_1$ the differences are $d,-\frac d2,\frac d4,\ldots$ Every term lies between $a_1$ and $a_2$, and the terms are distinct because the partial sums of these differences are.

__The longest sequences.__ A sequence with $M$ terms has the difference $\dfrac d{(-2)^{M-2}}$, which must be an integer, so $2^{M-2}$ divides $d$. Since $1\le\lvert d\rvert\le2021$, $M-2\le10$. For $M=12$, $\lvert d\rvert=1024$ exactly, and all terms then lie between $a_1$ and $a_2$, so they stay in range.

__Count.__ Pairs with $a_2=a_1+1024\le2022$: $998$; pairs with $a_2=a_1-1024\ge1$: $998$. So $M+N=12+1996=\boxed{2008}$.`
    },
    "e-lehigh18": {
      kind: "example",
      slug: "2018-lehigh-math-contest-30",
      solution: String.raw`__A product that grows steadily.__ Multiply the rule by $a_{k-1}$: with $p_k=a_ka_{k-1}$,
$$p_k=p_{k-1}+4.$$
So $p_k=p_2+4(k-2)=-196+4(k-2)$.

__The first zero.__ As long as $p_k\ne0$, both $a_k$ and $a_{k-1}$ are nonzero, so the next term is defined. The first $k$ with $p_k=0$ is $k=51$, and since $a_{50}\ne0$, it is $a_{51}$ that is $0$. The answer is $\boxed{51}$.`
    },
    "e-smt25": {
      kind: "example",
      slug: "2025-smt-algebra-9",
      solution: String.raw`__Remove the radical.__ $(2a_{n+1}-5a_n)^2=21a_n^2+4$ simplifies to
$$a_{n+1}^2-5a_na_{n+1}+a_n^2=1.$$
The square root is positive, so $a_{n+1}>\frac52a_n>a_n$: the sequence increases, and $a_{n+1}$ is the larger root of $t^2-5a_nt+a_n^2-1$.

__A linear recurrence.__ The relation is symmetric, so for $n\ge2$ both $a_{n-1}$ and $a_{n+1}$ are roots of that quadratic, and they differ because the sequence increases. By {{ref:neighbors}}, $a_{n+1}=5a_n-a_{n-1}$ and $a_{n-1}a_{n+1}=a_n^2-1$. Running backwards, the smaller root at $n=1$ is $a_0=1$ (since $a_2=24$ and $1\cdot24=5^2-1$); so with $a_0=1$ the recurrence holds from $n=1$ on.

__Telescope.__ Using $a_n^2-a_{n-1}a_{n+1}=1$,
$$\frac1{a_na_{n+1}}=\frac{a_n^2-a_{n-1}a_{n+1}}{a_na_{n+1}}=\frac{a_n}{a_{n+1}}-\frac{a_{n-1}}{a_n}.$$
So $\sum_{n=1}^N\dfrac1{a_na_{n+1}}=\dfrac{a_N}{a_{N+1}}-\dfrac{a_0}{a_1}=\dfrac{a_N}{a_{N+1}}-\dfrac15$.

__The limit.__ The characteristic roots of $X^2-5X+1$ are $\lambda=\frac{5+\sqrt{21}}2$ and $\frac1\lambda$, so $a_n=A\lambda^n+B\lambda^{-n}$ with $A>0$, and $\dfrac{a_N}{a_{N+1}}\to\dfrac1\lambda=\dfrac{5-\sqrt{21}}2$. The sum is
$$\frac{5-\sqrt{21}}2-\frac15=\boxed{\dfrac{23-5\sqrt{21}}{10}}.$$
Guessing the limiting ratio from $r=5-\frac1r$ alone would leave open which root, and whether the ratio converges at all; the closed form settles both.`
    },
    "c-back": {
      kind: "checkpoint",
      q: String.raw`An increasing sequence satisfies $a_{n+1}^2-5a_na_{n+1}+a_n^2=1$ for all $n\ge0$, with $a_1=5$ and $a_2=24$. What is $a_0$?`,
      answer: "1",
      solution: String.raw`Both $a_0$ and $a_2$ are roots of $t^2-25t+24=0$, whose roots are $1$ and $24$. The other root is $a_0=1$.`
    },
    "p-amc8": {
      kind: "practice",
      slug: "2023-amc-8-22",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`With first terms $a$ and $b$, the terms are $a$, $b$, $ab$, $ab^2$, $a^2b^3$, $a^3b^5$: the exponents follow the Fibonacci rule. Now $a^3b^5=4000=2^5\cdot5^3$. A factor $5$ in $b$ would put $5^5$ in the product, so $b$ is a power of $2$, and $b^5$ dividing $2^5$ forces $b=1$ or $b=2$. With $b=1$, $a^3=4000$ is not a cube; with $b=2$, $a^3=125$ and $a=5$, choice $\boxed{\text{(D)}}$.`
    },
    "p-umd19": {
      kind: "practice",
      slug: "2019-umd-hsmc-part-i-21",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      hints: [String.raw`Which shift of $a_n$ removes the linear term from the rule?`],
      solution: String.raw`__Complete the square.__ $a_{n-1}^2+a_{n-1}=\left(a_{n-1}+\frac12\right)^2-\frac14$, so $b_n=a_n+\frac12$ satisfies $b_n=b_{n-1}^2-2$, with $b_1=\frac52=2+\frac12$.

__Squaring in disguise.__ If $b=t+\frac1t$, then $b^2-2=t^2+\frac1{t^2}$. Starting from $t=2$, $b_n=2^{2^{n-1}}+2^{-2^{n-1}}$. So
$$a_{10}=2^{512}+2^{-512}-\tfrac12,$$
whose fractional part is $\frac12+2^{-512}$, closest to $0.5$: choice $\boxed{\text{(C)}}$.`
    },
    "p-aime08": {
      kind: "practice",
      slug: "2008-aime-ii-6",
      answer: "561",
      solution: String.raw`__Ratios.__ Divide by $a_{n-1}$: $\dfrac{a_n}{a_{n-1}}=1+\dfrac{a_{n-1}}{a_{n-2}}$. The ratio $r_n=\dfrac{a_n}{a_{n-1}}$ goes up by $1$ each step, with $r_1=1$, so $r_n=n$ and $a_n=n!$.

For $b$, the ratio starts at $3$ and also goes up by $1$, so it is $n+2$ and $b_n=3\cdot4\cdots(n+2)=\dfrac{(n+2)!}2$.

So $\dfrac{b_{32}}{a_{32}}=\dfrac{34!}{2\cdot32!}=\dfrac{33\cdot34}2=\boxed{561}$.`
    },
    "p-aime05": {
      kind: "practice",
      slug: "2005-aime-ii-11",
      answer: "889",
      solution: String.raw`Multiply by $a_k$: $a_{k+1}a_k=a_ka_{k-1}-3$. So the product of neighbors drops by $3$ each step, from $a_0a_1=37\cdot72=2{,}664$. It reaches $a_{m-1}a_m=0$ when $2{,}664-3(m-1)=0$, that is $m=889$; before that every product, and so every term, is nonzero. The answer is $\boxed{889}$.`
    },
    "e-aime18": {
      kind: "example",
      slug: "2018-aime-ii-2",
      solution: String.raw`__The state repeats from the start.__ The state is three consecutive terms, so there are at most $11^3$ states. The oldest term has coefficient $4$, which is invertible modulo $11$, so by {{ref:repeat}} the sequence is periodic from the start.

__Find the period.__ The terms are
$$2,5,8,5,6,10,7,4,7,6,2,5,8,\ldots$$
and the first three come back at index $10$. So $a_n$ depends only on $n$ modulo $10$.

Hence $a_{2018}=a_8=7$, $a_{2020}=a_0=2$, $a_{2022}=a_2=8$, and the product is $\boxed{112}$.`
    },
    "c-output": {
      kind: "checkpoint",
      q: String.raw`The Fibonacci numbers modulo $3$ are $1,1,2,0,2,2,1,0,1,1,\ldots$ (from $a_0=a_1=1$). If $a_m=a_n$, must $a_{m+1}=a_{n+1}$?`,
      choices: [String.raw`Yes: the sequence is periodic.`, String.raw`No: $a_0=a_1$, but $a_1=1$ and $a_2=2$.`, String.raw`Yes, but only when $m$ and $n$ differ by a multiple of $8$.`, String.raw`No: the sequence is not periodic.`],
      answer: "B",
      solution: String.raw`One term is not the state: the state is the pair $(a_n,a_{n+1})$. The terms $a_0$ and $a_1$ are both $1$, but they are followed by $1$ and $2$. The pairs, by contrast, repeat with period $8$.`
    },
    "e-pumac18": {
      kind: "example",
      slug: "2018-pumac-division-a-algebra-3",
      solution: String.raw`__The period.__ Compute symbolically:
$$x_2=\frac{1+x_1}{x_0},\quad x_3=\frac{1+x_0+x_1}{x_0x_1},\quad x_4=\frac{1+x_0}{x_1},$$
and then $x_5=x_0$ and $x_6=x_1$. So the sequence has period $5$, and $x_{2018}=x_3$ since $2018\equiv3\pmod5$. With positive starting terms every later term is positive, so nothing is undefined.

__The equation.__ $\dfrac{1+x_0+x_1}{x_0x_1}=\dfrac1{1{,}000}$ becomes $x_0x_1-1{,}000x_0-1{,}000x_1=1{,}000$, that is
$$(x_0-1{,}000)(x_1-1{,}000)=1{,}000\cdot1{,}001.$$
Both factors are negative only if $x_0,x_1<1{,}000$, and then their product is less than $1{,}000^2$, too small. So both factors are positive divisors, one pair for each divisor of $1{,}001{,}000=2^3\cdot5^3\cdot7\cdot11\cdot13$: there are $4\cdot4\cdot2\cdot2\cdot2=\boxed{128}$ pairs.`
    },
    "p-own-mod": {
      kind: "practice",
      title: "A tail, then a cycle",
      answer: "5",
      problem: String.raw`Let $a_0=0$ and let $a_{n+1}$ be the remainder of $a_n^2+1$ on division by $7$. Find $a_{100}$.`,
      solution: String.raw`The terms are $0,1,2,5,5,5,\ldots$, since $5^2+1=26\equiv5$. So $a_{100}=\boxed{5}$. The update is not invertible ($2^2\equiv5^2\equiv4$, so $2$ and $5$ both go to $5$), which is why the sequence can run along the tail $0,1,2$ and never return to it.`
    },
    "p-ahsme89": {
      kind: "practice",
      slug: "1989-ahsme-10",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`$u_2=-\dfrac1{a+1}$, $u_3=-\dfrac1{1-\frac1{a+1}}=-\dfrac{a+1}a$ and $u_4=-\dfrac1{1-\frac{a+1}a}=a$. The map $u\mapsto-\frac1{u+1}$ has order $3$ (its matrix has $\frac{(a+d)^2}{ad-bc}=1$), so $u_n=a$ exactly when $n\equiv1\pmod3$ for a general $a$. Of the choices, $16$, choice $\boxed{\text{(C)}}$.`
    },
    "p-amc01": {
      kind: "practice",
      slug: "2001-amc-12-25",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__The period.__ The rule is $a_{n+1}=\dfrac{a_n+1}{a_{n-1}}$. From $x$, $2000$:
$$x,\ 2000,\ \frac{2001}x,\ \frac{2001+x}{2000x},\ \frac{1+x}{2000},\ x,\ 2000,\ldots$$
so the sequence has period $5$ and its values are these five.

__Each value equal to $2001$.__ $x=2001$; $\frac{2001}x=2001$ gives $x=1$; $\frac{2001+x}{2000x}=2001$ gives $x=\frac{2001}{4{,}001{,}999}$; $\frac{1+x}{2000}=2001$ gives $x=4{,}001{,}999$. These four values are distinct and positive: choice $\boxed{\text{(D)}}$.`
    },
    "p-gimy23": {
      kind: "practice",
      slug: "2023-girls-in-math-at-yale-individual-10",
      answer: "13",
      hints: [String.raw`What kind of map takes $a_k$ to $a_{k+1}$? If a point that it moves returns after $28$ steps, what does that say about the map?`],
      solution: String.raw`__A fractional-linear map.__ $a_{k+1}=f(a_k)$ with $f(t)=\dfrac1{\ell-t}$, matrix $\begin{pmatrix}0&1\\-1&\ell\end{pmatrix}$, trace $\ell$ and determinant $1$.

__Periodic points force finite order.__ Suppose some $a_1$ that is not a fixed point returns after $28$ steps. If $\ell\ne2$, $f$ has two distinct fixed points (possibly complex); then $f^{28}$ fixes them and $a_1$, three points in all, and a fractional-linear map that fixes three points is the identity. If $\ell=2$, the only fixed point is $1$, and in the coordinate $\dfrac1{t-1}$ the map is a translation (Section A3.5.3), so no other point ever returns. So $f^{28}$ is the identity. Conversely, if $f^{28}$ is the identity and $f$ is not, any real start whose orbit avoids $t=\ell$ (all but countably many) gives a nonconstant sequence of period dividing $28$.

__Which $\ell$.__ With eigenvalues $e^{\pm i\theta}$, $f^{28}$ is the identity exactly when $28\theta$ is a multiple of $\pi$, and then $\ell=2\cos\theta$ with $\theta=\frac{k\pi}{28}$. Positive values of $\ell$ come from $k=1,2,\ldots,13$. These $13$ values are distinct, so the answer is $\boxed{13}$.`
    },
    "e-lehigh12": {
      kind: "example",
      slug: "2012-lehigh-math-contest-23",
      solution: String.raw`__The generating function.__ As formal series, $(1-x-x^2)\sum_{n\ge1}F_nx^n=x$, because the coefficient of $x^n$ on the left is $F_n-F_{n-1}-F_{n-2}=0$ for $n\ge3$, and the first two coefficients are $F_1=1$ and $F_2-F_1=0$. So the series is $\dfrac x{1-x-x^2}$.

__At $x=\frac15$.__ A formal identity says nothing about numbers until the sum converges. Here $F_n\le2^n$, so the terms are at most $\left(\frac25\right)^n$ and the sum $S$ converges. The same computation with numbers, shifting the convergent sum, gives
$$S=\tfrac15+\tfrac1{25}+\tfrac15\left(S-\tfrac15\right)+\tfrac1{25}S,$$
so $S\left(1-\frac15-\frac1{25}\right)=\frac15$ and $S=\boxed{\dfrac5{19}}$, the value of $\dfrac x{1-x-x^2}$ at $\frac15$.`
    },
    "c-cancel": {
      kind: "checkpoint",
      q: String.raw`What is the least order of a recurrence that the coefficients of $\dfrac{1-x}{1-3x+2x^2}$ satisfy from some index on?`,
      answer: "1",
      solution: String.raw`$1-3x+2x^2=(1-x)(1-2x)$, so the series is $\dfrac1{1-2x}$, with coefficients $2^n$. The reduced denominator has degree $1$; by {{ref:least-order}} the least order is $1$, although the unreduced denominator suggests $2$.`
    },
    "e-impulse": {
      kind: "example",
      title: "One changed term",
      answer: "1",
      problem: String.raw`Let $z_0=6$ and $z_n=2^n+n$ for $n\ge1$. Find the least $N$ such that $z_{n+3}=4z_{n+2}-5z_{n+1}+2z_n$ holds for every $n\ge N$.`,
      solution: String.raw`__Generating functions.__ The sequence $u_n=2^n+n$ has generating function $U=\dfrac PQ$ with $Q=(1-2x)(1-x)^2=1-4x+5x^2-2x^3$ and $\deg P<3$, since it satisfies the recurrence of $Q$ from the start (as in {{ref:e-stress}}). Changing $z_0$ from $1$ to $6$ adds $5$: $Z=U+5$, so
$$QZ=P+5Q,$$
a polynomial of degree $3$. The coefficient of $x^3$ in $QZ$, which tests the recurrence at $n=0$, is $5\cdot(-2)=-10\ne0$; every later coefficient is $0$.

__Where the recurrence starts.__ The recurrence fails at $n=0$ ($z_3=11$, but $4\cdot6-5\cdot3+2\cdot6=21$) and holds from $n=1$ on, so $N=\boxed{1}$. The least order is still $3$: $P+5Q$ and $Q$ have no common factor because $P$ and $Q$ have none. One term changed where the recurrence starts, not how long it is.`
    },
    "e-own-long": {
      kind: "example",
      title: "Agreement without a starting index",
      problem: String.raw`For any $N$, give two sequences that each satisfy a recurrence of order $1$ from some index on, agree in their first $N$ terms, and then differ. Which step of the proof of {{ref:agree}} fails?`,
      solution: String.raw`__The sequences.__ Let $u_n=0$ for all $n$, and let $v_n=0$ for $n<N$ and $v_n=1$ for $n\ge N$. Then $u_{n+1}=u_n$ for every $n$, and $v_{n+1}=v_n$ for every $n\ge N$. They agree in the first $N$ terms and differ at index $N$. In generating functions, $V=\dfrac{x^N}{1-x}$: the denominator still has degree $1$, but the numerator has degree $N$, so the recurrence starts only at index $N$.

__The failing step.__ In the proof, $w=u-v$ satisfies $p(E)q(E)w=0$ only for indices from $N$ on. The zero initial block of $w$ lies before that, so the recurrence never connects the block to the later terms, and uniqueness gives nothing. With the starting index unknown, no number of matching terms is enough.`
    },
    "p-own-gf": {
      kind: "practice",
      title: "A coefficient by partial fractions",
      answer: "2047",
      problem: String.raw`Find the coefficient of $x^{10}$ in $\dfrac1{(1-x)(1-2x)}$.`,
      solution: String.raw`$\dfrac1{(1-x)(1-2x)}=\dfrac2{1-2x}-\dfrac1{1-x}$, so the coefficient of $x^n$ is $2^{n+1}-1$. For $n=10$ it is $\boxed{2{,}047}$. (It is also $1+2+\cdots+2^{10}$, the product of the two series.)`
    },
    "p-own-order": {
      kind: "practice",
      title: "Counting modes",
      answer: "3",
      problem: String.raw`What is the least order of a linear recurrence with constant coefficients satisfied by $a_n=n\cdot2^n+3^n$ for every $n\ge0$?`,
      solution: String.raw`The generating function is $\dfrac{2x}{(1-2x)^2}+\dfrac1{1-3x}=\dfrac{1-2x-2x^2}{(1-2x)^2(1-3x)}$. The numerator does not vanish at $x=\frac12$ or $x=\frac13$, so the fraction is reduced and its denominator has degree $3$. By {{ref:least-order}} the least order is $\boxed{3}$.`
    },
    "p-bmt18": {
      kind: "practice",
      slug: "2018-bmt-algebra-8",
      answer: "2018",
      hints: [String.raw`The top of the binomial coefficient falls as the bottom rises. Which generating function collects terms along such a diagonal?`],
      solution: String.raw`__A coefficient.__ $\dfrac1{1-(2x-x^2)}=\sum_ix^i(2-x)^i$, and the coefficient of $x^m$ collects the terms with $i=m-j$ and $x^j$ taken from $(2-x)^i$:
$$\sum_j(-1)^j\binom{m-j}j2^{m-2j}.$$
With $j=k-1$ and $m=2017$, this is exactly the given sum.

__The same series.__ $\dfrac1{1-2x+x^2}=\dfrac1{(1-x)^2}=\sum(m+1)x^m$, so the coefficient of $x^{2017}$ is $\boxed{2018}$. The double root of the denominator is why the answer grows like $m$ instead of geometrically.`
    },
    "p-pumac22": {
      kind: "practice",
      slug: "2022-pumac-division-a-algebra-8",
      answer: "775",
      hints: [String.raw`What does one application of $f$ do to the generating function of a sequence?`],
      solution: String.raw`__One application.__ $\sum_nb_nx^n=\sum_ka_k\sum_n\binom nkx^n=\sum_ka_k\dfrac{x^k}{(1-x)^{k+1}}=\dfrac1{1-x}A\!\left(\dfrac x{1-x}\right)$.

__Many applications.__ By induction, $t$ applications give $\dfrac1{1-tx}A\!\left(\dfrac x{1-tx}\right)$: applying the rule once more to this gives $\dfrac1{1-x}\cdot\dfrac1{1-\frac{tx}{1-x}}A\!\left(\dfrac{x}{1-(t+1)x}\right)=\dfrac1{1-(t+1)x}A\!\left(\dfrac x{1-(t+1)x}\right)$. Reading off coefficients, $t$ applications send $a_n$ to $\sum_k\binom nkt^{n-k}a_k$.

With $t=2022\equiv22\pmod{1000}$ and $F_0,\ldots,F_5=0,1,1,2,3,5$:
$$\begin{aligned}c_5\equiv{}&5\cdot22^4+10\cdot22^3\\&+10\cdot22^2\cdot2+5\cdot22\cdot3+5.\end{aligned}$$
Modulo $1000$ the terms are $280$, $480$, $680$, $330$ and $5$, and their sum is $1775\equiv\boxed{775}$.`
    },
    "c-osc": {
      kind: "checkpoint",
      q: String.raw`Let $x_0=0.3$ and $x_{n+1}=1-x_n$. What happens to $x_n$?`,
      choices: [String.raw`It converges to the fixed point $\frac12$.`, String.raw`It alternates between $0.3$ and $0.7$ forever.`, String.raw`It converges to $0$.`, String.raw`It is constant from some point on.`],
      answer: "B",
      solution: String.raw`$x_1=0.7$ and $x_2=0.3$ again. The error from $\frac12$ changes sign at each step but keeps its size: $x_{n+1}-\frac12=-\left(x_n-\frac12\right)$. A fixed point attracts only if the error shrinks.`
    },
    "e-own-phi": {
      kind: "example",
      title: "Ratios of Fibonacci numbers",
      answer: "9",
      problem: String.raw`Let $x_1=1$ and $x_{n+1}=1+\dfrac1{x_n}$. Show that $x_n$ converges to $\varphi=\frac{1+\sqrt5}2$, and find the least $n$ with $\lvert x_n-\varphi\rvert<\frac1{1{,}000}$.`,
      solution: String.raw`__The terms stay at least $1$.__ $x_1=1$, and if $x_n>0$ then $x_{n+1}=1+\frac1{x_n}>1$. So every denominator is at least $1$.

__Contraction.__ Since $\varphi=1+\frac1\varphi$,
$$x_{n+1}-\varphi=\frac1{x_n}-\frac1\varphi=-\frac{x_n-\varphi}{\varphi x_n},$$
so $\lvert x_{n+1}-\varphi\rvert\le\dfrac{\lvert x_n-\varphi\rvert}\varphi$. The error shrinks by the factor $\frac1\varphi\approx0.618$ at least, and changes sign each time, as {{ref:fig:cobweb}} shows. So $x_n\to\varphi$.

__The exact error.__ By induction $x_n=\dfrac{F_{n+1}}{F_n}$ (with $F_1=F_2=1$), and Cassini's identity $F_{n+1}^2-F_{n+1}F_n-F_n^2=(-1)^n$ gives $(x_n-\varphi)(x_n-\psi)=\dfrac{(-1)^n}{F_n^2}$ with $\psi=\frac{1-\sqrt5}2$. For $n\ge3$, $x_n-\psi$ is between $2.1$ and $2.3$. At $n=8$, $F_8=21$ and the error is about $\dfrac1{441\cdot2.24}\approx\dfrac1{987}$, just too big; at $n=9$, $F_9=34$ and it is about $\dfrac1{2{,}584}$. The least $n$ is $\boxed{9}$.`
    },
    "e-amc26": {
      kind: "example",
      slug: "2026-amc-10b-24",
      solution: String.raw`__A conserved quantity.__ If $a_{n+3}=\frac13(a_n+a_{n+1}+a_{n+2})$, then
$$\begin{aligned}&a_{n+1}+2a_{n+2}+3a_{n+3}\\&\quad=a_{n+1}+2a_{n+2}+(a_n+a_{n+1}+a_{n+2})\\&\quad=a_n+2a_{n+1}+3a_{n+2}.\end{aligned}$$
So $I=a_1+2a_2+3a_3$ never changes.

__The other modes die.__ The characteristic polynomial is $3X^3-X^2-X-1=(X-1)(3X^2+2X+1)$. The roots of $3X^2+2X+1$ have absolute value $\frac1{\sqrt3}$, so those modes shrink by about $0.58$ per step, and the terms approach a constant $L$. In the limit $I=6L$, so $L=\frac I6$.

__Compare.__ The values of $I$ are $14$, $7$, $35$, $33$ and $32$. Choice (C) has the largest limit, ahead of the next by $\frac26$, and after $2025$ steps the dying modes are far smaller than that gap. Choice $\boxed{\text{(C)}}$.`
    },
    "c-kill": {
      kind: "checkpoint",
      q: String.raw`A sequence satisfies $a_{n+2}=5a_{n+1}-6a_n$ with $a_0=1$. For which value of $a_1$ does $\dfrac{a_{n+1}}{a_n}$ tend to $2$ rather than $3$?`,
      answer: "2",
      solution: String.raw`$a_n=A\cdot3^n+B\cdot2^n$ with $A+B=1$. The ratio tends to $3$ unless $A=0$, that is unless $a_n=2^n$, which needs $a_1=2$.`
    },
    "p-ahsme65": {
      kind: "practice",
      slug: "1965-ahsme-36",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`Each perpendicular is a leg of a right triangle whose hypotenuse is the previous perpendicular (see {{ref:fig:ahsme65}}), with the same acute angle between the lines every time, so each length is the previous one times the same ratio. That ratio is $\frac ba$. The lengths are $a,b,\frac{b^2}a,\ldots$, a geometric series with ratio $\frac ba<1$, whose sum is $\dfrac a{1-\frac ba}=\dfrac{a^2}{a-b}$, choice $\boxed{\text{(E)}}$.

{{fig:ahsme65}}`
    },
    "p-bmt22": {
      kind: "practice", slug: "2022-bmt-algebra-9",
      answer: "10",
      hints: [String.raw`The first three terms are tangents of familiar angles. How are the three angles related?`],
      solution: String.raw`__The hidden state.__ The starting terms are $\tan60^\circ$, $\tan(-45^\circ)$ and $\tan15^\circ$, and $15=60-45$. This suggests writing $x_n=\tan\theta_n$ with $\theta_n=\theta_{n-1}+\theta_{n-2}$.

__The rule matches.__ Let $a=\tan\alpha=x_{n-1}$ and $b=\tan\beta=x_{n-2}$, and suppose $x_{n-3}=\tan(\alpha-\beta)$, as the angles say. The addition formulas give
$$\begin{aligned}&\tan(\alpha+\beta)+\tan(\alpha-\beta)\\&=\frac{a+b}{1-ab}+\frac{a-b}{1+ab}=\frac{2a\left(1+b^2\right)}{1-a^2b^2}.\end{aligned}$$
This is the given recurrence, so $x_n=\tan(\alpha+\beta)$ as long as $1-a^2b^2\ne0$. Now $1-a^2b^2=0$ means $ab=1$ or $ab=-1$, that is, $\alpha+\beta$ or $\alpha-\beta$ is $90^\circ$ up to a multiple of $180^\circ$. The angle $\alpha-\beta=\theta_{n-3}$ already has a tangent, so the only way to fail is that $\theta_n=\alpha+\beta$ has none. Then the left side of the recurrence is $0$ and the right side, $2a\left(1+b^2\right)$, is not, so no value of $x_n$ works.

__Running the angles.__ In degrees they are
$$\begin{gathered}60,\ -45,\ 15,\ -30,\ -15,\\-45,\ -60,\ -105,\ -165,\ -270.\end{gathered}$$
The first nine have tangents, and $\tan(-270^\circ)$ is undefined. So $m=10$.`
    },
    "p-duke09": {
      kind: "practice",
      slug: "2009-duke-math-meet-individual-10",
      answer: "20/3",
      hints: [String.raw`With the entries listed from the oldest to the newest, is there a weighted sum of them that a step does not change?`],
      solution: String.raw`__A conserved weighted sum.__ Before each step, give the entry about to be replaced (the oldest) weight $1$, the next weight $2$ and the newest weight $3$. Replacing the oldest entry $p$ by the mean $m=\frac{p+q+r}3$ of the entries $p,q,r$ (oldest to newest) makes $q$ the oldest and $m$ the newest, and
$$\begin{aligned}q+2r+3m&=q+2r+(p+q+r)\\&=p+2q+3r.\end{aligned}$$
So the weighted sum never changes. At the start the oldest is $2$, then $7$, then $8$, so it is $2+14+24=40$.

__The limit.__ All entries tend to $N$, so the weighted sum tends to $6N$. Hence $6N=40$ and $N=\boxed{\dfrac{20}3}$.`
    },
    "r-own-fib": {
      kind: "practice",
      title: "Two distinct roots",
      answer: "341",
      problem: String.raw`A sequence has $a_0=0$, $a_1=1$ and $a_{n+2}=a_{n+1}+2a_n$. Find $a_{10}$.`,
      solution: String.raw`The characteristic roots are $2$ and $-1$, and fitting $a_0$ and $a_1$ gives $a_n=\dfrac{2^n-(-1)^n}3$. So $a_{10}=\dfrac{1{,}024-1}3=\boxed{341}$.`
    },
    "r-own-norm": {
      kind: "practice",
      title: "A forced first step",
      answer: "1023/10",
      problem: String.raw`A sequence satisfies $(n+1)a_{n+1}=na_n+2^n$ for every $n\ge0$, and $a_0$ is not known. Find $a_{10}$.`,
      solution: String.raw`At $n=0$ the multiplier of $a_0$ is $0$, so $a_1=1$ whatever $a_0$ is. Put $b_n=na_n$: then $b_{n+1}=b_n+2^n$ and $b_1=1$, so $b_n=2^n-1$. Hence $a_{10}=\dfrac{1{,}023}{10}$.`
    },
    "r-own-period": {
      kind: "practice",
      title: "Fibonacci numbers modulo 5",
      answer: "20",
      problem: String.raw`Let $F_0=0$, $F_1=1$ and $F_{n+2}=F_{n+1}+F_n$. What is the least $p>0$ such that $F_{n+p}\equiv F_n\pmod5$ for every $n$?`,
      solution: String.raw`Modulo $5$ the terms are $0,1,1,2,3,0,3,\ldots$ The state $(F_5,F_6)\equiv(0,3)$ is $3$ times the state $(F_0,F_1)=(0,1)$, so from there the sequence is $3$ times the original: $F_{n+5}\equiv3F_n$. Hence $F_n\equiv0$ only when $5\mid n$, so a period is a multiple of $5$, and $F_{n+5k}\equiv3^kF_n$. The least $k$ with $3^k\equiv1\pmod5$ is $4$, so $p=\boxed{20}$.`
    },
    "r-ahsme77": {
      kind: "practice",
      slug: "1977-ahsme-13",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`If $a_1=a_2=1$, every term is $1$, a geometric progression. Conversely, if the terms are $a_1r^{n-1}$, then $a_3=a_1a_2$ gives $a_1r^2=a_1\cdot a_1r$, so $r=a_1$, and $a_4=a_2a_3$ gives $a_1r^3=a_1^2r^3$, so $a_1=1$ and then $r=1$. So the progression occurs exactly when $a_1=a_2=1$, choice $\boxed{\text{(E)}}$.`
    },
    "r-bmt20": {
      kind: "practice",
      slug: "2020-bmt-algebra-4",
      answer: "143",
      solution: String.raw`By induction $\varphi^n=F_n\varphi+F_{n-1}$: multiply by $\varphi$ and use $\varphi^2=\varphi+1$. Since $\varphi$ is irrational, $a_n=F_n$ is the only integer that works. So the sum is $F_0+F_1+\cdots+F_{10}=F_{12}-1=\boxed{143}$.`
    },
    "r-lehigh08": {
      kind: "practice",
      slug: "2008-lehigh-math-contest-33",
      answer: "1860495",
      solution: String.raw`Each term is a difference of later ones, $a_n=a_{n+2}-a_{n+1}$, so the sum telescopes: $\sum_{n=1}^{28}a_n=a_{30}-a_2=1860498-3=\boxed{1860495}$.`
    },
    "h-chmmc21": {
      kind: "practice",
      slug: "2021-chmmc-individual-13",
      answer: "1043",
      hints: [String.raw`The multiplier in the rule for $b_j$ changes with $j$. What does {{ref:normalize}} suggest, once $a_j$ is known?`],
      solution: String.raw`__The first sequence.__ $a_j=\prod_{i=2}^ji(n-i+1)\cdot\frac1n=\dfrac{j!\,(n-1)!}{n\,(n-j)!}$. In particular $a_n=\left((n-1)!\right)^2$.

__Normalize the second.__ The multipliers of $b$ are $nj^2$, so by {{ref:normalize}} put $c_j=\dfrac{b_j}{n^j(j!)^2}$. Then
$$c_j-c_{j-1}=\frac{a_j}{n^j(j!)^2}=\frac{(n-1)!}{n^{j+1}\,j!\,(n-j)!}=\frac{\binom nj}{n^{j+2}},$$
and $c_1=\frac1{n^2}$ fits the same formula with $c_0=0$. So $c_n=\dfrac1{n^2}\left(\left(1+\frac1n\right)^n-1\right)$ and
$$b_n=n^n(n!)^2c_n=\left((n-1)!\right)^2\left((n+1)^n-n^n\right).$$
__The remainder.__ So $a_n+b_n=\left((n-1)!\right)^2\left(1+(n+1)^n-n^n\right)$. For $n=2021$, the factor $2020!$ contains the prime $2017$ once, so $m=\left(\dfrac{2020!}{2017}\right)^2\left(1+2022^{2021}-2021^{2021}\right)$. Modulo $2017$: $\dfrac{2020!}{2017}=2016!\cdot2018\cdot2019\cdot2020\equiv(-1)\cdot6=-6$ by Wilson's theorem, and $2022\equiv5$, $2021\equiv4$, with $2021\equiv5\pmod{2016}$ in the exponent, so
$$\begin{aligned}m&\equiv36\left(1+5^5-4^5\right)=36\cdot2102\\&\equiv36\cdot85=3060\equiv\boxed{1043}.\end{aligned}$$`
    },
    "h-lehigh16": {
      kind: "practice",
      slug: "2016-lehigh-math-contest-39",
      answer: "19",
      hints: [String.raw`What does the rule say about the differences of consecutive terms?`],
      solution: String.raw`__The differences.__ Multiply the rule by $a_n-a_{n-1}$ and rearrange: $(a_{n+1}-a_n)(a_n-a_{n-1})=(a_n-a_{n-1})+1$. With $d_n=a_n-a_{n-1}$ this is $d_{n+1}=1+\dfrac1{d_n}$, with $d_1=1$, the recurrence of {{ref:e-own-phi}}. So $d_n=\dfrac{F_{n+1}}{F_n}$.

__The sum.__ $a_{12}=d_1+\cdots+d_{12}=1+2+\frac32+\frac53+\frac85+\cdots+\frac{233}{144}$. The terms from $d_3$ on differ from $\varphi\approx1.618$ by errors that alternate in sign and shrink by a factor of about $\varphi^2\approx2.6$ at each step (the first is $-0.118$), so the ten of them add to $10\varphi-0.08\approx16.10$. Then $a_{12}\approx3+16.10=19.10$, and the closest integer is $\boxed{19}$.`
    },
    "h-aime09a": {
      kind: "practice",
      slug: "2009-aime-i-13",
      answer: "90",
      hints: [String.raw`The terms are integers. How does $a_{n+2}-a_n$ change when $n$ goes up by one?`],
      solution: String.raw`__Differences two apart.__ The rule says $a_{n+2}+a_{n+2}a_{n+1}=a_n+2009$. Subtracting it from the same rule one step later and grouping,
$$(a_{n+3}-a_{n+1})(1+a_{n+2})=a_{n+2}-a_n.$$
So $D_n=a_{n+2}-a_n$ satisfies $D_{n+1}=\dfrac{D_n}{1+a_{n+2}}$.

__They are all $0$.__ If some $D_n\ne0$, then every later $D$ is a nonzero integer at most half the previous one in absolute value, which cannot go on forever. So $a_{n+2}=a_n$ for all $n$: the sequence alternates $a_1,a_2,a_1,\ldots$, and the rule becomes $a_1(1+a_2)=a_1+2009$, that is $a_1a_2=2009=7^2\cdot41$.

__The least sum.__ The factor pairs of $2009$ are $1\cdot2009$, $7\cdot287$ and $41\cdot49$, and the smallest sum is $41+49=\boxed{90}$.`
    },
    "h-aime09b": {
      kind: "practice",
      slug: "2009-aime-ii-14",
      answer: "983",
      hints: [String.raw`How large can $\lvert a_n\rvert$ be, and which familiar pair of functions do $a_n$ and $\sqrt{4^n-a_n^2}$ resemble?`],
      solution: String.raw`__An angle.__ Put $a_n=2^n\sin\theta_n$ with $\theta_n$ in $\left[-\frac\pi2,\frac\pi2\right]$ (the square root shows $\lvert a_n\rvert\le2^n$ by induction). With $\cos\alpha=\frac45$ and $\sin\alpha=\frac35$, the rule becomes
$$\sin\theta_{n+1}=\sin\theta_n\cos\alpha+\lvert\cos\theta_n\rvert\sin\alpha,$$
and $\lvert\cos\theta_n\rvert=\cos\theta_n$, so $\sin\theta_{n+1}=\sin(\theta_n+\alpha)$.

__The angles.__ From $\theta_0=0$ the angle grows to $\alpha$ and $2\alpha\approx73.7^\circ$. One more step gives $\sin3\alpha$, and $3\alpha\approx110.6^\circ$ has the same sine as $180^\circ-3\alpha\approx69.4^\circ$, so $\theta_3=\pi-3\alpha$. Then $\theta_4$ has sine $\sin(\pi-2\alpha)=\sin2\alpha$, so $\theta_4=2\alpha$, and the angle alternates: $\theta_n=2\alpha$ for even $n\ge2$.

Then $a_{10}=2^{10}\sin2\alpha=1{,}024\cdot\frac{24}{25}=983.04$, so the greatest integer is $\boxed{983}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-own-fib", "r-own-norm", "r-own-period", "r-ahsme77", "r-bmt20", "r-lehigh08"] },
  challenge: { title: "Challenge Problems", items: ["h-chmmc21", "h-lehigh16", "h-aime09a", "h-aime09b"] },
  marks: { hard: ["h-aime09a"], veryHard: ["h-aime09b"] }
};
