---
title: Boolean Algebra
---

Boolean algebra is the maths of 0 and 1. This page covers logic gates and their timing, the Boolean laws, SOP and POS forms, algebraic simplification, and building circuits from NAND or NOR only. Minimization with K-maps is the next topic (02.02).

In this page $\bar{A}$ and $A'$ both mean NOT $A$, $AB$ means $A$ AND $B$, and $A+B$ means $A$ OR $B$.

## 1. From a problem to a circuit

A digital system works with two values only.

| Value | Also called |
|:-:|---|
| 1 | true, high, yes |
| 0 | false, low, no |

The set of values is $\{0,1\}$, and each value is the complement of the other: $\bar{0}=1$, $\bar{1}=0$.

To solve a real problem: **write the problem → truth table or Boolean expression → build it with gates → output**.

- A **truth table** lists the output for every input combination. With $n$ inputs it has $2^n$ rows.
- A **logic gate** is the basic building block. Any Boolean function can be built from gates.

**Positive and negative logic** decide what a voltage means:

| | High voltage | Low voltage |
|---|:-:|:-:|
| Positive logic | 1 | 0 |
| Negative logic | 0 | 1 |

The hardware does not change, only the meaning of the voltage does.

## 2. Logic gates

<svg viewBox="0 0 270 380" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><g transform="translate(0 0)"><path d="M18 35 L40 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="39" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M40 25 L58 35 L40 45 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><path d="M58 35 L74 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="81" y="39" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="56" y="71" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Buffer</text><path d="M148 35 L170 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="142" y="39" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M170 25 L188 35 L170 45 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="191.6" cy="35" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M195.2 35 L211.2 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="218.2" y="39" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="186" y="71" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">NOT</text></g><g transform="translate(-265 95)"><path d="M278 27 L300 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="31" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M278 43 L300 43" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="47" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M300 20 H318 A15 15 0 0 1 318 50 H300 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M333 35 L349 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="356" y="39" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="316" y="71" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">AND</text><path d="M408 27 L433 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="402" y="31" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M408 43 L433 43" fill="none" stroke="#111" stroke-width="1.6"/><text x="402" y="47" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M427 20 Q452 20 466 35 Q452 50 427 50 Q437 35 427 20 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M466 35 L482 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="489" y="39" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="446" y="71" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">OR</text></g><g transform="translate(0 95)"><path d="M18 122 L40 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="126" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M18 138 L40 138" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="142" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M40 115 H58 A15 15 0 0 1 58 145 H40 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="76.6" cy="130" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M80.2 130 L96.2 130" fill="none" stroke="#111" stroke-width="1.6"/><text x="103.2" y="134" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="56" y="166" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">NAND</text><path d="M148 122 L173 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="142" y="126" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M148 138 L173 138" fill="none" stroke="#111" stroke-width="1.6"/><text x="142" y="142" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M167 115 Q192 115 206 130 Q192 145 167 145 Q177 130 167 115 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="209.6" cy="130" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M213.2 130 L229.2 130" fill="none" stroke="#111" stroke-width="1.6"/><text x="236.2" y="134" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="186" y="166" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">NOR</text></g><g transform="translate(-265 190)"><path d="M278 122 L296 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="126" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M278 138 L296 138" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="142" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M297 115 Q322 115 336 130 Q322 145 297 145 Q307 130 297 115 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M291 115 Q301 130 291 145" fill="none" stroke="#111" stroke-width="1.6"/><path d="M336 130 L352 130" fill="none" stroke="#111" stroke-width="1.6"/><text x="359" y="134" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="316" y="166" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">XOR</text><path d="M408 122 L426 122" fill="none" stroke="#111" stroke-width="1.6"/><text x="402" y="126" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M408 138 L426 138" fill="none" stroke="#111" stroke-width="1.6"/><text x="402" y="142" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M427 115 Q452 115 466 130 Q452 145 427 145 Q437 130 427 115 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M421 115 Q431 130 421 145" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="469.6" cy="130" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M473.2 130 L489.2 130" fill="none" stroke="#111" stroke-width="1.6"/><text x="496.2" y="134" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="446" y="166" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">XNOR</text></g></svg>

A small circle (bubble) means "invert".

| $A$ | $B$ | AND | OR | NAND | NOR | XOR | XNOR |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

| Gate | Expression | Output is 1 when |
|---|---|---|
| Buffer | $Y=A$ | the input is 1 |
| NOT (inverter) | $Y=\bar{A}$ | the input is 0 |
| AND | $Y=AB$ | all inputs are 1 |
| OR | $Y=A+B$ | at least one input is 1 |
| NAND | $Y=\overline{AB}$ | at least one input is 0 |
| NOR | $Y=\overline{A+B}$ | all inputs are 0 |
| XOR | $Y=A\oplus B=A\bar{B}+\bar{A}B$ | the number of 1s is odd |
| XNOR | $Y=A\odot B=AB+\bar{A}\bar{B}$ | two inputs are equal |

### Commutative law and associative law

**Commutative law:** changing the **order** of the inputs does not change the output. **All six gates follow it.**

- AND: $A\cdot B=B\cdot A$
- OR: $A+B=B+A$
- NAND: $\overline{AB}=\overline{BA}$
- NOR: $\overline{A+B}=\overline{B+A}$
- XOR: $A\oplus B=B\oplus A$
- XNOR: $A\odot B=B\odot A$

**Associative law:** changing the **grouping** (brackets) does not change the output. **AND, OR, XOR and XNOR follow it. NAND and NOR do not.**

- AND: $(AB)C=A(BC)$
- OR: $(A+B)+C=A+(B+C)$
- XOR: $(A\oplus B)\oplus C=A\oplus(B\oplus C)$
- XNOR: $(A\odot B)\odot C=A\odot(B\odot C)$
- NAND: $\overline{\overline{AB}\cdot C}\neq\overline{A\cdot\overline{BC}}$
- NOR: $\overline{\overline{A+B}+C}\neq\overline{A+\overline{B+C}}$

One counterexample is enough to show that a law fails:

- **NAND**, $A=0,B=1,C=1$: left side $\overline{1\cdot 1}=0$, right side $\overline{0\cdot 0}=1$.
- **NOR**, $A=0,B=0,C=1$: left side $\overline{1+1}=0$, right side $\overline{0+0}=1$.

| Gate | Commutative | Associative |
|---|:-:|:-:|
| AND, OR, XOR, XNOR | Yes | Yes |
| NAND, NOR | Yes | **No** |

> [!WARNING]
> A 3-input NAND is $\overline{ABC}$. It is **not** two 2-input NANDs in a chain, which give $\overline{\overline{AB}\cdot C}=AB+\bar{C}$.

### Fan-in

**Fan-in** is the maximum number of inputs one gate can take. Because AND and OR are associative, $ABC$ can be one gate of fan-in 3, or two gates of fan-in 2: $(AB)C$. The same holds for $A+B+C$. The 3-input AND is 1 only for 111, and the 3-input OR is 0 only for 000.

### Enable and disable

Use one input as a control. The gate is **enabled** if the other input $A$ can affect the output, and **disabled** if the output is stuck.

| Gate | Control = 0 | Control = 1 |
|---|---|---|
| AND | $0$ (disabled) | $A$ (enabled, buffer) |
| OR | $A$ (enabled, buffer) | $1$ (disabled) |
| NAND | $1$ (disabled) | $\bar{A}$ (enabled, inverter) |
| NOR | $\bar{A}$ (enabled, inverter) | $0$ (disabled) |
| XOR | $A$ (buffer) | $\bar{A}$ (inverter) |
| XNOR | $\bar{A}$ (inverter) | $A$ (buffer) |

XOR and XNOR are never disabled. That is why XOR is used as a **controlled inverter**.

### Floating (unused) input

An input connected to nothing is **floating**: its value is unknown, so the output cannot be trusted. Never leave it open:

- AND, NAND: connect it to 1, or join it to a used input.
- OR, NOR: connect it to 0, or join it to a used input.

For a NOR gate both choices give an inverter: $\overline{A+0}=\bar{A}$ and $\overline{A+A}=\bar{A}$. Also remember $\overline{A+1}=0$ and $\overline{A+\bar{A}}=0$.

## 3. XOR and XNOR in detail

XOR is the **inequality detector** and XNOR is the **equality detector**.

<svg viewBox="0 0 345 130" width="345" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="12" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M20 25 L150 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 105 L150 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="45" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="70" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M45 25 L45 89 L80 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 79 L98 89 L80 99 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="101.6" cy="89" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M105.2 89 L150 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 105 L70 41 L80 41" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 31 L98 41 L80 51 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="101.6" cy="41" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M105.2 41 L150 41" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 18 H168 A15 15 0 0 1 168 48 H150 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M183 33 L215 33 L215 57 L235 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="200" y="24" font-size="12" text-anchor="middle" fill="#111">AB'</text><path d="M150 82 H168 A15 15 0 0 1 168 112 H150 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M183 97 L215 97 L215 73 L235 73" fill="none" stroke="#111" stroke-width="1.6"/><text x="202" y="113" font-size="12" text-anchor="middle" fill="#111">A'B</text><path d="M229 50 Q254 50 268 65 Q254 80 229 80 Q239 65 229 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M268 65 L290 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="306" y="69" font-size="12" text-anchor="middle" fill="#111">A⊕B</text></svg>

XNOR has the same structure with $AB$ and $\bar{A}\bar{B}$ as the two product terms.

| Property | XOR | XNOR |
|---|---|---|
| with 0 | $A\oplus 0=A$ | $A\odot 0=\bar{A}$ |
| with 1 | $A\oplus 1=\bar{A}$ | $A\odot 1=A$ |
| with itself | $A\oplus A=0$ | $A\odot A=1$ |
| with its complement | $A\oplus\bar{A}=1$ | $A\odot\bar{A}=0$ |

**Swap rule:** if $A\oplus B=C$, then $A\oplus C=B$ and $B\oplus C=A$.

**Three inputs.** $A\oplus B\oplus C$ is 1 for 001, 010, 100 and 111 (odd number of 1s). Working out $A\odot B\odot C$ step by step gives exactly the same column.

For an **odd** number of inputs, XNOR = XOR:

$$A\odot B\odot C = A\oplus B\oplus C$$

For an **even number of inputs**, XNOR is the complement:

$$A\odot B=\overline{A\oplus B}$$

**Cascades.** A chain of XOR gates that all share one input $X$: every pair of gates cancels.

- Start at 1: $1\oplus X=\bar{X}$, then $\bar{X}\oplus X=1$. After an **even** number of gates the output is 1, after an odd number it is $\bar{X}$.
- If the shared input is 1 and the start is $A$: each gate inverts. After 30 gates (even) the output is $A$.

> [!TIP]
> In any cascade, find the output after 1, 2 and 3 gates, see the pattern, and check whether the number of gates is odd or even.

## 4. Propagation delay

**Propagation delay** $t_{pd}$ is the time a gate takes to show the effect of an input change at its output. To draw an output with delay, draw the ideal output and shift it right by $t_{pd}$.

<svg viewBox="0 0 420 215" width="420" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M80 45 L330 45" fill="none" stroke="#111" stroke-width="1"/><path d="M80 45 L130 45 L130 25 L330 25" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="8" y="40" font-size="13" text-anchor="start" fill="#111">Input A</text><path d="M80 100 L330 100" fill="none" stroke="#111" stroke-width="1"/><path d="M80 100 L180 100 L180 80 L330 80" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="8" y="95" font-size="13" text-anchor="start" fill="#111">Buffer</text><path d="M80 155 L330 155" fill="none" stroke="#111" stroke-width="1"/><path d="M80 135 L180 135 L180 155 L330 155" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="8" y="150" font-size="13" text-anchor="start" fill="#111">NOT</text><path d="M130 15 L130 175" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4 3"/><path d="M180 70 L180 175" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4 3"/><text x="130" y="192" font-size="12" text-anchor="middle" fill="#111">t = 0</text><text x="182" y="192" font-size="12" text-anchor="middle" fill="#111">t_pd</text><text x="338" y="96" font-size="12" text-anchor="start" fill="#111">copy, late</text><text x="338" y="151" font-size="12" text-anchor="start" fill="#111">inverse, late</text></svg>

A **buffer** gives output = input. It makes the signal stronger so that it can travel further. It does not change the shape of the wave, it only adds delay.

**Inverters in cascade** (output of one feeds the next), each with delay $t_{pd}$:

| Inverters | Behaves like | Total delay |
|:-:|---|:-:|
| 2 | buffer | $2t_{pd}$ |
| 3 | inverter | $3t_{pd}$ |
| $n$ even | buffer | $n\,t_{pd}$ |
| $n$ odd | inverter | $n\,t_{pd}$ |

### Ring oscillator

Connect the output of an **odd** number of inverters back to the input. No stable value exists, so the output keeps switching and gives a square wave. A short trigger pulse at $A$ starts it: every change reaches the output after the loop delay, comes back to the input and causes the next change. One change must go round the loop twice to complete one period.

<svg viewBox="0 0 430 290" width="430" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M20 40 L60 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 30 L78 40 L60 50 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="81.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M85.2 40 L160 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="107.2" y="32" font-size="13" text-anchor="middle" fill="#111">B</text><text x="68" y="20" font-size="11" text-anchor="middle" fill="#111">t_pd</text><path d="M160 30 L178 40 L160 50 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="181.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M185.2 40 L260 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="207.2" y="32" font-size="13" text-anchor="middle" fill="#111">C</text><text x="168" y="20" font-size="11" text-anchor="middle" fill="#111">t_pd</text><path d="M260 30 L278 40 L260 50 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="281.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M285.2 40 L350 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="307.2" y="32" font-size="13" text-anchor="middle" fill="#111">Y</text><text x="268" y="20" font-size="11" text-anchor="middle" fill="#111">t_pd</text><text x="38" y="32" font-size="13" text-anchor="middle" fill="#111">A</text><circle cx="40" cy="40" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="330" cy="40" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M40 40 L40 72 L330 72 L330 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="185" y="67" font-size="12" text-anchor="middle" fill="#111">feedback: Y drives A</text><path d="M70 130 L415 130" fill="none" stroke="#111" stroke-width="1"/><path d="M70 130 L112 130 L112 110 L238 110 L238 130 L364 130 L364 110 L415 110" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="62" y="125" font-size="13" text-anchor="end" fill="#111">B</text><path d="M70 180 L415 180" fill="none" stroke="#111" stroke-width="1"/><path d="M70 160 L154 160 L154 180 L280 180 L280 160 L406 160 L406 180 L415 180" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="62" y="175" font-size="13" text-anchor="end" fill="#111">C</text><path d="M70 230 L415 230" fill="none" stroke="#111" stroke-width="1"/><path d="M70 230 L196 230 L196 210 L322 210 L322 230 L415 230" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="62" y="225" font-size="13" text-anchor="end" fill="#111">Y = A</text><path d="M70 232 L70 237" fill="none" stroke="#111" stroke-width="1"/><text x="70" y="250" font-size="11" text-anchor="middle" fill="#111">0</text><path d="M112 232 L112 237" fill="none" stroke="#111" stroke-width="1"/><text x="112" y="250" font-size="11" text-anchor="middle" fill="#111">1</text><path d="M154 232 L154 237" fill="none" stroke="#111" stroke-width="1"/><text x="154" y="250" font-size="11" text-anchor="middle" fill="#111">2</text><path d="M196 232 L196 237" fill="none" stroke="#111" stroke-width="1"/><text x="196" y="250" font-size="11" text-anchor="middle" fill="#111">3</text><path d="M238 232 L238 237" fill="none" stroke="#111" stroke-width="1"/><text x="238" y="250" font-size="11" text-anchor="middle" fill="#111">4</text><path d="M280 232 L280 237" fill="none" stroke="#111" stroke-width="1"/><text x="280" y="250" font-size="11" text-anchor="middle" fill="#111">5</text><path d="M322 232 L322 237" fill="none" stroke="#111" stroke-width="1"/><text x="322" y="250" font-size="11" text-anchor="middle" fill="#111">6</text><path d="M364 232 L364 237" fill="none" stroke="#111" stroke-width="1"/><text x="364" y="250" font-size="11" text-anchor="middle" fill="#111">7</text><path d="M406 232 L406 237" fill="none" stroke="#111" stroke-width="1"/><text x="406" y="250" font-size="11" text-anchor="middle" fill="#111">8</text><text x="240" y="268" font-size="12" text-anchor="middle" fill="#111">time in units of t_pd</text><path d="M112 276 L364 276" fill="none" stroke="#1a56db" stroke-width="1.6"/><text x="238" y="288" font-size="12" text-anchor="middle" fill="#1a56db">period of B = 6 t_pd</text></svg>

$$T=2\,n\,t_{pd}\qquad f=\frac{1}{2\,n\,t_{pd}}$$

$n$ = number of inverters (odd), $t_{pd}$ = delay of one inverter, $T$ = period, $f$ = frequency. For one inverter with feedback, $T=2t_{pd}$. If the delays differ, or the loop has buffers too, use $T=2\times(\text{total delay of the loop})$.

> [!WARNING]
> Count the **inversions**, not the gates. A loop of inverter → buffer → inverter has 2 inversions (even). It settles at a stable 0 or 1, so it is a latch, not an oscillator, and no clock period exists.

## 5. Boolean laws

| Law | OR form | AND form |
|---|---|---|
| Identity | $A+0=A$ | $A\cdot 1=A$ |
| Null (dominance) | $A+1=1$ | $A\cdot 0=0$ |
| Idempotent | $A+A=A$ | $A\cdot A=A$ |
| Complement | $A+\bar{A}=1$ | $A\cdot\bar{A}=0$ |
| Involution (inversion) | $\bar{\bar{A}}=A$ | |
| Commutative | $A+B=B+A$ | $AB=BA$ |
| Associative | $(A+B)+C=A+(B+C)$ | $(AB)C=A(BC)$ |
| Distributive | $A+BC=(A+B)(A+C)$ | $A(B+C)=AB+AC$ |

> [!IMPORTANT]
> OR also distributes over AND: $A+BC=(A+B)(A+C)$. This is false in ordinary algebra, and it is the most useful law for changing SOP into POS.

### Implication and inhibition gates

<svg viewBox="0 0 440 95" width="440" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="31" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M18 27 L40 27" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 17 L58 27 L40 37 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="61.6" cy="27" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M65.2 27 L95 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="62" y="47" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M70 43 L95 43" fill="none" stroke="#111" stroke-width="1.6"/><path d="M93 20 H111 A15 15 0 0 1 111 50 H93 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="129.6" cy="35" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M133.2 35 L145.2 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="149.2" y="39" font-size="12" text-anchor="start" fill="#111">A + B'</text><text x="100" y="82" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Implication</text><text x="235" y="31" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M243 27 L265 27" fill="none" stroke="#111" stroke-width="1.6"/><path d="M265 17 L283 27 L265 37 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="286.6" cy="27" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M290.2 27 L320 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="287" y="47" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M295 43 L320 43" fill="none" stroke="#111" stroke-width="1.6"/><path d="M315 20 Q340 20 354 35 Q340 50 315 50 Q325 35 315 20 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="357.6" cy="35" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M361.2 35 L373.2 35" fill="none" stroke="#111" stroke-width="1.6"/><text x="377.2" y="39" font-size="12" text-anchor="start" fill="#111">AB'</text><text x="325" y="82" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Inhibition</text></svg>

- **Implication:** $Y=\overline{\bar{A}B}=A+\bar{B}$. If $B=1$ then $Y=A$; if $B=0$ then $Y=1$. This is "$B$ implies $A$".
- **Inhibition:** $Y=\overline{\bar{A}+B}=A\bar{B}$. If $B=1$, $A$ is blocked and $Y=0$; if $B=0$ then $Y=A$.

They are complements of each other with $A$ and $B$ swapped. Neither is commutative.

### De Morgan's theorems

$$\overline{AB}=\bar{A}+\bar{B}\qquad\overline{A+B}=\bar{A}\cdot\bar{B}$$

| $A$ | $B$ | $\overline{AB}$ | $\bar{A}+\bar{B}$ | $\overline{A+B}$ | $\bar{A}\bar{B}$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |

<svg viewBox="0 0 245 160" width="245" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><g transform="translate(0 0)"><path d="M17 24 L37 24" fill="none" stroke="#111" stroke-width="1.6"/><text x="11" y="28" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M17 40 L37 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="11" y="44" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M35 17 H53 A15 15 0 0 1 53 47 H35 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="71.6" cy="32" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M75.2 32 L85.2 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="51" y="68" font-size="12" text-anchor="middle" fill="#111">(AB)'</text><text x="103" y="37" font-size="18" text-anchor="middle" fill="#111">≡</text><path d="M129 24 L148 24" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="151.4" cy="24" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="123" y="28" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M129 40 L148 40" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="151.4" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="123" y="44" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M155 17 Q180 17 194 32 Q180 47 155 47 Q165 32 155 17 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M194 32 L204 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="172" y="68" font-size="12" text-anchor="middle" fill="#111">A'+B'</text></g><g transform="translate(-250 80)"><path d="M272 24 L292 24" fill="none" stroke="#111" stroke-width="1.6"/><text x="266" y="28" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M272 40 L292 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="266" y="44" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M287 17 Q312 17 326 32 Q312 47 287 47 Q297 32 287 17 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="329.6" cy="32" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M333.2 32 L343.2 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="306" y="68" font-size="12" text-anchor="middle" fill="#111">(A+B)'</text><text x="358" y="37" font-size="18" text-anchor="middle" fill="#111">≡</text><path d="M384 24 L403 24" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="406.4" cy="24" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="378" y="28" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M384 40 L403 40" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="406.4" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="378" y="44" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M410 17 H428 A15 15 0 0 1 428 47 H410 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M443 32 L453 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="427" y="68" font-size="12" text-anchor="middle" fill="#111">A'B'</text></g></svg>

- NAND = OR with bubbled inputs.
- NOR = AND with bubbled inputs.

### Transposition theorem

$$AB+\bar{A}C=(A+C)(\bar{A}+B)$$

Proof: the right side is $A\bar{A}+AB+\bar{A}C+BC=AB+\bar{A}C+BC$, and $BC$ is redundant (next theorem).

### Consensus (redundancy) theorem

$$AB+\bar{A}C+BC=AB+\bar{A}C$$

$$\begin{gathered}(A+B)(\bar{A}+C)(B+C)
\\ =(A+B)(\bar{A}+C)\end{gathered}$$

<svg viewBox="0 0 310 170" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M28 22 L60 22" fill="none" stroke="#111" stroke-width="1.6"/><text x="17" y="26" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M28 38 L60 38" fill="none" stroke="#111" stroke-width="1.6"/><text x="17" y="42" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M60 15 H78 A15 15 0 0 1 78 45 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M28 77 L60 77" fill="none" stroke="#111" stroke-width="1.6"/><text x="17" y="81" font-size="12" text-anchor="middle" fill="#111">A'</text><path d="M28 93 L60 93" fill="none" stroke="#111" stroke-width="1.6"/><text x="17" y="97" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M60 70 H78 A15 15 0 0 1 78 100 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M28 132 L60 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="17" y="136" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M28 148 L60 148" fill="none" stroke="#111" stroke-width="1.6"/><text x="17" y="152" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M60 125 H78 A15 15 0 0 1 78 155 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M93 30 L150 30 L150 75 L172 75" fill="none" stroke="#111" stroke-width="1.6"/><path d="M93 85 L174 85" fill="none" stroke="#111" stroke-width="1.6"/><path d="M93 140 L150 140 L150 95 L172 95" fill="none" stroke="#b3261e" stroke-width="1.6" stroke-dasharray="5 3"/><path d="M167 70 Q192 70 206 85 Q192 100 167 100 Q177 85 167 70 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M206 85 L231 85" fill="none" stroke="#111" stroke-width="1.6"/><text x="240" y="89" font-size="13" text-anchor="middle" fill="#111">Y</text><text x="158" y="158" font-size="12" text-anchor="start" fill="#b3261e">BC is redundant: remove it</text></svg>

Proof: $BC=BC(A+\bar{A})=ABC+\bar{A}BC$. Now $AB$ absorbs $ABC$ and $\bar{A}C$ absorbs $\bar{A}BC$.

**How to spot it:** three variables, each used twice, and only one of them appears both as $A$ and $\bar{A}$. Keep the two terms that contain that variable and drop the third.

Example: in $PQ+\bar{Q}R+PR$, the variable in both forms is $Q$. Keep $PQ+\bar{Q}R$ and drop $PR$.

> [!NOTE]
> The "three variables, each twice" rule is only a pattern for the basic case. In general, the consensus of $AX$ and $\bar{A}Z$ is $XZ$, where $X$ and $Z$ can be products, and any term that contains $XZ$ is also redundant. So $AB+\bar{A}C+BCD=AB+\bar{A}C$.

### Redundant literal rule

$$A+\bar{A}B=A+B$$

$$A(\bar{A}+B)=AB$$

Proof: $A+\bar{A}B=(A+\bar{A})(A+B)=A+B$.

### Duality

To get the **dual** of an expression, swap AND with OR and 0 with 1. **Do not complement the variables.** If an equation is true, its dual is also true.

| Equation | Dual |
|---|---|
| $x+0=x$ | $x\cdot 1=x$ |
| $x+1=1$ | $x\cdot 0=0$ |
| $x+x=x$ | $x\cdot x=x$ |
| $x+\bar{x}=1$ | $x\cdot\bar{x}=0$ |
| $x(y+z)=xy+xz$ | $x+yz=(x+y)(x+z)$ |

### Complement of a function

Do the same swaps as the dual, **and** complement every literal.

Example: $F=A(B+C)$ gives $\bar{F}=\bar{A}+\bar{B}\bar{C}=(\bar{A}+\bar{B})(\bar{A}+\bar{C})$.

Example: $F=P\bar{Q}+\bar{P}Q$ gives $\bar{F}=(\bar{P}+Q)(P+\bar{Q})=PQ+\bar{P}\bar{Q}$. The complement of XOR is XNOR.

> [!WARNING]
> Keep the brackets when you swap operators. The dual of $A+BC$ is $A(B+C)$, not $AB+C$.

## 6. Boolean functions

A **Boolean function** is an expression made of binary variables, the constants 0 and 1, and the operators. For each input combination its value is 0 or 1. Example: $f=a+bc$ is 1 for $abc$ = 011, 100, 101, 110, 111.

- Many expressions can describe one function, but its **canonical SOP and canonical POS are unique**.
- Two functions are **equivalent** if they agree for every input combination, that is, if they have the same canonical form.

### Counting functions

| Count | Formula |
|---|:-:|
| Input combinations of $n$ variables | $2^n$ |
| Boolean functions of $n$ variables | $2^{2^n}$ |
| $m$-valued functions of $n$ variables with $k$ values each | $m^{\,k^n}$ |
| Neutral functions of $n$ variables | $\binom{2^n}{2^{n-1}}$ |

A **neutral function** has as many minterms as maxterms: it is 1 for half of the inputs. For $n=2$ there are $\binom{4}{2}=6$. $f=A$ and $f=\bar{A}$ are two of them.

### Venn diagram view

Each region of a 3-circle Venn diagram is one minterm of $A,B,C$.

<svg viewBox="0 0 300 250" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="8" y="8" width="284" height="234" fill="#fff" stroke="#111" stroke-width="1.6"/><circle cx="118" cy="95" r="58" fill="#cfe0fa" fill-opacity="0.6" stroke="#111" stroke-width="1.6"/><circle cx="182" cy="95" r="58" fill="#cfeedd" fill-opacity="0.6" stroke="#111" stroke-width="1.6"/><circle cx="150" cy="150" r="58" fill="#ffe3b3" fill-opacity="0.6" stroke="#111" stroke-width="1.6"/><text x="66" y="45" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">A</text><text x="234" y="45" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">B</text><text x="150" y="228" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">C</text><text x="262" y="230" font-size="13" text-anchor="middle" fill="#111">m0</text><text x="90" y="88" font-size="13" text-anchor="middle" fill="#111">m4</text><text x="210" y="88" font-size="13" text-anchor="middle" fill="#111">m2</text><text x="150" y="189" font-size="13" text-anchor="middle" fill="#111">m1</text><text x="150" y="78" font-size="13" text-anchor="middle" fill="#111">m6</text><text x="112" y="137" font-size="13" text-anchor="middle" fill="#111">m5</text><text x="188" y="137" font-size="13" text-anchor="middle" fill="#111">m3</text><text x="150" y="119" font-size="13" text-anchor="middle" fill="#111">m7</text></svg>

To read a shaded diagram, list the shaded minterms and simplify. If the whole of $A$ is shaded and also the overlap of $B$ and $C$, the function is $A+BC$.

## 7. Canonical and standard forms

### Minterms and maxterms

Each has **every variable exactly once**, plain or complemented.

| $A$ | $B$ | $C$ | Minterm | Maxterm |
|:-:|:-:|:-:|---|---|
| 0 | 0 | 0 | $m_0=\bar{A}\bar{B}\bar{C}$ | $M_0=A+B+C$ |
| 0 | 0 | 1 | $m_1=\bar{A}\bar{B}C$ | $M_1=A+B+\bar{C}$ |
| 0 | 1 | 0 | $m_2=\bar{A}B\bar{C}$ | $M_2=A+\bar{B}+C$ |
| 0 | 1 | 1 | $m_3=\bar{A}BC$ | $M_3=A+\bar{B}+\bar{C}$ |
| 1 | 0 | 0 | $m_4=A\bar{B}\bar{C}$ | $M_4=\bar{A}+B+C$ |
| 1 | 0 | 1 | $m_5=A\bar{B}C$ | $M_5=\bar{A}+B+\bar{C}$ |
| 1 | 1 | 0 | $m_6=AB\bar{C}$ | $M_6=\bar{A}+\bar{B}+C$ |
| 1 | 1 | 1 | $m_7=ABC$ | $M_7=\bar{A}+\bar{B}+\bar{C}$ |

- **Minterm** (product): complement the variables that are **0**. It is 1 for one row only.
- **Maxterm** (sum): complement the variables that are **1**. It is 0 for one row only.
- $M_i=\overline{m_i}$.

### Canonical SOP and POS

- **Canonical SOP** = OR of the minterms where the output is **1**, written $\Sigma m$.
- **Canonical POS** = AND of the maxterms where the output is **0**, written $\Pi M$.

The two lists together contain every row number exactly once. So to convert, write the **missing** numbers:

$$F=\Sigma m(3,5,6,7)=\Pi M(0,1,2,4)$$

$$\begin{aligned}F&=\bar{A}BC+A\bar{B}C+AB\bar{C}+ABC\\&=(A+B+C)(A+B+\bar{C})\\&\quad\;(A+\bar{B}+C)(\bar{A}+B+C)\end{aligned}$$

The complement keeps the letter and takes the missing numbers: $\bar{F}=\Sigma m(0,1,2,4)$.

**Expression to canonical SOP:** multiply each product by $(X+\bar{X})$ for every missing variable $X$, expand, and remove repeats. For canonical POS, add $X\bar{X}$ to each sum and use $A+X\bar{X}=(A+X)(A+\bar{X})$.

### Standard form

| | Canonical | Standard |
|---|---|---|
| Each term has all variables | Yes, always | Not needed |
| Unique | Yes | No |
| Size | Not simplified | Usually simplified |

A standard SOP or POS needs fewer gate inputs, and often fewer gates.

$$\Sigma m(3,5,6,7)=AB+BC+CA$$

To get there, use $ABC$ three times (allowed because $X+X=X$) and pair it with each other minterm. In the same way:

$$\begin{gathered}(X+Y+Z)(X+Y+\bar{Z})\\(X+\bar{Y}+Z)(\bar{X}+Y+Z)\\=(X+Y)(X+Z)(Y+Z)\end{gathered}$$

> [!NOTE]
> Some books use "standard SOP" to mean canonical SOP. Read how the question defines it. If it says "sum of minterms", it is canonical.

### Gates on minterm lists

For functions of the same variables:

- AND → intersection of the minterm lists
- OR → union
- XOR → minterms that are in exactly one list
- NOT → the missing minterms

## 8. Algebraic simplification

Work in this order:

1. Remove brackets and complements with De Morgan.
2. Absorb: $A+AB=A$ and $A+\bar{A}B=A+B$.
3. Take common factors so that $(X+\bar{X})=1$ appears.
4. Drop consensus terms.
5. If stuck, repeat a term ($X=X+X$) or multiply by $(X+\bar{X})$.

Example: $(X+Y)(X+Z)=X+XZ+XY+YZ=X(1+Z+Y)+YZ=X+YZ$. The distributive law gives this in one step.

> [!NOTE]
> The algebraic method has no fixed procedure and does not tell you when the answer is minimal. For that, use a K-map or the tabular method (02.02).

## 9. NAND and NOR implementation

NAND and NOR are **universal gates**: each can build any Boolean function without any other gate. They are also cheap and easy to make, so real chips use them. An AND gate is usually built as NAND + inverter and an OR gate as NOR + inverter.

| Function | With NAND | With NOR |
|---|---|---|
| NOT | $\overline{A\cdot A}$ | $\overline{A+A}$ |
| AND | NAND, then NOT | invert both inputs, then NOR |
| OR | invert both inputs, then NAND | NOR, then NOT |

| NAND | (itself) | build AND (3 gates), then NOT: 4 gates |
| NOR | build OR (3 gates), then NOT: 4 gates | (itself) |
| XOR, XNOR | see the figures below | see the figures below |

**Minimum number of 2-input gates** (only true inputs available):

| Function | NAND | NOR |
|---|:-:|:-:|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| NAND | 1 | 4 |
| NOR | 4 | 1 |
| XOR | **4** | **5** |
| XNOR | **5** | **4** |

<svg viewBox="0 0 290 310" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><g transform="translate(0 0)"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 25 L118 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 105 L118 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="30" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="30" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M30 25 L30 57 L48 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 105 L30 73 L48 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M46 50 H64 A15 15 0 0 1 64 80 H46 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="82.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M86.2 65 L102 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="102" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M118 41 L102 41 L102 89 L118 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 18 H134 A15 15 0 0 1 134 48 H116 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="152.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M156.2 33 L170 33 L170 57 L186 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 82 H134 A15 15 0 0 1 134 112 H116 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="152.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M156.2 97 L170 97 L170 73 L186 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M184 50 H202 A15 15 0 0 1 202 80 H184 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="220.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M224.2 65 L232.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="235.2" y="69" font-size="12" text-anchor="start" fill="#111">A⊕B</text><text x="125" y="143" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">4 NAND = XOR</text></g><g transform="translate(-285 155)"><text x="293" y="29" font-size="13" text-anchor="middle" fill="#111">A</text><text x="293" y="109" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M301 25 L403 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M301 105 L403 105" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="315" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="315" cy="105" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M315 25 L315 57 L333 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M315 105 L315 73 L333 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M328 50 Q353 50 367 65 Q353 80 328 80 Q338 65 328 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="370.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M374.2 65 L387 65" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="387" cy="65" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M403 41 L387 41 L387 89 L403 89" fill="none" stroke="#111" stroke-width="1.6"/><path d="M398 18 Q423 18 437 33 Q423 48 398 48 Q408 33 398 18 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="440.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M444.2 33 L455 33 L455 57 L471 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M398 82 Q423 82 437 97 Q423 112 398 112 Q408 97 398 82 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="440.6" cy="97" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M444.2 97 L455 97 L455 73 L471 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M466 50 Q491 50 505 65 Q491 80 466 80 Q476 65 466 50 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="508.6" cy="65" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M512.2 65 L520.2 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="523.2" y="69" font-size="12" text-anchor="start" fill="#111">A⊙B</text><text x="410" y="143" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">4 NOR = XNOR</text></g></svg>

<svg viewBox="0 0 290 340" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><g transform="translate(0 0)"><text x="8" y="24" font-size="13" text-anchor="middle" fill="#111">A</text><text x="8" y="74" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M16 20 L52 20" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 70 L52 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 20 L52 13 L62 13" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 20 L52 27 L62 27" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 5 H78 A15 15 0 0 1 78 35 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="96.6" cy="20" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M52 70 L52 63 L62 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M52 70 L52 77 L62 77" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 55 H78 A15 15 0 0 1 78 85 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="96.6" cy="70" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="26" cy="20" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="38" cy="70" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M26 20 L26 128 L62 128" fill="none" stroke="#111" stroke-width="1.6"/><path d="M38 70 L38 112 L62 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 105 H78 A15 15 0 0 1 78 135 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="96.6" cy="120" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M100 20 L116 20 L116 37 L130 37" fill="none" stroke="#111" stroke-width="1.6"/><path d="M100 70 L116 70 L116 53 L130 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M128 30 H146 A15 15 0 0 1 146 60 H128 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="164.6" cy="45" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M168.2 45 L184 45 L184 75 L196 75" fill="none" stroke="#111" stroke-width="1.6"/><path d="M100 120 L184 120 L184 91 L196 91" fill="none" stroke="#111" stroke-width="1.6"/><path d="M194 68 H212 A15 15 0 0 1 212 98 H194 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="230.6" cy="83" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M234.2 83 L240.2 83" fill="none" stroke="#111" stroke-width="1.6"/><text x="242.2" y="87" font-size="12" text-anchor="start" fill="#111">A⊙B</text><text x="130" y="160" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">5 NAND = XNOR</text></g><g transform="translate(-285 170)"><text x="293" y="24" font-size="13" text-anchor="middle" fill="#111">A</text><text x="293" y="74" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M301 20 L337 20" fill="none" stroke="#111" stroke-width="1.6"/><path d="M301 70 L337 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M337 20 L337 13 L347 13" fill="none" stroke="#111" stroke-width="1.6"/><path d="M337 20 L337 27 L347 27" fill="none" stroke="#111" stroke-width="1.6"/><path d="M342 5 Q367 5 381 20 Q367 35 342 35 Q352 20 342 5 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="384.6" cy="20" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M337 70 L337 63 L347 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M337 70 L337 77 L347 77" fill="none" stroke="#111" stroke-width="1.6"/><path d="M342 55 Q367 55 381 70 Q367 85 342 85 Q352 70 342 55 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="384.6" cy="70" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="311" cy="20" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="323" cy="70" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M311 20 L311 128 L347 128" fill="none" stroke="#111" stroke-width="1.6"/><path d="M323 70 L323 112 L347 112" fill="none" stroke="#111" stroke-width="1.6"/><path d="M342 105 Q367 105 381 120 Q367 135 342 135 Q352 120 342 105 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="384.6" cy="120" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M388 20 L401 20 L401 37 L415 37" fill="none" stroke="#111" stroke-width="1.6"/><path d="M388 70 L401 70 L401 53 L415 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M410 30 Q435 30 449 45 Q435 60 410 60 Q420 45 410 30 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="452.6" cy="45" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M456.2 45 L469 45 L469 75 L481 75" fill="none" stroke="#111" stroke-width="1.6"/><path d="M388 120 L469 120 L469 91 L481 91" fill="none" stroke="#111" stroke-width="1.6"/><path d="M476 68 Q501 68 515 83 Q501 98 476 98 Q486 83 476 68 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="518.6" cy="83" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M522.2 83 L528.2 83" fill="none" stroke="#111" stroke-width="1.6"/><text x="530.2" y="87" font-size="12" text-anchor="start" fill="#111">A⊕B</text><text x="415" y="160" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">5 NOR = XOR</text></g></svg>

> [!TIP]
> The same circuit with every NAND replaced by NOR gives the dual function. That is why the two columns are mirror images: AND ↔ OR, NAND ↔ NOR, XOR ↔ XNOR.

### Two-level circuits: move the bubbles

Two bubbles on the same wire cancel.

<svg viewBox="0 0 200 405" width="200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><g transform="translate(0 0)"><path d="M16 20 L34 20" fill="none" stroke="#111" stroke-width="1.6"/><text x="9" y="24" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M16 36 L34 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="9" y="40" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M34 13 H52 A15 15 0 0 1 52 43 H34 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M67 28 L88 28 L88 52 L106 52" fill="none" stroke="#111" stroke-width="1.6"/><path d="M16 84 L34 84" fill="none" stroke="#111" stroke-width="1.6"/><text x="9" y="88" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M16 100 L34 100" fill="none" stroke="#111" stroke-width="1.6"/><text x="9" y="104" font-size="12" text-anchor="middle" fill="#111">D</text><path d="M34 77 H52 A15 15 0 0 1 52 107 H34 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M67 92 L88 92 L88 68 L106 68" fill="none" stroke="#111" stroke-width="1.6"/><path d="M101 45 Q126 45 140 60 Q126 75 101 75 Q111 60 101 45 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M140 60 L148 60" fill="none" stroke="#111" stroke-width="1.6"/><text x="153" y="64" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="178" y="66" font-size="18" text-anchor="middle" fill="#111">≡</text><text x="75" y="125" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">AND-OR</text></g><g transform="translate(-192 135)"><path d="M211 20 L229 20" fill="none" stroke="#111" stroke-width="1.6"/><text x="204" y="24" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M211 36 L229 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="204" y="40" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M229 13 H247 A15 15 0 0 1 247 43 H229 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="265.6" cy="28" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M269.2 28 L283 28 L283 52 L291 52" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="295" cy="52" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M211 84 L229 84" fill="none" stroke="#111" stroke-width="1.6"/><text x="204" y="88" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M211 100 L229 100" fill="none" stroke="#111" stroke-width="1.6"/><text x="204" y="104" font-size="12" text-anchor="middle" fill="#111">D</text><path d="M229 77 H247 A15 15 0 0 1 247 107 H229 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="265.6" cy="92" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M269.2 92 L283 92 L283 68 L291 68" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="295" cy="68" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M298 45 Q323 45 337 60 Q323 75 298 75 Q308 60 298 45 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M337 60 L345 60" fill="none" stroke="#111" stroke-width="1.6"/><text x="350" y="64" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="373" y="66" font-size="18" text-anchor="middle" fill="#111">≡</text><text x="270" y="125" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">move bubbles</text></g><g transform="translate(-387 270)"><path d="M406 20 L424 20" fill="none" stroke="#111" stroke-width="1.6"/><text x="399" y="24" font-size="12" text-anchor="middle" fill="#111">A</text><path d="M406 36 L424 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="399" y="40" font-size="12" text-anchor="middle" fill="#111">B</text><path d="M424 13 H442 A15 15 0 0 1 442 43 H424 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="460.6" cy="28" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M464.2 28 L478 28 L478 52 L496 52" fill="none" stroke="#111" stroke-width="1.6"/><path d="M406 84 L424 84" fill="none" stroke="#111" stroke-width="1.6"/><text x="399" y="88" font-size="12" text-anchor="middle" fill="#111">C</text><path d="M406 100 L424 100" fill="none" stroke="#111" stroke-width="1.6"/><text x="399" y="104" font-size="12" text-anchor="middle" fill="#111">D</text><path d="M424 77 H442 A15 15 0 0 1 442 107 H424 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="460.6" cy="92" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M464.2 92 L478 92 L478 68 L496 68" fill="none" stroke="#111" stroke-width="1.6"/><path d="M494 45 H512 A15 15 0 0 1 512 75 H494 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="530.6" cy="60" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M534.2 60 L542.2 60" fill="none" stroke="#111" stroke-width="1.6"/><text x="547.2" y="64" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="465" y="125" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">NAND-NAND</text></g></svg>

- SOP: **AND-OR = NAND-NAND**. $AB+CD=\overline{\overline{AB}\cdot\overline{CD}}$
- POS: **OR-AND = NOR-NOR**. $(A+B)(C+D)=\overline{\overline{A+B}+\overline{C+D}}$

> [!WARNING]
> A single literal in an SOP, such as $A$ in $A+BC$, goes straight into the second-level gate. In NAND-NAND form it must enter as $\bar{A}$.

## 10. Switch circuits

Closed switch = 1, open switch = 0, lamp on = 1.

<svg viewBox="0 0 275 880" width="275" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><g transform="translate(0 0)"><path d="M20 63 L20 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 71 L20 110 L210 110 L210 77" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 57 L210 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 63 L30 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M15 71 L25 71" fill="none" stroke="#111" stroke-width="3"/><circle cx="210" cy="67" r="10" fill="#fff4c2" stroke="#111" stroke-width="1.6"/><path d="M203.0 60.0 L217.0 74.0" fill="none" stroke="#111" stroke-width="1.6"/><path d="M203.0 74.0 L217.0 60.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="230" y="71" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="115" y="132" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">AND: series</text><path d="M20 25 L70 25" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="70" cy="25" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="96" cy="25" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M70 25 L93 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="83" y="41" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M96 25 L134 25" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="134" cy="25" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="160" cy="25" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M134 25 L157 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="147" y="41" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M160 25 L210 25" fill="none" stroke="#111" stroke-width="1.6"/></g><g transform="translate(-290 140)"><path d="M310 63 L310 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M310 71 L310 110 L500 110 L500 77" fill="none" stroke="#111" stroke-width="1.6"/><path d="M500 57 L500 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 63 L320 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M305 71 L315 71" fill="none" stroke="#111" stroke-width="3"/><circle cx="500" cy="67" r="10" fill="#fff4c2" stroke="#111" stroke-width="1.6"/><path d="M493.0 60.0 L507.0 74.0" fill="none" stroke="#111" stroke-width="1.6"/><path d="M493.0 74.0 L507.0 60.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="520" y="71" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="405" y="132" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">OR: parallel</text><path d="M310 25 L380 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M430 25 L500 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M380 17 L380 53 L392 53" fill="none" stroke="#111" stroke-width="1.6"/><path d="M380 17 L392 17" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="392" cy="17" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="418" cy="17" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M392 17 L415 6" fill="none" stroke="#111" stroke-width="1.6"/><text x="405" y="32" font-size="13" text-anchor="middle" fill="#111">A</text><circle cx="392" cy="53" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="418" cy="53" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M392 53 L415 42" fill="none" stroke="#111" stroke-width="1.6"/><text x="405" y="69" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M418 17 L430 17 L430 53 L418 53" fill="none" stroke="#111" stroke-width="1.6"/></g><g transform="translate(0 140)"><path d="M20 213 L20 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 221 L20 260 L210 260 L210 227" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 207 L210 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 213 L30 213" fill="none" stroke="#111" stroke-width="1.6"/><path d="M15 221 L25 221" fill="none" stroke="#111" stroke-width="3"/><circle cx="210" cy="217" r="10" fill="#fff4c2" stroke="#111" stroke-width="1.6"/><path d="M203.0 210.0 L217.0 224.0" fill="none" stroke="#111" stroke-width="1.6"/><path d="M203.0 224.0 L217.0 210.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="230" y="221" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="115" y="282" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">NAND: series, shorts the lamp</text><path d="M20 175 L44 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M44 175 L48 170 L54 180 L60 170 L66 180 L70 175" fill="none" stroke="#111" stroke-width="1.6"/><text x="57" y="166" font-size="11" text-anchor="middle" fill="#111">R</text><path d="M70 175 L210 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M125 175 L125 185" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="125" cy="185" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="125" cy="211" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M125 211 L114 188" fill="none" stroke="#111" stroke-width="1.6"/><text x="108" y="203" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M125 211 L125 223" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="125" cy="223" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="125" cy="249" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M125 249 L114 226" fill="none" stroke="#111" stroke-width="1.6"/><text x="108" y="241" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M125 249 L125 260" fill="none" stroke="#111" stroke-width="1.6"/></g><g transform="translate(-290 290)"><path d="M310 213 L310 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M310 221 L310 260 L500 260 L500 227" fill="none" stroke="#111" stroke-width="1.6"/><path d="M500 207 L500 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 213 L320 213" fill="none" stroke="#111" stroke-width="1.6"/><path d="M305 221 L315 221" fill="none" stroke="#111" stroke-width="3"/><circle cx="500" cy="217" r="10" fill="#fff4c2" stroke="#111" stroke-width="1.6"/><path d="M493.0 210.0 L507.0 224.0" fill="none" stroke="#111" stroke-width="1.6"/><path d="M493.0 224.0 L507.0 210.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="520" y="221" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="405" y="282" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">NOR: parallel, shorts the lamp</text><path d="M310 175 L330 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M330 175 L334 170 L340 180 L346 170 L352 180 L356 175" fill="none" stroke="#111" stroke-width="1.6"/><text x="343" y="166" font-size="11" text-anchor="middle" fill="#111">R</text><path d="M356 175 L500 175" fill="none" stroke="#111" stroke-width="1.6"/><path d="M417 175 L417 189" fill="none" stroke="#111" stroke-width="1.6"/><path d="M390 203 L390 189 L445 189 L445 203" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="390" cy="203" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="390" cy="229" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M390 229 L379 206" fill="none" stroke="#111" stroke-width="1.6"/><text x="373" y="221" font-size="13" text-anchor="middle" fill="#111">A</text><circle cx="445" cy="203" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="445" cy="229" r="2" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M445 229 L434 206" fill="none" stroke="#111" stroke-width="1.6"/><text x="428" y="221" font-size="13" text-anchor="middle" fill="#111">B</text><path d="M390 229 L390 243 L445 243 L445 229" fill="none" stroke="#111" stroke-width="1.6"/><path d="M417 243 L417 260" fill="none" stroke="#111" stroke-width="1.6"/></g><g transform="translate(0 290)"><path d="M20 363 L20 325" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 371 L20 410 L210 410 L210 377" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 357 L210 325" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 363 L30 363" fill="none" stroke="#111" stroke-width="1.6"/><path d="M15 371 L25 371" fill="none" stroke="#111" stroke-width="3"/><circle cx="210" cy="367" r="10" fill="#fff4c2" stroke="#111" stroke-width="1.6"/><path d="M203.0 360.0 L217.0 374.0" fill="none" stroke="#111" stroke-width="1.6"/><path d="M203.0 374.0 L217.0 360.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="230" y="371" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="115" y="432" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">XOR: crossed wires</text><path d="M20 325 L65 325" fill="none" stroke="#111" stroke-width="1.6"/><path d="M165 325 L210 325" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="88" cy="311" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="142" cy="311" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="88" cy="339" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="142" cy="339" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M88 311 L142 339" fill="none" stroke="#111" stroke-width="1.6"/><path d="M88 339 L142 311" fill="none" stroke="#111" stroke-width="1.6"/><path d="M65 325 L86 312" fill="none" stroke="#111" stroke-width="1.6"/><path d="M165 325 L144 338" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="65" cy="325" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="165" cy="325" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><text x="60" y="345" font-size="13" text-anchor="middle" fill="#111">A</text><text x="170" y="345" font-size="13" text-anchor="middle" fill="#111">B</text><text x="88" y="305" font-size="10" text-anchor="middle" fill="#111">1</text><text x="142" y="305" font-size="10" text-anchor="middle" fill="#111">1</text><text x="88" y="353" font-size="10" text-anchor="middle" fill="#111">0</text><text x="142" y="353" font-size="10" text-anchor="middle" fill="#111">0</text></g><g transform="translate(-290 440)"><path d="M310 363 L310 325" fill="none" stroke="#111" stroke-width="1.6"/><path d="M310 371 L310 410 L500 410 L500 377" fill="none" stroke="#111" stroke-width="1.6"/><path d="M500 357 L500 325" fill="none" stroke="#111" stroke-width="1.6"/><path d="M300 363 L320 363" fill="none" stroke="#111" stroke-width="1.6"/><path d="M305 371 L315 371" fill="none" stroke="#111" stroke-width="3"/><circle cx="500" cy="367" r="10" fill="#fff4c2" stroke="#111" stroke-width="1.6"/><path d="M493.0 360.0 L507.0 374.0" fill="none" stroke="#111" stroke-width="1.6"/><path d="M493.0 374.0 L507.0 360.0" fill="none" stroke="#111" stroke-width="1.6"/><text x="520" y="371" font-size="12" text-anchor="middle" fill="#111">Y</text><text x="405" y="432" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">XNOR: straight wires</text><path d="M310 325 L355 325" fill="none" stroke="#111" stroke-width="1.6"/><path d="M455 325 L500 325" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="378" cy="311" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="432" cy="311" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="378" cy="339" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="432" cy="339" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M378 311 L432 311" fill="none" stroke="#111" stroke-width="1.6"/><path d="M378 339 L432 339" fill="none" stroke="#111" stroke-width="1.6"/><path d="M355 325 L376 312" fill="none" stroke="#111" stroke-width="1.6"/><path d="M455 325 L434 312" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="355" cy="325" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="455" cy="325" r="2.4" fill="#111" stroke="#111" stroke-width="1.5"/><text x="350" y="345" font-size="13" text-anchor="middle" fill="#111">A</text><text x="460" y="345" font-size="13" text-anchor="middle" fill="#111">B</text><text x="378" y="305" font-size="10" text-anchor="middle" fill="#111">1</text><text x="432" y="305" font-size="10" text-anchor="middle" fill="#111">1</text><text x="378" y="353" font-size="10" text-anchor="middle" fill="#111">0</text><text x="432" y="353" font-size="10" text-anchor="middle" fill="#111">0</text></g></svg>

| Function | Arrangement |
|---|---|
| Buffer | one switch in series with the lamp |
| AND | switches in series |
| OR | switches in parallel |
| NOT | one switch across the lamp |
| NAND | series switches across the lamp |
| NOR | parallel switches across the lamp |
| XOR | two 2-way switches, crossed wires: lamp on when the positions differ |
| XNOR | two 2-way switches, straight wires: lamp on when the positions match |

In the NOT, NAND and NOR circuits, a closed path across the lamp shorts it, so the lamp goes off. They need a series resistor $R$; without it the battery itself would be shorted.

The staircase light (one lamp, two 2-way switches) is an XOR or XNOR circuit: changing either switch always changes the lamp.

## 11. Solved examples

### Example 1 (easy): simplify

**Question:** Simplify $F=\bar{X}Y+XY+X\bar{Y}Z$.

**Solution:** $F=Y(\bar{X}+X)+X\bar{Y}Z=Y+\bar{Y}(XZ)=Y+XZ$ by the redundant literal rule.

### Example 2 (easy): canonical forms

**Question:** Write $F(A,B,C)=A+\bar{B}C$ in both canonical forms.

**Solution:**

- $A$ covers all rows with $A=1$: 4, 5, 6, 7.
- $\bar{B}C$ covers rows with $B=0$, $C=1$: 1, 5.

$$F=\Sigma m(1,4,5,6,7)=\Pi M(0,2,3)$$

### Example 3 (GATE level): unknown function in a circuit

**Question:** Let $f=f_1f_2+f_3$ with $f_1=\Sigma m(0,2,5,9)$, $f_3=\Sigma m(2,7)$ and $f=\Sigma m(2,5,7,9)$. What must $f_2$ contain?

**Solution:**

- 5 and 9 are in $f$ but not in $f_3$, so they must come from $f_1f_2$: **$f_2$ must contain 5 and 9**.
- 0 is in $f_1$ but not in $f$: **$f_2$ must not contain 0**.
- 2 is already given by $f_3$, so it may or may not be in $f_2$.
- Every other minterm is blocked by $f_1=0$, so it does not matter.

So $f_2$ is not unique. In an MCQ, pick the option that breaks no rule.

### Example 4 (GATE level): glitch from delay

**Question:** The inverter has a delay of 10 ns and the AND gate 20 ns. $A$ goes from 0 to 1 at $t=0$. For how long is $Z$ high?

<svg viewBox="0 0 420 260" width="420" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="54" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M18 50 L80 50" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="35" cy="50" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M80 40 L98 50 L80 60 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="101.6" cy="50" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="90" y="30" font-size="11" text-anchor="middle" fill="#111">10 ns</text><path d="M105.2 50 L150 50 L150 57 L180 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="42" font-size="13" text-anchor="middle" fill="#111">P</text><path d="M35 50 L35 73 L180 73" fill="none" stroke="#111" stroke-width="1.6"/><path d="M180 50 H198 A15 15 0 0 1 198 80 H180 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><text x="196" y="42" font-size="11" text-anchor="middle" fill="#111">20 ns</text><path d="M213 65 L233 65" fill="none" stroke="#111" stroke-width="1.6"/><text x="241" y="69" font-size="13" text-anchor="middle" fill="#111">Z</text><path d="M80 125 L360 125" fill="none" stroke="#111" stroke-width="1"/><path d="M80 125 L120 125 L120 105 L360 105" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="72" y="120" font-size="12" text-anchor="end" fill="#111">A</text><path d="M80 170 L360 170" fill="none" stroke="#111" stroke-width="1"/><path d="M80 150 L170 150 L170 170 L360 170" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="72" y="165" font-size="12" text-anchor="end" fill="#111">P = A'</text><path d="M80 215 L360 215" fill="none" stroke="#111" stroke-width="1"/><path d="M80 215 L220 215 L220 195 L270 195 L270 215 L360 215" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="72" y="210" font-size="12" text-anchor="end" fill="#111">Z = A·P</text><path d="M120 100 L120 222" fill="none" stroke="#111" stroke-width="0.8" stroke-dasharray="3 3"/><text x="120" y="238" font-size="11" text-anchor="middle" fill="#111">0</text><path d="M170 100 L170 222" fill="none" stroke="#111" stroke-width="0.8" stroke-dasharray="3 3"/><text x="170" y="238" font-size="11" text-anchor="middle" fill="#111">10</text><path d="M220 100 L220 222" fill="none" stroke="#111" stroke-width="0.8" stroke-dasharray="3 3"/><text x="220" y="238" font-size="11" text-anchor="middle" fill="#111">20</text><path d="M270 100 L270 222" fill="none" stroke="#111" stroke-width="0.8" stroke-dasharray="3 3"/><text x="270" y="238" font-size="11" text-anchor="middle" fill="#111">30</text><text x="230" y="254" font-size="11" text-anchor="middle" fill="#111">time (ns)</text></svg>

**Solution:** Logically $Z=A\bar{A}=0$ always. But $P$ falls only at 10 ns, so from 0 to 10 ns both AND inputs are 1. The AND gate shows this 20 ns later, from 20 to 30 ns. **$Z$ is high for 10 ns.**

The width of the glitch is the difference between the two path delays. The delay of the last gate only shifts it.

### Example 5 (GATE level): is this gate universal?

**Question:** A gate gives $F(P,Q)=\bar{P}+Q$, and the constant 0 is available. Can it build everything?

**Solution:**

- $F(P,0)=\bar{P}$: NOT.
- $F(\bar{P},Q)=P+Q$: OR.
- NOT and OR together give NOR, so yes, it is universal **with the constant 0**.

Without the constant it is not: $F(1,1)=1$, so with all inputs 1 every circuit built from it gives 1, and NOT is impossible. AND alone or OR alone are never universal, because neither can invert.

## 12. Extra (not in PDF)

- **Operator precedence:** brackets, then NOT, then AND, then OR.
- **Absorption law:** $A+AB=A$ and $A(A+B)=A$. The PDF uses it inside proofs but does not list it.
- **Counting minterms of a term:** in $n$ variables, a product of $k$ literals covers $2^{n-k}$ minterms.
- **Dual and complement are linked:** $F^D(x_1,\dots,x_n)=\overline{F(\bar{x}_1,\dots,\bar{x}_n)}$.
- **Positive and negative logic:** a circuit that gives $F$ in positive logic gives the dual $F^D$ in negative logic. So AND ↔ OR, NAND ↔ NOR, XOR ↔ XNOR, while NOT stays NOT.
- **Self-dual functions:** $F^D=F$. For every pair of rows $i$ and $2^n-1-i$, exactly one is 1. Their number is $2^{2^{n-1}}$. Every self-dual function is neutral, but not every neutral function is self-dual. Example: $AB+BC+CA$.
- **More XOR rules:**
  - $\bar{A}\oplus B=A\oplus\bar{B}=\overline{A\oplus B}$ and $\bar{A}\oplus\bar{B}=A\oplus B$
  - $A(B\oplus C)=AB\oplus AC$
  - $A+B=A\oplus B\oplus AB$
  - If $AB=0$, then $A+B=A\oplus B$.
- **Functional completeness (Post's test):** a set of gates is complete, without constants, exactly when for each property below at least one gate in the set does **not** have it.

| Property | Check |
|---|---|
| Preserves 0 | $f(0,0,\dots)=0$ |
| Preserves 1 | $f(1,1,\dots)=1$ |
| Self-dual | $f(\bar{x})=\overline{f(x)}$ for every row |
| Monotone | changing an input from 0 to 1 never changes the output from 1 to 0 |
| Linear | $f$ is an XOR of some variables and a constant |

NAND has none of the five, so it is complete alone. $\{\oplus,\ \text{AND}\}$ needs the constant 1.

## Questions from the PDF, with solutions

Every question of the PDF is here, in its own order where possible. Try it first, then open the solution. Page numbers are PDF page numbers.

**Question 1** · PDF p. 7 · Rack Your Brain

An inverter, a buffer and another inverter are connected in a chain. Each gate has the delay $t_{pd}$. The output $Y$ is fed back to the input $A$. What is the clock period of the waveform at $Y$?

<svg viewBox="0 0 290 100" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="16" y="34" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M24 40 L60 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M60 30 L78 40 L60 50 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="81.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M85.2 40 L125 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M125 30 L143 40 L125 50 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><path d="M143 40 L185 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M185 30 L203 40 L185 50 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="206.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M210.2 40 L262 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="44" font-size="13" text-anchor="middle" fill="#111">Y</text><circle cx="38" cy="40" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="240" cy="40" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M38 40 L38 80 L240 80 L240 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="70" y="22" font-size="11" text-anchor="middle" fill="#111">t_pd</text><text x="135" y="22" font-size="11" text-anchor="middle" fill="#111">t_pd</text><text x="195" y="22" font-size="11" text-anchor="middle" fill="#111">t_pd</text></svg>

<details>
<summary><b>Show solution</b></summary>

Go once round the loop and count the inversions: NOT, buffer, NOT give **2** inversions, an even number.

So a value that travels round the loop comes back unchanged. $A=0$ keeps $A=0$, and $A=1$ keeps $A=1$.

**There is no oscillation, so there is no clock period.** The loop only holds its value, like a latch. A ring oscillator needs an **odd** number of inversions; then the period is $2n\,t_{pd}$.

</details>

---

**Question 2** · PDF p. 18 · Rack Your Brain

30 XOR gates are connected in a chain. The first gate gets $A$ and 1. Every next gate gets the output of the gate before and 1. Find $Y$.

<svg viewBox="0 0 320 115" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="36" font-size="13" text-anchor="middle" fill="#111">A</text><path d="M20 32 L56 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="96" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M20 92 L150 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 92 L205 92" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M205 92 L222 92 L222 48 L236 48" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="38" cy="92" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M38 92 L38 48 L56 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M57 25 Q82 25 96 40 Q82 55 57 55 Q67 40 57 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M51 25 Q61 40 51 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 40 L112 40 L112 32 L126 32" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="108" cy="92" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M108 92 L108 48 L126 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M127 25 Q152 25 166 40 Q152 55 127 55 Q137 40 127 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M121 25 Q131 40 121 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 40 L180 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M180 40 L212 40" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M212 40 L212 32 L236 32" fill="none" stroke="#111" stroke-width="1.6"/><path d="M237 25 Q262 25 276 40 Q262 55 237 55 Q247 40 237 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M231 25 Q241 40 231 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M276 40 L296 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="306" y="44" font-size="13" text-anchor="middle" fill="#111">Y</text><text x="150" y="16" font-size="11" text-anchor="middle" fill="#111">30 XOR gates</text></svg>

<details>
<summary><b>Show solution</b></summary>

$A\oplus1=\bar{A}$, so every gate inverts once.

After 2 gates: $\bar{A}\oplus1=A$. After an even number of gates the value is $A$ again.

30 is even, so **$Y=A$**.

</details>

---

**Question 3** · PDF p. 27 · Rack Your Brain

How many $m$-ary functions of $n$ $k$-ary variables are possible? (Each variable can take $k$ different values, and the output can take $m$ different values.)

<details>
<summary><b>Show solution</b></summary>

- Rows in the truth table: each of the $n$ variables has $k$ values, so $k^n$ rows.
- Each row can be filled in $m$ ways, independently.

**Number of functions $=m^{\,k^n}$.** Check with binary: $m=k=2$ gives $2^{2^n}$.

</details>

---

**Question 4** · PDF p. 27 · Q1

Write $f(p,q,r)=p'q+pqr+r'$ in canonical SOP form.

<details>
<summary><b>Show solution</b></summary>

Add the missing variables to each term:

- $p'q=p'q(r+r')=p'qr+p'qr'$ → 3, 2
- $pqr$ → 7
- $r'=(p+p')(q+q')r'$ → $pqr',\ pq'r',\ p'qr',\ p'q'r'$ → 6, 4, 2, 0

Minterm 2 appears twice, so write it once.

**Answer:** **$f=p'q'r'+p'qr'+p'qr+pq'r'+pqr'+pqr=\Sigma m(0,2,3,4,6,7)$**

</details>

---

**Question 5** · PDF p. 29 · Rack Your Brain

Find the Boolean expression of the shaded area.

<svg viewBox="0 0 220 175" width="220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><clipPath id="cb"><circle cx="140" cy="65" r="42"/></clipPath><circle cx="80" cy="65" r="42" fill="#9db9ee"/><circle cx="110" cy="115" r="42" fill="#9db9ee" clip-path="url(#cb)"/><circle cx="80" cy="65" r="42" fill="none" stroke="#111" stroke-width="1.6"/><text x="30" y="30" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">A</text><circle cx="140" cy="65" r="42" fill="none" stroke="#111" stroke-width="1.6"/><text x="190" y="30" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">B</text><circle cx="110" cy="115" r="42" fill="none" stroke="#111" stroke-width="1.6"/><text x="110" y="172" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">C</text></svg>

<details>
<summary><b>Show solution</b></summary>

The whole circle $A$ is shaded: this is $A$.

Outside $A$, only the part common to $B$ and $C$ is shaded: this is $\bar{A}BC$.

$F=A+\bar{A}BC=A+BC$ by the redundant literal rule. **$F=A+BC$**

</details>

---

**Question 6** · PDF p. 29 · Q2

Simplify $F(X,Y,Z)=(X+Y)(X+Z)$.

<details>
<summary><b>Show solution</b></summary>

$F=XX+XZ+XY+YZ$

$=X+XZ+XY+YZ$

$=X(1+Z+Y)+YZ$

**Answer:** **$F=X+YZ$.** This is the distributive law of OR over AND.

</details>

---

**Question 7** · PDF p. 31 · Q3

Three AND gates drive an OR gate as shown. Write the function in SOP and in POS form (minterm and maxterm lists).

<svg viewBox="0 0 300 190" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M70 19 H88 A17 17 0 0 1 88 53 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 25 L70 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="29" font-size="11" text-anchor="end" fill="#111">P</text><path d="M52 36 L70 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="40" font-size="11" text-anchor="end" fill="#111">Q'</text><path d="M52 47 L70 47" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="51" font-size="11" text-anchor="end" fill="#111">R</text><path d="M105 36 L150 36 L150 85 L160 85" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 79 H88 A17 17 0 0 1 88 113 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 85 L70 85" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="89" font-size="11" text-anchor="end" fill="#111">P'</text><path d="M52 96 L70 96" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="100" font-size="11" text-anchor="end" fill="#111">Q</text><path d="M52 107 L70 107" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="111" font-size="11" text-anchor="end" fill="#111">R</text><path d="M105 96 L160 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 139 H88 A17 17 0 0 1 88 173 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M52 145 L70 145" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="149" font-size="11" text-anchor="end" fill="#111">P'</text><path d="M52 156 L70 156" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="160" font-size="11" text-anchor="end" fill="#111">Q'</text><path d="M52 167 L70 167" fill="none" stroke="#111" stroke-width="1.6"/><text x="48" y="171" font-size="11" text-anchor="end" fill="#111">R</text><path d="M105 156 L150 156 L150 107 L160 107" fill="none" stroke="#111" stroke-width="1.6"/><path d="M156 74 Q190 74 208 96 Q190 118 156 118 Q168 96 156 74 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M160 96 L166 96" fill="none" stroke="#111" stroke-width="1.6"/><path d="M208 96 L250 96" fill="none" stroke="#111" stroke-width="1.6"/><text x="260" y="100" font-size="13" text-anchor="middle" fill="#111">F</text></svg>

<details>
<summary><b>Show solution</b></summary>

Read the three AND gates:

- top: $P\bar{Q}R$ → 101 = 5
- middle: $\bar{P}QR$ → 011 = 3
- bottom: $\bar{P}\bar{Q}R$ → 001 = 1

**SOP: $F=\Sigma m(1,3,5)$.** The rows that are left give the **POS: $F=\Pi M(0,2,4,6,7)$.**

</details>

---

**Question 8** · PDF p. 31 · Q4

$f_1$, $f_2$, $f_3$ and $f$ are functions of 4 variables, with

- $f_1=\Sigma m(4,5,6,7,8)$
- $f_3=\Sigma m(1,6,15)$
- $f=\Sigma m(1,6,8,15)$

Find $f_2$ in the circuit.

<svg viewBox="0 0 290 115" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M36 27 L60 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="31" font-size="12" text-anchor="end" fill="#111">f1</text><path d="M36 43 L60 43" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="47" font-size="12" text-anchor="end" fill="#111">f2</text><path d="M60 20 H78 A15 15 0 0 1 78 50 H60 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M93 35 L130 35 L130 52 L158 52" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 85 L130 85 L130 68 L158 68" fill="none" stroke="#111" stroke-width="1.6"/><text x="31" y="89" font-size="12" text-anchor="end" fill="#111">f3</text><path d="M152 45 Q177 45 191 60 Q177 75 152 75 Q162 60 152 45 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M191 60 L230 60" fill="none" stroke="#111" stroke-width="1.6"/><text x="240" y="64" font-size="13" text-anchor="middle" fill="#111">f</text></svg>

Options:

- (1) $\Sigma m(4,6)$
- (2) $\Sigma m(4,8)$
- (3) $\Sigma m(6,8)$
- (4) $\Sigma m(4,6,8)$

<details>
<summary><b>Show solution</b></summary>

$f=f_1f_2+f_3$. AND keeps the common minterms, OR joins the lists.

- 8 is in $f$ but not in $f_3$. So it must come from $f_1f_2$: **$f_2$ must contain 8.**
- 4, 5, 7 are in $f_1$ but not in $f$: **$f_2$ must not contain 4, 5 or 7.** This removes options 1, 2 and 4.
- 6 is already given by $f_3$, so it is optional in $f_2$.

**Option 3: $f_2=\Sigma m(6,8)$.**

</details>

---

**Question 9** · PDF p. 36 · Q5

Convert $f=A'BC+AB'C+ABC'+ABC$ into (minimal) standard SOP form.

<details>
<summary><b>Show solution</b></summary>

$f=A'BC+AB'C+AB(C'+C)$

$=A'BC+AB'C+AB$

$=B(A+A'C)+AB'C=AB+BC+AB'C$

$=A(B+B'C)+BC=A(B+C)+BC$

**Answer:** **$f=AB+BC+CA$**, the majority function (output 1 when at least two inputs are 1).

</details>

---

**Question 10** · PDF p. 36 · Q6

Convert $f=(X+Y+Z)(X+Y+Z')(X+Y'+Z)(X'+Y+Z)$ into (minimal) standard POS form.

<details>
<summary><b>Show solution</b></summary>

Use $X+Y+Z$ three times ($A\cdot A=A$) and pair it with each of the others:

- $(X+Y+Z)(X+Y+Z')=X+Y$
- $(X+Y+Z)(X+Y'+Z)=X+Z$
- $(X+Y+Z)(X'+Y+Z)=Y+Z$

**Answer:** **$f=(X+Y)(X+Z)(Y+Z)$**

</details>

---

**Question 11** · PDF p. 56 · Rack Your Brain

One bulb can be switched from two places with two 2-way switches (staircase wiring). Which gate does this circuit implement?

<details>
<summary><b>Show solution</b></summary>

Moving **either** switch always changes the state of the bulb. A function whose output changes with every single input change is XOR or XNOR.

- Bulb on when the switches are in **different** positions: **XOR**
- Wires not crossed, bulb on when they are in the **same** position: **XNOR**

So the answer is an **exclusive** gate, XOR in the usual convention.

</details>

---

**Question 12** · PDF p. 58 · Q11

A universal gate can implement every Boolean function if enough copies are connected. Three gates are given:

- Gate 1: $F_1=P+Q$
- Gate 2: $F_2=P\cdot Q$
- Gate 3: $F_3=\bar{P}+Q$

Which statement is true?

Options:

- (1) Gate 1 is universal
- (2) Gate 2 is universal
- (3) Gate 3 is universal
- (4) None

<details>
<summary><b>Show solution</b></summary>

- Gates 1 and 2 can never invert: with all inputs 1 the output is 1, and a rising input never makes the output fall. So neither is universal.
- Gate 3 with $Q=0$: $F_3=\bar{P}$, a NOT gate.
- Gate 3 with $\bar{P}$ in place of $P$: $P+Q$, an OR gate.
- NOT and OR together make NOR, which is universal.

**Option 3.** Note that the constant 0 is needed. Without it, gate 3 is not universal.

</details>

---

**Question 13** · PDF p. 59 · Q12

20 XOR gates are connected in a chain. The first gate gets 1 and $X$. Every next gate gets the output of the gate before and $X$. What is the output $P$?

<svg viewBox="0 0 320 115" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="36" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M20 32 L56 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="96" font-size="13" text-anchor="middle" fill="#111">X</text><path d="M20 92 L150 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 92 L205 92" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M205 92 L222 92 L222 48 L236 48" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="38" cy="92" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M38 92 L38 48 L56 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M57 25 Q82 25 96 40 Q82 55 57 55 Q67 40 57 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M51 25 Q61 40 51 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M96 40 L112 40 L112 32 L126 32" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="108" cy="92" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M108 92 L108 48 L126 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M127 25 Q152 25 166 40 Q152 55 127 55 Q137 40 127 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M121 25 Q131 40 121 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M166 40 L180 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M180 40 L212 40" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M212 40 L212 32 L236 32" fill="none" stroke="#111" stroke-width="1.6"/><path d="M237 25 Q262 25 276 40 Q262 55 237 55 Q247 40 237 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M231 25 Q241 40 231 55" fill="none" stroke="#111" stroke-width="1.6"/><path d="M276 40 L296 40" fill="none" stroke="#111" stroke-width="1.6"/><text x="306" y="44" font-size="13" text-anchor="middle" fill="#111">P</text><text x="150" y="16" font-size="11" text-anchor="middle" fill="#111">20 XOR gates</text></svg>

Options:

- (1) 0
- (2) 1
- (3) $X$
- (4) $\bar{X}$

<details>
<summary><b>Show solution</b></summary>

- After gate 1: $1\oplus X=\bar{X}$
- After gate 2: $\bar{X}\oplus X=1$

After every pair of gates the value is 1 again. 20 gates are 10 pairs, so **$P=1$, option 2.**

</details>

---

**Question 14** · PDF p. 59 · Q13

Gate G1 (a NOR with joined inputs) has a delay of 10 ns, and G2 (XOR) has 20 ns. The input $V_i$ jumps from 0 to 1 at $t=t_0$. Draw the output $V_o$.

<svg viewBox="0 0 310 120" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="94" font-size="13" text-anchor="middle" fill="#111">Vi</text><path d="M22 90 L150 90 L150 63 L170 63" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="90" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M40 90 L40 40 L56 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M56 32 L56 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M56 32 L70 32" fill="none" stroke="#111" stroke-width="1.6"/><path d="M56 48 L70 48" fill="none" stroke="#111" stroke-width="1.6"/><path d="M67 25 Q92 25 106 40 Q92 55 67 55 Q77 40 67 25 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="109.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M113.2 40 L150 40 L150 47 L170 47" fill="none" stroke="#111" stroke-width="1.6"/><text x="134" y="32" font-size="12" text-anchor="middle" fill="#111">X</text><path d="M171 40 Q196 40 210 55 Q196 70 171 70 Q181 55 171 40 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M165 40 Q175 55 165 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 55 L260 55" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="59" font-size="13" text-anchor="middle" fill="#111">Vo</text><text x="84" y="18" font-size="11" text-anchor="middle" fill="#111">G1: 10 ns</text><text x="192" y="30" font-size="11" text-anchor="middle" fill="#111">G2: 20 ns</text></svg>

<details>
<summary><b>Show solution</b></summary>

G1 works as an inverter, so without delays $V_o=V_i\oplus\bar{V_i}=1$ always.

- Before $t_0$: $V_i=0$, $X=1$, $V_o=1$.
- From $t_0$ to $t_0+10$: $V_i=1$ but $X$ is still 1. The XOR of its inputs is 0.
- After $t_0+10$: $X=0$, the XOR is 1 again.

G2 shows this 20 ns later:

**Answer:** **$V_o$ is 0 from $t_0+20$ ns to $t_0+30$ ns, and 1 at all other times.**

</details>

---

**Question 15** · PDF p. 60 · Q14

All gates have a delay of 20 ns. Until $t=0$: $M=C=0$ and $N=1$. At $t=0$ all three inputs flip and then stay. For how many ns is the output $Z$ high for $t>0$?

<svg viewBox="0 0 310 120" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="31" font-size="13" text-anchor="middle" fill="#111">M</text><path d="M22 27 L110 27" fill="none" stroke="#111" stroke-width="1.6"/><text x="12" y="47" font-size="13" text-anchor="middle" fill="#111">N</text><path d="M22 43 L48 43" fill="none" stroke="#111" stroke-width="1.6"/><path d="M48 33 L66 43 L48 53 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="69.6" cy="43" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M73.2 43 L110 43" fill="none" stroke="#111" stroke-width="1.6"/><text x="92" y="60" font-size="11" text-anchor="middle" fill="#111">Y</text><path d="M110 20 H128 A15 15 0 0 1 128 50 H110 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M143 35 L175 35 L175 47 L196 47" fill="none" stroke="#111" stroke-width="1.6"/><text x="160" y="28" font-size="11" text-anchor="middle" fill="#111">X</text><text x="12" y="94" font-size="13" text-anchor="middle" fill="#111">C</text><path d="M22 90 L175 90 L175 63 L196 63" fill="none" stroke="#111" stroke-width="1.6"/><path d="M197 40 Q222 40 236 55 Q222 70 197 70 Q207 55 197 40 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M191 40 Q201 55 191 70" fill="none" stroke="#111" stroke-width="1.6"/><path d="M236 55 L272 55" fill="none" stroke="#111" stroke-width="1.6"/><text x="284" y="59" font-size="13" text-anchor="middle" fill="#111">Z</text></svg>

<details>
<summary><b>Show solution</b></summary>

After the flip: $M=1$, $N=0$, $C=1$.

- $Y=\bar{N}$ rises from 0 to 1 at 20 ns.
- $X=M\cdot Y$ rises at 40 ns.
- The XOR inputs $X$ and $C$ differ from 0 to 40 ns ($X=0$, $C=1$), and are equal afterwards.
- $Z$ shows this 20 ns later: high from 20 to 60 ns.

**Answer:** **$Z$ is high for 40 ns.**

</details>

---

## 13. Common mistakes

> [!WARNING]
> - Saying an odd chain of inverters is a buffer. It is an **inverter** with delay $n\,t_{pd}$.
> - Using $T=n\,t_{pd}$ for a ring oscillator. The factor 2 is needed.
> - Complementing the variables while taking the **dual**.
> - Treating NAND or NOR as associative.
> - Writing the 1-rows in $\Pi M$. POS uses the rows where the output is 0.
> - Writing $\overline{AB}$ as $\bar{A}\bar{B}$.
> - Assuming $A\odot B\odot C=\overline{A\oplus B\oplus C}$. For three inputs they are **equal**.
> - Cancelling: $A+B=A+C$ does not mean $B=C$. But $A\oplus B=A\oplus C$ does.

## 14. How GATE asks it

> [!IMPORTANT]
> Verified previous year questions and what they test:
>
> | Paper | Idea |
> |---|---|
> | GATE CSE 2013 | Pick the expression that is not XNOR (move the complements around) |
> | GATE CSE 2014 Set 2 | Number of self-dual functions of $n$ variables |
> | GATE CSE 2015 Set 1 | Is the operator commutative? Is it associative? |
> | GATE CSE 2015 Set 1 | Which of two given 3-variable functions is functionally complete |
> | GATE CSE 2017 Set 2 | Pick the wrong Boolean identity (absorption, De Morgan) |
> | GATE CSE 2019 | Minterms of a circuit with one AND gate and one XOR gate |

Fast methods:

- **"Which is wrong / equivalent?"** Try a few input values. One mismatch removes an option.
- **Function given by a circuit:** work with minterm lists, not with expressions.
- **Completeness:** check $f(0,0,\dots)$ and $f(1,1,\dots)$ first. For completeness without constants they must be 1 and 0.
- **Delay:** draw one wave for each wire and shift it by the gate delay.

## Summary

- NAND and NOR are commutative but not associative, and both are universal.
- XOR = odd number of 1s. XNOR equals XOR for an odd number of inputs and is its complement for an even number.
- Ring oscillator: $T=2nt_{pd}$ with odd $n$.
- $AB+\bar{A}C+BC=AB+\bar{A}C$, and $A+\bar{A}B=A+B$.
- Dual: swap operators and constants. Complement: also complement the literals.
- $\Sigma m$ lists the 1-rows, $\Pi M$ lists the 0-rows; together they cover $0$ to $2^n-1$.
- AND-OR = NAND-NAND and OR-AND = NOR-NOR.
- XOR needs 4 NAND or 5 NOR; XNOR needs 5 NAND or 4 NOR.
