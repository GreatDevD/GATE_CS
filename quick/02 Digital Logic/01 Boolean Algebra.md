---
title: Boolean Algebra
---

Everything to recall for Boolean Algebra in 3–5 minutes.

## Gates

| Gate | Output is 1 when | Control 0 | Control 1 | Associative |
|---|---|:-:|:-:|:-:|
| AND | all inputs 1 | $0$ | $A$ | Yes |
| OR | any input 1 | $A$ | $1$ | Yes |
| NAND | any input 0 | $1$ | $\bar{A}$ | **No** |
| NOR | all inputs 0 | $\bar{A}$ | $0$ | **No** |
| XOR | odd number of 1s | $A$ | $\bar{A}$ | Yes |
| XNOR | two inputs equal | $\bar{A}$ | $A$ | Yes |

- **Commutative** (order): all six gates. Example: $A\oplus B=B\oplus A$.
- **Associative** (grouping): AND, OR, XOR, XNOR. Example: $(A\oplus B)\oplus C=A\oplus(B\oplus C)$.
- **NAND and NOR are commutative but not associative.** Check: NAND with 0, 1, 1; NOR with 0, 0, 1.
- Unused input: AND/NAND → tie to 1; OR/NOR → tie to 0; or join it to a used input.
- Positive logic: high = 1. Negative logic: high = 0. Changing the logic gives the **dual** function.
- Implication: $A+\bar{B}$. Inhibition: $A\bar{B}$.

## XOR and XNOR

- $A\oplus A=0$, $A\oplus\bar{A}=1$, $A\oplus 0=A$, $A\oplus 1=\bar{A}$
- $A\oplus B=C\Rightarrow A\oplus C=B$ and $B\oplus C=A$
- $\bar{A}\oplus B=A\oplus\bar{B}=A\odot B$ and $\bar{A}\oplus\bar{B}=A\oplus B$
- Odd inputs: $A\odot B\odot C=A\oplus B\oplus C$. Even inputs: XNOR $=\overline{\text{XOR}}$.
- Cascade: check 1, 2, 3 gates, then use odd or even.

## Delay

- $n$ inverters in a chain: delay $n\,t_{pd}$; even → buffer, odd → inverter.
- Ring oscillator ($n$ odd): $T=2n\,t_{pd}$, $f=\dfrac{1}{2n\,t_{pd}}$. Even number of inversions → stable, no clock.
- Glitch width = difference of the two path delays. The last gate only shifts it.

## Laws

| Name | Formula |
|---|---|
| Distributive | $A+BC=(A+B)(A+C)$ |
| Absorption | $A+AB=A$, $A(A+B)=A$ |
| Redundant literal | $A+\bar{A}B=A+B$, $A(\bar{A}+B)=AB$ |
| De Morgan | $\overline{AB}=\bar{A}+\bar{B}$, $\overline{A+B}=\bar{A}\bar{B}$ |
| Consensus | $AB+\bar{A}C+BC=AB+\bar{A}C$ |
| Consensus (POS) | $(A+B)(\bar{A}+C)(B+C)=(A+B)(\bar{A}+C)$ |
| Transposition | $AB+\bar{A}C=(A+C)(\bar{A}+B)$ |

## Canonical forms

- Minterm: complement the 0s; 1 for one row. Maxterm: complement the 1s; 0 for one row. $M_i=\overline{m_i}$
- $\Sigma m$ = rows with output 1. $\Pi M$ = rows with output 0. Convert with the missing numbers.
- Canonical form is unique and has all variables in each term. Standard form is neither.
- Product of $k$ literals in $n$ variables covers $2^{n-k}$ minterms.
- On minterm lists: AND = intersection, OR = union, XOR = in exactly one, NOT = the rest.

## Counting ($n$ variables)

| What | How many |
|---|:-:|
| All functions | $2^{2^n}$ |
| $m$-valued functions, $k$-valued variables | $m^{\,k^n}$ |
| Neutral functions | $\binom{2^n}{2^{n-1}}$ |
| Self-dual functions | $2^{2^{n-1}}$ |

## Minimum 2-input gates

| | NOT | AND | OR | NAND | NOR | XOR | XNOR |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| NAND only | 1 | 2 | 3 | 1 | 4 | **4** | **5** |
| NOR only | 1 | 3 | 2 | 4 | 1 | **5** | **4** |

- SOP: AND-OR = NAND-NAND. POS: OR-AND = NOR-NOR.
- NAND = bubbled-input OR. NOR = bubbled-input AND. Two bubbles on a wire cancel.

## Functional completeness

- Complete without constants: for each of the five properties, some gate in the set must **not** have it: preserves 0, preserves 1, self-dual, monotone, linear.
- Quick check for one gate: $f(0,\dots,0)=1$ and $f(1,\dots,1)=0$ are both necessary, then check it is not self-dual.
- $\bar{P}+Q$ is complete only with the constant 0. AND, OR, XOR, XNOR alone are not complete.

## Switches

Series = AND, parallel = OR. The same switches **across** the lamp (with a series resistor) = NAND, NOR. Two 2-way switches = XOR (crossed) or XNOR (straight).

## Don't confuse

> [!WARNING]
> - **Dual** (swap operators and 0/1) vs **complement** (also complement the literals)
> - **Neutral** (half the rows are 1) vs **self-dual** (exactly one of each pair $i$, $2^n-1-i$). Self-dual ⟹ neutral, not the reverse.
> - **3-input NAND** $\overline{ABC}$ vs **two NANDs in a chain** $AB+\bar{C}$
> - **Ring period** $2nt_{pd}$ vs **chain delay** $nt_{pd}$
> - $A+B=A+C$ does **not** give $B=C$; $A\oplus B=A\oplus C$ does.
