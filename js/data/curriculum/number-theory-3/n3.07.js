// Number Theory III · curriculum/packets/N3.7.md and tools/curriculum/verify/n3_07.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["number-theory-3/N3.7"] = {
  title: "Pell Equations, Norms and Structured Integer Sequences",
  opening: {
    body: String.raw`Number Theory II read the least solution of $x^2-Dy^2=1$ off the continued fraction of $\sqrt D$ (N2.9.4), and quoted, without proof, that every other solution is a power of it. This chapter proves that statement, and then asks the question that matters in contest problems, where the right side is not $1$.

Start with two solutions of one equation. Both $(3,1)$ and $(5,3)$ satisfy $x^2-2y^2=7$. Multiplying $3+\sqrt2$ by $3+2\sqrt2$, a number with $3^2-2\cdot2^2=1$, gives another solution, and repeating gives more.

{{item:e-open}}

{{item:c-open}}

The search finds two chains, not one. Will multiplying $3+\sqrt2$ by powers of $3+2\sqrt2$ ever give $5+3\sqrt2$? No search can say no, since the powers go on forever. An inequality can. The chain of $3+\sqrt2$ is
$$\dots,\ 5-3\sqrt2,\ 3+\sqrt2,\ 13+9\sqrt2,\ \dots,$$
about $0.757$, $4.414$ and $25.73$, each $3+2\sqrt2\approx5.83$ times the one before. The number $5+3\sqrt2\approx9.24$ lies strictly between two consecutive members, so it is not a member. {{ref:fig:hyper}} shows the two chains interleaving along the hyperbola.

{{fig:hyper}}

So the solutions of $x^2-2y^2=7$ form at least two chains. Section 3 proves that there are exactly two, by a finite search with a proof that nothing outside it can start a new chain. The tool is the norm, which turns multiplication of numbers $x+y\sqrt D$ into multiplication of the values of $x^2-Dy^2$ (Section 1). Section 2 proves that one least unit generates all the others, and that a larger one can miss solutions. Sections 4 and 6 study the integer sequences that the chains produce: their recurrences, their periods modulo $m$ and the indices of the terms divisible by $m$. Section 5 uses the norm to turn a question about close approximations to $\sqrt D$ into a finite list of equations.

### What you need

The chapter continues Pell's equation from Sections N2.8.3 and N2.9.4, and uses the periods of Section N3.2.3 and the linear recurrences of Section C2.5.1.

- For a positive integer $D$ that is not a square, $x^2-Dy^2=1$ has a least solution in positive integers, which the continued fraction of $\sqrt D$ finds (N2.9.4).
- $\left(x^2-Dy^2\right)\left(u^2-Dv^2\right)=(xu+Dyv)^2-D(xv+yu)^2$, so the product of two solutions is a solution (N2.8.3).
- A sequence in which each term is determined by a fixed number of earlier terms is eventually periodic modulo every $m$, since there are only finitely many states (N3.2.3).
- The Fibonacci numbers satisfy $F_1=F_2=1$ and $F_{n+1}=F_n+F_{n-1}$ (C2.5.1).`
  },
  sections: {
    "N3.7.1": {
      body: String.raw`### Numbers of the form $x+y\sqrt D$

Throughout, $D$ is a positive integer that is not a square, so $\sqrt D$ is irrational. For integers $x$ and $y$ write
$$\alpha=x+y\sqrt D,\qquad\bar\alpha=x-y\sqrt D,$$
and call $\bar\alpha$ the __conjugate__ and $N(\alpha)=\alpha\bar\alpha=x^2-Dy^2$ the __norm__ of $\alpha$. The number $\alpha$ determines $x$ and $y$: if $x+y\sqrt D=x'+y'\sqrt D$ with $y\ne y'$, then $\sqrt D=\frac{x-x'}{y'-y}$ would be rational. So the integer solutions of $x^2-Dy^2=n$ are the same thing as the numbers $\alpha$ with $N(\alpha)=n$. A __unit__ is an $\alpha$ with $N(\alpha)=\pm1$.

:::theorem norm | Norms multiply
Let $D$ be a positive integer that is not a square.
1. $\overline{\alpha\beta}=\bar\alpha\,\bar\beta$ and $N(\alpha\beta)=N(\alpha)N(\beta)$.
2. $N(\alpha)=0$ only for $\alpha=0$.
3. If $N(\varepsilon)=1$, then $\alpha\mapsto\alpha\varepsilon$ maps the solutions of $N(\alpha)=n$ to solutions of $N(\alpha)=n$, and $\alpha\mapsto\alpha\bar\varepsilon$ undoes it.
4. If $\varepsilon>1$, each real $\alpha>0$ has exactly one integer $k$ with $1\le\alpha\varepsilon^{-k}<\varepsilon$.
:::

__Proof.__ __Part 1.__ With $\alpha=x_1+y_1\sqrt D$ and $\beta=x_2+y_2\sqrt D$,
$$\alpha\beta=\left(x_1x_2+Dy_1y_2\right)+\left(x_1y_2+x_2y_1\right)\sqrt D.$$
Replacing $\sqrt D$ by $-\sqrt D$ in both factors replaces it in the product, so $\overline{\alpha\beta}=\bar\alpha\bar\beta$. Then $N(\alpha\beta)=\alpha\beta\bar\alpha\bar\beta=N(\alpha)N(\beta)$. Written out, this is Brahmagupta's identity:
$$\begin{aligned}&\left(x_1x_2+Dy_1y_2\right)^2-D\left(x_1y_2+x_2y_1\right)^2\\&\quad=\left(x_1^2-Dy_1^2\right)\left(x_2^2-Dy_2^2\right).\end{aligned}$$

__Part 2.__ If $x^2=Dy^2$ with $y\ne0$, then $D=\left(\frac xy\right)^2$ is the square of a rational number, hence of an integer.

__Part 3.__ $N(\alpha\varepsilon)=n\cdot1=n$, and $\alpha\varepsilon\bar\varepsilon=\alpha N(\varepsilon)=\alpha$.

__Part 4.__ The powers $\varepsilon^k$ increase with $k$, tend to $0$ as $k\to-\infty$ and to $\infty$ as $k\to\infty$. So exactly one $k$ has $\varepsilon^k\le\alpha<\varepsilon^{k+1}$. $\square$

Each solution $(x,y)$ comes with $(-x,-y)$, which is $-\alpha$. For $\alpha\ne0$ exactly one of $\alpha$ and $-\alpha$ is positive, so it is enough to describe the positive numbers $\alpha$ and attach a sign. A positive $\alpha$ may still have a negative coordinate: $3-\sqrt2>0$.

{{item:e-brahma}}

{{item:c-brahma}}

### Units greater than one

Part 4 needs a unit $\varepsilon>1$. Here is what such units look like.

:::theorem unitpos | Units greater than one
Let $\eta=x+y\sqrt D$ be a unit with $\eta>1$. Then $x\ge1$ and $y\ge1$. Of two different units greater than $1$, the larger one has the larger $x$ and the larger $y$.
:::

__Proof.__ $|\bar\eta|=\frac1\eta<1$, since $\eta\bar\eta=\pm1$. So $x=\frac{\eta+\bar\eta}2>\frac{1-1}2=0$ and $y\sqrt D=\frac{\eta-\bar\eta}2>0$. Both are integers, so $x\ge1$ and $y\ge1$.

Now let $x+y\sqrt D$ and $x'+y'\sqrt D$ be two different units greater than $1$. If $y=y'$, then one of $x^2$, $x'^2$ is $Dy^2+1$ and the other $Dy^2-1$, but two squares of positive integers never differ by $2$. So say $y<y'$. Then
$$\begin{aligned}x'^2\ge Dy'^2-1&\ge D(y+1)^2-1\\&=Dy^2+D(2y+1)-1\\&>Dy^2+1\ge x^2,\end{aligned}$$
because $D(2y+1)\ge6$. So $x<x'$ too, and the unit with the smaller $y$ is the smaller one. $\square$

So the units between $1$ and a bound $B$ are found by a finite search: $y\sqrt D<B$ and $x<B$.

{{item:e-normalize}}

{{item:c-norm}}

### Practice

{{item:p-149}}

{{item:p-units2}}

{{item:p-own-minus}}`
    },
    "N3.7.2": {
      body: String.raw`### The least unit generates

A positive solution of $x^2-Dy^2=1$ exists for every non-square $D$; Chapter N2.9 produced one from the period of the continued fraction of $\sqrt D$. Among the solutions with $y\ge1$ take the one with the least $y$, and call $\varepsilon_1=x_1+y_1\sqrt D$ the __fundamental unit__ of norm $1$. By {{ref:unitpos}} it is also the least norm-one unit greater than $1$.

:::theorem fund | The fundamental unit
Let $D$ be a positive integer that is not a square, and let $\varepsilon_1$ be the least norm-one unit greater than $1$.
1. Every $\eta$ with $N(\eta)=1$ is $\pm\varepsilon_1^k$ for exactly one sign and one integer $k$.
2. If some unit has norm $-1$, let $\varepsilon_0$ be the least unit greater than $1$. Then $N(\varepsilon_0)=-1$, every unit is $\pm\varepsilon_0^k$, and $\varepsilon_1=\varepsilon_0^2$.
3. For $j\ge2$, the powers of $\varepsilon_1^j$ split each chain $\left\{\alpha\varepsilon_1^k\right\}$ into $j$ chains $\left\{\alpha\varepsilon_1^{r+jk}\right\}$, $r=0,1,\dots,j-1$.
:::

__Proof.__ __Part 1.__ Replace $\eta$ by $-\eta$ if needed, so that $\eta>0$. By {{ref:norm}} there is a $k$ with $u=\eta\varepsilon_1^{-k}$ in $\left[1,\varepsilon_1\right)$, and $N(u)=1$. If $u>1$, then $u$ is a norm-one unit greater than $1$ and smaller than $\varepsilon_1$, which is impossible. So $u=1$ and $\eta=\varepsilon_1^k$. Different $k$ give different powers, since $\varepsilon_1>1$.

__Part 2.__ The units greater than $1$ with $y$ below any bound are finitely many, and by {{ref:unitpos}} the one with the least $y$ is the least, so $\varepsilon_0$ exists. As in part 1, every positive unit $\eta$ has a $k$ with $\eta\varepsilon_0^{-k}$ a unit in $\left[1,\varepsilon_0\right)$, so it equals $1$. Every unit is $\pm\varepsilon_0^k$, with norm $N(\varepsilon_0)^k$. A unit of norm $-1$ exists, so $N(\varepsilon_0)=-1$, and the norm-one units greater than $1$ are $\varepsilon_0^2,\varepsilon_0^4,\dots$; the least is $\varepsilon_0^2$.

__Part 3.__ $\alpha\varepsilon_1^a$ and $\alpha\varepsilon_1^b$ lie in one chain of $\varepsilon_1^j$ exactly when $\varepsilon_1^{a-b}$ is a power of $\varepsilon_1^j$, that is, when $j\mid a-b$. $\square$

### Finding the fundamental unit

The continued fraction gives a candidate $x+y\sqrt D$ with norm $\pm1$. Checking the norm proves it is a unit, and checking that $Dy'^2\pm1$ is not a square for every smaller $y'\ge1$ proves it is the least. That finite check is all of the minimality. Part 2 then gives $\varepsilon_1$: the candidate itself if its norm is $1$, its square if its norm is $-1$.

{{item:e-seven}}

{{item:c-thirteen}}

Part 3 is a warning about the unit one uses. A unit that is a power of $\varepsilon_1$ produces solutions, but not all of them.

{{item:e-square}}

{{item:c-ten}}

Part 2 also decides whether $x^2-Dy^2=-1$ has a solution, without the period: it does exactly when $\varepsilon_1$ is the square of a unit.

{{item:e-34}}

One more warning. Chapter N2.9 found solutions of $x^2-Dy^2=\pm1$ among the convergents of $\sqrt D$. A solution of $x^2-Dy^2=n$ with a larger $|n|$ need not be a convergent: $(3,1)$ solves $x^2-2y^2=7$, but the convergents of $\sqrt2$ are $1,\frac32,\frac75,\dots$, and $3$ is not among them. Section 3 finds those solutions by a different finite search.

### Practice

{{item:p-29}}

{{item:p-units5}}

{{item:p-own-minusone}}`
    },
    "N3.7.3": {
      body: String.raw`### One seed for each chain

Fix $n\ne0$ and a norm-one unit $\varepsilon>1$, usually $\varepsilon_1$. Call the set $\left\{\alpha\varepsilon^k:k\in\mathbb Z\right\}$ of a positive solution $\alpha$ of $N(\alpha)=n$ its __chain__. By {{ref:norm}} every member of a chain is a solution.

:::theorem seeds | Seeds of $x^2-Dy^2=n$
Let $n\ne0$ and let $\varepsilon>1$ have norm $1$.
1. Each chain of positive solutions of $N(\alpha)=n$ has exactly one member $\sigma$ with $1\le\sigma<\varepsilon$, its __seed__. Different chains have different seeds.
2. A seed $\sigma=x+y\sqrt D$ satisfies $|x|<\frac{\varepsilon+|n|}2$ and $|y|\sqrt D<\frac{\varepsilon+|n|}2$.
3. Every solution is $\pm\sigma\varepsilon^k$ for exactly one seed $\sigma$, one sign and one integer $k$.
:::

__Proof.__ __Part 1.__ By part 4 of {{ref:norm}} each positive $\alpha$ has exactly one $k$ with $\alpha\varepsilon^{-k}\in[1,\varepsilon)$, and the members of one chain give the same number $\alpha\varepsilon^{-k}$.

__Part 2.__ $\bar\sigma=\frac n\sigma$, so $|\bar\sigma|\le|n|$ because $\sigma\ge1$. Then $|x|=\frac{|\sigma+\bar\sigma|}2\le\frac{\sigma+|\bar\sigma|}2<\frac{\varepsilon+|n|}2$, and the same bound holds for $|y|\sqrt D=\frac{|\sigma-\bar\sigma|}2$.

__Part 3.__ Exactly one of $\pm\alpha$ is positive, and it lies in exactly one chain. $\square$

The interval is closed at $1$ and open at $\varepsilon$. With both ends closed, the equation $N(\alpha)=1$ would have two seeds, $1$ and $\varepsilon$, for one chain.

So the complete solution of $x^2-Dy^2=n$ is a finite search over the box of part 2, keeping the $\sigma$ that lie in $[1,\varepsilon)$. A seed can have a negative coordinate, and a search that keeps only positive coordinates can lose a chain.

{{item:e-seeds7}}

{{fig:orbit}}

{{ref:fig:orbit}} places the solutions of $x^2-2y^2=7$ on a logarithmic scale. Each window $\left[\varepsilon^k,\varepsilon^{k+1}\right)$ holds one member of each chain.

{{item:c-neg7}}

Signs follow from the conjugate. For a positive solution $\alpha=x+y\sqrt D$, $\bar\alpha=\frac n\alpha$ has the sign of $n$. If $n>0$, then $x=\frac{\alpha+\bar\alpha}2>0$, and only the sign of $y$ can vary. If $n<0$, then $y\sqrt D=\frac{\alpha-\bar\alpha}2>0$, and only the sign of $x$ can vary. Along a chain $\alpha\varepsilon^k$ grows and $\left|\bar\alpha\varepsilon^{-k}\right|$ shrinks, so the varying coordinate changes sign at most once.

{{item:e-13}}

{{item:c-chains}}

### Practice

{{item:p-gen7}}

{{item:p-neg7}}

{{item:p-threechains}}`
    },
    "N3.7.4": {
      body: String.raw`### The recurrence of a chain

The coordinates of a chain grow by a factor of about $\varepsilon$ at each step, but they satisfy a linear recurrence with integer coefficients, and that recurrence is what one reduces modulo $m$. For the powers of $3+2\sqrt2$ the $x$-coordinates are $1,3,17,99,\dots$, and $17=6\cdot3-1$, $99=6\cdot17-3$: the multiplier $6$ is $2\cdot3$.

:::theorem trace | The trace recurrence
Let $\varepsilon=a+b\sqrt D$ have norm $1$, let $\sigma$ be a solution of $N(\sigma)=n$, and write $\sigma\varepsilon^k=x_k+y_k\sqrt D$ for every integer $k$.
1. $x_{k+1}=2ax_k-x_{k-1}$ and $y_{k+1}=2ay_k-y_{k-1}$.
2. For every $m\ge2$ the pairs $\left(x_k,y_k\right)$ modulo $m$ repeat with a period $p$, and the repetition is pure: $\left(x_p,y_p\right)\equiv\left(x_0,y_0\right)$.
:::

__Proof.__ __Part 1.__ $\varepsilon+\bar\varepsilon=2a$ and $\varepsilon\bar\varepsilon=1$, so $\varepsilon$ is a root of $t^2-2at+1$: $\varepsilon^2=2a\varepsilon-1$. Multiply by $\sigma\varepsilon^{k-1}$:
$$\sigma\varepsilon^{k+1}=2a\,\sigma\varepsilon^k-\sigma\varepsilon^{k-1},$$
and compare the two coordinates (they are determined by the number).

__Part 2.__ $\left(x_{k+1},y_{k+1}\right)=\left(ax_k+Dby_k,\ bx_k+ay_k\right)$, and the step back, multiplication by $\bar\varepsilon$, is $\left(x_{k-1},y_{k-1}\right)=\left(ax_k-Dby_k,\ ay_k-bx_k\right)$. So modulo $m$ the step is a bijection of the $m^2$ pairs. Some pair repeats, $\left(x_i,y_i\right)\equiv\left(x_j,y_j\right)$ with $i<j$, and stepping back $i$ times from both gives $\left(x_0,y_0\right)\equiv\left(x_{j-i},y_{j-i}\right)$. $\square$

A term divisible by $m$ is not a return. For the chain of $1$, $y_0=0$, and the first $z\ge1$ with $m\mid y_z$ is often a half period: if $m$ is prime, then $x_z^2\equiv1$, so $x_z\equiv\pm1$, and $x_z\equiv-1$ means that the pairs return only at $2z$.

{{item:e-trace}}

{{item:c-trace}}

{{item:e-zero}}

{{item:c-period}}

### Recurrences from an invariant

A chain also has an invariant: $x_{k+1}x_{k-1}-x_k^2$ is the same for every $k$. For $1,3,17,99$ it is $17\cdot1-3^2=8$ and $99\cdot3-17^2=8$. Contest problems often give the invariant and hide the recurrence. The step back is the same elimination.

:::theorem inv | Recurrences from an invariant
Let $a_0,a_1,a_2,\dots$ be nonzero numbers.
1. If $a_{n+1}a_{n-1}-a_n^2=c$ for every $n\ge1$, then $a_{n+1}+a_{n-1}=ta_n$ for every $n\ge1$, with $t=\frac{a_2+a_0}{a_1}$.
2. If $a_{n+1}a_{n-1}-a_n^2=(-1)^nc$ for every $n\ge1$, then $a_{n+1}-a_{n-1}=ta_n$, with $t=\frac{a_2-a_0}{a_1}$.
:::

__Proof.__ __Part 1.__ Subtract the equations for $n$ and $n+1$: $a_{n+2}a_n-a_{n+1}^2=a_{n+1}a_{n-1}-a_n^2$, that is,
$$a_n\left(a_{n+2}+a_n\right)=a_{n+1}\left(a_{n+1}+a_{n-1}\right).$$
So $\frac{a_{n+2}+a_n}{a_{n+1}}=\frac{a_{n+1}+a_{n-1}}{a_n}$, and this ratio is the same for every $n$.

__Part 2.__ Now the two equations have opposite right sides, so adding them gives $a_n\left(a_{n+2}-a_n\right)=a_{n+1}\left(a_{n+1}-a_{n-1}\right)$, and the ratio $\frac{a_{n+1}-a_{n-1}}{a_n}$ is constant. $\square$

{{item:e-smt23}}

### Filtering a chain by its index

A congruence condition on the solutions becomes a condition on the index $k$ in each chain, and by {{ref:trace}} that condition is periodic in $k$. So a condition such as $m\mid y$ selects whole residue classes of indices, chain by chain.

### Practice

{{item:p-filter}}

{{item:p-own-two}}

{{item:p-bmt16}}`
    },
    "N3.7.5": {
      body: String.raw`### The error of an approximation

Chapter N2.9 measured how well $\frac xy$ approximates $\sqrt D$ through the continued fraction. The norm gives a second measure, exact and elementary.

:::theorem approx | Approximations and norms
Let $x$ and $y$ be positive integers and $N=x^2-Dy^2$.
1. $\displaystyle\frac xy-\sqrt D=\frac N{y\left(x+y\sqrt D\right)}$. So $\frac xy>\sqrt D$ exactly when $N>0$.
2. If $\left|\frac xy-\sqrt D\right|<\frac c{y^2}$, then $|N|<c\left(\frac xy+\sqrt D\right)$.
:::

__Proof.__ __Part 1.__ $x-y\sqrt D=\frac{x^2-Dy^2}{x+y\sqrt D}$; divide by $y$.

__Part 2.__ By part 1, $|N|=y\left(x+y\sqrt D\right)\left|\frac xy-\sqrt D\right|<\frac{c\left(x+y\sqrt D\right)}y$. $\square$

Since $\frac xy$ is close to $\sqrt D$, part 2 bounds $|N|$ by about $2c\sqrt D$: a question about all close approximations becomes a finite list of norm equations. Each equation is solved by its seeds and chains, and part 1 then decides exactly which solutions meet the original inequality. The sign of the error is the sign of $N$, and the size test is an inequality between $x$ and a multiple of $y$, to be checked at the ends.

{{item:e-approx}}

{{item:c-sign}}

The same idea works for a window cut out by a sequence of inequalities rather than by one, as long as the window shrinks fast.

### Practice

{{item:p-below}}

{{item:p-justover}}

{{item:p-aime98}}`
    },
    "N3.7.6": {
      body: String.raw`### Strong divisibility

The Fibonacci numbers $F_0=0$, $F_1=1$, $F_{n+1}=F_n+F_{n-1}$ form the chain of a unit in disguise: $\varphi=\frac{1+\sqrt5}2$ has $\varphi^n=\frac{L_n+F_n\sqrt5}2$, where the companion sequence $L_n=F_{n-1}+F_{n+1}$ starts $2,1,3,4,7,\dots$. Their divisibility has a structure that the Pell chains share. Among
$$1,1,2,3,5,8,13,21,34,55,89,144$$
the even terms are $F_3,F_6,F_9,F_{12}$ and the multiples of $3$ are $F_4,F_8,F_{12}$. And $\gcd\left(F_9,F_{12}\right)=\gcd(34,144)=2=F_3$, where $3=\gcd(9,12)$.

:::theorem fibdiv | Fibonacci divisibility
1. $F_{m+n}=F_mF_{n+1}+F_{m-1}F_n$ for $m\ge1$ and $n\ge0$.
2. $\gcd\left(F_m,F_n\right)=F_{\gcd(m,n)}$.
3. For $M\ge2$ let $z(M)$ be the least $k\ge1$ with $M\mid F_k$. Then $M\mid F_n$ exactly when $z(M)\mid n$.
4. $F_{2n}=F_n\left(2F_{n+1}-F_n\right)$ and $F_{2n+1}=F_n^2+F_{n+1}^2$.
5. Let $z=z(M)$ and $c=F_{z+1}$. Then $F_{z+n}\equiv cF_n\pmod M$, $c^2\equiv(-1)^z$, and the pairs $\left(F_n,F_{n+1}\right)$ modulo $M$ have period $z$ times the order of $c$ modulo $M$, which is $1$, $2$ or $4$.
:::

__Proof.__ __Part 1.__ For $n=0$ and $n=1$ it reads $F_m=F_m$ and $F_{m+1}=F_m+F_{m-1}$. If it holds for $n-1$ and $n$, adding the two gives it for $n+1$, since $F_{n+1}+F_n=F_{n+2}$ and $F_n+F_{n-1}=F_{n+1}$.

__Part 2.__ Consecutive terms are coprime: $\gcd\left(F_{k+1},F_k\right)=\gcd\left(F_k,F_{k-1}\right)=\dots=\gcd\left(F_1,F_0\right)=1$. By part 1, $F_{m+n}\equiv F_{m-1}F_n\pmod{F_m}$, and $\gcd\left(F_{m-1},F_m\right)=1$, so $\gcd\left(F_{m+n},F_m\right)=\gcd\left(F_n,F_m\right)$. The indices therefore follow the Euclidean algorithm, which ends at $\gcd\left(F_g,F_0\right)=F_g$ with $g=\gcd(m,n)$.

__Part 3.__ The step $\left(F_n,F_{n+1}\right)\to\left(F_{n+1},F_{n+2}\right)$ can be undone modulo $M$, so, as in part 2 of {{ref:trace}}, the pair $(0,1)$ returns. So some $F_k$ with $k\ge1$ is divisible by $M$, and $z=z(M)$ exists. If $z\mid n$, part 2 gives $\gcd\left(F_n,F_z\right)=F_z$, so $M\mid F_z\mid F_n$. If $M\mid F_n$ with $n\ge1$, then $M$ divides $\gcd\left(F_n,F_z\right)=F_{\gcd(n,z)}$, and $1\le\gcd(n,z)\le z$; by the minimality of $z$, $\gcd(n,z)=z$.

__Part 4.__ Take $m=n$ in part 1: $F_{2n}=F_n\left(F_{n+1}+F_{n-1}\right)=F_n\left(2F_{n+1}-F_n\right)$. Take $m=n+1$: $F_{2n+1}=F_{n+1}^2+F_n^2$.

__Part 5.__ Part 1 with $m=z$ gives $F_{z+n}\equiv F_{z-1}F_n$, and $F_{z-1}=F_{z+1}-F_z\equiv c$. The quantity $F_{k+1}F_{k-1}-F_k^2$ changes sign at each step: $F_{k+2}F_k-F_{k+1}^2=\left(F_{k+1}+F_k\right)F_k-F_{k+1}\left(F_k+F_{k-1}\right)=-\left(F_{k+1}F_{k-1}-F_k^2\right)$. It starts at $F_2F_0-F_1^2=-1$, so $F_{z+1}F_{z-1}-F_z^2=(-1)^z$, that is, $c^2\equiv(-1)^z$ and $c^4\equiv1$. By the first congruence, $\left(F_{jz},F_{jz+1}\right)\equiv\left(0,c^j\right)$, which is the starting pair $(0,1)$ exactly when $c^j\equiv1$; and a return of the pair needs $F_n\equiv0$, so it happens at a multiple of $z$. $\square$

{{item:e-gcd}}

{{item:c-z}}

{{item:e-pisano}}

{{item:c-doubling}}

{{item:c-count12}}

{{item:e-amc24}}

### Practice

{{item:p-chmmc10}}

{{item:p-100}}

{{item:p-chmmc17}}

{{item:p-pumac11}}

{{item:p-pumac10}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- The norm $N(x+y\sqrt D)=x^2-Dy^2$ is multiplicative, so a norm-one unit carries solutions of $x^2-Dy^2=n$ to solutions, invertibly ({{ref:norm}}).
- Units greater than $1$ have positive coordinates that increase with the unit ({{ref:unitpos}}); every norm-one unit is $\pm\varepsilon_1^k$, a unit of norm $-1$ exists exactly when $\varepsilon_1$ is a square of a unit, and a power of $\varepsilon_1$ splits each chain ({{ref:fund}}).
- The solutions of $x^2-Dy^2=n$ are $\pm\sigma\varepsilon^k$ for finitely many seeds $\sigma\in[1,\varepsilon)$, found in an explicit box ({{ref:seeds}}).
- A chain satisfies $u_{k+1}=2au_k-u_{k-1}$ and is purely periodic modulo $m$; a zero term need not be a return ({{ref:trace}}). A constant $a_{n+1}a_{n-1}-a_n^2$ forces a linear recurrence ({{ref:inv}}).
- The error of $\frac xy$ as an approximation to $\sqrt D$ is $\frac N{y(x+y\sqrt D)}$, so close approximations come from a few norm equations ({{ref:approx}}).
- $\gcd\left(F_m,F_n\right)=F_{\gcd(m,n)}$; the multiples of $M$ sit at the multiples of $z(M)$; the period of the pair is $z(M)$ times $1$, $2$ or $4$; doubling computes $F_n$ in about $\log_2n$ steps ({{ref:fibdiv}}).

### Signals to look for

- $x^2-Dy^2=n$, or a condition that squares to one ("$n^2$ is a difference of consecutive cubes", "$\binom n2$ is a square"): find $\varepsilon_1$, then the seeds in the box.
- A claimed list of all solutions built from one starting solution: check the other seeds, including those with a negative coordinate.
- $(a+\sqrt b)^n$ near an integer: add the conjugate power and use the trace recurrence modulo $m$.
- A recursively defined sequence with a constant expression in three consecutive terms: eliminate it to get a linear recurrence.
- Fractions close to $\sqrt D$: multiply by the conjugate and list the possible norms.
- Fibonacci numbers and divisibility: strong divisibility and the first zero index; for a remainder, the period of the pair or doubling.

### Where this goes next

Chapter N3.8 turns to digits, bases and carries. Chapter N3.9 closes the book with floor sums, fractions with bounded denominators, and the question of which integers can be built from given pieces.

### Reference cards

- [[pell-equation]] All solutions of $x^2-Dy^2=1$ from the fundamental one.
- [[continued-fraction-convergents]] The fractions cut off from a continued fraction.
- [[brahmagupta-fibonacci]] The identity that makes the norm multiplicative.
- [[sqrt-approximation]] Fractions close to a square root.
- [[linear-recurrence]] Recurrences with constant coefficients.
- [[fibonacci-doubling]] $F_{2n}$ and $F_{2n+1}$ from $F_n$ and $F_{n+1}$.
- [[pisano-periods]] The period of the Fibonacci numbers modulo $m$.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Two solutions of $x^2-2y^2=7$",
      answer: "5",
      problem: String.raw`Find the solutions of $x^2-2y^2=7$ in positive integers with $x<100$. Which of them are obtained from $3+\sqrt2$ by multiplying by powers of $3+2\sqrt2$?`,
      solution: String.raw`__The search.__ $x<100$ forces $2y^2<x^2<10^4$, so $y\le70$. Among $y=1,\dots,70$, the number $2y^2+7$ is a square only for $y=1,3,9,19,53$, giving
$$(3,1),\ (5,3),\ (13,9),\ (27,19),\ (75,53),$$
so there are $\boxed{5}$.

__Multiplying.__ $(3+\sqrt2)(3+2\sqrt2)=13+9\sqrt2$ and $(13+9\sqrt2)(3+2\sqrt2)=75+53\sqrt2$. So $(3,1)$, $(13,9)$ and $(75,53)$ form one chain. The other two form a second chain: $(5+3\sqrt2)(3+2\sqrt2)=27+19\sqrt2$. The next members, $437+309\sqrt2$ and $157+111\sqrt2$, are too large.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "-1",
      q: String.raw`Go one step back along the other chain: multiply out $(5+3\sqrt2)(3-2\sqrt2)=x+y\sqrt2$ and check that $x^2-2y^2=7$. Enter $y$.`,
      solution: String.raw`$15-10\sqrt2+9\sqrt2-12=3-\sqrt2$, and $9-2=7$. So $y=-1$: a chain can contain solutions with a negative coordinate.`
    },
    "e-brahma": {
      kind: "example",
      title: "Moving along $x^2-3y^2=13$",
      problem: String.raw`The equation $x^2-3y^2=13$ has the solution $(4,1)$. Multiply $4+\sqrt3$ by $2+\sqrt3$ and by $2-\sqrt3$, and check the norms. Is $5+2\sqrt3$ obtained from $4+\sqrt3$ by multiplying by a power of $2+\sqrt3$?`,
      solution: String.raw`__The products.__ $N\left(2+\sqrt3\right)=4-3=1$, so by {{ref:norm}} both products have norm $13$:
$$\begin{aligned}\left(4+\sqrt3\right)\left(2+\sqrt3\right)&=11+6\sqrt3,\\\left(4+\sqrt3\right)\left(2-\sqrt3\right)&=5-2\sqrt3.\end{aligned}$$
Indeed $121-108=13$ and $25-12=13$. The second gives the solution $(5,-2)$.

__Not in the chain.__ The chain of $4+\sqrt3\approx5.73$ is $\dots,\ 5-2\sqrt3\approx1.54,\ 4+\sqrt3,\ 11+6\sqrt3\approx21.39,\dots$, each member about $3.73$ times the previous one. The number $5+2\sqrt3\approx8.46$ lies strictly between $5.73$ and $21.39$, so it is not a member. The solution $(5,2)$ is the sign change of $(5,-2)$, and changing the sign of $y$ (conjugation) is not multiplication by a unit. Section 3 shows that $(5,2)$ starts a second chain.`
    },
    "c-brahma": {
      kind: "checkpoint",
      answer: "40",
      q: String.raw`Multiply $4+\sqrt3$, of norm $13$, by $7+4\sqrt3$, of norm $1$. Enter $x$ of the product $x+y\sqrt3$.`,
      solution: String.raw`$28+16\sqrt3+7\sqrt3+12=40+23\sqrt3$, and $1{,}600-3\cdot529=13$. So $x=40$.`
    },
    "e-normalize": {
      kind: "example",
      title: "Normalizing by a unit",
      answer: "2",
      problem: String.raw`Let $\varepsilon=3+2\sqrt2$. Find the integer $k$ with $1\le\left(41+29\sqrt2\right)\varepsilon^{-k}<\varepsilon$, and the number it gives.`,
      solution: String.raw`__Divide by $\varepsilon$.__ $\varepsilon^{-1}=\bar\varepsilon=3-2\sqrt2$ because $N(\varepsilon)=1$. Then
$$\begin{aligned}\left(41+29\sqrt2\right)\left(3-2\sqrt2\right)&=7+5\sqrt2\approx14.07,\\\left(7+5\sqrt2\right)\left(3-2\sqrt2\right)&=1+\sqrt2\approx2.41.\end{aligned}$$
The first is still at least $\varepsilon\approx5.83$, and the second lies in $[1,\varepsilon)$. So $k=\boxed{2}$ and the normalized number is $1+\sqrt2$.

__The norm survives.__ $N\left(41+29\sqrt2\right)=1{,}681-1{,}682=-1$, and $N\left(1+\sqrt2\right)=-1$ too. Normalizing by a norm-one unit never changes the norm, so $41+29\sqrt2$ is not a power of $\varepsilon$. Section 2 shows that it is a power of $1+\sqrt2$.`
    },
    "c-norm": {
      kind: "checkpoint",
      answer: "-4",
      q: String.raw`Find $N\left(\left(3+\sqrt5\right)\left(2+\sqrt5\right)\right)$ without multiplying out.`,
      solution: String.raw`$N\left(3+\sqrt5\right)=9-5=4$ and $N\left(2+\sqrt5\right)=4-5=-1$, so the norm is $-4$. Check: the product is $11+5\sqrt5$, and $121-125=-4$.`
    },
    "p-149": {
      kind: "practice",
      title: "Three steps along a chain",
      answer: "149",
      problem: String.raw`Write $\left(4+\sqrt3\right)\left(2+\sqrt3\right)^3=x+y\sqrt3$ and check that $x^2-3y^2=13$. Enter $x$.`,
      solution: String.raw`$\left(2+\sqrt3\right)^2=7+4\sqrt3$ and $\left(7+4\sqrt3\right)\left(2+\sqrt3\right)=26+15\sqrt3$. Then
$$\left(4+\sqrt3\right)\left(26+15\sqrt3\right)=149+86\sqrt3,$$
and $149^2-3\cdot86^2=22{,}201-22{,}188=13$. So $x=\boxed{149}$.`
    },
    "p-own-minus": {
      kind: "practice",
      title: "Changing the sign of a norm",
      proof: true,
      problem: String.raw`Prove that an integer $n$ can be written as $x^2-2y^2$ with integers $x$, $y$ if and only if $-n$ can. Is the same true for $x^2-3y^2$?`,
      solution: String.raw`The number $1+\sqrt2$ has norm $-1$. If $n=N(x+y\sqrt2)$, then by {{ref:norm}}
$$\begin{aligned}-n&=N\left(\left(x+y\sqrt2\right)\left(1+\sqrt2\right)\right)\\&=(x+2y)^2-2(x+y)^2.\end{aligned}$$
So $-n$ has the same form. Starting from $-n$ instead gives the other direction.

For $x^2-3y^2$ it is false. The number $1=1^2-3\cdot0^2$ has the form. If $-1=x^2-3y^2$, then $x^2\equiv-1\equiv2\pmod3$, but squares are $0$ or $1$ modulo $3$. So $-1$ does not have the form. $\square$

What decides is whether some $x+y\sqrt D$ has norm $-1$.`
    },
    "p-units2": {
      kind: "practice",
      title: "Units $x+y\\sqrt2$ below $100$",
      answer: "5",
      problem: String.raw`How many numbers $\eta=x+y\sqrt2$ with integers $x$, $y$ and $x^2-2y^2=\pm1$ satisfy $1<\eta<100$?`,
      solution: String.raw`__A finite search.__ By {{ref:unitpos}}, $x\ge1$ and $y\ge1$, so $x<100$ and $y\sqrt2<100$, that is, $y\le70$.

__The list.__ For $y=1,\dots,70$, one of $2y^2\pm1$ is a square only for $y=1,2,5,12,29,70$:
$$\begin{gathered}1+\sqrt2,\ 3+2\sqrt2,\ 7+5\sqrt2,\\17+12\sqrt2,\ 41+29\sqrt2,\end{gathered}$$
and $99+70\sqrt2\approx198$, which is too large. So there are $\boxed{5}$. They are $\left(1+\sqrt2\right)^k$ for $k=1,\dots,5$; Section 2 proves that every unit has this form.`
    },
    "e-seven": {
      kind: "example",
      title: "The fundamental unit for $D=7$",
      answer: "5",
      problem: String.raw`Use the continued fraction of $\sqrt7$ to find the least solution of $x^2-7y^2=1$ with $y\ge1$, prove that it is least, and count the solutions in positive integers with $x<10^6$.`,
      solution: String.raw`__A candidate.__ $\sqrt7=[2;\overline{1,1,1,4}]$, with convergents $\frac21,\frac31,\frac52,\frac83$. The last one before the end of the period gives $8^2-7\cdot3^2=64-63=1$.

__Least.__ For $y=1$ and $y=2$, $7y^2+1=8$ and $29$ are not squares. So $\varepsilon_1=8+3\sqrt7$.

__All solutions.__ By {{ref:fund}} the positive solutions are $\varepsilon_1^k$ with $k\ge1$ (powers with $k\le0$ are at most $1$). Multiplying by $8+3\sqrt7$, that is, $(x,y)\to(8x+21y,\ 3x+8y)$:
$$\begin{gathered}(8,\ 3),\ (127,\ 48),\ (2{,}024,\ 765),\\(32{,}257,\ 12{,}192),\ (514{,}088,\ 194{,}307),\end{gathered}$$
and the next has $x=8{,}193{,}151$. So there are $\boxed{5}$.`
    },
    "c-thirteen": {
      kind: "checkpoint",
      answer: "18",
      q: String.raw`$\sqrt{13}=[3;\overline{1,1,1,1,6}]$, and the last convergent before the end of the first period is $\frac{18}5$. Compute $18^2-13\cdot5^2$, check that no smaller $y\ge1$ makes $13y^2-1$ a square, and enter $x$ of the least solution of $x^2-13y^2=-1$.`,
      solution: String.raw`$324-325=-1$. For $y=1,2,3,4$, $13y^2-1=12,51,116,207$, none a square. So the least solution is $(18,5)$, and $x=18$.`
    },
    "e-square": {
      kind: "example",
      title: "A unit that misses solutions",
      answer: "3",
      problem: String.raw`The least solution of $x^2-12y^2=1$ is $(7,2)$, and the solutions of that equation give solutions $(x,2y)$ of $x^2-3y^2=1$. Which solutions of $x^2-3y^2=1$ in positive integers with $x<1{,}000$ are not obtained this way?`,
      solution: String.raw`__The fundamental unit.__ For $D=3$, $y=1$ already works: $4-3=1$. So $\varepsilon_1=2+\sqrt3$, and the unit $7+2\sqrt{12}=7+4\sqrt3$ is $\varepsilon_1^2$.

__The split.__ The positive solutions of $x^2-3y^2=1$ are $\varepsilon_1^k$, $k\ge1$:
$$(2,1),\ (7,4),\ (26,15),\ (97,56),\ (362,209),$$
then $(1{,}351,\ 780)$. By part 3 of {{ref:fund}}, the powers of $\varepsilon_1^2$ give only the even $k$: $(7,4)$ and $(97,56)$. The missed ones are the odd powers, $(2,1)$, $(26,15)$ and $(362,209)$, so $\boxed{3}$. They are exactly the solutions with $y$ odd, which cannot be $2y'$.`
    },
    "c-ten": {
      kind: "checkpoint",
      answer: "19",
      q: String.raw`$\sqrt{10}=[3;\overline6]$ has period $1$, and $3^2-10=-1$. Find the least solution of $x^2-10y^2=1$ with $y\ge1$. Enter $x$.`,
      solution: String.raw`By part 2 of {{ref:fund}}, $\varepsilon_1=\left(3+\sqrt{10}\right)^2=19+6\sqrt{10}$ (here $3+\sqrt{10}$ is the least unit, since $y=1$). Check: $361-360=1$. So $x=19$.`
    },
    "e-34": {
      kind: "example",
      title: "When $x^2-Dy^2=-1$ has no solution",
      answer: "35",
      problem: String.raw`Find the least solution of $x^2-34y^2=1$ with $y\ge1$, and decide whether $x^2-34y^2=-1$ has a solution.`,
      solution: String.raw`__The fundamental unit.__ For $y=1,\dots,6$, $34y^2+1=35,\ 137,\ 307,\ 545,\ 851,\ 1{,}225$, and only $1{,}225=35^2$ is a square. So $\varepsilon_1=35+6\sqrt{34}$, and the answer to the first part is $x=\boxed{35}$.

__The test.__ If a unit of norm $-1$ exists, part 2 of {{ref:fund}} gives $\varepsilon_1=\varepsilon_0^2$. Conversely, if $\varepsilon_1=\eta^2$ for a unit $\eta>1$, then $N(\eta)=-1$, since a norm-one unit $\eta$ with $1<\eta<\varepsilon_1$ cannot exist. So $x^2-34y^2=-1$ is solvable exactly when $35+6\sqrt{34}$ is the square of some $a+b\sqrt{34}$ with $a,b\ge1$. That needs $2ab=6$ and $a^2+34b^2=35$. The pairs $(a,b)=(1,3)$ and $(3,1)$ give $307$ and $43$. So there is no solution.

__No congruence sees this.__ With fractions there is a solution: $\left(\frac53\right)^2-34\left(\frac13\right)^2=\frac{25-34}9=-1$. Modulo any $m$ prime to $3$, the integers $x\equiv5\cdot3^{-1}$ and $y\equiv3^{-1}$ therefore satisfy $x^2-34y^2\equiv-1$. Modulo a power of $3$, $\left(\frac35\right)^2-34\left(\frac15\right)^2=-1$ does the same, and the Chinese remainder theorem joins the two. So the congruence is solvable for every modulus, and no congruence can rule the equation out. The unit test does.`
    },
    "p-29": {
      kind: "practice",
      title: "The fundamental unit for $D=29$",
      answer: "9801",
      problem: String.raw`$\sqrt{29}=[5;\overline{2,1,1,2,10}]$. Find the least unit greater than $1$ of the form $x+y\sqrt{29}$, and then the least solution of $x^2-29y^2=1$ with $y\ge1$. Enter $x$ of the second.`,
      solution: String.raw`__A candidate.__ The convergents are $\frac51,\frac{11}2,\frac{16}3,\frac{27}5,\frac{70}{13}$, and $70^2-29\cdot13^2=4900-4901=-1$.

__Least.__ For $y=1,\dots,12$, neither $29y^2-1$ nor $29y^2+1$ is a square (a check of $24$ numbers). By {{ref:unitpos}} a smaller unit would have a smaller $y$, so $\varepsilon_0=70+13\sqrt{29}$, of norm $-1$.

__The norm-one unit.__ By part 2 of {{ref:fund}},
$$\begin{aligned}\varepsilon_1=\varepsilon_0^2&=\left(4900+4901\right)+1820\sqrt{29}\\&=9801+1820\sqrt{29}.\end{aligned}$$
So $x=\boxed{9801}$.`
    },
    "p-own-minusone": {
      kind: "practice",
      title: "When the norm cannot be $-1$",
      proof: true,
      problem: String.raw`Let $D$ be a positive integer for which $x^2-Dy^2=-1$ has a solution in integers. Prove that $D$ is not divisible by $4$ or by any prime $p\equiv3\pmod4$. Then use {{ref:e-34}} to show that the converse is false.`,
      solution: String.raw`Every divisor of $D$ divides $x^2+1$, since $x^2+1=Dy^2$.

If $4\mid D$, then $x^2\equiv-1\equiv3\pmod4$, and no square is $3$ modulo $4$. If a prime $p\equiv3\pmod4$ divided $D$, then $x^2\equiv-1\pmod p$, and $-1$ is not a square modulo such a prime (N2.6.3). So neither can happen.

The converse would say that every $D$ without such divisors has a solution. But $34=2\cdot17$ is not divisible by $4$, and $17\equiv1\pmod4$, while {{ref:e-34}} shows that $x^2-34y^2=-1$ has no solution. $\square$`
    },
    "p-units5": {
      kind: "practice",
      title: "Units $x+y\\sqrt5$ below $1000$",
      answer: "4",
      problem: String.raw`How many numbers $\eta=x+y\sqrt5$ with integers $x$, $y$ and $x^2-5y^2=\pm1$ satisfy $1<\eta<1{,}000$?`,
      solution: String.raw`__The least unit.__ $y=1$: $5-1=4=2^2$, so $2+\sqrt5$ is a unit of norm $-1$, and by {{ref:unitpos}} it is the least unit greater than $1$.

__All units.__ By part 2 of {{ref:fund}}, the units greater than $1$ are $\left(2+\sqrt5\right)^k$ for $k\ge1$:
$$2+\sqrt5,\ 9+4\sqrt5,\ 38+17\sqrt5,\ 161+72\sqrt5,$$
about $4.24$, $17.9$, $76.0$ and $322$, and the next is about $1{,}364$. So there are $\boxed{4}$.`
    },
    "e-seeds7": {
      kind: "example",
      title: "All solutions of $x^2-2y^2=7$",
      answer: "2",
      problem: String.raw`Find the seeds of $x^2-2y^2=7$ for $\varepsilon=3+2\sqrt2$, and so describe all the solutions. How many seeds are there?`,
      solution: String.raw`__The box.__ $\varepsilon<5.83$, so by {{ref:seeds}} a seed has $|x|<\frac{5.83+7}2<6.42$ and $|y|\sqrt2<6.42$: $|x|\le6$ and $|y|\le4$.

__The search.__ $x^2=7+2y^2$ for $|y|\le4$ gives $7,9,15,25,39$, so the candidates are $(\pm3,\pm1)$ and $(\pm5,\pm3)$. In $[1,5.83)$:
- $3+\sqrt2\approx4.41$ and $3-\sqrt2\approx1.59$ are seeds;
- $5+3\sqrt2\approx9.24$ is too large, and $5-3\sqrt2\approx0.76$ too small;
- every candidate with $x<0$ is negative.

So there are $\boxed{2}$ seeds, and every solution is $\pm\left(3\pm\sqrt2\right)\left(3+2\sqrt2\right)^k$.

__The second chain.__ $(3-\sqrt2)(3+2\sqrt2)=5+3\sqrt2$, so the chain of the seed $3-\sqrt2$ is the chain of $(5,3)$. A search that kept only seeds with positive coordinates would have found $(3,1)$ alone and lost every solution in this chain.`
    },
    "c-neg7": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`How many seeds does $x^2-2y^2=-7$ have for $\varepsilon=3+2\sqrt2$?`,
      solution: String.raw`The box is the same: $|x|\le6$, $|y|\le4$. $x^2=2y^2-7$ gives $(\pm1,\pm2)$ and $(\pm5,\pm4)$. In $[1,5.83)$ lie $1+2\sqrt2\approx3.83$ and $-1+2\sqrt2\approx1.83$; $5+4\sqrt2\approx10.66$ is too large, $-5+4\sqrt2\approx0.66$ too small, and the rest are negative. So there are $2$ seeds.`
    },
    "e-13": {
      kind: "example",
      title: "Seeds with a negative coordinate",
      answer: "10",
      problem: String.raw`Find the seeds of $x^2-3y^2=13$ for $\varepsilon=2+\sqrt3$, and count the solutions in positive integers with $x<1{,}000$.`,
      solution: String.raw`__The box.__ $\varepsilon<3.74$, so $|x|<\frac{3.74+13}2<8.4$ and $|y|\sqrt3<8.4$: $|x|\le8$, $|y|\le4$. $x^2=13+3y^2$ gives $13,16,25,40,61$, so the candidates are $(\pm4,\pm1)$ and $(\pm5,\pm2)$.

__The seeds.__ In $[1,3.74)$ lie $4-\sqrt3\approx2.27$ and $5-2\sqrt3\approx1.54$; $4+\sqrt3$ and $5+2\sqrt3$ are too large. Both seeds have $y<0$. One step up each chain swaps the two familiar solutions:
$$\begin{aligned}\left(4-\sqrt3\right)\left(2+\sqrt3\right)&=5+2\sqrt3,\\\left(5-2\sqrt3\right)\left(2+\sqrt3\right)&=4+\sqrt3.\end{aligned}$$
This confirms that $(4,1)$ and $(5,2)$ lie in different chains.

__The count.__ Here $n>0$, so every positive solution has $x>0$, and in each chain $y$ is negative at the seed and positive from the next member on. Multiplying by $2+\sqrt3$:
- chain of $5+2\sqrt3$: $x=5,16,59,220,821$;
- chain of $4+\sqrt3$: $x=4,11,40,149,556$.

The next members have $x=3{,}064$ and $2{,}075$. So there are $\boxed{10}$.`
    },
    "c-chains": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Let $n\ne0$, let $\varepsilon>1$ have norm $1$, and suppose that $x^2-Dy^2=n$ has a solution. Which statement is always true?`,
      choices: [String.raw`Multiplying one solution by $\pm\varepsilon^k$ for all integers $k$ gives every solution.`, String.raw`If $(x,y)$ is a solution, then $(x,-y)$ lies in the same chain.`, String.raw`Replacing $\varepsilon$ by $\varepsilon^2$ doubles the number of seeds.`, String.raw`Every seed has $x\ge0$ and $y\ge0$.`],
      solution: String.raw`(C). By part 3 of {{ref:fund}}, or by comparing the windows $[1,\varepsilon)$ and $\left[1,\varepsilon^2\right)$, each chain of $\varepsilon$ splits into two chains of $\varepsilon^2$, and each chain has one seed. The tempting (A) is true for $n=1$ with the fundamental unit, but $x^2-2y^2=7$ has two chains. (B) fails for $x^2-3y^2=13$, where $(4,1)$ and $(4,-1)$ lie in different chains. (D) fails for the same equation: its seeds are $4-\sqrt3$ and $5-2\sqrt3$.`
    },
    "p-gen7": {
      kind: "practice",
      title: "$x^2-7y^2=2$",
      answer: "3",
      problem: String.raw`How many solutions of $x^2-7y^2=2$ in positive integers have $x<10^4$?`,
      solution: String.raw`__The seeds.__ $\varepsilon_1=8+3\sqrt7<15.95$ ({{ref:e-seven}}), so a seed has $|x|<\frac{15.95+2}2<9$ and $|y|\sqrt7<9$: $|y|\le3$. $x^2=2+7y^2$ gives $2,9,30,65$, so the candidates are $(\pm3,\pm1)$. Only $3+\sqrt7\approx5.65$ lies in $[1,15.95)$; $3-\sqrt7\approx0.35$ is below $1$. One seed, one chain.

__The chain.__ $(x,y)\to(8x+21y,\ 3x+8y)$ gives $(3,1)$, $(45,17)$, $(717,271)$, then $x=11{,}427$. So there are $\boxed{3}$.`
    },
    "p-threechains": {
      kind: "practice",
      answer: "7",
      problem: String.raw`How many solutions of $x^2-10y^2=9$ in positive integers have $x<10^4$?`,
      solution: String.raw`One family is easy to see: multiply a solution of $x^2-10y^2=1$ by $3$. The seeds show whether there are others.

__The seeds.__ The fundamental unit is $\varepsilon_1=19+6\sqrt{10}<38$, from $19^2-10\cdot6^2=1$. A seed has $|x|<\frac{38+9}2$ and $|y|\sqrt{10}<\frac{38+9}2$, so $|y|\le7$. For $|y|=0,1,\dots,7$ the number $9+10y^2$ is
$$9,\ 19,\ 49,\ 99,\ 169,\ 259,\ 369,\ 499,$$
a square only for $|y|=0,2,4$. Of the candidates $3$, $7\pm2\sqrt{10}$ and $13\pm4\sqrt{10}$, those in $[1,\varepsilon_1)$ are
$$3,\qquad7+2\sqrt{10}\approx13.3,\qquad13+4\sqrt{10}\approx25.6.$$
So there are three chains.

__The chains.__ Multiplying by $\varepsilon_1$ sends $(x,y)$ to $(19x+60y,\ 6x+19y)$. Going back from a seed gives a number below $1$, for which $y<0$. So we only go forward:

- from $(3,0)$, which has $y=0$ and does not count: $(57,18)$, $(2{,}163,684)$, then $x=82{,}137$;
- from $(7,2)$: $(7,2)$, $(253,80)$, $(9{,}607,3{,}038)$, then $x>10^4$;
- from $(13,4)$: $(13,4)$, $(487,154)$, then $x=18{,}493$.

The chains give $2+3+2=\boxed7$ solutions.`
    },
    "p-neg7": {
      kind: "practice",
      title: "$x^2-2y^2=-7$",
      answer: "7",
      problem: String.raw`How many solutions of $x^2-2y^2=-7$ in positive integers have $x<1{,}000$?`,
      solution: String.raw`__The seeds.__ By {{ref:c-neg7}} they are $1+2\sqrt2$ and $-1+2\sqrt2$. Here $n<0$, so every positive solution has $y>0$, and $x$ changes sign at most once along a chain.

__The chains.__ $(x,y)\to(3x+4y,\ 2x+3y)$:
- from $(1,2)$: $(11,8)$, $(65,46)$, $(379,268)$, then $x=2{,}209$;
- from $(-1,2)$: $(5,4)$, $(31,22)$, $(181,128)$, then $x=1{,}055$.

The first chain gives $4$ solutions with $x>0$ (including $(1,2)$) and the second $3$. So there are $\boxed{7}$.`
    },
    "e-trace": {
      kind: "example",
      title: "Last two digits along a chain",
      answer: "37",
      problem: String.raw`Write $\left(3+2\sqrt2\right)^k=x_k+y_k\sqrt2$. Find the last two digits of $x_{100}$.`,
      solution: String.raw`__The recurrence.__ By {{ref:trace}} with $a=3$, $x_{k+1}=6x_k-x_{k-1}$, with $x_0=1$ and $x_1=3$.

__Modulo $100$.__ Run the recurrence on remainders:
$$\begin{gathered}1,3,17,99,77,63,1,43,57,99,37,23,\\1,83,97,99,97,83,1,23,37,99,57,43,\\1,63,77,99,17,3,1,3.\end{gathered}$$
The pair $(1,3)$ returns at $k=30$, so by part 2 of {{ref:trace}} the remainders repeat with period $30$. Then $x_{100}\equiv x_{10}\equiv\boxed{37}\pmod{100}$.

__A check.__ The list reads the same backwards from $k=30$, as it should: $x_{-k}=x_k$, because $\varepsilon^{-k}=\bar\varepsilon^k$ has the same $x$.`
    },
    "c-trace": {
      kind: "checkpoint",
      answer: "3363",
      q: String.raw`The $x$-coordinates of $\left(3+2\sqrt2\right)^k$ begin $1,3,17,99,577$. Use the recurrence to find the next one.`,
      solution: String.raw`$6\cdot577-99=3{,}363$. Check: $\left(577+408\sqrt2\right)\left(3+2\sqrt2\right)=3{,}363+2{,}378\sqrt2$.`
    },
    "e-zero": {
      kind: "example",
      title: "A zero that is not a return",
      answer: "7",
      problem: String.raw`Write $\left(3+2\sqrt2\right)^k=x_k+y_k\sqrt2$. Find the least $k\ge1$ with $13\mid y_k$. Is $\left(x_k,y_k\right)\equiv(1,0)\pmod{13}$ there?`,
      solution: String.raw`__The remainders.__ Both coordinates satisfy $u_{k+1}=6u_k-u_{k-1}$. Modulo $13$:
$$\begin{aligned}y_k&:\ 0,2,12,5,5,12,2,0,\\x_k&:\ 1,3,4,8,5,9,10,12,\end{aligned}$$
for $k=0,\dots,7$. So the least $k$ is $\boxed{7}$.

__Not a return.__ $x_7\equiv12\equiv-1$, so $\varepsilon^7\equiv-1\pmod{13}$, in the sense that both coordinates of $\varepsilon^7+1$ are divisible by $13$. This is forced: $x_7^2-2y_7^2=1$ with $13\mid y_7$ gives $x_7^2\equiv1$, so $x_7\equiv\pm1$, and here the sign is $-1$. From $k=7$ on the sequence repeats with signs changed, $y_{7+k}\equiv-y_k$, and the pairs return to $(1,0)$ only at $k=14$.`
    },
    "c-period": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`Modulo $7$ instead: what is the least period of the pairs $\left(x_k,y_k\right)$ for $\left(3+2\sqrt2\right)^k$?`,
      solution: String.raw`$y_k=0,2,12,70$ and $x_k=1,3,17,99$ for $k=0,1,2,3$. The first $y_k$ with $k\ge1$ divisible by $7$ is $y_3=70$, and $x_3=99\equiv1\pmod7$. So the pair $(1,0)$ is back at $k=3$, and the period is $3$. This zero is a return, because the sign is $+1$; modulo $13$ it was $-1$, and the period was twice the first zero index.`
    },
    "e-smt23": {
      kind: "example",
      slug: "2023-smt-general-25",
      answer: "sqrt(17)/2",
      solution: String.raw`__The recurrence.__ The invariant $F_{n+1}F_{n-1}-F_n^2=(-1)^n\cdot2$ alternates in sign, so part 2 of {{ref:inv}} gives $F_{n+1}-F_{n-1}=tF_n$ with a constant $t$, as long as no term is $0$. None is: $F_0$ and $F_1$ are positive, and since $t$ turns out to be positive, each new term $tF_n+F_{n-1}$ is positive too.

__The constant.__ For $n=1$: $F_2\cdot2-9=-2$, so $F_2=\frac72$. Then $t=\frac{F_2-F_0}{F_1}=\frac{3/2}3=\frac12$.

__The roots.__ A sequence $ar_1^n+br_2^n$ satisfies $F_{n+1}=(r_1+r_2)F_n-r_1r_2F_{n-1}$. Two values of $n$ determine the coefficients $r_1+r_2$ and $-r_1r_2$, because $F_0F_2-F_1^2=-2\ne0$. So they are $\frac12$ and $1$, and $r_1$, $r_2$ are the roots of $r^2-\frac12r-1=0$. Their difference is
$$\sqrt{\frac14+4}=\boxed{\frac{\sqrt{17}}2}.$$
A check: the recurrence gives $F_3=\frac74+3=\frac{19}4$, and the invariant at $n=2$ gives $3F_3=F_2^2+2=\frac{57}4$, the same.`
    },
    "p-own-two": {
      kind: "practice",
      title: "Two squares at once",
      answer: "388080",
      problem: String.raw`Find the third smallest positive integer $n$ for which $2n+1$ and $3n+1$ are both perfect squares.`,
      solution: String.raw`Let $2n+1=a^2$ and $3n+1=b^2$ with $a,b\ge1$. Eliminating $n$ gives $3a^2-2b^2=1$. Conversely, a solution of this equation has $a$ odd, and $n=\frac{a^2-1}2$ satisfies both conditions.

Multiply by $3$ and put $x=3a$: $x^2-6b^2=3$. In every solution $3\mid x$, so nothing is lost. The unit is $\varepsilon=5+2\sqrt6$. By {{ref:seeds}} a seed has $|b|\sqrt6<\frac{\varepsilon+3}2<6.5$, so $|b|\le2$. Only $b=\pm1$ makes $6b^2+3$ a square, and only $3+\sqrt6$ is at least $1$. So there is one chain, $\left(3+\sqrt6\right)\varepsilon^k$.

The next member is $\left(3+\sqrt6\right)\left(5+2\sqrt6\right)=27+11\sqrt6$. By {{ref:trace}} each $x$ is $10$ times the one before it minus the one before that:
$$\begin{gathered}x=3,\ 27,\ 267,\ 2{,}643,\dots,\\a=1,\ 9,\ 89,\ 881,\dots\end{gathered}$$
The members with $k<0$ are the same numbers with $b$ negative. So $n=\frac{a^2-1}2$ is $0,\ 40,\ 3960,\ 388080,\dots$, and the third positive one is $\boxed{388080}$. (Check: $3\cdot388080+1=1079^2$.)`
    },
    "p-filter": {
      kind: "practice",
      title: "A divisibility filter on two chains",
      answer: "8",
      problem: String.raw`How many solutions $(x,y)$ of $x^2-2y^2=7$ in positive integers with $x<10^6$ have $3\mid y$?`,
      solution: String.raw`__The chains.__ By {{ref:e-seeds7}} the positive solutions lie in the chains of $3+\sqrt2$ (from $k=0$) and of $3-\sqrt2$ (from $k=1$, since $y<0$ at $k=0$).

__The filter.__ $y_{k+1}=6y_k-y_{k-1}\equiv-y_{k-1}\pmod3$. In the first chain $y_0=1$ and $y_1=9$; in the second $y_0=-1$ and $y_1=3$. In both, $y_1\equiv0$ and $y_0\not\equiv0$, so $3\mid y_k$ exactly for odd $k$.

__The count.__ The first chain has $x_k=3,\ 13,\ 75,\ 437,\ 2{,}547,\ 14{,}845,\ 86{,}523,\ 504{,}293$ for $k=0,\dots,7$, then $2{,}939{,}235$. The second has $x_k=5,\ 27,\ 157,\ 915,\ 5{,}333,\ 31{,}083,\ 181{,}165$ for $k=1,\dots,7$, then $1{,}055{,}907$. The odd $k$ are $1,3,5,7$ in each chain, so there are $\boxed{8}$.`
    },
    "p-bmt16": {
      kind: "practice",
      slug: "2016-bmt-discrete-math-9",
      answer: "73",
      hints: [String.raw`What is $\left(\sqrt6+\sqrt7\right)^2$, and how large is its conjugate?`],
      solution: String.raw`__Square first.__ $\left(\sqrt6+\sqrt7\right)^{1000}=\alpha^{500}$ with $\alpha=13+2\sqrt{42}$, and $N(\alpha)=169-168=1$. So $\bar\alpha=13-2\sqrt{42}=\frac1\alpha$ lies between $0$ and $1$.

__An integer just above.__ $S_n=\alpha^n+\bar\alpha^n$ is an integer, and by {{ref:trace}} $S_{n+1}=26S_n-S_{n-1}$, with $S_0=2$ and $S_1=26$. Since $0<\bar\alpha^{500}<1$, the integer part of $\alpha^{500}$ is $S_{500}-1$.

__Modulo $100$.__ The remainders are $2,26,74,98,74,26,2,26,\dots$, with period $6$. As $500\equiv2\pmod6$, $S_{500}\equiv74$, and $\left\lfloor\alpha^{500}\right\rfloor\equiv73$. So $a=7$, $b=3$ and $10a+b=\boxed{73}$.`
    },
    "e-approx": {
      kind: "example",
      title: "Fractions just above $\\sqrt2$",
      answer: "4",
      problem: String.raw`How many fractions $\frac xy$ with positive integers $x$, $y$ and $y\le1{,}000$ satisfy $0<\frac xy-\sqrt2<\frac1{2y^2}$?`,
      solution: String.raw`__The norm.__ Let $N=x^2-2y^2$. By {{ref:approx}}, $\frac xy>\sqrt2$ means $N>0$, and
$$N=y\left(x+y\sqrt2\right)\left(\frac xy-\sqrt2\right)<\frac{x+y\sqrt2}{2y}.$$
Since $\frac xy<\sqrt2+\frac12$, the right side is below $\sqrt2+\frac14<2$. So $N=1$.

__The converse.__ If $N=1$, then $\frac xy-\sqrt2=\frac1{y\left(x+y\sqrt2\right)}$, which is below $\frac1{2y^2}$ exactly when $x+y\sqrt2>2y$. That holds, since $x>y$.

__The count.__ The positive solutions of $x^2-2y^2=1$ are $\left(3+2\sqrt2\right)^k$: $y=2,12,70,408$, then $2{,}378$. So there are $\boxed{4}$ fractions: $\frac32$, $\frac{17}{12}$, $\frac{99}{70}$ and $\frac{577}{408}$.`
    },
    "c-sign": {
      kind: "checkpoint",
      answer: "-1",
      q: String.raw`Is $\frac75$ above or below $\sqrt2$? Enter the norm $7^2-2\cdot5^2$ that decides it.`,
      solution: String.raw`$49-50=-1<0$, so by {{ref:approx}} $\frac75$ is below $\sqrt2$, by $\frac1{5\left(7+5\sqrt2\right)}$.`
    },
    "p-below": {
      kind: "practice",
      title: "Fractions just below $\\sqrt2$",
      answer: "9",
      problem: String.raw`How many fractions $\frac xy$ with positive integers $x$, $y$ and $y\le1{,}000$ satisfy $0<\sqrt2-\frac xy<\frac1{y^2}$?`,
      solution: String.raw`__The possible norms.__ $N=x^2-2y^2<0$, and $|N|=y\left(x+y\sqrt2\right)\left(\sqrt2-\frac xy\right)<\frac xy+\sqrt2<2\sqrt2$. So $N=-1$ or $N=-2$.

__Which solutions qualify.__ For $N=-1$ the error is $\frac1{y\left(x+y\sqrt2\right)}$, below $\frac1{y^2}$ exactly when $x+y\sqrt2>y$: always. For $N=-2$ it is $\frac2{y\left(x+y\sqrt2\right)}$, below $\frac1{y^2}$ exactly when $x>\left(2-\sqrt2\right)y$. That holds, since $x^2=2y^2-2\ge y^2$ for $y\ge2$ gives $x\ge y$.

__$N=-1$.__ The solutions are the odd powers of $1+\sqrt2$ ({{ref:fund}}): $y=1,5,29,169,985$, five of them.

__$N=-2$.__ $x$ is even; with $x=2u$, $y^2-2u^2=1$, so $y=3,17,99,577$ (and $y=1$ gives $x=0$). Four more: $\frac43,\frac{24}{17},\frac{140}{99},\frac{816}{577}$.

The total is $\boxed{9}$.`
    },
    "p-justover": {
      kind: "practice",
      answer: "99",
      problem: String.raw`Find the smallest positive integer $y$ for which $y\sqrt2$ is more than an integer by less than $\frac1{100}$.`,
      solution: String.raw`Let $x$ be the integer just below $y\sqrt2$, and let $N=2y^2-x^2$, a positive integer. Then
$$y\sqrt2-x=\frac N{y\sqrt2+x},$$
so the condition is $y\sqrt2+x>100N$.

__The possible norms.__ Since $y\sqrt2+x<2\sqrt2\,y$, the condition needs $y>\frac{100N}{2\sqrt2}>35N$. For $N\ge3$ this means $y>105$. We look for a solution with $y\le105$ first, so $N=1$ or $N=2$.

- $N=1$: $2y^2-x^2=1$ has $y=1,5,29,169,\dots$ ({{ref:fund}}, the odd powers of $1+\sqrt2$), and $y>35$ is needed. None is between $36$ and $105$.
- $N=2$: $x=2u$ is even and $y^2-2u^2=1$, so $y=1,3,17,99,\dots$. Here $y>70$ is needed, and the first is $y=99$, with $u=70$ and $x=140$.

__Check.__ $99\sqrt2+140>200$, so $99\sqrt2-140=\frac2{99\sqrt2+140}<\frac1{100}$. The smallest $y$ is $\boxed{99}$.`
    },
    "p-aime98": {
      kind: "practice",
      slug: "1998-aime-8",
      answer: "618",
      solution: String.raw`__The terms.__ With $a_1=1{,}000$ and $a_2=x$, the rule $a_{n+2}=a_n-a_{n+1}$ gives
$$\begin{gathered}1{,}000-x,\ 2x-1{,}000,\ 2{,}000-3x,\\5x-3{,}000,\ \dots,\ a_{12}=89x-55{,}000,\\a_{13}=89{,}000-144x,\end{gathered}$$
with Fibonacci coefficients of alternating sign.

__The window.__ A sequence with at least $13$ nonnegative terms needs every inequality up to $a_{13}\ge0$. The last two give
$$\frac{55{,}000}{89}\le x\le\frac{89{,}000}{144},$$
that is, $617.98\dots\le x\le618.05\dots$, and the earlier inequalities give wider windows around the same point (the ratios $\frac{F_{k-1}}{F_k}$ approach $\frac1\varphi$ from alternating sides). So $x=618$, and then $a_{14}=233\cdot618-144{,}000=-6$ is the first negative term: $14$ terms.

__No longer sequence.__ $15$ terms would need $a_{14}=233x-144{,}000\ge0$, so $x\ge618.02\dots$, together with $x\le618.05\dots$: no integer. So the answer is $x=\boxed{618}$.`
    },
    "e-gcd": {
      kind: "example",
      title: "A Fibonacci gcd",
      answer: "89",
      problem: String.raw`Find $\gcd\left(F_{2024},F_{1001}\right)$.`,
      solution: String.raw`By {{ref:fibdiv}} the answer is $F_{\gcd(2024,1001)}$. The Euclidean algorithm: $2024=2\cdot1001+22$, $1001=45\cdot22+11$, $22=2\cdot11$. So $\gcd(2024,1001)=11$ and the answer is $F_{11}=\boxed{89}$.`
    },
    "c-z": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`Find $z(7)$, the least $k\ge1$ with $7\mid F_k$.`,
      solution: String.raw`$F_1,\dots,F_8=1,1,2,3,5,8,13,21$, and $21$ is the first multiple of $7$. So $z(7)=8$, and $7\mid F_n$ exactly when $8\mid n$.`
    },
    "e-pisano": {
      kind: "example",
      title: "The period of Fibonacci numbers modulo $7$",
      answer: "16",
      problem: String.raw`Find the period of the pairs $\left(F_n,F_{n+1}\right)$ modulo $7$.`,
      solution: String.raw`__The first zero.__ $z(7)=8$ ({{ref:c-z}}), and $c=F_9=34\equiv6\equiv-1\pmod7$. Part 5 of {{ref:fibdiv}} predicts $c^2\equiv(-1)^8=1$, and indeed $36\equiv1$.

__The period.__ $c$ has order $2$, so the period is $8\cdot2=\boxed{16}$. The remainders show it:
$$\begin{gathered}0,1,1,2,3,5,1,6,\\0,6,6,5,4,2,6,1,\end{gathered}$$
and then $0,1$ again. The second row is the first times $-1$: the zero at $n=8$ is halfway through the period.`
    },
    "c-doubling": {
      kind: "checkpoint",
      answer: "6765",
      q: String.raw`Given $F_{10}=55$ and $F_{11}=89$, use doubling to find $F_{20}$.`,
      solution: String.raw`$F_{20}=F_{10}\left(2F_{11}-F_{10}\right)=55\cdot123=6{,}765$.`
    },
    "c-count12": {
      kind: "checkpoint",
      answer: "83",
      q: String.raw`For how many $n$ with $1\le n\le1{,}000$ is $F_n$ divisible by $12$?`,
      solution: String.raw`$z(4)=6$ ($F_6=8$) and $z(3)=4$ ($F_4=3$). So $12\mid F_n$ exactly when $6\mid n$ and $4\mid n$, that is, $12\mid n$: $\left\lfloor\frac{1{,}000}{12}\right\rfloor=83$ values.`
    },
    "e-amc24": {
      kind: "example",
      slug: "2024-amc-10b-23",
      answer: "B",
      solution: String.raw`__The ratio.__ Part 1 of {{ref:fibdiv}} with $m=n$ gives $F_{2n}=F_n\left(F_{n+1}+F_{n-1}\right)$, so $\frac{F_{2n}}{F_n}=F_{n-1}+F_{n+1}=L_n$, the companion sequence.

__The sum.__ $\sum_{n=1}^{10}L_n=\sum_{n=1}^{10}F_{n-1}+\sum_{n=1}^{10}F_{n+1}$. Using $F_0+F_1+\dots+F_k=F_{k+2}-1$, the first sum is $F_{11}-1=88$ and the second is $\left(F_{13}-1\right)-F_0-F_1=231$. The total is $319$, answer $\boxed{\textbf{(B)}}$.`
    },
    "p-100": {
      kind: "practice",
      title: "$F_{2024}$ modulo $100$",
      answer: "93",
      problem: String.raw`Find the last two digits of $F_{2024}$.`,
      solution: String.raw`__The period modulo $100$.__ Modulo $4$: $z(4)=6$ and $F_7=13\equiv1$, so the period is $6$. Modulo $25$: $5\mid F_n$ exactly for $5\mid n$, and among $F_5=5$, $F_{10}=55$, $F_{15}=610$, $F_{20}=6765$, $F_{25}=75025=25\cdot3001$ the first multiple of $25$ is $F_{25}$, so $z(25)=25$. Then $c=F_{26}=121393\equiv18$, and $18^2=324\equiv-1$, so $c$ has order $4$ and the period is $100$. Modulo $100$ the period is $\operatorname{lcm}(6,100)=300$.

__Reduce.__ $2024\equiv224\pmod{300}$, so $F_{2024}\equiv F_{224}$.

__Doubling.__ $224=7\cdot32$. Start from $F_7=13$, $F_8=21$ and apply part 4 of {{ref:fibdiv}} five times, modulo $100$:
$$\begin{gathered}\left(F_{14},F_{15}\right)\equiv(77,10),\ \left(F_{28},F_{29}\right)\equiv(11,29),\\\left(F_{56},F_{57}\right)\equiv(17,62),\ \left(F_{112},F_{113}\right)\equiv(19,33),\end{gathered}$$
and $F_{224}\equiv19\left(2\cdot33-19\right)=893$. The last two digits are $\boxed{93}$.`
    },
    "p-chmmc10": {
      kind: "practice",
      slug: "2010-chmmc-fall-individual-12",
      answer: "112",
      solution: String.raw`__Exponents modulo $3$.__ $x^3\equiv1$ modulo $x^3-1$, so $x^{F_k}$ leaves the remainder $x^{F_k\bmod3}$. Here $F_0=F_1=1$, and the remainders of $F_k$ modulo $3$ repeat with period $8$:
$$1,1,2,0,2,2,1,0.$$

__Count.__ One period has three $1$s, three $2$s and two $0$s. The $100$ terms are $12$ periods and the four terms $1,1,2,0$. So the remainder $1$ occurs $38$ times, $2$ occurs $37$ times and $0$ occurs $25$ times: $a=37$, $b=38$, $c=25$, and $2a+b=\boxed{112}$.`
    },
    "p-pumac10": {
      kind: "practice",
      slug: "2010-pumac-division-a-combinatorics-8",
      answer: "3",
      hints: [String.raw`What is the sum of the $\binom ab$ with $a+b=s$, for $s=0,1,2,3,4$?`],
      solution: String.raw`__Diagonals of Pascal's triangle.__ Let $D_s=\sum_b\binom{s-b}b$, the sum over $a+b=s$. Pascal's rule $\binom{s-b}b=\binom{s-1-b}b+\binom{s-1-b}{b-1}$ gives $D_s=D_{s-1}+D_{s-2}$, and $D_0=D_1=1$, so $D_s=F_{s+1}$. Then
$$N=\sum_{j=0}^{49}F_{2j+1}=F_{100},$$
since $F_1+F_3+\dots+F_{2k-1}=F_{2k}$ (each $F_{2j+1}=F_{2j+2}-F_{2j}$, and the sum telescopes).

__Modulo $144$.__ $144=F_{12}$, so $z(144)=12$ and $c=F_{13}=233\equiv89$. By part 5 of {{ref:fibdiv}}, $F_{12+n}\equiv89F_n$, and $89^2=7{,}921=55\cdot144+1$. Then $F_{100}=F_{12\cdot8+4}\equiv89^8F_4=3$. So the remainder is $\boxed{3}$.`
    },
    "p-chmmc17": {
      kind: "practice",
      slug: "2017-chmmc-individual-15",
      answer: "1207",
      hints: [String.raw`How are $a_0,a_1,\dots,a_5$ related to powers of $2$?`],
      solution: String.raw`__The form of the terms.__ $a_0=\frac52=2+2^{-1}$, $a_1=2=2^0+2^0$, $a_2=\frac52$. Suppose $a_n=2^{c_n}+2^{-c_n}$ with $c_0=1$, $c_1=0$, $c_2=1$. Then
$$\begin{aligned}a_na_{n-1}&=2^{c_n+c_{n-1}}+2^{-(c_n+c_{n-1})}\\&\quad+2^{c_n-c_{n-1}}+2^{c_{n-1}-c_n},\end{aligned}$$
so $c_{n+1}=c_n+c_{n-1}$ works provided $c_{n-2}=c_n-c_{n-1}$, which is the same recurrence one step earlier. By induction $c_n=F_{n-1}$ (with $F_{-1}=1$).

__Lucky.__ With $c=F_{m-1}$, $a_m=\frac{4^c+1}{2^c}$ in lowest terms, so $p+q=4^c+2^c+1$. Since $(2^c-1)\left(4^c+2^c+1\right)=8^c-1$, the condition $13\mid4^c+2^c+1$ says that $2^c$ has order $3$ modulo $13$. $2$ has order $12$, so this holds exactly when $4\mid c$ and $3\nmid c$.

__Indices.__ $4\mid F_k$ exactly when $6\mid k$ ($z(4)=6$), and $3\mid F_k$ exactly when $4\mid k$ ($z(3)=4$). So $k=m-1$ must be divisible by $6$ but not by $4$: $k\equiv6\pmod{12}$, $m\equiv7\pmod{12}$. The lucky numbers are $7,19,31,\dots$, and the $101$st is $7+12\cdot100=\boxed{1{,}207}$.`
    },
    "p-pumac11": {
      kind: "practice",
      slug: "2011-pumac-division-a-number-theory-7",
      answer: "34",
      solution: String.raw`__Doubling in disguise.__ The first terms are $1,1,1,2,3,5,21,34,987,1597$: $g_{2n}=F_{2^n}$ and $g_{2n+1}=F_{2^n+1}$. Indeed, if $g_{2n-2}=F_m$ and $g_{2n-1}=F_{m+1}$ with $m=2^{n-1}$, the two rules are part 4 of {{ref:fibdiv}}:
$$\begin{aligned}g_{2n}&=F_m\left(2F_{m+1}-F_m\right)=F_{2m},\\g_{2n+1}&=F_m^2+F_{m+1}^2=F_{2m+1}.\end{aligned}$$

__The index.__ $2011=2\cdot1005+1$, so $g_{2011}=F_{2^{1005}+1}$.

__Modulo $216=8\cdot27$.__ The period of the pairs is $12$ modulo $8$ ($z(8)=6$, $F_7=13\equiv5$, $5^2\equiv1$) and $72$ modulo $27$ ($z(27)=36$, $F_{37}\equiv-1$), so $72$ modulo $216$. And $2^{1005}\equiv8\pmod{72}$: it is $\equiv0\pmod8$, and modulo $9$, $2$ has order $6$ and $1005\equiv3$, so $2^{1005}\equiv8$. So $g_{2011}\equiv F_9=\boxed{34}$.`
    },
    "r-aime02": {
      kind: "practice",
      slug: "2002-aime-i-8",
      answer: "748",
      solution: String.raw`__The ninth term.__ $a_3=a_1+a_2$, and so on, give $a_9=F_7a_1+F_8a_2=13a_1+21a_2$. The sequence is nondecreasing exactly when $1\le a_1\le a_2$.

__Two sequences.__ By the linear-family theorem (N3.6), the solutions of $13a_1+21a_2=k$ are $\left(a_1+21t,\ a_2-13t\right)$. Two solutions with $1\le a_1\le a_2$ differ by at least one step, so the smaller $a_1$ comes with $a_2\ge a_1+21+13=a_1+34$.

__The least $k$.__ $a_1=1$ and $a_2=35$ give $k=13+735=\boxed{748}$, with the second sequence starting $22,22$.`
    },
    "r-aime97": {
      kind: "practice",
      slug: "1997-aime-5",
      answer: "417",
      solution: String.raw`__The neighbors.__ Near $\frac27\approx0.2857$, the fractions with numerator $1$ or $2$ are $\frac14=0.25$ below and $\frac13\approx0.333$ above; $\frac29$ and $\frac25$ are farther. So $\frac27$ is the closest exactly when $r$ lies between the midpoints:
$$\frac{15}{56}<r<\frac{13}{42},$$
that is, $0.26785\dots<r<0.30952\dots$.

__Count.__ The four-place decimals in that interval run from $0.2679$ to $0.3095$: $3095-2679+1=\boxed{417}$.`
    },
    "r-pell6": {
      kind: "practice",
      title: "$x^2-6y^2=1$",
      answer: "4",
      problem: String.raw`How many solutions of $x^2-6y^2=1$ in positive integers have $x<10^4$?`,
      solution: String.raw`$y=1$ gives $7$ and $y=2$ gives $25=5^2$, so $\varepsilon_1=5+2\sqrt6$ ({{ref:fund}}). By {{ref:trace}}, $x_{k+1}=10x_k-x_{k-1}$: $x=5,\ 49,\ 485,\ 4{,}801$, then $47{,}525$. So there are $\boxed{4}$.`
    },
    "r-gen5": {
      kind: "practice",
      title: "Seeds of $x^2-5y^2=4$",
      answer: "3",
      problem: String.raw`How many seeds does $x^2-5y^2=4$ have for $\varepsilon=9+4\sqrt5$?`,
      solution: String.raw`__The box.__ $\varepsilon<17.95$, so $|x|<\frac{17.95+4}2<11$ and $|y|\sqrt5<11$: $|y|\le4$. $x^2=4+5y^2$ gives $4,9,24,49,84$: candidates $(\pm2,0)$, $(\pm3,\pm1)$, $(\pm7,\pm3)$.

__The seeds.__ In $[1,17.95)$ lie $2$, $3+\sqrt5\approx5.24$ and $7+3\sqrt5\approx13.71$; $3-\sqrt5$ and $7-3\sqrt5$ are below $1$. So there are $\boxed{3}$ seeds. They are $2$, $2\varphi^2$ and $2\varphi^4$ with $\varphi=\frac{1+\sqrt5}2$, and $\varphi^6=9+4\sqrt5$: the half-integer unit $\varphi$ explains the three chains.`
    },
    "r-z100": {
      kind: "practice",
      title: "The first Fibonacci multiple of $100$",
      answer: "150",
      problem: String.raw`Find the least $n\ge1$ with $100\mid F_n$.`,
      solution: String.raw`$100\mid F_n$ exactly when $4\mid F_n$ and $25\mid F_n$, that is, when $z(4)=6$ and $z(25)=25$ both divide $n$ ({{ref:fibdiv}}; $z(25)=25$ as in {{ref:p-100}}). So the least $n$ is $\operatorname{lcm}(6,25)=\boxed{150}$.`
    },
    "r-neg2": {
      kind: "practice",
      title: "$x^2-2y^2=-1$",
      answer: "6",
      problem: String.raw`How many solutions of $x^2-2y^2=-1$ in positive integers have $x<10^4$?`,
      solution: String.raw`By part 2 of {{ref:fund}}, the units of norm $-1$ greater than $1$ are the odd powers of $1+\sqrt2$. Multiplying by $\left(1+\sqrt2\right)^2=3+2\sqrt2$:
$$\begin{gathered}(1,\ 1),\ (7,\ 5),\ (41,\ 29),\\(239,\ 169),\ (1{,}393,\ 985),\ (8{,}119,\ 5{,}741),\end{gathered}$$
and the next has $x=47{,}321$. So there are $\boxed{6}$.`
    },
    "h-amc22": {
      kind: "practice",
      slug: "2022-amc-10a-25",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      hints: [String.raw`If one side of $S$ holds $s+1$ lattice points and one side of $R$ holds $r+1$, what does the ratio $\frac94$ say about these two numbers?`],
      solution: String.raw`__The squares.__ Let $R$, $S$, $T$ have edge lengths $r$, $s$, $t$, so they contain $(r+1)^2$, $(s+1)^2$, $(t+1)^2$ lattice points. From $(r+1)^2=\frac94(s+1)^2$, $r+1=3u$ and $s+1=2u$ for a positive integer $u$. $R$ and $S$ share the $s+1$ points on the $y$-axis below the top of $S$, so $R\cup S$ has $9u^2+4u^2-2u$ points, and
$$4(t+1)^2=13u^2-2u.$$

__The position of $T$.__ Let $T$ reach $a$ units left of the $y$-axis. Its points in $S$ number $(a+1)(t+1)$ and its points in $R$ number $(t-a+1)(t+1)$. The condition on the fractions is $\frac{a+1}{4u^2}=27\cdot\frac{t-a+1}{9u^2}$, that is, $a+1=12(t-a+1)$, or $13a=12t+11$.

__A Pell equation.__ Multiply the first equation by $13$: $(13u-1)^2-52(t+1)^2=1$. So $X=13u-1$, $Y=2(t+1)$ solve $X^2-13Y^2=1$ with $Y$ even, $X\equiv-1\pmod{13}$, and (from $13a=12t+11$) $t\equiv11\pmod{13}$.

__The least solution.__ By {{ref:c-thirteen}}, $\varepsilon_1=\left(18+5\sqrt{13}\right)^2=649+180\sqrt{13}$, the least solution with $Y\ge1$. It passes every filter: $649=650-1$, $Y=180$ gives $t=89\equiv11$, then $u=50$, $a=83$, $r=149$, $s=99$, and $T$ fits ($t\le s$, $a\le s$, $t-a\le r$). The sum grows with $u$, so the minimum is $149+99+89=337$, answer $\boxed{\textbf{(B)}}$.`
    },
    "h-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-algebra-and-number-theory-9",
      answer: "168",
      hints: [String.raw`What are $a_2$, $a_3$, $a_4$ and $a_5$ modulo $29$ in terms of $a_1$ and $g=b_1^{2019}$?`],
      solution: String.raw`__Closed forms.__ $b_0=1$ and $b_{n+1}=b_nb_{n-1}$ give $b_n=b_1^{F_n}$. Let $g=b_1^{2019}$ and $S(j)=1+g+\dots+g^{j-1}$. Then $a_0\equiv0$, $a_1=a_1S(1)$, $a_2=a_1=a_1S(1)$, and if $a_{n-1}=a_1S\left(F_{n-1}\right)$ and $a_n=a_1S\left(F_n\right)$, then
$$a_{n+1}=a_1\left(S\left(F_n\right)+g^{F_n}S\left(F_{n-1}\right)\right)=a_1S\left(F_{n+1}\right),$$
working modulo $29$ (where $a_0\equiv0$).

__The conditions.__ $29\mid b_k-1$ for every $b_1$ prime to $29$ means $b_1^{F_k}\equiv1$ for a primitive root $b_1$, that is, $28\mid F_k$. For $a_k$: if $g\not\equiv1$, $S\left(F_k\right)=\frac{g^{F_k}-1}{g-1}\equiv0$ already follows from $28\mid F_k$; if $g\equiv1$ (for example $b_1=1$), $S\left(F_k\right)=F_k$, so $29\mid F_k$ is needed.

__Indices.__ $z(4)=6$, $z(7)=8$, so $28\mid F_k$ exactly when $24\mid k$. And $z(29)=14$. So $k$ must be a multiple of $\operatorname{lcm}(24,14)=\boxed{168}$.`
    },
    "h-hmmt12": {
      kind: "practice",
      slug: "2012-hmmt-february-algebra-8",
      answer: "84",
      hints: [String.raw`The two rules together look like one product. A product of what?`, String.raw`What is $(1+i)^8$? Which facts about the exponent decide the last two digits?`],
      solution: String.raw`__Complex numbers.__ With $z_n=y_n+x_ni$, $z_{n-1}z_{n-2}=\left(y_{n-1}y_{n-2}-x_{n-1}x_{n-2}\right)+\left(x_{n-1}y_{n-2}+x_{n-2}y_{n-1}\right)i=z_n$. As $z_1=z_2=1+i$, $z_n=(1+i)^{F_n}$, and $x_n$ is its imaginary part.

__The angle.__ Modulo $8$ the Fibonacci pairs have period $12$, and $2012\equiv8$, so $F_{2012}\equiv F_8=21\equiv5\pmod8$. Write $F_{2012}=8q+5$. Since $(1+i)^8=16$ and $(1+i)^5=-4-4i$,
$$|x_{2012}|=4\cdot16^q=2^{(F_{2012}-1)/2}.$$

__Modulo $100$.__ The exponent $e=\frac{F_{2012}-1}2$ is large, so $2^e\equiv0\pmod4$. Modulo $25$, $2$ has order $20$, so $e$ is needed modulo $20$, that is, $F_{2012}$ modulo $40$. The period modulo $40$ is $\operatorname{lcm}(12,20)=60$, and $2012\equiv32$, so $F_{2012}\equiv F_{32}=2178309\equiv29\pmod{40}$ and $e\equiv14\pmod{20}$. Then $2^e\equiv2^{14}=16384\equiv9\pmod{25}$. The number that is $0$ modulo $4$ and $9$ modulo $25$ is $\boxed{84}$.`
    },
    "h-aime08": {
      kind: "practice",
      slug: "2008-aime-ii-15",
      answer: "181",
      hints: [String.raw`What does condition (i) say about the product $(2n-1)(2n+1)$?`],
      solution: String.raw`__A Pell family.__ $n^2=(m+1)^3-m^3=3m^2+3m+1$ is $(2n)^2-3(2m+1)^2=1$. By {{ref:fund}} with $\varepsilon_1=2+\sqrt3$, the solutions with $2n$ even and $2m+1$ odd are the odd powers: $n=1,\ 13,\ 181,\ 2{,}521,\ \dots$. That is infinitely many, so condition (ii) must cut it down.

__One factor is a square.__ $(2n-1)(2n+1)=3(2m+1)^2$, with coprime odd factors. So one of them is a square and the other $3$ times a square. If $2n+1=t^2$ and $2n-1=3s^2$, then $t^2=3s^2+2\equiv2\pmod3$, impossible. So $2n-1=t^2$ with $t$ odd.

__Condition (ii).__ $2n+79=a^2$, so $a^2-t^2=80$ with $a$ and $t$ odd: $(a-t)(a+t)=80$ with both factors even and $\frac{a\pm t}2$ of opposite parity. The pairs are $(2,40)$, giving $t=19$, and $(8,10)$, giving $t=1$; the pair $(4,20)$ gives $t=8$, even. So $2n-1\in\{1,361\}$, and $n=181$ is in the family ($2n+1=363=3\cdot11^2$, $m=104$). The answer is $\boxed{181}$.`
    },
    "h-aime07": {
      kind: "practice",
      slug: "2007-aime-i-14",
      answer: "224",
      hints: [String.raw`What do the rules for $n$ and for $n+1$ have in common?`, String.raw`How can $a_n^2+a_{n-1}^2$ be written in terms of the product $a_na_{n-1}$?`],
      solution: String.raw`__The recurrence.__ $a_{n+1}a_{n-1}-a_n^2=2007$ for every $n\ge2$, so by part 1 of {{ref:inv}}, $a_{n+1}+a_{n-1}=ta_n$ with $t=\frac{a_3+a_1}{a_2}$. Here $a_3=\frac{9+2007}3=672$, so $t=\frac{675}3=225$. In particular every term is a positive integer.

__The ratio.__ From $a_{n+1}a_{n-1}=a_n^2+2007$ and $a_{n+1}=225a_n-a_{n-1}$:
$$a_n^2+a_{n-1}^2=225a_na_{n-1}-2007.$$
So $\frac{a_{2007}^2+a_{2006}^2}{a_{2007}a_{2006}}=225-\frac{2007}{a_{2007}a_{2006}}$.

__The floor.__ The terms grow ($3,\ 3,\ 672,\ 151{,}197,\ \dots$), so $a_{2007}a_{2006}>2007$ and the fraction lies strictly between $0$ and $1$. The floor is $\boxed{224}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-pell6", "r-neg2", "r-gen5", "r-z100", "r-aime97", "r-aime02"] },
  challenge: { title: "Challenge Problems", items: ["h-amc22", "h-cmimc19", "h-hmmt12", "h-aime08", "h-aime07"] },
  marks: { hard: ["p-below", "h-hmmt12", "h-aime08"] }
};
