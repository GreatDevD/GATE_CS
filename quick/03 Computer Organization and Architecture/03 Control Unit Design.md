---
title: Control Unit Design
---

## Terms

- **Micro-operation:** atomic, one clock cycle.
- **Micro-instruction:** micro-operations of the same cycle.
- **Micro-program:** a sequence of micro-instructions.
- Control unit tasks: **sequencing** and **execution**.

## Micro-programs to remember

| Cycle | t1 | t2 | t3 |
|---|---|---|---|
| Fetch | MAR ← PC | MBR ← M; PC ← PC + I | IR ← MBR |
| Direct operand | MAR ← IR[addr] | MBR ← M | AC ← MBR |
| Write back | MBR ← AC | MAR ← IR[addr] | M ← MBR |
| Interrupt | MBR ← PC | MAR ← save address; PC ← routine | M ← MBR |

Indirect operand, 5 cycles: MAR ← IR[addr]; MBR ← M; MAR ← MBR; MBR ← M; AC ← MBR.

- Fetch: 4 micro-operations, 3 cycles.
- PC saved to memory means an interrupt or a call. A plain branch saves nothing.
- Two micro-operations can share a cycle if neither reads what the other writes and they use different paths.

## Formulas

| What | Formula |
|---|---|
| Hardwired signal | OR of (time step · instruction) |
| Horizontal control field | $n$ bits |
| Vertical, one field | $\lceil\log_2 n\rceil$ bits |
| Grouped | $\sum \lceil\log_2 n_i\rceil$ bits |
| Address field, CAR | $\lceil\log_2(\text{words})\rceil$ bits |
| Control word | condition + flag + control + address |
| Control memory | words × word length |
| Nanoprogram | $W\lceil\log_2 u\rceil + u\,n$ bits |

A group of 1 signal needs 1 bit. If a "no signal" code is required, use $n_i + 1$.

## Hardwired and microprogrammed

| | Hardwired | Microprogrammed |
|---|---|---|
| Built from | Gates, flip-flops, decoders | Control memory (ROM), CAR, CDR |
| Speed | Fast | Slow |
| Change | Rewire | Rewrite |
| Used in | RISC | CISC |

Speed: hardwired > horizontal > vertical.

## Horizontal and vertical

| | Horizontal | Vertical |
|---|---|---|
| Format | Decoded | Encoded |
| Active at once | Many | One per field |
| Decoder | No | Yes |
| Word | Long | Short |

## Common bus (basic computer)

- $S_2S_1S_0$: 1 AR, 2 PC, 3 DR, 4 AC, 5 IR, 6 TR, 7 memory.
- LD loads from the bus. AR and PC are 12 bits: send 0s in the top 4 bits, take the low 12.
- AC loads only through the adder and logic circuit (from DR, AC, INPR).

## Do not confuse

| Pair | Difference |
|---|---|
| CAR and MAR | Address for control memory; for main memory |
| CDR and MBR | Micro-instruction; data or instruction |
| Step decoder and encoder | Gives T1, T2, …; combines them into signals |
| $n$ bits horizontal and vertical | $n$ signals; up to $2^n$ codes |
| Words and bytes | The address field counts words |
| Upper and lower decoder | Opcode to start address; encoded field to signals |
