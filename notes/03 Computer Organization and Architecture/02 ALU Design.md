---
title: ALU Design
---

The ALU is the part of the CPU that computes. This page covers what surrounds it (registers, buses, control signals) and how the unit itself is built from adders, multiplexers and shifters.

## The CPU has three parts

A program is a set of instructions stored in memory. The CPU executes them using three internal parts:

| Part | Job |
|---|---|
| Registers | Hold data, addresses and instructions |
| ALU | Performs arithmetic and logic operations |
| Control unit (CU) | Generates the signals that make everything happen in order |

<svg viewBox="0 0 352 244" width="352" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="8" y="10" width="124" height="196" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="70" y="26" text-anchor="middle" font-size="12" font-weight="bold">ALU</text>
<rect x="166" y="10" width="34" height="196" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
<text x="183" y="112" transform="rotate(-90 183 108)" font-size="11">Internal CPU bus</text>
<rect x="240" y="10" width="104" height="90" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="292.0" y="59.0" font-size="12">Registers</text>
<rect x="240" y="140" width="104" height="40" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="292.0" y="164.0" font-size="12">Control unit</text>
<rect x="18" y="38" width="104" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="56.0" font-size="11">Status flags</text>
<polyline points="144.0,52 123,52" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="123.0,52.0 130.0,56.0 130.0,48.0" fill="#1a5fb4"/><polyline points="144.0,52 165,52" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,52.0 158.0,48.0 158.0,56.0" fill="#1a5fb4"/>
<rect x="18" y="78" width="104" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="96.0" font-size="11">Shifter</text>
<polyline points="144.0,92 123,92" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="123.0,92.0 130.0,96.0 130.0,88.0" fill="#1a5fb4"/><polyline points="144.0,92 165,92" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,92.0 158.0,88.0 158.0,96.0" fill="#1a5fb4"/>
<rect x="18" y="118" width="104" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="136.0" font-size="11">Complementer</text>
<polyline points="144.0,132 123,132" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="123.0,132.0 130.0,136.0 130.0,128.0" fill="#1a5fb4"/><polyline points="144.0,132 165,132" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,132.0 158.0,128.0 158.0,136.0" fill="#1a5fb4"/>
<rect x="18" y="158" width="104" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="176.0" font-size="11">Arithmetic, logic</text>
<polyline points="144.0,172 123,172" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="123.0,172.0 130.0,176.0 130.0,168.0" fill="#1a5fb4"/><polyline points="144.0,172 165,172" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,172.0 158.0,168.0 158.0,176.0" fill="#1a5fb4"/>
<polyline points="220.0,30 201,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="201.0,30.0 208.0,34.0 208.0,26.0" fill="#1a5fb4"/><polyline points="220.0,30 239,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="239.0,30.0 232.0,26.0 232.0,34.0" fill="#1a5fb4"/>
<polyline points="220.0,80 201,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="201.0,80.0 208.0,84.0 208.0,76.0" fill="#1a5fb4"/><polyline points="220.0,80 239,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="239.0,80.0 232.0,76.0 232.0,84.0" fill="#1a5fb4"/>
<polyline points="292,120.0 292,101" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="292.0,101.0 296.0,108.0 288.0,108.0" fill="#1a5fb4"/><polyline points="292,120.0 292,139" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="292.0,139.0 288.0,132.0 296.0,132.0" fill="#1a5fb4"/>
<polyline points="292,180 292,222 70,222 70,207" fill="none" stroke="#b45309" stroke-width="1.5"/><polygon points="70.0,207.0 74.0,214.0 66.0,214.0" fill="#b45309"/>
<polyline points="220,222 220,190 201,190" fill="none" stroke="#b45309" stroke-width="1.5"/><polygon points="201.0,190.0 208.0,194.0 208.0,186.0" fill="#b45309"/>
<text x="150" y="238" text-anchor="middle" font-size="11">control paths</text>
</g>
</svg>

The four blocks inside the ALU are the **status flags**, the **shifter**, the **complementer** (needed for subtraction) and the **arithmetic and Boolean logic** circuits. They exchange data with the registers over the **internal CPU bus**. The control unit sends control paths to the ALU, the registers and the bus.

### Registers

A register accepts, stores and transfers data or instructions inside the CPU. It is a group of flip-flops and gates: each **flip-flop stores one bit**, and the **gates control when bits enter and leave**. This makes registers the fastest storage in the computer.

### ALU

Every other unit (control unit, registers, memory, I/O) exists to bring data to the ALU and take the results away.

<svg viewBox="-20 0 360 96" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="125" y="14" width="90" height="70" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="53.0" font-size="14">ALU</text>
<polyline points="60,32 124,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="124.0,32.0 117.0,28.0 117.0,36.0" fill="#1a5fb4"/>
<text x="56" y="36" text-anchor="end" font-size="11">Control unit</text>
<polyline points="75,66 124,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="124.0,66.0 117.0,62.0 117.0,70.0" fill="#1a5fb4"/>
<text x="70" y="70" text-anchor="end" font-size="11">Registers</text>
<polyline points="215,32 268,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="268.0,32.0 261.0,28.0 261.0,36.0" fill="#1a5fb4"/>
<text x="273" y="36" text-anchor="start" font-size="11">Flags</text>
<polyline points="215,66 268,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="268.0,66.0 261.0,62.0 261.0,70.0" fill="#1a5fb4"/>
<text x="273" y="70" text-anchor="start" font-size="11">Registers</text>
</g>
</svg>

1. The operands come from registers.
2. The control unit selects the operation and controls the movement of data in and out.
3. The result goes to a specified register.
4. The ALU sets **flags** that describe the result.

> [!WARNING]
> A result that does not fit is reported by **two different flags**. For unsigned numbers it is the **carry**; for signed (2's complement) numbers it is the **overflow**. They are independent.

### Control unit in brief

The control unit directs the processor. It turns what it receives into control signals, which tell the hardware which operation to perform.

- **Inputs:** the decoded instruction from IR, the flags, the clock, and signals from the control bus such as interrupts.
- **Outputs:** signals inside the CPU, and signals to the control bus.

Its design is topic 03.03.

## Buses

A **bus** is a shared set of wires connecting two or more devices. Each line carries one binary signal at a time. A signal placed by one device can be received by all the others, so only **one** device may drive the bus at a time.

### System bus

The system bus connects the CPU, memory and I/O. It has three groups of lines:

| Lines | Carry | Width tells you |
|---|---|---|
| Data bus | Data and instructions | How many bits move at once, usually the word length |
| Address bus | The address of the data on the data bus | The number of addressable locations |
| Control bus | Commands (memory read, memory write, I/O read, I/O write) and timing signals | |

Timing signals say **when** the address and data are valid. Control signals say **what** to do.

$$
\text{memory capacity} = 2^{a} \times d \text{ bits}
$$

Here $a$ is the number of address lines and $d$ is the number of bits stored at each address. $d$ equals the data bus width when every address holds one full word.

### Single bus

The units must be connected in some organized way, and one shared bus is the simplest.

<svg viewBox="0 0 350 106" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="8" y="8" width="74" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="45.0" y="29.0" font-size="12">Input</text>
<rect x="92" y="8" width="74" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="129.0" y="29.0" font-size="12">Output</text>
<rect x="176" y="8" width="74" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="213.0" y="29.0" font-size="12">Memory</text>
<rect x="260" y="8" width="74" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="297.0" y="29.0" font-size="12">Processor</text>
<polyline points="8,80 340,80" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="174" y="98" text-anchor="middle" font-size="11">System bus: data, address and control lines</text>
<polyline points="45,42 45,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="45.0,79.0 41.0,72.0 49.0,72.0" fill="#1a5fb4"/>
<polyline points="129,80 129,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="129.0,43.0 133.0,50.0 125.0,50.0" fill="#1a5fb4"/>
<polyline points="213,61.0 213,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="213.0,43.0 217.0,50.0 209.0,50.0" fill="#1a5fb4"/><polyline points="213,61.0 213,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="213.0,79.0 209.0,72.0 217.0,72.0" fill="#1a5fb4"/>
<polyline points="297,61.0 297,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="297.0,43.0 301.0,50.0 293.0,50.0" fill="#1a5fb4"/><polyline points="297,61.0 297,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="297.0,79.0 293.0,72.0 301.0,72.0" fill="#1a5fb4"/>
</g>
</svg>

Instructions and data use the same bus. Input devices only put data on it, output devices only take data from it, and memory and the processor do both.

| Advantages | Disadvantages |
|---|---|
| Cheap | One transfer at a time, so only two units use it at any moment |
| Few registers | Little concurrency |
| Easy to attach new devices | More cycles, so slower execution |

### Why multiple buses

A single bus becomes slow for two reasons:

1. **More devices mean a longer bus**, so propagation delay grows and devices need longer to coordinate its use.
2. **The total demand can reach the bus capacity**, and the bus becomes a bottleneck.

The solution is several buses, usually arranged in a hierarchy, so that devices can work at the same time.

| | Single bus | Multiple buses |
|---|---|---|
| Cycles per operation | More | Fewer |
| Concurrency | Low | High |
| Cost | Low | High |

## Data path

The data path is the registers, the ALU and the buses between them. The number of internal buses decides how many cycles an operation takes.

### Control signals for a register transfer

Every micro-operation happens because some control signals are switched on. They are binary inputs to gates, and they activate an ALU function, a data path or an external interface.

The general-purpose and special-purpose registers share a common path. Each register $R$ has two signals:

- $R_{out} = 1$: the register places its content **on the bus**.
- $R_{in} = 1$: the register loads **from the bus**.

So R2 ← R1 needs $R1_{out}$ and $R2_{in}$ in the same cycle.

> [!TIP]
> In and out are seen from the **register**, not from the bus.

> [!WARNING]
> In one cycle a bus carries one value. Only one "out" may be active on it, but any number of "in" signals may be active together.

### Single-bus data path

An adder needs both operands at once, but one bus brings only one. Two extra registers solve this: **Y** holds the first operand and **Z** catches the result, because the bus is busy with the second operand while the ALU works.

<svg viewBox="0 0 340 282" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<line x1="60" y1="12" x2="60" y2="262" stroke="#111" stroke-width="3"/>
<text x="66" y="274" text-anchor="middle" font-size="11">Internal bus</text>
<rect x="118" y="18" width="80" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="158.0" y="36.0" font-size="11">PC</text>
<polyline points="89.0,32 61,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="61.0,32.0 68.0,36.0 68.0,28.0" fill="#1a5fb4"/><polyline points="89.0,32 117,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,32.0 110.0,28.0 110.0,36.0" fill="#1a5fb4"/>
<rect x="118" y="66" width="80" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="158.0" y="84.0" font-size="11">MAR</text>
<polyline points="60,80 117,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,80.0 110.0,76.0 110.0,84.0" fill="#1a5fb4"/>
<rect x="118" y="114" width="80" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="158.0" y="132.0" font-size="11">MDR</text>
<polyline points="89.0,128 61,128" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="61.0,128.0 68.0,132.0 68.0,124.0" fill="#1a5fb4"/><polyline points="89.0,128 117,128" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,128.0 110.0,124.0 110.0,132.0" fill="#1a5fb4"/>
<rect x="118" y="162" width="80" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="158.0" y="180.0" font-size="11">IR</text>
<polyline points="89.0,176 61,176" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="61.0,176.0 68.0,180.0 68.0,172.0" fill="#1a5fb4"/><polyline points="89.0,176 117,176" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,176.0 110.0,172.0 110.0,180.0" fill="#1a5fb4"/>
<rect x="118" y="210" width="80" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="158.0" y="228.0" font-size="11">R0 ... Rn-1</text>
<polyline points="89.0,224 61,224" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="61.0,224.0 68.0,228.0 68.0,220.0" fill="#1a5fb4"/><polyline points="89.0,224 117,224" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,224.0 110.0,220.0 110.0,228.0" fill="#1a5fb4"/>
<rect x="250" y="18" width="60" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="280.0" y="35.0" font-size="12">Y</text>
<polyline points="60,8 280,8" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="280,8 280,17" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="280.0,17.0 276.0,10.0 284.0,10.0" fill="#1a5fb4"/>
<path d="M236 88 L270 88 L280 98 L290 88 L324 88 L306 130 L254 130 Z" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="280" y="118" text-anchor="middle" font-size="12">ALU</text>
<polyline points="280,44 280,66 305,66 305,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="305.0,87.0 301.0,80.0 309.0,80.0" fill="#1a5fb4"/>
<polyline points="60,252 218,252 218,74 254,74" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="254,74 254,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="254.0,87.0 250.0,80.0 258.0,80.0" fill="#1a5fb4"/>
<rect x="250" y="156" width="60" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="280.0" y="173.0" font-size="12">Z</text>
<polyline points="280,130 280,155" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="280.0,155.0 276.0,148.0 284.0,148.0" fill="#1a5fb4"/>
<polyline points="280,182 280,262" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="280,262 61,262" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="61.0,262.0 68.0,266.0 68.0,258.0" fill="#1a5fb4"/>
<text x="234" y="250" text-anchor="start" font-size="12"></text>
</g>
</svg>

R3 ← R1 + R2 takes **3 cycles**:

| Cycle | Signals | Effect |
|:-:|---|---|
| 1 | $R1_{out}$, $Y_{in}$ | Y ← R1 |
| 2 | $R2_{out}$, Add, $Z_{in}$ | Z ← Y + R2 |
| 3 | $Z_{out}$, $R3_{in}$ | R3 ← Z |

### Three-bus data path

<svg viewBox="0 0 345 410" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="22" y="12" text-anchor="middle" font-size="11">Bus P</text>
<text x="62" y="12" text-anchor="middle" font-size="11">Bus Q</text>
<text x="318" y="12" text-anchor="middle" font-size="11">Bus S</text>
<line x1="22" y1="18" x2="22" y2="372" stroke="#111" stroke-width="3"/>
<line x1="62" y1="18" x2="62" y2="372" stroke="#111" stroke-width="3"/>
<line x1="318" y1="18" x2="318" y2="372" stroke="#111" stroke-width="3"/>
<rect x="170" y="20" width="96" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="218.0" y="37.0" font-size="11">Incrementer</text>
<polyline points="200,60 200,47" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200.0,47.0 204.0,54.0 196.0,54.0" fill="#1a5fb4"/>
<polyline points="236,46 236,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="236.0,59.0 232.0,52.0 240.0,52.0" fill="#1a5fb4"/>
<rect x="170" y="60" width="96" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="77.0" font-size="11">PC</text>
<polyline points="170,73 64,73" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="64.0,73.0 71.0,77.0 71.0,69.0" fill="#1a5fb4"/>
<polyline points="318,73 267,73" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="267.0,73.0 274.0,77.0 274.0,69.0" fill="#1a5fb4"/>
<rect x="170" y="102" width="96" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="119.0" font-size="11">Register file</text>
<polyline points="170,110 24,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="24.0,110.0 31.0,114.0 31.0,106.0" fill="#1a5fb4"/>
<polyline points="170,122 64,122" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="64.0,122.0 71.0,126.0 71.0,118.0" fill="#1a5fb4"/>
<polyline points="318,115 267,115" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="267.0,115.0 274.0,119.0 274.0,111.0" fill="#1a5fb4"/>
<path d="M170 148 L266 162 L266 194 L170 208 L170 186 L178 178 L170 170 Z" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="222" y="182" text-anchor="middle" font-size="12">ALU</text>
<text x="182" y="164" text-anchor="start" font-size="10">P</text>
<text x="182" y="200" text-anchor="start" font-size="10">Q</text>
<rect x="110" y="142" width="34" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="127.0" y="162.0" font-size="10">MUX</text>
<polyline points="144,158 169,158" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,158.0 162.0,154.0 162.0,162.0" fill="#1a5fb4"/>
<text x="96" y="140" text-anchor="middle" font-size="10">constant</text>
<polyline points="96,144 96,150" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="96,150 109,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,150.0 102.0,146.0 102.0,154.0" fill="#1a5fb4"/>
<polyline points="22,166 109,166" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,166.0 102.0,162.0 102.0,170.0" fill="#1a5fb4"/>
<polyline points="62,198 169,198" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,198.0 162.0,194.0 162.0,202.0" fill="#1a5fb4"/>
<polyline points="266,178 317,178" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="317.0,178.0 310.0,174.0 310.0,182.0" fill="#1a5fb4"/>
<rect x="170" y="222" width="96" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="218.0" y="239.0" font-size="11">Instruction decoder</text>
<polyline points="170,235 24,235" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="24.0,235.0 31.0,239.0 31.0,231.0" fill="#1a5fb4"/>
<polyline points="218,268 218,249" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="218.0,249.0 222.0,256.0 214.0,256.0" fill="#1a5fb4"/>
<rect x="170" y="268" width="96" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="285.0" font-size="11">IR</text>
<polyline points="318,281 267,281" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="267.0,281.0 274.0,285.0 274.0,277.0" fill="#1a5fb4"/>
<rect x="170" y="306" width="96" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="323.0" font-size="11">MDR</text>
<polyline points="170,313 24,313" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="24.0,313.0 31.0,317.0 31.0,309.0" fill="#1a5fb4"/>
<polyline points="170,325 64,325" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="64.0,325.0 71.0,329.0 71.0,321.0" fill="#1a5fb4"/>
<polyline points="318,319 267,319" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="267.0,319.0 274.0,323.0 274.0,315.0" fill="#1a5fb4"/>
<rect x="170" y="344" width="96" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="361.0" font-size="11">MAR</text>
<polyline points="318,357 267,357" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="267.0,357.0 274.0,361.0 274.0,353.0" fill="#1a5fb4"/>
<polyline points="190,338 130,338 130,380" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="190,338 190,333" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="190.0,333.0 194.0,340.0 186.0,340.0" fill="#1a5fb4"/>
<polyline points="130,338 130,390" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="130.0,390.0 126.0,383.0 134.0,383.0" fill="#1a5fb4"/>
<polyline points="130,350 130,388" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="130.0,388.0 126.0,381.0 134.0,381.0" fill="#1a5fb4"/>
<text x="130" y="402" text-anchor="middle" font-size="10">memory data lines</text>
<polyline points="218,370 218,388" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="218.0,388.0 214.0,381.0 222.0,381.0" fill="#1a5fb4"/>
<text x="236" y="402" text-anchor="middle" font-size="10">address lines</text>
</g>
</svg>

- Buses **P** and **Q** carry the two source operands to the P and Q inputs of the ALU.
- Bus **S** carries the result to its destination.
- The ALU can also **pass one operand through unchanged** to bus S. This is how a plain register copy is done.
- The register file puts out two registers at once and loads a third, so it has two read ports and one write port.
- The **MUX** at input P selects bus P or a constant (for example 4, for stepping an address).
- The PC has its own **incrementer**, so the ALU is free while the PC advances.
- MAR drives the address lines. MDR connects to the memory data lines in both directions.
- Immediate fields come from the instruction decoder.

R3 ← R1 + R2 now takes **1 cycle**: $R1_{outP}$, $R2_{outQ}$, Add, $R3_{inS}$. Y and Z are not needed.

| Data path | Cycles for R3 ← R1 + R2 | Temporary registers |
|---|:-:|---|
| One bus | 3 | Y and Z |
| Two buses (one for the sources, one for the result) | 2 | Y |
| Three buses | 1 | None |

> [!IMPORTANT]
> GATE's usual question is the **minimum** number of cycles. Write one line per cycle, allow one value per bus, and overlap whatever does not conflict.

## Extra (not in PDF): designing the ALU

The PDF stops at the block diagram. The syllabus says "design of arithmetic and logic unit", so here is the inside.

### One bit slice

An $n$-bit ALU is $n$ identical 1-bit slices joined by the carry chain. Every slice computes all functions at the same time, and a MUX selects one.

<svg viewBox="0 0 348 208" width="348" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="120" y="16" width="92" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="166.0" y="40.0" font-size="11">Logic (Ai, Bi)</text>
<rect x="120" y="76" width="92" height="40" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="166.0" y="100.0" font-size="11">Full adder</text>
<rect x="120" y="136" width="92" height="40" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/><text x="166.0" y="160.0" font-size="11">Shift path</text>
<rect x="36" y="84" width="52" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="62.0" y="102.0" font-size="10">Y MUX</text>
<polyline points="14,24 119,24" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="10" y="20" text-anchor="start" font-size="11">Ai</text>
<polyline points="24,24 24,66 104,66 104,84" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="104,84 119,84" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="119.0,84.0 112.0,80.0 112.0,88.0" fill="#1a5fb4"/>
<polyline points="88,100 119,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="119.0,100.0 112.0,96.0 112.0,104.0" fill="#1a5fb4"/>
<text x="10" y="136" text-anchor="start" font-size="11">Bi</text>
<polyline points="30,132 60,132 60,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="60.0,113.0 64.0,120.0 56.0,120.0" fill="#1a5fb4"/>
<text x="62" y="78" text-anchor="middle" font-size="10">S1 S0</text>
<text x="166" y="130" text-anchor="middle" font-size="10"></text>
<text x="222" y="72" text-anchor="start" font-size="10">Ci+1</text>
<polyline points="190,76 190,68 216,68" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="216,122 190,122 190,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="190.0,117.0 194.0,124.0 186.0,124.0" fill="#1a5fb4"/>
<text x="220" y="126" text-anchor="start" font-size="10">Ci</text>
<path d="M262 30 L300 50 L300 142 L262 162 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="281" y="100" text-anchor="middle" font-size="11">MUX</text>
<polyline points="212,48 261,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="261.0,48.0 254.0,44.0 254.0,52.0" fill="#1a5fb4"/>
<polyline points="212,96 261,96" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="261.0,96.0 254.0,92.0 254.0,100.0" fill="#1a5fb4"/>
<polyline points="212,148 261,148" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="261.0,148.0 254.0,144.0 254.0,152.0" fill="#1a5fb4"/>
<polyline points="300,96 326,96" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="326.0,96.0 319.0,92.0 319.0,100.0" fill="#1a5fb4"/>
<text x="330" y="100" text-anchor="start" font-size="11">Fi</text>
<polyline points="281,190 281,154" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="281.0,154.0 285.0,161.0 277.0,161.0" fill="#1a5fb4"/>
<text x="281" y="202" text-anchor="middle" font-size="10">operation select</text>
</g>
</svg>

### Arithmetic unit from one adder

Feed the full adders with $A$, a selected value $Y$ and the carry-in $C_{in}$, so that $D = A + Y + C_{in}$. A 4×1 MUX in each slice selects $Y$ from $B$, $\bar{B}$, 0 or 1.

| $S_1 S_0$ | $Y$ | $C_{in}=0$ | $C_{in}=1$ |
|:-:|:-:|---|---|
| 00 | $B$ | $A+B$ | $A+B+1$ |
| 01 | $\bar{B}$ | $A-B-1$ | $A-B$ |
| 10 | all 0s | $A$ | $A+1$ |
| 11 | all 1s | $A-1$ | $A$ |

It works because in 2's complement $\bar{B} = -B-1$ and a word of all 1s is $-1$. Seven different operations come from one adder.

### Adder-subtractor

If only $A+B$ and $A-B$ are needed, one XOR gate per bit replaces the MUX. A mode bit $M$ goes to every XOR and to $C_0$.

<svg viewBox="0 0 350 172" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="10" y="14" text-anchor="start" font-size="12" font-weight="bold">M = 0: A + B     M = 1: A - B</text>
<rect x="258" y="92" width="54" height="36" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="285.0" y="114.0" font-size="11">FA0</text>
<text x="270" y="38" text-anchor="middle" font-size="11">A0</text>
<polyline points="270,42 270,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="270.0,91.0 266.0,84.0 274.0,84.0" fill="#1a5fb4"/>
<rect x="282" y="54" width="34" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="299.0" y="68.0" font-size="9">XOR</text>
<text x="292" y="32" text-anchor="middle" font-size="11">B0</text>
<polyline points="292,36 292,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="292.0,53.0 288.0,46.0 296.0,46.0" fill="#1a5fb4"/>
<polyline points="298,74 298,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="298.0,91.0 294.0,84.0 302.0,84.0" fill="#1a5fb4"/>
<polyline points="308,44 308,53" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="285,128 285,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="285.0,150.0 281.0,143.0 289.0,143.0" fill="#1a5fb4"/>
<text x="285" y="163" text-anchor="middle" font-size="11">S0</text>
<polyline points="258,110 233,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="233.0,110.0 240.0,114.0 240.0,106.0" fill="#1a5fb4"/>
<text x="246" y="104" text-anchor="middle" font-size="9">C1</text>
<rect x="178" y="92" width="54" height="36" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="205.0" y="114.0" font-size="11">FA1</text>
<text x="190" y="38" text-anchor="middle" font-size="11">A1</text>
<polyline points="190,42 190,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="190.0,91.0 186.0,84.0 194.0,84.0" fill="#1a5fb4"/>
<rect x="202" y="54" width="34" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="219.0" y="68.0" font-size="9">XOR</text>
<text x="212" y="32" text-anchor="middle" font-size="11">B1</text>
<polyline points="212,36 212,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="212.0,53.0 208.0,46.0 216.0,46.0" fill="#1a5fb4"/>
<polyline points="218,74 218,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="218.0,91.0 214.0,84.0 222.0,84.0" fill="#1a5fb4"/>
<polyline points="228,44 228,53" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="205,128 205,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="205.0,150.0 201.0,143.0 209.0,143.0" fill="#1a5fb4"/>
<text x="205" y="163" text-anchor="middle" font-size="11">S1</text>
<polyline points="178,110 153,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="153.0,110.0 160.0,114.0 160.0,106.0" fill="#1a5fb4"/>
<text x="166" y="104" text-anchor="middle" font-size="9">C2</text>
<rect x="98" y="92" width="54" height="36" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="125.0" y="114.0" font-size="11">FA2</text>
<text x="110" y="38" text-anchor="middle" font-size="11">A2</text>
<polyline points="110,42 110,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="110.0,91.0 106.0,84.0 114.0,84.0" fill="#1a5fb4"/>
<rect x="122" y="54" width="34" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="139.0" y="68.0" font-size="9">XOR</text>
<text x="132" y="32" text-anchor="middle" font-size="11">B2</text>
<polyline points="132,36 132,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="132.0,53.0 128.0,46.0 136.0,46.0" fill="#1a5fb4"/>
<polyline points="138,74 138,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="138.0,91.0 134.0,84.0 142.0,84.0" fill="#1a5fb4"/>
<polyline points="148,44 148,53" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="125,128 125,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="125.0,150.0 121.0,143.0 129.0,143.0" fill="#1a5fb4"/>
<text x="125" y="163" text-anchor="middle" font-size="11">S2</text>
<polyline points="98,110 73,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="73.0,110.0 80.0,114.0 80.0,106.0" fill="#1a5fb4"/>
<text x="86" y="104" text-anchor="middle" font-size="9">C3</text>
<rect x="18" y="92" width="54" height="36" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="45.0" y="114.0" font-size="11">FA3</text>
<text x="30" y="38" text-anchor="middle" font-size="11">A3</text>
<polyline points="30,42 30,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="30.0,91.0 26.0,84.0 34.0,84.0" fill="#1a5fb4"/>
<rect x="42" y="54" width="34" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="59.0" y="68.0" font-size="9">XOR</text>
<text x="52" y="32" text-anchor="middle" font-size="11">B3</text>
<polyline points="52,36 52,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="52.0,53.0 48.0,46.0 56.0,46.0" fill="#1a5fb4"/>
<polyline points="58,74 58,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="58.0,91.0 54.0,84.0 62.0,84.0" fill="#1a5fb4"/>
<polyline points="68,44 68,53" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="45,128 45,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="45.0,150.0 41.0,143.0 49.0,143.0" fill="#1a5fb4"/>
<text x="45" y="163" text-anchor="middle" font-size="11">S3</text>
<polyline points="68,44 332,44" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="332,44 332,110" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="332,110 313,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="313.0,110.0 320.0,114.0 320.0,106.0" fill="#1a5fb4"/>
<text x="336" y="40" text-anchor="start" font-size="11">M</text>
<polyline points="18,110 4,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="4.0,110.0 11.0,114.0 11.0,106.0" fill="#1a5fb4"/>
<text x="8" y="104" text-anchor="middle" font-size="9">C4</text>
</g>
</svg>

$B_i \oplus M$ is $B_i$ when $M=0$ and $\bar{B_i}$ when $M=1$, so

$$
S = A + (B \oplus M) + M
$$

### Logic unit and shifter

The logic unit is a set of gates (AND, OR, XOR, NOT) and a MUX per bit. There is **no carry**, so its delay does not depend on $n$.

A **barrel shifter** shifts by any amount in one pass. Stage $k$ shifts by $2^k$ or passes the word on, controlled by bit $k$ of the shift amount. For $n$ bits ($n$ a power of 2):

$$
\text{stages} = \log_2 n
$$

$$
\text{2×1 MUXes} = n \log_2 n
$$

### Flags

For an $n$-bit result $S$ with carries $C_{n-1}$ into and $C_n$ out of the sign bit:

| Flag | Logic | Meaning when 1 |
|---|---|---|
| Zero, Z | NOR of all result bits | Result is 0 |
| Sign, N | $S_{n-1}$ | Result looks negative |
| Carry, C | $C_n$ | Unsigned addition did not fit |
| Overflow, V | $C_n \oplus C_{n-1}$ | Signed result did not fit |

An equal form uses only the sign bits of the two adder inputs and the result, where $b$ is the bit after the XOR gate:

$$
V = a\,b\,\bar{s} + \bar{a}\,\bar{b}\,s
$$

Adding numbers of **opposite** signs never overflows.

**Subtraction.** $A - B$ is computed as $A + \bar{B} + 1$, so $C_n = 1$ means **no borrow**. Some processors, such as x86, store the inverse in the carry flag, so that the flag means "borrow".

**Comparison** uses $A - B$ and its flags ($C$ is the raw adder carry):

| Condition | Unsigned | Signed |
|---|---|---|
| $A = B$ | $Z = 1$ | $Z = 1$ |
| $A < B$ | $C = 0$ | $N \oplus V = 1$ |
| $A \ge B$ | $C = 1$ | $N \oplus V = 0$ |

> [!WARNING]
> $N = 1$ alone does not mean $A < B$ for signed numbers. When the subtraction overflows, the sign bit is wrong, and $V$ corrects it.

### Speed of the adder

The carry chain is the slowest path, so it sets the ALU's delay.

**Ripple carry.** Each stage waits for the previous carry. With $t_c$ for carry and $t_s$ for sum per full adder:

$$
T = (n-1)\,t_c + \max(t_c, t_s)
$$

Add one XOR delay in front for an adder-subtractor, and the output MUX and zero-detect delays behind if they are asked for.

**Carry look-ahead (CLA).** Define for each bit

$$
G_i = A_i B_i, \qquad P_i = A_i \oplus B_i
$$

$$
C_{i+1} = G_i + P_i C_i, \qquad S_i = P_i \oplus C_i
$$

Expanding removes the chain:

$$
C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0
$$

Every carry becomes a two-level circuit of the inputs, so all carries are ready together. The cost is large fan-in, so practical adders use 4-bit CLA blocks.

| | Ripple carry | CLA |
|---|---|---|
| Delay | Grows as $n$ | Nearly constant in a block; $\log n$ with several levels |
| Hardware | Small | Large |

### Multiplication and division hardware

The ALU's adder is reused, one step per bit:

| Operation | Registers | Each of the $n$ steps |
|---|---|---|
| Unsigned multiply | M (multiplicand), A = 0, Q (multiplier), C | If $Q_0 = 1$, A ← A + M; then shift C, A, Q right |
| Booth (signed) multiply | M, A = 0, Q, $Q_{-1} = 0$ | $Q_0 Q_{-1}$ = 10: A ← A − M; 01: A ← A + M; then arithmetic shift right |
| Restoring division | M (divisor), A = 0, Q (dividend) | Shift A, Q left; A ← A − M; if A is negative, $Q_0$ = 0 and add M back, else $Q_0$ = 1 |

The product of two $n$-bit numbers needs $2n$ bits and sits in A and Q. The arithmetic itself is topic 02.05.

## Solved examples

### Example 1 (easy): flags of an addition

An 8-bit ALU adds `0x7A` and `0x5C`. Find the result and the flags.

$122 + 92 = 214 =$ `0xD6` = `1101 0110`.

- C = 0, because 214 fits in 8 unsigned bits.
- N = 1 and Z = 0.
- V = 1: two positive numbers gave a negative result. 214 is above the signed limit of 127.

### Example 2 (medium): subtraction and comparison

A 4-bit adder-subtractor has A = `0101`, B = `1001`, M = 1. Find S and the flags, then compare A and B.

The XOR gates give $\bar{B}$ = `0110`, and $C_0 = 1$:

$$
0101 + 0110 + 1 = 1100
$$

with $C_4 = 0$ and $C_3 = 1$.

$$
V = C_4 \oplus C_3 = 1
$$

So S = `1100`, C = 0, V = 1, N = 1, Z = 0.

- **Unsigned:** C = 0, so A < B. Indeed $5 < 9$.
- **Signed:** $N \oplus V = 0$, so A ≥ B. Indeed $5 > -7$. The true difference 12 does not fit in 4 bits, which is why V = 1.

### Example 3 (GATE level): critical path

A 16-bit ripple adder-subtractor uses XOR gates of 2 ns, and full adders with $t_c$ = 1.5 ns and $t_s$ = 2 ns. A result MUX (1 ns) and then a zero detector (1 ns) follow. When is the zero flag stable? The last stage contributes $\max(1.5, 2) = 2$ ns.

$$
2 + 15 \times 1.5 + 2 = 26.5 \text{ ns}
$$

Adding the MUX and the zero detector gives $26.5 + 1 + 1 = \mathbf{28.5}$ ns.

### Example 4 (GATE level): minimum cycles with memory

On the single-bus data path, find the minimum cycles to execute R1 ← R1 + M[R2] after the fetch. A memory read takes one cycle after MAR is loaded, and MDR is filled directly from the memory bus.

| Cycle | Internal bus | Memory |
|:-:|---|---|
| 1 | $R2_{out}$, $MAR_{in}$ | |
| 2 | $R1_{out}$, $Y_{in}$ | MDR ← M[MAR] |
| 3 | $MDR_{out}$, Add, $Z_{in}$ | |
| 4 | $Z_{out}$, $R1_{in}$ | |

**4 cycles.** The memory read does not use the internal bus, so Y is loaded in the same cycle. Without this overlap you would get 5.

## Common traps

- Treating carry and overflow as the same flag.
- Forgetting $C_0 = 1$ in subtraction. $A + \bar{B}$ alone is $A - B - 1$.
- Reading C = 1 after $A - B$ as a borrow when C is the raw adder carry.
- Using N alone for a signed comparison.
- Two "out" signals on one bus in the same cycle.
- Adding the sum delay for every stage of a ripple adder. Only the last stage counts it.
- Forgetting that the bus is free during a memory read.

## How GATE asks it

| Pattern | Verified examples |
|---|---|
| Minimum cycles on a single-bus data path | GATE CSE 2005 (two questions): `add R0, R1` needs 3; a call instruction needs 3 |
| Put the steps of R0 ← R1 + R2 in order on a data path with TEMP registers | GATE CSE 2020. Order: fetch address, load IR, first operand to TEMP1, add into TEMP2, write R0 |

Also be ready for: adder delay, flag values, the overflow condition, and the function realised by an adder with a MUX or XOR gates at its input.

## Summary

1. CPU = registers + ALU + control unit. The ALU takes operands from registers and returns a result and flags.
2. System bus = data, address and control lines. One bus carries one value at a time.
3. R3 ← R1 + R2: 3 cycles on one bus, 2 on two buses, 1 on three buses.
4. One adder gives add, subtract, increment, decrement and transfer by changing $Y$ and $C_{in}$.
5. V = $C_n \oplus C_{n-1}$; signed less-than is $N \oplus V$.
6. Ripple delay grows with $n$; look-ahead removes the chain at the cost of hardware.
