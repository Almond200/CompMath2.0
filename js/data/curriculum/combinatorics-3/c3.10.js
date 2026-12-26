// Combinatorics & Probability III · curriculum/packets/C3.10.md and tools/curriculum/verify/c3_10.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.10"] = {
  title: "Advanced Expectation, Random Processes and Games",
  opening: {
    body: String.raw`Chapter C2.10 computed expectations by linearity, waited for events by first-step analysis, measured spread by variance and split averages over cases. This chapter asks three sharper questions. How long does a process take on the paths where it succeeds? Is it certain to stop at all? And when we choose what to do along the way, which choice is best, and how do we know?

{{item:e-open}}

{{item:c-open}}

The chapter has two halves. Sections 1 and 2 are about one random quantity: its mean by indicators, and (optional) its spread with covariances and hidden cases. Sections 3 to 6 are about processes: absorption, conditional durations, decisions and their objectives. Sections 7 and 8 (both optional) return to indicators in geometry and to absorption by matrices, and Section 9 adds information to decisions.

### What you need

- Linearity of expectation and indicators (C2.10.1); waiting times by first-step analysis (C2.10.2, C2.10.3).
- The law of total expectation (C2.10.6); variance (C2.10.4), only for the optional Section C3.10.2.
- Ordered pairs and the count $X(X-1)$ (C3.3.2).
- Solving linear recurrences (A2.10), for gambler's ruin.
- Reports as evidence (C3.9.1), for Section C3.10.9.`
  },
  sections: {
    "C3.10.1": {
      body: String.raw`### Indicators that overlap

A count is a sum of __indicators__: $X=\sum_i1_{A_i}$, where $1_A$ is $1$ when $A$ happens and $0$ otherwise.

:::theorem indicators | Linearity for any indicators
For events $A_1,\dots,A_n$ and $X=\sum_i1_{A_i}$,
$$\begin{aligned}E[X]&=\sum_iP(A_i),\\E[X(X-1)]&=\sum_{i\ne j}P(A_i\cap A_j).\end{aligned}$$
:::

__Proof.__ The first is linearity of expectation. For the second, $X(X-1)$ counts the ordered pairs $(i,j)$ with $i\ne j$ and both events happening, so it is the sum of the indicators of $A_i\cap A_j$ (C3.3.2). $\square$

The events may overlap and depend on each other: occurrences of $HHH$ in a string can share flips, and the mean does not care.

{{item:e-hhh}}

{{item:e-hmmt09}}

{{item:c-pairs}}

The mean also proves existence. If an outcome of a random construction has on average $G$ good points and $B$ bad configurations, some outcome has at least $G-B$ of them left after deleting one point from each bad configuration.

:::theorem deletion | The deletion method
If a random set $S$ has $E[|S|]-E[\text{number of bad configurations inside }S]\ge t$, then some set of at least $\lceil t\rceil$ points contains no bad configuration.
:::

__Proof.__ The quantity $|S|-(\text{bad configurations})$ has mean at least $t$, so some outcome makes it at least $t$, hence at least $\lceil t\rceil$ since it is a whole number. In that outcome delete one point of each bad configuration: no bad configuration survives, and at least $\lceil t\rceil$ points remain. $\square$

{{item:e-delete}}

{{item:c-triple}}

### Practice

{{item:p-cmimc16}}

{{item:p-smt25}}

{{item:p-own-cut}}

{{item:p-hmmt18}}`
    },
    "C3.10.2": {
      body: String.raw`### Spread, covariance and hidden cases

The __variance__ of $X$ is $\operatorname{Var}X=E[(X-\mu)^2]$ with $\mu=E[X]$; expanding the square gives $E[X^2]-\mu^2$ (C2.10.4). The __covariance__ of $X$ and $Y$ centers both: $\operatorname{Cov}(X,Y)=E[(X-E X)(Y-E Y)]=E[XY]-E[X]E[Y]$.

:::theorem variance | Variance of a sum, and total variance
$$\begin{aligned}\operatorname{Var}\Bigl(\sum_iX_i\Bigr)&=\sum_i\operatorname{Var}X_i\\&\quad+2\sum_{i<j}\operatorname{Cov}(X_i,X_j),\end{aligned}$$
and for any random quantity $Y$ (a hidden case),
$$\operatorname{Var}X=E\bigl[\operatorname{Var}(X\mid Y)\bigr]+\operatorname{Var}\bigl(E[X\mid Y]\bigr).$$
:::

__Proof.__ The first is the square of a sum of centered terms. For the second, write $X-\mu=(X-m(Y))+(m(Y)-\mu)$ with $m(Y)=E[X\mid Y]$ and square. Given $Y$, the first bracket has mean $0$ and the second is constant, so the cross term has mean $0$; the squares give the two terms. $\square$

Independent indicators have covariance $0$. Overlapping ones do not, and neither do trials that share a hidden cause: two flips of a coin of unknown bias are independent given the bias, but each head makes the other more likely.

{{item:e-fixed}}

{{item:e-mix}}

{{item:c-const}}

{{item:e-cmimc21}}

### Practice

{{item:p-hhvar}}

{{item:p-mixvar}}

{{item:r-var}}`
    },
    "C3.10.3": {
      body: String.raw`### Will it stop?

A __Markov chain__ moves among finitely many states, from $s$ to $t$ with a fixed probability $p_{st}$. Fix a __target set__ of states before writing any equation, and let $T$ be the first time the chain is in it.

:::theorem absorb | Positive reach gives a geometric tail
Suppose that from every non-target state that the chain can reach, some path of positive probability leads into the target set. Then there are $L\ge1$ and $p>0$ such that from every such state the target is reached within $L$ steps with probability at least $p$, and
$$P(T>kL)\le(1-p)^k,\qquad E[T]\le\frac Lp.$$
Moreover the first-step equations $e_s=1+\sum_tp_{st}e_t$ (with $e=0$ on the target) have exactly one solution, and it is $E_s[T]$.
:::

__Proof.__ For each non-target state choose one path into the target; let $L$ be the longest length and $p$ the smallest probability among these finitely many paths. Whatever has happened, at each multiple of $L$ the chain, if not yet in the target, finishes within the next $L$ steps with probability at least $p$, so survival through $k$ blocks has probability at most $(1-p)^k$. Then $E[T]=\sum_{n\ge0}P(T>n)\le L\sum_kP(T>kL)\le\frac Lp$. If $e$ and $e'$ both solve the equations, their difference $d$ satisfies $d_s=\sum_tp_{st}d_t$ with $d=0$ on the target; iterating $L$ steps writes $d_s$ as an average in which mass at least $p$ sits on the target, so $\max|d|\le(1-p)\max|d|$ and $d=0$. $\square$

Check every reachable state. A __closed class__ is a set of states that the chain never leaves; if one lies outside the target and can be reached, then with positive probability $T$ is infinite and $E[T]=\infty$, even though every equation can still be written down. Reaching some absorbing state is not the same as reaching the target.

{{item:e-block}}

{{item:c-closed}}

{{item:e-sixes}}

{{item:c-same}}

### Practice

{{item:p-smt18}}

{{item:p-hmmt12}}

{{item:p-aime94}}`
    },
    "C3.10.4": {
      body: String.raw`### Winning, and how long it takes

A game ends in a win or a loss. The __win probability__ $w_s=P_s(\text{win})$ satisfies $w_s=\sum_tp_{st}w_t$, with $w=1$ on winning states and $w=0$ on losing ones. For the duration of wins, do not divide $E[T]$ by $w_s$, and do not condition on an event of probability $0$. Define instead
$$h_s=E_s\bigl[T\cdot1_{\text{win}}\bigr],$$
which counts the duration on winning paths and $0$ on all others, including any path that never ends, so it never multiplies $0$ by $\infty$.

:::theorem condtime | The duration of a win
For a non-terminal state $s$,
$$h_s=w_s+\sum_tp_{st}h_t,$$
with $h=0$ on terminal states and on states from which winning is impossible. When $w_s>0$, $E_s[T\mid\text{win}]=\frac{h_s}{w_s}$.
:::

__Proof.__ After the first step to $t$, a winning path from $s$ is a winning path from $t$ that is one step longer. So $T\cdot1_{\text{win}}=1_{\text{win}}+T'\cdot1'_{\text{win}}$, where the primes refer to the chain started at $t$, and taking expectations gives the equation. $\square$

:::theorem ruin | Gambler's ruin
A walk on $0,1,\dots,N$ steps up with probability $p$ and down with $q=1-p$, until it hits $0$ or $N$. With $r=\frac qp$, the probability of reaching $N$ from $i$ is
$$w_i=\frac{1-r^i}{1-r^N}\quad(r\ne1),\qquad w_i=\frac iN\quad(r=1),$$
and in the fair case the expected duration is $i(N-i)$.
:::

__Proof.__ The equation $w_i=pw_{i+1}+qw_{i-1}$ has characteristic roots $1$ and $r$, so $w_i=a+br^i$; the boundary values fix $a$ and $b$. When $r=1$ the root is repeated, the solutions are $a+bi$, and $w_i=\frac iN$. For the duration in the fair case, $d_i=1+\frac12d_{i+1}+\frac12d_{i-1}$ with $d_0=d_N=0$; the second difference of $d$ is $-2$, so $d_i=i(N-i)$. $\square$

{{item:e-cond}}

{{item:e-ruin}}

{{item:c-fair}}

### Practice

{{item:p-lehigh20}}

{{item:p-condfair}}

{{item:p-cmimc21b}}`
    },
    "C3.10.5": {
      body: String.raw`### Choosing along the way

In a __decision process__ we choose an action at each step, and the action changes what happens next. With a finite horizon, work backwards from the end.

:::theorem backward | Backward induction
Let $V_n(s)$ be the best expected payoff from state $s$ with $n$ steps left. Then $V_0(s)$ is the payoff for stopping at $s$, and
$$V_n(s)=\max_{\text{actions }a}\ \sum_tp^{(a)}_{st}V_{n-1}(t),$$
where stopping is one of the actions. A policy that always takes a maximizing action achieves $V_n$, and no policy does better.
:::

__Proof.__ By induction on $n$. Any policy, after its first action $a$, continues with some policy from the next state, which by induction earns at most $V_{n-1}$ there; so it earns at most the average in the formula, and the maximizing action with an optimal continuation earns exactly the maximum. $\square$

When the next state is chosen by an opponent who wants us to lose, the average over $t$ becomes a minimum. Guessing an outcome that we cannot influence is different again: the guess does not change the process, so it is chosen state by state.

A __greedy__ policy compares stopping with one more step only. It can be wrong, because continuing keeps the option to continue again.

{{item:e-reroll}}

{{item:c-cost}}

{{item:e-three}}

{{item:e-cmimc17}}

### Practice

{{item:p-greedy}}

{{item:p-minimax}}

{{item:p-hmmt20}}

{{item:p-pumac23}}`
    },
    "C3.10.6": {
      body: String.raw`### Choosing an objective

Two options can have the same expected reward and still differ: one may vary more, or take longer, or take longer exactly when it pays. Before comparing, say what is being maximized: the expected reward, the expected reward minus a cost for time, or the probability of reaching a goal. The answer changes with the objective, and often with a parameter of it.

{{item:e-lab}}

{{item:c-lab}}

### Practice

{{item:p-lab}}

{{item:p-mbmt24}}

{{item:p-smt12}}`
    },
    "C3.10.7": {
      body: String.raw`### Random chords and regions

Choose points independently and uniformly on a circle. Four of them, joined in two pairs, give two chords that cross exactly when the pairs alternate around the circle.

:::theorem chords | Crossing chords and regions
Two chords whose four endpoints are independent uniform points on a circle cross with probability $\frac13$. If $c$ chords are drawn in a disk with $x$ crossing points inside it, no three chords through one point, then they cut the disk into $1+c+x$ regions.
:::

__Proof.__ The four endpoints are distinct with probability $1$, and given their positions each of the three ways to pair them is equally likely; exactly one of the three crosses. For the regions, add the chords one at a time: a chord that crosses $k$ earlier chords is cut into $k+1$ arcs, and each arc splits a region in two. $\square$

If three chords pass through one point, the third chord meets the first two at that single point, is cut into $2$ arcs rather than $3$, and adds $2$ regions, not $3$. So when chords can be concurrent, a point where $m$ chords meet adds $m-1$ regions: counting it once per crossing pair counts too many, and counting it once counts too few ({{ref:c-concur}}).

{{item:e-chords}}

{{item:c-concur}}

### Practice

{{item:p-nocross}}

{{item:p-fifty}}

{{item:p-hmmt19}}`
    },
    "C3.10.8": {
      body: String.raw`### Expected visits

List the non-target states, and let $Q$ be the matrix of transition probabilities among them. Then $(Q^n)_{st}$ is the probability of being at $t$ after $n$ steps without having reached the target, from $s$. Adding over $n$ gives the expected number of visits.

:::theorem visits | Expected visits and return times
If the condition of {{ref:absorb}} holds, the expected number of visits to $t$ before the target, from $s$, is the $(s,t)$ entry of $\sum_{n\ge0}Q^n=(I-Q)^{-1}$, and $E_s[T]$ is the sum of row $s$. If a chain on $m$ states can get from every state to every other, and for every state $t$ the probabilities of arriving at $t$ add up to $1$ (that is, $\sum_sp_{st}=1$), then the expected time to return to a starting state is $m$.
:::

__Proof.__ The series converges because the block bound makes the surviving mass shrink geometrically, and multiplying it by $I-Q$ telescopes to $I$. For the return time, start at $a$ and let $v_t$ be the expected number of visits to $t$ before the first return, counting the start at $a$ and not the return. Each visit to $s$ is followed by a step to $t$ with probability $p_{st}$, so the expected number of arrivals at $t$ is $\sum_sv_sp_{st}$, and these arrivals are the visits to $t$ (for $t=a$, the one arrival is the return, matching $v_a=1$). So $v_t=\sum_sv_sp_{st}$ for every $t$. Take $t$ with $v_t$ largest: since the weights $p_{st}$ add up to $1$ over $s$, every $s$ with $p_{st}>0$ has $v_s=v_t$. Moving backwards along paths, every state has the same value, which is $v_a=1$. The return time is $\sum_tv_t=m$. $\square$

{{item:e-visits}}

{{item:e-pumac25}}

### Practice

{{item:p-visits}}

{{item:p-pointer}}

{{item:p-hmmt15}}`
    },
    "C3.10.9": {
      body: String.raw`### Deciding with information

When we act after seeing part of the outcome, the state must hold everything that the seen part tells us about the future: the __posterior state__. Two histories that lead to the same posterior state can be treated alike, and two that do not must be kept apart.

:::theorem posterior | The posterior state suffices
If the conditional distribution of everything that follows, given the history so far, depends only on a summary $\sigma$ of the history, then an optimal policy may choose its action from $\sigma$ alone, and backward induction over the values of $\sigma$ finds it.
:::

__Proof.__ In {{ref:backward}}, the value of each action depends on the history only through the distribution of what follows, which depends only on $\sigma$. So two histories with the same $\sigma$ have the same best action. $\square$

In a shuffled deck, the numbers of red and black cards left are the posterior state: the order of the cards already seen tells nothing more. The count of red cards drawn alone is not enough unless the number drawn is also known.

{{item:e-arml}}

{{item:c-cards}}

{{item:e-redblack}}

### Practice

{{item:p-state}}

{{item:p-hmmt13}}

{{item:p-coin}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __Indicators.__ Means add over any indicators; ordered pairs give $E[X(X-1)]$; a random set minus one point per bad configuration proves existence.
- __Variance.__ Covariances add in; a hidden case adds the variance of the conditional mean.
- __Absorption.__ A path of positive probability from every reachable state gives a geometric tail, a finite mean and unique first-step values; a reachable closed class outside the target breaks all three.
- __Durations of wins.__ Solve for $E[T\cdot1_{\text{win}}]$ and divide by the win probability; never divide $E[T]$ by it.
- __Decisions.__ Backward induction compares stopping with continuing; an adversary turns averages into minima; greedy can lose. State the objective first.
- __Information.__ Decide from the posterior state, which must hold everything the history says about the future.

### Signals to look for

- The expected number of anything: a sum of indicators, dependent or not, and ordered pairs for the second moment.
- Show that some configuration exists: a random choice, then delete one point for each bad configuration.
- A spread or a covariance, or a hidden case: covariances add in, and the hidden case adds the variance of the conditional mean.
- A process that may never stop: check for a path to the target from every reachable state before writing first-step equations.
- The expected length of a game, given a win: solve for $E[T\cdot1_{\text{win}}]$, then divide.
- A choice at each step, or an adversary: backward induction from the end, with the objective stated first.

### Where this goes next

Chapter C3.11 combines these with counting and symmetry, and changes one observation or cost at a time.

### Reference cards

- [[indicator-variables]] Expected counts as sums of indicators.
- [[variance-independence]] Variance of sums.
- [[total-expectation]] Averaging over cases.
- [[states-recursion-prob]] First-step equations for a process.
- [[gamblers-ruin]] A walk between two absorbing ends.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Quick wins, slow losses",
      answer: "1",
      problem: String.raw`A game is won at step $1$ with probability $\frac12$; otherwise it is lost at step $9$. Compare $\frac{E[T]}{P(\text{win})}$ with the expected duration of a won game.`,
      solution: String.raw`$E[T]=\frac12\cdot1+\frac12\cdot9=5$, so $\frac{E[T]}{P(\text{win})}=10$. But every won game lasts exactly $1$ step, so $E[T\mid\text{win}]=\boxed1$. Dividing the overall mean by the win probability mixes in the long losses. The right recipe is to average the duration over winning paths only: $\frac{E[T\cdot1_{\text{win}}]}{P(\text{win})}=\frac{1/2}{1/2}=1$.`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "2",
      q: String.raw`A game is won at step $2$ with probability $\frac13$ and otherwise lost at step $8$. What is the expected duration of a won game?`,
      solution: String.raw`Every won game lasts $2$ steps, so the answer is $\boxed2$; $\frac{E[T]}{P(\text{win})}=\frac{6}{1/3}=18$ is far off.`
    },
    "e-hhh": {
      kind: "example",
      title: "Overlapping runs",
      answer: "1",
      problem: String.raw`A fair coin is flipped $10$ times. What is the expected number of positions $i$ ($1\le i\le8$) at which flips $i,i+1,i+2$ are all heads?`,
      solution: String.raw`Each of the $8$ positions has probability $\frac18$, so by {{ref:indicators}} the mean is $8\cdot\frac18=\boxed1$. Occurrences can overlap ($HHHH$ contains two), and the indicators are far from independent, but the mean does not care.`
    },
    "e-hmmt09": {
      kind: "example",
      slug: "2009-hmmt-february-combinatorics-7",
      answer: "147/2",
      solution: String.raw`Use one indicator for each of the $\binom{49}2=1{,}176$ pairs of numbers. In one random arrangement, once the first number is placed, $12$ of the other $48$ cells share its row or column, so a pair is aligned with probability $\frac{12}{48}=\frac14$. The two arrangements are independent, so a pair is aligned in both with probability $\frac1{16}$. By {{ref:indicators}} the expected number is $\frac{1{,}176}{16}=\boxed{\frac{147}2}$. {{ref:fig:aligned}} shows the $12$ cells.

{{fig:aligned}}`
    },
    "c-pairs": {
      kind: "checkpoint",
      answer: "1",
      q: String.raw`A permutation of $1,\dots,10$ is chosen at random, and $X$ is its number of fixed points. What is $E[X(X-1)]$?`,
      solution: String.raw`By {{ref:indicators}}, there are $10\cdot9$ ordered pairs $(i,j)$, each with both fixed with probability $\frac1{10}\cdot\frac19$. So $E[X(X-1)]=\boxed1$.`
    },
    "e-delete": {
      kind: "example",
      title: "A large independent set",
      answer: "13",
      problem: String.raw`A graph has $100$ vertices and $200$ edges. Use a random set to show that some $13$ vertices have no edge among them.`,
      solution: String.raw`Keep each vertex independently with probability $p$. The kept set has mean size $100p$, and the mean number of edges with both ends kept is $200p^2$. With $p=\frac14$ the difference is $25-12.5=12.5$. By {{ref:deletion}} (a bad configuration is an edge), some set of at least $\lceil12.5\rceil=\boxed{13}$ vertices has no edge.

The bound is not sharp: for $20$ disjoint copies of a complete graph on $5$ vertices ($200$ edges) the largest such set has $20$ vertices. The method gives a guarantee for every graph, not the best answer for one.`
    },
    "c-triple": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Among $16$ points, $16$ triples are called bad. Keep each point with probability $\frac12$, then delete one point from each bad triple that survives. What size of set with no bad triple does {{ref:deletion}} guarantee?`,
      solution: String.raw`The mean number kept is $8$, and a triple survives with probability $\frac18$, so the mean number of bad triples is $2$. The guarantee is $8-2=\boxed6$. For triples the loss grows like $p^3$ rather than $p^2$, so the best $p$ is larger than for edges, but the method still pays one point for each surviving triple.`
    },
    "p-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-combinatorics-7",
      answer: "1759",
      solution: String.raw`Number the horses $1$ to $8$ from left to right, and call each person by the number of their horse. Person $k$ reaches the horse exactly when no horse among $1,\dots,k-1$ is mounted at that moment. If some person $j<k$ went earlier, either $j$ mounted (and blocks $k$) or $j$ was blocked by a mounted horse $i<j<k$ (which blocks $k$). So $k$ succeeds exactly when $k$ comes first among the people $1,\dots,k$: probability $\frac1k$. By {{ref:indicators}}, the expected number who scurry home is
$$8-\sum_{k=1}^8\frac1k=8-\frac{761}{280}=\frac{1{,}479}{280},$$
and $m+n=\boxed{1{,}759}$.`
    },
    "p-own-cut": {
      kind: "practice",
      title: "Half of the edges across a split",
      proof: true,
      problem: String.raw`A graph has $m\ge1$ edges.
1. Prove that its vertices can be split into two groups so that at least half of the edges join different groups.
2. The graph has $2k$ vertices. Prove that the two groups can be chosen with $k$ vertices each, and with more than half of the edges joining them.`,
      solution: String.raw`__Part 1.__ Put each vertex into one of the two groups by a fair coin. The ends of an edge land in different groups with probability $\frac12$, so by {{ref:indicators}} the expected number of edges between the groups is $\frac m2$. Some outcome is at least as large as the expected value, so some split has at least $\frac m2$ such edges.

__Part 2.__ Choose the first group at random among all sets of $k$ vertices. Take an edge $uv$. Wherever $u$ is, $k$ of the other $2k-1$ vertices are in the other group, and $v$ is equally likely to be any of the $2k-1$. So the edge joins the groups with probability $\frac k{2k-1}$, and the expected number of such edges is $\frac{km}{2k-1}>\frac m2$. Some choice reaches the expected value or more. $\square$`
    },
    "p-hmmt18": {
      kind: "practice",
      slug: "2018-hmmt-february-combinatorics-8",
      answer: "151/105",
      solution: String.raw`The finest correct partition cuts after position $k$ exactly when the first $k$ entries are $1,\dots,k$ in some order, which has probability $\frac{k!\,(7-k)!}{7!}=\frac1{\binom7k}$. The number of blocks is $1$ plus the number of cuts, so by {{ref:indicators}}
$$\begin{aligned}E=1+\sum_{k=1}^6\frac1{\binom7k}&=1+2\Bigl(\frac17+\frac1{21}+\frac1{35}\Bigr)\\&=\boxed{\frac{151}{105}}.\end{aligned}$$`
    },
    "p-smt25": {
      kind: "practice",
      slug: "2025-smt-discrete-5",
      answer: "5",
      solution: String.raw`The shortest time is the sum of the four coordinate distances. For one coordinate, two independent uniform values in $\{1,2,3,4\}$ differ by $0,1,2,3$ in $4,6,4,2$ of the $16$ cases, so the mean distance is $\frac{6+8+6}{16}=\frac54$. By linearity the answer is $4\cdot\frac54=\boxed5$. (The same problem is 2025 SMT General 22.)`
    },
    "e-fixed": {
      kind: "example",
      title: "The spread of fixed points",
      answer: "1",
      problem: String.raw`What is the variance of the number of fixed points of a random permutation of $1,\dots,10$?`,
      solution: String.raw`By {{ref:c-pairs}}, $E[X(X-1)]=1$, and $E[X]=1$. So $E[X^2]=2$ and $\operatorname{Var}X=2-1=\boxed1$. In covariance terms: each indicator has variance $\frac1{10}\cdot\frac9{10}$, and each pair has covariance $\frac1{90}-\frac1{100}=\frac1{900}$; then $10\cdot\frac9{100}+90\cdot\frac1{900}=1$.`
    },
    "e-mix": {
      kind: "example",
      title: "A coin of unknown bias",
      answer: "65/8",
      problem: String.raw`A coin lands heads with probability $\frac14$ or $\frac34$, each equally likely, and it is flipped $10$ times. What is the variance of the number of heads?`,
      solution: String.raw`__Total variance.__ Let $p$ be the bias. Given $p$, the count is binomial with variance $10p(1-p)=\frac{30}{16}$ for either value, so $E[\operatorname{Var}(X\mid p)]=\frac{15}8$. The conditional mean $10p$ is $\frac52$ or $\frac{15}2$, with variance $\frac{25}4$. By {{ref:variance}}, $\operatorname{Var}X=\frac{15}8+\frac{25}4=\boxed{\frac{65}8}$.

__Where the extra spread comes from.__ Ten flips of a coin with bias exactly $\frac12$ have variance $\frac52$. The difference is the covariance: two different flips are both heads with probability $E[p^2]=\frac5{16}$, so their covariance is $\frac5{16}-\frac14=\frac1{16}$, and $90$ ordered pairs contribute $\frac{90}{16}=\frac{45}8$.`
    },
    "c-const": {
      kind: "checkpoint",
      answer: "5/2",
      q: String.raw`In {{ref:e-mix}}, the bias is $\frac12$ for certain. What is the variance?`,
      solution: String.raw`The conditional mean is constant, so the second term of {{ref:variance}} is $0$ and the flips have no covariance: $10\cdot\frac14=\boxed{\frac52}$.`
    },
    "e-cmimc21": {
      kind: "example",
      slug: "2021-cmimc-combinatorics-and-computer-science-division-1-6",
      answer: "3438011713540/309339539149",
      solution: String.raw`__Weights.__ Count outcomes: Alice's $i$ heads and Bob's $j$ heads occur in $\binom{20}i\binom{20}j$ ways. Let $C=\binom{40}{20}$, which is $\sum_i\binom{20}i^2$, the number of ties. Swapping Alice and Bob shows that the outcomes with $A\ge B$ number $M=\frac{2^{40}+C}2$: half of all outcomes, plus half of the ties.

__The first moment.__ Write $A=\frac{S+D}2$ with $S=A+B$ and $D=A-B$. Over $A\ge B$, by the same swap, $S$ adds up to half of its total $20\cdot2^{40}$ plus half of its total over ties, $\sum_i2i\binom{20}i^2=20C$; that is $10(2^{40}+C)$. And $D$ over $A\ge B$ adds up to half of $\sum|D|$. Since $A+(20-B)$ has the distribution of $40$ flips, $\sum|D|=\sum_k|k-20|\binom{40}k=20C$, so this half is $10C$. The first moment is $\frac{10(2^{40}+C)+10C}2=5\cdot2^{40}+10C$.

__Divide at the end.__
$$E[A\mid A\ge B]=\frac{5\cdot2^{40}+10C}{(2^{40}+C)/2}=10+\frac{10C}{2^{40}+C},$$
which reduces to $\boxed{\frac{3{,}438{,}011{,}713{,}540}{309{,}339{,}539{,}149}}$. The ties must stay in: dropping the diagonal answers a different question.`
    },
    "p-hhvar": {
      kind: "practice",
      title: "The spread of HH",
      answer: "43/16",
      problem: String.raw`A fair coin is flipped $10$ times, and $X$ counts the positions $i\le9$ at which flips $i$ and $i+1$ are both heads. Find $\operatorname{Var}X$.`,
      solution: String.raw`Each of the $9$ indicators has variance $\frac14\cdot\frac34=\frac3{16}$. Neighboring indicators share a flip: both happen with probability $\frac18$, so their covariance is $\frac18-\frac1{16}=\frac1{16}$; indicators further apart are independent. There are $8$ neighboring pairs, so by {{ref:variance}}
$$\operatorname{Var}X=9\cdot\frac3{16}+2\cdot8\cdot\frac1{16}=\boxed{\frac{43}{16}}.$$`
    },
    "p-mixvar": {
      kind: "practice",
      title: "A coin that never changes",
      answer: "4",
      problem: String.raw`A coin is either two-headed or two-tailed, each with probability $\frac12$, and it is flipped $4$ times. What is the variance of the number of heads?`,
      solution: String.raw`Given the coin, the count is constant, so $E[\operatorname{Var}(X\mid\text{coin})]=0$, and the conditional mean is $0$ or $4$, with variance $4$. So $\operatorname{Var}X=\boxed4$, against $1$ for a fair coin.`
    },
    "e-block": {
      kind: "example",
      title: "A walk between two walls",
      answer: "2",
      problem: String.raw`A fair walk starts at $1$ on the points $0,1,2,3$ and stops at $0$ or $3$. Show that it stops with a finite expected time, and find that time.`,
      solution: String.raw`__The block bound.__ From $1$ or from $2$ ({{ref:fig:walk}}), two steps in the same direction end the walk: probability at least $\frac14$ within $L=2$ steps. By {{ref:absorb}}, $P(T>2k)\le\left(\frac34\right)^k$ and $E[T]\le\frac2{1/4}=8$, so the first-step equations have one solution.

__The equations.__ $e_1=1+\frac12e_2$ and $e_2=1+\frac12e_1$ give $e_1=\boxed2$, matching $i(N-i)=1\cdot2$ in {{ref:ruin}}.

{{fig:walk}}`
    },
    "c-closed": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`From state $s$ a chain moves to the target with probability $\frac12$ and to a state $u$ with probability $\frac12$, and from $u$ it always returns to $u$. Which statement is right?`,
      choices: [String.raw`$E_s[T]=1$, since the first-step equation $e_s=1+\frac12e_u$ with $e_u=0$ gives it`, String.raw`$E_s[T]=2$`, String.raw`$E_s[T]$ is infinite, because with probability $\frac12$ the chain stays at $u$ forever`, String.raw`The target is reached with probability $1$`],
      solution: String.raw`(C). The state $u$ forms a closed class outside the target, and it is reachable, so the hypothesis of {{ref:absorb}} fails. With probability $\frac12$ the target is never reached. (A) sets $e_u=0$ as if $u$ were the target; the equation for $u$ is $e_u=1+e_u$, which has no solution.`
    },
    "e-sixes": {
      kind: "example",
      title: "Two sixes in a row",
      answer: "42",
      problem: String.raw`A fair die is rolled until two sixes appear in a row. What is the expected number of rolls?`,
      solution: String.raw`Let $e_0$ be the expected further rolls with no six just rolled, and $e_1$ just after a six. Then
$$e_0=1+\tfrac16e_1+\tfrac56e_0,\qquad e_1=1+\tfrac56e_0.$$
The first gives $e_0=6+e_1$; with the second, $e_0=7+\frac56e_0$, so $e_0=\boxed{42}$. Every state has a path of probability $\frac1{36}$ to the end, so {{ref:absorb}} makes this the only solution.`
    },
    "c-same": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`A fair coin is flipped until two consecutive flips agree. What is the expected number of flips?`,
      solution: String.raw`After the first flip, each new flip agrees with the previous one with probability $\frac12$, so the wait after the first flip is $2$ on average: $1+2=\boxed3$.`
    },
    "p-hmmt12": {
      kind: "practice",
      slug: "2012-hmmt-november-theme-10",
      answer: "45/14",
      solution: String.raw`The state is the number of players left. With $n$ players, exactly $k$ of them win the round, for $1\le k\le n-1$, when those $k$ show one move and the others show the move it beats. That has probability $\frac{3\binom nk}{3^n}$. In every other round nobody is eliminated. Let $E_n$ be the expected number of rounds from $n$ players, with $E_1=0$. From every state the game ends with positive probability, so by {{ref:absorb}} the first-step equations decide the $E_n$.

__Two players.__ A round decides with probability $\frac69=\frac23$, so $E_2=\frac32$.

__Three players.__ One is left with probability $\frac9{27}=\frac13$, two with probability $\frac13$, and all three with probability $\frac13$. So $E_3=1+\frac13E_3+\frac13E_2$, which gives $\frac23E_3=\frac32$ and $E_3=\frac94$.

__Four players.__ One, two or three are left with probabilities $\frac{12}{81}$, $\frac{18}{81}$, $\frac{12}{81}$, that is, $\frac4{27}$, $\frac6{27}$, $\frac4{27}$. All four stay with probability $\frac{13}{27}$. So
$$\frac{14}{27}E_4=1+\frac6{27}\cdot\frac32+\frac4{27}\cdot\frac94=\frac{27+9+9}{27},$$
and $E_4=\boxed{\frac{45}{14}}$.`
    },
    "p-smt18": {
      kind: "practice",
      slug: "2018-smt-discrete-10",
      answer: "8/3",
      solution: String.raw`The final amount is linear in the current amount, so write $f(m)=a_0m+b_0$ for the expected final amount with $m$ dollars when the last flip was not a tail, and $g(m)=a_1m+b_1$ just after a tail. First-step analysis:
$$\begin{aligned}f(m)&=\tfrac12f(m+2)+\tfrac12g\left(\tfrac m2\right),\\g(m)&=\tfrac12f(m+2)+\tfrac12m.\end{aligned}$$
Comparing coefficients of $m$: $a_0=\frac12a_0+\frac14a_1$ and $a_1=\frac12a_0+\frac12$, so $a_0=\frac13$, $a_1=\frac23$. Constants: $b_0=a_0+\frac12b_0+\frac12b_1$ and $b_1=a_0+\frac12b_0$, so $b_0=2$, $b_1=\frac43$. The answer is $f(2)=\frac23+2=\boxed{\frac83}$. The game ends within two flips with probability $\frac14$ from any state, so these are the only solutions.`
    },
    "p-aime94": {
      kind: "practice",
      slug: "1994-aime-9",
      answer: "394",
      solution: String.raw`__States.__ The player holds $0$, $1$ or $2$ unmatched tiles, and with $k$ held and $n$ in the bag, a draw matches with probability $\frac kn$. With $2$ held, a miss ends the game.

__The path.__ Starting with $12$ tiles, let $P_0(n)$ and $P_1(n)$ be the chances of emptying the bag from $0$ or $1$ tile held with $n$ in the bag. Then $P_0(n)=P_1(n-1)$ and
$$\begin{aligned}P_1(n)&=\tfrac1nP_0(n-1)+\tfrac{n-1}n\cdot\tfrac2{n-1}P_1(n-2)\\&=\tfrac1nP_1(n-2)+\tfrac2nP_1(n-2)\\&=\tfrac3nP_1(n-2),\end{aligned}$$
where from $2$ held the next draw must match. With $P_1(1)=1$: $P_1(11)=\frac3{11}\cdot\frac39\cdot\frac37\cdot\frac35\cdot\frac33\cdot1=\frac{9}{385}$, and $p+q=\boxed{394}$.`
    },
    "e-cond": {
      kind: "example",
      title: "How long a win takes",
      answer: "8/3",
      problem: String.raw`A fair walk on $0,1,2,3$ starts at $1$ and stops at $0$ or $3$; reaching $3$ is a win. What is the expected duration of a win?`,
      solution: String.raw`__Win probabilities.__ By {{ref:ruin}}, $w_1=\frac13$ and $w_2=\frac23$.

__The payoff.__ By {{ref:condtime}}, $h_1=w_1+\frac12h_2+\frac12h_0$ and $h_2=w_2+\frac12h_1+\frac12h_3$, with $h_0=h_3=0$:
$$h_1=\tfrac13+\tfrac12h_2,\qquad h_2=\tfrac23+\tfrac12h_1.$$
So $h_1=\frac13+\frac13+\frac14h_1$ and $h_1=\frac89$. The answer is $\frac{h_1}{w_1}=\boxed{\frac83}$. Dividing $E[T]=2$ by $\frac13$ would give $6$.`
    },
    "e-ruin": {
      kind: "example",
      title: "A favorable walk",
      answer: "4/5",
      problem: String.raw`A walk on $0,1,2,3,4$ starts at $2$, steps up with probability $\frac23$ and down with probability $\frac13$, and stops at $0$ or $4$. What is the probability of reaching $4$?`,
      solution: String.raw`By {{ref:ruin}} with $r=\frac12$: $w_2=\dfrac{1-\frac14}{1-\frac1{16}}=\boxed{\frac45}$.`
    },
    "c-fair": {
      kind: "checkpoint",
      answer: "21",
      q: String.raw`A fair walk on $0,1,\dots,10$ starts at $3$. What is the expected time to reach $0$ or $10$?`,
      solution: String.raw`$3\cdot7=\boxed{21}$ by {{ref:ruin}}.`
    },
    "p-condfair": {
      kind: "practice",
      title: "The duration of a rare win",
      answer: "5",
      problem: String.raw`A fair walk on $0,1,2,3,4$ starts at $1$ and stops at $0$ or $4$. Given that it reaches $4$, what is the expected time?`,
      solution: String.raw`Here $w_i=\frac i4$. By {{ref:condtime}}, $h_i=\frac i4+\frac12h_{i-1}+\frac12h_{i+1}$ with $h_0=h_4=0$. Try $h_i=ai^3+bi$: the second difference of $i^3$ is $6i$, so $\frac12(h_{i-1}+h_{i+1})-h_i=3ai$, and the equation asks $3ai=-\frac i4$, $a=-\frac1{12}$. Then $h_4=0$ gives $b=\frac43$. So $h_1=\frac54$ and $E[T\mid\text{win}]=\frac{5/4}{1/4}=\boxed5$.`
    },
    "p-lehigh20": {
      kind: "practice", slug: "2020-lehigh-math-contest-29",
      answer: "256/257", prompt: "Enter the probability.",
      solution: String.raw`Number the rope from $0$ at the backward end to $16$ at the forward end. The walker starts at $8$, steps up with probability $p=\frac23$ and down with $q=\frac13$. In {{ref:ruin}} take $r=\frac qp=\frac12$, $i=8$ and $N=16$. The denominator is a difference of squares:
$$w_8=\frac{1-r^8}{1-r^{16}}=\frac1{1+r^8}=\frac1{1+\frac1{256}}=\boxed{\frac{256}{257}}.$$
A small advantage at each step is almost certain to win over a long distance: a fair walker would have $\frac12$.`
    },
    "p-cmimc21b": {
      kind: "practice",
      slug: "2021-cmimc-combinatorics-and-computer-science-division-2-5",
      answer: "20/41",
      solution: String.raw`Each flip moves the same amount either way with probability $\frac12$, so Bill's expected money stays $20$ after every flip. The amounts are whole numbers and the game ends within a bounded number of flips with positive probability from any position (the poorer player can win repeatedly, doubling each time, until the other is out), so it ends with probability $1$, with Bill holding $41$ or $0$. Then $41\,P(\text{Bill wins})=20$, so $P=\boxed{\frac{20}{41}}$.`
    },
    "e-reroll": {
      kind: "example",
      title: "One paid reroll",
      answer: "23/6",
      problem: String.raw`You roll a fair die and may keep the roll, or pay $1$ to roll once more and keep the new roll. What is the value of the game, played well?`,
      solution: String.raw`A reroll is worth $\frac72-1=\frac52$. By {{ref:backward}}, keep a roll exactly when it beats $\frac52$, that is, a $3$ or more. The value is
$$\frac{3+4+5+6}6+\frac26\cdot\frac52=3+\frac56=\boxed{\frac{23}6}.$$`
    },
    "c-cost": {
      kind: "checkpoint",
      answer: "11/3",
      q: String.raw`In {{ref:e-reroll}}, the reroll costs $\frac32$. What is the value of the game?`,
      solution: String.raw`A reroll is worth $2$, so keeping a $2$ ties with rerolling, and either choice gives $\frac{2+3+4+5+6}6+\frac16\cdot2=\boxed{\frac{11}3}$.`
    },
    "e-three": {
      kind: "example",
      title: "Three tries",
      answer: "14/3",
      problem: String.raw`You may roll a die up to three times, stopping whenever you like; you keep the last roll. What is the value of the game, played well, and what does the greedy rule "stop when the roll beats one more roll" give?`,
      solution: String.raw`__Backwards.__ With one roll left the value is $\frac72$. With two left, keep $4,5,6$: $\frac{4+5+6}6+\frac36\cdot\frac72=\frac{17}4$. With three, keep $5,6$: $\frac{5+6}6+\frac46\cdot\frac{17}4=\boxed{\frac{14}3}$.

__Greedy.__ The greedy rule keeps a first roll of $4$, since $4>\frac72$, and gets $\frac{4+5+6}6+\frac36\cdot\frac{17}4=\frac{37}8<\frac{14}3$. It forgets that rerolling keeps the option to reroll again.`
    },
    "e-cmimc17": {
      kind: "example",
      slug: "2017-cmimc-combinatorics-6",
      answer: "33/4",
      solution: String.raw`__One large die.__ If one die shows $4$, reroll the other until it shows $3$ or $4$: with $x$ the value of holding $4$ and $1$ or $2$, $x=\frac{2x+12+16}4-2$, so $x=10$, better than $4$ or $8$. If one die shows $3$ and the other $1$ or $2$, reroll the small one: $y=\frac{2y+9+12}4-2$ gives $y=\frac{13}2$. A $3$ and a $3$, or larger, are kept ($9$, $12$, $16$).

__Both small.__ With both dice at most $2$, reroll one: $u=\dfrac{u+u+\frac{13}2+10}4-2$ gives $u=\frac{17}4$, better than the $4$ of a pair of $2$'s.

__Check and average.__ Each value is at least every alternative, so by {{ref:backward}} (with no horizon, the same equations have these as the only bounded solution) the policy is optimal. Over the $16$ first rolls,
$$\begin{aligned}&\frac{4\cdot\frac{17}4+4\cdot\frac{13}2+4\cdot10+9+2\cdot12+16}{16}\\&\quad=\frac{132}{16}=\boxed{\frac{33}4}.\end{aligned}$$`
    },
    "p-greedy": {
      kind: "practice",
      title: "Two tries",
      answer: "17/4",
      problem: String.raw`You may roll a die once or twice and keep the last roll. What is the value of the game, played well?`,
      solution: String.raw`Keep a first roll of $4$ or more: $\frac{4+5+6}6+\frac36\cdot\frac72=\boxed{\frac{17}4}$, as in {{ref:e-three}}.`
    },
    "p-hmmt20": {
      kind: "practice",
      slug: "2020-hmmt-november-theme-7",
      answer: "451",
      solution: String.raw`For positive $a_1$ the minimum of the polynomial is $M=a_3-\frac{a_2^2}{4a_1}$. Ana wants it small: a large $a_2$, a small $a_1$ and a small $a_3$. She makes the first and the last choice.

__Ana starts with $a_2=5$.__ Work backwards from each answer of Banana's.
- If Banana sets $a_1=4$, Ana's best is $a_3=1$, and $M=1-\frac{25}{16}=-\frac9{16}$.
- If Banana sets $a_1\le3$, Ana can set $a_3\le2$. The value is at most $1-\frac{25}{12}$ for $a_1=2$ or $3$, and $2-\frac{25}4$ for $a_1=1$. All are below $-1$.
- If Banana sets $a_3=c$, Ana sets $a_1=1$, or $a_1=2$ if $c=1$. The value is at most $4-\frac{25}4=-\frac94$.

So Banana answers $a_1=4$, and this start gives $M=-\frac9{16}$.

__Every other start is worse for Ana,__ because Banana can keep $M$ positive.
- If Ana sets $a_2\le4$, Banana sets $a_1=5$, and $M\ge1-\frac{16}{20}>0$.
- If Ana sets $a_1$, Banana sets $a_2=1$, or $a_2=2$ if $a_1=1$. In the first case $M\ge2-\frac18$, and in the second $M\ge3-1$.
- If Ana sets $a_3$, Banana sets $a_2=1$, or $a_2=2$ if $a_3=1$. In the first case $M\ge2-\frac14$, and in the second $a_1\ge3$ and $M\ge1-\frac13$.

With best play the polynomial is $4x^2+5x+1$, and $100a_1+10a_2+a_3=\boxed{451}$.`
    },
    "p-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-combinatorics-5",
      answer: "1023",
      solution: String.raw`Try small numbers. One assassin is safe. Of two, the first kills the second. Of three, the first does nothing: after a kill, the third would move next and kill the first. So $1$ and $3$ are __stable__ numbers, at which nobody kills. At $2$ somebody does.

__Claim.__ If $b$ is stable, then $b+1,b+2,\dots,2b$ are not stable, and from each of them the game goes down to $b$. The next stable number is $2b+1$.

Take $b+t$ assassins, numbered from the one who is about to move, with $1\le t\le b+1$. Suppose the claim is known for smaller numbers.

__For $t\le b$__ assassin $1$ can kill assassin $2$. That leaves $b+t-1$, with assassin $3$ to move and assassin $1$ last in line. The game then goes down to $b$: the assassins $4,6,\dots,2t$ are killed, the second, fourth and later ones in the new line. Since $2t\le b+t$, all of these are in line before assassin $1$. So assassin $1$ survives, and must kill.

__For $t=b+1$__ there are $2b+1$ assassins. If assassin $1$ killed assassin $2$, then $2b$ would be left, and the game would go down to $b$ by killing every second one in the new line $3,4,\dots,2b+1,1$. The last of those is assassin $1$. So assassin $1$ must do nothing. The next assassin is in the same situation, so nobody kills, and $2b+1$ is stable.

The stable numbers are $1,3,7,15,\dots$, one less than the powers of $2$. From $2023$ the game goes down to the largest stable number that is at most $2023$, which is $2^{10}-1=\boxed{1023}$.`
    },
    "p-minimax": {
      kind: "practice",
      title: "A coin or an opponent",
      answer: "1",
      problem: String.raw`You choose row $1$ or row $2$; then a column is chosen, and you receive an amount that depends on both. Row $1$ pays $3$ in column $1$ and $0$ in column $2$; row $2$ pays $1$ and $2$. If an opponent who sees your row chooses the column, what can you guarantee? (If the column were chosen by a fair coin, both rows would average $\frac32$.)`,
      solution: String.raw`Against an opponent the average becomes a minimum: row $1$ guarantees $0$ and row $2$ guarantees $1$. So you choose row $2$ and guarantee $\boxed1$.`
    },
    "e-lab": {
      kind: "example",
      title: "More reward, more time",
      answer: "2",
      problem: String.raw`Option $A$ flips a fair coin until the first head and then pays $6$; option $B$ pays $4$ after one step. Each step costs $c$. For which $c$ is $A$ better in expected reward minus cost? What is the threshold?`,
      solution: String.raw`Option $A$ takes $2$ steps on average, so its value is $6-2c$; option $B$ is worth $4-c$. $A$ is better exactly when $6-2c>4-c$, that is, $c<\boxed2$.

The objective matters. Without a cost, $A$ is better. If instead the goal is to receive at least $5$ within $3$ steps, $A$ succeeds with probability $\frac78$ and $B$ never does; if it is to receive something within $1$ step, $B$ always succeeds and $A$ only half the time.`
    },
    "c-lab": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Two games both pay $10$ on average. Game $A$ pays $10$ for certain; game $B$ pays $0$ or $20$ with equal chances. You need at least $15$. Which do you choose?`,
      choices: [String.raw`$A$, since its expected reward is as large and it has no variance`, String.raw`$B$, since only $B$ can reach $15$`, String.raw`Either, since the expected rewards are equal`, String.raw`Neither, since neither has mean $15$`],
      solution: String.raw`(B). The objective is the probability of reaching $15$: $\frac12$ for $B$ and $0$ for $A$. Equal means do not decide it.`
    },
    "p-smt12": {
      kind: "practice", slug: "2012-smt-advanced-6",
      answer: "2/11", prompt: "Enter the probability.",
      solution: String.raw`__The states.__ As long as the ants have not met, they are at opposite vertices (state $O$) or at adjacent ones (state $A$). Let $u$ and $v$ be the probabilities that they meet on an edge from these states. The start is $O$. Each move gives $16$ equally likely pairs of choices.

__From $O$.__ Both ants have the same four neighbors, which form a square. The second ant goes to the vertex chosen by the first with probability $\frac14$ (they meet at a vertex), to the opposite one with probability $\frac14$, and to one of the two adjacent ones with probability $\frac12$. They cannot meet on an edge in this move. So
$$u=\tfrac14u+\tfrac12v,\qquad\text{that is,}\qquad u=\tfrac23v.$$

__From $A$.__ Let the ants be at $P$ and $Q$, and let $R$ and $R'$ be the two vertices that are adjacent to both; they are opposite each other. The first ant goes to $Q$, to the vertex opposite $Q$, to $R$ or to $R'$, and the second to $P$, to the vertex opposite $P$, to $R$ or to $R'$.

- They meet on the edge $PQ$ in $1$ of the $16$ cases.
- They meet at $R$ or at $R'$ in $2$ cases.
- They end at opposite vertices only when one goes to $R$ and the other to $R'$: $2$ cases.
- The other $11$ cases leave them at adjacent vertices.

So $v=\frac1{16}+\frac2{16}u+\frac{11}{16}v$, that is, $5v=1+2u$.

With $v=\frac32u$ this gives $\frac{15}2u=1+2u$, so $u=\boxed{\frac2{11}}$.`
    },
    "p-mbmt24": {
      kind: "practice",
      slug: "2024-mbmt-upper-counting-7",
      answer: "23",
      solution: String.raw`Here the objective is the probability of one event, so write it as a function of $x$. The sum is $24$ when the first die shows $a$ and the second $24-a$. Since $a\le20$, the second die must show at least $4$, and it can show at most $23$. So the number of good pairs is $x-3$ for $4\le x\le23$, and $20$ for $x\ge23$. The probability is
$$\begin{gathered}\frac{x-3}{20x}=\frac1{20}\left(1-\frac3x\right)\quad(4\le x\le23),\\\frac{20}{20x}=\frac1x\quad(x\ge23).\end{gathered}$$
The first expression increases with $x$ and the second decreases, so the best choice is $x=\boxed{23}$. More faces help while they add good pairs, and after that they only spread the probability out.`
    },
    "p-lab": {
      kind: "practice",
      title: "A threshold for waiting",
      answer: "9/5",
      problem: String.raw`Option $A$ rolls a fair die until a $6$ appears and then pays $12$; option $B$ pays $3$ at once (one step). Each step costs $c$. Find the value of $c$ at which the two are equally good in expected reward minus cost.`,
      solution: String.raw`Option $A$ takes $6$ steps on average: value $12-6c$. Option $B$: $3-c$. They tie when $12-6c=3-c$, at $c=\boxed{\frac95}$.`
    },
    "e-chords": {
      kind: "example",
      title: "Five random chords",
      answer: "28/3",
      problem: String.raw`Five chords are drawn in a disk, each joining two independent uniformly random points of the circle. What is the expected number of regions?`,
      solution: String.raw`With probability $1$ the ten endpoints are distinct and no three chords meet at a point. Each of the $\binom52=10$ pairs of chords crosses with probability $\frac13$, so the expected number of crossings is $\frac{10}3$. By {{ref:chords}}, the expected number of regions is $1+5+\frac{10}3=\boxed{\frac{28}3}$. One outcome is drawn in {{ref:fig:chords}}.

{{fig:chords}}`
    },
    "p-nocross": {
      kind: "practice",
      title: "No crossing at all",
      answer: "1/3",
      problem: String.raw`Three chords are drawn in a disk, each joining two independent uniformly random points of the circle. What is the probability that no two of them cross? Compare it with $\left(\frac23\right)^3$.`,
      solution: String.raw`Given the six endpoints, all $5\cdot3\cdot1=15$ ways to pair them are equally likely ({{ref:fig:p-nocross}}). Count the pairings without a crossing. Label the endpoints $1,\dots,6$ around the circle. The partner of $1$ must leave an even number of points on each side, so it is $2$, $4$ or $6$.

- Partner $2$ or $6$: the other four points are on one side and have $2$ pairings without a crossing. That is $2+2=4$.
- Partner $4$: two points on each side, paired in $1$ way.

So $5$ of the $15$ pairings have no crossing, and the probability is $\boxed{\frac13}$. It is larger than $\left(\frac23\right)^3=\frac8{27}$, because the three pairs of chords share chords and their crossings are not independent. The mean number of crossings, $3\cdot\frac13=1$, needs no independence.

{{fig:p-nocross}}`
    },
    "p-hmmt19": {
      kind: "practice",
      slug: "2019-hmmt-november-theme-10",
      answer: "7+13pi/3",
      solution: String.raw`The count of regions by chords works one dimension higher. Add the planes that meet the ball one at a time. A new plane cuts the ball in a disk, and the earlier planes cut that disk into some regions. Each region of the disk splits one piece in two. By {{ref:chords}}, the disk has $1$ region, plus $1$ for each earlier plane that meets it in a chord, plus $1$ for each crossing point of two such chords. Adding over all the planes counts each line in which two planes meet and each point in which three planes meet once, when its last plane arrives. So
$$\text{pieces}=1+(\text{planes})+(\text{lines})+(\text{points}),$$
where only those that pass through the inside of the ball count. (At most one plane of each of the three directions passes through any point, so no point is counted more than once.)

The radius is $1$, and the center is uniform in a unit cube. Take the expected values by linearity.
- __Planes.__ In each of the three directions the planes are $1$ apart and the ball has width $2$, so exactly $2$ planes meet it. That is $6$.
- __Lines.__ Look along the lines of one direction. They become the points with integer coordinates in a plane, and the ball becomes a disk of area $\pi$ in a random position. The expected number of such points in the disk is its area $\pi$. For three directions that is $3\pi$.
- __Points.__ In the same way the expected number of integer points in the ball is its volume $\frac{4\pi}3$.

The expected number of pieces is $1+6+3\pi+\frac{4\pi}3=\boxed{7+\frac{13\pi}3}$.`
    },
    "p-fifty": {
      kind: "practice",
      title: "More than fifty regions",
      answer: "15",
      problem: String.raw`A number $c$ of chords are drawn in a disk, each joining two independent uniformly random points of the circle. What is the least $c$ for which the expected number of regions is more than $50$?`,
      solution: String.raw`By {{ref:chords}} and linearity, the expected number of regions is $1+c+\frac13\binom c2=1+c+\frac{c(c-1)}6$, which increases with $c$. For $c=14$ it is $15+\frac{182}6=45\frac13$, and for $c=15$ it is $16+35=51$. So the least $c$ is $\boxed{15}$.`
    },
    "c-concur": {
      kind: "checkpoint",
      answer: "6",
      q: String.raw`Three diameters of a disk are drawn. How many regions are there, and how many does $1+c+(\text{crossing pairs})$ wrongly predict?`,
      solution: String.raw`Add the diameters one at a time: the first makes $2$ regions; the second crosses it once and adds $2$; the third passes through that same point, is cut into $2$ pieces, and adds $2$. There are $\boxed6$ regions. Counting crossing pairs predicts $1+3+3=7$, and counting crossing points predicts $1+3+1=5$; the right count adds, for each point, the number of chords through it minus $1$ ({{ref:fig:diameters}}).

{{fig:diameters}}`
    },
    "p-visits": {
      kind: "practice",
      title: "Visits before the end",
      answer: "1/2",
      problem: String.raw`A walker on the points $0,1,2,3,4$ of a line moves each second one step left or right, each with probability $\frac12$, and stops at $0$ or $4$. Starting from $1$, what is the expected number of seconds at which the walker stands at $3$?`,
      solution: String.raw`Let $v_1,v_2,v_3$ be the expected numbers of visits to $1,2,3$, counting the start. A visit to a point is either the start or an arrival from a neighbor that is not a stopping point:
$$v_1=1+\tfrac12v_2,\qquad v_2=\tfrac12v_1+\tfrac12v_3,\qquad v_3=\tfrac12v_2.$$
Put the first and third into the second: $v_2=\frac12+\frac14v_2+\frac14v_2$, so $v_2=1$, and then $v_1=\frac32$ and $v_3=\boxed{\frac12}$.

These are the entries of the row of $1$ in $(I-Q)^{-1}$. Their sum $\frac32+1+\frac12=3$ is the expected time to stop, which agrees with $k(m-k)=1\cdot3$ for the fair walk.`
    },
    "p-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-november-theme-8",
      answer: "70",
      solution: String.raw`Every square has $14$ squares that lead to it and leads to $14$, each with probability $\frac1{14}$. So the probabilities of arriving at a square add up to $1$, and {{ref:visits}} applies to the $64$ squares: from any square, the expected time to return to it is $64$.

__From the row or column of the target.__ Start at the target corner itself. The first move goes to a square in its row or column, and by symmetry the expected time $h$ from there to the target is the same for all $14$ of them. So $64=1+h$, and $h=63$.

__From the start.__ The lower left corner shares no row or column with the target. From any such square, one move along the row and one along the column reach the target's row or column, $2$ of the $14$ moves. The other $12$ lead to squares of the same kind. So the expected time to reach the row or column of the target is $\frac{14}2=7$, and then $63$ more are needed.

The expected time is $7+63=\boxed{70}$ minutes.`
    },
    "p-pointer": {
      kind: "practice",
      title: "A pointer that comes back",
      answer: "10",
      problem: String.raw`A pointer stands at one of $10$ marks on a circle. Each second it moves clockwise, by one mark with probability $\frac13$ and by two marks with probability $\frac23$. What is the expected time until it first stands again at the mark where it started?`,
      solution: String.raw`The pointer can get from every mark to every other, using steps of one mark. A mark is entered from the mark one before it with probability $\frac13$ and from the mark two before it with probability $\frac23$, so the probabilities of arriving at it add up to $1$. By {{ref:visits}}, the expected return time is the number of marks, $\boxed{10}$. The probabilities $\frac13$ and $\frac23$ do not matter.

A check on the answer: the pointer moves $\frac53$ marks per second on average, so it goes around in about $6$ seconds. It jumps over the starting mark in some rounds, which is why the return takes longer than one round.`
    },
    "e-visits": {
      kind: "example",
      title: "Returning to a corner",
      answer: "8",
      problem: String.raw`A walker on the corners of a cube moves each second along a random edge. What is the expected time to return to the starting corner?`,
      solution: String.raw`Each corner can be reached from each other, and each corner is entered from its $3$ neighbors with probability $\frac13$ each, so the probabilities of arriving at it add up to $1$. By {{ref:visits}}, the expected return time is the number of corners, $\boxed8$.

{{fig:cube}}`
    },
    "e-pumac25": {
      kind: "example",
      slug: "2025-pumac-division-a-combinatorics-4",
      answer: "8",
      solution: String.raw`__The state.__ All the socks can be paired exactly when each color has appeared an even number of times. So track the three parities, a corner of the cube in {{ref:fig:cube}}, starting at $000$; we stop at the first return to $000$ after at least one pack.

__The steps.__ A pack of $2025$ socks has an odd total, and adds its own parity word to the state. Each word with an odd number of $1$'s has positive probability, and every state can be reached from every other by toggling one color at a time. Each step adds a random word to the state, so the probabilities of arriving at a given state add up to $1$ (they are the probabilities of the $8$ words that lead there).

__The return.__ By {{ref:visits}}, the expected return time is the number of states, $\boxed8$. Nothing else about the probabilities matters.`
    },
    "e-arml": {
      kind: "example",
      slug: "2014-arml-local-individual-9",
      answer: "91/128",
      solution: String.raw`__The state.__ Only the number $h$ of heads matters, and the game is won at $h=0$ or $h=4$.

__Last round.__ With $h=1$ or $3$, reflip the odd coin: win with probability $\frac12$. With $h=2$, reflip two matching coins: $\frac14$.

__Second round.__ With $h=1$: reflip the odd coin; win at once with probability $\frac12$, else still $h=1$, worth $\frac12$: total $\frac34$. With $h=2$: reflip both heads; both tails wins ($\frac14$), one head leaves $h=1$ ($\frac12$, worth $\frac12$), two heads leave $h=2$ ($\frac14$, worth $\frac14$): total $\frac14+\frac14+\frac1{16}=\frac9{16}$. Checking the other reflips by {{ref:backward}} gives nothing better.

__First round.__ The flips give $h=0,4$ with probability $\frac2{16}$, $h=1,3$ with $\frac8{16}$, $h=2$ with $\frac6{16}$:
$$\frac2{16}+\frac8{16}\cdot\frac34+\frac6{16}\cdot\frac9{16}=\frac{182}{256}=\boxed{\frac{91}{128}}.$$`
    },
    "c-cards": {
      kind: "checkpoint",
      answer: "17/6",
      q: String.raw`A deck of $2$ red and $2$ black cards is shuffled, and before each card is turned you guess its color. Guessing the majority color of the cards left (either when tied), what is the expected number of correct guesses?`,
      solution: String.raw`Let $g(r,b)$ be the expected number correct from $r$ red and $b$ black left. $g(1,1)=\frac12+1=\frac32$, since after the first card the last is known. $g(2,1)=\frac23\bigl(1+g(1,1)\bigr)+\frac13g(2,0)=\frac23\cdot\frac52+\frac23=\frac73$. Then $g(2,2)=\frac12\bigl(1+g(1,2)\bigr)+\frac12g(2,1)=\frac12+\frac73=\boxed{\frac{17}6}$. The guesses do not change the deck, so each is chosen card by card.`
    },
    "e-redblack": {
      kind: "example",
      title: "Stopping a red and black game",
      answer: "2/3",
      problem: String.raw`A deck of $2$ red and $2$ black cards is shuffled. You turn cards one at a time, winning $1$ for each red and losing $1$ for each black, and you may stop before any card. What is the value of the game, played well?`,
      solution: String.raw`__The state.__ By {{ref:posterior}}, the numbers $(r,b)$ of red and black cards left are the state. Let $V(r,b)$ be its value; $V(r,0)=r$ and $V(0,b)=0$ (stop at once).

__Backwards.__ $V(1,1)=\max\bigl(0,\frac12(1+0)+\frac12(-1+1)\bigr)=\frac12$. $V(1,2)=\max\bigl(0,\frac13+\frac23(-1+\frac12)\bigr)=0$. $V(2,1)=\frac23\bigl(1+\frac12\bigr)+\frac13(-1+2)=\frac43$. Then
$$V(2,2)=\max\Bigl(0,\tfrac12(1+0)+\tfrac12\bigl(-1+\tfrac43\bigr)\Bigr)=\boxed{\frac23}.$$
Here stopping is an action that changes what we receive, unlike a guess, and it turns a fair deck into a game worth $\frac23$.`
    },
    "p-coin": {
      kind: "practice",
      answer: "71/8", prompt: "Enter the value in dollars.",
      problem: String.raw`One of two coins is chosen at random and given to you. One is fair, and the other has heads on both sides. You may flip the coin as many times as you like, paying $1$ dollar for each flip, and stop whenever you like. Then you say which coin it is, and you receive $12$ dollars if you are right. What is the value of the game, in dollars, played well?`,
      solution: String.raw`__The state.__ One tail shows that the coin is fair, and then we stop and receive $12$. Otherwise only heads have appeared, and the state is their number $n$. The coins give $n$ heads with probabilities $\frac1{2^n}$ and $1$, so the probability that the coin is the two-headed one is $\frac{2^n}{2^n+1}$. By {{ref:posterior}} the best action depends only on $n$. Let $V_n$ be the value from here on, not counting what has been paid.

__Stopping__ is worth $s_n=12\cdot\frac{2^n}{2^n+1}$:
$$\begin{gathered}s_0=6,\quad s_1=8,\quad s_2=\tfrac{48}5,\\s_3=\tfrac{32}3,\quad s_4=\tfrac{192}{17}.\end{gathered}$$

__Flipping__ costs $1$. The next flip is a tail with probability $t_n=\frac12\cdot\frac1{2^n+1}$, so flipping is worth $-1+12t_n+(1-t_n)V_{n+1}$.

__Where to start.__ No plan can ever be worth more than $12$. For $n\ge4$, $s_n\ge\frac{192}{17}>11$, and one more flip costs $1$, so stopping is best: $V_n=s_n$. Now go backward.

- $n=3$: $t_3=\frac1{18}$, and flipping is worth $-1+\frac{12}{18}+\frac{17}{18}\cdot\frac{192}{17}=\frac{31}3$. This is less than $s_3=\frac{32}3$, so stop: $V_3=\frac{32}3$.
- $n=2$: $t_2=\frac1{10}$, and flipping is worth $-1+\frac{12}{10}+\frac9{10}\cdot\frac{32}3=\frac{49}5$. This is more than $s_2=\frac{48}5$: $V_2=\frac{49}5$.
- $n=1$: $t_1=\frac16$, and flipping is worth $-1+2+\frac56\cdot\frac{49}5=\frac{55}6$, more than $8$: $V_1=\frac{55}6$.
- $n=0$: $t_0=\frac14$, and flipping is worth $-1+3+\frac34\cdot\frac{55}6=\frac{71}8$, more than $6$.

So flip until a tail appears, but at most three times. The value is $\boxed{\frac{71}8}$ dollars.`
    },
    "p-hmmt13": {
      kind: "practice",
      slug: "2013-hmmt-february-combinatorics-3",
      answer: "1/2^2012",
      hints: [String.raw`One red marble and one blue marble together give exactly one point. When can Merble get one of each?`],
      solution: String.raw`The state is the current score and the number of marbles still to come. The colors already seen say nothing about the later ones.

__A policy.__ Keep the first marble. Then pass until a marble of the other color appears, keep it, and pass on all the rest. The score is $3-2=1$, so this succeeds whenever both colors appear.

__No policy does better.__ If all the marbles are red, every possible score is a multiple of $3$. If all are blue, every possible score is $0$ or negative. Neither can be $1$, so every policy fails on these two sequences.

The probability of failure is $\frac2{2^{2013}}=\boxed{\frac1{2^{2012}}}$. The information that matters is only which color is still needed.`
    },
    "p-state": {
      kind: "practice",
      title: "A smaller deck",
      answer: "1/2",
      problem: String.raw`Play the game of {{ref:e-redblack}} with $1$ red and $1$ black card. What is its value?`,
      solution: String.raw`$V(1,1)=\boxed{\frac12}$: turn the first card; if it is black, turn the red one too (net $0$); if red, stop (net $1$).`
    },
    "r-couples": {
      kind: "practice",
      title: "Couples at a round table",
      answer: "10/9",
      problem: String.raw`Five couples sit at random around a round table of $10$ seats. What is the expected number of couples sitting side by side?`,
      solution: String.raw`Each person has $2$ neighbors among the $9$ others, so a couple sits together with probability $\frac29$. By {{ref:indicators}}, $5\cdot\frac29=\boxed{\frac{10}9}$. {{ref:fig:couples}} shows one seating.

{{fig:couples}}`
    },
    "r-var": {
      kind: "practice",
      title: "The variance of a die",
      answer: "35/12",
      problem: String.raw`A fair die is rolled. What is the variance of the number shown?`,
      solution: String.raw`$E[X^2]=\frac{91}6$ and $E[X]=\frac72$, so $\operatorname{Var}X=\frac{91}6-\frac{49}4=\boxed{\frac{35}{12}}$.`
    },
    "r-ruin": {
      kind: "practice",
      title: "An unfavorable walk",
      answer: "1/5",
      problem: String.raw`A walk on $0,1,2,3,4$ starts at $2$, steps up with probability $\frac13$, and stops at $0$ or $4$. What is the probability of reaching $4$?`,
      solution: String.raw`By {{ref:ruin}} with $r=2$: $w_2=\frac{1-4}{1-16}=\boxed{\frac15}$.`
    },
    "r-stop": {
      kind: "practice",
      title: "Rerolls at a price",
      answer: "9/2",
      problem: String.raw`You roll a fair die and may pay $\frac12$ to roll again, as often as you like; you keep the last roll. What is the value of the game, played well?`,
      solution: String.raw`If the value is $v$, a reroll is worth $v-\frac12$, so keep a roll exactly when it is at least $v-\frac12$. Try keeping $5$ and $6$: then $v=\frac{5+6}6+\frac46\left(v-\frac12\right)$, so $\frac v3=\frac32$ and $v=\frac92$. A reroll is then worth $4$: keeping $5$ and $6$ is right, and keeping a $4$ ties. The value is $\boxed{\frac92}$.`
    },
    "r-twelve": {
      kind: "practice",
      title: "A one then a two",
      answer: "36",
      problem: String.raw`A fair die is rolled until a $1$ is immediately followed by a $2$. What is the expected number of rolls?`,
      solution: String.raw`Let $e_0$ be the expected further rolls with no $1$ just rolled and $e_1$ just after a $1$. A $1$ keeps the progress, a $2$ finishes, anything else resets:
$$e_0=1+\tfrac16e_1+\tfrac56e_0,\qquad e_1=1+\tfrac16e_1+\tfrac46e_0.$$
The first gives $e_1=e_0-6$; then $\frac56e_1=1+\frac23e_0$ gives $\frac56e_0-5=1+\frac23e_0$, so $e_0=\boxed{36}$, less than the $42$ of {{ref:e-sixes}} because a miss on a second $1$ keeps the progress.`
    },
    "h-guess": {
      kind: "practice",
      title: "Guessing a larger deck",
      answer: "41/10",
      hints: [String.raw`Which smaller decks does the table $g(r,b)$ of {{ref:c-cards}} need before it reaches $r=b=3$?`],
      problem: String.raw`A deck of $3$ red and $3$ black cards is shuffled, and before each card is turned you guess its color, always guessing the majority of the cards left (either when tied). What is the expected number of correct guesses?`,
      solution: String.raw`With $g(r,0)=r$ and $g(r,b)=g(b,r)$: $g(1,1)=\frac32$, $g(2,1)=\frac73$, $g(2,2)=\frac{17}6$, $g(3,1)=\frac34\bigl(1+g(2,1)\bigr)+\frac14\cdot3=\frac{13}4$, $g(3,2)=\frac35\bigl(1+g(2,2)\bigr)+\frac25g(3,1)=\frac{23}{10}+\frac{13}{10}=\frac{18}5$, and
$$\begin{aligned}g(3,3)&=\tfrac12\bigl(1+g(2,3)\bigr)+\tfrac12g(3,2)\\&=\tfrac12+\tfrac{18}5=\boxed{\frac{41}{10}}.\end{aligned}$$
Guessing never changes the deck, so no guess is better than another in a tie, and majority guessing is optimal card by card.`
    },
    "h-redblack": {
      kind: "practice",
      title: "A larger red and black game",
      answer: "17/20",
      hints: [String.raw`What should the value depend on, and for which decks is it known without a decision?`],
      problem: String.raw`Play the game of {{ref:e-redblack}} with $3$ red and $3$ black cards. What is its value?`,
      solution: String.raw`By {{ref:backward}} over the states $(r,b)$, with $V(r,0)=r$ and $V(0,b)=0$: $V(1,1)=\frac12$, $V(1,2)=V(1,3)=0$, $V(2,1)=\frac43$, $V(2,2)=\frac23$, $V(2,3)=\frac15$, $V(3,1)=\frac94$, $V(3,2)=\frac32$, and
$$\begin{aligned}V(3,3)&=\tfrac12\bigl(1+V(2,3)\bigr)+\tfrac12\bigl(-1+V(3,2)\bigr)\\&=\tfrac12\cdot\tfrac65+\tfrac12\cdot\tfrac12=\boxed{\frac{17}{20}}.\end{aligned}$$
For instance $V(2,3)=\frac25\bigl(1+V(1,3)\bigr)+\frac35\bigl(-1+V(2,2)\bigr)=\frac25-\frac15=\frac15$.`
    },
    "h-cond": {
      kind: "practice",
      title: "Duration of a biased win",
      answer: "18/7",
      hints: [String.raw`Which probabilities must be known before the equations of {{ref:condtime}} can be written?`],
      problem: String.raw`A walk on $0,1,2,3$ starts at $1$, steps up with probability $\frac23$ and down with probability $\frac13$, and stops at $0$ or $3$. Given that it reaches $3$, what is the expected time?`,
      solution: String.raw`__Win probabilities.__ With $r=\frac12$, $w_1=\dfrac{1-\frac12}{1-\frac18}=\frac47$ and $w_2=\dfrac{1-\frac14}{\frac78}=\frac67$.

__The payoff.__ $h_1=\frac47+\frac23h_2$ and $h_2=\frac67+\frac13h_1$. Then $h_1=\frac47+\frac47+\frac29h_1$, so $\frac79h_1=\frac87$ and $h_1=\frac{72}{49}$. The answer is $\frac{72/49}{4/7}=\boxed{\frac{18}7}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-couples", "r-ruin", "r-stop", "r-twelve"] },
  challenge: { title: "Challenge Problems", items: ["h-guess", "h-redblack", "h-cond"] },
  marks: { hard: ["p-hmmt18", "p-hmmt19"] }
};
