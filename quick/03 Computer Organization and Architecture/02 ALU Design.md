---
title: ALU Design
---

## Formulas

| What | Formula |
|---|---|
| Memory capacity | $2^a \times d$ bits ($a$ address lines, $d$ bits per location) |
| Adder-subtractor | $S = A + (B \oplus M) + M$ |
| Overflow | $V = C_n \oplus C_{n-1}$ |
| Overflow from signs | $V = a\,b\,\bar{s} + \bar{a}\,\bar{b}\,s$ |
| Ripple delay | $(n-1)t_c + \max(t_c, t_s)$ |
| Generate, propagate | $G_i = A_iB_i$, $P_i = A_i \oplus B_i$ |
| Look-ahead | $C_{i+1} = G_i + P_iC_i$, $S_i = P_i \oplus C_i$ |
| Barrel shifter | $\log_2 n$ stages, $n\log_2 n$ MUXes (2×1) |

## CPU and buses in one line each

- CPU = registers + ALU + control unit, joined by the internal bus.
- Register: flip-flops store, gates control entry and exit.
- ALU blocks: status flags, shifter, complementer, arithmetic and logic.
- ALU inputs: registers and control signals. Outputs: registers and flags.
- System bus = data + address + control lines. Timing signals say when, control signals say what.
- Single bus: cheap, easy to extend, one transfer at a time, slow.
- Multiple buses: concurrent, fewer cycles, expensive.
- $R_{out}$: register to bus. $R_{in}$: bus to register. One "out" per bus per cycle, any number of "in".

## R3 ← R1 + R2

| Buses | Cycles | Extra registers |
|:-:|:-:|---|
| 1 | 3 | Y, Z |
| 2 | 2 | Y |
| 3 | 1 | None |

One bus: $R1_{out}, Y_{in}$ → $R2_{out}$, Add, $Z_{in}$ → $Z_{out}, R3_{in}$.

Three buses: P and Q bring the operands, S takes the result. The ALU can pass an operand unchanged.

## One adder, seven operations

$D = A + Y + C_{in}$

| $Y$ | $C_{in}=0$ | $C_{in}=1$ |
|:-:|---|---|
| $B$ | $A+B$ | $A+B+1$ |
| $\bar{B}$ | $A-B-1$ | $A-B$ |
| 0 | $A$ | $A+1$ |
| all 1s | $A-1$ | $A$ |

## Comparison after A − B

C is the raw adder carry.

| | Unsigned | Signed |
|---|---|---|
| $A = B$ | $Z = 1$ | $Z = 1$ |
| $A < B$ | $C = 0$ | $N \oplus V = 1$ |
| $A \ge B$ | $C = 1$ | $N \oplus V = 0$ |

## Conditions and exceptions

- Opposite signs added: overflow is impossible.
- A logic operation has no carry chain, so its delay does not grow with $n$.
- The internal bus is free while memory is being read. Use that cycle.
- Subtractor delay = one XOR + adder delay.
- $n$-bit multiply: $n$ steps, $2n$-bit product in A and Q.

## Do not confuse

| Pair | Difference |
|---|---|
| Carry and overflow | Unsigned; signed |
| Carry and borrow | In $A + \bar{B} + 1$, carry 1 means **no** borrow |
| N and signed less-than | Less-than is $N \oplus V$ |
| System bus and internal bus | Between CPU, memory and I/O; inside the CPU |
| Y and Z | Y holds an input; Z holds the output |
| Ripple and look-ahead | Small and slow; large and fast |
