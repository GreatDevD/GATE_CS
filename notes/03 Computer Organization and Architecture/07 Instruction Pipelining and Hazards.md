---
title: Instruction Pipelining and Hazards
---

A pipeline works on several instructions at once, each in a different stage. This page covers how much time that saves, what goes wrong (hazards), and how to count the lost cycles.

## The idea

Break one job into smaller independent parts, give each part its own hardware, and connect them in a row so that the output of one unit is the input of the next. A new instruction enters at one end **before** the earlier one has come out at the other end. This is **overlapped execution**.

A non-pipelined processor starts an instruction only after the previous one has finished.

A **space-time diagram** shows the overlap:

<svg viewBox="0 0 350 144" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="23.0" y="16" text-anchor="middle" font-size="10">Stage</text>
<text x="67.42857142857143" y="16" text-anchor="middle" font-size="10">1</text>
<text x="110.28571428571428" y="16" text-anchor="middle" font-size="10">2</text>
<text x="153.14285714285714" y="16" text-anchor="middle" font-size="10">3</text>
<text x="196.0" y="16" text-anchor="middle" font-size="10">4</text>
<text x="238.85714285714283" y="16" text-anchor="middle" font-size="10">5</text>
<text x="281.71428571428567" y="16" text-anchor="middle" font-size="10">6</text>
<text x="324.57142857142856" y="16" text-anchor="middle" font-size="10">7</text>
<text x="41" y="40" text-anchor="end" font-size="10">S4</text>
<rect x="46.0" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="174.6" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="196.0" y="40" text-anchor="middle" font-size="10">I1</text>
<rect x="217.4" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="238.9" y="40" text-anchor="middle" font-size="10">I2</text>
<rect x="260.3" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="281.7" y="40" text-anchor="middle" font-size="10">I3</text>
<rect x="303.1" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="324.6" y="40" text-anchor="middle" font-size="10">I4</text>
<text x="41" y="64" text-anchor="end" font-size="10">S3</text>
<rect x="46.0" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="153.1" y="64" text-anchor="middle" font-size="10">I1</text>
<rect x="174.6" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="196.0" y="64" text-anchor="middle" font-size="10">I2</text>
<rect x="217.4" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="238.9" y="64" text-anchor="middle" font-size="10">I3</text>
<rect x="260.3" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="281.7" y="64" text-anchor="middle" font-size="10">I4</text>
<rect x="303.1" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="41" y="88" text-anchor="end" font-size="10">S2</text>
<rect x="46.0" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="110.3" y="88" text-anchor="middle" font-size="10">I1</text>
<rect x="131.7" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="153.1" y="88" text-anchor="middle" font-size="10">I2</text>
<rect x="174.6" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="196.0" y="88" text-anchor="middle" font-size="10">I3</text>
<rect x="217.4" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="238.9" y="88" text-anchor="middle" font-size="10">I4</text>
<rect x="260.3" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="303.1" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="41" y="112" text-anchor="end" font-size="10">S1</text>
<rect x="46.0" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="67.4" y="112" text-anchor="middle" font-size="10">I1</text>
<rect x="88.9" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="110.3" y="112" text-anchor="middle" font-size="10">I2</text>
<rect x="131.7" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="153.1" y="112" text-anchor="middle" font-size="10">I3</text>
<rect x="174.6" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="196.0" y="112" text-anchor="middle" font-size="10">I4</text>
<rect x="217.4" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="260.3" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="303.1" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="175.0" y="136" text-anchor="middle" font-size="10">Each instruction moves up one stage per cycle.</text>
</g>
</svg>

In an ideal pipeline a new instruction enters in every cycle, so on average one also finishes per cycle: **CPI = 1**.

> [!TIP]
> Think of a laundry: washing, drying and folding. One load still takes the full time, but a new load can start as soon as the washer is free.

## Structure and clock

<svg viewBox="0 0 350 114" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="30" y="30" width="52" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="56.0" y="49.0" font-size="11">Stage 1</text>
<rect x="90" y="24" width="10" height="42" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<polyline points="82,45 90,45" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="100,45 111,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,45.0 104.0,41.0 104.0,49.0" fill="#1a5fb4"/>
<polyline points="95,66 95,92" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="56,60 56,92" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="112" y="30" width="52" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="138.0" y="49.0" font-size="11">Stage 2</text>
<rect x="172" y="24" width="10" height="42" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<polyline points="164,45 172,45" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="182,45 193,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="193.0,45.0 186.0,41.0 186.0,49.0" fill="#1a5fb4"/>
<polyline points="177,66 177,92" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="138,60 138,92" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="194" y="30" width="52" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="220.0" y="49.0" font-size="11">...</text>
<rect x="254" y="24" width="10" height="42" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<polyline points="246,45 254,45" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="264,45 275,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="275.0,45.0 268.0,41.0 268.0,49.0" fill="#1a5fb4"/>
<polyline points="259,66 259,92" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="220,60 220,92" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="276" y="30" width="52" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="49.0" font-size="11">Stage k</text>
<polyline points="302,60 302,92" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="4,45 29,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="29.0,45.0 22.0,41.0 22.0,49.0" fill="#1a5fb4"/>
<polyline points="328,45 346,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="346.0,45.0 339.0,41.0 339.0,49.0" fill="#1a5fb4"/>
<polyline points="20,92 330,92" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="175" y="108" text-anchor="middle" font-size="11">common clock, period tp</text>
<text x="95" y="16" text-anchor="middle" font-size="10">latch</text>
<text x="16" y="38" text-anchor="middle" font-size="10">in</text>
<text x="338" y="38" text-anchor="middle" font-size="10">out</text>
</g>
</svg>

- Each part is a **stage** or **segment**. The pipeline has an input end and an output end.
- A register sits between stages to hold the intermediate result. It is called an interface register, buffer, **latch** or pipeline register.
- All stages and latches share **one clock**, so the clock must suit the slowest stage.

| Pipeline | Cycle time $t_p$ |
|---|---|
| Uniform stage delays | Stage delay |
| Different stage delays | $\max(\text{stage delay})$ |
| With latch (buffer) delay | $\max(\text{stage delay} + \text{latch delay})$ |
| With clock skew or setup time | The value above + that overhead |

## Performance

Let $k$ = number of stages, $n$ = number of instructions, $t_p$ = pipeline cycle time, $t_n$ = time for one instruction without a pipeline.

The first instruction needs $k$ cycles. Each of the other $n-1$ finishes one cycle after the one before it.

$$
T_{pipe} = (k + n - 1)\,t_p
$$

$$
T_{non} = n\,t_n
$$

$$
S = \frac{n\,t_n}{(k+n-1)\,t_p}
$$

For very large $n$, $k + n - 1 \approx n$, so

$$
S = \frac{t_n}{t_p}
$$

If the stages are perfectly balanced and there is no latch delay, $t_n = k\,t_p$ and $S = k$. **The maximum speedup is the number of stages.**

$$
\text{efficiency } \eta = \frac{S}{k}
$$

$$
\text{throughput} = \frac{n}{(k+n-1)\,t_p}
$$

100% efficiency means $S = k$. For large $n$ the throughput is $1/t_p$.

> [!WARNING]
> - The non-pipelined time $t_n$ is the **sum** of the stage delays, **without** latch delays.
> - Use $k + n - 1$ when $n$ is given. Use $t_n / t_p$ only when $n$ is very large or not given.

**One instruction does not get faster.** With equal stage delays and no latches it takes the same time in both designs. With unequal delays it takes $k \times \max$, which is *more* than the sum. A pipeline improves throughput, not the latency of one instruction.

## Types of pipelines

<svg viewBox="0 0 340 136" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="4" y="14" text-anchor="start" font-size="11" font-weight="bold">Linear</text>
<rect x="20" y="30" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="48.0" y="47.0" font-size="11">Stage 1</text>
<polyline points="76,43 101,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="101.0,43.0 94.0,39.0 94.0,47.0" fill="#1a5fb4"/>
<rect x="102" y="30" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="130.0" y="47.0" font-size="11">Stage 2</text>
<polyline points="158,43 183,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="183.0,43.0 176.0,39.0 176.0,47.0" fill="#1a5fb4"/>
<rect x="184" y="30" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="212.0" y="47.0" font-size="11">Stage 3</text>
<polyline points="240,43 265,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="265.0,43.0 258.0,39.0 258.0,47.0" fill="#1a5fb4"/>
<rect x="266" y="30" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="294.0" y="47.0" font-size="11">Stage 4</text>
<text x="4" y="84" text-anchor="start" font-size="11" font-weight="bold">Non-linear</text>
<rect x="20" y="100" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="48.0" y="117.0" font-size="11">Stage 1</text>
<polyline points="76,113 101,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="101.0,113.0 94.0,109.0 94.0,117.0" fill="#1a5fb4"/>
<rect x="102" y="100" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="130.0" y="117.0" font-size="11">Stage 2</text>
<polyline points="158,113 183,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="183.0,113.0 176.0,109.0 176.0,117.0" fill="#1a5fb4"/>
<rect x="184" y="100" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="212.0" y="117.0" font-size="11">Stage 3</text>
<polyline points="240,113 265,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="265.0,113.0 258.0,109.0 258.0,117.0" fill="#1a5fb4"/>
<rect x="266" y="100" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="294.0" y="117.0" font-size="11">Stage 4</text>
<polyline points="212,100 212,82 130,82" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="130,82 130,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="130.0,99.0 126.0,92.0 134.0,92.0" fill="#1a5fb4"/>
</g>
</svg>

| | Linear | Non-linear |
|---|---|---|
| Connections | Forward only | Forward and backward (feedback) |
| Use of a stage | Once per input | Possibly several times |
| When a new input may enter | Every cycle: latency 1 | Decided with a **reservation table** |

**Latency** here means the number of cycles between two successive inputs. Linear pipelines are normally synchronous, driven by one clock. The PDF calls non-linear ones asynchronous. In practice they are usually clocked too; what makes them different is that a new input cannot simply enter in every cycle.

## Stalls and hazards

A **dependency** is a relation between instructions in the program. A **hazard** is a situation in which that relation, or a shared resource, would make the pipeline give a wrong result or collide. A **stall** is a cycle in which no new instruction can enter, inserted to avoid the hazard.

$$
\text{CPI} = 1 + \text{stalls per instruction}
$$

If 10 cycles accept 10 instructions, CPI = 1. If they accept only 7, there are 3 stalls and CPI is above 1.

| Hazard | Cause | Main remedies |
|---|---|---|
| Structural | Two instructions need the same hardware in the same cycle | Duplicate or split the resource; stall |
| Data | An instruction needs a result that is not ready | Forwarding, scheduling, renaming; stall |
| Control | The next address is not known after a branch | Prediction, delayed branch; flush |

## Structural hazards

The resource may be memory, a register port or a functional unit such as the ALU. The classic case is a **single memory** for code and data. I1 reads data in its fourth stage while I4 is being fetched in the same cycle.

<svg viewBox="0 0 350 144" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="23.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="67.42857142857143" y="16" text-anchor="middle" font-size="10">1</text>
<text x="110.28571428571428" y="16" text-anchor="middle" font-size="10">2</text>
<text x="153.14285714285714" y="16" text-anchor="middle" font-size="10">3</text>
<text x="196.0" y="16" text-anchor="middle" font-size="10">4</text>
<text x="238.85714285714283" y="16" text-anchor="middle" font-size="10">5</text>
<text x="281.71428571428567" y="16" text-anchor="middle" font-size="10">6</text>
<text x="324.57142857142856" y="16" text-anchor="middle" font-size="10">7</text>
<text x="41" y="40" text-anchor="end" font-size="10">I1</text>
<rect x="46.0" y="24" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="67.4" y="40" text-anchor="middle" font-size="10">M</text>
<rect x="88.9" y="24" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="110.3" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="131.7" y="24" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="153.1" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="174.6" y="24" width="42.9" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="196.0" y="40" text-anchor="middle" font-size="10" font-weight="bold">M</text>
<rect x="217.4" y="24" width="42.9" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="238.9" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="260.3" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="303.1" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="41" y="64" text-anchor="end" font-size="10">I2</text>
<rect x="46.0" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="48" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="110.3" y="64" text-anchor="middle" font-size="10">M</text>
<rect x="131.7" y="48" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="153.1" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="174.6" y="48" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="196.0" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="217.4" y="48" width="42.9" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="238.9" y="64" text-anchor="middle" font-size="10" font-weight="bold">M</text>
<rect x="260.3" y="48" width="42.9" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="281.7" y="64" text-anchor="middle" font-size="10">WB</text>
<rect x="303.1" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="41" y="88" text-anchor="end" font-size="10">I3</text>
<rect x="46.0" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="72" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="153.1" y="88" text-anchor="middle" font-size="10">M</text>
<rect x="174.6" y="72" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="196.0" y="88" text-anchor="middle" font-size="10">ID</text>
<rect x="217.4" y="72" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="238.9" y="88" text-anchor="middle" font-size="10">EX</text>
<rect x="260.3" y="72" width="42.9" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="281.7" y="88" text-anchor="middle" font-size="10" font-weight="bold">M</text>
<rect x="303.1" y="72" width="42.9" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="324.6" y="88" text-anchor="middle" font-size="10">WB</text>
<text x="41" y="112" text-anchor="end" font-size="10">I4</text>
<rect x="46.0" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="174.6" y="96" width="42.9" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="196.0" y="112" text-anchor="middle" font-size="10">stall</text>
<rect x="217.4" y="96" width="42.9" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="238.9" y="112" text-anchor="middle" font-size="10">stall</text>
<rect x="260.3" y="96" width="42.9" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="281.7" y="112" text-anchor="middle" font-size="10">stall</text>
<rect x="303.1" y="96" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="324.6" y="112" text-anchor="middle" font-size="10">M</text>
<text x="175.0" y="136" text-anchor="middle" font-size="10">One memory (M): I4 cannot be fetched in cycles 4, 5 and 6.</text>
</g>
</svg>

Without a stall, the output is unsafe. With stalls it is safe, but 7 cycles accept only 4 instructions: 3 stalls. (Here I1, I2 and I3 all use the data memory.)

The remedy is to split the memory into **code memory** and **data memory** (in real processors, separate instruction and data caches):

<svg viewBox="0 0 350 168" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="23.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="67.42857142857143" y="16" text-anchor="middle" font-size="10">1</text>
<text x="110.28571428571428" y="16" text-anchor="middle" font-size="10">2</text>
<text x="153.14285714285714" y="16" text-anchor="middle" font-size="10">3</text>
<text x="196.0" y="16" text-anchor="middle" font-size="10">4</text>
<text x="238.85714285714283" y="16" text-anchor="middle" font-size="10">5</text>
<text x="281.71428571428567" y="16" text-anchor="middle" font-size="10">6</text>
<text x="324.57142857142856" y="16" text-anchor="middle" font-size="10">7</text>
<text x="41" y="40" text-anchor="end" font-size="10">I1</text>
<rect x="46.0" y="24" width="42.9" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="67.4" y="40" text-anchor="middle" font-size="10">CM</text>
<rect x="88.9" y="24" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="110.3" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="131.7" y="24" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="153.1" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="174.6" y="24" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="196.0" y="40" text-anchor="middle" font-size="10">DM</text>
<rect x="217.4" y="24" width="42.9" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="238.9" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="260.3" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="303.1" y="24" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="41" y="64" text-anchor="end" font-size="10">I2</text>
<rect x="46.0" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="48" width="42.9" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="110.3" y="64" text-anchor="middle" font-size="10">CM</text>
<rect x="131.7" y="48" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="153.1" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="174.6" y="48" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="196.0" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="217.4" y="48" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="238.9" y="64" text-anchor="middle" font-size="10">DM</text>
<rect x="260.3" y="48" width="42.9" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="281.7" y="64" text-anchor="middle" font-size="10">WB</text>
<rect x="303.1" y="48" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="41" y="88" text-anchor="end" font-size="10">I3</text>
<rect x="46.0" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="72" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="72" width="42.9" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="153.1" y="88" text-anchor="middle" font-size="10">CM</text>
<rect x="174.6" y="72" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="196.0" y="88" text-anchor="middle" font-size="10">ID</text>
<rect x="217.4" y="72" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="238.9" y="88" text-anchor="middle" font-size="10">EX</text>
<rect x="260.3" y="72" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="281.7" y="88" text-anchor="middle" font-size="10">DM</text>
<rect x="303.1" y="72" width="42.9" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="324.6" y="88" text-anchor="middle" font-size="10">WB</text>
<text x="41" y="112" text-anchor="end" font-size="10">I4</text>
<rect x="46.0" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="96" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="174.6" y="96" width="42.9" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="196.0" y="112" text-anchor="middle" font-size="10">CM</text>
<rect x="217.4" y="96" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="238.9" y="112" text-anchor="middle" font-size="10">ID</text>
<rect x="260.3" y="96" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="281.7" y="112" text-anchor="middle" font-size="10">EX</text>
<rect x="303.1" y="96" width="42.9" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="324.6" y="112" text-anchor="middle" font-size="10">DM</text>
<text x="41" y="136" text-anchor="end" font-size="10">I5</text>
<rect x="46.0" y="120" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.9" y="120" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="131.7" y="120" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="174.6" y="120" width="42.9" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="217.4" y="120" width="42.9" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="238.9" y="136" text-anchor="middle" font-size="10">CM</text>
<rect x="260.3" y="120" width="42.9" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="281.7" y="136" text-anchor="middle" font-size="10">ID</text>
<rect x="303.1" y="120" width="42.9" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="324.6" y="136" text-anchor="middle" font-size="10">EX</text>
<text x="175.0" y="160" text-anchor="middle" font-size="10">Separate code memory (CM) and data memory (DM): no stall.</text>
</g>
</svg>

> [!NOTE]
> The PDF calls this split "renaming". The usual names are separate instruction and data memories, or a Harvard arrangement. **Register renaming** is a different technique, for WAR and WAW hazards.

## Data hazards

Let instruction I come before J in the program. There are three ways in which they can clash over a register:

| Hazard | Other name | J tries to | Example |
|---|---|---|---|
| **RAW** (read after write) | True dependency | read before I writes | I: `ADD R0,R1,R2`, J: `SUB R3,R0,R2` |
| **WAR** (write after read) | Anti dependency | write before I reads | I: `ADD R1,R2,R3`, J: `SUB R2,R4,R5` |
| **WAW** (write after write) | Output dependency | write before I writes | I: `DIV R1,R2,R3`, J: `ADD R1,R4,R3` |

- The name gives the **correct** order. In RAW the read must come *after* the write.
- RAW is a real flow of data. WAR and WAW only reuse a register **name**, so **register renaming** removes them.
- In a simple in-order pipeline only RAW causes trouble. WAR and WAW matter when instructions execute out of order or take different numbers of cycles.
- A non-pipelined processor has no data hazards, because each instruction ends before the next begins.

### What goes wrong

`ADD R0,R1,R2` writes R0 in its last stage. `SUB R3,R0,R2` reads its registers in ID, two cycles before that write. It would read the **old** value of R0.

**Without forwarding** the second instruction waits:

<svg viewBox="0 0 350 96" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="26.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="70.375" y="16" text-anchor="middle" font-size="10">1</text>
<text x="107.125" y="16" text-anchor="middle" font-size="10">2</text>
<text x="143.875" y="16" text-anchor="middle" font-size="10">3</text>
<text x="180.625" y="16" text-anchor="middle" font-size="10">4</text>
<text x="217.375" y="16" text-anchor="middle" font-size="10">5</text>
<text x="254.125" y="16" text-anchor="middle" font-size="10">6</text>
<text x="290.875" y="16" text-anchor="middle" font-size="10">7</text>
<text x="327.625" y="16" text-anchor="middle" font-size="10">8</text>
<text x="47" y="40" text-anchor="end" font-size="10">ADD R0</text>
<rect x="52.0" y="24" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="70.4" y="40" text-anchor="middle" font-size="10">IF</text>
<rect x="88.8" y="24" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="107.1" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="125.5" y="24" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="143.9" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="162.2" y="24" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="40" text-anchor="middle" font-size="10">MEM</text>
<rect x="199.0" y="24" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="217.4" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="235.8" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="272.5" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="64" text-anchor="end" font-size="10">SUB R0</text>
<rect x="52.0" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="48" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="107.1" y="64" text-anchor="middle" font-size="10">IF</text>
<rect x="125.5" y="48" width="36.8" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="143.9" y="64" text-anchor="middle" font-size="10">stall</text>
<rect x="162.2" y="48" width="36.8" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="180.6" y="64" text-anchor="middle" font-size="10">stall</text>
<rect x="199.0" y="48" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="217.4" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="235.8" y="48" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="254.1" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="272.5" y="48" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="290.9" y="64" text-anchor="middle" font-size="10">MEM</text>
<rect x="309.2" y="48" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="327.6" y="64" text-anchor="middle" font-size="10">WB</text>
<line x1="218.0" y1="43.2" x2="203.0" y2="53.0" stroke="#c0392b" stroke-width="2"/><circle cx="203.0" cy="53.0" r="3" fill="#c0392b"/>
<text x="175.0" y="88" text-anchor="middle" font-size="10">No forwarding: SUB reads R0 in cycle 5, when ADD writes it. 2 stalls.</text>
</g>
</svg>

This assumes that the register file is written in the first half of a cycle and read in the second half ("write then read"), so WB and ID can share a cycle. If the question does not allow that, there is one more stall.

### Operand forwarding

Also called **bypassing** or **short-circuiting**. The result is already in a pipeline latch before it reaches the register file. Forwarding sends it from the latch directly to the unit that needs it.

<svg viewBox="0 0 350 96" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="26.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="70.375" y="16" text-anchor="middle" font-size="10">1</text>
<text x="107.125" y="16" text-anchor="middle" font-size="10">2</text>
<text x="143.875" y="16" text-anchor="middle" font-size="10">3</text>
<text x="180.625" y="16" text-anchor="middle" font-size="10">4</text>
<text x="217.375" y="16" text-anchor="middle" font-size="10">5</text>
<text x="254.125" y="16" text-anchor="middle" font-size="10">6</text>
<text x="290.875" y="16" text-anchor="middle" font-size="10">7</text>
<text x="327.625" y="16" text-anchor="middle" font-size="10">8</text>
<text x="47" y="40" text-anchor="end" font-size="10">ADD R0</text>
<rect x="52.0" y="24" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="70.4" y="40" text-anchor="middle" font-size="10">IF</text>
<rect x="88.8" y="24" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="107.1" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="125.5" y="24" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="143.9" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="162.2" y="24" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="40" text-anchor="middle" font-size="10">MEM</text>
<rect x="199.0" y="24" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="217.4" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="235.8" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="272.5" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="64" text-anchor="end" font-size="10">SUB R0</text>
<rect x="52.0" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="48" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="107.1" y="64" text-anchor="middle" font-size="10">IF</text>
<rect x="125.5" y="48" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="143.9" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="162.2" y="48" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="180.6" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="199.0" y="48" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="217.4" y="64" text-anchor="middle" font-size="10">MEM</text>
<rect x="235.8" y="48" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="254.1" y="64" text-anchor="middle" font-size="10">WB</text>
<rect x="272.5" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<line x1="159.2" y1="43.2" x2="166.2" y2="53.0" stroke="#c0392b" stroke-width="2"/><circle cx="166.2" cy="53.0" r="3" fill="#c0392b"/>
<text x="175.0" y="88" text-anchor="middle" font-size="10">Forwarding: the ALU result goes straight to the next EX. 0 stalls.</text>
</g>
</svg>

**Load-use** is the exception. A load has its value only after MEM:

<svg viewBox="0 0 350 96" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="26.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="70.375" y="16" text-anchor="middle" font-size="10">1</text>
<text x="107.125" y="16" text-anchor="middle" font-size="10">2</text>
<text x="143.875" y="16" text-anchor="middle" font-size="10">3</text>
<text x="180.625" y="16" text-anchor="middle" font-size="10">4</text>
<text x="217.375" y="16" text-anchor="middle" font-size="10">5</text>
<text x="254.125" y="16" text-anchor="middle" font-size="10">6</text>
<text x="290.875" y="16" text-anchor="middle" font-size="10">7</text>
<text x="327.625" y="16" text-anchor="middle" font-size="10">8</text>
<text x="47" y="40" text-anchor="end" font-size="10">LW R1</text>
<rect x="52.0" y="24" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="70.4" y="40" text-anchor="middle" font-size="10">IF</text>
<rect x="88.8" y="24" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="107.1" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="125.5" y="24" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="143.9" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="162.2" y="24" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="40" text-anchor="middle" font-size="10">MEM</text>
<rect x="199.0" y="24" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="217.4" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="235.8" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="272.5" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="64" text-anchor="end" font-size="10">ADD R1</text>
<rect x="52.0" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="48" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="107.1" y="64" text-anchor="middle" font-size="10">IF</text>
<rect x="125.5" y="48" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="143.9" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="162.2" y="48" width="36.8" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="180.6" y="64" text-anchor="middle" font-size="10">stall</text>
<rect x="199.0" y="48" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="217.4" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="235.8" y="48" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="254.1" y="64" text-anchor="middle" font-size="10">MEM</text>
<rect x="272.5" y="48" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="290.9" y="64" text-anchor="middle" font-size="10">WB</text>
<rect x="309.2" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<line x1="196.0" y1="43.2" x2="203.0" y2="53.0" stroke="#c0392b" stroke-width="2"/><circle cx="203.0" cy="53.0" r="3" fill="#c0392b"/>
<text x="175.0" y="88" text-anchor="middle" font-size="10">The loaded value exists only after MEM. 1 stall even with forwarding.</text>
</g>
</svg>

| Producer → consumer | No forwarding | With forwarding |
|---|:-:|:-:|
| ALU → next instruction | 2 | 0 |
| Load → next instruction | 2 | 1 |
| Either → the instruction after next | 1 | 0 |

The table is for the 5-stage pipeline IF, ID, EX, MEM, WB with write-then-read registers.

In `ADD R0,…; SUB R3,R0,…; MUL R4,R3,R0; DIV R5,R4,R0` there are RAW dependencies between neighbours (over R0, R3, R4) and between distant instructions (I3 and I4 on R0 of I1). The distance does not change the *type*. It only means that the distant ones usually cause fewer stalls, because the neighbours' stalls already give them time.

### Counting dependencies

Compare every pair (I before J):

- **RAW:** J reads a register whose **most recent** writer is I.
- **WAR:** J writes a register that I reads.
- **WAW:** J writes a register that I writes.

Read the question for its rule: some count only adjacent pairs, some count all pairs.

### Instruction scheduling

In-order execution makes independent instructions wait behind a stalled one. If there is no forwarding, the compiler or the hardware can run **independent** instructions first and fill the stall cycles.

```text
I1: ADD R0, R1, R2
I2: SUB R3, R0, R4      ; needs R0 from I1
I3: MUL R4, R5, R6
I4: DIV R3, R7, R8
```

The idea is to use the order I1, I3, I4, I2. But look closely:

- I2 reads R4 and I3 writes R4: **WAR**.
- I2 writes R3 and I4 writes R3: **WAW**.

Running I2 last would read the wrong R4 and leave the wrong R3. This is why out-of-order execution creates two more kinds of hazard, and why it needs **register renaming**: give I3 and I4 new destination registers, and the order becomes legal.

## Control hazards

A jump, branch or call changes the PC. Until the target address is known, the pipeline goes on fetching the instructions that follow the branch in memory.

```text
1000: I1
1001: I2
1002: I3  (JMP 2000)
1003: I4               ; next in sequence, must NOT execute
2000: BI1              ; target
2001: BI2
```

The expected order is I1, I2, I3, BI1, BI2. The next sequential path is the **fall-through** (not taken) path, and the one at 2000 is the **taken** path. In the fetch micro-program the PC has already moved to 1003 when I3 is in IF, so I4 is fetched before the jump is understood.

<svg viewBox="0 0 350 168" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="26.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="70.375" y="16" text-anchor="middle" font-size="10">1</text>
<text x="107.125" y="16" text-anchor="middle" font-size="10">2</text>
<text x="143.875" y="16" text-anchor="middle" font-size="10">3</text>
<text x="180.625" y="16" text-anchor="middle" font-size="10">4</text>
<text x="217.375" y="16" text-anchor="middle" font-size="10">5</text>
<text x="254.125" y="16" text-anchor="middle" font-size="10">6</text>
<text x="290.875" y="16" text-anchor="middle" font-size="10">7</text>
<text x="327.625" y="16" text-anchor="middle" font-size="10">8</text>
<text x="47" y="40" text-anchor="end" font-size="10">I1</text>
<rect x="52.0" y="24" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="70.4" y="40" text-anchor="middle" font-size="10">IF</text>
<rect x="88.8" y="24" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="107.1" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="125.5" y="24" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="143.9" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="162.2" y="24" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="40" text-anchor="middle" font-size="10">MEM</text>
<rect x="199.0" y="24" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="217.4" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="235.8" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="272.5" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="64" text-anchor="end" font-size="10">I2</text>
<rect x="52.0" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="48" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="107.1" y="64" text-anchor="middle" font-size="10">IF</text>
<rect x="125.5" y="48" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="143.9" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="162.2" y="48" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="180.6" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="199.0" y="48" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="217.4" y="64" text-anchor="middle" font-size="10">MEM</text>
<rect x="235.8" y="48" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="254.1" y="64" text-anchor="middle" font-size="10">WB</text>
<rect x="272.5" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="88" text-anchor="end" font-size="10">I3 JMP</text>
<rect x="52.0" y="72" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="72" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="125.5" y="72" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="143.9" y="88" text-anchor="middle" font-size="10">IF</text>
<rect x="162.2" y="72" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="88" text-anchor="middle" font-size="10">ID</text>
<rect x="199.0" y="72" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="217.4" y="88" text-anchor="middle" font-size="10">EX</text>
<rect x="235.8" y="72" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="254.1" y="88" text-anchor="middle" font-size="10">MEM</text>
<rect x="272.5" y="72" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="290.9" y="88" text-anchor="middle" font-size="10">WB</text>
<rect x="309.2" y="72" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="112" text-anchor="end" font-size="10">I4</text>
<rect x="52.0" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="125.5" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="162.2" y="96" width="36.8" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="180.6" y="112" text-anchor="middle" font-size="10" font-weight="bold">IF</text>
<rect x="199.0" y="96" width="36.8" height="24" fill="#fde2e0" stroke="#999" stroke-width="1"/>
<text x="217.4" y="112" text-anchor="middle" font-size="10">NOP</text>
<rect x="235.8" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="272.5" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="136" text-anchor="end" font-size="10">BI1</text>
<rect x="52.0" y="120" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="120" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="125.5" y="120" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="162.2" y="120" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="199.0" y="120" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="217.4" y="136" text-anchor="middle" font-size="10">IF</text>
<rect x="235.8" y="120" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="254.1" y="136" text-anchor="middle" font-size="10">ID</text>
<rect x="272.5" y="120" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="290.9" y="136" text-anchor="middle" font-size="10">EX</text>
<rect x="309.2" y="120" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="327.6" y="136" text-anchor="middle" font-size="10">MEM</text>
<text x="175.0" y="160" text-anchor="middle" font-size="10">Target known at the end of ID. I4, fetched meanwhile, is flushed.</text>
</g>
</svg>

**Flush** (freeze): turn the wrongly fetched instruction into a **NOP**. The result is right, but a cycle is lost.

The number of cycles lost per branch is the **branch penalty**:

**Penalty = (stage in which the target becomes known) − 1**

| The question says | Penalty |
|---|---|
| Stage number $s$ | $s - 1$ |
| Stage name | Position of that stage − 1 |
| "Until the branch completes", or the last stage | $k - 1$ |

**Stalls per instruction = branch frequency × penalty**

Only branches that really cost cycles count. If not-taken branches continue without loss, multiply by the taken fraction as well.

> [!WARNING]
> The PDF says the penalty in a RISC pipeline is always 1. That holds only if the target is computed in the second stage (ID). If the branch is decided in EX the penalty is 2, and in MEM it is 3. Use the stage the question gives.

### Branch prediction (hardware)

Guess the direction and target in the first stage and go on without waiting. A right guess costs nothing; a wrong guess costs the penalty.

- Works well when the program has **loops**, because their branches behave the same way again and again.
- If a question says "with branch prediction" and gives no accuracy, take the target as known in stage 1: no stall. If it says "without", assume that it is not.

| Buffer | Holds |
|---|---|
| Branch prediction buffer (history table) | Bits that say taken or not taken |
| Branch target buffer (BTB) | The predicted target addresses |
| Loop buffer | The most recently fetched instructions, so a short loop need not be fetched again |

The PDF treats the three names as one. They are related but different.

### Delayed branch (software)

The compiler places an instruction in the **delay slot** right after the branch. The hardware always executes it.

- **Rearrange:** move a useful instruction from before the branch into the slot, if the branch does not depend on it. The execution order changes to I1, I3, I2, BI1, but the program output is the same and there is no stall.

<svg viewBox="0 0 350 144" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="26.0" y="16" text-anchor="middle" font-size="10">Cycle</text>
<text x="70.375" y="16" text-anchor="middle" font-size="10">1</text>
<text x="107.125" y="16" text-anchor="middle" font-size="10">2</text>
<text x="143.875" y="16" text-anchor="middle" font-size="10">3</text>
<text x="180.625" y="16" text-anchor="middle" font-size="10">4</text>
<text x="217.375" y="16" text-anchor="middle" font-size="10">5</text>
<text x="254.125" y="16" text-anchor="middle" font-size="10">6</text>
<text x="290.875" y="16" text-anchor="middle" font-size="10">7</text>
<text x="327.625" y="16" text-anchor="middle" font-size="10">8</text>
<text x="47" y="40" text-anchor="end" font-size="10">I1</text>
<rect x="52.0" y="24" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="70.4" y="40" text-anchor="middle" font-size="10">IF</text>
<rect x="88.8" y="24" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="107.1" y="40" text-anchor="middle" font-size="10">ID</text>
<rect x="125.5" y="24" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="143.9" y="40" text-anchor="middle" font-size="10">EX</text>
<rect x="162.2" y="24" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="40" text-anchor="middle" font-size="10">MEM</text>
<rect x="199.0" y="24" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="217.4" y="40" text-anchor="middle" font-size="10">WB</text>
<rect x="235.8" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="272.5" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="24" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="64" text-anchor="end" font-size="10">I3 JMP</text>
<rect x="52.0" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="48" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="107.1" y="64" text-anchor="middle" font-size="10">IF</text>
<rect x="125.5" y="48" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="143.9" y="64" text-anchor="middle" font-size="10">ID</text>
<rect x="162.2" y="48" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="180.6" y="64" text-anchor="middle" font-size="10">EX</text>
<rect x="199.0" y="48" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="217.4" y="64" text-anchor="middle" font-size="10">MEM</text>
<rect x="235.8" y="48" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="254.1" y="64" text-anchor="middle" font-size="10">WB</text>
<rect x="272.5" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="309.2" y="48" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="88" text-anchor="end" font-size="10">I2</text>
<rect x="52.0" y="72" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="72" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="125.5" y="72" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="143.9" y="88" text-anchor="middle" font-size="10">IF</text>
<rect x="162.2" y="72" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="180.6" y="88" text-anchor="middle" font-size="10">ID</text>
<rect x="199.0" y="72" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="217.4" y="88" text-anchor="middle" font-size="10">EX</text>
<rect x="235.8" y="72" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="254.1" y="88" text-anchor="middle" font-size="10">MEM</text>
<rect x="272.5" y="72" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="290.9" y="88" text-anchor="middle" font-size="10">WB</text>
<rect x="309.2" y="72" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<text x="47" y="112" text-anchor="end" font-size="10">BI1</text>
<rect x="52.0" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="88.8" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="125.5" y="96" width="36.8" height="24" fill="#fff" stroke="#999" stroke-width="1"/>
<rect x="162.2" y="96" width="36.8" height="24" fill="#fff3cd" stroke="#999" stroke-width="1"/>
<text x="180.6" y="112" text-anchor="middle" font-size="10">IF</text>
<rect x="199.0" y="96" width="36.8" height="24" fill="#e8f1fb" stroke="#999" stroke-width="1"/>
<text x="217.4" y="112" text-anchor="middle" font-size="10">ID</text>
<rect x="235.8" y="96" width="36.8" height="24" fill="#e6f4ea" stroke="#999" stroke-width="1"/>
<text x="254.1" y="112" text-anchor="middle" font-size="10">EX</text>
<rect x="272.5" y="96" width="36.8" height="24" fill="#efe6fb" stroke="#999" stroke-width="1"/>
<text x="290.9" y="112" text-anchor="middle" font-size="10">MEM</text>
<rect x="309.2" y="96" width="36.8" height="24" fill="#e2f0f3" stroke="#999" stroke-width="1"/>
<text x="327.6" y="112" text-anchor="middle" font-size="10">WB</text>
<text x="175.0" y="136" text-anchor="middle" font-size="10">I2 moved into the delay slot: useful work, no stall.</text>
</g>
</svg>

- **NOP:** if no instruction can be moved safely, put a NOP there. The output is correct, with a stall.

### Multiple pipelines

Fetch both paths, the fall-through in one pipeline and the target in the other, and drop the wrong one when the branch is decided. It removes the wait but needs extra hardware.

## Speedup with stalls

$$
S = \frac{CPI_{non} \times t_{non}}{(1 + s) \times t_p}
$$

where $s$ is the number of stalls per instruction.

If the stages are balanced and there is no overhead, this becomes

$$
S = \frac{k}{1 + \text{stalls per instruction}}
$$

For a program with a known number of stalls:

$$
\text{cycles} = k + n - 1 + \text{stalls}
$$

where $n$ counts only the instructions that are **actually executed**.

> [!IMPORTANT]
> Add up stalls from independent causes: CPI = 1 + (cache-miss stalls) + (data stalls) + (branch stalls), each as *frequency × cycles*.

## Extra (not in PDF)

**Stages that take several cycles.** If EX takes several cycles for some instructions and is not itself pipelined, the next instruction waits even when it is independent. In-order, with forwarding from the end of EX: EX of each instruction starts as soon as the previous EX has ended.

**Two-bit predictor.** A 1-bit predictor remembers only the last outcome, so a loop branch is mispredicted twice in every run of the loop: at the exit and at the next entry. A 2-bit counter needs two wrong guesses in a row to leave a strong state (00 or 11), so the single exit does not change its prediction:

<svg viewBox="0 0 345 118" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<circle cx="40" cy="60" r="20" fill="#fde2e0" stroke="#111" stroke-width="1.5"/><text x="40" y="64" text-anchor="middle" font-size="12" font-weight="bold">00</text>
<circle cx="125" cy="60" r="20" fill="#fde2e0" stroke="#111" stroke-width="1.5"/><text x="125" y="64" text-anchor="middle" font-size="12" font-weight="bold">01</text>
<circle cx="215" cy="60" r="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="215" y="64" text-anchor="middle" font-size="12" font-weight="bold">10</text>
<circle cx="305" cy="60" r="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="305" y="64" text-anchor="middle" font-size="12" font-weight="bold">11</text>
<polyline points="59,53 106,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="106.0,53.0 99.0,49.0 99.0,57.0" fill="#1a5fb4"/>
<polyline points="106,68 59,68" fill="none" stroke="#b45309" stroke-width="1.5"/><polygon points="59.0,68.0 66.0,72.0 66.0,64.0" fill="#b45309"/>
<text x="82.5" y="48" text-anchor="middle" font-size="11">T</text>
<text x="82.5" y="82" text-anchor="middle" font-size="11">N</text>
<polyline points="144,53 196,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="196.0,53.0 189.0,49.0 189.0,57.0" fill="#1a5fb4"/>
<polyline points="196,68 144,68" fill="none" stroke="#b45309" stroke-width="1.5"/><polygon points="144.0,68.0 151.0,72.0 151.0,64.0" fill="#b45309"/>
<text x="170.0" y="48" text-anchor="middle" font-size="11">T</text>
<text x="170.0" y="82" text-anchor="middle" font-size="11">N</text>
<polyline points="234,53 286,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="286.0,53.0 279.0,49.0 279.0,57.0" fill="#1a5fb4"/>
<polyline points="286,68 234,68" fill="none" stroke="#b45309" stroke-width="1.5"/><polygon points="234.0,68.0 241.0,72.0 241.0,64.0" fill="#b45309"/>
<text x="260.0" y="48" text-anchor="middle" font-size="11">T</text>
<text x="260.0" y="82" text-anchor="middle" font-size="11">N</text>
<text x="82" y="110" text-anchor="middle" font-size="11">predict not taken</text>
<text x="260" y="110" text-anchor="middle" font-size="11">predict taken</text>
<text x="170" y="20" text-anchor="middle" font-size="10">T = branch taken, N = not taken</text>
</g>
</svg>

**Collisions in a non-linear pipeline.** Write the reservation table (stages × cycles). If a stage is used at cycles $a$ and $b$, then the latency $b - a$ is **forbidden**, because two inputs that far apart would meet there. The smallest average latency over a repeating pattern of allowed latencies gives the best throughput.

**More stages are not always better.** Latch delay stays constant and branch penalties grow with depth, so there is a best number of stages.

## Solved examples

### Example 1 (easy): time and speedup

Stage delays are 6, 9, 7 and 8 ns and each latch adds 1 ns. Find the time for 100 instructions and the speedup.

- $t_p = 9 + 1 = 10$ ns; $T_{pipe} = (4 + 99) \times 10 = 1030$ ns.
- $t_n = 6+9+7+8 = 30$ ns; $T_{non} = 3000$ ns.
- $S = 3000/1030 \approx \mathbf{2.91}$. For very large $n$ it would be $30/10 = 3$.

### Example 2 (medium): stalls from several causes

A 5-stage pipeline has a 1 ns cycle. 20% of instructions are branches, 70% of them are taken, and a taken branch costs 3 cycles. 10% of instructions suffer a load-use stall of 1 cycle. The non-pipelined design takes 5 ns per instruction.

$$
\begin{aligned}CPI &= 1 + 0.2 \times 0.7 \times 3 + 0.1 \\ &= 1.52\end{aligned}
$$

$$
S = \frac{5}{1.52} \approx \mathbf{3.29}
$$

### Example 3 (GATE level): cycles with and without forwarding

```text
I1: LW   R1, 0(R9)
I2: ADD  R2, R1, R8
I3: SUB  R3, R2, R8
I4: SW   R3, 4(R9)
```

Pipeline IF, ID, EX, MEM, WB with write-then-read registers.

- **With forwarding:** only I1 → I2 (load-use) stalls, by 1. Cycles $= 5 + 4 - 1 + 1 = \mathbf{9}$.
- **Without:** each of the three neighbouring dependencies costs 2. Cycles $= 8 + 6 = \mathbf{14}$.

### Example 4 (GATE level): a taken branch in a program

A 5-stage pipeline has a 4 ns cycle. A program has 15 instructions, I1 to I15. I6 jumps to I12, and the target is known at the end of stage 4. Find the execution time.

- Executed: I1–I6 and I12–I15, so $n = 10$.
- Penalty: $4 - 1 = 3$ stalls.
- Cycles $= 5 + 10 - 1 + 3 = 17$; time $= 17 \times 4 = \mathbf{68}$ ns.

## Answers to the PDF's questions

The questions are shortened to their data. Page numbers are PDF pages; from this chapter on, the number printed on the page is one higher.

| Page | Question | Answer |
|---|---|---|
| 129 Q1 | Stages 10, 20, 15, 35, 10, 10 ns, buffer 30 ns, 1000 instructions | $1005 \times 65 = 65325$ ns = 65.325 µs |
| 130 Q2 | Speedup 10, efficiency 40%: stages | $10/0.4 = 25$ |
| 131 Q3 | 100, 200, 500 ns; the 500 ns stage is split into two of 250: throughput change | 2 → 4 MIPS: **100% increase**, option (a) |
| 132 Q4 | 10, 30, 45, 80, 35 ns, latch 20 ns: speedup | $200/100 = 2$ |
| 133 Q5 | P1: 6 stages, slowest 25 ns. P2: 4 stages of 10 ns. 2000 instructions: time saved | $50125 - 20030 = 30095$ ns |
| 134 Q6 | Non-pipelined: 40 ns cycle, CPI 5.4. Ideal 5-stage pipeline: speedup | 5, as the maximum for 5 stages (see the note) |
| 135 Q7 | Four instructions with different times in 4 stages | 25 / 13 = 1.92 |
| 147 Q8 | `ADD R1,R2,R3` then `SUB R2,R4,R5` | Anti dependency (WAR) |
| 147 Q9 | `DIV R1,R2,R3` then `ADD R1,R4,R3` | Output dependency (WAW) |
| 148 Q10 | Which one does *not* help with control hazards? | Operand forwarding |
| 148 Q11 | `MUL R1,R2,R3; ADD R5,R4,R1; SUB R1,R5,R2; DIV R3,R4,R5`: dependencies | RAW 3 + WAR 2 + WAW 1 = 6 |
| 149 Q12 | `MUL R3,R1,R2` then `DIV R5,R4,R3` | True dependency (RAW) |
| 152 Q13 | EX: DIV 3, MUL 2, SUB 1, ADD 1 cycles, in this order, 5 GHz | 11 cycles = 2.2 ns |
| 153 Q14 | A←B+C; B←A−C; C←B×A; A←C/B; B←A: RAW, WAR, WAW | **6, 8, 2** (see the warning) |
| 154 Q15 | LOAD, ADD, LOAD, SUB; one stage takes 3 cycles for LOAD; forwarding | 14 cycles |
| 155 Q16 | 6 stages, 10 ns, 40% branches known in the last stage | CPI $= 0.6 + 0.4 \times 6 = 3$; 30 ns |
| 156 Q17 | 4 GHz with 10 cycles against 2 GHz with 20% × 15 stalls | $2.5 / 2 = 1.25$ |
| 157 Q18 | 50% branches known after stage 3, 100 ns | CPI 2; 5 MIPS |
| 158 Q19 | 40% jumps (30% of them conditional, 60% of those taken), target in stage 4 | Stalls 1.056; $5/2.056 = 2.43$ |
| 159 Q20 | 8 stages, 3 ns, I5 jumps to I17, 20 instructions, target in the last stage | $8 + 9 - 1 + 7 = 23$ cycles = 69 ns |

**Q7 step by step.** An instruction leaves a stage only when the next stage is free:

| | S1 | S2 | S3 | S4 |
|---|:-:|:-:|:-:|:-:|
| I1 | 1–2 | 3 | 4 | 5–7 |
| I2 | 3 | 4–6 | 7–8 | 9 |
| I3 | 4 | 7 | 9–11 | 12 |
| I4 | 7–8 | 9 | 12 | 13 |

**Q6.** The PDF divides the 40 ns *cycle* by 5 and ignores the CPI of 5.4. One instruction really takes $5.4 \times 40 = 216$ ns. Splitting that evenly over 5 stages gives 43.2 ns per stage and a speedup of 5. If the pipeline kept the 40 ns cycle with CPI 1, the speedup would be 5.4.

> [!WARNING]
> **Two printed answers are wrong.**
>
> - **Q3 (p. 131)** is marked (c) 40%, but its own working ends at 100%, which is option (a).
> - **Q14 (p. 153)** is marked 4, 8, 2. The true dependencies are I1–I0 (A), I2–I0 (A), I2–I1 (B), I3–I1 (B), I3–I2 (C) and I4–I3 (A): **six**. The PDF leaves out I2–I0 and I3–I1 because they are not neighbours, but it counts distant pairs for WAR, and also for RAW in Q11. The result 6, 8, 2 is not among the options.

## Common traps

- Adding the latch delay to the non-pipelined time.
- Using the average stage delay instead of the maximum.
- Taking $S = k$ when the stages are unbalanced, there are latches, or $n$ is small.
- Counting instructions that a taken branch skips.
- Charging the penalty for not-taken branches when the question says that they cost nothing.
- Assuming that forwarding removes the load-use stall.
- Confusing the CPI of a branch ($1 + $ penalty) with the penalty.
- Taking register renaming as a cure for RAW. It cures only WAR and WAW.

## How GATE asks it

| Pattern | Verified examples |
|---|---|
| Cycles for a code sequence when EX takes 1, 3 or 6 cycles, with forwarding | GATE CSE 2010 (answer 15), 2015 Set 2 (answer 13) |
| Time of a program with one taken branch | GATE CSE 2013: 5 stages, slowest 10 ns, buffer 1 ns, I4 jumps to I9 in 12 instructions: 165 ns |
| Speedup when a fraction of instructions stalls | GATE CSE 2014 Set 1: 6 stages, 25% with 2 stalls: 4 |
| Speedup with a slower pipelined clock and several stall causes | GATE CSE 2020: about 2.16 |
| Purpose of register renaming | GATE CSE 2012 |
| Which instruction can fill the delay slot | GATE CSE 2008 |
| Clock frequency from stage latencies | GATE CSE 2014 Set 3 |

## Summary

1. $t_p = \max(\text{stage}) + \text{latch}$; time $= (k + n - 1 + \text{stalls})\,t_p$.
2. Speedup is at most $k$; efficiency $= S/k$.
3. Structural: split the resource. Data: forward, schedule, rename. Control: predict, delay, flush.
4. RAW is real. WAR and WAW come from reusing names.
5. With forwarding, only load-use costs a cycle.
6. Penalty = (stage where the target is known) − 1.
