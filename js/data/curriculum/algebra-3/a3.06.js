// A3.6 · Advanced Recurrences and Discrete Dynamics — see curriculum/packets/A3.6.md
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-3/A3.6"] = {
  title: "Advanced Recurrences and Discrete Dynamics",
  opening: { body: String.raw`Two calculators display the same five numbers in succession,
$$0,\quad0,\quad1,\quad0,\quad0.$$
Each is programmed with a homogeneous linear recurrence of order at most three, with constant real coefficients, valid from the beginning. The programs might differ. Should we bet that the sixth readings will agree?

{{item:c1}}

The repeating block is one explanation of the data. Try changing the rule while leaving all five observations intact. If you succeed, ask how many matching terms would settle the question for any two such programs. There is a finite answer even when we never learn the coefficients of either program.

In A2.10 the coefficients were usually given and the task was to find a formula. Here the formula is sometimes less useful than a proof that no other continuation is possible. We shall also see a small change in the promise that makes every finite test fail.

### What you need

Review nonhomogeneous recurrences (A2.10.3), finite differences (A3.3.3) and fixed points (A3.5.3).` },
  sections: {
    "A3.6.1": { body: String.raw`__Builds on__ A2.10.3, A2.9.2.

In $a_{n+1}=(n+1)a_n+b_n$, expand the first few steps. The contribution of $a_0$ to $a_1,a_2,a_3$ is $a_0,2a_0,6a_0$. The term $b_0$ acquires exactly the same later multipliers. Dividing by $n!$ removes this growth from every earlier contribution at once.

{{item:factor}}

__Choose the divisor.__ For $a_{n+1}=c_na_n+b_n$ suppose we want the normalized recurrence to have the form
$$\frac{a_{n+1}}{P_{n+1}}=\frac{a_n}{P_n}+\frac{b_n}{P_{n+1}}.$$
Matching coefficients requires $P_{n+1}=c_nP_n$. Take $P_0=1$. Provided no factor through $c_{n-1}$ vanishes, the differences telescope to
$$a_n=P_n\left(a_0+\sum_{j=0}^{n-1}\frac{b_j}{P_{j+1}}\right).$$
Notice the index $j+1$. The contribution $b_j$ first appears in the next term and never receives the multiplier $c_j$.

{{item:e1}}

__A broken product.__ When $c_j=0$, the recurrence itself still makes sense. It overwrites the value with $a_{j+1}=b_j$. Throw away the old product and start another with $P_{j+1}=1$. No earlier choice can affect the new sequence.

{{item:e2}}

### Practice

{{item:p1}}

{{item:p2}}

{{item:restart}}` },
    "A3.6.2": { body: String.raw`__Builds on__ A3.6.1, A3.3.3.

The rule $a_{n+2}=3a_{n+1}-2a_n$ says that the differences $a_{n+1}-a_n$ double. Indeed subtract $a_{n+1}$ from both sides. Rewriting a long recurrence as two short ones will also help us combine different recurrences.

__The shift.__ Let $(Ea)_n=a_{n+1}$ and let a constant stand for multiplication of each term by that constant. Applying $E-1$ takes a first difference. Our example says $(E-2)(E-1)a=0$. Expanding gives $(E^2-3E+2)a=0$. Any two polynomials in $E$ commute because $E^iE^j=E^{i+j}$ and their coefficients are constant.

{{item:commute}}

__Why the extra factor of $n$?__ For $r\ne0$ apply $E-s$ to $r^n F(n)$. Removing $r^n$ leaves
$$rF(n+1)-sF(n)=(r-s)F(n)+r\Delta F(n).$$
If $s\ne r$, the leading term survives. If $s=r$, only $r\Delta F$ remains. This drops the degree by one for a nonconstant polynomial and kills a constant.

For a forcing term $r^n$ times a polynomial of degree $k$, suppose $E-r$ occurs $m$ times in the factored rule. Then the trial polynomial must have degree $k+m$. Its top coefficient is determined because each surviving leading multiplier is nonzero. Subtract its contribution and repeat one degree lower. The terms of degree below $m$ disappear under the operator and remain free for the initial conditions. This repeated match between the trial and the homogeneous rule is called __resonance__.

{{item:e3}}

__A certificate of agreement.__ If a monic polynomial $P$ of degree $d$ satisfies $P(E)a=0$ from index zero, its first $d$ terms determine $a$. Indeed the rule solves for the term at index $d$, then the term at $d+1$, and so on. Can we apply that induction to the difference of the two opening sequences? We need one rule that works for both.

{{item:e4}}

If the rules share factors we can improve the bound. Any common multiple annihilates both sequences. The least common multiple uses just the greater of the two multiplicities of each factor. This gives a sufficient length even if the two sequences individually use still shorter rules.

{{item:fib}}

### Practice

{{item:p3}}

{{item:p4}}

{{item:agree}}` },
    "A3.6.3": { body: String.raw`__Builds on__ A3.5.3, A3.6.2.

The rule $a_{n+1}=(5a_n+\sqrt{21a_n^2+4})/2$ seems to forget $a_{n-1}$. Start $a_0=1,a_1=5$. The consecutive pair $u,v$ satisfies $u^2+v^2-5uv=1$. Fixing $v$, the possible neighbors are roots of $X^2-5vX+v^2-1$. One is $u$. The other is $5v-u$.

__Finding the invariant.__ Isolate the radical in $2w-5v=\sqrt{21v^2+4}$. Squaring and dividing by four gives $w^2-5vw+v^2=1$. This is the same relation as for the previous pair, and it is symmetric in the two entries. The squaring lost the inequality $2w-5v\ge0$. Recovering that inequality is what tells the two neighbors apart.

{{item:back}}

{{item:e5}}

{{item:e6}}

__Another way to remove a denominator.__ When the new term contains the reciprocal of the most recent term, look at products of neighbors. Multiplication is justified only until a zero is reached. The next example asks for that very stopping time.

{{item:neighbor}}

### Practice

{{item:p5}}

{{item:neighborcheck}}

{{item:p6}}` },
    "A3.6.4": { body: String.raw`__Builds on__ A3.5.2, A2.21.5.

When does a repeated observation certify a period? A __state__ contains enough information to determine the next state. With $N$ states, among the first $N+1$ two coincide. All successors then agree in pairs. If the update is invertible, undo equal steps to get repetition from the start.

{{ref:fig:states}} shows addition of one modulo four.

{{fig:states}}

__What should we remember?__ For a second-order rule modulo $m$, the ordered pair of consecutive residues is always enough. There are at most $m^2$ pairs. In the Fibonacci rule the update $(a,b)\mapsto(b,a+b)$ can be undone by $(c,d)\mapsto(d-c,c)$. Thus the starting pair returns. The single observation $a$ need not determine even the next residue.

{{item:pair}}

{{item:e7}}

{{item:e8}}

{{item:c2}}

__Test an observation.__ Group the states by equal reports. For the report alone to predict its successor, every member of a group must move into the same next group. Necessity follows by taking two states of that group. Sufficiency follows by defining the new update on groups and applying induction. This gives a finite test without waiting for an entire long orbit to repeat.

### Practice

{{item:p7}}

{{item:output}}

{{item:p8}}` },
    "A3.6.5": { body: String.raw`__Builds on__ A3.6.2, A3.6.4, A2.14.3.

Observe just the sum of $2^n+n$ and $2^n-n$. Each needs a repeated root at one, but the sum merely doubles. How can cancellation be detected without a formula?

Write $F=\sum_{n\ge0}a_n z^n$ as a __formal power series__. Equality means equal coefficients. The coefficient of $z^n$ in a product is the finite sum $\sum_{j=0}^n a_j b_{n-j}$. Thus if $Q(0)=1$, $QF=P$ determines $a_n$ by subtracting known earlier terms from the coefficient of $P$. This defines division without convergence.

__Why normalization at zero matters.__ If $Q=1+q_1z+\cdots+q_dz^d$, write $p_n$ for the coefficient of $z^n$ in $P$, using zero beyond its degree. Then
$$a_n=p_n-\sum_{j=1}^{\min(d,n)}q_j a_{n-j}.$$
The first equation gives $a_0=p_0$. Each subsequent equation introduces exactly one new unknown. The constant term one guarantees both existence and uniqueness, without substituting a numerical value for $z$.

{{item:start}}

{{item:e9}}

:::theorem minimal | Least eventual order | reduced denominator
For a nonpolynomial series $F=P/Q$ in lowest terms with $Q(0)=1$, the least order of a homogeneous recurrence valid eventually is $\deg Q$.
:::

__Proof.__ Multiplication by $Q$ makes all coefficients beyond $\deg P$ zero, exactly the recurrence at indices $n>\deg P$ with $n\ge\deg Q$. Conversely any eventual recurrence gives a polynomial $D$ with constant term one such that $DF$ is polynomial. Thus $Q$ divides $DP$, hence $D$ by coprimality (A3.3.4). $\square$

For example $1/(1-z)^2$ gives $a_n=n+1$ by multiplying two geometric series. Its unreduced form $(1+z)/[(1+z)(1-z)^2]$ suggests an order-three recurrence. That recurrence works, but after cancellation the theorem proves order two is least. First reduce the denominator, then look separately at the numerator to find when the rule applies.

{{item:e10}}

__Return to the calculators.__ Here is the exact point where the argument in A3.6.2 can break. If a product of shift polynomials annihilates the difference only from index $N$, its equation at index zero is unavailable. We cannot deduce the next term from an initial block, however long, unless we know where the recurrence starts. If $N$ is supplied, take the block of the required length starting there.

{{item:delay}}

### Practice

{{item:p9}}

{{item:cancel}}

{{item:p10}}` },
    "A3.6.6": { body: String.raw`__Builds on__ A3.6.3, A3.6.5.

The rule $x\mapsto1-x$ fixes $1/2$. Starting anywhere else gives a two-cycle. A fixed point equation can suggest a limit but cannot prove one.

For $0<q<1$ write $1/q=1+d$. Then $q^n\le1/(1+nd)$ by expanding the power, so geometric errors vanish.

__A useful sufficient condition.__ Suppose every iterate stays in a domain where $\lvert T(x)-L\rvert\le q\lvert x-L\rvert$ with $0<q<1$. Induction gives $\lvert x_n-L\rvert\le q^n\lvert x_0-L\rvert$, so the preceding estimate proves convergence. Sometimes the quantity contracting is a ratio instead. Then we have to undo the ratio and bound its denominator.

{{item:osc}}

{{item:e11}}

{{item:e12}}

If the two modes are $2^n$ and $(-1/2)^n$, the same cancellation of the growing term now suffices. Indeed $a_1+a_0/2=(5/2)A$, so $a_1=-a_0/2$ is necessary and sufficient for convergence to zero. Compare the multiplier's absolute value with one before drawing conclusions from its sign.

### Practice

{{item:p11}}

{{item:decay}}

{{item:p12}}` },
  },
  close: { body: String.raw`### What this chapter established

Six matching terms suffice for two homogeneous rules of order at most three valid from the start. Their product annihilates the difference. A common factor can shorten the test. With no bound on the first index of validity, no fixed prefix suffices.

The reduced denominator records the least eventual order. The numerator records the outstanding initial terms. A finite state gives eventual repetition, and an invertible update removes the preliminary segment. A report can have a shorter period than its state.


### Signals to look for

1. A variable multiplier suggests a product of earlier multipliers. Start a new product at a zero.
2. For an exponential times a polynomial, count the matching shift factors before choosing a trial degree.
3. A squared recurrence may allow a backward move. Check the lost sign at every step.
4. To infer convergence, bound the error after all changes of variables have been undone. A surviving alternating term can prevent convergence even after growth is removed.


### Where this goes next

A3.7 uses the same shifts on finite sums. The first and last terms that escaped cancellation will play the role of the numerator in A3.6.5. In A3.9 a periodic observation will be separated into its individual frequencies.

### Reference cards

[[linear-recurrence]] records the characteristic equation. [[matrix-power-diagonalizing]] describes repeated linear updates.` },
  items: {
    "c1": {
      kind: "checkpoint",
      q: String.raw`Begin $0,0,1$ and repeat the block. Find the sixth term.`,
      answer: "1",
      solution: String.raw`The second block also ends in $1$. Keep the first five entries for A3.6.2.`,
    },
    "e1": {
      kind: "example",
      problem: String.raw`Solve $a_{n+1}=(n+1)a_n+(n+1)!$, $a_0=2$.`,
      title: "A constant increment",
      solution: String.raw`After division the increment is one. Thus $a_n=(n+2)n!$.

At $n=0$ the normalized value is $2/0!=2$. There are $n$ increments before the term with index $n$, so the normalized value is $2+n$. Substituting $(n+2)n!$ in the right side gives $(n+3)(n+1)!$, the required next term.`,
    },
    "e2": {
      kind: "example",
      problem: String.raw`Solve $a_{n+1}=(n-2)a_n+3-n$ after step two.`,
      title: "A reset",
      solution: String.raw`A constant particular solution $1$ works. At $n=2$ the old value disappears and $a_3=1$, so all later terms are one. A single product starting at zero would divide by zero.

For an alternative calculation subtract the constant solution first. Writing $u_n=a_n-1$ gives $u_{n+1}=(n-2)u_n$, so $u_3=0$ whatever $u_0$ was. Every subsequent multiplier acts on zero. A particular solution has made the loss of information explicit.`,
    },
    "p1": {
      kind: "practice",
      problem: String.raw`Find $a_4$ if $a_0=1$ and $a_{n+1}=(n+1)a_n+(n+1)!$.`,
      answer: "120",
      solution: String.raw`The normalized value is $5$, giving $120$.`,
    },
    "p2": {
      kind: "practice",
      problem: String.raw`Find $a_5$ if $a_{n+1}=(n-4)a_n+n^2$.`,
      answer: "16",
      solution: String.raw`At four the multiplier vanishes. The answer is $16$.`,
    },
    "e3": {
      kind: "example",
      problem: String.raw`Solve $a_{n+1}-2a_n=2^n$, $a_0=0$.`,
      title: "Resonance",
      solution: String.raw`Dividing by $2^{n+1}$ gives increment $1/2$. Thus $a_n=n2^{n-1}$, one degree beyond the forcing polynomial.

A constant multiple of $2^n$ would give zero on the left. Instead try $Cn2^n$. Substituting leaves $2C\cdot2^n$, so $C=1/2$. The remaining homogeneous term $B2^n$ vanishes because $a_0=0$. The normalization and the shift calculation predict the same extra $n$.`,
    },
    "e4": {
      kind: "example",
      problem: "How many matching terms suffice in the opening?",
      title: "The sharp prefix",
      solution: String.raw`__Sufficiency.__ Write $P(E)a=0$ and $Q(E)b=0$. Then $Q(E)P(E)a=0$ and $P(E)Q(E)b=0$. Since the operators commute, subtraction gives $P(E)Q(E)(a-b)=0$. The product is monic of degree at most six. If the first six differences vanish, induction gives zero at every later index.

__Sharpness.__ Begin both rules at $0,0,1$. Use $a_{n+3}=a_n$ but $b_{n+3}=2b_n$. The next two terms are zero in both. The sixth terms are $1$ and $2$. Thus five cannot guarantee agreement.

__Change the information.__ If the program is known to be the same on the two calculators, subtraction already gives $P(E)(a-b)=0$. In that case three matching terms suffice.`,
    },
    "p3": {
      kind: "practice",
      problem: String.raw`Find the order needed for $n^2 3^n$ alone.`,
      answer: "3",
      solution: "Three differences kill a quadratic, and other factors preserve degree, so three are necessary.",
    },
    "p4": {
      kind: "practice",
      problem: String.raw`One sequence satisfies $(E-1)^4a=0$ and the other $(E^4-1)b=0$ from index zero. What length of initial agreement does the least common multiple of the rules guarantee will suffice?`,
      answer: "7",
      solution: String.raw`The first rule has only the root $1$. The factorization $E^4-1=(E-1)(E+1)(E^2+1)$ contains it just once. Thus the least common multiple has degree $4+4-1=7$. Seven matching initial terms suffice. Multiplying the rules outright gives a valid but longer test.`,
    },
    "e5": {
      kind: "example",
      problem: "Why is the plus sign the forward step?",
      title: "A choice of root",
      solution: String.raw`For $0<u<v$, $5v-u>4v>v$. It is the larger root and restores the same relation with $v$. Induction gives growth forever and $a_{n+1}=5a_n-a_{n-1}$. The invariant alone would allow returning to $u$.`,
    },
    "e6": {
      kind: "example",
      problem: String.raw`Compare $b_{n+1}=b_n/(1+b_n)$ for positive inputs.`,
      title: "No branch choice",
      solution: "Taking reciprocals gives translation, reversible on its image. Unlike the quadratic relation, it never offers a backward branch for a fixed positive input.",
    },
    "p5": {
      kind: "practice",
      problem: String.raw`Find $a_3$.`,
      answer: "115",
      solution: String.raw`The next terms are $24$ and $115$.`,
    },
    "p6": {
      kind: "practice",
      problem: String.raw`For $b_0=2$ find $b_5$.`,
      answer: "2/11",
      solution: String.raw`The reciprocal is $1/2+5$, giving $2/11$.`,
    },
    "e7": {
      kind: "example",
      problem: "Observe only parity.",
      title: "A shorter period",
      solution: "The state period is four and the output period is two. An even state always gives an odd successor, so the output predicts itself.",
    },
    "e8": {
      kind: "example",
      problem: "Instead report whether the state is zero.",
      title: "An insufficient observation",
      solution: "States one and three both report no. Only three is followed by yes. Equal reports need not give equal futures.",
    },
    "c2": {
      kind: "checkpoint",
      q: "Does every finite deterministic rule repeat from the start?",
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`A repeated state proves eventual periodicity. Doubling modulo four sends $1$ to $2$ to $0$ and stays there. Without reversibility the first value may never return.`,
    },
    "p7": {
      kind: "practice",
      problem: "Find the period of addition of six modulo fifteen.",
      answer: "5",
      solution: String.raw`The first positive $k$ with $15\mid6k$ is five.`,
    },
    "p8": {
      kind: "practice",
      problem: String.raw`How many doublings from one modulo $32$ first give zero?`,
      answer: "5",
      solution: String.raw`The first power divisible by $32$ is $2^5$.`,
    },
    "e9": {
      kind: "example",
      problem: String.raw`For $a_0=1,a_1=2$, $a_n=3a_{n-1}-2a_{n-2}$ find $F$.`,
      title: "Keeping initial terms",
      solution: String.raw`Subtract $3zF$ and add $2z^2F$. From degree two on nothing remains. The initial terms leave $1-z$, so cancellation gives $F=1/(1-2z)$. The actual order is one.

In detail the first two coefficients of $(1-3z+2z^2)F$ are $a_0=1$ and $a_1-3a_0=-1$. The denominator factors as $(1-z)(1-2z)$. A change to $a_1=3$ would leave numerator $1$, so neither factor would cancel. The same stated recurrence can have two different least orders.`,
    },
    "e10": {
      kind: "example",
      problem: "Add one to the initial term only.",
      title: "The starting index",
      solution: String.raw`The series becomes $(2-2z)/(1-2z)$. Doubling first works at index two. A polynomial alone has a zero tail of order zero. Given any prefix, two different polynomial continuations can agree on it before differing once. The opening induction fails because the product rule need not hold at the next index.`,
    },
    "p9": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of $(1-z^2)/(1-z)^3$.`,
      answer: "2",
      solution: "One factor cancels, leaving denominator degree two.",
    },
    "p10": {
      kind: "practice",
      problem: String.raw`Find the first index from which doubling holds for $z^7+1/(1-2z)$.`,
      answer: "9",
      solution: String.raw`Multiplication by $1-2z$ leaves a last term at eight. The answer is nine.`,
    },
    "e11": {
      kind: "example",
      problem: String.raw`Bound the error for $x_{n+1}=2x_n/(x_n+1)$ from $x_0=3$.`,
      title: "A contracting ratio",
      solution: String.raw`By A3.5.3, $(x_n-1)/x_n=(2/3)2^{-n}=u_n$. The denominator $1-u_n$ is at least $1/3$. Thus $|x_n-1|=u_n/(1-u_n)\le2\cdot2^{-n}$.`,
    },
    "e12": {
      kind: "example",
      problem: String.raw`When does $a_n=A2^n+B(-1)^n$ converge?`,
      title: "An oscillating remainder",
      solution: String.raw`A nonzero $A$ produces unbounded magnitude since the second part is bounded. With $A=0$ the two subsequences agree only if $B=0$. Choosing $a_1=-a_0$ kills growth alone.`,
    },
    "p11": {
      kind: "practice",
      problem: String.raw`Find $a_1$ to kill growth if $a_0=6$.`,
      answer: "-6",
      solution: String.raw`Only the alternating part remains, giving $-6$.`,
    },
    "p12": {
      kind: "practice",
      problem: String.raw`For $x_0=3$, $x_{n+1}=2x_n/(x_n+1)$, find $x_3$.`,
      answer: "12/11",
      solution: String.raw`The ratio is $1/12$, so $x_3=12/11$.`,
    },
    "r2": {
      kind: "practice",
      problem: String.raw`For $a_{n+1}=a_n+n$, $a_0=1$, find $a_5$.`,
      answer: "11",
      solution: String.raw`Add zero through four to one for $11$.`,
    },
    "r5": {
      kind: "practice",
      problem: String.raw`Find the coefficient of $z^3$ in $(1+z)/(1-z)$.`,
      answer: "2",
      solution: "Each summand contributes one, giving two.",
    },
    "r6": {
      kind: "practice",
      problem: String.raw`In A3.6.3, $u=5$ and $v=24$. Find the larger root of $X^2-5vX+v^2-1=0$.`,
      answer: "115",
      solution: String.raw`It is $120-5=115$.`,
    },
    "r7": {
      kind: "practice",
      problem: "Find the first return of one under multiplication by two modulo seven.",
      answer: "3",
      solution: String.raw`The residues $2,4,1$ take three steps.`,
    },
    "r8": {
      kind: "practice",
      problem: String.raw`For $a_n=n2^n$ find $a_4-2a_3$.`,
      answer: "16",
      solution: String.raw`The difference is $2^4=16$.`,
    },
    "r9": {
      kind: "practice",
      problem: String.raw`What is the least eventual order for $z+z^{20}$?`,
      answer: "0",
      solution: "The sequence ends, giving zero.",
    },
    "r10": {
      kind: "practice",
      problem: "How many terms determine a sequence from a known monic recurrence of order five from the start, in general?",
      answer: "5",
      solution: "Five initial values suffice and can be chosen freely.",
    },
    "r11": {
      kind: "practice",
      problem: String.raw`Find the limit of $4+(-1/2)^n$.`,
      answer: "4",
      solution: "The magnitude of the error decays geometrically. The limit is four.",
    },
    "r12": {
      kind: "practice",
      problem: String.raw`Find the smallest positive period of $n^2$ modulo four.`,
      answer: "2",
      solution: "The outputs alternate zero and one, giving two.",
    },
    "h1": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of $2^n+n^2$.`,
      answer: "4",
      hints: ["What remains after three differences?"],
      solution: String.raw`The factors $E-2$ and $(E-1)^3$ suffice. Any annihilator must kill the exponential since polynomial growth cannot cancel it forever (apply three more differences), and must then kill the quadratic. The order is four.

For clarity, applying $(E-1)^3$ to the sequence gives $2^n$. Any eventual annihilator also kills this shifted combination, so it contains $E-2$. Subtracting the exponential then shows that the annihilator must kill $n^2$, forcing $(E-1)^3$ as well. These factors are coprime.`,
    },
    "h2": {
      kind: "practice",
      problem: String.raw`For $a_0=0$, $a_{n+1}=3a_n+3^n n$, find $a_5$.`,
      answer: "810",
      hints: ["What cancels the inherited multiplier?"],
      solution: String.raw`After scaling by $3^{n+1}$ add $n/3$ for $0\le n<5$. This gives $3^4\cdot10=810$.`,
    },
    "h3": {
      kind: "practice",
      problem: String.raw`For $a_0=1,a_1=5,a_{n+1}=5a_n-a_{n-1}$ find $a_4a_2-a_3^2$.`,
      answer: "-1",
      solution: String.raw`The invariant gives $-1$ after rearrangement.`,
    },
    "h4": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of the coefficients of $(1-z^6)/(1-z^2)^3$.`,
      answer: "4",
      hints: ["Where can both polynomials vanish?"],
      solution: String.raw`At both signs of one the numerator has a simple zero. The reduced denominator has degree four.

Indeed $1-z^6=(1-z^2)(1+z^2+z^4)$. The second factor takes the value $3$ at both possible poles. No further cancellation is possible, so {{ref:minimal}} proves necessity as well as sufficiency.`,
    },
    "h5": {
      kind: "practice",
      problem: "Prove that no fixed prefix suffices for eventual order one even if both sequences are positive.",
      proof: true,
      solution: String.raw`Compare constant one with a sequence of ones switching permanently to two just beyond the prefix. Each eventually repeats, and neither eventually vanishes.

Both obey $a_{n+1}=a_n$ from the later starting index. At the switch the second one violates that rule, precisely where the induction from the common prefix would need it. A bound on the order alone tells us nothing about this index.`,
    },
    "m1": {
      kind: "practice",
      problem: String.raw`Starting with $v_0=2$, $v_{n+1}=v_n/(1+v_n)$, find $1/v_{10}-1/v_2$.`,
      answer: "8",
      solution: "Reciprocals gain one per step, hence eight.",
    },
    "m2": {
      kind: "practice",
      problem: String.raw`Find the least eventual order of $2^n+(-2)^n$.`,
      answer: "2",
      solution: "The two-step rule multiplies by four. Alternating zero and nonzero rules out order one, so two.",
    },
    factor: {
      kind: "checkpoint",
      q: String.raw`If $a_{n+1}=(n+1)a_n+3(n+1)!$, by how much does $a_n/n!$ increase at each step?`,
      answer: "3",
      solution: String.raw`Divide the entire equation by $(n+1)!$. The inherited term becomes $a_n/n!$, and the remaining quotient is $3$. Dividing the added term by $n!$ instead would leave a spurious factor $n+1$.`,
    },
    restart: {
      kind: "practice",
      problem: String.raw`For $a_{n+1}=(n-3)a_n+(n+1)$ with arbitrary $a_0$, express $a_{m+4}$ as a finite sum independent of $a_0$.`,
      proof: true,
      solution: String.raw`At $n=3$ we get $a_4=4$. Write $u_m=a_{m+4}$. Then $u_{m+1}=(m+1)u_m+m+5$. Divide by $(m+1)!$ and sum to obtain $a_{m+4}=m!(4+\sum_{j=0}^{m-1}(j+5)/(j+1)!)$. The empty sum at $m=0$ recovers $4$. At $m=1$ the formula gives $9$, as does the original rule.`,
    },
    commute: {
      kind: "checkpoint",
      q: String.raw`For $a_n=n^2$, evaluate $((E-2)(E-1)a)_0$.`,
      answer: "1",
      solution: String.raw`First differences are $1,3,5,\ldots$. At index zero the next operator gives $3-2\cdot1=1$. In the other order the first two terms after applying $E-2$ are $1$ and $2$, whose difference is again $1$.`,
    },
    fib: {
      kind: "example",
      slug: "2013-amc-10b-21",
      title: "One matching term far along a sequence",
      solution: String.raw`For initial entries $a,b$, addition gives successive terms $a+b,a+2b,2a+3b,3a+5b,5a+8b$. Two different initial pairs giving the same seventh term therefore have $5(a-a')=8(b'-b)$. Put $a>a'$. Then $a-a'$ is a positive multiple of $8$, so $b\ge a\ge8$.

Consequently $N\ge5\cdot8+8\cdot8=104$. The pairs $(8,8)$ and $(0,13)$ both work, choice (C). Equality of one distant term did not determine even the start of a sequence with a known rule.`,
    },
    agree: {
      kind: "practice",
      problem: String.raw`One rule is $a_{n+2}=a_n$, the other $b_{n+2}=2b_{n+1}-b_n$, both from the start. Find the shortest initial block of agreement guaranteeing identical sequences.`,
      proof: true,
      hints: ["Can a factor be shared? Then try the smallest nonconstant start."],
      solution: String.raw`The first rule has factors $E-1,E+1$. The second has $(E-1)^2$. Their common multiple $(E-1)^2(E+1)$ gives three as an upper bound. The sequences beginning $0,1$ continue respectively $0,1,\ldots$ and $2,3,\ldots$, so two terms fail. The shortest length is three.`,
    },
    back: {
      kind: "checkpoint",
      q: String.raw`Starting with the pair $1,5$, which neighbor of $5$ does the negative square-root sign return?`,
      answer: "1",
      solution: String.raw`At $v=5$ the equation is $X^2-25X+24=0$, so the smaller root is $1$ and the larger is $24$. The negative sign undoes the last move.`,
    },
    neighbor: {
      kind: "example",
      slug: "2018-lehigh-math-contest-30",
      title: "Keep the product of neighbors",
      solution: String.raw`Let $P_k=a_{k-1}a_k$. Multiplying the recurrence by $a_{k-1}$ gives $P_k=P_{k-1}+4$. Since $P_2=-196$, we obtain $P_k=-196+4(k-2)$.

This calculation is valid only if we reach index $k$. Until $k=51$ the computed products are negative. Starting with two nonzero terms, induction therefore keeps every denominator nonzero through the calculation of $a_{51}$. At that index the product vanishes and the preceding term does not. Thus the first zero is $a_{51}$.`,
    },
    neighborcheck: {
      kind: "practice",
      slug: "2023-amc-8-22",
      answer: "D",
      solution: String.raw`Call the first two terms $a,b$. The next four are $ab,ab^2,a^2b^3,a^3b^5$. Compare prime exponents in $a^3b^5=4000=2^5\cdot5^3$. The exponent $5$ can arise only from the fifth power and $3$ only from the cube. Hence $a=5,b=2$, choice (D).`,
    },
    pair: {
      kind: "checkpoint",
      q: String.raw`After how many steps does the Fibonacci state $(0,1)$ first return modulo two?`,
      answer: "3",
      solution: String.raw`The states after the first two updates are $(1,1)$ and $(1,0)$. The third gives $(0,1)$. Seeing the first coordinate $1$ twice did not certify a return.`,
    },
    output: {
      kind: "practice",
      problem: String.raw`Under addition of one modulo six, report $1$ at residues $0,3$ and $0$ otherwise. Find the least period of the report. Does a single report determine the next one? What about two consecutive reports?`,
      proof: true,
      solution: String.raw`The word $100$ repeats. Periods one and two both fail by comparing the first entry with the next two. Residues $1,2$ give the same report but different successors. Consecutive reports $10,00,01$ are followed by $0,1,0$ respectively, so a pair always determines the next report.`,
    },
    start: {
      kind: "checkpoint",
      q: String.raw`In $(1-3z+2z^2)F=1+2z$ find $a_1$ where $F=\sum a_nz^n$.`,
      answer: "5",
      solution: String.raw`The constant equation gives $a_0=1$. At degree one we need $a_1-3a_0=2$, hence $a_1=5$. The homogeneous rule starts only at degree two.`,
    },
    delay: {
      kind: "checkpoint",
      q: String.raw`Two sequences each follow some homogeneous rule of order at most three from index $4$ onward, meaning the shift equation holds at each $n\ge4$. How many terms starting at index zero cover the entire six-term comparison block beginning at $4$?`,
      answer: "10",
      solution: String.raw`We need indices $4$ through $9$ inclusive. The prefix from zero through nine has ten terms. This guarantee uses the common bound on the start.`,
    },
    cancel: {
      kind: "practice",
      problem: String.raw`The sequence starts at $a_0=1,a_1=t$ and obeys $a_{n+2}=3a_{n+1}-2a_n$. Find all real $t$ for which the least eventual order is one.`,
      proof: true,
      solution: String.raw`Multiplication gives $F=(1+(t-3)z)/[(1-z)(1-2z)]$. Cancellation occurs at $z=1$ if $t=2$ and at $z=1/2$ if $t=1$. The numerator cannot cancel both factors. These two choices give $2^n$ and $1$ respectively. For any other $t$, {{ref:minimal}} proves that order two is necessary.`,
    },
    osc: {
      kind: "checkpoint",
      q: String.raw`How many distinct values occur under iteration of $T(x)=1-x$ from $1/3$?`,
      answer: "2",
      solution: String.raw`The next value is $2/3$, then $1/3$ again. The distance to the fixed point remains $1/6$, so the sequence has no limit.`,
    },
    decay: {
      kind: "practice",
      problem: String.raw`For $a_{n+2}=\tfrac32a_{n+1}+a_n$, $a_0=8$, which $a_1$ give convergence? Prove your choice works.`,
      proof: true,
      solution: String.raw`The characteristic roots are $2,-1/2$. Every sequence $A2^n+B(-1/2)^n$ satisfies the recurrence. Solving $A+B=8$, $2A-B/2=a_1$ gives a unique such sequence by induction. If $A\ne0$ the magnitude grows without bound. For $A=0$, $a_1=-4$ and $a_n=8(-1/2)^n$ tends to zero.`,
    },
    average: {
      kind: "practice",
      slug: "2022-cmimc-combinatorics-and-computer-science-division-1-2",
      answer: "2008",
      hints: ["How does the gap change at each averaging step?", "Why can no two nonadjacent terms coincide?"],
      solution: String.raw`The differences obey $d_{n+1}=-d_n/2$. To have $L$ integral terms, $2^{L-2}$ must divide the first nonzero difference. Its magnitude is at most $2021$, so $L\le12$. For twelve terms only magnitude $1024$ is possible.

Conversely any two permitted starting integers this far apart give integer terms through the twelfth. All later terms stay between the first two. To rule out repetitions, any sum of consecutive differences is the first of them times a geometric sum of ratio $-1/2$, which is nonzero. There are $2(2022-1024)=1996$ ordered starts, giving $12+1996=2008$.`,
    },
    unknown: {
      kind: "practice",
      slug: "1992-ahsme-18",
      answer: "D",
      solution: String.raw`With first terms $a<b$ the seventh term is $5a+8b=120$. Thus $8$ divides $a$ and $13a<120$, giving $a=8$ and $b=10$. The next terms $18,28,46,74,120,194$ confirm choice (D).`,
    },
    floor: {
      kind: "practice",
      problem: String.raw`For $T(x)=4x(1-x)$ let $N_k$ count the distinct real inputs that first reach zero after exactly $k$ applications, with $N_0=1$. Determine $N_k$ for all $k$. Then determine the least eventual order of the sequence and the first index where that shortest rule applies.`,
      proof: true,
      hints: ["Do the two endpoints have as many predecessors as interior points?", "Distinguish reaching zero by a given time from reaching it for the first time."],
      solution: String.raw`The inputs giving zero are $0,1$. Only $1$ is new, so $N_1=1$. Its sole predecessor is $1/2$, giving $N_2=1$. Every $t$ strictly between zero and one has two distinct predecessors $(1\pm\sqrt{1-t})/2$ strictly inside that interval. No input outside the interval can map to a positive value.

Predecessors of different targets are disjoint. A predecessor of a point first reaching zero at time $j\ge2$ first reaches it at time $j+1$, since its own first step is nonzero. Hence $N_k=2^{k-2}$ for $k\ge2$. The rule $N_k=2N_{k-1}$ holds from $k=3$ and fails at $2$. This order is least because the sequence never vanishes. Its series $1+z+z^2/(1-2z)$ gives the same check.`,
    },
  },
  review: {
    title: "Review Problems",
    items: ["r2", "r5", "r6", "r7", "r8", "r9", "r11", "r12", "h2", "h3", "unknown", "m2"],
  },
  challenge: {
    title: "Challenge Problems",
    items: ["h4", "h1", "floor", "average", "h5"],
  },
  mixed: {
    title: "Mixed Problems",
    items: ["m1", "r10"],
  },
};
