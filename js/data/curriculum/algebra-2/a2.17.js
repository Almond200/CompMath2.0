// New curriculum, Algebra II, Chapter A2.17: Trigonometric Identities II (algebra-2/A2.17).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.17.md (batch plan:
// curriculum/batches/B11-trigonometry-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_17.py; the figures by figures/a2_17.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.17"] = {
  title: "Trigonometric Identities II",
  opening: {
    body: String.raw`Take a $3$–$4$–$5$ right triangle $ACB$, with the right angle at $C$, and let $\alpha$ be its angle at $A$, so $\sin\alpha=\frac35$ and $\cos\alpha=\frac45$. Reflect it in the leg $AC$. The two copies form an isosceles triangle $ABB'$ with sides $5$, $5$ and $6$ and angle $2\alpha$ at $A$ ({{ref:fig:open}}). What is $\sin2\alpha$?

{{fig:open}}

Drop the altitude $B'F$ to $AB$. Twice the area of $ABB'$ is $BB'\cdot AC=6\cdot4=24$, and it is also $AB\cdot B'F=5\cdot B'F$, so $B'F=\frac{24}5$, and in the right triangle $AFB'$,
$$\sin2\alpha=\frac{B'F}{AB'}=\frac{24}{25}.$$
The answer is $2\sin\alpha\cos\alpha=2\cdot\frac35\cdot\frac45$. That is no accident: it is the sine addition formula (A2.16.4) with $\beta=\alpha$.

{{item:open-dbl}}

Chapter A2.16 proved the formulas for $\sin(\alpha\pm\beta)$, $\cos(\alpha\pm\beta)$ and $\tan(\alpha\pm\beta)$. This chapter derives everything else from them. Sections A2.17.1–A2.17.3 take equal angles: the double-, half- and triple-angle formulas, with the sign of a half angle chosen by its quadrant and $\cos20^\circ$ as the root of a cubic. Section A2.17.4 uses them to lower powers, and Section A2.17.5 turns products into sums and sums into products. Section A2.17.6 writes any $a\sin x+b\cos x$ as a single shifted sine, which gives its range. Section A2.17.7 collapses long sums and products: an equally spaced sum after multiplying by $2\sin\frac d2$, a product of cosines by repeated doubling.

### What you need

- The functions of any angle, the reduction formulas and the sum and difference formulas (A2.16).
- The values at the special angles, including $18^\circ$ and $36^\circ$ (A2.15).
- Quadratics on an interval (A2.6), Vieta's formulas and the rational root theorem for cubics (A1.5, A2.13).
- Telescoping and induction (A2.9.2, A2.10.1, A2.14.6); Cauchy–Schwarz (A2.12), once, in Section A2.17.6.`
  },
  sections: {
    "A2.17.1": {
      body: String.raw`Put $\beta=\alpha$ in the sum formulas (A2.16.4–A2.16.6).

:::theorem thm-dbl | Double-angle formulas | the double-angle formulas
For every angle $\theta$,
$$\begin{gathered}\sin2\theta=2\sin\theta\cos\theta,\\\cos2\theta=\cos^2\theta-\sin^2\theta\\=2\cos^2\theta-1=1-2\sin^2\theta,\end{gathered}$$
and
$$\tan2\theta=\frac{2\tan\theta}{1-\tan^2\theta}$$
whenever $\tan\theta$ and $\tan2\theta$ are both defined.
:::

__Proof.__ With $\beta=\alpha=\theta$, the sine formula gives $\sin2\theta=\sin\theta\cos\theta+\cos\theta\sin\theta$ and the cosine formula gives $\cos2\theta=\cos^2\theta-\sin^2\theta$. Replacing $\sin^2\theta$ by $1-\cos^2\theta$, or $\cos^2\theta$ by $1-\sin^2\theta$ (A2.16.3), gives the other two forms. The tangent formula (A2.16.6) with $\beta=\alpha$ needs $\tan\theta$ to be defined and $1-\tan^2\theta\ne0$; the second condition says $\theta\ne45^\circ+90^\circ k$, which is exactly the condition that $\tan2\theta$ is defined. $\square$

The three forms of $\cos2\theta$ are used according to what is known: $\cos\theta$ alone, $\sin\theta$ alone, or both. Read backwards, the formulas compress: $2\sin\theta\cos\theta$ is $\sin2\theta$; $1+\cos2\theta=2\cos^2\theta$ and $1-\cos2\theta=2\sin^2\theta$ remove a square (A2.17.4); and squaring a sum or difference gives
$$(\sin\theta\pm\cos\theta)^2=1\pm\sin2\theta.$$
So $\sin2\theta$ and $\sin\theta+\cos\theta$ determine each other up to a sign, and the sign comes from the quadrant. The same caution applies to $\cos2\theta=\pm\sqrt{1-\sin^22\theta}$: the sign is that of $\cos2\theta$, read from where $2\theta$ lies.

{{item:c-dbl}}

{{item:ex-amc24}}

{{item:ex-arml11}}

{{item:ex-col04}}

### Practice

{{item:p-ahsme76}}

{{item:p-col16}}

{{item:p-mmaths15}}

{{item:p-amc19}}

{{item:p-arml09}}`
    },
    "A2.17.2": {
      body: String.raw`Read the forms of $\cos2\theta$ with $\theta$ replaced by $\frac\theta2$: $\cos\theta=1-2\sin^2\frac\theta2=2\cos^2\frac\theta2-1$. Solving for the squares gives the half-angle formulas.

:::theorem thm-half | Half-angle formulas | the half-angle formulas
For every angle $\theta$,
$$\sin^2\frac\theta2=\frac{1-\cos\theta}2,\qquad\cos^2\frac\theta2=\frac{1+\cos\theta}2.$$
So $\sin\frac\theta2=\pm\sqrt{\frac{1-\cos\theta}2}$ and $\cos\frac\theta2=\pm\sqrt{\frac{1+\cos\theta}2}$, where each sign is the sign of the function at $\frac\theta2$. Moreover
$$\tan\frac\theta2=\frac{\sin\theta}{1+\cos\theta}=\frac{1-\cos\theta}{\sin\theta},$$
the first form whenever $\cos\theta\ne-1$, the second whenever $\sin\theta\ne0$.
:::

__Proof.__ The squares are {{ref:thm-dbl}} at the angle $\frac\theta2$. For the tangent, write $s=\sin\frac\theta2$ and $c=\cos\frac\theta2$. Then $\sin\theta=2sc$, $1+\cos\theta=2c^2$ and $1-\cos\theta=2s^2$, so
$$\frac{\sin\theta}{1+\cos\theta}=\frac{2sc}{2c^2}=\frac sc,\qquad\frac{1-\cos\theta}{\sin\theta}=\frac{2s^2}{2sc}=\frac sc.$$
The first quotient needs $c\ne0$, that is, $\cos\theta\ne-1$; the second needs $sc\ne0$, that is, $\sin\theta\ne0$. $\square$

The square roots carry a sign to be chosen; the tangent formulas do not, because $\sin\theta$ and $1\pm\cos\theta$ carry it already. For an acute $\theta$ the first tangent formula is the halving construction (A2.15.2), and {{ref:fig:half}} shows it for any $\theta$: the inscribed angle $PAO$ is half the central angle $POH$, and the right triangle $AHP$ has legs $1+\cos\theta$ and $\sin\theta$.

{{fig:half}}

The formulas produce nested radicals, which sometimes simplify:
$$\begin{gathered}\cos15^\circ=\sqrt{\frac{1+\frac{\sqrt3}2}2}=\frac{\sqrt{2+\sqrt3}}2=\frac{\sqrt6+\sqrt2}4,\\\cos22.5^\circ=\frac{\sqrt{2+\sqrt2}}2.\end{gathered}$$
The first agrees with Section A2.16.5, since $\left(\sqrt6+\sqrt2\right)^2=8+4\sqrt3=4\left(2+\sqrt3\right)$; the second does not simplify.

__Everything from the tangent of the half angle.__ If $t=\tan\frac\theta2$ is defined, then
$$\begin{gathered}\sin\theta=\frac{2t}{1+t^2},\qquad\cos\theta=\frac{1-t^2}{1+t^2},\\\tan\theta=\frac{2t}{1-t^2}.\end{gathered}$$
Indeed $\sin\theta=2sc=\frac{2sc}{c^2+s^2}$ and $\cos\theta=\frac{c^2-s^2}{c^2+s^2}$; divide the numerator and the denominator by $c^2$. All three are rational in $t$, which is why the substitution $t=\tan\frac\theta2$ turns a trigonometric equation into an algebraic one. Chapter A3.8 uses it as a strategy; here it is a computation.

{{item:c-half}}

{{item:c-halfsign}}

{{item:ex-sign}}

{{item:ex-ahsme89}}

{{item:ex-amc14}}

### Practice

{{item:pp-t}}

{{item:p-pumac12}}

{{item:p-ahsme73}}

{{item:p-lehigh09}}`
    },
    "A2.17.3": {
      body: String.raw`Write $3\theta=2\theta+\theta$ and use the sum formulas with {{ref:thm-dbl}}.

:::theorem thm-tri | Triple-angle formulas | the triple-angle formulas
For every angle $\theta$,
$$\begin{gathered}\sin3\theta=3\sin\theta-4\sin^3\theta,\\\cos3\theta=4\cos^3\theta-3\cos\theta,\end{gathered}$$
and, writing $t=\tan\theta$,
$$\tan3\theta=\frac{3t-t^3}{1-3t^2}$$
whenever $\tan\theta$ and $\tan3\theta$ are both defined.
:::

__Proof.__ Write $s=\sin\theta$ and $c=\cos\theta$. Then
$$\begin{aligned}\sin3\theta&=\sin2\theta\cos\theta+\cos2\theta\sin\theta\\&=2sc^2+\left(1-2s^2\right)s\\&=2s\left(1-s^2\right)+s-2s^3=3s-4s^3,\\\cos3\theta&=\cos2\theta\cos\theta-\sin2\theta\sin\theta\\&=\left(2c^2-1\right)c-2s^2c\\&=2c^3-c-2\left(1-c^2\right)c=4c^3-3c.\end{aligned}$$
For the tangent, $\tan(2\theta+\theta)=\dfrac{\frac{2t}{1-t^2}+t}{1-\frac{2t}{1-t^2}\cdot t}$; multiplying above and below by $1-t^2$ gives $\dfrac{3t-t^3}{1-3t^2}$. (If $t^2=1$, then $\tan2\theta$ is undefined and this route fails; but then $\theta=45^\circ+90^\circ k$, and directly $\tan3\theta=-t$, which is also the value of the formula, since $t^3=t$.) $\square$

__Triple angles and cubics.__ The cosine formula says that $x=\cos\theta$ is a root of the cubic $4x^3-3x=\cos3\theta$. So are $\cos\left(\theta+120^\circ\right)$ and $\cos\left(\theta+240^\circ\right)$, because the three angles have triples that differ by multiples of $360^\circ$. When these three cosines are distinct they are all the roots, and Vieta's formulas apply to them. For $\theta=20^\circ$, $\cos60^\circ=\frac12$ gives
$$\begin{gathered}8x^3-6x-1=0,\\\text{with roots}\quad\cos20^\circ,\ \cos140^\circ,\ \cos260^\circ.\end{gathered}$$
By the rational root theorem (A2.13) the only possible rational roots are $\pm1,\pm\frac12,\pm\frac14,\pm\frac18$, and none is a root, so $\cos20^\circ$ is irrational. Unlike $15^\circ$ or $18^\circ$, the angle $20^\circ$ is not reached from the special angles by halving and adding: the cubic is how it is handled.

The same idea finds $\cos36^\circ$ again. Since $3\cdot36^\circ=180^\circ-2\cdot36^\circ$, the number $c=\cos36^\circ$ satisfies $4c^3-3c=-\left(2c^2-1\right)$, that is,
$$4c^3+2c^2-3c-1=(c+1)\left(4c^2-2c-1\right)=0,$$
and $c>0$ gives $c=\frac{1+\sqrt5}4$, as in Section A2.15.2.

{{item:c-tri}}

{{item:ex-cubic}}

{{item:ex-amc16}}

{{item:ex-arml17}}

### Practice

{{item:p-utah17}}

{{item:p-aime95}}

{{item:p-duke17}}

{{item:pp-18}}`
    },
    "A2.17.4": {
      body: String.raw`Solved for the powers, the double- and triple-angle formulas replace a power by a function of a multiple angle.

:::theorem thm-pow | Power-reduction formulas | the power-reduction formulas
For every angle $\theta$,
$$\begin{gathered}\cos^2\theta=\frac{1+\cos2\theta}2,\qquad\sin^2\theta=\frac{1-\cos2\theta}2,\\\sin\theta\cos\theta=\frac12\sin2\theta,\end{gathered}$$
$$\begin{gathered}\cos^3\theta=\frac{3\cos\theta+\cos3\theta}4,\\\sin^3\theta=\frac{3\sin\theta-\sin3\theta}4.\end{gathered}$$
:::

__Proof.__ The first three are {{ref:thm-dbl}} solved for $\cos^2\theta$, $\sin^2\theta$ and $\sin\theta\cos\theta$; the last two are {{ref:thm-tri}} solved for $\cos^3\theta$ and $\sin^3\theta$. $\square$

Higher powers come by repeating the step. For example,
$$\begin{aligned}\sin^4\theta&=\left(\frac{1-\cos2\theta}2\right)^2=\frac{1-2\cos2\theta+\cos^22\theta}4\\&=\frac{3-4\cos2\theta+\cos4\theta}8.\end{aligned}$$
Symmetric combinations reduce through $\sin\theta\cos\theta=\frac12\sin2\theta$. With $a=\sin^2\theta$ and $b=\cos^2\theta$, $a+b=1$, so
$$\begin{aligned}\sin^4\theta+\cos^4\theta&=1-2ab=1-\tfrac12\sin^22\theta=\tfrac{3+\cos4\theta}4,\\\sin^6\theta+\cos^6\theta&=1-3ab=1-\tfrac34\sin^22\theta=\tfrac{5+3\cos4\theta}8.\end{aligned}$$
In the reduced form the range and the period can be read off, and sums over many angles become sums of single cosines (A2.17.7).

{{item:c-pow}}

{{item:ex-sixth}}

{{item:ex-col16}}

### Practice

{{item:p-umd16}}

{{item:p-bmt21}}

{{item:pp-cube}}

{{item:pp-low}}`
    },
    "A2.17.5": {
      body: String.raw`Adding and subtracting the sum and difference formulas (A2.16.4–A2.16.5) isolates their products.

:::theorem thm-ps | Product-to-sum formulas | the product-to-sum formulas
For all angles $\alpha$ and $\beta$,
$$\begin{aligned}\sin\alpha\cos\beta&=\tfrac12\left[\sin(\alpha+\beta)+\sin(\alpha-\beta)\right],\\\cos\alpha\cos\beta&=\tfrac12\left[\cos(\alpha-\beta)+\cos(\alpha+\beta)\right],\\\sin\alpha\sin\beta&=\tfrac12\left[\cos(\alpha-\beta)-\cos(\alpha+\beta)\right].\end{aligned}$$
:::

__Proof.__ Adding $\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$ and $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$ gives the first line. Adding and subtracting $\cos(\alpha\mp\beta)=\cos\alpha\cos\beta\pm\sin\alpha\sin\beta$ gives the other two. $\square$

Now put $\alpha=\frac{A+B}2$ and $\beta=\frac{A-B}2$, so that $\alpha+\beta=A$ and $\alpha-\beta=B$, and multiply by $2$.

:::theorem thm-sp | Sum-to-product formulas | the sum-to-product formulas
For all angles $A$ and $B$,
$$\begin{aligned}\sin A+\sin B&=2\sin\tfrac{A+B}2\cos\tfrac{A-B}2,\\\sin A-\sin B&=2\cos\tfrac{A+B}2\sin\tfrac{A-B}2,\\\cos A+\cos B&=2\cos\tfrac{A+B}2\cos\tfrac{A-B}2,\\\cos A-\cos B&=-2\sin\tfrac{A+B}2\sin\tfrac{A-B}2.\end{aligned}$$
:::

__Proof.__ The first, third and fourth lines are {{ref:thm-ps}} with the substitution above. The second is the first applied to $\sin A+\sin(-B)$. $\square$

The two directions do different jobs. A sum turned into a product can be factored, so its zeros and its sign can be read off, and two terms placed symmetrically about a middle angle combine into one factor at that angle. A product turned into a sum can be added up term by term, which is how the sums of Section A2.17.7 telescope. In a long expression, pair the terms whose angles have a convenient half-sum.

{{item:c-ps}}

{{item:ex-ahsme84}}

{{item:ex-umd12}}

{{item:ex-three}}

### Practice

{{item:p-pumac23}}

{{item:p-umd06}}

{{item:p-chmmc10}}`
    },
    "A2.17.6": {
      body: String.raw`Section A2.16.7 combined $a\sin x+b\cos x$ when $a$ and $b$ were proportional to the sine and cosine of a special angle. The same works for any coefficients. If $(a,b)\ne(0,0)$ and $R=\sqrt{a^2+b^2}$, the point $\left(\frac aR,\frac bR\right)$ lies on the unit circle, so it is $(\cos\varphi,\sin\varphi)$ for some angle $\varphi$ ({{ref:fig:aux}}).

{{fig:aux}}

:::theorem thm-aux | The auxiliary angle | auxiliary angle
Let $(a,b)\ne(0,0)$, let $R=\sqrt{a^2+b^2}$, and let $\varphi$ be an angle with $\cos\varphi=\frac aR$ and $\sin\varphi=\frac bR$. Then for every $x$,
$$a\sin x+b\cos x=R\sin(x+\varphi).$$
Consequently $-R\le a\sin x+b\cos x\le R$. The value $R$ is attained exactly when $x+\varphi=90^\circ+360^\circ k$, and $-R$ exactly when $x+\varphi=-90^\circ+360^\circ k$.
:::

__Proof.__ $R\sin(x+\varphi)=R\sin x\cos\varphi+R\cos x\sin\varphi=a\sin x+b\cos x$ by the addition formula (A2.16.4). The sine takes the value $1$ exactly at $90^\circ+360^\circ k$ and $-1$ exactly at $-90^\circ+360^\circ k$. $\square$

The angle $\varphi$ is often not a special angle, and it is rarely needed: the bound $R$ and the fact that it is attained are what most problems use. The bound alone also follows from Cauchy–Schwarz (A2.12): $(a\sin x+b\cos x)^2\le\left(a^2+b^2\right)\left(\sin^2x+\cos^2x\right)=R^2$, with equality when $(\sin x,\cos x)$ is a multiple of $(a,b)$.

__Sinusoids.__ If $A\ne0$ and $\omega\ne0$, then as $x$ runs over all real numbers so does $\omega x+\varphi$, so $A\sin(\omega x+\varphi)+C$ takes exactly the values in $\left[C-|A|,\,C+|A|\right]$ and has period $\frac{2\pi}{|\omega|}$ (A2.5). Chapter A2.18 draws these graphs. On a restricted domain, find the interval that $\omega x+\varphi$ runs over and read the range of the sine on it, as for a quadratic on an interval (A2.6): the extreme values $\pm1$ may lie outside it.

__Quadratic forms.__ By {{ref:thm-pow}}, $p\sin^2x+q\sin x\cos x+r\cos^2x$ is
$$\frac{p+r}2+\frac q2\sin2x+\frac{r-p}2\cos2x,$$
a constant plus a combination of $\sin2x$ and $\cos2x$, so its extreme values are $\frac{p+r}2\pm\frac12\sqrt{q^2+(r-p)^2}$.

{{item:c-aux}}

{{item:ex-gen}}

{{item:ex-col10}}

{{item:ex-dom}}

### Practice

{{item:p-col03}}

{{item:pp-quad}}

{{item:p-arml10}}

{{item:pp-k}}`
    },
    "A2.17.7": {
      body: String.raw`Two devices collapse long trigonometric sums and products.

__Equally spaced angles.__ In $S=\sin a+\sin(a+d)+\dots+\sin(a+(n-1)d)$ the angles step by $d$. Multiply each term by $2\sin\frac d2$ and use {{ref:thm-ps}}:
$$\begin{aligned}&2\sin(a+kd)\sin\tfrac d2\\&\quad=\cos\left(a+\left(k-\tfrac12\right)d\right)-\cos\left(a+\left(k+\tfrac12\right)d\right).\end{aligned}$$
The second term for $k$ cancels the first term for $k+1$, since both are $\cos\left(a+\left(k+\frac12\right)d\right)$; so every middle term cancels, and the sum telescopes (A2.10.1) to the first term for $k=0$ minus the second for $k=n-1$, $\cos\left(a-\frac d2\right)-\cos\left(a+\left(n-\frac12\right)d\right)$, which the {{ref:thm-sp}} turn back into a product.

:::theorem thm-ap | Sums of equally spaced sines and cosines | equally spaced sines and cosines
If $\sin\frac d2\ne0$, then
$$\begin{aligned}\sum_{k=0}^{n-1}\sin(a+kd)&=\frac{\sin\frac{nd}2}{\sin\frac d2}\,\sin\left(a+\tfrac{(n-1)d}2\right),\\\sum_{k=0}^{n-1}\cos(a+kd)&=\frac{\sin\frac{nd}2}{\sin\frac d2}\,\cos\left(a+\tfrac{(n-1)d}2\right).\end{aligned}$$
:::

__Proof.__ The sine sum is the computation above: by {{ref:thm-sp}}, $\cos\left(a-\frac d2\right)-\cos\left(a+\left(n-\frac12\right)d\right)=2\sin\left(a+\frac{(n-1)d}2\right)\sin\frac{nd}2$; divide by $2\sin\frac d2$. For the cosine sum, $2\cos(a+kd)\sin\frac d2=\sin\left(a+\left(k+\frac12\right)d\right)-\sin\left(a+\left(k-\frac12\right)d\right)$ telescopes to
$$\begin{aligned}&\sin\left(a+\left(n-\tfrac12\right)d\right)-\sin\left(a-\tfrac d2\right)\\&\quad=2\cos\left(a+\tfrac{(n-1)d}2\right)\sin\tfrac{nd}2.\ \square\end{aligned}$$

In words: the sum is the sine (or cosine) of the average of the first and last angles, times a factor that depends only on the number of terms and the step. When $nd$ is a multiple of $360^\circ$ but $d$ is not, the factor is $0$: equally spaced angles around a full circle have sines and cosines summing to $0$.

__Doubling.__ A product of cosines whose angles double collapses after one multiplication.

:::theorem thm-dbp | Products of cosines by doubling | products of cosines by doubling
If $\sin x\ne0$, then for every $n\ge1$
$$\cos x\cos2x\cos4x\cdots\cos2^{n-1}x=\frac{\sin2^nx}{2^n\sin x}.$$
:::

__Proof.__ Multiply the product by $2^n\sin x$. Then $2\sin x\cos x=\sin2x$, then $2\sin2x\cos2x=\sin4x$, and after $n$ steps (an induction, A2.9) the result is $\sin2^nx$. $\square$

__Cotangent differences.__ Three identities make sums of tangents, cosecants and reciprocals of products telescope:
$$\begin{gathered}\cot x-\cot2x=\csc2x,\\\cot x-2\cot2x=\tan x,\\\frac1{\sin a\sin b}=\frac{\cot a-\cot b}{\sin(b-a)},\end{gathered}$$
wherever both sides are defined. For the first two, $2\cot2x=\frac{\cos^2x-\sin^2x}{\sin x\cos x}=\cot x-\tan x$ and $\cot x-\cot2x=\frac{2\cos^2x-\cos2x}{\sin2x}=\frac1{\sin2x}$. For the third, $\cot a-\cot b=\frac{\cos a\sin b-\sin a\cos b}{\sin a\sin b}=\frac{\sin(b-a)}{\sin a\sin b}$.

{{item:c-tel}}

{{item:ex-aime99}}

{{item:ex-col09}}

{{item:ex-aime08}}

### Practice

{{item:p-umd25}}

{{item:p-mmaths21}}

{{item:p-aime97}}

{{item:pp-tel}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Every identity of this chapter came from the sum formulas (A2.16): equal angles gave the double-, half- and triple-angle formulas; solving them for powers gave power reduction; adding and subtracting gave products and sums; reading $a\sin x+b\cos x$ as a point gave the auxiliary angle; and multiplying by the right factor made sums and products telescope.

### Signals to look for

- $\sin2x$ or $\cos2x$ beside $\sin x$ and $\cos x$: a double-angle formula, with the form of $\cos2x$ that matches the rest.
- $1\pm\cos x$, or the root of $\frac{1\pm\cos x}2$: the half-angle forms.
- $\cos3x$, or a cubic such as $4c^3-3c$: the triple-angle formula, which makes $\cos20^\circ$, $\cos40^\circ$, $\cos80^\circ$ roots of one cubic.
- Squares or fourth powers of sines and cosines: power reduction.
- A sum of two sines or cosines: sum-to-product; a product of two: product-to-sum.
- $a\sin x+b\cos x$ with any coefficients, its range or its extremes: the auxiliary angle, with $R=\sqrt{a^2+b^2}$.
- $\sum\sin(a+kd)$ or $\sum\cos(a+kd)$: multiply by $2\sin\frac d2$ and telescope.
- $\cos x\cos2x\cos4x\cdots$: multiply by $\sin x$ and double, step by step.
- A rational expression in $\sin x$ and $\cos x$: the substitution $t=\tan\frac x2$.

### Where this goes next

Chapter A2.18 draws the graphs of the sinusoids $A\sin(\omega x+\varphi)+C$ and of the tangent, and Chapter A2.19 solves trigonometric equations completely, with the inverse functions. Chapter A2.20 recovers the multiple-angle formulas from de Moivre's formula and sums $\cos k\theta$ with roots of unity. Chapters A3.7 and A3.8 return to harder telescoping and to identities that are hidden in an algebraic problem, including the substitution $t=\tan\frac\theta2$ as a strategy and products such as $\prod\sin\frac{k\pi}n$. Chapter G2.7 uses the half-angle formulas in triangles.

### Reference cards

- [[double-angle]] The sine, cosine and tangent of $2\theta$.
- [[half-angle]] The half-angle formulas, with the sign chosen by the quadrant.
- [[triple-angle]] The triple-angle formulas, as polynomials in one function.
- [[trig-power-reduction]] Lowering a power of a sine or cosine to cosines of multiple angles.
- [[product-sum]] Products of sines and cosines as sums, and sums as products.
- [[sin-cos-ap-sum]] Sums of equally spaced sines and cosines.
- [[trig-telescoping-product]] Products of cosines of doubling angles.`
  },
  items: {
    "open-dbl": {
      kind: "checkpoint",
      q: String.raw`In the triangle above, find $\cos2\alpha$.`,
      answer: "7/25",
      solution: String.raw`In the right triangle $AFB'$, $AF=\sqrt{5^2-\left(\frac{24}5\right)^2}=\sqrt{\frac{49}{25}}=\frac75$, so $\cos2\alpha=\frac{AF}{AB'}=\frac7{25}$. The angle $2\alpha$ is an angle of a $7$–$24$–$25$ right triangle. In the next section this is $\cos^2\alpha-\sin^2\alpha=\frac{16}{25}-\frac9{25}$.`
    },
    "c-dbl": {
      kind: "checkpoint",
      q: String.raw`If $\cos\theta=-\frac13$ and $\theta$ is in Quadrant II, find $\sin2\theta$.`,
      answer: "-4sqrt(2)/9",
      solution: String.raw`In Quadrant II the sine is positive, so $\sin\theta=\sqrt{1-\frac19}=\frac{2\sqrt2}3$, and $\sin2\theta=2\cdot\frac{2\sqrt2}3\cdot\left(-\frac13\right)=-\frac{4\sqrt2}9$.`
    },
    "ex-amc24": {
      kind: "example", slug: "2024-amc-12a-10",
      title: "The doubled angle of a $3$–$4$–$5$ triangle",
      solution: String.raw`The smallest angle of a triangle is opposite its shortest side, so $\sin\alpha=\frac35$ and $\cos\alpha=\frac45$. By {{ref:thm-dbl}},
$$\begin{gathered}\sin2\alpha=2\cdot\frac35\cdot\frac45=\frac{24}{25},\\\cos2\alpha=\frac{16}{25}-\frac9{25}=\frac7{25}.\end{gathered}$$
Both are positive, so $2\alpha$ is acute, and it is the angle of the $7$–$24$–$25$ triangle opposite the side $24$. The smallest angle $\beta$ of that triangle is opposite $7$, and the two acute angles of a right triangle add to $\frac\pi2$, so $\beta=\frac\pi2-2\alpha$: choice (C). This is the opening's triangle, with the other acute angle named.`
    },
    "ex-arml11": {
      kind: "example", slug: "2011-arml-local-individual-5",
      title: "A sign from the size of the angle",
      solution: String.raw`Squaring, $1+\sin2x=\frac{25}{16}$, so $\sin2x=\frac9{16}$. Then $\cos2x=\pm\sqrt{1-\frac{81}{256}}=\pm\frac{\sqrt{175}}{16}=\pm\frac{5\sqrt7}{16}$, and the sign is that of $\cos2x$. Since $0<2x<\frac\pi2$, it is positive:
$$\cos2x=\frac{5\sqrt7}{16}.$$
The same answer, with the sign visible in another place: $\cos2x=(\cos x-\sin x)(\cos x+\sin x)$ and $(\cos x-\sin x)^2=1-\sin2x=\frac7{16}$. For $0<x<\frac\pi4$, $\cos x>\sin x$, so $\cos x-\sin x=\frac{\sqrt7}4$ and $\cos2x=\frac{\sqrt7}4\cdot\frac54$.`
    },
    "ex-col04": {
      kind: "example", slug: "2004-columbus-state-tournament-47",
      title: "Rewriting an equation in the double angle",
      solution: String.raw`Let $c=\cos x$ satisfy $3c^2=c+1$. Then
$$\cos2x=2c^2-1=\frac{2(c+1)}3-1=\frac{2c-1}3.$$
Write $y=\cos2x$, so $c=\frac{3y+1}2$. Substituting into $3c^2-c-1=0$ and multiplying by $4$,
$$\begin{gathered}3(3y+1)^2-2(3y+1)-4=27y^2+12y-3=0,\\\text{that is,}\quad9y^2+4y-1=0.\end{gathered}$$
The two roots $c$ of the first equation are distinct, so they give two distinct values of $y$, and these are the two roots of $9y^2+4y-1$. A quadratic $ay^2+by-1$ that vanishes at both is a multiple of $9y^2+4y-1$ with the same constant term, so it is $9y^2+4y-1$ itself. Hence $a+b=13$: choice (D).`
    },
    "p-col16": {
      kind: "practice", slug: "2016-columbus-state-tournament-41",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-dbl}}, $1\mp\sin2\theta=(\sin\theta\mp\cos\theta)^2$, so the expression is $|\sin\theta-\cos\theta|-|\sin\theta+\cos\theta|$. For $\frac{5\pi}4\le\theta\le\frac{3\pi}2$ the angle is in Quadrant III or on its edge, and $\sin\theta\le\cos\theta\le0$ (they are equal at $\frac{5\pi}4$; after it the sine keeps falling to $-1$ and the cosine rises to $0$). So $|\sin\theta-\cos\theta|=\cos\theta-\sin\theta$ and $|\sin\theta+\cos\theta|=-\sin\theta-\cos\theta$, and the difference is
$$(\cos\theta-\sin\theta)+(\sin\theta+\cos\theta)=2\cos\theta.$$
Choice (C).`
    },
    "p-ahsme76": {
      kind: "practice", slug: "1976-ahsme-17",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(\sin\theta+\cos\theta)^2=1+\sin2\theta=1+a$, and for an acute $\theta$ the sum $\sin\theta+\cos\theta$ is positive. So it equals $\sqrt{a+1}$: choice (A).`
    },
    "p-mmaths15": {
      kind: "practice", slug: "2015-mmaths-individual-9",
      answer: "-17/8", prompt: "Enter the minimum.",
      solution: String.raw`With $c=\cos x$, $f=2c^2-1+3c$, and $c$ takes every value in $[-1,1]$. This quadratic in $c$ has its vertex at $c=-\frac34$, inside the interval (A2.6), so the minimum is
$$2\cdot\frac9{16}-\frac94-1=\frac{9-18-8}8=-\frac{17}8.$$`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-12b-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The hypotenuse is $AC=\sqrt2$, and triangle $ABC$ has perimeter $2+\sqrt2$, so in triangle $ACD$, $CD+AD=2$. Also $AD^2-CD^2=AC^2=2$, so $AD-CD=\frac22=1$, and $AD=\frac32$, $CD=\frac12$. Let $\delta=\angle CAD$: $\sin\delta=\frac{CD}{AD}=\frac13$. Then $\angle BAD=45^\circ+\delta$ and
$$\begin{aligned}\sin\left(2\angle BAD\right)&=\sin\left(90^\circ+2\delta\right)=\cos2\delta\\&=1-2\sin^2\delta=1-\frac29=\frac79.\end{aligned}$$
Choice (D).`
    },
    "p-arml09": {
      kind: "practice", slug: "2009-arml-local-individual-10",
      hints: [String.raw`What single equation does the arithmetic-sequence condition give, and how is $\sin4\theta$ related to the angle $2\theta$?`],
      answer: "-1/8", prompt: "Enter the exact value.",
      solution: String.raw`The condition is $\sin\theta+\sin4\theta=2\sin2\theta$. Since $\sin4\theta=2\sin2\theta\cos2\theta$, this says
$$\begin{aligned}\sin\theta&=2\sin2\theta\,(1-\cos2\theta)\\&=2\cdot2\sin\theta\cos\theta\cdot2\sin^2\theta.\end{aligned}$$
Divide by $\sin\theta>0$: $1=8\cos\theta\sin^2\theta=8\left(\cos\theta-\cos^3\theta\right)$. So $\cos^3\theta-\cos\theta=-\frac18$. (The equation $c-c^3=\frac18$ has two roots in $(0,1)$. At the larger, $\theta\approx21.5^\circ$, the three sines are about $0.367$, $0.682$, $0.998$, increasing as required; at the smaller, $\theta\approx82.7^\circ$, they decrease. The asked value is the same.)`
    },
    "c-half": {
      kind: "checkpoint",
      q: String.raw`Find $\cos112.5^\circ$.`,
      answer: "-sqrt(2-sqrt(2))/2",
      solution: String.raw`$112.5^\circ=\frac12\cdot225^\circ$ is in Quadrant II, so its cosine is negative, and by {{ref:thm-half}}
$$\begin{aligned}\cos112.5^\circ&=-\sqrt{\frac{1+\cos225^\circ}2}\\&=-\sqrt{\frac{1-\frac{\sqrt2}2}2}=-\frac{\sqrt{2-\sqrt2}}2.\end{aligned}$$`
    },
    "c-halfsign": {
      kind: "checkpoint",
      q: String.raw`If $\cos\theta=\frac12$, what is $\cos\frac\theta2$?`,
      choices: [String.raw`$\frac{\sqrt3}2$`, String.raw`$-\frac{\sqrt3}2$`, String.raw`Either $\frac{\sqrt3}2$ or $-\frac{\sqrt3}2$; the data do not decide`, String.raw`$\frac12$`],
      answer: "C",
      solution: String.raw`By {{ref:thm-half}}, $\cos^2\frac\theta2=\dfrac{1+\frac12}2=\frac34$, so $\cos\frac\theta2=\pm\frac{\sqrt3}2$, and the sign is the sign of the cosine at $\frac\theta2$, which $\cos\theta$ alone does not fix. Both happen: $\theta=60^\circ$ gives $\cos30^\circ=\frac{\sqrt3}2$, and the coterminal angle $\theta=420^\circ$ gives $\cos210^\circ=-\frac{\sqrt3}2$. Choice (A) is the tempting one: it drops the $\pm$ in the half-angle formula, as if $\theta$ were known to be $60^\circ$. But $\cos\theta$ determines $\theta$ only up to a multiple of $360^\circ$ (and a sign), and halving turns a full turn into a half-turn, which changes the sign. Choice (D) assumes that halving the angle leaves its cosine unchanged.`
    },
    "ex-sign": {
      kind: "example",
      problem: String.raw`Given $\cos\theta=-\frac7{25}$ and $180^\circ<\theta<270^\circ$, find $\sin\frac\theta2$, $\cos\frac\theta2$ and $\tan\frac\theta2$.`,
      title: "Choosing the signs",
      solution: String.raw`First locate the half angle: $90^\circ<\frac\theta2<135^\circ$, in Quadrant II, where the sine is positive and the cosine negative. By {{ref:thm-half}},
$$\sin^2\frac\theta2=\frac{1+\frac7{25}}2=\frac{16}{25},\qquad\cos^2\frac\theta2=\frac{1-\frac7{25}}2=\frac9{25},$$
so $\sin\frac\theta2=\frac45$, $\cos\frac\theta2=-\frac35$ and $\tan\frac\theta2=-\frac43$.

Check with the tangent formula, which needs no sign choice. In Quadrant III, $\sin\theta=-\frac{24}{25}$, and
$$\tan\frac\theta2=\frac{1-\cos\theta}{\sin\theta}=\frac{32/25}{-24/25}=-\frac43.$$`
    },
    "ex-ahsme89": {
      kind: "example", slug: "1989-ahsme-14",
      title: "A half-angle tangent in disguise",
      solution: String.raw`For any $x$ that is not a multiple of $180^\circ$, by {{ref:thm-half}},
$$\cot x+\tan\frac x2=\frac{\cos x}{\sin x}+\frac{1-\cos x}{\sin x}=\frac1{\sin x}=\csc x.$$
With $x=10$ the answer is $\csc10$: choice (B). The identity holds whatever the unit, so the answer does not depend on whether $10$ means degrees or radians.`
    },
    "ex-amc14": {
      kind: "example", slug: "2014-amc-12a-12",
      title: "Chords and half angles",
      solution: String.raw`A chord of a circle of radius $r$ that cuts off an arc of $\theta$ has length $2r\sin\frac\theta2$: the radii to its ends and the perpendicular from the center split the isosceles triangle into two right triangles with angle $\frac\theta2$ at the center. The common chord $AB$ cuts off $30^\circ$ on the larger circle (radius $R$) and $60^\circ$ on the smaller (radius $r$) ({{ref:fig:two-circles}}), so
$$\begin{gathered}2R\sin15^\circ=2r\sin30^\circ,\\\frac{R^2}{r^2}=\frac{\sin^230^\circ}{\sin^215^\circ}=\frac{\frac14}{\frac{1-\cos30^\circ}2}=\frac1{2-\sqrt3}=2+\sqrt3.\end{gathered}$$
Choice (D).

{{fig:two-circles}}`
    },
    "p-ahsme73": {
      kind: "practice", slug: "1973-ahsme-17",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\cos\theta=1-2\sin^2\frac\theta2=1-\frac{x-1}x=\frac1x$. For an acute $\theta$, $\sin\theta=\sqrt{1-\frac1{x^2}}=\frac{\sqrt{x^2-1}}x$, so $\tan\theta=\sqrt{x^2-1}$: choice (E).`
    },
    "p-pumac12": {
      kind: "practice", slug: "2012-pumac-division-b-geometry-3",
      answer: "9", prompt: "Enter $a+b+c$.",
      solution: String.raw`Both $12$-gons are regular with the same center $O$ ({{ref:fig:p-pumac12}}). Each side of $A$ subtends $30^\circ$ at $O$, so the distance from $O$ to its midpoint is $\cos15^\circ$ times the distance from $O$ to a vertex. The polygons are similar, and the ratio of areas is the square of the ratio of these distances:
$$\cos^215^\circ=\frac{1+\cos30^\circ}2=\frac{2+\sqrt3}4.$$
So $a+b+c=2+3+4=9$.

{{fig:p-pumac12}}`
    },
    "p-lehigh09": {
      kind: "practice", slug: "2009-lehigh-math-contest-35",
      hints: [String.raw`Can $1\pm\sin\theta$ be written as squares of expressions in the half angle? Which is larger, $\sin\frac\theta2$ or $\cos\frac\theta2$?`],
      answer: "0,-4/3", prompt: "Enter all values, separated by commas.",
      solution: String.raw`Let $s=\sin\frac\theta2$ and $c=\cos\frac\theta2$; for $0\le\theta\le\pi$ both are $\ge0$. Since $1\pm\sin\theta=s^2+c^2\pm2sc=(s\pm c)^2$,
$$\sqrt{1+\sin\theta}-\sqrt{1-\sin\theta}=(s+c)-|s-c|.$$
If $s\ge c$ (that is, $\theta\ge\frac\pi2$), this is $2c$, and the equation $s=2c$ gives $\tan\frac\theta2=2$ and $\tan\theta=\frac{2\cdot2}{1-4}=-\frac43$. If $s<c$, it is $2s$, and $s=2s$ gives $s=0$, $\theta=0$, $\tan\theta=0$. Both satisfy the equation, so the values are $0$ and $-\frac43$.`
    },
    "pp-t": {
      kind: "practice",
      problem: String.raw`If $\tan\frac\theta2=\frac13$, find $\sin\theta+\cos\theta$.`,
      answer: "7/5", prompt: "Enter the exact value.",
      solution: String.raw`With $t=\frac13$, $\sin\theta=\frac{2t}{1+t^2}=\frac{2/3}{10/9}=\frac35$ and $\cos\theta=\frac{1-t^2}{1+t^2}=\frac{8/9}{10/9}=\frac45$. The sum is $\frac75$.`
    },
    "c-tri": {
      kind: "checkpoint",
      q: String.raw`If $\cos\theta=\frac13$, find $\cos3\theta$.`,
      answer: "-23/27",
      solution: String.raw`$\cos3\theta=4\cdot\frac1{27}-3\cdot\frac13=\frac4{27}-1=-\frac{23}{27}$.`
    },
    "ex-cubic": {
      kind: "example",
      problem: String.raw`Compute $\cos^220^\circ+\cos^240^\circ+\cos^280^\circ$.`,
      title: "Three cosines as the roots of a cubic",
      solution: String.raw`The roots of $8x^3-6x-1$ are $\cos20^\circ$, $\cos140^\circ=-\cos40^\circ$ and $\cos260^\circ=-\cos80^\circ$. By Vieta's formulas their sum is $0$ and the sum of their products in pairs is $-\frac68=-\frac34$. The sum of their squares is
$$0^2-2\left(-\frac34\right)=\frac32,$$
and the signs disappear in the squares, so $\cos^220^\circ+\cos^240^\circ+\cos^280^\circ=\frac32$.`
    },
    "ex-amc16": {
      kind: "example", slug: "2016-amc-10a-24",
      title: "Three equal chords",
      solution: String.raw`Let $R=200\sqrt2$. A chord of length $200$ cuts off an arc of $2\varphi$ with $2R\sin\varphi=200$, so $\sin\varphi=\frac1{2\sqrt2}$, as in {{ref:ex-amc14}}. The three equal sides cut off $6\varphi$ of the circle, so the fourth side cuts off $360^\circ-6\varphi$ ({{ref:fig:three-chords}}) and has length
$$2R\sin\left(180^\circ-3\varphi\right)=2R\sin3\varphi.$$
By {{ref:thm-tri}}, $\sin3\varphi=\frac3{2\sqrt2}-\frac4{16\sqrt2}=\frac5{4\sqrt2}$, so the fourth side is $400\sqrt2\cdot\frac5{4\sqrt2}=500$: choice (E).

{{fig:three-chords}}`
    },
    "ex-arml17": {
      kind: "example", slug: "2017-arml-individual-4",
      title: "A tripled angle in a right triangle",
      solution: String.raw`Let $\theta=\angle CBA$, so $\tan\theta=\frac{AC}{AB}=\frac15$. Since $\angle DBC=2\theta$, the point $D$ lies beyond $C$ and $\angle DBA=3\theta$ ({{ref:fig:triple}}). In the right triangle $ABD$, $AD=AB\tan3\theta$, and by {{ref:thm-tri}}
$$\tan3\theta=\frac{\frac35-\frac1{125}}{1-\frac3{25}}=\frac{74/125}{22/25}=\frac{37}{55}.$$
So $AD=5\cdot\frac{37}{55}=\frac{37}{11}$. ($3\theta$ is acute because $\tan\theta<\frac1{\sqrt3}$, so $\tan3\theta>0$ is the right value.)

{{fig:triple}}`
    },
    "p-utah17": {
      kind: "practice", slug: "2017-utah-state-math-contest-senior-40",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`$2\left(\sin\frac x2-\cos\frac x2\right)^2=2(1-\sin x)$, so
$$f(x)=4\sin^3x-3\sin x+2=2-\sin3x$$
by {{ref:thm-tri}}. The function $\sin3x$ repeats when $3x$ increases by $2\pi$ and by no smaller amount, so the minimal period is $\frac{2\pi}3$: choice (c).`
    },
    "p-aime95": {
      kind: "practice", slug: "1995-aime-9",
      answer: "616", prompt: "Enter $a+b$.",
      solution: String.raw`The altitude $AM$ bisects $\angle BAC$ and $\angle BDC$, so with $\alpha=\angle BAM$ we have $\angle BDM=3\alpha$. Let $BM=x$. Then $\tan\alpha=\frac x{11}$ and $\tan3\alpha=\frac x1$, so with $t=\tan\alpha$, $\tan3\alpha=11t$:
$$\begin{gathered}\frac{3t-t^3}{1-3t^2}=11t,\\3-t^2=11-33t^2,\qquad t^2=\frac14.\end{gathered}$$
So $t=\frac12$ and $x=\frac{11}2$ (and $1-3t^2>0$, so $3\alpha$ is acute, as it must be). Then $AB=\sqrt{121+\frac{121}4}=\frac{11\sqrt5}2$ and the perimeter is $11\sqrt5+11=11+\sqrt{605}$, so $a+b=616$.`
    },
    "p-duke17": {
      kind: "practice", slug: "2017-duke-math-meet-individual-8",
      answer: "4036", prompt: "Enter the value.",
      solution: String.raw`By {{ref:thm-tri}} and {{ref:thm-dbl}}, $\cos3a=\cos a\left(4\cos^2a-3\right)=\cos a\left(2\cos2a-1\right)$, so the fraction equals $1$ wherever it is defined, and the recurrence is $a_na_{n+2}=a_{n+1}$. Starting from $2,3$ it gives
$$2,\ 3,\ \tfrac32,\ \tfrac12,\ \tfrac13,\ \tfrac23,\ 2,\ 3,\ \dots,$$
with period $6$. (None of these six numbers makes $\cos a$ or $2\cos2a-1$ zero: that needs $a=\frac\pi2+k\pi$ or $a=\pm\frac\pi6+k\pi$.) Since $2017=6\cdot336+1$, $a_{2017}=a_1=2$, and $2018\,a_{2017}=4036$.`
    },
    "pp-18": {
      kind: "practice", proof: true,
      problem: String.raw`Using $\sin54^\circ=\cos36^\circ$, prove that $\sin18^\circ=\frac{\sqrt5-1}4$.`,
      solution: String.raw`Let $s=\sin18^\circ$. Then $\sin54^\circ=\sin\left(3\cdot18^\circ\right)=3s-4s^3$ and $\cos36^\circ=\cos\left(2\cdot18^\circ\right)=1-2s^2$, so
$$\begin{gathered}4s^3-2s^2-3s+1=0,\\(s-1)\left(4s^2+2s-1\right)=0.\end{gathered}$$
Since $s<1$, $4s^2+2s-1=0$, whose roots are $\frac{-1\pm\sqrt5}4$. Since $s>0$, $s=\frac{\sqrt5-1}4$. $\square$`
    },
    "c-pow": {
      kind: "checkpoint",
      q: String.raw`Find $\sin^222.5^\circ$.`,
      answer: "(2-sqrt(2))/4",
      solution: String.raw`$\sin^222.5^\circ=\frac{1-\cos45^\circ}2=\dfrac{1-\frac{\sqrt2}2}2=\frac{2-\sqrt2}4$.`
    },
    "ex-sixth": {
      kind: "example",
      problem: String.raw`Find the range and the least positive period of $f(x)=\sin^6x+\cos^6x$.`,
      title: "Reading the range from the reduced form",
      solution: String.raw`From the reduction above, $f(x)=\frac{5+3\cos4x}8$. As $x$ runs over all real numbers, $\cos4x$ takes every value in $[-1,1]$, so $f$ takes every value from $\frac{5-3}8=\frac14$ to $\frac{5+3}8=1$. The function $\cos4x$ repeats when $4x$ increases by $2\pi$ and by no smaller amount, and $f$ is an increasing function of $\cos4x$, so the least period of $f$ is $\frac\pi2$. (A2.16.3 found the same range by AM–GM; the reduced form also gives the period.)`
    },
    "ex-col16": {
      kind: "example", slug: "2016-columbus-state-tournament-43",
      title: String.raw`A quadratic in $\sin2x$`,
      solution: String.raw`Write $s=\sin2x$, which takes every value in $[-1,1]$. Then $\sin^4x+\cos^4x=1-\frac{s^2}2$ and $\sin x\cos x=\frac s2$, so
$$f=8-4s^2-4s=9-(2s+1)^2.$$
As $s$ runs over $[-1,1]$, $2s+1$ runs over $[-1,3]$ and $(2s+1)^2$ over $[0,9]$. So the range is $[0,9]$, both ends attained: choice (D).`
    },
    "p-umd16": {
      kind: "practice", slug: "2016-umd-hsmc-part-i-15",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$f(x)=\frac{3+\cos4x}4$. Then $f(x+z)=f(x)$ for all $x$ exactly when $\cos(4x+4z)=\cos4x$ for all $x$, that is, when $4z$ is a multiple of $2\pi$. The smallest positive $z$ is $\frac\pi2$: choice (B).`
    },
    "p-bmt21": {
      kind: "practice", slug: "2021-bmt-algebra-4",
      answer: "1", prompt: "Enter the maximum value.",
      solution: String.raw`With $s=\sin2\theta$ the condition is $\frac{s^2}4-s-1=0$, so $s=2\pm2\sqrt2$; only $s=2-2\sqrt2$ lies in $[-1,1]$. Let $u=\sin\theta+\cos\theta$. Then $u^2=1+s=3-2\sqrt2=\left(\sqrt2-1\right)^2$, so $u=\pm\left(\sqrt2-1\right)$, and both signs occur. Since $\sin\theta\cos\theta=\frac s2=1-\sqrt2$,
$$\begin{aligned}(1+\sin\theta)(1+\cos\theta)&=1+u+\frac s2\\&=2-\sqrt2+u,\end{aligned}$$
which is largest for $u=\sqrt2-1$, where it equals $1$.`
    },
    "pp-cube": {
      kind: "practice",
      problem: String.raw`Compute $\cos^320^\circ+\cos^3140^\circ+\cos^3260^\circ$.`,
      answer: "3/8", prompt: "Enter the exact value.",
      solution: String.raw`By {{ref:thm-pow}}, $\cos^3\theta=\frac{3\cos\theta+\cos3\theta}4$. The three angles have $\cos3\theta=\cos60^\circ=\frac12$, since $3\cdot140^\circ=60^\circ+360^\circ$ and $3\cdot260^\circ=60^\circ+720^\circ$, and their cosines add to $0$, being the roots of $8x^3-6x-1$ (A2.17.3). So the sum is $\dfrac{3\cdot0+3\cdot\frac12}4=\frac38$.`
    },
    "pp-low": {
      kind: "practice",
      problem: String.raw`Find the least value of $\sin^6x+\cos^6x+3\sin x\cos x$ over all real $x$.`,
      answer: "-5/4", prompt: "Enter the least value.",
      solution: String.raw`With $s=\sin2x\in[-1,1]$ the expression is
$$1-\frac34s^2+\frac32s=\frac74-\frac34(s-1)^2,$$
which is least when $|s-1|$ is largest, at $s=-1$: the value is $\frac74-3=-\frac54$.`
    },
    "c-ps": {
      kind: "checkpoint",
      q: String.raw`Find $\sin75^\circ\cos15^\circ$.`,
      answer: "(2+sqrt(3))/4",
      solution: String.raw`$\sin75^\circ\cos15^\circ=\frac12\left(\sin90^\circ+\sin60^\circ\right)=\frac12\left(1+\frac{\sqrt3}2\right)=\frac{2+\sqrt3}4$.`
    },
    "ex-ahsme84": {
      kind: "example", slug: "1984-ahsme-23",
      title: "A sum over a sum",
      solution: String.raw`By {{ref:thm-sp}}, the numerator is $2\sin15^\circ\cos5^\circ$ and the denominator is $2\cos15^\circ\cos5^\circ$. The common factor cancels, leaving $\tan15^\circ$: choice (D).`
    },
    "ex-umd12": {
      kind: "example", slug: "2012-umd-hsmc-part-i-24",
      title: "Two terms that combine into a third",
      solution: String.raw`The angles $40^\circ$ and $80^\circ$ are symmetric about $60^\circ$, so
$$\cos40^\circ+\cos80^\circ=2\cos60^\circ\cos20^\circ=\cos20^\circ.$$
Hence $\cos20^\circ-\cos40^\circ-\cos80^\circ=0$, and the expression is $\cos60^\circ=\frac12$: choice (E). (A2.17.3 said the same: $\cos20^\circ$, $-\cos40^\circ$ and $-\cos80^\circ$ are the roots of $8x^3-6x-1$, whose sum is $0$.)`
    },
    "ex-three": {
      kind: "example",
      problem: String.raw`Prove that $4\sin\theta\sin\left(60^\circ-\theta\right)\sin\left(60^\circ+\theta\right)=\sin3\theta$ for every $\theta$, and deduce the value of $\sin20^\circ\sin40^\circ\sin80^\circ$.`,
      title: "A triple angle as a product",
      solution: String.raw`By {{ref:thm-ps}},
$$\begin{aligned}&\sin\left(60^\circ-\theta\right)\sin\left(60^\circ+\theta\right)\\&\quad=\tfrac12\left(\cos2\theta-\cos120^\circ\right)=\tfrac12\cos2\theta+\tfrac14.\end{aligned}$$
Multiply by $4\sin\theta$ and use {{ref:thm-ps}} again, $2\sin\theta\cos2\theta=\sin3\theta-\sin\theta$:
$$2\sin\theta\cos2\theta+\sin\theta=\sin3\theta.$$
With $\theta=20^\circ$, $\sin20^\circ\sin40^\circ\sin80^\circ=\frac{\sin60^\circ}4=\frac{\sqrt3}8$. In the same way $4\cos\theta\cos\left(60^\circ-\theta\right)\cos\left(60^\circ+\theta\right)=\cos3\theta$, which gives $\cos20^\circ\cos40^\circ\cos80^\circ=\frac18$.`
    },
    "p-umd06": {
      kind: "practice", slug: "2006-umd-hsmc-part-i-25",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Over a common denominator the expression is $\frac{1-4\sin10^\circ\sin70^\circ}{2\sin10^\circ}$. By {{ref:thm-ps}}, $4\sin10^\circ\sin70^\circ=2\left(\cos60^\circ-\cos80^\circ\right)=1-2\cos80^\circ$, so the numerator is $2\cos80^\circ=2\sin10^\circ$ and the value is $1$: choice (A).`
    },
    "p-pumac23": {
      kind: "practice", slug: "2023-pumac-division-a-algebra-2",
      answer: "110", prompt: "Enter $a+b+c$.",
      solution: String.raw`Pair the terms. By {{ref:thm-sp}}, $3\sin\frac{3x}2+3\sin\frac{5x}2=6\sin2x\cos\frac x2$, and $2\sin x+\sin2x=2\sin x(1+\cos x)=4\sin x\cos^2\frac x2$. With $\sin2x=2\sin x\cos x$ the equation becomes
$$4\sin x\cos\tfrac x2\left(3\cos x+\cos\tfrac x2\right)=0.$$
On $(0,\pi)$, $\sin x$ and $\cos\frac x2$ are positive, so $3\cos x+\cos\frac x2=0$. With $c=\cos\frac x2\in(0,1)$, $3\left(2c^2-1\right)+c=0$, so $6c^2+c-3=0$ and $c=\frac{-1+\sqrt{73}}{12}$. Then $2c^2=1-\frac c3$, so
$$\cos\theta=2c^2-1=-\frac c3=\frac{1-\sqrt{73}}{36},$$
and $a+b+c=1+73+36=110$.`
    },
    "p-chmmc10": {
      kind: "practice", slug: "2010-chmmc-fall-individual-13",
      hints: [String.raw`Which of the three can be the middle term? When $\theta<45^\circ$, how does $\sin\theta$ compare with the other two?`],
      answer: "sqrt(14)/4", prompt: "Enter the exact value.",
      solution: String.raw`The middle term is the average of the other two. For an acute $\theta\ne0$:

- $\sin2\theta$ in the middle: $\sin\theta+\sin3\theta=2\sin2\theta\cos\theta=2\sin2\theta$ forces $\cos\theta=1$, impossible.
- $\sin3\theta$ in the middle: $\sin\theta+\sin2\theta=2\sin\frac{3\theta}2\cos\frac\theta2$ and $2\sin3\theta=4\sin\frac{3\theta}2\cos\frac{3\theta}2$, so $\cos\frac\theta2=2\cos\frac{3\theta}2$. With $c=\cos\frac\theta2$, $c=2\left(4c^3-3c\right)$, so $c^2=\frac78$ and $c=\frac{\sqrt{14}}4$, $\theta\approx41.4^\circ$.
- $\sin\theta$ in the middle: for $\theta<45^\circ$, $\sin2\theta-\sin\theta=\sin\theta(2\cos\theta-1)>0$ and $\sin3\theta-\sin\theta=2\cos2\theta\sin\theta>0$, so $\sin\theta$ is the smallest of the three, not the middle. Any solution of this case is at least $45^\circ$.

So the smallest such angle has $\cos\frac\theta2=\frac{\sqrt{14}}4$.`
    },
    "c-aux": {
      kind: "checkpoint",
      q: String.raw`Find the largest value of $5\sin x-12\cos x$.`,
      answer: "13",
      solution: String.raw`By {{ref:thm-aux}} the largest value is $\sqrt{5^2+12^2}=13$.`
    },
    "ex-gen": {
      kind: "example",
      problem: String.raw`Find the range of $2\sin^2x+3\sin x\cos x$.`,
      title: "Power reduction, then the auxiliary angle",
      solution: String.raw`By {{ref:thm-pow}}, the expression is
$$1-\cos2x+\frac32\sin2x.$$
By {{ref:thm-aux}}, with $R=\sqrt{\frac94+1}=\frac{\sqrt{13}}2$, the part $\frac32\sin2x-\cos2x$ takes exactly the values in $[-R,R]$. So the range is $\left[1-\frac{\sqrt{13}}2,\,1+\frac{\sqrt{13}}2\right]$.`
    },
    "ex-col10": {
      kind: "example", slug: "2010-columbus-state-tournament-40",
      title: "A combination that never goes negative",
      solution: String.raw`Expanding, $\sin\left(\frac\pi3+x\right)+\sin(a+x)=p\sin x+q\cos x$ with $p=\cos\frac\pi3+\cos a$ and $q=\sin\frac\pi3+\sin a$. If $(p,q)\ne(0,0)$, then by {{ref:thm-aux}} the expression takes the value $-\sqrt{p^2+q^2}<0$. So it is $\ge0$ for all $x$ only if $p=q=0$, that is, $\cos a=-\frac12$ and $\sin a=-\frac{\sqrt3}2$; in $[0,2\pi]$ this means $a=\frac{4\pi}3$, and then the expression is identically $0$. Choice (A).`
    },
    "ex-dom": {
      kind: "example",
      problem: String.raw`Find the range of $\sin x+\sqrt3\cos x$ for $90^\circ\le x\le180^\circ$.`,
      title: "A restricted domain",
      solution: String.raw`The expression is $2\sin\left(x+60^\circ\right)$ (A2.16.7), and $x+60^\circ$ runs over $\left[150^\circ,240^\circ\right]$. On this interval the sine decreases (it decreases from $90^\circ$ to $270^\circ$), from $\sin150^\circ=\frac12$ to $\sin240^\circ=-\frac{\sqrt3}2$. So the range is $\left[-\sqrt3,1\right]$. Over all $x$ it would be $[-2,2]$; neither extreme value is reached on this interval.`
    },
    "p-col03": {
      kind: "practice", slug: "2003-columbus-state-tournament-33",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-aux}} the range of $g$ is $\left[-\sqrt5,\sqrt5\right]$. Compare squares with $5$: $\left(\frac94\right)^2=\frac{81}{16}>5$, while $1$, $4$, $\left(\frac{11}5\right)^2=\frac{121}{25}$ and $\left(\frac{13}6\right)^2=\frac{169}{36}$ are all less than $5$. So $\frac94$ is not a value of $g$: choice (A).`
    },
    "p-arml10": {
      kind: "practice", slug: "2010-arml-local-individual-8",
      answer: "pi^2/8-1", prompt: "Enter the exact value.",
      solution: String.raw`Since $\cot u=\tan\left(\frac\pi2-u\right)$, the equation says $\tan\left(\sqrt2\cos x\right)=\tan\left(\frac\pi2-\sqrt2\sin x\right)$, and the tangent takes equal values exactly at angles that differ by a multiple of $\pi$ (A2.16.3). So
$$\sqrt2(\sin x+\cos x)=\frac\pi2+k\pi.$$
For $0<x<\frac\pi2$, the left side is $2\sin\left(x+\frac\pi4\right)$, which lies in $\left(\sqrt2,2\right]$. Only $k=0$ fits, since $\frac{3\pi}2>2$ and $-\frac\pi2<0$. So $\sin x+\cos x=\frac\pi{2\sqrt2}$, and squaring, $1+\sin2x=\frac{\pi^2}8$: $\sin2x=\frac{\pi^2}8-1$.`
    },
    "pp-quad": {
      kind: "practice",
      problem: String.raw`Find the largest value of $3\sin^2x+8\sin x\cos x+9\cos^2x$.`,
      answer: "11", prompt: "Enter the largest value.",
      solution: String.raw`By {{ref:thm-pow}} the expression is $6+4\sin2x+3\cos2x$, and by {{ref:thm-aux}} the part $4\sin2x+3\cos2x$ has largest value $5$. So the answer is $11$ (and the least value is $1$).`
    },
    "pp-k": {
      kind: "practice",
      problem: String.raw`Find the least positive number $k$ for which the equation $k\sin x+\cos x=2$ has a real solution $x$.`,
      answer: "sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`By {{ref:thm-aux}}, $k\sin x+\cos x$ takes exactly the values in $\left[-\sqrt{k^2+1},\sqrt{k^2+1}\right]$, so the equation has a solution exactly when $\sqrt{k^2+1}\ge2$, that is, $k^2\ge3$. The least positive $k$ is $\sqrt3$.`
    },
    "c-tel": {
      kind: "checkpoint",
      q: String.raw`Find $\cos20^\circ\cos40^\circ\cos80^\circ$.`,
      answer: "1/8",
      solution: String.raw`By {{ref:thm-dbp}} with $x=20^\circ$ and $n=3$, the product is $\frac{\sin160^\circ}{8\sin20^\circ}=\frac18$, since $\sin160^\circ=\sin20^\circ$.`
    },
    "ex-aime99": {
      kind: "example", slug: "1999-aime-11",
      title: "An equally spaced sum",
      solution: String.raw`By {{ref:thm-ap}} with $a=5^\circ$, $d=5^\circ$ and $n=35$, the average of the first and last angles is $\frac{5^\circ+175^\circ}2=90^\circ$, so
$$\begin{aligned}\sum_{k=1}^{35}\sin5k^\circ&=\frac{\sin87.5^\circ}{\sin2.5^\circ}\sin90^\circ\\&=\cot2.5^\circ=\tan87.5^\circ.\end{aligned}$$
So $\frac mn=\frac{175}2$, and $m+n=177$.`
    },
    "ex-col09": {
      kind: "example", slug: "2009-columbus-state-tournament-31",
      title: "Doubling down a long product",
      solution: String.raw`Let $x=\frac\pi{2^{2009}}$. The cosines are at $x,2x,4x,\dots,2^{2007}x=\frac\pi4$, which is $2008$ factors, so by {{ref:thm-dbp}} their product is $\frac{\sin2^{2008}x}{2^{2008}\sin x}=\dfrac{\sin\frac\pi2}{2^{2008}\sin x}$. Multiplying by $\sin x$ leaves $\frac1{2^{2008}}$: choice (C).`
    },
    "ex-aime08": {
      kind: "example", slug: "2008-aime-ii-8",
      title: "Products that telescope",
      solution: String.raw`By {{ref:thm-ps}}, $2\cos\left(k^2a\right)\sin(ka)=\sin\left(k(k+1)a\right)-\sin\left((k-1)ka\right)$. The sum telescopes:
$$\begin{aligned}2\sum_{k=1}^n\cos\left(k^2a\right)\sin(ka)&=\sin\left(n(n+1)a\right)\\&=\sin\frac{n(n+1)\pi}{2008}.\end{aligned}$$
Twice a sine is an integer exactly when the sine is $0$, $\pm\frac12$ or $\pm1$, that is, at the multiples of $\frac\pi6$ other than those congruent to $\pm\frac\pi3$ modulo $\pi$. So $\frac{n(n+1)}{2008}=\frac j6$ for an integer $j$: $1004\mid3n(n+1)$, and since $1004=4\cdot251$ is prime to $3$, $4\cdot251\mid n(n+1)$. The prime $251$ divides $n$ or $n+1$, so $n\ge250$. For $n=250$, $n(n+1)=250\cdot251$ is not divisible by $4$. For $n=251$, $n(n+1)=251\cdot252=1004\cdot63$, $j=189$, and $\sin\frac{189\pi}6=\sin\frac{63\pi}2=-1$. So $n=251$.`
    },
    "p-aime97": {
      kind: "practice", slug: "1997-aime-11",
      answer: "241", prompt: "Enter the integer.",
      solution: String.raw`By {{ref:thm-ap}} with $a=d=1^\circ$ and $n=44$, both sums have the factor $\frac{\sin22^\circ}{\sin0.5^\circ}$ and average angle $22.5^\circ$, so
$$\begin{aligned}x&=\frac{\cos22.5^\circ}{\sin22.5^\circ}=\cot22.5^\circ\\&=\frac1{\sqrt2-1}=\sqrt2+1\approx2.4142.\end{aligned}$$
So $\lfloor100x\rfloor=241$.`
    },
    "p-umd25": {
      kind: "practice", slug: "2025-umd-hsmc-part-i-25",
      hints: [String.raw`Can each product $\sin k^\circ\sin\left(k^2\right)^\circ$ be written so that the sum collapses? When is $\cos\left(n(n+1)\right)^\circ=0$?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-ps}}, $\sin k^\circ\sin\left(k^2\right)^\circ=\frac12\left[\cos\left(k^2-k\right)^\circ-\cos\left(k^2+k\right)^\circ\right]$, and $k^2+k=(k+1)^2-(k+1)$, so the sum telescopes:
$$f(n)=\frac{1-\cos\left(n(n+1)\right)^\circ}2.$$
Its values lie in $[0,1]$; $f(80)=0$ since $80\cdot81=18\cdot360$, and $f(35)=1$ since $35\cdot36=1{,}260=3\cdot360+180$. So $m=0$, $M=1$, and $f(n)=\frac12$ exactly when $n(n+1)\equiv90\pmod{180}$. Since $180=4\cdot9\cdot5$ and $90$ leaves remainders $2$, $0$, $0$, this means: $n(n+1)\equiv2\pmod4$, that is, $n\equiv1,2\pmod4$; $9\mid n(n+1)$, that is, $n\equiv0,8\pmod9$ (two consecutive numbers cannot share a factor $3$); and $n\equiv0,4\pmod5$. By the Chinese remainder theorem (N2.1.3) that is $2\cdot2\cdot2=8$ residues modulo $180$, and $1\le n\le900$ covers $5$ full periods: $s=40$, choice (A).`
    },
    "p-mmaths21": {
      kind: "practice", slug: "2021-mmaths-individual-11",
      answer: "2018", prompt: "Enter $a+b$.",
      solution: String.raw`By {{ref:thm-dbl}}, $1-\tan^2x=\frac{2\tan x}{\tan2x}$ whenever both tangents are defined. With $x=\left(2^i\right)^\circ$ the product telescopes:
$$\prod_{i=6}^{2021}\frac{2\tan\left(2^i\right)^\circ}{\tan\left(2^{i+1}\right)^\circ}=2^{2016}\,\frac{\tan64^\circ}{\tan\left(2^{2022}\right)^\circ}.$$
Now $2^{2022}-2^6=2^6\left(2^{2016}-1\right)$, and $2^{12}-1=4{,}095=45\cdot91$ with $12\mid2016$, so $45\mid2^{2016}-1$ and $180\mid2^{2022}-2^6$. The tangent has period $180^\circ$, so the last fraction is $1$. (No $2^i$ is a multiple of $45$ modulo $180$, so every tangent in the product is defined and nonzero.) The product is $2^{2016}$, and $a+b=2+2016=2018$.`
    },
    "pp-tel": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\tan x+2\tan2x+4\tan4x+8\cot8x=\cot x$ wherever both sides are defined.`,
      solution: String.raw`By the identity $\tan y=\cot y-2\cot2y$ (A2.17.7),
$$\begin{aligned}\tan x&=\cot x-2\cot2x,\\2\tan2x&=2\cot2x-4\cot4x,\\4\tan4x&=4\cot4x-8\cot8x.\end{aligned}$$
Adding these and $8\cot8x$, everything cancels except $\cot x$. $\square$`
    },
    "r-arml09": {
      kind: "practice", slug: "2009-arml-local-individual-8",
      answer: "12", prompt: "Enter the period.",
      solution: String.raw`By {{ref:thm-dbl}} and induction, $s_n=\tan\left(4\cdot2^n\right)^\circ$; every step is valid, because no angle $4\cdot2^n$ is an odd multiple of $45^\circ$ (it is even) or an odd multiple of $90^\circ$ (that would make it a multiple of $45$, and $2^n$ has no factor $3$ or $5$). The tangent takes equal values exactly at angles differing by a multiple of $180^\circ$, so $s_{n+k}=s_n$ for all $n$ exactly when $180\mid4\cdot2^n\left(2^k-1\right)$, that is, $45\mid2^k-1$. Modulo $9$ the powers of $2$ repeat with period $6$ and modulo $5$ with period $4$, so the least such $k$ is $12$.`
    },
    "r-ahsme80": {
      kind: "practice", slug: "1980-ahsme-12",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`If $L_2$ makes the angle $\theta$, then $n=\tan\theta$ and $m=\tan2\theta=\frac{2n}{1-n^2}$ ({{ref:fig:r-ahsme80}}). If $n=0$ then $m=0$ and $L_1$ is horizontal, which is excluded. So $m=4n$ gives $\frac2{1-n^2}=4$, $n^2=\frac12$, and $mn=4n^2=2$: choice (C).

{{fig:r-ahsme80}}`
    },
    "r-aime12": {
      kind: "practice", slug: "2012-aime-ii-9",
      answer: "107", prompt: "Enter $p+q$.",
      solution: String.raw`Write $s=\sin y$ and $c=\cos y$, so $\sin x=3s$ and $\cos x=\frac c2$. Then $9s^2+\frac{c^2}4=1=s^2+c^2$ gives $32s^2=3c^2$, so $s^2=\frac3{35}$ and $c^2=\frac{32}{35}$. Now $\frac{\sin2x}{\sin2y}=\frac{\sin x\cos x}{\sin y\cos y}=3\cdot\frac12=\frac32$, and
$$\frac{\cos2x}{\cos2y}=\frac{1-2\cdot9s^2}{1-2s^2}=\frac{1-\frac{54}{35}}{1-\frac6{35}}=-\frac{19}{29}.$$
The sum is $\frac32-\frac{19}{29}=\frac{49}{58}$, and $p+q=107$.`
    },
    "r-aime85": {
      kind: "practice", slug: "1985-aime-9",
      hints: [String.raw`How is a chord's length related to the radius and half its central angle? Which identity connects the half angles of $\alpha$, $\beta$ and $\alpha+\beta$?`],
      answer: "49", prompt: "Enter the sum.",
      solution: String.raw`Let $p=\frac\alpha2$ and $q=\frac\beta2$; they are acute with $p+q<\frac\pi2$ ({{ref:fig:r-aime85}}). With $r$ the radius, $\sin p=\frac1r$, $\sin q=\frac3{2r}$ and $\sin(p+q)=\frac2r$. The sine addition formula, multiplied by $2r$, gives $4=2\cos q+3\cos p$. Square $2\cos q=4-3\cos p$:
$$4-\frac9{r^2}=16-24\cos p+9\left(1-\frac1{r^2}\right),$$
so $24\cos p=21$ and $\cos p=\frac78$. Then $\cos\alpha=2\cos^2p-1=\frac{17}{32}$, and the sum is $49$.

{{fig:r-aime85}}`
    },
    "r-smt24": {
      kind: "practice", slug: "2024-smt-algebra-2",
      answer: "2/25", prompt: "Enter the value.",
      solution: String.raw`By Vieta's formulas $\sin\theta\cos\theta=\frac3{10}$, so $\sin2\theta=\frac35$. Since $0\le2\theta\le\frac\pi2$, $\cos2\theta=\frac45$. So $p(1)=\left(1-\frac35\right)\left(1-\frac45\right)=\frac2{25}$.`
    },
    "r-hmmt09": {
      kind: "practice", slug: "2009-hmmt-february-algebra-6",
      answer: "4", prompt: "Enter the value.",
      solution: String.raw`Write $x=\lambda\sin\theta$ and $y=\lambda\cos\theta$. The left side of the second equation is $\frac{\cot^4\theta+\tan^4\theta}{\lambda^4}$, and the right side is
$$\frac{97\cdot2\sin\theta\cos\theta}{\lambda^2\sin\theta\cos\theta\cdot\lambda^2}=\frac{194}{\lambda^4}.$$
So $\tan^4\theta+\cot^4\theta=194$, hence $\left(\tan^2\theta+\cot^2\theta\right)^2=196$, $\tan^2\theta+\cot^2\theta=14$ and $(\tan\theta+\cot\theta)^2=16$. Since $\frac xy=\tan\theta>0$, $\frac xy+\frac yx=\tan\theta+\cot\theta=4$.`
    },
    "r-amc13": {
      kind: "practice", slug: "2013-amc-12b-20",
      hints: [String.raw`On which curve do all four points lie? What is the slope of the chord between two of its points?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The four points lie on the parabola $y=t^2$, and a chord between $t=u$ and $t=v$ has slope $u+v$ ({{ref:fig:r-amc13}}). A trapezoid has two parallel sides, so the four first coordinates split into two pairs with equal sums. Write $s=\sin x$, $c=\cos x$, $u=s+c$; for $135^\circ<x<180^\circ$, $u=\sqrt2\sin\left(x+45^\circ\right)\in(-1,0)$, and $sc=\frac{u^2-1}2$.

- $\{c,s\}$ and $\{\cot x,\tan x\}$: $u=\frac1{sc}$ gives $u^3-u-2=0$, whose real root is positive.
- $\{c,\cot x\}$ and $\{s,\tan x\}$: $c-s=\tan x-\cot x=\frac{(s-c)(s+c)}{sc}$, so $sc=-u$, $u^2+2u-1=0$, $u=-1\pm\sqrt2$, neither in $(-1,0)$.
- $\{c,\tan x\}$ and $\{s,\cot x\}$: $c-s=\cot x-\tan x=\frac{(c-s)(c+s)}{sc}$, so $sc=u$, $u^2-2u-1=0$, $u=1-\sqrt2$.

So $\sin2x=u^2-1=2-2\sqrt2$: choice (A).

{{fig:r-amc13}}`
    },
    "r-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-geometry-9",
      answer: "2^(1/3)-1", prompt: "Enter the length.",
      solution: String.raw`Let $\beta=\angle B$ ({{ref:fig:r-hmmt07}}). Triangle $BDC$ is isosceles with $DB=DC=1$, so $\angle DCB=\beta$ and the exterior angle $\angle ADC=2\beta$. In the right triangle $ADC$, $AD=CD\cos2\beta=\cos2\beta$. In the right triangle $AEB$, $BE=AB\cos\beta$, so $AB=\frac1{\cos\beta}$ and $AD=\frac1{\cos\beta}-1$. With $c=\cos\beta$:
$$\frac1c-1=2c^2-1,\qquad c^3=\frac12.$$
So $AD=\frac1c-1=\sqrt[3]2-1$.

{{fig:r-hmmt07}}`
    },
    "r-arml19": {
      kind: "practice", slug: "2019-arml-individual-10",
      hints: [String.raw`Which factor do the two products share? What is left beside it, and can that be written as a square?`],
      answer: "1/16", prompt: "Enter the value.",
      solution: String.raw`The expression is $\sin12^\circ\sin24^\circ\sin42^\circ\left(1+\sin6^\circ\right)$, and $1+\sin6^\circ=1+\cos84^\circ=2\cos^242^\circ$. Since $2\sin42^\circ\cos42^\circ=\sin84^\circ=\cos6^\circ$, it equals
$$\begin{aligned}&\sin12^\circ\sin24^\circ\cos42^\circ\cos6^\circ\\&\quad=\left(\cos6^\circ\cos66^\circ\right)\left(\cos42^\circ\cos78^\circ\right).\end{aligned}$$
By {{ref:thm-ps}}, $\cos6^\circ\cos66^\circ=\frac12\left(\frac12+\cos72^\circ\right)$ and $\cos42^\circ\cos78^\circ=\frac12\left(\cos36^\circ-\frac12\right)$. With $\cos36^\circ=\frac{\sqrt5+1}4$ and $\cos72^\circ=\frac{\sqrt5-1}4$ (A2.15.2), $\frac12+\cos72^\circ=\cos36^\circ$ and $\cos36^\circ-\frac12=\cos72^\circ$, so the value is $\frac14\cos36^\circ\cos72^\circ=\frac14\cdot\frac{5-1}{16}=\frac1{16}$.`
    },
    "r-ahsme98": {
      kind: "practice", slug: "1998-ahsme-28",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $\theta=\angle DAB$, so $\angle CAD=2\theta$ and $\angle CAB=3\theta$ ({{ref:fig:r-ahsme98}}). Then $\cos2\theta=\frac{AC}{AD}=\frac23$, so $\tan^2\theta=\frac{1-\cos2\theta}{1+\cos2\theta}=\frac15$ and $t=\tan\theta=\frac1{\sqrt5}$. By {{ref:thm-dbl}} and {{ref:thm-tri}},
$$\begin{gathered}\tan2\theta=\frac{2t}{1-t^2}=\frac{\sqrt5}2,\\\tan3\theta=\frac{3t-t^3}{1-3t^2}=\frac7{\sqrt5}.\end{gathered}$$
With $AC=1$, $CD=\tan2\theta$ and $CB=\tan3\theta$, so
$$\frac{CD}{BD}=\frac{\sqrt5/2}{7/\sqrt5-\sqrt5/2}=\frac{5/2}{7-5/2}=\frac59,$$
and $m+n=14$: choice (B).

{{fig:r-ahsme98}}`
    },
    "r-amc21s": {
      kind: "practice", slug: "2021-spring-amc-12a-22",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $c_k=\cos\frac{2k\pi}7$. By {{ref:thm-ap}} (or by multiplying by $2\sin\frac\pi7$), $c_1+c_2+c_3=\dfrac{\sin\frac{3\pi}7}{\sin\frac\pi7}\cos\frac{4\pi}7=-\frac12$: indeed $2\sin\frac{3\pi}7\cos\frac{4\pi}7=\sin\pi-\sin\frac\pi7$. By {{ref:thm-ps}}, $c_1c_2=\frac12(c_3+c_1)$, $c_2c_3=\frac12(c_1+c_2)$ (as $\cos\frac{10\pi}7=c_2$) and $c_3c_1=\frac12(c_2+c_3)$ (as $\cos\frac{8\pi}7=c_3$), so the sum of the products in pairs is also $-\frac12$. Since $c_3=\cos\frac{8\pi}7$, {{ref:thm-dbp}} gives
$$c_1c_2c_3=\frac{\sin\frac{16\pi}7}{8\sin\frac{2\pi}7}=\frac18.$$
By Vieta's formulas $a=\frac12$, $b=-\frac12$, $c=-\frac18$, and $abc=\frac1{32}$: choice (D).`
    },
    "r-amc04": {
      kind: "practice", slug: "2004-amc-12a-21",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The geometric series sums to $\frac1{1-\cos^2\theta}=\frac1{\sin^2\theta}=5$, so $\sin^2\theta=\frac15$ and $\cos2\theta=1-2\sin^2\theta=\frac35$: choice (D).`
    },
    "rp-tri": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that in every triangle $ABC$, $\sin2A+\sin2B+\sin2C=4\sin A\sin B\sin C$.`,
      solution: String.raw`By {{ref:thm-sp}}, $\sin2A+\sin2B=2\sin(A+B)\cos(A-B)=2\sin C\cos(A-B)$, since $A+B=180^\circ-C$. Also $\sin2C=2\sin C\cos C=-2\sin C\cos(A+B)$. So the sum is
$$\begin{aligned}&2\sin C\left[\cos(A-B)-\cos(A+B)\right]\\&\quad=2\sin C\cdot2\sin A\sin B\end{aligned}$$
by {{ref:thm-ps}}. $\square$`
    },
    "ch-aime00": {
      kind: "practice", slug: "2000-aime-ii-15",
      hints: [String.raw`Can $\frac{\sin1^\circ}{\sin k^\circ\sin(k+1)^\circ}$ be written as a difference of two values of one function?`, String.raw`Only every other such difference appears. Which of the remaining terms cancel in pairs?`],
      answer: "1", prompt: "Enter $n$.",
      solution: String.raw`By the third cotangent identity (A2.17.7), $\frac1{\sin k^\circ\sin(k+1)^\circ}=\frac{\cot k^\circ-\cot(k+1)^\circ}{\sin1^\circ}$. So $\sin1^\circ$ times the sum is
$$\begin{aligned}&\sum_{j=45}^{134}(-1)^{j-45}\cot j^\circ\\&\quad=\cot45^\circ-\cot46^\circ+\cot47^\circ\\&\qquad-\dots+\cot133^\circ-\cot134^\circ.\end{aligned}$$
For $46\le j\le134$ the partner $180-j$ is also in the range, with $(j-45)+(135-j)=90$ even, so both terms have the same sign, and $\cot\left(180^\circ-j^\circ\right)=-\cot j^\circ$ makes them cancel ($j=90$ pairs with itself and $\cot90^\circ=0$). Only $\cot45^\circ=1$ remains. So the sum is $\frac1{\sin1^\circ}$ and $n=1$.`
    },
    "ch-aime15": {
      kind: "practice", slug: "2015-aime-ii-13",
      hints: [String.raw`The angles $1,2,\dots,n$ are equally spaced. Is there a closed form for $a_n$?`, String.raw`Written as a difference of cosines, when is $a_n$ negative? Where must $n+\frac12$ lie?`],
      answer: "628", prompt: "Enter the index.",
      solution: String.raw`By {{ref:thm-ap}} with $a=d=1$, $a_n=\dfrac{\sin\frac n2\sin\frac{n+1}2}{\sin\frac12}$, and by {{ref:thm-ps}}
$$a_n=\frac{\cos\frac12-\cos\left(n+\frac12\right)}{2\sin\frac12}.$$
So $a_n<0$ exactly when $\cos\left(n+\frac12\right)>\cos\frac12$, that is, when $n+\frac12$ is within less than $\frac12$ of a multiple $2\pi k$, $k\ge1$: $2\pi k-1<n<2\pi k$. Each such open interval of length $1$ with irrational ends contains exactly one integer, $\lfloor2\pi k\rfloor$. The $100$th is $\lfloor200\pi\rfloor=628$.`
    },
    "ch-mmaths20": {
      kind: "practice", slug: "2020-mmaths-individual-12",
      hints: [String.raw`Which squared sine is $\frac14$? What does a difference of two squared sines become as a product?`, String.raw`Where in this chapter have $\cos\left(60^\circ-x\right)$ and $\cos\left(60^\circ+x\right)$ appeared together?`],
      answer: "216", prompt: "Enter $a+b+n$.",
      solution: String.raw`$p\left(\frac14\right)=\prod\left(\frac14-\sin^2x\right)$ over $x=1^\circ,3^\circ,9^\circ$. By {{ref:thm-ps}},
$$\begin{aligned}\frac14-\sin^2x&=\sin\left(30^\circ+x\right)\sin\left(30^\circ-x\right)\\&=\cos\left(60^\circ-x\right)\cos\left(60^\circ+x\right),\end{aligned}$$
which by the cosine form of {{ref:ex-three}} is $\frac{\cos3x}{4\cos x}$. The product telescopes:
$$p\left(\tfrac14\right)=\frac{\cos3^\circ}{4\cos1^\circ}\cdot\frac{\cos9^\circ}{4\cos3^\circ}\cdot\frac{\cos27^\circ}{4\cos9^\circ}=\frac{\sin63^\circ}{64\sin89^\circ}.$$
So $a=63$, $b=89$, $n=64$ and $a+b+n=216$.`
    },
    "ch-bmt24": {
      kind: "practice", slug: "2024-bmt-algebra-9",
      hints: [String.raw`Of which angle is $\sqrt3$ the cotangent, and of which the tangent? What do the two steps do to such an angle?`, String.raw`What is $a_nb_n$ in terms of a single angle, and how does it change as $n$ grows?`],
      answer: "2sqrt(3)/3-1", prompt: "Enter the exact value.",
      solution: String.raw`If $a=\cot x$ with $0<x<90^\circ$, then $a+\sqrt{1+a^2}=\cot x+\csc x=\frac{1+\cos x}{\sin x}=\cot\frac x2$; if $b=\tan x$, then $\frac b{1+\sqrt{1+b^2}}=\frac{\sin x}{1+\cos x}=\tan\frac x2$ (A2.17.2). So $a_n=\cot\frac{30^\circ}{2^n}$, $b_n=\tan\frac{60^\circ}{2^n}$, and with $y=\frac{30^\circ}{2^n}$,
$$a_nb_n=\frac{\tan2y}{\tan y}=\frac2{1-\tan^2y}.$$
For $n\ge1$, $y\le15^\circ$, and as $n$ grows $y$ decreases to $0$, so $a_nb_n$ decreases strictly toward $2$ without reaching it. The largest value is at $n=1$: $\tan^215^\circ=7-4\sqrt3$, so $a_1b_1=\frac2{4\sqrt3-6}=1+\frac{2\sqrt3}3$. The differences $|a_ib_i-a_jb_j|$ come arbitrarily close to $a_1b_1-2=\frac{2\sqrt3}3-1$ but never reach it, so $M=\frac{2\sqrt3}3-1$.`
    },
    "ch-aime15i": {
      kind: "practice", slug: "2015-aime-i-11",
      hints: [String.raw`Where is $I$ relative to the altitude from $A$? Which right triangle contains $\frac B2$ and the segment $BI$?`, String.raw`How are $\cos B$ and $\cos\frac B2$ related, and what does that say about $AB$ in terms of $BC$?`],
      answer: "108", prompt: "Enter the perimeter.",
      solution: String.raw`Let $BC=a$, $AB=AC=b$, $\theta=\frac B2$, and $M$ the midpoint of $BC$; $I$ lies on $AM$ ({{ref:fig:bisect}}). In the right triangle $BMI$, $\cos\theta=\frac{a/2}8=\frac a{16}$. In the right triangle $BMA$, $\cos B=\frac a{2b}$, and $\cos B=2\cos^2\theta-1=\frac{a^2}{128}-1$, so
$$b=\frac{64a}{a^2-128}.$$
The angle $B$ is acute, so $\cos B>0$, $a^2>128$ and $a\ge12$; and $\cos\theta<1$ gives $a<16$. Of $a=12,13,14,15$, only $a=12$ makes $b$ an integer: $b=\frac{768}{16}=48$. The only triangle has perimeter $12+2\cdot48=108$.

{{fig:bisect}}`
    },
    "chp-dbl": {
      kind: "practice", proof: true,
      hints: [String.raw`What is $(2\cos y-1)(2\cos y+1)$?`],
      problem: String.raw`Prove that if $2\cos x+1\ne0$, then for every $n\ge1$
$$\prod_{k=0}^{n-1}\left(2\cos2^kx-1\right)=\frac{2\cos2^nx+1}{2\cos x+1}.$$`,
      solution: String.raw`For every $y$, by {{ref:thm-dbl}},
$$\begin{aligned}(2\cos y-1)(2\cos y+1)&=4\cos^2y-1\\&=2\cos2y+1.\end{aligned}$$
Use induction on $n$. For $n=1$ this identity with $y=x$ is the claim, after dividing by $2\cos x+1$. If the claim holds for $n$, multiply it by $2\cos2^nx-1$; with $y=2^nx$ the numerator becomes $(2\cos2^nx+1)(2\cos2^nx-1)=2\cos2^{n+1}x+1$, which is the claim for $n+1$. $\square$`
    }
  },
  review: { title: "Review Problems", items: ["r-amc04", "r-ahsme80", "r-smt24", "r-arml09", "r-aime12", "r-hmmt09", "r-aime85", "r-ahsme98", "r-hmmt07", "r-arml19", "r-amc13", "r-amc21s", "rp-tri"] },
  challenge: { title: "Challenge Problems", items: ["ch-bmt24", "ch-mmaths20", "ch-aime00", "ch-aime15i", "ch-aime15", "chp-dbl"] },
  marks: { hard: ["p-lehigh09", "p-duke17", "r-hmmt07", "r-arml19", "r-amc21s", "ch-aime00"], veryHard: ["ch-aime15i", "ch-aime15"] }
};
