# Algebra III · route audit

> **A finished plan, kept as a record (2026-12-25).** Approved on 2026-12-17; Algebra III is written and live since 2026-12-23. "Plans" and "preview" below are of its time.

[Series plan](VOLUME-III.md) · [Chapter specifications](../books/algebra-3/README.md) · [Recompute](../../tools/old/check-volume-iii.py)

Author diagnostics for CR-12. Each chapter has a constructed test and a check against the archive. The archive IDs are for review only. A3.3 has an existing [pilot](../packets/A3.3.md). Its published-in-preview examples are familiar controls. No test here supplies evidence about student performance.

## A3.1

**Test.** For $f(x)=x+1/x$, count distinct real inputs to $f(f(x))=t$. The inner output must lie outside $(-2,2)$. For $t>2$, only the larger outer inverse can qualify, since the two inverses multiply to one. It reaches 2 at $t=5/2$. Oddness gives counts $0,1,2$ as $|t|$ lies below, at or above $5/2$. Clearing to a quartic hides the distinction between multiplicity and number of inputs.

**Archive.** `2025-smt-algebra-4` pairs offsets about $-10$. With $u=(x+10)^2$ the product is $(u-36)(u-4)$. The huge right side exceeds 144, so exactly one positive $u$ survives and the two real roots sum to $-20$. A2 can finish once the symmetry is spotted. In `2026-aime-i-6` the base-2026 logarithms satisfy a quadratic with negative constant and sum 20, giving $2026^{20}$ and **441** divisors. Use this for selection only. Neither checks the moving threshold.

## A3.2

**Test.** Project $y^2=x,\ (x-1)y=x-1$ onto $x$. Multiplying residuals over both roots gives $(1-x)(x-1)^2$. At the sole projected value both original $y$ values survive. Replace the right side by zero and get the additional pair $(0,0)$. Dividing first loses the whole exceptional branch. Requiring a count of pairs exposes this error.

**Archive.** `2025-smt-algebra-5` gives the signed four-factor product as $2\sum x^4-(\sum x^2)^2=-14$. The cubic datum is irrelevant. Keep this existing pilot challenge for economy. To test cyclic order, permute $1,2,4$. The two cyclic sums of $x^2y$ are 34 and 40 despite identical power sums. Repeated entries collapse the distinction.

## A3.3

**Test.** A polynomial of degree below three has remainder $1+2(x-1)$ modulo $(x-1)^2$ and vanishes at $-1$. Add $c(x-1)^2$ to the remainder, giving $c=3/4$. Replacing the remainder by the value at one leaves a free multiple of $x^2-1$. Use this as a follow-up at the volume pass.

**Archive.** `2024-hmmt-february-algebra-and-number-theory-4` forces $x^3Q-P=\prod_{j=1}^5(x-j)$ with monic $Q$. Coefficient comparison gives $Q=x^2-15x+85$ and $P(0)=120$, hence **24/17**. The denominator has negative discriminant. In the pilot's `2026-aime-ii-11`, seven signed sums force zero by negation symmetry, giving $(n/6)^2=4(n-11)$. The larger candidate **132** works since the cubic factors as $(x-16)(x^2-6x+25)$ and the square roots $4,2+i,2-i$ give seven distinct sums. Keep the converse as the assessment.

## A3.4

**Test.** For sum 6 and pair sum 11 the cubic is $x^3-6x^2+11x-r$. Shift by 2 to get $z^3-z+6-r$. The discriminant gives $|r-6|\le2/(3\sqrt3)$ and all roots are positive by the sign at negative inputs. Repeated roots attain the product bounds. Change the objective to $-(r-6)^2$. The maximum occurs at $1,2,3$, with no equality of two inputs. Require the monotonicity check before reducing.

**Archive.** `2024-smt-algebra-8` weights $6,8,12,24$. For $S=\sum c_i^{-2}=30/576$, apply the supporting inequality $t^3\ge3t^2/2-1/2$ to $t=c_i a_i\sqrt S$ with weights $c_i^{-2}$. Equality at all ones realizes **$4\sqrt{30}/5$**. A weighted mean argument is equally valid. Add a cap excluding the proposed maximizer or minimizer to test feasibility.

## A3.5

**Test.** On four symbols a permutation squaring to $(12)(34)$ must be a four-cycle interleaving the pairs. There are two, inverse to each other. A single transposition has none because all transpositions in a square arise in pairs. Ask for a construction as well as the obstruction.

**Archive.** `2021-hmmt-february-combinatorics-4` forces three 3-cycles with one member of each residue. Anchor on residue zero, assign the other classes in $(3!)^2$ ways and choose orientations in $2^3$ ways, giving **288**. This checks transfer to counting. The square-root obstruction requires the changed target.

## A3.6

**Test.** For $u_n=2^n+n$ and $v_n=2^n-n$, a common annihilator has polynomial $(X-2)(X-1)^2$. The sum needs only $X-2$ and the difference needs $(X-1)^2$ because its first differences are constant and it is not geometric. Add a single impulse at index zero. The eventual order stays fixed, the first valid index changes. Demand minimality, not just a working formula.

**Archive.** `2025-smt-algebra-9` becomes $a_{n+1}=5a_n-a_{n-1}$ with $a_0=1,a_1=5$. The invariant $a_n^2-a_{n-1}a_{n+1}=1$ and strict growth select the larger quadratic root by induction. The summand is $a_n/a_{n+1}-a_{n-1}/a_n$. The two characteristic roots give limit $(5-\sqrt{21})/2$ for the ratio, so subtract $1/5$ to obtain **$(23-5\sqrt{21})/10$**. Revisit in A3.7. A guessed limiting equation alone leaves the branch and convergence open.

## A3.7

**Test.** If $\sum_{k=0}^n\binom nk b_k=n2^{n-1}$ for $n\ge1$ and $b_0=0$, marking one member shows $b_k=k$. A perturbation of $+1$ to the datum at index two adds $(-1)^{n-2}\binom n2$ for $n\ge2$ by inversion. The perturbation tests whether students can recover a sequence without guessing it.

**Archive.** `2024-smt-algebra-4` is half the difference of $1/(k(k+1))$ and its shift by two. Retain the first and last two terms to get **832/2499**. This is A2.14 recall. Use it to contrast sparse cancellation with the dense correction above.

## A3.8

**Test.** On $[0,2\pi)$, $\cos 5x=\cos 3x$ reduces to $\sin4x\sin x=0$. Both zeros of the second factor already occur in the first, giving eight, or nine on the closed interval. For a depth test derive $T_5(u)-1=(u-1)(4u^2+2u-1)^2$. Five angles give three distinct cosine values, two repeated polynomial roots and only one endpoint value.

**Archive.** `2024-smt-algebra-7` reduces the absolute quartic to $r^4|\sin4\theta|/4$. Reflection must preserve the missing rays, so axes are multiples of $\pi/8$, giving **8** lines. For `2024-smt-algebra-9` each difference occurs 101 times modulo 101. Factor $T_n(x)-1$ over the cosine samples with repetitions. Its linear-to-constant coefficient ratio about $-1$ is $-n^2/2$ for odd $n$ by the Chebyshev recurrence. Negating gives the sum of $1/(1+\cos)$, hence **1030301/2** after multiplying by 101. Even order introduces a pole. Keep this as delayed transfer after A3.9.2.

**Harder transfer.** `2025-pumac-division-a-algebra-5` asks about the median fixed point after iterating $T_2$. Write $m=2^N$. For $N\ge2$, the two families of angles in $[0,\pi]$ are multiples of $2\pi/(m\pm1)$, sharing only zero. They give $m$ roots by degree. In increasing angle order the two central angles are $\pi/2-\pi/(2(m+1))$ and $\pi/2+\pi/(2(m-1))$ by counting the multiples on each side. The absolute median is therefore

$$\cos\left(\frac{\pi m}{2(m^2-1)}\right)\sin\left(\frac{\pi}{2(m^2-1)}\right).$$

For $m\ge4$ the cosine exceeds $1/2$ and the sine lies between $2t/\pi$ and $t$ at its argument $t$ (derive by chord and tangent). Thus the median magnitude lies strictly between $1/(2m^2)$ and $2/m^2$. The threshold $2^{-2025}$ first holds at **1013**. Check $N=1$ separately, with median $1/4$. This adds a real need for both counting and a rigorous estimate. Reserve for A3.10.

## A3.9

**Test.** Sum $1/(1-\zeta)^2$ over nonidentity fifth roots. In $((1+h)^5-1)/h$ the first coefficients are $5,10,10$. The sum of squares is $(10/5)^2-2(10/5)=0$. Compare the sum of absolute squares, which is 2 by $1/|1-z|^2=1/(1-z)-1/(1-z)^2$ on the unit circle away from one. The zero is a cancellation, not a distance.

**Archive.** `2024-aime-ii-13` samples $z^2-2z+2$. Reverse the product using $1\pm i$ to obtain $|(1+i)^{13}-1|^2=8321$, hence **321**. Contrast a coefficient sum where ordinary filtering wins. Students should explain why an average cannot replace this product.

## A3.10

**Test.** For degree at most seven, values on the fourth roots determine $a_j+a_{j+4}$ for $0\le j<4$. The first power-weighted total $\sum k a_k$ is undetermined since adding $x^4-1$ changes it by four. Sampling also at twice each vertex supplies $2^j(a_j+16a_{j+4})$ and determines all eight coefficients. Replacing twice by minus one times each vertex supplies no extra information. Require the student to invent the counterexample.

**Archive.** `2024-aime-ii-11` reduces under the sum constraint to $(a-100)(b-100)(c-100)=0$. Three branches of 201 triples share one common triple, giving **601**. A2 plus careful overlap suffices. Retain the method switch, and use changed measurements above to assess the new mathematics.
