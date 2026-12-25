// New curriculum, Combinatorics & Probability II, Chapter C2.9: Conditional Probability and Probability Distributions
// (combinatorics-2/C2.9). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/C2.9.md
// (batch plan: curriculum/batches/B14-counting-i.md). Markup as in geometry-2/g2.02.js.
// Every number is checked by tools/curriculum/verify/c2_09.py (listing outcomes with exact weights); figures by figures/c2_09.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-2/C2.9"] = {
  title: "Conditional Probability and Probability Distributions",
  opening: {
    body: String.raw`{{item:open-cards}}

The tempting answer is $\frac12$: the card is either the red–red card or the red–blue card. But those two cards are not equally likely once a red face is showing: the red–red card shows red whichever side is up, the red–blue card only half the time. So the red–red card is twice as likely, and the answer is $\frac23$.

This chapter is about experiments that happen in stages, and about what a piece of information does to the probabilities. Two habits make the difference. First, name the equally likely outcomes, or the stages and their probabilities, before conditioning: the cards were not the right outcomes, the faces were. Second, write down how the information was obtained, because "a red face is showing" and "the card has a red face" are different events with different answers.

Section C2.9.1 turns a staged experiment into a tree and proves the two rules for reading it: total probability and Bayes' theorem. Section C2.9.2 derives the two distributions of a count of successes, the binomial (independent trials) and the hypergeometric (sampling without replacement). Section C2.9.3 uses conditioning and symmetry to avoid listing outcomes. Section C2.9.4 moves to continuous choices, where probability is length or area, provided the model is uniform in the right variable. Section C2.9.5 updates on several observations of a hidden source. Section C2.9.6 counts trials until the first, or the $r$th, success.

### What you need

- Outcomes, events, conditional probability $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$, independence (C1.5).
- Length and area probability for one or two uniform choices (C1.6.3–C1.6.4).
- Random variables and distributions; the binomial and geometric models in preview (C1.7).
- Binomial coefficients and multinomials (C1.4, C2.7.4); geometric series (A1.9.5).`
  },
  sections: {
    "C2.9.1": {
      body: String.raw`An experiment in stages is drawn as a __probability tree__. Each branch carries the probability of that step given the steps before it, and by the multiplication rule $P(A\cap B)=P(A)\,P(B\mid A)$ (C1.5.3) the probability of a complete path is the product of the probabilities along it. Two questions are then asked of the tree: how likely is an event that can happen along several paths, and, once the event is seen, which path was taken?

A family of events $H_1,\dots,H_k$ is a __partition__ of the sample space if the events are disjoint and their union is everything: exactly one of them happens. In a tree, the first-stage branches form a partition.

:::theorem thm-total | Total probability | the law of total probability; partition of the sample space; conditioning on the first stage
Let $H_1,\dots,H_k$ be a partition of the sample space with every $P(H_i)>0$. For every event $E$,
$$P(E)=\sum_{i=1}^{k}P(E\mid H_i)\,P(H_i).$$
:::

__Proof.__ The events $E\cap H_i$ are disjoint, since the $H_i$ are, and their union is $E$, since every outcome lies in some $H_i$. So $P(E)=\sum_iP(E\cap H_i)$, and $P(E\cap H_i)=P(H_i)\,P(E\mid H_i)$ by the multiplication rule. $\square$

In words: average the conditional probabilities, weighted by the probabilities of the cases. On a tree, add the products along the paths that end in $E$.

:::theorem thm-bayes | Bayes' theorem | Bayes' theorem; prior; likelihood; posterior; inverse probability
Let $H_1,\dots,H_k$ be a partition with every $P(H_i)>0$, and let $P(E)>0$. Then for each $j$,
$$P(H_j\mid E)=\frac{P(E\mid H_j)\,P(H_j)}{\sum_{i=1}^{k}P(E\mid H_i)\,P(H_i)}.$$
:::

__Proof.__ By definition $P(H_j\mid E)=P(H_j\cap E)/P(E)$. The numerator is $P(H_j)\,P(E\mid H_j)$ by the multiplication rule, and the denominator is the sum by {{ref:thm-total}}. $\square$

The names are worth learning. $P(H_j)$ is the __prior__ probability of the case, $P(E\mid H_j)$ the __likelihood__ of the evidence in that case, and $P(H_j\mid E)$ the __posterior__. The theorem says that the posteriors are proportional to prior times likelihood, and the denominator only makes them add to $1$. On a tree: among the paths that end in $E$, the share of weight carried by the paths through $H_j$.

{{item:c-urn}}

The tree turns a hard-sounding question into a short computation, and it guards against the commonest error in this subject: forgetting the prior.

{{item:ex-amc12}}

{{fig:tree}}

The tree of {{ref:fig:tree}} shows why. The test never misses an ill person, but ill people are so rare that the false alarms, a small share of a large group, outnumber them ten to one. The prior $\frac1{500}$ is called the __base rate__, and the error of ignoring it, answering "about $98\%$" because the test is $98\%$ accurate, has a name too: the base-rate fallacy. Counting people instead of probabilities ("of $25{,}000$ people, $50$ are ill, \dots") is the same computation and is often the quickest way to see it.

{{item:c-tree}}

{{item:ex-aime15}}

Total probability can also be read backwards. When one of the conditional probabilities is unknown and the overall probability is given, {{ref:thm-total}} is an equation for it; {{ref:p-aime16}} is solved this way.

### Practice

{{item:p-bmt19}}

{{item:p-amc17}}

{{item:p-ahsme94}}

{{item:p-aime16}}

{{item:p-aime22}}`
    },
    "C2.9.2": {
      body: String.raw`Many questions ask how many of several trials succeed. Two models cover most of them, and the difference between them is whether the trials are independent.

A sequence of __Bernoulli trials__ is a sequence of independent trials, each a success with the same probability $p$ and a failure with probability $q=1-p$: tosses of one coin, rolls of one die watching for a six, draws from an urn with the ball put back each time.

:::theorem thm-binom | Binomial distribution | ; binomial probability; Bernoulli trials; exactly k successes
In $n$ Bernoulli trials with success probability $p$, the number $X$ of successes satisfies
$$P(X=k)=\binom nk p^k q^{n-k}\qquad(k=0,1,\dots,n).$$
:::

__Proof.__ An outcome is a string of $n$ letters S and F. By independence, a string with $k$ letters S has probability $p^kq^{n-k}$, whatever the positions of the S's. There are $\binom nk$ such strings and they are disjoint outcomes, so their probabilities add. $\square$

The probabilities add up to $(p+q)^n=1$ by the binomial theorem; in the language of Chapter C2.8, $(q+px)^n$ is the generating function of $X$. The ratio of consecutive terms is what most problems need.

:::corollary cor-ratio | Consecutive binomial probabilities | ; ratio of binomial probabilities; most likely number of successes; mode
For $0\le k<n$ and $0<p<1$,
$$\frac{P(X=k+1)}{P(X=k)}=\frac{n-k}{k+1}\cdot\frac pq.$$
So $P(X=k+1)>P(X=k)$ exactly when $k<(n+1)p-1$: the probabilities rise and then fall, and the most likely number of successes is $\lfloor(n+1)p\rfloor$ (two values tie when $(n+1)p$ is an integer).
:::

__Proof.__ Divide the two formulas of {{ref:thm-binom}}: $\binom n{k+1}\big/\binom nk=\frac{n-k}{k+1}$, and $p^{k+1}q^{n-k-1}\big/p^kq^{n-k}=\frac pq$. The ratio exceeds $1$ when $(n-k)p>(k+1)q$, that is, $np-kp>kq+q$, that is, $k<np-q=(n+1)p-1$. $\square$

{{item:c-binom}}

{{item:ex-aime09}}

{{item:ex-aime89}}

When the draws are made __without replacement__ the trials are no longer independent: after a red ball is drawn, red is less likely. The count of successes then has a different distribution.

:::theorem thm-hyper | Hypergeometric distribution | ; sampling without replacement; drawing a handful; lottery
An urn holds $N$ balls, $K$ of them red. If $n$ balls are drawn without replacement, the number $X$ of red balls drawn satisfies
$$P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}.$$
:::

__Proof.__ Make the balls distinguishable. Every ordered sequence of $n$ different balls is equally likely, and each $n$-element subset arises from exactly $n!$ sequences, so every subset of size $n$ is equally likely too. A subset with exactly $k$ red balls is a choice of $k$ of the $K$ red balls and $n-k$ of the $N-K$ others. $\square$

The two models are easy to confuse because they agree on average: in both, the expected number of red balls is $n\cdot\frac KN$ (C1.7.3 for the binomial; C2.10 proves it for both at once, with indicators). They differ in how the draws depend on each other, and so in the probabilities themselves.

{{item:c-repl}}

Without replacement the counts are more concentrated near the average: a red draw makes the next red draw less likely, and a blue draw makes it more likely, so extreme counts are rarer. When the urn is large compared with the number of draws, removing a few balls hardly changes the proportions, and the two models nearly agree.

Conditioning on a count works as in Section C2.9.1, with the counts of {{ref:thm-hyper}} in place of a tree.

{{item:ex-aime24}}

### Practice

{{item:p-ahsme74}}

{{item:p-amc15}}

{{item:p-amc10}}

{{item:p-aime15}}`
    },
    "C2.9.3": {
      body: String.raw`When the outcomes of an experiment are equally likely, conditioning keeps them equally likely, and a conditional probability becomes a count.

:::theorem thm-condcount | Conditioning a uniform model | ; conditional probability as a ratio of counts; restricting the sample space
Let the sample space $\Omega$ be finite with all outcomes equally likely, and let $B\subseteq\Omega$ be nonempty. Given $B$, every outcome in $B$ has probability $\frac1{|B|}$, and for every event $A$,
$$P(A\mid B)=\frac{|A\cap B|}{|B|}.$$
:::

__Proof.__ For $\omega\in B$, $P(\{\omega\}\mid B)=\dfrac{P(\{\omega\})}{P(B)}=\dfrac{1/|\Omega|}{|B|/|\Omega|}=\dfrac1{|B|}$. Summing over $\omega\in A\cap B$ gives the formula. $\square$

The theorem is only as good as the choice of $\Omega$. Given that three dice total $6$, the ordered triples $(1,1,4),(1,4,1),\dots$ are equally likely, ten of them; the three unordered patterns $\{1,1,4\},\{1,2,3\},\{2,2,2\}$ are not, since they arise from $3$, $6$ and $1$ orders.

The second tool is symmetry between positions.

:::theorem thm-exch | Exchangeable positions | ; symmetry of positions; random order; the k-th draw is like the first
Put a finite collection of objects, some possibly alike, in a uniformly random order.

(a) For any $k$ positions $i_1,\dots,i_k$, the objects found in those positions, read in that order, have the same distribution as the objects in positions $1,\dots,k$.

(b) For any $k$ of the objects, each of their $k!$ relative orders is equally likely.
:::

__Proof.__ Label the objects $1,\dots,N$ so that they are all different; alike objects are then just labels we ignore, and all $N!$ orders are equally likely. (a) Fix a permutation $\sigma$ of the positions that sends $i_1,\dots,i_k$ to $1,\dots,k$. Moving every object from its position $j$ to position $\sigma(j)$ is a one-to-one map of the set of orders onto itself, and it sends the orders with given objects at $i_1,\dots,i_k$ onto the orders with the same objects at $1,\dots,k$. So the two sets have the same size. (b) For two relative orders of the chosen objects, exchanging the places those objects occupy, so that their order becomes the other one, is a one-to-one map between the orders of the first kind and those of the second. $\square$

Drawing balls one at a time without replacement is putting them in a random order, so the fifth ball drawn is red with the same probability as the first, and the last two balls are distributed like the first two. Note what the theorem does not say: it says the positions are alike, not that all patterns of colors are equally likely.

{{item:c-ace}}

A third tool removes the trials that do not matter.

:::lemma lem-first | The first relevant outcome | ; ignoring irrelevant trials; first occurrence among several outcomes; races
Repeat an experiment independently until an outcome in the event $A$ occurs, where $P(A)>0$. For $B\subseteq A$, the probability that this first outcome in $A$ lies in $B$ is
$$\frac{P(B)}{P(A)}.$$
:::

__Proof.__ The first outcome in $A$ occurs at trial $t$ and lies in $B$ when trials $1,\dots,t-1$ miss $A$ and trial $t$ lands in $B$, with probability $(1-P(A))^{t-1}P(B)$. These events are disjoint for different $t$, and $\sum_{t\ge1}(1-P(A))^{t-1}P(B)=\dfrac{P(B)}{P(A)}$ by the geometric series. $\square$

So the trials outside $A$ can be ignored: what decides the question is a single draw from $A$, with probabilities in proportion. This is the same rule as {{ref:thm-condcount}} for a single trial conditioned on $A$.

{{item:c-first}}

{{item:ex-amc21}}

{{item:ex-hmmt18}}

### Practice

{{item:p-ahsme96}}

{{item:p-socks}}

{{item:p-aime23}}`
    },
    "C2.9.4": {
      body: String.raw`A number chosen at random from an interval, or a point chosen at random in a region, is a continuous choice: each single value has probability $0$, and probability is length, area or volume instead of a count.

:::definition def-uniform | Uniform choice in a region | ; geometric probability; uniform distribution; area ratio
A point is chosen __uniformly at random__ in a region $R$ of positive, finite area if, for every region $A\subseteq R$,
$$P(\text{the point lies in }A)=\frac{\operatorname{area}(A)}{\operatorname{area}(R)}.$$
On an interval or a curve, length takes the place of area; in space, volume.
:::

Two numbers chosen independently and uniformly, $x$ from $[a,b]$ and $y$ from $[c,d]$, give a point $(x,y)$ uniform in the rectangle $[a,b]\times[c,d]$. For intervals $I$ and $J$, independence gives $P(x\in I,\ y\in J)=\frac{|I|}{b-a}\cdot\frac{|J|}{d-c}$, which is the area of the small rectangle $I\times J$ divided by the area of the whole; and every region is filled out by small rectangles (C1.6.4). Three independent numbers give a point uniform in a box. A boundary has area $0$, so "$<$" and "$\le$" give the same answer.

The main lesson of this section is a warning. "At random" means nothing until we say uniform in what. A point uniform on a circle is uniform in its angle. A point uniform in a disk needs more care:

{{item:c-disk}}

The next examples show the area method, and then one question with three different answers.

{{item:c-meet}}

{{item:ex-aime98}}

{{fig:band}}

{{ref:fig:band}} is the picture to draw for any question about two times or two numbers: the condition is a region of the square, and its complement is often the simpler shape.

{{item:ex-bertrand}}

{{item:ex-hmmt15}}

### Practice

{{item:p-amc17a}}

{{item:p-amc26b}}

{{item:p-aime10}}

{{item:p-aime20}}

{{item:p-amc03}}`
    },
    "C2.9.5": {
      body: String.raw`In Section C2.9.1 the evidence was one outcome. Often it is several: a die is chosen and rolled twice, a box is chosen and two balls are drawn. The hidden source (the die, the box) is a partition $H_1,\dots,H_k$ with prior probabilities, and the evidence $O$ is the whole record of what was seen.

:::theorem thm-update | Updating on several observations | ; sequential updating; posterior after repeated draws; predictive probability
Let $H_1,\dots,H_k$ be a partition with every $P(H_i)>0$, and let $O=O_1\cap\cdots\cap O_t$ be observations with $P(O)>0$.

(a) $P(H_j\mid O)$ is proportional to $P(H_j)\,P(O\mid H_j)$. If the observations are independent given each $H_j$, then $P(O\mid H_j)=P(O_1\mid H_j)\cdots P(O_t\mid H_j)$.

(b) Updating one observation at a time, with the posterior after $O_1,\dots,O_s$ used as the prior for $O_{s+1}$, gives the same posterior as updating on $O$ at once.

(c) For any further event $F$, $P(F\mid O)=\sum_jP(H_j\mid O)\,P(F\mid H_j\cap O)$.
:::

__Proof.__ (a) is {{ref:thm-bayes}} with $E=O$, and the product is the definition of independence given $H_j$. (b) After $O_1$ the weights are proportional to $P(H_j)P(O_1\mid H_j)$; updating them with the likelihood $P(O_2\mid H_j\cap O_1)$ of the next observation gives weights proportional to $P(H_j)P(O_1\mid H_j)P(O_2\mid H_j\cap O_1)=P(H_j)P(O_1\cap O_2\mid H_j)$, by the multiplication rule applied given $H_j$. Repeat for each observation. (c) is {{ref:thm-total}} applied to the probability $P(\,\cdot\mid O)$, whose cases $H_j$ have probabilities $P(H_j\mid O)$. $\square$

Three remarks prevent most errors.

- __Given the source, draws with replacement are independent; without the source, they are not.__ A red draw makes the red-rich box more likely, and so makes the next draw more likely to be red. The probability of the next outcome is the average in (c), with the posterior weights, not the prior ones.
- __Without replacement, the draws are dependent even given the source.__ The likelihood is then a product of changing fractions, or a count as in {{ref:thm-hyper}}.
- __An unordered report changes nothing if every order is equally likely under every hypothesis.__ "Two heads in three tosses" has $3$ times the probability of "heads, heads, tails" under each hypothesis, and the factor $3$ cancels. A report that singles out some outcomes ("at least one is a boy born on a Sunday") must be put into the likelihood exactly as it was obtained.

{{item:c-post}}

{{item:ex-report}}

{{item:ex-aime14}}

{{item:ex-pumac12}}

As a final check on any such computation, the posterior probabilities of the hypotheses must add up to $1$.

### Practice

{{item:p-lehigh20}}

{{item:p-chmmc10}}

{{item:p-cmimc16}}

{{item:p-hmmt19}}`
    },
    "C2.9.6": {
      body: String.raw`In Section C2.9.2 the number of trials was fixed and the number of successes random. Now turn it around: repeat Bernoulli trials until a success, or until the $r$th success, and ask how many trials it takes.

:::theorem thm-geom | Geometric distribution | ; waiting for the first success; first success; memoryless
In Bernoulli trials with success probability $p>0$, let $T$ be the number of the trial on which the first success occurs. Then
$$\begin{gathered}P(T=k)=q^{k-1}p\quad(k\ge1),\\ P(T>k)=q^k\quad(k\ge0),\end{gathered}$$
and $T$ is __memoryless__: $P(T>m+n\mid T>m)=P(T>n)$ for all $m,n\ge0$.
:::

__Proof.__ $T>k$ exactly when the first $k$ trials fail, which has probability $q^k$ by independence; $T=k$ exactly when the first $k-1$ trials fail and the $k$th succeeds. For the last claim, $T>m+n$ implies $T>m$, so $P(T>m+n\mid T>m)=q^{m+n}/q^m=q^n$. $\square$

Read the prompt carefully. "The number of rolls" is $T$, which starts at $1$; "the number of failures before the first success", or "the number of rolls preceding the first six", is $T-1$, which starts at $0$ and has $P(T-1=j)=q^jp$. And a question about "more than $k$ trials" is almost always quicker through $P(T>k)=q^k$ than through a sum.

{{item:c-geo}}

:::theorem thm-negbin | Negative binomial distribution | ; waiting for the r-th success; trial of the r-th success; first to n wins
In Bernoulli trials with success probability $p$, let $T_r$ be the number of the trial on which the $r$th success occurs. Then
$$P(T_r=k)=\binom{k-1}{r-1}p^rq^{k-r}\qquad(k\ge r),$$
and $T_r\le k$ exactly when the first $k$ trials contain at least $r$ successes.
:::

__Proof.__ The $r$th success occurs on trial $k$ exactly when trial $k$ is a success and the first $k-1$ trials contain exactly $r-1$ successes. These two events depend on different trials, so they are independent, with probabilities $p$ and $\binom{k-1}{r-1}p^{r-1}q^{k-r}$ by {{ref:thm-binom}}. The second statement is a restatement: the $r$th success has happened by trial $k$ if and only if at least $r$ of the first $k$ trials were successes. $\square$

The last trial is the one that must succeed: that is the whole difference from the binomial count, where every one of the $\binom nr$ positions is allowed. The second statement gives two ways to answer a cumulative question, a sum of terms $P(T_r=k)$ or a binomial tail, and comparing them is a useful check.

{{item:c-negbin}}

A __series__ in which the first team to win $n$ games wins is the race of two negative binomial waits. If team A wins each game with probability $p$, independently, A wins the series in exactly $n+j$ games with probability $\binom{n-1+j}{j}p^nq^j$, for $j=0,\dots,n-1$. Equivalently, imagine that all $2n-1$ games are played even after the series is decided: the extra games cannot change the winner, so A wins the series exactly when A wins at least $n$ of the $2n-1$ games.

{{item:ex-hmmt04}}

{{item:ex-aime09b}}

When two players take turns until someone succeeds, {{ref:lem-first}} applied to whole rounds decides it in one line: ignore the rounds in which nobody succeeds. The expected number of trials, $\frac1p$ for the first success, is a question about expectation and belongs to Chapter C2.10.

### Practice

{{item:p-amc17b}}

{{item:p-bmt23}}

{{item:p-hmmt07}}

{{item:p-amc24}}

{{item:p-amc16b}}

{{item:p-series}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A staged experiment is a tree whose path probabilities are products. The probability of an event is the weighted average of its conditional probabilities over a partition ({{ref:thm-total}}), and the probability of a case given the evidence is prior times likelihood, divided by the total ({{ref:thm-bayes}}); ignoring the prior is the base-rate error. Independent trials give binomial counts ({{ref:thm-binom}}), whose consecutive ratios ({{ref:cor-ratio}}) settle questions of equal probabilities; sampling without replacement gives hypergeometric counts ({{ref:thm-hyper}}), with the same average and different probabilities. A uniform model stays uniform under conditioning ({{ref:thm-condcount}}); positions in a random order are alike ({{ref:thm-exch}}); and irrelevant trials can be ignored ({{ref:lem-first}}). For continuous choices, probability is area in the variables that are uniform ({{ref:def-uniform}}), and "at random" must say which. Several observations update the hypotheses by multiplying likelihoods ({{ref:thm-update}}), and the next outcome is predicted with the posterior weights. Waiting times are geometric ({{ref:thm-geom}}) and negative binomial ({{ref:thm-negbin}}).

### Signals to look for

- "Given that", "if it is known that", a test result, a color seen: Bayes, and draw the tree with the prior on the first branches.
- An unknown conditional probability and a known total: {{ref:thm-total}} as an equation.
- "Exactly $k$ of $n$" with independent trials: binomial; two such probabilities equal: the ratio.
- Drawing several at once, or one at a time without replacement: hypergeometric counts, or positions in a random order.
- "Before" and races: ignore the irrelevant trials.
- Two random times or numbers: the unit square, and the complement of the region.
- Several draws from a hidden source: multiply likelihoods, then predict with the posterior.
- "First to $n$ wins", "the $r$th success": the last trial is a success.

### Where this goes next

Chapter C2.10 adds expectation: indicators and linearity give averages without distributions, and expected waiting times use the states of Chapter C2.6. Volume III returns to conditional samples and Bayesian reasoning (C3.9) and to absorbing Markov chains (C3.10).

### Reference cards

- [[conditional-probability]] Probability given an event, and total probability over cases.
- [[bayes-theorem]] Reversing a conditional probability.
- [[independent-events]] When the probability of both is the product.
- [[binomial-probability]] Exactly $k$ successes in $n$ independent trials.
- [[hypergeometric]] Drawing without replacement.
- [[geometric-probability]] Probability as a ratio of lengths or areas.
- [[geometric-distribution]] The number of trials until the first success.`
  },
  items: {
    "open-cards": {
      kind: "checkpoint",
      q: String.raw`Three cards are in a hat: one is red on both sides, one is blue on both sides, and one is red on one side and blue on the other. A card is drawn at random and laid on the table with a random side up. The side facing up is red. What is the probability that the other side is also red?`,
      answer: "2/3",
      solution: String.raw`The six (card, side up) pairs are equally likely. Three show red: the two sides of the red–red card and the red side of the red–blue card. In two of them the hidden side is red, so the probability is $\frac23$.`
    },
    "c-urn": {
      kind: "checkpoint",
      q: String.raw`Urn I holds $3$ red balls and $1$ blue ball; urn II holds $1$ red and $3$ blue. A fair coin chooses an urn, and a ball is drawn from it. The ball is red. What is the probability that it came from urn I?`,
      answer: "3/4",
      solution: String.raw`The priors are $\frac12,\frac12$ and the likelihoods of red are $\frac34,\frac14$. By {{ref:thm-bayes}} the posterior of urn I is $\dfrac{\frac12\cdot\frac34}{\frac12\cdot\frac34+\frac12\cdot\frac14}=\dfrac34$.`
    },
    "ex-amc12": {
      kind: "example", slug: "2012-amc-10b-18",
      title: "A rare illness and a good test",
      solution: String.raw`__The partition.__ A person is ill (prior $\frac1{500}$) or well (prior $\frac{499}{500}$). The likelihood of a positive test is $1$ if ill and $\frac2{100}$ if well.

__Bayes.__ By {{ref:thm-bayes}},
$$\begin{aligned}p&=\frac{\frac1{500}\cdot1}{\frac1{500}\cdot1+\frac{499}{500}\cdot\frac{2}{100}}\\&=\frac{100}{100+998}=\frac{50}{549}\approx0.0911.\end{aligned}$$
Of the choices, $\frac1{11}\approx0.0909$ is closest ($\frac19\approx0.111$ is the next), so the answer is (C).

__The same count in people.__ Among $25{,}000$ people, $50$ are ill and all test positive; of the $24{,}950$ who are well, $2\%$, that is $499$, test positive. A positive result comes from an ill person $50$ times in $549$.`
    },
    "c-tree": {
      kind: "checkpoint",
      q: String.raw`Machine A makes $60\%$ of a factory's parts, and $2\%$ of its parts are faulty; machine B makes the other $40\%$, and $5\%$ of its parts are faulty. A part chosen at random is faulty. What is the probability that machine B made it?`,
      answer: "5/8",
      solution: String.raw`The faulty paths have weights $0.6\cdot0.02=0.012$ (A) and $0.4\cdot0.05=0.020$ (B). By {{ref:thm-bayes}} the probability is $\frac{0.020}{0.032}=\frac58$. Machine B makes fewer parts but most of the faulty ones.`
    },
    "ex-aime15": {
      kind: "example", slug: "2015-aime-ii-2",
      title: "Who takes Latin",
      solution: String.raw`__Total probability.__ Partition the students by year. The probabilities of taking Latin are $1$, $0.8$, $0.5$ and $0.2$, so by {{ref:thm-total}}
$$\begin{aligned}P(\text{Latin})&=0.4\cdot1+0.3\cdot0.8+0.2\cdot0.5+0.1\cdot0.2\\&=0.4+0.24+0.1+0.02=0.76.\end{aligned}$$

__Bayes.__ The sophomores' share of that is $P(\text{sophomore}\mid\text{Latin})=\frac{0.24}{0.76}=\frac6{19}$, so $m+n=25$.`
    },
    "p-bmt19": {
      kind: "practice", slug: "2019-bmt-discrete-math-2",
      answer: "2/11", prompt: "Enter the probability.",
      solution: String.raw`By {{ref:thm-total}}, $P(\text{tails})=\frac9{10}\cdot\frac12+\frac1{10}\cdot1=\frac{11}{20}$. By {{ref:thm-bayes}}, the two-tailed coin has posterior $\dfrac{1/10}{11/20}=\dfrac2{11}$.`
    },
    "p-amc17": {
      kind: "practice", slug: "2017-amc-10b-11",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The students who say they dislike dancing are $0.6\cdot0.2=0.12$ of the school (they like it) plus $0.4\cdot0.9=0.36$ (they do not), $0.48$ in all. The fraction who actually like it is $\frac{0.12}{0.48}=25\%$, (D).`
    },
    "p-ahsme94": {
      kind: "practice", slug: "1994-ahsme-27",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The popping paths have weights $\frac23\cdot\frac12=\frac13$ (white) and $\frac13\cdot\frac23=\frac29$ (yellow). The kernel was white with probability $\dfrac{1/3}{1/3+2/9}=\dfrac35$, (D).`
    },
    "p-aime16": {
      kind: "practice", slug: "2016-aime-ii-2",
      answer: "107", prompt: "Enter $a+b$.",
      solution: String.raw`Let $q$ be the probability of rain on Sunday if it does not rain on Saturday; then it is $2q$ if it does. By {{ref:thm-total}}, $0.3=0.4\cdot2q+0.6\cdot q=1.4q$, so $q=\frac3{14}$. It stays dry both days with probability $0.6\cdot\bigl(1-\frac3{14}\bigr)=\frac35\cdot\frac{11}{14}=\frac{33}{70}$, so it rains at least one day with probability $\frac{37}{70}$, and $a+b=107$.`
    },
    "p-aime22": {
      kind: "practice", slug: "2022-aime-ii-2",
      answer: "125", prompt: "Enter $p+q$.",
      solution: String.raw`Partition by Carl's semifinal opponent: each of the other three players is equally likely.

__Azar ($\frac13$).__ Carl must beat Azar ($\frac13$) and then Jon or Sergey ($\frac34$): $\frac14$.

__Jon or Sergey ($\frac23$).__ Carl wins his semifinal with probability $\frac34$. In the other semifinal Azar wins with probability $\frac34$, and then Carl beats him with probability $\frac13$; or Azar loses ($\frac14$) and Carl beats the winner with probability $\frac34$. So Carl wins the final with probability $\frac34\cdot\frac13+\frac14\cdot\frac34=\frac7{16}$, and this case gives $\frac34\cdot\frac7{16}=\frac{21}{64}$.

By {{ref:thm-total}}, $P=\frac13\cdot\frac14+\frac23\cdot\frac{21}{64}=\frac1{12}+\frac7{32}=\frac{29}{96}$, so $p+q=125$.`
    },
    "c-binom": {
      kind: "checkpoint",
      q: String.raw`A coin lands heads with probability $\frac13$. It is tossed five times. What is the probability of exactly two heads?`,
      answer: "80/243",
      solution: String.raw`By {{ref:thm-binom}}, $\binom52\bigl(\frac13\bigr)^2\bigl(\frac23\bigr)^3=10\cdot\frac19\cdot\frac8{27}=\frac{80}{243}$.`
    },
    "ex-aime09": {
      kind: "example", slug: "2009-aime-i-3",
      title: "Two probabilities in a given ratio",
      solution: String.raw`__Write both with {{ref:thm-binom}}.__ The condition is
$$\binom83p^3q^5=\frac1{25}\binom85p^5q^3.$$
Since $\binom83=\binom85$ and $p,q>0$, divide by $\binom83p^3q^3$: $q^2=\frac{p^2}{25}$, so $\frac pq=5$ (both are positive).

__Solve.__ $p=5(1-p)$ gives $p=\frac56$, and $m+n=11$.`
    },
    "ex-aime89": {
      kind: "example", slug: "1989-aime-5",
      title: "Using the ratio of consecutive terms",
      solution: String.raw`__The ratio.__ Since $P(X=1)\ne0$, $0<p<1$. By {{ref:cor-ratio}} with $n=5$ and $k=1$,
$$1=\frac{P(X=2)}{P(X=1)}=\frac42\cdot\frac pq,$$
so $q=2p$ and $p=\frac13$.

__The answer.__ $P(X=3)=\binom53\bigl(\frac13\bigr)^3\bigl(\frac23\bigr)^2=10\cdot\frac1{27}\cdot\frac49=\frac{40}{243}$, and $i+j=283$.`
    },
    "c-repl": {
      kind: "checkpoint",
      q: String.raw`An urn holds $4$ red and $6$ blue balls. Three balls are drawn without replacement. What is the probability that exactly two of them are red?`,
      answer: "3/10",
      solution: String.raw`By {{ref:thm-hyper}}, $\dfrac{\binom42\binom61}{\binom{10}3}=\dfrac{36}{120}=\dfrac3{10}$. With replacement it would be $\binom32(0.4)^2(0.6)=0.288$: a little less, as the next paragraph explains.`
    },
    "ex-aime24": {
      kind: "example", slug: "2024-aime-i-4",
      title: "A prize, given a smaller prize",
      solution: String.raw`__The count of Jen's numbers drawn.__ The draw is a random $4$-element subset of $S$, all $\binom{10}4=210$ equally likely, and the number of Jen's numbers in it is hypergeometric with $N=10$, $K=4$, $n=4$. By {{ref:thm-hyper}}, the draws containing exactly $k$ of her numbers number $\binom4k\binom6{4-k}$:
$$\begin{gathered}k=2:\ 6\cdot15=90,\qquad k=3:\ 4\cdot6=24,\\ k=4:\ 1.\end{gathered}$$

__Condition.__ The grand prize is contained in the event of a prize, so $P(\text{grand}\mid\text{prize})=\frac{P(\text{grand})}{P(\text{prize})}=\frac1{90+24+1}=\frac1{115}$, and $m+n=116$.`
    },
    "p-ahsme74": {
      kind: "practice", slug: "1974-ahsme-24",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`A roll of at least $5$ has probability $\frac13$. By {{ref:thm-binom}} the probability of $5$ or $6$ such rolls in $6$ is $\binom65\bigl(\frac13\bigr)^5\frac23+\bigl(\frac13\bigr)^6=\frac{12}{729}+\frac1{729}=\frac{13}{729}$, (A).`
    },
    "p-amc15": {
      kind: "practice", slug: "2015-amc-12b-17",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:cor-ratio}} with $k=2$, $1=\frac{P(X=3)}{P(X=2)}=\frac{n-2}{3}\cdot\frac{1/4}{3/4}=\frac{n-2}9$, so $n=11$, (D).`
    },
    "p-amc10": {
      kind: "practice", slug: "2010-amc-12a-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-binom}}, $\binom42p^2q^2=\frac16$, so $(pq)^2=\frac1{36}$ and $p(1-p)=\frac16$. Then $p^2-p+\frac16=0$ gives $p=\frac{3\pm\sqrt3}6$, and $p<\frac12$ picks $\frac{3-\sqrt3}6$, (D).`
    },
    "p-aime15": {
      kind: "practice", slug: "2015-aime-i-2",
      answer: "139", prompt: "Enter $m+n$.",
      solution: String.raw`The $\binom93=84$ sets of sleepers are equally likely. Exactly two from one country means a pair from that country and the third sleeper from elsewhere: Mexico $\binom22\cdot7=7$, Canada $\binom32\cdot6=18$, the United States $\binom42\cdot5=30$. So the probability is $\frac{55}{84}$, and $m+n=139$.`
    },
    "c-ace": {
      kind: "checkpoint",
      q: String.raw`A standard deck of $52$ cards is shuffled. What is the probability that the fifth card is an ace?`,
      answer: "1/13",
      solution: String.raw`By part (a) of {{ref:thm-exch}} the fifth card is distributed like the first, which is an ace with probability $\frac4{52}=\frac1{13}$. The first four cards do not need to be considered.`
    },
    "c-first": {
      kind: "checkpoint",
      q: String.raw`A die is rolled until a $1$, a $2$ or a $6$ appears. What is the probability that the roll that ends it is a $1$ or a $2$?`,
      answer: "2/3",
      solution: String.raw`By {{ref:lem-first}} with $A=\{1,2,6\}$ and $B=\{1,2\}$, the probability is $\dfrac{2/6}{3/6}=\dfrac23$.`
    },
    "ex-amc21": {
      kind: "example", slug: "2021-spring-amc-10b-18",
      title: "Only the new numbers matter",
      solution: String.raw`__Ignore the repeats.__ A roll that repeats an even number already seen changes nothing. So watch only the rolls that are odd or show an even number not yet seen.

__Stage by stage.__ Suppose $j$ of the evens have been seen ($j=0,1,2$). The rolls from now on are independent of the earlier ones, so by {{ref:lem-first}} the next roll that is odd or a new even is a new even with probability
$$\frac{(3-j)/6}{(3-j)/6+3/6}=\frac{3-j}{6-j}.$$
All three evens appear before the first odd exactly when this happens at $j=0,1,2$, so the probability is $\frac36\cdot\frac25\cdot\frac14=\frac1{20}$, (C).`
    },
    "ex-hmmt18": {
      kind: "example", slug: "2018-hmmt-november-general-2",
      title: "Placing one player at a time",
      solution: String.raw`__The places.__ Think of the split as putting the $27$ players into $27$ places, nine per team, in a uniformly random way. Place Mihir first. The ordered pairs of places for Zack and Andrew are then equally likely among the $26\cdot25$ pairs of different free places.

__Condition.__ Both conditions say that neither Zack nor Andrew is on Mihir's team. By {{ref:thm-condcount}}, given this, the pairs of places on the other two teams are equally likely: $18\cdot17$ of them. Zack and Andrew are together when Andrew takes one of the $8$ other places on Zack's team: $18\cdot8$ pairs. The probability is $\frac{18\cdot8}{18\cdot17}=\frac8{17}$.`
    },
    "p-ahsme96": {
      kind: "practice", slug: "1996-ahsme-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The outcomes in the condition are the triples $(a,b,a+b)$ with $a,b\ge1$ and $a+b\le6$, all equally likely: $\binom62=15$ of them. A $2$ appears when $a=2$ ($4$ triples), or $b=2$ with $a\ne2$ ($3$ more), or $a+b=2$ ($1$ more): $8$. The probability is $\frac8{15}$, (D).`
    },
    "p-aime23": {
      kind: "practice", slug: "2023-aime-i-1",
      answer: "191", prompt: "Enter $m+n$.",
      solution: String.raw`The sets of five places taken by the men are equally likely, $\binom{14}5=2002$ of them. The $14$ places form $7$ diametrically opposite pairs, and every man is opposite a woman exactly when no pair holds two men ({{ref:fig:opposite}}): choose $5$ of the $7$ pairs and one place in each, $\binom75\cdot2^5=672$ ways. The probability is $\frac{672}{2002}=\frac{48}{143}$, and $m+n=191$.

{{fig:opposite}}`
    },
    "p-socks": {
      kind: "practice", slug: "2026-amc-10a-12",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Imagine all $200$ socks removed in a random order. Exactly $2$ are left when the color of the $198$th sock is used up there, that is, when the last two socks have one color and the $198$th has the other. By part (a) of {{ref:thm-exch}}, the last three socks are distributed like the first three, so the probability is
$$2\cdot\frac{100}{200}\cdot\frac{99}{199}\cdot\frac{100}{198}=\frac{50}{199},$$
(D).`
    },
    "c-disk": {
      kind: "checkpoint",
      q: String.raw`A point is chosen uniformly at random in a disk of radius $1$. Is its distance $r$ from the center uniform on $[0,1]$?`,
      choices: [String.raw`Yes: every distance from $0$ to $1$ is equally likely, so $P\bigl(r\le\frac12\bigr)=\frac12$.`, String.raw`No: $P\bigl(r\le\frac12\bigr)=\frac14$, because the disk of radius $\frac12$ has a quarter of the area.`, String.raw`No: the points crowd toward the center, so $P\bigl(r\le\frac12\bigr)>\frac12$.`, String.raw`Yes, because the disk looks the same in every direction.`],
      answer: "B",
      solution: String.raw`By {{ref:def-uniform}}, $P\bigl(r\le\frac12\bigr)$ is the area of the disk of radius $\frac12$ over the area of the whole: $\frac{\pi/4}{\pi}=\frac14$. In general $P(r\le t)=t^2$, not $t$, so $r$ is more likely to be large: more area lies far out, in a ring of the same width but a longer circumference. The tempting answer $\frac12$ treats "uniform in the disk" as "uniform in the distance"; choosing $r$ uniformly is a different model, and it does crowd the points toward the center. The symmetry of the disk makes the angle uniform, not the distance.`
    },
    "c-meet": {
      kind: "checkpoint",
      q: String.raw`Two friends each arrive at a café at a random time between noon and $1$ p.m., independently and uniformly, and each waits $15$ minutes for the other. What is the probability that they meet?`,
      answer: "7/16",
      solution: String.raw`In hours they meet when $|x-y|\le\frac14$. The complement is two corner triangles of the unit square with legs $\frac34$, of total area $\frac9{16}$, so the probability is $\frac7{16}$.`
    },
    "ex-aime98": {
      kind: "example", slug: "1998-aime-9",
      title: "The coffee break",
      solution: String.raw`__The square.__ Measure the arrival times $x,y$ in minutes after $9$; the point $(x,y)$ is uniform in the square $[0,60]^2$. One arrives while the other is there exactly when $|x-y|\le m$, the band of {{ref:fig:band}}.

__The complement.__ Outside the band are two right triangles with legs $60-m$, of total area $(60-m)^2$. So
$$\begin{gathered}1-\frac{(60-m)^2}{3{,}600}=\frac25,\qquad(60-m)^2=2{,}160,\\ 60-m=12\sqrt{15},\end{gathered}$$
taking the positive root as $m<60$. So $m=60-12\sqrt{15}$ and $a+b+c=60+12+15=87$.`
    },
    "ex-bertrand": {
      kind: "example",
      title: "Three random chords",
      problem: String.raw`A chord of a circle of radius $1$ is chosen at random. What is the probability that it is longer than $\sqrt3$, the side of an inscribed equilateral triangle? Answer for three ways of choosing the chord: (a) its two endpoints are independent uniform points of the circle; (b) a radius is chosen, then a point uniform along it, and the chord is the one with that point as its midpoint; (c) its midpoint is a uniform point of the disk.`,
      solution: String.raw`__The condition.__ A chord at distance $d$ from the center has length $2\sqrt{1-d^2}$, which exceeds $\sqrt3$ exactly when $d<\frac12$. In terms of the central angle $\theta$ it cuts off, its length is $2\sin\frac\theta2$, which exceeds $\sqrt3$ exactly when $\theta>120^\circ$ (taking $\theta\le180^\circ$).

{{ref:fig:chords}} shows the long chords in each model.

{{fig:chords}}

__(a)__ By rotating, fix the first endpoint. The second is uniform on the circle, and the chord is long when the second endpoint lies on the third of the circle opposite the first: probability $\frac13$.

__(b)__ The distance $d$ is uniform on $[0,1]$, so $P(d<\frac12)=\frac12$.

__(c)__ The midpoint must lie in the disk of radius $\frac12$, which has $\frac14$ of the area: probability $\frac14$.

__The lesson.__ None of the three is wrong; the question was incomplete. "At random" names a model only when it says what is uniform, and the three models put different weights on the same chords. A contest problem that says "two points chosen independently and uniformly on the circle" means model (a).`
    },
    "ex-hmmt15": {
      kind: "example", slug: "2015-hmmt-november-general-2",
      title: "An obtuse triangle in the unit square",
      solution: String.raw`__The region.__ The point $(a,b)$ is uniform in the unit square. Since $a,b\le1$, the side $1$ is a longest side (ties have probability $0$). The three lengths form a triangle when $a+b>1$, and by the law of cosines the angle opposite the side $1$ is obtuse when $a^2+b^2<1$.

__The area.__ The region is the quarter disk $a^2+b^2<1$ without the triangle under the line $a+b=1$ ({{ref:fig:obtuse}}): area $\frac\pi4-\frac12$.

{{fig:obtuse}}

The probability is $\frac{\pi-2}4\approx0.285$.

The same question, with $x,y$ in place of $a,b$, is 2018 AMC 10B Problem 22, where the answer is the choice $0.29$.`
    },
    "p-amc17a": {
      kind: "practice", slug: "2017-amc-10a-15",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The point (Chloé, Laurent) is uniform in a $2017\times4034$ rectangle, of area $2\cdot2017^2$. Laurent's number is at most Chloé's in the triangle under the diagonal from $(0,0)$ to $(2017,2017)$, of area $\frac{2017^2}2$, which is a quarter of the rectangle ({{ref:fig:laurent}}). So the probability is $\frac34$, (C).

{{fig:laurent}}`
    },
    "p-aime10": {
      kind: "practice", slug: "2010-aime-ii-2",
      answer: "281", prompt: "Enter $m+n$.",
      solution: String.raw`$d(P)\ge t$ exactly when $P$ lies in the square of side $1-2t$ with the same center ({{ref:fig:inner-squares}}).

{{fig:inner-squares}}

So $P\bigl(\frac15\le d(P)\le\frac13\bigr)=\bigl(\frac35\bigr)^2-\bigl(\frac13\bigr)^2=\frac{56}{225}$, and $m+n=281$.`
    },
    "p-aime20": {
      kind: "practice", slug: "2020-aime-ii-2",
      answer: "171", prompt: "Enter $m+n$.",
      solution: String.raw`The line of slope $\frac12$ through $\bigl(\frac58,\frac38\bigr)$ is $y=\frac x2+\frac1{16}$. The slope from that point to $P$ is at least $\frac12$ when $P$ is on or above this line to the right of $x=\frac58$, or on or below it to the left ({{ref:fig:slope}}).

{{fig:slope}}

Both regions are trapezoids, with area width times average height. On the right the height above the line is $\frac{15}{16}-\frac x2$, from $\frac{10}{16}$ at $x=\frac58$ to $\frac7{16}$ at $x=1$; on the left the height below it is $\frac x2+\frac1{16}$, from $\frac1{16}$ at $x=0$ to $\frac6{16}$ at $x=\frac58$. So the areas are
$$\begin{gathered}\frac38\cdot\frac{17}{32}=\frac{51}{256},\\ \frac58\cdot\frac{7}{32}=\frac{35}{256}.\end{gathered}$$
The probability is $\frac{86}{256}=\frac{43}{128}$, and $m+n=171$.`
    },
    "p-amc03": {
      kind: "practice", slug: "2003-amc-12b-25",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A chord is shorter than the radius exactly when its central angle is less than $60^\circ$. Fix the first point at angle $0$; the angles $u,v\in(-180^\circ,180^\circ]$ of the other two are independent and uniform. All three distances are short when $|u|<60^\circ$, $|v|<60^\circ$ and $|u-v|<60^\circ$: a $120^\circ\times120^\circ$ square without two corner triangles with legs $60^\circ$ ({{ref:fig:three-points}}), of area $14{,}400-3{,}600=10{,}800$ out of $360^2=129{,}600$. The probability is $\frac1{12}$, (D).

{{fig:three-points}}`
    },
    "p-amc26b": {
      kind: "practice", slug: "2026-amc-10b-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Fix $P$; the central angle $\theta\in[0^\circ,180^\circ]$ of the shorter arc $PQ$ is uniform. The point of $\overline{PQ}$ nearest the origin is its midpoint, at distance $2\cos\frac\theta2$. This is at least $1$ exactly when $\theta\le120^\circ$ ({{ref:fig:far-chord}}), with probability $\frac{120}{180}=\frac23$, (E).

{{fig:far-chord}}`
    },
    "c-post": {
      kind: "checkpoint",
      q: String.raw`Box A holds $2$ red balls and $1$ blue ball; box B holds $1$ red and $2$ blue. A box is chosen at random and two balls are drawn from it, the first being put back before the second is drawn. Both are red. What is the probability that the box is A?`,
      answer: "4/5",
      solution: String.raw`The likelihoods are $\bigl(\frac23\bigr)^2=\frac49$ and $\bigl(\frac13\bigr)^2=\frac19$, and the priors are equal, so by {{ref:thm-update}} the posterior of A is $\dfrac{4/9}{4/9+1/9}=\dfrac45$. Without replacement, box B could not produce two reds, and the posterior of A would be $1$.`
    },
    "ex-report": {
      kind: "example",
      title: "An ordered report and an unordered one",
      problem: String.raw`One coin is fair; the other lands heads with probability $\frac34$. One of them is chosen at random and tossed three times. (a) The tosses are heads, heads, tails, in that order. What is the probability that the biased coin was chosen? (b) We are told only that exactly two of the three tosses were heads. Answer the same question. (c) In case (b), what is the probability that a fourth toss is heads?`,
      solution: String.raw`__(a)__ Given each coin the tosses are independent, so by part (a) of {{ref:thm-update}} the likelihoods are $\bigl(\frac12\bigr)^3=\frac8{64}$ (fair) and $\bigl(\frac34\bigr)^2\frac14=\frac9{64}$ (biased). With equal priors the posteriors are $\frac8{17}$ and $\frac9{17}$; they add up to $1$.

__(b)__ Under each coin, "exactly two heads" has $3$ times the probability of "heads, heads, tails", one for each position of the tail. The factor $3$ cancels, and the posteriors are again $\frac8{17}$ and $\frac9{17}$.

__(c)__ By part (c) of {{ref:thm-update}}, $P(\text{heads})=\frac8{17}\cdot\frac12+\frac9{17}\cdot\frac34=\frac{16}{68}+\frac{27}{68}=\frac{43}{68}$. Before any toss it was $\frac12\cdot\frac12+\frac12\cdot\frac34=\frac58$. Since $\frac58=\frac{85}{136}$ and $\frac{43}{68}=\frac{86}{136}$, two heads in three tosses moved the weights only slightly toward the biased coin.`
    },
    "ex-aime14": {
      kind: "example", slug: "2014-aime-ii-6",
      title: "Two sixes, then a third",
      solution: String.raw`__Update.__ The priors are $\frac12$ each. Given the die, the rolls are independent, so two sixes have likelihood $\frac1{36}$ for the fair die and $\bigl(\frac23\bigr)^2=\frac{16}{36}$ for the biased one. By part (a) of {{ref:thm-update}} the posteriors are $\frac1{17}$ and $\frac{16}{17}$.

__Predict.__ By part (c) of {{ref:thm-update}},
$$\begin{aligned}P(\text{third six})&=\frac1{17}\cdot\frac16+\frac{16}{17}\cdot\frac23\\&=\frac{1}{102}+\frac{64}{102}=\frac{65}{102},\end{aligned}$$
so $p+q=167$.

The rolls are not independent once the die is unknown: any one roll is a six with probability $\frac12\cdot\frac16+\frac12\cdot\frac23=\frac5{12}$, but after two sixes the third is a six with probability $\frac{65}{102}\approx0.64$.`
    },
    "ex-pumac12": {
      kind: "example", slug: "2012-pumac-division-a-combinatorics-3",
      title: "Which dice were rolled",
      solution: String.raw`__The hypotheses.__ Call the dice A (faces $1$ to $6$) and B (faces $3$ to $8$). The ordered choice of dice is AA, AB, BA or BB, each with prior $\frac14$.

__The likelihoods of a sum of $9$.__ With AA, the pairs are $(3,6),(4,5),(5,4),(6,3)$: $\frac4{36}$. With BB, the same four pairs (now from $3$ to $8$): $\frac4{36}$. With AB, every first roll $a$ from $1$ to $6$ leaves $9-a$ between $3$ and $8$: $\frac6{36}$; the same for BA.

__Posterior.__ The same die was rolled twice with probability $\frac{4+4}{4+4+6+6}=\frac25$, so $m+n=7$. (2026 Lehigh Problem 12 asks the same question.)`
    },
    "p-chmmc10": {
      kind: "practice", slug: "2010-chmmc-fall-individual-11",
      answer: "3/26", prompt: "Enter the probability.",
      solution: String.raw`The hypotheses are the six possible weighted faces, each with prior $\frac16$. A given order of the results $1,2,3,4,5$ has likelihood $\bigl(\frac1{10}\bigr)^5$ if the weighted face is $6$, and $\frac12\bigl(\frac1{10}\bigr)^4=5\bigl(\frac1{10}\bigr)^5$ if it is one of $1,\dots,5$. The number of orders is the same under every hypothesis and cancels. So the posterior weights are $1:5:5:5:5:5$, and $P(6\text{ is weighted})=\frac1{26}$. By part (c) of {{ref:thm-update}}, the next roll is a $6$ with probability $\frac1{26}\cdot\frac12+\frac{25}{26}\cdot\frac1{10}=\frac1{52}+\frac5{52}=\frac3{26}$.`
    },
    "p-hmmt19": {
      kind: "practice", slug: "2019-hmmt-february-combinatorics-2",
      answer: "1/58", prompt: "Enter the probability.",
      solution: String.raw`Given what you saw on the first two dice, Steven's statement says that at least two of the last three dice show $20$. All three do with probability $\bigl(\frac1{20}\bigr)^3$, exactly two with probability $3\bigl(\frac1{20}\bigr)^2\frac{19}{20}$. The conditional probability is $\dfrac{1}{1+3\cdot19}=\dfrac1{58}$.`
    },
    "p-lehigh20": {
      kind: "practice", slug: "2020-lehigh-math-contest-20",
      answer: "13/27", prompt: "Enter the fraction.",
      solution: String.raw`Each child is one of $14$ equally likely types (sex and day). Of the $196$ ordered pairs of types, those with at least one boy born on Sunday number $196-13^2=27$. Those with two boys and at least one born on Sunday number $7^2-6^2=13$. The fraction is $\frac{13}{27}$. (With "at least one boy" alone it would be $\frac13$: the extra detail singles out some families and changes the answer.)`
    },
    "p-cmimc16": {
      kind: "practice", slug: "2016-cmimc-combinatorics-3",
      answer: "39", prompt: "Enter $m+n$.",
      solution: String.raw`Let $k$ be the number of orange markers Zachary puts in; $k=0,1,2,3$ with priors $\frac18,\frac38,\frac38,\frac18$. The hat then has $k+1$ orange markers out of $4$, so drawing orange has likelihood $\frac{k+1}4$. The posterior weights are proportional to $1\cdot1,\ 3\cdot2,\ 3\cdot3,\ 1\cdot4$, that is $1,6,9,4$. There is a second orange marker when $k\ge1$: probability $\frac{19}{20}$, and $m+n=39$.`
    },
    "c-geo": {
      kind: "checkpoint",
      q: String.raw`A die is rolled until a six appears. What is the probability that more than three rolls are needed?`,
      answer: "125/216",
      solution: String.raw`By {{ref:thm-geom}}, $P(T>3)=\bigl(\frac56\bigr)^3=\frac{125}{216}$: the first three rolls all miss.`
    },
    "c-negbin": {
      kind: "checkpoint",
      q: String.raw`A fair coin is tossed until the third head appears. What is the probability that exactly seven tosses are needed?`,
      answer: "15/128",
      solution: String.raw`By {{ref:thm-negbin}} with $r=3$ and $k=7$: the seventh toss is a head and the first six contain exactly two, $\binom62\bigl(\frac12\bigr)^7=\frac{15}{128}$.`
    },
    "ex-hmmt04": {
      kind: "example", slug: "2004-hmmt-february-combinatorics-5",
      title: "A series that goes to seven games",
      solution: String.raw`__Two ways to need seven games.__ Either team can win the series in exactly seven games, and these are disjoint. By {{ref:thm-negbin}} with $r=5$ and $k=7$, the Mathletes win their fifth game in game $7$ with probability
$$\binom64\Bigl(\frac23\Bigr)^5\Bigl(\frac13\Bigr)^2=\frac{15\cdot32}{2{,}187}=\frac{480}{2{,}187},$$
and their opponents with probability $\binom64\bigl(\frac13\bigr)^5\bigl(\frac23\bigr)^2=\frac{60}{2{,}187}$.

__Add.__ $\frac{540}{2{,}187}=\frac{20}{81}$.`
    },
    "ex-aime09b": {
      kind: "example", slug: "2009-aime-ii-8",
      title: "Two waits within one of each other",
      solution: String.raw`__The two waits.__ Dave's number of rolls $D$ and Linda's $L$ are independent, geometric with $p=\frac16$, $q=\frac56$.

__Equal.__ $P(D=L)=\sum_{k\ge1}\bigl(q^{k-1}p\bigr)^2=\dfrac{p^2}{1-q^2}=\dfrac{1/36}{11/36}=\dfrac1{11}$.

__One apart.__ $P(D=L+1)=\sum_{k\ge1}q^{k-1}p\cdot q^kp=\dfrac{qp^2}{1-q^2}=\dfrac56\cdot\dfrac1{11}=\dfrac5{66}$, and $P(L=D+1)$ is the same.

__Total.__ $\frac1{11}+\frac{10}{66}=\frac{16}{66}=\frac8{33}$, so $m+n=41$.`
    },
    "p-amc16b": {
      kind: "practice", slug: "2016-amc-12b-19",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each player needs exactly $k$ flips with probability $2^{-k}$, independently. All three need $k$ with probability $8^{-k}$, and $\sum_{k\ge1}8^{-k}=\frac{1/8}{1-1/8}=\frac17$, (B).`
    },
    "p-amc17b": {
      kind: "practice", slug: "2017-amc-10a-18",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Take a round to be Amelia's toss and then Blaine's. Amelia wins in the round with probability $\frac13$, Blaine with probability $\frac23\cdot\frac25=\frac4{15}$, and nobody with probability $\frac25$. By {{ref:lem-first}} over rounds, Amelia wins with probability $\dfrac{1/3}{1/3+4/15}=\dfrac59$, so $q-p=4$, (D).`
    },
    "p-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-combinatorics-3",
      answer: "12/37", prompt: "Enter the probability.",
      solution: String.raw`In a round of three draws, Jack draws the first spade with probability $\frac14$, Jill with $\frac34\cdot\frac14=\frac3{16}$, John with $\bigl(\frac34\bigr)^2\frac14=\frac9{64}$; nobody with $\frac{27}{64}$. By {{ref:lem-first}} over rounds, Jill draws it with probability $\dfrac{3/16}{1-27/64}=\dfrac{12/64}{37/64}=\dfrac{12}{37}$.`
    },
    "p-bmt23": {
      kind: "practice", slug: "2023-bmt-discrete-math-5",
      answer: "6/11", prompt: "Enter the probability.",
      solution: String.raw`$P(N=n)=\bigl(\frac56\bigr)^{n-1}\frac16$, and given $N=n$ the next $n$ rolls miss $6$ with probability $\bigl(\frac56\bigr)^n$. By {{ref:thm-total}},
$$\begin{aligned}P(\text{no }6)&=\sum_{n\ge1}\frac16\Bigl(\frac56\Bigr)^{n-1}\Bigl(\frac56\Bigr)^n\\&=\frac5{36}\sum_{n\ge1}\Bigl(\frac{25}{36}\Bigr)^{n-1}=\frac{5/36}{11/36}=\frac5{11},\end{aligned}$$
so the answer is $\frac6{11}$.`
    },
    "p-amc24": {
      kind: "practice", slug: "2024-amc-10a-17",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Team A wins games $1$ and $2$ with probability $\frac23p$, games $1$ and $3$ only with probability $\frac23(1-p)p$, and games $2$ and $3$ only with probability $\frac13p^2$. So $\frac43p-\frac13p^2=\frac12$, that is $2p^2-8p+3=0$, and $p=\frac{8-\sqrt{40}}4=\frac12\bigl(4-\sqrt{10}\bigr)$ (the other root exceeds $1$). Then $m+n=14$, (E).`
    },
    "p-series": {
      kind: "practice",
      problem: String.raw`Team A wins each game against team B with probability $\frac23$, independently. They play a best-of-seven series: the first team to win four games wins. Find the probability that A wins the series, once as a sum over the length of the series and once as a binomial tail.`,
      answer: "1808/2187", prompt: "Enter the probability.",
      solution: String.raw`__By length.__ A wins in $4+j$ games with probability $\binom{3+j}{3}\bigl(\frac23\bigr)^4\bigl(\frac13\bigr)^j$, $j=0,1,2,3$:
$$\frac{16}{81}\Bigl(1+\frac43+\frac{10}9+\frac{20}{27}\Bigr)=\frac{16}{81}\cdot\frac{113}{27}=\frac{1{,}808}{2{,}187}.$$

__As a tail.__ A wins the series exactly when A would win at least $4$ of all $7$ games: $\dfrac{\binom74 2^4+\binom75 2^5+\binom76 2^6+2^7}{3^7}=\dfrac{560+672+448+128}{2{,}187}=\dfrac{1{,}808}{2{,}187}$. The two agree, as {{ref:thm-negbin}} says they must.`
    },
    "r-amc19b": {
      kind: "practice", slug: "2019-amc-10b-21",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Until Debra stops, her flips alternate. A start with H gives the second head on the third flip, before any second tail; the start THH ends with only one tail. So the sequence starts T, H, T, then alternates and ends with two heads: THTHH, THTHTHH, and so on, with probabilities $2^{-5},2^{-7},\dots$. The sum is $\dfrac{1/32}{1-1/4}=\dfrac1{24}$, (B).`
    },
    "r-aime14": {
      kind: "practice", slug: "2014-aime-i-2",
      answer: "144", prompt: "Enter $N$.",
      solution: String.raw`The draws are independent, so $\frac4{10}\cdot\frac{16}{16+N}+\frac6{10}\cdot\frac{N}{16+N}=\frac{58}{100}$. Clearing denominators, $640+60N=58(16+N)=928+58N$, so $2N=288$ and $N=144$.`
    },
    "r-amc26": {
      kind: "practice", slug: "2026-amc-10a-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the draw have $r$ red, $b$ black and $w$ white balls, $r+b+w=7$, so the score is $\min(r,3)+\min(b,2)+\min(w,2)$.

__The lowest score is $4$.__ If $r\ge3$, the score is at least $3+1$, since $b+w\ge1$; it is $4$ only when $r=6$ and $b+w=1$. If $r\le2$, then $b+w\ge5$ with $b,w\le4$, so both are positive and one is at least $2$: the score is at least $r+3$. For $r=1$ or $2$ that is at least $4$, and in fact $r=1$ gives $b+w=6$, score $5$, and $r=2$ gives score $5$ as well; for $r=0$, $b+w=7$ forces $\{b,w\}=\{3,4\}$ and the score $4$.

__Count.__ The draws with score $4$ are $6$ red and $1$ of the $8$ others ($8$ draws), or $0$ red, $4$ black and $3$ white ($4$ draws), or $3$ black and $4$ white ($4$ draws): $16$ of the $\binom{14}7=3432$ equally likely draws. The probability is $\frac{16}{3432}=\frac2{429}$, (D).`
    },
    "r-hmmt16": {
      kind: "practice", slug: "2016-hmmt-november-general-6",
      answer: "10/33", prompt: "Enter the probability.",
      solution: String.raw`Let the middle number be $m$. The arrangement is decided by $m$, the set of five numbers on its left, and the orders on each side; for every choice of $m$ and the left set, the number of orders is the same, so the pairs ($m$, left set) are equally likely. Exactly one of the $m-1$ smaller numbers is on the left in $(m-1)\binom{11-m}4$ of them. Summing over $m=2,\dots,7$:
$$126+140+105+60+25+6=462.$$
Exactly one smaller number on each side means exactly two smaller numbers, $m=3$: $140$ choices. The probability is $\frac{140}{462}=\frac{10}{33}$.`
    },
    "r-amc19": {
      kind: "practice", slug: "2019-amc-10a-22",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Each number is $0$ with probability $\frac14$, $1$ with probability $\frac14$, and uniform on $[0,1]$ with probability $\frac12$, independently. By {{ref:thm-total}} over the three kinds of pairs:

- both from the coin ($\frac14$): $|x-y|>\frac12$ only for $\{0,1\}$, which is half of those cases: $\frac14\cdot\frac12=\frac18$;
- one from the coin and one uniform ($\frac12$): $|c-u|>\frac12$ with probability $\frac12$ for $c=0$ or $1$: $\frac14$;
- both uniform ($\frac14$): two corner triangles of area $\frac18$ each: $\frac14\cdot\frac14=\frac1{16}$.

The total is $\frac18+\frac14+\frac1{16}=\frac7{16}$, (B).`
    },
    "r-amc12": {
      kind: "practice", slug: "2012-amc-10a-25",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The point $(x,y,z)$ is uniform in the cube $[0,n]^3$, and the six orders of the three numbers have equal volume. Within the order $x<y<z$, the condition is $y-x>1$ and $z-y>1$, and $(x,y,z)\mapsto(x,\,y-1,\,z-2)$ moves this region onto $\{0\le x'<y'<z'\le n-2\}$ without changing volume. That has volume $\frac{(n-2)^3}6$, so the probability is $\frac{(n-2)^3}{n^3}$. For $n=9$ it is $\frac{343}{729}<\frac12$; for $n=10$ it is $\frac{512}{1{,}000}>\frac12$. The answer is $10$, (D).`
    },
    "r-aime91": {
      kind: "practice", slug: "1991-aime-13",
      hints: [String.raw`With $r$ red and $b$ blue socks, which two combinations of $r$ and $b$ does the condition really involve?`],
      answer: "990", prompt: "Enter the number of red socks.",
      solution: String.raw`With $r$ red, $b$ blue and $t=r+b$ socks, the condition is $\dfrac{r(r-1)+b(b-1)}{t(t-1)}=\dfrac12$, that is, $2(r^2+b^2)-2t=t^2-t$. Since $2(r^2+b^2)=t^2+(r-b)^2$, this says $(r-b)^2=t$. So $t$ is a perfect square and $r=\frac{t+\sqrt t}2$, which increases with $t$. The largest square at most $1991$ is $44^2=1936$, giving $r=\frac{1936+44}2=990$.`
    },
    "r-aime26": {
      kind: "practice", slug: "2026-aime-ii-5",
      answer: "190", prompt: "Enter the sum.",
      solution: String.raw`With $r$ red and $b$ blue marbles, {{ref:thm-hyper}} gives the condition $\binom r4\binom b3=\binom r5\binom b2$ (the common denominator cancels). Since $\binom b3\big/\binom b2=\frac{b-2}3$ and $\binom r5\big/\binom r4=\frac{r-4}5$, it says $\frac{b-2}3=\frac{r-4}5$, that is, $3r=5b+2$. So $b\equiv2\pmod3$, and with $b\ge7$ the smallest solutions are $b=8,11,14,17,20$ with $r=14,19,24,29,34$ (all at least $7$). Then $n=r+b=22,30,38,46,54$, and their sum is $190$.`
    },
    "r-hmmt04": {
      kind: "practice", slug: "2004-hmmt-february-combinatorics-8",
      answer: "7/15", prompt: "Enter the probability.",
      solution: String.raw`Partition by the first draw. A black ball can only come from urn B, so the second ball is black with probability $\frac12\cdot\frac{\text{black in B}}{\text{balls in B}}$, after the first draw.

- First from A (white $\frac13$, red $\frac16$): urn B is unchanged, $\frac12\cdot\frac36=\frac14$.
- First from B, red ($\frac14$): B has $2$ red and $3$ black left, $\frac12\cdot\frac35=\frac3{10}$.
- First from B, black ($\frac14$): $\frac12\cdot\frac25=\frac15$.

So $P(\text{second black})=\frac13\cdot\frac14+\frac16\cdot\frac14+\frac14\cdot\frac3{10}+\frac14\cdot\frac15=\frac14$, and $P(\text{first red, second black})=\frac16\cdot\frac14+\frac14\cdot\frac3{10}=\frac7{60}$. The answer is $\frac{7/60}{1/4}=\frac7{15}$.`
    },
    "r-aime01": {
      kind: "practice", slug: "2001-aime-ii-11",
      answer: "341", prompt: "Enter $m+n$.",
      solution: String.raw`Wins and losses play the same role, so $P(W>L)=P(L>W)=\frac{1-P(W=L)}2$. The seasons with $W=L=k$ number $\frac{6!}{k!\,k!\,(6-2k)!}$: $1,30,90,20$ for $k=0,1,2,3$, so $P(W=L)=\frac{141}{729}$. Then $P(W>L)=\frac{588}{2\cdot729}=\frac{98}{243}$, and $m+n=341$.`
    },
    "r-pos": {
      kind: "practice", proof: true,
      problem: String.raw`Let $A$ and $B$ be events with $0<P(A)<1$ and $0<P(B)<1$. Prove that $P(A\mid B)>P(A)$ if and only if $P(B\mid A)>P(B)$, and also if and only if $P(A\mid B)>P(A\mid\overline B)$, where $\overline B$ is the complement of $B$.`,
      solution: String.raw`__First equivalence.__ Multiplying by $P(B)>0$, $P(A\mid B)>P(A)$ says $P(A\cap B)>P(A)P(B)$. Dividing by $P(A)>0$, this says $P(B\mid A)>P(B)$. Each step can be reversed.

__Second equivalence.__ By {{ref:thm-total}} with the partition $B,\overline B$,
$$P(A)=P(A\mid B)P(B)+P(A\mid\overline B)\bigl(1-P(B)\bigr),$$
so $P(A\mid B)-P(A)=\bigl(1-P(B)\bigr)\bigl(P(A\mid B)-P(A\mid\overline B)\bigr)$. Since $1-P(B)>0$, the two differences have the same sign. $\square$`
    },
    "r-memory": {
      kind: "practice", proof: true,
      problem: String.raw`A random number $T$ takes positive integer values, with $0<P(T=1)<1$. Suppose that $P(T>m+n\mid T>m)=P(T>n)$ for all integers $m,n\ge0$ with $P(T>m)>0$. Prove that $T$ is geometric: $P(T=k)=q^{k-1}p$ for all $k\ge1$, where $p=P(T=1)$ and $q=1-p$.`,
      solution: String.raw`Let $G(m)=P(T>m)$, so $G(0)=1$ and $G(1)=1-p=q>0$. We show $G(m)=q^m$ by induction. It holds for $m=0$. If $G(m)=q^m>0$, the hypothesis with $n=1$ applies and gives $G(m+1)=P(T>m+1\mid T>m)\,G(m)=G(1)G(m)=q^{m+1}$; here $P(T>m+1\mid T>m)=\frac{G(m+1)}{G(m)}$ because $T>m+1$ implies $T>m$. Finally, $P(T=k)=G(k-1)-G(k)=q^{k-1}-q^k=q^{k-1}p$. $\square$`
    },
    "ch-cmimc18": {
      kind: "practice", slug: "2018-cmimc-combinatorics-6",
      hints: [String.raw`Which rolls change nothing, and into what kinds do the others fall? When is the last roll not prime?`],
      answer: "31789157162171/95367431640625", prompt: "Enter the probability.",
      solution: String.raw`__The relevant rolls.__ By {{ref:lem-first}}, the rolls other than $1$ are, independently, B $=2$ with probability $\frac15$, P $\in\{3,5\}$ with probability $\frac25$, and E $\in\{4,6\}$ with probability $\frac25$. The game ends when the primes (P or B) reach $20$ or the evens (E or B) reach $2$. The last roll fails to be prime only when the game ends on an E that is the second even, before the $20$th prime.

__The cases.__ Either the first even was an E: then before the final E come one E and $j\le19$ P's in any order, with probability $(j+1)\bigl(\frac25\bigr)^{j}\cdot\frac25\cdot\frac25$. Or it was the B, which is also a prime: then $j\le18$ P's and the B in any order, with probability $(j+1)\bigl(\frac25\bigr)^j\cdot\frac15\cdot\frac25$. So, with $x=\frac25$ and $S_N=\sum_{j=0}^{N}(j+1)x^j=\dfrac{1-(N+2)x^{N+1}+(N+1)x^{N+2}}{(1-x)^2}$,
$$\begin{aligned}P(\text{last roll not prime})&=\frac4{25}S_{19}+\frac2{25}S_{18}\\&=\frac23-\frac{76}{15}\Bigl(\frac25\Bigr)^{19}.\end{aligned}$$

__Answer.__ $P(\text{last roll prime})=\frac13+\frac{76}{15}\bigl(\frac25\bigr)^{19}=\frac{31{,}789{,}157{,}162{,}171}{5^{20}}=\frac{31{,}789{,}157{,}162{,}171}{95{,}367{,}431{,}640{,}625}$.

The answer is barely above $\frac13$, and that has a reason: twenty primes take long, so the game almost always ends at the second even, and by {{ref:lem-first}} among the even rolls that is a $2$ with probability $\frac{1/5}{3/5}=\frac13$.`
    },
    "ch-aime06": {
      kind: "practice", slug: "2006-aime-ii-10",
      hints: [String.raw`Apart from the game between $A$ and $B$, are the numbers of games they win related?`],
      answer: "831", prompt: "Enter $m+n$.",
      solution: String.raw`Apart from their game with each other, $A$ and $B$ each play five games, and these ten games are all different, so $A$'s further wins $a$ and $B$'s further wins $b$ are independent, each binomial with $n=5$, $p=\frac12$. $A$ finishes ahead exactly when $a+1>b$, that is, $a\ge b$. By symmetry $P(a>b)=P(b>a)$, so $P(a\ge b)=\frac{1+P(a=b)}2$, and $P(a=b)=\sum_k\binom5k^2/2^{10}=\binom{10}5/1{,}024=\frac{63}{256}$ by Vandermonde. So $P=\frac{319}{512}$, and $m+n=831$.`
    },
    "ch-hmmt15": {
      kind: "practice", slug: "2015-hmmt-february-combinatorics-9",
      hints: [String.raw`Is there a symmetry, of positions and of colors, that keeps the condition? What does it do to the number $r$ of red balls drawn?`],
      answer: "9/26", prompt: "Enter the probability.",
      solution: String.raw`__The next ball.__ Let $r,b,y$ be the numbers of red, blue and yellow balls among the first $65$, with $r=b+5$, so $y=70-2r$. Given the first $65$ balls, the next is uniform among the $65$ left (by {{ref:thm-condcount}}), and it is red with probability $\frac{50-r}{65}$. By {{ref:thm-total}} over the values of $r$, we need the conditional distribution of $r$.

__A symmetry.__ Put all $130$ balls in a random order. Exchanging the first $65$ positions with the last $65$ is a one-to-one map of orders onto orders, and so is exchanging the colors red and blue (both have $50$ balls). Their composition sends an order in which the first half has $r$ red and $b$ blue balls to one in which the first half has $50-b$ red and $50-r$ blue. The difference red minus blue stays $r-b=5$, so the composition maps the condition onto itself, and it sends the value $r$ to $50-b=55-r$. Hence, given the condition, $r$ and $55-r$ have the same distribution.

__Average.__ Pair each value $r$ with $55-r$: $\frac{50-r}{65}$ and $\frac{50-(55-r)}{65}$ average to $\frac{45/2}{65}$. So the probability is $\frac{45}{130}=\frac9{26}$.`
    },
    "ch-aime04": {
      kind: "practice", slug: "2004-aime-i-10",
      hints: [String.raw`Where can the center of the circle be, and where must it be for the circle to miss the diagonal?`],
      answer: "817", prompt: "Enter $m+n$.",
      solution: String.raw`__The center.__ The circle lies in the rectangle exactly when its center lies in the inner $34\times13$ rectangle, at distance at least $1$ from every side, and the center is uniform there. Put $A=(0,0)$ and $C=(36,15)$; then $AC=39$ and the distance from $(x,y)$ to line $AC$ is $\frac{|15x-36y|}{39}$.

__The good region.__ Below the diagonal, the circle misses $AC$ when $15x-36y>39$. Inside $[1,35]\times[1,14]$ this is the right triangle with vertices $(5,1)$, $(35,1)$ and $\bigl(35,\frac{27}2\bigr)$, with legs $30$ and $\frac{25}2$ and area $\frac{375}2$ (it is similar to triangle $ABC$). The region above the diagonal is its image under the half-turn about the center of the rectangle, with the same area ({{ref:fig:coin-rectangle}}).

{{fig:coin-rectangle}}

__Answer.__ $\frac{375}{34\cdot13}=\frac{375}{442}$, and $m+n=817$.`
    },
    "ch-aime17": {
      kind: "practice", slug: "2017-aime-i-8",
      hints: [String.raw`On which circle do $Q$ and $R$ lie?`],
      answer: "41", prompt: "Enter $m+n$.",
      solution: String.raw`Since $\angle OQP=\angle ORP=90^\circ$, both $Q$ and $R$ lie on the circle with diameter $OP=200$ ({{ref:fig:right-angles}}).

{{fig:right-angles}}

The chord $QR$ subtends the angle $\angle QOR=|a-b|$ at the point $O$ of that circle, so $QR=200\sin|a-b|$ (extended law of sines). With $|a-b|<75^\circ$, $QR\le100$ exactly when $|a-b|\le30^\circ$. In the $75\times75$ square of $(a,b)$, the complement is two triangles with legs $45$, so the probability is $1-\frac{45^2}{75^2}=\frac{16}{25}$, and $m+n=41$.`
    },
    "ch-aime10": {
      kind: "practice", slug: "2010-aime-ii-13",
      hints: [String.raw`Given the cards of Alex and Dylan, what do you know about the cards of Blair and Corey? Where must those cards be for Alex and Dylan to be on the same team?`],
      answer: "263", prompt: "Enter $m+n$.",
      solution: String.raw`__The formula.__ By {{ref:thm-condcount}}, given the cards $a$ and $a+9$ of Alex and Dylan, the pair of cards of Blair and Corey is uniform among the $\binom{50}2=1{,}225$ pairs of other cards. Alex and Dylan are together exactly when both other cards are below $a$ ($a-1$ choices each) or both above $a+9$ ($43-a$ choices), so
$$\begin{aligned}p(a)&=\frac{\binom{a-1}2+\binom{43-a}2}{1{,}225}\\&=\frac{(a-1)(a-2)+(43-a)(42-a)}{2{,}450}.\end{aligned}$$

__The condition.__ $p(a)\ge\frac12$ means $2a^2-88a+1{,}808\ge1{,}225$, that is, $2a^2-88a+583\ge0$. The roots are $22\pm\frac{\sqrt{3{,}080}}{4}\approx22\pm13.9$, so $a\le8$ or $a\ge36$. Since $p(a)=p(44-a)$ and $p$ decreases toward $a=22$, the smallest value with $p(a)\ge\frac12$ is $p(8)=p(36)=\frac{42+1{,}190}{2{,}450}=\frac{88}{175}$, and $m+n=263$.`
    }
  },
  review: {
    title: "Review Problems",
    items: ["r-amc19b", "r-aime14", "r-amc26", "r-hmmt16", "r-amc19", "r-amc12", "r-aime91", "r-aime26", "r-hmmt04", "r-aime01", "r-pos", "r-memory"]
  },
  challenge: {
    title: "Challenge Problems",
    items: ["ch-cmimc18", "ch-aime06", "ch-hmmt15", "ch-aime04", "ch-aime17", "ch-aime10"]
  },
  marks: { hard: ["ch-cmimc18", "ch-hmmt15", "ch-aime17", "ch-aime10"] }
};
