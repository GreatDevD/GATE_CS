---
title: Instruction Set and Addressing Modes
---

An instruction tells the CPU **what to do** (opcode) and **where the operands are** (addressing modes). This page covers how instructions are laid out in bits, how the operand address is found, how opcodes are expanded, and how the choice of instruction set affects speed.

## Memory words, bytes and addresses

- Memory is a set of cells, each storing one bit. One bit says very little, so data is handled in groups.
- Numbers, characters and instructions are all stored in memory this way. The group of bits read or written together is a **word**; its size $n$ is the **word length** (16 to 64 bits in most machines).
- A 32-bit word can hold one 32-bit signed number (bit $b_{31}$ is the sign: 0 positive, 1 negative) or four 8-bit ASCII characters.
- An instruction occupies one or more words.
- Every location (word or byte) needs its own address. With $k$ address bits you can name $2^k$ locations, numbered $0$ to $2^k-1$. For example, 25 bits address $2^{25} = 32$ M locations, and 512 G locations need $\log_2 2^{39} = 39$ bits.
- If one word is one byte, the word address and the byte address have the same width. A 128 KB memory then needs 17 bits for both.

$$
\text{address bits} = \left\lceil \log_2 \frac{\text{memory size}}{\text{unit size}} \right\rceil
$$

The unit is the smallest piece of memory that has its own address. The same memory needs different address widths for different units. For a memory of 128 Gb with 16-bit words:

| Addressable unit | Number of units | Address bits |
|---|---|:-:|
| Bit | $2^{37}$ | 37 |
| Byte (8 bits) | $2^{34}$ | 34 |
| Word (16 bits) | $2^{33}$ | 33 |

> [!WARNING]
> Read "byte addressable" or "word addressable" before you compute anything. It changes the address field, the PC increment and the branch offset.

### Byte order: big endian and little endian

A multi-byte word occupies consecutive byte addresses. With 4-byte words the word addresses are 0, 4, 8, … In both schemes the word address is the **lowest** byte address; only the order of bytes inside the word differs.

The most significant bit (MSB) has the highest power of 2 and is written leftmost; the least significant bit (LSB) has the lowest power and is written rightmost. The same names apply to bytes.

- **Big endian**: the most significant byte is at the lowest address.
- **Little endian**: the least significant byte is at the lowest address.

<svg viewBox="0 0 340 165" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="170" y="14" text-anchor="middle" font-size="12" font-weight="bold">Value 0x1A2B3C4D stored at address 100</text>
<text x="48" y="60" text-anchor="middle" font-size="12">Big endian</text>
<text x="125" y="36" text-anchor="middle" font-size="11">100</text>
<rect x="98" y="40" width="55" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="125.5" y="59.0" font-size="12">1A</text>
<text x="180" y="36" text-anchor="middle" font-size="11">101</text>
<rect x="153" y="40" width="55" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="180.5" y="59.0" font-size="12">2B</text>
<text x="235" y="36" text-anchor="middle" font-size="11">102</text>
<rect x="208" y="40" width="55" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="235.5" y="59.0" font-size="12">3C</text>
<text x="290" y="36" text-anchor="middle" font-size="11">103</text>
<rect x="263" y="40" width="55" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="290.5" y="59.0" font-size="12">4D</text>
<text x="48" y="126" text-anchor="middle" font-size="12">Little endian</text>
<text x="125" y="102" text-anchor="middle" font-size="11">100</text>
<rect x="98" y="106" width="55" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="125.5" y="125.0" font-size="12">4D</text>
<text x="180" y="102" text-anchor="middle" font-size="11">101</text>
<rect x="153" y="106" width="55" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="180.5" y="125.0" font-size="12">3C</text>
<text x="235" y="102" text-anchor="middle" font-size="11">102</text>
<rect x="208" y="106" width="55" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="235.5" y="125.0" font-size="12">2B</text>
<text x="290" y="102" text-anchor="middle" font-size="11">103</text>
<rect x="263" y="106" width="55" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="290.5" y="125.0" font-size="12">1A</text>
<text x="170" y="158" text-anchor="middle" font-size="11">4D is the least significant byte</text>
</g>
</svg>

Both are used in real machines. If a word is written in one order and read back in the other, its bytes are reversed. The value changes unless the byte sequence is a palindrome (for example `0x00000000` or `0x12343412`).

> [!TIP]
> **Little** endian: **little** (least significant) end first. Reverse whole bytes, never the bits or hex digits inside a byte.

## CPU registers used by every instruction

| Register | Holds |
|---|---|
| PC (program counter) | Address of the next instruction |
| MAR / AR (memory address register) | Address sent to memory |
| MDR / MBR / DR (memory data register) | Word read from or to be written to memory |
| IR (instruction register) | The instruction being executed |
| AC (accumulator) | An ALU operand and the result |
| TR (temporary register) | Intermediate data during execution |
| INPR, OUTR | One 8-bit character from the input or to the output device |

Only MAR and MDR touch the system bus. The other registers reach memory through them.

<svg viewBox="0 0 340 240" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="40" y="8" width="90" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="85.0" y="26.0" font-size="12">Memory</text>
<rect x="210" y="8" width="90" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="255.0" y="26.0" font-size="12">I/O</text>
<polyline points="15,58 325,58" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="170" y="52" text-anchor="middle" font-size="11">System bus</text>
<polyline points="85,36 85,58" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="255,36 255,58" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="40" y="82" width="90" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="100.0" font-size="12">MAR</text>
<rect x="210" y="82" width="90" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="255.0" y="100.0" font-size="12">MDR (MBR)</text>
<polyline points="85,82 85,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="85.0,59.0 89.0,66.0 81.0,66.0" fill="#1a5fb4"/>
<polyline points="255,72 255,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="255.0,59.0 259.0,66.0 251.0,66.0" fill="#1a5fb4"/>
<polyline points="255,72 255,81" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="255.0,81.0 251.0,74.0 259.0,74.0" fill="#1a5fb4"/>
<text x="100" y="76" text-anchor="start" font-size="11">address</text>
<text x="248" y="76" text-anchor="end" font-size="11">data</text>
<polyline points="15,134 325,134" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="170" y="128" text-anchor="middle" font-size="11">Internal CPU bus</text>
<polyline points="85,134 85,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="85.0,111.0 89.0,118.0 81.0,118.0" fill="#1a5fb4"/>
<polyline points="255,110 255,134" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="20" y="156" width="62" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="51.0" y="173.0" font-size="12">PC</text>
<polyline points="51,134 51,156" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="98" y="156" width="62" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="129.0" y="173.0" font-size="12">IR</text>
<polyline points="129,134 129,156" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="176" y="156" width="62" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="207.0" y="173.0" font-size="12">AC</text>
<polyline points="207,134 207,156" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="254" y="156" width="62" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="285.0" y="173.0" font-size="12">TR</text>
<polyline points="285,134 285,156" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="196" y="204" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="246.0" y="221.0" font-size="12">ALU</text>
<polyline points="207,182 207,204" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="285,182 285,204" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

Register width follows its content. In a basic computer with 4096 words of 16 bits, AR and PC need $\log_2 4096 = 12$ bits, while DR, AC, IR and TR need 16 bits.

The PC normally moves forward through the program. A branch loads the target address into the PC, so the next fetch comes from there.

## CPU organizations and instruction formats

The **instruction format** is the layout of an instruction's bits: which bits are the opcode and which are the operand fields. A machine instruction must specify four things: the operation, the source operands, the result location and the next instruction. Some of them are **implicit**, which is why formats have different numbers of addresses.

<svg viewBox="0 0 340 215" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="10" y="14" text-anchor="start" font-size="11">0-address (stack)</text>
<rect x="10" y="20" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="50.0" y="37.0" font-size="11">Opcode</text>
<text x="10" y="68" text-anchor="start" font-size="11">1-address (accumulator)</text>
<rect x="10" y="74" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="50.0" y="91.0" font-size="11">Opcode</text>
<rect x="90" y="74" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="130.0" y="91.0" font-size="11">Address</text>
<text x="10" y="122" text-anchor="start" font-size="11">2-address (register-memory)</text>
<rect x="10" y="128" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="50.0" y="145.0" font-size="11">Opcode</text>
<rect x="90" y="128" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="130.0" y="145.0" font-size="11">Dest / Src 1</text>
<rect x="170" y="128" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="210.0" y="145.0" font-size="11">Src 2</text>
<text x="10" y="176" text-anchor="start" font-size="11">3-address (register-register)</text>
<rect x="10" y="182" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="50.0" y="199.0" font-size="11">Opcode</text>
<rect x="90" y="182" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="130.0" y="199.0" font-size="11">Dest</text>
<rect x="170" y="182" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="210.0" y="199.0" font-size="11">Src 1</text>
<rect x="250" y="182" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="290.0" y="199.0" font-size="11">Src 2</text>
</g>
</svg>

| Organization | Where ALU operands are | Result goes to | Format |
|---|---|---|---|
| Stack | Both on top of the stack (TOS) | TOS | 0-address |
| Accumulator | First in AC, second in memory or a register | AC | 1-address |
| Register-memory | First in a register, second in a register or memory | First operand's register | 2-address |
| Register-register (load-store) | Both in registers | A register | 3-address |

The stack needs no address because the operands are always at the TOS. An accumulator needs none for AC because there is only one. The **PUSH and POP** instructions of a stack machine still carry a memory address; only its ALU instructions are 0-address.

A register-memory machine has few registers, a register-register machine has many. In the 2-address format, a `MOV` can be register ← register, register ← memory or memory ← register.

A **4-address** format would also hold the address of the next instruction. It is not used, because the PC already supplies that address.

In a register-register machine, two registers from the register file feed the ALU and the result goes back to the register file:

<svg viewBox="0 0 340 180" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="110" y="10" width="120" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="27.0" font-size="12">r0</text>
<rect x="110" y="36" width="120" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="53.0" font-size="12">r1</text>
<rect x="110" y="62" width="120" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="79.0" font-size="12">r2 ...</text>
<text x="240" y="52" text-anchor="start" font-size="12">Register file</text>
<polyline points="140,88 140,121" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,121.0 136.0,114.0 144.0,114.0" fill="#1a5fb4"/>
<polyline points="200,88 200,121" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200.0,121.0 196.0,114.0 204.0,114.0" fill="#1a5fb4"/>
<text x="208" y="110" text-anchor="start" font-size="11">Src 1, Src 2</text>
<rect x="120" y="122" width="100" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="141.0" font-size="12">ALU</text>
<polyline points="170,152 170,172 60,172 60,23" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="60,23 109,23" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,23.0 102.0,19.0 102.0,27.0" fill="#1a5fb4"/>
<text x="66" y="166" text-anchor="start" font-size="11">result</text>
</g>
</svg>

### Same expression on each machine

$X = (A \times B) + C$, with $A$, $B$, $C$ in memory; the result is left in the CPU:

| Stack | Accumulator |
|---|---|
| `PUSH A` | `LOAD A` |
| `PUSH B` | `MUL B` |
| `MUL` | `ADD C` |
| `PUSH C` | |
| `ADD` | |
| **5 instructions** | **3 instructions** |

| Register-memory | Load-store |
|---|---|
| `MOV R0, A` | `LOAD R0, A` |
| `MUL R0, B` | `LOAD R1, B` |
| `ADD R0, C` | `MUL R2, R0, R1` |
| | `LOAD R3, C` |
| | `ADD R4, R2, R3` |
| **3 instructions** | **5 instructions** |

Fewer instructions does not mean a smaller program: a stack `ADD` is one opcode long, while a load-store `ADD` carries three register numbers.

### Finding field sizes

**Instruction length** = opcode + mode field (if any) + register fields + address or immediate field.

- Opcode bits $= \lceil \log_2(\text{number of instructions}) \rceil$
- Bits per register operand $= \lceil \log_2(\text{number of registers}) \rceil$
- Bits per direct memory operand $= \lceil \log_2(\text{addressable units}) \rceil$

> [!WARNING]
> Take the ceiling of **each field separately**. If instructions must start on a byte boundary, round the total length up to whole bytes too.

## The instruction cycle and counting memory references

| Phase | Work |
|---|---|
| IF: instruction fetch | Read the first word of the instruction using the PC |
| ID: decode | Identify the operation; read the remaining words of a long instruction |
| OF: operand fetch | Compute effective addresses and read the operands |
| PD: process data | One ALU operation |
| WB: write back | Store the result |

Count memory references (MR) and register references (RR) phase by phase. For `ADD [2000], R1`, a 3-word instruction with $M[2000] \leftarrow M[2000] + R1$:

| IF | ID | OF | PD | WB | Total |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 1 MR | 2 MR | 1 MR + 1 RR | 1 ALU | 1 MR | **5 MR** |

More instructions counted the same way (one word per reference):

| Instruction (words) | IF + ID | Operands | Write back | Total MR |
|---|:-:|---|---|:-:|
| `ADD R0, R1` (2) | 2 | 2 RR | 1 RR | **2** |
| `MOV R1, 2000(R0)` (3) | 3 | 1 RR + 1 ALU + 1 MR | 1 RR | **4** |
| `ADD [2000], R1` (3) | 3 | 1 MR + 1 RR | 1 MR | **5** |
| `ADD @4000, [2000]` (4) | 4 | 2 MR + 1 MR | 1 or 2 MR | **8 or 9** |
| `ADD @4000, (R1)` (4) | 4 | 2 MR, then 1 RR + 1 MR | 1 or 2 MR | **8 or 9** |

The first operand is also the destination. The "1 or 2" is explained in the note below.

An instruction of $w$ words costs $w$ memory references just to be fetched, if memory delivers one word at a time. A 2-word register instruction such as `ADD R0, R1` therefore needs 2 MR for fetching and none for operands.

> [!NOTE]
> For a memory-indirect destination, some books read the pointer again during write back (2 MR), and others reuse the address already computed (1 MR). Follow the question's wording. If it is silent, reuse the address.

## Addressing modes

An addressing mode is the rule for finding an object, either data or the next instruction. The result of the rule is the **effective address (EA)**: the address where the object really is. In the notation here, $[x]$ means "content of $x$" and $A$ is the value in the address field.

The mode is given in one of two ways:

- **Implicitly**, where the opcode itself fixes the mode.
- **Explicitly**, by a separate **mode field** next to the opcode. $m$ modes need $\lceil \log_2 m \rceil$ bits.

| Mode | Usual symbol | Use |
|---|---|---|
| Immediate | `#5` | Constants |
| Register | `R1` | Local variables |
| Direct | `[2000]` | Static variables |
| Indirect | `@2000`, `(R1)` | Pointers |
| Indexed | `2000(R1)` | Random array access |
| Auto-indexed | `(R1)+`, `-(R1)` | Walking through an array |

Classification by what is being located and where it is:

| Group | Locates | Modes |
|---|---|---|
| Sequential control flow, register based (EA is a register name) | Data | Register |
| Sequential control flow, others | Data | Implied, immediate, direct, indirect, indexed, indirect indexed, auto-indexed |
| Transfer of control (EA is a memory address) | Next instruction | PC-relative, base register |

Data transfer and data manipulation instructions use the first two groups. Jump, branch, skip and call instructions use the last.

### Implied

The opcode names the operand. `STC` sets the carry flag, `CLC` clears it, and `ADD` on a stack machine means pop, pop, add, push.

Every 0-address instruction uses implied operands, but an instruction with implied operands need not be 0-address. An accumulator `ADD X` implies AC and still has one address.

### Immediate

The operand is inside the instruction: data $= A$. If a question still asks for an EA, it is the address of the field itself: for a 2-byte instruction at 550 with the constant in its second byte, 551. No reference is needed after the instruction has been fetched. `MOV R0, #15` puts 15 in R0. A constant cannot be a destination, so `MOV #15, R0` is invalid.

The field size limits the constant. With $k$ bits:

- Unsigned: $0$ to $2^k-1$
- Signed (2's complement): $-2^{k-1}$ to $2^{k-1}-1$

### Register

The field holds a register number and the operand is in that register: data $= [R]$. It needs 1 RR and no memory reference, and the field is short.

### Direct, memory indirect and register indirect

<svg viewBox="0 0 360 204" width="360" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="56" y="14" text-anchor="middle" font-size="12" font-weight="bold">Direct</text>
<text x="180" y="14" text-anchor="middle" font-size="12" font-weight="bold">Memory indirect</text>
<text x="300" y="14" text-anchor="middle" font-size="12" font-weight="bold">Register indirect</text>
<rect x="14" y="24" width="38" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="33.0" y="39.0" font-size="11">Op</text><rect x="52" y="24" width="46" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="75.0" y="39.0" font-size="11">2000</text>
<rect x="40" y="110" width="60" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="70.0" y="126.0" font-size="11">operand</text>
<text x="36" y="126" text-anchor="end" font-size="10">2000</text>
<polyline points="75,46 75,109" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="75.0,109.0 71.0,102.0 79.0,102.0" fill="#1a5fb4"/>
<rect x="138" y="24" width="38" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="157.0" y="39.0" font-size="11">Op</text><rect x="176" y="24" width="46" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="199.0" y="39.0" font-size="11">4000</text>
<rect x="164" y="80" width="60" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="194.0" y="96.0" font-size="11">2000</text>
<text x="160" y="96" text-anchor="end" font-size="10">4000</text>
<rect x="164" y="150" width="60" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="194.0" y="166.0" font-size="11">operand</text>
<text x="160" y="166" text-anchor="end" font-size="10">2000</text>
<polyline points="199,46 199,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,79.0 195.0,72.0 203.0,72.0" fill="#1a5fb4"/>
<polyline points="199,104 199,149" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,149.0 195.0,142.0 203.0,142.0" fill="#1a5fb4"/>
<rect x="258" y="24" width="38" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="277.0" y="39.0" font-size="11">Op</text><rect x="296" y="24" width="46" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="319.0" y="39.0" font-size="11">R1</text>
<rect x="284" y="80" width="60" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="314.0" y="96.0" font-size="11">2000</text>
<text x="280" y="96" text-anchor="end" font-size="10">R1</text>
<rect x="284" y="150" width="60" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="314.0" y="166.0" font-size="11">operand</text>
<text x="280" y="166" text-anchor="end" font-size="10">2000</text>
<polyline points="319,46 319,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="319.0,79.0 315.0,72.0 323.0,72.0" fill="#1a5fb4"/>
<polyline points="319,104 319,149" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="319.0,149.0 315.0,142.0 323.0,142.0" fill="#1a5fb4"/>
<text x="56" y="196" text-anchor="middle" font-size="11">1 MR</text>
<text x="180" y="196" text-anchor="middle" font-size="11">2 MR</text>
<text x="300" y="196" text-anchor="middle" font-size="11">1 RR + 1 MR</text>
</g>
</svg>

| Mode | EA | To get the data |
|---|---|---|
| Direct (absolute) | $A$ | 1 MR |
| Memory indirect | $[A]$ | 1 MR for the EA + 1 MR for the data |
| Register indirect | $[R]$ | 1 RR for the EA + 1 MR for the data |

In C terms, if `p` holds `&a`, then reading `a` is direct and reading `*p` is indirect:

```c
int a = 20;
int *p = &a;   /* a is at 2000, p is at 4000, so M[4000] = 2000 */
int x = a;     /* direct:   MOV R0, [2000]  -> 1 memory reference  */
int y = *p;    /* indirect: MOV R0, @4000   -> 2 memory references */
```

A local variable such as `int a;` has storage class `auto` by default. Its cell holds a garbage value until you assign one.

Register indirect is the cheap version of a pointer: its field is short, and the register can still hold a full-length address.

### Indexed

The instruction holds the array's base address and an **index register** holds the position.

$$
EA = A + [R_i]
$$

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="20" y="14" width="60" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="50.0" y="31.0" font-size="11">Opcode</text>
<rect x="80" y="14" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120.0" y="31.0" font-size="11">Base 2000</text>
<rect x="160" y="14" width="50" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="185.0" y="31.0" font-size="11">Ri</text>
<rect x="250" y="14" width="70" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="285.0" y="31.0" font-size="11">Ri = 4</text>
<polyline points="210,27 249,27" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,27.0 242.0,23.0 242.0,31.0" fill="#1a5fb4"/>
<circle cx="180" cy="86" r="14" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="180" y="91" text-anchor="middle" font-size="16">+</text>
<polyline points="120,40 120,86 165,86" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,86.0 158.0,82.0 158.0,90.0" fill="#1a5fb4"/>
<polyline points="285,40 285,86 195,86" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,86.0 202.0,90.0 202.0,82.0" fill="#1a5fb4"/>
<polyline points="180,100 180,134" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="180.0,134.0 176.0,127.0 184.0,127.0" fill="#1a5fb4"/>
<text x="188" y="120" text-anchor="start" font-size="11">EA = 2004</text>
<rect x="130" y="135" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="180.0" y="152.0" font-size="12">a[4]</text>
</g>
</svg>

Cost: 1 RR + 1 ALU operation + 1 MR. Any element can be reached directly, so this is **random** access.

> [!WARNING]
> On byte-addressable memory the index must be scaled by the element size. For `int a[]` with 4-byte elements, `a[i]` is at base $+\,4i$. Also, `char a[10]` has valid indexes 0 to 9; the hardware will happily compute `a[10]`, but it is outside the array.

**Base-indexed** mode adds both registers and a displacement: $EA = [R_b] + [R_i] + A$.

### Indirect indexed

The sum gives the address **of the EA**, so memory is read twice.

$$
EA = [\,A + [R_i]\,]
$$

Cost: 1 RR + 1 ALU + 2 MR. This is what an array of pointers needs.

### Auto-indexed

A base register walks through an array; the hardware changes it by a fixed **step size** on every access. The register starts at the array's first address (to go up) or its end (to go down). The step is the size of one element, which for word operands is the word length of the CPU.

| Mode | Order | EA |
|---|---|---|
| Pre-increment `+(R0)` | add step, then access | new R0 |
| Post-increment `(R0)+` | access, then add step | old R0 |
| Pre-decrement `-(R0)` | subtract step, then access | new R0 |
| Post-decrement `(R0)-` | access, then subtract step | old R0 |

For `char a[10]` at `0x2000`–`0x2009` and step 1:

| R0 before | Instruction | Element read | R0 after |
|:-:|---|:-:|:-:|
| `1FFF` | `MOV R1, +(R0)` | `a[0]` | `2000` |
| `2000` | `MOV R1, (R0)+` | `a[0]` | `2001` |
| `200A` | `MOV R1, -(R0)` | `a[9]` | `2009` |
| `2009` | `MOV R1, (R0)-` | `a[9]` | `2008` |

Cost: 1 RR + 1 ALU + 1 MR. If the question says only "auto-increment" take **post**-increment; if it says only "auto-decrement" take **pre**-decrement.

> [!TIP]
> These defaults are a pair: `-(SP)` is a push and `(SP)+` is a pop on a stack that grows downward.

### PC-relative

Loops, `if` and `goto` transfer control to a target instruction. If I1, I2, I3 are at 1000, 1001, 1002 and I3 is a jump to 2000, the execution order is I1, I2, I3, then the instructions at 2000, 2001, …; the one at 1003 is not executed.

In hardware this is done by jump (`JMP`), branch and skip instructions. When the target is near (in the same segment, called **intra-segment** transfer), store only its distance.

$$
EA = PC + \text{offset}
$$

$$
\text{offset} = \text{target} - PC
$$

The offset is a **signed** number in the address field. The PC here is its value **after the branch has been fetched**, that is, the address of the next instruction in sequence.

<svg viewBox="0 0 340 185" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="90" y="10" width="120" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="150.0" y="29.0" font-size="11">L: loop start</text>
<text x="84" y="30" text-anchor="end" font-size="11">1004</text>
<rect x="90" y="40" width="120" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="150.0" y="59.0" font-size="11">body</text>
<text x="84" y="60" text-anchor="end" font-size="11">1008</text>
<rect x="90" y="70" width="120" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="150.0" y="89.0" font-size="11">body</text>
<text x="84" y="90" text-anchor="end" font-size="11">1012</text>
<rect x="90" y="100" width="120" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="150.0" y="119.0" font-size="11">BNZ L</text>
<text x="84" y="116" text-anchor="end" font-size="11">1016</text>
<rect x="90" y="130" width="120" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="150.0" y="149.0" font-size="11">next instruction</text>
<text x="84" y="150" text-anchor="end" font-size="11">1020</text>
<polyline points="250,145 212,145" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="212.0,145.0 219.0,149.0 219.0,141.0" fill="#1a5fb4"/>
<text x="254" y="142" text-anchor="start" font-size="11">PC = 1020</text>
<text x="254" y="156" text-anchor="start" font-size="11">after fetch</text>
<polyline points="30,130 30,25 54,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="54.0,25.0 47.0,21.0 47.0,29.0" fill="#1a5fb4"/>
<polyline points="30,130 90,130" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="24" y="175" text-anchor="start" font-size="12" font-weight="bold">offset = 1004 - 1020 = -16</text>
</g>
</svg>

> [!IMPORTANT]
> Offset $=$ target $-$ (branch address $+$ branch length). A backward jump gives a negative offset.

### Base register

$$
EA = [R_b] + \text{displacement}
$$

The base register holds the start of a segment and the displacement is the distance inside it. It suits transfers to a **different segment** (inter-segment), for example a `CALL` to a procedure in another segment, while a `JMP` inside the segment uses PC-relative mode. A 1 MB memory seen as 16 segments of 64 KB needs 4 bits for the segment and 16 bits for the offset, 20 in all.

Do not mix it up with indexed mode. The arithmetic is the same, but in base mode the *register* holds the start address and the *instruction* holds the small distance; in indexed mode it is the other way round.

> [!IMPORTANT]
> Both PC-relative and base modes support **relocation at run time**. **Position-independent code**, which runs anywhere with no change at all, is the job of **PC-relative** mode. Base mode still needs its base register to be loaded with a new value.

### All modes at a glance

Cost is for getting one operand, after the instruction has been fetched.

| Mode | EA | Cost |
|---|---|---|
| Implied, immediate | none (data is in the instruction) | 0 |
| Register | register number | 1 RR |
| Direct | $A$ | 1 MR |
| Register indirect | $[R]$ | 1 RR + 1 MR |
| Memory indirect | $[A]$ | 2 MR |
| Indexed | $A + [R_i]$ | 1 RR + 1 ALU + 1 MR |
| Indirect indexed | $[A + [R_i]]$ | 1 RR + 1 ALU + 2 MR |
| Auto-indexed | $[R]$ or $[R] \pm$ step | 1 RR + 1 ALU + 1 MR |
| PC-relative | $PC + A$ | 1 ALU |
| Base register | $[R_b] + A$ | 1 RR + 1 ALU |

The last two rows give the cost of finding a branch target.

## Expanding opcode

With a fixed instruction length, an instruction with fewer addresses leaves bits unused. The expanding opcode technique uses those bits as extra opcode bits.

<svg viewBox="0 0 340 215" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="170" y="14" text-anchor="middle" font-size="11" font-weight="bold">8-bit instruction, 32-word memory (5-bit address)</text>
<text x="40" y="40" text-anchor="middle" font-size="10">3-bit opcode</text>
<rect x="15" y="48" width="50" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40.0" y="62.0" font-size="11">000</text>
<rect x="65" y="48" width="110" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120.0" y="62.0" font-size="10">5-bit address</text>
<rect x="15" y="68" width="50" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40.0" y="82.0" font-size="11">001</text>
<rect x="65" y="68" width="110" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120.0" y="82.0" font-size="10">5-bit address</text>
<rect x="15" y="88" width="50" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40.0" y="102.0" font-size="11">010</text>
<rect x="65" y="88" width="110" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120.0" y="102.0" font-size="10">5-bit address</text>
<rect x="15" y="108" width="50" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40.0" y="122.0" font-size="11">011</text>
<rect x="65" y="108" width="110" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120.0" y="122.0" font-size="10">5-bit address</text>
<rect x="15" y="128" width="50" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="40.0" y="142.0" font-size="11">100</text>
<rect x="65" y="128" width="110" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="120.0" y="142.0" font-size="10">5 more opcode bits</text>
<rect x="15" y="148" width="50" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="40.0" y="162.0" font-size="11">101</text>
<rect x="65" y="148" width="110" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="120.0" y="162.0" font-size="10">5 more opcode bits</text>
<rect x="15" y="168" width="50" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="40.0" y="182.0" font-size="11">110</text>
<rect x="65" y="168" width="110" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="120.0" y="182.0" font-size="10">5 more opcode bits</text>
<rect x="15" y="188" width="50" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="40.0" y="202.0" font-size="11">111</text>
<rect x="65" y="188" width="110" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="120.0" y="202.0" font-size="10">5 more opcode bits</text>
<polyline points="182,50 190,50 190,126 182,126" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="198" y="84" text-anchor="start" font-size="11">4 one-address</text>
<text x="198" y="98" text-anchor="start" font-size="11">instructions used</text>
<polyline points="182,130 190,130 190,206 182,206" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="198" y="158" text-anchor="start" font-size="11">4 free prefixes</text>
<text x="198" y="172" text-anchor="start" font-size="11" font-weight="bold">4 x 32 = 128</text>
<text x="198" y="186" text-anchor="start" font-size="11">zero-address</text>
</g>
</svg>

The short opcodes are called **primitive** and the longer ones built from them are **derived**. Each unused short opcode becomes a **prefix**. If the freed address field has $k$ bits, one free prefix gives $2^k$ new opcodes.

$$
\text{new opcodes} = \text{free prefixes} \times 2^{k}
$$

The quickest method for many instruction types is to **count bit patterns**. An $L$-bit instruction has $2^L$ patterns. A type with $n$ instructions and $b$ operand bits uses $n \times 2^b$ of them, so

$$
\sum_i n_i \, 2^{b_i} \le 2^L
$$

> [!TIP]
> Start with the type that has the **most operand bits** (shortest opcode) and work towards the fewest. Carry the free prefixes forward at each step.

## CPU performance

The syllabus does not list this as a separate item, but the choice of instruction set is judged by it, and pipelining questions reuse these formulas.

**Execution time (ET)** is the time for one job, and performance is $1/ET$. **Throughput** is the number of jobs finished per unit time. If X takes 5 ns and Y takes 20 ns for the same job, the speedup of X over Y is

$$
S = \frac{P_X}{P_Y} = \frac{ET_Y}{ET_X} = \frac{20}{5} = 4
$$

### CPU time

Clock cycle time $t$ is the gap between two rising (or two falling) edges, and frequency $f = 1/t$.

$$
\begin{aligned}\text{CPU time} &= IC \times CPI \times t \\ &= \frac{IC \times CPI}{f}\end{aligned}
$$

$IC$ is the number of instructions executed and $CPI$ is the average clocks per instruction. With several instruction types:

$$
\begin{aligned}CPI_{avg} &= \frac{\sum IC_i \times CPI_i}{\sum IC_i} \\ &= \sum (\text{fraction}_i \times CPI_i)\end{aligned}
$$

$$
\text{MIPS} = \frac{f}{CPI_{avg} \times 10^6}
$$

$f$ is in Hz. MIPS means millions of instructions per second.

> [!WARNING]
> $CPI \times t$ is the average time of **one instruction**. Multiply by $IC$ to get the program's time.

### Amdahl's law

If a fraction $F$ of the **original execution time** is made $S$ times faster:

$$
S_{overall} = \frac{ET_{old}}{ET_{new}} = \frac{1}{(1-F) + \dfrac{F}{S}}
$$

Even with $S \to \infty$ the speedup cannot exceed $\dfrac{1}{1-F}$. So make the **common case** fast.

If type $i$ takes time $X_i$ per instruction, has frequency $F_i$ and is sped up by $S_i \ge 1$, use times directly: $ET_{old} = \sum F_i X_i$ and $ET_{new} = \sum F_i \dfrac{X_i}{S_i}$.

> [!WARNING]
> $F$ is a fraction of **time**, not of instruction count. The two are equal only when every instruction takes the same time.

## RISC and CISC

A CISC machine offers one instruction for a big job, such as `MUL [1080], [1050]` with both operands in memory. It has separate versions of the same operation: `MUL [1080], [1050]` (memory-memory), `MUL R0, R1` (register-register) and `MUL R0, [1080]` (register-memory). They take different numbers of cycles because their operands are in different places. Some CISC instructions run very long, such as copying a whole memory block or saving several registers to memory.

A RISC machine has only the register version, so it splits the first one into simple steps:

```text
LOAD  R0, [1050]
LOAD  R1, [1080]
MUL   R0, R1
STORE [1080], R0
```

| | RISC | CISC |
|---|---|---|
| Instructions | Few, simple | Many, complex |
| Instruction length | Fixed | Variable |
| Clocks per instruction | About 1 (when pipelined) | Varies, often many |
| Addressing modes | Few | Many |
| Memory access | Only `LOAD` and `STORE` | Most instructions may use memory |
| Registers | Many, often in several sets | Few, single set |
| Pipelining | Easy, heavily used | Harder |
| Control unit | Hardwired | Microprogrammed |
| Circuit and power | Simple, low power | Complex, more power |
| Example | ARM (phones, tablets, laptops) | Intel x86 |

The chain of reasoning: fewer instructions → simpler circuit → less power and more chip area for registers.

> [!NOTE]
> "One cycle per instruction" is the rate at which a pipelined RISC finishes instructions. Each instruction still passes through several stages.

### Overlapped register windows

Procedure calls are frequent, and saving registers in memory is slow. Some RISC machines give each procedure its own **window** of registers and overlap neighbouring windows, so the caller's OUT registers *are* the callee's IN registers. Parameters pass without being copied.

<svg viewBox="0 0 340 200" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="90" y="10" width="150" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="165.0" y="27.0" font-size="11">IN of W1</text>
<rect x="90" y="36" width="150" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="165.0" y="53.0" font-size="11">LOCAL of W1</text>
<rect x="90" y="62" width="150" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="165.0" y="79.0" font-size="11">OUT of W1 = IN of W2</text>
<rect x="90" y="88" width="150" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="165.0" y="105.0" font-size="11">LOCAL of W2</text>
<rect x="90" y="114" width="150" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="165.0" y="131.0" font-size="11">OUT of W2 = IN of W3</text>
<rect x="90" y="140" width="150" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="165.0" y="157.0" font-size="11">LOCAL of W3</text>
<rect x="90" y="166" width="150" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="165.0" y="183.0" font-size="11">OUT of W3 (= IN of W1)</text>
<polyline points="84,12 74,12 74,86 84,86" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="68" y="53" text-anchor="end" font-size="12">W1</text>
<polyline points="246,64 256,64 256,138 246,138" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="262" y="105" text-anchor="start" font-size="12">W2</text>
<polyline points="84,116 74,116 74,190 84,190" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="68" y="157" text-anchor="end" font-size="12">W3</text>
</g>
</svg>

With $g$ global registers, $l$ local registers per window, $c$ registers in each common (IN or OUT) group and $w$ windows arranged in a circle:

$$
\text{total registers} = g + w(l + c)
$$

One procedure can see its **window size**:

$$
\text{window size} = g + l + 2c
$$

Each common group belongs to two windows, so count it once.

## Instruction set: arithmetic, logic and shift

**INC and DEC.** `INC` on `11111111` gives `00000000`, and `DEC` on `00000000` gives `11111111`. In most microprocessors they **do not change the carry flag**, unlike `ADD` and `SUB`.

**AND, OR, XOR** work bit by bit and are present in every processor.

| A | B | AND | OR | XOR |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

**CMP R0, R1** computes $R0 - R1$, sets the flags in the program status word (PSW), and **discards the result**. For unsigned numbers:

| Case | CY (borrow) | Z |
|---|:-:|:-:|
| $R0 = R1$ | 0 | 1 |
| $R0 > R1$ | 0 | 0 |
| $R0 < R1$ | 1 | 0 |

**Shifts and rotates** by one position:

| Operation | What fills the empty bit | `1001 0111`, CY = 0 becomes |
|---|---|---|
| Logical shift right (SHR) | 0 enters at the MSB | `0100 1011` |
| Logical shift left (SHL) | 0 enters at the LSB | `0010 1110` |
| Arithmetic shift right (SAR) | MSB is copied | `1100 1011` |
| Arithmetic shift left | Same as SHL | `0010 1110` |
| Rotate right (ROR) | LSB comes round to the MSB | `1100 1011` |
| Rotate left (ROL) | MSB comes round to the LSB | `0010 1111` |
| RCR (through carry) | Old CY enters at the MSB | `0100 1011`, CY = 1 |
| RCL (through carry) | Old CY enters at the LSB | `0010 1110`, CY = 1 |

<svg viewBox="0 0 340 106" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="170" y="14" text-anchor="middle" font-size="12" font-weight="bold">Rotate right through carry (RCR)</text>
<text x="38" y="40" text-anchor="middle" font-size="11">CY</text>
<rect x="22" y="46" width="32" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="38.0" y="64.0" font-size="12">0</text>
<rect x="84" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="99.0" y="64.0" font-size="12">1</text>
<rect x="114" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="129.0" y="64.0" font-size="12">0</text>
<rect x="144" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="159.0" y="64.0" font-size="12">0</text>
<rect x="174" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="189.0" y="64.0" font-size="12">1</text>
<rect x="204" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="219.0" y="64.0" font-size="12">0</text>
<rect x="234" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="249.0" y="64.0" font-size="12">1</text>
<rect x="264" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="279.0" y="64.0" font-size="12">1</text>
<rect x="294" y="46" width="30" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="309.0" y="64.0" font-size="12">1</text>
<polyline points="54,60 83,60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="83.0,60.0 76.0,56.0 76.0,64.0" fill="#1a5fb4"/>
<polyline points="309,74 309,98 38,98 38,75" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="38.0,75.0 42.0,82.0 34.0,82.0" fill="#1a5fb4"/>
<text x="170" y="92" text-anchor="middle" font-size="11">LSB goes to CY, old CY goes to MSB</text>
</g>
</svg>

- SAR keeps the sign, so it divides a 2's complement number by 2, rounding towards $-\infty$. SHR does the same for unsigned numbers.
- Shifts can be repeated. Shifting by $n$ positions is $n$ single shifts.
- A left shift multiplies by 2. For signed numbers it overflows if the sign bit changes.
- An 8-bit rotate returns to the start after 8 steps. A rotate **through carry** is a 9-bit rotation and needs 9.

## Extra (not in PDF)

- **Stack code from an expression:** write the expression in postfix. Each operand becomes `PUSH`, each operator becomes a 0-address instruction. $(A+B)\times(C-D)$ is `A B + C D - *`.
- **Reach of a branch:** a $k$-bit signed offset covers $-2^{k-1}$ to $2^{k-1}-1$ from the PC. If the machine counts the offset in instructions or words instead of bytes, multiply by that size first.
- **Struct members:** a field at a fixed distance from the start of a `struct` is reached with one displacement access, $X(R1)$, where R1 holds the start and $X$ is the field's offset.

## Background: outside the 2027 syllabus

This part is in the PDF but not in the 2027 syllabus. Read it once; do not spend revision time on it.

**Architecture** is what the programmer can see: the instruction set, the number of bits in each data type, the I/O mechanism. **Organization** is how the hardware units work and are connected, which the programmer does not see.

### Von Neumann and Harvard

<svg viewBox="0 0 350 142" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="80" y="14" text-anchor="middle" font-size="12" font-weight="bold">Von Neumann</text>
<rect x="20" y="24" width="120" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="80.0" y="45.0" font-size="11">Code + data memory</text>
<rect x="50" y="104" width="60" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="80.0" y="123.0" font-size="12">CPU</text>
<polyline points="70,104 70,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="70.0,59.0 74.0,66.0 66.0,66.0" fill="#1a5fb4"/>
<polyline points="90,82 90,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="90.0,59.0 94.0,66.0 86.0,66.0" fill="#1a5fb4"/>
<polyline points="90,82 90,103" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="90.0,103.0 86.0,96.0 94.0,96.0" fill="#1a5fb4"/>
<text x="64" y="86" text-anchor="end" font-size="11">addr</text>
<text x="96" y="86" text-anchor="start" font-size="11">data</text>
<text x="255" y="14" text-anchor="middle" font-size="12" font-weight="bold">Harvard</text>
<rect x="180" y="24" width="72" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="216.0" y="45.0" font-size="11">Code</text>
<rect x="262" y="24" width="72" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="298.0" y="45.0" font-size="11">Data</text>
<rect x="200" y="104" width="114" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="257.0" y="123.0" font-size="12">CPU</text>
<polyline points="208,104 208,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="208.0,59.0 212.0,66.0 204.0,66.0" fill="#1a5fb4"/>
<polyline points="224,82 224,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="224.0,59.0 228.0,66.0 220.0,66.0" fill="#1a5fb4"/>
<polyline points="224,82 224,103" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="224.0,103.0 220.0,96.0 228.0,96.0" fill="#1a5fb4"/>
<polyline points="290,104 290,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="290.0,59.0 294.0,66.0 286.0,66.0" fill="#1a5fb4"/>
<polyline points="306,82 306,59" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="306.0,59.0 310.0,66.0 302.0,66.0" fill="#1a5fb4"/>
<polyline points="306,82 306,103" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="306.0,103.0 302.0,96.0 310.0,96.0" fill="#1a5fb4"/>
</g>
</svg>

| | Von Neumann (1945) | Harvard |
|---|---|---|
| Memory | One, for instructions and data | Separate for each |
| Buses | One address and data bus set | Two sets |
| Fetch and data access together | Not possible | Possible |
| Cost | Lower | Higher |
| Use | PCs, small computers | Microcontrollers, DSP (sonar, radar) |

With one memory, an instruction that uses data needs at least two memory cycles: one for the instruction and one for the data.

### Flynn's classification

Machines are grouped by the number of instruction streams and data streams.

<svg viewBox="0 0 360 135" width="360" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="180" y="14" text-anchor="middle" font-size="12" font-weight="bold">Processor organizations</text>
<polyline points="180,20 180,30" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="45,30 310,30" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="45,30 45,40" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="17" y="40" width="56" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="45.0" y="56.0" font-size="12">SISD</text>
<polyline points="125,30 125,40" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="97" y="40" width="56" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="125.0" y="56.0" font-size="12">SIMD</text>
<polyline points="200,30 200,40" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="172" y="40" width="56" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200.0" y="56.0" font-size="12">MISD</text>
<polyline points="310,30 310,40" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="282" y="40" width="56" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="310.0" y="56.0" font-size="12">MIMD</text>
<text x="45" y="84" text-anchor="middle" font-size="10">Uniprocessor</text>
<text x="125" y="84" text-anchor="middle" font-size="10">Vector,</text>
<text x="125" y="97" text-anchor="middle" font-size="10">array</text>
<polyline points="310,64 310,76" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="250,76 320,76" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="250,76 250,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="320,76 320,86" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="212" y="86" width="72" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="248.0" y="102.0" font-size="11">Shared</text>
<rect x="288" y="86" width="66" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="321.0" y="102.0" font-size="10">Distributed</text>
<text x="248" y="126" text-anchor="middle" font-size="10">SMP, NUMA</text>
<text x="321" y="126" text-anchor="middle" font-size="10">Clusters</text>
</g>
</svg>

| Class | Meaning | Example |
|---|---|---|
| SISD | One instruction stream on one data stream, executed in sequence. Program and data are in main memory; speed depends on the internal transfer rate | Uniprocessor, most conventional computers |
| SIMD | One control unit drives many processing elements in lock step, each with its own data | Vector and array processors (Cray), scientific computing, subtracting 10 from every array element |
| MISD | Different instructions on the same data | Computing $\tan a$, $\sec a$, $\csc a$ from one $a$; not built commercially |
| MIMD | Different processors run different instructions on different data | Multiprocessors, clusters |

MIMD machines differ in memory:

- **Shared memory (tightly coupled):** processors communicate through a common memory. In an **SMP** every processor sees the same memory access time; in **NUMA** the time depends on where the data is.
- **Distributed memory (loosely coupled):** each processor has local memory and they communicate over a network. A **cluster** joins independent uniprocessors or SMPs.

An **SMP** has two or more similar processors that share main memory and I/O over a bus, have equal memory access time, and can all perform the same functions. Falling processor prices and the need for more speed led to it.

## Solved examples

### Example 1 (easy): field sizes

A 32-bit instruction has an opcode, two register operands and a signed immediate. The machine has 90 instructions and 48 registers. What is the largest immediate value?

- Opcode: $\lceil \log_2 90 \rceil = 7$ bits
- Registers: $2 \times \lceil \log_2 48 \rceil = 12$ bits
- Immediate: $32 - 7 - 12 = 13$ bits

Largest signed value $= 2^{12} - 1 = \mathbf{4095}$.

### Example 2 (medium): one instruction, every mode

Memory is word addressable. A 2-word instruction is at address 800, and its second word (address field) holds 60. R1 = 90. Some memory contents:

| Address | 60 | 89 | 90 | 150 | 300 | 862 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Content | 300 | 33 | 45 | 72 | 18 | 27 |

After the fetch, PC = 802.

| Mode | EA | Operand |
|---|---|:-:|
| Immediate | (in the instruction, at 801) | 60 |
| Direct | 60 | 300 |
| Memory indirect | $M[60] = 300$ | 18 |
| Register (R1) | R1 | 90 |
| Register indirect | 90 | 45 |
| Indexed (R1) | $60 + 90 = 150$ | 72 |
| PC-relative | $802 + 60 = 862$ | 27 |
| Auto-increment (R1)+ | 90, then R1 = 91 | 45 |
| Auto-decrement -(R1) | $90 - 1 = 89$ | 33 |

### Example 3 (GATE level): counting encodings

An 18-bit instruction format uses 32 registers. There are 5 instructions of type A (three registers), 10 of type B (one register and an 8-bit constant), and the rest are of type C (one register). What is the maximum number of type C instructions?

| Type | Operand bits | Patterns used |
|---|:-:|---|
| A | 15 | $5 \times 2^{15} = 20 \times 2^{13}$ |
| B | 13 | $10 \times 2^{13}$ |
| Total available | | $2^{18} = 32 \times 2^{13}$ |

Left over: $2 \times 2^{13} = 2^{14}$ patterns. Each type C instruction uses $2^5$, so the maximum is $2^{14}/2^5 = \mathbf{512}$.

### Example 4 (GATE level): CPI and Amdahl together

A 3 GHz CPU runs $2 \times 10^9$ instructions: 50% ALU (CPI 1), 30% load/store (CPI 4), 20% branch (CPI 2). Find the time and MIPS. Then load/store is improved to CPI 2; find the speedup.

$$
CPI = 0.5(1) + 0.3(4) + 0.2(2) = 2.1
$$

$$
\text{Time} = \frac{2 \times 10^9 \times 2.1}{3 \times 10^9} = 1.4 \text{ s}
$$

$$
\text{MIPS} = \frac{3 \times 10^9}{2.1 \times 10^6} \approx 1428.6
$$

New $CPI = 0.5 + 0.6 + 0.4 = 1.5$, so speedup $= 2.1/1.5 = \mathbf{1.4}$.

By Amdahl's law, load/store takes $F = 1.2/2.1 = 4/7$ of the **time**, and $S = 2$:

$$
\frac{1}{\frac{3}{7} + \frac{2}{7}} = \frac{7}{5} = 1.4
$$

Using $F = 0.3$ (the instruction fraction) gives 1.18, which is wrong.

## Answers to the PDF's questions

The questions are shortened to their data. Cover the last column and solve them yourself. The RAM chip questions (pp. 16–25) belong to 03.04.

| Page | Question | Answer |
|---|---|---|
| 2 Q1 | Von Neumann shares one memory; Harvard has separate memories | Both true |
| 9 Q2 | Flynn class for $y^6$, $\sqrt{y}$, $y^{1/3}$ from the same $y$ | MISD |
| 10 Q3 | Flynn class of vector and array processing | SIMD |
| 11 Q4 | Address bits for 512 G words | 39 |
| 12 Q5 | Words addressed by 25 bits | 32 M |
| 12 Q6 | 128 KB, 1 word = 1 byte: bits per word and per byte address | 17 and 17 |
| 13 Q7 | 512 GB memory: bits to address every single bit | 42 |
| 13 Q8 | 128 Gb, 16-bit word: bits for bit, byte, word address | 37, 34, 33 |
| 28 Q15 | Write big endian, read little endian | May be the same or different (the PDF says always different) |
| 28 Q16 | `10101100 00110011` in little endian from 0x100 | `00110011`, then `10101100` |
| 29 Q17 | `A34BE87D` in little endian from 1007H | `7D`, `E8`, `4B`, `A3` |
| 31 Q18 | Register on the system bus: PC, MAR, IR or AC | MAR |
| 31 Q19 | Points to the next instruction | PC |
| 32 Q20 | Holds the latest fetched instruction | IR |
| 32 Q21 | Holds the memory address being accessed | MAR |
| 32 Q22 | Holds the content of the address in MAR | MDR |
| 40 Q1 | 25-bit instruction, 700 opcodes, 80 registers, one register: memory field | $25-10-7 = 8$ bits |
| 41 PYQ | GATE 2016 Set 2: 32 bits, 40 opcodes, 24 registers, two registers: immediate field | $32-6-10 = 16$ bits |
| 61 Q2 | Immediate EA (2-byte instruction at 550, field 400, $M[400]=600$, R1 = 320 located at 800) | 551 |
| 61 Q3 | Register mode EA, same data | 800 (R1's own location) |
| 62 Q4 | Direct | 400 |
| 62 Q5 | Register indirect | 320 |
| 62 Q6 | Memory indirect | 600 |
| 63 Q7 | Indexed, R1 as index | $400+320=720$ |
| 63 Q8 | PC-relative | $552+400=952$ |
| 64 Q9 | 6-byte jump at 650, offset −88, PC-relative | $656-88=568$ |
| 65 Q10 | Same offset, base register 750 | 662 |
| 65 Q11 | Same, base 750 and index 92 | $750+92-88=754$ |
| 66 Q12 | Five 4-byte instructions from 3000; last one loops back: offset | $3000-3020=-20$ |
| 67 Q13 | 4-byte jump at 3603, offset −13 | 3594 |
| 68 Q14 | 8-bit instructions, 32 words, 4 one-address: zero-address count | $4 \times 2^5 = 128$ |
| 69 Q15 | 32-bit instructions, 32 M words, $x$ one-address: zero-address count | $(2^7-x)\,2^{25}$ |
| 69 Q16 | 30-bit instructions, 512 words, 160 two-address: one-address count | $3936 \times 512 = 2015232$ |
| 74 Q17 | 20% floating point made 3 times faster | 1.154 |
| 75 Q18 | Cache 20 times faster, used 80% of the time | 4.167 |
| 76 Q19 | 40% of time made 5 times faster | 1.47 |
| 77 Q20 | 4.5 GHz; counts 100, 200, 300, 150, 250, 400; CPI 10, 8, 5, 4, 3, 2 | 0.992 ns per instruction, 1008 MIPS, 1388.9 ns |
| 78 Q21 | 2 GHz, $10^6$ instructions; 40% take 2, 30% take 3, 30% take 5 cycles | CPI 3.2, 1.6 ms |
| 79 Q22 | 2 GHz; counts 80000, 40000, 5000, 10000; CPI 2, 3, 3, 4 | CPI 2.48; 1.24 ns per instruction, 167.5 µs for the program |
| 83 Q23 | 400 registers, 10 windows, 4 IN, 20 local, 4 OUT: globals | $400-10 \times 24=160$ |
| 83 PYQ | GATE 2018: register-to-register arithmetic, fixed length, hardwired control in RISC | All three |

## Common traps

- Using the branch's own address instead of the address **after** it in PC-relative mode.
- Forgetting that the PC moves by the instruction length in bytes when memory is byte addressable.
- Using one $\log_2$ for all fields together instead of a ceiling for each field.
- Counting only the operand references and forgetting the words fetched for the instruction.
- Treating post-increment as if the new register value were used for the access.
- Saying register indirect needs 2 memory references. It needs 1; the address is in a register.
- Reversing hex digits instead of bytes in little endian.
- Saying `CMP` stores the difference, or that `INC` changes the carry.

## How GATE asks it

| Pattern | Verified examples |
|---|---|
| Bits left for one field, or program size with byte alignment | GATE CSE 2014 Set 1, 2016 Set 2 (two questions) |
| Maximum number of instructions of one type (expanding opcode) | GATE CSE 2018, 2020 |
| Choosing the best mode for a use | GATE CSE 2000 (pointers, constants, loops), 2017 Set 1 (a struct member) |
| Which mode allows relocation with no change in the code | GATE CSE 1998 |
| RISC characteristics | GATE CSE 2018 |

Other forms to be ready for: the branch offset in a loop, the final register or memory value of a short assembly program, and the total number of memory references.

## Summary

1. Fewer addresses in the format means more operands are implicit.
2. $EA$ is the final address; read $[\;]$ as "content of" and apply it from the inside out.
3. Immediate for constants, direct for static variables, indirect for pointers, indexed for arrays, PC-relative for position-independent branches.
4. Expanding opcode: count patterns, $\sum n_i 2^{b_i} \le 2^L$.
5. CPU time $= IC \times CPI \times t$; Amdahl's $F$ is a fraction of time.
6. RISC: load-store, fixed length, hardwired control, many registers.
