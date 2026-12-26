// New curriculum, Algebra II, Chapter A2.7: Special Functions (algebra-2/A2.7).
// Written to curriculum/AUTHORING-STANDARD.md (§13–§15) from curriculum/packets/A2.7.md (batch plan:
// curriculum/batches/B8-functions-ii.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_07.py; figures by figures/a2_07.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.7"] = {
  title: "Special Functions",
  opening: {
    body: String.raw`Most functions so far had one formula for every input. Many functions in contest problems do not: an absolute value is $x$ on one side of $0$ and $-x$ on the other, the floor of $x$ is constant on each interval between integers and jumps at the integers, and the larger of two numbers is one of them or the other depending on which is larger.

{{item:open-flat}}

On $x\le1$ the expression is $4-2x$, on $1\le x\le3$ it is the constant $2$, and on $x\ge3$ it is $2x-4$. Once the line is cut at $1$ and $3$, each piece is an ordinary linear function. That is the method of the whole chapter: find the points where the rule changes, work on each piece with the tools of earlier chapters, and take care at the points where the pieces meet.

Section A2.7.1 treats piecewise functions in general: their graphs, the number of solutions of $f(x)=k$, and when they are increasing. Section A2.7.2 builds graphs from absolute values and minimizes sums of distances. Sections A2.7.3 to A2.7.5 define the floor, ceiling and fractional part, prove their identities, and use their staircase graphs to count solutions and values. Section A2.7.6 studies the maximum and minimum of several functions.

### What you need

- Absolute value as distance and sums of two distances (A1.8.3, A1.8.5); sign charts (A1.8.2).
- Quotient and remainder, and turning $a\le n<b$ into integer bounds (N1.6). This chapter's floor is the same function, now of a real variable.
- Linear and quadratic graphs and their transformations (A1.6); quadratics as functions (Chapter A2.6); increasing functions and symmetry (Sections A2.5.1, A2.5.2 and A2.5.4); graphs without breaks (Section A2.2.6).`
  },
  sections: {
    "A2.7.1": {
      body: String.raw`:::definition def-piecewise | Piecewise function | ; piecewise function
A function is __piecewise__ defined when its domain is split into parts, usually intervals, with a separate formula on each part, as in
$$f(x)=\begin{cases}x^2,&x<0,\\2x+1,&x\ge0.\end{cases}$$
The points where the rule changes are the __breakpoints__. Each input lies in exactly one part, so it has exactly one value.
:::

To evaluate a piecewise function, first decide which part contains the input. To draw its graph, draw each formula only over its own part. At a breakpoint, a filled dot marks the endpoint that belongs to a piece and an open ring the one that does not. In the example the left piece approaches $0$ as $x$ approaches $0$, but $f(0)=1$, so the graph jumps at $0$. The pieces join without a break at a breakpoint exactly when the two formulas give the same value there.

__Solving $f(x)=k$.__ Solve the equation on each piece separately, and keep a solution only if it lies in that piece's own part. The number of solutions is the number of points where the horizontal line $y=k$ meets the graph. When $k$ is a parameter, slide the line up and down and watch the count change. It changes only where the line passes a turning point, a breakpoint or an end of a piece.

{{item:c-piece}}

{{item:ex-own-two}}

{{fig:pieces}}

### Increasing piecewise functions

Each piece may be increasing while the whole function is not: the right piece can start below where the left piece ends. The condition is at the breakpoint.

:::theorem thm-pw-incr | Increasing piecewise functions | ; piecewise function, increasing
Let $f(x)=g(x)$ for $x<c$ and $f(x)=h(x)$ for $x\ge c$, where $g$ is increasing on $(-\infty,c)$ and $h$ is increasing on $[c,\infty)$.
1. $f$ is increasing on $\mathbb R$ exactly when $g(x)<h(c)$ for every $x<c$.
2. If the formula for $g$ is defined and increasing on $(-\infty,c]$ and its graph has no break at $c$, the condition in part 1 is $g(c)\le h(c)$.
:::

__Proof.__ For part 1, if $f$ is increasing then $f(x)<f(c)$ for $x<c$, that is, $g(x)<h(c)$. Conversely, take $u<v$. If both are less than $c$, or both at least $c$, then $f(u)<f(v)$ because that piece is increasing. If $u<c\le v$, then $f(u)=g(u)<h(c)\le h(v)=f(v)$.

For part 2, if $g(c)\le h(c)$ then every $x<c$ has $g(x)<g(c)\le h(c)$. If instead $g(c)>h(c)$, choose a number $w$ with $w<g(c)$ and $w$ greater than both $h(c)$ and $g(c-1)$. Since $g(c-1)<w<g(c)$ and the graph of $g$ has no break, $g$ takes the value $w$ at some $x$ in $(c-1,c)$ (Section A2.2.6), and then $g(x)=w>h(c)$, so the condition fails. $\square$

{{item:c-incr}}

### Working backward through a rule

{{item:ex-ahsme96}}

### Practice

{{item:p-ahsme97}}

{{item:p-own-three}}

{{item:p-twolevels}}`
    },
    "A2.7.2": {
      body: String.raw`The absolute value is the simplest piecewise function: $|x|=x$ for $x\ge0$ and $|x|=-x$ for $x<0$. Volume I read $|x-a|$ as the distance from $x$ to $a$ (A1.8.3) and solved equations with two absolute values by cutting the line at their breakpoints (A1.8.5). This section builds graphs out of absolute values, and minimizes sums of any number of distances.

:::theorem thm-absgraph | Graphs built from absolute values | ; absolute value, graphs
Let $f$ be a function.
1. The graph of $y=|f(x)|$ is the graph of $y=f(x)$ with every part below the $x$-axis reflected in the $x$-axis; the rest is unchanged.
2. The graph of $y=f(|x|)$ is the part of the graph of $y=f(x)$ with $x\ge0$, together with its reflection in the $y$-axis. In particular $f(|x|)$ is an even function.
:::

__Proof.__ For part 1: where $f(x)\ge0$, $|f(x)|=f(x)$ and the point is unchanged; where $f(x)<0$, the point $(x,-f(x))$ is the reflection of $(x,f(x))$ in the $x$-axis. For part 2: for $x\ge0$, $f(|x|)=f(x)$; for $x<0$, $f(|x|)=f(-x)$, so the point $(x,f(-x))$ is the reflection of the point $(-x,f(-x))$ of the right half. And $f(|-x|)=f(|x|)$, so the function is even (Section A2.5.2). $\square$

Nested absolute values are built one layer at a time: shift, take the absolute value, shift again, and so on, applying part 1 at each absolute value.

{{item:c-absgraph}}

{{item:ex-bmt17}}

{{fig:nested}}

{{item:ex-ahsme99}}

### Sums of distances

A sum of absolute values of linear expressions is piecewise linear: between consecutive breakpoints each term is linear, so the sum is too. Its slope changes only at the breakpoints, and the least value is where the slope changes sign.

:::theorem thm-median | Sums of distances | ; sum of distances, median
Let $a_1\le a_2\le\dots\le a_n$ and $S(x)=|x-a_1|+|x-a_2|+\dots+|x-a_n|$.
1. On an interval containing no $a_i$, $S$ is linear with slope $L-R$, where $L$ is the number of $a_i$ less than $x$ and $R$ the number greater than $x$.
2. If $n=2m-1$ is odd, $S$ takes its least value exactly at the median $a_m$. If $n=2m$ is even, $S$ takes its least value at every point of $[a_m,a_{m+1}]$ and nowhere else.
3. More generally, for positive weights $w_i$, the function $\sum w_i|x-a_i|$ is linear between consecutive $a_i$, with slope equal to the total weight of the $a_i$ less than $x$ minus the total weight of those greater than $x$. It decreases while this slope is negative and increases while it is positive.
:::

__Proof.__ For parts 1 and 3, each term $w_i|x-a_i|$ equals $w_i(x-a_i)$, of slope $w_i$, where $a_i<x$, and $w_i(a_i-x)$, of slope $-w_i$, where $a_i>x$. Adding gives the slope. The sum has no breaks, so on a stretch where every slope is negative it is decreasing, and where every slope is positive it is increasing.

For part 2 with $n=2m-1$: if $x<a_m$, then $a_m,\dots,a_n$ all exceed $x$, so $R\ge m$ and $L\le m-1$, and the slope is at most $-1$. If $x>a_m$ the slope is at least $1$ in the same way. So $S$ decreases up to $a_m$ and increases after it, and its least value is $S(a_m)$, taken only there. With $n=2m$: left of $a_m$ the slope is at most $-2$, right of $a_{m+1}$ at least $2$, and between them $L=R=m$, so $S$ is constant there. $\square$

{{item:c-median}}

{{item:ex-amc10}}

### Practice

{{item:p-hmmt18}}

{{item:p-aime83}}

{{item:p-amc18}}

{{item:p-amc23}}`
    },
    "A2.7.3": {
      body: String.raw`Number theory uses the floor of a quotient $n/d$ for the quotient in division (N1.6). Here the floor is a function of every real number.

:::definition def-floor | Floor, ceiling and fractional part | floor function
For a real number $x$:
- the __floor__ $\lfloor x\rfloor$ is the greatest integer not exceeding $x$;
- the __ceiling__ $\lceil x\rceil$ is the least integer not less than $x$;
- the __fractional part__ is $\{x\}=x-\lfloor x\rfloor$.

For example, $\lfloor 2.7\rfloor=2$, $\lceil 2.7\rceil=3$ and $\{2.7\}=0.7$, while $\lfloor-2.7\rfloor=-3$, $\lceil-2.7\rceil=-2$ and $\{-2.7\}=0.3$.
:::

The negative examples are where errors happen: the floor of $-2.7$ is $-3$, not $-2$, because $-3$ is the greatest integer below $-2.7$, and its fractional part is $-2.7-(-3)=0.3$, not $0.7$.

:::theorem thm-floorbasic | The defining inequalities | ; floor function, inequalities
For a real number $x$ and an integer $n$:
1. $\lfloor x\rfloor=n$ exactly when $n\le x<n+1$, and exactly when $x-1<n\le x$.
2. $\lceil x\rceil=n$ exactly when $n-1<x\le n$, and exactly when $x\le n<x+1$.
3. $0\le\{x\}<1$, and $\{x\}=0$ exactly when $x$ is an integer.
4. $\lceil x\rceil=\lfloor x\rfloor$ if $x$ is an integer, and $\lceil x\rceil=\lfloor x\rfloor+1$ otherwise.
:::

__Proof.__ For part 1, if $n=\lfloor x\rfloor$ then $n\le x$, and $n+1>x$ because $n+1$ is an integer larger than the greatest one not exceeding $x$. Conversely, if $n\le x<n+1$, then $n$ is an integer not exceeding $x$, and every larger integer is at least $n+1>x$, so $n$ is the greatest. The second form rearranges $x<n+1$ as $x-1<n$. Part 2 is the same argument with the inequalities reversed. Part 3 subtracts $\lfloor x\rfloor$ from $\lfloor x\rfloor\le x<\lfloor x\rfloor+1$. For part 4, both are $x$ when $x$ is an integer; otherwise $n=\lfloor x\rfloor$ has $n<x<n+1$, and $n+1$ is the least integer not less than $x$. $\square$

To find $\lfloor x\rfloor$ for a complicated $x$, it is enough to trap $x$ between consecutive integers: if $n\le x<n+1$, then $\lfloor x\rfloor=n$.

{{item:c-evalfl}}

{{item:c-sandwich}}

{{item:ex-smt22}}

### Practice

{{item:p-hmmt07}}

{{item:p-mmaths14}}

{{item:p-ahsme70}}`
    },
    "A2.7.4": {
      body: String.raw`:::theorem thm-floorprops | Properties of the floor function | ; floor function, properties
For real numbers $x$ and $y$ and an integer $n$:
1. $\lfloor x+n\rfloor=\lfloor x\rfloor+n$ and $\{x+n\}=\{x\}$.
2. $\lfloor -x\rfloor=-\lceil x\rceil$. Hence $\lfloor x\rfloor+\lfloor -x\rfloor$ is $0$ if $x$ is an integer and $-1$ otherwise.
3. $\lfloor x+y\rfloor=\lfloor x\rfloor+\lfloor y\rfloor$ if $\{x\}+\{y\}<1$, and $\lfloor x+y\rfloor=\lfloor x\rfloor+\lfloor y\rfloor+1$ if $\{x\}+\{y\}\ge1$.
4. For a positive integer $k$, $\lfloor kx\rfloor=k\lfloor x\rfloor+\lfloor k\{x\}\rfloor$, and $0\le\lfloor k\{x\}\rfloor\le k-1$.
:::

For part 1, add $n$ to $\lfloor x\rfloor\le x<\lfloor x\rfloor+1$: the integer $\lfloor x\rfloor+n$ satisfies $\lfloor x\rfloor+n\le x+n<\lfloor x\rfloor+n+1$, so it is $\lfloor x+n\rfloor$ ({{ref:thm-floorbasic}}). Then $\{x+n\}=x+n-\lfloor x\rfloor-n=\{x\}$. For part 2, let $m=\lceil x\rceil$, so $m-1<x\le m$; then $-m\le -x<-m+1$, and $\lfloor -x\rfloor=-m$. So $\lfloor x\rfloor+\lfloor -x\rfloor=\lfloor x\rfloor-\lceil x\rceil$, which is $0$ or $-1$ by {{ref:thm-floorbasic}}, part 4. For part 3, $x+y=\lfloor x\rfloor+\lfloor y\rfloor+\left(\{x\}+\{y\}\right)$, so by part 1, $\lfloor x+y\rfloor=\lfloor x\rfloor+\lfloor y\rfloor+\big\lfloor\{x\}+\{y\}\big\rfloor$, and $0\le\{x\}+\{y\}<2$. Part 4 is part 1 applied to $kx=k\lfloor x\rfloor+k\{x\}$, with $0\le k\{x\}<k$.

Part 1 says that integers pass freely in and out of a floor. Nothing else does: $\lfloor 2x\rfloor$ need not be $2\lfloor x\rfloor$, and $\lfloor -x\rfloor$ need not be $-\lfloor x\rfloor$.

{{item:c-props}}

### Naming the floor

In an equation that contains $\lfloor x\rfloor$, give the floor a name, $n=\lfloor x\rfloor$. The equation then becomes an ordinary equation for $x$ in terms of $n$. Solve it, and impose $n\le x<n+1$ ({{ref:thm-floorbasic}}). That inequality allows only some integers $n$, and each allowed $n$ gives its solutions. Writing $x=n+f$ with $f=\{x\}$ and $0\le f<1$ does the same job when the fractional part appears.

{{item:c-eq}}

{{item:ex-amc23}}

{{item:ex-bmt21}}

{{item:ex-aime91}}

### Practice

{{item:p-lehigh24}}

{{item:p-amc19}}

{{item:p-bmt21}}

{{item:p-bmt24}}

{{item:p-ahsme85}}`
    },
    "A2.7.5": {
      body: String.raw`The graph of the floor function is a staircase ({{ref:fig:stairs}}).

{{fig:stairs}}

:::theorem thm-stair | Staircases and sawtooth | ; floor function, graph
1. The graph of $y=\lfloor x\rfloor$ has the value $k$ on $[k,k+1)$ and jumps up by $1$ at each integer. The ceiling has the value $k$ on $(k-1,k]$. The fractional part is a sawtooth: on each $[k,k+1)$, $\{x\}=x-k$, rising from $0$ toward $1$, and $\{x\}$ is periodic with period $1$.
2. If $g$ is increasing on an interval $I$, then for each integer $k$ the inputs in $I$ with $\lfloor g(x)\rfloor=k$, namely those with $k\le g(x)<k+1$, form an interval (possibly empty), and these intervals come in the order of $k$.
3. For a positive integer $m$, $\lfloor\sqrt n\rfloor=m$ exactly for the $2m+1$ integers $n$ with $m^2\le n\le m^2+2m$.
:::

__Proof.__ Part 1 is {{ref:thm-floorbasic}} with {{ref:thm-floorprops}}, part 1. For part 2, if $u<w<v$ and $u$, $v$ have $k\le g(u)$ and $g(v)<k+1$, then $k\le g(u)<g(w)<g(v)<k+1$; and if $\lfloor g(u)\rfloor<\lfloor g(v)\rfloor$ then $u<v$, since $g$ is increasing. For part 3, $m\le\sqrt n<m+1$ means $m^2\le n<(m+1)^2=m^2+2m+1$. $\square$

Two methods come from the theorem. On each tooth $[n,n+1)$ the fractional part is the ordinary linear function $x-n$, so an equation in $\{x\}$ is solved one tooth at a time. And a sum of floors of an increasing function is computed level by level: group the terms on which the floor has the same value, count them, and add.

{{item:c-stair}}

{{item:ex-amc18}}

{{fig:sawtooth}}

{{item:ex-amc25}}

{{item:ex-aime12}}

### Practice

{{item:p-bmt23}}

{{item:p-fall21sym}}

{{item:p-ahsme80}}

{{item:p-amc20}}`
    },
    "A2.7.6": {
      body: String.raw`For functions $f$ and $g$, the function $M(x)=\max\big(f(x),g(x)\big)$ takes, at each $x$, the larger of the two values: its graph is the __upper envelope__ of the two graphs. Likewise $m(x)=\min\big(f(x),g(x)\big)$ has the __lower envelope__ as its graph. Both are piecewise, with breakpoints where $f(x)=g(x)$.

:::theorem thm-maxmin | The larger and the smaller of two numbers | ; maximum and minimum
For real numbers $a$ and $b$:
1. $\max(a,b)=\dfrac{a+b+|a-b|}2$ and $\min(a,b)=\dfrac{a+b-|a-b|}2$.
2. $\max(a,b)+\min(a,b)=a+b$, $\max(a,b)-\min(a,b)=|a-b|$ and $\max(a,b)\cdot\min(a,b)=ab$.
3. $\max(a,b)\le c$ exactly when $a\le c$ and $b\le c$; $\min(a,b)\ge c$ exactly when $a\ge c$ and $b\ge c$.
:::

__Proof.__ If $a\ge b$, then $|a-b|=a-b$, and the two formulas give $a$ and $b$; if $a<b$, they give $b$ and $a$. Either way $\{\max(a,b),\min(a,b)\}=\{a,b\}$, which gives part 2. Part 3 is the definition. $\square$

:::theorem thm-minmax | The lowest point of an upper envelope | ; upper envelope
Let $f$ be decreasing and $g$ increasing on an interval $I$, with $f(c)=g(c)$ for some $c$ in $I$. Then on $I$, $\max\big(f(x),g(x)\big)$ is least at $x=c$ and only there, with least value $f(c)$; and $\min\big(f(x),g(x)\big)$ is greatest at $x=c$ and only there, with greatest value $f(c)$.
:::

__Proof.__ For $x<c$ in $I$, $f(x)>f(c)=g(c)>g(x)$, so the maximum is $f(x)>f(c)$ and the minimum is $g(x)<g(c)$. For $x>c$ the roles change: $g(x)>g(c)=f(c)>f(x)$. So every $x\ne c$ gives a larger maximum and a smaller minimum than $c$ does. $\square$

The maximum of two increasing functions is increasing, and so is their minimum: if $u<v$, then $\min\big(f(u),g(u)\big)\le f(u)<f(v)$, and likewise it is less than $g(v)$. So the theorem also applies when $f$ and $g$ are themselves maxima or minima of several functions. For the upper envelope of several lines, the least value is where a falling line meets a rising one ({{ref:fig:envelope}}).

{{item:c-maxform}}

{{item:ex-own-env}}

{{fig:envelope}}

{{item:ex-hmmt19}}

### Practice

{{item:p-lehigh25}}

{{item:p-own-minmax}}

{{item:p-arml18}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A piecewise function is solved piece by piece, keeping only the solutions inside each piece's part ({{ref:def-piecewise}}), and it is increasing exactly when its pieces are increasing and the left piece stays below the right piece's first value ({{ref:thm-pw-incr}}). The graph of $|f(x)|$ reflects the negative part of $y=f(x)$ up, and the graph of $f(|x|)$ mirrors the right half ({{ref:thm-absgraph}}). A sum of distances has slope $L-R$ between its breakpoints and is least at the median, or on the middle interval for an even number of points, with the weighted version for $\sum w_i|x-a_i|$ ({{ref:thm-median}}). The floor is trapped by $n\le x<n+1$ ({{ref:thm-floorbasic}}); integers pass through it, $\lfloor-x\rfloor=-\lceil x\rceil$, and the floor of a sum is the sum of the floors or one more ({{ref:thm-floorprops}}). Floors of an increasing function form a staircase, and $\lfloor\sqrt n\rfloor=m$ for $2m+1$ integers $n$ ({{ref:thm-stair}}). The maximum and minimum of two numbers are expressed by an absolute value ({{ref:thm-maxmin}}), and the upper envelope of a falling and a rising function is lowest where they cross ({{ref:thm-minmax}}).

### Signals to look for

- A function given by cases: solve on each case and check the answer against the case's condition.
- "Exactly two (or three) solutions" with a parameter: draw the graph and slide a horizontal line; the count changes at turning points and breakpoints.
- Nested absolute values: build the graph one layer at a time.
- A sum of absolute values of linear terms: find where the slope changes sign, at the median of the breakpoints or the weighted median.
- An equation with $\lfloor x\rfloor$: name it $n$, solve for $x$, impose $n\le x<n+1$.
- An equation with $\{x\}$: work on one tooth $[n,n+1)$ at a time, where $\{x\}=x-n$.
- $\lfloor -x\rfloor$, or terms $\lfloor y\rfloor$ and $\lfloor -y\rfloor$ in one sum: $\lfloor y\rfloor+\lfloor -y\rfloor$ is $-1$ unless $y$ is an integer.
- A sum $\sum\lfloor g(k)\rfloor$: group equal values into levels.
- Which integers $n$ can equal $x\lfloor x\rfloor$ or a similar expression: on each interval $[m,m+1)$ the expression is an ordinary increasing function; list its integer values interval by interval.
- $\max$ or $\min$ in an equation: replace them using $\max-\min=|a-b|$ and $\max+\min=a+b$, or split into the cases $a\ge b$ and $a<b$.
- The least value of a maximum: find where a falling piece meets a rising one.

### Where this goes next

Chapter A2.8 combines and reverses functions: composite and inverse functions. A rule applied several times, as in 1996 AHSME 12, is a composite, and reversing a piecewise rule piece by piece, as there, is how inverses of piecewise functions are found.

### Reference cards

- [[piecewise-graph-counting]] Counting solutions as intersections of graphs.
- [[abs-value-graphing]] Graphing $|f(x)|$ and $f(|x|)$ by reflections.
- [[median-minimizes-abs]] A sum of distances on a line is least at the median.
- [[floor-basics]] The floor, the ceiling and the fractional part.
- [[name-the-floor]] Naming $\lfloor x\rfloor$ and $\{x\}$ as two unknowns.
- [[hermite-identity]] Splitting a floor of a multiple into shifted floors, as in $\lfloor 2x\rfloor=\lfloor x\rfloor+\left\lfloor x+\tfrac12\right\rfloor$.
- [[group-equal-floors]] Grouping the terms of a sum of floors by their common value.`
  },
  items: {
    "open-flat": {
      kind: "checkpoint",
      q: String.raw`For how many real numbers $x$ is $|x-1|+|x-3|=2$?`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`infinitely many`],
      answer: "D",
      solution: String.raw`$|x-1|+|x-3|$ is the sum of the distances from $x$ to $1$ and to $3$ (A1.8.3). It is at least the distance $2$ between $1$ and $3$, with equality for every $x$ between them. Directly: for $1\le x\le3$ the expression is $(x-1)+(3-x)=2$, so every $x$ in $[1,3]$ is a solution, and there are infinitely many.`
    },
    "c-piece": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=x^2-1$ for $x<2$ and $f(x)=5-x$ for $x\ge2$. How many real solutions does $f(x)=3$ have?`,
      answer: "2",
      solution: String.raw`On $x<2$: $x^2=4$ gives $x=\pm2$, and only $-2$ lies in $x<2$. On $x\ge2$: $5-x=3$ gives $x=2$, which lies in $x\ge2$. So there are two solutions, $-2$ and $2$. The value $x=2$ is found by both formulas, but it belongs only to the second piece.`
    },
    "ex-own-two": {
      kind: "example",
      title: "Counting solutions with a parameter",
      problem: String.raw`Let $f(x)=-x^2-4x$ for $x<0$ and $f(x)=x^2-4x$ for $x\ge0$. For each real number $k$, find the number of solutions of $f(x)=k$. For which $k$ are there exactly two?`,
      solution: String.raw`In vertex form the pieces are $-(x+2)^2+4$ for $x<0$ and $(x-2)^2-4$ for $x\ge0$. So the left piece rises to $4$ at $x=-2$ and then falls toward $0$, and the right piece falls from $f(0)=0$ to $-4$ at $x=2$ and then rises without bound (Section A2.6.2). Since $f(-x)=-f(x)$, the graph is symmetric about the origin ({{ref:fig:pieces}}).

Each monotonic stretch takes each value between its end values exactly once: at most once because it is monotonic (Section A2.5.1), and at least once because a quadratic's graph has no breaks (Section A2.2.6):
- the left piece on $(-\infty,-2]$ takes each $k\le4$ once, and on $[-2,0)$ each $k$ with $0<k\le4$ once;
- the right piece on $[0,2]$ takes each $k$ with $-4\le k\le0$ once, and on $[2,\infty)$ each $k\ge-4$ once.

Adding up, with $x=-2$ and $x=2$ counted once each:
- $k>4$ or $k<-4$: one solution;
- $k=4$ or $k=-4$: two solutions;
- $-4<k<4$: three solutions ($k=0$ gives $-4$, $0$ and $4$).

So there are exactly two solutions only for $k=\pm4$, where the line $y=k$ passes through a turning point. The count changes only at the heights $\pm4$ of the turning points; the breakpoint at $0$ does not change it, since the two pieces join there without a break.`
    },
    "c-incr": {
      kind: "checkpoint",
      q: String.raw`Let $f(x)=x+a$ for $x<1$ and $f(x)=x^2$ for $x\ge1$. For which $a$ is $f$ increasing on $\mathbb R$?`,
      choices: [String.raw`$a\le0$`, String.raw`$a<0$`, String.raw`$a\ge0$`, String.raw`$a\le1$`],
      answer: "A",
      solution: String.raw`Both pieces are increasing on their parts. By {{ref:thm-pw-incr}}, part 2, the condition is $1+a\le1^2$, that is, $a\le0$. At $a=0$ the left piece approaches $1$ but never reaches it, so $f$ is still increasing; (B) wrongly excludes that case.`
    },
    "ex-ahsme96": {
      kind: "example", slug: "1996-ahsme-12",
      title: "Reversing a rule piece by piece",
      solution: String.raw`Work backward. A value $f(m)=27$ could come from either piece. If $m$ is odd, $m+3=27$ gives $m=24$, which is not odd: rejected. If $m$ is even, $\frac m2=27$ gives $m=54$, which is even. So $f(f(k))=54$.

Next, $f(j)=54$ with $j=f(k)$. The odd piece gives $j=51$, which is odd, and the even piece gives $j=108$, which is even: both are possible so far. But $k$ is odd, so $j=f(k)=k+3$ is even, and $j=108$, $k=105$. Check: $f(105)=108$, $f(108)=54$, $f(54)=27$. The sum of the digits of $105$ is $6$: choice (B).

Each step produced one candidate per piece, and each candidate had to satisfy the condition of the piece that produced it.`
    },
    "p-ahsme97": {
      kind: "practice", slug: "1997-ahsme-8",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Within each tier the cost increases with $n$, so the cheapest way to buy more than $n$ books is $n+1$ books or the first number of a later tier, $25$ or $49$. Now $C(25)=275$ and $C(49)=490$. In the first tier, $12n>275$ for $n=23$ and $24$ ($276$ and $288$). In the second tier, $11n>490$ for $n=45$, $46$, $47$, $48$ ($495$ to $528$). In the first tier $12n\le288<490$, so $49$ books never help there. That is $2+4=6$ values: choice (D).`
    },
    "p-twolevels": {
      kind: "practice",
      answer: "7",
      problem: String.raw`Let
$$f(x)=\begin{cases}x+4,&x<0,\\(x-2)^2,&x\ge0.\end{cases}$$
How many real solutions does $f(f(x))=1$ have?`,
      solution: String.raw`__First $f(y)=1$.__ On the left piece $y+4=1$ gives $y=-3$, which is negative. On the right piece $(y-2)^2=1$ gives $y=1$ and $y=3$, both at least $0$. So $f(x)$ must be $-3$, $1$ or $3$.

__Then $f(x)=y$ for each value.__ The left piece gives $x=y-4$ whenever $y<4$, and the right piece gives $x=2\pm\sqrt y$ when $y\ge0$, as long as $x\ge0$.
- $f(x)=-3$: only $x=-7$, since a square is not negative.
- $f(x)=1$: $x=-3$, $x=1$ and $x=3$.
- $f(x)=3$: $x=-1$ and $x=2\pm\sqrt3$, and $2-\sqrt3>0$.

Different values of $f(x)$ come from different $x$, so there are $1+3+3=7$ solutions.`
    },
    "p-own-three": {
      kind: "practice",
      problem: String.raw`Let
$$f(x)=\begin{cases}2x+6,&x<-1,\\x^2,&-1\le x<2,\\6-x,&x\ge2.\end{cases}$$
The equation $f(x)=k$ has exactly three real solutions when $p<k<q$, and also when $k=r$ for one value $r$ outside that interval. Find $p+q+r$.`,
      answer: "5", prompt: "Enter the value.",
      solution: String.raw`The left piece takes each value below $4$ once (not $4$, since $x<-1$). The middle piece takes each value in $(0,1]$ twice (at $\pm\sqrt k$), the value $0$ once, and each value in $(1,4)$ once (at $\sqrt k$; $-\sqrt k<-1$ is outside). The right piece takes each value at most $4$ once (at $x=6-k\ge2$). Adding up:
- $k>4$: none; $k=4$: one ($x=2$);
- $1<k<4$: three; $0<k\le1$: four;
- $k=0$: three ($-3$, $0$, $6$); $k<0$: two.

So $(p,q)=(1,4)$ and $r=0$, and $p+q+r=5$.`
    },
    "c-absgraph": {
      kind: "checkpoint",
      q: String.raw`How many real solutions does $\left|x^2-4x\right|=3$ have?`,
      answer: "4",
      solution: String.raw`By {{ref:thm-absgraph}}, part 1, the graph is the parabola $y=x^2-4x$ with its part between $0$ and $4$ reflected up into a hump of height $4$ at $x=2$. The line $y=3$ meets the hump twice and each outer arm once. Algebraically, $x^2-4x=3$ gives $x=2\pm\sqrt7$, and $x^2-4x=-3$ gives $x=1$ and $x=3$.`
    },
    "ex-bmt17": {
      kind: "example", slug: "2017-bmt-analysis-5",
      title: "A nested absolute value",
      solution: String.raw`Build the graph one layer at a time. The graph of $y=|x-1|$ is a V with vertex $(1,0)$. Subtracting $4$ moves the vertex to $(1,-4)$, and the V now crosses the axis at $-3$ and $5$. Taking the absolute value reflects the part between $-3$ and $5$ up ({{ref:thm-absgraph}}, part 1): the graph is a W, down to $0$ at $-3$, up to a peak $(1,4)$, down to $0$ at $5$, and up again ({{ref:fig:nested}}).

A horizontal line $y=c$ meets the W twice if $c=0$, four times if $0<c<4$, three times if $c=4$, and twice if $c>4$. So $y=4$. As a check, $\big||x-1|-4\big|=4$ means $|x-1|=8$ or $|x-1|=0$, so $x=-7$, $9$ or $1$.`
    },
    "ex-ahsme99": {
      kind: "example", slug: "1999-ahsme-22",
      title: "Two V-shaped graphs",
      solution: String.raw`The first graph is an upside-down V with vertex $(a,b)$: slope $1$ to the left of $a$ and $-1$ to the right. The second is a V with vertex $(c,d)$. The slope from $(2,5)$ to $(8,3)$ is $-\frac13$, not $\pm1$, so the two points are not on one arm of either graph: on each graph, $(2,5)$ is on the left arm and $(8,3)$ on the right.

The left arm of the upside-down V has slope $1$ and passes through $(2,5)$; its right arm has slope $-1$ and passes through $(8,3)$; the arms meet at the vertex $(a,b)$:
$$b=5+(a-2)=3+(8-a),$$
so $a=4$ and $b=7$. On the V the slopes are $-1$ and $1$: $d=5-(c-2)=3-(8-c)$, so $c=6$ and $d=1$. Then $a+c=10$: choice (C).

The four arms between the two points form a rectangle with sides of slopes $\pm1$, whose opposite corners are $(2,5)$ and $(8,3)$, and $(a,b)$ and $(c,d)$. The diagonals of a rectangle bisect each other, so $a+c=2+8$ directly ({{ref:fig:two-vees}}).

{{fig:two-vees}}`
    },
    "c-median": {
      kind: "checkpoint",
      q: String.raw`Find the least value of $|x-1|+|x-4|+|x-6|+|x-10|$.`,
      answer: "11",
      solution: String.raw`By {{ref:thm-median}}, part 2, with four points the least value is taken on $[4,6]$. At $x=5$ it is $4+1+1+5=11$. Or pair the terms: $|x-1|+|x-10|\ge9$ and $|x-4|+|x-6|\ge2$, with equality in both for $4\le x\le6$.`
    },
    "ex-amc10": {
      kind: "example", slug: "2010-amc-12a-22",
      title: "A weighted median",
      solution: String.raw`Write $|kx-1|=k\left|x-\frac1k\right|$. This is a weighted sum of distances, with the point $\frac1k$ carrying the weight $k$ ({{ref:thm-median}}, part 3). The total weight is $1+2+\dots+119=7{,}140$. The slope at $x$ is the weight of the points $\frac1k$ below $x$ minus the weight of those above, so it changes sign where the weight of the points below $x$ reaches half the total, $3{,}570$.

The points below $x$ are those with large $k$. Now $1+2+\dots+84=\frac{84\cdot85}2=3{,}570$, so $85+86+\dots+119=3{,}570$ as well. For $\frac1{85}<x<\frac1{84}$ the points below $x$ are $\frac1{85},\dots,\frac1{119}$, of weight $3{,}570$, and those above are $\frac11,\dots,\frac1{84}$, also of weight $3{,}570$: the slope is $0$. Left of $\frac1{85}$ it is negative and right of $\frac1{84}$ positive, so the least value is taken on $\left[\frac1{85},\frac1{84}\right]$. At $x=\frac1{84}$,
$$\begin{aligned}f\left(\tfrac1{84}\right)&=\sum_{k=1}^{84}\left(1-\frac k{84}\right)+\sum_{k=85}^{119}\left(\frac k{84}-1\right)\\&=\left(84-\frac{3{,}570}{84}\right)+\left(\frac{3{,}570}{84}-35\right)=49.\end{aligned}$$
The least value is $49$: choice (A).`
    },
    "p-hmmt18": {
      kind: "practice", slug: "2018-hmmt-february-algebra-and-number-theory-1",
      answer: "18", prompt: "Enter the value.",
      solution: String.raw`The function $S(x)=|x-20|+|x+18|$ has slope $-2$ for $x<-18$, is constant $38$ on $[-18,20]$, and has slope $2$ for $x>20$. Then $D(x)=S(x)-(x+c)$ has slopes $-3$, $-1$ and $1$ on the three pieces, so it decreases up to $x=20$ and increases after. It has exactly one zero when its least value $D(20)=38-20-c$ is $0$, and none or two otherwise. So $c=18$: the line $y=x+18$ passes through the corner $(20,38)$ ({{ref:fig:corner-line}}).

{{fig:corner-line}}`
    },
    "p-aime83": {
      kind: "practice", slug: "1983-aime-2",
      answer: "15", prompt: "Enter the integer answer.",
      solution: String.raw`For $p\le x\le15$ the signs are fixed: $|x-p|=x-p$, $|x-15|=15-x$, and $|x-p-15|=p+15-x$ because $x\le15<p+15$. The sum is $30-x$, which is least at $x=15$, where it is $15$.`
    },
    "p-amc18": {
      kind: "practice", slug: "2018-amc-10a-12",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Substitute $x=3-3y$ and split by signs.
- If $0\le y\le1$, then $x\ge0$ and $|x|-|y|=3-4y=\pm1$, so $y=\frac12$ or $y=1$: the points $\left(\frac32,\frac12\right)$ and $(0,1)$.
- If $y>1$, then $x<0$ and $|x|-|y|=(3y-3)-y=2y-3=\pm1$, so $y=2$ (the value $y=1$ is excluded): the point $(-3,2)$.
- If $y<0$, then $x>3$ and $|x|-|y|=3-2y>3$, never $\pm1$.

Three pairs: choice (C). {{ref:fig:eight-rays}} shows the three points on the graph of the second equation.

{{fig:eight-rays}}`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-10b-13",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Replacing $x$ by $-x$, or $y$ by $-y$, does not change the inequality, so the region is symmetric in both axes, and its area is four times the area of its part in the first quadrant ({{ref:thm-absgraph}}, part 2). There the inequality is $|x-1|+|y-1|\le1$: the points within taxicab distance $1$ of $(1,1)$. That is the square with vertices $(0,1)$, $(1,0)$, $(2,1)$, $(1,2)$, whose diagonals have length $2$, so its area is $\frac{2\cdot2}2=2$; it lies in the first quadrant. The total area is $8$: choice (B). The region is drawn in {{ref:fig:four-squares}}.

{{fig:four-squares}}`
    },
    "c-evalfl": {
      kind: "checkpoint",
      q: String.raw`Compute $\left\lfloor -\frac73\right\rfloor+\left\lceil -\frac73\right\rceil+3\left\{-\frac73\right\}$.`,
      answer: "-3",
      solution: String.raw`$-3\le-\frac73<-2$, so the floor is $-3$ and the ceiling $-2$. The fractional part is $-\frac73-(-3)=\frac23$. The sum is $-3-2+2=-3$.`
    },
    "c-sandwich": {
      kind: "checkpoint",
      q: String.raw`Find $\left\lfloor\sqrt{100^2+3\cdot100}\right\rfloor$.`,
      answer: "101",
      solution: String.raw`For $n=100$: $(n+1)^2=n^2+2n+1\le n^2+3n<n^2+4n+4=(n+2)^2$. So $n+1\le\sqrt{n^2+3n}<n+2$, and the floor is $101$.`
    },
    "ex-smt22": {
      kind: "example", slug: "2022-smt-algebra-3",
      title: "Trapping a number between integers",
      solution: String.raw`The sum has $2064-2022+1=43$ terms, each between $\frac1{2064}$ and $\frac1{2022}$, and not all equal, so
$$\frac{43}{2064}<\frac1{2022}+\dots+\frac1{2064}<\frac{43}{2022}.$$
Taking reciprocals reverses the inequalities: the number $x$ in question satisfies
$$\frac{2022}{43}<x<\frac{2064}{43}=48.$$
Since $\frac{2022}{43}=47\tfrac1{43}>47$, we have $47<x<48$, and $\lfloor x\rfloor=47$.

Only bounds were needed, never the value of the sum; the bounds were good enough because they trap $x$ between consecutive integers.`
    },
    "p-hmmt07": {
      kind: "practice", slug: "2007-hmmt-february-algebra-1",
      answer: "2006", prompt: "Enter the value.",
      solution: String.raw`Divide the numerator and the denominator by $2004!$:
$$\begin{aligned}\frac{2007\cdot2006\cdot2005+1}{2006\cdot2005+2005}&=\frac{2007\cdot2006\cdot2005+1}{2005\cdot2007}\\&=2006+\frac1{2005\cdot2007}.\end{aligned}$$
This lies between $2006$ and $2007$, so the floor is $2006$.`
    },
    "p-mmaths14": {
      kind: "practice", slug: "2014-mmaths-individual-4",
      answer: "sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`If $a$ is an integer, then $\lceil a\rceil=\lfloor a\rfloor$ and the common difference is $0$, so the sequence is constant. So $a$ is not an integer, $\lceil a\rceil=\lfloor a\rfloor+1$ ({{ref:thm-floorbasic}}, part 4), the common difference is $1$, and we need $\lfloor a^2\rfloor=\lfloor a\rfloor+2$. With $n=\lfloor a\rfloor$: if $n=0$ then $a^2<1$ and $\lfloor a^2\rfloor=0\ne2$. If $n=1$ we need $3\le a^2<4$, that is, $\sqrt3\le a<2$. The least is $a=\sqrt3$, giving $1,2,3$.`
    },
    "p-ahsme70": {
      kind: "practice", slug: "1970-ahsme-25",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The number of ounces charged is the least integer not less than $W$, so the cost is $6\lceil W\rceil$. Let $m=\lceil W\rceil$. Then $m-1<W\le m$ ({{ref:thm-floorbasic}}), so $-m\le-W<-m+1$, and $\lfloor -W\rfloor=-m$. So the cost is $-6\lfloor -W\rfloor$: choice (E). Choice (D) fails when $W$ is a whole number of ounces.`
    },
    "c-props": {
      kind: "checkpoint",
      q: String.raw`Which of these holds for every real number $x$?`,
      choices: [String.raw`$\lfloor 2x\rfloor=2\lfloor x\rfloor$`, String.raw`$\lceil x+3\rceil=\lceil x\rceil+3$`, String.raw`$\lfloor -x\rfloor=-\lfloor x\rfloor$`, String.raw`$\left\lfloor x^2\right\rfloor=\lfloor x\rfloor^2$`],
      answer: "B",
      solution: String.raw`(B) is true: $\lceil x+3\rceil=-\lfloor -x-3\rfloor=-\left(\lfloor -x\rfloor-3\right)=\lceil x\rceil+3$ ({{ref:thm-floorprops}}, parts 1 and 2). The others fail at $x=\frac12$ for (A) and (C) ($1\ne0$ and $-1\ne0$), and at $x=1.5$ for (D) ($2\ne1$).`
    },
    "c-eq": {
      kind: "checkpoint",
      q: String.raw`Find the sum of all real numbers $x$ with $\lfloor x\rfloor=2x-3$.`,
      answer: "11/2",
      solution: String.raw`Let $n=\lfloor x\rfloor$. Then $x=\frac{n+3}2$, and $n\le\frac{n+3}2<n+1$ means $n\le3$ and $n>1$. So $n=2$ or $3$, giving $x=\frac52$ and $x=3$; both check. The sum is $\frac{11}2$.`
    },
    "ex-amc23": {
      kind: "example", slug: "2023-amc-10b-22",
      title: "Naming the floor",
      solution: String.raw`Let $n=\lfloor x\rfloor$. The equation gives $x=\frac{n^2+2}3$, and we need $n\le\frac{n^2+2}3<n+1$:
- $n\le\frac{n^2+2}3$ means $n^2-3n+2\ge0$, that is, $(n-1)(n-2)\ge0$, which holds for every integer $n$;
- $\frac{n^2+2}3<n+1$ means $n^2-3n-1<0$, that is, $\frac{3-\sqrt{13}}2<n<\frac{3+\sqrt{13}}2$, about $-0.30<n<3.30$.

So $n=0,1,2,3$, giving $x=\frac23$, $1$, $2$, $\frac{11}3$. Each checks; for instance $\left\lfloor\frac{11}3\right\rfloor^2-3\cdot\frac{11}3+2=9-11+2=0$. There are four solutions: choice (B).`
    },
    "ex-bmt21": {
      kind: "example", slug: "2021-bmt-algebra-3",
      title: "A nested floor",
      solution: String.raw`The integers come out of the floors ({{ref:thm-floorprops}}, part 1): with $n=\lfloor x\rfloor$, $\lfloor x+2\rfloor=n+2$, and
$$\big\lfloor x(n+2)+2\big\rfloor=\big\lfloor x(n+2)\big\rfloor+2=10,$$
so $8\le x(n+2)<9$, with $n\le x<n+1$. Take the cases by $n$.
- $n\ge3$: $x(n+2)\ge3\cdot5=15$. No.
- $n=2$: $8\le4x<9$, so $2\le x<\frac94$, inside $[2,3)$. These all work.
- $n=1$: $3x\ge8$ needs $x\ge\frac83>2$. No. $n=0,-1,-2$: $x(n+2)$ is less than $2$ or is $0$. No.
- $n=-3$: $-x\ge8$ needs $x\le-8$, outside $[-3,-2)$. No.
- $n=-4$: $8\le-2x<9$ gives $-\frac92<x\le-4$, and with $-4\le x<-3$ only $x=-4$ remains. It works: $\lfloor -4\cdot(-2)+2\rfloor=10$.
- $n\le-5$: $x<n+1\le-4$ and $n+2\le-3$, so $x(n+2)>4\cdot3=12$. No.

The solutions are $x=-4$ and $2\le x<\frac94$. Every solution is less than $\frac94$, and solutions come arbitrarily close to it, so $C=\frac94$. The negative cases needed care: there the inequality $8\le x(n+2)$ reverses when divided by $n+2$.`
    },
    "ex-aime91": {
      kind: "example", slug: "1991-aime-6",
      title: "Terms that take two values",
      solution: String.raw`There are $91-19+1=73$ terms, and each $r+\frac k{100}$ lies in $[r,r+1)$, so each term is $\lfloor r\rfloor$ or $\lfloor r\rfloor+1$ ({{ref:thm-floorprops}}, part 3). Since $73\cdot7=511\le546<584=73\cdot8$, $\lfloor r\rfloor=7$, and $546-511=35$ terms equal $8$.

The terms increase with $k$, so the last $35$ terms, $k=57,\dots,91$, equal $8$ and the first $38$, $k=19,\dots,56$, equal $7$:
$$r+\frac{56}{100}<8\le r+\frac{57}{100},\qquad 7.43\le r<7.44.$$
So $743\le100r<744$, and $\lfloor100r\rfloor=743$.`
    },
    "p-lehigh24": {
      kind: "practice", slug: "2024-lehigh-math-contest-8",
      answer: "0, 3/2", prompt: "Enter all values, separated by commas.",
      solution: String.raw`Write $x=n+f$ with $n=\lfloor x\rfloor$ and $0\le f<1$. The equation is $n^2=(n+f)f+f^2$, that is, $n^2-nf-2f^2=0$, which factors as $(n-2f)(n+f)=0$. If $n=2f$, then $n$ is an integer in $[0,2)$: $n=0$, $f=0$ gives $x=0$, and $n=1$, $f=\frac12$ gives $x=\frac32$. If $n=-f$, then $n$ is an integer in $(-1,0]$, so $n=f=0$ and $x=0$ again. The solutions are $0$ and $\frac32$.`
    },
    "p-bmt24": {
      kind: "practice", slug: "2024-bmt-algebra-4",
      hints: [String.raw`For large $x$, how large is $\left\lfloor\frac x{20}\right\rfloor-\left\lceil\frac x{24}\right\rceil$?`],
      answer: "699", prompt: "Enter the integer answer.",
      solution: String.raw`The integers come out: $\left\lfloor\frac x{20}\right\rfloor+20=\left\lceil\frac x{24}\right\rceil+24$, so $\left\lfloor\frac x{20}\right\rfloor-\left\lceil\frac x{24}\right\rceil=4$. Since $\lfloor u\rfloor>u-1$ and $\lceil v\rceil<v+1$,
$$4>\frac x{20}-1-\frac x{24}-1=\frac x{120}-2,$$
so $x<720$. For $700\le x\le719$: $\left\lfloor\frac x{20}\right\rfloor=35$ and $29<\frac x{24}<30$, so the difference is $5$. At $x=699$: $\lfloor34.95\rfloor=34$ and $\lceil29.125\rceil=30$, a difference of $4$. The greatest $x$ is $699$.`
    },
    "p-ahsme85": {
      kind: "practice", slug: "1985-ahsme-30",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $n=\lfloor x\rfloor$. Then $4x^2=40n-51$, so $40n-51\ge0$ and $n\ge2$; hence $x>0$ and $x=\frac{\sqrt{40n-51}}2$. The condition $n\le x<n+1$ becomes $4n^2\le40n-51<4(n+1)^2$:
- $4n^2-40n+51\le0$ holds for $\frac32\le n\le\frac{17}2$;
- $4n^2-32n+55>0$ holds for $n<\frac52$ or $n>\frac{11}2$.

So $n=2,6,7,8$, four solutions: choice (E).`
    },
    "p-bmt21": {
      kind: "practice", slug: "2021-bmt-algebra-5",
      answer: "-1/2021", prompt: "Enter the exact value.",
      solution: String.raw`Write $x=n+f$. The equation is $nf=2020(n+f)$, so $f(n-2020)=2020n$, and $n\ne2020$ (else $n=0$). So $f=\frac{2020n}{n-2020}$, and we need $0\le f<1$. If $n=0$, then $f=0$ and $x=0$. If $0<n<2020$, then $f<0$. If $n>2020$, then $f>2020$. If $n<0$, then $f=\frac{2020|n|}{|n|+2020}$, which is less than $1$ exactly when $2019|n|<2020$, so $n=-1$ and $f=\frac{2020}{2021}$, giving $x=-\frac1{2021}$. The sum of the solutions is $0-\frac1{2021}=-\frac1{2021}$.`
    },
    "p-amc19": {
      kind: "practice", slug: "2019-amc-10b-9",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x\ge0$, $f(x)=\lfloor x\rfloor-\lfloor x\rfloor=0$. For $x<0$, $\lfloor x\rfloor\le-1$, so $|\lfloor x\rfloor|=-\lfloor x\rfloor$ and $f(x)=\lfloor -x\rfloor+\lfloor x\rfloor$, which is $0$ at integers and $-1$ elsewhere ({{ref:thm-floorprops}}, part 2). The range is $\{-1,0\}$: choice (A).`
    },
    "c-stair": {
      kind: "checkpoint",
      q: String.raw`How many real numbers $x$ satisfy $x=4\{x\}$?`,
      answer: "3",
      solution: String.raw`Write $x=n+f$. Then $n+f=4f$, so $f=\frac n3$, which lies in $[0,1)$ for $n=0,1,2$. The solutions are $0$, $\frac43$, $\frac83$. On the graph, the line $y=\frac x4$ meets the teeth over $[0,1)$, $[1,2)$ and $[2,3)$; over $[3,4)$ the tooth stays below it, and it reaches height $1$ at $x=4$.`
    },
    "ex-amc18": {
      kind: "example", slug: "2018-amc-10b-25",
      title: "A parabola across the teeth",
      solution: String.raw`The equation says $\{x\}=\frac{x^2}{10{,}000}$. Since $\{x\}<1$, every solution has $x^2<10{,}000$, so $|x|<100$, and only the teeth $[n,n+1)$ with $-100\le n\le99$ can contain solutions. Work tooth by tooth ({{ref:thm-stair}}): on $[n,n+1)$ the equation is $H(x)=0$, where
$$H(x)=(x-n)-\frac{x^2}{10{,}000}.$$
For $u<v$ in $[n,n+1]$ with $|u|,|v|\le100$,
$$H(v)-H(u)=(v-u)\left(1-\frac{u+v}{10{,}000}\right)>0,$$
so $H$ is increasing there and has at most one zero. At the left end, $H(n)=-\frac{n^2}{10{,}000}\le0$; at the right end, $H(n+1)=1-\frac{(n+1)^2}{10{,}000}$.
- If $|n+1|<100$, then $H(n+1)>0$, and $H$, a quadratic with no breaks, has exactly one zero in $[n,n+1)$ (Section A2.2.6).
- Otherwise $H(n+1)\le0$, and $H<H(n+1)\le0$ on $[n,n+1)$: no zero.

So each $n$ with $-100\le n\le98$ contributes exactly one solution: $199$ solutions, choice (C). The tooth $[99,100)$ gives none: there the parabola reaches height $1$ only at $x=100$, where the sawtooth has dropped back to $0$. {{ref:fig:sawtooth}} shows the same picture with $16$ in place of $10{,}000$: seven solutions, for $n=-4,\dots,2$.`
    },
    "ex-amc25": {
      kind: "example", slug: "2025-amc-10b-18",
      title: "A floor sum by levels",
      solution: String.raw`Group the terms by level ({{ref:thm-stair}}, part 3): $\lfloor\sqrt k\rfloor=m$ for the $2m+1$ values $m^2\le k\le m^2+2m$. Since $44^2+2\cdot44=2024$, the levels $m=1,\dots,44$ are complete, and $k=2025=45^2$ adds one term $45$. So
$$\begin{aligned}\sum_{k=1}^{2025}\lfloor\sqrt k\rfloor&=\sum_{m=1}^{44}m(2m+1)+45\\&=2\cdot\frac{44\cdot45\cdot89}6+\frac{44\cdot45}2+45.\end{aligned}$$
That is $58740+990+45=59775$, with ones digit $5$: choice (D).`
    },
    "ex-aime12": {
      kind: "example", slug: "2012-aime-ii-10",
      title: "The values of $x\\lfloor x\\rfloor$",
      solution: String.raw`For $0<x<1$, $x\lfloor x\rfloor=0$. For $x$ in $[m,m+1)$ with $m\ge1$, $x\lfloor x\rfloor=mx$, which increases from $m^2$ toward $m^2+m$ without reaching it, and takes every value in between. So the positive integers it takes are
$$m^2,\ m^2+1,\ \dots,\ m^2+m-1,$$
which is $m$ integers for each $m$, in blocks that do not overlap. The block for $m=31$ is $961,\dots,991$, all less than $1000$, and the block for $m=32$ starts at $1024$. The count is $1+2+\dots+31=496$.`
    },
    "p-amc20": {
      kind: "practice", slug: "2020-amc-10b-24",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $m=\lfloor\sqrt n\rfloor$, so $n=70m-1000$, and we need $m^2\le70m-1000<(m+1)^2$.
- $m^2-70m+1000\le0$ means $(m-20)(m-50)\le0$: $20\le m\le50$.
- $m^2-68m+1001>0$ means $m<34-\sqrt{155}\approx21.55$ or $m>34+\sqrt{155}\approx46.45$.

So $m=20,21,47,48,49,50$, giving $n=400$, $470$, $2290$, $2360$, $2430$, $2500$: six values, choice (C).`
    },
    "p-bmt23": {
      kind: "practice", slug: "2023-bmt-algebra-4",
      answer: "388", prompt: "Enter the value.",
      solution: String.raw`On $[n,n+1]$, $f$ is linear from $n^2$ to $(n+1)^2$, so $f(x)=n^2+(x-n)(2n+1)$. With $n=\lfloor x\rfloor$ this is $g\big(x,\lfloor x\rfloor\big)$ for
$$\begin{aligned}g(x,y)&=y^2+(x-y)(2y+1)\\&=(2y+1)x-y^2-y.\end{aligned}$$
Then $g(20,23)=47\cdot20-529-23=388$.`
    },
    "p-ahsme80": {
      kind: "practice", slug: "1980-ahsme-25",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $1+3+\dots+(2j-1)=j^2$, the odd number $2j-1$ fills the positions $n$ with $(j-1)^2<n\le j^2$, that is, $(j-1)^2\le n-1<j^2$, which says $\lfloor\sqrt{n-1}\rfloor=j-1$. So $a_n=2\lfloor\sqrt{n-1}\rfloor+1$: $b=2$, $c=-1$, $d=1$, and $b+c+d=2$, choice (C).`
    },
    "p-fall21sym": {
      kind: "practice", slug: "2021-fall-amc-10a-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Replace $x$ by $1-x$: $f(1-x)=|\lfloor1-x\rfloor|-|\lfloor x\rfloor|=-f(x)$, which is symmetry about the point $\left(\frac12,0\right)$ (Section A2.5.4): choice (D) ({{ref:fig:p-fall21sym}}). The values $f(-1)=-1$, $f(0)=-1$, $f(1)=1$ and $f(2)=1$ rule out the others: $f(1)\ne f(-1)$ (the $y$-axis), $f(0)\ne0$ (the origin), $f(0)\ne f(2)$ (the line $x=1$), and $f(1)\ne0$ (the point $(1,0)$).

{{fig:p-fall21sym}}`
    },
    "c-maxform": {
      kind: "checkpoint",
      q: String.raw`For all real $x$ and $y$, $\max(x,y)-\min(x,y)$ equals`,
      choices: [String.raw`$x-y$`, String.raw`$|x-y|$`, String.raw`$|x|-|y|$`, String.raw`$\big||x|-|y|\big|$`],
      answer: "B",
      solution: String.raw`The larger minus the smaller is $|x-y|$ ({{ref:thm-maxmin}}, part 2). At $x=1$, $y=-1$ the difference is $2$, which rules out (C) and (D), and $x=-1$, $y=1$ rules out (A).`
    },
    "ex-own-env": {
      kind: "example",
      title: "The envelopes of three lines",
      problem: String.raw`Let $M(x)$ and $m(x)$ be the greatest and the least of $3x-2$, $6-x$ and $\frac x2+1$. Find the least value of $M$ and the greatest value of $m$.`,
      solution: String.raw`For $M$: the falling line $6-x$ and the rising line $3x-2$ meet at $x=2$, both equal to $4$. By {{ref:thm-minmax}}, $\max(6-x,3x-2)\ge4$, with equality only at $x=2$. Then $M(x)\ge\max(6-x,3x-2)\ge4$, and $M(2)=\max(4,4,2)=4$. So the least value of $M$ is $4$.

For $m$: the two rising lines give the rising function $\min\left(3x-2,\frac x2+1\right)$, and it meets the falling line $6-x$ where $\frac x2+1=6-x$, at $x=\frac{10}3$ (there $3x-2=8$ is larger, so the minimum of the two rising lines is $\frac83$). By {{ref:thm-minmax}}, the greatest value of $m$ is $\frac83$, at $x=\frac{10}3$ ({{ref:fig:envelope}}).

In each part one of the three lines does not matter near the answer: $\frac x2+1$ is below the others at $x=2$, and $3x-2$ is above them at $x=\frac{10}3$. Deciding which functions are active near the extreme point is the work; the theorem does the rest.`
    },
    "ex-hmmt19": {
      kind: "example", slug: "2019-hmmt-november-general-8",
      title: "Removing max and min",
      solution: String.raw`Rearranged, the equation is $x^2-y^2=\max(x,y)-\min(x,y)=|x-y|$ ({{ref:thm-maxmin}}, part 2). So $(x-y)(x+y)=|x-y|$: either $x=y$, or $x+y=1$ with $x>y$, or $x+y=-1$ with $x<y$.
- $x=y$: $2x^2<2019$ means $x^2\le1009$, so $|x|\le31$: $63$ pairs.
- $x+y=1$, $x>y$: then $y=1-x$ and $x\ge1$, and $x^2+(1-x)^2<2019$ means $x(x-1)<1009$, so $x\le32$ (since $32\cdot31=992$ and $33\cdot32=1056$): $32$ pairs.
- $x+y=-1$, $x<y$: the map $(x,y)\mapsto(-x,-y)$ matches these with the previous case: $32$ pairs.

The total is $63+32+32=127$.`
    },
    "p-lehigh25": {
      kind: "practice", slug: "2025-lehigh-math-contest-5",
      answer: "17", prompt: "Enter the integer answer.",
      solution: String.raw`From $\min(a,b)=3$, both $a,b\ge3$ ({{ref:thm-maxmin}}, part 3). Then $b>0$, so $\min(b,c)=0$ forces $c=0$. Now $\max(a,0)=3$ gives $a=3$, and $\max(0,d)=6$ gives $d=6$. Finally $b\ge3$ is distinct from $3$, $0$ and $6$, so $b$ is $4$, $5$, $7$, $8$, and so on, and $a+b+c+d=9+b$ takes the values $13$, $14$, $16$, $17$, $\dots$. The fourth smallest is $17$.`
    },
    "p-arml18": {
      kind: "practice", slug: "2018-arml-individual-7",
      answer: "8pi+12",
      solution: String.raw`The second condition says $-3\sqrt3\le\max\{x,y\}\le3\sqrt3$.

__The upper bound.__ By {{ref:thm-maxmin}}, part 3, $\max\{x,y\}\le3\sqrt3$ means $x\le3\sqrt3$ and $y\le3\sqrt3$. Each line cuts a piece off the disk of radius $6$ ({{ref:fig:p-arml18}}).

{{fig:p-arml18}}

__The lower bound.__ It fails only where $x$ and $y$ are both less than $-3\sqrt3$. There $x^2+y^2>54>36$, so no point of the disk is lost.

__The perimeter.__ The line $x=3\sqrt3$ meets the circle where $y^2=36-27=9$, at $(3\sqrt3,3)$ and $(3\sqrt3,-3)$. The chord has length $6$, equal to the radius, so with the center it forms an equilateral triangle, and it cuts off an arc of $60^\circ$. The line $y=3\sqrt3$ does the same. The two arcs are separate: one ends at $30^\circ$ and the other begins at $60^\circ$.

So the boundary has $360^\circ-2\cdot60^\circ=240^\circ$ of the circle and two chords, and its length is
$$\tfrac23\cdot12\pi+2\cdot6=8\pi+12.$$`
    },
    "p-own-minmax": {
      kind: "practice",
      problem: String.raw`Find the least value of $\max\big(|x+3|,\ |x-7|,\ 3|x-4|\big)$.`,
      answer: "21/4", prompt: "Enter the exact value.",
      solution: String.raw`For $x<-3$ the term $|x-7|$ exceeds $10$, and for $x>4$ the term $|x+3|$ exceeds $7$. On $[-3,4]$ the terms are $x+3$ (rising) and $7-x$ and $12-3x$ (falling), and the larger of the two falling ones is falling. They meet where $x+3=\max(7-x,12-3x)$. At $x=\frac94$: $x+3=\frac{21}4$, $12-3x=\frac{21}4$, and $7-x=\frac{19}4$, so the larger falling term is $\frac{21}4$, equal to the rising one. By {{ref:thm-minmax}} the least value on $[-3,4]$ is $\frac{21}4$, and it is below the values found outside. The least value is $\frac{21}4$.`
    },
    "r-ahsme82": {
      kind: "practice", slug: "1982-ahsme-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`$\lfloor x-2\rfloor=\lfloor x\rfloor-2$, so with $n=\lfloor x\rfloor$: $2n+3=3(n-2)+5$, so $n=4$ and $y=11$. Since $x$ is not an integer, $4<x<5$, and $15<x+y<16$: choice (D).`
    },
    "r-umd23": {
      kind: "practice", slug: "2023-umd-hsmc-part-i-21",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-median}}, the least value is taken at the median $c$:
$$\begin{aligned}f(c)&=(c-a)+(c-b)+0+(d-c)+(e-c)\\&=e+d-b-a,\end{aligned}$$
choice (E).`
    },
    "r-own-abs": {
      kind: "practice",
      problem: String.raw`For which real number $k$ does the equation $\left|x^2-6|x|+5\right|=k$ have exactly three real solutions?`,
      hints: [String.raw`What symmetry does the set of solutions have?`],
      answer: "5", prompt: "Enter the value.",
      solution: String.raw`The left side $g(x)$ is an even function ({{ref:thm-absgraph}}, part 2), so nonzero solutions come in pairs $\pm x$. An odd number of solutions forces $x=0$ to be one of them, so $k=g(0)=5$. Then for $x>0$: $(x-1)(x-5)=5$ gives $x^2-6x=0$, so $x=6$; and $(x-1)(x-5)=-5$ gives $x^2-6x+10=0$, with no real roots. The solutions are $0$ and $\pm6$: exactly three. So $k=5$.`
    },
    "r-fall21": {
      kind: "practice", slug: "2021-fall-amc-10a-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The second equation says $|x|+|y|=3$ or $|x|+|y|=5$, two squares with vertices on the axes. The first is the parabola $y=3-\frac{x^2}3$, with vertex $(0,3)$, through $(\pm3,0)$.
- $|x|+|y|=3$: the parabola passes through the three vertices $(0,3)$ and $(\pm3,0)$. On the upper sides, $3-|x|=3-\frac{x^2}3$ gives $|x|=0$ or $3$; on the lower sides, $|x|-3=3-\frac{x^2}3$ gives $x^2+3|x|-18=0$, $|x|=3$. Three points.
- $|x|+|y|=5$: on the upper sides $5-|x|=3-\frac{x^2}3$ gives $x^2-3|x|+6=0$, with no real root; on the lower sides $|x|-5=3-\frac{x^2}3$ gives $x^2+3|x|-24=0$, $|x|=\frac{-3+\sqrt{105}}2$, and there $y=|x|-5<0$, as needed. Two points.

Five in all: choice (D), as {{ref:fig:parabola-squares}} shows.

{{fig:parabola-squares}}`
    },
    "r-amc03": {
      kind: "practice", slug: "2003-amc-12b-24",
      hints: [String.raw`Where does the graph of $y=|x-a|+|x-b|+|x-c|$ have its corners, and what are its slopes?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $S(x)=|x-a|+|x-b|+|x-c|$; its slopes are $-3$, $-1$, $1$, $3$ on the four pieces ({{ref:thm-median}}). The system asks for the zeros of $D(x)=S(x)+2x-2003$, whose slopes are $-1$, $1$, $3$, $5$. So $D$ decreases up to $a$ and increases after it, and it has exactly one zero when $D(a)=0$:
$$\begin{gathered}(b-a)+(c-a)+2a=2003,\\b+c=2003.\end{gathered}$$
With $b<c$, the least $c$ is $1002$ (with $b=1001$ and any $a<1001$): choice (C).`
    },
    "r-arml18": {
      kind: "practice", slug: "2018-arml-individual-5",
      answer: "4", prompt: "Enter the value.",
      solution: String.raw`Let $m=\lfloor x+1\rfloor$ and $t=m^x$. Then $t^2-19t+48=0$, so $t=3$ or $t=16$. For $x>0$, $m\ge1$, and $m=1$ gives $t=1$, so $m\ge2$ and $x=\log_m3$ or $\log_m16$, with $m-1\le x<m$. For $m=2$: $\log_23\approx1.58$ works and $\log_216=4$ does not. For $m=3$: $\log_33=1$ does not, and $\log_316\approx2.52$ works. For $m\ge4$: $\log_m16\le2<m-1$, and $\log_m3<1$. The product is $\log_23\cdot\log_316=\log_216=4$ (Chapter A2.3).`
    },
    "r-smt18": {
      kind: "practice", slug: "2018-smt-algebra-8",
      hints: [String.raw`If $\{x\}+\{x^2\}=1$, what kind of number is $x+x^2$?`],
      answer: "113", prompt: "Enter the integer answer.",
      solution: String.raw`If $\{x\}+\{x^2\}=1$, then $x+x^2=\lfloor x\rfloor+\lfloor x^2\rfloor+1$ is an integer. Conversely, if $x+x^2$ is an integer and $x$ is not, then $\{x\}+\{x^2\}=x+x^2-\lfloor x\rfloor-\lfloor x^2\rfloor$ is an integer in $(0,2)$, so it is $1$. If $x$ is an integer, the sum is $0$. So we count the non-integers $x$ in $[-8,8]$ with $x^2+x$ an integer.

The function $x^2+x=\left(x+\frac12\right)^2-\frac14$ increases on $\left[-\frac12,8\right]$ from $-\frac14$ to $72$, taking each integer $0,\dots,72$ once, and decreases on $\left[-8,-\frac12\right]$ from $56$ to $-\frac14$, taking each integer $0,\dots,56$ once. That is $73+57=130$ values of $x$, of which the $17$ integers $-8,\dots,8$ are not solutions. The count is $113$.`
    },
    "r-amc14": {
      kind: "practice", slug: "2014-amc-12a-21",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Work on one interval $[n,n+1)$ at a time, $n=1,\dots,2013$, with $f=\{x\}$. There the condition is $n\left(2014^f-1\right)\le1$, that is, $2014^f\le\frac{n+1}n$, that is, $f\le\log_{2014}\frac{n+1}n$, since $2014^f$ is increasing in $f$ (Chapter A2.2). This bound is less than $1$, so the solutions in $[n,n+1)$ form an interval of length
$$\log_{2014}\frac{n+1}n=\log_{2014}(n+1)-\log_{2014}n.$$
The lengths telescope: their sum over $n=1,\dots,2013$ is $\log_{2014}2014-\log_{2014}1=1$, choice (A).`
    },
    "r-hmmt04": {
      kind: "practice", slug: "2004-hmmt-february-algebra-4",
      answer: "190/21", prompt: "Enter the exact value.",
      solution: String.raw`By levels ({{ref:thm-stair}}, part 3): $\lfloor\sqrt k\rfloor=m$ for $2m+1$ values of $k$, so each complete level contributes $(2m+1)\cdot\frac1{2m+1}=1$. The levels $m=1,\dots,9$ cover $k=1,\dots,99$, and $k=100$ gives $\frac1{21}$. The sum is $9+\frac1{21}=\frac{190}{21}$.`
    },
    "r-smt25": {
      kind: "practice", slug: "2025-smt-algebra-6",
      answer: "1002", prompt: "Enter the integer answer.",
      solution: String.raw`If $x=m$ is a positive integer, the expression is $2m^2$. If $m<x<m+1$ with $m\ge0$, then $\lceil x\rceil+\lfloor x\rfloor=2m+1$, and $x(2m+1)$ increases through the open interval $\big(m(2m+1),(m+1)(2m+1)\big)$, taking its $2m$ integers. The value $2m^2$ lies strictly between $m(2m-1)=2m^2-m$, where the interval for $m-1$ ends, and $m(2m+1)=2m^2+m$, where the interval for $m$ starts, so nothing is counted twice. Up to $2025$: the open intervals with $m=1,\dots,31$ end at $32\cdot63=2016$ and give $2+4+\dots+62=992$ integers; the values $2m^2$ with $m\le31$ add $31$ (and $2\cdot32^2=2048$ is too large; the next interval starts at $32\cdot65=2080$). So $1023$ integers are represented, and $2025-1023=1002$ are not.`
    },
    "r-smt23": {
      kind: "practice", slug: "2023-smt-algebra-5",
      answer: "13/2", prompt: "Enter the exact value.",
      solution: String.raw`For fixed $x$, $\alpha x+(\beta+\gamma x)y$ is linear in $y\ge0$: its least value is $\alpha x$ if $\beta+\gamma x\ge0$, and it has no least value if $\beta+\gamma x<0$. So $M$ is the greatest value of $\alpha x$ over the $x$ with $\beta+\gamma x\ge0$.
- $\gamma=3$: the $x$ allowed are $x\ge-\frac\beta3$. A greatest value needs $\alpha=-2$, and then $M=\frac{2\beta}3$, which is $2$ for $\beta=3$ and negative for $\beta=-2$.
- $\gamma=-2$: the $x$ allowed are $x\le\frac\beta2$. A greatest value needs $\alpha=3$, and $M=\frac{3\beta}2$, which is $\frac92$ for $\beta=3$ and negative for $\beta=-2$.

The positive values are $2$ and $\frac92$, with sum $\frac{13}2$.`
    },
    "r-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\lfloor 2x\rfloor=\lfloor x\rfloor+\left\lfloor x+\tfrac12\right\rfloor$ for every real number $x$.`,
      solution: String.raw`Let $n=\lfloor x\rfloor$ and $f=\{x\}$, so $x=n+f$ with $0\le f<1$. By {{ref:thm-floorprops}}, part 1,
$$\begin{gathered}\lfloor 2x\rfloor=2n+\lfloor 2f\rfloor,\\\lfloor x\rfloor+\left\lfloor x+\tfrac12\right\rfloor=2n+\left\lfloor f+\tfrac12\right\rfloor.\end{gathered}$$
If $0\le f<\frac12$, then $0\le2f<1$ and $\frac12\le f+\frac12<1$, so both floors are $0$. If $\frac12\le f<1$, then $1\le2f<2$ and $1\le f+\frac12<\frac32$, so both floors are $1$. In either case the two sides are equal.`
    },
    "ch-aime21": {
      kind: "practice", slug: "2021-aime-i-8",
      hints: [String.raw`What does the graph of $y=\big|20|x|-x^2\big|$ look like, and how many times can a horizontal line meet it?`],
      answer: "57", prompt: "Enter the integer answer.",
      solution: String.raw`Let $g(x)=\big|20|x|-x^2\big|$, an even function. For $x\ge0$ it is $|x(20-x)|$: a hump rising from $0$ to $100$ at $x=10$ and back to $0$ at $x=20$, then rising without bound ({{ref:thm-absgraph}}). So $g(x)=v$ has no solution for $v<0$, $3$ for $v=0$, $6$ for $0<v<100$, $4$ for $v=100$, and $2$ for $v>100$.

The equation says $g(x)=c+21$ or $g(x)=c-21$, two different values. Each gives at most $6$ solutions, so $12$ solutions need $6$ from each: $0<c-21$ and $c+21<100$, that is, $21<c<79$. That is $57$ integers. {{ref:fig:hump}} shows the two levels for $c=50$.

{{fig:hump}}`
    },
    "ch-amc14": {
      kind: "practice", slug: "2014-amc-12a-24",
      hints: [String.raw`Which values of $f_0(x)$ lead to $f_{100}(x)=0$?`],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Write $v=f_0(x)$; then $f_n(x)$ is $v$ after $n$ steps of $t\mapsto|t|-1$. By induction on $n$, $n$ steps end at $0$ exactly when $v$ is an integer with $|v|\le n$ and $v\equiv n\pmod2$: the case $n=0$ is clear, and $|v|-1$ is an integer $w$ with $|w|\le n-1$ and $w\equiv n-1\pmod2$ exactly when $|v|$ is an integer in $[0,n]$ with $|v|\equiv n$ (the value $w=-1$ gives $v=0$). So $f_{100}(x)=0$ exactly when $f_0(x)\in\{-100,-98,\dots,100\}$, which is $101$ values.

The function $f_0$ is $x+200$ for $x<-100$, $-x$ for $-100\le x\le100$, and $x-200$ for $x>100$: it rises to $100$, falls to $-100$, and rises again. Each value strictly between $-100$ and $100$ is taken three times, while $100$ is taken twice ($x=-100$ and $x=300$), and so is $-100$ ($x=-300$ and $x=100$). The count is $99\cdot3+2+2=301$: choice (C).`
    },
    "ch-hmmt25": {
      kind: "practice", slug: "2025-hmmt-february-algebra-and-number-theory-4",
      hints: [String.raw`How are the denominators $j+0.5$ for $j$ and for $-1-j$ related?`],
      answer: "-984", prompt: "Enter the integer answer.",
      solution: String.raw`Pair the term for $j$ with the term for $-1-j$, for $j=0,\dots,999$: since $(-1-j)+\frac12=-\left(j+\frac12\right)$, the pair is $\lfloor y\rfloor+\lfloor -y\rfloor$ with $y=2025\big/\left(j+\frac12\right)=\frac{4050}{2j+1}$. By {{ref:thm-floorprops}}, part 2, the pair is $0$ if $y$ is an integer and $-1$ otherwise. The term $j=1000$ is left over: $\left\lfloor\frac{2025}{1000.5}\right\rfloor=2$.

$y$ is an integer exactly when the odd number $2j+1\le1999$ divides $4050=2\cdot3^4\cdot5^2$, that is, divides $3^4\cdot5^2=2025$. That number has $5\cdot3=15$ divisors, of which all but $2025$ itself are at most $1999$: $14$ pairs give $0$. The sum is $-(1000-14)+2=-984$.`
    },
    "ch-aime85": {
      kind: "practice", slug: "1985-aime-10",
      hints: [String.raw`Over what length of $x$ does the sum of floors repeat its pattern, up to a shift?`],
      answer: "600", prompt: "Enter the integer answer.",
      solution: String.raw`Let $f(x)=\lfloor2x\rfloor+\lfloor4x\rfloor+\lfloor6x\rfloor+\lfloor8x\rfloor$. By {{ref:thm-floorprops}}, part 1, $f\left(x+\frac12\right)=f(x)+1+2+3+4=f(x)+10$. So it is enough to know the values on $\left[0,\frac12\right)$. There $f$ is a nondecreasing staircase starting at $0$, which jumps where $2x$, $4x$, $6x$ or $8x$ is an integer: at $\frac18,\frac16,\frac14,\frac13,\frac38$. Its values are
$$0,\ 1,\ 2,\ 4,\ 5,\ 6$$
on the successive intervals (at $\frac14$ both $4x$ and $8x$ jump, so $3$ is skipped). So the values of $f$ are the numbers $10q+r$ with $q\ge0$ and $r\in\{0,1,2,4,5,6\}$. Among $1,\dots,1000$: the blocks $q=0,\dots,99$ give $6$ each, minus $0$ itself, and $1000=10\cdot100$ adds one. The count is $600-1+1=600$.`
    },
    "ch-aime09": {
      kind: "practice", slug: "2009-aime-i-6",
      hints: [String.raw`Which positive integers does $x^{\lfloor x\rfloor}$ take for $3\le x<4$?`],
      answer: "412", prompt: "Enter the integer answer.",
      solution: String.raw`For $n\le x<n+1$ with $n\ge1$, $x^{\lfloor x\rfloor}=x^n$ increases from $n^n$ toward $(n+1)^n$ without reaching it, and takes every value in between (Section A2.2.6). So it takes the $(n+1)^n-n^n$ integers from $n^n$ to $(n+1)^n-1$. For $0<x<1$ it is $x^0=1$. For negative $x$ the value is never a positive integer: for $-1\le x<0$ it is $\frac1x<0$, and for $x<-1$ with $\lfloor x\rfloor=-m$, $m\ge2$, its absolute value is $\frac1{|x|^m}<1$.

The blocks are $\{1\}$, $4$ to $8$, $27$ to $63$, $256$ to $624$, and the next starts at $5^5=3125$. The count is $1+5+37+369=412$.`
    },
    "ch-hmmt15": {
      kind: "practice", slug: "2015-hmmt-february-algebra-5",
      hints: [String.raw`If $a\le b\le c$, which of $ab$, $bc$, $ca$ is the smallest?`],
      answer: "25/9", prompt: "Enter the exact value.",
      solution: String.raw`By symmetry take $a\le b\le c$; then $ab\le ac\le bc$, so $m=ab$. From the two conditions, $a+b=10-c$ and $ab=25-c(a+b)=25-c(10-c)=(c-5)^2$.

Since $a$ and $b$ are real, $(a+b)^2\ge4ab$: $(10-c)^2\ge4(c-5)^2$, and since $10-c=a+b>0$, this is $10-c\ge2|c-5|$, which gives $c\le\frac{20}3$. Since $c$ is the largest, $3c\ge a+b+c=10$, so $c\ge\frac{10}3$. On $\left[\frac{10}3,\frac{20}3\right]$, $|c-5|\le\frac53$, so $m=(c-5)^2\le\frac{25}9$.

Equality holds at $c=\frac{20}3$, $a=b=\frac53$: then $a+b+c=10$, $ab+bc+ca=\frac{25}9+\frac{200}9=25$, and $\min(ab,bc,ca)=\frac{25}9$. The largest possible value of $m$ is $\frac{25}9$.`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme82", "r-umd23", "r-own-abs", "r-fall21", "r-amc03", "r-arml18", "r-smt18", "r-amc14", "r-hmmt04", "r-smt25", "r-smt23", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-hmmt25", "ch-aime85", "ch-hmmt15", "ch-aime09", "ch-amc14", "ch-aime21"] },
  marks: { hard: ["ch-amc14", "ch-aime21"] }
};
