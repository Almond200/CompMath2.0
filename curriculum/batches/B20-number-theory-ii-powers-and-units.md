<!-- nav --> [Curriculum](../README.md) · [Tracker](../TRACKER.md) · Batch 20

# Production batch 20: Number Theory II, powers and units (N2.2–N2.4)

The second batch of Number Theory II, after N2.1 (Batch 2). N2.1 built division modulo $m$ and the Chinese remainder theorem; every question it answered was about a single residue or a system of them. This batch turns to powers: why they repeat modulo $m$, how long the repeat is, what the units of $\mathbb Z/m$ look like as a whole, and how many of them there are. The batch number leaves room for the Combinatorics II batches being planned at the same time; the owner may renumber it.

## 1. Narrative

| Chapter | Its question | What it adds | How it ends |
|---|---|---|---|
| **N2.2** Modular Powers, Orders and Periodicity | Why do powers modulo $m$ repeat, and how long is the repeat? | Repeated squaring; Fermat's little theorem by permuting residues; the order and the divisibility theorem; eventual periodicity of nonunit powers by CRT; the number of units as a common exponent (Euler, with $\varphi$ counted directly). | Towers of exponents and exact orders found from a period by testing divisors. |
| **N2.3** Wilson's Theorem, Residue Products and Primitive Roots | What do all the units modulo $p$ look like together? | Inverse pairing and Wilson's theorem with its converse; the order of a power and prime divisors of $a^n\pm1$; primitive roots (existence modulo a prime cited) and their test; discrete logarithms and the count of solutions of $x^k\equiv a$; the product of all units modulo $m$. | Choosing among Fermat, orders, Wilson and primitive roots for a given problem. |
| **N2.4** Euler's Totient Function and Arithmetic Functions | How many units are there, and what other counts behave the same way? | The formula for $\varphi$; multiplicative functions via CRT; Euler's theorem in full with orders; totient identities and inverse questions; $\varphi$ as a counting bridge. | Totient sums and inverse totient problems. |

## 2. Dividing overlapping material

- **Euler's theorem.** N2.2.5 proves that the number of units is a common exponent and counts units directly for the small moduli it needs ($10$, $100$, $p^k$ for small $p^k$). N2.4 owns the formula for $\varphi$, its multiplicativity and the full theorem with orders. Problems whose main step is computing $\varphi(n)$ or summing it go to N2.4.
- **Orders.** N2.2.3 owns the definition, the divisibility theorem and finding an order by testing divisors. N2.3.2 owns the order of a power, $\operatorname{ord}(a^k)=d/\gcd(d,k)$, and orders as a tool for prime divisors of $a^n\pm1$. N2.4.3 links orders to $\varphi$ for composite moduli.
- **Decimal periods.** N2.10 owns periodic decimals. N2.2 places none; N2.3.2 has one own Checkpoint ($1/41$) to connect orders to decimal periods.
- **Quadratic residues.** N2.6 owns Euler's criterion and Legendre symbols. N2.3.4 counts solutions of $x^k\equiv a$ by discrete logarithms (squares included as the case $k=2$) but places no problem whose point is deciding whether a number is a square modulo $p$.
- **Valuations.** N2.5 owns LTE and exact powers of $p$ in $a^n-1$. N2.2 uses the expansion $(1+pk)^n\equiv1+pkn\pmod{p^2}$ in single Challenge Problems only.
- **Lagrange's theorem on polynomial roots.** N2.6 owns it. N2.3 avoids it: the number of $k$-th roots of unity modulo $p$ is counted through a primitive root instead.

## 3. Prerequisites

| Needed | Where | Used in |
|---|---|---|
| Congruences, power cycles, units digits, linear congruences | N1.7 | N2.2–N2.4 |
| gcd, lcm, Bézout, Euclid's lemma | N1.3 | N2.2–N2.4 |
| Prime factorization | N1.2 | N2.2–N2.4 |
| Inverses, cancellation, linear congruences in general | N2.1.1–N2.1.2 | N2.2–N2.3 |
| CRT, counting solutions prime power by prime power | N2.1.3–N2.1.6 | N2.2.4, N2.3.5, N2.4.2 |
| Geometric series | A1.9 | N2.3.4 (power sums) |

## 4. Shape

| Chapter | Sections | Optional / extension | Practice | Review | Challenge |
|---|---|---|---|---|---|
| N2.2 | 5 | — | 18–20 | 12–14 | 6 |
| N2.3 | 5 | N2.3.3 primitive roots (intermediate extension) | 15–18 | 12–14 | 6 |
| N2.4 | 5 | — | 18–20 | 12–14 | 6 |

Volume II's level (§12): AMC 10/12 to AIME. The archive has about 170 unplaced problems on the topics `nt.mod.fermat.*` and `nt.mod.cycle.*`; about 40 go to N2.2 and 30 to N2.3, and the totient-sum problems among them are left for N2.4.

## 5. Status

| Chapter | Stage | Notes |
|---|---|---|
| N2.2 | S4 | Written and verified 2026-12-12 ([packet](../packets/N2.2.md)): 8 Examples, 8 Checkpoints, 19 Practice, 13 Review, 6 Challenge, 1 figure, 46 values verified. |
| N2.3 | S4 | Written and verified 2026-12-12 ([packet](../packets/N2.3.md)): 8 Examples, 7 Checkpoints, 15 Practice, 10 Review, 6 Challenge, 1 figure, 38 values verified. Review came in below the planned 12–14; more can be added from the excluded list if wanted. |
| N2.4 | S4 | Written and verified 2026-12-12 ([packet](../packets/N2.4.md)): 9 Examples, 7 Checkpoints, 20 Practice, 11 Review, 6 Challenge, 1 figure, 44 values verified. Review came in one below the planned 12–14. |
