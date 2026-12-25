// New curriculum, Algebra II, Chapter A2.20: Complex Numbers and Roots of Unity (algebra-2/A2.20).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.20.md (batch plan:
// curriculum/batches/B12-trigonometry-ii-complex-matrices.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_20.py; the figures by figures/a2_20.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.20"] = {
  title: "Complex Numbers and Roots of Unity",
  opening: {
    body: String.raw`The equation $x^2-2x+2=0$ has discriminant $4-8=-4$, so it has no real root: $x^2-2x+2=(x-1)^2+1$ is at least $1$. Section A1.5.7 gave a way out: a number $i$ with $i^2=-1$ that obeys the usual rules of arithmetic. Then $x=1+i$ gives $(x-1)^2+1=i^2+1=0$, and $1-i$ works as well. Let us calculate with this number a little further:

{{item:open-first}}

Nothing went wrong, and something useful happened: a power of a number that is not real came out real. This chapter shows that the new numbers are consistent, that they are points of the plane, and that multiplying them turns the plane. Section A2.20.1 does the arithmetic and uses conjugates to divide and to pair the roots of real polynomials. Section A2.20.2 places the numbers in the plane and proves that a product multiplies distances from $0$ and adds angles. Section A2.20.3 raises to powers with de Moivre's formula and finds all $n$th roots. Section A2.20.4 studies the roots of $1$, which add up to $0$. Section A2.20.5 writes $\cos\theta+i\sin\theta$ as $e^{i\theta}$, solves $z^n=w$ and equations with conjugates, and finishes the recurrences with complex characteristic roots (A2.10).

### What you need

- Quadratic equations, their discriminant and the number $i$ (A1.5, A1.5.7); Vieta's formulas (A2.13.1).
- The factor theorem and the count of roots of a polynomial (A1.10.2, A2.13.3).
- The addition formulas and the rotation formula (A2.16.4–A2.16.5); the double- and triple-angle formulas (A2.17.1, A2.17.3).
- Sums of equally spaced cosines (A2.17.7) and the graphs of sine and cosine (A2.18.1).
- Infinite geometric series (A1.9) and linear recurrences (A2.10.4), in Section A2.20.5.`
  },
  sections: {
    "A2.20.1": {
      body: String.raw`Section A1.5.7 used these numbers to solve quadratics. Here is the definition in full, and a check that nothing breaks.

:::definition def-cx | Complex numbers | ; complex number, imaginary unit, conjugate, modulus
A __complex number__ is an expression $z=a+bi$ with $a$ and $b$ real. Two complex numbers are equal when their real parts and their imaginary parts are equal: $a+bi=c+di$ means $a=c$ and $b=d$. They are added and multiplied as polynomials in $i$, with $i^2=-1$:
$$\begin{gathered}(a+bi)+(c+di)=(a+c)+(b+d)i,\\ (a+bi)(c+di)=(ac-bd)+(ad+bc)i.\end{gathered}$$
- $a=\operatorname{Re}z$ is the __real part__ and $b=\operatorname{Im}z$ the __imaginary part__; the numbers with $b=0$ are the real numbers, and $i$ is the __imaginary unit__.
- The __conjugate__ of $z$ is $\bar z=a-bi$.
- The __modulus__ of $z$ is $|z|=\sqrt{a^2+b^2}$; for a real number it is the absolute value.
:::

These operations obey the commutative, associative and distributive laws, because polynomials in $i$ do and replacing $i^2$ by $-1$ respects them. The powers of $i$ repeat with period $4$: $i,\ -1,\ -i,\ 1$. To divide, multiply above and below by the conjugate of the denominator, which makes the denominator real:
$$\begin{aligned}\frac1{c+di}&=\frac{c-di}{(c+di)(c-di)}\\&=\frac{c-di}{c^2+d^2}\qquad(c+di\ne0).\end{aligned}$$
So every nonzero complex number has a reciprocal, and the four operations work as they do for real numbers.

:::theorem thm-conj | Rules for conjugates and moduli | ; conjugate, rules; modulus, rules
For complex numbers $z$ and $w$:
1. $\overline{z+w}=\bar z+\bar w$ and $\overline{zw}=\bar z\,\bar w$.
2. $z\bar z=|z|^2$, $z+\bar z=2\operatorname{Re}z$ and $z-\bar z=2i\operatorname{Im}z$; $z$ is real exactly when $z=\bar z$.
3. $|zw|=|z|\,|w|$, and $\left|\frac zw\right|=\frac{|z|}{|w|}$ when $w\ne0$.
:::

__Proof.__ Write $z=a+bi$ and $w=c+di$. Part 1 for the product: $\overline{zw}=(ac-bd)-(ad+bc)i$, and $\bar z\,\bar w=(a-bi)(c-di)=(ac-bd)-(ad+bc)i$; the sum is similar. Part 2: $(a+bi)(a-bi)=a^2+b^2$, and the other two are direct. Part 3: by parts 1 and 2,
$$|zw|^2=zw\,\overline{zw}=z\bar z\,w\bar w=|z|^2|w|^2,$$
and moduli are not negative. Dividing, $|z|=\left|\frac zw\right||w|$. $\square$

{{item:c-div}}

The quadratic formula now always applies. If $b^2-4ac<0$, then $\sqrt{b^2-4ac}=i\sqrt{4ac-b^2}$ and $ax^2+bx+c=0$ has the two roots $\frac{-b\pm i\sqrt{4ac-b^2}}{2a}$, which are conjugates; Vieta's formulas (A1.5) hold for them, with the same proof. For example $x^2+1=(x-i)(x+i)$, which Chapter A2.14 avoided, and the cover-up rule applies to $\frac1{x^2+1}=\frac{i/2}{x+i}-\frac{i/2}{x-i}$.

Conjugate roots come in pairs for every polynomial with real coefficients, not only for quadratics.

:::theorem thm-pairs | Conjugate roots of a real polynomial | the conjugate root theorem
Let $P$ have real coefficients. If $P(z)=0$, then $P(\bar z)=0$. If $z$ is not real, $P(x)$ has the factor $(x-z)(x-\bar z)=x^2-2\operatorname{Re}(z)\,x+|z|^2$, a quadratic with real coefficients.
:::

__Proof.__ By {{ref:thm-conj}}, conjugation respects sums and products and leaves real coefficients alone, so $\overline{P(z)}=P(\bar z)$; if $P(z)=0$, then $P(\bar z)=\bar0=0$. If $z\ne\bar z$, the factor theorem (A1.10.2, whose proof works for complex numbers) gives $P(x)=(x-z)Q(x)$, and $0=P(\bar z)=(\bar z-z)Q(\bar z)$ gives $Q(\bar z)=0$, so $x-\bar z$ divides $Q$. The product $(x-z)(x-\bar z)$ has the real coefficients shown, by {{ref:thm-conj}}. $\square$

{{item:c-pairs}}

Section A2.13.3 promised that a polynomial of degree $n$ has exactly $n$ roots among the complex numbers. That is the following theorem, which we state without proof; its proofs use ideas beyond this course.

:::theorem thm-fta | The fundamental theorem of algebra | the fundamental theorem of algebra
Every polynomial of degree $n\ge1$ with complex coefficients has a complex root. Hence it factors as $c(x-z_1)(x-z_2)\cdots(x-z_n)$, with $n$ roots counted with multiplicity.
:::

The second sentence follows from the first by the factor theorem, one root at a time. With {{ref:thm-pairs}} it says that a polynomial with real coefficients is a product of real linear factors and real quadratic factors with negative discriminant. The count of roots (A2.13.3) holds with complex coefficients, by the same proof. Problems that ask for "the roots" of a polynomial now mean all $n$ of them, so Vieta's formulas (A2.13.1) apply with every root included.

{{item:ex-amc25}}

{{item:ex-ahsme88}}

{{item:ex-aime09}}

{{item:ex-amc07}}

### Practice

{{item:p-utah15}}

{{item:p-ahsme94}}

{{item:p-arml14}}

{{item:p-aime07}}

{{item:p-aime95}}`
    },
    "A2.20.2": {
      body: String.raw`The number $a+bi$ is determined by the pair $(a,b)$, so we draw it as the point $(a,b)$: the __complex plane__ has the real numbers along the horizontal axis and the multiples of $i$ up the vertical one. Then $|z|=\sqrt{a^2+b^2}$ is the distance from $0$ to $z$, and $|z-w|$ is the distance between the points $z$ and $w$. Adding $w$ moves every point by the same amount, a translation. The conjugate is the reflection in the real axis ({{ref:fig:plane}}).

{{fig:plane}}

A point other than $0$ is also described by its distance $r=|z|$ from $0$ and an angle $\theta$ whose terminal side passes through it (A2.16.2): $a=r\cos\theta$ and $b=r\sin\theta$, so
$$z=r(\cos\theta+i\sin\theta).$$
This is the __polar form__ of $z$; $\theta$ is an __argument__ of $z$, written $\arg z$, and it is fixed up to a multiple of $2\pi$. Some problems abbreviate $\cos\theta+i\sin\theta$ as $\operatorname{cis}\theta$. Find $\theta$ from the signs of $a$ and $b$, not from $\tan\theta=\frac ba$ alone, which cannot tell $z$ from $-z$ (A2.19.5).

{{item:c-polar}}

What does a product do to the two numbers that describe a point, its distance from $0$ and its angle?

{{item:c-mult}}

The moduli multiplied, which {{ref:thm-conj}} already proved. The angles added, and that is new. It always happens.

:::theorem thm-mult | Multiplying in polar form | ; polar form, product; argument of a product
$$\begin{gathered}r(\cos\alpha+i\sin\alpha)\cdot s(\cos\beta+i\sin\beta)\\=rs\left(\cos(\alpha+\beta)+i\sin(\alpha+\beta)\right).\end{gathered}$$
So $|zw|=|z|\,|w|$ and $\arg(zw)=\arg z+\arg w$, up to a multiple of $2\pi$. If $w\ne0$, then $\left|\frac zw\right|=\frac{|z|}{|w|}$ and $\arg\frac zw=\arg z-\arg w$.
:::

__Proof.__ Multiply out and use the addition formulas (A2.16.4–A2.16.5):
$$\begin{aligned}&(\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta)\\&=(\cos\alpha\cos\beta-\sin\alpha\sin\beta)\\&\quad+i(\sin\alpha\cos\beta+\cos\alpha\sin\beta)\\&=\cos(\alpha+\beta)+i\sin(\alpha+\beta).\end{aligned}$$
For the quotient, $\frac zw$ is the number whose product with $w$ is $z$, and the number with modulus $\frac{|z|}{|w|}$ and argument $\arg z-\arg w$ is that number. $\square$

{{ref:fig:mult}} shows the theorem. Multiplying by a number of modulus $1$, $\cos\theta+i\sin\theta$, turns every point about $0$ through the angle $\theta$; written out in coordinates,
$$\begin{aligned}&(x+iy)(\cos\theta+i\sin\theta)\\&=(x\cos\theta-y\sin\theta)+i(x\sin\theta+y\cos\theta),\end{aligned}$$
which is the rotation formula (A2.16.5). Multiplying by $i$ turns through $90^\circ$, and multiplying by $-1$ through $180^\circ$. To turn $z$ about a point $c$ instead, move $c$ to $0$, turn, and move back: $c+(z-c)(\cos\theta+i\sin\theta)$.

{{fig:mult}}

Two consequences are used constantly. The points $0$, $z$, $w$ (with $z\ne0$) lie on a line through $0$ exactly when $\frac wz$ is real, since then their arguments differ by $0$ or $\pi$. More generally, $a$, $b$, $c$ are collinear exactly when $\frac{c-a}{b-a}$ is real, and $ab\perp ac$ exactly when it is purely imaginary.

{{item:ex-ahsme84}}

{{item:ex-hmmt16}}

{{item:ex-amc04}}

{{item:ex-aime94}}

### Practice

{{item:p-amc25}}

{{item:p-chmmc18}}

{{item:p-smt20}}

{{item:p-ahsme91}}

{{item:p-aime99}}`
    },
    "A2.20.3": {
      body: String.raw`Multiplying a number by itself adds its argument to itself. Repeating this gives the most useful formula of the chapter.

:::theorem thm-dm | De Moivre's formula | de Moivre's formula
For every integer $n$,
$$\left(r(\cos\theta+i\sin\theta)\right)^n=r^n(\cos n\theta+i\sin n\theta).$$
:::

__Proof.__ For $n\ge1$, by induction: the case $n=1$ is clear, and multiplying the case $n$ by $r(\cos\theta+i\sin\theta)$ gives the case $n+1$ by {{ref:thm-mult}}. For $n=0$ both sides are $1$. For $n=-m<0$, the reciprocal of $r^m(\cos m\theta+i\sin m\theta)$ is $r^{-m}(\cos(-m\theta)+i\sin(-m\theta))$ by the quotient rule of {{ref:thm-mult}}. $\square$

{{item:c-dm}}

Chapter A2.17 promised that the multiple-angle formulas follow from this. Write $c=\cos\theta$ and $s=\sin\theta$ and expand the cube:
$$\begin{aligned}\cos3\theta+i\sin3\theta&=(c+is)^3\\&=c^3+3ic^2s-3cs^2-is^3\\&=\left(c^3-3cs^2\right)+i\left(3c^2s-s^3\right).\end{aligned}$$
Equal complex numbers have equal real and imaginary parts, so $\cos3\theta=c^3-3cs^2=4c^3-3c$ and $\sin3\theta=3c^2s-s^3=3s-4s^3$, the triple-angle formulas (A2.17.3), now without any clever grouping. The same expansion of $(c+is)^n$ by the binomial theorem gives $\cos n\theta$ and $\sin n\theta$ for every $n$.

Roots come from reading de Moivre's formula backwards.

:::theorem thm-roots | The $n$th roots of a complex number | ; nth roots of a complex number
Let $w=R(\cos\varphi+i\sin\varphi)\ne0$ and $n\ge1$. The equation $z^n=w$ has exactly $n$ solutions,
$$z_k=\sqrt[n]R\left(\cos\frac{\varphi+2k\pi}n+i\sin\frac{\varphi+2k\pi}n\right),$$
for $k=0,1,\dots,n-1$. They lie on the circle $|z|=\sqrt[n]R$, a fraction $\frac{2\pi}n$ of a turn apart: for $n\ge3$, at the vertices of a regular $n$-gon centered at $0$.
:::

__Proof.__ Write $z=r(\cos\theta+i\sin\theta)$ with $r>0$. By {{ref:thm-dm}}, $z^n=w$ says $r^n=R$ and $n\theta=\varphi+2k\pi$ for some integer $k$, that is $r=\sqrt[n]R$ and $\theta=\frac{\varphi+2k\pi}n$. Values of $k$ that differ by a multiple of $n$ give the same angle up to $2\pi$, so the solutions are the $z_k$ with $0\le k\le n-1$, and these are $n$ different points, a fraction $\frac{2\pi}n$ of a turn apart. $\square$

For example, $8i=8\left(\cos90^\circ+i\sin90^\circ\right)$, so its cube roots have modulus $2$ and arguments $30^\circ$, $150^\circ$, $270^\circ$: they are $\sqrt3+i$, $-\sqrt3+i$ and $-2i$ ({{ref:fig:roots}}). Square roots can also be found from real and imaginary parts: $(p+qi)^2=w$ says $p^2-q^2=\operatorname{Re}w$ and $2pq=\operatorname{Im}w$, with $p^2+q^2=|w|$ as a check.

{{fig:roots}}

{{item:ex-amc26}}

{{item:ex-amc21s}}

{{item:ex-amc17b}}

{{item:ex-ahsme81}}

{{item:ex-amc18a}}

### Practice

{{item:p-chmmc14}}

{{item:p-pumac17}}

{{item:p-hmmt09}}

{{item:p-amc24}}

{{item:p-hmmtn16}}

{{item:p-ahsme90}}

{{item:p-amc18b}}`
    },
    "A2.20.4": {
      body: String.raw`The roots of $z^n=1$ deserve their own name, because their sums and products collapse.

:::definition def-unity | Roots of unity | ; roots of unity, primitive root of unity
For $n\ge1$, the $n$th __roots of unity__ are the $n$ solutions of $z^n=1$. By {{ref:thm-roots}} they are $1,\zeta,\zeta^2,\dots,\zeta^{n-1}$, where
$$\zeta=\cos\frac{2\pi}n+i\sin\frac{2\pi}n.$$
For $n=3$ we write $\omega=\cos120^\circ+i\sin120^\circ=\frac{-1+i\sqrt3}2$, so the cube roots of unity are $1$, $\omega$ and $\omega^2=\bar\omega$. A root of unity $\varepsilon$ is a __primitive__ $n$th root when $\varepsilon^n=1$ but $\varepsilon^m\ne1$ for $1\le m<n$.
:::

Exponents of $\zeta$ can be reduced modulo $n$, since $\zeta^n=1$. Every root of unity has modulus $1$, so its conjugate is its reciprocal: $\overline{\zeta^k}=\zeta^{-k}=\zeta^{n-k}$. By {{ref:thm-fta}}, since the $n$ roots of $z^n-1$ are different,
$$z^n-1=(z-1)(z-\zeta)(z-\zeta^2)\cdots(z-\zeta^{n-1}).$$

:::theorem thm-cancel | Sums of roots of unity | ; roots of unity, sum of
If $\varepsilon^n=1$ and $\varepsilon\ne1$, then
$$1+\varepsilon+\varepsilon^2+\cdots+\varepsilon^{n-1}=0.$$
Hence, for every integer $m$, $\sum_{k=0}^{n-1}\zeta^{mk}$ is $n$ if $n$ divides $m$ and $0$ otherwise.
:::

__Proof.__ The geometric sum is $\frac{\varepsilon^n-1}{\varepsilon-1}=\frac0{\varepsilon-1}=0$. For the second statement, take $\varepsilon=\zeta^m$, which is $1$ exactly when $n$ divides $m$; if it is $1$, each of the $n$ terms is $1$. $\square$

{{ref:fig:unity}} shows the case $n=5$: adding the five roots head to tail, each arrow turns $72^\circ$ from the one before, and the path closes. Taking real and imaginary parts, $\sum_{k=0}^{n-1}\cos\frac{2k\pi}n=0$ and $\sum_{k=0}^{n-1}\sin\frac{2k\pi}n=0$ for $n\ge2$, sums that Section A2.17.7 found with a telescoping product.

{{fig:unity}}

{{item:c-omega}}

Three more facts follow from the factorization.
- __Dividing by $z-1$.__ $1+z+\cdots+z^{n-1}=(z-\zeta)(z-\zeta^2)\cdots(z-\zeta^{n-1})$. Putting $z=1$ gives $(1-\zeta)(1-\zeta^2)\cdots(1-\zeta^{n-1})=n$. So the chords from one vertex of a regular $n$-gon inscribed in a unit circle multiply to $n$; Volume III (A3.9) turns this into a method.
- __Testing divisibility.__ $x^2+x+1=(x-\omega)(x-\omega^2)$, so a polynomial with real coefficients is divisible by $x^2+x+1$ exactly when it vanishes at $\omega$ (then it vanishes at $\bar\omega=\omega^2$ too, by {{ref:thm-pairs}}). Use $1+\omega+\omega^2=0$ and $\omega^3=1$ to evaluate.
- __Pairing a root with its conjugate.__ Since $\bar\varepsilon=\frac1\varepsilon$, sums over all the roots can be paired term by term with their reciprocals.

{{item:ex-amc17a}}

{{item:ex-col22}}

{{item:ex-bmt21}}

{{item:ex-smt11}}

### Practice

{{item:p-amc22}}

{{item:p-ahsme71}}

{{item:p-cos7}}

{{item:p-hmmtn17}}

{{item:p-pumac21}}

{{item:p-aime90}}`
    },
    "A2.20.5": {
      body: String.raw`The rule $\cos\alpha+i\sin\alpha$ times $\cos\beta+i\sin\beta$ equals $\cos(\alpha+\beta)+i\sin(\alpha+\beta)$ has the shape of the law of exponents $a^\alpha a^\beta=a^{\alpha+\beta}$. That suggests a shorter name.

:::definition def-exp | The notation $e^{i\theta}$ | ; exponential form, e^(i theta)
For a real number $\theta$, $e^{i\theta}$ means $\cos\theta+i\sin\theta$. A nonzero complex number is then $z=re^{i\theta}$ with $r=|z|$ and $\theta=\arg z$.
:::

In this course this is a definition, a name for a point of the unit circle. That the exponential function of calculus gives the same value is a theorem of calculus, which we do not use. What makes the notation honest is that it obeys the laws of exponents, and these are theorems we have proved:
$$\begin{gathered}e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)},\qquad\left(e^{i\theta}\right)^n=e^{in\theta},\\ \overline{e^{i\theta}}=e^{-i\theta}=\frac1{e^{i\theta}},\end{gathered}$$
by {{ref:thm-mult}} and {{ref:thm-dm}}. Adding and subtracting $e^{i\theta}$ and $e^{-i\theta}$ recovers the cosine and the sine:
$$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2,\qquad\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}.$$
For example, $e^{i\pi}=-1$, $e^{2\pi i/n}$ is the $\zeta$ of Section A2.20.4, and the roots of $z^n=w$ are $\sqrt[n]R\,e^{i(\varphi+2k\pi)/n}$.

{{item:c-exp}}

__Equations with conjugates and moduli.__ When an equation mixes $z$, $\bar z$ and powers, take moduli first. For instance, $z^n=\bar z$ gives $|z|^n=|z|$, so $|z|=0$ or $|z|=1$; on the unit circle $\bar z=\frac1z$, and the equation becomes $z^{n+1}=1$. Then {{ref:thm-roots}} counts the solutions, and the case $z=0$ is counted separately.

__Recurrences with complex characteristic roots.__ Section A2.10.4 solved $a_{n+2}=pa_{n+1}+qa_n$ through the roots of $r^2-pr-q=0$ and left aside a negative discriminant. The proof there used only the arithmetic of the roots, so it holds for complex roots. If $p$ and $q$ are real and the roots are $\rho e^{\pm i\theta}$ with $\sin\theta\ne0$, then
$$\begin{aligned}a_n&=A\rho^ne^{in\theta}+B\rho^ne^{-in\theta}\\&=\rho^n\left(C\cos n\theta+D\sin n\theta\right),\end{aligned}$$
with $C=A+B$ and $D=i(A-B)$. For a real sequence $C$ and $D$ are real: $n=0$ gives $C=a_0$, and $n=1$ gives $a_1=\rho\left(C\cos\theta+D\sin\theta\right)$, so $D=\dfrac{a_1/\rho-a_0\cos\theta}{\sin\theta}$, real since $a_0$, $a_1$, $\rho$ and $\theta$ are. (In the first form $A$ and $B$ are conjugates, $B=\bar A$, because the roots are conjugates and the sequence is real; then $C=A+\bar A=2\operatorname{Re}A$ and $D=i\left(A-\bar A\right)=-2\operatorname{Im}A$, and the two conjugate terms add up to a real number.) The sequence turns through $\theta$ at each step while its size changes by the factor $\rho$; when $\rho=1$ and $\theta$ is a rational multiple of $\pi$, it is periodic.

{{item:ex-aime12}}

{{item:ex-amc02}}

{{item:ex-rec}}

{{item:ex-aime84}}

{{item:ex-amc20}}

### Practice

{{item:p-amc23}}

{{item:p-amc19b}}

{{item:p-chmmc22}}

{{item:p-amc05}}

{{item:p-aime05}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A complex number is a point of the plane, and multiplying by it turns and stretches the plane: moduli multiply and arguments add. De Moivre's formula raises to powers, the $n$th roots sit at the corners of a regular polygon, and the roots of unity add up to $0$. Four habits did the work: multiply by a conjugate to make a denominator real; take moduli before arguments; reduce exponents of a root of unity; and evaluate at $\omega$, or at $\zeta$, to test a factor or collapse a sum.

### Signals to look for

- A quotient of complex numbers: multiply above and below by the conjugate of the denominator.
- Products, quotients or powers: polar form, with moduli multiplying and arguments adding.
- $z^n=w$: $n$ roots equally spaced on a circle.
- $x^2+x+1$, $\omega$, or powers that repeat: roots of unity, with $1+\omega+\omega^2=0$ and $\omega^3=1$.
- A sum $\sum\cos k\theta$ or a product of chords of a regular polygon: the real part of a geometric series, or $\prod(1-\zeta^k)=n$.
- Whether one polynomial divides another: evaluate at the roots of the divisor.
- An equation with $\bar z$ or $\lvert z\rvert$: write $z=a+bi$, or use $\lvert z\rvert^2=z\bar z$.
- A real polynomial with a nonreal root: the conjugate is a root too.
- A linear recurrence whose characteristic roots are not real: write the roots in polar form.

### Where this goes next

Chapter A2.21 writes linear rules, such as the turn $z\mapsto(\cos\theta+i\sin\theta)z$ and the step of a recurrence, as matrices, which can be multiplied like the numbers of this chapter. Volume III returns to complex numbers in roots-of-unity filters, in counting with generating functions and in geometry done with coordinates in the complex plane.

### Reference cards

- [[complex-basics]] Conjugates, moduli and the powers of $i$.
- [[complex-modulus-argument]] A complex number fixed by its modulus or its argument.
- [[de-moivre]] Powers of a complex number, by multiplying its argument.
- [[roots-of-unity]] The $n$th roots of unity, the corners of a regular polygon, with sum $0$.
- [[roots-unity-distance-product]] The product of the distances from one root of unity to the others.`
  },
  items: {
    "open-first": {
      kind: "checkpoint",
      q: String.raw`Using $i^2=-1$, compute $(1+i)^4$.`,
      answer: "-4",
      solution: String.raw`$(1+i)^2=1+2i+i^2=2i$, so $(1+i)^4=(2i)^2=4i^2=-4$.`
    },
    "c-div": {
      kind: "checkpoint",
      q: String.raw`Write $\dfrac{3+4i}{1-2i}$ in the form $a+bi$, with $a$ and $b$ real, and give $a+b$.`,
      answer: "1",
      solution: String.raw`Multiply above and below by $1+2i$:
$$\begin{aligned}\frac{(3+4i)(1+2i)}{(1-2i)(1+2i)}&=\frac{3+6i+4i-8}{5}\\&=\frac{-5+10i}5=-1+2i.\end{aligned}$$
So $a=-1$, $b=2$ and $a+b=1$.`
    },
    "c-pairs": {
      kind: "checkpoint",
      q: String.raw`A polynomial $P$ has $P(1+i)=0$. What follows?`,
      choices: [String.raw`$P(1-i)=0$ always`, String.raw`$P(1-i)=0$ if $P$ has real coefficients; otherwise not necessarily`, String.raw`$P(1-i)=0$ only if $P$ has even degree`, String.raw`$P(-1-i)=0$`],
      answer: "B",
      solution: String.raw`{{ref:thm-pairs}} needs real coefficients: its proof uses $\overline{P(z)}=P(\bar z)$, which holds because conjugation leaves each coefficient alone. Without that hypothesis the pairing fails: $P(x)=x-(1+i)$ has the root $1+i$, and $P(1-i)=-2i\ne0$. Choice (A) is the tempting one: it remembers the conclusion of the theorem and drops its hypothesis. Choice (C) mixes it up with a consequence: a real polynomial of odd degree has a real root, but the pairing itself holds in every degree, as $(x-1)\left(x^2-2x+2\right)$, with roots $1$ and $1\pm i$, shows. Choice (D) takes the conjugate to be the negative: $-1-i=-(1+i)$, not $\overline{1+i}$.`
    },
    "ex-amc25": {
      kind: "example", slug: "2025-amc-12b-3",
      title: "Pairing the factors",
      solution: String.raw`Pair the outer factors and the inner ones: $i(i-3)=-1-3i$ and $(i-1)(i-2)=i^2-3i+2=1-3i$. Their product is
$$\begin{aligned}(-1-3i)(1-3i)&=-(1+3i)(1-3i)\\&=-(1+9)=-10:\end{aligned}$$
(D). The pairing makes the second product a number times its conjugate.`
    },
    "ex-ahsme88": {
      kind: "example", slug: "1988-ahsme-21",
      title: "Equating real and imaginary parts",
      solution: String.raw`Write $z=a+bi$. Since $|z|$ is real, the imaginary parts give $b=8$ and the real parts give $a+\sqrt{a^2+64}=2$. Then $\sqrt{a^2+64}=2-a$; squaring, $a^2+64=4-4a+a^2$, so $a=-15$, and indeed $2-a=17=\sqrt{289}$ is positive. So $|z|^2=225+64=289$: (E).`
    },
    "ex-aime09": {
      kind: "example", slug: "2009-aime-i-2",
      title: "Solving for $z$ first",
      solution: String.raw`The equation says $z=4i(z+n)$, so $z(1-4i)=4in$ and
$$z=\frac{4in}{1-4i}=\frac{4in(1+4i)}{17}=\frac{-16n+4ni}{17}.$$
The imaginary part is $\frac{4n}{17}=164$, so $n=697$.`
    },
    "ex-amc07": {
      kind: "example", slug: "2007-amc-12a-18",
      title: "The conjugates are roots too",
      solution: String.raw`The coefficients are real, so by {{ref:thm-pairs}} $-2i$ and $2-i$ are roots as well. The four roots give
$$f(x)=\left(x^2+4\right)\left(x^2-4x+5\right),$$
using $(x-z)(x-\bar z)=x^2-2\operatorname{Re}(z)x+|z|^2$. Then $a+b+c+d=f(1)-1=5\cdot2-1=9$: (D).`
    },
    "p-ahsme94": {
      kind: "practice", slug: "1994-ahsme-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$i^{-1}=\frac1i=\frac{-i}{-i^2}=-i$, so $i-i^{-1}=2i$ and its reciprocal is $\frac1{2i}=\frac{-i}{2}$: (D).`
    },
    "p-utah15": {
      kind: "practice", slug: "2015-utah-state-math-contest-senior-6",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The coefficients are real, so $4+i$ is the fourth zero ({{ref:thm-pairs}}). By Vieta's formulas the coefficient of $x^3$ is minus the sum of the zeros: $-(1+2+(4-i)+(4+i))=-11$: (c).`
    },
    "p-arml14": {
      kind: "practice", slug: "2014-arml-local-individual-6",
      answer: "-11", prompt: "Enter the integer answer.",
      solution: String.raw`$(2-i)^2=3-4i$ and $(2-i)^3=(3-4i)(2-i)=2-11i$. The equation becomes $(2-11i)+a(2-i)+20=0$. The real part gives $22+2a=0$, so $a=-11$, and the imaginary part, $-11-a=0$, agrees.`
    },
    "p-aime07": {
      kind: "practice", slug: "2007-aime-i-3",
      answer: "15", prompt: "Enter the integer answer.",
      solution: String.raw`$z^2=(81-b^2)+18bi$, so $\operatorname{Im}z^2=18b$, and
$$\begin{aligned}\operatorname{Im}z^3&=\operatorname{Im}\left(z^2\cdot z\right)=(81-b^2)b+18b\cdot9\\&=243b-b^3.\end{aligned}$$
Setting $18b=243b-b^3$ with $b>0$ gives $b^2=225$, so $b=15$.`
    },
    "p-aime95": {
      kind: "practice", slug: "1995-aime-5",
      hints: [String.raw`The four roots form two conjugate pairs. Can the two roots with product $13+i$ be conjugates of each other?`],
      answer: "51", prompt: "Enter the integer answer.",
      solution: String.raw`The coefficients are real, so the nonreal roots come in conjugate pairs ({{ref:thm-pairs}}). A root times its conjugate is real, so the two roots $u$, $v$ with $uv=13+i$ are not conjugates of each other, and the other two are $\bar u$ and $\bar v$. So $\bar u+\bar v=3+4i$ and $u+v=3-4i$. By Vieta's formulas $b$ is the sum of the products of pairs of roots:
$$\begin{aligned}b&=uv+\bar u\bar v+(u+v)(\bar u+\bar v)\\&=(13+i)+(13-i)+(3-4i)(3+4i)\\&=26+25=51.\end{aligned}$$`
    },
    "c-polar": {
      kind: "checkpoint",
      q: String.raw`Find the argument of $-1+\sqrt3\,i$ in $[0,2\pi)$.`,
      answer: "2pi/3",
      solution: String.raw`The modulus is $\sqrt{1+3}=2$, so $\cos\theta=-\frac12$ and $\sin\theta=\frac{\sqrt3}2$. The point is in the second quadrant, and $\theta=\frac{2\pi}3$. The tangent alone, $-\sqrt3$, would also allow $-\frac\pi3$, which belongs to $1-\sqrt3\,i$.`
    },
    "c-mult": {
      kind: "checkpoint",
      q: String.raw`The numbers $1+\sqrt3\,i$ and $\sqrt3+i$ both have modulus $2$, with arguments $60^\circ$ and $30^\circ$. Multiply them. What is the argument of the product, in degrees?`,
      answer: "90",
      solution: String.raw`$(1+\sqrt3\,i)(\sqrt3+i)=\sqrt3+i+3i+\sqrt3\,i^2=4i$. It lies on the positive imaginary axis, so its argument is $90^\circ=60^\circ+30^\circ$, and its modulus is $4=2\cdot2$.`
    },
    "ex-ahsme84": {
      kind: "example", slug: "1984-ahsme-10",
      title: "Distances find the opposite corners",
      solution: String.raw`The distances between the given points are
$$\begin{gathered}|(1+2i)-(-2+i)|=|3+i|=\sqrt{10},\\ |(-2+i)-(-1-2i)|=|-1+3i|=\sqrt{10},\\ |(1+2i)-(-1-2i)|=|2+4i|=\sqrt{20}.\end{gathered}$$
The longest is $\sqrt2$ times the others, so it is a diagonal: $1+2i$ and $-1-2i$ are opposite corners, with $-2+i$ between them ({{ref:fig:square-corners}}). The diagonals of a square bisect each other, so the fourth corner $d$ satisfies $d+(-2+i)=(1+2i)+(-1-2i)=0$, and $d=2-i$: (B).

{{fig:square-corners}}`
    },
    "ex-hmmt16": {
      kind: "example", slug: "2016-hmmt-february-algebra-1",
      title: "Two circles",
      solution: String.raw`The point $z=x+iy$ lies on the circle of radius $1$ about $0$ and on the circle of radius $1.05$ about $1.45$:
$$x^2+y^2=1,\qquad(x-1.45)^2+y^2=1.05^2.$$
Subtracting, $2.9x-1.45^2=1-1.05^2$, so
$$\begin{aligned}2.9x&=1+(1.45-1.05)(1.45+1.05)\\&=1+0.4\cdot2.5=2,\end{aligned}$$
and $x=\frac2{2.9}=\frac{20}{29}$.`
    },
    "ex-amc04": {
      kind: "example", slug: "2004-amc-12b-16",
      title: "A reflection followed by a turn",
      solution: String.raw`With $z=a+bi$, $i\bar z=i(a-bi)=b+ai$, so $f(z)=z$ means $b=a$. On the circle $|z|=5$ this leaves $a=b=\pm\frac5{\sqrt2}$: two values, (C). Geometrically, $z\mapsto\bar z$ reflects in the real axis and multiplying by $i$ turns through $90^\circ$; together they reflect in the line $y=x$, whose points are fixed, and that line meets the circle twice.`
    },
    "ex-aime94": {
      kind: "example", slug: "1994-aime-8",
      title: String.raw`Turning through $60^\circ$`,
      solution: String.raw`Treat the points as $0$, $a+11i$ and $b+37i$ ({{ref:fig:ex-aime94}}). The triangle is equilateral exactly when turning $a+11i$ about $0$ through $\pm60^\circ$ gives $b+37i$. With $+60^\circ$,
$$\begin{aligned}b+37i&=(a+11i)\cdot\frac{1+\sqrt3\,i}2\\&=\frac{a-11\sqrt3}2+\frac{\sqrt3\,a+11}2\,i.\end{aligned}$$
The imaginary parts give $\sqrt3\,a+11=74$, so $a=21\sqrt3$, and then $b=\frac{21\sqrt3-11\sqrt3}2=5\sqrt3$. So $ab=315$. With $-60^\circ$ the same steps give $a=-21\sqrt3$, $b=-5\sqrt3$, the mirror image, and again $ab=315$.

{{fig:ex-aime94}}`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-12a-9",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$w^2=(2+i)^2=3+4i$, so the line through $w$ and $w^2$ has direction $w^2-w=1+3i$ and points $(2+t)+(1+3t)i$. It meets the real axis where $1+3t=0$, at $r=2-\frac13=\frac53$: (E).`
    },
    "p-ahsme91": {
      kind: "practice", slug: "1991-ahsme-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $z=x+iy$, $(3+4i)(x+iy)=(3x-4y)+(4x+3y)i$, which is real exactly when $4x+3y=0$: a line through $0$, (D). In polar terms, $\arg z$ must be $-\arg(3+4i)$ up to a multiple of $\pi$.`
    },
    "p-smt20": {
      kind: "practice", slug: "2020-smt-general-17",
      answer: "13", prompt: "Enter the integer answer.",
      solution: String.raw`By {{ref:thm-conj}}, $|2+z|^2=(2+z)(2+\bar z)=4+2(z+\bar z)+|z|^2$ and $|2-z|^2=4-2(z+\bar z)+|z|^2$, so the sum is $8+2\left(a^2+b^2\right)$. The condition is $a^2+b^2<21$. For $a=1,2,3,4$ the positive $b$ allowed number $4,4,3,2$, and $a\ge5$ allows none: $13$ pairs.`
    },
    "p-chmmc18": {
      kind: "practice", slug: "2018-chmmc-individual-4",
      answer: "sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`Write $z=\cos\alpha+i\sin\alpha$ and $w=\cos\beta+i\sin\beta$. Then $z\bar w+\bar zw=2\operatorname{Re}(z\bar w)=2\cos(\alpha-\beta)=1$, so $\alpha-\beta=\pm60^\circ$ up to $360^\circ$. By sum-to-product (A2.17.5),
$$\begin{aligned}\operatorname{Re}(z+w)&=\cos\alpha+\cos\beta\\&=2\cos\frac{\alpha+\beta}2\cos\frac{\alpha-\beta}2,\end{aligned}$$
and $\left|\cos\frac{\alpha-\beta}2\right|=\cos30^\circ=\frac{\sqrt3}2$, so $\operatorname{Re}(z+w)\le\sqrt3$. Equality holds for $\alpha=30^\circ$, $\beta=-30^\circ$, when $z+w=\sqrt3$.`
    },
    "p-aime99": {
      kind: "practice", slug: "1999-aime-9",
      answer: "259", prompt: "Enter $m+n$.",
      solution: String.raw`Let $c=a+bi$. The condition $|cz-z|=|cz|$ says $|c-1|\,|z|=|c|\,|z|$ for every $z$, so $|c-1|=|c|$: $c$ is as far from $1$ as from $0$, so $\operatorname{Re}c=a=\frac12$. Then $b^2=64-\frac14=\frac{255}4$, and $m+n=259$.`
    },
    "c-dm": {
      kind: "checkpoint",
      q: String.raw`Compute $(1+i)^8$ with de Moivre's formula.`,
      answer: "16",
      solution: String.raw`$1+i=\sqrt2\left(\cos45^\circ+i\sin45^\circ\right)$, so $(1+i)^8=\left(\sqrt2\right)^8\left(\cos360^\circ+i\sin360^\circ\right)=16$.`
    },
    "ex-amc26": {
      kind: "example", slug: "2026-amc-12a-7",
      title: "Powers by de Moivre",
      solution: String.raw`$1\pm i=\sqrt2\left(\cos45^\circ\pm i\sin45^\circ\right)$, so by {{ref:thm-dm}}
$$\begin{aligned}(1\pm i)^{20}&=2^{10}\left(\cos900^\circ\pm i\sin900^\circ\right)\\&=1024\left(\cos180^\circ\pm i\sin180^\circ\right)=-1024.\end{aligned}$$
The sum is $-2048$: (A). Squaring first gives the same: $(1+i)^2=2i$, and $(2i)^{10}=1024i^{10}=-1024$.`
    },
    "ex-amc21s": {
      kind: "example", slug: "2021-spring-amc-12a-13",
      title: "Same modulus, compare the angles",
      solution: String.raw`Each choice has modulus $2$, so each $z^5$ has modulus $32$, and its real part is $32\cos5\theta$. The arguments are $180^\circ$, $150^\circ$, $135^\circ$, $120^\circ$, $90^\circ$, and five times them, reduced by multiples of $360^\circ$, are $180^\circ$, $30^\circ$, $315^\circ$, $240^\circ$, $90^\circ$. The cosines are $-1$, $\frac{\sqrt3}2$, $\frac{\sqrt2}2$, $-\frac12$, $0$; the largest is $\frac{\sqrt3}2$: (B).`
    },
    "ex-amc17b": {
      kind: "example", slug: "2017-amc-12b-12",
      title: "Roots on a circle",
      solution: String.raw`$64=2^6$ has argument $0$, so by {{ref:thm-roots}} the roots are $\sqrt2\left(\cos30k^\circ+i\sin30k^\circ\right)$, $k=0,\dots,11$. A positive real part needs an angle within $90^\circ$ of $0$: $-60^\circ$, $-30^\circ$, $0^\circ$, $30^\circ$, $60^\circ$. Their imaginary parts cancel in pairs, and the real parts add to
$$\begin{aligned}&\sqrt2\left(1+2\cos30^\circ+2\cos60^\circ\right)\\&=\sqrt2\left(2+\sqrt3\right)=2\sqrt2+\sqrt6:\end{aligned}$$
(D).`
    },
    "ex-ahsme81": {
      kind: "example", slug: "1981-ahsme-24",
      title: String.raw`$x+\frac1x$ as a cosine`,
      solution: String.raw`Multiply by $x$: $x^2-2\cos\theta\,x+1=0$, so $x=\cos\theta\pm i\sin\theta$, a number of modulus $1$. By {{ref:thm-dm}}, $x^n=\cos n\theta\pm i\sin n\theta$ and $\frac1{x^n}=\cos n\theta\mp i\sin n\theta$, so $x^n+\frac1{x^n}=2\cos n\theta$: (D). The condition $0<\theta<\pi$ only makes $x$ nonreal; the identity holds whichever sign is chosen.`
    },
    "ex-amc18a": {
      kind: "example", slug: "2018-amc-12a-22",
      title: "Square roots from real and imaginary parts",
      solution: String.raw`For $(p+qi)^2=4+4\sqrt{15}\,i$ we need $p^2-q^2=4$ and $pq=2\sqrt{15}$, with $p^2+q^2=\left|4+4\sqrt{15}\,i\right|=16$ ({{ref:fig:ex-amc18a}}). So $p^2=10$, $q^2=6$, and the roots are $\pm\left(\sqrt{10}+\sqrt6\,i\right)$. In the same way the square roots of $2+2\sqrt3\,i$ are $\pm\left(\sqrt3+i\right)$. The four points are $\pm u$ and $\pm v$ with $u=\left(\sqrt{10},\sqrt6\right)$ and $v=\left(\sqrt3,1\right)$. The parallelogram is made of four triangles at $0$, each the triangle $0uv$ or its mirror image, of area $\frac12\left|\sqrt{10}\cdot1-\sqrt6\cdot\sqrt3\right|$ by the signed-area formula (G2.13). So its area is
$$\begin{aligned}2\left|\sqrt{10}\cdot1-\sqrt6\cdot\sqrt3\right|&=2\left(3\sqrt2-\sqrt{10}\right)\\&=6\sqrt2-2\sqrt{10}.\end{aligned}$$
Then $p+q+r+s=6+2+2+10=20$: (A).

{{fig:ex-amc18a}}`
    },
    "p-chmmc14": {
      kind: "practice", slug: "2014-chmmc-individual-9",
      answer: "2", prompt: "Enter the integer answer.",
      solution: String.raw`$z+\frac1z=1=2\cos60^\circ$, so, as in 1981 AHSME 24 above, $z=\cos60^\circ\pm i\sin60^\circ$ and $z^{96}+\frac1{z^{96}}=2\cos\left(96\cdot60^\circ\right)=2\cos5{,}760^\circ=2$, since $5{,}760=16\cdot360$.`
    },
    "p-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-algebra-2",
      answer: "3", prompt: "Enter $p+q$.",
      solution: String.raw`$2+2i=2\sqrt2\left(\cos45^\circ+i\sin45^\circ\right)$, so by {{ref:thm-roots}} the cube roots have modulus $\sqrt2$ and arguments $15^\circ$, $135^\circ$, $255^\circ$. With $\cos135^\circ=-\frac{\sqrt2}2$ and $\cos255^\circ=-\sin15^\circ$, the product of the real parts is
$$\begin{aligned}&2\sqrt2\cos15^\circ\cdot\frac{\sqrt2}2\sin15^\circ\\&=2\sin15^\circ\cos15^\circ=\sin30^\circ=\frac12,\end{aligned}$$
so $p+q=3$.`
    },
    "p-hmmt09": {
      kind: "practice", slug: "2009-hmmt-february-algebra-2",
      hints: [String.raw`Which coefficients $\binom{2009}ki^k$ are real? How can their sum be read from one value of the polynomial?`],
      answer: "1004", prompt: "Enter the integer answer.",
      solution: String.raw`The coefficient of $x^k$ is $\binom{2009}ki^k$: real for even $k$, purely imaginary for odd $k$. So the sum of the real coefficients is the real part of the sum of all of them, $\operatorname{Re}(1+i)^{2009}$. Now $(1+i)^{2009}=2^{2009/2}\left(\cos(2009\cdot45^\circ)+i\sin(2009\cdot45^\circ)\right)$, and $2009\cdot45=251\cdot360+45$, so
$$(1+i)^{2009}=2^{2009/2}\cdot\frac{1+i}{\sqrt2}=2^{1004}(1+i).$$
So $S=2^{1004}$ and $\log_2S=1004$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-12b-12",
      hints: [String.raw`Which diagonal cuts the quadrilateral into two triangles with a vertex at $0$? What are their angles there?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $z=2\left(\cos\theta+i\sin\theta\right)$; $\operatorname{Re}z>1$ means $0<\theta<60^\circ$ ({{ref:fig:p-amc24}}). Then $z$, $z^2$, $z^3$ are at distances $2$, $4$, $8$ from $0$ and angles $\theta$, $2\theta$, $3\theta$, with $3\theta<180^\circ$, so the quadrilateral is the triangles $0zz^2$ and $0z^2z^3$, each with angle $\theta$ at $0$:
$$\frac12\cdot2\cdot4\sin\theta+\frac12\cdot4\cdot8\sin\theta=20\sin\theta=15.$$
So $\sin\theta=\frac34$ and $\operatorname{Im}z=\frac32$: (D). Check: $\cos\theta=\frac{\sqrt7}4>\frac12$.

{{fig:p-amc24}}`
    },
    "p-hmmtn16": {
      kind: "practice", slug: "2016-hmmt-november-theme-6",
      answer: "9sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`The equation factors as $\left(x^3+18\right)\left(x^3-12\right)=0$ ({{ref:fig:p-hmmtn16}}). The cube roots of $12$ have modulus $a=\sqrt[3]{12}$ and arguments $0^\circ$, $120^\circ$, $240^\circ$; those of $-18$ have modulus $b=\sqrt[3]{18}$ and arguments $60^\circ$, $180^\circ$, $300^\circ$. Going around, the moduli alternate $a,b,a,b,\dots$ at $60^\circ$ steps, so the hexagon is six triangles at $0$, each of area $\frac12ab\sin60^\circ$:
$$6\cdot\frac{\sqrt3}4\sqrt[3]{12\cdot18}=\frac{3\sqrt3}2\cdot6=9\sqrt3.$$

{{fig:p-hmmtn16}}`
    },
    "p-ahsme90": {
      kind: "practice", slug: "1990-ahsme-22",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$-64=64\left(\cos180^\circ+i\sin180^\circ\right)$, so the roots are $2\left(\cos\theta+i\sin\theta\right)$ with $\theta=30^\circ,90^\circ,\dots,330^\circ$. Those with positive real part have $\theta=30^\circ$ and $330^\circ$, and their product is $4\left(\cos360^\circ+i\sin360^\circ\right)=4$: (D).`
    },
    "p-amc18b": {
      kind: "practice", slug: "2018-amc-12b-16",
      hints: [String.raw`With the center joined to the three vertices, how do the three central angles determine the area?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The solutions are $z=-6+\sqrt3\left(\cos45k^\circ+i\sin45k^\circ\right)$: a regular octagon with circumradius $R=\sqrt3$ about $-6$ ({{ref:fig:p-amc18b}}). Join the center to $A$, $B$, $C$; the arcs between consecutive chosen vertices are $45^\circ$ times positive integers $p,q,r$ with $p+q+r=8$. Each piece is an isosceles triangle with legs $R$ and apex angle $45p^\circ$, of area $\frac12R^2\sin45p^\circ$, and an apex angle over $180^\circ$ gives a negative sine, which subtracts the piece when the center is outside the triangle. So the area is $\frac32\left(\sin45p^\circ+\sin45q^\circ+\sin45r^\circ\right)$. Over $(p,q,r)=(1,1,6),(1,2,5),(1,3,4),(2,2,4),(2,3,3)$ the sums are $\sqrt2-1$, $1$, $\sqrt2$, $2$, $1+\sqrt2$. The least is $\sqrt2-1$, three consecutive vertices, with area $\frac32\sqrt2-\frac32$: (B).

{{fig:p-amc18b}}`
    },
    "c-omega": {
      kind: "checkpoint",
      q: String.raw`Compute $\omega^{2026}+\omega^{2027}$, where $\omega=\frac{-1+i\sqrt3}2$.`,
      answer: "-1",
      solution: String.raw`$\omega^3=1$ and $2025=3\cdot675$, so $\omega^{2026}=\omega$ and $\omega^{2027}=\omega^2$. By {{ref:thm-cancel}}, $\omega+\omega^2=-1$.`
    },
    "ex-col22": {
      kind: "example", slug: "2022-columbus-state-tournament-15",
      title: "Splitting the seventh roots",
      solution: String.raw`Let $S=z+z^2+z^4$ and $T=z^3+z^5+z^6$. By {{ref:thm-cancel}}, $S+T=-1$. Multiplying out and reducing exponents modulo $7$,
$$\begin{aligned}ST&=z^4+z^6+z^7+z^5+z^7+z^8\\&\quad+z^7+z^9+z^{10}\\&=3+\left(z+z^2+\cdots+z^6\right)=2.\end{aligned}$$
So $S$ and $T$ are the roots of $t^2+t+2=0$, namely $\frac{-1\pm i\sqrt7}2$. The imaginary part of $S$ is $\sin\frac{2\pi}7+\sin\frac{4\pi}7-\sin\frac\pi7$, which is positive because $\sin\frac{4\pi}7=\sin\frac{3\pi}7>\sin\frac\pi7$. So $S=\frac{-1+i\sqrt7}2$, $m+n=-1+7=6$: (F).`
    },
    "ex-amc17a": {
      kind: "example", slug: "2017-amc-12a-17",
      title: "Powers of a root of unity",
      solution: String.raw`The roots are $\cos15k^\circ+i\sin15k^\circ$, so $z^6=\cos90k^\circ+i\sin90k^\circ$, which is real exactly when $k$ is even: $12$ values, (D). Another way: $z^6$ is a fourth root of unity, $\pm1$ or $\pm i$, and it is $\pm1$ exactly when $z^{12}=1$, which has $12$ solutions.`
    },
    "ex-bmt21": {
      kind: "example", slug: "2021-bmt-algebra-7",
      title: "Pairing a root with its reciprocal",
      solution: String.raw`The roots are the $2021$st roots of unity other than $1$ (they are the roots of $\frac{z^{2021}-1}{z-1}$), so $z_i^{2020}=z_i^{-1}$. The reciprocals of the roots are the same set of roots. Let $S=\sum\frac1{1-z_i}$; then also $S=\sum\frac1{1-z_i^{-1}}$, which is the requested sum. Adding the two forms term by term,
$$\frac1{1-z}+\frac1{1-z^{-1}}=\frac1{1-z}+\frac z{z-1}=\frac{1-z}{1-z}=1,$$
so $2S=2020$ and the sum is $1{,}010$.`
    },
    "ex-smt11": {
      kind: "example", slug: "2011-smt-algebra-5",
      title: String.raw`A remainder from the values at $\omega$`,
      solution: String.raw`The remainder is $ax+b$, with $a$ and $b$ real, and it agrees with the polynomial at the roots $\omega$, $\omega^2$ of $x^2+x+1$. Using $1+\omega+\omega^2=0$: $\omega+1=-\omega^2$, and $(\omega+2)^2=\omega^2+4\omega+4=3\omega+3=-3\omega^2$. Since $\omega^3=1$,
$$\begin{gathered}(\omega+2)^{2011}=(\omega+2)\left(-3\omega^2\right)^{1005}=-3^{1005}(\omega+2),\\ (\omega+1)^{2011}=-\omega^{4022}=-\omega^2=1+\omega.\end{gathered}$$
So the value at $\omega$ is $-3^{1005}(\omega+2)-(1+\omega)=\left(-3^{1005}-1\right)\omega-2\cdot3^{1005}-1$. As $\omega$ is not real, $a\omega+b$ determines the real numbers $a$ and $b$, and the remainder is
$$\left(-3^{1005}-1\right)x-2\cdot3^{1005}-1.$$`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-12b-11",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The two numbers are $\omega$ and $\omega^2$, so $f(n)=\omega^n+\omega^{2n}$. Since $3$ divides $2022$, $f(2022)=1+1=2$: (E).`
    },
    "p-ahsme71": {
      kind: "practice", slug: "1971-ahsme-22",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $1+w+w^2=0$, $1-w+w^2=-2w$ and $1+w-w^2=-2w^2$. The product is $4w^3=4$: (A).`
    },
    "p-cos7": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\cos\dfrac{2\pi}7+\cos\dfrac{4\pi}7+\cos\dfrac{6\pi}7=-\dfrac12$.`,
      solution: String.raw`Let $\zeta=\cos\frac{2\pi}7+i\sin\frac{2\pi}7$. By {{ref:thm-cancel}}, $\zeta+\zeta^2+\cdots+\zeta^6=-1$, and the real parts give $\sum_{k=1}^6\cos\frac{2k\pi}7=-1$. Since $\cos\frac{2(7-k)\pi}7=\cos\left(2\pi-\frac{2k\pi}7\right)=\cos\frac{2k\pi}7$, the terms for $k$ and $7-k$ are equal, so the sum is twice the requested one. $\square$`
    },
    "p-hmmtn17": {
      kind: "practice", slug: "2017-hmmt-november-general-5",
      hints: [String.raw`What is the squared modulus, written as the number times its conjugate?`, String.raw`Written with $a-b$ and $b-c$, which small values can the squared modulus take for integers?`],
      answer: "sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`By {{ref:thm-conj}}, with $\bar\omega=\omega^2$ and $\omega+\omega^2=-1$,
$$\begin{aligned}&\left|a+b\omega+c\omega^2\right|^2\\&=\left(a+b\omega+c\omega^2\right)\left(a+b\omega^2+c\omega\right)\\&=a^2+b^2+c^2-ab-bc-ca.\end{aligned}$$
With $x=a-b$ and $y=b-c$ this is $x^2+xy+y^2=\frac12\left(x^2+y^2+(x+y)^2\right)$. It is $0$ only if $a=b=c$, impossible since $60$ is not a cube. It is $1$ only if two of $x$, $y$, $x+y$ are $\pm1$ and the third is $0$, so two of $a,b,c$ are equal and the third differs by $1$; but $t^2(t\pm1)=60$ has no integer solution. It is never $2$, since then $x^2+y^2+(x+y)^2=4$ would need one of the squares to be $4$ and the others $0$, which is impossible. The value $3$ is reached by $a,b,c=3,4,5$. So the minimum is $\sqrt3$.`
    },
    "p-aime90": {
      kind: "practice", slug: "1990-aime-10",
      answer: "144", prompt: "Enter the integer answer.",
      solution: String.raw`If $z^{18}=1$ and $w^{48}=1$, then $(zw)^{144}=1$, since $144$ is a multiple of both. Conversely, every $144$th root of unity $e^{2\pi im/144}$ is a product: $\frac m{144}=\frac j{18}+\frac k{48}$ means $m=8j+3k$, and $j=2m$, $k=-5m$ works. So $C$ is the set of $144$th roots of unity, with $144$ elements.`
    },
    "p-pumac21": {
      kind: "practice", slug: "2021-pumac-division-a-algebra-3",
      hints: [String.raw`What is $(1-x)f(x)$, and what is left of it at a fifth root of unity?`],
      answer: "125", prompt: "Enter the integer answer.",
      solution: String.raw`Multiplying out, $(1-x)f(x)=1+x+x^2+x^3+x^4-5x^5$. At $x=\zeta^k$ with $1\le k\le4$, the first five terms add to $0$ ({{ref:thm-cancel}}) and $x^5=1$, so $f\left(\zeta^k\right)=\frac{-5}{1-\zeta^k}$. The denominators multiply to $\prod_{k=1}^4\left(1-\zeta^k\right)=5$ (A2.20.4), so the product is $\frac{(-5)^4}5=125$.`
    },
    "c-exp": {
      kind: "checkpoint",
      q: String.raw`Write $e^{i\pi/3}\cdot e^{i\pi/6}$ in the form $a+bi$, with $a$ and $b$ real, and give $b$.`,
      answer: "1",
      solution: String.raw`By the product rule, $e^{i\pi/3}e^{i\pi/6}=e^{i\pi/2}=\cos\frac\pi2+i\sin\frac\pi2=i$, so $a=0$ and $b=1$.`
    },
    "ex-aime12": {
      kind: "example", slug: "2012-aime-i-6",
      title: "Reducing to a root of unity",
      solution: String.raw`From $z=w^{11}=z^{143}$, either $z=0$ or $z^{142}=1$. The imaginary part of $z$ is $\sin\frac{m\pi}n>0$, so $z\ne0$, and $z=e^{2\pi ik/142}=e^{i\pi k/71}$ with $\operatorname{Im}z=\sin\frac{k\pi}{71}$; it is positive for $1\le k\le70$. Two angles in $(0,\pi)$ with the same sine are equal or add to $\pi$, so $\frac mn$ is $\frac k{71}$ or $\frac{71-k}{71}$. As $71$ is prime, either fraction is in lowest terms, and $n=71$.`
    },
    "ex-amc02": {
      kind: "example", slug: "2002-amc-12a-24",
      title: "Moduli first",
      solution: String.raw`Let $z=a+bi$; the equation is $z^{2002}=\bar z$. Taking moduli, $|z|^{2002}=|z|$, so $|z|=0$ or $|z|=1$. The case $z=0$ is one solution. If $|z|=1$, then $\bar z=\frac1z$ and the equation becomes $z^{2003}=1$, with $2003$ solutions by {{ref:thm-roots}}, all of modulus $1$. In all, $2004$: (E).`
    },
    "ex-rec": {
      kind: "example",
      problem: String.raw`The sequence $a_0=a_1=2$, $a_{n+1}=2a_n-4a_{n-1}$ for $n\ge1$ begins $2,2,-4,-16,-16,32,\dots$. Find $a_{30}$.`,
      title: "Complex characteristic roots",
      solution: String.raw`The characteristic equation $r^2-2r+4=0$ has roots $1\pm\sqrt3\,i=2e^{\pm i\pi/3}$. So $a_n=2^n\left(C\cos\frac{n\pi}3+D\sin\frac{n\pi}3\right)$ (A2.20.5). From $a_0=2$, $C=2$; from $a_1=2\left(1+\frac{\sqrt3}2D\right)=2$, $D=0$. So
$$a_n=2^{n+1}\cos\frac{n\pi}3,$$
which gives $2,2,-4,-16,-16,32$ as listed. Then $a_{30}=2^{31}\cos10\pi=2^{31}$. The terms repeat their signs with period $6$, because each step turns through $60^\circ$, while the size doubles.`
    },
    "ex-aime84": {
      kind: "example", slug: "1984-aime-8",
      title: "Recognizing roots of unity",
      solution: String.raw`Multiply by $z^3-1$: $(z^3-1)(z^6+z^3+1)=z^9-1$. So the roots are the ninth roots of unity with $z^3\ne1$, namely $e^{i\theta}$ with $\theta=40k^\circ$ and $k$ not a multiple of $3$: $40^\circ$, $80^\circ$, $160^\circ$, $200^\circ$, $280^\circ$, $320^\circ$. The only one between $90^\circ$ and $180^\circ$ is $\theta=160^\circ$.`
    },
    "ex-amc20": {
      kind: "example", slug: "2020-amc-12a-22",
      title: "A real sum as part of a complex series",
      solution: String.raw`For a real $a$ and $b$, $\operatorname{Im}(a+bi)^2=2ab$, so $a_nb_n=\frac12\operatorname{Im}(2+i)^{2n}=\frac12\operatorname{Im}(3+4i)^n$. The ratio $q=\frac{3+4i}7$ has $|q|=\frac57<1$, so $|q|^N\to0$ and the partial sums $\frac{1-q^N}{1-q}$ of $\sum q^n$ tend to $\frac1{1-q}$, as in Chapter A1.9. Hence
$$\begin{aligned}\sum_{n\ge0}\frac{a_nb_n}{7^n}&=\frac12\operatorname{Im}\frac1{1-q}=\frac12\operatorname{Im}\frac7{4-4i}\\&=\frac12\operatorname{Im}\frac{7(1+i)}8=\frac7{16}:\end{aligned}$$
(B).`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-12a-14",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Taking moduli, $|z|^5=|z|$, so $|z|=0$ or $1$. The case $z=0$ is a solution. If $|z|=1$, then $\bar z=\frac1z$, and the equation is $z^6=1$, with $6$ solutions. In all, $7$: (E).`
    },
    "p-amc05": {
      kind: "practice", slug: "2005-amc-12b-22",
      hints: [String.raw`What is the modulus of every $z_n$, and what does that make $\overline{z_n}$?`],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each step keeps the modulus $1$, so $\overline{z_n}=\frac1{z_n}$ and $z_{n+1}=iz_n^2$. By induction $z_n=i^{2^n-1}z_0^{2^n}$: the step gives $i\cdot i^{2^{n+1}-2}z_0^{2^{n+1}}$. So $z_{2005}=1$ says $z_0^{2^{2005}}=i^{1-2^{2005}}$, a fixed number of modulus $1$. By {{ref:thm-roots}} there are exactly $2^{2005}$ such $z_0$, all of modulus $1$: (E).`
    },
    "p-amc19b": {
      kind: "practice", slug: "2019-amc-12b-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The triangle with vertices $0$, $z$, $z^3$ is equilateral exactly when $z^3$ is $z$ turned about $0$ through $\pm60^\circ$: $z^3=z\,e^{\pm i\pi/3}$ ({{ref:fig:p-amc19b}}). As $z\ne0$, $z^2=e^{\pm i\pi/3}$, so $z=\pm e^{\pm i\pi/6}$: four numbers. For each, $z^2\ne1$, so the three vertices are distinct: (D).

{{fig:p-amc19b}}`
    },
    "p-chmmc22": {
      kind: "practice", slug: "2022-chmmc-individual-6",
      hints: [String.raw`The two rules look like the real and imaginary parts of a product. What recurrence does $a_n+ib_n$ satisfy?`, String.raw`Of which number is $a_n+ib_n$ a power? What does $\frac{a_n}{b_n}$ depend on?`],
      answer: "675", prompt: "Enter the integer answer.",
      solution: String.raw`With $c_n=a_n+ib_n$, the two rules say exactly $c_n=c_{n-1}c_{n-2}$, and $c_1=c_2=1+i$. So $c_n=(1+i)^{F_n}$, where $F_1=F_2=1$, $F_n=F_{n-1}+F_{n-2}$ are the Fibonacci numbers, and $c_n=2^{F_n/2}e^{iF_n\pi/4}$. Then $\frac{a_n}{b_n}=\cot\frac{F_n\pi}4$ when $b_n\ne0$: it is $1$ if $F_n\equiv1\pmod4$, $0$ if $F_n\equiv2$, $-1$ if $F_n\equiv3$, and $b_n=0$ if $F_n\equiv0$. Modulo $4$ the Fibonacci numbers repeat $1,1,2,3,1,0$ with period $6$, contributing $1+1+0-1+1=2$ per period. Since $2023=6\cdot337+1$, the sum is $2\cdot337+1=675$.`
    },
    "p-aime05": {
      kind: "practice", slug: "2005-aime-ii-9",
      answer: "250", prompt: "Enter the integer answer.",
      solution: String.raw`$\sin t+i\cos t=i(\cos t-i\sin t)=ie^{-it}$, so the left side is $i^ne^{-int}$ and the right side is $ie^{-int}$. They agree for all $t$ exactly when $i^n=i$, that is $n\equiv1\pmod4$. There are $250$ such $n$ up to $1000$.`
    },
    "r-ahsme74": {
      kind: "practice", slug: "1974-ahsme-17",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(1+i)^2=2i$ and $(1-i)^2=-2i$, so $(1\pm i)^{20}=(\pm2i)^{10}=2^{10}i^{10}=-1024$. The difference is $0$: (C).`
    },
    "r-amc09": {
      kind: "practice", slug: "2009-amc-12a-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Four consecutive terms starting at $k=4m+1$ add to $(4m+1)i-(4m+2)-(4m+3)i+(4m+4)=2-2i$. After $4M$ terms the sum is $M(2-2i)$, and the next term adds $(4M+1)i$, giving $2M+(2M+1)i$. With $M=24$ this is $48+49i$, at $n=97$: (D).`
    },
    "r-amc23b": {
      kind: "practice", slug: "2023-amc-12b-12",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $z=a+bi$, $z\otimes z=a^2+b^2i$ and $z^2+40=\left(a^2-b^2+40\right)+2abi$. The real parts give $b^2=40$ and the imaginary parts $b^2=2ab$, so $b=2a$ and $a^2=10$. Then $|z|^2=50$ and $|z|=5\sqrt2$: (E).`
    },
    "r-amc19a": {
      kind: "practice", slug: "2019-amc-12a-14",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The outer factors have roots $1\pm i$ and $2\pm2i$. With only four distinct roots, both roots of $x^2-cx+4$ are among these: a double root $r$ would have $r^2=4$, a fifth root. The product of its roots is $4$, and the only such pairs are $(1+i)(2-2i)=4$ and $(1-i)(2+2i)=4$. So $c=3\mp i$ and $|c|=\sqrt{10}$: (E).`
    },
    "r-amc20a": {
      kind: "practice", slug: "2020-amc-12a-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$A=\left\{2,\,-1\pm\sqrt3\,i\right\}$, and $z^3-8z^2-8z+64=(z-8)\left(z^2-8\right)$ gives $B=\left\{8,\pm2\sqrt2\right\}$. The farthest pair is $-1\pm\sqrt3\,i$ and $8$, at distance $\sqrt{81+3}=2\sqrt{21}$: (D).`
    },
    "r-amc25a": {
      kind: "practice", slug: "2025-amc-12a-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $w=z+2i$ ({{ref:fig:r-amc25a}}). The polynomial is $(w-i)w(w+i)+10=w^3+w+10=(w+2)\left(w^2-2w+5\right)$, with roots $w=-2$ and $1\pm2i$. Moving every root by $-2i$ does not change the area: the triangle has a vertical side of length $4$ and height $3$, area $6$: (A).

{{fig:r-amc25a}}`
    },
    "r-amc21b": {
      kind: "practice", slug: "2021-spring-amc-12b-18",
      hints: [String.raw`With each squared modulus written as a number times its conjugate, can the equation be arranged as a sum of squares of real numbers?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`With $|w|^2=w\bar w$ and $z^2+\bar z^2=(z+\bar z)^2-2z\bar z$, moving everything to one side gives
$$\left(z\bar z-6\right)^2+\left(z+\bar z+2\right)^2=0.$$
Both are squares of real numbers, so $|z|^2=6$ and $z+\bar z=-2$. Then $\frac6z=\frac{z\bar z}z=\bar z$, and $z+\frac6z=z+\bar z=-2$: (A).`
    },
    "r-ahsme80": {
      kind: "practice", slug: "1980-ahsme-28",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The polynomial has real coefficients, so it is divisible by $x^2+x+1$ exactly when it vanishes at $\omega$. Since $\omega+1=-\omega^2$, the value is $\omega^{2n}+1+\omega^{4n}$. If $3$ does not divide $n$, then $\omega^{2n}$ and $\omega^{4n}$ are $\omega$ and $\omega^2$ in some order, and the sum is $0$. If $3$ divides $n$, it is $3$. Of the choices only $21$ is a multiple of $3$: (C).`
    },
    "r-amc09a21": {
      kind: "practice", slug: "2009-amc-12a-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The given polynomial is $p\left(x^4\right)$, whose zeros solve $x^4=2009$, $x^4=9002$ or $x^4=2009+9002\pi i$. Each of the first two has two real and two nonreal solutions ($\pm r$, $\pm ri$), and the third has four nonreal ones, since a real $x$ has real $x^4$. So there are $2+2+4=8$ nonreal zeros: (C). Conjugate pairs do not help here: $p$ has a nonreal zero without its conjugate, because its coefficients are not real.`
    },
    "r-mmaths23": {
      kind: "practice", slug: "2023-mmaths-individual-6",
      hints: [String.raw`For fixed $i$, how are the terms for $j$ and $2023-j$ related?`],
      answer: "1011", prompt: "Enter the integer answer.",
      solution: String.raw`Let $N=2023$. For fixed $i$, $\cos\frac{i(N-j)\pi}N=\cos\left(i\pi-\frac{ij\pi}N\right)=(-1)^i\cos\frac{ij\pi}N$. For odd $i$ the terms for $j$ and $N-j$ cancel, so the inner sum is $0$. For even $i=2m$, the inner sum is the real part of $\sum_{j=1}^{N-1}\zeta^{mj}$ with $\zeta=e^{2\pi i/N}$, and by {{ref:thm-cancel}} that is $0-1=-1$, since $N$ does not divide $m$. There are $1011$ even $i$, so the double sum is $-1011$ and its absolute value is $1011$.`
    },
    "r-amc23a": {
      kind: "practice", slug: "2023-amc-12a-16",
      hints: [String.raw`Which shift of $z$ turns $1+z+z^2$ into a square plus a constant, without changing the imaginary part?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $w=z+\frac12=u+vi$, with the same imaginary part as $z$. Then $1+z+z^2=w^2+\frac34$, and with $p=u^2\ge0$,
$$\begin{aligned}\left|w^2+\tfrac34\right|^2&=\left(p-v^2+\tfrac34\right)^2+4pv^2\\&=p^2+2p\left(v^2+\tfrac34\right)+\left(v^2-\tfrac34\right)^2.\end{aligned}$$
For a fixed $v$ this increases with $p$, so some $p\ge0$ makes it $16$ exactly when its value at $p=0$ is at most $16$: $\left(v^2-\frac34\right)^2\le16$, that is $v^2\le\frac{19}4$. The largest $v$ is $\frac{\sqrt{19}}2$, at $u=0$, so $m+n=21$: (B).`
    },
    "r-aime85": {
      kind: "practice", slug: "1985-aime-3",
      answer: "198", prompt: "Enter the integer answer.",
      solution: String.raw`$(a+bi)^3=\left(a^3-3ab^2\right)+\left(3a^2b-b^3\right)i$. Since $c$ is real, $b\left(3a^2-b^2\right)=107$, a prime. If $b=107$, then $3a^2=107^2+1$, which is not a multiple of $3$. So $b=1$, $3a^2=108$, $a=6$, and $c=216-18=198$.`
    },
    "rp-equi": {
      kind: "practice", proof: true,
      problem: String.raw`Let $\omega=e^{2\pi i/3}$. Prove that the points $a$, $b$, $c$ of the complex plane are the vertices of an equilateral triangle, labeled counterclockwise, exactly when $a+b\omega+c\omega^2=0$.`,
      solution: String.raw`The triangle $abc$ is equilateral and counterclockwise exactly when $c$ is $b$ turned about $a$ through $+60^\circ$, that is $c-a=(b-a)e^{i\pi/3}$. Now $e^{i\pi/3}=-e^{4\pi i/3}=-\omega^2$, and $1+\omega^2=-\omega$, so the condition is
$$c-a=-\omega^2(b-a)\iff c+\omega^2b+\omega a=0.$$
Multiplying by $\omega^2$ (which is not $0$, so nothing is lost) and using $\omega^3=1$ gives $\omega^2c+\omega b+a=0$, the stated equation. $\square$`
    },
    "ch-aime96": {
      kind: "practice", slug: "1996-aime-11",
      hints: [String.raw`Does the polynomial factor into two pieces whose roots are roots of unity?`, String.raw`One factor is $z^4+z^3+z^2+z+1$. Which roots of unity are its roots, and what is the other factor?`],
      answer: "276", prompt: "Enter the integer answer.",
      solution: String.raw`Multiplying out checks that
$$\begin{aligned}&z^6+z^4+z^3+z^2+1\\&=\left(z^2-z+1\right)\left(z^4+z^3+z^2+z+1\right).\end{aligned}$$
The roots of $z^2-z+1$ divide $z^3+1=(z+1)\left(z^2-z+1\right)$, so they are $e^{\pm i\pi/3}$. The roots of the second factor are the fifth roots of unity other than $1$, at $72^\circ$, $144^\circ$, $216^\circ$, $288^\circ$. Those with positive imaginary part are at $60^\circ$, $72^\circ$, $144^\circ$, so by {{ref:thm-mult}} their product has modulus $1$ and argument $276^\circ$: $\theta=276$.`
    },
    "ch-amc19a21": {
      kind: "practice", slug: "2019-amc-12a-21",
      hints: [String.raw`Which power of $z$ is $1$, and what does that make of the exponents $k^2$?`, String.raw`How is the second factor related to the first when $|z|=1$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$z=e^{i\pi/4}$, so $z^8=1$ and only $k^2\bmod8$ matters: it is $1$ for odd $k$, $4$ for $k\equiv2\pmod4$ and $0$ for $k\equiv0\pmod4$. For $k=1,\dots,12$ the first factor is $6z+3z^4+3=6z-3+3=6z$. Since $\frac1{z^m}=\overline{z^m}$, the second factor is its conjugate, $6\bar z$. The product is $36|z|^2=36$: (C).`
    },
    "ch-amc08": {
      kind: "practice", slug: "2008-amc-12a-23",
      hints: [String.raw`Where have you seen the coefficients $1,4,6,4,1$? Which fourth power does the left side resemble?`, String.raw`The four solutions are a square. What is its circumradius?`],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(z+i)^4=z^4+4iz^3-6z^2-4iz+1$, so the equation is $(z+i)^4=1+i$ ({{ref:fig:ch-amc08}}). The four values of $z+i$ are the fourth roots of $1+i=\sqrt2e^{i\pi/4}$: a square with circumradius $R=2^{1/8}$, moved by $-i$. Its area is $2R^2=2\cdot2^{1/4}=2^{5/4}$: (D).

{{fig:ch-amc08}}`
    },
    "ch-aime22": {
      kind: "practice", slug: "2022-aime-i-4",
      hints: [String.raw`Where do $i$, $w$ and $z$ lie on the unit circle, and what does the equation say about their angles?`, String.raw`For each $s$, which residue must $r$ have modulo $12$?`],
      answer: "834", prompt: "Enter the integer answer.",
      solution: String.raw`$i=e^{i\cdot90^\circ}$, $w=e^{i\cdot30^\circ}$ and $z=e^{i\cdot120^\circ}$, so the equation says $90+30r\equiv120s\pmod{360}$, that is $r\equiv4s-3\pmod{12}$. For $s\equiv1,2,0\pmod3$ this is $r\equiv1,5,9\pmod{12}$. Up to $100$ there are $9$ values of $r\equiv1$ and $8$ each of $r\equiv5$ and $r\equiv9$, and there are $34$, $33$, $33$ values of $s$ in the three classes. The count is $34\cdot9+33\cdot8+33\cdot8=834$.`
    },
    "ch-pumac10": {
      kind: "practice", slug: "2010-pumac-division-a-algebra-7",
      hints: [String.raw`How is $2\sin\frac{k\pi}{90}$ related to the $90$th roots of unity?`, String.raw`How are the sines for $k$ and $90-k$ related?`],
      answer: "192", prompt: "Enter the integer answer.",
      solution: String.raw`Let $\zeta=e^{2\pi i/90}$. For the roots of unity (A2.20.4), $\prod_{k=1}^{89}\left|1-\zeta^k\right|=90$, and $\left|1-\zeta^k\right|=2\sin\frac{k\pi}{90}$ (the chord subtending the angle $\frac{2k\pi}{90}$ at the center), so $\prod_{k=1}^{89}\sin\frac{k\pi}{90}=\frac{90}{2^{89}}$. Since $\sin\frac{(90-k)\pi}{90}=\sin\frac{k\pi}{90}$ and $\sin\frac\pi2=1$, this product is $P^2$ with $P=\prod_{k=1}^{44}\sin2k^\circ>0$. So
$$P=\frac{\sqrt{90}}{2^{89/2}}=\frac{3\sqrt{10}}{2^{44}\sqrt2}=\frac{3\sqrt5}{2^{44}}=\frac{192\sqrt5}{2^{50}},$$
and multiplying by $\sin90^\circ=1$ changes nothing: $p=192$.`
    },
    "ch-chmmc12": {
      kind: "practice", slug: "2012-chmmc-fall-individual-6",
      hints: [String.raw`If the points are the $n$th roots of unity, what is the product of the distances from one point to all the others?`, String.raw`Multiplying over all the points counts each pair twice. When is the result rational?`],
      answer: "1027", prompt: "Enter the integer answer.",
      solution: String.raw`Rotations do not change distances, so place the points at the $n$th roots of unity. From $1$ the distances multiply to $\prod_{k=1}^{n-1}\left|1-\zeta^k\right|=n$ (A2.20.4), and by symmetry the same holds from every point. Multiplying over all $n$ points counts each pair twice, so the requested product is $\sqrt{n^n}=n^{n/2}$. For even $n$ this is an integer. For odd $n$ it is $n^{(n-1)/2}\sqrt n$, rational exactly when $n$ is a perfect square. From $2$ to $2013$ there are $1006$ even numbers and $21$ odd squares, $3^2,5^2,\dots,43^2$, so the answer is $1027$. (The contest's published answer, $21$, left out the even $n$.)`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme74", "r-amc09", "r-amc23b", "r-amc19a", "r-amc20a", "r-amc25a", "r-amc21b", "r-ahsme80", "r-amc09a21", "r-mmaths23", "r-amc23a", "r-aime85", "rp-equi"] },
  challenge: { title: "Challenge Problems", items: ["ch-chmmc12", "ch-amc19a21", "ch-amc08", "ch-pumac10", "ch-aime96", "ch-aime22"] }
};
