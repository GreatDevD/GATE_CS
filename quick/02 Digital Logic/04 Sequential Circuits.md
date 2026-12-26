---
title: Sequential Circuits
---

Output depends on present inputs **and** state. Synchronous: one common clock. Asynchronous: no common clock.

## Flip-flops

| FF | Next state | Note |
|---|---|---|
| SR | $S+\bar{R}Q$ | $S=R=1$ not allowed |
| JK | $J\bar{Q}+\bar{K}Q$ | $11$ toggles |
| D | $D$ | $J=D$, $K=\bar{D}$ |
| T | $T\oplus Q$ | $J=K=T$ |

## Excitation

| $Q\to Q_N$ | $SR$ | $JK$ | $D$ | $T$ |
|:-:|:-:|:-:|:-:|:-:|
| $0\to0$ | 0X | 0X | 0 | 0 |
| $0\to1$ | 10 | 1X | 1 | 1 |
| $1\to0$ | 01 | X1 | 0 | 1 |
| $1\to1$ | X0 | X0 | 1 | 0 |

## Conversion

Characteristic table of the **wanted** + excitation table of the **given**.

- To D: use the wanted equation. To T: wanted equation $\oplus\,Q$. To JK: match $J\bar{Q}+\bar{K}Q$.
- SR → JK: $S=J\bar{Q}$, $R=KQ$. SR → T: $S=T\bar{Q}$, $R=TQ$.

## Triggering

- Level: active during the whole level. Edge: only at $0\to1$ or $1\to0$.
- Race-around: level-triggered JK, $J=K=1$, pulse longer than the delay. Cure: edge trigger or master–slave.
- Master–slave: master open at clock 1, slave at clock 0.

## Registers ($n$ bits)

| | Load | Read |
|---|:-:|:-:|
| SISO | $n$ | $n-1$ |
| SIPO | $n$ | 0 |
| PISO | 1 | $n-1$ |
| PIPO | 1 | 0 |

## Counters

- Flip-flops: $\lceil\log_2 N\rceil$. Counting 0 to $K$: $N=K+1$.
- Ripple **up**: negative edge from $Q$, or positive edge from $\bar{Q}$. The other two count down.
- Last output: $f_{CLK}/N$. Cascade: mod $M\times N$, order changes only the duty cycle.
- Synchronous T up counter: $T_0=1$, $T_1=Q_0$, $T_2=Q_1Q_0$.
- Clear at $N$ (asynchronous) or at $N-1$ (synchronous).

| $n$ flip-flops | Mod | Unused | First input |
|---|:-:|:-:|:-:|
| Ring | $n$ | $2^n-n$ | $Q_{n-1}$ |
| Johnson | $2n$ | $2^n-2n$ | $\bar{Q}_{n-1}$ |
| Binary | $2^n$ | 0 | – |

- Self-starting: every state reaches the loop. Free-running: all $2^n$ states in the loop.
- Repeated value ($r$ times) in the output: add $\lceil\log_2 r\rceil$ flip-flops.

## Timing

- Synchronous counter: $T\ge t_{FF}+t_{comb}$
- Ripple counter: $T\ge n\,t_{FF}+t_{comb}$
- With setup: $T\ge t_{cq}+t_{comb(max)}+t_{su}$
- Hold: $t_{cq(min)}+t_{comb(min)}\ge t_h$, does not depend on $T$

## State machines

- Mealy: output = state + input, on arrows. Moore: output = state, inside the state.
- $k$-bit pattern: Mealy $k$ states, Moore $k+1$.
- Merge states with the same outputs and equivalent next states.

## Don't confuse

> [!WARNING]
> - **Characteristic** (inputs → next state) vs **excitation** (change → inputs)
> - **Latch** (level) vs **flip-flop** (edge)
> - **Ring** mod $n$ vs **Johnson** mod $2n$
> - **Self-starting** vs **free-running**
> - **Setup** (sets the frequency) vs **hold** (independent of frequency)
> - Synchronous circuits: compute **all** next states from the **old** state
