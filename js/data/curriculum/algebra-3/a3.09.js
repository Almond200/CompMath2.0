// New curriculum, Algebra III, Chapter A3.9: Advanced Complex Numbers and Roots of Unity
// (algebra-3/A3.9). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.9.md.
// Every number is checked by tools/curriculum/verify/a3_09.py; figures by tools/curriculum/figures/a3_09.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.9"] = {
  title: "Advanced Complex Numbers and Roots of Unity",
  opening: { body: String.raw`A regular pentagon is inscribed in the unit circle with one vertex at $1$. Stand at the point $2$ and measure the distance to each vertex. The five distances involve $\cos72^\circ$ and nested square roots, but their product does not.

{{item:c-open}}

Now rotate the pentagon by $36^\circ$, half a step, and stand at the same point.

{{item:c-open2}}

{{fig:open}}

No vertex was located. The vertices entered only as the full set of roots of $x^5-1$ or $x^5+1$, and the product was read off by evaluating that polynomial once. {{ref:fig:open}} shows both pentagons. Rotating the pentagon by half a step replaced one polynomial by another, and nothing else changed.

This chapter turns that observation into methods. It continues the polar form and the roots of unity of Chapter A2.20, products over the roots of a quadratic (Section A3.2.4), remainders read off from roots (Section A3.3.4), fractional-linear maps (Section A3.5.3) and the filter for three residue classes (Section A3.7.5). Section A3.9.1 exchanges the two polynomials in a product over roots, so that a long product becomes a short one. Section A3.9.2 sums reciprocals over the roots of unity, and removes a root when a denominator vanishes there. Section A3.9.3 measures a polynomial at equally spaced points and says exactly which sums of coefficients the measurements determine. Section A3.9.4 follows circles and lines through a fractional-linear map. Section A3.9.5 (optional) uses roots of unity to run a repeated rule on a cycle.

Throughout, $\zeta=\cos\frac{2\pi}n+i\sin\frac{2\pi}n$, so the $n$th roots of unity are $1,\zeta,\dots,\zeta^{n-1}$.

### What you need

- Conjugates, polar form and de Moivre's formula (A2.20.1 to A2.20.3).
- The $n$th roots of unity, and the sum of their powers (A2.20.4).
- A product over the roots of a quadratic (A3.2.4), and a remainder found from its values at the roots (A3.3.4).
- Fractional-linear maps (A3.5.3).
- The filter that keeps one residue class modulo $3$ (A3.7.5).` },
  sections: {
    "A3.9.1": { body: String.raw`### Exchanging the two root lists

To multiply the values of $z^2+1$ at the five roots of $z^5=2$, one could try to find the roots. It is easier to factor the other polynomial. Since $z^2+1=(z-i)(z+i)$, the product is
$$\prod_{z^5=2}(z-i)\cdot\prod_{z^5=2}(z+i),$$
and each part is a value of $x^5-2=\prod_{z^5=2}(x-z)$, up to sign: at $x=i$ and at $x=-i$. Ten differences between a root of one polynomial and a root of the other have been regrouped.

{{item:e-own-rev}}

:::theorem reverse | Reversing a product over roots | reversal rule
Let $F$ have degree $m$, leading coefficient $a$ and roots $\alpha_1,\dots,\alpha_m$, and let $G$ have degree $n$, leading coefficient $b$ and roots $\beta_1,\dots,\beta_n$, each root repeated according to its multiplicity. Then
$$a^n\prod_{i=1}^mG(\alpha_i)=(-1)^{mn}\,b^m\prod_{j=1}^nF(\beta_j).$$
:::

__Proof.__ $G(\alpha_i)=b\prod_j(\alpha_i-\beta_j)$, so the left side is $a^nb^m$ times the product of all $mn$ differences $\alpha_i-\beta_j$. In the same way the right side is $(-1)^{mn}a^nb^m$ times the product of all $mn$ differences $\beta_j-\alpha_i$. Changing the sign of all $mn$ factors gives $(-1)^{mn}$. Repeated roots appear the right number of times on both sides, and a common root makes both sides $0$. $\square$

So a product over a long list of roots can be traded for a product over a short one. The case used most often has $F(z)=z^m-c$ and a monic quadratic $G$ with roots $\beta$, $\gamma$. The sign is $+$, and
$$\prod_{z^m=c}G(z)=\left(\beta^m-c\right)\left(\gamma^m-c\right).$$
Three details go wrong most often: the leading coefficient of $G$, which is taken to the power $m$ and not once; the sign, when $m$ and $n$ are both odd; and a repeated root of either polynomial, which counts each time.

{{item:c-sign}}

{{item:e-aime24}}

### When the short list has awkward roots

If $\beta$ and $\gamma$ are irrational, expand:
$$\begin{aligned}&\left(\beta^m-c\right)\left(\gamma^m-c\right)\\&\qquad=(\beta\gamma)^m-c\left(\beta^m+\gamma^m\right)+c^2.\end{aligned}$$
The power sum $\beta^m+\gamma^m$ satisfies a linear recurrence with the coefficients of $G$ (A3.3.1), so it is found without the roots. For a cubic $G$ it is often quicker to reduce $\beta^m$ modulo $G$ first (A3.3.4).

{{item:e-cmimc19}}

### Roots on the unit circle

If $|z|=1$, then $\bar z=\frac1z$. So for a list of numbers on the unit circle, conjugating the sum gives the sum of the reciprocals: the elementary symmetric sums are tied together by $\overline{e_1}=\dfrac{e_{n-1}}{e_n}$.

There is also a check on every product over roots. If $F$ and $G$ have real coefficients, the nonreal roots of $F$ come in conjugate pairs, and each pair contributes $G(z)G(\bar z)=|G(z)|^2\ge0$. So the sign of $\prod G(\alpha_i)$ is decided by the real roots of $F$ alone. In {{ref:e-aime24}} the only real root is $1$, and the sampled quadratic is positive there, so the product had to be positive.

{{item:e-duke10}}

### Practice

{{item:p-pumac22}}

{{item:p-pumac15}}

{{item:p-lehigh12}}

{{item:p-bmt14}}

{{item:p-lehigh24}}

{{item:p-pumac19}}

{{item:p-bmt15}}

{{item:p-aime23}}

{{item:p-hmmt21}}` },
    "A3.9.2": { body: String.raw`### A reciprocal is a polynomial

Over the $n$th roots of unity, division can be avoided. If $z^n=1$, then
$$\begin{aligned}a^n-1&=a^n-z^n\\&=(a-z)\left(a^{n-1}+a^{n-2}z+\dots+z^{n-1}\right).\end{aligned}$$
Dividing by $(a-z)(a^n-1)$ writes $\frac1{a-z}$ as a polynomial in $z$, and sums of powers of roots of unity are known: $\sum z^k$ is $n$ when $n\mid k$ and $0$ otherwise (A2.20.4).

:::theorem recip | Reciprocals over the roots of unity | reciprocal-sum formula
Let $a^n\ne1$. If $z^n=1$, then
$$\frac1{a-z}=\frac{a^{n-1}+a^{n-2}z+\dots+z^{n-1}}{a^n-1}.$$
Hence, over all $n$ roots, $\displaystyle\sum_{z^n=1}\frac1{a-z}=\frac{n\,a^{n-1}}{a^n-1}$.
:::

__Proof.__ The first statement is the factorization above; $a\ne z$ because $a^n\ne1=z^n$. Summing over the roots, only the term $a^{n-1}z^0$ survives, and it is counted $n$ times. $\square$

{{item:c-recip}}

{{item:e-pumac08}}

{{item:e-cmimc18}}

### Removing a root

At $a=1$ the sum breaks down, because the root $z=1$ makes a denominator $0$. If the problem excludes that root, remove it from the polynomial first:
$$\prod_{z\ne1}(x-z)=\frac{x^n-1}{x-1}=1+x+\dots+x^{n-1}.$$
At $x=1$ this gives $\prod(1-z)=n$ (A2.20.4). Moving slightly off that point gives more. For $n=4$ the three numbers $\frac1{1-z}$ are $\frac{1+i}2,\frac12,\frac{1-i}2$. Their sum is $\frac32$, the sum of their squares is $\frac14$, and the sum of the squares of their absolute values is $\frac54$.

:::theorem deleted | Removing the root one | deleted-root rule
Let $n\ge2$, and let $z$ run over the $n-1$ roots of $z^n=1$ other than $1$.
1. $\displaystyle\sum\frac1{1-z}=\frac{n-1}2$.
2. $\displaystyle\sum\frac1{(1-z)^2}=-\frac{(n-1)(n-5)}{12}$.
3. $\displaystyle\sum\frac1{|1-z|^2}=\frac{n^2-1}{12}$.
:::

__Proof.__ Put $x=1+h$. Each factor is $1+h-z=(1-z)\left(1+\frac h{1-z}\right)$, and $\prod(1-z)=n$, so
$$\begin{aligned}&\prod\left(1+\frac h{1-z}\right)\\&\qquad=\frac{(1+h)^n-1}{nh}\\&\qquad=1+\frac{n-1}2h+\frac{(n-1)(n-2)}6h^2+\cdots.\end{aligned}$$
Both sides are polynomials in $h$. On the left, the coefficient of $h$ is the sum $S$ of the numbers $\frac1{1-z}$, and the coefficient of $h^2$ is the sum $B$ of their products in pairs. This is part 1, and the sum of the squares is
$$\begin{aligned}S^2-2B&=\frac{(n-1)^2}4-\frac{(n-1)(n-2)}3\\&=-\frac{(n-1)(n-5)}{12}.\end{aligned}$$
For part 3 let $w=\frac1{1-z}$. Since $\bar z=\frac1z$,
$$\bar w=\frac1{1-\frac1z}=\frac z{z-1}=1-w,$$
so $|w|^2=w\bar w=w-w^2$. Summing, $\frac{n-1}2+\frac{(n-1)(n-5)}{12}=\frac{(n-1)(n+1)}{12}$. $\square$

The numbers $|1-z|$ are the distances from one vertex of a regular $n$-gon to the others, so part 3 is a statement about chords. Parts 2 and 3 are different sums, and part 2 can even be $0$.

{{item:e-own-squares}}

{{item:c-pole}}

### Weights that grow

A sum $\sum kz^k$ is handled as in Section A3.7.4: multiply by $1-z$ and subtract. With $z^n=1$ and $z\ne1$ the geometric part vanishes and only the last term is left. An infinite series $1+z+z^2+\cdots=\frac1{1-z}$ needs $|z|<1$, and its real and imaginary parts are two real series at once.

### Sorting the roots by order

Some of the roots of $z^{12}=1$ already solve $z^4=1$ or $z^3=1$. The __order__ of a root of unity $z$ is the least $d\ge1$ with $z^d=1$, and then $z^n=1$ exactly when $d\mid n$. The roots of order exactly $n$ are the __primitive__ $n$th roots of unity. They are the powers $e^{2\pi ik/n}$ with $\gcd(k,n)=1$, so there are $\varphi(n)$ of them (N2.4.1). {{ref:fig:orders}} shows the orders for $n=12$.

{{fig:orders}}

Giving each order its own polynomial breaks $x^n-1$ into pieces that do not depend on $n$.

:::theorem cyclotomic | Cyclotomic polynomials | ; cyclotomic polynomial
Let $\Phi_n(x)=\prod(x-z)$ over the primitive $n$th roots of unity $z$.
1. $x^n-1=\displaystyle\prod_{d\mid n}\Phi_d(x)$.
2. $\Phi_n$ is monic of degree $\varphi(n)$ and has integer coefficients.
3. If the prime $p$ divides $n$, then $\Phi_{pn}(x)=\Phi_n\left(x^p\right)$.
:::

__Proof.__ Every root of $x^n-1$ has exactly one order $d$, a divisor of $n$, and every number of such an order is a root. This is part 1. For part 2, suppose that all $\Phi_d$ with $d<n$ are monic with integer coefficients. By part 1, $\Phi_n$ is the quotient of $x^n-1$ by a product of some of them, and division by a monic polynomial with integer coefficients keeps the coefficients integers. For part 3, if $z$ has order $pn$, then $z^p$ has order $n$. So the $\varphi(pn)$ different roots of $\Phi_{pn}$ are roots of $\Phi_n\left(x^p\right)$. Since $p\mid n$, $\varphi(pn)=p\,\varphi(n)$, which is the degree of $\Phi_n\left(x^p\right)$, and both polynomials are monic. $\square$

For a prime $p$, only the root $1$ is removed, so $\Phi_p(x)=1+x+\dots+x^{p-1}$. The others follow by division: $\Phi_1=x-1$, $\Phi_2=x+1$, $\Phi_4=x^2+1$, $\Phi_6=x^2-x+1$, and
$$x^6-1=(x-1)(x+1)\left(x^2+x+1\right)\left(x^2-x+1\right).$$

{{item:c-cyc}}

{{item:e-chmmc10}}

### Practice

{{item:p-chmmc19}}

{{item:p-ahsme64}}

{{item:p-bmt19}}

{{item:p-pumac25}}

{{item:p-pumac17}}

{{item:p-chmmc20}}

{{item:p-ahsme84}}

{{item:p-aime94}}

{{item:p-aime04}}

{{item:p-aime13}}` },
    "A3.9.3": { body: String.raw`### Four samples

Evaluate $P(x)=(1+x)^8$ at the four points $1,i,-1,-i$. Since $(1+i)^2=2i$, the values are $256,16,0,16$. In their sum, the term $\binom8kx^k$ contributes $\binom8k\left(1+i^k+i^{2k}+i^{3k}\right)$, which is $4\binom8k$ when $4\mid k$ and $0$ otherwise. So
$$\binom80+\binom84+\binom88=\frac{256+16+0+16}4=72.$$
To select another class modulo $4$, multiply the samples by powers of $i$ before adding. The same works for every $n$, and for sample points on a circle of any radius.

:::theorem wfilter | The weighted filter | weighted filter
Let $P(x)=\sum_ka_kx^k$, let $n\ge1$, and let $c\ne0$. For $r=0,1,\dots,n-1$ let
$$B_r=\sum_{k\equiv r\ (\mathrm{mod}\ n)}a_kc^k.$$
1. $B_r=\dfrac1n\displaystyle\sum_{j=0}^{n-1}\zeta^{-rj}P\left(c\,\zeta^j\right)$.
2. $P\left(c\,\zeta^j\right)=\displaystyle\sum_{r=0}^{n-1}B_r\zeta^{rj}$.
:::

__Proof.__ The right side of part 1 is
$$\sum_ka_kc^k\cdot\frac1n\sum_{j=0}^{n-1}\zeta^{(k-r)j},$$
and the inner mean is $1$ when $n\mid k-r$ and $0$ otherwise. For part 2, group the terms of $P\left(c\zeta^j\right)=\sum_ka_kc^k\zeta^{kj}$ by the residue $r$ of $k$, using $\zeta^{kj}=\zeta^{rj}$. $\square$

Each part says something different. Part 1 recovers the $n$ totals from the $n$ samples. Part 2 recovers the samples from the totals. So the samples and the totals carry exactly the same information, and nothing finer than the totals can ever be deduced from the samples. The polynomials $x$ and $x^5$ agree at all four fourth roots of unity, and no amount of cleverness will separate their coefficients from those four values.

{{item:c-class}}

{{item:e-own-fourth}}

### Changing the radius or the phase

What the samples see is the weighted total $B_r$, with weight $c^k$ on $a_k$. Replacing $c$ by $c\,\zeta^m$ gives the same $n$ points in another order. Replacing $c$ by a number $c'$ with $c'^n\ne c^n$ gives $n$ new points, and inside each class the weights are no longer proportional to the old ones. That separates coefficients which the first samples left together.

{{item:e-own-radius}}

{{item:c-phase}}

### One value instead of the classes

Sometimes the quantity wanted is itself a value of the polynomial at a root of unity, and then no filter is needed. A sum $\sum_ka_ki^k$ looks like a sum over four classes, but it is just $P(i)$.

{{item:e-aime98}}

### Practice

{{item:p-ahsme66}}

{{item:p-cst07}}

{{item:p-ahsme77}}

{{item:p-aime19}}

{{item:p-amc17}}` },
    "A3.9.4": { body: String.raw`### One equation for circles and lines

Squared distances have no square roots, so a locus is easiest to handle in the form
$$A|z|^2+2\operatorname{Re}(Bz)+C=0,$$
where $A$ and $C$ are real and $B$ is complex. If $A\ne0$, completing the square gives
$$\left|z+\frac{\bar B}A\right|^2=\frac{|B|^2-AC}{A^2}:$$
a circle with center $-\frac{\bar B}A$ when $|B|^2>AC$, one point when $|B|^2=AC$, and nothing when $|B|^2<AC$. If $A=0$ and $B\ne0$ it is a line. Every circle and every line has such an equation.

Now let $w=\frac1z$. Dividing the equation by $|z|^2$ turns it into an equation for $w$: $\frac{Bz}{|z|^2}=\frac B{\bar z}=B\bar w$, and $\operatorname{Re}\left(B\bar w\right)=\operatorname{Re}\left(\bar Bw\right)$.

:::theorem locus | Circles and lines under a reciprocal | circle–line rule
Let $K$ be a circle or line with equation $A|z|^2+2\operatorname{Re}(Bz)+C=0$. The points $w=\frac1z$ with $z\ne0$ on $K$ are exactly the nonzero solutions of
$$C|w|^2+2\operatorname{Re}\left(\bar Bw\right)+A=0.$$
1. The image is a line when $K$ passes through $0$, and a circle otherwise.
2. The point $w=0$ satisfies the image equation exactly when $K$ is a line. It is then missing from the image.
:::

__Proof.__ For $z\ne0$ the two equations differ by the factor $|z|^2$, so $z$ satisfies the first exactly when $w$ satisfies the second. $K$ passes through $0$ exactly when $C=0$, and $w=0$ satisfies the second equation exactly when $A=0$. No $z$ has $\frac1z=0$. $\square$

{{item:c-inv}}

### Any fractional-linear map

For $w=\dfrac{az+b}{cz+d}$ with $c\ne0$ and $ad-bc\ne0$,
$$w=\frac ac-\frac{ad-bc}c\cdot\frac1{cz+d}.$$
So the map is a reciprocal with a similarity before it and another after it, and similarities send circles to circles and lines to lines. The number $-\frac dc$ is the __pole__, where $w$ is undefined, and $\frac ac$ is the one value that $w$ never takes. Therefore a circle or line goes to a line exactly when it passes through the pole, and when a line is mapped, the point $\frac ac$ is missing from its image.

In practice the decomposition is not carried out. Solve for $z$ in terms of $w$ and substitute it into the condition on $z$. Multiplying by the squared modulus of the denominator clears it. If the condition is a comparison of distances, keep it as one: it may translate into another comparison of distances at once.

{{item:e-own-image}}

{{fig:image}}

{{item:e-own-hole}}

{{fig:hole}}

{{item:c-line}}

### A sum that must be real

Not every rational map is fractional-linear. For $z+\frac1z$ the useful question is when the value is real. Write $z=re^{i\theta}$, where $e^{i\theta}=\cos\theta+i\sin\theta$. The imaginary part of $z+\frac1z$ is $\left(r-\frac1r\right)\sin\theta$, so the value is real exactly when $z$ is real or $|z|=1$.

{{item:e-pumac22}}

### Practice

{{item:p-utah17}}

{{item:p-lehigh26}}

{{item:p-amc22}}

{{item:p-arml12}}

{{item:p-hmmt12}}` },
    "A3.9.5": { body: String.raw`### Lists that keep their shape

Three numbers $u_0,u_1,u_2$ sit around a circle. At every step each number is replaced by itself plus the next one, all at once, as {{ref:fig:ring}} shows. Starting from $1,0,0$, the lists are $1,0,1$, then $1,1,2$, then $2,3,3$. The state is a vector and the step is a matrix (A2.21.5), but a power of a $3\times3$ matrix is not pleasant to compute.

{{fig:ring}}

Look instead for lists that the step only multiplies. The constant list $1,1,1$ becomes $2,2,2$. With $\omega=\cos120^\circ+i\sin120^\circ$, the list $1,\omega,\omega^2$ becomes $1+\omega,\ \omega+\omega^2,\ \omega^2+1$, which is $(1+\omega)$ times the old list. The list $1,\omega^2,\omega$ is multiplied by $1+\omega^2$ in the same way. Every other list is a mixture of these three, and the filter finds the mixture.

:::theorem modes | Modes of a cyclic rule | mode decomposition
Let $u_0,\dots,u_{n-1}$ stand on a cycle, with indices read modulo $n$, and let one step replace every $u_j$ by $c_0u_j+c_1u_{j+1}+\dots+c_{n-1}u_{j+n-1}$. Put $C(x)=c_0+c_1x+\dots+c_{n-1}x^{n-1}$.
1. The list $u_j=\zeta^{rj}$ is multiplied by $C\left(\zeta^r\right)$ in each step.
2. Every list can be written in exactly one way as $u_j=\displaystyle\sum_{r=0}^{n-1}b_r\zeta^{rj}$, with $b_r=\dfrac1n\displaystyle\sum_{j=0}^{n-1}u_j\zeta^{-rj}$.
3. After $t$ steps, the number in position $j$ is $\displaystyle\sum_{r=0}^{n-1}b_r\,C\left(\zeta^r\right)^t\zeta^{rj}$.
:::

__Proof.__ For part 1, the new entry in position $j$ is $\sum_mc_m\zeta^{r(j+m)}=\zeta^{rj}C\left(\zeta^r\right)$. For part 2, apply the {{ref:wfilter}} with $c=1$ to the polynomial $\sum_rb_rx^r$ of degree less than $n$: its values at $\zeta^j$ are the $u_j$, and part 1 of the filter recovers its coefficients, each class modulo $n$ holding a single one. Conversely, the $b_r$ so defined give back the $u_j$: with $U(x)=\sum_ju_jx^j$ they are $b_r=\frac1nU\left(\zeta^{-r}\right)$, and the filter applied to $U$ says $\sum_rb_r\zeta^{rj}=u_j$. Part 3 follows, since the step respects sums and multiples. $\square$

The lists $\zeta^{rj}$ are called the __modes__ of the cycle, and $C\left(\zeta^r\right)$ is the multiplier of mode $r$. The same modes work for every cyclic rule; only the multipliers change.

{{item:e-own-ring}}

If only the total of the list matters, one mode is enough. The entries of mode $r$ add to $\sum_j\zeta^{rj}=0$ for $r\ne0$, so the total is $nb_0C(1)^t$: it is simply multiplied by $C(1)$ at each step, and the other modes disappear from the sum.

{{item:e-own-avg}}

{{item:c-hex}}

### Turning and stretching

A single complex number is the simplest state of all. The pair of real rules $a'=pa-qb$, $b'=qa+pb$ is multiplication of $a+bi$ by $p+qi$ (the turn and stretch of A2.21.5). So $t$ steps multiply by $(p+qi)^t$, and a path whose steps turn by a fixed angle and shrink by a fixed factor is a geometric series.

### Practice

{{item:p-ahsme80}}

{{item:p-bmt22}}

{{item:p-own-walk}}` }
  },
  close: { body: String.raw`### What this chapter established

- __Reversal.__ A product of $G$ over the roots of $F$ equals a product of $F$ over the roots of $G$, up to leading coefficients and the sign $(-1)^{mn}$ ({{ref:reverse}}).
- __Reciprocals.__ When $z^n=1$, $\frac1{a-z}$ is a polynomial in $z$ ({{ref:recip}}). If $z=1$ must be left out, remove it from the polynomial before evaluating ({{ref:deleted}}).
- __Orders.__ Sorted by order, the roots of $x^n-1$ split it into the polynomials $\Phi_d$ with $d\mid n$, whose coefficients are integers ({{ref:cyclotomic}}).
- __Filters.__ Samples at $c,c\zeta,\dots,c\zeta^{n-1}$ determine the $n$ weighted class totals and nothing finer ({{ref:wfilter}}). A new radius gives new information; a rotation by a multiple of $\frac{2\pi}n$ does not.
- __Loci.__ A fractional-linear map sends circles and lines to circles and lines. The image is a line when the curve passes through the pole, and the image of a line misses one point ({{ref:locus}}).
- __Modes.__ A cyclic rule multiplies each list $\zeta^{rj}$ by a number, so many steps cost a few powers ({{ref:modes}}).

### Signals to look for

- A product over all $n$th roots of unity: evaluate at the roots of the factor instead.
- A sum of fractions over roots of unity: turn each into a polynomial, or pair $w$ with $\bar w=1-w$.
- A product over the $k$ with $\gcd(k,n)=1$: it is $\Phi_n$, and repeated primes come out of the index.
- Coefficients in one residue class: average the samples. An alternating pattern of period $4$: evaluate at $i$.
- Points of modulus $1$: replace $\bar z$ by $\frac1z$.
- A condition on $\frac1z$ or $\frac{z-p}{z-q}$: compare distances, and look for the point that is lost.
- The same rule at every place of a circle: look at the lists it only multiplies.

### Where this goes next

Chapter A3.10 closes the book. It starts from the last point of Section A3.9.3: when measurements do not determine a polynomial, which questions about it can still be answered?

### Reference cards

- [[roots-of-unity]] The roots, their sum and their factorization.
- [[cyclotomic-polynomials]] Factoring $x^n-1$ by the orders of its roots.
- [[roots-of-unity-filter]] Selecting terms by residue class.
- [[roots-unity-distance-product]] Distances from a point to the vertices of a regular polygon.
- [[complex-modulus-argument]] Products of moduli and sums of arguments.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`The vertices are the roots of $x^5-1$. What is the product of the five distances from $2$ to the vertices?`,
      answer: "31",
      solution: String.raw`The distance from $2$ to a vertex $z$ is $|2-z|$, and $\prod(x-z)=x^5-1$ ({{ref:fig:c-open}}). At $x=2$ the product is $2^5-1=31$.

{{fig:c-open}}`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`What is the product of the five distances now?`,
      answer: "33",
      solution: String.raw`The new vertices are the old ones times $\cos36^\circ+i\sin36^\circ$, whose fifth power is $-1$. So they are the roots of $x^5+1$, and the product is $2^5+1=33$.`
    },
    "e-own-rev": {
      kind: "example",
      title: "Ten differences, grouped two ways",
      problem: String.raw`Find the product of $z^2+1$ over the five roots of $z^5=2$.`,
      solution: String.raw`__Regroup.__ Let $F(x)=x^5-2=\prod(x-z)$. Then $\prod(z-i)=(-1)^5F(i)$ and $\prod(z+i)=(-1)^5F(-i)$. The signs cancel in the product:
$$\prod\left(z^2+1\right)=F(i)F(-i)=(i-2)(-i-2)=\boxed5.$$

__The long way.__ Pairing conjugate roots gives $\left(\sqrt[5]4+1\right)|z_1^2+1|^2|z_2^2+1|^2$, with nested radicals in each factor. The roots of $z^2+1$ are simpler than the roots of $z^5-2$, and there are fewer of them.`
    },
    "c-sign": {
      kind: "checkpoint",
      q: String.raw`Find the product of $3z-6$ over the three roots of $z^3=1$.`,
      answer: "-189",
      solution: String.raw`$3z-6=3(z-2)$, so the leading coefficient contributes $3^3=27$. The rest is $\prod(z-2)=(-1)^3\left(2^3-1\right)=-7$. The product is $-189$.`
    },
    "e-aime24": {
      kind: "example",
      slug: "2024-aime-ii-13",
      solution: String.raw`__Reverse.__ As $k$ runs from $0$ to $12$, $\omega^k$ runs over all $13$th roots of unity, because $13$ is prime and $\omega\ne1$. The sampled polynomial is $G(z)=z^2-2z+2$, with roots $1\pm i$. By the {{ref:reverse}} with $F(z)=z^{13}-1$,
$$\prod_{k=0}^{12}G\left(\omega^k\right)=\left((1+i)^{13}-1\right)\left((1-i)^{13}-1\right).$$

__Evaluate.__ $(1+i)^2=2i$, so $(1+i)^{12}=(2i)^6=-64$ and $(1+i)^{13}=-64-64i$. The two factors are conjugates, so the product is $|-65-64i|^2=65^2+64^2=8321$. The remainder is $\boxed{321}$.

__Why not average?__ An average of samples over all the roots of unity picks out coefficients. This problem multiplies the samples, and a product is governed by where $G$ vanishes.`
    },
    "e-cmimc19": {
      kind: "example",
      slug: "2019-cmimc-algebra-and-number-theory-8",
      solution: String.raw`__The new roots as functions of $z$.__ On the unit circle $x=\frac12\left(z+\frac1z\right)$ and $iy=\frac12\left(z-\frac1z\right)$. So
$$2x+iy=\frac{3z}2+\frac1{2z}=\frac{3z^2+1}{2z}.$$

__The product.__ $Q(-2)=\prod\left(-2-\frac{3z^2+1}{2z}\right)$ over the $n=2019$ roots of unity, and
$$\begin{aligned}-2-\frac{3z^2+1}{2z}&=-\frac{3z^2+4z+1}{2z}\\&=-\frac{(3z+1)(z+1)}{2z}.\end{aligned}$$
Now $\prod z=1$, since $n$ is odd. The factors $-1$ and $\frac12$ give $-\frac1{2^n}$.

__Reverse each factor.__ With $F(x)=x^n-1$ and $n$ odd, $\prod(z+1)=-F(-1)=2$. Also
$$\begin{aligned}\prod(3z+1)&=3^n\cdot\left(-F\left(-\tfrac13\right)\right)\\&=3^n\left(\frac1{3^n}+1\right)=1+3^n.\end{aligned}$$

Together these give
$$Q(-2)=-\frac{2\left(1+3^{2019}\right)}{2^{2019}}=\boxed{-\frac{1+3^{2019}}{2^{2018}}}.$$
The points $2x+iy$ lie on an ellipse, not on a circle. The product was still a product over roots of unity, because each new root was a rational function of an old one.`
    },
    "e-duke10": {
      kind: "example",
      slug: "2010-duke-math-meet-individual-7",
      solution: String.raw`__Conjugate the sum.__ On the unit circle $\bar x=\frac1x$, so
$$\begin{aligned}xy+yz+zx&=xyz\left(\frac1x+\frac1y+\frac1z\right)\\&=1\cdot\overline{x+y+z}=1.\end{aligned}$$

__Evaluate.__ The numbers are the roots of $P(t)=t^3-t^2+t-1$. Then $(x+2)(y+2)(z+2)=-P(-2)=8+4+2+1=15$, so the absolute value is $\boxed{15}$.

__The numbers exist.__ $P(t)=(t-1)\left(t^2+1\right)$, so they are $1,i,-i$: each has modulus $1$, their sum is $1$ and their product is $1$.`
    },
    "p-lehigh12": {
      kind: "practice",
      slug: "2012-lehigh-math-contest-20",
      answer: "63",
      solution: String.raw`The vertices satisfy $(z-2)^6=1$: the center is $2$, the radius is $1$, and one vertex is $3$. So they are the roots of $(z-2)^6-1$. The degree is even, so the product of the roots is the constant term, $2^6-1=\boxed{63}$.

{{fig:hexes}}

{{ref:fig:hexes}} shows the same product as six distances from $0$ to the vertices.`
    },
    "p-bmt14": {
      kind: "practice",
      slug: "2014-bmt-analysis-7",
      answer: "289",
      solution: String.raw`$h(4)=\prod(4-r-s)$ over the roots $r$ of $f$ and $s$ of $g$. For fixed $r$, the product over $s$ is $g(4-r)$. Since $g(x)=(x-4)^2+1$, this is $r^2+1=-18+1=-17$. There are two values of $r$, so $h(4)=(-17)^2=\boxed{289}$.`
    },
    "p-pumac22": {
      kind: "practice",
      slug: "2022-pumac-division-a-geometry-3",
      answer: "101",
      solution: String.raw`Place the hexagon at the roots of $x^6=1$. The product of the distances is $\left|P^6-1\right|\le|P|^6+1\le65$. Equality needs $|P|=2$ and $P^6$ a negative real number, so $P^6=-64$, which has $6$ solutions ({{ref:fig:hexes}} has them on the outer circle). So $M=65$, $N=6$, and $M+N^2=\boxed{101}$.`
    },
    "p-pumac15": {
      kind: "practice",
      slug: "2015-pumac-division-a-algebra-5",
      answer: "16384",
      solution: String.raw`__An invariant.__ If $c=2ab-a-b+1$, then $2c-1=4ab-2a-2b+1=(2a-1)(2b-1)$. So the product of $2x-1$ over the numbers on the board never changes, and the final number $F$ does not depend on the choices.

__Its value.__ $2F-1=\prod\left(2\zeta_{15}^k-1\right)=2^{15}\prod\left(\zeta_{15}^k-\frac12\right)$. The last product is $(-1)^{15}\left(\frac1{2^{15}}-1\right)=1-\frac1{2^{15}}$. So $2F-1=2^{15}-1$ and $F=2^{14}=\boxed{16{,}384}$.`
    },
    "p-bmt15": {
      kind: "practice",
      slug: "2015-bmt-analysis-8",
      answer: "29",
      solution: String.raw`The factor is $G\left(\omega^k\right)$ with $G(z)=-\left(z^2-z-1\right)$. Let $\beta,\gamma$ be the roots of $z^2-z-1$, so $\beta+\gamma=1$ and $\beta\gamma=-1$. The leading coefficient contributes $(-1)^7$, and
$$\begin{aligned}\prod G&=-\left(\beta^7-1\right)\left(\gamma^7-1\right)\\&=-\left((-1)^7-\left(\beta^7+\gamma^7\right)+1\right)\\&=\beta^7+\gamma^7.\end{aligned}$$
The power sums satisfy $s_{k+1}=s_k+s_{k-1}$ with $s_0=2$, $s_1=1$: $2,1,3,4,7,11,18,29$. The product is $\boxed{29}$.`
    },
    "p-lehigh24": {
      kind: "practice",
      slug: "2024-lehigh-math-contest-28",
      answer: "15625",
      solution: String.raw`Let $P(x)=x^7-5=\prod(x-r_j)$. For each $i$,
$$\begin{aligned}\prod_{j=1}^7\left(r_i+r_j\right)&=(-1)^7P(-r_i)\\&=-(-5-5)=10.\end{aligned}$$
Multiplying over all $i$ gives $10^7$. This counts every pair $i<j$ twice, which is the square we want, and also the diagonal factors $2r_i$, whose product is $2^7\cdot5=640$. So the answer is $\dfrac{10^7}{640}=\boxed{15{,}625}$.`
    },
    "p-pumac19": {
      kind: "practice",
      slug: "2019-pumac-division-a-algebra-5",
      answer: "4072323",
      solution: String.raw`__The row $b=0$.__ Here $a\ne0$, and $\prod_{a=1}^{2016}\left(\omega^a-1\right)=\prod_{a=1}^{2016}\left(1-\omega^a\right)=2017$, since the number of factors is even.

__A row $b\ne0$.__ All $2017$ values of $a$ occur, and
$$\prod_{a}\left(\omega^a-\zeta^b\right)=-\left(\zeta^{2017b}-1\right)=1-\zeta^{2017b}.$$

__All rows.__ Since $2017$ and $2019$ are relatively prime, $2017b$ runs over the nonzero residues modulo $2019$ as $b$ does. So the rows $b\ne0$ multiply to $\prod_{b=1}^{2018}\left(1-\zeta^b\right)=2019$. The product is $2017\cdot2019=\boxed{4{,}072{,}323}$.`
    },
    "p-aime23": {
      kind: "practice",
      slug: "2023-aime-ii-8",
      answer: "24",
      hints: [String.raw`Which polynomial has fewer roots, and what is the seventh power of one of them?`],
      solution: String.raw`__Reverse.__ $\omega^k$ runs over the roots of $z^7=1$, and the factor is $G\left(\omega^k\right)$ with $G(z)=z^3+z+1$. Let $r$ run over the roots of $G$. Here $mn=21$ is odd, so the product is
$$-\prod\left(r^7-1\right)=\prod\left(1-r^7\right).$$

__Reduce the power.__ From $r^3=-r-1$: $r^6=r^2+2r+1$ and $r^7=r^3+2r^2+r=2r^2-1$. So $1-r^7=2(1-r)(1+r)$.

__Evaluate.__ $\prod(1-r)=G(1)=3$ and $\prod(1+r)=-G(-1)=1$. The product is $2^3\cdot3\cdot1=\boxed{24}$.`
    },
    "p-hmmt21": {
      kind: "practice",
      slug: "2021-hmmt-february-algebra-and-number-theory-7",
      answer: "1516",
      hints: [String.raw`What is the common modulus, and what does conjugation do to a number of that modulus? What is $x_1x_2$ in terms of $x^2$?`],
      solution: String.raw`__The modulus.__ $|xyz|=\sqrt{3+5}=2\sqrt2$, so each number has modulus $\sqrt2$ and $\bar x=\frac2x$.

__What is wanted.__ $x_1x_2=\frac12\operatorname{Im}\left(x^2\right)$, so the sum is $\frac12\operatorname{Im}\left(x^2+y^2+z^2\right)$.

__The symmetric sums.__ Let $s=x+y+z$ and $p=xyz$. Conjugating $s$ gives $\bar s=2\left(\frac1x+\frac1y+\frac1z\right)$, so $2(xy+yz+zx)=\bar sp$. Therefore $x^2+y^2+z^2=s^2-\bar sp$. The imaginary parts are
$$\operatorname{Im}s^2=2\cdot\frac{\sqrt3}2\cdot\sqrt5=\sqrt{15}$$
and, since $\bar sp=\left(-\frac{\sqrt3}2+i\sqrt5\right)\left(\sqrt3+i\sqrt5\right)$,
$$\operatorname{Im}\bar sp=-\frac{\sqrt{15}}2+\sqrt{15}=\frac{\sqrt{15}}2.$$

The sum is $\frac12\left(\sqrt{15}-\frac{\sqrt{15}}2\right)=\frac{\sqrt{15}}4$, its square is $\frac{15}{16}$, and $100a+b=\boxed{1{,}516}$.`
    },
    "c-recip": {
      kind: "checkpoint",
      q: String.raw`Find $\dfrac1{2-z}$ added over the three roots of $z^3=1$.`,
      answer: "12/7",
      solution: String.raw`With $a=2$ and $n=3$, the sum is $\dfrac{3\cdot2^2}{2^3-1}=\dfrac{12}7$. Directly, $z=1$ gives $1$, and the other two are conjugate with product $\frac17$ and sum $\frac57$.`
    },
    "e-pumac08": {
      kind: "example",
      slug: "2008-pumac-division-a-algebra-7",
      solution: String.raw`__The relation of least degree.__ From $x^9-1=\left(x^3-1\right)\left(x^6+x^3+1\right)$ and $x^3\ne1$ we get $x^6+x^3+1=0$. So $-x^6-x^3=1$.

__Divide by $1+x$.__ The left side is divisible by $1+x$, because $x^6+x^3=x^3\left(x^3+1\right)$ and $x^3+1=(x+1)\left(x^2-x+1\right)$. Hence
$$\frac1{1+x}=-x^3\left(x^2-x+1\right)=\boxed{-x^5+x^4-x^3}.$$

__Minimal degree.__ The six solutions of $x^6+x^3+1=0$ all satisfy the conditions. Two polynomials of degree at most $5$ that agree at all six are identical, so no other polynomial of degree at most $5$ works.

The {{ref:recip}} with $a=-1$, $n=9$ also gives a polynomial, of degree $8$, namely $\frac12\left(1-x+x^2-\cdots+x^8\right)$. Using the extra condition $x^3\ne1$ lowered the degree.`
    },
    "e-cmimc18": {
      kind: "example",
      slug: "2018-cmimc-algebra-7",
      solution: String.raw`__Recognize a real part.__ Let $n=2018$ and let $z=\cos\frac{2\pi k}n+i\sin\frac{2\pi k}n$, which runs over the $n$th roots of unity since $\frac{\pi k}{1009}=\frac{2\pi k}{2018}$. Then $|5+z|^2=25+10\operatorname{Re}z+1$, so each term is
$$\frac{5+\operatorname{Re}z}{|5+z|^2}=\operatorname{Re}\frac{5+\bar z}{|5+z|^2}=\operatorname{Re}\frac1{5+z}.$$

__Sum.__ By the {{ref:recip}} with $a=-5$ and $n$ even,
$$\begin{aligned}\sum\frac1{5+z}&=-\sum\frac1{-5-z}\\&=-\frac{n(-5)^{n-1}}{5^n-1}=\frac{n\,5^{n-1}}{5^n-1}.\end{aligned}$$
This is real, so the sum is $\boxed{\dfrac{2018\cdot5^{2017}}{5^{2018}-1}}$.

__A check on size.__ The mean of the terms is $\frac15$ times $\frac{5^{2018}}{5^{2018}-1}$, almost exactly $\frac15=\frac1{5+0}$. The mean of $\frac1{5+z}$ around the circle is nearly its value at the center.`
    },
    "e-own-squares": {
      kind: "example",
      title: "Squares that add to zero",
      problem: String.raw`Let $z$ run over the four fifth roots of unity other than $1$. Find $\sum\dfrac1{(1-z)^2}$ and $\sum\dfrac1{|1-z|^2}$. How can the first sum be what it is?`,
      solution: String.raw`__From the theorem.__ With $n=5$, part 2 of the {{ref:deleted}} gives $\boxed0$, and part 3 gives $\frac{24}{12}=\boxed2$.

__Directly.__ $\dfrac{(1+h)^5-1}{5h}=1+2h+2h^2+h^3+\frac{h^4}5$, so the four numbers have sum $2$ and pair sum $2$. Their squares add to $2^2-2\cdot2=0$.

__The meaning.__ A square of a complex number need not be positive. The four numbers are $\frac12\pm iy$ for two values of $y$, and $\left(\frac12\pm iy\right)^2$ has real part $\frac14-y^2$. One value of $y$ makes this positive and the other makes it negative, and for $n=5$ they cancel exactly. The absolute squares $\frac14+y^2$ are positive and cannot cancel. A sum of squares of complex numbers says nothing about distances.`
    },
    "c-pole": {
      kind: "checkpoint",
      q: String.raw`Consider $\sum\dfrac1{1+z}$ over all $n$ roots of $z^n=1$. Which statement is true?`,
      choices: [String.raw`It equals $\frac n2$ for every $n\ge1$.`, String.raw`It equals $\frac n2$ when $n$ is odd, and is undefined when $n$ is even.`, String.raw`It equals $0$ when $n$ is odd, because the roots cancel in pairs.`, String.raw`It equals $\frac{n-1}2$ for every $n\ge2$.`],
      answer: "B",
      solution: String.raw`(B). Take $a=-1$ in the {{ref:recip}}: for odd $n$, $\sum\frac1{-1-z}=\frac{n}{-2}$, so the sum is $\frac n2$. For even $n$ the root $z=-1$ makes a denominator $0$. The tempting (A) forgets that condition, which is $a^n\ne1$ in the theorem. (D) is the value after removing the bad root when $n$ is even, by symmetry with part 1 of the {{ref:deleted}}, but then the sum is no longer over all $n$ roots. (C) fails already for $n=1$.`
    },
    "c-cyc": {
      kind: "checkpoint",
      q: String.raw`Which polynomial is $\Phi_9(x)$?`,
      choices: [String.raw`$x^8+x^7+\dots+x+1$`, String.raw`$x^6+x^3+1$`, String.raw`$x^6-x^3+1$`, String.raw`$x^4+x^2+1$`],
      answer: "B",
      solution: String.raw`By part 3 with $p=3$, $\Phi_9(x)=\Phi_3\left(x^3\right)=x^6+x^3+1$. Also $x^9-1=\left(x^3-1\right)\left(x^6+x^3+1\right)$, and the first factor holds the orders $1$ and $3$. The first choice is $\Phi_3\Phi_9$: it still contains the two roots of order $3$. The degree has to be $\varphi(9)=6$.`
    },
    "e-chmmc10": {
      kind: "example",
      slug: "2010-chmmc-winter-individual-1",
      title: "A least common multiple of polynomials",
      solution: String.raw`__Factor.__ $x^n-1$ is the product of $\Phi_d$ over the divisors $d$ of $n$. Different $\Phi_d$ have no common root, and none of them occurs twice in any $x^n-1$. So the least common multiple needs each of $\Phi_1,\dots,\Phi_{10}$ exactly once.

__Degree.__ It is
$$\begin{aligned}&\varphi(1)+\varphi(2)+\dots+\varphi(10)\\&\quad=1+1+2+2+4+2+6+4+6+4=\boxed{32}.\end{aligned}$$
Adding the degrees $1+2+\dots+10=55$ would count the root $1$ ten times.`
    },
    "p-chmmc19": {
      kind: "practice",
      slug: "2019-chmmc-individual-7",
      answer: "1/3",
      solution: String.raw`The sum is the real part of $1+z+z^2+\cdots=\frac1{1-z}$ with $z=\frac13(\cos\theta+i\sin\theta)$. Let $c=\cos\theta$. Since $\frac1{1-z}=\frac{1-\bar z}{|1-z|^2}$, its real part is
$$\frac{1-\frac c3}{1-\frac{2c}3+\frac19}.$$
Setting this equal to $1$ gives $1-\frac c3=\frac{10}9-\frac{2c}3$, so $c=\boxed{\dfrac13}$.`
    },
    "p-ahsme64": {
      kind: "practice",
      slug: "1964-ahsme-34",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Multiply by $1-i$ and subtract:
$$(1-i)s=\left(1+i+\dots+i^n\right)-(n+1)i^{n+1}.$$
Since $4\mid n$, the geometric part is $1$ and $i^{n+1}=i$. So
$$\begin{aligned}s&=\frac{1-(n+1)i}{1-i}=\frac{\left(1-(n+1)i\right)(1+i)}2\\&=\frac{n+2-ni}2,\end{aligned}$$
choice $\boxed{\text{(C)}}$. For $n=0$ this gives $1$, as it should.`
    },
    "p-bmt19": {
      kind: "practice",
      slug: "2019-bmt-discrete-math-9",
      answer: "14",
      solution: String.raw`The numbers $\zeta=e^{ki\pi/7}$ are the fourteen $14$th roots of unity, and $\dfrac1{1-z\zeta}=\dfrac{z^{-1}}{z^{-1}-\zeta}$. With $a=z^{-1}$ and $n=14$, the sum is
$$\frac{a\cdot14a^{13}}{a^{14}-1}=\frac{14}{1-z^{14}}.$$
Here $z$ has modulus $1$ and argument $45^\circ$, so $z^{14}$ has argument $630^\circ$, that is $z^{14}=-i$. The sum is $\dfrac{14}{1+i}=7-7i$, and $a+b=7+7=\boxed{14}$.`
    },
    "p-pumac25": {
      kind: "practice",
      slug: "2025-pumac-division-a-number-theory-6",
      answer: "3780",
      solution: String.raw`The product is $\Phi_{2025}(x)$, with $2025=3^4\cdot5^2$. Part 3 of {{ref:cyclotomic}} removes a prime from the index as long as it still divides what is left. Used three times with $3$ and once with $5$, it gives
$$\Phi_{2025}(x)=\Phi_{15}\left(x^{135}\right).$$

__The small polynomial.__ By part 1,
$$\begin{aligned}\Phi_{15}(x)&=\frac{\left(x^{15}-1\right)(x-1)}{\left(x^3-1\right)\left(x^5-1\right)}\\&=x^8-x^7+x^5-x^4+x^3-x+1.\end{aligned}$$
Its exponents add up to $8+7+5+4+3+1+0=28$. Each is multiplied by $135$, so the sum is $28\cdot135=\boxed{3780}$.`
    },
    "p-ahsme84": {
      kind: "practice",
      slug: "1984-ahsme-30",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$w^9=1$ and $w\ne1$. Let $S=w+2w^2+\dots+9w^9$. Then
$$\begin{aligned}(1-w)S&=\left(w+w^2+\dots+w^9\right)-9w^{10}\\&=-9w.\end{aligned}$$
So $|S|=\dfrac9{|1-w|}$. The chord $|1-w|$ of the unit circle subtends $40^\circ$, so its length is $2\sin20^\circ$, and $\dfrac1{|S|}=\frac29\sin20^\circ$, choice $\boxed{\text{(B)}}$.`
    },
    "p-pumac17": {
      kind: "practice",
      slug: "2017-pumac-division-a-algebra-6",
      answer: "3",
      solution: String.raw`__The two sums.__ Let $n=1000$. For Kenneth's reciprocals to exist, $a^n\ne1$. By the {{ref:recip}} his sum is $\sum\dfrac1{\omega-a}=-\dfrac{na^{n-1}}{a^n-1}$. The inverses of the roots are the roots again, with sum $0$, so Ellen's sum is $-na$.

__Equal.__ $a^{999}=a\left(a^{1000}-1\right)$, so $a=0$ or $a^{998}=a^{1000}-1$. With $t=a^2>0$ the second equation is $t^{499}(t-1)=1$. The left side is at most $0$ for $t\le1$, and for $t>1$ it increases from $0$ without bound. So there is exactly one $t$, and it is greater than $1$. It gives two values $a=\pm\sqrt t$, neither of modulus $1$. In all there are $\boxed3$ values.`
    },
    "p-chmmc20": {
      kind: "practice",
      slug: "2020-chmmc-individual-11",
      answer: "68",
      hints: [String.raw`Which vertices of the $n$-gon already belong to a smaller polygon in the list? Is there a $2$-gon in the list?`],
      solution: String.raw`Put $A=1$ on the unit circle, so the vertices of the $n$-gon are the $n$th roots of unity.

__Which points are new.__ A vertex whose order is $d$ is a vertex of the $d$-gon. If $3\le d<n$ it is not new, and $d=1$ is $A$ itself. The order $d=2$, the point $-1$, needs care: there is no $2$-gon. It first appears in the square, so it is new for $n=4$ only ({{ref:fig:polygons}}). For $n\ne4$ the new points are the $\varphi(n)$ primitive $n$th roots of unity.

{{fig:polygons}}

__Their product.__ Let $\pi(n)$ be the product of $|1-z|$ over the primitive $n$th roots. The $n$th roots other than $1$ are the primitive $d$th roots for the divisors $d>1$ of $n$, so $\prod_{d\mid n,\,d>1}\pi(d)=n$. For $n=p^k$ this gives $\pi(p)\pi\left(p^2\right)\cdots\pi\left(p^k\right)=p^k$ for every $k$, so $\pi\left(p^k\right)=p$. If $n$ is not a prime power, its prime-power divisors already contribute the whole of $n$. By induction the other proper divisors contribute $1$, and so $\pi(n)=1$.

__Count.__ For $n=4$ the points are $i,-1,-i$, with product $\sqrt2\cdot2\cdot\sqrt2=4>2$. For other $n$ the product exceeds $2$ exactly when $n$ is a power of an odd prime: the $24$ odd primes below $100$, and $9,27,81,25,49$. Of the $98$ integers from $3$ to $100$, this removes $1+29=30$, leaving $\boxed{68}$.`
    },
    "p-aime94": {
      kind: "practice",
      slug: "1994-aime-13",
      answer: "850",
      hints: [String.raw`The question asks about reciprocals. What equation does $\frac1x$ satisfy?`],
      solution: String.raw`$x=0$ is not a root. Dividing by $x^{10}$ gives $\left(13-\frac1x\right)^{10}=-1$. So $\frac1r=13-\varepsilon$, where $\varepsilon$ runs over the ten roots of $\varepsilon^{10}=-1$. These have modulus $1$ and sum $0$. Over all ten roots,
$$\begin{aligned}\sum\frac1{|r|^2}&=\sum|13-\varepsilon|^2\\&=\sum\left(169+1-26\operatorname{Re}\varepsilon\right)=1{,}700.\end{aligned}$$
Each conjugate pair $r,\bar r$ is counted twice here and once in the problem, so the answer is $\boxed{850}$.`
    },
    "p-aime04": {
      kind: "practice",
      slug: "2004-aime-i-13",
      answer: "482",
      hints: [String.raw`The sum in the brackets has a short closed form. What does it do to the whole polynomial?`],
      solution: String.raw`__Clear the denominator.__ $1+x+\dots+x^{17}=\dfrac{x^{18}-1}{x-1}$, so
$$\begin{aligned}(x-1)^2P(x)&=\left(x^{18}-1\right)^2-x^{17}(x-1)^2\\&=x^{36}-x^{19}-x^{17}+1\\&=\left(x^{19}-1\right)\left(x^{17}-1\right).\end{aligned}$$

__Remove the root one.__ The right side has the root $1$ twice, once in each factor, and the factor $(x-1)^2$ takes both away. So the $34$ zeros of $P$ are the $19$th roots and the $17$th roots of unity other than $1$.

__The smallest angles.__ In order, $\frac1{19}<\frac1{17}<\frac2{19}<\frac2{17}<\frac3{19}<\frac3{17}$. The first five add to $\frac6{19}+\frac3{17}=\frac{102+57}{323}=\frac{159}{323}$. Since $159=3\cdot53$ and $323=17\cdot19$, the fraction is reduced, and $m+n=\boxed{482}$.`
    },
    "p-aime13": {
      kind: "practice",
      slug: "2013-aime-i-14",
      answer: "36",
      hints: [String.raw`Two series in $\cos k\theta$ and $\sin k\theta$: of which one complex series are they the parts?`],
      solution: String.raw`__One series.__ Let $z=\frac i2\left(\cos\theta+i\sin\theta\right)$. Then $z^k=\frac{i^k}{2^k}\left(\cos k\theta+i\sin k\theta\right)$. For $k=1$ this is $-\frac12\sin\theta+\frac i2\cos\theta$, and for $k=2$ it is $-\frac14\cos2\theta-\frac i4\sin2\theta$: the terms of $Q$ in the real part and of $P$ in the imaginary part. Multiplying by $i^k$ repeats this pattern with period $4$, matching the signs given. So, as $|z|=\frac12<1$,
$$Q+iP=1+z+z^2+\cdots=\frac1{1-z}.$$

__The ratio.__ $1-z=1+\frac12\sin\theta-\frac i2\cos\theta$, and $\frac1{1-z}$ is a positive multiple of its conjugate. So
$$\frac PQ=\frac{\frac12\cos\theta}{1+\frac12\sin\theta}=\frac{\cos\theta}{2+\sin\theta}=\frac{2\sqrt2}7.$$

__Solve.__ Let $s=\sin\theta$. Squaring $7\cos\theta=2\sqrt2(2+s)$ gives $49\left(1-s^2\right)=8(2+s)^2$, or $57s^2+32s-17=0$. Its roots are $s=\frac{-32\pm70}{114}$, that is $\frac13$ and $-\frac{17}{19}$. Since $\pi\le\theta<2\pi$, $s\le0$, so $s=-\frac{17}{19}$; there $\cos\theta>0$ for a $\theta$ in the fourth quadrant, as the ratio requires. The answer is $17+19=\boxed{36}$.`
    },
    "c-class": {
      kind: "checkpoint",
      q: String.raw`Let $P(x)=(1+x)^6$. Its values at $1,i,-1,-i$ are $64,-8i,0,8i$. Use the {{ref:wfilter}} to find the sum of the coefficients of $x^k$ with $k\equiv1\pmod4$.`,
      answer: "12",
      solution: String.raw`With $n=4$, $c=1$, $r=1$, multiply the samples by $1,i^{-1},i^{-2},i^{-3}$, which are $1,-i,-1,i$: $64+(-i)(-8i)+0+i(8i)=64-8-8=48$. Dividing by $4$ gives $12$. Directly, $\binom61+\binom65=12$.`
    },
    "e-own-fourth": {
      kind: "example",
      title: "Every fourth binomial coefficient",
      problem: String.raw`Find $\displaystyle\binom{20}0+\binom{20}4+\binom{20}8+\binom{20}{12}+\binom{20}{16}+\binom{20}{20}$, and a formula for the same sum with $20$ replaced by any $N\ge1$.`,
      solution: String.raw`__Sample.__ $P(x)=(1+x)^N$ has $P(1)=2^N$ and $P(-1)=0$. The number $1+i$ has modulus $\sqrt2$ and argument $45^\circ$, so $P(i)=2^{N/2}\left(\cos45N^\circ+i\sin45N^\circ\right)$, and $P(-i)$ is its conjugate.

__Average.__ With $r=0$,
$$\sum_{4\mid k}\binom Nk=\frac{2^N+2\cdot2^{N/2}\cos45N^\circ}4.$$
For $N=20$, $\cos900^\circ=-1$, and the sum is $\dfrac{1{,}048{,}576-2{,}048}4=\boxed{261{,}632}$.

__How far from equal?__ A quarter of all subsets of a $20$-element set would be $262{,}144$. The class differs from that by $512$, which is about $2^{N/2}$ while the class itself is about $2^N$: the larger $N$ is, the more evenly the four classes share the total.`
    },
    "e-own-radius": {
      kind: "example",
      title: "A second circle of samples",
      problem: String.raw`A polynomial $P$ of degree at most $7$ satisfies $P(z)=3z$ whenever $z^4=1$. What can be said about its coefficients? Suppose also that $P(z)=18z$ whenever $z^4=16$. Find $P$.`,
      solution: String.raw`__One circle.__ The samples at the fourth roots of unity are those of the polynomial $3x$. So the class totals are $a_1+a_5=3$ and $a_r+a_{r+4}=0$ for $r=0,2,3$. Nothing more follows: $3x$, $3x^5$ and $x+2x^5+x^2-x^6$ all pass the test.

__Two circles.__ The points with $z^4=16$ are $2,2i,-2,-2i$, so now $c=2$. In class $r$ the total is $2^ra_r+2^{r+4}a_{r+4}$, and it must match that of $18x$:
$$a_1+16a_5=18,\qquad a_r+16a_{r+4}=0\ \ (r=0,2,3).$$
With the first set, $15a_5=15$, so $a_5=1$ and $a_1=2$. For the other classes $15a_{r+4}=0$, so both coefficients are $0$. Hence $P(x)=\boxed{x^5+2x}$.

__Check.__ If $z^4=1$ then $z^5+2z=3z$, and if $z^4=16$ then $z^5+2z=18z$.`
    },
    "c-phase": {
      kind: "checkpoint",
      q: String.raw`The values of a polynomial $P$ at $1,i,-1,-i$ are known. Which further set of values can give new information about its coefficients?`,
      choices: [String.raw`The values at $-1,-i,1,i$`, String.raw`The values at $i,-1,-i,1$, each divided by $i$`, String.raw`The values at the four points of modulus $1$ and argument $45^\circ,135^\circ,225^\circ,315^\circ$`, String.raw`The values of $P(x)+x^4-1$ at $1,i,-1,-i$`],
      answer: "C",
      solution: String.raw`(C). Those points satisfy $z^4=-1$, so the class totals become $c^r\left(a_r-a_{r+4}+a_{r+8}-\cdots\right)$ instead of $a_r+a_{r+4}+a_{r+8}+\cdots$. The tempting (A) and (B) use the same four points in another order, and (D) adds a polynomial that is $0$ at all of them. The radius did not have to change; what matters is that $c^4$ changes.`
    },
    "e-aime98": {
      kind: "example",
      slug: "1998-aime-13",
      solution: String.raw`__Split by whether $9$ is used.__ Subsets of $\{1,\dots,9\}$ without $9$ contribute $S_8$. A subset with $9$ is $T\cup\{9\}$ for a subset $T$ of $\{1,\dots,8\}$. Since $9$ is the largest element, it comes last, so the elements of $T$ keep their places and again contribute $S_8$ in total.

__The nines.__ If $|T|=k$, then $9$ stands in place $k+1$ and contributes $9i^{k+1}$. There are $\binom8k$ such $T$, so the nines give
$$9i\sum_{k=0}^8\binom8ki^k=9i(1+i)^8=9i\cdot16=144i.$$
The sum looks like four residue classes with weights $1,i,-1,-i$. It is one value of $(1+x)^8$.

__Add.__ $S_9=2S_8+144i=-352-128i+144i=-352+16i$, so $|p|+|q|=\boxed{368}$.`
    },
    "p-cst07": {
      kind: "practice",
      slug: "2007-columbus-state-tournament-48",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Let $P(x)=\left(1+2x+3x^2-4x^3\right)^9$. The coefficients of the even powers add to $\dfrac{P(1)+P(-1)}2$. Here $P(1)=2^9=512$ and $P(-1)=(1-2+3+4)^9=6^9=10{,}077{,}696$. The mean is $5{,}039{,}104$, choice $\boxed{\text{(D)}}$.`
    },
    "p-ahsme66": {
      kind: "practice",
      slug: "1966-ahsme-36",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`With $P(x)=\left(1+x+x^2\right)^n$, the sum is $\dfrac{P(1)+P(-1)}2=\dfrac{3^n+1}2$, choice $\boxed{\text{(E)}}$.`
    },
    "p-ahsme77": {
      kind: "practice",
      slug: "1977-ahsme-16",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The factor $i^n$ and the cosine both have period $4$ in $n$. For $n=0,1,2,3$ the cosines are $\frac{\sqrt2}2$ times $1,-1,-1,1$, so the products are $\frac{\sqrt2}2$ times
$$1,\ -i,\ (-1)(-1)=1,\ (-i)(1)=-i.$$
So every even $n$ gives $\frac{\sqrt2}2$ and every odd $n$ gives $-\frac{\sqrt2}2i$. From $0$ to $40$ there are $21$ even and $20$ odd values, and the sum is $\frac{\sqrt2}2(21-20i)$, choice $\boxed{\text{(D)}}$.`
    },
    "p-aime19": {
      kind: "practice",
      slug: "2019-aime-ii-8",
      answer: "53",
      solution: String.raw`$\eta=\frac{1+\sqrt3i}2$ satisfies $\eta^6=1$, and $2016$ is a multiple of $6$, so the condition is $a\eta^2+b\eta+c=2015+2019\sqrt3\,i$. Since $\eta^2=\frac{-1+\sqrt3i}2$, the imaginary part gives $\frac{\sqrt3}2(a+b)=2019\sqrt3$, so $a+b=4038$. Neither exceeds $2019$, so $a=b=2019$. The real part is $\frac{b-a}2+c=c$, so $c=2015$. Then $f(1)=a+b+c=6053$, with remainder $\boxed{53}$.`
    },
    "p-amc17": {
      kind: "practice",
      slug: "2017-amc-12a-25",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      hints: [String.raw`What do the moduli alone say about how often each kind of vertex is chosen?`],
      solution: String.raw`__Moduli.__ Two vertices have modulus $\sqrt2$, and four have modulus $\frac1{\sqrt8}\cdot\sqrt2=\frac12$. If $m$ choices are of the first kind, $|P|=2^{m/2}\cdot2^{-(12-m)}$, which is $1$ only when $\frac m2=12-m$, so $m=8$.

__Arguments.__ The four choices of the second kind have directions $e^{i\pi/4}$ times a uniformly random power of $i$. So their product has direction $e^{i\pi}$ times a power of $i$, and that power is uniform among $1,i,-1,-i$: whatever the first three are, the last one makes all four results equally likely. The eight choices $\pm\sqrt2i$ contribute $\pm1$, which only permutes the four results. So, given $m=8$, $P=-1$ with probability $\frac14$.

So $P=-1$ has probability
$$\begin{aligned}\binom{12}8\left(\frac13\right)^8\left(\frac23\right)^4\cdot\frac14&=\frac{495\cdot4}{3^{12}}\\&=\frac{220}{3^{10}}=\frac{2^2\cdot5\cdot11}{3^{10}},\end{aligned}$$
choice $\boxed{\text{(E)}}$. {{ref:fig:amc17}} shows the six vertices.

{{fig:amc17}}`
    },
    "c-inv": {
      kind: "checkpoint",
      q: String.raw`The circle $|z-2|=1$ is mapped by $w=\frac1z$. What is the radius of the image?`,
      answer: "1/3",
      solution: String.raw`$|z|^2-4\operatorname{Re}z+3=0$, so $A=1$, $B=-2$, $C=3$, and the image is $3|w|^2-4\operatorname{Re}w+1=0$ ({{ref:fig:c-inv}}). Its center is $\frac23$ and its radius is $\frac{\sqrt{4-3}}3=\frac13$. The points $z=1$ and $z=3$ go to $1$ and $\frac13$, the ends of a diameter. The center $2$ goes to $\frac12$, which is not the center of the image.

{{fig:c-inv}}`
    },
    "e-own-image": {
      kind: "example",
      title: "Two circles, two images",
      problem: String.raw`Let $w=\dfrac1{1-z}$. Find the image of the circle $|z|=1$ without the point $1$, and the image of the circle $|z|=2$.`,
      solution: String.raw`__Solve for $z$.__ $1-z=\frac1w$, so $z=1-\frac1w=\dfrac{w-1}w$ for $w\ne0$.

__The first circle.__ $|z|=1$ becomes $|w-1|=|w|$: the points equally far from $0$ and $1$. This is the line $\operatorname{Re}w=\frac12$. Every point of the line comes from some $z$, because $w=0$ is not on it, and $z=1$ never occurs, since $1-\frac1w\ne1$. The image is a line because the circle passes through the pole $z=1$. It explains part 3 of the {{ref:deleted}}: there $w+\bar w=1$ for every root of unity $z\ne1$.

__The second circle.__ $|z|=2$ becomes $|w-1|=2|w|$. Squaring, $|w|^2-2\operatorname{Re}w+1=4|w|^2$, or
$$3|w|^2+2\operatorname{Re}w-1=0,\qquad\left|w+\frac13\right|=\frac23.$$
The image is the circle with center $-\frac13$ and radius $\frac23$. As a check, $z=2$ and $z=-2$ go to $-1$ and $\frac13$, the ends of a diameter.

A comparison of distances with ratio $1$ gives a line, and with any other ratio a circle. {{ref:fig:image}} shows both images.`
    },
    "e-own-hole": {
      kind: "example",
      title: "A circle with a point missing",
      problem: String.raw`Find the image of the imaginary axis under the same map $w=\dfrac1{1-z}$.`,
      solution: String.raw`__Substitute.__ $z=1-\frac1w$ lies on the imaginary axis exactly when $\operatorname{Re}\left(1-\frac1w\right)=0$. Multiplying by $|w|^2$,
$$|w|^2-\operatorname{Re}w=0,\qquad\left|w-\frac12\right|=\frac12.$$

__The missing point.__ $w=0$ satisfies the last equation, but it was excluded when we solved for $z$: no $z$ has $\frac1{1-z}=0$. Every other point of the circle comes from a point of the axis. So the image is the circle with center $\frac12$ and radius $\frac12$, without the point $0$ ({{ref:fig:hole}}). As $z$ moves far out along the axis in either direction, $w$ approaches the missing point.`
    },
    "c-line": {
      kind: "checkpoint",
      q: String.raw`Which of these circles is sent to a line by $w=\dfrac{z+1}{z-2}$?`,
      choices: [String.raw`$|z|=1$`, String.raw`$|z|=2$`, String.raw`$|z-2|=1$`, String.raw`$|z+1|=2$`],
      answer: "B",
      solution: String.raw`(B) ({{ref:fig:c-line}}). The image is a line exactly when the circle passes through the pole $z=2$, and only $|z|=2$ does. The tempting (A) passes through $z=-1$, where $w=0$; a zero of the map is an ordinary point. (C) is centered at the pole, and its image is the circle $|w-1|=3$, since $w=1+\frac3{z-2}$.

{{fig:c-line}}`
    },
    "e-pumac22": {
      kind: "example",
      slug: "2022-pumac-division-a-algebra-4",
      solution: String.raw`__Divide by $z$.__ $z=0$ is not a solution, so the condition is $z+\frac1z=a-2$ for some $a\in[-10,3]$. That is, $z+\frac1z$ is a real number in $[-12,1]$.

__Two kinds of solution.__ The value is real exactly when $z$ is real or $|z|=1$.
- If $|z|=1$, then $z+\frac1z=2\cos\theta$, and we need $\cos\theta\le\frac12$. This is the arc $60^\circ\le\theta\le300^\circ$, of length $\frac{4\pi}3$.
- If $z$ is real, then $z+\frac1z\ge2$ for $z>0$, which is too large. For $z<0$ we need $z+\frac1z\ge-12$, or $z^2+12z+1\le0$. This is the segment from $-6-\sqrt{35}$ to $-6+\sqrt{35}$, of length $2\sqrt{35}$.

The arc and the segment meet only at $-1$ ({{ref:fig:joukowski}}).

__Length.__ $\ell=\frac{4\pi}3+2\sqrt{35}$. Here $\frac{4\pi}3$ is between $4.18$ and $4.19$, and $2\sqrt{35}=\sqrt{140}$ is between $11.83$ and $11.84$, so $\ell$ is between $16.01$ and $16.03$ and $\lfloor\ell\rfloor=\boxed{16}$.

{{fig:joukowski}}`
    },
    "p-utah17": {
      kind: "practice",
      slug: "2017-utah-state-math-contest-senior-12",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`If $|z|=1$ and $w=\frac1{1+z}$, then $z=\frac1w-1=\frac{1-w}w$, so $|1-w|=|w|$ and $\operatorname{Re}w=\frac12$. So $c$ is always $\frac12$, choice $\boxed{\text{(A)}}$.`
    },
    "p-lehigh26": {
      kind: "practice",
      slug: "2026-lehigh-math-contest-21",
      answer: "48pi",
      solution: String.raw`Moving the centers only translates the set, so take all three centers at $0$. We want the possible values of $z_1+z_2+z_3$ with moduli $1$, $2$, $4$.

__The moduli.__ By the triangle inequality $|z_1+z_2|$ lies between $1$ and $3$, and it takes every value in between as the angle between the two varies. Then $|z_1+z_2+z_3|$ is at least $4-3=1$ and at most $7$. Both ends occur, and so does every value between them, by continuity.

__The region.__ Turning all three numbers together turns the sum, so the set is the whole ring $1\le|s|\le7$ ({{ref:fig:ring3}}). Its area is $49\pi-\pi=\boxed{48\pi}$.

{{fig:ring3}}`
    },
    "p-amc22": {
      kind: "practice",
      slug: "2022-amc-12a-22",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`__The four points.__ If the roots were real, all four points would lie on the real axis. So $z_1=x+iy$ and $z_2=x-iy$ with $y>0$ and $x^2+y^2=10$. Then $\frac1{z_1}=\frac{\bar z_1}{10}$, and the reciprocals are $\frac{x\mp iy}{10}$.

__The trapezoid.__ The points form two vertical segments, of lengths $2y$ and $\frac{2y}{10}$, at horizontal distance $\frac{9|x|}{10}$ ({{ref:fig:trap}}). The area is
$$\frac12\left(2y+\frac y5\right)\cdot\frac{9|x|}{10}=\frac{99}{100}|x|y.$$
Since $x^2+y^2=10$, $|x|y\le5$, with equality at $|x|=y=\sqrt5$. There $c=2x=\pm2\sqrt5$, and among the choices $2\sqrt5\approx4.47$ is closest to $4.5$, choice $\boxed{\text{(A)}}$.

{{fig:trap}}`
    },
    "p-arml12": {
      kind: "practice",
      slug: "2012-arml-individual-8",
      answer: "50/37",
      solution: String.raw`__The area.__ Let $z=r(\cos\theta+i\sin\theta)$. Then $\frac1z$ has modulus $\frac1r$ and argument $-\theta$, so the parallelogram has sides $r$ and $\frac1r$ and the angle $2\theta$ between them. Its area is $|\sin2\theta|=\frac{35}{37}$, whatever $r$ is ({{ref:fig:para}}).

__The diagonal.__ By the law of cosines,
$$\left|z+\frac1z\right|^2=r^2+\frac1{r^2}+2\cos2\theta\ge2+2\cos2\theta,$$
with equality at $r=1$. Here $\cos2\theta=\pm\frac{12}{37}$, and the smaller value is allowed: $\cos2\theta=-\frac{12}{37}$ makes $2\theta$ an angle between $90^\circ$ and $180^\circ$, so $\theta$ is acute and $\operatorname{Re}z>0$. So $d^2=2-\frac{24}{37}=\boxed{\dfrac{50}{37}}$.

{{fig:para}}`
    },
    "p-hmmt12": {
      kind: "practice",
      slug: "2012-hmmt-february-algebra-4",
      answer: "1005/1006",
      solution: String.raw`__The two walks.__ Each step multiplies the position by $z^2$, so the step lengths are $|z|^k\left|z^2-1\right|$. On Saturday $k=1,3,\dots,2011$, and on Sunday $k=0,2,\dots,2010$. Saturday's total is $|z|$ times Sunday's. The totals are equal and not $0$, so $|z|=1$.

__The step.__ Each walk now has $1006$ equal steps, so $1006\left|z^2-1\right|=\sqrt{2012}$ and
$$\left|z^2-1\right|^2=\frac{2012}{1006^2}=\frac2{1006}=\frac1{503}.$$
Since $\left|z^2\right|=1$, the left side is $2-2\operatorname{Re}\left(z^2\right)$. So $\operatorname{Re}\left(z^2\right)=1-\frac1{1006}=\boxed{\dfrac{1005}{1006}}$.`
    },
    "e-own-ring": {
      kind: "example",
      title: "One place after six steps",
      problem: String.raw`Three numbers $1,0,0$ stand on a circle in positions $0,1,2$. In each step every number is replaced by itself plus the number in the next position. What number stands in position $0$ after six steps?`,
      solution: String.raw`__Modes.__ Here $C(x)=1+x$, so the multipliers are $2$, $1+\omega$ and $1+\omega^2$. The starting list has $b_0=b_1=b_2=\frac13$. In position $0$ every mode has the entry $1$.

__Six steps.__ $1+\omega=-\omega^2$ and $1+\omega^2=-\omega$, and both have sixth power $1$. So the number is
$$\frac13\left(2^6+1+1\right)=\boxed{22}.$$

__By counting.__ Six steps apply $C(x)^6=(1+x)^6$, where $x$ stands for a shift by one place. Shifts by $0$, $3$ and $6$ places all bring the number in position $0$ back to itself, so the answer is $\binom60+\binom63+\binom66=22$. The mode formula is the filter for these binomial coefficients.

__By a recurrence.__ The multipliers are the roots of $(x-2)\left(x^2-x+1\right)=x^3-3x^2+3x-2$. So the numbers in position $0$ satisfy $v_{t+3}=3v_{t+2}-3v_{t+1}+2v_t$. From $1,1,1$ this gives $1,1,1,2,5,11,22$. For a small cycle and a few steps this is just as quick; the modes give a formula for every $t$.`
    },
    "e-own-avg": {
      kind: "example",
      title: "Averages that never settle",
      problem: String.raw`Four numbers stand on a circle. In each step every number is replaced by the average of its two neighbors, all at once. Starting from $8,0,0,0$, what is the list after $100$ steps? For which starting lists do the numbers approach a common value?`,
      solution: String.raw`__Multipliers.__ $C(x)=\frac12\left(x+x^3\right)$, and at $x=1,i,-1,-i$ it takes the values $1,0,-1,0$. Two of the four modes disappear after a single step.

__The list.__ The start has $b_r=\frac84=2$ for every $r$. After $t\ge1$ steps, position $j$ holds $2\cdot1^t+2(-1)^t(-1)^j$. For $t=100$ the list is $\boxed{4,0,4,0}$.

__Settling down.__ Only the mode $1,-1,1,-1$ prevents a limit. It keeps its size and changes sign in every step. So the numbers approach a common value exactly when $b_2=0$, that is, when $u_0-u_1+u_2-u_3=0$. In that case they are already all equal after one step.

On a cycle with an odd number of places, $-1$ is not among the multipliers $\cos\frac{2\pi r}n$, every mode except the constant one shrinks, and the averages always settle at the mean.`
    },
    "c-hex": {
      kind: "checkpoint",
      q: String.raw`Six numbers stand on a circle, and each is replaced by the average of its two neighbors. How many different multipliers do the six modes have?`,
      answer: "4",
      solution: String.raw`The multiplier of mode $r$ is $\frac12\left(\zeta^r+\zeta^{-r}\right)=\cos\frac{2\pi r}6$. For $r=0,\dots,5$ these are $1,\frac12,-\frac12,-1,-\frac12,\frac12$: four different values.`
    },
    "p-ahsme80": {
      kind: "practice",
      slug: "1980-ahsme-13",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Each move is the previous one turned by $90^\circ$ and halved, that is, multiplied by $\frac i2$. The moves form a geometric series starting with $1$, and $\left|\frac i2\right|<1$, so the positions approach
$$\frac1{1-\frac i2}=\frac2{2-i}=\frac{2(2+i)}5=\frac45+\frac25i,$$
choice $\boxed{\text{(B)}}$ ({{ref:fig:spiral}}).

{{fig:spiral}}`
    },
    "p-bmt22": {
      kind: "practice",
      slug: "2022-bmt-discrete-math-8",
      answer: "3010",
      solution: String.raw`__One multiplication.__ $(a+bi)(3-i)=(3a+b)+(3b-a)i$, so $a_n+b_ni=(3+i)(3-i)^n$.

__Modulo $31$.__ In $(3-i)^{31}$ every binomial coefficient except the first and last is divisible by $31$. So $(3-i)^{31}\equiv3^{31}+(-i)^{31}$. Fermat's little theorem gives $3^{31}\equiv3$, and $(-i)^{31}=(-i)^3=i$. So $(3-i)^{31}\equiv3+i$.

__Finish.__ $a_{32}+b_{32}i\equiv(3+i)(3+i)(3-i)=10(3+i)=30+10i$. So $r=30$, $s=10$, and $100r+s=\boxed{3{,}010}$.`
    },
    "p-own-walk": {
      kind: "practice",
      problem: String.raw`A bug starts at a vertex $A$ of a regular pentagon. In each move it goes along a side to one of the two neighboring vertices. How many sequences of ten moves end at $A$?`,
      answer: "254",
      solution: String.raw`__Modes.__ Let $u_j$ be the number of ways to be at vertex $j$. Each move replaces $u_j$ by $u_{j-1}+u_{j+1}$, so mode $r$ has the multiplier $2\cos\frac{2\pi r}5$. The start $1,0,0,0,0$ has every $b_r=\frac15$, so the count is
$$\frac15\sum_{r=0}^4\left(2\cos\frac{2\pi r}5\right)^{10}=\frac{2^{10}+2\left(\beta^{10}+\gamma^{10}\right)}5,$$
where $\beta=2\cos72^\circ$ and $\gamma=2\cos144^\circ$.

__The power sum.__ $\beta$ and $\gamma$ are the roots of $x^2+x-1$, since the four fifth roots of unity other than $1$ add to $-1$ and $\beta\gamma=-1$. So $\beta^{10}+\gamma^{10}$ is the power sum $123$ of $x^2-x-1$ (the sequence $2,1,3,4,7,\dots$ continues $11,18,29,47,76,123$, and an even power ignores the sign). The count is $\dfrac{1{,}024+246}5=\boxed{254}$.

__By counting.__ With $k$ moves in one direction and $10-k$ in the other, the bug ends at $A$ when $5\mid10-2k$, that is $k=0,5,10$: $1+252+1=254$. {{ref:fig:ownwalk}} shows the two moves from $A$.

{{fig:ownwalk}}`
    },
    "r-own-prod": {
      kind: "practice",
      problem: String.raw`Find the product of $3-z^2$ over the six roots of $z^6=1$.`,
      answer: "676",
      solution: String.raw`As $z$ runs over the sixth roots of unity, $z^2$ runs over the cube roots of unity, each twice. For $y^3=1$, $\prod(3-y)=3^3-1=26$. So the product is $26^2=\boxed{676}$.`
    },
    "r-ahsme87": {
      kind: "practice",
      slug: "1987-ahsme-28",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The roots have modulus $1$, so $\frac1z=\bar z$ for each. The sum of the reciprocals is the conjugate of the sum of the roots, which is $-a$. Since $a$ is real, the sum is $-a$, choice $\boxed{\text{(D)}}$.`
    },
    "r-own-class": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\binom{12}2+\binom{12}6+\binom{12}{10}$ by sampling $(1+x)^{12}$ at four points.`,
      answer: "1056",
      solution: String.raw`The values at $1,i,-1,-i$ are $4{,}096$, $(1+i)^{12}=-64$, $0$ and $-64$. For the class $r=2$ the multipliers are $1,-1,1,-1$, so the sum is $\dfrac{4{,}096+64+0+64}4=\boxed{1{,}056}$. Directly, $66+924+66=1{,}056$.`
    },
    "r-own-image": {
      kind: "practice",
      problem: String.raw`Find the area enclosed by the image of the circle $|z|=3$ under $w=\dfrac{z+1}{z-1}$.`,
      answer: "9pi/16",
      solution: String.raw`$z(w-1)=w+1$, so $z=\dfrac{w+1}{w-1}$ and the condition is $|w+1|=3|w-1|$. Squaring, $|w|^2+2\operatorname{Re}w+1=9|w|^2-18\operatorname{Re}w+9$, or $|w|^2-\frac52\operatorname{Re}w+1=0$. The center is $\frac54$ and the radius is $\sqrt{\frac{25}{16}-1}=\frac34$. The area is $\boxed{\dfrac{9\pi}{16}}$. As a check, $z=3$ and $z=-3$ go to $2$ and $\frac12$. {{ref:fig:ownimage}} shows the image.

{{fig:ownimage}}`
    },
    "r-lehigh19": {
      kind: "practice",
      slug: "2019-lehigh-math-contest-36",
      answer: "252/1009",
      solution: String.raw`If the angle between $v$ and $w$ is $\alpha\le180^\circ$, then $|v+w|=2\cos\frac\alpha2$, the diagonal of a rhombus with side $1$. The bound squared gives $2+2\cos\alpha\ge2+\sqrt2$, so $\alpha\le45^\circ$.

Fix $v$. The other $2018$ roots are at angles $\frac{360^\circ k}{2019}$ on either side, for $k=1,\dots,1{,}009$. The condition is $k\le\frac{2019}8$, so $k\le252$. The probability is $\dfrac{2\cdot252}{2018}=\boxed{\dfrac{252}{1{,}009}}$.`
    },
    "r-chmmc22": {
      kind: "practice",
      slug: "2022-chmmc-individual-10",
      answer: "1260",
      solution: String.raw`__What a root looks like.__ If $|x|=1$ and $x^m+x^n+1=0$, then $x^m$ and $x^n$ have modulus $1$ and sum $-1$. Their imaginary parts are opposite and so their real parts are both $-\frac12$: they are $\omega$ and $\omega^2$ in some order.

__When it exists.__ Write $m=3^sm'$ and $n=3^tn'$ with $3\nmid m',n'$.
- Suppose $x^m=\omega^{\pm1}$ and $x^n=\omega^{\mp1}$. Then $x^{mn}$ is $\left(\omega^{\pm1}\right)^n$ and also $\left(\omega^{\mp1}\right)^m$, so $n\equiv-m\pmod3$. The same argument with $x^{mn/3^e}$, where $e=\min(s,t)$, gives $\frac n{3^e}\equiv-\frac m{3^e}\pmod3$. One of these two numbers is prime to $3$, so both are. Hence $s=t$ and $m'\equiv-n'\pmod3$.
- Conversely, if $s=t$ and $m'\equiv-n'\pmod3$, take $x=\cos\frac{2\pi}{3^{s+1}}+i\sin\frac{2\pi}{3^{s+1}}$. Then $x^m=\omega^{m'}$ and $x^n=\omega^{n'}$ are $\omega$ and $\omega^2$ in some order.

__Count.__ For each $s$, count pairs with one $m'\equiv1$ and the other $\equiv2$, both at most $\frac{100}{3^s}$:
- $s=0$: up to $100$ there are $34$ and $33$, giving $1{,}122$;
- $s=1$: up to $33$, $11$ and $11$, giving $121$;
- $s=2$: up to $11$, $4$ and $4$, giving $16$;
- $s=3$: up to $3$, $1$ and $1$, giving $1$;
- $s=4$: up to $1$, none.

Each unordered pair gives one pair with $n<m$. The total is $\boxed{1{,}260}$.`
    },
    "r-aime11": {
      kind: "practice",
      slug: "2011-aime-ii-8",
      answer: "784",
      solution: String.raw`The zeros are $z=8(\cos\theta+i\sin\theta)$ for the twelve multiples $\theta$ of $30^\circ$. The real part of $w$ is $8\cos\theta$, or $-8\sin\theta$ if we turn $z$ by $90^\circ$. For each $\theta$ take the larger. In {{ref:fig:turn}}, turning helps exactly when $z$ lies below the line $y=-x$, that is, for $\theta$ from $150^\circ$ to $300^\circ$.

- Kept, $\theta=-30^\circ,0^\circ,30^\circ,60^\circ,90^\circ,120^\circ$: the cosines add to $\frac{\sqrt3}2+1+\frac{\sqrt3}2+\frac12+0-\frac12=1+\sqrt3$.
- Turned, $\theta=150^\circ,\dots,300^\circ$: the values $-\sin\theta$ are $-\frac12,0,\frac12,\frac{\sqrt3}2,1,\frac{\sqrt3}2$, which add to $1+\sqrt3$.

The maximum is $8\left(2+2\sqrt3\right)=16+16\sqrt3=16+\sqrt{768}$, and $m+n=\boxed{784}$.

{{fig:turn}}`
    },
    "h-smt24": {
      kind: "practice",
      slug: "2024-smt-algebra-9",
      answer: "1030301/2",
      hints: [String.raw`How often does each value of $a-b$ modulo $101$ occur? What is $1+\cos\theta$ in terms of $|1+z|$?`],
      solution: String.raw`__One sum.__ Let $n=101$. Each residue of $a-b$ modulo $n$ occurs $n$ times, so the sum is $n\sum\dfrac1{1+\cos\theta}$ over the $n$ angles $\theta=\frac{2\pi j}n$. With $z=\cos\theta+i\sin\theta$, $|1+z|^2=2+2\cos\theta$, so we need $2n\sum\dfrac1{|1+z|^2}$ over all roots of $z^n=1$. No denominator is $0$, because $n$ is odd.

__Shift.__ In $\prod(x-z)=x^n-1$ put $x=-1-h$. Each factor is $-(1+z)\left(1+\frac h{1+z}\right)$, and dividing by the value at $h=0$ gives, for odd $n$,
$$\begin{aligned}&\prod\left(1+\frac h{1+z}\right)\\&\qquad=\frac{(1+h)^n+1}2\\&\qquad=1+\frac n2h+\frac{n(n-1)}4h^2+\cdots.\end{aligned}$$
So the numbers $w=\frac1{1+z}$ have sum $\frac n2$, and their squares add to $\frac{n^2}4-\frac{n(n-1)}2=\frac{2n-n^2}4$.

__Absolute squares.__ $\bar w=\dfrac1{1+\frac1z}=\dfrac z{1+z}=1-w$, so $|w|^2=w-w^2$ and $\sum|w|^2=\frac n2-\frac{2n-n^2}4=\frac{n^2}4$.

So the double sum is $2n\cdot\dfrac{n^2}4=\dfrac{n^3}2=\boxed{\dfrac{1{,}030{,}301}2}$. For $n=1$ the formula gives $\frac12$, and the only term is $\frac1{1+1}$.`
    },
    "h-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-algebra-7",
      answer: "197250119/119",
      hints: [String.raw`How does $f(0)$ depend on the five values $f(1),\dots,f(5)$, and which values can each take? Does every choice of values give a polynomial of degree $4$?`],
      solution: String.raw`__The constant term.__ A polynomial of degree at most $4$ is determined by its values at $1,\dots,5$, and its fifth difference is $0$ (A3.3.3). So
$$\begin{aligned}f(0)&=5f(1)-10f(2)+10f(3)\\&\qquad-5f(4)+f(5).\end{aligned}$$
Here $f(1)=1$, and $f(2)=\alpha$, $f(3)=\beta$, $f(4)=\gamma$, $f(5)=\delta$ run independently over the square, cube, fourth and fifth roots of unity: $120$ choices.

__The mean over all choices.__ Expand $(5-10\alpha+10\beta-5\gamma+\delta)^5$. The mean of a power of $\alpha$ is $1$ if the exponent is even and $0$ otherwise, and similarly for the others with $3$, $4$ and $5$. In a term of total degree $5$ the exponents of $\alpha,\beta,\gamma,\delta$ must be multiples of $2,3,4,5$, so the surviving terms are
- no variables: $5^5=3{,}125$;
- $\alpha^2$: $\binom52\cdot100\cdot5^3=125{,}000$;
- $\alpha^4$: $\binom54\cdot10^4\cdot5=250{,}000$;
- $\beta^3$: $\binom53\cdot10^3\cdot5^2=250{,}000$;
- $\alpha^2\beta^3$: $\binom52\cdot100\cdot1{,}000=1{,}000{,}000$;
- $\gamma^4$: $\binom54\cdot625\cdot5=15{,}625$;
- $\delta^5$: $1$.

The mean is $1{,}643{,}751$.

__The degree must be exactly $4$.__ The leading coefficient is $\frac1{24}$ of the fourth difference $1-4\alpha+6\beta-4\gamma+\delta$. When is it $0$?
- If $\alpha=-1$, then $\delta=-5-6\beta+4\gamma$. For $\beta=1$ this has modulus at least $11-4=7$. For $\beta=\omega^{\pm1}$ it is $-2\mp3\sqrt3\,i+4\gamma$, and for $\gamma=1,-1,i,-i$ its modulus is never $1$: the real part is $\pm2$ or $-6$, already more than $1$.
- If $\alpha=1$, then $\delta=3-6\beta+4\gamma$. For $\beta=\omega^{\pm1}$ the real part is $6+4\operatorname{Re}\gamma\ge2$. For $\beta=1$ it is $-3+4\gamma$, of modulus $1$ only for $\gamma=1$, which gives $\delta=1$.

So exactly one choice fails, the constant polynomial $f=1$. Its constant term is $1$, and it must be left out.

The average over the remaining choices is
$$\frac{120\cdot1{,}643{,}751-1}{119}=\boxed{\frac{197{,}250{,}119}{119}}.$$`
    },
    "h-pumac24": {
      kind: "practice",
      slug: "2024-pumac-division-a-algebra-8",
      answer: "1008",
      hints: [String.raw`After taking out $\omega_n^i$, which numbers $1-\zeta$ are left, and what are their products over all $\zeta$ of one order?`, String.raw`For which orders of $\zeta=\omega_n^{j-i}$ can $i$ have no common factor with $n$ while $j$ has one?`],
      solution: String.raw`Let $n=2024=8\cdot11\cdot23$, so $\varphi(n)=880$.

__Factors by order.__ $\omega_n^i-\omega_n^j=\omega_n^i(1-\zeta)$ with $\zeta=\omega_n^m$ and $m=j-i$. The numbers $\omega_n^i$ have modulus $1$, so up to such a factor $f(n)$ is a product of numbers $1-\zeta$. The product of $1-\zeta$ over all $\zeta$ of order $d>1$ is $\Phi_d(1)$. It is $q$ if $d$ is a power of the prime $q$, and $1$ otherwise (the argument is in {{ref:p-chmmc20}}).

Multiplying $i$, $j$ and $m$ by a number prime to $n$ only permutes the pairs. So for each $\zeta$ of a given order $d$, the number $N_d$ of pairs $(i,j)$ is the same, and the order $d$ contributes $\Phi_d(1)^{N_d}$. Only prime powers $d$ matter.

__Counting the pairs.__ Let $q^v$ be the full power of $q$ in $n$, and let $\zeta$ have order $q^a$. Then $m$ is a multiple of $\frac n{q^a}$. The other primes of $n$ divide $m$, so they do not divide $j=i+m$. Hence $\gcd(j,n)\ne1$ means $q\mid i+m$. Since $q\nmid i$, this needs $q\nmid m$, that is, $a=v$. In that case $i\equiv-m\pmod q$, which is one of the $q-1$ nonzero classes, and these are equally frequent among the $i$ prime to $n$. So $N=\frac{\varphi(n)}{q-1}$.

__Result.__ The exponents of $2$, $11$ and $23$ are $\frac{880}1$, $\frac{880}{10}$ and $\frac{880}{22}$, and their sum is $880+88+40=\boxed{1008}$.

__A small case.__ For $n=6$ the rule predicts $|f(6)|=2^2\cdot3^1=12$.`
    },
    "h-hmmt07": {
      kind: "practice",
      slug: "2007-hmmt-february-algebra-10",
      answer: "289/259",
      hints: [String.raw`As a function of $r$, what is $1-\left(r+\frac1r\right)$ over a common denominator?`],
      solution: String.raw`__The roots of $P$.__ The numbers $r_j+\frac1{r_j}$ are distinct. If $r+\frac1r=s+\frac1s$ with $r\ne s$, then $rs=1$, so both $r$ and $\frac1r$ are zeros of $f$: $r^{2007}+17r^{2006}+1=0$ and $1+17r+r^{2007}=0$. Subtracting, $r^{2006}=r$, so $r^{2005}=1$ and $|r|=1$. The second equation becomes $r^2+17r+1=0$, but $|17r|=17>2\ge\left|r^2+1\right|$. So $P(x)=c\prod\left(x-r_j-\frac1{r_j}\right)$ for a constant $c$.

__The ratio.__
$$\frac{P(1)}{P(-1)}=\prod_j\frac{1-r_j-\frac1{r_j}}{-1-r_j-\frac1{r_j}}=\prod_j\frac{r_j^2-r_j+1}{r_j^2+r_j+1}.$$

__Reverse each product.__ The roots of $x^2-x+1$ are $-\omega$ and $-\omega^2$, and those of $x^2+x+1$ are $\omega$ and $\omega^2$. The exponent $2007$ is a multiple of $3$ and $2006\equiv2\pmod3$, so
$$\begin{gathered}f(-\omega)=-1+17\omega^2+1=17\omega^2,\\f\left(-\omega^2\right)=17\omega,\\f(\omega)=2+17\omega^2,\qquad f\left(\omega^2\right)=2+17\omega.\end{gathered}$$
The numerator is $17^2=289$. The denominator is $4+34\left(\omega+\omega^2\right)+289=4-34+289=259$. The ratio is $\boxed{\dfrac{289}{259}}$.`
    },
    "h-pumac25": {
      kind: "practice",
      slug: "2025-pumac-division-a-algebra-7",
      answer: "3",
      hints: [String.raw`Written as one fraction, which addition formula does the rule resemble?`, String.raw`For $z=\cot A$, what is $\dfrac{z+i}{z-i}$, and what does the rule do to that quantity?`],
      solution: String.raw`__The rule.__ $\dfrac1{z_1+z_2}-\dfrac{z_1z_2}{z_1+z_2}=\dfrac{1-z_1z_2}{z_1+z_2}$, which is $-\cot(A+B)$ when $z_1=\cot A$ and $z_2=\cot B$. This suggests the quantity $m(z)=\dfrac{z+i}{z-i}$, which is $e^{2iA}$ for $z=\cot A$. Indeed, if $z_3$ is the new number, then
$$\begin{aligned}m(z_3)&=\frac{1-z_1z_2+i(z_1+z_2)}{1-z_1z_2-i(z_1+z_2)}\\&=\frac{(1+iz_1)(1+iz_2)}{(1-iz_1)(1-iz_2)}=\frac1{m(z_1)m(z_2)},\end{aligned}$$
because $\dfrac{1+iz}{1-iz}=\dfrac{i(z-i)}{-i(z+i)}=-\dfrac1{m(z)}$. This identity holds for all complex numbers other than $\pm i$, and no $\omega^k$ is $\pm i$, because $4\nmid4050$.

__All the steps.__ Let $x_0=2$, and let $x_k$ be the result of combining $x_{k-1}$ with $\omega^k$. Then $m(x_k)=\dfrac1{m(x_{k-1})\,m\left(\omega^k\right)}$. Each step inverts everything before it, so after $4049$ steps
$$m(x_{4049})=\frac1{m(2)}\cdot\frac{\prod_{k\text{ even}}m\left(\omega^k\right)}{\prod_{k\text{ odd}}m\left(\omega^k\right)},$$
with $k$ from $1$ to $4049$.

__The two products.__ Let $N=2025$. The odd powers of $\omega$ are the $N$ roots of $z^N=-1$. The even powers, with $k=0$ left out, are the roots of $z^N=1$ other than $1$. By the {{ref:reverse}}, and since $i^N=i$,
$$\begin{gathered}\prod_{z^N=1}\frac{z+i}{z-i}=\frac{(-i)^N-1}{i^N-1}=\frac{-1-i}{-1+i}=i,\\\prod_{z^N=-1}\frac{z+i}{z-i}=\frac{(-i)^N+1}{i^N+1}=\frac{1-i}{1+i}=-i.\end{gathered}$$
Removing $z=1$ from the first divides it by $m(1)=\dfrac{1+i}{1-i}=i$ and leaves $1$.

Hence $m(x_{4049})=\dfrac{2-i}{2+i}\cdot\dfrac1{-i}=\dfrac{i(3-4i)}5=\dfrac{4+3i}5$. Since $m(3)=\dfrac{3+i}{3-i}=\dfrac{(3+i)^2}{10}=\dfrac{4+3i}5$ and $m$ is one-to-one, the last number is $\boxed3$.`
    },
    "h-hmmt13": {
      kind: "practice",
      slug: "2013-hmmt-february-algebra-9",
      answer: "46/3",
      hints: [String.raw`Which short product has $1+x+x^2$ as a factor?`, String.raw`For $z^k\ne1$, can the reciprocal be written as a polynomial in $z^k$, as in Section A3.9.2?`],
      solution: String.raw`__The special term.__ $k=0$ gives $\frac13$. For the others let $x=z^k$, which runs over the $22$ roots of $x^{23}=1$ other than $1$.

__A quotient.__ $\dfrac1{1+x+x^2}=\dfrac{1-x}{1-x^3}$, where $x^3\ne1$ since $3\nmid23$. To turn this into a polynomial, write the numerator as a power of $x^3$: $x=x^{24}=\left(x^3\right)^8$. So
$$\frac{1-x}{1-x^3}=\frac{1-\left(x^3\right)^8}{1-x^3}=1+x^3+x^6+\dots+x^{21}.$$

__Sum.__ Over the $22$ values of $x$, the term $1$ gives $22$, and each of the seven other powers gives $-1$, because its exponent is not a multiple of $23$. That is $22-7=15$, and the total is $15+\frac13=\boxed{\dfrac{46}3}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-own-prod", "r-ahsme87", "r-own-class", "r-own-image", "r-lehigh19", "r-aime11", "r-chmmc22"] },
  challenge: { title: "Challenge Problems", items: ["h-pumac24", "h-smt24", "h-pumac23", "h-pumac25", "h-hmmt07", "h-hmmt13"] },
  marks: { hard: ["p-hmmt21", "p-aime04", "h-pumac24", "h-pumac23"], veryHard: ["p-aime13", "h-hmmt07", "h-hmmt13"] }
};
