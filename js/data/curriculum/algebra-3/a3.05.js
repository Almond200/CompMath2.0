// New curriculum, Algebra III, Chapter A3.5: Functional Equations, Iteration and Hidden Symmetry
// (algebra-3/A3.5). Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A3.5.md.
// Every number is checked by tools/curriculum/verify/a3_05.py; figures by tools/curriculum/figures/a3_05.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.5"] = {
  title: "Functional Equations, Iteration and Hidden Symmetry",
  opening: { body: String.raw`A magician promises to perform the same shuffle twice. At the end, the top two cards will have exchanged places and every other card will be back where it started. Can the promise be kept? Would a larger pack help?

Try four cards in positions $a$, $b$, $c$, $d$. Write $(a\,c\,b\,d)$ for the shuffle that moves the card in position $a$ to position $c$, the card in $c$ to $b$, the card in $b$ to $d$, and the card in $d$ back to $a$. {{ref:fig:shuffle}} follows each card through two shuffles.

{{fig:shuffle}}

{{item:c-open}}

The top two cards did exchange, but so did the other two. Perhaps a cleverer shuffle avoids the second exchange.

{{item:c-open2}}

Both shuffles that work make the unwanted second exchange. Section A3.5.2 proves that no shuffle of any pack, done twice, exchanges exactly two cards. The reason is a property of the lengths of cycles, and it reaches well beyond cards: the same reason decides whether a function $f$ on the real numbers can satisfy $f(f(x))=-x$.

A functional equation behaves like the shuffle. It links the value of $f$ at one input to its value at another, and those inputs form a chain. When the chain closes into a loop, the values around the loop have to agree, and that may force a value, allow any value, or allow none.

The chapter builds on substitution and special values (Chapter A2.9), composition and inverses (Chapter A2.8) and shifts of polynomials (Section A3.3.5). Section A3.5.1 follows a functional equation around an orbit. Section A3.5.2 studies maps whose square is known and settles the magician's question. Section A3.5.3 iterates fractional-linear maps through their fixed points, and Section A3.5.4 solves relations between $f(x)$ and $f(x+1)$. Section A3.5.5 builds functions piece by piece and checks that the pieces still fit after a second application.

### What you need

- Functional equations solved by substituting special values (A2.9.3).
- Composite, one-to-one and inverse functions (A2.8.2, A2.8.3).
- Products and determinants of two-by-two matrices (A2.21.1, A2.21.2).
- A permutation splits into disjoint cycles (C2.3.6).
- Two polynomials that agree at infinitely many points are identical (A3.3.5).` },
  sections: {
    "A3.5.1": { body: String.raw`### Following the inputs

Suppose $f(-x)=2f(x)+3$ for all real $x$. The equation at $x=1$ gives $f(-1)=2f(1)+3$. The equation at $x=-1$ gives $f(1)=2f(-1)+3$. Two equations, two unknowns: put $v=f(1)$; then
$$v=2(2v+3)+3=4v+9,$$
so $v=-3$ and $f(-1)=-3$. The same works for every pair $x$, $-x$, and at $x=0$ the equation reads $f(0)=2f(0)+3$, so $f(0)=-3$. The only solution is the constant function $-3$, and it does satisfy the equation.

Two rules were at work. One moves the input: $x\mapsto-x$. The other moves the value: $v\mapsto 2v+3$. The inputs reached from $x$ by the first rule form the __orbit__ of $x$. We apply the second rule once for each step of the orbit, and when the orbit returns to its start, the value must return to its start too.

:::theorem circuit | Going once around a circuit | ; circuit condition
Suppose a functional equation says $f(x_{i+1})=a_if(x_i)+b_i$ for $i=0,1,\ldots,m-1$, where $x_0,\ldots,x_{m-1}$ are distinct and $x_m=x_0$. Compose the updates: $v\mapsto Av+B$ is the result of applying $v\mapsto a_0v+b_0$, then $v\mapsto a_1v+b_1$, and so on. Then the possible values of $f(x_0)$ are the solutions $v$ of $Av+B=v$. So:
- if $A\ne1$, the value $f(x_0)$ is forced: $v=\dfrac{B}{1-A}$;
- if $A=1$ and $B\ne0$, there is no solution;
- if $A=1$ and $B=0$, the value $f(x_0)$ may be anything, and it determines the other values on the circuit.
:::

__Proof.__ The equations say $f(x_1)=a_0f(x_0)+b_0$, then $f(x_2)=a_1f(x_1)+b_1$, and so on, so $f(x_m)=Af(x_0)+B$. Since $x_m=x_0$, a solution needs $Af(x_0)+B=f(x_0)$. Conversely, given any $v$ with $Av+B=v$, define $f(x_0)=v$ and each later $f(x_i)$ by the updates. The points $x_0,\ldots,x_{m-1}$ are distinct, so no point receives two definitions, and the last update returns to $v$ because $Av+B=v$. $\square$

The three cases appear in one small example. Take $f(-x)=-f(x)+1$. A pair $x$, $-x$ with $x\ne0$ is a circuit of length $2$; the update $v\mapsto-v+1$ applied twice is $v\mapsto v$, so $A=1$, $B=0$, and $f(x)$ is free while $f(-x)=1-f(x)$. The input $0$ is a circuit of length $1$ with $A=-1$, so $f(0)=\frac12$ is forced. Change the equation to $f(-x)=f(x)+1$ and every circuit fails: at $x=0$ it reads $f(0)=f(0)+1$.

{{item:c-fixed}}

{{item:e-own-none}}

### Inputs that loop back

The input map need not be $x\mapsto-x$. When an equation involves $f(x)$ and $f(T(x))$, list the orbit $x$, $T(x)$, $T(T(x))$, and so on. If it closes, write the equation at every point of the orbit and solve the linear system. Writing all the equations at once, instead of solving for one value at a time, avoids dividing by a coefficient that might be $0$.

{{item:e-lehigh02}}

{{item:e-bmt21}}

A short orbit is not always a loop. In {{ref:p-bmt14}} the orbit of $2$ is $2\to1\to-1\to1$: it runs into a loop of length $2$ after one step. Solve on the loop first, then work back along the tail.

### Values at special points

Some equations do not move the input along an orbit but split it into pieces. For a rule like $f(mn)=nf(m)+mf(n)$ on positive integers, the special values are the primes, and the rule builds every other value from them. Dividing by $mn$ turns it into an additive rule: $\dfrac{f(mn)}{mn}=\dfrac{f(m)}m+\dfrac{f(n)}n$.

### Practice

{{item:p-own-fe}}

{{item:p-duke20}}

{{item:p-ahsme78}}

{{item:p-bmt14}}

{{item:p-cmimc17}}

{{item:p-pumac08}}` },
    "A3.5.2": { body: String.raw`### When the square is a bijection

Return to the magician. A shuffle is a __permutation__: a bijection from a set of positions to itself. The question is which permutations are squares $g\circ g$ of other permutations. First, a fact that holds on any set, finite or not.

:::theorem sqrt-bij | A square that is a bijection | ; bijective square
If $g$ maps a set $S$ to itself and $g\circ g$ is a bijection of $S$, then $g$ is a bijection of $S$.
:::

__Proof.__ If $g(a)=g(b)$, then $g(g(a))=g(g(b))$, so $a=b$ because $g\circ g$ is one-to-one. Every $y$ in $S$ equals $g(g(x))$ for some $x$, so $y=g(z)$ with $z=g(x)$. Thus $g$ is one-to-one and onto. $\square$

The same two lines prove more. If $f(f(x))=x+1$ for all real $x$, then $f$ is a bijection of the real numbers, because $x\mapsto x+1$ is one. Cancellation is the usual next step: from $f(a)=f(b)$ we may conclude $a=b$.

### Squaring a cycle

Write a permutation as a product of disjoint cycles, as in Section C2.3.6. Squaring moves each element two steps along its own cycle, so the cycles of $g$ can be squared one at a time.

:::theorem square-cycles | The square of a cycle | ; squaring a cycle
Let $c$ be a cycle of length $m$. If $m$ is odd, $c\circ c$ is again a cycle of length $m$. If $m=2k$ is even, $c\circ c$ is a product of two disjoint cycles of length $k$.
:::

__Proof.__ Label the elements $0,1,\ldots,m-1$ around the cycle, so $c(i)=i+1$ modulo $m$ and $c\circ c(i)=i+2$ modulo $m$. Starting from $0$, the square visits $0,2,4,\ldots$. If $m$ is odd, $2$ has an inverse modulo $m$, so the steps of size $2$ reach every residue before returning: one cycle of length $m$. If $m=2k$, steps of size $2$ visit exactly the $k$ even residues, and starting from $1$ they visit the $k$ odd ones: two cycles of length $k$. {{ref:fig:square}} shows $m=6$. $\square$

{{item:c-odd}}

{{fig:square}}

:::theorem roots | Which permutations are squares | square-root criterion
A permutation $\pi$ of a finite set is $g\circ g$ for some permutation $g$ if and only if, for every even number $L$, the number of cycles of $\pi$ of length $L$ is even.
:::

__Proof.__ Suppose $\pi=g\circ g$. By {{ref:square-cycles}}, the cycles of $\pi$ come from the cycles of $g$: an odd cycle of $g$ gives one cycle of the same odd length, and a cycle of length $2L$ gives two cycles of length $L$. So a cycle of $\pi$ of even length $L$ can only come from a cycle of $g$ of length $2L$, and those come in pairs.

Conversely, suppose the condition holds; we build $g$ cycle by cycle. An odd cycle $c$ of length $m$ is the square of $c^{(m+1)/2}$, because $\left(c^{(m+1)/2}\right)^2=c^{m+1}=c$. Pair up the cycles of each even length $L$ (and, if we like, some cycles of odd length too). For a pair $(a_1\,a_2\,\ldots\,a_L)$ and $(b_1\,b_2\,\ldots\,b_L)$, interleave them:
$$g=(a_1\,b_1\,a_2\,b_2\,\ldots\,a_L\,b_L).$$
Two steps along $g$ move $a_i$ to $a_{i+1}$ and $b_i$ to $b_{i+1}$, so $g\circ g$ is exactly the pair. Doing this for every cycle and every pair gives $g$ with $g\circ g=\pi$. $\square$

{{item:e-stress}}

The proof also counts square roots. Each way to split the cycles into single odd cycles and interleaved pairs gives roots, and a pair of $L$-cycles can be interleaved in $L$ ways, one for each choice of the $b$ that follows $a_1$.

{{item:e-count}}

{{item:c-even}}

### Practice

{{item:p-own-roots}}

{{item:p-aime26}}

{{item:p-own-inj}}` },
    "A3.5.3": { body: String.raw`### Composition is matrix multiplication

A __fractional-linear map__ is $f(x)=\dfrac{ax+b}{cx+d}$ with $ad-bc\ne0$. (If $ad-bc=0$, the map is constant wherever it is defined.) Record it by the matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$; multiplying all four entries by the same nonzero number gives the same map.

:::theorem compose | Composing fractional-linear maps | ; matrix of a composite
If $f$ has matrix $M$ and $g$ has matrix $N$, then $f\circ g$ has matrix $MN$, wherever $f(g(x))$ is defined.
:::

__Proof.__ Write $g(x)=\dfrac{px+q}{rx+s}$. Then
$$f(g(x))=\frac{a\dfrac{px+q}{rx+s}+b}{c\dfrac{px+q}{rx+s}+d}=\frac{(ap+br)x+(aq+bs)}{(cp+dr)x+(cq+ds)},$$
after multiplying the top and bottom by $rx+s$; these are the entries of $MN$. $\square$

So the $n$th iterate $f^n=f\circ f\circ\cdots\circ f$ has matrix $M^n$, and $f^n$ is the identity map exactly when $M^n$ is a multiple of the identity matrix. When that happens for some $n\ge2$, the map has finite __order__: its iterates repeat with period $n$.

### Fixed points decide the iteration

The __fixed points__ of $f$ are the solutions of $f(x)=x$, that is, of $cx^2+(d-a)x-b=0$. Iterating a map is easiest in a coordinate in which the map becomes simple, and the fixed points supply that coordinate.

:::theorem conjugacy | Two fixed points | ; multiplier at two fixed points
Let $f(x)=\dfrac{ax+b}{cx+d}$ with $c\ne0$, and suppose $f$ has two distinct fixed points $p$ and $q$. Then there is a constant $k=\dfrac{a-cp}{a-cq}$ such that
$$\frac{f(x)-p}{f(x)-q}=k\cdot\frac{x-p}{x-q},$$
so $\dfrac{f^n(x)-p}{f^n(x)-q}=k^n\cdot\dfrac{x-p}{x-q}$ wherever $f^n(x)$ is defined.
:::

__Proof.__ Since $p=\dfrac{ap+b}{cp+d}$,
$$f(x)-p=\frac{ax+b}{cx+d}-\frac{ap+b}{cp+d}=\frac{(ad-bc)(x-p)}{(cx+d)(cp+d)},$$
and the same with $q$. Dividing, $\dfrac{f(x)-p}{f(x)-q}=\dfrac{cq+d}{cp+d}\cdot\dfrac{x-p}{x-q}$. From $cp^2+(d-a)p-b=0$ and the same for $q$, subtracting and dividing by $p-q$ gives $c(p+q)=a-d$, so $cq+d=a-cp$ and $cp+d=a-cq$. Repeat $n$ times for the second statement. $\square$

The theorem and its proof hold word for word when $p$ and $q$ are complex. In the coordinate $w=\dfrac{x-p}{x-q}$ the map is multiplication by $k$, so $f^n$ is the identity exactly when $k^n=1$. For real $p$ and $q$ the number $k$ is real, so only $k=-1$ (order $2$) is possible; every other finite order needs complex fixed points. A shortcut avoids finding them: the matrix has eigenvalues $\lambda$ and $\mu$ with $k=\lambda/\mu$, and
$$\frac{(a+d)^2}{ad-bc}=\frac{(\lambda+\mu)^2}{\lambda\mu}=2+k+\frac1k.$$
The values $0$, $1$, $2$, $3$ of this ratio give $k=-1$, a primitive cube root of unity, $\pm i$ and a primitive sixth root of unity: orders $2$, $3$, $4$ and $6$. Other finite orders occur too, but for them the ratio is not an integer, and contest problems almost always use these four.

{{item:e-ahsme71}}

{{item:c-fixedpts}}

{{item:e-aime12}}

__A repeated fixed point.__ If $f$ has a single fixed point $p$ (a double root), the ratio is replaced by a reciprocal: $\dfrac1{f(x)-p}=\dfrac1{x-p}+\dfrac{c}{a-cp}$. The coordinate $\dfrac1{x-p}$ moves by a constant each time, so $f$ behaves like a translation and never returns. Chapter A2.10 used both coordinates to solve fractional recurrences; {{ref:p-aime91}} uses the two-fixed-point picture without computing anything.

__Excluded inputs.__ The map $f$ is undefined at $x=-\dfrac dc$, and $f^n$ is also undefined at every $x$ whose orbit reaches $-\dfrac dc$ within $n-1$ steps. An identity such as $f^6(x)=x$ holds for every input where both sides are defined, not for all real numbers.

### Polynomials that hide a square

The same idea works for polynomial maps. The quadratic $x^2+10x+20$ equals $(x+5)^2-5$. In the coordinate $u=x+5$ it becomes $u\mapsto u^2$, whose iterates are $u\mapsto u^{2^n}$. Completing the square is the search for that coordinate.

{{item:e-lehigh14}}

{{item:e-hmmt11}}

### Practice

{{item:p-pumac19b}}

{{item:p-ahsme84}}

{{item:p-amc11b}}

{{item:p-lehigh18}}

{{item:p-aime02}}

{{item:p-aime91}}` },
    "A3.5.4": { body: String.raw`### Differences on the integers

An equation $f(n+1)-f(n)=g(n)$ on the integers is a recurrence, and telescoping solves it:
$$f(n)=f(0)+g(0)+g(1)+\cdots+g(n-1)$$
for $n\ge1$.
The single value $f(0)$ is free; every other value follows. When $g$ is a polynomial of degree $d$, the sum is a polynomial of degree $d+1$, so the answer is one particular polynomial solution plus a constant. In general, the difference of two solutions satisfies the __homogeneous__ equation $h(n+1)-h(n)=0$, so it is constant: once one solution is found, all are found.

{{item:e-own-shift}}

A difference lowers degree. If $P$ is a polynomial of degree $d$ with leading coefficient $\ell$, then $P(x+s)-P(x)$ has degree $d-1$ and leading coefficient $sd\ell$. Applying differences with steps $s_1,\ldots,s_d$ leaves the constant $d!\,s_1s_2\cdots s_d\,\ell$.

### Polynomial shift equations

A polynomial that satisfies a shift equation for all real $x$ is pinned down by its roots: substituting the inputs that make a coefficient vanish shows where the roots must be.

{{item:e-aime16}}

### Shifts on the real line

On the real numbers the equation $f(x+1)=f(x)+1$ links $x$ only to $x+1$, $x+2$, $\ldots$ and $x-1$, $x-2$, $\ldots$. The inputs split into classes, one for each number in $[0,1)$, and the values on $[0,1)$ can be chosen freely: $f(x)=x+\sin(2\pi x)$ is a solution as good as $f(x)=x$. A functional equation on the reals with only a shift has a whole function's worth of solutions.

Two shift rules together can leave no freedom at all. Suppose $f(x+1)=-f(x)$ and $f(x+3)=f(x)$ for all real $x$. The first rule, used three times, gives $f(x+3)=-f(x)$, so $f(x)=-f(x)$ and $f=0$. In general, find a common shift reached by both rules, and compare what each rule says there.

{{item:c-compat}}

### Periodicity from a fractional-linear rule

If $f(x+1)=T(f(x))$ for a map $T$ of finite order $n$, then $f(x+n)=T^n(f(x))=f(x)$: the function is periodic with period $n$. Section A3.5.3 supplies the maps $T$.

{{item:c-period}}

### Practice

{{item:p-own-tan}}

{{item:p-lehigh03}}

{{item:p-bmt20}}` },
    "A3.5.5": { body: String.raw`### Building a function on orbits

To construct a function with a given iterate, decide what happens on one point of each orbit, and let the equation fill in the rest. Section A3.5.2 did this for permutations of a finite set. Here is the same construction on the real line.

{{item:e-own-model}}

{{item:c-model}}

The construction is far from the first thing one tries. A natural guess is a single formula, such as $f(x)=\dfrac{-1}{x}$ or $f(x)=1-x$, but $\dfrac{-1}{-1/x}=x$ and $1-(1-x)=x$: each is an involution, and the second application undoes the first instead of producing $-x$. A guess must be tested on the second iterate, not just on the first. In fact no continuous function works.

:::theorem no-cont | No continuous solution | ; no continuous square root of negation
There is no continuous function $f$ from the real numbers to the real numbers with $f(f(x))=-x$ for all $x$.
:::

__Proof.__ By {{ref:sqrt-bij}}, $f$ is a bijection. A continuous one-to-one function on the real line is strictly increasing or strictly decreasing. In either case $f\circ f$ is strictly increasing: two increasing steps, or two decreasing steps, preserve order. But $x\mapsto-x$ is decreasing. $\square$

### Pieces must fit after iteration

A function defined in pieces raises two checks. Each piece must send its inputs where the next application can handle them, and neighboring pieces must agree where they meet. Iterates of piecewise-linear functions often settle into a pattern; find the pattern on a small case before trusting a formula.

{{item:e-pumac13}}

### Practice

{{item:p-amc12}}

{{item:p-amc21}}

{{item:p-aime21}}` }
  },
  close: { body: String.raw`### What this chapter established

- __Orbits.__ A functional equation that links $f(x)$ to $f(T(x))$ is solved orbit by orbit. Around a circuit the composed update $v\mapsto Av+B$ forces a value, allows any value or allows none ({{ref:circuit}}).
- __Bijective squares.__ If $g\circ g$ is a bijection, so is $g$ ({{ref:sqrt-bij}}). Squaring keeps an odd cycle and splits an even one ({{ref:square-cycles}}).
- __Square roots of permutations.__ A permutation is a square exactly when its cycles of each even length come in pairs ({{ref:roots}}). In particular no shuffle done twice exchanges exactly two cards.
- __Fractional-linear maps.__ Composition is matrix multiplication ({{ref:compose}}). With two fixed points the map is multiplication in the coordinate $\dfrac{x-p}{x-q}$ ({{ref:conjugacy}}); the ratio $\dfrac{(a+d)^2}{ad-bc}$ equal to $0$, $1$, $2$ or $3$ gives order $2$, $3$, $4$ or $6$.
- __Shifts.__ A difference equation on the integers is solved by one particular solution plus a constant. On the real line a single shift leaves a free choice on each unit interval; two shifts together can leave none.
- __Construction.__ To build a function with a given iterate, choose it on one point of each orbit. Test any guess on the second iterate; for $f(f(x))=-x$ no continuous guess can work ({{ref:no-cont}}).

### Signals to look for

- $f(x)$ and $f$ of a fractional-linear expression in $x$: list the orbit; it often closes after two or three steps.
- A rule of the form $f(mn)=\cdots$: the primes are the special values.
- An iterate applied a huge number of times: look for finite order, or a coordinate in which the map is multiplication, translation or squaring.
- A question about $g\circ g$: count cycles by length.
- A function defined in pieces and then iterated: compute the small cases and look for the pattern.

### Where this goes next

Chapter A3.6 iterates maps on integers and residues, where an orbit either returns to its start or runs into a loop after a tail, as the orbit of $2$ did in the 2014 BMT problem. Chapter A3.9 applies fractional-linear maps to circles and lines in the complex plane.

### Reference cards

- [[functional-substitution]] Choosing substitutions that close an orbit.
- [[mobius-transformations]] Fractional-linear maps, their matrices and fixed points.
- [[permutation-cycle-structure]] Cycles, orders and counting permutations by cycle type.
- [[periodic-sequences]] Recognizing and using a period.
- [[finite-differences]] Differences of polynomials and what they reveal.
- [[cycle-hunting]] Computing small cases until a pattern repeats.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Follow each position through the shuffle $(a\,c\,b\,d)$ done twice. Which cards have moved at the end?`,
      choices: [String.raw`The cards from $a$ and $b$ have exchanged, and so have the cards from $c$ and $d$.`, String.raw`The cards from $a$ and $c$ have exchanged, and so have the cards from $b$ and $d$.`, String.raw`Only the cards from $a$ and $b$ have exchanged.`, String.raw`Every card is back where it started.`],
      answer: "A",
      solution: String.raw`One shuffle sends $a\to c$ and a second sends $c\to b$, so two shuffles send $a\to b$. In the same way $b\to d\to a$, $c\to b\to d$ and $d\to a\to c$. Two shuffles exchange $a$ with $b$ and $c$ with $d$.`
    },
    "c-open2": {
      kind: "checkpoint",
      q: String.raw`How many shuffles $g$ of the four positions $a$, $b$, $c$, $d$ satisfy the following: doing $g$ twice exchanges $a$ with $b$ and $c$ with $d$?`,
      answer: "2",
      solution: String.raw`Doing $g$ twice moves every card, so $g$ fixes no position. If $g$ exchanged two positions, doing it twice would return them. So $g$ is one cycle through all four positions, and since two steps take $a$ to $b$, the cycle is $(a\,x\,b\,y)$ with $\{x,y\}=\{c,d\}$. Both $(a\,c\,b\,d)$ and $(a\,d\,b\,c)$ work: two shuffles.`
    },
    "c-fixed": {
      kind: "checkpoint",
      q: String.raw`A function satisfies $f(1-x)=2f(x)+x$ for every real $x$. What is $f\left(\tfrac12\right)$?`,
      answer: "-1/2",
      solution: String.raw`The input $\tfrac12$ is fixed by $x\mapsto1-x$, so it is a circuit of length $1$. At $x=\tfrac12$ the equation reads $f\left(\tfrac12\right)=2f\left(\tfrac12\right)+\tfrac12$, so $f\left(\tfrac12\right)=-\tfrac12$.`
    },
    "e-own-none": {
      kind: "example",
      title: "A circuit that cannot close",
      problem: String.raw`Show that no function $f$, defined for every real $x$ other than $0$ and $1$, satisfies $f\left(\dfrac1{1-x}\right)=f(x)+1$ for all such $x$.`,
      solution: String.raw`__The orbit.__ Let $T(x)=\dfrac1{1-x}$. Then
$$\begin{aligned}T(T(x))&=\frac1{1-\frac1{1-x}}=\frac{x-1}x,\\ T(T(T(x)))&=\frac1{1-\frac{x-1}x}=x.\end{aligned}$$
So the orbit of any allowed $x$ is $x$, $T(x)$, $T(T(x))$ and back to $x$. The three points are distinct: $T(x)=x$ would need $x^2-x+1=0$, which has no real root, and $T(T(x))\ne x$ too, since otherwise $x=T(T(T(x)))=T(x)$.

__Around the circuit.__ The update is $v\mapsto v+1$ at each step, so three steps give $v\mapsto v+3$: here $A=1$ and $B=3\ne0$. By {{ref:circuit}} no value of $f(x)$ works. Directly: $f(x)=f(T^3(x))=f(x)+3$ is impossible.

If the update were $v\mapsto-v$, three steps would give $v\mapsto-v$, with $A=-1$, and $f$ would be forced to be $0$. If it were $v\mapsto v$, any value on one point of each orbit would do.`
    },
    "e-lehigh02": {
      kind: "example",
      slug: "2002-lehigh-math-contest-36",
      solution: String.raw`__The orbit.__ The map $x\mapsto1-x$ has order $2$: the orbit of $x$ is $x$, $1-x$. Write the equation at both points:
$$\begin{aligned}2f(x)+f(1-x)&=x^2,\\ f(x)+2f(1-x)&=(1-x)^2.\end{aligned}$$
__Solve the system.__ Twice the first minus the second gives $3f(x)=2x^2-(1-x)^2=x^2+2x-1$. So
$$f(x)=\boxed{\dfrac{x^2+2x-1}3}.$$
__Check.__ $2f(x)+f(1-x)=\frac13\left(2x^2+4x-2+(1-x)^2+2(1-x)-1\right)=\frac13\cdot3x^2=x^2$. The system was written at both points of every orbit, including the fixed point $x=\frac12$, so this is the only solution.`
    },
    "e-bmt21": {
      kind: "example",
      slug: "2021-bmt-algebra-6",
      solution: String.raw`__The orbit.__ Let $T(x)=\dfrac1{1-x}$, so $-\dfrac1{x-1}=T(x)$ and $1-\dfrac1x=T(T(x))$ (as in {{ref:e-own-none}}). The equation is
$$f(x)+f(T(x))-f(T(T(x)))=\frac9{4x^2}.$$
The orbit of $\tfrac12$ is $\tfrac12\to2\to-1\to\tfrac12$.

__Write it at all three points.__ Put $a=f\left(\tfrac12\right)$, $b=f(2)$, $c=f(-1)$:
$$\begin{aligned}x=\tfrac12:&\quad a+b-c=9,\\ x=2:&\quad b+c-a=\tfrac9{16},\\ x=-1:&\quad c+a-b=\tfrac94.\end{aligned}$$
Adding the first and third, $2a=\frac{45}4$, so $f\left(\tfrac12\right)=\boxed{\dfrac{45}8}$. (The other two values are $b=\frac{81}{32}$ and $c=\frac{117}{32}$.)`
    },
    "p-own-fe": {
      kind: "practice",
      title: "A reciprocal pair",
      answer: "-1",
      problem: String.raw`A function satisfies $f(x)+2f\left(\dfrac1x\right)=3x$ for every $x\ne0$. Find $f(2)$.`,
      solution: String.raw`The orbit of $2$ under $x\mapsto\frac1x$ is $2$, $\frac12$. At $x=2$: $f(2)+2f\left(\frac12\right)=6$. At $x=\frac12$: $f\left(\frac12\right)+2f(2)=\frac32$. Twice the second minus the first gives $3f(2)=3-6$, so $f(2)=\boxed{-1}$.`
    },
    "p-duke20": {
      kind: "practice",
      slug: "2020-duke-math-meet-individual-4",
      answer: "4",
      solution: String.raw`Divide the rule by $mn$: with $g(n)=\dfrac{f(n)}n$ it reads $g(mn)=g(m)+g(n)$, and $g(p)=\dfrac1p$ for a prime $p$. So $g(p^e)=\dfrac ep$, and $g$ of a product is the sum over its prime powers:
$$\frac{f(n)}n=\frac22+\frac33+\frac55+\frac77=\boxed{4}.$$`
    },
    "p-ahsme78": {
      kind: "practice",
      slug: "1978-ahsme-17",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The given rule says $f(x^2+1)=k^{1/\sqrt x}$ for every $x>0$. Now $\dfrac{9+y^2}{y^2}=1+\left(\dfrac3y\right)^2$, which is $x^2+1$ with $x=\dfrac3y$. So the base is $k^{\sqrt{y/3}}$, and the exponent $\sqrt{12/y}$ multiplies $\sqrt{y/3}$ to give $\sqrt4=2$. The value is $k^2$, choice $\boxed{\text{(D)}}$.`
    },
    "p-bmt14": {
      kind: "practice",
      slug: "2014-bmt-analysis-6",
      answer: "19/12",
      solution: String.raw`__The orbit.__ Under $x\mapsto x-\frac2x$ the orbit of $2$ is $2\to1\to-1\to1$: one step into a loop of length $2$. The coefficient $\frac23(x^2+2)$ equals $4$, $2$, $2$ at $x=2,1,-1$.

__The loop first.__
$$\begin{aligned}x=1:&\quad 4f(1)+2f(-1)=2,\\ x=-1:&\quad 4f(-1)+2f(1)=0.\end{aligned}$$
The second gives $f(-1)=-\frac12f(1)$, and then $3f(1)=2$, so $f(1)=\frac23$.

__Back along the tail.__ At $x=2$: $4f(2)+4f(1)=9$, so $f(2)=\dfrac{9-\frac83}4=\boxed{\dfrac{19}{12}}$.`
    },
    "p-cmimc17": {
      kind: "practice",
      slug: "2017-cmimc-number-theory-7",
      answer: "31",
      hints: [String.raw`Which quotient turns the product rule into a rule about sums?`],
      solution: String.raw`__Divide by $n$.__ As in {{ref:p-duke20}}, $\dfrac{D(n)}n$ is additive, and $\dfrac{D(p^e)}{p^e}=\dfrac ep$. So for $n=p_1^{e_1}\cdots p_r^{e_r}$,
$$D(n)=n\iff\frac{e_1}{p_1}+\cdots+\frac{e_r}{p_r}=1.$$
__Each exponent is a multiple of its prime.__ Multiply by $P=p_1\cdots p_r$: $\sum_i e_i\dfrac P{p_i}=P$. Every term except the $j$th is a multiple of $p_j$, and so is $P$; hence $p_j$ divides $e_j\dfrac P{p_j}$, and since $\dfrac P{p_j}$ is not a multiple of $p_j$, $p_j$ divides $e_j$. Then each $\frac{e_j}{p_j}\ge1$, and the sum is $1$ only when $r=1$ and $e_1=p_1$.

__The numbers.__ $D(n)=n$ exactly for $n=p^p$: $4$, $27$, $3125,\ldots$ Below $1000$ the sum is $4+27=\boxed{31}$.`
    },
    "p-pumac08": {
      kind: "practice",
      slug: "2008-pumac-division-b-algebra-10",
      answer: "521",
      hints: [String.raw`Near $x=1$, how large can $q(x)$ be, and how large is $q\left(\frac1{1-x}\right)$ if $p$ has degree $4$ or more?`],
      solution: String.raw`__The degree is at most $3$.__ Let $p$ have degree $d$ and $T(x)=\dfrac1{1-x}$. As $x\to1$, $T(x)\to\infty$ and $q(T(x))$ has size about a constant times $T(x)^{d-2}=(1-x)^{-(d-2)}$, while $q(x)=\dfrac{p(x)}{x(1-x)}$ has size at most a constant times $(1-x)^{-1}$. If $d\ge4$ these cannot be equal for all $x$ near $1$. So $p(x)=ax^3+bx^2+cx+e$.

__The condition.__ $T(x)\bigl(1-T(x)\bigr)=-\dfrac x{(1-x)^2}$, so $q(T(x))=q(x)$ becomes
$$\begin{aligned}p(x)&=-(1-x)^3\,p\!\left(\tfrac1{1-x}\right)\\&=-\bigl[a+b(1-x)+c(1-x)^2\\&\qquad\quad+e(1-x)^3\bigr].\end{aligned}$$
Expanding the right side gives $ex^3-(c+3e)x^2+(b+2c+3e)x-(a+b+c+e)$. Comparing coefficients: $e=a$ and $b+c=-3a$, and the other two comparisons say the same. So
$$p(x)=a\left(x^3-3x+1\right)+b\left(x^2-x\right).$$
__The data.__ $p(2)=3a+2b=-7$ and $p(3)=19a+6b=-11$ give $a=1$, $b=-5$. Then $p(10)=971-450=\boxed{521}$.`
    },
    "c-odd": {
      kind: "checkpoint",
      q: String.raw`What is $c\circ c$ for the cycle $c=(1\,2\,3\,4\,5)$?`,
      choices: [String.raw`$(1\,3\,5\,2\,4)$`, String.raw`$(1\,3\,5)(2\,4)$`, String.raw`$(1\,5\,4\,3\,2)$`, String.raw`$(1\,3)(2\,4)$, with $5$ fixed`],
      answer: "A",
      solution: String.raw`Two steps along $c$: $1\to3\to5\to2\to4\to1$. That is the single $5$-cycle $(1\,3\,5\,2\,4)$, as {{ref:square-cycles}} predicts for an odd cycle.`
    },
    "e-stress": {
      kind: "example",
      title: "The magician's promise",
      answer: "2",
      problem: String.raw`A shuffle $g$ of a pack of cards, done twice, exchanges the top two cards. At least how many other cards must $g$ done twice move?`,
      solution: String.raw`The permutation $g\circ g$ has a cycle of length $2$: the top two cards. By {{ref:roots}} its cycles of length $2$ come in an even number, so there is at least one more, and at least $\boxed{2}$ other cards move. Two is possible: the opening shuffle $(a\,c\,b\,d)$, leaving every other card in place, exchanges $a$ with $b$ and $c$ with $d$. So the magician's promise cannot be kept, with a pack of any size.`
    },
    "e-count": {
      kind: "example",
      title: "Counting square roots",
      answer: "4",
      problem: String.raw`How many permutations $g$ of $\{1,2,3,4,5,6\}$ satisfy $g\circ g=(1\,2\,3)(4\,5\,6)$?`,
      solution: String.raw`By {{ref:square-cycles}}, a $3$-cycle of $g\circ g$ comes from a $3$-cycle of $g$ or from half of a $6$-cycle of $g$.

__Two $3$-cycles.__ Then $g$ moves $\{1,2,3\}$ among themselves by a $3$-cycle whose square is $(1\,2\,3)$. Of the two $3$-cycles on $\{1,2,3\}$, $(1\,3\,2)$ squares to $(1\,2\,3)$ and $(1\,2\,3)$ squares to $(1\,3\,2)$. So $g=(1\,3\,2)(4\,6\,5)$: one root.

__One $6$-cycle.__ Interleave: $g=(1\,b_1\,2\,b_2\,3\,b_3)$, where two steps must take $b_1\to b_2\to b_3\to b_1$ along $(4\,5\,6)$. So $b_1$ can be $4$, $5$ or $6$, and it fixes the rest: three roots.

In all, $1+3=\boxed{4}$.`
    },
    "c-even": {
      kind: "checkpoint",
      q: String.raw`Is the permutation $(1\,2)(3\,4\,5\,6)$ of $\{1,\ldots,6\}$ equal to $g\circ g$ for some permutation $g$?`,
      choices: [String.raw`Yes: $g=(1\,3\,2\,4\,5\,6)$.`, String.raw`No: it has one cycle of length $2$ and one of length $4$, and each needs a partner of the same length.`, String.raw`No: a cycle of length $4$ never appears in a square.`, String.raw`Yes, once two fixed points are added.`],
      answer: "B",
      solution: String.raw`By {{ref:roots}}, cycles of each even length must come in pairs. Here there is one $2$-cycle and one $4$-cycle, so no $g$ exists. A $4$-cycle can appear in a square, but only together with a second $4$-cycle (from an $8$-cycle of $g$), and adding fixed points adds no cycles of even length.`
    },
    "p-aime26": {
      kind: "practice",
      slug: "2026-aime-i-7",
      answer: "396",
      solution: String.raw`The function maps $A$ onto $A$, so it is a permutation. The sixth power moves each element six steps along its own cycle, and that brings it back exactly when the length of the cycle divides $6$. So every cycle must have length $1$, $2$, $3$ or $6$, and it is shorter to count the permutations of six elements that have a cycle of length $4$ or $5$.

A cycle of length $5$: choose its elements in $6$ ways and arrange them in $4!$ ways, $144$ in all. The last element is fixed.

A cycle of length $4$: choose its elements in $\binom64=15$ ways and arrange them in $3!$ ways, $90$ in all. The other two elements are both fixed or form a cycle of length $2$, so there are $180$.

No permutation of six elements has both. The number is $720-144-180=\boxed{396}$.`
    },
    "p-own-roots": {
      kind: "practice",
      title: "Square roots of two exchanges",
      answer: "4",
      problem: String.raw`How many permutations $g$ of $\{1,2,3,4,5,6\}$ satisfy $g\circ g=(1\,2)(3\,4)$, with $5$ and $6$ fixed?`,
      solution: String.raw`The two $2$-cycles must come from one $4$-cycle of $g$, interleaved: $(1\,3\,2\,4)$ or $(1\,4\,2\,3)$. The fixed points $5$ and $6$ come either from two fixed points of $g$ or from the $2$-cycle $(5\,6)$, whose square fixes both. That gives $2\cdot2=\boxed{4}$ square roots.`
    },
    "p-own-inj": {
      kind: "practice",
      title: "One step at a time",
      proof: true,
      problem: String.raw`A function $f$ from the real numbers to the real numbers satisfies $f(f(x))=x+1$ for every $x$. Prove that $f$ is a bijection and that $f(x+1)=f(x)+1$ for every $x$. Give one such function.`,
      solution: String.raw`__Bijection.__ The map $x\mapsto x+1$ is a bijection of the real numbers, so by {{ref:sqrt-bij}} $f$ is one too.

__The shift.__ Evaluate $f(f(f(x)))$ in two ways. Applying the rule at the input $f(x)$ gives $f(f(f(x)))=f(x)+1$. Applying $f$ to both sides of $f(f(x))=x+1$ gives $f(f(f(x)))=f(x+1)$. So $f(x+1)=f(x)+1$.

__An example.__ $f(x)=x+\frac12$ works, since $f(f(x))=x+1$.`
    },
    "e-ahsme71": {
      kind: "example",
      slug: "1971-ahsme-30",
      solution: String.raw`__The order.__ The matrix of $f_1$ is $M=\begin{pmatrix}2&-1\\1&1\end{pmatrix}$, with $\dfrac{(a+d)^2}{ad-bc}=\dfrac93=3$, which points to order $6$. Check it by {{ref:compose}}:
$$\begin{gathered}M^2=\begin{pmatrix}3&-3\\3&0\end{pmatrix},\quad M^3=\begin{pmatrix}3&-6\\6&-3\end{pmatrix},\\ M^6=\begin{pmatrix}-27&0\\0&-27\end{pmatrix}.\end{gathered}$$
So $f_6(x)=x$ and $f_{n+6}=f_n$. The given $f_{35}=f_5$ is automatic.

__The answer.__ $f_{28}=f_4$, and $f_4$ is the inverse of $f_2$, because $f_4\circ f_2=f_6$ is the identity. From $M^2$, $f_2(x)=\dfrac{3x-3}{3x}=\dfrac{x-1}x$. Solving $y=\dfrac{x-1}x$ for $x$ gives $x=\dfrac1{1-y}$. So $f_{28}(x)=\dfrac1{1-x}$, choice $\boxed{\text{(D)}}$.`
    },
    "c-fixedpts": {
      kind: "checkpoint",
      q: String.raw`How many real fixed points does $f(x)=\dfrac{2x-1}{x+1}$ have?`,
      answer: "0",
      solution: String.raw`$\dfrac{2x-1}{x+1}=x$ means $x^2-x+1=0$, whose discriminant is $-3$. There are no real fixed points, which fits: by the discussion after {{ref:conjugacy}}, a map with two real fixed points can only have order $2$, and this one has order $6$.`
    },
    "e-aime12": {
      kind: "example",
      slug: "2012-aime-ii-11",
      solution: String.raw`__The order.__ $f_1(x)=\dfrac23-\dfrac3{3x+1}=\dfrac{6x-7}{9x+3}$, with matrix $\begin{pmatrix}6&-7\\9&3\end{pmatrix}$. Here $\dfrac{(a+d)^2}{ad-bc}=\dfrac{81}{81}=1$, so $f_1$ has order $3$: $f_3(x)=x$. Since $1001=3\cdot333+2$, $f_{1001}=f_2$, the inverse of $f_1$.

__Solve.__ $f_2(x)=x-3$ means $x=f_1(x-3)$:
$$x=\frac{6(x-3)-7}{9(x-3)+3}=\frac{6x-25}{9x-24}.$$
Clearing the denominator, $9x^2-30x+25=0$, that is $(3x-5)^2=0$, so $x=\frac53$. Every step is defined there: $f_1\left(\frac53\right)=\frac16$ and $f_1\left(\frac16\right)=-\frac43=x-3$. The answer is $5+3=\boxed{8}$.`
    },
    "e-lehigh14": {
      kind: "example",
      slug: "2014-lehigh-math-contest-36",
      solution: String.raw`__Find the hidden square.__ $f(x)=(x+5)^2-5$. In the coordinate $u=x+5$ this says $f(x)+5=(x+5)^2$: adding $5$ after $f$ is squaring the shifted input.

__Iterate.__ Then $f(f(x))+5=\bigl(f(x)+5\bigr)^2=(x+5)^4$, and after four steps $f(f(f(f(x))))+5=(x+5)^{16}$.

__Solve.__ $f^4(x)=0$ means $(x+5)^{16}=5$, so $x+5=\pm5^{1/16}$ and
$$x=\boxed{-5+5^{1/16}\ \text{or}\ -5-5^{1/16}}.$$`
    },
    "e-hmmt11": {
      kind: "example",
      slug: "2011-hmmt-february-algebra-and-combinatorics-9",
      solution: String.raw`__A hidden fractional-linear map.__ Let $y=x^{2011}$. Then $f(x)^{2011}=\dfrac1{1-y}$, so in the coordinate $y$ each application of $f$ is $T(y)=\dfrac1{1-y}$. By {{ref:e-own-none}}, $T(T(T(y)))=y$ whenever $y\ne0,1$.

__Iterate.__ Start at $y_0=2011^{2011}$. The values $y_0$, $T(y_0)$, $T(T(y_0))$ are never $0$ or $1$, so every step is defined, and odd roots of real numbers are real. Since $2010=3\cdot670$, after $2010$ applications the coordinate is back at $y_0$: the answer is $\boxed{2011^{2011}}$.`
    },
    "p-pumac19b": {
      kind: "practice",
      slug: "2019-pumac-division-b-algebra-4",
      answer: "35",
      solution: String.raw`$f(x)+2=(x+2)^2$, so $f^4(x)+2=(x+2)^{16}$. The equation $f^4(x)=0$ becomes $(x+2)^{16}=2$, with real solutions $x=-2\pm2^{1/16}$. Their difference is $r=2\cdot2^{1/16}=2^{17/16}$, so $a+p+q=2+17+16=\boxed{35}$.`
    },
    "p-ahsme84": {
      kind: "practice",
      slug: "1984-ahsme-11",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`One square followed by one reciprocal sends $x^e$ to $x^{2e}$ and then to $x^{-2e}$: the exponent is multiplied by $-2$. After $n$ rounds the exponent is $(-2)^n$, so $y=x^{(-2)^n}$, choice $\boxed{\text{(A)}}$.`
    },
    "p-amc11b": {
      kind: "practice",
      slug: "2011-amc-12b-17",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`$h_1(x)=\log_{10}\dfrac{10^{10x}}{10}=10x-1$. Its fixed point is $\frac19$, and $h_1(x)-\frac19=10\left(x-\frac19\right)$, so $h_n(x)-\frac19=10^n\left(x-\frac19\right)$. Then
$$\begin{aligned}h_{2011}(1)&=\frac19+\frac89\cdot10^{2011}\\&=\frac{8\cdot10^{2011}+1}9=88\cdots89,\end{aligned}$$
with $2010$ eights followed by a $9$. The digit sum is $8\cdot2010+9=16089$, choice $\boxed{\text{(B)}}$.`
    },
    "p-lehigh18": {
      kind: "practice",
      slug: "2018-lehigh-math-contest-29",
      answer: "5",
      hints: [String.raw`$f$ is increasing on $(-1,1)$ and positive there. Which inputs $x$ have $f(x)$ still inside $(-1,1)$?`],
      solution: String.raw`__The domains shrink.__ Let $D_n$ be the domain of $f^n$, so $D_1=(-1,1)$ and $D_{n+1}$ is the set of $x$ in $(-1,1)$ with $f(x)$ in $D_n$. On $(-1,1)$ the function $f(x)=\dfrac1{3(1-x)}$ is positive and increasing, and $f(x)<b$ exactly when $x<1-\dfrac1{3b}$ (for $b>0$). So if $D_n=(-1,b)$, then $D_{n+1}=\left(-1,1-\dfrac1{3b}\right)$.

__Follow the right ends.__ Starting from $b=1$:
$$1\to\tfrac23\to\tfrac12\to\tfrac13\to0.$$
So $D_5=(-1,0)$ is not empty. But $f(x)>0$ for every $x$ in $(-1,1)$, so no $x$ has $f(x)$ in $D_5$, and $D_6$ is empty. The largest $n$ is $\boxed{5}$.`
    },
    "p-aime02": {
      kind: "practice",
      slug: "2002-aime-i-12",
      answer: "275",
      solution: String.raw`__The order.__ The matrix of $F$ is $\begin{pmatrix}1&i\\1&-i\end{pmatrix}$, with $\dfrac{(a+d)^2}{ad-bc}=\dfrac{(1-i)^2}{-2i}=1$: order $3$. Directly,
$$\begin{aligned}F(F(z))&=\frac{(1+i)(z+1)}{(1-i)(z-1)}=\frac{i(z+1)}{z-1},\\ F(F(F(z)))&=\frac{i(z+1)+i(z-1)}{i(z+1)-i(z-1)}=z.\end{aligned}$$
__The answer.__ $2002=3\cdot667+1$, so $z_{2002}=z_1=F(z_0)=\dfrac{\frac1{137}+2i}{\frac1{137}}=1+274i$, and $a+b=\boxed{275}$.`
    },
    "p-aime91": {
      kind: "practice",
      slug: "1991-aime-7",
      answer: "383",
      hints: [String.raw`One step is repeated five times. What are its fixed points, and can five steps have any others?`],
      solution: String.raw`__Five iterates.__ With $g(x)=\sqrt{19}+\dfrac{91}x$, the equation is $g^5(x)=x$.

__Fixed points.__ $g(x)=x$ means $x^2-\sqrt{19}\,x-91=0$, with two real roots $p$ and $q$ of opposite signs ($pq=-91$). By {{ref:conjugacy}}, in the coordinate $w=\dfrac{x-p}{x-q}$ the map $g$ multiplies by a real number $k$, and $k\ne\pm1$: $k=1$ would make $g$ the identity, and $k=-1$ would make it an involution, which needs $a+d=0$, but here $a+d=\sqrt{19}$. So $g^5$ multiplies $w$ by $k^5\ne1$, and $g^5(x)=x$ holds only at $w=0$ and at $x=q$: the same roots as $g(x)=x$.

__The answer.__ The roots have opposite signs, so $A=|p|+|q|=|p-q|=\sqrt{19+4\cdot91}$ and $A^2=\boxed{383}$.`
    },
    "e-own-shift": {
      kind: "example",
      title: "Sums of squares as a difference equation",
      answer: "285",
      problem: String.raw`A function on the integers has $f(0)=0$ and $f(n+1)-f(n)=n^2$ for every integer $n$. Find $f(10)$.`,
      solution: String.raw`__A particular solution.__ The difference of a cubic is a quadratic, so try $f(n)=An^3+Bn^2+Cn$:
$$\begin{aligned}&f(n+1)-f(n)\\&\quad=3An^2+(3A+2B)n+(A+B+C).\end{aligned}$$
Matching $n^2$ gives $A=\frac13$, $B=-\frac12$, $C=\frac16$, so $f(n)=\dfrac{(n-1)n(2n-1)}6$.

__All solutions.__ Two solutions differ by a function $h$ with $h(n+1)=h(n)$, a constant, and $f(0)=0$ fixes the constant at $0$. So $f(10)=\dfrac{9\cdot10\cdot19}6=\boxed{285}$, which is also $0^2+1^2+\cdots+9^2$, as telescoping says.`
    },
    "e-aime16": {
      kind: "example",
      slug: "2016-aime-i-11",
      solution: String.raw`__Roots from the coefficients.__ At $x=1$: $0=3P(1)$, so $P(1)=0$. At $x=-2$: $-3P(-1)=0$, so $P(-1)=0$. At $x=0$: $-P(1)=2P(0)$, so $P(0)=0$. Write $P(x)=x(x-1)(x+1)Q(x)$.

__The rest is periodic.__ Substituting,
$$\begin{aligned}&(x-1)(x+1)x(x+2)\,Q(x+1)\\&\quad=(x+2)x(x-1)(x+1)\,Q(x),\end{aligned}$$
so $Q(x+1)=Q(x)$ for all but finitely many $x$, hence for all $x$. A polynomial with $Q(x+1)=Q(x)$ takes the value $Q(0)$ at every integer, so $Q-Q(0)$ has infinitely many roots and $Q$ is a constant $c\ne0$.

__The condition.__ $P(2)=6c$ and $P(3)=24c$, so $36c^2=24c$ and $c=\frac23$. Then
$$P\left(\tfrac72\right)=\tfrac23\cdot\tfrac72\cdot\tfrac52\cdot\tfrac92=\tfrac{105}4,$$
and $m+n=\boxed{109}$.`
    },
    "c-compat": {
      kind: "checkpoint",
      q: String.raw`A function satisfies $f(x+2)=-f(x)$ and $f(x+3)=f(x)$ for every real $x$. What is $f(1)$?`,
      answer: "0",
      solution: String.raw`The shift $6$ is reached by both rules. Three uses of the first give $f(x+6)=-f(x)$; two uses of the second give $f(x+6)=f(x)$. So $f(x)=-f(x)$ and $f(x)=0$ for every $x$; in particular $f(1)=0$.`
    },
    "c-period": {
      kind: "checkpoint",
      q: String.raw`A function on the integers has $f(0)=2$ and $f(n+1)=\dfrac{f(n)-1}{f(n)+1}$ for every $n$. What is the least $p>0$ with $f(n+p)=f(n)$ for every $n$?`,
      answer: "4",
      solution: String.raw`The map $T(v)=\dfrac{v-1}{v+1}$ has matrix $\begin{pmatrix}1&-1\\1&1\end{pmatrix}$, with $\dfrac{(a+d)^2}{ad-bc}=\dfrac42=2$: order $4$. Indeed the values are $2\to\frac13\to-\frac12\to-3\to2$, so the least period is $4$.`
    },
    "p-own-tan": {
      kind: "practice",
      title: "A period of four",
      answer: "2",
      problem: String.raw`A function on the positive integers has $f(1)=2$ and $f(n+1)=\dfrac{1+f(n)}{1-f(n)}$ for every $n$. Find $f(2025)$.`,
      solution: String.raw`The map $v\mapsto\dfrac{1+v}{1-v}$ has matrix $\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ and ratio $\dfrac{(a+d)^2}{ad-bc}=\dfrac42=2$, so it has order $4$. The values are $2\to-3\to-\frac12\to\frac13\to2$, none equal to $1$, so every step is defined. Since $2025=1+4\cdot506$, $f(2025)=f(1)=\boxed{2}$.`
    },
    "p-lehigh03": {
      kind: "practice",
      slug: "2003-lehigh-math-contest-38",
      answer: "48",
      solution: String.raw`__Three differences.__ Let $\Delta_s g(x)=g(x+s)-g(x)$. Then $\Delta_4f(x)=f(x+4)-f(x)$, applying $\Delta_2$ gives $f(x+6)-f(x+2)-f(x+4)+f(x)$, and applying $\Delta_1$ gives exactly the eight terms of the problem.

__Lower the degree.__ Each difference lowers the degree by one and multiplies the leading coefficient by (step)$\times$(degree): $x^3$ becomes $12x^2+\cdots$, then $48x+\cdots$, then the constant $48$. So the expression is the constant $\boxed{48}$, whatever the lower terms of $f$.`
    },
    "p-bmt20": {
      kind: "practice",
      slug: "2020-bmt-algebra-5",
      answer: "47",
      hints: [String.raw`Which choice of $y$ gives $f(x^2)$ in terms of $f(x)$ alone?`],
      solution: String.raw`__Special values.__ At $x=y=1$: $f(1)^2=2f(1)$, and $f(1)>0$, so $f(1)=2$. At $y=x$: $f(x)^2=f(x^2)+2$, so
$$f(x^2)=f(x)^2-2.$$
__Iterate.__ Let $h_k=f\left(2^{2^k}\right)$. Then $h_0=f(2)=3$ and $h_{k+1}=h_k^2-2$. Modulo $100$:
$$3\to7\to47\to2207\equiv7\to47\to\cdots,$$
so $h_k\equiv47$ for every even $k\ge2$. The last two digits of $h_{2020}$ are $\boxed{47}$.

Such a function exists: $f(x)=a^{t}+a^{-t}$ with $t=\log_2x$ and $a=\frac{3+\sqrt5}2$ satisfies the equation, since $\left(a^s+a^{-s}\right)\left(a^t+a^{-t}\right)=a^{s+t}+a^{-(s+t)}+a^{s-t}+a^{-(s-t)}$.`
    },
    "e-own-model": {
      kind: "example",
      title: "A square root of negation",
      problem: String.raw`Find a function $f$ from the real numbers to the real numbers with $f(f(x))=-x$ for every $x$.`,
      solution: String.raw`__What the orbits must be.__ Put $a=f(0)$. Then $f(a)=f(f(0))=0$, and $-a=f(f(a))=f(0)=a$, so $f(0)=0$. For $x\ne0$, applying $f$ four times gives $x\to f(x)\to-x\to-f(x)\to x$, and these four numbers are distinct: $f(x)=x$ would give $f(f(x))=x$, and $f(x)=-x$ would give $f(-x)=-x$ and then $x=f(f(-x))=f(-x)=-x$. So the nonzero numbers fall into orbits of size $4$, each made of two pairs $\{t,-t\}$. This is {{ref:roots}} on an infinite set: the $2$-cycles of $x\mapsto-x$ must be paired up.

__Pair them.__ Pair $\{t,-t\}$ with $\{t+1,-t-1\}$ for $0<t\le1$, for $2<t\le3$, and so on. On the positive numbers define
$$f(x)=\begin{cases}x+1&\text{if }\lceil x\rceil\text{ is odd},\\ 1-x&\text{if }\lceil x\rceil\text{ is even},\end{cases}$$
and put $f(0)=0$ and $f(-x)=-f(x)$. {{ref:fig:model}} shows the orbit of $0.4$.

{{fig:model}}

__Check.__ If $x>0$ and $\lceil x\rceil$ is odd, then $\lceil x+1\rceil$ is even, so $f(f(x))=1-(x+1)=-x$. If $\lceil x\rceil$ is even, then $x>1$, $\lceil x-1\rceil$ is odd and $f(x-1)=x$, so $f(f(x))=f(1-x)=-f(x-1)=-x$. For $x<0$, $f(f(x))=f\bigl(-f(-x)\bigr)=-f(f(-x))=-x$, because $f(f(-x))=x$ by the case $-x>0$.`
    },
    "c-model": {
      kind: "checkpoint",
      q: String.raw`How many functions $f$ from $\{-2,-1,0,1,2\}$ to itself satisfy $f(f(x))=-x$ for every $x$ in the set?`,
      answer: "2",
      solution: String.raw`As in {{ref:e-own-model}}, $f(0)=0$ and the other four numbers form one orbit $x\to f(x)\to-x\to-f(x)$. So $f(1)$ is $2$ or $-2$, and that choice fixes everything: $1\to2\to-1\to-2\to1$ or $1\to-2\to-1\to2\to1$. There are $2$ functions. On $\{-1,0,1\}$ there would be none: the single pair $\{1,-1\}$ has no partner.`
    },
    "e-pumac13": {
      kind: "example",
      slug: "2013-pumac-division-b-algebra-4",
      solution: String.raw`Every term is even in $x$, so work with $x\ge0$ and double at the end.

__The iterates.__ Claim: $f_n(x)=n-x$ for $x\ge n-1$, while on $[0,n-1]$ the graph of $f_n$ zigzags between $0$ and $1$, linear with slope $\pm1$ on each unit interval. For $n=1$ this is $f_1(x)=1-x$. If it holds for $n$, then $f_{n+1}=1-\lvert f_n\rvert$ equals $1-(x-n)=n+1-x$ for $x\ge n$, equals $1-(n-x)=x-n+1$ (rising from $0$ to $1$) on $[n-1,n]$, and equals $1-f_n$ (still a zigzag between $0$ and $1$) on $[0,n-1]$.

__One term at a time.__ Add $g_n(x)=\lvert n-x\rvert$:
- for $x\ge n$, $f_n+g_n=(n-x)+(x-n)=0$;
- on $[n-1,n]$, $f_n+g_n=2(n-x)$, with area $1$;
- on $[0,n-1]$, the zigzag has area $\frac{n-1}2$ and $g_n=n-x$ has area $\frac{n^2-1}2$.

So $f_n+g_n\ge0$, it vanishes for $x\ge n$, and its area over $x\ge0$ is $1+\frac{n-1}2+\frac{n^2-1}2=\frac{n(n+1)}2$. {{ref:fig:pumac}} shows $n=3$.

{{fig:pumac}}

__The region.__ The sum of the twenty functions is $\ge0$ and is $0$ for $\lvert x\rvert\ge10$, so the region lies over $[-10,10]$, and its area is
$$2\sum_{n=1}^{10}\frac{n(n+1)}2=2\cdot220=\boxed{440}.$$`
    },
    "p-amc12": {
      kind: "practice",
      slug: "2012-amc-10b-20",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`__Two turns at a time.__ A round (Bernardo, then Silvia) is $x\mapsto2x+50$. Starting from $N$, Bernardo's $k$th number is $2^kN+50\left(2^k-2\right)$ and Silvia's is $2^kN+50\left(2^k-1\right)$.

__Bernardo wins in round $k$__ when his $k$th number is below $1000$ and Silvia's is not. For $k\ge5$ Bernardo's number exceeds $1000$, so $k\le4$, and a smaller $N$ needs a larger $k$. For $k=4$: $16N+700<1000\le16N+750$, so $250\le16N<300$, and the smallest $N$ is $16$. (Round $3$ needs $8N\ge650$.) The digit sum is $7$, choice $\boxed{\text{(A)}}$.`
    },
    "p-aime21": {
      kind: "practice", slug: "2021-aime-ii-15",
      answer: "258",
      hints: [String.raw`Which perfect squares can the recursion for $g$ reach from $n$?`],
      solution: String.raw`__What the recursions compute.__ The rule for $f$ moves up by $1$ until it meets a square, adding $1$ each time. If $k^2$ is the least square with $k^2\ge n$, then
$$f(n)=k+\left(k^2-n\right).$$
The rule for $g$ moves up by $2$ and adds $2$ each time, so it meets only squares of the same parity as $n$. If $m^2$ is the least such square with $m^2\ge n$, then $g(n)=m+\left(m^2-n\right)$.

__Which square $g$ reaches.__ If $k$ and $n$ have the same parity, then $m=k$ and the ratio is $1$. So $k$ and $n$ have different parities, and $m=k+1$.

__The equation.__ From $7f(n)=4g(n)$,
$$7\left(k+k^2-n\right)=4\left(k+1+(k+1)^2-n\right),$$
which gives $3n=3k^2-5k-8$, so
$$k^2-n=\frac{5k+8}3.$$
Three conditions remain.
- The right side is an integer: $k\equiv2\pmod3$.
- $k^2$ is the first square: $(k-1)^2<n$, so $\frac{5k+8}3<2k-1$, that is, $k>11$.
- $k$ and $n$ have different parities, so $\frac{5k+8}3$ is odd.

The first two leave $k=14,17,20,\ldots$. For $k=14$ the difference is $26$, which is even. For $k=17$ it is $31$, which is odd, and $n=289-31=258$. Since $n>(k-1)^2$, a larger $k$ gives a larger $n$, so the least $n$ is $258$.

__Check.__ $f(258)=17+31=48$ and $g(258)=18+(324-258)=84$, and $\frac{48}{84}=\frac47$.`
    },
    "p-amc21": {
      kind: "practice",
      slug: "2021-fall-amc-10a-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__Where the iterates go.__ For $n\le50$ the number of divisors is at most $10$, so $f_1(n)$ is an even number at most $20$. On those values: $2\to4\to6\to8\to8$, $10\to8$, $14\to8$, $16\to10\to8$, and $12\to12$, $18\to12$, $20\to12$. So $8$ and $12$ are fixed points, and every orbit reaches one of them within four steps.

__Count.__ $f_{50}(n)=12$ exactly when $f_1(n)\in\{12,18,20\}$, that is, when $n$ has $6$, $9$ or $10$ divisors. Up to $50$ these are $12$, $18$, $20$, $28$, $32$, $44$, $45$, $50$ (six divisors), $36$ (nine) and $48$ (ten): $10$ numbers, choice $\boxed{\text{(D)}}$.`
    },
    "r-own-sum": {
      kind: "practice",
      title: "Odd differences",
      answer: "403",
      problem: String.raw`A function on the integers has $f(0)=3$ and $f(n+1)-f(n)=2n+1$ for every $n$. Find $f(20)$.`,
      solution: String.raw`$n^2$ has differences $(n+1)^2-n^2=2n+1$, so $f(n)=n^2+C$, and $f(0)=3$ gives $C=3$. Then $f(20)=\boxed{403}$.`
    },
    "r-own-mob": {
      kind: "practice",
      title: "Two thousand and twenty-five steps",
      answer: "-3",
      problem: String.raw`Let $f(x)=\dfrac{1+x}{1-x}$. Find the value at $x=2$ of $f$ applied $2025$ times.`,
      solution: String.raw`As in {{ref:p-own-tan}}, $f$ has order $4$: $2\to-3\to-\frac12\to\frac13\to2$. Since $2025=4\cdot506+1$, the answer is $f(2)=\boxed{-3}$.`
    },
    "r-own-inv": {
      kind: "practice",
      title: "Square roots of the identity",
      answer: "10",
      problem: String.raw`How many permutations $g$ of $\{1,2,3,4\}$ satisfy $g\circ g=\text{id}$?`,
      solution: String.raw`By {{ref:square-cycles}}, $g\circ g$ is the identity exactly when every cycle of $g$ has length $1$ or $2$. There is $1$ such $g$ with no $2$-cycles, $6$ with one and $3$ with two: $\boxed{10}$.`
    },
    "r-pumac19a": {
      kind: "practice",
      slug: "2019-pumac-division-a-algebra-3",
      answer: "96",
      solution: String.raw`Write $Q(x)=c(x-h)^2+k$, symmetric about $x=h$. The roots of $Q^n(x)=Q^{n-1}(Q(x))$ are the solutions of $Q(x)=r$ for the roots $r$ of $Q^{n-1}$, counted with multiplicity (complex roots allowed). Each such equation has two roots with sum $2h$. So the roots of $Q^n$ have sum $2^{n-1}\cdot2h=2^nh$.

Then $2^{100}h=8$ gives $h=2^{-97}$, so $S=2h=2^{-96}$ and $\lvert\log_2S\rvert=\boxed{96}$.`
    },
    "r-amc11a": {
      kind: "practice",
      slug: "2011-amc-12a-23",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      hints: [String.raw`$g\circ g$ is $f$ applied four times. Which orders can $f$ have?`],
      solution: String.raw`__The order of $f$.__ The matrix of $f$ is $\begin{pmatrix}1&a\\1&b\end{pmatrix}$, and $g\circ g$ is $f$ applied four times, so $f^4$ is the identity. Then $b\ne a$ (otherwise $f$ is constant) and $f$ is not the identity, so $f$ has order $2$ or $4$. The test $\dfrac{(a+d)^2}{ad-bc}$ works with complex entries too.

__Order $2$:__ the ratio is $0$, so $b=-1$ and $\lvert b\rvert=1$.

__Order $4$:__ the ratio is $2$: $(1+b)^2=2(b-a)$, that is, $b^2=-1-2a$. With $\lvert a\rvert=1$, the number $1+2a$ runs over the circle of radius $2$ about $1$, so $\lvert b\rvert^2=\lvert1+2a\rvert$ takes every value from $1$ to $3$.

So $\lvert b\rvert$ ranges from $1$ to $\sqrt3$, and the difference is $\sqrt3-1$, choice $\boxed{\text{(C)}}$.`
    },
    "r-bmt17": {
      kind: "practice",
      slug: "2017-bmt-discrete-math-6",
      answer: "1296",
      hints: [String.raw`What must $f(1)$ be?`],
      solution: String.raw`__The point $1$ is fixed.__ $f(1)=f\left(f^5(1)\right)=f^5\left(f(1)\right)=1$.

__No other cycles.__ Every $s$ reaches $1$, so the only cycle of $f$ is the fixed point $1$. Conversely, if $f(1)=1$ and every element eventually reaches $1$, the path from $s$ to $1$ passes through distinct elements other than $1$, so it has at most $5$ steps and $f^5(s)=1$.

__Count.__ Such an $f$ is a tree on the six elements with every edge pointing toward $1$. Count the trees layer by layer. Let $N(n,k)$ be the number of ways to hang $n$ remaining elements below a last layer of $k$ elements. If $j$ of them go directly under that layer, there are $\binom nj$ choices for which and $k^j$ for where, and the other $n-j$ hang below the new layer. So $N(0,k)=1$ and
$$N(n,k)=\sum_{j=1}^n\binom nj k^jN(n-j,j).$$
This gives
$$\begin{gathered}N(1,k)=k,\qquad N(2,k)=k^2+2k,\\N(3,k)=k^3+6k^2+9k,\\N(4,1)=1+4\cdot3+6\cdot8+4\cdot16=125.\end{gathered}$$
We start with the layer $\{1\}$ and five elements:
$$\begin{aligned}N(5,1)&=1+5\cdot4+10\cdot15+10\cdot50+5\cdot125\\&=\boxed{1{,}296}.\end{aligned}$$
This is $6^4$, a case of Cayley's formula for labeled trees (Chapter C3.8).`
    },
    "h-amc24": {
      kind: "practice",
      slug: "2024-amc-12a-25",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      hints: [String.raw`What does reflection in $y=x$ turn a function into?`],
      solution: String.raw`__Symmetry means involution.__ Reflecting in $y=x$ swaps the roles of $x$ and $y$, so the graph is symmetric exactly when the function equals its inverse.

__$c=0$.__ Then $d\ne0$ and the graph is the line $y=\frac adx+\frac bd$. A horizontal line ($a=0$) is not symmetric. A line is its own inverse when its slope is $-1$, or when it is $y=x$. Slope $-1$: $a=-d$, with $10$ choices of $d$ and $11$ of $b$, giving $110$. The line $y=x$: $a=d\ne0$, $b=0$, giving $10$. Together, $120$.

__$c\ne0$.__ If $ad-bc=0$ the graph is a horizontal line with a point missing, not symmetric. Otherwise the map is not the identity, and it is its own inverse exactly when it has order $2$, that is, $a+d=0$; the excluded points match too, since then $\frac ac=-\frac dc$. This gives $10\cdot11\cdot11=1210$ choices of $(a,b,c)$ with $d=-a$, minus those with $a^2+bc=0$. Count those by $a$: $a=0$ needs $b=0$ ($10$ choices of $c$); $a=\pm1$ needs $bc=-1$ ($2$ each); $a=\pm2$ needs $bc=-4$ ($6$ each); $a=\pm3,\pm4,\pm5$ need $bc=-9,-16,-25$ ($2$ each). That is $10+4+12+4+4+4=38$, leaving $1172$. {{ref:fig:amc24}} shows one of these graphs.

{{fig:amc24}}

__Total.__ $120+1172=1292$, choice $\boxed{\text{(B)}}$.`
    },
    "h-aime20": {
      kind: "practice",
      slug: "2020-aime-ii-8",
      answer: "101",
      hints: [String.raw`What are the zeros of $f_2$, $f_3$ and $f_4$? What shape does each list have, and where is it centered?`],
      solution: String.raw`__How zeros arise.__ $x$ is a zero of $f_n$ exactly when $\lvert x-n\rvert$ is a zero of $f_{n-1}$. So each nonnegative zero $z$ of $f_{n-1}$ gives the zeros $n\pm z$ of $f_n$, and negative zeros of $f_{n-1}$ give nothing. The zeros of $f_n$ are symmetric about $n$, so their sum is $n$ times their number.

__The pattern.__ The zeros of $f_1$, $f_2$, $f_3$ are $\{1\}$, $\{1,3\}$, $\{0,2,4,6\}$. Let $T_m=\frac{m(m+1)}2$. Claim: for $n\ge2$ the zeros of $f_n$ are the numbers from $n-T_{n-1}$ to $n+T_{n-1}=T_n$ in steps of $2$, and the smallest is at most $1$. If this holds for $f_{n-1}$, its nonnegative zeros are the numbers from $0$ or $1$ up to $T_{n-1}$ in steps of $2$, and $n\pm$ these fill the numbers from $n-T_{n-1}$ to $n+T_{n-1}$ in steps of $2$, the center included or straddled. The smallest, $n-T_{n-1}$, is at most $1$ for every $n\ge2$.

__Count.__ There are $T_{n-1}+1$ zeros, so their sum is $n\left(\frac{n(n-1)}2+1\right)$. For $n=100$ this is $495{,}100$, and for $n=101$ it is $510{,}151$. The least $n$ is $\boxed{101}$.`
    },
    "h-aime25": {
      kind: "practice",
      slug: "2025-aime-i-11",
      answer: "259",
      hints: [String.raw`How large can $x$ be at an intersection, and what is the equation of each straight piece up to there?`],
      solution: String.raw`__Which periods.__ Since $\lvert f\rvert\le1$, an intersection has $\lvert y\rvert\le1$ and $x=34y^2\le34$, so only the periods $[4k-1,4k+3)$ with $0\le k\le8$ matter.

__Rising pieces.__ On $[4k-1,4k+1)$, $y=x-4k$, so $34y^2-y-4k=0$. A root is valid exactly when $-1\le y<1$, since then $x=4k+y$ lies in the piece. For $k\le8$ both roots satisfy this (for $k=8$ they are $\frac{1\pm\sqrt{4353}}{68}$, between $-1$ and $1$). Each pair sums to $\frac1{34}$: nine pairs give $\frac9{34}$.

__Falling pieces.__ On $[4k+1,4k+3)$, $y=4k+2-x$, so $34y^2+y-(4k+2)=0$, valid for $-1<y\le1$. For $k\le7$ both roots are valid, each pair summing to $-\frac1{34}$: eight pairs give $-\frac8{34}$. For $k=8$ the roots are $\frac{-1\pm5\sqrt{185}}{68}$; the root with the minus sign is less than $-1$, so only $\frac{-1+5\sqrt{185}}{68}$ counts.

__Total.__ $\frac9{34}-\frac8{34}+\frac{-1+5\sqrt{185}}{68}=\frac{1+5\sqrt{185}}{68}$, so $a+b+c+d=1+5+185+68=\boxed{259}$.`
    },
    "h-aime18": {
      kind: "practice",
      slug: "2018-aime-ii-10",
      answer: "756",
      hints: [String.raw`What does the condition say about the element $f(f(x))$?`],
      solution: String.raw`__Structure.__ Put $y=f(f(x))$; the condition says $f(y)=y$. So every element reaches a fixed point within two steps. Let $F$ be the set of fixed points, $D_1$ the other elements whose image is in $F$, and $D_2$ the rest, whose images lie in $D_1$ (they cannot lie in $D_2$, or the element would need three steps). Conversely any such arrangement works.

__Count.__ With $\lvert F\rvert=k$ and $m=5-k$ other elements, choose $D_1$ of size $j$, map it into $F$ in $k^j$ ways and map the other $m-j$ elements into $D_1$ in $j^{m-j}$ ways:
- $k=1$: $5(4+24+12+1)=205$;
- $k=2$: $10(6+24+8)=380$;
- $k=3$: $10(6+9)=150$;
- $k=4$: $5\cdot4=20$;
- $k=5$: $1$.

The total is $205+380+150+20+1=\boxed{756}$.`
    },
    "h-hmmt03": {
      kind: "practice",
      slug: "2003-hmmt-february-algebra-10",
      answer: "-5/21",
      hints: [String.raw`Without denominators, which values of $x$ make one side zero?`],
      solution: String.raw`__A polynomial identity.__ $8-\dfrac{56}{x+7}=\dfrac{8x}{x+7}$, so $(x+7)P(2x)=8xP(x+1)$ for infinitely many $x$, hence for all $x$.

__The degree.__ If $P$ has degree $d$ and leading coefficient $\ell$, the leading terms are $2^d\ell x^{d+1}$ and $8\ell x^{d+1}$, so $d=3$.

__The roots.__ At $x=0$: $7P(0)=0$. At $x=-7$: $0=-56P(-6)$. At $x=-3$: $4P(-6)=-24P(-2)$, so $P(-2)=0$. A cubic with roots $0$, $-2$, $-6$ is $P(x)=c\,x(x+2)(x+6)$, and it does satisfy the identity: both sides equal $8c\,x(x+1)(x+3)(x+7)$.

__The answer.__ $P(1)=21c=1$, so $c=\frac1{21}$ and $P(-1)=\frac1{21}(-1)(1)(5)=\boxed{-\dfrac5{21}}$.`
    }
  },
  review: { title: "Review Problems", items: ["r-own-sum", "r-own-mob", "r-own-inv", "r-pumac19a", "r-amc11a", "r-bmt17"] },
  challenge: { title: "Challenge Problems", items: ["h-amc24", "h-aime20", "h-aime25", "h-aime18", "h-hmmt03"] },
  marks: { hard: ["p-aime21", "h-aime20", "h-aime25"], veryHard: ["h-hmmt03"] }
};
