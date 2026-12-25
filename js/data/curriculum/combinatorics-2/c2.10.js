// New curriculum, Combinatorics & Probability II, Chapter C2.10: Expectations, Indicators and Random Processes
// (combinatorics-2/C2.10). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.10.md
// (batch plan: curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_10.py (listing outcomes, exact step-by-step distributions); figures by figures/c2_10.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.10"] = {
  title: "Expectations, Indicators and Random Processes",
  opening: {
    body: String.raw`{{item:open-hats}}

The long way is to find the whole distribution: the probability that exactly $k$ people get their own hat is a derangement count (C2.2.6) divided by $10!$, and the expected value is $\sum_k k\,P(\text{exactly }k)$. That works, and it gives $1$. But the answer is $1$ for every number of people, which asks for a reason, and the solution above gives it: the number of matches is $X_1+\dots+X_{10}$, and the expected value of a sum is the sum of the expected values, although the $X_i$ are far from independent.

This chapter is about computing averages without computing distributions. Two tools do almost all of the work. The first is __linearity__: split the quantity into simple pieces, often one piece for each place where something can happen, and add their averages. The second is __conditioning on the first step__: when a process runs until something happens, the expected remaining time from each situation satisfies an equation, and the situations are the states of Chapter C2.6.

Section C2.10.1 proves linearity and counts with indicator variables. Section C2.10.2 computes waiting times: the geometric wait $1/p$, the tail-sum formula and the first-step equation. Section C2.10.3 solves processes with several states for the probability of each ending and the expected time, and gives the test that makes those equations trustworthy. Section C2.10.4 (optional) measures spread with the variance and shows where independence, unnecessary for expectations, is needed. Section C2.10.5 waits for patterns such as $HH$. Section C2.10.6 conditions on information, collects coupons and follows an average through a process.

### What you need

- Expected value of a random variable with finitely many values (C1.7).
- Conditional probability, total probability and the geometric distribution (C2.9.1, C2.9.6).
- States, transitions and merging states by symmetry (C2.6).
- Binomial coefficients and the hockey-stick identity (C2.3); geometric series (A1.9.5).`
  },
  sections: {
    "C2.10.1": {
      body: String.raw`An experiment has outcomes, and a __random variable__ $X$ assigns a number to each outcome. We allow finitely many or countably many outcomes, since a process that can run forever (flip until a head appears) has infinitely many.

:::definition def-exp | Expected value | ; expectation; mean; average value
The __expected value__ of a random variable $X$ is
$$E[X]=\sum_{\omega}X(\omega)\,P(\omega),$$
the sum over all outcomes $\omega$, provided the series converges absolutely. Grouping the outcomes by the value of $X$ gives the equivalent form $E[X]=\sum_x x\,P(X=x)$.
:::

When the outcomes are equally likely, $E[X]$ is the plain average of $X$ over the outcomes. That is why "the average number of pairs over all subsets" and "the expected number of pairs in a random subset" are the same question.

:::theorem thm-linear | Linearity of expectation | = linearity of expectation; expectation of a sum; additivity of expectation
Let $X$ and $Y$ be random variables on the same experiment with finite expected values, and let $a,b$ be constants. Then
$$E[aX+bY]=a\,E[X]+b\,E[Y].$$
In particular $E[X_1+\dots+X_n]=E[X_1]+\dots+E[X_n]$. No independence is needed.
:::

__Proof.__ Outcome by outcome, $(aX+bY)(\omega)P(\omega)=a\,X(\omega)P(\omega)+b\,Y(\omega)P(\omega)$. Summing over $\omega$ gives the identity: with finitely many outcomes this is regrouping a finite sum, and with countably many it is splitting an absolutely convergent series into two, which is allowed. The statement for $n$ variables follows by induction. $\square$

The proof never multiplies two probabilities, which is why independence plays no part. Products are a different matter: $E[XY]$ equals $E[X]\,E[Y]$ for independent variables but not in general (C2.10.4).

{{item:c-dice}}

:::definition def-ind | Indicator variable | ; indicator; zero-one variable; characteristic variable
The __indicator__ of an event $A$ is the random variable $\mathbf 1_A$ that equals $1$ on the outcomes in $A$ and $0$ on the others.
:::

:::theorem thm-ind | Counting with indicators | the indicator method; expected number of events; sum of probabilities
For every event $A$, $E[\mathbf 1_A]=P(A)$. Consequently, if $N$ is the number of the events $A_1,\dots,A_m$ that happen, then
$$E[N]=P(A_1)+P(A_2)+\dots+P(A_m).$$
:::

__Proof.__ $E[\mathbf 1_A]=1\cdot P(A)+0\cdot P(\overline A)=P(A)$. For each outcome, $\mathbf 1_{A_1}+\dots+\mathbf 1_{A_m}$ adds $1$ for every event that happens there, so it equals $N$. Apply {{ref:thm-linear}}. $\square$

The method has three steps. First, write the count as a sum over the __places__ where the thing being counted can occur: each adjacent pair, each box, each person. Second, find the probability for one place; symmetry usually makes all places alike, or splits them into a few kinds. Third, add. The events may depend on each other in complicated ways, and it does not matter.

{{item:c-pairs}}

{{item:c-indep}}

{{item:ex-ahsme89}}

{{item:ex-amc21}}

The opening problem is the case $n=10$ of a general fact.

:::theorem thm-fixed | Fixed points of a random permutation | ; expected number of fixed points; matches; hat-check problem
For a uniformly random permutation $\sigma$ of $\{1,\dots,n\}$, the expected number of fixed points (values $i$ with $\sigma(i)=i$) is $1$.
:::

__Proof.__ For each $i$, the value $\sigma(i)$ is equally likely to be each of the $n$ numbers, because the $(n-1)!$ permutations with $\sigma(i)=j$ are equally many for every $j$. So $P(\sigma(i)=i)=\frac1n$, and by {{ref:thm-ind}} the expected number of fixed points is $n\cdot\frac1n=1$. $\square$

:::theorem thm-occ | Occupied boxes | ; expected number of nonempty boxes; distinct values seen; empty boxes
Place $k$ balls independently, each in one of $n$ boxes chosen uniformly. The expected number of empty boxes is $n\bigl(1-\frac1n\bigr)^k$, and the expected number of occupied boxes is $n\Bigl(1-\bigl(1-\frac1n\bigr)^k\Bigr)$.
:::

__Proof.__ A given box is empty when each of the $k$ independent balls avoids it, which has probability $\bigl(1-\frac1n\bigr)^k$. Sum over the $n$ boxes ({{ref:thm-ind}}), and subtract from $n$ for the occupied boxes ({{ref:thm-linear}}). $\square$

{{item:ex-lehigh26}}

An average also proves that something exists. If an average is $5$, some outcome is at least $5$.

:::lemma lem-avg | Some outcome reaches the average | averaging argument; probabilistic method; first moment method
A random variable $X$ on a finite experiment has an outcome with $X\ge E[X]$ and an outcome with $X\le E[X]$.
:::

__Proof.__ If $X(\omega)<E[X]$ for every outcome, then $E[X]=\sum_\omega X(\omega)P(\omega)<\sum_\omega E[X]\,P(\omega)=E[X]$, which is impossible. The other half is the same with the inequalities reversed. $\square$

So to show that a coloring, an arrangement or a choice with few bad features exists, choose one at random, compute the expected number of bad features with indicators, and apply {{ref:lem-avg}}. {{ref:r-method}} is an example.

### Practice

{{item:p-duke10}}

{{item:p-hmmt09}}

{{item:p-pumac21}}

{{item:p-amc26}}

{{item:p-hmmt26}}

{{item:p-lehigh22}}`
    },
    "C2.10.2": {
      body: String.raw`A process runs until something happens: a six is rolled, a head appears, every face has been seen. The number of steps it takes is a random variable, its __waiting time__. The simplest case was met in Section C2.9.6. In independent trials that each succeed with probability $p$, the trial $T$ of the first success has $P(T=k)=(1-p)^{k-1}p$ for $k=1,2,\dots$

:::theorem thm-geomexp | Expected waiting time | ; mean of the geometric distribution; expected number of trials; one over p
In independent trials that each succeed with probability $p>0$, the number $T$ of trials up to and including the first success has $E[T]=\dfrac1p$. The number of failures before the first success has expected value $\dfrac{1-p}{p}$.
:::

__Proof.__ For $0\le x<1$ let $S=\sum_{k\ge1}kx^{k-1}$; the series converges, since its terms $kx^{k-1}$ shrink by a factor tending to $x<1$. Subtracting $xS=\sum_{k\ge1}(k-1)x^{k-1}$ term by term leaves
$$S-xS=\sum_{k\ge1}x^{k-1}=\frac1{1-x},$$
so $S=\dfrac1{(1-x)^2}$. With $x=1-p$, $E[T]=\sum_kk(1-p)^{k-1}p=p\cdot\dfrac1{p^2}=\dfrac1p$. The number of failures is $T-1$, with expected value $\dfrac1p-1$ by {{ref:thm-linear}}. $\square$

{{item:c-six}}

A second formula turns an expected value into a sum of probabilities, and it is often the shorter route.

:::theorem thm-tail | Tail-sum formula | the tail-sum formula; tail sum; expected value as a sum of probabilities; layer-cake formula
If $X$ takes values in $\{0,1,2,\dots\}$, then
$$E[X]=\sum_{k\ge1}P(X\ge k).$$
:::

__Proof.__ An outcome with $X=m$ contributes to $P(X\ge k)$ for exactly the $m$ values $k=1,\dots,m$. So
$$\begin{aligned}\sum_{k\ge1}P(X\ge k)&=\sum_{k\ge1}\sum_{m\ge k}P(X=m)\\&=\sum_{m}m\,P(X=m)=E[X],\end{aligned}$$
where reordering is allowed because every term is nonnegative. $\square$

For the geometric wait, $P(T\ge k)=(1-p)^{k-1}$ (the first $k-1$ trials fail), and the geometric series gives $E[T]=\frac1p$ again. The tail-sum formula is the natural tool for a maximum or a minimum, because "the minimum is at least $k$" means "every value is at least $k$".

{{item:c-tail}}

Now the third method, which generalizes furthest. It needs the expected value of $X$ when we know that an event $B$ has happened.

:::definition def-condexp | Conditional expectation | ; expectation given an event; conditional mean
For an event $B$ with $P(B)>0$, the __conditional expectation__ of $X$ given $B$ is
$$E[X\mid B]=\sum_x x\,P(X=x\mid B),$$
the expected value computed with the conditional probabilities. With equally likely outcomes it is the average of $X$ over the outcomes in $B$.
:::

:::theorem thm-totalexp | Law of total expectation | the law of total expectation; total expectation; conditioning on cases; averaging over a partition
Let $B_1,B_2,\dots$ be a partition of the sample space (finitely or countably many events) with every $P(B_i)>0$, and let $E[X]$ be finite. Then
$$E[X]=\sum_iP(B_i)\,E[X\mid B_i].$$
:::

__Proof.__ By the definition, $P(B_i)\,E[X\mid B_i]=\sum_xx\,P(\{X=x\}\cap B_i)$. Summing over $i$ and exchanging the two sums, which is allowed because the double series converges absolutely when $E[X]$ is finite, gives $\sum_xx\sum_iP(\{X=x\}\cap B_i)=\sum_xx\,P(X=x)$ by total probability (C2.9.1). $\square$

__First-step analysis__ applies {{ref:thm-totalexp}} with the partition given by the first trial. For the geometric wait: with probability $p$ the first trial succeeds and $T=1$. With probability $1-p$ it fails; one trial has been used, and because the trials are independent, the trials still to come form a fresh copy of the same experiment. So $E[T\mid\text{first fails}]=1+E[T]$, and
$$\begin{gathered}E[T]=p\cdot1+(1-p)\bigl(1+E[T]\bigr),\\\text{that is,}\quad E[T]=1+(1-p)\,E[T].\end{gathered}$$
Solving gives $E[T]=\frac1p$, in one line. There is one gap. The equation was solved by subtracting $(1-p)E[T]$ from both sides, which is only legitimate if $E[T]$ is a finite number; if $E[T]$ were infinite, "$\infty=1+(1-p)\cdot\infty$" would be true and would say nothing. Here finiteness came from the series in {{ref:thm-geomexp}}. Section C2.10.3 gives a test that settles finiteness for every process in this chapter.

{{item:ex-amc25b}}

{{item:ex-aime15}}

### Practice

{{item:p-smt13}}

{{item:p-pumac09}}

{{item:p-smt19}}

{{item:p-hmmt07}}`
    },
    "C2.10.3": {
      body: String.raw`A frog hops between lily pads; a game is at deuce; a walker wanders on a grid. In each case the future depends on the past only through a __state__: the pad, the score difference, the square. These are the states of Chapter C2.6, now with probabilities on the transitions.

A __finite-state process__ has finitely many states. Some are __terminal__: the process stops there. From each other state $s$ it moves to state $t$ with a probability $P(s,t)$ that does not depend on how it reached $s$. Two questions are asked: which terminal state is reached, and how long it takes.

:::theorem thm-absorb | Absorption equations | first-step equations for a chain; absorption probability; expected time to absorption
Consider a finite-state process, and let $G$ be a set of terminal states. Starting from state $s$, let $a_s$ be the probability that the process stops in $G$, and $m_s$ the expected number of steps until it stops. Then for every nonterminal state $s$,
$$a_s=\sum_tP(s,t)\,a_t,\qquad m_s=1+\sum_tP(s,t)\,m_t,$$
where $a_t=1$ for $t\in G$, $a_t=0$ for the other terminal states, and $m_t=0$ for every terminal state. The equation for $m$ holds whenever the $m_s$ are finite.
:::

__Proof.__ Partition by the first step. If it goes to $t$, which happens with probability $P(s,t)$, the process continues from $t$ exactly as if it had started there, since the transitions do not depend on the past. So the conditional probability of stopping in $G$ is $a_t$ by total probability (C2.9.1), and the conditional expected time is $1+m_t$; {{ref:thm-totalexp}} gives the second equation. $\square$

Writing equations is easy. Knowing that they describe the process is the other half, and two things can go wrong: the process might never stop, and the equations might have several solutions, of which only one is the answer. One test rules out both.

:::lemma lem-finite | Termination test | ; finiteness check; geometric bound on the waiting time; the process ends with probability 1
Suppose there are a whole number $L\ge1$ and a probability $c>0$ such that from every nonterminal state the process stops within $L$ steps with probability at least $c$. Then for the number $T$ of steps,
$$P(T>jL)\le(1-c)^j\quad\text{for }j=0,1,2,\dots,$$
so the process stops with probability $1$ and $E[T]\le\dfrac Lc$. Moreover, each system of equations in {{ref:thm-absorb}} has exactly one solution.
:::

__Proof.__ Cut time into blocks of $L$ steps. Whatever state the process is in at the start of a block, the probability that it does not stop during the block is at most $1-c$. Multiplying these conditional probabilities over $j$ blocks gives $P(T>jL)\le(1-c)^j$. By {{ref:thm-tail}}, grouping the terms in blocks of $L$,
$$\begin{aligned}E[T]&=\sum_{k\ge1}P(T\ge k)\\&\le\sum_{j\ge0}L\,P(T>jL)\\&\le L\sum_{j\ge0}(1-c)^j\\&=\frac Lc.\end{aligned}$$
For uniqueness, let two solutions of the same system differ by $d_s$. Subtracting the equations, $d_s=\sum_tP(s,t)\,d_t$ with $d_t=0$ at terminal states. Applying this $L$ times expresses $d_s$ as an average of the values of $d$ at the states reached after $L$ steps, in which the terminal states, of total weight at least $c$, contribute $0$. So $|d_s|\le(1-c)M$, where $M$ is the largest $|d_t|$. Taking $s$ with $|d_s|=M$ gives $M\le(1-c)M$, so $M=0$. $\square$

The recipe is therefore: choose the states, write the equations of {{ref:thm-absorb}}, check the hypothesis of {{ref:lem-finite}} (usually by naming a short run of steps that ends the process from anywhere), and solve. Symmetry merges states, as in Chapter C2.6.

The most important example has a name.

:::theorem thm-ruin | Fair gambler's ruin | ; gambler's ruin; fair walk between two barriers; expected duration of a walk
A walk on $0,1,\dots,N$ moves from each $k$ with $0<k<N$ to $k+1$ or $k-1$ with probability $\frac12$ each, and stops at $0$ or $N$. Starting from $k$, it reaches $N$ before $0$ with probability $\dfrac kN$, and the expected number of steps is $k(N-k)$.
:::

__Proof.__ From any $k$, the $N$ steps up in a row end the walk, so {{ref:lem-finite}} holds with $L=N$ and $c=2^{-N}$; each system has one solution, and it is enough to check one. The probabilities satisfy $a_k=\frac12(a_{k-1}+a_{k+1})$, that is, $a_{k+1}-a_k=a_k-a_{k-1}$: consecutive differences are equal, so $a_k$ is linear in $k$, and $a_0=0$, $a_N=1$ give $a_k=\frac kN$. For the times, $m_k=k(N-k)$ vanishes at $0$ and $N$, and
$$\begin{aligned}1+\tfrac12\bigl(m_{k-1}+m_{k+1}\bigr)&=1+\tfrac12\bigl(2k(N-k)-2\bigr)\\&=k(N-k)=m_k,\end{aligned}$$
so it is the solution. $\square$

{{fig:ruin}}

{{ref:fig:ruin}} shows the walk for $N=5$. A fair walk is a fair game: the gambler who starts with $k$ dollars and bets a dollar at a time until reaching $N$ or $0$ expects to end with $k$, and indeed $N\cdot\frac kN=k$. The expected duration is larger than the intuition suggests: a walk started in the middle of $0,\dots,100$ takes $2{,}500$ steps on average.

{{item:c-ruin}}

{{item:c-dur}}

When the walk is not fair, or its probabilities change from state to state, there is no formula, but the equations are as easy to write.

{{item:ex-hmmt03}}

{{item:ex-smt12}}

{{item:ex-amc14}}

### Practice

{{item:p-ahsme81}}

{{item:p-amc25}}

{{item:p-aime19}}

{{item:p-amc17}}

{{item:p-aime19b}}`
    },
    "C2.10.4": {
      usedBy: "C3.10.2",
      body: String.raw`Two games can have the same average and feel completely different: winning one dollar every time, or a hundred dollars once in a hundred times. The expected value does not see the difference; the variance does.

:::definition def-var | Variance and standard deviation | ; variance; spread; standard deviation; second moment
Let $X$ have mean $\mu=E[X]$. The __variance__ of $X$ is $\operatorname{Var}(X)=E\bigl[(X-\mu)^2\bigr]$, the expected squared distance from the mean, and the __standard deviation__ is $\sqrt{\operatorname{Var}(X)}$.
:::

:::theorem thm-varform | Computing a variance | the variance formula; second moment minus square of the mean; shift and scale
If $E[X^2]$ is finite, then $\operatorname{Var}(X)=E[X^2]-E[X]^2$. For constants $a$ and $b$, $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.
:::

__Proof.__ Expand $(X-\mu)^2=X^2-2\mu X+\mu^2$ and use {{ref:thm-linear}}: $E[X^2]-2\mu^2+\mu^2=E[X^2]-\mu^2$. The variable $aX+b$ has mean $a\mu+b$, and $(aX+b-a\mu-b)^2=a^2(X-\mu)^2$. $\square$

A variance is an expected square, so it is never negative: $E[X^2]\ge E[X]^2$, with equality only when $X$ equals its mean with probability $1$. Shifting by $b$ does not change the spread; scaling by $a$ multiplies the variance by $a^2$.

{{item:c-var}}

For sums, the variance needs one more ingredient: how the pieces move together.

:::definition def-cov | Covariance | ; covariance; uncorrelated variables
The __covariance__ of $X$ and $Y$ is $\operatorname{Cov}(X,Y)=E\bigl[(X-E[X])(Y-E[Y])\bigr]=E[XY]-E[X]\,E[Y]$, the second form by expanding as in {{ref:thm-varform}}. The variables are __uncorrelated__ when $\operatorname{Cov}(X,Y)=0$.
:::

:::theorem thm-indprod | Independent variables multiply | ; expectation of a product; independence and covariance
If $X$ and $Y$ are independent, meaning $P(X=x,\,Y=y)=P(X=x)\,P(Y=y)$ for all values $x,y$, and have finite expected values, then $E[XY]=E[X]\,E[Y]$, so $\operatorname{Cov}(X,Y)=0$.
:::

__Proof.__ $E[XY]=\sum_{x,y}xy\,P(X=x)\,P(Y=y)=\Bigl(\sum_xx\,P(X=x)\Bigr)\Bigl(\sum_yy\,P(Y=y)\Bigr)$; for countably many values the double series converges absolutely and the factorization is allowed. $\square$

:::theorem thm-varsum | Variance of a sum | ; covariance expansion; variances add for independent variables
For random variables $X_1,\dots,X_n$ with finite $E[X_i^2]$,
$$\begin{aligned}\operatorname{Var}\Bigl(\sum_iX_i\Bigr)&=\sum_i\operatorname{Var}(X_i)\\&\quad+2\sum_{i<j}\operatorname{Cov}(X_i,X_j).\end{aligned}$$
If the $X_i$ are independent in pairs, the variance of the sum is the sum of the variances.
:::

__Proof.__ Let $\mu_i=E[X_i]$. The sum minus its mean is $\sum_i(X_i-\mu_i)$; its square is $\sum_i(X_i-\mu_i)^2+2\sum_{i<j}(X_i-\mu_i)(X_j-\mu_j)$. Take expected values with {{ref:thm-linear}}. Under independence every covariance is $0$ by {{ref:thm-indprod}}. $\square$

Here is the contrast the section is about. Expectations add always; variances add when the covariances vanish, which independence guarantees. The converse fails: uncorrelated variables can be dependent, as {{ref:p-sumdiff}} shows. And dependence can push the variance either way: positively related pieces spread the sum out, negatively related pieces ({{ref:p-boxvar}}) pull it in.

:::corollary cor-stdvar | Variances of standard counts | ; variance of an indicator; binomial variance; variance of the fixed points; geometric variance
(a) An indicator of an event with probability $p$ has variance $p(1-p)$.

(b) The number of successes in $n$ independent trials with success probability $p$ has variance $np(1-p)$.

(c) For $n\ge2$, the number of fixed points of a uniformly random permutation of $n$ objects has variance $1$.

(d) The number $T$ of trials up to the first success, as in {{ref:thm-geomexp}}, has variance $\dfrac{1-p}{p^2}$.
:::

__Proof.__ (a) $\mathbf 1_A^2=\mathbf 1_A$, so $E[\mathbf 1_A^2]-E[\mathbf 1_A]^2=p-p^2$. (b) The count is a sum of $n$ independent indicators; apply (a) and {{ref:thm-varsum}}. (c) Let $X_i$ indicate $\sigma(i)=i$. For $i\ne j$, $P(\sigma(i)=i,\ \sigma(j)=j)=\frac{(n-2)!}{n!}=\frac1{n(n-1)}$, so
$$\begin{aligned}\operatorname{Cov}(X_i,X_j)&=\frac1{n(n-1)}-\frac1{n^2}\\&=\frac1{n^2(n-1)}.\end{aligned}$$
By {{ref:thm-varsum}}, the variance is $n\cdot\frac1n\bigl(1-\frac1n\bigr)+2\binom n2\cdot\frac1{n^2(n-1)}=\bigl(1-\frac1n\bigr)+\frac1n=1$. (d) $E[T^2]$ is finite, since the terms $k^2(1-p)^{k-1}$ shrink by a factor tending to $1-p<1$. By first-step analysis, after a failure the remaining trials are a fresh copy, so $T$ is distributed as $1+T$:
$$\begin{aligned}E[T^2]&=p\cdot1+(1-p)\,E\bigl[(1+T)^2\bigr]\\&=p+(1-p)\bigl(1+2E[T]+E[T^2]\bigr).\end{aligned}$$
With $E[T]=\frac1p$ this gives $p\,E[T^2]=1+\frac{2(1-p)}p$, so $E[T^2]=\frac{2-p}{p^2}$ and $\operatorname{Var}(T)=\frac{2-p}{p^2}-\frac1{p^2}=\frac{1-p}{p^2}$. $\square$

The number of fixed points has mean $1$ and variance $1$ for every $n\ge2$: the hats of the opening are matched about once on average, and the count rarely strays far.

{{item:c-binvar}}

{{item:ex-lehigh21}}

{{item:ex-hmmt17}}

### Practice

{{item:p-models}}

{{item:p-sumdiff}}

{{item:p-fixvar}}

{{item:p-boxvar}}

{{item:ch-pumac22}}`
    },
    "C2.10.5": {
      body: String.raw`Toss a fair coin until the first head. By first-step analysis the expected number $E$ of tosses satisfies $E=1+\frac12E$: one toss is spent, and half the time the experiment starts over. So $E=2$, and {{ref:thm-geomexp}} supplies the finiteness that the subtraction needs. This section waits for longer patterns, where one state is no longer enough.

Wait for two heads in a row. After a tail, or at the start, nothing useful has happened. After a head, the next toss can finish. So two states are needed: $\varnothing$ (no progress) and $H$ (the last toss was a head). The general rule for choosing states is this.

:::theorem thm-pattern | Waiting for a pattern | ; pattern waiting time; longest suffix that is a prefix; overlap states
Letters are drawn independently with fixed probabilities from an alphabet, until a given word $w$ of length $L$ appears as a block of consecutive letters; every letter of $w$ has positive probability. Take as the state the longest final block of the letters drawn so far that is a beginning of $w$ (possibly empty). Then:

(a) the new state after a letter depends only on the old state and that letter, so {{ref:thm-absorb}} applies with $w$ itself as the terminal state;

(b) the waiting time $T$ has $P(T>jL)\le(1-\pi)^j$, where $\pi>0$ is the probability that $L$ given letters spell $w$; in particular $E[T]$ is finite and the equations have one solution.
:::

__Proof.__ (a) This is the sufficiency check (C2.6). Let $u$ be the state and $x$ the next letter. Any final block of the new string that begins $w$, with its last letter $x$ removed, is a final block of the old string that begins $w$; so it has length at most $|u|$ and is a final block of $u$. Hence the new state is the longest final block of $ux$ that begins $w$, which depends only on $u$ and $x$. (b) The letters in the $j$ disjoint blocks of positions $1$ to $L$, $L+1$ to $2L$, and so on are independent, and $w$ has not appeared by time $jL$ only if none of these blocks spells $w$. This gives the bound, and {{ref:lem-finite}} with $c=\pi$ gives the rest. $\square$

{{item:ex-hh}}

{{fig:hh}}

The two waits differ because of what a wrong letter does. In {{ref:fig:hh}}, a tail in state $H$ sends the wait for $HH$ back to the start; in the wait for $HT$, a head in state $H$ leaves the process where it was. A pattern that can overlap itself (like $HH$, whose end is its beginning) takes longer to appear, although every pattern of length $2$ appears equally often in the long run.

{{item:c-hhh}}

{{item:ex-hmmt16}}

Two patterns can also race. The same states answer which comes first, now as an absorption probability.

{{item:ex-hmmt04}}

### Practice

{{item:p-hth}}

{{item:p-repeat}}

{{item:p-hmmt02}}

{{item:p-pumac17}}`
    },
    "C2.10.6": {
      body: String.raw`The law of total expectation ({{ref:thm-totalexp}}) was used in Sections C2.10.2 and C2.10.3 with the first step as the partition. This section uses it three more ways: to average given information, to add waiting times stage by stage, and to follow an average through a process.

__Averaging given information.__ In a uniform model, conditioning on an event $B$ leaves the outcomes in $B$ equally likely (C2.9.3), so $E[X\mid B]$ is the plain average of $X$ over $B$.

{{item:c-condexp}}

{{item:ex-pumac13}}

__Waiting in stages.__ When a process passes through stages in order, its waiting time is the sum of the waits in each stage, and linearity adds their expected values.

:::theorem thm-coupon | Coupon collector | ; collecting every type; harmonic numbers; expected time to see every face
Each draw shows one of $n$ types, uniformly and independently. The expected number of draws until every type has appeared is
$$n\Bigl(1+\frac12+\frac13+\dots+\frac1n\Bigr).$$
:::

__Proof.__ Let $T_j$ be the number of draws made while exactly $j-1$ types have been seen, so that the total is $T_1+\dots+T_n$ and $T_1=1$. Whatever the earlier draws were, once $j-1$ types are known each further draw is new with probability $\frac{n-j+1}n$, independently. So given the past, $T_j$ is a geometric wait with that success probability, and by {{ref:thm-geomexp}} and {{ref:thm-totalexp}}, $E[T_j]=\frac n{n-j+1}$. By {{ref:thm-linear}} the total is $\sum_{j=1}^n\frac n{n-j+1}=n\sum_{i=1}^n\frac1i$. $\square$

The last few types take most of the time: of the $14.7$ rolls needed on average to see every face of a die, $6$ are spent waiting for the last face alone.

{{item:c-coupon}}

{{item:ex-lehigh20}}

__Random sums.__ When the number of terms in a sum is itself random, condition on it.

:::theorem thm-randsum | Expected value of a random sum | ; random number of terms; Wald's identity for independent counts
Let $N$ be a random variable with values in $\{0,1,2,\dots\}$ and finite mean, and let $X_1,X_2,\dots$ each have mean $\mu$ and be independent of $N$. Then $E[X_1+\dots+X_N]=\mu\,E[N]$.
:::

__Proof.__ Given $N=n$, the sum is $X_1+\dots+X_n$, and since the $X_i$ are independent of $N$ its conditional mean is $n\mu$ by {{ref:thm-linear}}. By {{ref:thm-totalexp}} with the partition by the value of $N$, $E[X_1+\dots+X_N]=\sum_nP(N=n)\,n\mu=\mu\,E[N]$. $\square$

__Following an average.__ When a quantity changes step by step, let $X_n$ be its value after $n$ steps. If the expected next value given the present value $x$ is a linear expression $ax+b$, then partitioning by the present value gives $E[X_{n+1}]=a\,E[X_n]+b$ by {{ref:thm-totalexp}} and {{ref:thm-linear}}, a recurrence for the averages alone. {{ref:p-smt24}} and {{ref:p-hmmt19}} are solved this way.

__Choosing to maximize an average.__ In a game with choices, the best expected score from each state satisfies the equation of {{ref:thm-absorb}} with the best choice taken at each step.

{{item:ex-aime23}}

### Practice

{{item:p-mmaths15}}

{{item:p-smt24}}

{{item:p-pumac12}}

{{item:p-hmmt15}}

{{item:p-hmmt19}}

{{item:p-hmmt02b}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Expected values add, dependent or not ({{ref:thm-linear}}), so a count is computed as a sum of indicators, one for each place where the thing can occur ({{ref:thm-ind}}); a random permutation has one fixed point on average ({{ref:thm-fixed}}), and $k$ balls in $n$ boxes leave $n(1-\frac1n)^k$ boxes empty on average ({{ref:thm-occ}}). Some outcome reaches the average ({{ref:lem-avg}}). A geometric wait takes $\frac1p$ trials ({{ref:thm-geomexp}}); an expected value is the sum of its tail probabilities ({{ref:thm-tail}}); and conditioning on cases averages the conditional expectations ({{ref:thm-totalexp}}). A process with states satisfies the absorption equations ({{ref:thm-absorb}}), which are trustworthy once the process provably stops from everywhere within a bounded number of steps with some fixed chance ({{ref:lem-finite}}); the fair walk reaches the top from $k$ with probability $\frac kN$ after $k(N-k)$ steps on average ({{ref:thm-ruin}}). Variances add for independent pieces ({{ref:thm-varsum}}), with the standard cases in {{ref:cor-stdvar}}. Waiting for a pattern uses the longest matched beginning as the state ({{ref:thm-pattern}}). Collecting $n$ types takes $nH_n$ draws ({{ref:thm-coupon}}), and a random sum has mean $\mu E[N]$ ({{ref:thm-randsum}}).

### Signals to look for

- "Expected number of" pairs, boxes, matches, regions, records: indicators, one for each place.
- "Average over all subsets" or "over all arrangements": the same as an expected value.
- A minimum, a maximum or "at least": the tail-sum formula.
- "Until" something happens: a waiting time; first-step analysis, after checking it ends.
- Walls, absorbing pads, a game that ends: states and absorption equations; merge states by symmetry.
- A pattern of letters or coin tosses: states are the longest matched beginnings.
- "Given that": a conditional expectation, often the average over a smaller uniform set.
- Collect every type: add the stage waits $\frac n{n-j+1}$.
- $E[X^2]$, spread or "variance": the variance of a sum, and check the covariances.

### Where this goes next

Chapter C2.11 turns to graphs, where indicators count edges, triangles and crossings of random structures. Chapter C3.10 proves that first-step equations have exactly one solution, and goes on to variance, gambler's ruin, optimal stopping and absorbing Markov chains.

### Reference cards

- [[expected-value]] Expected value and its linearity.
- [[indicator-variables]] Writing a count as a sum of indicators.
- [[total-expectation]] Expectation by conditioning on the cases.
- [[tail-sum-expectation]] The expectation as a sum of the probabilities $P(X\ge k)$.
- [[states-recursion-prob]] First-step equations for probabilities and expected waiting times.
- [[gamblers-ruin]] The walk between two absorbing ends.
- [[geometric-distribution]] The expected wait $\frac1p$ for a first success.`
  },
  items: {
    "open-hats": {
      kind: "checkpoint",
      q: String.raw`Ten people check their hats, and the hats are handed back in a uniformly random order, one to each person. What is the expected number of people who get their own hat back?`,
      answer: "1",
      solution: String.raw`Let $X_i$ be $1$ if person $i$ gets their own hat. Person $i$'s returned hat is equally likely to be any of the ten, so $E[X_i]=\frac1{10}$, and the expected number of matches is $10\cdot\frac1{10}=1$. Section C2.10.1 proves the general fact ({{ref:thm-fixed}}).`
    },
    "c-dice": {
      kind: "checkpoint",
      q: String.raw`Four fair dice are rolled. What is the expected value of their sum?`,
      answer: "14",
      solution: String.raw`Each die has expected value $\frac{1+2+\dots+6}6=\frac72$, so by {{ref:thm-linear}} the sum has expected value $4\cdot\frac72=14$.`
    },
    "c-indep": {
      kind: "checkpoint",
      q: String.raw`In the last checkpoint, the events "tosses $1$ and $2$ are both heads" and "tosses $2$ and $3$ are both heads" are not independent: the first makes the second more likely. Does that spoil the answer $\frac94$?`,
      choices: [String.raw`Yes: expected values of indicators add only when the indicators are independent.`, String.raw`Yes: the overlapping places must be corrected by inclusion–exclusion.`, String.raw`No: linearity of expectation holds for any random variables, independent or not.`, String.raw`No, but only because the dependence between neighboring places cancels out.`],
      answer: "C",
      solution: String.raw`{{ref:thm-linear}} adds values outcome by outcome and never multiplies probabilities, so $\frac94$ is exact. The tempting first choice mixes linearity up with the product rule $P(A\cap B)=P(A)\,P(B)$, which does need independence; so does $E[XY]=E[X]\,E[Y]$. Inclusion–exclusion corrects for overlap when the question is whether __at least one__ event happens; an expected count counts every place that occurs, so a toss sequence with two overlapping pairs of heads should count $2$. Dependence does matter for other questions about the count, such as its variance (C2.10.4).`
    },
    "c-pairs": {
      kind: "checkpoint",
      q: String.raw`A fair coin is tossed $10$ times. What is the expected number of places where two consecutive tosses are both heads? (In $HHHT\dots$ the first three tosses give two such places.)`,
      answer: "9/4",
      solution: String.raw`There are $9$ places, tosses $i$ and $i+1$ for $i=1,\dots,9$, and each is a pair of heads with probability $\frac14$. By {{ref:thm-ind}} the expected number is $\frac94$.`
    },
    "ex-ahsme89": {
      kind: "example", slug: "1989-ahsme-30",
      title: "Boys next to girls",
      solution: String.raw`__The places.__ $S$ counts the $19$ adjacent pairs of positions $(i,i+1)$ that hold one boy and one girl, so $S$ is a sum of $19$ indicators.

__One place.__ The two people in positions $i$ and $i+1$ are a uniformly random pair of the $20$, in random order. So
$$\begin{aligned}P(\text{one boy, one girl})&=\frac{7\cdot13\cdot2}{20\cdot19}\\&=\frac{91}{190}.\end{aligned}$$

By {{ref:thm-ind}}, $E[S]=19\cdot\frac{91}{190}=\frac{91}{10}=9.1$, closest to $9$: (A). The adjacent pairs overlap and are far from independent, and none of that entered the computation.`
    },
    "ex-amc21": {
      kind: "example", slug: "2021-fall-amc-12b-23",
      title: "Consecutive pairs in a random subset",
      solution: String.raw`__The places.__ A pair of consecutive integers in the subset is one of the $29$ pairs $\{k,k+1\}$, $1\le k\le29$, with both elements chosen. Count with one indicator for each.

__One place.__ The subset contains both $k$ and $k+1$ when the other $3$ elements are any $3$ of the remaining $28$:
$$\begin{aligned}P&=\frac{\binom{28}{3}}{\binom{30}{5}}\\&=\frac{5\cdot4}{30\cdot29}\\&=\frac{2}{87}.\end{aligned}$$

The expected number is $29\cdot\frac2{87}=\frac23$: (A).`
    },
    "ex-lehigh26": {
      kind: "example", slug: "2026-lehigh-math-contest-17",
      title: "How many colors were drawn",
      solution: String.raw`__Boxes.__ The $10$ colors are boxes and the $4$ independent draws are balls placed uniformly, so the number of colors seen is the number of occupied boxes.

__Apply.__ By {{ref:thm-occ}}, a color is missed with probability $0.9^4=0.6561$, and the expected number of colors is
$$10\,(1-0.6561)=3.439=\frac{3{,}439}{1{,}000}.$$`
    },
    "p-hmmt09": {
      kind: "practice", slug: "2009-hmmt-february-combinatorics-2",
      answer: "52/3", prompt: "Enter the expected number.",
      solution: String.raw`Count with one indicator for each of the $52$ ordinary cards: it lies between the jokers when, among the three cards it and the two jokers, it is in the middle. All $3!$ orders of these three cards are equally likely, and in $2$ of them it is in the middle, so the probability is $\frac13$. By {{ref:thm-ind}} the expected number is $\frac{52}3$.`
    },
    "p-pumac21": {
      kind: "practice", slug: "2021-pumac-division-a-combinatorics-2",
      answer: "116", prompt: "Enter $a+b$.",
      solution: String.raw`There are $17$ adjacent pairs of positions, and each holds a uniformly random pair of the $18$ people. The number of pairs of people with different mask colors is $5\cdot6+5\cdot7+6\cdot7=107$ of the $\binom{18}2=153$, so by {{ref:thm-ind}} the expected number is
$$17\cdot\frac{107}{153}=\frac{107}9,$$
and $a+b=116$.`
    },
    "p-duke10": {
      kind: "practice", slug: "2010-duke-math-meet-individual-1",
      answer: "37/2", prompt: "Enter the expected number of minutes.",
      solution: String.raw`Bob waits for his own $7$ minutes and for each person who goes before him. Each of the other four is before Bob with probability $\frac12$, by symmetry of the two orders. By {{ref:thm-ind}} and {{ref:thm-linear}} the expected wait is
$$7+\frac12(5+1+12+5)=7+\frac{23}2=\frac{37}2.$$`
    },
    "p-amc26": {
      kind: "practice", slug: "2026-amc-10b-23",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Use one indicator for each of the $6$ faces. A face has $4$ vertices, each blue with probability $\frac13$ independently. It has at most one blue vertex with probability $\bigl(\frac23\bigr)^4+4\cdot\frac13\bigl(\frac23\bigr)^3=\frac{16}{81}+\frac{32}{81}=\frac{48}{81}=\frac{16}{27}$, so at least two with probability $\frac{11}{27}$. The expected number of faces is $6\cdot\frac{11}{27}=\frac{22}9$: (D).`
    },
    "p-hmmt26": {
      kind: "practice", slug: "2026-hmmt-february-combinatorics-2",
      answer: "875/128", prompt: "Enter the expected score.",
      solution: String.raw`The label $i$ is added exactly once if face $i$ comes up at least once in the $4$ rolls, and never otherwise, because after the first time its label is $0$. So the score is $\sum_i i\cdot\mathbf 1_{\{\text{face }i\text{ appears}\}}$. Each face appears with probability $1-\bigl(\frac34\bigr)^4=\frac{175}{256}$, and by {{ref:thm-linear}} the expected score is $(1+2+3+4)\cdot\frac{175}{256}=\frac{875}{128}$.`
    },
    "p-lehigh22": {
      kind: "practice", slug: "2022-lehigh-math-contest-22",
      answer: "35/1296", prompt: "Enter the expected number.",
      solution: String.raw`A run of exactly three sixes occupies rolls $i,i+1,i+2$ for some $1\le i\le8$, with the rolls just outside (where they exist) not sixes. Use one indicator for each $i$.

For $i=1$ and $i=8$ only one neighbor exists: probability $\bigl(\frac16\bigr)^3\cdot\frac56=\frac5{1{,}296}$. For $2\le i\le7$ both neighbors must fail: $\bigl(\frac16\bigr)^3\bigl(\frac56\bigr)^2=\frac{25}{7{,}776}$. The expected number is
$$\begin{aligned}2\cdot\frac5{1{,}296}+6\cdot\frac{25}{7{,}776}&=\frac{10}{1{,}296}+\frac{25}{1{,}296}\\&=\frac{35}{1{,}296}.\end{aligned}$$`
    },
    "c-six": {
      kind: "checkpoint",
      q: String.raw`A fair die is rolled until a six appears. What is the expected number of rolls?`,
      answer: "6",
      solution: String.raw`The rolls are independent trials with success probability $\frac16$, so by {{ref:thm-geomexp}} the expected number of rolls is $6$.`
    },
    "c-tail": {
      kind: "checkpoint",
      q: String.raw`Two fair dice are rolled. Use the tail-sum formula to find the expected value of the larger of the two numbers.`,
      answer: "161/36",
      solution: String.raw`The maximum is at least $k$ unless both dice are below $k$, so $P(\max\ge k)=1-\bigl(\frac{k-1}6\bigr)^2$. By {{ref:thm-tail}},
$$\begin{aligned}E[\max]&=\sum_{k=1}^{6}\Bigl(1-\frac{(k-1)^2}{36}\Bigr)\\&=6-\frac{0+1+4+9+16+25}{36}\\&=6-\frac{55}{36}\\&=\frac{161}{36}.\end{aligned}$$`
    },
    "ex-amc25b": {
      kind: "example", slug: "2025-amc-12b-18",
      title: "Until both a win and a loss",
      solution: String.raw`__First step.__ The first game is a win (probability $\frac13$) or a loss (probability $\frac23$). After a win, the games still needed are the wait for the first loss; after a loss, the wait for the first win. The games are independent, so each remaining wait is geometric.

__The waits.__ By {{ref:thm-geomexp}}, the wait for a loss averages $\frac1{2/3}=\frac32$ games and the wait for a win averages $3$.

__Total expectation.__ By {{ref:thm-totalexp}},
$$E=1+\frac13\cdot\frac32+\frac23\cdot3=1+\frac12+2=\frac72.$$
The answer is (D). The rare outcome is the expensive one: after the likelier first result, the wait is for the rarer one.`
    },
    "ex-aime15": {
      kind: "example", slug: "2015-aime-i-12",
      title: "The average least element",
      solution: String.raw`__An expected value.__ The arithmetic mean over all subsets is the expected value of the least element $X$ of a uniformly random $1000$-element subset.

__Tails.__ $X\ge k$ means that the subset lies inside $\{k,\dots,2015\}$, a set of $2016-k$ numbers, so
$$\begin{gathered}P(X\ge k)=\frac{\binom{2016-k}{1000}}{\binom{2015}{1000}},\\1\le k\le1016.\end{gathered}$$

By {{ref:thm-tail}} and the hockey-stick identity (C2.3),
$$\begin{aligned}E[X]&=\frac{\sum_{k=1}^{1016}\binom{2016-k}{1000}}{\binom{2015}{1000}}\\&=\frac{\binom{2016}{1001}}{\binom{2015}{1000}}\\&=\frac{2016}{1001}\\&=\frac{288}{143}.\end{aligned}$$
So $p+q=431$. The tail sum replaced a weighted sum $\sum_kk\,P(X=k)$ by a plain sum of binomial coefficients.`
    },
    "p-smt13": {
      kind: "practice", slug: "2013-smt-advanced-5",
      answer: "273/16", prompt: "Enter the expected number of flips.",
      solution: String.raw`Partition by the first flip, as in {{ref:ex-amc25b}}. After a head (probability $\frac1{17}$) Matt waits for a tail, $\frac{17}{16}$ flips on average; after a tail (probability $\frac{16}{17}$) he waits for a head, $17$ flips on average ({{ref:thm-geomexp}}). By {{ref:thm-totalexp}},
$$\begin{aligned}E&=1+\frac1{17}\cdot\frac{17}{16}+\frac{16}{17}\cdot17\\&=1+\frac1{16}+16\\&=\frac{273}{16}.\end{aligned}$$`
    },
    "p-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-combinatorics-7",
      answer: "43/14", prompt: "Enter the expected number of cards.",
      solution: String.raw`There are $13$ primes up to $42$ and $29$ other numbers. The cards removed are the first prime and the non-primes above it. A given non-prime is above every prime when it comes first among itself and the $13$ primes, which has probability $\frac1{14}$ since all orders of these $14$ cards are equally likely. By {{ref:thm-ind}} the expected number of cards removed is $1+\frac{29}{14}=\frac{43}{14}$.`
    },
    "p-pumac09": {
      kind: "practice", slug: "2009-pumac-division-a-combinatorics-7",
      answer: "303", prompt: "Enter the floor of $10$ times the expected value.",
      solution: String.raw`The fourth largest of five numbers is the second smallest. The five chosen numbers cut the other $85$ numbers into six gaps $g_0,\dots,g_5$ (before the smallest, between consecutive chosen numbers, after the largest), with $g_i\ge0$ and $\sum g_i=85$. Subsets and gap vectors correspond one to one (C1.3.1), so the gap vector is uniform over all solutions, and permuting the gaps permutes the solutions. Hence every $g_i$ has the same expected value, $\frac{85}6$. The second smallest number is $g_0+g_1+2$, with expected value $2+\frac{85}3=\frac{91}3$. Then $10\cdot\frac{91}3=303.\overline3$, and the answer is $303$.`
    },
    "p-smt19": {
      kind: "practice", slug: "2019-smt-discrete-4",
      answer: "9/2", prompt: "Enter the expected value of $x$.",
      solution: String.raw`Each time a sock is taken another appears, so the drawer always holds $3$ socks, and each draw is a fresh uniform choice among them. While both red socks are in the drawer, a draw is red with probability $\frac23$; afterwards, with probability $\frac13$. So $x$ is the sum of two geometric waits, with expected values $\frac32$ and $3$ ({{ref:thm-geomexp}}), and $E[x]=\frac92$ by {{ref:thm-linear}}.`
    },
    "c-ruin": {
      kind: "checkpoint",
      q: String.raw`A fair walk on $0,1,2,3,4,5$ starts at $2$ and stops at $0$ or $5$. What is the probability that it stops at $5$?`,
      answer: "2/5",
      solution: String.raw`By {{ref:thm-ruin}} with $k=2$, $N=5$, the probability is $\frac25$.`
    },
    "c-dur": {
      kind: "checkpoint",
      q: String.raw`For the walk of the previous checkpoint (fair, on $0$ to $5$, starting at $2$), what is the expected number of steps?`,
      answer: "6",
      solution: String.raw`By {{ref:thm-ruin}}, $k(N-k)=2\cdot3=6$.`
    },
    "ex-amc14": {
      kind: "example", slug: "2014-amc-10b-25",
      title: "The frog and the snake",
      solution: String.raw`__States.__ Let $a_n$ be the probability of escaping from pad $n$; $a_0=0$, $a_{10}=1$. From any pad, ten jumps to the right end the process, so {{ref:lem-finite}} applies and the equations of {{ref:thm-absorb}} have one solution:
$$\begin{gathered}a_n=\frac n{10}\,a_{n-1}+\Bigl(1-\frac n{10}\Bigr)a_{n+1},\\(1\le n\le9).\end{gathered}$$

{{fig:lily-pads}}

__Symmetry.__ Reflect the pads, $n\mapsto10-n$ ({{ref:fig:lily-pads}}). From pad $10-n$ the frog moves left with probability $\frac{10-n}{10}$, which is its probability of moving right from $n$. So the reflected process is the same process, and escaping from $10-n$ corresponds to being eaten from $n$: $a_{10-n}=1-a_n$. In particular $a_5=\frac12$.

__Solve upward.__ Write each $a_n$ as a multiple of $a_1$. The equation at $1$ gives $a_1=\frac9{10}a_2$, so $a_2=\frac{10}9a_1$. Solving the equation at $n$ for $a_{n+1}$ in turn,
$$\begin{gathered}a_3=\frac{41}{36}a_1,\\a_4=\frac{145}{126}a_1,\\a_5=\frac{73}{63}a_1.\end{gathered}$$
Then $a_5=\frac12$ gives $a_1=\frac{63}{146}$: (C).`
    },
    "ex-hmmt03": {
      kind: "example", slug: "2003-hmmt-february-combinatorics-3",
      title: "Win by two",
      solution: String.raw`__States.__ The state is Daniel's lead $d\in\{-1,0,1\}$; the game ends at $d=\pm2$ ({{ref:fig:win-by-two}}). Two points in a row by either player end it from any state, so {{ref:lem-finite}} applies with $L=2$, $c\ge0.4^2$.

__Equations.__ With $a_d$ the probability that Daniel wins,
$$\begin{gathered}a_1=0.6+0.4\,a_0,\\a_{-1}=0.6\,a_0,\\a_0=0.6\,a_1+0.4\,a_{-1}.\end{gathered}$$

{{fig:win-by-two}}

__Solve.__ Substituting, $a_0=0.36+0.24a_0+0.24a_0$, so $0.52\,a_0=0.36$ and $a_0=\frac9{13}$. A $60\%$ chance per point becomes about $69\%$ per game: winning by two amplifies an edge.`
    },
    "ex-smt12": {
      kind: "example", slug: "2012-smt-general-18",
      title: "Walking to the center",
      solution: String.raw`__Merge by symmetry.__ The symmetries of the square permute the corners and permute the edge squares, so only three states matter: a corner $C$, an edge square $E$, and the center $O$, which is terminal ({{ref:fig:grid-states}}). From any square the center is at most $2$ moves away and each move has probability at least $\frac14$, so {{ref:lem-finite}} applies.

__Equations.__ Both neighbors of a corner are edge squares; an edge square has three neighbors, two corners and the center. So
$$m_C=1+m_E,\qquad m_E=1+\frac23m_C.$$

{{fig:grid-states}}

__Solve.__ $m_C=2+\frac23m_C$, so $m_C=6$ minutes.`
    },
    "p-aime19": {
      kind: "practice", slug: "2019-aime-ii-2",
      answer: "107", prompt: "Enter $p+q$.",
      solution: String.raw`Let $q_k$ be the probability of landing on pad $7$ from pad $k$. The frog only moves forward, so $q_7=1$, $q_8=0$, and $q_k=\frac12(q_{k+1}+q_{k+2})$ for $k\le6$. Working down,
$$\begin{gathered}q_6=\tfrac12,\quad q_5=\tfrac34,\quad q_4=\tfrac58,\\q_3=\tfrac{11}{16},\quad q_2=\tfrac{21}{32},\quad q_1=\tfrac{43}{64},\end{gathered}$$
and $p+q=107$.`
    },
    "p-amc25": {
      kind: "practice", slug: "2025-amc-10b-24",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The frog vanishes with probability at least $\frac12$ at every hop, so {{ref:lem-finite}} applies with $L=1$. Let $a_n$ be the probability of reaching $4$ from $n$, with $a_4=1$:
$$\begin{gathered}a_0=\tfrac12a_1,\\a_n=\tfrac14(a_{n-1}+a_{n+1})\quad(n=1,2,3).\end{gathered}$$
In terms of $a_1$: the equation at $1$ gives $4a_1=\frac12a_1+a_2$, so $a_2=\frac72a_1$; the equation at $2$ gives $a_3=4a_2-a_1=13a_1$; the equation at $3$ gives $52a_1=\frac72a_1+1$, so $a_1=\frac2{97}$ and $a_0=\frac1{97}$: (E).`
    },
    "p-ahsme81": {
      kind: "practice", slug: "1981-ahsme-26",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $c$ be the probability that Carol is first. Partition by the first round of three tosses. Carol wins in that round if Alice and Bob miss and she hits: $\bigl(\frac56\bigr)^2\frac16=\frac{25}{216}$. If all three miss, probability $\frac{125}{216}$, the game starts afresh. So $c=\frac{25}{216}+\frac{125}{216}c$, giving $c=\frac{25}{91}$: (D).`
    },
    "p-amc17": {
      kind: "practice", slug: "2017-amc-12a-22",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The particle lives on the $9$ points with $|x|,|y|\le1$ until it steps onto the square. By symmetry there are three states: the origin $O$, an edge point $E$ such as $(1,0)$, and a corner point $K$ such as $(1,1)$ ({{ref:fig:particle}}). From any of them, two steps outward reach the square, so {{ref:lem-finite}} applies.

{{fig:particle}}

From $K=(1,1)$ the eight neighbors are the corner $(2,2)$, four side points, two edge points and $O$; from $E=(1,0)$ they are three side points, two corner points $K$, two edge points and $O$; from $O$ they are four $E$ and four $K$. With $o,e,k$ the probabilities of reaching a corner,
$$\begin{gathered}o=\tfrac{e+k}2,\\k=\tfrac18+\tfrac28e+\tfrac18o,\\e=\tfrac28k+\tfrac28e+\tfrac18o.\end{gathered}$$
The third gives $6e=2k+o$, and with the first, $e=\frac5{11}k$ and $o=\frac8{11}k$. The second then gives $8k=1+\frac{18}{11}k$, so $k=\frac{11}{70}$ and $o=\frac4{35}$. So $m+n=39$: (E).`
    },
    "p-aime19b": {
      kind: "practice", slug: "2019-aime-i-5",
      answer: "252", prompt: "Enter $m+n$.",
      solution: String.raw`Each move lowers $a+b$, so the process ends within $8$ moves and nothing about finiteness needs checking. Let $f(a,b)$ be the probability of ending at the origin from $(a,b)$: $f(0,0)=1$, $f=0$ at other points of the axes, and $f(a,b)=\frac13\bigl(f(a-1,b)+f(a,b-1)+f(a-1,b-1)\bigr)$. Filling the table row by row,

| $f(a,b)$ | $b=1$ | $b=2$ | $b=3$ | $b=4$ |
|---|---|---|---|---|
| $a=1$ | $\frac13$ | $\frac19$ | $\frac1{27}$ | $\frac1{81}$ |
| $a=2$ | $\frac19$ | $\frac5{27}$ | $\frac19$ | $\frac{13}{243}$ |
| $a=3$ | $\frac1{27}$ | $\frac19$ | $\frac{11}{81}$ | $\frac{73}{729}$ |
| $a=4$ | $\frac1{81}$ | $\frac{13}{243}$ | $\frac{73}{729}$ | $\frac{245}{2{,}187}$ |

So the probability is $\frac{245}{3^7}$, with $245$ not divisible by $3$, and $m+n=252$.`
    },
    "c-var": {
      kind: "checkpoint",
      q: String.raw`What is the variance of the number shown by a fair die?`,
      answer: "35/12",
      solution: String.raw`$E[X^2]=\frac{1+4+9+16+25+36}6=\frac{91}6$ and $E[X]=\frac72$, so by {{ref:thm-varform}} the variance is $\frac{91}6-\frac{49}4=\frac{35}{12}$.`
    },
    "c-binvar": {
      kind: "checkpoint",
      q: String.raw`A fair coin is tossed $100$ times. What is the variance of the number of heads?`,
      answer: "25",
      solution: String.raw`By part (b) of {{ref:cor-stdvar}}, $100\cdot\frac12\cdot\frac12=25$; the standard deviation is $5$.`
    },
    "ex-lehigh21": {
      kind: "example", slug: "2021-lehigh-math-contest-23",
      title: "A prize that grows like a square",
      solution: String.raw`__Name the variable.__ The number $n$ of rolls before the first six is $T-1$, where $T$ is the geometric wait with $p=\frac16$. Then $E[n]=\frac{1-p}p=5$ ({{ref:thm-geomexp}}).

__Variance.__ Shifting does not change the variance ({{ref:thm-varform}}), so by part (d) of {{ref:cor-stdvar}},
$$\operatorname{Var}(n)=\operatorname{Var}(T)=\frac{5/6}{1/36}=30.$$

__Second moment.__ By {{ref:thm-varform}}, $E[n^2]=\operatorname{Var}(n)+E[n]^2=30+25=55$ dollars. Squaring a mean of $5$ would give $25$; the spread more than doubles the prize.`
    },
    "ex-hmmt17": {
      kind: "example", slug: "2017-hmmt-november-theme-7",
      title: "The average squared digit sum",
      solution: String.raw`__A random variable.__ The average over the board is $E[s^2]$, where $s=s_7(n)$ for $n$ uniform in $\{0,\dots,7^{20}-1\}$. Writing $n$ with exactly $20$ base-$7$ digits (leading zeros allowed) is a one-to-one correspondence with digit strings, so the digits $d_1,\dots,d_{20}$ are independent and uniform on $\{0,\dots,6\}$.

__One digit.__ $E[d_i]=3$ and $E[d_i^2]=\frac{0+1+4+9+16+25+36}7=13$, so $\operatorname{Var}(d_i)=13-9=4$.

__The sum.__ $s=d_1+\dots+d_{20}$ has mean $60$ and, the digits being independent, variance $20\cdot4=80$ ({{ref:thm-varsum}}). So
$$E[s^2]=\operatorname{Var}(s)+E[s]^2=80+3600=3680.$$`
    },
    "p-models": {
      kind: "practice",
      problem: String.raw`Model A pays $X$, the number of heads in $20$ tosses of a fair coin. Model B tosses one fair coin and pays $Y=20$ for a head and $0$ for a tail. Both have expected value $10$. Find $\dfrac{\operatorname{Var}(Y)}{\operatorname{Var}(X)}$.`,
      answer: "20", prompt: "Enter the ratio.",
      solution: String.raw`By part (b) of {{ref:cor-stdvar}}, $\operatorname{Var}(X)=20\cdot\frac12\cdot\frac12=5$. By {{ref:thm-varform}} and part (a) of {{ref:cor-stdvar}}, $\operatorname{Var}(Y)=20^2\cdot\frac14=100$. The ratio is $20$. Twenty independent small bets average out; one large bet does not.`
    },
    "p-sumdiff": {
      kind: "practice",
      problem: String.raw`Two fair dice show $a$ and $b$. Let $S=a+b$ and $D=a-b$. Show that $S$ and $D$ are uncorrelated but not independent, and find $\operatorname{Var}(S+D)$.`,
      answer: "35/3", prompt: "Enter $\\operatorname{Var}(S+D)$.",
      solution: String.raw`__Uncorrelated.__ $E[SD]=E[a^2-b^2]=0$ and $E[D]=0$, so $\operatorname{Cov}(S,D)=0$.

__Dependent.__ $P(S=2)=\frac1{36}$ and $P(D=1)=\frac5{36}$, but $S=2$ forces $a=b=1$ and $D=0$, so $P(S=2,\ D=1)=0\ne\frac1{36}\cdot\frac5{36}$.

__Variance.__ By {{ref:thm-varsum}} and {{ref:c-var}}, $\operatorname{Var}(S)=\operatorname{Var}(D)=2\cdot\frac{35}{12}=\frac{35}6$, so $\operatorname{Var}(S+D)=\frac{35}6+\frac{35}6+2\cdot0=\frac{35}3$. As a check, $S+D=2a$, and $\operatorname{Var}(2a)=4\cdot\frac{35}{12}=\frac{35}3$.`
    },
    "p-fixvar": {
      kind: "practice",
      problem: String.raw`A permutation of $\{1,2,\dots,7\}$ is chosen uniformly at random, and $X$ is its number of fixed points. Find $E[X^2]$.`,
      answer: "2", prompt: "Enter $E[X^2]$.",
      solution: String.raw`By {{ref:thm-fixed}} and part (c) of {{ref:cor-stdvar}}, $E[X]=1$ and $\operatorname{Var}(X)=1$, so $E[X^2]=\operatorname{Var}(X)+E[X]^2=2$ ({{ref:thm-varform}}).`
    },
    "p-boxvar": {
      kind: "practice",
      problem: String.raw`Four balls are placed independently, each in one of four boxes chosen uniformly. Let $N$ be the number of empty boxes. Find $\operatorname{Var}(N)$.`,
      answer: "1695/4096", prompt: "Enter the variance as a fraction.",
      solution: String.raw`Let $Y_i$ indicate that box $i$ is empty. $P(Y_i=1)=\bigl(\frac34\bigr)^4=\frac{81}{256}$, and for $i\ne j$, $P(Y_i=Y_j=1)=\bigl(\frac24\bigr)^4=\frac1{16}$. So
$$\begin{aligned}\operatorname{Cov}(Y_i,Y_j)&=\frac1{16}-\Bigl(\frac{81}{256}\Bigr)^2\\&=\frac{4{,}096-6{,}561}{65{,}536}\\&=-\frac{2{,}465}{65{,}536},\end{aligned}$$
negative: one empty box makes another less likely. By {{ref:thm-varsum}},
$$\begin{aligned}\operatorname{Var}(N)&=4\cdot\frac{81}{256}\cdot\frac{175}{256}-12\cdot\frac{2{,}465}{65{,}536}\\&=\frac{56{,}700-29{,}580}{65{,}536}=\frac{1{,}695}{4{,}096}.\end{aligned}$$`
    },
    "ex-hh": {
      kind: "example",
      problem: String.raw`A fair coin is tossed until two heads in a row appear. Find the expected number of tosses. Then find the expected number of tosses until a head is followed immediately by a tail.`,
      title: "Waiting for HH and for HT",
      solution: String.raw`__States for $HH$.__ By {{ref:thm-pattern}} the states are $\varnothing$, $H$ and the end. Let $e_\varnothing$ and $e_H$ be the expected numbers of tosses still needed. From $\varnothing$, a head leads to $H$ and a tail back to $\varnothing$; from $H$, a head ends the wait and a tail leads back to $\varnothing$:
$$\begin{gathered}e_\varnothing=1+\tfrac12e_H+\tfrac12e_\varnothing,\\e_H=1+\tfrac12\cdot0+\tfrac12e_\varnothing.\end{gathered}$$
The first gives $e_\varnothing=2+e_H$, so $e_\varnothing=3+\frac12e_\varnothing$, and $e_\varnothing=6$.

__States for $HT$.__ Now a head in state $H$ leaves the state at $H$ (the last toss is still a head), and a tail ends the wait:
$$\begin{gathered}e_\varnothing=1+\tfrac12e_H+\tfrac12e_\varnothing,\\e_H=1+\tfrac12e_H.\end{gathered}$$
So $e_H=2$ and $e_\varnothing=4$.

__Finiteness.__ By part (b) of {{ref:thm-pattern}} both waits have finite expectation, so solving the equations was legitimate.`
    },
    "c-hhh": {
      kind: "checkpoint",
      q: String.raw`A fair coin is tossed until three heads in a row appear. What is the expected number of tosses?`,
      answer: "14",
      solution: String.raw`The states are $\varnothing$, $H$, $HH$, and a tail always returns to $\varnothing$: $e_\varnothing=1+\frac12e_H+\frac12e_\varnothing$, $e_H=1+\frac12e_{HH}+\frac12e_\varnothing$, $e_{HH}=1+\frac12e_\varnothing$. Substituting upward, $e_H=\frac32+\frac34e_\varnothing$ and $e_\varnothing=2+e_H=\frac72+\frac34e_\varnothing$, so $e_\varnothing=14$.`
    },
    "ex-hmmt16": {
      kind: "example", slug: "2016-hmmt-february-combinatorics-2",
      title: "Until MM",
      solution: String.raw`__Merge letters.__ Only whether a letter is $M$ matters, and $P(M)=\frac12$, so $H$ and $T$ can be merged into one letter "not $M$" of probability $\frac12$. The process is then the wait for $HH$ with a fair coin.

__Answer.__ By {{ref:ex-hh}} the expected length is $6$. Merging letters is the merging of states of Chapter C2.6: the transitions from each state are the same for $H$ and $T$.`
    },
    "ex-hmmt04": {
      kind: "example", slug: "2004-hmmt-february-combinatorics-4",
      title: "HH against TH",
      solution: String.raw`__The decisive observation.__ Suppose some toss is a tail. The next head after it completes $TH$. And $HH$ cannot come first: its second head would be preceded by a head, but the first head after the tail is preceded by a tail, and every later toss comes after $TH$ is already complete.

__Count.__ So $HH$ wins only if no tail comes before it, that is, if the first two tosses are heads. The probability is $\frac14$.

__The same with states.__ The states $\varnothing$, $H$, $T$ give $h_T=0$ (from $T$, $TH$ is certain to come first), $h_H=\frac12\cdot1+\frac12h_T=\frac12$, and $h_\varnothing=\frac12h_H+\frac12h_T=\frac14$.`
    },
    "p-hth": {
      kind: "practice",
      problem: String.raw`A fair coin is tossed until the pattern $HTH$ appears in consecutive tosses. Find the expected number of tosses.`,
      answer: "10", prompt: "Enter the expected number.",
      solution: String.raw`By {{ref:thm-pattern}} the states are $\varnothing$, $H$, $HT$. From $\varnothing$: head to $H$, tail to $\varnothing$. From $H$: head stays at $H$, tail to $HT$. From $HT$: head ends, tail to $\varnothing$ (the longest final block of $\dots HTT$ that begins $HTH$ is empty). So
$$\begin{gathered}e_\varnothing=1+\tfrac12e_H+\tfrac12e_\varnothing,\\e_H=1+\tfrac12e_H+\tfrac12e_{HT},\\e_{HT}=1+\tfrac12e_\varnothing.\end{gathered}$$
These give $e_\varnothing=2+e_H$, $e_H=2+e_{HT}$, and so $e_\varnothing=5+\frac12e_\varnothing$, $e_\varnothing=10$.`
    },
    "p-repeat": {
      kind: "practice",
      problem: String.raw`A fair die is rolled until two consecutive rolls show the same number. Find the expected number of rolls.`,
      answer: "7", prompt: "Enter the expected number.",
      solution: String.raw`After the first roll, each roll matches the one before it with probability $\frac16$, independently of everything earlier. So the rolls after the first form a geometric wait with $p=\frac16$, and the expected total is $1+6=7$ ({{ref:thm-geomexp}}). The state is the last number rolled, and all six states behave alike.`
    },
    "p-hmmt02": {
      kind: "practice", slug: "2002-hmmt-february-advanced-topics-4",
      answer: "1/3", prompt: "Enter the probability.",
      solution: String.raw`Each round is independent. A round with no head (probability $\frac14$) changes nothing, so the last round is a round conditioned on having at least one head. The three outcomes $HH$, $HT$, $TH$ remain equally likely, and the other coin is also a head in $1$ of them: $\frac13$. With states, $p=\frac14+\frac14p$, so $p=\frac13$.`
    },
    "p-pumac17": {
      kind: "practice", slug: "2017-pumac-division-a-combinatorics-8",
      answer: "19", prompt: "Enter the expected value of $N$.",
      hints: [String.raw`For a fixed string, where does a wrong bit send the search from each state? Do the differences $e_k-e_{k+1}$ of the expected remaining times behave better than the $e_k$ themselves?`],
      solution: String.raw`__One string.__ By {{ref:thm-pattern}}, state $k$ means that the longest final block matching the beginning of the string has length $k$; $e_4=0$. From state $k$ the right bit leads to $k+1$ and the wrong bit to some state $f(k)\le k$, so $2e_k=2+e_{k+1}+e_{f(k)}$. With $D_k=e_k-e_{k+1}$ this reads
$$D_k=2+\bigl(e_{f(k)}-e_k\bigr)=2+\sum_{i=f(k)}^{k-1}D_i,$$
and $E[N]=e_0=D_0+D_1+D_2+D_3$.

__The sixteen strings.__ Exchanging $0$ and $1$ does not change the waiting time, so it is enough to take the eight strings beginning with $0$. For each, read off the state $f(k)$ reached by the wrong bit, then the differences in order:

| String | $f(0),\dots,f(3)$ | $D_0,\dots,D_3$ | $E[N]$ |
|---|---|---|---|
| $0000$ | $0,0,0,0$ | $2,4,8,16$ | $30$ |
| $0001$ | $0,0,0,3$ | $2,4,8,2$ | $16$ |
| $0010$ | $0,0,2,0$ | $2,4,2,10$ | $18$ |
| $0011$ | $0,0,2,1$ | $2,4,2,8$ | $16$ |
| $0100$ | $0,1,0,2$ | $2,2,6,8$ | $18$ |
| $0101$ | $0,1,0,1$ | $2,2,6,10$ | $20$ |
| $0110$ | $0,1,1,0$ | $2,2,4,10$ | $18$ |
| $0111$ | $0,1,1,1$ | $2,2,4,8$ | $16$ |

For example, for $0010$ the wrong bit in state $2$ gives $000$, whose longest final block beginning $0010$ is $00$, so $f(2)=2$ and $D_2=2$; in state $3$ it gives $0011$, and $f(3)=0$, so $D_3=2+D_0+D_1+D_2=10$.

The eight values sum to $30+3\cdot16+3\cdot18+20=152$, so the average over all sixteen strings is $\frac{2\cdot152}{16}=19$.`
    },
    "c-condexp": {
      kind: "checkpoint",
      q: String.raw`A fair die is rolled and shows an even number. What is the expected value of the number shown?`,
      answer: "4",
      solution: String.raw`Given the event, the outcomes $2,4,6$ are equally likely, so the conditional expectation ({{ref:def-condexp}}) is $\frac{2+4+6}3=4$.`
    },
    "ex-pumac13": {
      kind: "example", slug: "2013-pumac-division-a-combinatorics-4",
      title: "Given that the largest die is a five",
      solution: String.raw`__The event.__ The highest roll is $5$ when all three dice lie in $\{1,\dots,5\}$ but not all in $\{1,\dots,4\}$: $5^3-4^3=61$ equally likely outcomes. The conditional expectation is the average of the sum over these.

__Total of the sums.__ Over all of $\{1,\dots,5\}^3$, each die takes each value $25$ times, so the sums total $3\cdot25\cdot15=1{,}125$. Over $\{1,\dots,4\}^3$ they total $3\cdot16\cdot10=480$. The difference is $645$.

$E[\text{sum}\mid\max=5]=\frac{645}{61}$, and $a+b=706$. Subtracting the outcomes with maximum at most $4$ from those with maximum at most $5$ is the same move as for probabilities of a maximum.`
    },
    "c-coupon": {
      kind: "checkpoint",
      q: String.raw`A fair die is rolled until every face has appeared. What is the expected number of rolls?`,
      answer: "147/10",
      solution: String.raw`By {{ref:thm-coupon}}, $6\bigl(1+\frac12+\frac13+\frac14+\frac15+\frac16\bigr)=6\cdot\frac{49}{20}=\frac{147}{10}=14.7$.`
    },
    "ex-lehigh20": {
      kind: "example", slug: "2020-lehigh-math-contest-34",
      title: "All seven weekdays",
      solution: String.raw`__Stages.__ The first person names a new day. When $j-1$ days have been named, each further person names a new one with probability $\frac{8-j}7$, so that stage lasts $\frac7{8-j}$ people on average ({{ref:thm-geomexp}}).

By {{ref:thm-coupon}},
$$\begin{aligned}7\Bigl(1+\frac12+\dots+\frac17\Bigr)&=7\cdot\frac{363}{140}\\&=\frac{363}{20}\\&=18.15.\end{aligned}$$
The last new day alone takes $7$ people on average.`
    },
    "ex-aime23": {
      kind: "example", slug: "2023-aime-i-6",
      title: "Guessing the colors",
      solution: String.raw`__States.__ What matters before each guess is how many red and black cards remain, $(r,b)$. Let $V(r,b)$ be the largest expected number of correct guesses still to come.

__The best guess.__ Guessing red is right with probability $\frac r{r+b}$, and the card revealed, hence the next state, does not depend on the guess. So the guess affects only the current card, and the best guess is the color with more cards left (either one on a tie):
$$\begin{aligned}V(r,b)=\frac{\max(r,b)}{r+b}&+\frac r{r+b}V(r-1,b)\\&+\frac b{r+b}V(r,b-1).\end{aligned}$$

__Fill the table.__ $V(k,0)=V(0,k)=k$; $V(1,1)=\frac32$; $V(2,1)=\frac23+\frac23\cdot\frac32+\frac13\cdot2=\frac73$; $V(2,2)=\frac12+\frac73=\frac{17}6$; $V(3,1)=\frac34+\frac34\cdot\frac73+\frac14\cdot3=\frac{13}4$; $V(3,2)=\frac35+\frac35\cdot\frac{17}6+\frac25\cdot\frac{13}4=\frac{18}5$; and $V(3,3)=\frac12+\frac{18}5=\frac{41}{10}$. So $m+n=51$.`
    },
    "p-hmmt02b": {
      kind: "practice", slug: "2002-hmmt-february-advanced-topics-10",
      answer: "343/8", prompt: "Enter the expected value of $c$.",
      solution: String.raw`Each die has mean $\frac72$. The $a$ dice of the second stage are new rolls, independent of $a$, so by {{ref:thm-randsum}} $E[b]=\frac72E[a]=\frac{49}4$. In the same way the $b$ dice of the third stage are independent of $b$, so $E[c]=\frac72E[b]=\frac{343}8$.`
    },
    "p-hmmt15": {
      kind: "practice", slug: "2015-hmmt-february-combinatorics-1",
      answer: "25", prompt: "Enter the expected number of seconds.",
      solution: String.raw`Model the unseen seconds $s$ at the first look as uniform on $[0,60)$. Still reading 12:13 ten seconds later means $s<50$, and given that, $s$ is uniform on $[0,50)$ (C2.9.4). The time left is then $50-s$, also uniform on $(0,50]$, with expected value $25$ seconds.`
    },
    "p-mmaths15": {
      kind: "practice", slug: "2015-mmaths-individual-4",
      answer: "137/12", prompt: "Enter the expected number of selections.",
      solution: String.raw`Each selection shows each of the $5$ colors with probability $\frac15$, independently, so by {{ref:thm-coupon}} the expected number is $5\bigl(1+\frac12+\frac13+\frac14+\frac15\bigr)=5\cdot\frac{137}{60}=\frac{137}{12}$.`
    },
    "p-pumac12": {
      kind: "practice", slug: "2012-pumac-division-a-combinatorics-5",
      answer: "137", prompt: "Enter $m+n$.",
      solution: String.raw`Follow the original last person, at place $j$ from the front. A round moves them forward one place exactly when the front person is put back behind them, that is, into one of the $6-j$ places $j,\dots,5$ of the new line; otherwise they stay. So at place $j$ each round advances them with probability $\frac{6-j}5$, independently of the past, and the stage at place $j$ lasts $\frac5{6-j}$ rounds on average. Adding the stages $j=5,4,3,2$,
$$5\Bigl(1+\frac12+\frac13+\frac14\Bigr)=\frac{125}{12},$$
and $m+n=137$.`
    },
    "p-smt24": {
      kind: "practice", slug: "2024-smt-general-17",
      answer: "15", prompt: "Enter $H$.",
      solution: String.raw`If the height is $h$, the next height is $h+1$ with probability $\frac56$ and $\frac23h$ with probability $\frac16$, with conditional mean $\frac56(h+1)+\frac19h=\frac{17}{18}h+\frac56$. Partitioning by the present height ({{ref:thm-totalexp}}), $E[X_{n+1}]=\frac{17}{18}E[X_n]+\frac56$. The mean stays at $H$ for ever exactly when $H=\frac{17}{18}H+\frac56$, that is, $H=15$.`
    },
    "p-hmmt19": {
      kind: "practice", slug: "2019-hmmt-february-combinatorics-4",
      answer: "1.01^100", prompt: "Enter the expected number of coins.",
      solution: String.raw`With $n$ coins at the start of a round, the expected number at its end is $n+\frac n{100}=1.01n$. Partitioning by $n$ ({{ref:thm-totalexp}}), the expected number of coins is multiplied by $1.01$ every round, so after $100$ rounds it is $1.01^{100}$. The distribution is complicated; its mean is not.`
    },
    "r-amc25a": {
      kind: "practice", slug: "2025-amc-10a-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Of the $27$ equally likely placements, $3$ put all coins in one jar (largest count $3$), $6$ put one coin in each jar (largest count $1$), and the other $18$ have largest count $2$. The expected value is $\frac{3\cdot3+6\cdot1+18\cdot2}{27}=\frac{51}{27}=\frac{17}9$: (D).`
    },
    "r-pumac15": {
      kind: "practice", slug: "2015-pumac-division-a-combinatorics-3",
      answer: "651222", prompt: "Enter the expected number.",
      solution: String.raw`Use one indicator for each pair of positions $(i,j)$ with $i-j>155$. The number of such pairs is $\sum_{d=156}^{2014}(2015-d)=\frac{1{,}859\cdot1{,}860}2=1{,}728{,}870$. For each, $(a_i,a_j)$ is equally likely to be any of the $2015\cdot2014$ ordered pairs of distinct values, and $\frac{1{,}748\cdot1{,}749}2=1{,}528{,}626$ of these have $a_i-a_j>266$. By {{ref:thm-ind}},
$$E=\frac{1{,}728{,}870\cdot1{,}528{,}626}{2015\cdot2014}=651{,}222.$$`
    },
    "r-hmmt08": {
      kind: "practice", slug: "2008-hmmt-february-combinatorics-2",
      answer: "2009/2", prompt: "Enter the average.",
      solution: String.raw`The map $x\mapsto2009-x$ sends each nonempty subset $A$ of $S$ to another nonempty subset $A'$, one to one, and reverses the order of the elements, so $m(A')=2009-m(A)$. Averaging over all subsets, the average median $\mu$ satisfies $\mu=2009-\mu$, so $\mu=\frac{2009}2$.`
    },
    "r-hmmtnov16": {
      kind: "practice", slug: "2016-hmmt-november-general-8",
      answer: "2017/2", prompt: "Enter the expected value.",
      solution: String.raw`Follow $1,f(1),f(f(1)),\dots$, revealing one value of $f$ at a time. If the first $k-1$ steps have not returned to $1$, they have used $k-1$ distinct values other than $1$, and $f$ at the current point is equally likely to be any of the $2017-k$ values not yet used as images, one of which is $1$. So
$$\begin{aligned}P(n=k)&=\prod_{i=1}^{k-1}\frac{2016-i}{2017-i}\cdot\frac1{2017-k}\\&=\frac{2017-k}{2016}\cdot\frac1{2017-k}=\frac1{2016}.\end{aligned}$$
The cycle length is uniform on $1,\dots,2016$, with mean $\frac{2017}2$.`
    },
    "r-aime93": {
      kind: "practice", slug: "1993-aime-11",
      answer: "93", prompt: "Enter the last three digits of $m+n$.",
      solution: String.raw`The player who tosses first wins with probability $w$ satisfying $w=\frac12+\frac12(1-w)$, so $w=\frac23$. Let $p_k$ be the probability that Alfred wins game $k$; he goes first in game $k+1$ exactly when he lost game $k$. So
$$\begin{gathered}p_{k+1}=(1-p_k)\cdot\tfrac23+p_k\cdot\tfrac13\\=\tfrac23-\tfrac13p_k,\qquad p_1=\tfrac23.\end{gathered}$$
Then $p_k-\frac12=-\frac13\bigl(p_{k-1}-\frac12\bigr)$, so $p_6-\frac12=\bigl(-\frac13\bigr)^5\cdot\frac16=-\frac1{1458}$ and $p_6=\frac{364}{729}$. Then $m+n=1093$, with last three digits $093$.`
    },
    "r-bmt18": {
      kind: "practice", slug: "2018-bmt-discrete-math-8",
      answer: "25/9", prompt: "Enter the expected distance.",
      solution: String.raw`__The last person is uniform.__ Fix a person $x\ne$ Moor, with neighbors $x^-$ and $x^+$. The bottle reaches one of the neighbors before $x$, since it must pass through one to reach $x$; say $x^-$ comes first. At that moment $x$ is last exactly when the bottle then reaches $x^+$ before $x$. Going round the table away from $x$, $x^+$ is $8$ passes from $x^-$, while $x$ is $1$ pass away, so by {{ref:thm-ruin}} this has probability $\frac19$. The same holds if $x^+$ comes first. So each of the $9$ others is last with probability $\frac19$.

The distances of the $9$ others from Moor are $1,2,3,4,5,4,3,2,1$, so the expected distance is $\frac{25}9$.`
    },
    "r-hmmt18": {
      kind: "practice", slug: "2018-hmmt-february-combinatorics-5",
      answer: "20/11", prompt: "Enter the expected value.",
      solution: String.raw`Ryan draws exactly $k$ marbles with none ugly when the first $k-1$ are blue and the $k$-th is special: probability $\bigl(\frac9{20}\bigr)^{k-1}\frac1{20}$. Conditioning on "no ugly" divides these by their total, so $P(k\mid\text{no ugly})$ is proportional to $\bigl(\frac9{20}\bigr)^{k-1}$: a geometric distribution with success probability $1-\frac9{20}=\frac{11}{20}$. By {{ref:thm-geomexp}} the conditional expectation is $\frac{20}{11}$. The information "no ugly marble" made the run shorter, not just cleaner: long runs were likely to contain an ugly marble.`
    },
    "r-pumac19": {
      kind: "practice", slug: "2019-pumac-division-a-combinatorics-4",
      answer: "191", prompt: "Enter $m+n$.",
      solution: String.raw`Quinn's collection is independent of Kelvin's, so fix the missing card $c$ and ask how often it appears in Kelvin's collection.

By symmetry, $c$ is equally likely to be the $1$st, $2$nd, …, $6$th new card Kelvin finds. Suppose it is found with $j$ other types already seen ($0\le j\le5$). Kelvin then needs the $5-j$ remaining types. While $r$ types remain, the next pack that is either $c$ or new is new with probability $\frac r{r+1}$. So he finishes with only one copy of $c$ with probability $\prod_{r=1}^{5-j}\frac r{r+1}=\frac1{6-j}$. Averaging,
$$\begin{aligned}P(\text{one copy})&=\frac16\Bigl(\frac16+\frac15+\dots+1\Bigr)\\&=\frac16\cdot\frac{49}{20}\\&=\frac{49}{120},\end{aligned}$$
so $P(\text{at least two})=\frac{71}{120}$ and $m+n=191$.`
    },
    "r-lehigh03": {
      kind: "practice", slug: "2003-lehigh-math-contest-30",
      answer: "2652", prompt: "Enter the sum.",
      solution: String.raw`Number the $104$ positions from the top. If card $C$ is at position $i_C$ in the top deck and position $52+j_C$ in the bottom deck, there are $52+j_C-i_C-1$ cards between them. Adding over the $52$ cards,
$$\begin{aligned}\sum_C(51+j_C-i_C)&=52\cdot51+\sum_Cj_C-\sum_Ci_C\\&=2{,}652,\end{aligned}$$
because the $i_C$ and the $j_C$ are both $1,2,\dots,52$ in some order. The sum is the same for every shuffle: linearity, with no probability needed.`
    },
    "r-aime26": {
      kind: "practice", slug: "2026-aime-ii-7",
      answer: "754", prompt: "Enter $100m+n$.",
      solution: String.raw`Only the rolls up to Carol's first coin matter, and each roll gives the coin to Alice, Bob or Carol with probability $\frac13$ each. Let $f(a,b)$ be the probability of success when Alice has $a$ and Bob $b$ coins, with counts above $2$ recorded as $2$; $f(2,2)=1$, and a coin to Carol ends in failure. A roll that leaves the state unchanged can be skipped, as in {{ref:p-hmmt02}}:
$$\begin{gathered}f(2,1)=\tfrac12f(2,2)=\tfrac12,\\f(2,0)=\tfrac12f(2,1)=\tfrac14,\\f(1,1)=\tfrac13\bigl(f(2,1)+f(1,2)\bigr)=\tfrac13,\end{gathered}$$
$$\begin{gathered}f(1,0)=\tfrac13\bigl(f(2,0)+f(1,1)\bigr)=\tfrac7{36},\\f(0,0)=\tfrac13\cdot2f(1,0)=\tfrac7{54}.\end{gathered}$$
So $100m+n=754$.`
    },
    "r-records": {
      kind: "practice", proof: true,
      problem: String.raw`In a sequence of distinct numbers, a term is a __record__ if it is larger than every term before it (the first term is always a record). Prove that the expected number of records in a uniformly random permutation of $1,2,\dots,n$ is $1+\frac12+\frac13+\dots+\frac1n$.`,
      solution: String.raw`Let $X_k$ indicate that the $k$-th term is a record, that is, the largest of the first $k$ terms. The first $k$ terms are a uniformly random set of $k$ numbers in a uniformly random order: each of the $k!$ orders of a given set occurs in the same number of permutations. So the largest of them is equally likely to be in each of the $k$ positions, and $P(X_k=1)=\frac1k$. By {{ref:thm-ind}} the expected number of records is $\sum_{k=1}^n\frac1k$. The events are in fact independent, but the proof did not need it. $\square$`
    },
    "r-method": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that the edges of the complete graph on $n$ vertices can be colored red and blue so that at most $\frac14\binom n3$ of its triangles have all three edges the same color.`,
      solution: String.raw`Color each edge red or blue by an independent fair coin. A given triangle is monochromatic when its three edges are all red or all blue, with probability $2\cdot\bigl(\frac12\bigr)^3=\frac14$. By {{ref:thm-ind}} the expected number of monochromatic triangles is $\frac14\binom n3$. By {{ref:lem-avg}} some coloring has at most this many. $\square$`
    },
    "ch-aime16": {
      kind: "practice", slug: "2016-aime-i-13",
      hints: [String.raw`Which coordinate of Freddy's position matters?`],
      answer: "273", prompt: "Enter the expected number of jumps.",
      solution: String.raw`__One coordinate.__ Only the height $y$ matters ({{ref:fig:river}}). For $y\ge1$, a jump goes up or down with probability $\frac14$ each and sideways with probability $\frac12$; at $y=0$ it goes up with probability $\frac13$ and sideways with probability $\frac23$. From any height, $24$ upward jumps in a row reach the river, so {{ref:lem-finite}} applies.

{{fig:river}}

__Differences.__ Let $e_y$ be the expected number of jumps from height $y$, $e_{24}=0$, and $d_y=e_y-e_{y+1}$. At $0$, $e_0=1+\frac13e_1+\frac23e_0$ gives $d_0=3$. For $y\ge1$, $e_y=1+\frac14e_{y+1}+\frac14e_{y-1}+\frac12e_y$ gives $2e_y=4+e_{y+1}+e_{y-1}$, that is, $d_y=d_{y-1}+4$. So $d_y=4y+3$.

So $e_{21}=d_{21}+d_{22}+d_{23}=87+91+95=273$.`
    },
    "ch-aime21": {
      kind: "practice", slug: "2021-aime-i-12",
      hints: [String.raw`Which few numbers describe the position of the three frogs, up to symmetry?`],
      answer: "19", prompt: "Enter $m+n$.",
      solution: String.raw`__States.__ Record the three gaps between consecutive frogs around the $12$-gon; they are even, sum to $12$, and start as $(4,4,4)$ ({{ref:fig:frogs12}}). The frogs stop when a gap is $0$. Up to rotation and reflection the states are $(4,4,4)$, $(2,4,6)$ and $(2,2,8)$.

{{fig:frogs12}}

__Transitions.__ Each gap changes by $-2$, $0$ or $+2$ according to the two frogs at its ends. Listing the $8$ equally likely moves: from $(4,4,4)$, all frogs moving the same way ($2$ moves) keep $(4,4,4)$ and the other $6$ give $(2,4,6)$. From $(2,4,6)$, $2$ moves close the gap of $2$, $1$ gives $(4,4,4)$, $1$ gives $(2,2,8)$ and $4$ keep $(2,4,6)$. From $(2,2,8)$, $4$ moves stop, $2$ give $(2,4,6)$ and $2$ keep $(2,2,8)$. From every state the process stops within two minutes with probability at least $\frac1{32}$, so {{ref:lem-finite}} applies.

__Equations.__ With $x,y,z$ the expected times,
$$\begin{gathered}x=1+\tfrac14x+\tfrac34y,\\y=1+\tfrac18x+\tfrac12y+\tfrac18z,\\z=1+\tfrac14y+\tfrac14z.\end{gathered}$$
The first and third give $x=\frac43+y$ and $z=\frac43+\frac13y$; then the second gives $\frac12y=\frac43+\frac16y$, so $y=4$ and $x=\frac{16}3$. So $m+n=19$.`
    },
    "ch-aime18": {
      kind: "practice", slug: "2018-aime-ii-13",
      answer: "647", prompt: "Enter $m+n$.",
      hints: [String.raw`What are the states of the search for $1$-$2$-$3$? How is the parity of the number of rolls still needed from a state related to the parity from the state after one roll?`],
      solution: String.raw`__States.__ By {{ref:thm-pattern}} the states are $\varnothing$, $1$ and $12$. From $\varnothing$, a $1$ leads to $1$ and anything else to $\varnothing$. From $1$, a $2$ leads to $12$, a $1$ stays at $1$, and the other four lead to $\varnothing$. From $12$, a $3$ ends, a $1$ leads to $1$, and the other four lead to $\varnothing$.

__Parity equations.__ Let $o_s$ be the probability that the number of rolls still to come from $s$ is odd. One roll is used, so the parity flips: if the roll leads to state $t$, the total is odd exactly when the rest is even, with probability $1-o_t$; ending at once counts as odd. So
$$\begin{gathered}o_\varnothing=\tfrac16(1-o_1)+\tfrac56(1-o_\varnothing),\\o_1=\tfrac16(1-o_{12})+\tfrac16(1-o_1)+\tfrac46(1-o_\varnothing),\end{gathered}$$
$$o_{12}=\tfrac16+\tfrac16(1-o_1)+\tfrac46(1-o_\varnothing).$$
The process stops within three rolls with probability $\frac1{216}$ from anywhere, so the solution is unique ({{ref:lem-finite}}).

__Solve.__ The first gives $o_1=6-11o_\varnothing$. Subtracting the third from the second, $o_1-o_{12}=\frac16(1-o_{12})-\frac16$, so $o_{12}=\frac65o_1$. Substituting into the third, $\frac65o_1=1-\frac16o_1-\frac23o_\varnothing$, so $\frac{41}{30}o_1=1-\frac23o_\varnothing$; with $o_1=6-11o_\varnothing$ this gives $o_\varnothing=\frac{216}{431}$. So $m+n=647$.`
    },
    "ch-aime25": {
      kind: "practice", slug: "2025-aime-i-13",
      answer: "204", prompt: "Enter the expected number of regions.",
      hints: [String.raw`How many regions does a new segment add, in terms of the segments it crosses? How likely are two chords that share a quadrant to cross?`],
      solution: String.raw`__Counting regions.__ With probability $1$ no three segments meet at a point and no endpoints coincide. A new segment crossing $k$ earlier segments at $k$ points is cut into $k+1$ pieces, and each piece splits one region into two. The two diameters give $4$ regions, so
$$\begin{aligned}\text{regions}=4+25&+(\text{chord–diameter crossings})\\&+(\text{chord–chord crossings}).\end{aligned}$$

__Chords and diameters.__ A chord joins two of the four quadrants, each of the $6$ pairs being equally likely. Adjacent quadrants ($4$ pairs) give one crossing with a diameter, opposite ones ($2$ pairs) give two ({{ref:fig:disk-chords}}): on average $\frac{4+4}6=\frac43$ per chord.

{{fig:disk-chords}}

__Two chords.__ If the two chords use a common quadrant, the order of their two endpoints in it is equally likely either way, and exchanging it turns a crossing into a non-crossing, so they cross with probability $\frac12$. If they use four different quadrants, they cross for certain when both join opposite quadrants ($2$ of the $36$ ordered type pairs) and never when they join the two halves on either side of a diameter ($4$ type pairs). So the probability is $\dfrac{30\cdot\frac12+2}{36}=\dfrac{17}{36}$.

By {{ref:thm-ind}} and {{ref:thm-linear}},
$$\begin{aligned}4+25+25\cdot\frac43+\binom{25}2\cdot\frac{17}{36}&=29+\frac{100}3+\frac{425}3\\&=204.\end{aligned}$$`
    },
    "ch-aime16b": {
      kind: "practice", slug: "2016-aime-ii-13",
      answer: "371", prompt: "Enter $p+q$.",
      hints: [String.raw`For which arrangements is the score at least $s$, and how many are there?`],
      solution: String.raw`__Tails.__ An arrangement is a permutation $\sigma$, the rook in row $i$ standing in column $\sigma(i)$. The score is at least $s$ when $i+\sigma(i)\ge s$ for every $i$. Row $i$ then allows the columns from $\max(1,s-i)$ to $6$, and these sets are nested. Choosing columns for the most restricted rows first, row $i$ (taken in increasing order) has $\min(6,7-s+i)-(i-1)$ free columns. For $s=3,4,5,6,7$ this gives
$$\begin{gathered}5\cdot5!=600,\\4^3\cdot3!=384,\\3^4\cdot2=162,\\2^5=32,\\1,\end{gathered}$$
and $0$ for $s\ge8$. {{ref:fig:rooks6}} shows the case $s=4$.

{{fig:rooks6}}

The score is always at least $2$, so $P(\text{score}\ge1)=P(\text{score}\ge2)=1$, and by {{ref:thm-tail}}
$$\begin{aligned}E&=2+\frac{600+384+162+32+1}{720}\\&=2+\frac{1{,}179}{720}=\frac{291}{80},\end{aligned}$$
so $p+q=371$.`
    },
    "ch-pumac22": {
      kind: "practice", slug: "2022-pumac-division-a-combinatorics-7",
      hints: [String.raw`Which pairs of four-sets have indicators that are not independent?`],
      answer: "7420", prompt: "Enter the sum of the absolute values.",
      solution: String.raw`__Indicators.__ $X$ is the sum of the indicators $Y_S$ of the $\binom84=70$ four-sets, each with $E[Y_S]=p^6$. By {{ref:thm-varsum}}, $\operatorname{Var}(X)=\sum_{S,T}\operatorname{Cov}(Y_S,Y_T)$ over ordered pairs.

__Covariances by overlap.__ If $|S\cap T|\le1$, the two sets share no edge, the indicators are independent, and the covariance is $0$. If $|S\cap T|=2$ they share one edge, need $11$ edges, and $\operatorname{Cov}=p^{11}-p^{12}$; there are $70\cdot\binom42\binom42=2{,}520$ such ordered pairs. If $|S\cap T|=3$ they share three edges ({{ref:fig:overlap}}): $p^9-p^{12}$, for $70\cdot4\cdot4=1{,}120$ pairs. If $S=T$: $p^6-p^{12}$, for $70$ pairs.

{{fig:overlap}}

__Total.__ $f(p)=70p^6+1{,}120p^9+2{,}520p^{11}-3{,}710p^{12}$, and the sum of the absolute values of the coefficients is $70+1{,}120+2{,}520+3{,}710=7{,}420$.`
    }
  },
  review: {
    title: "Review Problems",
    items: ["r-amc25a", "r-pumac15", "r-hmmt08", "r-hmmtnov16", "r-lehigh03", "r-aime93", "r-bmt18", "r-hmmt18", "r-pumac19", "r-aime26", "r-records", "r-method"]
  },
  challenge: {
    title: "Challenge Problems",
    items: ["ch-aime21", "ch-aime16b", "ch-aime16", "ch-aime18", "ch-aime25"]
  },
  marks: { hard: ["ch-pumac22", "p-pumac17", "r-bmt18", "r-hmmt18", "r-aime26", "ch-aime18"], veryHard: ["ch-aime16b", "ch-aime21", "ch-aime16", "ch-aime25"] }
};
