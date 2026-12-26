// Combinatorics & Probability III · curriculum/packets/C3.8.md and tools/curriculum/verify/c3_08.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["combinatorics-3/C3.8"] = {
  title: "Advanced Graph-Based Counting and Discrete Structures",
  opening: {
    body: String.raw`Chapter C2.11 set up graphs, trees, matchings and round robins, counted walks with the adjacency matrix, and left the proof of Hall's theorem for this volume. Graph problems ask two different questions: does a structure exist, and how many are there? This chapter keeps them apart, and for existence it always gives two things: a bound that nothing can beat, and a construction that meets it.

{{item:e-open}}

{{item:c-open}}

A group of players with too few slots between them blocks a schedule even when every player alone is fine. Section 2 proves that such a group is the only obstruction. Section 1 counts walks by their first return, Section 3 (optional) codes trees by sequences, Section 4 counts colorings and proves two extremal theorems, Section 5 turns a sum of differences into cuts, and Section 6 (optional) decides which score lists a round robin can produce.

### What you need

- Graphs, degrees, trees and coloring (C2.11.1, C2.11.3, C2.11.4); planar graphs (C2.11.5).
- Walks and the adjacency matrix (C2.11.6); round robins (C2.11.8).
- Pigeonhole, and bounds met by a construction (C2.4).
- Inclusion and exclusion over forbidden cells (C3.2.1), selections on a circle (C3.4.4) and closed walks on a ring (C3.5.4).`
  },
  sections: {
    "C3.8.1": {
      body: String.raw`### First returns

A walk that starts and ends at a vertex $v$ may pass through $v$ in the middle. Split it at its first return.

:::theorem firstret | Splitting at the first return
Let $r_n$ be the number of walks of length $n$ from $v$ to $v$ (with $r_0=1$), and $f_n$ the number of those that do not visit $v$ between their ends (with $f_0=0$). Then $r_n=\sum_{k=1}^nf_kr_{n-k}$ for $n\ge1$, that is,
$$R(x)=\frac1{1-F(x)},\qquad F(x)=1-\frac1{R(x)}.$$
:::

__Proof.__ A closed walk of positive length has a unique first return, at some step $k$: the part up to it is counted by $f_k$, and the rest is any closed walk of length $n-k$. Conversely, a first-return walk followed by a closed walk is a closed walk whose first return is at the end of the first part. In series form, $R=1+FR$. $\square$

When $A$ is the adjacency matrix, $r_n=(A^n)_{vv}$, so the matrix power gives $R$ and the convolution recovers $F$: the walks that avoid $v$ in between are those that a matrix power alone cannot isolate. The same split restricts visits: walks with exactly $j$ returns to $v$ (counting the end) are counted by $F(x)^j$.

{{item:e-first}}

{{item:c-first}}

### Practice

{{item:p-k4}}

{{item:p-tworet}}

{{item:p-own-cube}}`
    },
    "C3.8.2": {
      body: String.raw`### Hall's theorem

Let a bipartite graph have applicants $A$ on one side and slots $B$ on the other. A __matching__ pairs some applicants with distinct eligible slots. For a set $S\subseteq A$, let $N(S)$ be the set of slots eligible for at least one member of $S$.

:::theorem hall | Hall's theorem
There is a matching that places every applicant if and only if $|N(S)|\ge|S|$ for every $S\subseteq A$.
:::

__Proof.__ If every applicant is placed, the members of $S$ occupy $|S|$ distinct slots of $N(S)$. Conversely, suppose the condition holds and take a matching $M$ of largest size; suppose an applicant $a$ is unplaced. Call a path from $a$ __alternating__ if its edges alternate between edges outside $M$ and edges of $M$. Let $S$ and $T$ be the applicants and slots reachable from $a$ by alternating paths. Every slot in $T$ is taken: otherwise the alternating path to it, with its edges switched in and out of $M$, would place one more applicant. Its partner is reachable one step further, so it lies in $S$. Conversely every applicant of $S$ other than $a$ was reached through its own slot, which is in $T$. So $M$ pairs $T$ with $S\setminus\{a\}$, and $|T|=|S|-1$. But every slot eligible for a member of $S$ is reachable, so $N(S)=T$ and $|N(S)|<|S|$, contradicting the condition. $\square$

:::corollary deficiency | The deficiency
The largest matching places $|A|-d$ applicants, where $d=\max_S\bigl(|S|-|N(S)|\bigr)$ over all $S\subseteq A$, including $S=\varnothing$.
:::

__Proof.__ Any matching leaves at least $|S|-|N(S)|$ members of $S$ unplaced, so at most $|A|-d$ are placed. Add $d$ new slots eligible for everyone; now every group gains $d$ slots and the condition of {{ref:hall}} holds, so everyone can be placed. Removing the $d$ new slots unplaces at most $d$ applicants. $\square$

The witness $S$ is part of the answer: it shows that nothing better is possible. Existence and counting are different questions. Hall's theorem says whether an assignment exists; the number of assignments needs a count, row by row or by inclusion and exclusion over forbidden cells, as in Chapter C3.2.

{{item:c-def}}

{{item:e-menage}}

### Practice

{{item:p-shift}}

{{item:p-witness}}

{{item:p-own-cards}}

{{item:p-cmimc19}}`
    },
    "C3.8.3": {
      body: String.raw`### Prüfer codes

__Cayley's formula__ says that there are $n^{n-2}$ trees on the labeled vertices $1,\dots,n$. A code proves it and counts trees by their degrees.

:::theorem pruefer | The Prüfer code
To code a tree on $\{1,\dots,n\}$ ($n\ge2$), repeatedly delete the leaf with the least label and record its neighbor, until two vertices remain. This gives a bijection from the trees to the sequences of length $n-2$ with entries in $\{1,\dots,n\}$, in which each vertex $v$ appears exactly $\deg v-1$ times.
:::

__Proof.__ A vertex is recorded once each time one of its neighbors is deleted while it remains; it is deleted itself only when it has become a leaf, or it is one of the last two, so it is recorded $\deg v-1$ times. In particular the leaves of the tree are the labels absent from the sequence. To decode, rebuild the deletions in order: the first deleted leaf is the least label absent from the whole sequence, joined to the first entry; remove that leaf from the labels and the first entry from the sequence, and repeat, each time taking the least remaining label that does not appear in the rest of the sequence. At the end join the two labels that remain. Each step is forced, so every sequence comes from exactly one tree, and the decoded graph has $n-1$ edges and no cycle. $\square$

:::corollary degrees | Trees with given degrees
The number of trees on $\{1,\dots,n\}$ with $\deg v=d_v$ for each $v$, where $\sum_v(d_v-1)=n-2$, is $\dfrac{(n-2)!}{\prod_v(d_v-1)!}$. In particular there are $n^{n-2}$ trees in all.
:::

__Proof.__ Count the sequences in which each $v$ appears $d_v-1$ times. $\square$

The code describes vertices, not edges. For a condition on an edge, symmetry works instead: each of the $n^{n-2}$ trees has $n-1$ edges, and the $\binom n2$ possible edges play equal roles, so each lies in $\frac{n-1}{\binom n2}n^{n-2}=2n^{n-3}$ trees.

{{item:e-degree}}

{{item:c-leaf}}

### Practice

{{item:p-bmt17}}

{{item:p-forbid}}

{{item:p-twodeg}}

{{item:r-deg}}`
    },
    "C3.8.4": {
      body: String.raw`### Colorings, Ramsey and Mantel

Let $P(G,k)$, the __chromatic polynomial__ of $G$, be the number of ways to color the vertices of $G$ with $k$ colors so that adjacent vertices differ. It is a polynomial in $k$: by {{ref:delcon}} and induction on the number of edges, since a graph with no edges has $P=k^n$. For an edge $e=uv$, $G-e$ deletes it and $G/e$ merges $u$ and $v$ into one vertex adjacent to all their neighbors.

:::theorem delcon | Deletion and contraction
$P(G,k)=P(G-e,k)-P(G/e,k)$. A loop makes $P=0$, and a repeated edge can be replaced by a single one. For the cycle of length $n\ge2$, $P(C_n,k)=(k-1)^n+(-1)^n(k-1)$.
:::

__Proof.__ The proper colorings of $G-e$ in which $u$ and $v$ differ are the proper colorings of $G$; those in which they agree are the proper colorings of $G/e$. A loop joins a vertex to itself, which can never differ from itself, and a second copy of an edge imposes the same condition twice. For the cycle, deleting an edge leaves a path, with $k(k-1)^{n-1}$ colorings, and contracting it leaves $C_{n-1}$; the formula holds for $n=2$ (two vertices joined twice: $k(k-1)$) and satisfies the recursion $P(C_n)=k(k-1)^{n-1}-P(C_{n-1})$. $\square$

{{item:e-wheel}}

{{item:c-cycle4}}

Counting edges answers a different question. A planar graph with $V\ge3$ vertices has at most $3V-6$ edges (C2.11.5), so a graph with more edges cannot be drawn without crossings: $K_5$ has $10>9$. A graph that meets the bound may still fail to be planar, and the edge count says nothing about how many colors it needs. A count rules a drawing out; it never certifies a drawing or a coloring.

{{item:c-planar}}

Now color edges instead. In any red and blue coloring of the edges of a complete graph, a __monochromatic triangle__ has all three edges one color.

:::theorem ramsey | Six people
Every red and blue coloring of the edges of $K_6$ has a monochromatic triangle, and some coloring of $K_5$ has none. So $R(3,3)=6$.
:::

__Proof.__ In $K_6$, a vertex $v$ has $5$ edges, so by pigeonhole three of them, to $a$, $b$, $c$, have one color, say red. If any of $ab$, $bc$, $ca$ is red, it makes a red triangle with $v$; if none is, $abc$ is a blue triangle. In $K_5$, color the edges of a pentagon red and its diagonals (a pentagram) blue: each color class is a $5$-cycle, which has no triangle ({{ref:fig:k5}}). $\square$

{{fig:k5}}

{{item:e-k5}}

:::theorem mantel | Mantel's theorem
A graph on $n$ vertices with no triangle has at most $\left\lfloor\frac{n^2}4\right\rfloor$ edges, and the complete bipartite graph with parts of sizes $\lfloor\frac n2\rfloor$ and $\lceil\frac n2\rceil$ attains it.
:::

__Proof.__ For an edge $uv$, no vertex is adjacent to both, so $\deg u+\deg v\le n$. Adding this over the $m$ edges, each vertex $w$ appears $\deg w$ times: $\sum_w(\deg w)^2\le nm$. By the inequality of the means, $\sum_w(\deg w)^2\ge\frac{(2m)^2}n$. So $\frac{4m^2}n\le nm$ and $m\le\frac{n^2}4$; since $m$ is a whole number, $m\le\left\lfloor\frac{n^2}4\right\rfloor$. The complete bipartite graph has no triangle (a triangle would need two of its vertices on the same side) and $\lfloor\frac n2\rfloor\lceil\frac n2\rceil=\left\lfloor\frac{n^2}4\right\rfloor$ edges. $\square$

For even $n$ nothing else attains the bound. Equality forces every inequality above to be an equality: all degrees are $\frac n2$. Take a vertex $u$ and its set $N$ of $\frac n2$ neighbors. No two vertices of $N$ are joined (with $u$ they would form a triangle), so each vertex of $N$ has all $\frac n2$ of its neighbors among the $\frac n2$ vertices outside $N$, that is, it is joined to all of them. Then each vertex outside $N$ already has its $\frac n2$ neighbors in $N$, and the graph is complete bipartite.

{{item:c-mantel}}

{{item:e-cmimc20}}

### Practice

{{item:p-goodman}}

{{item:p-c6}}

{{item:p-own-complement}}`
    },
    "C3.8.5": {
      body: String.raw`### Sums of differences as cuts

Label the vertices of a graph with $1,\dots,n$ and let $M$ be the sum of $|a-b|$ over the edges. For $1\le k\le n-1$, let $S_k$ be the set of vertices with the $k$ largest labels and $c_k$ the number of edges between $S_k$ and the rest: a __cut__.

:::theorem threshold | Differences as thresholds
$M=c_1+c_2+\cdots+c_{n-1}$.
:::

__Proof.__ An edge with labels $i<j$ joins a vertex of $S_k$ to a vertex outside it exactly when $i\le n-k<j$, that is, for $j-i$ values of $k$. So the edge contributes $j-i=|a-b|$ to the sum of the cuts. $\square$

So any upper bound on the cuts bounds $M$: $c_k$ is at most the number of edges, at most the sum of the $k$ largest degrees, at most the sum of the $n-k$ largest (since the cut of a set is the cut of its complement), and at most what the structure of the graph allows. To show that the bound is the maximum, exhibit one labeling whose sets $S_1\subset S_2\subset\cdots$ attain every bound at once. Bounds that are attained separately by sets that are not nested may not be attainable together.

{{item:e-path4}}

{{item:c-cycle}}

{{item:e-grid23}}

{{item:e-aime26}}

### Practice

{{item:p-star}}

{{item:p-cycle6}}

{{item:p-path6}}`
    },
    "C3.8.6": {
      body: String.raw`### Score sequences

In a __round robin__ every two of $n$ players play once and there are no ties. The __score__ of a player is the number of games won. Which lists of scores can occur?

:::theorem landau | Landau's theorem
A list $s_1\le s_2\le\cdots\le s_n$ of nonnegative integers is the score list of a round robin if and only if
$$\begin{aligned}s_1+\cdots+s_k&\ge\binom k2\quad(1\le k\le n),\\s_1+\cdots+s_n&=\binom n2.\end{aligned}$$
:::

__Proof.__ The conditions are necessary: the $k$ weakest players won at least the $\binom k2$ games among themselves, and every game has one winner. For sufficiency, give player $i$ exactly $s_i$ __winner slots__, and let a game between $i$ and $j$ be eligible for the slots of $i$ and of $j$. Assigning each game to an eligible slot, all slots different, is a round robin with the right scores (the owner of the slot wins). Apply {{ref:hall}} with the games as applicants. A set $X$ of games involves some set $P$ of players, so $|X|\le\binom{|P|}2$, while the eligible slots number $\sum_{i\in P}s_i$, which is at least the sum of the $|P|$ smallest scores, hence at least $\binom{|P|}2\ge|X|$. So every game gets a slot, and since there are exactly $\binom n2$ slots, every slot is used. $\square$

{{item:e-scores5}}

{{item:c-landau}}

The winner slots model a round robin, where every pair plays once. In a knockout bracket, who plays whom depends on earlier results, and the slot model answers the wrong question; there the structure of the rounds must be followed.

{{item:c-bracket}}

### Practice

{{item:p-top4}}

{{item:p-tie}}

{{item:h-scores6}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- __First returns.__ Closed walks are sequences of first returns, $R=\frac1{1-F}$; a matrix power gives $R$, and $F$ follows.
- __Hall.__ Everyone can be placed exactly when no group is short of slots; the worst shortfall is the number left out, and the group that shows it is the certificate.
- __Trees.__ The Prüfer code proves Cayley's formula and counts trees by degrees; conditions on edges go by symmetry.
- __Colorings and extremes.__ Deletion and contraction count proper colorings; $R(3,3)=6$ by pigeonhole at a vertex; Mantel's bound by adding degrees over each edge.
- __Cuts.__ A sum of label differences is a sum of threshold cuts: bound every cut, then find one nested family that meets every bound.
- __Round robins.__ Landau's inequalities decide score lists, proved with winner slots and Hall.

### Signals to look for

- Closed walks from a vertex, or returns to it: split at the first return, $R=\frac1{1-F}$.
- Everyone placed in a distinct eligible slot: Hall's condition, and for the largest matching, the worst shortfall.
- Labeled trees, or trees with given degrees: the Prüfer code.
- Proper colorings to count, or a triangle that must appear: deletion and contraction, or pigeonhole at a vertex.
- A sum of $|a-b|$ over the edges of a labeling: a sum of threshold cuts.
- A list of round-robin scores: Landau's inequalities on the $k$ weakest players.

### Where this goes next

Chapter C3.10 changes the objective from feasibility to the expected number of wins, and Chapter C3.11 combines a graph condition with symmetry.

### Reference cards

- [[walk-counting-dp]] Counting walks in a graph.
- [[halls-marriage]] Matchings when no group is short of slots.
- [[cayleys-formula]] Counting labeled trees.
- [[graph-coloring]] Proper colorings of a graph.
- [[turans-theorem]] The most edges with no triangle, and beyond.
- [[landaus-theorem]] Which lists of wins a round robin can have.
- [[round-robin-tournaments]] Wins and scores in a round robin.`
  },
  items: {
    "e-open": {
      kind: "example",
      title: "Five players, five slots",
      answer: "4",
      problem: String.raw`Five players are to be scheduled into five slots, one player per slot. Player $1$ can use slots $\{1,2\}$, player $2$ slots $\{2,3\}$, player $3$ slots $\{1,3\}$, player $4$ slots $\{1,2,3\}$ and player $5$ slots $\{4,5\}$. Every player has an eligible slot. What is the largest number of players that can be scheduled?`,
      solution: String.raw`__An obstruction.__ Players $1,2,3,4$ can use only slots $1,2,3$ between them, so at most $3$ of them are scheduled, and at most $3+1=4$ players in all ({{ref:fig:slots}}).

__A schedule.__ Players $1,2,3$ in slots $1,2,3$ and player $5$ in slot $4$: $\boxed4$ players. The group $\{1,2,3,4\}$ is the certificate that $5$ is impossible.

{{fig:slots}}`
    },
    "c-open": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`In {{ref:e-open}}, player $5$ is now allowed only slot $3$. How many players can be scheduled?`,
      solution: String.raw`All five players now share slots $1,2,3$, so at most $\boxed3$ are scheduled, and players $1,2,3$ in slots $1,2,3$ achieve it.`
    },
    "e-first": {
      kind: "example",
      title: "First returns on a line",
      answer: "10",
      problem: String.raw`A walk on the integers moves $+1$ or $-1$ at each step, starting at $0$. How many walks of length $8$ return to $0$ for the first time at step $8$?`,
      solution: String.raw`__All returns.__ The walks of length $2m$ ending at $0$ number $r_{2m}=\binom{2m}m$: $1,2,6,20,70$ for $m=0,\dots,4$, and odd lengths give $0$.

__First returns.__ By {{ref:firstret}}, $f_{2m}=r_{2m}-\sum f_{2i}r_{2m-2i}$: $f_2=2$, $f_4=6-2\cdot2=2$, $f_6=20-2\cdot6-2\cdot2=4$, and
$$f_8=70-2\cdot20-2\cdot6-4\cdot2=\boxed{10}.$$
Directly: the walk stays on one side, and after its first step and before its last it is a Dyck path of semilength $3$; so $f_8=2c_3=10$.`
    },
    "c-first": {
      kind: "checkpoint",
      answer: "4",
      q: String.raw`With the walks of {{ref:e-first}}, how many walks of length $6$ first return to $0$ at step $6$?`,
      solution: String.raw`$f_6=20-2\cdot6-2\cdot2=\boxed4$, as found in {{ref:e-first}}: the walks $+++---$, $++-+--$ and their negatives.`
    },
    "p-k4": {
      kind: "practice",
      title: "First return on a tetrahedron",
      answer: "24",
      problem: String.raw`A walk moves along the edges of a tetrahedron, starting at vertex $v$. How many walks of length $5$ return to $v$ for the first time at step $5$?`,
      solution: String.raw`__By the theorem.__ The closed walks number $r_n=\frac{3^n+3(-1)^n}4$ (C3.5.4): $r_0,\dots,r_5=1,0,3,6,21,60$. Then $f_1=0$, $f_2=3$, $f_3=6$, $f_4=21-3\cdot3=12$, and $f_5=60-3\cdot6-6\cdot3-12\cdot0=\boxed{24}$.

__Directly.__ At times $1,2,3,4$ the walk is at one of the other three vertices, never at the same one twice in a row, and at time $5$ it returns to $v$: $3\cdot2\cdot2\cdot2=24$.`
    },
    "p-own-cube": {
      kind: "practice",
      title: "First arrival at the opposite corner",
      answer: "294",
      problem: String.raw`An ant walks along the edges of a cube, starting at a vertex. How many walks of $7$ edges arrive at the opposite vertex for the first time at the end?`,
      solution: String.raw`The idea of a first return works for a first arrival, too: cut off all the walks that have arrived. By symmetry it is enough to keep the distance from the start, $0$, $1$, $2$ or $3$ edges. From distance $0$ there are $3$ edges to distance $1$. From $1$ there are $1$ to distance $0$ and $2$ to distance $2$. From $2$ there are $2$ to distance $1$ and $1$ to the opposite vertex.

After an odd number of steps a walk that has not arrived is at distance $1$. Suppose there are $u$ such walks. One step later $u$ of the walks are at distance $0$ and $2u$ at distance $2$. After one more step there are $3u+2\cdot2u=7u$ walks at distance $1$, and $2u$ walks that have just arrived.

After $1$ step $u=3$, after $3$ steps $u=21$, and after $5$ steps $u=147$. So $2\cdot147=\boxed{294}$ walks arrive for the first time at step $7$.`
    },
    "p-tworet": {
      kind: "practice",
      title: "Exactly two returns",
      answer: "8",
      problem: String.raw`With the walks of {{ref:e-first}}, how many walks of length $6$ visit $0$ exactly twice after the start (once in the middle and once at the end)?`,
      solution: String.raw`Such a walk is two first-return walks, so the count is the coefficient of $x^6$ in $F(x)^2$, with $F=2x^2+2x^4+4x^6+\cdots$: $2\cdot f_2f_4=2\cdot2\cdot2=\boxed8$.`
    },
    "c-def": {
      kind: "checkpoint",
      answer: "3",
      q: String.raw`Three applicants can use only the slots $1$ and $2$, and a fourth applicant can use the slots $3$ and $4$. What is the largest number of applicants that can be placed, and what does {{ref:deficiency}} give?`,
      solution: String.raw`The group of the first three has $3-2=1$ too few slots, and no group is worse, so $d=1$ and the largest matching places $4-1=\boxed3$: two of the first three and the fourth.`
    },
    "e-menage": {
      kind: "example",
      title: "Two forbidden cells per row",
      answer: "13",
      problem: String.raw`Five workers $0,\dots,4$ are assigned to five tasks $0,\dots,4$, one each. Worker $i$ cannot do task $i$ or task $i+1$ (modulo $5$). In how many ways can this be done?`,
      solution: String.raw`__Existence.__ Each worker has $3$ allowed tasks and each task $3$ allowed workers, so any $s$ workers have at least $s$ allowed tasks (they reach $3s$ allowed cells, and each task takes at most $3$ of them), and {{ref:hall}} says an assignment exists. It does not say how many.

__The count.__ Use inclusion and exclusion over the $10$ forbidden cells. A set of $j$ forbidden cells can be used together only if no two share a row or a column; the forbidden cells form a cycle of length $10$ in which neighbors share a row or a column ({{ref:fig:forbid}}), so such a set is $j$ cells of the cycle with no two adjacent: $\frac{10}j\binom{9-j}{j-1}$ ways for $j\ge1$, as circular selections with gaps of at least $1$ (C3.4.4). With $(5-j)!$ ways to finish,
$$\begin{aligned}N&=120-10\cdot24+35\cdot6-50\cdot2+25\cdot1-2\cdot1\\&=\boxed{13}.\end{aligned}$$

{{fig:forbid}}`
    },
    "p-shift": {
      kind: "practice",
      title: "A shortfall of two",
      answer: "4",
      problem: String.raw`Six applicants and six slots: applicants $1,2,3$ can use slots $\{1,2\}$, applicant $4$ slot $\{3\}$, applicant $5$ slot $\{3\}$, and applicant $6$ slots $\{4,5,6\}$. What is the largest number of applicants that can be placed?`,
      solution: String.raw`The group $\{1,2,3,4,5\}$ has only the slots $\{1,2,3\}$, a shortfall of $2$, and no group is worse (each group short of slots lies inside it). By {{ref:deficiency}} the largest matching places $6-2=\boxed4$, for example applicants $1,2,4,6$ in slots $1,2,3,4$.`
    },
    "p-cmimc19": {
      kind: "practice",
      slug: "2019-cmimc-combinatorics-and-computer-science-8",
      answer: "2790",
      hints: [String.raw`How many perfect matchings can a graph with only six edges have?`],
      solution: String.raw`The algorithm removes the two ends of an edge and repeats. It returns true exactly when the vertices can be used up by edges with no common end, that is, when $G$ has a perfect matching. So count the graphs on six labeled vertices with $6$ of the $15$ possible edges that have one.

__Pairs of a graph and a matching.__ There are $5\cdot3\cdot1=15$ perfect matchings on six vertices. Each uses $3$ edges, and the other three can be chosen among the remaining $12$ in $\binom{12}3=220$ ways. That makes $15\cdot220=3300$ pairs. A graph with several perfect matchings is counted several times.

__Graphs with more than one.__ Lay two different perfect matchings over each other. Every vertex has one edge of each, so the union consists of common edges and of cycles that alternate between the two.
- One common edge and a $4$-cycle. There are $15$ choices of the common edge and $3$ ways to put a $4$-cycle on the other four vertices, so $45$ unions of $5$ edges. The sixth edge can be any of the other $10$, which gives $450$ graphs.
- No common edge and a $6$-cycle. There are $\frac{5!}2=60$ of them, and each is already a graph with $6$ edges.

__Never three.__ A $6$-cycle has only two perfect matchings. In the first case, call the common edge $uv$. The sixth edge is a diagonal of the $4$-cycle or joins the cycle to $u$ or $v$. A matching that uses the diagonal would need the other diagonal. A matching that uses an edge from the cycle to $u$ leaves $v$ with no partner. So the sixth edge lies in no perfect matching, and there are still two.

So $450+60=510$ graphs were counted twice, and the number is $3300-510=\boxed{2790}$.`
    },
    "p-own-cards": {
      kind: "practice",
      title: "One card from each pile",
      proof: true,
      problem: String.raw`A shuffled deck of $52$ cards, with four cards of each of $13$ ranks, is dealt into $13$ piles of four. Prove that one card can always be taken from each pile so that the $13$ cards have $13$ different ranks.`,
      solution: String.raw`Let the piles be the applicants and the ranks the slots. A pile can use each rank that appears in it. We need a different rank for every pile, so check the condition of {{ref:hall}}.

Take any $k$ piles. Together they hold $4k$ cards. Each rank has only four cards, so $4k$ cards show at least $\frac{4k}4=k$ different ranks. So every $k$ piles have at least $k$ ranks among them, and by {{ref:hall}} each pile can be given its own rank. Take a card of that rank from each pile. There are $13$ piles and $13$ ranks, so all the ranks appear. $\square$`
    },
    "p-witness": {
      kind: "practice",
      title: "Doubles in a round",
      answer: "6",
      problem: String.raw`Eight players each list the courts $1,\dots,6$ they can play on: players $1$ and $2$ list $\{1\}$; players $3,4,5$ list $\{2,3\}$; players $6,7,8$ list $\{4,5,6\}$. Each court takes at most one player. What is the largest number of players that can be placed?`,
      solution: String.raw`The groups $\{1,2\}$ and $\{3,4,5\}$ are each one court short, and together they are short by $2$ (five players, three courts), which is the worst. By {{ref:deficiency}}, $8-2=\boxed6$ players can be placed: one of $1,2$, two of $3,4,5$ and all of $6,7,8$.`
    },
    "e-degree": {
      kind: "example",
      title: "A vertex of degree three",
      answer: "2160",
      problem: String.raw`How many trees on the vertices $1,\dots,7$ have vertex $1$ of degree $3$?`,
      solution: String.raw`By {{ref:pruefer}}, these are the sequences of length $5$ in which $1$ appears exactly $3-1=2$ times: choose the two positions, $\binom52=10$, and fill the other three with the labels $2,\dots,7$, $6^3$ ways. The count is $10\cdot216=\boxed{2{,}160}$. {{ref:fig:tree7}} shows one of these trees.

{{fig:tree7}}`
    },
    "c-leaf": {
      kind: "checkpoint",
      answer: "625",
      q: String.raw`How many trees on the vertices $1,\dots,6$ have vertex $1$ as a leaf?`,
      solution: String.raw`The leaves are the labels absent from the code, so these are the sequences of length $4$ that avoid $1$: $5^4=\boxed{625}$.`
    },
    "p-bmt17": {
      kind: "practice",
      slug: "2017-bmt-discrete-math-6",
      answer: "1296",
      solution: String.raw`Draw an arrow from $s$ to $f(s)$. Since $f^5(1)=1$ and $f^5(f(1))=f(1)$ must also be $1$, $f(1)=1$, a loop at $1$. Every other element reaches $1$, so the arrows form a tree on $\{1,\dots,6\}$ with every arrow pointing toward $1$; a path to $1$ has at most $5$ steps, so the condition holds automatically. Conversely each tree on the six labels, directed toward $1$, gives one such $f$. So the answer is the number of trees, $6^4=\boxed{1{,}296}$.`
    },
    "p-forbid": {
      kind: "practice",
      title: "Avoiding one edge",
      answer: "864",
      problem: String.raw`How many trees on the vertices $1,\dots,6$ do not contain the edge $\{1,2\}$?`,
      solution: String.raw`By the symmetry argument after {{ref:degrees}}, each edge lies in $2\cdot6^{3}=432$ of the $6^4=1{,}296$ trees. So $1{,}296-432=\boxed{864}$ avoid it.`
    },
    "p-twodeg": {
      kind: "practice",
      title: "Two vertices of degree two",
      answer: "38880",
      problem: String.raw`How many trees on the vertices $1,\dots,8$ have both vertex $1$ and vertex $2$ of degree $2$?`,
      solution: String.raw`The code has length $6$, with $1$ and $2$ each appearing exactly once: $6\cdot5$ ways to place them, and the other $4$ positions take labels from $\{3,\dots,8\}$, $6^4$ ways. The count is $30\cdot1{,}296=\boxed{38{,}880}$.`
    },
    "e-wheel": {
      kind: "example",
      title: "A wheel in four colors",
      answer: "120",
      problem: String.raw`A wheel has a hub joined to every vertex of a $5$-cycle. In how many ways can its $6$ vertices be colored with $4$ colors so that adjacent vertices differ?`,
      solution: String.raw`The hub takes any of the $4$ colors, and then the rim must avoid it ({{ref:fig:wheel}}): a proper coloring of $C_5$ with the other $3$ colors. By {{ref:delcon}}, $P(C_5,3)=2^5-2=30$, so the count is $4\cdot30=\boxed{120}$.

{{fig:wheel}}`
    },
    "c-cycle4": {
      kind: "checkpoint",
      answer: "18",
      q: String.raw`In how many ways can the vertices of a $4$-cycle be colored with $3$ colors so that adjacent vertices differ?`,
      solution: String.raw`$P(C_4,3)=2^4+2=\boxed{18}$. By deletion and contraction: the path on $4$ vertices has $3\cdot2^3=24$ colorings, and the triangle has $6$, so $24-6=18$.`
    },
    "c-planar": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A graph has $6$ vertices and $12$ edges. What follows from these two numbers alone?`,
      choices: [String.raw`It is planar`, String.raw`It is not planar`, String.raw`Nothing about planarity or about colorings`, String.raw`It can be colored with $4$ colors so that adjacent vertices differ`],
      solution: String.raw`(C). Since $12=3\cdot6-6$, the planar bound does not rule a drawing out. The octahedron has $6$ vertices and $12$ edges, is planar and needs only $3$ colors; $K_5$ with a sixth vertex joined to two of its vertices also has $6$ vertices and $12$ edges, is not planar and needs $5$ colors. So none of (A), (B), (D) follows.`
    },
    "e-k5": {
      kind: "example",
      title: "Five people, no triangle",
      answer: "12",
      problem: String.raw`How many red and blue colorings of the edges of $K_5$ (with labeled vertices) have no monochromatic triangle?`,
      solution: String.raw`__Each vertex.__ If a vertex had three edges of one color, the argument of {{ref:ramsey}} would give a monochromatic triangle ({{ref:fig:e-k5}}). So each vertex has exactly two red and two blue edges, and the red edges form a graph in which every vertex has degree $2$: a union of cycles. With $5$ vertices and no red triangle, it is a single $5$-cycle; and then the blue edges form the complementary $5$-cycle, which has no triangle either.

__The count.__ The $5$-cycles on $5$ labeled vertices number $\frac{4!}2=\boxed{12}$.

{{fig:e-k5}}`
    },
    "c-mantel": {
      kind: "checkpoint",
      answer: "20",
      q: String.raw`What is the largest number of edges in a graph on $9$ vertices with no triangle?`,
      solution: String.raw`By {{ref:mantel}}, $\left\lfloor\frac{81}4\right\rfloor=\boxed{20}$, attained by the complete bipartite graph with parts of sizes $4$ and $5$ ({{ref:fig:c-mantel}}).

{{fig:c-mantel}}`
    },
    "e-cmimc20": {
      kind: "example",
      slug: "2020-cmimc-combinatorics-and-computer-science-7",
      answer: "1019090",
      solution: String.raw`__The structure.__ Fix a vertex $v$, and let $X$ be the other vertices joined to $v$ by a marked edge and $Y$ the rest. For $u,w\ne v$, the triangle $vuw$ has an odd number of marked edges, so $uw$ is marked exactly when $vu$ and $vw$ are both marked or both unmarked: when $u$ and $w$ lie in the same class. So the marked edges are the edges inside $X\cup\{v\}$ and the edges inside $Y$. Conversely, for any split of the vertices into two classes, marking the edges inside each class gives every triangle $1$ or $3$ marked edges.

__The minimum.__ With classes of sizes $a$ and $2020-a$, the count is $\binom a2+\binom{2020-a}2$, smallest when $a=1{,}010$: $2\binom{1{,}010}2=1{,}010\cdot1{,}009=\boxed{1{,}019{,}090}$. Here the parity condition, not a matching or an extremal theorem, gives the right model. {{ref:fig:parity}} shows the structure for seven vertices.

{{fig:parity}}`
    },
    "p-goodman": {
      kind: "practice",
      title: "At least two triangles",
      answer: "2",
      problem: String.raw`What is the least number of monochromatic triangles in a red and blue coloring of the edges of $K_6$?`,
      solution: String.raw`__Bound.__ Count the triangles that are not monochromatic by their two vertices where the colors meet: a non-monochromatic triangle has exactly two vertices at which its two edges have different colors ({{ref:fig:p-goodman}}). At a vertex with $r$ red and $5-r$ blue edges there are $r(5-r)\le6$ such pairs. So there are at most $\frac{6\cdot6}2=18$ non-monochromatic triangles, and at least $20-18=2$ monochromatic ones.

__Construction.__ Color red two disjoint triangles and blue the edges between them (the complete bipartite graph $K_{3,3}$): exactly the $\boxed2$ red triangles are monochromatic.

{{fig:p-goodman}}`
    },
    "p-own-complement": {
      kind: "practice",
      title: "Coloring a graph and its complement",
      proof: true,
      problem: String.raw`The __complement__ of a graph has the same vertices and joins exactly the pairs that the graph does not join. A graph on $n$ vertices can be colored with $r$ colors, and its complement with $s$ colors, so that in each of the two joined vertices have different colors. Prove that $rs\ge n$.`,
      solution: String.raw`Give every vertex the pair of its two colors, one from the coloring of the graph and one from the coloring of the complement. There are $rs$ possible pairs.

Two different vertices never have the same pair. They are joined in the graph or in the complement, and in that one their colors differ. So the $n$ vertices have $n$ different pairs, and $n\le rs$. $\square$

So a graph on $10$ vertices and its complement cannot both be colored with $3$ colors.`
    },
    "p-c6": {
      kind: "practice",
      title: "A hexagon in three colors",
      answer: "66",
      problem: String.raw`In how many ways can the vertices of a $6$-cycle be colored with $3$ colors so that adjacent vertices differ?`,
      solution: String.raw`By {{ref:delcon}}, $P(C_6,3)=2^6+2=\boxed{66}$.`
    },
    "e-path4": {
      kind: "example",
      title: "Four labels on a path",
      answer: "7",
      problem: String.raw`Place $1,2,3,4$ on the vertices of a path of $4$ vertices, one each. What is the largest possible sum of the absolute differences across the $3$ edges?`,
      solution: String.raw`__Bound.__ By {{ref:threshold}}, $M=c_1+c_2+c_3$. The cut $c_1$ is the degree of one vertex, at most $2$, and so is $c_3$ (the complement of one vertex). The path has only $3$ edges, so $c_2\le3$. So $M\le7$.

__Construction.__ The order $2,4,1,3$ along the path gives $2+3+2=\boxed7$ ({{ref:fig:path4}}). The sets of largest labels, $\{4\}$, $\{4,3\}$ and $\{4,3,2\}$, cut $2$, $3$ and $2$ edges, so each meets its bound.

{{fig:path4}}`
    },
    "c-cycle": {
      kind: "checkpoint",
      answer: "8",
      q: String.raw`Place $1,2,3,4$ on the vertices of a $4$-cycle. What is the largest possible sum of the absolute differences across the $4$ edges?`,
      solution: String.raw`The bounds are $c_1\le2$, $c_2\le4$, $c_3\le2$, so $M\le8$, and the order $1,3,2,4$ around the cycle gives $2+1+2+3=\boxed8$ ({{ref:fig:c-cycle}}).

{{fig:c-cycle}}`
    },
    "e-grid23": {
      kind: "example",
      title: "A two by three grid",
      answer: "23",
      problem: String.raw`Place $1,\dots,6$ in the cells of a $2\times3$ grid. What is the largest possible sum of the absolute differences between cells that share a side?`,
      solution: String.raw`__Bound.__ The grid graph has $7$ edges; the two middle cells have degree $3$, the four corners degree $2$. A one-vertex cut is at most $3$. A two-vertex cut is at most $5$: two cells of degree $3$ are adjacent, so their cut is $3+3-2=4$, and any other pair has degree sum at most $5$. A three-vertex cut is at most $7$. By complements, $c_5\le3$ and $c_4\le5$, so $M\le3+5+7+5+3=23$.

__Construction.__ Color the grid like a checkerboard and put $4,5,6$ on one color and $1,2,3$ on the other, with $6$ on the middle cell of the high color and $1$ on the middle cell of the low color. Every edge then joins high to low, and $M=(3\cdot6+2\cdot5+2\cdot4)-(3\cdot1+2\cdot2+2\cdot3)=36-13=\boxed{23}$ ({{ref:fig:grid23}}).

{{fig:grid23}}`
    },
    "e-aime26": {
      kind: "example",
      slug: "2026-aime-i-11",
      answer: "896",
      solution: String.raw`__The cuts.__ The grid graph has $64$ vertices and $112$ edges: $36$ interior cells of degree $4$, $24$ edge cells of degree $3$ and $4$ corners of degree $2$. By {{ref:threshold}}, $M=c_1+\cdots+c_{63}$, and since a set and its complement have the same cut, the bounds for $c_k$ and $c_{64-k}$ agree.

__Bounds.__ Always $c_k\le4k$. For larger $k$ this is too weak: pair the $36$ interior cells into $18$ adjacent pairs. A set with $I$ interior cells contains at least $I-18$ whole pairs, and each pair's edge does not cross and costs $2$ from the degree sum. With $C$ corners, the degree sum is at most $3k+I-C$, so $c_k\le3k+I-2\max(I-18,0)\le3k+18$. At $k=31$: a cut of all $112$ edges is a bipartition with every edge crossing, which is the checkerboard with $32$ cells on each side, so $c_{31}\le111$; and $111$ is impossible, since the one edge that does not cross lies on a $4$-cycle, and a cycle crosses any cut an even number of times. So $c_{31}\le110$, and $c_{32}\le112$.

__The total.__
$$\begin{aligned}M&\le2\Bigl(4\sum_{k=1}^{18}k+\sum_{k=19}^{30}(3k+18)+110\Bigr)+112\\&=2(684+1098+110)+112=3896.\end{aligned}$$

__Construction.__ Put $33,\dots,64$ on one checkerboard color and $1,\dots,32$ on the other; each color has $18$ interior, $12$ edge and $2$ corner cells. Give $47$–$64$ to the high interior cells, $35$–$46$ to the high edge cells and $33,34$ to the high corners, and $1$–$18$, $19$–$30$, $31,32$ to the low interior, edge and corner cells. Every edge joins high to low, so $M$ is the degree-weighted sum of the high labels minus that of the low labels:
$$\begin{aligned}M&=(4\cdot999+3\cdot486+2\cdot67)\\&\quad-(4\cdot171+3\cdot294+2\cdot63)\\&=5588-1692=3896.\end{aligned}$$
The maximum is $3896$, and the remainder is $\boxed{896}$. {{ref:fig:grid88}} shows the two colors of the construction.

{{fig:grid88}}`
    },
    "p-star": {
      kind: "practice",
      title: "A star",
      answer: "10",
      problem: String.raw`Place $1,\dots,5$ on a star (one center joined to four leaves). What is the largest possible sum of the absolute differences across the edges?`,
      solution: String.raw`With center label $j$, the sum is $\sum_{i\ne j}|i-j|$: $10,7,6,7,10$ for $j=1,\dots,5$. The maximum is $\boxed{10}$, with the center labeled $1$ or $5$.

The cut bounds alone overshoot here. The best possible cuts are $c_1\le4$, $c_2\le3$, $c_3\le3$, $c_4\le4$, adding up to $14$; but $c_1=4$ needs the center labeled $5$ and $c_4=4$ needs it labeled $1$. Bounds met by sets that are not nested cannot be met together, as the end of {{ref:threshold}}'s discussion warns.`
    },
    "p-cycle6": {
      kind: "practice",
      title: "A hexagon",
      answer: "18",
      problem: String.raw`Place $1,\dots,6$ on the vertices of a $6$-cycle. What is the largest possible sum of the absolute differences across the $6$ edges?`,
      solution: String.raw`__Bound.__ Each vertex has degree $2$, so $c_k\le2\min(k,6-k)$: $M\le2+4+6+4+2=18$.

__Construction.__ Alternate high and low labels: $4,1,5,2,6,3$ around the cycle. Every edge joins high to low, so $M=2(4+5+6)-2(1+2+3)=\boxed{18}$. {{ref:fig:cycle6}} shows this labeling.

{{fig:cycle6}}`
    },
    "p-path6": {
      kind: "practice",
      title: "Six labels on a path",
      answer: "17",
      problem: String.raw`Place $1,\dots,6$ on a path of $6$ vertices. What is the largest possible sum of the absolute differences across the $5$ edges?`,
      solution: String.raw`__Bound.__ $c_1\le2$, $c_2\le4$, $c_3\le5$ (only $5$ edges), $c_4\le4$, $c_5\le2$, so $M\le17$.

__Construction.__ The two ends must carry the middle labels: $3,5,1,6,2,4$ gives $2+4+5+4+2=\boxed{17}$. Each set $S_k$ of the $k$ largest labels, $\{6\}$, $\{6,5\}$, $\{6,5,4\}$, $\dots$, meets its bound. {{ref:fig:path6}} shows this labeling.

{{fig:path6}}`
    },
    "e-scores5": {
      kind: "example",
      title: "Score lists for five players",
      answer: "9",
      problem: String.raw`Is $(0,0,3,3)$ the score list of a round robin of $4$ players? Is $(1,1,2,2)$? How many score lists (sorted) are possible for $5$ players?`,
      solution: String.raw`__Four players.__ $(0,0,3,3)$ fails Landau's condition at $k=2$: the two weakest players have $0$ wins between them, but they played each other. $(1,1,2,2)$ passes ($1\ge0$, $2\ge1$, $4\ge3$, $6=6$), and a directed $4$-cycle $a\to b\to c\to d\to a$ with the diagonals $a\to c$ and $b\to d$ realizes it. The same check finds all four score lists for four players: $(0,1,2,3)$, $(0,2,2,2)$, $(1,1,1,3)$, $(1,1,2,2)$.

__Five players.__ By {{ref:landau}}, the list $s_1\le\cdots\le s_5$ adds up to $10$, its partial sums are at least $0,1,3,6$, and $s_5\le4$ (the other four won at least $6$). Split by $s_1$.

- $s_1=0$: that player lost every game, and the other four form a round robin with one extra win each. The four lists for four players give $(0,1,2,3,4)$, $(0,1,3,3,3)$, $(0,2,2,2,4)$, $(0,2,2,3,3)$.
- $s_1=1$: the other four add up to $9$, each between $1$ and $4$, and the partial sums hold: $(1,1,1,3,4)$, $(1,1,2,2,4)$, $(1,1,2,3,3)$, $(1,2,2,2,3)$.
- $s_1=2$: all five are at least $2$ and add up to $10$: only $(2,2,2,2,2)$.

There are $4+4+1=\boxed9$ lists.`
    },
    "p-top4": {
      kind: "practice",
      title: "An unbeaten player",
      answer: "4",
      problem: String.raw`In a round robin of $5$ players, one player wins every game. How many score lists (sorted) are possible?`,
      solution: String.raw`The unbeaten player has score $4$. Remove this player: each of the others loses one game that did not count in their score, so the four remaining scores are the score list of a round robin of $4$ players, and every such list can be completed by an unbeaten fifth player. By {{ref:e-scores5}} there are $\boxed4$ of them: $(0,1,2,3)$, $(0,2,2,2)$, $(1,1,1,3)$ and $(1,1,2,2)$.`
    },
    "p-tie": {
      kind: "practice",
      title: "Four tied leaders",
      answer: "4, 5", prompt: "Enter all values, separated by commas.",
      problem: String.raw`Eight players play a round robin. Exactly four of them tie for the highest score $x$. Find all possible values of $x$.`,
      solution: String.raw`The scores add up to $\binom82=28$, so the other four add up to $28-4x$, and each of them is at most $x-1$.

__Bounds.__ From $28-4x\le4(x-1)$ we get $x\ge4$. The four weakest players won at least the $\binom42=6$ games among themselves, so $28-4x\ge6$ and $x\le5$.

__Both occur.__ For $x=4$ take $(3,3,3,3,4,4,4,4)$, with partial sums $3,6,9,12,16,20,24,28$. For $x=5$ take $(2,2,2,2,5,5,5,5)$, with partial sums $2,4,6,8,13,18,23,28$. In both lists the partial sums are at least $0,1,3,6,10,15,21,28$, so by {{ref:landau}} each is a score list. The values are $\boxed{4,5}$.`
    },
    "c-landau": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Which list is the score list of a round robin of $5$ players?`,
      choices: [String.raw`$(0,0,3,3,4)$`, String.raw`$(0,2,2,2,4)$`, String.raw`$(1,1,1,3,3)$`, String.raw`$(0,1,1,4,4)$`],
      solution: String.raw`(B): its partial sums $0,2,4,6,10$ are at least $0,1,3,6,10$. (A) fails at $k=2$ ($0<1$), (C) has sum $9\ne10$, and (D) fails at $k=3$ ($2<3$).`
    },
    "c-bracket": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Eight players play a knockout bracket: three rounds, losers eliminated. Why do Landau's conditions not decide which win counts can occur?`,
      choices: [String.raw`The total number of games is not $\binom82$`, String.raw`Some players play no games`, String.raw`Who plays whom in later rounds depends on earlier results, and the win counts must be $0,0,0,0,1,1,2,3$`, String.raw`Ties are allowed`],
      solution: String.raw`(C). In a bracket each loser leaves, so the win counts are always four $0$'s, two $1$'s, one $2$ and one $3$; the questions there are about who can reach which round, which the bracket's structure decides. (A) is true but is a symptom, (B) is false (everyone plays at least once), and (D) is false.`
    },
    "r-hmmt24": {
      kind: "practice",
      slug: "2024-hmmt-february-combinatorics-5",
      answer: "875",
      hints: [String.raw`Pick a city $v$ and its three neighbors. Two of the neighbors are both joined to $v$, so they have $2$ common neighbors. Are neighbors of $v$ joined to each other?`],
      solution: String.raw`__With a triangle.__ Call two cities joined by a road neighbors, and suppose $v,a,b$ are pairwise neighbors. Then $v$ and $a$ share the neighbor $b$, so they share exactly two, $b$ and a third city $c$. Likewise $v$ and $b$ share $a$ and one more neighbor of $v$, which can only be $c$. So $v,a,b,c$ are pairwise joined, each has used its $3$ roads, and the other four cities are pairwise joined too: two disjoint groups of four.

__Without a triangle.__ Take a city $v$ with neighbors $a,b,c$. Each two of these share $v$, so they share exactly one more city: $x$ for $a,b$, then $y$ for $b,c$ and $z$ for $c,a$. These are different: if $x=y$, then $x$ is joined to $a,b,c$ and shares three neighbors with $v$. Now $a$ has the neighbors $v,x,z$, $b$ has $v,x,y$ and $c$ has $v,y,z$. Each of $x,y,z$ needs one more road, not to each other (for example $x$ and $y$ would form a triangle with $b$), so all three go to the eighth city. This is the graph of the cube, and it satisfies the condition ({{ref:fig:hmmt}}).

__The count.__ Two disjoint $K_4$'s: $\frac12\binom84=35$. Cube graphs: the cube has $48$ symmetries, so $\frac{8!}{48}=840$ labelings. In all $35+840=\boxed{875}$.

{{fig:hmmt}}`
    },
    "r-c5": {
      kind: "practice",
      title: "A pentagon in four colors",
      answer: "240",
      problem: String.raw`In how many ways can the vertices of a pentagon be colored with $4$ colors so that adjacent vertices differ?`,
      solution: String.raw`By {{ref:delcon}}, $P(C_5,4)=3^5+(-1)^5\cdot3=243-3=\boxed{240}$.`
    },
    "r-path5": {
      kind: "practice",
      title: "Five labels on a path",
      answer: "11",
      hints: [String.raw`The cut bounds add up to $12$. Which sets of two vertices cut $4$ edges, and which sets of three?`],
      problem: String.raw`Place $1,\dots,5$ on a path of $5$ vertices. What is the largest possible sum of the absolute differences across the $4$ edges?`,
      solution: String.raw`__Bound.__ By {{ref:threshold}}, $M=c_1+c_2+c_3+c_4$ with $c_1,c_4\le2$ and $c_2,c_3\le4$, so $M\le12$. Number the vertices $1$ to $5$ along the path. The only two vertices that cut $4$ edges are the second and the fourth (two vertices of degree $2$, not adjacent). So $c_2=4$ puts the labels $4,5$ there, while $c_3=4$ needs the complement of $S_3$, the labels $1,2$, there. Both cannot happen, so $M\le11$.

__Construction.__ The order $2,4,1,5,3$ gives $2+3+4+2=\boxed{11}$. {{ref:fig:path5}} shows this labeling.

{{fig:path5}}`
    },
    "r-mantel": {
      kind: "practice",
      title: "Eleven vertices, no triangle",
      answer: "30",
      problem: String.raw`What is the largest number of edges in a graph on $11$ vertices with no triangle?`,
      solution: String.raw`By {{ref:mantel}}, $\left\lfloor\frac{121}4\right\rfloor=\boxed{30}$, attained by the complete bipartite graph with parts $5$ and $6$. {{ref:fig:k56}} shows this graph.

{{fig:k56}}`
    },
    "r-deg": {
      kind: "practice",
      title: "Degrees two and three",
      answer: "48",
      problem: String.raw`How many trees on the vertices $1,\dots,6$ have vertex $1$ of degree $2$ and vertex $2$ of degree $3$?`,
      solution: String.raw`In the code of length $4$, $1$ appears once and $2$ twice: $4\cdot\binom32=12$ placements, and the last position takes one of $3,4,5,6$. The count is $12\cdot4=\boxed{48}$.`
    },
    "r-paths": {
      kind: "practice",
      title: "Trees that are paths",
      answer: "60",
      problem: String.raw`How many trees on the vertices $1,\dots,5$ are paths?`,
      solution: String.raw`A path is an ordering of the $5$ vertices read from one end, and each path is read from both ends: $\frac{5!}2=\boxed{60}$.`
    },
    "h-hmmt09": {
      kind: "practice",
      slug: "2009-hmmt-february-combinatorics-8",
      answer: "2040",
      hints: [String.raw`If the $5$ tests are vertices and each student is an edge joining the two tests the student takes, what must this graph look like, and how many students are there per edge?`],
      solution: String.raw`__A graph.__ Join the two tests chosen by each student: $5$ edges (labeled by the students) on $5$ test vertices, each vertex of degree $2$, possibly with a double edge (two students with the same pair). So the graph is a union of cycles covering the tests, where a "cycle" of length $2$ is a double edge.

__Cycle types.__ A $5$-cycle: $\frac{4!}2=12$ cycles, and $5!$ ways to put the students on the edges: $1{,}440$. A triangle and a double edge: $\binom53=10$ choices, $1$ triangle each, $5!=120$ ways to assign students, divided by $2$ for the two students on the double edge being an unordered pair: $10\cdot60=600$. The total is $1{,}440+600=\boxed{2{,}040}$.`
    },
    "h-cmimc6": {
      kind: "practice",
      slug: "2020-cmimc-combinatorics-and-computer-science-6",
      answer: "12",
      hints: [String.raw`If an island has only two bridges, to $a$ and $b$, what happens after $a$ erupts?`],
      solution: String.raw`__Bound.__ If an island $v$ has at most two bridges, say to $a$ and $b$, then after $a$ erupts $v$ has at most one bridge, and no tour through all remaining islands can return from $v$. So every island has at least $3$ bridges, and there are at least $\frac{8\cdot3}2=12$.

__Construction.__ Take islands $0,\dots,7$ with the bridges ({{ref:fig:islands}}) $01,02,03,12,14,25,34,36,47,56,57,67$. Each island has $3$ bridges, and removing any one island leaves a $7$-island network with a tour; for example without $0$: $1,2,5,7,6,3,4,1$, and the others are found the same way. So the minimum is $\boxed{12}$.

{{fig:islands}}`
    },
    "h-scores6": {
      kind: "practice",
      title: "Score lists for six players",
      answer: "22",
      hints: [String.raw`What can the smallest score $s_1$ be? For each value, what does Landau's condition say about $s_6$, and how does the case $s_1=0$ reduce to five players?`],
      problem: String.raw`How many sorted lists $(s_1,\dots,s_6)$ are score lists of a round robin of $6$ players?`,
      solution: String.raw`__Two reductions.__ By {{ref:landau}} the scores add up to $15$ and $s_6\le5$. If $s_1=0$, that player lost every game and the other five form a round robin with one extra win each: $9$ lists, by {{ref:e-scores5}}. Reversing every game turns each score $s$ into $5-s$, so the lists with $s_6=5$ also number $9$. A list with both $s_1=0$ and $s_6=5$ is a four-player list with $1$ added to each score: $4$ of them. So $9+9-4=14$ lists have $s_1=0$ or $s_6=5$.

__The rest.__ Now every score is between $1$ and $4$. If $s_1\ge2$, the partial sums $2k$ are at least $\binom k2$ for $k\le5$ automatically, and the lists adding up to $15$ are $(2,2,2,2,3,4)$ and $(2,2,2,3,3,3)$. If $s_1=1$, the other five add up to $14$, each between $1$ and $4$: $(1,1,1,4,4,4)$, $(1,1,2,3,4,4)$, $(1,1,3,3,3,4)$, $(1,2,2,2,4,4)$, $(1,2,2,3,3,4)$, $(1,2,3,3,3,3)$, and each passes the checks at $k=3$ and $k=4$.

In all $14+2+6=\boxed{22}$ lists.`
    }
  },
  review: { title: "Review Problems", items: ["r-c5", "r-mantel", "r-paths", "r-path5", "r-hmmt24"] },
  challenge: { title: "Challenge Problems", items: ["h-cmimc6", "h-hmmt09"] },
  marks: { hard: ["p-goodman", "p-cmimc19", "h-scores6", "r-hmmt24"] }
};
