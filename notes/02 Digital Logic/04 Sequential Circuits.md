---
title: Sequential Circuits
---

A sequential circuit has memory. Its output depends on the present inputs **and** on what happened before. This page covers latches and flip-flops, conversions, registers, counters, clock timing and state machines (FSM).

$Q$ or $Q_n$ is the present state and $Q_{n+1}$ the next state. X or $\phi$ is a don't care.

## 1. Basics

<svg viewBox="0 0 310 140" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="85" y="12" width="130" height="44" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="150.0" y="31.5" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Combinational</text><text x="150.0" y="46.5" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">circuit</text><path d="M30 26 L85 26" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 26 L78 22 L78 30 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="52" y="20" font-size="11" text-anchor="middle" fill="#111">inputs</text><path d="M215 26 L285 26" fill="none" stroke="#111" stroke-width="1.6"/><path d="M285 26 L278 22 L278 30 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="256" y="20" font-size="11" text-anchor="middle" fill="#111">outputs</text><rect x="110" y="88" width="80" height="40" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="150.0" y="113.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Memory</text><path d="M215 44 L245 44 L245 108 L190 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M190 108 L197 112 L197 104 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M110 108 L60 108 L60 44 L85 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 44 L78 40 L78 48 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="249" y="80" font-size="10" text-anchor="start" fill="#111">next state</text><text x="56" y="80" font-size="10" text-anchor="end" fill="#111">present</text><text x="56" y="92" font-size="10" text-anchor="end" fill="#111">state</text></svg>

The memory stores the **state**. The state goes back to the input side, so it takes part in deciding the outputs and the next state.

| Combinational | Sequential |
|---|---|
| Output depends only on the present inputs | Output depends on the present inputs and the previous state |
| No memory needed | Memory needed to keep the past history |
| Faster: only gate delay | Slower: gate delay + flip-flop delay, waits for the clock |

**Synchronous sequential circuit**

- The memory elements are clocked flip-flops, and all of them use the same clock.
- An input change affects the state only when the clock is active.
- The clock period must be long enough for one flip-flop and the logic after it. Slower elements mean a lower clock frequency.

**Asynchronous sequential circuit**

- The memory elements are flip-flops without a common clock (the output of one is the clock of the next) or delay elements.
- An input change can affect the state at any time.

## 2. Latch and flip-flop

Both store **1 bit**.

- **Latch:** has no clock edge. It "latches on" to 1 or 0 as soon as SET or RESET is given. With an enable (gated latch), it follows the inputs during the whole time the enable is active.
- **Flip-flop:** samples its inputs and changes its output only at the moment fixed by the clock.

For every flip-flop you need four things:

| Tool | Question it answers |
|---|---|
| Function table | What do the inputs do? |
| Characteristic table and equation | Given inputs and $Q_n$, what is $Q_{n+1}$? |
| Excitation table | Given $Q_n$ and the wanted $Q_{n+1}$, what must the inputs be? |
| State diagram | The same as arrows between states 0 and 1 |

Logic symbols (the triangle is the clock input):

<svg viewBox="0 0 340 100" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="22" y="12" width="46" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="45.0" y="49.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="26" y="28" font-size="10" text-anchor="start" fill="#111">S</text><text x="26" y="68" font-size="10" text-anchor="start" fill="#111">R</text><text x="64" y="28" font-size="10" text-anchor="end" fill="#111">Q</text><text x="64" y="68" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M22 39.0 L30 44.0 L22 49.0" fill="none" stroke="#111" stroke-width="1.3"/><text x="45" y="94" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">SR</text><path d="M10 24 L22 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 64 L22 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M10 44 L22 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M68 24 L78 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M68 64 L78 64" fill="none" stroke="#111" stroke-width="1.6"/><rect x="104" y="12" width="46" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="127.0" y="49.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="108" y="28" font-size="10" text-anchor="start" fill="#111">J</text><text x="108" y="68" font-size="10" text-anchor="start" fill="#111">K</text><text x="146" y="28" font-size="10" text-anchor="end" fill="#111">Q</text><text x="146" y="68" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M104 39.0 L112 44.0 L104 49.0" fill="none" stroke="#111" stroke-width="1.3"/><text x="127" y="94" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">JK</text><path d="M92 24 L104 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M92 64 L104 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M92 44 L104 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 24 L160 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M150 64 L160 64" fill="none" stroke="#111" stroke-width="1.6"/><rect x="186" y="12" width="46" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="209.0" y="49.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="190" y="28" font-size="10" text-anchor="start" fill="#111">D</text><text x="228" y="28" font-size="10" text-anchor="end" fill="#111">Q</text><text x="228" y="68" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M186 39.0 L194 44.0 L186 49.0" fill="none" stroke="#111" stroke-width="1.3"/><text x="209" y="94" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">D</text><path d="M174 24 L186 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M174 44 L186 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M232 24 L242 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M232 64 L242 64" fill="none" stroke="#111" stroke-width="1.6"/><rect x="268" y="12" width="46" height="64" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="291.0" y="49.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="272" y="28" font-size="10" text-anchor="start" fill="#111">T</text><text x="310" y="28" font-size="10" text-anchor="end" fill="#111">Q</text><text x="310" y="68" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M268 39.0 L276 44.0 L268 49.0" fill="none" stroke="#111" stroke-width="1.3"/><text x="291" y="94" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">T</text><path d="M256 24 L268 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M256 44 L268 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M314 24 L324 24" fill="none" stroke="#111" stroke-width="1.6"/><path d="M314 64 L324 64" fill="none" stroke="#111" stroke-width="1.6"/></svg>

## 3. SR flip-flop

<svg viewBox="0 0 300 150" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="29" font-size="13" text-anchor="middle" fill="#111">S</text><text x="12" y="129" font-size="13" text-anchor="middle" fill="#111">R</text><text x="16" y="79" font-size="11" text-anchor="middle" fill="#111">CLK</text><path d="M20 25 L70 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 125 L70 125" fill="none" stroke="#111" stroke-width="1.6"/><path d="M32 75 L50 75" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="50" cy="75" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M50 41 L50 109" fill="none" stroke="#111" stroke-width="1.6"/><path d="M50 41 L70 41" fill="none" stroke="#111" stroke-width="1.6"/><path d="M50 109 L70 109" fill="none" stroke="#111" stroke-width="1.6"/><path d="M70 18 H88 A15 15 0 0 1 88 48 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="106.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M70 102 H88 A15 15 0 0 1 88 132 H70 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="106.6" cy="117" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M110.2 33 L165 33 L165 25 L165 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M165 25 L170 25" fill="none" stroke="#111" stroke-width="1.6"/><path d="M110.2 117 L165 117 L165 125 L170 125" fill="none" stroke="#111" stroke-width="1.6"/><path d="M170 18 H188 A15 15 0 0 1 188 48 H170 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="206.6" cy="33" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M170 102 H188 A15 15 0 0 1 188 132 H170 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="206.6" cy="117" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M210.2 33 L265 33" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210.2 117 L265 117" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="222.2" cy="33" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="222.2" cy="117" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M222.2 33 L222.2 67.0 L158 83.0 L158 109 L170 109" fill="none" stroke="#111" stroke-width="1.6"/><path d="M222.2 117 L222.2 83.0 L158 67.0 L158 41 L170 41" fill="none" stroke="#111" stroke-width="1.6"/><text x="270" y="37" font-size="12" text-anchor="start" fill="#111">Q</text><text x="270" y="121" font-size="12" text-anchor="start" fill="#111">Q'</text></svg>

Two NAND gates bring in $S$, $R$ and the clock. The two cross-coupled NAND gates store the bit. When the clock is 0, both inputs of the storing pair are 1 and the bit is held.

**Characteristic table**

| $S$ | $R$ | $Q_n$ | $Q_{n+1}$ | Mode |
|:-:|:-:|:-:|:-:|---|
| 0 | 0 | 0 | 0 | hold (latch) |
| 0 | 0 | 1 | 1 | hold (latch) |
| 0 | 1 | 0 | 0 | reset |
| 0 | 1 | 1 | 0 | reset |
| 1 | 0 | 0 | 1 | set |
| 1 | 0 | 1 | 1 | set |
| 1 | 1 | 0 | X | invalid |
| 1 | 1 | 1 | X | invalid |

$$Q_{n+1}=S+\bar{R}Q_n\qquad\text{with } SR=0$$

**Excitation table**

| $Q_n\to Q_{n+1}$ | $S$ | $R$ |
|:-:|:-:|:-:|
| $0\to0$ | 0 | X |
| $0\to1$ | 1 | 0 |
| $1\to0$ | 0 | 1 |
| $1\to1$ | X | 0 |

<svg viewBox="0 0 270 98" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M86.2 60.0 Q135.0 45.0 183.8 60.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M183.8 60.0 L174.9 61.5 L177.3 53.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="48.0" font-size="11" text-anchor="middle" fill="#111">SR = 10</text><path d="M183.8 70.0 Q135.0 85.0 86.2 70.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M86.2 70.0 L95.1 68.5 L92.7 76.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="91.0" font-size="11" text-anchor="middle" fill="#111">SR = 01</text><path d="M62 50 C50 21 90 21 79 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M78 50 L78 41 L86 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="70" y="24" font-size="11" text-anchor="middle" fill="#111">00, 01</text><path d="M192 50 C180 21 220 21 209 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M208 50 L208 41 L216 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="200" y="24" font-size="11" text-anchor="middle" fill="#111">00, 10</text><circle cx="70" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="70" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0</text><circle cx="200" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="200" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

> [!WARNING]
> $S=R=1$ is not allowed. In the NAND circuit both $Q$ and $\bar{Q}$ become 1. When the clock then goes to 0, the final state depends on which gate is faster.

## 4. JK flip-flop

It is an SR flip-flop without the invalid case: $J=K=1$ **toggles**.

<svg viewBox="0 0 320 170" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="12" y="33" font-size="13" text-anchor="middle" fill="#111">J</text><text x="12" y="145" font-size="13" text-anchor="middle" fill="#111">K</text><text x="16" y="89" font-size="11" text-anchor="middle" fill="#111">CLK</text><path d="M20 29 L75 29" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 141 L75 141" fill="none" stroke="#111" stroke-width="1.6"/><path d="M32 85 L55 85" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="55" cy="85" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M55 40 L55 130" fill="none" stroke="#111" stroke-width="1.6"/><path d="M55 40 L75 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M55 130 L75 130" fill="none" stroke="#111" stroke-width="1.6"/><path d="M75 23 H93 A17 17 0 0 1 93 57 H75 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="113.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M75 113 H93 A17 17 0 0 1 93 147 H75 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="113.6" cy="130" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M117.2 40 L170 40 L170 32 L175 32" fill="none" stroke="#111" stroke-width="1.6"/><path d="M117.2 130 L170 130 L170 138 L175 138" fill="none" stroke="#111" stroke-width="1.6"/><path d="M175 25 H193 A15 15 0 0 1 193 55 H175 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="211.6" cy="40" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M175 115 H193 A15 15 0 0 1 193 145 H175 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><circle cx="211.6" cy="130" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M215.2 40 L280 40" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215.2 130 L280 130" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="227.2" cy="40" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="227.2" cy="130" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M227.2 40 L227.2 77.0 L163 93.0 L163 122 L175 122" fill="none" stroke="#111" stroke-width="1.6"/><path d="M227.2 130 L227.2 93.0 L163 77.0 L163 48 L175 48" fill="none" stroke="#111" stroke-width="1.6"/><text x="285" y="44" font-size="12" text-anchor="start" fill="#111">Q</text><text x="285" y="134" font-size="12" text-anchor="start" fill="#111">Q'</text><circle cx="258" cy="40" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="268" cy="130" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M268 130 L268 8 L65 8 L65 51 L75 51" fill="none" stroke="#111" stroke-width="1.6"/><path d="M258 40 L258 162 L65 162 L65 119 L75 119" fill="none" stroke="#111" stroke-width="1.6"/></svg>

$\bar{Q}$ is fed back to the $J$ gate and $Q$ to the $K$ gate. So only the useful gate can act: set when $Q=0$, reset when $Q=1$.

**Function table**

| $J$ | $K$ | $Q_{n+1}$ | Mode |
|:-:|:-:|:-:|---|
| 0 | 0 | $Q_n$ | hold |
| 0 | 1 | 0 | reset |
| 1 | 0 | 1 | set |
| 1 | 1 | $\bar{Q_n}$ | toggle |

**Characteristic table**

| $J$ | $K$ | $Q_n$ | $Q_{n+1}$ |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

<svg viewBox="0 0 250 150" width="250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="136.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Next state of JK</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">JK</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="50" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="50" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 56 L228 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L228 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 56 L182 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 56 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="157.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="203.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="65.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="203.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M140.0 60.0 L224.0 60.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M224.0 60.0 L224.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M224.0 90.0 L140.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M140.0 90.0 L140.0 60.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M37 100.2 L83.8 100.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M83.8 100.2 L83.8 125.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M83.8 125.8 L37 125.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M188.2 100.2 L235 100.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M235 125.8 L188.2 125.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M188.2 125.8 L188.2 100.2" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

The K-map has 2 prime implicants, both essential:

$$Q_{n+1}=J\bar{Q_n}+\bar{K}Q_n$$

**Excitation table**

| $Q_n\to Q_{n+1}$ | $J$ | $K$ |
|:-:|:-:|:-:|
| $0\to0$ | 0 | X |
| $0\to1$ | 1 | X |
| $1\to0$ | X | 1 |
| $1\to1$ | X | 0 |

<svg viewBox="0 0 270 98" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M86.2 60.0 Q135.0 45.0 183.8 60.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M183.8 60.0 L174.9 61.5 L177.3 53.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="48.0" font-size="11" text-anchor="middle" fill="#111">JK = 10, 11</text><path d="M183.8 70.0 Q135.0 85.0 86.2 70.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M86.2 70.0 L95.1 68.5 L92.7 76.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="91.0" font-size="11" text-anchor="middle" fill="#111">JK = 01, 11</text><path d="M62 50 C50 21 90 21 79 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M78 50 L78 41 L86 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="70" y="24" font-size="11" text-anchor="middle" fill="#111">00, 01</text><path d="M192 50 C180 21 220 21 209 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M208 50 L208 41 L216 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="200" y="24" font-size="11" text-anchor="middle" fill="#111">00, 10</text><circle cx="70" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="70" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0</text><circle cx="200" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="200" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

> [!TIP]
> When $Q=0$ only $J$ matters and $J=Q_{n+1}$. When $Q=1$ only $K$ matters and $K=\bar{Q}_{n+1}$. JK has the most don't cares, so it usually needs the least logic.

## 5. D flip-flop

One input $D$ (data). The next state is simply $D$. It is made from a JK (or SR) flip-flop with an inverter between the two inputs: $J=D$, $K=\bar{D}$.

**Function table:** $D=0$ gives $Q_{n+1}=0$, $D=1$ gives $Q_{n+1}=1$.

| $D$ | $Q_n$ | $Q_{n+1}$ |
|:-:|:-:|:-:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

$$Q_{n+1}=D\bar{Q_n}+DQ_n$$

$$Q_{n+1}=D(\bar{Q_n}+Q_n)=D$$

**Excitation:** $D=Q_{n+1}$. So $0\to0$: 0, $0\to1$: 1, $1\to0$: 0, $1\to1$: 1.

<svg viewBox="0 0 270 98" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M86.2 60.0 Q135.0 45.0 183.8 60.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M183.8 60.0 L174.9 61.5 L177.3 53.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="48.0" font-size="11" text-anchor="middle" fill="#111">D = 1</text><path d="M183.8 70.0 Q135.0 85.0 86.2 70.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M86.2 70.0 L95.1 68.5 L92.7 76.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="91.0" font-size="11" text-anchor="middle" fill="#111">D = 0</text><path d="M62 50 C50 21 90 21 79 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M78 50 L78 41 L86 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="70" y="24" font-size="11" text-anchor="middle" fill="#111">D = 0</text><path d="M192 50 C180 21 220 21 209 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M208 50 L208 41 L216 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="200" y="24" font-size="11" text-anchor="middle" fill="#111">D = 1</text><circle cx="70" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="70" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0</text><circle cx="200" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="200" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

## 6. T flip-flop

One input $T$ (toggle). $T=1$: the state changes at every clock pulse. $T=0$: it stays. It is made from a JK flip-flop by joining the inputs: $J=K=T$.

<svg viewBox="0 0 340 120" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="29" font-size="13" text-anchor="middle" fill="#111">D</text><path d="M16 25 L80 25" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="32" cy="25" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M32 25 L32 75 L42 75" fill="none" stroke="#111" stroke-width="1.6"/><path d="M42 65 L60 75 L42 85 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="63.6" cy="75" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M67.2 75 L80 75" fill="none" stroke="#111" stroke-width="1.6"/><rect x="80" y="15" width="50" height="70" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="105.0" y="55.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="84" y="29" font-size="10" text-anchor="start" fill="#111">J</text><text x="84" y="79" font-size="10" text-anchor="start" fill="#111">K</text><text x="126" y="29" font-size="10" text-anchor="end" fill="#111">Q</text><text x="126" y="79" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M80 45.0 L88 50.0 L80 55.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M130 25 L145 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="105" y="106" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">D flip-flop</text><text x="190" y="54" font-size="13" text-anchor="middle" fill="#111">T</text><path d="M198 50 L215 50" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="215" cy="50" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M250 25 L215 25 L215 75 L250 75" fill="none" stroke="#111" stroke-width="1.6"/><rect x="250" y="15" width="50" height="70" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="275.0" y="55.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="254" y="29" font-size="10" text-anchor="start" fill="#111">J</text><text x="254" y="79" font-size="10" text-anchor="start" fill="#111">K</text><text x="296" y="29" font-size="10" text-anchor="end" fill="#111">Q</text><text x="296" y="79" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M250 45.0 L258 50.0 L250 55.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M300 25 L315 25" fill="none" stroke="#111" stroke-width="1.6"/><text x="275" y="106" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">T flip-flop</text></svg>

**Function table:** $T=0$ gives $Q_{n+1}=Q_n$, $T=1$ gives $Q_{n+1}=\bar{Q_n}$.

| Clock | $T$ | $Q_n$ | $Q_{n+1}$ | Mode |
|:-:|:-:|:-:|:-:|---|
| ↑ | 0 | 0 | 0 | no change |
| ↑ | 0 | 1 | 1 | no change |
| ↑ | 1 | 0 | 1 | toggle |
| ↑ | 1 | 1 | 0 | toggle |
| no edge | X | 0 | 0 | no change |
| no edge | X | 1 | 1 | no change |

$$Q_{n+1}=\bar{T}Q_n+T\bar{Q_n}=T\oplus Q_n$$

**Excitation:** $T=Q_n\oplus Q_{n+1}$. So $0\to0$: 0, $0\to1$: 1, $1\to0$: 1, $1\to1$: 0.

<svg viewBox="0 0 270 98" width="270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M86.2 60.0 Q135.0 45.0 183.8 60.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M183.8 60.0 L174.9 61.5 L177.3 53.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="48.0" font-size="11" text-anchor="middle" fill="#111">T = 1</text><path d="M183.8 70.0 Q135.0 85.0 86.2 70.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M86.2 70.0 L95.1 68.5 L92.7 76.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="135.0" y="91.0" font-size="11" text-anchor="middle" fill="#111">T = 1</text><path d="M62 50 C50 21 90 21 79 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M78 50 L78 41 L86 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="70" y="24" font-size="11" text-anchor="middle" fill="#111">T = 0</text><path d="M192 50 C180 21 220 21 209 48" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M208 50 L208 41 L216 44 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="200" y="24" font-size="11" text-anchor="middle" fill="#111">T = 0</text><circle cx="70" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="70" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0</text><circle cx="200" cy="65" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="200" y="69" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1</text></svg>

### All excitation tables together

| $Q_n\to Q_{n+1}$ | $S\,R$ | $J\,K$ | $D$ | $T$ |
|:-:|:-:|:-:|:-:|:-:|
| $0\to0$ | 0 X | 0 X | 0 | 0 |
| $0\to1$ | 1 0 | 1 X | 1 | 1 |
| $1\to0$ | 0 1 | X 1 | 0 | 1 |
| $1\to1$ | X 0 | X 0 | 1 | 0 |

## 7. Triggering

A **trigger** is the short change of the control (clock) signal that makes the latch or flip-flop switch. Giving that signal is called **triggering**.

<svg viewBox="0 0 330 250" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="20" y="14" font-size="12" text-anchor="start" fill="#111">positive level: active while CLK = 1</text><path d="M20 48 L45 48 L45 24 L80 24 L80 48 L115 48 L115 24 L150 24 L150 48 L185 48 L185 24 L220 24 L220 48 L255 48 L255 24 L290 24 L290 48 L320 48" fill="none" stroke="#5f6368" stroke-width="2.2"/><path d="M45 24 L80 24" fill="none" stroke="#c5221f" stroke-width="5"/><path d="M115 24 L150 24" fill="none" stroke="#c5221f" stroke-width="5"/><path d="M185 24 L220 24" fill="none" stroke="#c5221f" stroke-width="5"/><path d="M255 24 L290 24" fill="none" stroke="#c5221f" stroke-width="5"/><text x="20" y="76" font-size="12" text-anchor="start" fill="#111">negative level: active while CLK = 0</text><path d="M20 110 L45 110 L45 86 L80 86 L80 110 L115 110 L115 86 L150 86 L150 110 L185 110 L185 86 L220 86 L220 110 L255 110 L255 86 L290 86 L290 110 L320 110" fill="none" stroke="#5f6368" stroke-width="2.2"/><path d="M80 110 L115 110" fill="none" stroke="#c5221f" stroke-width="5"/><path d="M150 110 L185 110" fill="none" stroke="#c5221f" stroke-width="5"/><path d="M220 110 L255 110" fill="none" stroke="#c5221f" stroke-width="5"/><path d="M290 110 L320 110" fill="none" stroke="#c5221f" stroke-width="5"/><text x="20" y="138" font-size="12" text-anchor="start" fill="#111">positive edge: active only at 0 → 1</text><path d="M20 172 L45 172 L45 148 L80 148 L80 172 L115 172 L115 148 L150 148 L150 172 L185 172 L185 148 L220 148 L220 172 L255 172 L255 148 L290 148 L290 172 L320 172" fill="none" stroke="#5f6368" stroke-width="2.2"/><path d="M45 154 L39 165 L51 165 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><path d="M115 154 L109 165 L121 165 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><path d="M185 154 L179 165 L191 165 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><path d="M255 154 L249 165 L261 165 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="20" y="200" font-size="12" text-anchor="start" fill="#111">negative edge: active only at 1 → 0</text><path d="M20 234 L45 234 L45 210 L80 210 L80 234 L115 234 L115 210 L150 210 L150 234 L185 234 L185 210 L220 210 L220 234 L255 234 L255 210 L290 210 L290 234 L320 234" fill="none" stroke="#5f6368" stroke-width="2.2"/><path d="M80 228 L74 217 L86 217 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><path d="M150 228 L144 217 L156 217 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><path d="M220 228 L214 217 L226 217 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><path d="M290 228 L284 217 L296 217 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/></svg>

- **Level triggering:** the inputs act during the whole time the clock is at its active level (high for positive, low for negative).
- **Edge triggering:** only the inputs present at the clock edge count: $0\to1$ (positive or rising) or $1\to0$ (negative or falling).

In symbols, the triangle on the clock input means edge triggered. A bubble in front of it means negative edge.

## 8. Race-around condition

It happens in a **level-triggered JK** flip-flop with $J=K=1$. The output toggles, comes back through the feedback and toggles again, as long as the clock stays high. At the end of the pulse the state is uncertain.

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="8" y="40" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M45 42 L75 42 L75 20 L165 20 L165 42 L225 42 L225 20 L315 20 L315 42 L325 42" fill="none" stroke="#5f6368" stroke-width="2.2"/><text x="8" y="64" font-size="11" text-anchor="start" fill="#111">J = K = 1</text><text x="8" y="102" font-size="12" text-anchor="start" fill="#111">Q</text><path d="M45 104 L89 104 L89 82 L103 82 L103 104 L117 104 L117 82 L131 82 L131 104 L145 104 L145 82 L159 82 L159 104 L239 104 L239 82 L253 82 L253 104 L267 104 L267 82 L281 82 L281 104 L295 104 L295 82 L309 82 L309 104 L325 104" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="120" y="122" font-size="11" text-anchor="middle" fill="#c5221f">toggles again and again</text></svg>

It occurs when the clock pulse width $t_p$ is longer than the flip-flop delay $t_{FF}$ ($J=K=1$, level triggering). **Ways to avoid it:**

1. Use an **edge-triggered** JK flip-flop.
2. Use a **master–slave** JK flip-flop.

**Preset and clear:** flip-flops often have two more inputs that act without the clock. Preset makes $Q=1$ and Clear makes $Q=0$. In the NAND circuit, Preset is an extra input of the storing gate that makes $Q$, and Clear of the gate that makes $\bar{Q}$. Both are active low.

## 9. Master–slave flip-flop

Two latches in a row. The master uses the clock, the slave uses the inverted clock.

<svg viewBox="0 0 340 130" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="85" y="20" width="64" height="70" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="117.0" y="60.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="89" y="36" font-size="10" text-anchor="start" fill="#111">S</text><text x="89" y="82" font-size="10" text-anchor="start" fill="#111">R</text><text x="145" y="36" font-size="10" text-anchor="end" fill="#111">Q</text><text x="145" y="82" font-size="10" text-anchor="end" fill="#111">Q'</text><text x="117" y="59" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Master</text><rect x="215" y="20" width="64" height="70" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="247.0" y="60.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="219" y="36" font-size="10" text-anchor="start" fill="#111">S</text><text x="219" y="82" font-size="10" text-anchor="start" fill="#111">R</text><text x="275" y="36" font-size="10" text-anchor="end" fill="#111">Q</text><text x="275" y="82" font-size="10" text-anchor="end" fill="#111">Q'</text><text x="247" y="59" font-size="11" text-anchor="middle" fill="#111" font-weight="bold">Slave</text><path d="M40 32 L85 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="33" y="36" font-size="13" text-anchor="middle" fill="#111">S</text><path d="M40 78 L85 78" fill="none" stroke="#111" stroke-width="1.6"/><text x="33" y="82" font-size="13" text-anchor="middle" fill="#111">R</text><path d="M149 32 L215 32" fill="none" stroke="#111" stroke-width="1.6"/><path d="M149 78 L215 78" fill="none" stroke="#111" stroke-width="1.6"/><path d="M279 32 L305 32" fill="none" stroke="#111" stroke-width="1.6"/><text x="313" y="36" font-size="13" text-anchor="middle" fill="#111">Q</text><path d="M279 78 L305 78" fill="none" stroke="#111" stroke-width="1.6"/><text x="314" y="82" font-size="13" text-anchor="middle" fill="#111">Q'</text><text x="18" y="116" font-size="11" text-anchor="middle" fill="#111">CLK</text><path d="M34 112 L170 112" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="117" cy="112" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M117 112 L117 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M117 90 L121 97 L113 97 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M170 102 L188 112 L170 122 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="191.6" cy="112" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M195.2 112 L247 112 L247 90" fill="none" stroke="#111" stroke-width="1.6"/><path d="M247 90 L251 97 L243 97 Z" fill="#111" stroke="#111" stroke-width="1"/></svg>

- Clock = 1: the master follows $S,R$. The slave is closed, so $Q$ does not change.
- Clock = 0: the master is closed. The slave copies the master to $Q$.

The two are never open together, so an output change cannot run round the loop. The output changes once for each clock pulse, when the clock falls.

The truth table is the same as for the edge-triggered SR flip-flop; only the clocking is different:

| $S$ | $R$ | Output after one full pulse | |
|:-:|:-:|:-:|---|
| 0 | 0 | previous state | hold |
| 0 | 1 | 0 | reset |
| 1 | 0 | 1 | set |
| 1 | 1 | X | invalid |

## 10. Converting one flip-flop into another

<svg viewBox="0 0 320 110" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="8" width="215" height="92" fill="none" stroke="#c5221f" stroke-width="1.5" stroke-dasharray="5 4"/><rect x="65" y="24" width="86" height="54" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="108.0" y="48.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Logic</text><text x="108.0" y="63.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">(find this)</text><rect x="190" y="24" width="60" height="54" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="220.0" y="48.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Given</text><text x="220.0" y="63.5" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FF</text><path d="M20 38 L65 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M20 60 L65 60" fill="none" stroke="#111" stroke-width="1.6"/><text x="24" y="30" font-size="11" text-anchor="middle" fill="#111">new</text><text x="24" y="78" font-size="11" text-anchor="middle" fill="#111">inputs</text><path d="M151 38 L190 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M190 38 L183 34 L183 42 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M151 60 L190 60" fill="none" stroke="#111" stroke-width="1.6"/><path d="M190 60 L183 56 L183 64 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M250 38 L290 38" fill="none" stroke="#111" stroke-width="1.6"/><text x="300" y="42" font-size="13" text-anchor="middle" fill="#111">Q</text><circle cx="258" cy="38" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M258 38 L258 92 L108 92 L108 78" fill="none" stroke="#111" stroke-width="1.6"/></svg>

1. Write the **characteristic** table of the flip-flop you **want**.
2. Beside each $Q_n\to Q_{n+1}$ write the inputs from the **excitation** table of the flip-flop you **have**.
3. Find the expression of those inputs (K-map) in terms of the new inputs and $Q_n$, and draw it.

### SR to JK

| $J$ | $K$ | $Q_n$ | $Q_{n+1}$ | $S$ | $R$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 | X |
| 0 | 0 | 1 | 1 | X | 0 |
| 0 | 1 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | X | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |

<svg viewBox="0 0 250 310" width="250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="136.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">S</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">KQ</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">J</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="50" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="50" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 56 L228 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L228 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 56 L182 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 56 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="111.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="65.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="111.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="203.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M37 98.0 L86.0 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 98.0 L86.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 128.0 L37 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 98.0 L235 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M235 128.0 L186.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M186.0 128.0 L186.0 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="136.0" y="169" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">R</text><path d="M18 187 L44 211" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="191" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">KQ</text><text x="16" y="208" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">J</text><text x="67.0" y="205" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="205" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="205" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="205" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="235.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="273.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 211 L228 211" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 249 L228 249" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 287 L228 287" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 211 L44 287" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 211 L90 287" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 211 L136 287" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 211 L182 287" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 211 L228 287" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="235.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="157.0" y="235.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="203.0" y="235.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="157.0" y="273.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M140.0 215.0 L178.0 215.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M178.0 215.0 L178.0 283.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M178.0 283.0 L140.0 283.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M140.0 283.0 L140.0 215.0" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

$$S=J\bar{Q_n}\qquad R=KQ_n$$

<svg viewBox="0 0 310 150" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="170" y="30" width="60" height="86" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="200.0" y="78.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="174" y="48" font-size="10" text-anchor="start" fill="#111">S</text><text x="174" y="106" font-size="10" text-anchor="start" fill="#111">R</text><text x="226" y="48" font-size="10" text-anchor="end" fill="#111">Q</text><text x="226" y="106" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M170 68.0 L178 73.0 L170 78.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M95 29 H113 A15 15 0 0 1 113 59 H95 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M128 44 L170 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M95 87 H113 A15 15 0 0 1 113 117 H95 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M128 102 L170 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 44 L285 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 102 L285 102" fill="none" stroke="#111" stroke-width="1.6"/><text x="292" y="48" font-size="12" text-anchor="start" fill="#111">Q</text><text x="290" y="106" font-size="12" text-anchor="start" fill="#111">Q'</text><circle cx="255" cy="102" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="270" cy="44" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M255 102 L255 12 L75 12 L75 36 L95 36" fill="none" stroke="#111" stroke-width="1.6"/><path d="M270 44 L270 138 L75 138 L75 110 L95 110" fill="none" stroke="#111" stroke-width="1.6"/><text x="30" y="56" font-size="13" text-anchor="middle" fill="#111">J</text><path d="M38 52 L95 52" fill="none" stroke="#111" stroke-width="1.6"/><text x="30" y="98" font-size="13" text-anchor="middle" fill="#111">K</text><path d="M38 94 L95 94" fill="none" stroke="#111" stroke-width="1.6"/></svg>

### SR to T

| $T$ | $Q_n$ | $Q_{n+1}$ | $S$ | $R$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | X | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 |

<svg viewBox="0 0 300 155" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="90.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">S</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">T</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">0</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">1</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 56 L136 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L136 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="111.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="65.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M48.0 98.0 L86.0 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 98.0 L86.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 128.0 L48.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 128.0 L48.0 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="240.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">R</text><path d="M168 32 L194 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="191" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q</text><text x="166" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">T</text><text x="217.0" y="50" font-size="12" text-anchor="middle" fill="#111">0</text><text x="263.0" y="50" font-size="12" text-anchor="middle" fill="#111">1</text><text x="179" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="179" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M194 56 L286 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 94 L286 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 132 L286 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 56 L194 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M240 56 L240 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M286 56 L286 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="215.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="261.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M244.0 98.0 L282.0 98.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M282.0 98.0 L282.0 128.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M282.0 128.0 L244.0 128.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M244.0 128.0 L244.0 98.0" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

$$S=T\bar{Q_n}\qquad R=TQ_n$$

<svg viewBox="0 0 310 150" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="170" y="30" width="60" height="86" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="200.0" y="78.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="174" y="48" font-size="10" text-anchor="start" fill="#111">S</text><text x="174" y="106" font-size="10" text-anchor="start" fill="#111">R</text><text x="226" y="48" font-size="10" text-anchor="end" fill="#111">Q</text><text x="226" y="106" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M170 68.0 L178 73.0 L170 78.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M95 29 H113 A15 15 0 0 1 113 59 H95 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M128 44 L170 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M95 87 H113 A15 15 0 0 1 113 117 H95 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M128 102 L170 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 44 L285 44" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 102 L285 102" fill="none" stroke="#111" stroke-width="1.6"/><text x="292" y="48" font-size="12" text-anchor="start" fill="#111">Q</text><text x="290" y="106" font-size="12" text-anchor="start" fill="#111">Q'</text><circle cx="255" cy="102" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><circle cx="270" cy="44" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M255 102 L255 12 L75 12 L75 36 L95 36" fill="none" stroke="#111" stroke-width="1.6"/><path d="M270 44 L270 138 L75 138 L75 110 L95 110" fill="none" stroke="#111" stroke-width="1.6"/><text x="22" y="77" font-size="13" text-anchor="middle" fill="#111">T</text><path d="M30 73 L50 73" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="50" cy="73" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M95 52 L50 52 L50 94 L95 94" fill="none" stroke="#111" stroke-width="1.6"/></svg>

### JK to D

| $D$ | $Q_n$ | $Q_{n+1}$ | $J$ | $K$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 0 | X | 1 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 1 | X | 0 |

<svg viewBox="0 0 300 155" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="90.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">J</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">D</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">0</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">1</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 56 L136 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L136 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="111.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="65.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="111.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><path d="M48.0 98.0 L132.0 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 98.0 L132.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 128.0 L48.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 128.0 L48.0 98.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="240.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">K</text><path d="M168 32 L194 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="191" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q</text><text x="166" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">D</text><text x="217.0" y="50" font-size="12" text-anchor="middle" fill="#111">0</text><text x="263.0" y="50" font-size="12" text-anchor="middle" fill="#111">1</text><text x="179" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="179" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M194 56 L286 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 94 L286 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 132 L286 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 56 L194 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M240 56 L240 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M286 56 L286 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="215.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="261.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="215.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><path d="M198.0 60.0 L282.0 60.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M282.0 60.0 L282.0 90.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M282.0 90.0 L198.0 90.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M198.0 90.0 L198.0 60.0" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

$$J=D\qquad K=\bar{D}$$

The circuit is the D flip-flop drawn in section 6.

### A new flip-flop from T

**Question:** a new flip-flop has the inputs $x_1,x_2$ and the characteristic equation $Q_{n+1}=\bar{x_1}\bar{Q}+\bar{x_2}Q$. Build it from a T flip-flop.

For a T flip-flop, $T=Q\oplus Q_{n+1}$.

| $x_1$ | $x_2$ | $Q$ | $Q_{n+1}$ | $T$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 |

<svg viewBox="0 0 250 150" width="250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="136.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">T</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">x1x2</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">00</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">01</text><text x="159.0" y="50" font-size="12" text-anchor="middle" fill="#111">11</text><text x="205.0" y="50" font-size="12" text-anchor="middle" fill="#111">10</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 56 L228 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L228 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M182 56 L182 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M228 56 L228 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="111.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="111.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="157.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M48.0 60.0 L132.0 60.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 60.0 L132.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M132.0 90.0 L48.0 90.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 90.0 L48.0 60.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M96.2 100.2 L175.8 100.2" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M175.8 100.2 L175.8 125.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M175.8 125.8 L96.2 125.8" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M96.2 125.8 L96.2 100.2" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

$$T=\bar{x_1}\bar{Q}+x_2Q$$

<svg viewBox="0 0 335 150" width="335" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="10" y="42" font-size="13" text-anchor="middle" fill="#111">x1</text><path d="M18 38 L32 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M32 28 L50 38 L32 48 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="53.6" cy="38" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M57.2 38 L80 38" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 22 L66 22 L66 8 L272 8 L272 102" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="272" cy="102" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M80 15 H98 A15 15 0 0 1 98 45 H80 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M113 30 L130 30 L130 56 L142 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="10" y="90" font-size="13" text-anchor="middle" fill="#111">x2</text><path d="M18 86 L80 86" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 102 L66 102 L66 140 L288 140 L288 64" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="288" cy="64" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M80 79 H98 A15 15 0 0 1 98 109 H80 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M113 94 L130 94 L130 72 L142 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M137 49 Q162 49 176 64 Q162 79 137 79 Q147 64 137 49 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M176 64 L200 64" fill="none" stroke="#111" stroke-width="1.6"/><rect x="200" y="48" width="56" height="72" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="228.0" y="89.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="204" y="68" font-size="10" text-anchor="start" fill="#111">T</text><text x="252" y="68" font-size="10" text-anchor="end" fill="#111">Q</text><text x="252" y="106" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M200 79.0 L208 84.0 L200 89.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M256 64 L305 64" fill="none" stroke="#111" stroke-width="1.6"/><path d="M256 102 L305 102" fill="none" stroke="#111" stroke-width="1.6"/><text x="311" y="68" font-size="12" text-anchor="start" fill="#111">Q</text><text x="311" y="106" font-size="12" text-anchor="start" fill="#111">Q'</text></svg>

**Shortcut without tables:** for a D flip-flop, $D$ = the characteristic equation of the wanted one. For a T flip-flop, $T$ = that equation $\oplus\,Q$. For JK, write the equation as $J\bar{Q}+\bar{K}Q$ and compare.

### All conversions

| Have → want | Inputs to connect |
|---|---|
| SR → JK | $S=J\bar{Q}$, $R=KQ$ |
| SR → D | $S=D$, $R=\bar{D}$ |
| SR → T | $S=T\bar{Q}$, $R=TQ$ |
| JK → SR | $J=S$, $K=R$ |
| JK → D | $J=D$, $K=\bar{D}$ |
| JK → T | $J=K=T$ |
| D → SR | $D=S+\bar{R}Q$ |
| D → JK | $D=J\bar{Q}+\bar{K}Q$ |
| D → T | $D=T\oplus Q$ |
| T → SR | $T=S\bar{Q}+RQ$ |
| T → JK | $T=J\bar{Q}+KQ$ |
| T → D | $T=D\oplus Q$ |

## 11. Registers

A flip-flop is a 1-bit register. An **$n$-bit register** is a group of $n$ flip-flops with a common clock. Its size is the number of bits it can hold. Putting data into it is called **loading**, which can be serial (one bit per clock) or parallel (all bits at once).

A **shift register** passes the bits from each flip-flop to the next at every clock pulse.

### SISO: serial in, serial out

$D_1$ takes the serial data, $Q_1$ goes to $D_2$, $Q_2$ to $D_3$, $Q_3$ to $D_4$, and $Q_4$ is the output. At every active edge a new bit enters the first flip-flop, each stored bit moves one place, and the last bit goes out.

<svg viewBox="0 0 340 140" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="52" y="34" width="46" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="75.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="56" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="94" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M52 60.0 L60 65.0 L52 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M52 65.0 L40 65.0 L40 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="122" y="34" width="46" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="145.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="126" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="164" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M122 60.0 L130 65.0 L122 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M122 65.0 L110 65.0 L110 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="110" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="192" y="34" width="46" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="215.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="196" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="234" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M192 60.0 L200 65.0 L192 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M192 65.0 L180 65.0 L180 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="180" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="262" y="34" width="46" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="285.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="266" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="304" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M262 60.0 L270 65.0 L262 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M262 65.0 L250 65.0 L250 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="250" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M18 114 L250 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="128" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M14 46 L52 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="4" y="40" font-size="11" text-anchor="start" fill="#111">in</text><path d="M98 46 L122 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M168 46 L192 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M238 46 L262 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M308 46 L326 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="330" y="62" font-size="11" text-anchor="end" fill="#111">out</text><circle cx="106" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M106 46 L106 18" fill="none" stroke="#111" stroke-width="1.6"/><text x="106" y="12" font-size="11" text-anchor="middle" fill="#111">Q1</text><circle cx="176" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M176 46 L176 18" fill="none" stroke="#111" stroke-width="1.6"/><text x="176" y="12" font-size="11" text-anchor="middle" fill="#111">Q2</text><circle cx="246" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M246 46 L246 18" fill="none" stroke="#111" stroke-width="1.6"/><text x="246" y="12" font-size="11" text-anchor="middle" fill="#111">Q3</text><circle cx="316" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M316 46 L316 18" fill="none" stroke="#111" stroke-width="1.6"/><text x="316" y="12" font-size="11" text-anchor="middle" fill="#111">Q4</text></svg>

(The taps $Q_1$ to $Q_4$ at the top are used only for parallel output.)

With JK flip-flops: the first stage gets the data on $J$ and its inverse on $K$. After that $Q\to J$ and $\bar{Q}\to K$.

<svg viewBox="0 0 350 145" width="350" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="70" y="34" width="46" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="93.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="74" y="50" font-size="10" text-anchor="start" fill="#111">J</text><text x="74" y="88" font-size="10" text-anchor="start" fill="#111">K</text><text x="112" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><text x="112" y="88" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M70 60.0 L78 65.0 L70 70.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="66.4" cy="65.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M62.8 65.0 L58 65.0 L58 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="58" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="138" y="34" width="46" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="161.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="142" y="50" font-size="10" text-anchor="start" fill="#111">J</text><text x="142" y="88" font-size="10" text-anchor="start" fill="#111">K</text><text x="180" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><text x="180" y="88" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M138 60.0 L146 65.0 L138 70.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="134.4" cy="65.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M130.8 65.0 L126 65.0 L126 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="126" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="206" y="34" width="46" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="229.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="210" y="50" font-size="10" text-anchor="start" fill="#111">J</text><text x="210" y="88" font-size="10" text-anchor="start" fill="#111">K</text><text x="248" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><text x="248" y="88" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M206 60.0 L214 65.0 L206 70.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="202.4" cy="65.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M198.8 65.0 L194 65.0 L194 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="194" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="274" y="34" width="46" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="297.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="278" y="50" font-size="10" text-anchor="start" fill="#111">J</text><text x="278" y="88" font-size="10" text-anchor="start" fill="#111">K</text><text x="316" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><text x="316" y="88" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M274 60.0 L282 65.0 L274 70.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="270.4" cy="65.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M266.8 65.0 L262 65.0 L262 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="262" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M36 114 L262 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="36" y="128" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M10 46 L70 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="4" y="40" font-size="11" text-anchor="start" fill="#111">in</text><circle cx="20" cy="46" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M20 46 L20 84 L26 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M26 74 L44 84 L26 94 Z" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><circle cx="47.6" cy="84" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M51.2 84 L70 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 46 L138 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M116 84 L138 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M184 46 L206 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M184 84 L206 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M252 46 L274 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M252 84 L274 84" fill="none" stroke="#111" stroke-width="1.6"/><path d="M320 46 L338 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="342" y="40" font-size="11" text-anchor="end" fill="#111">out</text></svg>

### SIPO: serial in, parallel out

The same circuit, with all the $Q$ outputs brought out. After the bits have been shifted in, all of them are available **together**. A SIPO register works as SISO if only the last $Q$ is used. The symbol is written SRG 4 for a 4-bit shift register.

### PIPO: parallel in, parallel out

Each flip-flop has its own data input and output. One clock pulse loads all bits, and they appear at the outputs immediately after the edge. The flip-flops are not connected to each other, so nothing is shifted.

<svg viewBox="0 0 340 165" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="52" y="34" width="46" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="75.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="56" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="94" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M52 60.0 L60 65.0 L52 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M52 65.0 L40 65.0 L40 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="122" y="34" width="46" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="145.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="126" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="164" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M122 60.0 L130 65.0 L122 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M122 65.0 L110 65.0 L110 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="110" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="192" y="34" width="46" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="215.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="196" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="234" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M192 60.0 L200 65.0 L192 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M192 65.0 L180 65.0 L180 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="180" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="262" y="34" width="46" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="285.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="266" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="304" y="50" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M262 60.0 L270 65.0 L262 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M262 65.0 L250 65.0 L250 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="250" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M18 114 L250 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="18" y="128" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M46 14 L46 46 L52 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="46" y="10" font-size="11" text-anchor="middle" fill="#111">A</text><path d="M98 46 L104 46 L104 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="104" y="145" font-size="11" text-anchor="middle" fill="#111">QA</text><path d="M116 14 L116 46 L122 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="116" y="10" font-size="11" text-anchor="middle" fill="#111">B</text><path d="M168 46 L174 46 L174 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="174" y="145" font-size="11" text-anchor="middle" fill="#111">QB</text><path d="M186 14 L186 46 L192 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="186" y="10" font-size="11" text-anchor="middle" fill="#111">C</text><path d="M238 46 L244 46 L244 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="244" y="145" font-size="11" text-anchor="middle" fill="#111">QC</text><path d="M256 14 L256 46 L262 46" fill="none" stroke="#111" stroke-width="1.6"/><text x="256" y="10" font-size="11" text-anchor="middle" fill="#111">D</text><path d="M308 46 L314 46 L314 132" fill="none" stroke="#111" stroke-width="1.6"/><text x="314" y="145" font-size="11" text-anchor="middle" fill="#111">QD</text></svg>

### Clock pulses needed for $n$ bits

| Type | To load | To read |
|---|:-:|:-:|
| SISO | $n$ | $n-1$ more |
| SIPO | $n$ | 0 |
| PISO | 1 | $n-1$ |
| PIPO | 1 | 0 |

## 12. Counters: introduction

A **counter** is a group of flip-flops whose state changes in a fixed order with the clock pulses. In a binary counter the state is the number of pulses received so far, in binary. The **modulus** (mod) is the number of different states in the loop.

| Asynchronous (ripple) | Synchronous |
|---|---|
| Output of one stage is the clock of the next | All flip-flops get the same clock |
| Flip-flops do not change together | Flip-flops change together |
| Slower: delays add up | Faster |
| Little hardware, usually T flip-flops with $T=1$ | More logic gates |
| Wrong values for a short time, hard to decode | Good for decoding |

## 13. Designing a synchronous counter

1. **Number of flip-flops $n$:** the smallest $n$ with $N\le2^n$, that is $n=\lceil\log_2 N\rceil$, for $N$ states.
2. **State diagram** with all states, also the unused ones, and then the **state table**.
3. **Choose the flip-flop** and replace every $Q\to Q_{next}$ by its excitation inputs.
4. **Minimize** each input with a K-map and draw the circuit.

<svg viewBox="0 0 330 150" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="95" y="8" width="150" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="170.0" y="30.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Next-state logic</text><rect x="60" y="72" width="60" height="40" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="90.0" y="97.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FF0</text><path d="M95 25 L80 25 L80 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M80 72 L76 65 L84 65 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M106 72 L106 56" fill="none" stroke="#111" stroke-width="1.6"/><path d="M90 112 L90 130" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="90" cy="130" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="150" y="72" width="60" height="40" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="180.0" y="97.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FF1</text><path d="M170 42 L170 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M170 72 L166 65 L174 65 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M196 72 L196 56" fill="none" stroke="#111" stroke-width="1.6"/><path d="M180 112 L180 130" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="180" cy="130" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><rect x="240" y="72" width="60" height="40" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="270.0" y="97.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">FF n–1</text><path d="M245 25 L260 25 L260 72" fill="none" stroke="#111" stroke-width="1.6"/><path d="M260 72 L256 65 L264 65 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M286 72 L286 56" fill="none" stroke="#111" stroke-width="1.6"/><path d="M270 112 L270 130" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="270" cy="130" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M106 56 L286 56" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="196" cy="56" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M215 56 L215 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M215 42 L219 49 L211 49 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M30 130 L270 130" fill="none" stroke="#111" stroke-width="1.6"/><text x="6" y="134" font-size="11" text-anchor="start" fill="#111">CLK</text></svg>

### Example with T flip-flops

**Question:** design a synchronous counter with T flip-flops that repeats $Q_1Q_0$: $00\to01\to11\to10\to00$ (Gray code).

4 states, so $\lceil\log_2 4\rceil=2$ flip-flops.

<svg viewBox="0 0 170 160" width="170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M99.6 33.6 Q119.6 45.4 131.4 65.4" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M131.4 65.4 L123.8 60.5 L130.7 56.4 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M131.4 94.6 Q119.6 114.6 99.6 126.4" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M99.6 126.4 L104.5 118.8 L108.6 125.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M70.4 126.4 Q50.4 114.6 38.6 94.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M38.6 94.6 L46.2 99.5 L39.3 103.6 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M38.6 65.4 Q50.4 45.4 70.4 33.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M70.4 33.6 L65.5 41.2 L61.4 34.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="85.0" cy="25.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="85.0" y="29.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">00</text><circle cx="140.0" cy="80.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="140.0" y="84.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">01</text><circle cx="85.0" cy="135.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="85.0" y="139.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">11</text><circle cx="30.0" cy="80.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="30.0" y="84.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">10</text></svg>

| $Q_1$ | $Q_0$ | $Q_{1N}$ | $Q_{0N}$ | $T_1$ | $T_0$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 |

$$T_1=\bar{Q_1}Q_0+Q_1\bar{Q_0}=Q_1\oplus Q_0$$

$$T_0=\bar{Q_1}\bar{Q_0}+Q_1Q_0=Q_1\odot Q_0$$

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="70" y="40" width="58" height="72" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="99.0" y="81.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="74" y="58" font-size="10" text-anchor="start" fill="#111">T0</text><text x="124" y="58" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="124" y="102" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M70 71.0 L78 76.0 L70 81.0" fill="none" stroke="#111" stroke-width="1.3"/><rect x="240" y="40" width="58" height="72" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="269.0" y="81.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="244" y="58" font-size="10" text-anchor="start" fill="#111">T1</text><text x="294" y="58" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="294" y="102" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M240 71.0 L248 76.0 L240 81.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M21 39 Q46 39 60 54 Q46 69 21 69 Q31 54 21 39 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M15 39 Q25 54 15 69" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="63.6" cy="54" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M67.2 54 L70 54" fill="none" stroke="#111" stroke-width="1.6"/><path d="M175 39 Q200 39 214 54 Q200 69 175 69 Q185 54 175 39 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><path d="M169 39 Q179 54 169 69" fill="none" stroke="#111" stroke-width="1.6"/><path d="M214 54 L240 54" fill="none" stroke="#111" stroke-width="1.6"/><path d="M128 54 L146 54 L146 46 L174 46" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="146" cy="54" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M298 54 L322 54 L322 10 L160 10 L160 62 L174 62" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="160" cy="10" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M160 10 L8 10 L8 46 L20 46" fill="none" stroke="#111" stroke-width="1.6"/><path d="M146 54 L146 22 L14 22 L14 62 L20 62" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 134 L228 134" fill="none" stroke="#111" stroke-width="1.6"/><text x="8" y="138" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M58 134 L58 76 L70 76" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="58" cy="134" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M228 134 L228 76 L240 76" fill="none" stroke="#111" stroke-width="1.6"/></svg>

### Example with an unknown flip-flop

**Question:** design a synchronous counter that repeats $Q_1Q_0$: $00\to11\to01\to10\to00$. $Q_1$ is a T flip-flop. $Q_0$ is a new "XY" flip-flop: XY = 00 gives 0, 01 holds, 10 toggles, 11 gives 1.

First write the characteristic table of the XY flip-flop from its function:

| $X$ | $Y$ | $Q$ | $Q_N$ |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Reading it backwards gives the excitation table:

| $Q\to Q_N$ | $X$ | $Y$ |
|:-:|:-:|:-:|
| $0\to0$ | 0 | X |
| $0\to1$ | 1 | X |
| $1\to0$ | X | 0 |
| $1\to1$ | X | 1 |

Then the state table:

| $Q_1$ | $Q_0$ | $Q_{1N}$ | $Q_{0N}$ | $T$ | $X$ | $Y$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 1 | 1 | 1 | 1 | X |
| 1 | 1 | 0 | 1 | 1 | X | 1 |
| 0 | 1 | 1 | 0 | 1 | X | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 | X |

<svg viewBox="0 0 300 155" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="90.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">X</text><path d="M18 32 L44 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="41" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q1</text><text x="16" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q0</text><text x="67.0" y="50" font-size="12" text-anchor="middle" fill="#111">0</text><text x="113.0" y="50" font-size="12" text-anchor="middle" fill="#111">1</text><text x="29" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="29" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M44 56 L136 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 94 L136 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 132 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M44 56 L44 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M90 56 L90 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M136 56 L136 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="65.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><text x="65.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="111.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><path d="M48.0 60.0 L86.0 60.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 60.0 L86.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M86.0 128.0 L48.0 128.0" fill="none" stroke="#c5221f" stroke-width="2"/><path d="M48.0 128.0 L48.0 60.0" fill="none" stroke="#c5221f" stroke-width="2"/><text x="240.0" y="14" font-size="13" text-anchor="middle" fill="#111" font-weight="bold">Y</text><path d="M168 32 L194 56" fill="none" stroke="#111" stroke-width="1.6"/><text x="191" y="36" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q1</text><text x="166" y="53" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Q0</text><text x="217.0" y="50" font-size="12" text-anchor="middle" fill="#111">0</text><text x="263.0" y="50" font-size="12" text-anchor="middle" fill="#111">1</text><text x="179" y="80.0" font-size="12" text-anchor="middle" fill="#111">0</text><text x="179" y="118.0" font-size="12" text-anchor="middle" fill="#111">1</text><path d="M194 56 L286 56" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 94 L286 94" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 132 L286 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M194 56 L194 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M240 56 L240 132" fill="none" stroke="#111" stroke-width="1.2"/><path d="M286 56 L286 132" fill="none" stroke="#111" stroke-width="1.2"/><text x="215.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="261.0" y="80.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">X</text><text x="261.0" y="118.0" font-size="15" text-anchor="middle" fill="#111" font-weight="bold">1</text><path d="M244.0 60.0 L282.0 60.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M282.0 60.0 L282.0 128.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M282.0 128.0 L244.0 128.0" fill="none" stroke="#1a56db" stroke-width="2"/><path d="M244.0 128.0 L244.0 60.0" fill="none" stroke="#1a56db" stroke-width="2"/></svg>

$$T=1\qquad X=\bar{Q_1}\qquad Y=Q_1$$

<svg viewBox="0 0 300 150" width="300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="60" y="20" width="64" height="78" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="92.0" y="64.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="64" y="38" font-size="10" text-anchor="start" fill="#111">T</text><text x="120" y="38" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="120" y="86" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M60 54.0 L68 59.0 L60 64.0" fill="none" stroke="#111" stroke-width="1.3"/><rect x="190" y="20" width="64" height="78" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="222.0" y="64.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="194" y="38" font-size="10" text-anchor="start" fill="#111">X</text><text x="194" y="86" font-size="10" text-anchor="start" fill="#111">Y</text><text x="250" y="38" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="250" y="86" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M190 54.0 L198 59.0 L190 64.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M40 34 L60 34" fill="none" stroke="#111" stroke-width="1.6"/><text x="32" y="38" font-size="13" text-anchor="middle" fill="#111">1</text><path d="M124 34 L136 34 L178 82 L190 82" fill="none" stroke="#111" stroke-width="1.6"/><path d="M124 82 L136 82 L178 34 L190 34" fill="none" stroke="#111" stroke-width="1.6"/><path d="M30 126 L178 126" fill="none" stroke="#111" stroke-width="1.6"/><text x="8" y="130" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M48 126 L48 59 L60 59" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="48" cy="126" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M178 126 L178 104 L184 104 L184 59 L190 59" fill="none" stroke="#111" stroke-width="1.6"/><path d="M254 34 L275 34" fill="none" stroke="#111" stroke-width="1.6"/><path d="M254 82 L275 82" fill="none" stroke="#111" stroke-width="1.6"/></svg>

> [!TIP]
> An unknown flip-flop is never a problem. Its function table gives the characteristic table, and that gives the excitation table.

## 14. Ripple (asynchronous) counters

Every stage toggles ($T=1$ or $J=K=1$). Only the first one gets the external clock.

### 2-bit up counter, positive edge

Clock of the second stage = $\bar{Q_0}$.

<svg viewBox="0 0 240 125" width="240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="56" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="82.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="60" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="104" y="40" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="104" y="82" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M56 52.0 L64 57.0 L56 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M42 36 L56 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="38" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M24 57 L56 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="2" y="61" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M108 36 L118 36 L118 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="118" y="10" font-size="11" text-anchor="middle" fill="#111">Q0</text><rect x="158" y="24" width="52" height="66" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="184.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="162" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="206" y="40" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="206" y="82" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M158 52.0 L166 57.0 L158 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M144 36 L158 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M108 78 L120 78 L120 78 L120 57 L158 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 36 L220 36 L220 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="220" y="10" font-size="11" text-anchor="middle" fill="#111">Q1</text></svg>

<svg viewBox="0 0 290 174" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="42" y="26" font-size="11" text-anchor="end" fill="#111">CLK</text><path d="M50 30 L274 30" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 30 L58.0 30 L58.0 10 L74.0 10 L74.0 30 L90.0 30 L90.0 10 L106.0 10 L106.0 30 L122.0 30 L122.0 10 L138.0 10 L138.0 30 L154.0 30 L154.0 10 L170.0 10 L170.0 30 L186.0 30 L186.0 10 L202.0 10 L202.0 30 L218.0 30 L218.0 10 L234.0 10 L234.0 30 L250.0 30 L250.0 10 L266.0 10 L266.0 30 L274 30" fill="none" stroke="#5f6368" stroke-width="2.2"/><text x="42" y="62" font-size="11" text-anchor="end" fill="#111">Q0</text><path d="M50 66 L274 66" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 66 L58.0 66 L58.0 46 L90.0 46 L90.0 66 L122.0 66 L122.0 46 L154.0 46 L154.0 66 L186.0 66 L186.0 46 L218.0 46 L218.0 66 L250.0 66 L250.0 46 L274 46" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="42" y="98" font-size="11" text-anchor="end" fill="#111">Q0'</text><path d="M50 102 L274 102" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 82 L58.0 82 L58.0 102 L90.0 102 L90.0 82 L122.0 82 L122.0 102 L154.0 102 L154.0 82 L186.0 82 L186.0 102 L218.0 102 L218.0 82 L250.0 82 L250.0 102 L274 102" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="42" y="134" font-size="11" text-anchor="end" fill="#111">Q1</text><path d="M50 138 L274 138" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 138 L90.0 138 L90.0 118 L154.0 118 L154.0 138 L218.0 138 L218.0 118 L274 118" fill="none" stroke="#b3261e" stroke-width="2.2"/><path d="M58.0 8 L58.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M90.0 8 L90.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M122.0 8 L122.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M154.0 8 L154.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M186.0 8 L186.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M218.0 8 L218.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M250.0 8 L250.0 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/></svg>

FF0 toggles at every rising edge. FF1 toggles when $\bar{Q_0}$ rises, that is when $Q_0$ falls from 1 to 0. Count: 00, 01, 10, 11, 00…

### 2-bit down counter, positive edge

Clock of the second stage = $Q_0$.

<svg viewBox="0 0 240 125" width="240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="56" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="82.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="60" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="104" y="40" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="104" y="82" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M56 52.0 L64 57.0 L56 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M42 36 L56 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="38" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M24 57 L56 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="2" y="61" font-size="11" text-anchor="start" fill="#111">CLK</text><circle cx="120" cy="36" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M120 36 L120 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="120" y="10" font-size="11" text-anchor="middle" fill="#111">Q0</text><rect x="158" y="24" width="52" height="66" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="184.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="162" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="206" y="40" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="206" y="82" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M158 52.0 L166 57.0 L158 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M144 36 L158 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M108 36 L120 36 L120 57 L120 57 L158 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 36 L220 36 L220 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="220" y="10" font-size="11" text-anchor="middle" fill="#111">Q1</text></svg>

<svg viewBox="0 0 290 138" width="290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="42" y="26" font-size="11" text-anchor="end" fill="#111">CLK</text><path d="M50 30 L274 30" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 30 L58.0 30 L58.0 10 L74.0 10 L74.0 30 L90.0 30 L90.0 10 L106.0 10 L106.0 30 L122.0 30 L122.0 10 L138.0 10 L138.0 30 L154.0 30 L154.0 10 L170.0 10 L170.0 30 L186.0 30 L186.0 10 L202.0 10 L202.0 30 L218.0 30 L218.0 10 L234.0 10 L234.0 30 L250.0 30 L250.0 10 L266.0 10 L266.0 30 L274 30" fill="none" stroke="#5f6368" stroke-width="2.2"/><text x="42" y="62" font-size="11" text-anchor="end" fill="#111">Q0</text><path d="M50 66 L274 66" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 66 L58.0 66 L58.0 46 L90.0 46 L90.0 66 L122.0 66 L122.0 46 L154.0 46 L154.0 66 L186.0 66 L186.0 46 L218.0 46 L218.0 66 L250.0 66 L250.0 46 L274 46" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="42" y="98" font-size="11" text-anchor="end" fill="#111">Q1</text><path d="M50 102 L274 102" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 102 L58.0 102 L58.0 82 L122.0 82 L122.0 102 L186.0 102 L186.0 82 L250.0 82 L250.0 102 L274 102" fill="none" stroke="#b3261e" stroke-width="2.2"/><path d="M58.0 8 L58.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M90.0 8 L90.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M122.0 8 L122.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M154.0 8 L154.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M186.0 8 L186.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M218.0 8 L218.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M250.0 8 L250.0 102" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/></svg>

FF1 toggles when $Q_0$ rises. Count: 00, 11, 10, 01, 00…

### Which way does it count?

| Edge | Next clock from | Direction |
|:-:|:-:|:-:|
| negative | $Q$ | **up** |
| negative | $\bar{Q}$ | down |
| positive | $Q$ | down |
| positive | $\bar{Q}$ | **up** |

In an up counter the next stage must toggle when $Q$ goes $1\to0$ (a carry).

### Mod-8 up counter, negative edge

<svg viewBox="0 0 340 125" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="56" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="82.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="60" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="104" y="40" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="104" y="82" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M56 52.0 L64 57.0 L56 62.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="52.4" cy="57.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M42 36 L56 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="38" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M24 57 L48.8 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="2" y="61" font-size="11" text-anchor="start" fill="#111">CLK</text><circle cx="120" cy="36" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M120 36 L120 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="120" y="10" font-size="11" text-anchor="middle" fill="#111">Q0</text><rect x="158" y="24" width="52" height="66" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="184.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="162" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="206" y="40" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="206" y="82" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M158 52.0 L166 57.0 L158 62.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="154.4" cy="57.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M144 36 L158 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M108 36 L120 36 L120 57 L120 57 L150.8 57" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="222" cy="36" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M222 36 L222 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="222" y="10" font-size="11" text-anchor="middle" fill="#111">Q1</text><rect x="260" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="286.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="264" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="308" y="40" font-size="10" text-anchor="end" fill="#111">Q2</text><text x="308" y="82" font-size="10" text-anchor="end" fill="#111">Q2'</text><path d="M260 52.0 L268 57.0 L260 62.0" fill="none" stroke="#111" stroke-width="1.3"/><circle cx="256.4" cy="57.0" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M246 36 L260 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="242" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M210 36 L222 36 L222 57 L222 57 L252.8 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M312 36 L322 36 L322 14" fill="none" stroke="#111" stroke-width="1.6"/><text x="322" y="10" font-size="11" text-anchor="middle" fill="#111">Q2</text></svg>

<svg viewBox="0 0 336 174" width="336" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="42" y="26" font-size="11" text-anchor="end" fill="#111">CLK</text><path d="M50 30 L320 30" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 30 L57.5 30 L57.5 10 L72.5 10 L72.5 30 L87.5 30 L87.5 10 L102.5 10 L102.5 30 L117.5 30 L117.5 10 L132.5 10 L132.5 30 L147.5 30 L147.5 10 L162.5 10 L162.5 30 L177.5 30 L177.5 10 L192.5 10 L192.5 30 L207.5 30 L207.5 10 L222.5 10 L222.5 30 L237.5 30 L237.5 10 L252.5 10 L252.5 30 L267.5 30 L267.5 10 L282.5 10 L282.5 30 L297.5 30 L297.5 10 L312.5 10 L312.5 30 L320 30" fill="none" stroke="#5f6368" stroke-width="2.2"/><text x="42" y="62" font-size="11" text-anchor="end" fill="#111">Q0</text><path d="M50 66 L320 66" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 66 L72.5 66 L72.5 46 L102.5 46 L102.5 66 L132.5 66 L132.5 46 L162.5 46 L162.5 66 L192.5 66 L192.5 46 L222.5 46 L222.5 66 L252.5 66 L252.5 46 L282.5 46 L282.5 66 L312.5 66 L312.5 46 L320 46" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="42" y="98" font-size="11" text-anchor="end" fill="#111">Q1</text><path d="M50 102 L320 102" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 102 L102.5 102 L102.5 82 L162.5 82 L162.5 102 L222.5 102 L222.5 82 L282.5 82 L282.5 102 L320 102" fill="none" stroke="#b3261e" stroke-width="2.2"/><text x="42" y="134" font-size="11" text-anchor="end" fill="#111">Q2</text><path d="M50 138 L320 138" fill="none" stroke="#111" stroke-width="0.6"/><path d="M50 138 L162.5 138 L162.5 118 L282.5 118 L282.5 138 L320 138" fill="none" stroke="#b3261e" stroke-width="2.2"/><path d="M72.5 8 L72.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M102.5 8 L102.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M132.5 8 L132.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M162.5 8 L162.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M192.5 8 L192.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M222.5 8 L222.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M252.5 8 L252.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M282.5 8 L282.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/><path d="M312.5 8 L312.5 138" fill="none" stroke="#1a56db" stroke-width="0.7" stroke-dasharray="2 3"/></svg>

- $Q_{0N}=\bar{Q_0}$ at every clock pulse
- $Q_{1N}=\bar{Q_1}$ when $Q_0$ goes $1\to0$
- $Q_{2N}=\bar{Q_2}$ when $Q_1$ goes $1\to0$

| Now $Q_2Q_1Q_0$ | Next |
|:-:|:-:|
| 000 | 001 |
| 001 | 010 |
| 010 | 011 |
| 011 | 100 |
| 100 | 101 |
| 101 | 110 |
| 110 | 111 |
| 111 | 000 |

<svg viewBox="0 0 220 210" width="220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M125.0 26.1 Q142.1 27.5 155.2 38.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M155.2 38.6 L146.5 36.5 L151.7 30.4 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M176.4 59.8 Q187.5 72.9 188.9 90.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M188.9 90.0 L184.3 82.4 L192.2 81.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M188.9 120.0 Q187.5 137.1 176.4 150.2" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M176.4 150.2 L178.5 141.5 L184.6 146.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M155.2 171.4 Q142.1 182.5 125.0 183.9" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M125.0 183.9 L132.6 179.3 L133.2 187.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M95.0 183.9 Q77.9 182.5 64.8 171.4" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M64.8 171.4 L73.5 173.5 L68.3 179.6 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M43.6 150.2 Q32.5 137.1 31.1 120.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M31.1 120.0 L35.7 127.6 L27.8 128.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M31.1 90.0 Q32.5 72.9 43.6 59.8" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M43.6 59.8 L41.5 68.5 L35.4 63.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M64.8 38.6 Q77.9 27.5 95.0 26.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M95.0 26.1 L87.4 30.7 L86.8 22.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="110.0" cy="25.0" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="110.0" y="29.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0</text><circle cx="166.6" cy="48.4" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="166.6" y="52.4" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1</text><circle cx="190.0" cy="105.0" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="190.0" y="109.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">2</text><circle cx="166.6" cy="161.6" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="166.6" y="165.6" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">3</text><circle cx="110.0" cy="185.0" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="110.0" y="189.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">4</text><circle cx="53.4" cy="161.6" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="53.4" y="165.6" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">5</text><circle cx="30.0" cy="105.0" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="30.0" y="109.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">6</text><circle cx="53.4" cy="48.4" r="15" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="53.4" y="52.4" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">7</text></svg>

**Frequency division:** every stage doubles the period.

$$T_{Q_0}=2T_{CLK}\qquad f_{Q_0}=\frac{f_{CLK}}{2}$$

$$T_{Q_1}=2T_{Q_0}\qquad f_{Q_1}=\frac{f_{Q_0}}{2}=\frac{f_{CLK}}{4}$$

$$T_{Q_2}=2T_{Q_1}\qquad f_{Q_2}=\frac{f_{Q_1}}{2}=\frac{f_{CLK}}{8}$$

In general the output of the last stage of a mod-$N$ counter has frequency $f_{CLK}/N$.

### Tracing a mixed ripple counter

If some stages are clocked from $Q$ and others from $\bar{Q}$, do not use the direction table. Go stage by stage: "did the clock of this stage have an active edge?"

<svg viewBox="0 0 340 125" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="56" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="82.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="60" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="104" y="40" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="104" y="82" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M56 52.0 L64 57.0 L56 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M42 36 L56 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="38" y="40" font-size="11" text-anchor="end" fill="#111">1</text><rect x="158" y="24" width="52" height="66" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="184.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="162" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="206" y="40" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="206" y="82" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M158 52.0 L166 57.0 L158 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M144 36 L158 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="40" font-size="11" text-anchor="end" fill="#111">1</text><rect x="260" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="286.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="264" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="308" y="40" font-size="10" text-anchor="end" fill="#111">Q2</text><text x="308" y="82" font-size="10" text-anchor="end" fill="#111">Q2'</text><path d="M260 52.0 L268 57.0 L260 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M246 36 L260 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="242" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M24 57 L56 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="2" y="61" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M108 78 L120 78 L120 57 L158 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 36 L222 36 L222 57 L260 57" fill="none" stroke="#111" stroke-width="1.6"/></svg>

Example (all positive edge, $T=1$): FF1 is clocked by $\bar{Q_0}$ and FF2 by $Q_1$. So $Q_1$ toggles when $Q_0$ goes $1\to0$, and $Q_2$ toggles when $Q_1$ goes $0\to1$. **Question:** the counter starts at $Q_2Q_1Q_0=101$. What is the state after 5 pulses?

$$101\to010\to011\to000$$

$$000\to001\to110$$

After 5 pulses the state is **110**.

## 15. Self-starting and free-running counters

- **Self-starting:** from **any** state, also an unused one, the counter reaches the counting loop.
- **Free-running:** the counting loop contains **all** $2^n$ states.

<svg viewBox="0 0 330 280" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="90" y="16" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">not self-starting</text><path d="M27 65 C15 36 55 36 44 63" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M43 65 L43 56 L51 59 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><circle cx="35" cy="80" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="35" y="84" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">00</text><path d="M127.1 57.9 Q141.9 72.5 147.1 92.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M147.1 92.6 L141.2 85.8 L148.9 83.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M135.0 113.5 Q115.0 119.0 95.0 113.5" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M95.0 113.5 L103.8 111.8 L101.6 119.5 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M82.9 92.6 Q88.1 72.5 102.9 57.9" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M102.9 57.9 L100.0 66.4 L94.4 60.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="115.0" cy="46.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="115.0" y="50.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">01</text><circle cx="151.4" cy="109.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="151.4" y="113.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">10</text><circle cx="78.6" cy="109.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="78.6" y="113.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">11</text><text x="250" y="16" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">free running</text><path d="M265.0 50.0 Q280.1 57.9 288.0 73.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M288.0 73.0 L280.8 67.8 L287.8 64.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M288.0 103.0 Q280.1 118.1 265.0 126.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M265.0 126.0 L270.2 118.8 L274.0 125.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M235.0 126.0 Q219.9 118.1 212.0 103.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M212.0 103.0 L219.2 108.2 L212.2 112.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M212.0 73.0 Q219.9 57.9 235.0 50.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M235.0 50.0 L229.8 57.2 L226.0 50.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="250.0" cy="42.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="250.0" y="46.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">00</text><circle cx="296.0" cy="88.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="296.0" y="92.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">01</text><circle cx="250.0" cy="134.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="250.0" y="138.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">10</text><circle cx="204.0" cy="88.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="204.0" y="92.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">11</text><text x="165" y="172" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">self-starting, not free running</text><circle cx="50" cy="225" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="50" y="229" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">11</text><path d="M67.0 225.0 Q90.0 225.0 113.0 225.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M113.0 225.0 L105.0 229.0 L105.0 221.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M144.3 215.8 Q164.3 203.0 188.0 201.3" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M188.0 201.3 L180.4 205.8 L179.8 197.9 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M210.8 216.0 Q215.0 227.5 210.8 239.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M210.8 239.0 L209.8 230.1 L217.3 232.9 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M188.2 252.7 Q163.8 249.3 143.8 234.9" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M143.8 234.9 L152.6 236.3 L148.0 242.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="130" cy="225" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="130" y="229" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">00</text><circle cx="205" cy="200" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="205" y="204" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">01</text><circle cx="205" cy="255" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="205" y="259" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">10</text></svg>

Every free-running counter is self-starting, because no state is left outside. The reverse is not true: a self-starting counter may have unused states that lead into the loop.

## 16. Cascading counters

A mod-$M$ counter followed by a mod-$N$ counter is a **mod-$MN$** counter. The most significant output of the first one is the clock of the second.

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="85" y="20" width="60" height="34" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="115.0" y="42.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">mod-10</text><rect x="200" y="20" width="60" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="230.0" y="42.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">mod-6</text><path d="M45 37 L85 37" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 37 L78 33 L78 41 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M145 37 L200 37" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 37 L193 33 L193 41 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M260 37 L292 37" fill="none" stroke="#111" stroke-width="1.6"/><path d="M292 37 L285 33 L285 41 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="22" y="41" font-size="11" text-anchor="middle" fill="#111">60 Hz</text><text x="172" y="30" font-size="11" text-anchor="middle" fill="#111">6 Hz</text><text x="310" y="41" font-size="11" text-anchor="middle" fill="#111">1 Hz</text><rect x="85" y="75" width="60" height="34" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="115.0" y="97.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">mod-6</text><rect x="200" y="75" width="60" height="34" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="230.0" y="97.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">mod-10</text><path d="M45 92 L85 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M85 92 L78 88 L78 96 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M145 92 L200 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M200 92 L193 88 L193 96 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M260 92 L292 92" fill="none" stroke="#111" stroke-width="1.6"/><path d="M292 92 L285 88 L285 96 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="22" y="96" font-size="11" text-anchor="middle" fill="#111">60 Hz</text><text x="172" y="85" font-size="11" text-anchor="middle" fill="#111">10 Hz</text><text x="310" y="96" font-size="11" text-anchor="middle" fill="#111">1 Hz</text></svg>

- The order does **not** change the final frequency: $60\to6\to1$ Hz or $60\to10\to1$ Hz.
- The order **can** change the duty cycle of the last output.

**Duty cycle** = the part of one period for which the signal is high, usually in percent: $\frac{t_{ON}}{t_{ON}+t_{OFF}}\times100\%$. Equal ON and OFF times give 50%.

**Flip-flops for counting up to a number:** to count from 0 to $K$, there are $K+1$ states, so $n=\lceil\log_2(K+1)\rceil$.

## 17. Clock speed of counters

**Synchronous:** all flip-flops change together, then the logic prepares the next inputs.

$$T_{CLK}\ge t_{FF}+t_{comb}$$

**Ripple with $n$ stages:** in the worst case (for example $111\to000$) the change passes through every flip-flop.

$$T_{CLK}\ge n\,t_{FF}+t_{comb}$$

$t_{FF}$ = delay of one flip-flop, $t_{comb}$ = delay of the logic (for a plain ripple counter 0, or the decoding gates). In both cases $f_{max}=1/T_{min}$.

## 18. Shift register counters

Take a SISO shift register and connect the last output back to the first input. There are two kinds.

### Ring counter

$D_0=Q_{n-1}$: the last $Q$ goes straight back. It is the simplest shift register counter.

<svg viewBox="0 0 310 140" width="310" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="34" width="54" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="77.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="54" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="100" y="50" font-size="10" text-anchor="end" fill="#111">Q0</text><path d="M50 60.0 L58 65.0 L50 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M50 65 L40 65 L40 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M104 46 L134 46" fill="none" stroke="#111" stroke-width="1.6"/><rect x="134" y="34" width="54" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="161.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="138" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="184" y="50" font-size="10" text-anchor="end" fill="#111">Q1</text><path d="M134 60.0 L142 65.0 L134 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M134 65 L124 65 L124 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="124" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M188 46 L218 46" fill="none" stroke="#111" stroke-width="1.6"/><rect x="218" y="34" width="54" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="245.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="222" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="268" y="50" font-size="10" text-anchor="end" fill="#111">Q2</text><path d="M218 60.0 L226 65.0 L218 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M218 65 L208 65 L208 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="208" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M26 114 L208 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="4" y="118" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M272 46 L286 46 L286 14 L30 14 L30 46 L50 46" fill="none" stroke="#111" stroke-width="1.6"/></svg>

**2 flip-flops** ($D_0=Q_1$, $D_1=Q_0$):

| $Q_1Q_0$ | Next $Q_1Q_0$ |
|:-:|:-:|
| 00 | 00 |
| 01 | 10 |
| 10 | 01 |
| 11 | 11 |

There are 4 states, but the counting loop is only $01\leftrightarrow10$: **mod 2**.

**3 flip-flops** ($D_0=Q_2$, $D_1=Q_0$, $D_2=Q_1$):

| $Q_2Q_1Q_0$ | Next |
|:-:|:-:|
| 000 | 000 |
| 001 | 010 |
| 010 | 100 |
| 011 | 110 |
| 100 | 001 |
| 101 | 011 |
| 110 | 101 |
| 111 | 111 |

<svg viewBox="0 0 320 260" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M32 55 C20 26 60 26 49 53" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M48 55 L48 46 L56 49 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><circle cx="40" cy="70" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="40" y="74" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">000</text><path d="M216.8 34.2 Q233.6 51.5 240.1 74.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M240.1 74.6 L234.1 68.0 L241.8 65.9 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M228.3 95.1 Q205.0 101.0 181.7 95.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M181.7 95.1 L190.4 93.2 L188.5 101.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M169.9 74.6 Q176.4 51.5 193.2 34.2" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M193.2 34.2 L190.5 42.7 L184.7 37.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="205.0" cy="22.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="205.0" y="26.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">001</text><circle cx="244.8" cy="91.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="244.8" y="95.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">010</text><circle cx="165.2" cy="91.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.2" y="95.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">100</text><path d="M32 185 C20 156 60 156 49 183" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M48 185 L48 176 L56 179 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><circle cx="40" cy="200" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="40" y="204" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">111</text><path d="M216.8 162.2 Q233.6 179.5 240.1 202.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M240.1 202.6 L234.1 196.0 L241.8 193.9 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M228.3 223.1 Q205.0 229.0 181.7 223.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M181.7 223.1 L190.4 221.2 L188.5 229.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M169.9 202.6 Q176.4 179.5 193.2 162.2" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M193.2 162.2 L190.5 170.7 L184.7 165.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="205.0" cy="150.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="205.0" y="154.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">011</text><circle cx="244.8" cy="219.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="244.8" y="223.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">110</text><circle cx="165.2" cy="219.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.2" y="223.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">101</text><text x="290" y="72" font-size="11" text-anchor="middle" fill="#111">mod-3</text></svg>

It counts **mod 3**. It must be started with a single 1 (for example 001), because it is not self-starting.

**A ring counter with $n$ flip-flops is mod $n$.**

A mod-4 ring counter needs 4 flip-flops. Each state has its own flip-flop, so no decoding gates are needed.

### Johnson (twisted ring) counter

$D_0=\bar{Q}_{n-1}$: the **inverted** last output goes back. With JK flip-flops: $J_1=\bar{Q_4}$, $K_1=Q_4$, and each next stage has $J=Q$, $K=\bar{Q}$ of the stage before.

<svg viewBox="0 0 230 140" width="230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="34" width="54" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="77.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="54" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="100" y="50" font-size="10" text-anchor="end" fill="#111">Q0</text><path d="M50 60.0 L58 65.0 L50 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M50 65 L40 65 L40 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M104 46 L134 46" fill="none" stroke="#111" stroke-width="1.6"/><rect x="134" y="34" width="54" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="161.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="138" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="184" y="50" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="184" y="88" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M134 60.0 L142 65.0 L134 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M134 65 L124 65 L124 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="124" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M26 114 L124 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="4" y="118" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M188 84 L202 84 L202 14 L30 14 L30 46 L50 46" fill="none" stroke="#111" stroke-width="1.6"/></svg>

**2 flip-flops** ($D_0=\bar{Q_1}$, $D_1=Q_0$):

| $Q_1$ | $Q_0$ | $D_1=Q_{1N}$ | $D_0=Q_{0N}$ |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |

<svg viewBox="0 0 170 160" width="170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M99.6 33.6 Q119.6 45.4 131.4 65.4" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M131.4 65.4 L123.8 60.5 L130.7 56.4 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M131.4 94.6 Q119.6 114.6 99.6 126.4" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M99.6 126.4 L104.5 118.8 L108.6 125.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M70.4 126.4 Q50.4 114.6 38.6 94.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M38.6 94.6 L46.2 99.5 L39.3 103.6 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M38.6 65.4 Q50.4 45.4 70.4 33.6" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M70.4 33.6 L65.5 41.2 L61.4 34.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="85.0" cy="25.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="85.0" y="29.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">00</text><circle cx="140.0" cy="80.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="140.0" y="84.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">01</text><circle cx="85.0" cy="135.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="85.0" y="139.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">11</text><circle cx="30.0" cy="80.0" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="30.0" y="84.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">10</text></svg>

It counts **mod 4**.

**A Johnson counter with $n$ flip-flops is mod $2n$.**

A mod-4 Johnson counter needs $2n=4$, so $n=2$ flip-flops.

**4 flip-flops**, written $Q_0Q_1Q_2Q_3$, starting from 0000:

<svg viewBox="0 0 390 140" width="390" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="50" y="34" width="54" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="77.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="54" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="100" y="50" font-size="10" text-anchor="end" fill="#111">Q0</text><path d="M50 60.0 L58 65.0 L50 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M50 65 L40 65 L40 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="40" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M104 46 L134 46" fill="none" stroke="#111" stroke-width="1.6"/><rect x="134" y="34" width="54" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="161.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="138" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="184" y="50" font-size="10" text-anchor="end" fill="#111">Q1</text><path d="M134 60.0 L142 65.0 L134 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M134 65 L124 65 L124 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="124" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M188 46 L218 46" fill="none" stroke="#111" stroke-width="1.6"/><rect x="218" y="34" width="54" height="62" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="245.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="222" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="268" y="50" font-size="10" text-anchor="end" fill="#111">Q2</text><path d="M218 60.0 L226 65.0 L218 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M218 65 L208 65 L208 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="208" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M272 46 L302 46" fill="none" stroke="#111" stroke-width="1.6"/><rect x="302" y="34" width="54" height="62" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="329.0" y="70.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="306" y="50" font-size="10" text-anchor="start" fill="#111">D</text><text x="352" y="50" font-size="10" text-anchor="end" fill="#111">Q3</text><text x="352" y="88" font-size="10" text-anchor="end" fill="#111">Q3'</text><path d="M302 60.0 L310 65.0 L302 70.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M302 65 L292 65 L292 114" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="292" cy="114" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M26 114 L292 114" fill="none" stroke="#111" stroke-width="1.6"/><text x="4" y="118" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M356 84 L370 84 L370 14 L30 14 L30 46 L50 46" fill="none" stroke="#111" stroke-width="1.6"/></svg>

<svg viewBox="0 0 240 230" width="240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><path d="M139.9 31.0 Q154.2 32.4 165.3 41.5" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M165.3 41.5 L156.6 39.5 L161.7 33.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M193.5 69.7 Q202.6 80.8 204.0 95.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M204.0 95.1 L199.3 87.5 L207.2 86.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M204.0 134.9 Q202.6 149.2 193.5 160.3" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M193.5 160.3 L195.5 151.6 L201.7 156.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M165.3 188.5 Q154.2 197.6 139.9 199.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M139.9 199.0 L147.5 194.3 L148.3 202.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M100.1 199.0 Q85.8 197.6 74.7 188.5" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M74.7 188.5 L83.4 190.5 L78.3 196.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M46.5 160.3 Q37.4 149.2 36.0 134.9" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M36.0 134.9 L40.7 142.5 L32.8 143.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M36.0 95.1 Q37.4 80.8 46.5 69.7" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M46.5 69.7 L44.5 78.4 L38.3 73.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><path d="M74.7 41.5 Q85.8 32.4 100.1 31.0" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M100.1 31.0 L92.5 35.7 L91.7 27.8 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><circle cx="120.0" cy="29.0" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="120.0" y="33.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0000</text><circle cx="180.8" cy="54.2" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="180.8" y="58.2" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1000</text><circle cx="206.0" cy="115.0" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="206.0" y="119.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1100</text><circle cx="180.8" cy="175.8" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="180.8" y="179.8" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1110</text><circle cx="120.0" cy="201.0" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="120.0" y="205.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">1111</text><circle cx="59.2" cy="175.8" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="59.2" y="179.8" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0111</text><circle cx="34.0" cy="115.0" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="34.0" y="119.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0011</text><circle cx="59.2" cy="54.2" r="20" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="59.2" y="58.2" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">0001</text></svg>

As numbers with $Q_0$ as the MSB: 0, 8, 12, 14, 15, 7, 3, 1, 0.

### Comparison ($n$ flip-flops)

| | Mod | Unused | Output |
|---|:-:|:-:|:-:|
| Ring | $n$ | $2^n-n$ | $f/n$ |
| Johnson | $2n$ | $2^n-2n$ | $f/2n$ |
| Binary | $2^n$ | 0 | $f/2^n$ |

- Feedback to the first input: ring $D_0=Q_{n-1}$, Johnson $D_0=\bar{Q}_{n-1}$. For the binary counter, $f/2^n$ is the last stage.
- Decoding a state: ring needs no gate, Johnson one 2-input AND, binary one $n$-input AND.

## 19. Extra (not in PDF)

### SR latch with NOR gates

Two cross-coupled NOR gates, active-**high** inputs: $S=1$ sets, $R=1$ resets, $00$ holds, $11$ makes both outputs 0 (not allowed). The latch of two cross-coupled NAND gates has active-**low** inputs: 11 holds, 00 is not allowed.

### Setup time, hold time and maximum frequency

<svg viewBox="0 0 330 120" width="330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="40" y="30" width="50" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="65.0" y="65.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="44" y="46" font-size="10" text-anchor="start" fill="#111">D</text><text x="86" y="46" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M40 55.0 L48 60.0 L40 65.0" fill="none" stroke="#111" stroke-width="1.3"/><rect x="130" y="26" width="70" height="32" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="165.0" y="47.0" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Logic</text><rect x="240" y="30" width="50" height="60" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="265.0" y="65.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="244" y="46" font-size="10" text-anchor="start" fill="#111">D</text><text x="286" y="46" font-size="10" text-anchor="end" fill="#111">Q</text><path d="M240 55.0 L248 60.0 L240 65.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M90 42 L130 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M130 42 L123 38 L123 46 Z" fill="#111" stroke="#111" stroke-width="1"/><path d="M200 42 L240 42" fill="none" stroke="#111" stroke-width="1.6"/><path d="M240 42 L233 38 L233 46 Z" fill="#111" stroke="#111" stroke-width="1"/><text x="110" y="34" font-size="11" text-anchor="middle" fill="#111">t_cq</text><text x="165" y="20" font-size="11" text-anchor="middle" fill="#111">t_comb</text><text x="220" y="34" font-size="11" text-anchor="middle" fill="#111">t_su</text><path d="M10 106 L228 106" fill="none" stroke="#111" stroke-width="1.6"/><text x="4" y="100" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M28 106 L28 60 L40 60" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="28" cy="106" r="2.6" fill="#111" stroke="#111" stroke-width="1.5"/><path d="M228 106 L228 60 L240 60" fill="none" stroke="#111" stroke-width="1.6"/></svg>

- **Setup time $t_{su}$:** $D$ must be stable this long **before** the clock edge.
- **Hold time $t_h$:** $D$ must stay stable this long **after** the edge.
- **Clock-to-Q delay $t_{cq}$:** time from the edge until $Q$ changes.

$$T_{CLK}\ge t_{cq}+t_{comb(max)}+t_{su}$$

$$t_{cq(min)}+t_{comb(min)}\ge t_h$$

The first one uses the **longest** path and fixes the frequency. The second uses the **shortest** path and does not contain $T$: a slower clock cannot repair a hold problem.

### PISO and universal shift register

**PISO** (parallel in, serial out) loads all bits in one pulse and shifts them out one by one. A 2×1 MUX before each $D$ chooses between "load" and "shift". A **universal** shift register uses 4×1 MUXes to choose between hold, shift right, shift left and parallel load.

Shifting left by one place multiplies an unsigned number by 2. Shifting right divides it by 2.

### Synchronous binary counters with T flip-flops

- Up: $T_0=1$, $T_1=Q_0$, $T_2=Q_1Q_0$, $T_3=Q_2Q_1Q_0$
- Down: $T_0=1$, $T_1=\bar{Q_0}$, $T_2=\bar{Q_1}\bar{Q_0}$

A stage toggles when all lower bits are 1 (up) or all are 0 (down).

### Mod-$N$ with asynchronous clear

Take a binary up counter with $2^n\ge N$ and clear it when the state becomes $N$. For mod 10: a NAND of $Q_3$ and $Q_1$ (state 1010) drives the active-low clear. State $N$ appears only for a very short time and is not counted. With a **synchronous** clear, detect $N-1$ instead.

### Finite state machines (FSM)

| | Mealy | Moore |
|---|---|---|
| Output depends on | state **and** input | state only |
| Written | on the arrows: input/output | inside the state |
| Output changes | as soon as the input changes | only after a clock edge |
| States | usually fewer | one more for the same detector |

**Design steps:** word problem → state diagram → remove equivalent states → give each state a binary code ($\lceil\log_2(\text{states})\rceil$ flip-flops) → state table → excitation → K-maps → circuit.

**Sequence detector for 110** (output 1 when the last three bits are 110):

- A: nothing useful yet
- B: last bit is 1
- C: last two bits are 11
- D (Moore only): 110 seen

<svg viewBox="0 0 340 345" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><text x="170" y="14" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Mealy: 110 (input / output)</text><path d="M66.5 90.8 Q105.0 81.0 143.5 90.8" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M143.5 90.8 L134.8 92.7 L136.8 85.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="105.0" y="81.0" font-size="11" text-anchor="middle" fill="#111">1/0</text><path d="M176.5 90.8 Q215.0 81.0 253.5 90.8" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M253.5 90.8 L244.8 92.7 L246.8 85.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="215.0" y="81.0" font-size="11" text-anchor="middle" fill="#111">1/0</text><path d="M143.5 99.2 Q105.0 109.0 66.5 99.2" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M66.5 99.2 L75.2 97.3 L73.2 105.0 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="105.0" y="116.0" font-size="11" text-anchor="middle" fill="#111">0/0</text><path d="M255.5 103.9 Q160.0 163.0 64.5 103.9" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M64.5 103.9 L73.4 104.7 L69.2 111.5 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="160.0" y="145.0" font-size="11" text-anchor="middle" fill="#111">0/1</text><path d="M42 80 C30 51 70 51 59 78" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M58 80 L58 71 L66 74 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="50" y="54" font-size="11" text-anchor="middle" fill="#111">0/0</text><path d="M262 80 C250 51 290 51 279 78" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M278 80 L278 71 L286 74 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="270" y="54" font-size="11" text-anchor="middle" fill="#111">1/0</text><circle cx="50" cy="95" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="50" y="99" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A</text><circle cx="160" cy="95" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="160" y="99" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">B</text><circle cx="270" cy="95" r="17" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="270" y="99" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">C</text><text x="170" y="190" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">Moore: 110 (state / output)</text><path d="M51.5 251.1 Q77.5 245.0 103.5 251.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M103.5 251.1 L94.7 253.2 L96.6 245.4 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="77.5" y="243.0" font-size="11" text-anchor="middle" fill="#111">1</text><path d="M136.5 251.1 Q162.5 245.0 188.5 251.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M188.5 251.1 L179.7 253.2 L181.6 245.4 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="162.5" y="243.0" font-size="11" text-anchor="middle" fill="#111">1</text><path d="M221.6 251.3 Q250.0 245.0 278.4 251.3" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M278.4 251.3 L269.7 253.5 L271.5 245.7 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="250.0" y="243.0" font-size="11" text-anchor="middle" fill="#111">0</text><path d="M103.5 258.9 Q77.5 265.0 51.5 258.9" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M51.5 258.9 L60.3 256.8 L58.4 264.6 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="77.5" y="273.0" font-size="11" text-anchor="middle" fill="#111">0</text><path d="M282.1 266.1 Q165.0 367.0 47.9 266.1" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M47.9 266.1 L56.6 268.3 L51.3 274.3 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="165.0" y="328.0" font-size="11" text-anchor="middle" fill="#111">0</text><path d="M280.4 263.7 Q207.5 307.0 134.6 263.7" fill="none" stroke="#1a56db" stroke-width="1.6"/><path d="M134.6 263.7 L143.5 264.3 L139.4 271.2 Z" fill="#1a56db" stroke="#1a56db" stroke-width="1"/><text x="207.5" y="296.0" font-size="11" text-anchor="middle" fill="#111">1</text><path d="M27 240 C15 211 55 211 44 238" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M43 240 L43 231 L51 234 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="35" y="214" font-size="11" text-anchor="middle" fill="#111">0</text><path d="M197 240 C185 211 225 211 214 238" fill="none" stroke="#c5221f" stroke-width="1.6"/><path d="M213 240 L213 231 L221 234 Z" fill="#c5221f" stroke="#c5221f" stroke-width="1"/><text x="205" y="214" font-size="11" text-anchor="middle" fill="#111">1</text><circle cx="35" cy="255" r="18" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="35" y="259" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">A/0</text><circle cx="120" cy="255" r="18" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="120" y="259" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">B/0</text><circle cx="205" cy="255" r="18" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="205" y="259" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">C/0</text><circle cx="295" cy="255" r="18" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="295" y="259" font-size="12" text-anchor="middle" fill="#111" font-weight="bold">D/1</text></svg>

For a pattern of $k$ bits, a Mealy detector needs $k$ states and a Moore detector $k+1$.

**Overlapping or not:** with overlap, after a match go to the state for the longest useful ending. For 101 with overlap, the last 1 can start the next match.

**Equivalent states:** two states can be merged if for every input they give the same output and go to equivalent states.

### Sequences with repeated values

If the counter outputs are the flip-flops themselves and a value appears more than once in the loop, the state must also remember **which** appearance it is. If one value appears at most $r$ times, add $\lceil\log_2 r\rceil$ flip-flops to those that carry the value.

**Question:** how many flip-flops does a counter with the output sequence 0, 1, 0, 2, 0, 3 need? It needs 2 bits for the value. The value 0 appears 3 times, so 2 more bits are needed: **4** flip-flops.

## 20. Solved examples

### Example 1 (easy): number of flip-flops

**Question:** A counter must count from 0 to 200 (both included). How many flip-flops does it need?

**Solution:** There are 201 states and $2^7=128<201\le256=2^8$. So **8** flip-flops.

### Example 2 (easy): frequency

**Question:** A 12 MHz clock goes to a mod-6 counter, and its output goes to a 4-bit ripple counter. What is the frequency of the last output?

**Solution:** The two counters divide by 6 and by 16:

$$f=\frac{12\text{ MHz}}{6\times16}=125\text{ kHz}$$

### Example 3 (GATE level): mod-6 synchronous counter with JK flip-flops

**Question:** Design a synchronous counter that counts 0, 1, 2, 3, 4, 5, 0, … with JK flip-flops. Is it self-starting?

**Solution:** Three flip-flops are needed. The states 6 and 7 are don't cares. From the excitation table and K-maps:

- $J_0=K_0=1$
- $J_1=\bar{Q_2}Q_0$, $K_1=Q_0$
- $J_2=Q_1Q_0$, $K_2=Q_0$

**Unused states:** $110\to111\to000$. Both lead into the loop, so the counter is self-starting.

### Example 4 (GATE level): analyse a circuit

**Question:** Three D flip-flops: $D_P=R$, $D_Q=\overline{P+R}$, $D_R=Q\bar{R}$. The start state is $PQR=000$. Which states does the circuit go through, and how many are in the loop?

**Solution:** Work out all three D inputs from the old state:

- 000: $P=0$, $Q=1$, $R=0$ → 010
- 010: $P=0$, $Q=1$, $R=1$ → 011
- 011: $P=1$, $Q=0$, $R=0$ → 100
- 100: $P=0$, $Q=0$, $R=0$ → 000

The loop has **4** states. All next values are worked out from the **old** state, and then all flip-flops change together.

### Example 5 (GATE level): clock period

**Question:** The flip-flops of a synchronous circuit have $t_{cq}=4$ ns and $t_{su}=2$ ns. The slowest logic path between them takes 14 ns. What is the maximum clock frequency?

**Solution:** $T\ge4+14+2=20$ ns and $f_{max}=50$ MHz.

## Questions from the PDF, with solutions

Every question of the PDF is here, in its own order where possible. Try it first, then open the solution. Page numbers are PDF page numbers.

**Question 1** · PDF p. 115 · Q1

Convert an SR flip-flop into a JK flip-flop.

<details>
<summary><b>Show solution</b></summary>

Characteristic table of JK (wanted), then the excitation of SR (given):

| $J$ | $K$ | $Q_n$ | $Q_{n+1}$ | $S$ | $R$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 | X |
| 0 | 0 | 1 | 1 | X | 0 |
| 0 | 1 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 1 | X | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |

K-maps: **$S=J\bar{Q}$, $R=KQ$**. The circuit is drawn in section 10.

</details>

---

**Question 2** · PDF p. 116 · Q2

Convert an SR flip-flop into a T flip-flop.

<details>
<summary><b>Show solution</b></summary>

| $T$ | $Q_n$ | $Q_{n+1}$ | $S$ | $R$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | X | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 |

**Answer:** **$S=T\bar{Q}$, $R=TQ$**

</details>

---

**Question 3** · PDF p. 117 · Q3

Convert a JK flip-flop into a D flip-flop.

<details>
<summary><b>Show solution</b></summary>

| $D$ | $Q_n$ | $Q_{n+1}$ | $J$ | $K$ |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 0 | X | 1 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 1 | X | 0 |

**Answer:** **$J=D$, $K=\bar{D}$**

</details>

---

**Question 4** · PDF p. 118 · Q4

A new flip-flop has two inputs $x_1,x_2$ and the characteristic equation $Q_{n+1}=\bar{x_1}\bar{Q}+\bar{x_2}Q$. Build it from a T flip-flop.

<details>
<summary><b>Show solution</b></summary>

For a T flip-flop $T=Q\oplus Q_{n+1}$, so $T=1$ whenever the state changes.

- $Q=0$: $Q_{n+1}=\bar{x_1}$. It changes if $\bar{x_1}=1$ → term $\bar{x_1}\bar{Q}$
- $Q=1$: $Q_{n+1}=\bar{x_2}$. It changes if $\bar{x_2}=0$ → term $x_2Q$

**Answer:** **$T=\bar{x_1}\bar{Q}+x_2Q$**

</details>

---

**Question 5** · PDF p. 120 · GATE CSE 2011

Three D flip-flops $P$, $Q$, $R$ share one clock and are connected as shown. Just before a clock edge $P,Q,R$ are 0, 1, 0. What is $PQR$ after the edge?

<svg viewBox="0 0 320 300" width="320" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="170" y="20" width="60" height="70" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="200.0" y="60.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="174" y="38" font-size="10" text-anchor="start" fill="#111">D</text><text x="226" y="38" font-size="10" text-anchor="end" fill="#111">P</text><text x="226" y="80" font-size="10" text-anchor="end" fill="#111">P'</text><path d="M170 50.0 L178 55.0 L170 60.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M150 55 L170 55" fill="none" stroke="#111" stroke-width="1.6"/><text x="146" y="59" font-size="10" text-anchor="end" fill="#111">CLK</text><rect x="170" y="112" width="60" height="70" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="200.0" y="152.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="174" y="130" font-size="10" text-anchor="start" fill="#111">D</text><text x="226" y="130" font-size="10" text-anchor="end" fill="#111">Q</text><text x="226" y="172" font-size="10" text-anchor="end" fill="#111">Q'</text><path d="M170 142.0 L178 147.0 L170 152.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M150 147 L170 147" fill="none" stroke="#111" stroke-width="1.6"/><text x="146" y="151" font-size="10" text-anchor="end" fill="#111">CLK</text><rect x="170" y="204" width="60" height="70" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="200.0" y="244.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="174" y="222" font-size="10" text-anchor="start" fill="#111">D</text><text x="226" y="222" font-size="10" text-anchor="end" fill="#111">R</text><text x="226" y="264" font-size="10" text-anchor="end" fill="#111">R'</text><path d="M170 234.0 L178 239.0 L170 244.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M150 239 L170 239" fill="none" stroke="#111" stroke-width="1.6"/><text x="146" y="243" font-size="10" text-anchor="end" fill="#111">CLK</text><path d="M60 34 L170 34" fill="none" stroke="#111" stroke-width="1.6"/><text x="55" y="38" font-size="12" text-anchor="end" fill="#111">R</text><path d="M66 118 L93 118" fill="none" stroke="#111" stroke-width="1.6"/><text x="61" y="122" font-size="12" text-anchor="end" fill="#111">P</text><path d="M66 134 L93 134" fill="none" stroke="#111" stroke-width="1.6"/><text x="61" y="138" font-size="12" text-anchor="end" fill="#111">R</text><path d="M87 111 Q112 111 126 126 Q112 141 87 141 Q97 126 87 111 Z" fill="#cfeedd" stroke="#111" stroke-width="1.6"/><circle cx="129.6" cy="126" r="3.6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M133.2 126 L170 126" fill="none" stroke="#111" stroke-width="1.6"/><path d="M66 210 L90 210" fill="none" stroke="#111" stroke-width="1.6"/><text x="61" y="214" font-size="12" text-anchor="end" fill="#111">Q</text><path d="M66 226 L90 226" fill="none" stroke="#111" stroke-width="1.6"/><text x="61" y="230" font-size="12" text-anchor="end" fill="#111">R'</text><path d="M90 203 H108 A15 15 0 0 1 108 233 H90 Z" fill="#fbd5db" stroke="#111" stroke-width="1.6"/><path d="M123 218 L170 218" fill="none" stroke="#111" stroke-width="1.6"/><path d="M230 34 L265 34" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="38" font-size="12" text-anchor="start" fill="#111">P</text><path d="M230 126 L265 126" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="130" font-size="12" text-anchor="start" fill="#111">Q</text><path d="M230 218 L265 218" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="222" font-size="12" text-anchor="start" fill="#111">R</text><path d="M230 260 L265 260" fill="none" stroke="#111" stroke-width="1.6"/><text x="272" y="264" font-size="12" text-anchor="start" fill="#111">R'</text><text x="160" y="296" font-size="11" text-anchor="middle" fill="#111">equal letters are connected</text></svg>

Options:

- (a) 000
- (b) 001
- (c) 010
- (d) 011

<details>
<summary><b>Show solution</b></summary>

Read the D inputs: $D_P=R$, $D_Q=\overline{P+R}$, $D_R=Q\bar{R}$.

With the old values $P=0,\ Q=1,\ R=0$:

- $P\to R=0$
- $Q\to\overline{0+0}=1$
- $R\to1\cdot1=1$

**Answer:** **$PQR=011$, option (d).**

</details>

---

**Question 6** · PDF p. 124 · Q5

Design a synchronous counter with T flip-flops that repeats $Q_1Q_0$: 00, 01, 11, 10, 00, …

<details>
<summary><b>Show solution</b></summary>

4 states need 2 flip-flops. $T=1$ where a bit changes:

| $Q_1Q_0$ | Next | $T_1$ | $T_0$ |
|:-:|:-:|:-:|:-:|
| 00 | 01 | 0 | 1 |
| 01 | 11 | 1 | 0 |
| 11 | 10 | 0 | 1 |
| 10 | 00 | 1 | 0 |

**Answer:** **$T_1=Q_1\oplus Q_0$, $T_0=Q_1\odot Q_0$**

</details>

---

**Question 7** · PDF p. 125 · Q6

Design a synchronous counter that repeats $Q_1Q_0$: 00, 11, 01, 10, 00, … Use a T flip-flop for the MSB $Q_1$ and an XY flip-flop for the LSB $Q_0$. The XY flip-flop works like this:

| $X$ | $Y$ | $Q_{n+1}$ |
|:-:|:-:|:-:|
| 0 | 0 | 0 |
| 0 | 1 | $Q_n$ |
| 1 | 0 | $\bar{Q_n}$ |
| 1 | 1 | 1 |

<details>
<summary><b>Show solution</b></summary>

Excitation of XY: $0\to0$: 0 X. $0\to1$: 1 X. $1\to0$: X 0. $1\to1$: X 1.

| $Q_1Q_0$ | Next | $T$ | $X$ | $Y$ |
|:-:|:-:|:-:|:-:|:-:|
| 00 | 11 | 1 | 1 | X |
| 11 | 01 | 1 | X | 1 |
| 01 | 10 | 1 | X | 0 |
| 10 | 00 | 1 | 0 | X |

**Answer:** **$T=1$, $X=\bar{Q_1}$, $Y=Q_1$**

</details>

---

**Question 8** · PDF p. 131 · Q7

Three positive-edge T flip-flops with $T=1$ are connected as shown. The state is $Q_2Q_1Q_0=101$. What is it after 5 clock pulses?

<svg viewBox="0 0 340 125" width="340" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><rect x="56" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="82.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="60" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="104" y="40" font-size="10" text-anchor="end" fill="#111">Q0</text><text x="104" y="82" font-size="10" text-anchor="end" fill="#111">Q0'</text><path d="M56 52.0 L64 57.0 L56 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M42 36 L56 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="38" y="40" font-size="11" text-anchor="end" fill="#111">1</text><rect x="158" y="24" width="52" height="66" fill="#cfe0fa" stroke="#111" stroke-width="1.6"/><text x="184.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="162" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="206" y="40" font-size="10" text-anchor="end" fill="#111">Q1</text><text x="206" y="82" font-size="10" text-anchor="end" fill="#111">Q1'</text><path d="M158 52.0 L166 57.0 L158 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M144 36 L158 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="140" y="40" font-size="11" text-anchor="end" fill="#111">1</text><rect x="260" y="24" width="52" height="66" fill="#e8f0fd" stroke="#111" stroke-width="1.6"/><text x="286.0" y="62.0" font-size="13" text-anchor="middle" fill="#111" font-weight="bold"></text><text x="264" y="40" font-size="10" text-anchor="start" fill="#111">T</text><text x="308" y="40" font-size="10" text-anchor="end" fill="#111">Q2</text><text x="308" y="82" font-size="10" text-anchor="end" fill="#111">Q2'</text><path d="M260 52.0 L268 57.0 L260 62.0" fill="none" stroke="#111" stroke-width="1.3"/><path d="M246 36 L260 36" fill="none" stroke="#111" stroke-width="1.6"/><text x="242" y="40" font-size="11" text-anchor="end" fill="#111">1</text><path d="M24 57 L56 57" fill="none" stroke="#111" stroke-width="1.6"/><text x="2" y="61" font-size="11" text-anchor="start" fill="#111">CLK</text><path d="M108 78 L120 78 L120 57 L158 57" fill="none" stroke="#111" stroke-width="1.6"/><path d="M210 36 L222 36 L222 57 L260 57" fill="none" stroke="#111" stroke-width="1.6"/></svg>

<details>
<summary><b>Show solution</b></summary>

- $Q_0$ toggles at every pulse.
- $Q_1$ is clocked by $\bar{Q_0}$: it toggles when $Q_0$ goes $1\to0$.
- $Q_2$ is clocked by $Q_1$: it toggles when $Q_1$ goes $0\to1$.

| Pulse | $Q_2Q_1Q_0$ | Why |
|:-:|:-:|---|
| 0 | 101 | start |
| 1 | 010 | $Q_0$ falls, $Q_1$ rises, $Q_2$ toggles |
| 2 | 011 | $Q_0$ rises |
| 3 | 000 | $Q_0$ falls, $Q_1$ falls |
| 4 | 001 | $Q_0$ rises |
| 5 | 110 | $Q_0$ falls, $Q_1$ rises, $Q_2$ toggles |

**After 5 pulses: 110.**

</details>

---

**Question 9** · PDF p. 133 · Rack Your Brain

A binary ripple counter must count up to $(16584)_{10}$. How many flip-flops are needed? The clock is 7.940 MHz. What is the frequency at the MSB output?

<details>
<summary><b>Show solution</b></summary>

States: 0 to 16 584, that is 16 585. $2^{14}=16\,384$ is too small and $2^{15}=32\,768$ is enough: **15 flip-flops.**

A plain 15-bit binary counter divides by $2^{15}$:

$$f_{MSB}=\frac{7.94\times10^6}{32768}\approx242.3\text{ Hz}$$

If the counter is reset after 16 584, it is mod-16 585 and the MSB has $7.94\times10^6/16585\approx478.7$ Hz.

</details>

---

**Question 10** · PDF p. 136 · GATE CSE 2016 Set 1

A synchronous counter must repeat the sequence 0, 1, 0, 2, 0, 3. What is the minimum number of JK flip-flops?

<details>
<summary><b>Show solution</b></summary>

The largest value is 3, so 2 flip-flops carry the output.

The value 0 appears **three** times, and each time another value follows (1, 2, 3). The counter must know which 0 it is in, so 3 different states are needed for it: $\lceil\log_23\rceil=2$ more flip-flops.

**Answer:** **$2+2=4$ flip-flops.**

</details>

---

## 21. Common mistakes

> [!WARNING]
> - Using the **new** value of one flip-flop to find the next state of another in a synchronous circuit.
> - Mixing up characteristic tables (inputs → next state) and excitation tables (transition → inputs).
> - Saying every ripple counter clocked from $Q$ counts up. With **positive** edges it counts down.
> - Ring counter mod $2^n$ or Johnson mod $n$. They are $n$ and $2n$.
> - Race-around in an SR flip-flop. It is a JK problem ($J=K=1$, level triggered).
> - Forgetting the setup time in $f_{max}$.
> - Trying to repair a hold violation with a slower clock.
> - Counting "up to $K$" as $K$ states. It is $K+1$.
> - Calling a counter self-starting without checking the unused states.
> - Using $\lceil\log_2(\text{length})\rceil$ flip-flops when a value repeats in the output sequence.

## 22. How GATE asks it

> [!IMPORTANT]
> Verified previous year questions and what they test:
>
> | Paper | Idea |
> |---|---|
> | GATE CSE 2005 | State sequence of two D flip-flops |
> | GATE CSE 2006 | Delay a waveform by half a clock period with D flip-flops |
> | GATE CSE 2011 | Flip-flops for a mod-258 counter; next state of a D flip-flop circuit |
> | GATE CSE 2014 Set 2 | Binary counter + decoder = ring counter |
> | GATE CSE 2015 Set 1 | Sequence of a 4-bit Johnson counter |
> | GATE CSE 2015 Set 2 | Flip-flops for 0,0,1,1,2,2,3,3 |
> | GATE CSE 2016 Set 1 | Flip-flops for 0-1-0-2-0-3 |
> | GATE CSE 2017 Set 1 | Circuit with one T and one D flip-flop |
> | GATE CSE 2017 Set 2 | 2-bit saturating counter with T flip-flops |
> | GATE CSE 2018 | States with a transition back to themselves |
> | GATE CSE 2021 Set 1 | Next three states of a 3-bit T flip-flop counter |

Fast methods:

- **Circuit given:** write the equation of each input, then a table of old state → inputs → new state. Follow it until a state repeats.
- **Waveform given:** mark the active edges first, and read the inputs just before each edge.
- **Shift register circuits:** only the first bit needs work, the others just move.

## Summary

- Equations: SR $S+\bar{R}Q$, JK $J\bar{Q}+\bar{K}Q$, D $D$, T $T\oplus Q$.
- Race-around: level-triggered JK with $J=K=1$. Cure: edge triggering or master–slave.
- Conversion: characteristic table of the wanted + excitation table of the given flip-flop.
- Registers: SISO, SIPO, PISO, PIPO.
- Ripple up: negative edge from $Q$, or positive edge from $\bar{Q}$.
- Speed: synchronous $t_{FF}+t_{comb}$, ripple $n\,t_{FF}+t_{comb}$.
- Mod: ring $n$, Johnson $2n$, binary $2^n$, cascade $M\times N$.
- Free-running ⟹ self-starting, not the reverse.
- $T_{CLK}\ge t_{cq}+t_{comb}+t_{su}$.
- Mealy: output from state and input. Moore: output from state only.
