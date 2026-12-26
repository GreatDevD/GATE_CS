---
title: Control Unit Design
---

The control unit switches on the right signals in the right order. This page breaks an instruction into micro-operations, then shows the two ways to generate their signals: **hardwired** and **microprogrammed**.

## What the control unit does

The control unit directs the processor. It takes the instruction, the flags, the clock and external signals (such as interrupts), and produces two kinds of control signals:

- **Inside the CPU:** select the ALU operation, move data between registers, and control other internal work.
- **Outside the CPU:** commands on the control bus for exchanging data with memory and I/O.

It manages fetching, decoding, execution and storing of results, and decides which data moves where, and when. All of this is two basic tasks:

1. **Sequencing:** step through the micro-operations in the proper order for the program.
2. **Execution:** make each micro-operation happen.

## Micro-operations, micro-instructions, micro-programs

A program runs as a series of **instruction cycles**. Each has shorter sub-cycles (fetch, operand fetch, execute, interrupt), and each sub-cycle is one or more **micro-operations**.

<svg viewBox="0 0 350 194" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="110" y="8" width="130" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="175.0" y="25.0" font-size="12">Program</text>
<rect x="10" y="60" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="60.0" y="77.0" font-size="11">Instruction cycle</text>
<polyline points="175,34 175,46 60,46" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="60,46 60,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="60.0,59.0 56.0,52.0 64.0,52.0" fill="#1a5fb4"/>
<rect x="125" y="60" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="77.0" font-size="11">Instruction cycle</text>
<polyline points="175,34 175,46 175,46" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="175,46 175,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,59.0 171.0,52.0 179.0,52.0" fill="#1a5fb4"/>
<rect x="240" y="60" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="290.0" y="77.0" font-size="11">Instruction cycle</text>
<polyline points="175,34 175,46 290,46" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="290,46 290,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="290.0,59.0 286.0,52.0 294.0,52.0" fill="#1a5fb4"/>
<rect x="6" y="112" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="46.0" y="129.0" font-size="10">Fetch</text>
<polyline points="175,86 175,98 46,98" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="46,98 46,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="46.0,111.0 42.0,104.0 50.0,104.0" fill="#1a5fb4"/>
<rect x="93" y="112" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="133.0" y="129.0" font-size="10">Direct or indirect</text>
<polyline points="175,86 175,98 133,98" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="133,98 133,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="133.0,111.0 129.0,104.0 137.0,104.0" fill="#1a5fb4"/>
<rect x="180" y="112" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="220.0" y="129.0" font-size="10">Execute</text>
<polyline points="175,86 175,98 220,98" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="220,98 220,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="220.0,111.0 216.0,104.0 224.0,104.0" fill="#1a5fb4"/>
<rect x="267" y="112" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="307.0" y="129.0" font-size="10">Interrupt</text>
<polyline points="175,86 175,98 307,98" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="307,98 307,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="307.0,111.0 303.0,104.0 311.0,104.0" fill="#1a5fb4"/>
<rect x="6" y="164" width="80" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="46.0" y="180.0" font-size="10">micro-ops</text>
<polyline points="46,138 46,163" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="46.0,163.0 42.0,156.0 50.0,156.0" fill="#1a5fb4"/>
<rect x="93" y="164" width="80" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="133.0" y="180.0" font-size="10">micro-ops</text>
<polyline points="133,138 133,163" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="133.0,163.0 129.0,156.0 137.0,156.0" fill="#1a5fb4"/>
<rect x="180" y="164" width="80" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="220.0" y="180.0" font-size="10">micro-ops</text>
<polyline points="220,138 220,163" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="220.0,163.0 216.0,156.0 224.0,156.0" fill="#1a5fb4"/>
<rect x="267" y="164" width="80" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="307.0" y="180.0" font-size="10">micro-ops</text>
<polyline points="307,138 307,163" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="307.0,163.0 303.0,156.0 311.0,156.0" fill="#1a5fb4"/>
</g>
</svg>

| Term | Meaning |
|---|---|
| Micro-operation | A basic (atomic) operation completed in **one clock cycle**, such as a register transfer |
| Micro-instruction | One or more micro-operations done in the **same** cycle. It always takes 1 cycle |
| Micro-program | A sequence of micro-instructions that performs one task |

One micro-operation seen at every level, for `MOV R3, R4`:

| Level | Written as |
|---|---|
| Assembly | `MOV R3, R4` |
| Register transfer | R3 ← R4 |
| Control signals | T1: $R4_{out}$, $R3_{in}$ |

Every micro-operation is performed by control signals that act as binary inputs to gates. $R_{out}$ puts a register on the bus and $R_{in}$ loads it from the bus.

> [!IMPORTANT]
> **Which micro-operations can share a cycle?** They must not disturb each other: one must not read a register that another is writing, and they must not need the same path. Also, a step that needs the result of another must come later.

## The sub-cycles step by step

### Fetch cycle

Every instruction is in main memory, so every instruction cycle begins with a fetch.

| Time | Micro-operations | Signals |
|:-:|---|---|
| t1 | MAR ← PC | $PC_{out}$, $MAR_{in}$ |
| t2 | MBR ← Memory; PC ← PC + I | $MAR_{out}$, Read, $MBR_{in}$; increment PC |
| t3 | IR ← MBR | $MBR_{out}$, $IR_{in}$ |

$I$ is the instruction length in addressable units.

<svg viewBox="0 0 345 234" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="110" y="8" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="175.0" y="24.0" font-size="11">PC</text>
<polyline points="175,32 175,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,53.0 171.0,46.0 179.0,46.0" fill="#1a5fb4"/>
<rect x="110" y="54" width="130" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="70.0" font-size="11">MAR</text>
<polyline points="145,78 145,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,99.0 141.0,92.0 149.0,92.0" fill="#1a5fb4"/>
<polyline points="260,66 260,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260.0,99.0 256.0,92.0 264.0,92.0" fill="#1a5fb4"/>
<text x="265" y="62" text-anchor="start" font-size="10">READ</text>
<text x="139" y="93" text-anchor="end" font-size="10">address bus</text>
<text x="266" y="93" text-anchor="start" font-size="10">control bus</text>
<rect x="110" y="100" width="170" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="195.0" y="118.0" font-size="12">Memory</text>
<polyline points="175,128 175,155" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,155.0 171.0,148.0 179.0,148.0" fill="#1a5fb4"/>
<text x="181" y="146" text-anchor="start" font-size="10">data bus</text>
<rect x="110" y="156" width="130" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="172.0" font-size="11">MBR</text>
<polyline points="175,180 175,201" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,201.0 171.0,194.0 179.0,194.0" fill="#1a5fb4"/>
<rect x="110" y="202" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="175.0" y="218.0" font-size="11">IR</text>
<polyline points="60,20 50,20 50,64 60,64" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="42" y="46.0" text-anchor="end" font-size="12" font-weight="bold">t1</text>
<polyline points="60,68 50,68 50,164 60,164" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="42" y="120.0" text-anchor="end" font-size="12" font-weight="bold">t2</text>
<polyline points="60,170 50,170 50,214 60,214" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="42" y="196.0" text-anchor="end" font-size="12" font-weight="bold">t3</text>
</g>
</svg>

What happens in detail:

1. PC holds the address of the next instruction. It is copied to MAR.
2. MAR drives the **address bus** and the control unit sends READ on the **control bus**. Memory puts the instruction on the **data bus**, and MBR loads it. Reading memory and incrementing PC do not affect each other, so they share t2.
3. The instruction moves from MBR to IR.

So the fetch has **four micro-operations in three cycles** (three micro-instructions).

Register contents, with PC = `1000` and the word `5A3C` stored there:

| After | PC | MAR | MBR | IR |
|---|---|---|---|---|
| Start | `1000` | – | – | – |
| t1 | `1000` | `1000` | – | – |
| t2 | `1001` | `1000` | `5A3C` | – |
| t3 | `1001` | `1000` | `5A3C` | `5A3C` |

PC ← PC + I could also be done in t3 instead of t2. It cannot be paired with t1, because MAR is reading PC then.

### Operand fetch cycle

After the fetch, the operands are brought in, before the execute cycle. Take a one-address instruction: opcode + address.

**Direct mode**, where the address field is the effective address:

<svg viewBox="0 0 345 234" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="110" y="8" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="175.0" y="24.0" font-size="11">IR (address field)</text>
<polyline points="175,32 175,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,53.0 171.0,46.0 179.0,46.0" fill="#1a5fb4"/>
<rect x="110" y="54" width="130" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="70.0" font-size="11">MAR</text>
<polyline points="145,78 145,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,99.0 141.0,92.0 149.0,92.0" fill="#1a5fb4"/>
<polyline points="260,66 260,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260.0,99.0 256.0,92.0 264.0,92.0" fill="#1a5fb4"/>
<text x="265" y="62" text-anchor="start" font-size="10">READ</text>
<text x="139" y="93" text-anchor="end" font-size="10">address bus</text>
<text x="266" y="93" text-anchor="start" font-size="10">control bus</text>
<rect x="110" y="100" width="170" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="195.0" y="118.0" font-size="12">Memory</text>
<polyline points="175,128 175,155" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,155.0 171.0,148.0 179.0,148.0" fill="#1a5fb4"/>
<text x="181" y="146" text-anchor="start" font-size="10">data bus</text>
<rect x="110" y="156" width="130" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="172.0" font-size="11">MBR</text>
<polyline points="175,180 175,201" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,201.0 171.0,194.0 179.0,194.0" fill="#1a5fb4"/>
<rect x="110" y="202" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="175.0" y="218.0" font-size="11">AC</text>
<polyline points="60,20 50,20 50,64 60,64" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="42" y="46.0" text-anchor="end" font-size="12" font-weight="bold">t1</text>
<polyline points="60,68 50,68 50,164 60,164" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="42" y="120.0" text-anchor="end" font-size="12" font-weight="bold">t2</text>
<polyline points="60,170 50,170 50,214 60,214" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="42" y="196.0" text-anchor="end" font-size="12" font-weight="bold">t3</text>
</g>
</svg>

| Time | Micro-operation |
|:-:|---|
| t1 | MAR ← IR[address] |
| t2 | MBR ← Memory |
| t3 | AC ← MBR |

**Indirect mode**, where the address field is the address *of* the effective address:

| Time | Micro-operation | MBR holds |
|:-:|---|---|
| t1 | MAR ← IR[address] | |
| t2 | MBR ← Memory | The effective address |
| t3 | MAR ← MBR | |
| t4 | MBR ← Memory | The operand |
| t5 | AC ← MBR | |

Memory is read twice. Some machines first copy the effective address from MBR into the address field of IR, which turns the instruction into a direct one, and then load MAR from IR. That costs one more transfer than MAR ← MBR.

### Execute cycle

Its micro-operations depend on the opcode. For `MUL R1, A` in direct mode, which means R1 ← R1 × M[A]:

| Time | Micro-operation |
|:-:|---|
| t1 | MAR ← IR[address] |
| t2 | MBR ← Memory |
| t3 | AC ← MBR |
| t4 | R1 ← R1 × AC |

The ALU takes R1 and the operand and performs the multiplication.

### Write-back cycle

If the result must go to memory:

<svg viewBox="0 0 350 148" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="10" y="8" width="108" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="64.0" y="24.0" font-size="11">AC / PC</text>
<polyline points="64,32 64,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="64.0,53.0 60.0,46.0 68.0,46.0" fill="#1a5fb4"/>
<rect x="10" y="54" width="108" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="64.0" y="70.0" font-size="11">MBR</text>
<polyline points="64,78 64,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="64.0,111.0 60.0,104.0 68.0,104.0" fill="#1a5fb4"/>
<text x="68" y="98" text-anchor="start" font-size="10">data bus</text>
<rect x="130" y="8" width="108" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="184.0" y="24.0" font-size="11">IR address / SP</text>
<polyline points="184,32 184,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="184.0,53.0 180.0,46.0 188.0,46.0" fill="#1a5fb4"/>
<rect x="130" y="54" width="108" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="184.0" y="70.0" font-size="11">MAR</text>
<polyline points="184,78 184,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="184.0,111.0 180.0,104.0 188.0,104.0" fill="#1a5fb4"/>
<text x="188" y="98" text-anchor="start" font-size="10">address bus</text>
<text x="300" y="70" text-anchor="middle" font-size="11">WRITE</text>
<polyline points="300,76 300,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="300.0,111.0 296.0,104.0 304.0,104.0" fill="#1a5fb4"/>
<text x="304" y="98" text-anchor="start" font-size="10">control</text>
<rect x="10" y="112" width="325" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="172.5" y="130.0" font-size="12">Memory</text>
</g>
</svg>

| Time | Micro-operation |
|:-:|---|
| t1 | MBR ← AC (the data) |
| t2 | MAR ← IR[address] (where to store it) |
| t3 | Memory ← MBR, with WRITE |

### Interrupt cycle

After the execute cycle, the CPU checks for an enabled interrupt. If there is none, the next instruction cycle begins.

<svg viewBox="0 0 340 184" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="100" y="10" width="150" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="28.0" font-size="12">Instruction cycle</text>
<polyline points="175,38 175,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,59.0 171.0,52.0 179.0,52.0" fill="#1a5fb4"/>
<path d="M175 60 L225 85 L175 110 L125 85 Z" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="175" y="89" text-anchor="middle" font-size="11">Interrupt?</text>
<polyline points="125,85 60,85 60,24" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="60,24 99,24" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="99.0,24.0 92.0,20.0 92.0,28.0" fill="#1a5fb4"/>
<text x="90" y="80" text-anchor="middle" font-size="11">No</text>
<polyline points="175,110 175,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,133.0 171.0,126.0 179.0,126.0" fill="#1a5fb4"/>
<text x="182" y="126" text-anchor="start" font-size="11">Yes</text>
<rect x="100" y="134" width="150" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="175.0" y="152.0" font-size="12">Interrupt cycle</text>
<polyline points="175,162 175,176 30,176 30,18" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="30,18 99,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="99.0,18.0 92.0,14.0 92.0,22.0" fill="#1a5fb4"/>
</g>
</svg>

| Time | Micro-operations | Why |
|:-:|---|---|
| t1 | MBR ← PC | Save the return address |
| t2 | MAR ← save address; PC ← routine address | Where to save it (for example the top of the stack, from SP); jump to the service routine |
| t3 | Memory ← MBR | The return address is now in memory |

> [!IMPORTANT]
> **Identify the operation** from its pattern:
>
> - PC → MAR, Memory → MBR → IR: instruction fetch.
> - **PC → MBR → Memory**, and a new value into PC: the return address is being saved. That is an interrupt or a subroutine call.
> - A plain branch changes PC but saves nothing.

## Common bus system of a basic computer

A small model computer shows how the parts are connected. It has a memory of 4096 × 16 bits, a control unit and 8 registers. The common bus carries information between them.

<svg viewBox="0 0 330 374" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<line x1="306" y1="8" x2="306" y2="322" stroke="#111" stroke-width="4"/>
<line x1="24" y1="8" x2="24" y2="352" stroke="#111" stroke-width="4"/>
<polyline points="306,322 306,352 24,352" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="165" y="368" text-anchor="middle" font-size="11">16-bit common bus (S2 S1 S0 choose the source)</text>
<rect x="112" y="10" width="116" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="26.0" font-size="11">Memory 4096 x 16</text>
<text x="170" y="45" text-anchor="middle" font-size="8">Read, Write</text>
<polyline points="228,22 303,22" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,22.0 296.0,18.0 296.0,26.0" fill="#1a5fb4"/>
<text x="290" y="18" text-anchor="middle" font-size="11" font-weight="bold">7</text>
<polyline points="26,22 111,22" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,22.0 104.0,18.0 104.0,26.0" fill="#1a5fb4"/>
<rect x="112" y="52" width="116" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="68.0" font-size="11">AR</text>
<text x="170" y="87" text-anchor="middle" font-size="8">LD INR CLR</text>
<polyline points="228,64 303,64" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,64.0 296.0,60.0 296.0,68.0" fill="#1a5fb4"/>
<text x="290" y="60" text-anchor="middle" font-size="11" font-weight="bold">1</text>
<polyline points="26,64 111,64" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,64.0 104.0,60.0 104.0,68.0" fill="#1a5fb4"/>
<rect x="112" y="94" width="116" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="110.0" font-size="11">PC</text>
<text x="170" y="129" text-anchor="middle" font-size="8">LD INR CLR</text>
<polyline points="228,106 303,106" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,106.0 296.0,102.0 296.0,110.0" fill="#1a5fb4"/>
<text x="290" y="102" text-anchor="middle" font-size="11" font-weight="bold">2</text>
<polyline points="26,106 111,106" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,106.0 104.0,102.0 104.0,110.0" fill="#1a5fb4"/>
<rect x="112" y="136" width="116" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="152.0" font-size="11">DR</text>
<text x="170" y="171" text-anchor="middle" font-size="8">LD INR CLR</text>
<polyline points="228,148 303,148" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,148.0 296.0,144.0 296.0,152.0" fill="#1a5fb4"/>
<text x="290" y="144" text-anchor="middle" font-size="11" font-weight="bold">3</text>
<polyline points="26,148 111,148" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,148.0 104.0,144.0 104.0,152.0" fill="#1a5fb4"/>
<rect x="112" y="178" width="116" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="194.0" font-size="11">AC</text>
<text x="170" y="213" text-anchor="middle" font-size="8">LD INR CLR</text>
<polyline points="228,190 303,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,190.0 296.0,186.0 296.0,194.0" fill="#1a5fb4"/>
<text x="290" y="186" text-anchor="middle" font-size="11" font-weight="bold">4</text>
<rect x="112" y="220" width="116" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="236.0" font-size="11">IR</text>
<text x="170" y="255" text-anchor="middle" font-size="8">LD</text>
<polyline points="228,232 303,232" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,232.0 296.0,228.0 296.0,236.0" fill="#1a5fb4"/>
<text x="290" y="228" text-anchor="middle" font-size="11" font-weight="bold">5</text>
<polyline points="26,232 111,232" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,232.0 104.0,228.0 104.0,236.0" fill="#1a5fb4"/>
<rect x="112" y="262" width="116" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="278.0" font-size="11">TR</text>
<text x="170" y="297" text-anchor="middle" font-size="8">LD INR CLR</text>
<polyline points="228,274 303,274" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="303.0,274.0 296.0,270.0 296.0,278.0" fill="#1a5fb4"/>
<text x="290" y="270" text-anchor="middle" font-size="11" font-weight="bold">6</text>
<polyline points="26,274 111,274" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,274.0 104.0,270.0 104.0,278.0" fill="#1a5fb4"/>
<rect x="112" y="304" width="116" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="320.0" font-size="11">OUTR</text>
<text x="170" y="339" text-anchor="middle" font-size="8">LD</text>
<polyline points="26,316 111,316" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,316.0 104.0,312.0 104.0,320.0" fill="#1a5fb4"/>
<rect x="40" y="166" width="54" height="36" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="67" y="181" text-anchor="middle" font-size="9">Adder,</text>
<text x="67" y="193" text-anchor="middle" font-size="9">logic</text>
<polyline points="94,190 111,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,190.0 104.0,186.0 104.0,194.0" fill="#1a5fb4"/>
<text x="67" y="216" text-anchor="middle" font-size="8">from DR, AC, INPR</text>

</g>
</svg>

**Sending.** Three select lines $S_2S_1S_0$ choose which source drives the bus. The number beside each output is its code.

| $S_2S_1S_0$ | Source | $S_2S_1S_0$ | Source |
|:-:|---|:-:|---|
| 001 | AR | 101 | IR |
| 010 | PC | 110 | TR |
| 011 | DR | 111 | Memory (with Read on) |
| 100 | AC | 000 | None |

**Receiving.** The bus lines go to all the inputs, but only the register whose **LD** (load) signal is on takes the data, at the next clock edge. Memory takes it when **Write** is on.

- Registers with LD, INR (increment) and CLR (clear): AR, PC, DR, AC, TR. IR and OUTR have only LD.
- DR, AC, IR and TR are 16 bits. AR and PC are 12 bits, because $4096 = 2^{12}$.
- When AR or PC is placed on the 16-bit bus, the 4 most significant bits are 0. When AR or PC loads from the bus, it takes the 12 least significant bits.
- AR also gives the memory its address directly.
- The bus feeds the inputs of six registers (AR, PC, DR, IR, TR, OUTR) and memory. **AC** loads only through the adder and logic circuit, whose inputs are DR, AC and INPR.
- **INPR** receives a character from the input device and passes it to AC. **OUTR** receives a character from AC, over the bus, and passes it to the output device.

## Designing the control unit

To build a control unit you need to know:

1. how many instructions there are,
2. which micro-operations each instruction needs, and
3. which control signals each micro-operation needs.

The unit then decodes the instruction and generates the signals in order. There are two approaches.

## Hardwired control unit

The control unit is a **sequential state machine** made of gates, flip-flops and decoders. Each control signal is a fixed Boolean expression in **sum-of-products** form.

<svg viewBox="0 0 350 250" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="8" y="14" width="58" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="37.0" y="31.0" font-size="11">Clock</text>
<polyline points="66,27 109,27" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,27.0 102.0,23.0 102.0,31.0" fill="#1a5fb4"/>
<rect x="110" y="10" width="130" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="30.0" font-size="11">Step counter</text>
<polyline points="175,42 175,57" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,57.0 171.0,50.0 179.0,50.0" fill="#1a5fb4"/>
<rect x="110" y="58" width="130" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="175.0" y="75.0" font-size="11">Step decoder</text>
<rect x="100" y="112" width="150" height="90" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="175.0" y="161.0" font-size="13">Encoder</text>
<rect x="4" y="140" width="32" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="20.0" y="161.0" font-size="11">IR</text>
<polyline points="36,157 43,157" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="43.0,157.0 36.0,153.0 36.0,161.0" fill="#1a5fb4"/>
<rect x="44" y="130" width="42" height="54" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="65" y="154" text-anchor="middle" font-size="9">Instr.</text>
<text x="65" y="166" text-anchor="middle" font-size="9">decoder</text>
<text x="93" y="126" text-anchor="middle" font-size="8">INS</text>
<rect x="282" y="112" width="64" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="314.0" y="133.0" font-size="10">External</text>
<rect x="282" y="168" width="64" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="314.0" y="189.0" font-size="10">Flags</text>
<polyline points="282,129 251,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="251.0,129.0 258.0,133.0 258.0,125.0" fill="#1a5fb4"/>
<polyline points="282,185 251,185" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="251.0,185.0 258.0,189.0 258.0,181.0" fill="#1a5fb4"/>
<polyline points="125,84 125,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="125.0,111.0 121.0,104.0 129.0,104.0" fill="#1a5fb4"/>
<polyline points="150,84 150,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="150.0,111.0 146.0,104.0 154.0,104.0" fill="#1a5fb4"/>
<polyline points="175,84 175,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,111.0 171.0,104.0 179.0,104.0" fill="#1a5fb4"/>
<polyline points="225,84 225,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="225.0,111.0 221.0,104.0 229.0,104.0" fill="#1a5fb4"/>
<text x="205" y="102" text-anchor="middle" font-size="9">T1 ... Tn</text>
<polyline points="86,136 99,136" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="99.0,136.0 92.0,132.0 92.0,140.0" fill="#1a5fb4"/>
<polyline points="86,150 99,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="99.0,150.0 92.0,146.0 92.0,154.0" fill="#1a5fb4"/>
<polyline points="86,178 99,178" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="99.0,178.0 92.0,174.0 92.0,182.0" fill="#1a5fb4"/>
<polyline points="150,202 150,229" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="150.0,229.0 146.0,222.0 154.0,222.0" fill="#1a5fb4"/>
<polyline points="175,202 175,229" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,229.0 171.0,222.0 179.0,222.0" fill="#1a5fb4"/>
<polyline points="200,202 200,229" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200.0,229.0 196.0,222.0 204.0,222.0" fill="#1a5fb4"/>
<text x="175" y="243" text-anchor="middle" font-size="11">control signals</text>
<polyline points="112,202 112,222 96,222" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="92" y="226" text-anchor="end" font-size="10">Run</text>
<polyline points="238,202 238,216 270,216 270,26" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="270,26 241,26" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="241.0,26.0 248.0,30.0 248.0,22.0" fill="#1a5fb4"/>
<text x="262" y="212" text-anchor="middle" font-size="9">End</text>
<text x="276" y="60" text-anchor="start" font-size="10">reset</text>
</g>
</svg>

- The **step counter** counts clock pulses. The **step decoder** turns the count into one active line: T1, T2, …
- The **instruction decoder** makes exactly one of INS1 … INSk equal to 1, for the instruction in IR.
- The **encoder** combines the time steps, the instruction lines, the flags (condition codes) and the external inputs into signals such as $Y_{in}$, $PC_{out}$, Add and End.
- The decoders and the encoder are combinational.
- **End** resets the counter, so that the next instruction starts at T1. **Run** lets the counter advance; when it is 0 the counter waits, for example for a slow memory.

An expression such as

$$
\begin{aligned}Z_{in} = {} & T_1 + T_6 \cdot ADD \\ & + T_4 \cdot BR + \cdots\end{aligned}
$$

says that $Z_{in}$ is 1 in T1 of **every** instruction, in T6 of ADD, in T4 of an unconditional branch, and so on.

<svg viewBox="0 0 320 192" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<path d="M130 34 h40 v22 a20 20 0 0 1 -40 0 Z" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<path d="M230 34 h40 v22 a20 20 0 0 1 -40 0 Z" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="140" y="14" text-anchor="middle" font-size="11">T4</text>
<text x="162" y="14" text-anchor="middle" font-size="11">BR</text>
<text x="240" y="14" text-anchor="middle" font-size="11">T6</text>
<text x="264" y="14" text-anchor="middle" font-size="11">ADD</text>
<polyline points="140,18 140,34" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="160,18 160,34" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="240,18 240,34" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="260,18 260,34" fill="none" stroke="#111" stroke-width="1.5"/>
<path d="M110 106 Q150 120 190 106 Q190 136 150 152 Q110 136 110 106 Z" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<polyline points="150,76 150,112" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="250,76 250,92 176,92 176,110" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="60" y="96" text-anchor="middle" font-size="11">T1</text>
<polyline points="70,92 124,92 124,110" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="150,152 150,172" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="150.0,172.0 146.0,165.0 154.0,165.0" fill="#1a5fb4"/>
<text x="150" y="186" text-anchor="middle" font-size="12" font-weight="bold">Zin</text>
</g>
</svg>

**Writing the expression from a table:** find every cell that contains the signal, write (time step)·(instruction), and OR them. If a signal is present for *all* instructions in a time step, the instruction term disappears.

| Advantages | Disadvantages |
|---|---|
| The fastest control unit | Not flexible: a small change means redesigning and rewiring the logic |

Hardwired control is used in **RISC** processors.

## Microprogrammed control unit

The signals are not wired. They are **stored as bits**. A special memory, the **control memory** (a permanent memory, ROM), holds the micro-programs. Executing a micro-program produces the control signals.

<svg viewBox="0 0 300 300" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="120" y="6" width="150" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="195.0" y="22.0" font-size="11">IR (opcode)</text>
<polyline points="195,30 195,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,43.0 191.0,36.0 199.0,36.0" fill="#1a5fb4"/>
<rect x="120" y="44" width="150" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="195.0" y="60.0" font-size="10">Decoder (maps opcode)</text>
<polyline points="195,68 195,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,87.0 191.0,80.0 199.0,80.0" fill="#1a5fb4"/>
<rect x="120" y="88" width="150" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="195.0" y="104.0" font-size="12">CAR</text>
<polyline points="195,112 195,131" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,131.0 191.0,124.0 199.0,124.0" fill="#1a5fb4"/>
<rect x="120" y="132" width="150" height="40" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="195.0" y="156.0" font-size="11">Control memory (ROM)</text>
<polyline points="195,172 195,191" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,191.0 191.0,184.0 199.0,184.0" fill="#1a5fb4"/>
<rect x="120" y="192" width="150" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="195.0" y="208.0" font-size="12">CDR</text>
<polyline points="195,216 195,235" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,235.0 191.0,228.0 199.0,228.0" fill="#1a5fb4"/>
<rect x="120" y="236" width="150" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="195.0" y="252.0" font-size="10">Decoder (vertical only)</text>
<polyline points="160,260 160,281" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="160.0,281.0 156.0,274.0 164.0,274.0" fill="#1a5fb4"/>
<polyline points="235,260 235,281" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="235.0,281.0 231.0,274.0 239.0,274.0" fill="#1a5fb4"/>
<text x="150" y="294" text-anchor="middle" font-size="10">to CPU</text>
<text x="240" y="294" text-anchor="middle" font-size="10">to system bus</text>
<rect x="14" y="82" width="76" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="52" y="99" text-anchor="middle" font-size="10">Sequencing</text>
<text x="52" y="112" text-anchor="middle" font-size="10">logic</text>
<polyline points="90,100 119,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="119.0,100.0 112.0,96.0 112.0,104.0" fill="#1a5fb4"/>
<polyline points="70,122 70,150" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,150 119,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="119.0,150.0 112.0,146.0 112.0,154.0" fill="#1a5fb4"/>
<text x="95" y="145" text-anchor="middle" font-size="9">read</text>
<polyline points="120,204 34,204 34,150" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="34,150 34,123" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="34.0,123.0 38.0,130.0 30.0,130.0" fill="#1a5fb4"/>
<text x="80" y="199" text-anchor="middle" font-size="9">next address</text>
<polyline points="52,56 52,81" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="52.0,81.0 48.0,74.0 56.0,74.0" fill="#1a5fb4"/>
<text x="52" y="50" text-anchor="middle" font-size="10">flags, clock</text>
</g>
</svg>

| Part | Role |
|---|---|
| Control memory | Holds all the micro-instructions |
| CAR (control address register) | Address of the next micro-instruction to read |
| CDR (control data or buffer register) | The micro-instruction just read |
| Upper decoder | Converts the opcode into the start address of its micro-program |
| Lower decoder | Decodes encoded control fields. Needed for vertical, not for horizontal |
| Sequencing logic | Loads CAR and issues the read |

One step of its operation:

1. The sequencing logic issues READ to the control memory.
2. The word addressed by CAR is copied into CDR.
3. CDR gives the control signals and the next-address information.
4. From that information and the ALU flags, the sequencing logic loads a new address into CAR.

The complete path of an instruction is: PC → MAR → memory → MBR → IR → decoder → **sequencer → CAR → control memory → CDR** → hardware. The bold part is the microprogrammed control unit.

| Advantages | Disadvantages |
|---|---|
| Simpler, more orderly design | Slower than hardwired control of similar technology, because every step reads a memory |
| Cheaper and less error-prone | |

Microprogrammed control is used in **CISC** processors.

### Format of a micro-instruction (control word)

<svg viewBox="0 0 350 104" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="14" width="74" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="43.0" y="28" text-anchor="middle" font-size="11">Branch</text>
<text x="43.0" y="41" text-anchor="middle" font-size="10">condition</text>
<rect x="80" y="14" width="56" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="108.0" y="28" text-anchor="middle" font-size="11">Flag</text>
<text x="108.0" y="41" text-anchor="middle" font-size="10">select</text>
<rect x="136" y="14" width="116" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="194.0" y="35.0" font-size="11">Control field</text>
<rect x="252" y="14" width="92" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="298.0" y="35.0" font-size="11">Next address</text>
<text x="43" y="64" text-anchor="middle" font-size="9">log2(conditions)</text>
<text x="108" y="80" text-anchor="middle" font-size="9">log2(flags)</text>
<text x="194" y="64" text-anchor="middle" font-size="9">n bits or encoded</text>
<text x="298" y="64" text-anchor="middle" font-size="9">log2(words)</text>
<text x="172" y="98" text-anchor="middle" font-size="10">sequencing uses the yellow and blue fields</text>
</g>
</svg>

| Field | Bits | Purpose |
|---|---|---|
| Branch condition | $\lceil\log_2(\text{conditions})\rceil$ | When to branch |
| Flag | $\lceil\log_2(\text{flags})\rceil$ | Which flag to test |
| Control field | $n$ or encoded | The control signals |
| Control memory address | $\lceil\log_2(\text{words in control memory})\rceil$ | The next micro-instruction, if the branch is taken |

The condition, flag and address fields are what a jump needs. `JNZ 4004` has the same three parts: condition "not zero", flag Z, address 4004.

> [!WARNING]
> The address field depends on the number of **words** (micro-instructions) in control memory, not on its size in bytes.

### Sequencing and execution of a micro-instruction

Two things happen for every micro-instruction:

1. **Sequencing:** fetch the next micro-instruction from the control memory.
2. **Execution:** generate the control signals of the one already fetched.

Take the micro-instruction [NZ | zero flag | $PC_{out}$, $MAR_{in}$ | 4000]:

- The control field sends $PC_{out}$ and $MAR_{in}$ to the hardware.
- The condition is compared with the flag.
  - **True** (result not zero): the sequencer is loaded with 4000.
  - **False:** the sequencer is not changed, so the next micro-instruction in order is used.
- With no branch condition, the sequencer simply supplies the next address to CAR.

## Horizontal and vertical micro-programming

They differ in how the control field stores $n$ signals.

<svg viewBox="0 0 330 176" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="80" y="14" text-anchor="middle" font-size="12" font-weight="bold">Horizontal</text>
<text x="250" y="14" text-anchor="middle" font-size="12" font-weight="bold">Vertical</text>
<rect x="20" y="26" width="30" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="35.0" y="43.0" font-size="12">1</text>
<polyline points="35,52 35,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="35.0,133.0 31.0,126.0 39.0,126.0" fill="#1a5fb4"/>
<text x="35" y="148" text-anchor="middle" font-size="12" font-weight="bold">S3</text>
<rect x="50" y="26" width="30" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="65.0" y="43.0" font-size="12">0</text>
<polyline points="65,52 65,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="65.0,133.0 61.0,126.0 69.0,126.0" fill="#1a5fb4"/>
<text x="65" y="148" text-anchor="middle" font-size="12">S2</text>
<rect x="80" y="26" width="30" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="95.0" y="43.0" font-size="12">1</text>
<polyline points="95,52 95,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95.0,133.0 91.0,126.0 99.0,126.0" fill="#1a5fb4"/>
<text x="95" y="148" text-anchor="middle" font-size="12" font-weight="bold">S1</text>
<rect x="110" y="26" width="30" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="125.0" y="43.0" font-size="12">1</text>
<polyline points="125,52 125,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="125.0,133.0 121.0,126.0 129.0,126.0" fill="#1a5fb4"/>
<text x="125" y="148" text-anchor="middle" font-size="12" font-weight="bold">S0</text>
<rect x="220" y="26" width="60" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="250.0" y="43.0" font-size="12">01</text>
<polyline points="250,52 250,71" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="250.0,71.0 246.0,64.0 254.0,64.0" fill="#1a5fb4"/>
<rect x="200" y="72" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="250.0" y="90.0" font-size="11">Decoder</text>
<polyline points="212,100 212,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="212.0,133.0 208.0,126.0 216.0,126.0" fill="#1a5fb4"/>
<text x="212" y="148" text-anchor="middle" font-size="12">S3</text>
<polyline points="237,100 237,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="237.0,133.0 233.0,126.0 241.0,126.0" fill="#1a5fb4"/>
<text x="237" y="148" text-anchor="middle" font-size="12">S2</text>
<polyline points="262,100 262,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="262.0,133.0 258.0,126.0 266.0,126.0" fill="#1a5fb4"/>
<text x="262" y="148" text-anchor="middle" font-size="12" font-weight="bold">S1</text>
<polyline points="287,100 287,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="287.0,133.0 283.0,126.0 291.0,126.0" fill="#1a5fb4"/>
<text x="287" y="148" text-anchor="middle" font-size="12">S0</text>
<text x="80" y="168" text-anchor="middle" font-size="10">one bit per signal</text>
<text x="250" y="168" text-anchor="middle" font-size="10">code 01 selects S1 only</text>
</g>
</svg>

**Horizontal:** one bit per signal, already decoded. To activate {S0, S1, S3} out of S3 S2 S1 S0, store `1011`. All three switch on together.

**Vertical:** each signal has a code of $\lceil\log_2 n\rceil$ bits, and a decoder turns the code into one active line. To activate {S0, S1, S3} the micro-instruction carries three codes, `00`, `01` and `11`. A MUX passes them to the decoder one after another, so the signals are produced **one at a time**.

| | Horizontal | Vertical |
|---|---|---|
| Signal format | Decoded, 1 bit each | Encoded, $\lceil\log_2 n\rceil$ bits |
| Signals active at once | None, one or many (high parallelism) | None or one per field (low parallelism) |
| External decoder | Not needed | Needed |
| Speed | Faster | Slower |
| Control word | Long | Short |
| Control field length | Fixed at $n$ | Varies with the number of codes used |
| Flexibility | Less: a new signal widens every word | More: a new signal may only need a spare code |
| Cost | Complex and expensive | Easier and cheaper |

> [!TIP]
> Speed: **hardwired > horizontal > vertical**. Flexibility runs the other way.

### Groups of mutually exclusive signals

Signals that are never active together can share one encoded field. Give each **group** its own field:

$$
\text{bits} = \sum_{\text{groups}} \lceil \log_2 n_i \rceil
$$

where $n_i$ is the number of signals in group $i$. A group with a single signal still needs 1 bit.

This is the practical middle way: signals from different groups can be active together, and the word stays short.

> [!NOTE]
> If a question says a field must also be able to select **no signal**, one code is reserved and the field needs $\lceil \log_2 (n_i + 1) \rceil$ bits. Without that statement, GATE solutions use $\lceil \log_2 n_i \rceil$.

### Size of the control memory

**Control memory size** = number of micro-instructions × control word length.

If $k$ instructions each need $m$ micro-instructions and none are shared, there are $k \times m$ words, and CAR has $\lceil \log_2 (k m) \rceil$ bits.

## Extra (not in PDF)

**Where does the next micro-address come from?** CAR can be loaded from four sources: CAR + 1; the address field of the micro-instruction (jump); the opcode mapping, when a new machine instruction starts; and a saved return address, for micro-subroutines.

**Mapping by bits.** A simple mapping puts the opcode in the middle of the address. With a 4-bit opcode and a 7-bit CAR, `0 oooo 00` gives every instruction 4 consecutive words. Longer routines jump elsewhere.

**Address formats.** The micro-instruction may hold *two* next addresses (taken and not taken), *one* (the other is CAR + 1), or *none*, with separate branch micro-instructions. Fewer addresses make shorter words but need more logic.

**Nanoprogramming.** Often many micro-instructions are identical. Store each different pattern once in a second memory (nano-memory) and keep only its number in the control memory. For $W$ micro-instructions of $n$ bits with $u$ different patterns:

$$
\text{size} = W \lceil\log_2 u\rceil + u\,n
$$

instead of $W n$.

The price is a second memory access per step.

**Hardwired against microprogrammed**

| | Hardwired | Microprogrammed |
|---|---|---|
| Signals from | Gates | Control memory |
| Speed | Fast | Slow |
| Changing or adding instructions | Rewire | Rewrite the micro-program |
| Complex instruction sets | Difficult | Easy |
| Used in | RISC | CISC |

## Solved examples

### Example 1 (easy): reading a signal table

| | T1 | T2 | T3 |
|---|---|---|---|
| I1 | A, B | C | A |
| I2 | A, C | B | C |
| I3 | A | B, C | A, B |

Write the expressions for A and B.

- A is in every row of T1, and in T3 for I1 and I3: $A = T_1 + T_3(I_1 + I_3)$.
- B: $B = T_1 I_1 + T_2 (I_2 + I_3) + T_3 I_3$.

### Example 2 (medium): control word length

A control memory has 1024 words. The unit tests 6 flags, uses 4 branch conditions and has 40 control signals. Find the horizontal control word length and the memory size.

- Condition: 2 bits. Flag: $\lceil\log_2 6\rceil = 3$ bits. Address: 10 bits. Control: 40 bits.
- Word: $2 + 3 + 40 + 10 = \mathbf{55}$ bits.
- Size: $1024 \times 55$ bits $= 56320$ bits $= \mathbf{7040}$ bytes.

### Example 3 (GATE level): saving by grouping

The 40 signals of Example 2 fall into mutually exclusive groups of 3, 9, 16, 1 and 11. How much control memory is saved by encoding each group?

Encoded bits: $2 + 4 + 4 + 1 + 4 = 15$. Saved: $40 - 15 = 25$ bits per word.

$$
\frac{1024 \times 25}{8} = \mathbf{3200} \text{ bytes}
$$

### Example 4 (GATE level): cycles of a micro-program

`ADD X` (AC ← AC + M[M[X]]) uses a memory-indirect address. Using the cycles above, and one cycle for each group of micro-operations, how many cycles do fetch and execution take?

| Phase | Cycles |
|---|:-:|
| Fetch: PC → MAR; read and increment; MBR → IR | 3 |
| IR[address] → MAR; read the pointer | 2 |
| MBR → MAR; read the operand | 2 |
| AC ← AC + MBR | 1 |
| **Total** | **8** |

Memory is read 3 times: once for the instruction, once for the pointer and once for the operand.

## Answers to the PDF's questions

The questions are shortened to their data. Cover the last column first.

| Page | Question | Answer |
|---|---|---|
| 103 Q1 | One-word `MOV [2000], @3000`: number of memory references | 1 (fetch) + 2 (indirect source) + 1 (write) = 4 |
| 103 Q2 | Cycles to bring an operand to the CPU (into MBR) in indirect mode | 4: two for the address, two for the operand. One more moves it to AC |
| 104 Q3 | Of MAR←PC (I), MBR←Memory (II), IR←MBR (III), PC←PC+I (IV): which pairs can share a cycle? | II and IV; III and IV |
| 105 PYQ | GATE 2013: MBR←PC, MAR←X, PC←Y, Memory←MBR | Initiation of interrupt service |
| 111 Q4 | Signal table for S0 to S3, instructions I1 to I3 | See below |
| 112 Q5 | $Z = T_1(I_1+I_4) + T_2 + T_3 + T_4(I_1+I_2+I_3+I_4)$: when is Z on for I5? | T2 and T3 |
| 113 PYQ | Hardwired CPU, 10 signals: expressions for S5 and S10 | See below |
| 118 Q6 | Highest and lowest speed | Hardwired; vertical |
| 118 Q7 | 22-bit word, 8 condition bits, 16 flags, rest is the address: control memory size | Address $22-8-4=10$ bits; $2^{10} \times 22$ bits = 2816 bytes |
| 122 Q8 | 233 signals: bits in horizontal and vertical | 233 and 8 |
| 123 Q9 | Groups 2, 10, 4, 1, 18, 23, 6: extra bits in horizontal | $64 - 21 = 43$ |
| 123 PYQ | GATE IT 2008: 140 instructions × 7 cycles, 125 signals: control word and CAR | 980 words need 10 bits; word 125 + 10 = 135; CAR 10 |
| 124 Q10 | 20-bit word, 512-byte control memory, 4 flags, 16 conditions: most signals at once | Horizontal **5**, vertical 1 (see the warning) |

**Q4 (p. 111).** From the table:

- $S_0 = T_1(I_1+I_3) + T_2 I_1 + T_3(I_1+I_2) + T_4 I_1$
- $S_1 = T_1 I_3 + T_2 I_3 + T_3 I_3 + T_4(I_1+I_2)$
- $S_2 = T_1(I_2+I_3) + T_2 I_1 + T_3 I_1 + T_4$
- $S_3 = T_1(I_2+I_3) + T_2(I_2+I_3) + T_3(I_1+I_2) + T_4 I_2$

**PYQ (p. 113).**

- $S_5 = T_1 + (I_2+I_4)T_3$
- $S_{10} = (I_2+I_3)T_2 + I_4 T_3 + (I_1+I_3)T_4 + (I_2+I_4)T_5$

> [!WARNING]
> **Q10 (p. 124): the PDF's answer "32, 1" is wrong.** Its own working leaves $20 - (4+2+9) = 5$ bits for the control field. In horizontal format, 5 bits are 5 signals, all of which can be active together. The number $2^5 = 32$ is the count of different *codes* and belongs to the vertical format. So the answer is 5 and 1, and none of the printed options matches. Also, 512 bytes hold only $\lfloor 4096/20 \rfloor = 204$ words, so an 8-bit address would be enough, leaving 6 bits. The working above reads "512" as the number of words.

## Common traps

- Counting micro-operations instead of cycles. Fetch has 4 micro-operations but takes 3 cycles.
- $n$ bits in a horizontal field means $n$ signals, not $2^n$.
- Taking one logarithm of all signals when they are divided into groups. Take it group by group.
- Finding the address field from bytes instead of words.
- Forgetting that the control word also holds the next address, condition and flag bits.
- Writing $T_1(I_1 + I_2 + I_3)$ when the signal is on for all instructions. It is just $T_1$.
- Mixing up CAR and CDR with MAR and MBR. The first pair serves the control memory, the second the main memory.

## How GATE asks it

| Pattern | Verified examples |
|---|---|
| Name the operation done by a micro-operation sequence | GATE CSE 2013 |
| Control signal expression from a table | GATE IT 2005 |
| Control word and CAR size for a horizontal unit | GATE IT 2008 |
| Bits saved by encoding mutually exclusive groups | GATE IT 2005: 125 signals in groups 20, 70, 2, 10, 23 save 103 bits |
| Field widths and control memory size | GATE CSE 2004 |
| Properties of horizontal micro-programming | GATE CSE 2002 |

## Summary

1. Micro-operation: one cycle. Micro-instruction: micro-operations of the same cycle. Micro-program: a sequence of them.
2. Fetch: MAR ← PC; MBR ← M and PC ← PC + I; IR ← MBR. Three cycles.
3. Hardwired: signals from gates, $\sum T_i I_j$. Fast, rigid, RISC.
4. Microprogrammed: signals from control memory through CAR and CDR. Slow, flexible, CISC.
5. Horizontal: 1 bit per signal, parallel. Vertical: encoded, needs a decoder.
6. Word = condition + flag + control + address; memory = words × word length.
