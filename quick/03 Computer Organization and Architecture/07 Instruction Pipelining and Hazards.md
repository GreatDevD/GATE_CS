---
title: Instruction Pipelining and Hazards
---

## Formulas

| What | Formula |
|---|---|
| Cycle time | $\max(\text{stage}) + \text{latch}$ (+ skew) |
| Pipeline time | $(k + n - 1 + \text{stalls})\,t_p$ |
| Non-pipelined time | $n \times$ sum of stage delays (no latches) |
| Speedup | $\dfrac{n\,t_n}{(k+n-1)\,t_p}$ |
| Speedup, large $n$ | $t_n/t_p$ |
| Maximum speedup | $k$ |
| Efficiency | $S/k$ |
| Throughput | $\dfrac{n}{(k+n-1)\,t_p}$ |
| CPI | $1 + \sum \text{frequency} \times \text{stall cycles}$ |
| Speedup with stalls | $\dfrac{k}{1+\text{stalls per instruction}}$ (balanced) |
| Branch penalty | (stage where the target is known) − 1 |

## Hazards

| Type | Cause | Remedy |
|---|---|---|
| Structural | Same hardware, same cycle | Separate code and data memory; more units |
| Data | Result not ready | Forwarding, scheduling |
| Control | Target not known | Prediction, delayed branch, flush |

| Data hazard | Name | Removed by |
|---|---|---|
| RAW | True | Forwarding or stall |
| WAR | Anti | Register renaming |
| WAW | Output | Register renaming |

## Stalls: IF ID EX MEM WB

Registers are written in the first half of a cycle and read in the second.

| Case | No forwarding | Forwarding |
|---|:-:|:-:|
| ALU → next | 2 | 0 |
| Load → next | 2 | 1 |
| One instruction in between | 1 | 0 |

No write-then-read: add 1 to the "no forwarding" column.

## Conditions and exceptions

- Balanced stages, no latch, large $n$: $S = k$. Otherwise less.
- One instruction is never faster in a pipeline.
- Count only the instructions that execute. A taken branch skips some.
- Not-taken branches may cost nothing; read the question.
- "With branch prediction" and no accuracy given: no stall.
- CPI of a branch = 1 + penalty.
- Long EX that is not pipelined: the next EX waits, dependent or not.
- Linear pipeline: latency 1. Non-linear: use the reservation table.

## Do not confuse

| Pair | Difference |
|---|---|
| Dependency and hazard | In the program; in the pipeline |
| Latency and throughput | Time of one instruction; instructions per second |
| Register renaming and forwarding | WAR, WAW; RAW |
| Prediction buffer and target buffer | Taken or not; the target address |
| Flush and delay slot | Fetched instruction discarded; always executed |
| Delayed branch and prediction | Compiler; hardware |
