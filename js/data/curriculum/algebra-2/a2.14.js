// New curriculum, Algebra II, Chapter A2.14: Rational Functions, Partial Fractions and Asymptotic Behavior (algebra-2/A2.14).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.14.md (batch plan:
// curriculum/batches/B10-polynomials-and-rational-functions.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_14.py; the figure by figures/a2_14.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.14"] = {
  title: "Rational Functions, Partial Fractions and Asymptotic Behavior",
  opening: {
    body: String.raw`One function can be written in several ways, and each way answers a different question. Take
$$f(x)=\frac{x^2-1}{x^2-3x+2}.$$

- __Factored,__ it is $\dfrac{(x-1)(x+1)}{(x-1)(x-2)}$. This form shows where $f$ is not defined ($x=1$ and $x=2$), where it is zero ($x=-1$), and that the two missing inputs fail in different ways.
- __Divided,__ it is $1+\dfrac3{x-2}$ for $x\ne1,2$. This form shows what $f$ does far out: it gets close to $1$.
- __Split into simpler fractions,__ a term such as $\dfrac2{k(k+2)}$ becomes $\dfrac1k-\dfrac1{k+2}$, and a long sum of such terms collapses.

{{item:open-hole}}

This chapter is about choosing the form on purpose. It reads holes, zeros, poles and signs from the factored form (A2.14.1), asymptotes and the sketch from the divided form (A2.14.2), and builds partial fractions, first with distinct linear factors (A2.14.3), then with repeated and quadratic ones (A2.14.4). It solves $f(x)=k$ with a parameter to find ranges (A2.14.5) and uses partial fractions to sum series and products (A2.14.6).

### What you need

- Algebraic fractions, rational equations and excluded values (A1.7).
- Polynomial division and the factor theorem (A1.10); a polynomial of degree less than $n$ that vanishes at $n$ points is zero, and the identity principle (A2.13.3); multiplicity and sign charts (A2.13.6).
- Telescoping and infinite geometric series (A1.9.3, A1.9.5).
- The discriminant (A1.5, A2.6.4), AM–GM (A2.11) and induction (A2.9.2).`
  },
  sections: {
    "A2.14.1": {
      body: String.raw`A __rational function__ is a quotient $f(x)=\dfrac{P(x)}{Q(x)}$ of polynomials, with $Q$ not the zero polynomial. Its __domain__ is the set of real $x$ with $Q(x)\ne0$, read from $Q$ as it is given, before anything is canceled.

If $P$ and $Q$ have a common real root $a$, both have the factor $x-a$ (A1.10), and it may be canceled, but only for $x\ne a$. Cancel every common linear factor, as many times as it divides both, and call the result $\dfrac{P_1}{Q_1}$. Then $P_1$ and $Q_1$ have no common real root, and $f(x)=\dfrac{P_1(x)}{Q_1(x)}$ at every $x$ in the domain of $f$. For example $\dfrac{(x-1)^2}{x-1}$ reduces to $x-1$, and $\dfrac{x-1}{(x-1)^2}$ to $\dfrac1{x-1}$; both are undefined at $1$, but in different ways.

:::theorem thm-points | Holes, zeros and poles | rational function
Let $f=\dfrac PQ$ reduce to $\dfrac{P_1}{Q_1}$ as above, and let $a$ be real.

1. If $Q(a)\ne0$, then $a$ is in the domain, and $f(a)=0$ exactly when $P_1(a)=0$: a __zero__ of $f$.
2. If $Q(a)=0$ but $Q_1(a)\ne0$, then $f$ is not defined at $a$, but near $a$ its graph is the graph of $\dfrac{P_1}{Q_1}$ with one point missing: a __hole__ at $\left(a,\dfrac{P_1(a)}{Q_1(a)}\right)$.
3. If $Q_1(a)=0$, then $|f(x)|$ becomes as large as we like for $x$ close to $a$: a __pole__ of $f$, and the line $x=a$ is a __vertical asymptote__.
:::

__Proof.__ Parts 1 and 2 hold because the canceled factors are nonzero at every point of the domain. For part 3, $P_1(a)\ne0$ (there is no common root), and $Q_1(x)=(x-a)^mR(x)$ with $m\ge1$ and $R(a)\ne0$. For any polynomial $h$, $h(x)-h(a)=(x-a)k(x)$ for a polynomial $k$, and $|k(x)|\le K$ for $|x-a|\le1$, where $K$ is the sum of the absolute values of the coefficients of $k$ times $(|a|+1)^{\deg k}$. So $|h(x)-h(a)|\le K|x-a|$ there: a polynomial changes little near a point. Taking $x$ close enough to $a$ makes $|P_1(x)|\ge\frac12|P_1(a)|$ and $|R(x)|\le2|R(a)|$, and then
$$|f(x)|\ge\frac{|P_1(a)|}{4|R(a)|}\cdot\frac1{|x-a|^m},$$
which exceeds any given number when $|x-a|$ is small enough. $\square$

__Signs.__ On the domain, $\dfrac{P_1}{Q_1}=\dfrac{P_1Q_1}{Q_1^2}$ has the sign of the polynomial $P_1Q_1$. So the sign chart of Section A2.13.6 applies to the product: the sign changes at a zero or a pole of odd multiplicity and not at one of even multiplicity. To solve $\dfrac{P}{Q}>0$, do not multiply by $Q$, whose sign varies; read the sign of $P_1Q_1$ and remove the excluded points.

{{item:c-hole}}

{{item:ex-ahsme66}}

{{item:ex-ahsme69}}

### Practice

{{item:p-utah11}}

{{item:p-ahsme59}}

{{item:p-utah12}}

{{item:pp-hole}}`
    },
    "A2.14.2": {
      body: String.raw`Division (A1.10) gives polynomials $S$ and $R$ with $P=SQ+R$ and $\deg R<\deg Q$ (or $R=0$). So
$$\frac{P(x)}{Q(x)}=S(x)+\frac{R(x)}{Q(x)}.$$
The fraction $\dfrac RQ$, whose numerator has lower degree than its denominator, is __proper__. The point of the divided form is that a proper fraction is small far out.

:::theorem thm-small | A proper fraction is small far out | proper rational function
If $\deg R<\deg Q$, there are numbers $C$ and $M$ such that $\left|\dfrac{R(x)}{Q(x)}\right|\le\dfrac C{|x|}$ for every $|x|\ge M$. So $\dfrac{R(x)}{Q(x)}$ becomes as small as we like as $|x|$ grows.
:::

__Proof.__ Write $Q(x)=q_mx^m+\dots+q_0$ with $q_m\ne0$. Let $B$ be the sum of $|q_0|,\dots,|q_{m-1}|$ and $D$ the sum of the absolute values of the coefficients of $R$. For $|x|\ge1$ every power $|x|^j$ with $j\le m-1$ is at most $|x|^{m-1}$, so $|R(x)|\le D|x|^{m-1}$ and $\left|Q(x)-q_mx^m\right|\le B|x|^{m-1}$. If also $|x|\ge\dfrac{2B}{|q_m|}$, then $B|x|^{m-1}\le\frac12|q_m||x|^m$, so $|Q(x)|\ge\frac12|q_m||x|^m$. Hence for $|x|\ge M=\max\left(1,\dfrac{2B}{|q_m|}\right)$,
$$\left|\frac{R(x)}{Q(x)}\right|\le\frac{D|x|^{m-1}}{\frac12|q_m||x|^m}=\frac{2D}{|q_m|}\cdot\frac1{|x|}.\qquad\square$$

So far out, the graph of $f$ is close to the graph of $S$, its __asymptote__. The degrees decide its kind:

- $\deg P<\deg Q$: $S=0$, the horizontal asymptote $y=0$.
- $\deg P=\deg Q$: $S$ is the ratio of the leading coefficients, a horizontal asymptote.
- $\deg P=\deg Q+1$: $S$ is linear, a __slant asymptote__.
- $\deg P\ge\deg Q+2$: $S$ has degree $2$ or more, and the graph follows that polynomial's curve.

The sign of $\dfrac{R(x)}{Q(x)}$ for large $x$ says on which side of the asymptote the graph lies. Unlike a vertical asymptote, a horizontal or slant asymptote can be crossed: the graph meets $y=S(x)$ exactly where $R(x)=0$.

{{item:c-cross}}

{{item:ex-sketch}}

{{item:ex-utah11}}

{{item:ex-amc26}}

### Practice

{{item:p-utah12b}}

{{item:p-duke18}}

{{item:pp-asym}}`
    },
    "A2.14.3": {
      body: String.raw`Adding fractions combines them over a common denominator. __Partial fractions__ go the other way: they split a fraction into simpler ones, such as
$$\frac1{x(x+1)}=\frac1x-\frac1{x+1}.$$
When the denominator is a product of different linear factors, the split always exists, and there is a quick way to find it.

:::theorem thm-pf | Partial fractions with distinct linear factors | ; partial fractions
Let $a_1,\dots,a_n$ be different numbers and $P$ a polynomial of degree less than $n$. There are unique numbers $A_1,\dots,A_n$ such that, for every $x$ other than the $a_i$,
$$\begin{aligned}&\frac{P(x)}{(x-a_1)(x-a_2)\cdots(x-a_n)}\\&\quad=\frac{A_1}{x-a_1}+\dots+\frac{A_n}{x-a_n},\end{aligned}$$
namely
$$A_i=\frac{P(a_i)}{\prod_{j\ne i}(a_i-a_j)}.$$
:::

__Proof.__ Let $Q(x)=\prod_j(x-a_j)$ and $Q_i(x)=\prod_{j\ne i}(x-a_j)$, the product with the factor $x-a_i$ left out. Multiplying by $Q(x)$, the identity says $P(x)=\sum_iA_iQ_i(x)$ for every $x$ other than the $a_i$. Both sides are polynomials, so by the identity principle (A2.13.3) this is the same as $P=\sum_iA_iQ_i$ as polynomials.

__Uniqueness.__ At $x=a_i$ every $Q_k$ with $k\ne i$ contains the factor $x-a_i$ and vanishes, so $P(a_i)=A_iQ_i(a_i)$. Since $Q_i(a_i)=\prod_{j\ne i}(a_i-a_j)\ne0$, this forces the stated value of $A_i$.

__Existence.__ With these $A_i$, the polynomial $\sum_iA_iQ_i-P$ has degree less than $n$ and vanishes at the $n$ different numbers $a_1,\dots,a_n$, so it is the zero polynomial (A2.13.3). $\square$

The formula is the __cover-up rule__: to find the numerator over $x-a_i$, cover that factor in the denominator and put $x=a_i$ into what is left. A factor such as $2x-3$ works the same way: cover it and put $x=\frac32$ into the rest. Two cautions. The numerator must have lower degree than the denominator; if it does not, divide first (A2.14.2). And the factors must be different; a repeated factor needs the next section.

{{item:c-cover}}

{{item:ex-ahsme66b}}

{{item:ex-amc19}}

### Practice

{{item:p-ahsme56}}

{{item:p-ahsme67}}

{{item:pp-cover}}

{{item:pp-sum0}}`
    },
    "A2.14.4": {
      body: String.raw`The fraction $\dfrac1{x(x+1)^2}$ is not $\dfrac Ax+\dfrac B{x+1}$ for any numbers $A$, $B$: that sum is $\dfrac{A(x+1)+Bx}{x(x+1)}$, and it equals $\dfrac1{x(x+1)^2}$ only if $\left(A(x+1)+Bx\right)(x+1)=1$ for every $x$, which no linear numerator can do (the left side is $0$ at $x=-1$). A repeated factor needs one term for each power.

:::theorem thm-pf2 | Partial fractions with repeated factors | ; repeated factor
Let $\dfrac PQ$ be proper and $Q(x)=(x-a_1)^{m_1}\cdots(x-a_r)^{m_r}$ with different $a_i$. Then $\dfrac PQ$ is a sum of terms $\dfrac{A}{(x-a_i)^j}$ with $1\le j\le m_i$: one constant for each power of each factor. The top constant for $x-a_i$, over $(x-a_i)^{m_i}$, is $\dfrac{P(a_i)}{T_i(a_i)}$, where $T_i=\dfrac{Q}{(x-a_i)^{m_i}}$.
:::

__Proof.__ Suppose $Q=(x-a)^mT$ with $T(a)\ne0$, and put $A=\dfrac{P(a)}{T(a)}$. Then $P-AT$ vanishes at $a$, so $P-AT=(x-a)P_2$ for a polynomial $P_2$ (A1.10), and
$$\frac PQ=\frac A{(x-a)^m}+\frac{P_2}{(x-a)^{m-1}T}.$$
The new fraction is proper: $\deg P_2<\max(\deg P,\deg T)\le\deg Q-1$. Its denominator has one factor $x-a$ fewer. Repeating the step $m$ times removes $x-a$, and then the other factors in turn, until a constant denominator is left with a numerator of degree less than $0$, that is, $0$. $\square$

The constants are unique too. Multiply any such sum by $Q$ and put $x=a_i$: every term vanishes except the one over $(x-a_i)^{m_i}$, so its constant must be $\dfrac{P(a_i)}{T_i(a_i)}$. Removing that term leaves a fraction with one factor fewer, whose constants are forced in the same way. In practice the top constant comes from the cover-up rule (cover the whole power), and the others from comparing coefficients or from a few convenient values of $x$.

For example, write $\dfrac1{x(x+1)^2}=\dfrac Ax+\dfrac B{x+1}+\dfrac C{(x+1)^2}$, that is, $1=A(x+1)^2+Bx(x+1)+Cx$. Covering $x$ and putting $x=0$ gives $A=1$; covering $(x+1)^2$ and putting $x=-1$ gives $C=-1$; the coefficients of $x^2$ give $A+B=0$, so $B=-1$:
$$\frac1{x(x+1)^2}=\frac1x-\frac1{x+1}-\frac1{(x+1)^2}.$$
At $x=1$ both sides are $\frac14$.

{{item:c-rep}}

### Quadratic factors with no real root

A factor such as $x^2+1$ has no real root, so it cannot be split into real linear factors. Over it we put a __linear__ numerator: try
$$\frac{2x+1}{x\left(x^2+1\right)}=\frac Ax+\frac{Bx+C}{x^2+1},$$
that is, $2x+1=A\left(x^2+1\right)+(Bx+C)x$. At $x=0$, $A=1$. The coefficients of $x^2$ give $A+B=0$, so $B=-1$, and those of $x$ give $C=2$:
$$\frac{2x+1}{x\left(x^2+1\right)}=\frac1x+\frac{2-x}{x^2+1}.$$
Such a form always exists, with a linear numerator over each power of a quadratic factor; we do not prove that here, and we do not need to. Whenever the comparison of coefficients has a solution, recombining the fractions proves that the decomposition is right, and that check is a complete proof for the fraction at hand. With complex numbers (A2.20), $x^2+1=(x-i)(x+i)$ and the cover-up rule works again; that is a different representation, not a requirement.

Often the useful split is shorter than the full decomposition. When the denominator is a product of two factors whose difference is a multiple of the numerator, one subtraction does everything:
$$\frac{F-G}{FG}=\frac1G-\frac1F.$$
For instance $n^4+n^2+1=\left(n^2+1\right)^2-n^2=\left(n^2-n+1\right)\left(n^2+n+1\right)$, and the two factors differ by $2n$.

{{item:ex-pumac23}}

{{item:ex-lehigh19}}

### Practice

{{item:p-umd16}}

{{item:p-lehigh21}}

{{item:pp-rep}}`
    },
    "A2.14.5": {
      body: String.raw`To solve $\dfrac{P(x)}{Q(x)}=k$, clear the denominator and keep the excluded inputs: the equation is $P(x)-kQ(x)=0$ together with $Q(x)\ne0$. When the fraction is in lowest terms, the second condition looks after itself.

:::theorem thm-range | The values of a rational function | range of a rational function
Let $f=\dfrac PQ$, where $P$ and $Q$ have no common real root. A number $k$ is a value of $f$ exactly when the polynomial $P(x)-kQ(x)$ has a real root, and every real root of it is in the domain of $f$.
:::

__Proof.__ If $f(x_0)=k$, then $Q(x_0)\ne0$ and $P(x_0)-kQ(x_0)=0$. Conversely, if $P(x_0)=kQ(x_0)$ and $Q(x_0)=0$, then $P(x_0)=0$ too, a common root; so $Q(x_0)\ne0$ and $f(x_0)=k$. $\square$

If the fraction is not in lowest terms, reduce it first and treat the hole separately. Usually $P-kQ$ has degree $\max(\deg P,\deg Q)$, but its leading coefficient can vanish for one special $k$: the ratio of the leading coefficients when $\deg P=\deg Q$, and $k=0$ when $\deg P<\deg Q$. At that $k$ the __degree drops__, and the equation must be solved again in its lower degree.

__The range of $\dfrac x{x^2+1}$, two ways.__ By {{ref:thm-range}}, $k$ is a value when $kx^2-x+k=0$ has a real root. For $k=0$ the degree drops and $x=0$ is a root, so $0$ is a value. For $k\ne0$ the quadratic has a real root exactly when $1-4k^2\ge0$. So the range is $\left[-\frac12,\frac12\right]$. For the bound alone, AM–GM (A2.11) is quicker: $x^2+1\ge2|x|$, so $\left|\dfrac x{x^2+1}\right|\le\dfrac12$, with equality at $x=\pm1$. The discriminant gives the whole range at once; AM–GM gives the bound and where it is reached.

__How many preimages.__ The same equation counts solutions. Here $k=0$ has one preimage (the degree dropped), $k=\pm\frac12$ have one each (a double root), every other $k$ between them has two, and every $k$ outside has none.

{{item:c-range}}

{{item:c-holeval}}

{{item:ex-pumac08}}

{{item:ex-amc02}}

### Practice

{{item:p-smt13}}

{{item:pp-one}}

{{item:pp-amgm}}`
    },
    "A2.14.6": {
      body: String.raw`A partial fraction decomposition turns each term of a sum into a difference, and a sum of differences collapses. Volume I telescoped sums whose differences were visible (A1.9.3). Here the difference must first be found, and its two parts may be several steps apart.

:::theorem thm-tele | Telescoping at a gap | ; telescoping at a gap
For any function $g$ on the positive integers and any positive integers $N$ and $d$,
$$\begin{aligned}&\sum_{k=1}^{N}\left(g(k)-g(k+d)\right)\\&\quad=g(1)+\dots+g(d)\\&\qquad-g(N+1)-\dots-g(N+d).\end{aligned}$$
If $g(k)$ becomes as small as we like as $k$ grows, the infinite sum is $g(1)+g(2)+\dots+g(d)$.
:::

__Proof.__ The left side is $\sum_{k=1}^{N}g(k)-\sum_{k=d+1}^{N+d}g(k)$. Subtracting the right side leaves
$$\begin{aligned}&\sum_{k=1}^{N}g(k)+\sum_{k=N+1}^{N+d}g(k)-\sum_{k=1}^{d}g(k)-\sum_{k=d+1}^{N+d}g(k)\\&\quad=\sum_{k=1}^{N+d}g(k)-\sum_{k=1}^{N+d}g(k)=0.\end{aligned}$$
For the infinite sum, the partial sums differ from $g(1)+\dots+g(d)$ by the $d$ terms $g(N+1),\dots,g(N+d)$, which become as small as we like; that is what the infinite sum means (A1.9.5). $\square$

A gap of $d$ leaves $d$ terms at each end. By {{ref:thm-small}}, any proper rational $g$ becomes small, so the infinite sums of this chapter are the first $d$ values of $g$. The common decompositions:

- $\dfrac1{k(k+d)}=\dfrac1d\left(\dfrac1k-\dfrac1{k+d}\right)$: a gap of $d$.
- $\dfrac1{k(k+1)(k+2)}=\dfrac12\left(\dfrac1{k(k+1)}-\dfrac1{(k+1)(k+2)}\right)$: group the factors so that $g$ is itself a product, with a gap of one. More factors work the same way.
- A product $\prod\dfrac{g(k+d)}{g(k)}$ telescopes too, to $\dfrac{g(N+1)\cdots g(N+d)}{g(1)\cdots g(d)}$.

{{item:c-tele}}

{{item:ex-lehigh21}}

{{item:ex-smt12}}

A telescoped sum is also a closed form, and a closed form found this way can be proved directly by induction (A2.9.2), with no decomposition at all; {{ref:pp-ind}} asks for that.

### Practice

{{item:p-arml12}}

{{item:p-pumac18}}

{{item:p-ahsme77}}

{{item:p-amc25}}

{{item:pp-ind}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

The domain of $\dfrac PQ$ is read before canceling; after canceling, a root of the denominator alone is a pole, and a canceled root is a hole ({{ref:thm-points}}). The sign of $\dfrac{P_1}{Q_1}$ is the sign of $P_1Q_1$. Division writes $\dfrac PQ=S+\dfrac RQ$ with a proper fraction that is small far out ({{ref:thm-small}}), so $S$ is the asymptote; the sign of $\dfrac RQ$ says from which side the graph approaches, and the graph crosses $S$ where $R=0$. A proper fraction over distinct linear factors splits uniquely, by the cover-up rule ({{ref:thm-pf}}); repeated factors need every power ({{ref:thm-pf2}}), and quadratic factors without real roots take linear numerators. A number $k$ is a value of a fraction in lowest terms when $P-kQ$ has a real root ({{ref:thm-range}}), with special care where the degree drops. A sum of differences at a gap $d$ leaves $d$ terms at each end ({{ref:thm-tele}}).

### Signals to look for

- An equation or inequality with a variable denominator: record the excluded values first; read signs from the product, never multiply by the denominator.
- "Large $|x|$", an asymptote, or when a fraction is an integer: divide first.
- A fraction with a product of different linear factors below: cover up.
- Unknown roots in the denominator but a symmetric question: cover up, then Vieta (A2.13.1).
- A sum of $\dfrac1{\text{product}}$ terms: decompose and look for the gap.
- Quadratic factors whose difference is the numerator: one subtraction, $\dfrac{F-G}{FG}=\dfrac1G-\dfrac1F$.
- The range of a rational function, or how many solutions $f(x)=k$ has: turn it into a polynomial in $x$ with parameter $k$; watch for the $k$ that drops the degree. For a single bound, try AM–GM.

### Where this goes next

Chapter C2.8 uses partial fractions on generating functions, where a fraction such as $\dfrac1{(1-x)(1-2x)}$ splits into geometric series. Chapter A2.15 begins trigonometry, whose multiple-angle identities lead back to polynomial and rational relations. Chapter A3.7 returns to harder sums: factorial and trigonometric telescoping and double sums.

### Reference cards

- [[sign-chart]] The sign of a rational function, read from its factors.
- [[polynomial-division]] Dividing the numerator by the denominator, which gives the asymptote.
- [[partial-fractions]] Splitting a proper fraction over the factors of its denominator.
- [[telescoping]] Sums of differences that leave a few terms at each end.
- [[am-gm]] AM–GM, for a single bound on the values of a fraction.`
  },
  items: {
    "open-hole": {
      kind: "checkpoint",
      q: String.raw`$\dfrac{x^2-1}{x^2-3x+2}$ and $\dfrac{x+1}{x-2}$ are equal wherever both are defined. At which $x$ is the second defined but the first not?`,
      answer: "1",
      solution: String.raw`The first is undefined where $x^2-3x+2=(x-1)(x-2)=0$, at $1$ and $2$; the second only at $2$. So they differ at $x=1$, where the second gives $-2$ and the first gives nothing: its graph has a hole there.`
    },
    "c-hole": {
      kind: "checkpoint",
      q: String.raw`The graph of $y=\dfrac{x^2-1}{x^2-3x+2}$ has a hole. What is its $y$-coordinate?`,
      answer: "-2",
      solution: String.raw`The factor $x-1$ cancels, leaving $\dfrac{x+1}{x-2}$, whose denominator is not $0$ at $x=1$. By {{ref:thm-points}}, part 2, the hole is at $\left(1,\frac{2}{-1}\right)=(1,-2)$. The other root of the denominator, $2$, is a pole.`
    },
    "ex-ahsme66": {
      kind: "example", slug: "1966-ahsme-5",
      title: "Cancel only after recording the domain",
      solution: String.raw`The left side is defined when $x^2-5x=x(x-5)\ne0$, that is, for $x\ne0,5$. There it is $\dfrac{2x(x-5)}{x(x-5)}=2$. So the equation says $2=x-3$, that is, $x=5$, which is excluded. There are no solutions: choice (A).

The tempting answer (B) comes from canceling first and forgetting where the canceled factor was zero. The graph of the left side is the line $y=2$ with holes at $x=0$ and $x=5$, and the line $y=x-3$ passes through the hole at $(5,2)$.`
    },
    "ex-ahsme69": {
      kind: "example", slug: "1969-ahsme-14",
      title: "A sign chart for a quotient",
      solution: String.raw`$\dfrac{x^2-4}{x^2-1}=\dfrac{(x-2)(x+2)}{(x-1)(x+1)}$ has no common factor. Its sign is the sign of the product $(x-2)(x+2)(x-1)(x+1)$, which is positive for large $x$ and changes sign at each of the four simple roots $2$, $1$, $-1$, $-2$. So the fraction is positive for $x>2$, negative on $(1,2)$, positive on $(-1,1)$, negative on $(-2,-1)$ and positive for $x<-2$: choice (A).

Check $x=0$: $\frac{-4}{-1}=4>0$, so $(-1,1)$ belongs, which rules out the choices that leave it out. Multiplying both sides by $x^2-1$ would have lost exactly this interval, where $x^2-1<0$.`
    },
    "p-utah11": {
      kind: "practice", slug: "2011-utah-state-math-contest-junior-9",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The right side is defined for $x^2-12x=x(x-12)\ne0$, and there it equals $\dfrac{4x(x-12)}{x(x-12)}=4$. So $\frac{x+8}5=4$, that is, $x=12$, which is excluded. No solutions: choice (a).`
    },
    "p-ahsme59": {
      kind: "practice", slug: "1959-ahsme-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Factor everything and invert the divisor:
$$\frac{(x-1)(x-2)}{(x-2)(x-3)}\cdot\frac{(x-3)(x-4)}{(x-1)(x-4)}=1,$$
for every $x$ at which the expression is defined ($x\ne1,2,3,4$). Choice (D).`
    },
    "p-utah12": {
      kind: "practice", slug: "2012-utah-state-math-contest-junior-22",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$x-\frac3x-2=\dfrac{x^2-2x-3}x=\dfrac{(x-3)(x+1)}x$. Its sign is that of $x(x-3)(x+1)$: positive for $x>3$, then changing at $3$, $0$ and $-1$. So it is positive on $(3,\infty)$ and $(-1,0)$: choice (a). Multiplying by $x$ without regard to its sign would give $x^2-2x-3>0$ and the wrong set $(-\infty,-1)\cup(3,\infty)$.`
    },
    "pp-hole": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac{x^3-4x}{x^2-x-2}$. Its graph has one hole. Find the $y$-coordinate of the hole.`,
      answer: "8/3", prompt: "Enter the exact value.",
      solution: String.raw`$f(x)=\dfrac{x(x-2)(x+2)}{(x-2)(x+1)}$. The factor $x-2$ cancels, leaving $\dfrac{x(x+2)}{x+1}$, which is defined at $2$. So the hole is at $\left(2,\frac{2\cdot4}{3}\right)$: its $y$-coordinate is $\frac83$. The other root of the denominator, $-1$, is a pole, and the zeros are $0$ and $-2$.`
    },
    "c-cross": {
      kind: "checkpoint",
      q: String.raw`The graph of $y=\dfrac{2x^2+3x}{x^2+1}$ has the horizontal asymptote $y=2$. At which $x$ does it cross the asymptote?`,
      answer: "2/3",
      solution: String.raw`Division gives $\dfrac{2x^2+3x}{x^2+1}=2+\dfrac{3x-2}{x^2+1}$, so the graph meets $y=2$ where $3x-2=0$, at $x=\frac23$ ({{ref:fig:c-cross}}). For large positive $x$ the graph is above the asymptote ($3x-2>0$), and for large negative $x$ below it.

{{fig:c-cross}}`
    },
    "ex-sketch": {
      kind: "example",
      problem: String.raw`Sketch the graph of $f(x)=\dfrac{x^3-2x-1}{x^2-x-2}$: its domain, holes, zeros, poles, asymptotes, and which values it takes.`,
      title: "A sketch from two forms",
      solution: String.raw`__Factor.__ The numerator vanishes at $x=-1$, so $x^3-2x-1=(x+1)\left(x^2-x-1\right)$; the denominator is $(x+1)(x-2)$. The domain is $x\ne-1,2$, and
$$f(x)=\frac{x^2-x-1}{x-2}\qquad(x\ne-1,2).$$
By {{ref:thm-points}} there is a hole at $x=-1$, at height $\frac{1+1-1}{-3}=-\frac13$; a pole at $2$; and zeros where $x^2-x-1=0$, at $\frac{1\pm\sqrt5}2$. The pole is simple, so the sign changes there: $f$ is large and positive just right of $2$ and large and negative just left of it.

__Divide.__ $x^2-x-1=(x-2)(x+1)+1$, so
$$f(x)=x+1+\frac1{x-2}.$$
The slant asymptote is $y=x+1$ ({{ref:thm-small}}). The difference $f(x)-(x+1)=\frac1{x-2}$ is never $0$, so the graph never crosses the asymptote; it is below it for $x<2$ and above it for $x>2$.

__The turning points without calculus.__ Put $u=x-2$, so $f=u+\frac1u+3$. For $u>0$, AM–GM gives $u+\frac1u\ge2$, so $f\ge5$, with equality at $u=1$, $x=3$. For $u<0$, the same bound for $-u$ gives $u+\frac1u\le-2$, so $f\le1$, with equality at $x=1$. The right branch has a lowest point $(3,5)$ and the left branch a highest point $(1,1)$; no value strictly between $1$ and $5$ is taken. {{ref:fig:sketch}} shows the result; the $y$-intercept is $f(0)=\frac12$.

{{fig:sketch}}`
    },
    "ex-utah11": {
      kind: "example", slug: "2011-utah-state-math-contest-senior-38",
      title: "The slant asymptote is the quotient",
      solution: String.raw`Divide: $5x^2-11=(x-3)(5x+15)+34$, so $f(x)=5x+15+\dfrac{34}{x-3}$. The proper part becomes small far out ({{ref:thm-small}}), so the slant asymptote is $y=5x+15$. Then $m^2+b=25+15=40$: choice (c). Only the quotient matters; the remainder $34$ says that the graph is above the asymptote for large $x$.`
    },
    "ex-amc26": {
      kind: "example", slug: "2026-amc-10b-6",
      title: "Divide to see when a fraction is an integer",
      solution: String.raw`Divide: $n^2-1=(n+2)(n-2)+3$, so
$$\frac{n^2-1}{n+2}=n-2+\frac3{n+2}.$$
For an integer $n$ the value is an integer exactly when $\frac3{n+2}$ is, that is, when $n+2$ is one of $\pm1,\pm3$: $n=-1,-3,1,-5$. The values are $0$, $-8$, $0$, $-8$. Four integers: choice (C).

The division moved the problem from a quadratic over a linear to a constant over a linear, which has only finitely many integer values: the remainder does the work.`
    },
    "p-utah12b": {
      kind: "practice", slug: "2012-utah-state-math-contest-junior-24",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Divide by $x^3-1$: $x^5-x^4+x^3+x=\left(x^3-1\right)\left(x^2-x+1\right)+x^2+1$. So $f(x)=x^2-x+1+\dfrac{x^2+1}{x^3-1}$, and the last fraction is proper, so it becomes small when $|x|$ is large. Choice (c). Choices (a), (b), (d) and (e) differ from $f$ by a polynomial that does not become small.`
    },
    "p-duke18": {
      kind: "practice", slug: "2018-duke-math-meet-individual-1",
      answer: "-8,-4,-2,2", prompt: "Enter the integers, separated by commas.",
      solution: String.raw`Divide: $3x^3+7x^2-12x+2=\left(x^2+2x-3\right)(3x+1)-5x+5$. The denominator is $(x-1)(x+3)$, and the remainder is $-5(x-1)$, so
$$f(x)=3x+1-\frac5{x+3}\qquad(x\ne1,-3).$$
For an integer $n$ in the domain, $f(n)$ is an integer exactly when $n+3$ divides $5$: $n+3\in\{\pm1,\pm5\}$, so $n\in\{-8,-4,-2,2\}$. None of these is the excluded $1$, where $f$ has a hole. The answer is $-8,-4,-2,2$.`
    },
    "pp-asym": {
      kind: "practice",
      problem: String.raw`The graph of $y=\dfrac{ax^2+bx+c}{x-2}$ has the slant asymptote $y=2x+1$ and passes through $(3,12)$. Find $a+b+c$.`,
      answer: "2", prompt: "Enter the value.",
      solution: String.raw`The quotient on division by $x-2$ is the asymptote, so $ax^2+bx+c=(x-2)(2x+1)+r$ for a constant $r$, and $y=2x+1+\frac r{x-2}$ ({{ref:fig:pp-asym}}). At $x=3$, $7+r=12$, so $r=5$ and $ax^2+bx+c=2x^2-3x-2+5=2x^2-3x+3$. So $a+b+c=2$. Check: at $x=3$, $\frac{18-9+3}{1}=12$.

{{fig:pp-asym}}`
    },
    "c-cover": {
      kind: "checkpoint",
      q: String.raw`In the partial fraction decomposition of $\dfrac1{(x-1)(x-2)(x-3)}$, what is the numerator over $x-2$?`,
      answer: "-1",
      solution: String.raw`Cover $x-2$ and put $x=2$ into the rest: $\dfrac1{(2-1)(2-3)}=-1$. (The others are $\frac12$ over $x-1$ and $\frac12$ over $x-3$; the three add to $0$, as the last Practice Problem of this section explains.)`
    },
    "ex-ahsme66b": {
      kind: "example", slug: "1966-ahsme-7",
      title: "The cover-up rule",
      solution: String.raw`The denominator is $(x-1)(x-2)$ and the numerator has lower degree, so {{ref:thm-pf}} applies. Cover $x-1$ and put $x=1$: $N_1=\frac{35-29}{1-2}=-6$. Cover $x-2$ and put $x=2$: $N_2=\frac{70-29}{2-1}=41$. So $N_1N_2=-246$: choice (A).

Check by recombining: $-6(x-2)+41(x-1)=35x+12-41=35x-29$.`
    },
    "ex-amc19": {
      kind: "example", slug: "2019-amc-10a-24",
      title: "Cover up, then Vieta",
      solution: String.raw`__The constants.__ The roots $p,q,r$ are distinct, so by {{ref:thm-pf}} with numerator $1$,
$$\begin{gathered}A=\frac1{(p-q)(p-r)},\qquad B=\frac1{(q-p)(q-r)},\\C=\frac1{(r-p)(r-q)}.\end{gathered}$$

__The sum of reciprocals.__ We cannot find the roots, but the sum is symmetric:
$$\begin{aligned}\frac1A+\frac1B+\frac1C&=(p-q)(p-r)+(q-p)(q-r)\\&\quad+(r-p)(r-q).\end{aligned}$$
Expanding, each square $p^2,q^2,r^2$ appears once and each product $pq,qr,rp$ appears with coefficient $1-2=-1$, so the sum is $p^2+q^2+r^2-(pq+qr+rp)=e_1^2-3e_2$. By Vieta (A2.13.1), $e_1=22$ and $e_2=80$, so the sum is $484-240=244$: choice (B).

The signal was a question about $A$, $B$, $C$ that is symmetric in $p$, $q$, $r$: the cover-up rule writes the constants in the roots, and Vieta finishes.`
    },
    "p-ahsme56": {
      kind: "practice", slug: "1956-ahsme-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2x^2+x-6=(x+2)(2x-3)$. Cover $x+2$ and put $x=-2$: $A=\frac{-10-11}{-4-3}=3$. Cover $2x-3$ and put $x=\frac32$: $B=\dfrac{\frac{15}2-11}{\frac32+2}=-1$. Choice (D). Check: $3(2x-3)-(x+2)=5x-11$.`
    },
    "p-ahsme67": {
      kind: "practice", slug: "1967-ahsme-10",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Put $t=10^x$. Different positive rationals $x$ give different values of $t$, so $a(t+2)+b(t-1)=2t+3$ holds for infinitely many $t$, hence for all $t$ (A2.13.3). The cover-up rule gives $a=\frac{2+3}{1+2}=\frac53$ (at $t=1$) and $b=\frac{-4+3}{-2-1}=\frac13$ (at $t=-2$). So $a-b=\frac43$: choice (A).`
    },
    "pp-cover": {
      kind: "practice",
      problem: String.raw`Write $\dfrac1{x(x+1)(x+2)(x+3)}=\dfrac Ax+\dfrac B{x+1}+\dfrac C{x+2}+\dfrac D{x+3}$. Find $A-B+C-D$.`,
      answer: "4/3", prompt: "Enter the exact value.",
      solution: String.raw`By the cover-up rule:
$$\begin{aligned}A&=\frac1{1\cdot2\cdot3}=\frac16,\\B&=\frac1{(-1)(1)(2)}=-\frac12,\\C&=\frac1{(-2)(-1)(1)}=\frac12,\\D&=\frac1{(-3)(-2)(-1)}=-\frac16.\end{aligned}$$
So $A-B+C-D=\frac16+\frac12+\frac12+\frac16=\frac43$. (And $A+B+C+D=0$.)`
    },
    "pp-sum0": {
      kind: "practice", proof: true,
      problem: String.raw`Let $a_1,\dots,a_n$ be different numbers, $n\ge2$, and let $P$ have degree at most $n-2$. Prove that the constants $A_1,\dots,A_n$ in the partial fraction decomposition of $\dfrac{P(x)}{(x-a_1)\cdots(x-a_n)}$ add up to $0$.`,
      solution: String.raw`As in the proof of {{ref:thm-pf}}, $P=\sum_iA_iQ_i$, where $Q_i=\prod_{j\ne i}(x-a_j)$ is monic of degree $n-1$. So the coefficient of $x^{n-1}$ on the right is $A_1+\dots+A_n$. On the left it is $0$, because $\deg P\le n-2$. Hence $A_1+\dots+A_n=0$.`
    },
    "c-rep": {
      kind: "checkpoint",
      q: String.raw`In $\dfrac{x+5}{(x-1)^2(x+2)}=\dfrac A{x-1}+\dfrac B{(x-1)^2}+\dfrac C{x+2}$, find $B$.`,
      answer: "2",
      solution: String.raw`$B$ is the top constant for the factor $x-1$: cover $(x-1)^2$ and put $x=1$, giving $\frac{1+5}{1+2}=2$ ({{ref:thm-pf2}}). Then $C=\frac{-2+5}{(-3)^2}=\frac13$, and comparing the coefficients of $x^2$ in $x+5=A(x-1)(x+2)+B(x+2)+C(x-1)^2$ gives $A+C=0$, so $A=-\frac13$. Covering only $x-1$ would not give $A$: the rule finds the top constant only.`
    },
    "ex-pumac23": {
      kind: "example", slug: "2023-pumac-division-b-algebra-2",
      title: "Quadratic factors that differ by the numerator",
      solution: String.raw`__The split.__ $m^4+m^2+1=\left(m^2+m+1\right)\left(m^2-m+1\right)$, and the factors differ by $2m$, the numerator. So
$$\frac{2m}{m^4+m^2+1}=\frac1{m^2-m+1}-\frac1{m^2+m+1}.$$

__The telescope.__ With $g(m)=m^2-m+1$, we have $g(m+1)=m^2+m+1$, so the term is $\frac1{g(m)}-\frac1{g(m+1)}$, and the sum is
$$\frac1{g(1)}-\frac1{g(2024)}=1-\frac1{4{,}094{,}553}=\frac{4{,}094{,}552}{4{,}094{,}553}.$$
Consecutive integers are coprime, so $a+b=8{,}189{,}105$, which leaves $105$ on division by $1{,}000$.

Neither quadratic factor has a real root, and the full decomposition with linear numerators gives the same split: here the coefficients happen to be constants.`
    },
    "ex-lehigh19": {
      kind: "example", slug: "2019-lehigh-math-contest-21",
      title: "A repeated factor, without the full decomposition",
      solution: String.raw`The full decomposition would have four constants, over $n$, $n^2$, $n+2$ and $(n+2)^2$. Look first at the two squares: $(n+2)^2-n^2=4(n+1)$, four times the numerator. So
$$\frac{n+1}{n^2(n+2)^2}=\frac14\left(\frac1{n^2}-\frac1{(n+2)^2}\right).$$
This is already of the form in {{ref:thm-pf2}}, so by uniqueness the constants over $n$ and $n+2$ are $0$. The differences are two steps apart: the sum up to $N$ is $\frac14\left(1+\frac14-\frac1{(N+1)^2}-\frac1{(N+2)^2}\right)$, and the infinite sum is $\frac14\cdot\frac54=\frac5{16}$. (A2.14.6 makes such gaps systematic.)`
    },
    "p-umd16": {
      kind: "practice", slug: "2016-umd-hsmc-part-i-17",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The $k$-th term is $\dfrac{2k+1}{k^2(k+1)^2}$, and $(k+1)^2-k^2=2k+1$, so it is $\frac1{k^2}-\frac1{(k+1)^2}$. The sum telescopes to $x=1-\frac1{2017^2}=1-\frac1{4068289}$. Since $\frac1{4068289}=0.000000245\ldots$, $x=0.999999754\ldots$, so $d=7$: choice (E).`
    },
    "p-lehigh21": {
      kind: "practice", slug: "2021-lehigh-math-contest-16",
      answer: "3/8", prompt: "Enter the exact value.",
      solution: String.raw`$n^4+4=\left(n^2-2n+2\right)\left(n^2+2n+2\right)$ (A2.13.7), and the factors differ by $4n$. So
$$\frac n{n^4+4}=\frac14\left(\frac1{n^2-2n+2}-\frac1{n^2+2n+2}\right).$$
With $h(n)=n^2-2n+2=(n-1)^2+1$, the second factor is $(n+1)^2+1=h(n+2)$: a gap of two. The sum is $\frac14\left(\frac1{h(1)}+\frac1{h(2)}\right)=\frac14\left(1+\frac12\right)=\frac38$.`
    },
    "pp-rep": {
      kind: "practice",
      problem: String.raw`Write $\dfrac{3x^2+2x+1}{x(x+1)^2}=\dfrac Ax+\dfrac B{x+1}+\dfrac C{(x+1)^2}$. Find $B$.`,
      answer: "2", prompt: "Enter the value.",
      solution: String.raw`Covering $x$ and putting $x=0$ gives $A=1$; covering $(x+1)^2$ and putting $x=-1$ gives $C=\frac{3-2+1}{-1}=-2$. In $3x^2+2x+1=A(x+1)^2+Bx(x+1)+Cx$ the coefficients of $x^2$ give $A+B=3$, so $B=2$. Check the coefficients of $x$: $2A+B+C=2+2-2=2$.`
    },
    "c-range": {
      kind: "checkpoint",
      q: String.raw`What is the largest value of $\dfrac{x^2-x+1}{x^2+x+1}$?`,
      answer: "3",
      solution: String.raw`The fraction is in lowest terms ($x^2+x+1$ has no real root). By {{ref:thm-range}}, $k$ is a value when $(1-k)x^2-(1+k)x+(1-k)=0$ has a real root. At $k=1$ the degree drops and $x=0$ works. Otherwise the discriminant must be nonnegative: $(1+k)^2-4(1-k)^2=(3k-1)(3-k)\ge0$, so $\frac13\le k\le3$. The largest value is $3$, at $x=-1$.`
    },
    "c-holeval": {
      kind: "checkpoint",
      q: String.raw`The function $f(x)=\dfrac{x^3-2x-1}{x^2-x-2}$ of Section A2.14.2 has a hole at $\left(-1,-\frac13\right)$. Is $-\frac13$ a value of $f$?`,
      choices: [String.raw`No: the hole means $f$ never equals $-\frac13$.`, String.raw`Yes: $f(x)=-\frac13$ at another $x$ in the domain.`, String.raw`Yes: $f(-1)=-\frac13$.`, String.raw`It cannot be decided without drawing the graph.`],
      answer: "B",
      solution: String.raw`In lowest terms $f(x)=\dfrac{x^2-x-1}{x-2}$, and $f(x)=-\frac13$ means $3\left(x^2-x-1\right)=-(x-2)$, that is, $3x^2-2x-5=(3x-5)(x+1)=0$. The root $-1$ is excluded, but $x=\frac53$ is in the domain, so $f\left(\frac53\right)=-\frac13$. A hole removes one point of the graph, not necessarily a value.`
    },
    "ex-pumac08": {
      kind: "example", slug: "2008-pumac-division-b-algebra-4",
      title: "A substitution, then a known range",
      solution: String.raw`With $t=3x+1$, $9x^2+6x+2=(3x+1)^2+1=t^2+1$, so the expression is $\dfrac t{t^2+1}$, and $t$ takes every real value as $x$ does. Its range was found above: $\left[-\frac12,\frac12\right]$, with the ends reached at $t=\pm1$. The product of the minimum and maximum is $-\frac14$.

A direct discriminant works too, but the substitution is the signal: the denominator is a square plus one, built from the numerator.`
    },
    "ex-amc02": {
      kind: "example", slug: "2002-amc-10b-12",
      title: "A degree that always drops",
      solution: String.raw`__Clear denominators.__ For $x\ne2,6$ the equation is $(x-1)(x-6)=(x-k)(x-2)$, that is, $x^2-7x+6=x^2-(k+2)x+2k$. The $x^2$ terms cancel for every $k$, leaving the linear equation
$$(k-5)x=2k-6.$$

__The cases.__ For $k=5$ it reads $0=4$: no solution. For $k\ne5$, $x=\frac{2k-6}{k-5}$, which must avoid $2$ and $6$. It is never $2$ (that would need $2k-6=2k-10$), and it is $6$ exactly when $2k-6=6k-30$, at $k=6$. So the equation has no solution for $k=5$ and for $k=6$. Of the choices: (E).

Check $k=6$: the right side is $1$ for $x\ne6$, and $\frac{x-1}{x-2}=1$ has no solution. The case $k=6$ is the excluded value at work; $k=5$ is the dropped degree.`
    },
    "p-smt13": {
      kind: "practice", slug: "2013-smt-algebra-8",
      hints: [String.raw`How do the two numerators differ, and the two denominators? What do the differences have in common?`],
      answer: "-11/3", prompt: "Enter the exact value.",
      solution: String.raw`Write the equation as $\frac ab=\frac cd$ with $a=4x^2+15x+17$, $b=x^2+4x+12$, $c=5x^2+16x+18$, $d=2x^2+5x+13$. All four are positive for every real $x$ (each has a negative discriminant), and $c-a=d-b=x^2+x+1$.

If $\frac ab=\frac cd=k$, then $c-a=k(d-b)$, so $k=1$. Hence $a=b$, that is, $3x^2+11x+5=0$; conversely any root of this makes both sides $1$, since then $c=a+(x^2+x+1)=b+(x^2+x+1)=d$. The discriminant $121-60$ is positive, so both roots are real, and their sum is $-\frac{11}3$.`
    },
    "pp-one": {
      kind: "practice",
      problem: String.raw`For how many real numbers $k$ does the equation $\dfrac{2x^2+x+3}{x^2+1}=k$ have exactly one real solution?`,
      answer: "3", prompt: "Enter the number.",
      solution: String.raw`The fraction is in lowest terms, so by {{ref:thm-range}} the equation is $(2-k)x^2+x+(3-k)=0$.

__The dropped degree.__ At $k=2$ it is $x+1=0$: exactly one solution.

__A double root.__ For $k\ne2$ there is exactly one solution when the discriminant is zero: $1-4(2-k)(3-k)=-4k^2+20k-23=0$, at $k=\frac{5\pm\sqrt2}2$. Neither is $2$.

So there are $3$ such $k$. The range of the fraction is $\left[\frac{5-\sqrt2}2,\frac{5+\sqrt2}2\right]$, and the value $2$ inside it has one preimage instead of two.`
    },
    "pp-amgm": {
      kind: "practice",
      problem: String.raw`Find the largest value of $\dfrac x{x^2+x+4}$ for $x>0$.`,
      answer: "1/5", prompt: "Enter the exact value.",
      solution: String.raw`Divide numerator and denominator by $x>0$: the fraction is $\dfrac1{x+\frac4x+1}$. By AM–GM, $x+\frac4x\ge4$, with equality at $x=2$. So the fraction is at most $\frac15$, reached at $x=2$: $\frac2{4+2+4}=\frac15$.`
    },
    "c-tele": {
      kind: "checkpoint",
      q: String.raw`Compute $\displaystyle\sum_{k=1}^{8}\frac2{k(k+2)}$.`,
      answer: "58/45",
      solution: String.raw`$\frac2{k(k+2)}=\frac1k-\frac1{k+2}$, a gap of two. By {{ref:thm-tele}} the sum is $1+\frac12-\frac19-\frac1{10}=\frac{90+45-10-9}{90}=\frac{116}{90}=\frac{58}{45}$.`
    },
    "ex-lehigh21": {
      kind: "example", slug: "2021-lehigh-math-contest-9",
      title: "Three factors, grouped as two",
      solution: String.raw`__The split.__ $\frac1{k(k+1)}-\frac1{(k+1)(k+2)}=\frac{(k+2)-k}{k(k+1)(k+2)}=\frac2{k(k+1)(k+2)}$. So with $g(k)=\frac1{k(k+1)}$, the term is $\frac12\left(g(k)-g(k+1)\right)$.

__The telescope.__ The sum over $k=1,\dots,98$ is
$$\begin{aligned}\frac12\left(g(1)-g(99)\right)&=\frac12\left(\frac12-\frac1{9{,}900}\right)\\&=\frac12\cdot\frac{4{,}949}{9{,}900}=\frac{4{,}949}{19{,}800}.\end{aligned}$$

__Another route.__ The cover-up rule gives $\frac1{k(k+1)(k+2)}=\frac1{2k}-\frac1{k+1}+\frac1{2(k+2)}$, which also telescopes, but three sums must be lined up instead of one. Grouping the factors keeps the gap at one.`
    },
    "ex-smt12": {
      kind: "example", slug: "2012-smt-algebra-3",
      title: "A product that telescopes twice",
      solution: String.raw`__Factor each term.__ $\dfrac{k^3-1}{k^3+1}=\dfrac{k-1}{k+1}\cdot\dfrac{k^2+k+1}{k^2-k+1}$.

__Two products.__ The first factors give $\prod_{k=2}^{16}\frac{k-1}{k+1}=\frac{1\cdot2\cdots15}{3\cdot4\cdots17}=\frac{1\cdot2}{16\cdot17}=\frac1{136}$: a gap of two, so two factors survive. For the second, let $h(k)=k^2-k+1$; then $h(k+1)=k^2+k+1$, so $\prod_{k=2}^{16}\frac{h(k+1)}{h(k)}=\frac{h(17)}{h(2)}=\frac{273}3=91$.

__The answer.__ $\frac{91}{136}$, in lowest terms since $91=7\cdot13$ and $136=8\cdot17$. The signal was the pair of quadratic factors $k^2\pm k+1$, which are $h$ at neighboring integers.`
    },
    "p-ahsme77": {
      kind: "practice", slug: "1977-ahsme-24",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\frac1{(2n-1)(2n+1)}=\frac12\left(\frac1{2n-1}-\frac1{2n+1}\right)$. Summing for $n=1,\dots,128$ leaves $\frac12\left(1-\frac1{257}\right)=\frac{128}{257}$: choice (D).`
    },
    "p-arml12": {
      kind: "practice", slug: "2012-arml-local-individual-5",
      answer: "3/4", prompt: "Enter the exact value.",
      solution: String.raw`$\frac1{k(k+2)}=\frac12\left(\frac1k-\frac1{k+2}\right)$, a gap of two, and $\frac1k$ becomes small. By {{ref:thm-tele}} the sum is $\frac12\left(1+\frac12\right)=\frac34$.`
    },
    "p-pumac18": {
      kind: "practice", slug: "2018-pumac-division-b-algebra-2",
      answer: "74", prompt: "Enter $n$.",
      solution: String.raw`The denominators are $m(m+3)$ with $m=2,5,8,\dots,n$, and $\frac1{m(m+3)}=\frac13\left(\frac1m-\frac1{m+3}\right)$; consecutive terms share $\frac1{m+3}$. So the sum is $\frac13\left(\frac12-\frac1{n+3}\right)$. Setting it equal to $\frac{25}{154}$: $\frac1{n+3}=\frac12-\frac{75}{154}=\frac2{154}=\frac1{77}$, so $n=74$ (which is $2$ more than a multiple of $3$, as it must be).`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10b-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$k^3+6k^2+8k=k(k+2)(k+4)$. As in {{ref:ex-lehigh21}}, $\frac1{k(k+2)}-\frac1{(k+2)(k+4)}=\frac4{k(k+2)(k+4)}$, so with $g(k)=\frac1{k(k+2)}$ the term is $\frac14\left(g(k)-g(k+2)\right)$: a gap of two. The sum is $\frac14\left(g(1)+g(2)\right)=\frac14\left(\frac13+\frac18\right)=\frac{11}{96}$, and $a+b=107$: choice (D).`
    },
    "pp-ind": {
      kind: "practice", proof: true,
      problem: String.raw`Prove by induction that for every positive integer $n$,
$$\sum_{k=1}^{n}\frac1{k(k+1)(k+2)}=\frac{n(n+3)}{4(n+1)(n+2)}.$$`,
      solution: String.raw`For $n=1$ both sides are $\frac16$. Suppose the formula holds for $n$. Adding the next term,
$$\begin{aligned}&\frac{n(n+3)}{4(n+1)(n+2)}+\frac1{(n+1)(n+2)(n+3)}\\&\quad=\frac{n(n+3)^2+4}{4(n+1)(n+2)(n+3)}.\end{aligned}$$
Now $n(n+3)^2+4=n^3+6n^2+9n+4=(n+1)^2(n+4)$, so the sum is $\dfrac{(n+1)(n+4)}{4(n+2)(n+3)}$, the formula for $n+1$. (The telescoping of {{ref:ex-lehigh21}} gives the same closed form: $\frac12\left(\frac12-\frac1{(n+1)(n+2)}\right)$.)`
    },
    "r-smt21": {
      kind: "practice", slug: "2021-smt-general-16",
      hints: [String.raw`Where does $\frac1{x-1}$ change sign, and what does the absolute value become on each side?`],
      answer: "4-2sqrt(2)", prompt: "Enter the exact value.",
      solution: String.raw`The domain is $x\ne0,1,2$.

__Case $x>1$.__ Then $\left|\frac1{x-1}\right|=\frac1{x-1}$, and $\frac1x-\frac1{x-1}=-\frac1{x(x-1)}$, so the inequality is $\frac1{x(x-1)}+\frac1{x-2}<0$, that is, $\dfrac{x^2-2}{x(x-1)(x-2)}<0$. For $x>1$ the sign of $x(x-1)$ is positive, so this needs $x^2-2$ and $x-2$ of opposite signs: $\sqrt2<x<2$.

__Case $x<1$.__ Then $\left|\frac1{x-1}\right|=-\frac1{x-1}$, and the inequality is $\frac1x+\frac1{x-1}-\frac1{x-2}>0$, that is, $\dfrac{x^2-4x+2}{x(x-1)(x-2)}>0$. The numerator's roots are $2\pm\sqrt2$. For $x<0$ the denominator is negative and the numerator positive: no. For $0<x<1$ the denominator is positive, so we need $x<2-\sqrt2$.

The solution set is $\left(0,2-\sqrt2\right)\cup\left(\sqrt2,2\right)$ ({{ref:fig:solution-set}}), of total length $\left(2-\sqrt2\right)+\left(2-\sqrt2\right)=4-2\sqrt2$.

{{fig:solution-set}}`
    },
    "r-duke11": {
      kind: "practice", slug: "2011-duke-math-meet-individual-8",
      hints: [String.raw`Which expression of lower degree must $n^2+2n+2$ also divide? How large can a divisor of it be?`],
      answer: "-11", prompt: "Enter the sum.",
      solution: String.raw`__Divide.__ $n^3+4n^2+4n-14=(n+2)\left(n^2+2n+2\right)-2n-18$. So $n^2+2n+2$ divides the cubic exactly when it divides $2n+18$.

__Bound.__ If $2n+18=0$, that is $n=-9$, it divides. Otherwise $n^2+2n+2\le|2n+18|$. For $n>-9$ this is $n^2\le16$; for $n<-9$ it is $n^2+4n+20\le0$, impossible. Testing $-4\le n\le4$: $n=-4$ ($10\mid10$), $n=-2$ ($2\mid14$), $n=-1$ ($1\mid16$), $n=0$ ($2\mid18$), $n=1$ ($5\mid20$), $n=4$ ($26\mid26$) work, and $n=-3,2,3$ do not.

__Sum.__ $-9-4-2-1+0+1+4=-11$.`
    },
    "r-aime02a": {
      kind: "practice", slug: "2002-aime-i-4",
      answer: "840", prompt: "Enter $m+n$.",
      solution: String.raw`$a_k=\frac1k-\frac1{k+1}$, so the sum is $\frac1m-\frac1n=\frac1{29}$, that is, $29(n-m)=mn$, or $(m-29)(n+29)=-841=-29^2$. Since $n+29>29$ is a positive divisor of $29^2$, it is $841$, so $m-29=-1$: $m=28$, $n=812$, and $m+n=840$.`
    },
    "r-aime02b": {
      kind: "practice", slug: "2002-aime-ii-6",
      answer: "521", prompt: "Enter the integer.",
      solution: String.raw`$\frac1{n^2-4}=\frac14\left(\frac1{n-2}-\frac1{n+2}\right)$, a gap of four. With $g(m)=\frac1m$ and $m=n-2$ running from $1$ to $9998$,
$$\sum_{n=3}^{10000}\frac1{n^2-4}=\frac14\left(1+\frac12+\frac13+\frac14\right)-\frac\varepsilon4,$$
where $\varepsilon=\frac1{9999}+\frac1{10000}+\frac1{10001}+\frac1{10002}$ is about $0.0004$. So $1000$ times the sum is $250\cdot\frac{25}{12}$ minus about $0.1$: about $520.83-0.10=520.73$. The nearest integer is $521$.`
    },
    "r-smt24": {
      kind: "practice", slug: "2024-smt-algebra-4",
      hints: [String.raw`How is the numerator $2k+3$ related to products of two consecutive factors of the denominator?`],
      answer: "832/2499", prompt: "Enter the exact value.",
      solution: String.raw`The $k$-th term is $\frac{2k+3}{k(k+1)(k+2)(k+3)}$ for $k=1,\dots,48$. Since $(k+2)(k+3)-k(k+1)=4k+6$, it equals $\frac12\left(\frac1{k(k+1)}-\frac1{(k+2)(k+3)}\right)$: with $g(k)=\frac1{k(k+1)}$, a gap of two. The sum is
$$\begin{aligned}&\frac12\left(g(1)+g(2)-g(49)-g(50)\right)\\&\quad=\frac12\left(\frac23-\frac{100}{49\cdot50\cdot51}\right)\\&\quad=\frac13-\frac1{2{,}499}=\frac{832}{2{,}499}.\end{aligned}$$`
    },
    "r-bmt20": {
      kind: "practice", slug: "2020-bmt-algebra-6",
      hints: [String.raw`How is $\binom n2$ related to $\binom{n+1}3$ and $\binom n3$?`],
      answer: "329", prompt: "Enter $m+n$.",
      solution: String.raw`By Pascal's rule $\binom{n+1}3-\binom n3=\binom n2$, so the term is $\frac1{\binom n3}-\frac1{\binom{n+1}3}$. The sum for $n=3,\dots,10$ is $\frac1{\binom33}-\frac1{\binom{11}3}=1-\frac1{165}=\frac{164}{165}$, and $m+n=329$.`
    },
    "r-hmmt03": {
      kind: "practice", slug: "2003-hmmt-february-algebra-8",
      answer: "13/36", prompt: "Enter the exact value.",
      solution: String.raw`The $k$-th term is $\frac1{(k+2)^2+k}=\frac1{k^2+5k+4}=\frac1{(k+1)(k+4)}=\frac13\left(\frac1{k+1}-\frac1{k+4}\right)$, a gap of three. By {{ref:thm-tele}} the infinite sum is $\frac13\left(\frac12+\frac13+\frac14\right)=\frac{13}{36}$.`
    },
    "r-ahsme91": {
      kind: "practice", slug: "1991-ahsme-25",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$T_k=\frac{k(k+1)}2$ and $T_k-1=\frac{k^2+k-2}2=\frac{(k-1)(k+2)}2$, so $\frac{T_k}{T_k-1}=\frac k{k-1}\cdot\frac{k+1}{k+2}$. The two products telescope: $\prod_{k=2}^n\frac k{k-1}=n$ and $\prod_{k=2}^n\frac{k+1}{k+2}=\frac3{n+2}$. So $P_n=\frac{3n}{n+2}$ and $P_{1991}=\frac{5{,}973}{1993}\approx2.997$, closest to $2.9$: choice (D).`
    },
    "r-chmmc16": {
      kind: "practice", slug: "2016-chmmc-individual-4",
      answer: "1/3", prompt: "Enter the exact value.",
      solution: String.raw`With $u=2^n$, the denominator $8u^2-6u+1=(2u-1)(4u-1)=\left(2^{n+1}-1\right)\left(2^{n+2}-1\right)$, and the factors differ by $2^{n+1}$, the numerator. So the term is $\frac1{2^{n+1}-1}-\frac1{2^{n+2}-1}$, and the sum is $\frac1{2^2-1}=\frac13$.`
    },
    "r-duke19": {
      kind: "practice", slug: "2019-duke-math-meet-individual-6",
      answer: "6667", prompt: "Enter $m+n$.",
      solution: String.raw`$\frac{k+3}{k(k+1)(k+2)}=\frac1{(k+1)(k+2)}+\frac3{k(k+1)(k+2)}$. For $k=1,\dots,98$ the first part sums to $\frac12-\frac1{100}$ and the second, as in {{ref:ex-lehigh21}}, to $\frac32\left(\frac12-\frac1{9{,}900}\right)$. So $S=\frac54-\frac1{100}-\frac1{6{,}600}$ and $T=\frac{66+1}{6{,}600}=\frac{67}{6{,}600}$, in lowest terms since $67$ is prime and does not divide $6{,}600$. So $m+n=6{,}667$.`
    },
    "r-ahsme86": {
      kind: "practice", slug: "1986-ahsme-9",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$1-\frac1{k^2}=\frac{k-1}k\cdot\frac{k+1}k$. The two products for $k=2,\dots,10$ are $\frac1{10}$ and $\frac{11}2$, so the product is $\frac{11}{20}$: choice (C).`
    },
    "rp-gap": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\dfrac{x^2+1}{x-1}$ takes no value strictly between $2-2\sqrt2$ and $2+2\sqrt2$, and that it takes both of these values.`,
      solution: String.raw`The fraction is in lowest terms (the numerator is not $0$ at $1$). By {{ref:thm-range}}, $k$ is a value exactly when $x^2+1=k(x-1)$, that is $x^2-kx+(1+k)=0$, has a real root. Its discriminant is $k^2-4k-4=(k-2)^2-8$, which is negative exactly when $|k-2|<2\sqrt2$. So no $k$ strictly between $2-2\sqrt2$ and $2+2\sqrt2$ is a value, and each endpoint is: at $k=2\pm2\sqrt2$ the double root is $x=\frac k2=1\pm\sqrt2\ne1$.`
    },
    "ch-aime84": {
      kind: "practice", slug: "1984-aime-15",
      hints: [String.raw`Which single equation in a variable $t$ do $t=2^2,4^2,6^2,8^2$ all satisfy?`, String.raw`With its denominators cleared, that equation is a polynomial in $t$ of degree four. What are its roots, and its leading coefficient?`],
      answer: "36", prompt: "Enter the value.",
      solution: String.raw`__One equation in $t$.__ The four equations say that
$$\frac{x^2}{t-1}+\frac{y^2}{t-9}+\frac{z^2}{t-25}+\frac{w^2}{t-49}=1$$
holds at $t=4,16,36,64$. Multiply by $(t-1)(t-9)(t-25)(t-49)$: the polynomial
$$\begin{aligned}&(t-1)(t-9)(t-25)(t-49)\\&\quad-x^2(t-9)(t-25)(t-49)-\dots\\&\quad-w^2(t-1)(t-9)(t-25)\end{aligned}$$
has degree $4$, leading coefficient $1$, and the four roots $4,16,36,64$. So it equals $(t-4)(t-16)(t-36)(t-64)$ (A2.13.3).

__Compare $t^3$.__ On the left the coefficient is $-(1+9+25+49)-\left(x^2+y^2+z^2+w^2\right)$; on the right it is $-(4+16+36+64)$. So $x^2+y^2+z^2+w^2=120-84=36$.

Read backwards, this is a partial fraction decomposition: $1-\dfrac{(t-4)(t-16)(t-36)(t-64)}{(t-1)(t-9)(t-25)(t-49)}$ has the numerators $x^2,y^2,z^2,w^2$, found by the cover-up rule.`
    },
    "ch-hmmt06": {
      kind: "practice", slug: "2006-hmmt-february-algebra-9",
      hints: [String.raw`What remains of the numerator once $n^4+4$ is taken out, and how does $n^4+4$ factor?`, String.raw`Over the two quadratic factors, the remainder splits into two simple fractions. How is $n^2+2n+2$ related to $n^2-2n+2$ at $n+2$?`],
      answer: "11/10", prompt: "Enter the exact value.",
      solution: String.raw`__Split.__ The numerator is $\left(n^4+4\right)+\left(3n^2+10n+6\right)$, so the term is $\frac1{2^n}+\frac{3n^2+10n+6}{2^n\left(n^4+4\right)}$, and the first parts sum to $\frac12$ for $n\ge2$.

__Decompose.__ $n^4+4=\left(n^2-2n+2\right)\left(n^2+2n+2\right)$, and $A\left(n^2+2n+2\right)+B\left(n^2-2n+2\right)=3n^2+10n+6$ needs $A+B=3$ and $2(A-B)=10$ (the constant terms then agree): $A=4$, $B=-1$.

__Telescope with weights.__ Let $g(n)=\frac1{2^n\left(n^2-2n+2\right)}$. Since $(n+2)^2-2(n+2)+2=n^2+2n+2$, we have $g(n+2)=\frac1{4\cdot2^n\left(n^2+2n+2\right)}$. So the second part of the term is $4g(n)-4g(n+2)$, a gap of two, and it sums to $4\left(g(2)+g(3)\right)=4\left(\frac18+\frac1{40}\right)=\frac35$.

The total is $\frac12+\frac35=\frac{11}{10}$.`
    },
    "ch-smt12": {
      kind: "practice", slug: "2012-smt-advanced-9",
      hints: [String.raw`Which simpler difference equals $\frac1{n(n+1)}$? What does its cube become when it is expanded?`],
      answer: "10-pi^2", prompt: "Enter the exact value.",
      solution: String.raw`__Powers of a difference.__ Let $a=\frac1n$, $b=\frac1{n+1}$ and $u=a-b=ab$. Then
$$\begin{aligned}u^2&=a^2+b^2-2ab=a^2+b^2-2u,\\u^3&=a^3-b^3-3ab(a-b)=a^3-b^3-3u^2.\end{aligned}$$
So $u^3=\left(a^3-b^3\right)-3\left(a^2+b^2\right)+6u$.

__Sum.__ Over $n\ge1$: $\sum\left(\frac1{n^3}-\frac1{(n+1)^3}\right)=1$ and $\sum u=\sum\left(\frac1n-\frac1{n+1}\right)=1$ by telescoping, and $\sum\left(\frac1{n^2}+\frac1{(n+1)^2}\right)=\frac{\pi^2}6+\left(\frac{\pi^2}6-1\right)$. So
$$\begin{aligned}\sum_{n\ge1}\frac1{n^3(n+1)^3}&=1-3\left(\frac{\pi^2}3-1\right)+6\\&=10-\pi^2.\end{aligned}$$
This is the partial fraction decomposition of $\frac1{n^3(n+1)^3}$ in disguise; the square terms do not telescope, which is why Euler's sum is needed.`
    },
    "ch-pumac13": {
      kind: "practice", slug: "2013-pumac-division-b-algebra-3",
      hints: [String.raw`What does the recurrence look like for the reciprocals $y_n=\frac1{x_n}$?`, String.raw`In the reciprocals, how does the term of the sum differ from $\frac{y_n+y_{n+1}}2$? How does that difference compare with $y_{n+2}$?`],
      answer: "23", prompt: "Enter the value.",
      solution: String.raw`__Reciprocals.__ Let $y_n=\frac1{x_n}$, so $y_1=20$, $y_2=13$. Inverting the recurrence and multiplying through by $y_n^2y_{n+1}^2$ gives
$$y_{n+2}=\frac{y_n^2+y_{n+1}^2}{2\left(y_n+y_{n+1}\right)},$$
and the term of the sum is $\frac1{x_n+x_{n+1}}=\frac{y_ny_{n+1}}{y_n+y_{n+1}}$.

__A difference.__ Since $\left(y_n+y_{n+1}\right)^2-2y_ny_{n+1}=y_n^2+y_{n+1}^2$,
$$\begin{aligned}\frac{y_ny_{n+1}}{y_n+y_{n+1}}&=\frac{y_n+y_{n+1}}2-y_{n+2}\\&=\frac{y_n-y_{n+2}}2+\frac{y_{n+1}-y_{n+2}}2.\end{aligned}$$
The two parts telescope with gaps of two and one: the sum up to $N$ is $\frac{y_1+y_2}2+\frac{y_2}2$ minus terms $y_{N+1}$, $y_{N+2}$ with bounded coefficients.

__The tail vanishes.__ All $y_n>0$, and $y_n^2+y_{n+1}^2\le\max\left(y_n,y_{n+1}\right)\left(y_n+y_{n+1}\right)$, so $y_{n+2}\le\frac12\max\left(y_n,y_{n+1}\right)$: the maximum of two consecutive terms at least halves every two steps, and $y_n$ becomes as small as we like. So the sum is $\frac{20+13}2+\frac{13}2=23$.`
    },
    "ch-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-algebra-7",
      hints: [String.raw`With $X=5^{2^k}$, the next term involves $X^2$. How is $\frac1{X+1}$ related to $\frac1{X-1}$ and to the same expression in $X^2$?`],
      answer: "5", prompt: "Enter $p+q$.",
      solution: String.raw`__A difference.__ For $X\ne\pm1$, $\frac1{X-1}-\frac1{X+1}=\frac2{X^2-1}$, so $\frac1{X+1}=\frac1{X-1}-\frac2{X^2-1}$. With $X=5^{2^k}$ we have $X^2=5^{2^{k+1}}$, so with $g(k)=\frac{2^k}{5^{2^k}-1}$,
$$\frac{2^k}{5^{2^k}+1}=g(k)-g(k+1).$$

__The sum.__ The partial sums are $g(0)-g(N+1)$. Since $5^m-1\ge4^m$ for $m\ge1$ and $2^k\ge k+1$, $g(k)\le\frac{2^k}{4^{k+1}}$, which becomes small. So the sum is $g(0)=\frac14$, and $p+q=5$.`
    },
    "chp-binom": {
      kind: "practice", proof: true,
      problem: String.raw`Let $n$ be a positive integer.

(a) Prove that $\displaystyle\frac1{x(x+1)(x+2)\cdots(x+n)}=\frac1{n!}\sum_{k=0}^{n}\frac{(-1)^k\binom nk}{x+k}$.

(b) Deduce that $\displaystyle\sum_{k=0}^{n}\frac{(-1)^k}{k+1}\binom nk=\frac1{n+1}$.`,
      hints: [String.raw`At $x=-k$, what is the product of the factors other than $x+k$?`],
      solution: String.raw`__(a)__ The factors $x+k$, $k=0,\dots,n$, are different and the numerator $1$ has lower degree, so {{ref:thm-pf}} applies. Covering $x+k$ and putting $x=-k$ leaves
$$\begin{aligned}\prod_{j\ne k}(j-k)&=\left[(-k)\cdots(-1)\right]\cdot\left[1\cdots(n-k)\right]\\&=(-1)^kk!\,(n-k)!.\end{aligned}$$
So the numerator over $x+k$ is $\frac{(-1)^k}{k!(n-k)!}=\frac{(-1)^k}{n!}\binom nk$.

__(b)__ Put $x=1$: the left side is $\frac1{(n+1)!}$, so $\sum_k\frac{(-1)^k\binom nk}{k+1}=\frac{n!}{(n+1)!}=\frac1{n+1}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-smt21", "r-duke11", "r-aime02a", "r-aime02b", "r-smt24", "r-bmt20", "r-hmmt03", "r-ahsme91", "r-chmmc16", "r-duke19", "r-ahsme86", "rp-gap"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac17", "ch-pumac13", "ch-smt12", "ch-hmmt06", "ch-aime84", "chp-binom"] },
  marks: { hard: ["ch-smt12", "ch-hmmt06"], veryHard: ["ch-aime84"] }
};
