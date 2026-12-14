<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 23

# Production batch 23: Number Theory II, digits and synthesis (N2.10–N2.11)

The last batch of Number Theory II, after Batch 22 (N2.7–N2.9). Batch 22 ended with continued fractions, which are a kind of expansion; this batch returns to the most familiar expansion, the decimal, and explains it with the orders of N2.2 (N2.10), then closes the volume with mixed problems that need several chapters at once (N2.11). The batch was started on the owner's word of 2026-12-13 ("You can start on chapters 10 and 11 for N2"), after N2.9 was merged. Codex has stopped; every wrong answer key found here is fixed by Claude with a grading note, by the owner's rule of 2026-12-12.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **N2.10** Periodic Decimals, Bases and Residue Structure | Why does a decimal repeat with exactly the length it does, and what can digits in any base tell us about the number? | The period is $\operatorname{ord}_q(10)$; blocks as $\frac B{10^d-1}$; the lcm of periods; the preperiod from $2$ and $5$; digit tests from $b^i\bmod m$ and when digit sums and alternating sums work; the carry identity in every base; rotation as multiplication modulo $b^d-1$ and cyclic numbers; all of it in base $b$. | The whole volume at once (N2.11). |
| **N2.11** Number-Theoretic Synthesis | Which tool does a problem call for, and how do we know the answer is complete? | No new theorems. Counting under several residue conditions; constructing integers with prescribed properties and proving minimality; valuations against congruences; mixed AIME-style problems with two solutions compared; an investigation that asks each solution to say why its list is complete. | Number Theory III. |

## 2. Dividing overlapping material

- **Repeating decimals.** N1.5 owns converting a given repeating decimal to a fraction. N2.10 owns the length of the period and anything that needs an order or a rotation.
- **Bases.** N1.6.3 owns conversion and arithmetic in a base. N2.10.2 owns divisibility tests in a base, N2.10.3 place-value equations whose digit conditions need congruences or carries, and N2.10.5 periods in a base.
- **Carries.** N2.5.3 owns Legendre's formula and Kummer's theorem for prime bases; N2.10.3 owns the general identity and problems about sums of digits under addition.
- **Mixed problems.** A problem whose main step belongs to one earlier chapter goes to that chapter's Review. N2.11 takes problems that need at least two chapters, or that ask which method to choose.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Repeating decimals, bases | N1.5, N1.6.3 | N2.10 |
| Orders, primitive roots | N2.2.3, N2.3 | N2.10.1, N2.10.4, N2.10.5 |
| Carry count, valuations, lifting the exponent | N2.5 | N2.10.3, N2.11.3 |
| CRT, totient, arithmetic functions | N2.1, N2.4 | N2.11.1, N2.11.2 |
| Quadratic residues, Diophantine methods | N2.6–N2.9 | N2.11.4, N2.11.5 |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| N2.10 | 5 | None | 20–24 | 10 | 6 |
| N2.11 | 5 | None | 18–22 | 10 | 6–8 |

Problems with a visual element get a figure (the owner's rule of 2026-12-12): in N2.10 the tail and cycle of remainders, a carry row and the cycle of $142857$; in N2.11 any problem set in a grid, on a lattice or in a geometric figure.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| N2.10 | S4 | Written and verified 2026-12-13 ([packet](../packets/N2.10.md)): 15 Examples, 7 Checkpoints, 22 Practice, 10 Review, 6 Challenge, 3 figures, 47 values verified. No answer key was wrong. |
| N2.11 | S4 | Written and verified 2026-12-14 ([packet](../packets/N2.11.md)): 15 Examples, 6 Checkpoints, 20 Practice, 10 Review, 6 Challenge, 1 figure, 50 values verified. No answer key was wrong. One problem was left out because its stored statement does not match its key (2026 HMMT February Algebra and Number Theory 5; see the packet). |
