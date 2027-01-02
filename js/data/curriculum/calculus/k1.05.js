// Calculus, Chapter K1.5: Exponentials, Logarithms and Trigonometry (calculus/K1.5). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.5.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_05.py; figures by figures/k1_05.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.5"] = {
  title: "Exponentials, Logarithms and Trigonometry",
  opening: { body: String.raw`The equation $2^x=x^2$ has the solutions $x=2$ and $x=4$. Are there others?

Look at the graphs in {{ref:fig:twoexp}}. On the left, where $x$ is negative, $2^x$ rises from nearly $0$ to $1$, while $x^2$ falls from great heights to $0$. So they cross once there, near $-0.77$. That makes three solutions. But are there only two for positive $x$? The curves are close together for a long time, and a picture cannot rule out another crossing far to the right.

{{fig:twoexp}}

In Chapter K1.4 we would compare the derivatives. What is the derivative of $2^x$? Our first definition does not help, because $2^{a+h}$ is not a polynomial in $h$, and it has no "coefficient of $h$".

{{item:c-open}}

The chords from $0$ to $h$ have slopes that settle down near $0.693$ as $h$ gets small. To work with that, we must say exactly what "settle down" means. Section K1.5.1 does this, and it is the only section about limits in the book. Section K1.5.2 differentiates roots and functions inside other functions. Section K1.5.3 explains the number $0.693$ and finds the base for which it becomes $1$. Section K1.5.4 finishes the question about $2^x=x^2$, together with all questions of the kind "which is larger, $a^b$ or $b^a$?" Section K1.5.5 treats sine and cosine, and Section K1.5.6 inverse functions.

### What you need

- The rules for derivatives (K1.1.2 and K1.1.3), and rising and falling (K1.4.2 and K1.4.3).
- Rules for powers and logarithms (A2.2.4 and A2.3.3).
- Angles in radians (A2.16.1), sine and cosine of any angle (A2.16.2), and the addition formulas (A2.16.4 and A2.16.5).` },
  sections: {
    "K1.5.1": { body: String.raw`Look at the fraction
$$q(h)=\frac{\sqrt{9+h}-3}h$$
for small $h$. At $h=0$ it has no value, since it would be $\tfrac00$. But near $0$ there is a clear pattern.

| $h$ | $0.1$ | $0.01$ | $0.001$ | $-0.001$ |
|---|---|---|---|---|
| $q(h)$ | $0.16621$ | $0.16662$ | $0.16666$ | $0.16667$ |

The values seem to settle at $\tfrac16$. To be sure, multiply the numerator and the denominator by $\sqrt{9+h}+3$:
$$q(h)=\frac{(9+h)-9}{h\left(\sqrt{9+h}+3\right)}=\frac1{\sqrt{9+h}+3}.$$
For $h$ near $0$ the last denominator is near $6$. So $q(h)$ is near $\tfrac16$, and you can make it as near as you like by taking $h$ small enough.

:::definition def-limit | Limit | limit; $\lim_{h\to0}$
We say that $f(h)$ has the __limit__ $L$ as $h$ goes to $0$, and write
$$\lim_{h\to0}f(h)=L,$$
if $f(h)$ gets as close to $L$ as you want, and stays that close, for all $h\ne0$ that are close enough to $0$.
:::

The same words work for $x$ going to another number $a$. We also write $n\to\infty$ when $n$ grows without end. Then $f(n)$ must be as close to $L$ as you want for all $n$ that are large enough.

Notice two things. First, the value at $h=0$ plays no part. It may be missing, as here. Second, the word "stays" matters. Coming close to $L$ now and then is not enough.

{{item:c-value}}

### When there is no limit

As $h$ goes to $0$, the values of $\tfrac1h$ grow past every bound, so they do not stay near any number. The fraction $\tfrac{|h|}h$ is $1$ for $h>0$ and $-1$ for $h\lt0$. Both kinds of $h$ come as close to $0$ as you want, so no single $L$ works. This is the corner of $|x|$ from Section K1.1.1 again.

### Working with limits

:::theorem thm-limrules | Rules for limits | limit rules; squeeze
If $f$ has the limit $L$ and $g$ has the limit $M$, then $f+g$ has the limit $L+M$, $fg$ has the limit $LM$, and $\tfrac fg$ has the limit $\tfrac LM$ if $M\ne0$.

__Squeeze.__ If $f$ and $g$ have the same limit $L$, and $u$ always lies between them, then $u$ has the limit $L$ too.
:::

These rules say what you would expect. If one number is almost $L$ and another is almost $M$, then their sum is almost $L+M$, and so on. We do not prove them. Only the case $\tfrac00$ needs work. There the rule for quotients says nothing, and we first have to cancel or to rewrite.

{{item:ex-inf}}

### The derivative of any function

:::definition def-derlim | The derivative as a limit | derivative; differentiable
The __derivative__ of $f$ at $a$ is
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h,$$
if this limit exists.
:::

For a polynomial this agrees with the old definition, because there the fraction is $P'(a)+hR(h)$. The table and the calculation at the start of this section say that the function $\sqrt x$ has the derivative $\tfrac16$ at $9$.

If $f$ has a derivative at $a$, then the graph has no gap there, and $f$ is continuous at $a$, since $f(a+h)-f(a)=h\cdot\tfrac{f(a+h)-f(a)}h$ goes to $0\cdot f'(a)=0$.

The rules for sums, products and quotients hold for all functions that have derivatives. For the product, split the change into two steps:
$$\begin{aligned}&f(a+h)g(a+h)-f(a)g(a)\\&\quad=f(a+h)\bigl(g(a+h)-g(a)\bigr)\\&\qquad+g(a)\bigl(f(a+h)-f(a)\bigr).\end{aligned}$$
Divide by $h$ and let $h$ go to $0$. The first part goes to $f(a)g'(a)$ and the second to $g(a)f'(a)$. The quotient rule follows in the same way.

### Practice

{{item:p-lim1}}

{{item:p-lim2}}

{{item:p-lim3}}

{{item:p-lim4}}` },
    "K1.5.2": { body: String.raw`What is the derivative of $\sqrt{x^2+9}$? One function sits inside another. In Section K1.1.2 we saw that $P(x)^n$ has the derivative $nP(x)^{n-1}P'(x)$. The factor $P'(x)$ tells how fast the inside changes, and the rest tells how fast the outside reacts. This is the general rule.

:::theorem thm-chain | Chain rule | chain rule; function of a function
If $g$ has a derivative at $a$ and $f$ has a derivative at $g(a)$, then the function $f(g(x))$ has at $a$ the derivative
$$f'\bigl(g(a)\bigr)\cdot g'(a).$$
:::

__Proof.__ Write $b=g(a)$. That $f$ has the derivative $f'(b)$ means
$$f(b+k)-f(b)=\bigl(f'(b)+r(k)\bigr)k,$$
where $r(k)$ goes to $0$ as $k$ goes to $0$. Take $k=g(a+h)-g(a)$, the change of the inside, and divide by $h$:
$$\begin{aligned}&\frac{f(g(a+h))-f(g(a))}h\\&\quad=\bigl(f'(b)+r(k)\bigr)\cdot\frac{g(a+h)-g(a)}h.\end{aligned}$$
As $h$ goes to $0$, so does $k$. So the right side goes to $f'(b)\cdot g'(a)$. $\square$

Think of gears. If the inside moves $3$ times as fast as $x$, and the outside moves $5$ times as fast as the inside, then the outside moves $15$ times as fast as $x$.

{{item:c-chain}}

### Fractional powers

For the square root, the conjugate gave the derivative at $9$. The same calculation at any $a>0$ gives $\tfrac1{2\sqrt a}$. Written with powers, $x^{1/2}$ has the derivative $\tfrac12x^{-1/2}$. That is the power rule again, with the exponent $\tfrac12$.

:::theorem thm-fracpower | Power rule for fractional exponents | derivative of $\sqrt x$; power rule
For $x>0$ and every fraction $r$, the derivative of $x^r$ is $rx^{r-1}$. In particular, $\sqrt x$ has the derivative $\dfrac1{2\sqrt x}$.
:::

__Proof.__ Let $n$ be a positive whole number. Put $b=a^{1/n}$ and $u=(a+h)^{1/n}$. Then $h=u^n-b^n$, and the slope of the chord is
$$\frac{u-b}{u^n-b^n}=\frac1{u^{n-1}+u^{n-2}b+\cdots+b^{n-1}}.$$
As $h$ goes to $0$, $u$ goes to $b$, and the fraction goes to $\tfrac1{nb^{n-1}}=\tfrac1na^{\frac1n-1}$. So the rule holds for $r=\tfrac1n$. For $r=\tfrac mn$ write $x^r=\left(x^{1/n}\right)^m$ and use the chain rule:
$$m\left(x^{1/n}\right)^{m-1}\cdot\tfrac1nx^{\frac1n-1}=\tfrac mnx^{\frac mn-1}.\ \square$$

Now the first question is quick. $\sqrt{x^2+9}$ has the derivative
$$\frac1{2\sqrt{x^2+9}}\cdot2x=\frac x{\sqrt{x^2+9}}.$$

{{item:ex-ahsme69}}

### Curves that are not graphs

The circle $x^2+y^2=25$ is not the graph of one function. But near the point $(3,4)$ the curve is a graph, $y=\sqrt{25-x^2}$. We do not even need this formula. Think of $y$ as a function of $x$ and take the derivative of both sides of the equation. By the chain rule $y^2$ gives $2y\cdot y'$:
$$2x+2yy'=0,\qquad\text{so}\qquad y'=-\frac xy.$$
At $(3,4)$ the slope is $-\tfrac34$. The radius to $(3,4)$ has the slope $\tfrac43$, and the tangent is perpendicular to it, as it should be.

This is called __implicit differentiation__. It works wherever you can solve for $y'$.

{{item:ex-folium}}

{{item:c-vertical}}

### Practice

{{item:p-root}}

{{item:p-col07}}

{{item:p-implicit}}

{{item:p-astroid}}

{{item:p-compose}}` },
    "K1.5.3": { body: String.raw`Let $a>0$. For $f(x)=a^x$ the slope of a chord is
$$\frac{a^{x+h}-a^x}h=a^x\cdot\frac{a^h-1}h.$$
The height $a^x$ comes out as a factor. What is left does not contain $x$ at all. So everything depends on one number, the slope at $x=0$.

| $h$ | $0.1$ | $0.01$ | $0.001$ |
|---|---|---|---|
| $\tfrac{2^h-1}h$ | $0.718$ | $0.696$ | $0.693$ |
| $\tfrac{3^h-1}h$ | $1.161$ | $1.105$ | $1.099$ |

We take it as known that these limits exist. So $2^x$ has the slope $0.693\ldots$ at $0$, and $3^x$ has the slope $1.098\ldots$. Somewhere between $2$ and $3$ there should be a base with the slope exactly $1$. There is: if $2^x$ has the slope $k$ at $0$, then $2^{x/k}$ has the slope $\tfrac1k\cdot k=1$ by the chain rule. Its base is $2^{1/k}\approx2.718$.

:::definition def-e | The number e and the natural logarithm | e; $\ln x$; natural logarithm
The number $e=2.71828\ldots$ is the base for which $e^x$ has the slope $1$ at $x=0$. The logarithm with base $e$ is written $\ln x$ and is called the __natural logarithm__.
:::

With this base the factor is $1$, and we get the simplest rule of all.

:::theorem thm-exp | Exponentials and logarithms | derivative of $e^x$; derivative of $\ln x$; derivative of $a^x$
- The derivative of $e^x$ is $e^x$.
- The derivative of $\ln x$, for $x>0$, is $\tfrac1x$.
- The derivative of $a^x$ is $a^x\ln a$.
:::

__Proof.__ The first rule is the definition of $e$ together with the calculation for chords.

For the third, $a^x=e^{x\ln a}$, and the chain rule gives $e^{x\ln a}\cdot\ln a$.

For the second, take $x>0$ and a small $h$. Let $u=\ln(x+h)$ and $v=\ln x$. Then $x+h=e^u$ and $x=e^v$, so the slope of the chord is
$$\frac{\ln(x+h)-\ln x}h=\frac{u-v}{e^u-e^v}.$$
This is $1$ divided by the slope of a chord of $e^x$. As $h$ goes to $0$, $u$ goes to $v$. So the limit is $\tfrac1{e^v}=\tfrac1x$. $\square$

So the mysterious $0.693\ldots$ is $\ln2$, and $1.098\ldots$ is $\ln3$. Also, the power rule now holds for every real exponent, because $x^r=e^{r\ln x}$ has the derivative $x^r\cdot\tfrac rx=rx^{r-1}$.

{{item:c-twox}}

### A line under the curve

{{item:ex-col10}}

This inequality is worth keeping. {{ref:fig:under}} shows it together with its mirror image.

:::theorem thm-expline | Two inequalities for e^x and ln x | $e^x\ge1+x$; $\ln x\le x-1$
For every real $x$,
$$e^x\ge1+x,$$
with equality only at $x=0$. For every $x>0$,
$$\ln x\le x-1,$$
with equality only at $x=1$.
:::

__Proof.__ The first part is the end of the last Example. For the second, put $x-1$ in place of $x$ in the first part. This gives $e^{x-1}\ge x$. Take logarithms. $\square$

{{fig:under}}

For the same reason $\ln(1+h)$ is about $h$ when $h$ is small, because $\ln x$ has the slope $1$ at $x=1$. This explains a famous limit:
$$\ln\left(1+\tfrac1n\right)^n=n\ln\left(1+\tfrac1n\right)=\frac{\ln\left(1+\frac1n\right)-\ln1}{\frac1n}.$$
The right side is the slope of a chord of $\ln x$ at $x=1$, so it goes to $1$. Therefore $\left(1+\tfrac1n\right)^n$ goes to $e$. In the same way, $\left(1+\tfrac cn\right)^n$ goes to $e^c$.

### Counting solutions

The method of Section K1.4.4 works for the new functions too: find the turning points and compare heights.

{{item:ex-col13}}

{{item:ex-amc21}}

### Practice

{{item:p-col12}}

{{item:p-prodexp}}

{{item:p-tangentlog}}

{{item:p-ints}}

{{item:p-compound}}

{{item:p-poly-exp}}` },
    "K1.5.4": { body: String.raw`Which is larger, $99^{100}$ or $100^{99}$? Both are far too large to compute. Logarithms turn the question into one about a single function. For positive $a$ and $b$,
$$a^b>b^a\iff b\ln a>a\ln b\iff\frac{\ln a}a>\frac{\ln b}b.$$
Now each side contains only one of the numbers. So we need to know where $f(x)=\tfrac{\ln x}x$ rises and where it falls. By the quotient rule
$$f'(x)=\frac{\frac1x\cdot x-\ln x\cdot1}{x^2}=\frac{1-\ln x}{x^2}.$$
This is positive for $x\lt e$ and negative for $x>e$.

:::theorem thm-abba | Comparing $a^b$ and $b^a$ | $a^b$ and $b^a$; $x^{1/x}$
The function $\tfrac{\ln x}x$, and with it $x^{1/x}=e^{\frac{\ln x}x}$, rises for $0\lt x\le e$ and falls for $x\ge e$. Its highest value is $\tfrac1e$, at $x=e$.

So if $e\le a\lt b$, then $a^b>b^a$. The smaller base with the larger exponent wins.
:::

So $99^{100}>100^{99}$, and it is not close: dividing by $99^{99}$ leaves $99$ on the left and $\left(1+\tfrac1{99}\right)^{99}\approx2.7$ on the right.

{{fig:lnx}}

{{ref:fig:lnx}} shows the curve. For $x>1$ it stays positive and sinks toward $0$. To see that, use $\ln x=2\ln\sqrt x\lt2\sqrt x$, so that $\tfrac{\ln x}x\lt\tfrac2{\sqrt x}$.

{{item:ex-ahsme72}}

{{item:c-epi}}

### Equal powers

{{item:ex-pairs}}

{{item:ex-pumac10}}

### The best way to split a sum

{{item:ex-split}}

With whole numbers as parts you cannot take $e$, and the best part is $3$. That is the reason behind the well-known rule "use as many threes as possible".

### Practice

{{item:p-umd05}}

{{item:p-col11}}

{{item:p-col09}}

{{item:p-utah13}}

{{item:p-count-log}}

{{item:p-xx}}` },
    "K1.5.5": { body: String.raw`For sine we need one basic limit again, the slope at $x=0$. It comes from a picture.

{{fig:areas}}

In {{ref:fig:areas}} the circle has radius $1$ and the angle is $h$ in radians. Compare three areas: the triangle $OAP$, the slice of the disk, and the large triangle $OAT$. Their heights over $OA$ give
$$\tfrac12\sin h\lt\tfrac12h\lt\tfrac12\tan h.$$
The middle one is $\tfrac12h$ because the whole disk, with the angle $2\pi$, has the area $\pi$. Divide by $\tfrac12\sin h$ and take reciprocals:
$$\cos h\lt\frac{\sin h}h\lt1.$$
As $h$ goes to $0$, $\cos h$ goes to $1$. By the squeeze, $\tfrac{\sin h}h$ goes to $1$. Negative $h$ give the same values. For the cosine,
$$\frac{\cos h-1}h=\frac{\cos^2h-1}{h(\cos h+1)}=-\frac{\sin h}h\cdot\frac{\sin h}{\cos h+1},$$
which goes to $-1\cdot\tfrac02=0$.

:::theorem thm-trig | Sine, cosine and tangent | derivative of $\sin x$; derivative of $\cos x$; derivative of $\tan x$
With $x$ in radians,
- the derivative of $\sin x$ is $\cos x$,
- the derivative of $\cos x$ is $-\sin x$,
- the derivative of $\tan x$ is $\dfrac1{\cos^2x}=1+\tan^2x$.
:::

__Proof.__ The addition formula gives
$$\frac{\sin(x+h)-\sin x}h=\sin x\cdot\frac{\cos h-1}h+\cos x\cdot\frac{\sin h}h.$$
This goes to $\sin x\cdot0+\cos x\cdot1$. For the cosine, write $\cos x=\sin\left(\tfrac\pi2-x\right)$ and use the chain rule: the derivative is $-\cos\left(\tfrac\pi2-x\right)=-\sin x$. For $\tan x=\tfrac{\sin x}{\cos x}$ the quotient rule gives $\tfrac{\cos^2x+\sin^2x}{\cos^2x}$. $\square$

The area comparison also gives an inequality that is useful by itself: $\sin x\lt x\lt\tan x$ for $0\lt x\lt\tfrac\pi2$.

{{item:c-degrees}}

### Counting crossings

{{item:ex-ahsme81}}

{{item:ex-hmmt12}}

### Touching or crossing

{{item:ex-aime25}}

### Practice

{{item:p-col11t}}

{{item:p-sinlim}}

{{item:p-sinkx}}

{{item:p-level-trig}}

{{item:p-sincube}}` },
    "K1.5.6": { body: String.raw`Many inverse functions have no formula. The function $f(x)=x+e^x$ rises on the whole line, so it has an inverse, but you cannot solve $x+e^x=y$ for $x$. You can still find the slope of the inverse.

The graph of the inverse is the mirror image of the graph of $f$ in the line $y=x$. The mirror swaps "right" and "up". So a tangent with slope $m$ becomes a tangent with slope $\tfrac1m$.

{{fig:mirror}}

:::theorem thm-inverse | The slope of an inverse function | derivative of an inverse function; derivative of arctan
Let $g$ be the inverse of $f$, and let $f(a)=b$ with $f'(a)\ne0$. Then
$$g'(b)=\frac1{f'(a)}.$$
:::

__Proof.__ Take a chord of $g$ from $b$ to a point $b+k$ near it. Let $a+h=g(b+k)$. Then $f(a+h)=b+k$, and the slope of the chord is $\tfrac hk=\tfrac h{f(a+h)-f(a)}$. This is $1$ divided by the slope of a chord of $f$. As $k$ goes to $0$, so does $h$, and the limit is $\tfrac1{f'(a)}$. $\square$

Take care with the two places. The slope of $g$ at $b$ uses the slope of $f$ at $a$, not at $b$. In {{ref:fig:mirror}} the point $(a,b)$ goes to $(b,a)$.

{{item:ex-col19}}

For $\arctan x$, the inverse of the tangent, the theorem gives $\dfrac1{1+\tan^2a}$ with $\tan a=x$. So the derivative of $\arctan x$ is $\dfrac1{1+x^2}$.

### Logarithms turn products into sums

By the chain rule, $\ln f(x)$ has the derivative $\dfrac{f'(x)}{f(x)}$. This is the fraction from Chapter K1.3, and now its name makes sense: it is the derivative of the logarithm. For a product, the logarithm is a sum, and so the fraction is a sum too.

{{item:ex-longprod}}

{{item:ex-xtox}}

### Derivative zero means constant

:::theorem thm-const | Functions with the same derivative | constant function; same derivative
If $f'(x)=0$ on an interval, then $f$ is constant there. If $f'(x)=g'(x)$ on an interval, then $f(x)=g(x)+c$ with a constant $c$.
:::

__Proof.__ By the mean value theorem of Section K1.4.1, $f(b)-f(a)=(b-a)f'(t)=0$ for all $a$ and $b$ in the interval, where $t$ is some number between them. For the second part use the first for $f-g$. $\square$

So the derivative and one value determine a function. Here is how this proves an identity.

{{item:ex-arctan}}

{{item:c-const}}

### Practice

{{item:p-col13i}}

{{item:p-inv5}}

{{item:p-logprod}}

{{item:p-recover}}

{{item:p-growth}}` },
  },
  close: { body: String.raw`### What this chapter established

- A limit is a number that the values come as close to as you want and stay close to. The derivative of any function is the limit of the slopes of chords (K1.5.1).
- The chain rule multiplies the outer derivative, taken at the inside value, by the inner derivative. The power rule holds for all real exponents (K1.5.2, K1.5.3).
- $e^x$ is its own derivative, and $\ln x$ has the derivative $\tfrac1x$. So $e^x\ge1+x$ and $\ln x\le x-1$ (K1.5.3).
- $\tfrac{\ln x}x$ rises until $e$ and then falls, which decides between $a^b$ and $b^a$ (K1.5.4).
- In radians, sine has the derivative cosine, and cosine has the derivative minus sine (K1.5.5).
- The slope of the inverse at $b$ is $1$ divided by the slope of $f$ at the matching $a$. A function with derivative $0$ on an interval is constant (K1.5.6).

### Signals to look for

- "Arbitrarily close" or "approaches" with a fraction of the form $\tfrac00$: read it as the slope of a chord, or cancel.
- The unknown is in a base and in an exponent: take logarithms, and put everything with $x$ on one side.
- Two numbers of the form $a^b$ and $b^a$: compare $\tfrac{\ln a}a$ and $\tfrac{\ln b}b$.
- An exponential meets a polynomial, or a sine meets a line: count by the turning points of the difference, one piece at a time.
- "Tangent to the axis": the function and its derivative are both $0$.
- The graph of a function is reflected in $y=x$: slopes turn into their reciprocals.

### Where this goes next

The next chapter looks for the largest and smallest values of a quantity. The derivatives of square roots from Section K1.5.2 are its most important tool, because lengths are square roots. Chapter K1.7 uses the lines under $e^x$ and over $\ln x$ for estimates. In Chapter K1.9 the number $e$ comes back as a sum.

### Reference cards

- [[derivative-rules]] The derivative of every function in this chapter, in one table
- [[comparing-ab-ba]] Which of $a^b$ and $b^a$ is larger
- [[take-logs-linearize]] Taking logarithms to bring exponents down
- [[logarithmic-derivative]] The derivative of the logarithm, and its use for roots of polynomials
- [[rise-and-fall-counting]] Counting solutions with turning points` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`We can still find the slope of a chord. What is the slope of the chord of $y=2^x$ from $x=0$ to $x=1$?`,
      answer: "1",
      solution: String.raw`The heights are $1$ and $2$, so the slope is $\tfrac{2-1}{1-0}=1$. For the chord from $0$ to $0.01$ the slope is already smaller, about $0.696$.`,
    },
    "c-value": {
      kind: "checkpoint",
      q: String.raw`Let $f(h)=\dfrac{h^2+5h}h$ for $h\ne0$, and let $f(0)=8$. What is $\displaystyle\lim_{h\to0}f(h)$?`,
      choices: [String.raw`$0$, because the numerator goes to $0$`, String.raw`$5$`, String.raw`$8$, because $f(0)=8$`, String.raw`There is no limit, because $f(0)$ does not fit.`],
      answer: "B",
      solution: String.raw`For $h\ne0$ we have $f(h)=h+5$, and this is as close to $5$ as you want for small $h$. Choice (C) uses the value at $0$, which the definition leaves out. Choice (A) forgets that the denominator goes to $0$ as well.`,
    },
    "ex-inf": {
      kind: "example",
      title: String.raw`A limit at infinity`,
      problem: String.raw`What does $\sqrt{n^2+6n}-n$ approach as $n\to\infty$?`,
      solution: String.raw`Both terms grow without end, so this is a race that needs a closer look. Multiply and divide by the sum:
$$\sqrt{n^2+6n}-n=\frac{6n}{\sqrt{n^2+6n}+n}=\frac6{\sqrt{1+\frac6n}+1}.$$
In the last step we divided by $n$. Now $\tfrac6n$ goes to $0$, so the limit is $\tfrac62=3$.

This makes sense. $(n+3)^2=n^2+6n+9$, so for large $n$ the root is almost $n+3$.`,
    },
    "p-lim1": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{x\to3}\frac{x^2-9}{x^2-4x+3}$.`,
      answer: "3",
      solution: String.raw`Both parts are $0$ at $x=3$, so both contain the factor $x-3$:
$$\frac{(x-3)(x+3)}{(x-3)(x-1)}=\frac{x+3}{x-1},$$
which goes to $\tfrac62=3$.`,
    },
    "p-lim2": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{n\to\infty}\frac{(2n+1)^3}{4n^3+5n}$.`,
      answer: "2",
      solution: String.raw`Divide the numerator and the denominator by $n^3$. The fraction becomes $\dfrac{\left(2+\frac1n\right)^3}{4+\frac5{n^2}}$, which goes to $\tfrac84=2$.`,
    },
    "p-lim3": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{h\to0}\frac{(2+h)^{10}-2^{10}}{h}$.`,
      answer: "5120",
      solution: String.raw`This is the derivative of $x^{10}$ at $2$ by definition. So the limit is $10\cdot2^9=5120$.`,
    },
    "p-lim4": {
      kind: "practice",
      problem: String.raw`The function $f$ has the derivative $f'(1)=6$. Find $\displaystyle\lim_{h\to0}\frac{f(1+2h)-f(1-h)}h$.`,
      answer: "18",
      solution: String.raw`Put $f(1)$ in the middle and split the fraction:
$$2\cdot\frac{f(1+2h)-f(1)}{2h}+\frac{f(1-h)-f(1)}{-h}.$$
Each of the two fractions is the slope of a chord that closes up at $1$. So the limit is $2\cdot6+6=18$.`,
    },
    "c-chain": {
      kind: "checkpoint",
      q: String.raw`The functions $f$ and $g$ have $g(1)=4$, $g'(1)=3$, $f'(1)=2$, $f'(3)=7$ and $f'(4)=5$. What is the derivative of $f(g(x))$ at $x=1$?`,
      choices: [String.raw`$5$`, String.raw`$6$`, String.raw`$7$`, String.raw`$15$`],
      answer: "D",
      solution: String.raw`The inside has the value $4$ there, so the outside reacts with $f'(4)=5$. The inside changes with $g'(1)=3$. The product is $15$.

Choice (A) forgets the inner derivative. Choice (B) takes $f'$ at $1$ instead of at $g(1)$. Choice (C) is $f'(g'(1))$, which means nothing here.`,
    },
    "ex-ahsme69": {
      kind: "example",
      slug: "1969-ahsme-35",
      title: String.raw`Arbitrarily close, in 1969`,
      solution: String.raw`The left end of the intersection satisfies $x^2-6=m$ with $x\lt0$. So $L(m)=-\sqrt{6+m}$, and by the chain rule $L'(m)=-\dfrac1{2\sqrt{6+m}}$.

The fraction $r$ compares the values at $-m$ and at $m$. Put $L(0)$ in the middle:
$$r=-\frac{L(-m)-L(0)}{-m}-\frac{L(m)-L(0)}m.$$
Both fractions go to $L'(0)$. So $r$ goes to
$$-2L'(0)=\frac1{\sqrt6},$$
and the answer is (B).`,
    },
    "ex-folium": {
      kind: "example",
      title: String.raw`The slope without solving for y`,
      problem: String.raw`The curve $x^3+y^3=9xy$ passes through $(2,4)$. Find the slope of its tangent there.`,
      solution: String.raw`Check the point: $8+64=72=9\cdot2\cdot4$. Solving the equation for $y$ would be painful. Take derivatives on both sides, with the product rule on the right:
$$3x^2+3y^2y'=9y+9xy'.$$
At $(2,4)$ this is $12+48y'=36+18y'$, so $30y'=24$ and $y'=\tfrac45$.`,
    },
    "c-vertical": {
      kind: "checkpoint",
      q: String.raw`At which point of the circle $x^2+y^2=25$ does the formula $y'=-\tfrac xy$ fail?`,
      choices: [String.raw`At $(0,5)$`, String.raw`At $(5,0)$`, String.raw`At $(3,-4)$`, String.raw`Nowhere`],
      answer: "B",
      solution: String.raw`At $(5,0)$ we would divide by $0$. The tangent is vertical there, and near this point the curve is not the graph of a function of $x$. At $(0,5)$ the slope is simply $0$.`,
    },
    "p-root": {
      kind: "practice",
      problem: String.raw`Find the slope of $y=\sqrt{3x^2+4}$ at $x=2$.`,
      answer: "3/2",
      solution: String.raw`The derivative is $\dfrac{6x}{2\sqrt{3x^2+4}}=\dfrac{3x}{\sqrt{3x^2+4}}$. At $x=2$ this is $\tfrac64=\tfrac32$.`,
    },
    "p-col07": {
      kind: "practice",
      slug: "2007-columbus-state-tournament-43",
      answer: "D",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`By {{ref:thm-chain}} $P'(0)=f'(g(0))\cdot g'(0)$. The graph of $g$ passes through $(0,1)$ with the slope $\tfrac12$. So we need the slope of $f$ at $x=1$, not at $0$. Near $x=1$ the graph of $f$ falls about $2$ for each $1$ to the right, so $f'(1)\approx-2$. The product is $-1$, choice (D).`,
    },
    "p-implicit": {
      kind: "practice",
      problem: String.raw`Find the slope of the tangent to the curve $x^2-xy+2y^2=8$ at the point $(3,1)$.`,
      answer: "-5",
      solution: String.raw`Check the point: $9-3+2=8$. Taking derivatives gives $2x-y-xy'+4yy'=0$. At $(3,1)$ this is $5-3y'+4y'=0$. So $y'=-5$.`,
    },
    "p-astroid": {
      kind: "practice",
      problem: String.raw`The tangent to the curve $\sqrt x+\sqrt y=6$ at the point $(4,16)$ meets the axes at $(a,0)$ and $(0,b)$. Find $a+b$.`,
      answer: "36",
      solution: String.raw`Derivatives: $\dfrac1{2\sqrt x}+\dfrac{y'}{2\sqrt y}=0$, so $y'=-\dfrac{\sqrt y}{\sqrt x}=-2$. The tangent is $y=16-2(x-4)=24-2x$. It meets the axes at $(12,0)$ and $(0,24)$, and $a+b=36$.

The sum is $36$ for every tangent of this curve. At $(s,t)$ the intercepts are $\sqrt s\cdot6$ and $\sqrt t\cdot6$.`,
    },
    "p-compose": {
      kind: "practice",
      problem: String.raw`Let $f(x)=x^2-3x+4$. Find the derivative of $f(f(f(x)))$ at $x=2$.`,
      answer: "1",
      hints: [String.raw`What is $f(2)$?`],
      solution: String.raw`Since $f(2)=2$, every inside value is $2$. By the chain rule, used twice, the derivative is $f'(2)\cdot f'(2)\cdot f'(2)$. And $f'(2)=2\cdot2-3=1$. So the answer is $1$.`,
    },
    "c-twox": {
      kind: "checkpoint",
      q: String.raw`What is the derivative of $2^x$?`,
      choices: [String.raw`$x\cdot2^{x-1}$`, String.raw`$2^x$`, String.raw`$2^x\ln2$`, String.raw`$\dfrac{2^x}{\ln2}$`],
      answer: "C",
      solution: String.raw`This is the rule for $a^x$ with $a=2$. Choice (A) uses the power rule, but that rule is for a fixed exponent and a variable base, such as $x^2$. Here it is the other way round. Choice (B) would be right only for the base $e$.`,
    },
    "ex-col10": {
      kind: "example",
      slug: "2010-columbus-state-tournament-41",
      title: String.raw`The only base that works`,
      solution: String.raw`At $x=0$ both sides are equal to $1$. So the difference $a^x-x-1$ is $0$ at $x=0$ and never negative. Therefore it has a lowest point at $0$, and its derivative $a^x\ln a-1$ must be $0$ there. This gives $\ln a=1$, so $a=e$.

Does $e$ really work? Let $d(x)=e^x-x-1$. Its derivative $e^x-1$ is negative for $x\lt0$ and positive for $x>0$. So $d$ falls until $0$ and rises after it, and $d(x)\ge d(0)=0$. The answer is (B).`,
    },
    "ex-col13": {
      kind: "example",
      slug: "2013-columbus-state-tournament-43",
      title: String.raw`One solution means the lowest point`,
      solution: String.raw`Write the equation as $f(x)=a$ with $f(x)=9x^3-\ln x$ for $x>0$. The derivative is
$$f'(x)=27x^2-\frac1x.$$
It is negative for $x^3\lt\tfrac1{27}$ and positive for $x^3>\tfrac1{27}$. So $f$ falls until $x=\tfrac13$ and rises after it. Near $0$ and for large $x$ the function is as large as you want. So every height over the lowest one is taken twice, and the lowest one exactly once. Therefore
$$a=f\left(\tfrac13\right)=\tfrac13+\ln3,$$
and $10e^{a-\frac13}=10e^{\ln3}=30$. The answer is (E).`,
    },
    "ex-amc21": {
      kind: "example",
      slug: "2021-spring-amc-12b-21",
      title: String.raw`Two logarithms, then one derivative`,
      solution: String.raw`The unknown is in the base and high up in an exponent. Take logarithms with base $2$:
$$2^{\sqrt2}\log_2x=2^x\cdot\log_2\sqrt2=2^{x-1}.$$
The right side is positive, so $x>1$. Take $\log_2$ again:
$$\sqrt2+\log_2(\log_2x)=x-1.$$
One solution is visible: $x=\sqrt2$, since $\log_2(\log_2\sqrt2)=\log_2\tfrac12=-1$. Are there others? Let
$$g(x)=x-1-\sqrt2-\log_2(\log_2x)\qquad(x>1).$$
By the chain rule its derivative is
$$g'(x)=1-\frac1{\ln2}\cdot\frac1{x\ln x}.$$
Here $x\ln x$ rises for $x>1$, from $0$ to as large as you want. So $g'$ is first negative and then positive, and $g$ falls once and then rises. It has at most two roots.

Now look at a few heights: $g(\sqrt2)=0$, $g(2)=1-\sqrt2\lt0$ and $g(4)=2-\sqrt2>0$. So there is exactly one other root, and it lies between $2$ and $4$. The sum $S$ is between $\sqrt2+2$ and $\sqrt2+4$, that is, between $3.4$ and $5.5$. The answer is (D).`,
    },
    "p-col12": {
      kind: "practice",
      slug: "2012-columbus-state-tournament-38",
      answer: "D",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The $y$-intercept is at $x=0$. The derivative $a^x\ln a$ has the value $\ln a$ there. It is $1$ for $a=e$, choice (d). This is just our definition of $e$.`,
    },
    "p-prodexp": {
      kind: "practice",
      problem: String.raw`The function $f(x)=x^2e^{-x}$ has a local maximum at $x=m$. Find $m$.`,
      answer: "2",
      solution: String.raw`By the product rule and the chain rule, $f'(x)=2xe^{-x}-x^2e^{-x}=x(2-x)e^{-x}$. The factor $e^{-x}$ is always positive. So the sign of $f'$ is that of $x(2-x)$, which changes from positive to negative at $x=2$.`,
    },
    "p-tangentlog": {
      kind: "practice",
      problem: String.raw`The line $y=kx$ is tangent to the curve $y=\ln x$. Find $k$.`,
      answer: "1/e",
      solution: String.raw`Let the point of tangency be $x=t$. The slopes give $k=\tfrac1t$ and the heights give $kt=\ln t$. So $\ln t=1$, $t=e$ and $k=\tfrac1e$.`,
    },
    "p-ints": {
      kind: "practice",
      problem: String.raw`How many whole numbers $k$ from $-10$ to $10$ are there for which $e^x=x+k$ has exactly two real solutions?`,
      answer: "9",
      solution: String.raw`Let $f(x)=e^x-x$. It falls until $x=0$, where its height is $1$, and then it rises. It is as large as you want on both sides. So $f(x)=k$ has exactly two solutions for $k>1$. These are $k=2,3,\dots,10$, which is $9$ numbers.`,
    },
    "p-compound": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{n\to\infty}\ln\left(1+\frac3n\right)^{2n}$.`,
      answer: "6",
      solution: String.raw`$\left(1+\tfrac3n\right)^n$ goes to $e^3$, so its square goes to $e^6$. The logarithm goes to $6$.`,
    },
    "p-poly-exp": {
      kind: "practice",
      problem: String.raw`How many real solutions does $e^x=1+x+\dfrac{x^2}2$ have?`,
      answer: "1",
      hints: [String.raw`What does the derivative of the difference look like, compared with $e^x\ge1+x$?`],
      solution: String.raw`Let $d(x)=e^x-1-x-\tfrac{x^2}2$. Its derivative is $e^x-1-x$, which is $0$ only at $x=0$ and positive everywhere else, by {{ref:thm-expline}}. So $d$ rises on the whole line, and it takes the value $0$ only once, at $x=0$.`,
    },
    "ex-ahsme72": {
      kind: "example",
      slug: "1972-ahsme-5",
      title: String.raw`Four roots in order`,
      solution: String.raw`These are values of $x^{1/x}$ at $2$, $3$, $8$ and $9$. For $x\ge e$ the function falls, so $3^{1/3}>8^{1/8}>9^{1/9}$. Only $2$ is on the other side of $e$. But $2^{1/2}=4^{1/4}$, and $4$ is on the falling side, between $3$ and $8$. So
$$3^{1/3}>4^{1/4}=2^{1/2}>8^{1/8}>9^{1/9},$$
and the answer is (A).`,
    },
    "c-epi": {
      kind: "checkpoint",
      q: String.raw`Which statement is true? Here $\pi\approx3.14$.`,
      choices: [String.raw`$e^\pi>\pi^e$, and $2^\pi>\pi^2$`, String.raw`$e^\pi>\pi^e$, but $2^\pi\lt\pi^2$`, String.raw`$e^\pi\lt\pi^e$, but $2^\pi>\pi^2$`, String.raw`$e^\pi\lt\pi^e$, and $2^\pi\lt\pi^2$`],
      answer: "B",
      solution: String.raw`The value of $x^{1/x}$ at $e$ is the largest of all, so $e^{1/e}>\pi^{1/\pi}$ and $e^\pi>\pi^e$. For $2$ and $\pi$ move to the falling side: $2^{1/2}=4^{1/4}\lt\pi^{1/\pi}$, because $\pi\lt4$. So $2^\pi\lt\pi^2$. The rule "the smaller base wins" needs both numbers to be at least $e$.`,
    },
    "ex-pairs": {
      kind: "example",
      title: String.raw`The only pair of whole numbers`,
      problem: String.raw`Find all pairs of whole numbers $1\le a\lt b$ with $a^b=b^a$.`,
      solution: String.raw`We need $\tfrac{\ln a}a=\tfrac{\ln b}b$. The function first rises and then falls, so two different numbers with the same value lie on different sides of $e$. So $a$ is $1$ or $2$. For $a=1$ the value is $0$, and no $b>1$ has the value $0$. For $a=2$ we know a partner, $b=4$, and on the falling side there can be only one. So $2^4=4^2$ is the only pair.`,
    },
    "ex-pumac10": {
      kind: "example",
      slug: "2010-pumac-division-a-algebra-3",
      title: String.raw`The third solution`,
      solution: String.raw`$4^x=(2^x)^2$ and $x^4=(x^2)^2$, and $2^x$ and $x^2$ are never negative. So the equation is the one from the opening, $2^x=x^2$.

__Positive solutions.__ $x\ln2=2\ln x$ means $\tfrac{\ln x}x=\tfrac{\ln2}2$. The function takes each value at most twice, once on each side of $e$. So $2$ and $4$ are all.

__Negative solutions.__ For $x\lt0$, $2^x$ rises and $x^2$ falls. So the difference rises, and there is at most one solution. At $x=-0.77$ we have $2^x\approx0.586$ and $x^2\approx0.593$. At $x=-0.76$ we have $2^x\approx0.590$ and $x^2\approx0.578$. So the solution lies between these two numbers.

The sum is about $2+4-0.77=5.23$, and the nearest integer is $5$.`,
    },
    "ex-split": {
      kind: "example",
      title: String.raw`How many parts?`,
      problem: String.raw`Several positive real numbers have the sum $20$. You may choose how many there are and what they are. Their product is as large as possible. How many numbers are there?`,
      solution: String.raw`For a fixed number $n$ of parts, AM-GM says that equal parts are best, and the product is $\left(\tfrac{20}n\right)^n$. Now treat $n$ as a real variable $x$ and take the logarithm:
$$\begin{aligned}g(x)&=x\ln\frac{20}x=x\ln20-x\ln x,\\g'(x)&=\ln20-\ln x-1.\end{aligned}$$
This is $0$ for $\ln\tfrac{20}x=1$, when each part is $e$. So $g$ rises until $x=\tfrac{20}e\approx7.36$ and falls after it. The best whole number is $7$ or $8$. Compare them:
$$7\ln\tfrac{20}7\approx7.349,\qquad8\ln\tfrac{20}8\approx7.330.$$
So $7$ parts are best.`,
    },
    "p-umd05": {
      kind: "practice",
      slug: "2005-umd-hsmc-part-i-3",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`From $3$ on the values of $x^{1/x}$ fall, so $3^{1/3}>4^{1/4}>5^{1/5}$. Also $2^{1/2}=4^{1/4}$ and $1^1=1$. The largest is $3^{1/3}$, choice (C).`,
    },
    "p-col11": {
      kind: "practice",
      slug: "2011-columbus-state-tournament-43",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`$x^a\le a^x$ means $\tfrac{\ln x}x\le\tfrac{\ln a}a$. This holds for all positive $x$ exactly when $a$ is the place of the highest value, so $a=e$, choice (A).`,
    },
    "p-col09": {
      kind: "practice",
      slug: "2009-columbus-state-tournament-48",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The equation says $\tfrac{\ln x}x=\tfrac{\ln y}y$. For $t>1$ the function $\tfrac{\ln t}t$ climbs from $0$ to $\tfrac1e$ and then sinks back toward $0$. So it takes every value between $0$ and $\tfrac1e$ twice, and only the highest value once. The solution $y=x$ is always there. It is the only one for $x=e$, choice (A).`,
    },
    "p-utah13": {
      kind: "practice",
      slug: "2013-utah-state-math-contest-senior-17",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The right side of the hint is $\tfrac xe$. So $e^{x/e}\cdot e^{-1}\ge\tfrac xe$, which means $e^{x/e}\ge x$. Take the $x$-th root: $e^{1/e}\ge\sqrt[x]x$. Equality holds at $x=e$, choice (A).

This proof needs no derivative, only $e^t\ge1+t$. It is a second way to see where $x^{1/x}$ is highest.`,
    },
    "p-count-log": {
      kind: "practice",
      problem: String.raw`How many real solutions does the equation $x^{100}=100^x$ have?`,
      answer: "3",
      solution: String.raw`For $x>0$ it says $\tfrac{\ln x}x=\tfrac{\ln100}{100}$. This height is between $0$ and $\tfrac1e$, so there are two solutions, one between $1$ and $e$ and the other $x=100$. For $x\lt0$ the left side falls from great heights to $0$, and $100^x$ rises from $0$ to $1$. So there is exactly one more. The total is $3$.`,
    },
    "p-xx": {
      kind: "practice",
      problem: String.raw`Find the smallest whole number $n$ for which the equation $x^x=\dfrac n{10}$ has two different positive solutions.`,
      answer: "7",
      hints: [String.raw`What is the logarithm of $x^x$?`],
      solution: String.raw`Let $g(x)=x\ln x$, so $x^x=e^{g(x)}$. The derivative is $\ln x+1$, so $g$ falls until $x=\tfrac1e$ and then rises. The lowest height of $x^x$ is $e^{-1/e}\approx0.692$.

Near $x=0$, $x\ln x$ goes to $0$. To see this, put $x=\tfrac1t$: then $x\ln x=-\tfrac{\ln t}t$, and this goes to $0$ for large $t$. So $x^x$ goes to $1$. Therefore every height between $0.692$ and $1$ is taken twice. The smallest $n$ is $7$.`,
    },
    "c-degrees": {
      kind: "checkpoint",
      q: String.raw`The function $s(x)$ is the sine of $x$ __degrees__. What is the derivative of $s$ at $x=0$?`,
      choices: [String.raw`$1$`, String.raw`$\dfrac{\pi}{180}$`, String.raw`$\dfrac{180}{\pi}$`, String.raw`$0$`],
      answer: "B",
      solution: String.raw`$s(x)=\sin\tfrac{\pi x}{180}$, so the chain rule gives $\tfrac\pi{180}\cos\tfrac{\pi x}{180}$, which is $\tfrac\pi{180}$ at $0$. The simple rule in choice (A) is true only for radians. This is why calculus uses them.`,
    },
    "ex-ahsme81": {
      kind: "example",
      slug: "1981-ahsme-18",
      title: String.raw`A line through many arches`,
      solution: String.raw`If $x$ is a solution, so is $-x$, and $0$ is one. So count the positive solutions. They need $\sin x=\tfrac x{100}\le1$, so $x\le100$. Also $\sin x$ must be positive, so $x$ lies on an arch from $2k\pi$ to $2k\pi+\pi$. Since $31\pi\approx97.4$ and $32\pi\approx100.5$, the arches are $k=0,1,\dots,15$.

How many crossings are there on each arch? Let $d(x)=\sin x-\tfrac x{100}$. Its derivative $\cos x-\tfrac1{100}$ goes from positive to negative once on the arch. So $d$ rises and then falls. At the top of the sine, $d=1-\tfrac x{100}>0$. At the right end $d\lt0$.
- For $k\ge1$ the left end has $d\lt0$ too. So there are exactly two crossings.
- For $k=0$ the left end is $x=0$ with $d=0$. So there is one crossing with $x>0$.

There are $1+15\cdot2=31$ positive solutions, and $2\cdot31+1=63$ in all. The answer is (C).`,
    },
    "ex-hmmt12": {
      kind: "example",
      slug: "2012-hmmt-november-general-8",
      title: String.raw`One solution on each branch`,
      solution: String.raw`Let $d(x)=\tan x-x+\tfrac\pi2$. On each branch of the tangent its derivative is
$$\frac1{\cos^2x}-1=\tan^2x\ge0,$$
and it is $0$ only at one point. So $d$ rises on the whole branch, from as low as you want to as high as you want. There is exactly one solution on each branch.

The branch number $k$ lies around $k\pi$, from $k\pi-\tfrac\pi2$ to $k\pi+\tfrac\pi2$. On the branch $k=0$ the value $d(0)=\tfrac\pi2$ is positive, so the solution there is negative. So the $200$th positive solution $n$ is on the branch $k=200$. At $x=200\pi$ the left side of the equation is positive and $\tan x$ is $0$, so $d\lt0$ there, and $n$ lies to the right:
$$200\pi\lt n\lt200\pi+\tfrac\pi2.$$
So $\tfrac n2$ is between $314.16$ and $314.95$. The answer is $314$.`,
    },
    "ex-aime25": {
      kind: "example",
      slug: "2025-aime-ii-9",
      title: String.raw`Tangent to the axis, decided twice`,
      solution: String.raw`__All zeros.__ $f(x)=0$ means that $7\sin5x$ is a whole number, so $\sin5x=\tfrac k7$ with $-7\le k\le7$. For $0\lt x\lt2\pi$ the angle $5x$ goes through five full turns.
- $k=\pm7$: one solution in each turn, so $5$ for each sign and $10$ together.
- $k=0$: $5x=\pi,2\pi,\dots,9\pi$, which gives $9$.
- The other $12$ values: two in each turn, so $12\cdot10=120$.

So $n=139$.

__Tangent, with the derivative.__ The graph is tangent to the axis where $f'(x)=0$ too. By the chain rule, used twice,
$$f'(x)=\cos(7\pi\sin5x)\cdot7\pi\cos5x\cdot5.$$
At a zero, $7\pi\sin5x$ is a multiple of $\pi$, so the first factor is $1$ or $-1$. So $f'(x)=0$ exactly when $\cos5x=0$, that is, $\sin5x=\pm1$. These are the $10$ solutions with $k=\pm7$, and $t=10$.

__Tangent, without it.__ The inside $7\pi\sin5x$ moves through a multiple of $\pi$ and the sine changes sign, except where the inside turns back. It turns back at its extreme values $\pm7\pi$. There the graph comes to the axis and returns to the same side.

Both ways give $n+t=149$. The derivative needs no picture. The second way shows why there are so few.`,
    },
    "p-col11t": {
      kind: "practice",
      slug: "2011-columbus-state-tournament-47",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The slopes at $\tfrac\pi4$ are $\cos\tfrac\pi4=\tfrac{\sqrt2}2$ and $-\sin\tfrac\pi4=-\tfrac{\sqrt2}2$. So the tangents have the directions $(1,\tfrac{\sqrt2}2)$ and $(1,-\tfrac{\sqrt2}2)$. Their dot product is $1-\tfrac12=\tfrac12$, and the square of each length is $\tfrac32$. So $\cos\alpha=\tfrac{1/2}{3/2}=\tfrac13$, choice (E).`,
    },
    "p-sinlim": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{h\to0}\frac{\sin5h}{\tan2h}$.`,
      answer: "5/2",
      solution: String.raw`Write it as $\dfrac{\sin5h}{5h}\cdot\dfrac{2h}{\sin2h}\cdot\cos2h\cdot\dfrac52$. The first three factors go to $1$.`,
    },
    "p-sinkx": {
      kind: "practice",
      problem: String.raw`How many real solutions does $\sin x=\dfrac x{10}$ have?`,
      answer: "7",
      solution: String.raw`Positive solutions need $x\le10$ and $\sin x>0$. The arches are from $0$ to $\pi$ and from $2\pi$ to $3\pi\approx9.42$. As in {{ref:ex-ahsme81}}, the first arch gives one positive solution. On the second, the top of the sine is at $\tfrac{5\pi}2\approx7.85$, where $\tfrac x{10}\lt1$, so there are two. That makes $3$ positive solutions, $3$ negative ones and $0$, together $7$.`,
    },
    "p-level-trig": {
      kind: "practice",
      problem: String.raw`The function $f(x)=x+\sin ax$ rises on the whole real line. Find the largest possible value of $a$.`,
      answer: "1",
      solution: String.raw`The derivative is $1+a\cos ax$. For $a>1$ it is negative where $\cos ax=-1$, and then $f$ falls near that point. For $a=1$ it is $1+\cos x$, which is $0$ only at single points and positive everywhere else. So $f$ rises, by the theorem of Section K1.4.2. The largest value is $1$.`,
    },
    "p-sincube": {
      kind: "practice",
      problem: String.raw`Prove that $\sin x>x-\dfrac{x^3}6$ for all $x>0$.`,
      proof: true,
      solution: String.raw`Let $d(x)=\sin x-x+\tfrac{x^3}6$. Then $d(0)=0$, so it is enough that $d$ rises for $x>0$. Take derivatives step by step:
$$d'(x)=\cos x-1+\tfrac{x^2}2,\qquad d''(x)=x-\sin x.$$
For $x>0$ we have $\sin x\lt x$. (For $x\lt\tfrac\pi2$ this is the area comparison, and for larger $x$ it is clear, since $\sin x\le1$.) So $d''>0$, and $d'$ rises. Since $d'(0)=0$, $d'$ is positive for $x>0$. So $d$ rises, and $d(x)>d(0)=0$.`,
    },
    "ex-col19": {
      kind: "example",
      slug: "2019-columbus-state-tournament-34",
      title: String.raw`First find the point`,
      solution: String.raw`The function $g$ is the inverse of $f$. We need the $x$ with $f(x)=1$:
$$2x^3-3x^2+3x-1=0.$$
The value $x=\tfrac12$ works, since $\tfrac14-\tfrac34+\tfrac32-1=0$. Also $f'(x)=6x^2-6x+3$ is always positive, so $f$ rises and this is the only solution. Now $f'\left(\tfrac12\right)=\tfrac32-3+3=\tfrac32$. So $g'(1)=\tfrac23$, choice (E).`,
    },
    "ex-longprod": {
      kind: "example",
      title: String.raw`Six factors, one line`,
      problem: String.raw`Let $f(x)=\dfrac{(x+1)^3(x+2)^2}{\sqrt{x+4}}$. Find $f'(0)$.`,
      solution: String.raw`For $x$ near $0$ everything is positive. Take the logarithm:
$$\ln f(x)=3\ln(x+1)+2\ln(x+2)-\tfrac12\ln(x+4).$$
Take the derivative and put $x=0$:
$$\frac{f'(0)}{f(0)}=3+\frac22-\frac12\cdot\frac14=\frac{31}8.$$
Since $f(0)=\tfrac{1\cdot4}2=2$, we get $f'(0)=\tfrac{31}4$.`,
    },
    "ex-xtox": {
      kind: "example",
      title: String.raw`The exponent varies too`,
      problem: String.raw`Find the slope of $y=x^x$ at $x=e$.`,
      solution: String.raw`Neither the power rule nor the rule for $a^x$ fits, since both the base and the exponent change. Take the logarithm: $\ln y=x\ln x$. The derivatives are
$$\frac{y'}y=\ln x+1.$$
So $y'=x^x(\ln x+1)$, and at $x=e$ the slope is $2e^e$.`,
    },
    "ex-arctan": {
      kind: "example",
      title: String.raw`An identity without an addition formula`,
      problem: String.raw`Show that $\arctan x+\arctan\dfrac1x=\dfrac\pi2$ for all $x>0$.`,
      solution: String.raw`The derivative of the left side is
$$\frac1{1+x^2}+\frac1{1+\frac1{x^2}}\cdot\left(-\frac1{x^2}\right)=\frac1{1+x^2}-\frac1{x^2+1}=0.$$
So the left side is constant for $x>0$. At $x=1$ it is $\tfrac\pi4+\tfrac\pi4=\tfrac\pi2$.`,
    },
    "c-const": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=\arctan x+\arctan\dfrac1x$ for all $x\ne0$. What is true?`,
      choices: [String.raw`$f(x)=\tfrac\pi2$ for all $x\ne0$`, String.raw`$f(x)=\tfrac\pi2$ for $x>0$ and $f(x)=-\tfrac\pi2$ for $x\lt0$`, String.raw`$f$ rises for $x\lt0$ and falls for $x>0$`],
      answer: "B",
      solution: String.raw`The derivative is $0$ for all $x\ne0$. But the numbers $x\ne0$ form two intervals, and the theorem holds only on one interval at a time. At $x=-1$ the value is $-\tfrac\pi4-\tfrac\pi4=-\tfrac\pi2$. So there are two constants. Choice (A) overlooks the gap at $0$.`,
    },
    "p-col13i": {
      kind: "practice",
      slug: "2013-columbus-state-tournament-47",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`$g$ is the inverse of $f$. Since $f(0)=0+e^0=1$, we need the slope of $f$ at $0$. It is $f'(0)=1+e^0=2$. So $g'(1)=\tfrac12$, choice (A).`,
    },
    "p-inv5": {
      kind: "practice",
      problem: String.raw`Let $g$ be the inverse of $f(x)=x^5+2x+1$. Find $g'(4)$.`,
      answer: "1/7",
      solution: String.raw`$f(1)=4$, and $f'(1)=5+2=7$. So $g'(4)=\tfrac17$.`,
    },
    "p-logprod": {
      kind: "practice",
      problem: String.raw`Let $f(x)=(1+x)(1+2x)(1+3x)\cdots(1+10x)$. Find $f'(0)$.`,
      answer: "55",
      solution: String.raw`$f(0)=1$, so $f'(0)=\tfrac{f'(0)}{f(0)}$. The derivative of $\ln(1+kx)$ at $0$ is $k$. The sum is $1+2+\cdots+10=55$.`,
    },
    "p-recover": {
      kind: "practice",
      problem: String.raw`A function $f$ has the derivative $f'(x)=6x^2-4x+1$ for all real $x$, and $f(1)=5$. Find $f(2)$.`,
      answer: "14",
      solution: String.raw`$2x^3-2x^2+x$ has the same derivative, so $f(x)=2x^3-2x^2+x+c$. From $f(1)=1+c=5$ we get $c=4$. So $f(2)=16-8+2+4=14$.`,
    },
    "p-growth": {
      kind: "practice",
      problem: String.raw`A function $f$ has $f(0)=3$ and $f'(x)=2f(x)$ for all real $x$. Prove that $f(x)=3e^{2x}$.`,
      proof: true,
      hints: [String.raw`Which expression should turn out to be constant?`],
      solution: String.raw`If the claim is true, then $f(x)e^{-2x}$ is constant. So take its derivative:
$$f'(x)e^{-2x}-2f(x)e^{-2x}=\bigl(f'(x)-2f(x)\bigr)e^{-2x}=0.$$
By {{ref:thm-const}} the function $f(x)e^{-2x}$ is constant. At $x=0$ it is $3$. So $f(x)=3e^{2x}$.`,
    },
    "r-lim": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\lim_{h\to0}\frac{\sqrt{25+h}-5}h$.`,
      answer: "1/10",
      solution: String.raw`This is the derivative of $\sqrt x$ at $25$, which is $\tfrac1{2\cdot5}=\tfrac1{10}$.`,
    },
    "r-chain": {
      kind: "practice",
      problem: String.raw`Find the derivative of $(x^3-5)^4$ at $x=2$.`,
      answer: "1296",
      solution: String.raw`The chain rule gives $4(x^3-5)^3\cdot3x^2$. At $x=2$ this is $4\cdot27\cdot12=1296$.`,
    },
    "r-exptan": {
      kind: "practice",
      problem: String.raw`The tangent to $y=e^{2x}$ at $x=0$ meets the $x$-axis at $x=t$. Find $t$.`,
      answer: "-1/2",
      solution: String.raw`The slope at $0$ is $2e^0=2$ and the height is $1$. The tangent $y=1+2x$ meets the axis at $x=-\tfrac12$.`,
    },
    "r-sinexp": {
      kind: "practice",
      problem: String.raw`Find the slope of the curve $y=e^x\sin3x$ at $x=0$.`,
      answer: "3",
      solution: String.raw`The product rule and the chain rule give $e^x\sin3x+e^x\cdot3\cos3x$. At $x=0$ this is $0+3=3$.`,
    },
    "r-cmp": {
      kind: "practice",
      problem: String.raw`How many of the four statements $2^3>3^2$, $4^5>5^4$, $7^8>8^7$ and $50^{51}>51^{50}$ are true?`,
      answer: "3",
      solution: String.raw`If both numbers are at least $e$, the smaller base with the larger exponent wins. So the last three are true. For $2$ and $3$ we have $8\lt9$, so the first is false.`,
    },
    "r-lnline": {
      kind: "practice",
      problem: String.raw`How many real solutions does $4\ln x=x$ have?`,
      answer: "2",
      solution: String.raw`It says $\tfrac{\ln x}x=\tfrac14$. The highest value of $\tfrac{\ln x}x$ is $\tfrac1e\approx0.37$, and for $x>1$ every height between $0$ and $\tfrac1e$ is taken twice. For $x\le1$ the function is not positive. So there are $2$ solutions.`,
    },
    "r-implicit": {
      kind: "practice",
      problem: String.raw`Find the slope of the tangent to $x^2+xy+y^2=7$ at $(1,2)$.`,
      answer: "-4/5",
      solution: String.raw`Derivatives: $2x+y+xy'+2yy'=0$. At $(1,2)$ this is $4+5y'=0$, so $y'=-\tfrac45$.`,
    },
    "r-inv": {
      kind: "practice",
      problem: String.raw`Let $g$ be the inverse of $f(x)=x^3+x$. Find $g'(10)$.`,
      answer: "1/13",
      solution: String.raw`$f(2)=10$ and $f'(2)=3\cdot4+1=13$. So $g'(10)=\tfrac1{13}$.`,
    },
    "r-logder": {
      kind: "practice",
      problem: String.raw`Let $f(x)=(x+1)(x+2)(x+3)(x+4)$. Find $f'(0)$.`,
      answer: "50",
      solution: String.raw`$\tfrac{f'(0)}{f(0)}=1+\tfrac12+\tfrac13+\tfrac14=\tfrac{25}{12}$, and $f(0)=24$. So $f'(0)=50$.`,
    },
    "r-touch": {
      kind: "practice",
      problem: String.raw`The curves $y=cx^2$ and $y=\ln x$ touch each other at one point. Find $c$.`,
      answer: "1/(2e)",
      solution: String.raw`At the point of contact the heights and the slopes agree: $cx^2=\ln x$ and $2cx=\tfrac1x$. The second gives $cx^2=\tfrac12$. So $\ln x=\tfrac12$, $x^2=e$, and $c=\tfrac1{2e}$.`,
    },
    "r-sinroots": {
      kind: "practice",
      problem: String.raw`How many real solutions does $2x=3\sin x$ have?`,
      answer: "3",
      solution: String.raw`$x=0$ is a solution, and with $x$ also $-x$. For $x>0$ we need $\sin x=\tfrac{2x}3\le1$, so $x\le\tfrac32$. Let $d(x)=3\sin x-2x$ for $0\le x\le\pi$. The derivative $3\cos x-2$ goes from positive to negative once. So $d$ starts at $0$, rises, and then falls to $-2\pi$. It has exactly one zero with $x>0$. The total is $3$.`,
    },
    "r-exp2": {
      kind: "practice",
      problem: String.raw`Prove that $e^x>1+x+\dfrac{x^2}2$ for all $x>0$.`,
      proof: true,
      solution: String.raw`Let $d(x)=e^x-1-x-\tfrac{x^2}2$. Then $d(0)=0$ and $d'(x)=e^x-1-x$. This is positive for $x>0$, because $e^x>1+x$ for $x\ne0$. So $d$ rises for $x\ge0$, and $d(x)>d(0)=0$.`,
    },
    "ch-iter": {
      kind: "practice",
      problem: String.raw`Let $f(x)=x^2-2$, and let $F$ be the function that applies $f$ ten times. So $F(x)=f(f(\cdots f(x)\cdots))$. Find $F'(2)$.`,
      answer: "1048576",
      solution: String.raw`Since $f(2)=2$, the value inside is $2$ at every step. Each step contributes the factor $f'(2)=4$. So $F'(2)=4^{10}=1{,}048{,}576$.`,
    },
    "ch-func": {
      kind: "practice",
      problem: String.raw`A function $f$ has a derivative at every real number, $f'(0)=3$, and
$$f(x+y)=f(x)+f(y)+2xy$$
for all real $x$ and $y$. Find $f(5)$.`,
      answer: "40",
      solution: String.raw`Put $x=y=0$: $f(0)=2f(0)$, so $f(0)=0$. Now find the derivative at $x$ with $y=h$:
$$\frac{f(x+h)-f(x)}h=\frac{f(h)}h+2x=\frac{f(h)-f(0)}h+2x.$$
This goes to $f'(0)+2x=3+2x$. So $f$ has the same derivative as $3x+x^2$, and both are $0$ at $0$. Therefore $f(x)=x^2+3x$ and $f(5)=40$. This function does satisfy the equation.`,
    },
    "ch-three": {
      kind: "practice",
      problem: String.raw`Find the smallest positive whole number $k$ for which the equation $e^x=kx^2$ has three different real solutions.`,
      answer: "2",
      solution: String.raw`$x=0$ is not a solution. Divide: $\tfrac{e^x}{x^2}=k$. The derivative of the left side is
$$\frac{e^xx^2-e^x\cdot2x}{x^4}=\frac{e^x(x-2)}{x^3}.$$
For $x\lt0$ this is positive, and the function rises from nearly $0$ to as large as you want. So there is exactly one negative solution for each $k>0$. For $x>0$ the function falls until $x=2$ and then rises, and its lowest height is $\tfrac{e^2}4\approx1.85$. There are two positive solutions exactly when $k>\tfrac{e^2}4$. So the smallest whole number is $2$.`,
    },
    "ch-col18": {
      kind: "practice",
      slug: "2018-columbus-state-tournament-47",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      hints: [String.raw`One solution is there for all $a$ and $b$. Which one?`],
      solution: String.raw`Let
$$d(x)=\ln(x+a)+\ln(x+b)-x-\ln(ab).$$
It is defined for $x$ larger than both $-a$ and $-b$, and $d(0)=0$. So $x=0$ is always a solution.

The derivative is $\tfrac1{x+a}+\tfrac1{x+b}-1$. It falls, from as large as you want near the left end to nearly $-1$. So $d$ rises up to one turning point and then falls, and on both sides it gets as low as you want. So it takes the height $0$ twice, unless $0$ is the height of the turning point. Therefore the turning point is at $x=0$, and
$$d'(0)=\frac1a+\frac1b-1=0.$$
The value is $1$, choice (E).`,
    },
    "ch-aime24": {
      kind: "practice",
      slug: "2024-aime-ii-12",
      answer: "23",
      hints: [String.raw`A point of the line lies on other segments of the family, too. What is special about the one point that does not?`],
      solution: String.raw`The segment from $(\cos\theta,0)$ to $(0,\sin\theta)$ has length $1$, and it lies on the line
$$\frac x{\cos\theta}+\frac y{\sin\theta}=1.$$
The segment $AB$ belongs to $\theta=60^\circ$. Fix a point $(x,y)$ on $AB$, not an end, and let
$$f(\theta)=\frac x{\cos\theta}+\frac y{\sin\theta}\qquad(0^\circ\lt\theta\lt90^\circ).$$
The point lies on the segment for $\theta$ exactly when $f(\theta)=1$. We know $f(60^\circ)=1$.

The derivative is
$$f'(\theta)=\frac{x\sin\theta}{\cos^2\theta}-\frac{y\cos\theta}{\sin^2\theta}.$$
The first term rises with $\theta$, and the second falls, so $f'$ rises. It is negative near $0^\circ$ and positive near $90^\circ$. So $f$ falls and then rises, and at both ends it is as large as you want. It takes the height $1$ only at $60^\circ$ exactly when $60^\circ$ is the turning point:
$$x\cdot\frac{\sqrt3/2}{1/4}=y\cdot\frac{1/2}{3/4},\qquad\text{so}\qquad y=3\sqrt3\,x.$$
On $AB$ we have $2x+\tfrac{2y}{\sqrt3}=1$. So $2x+6x=1$, $x=\tfrac18$ and $y=\tfrac{3\sqrt3}8$. Then
$$OC^2=\frac1{64}+\frac{27}{64}=\frac7{16},$$
and $p+q=23$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-lim", "r-chain", "r-exptan", "r-sinexp", "r-cmp", "r-lnline", "r-implicit", "r-inv", "r-logder", "r-touch", "r-sinroots", "r-exp2"] },
  challenge: { title: "Challenge Problems", items: ["ch-iter", "ch-func", "ch-three", "ch-col18", "ch-aime24"] },
  marks: { hard: ["p-compose", "p-poly-exp", "p-xx", "p-growth", "ch-col18"], veryHard: ["ch-aime24"] },
};
