---
title: COA Previous Year Questions
---

177 questions from the GATE CSE papers of 2007 to 2026 (all sets), copied from the original papers. Tap a year to open its questions. Each question shows its topic. Solutions are not added yet.

> [!NOTE]
> If you want to use the 2025 and 2026 papers as full mocks, do not open those two years until then.

## Questions by year

<details>
<summary><b>2026</b> · 14 questions</summary>

### 1. GATE CSE 2026 Set 1 · Q14

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 1 mark*

Match each addressing mode in **List I** with a data element or an element of a data structure (in a high-level language) in **List II**:

| List I | List II |
|---|---|
| P. Immediate | 1. Element of an array |
| Q. Indirect | 2. Pointer |
| R. Base with index | 3. Element of a record |
| S. Base with offset/displacement | 4. Constant |

- **(A)** P–4, Q–3, R–1, S–2
- **(B)** P–4, Q–2, R–1, S–3
- **(C)** P–1, Q–4, R–3, S–2
- **(D)** P–2, Q–3, R–1, S–4

### 2. GATE CSE 2026 Set 1 · Q15

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 1 mark*

Consider a processor P whose instruction set architecture is the load-store architecture. The instruction format is such that the first operand of any instruction is the destination operand.

Which one of the following sequences of instructions corresponds to the high-level language statement Z = X + Y?

*Note*: X, Y, and Z are memory operands. R0, R1, and R2 are registers.

- **(A)** `ADD Z, X, Y`
- **(B)** `LOAD R0, X` ; `ADD Z, R0, Y`
- **(C)** `ADD R0, X, Y` ; `STORE Z, R0`
- **(D)** `LOAD R0, X` ; `LOAD R1, Y` ; `ADD R2, R0, R1` ; `STORE Z, R2`

### 3. GATE CSE 2026 Set 1 · Q16

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 1 mark*

Which one of the following dependencies among the register operands of different instructions can cause a data hazard in a pipelined processor?

- **(A)** Read-after-read
- **(B)** Read-after-write
- **(C)** Write-after-read
- **(D)** Write-after-write

### 4. GATE CSE 2026 Set 1 · Q22

**Topic:** ALU Design (03.02)  
*MSQ, 1 mark*

Consider the 8-bit signed integers $X$, $Y$ and $Z$ represented using the sign-magnitude form. The binary representations of $X$ and $Y$ are as follows:

$X$: 10110100, $Y$: 01001100

Which of the following operations to compute $Z$ result(s) in an arithmetic overflow?

- **(A)** $Z = X + Y$
- **(B)** $Z = X - Y$
- **(C)** $Z = -X + Y$
- **(D)** $Z = -X - Y$

### 5. GATE CSE 2026 Set 1 · Q38

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

The size of the physical address space of a processor is $2^{32}$ bytes. The capacity of a cache memory unit is $2^{23}$ bytes. The cache block size is 128 bytes. The cache memory unit can be built as a direct mapped cache or as a $K$-way set-associative cache, where $K = 2^L$ and $L \in \{1, 2, 3\}$. Let the length of the TAG field be $M$ bits for the direct mapped cache, and $N$ bits for the set-associative cache.

Which one of the following options is true?

- **(A)** $N = M + L$
- **(B)** $N = M - L$
- **(C)** $N = M + K$
- **(D)** $N = M - K$

### 6. GATE CSE 2026 Set 1 · Q54

**Topic:** Cache Memory Mapping (03.05)  
*MSQ, 2 marks*

Consider a system that has a cache memory unit and a memory management unit (MMU). The address input to the cache memory is a physical address. The MMU has a translation lookaside buffer (TLB). Assume that when a page is evicted from the main memory, the corresponding blocks in the cache are marked as invalid.

For a given memory reference, which of the following sequences of events can NEVER happen?

- **(A)** TLB miss, Page table hit, Cache hit
- **(B)** TLB hit, Page table miss, Cache hit
- **(C)** TLB miss, Page table miss, Cache hit
- **(D)** TLB miss, Page table miss, Cache miss

### 7. GATE CSE 2026 Set 1 · Q59

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider a hard disk with a rotational speed of 15000 rpm. The time to move the read/write head from a track to its adjacent track is 1 millisecond. Initially, the head is on track 0. The number of sectors per track is 400. The sector size is 1024 bytes. It is necessary to transfer data from 10 randomly located sectors in each of the following tracks in the order: 5, 12 and 7.

The total time for the data transfer (in milliseconds) from the hard disk is ______. (rounded off to one decimal place)

### 8. GATE CSE 2026 Set 1 · Q60

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

The EX stage of a pipelined processor performs the memory read operations for LOAD instructions, and the operations for the arithmetic and logic instructions. Let $t_{EX}$ denote the time taken by the EX stage to perform the operation for an instruction. For each instruction type, the values of $t_{EX}$ and $M$ (the number of instructions of that type in a sequence of 100 instructions for a program P), are given in the table below.

The duration of the pipeline clock cycle is 1 nanosecond. Assume that the latch time for the interstage buffers in the pipeline is negligible.

| Instruction | $t_{EX}$ in nanoseconds | $M$ |
|---|:-:|:-:|
| LOAD | 1.8 | 15 |
| IMUL | 1.5 | 10 |
| IDIV | 2.5 | 5 |
| FADD | 1.7 | 10 |
| FSUB | 1.7 | 5 |
| FMUL | 2.8 | 15 |
| FDIV | 3.2 | 5 |
| All other instructions | Less than 1.0 | 35 |

When program P is executed, the number of clock cycles for which the pipeline is stalled due to structural hazards in the EX stage is ______. (answer in integer)

### 9. GATE CSE 2026 Set 2 · Q18

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

Consider the following two statements about interrupt handling mechanisms in a CPU.

- S1: In non-vectored interrupt mechanism, it usually takes more time to start the Interrupt Service Routine (ISR) when compared to that in a vectored interrupt mechanism.
- S2: In daisy-chain interrupt mechanism, the CPU polls all the input devices individually to determine the source of the interrupt.

Which one of the following options is correct with respect to S1 and S2?

- **(A)** Both S1 and S2 are true
- **(B)** Both S1 and S2 are false
- **(C)** S1 is true and S2 is false
- **(D)** S1 is false and S2 is true

### 10. GATE CSE 2026 Set 2 · Q28

**Topic:** ALU Design (03.02)  
*MSQ, 1 mark*

In a system, numbers are represented using 4-bit two's complement form. Consider four numbers $N1$ = 1011, $N2$ = 1101, $N3$ = 1010 and $N4$ = 1001 in the system. Which of the following operations will result in arithmetic overflow?

- **(A)** $N1 + N2$
- **(B)** $N2 + N3$
- **(C)** $N3 - N4$
- **(D)** $N1 + N4$

### 11. GATE CSE 2026 Set 2 · Q44

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

Consider a processor that has 16 general purpose registers and it uses 2-byte instruction format for all its instructions. Variable-sized opcodes are permitted. There are three different types of instructions; M-type, R-type, and C-type. Each M-type instruction has 2 register operands and a 6-bit immediate operand. Each R-type instruction has 3 register operands. Each C-type instruction has a register operand and a 6-bit offset value. If there are 2 unique M-type opcodes and 7 unique R-type opcodes, which one of the following options gives the maximum number of unique opcodes possible for C-type instructions?

- **(A)** 8
- **(B)** 4
- **(C)** 64
- **(D)** 16

### 12. GATE CSE 2026 Set 2 · Q52

**Topic:** Cache Memory Mapping (03.05)  
*MSQ, 2 marks*

Consider a system with a processor and a 4 KB direct mapped cache with block size of 16 bytes. The system has a 16 MB physical memory. Four words P, Q, R, and S are accessed by the processor in the same order 10 times. That is, there are a total of 40 memory references in the sequence P, Q, R, S, P, Q, R, S, …

Assume that the cache memory is initially empty. The physical addresses of the words are given below (1 word = 1 byte).

P: 0x845B32, Q: 0x845B26, R: 0x845B36, S: 0x846B32

Which of the following statements is/are true?

*Note:* 1K = $2^{10}$ and 1M = $2^{20}$

- **(A)** Every access to P results in a cache miss
- **(B)** Every access to R results in a cache hit
- **(C)** Every access to Q results in a cache miss
- **(D)** Except the first access to S, all subsequent accesses to S result in cache hits

### 13. GATE CSE 2026 Set 2 · Q56

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 2 marks*

Consider a system with 1 MB physical memory and a word length of 1 byte. The system uses a direct mapped cache, with block numbers starting from 0. The word with physical address 0xA2C28 is mapped to the cache block number $176_{10}$. The maximum possible size of the cache (in KB) for this configuration is ______. (answer in integer)

*Note:* 1K = $2^{10}$ and 1M = $2^{20}$

### 14. GATE CSE 2026 Set 2 · Q57

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

A non-pipelined instruction execution unit that operates at 1.6 GHz clock takes an average of 5 clock cycles to complete the execution of an instruction. To improve the performance, the system was pipelined with a goal of achieving an average throughput of one instruction per clock cycle. However, it could operate only at 1.2 GHz due to pipeline overheads. While executing a program in the pipelined design, 30% of instructions encountered a stall of 2 cycles due to pipeline hazards. The speed-up obtained by the pipelined design over the non-pipelined one for this program is ______. (rounded off to two decimal places)

*Note:* 1G = $10^9$

</details>

---

<details>
<summary><b>2025</b> · 12 questions</summary>

### 1. GATE CSE 2025 Set 1 · Q11

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

Suppose a program is running on a non-pipelined single processor computer system. The computer is connected to an external device that can interrupt the processor asynchronously. The processor needs to execute the interrupt service routine (ISR) to serve this interrupt. The following steps (not necessarily in order) are taken by the processor when the interrupt arrives:

- (i) The processor saves the content of the program counter.
- (ii) The program counter is loaded with the start address of the ISR.
- (iii) The processor finishes the present instruction.

Which ONE of the following is the CORRECT sequence of steps?

- **(A)** (iii), (i), (ii)
- **(B)** (i), (iii), (ii)
- **(C)** (i), (ii), (iii)
- **(D)** (iii), (ii), (i)

### 2. GATE CSE 2025 Set 1 · Q27

**Topic:** Control Unit Design (03.03)  
*MSQ, 1 mark*

A partial data path of a processor is given in the figure, where RA, RB, and RZ are 32-bit registers. Which option(s) is/are CORRECT related to arithmetic operations using the data path as shown?

<svg viewBox="0 0 350 250" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="92" y="10" width="72" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="128.0" y="29.0" font-size="10">RA (32 bit)</text>
<rect x="186" y="10" width="72" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="222.0" y="29.0" font-size="10">RB (32 bit)</text>
<path d="M74 92 L158 92 L142 118 L90 118 Z" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="116" y="109" text-anchor="middle" font-size="11">Mux_A</text>
<path d="M192 92 L276 92 L260 118 L208 118 Z" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="234" y="109" text-anchor="middle" font-size="11">Mux_B</text>
<polyline points="126,40 126,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="126.0,91.0 122.0,84.0 130.0,84.0" fill="#1a5fb4"/>
<polyline points="224,40 224,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="224.0,91.0 220.0,84.0 228.0,84.0" fill="#1a5fb4"/>
<text x="4" y="56" text-anchor="start" font-size="10">immediate</text>
<text x="4" y="68" text-anchor="start" font-size="10">32 bit</text>
<polyline points="60,62 94,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="94,62 94,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="94.0,91.0 90.0,84.0 98.0,84.0" fill="#1a5fb4"/>
<text x="346" y="56" text-anchor="end" font-size="10">immediate</text>
<text x="346" y="68" text-anchor="end" font-size="10">32 bit</text>
<polyline points="290,62 256,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="256,62 256,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="256.0,91.0 252.0,84.0 260.0,84.0" fill="#1a5fb4"/>
<text x="2" y="109" text-anchor="start" font-size="9">select RA/imm</text>
<polyline points="64,105 81,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="81.0,105.0 74.0,101.0 74.0,109.0" fill="#1a5fb4"/>
<text x="348" y="109" text-anchor="end" font-size="9">select RB/imm</text>
<polyline points="286,105 269,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="269.0,105.0 276.0,109.0 276.0,101.0" fill="#1a5fb4"/>
<polyline points="116,118 116,151" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="116.0,151.0 112.0,144.0 120.0,144.0" fill="#1a5fb4"/>
<polyline points="234,118 234,151" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="234.0,151.0 230.0,144.0 238.0,144.0" fill="#1a5fb4"/>
<path d="M86 152 L160 152 L175 166 L190 152 L264 152 L236 196 L114 196 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="175" y="186" text-anchor="middle" font-size="12">ALU</text>
<text x="4" y="178" text-anchor="start" font-size="10">ALU control</text>
<polyline points="62,174 99,174" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="99.0,174.0 92.0,170.0 92.0,178.0" fill="#1a5fb4"/>
<polyline points="175,196 175,215" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,215.0 171.0,208.0 179.0,208.0" fill="#1a5fb4"/>
<rect x="139" y="216" width="72" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="175.0" y="234.0" font-size="10">RZ (32 bit)</text>
</g>
</svg>

- **(A)** The data path can implement arithmetic operations involving two registers.
- **(B)** The data path can implement arithmetic operations involving one register and one immediate value.
- **(C)** The data path can implement arithmetic operations involving two immediate values.
- **(D)** The data path can only implement arithmetic operations involving one register and one immediate value.

### 3. GATE CSE 2025 Set 1 · Q36

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

Consider a memory system with 1M bytes of main memory and 16K bytes of cache memory. Assume that the processor generates 20-bit memory address, and the cache block size is 16 bytes. If the cache uses direct mapping, how many bits will be required to store all the *tag* values? [Assume memory is byte addressable, 1K = $2^{10}$, 1M = $2^{20}$.]

- **(A)** $6 \times 2^{10}$
- **(B)** $8 \times 2^{10}$
- **(C)** $2^{12}$
- **(D)** $2^{14}$

### 4. GATE CSE 2025 Set 1 · Q37

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

A processor has 64 general-purpose registers and 50 distinct instruction types. An instruction is encoded in 32-bits. What is the maximum number of bits that can be used to store the immediate operand for the given instruction?

```text
ADD R1, #25     // R1 = R1 + 25
```

- **(A)** 16
- **(B)** 20
- **(C)** 22
- **(D)** 24

### 5. GATE CSE 2025 Set 1 · Q51

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

A disk of size 512M bytes is divided into blocks of 64K bytes. A file is stored in the disk using linked allocation. In linked allocation, each data block reserves 4 bytes to store the pointer to the next data block. The link part of the last data block contains a NULL pointer (also of 4 bytes). Suppose a file of 1M bytes needs to be stored in the disk. Assume, 1K = $2^{10}$ and 1M = $2^{20}$. The amount of space in bytes that will be wasted due to internal fragmentation is ______. (Answer in integer)

### 6. GATE CSE 2025 Set 1 · Q53

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

A computer has a memory hierarchy consisting of two-level cache (L1 and L2) and a main memory. If the processor needs to access data from memory, it first looks into L1 cache. If the data is not found in L1 cache, it goes to L2 cache. If it fails to get the data from L2 cache, it goes to main memory, where the data is definitely available. *Hit rates* and *access times* of various memory units are shown in the figure. The *average memory access time* in nanoseconds (ns) is ______. (rounded off to two decimal places)

<svg viewBox="0 0 330 258" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="120" y="8" width="90" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="165.0" y="25.0" font-size="11">Processor</text>
<polyline points="165,34 165,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,51.0 161.0,44.0 169.0,44.0" fill="#1a5fb4"/>
<rect x="70" y="52" width="190" height="44" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="165" y="69" text-anchor="middle" font-size="11">L1 cache: hit rate = 95%</text>
<text x="165" y="86" text-anchor="middle" font-size="11">Access time = 10 ns</text>
<polyline points="165,96 165,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,113.0 161.0,106.0 169.0,106.0" fill="#1a5fb4"/>
<rect x="30" y="114" width="270" height="60" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="165" y="131" text-anchor="middle" font-size="11">L2 cache: hit rate = 85%</text>
<text x="165" y="148" text-anchor="middle" font-size="11">Access time (including L1 cache</text>
<text x="165" y="164" text-anchor="middle" font-size="11">miss penalty) = 20 ns</text>
<polyline points="165,174 165,191" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="165.0,191.0 161.0,184.0 169.0,184.0" fill="#1a5fb4"/>
<rect x="30" y="192" width="270" height="60" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="165" y="209" text-anchor="middle" font-size="11">Main memory</text>
<text x="165" y="226" text-anchor="middle" font-size="11">Access time (including L1 and L2</text>
<text x="165" y="242" text-anchor="middle" font-size="11">cache miss penalty) = 200 ns</text>
</g>
</svg>

### 7. GATE CSE 2025 Set 2 · Q28

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MSQ, 1 mark*

Which of the following is/are part of an Instruction Set Architecture of a processor?

- **(A)** The size of the cache memory
- **(B)** The clock frequency of the processor
- **(C)** The number of cache memory levels
- **(D)** The total number of registers

### 8. GATE CSE 2025 Set 2 · Q32

**Topic:** ALU Design (03.02)  
*NAT, 1 mark*

The following two signed 2's complement numbers (multiplicand M and multiplier Q) are being multiplied using Booth's algorithm:

M: 1100 1101 1110 1101 and Q: 1010 0100 1010 1010

The total number of addition and subtraction operations to be performed is ______. (Answer in integer)

### 9. GATE CSE 2025 Set 2 · Q39

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

For a direct-mapped cache, 4 bits are used for the tag field and 12 bits are used to index into a cache block. The size of each cache block is one byte. Assume that there is no other information stored for each cache block.

Which ONE of the following is the CORRECT option for the sizes of the main memory and the cache memory in this system (byte addressable), respectively?

- **(A)** 64 KB and 4 KB
- **(B)** 128 KB and 16 KB
- **(C)** 64 KB and 8 KB
- **(D)** 128 KB and 6 KB

### 10. GATE CSE 2025 Set 2 · Q55

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

Given a computing system with two levels of cache (L1 and L2) and a main memory. The first level (L1) cache access time is 1 nanosecond (ns) and the "hit rate" for L1 cache is 90% while the processor is accessing the data from L1 cache. Whereas, for the second level (L2) cache, the "hit rate" is 80% and the "miss penalty" for transferring data from L2 cache to L1 cache is 10 ns. The "miss penalty" for the data to be transferred from main memory to L2 cache is 100 ns.

Then the average memory access time in this system in nanoseconds is ______. (rounded off to one decimal place)

### 11. GATE CSE 2025 Set 2 · Q56

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

A 5-stage instruction pipeline has stage delays of 180, 250, 150, 170, and 250, respectively, in nanoseconds. The delay of an inter-stage latch is 10 nanoseconds. Assume that there are no pipeline stalls due to branches and other hazards. The time taken to process 1000 instructions in microseconds is ______. (rounded off to two decimal places)

### 12. GATE CSE 2025 Set 2 · Q61

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

An application executes $6.4 \times 10^8$ number of instructions in 6.3 seconds. There are four types of instructions, the details of which are given in the table. The duration of a clock cycle in nanoseconds is ______. (rounded off to one decimal place)

| Instruction type | Clock cycles required per instruction (CPI) | Number of instructions executed |
|---|:-:|:-:|
| Branch | 2 | $2.25 \times 10^8$ |
| Load | 5 | $1.20 \times 10^8$ |
| Store | 4 | $1.65 \times 10^8$ |
| Arithmetic | 3 | $1.30 \times 10^8$ |

</details>

---

<details>
<summary><b>2024</b> · 13 questions</summary>

### 1. GATE CSE 2024 Set 1 · Q13

**Topic:** ALU Design (03.02)  
*MCQ, 1 mark*

Consider a system that uses 5 bits for representing signed integers in 2's complement format. In this system, two integers $A$ and $B$ are represented as $A$ = 01010 and $B$ = 11010. Which one of the following operations will result in either an arithmetic overflow or an arithmetic underflow?

- **(A)** $A + B$
- **(B)** $A - B$
- **(C)** $B - A$
- **(D)** $2 * B$

### 2. GATE CSE 2024 Set 1 · Q15

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

Which one of the following statements is FALSE?

- **(A)** In the cycle stealing mode of DMA, one word of data is transferred between an I/O device and main memory in a stolen cycle
- **(B)** For bulk data transfer, the burst mode of DMA has a higher throughput than the cycle stealing mode
- **(C)** Programmed I/O mechanism has a better CPU utilization than the interrupt driven I/O mechanism
- **(D)** The CPU can start executing an interrupt service routine faster with vectored interrupts than with non-vectored interrupts

### 3. GATE CSE 2024 Set 1 · Q30

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MSQ, 1 mark*

Consider a 5-stage pipelined processor with Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Register Writeback (WB) stages. Which of the following statements about *forwarding* is/are CORRECT?

- **(A)** In a pipelined execution, forwarding means the result from a source stage of an earlier instruction is passed on to the destination stage of a later instruction
- **(B)** In forwarding, data from the output of the MEM stage can be passed on to the input of the EX stage of the next instruction
- **(C)** Forwarding cannot prevent all pipeline stalls
- **(D)** Forwarding does not require any extra hardware to retrieve the data from the pipeline stages

### 4. GATE CSE 2024 Set 1 · Q53

**Topic:** Cache Memory Mapping (03.05)  
*MSQ, 2 marks*

Consider two set-associative cache memory architectures: **WBC**, which uses the write back policy, and **WTC**, which uses the write through policy. Both of them use the LRU (*Least Recently Used*) block replacement policy. The cache memory is connected to the main memory. Which of the following statements is/are TRUE?

- **(A)** A read miss in **WBC** never evicts a dirty block
- **(B)** A read miss in **WTC** never triggers a write back operation of a cache block to main memory
- **(C)** A write hit in **WBC** can modify the value of the dirty bit of a cache block
- **(D)** A write miss in **WTC** always writes the victim cache block to main memory before loading the missed block to the cache

### 5. GATE CSE 2024 Set 1 · Q54

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider a 512 GB hard disk with 32 storage surfaces. There are 4096 sectors per track and each sector holds 1024 bytes of data. The number of cylinders in the hard disk is ______.

### 6. GATE CSE 2024 Set 1 · Q55

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

The baseline execution time of a program on a 2 GHz single core machine is 100 nanoseconds (ns). The code corresponding to 90% of the execution time can be fully parallelized. The overhead for using an additional core is 10 ns when running on a multicore system. Assume that all cores in the multicore system run their share of the parallelized code for an equal amount of time.

The number of cores that minimize the execution time of the program is ______.

### 7. GATE CSE 2024 Set 1 · Q56

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

A given program has 25% load/store instructions. Suppose the ideal CPI (cycles per instruction) without any memory stalls is 2. The program exhibits 2% miss rate on instruction cache and 8% miss rate on data cache. The miss penalty is 100 cycles. The speedup (rounded off to two decimal places) achieved with a perfect cache (i.e., with NO data or instruction cache misses) is ______.

### 8. GATE CSE 2024 Set 2 · Q11

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

Consider a computer with a 4 MHz processor. Its DMA controller can transfer 8 bytes in 1 cycle from a device to main memory through cycle stealing at regular intervals. Which one of the following is the data transfer rate (in bits per second) of the DMA controller if 1% of the processor cycles are used for DMA?

- **(A)** 2,56,000
- **(B)** 3,200
- **(C)** 25,60,000
- **(D)** 32,000

### 9. GATE CSE 2024 Set 2 · Q31

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MSQ, 1 mark*

An instruction format has the following structure:

Instruction Number: *Opcode destination reg, source reg-1, source reg-2*

Consider the following sequence of instructions to be executed in a pipelined processor:

```text
I1: DIV R3, R1, R2
I2: SUB R5, R3, R4
I3: ADD R3, R5, R6
I4: MUL R7, R3, R8
```

Which of the following statements is/are TRUE?

- **(A)** There is a RAW dependency on R3 between I1 and I2
- **(B)** There is a WAR dependency on R3 between I1 and I3
- **(C)** There is a RAW dependency on R3 between I2 and I3
- **(D)** There is a WAW dependency on R3 between I3 and I4

### 10. GATE CSE 2024 Set 2 · Q53

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider a disk with the following specifications: rotation speed of 6000 RPM, average seek time of 5 milliseconds, 500 sectors/track, 512-byte sectors. A file has content stored in 3000 sectors located *randomly* on the disk. Assuming average rotational latency, the total time (in seconds, rounded off to 2 decimal places) to read the entire file from the disk is ______.

### 11. GATE CSE 2024 Set 2 · Q57

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

A processor with 16 general purpose registers uses a 32-bit instruction format. The instruction format consists of an opcode field, an addressing mode field, two register operand fields, and a 16-bit scalar field. If 8 addressing modes are to be supported, the maximum number of unique opcodes possible for every addressing mode is ______.

### 12. GATE CSE 2024 Set 2 · Q58

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

A non-pipelined instruction execution unit operating at 2 GHz takes an average of 6 cycles to execute an instruction of a program P. The unit is then redesigned to operate on a 5-stage pipeline at 2 GHz. Assume that the ideal throughput of the pipelined unit is 1 instruction per cycle. In the execution of program P, 20% instructions incur an average of 2 cycles stall due to data hazards and 20% instructions incur an average of 3 cycles stall due to control hazards. The speedup (rounded off to one decimal place) obtained by the pipelined design over the non-pipelined design is ______.

### 13. GATE CSE 2024 Set 2 · Q61

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

A processor uses a 32-bit instruction format and supports byte-addressable memory access. The ISA of the processor has 150 distinct instructions. The instructions are equally divided into two types, namely R-type and I-type, whose formats are shown below.

R-type Instruction Format:

| OPCODE | UNUSED | DST Register | SRC Register1 | SRC Register2 |
|---|---|---|---|---|

I-type Instruction Format:

| OPCODE | DST Register | SRC Register | # Immediate value/address |
|---|---|---|---|

In the OPCODE, 1 bit is used to distinguish between I-type and R-type instructions and the remaining bits indicate the operation. The processor has 50 architectural registers, and all register fields in the instructions are of equal size.

Let $X$ be the number of bits used to encode the UNUSED field, $Y$ be the number of bits used to encode the OPCODE field, and $Z$ be the number of bits used to encode the immediate value/address field. The value of $X + 2Y + Z$ is ______.

</details>

---

<details>
<summary><b>2023</b> · 5 questions</summary>

### 1. GATE CSE 2023 · Q33

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 1 mark*

Consider a 3-stage pipelined processor having a delay of 10 ns (nanoseconds), 20 ns, and 14 ns, for the first, second, and the third stages, respectively. Assume that there is no other delay and the processor does not suffer from any pipeline hazards. Also assume that one instruction is fetched every cycle.

The total execution time for executing 100 instructions on this processor is ______ ns.

### 2. GATE CSE 2023 · Q34

**Topic:** IO Interface (03.06)  
*NAT, 1 mark*

A keyboard connected to a computer is used at a rate of 1 keystroke per second. The computer system polls the keyboard every 10 ms (milli seconds) to check for a keystroke and consumes 100 μs (micro seconds) for each poll. If it is determined after polling that a key has been pressed, the system consumes an additional 200 μs to process the keystroke. Let $T_1$ denote the fraction of a second spent in polling and processing a keystroke.

In an alternative implementation, the system uses interrupts instead of polling. An interrupt is raised for every keystroke. It takes a total of 1 ms for servicing an interrupt and processing a keystroke. Let $T_2$ denote the fraction of a second spent in servicing the interrupt and processing a keystroke.

The ratio $\dfrac{T_1}{T_2}$ is ______. (Rounded off to one decimal place)

### 3. GATE CSE 2023 · Q41

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

Consider the given C-code and its corresponding assembly code, with a few operands U1–U4 being unknown. Some useful information as well as the semantics of each unique assembly instruction is annotated as inline comments in the code. The memory is byte-addressable.

```c
// C-code
int a[10], b[10], i;
// int is 32-bit
for (i = 0; i < 10; i++)
    a[i] = b[i] * 8;
```

```text
; assembly-code (; indicates comments)
; r1-r5 are 32-bit integer registers
; initialize r1=0, r2=10
; initialize r3, r4 with
;   base address of a, b

L01: jeq r1, r2, end ;if(r1==r2) goto end
L02: lw  r5, 0(r4)   ;r5 <- Memory[r4+0]
L03: shl r5, r5, U1  ;r5 <- r5 << U1
L04: sw  r5, 0(r3)   ;Memory[r3+0] <- r5
L05: add r3, r3, U2  ;r3 <- r3+U2
L06: add r4, r4, U3
L07: add r1, r1, 1
L08: jmp U4          ;goto U4
L09: end
```

Which one of the following options is a CORRECT replacement for operands in the position (U1, U2, U3, U4) in the above assembly code?

- **(A)** (8, 4, 1, L02)
- **(B)** (3, 4, 4, L01)
- **(C)** (8, 1, 1, L02)
- **(D)** (3, 1, 1, L01)

### 4. GATE CSE 2023 · Q42

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 2 marks*

A 4 kilobyte (KB) byte-addressable memory is realized using four 1 KB memory blocks. Two input address lines (IA4 and IA3) are connected to the chip select (CS) port of these memory blocks through a decoder as shown in the figure. The remaining ten input address lines from IA11–IA0 are connected to the address port of these blocks. The chip select (CS) is active high.

<svg viewBox="0 0 342 212" width="342" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="8,24 338,24" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="8" y="14" text-anchor="start" font-size="10">IA11 ... IA5, IA2, IA1, IA0 (10 bits)</text>
<polyline points="104,24 104,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="104.0,43.0 100.0,36.0 108.0,36.0" fill="#1a5fb4"/>
<rect x="78" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="104" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="104" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="94" y="104" text-anchor="middle" font-size="10" font-weight="bold">X1</text>
<text x="116" y="104" text-anchor="middle" font-size="10">CS</text>
<polyline points="170,24 170,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,43.0 166.0,36.0 174.0,36.0" fill="#1a5fb4"/>
<rect x="144" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="170" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="160" y="104" text-anchor="middle" font-size="10" font-weight="bold">X2</text>
<text x="182" y="104" text-anchor="middle" font-size="10">CS</text>
<polyline points="236,24 236,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="236.0,43.0 232.0,36.0 240.0,36.0" fill="#1a5fb4"/>
<rect x="210" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="236" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="236" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="226" y="104" text-anchor="middle" font-size="10" font-weight="bold">X3</text>
<text x="248" y="104" text-anchor="middle" font-size="10">CS</text>
<polyline points="302,24 302,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="302.0,43.0 298.0,36.0 306.0,36.0" fill="#1a5fb4"/>
<rect x="276" y="44" width="52" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="302" y="60" text-anchor="middle" font-size="10">Addr</text>
<text x="302" y="80" text-anchor="middle" font-size="11">1 KB</text>
<text x="292" y="104" text-anchor="middle" font-size="10" font-weight="bold">X4</text>
<text x="314" y="104" text-anchor="middle" font-size="10">CS</text>
<rect x="40" y="132" width="52" height="74" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="66" y="146" text-anchor="middle" font-size="10">Decoder</text>
<text x="4" y="166" text-anchor="start" font-size="10">IA4</text>
<polyline points="24,162 39,162" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="39.0,162.0 32.0,158.0 32.0,166.0" fill="#1a5fb4"/>
<text x="4" y="188" text-anchor="start" font-size="10">IA3</text>
<polyline points="24,184 39,184" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="39.0,184.0 32.0,180.0 32.0,188.0" fill="#1a5fb4"/>
<text x="50" y="166" text-anchor="middle" font-size="9">A1</text>
<text x="50" y="188" text-anchor="middle" font-size="9">A0</text>
<text x="82" y="161" text-anchor="middle" font-size="9">Q0</text>
<polyline points="92,158 116,158" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="116,158 116,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="116.0,111.0 120.0,118.0 112.0,118.0" fill="#1a5fb4"/>
<text x="82" y="174" text-anchor="middle" font-size="9">Q1</text>
<polyline points="92,171 182,171" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="182,171 182,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="182.0,111.0 186.0,118.0 178.0,118.0" fill="#1a5fb4"/>
<text x="82" y="187" text-anchor="middle" font-size="9">Q2</text>
<polyline points="92,184 248,184" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="248,184 248,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="248.0,111.0 252.0,118.0 244.0,118.0" fill="#1a5fb4"/>
<text x="82" y="200" text-anchor="middle" font-size="9">Q3</text>
<polyline points="92,197 314,197" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="314,197 314,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="314.0,111.0 318.0,118.0 310.0,118.0" fill="#1a5fb4"/>
</g>
</svg>

The input memory addresses (IA11–IA0), in decimal, for the starting locations (Addr=0) of each block (indicated as X1, X2, X3, X4 in the figure) are among the options given below. Which one of the following options is CORRECT?

- **(A)** (0, 1, 2, 3)
- **(B)** (0, 1024, 2048, 3072)
- **(C)** (0, 8, 16, 24)
- **(D)** (0, 0, 0, 0)

### 5. GATE CSE 2023 · Q64

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 2 marks*

An 8-way set associative cache of size 64 KB (1 KB = 1024 bytes) is used in a system with 32-bit address. The address is sub-divided into TAG, INDEX, and BLOCK OFFSET. The number of bits in the TAG is ______.

</details>

---

<details>
<summary><b>2022</b> · 7 questions</summary>

### 1. GATE CSE 2022 · Q17

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?

- **(A)** DMA based I/O transfer
- **(B)** Interrupt driven I/O transfer
- **(C)** Polling based I/O transfer
- **(D)** Programmed I/O transfer

### 2. GATE CSE 2022 · Q18

**Topic:** ALU Design (03.02)  
*MCQ, 1 mark*

Let R1 and R2 be two 4-bit registers that store numbers in 2's complement form. For the operation R1+R2, which one of the following values of R1 and R2 gives an arithmetic overflow?

- **(A)** R1 = 1011 and R2 = 1110
- **(B)** R1 = 1100 and R2 = 1010
- **(C)** R1 = 0011 and R2 = 0100
- **(D)** R1 = 1001 and R2 = 1111

### 3. GATE CSE 2022 · Q24

**Topic:** Cache Memory Mapping (03.05)  
*MSQ, 1 mark*

Let WB and WT be two set associative cache organizations that use LRU algorithm for cache block replacement. WB is a write back cache and WT is a write through cache. Which of the following statements is/are FALSE?

- **(A)** Each cache block in WB and WT has a dirty bit.
- **(B)** Every write hit in WB leads to a data transfer from cache to main memory.
- **(C)** Eviction of a block from WT will not lead to data transfer from cache to main memory.
- **(D)** A read miss in WB will never lead to eviction of a dirty block from WB.

### 4. GATE CSE 2022 · Q33

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

A cache memory that has a hit rate of 0.8 has an access latency 10 ns and miss penalty 100 ns. An optimization is done on the cache to reduce the miss rate. However, the optimization results in an increase of cache access latency to 15 ns, whereas the miss penalty is not affected. The minimum hit rate (rounded off to two decimal places) needed after the optimization such that it should not increase the average memory access time is ______.

### 5. GATE CSE 2022 · Q40

**Topic:** Control Unit Design (03.03)  
*MCQ, 2 marks*

Consider a digital display system (DDS) shown in the figure that displays the contents of register X. A 16-bit code word is used to load a word in X, either from S or from R. S is a 1024-word memory segment and R is a 32-word register file. Based on the value of mode bit M, T selects an input word to load in X. P and Q interface with the corresponding bits in the code word to choose the addressed word. Which one of the following represents the functionality of P, Q, and T?

<svg viewBox="0 0 300 240" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="20" y="18" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="35.0" font-size="11">M</text>
<rect x="54" y="18" width="110" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="109.0" y="35.0" font-size="11">S-address</text>
<rect x="164" y="18" width="110" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="219.0" y="35.0" font-size="11">R-address</text>
<text x="147" y="12" text-anchor="middle" font-size="11">Code word</text>
<polyline points="109,44 109,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,61.0 105.0,54.0 113.0,54.0" fill="#1a5fb4"/>
<rect x="88" y="62" width="42" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="109.0" y="79.0" font-size="12">P</text>
<polyline points="219,44 219,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="219.0,61.0 215.0,54.0 223.0,54.0" fill="#1a5fb4"/>
<rect x="198" y="62" width="42" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="219.0" y="79.0" font-size="12">Q</text>
<polyline points="130,75 140,75" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="140,75 140,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,99.0 136.0,92.0 144.0,92.0" fill="#1a5fb4"/>
<rect x="118" y="100" width="44" height="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="123.0" font-size="12">S</text>
<polyline points="198,75 188,75" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="188,75 188,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="188.0,99.0 184.0,92.0 192.0,92.0" fill="#1a5fb4"/>
<rect x="166" y="100" width="44" height="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="188.0" y="123.0" font-size="12">R</text>
<polyline points="140,138 140,159" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,159.0 136.0,152.0 144.0,152.0" fill="#1a5fb4"/>
<polyline points="188,138 188,159" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="188.0,159.0 184.0,152.0 192.0,152.0" fill="#1a5fb4"/>
<rect x="118" y="160" width="92" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="164.0" y="177.0" font-size="12">T</text>
<polyline points="37,44 37,173" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="37,173 117,173" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="117.0,173.0 110.0,169.0 110.0,177.0" fill="#1a5fb4"/>
<polyline points="164,186 164,205" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="164.0,205.0 160.0,198.0 168.0,198.0" fill="#1a5fb4"/>
<rect x="124" y="206" width="60" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="154.0" y="223.0" font-size="12">X</text>
<rect x="184" y="206" width="60" height="26" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/><text x="214.0" y="223.0" font-size="11">DDS</text>
</g>
</svg>

- **(A)** P is 10:1 multiplexer; Q is 5:1 multiplexer; T is 2:1 multiplexer
- **(B)** P is 10:2<sup>10</sup> decoder; Q is 5:2<sup>5</sup> decoder; T is 2:1 encoder
- **(C)** P is 10:2<sup>10</sup> decoder; Q is 5:2<sup>5</sup> decoder; T is 2:1 multiplexer
- **(D)** P is 1:10 de-multiplexer; Q is 1:5 de-multiplexer; T is 2:1 multiplexer

### 6. GATE CSE 2022 · Q54

**Topic:** Cache Memory Mapping (03.05)  
*MSQ, 2 marks*

Consider a system with 2 KB direct mapped data cache with a block size of 64 bytes. The system has a physical address space of 64 KB and a word length of 16 bits. During the execution of a program, four data words P, Q, R, and S are accessed in that order 10 times (i.e., PQRSPQRS…). Hence, there are 40 accesses to data cache altogether. Assume that the data cache is initially empty and no other data words are accessed by the program. The addresses of the first bytes of P, Q, R, and S are 0xA248, 0xC28A, 0xCA8A, and 0xA262, respectively. For the execution of the above program, which of the following statements is/are TRUE with respect to the data cache?

- **(A)** Every access to S is a hit.
- **(B)** Once P is brought to the cache it is never evicted.
- **(C)** At the end of the execution only R and S reside in the cache.
- **(D)** Every access to R evicts Q from the cache.

### 7. GATE CSE 2022 · Q61

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

A processor $X_1$ operating at 2 GHz has a standard 5-stage RISC instruction pipeline having a base CPI (cycles per instruction) of one without any pipeline hazards. For a given program P that has 30% branch instructions, control hazards incur 2 cycles stall for every branch. A new version of the processor $X_2$ operating at same clock frequency has an additional branch predictor unit (BPU) that completely eliminates stalls for correctly predicted branches. There is neither any savings nor any additional stalls for wrong predictions. There are no structural hazards and data hazards for $X_1$ and $X_2$. If the BPU has a prediction accuracy of 80%, the speed up (rounded off to two decimal places) obtained by $X_2$ over $X_1$ in executing P is ______.

</details>

---

<details>
<summary><b>2021</b> · 8 questions</summary>

### 1. GATE CSE 2021 Set 1 · Q22

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 1 mark*

Consider a computer system with a byte-addressable primary memory of size $2^{32}$ bytes. Assume the computer system has a direct-mapped cache of size 32 KB (1 KB = $2^{10}$ bytes), and each cache block is of size 64 bytes. The size of the tag field is ______ bits.

### 2. GATE CSE 2021 Set 1 · Q53

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

A five-stage pipeline has stage delays of 150, 120, 150, 160 and 140 nanoseconds. The registers that are used between the pipeline stages have a delay of 5 nanoseconds each.

The total time to execute 100 independent instructions on this pipeline, assuming there are no pipeline stalls, is ______ nanoseconds.

### 3. GATE CSE 2021 Set 1 · Q55

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

Consider the following instruction sequence where registers R1, R2 and R3 are general purpose and MEMORY[X] denotes the content at the memory location X.

| Instruction | Semantics | Size (bytes) |
|---|---|:-:|
| `MOV R1, (5000)` | R1 ← MEMORY[5000] | 4 |
| `MOV R2, (R3)` | R2 ← MEMORY[R3] | 4 |
| `ADD R2, R1` | R2 ← R1 + R2 | 2 |
| `MOV (R3), R2` | MEMORY[R3] ← R2 | 4 |
| `INC R3` | R3 ← R3 + 1 | 2 |
| `DEC R1` | R1 ← R1 − 1 | 2 |
| `BNZ 1004` | Branch if not zero to the given absolute address | 2 |
| `HALT` | Stop | 1 |

Assume that the content of the memory location 5000 is 10, and the content of the register R3 is 3000. The content of each of the memory locations from 3000 to 3010 is 50. The instruction sequence starts from the memory location 1000. All the numbers are in decimal format. Assume that the memory is byte addressable.

After the execution of the program, the content of memory location 3010 is ______.

### 4. GATE CSE 2021 Set 2 · Q19

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 1 mark*

Consider a set-associative cache of size 2KB (1KB = $2^{10}$ bytes) with cache block size of 64 bytes. Assume that the cache is byte-addressable and a 32-bit address is used for accessing the cache. If the width of the tag field is 22 bits, the associativity of the cache is ______.

### 5. GATE CSE 2021 Set 2 · Q20

**Topic:** IO Interface (03.06)  
*NAT, 1 mark*

Consider a computer system with DMA support. The DMA module is transferring one 8-bit character in one CPU cycle from a device to memory through *cycle stealing* at regular intervals. Consider a 2 MHz processor. If 0.5% processor cycles are used for DMA, the data transfer rate of the device is ______ bits per second.

### 6. GATE CSE 2021 Set 2 · Q27

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

Assume a two-level inclusive cache hierarchy, L1 and L2, where L2 is the larger of the two. Consider the following statements.

- $S_1$: Read misses in a write through L1 cache do not result in writebacks of dirty lines to the L2.
- $S_2$: Write allocate policy *must* be used in conjunction with write through caches and no-write allocate policy is used with writeback caches.

Which of the following statements is correct?

- **(A)** $S_1$ is true and $S_2$ is false
- **(B)** $S_1$ is false and $S_2$ is true
- **(C)** $S_1$ is true and $S_2$ is true
- **(D)** $S_1$ is false and $S_2$ is false

### 7. GATE CSE 2021 Set 2 · Q44

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MSQ, 2 marks*

If the numerical value of a 2-byte unsigned integer on a little endian computer is 255 more than that on a big endian computer, which of the following choices represent(s) the unsigned integer on a little endian computer?

- **(A)** 0x6665
- **(B)** 0x0001
- **(C)** 0x4243
- **(D)** 0x0100

### 8. GATE CSE 2021 Set 2 · Q53

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider a pipelined processor with 5 stages, Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Write Back (WB). Each stage of the pipeline, except the EX stage, takes one cycle. Assume that the ID stage merely decodes the instruction and the register read is performed in the EX stage. The EX stage takes one cycle for ADD instruction and two cycles for MUL instruction. Ignore pipeline register latencies.

Consider the following sequence of 8 instructions:

`ADD, MUL, ADD, MUL, ADD, MUL, ADD, MUL`

Assume that every MUL instruction is data-dependent on the ADD instruction just before it and every ADD instruction (except the first ADD) is data-dependent on the MUL instruction just before it. The *Speedup* is defined as follows:

**Speedup** = (Execution time without operand forwarding) / (Execution time with operand forwarding)

The *Speedup* achieved in executing the given instruction sequence on the pipelined processor (rounded to 2 decimal places) is ______.

</details>

---

<details>
<summary><b>2020</b> · 8 questions</summary>

### 1. GATE CSE 2020 · Q3

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

Consider the following statements.

- I. Daisy chaining is used to assign priorities in attending interrupts.
- II. When a device raises a vectored interrupt, the CPU does polling to identify the source of interrupt.
- III. In polling, the CPU periodically checks the status bits to know if any device needs its attention.
- IV. During DMA, both the CPU and DMA controller can be bus masters at the same time.

Which of the above statements is/are TRUE?

- **(A)** I and II only
- **(B)** I and IV only
- **(C)** I and III only
- **(D)** III only

### 2. GATE CSE 2020 · Q4

**Topic:** Control Unit Design (03.03)  
*MCQ, 1 mark*

Consider the following data path diagram.

<svg viewBox="0 0 352 178" width="352" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<line x1="6" y1="26" x2="348" y2="26" stroke="#111" stroke-width="3"/>
<text x="176" y="16" text-anchor="middle" font-size="12" font-weight="bold">BUS</text>
<rect x="8" y="70" width="36" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="26.0" y="88.0" font-size="10">MAR</text>
<polyline points="25,28 25,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="25.0,69.0 21.0,62.0 29.0,62.0" fill="#1a5fb4"/>
<rect x="50" y="70" width="36" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="68.0" y="88.0" font-size="10">MDR</text>
<polyline points="67,48.5 67,28" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="67.0,28.0 71.0,35.0 63.0,35.0" fill="#1a5fb4"/><polyline points="67,48.5 67,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="67.0,69.0 63.0,62.0 71.0,62.0" fill="#1a5fb4"/>
<rect x="92" y="70" width="32" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="108.0" y="88.0" font-size="10">IR</text>
<polyline points="109,48.5 109,28" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,28.0 113.0,35.0 105.0,35.0" fill="#1a5fb4"/><polyline points="109,48.5 109,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,69.0 105.0,62.0 113.0,62.0" fill="#1a5fb4"/>
<rect x="130" y="70" width="32" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="146.0" y="88.0" font-size="10">PC</text>
<polyline points="147,48.5 147,28" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="147.0,28.0 151.0,35.0 143.0,35.0" fill="#1a5fb4"/><polyline points="147,48.5 147,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="147.0,69.0 143.0,62.0 151.0,62.0" fill="#1a5fb4"/>
<rect x="170" y="70" width="34" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="187.0" y="85.0" font-size="10">R0</text>
<rect x="170" y="92" width="34" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="187.0" y="107.0" font-size="10">R1</text>
<rect x="170" y="114" width="34" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="187.0" y="131.0" font-size="10">. . .</text>
<rect x="170" y="140" width="34" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="187.0" y="155.0" font-size="10">R7</text>
<polyline points="187,48.5 187,28" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="187.0,28.0 191.0,35.0 183.0,35.0" fill="#1a5fb4"/><polyline points="187,48.5 187,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="187.0,69.0 183.0,62.0 191.0,62.0" fill="#1a5fb4"/>
<polyline points="25,98 25,140" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="25.0,140.0 21.0,133.0 29.0,133.0" fill="#1a5fb4"/>
<polyline points="67,119.5 67,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="67.0,99.0 71.0,106.0 63.0,106.0" fill="#1a5fb4"/><polyline points="67,119.5 67,140" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="67.0,140.0 63.0,133.0 71.0,133.0" fill="#1a5fb4"/>
<text x="46" y="154" text-anchor="middle" font-size="10">to memory</text>
<rect x="212" y="84" width="44" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="234.0" y="101.0" font-size="10">TEMP2</text>
<polyline points="234,84 234,28" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="234.0,28.0 238.0,35.0 230.0,35.0" fill="#1a5fb4"/>
<rect x="302" y="44" width="44" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="324.0" y="60.0" font-size="10">TEMP1</text>
<polyline points="324,28 324,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="324.0,43.0 320.0,36.0 328.0,36.0" fill="#1a5fb4"/>
<polyline points="324,68 324,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="324.0,99.0 320.0,92.0 328.0,92.0" fill="#1a5fb4"/>
<polyline points="276,28 276,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="276.0,99.0 272.0,92.0 280.0,92.0" fill="#1a5fb4"/>
<path d="M262 100 L292 100 L300 112 L308 100 L340 100 L322 148 L280 148 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="301" y="134" text-anchor="middle" font-size="11">ALU</text>
<polyline points="301,148 301,170 234,170" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="234,170 234,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="234.0,111.0 238.0,118.0 230.0,118.0" fill="#1a5fb4"/>
</g>
</svg>

Consider an instruction: R0 ← R1 + R2. The following steps are used to execute it over the given data path. Assume that PC is incremented appropriately. The subscripts r and w indicate read and write operations, respectively.

1. $\text{R2}_r$, $\text{TEMP1}_r$, $\text{ALU}_{add}$, $\text{TEMP2}_w$
2. $\text{R1}_r,\ \text{TEMP1}_w$
3. $\text{PC}_r,\ \text{MAR}_w,\ \text{MEM}_r$
4. $\text{TEMP2}_r,\ \text{R0}_w$
5. $\text{MDR}_r,\ \text{IR}_w$

Which one of the following is the correct order of execution of the above steps?

- **(A)** 2, 1, 4, 5, 3
- **(B)** 1, 2, 4, 3, 5
- **(C)** 3, 5, 2, 1, 4
- **(D)** 3, 5, 1, 2, 4

### 3. GATE CSE 2020 · Q19

**Topic:** Control Unit Design (03.03)  
*NAT, 1 mark*

A multiplexer is placed between a group of 32 registers and an accumulator to regulate data movement such that at any given point in time the content of only one register will move to the accumulator. The minimum number of select lines needed for the multiplexer is ______.

### 4. GATE CSE 2020 · Q20

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

If there are $m$ input lines and $n$ output lines for a decoder that is used to uniquely address a byte addressable 1 KB RAM, then the minimum value of $m + n$ is ______.

### 5. GATE CSE 2020 · Q21

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

A direct mapped cache memory of 1 MB has a block size of 256 bytes. The cache has an access time of 3 ns and a hit rate of 94%. During a cache miss, it takes 20 ns to bring the first word of a block from the main memory, while each subsequent word takes 5 ns. The word size is 64 bits. The average memory access time in ns (round off to 1 decimal place) is ______.

### 6. GATE CSE 2020 · Q30

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

A computer system with a word length of 32 bits has a 16 MB byte-addressable main memory and a 64 KB, 4-way set associative cache memory with a block size of 256 bytes. Consider the following four physical addresses represented in hexadecimal notation.

A1 = 0x42C8A4, A2 = 0x546888, A3 = 0x6A289C, A4 = 0x5E4880

Which one of the following is TRUE?

- **(A)** A1 and A4 are mapped to different cache sets.
- **(B)** A2 and A3 are mapped to the same cache set.
- **(C)** A3 and A4 are mapped to the same cache set.
- **(D)** A1 and A3 are mapped to the same cache set.

### 7. GATE CSE 2020 · Q43

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider a non-pipelined processor operating at 2.5 GHz. It takes 5 clock cycles to complete an instruction. You are going to make a 5-stage pipeline out of this processor. Overheads associated with pipelining force you to operate the pipelined processor at 2 GHz. In a given program, assume that 30% are memory instructions, 60% are ALU instructions and the rest are branch instructions. 5% of the memory instructions cause stalls of 50 clock cycles each due to cache misses and 50% of the branch instructions cause stalls of 2 cycles each. Assume that there are no stalls associated with the execution of ALU instructions. For this program, the speedup achieved by the pipelined processor over the non-pipelined processor (round off to 2 decimal places) is ______.

### 8. GATE CSE 2020 · Q44

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

A processor has 64 registers and uses 16-bit instruction format. It has two types of instructions: I-type and R-type. Each I-type instruction contains an opcode, a register name, and a 4-bit immediate value. Each R-type instruction contains an opcode and two register names. If there are 8 distinct I-type opcodes, then the maximum number of distinct R-type opcodes is ______.

</details>

---

<details>
<summary><b>2019</b> · 4 questions</summary>

### 1. GATE CSE 2019 · Q1

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 1 mark*

A certain processor uses a fully associative cache of size 16 kB. The cache block size is 16 bytes. Assume that the main memory is byte addressable and uses a 32-bit address. How many bits are required for the Tag and the Index fields respectively in the addresses generated by the processor?

- **(A)** 24 bits and 0 bits
- **(B)** 28 bits and 4 bits
- **(C)** 24 bits and 4 bits
- **(D)** 28 bits and 0 bits

### 2. GATE CSE 2019 · Q2

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 1 mark*

The chip select logic for a certain DRAM chip in a memory system design is shown below. Assume that the memory system has 16 address lines denoted by $A_{15}$ to $A_0$. What is the range of addresses (in hexadecimal) of the memory system that can get enabled by the chip select (CS) signal?

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<path d="M130 14 L190 14 A52 52 0 0 1 190 118 L130 118 Z" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<polyline points="242,66 290,66" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="296" y="70" text-anchor="start" font-size="12" font-weight="bold">CS</text>
<text x="56" y="30" text-anchor="end" font-size="11">A15</text>
<polyline points="62,26 130,26" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="56" y="50" text-anchor="end" font-size="11">A14</text>
<polyline points="62,46 130,46" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="56" y="70" text-anchor="end" font-size="11">A13</text>
<polyline points="62,66 118,66" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="124" cy="66" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="56" y="90" text-anchor="end" font-size="11">A12</text>
<polyline points="62,86 118,86" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="124" cy="86" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="56" y="110" text-anchor="end" font-size="11">A11</text>
<polyline points="62,106 130,106" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

- **(A)** C800 to CFFF
- **(B)** CA00 to CAFF
- **(C)** C800 to C8FF
- **(D)** DA00 to DFFF

### 3. GATE CSE 2019 · Q8

**Topic:** ALU Design (03.02)  
*MCQ, 1 mark*

Consider $Z = X - Y$, where $X$, $Y$ and $Z$ are all in sign-magnitude form. $X$ and $Y$ are each represented in $n$ bits. To avoid overflow, the representation of $Z$ would require a minimum of:

- **(A)** $n$ bits
- **(B)** $n - 1$ bits
- **(C)** $n + 1$ bits
- **(D)** $n + 2$ bits

### 4. GATE CSE 2019 · Q45

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

A certain processor deploys a single-level cache. The cache block size is 8 words and the word size is 4 bytes. The memory system uses a 60-MHz clock. To service a cache miss, the memory controller first takes 1 cycle to accept the starting address of the block, it then takes 3 cycles to fetch all the eight words of the block, and finally transmits the words of the requested block at the rate of 1 word per cycle. The maximum bandwidth for the memory system when the program running on the processor issues a series of read operations is ______ $\times 10^6$ bytes/sec.

</details>

---

<details>
<summary><b>2018</b> · 7 questions</summary>

### 1. GATE CSE 2018 · Q5

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 1 mark*

Consider the following processor design characteristics.

- I. Register-to-register arithmetic operations only
- II. Fixed-length instruction format
- III. Hardwired control unit

Which of the characteristics above are used in the design of a RISC processor?

- **(A)** I and II only
- **(B)** II and III only
- **(C)** I and III only
- **(D)** I, II and III

### 2. GATE CSE 2018 · Q9

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

The following are some events that occur after a device controller issues an interrupt while process L is under execution.

- (P) The processor pushes the process status of L onto the control stack.
- (Q) The processor finishes the execution of the current instruction.
- (R) The processor executes the interrupt service routine.
- (S) The processor pops the process status of L from the control stack.
- (T) The processor loads the new PC value based on the interrupt.

Which one of the following is the correct order in which the events above occur?

- **(A)** QPTRS
- **(B)** PTRSQ
- **(C)** TRPQS
- **(D)** QTPRS

### 3. GATE CSE 2018 · Q23

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

A 32-bit wide main memory unit with a capacity of 1 GB is built using 256M × 4-bit DRAM chips. The number of rows of memory cells in the DRAM chip is $2^{14}$. The time taken to perform one refresh operation is 50 nanoseconds. The refresh period is 2 milliseconds. The percentage (rounded to the closest integer) of the time available for performing the memory read/write operations in the main memory unit is ______.

### 4. GATE CSE 2018 · Q34

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

The size of the physical address space of a processor is $2^P$ bytes. The word length is $2^W$ bytes. The capacity of cache memory is $2^N$ bytes. The size of each cache block is $2^M$ words. For a $K$-way set-associative cache memory, the length (in number of bits) of the tag field is

- **(A)** $P - N - \log_2 K$
- **(B)** $P - N + \log_2 K$
- **(C)** $P - N - M - W - \log_2 K$
- **(D)** $P - N - M - W + \log_2 K$

### 5. GATE CSE 2018 · Q50

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

The instruction pipeline of a RISC processor has the following stages: Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Perform Operation (PO) and Writeback (WB). The IF, ID, OF and WB stages take 1 clock cycle each for every instruction. Consider a sequence of 100 instructions. In the PO stage, 40 instructions take 3 clock cycles each, 35 instructions take 2 clock cycles each, and the remaining 25 instructions take 1 clock cycle each. Assume that there are no data hazards and no control hazards.

The number of clock cycles required for completion of execution of the sequence of instructions is ______.

### 6. GATE CSE 2018 · Q51

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

A processor has 16 integer registers (R0, R1, …, R15) and 64 floating point registers (F0, F1, …, F63). It uses a 2-byte instruction format. There are four categories of instructions: Type-1, Type-2, Type-3, and Type-4. Type-1 category consists of four instructions, each with 3 integer register operands (3Rs). Type-2 category consists of eight instructions, each with 2 floating point register operands (2Fs). Type-3 category consists of fourteen instructions, each with one integer register operand and one floating point register operand (1R+1F). Type-4 category consists of N instructions, each with a floating point register operand (1F).

The maximum value of N is ______.

### 7. GATE CSE 2018 · Q53

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider a storage disk with 4 platters (numbered as 0, 1, 2 and 3), 200 cylinders (numbered as 0, 1, …, 199), and 256 sectors per track (numbered as 0, 1, …, 255). The following 6 disk requests of the form [sector number, cylinder number, platter number] are received by the disk controller at the same time:

[120, 72, 2], [180, 134, 1], [60, 20, 0], [212, 86, 3], [56, 116, 2], [118, 16, 1]

Currently the head is positioned at sector number 100 of cylinder 80, and is moving towards higher cylinder numbers. The average power dissipation in moving the head over 100 cylinders is 20 milliwatts and for reversing the direction of the head movement once is 15 milliwatts. Power dissipation associated with rotational latency and switching of head between different platters is negligible.

The total power consumption in milliwatts to satisfy all of the above disk requests using the Shortest Seek Time First disk scheduling algorithm is ______.

</details>

---

<details>
<summary><b>2017</b> · 11 questions</summary>

### 1. GATE CSE 2017 Set 1 · Q9

**Topic:** ALU Design (03.02)  
*MCQ, 1 mark*

When two 8-bit numbers $A_7 \cdots A_0$ and $B_7 \cdots B_0$ in 2's complement representation (with $A_0$ and $B_0$ as the least significant bits) are added using a **ripple-carry adder**, the sum bits obtained are $S_7 \cdots S_0$ and the carry bits are $C_7 \cdots C_0$. An overflow is said to have occurred if

- **(A)** the carry bit $C_7$ is 1
- **(B)** all the carry bits $(C_7, \cdots, C_0)$ are 1
- **(C)** $(A_7 \cdot B_7 \cdot \overline{S_7} + \overline{A_7} \cdot \overline{B_7} \cdot S_7)$ is 1
- **(D)** $(A_0 \cdot B_0 \cdot \overline{S_0} + \overline{A_0} \cdot \overline{B_0} \cdot S_0)$ is 1

### 2. GATE CSE 2017 Set 1 · Q11

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 1 mark*

Consider the C struct defined below:

```c
struct data {
    int marks[100];
    char grade;
    int cnumber;
};
struct data student;
```

The base address of `student` is available in register R1. The field `student.grade` can be accessed efficiently using

- **(A)** Post-increment addressing mode, (R1)+
- **(B)** Pre-decrement addressing mode, −(R1)
- **(C)** Register direct addressing mode, R1
- **(D)** Index addressing mode, X(R1), where X is an offset represented in 2's complement 16-bit representation

### 3. GATE CSE 2017 Set 1 · Q25

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

Consider a two-level cache hierarchy with L1 and L2 caches. An application incurs 1.4 memory accesses per instruction on average. For this application, the miss rate of L1 cache is 0.1; the L2 cache experiences, on average, 7 misses per 1000 instructions. The miss rate of L2 expressed correct to two decimal places is ______.

### 4. GATE CSE 2017 Set 1 · Q49

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

Consider a RISC machine where each instruction is exactly 4 bytes long. Conditional and unconditional branch instructions use PC-relative addressing mode with Offset specified in bytes to the target location of the branch instruction. Further the Offset is always with respect to the address of the next instruction in the program sequence. Consider the following instruction sequence

| Instr. No. | Instruction |
|---|---|
| i | `add R2, R3, R4` |
| i+1 | `sub R5, R6, R7` |
| i+2 | `cmp R1, R9, R10` |
| i+3 | `beq R1, Offset` |

If the target of the branch instruction is i, then the decimal value of the Offset is ______.

### 5. GATE CSE 2017 Set 1 · Q50

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Instruction execution in a processor is divided into 5 stages, Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Execute (EX), and Write Back (WB). These stages take **5, 4, 20, 10, and 3 nanoseconds (ns)** respectively. A pipelined implementation of the processor requires buffering between each pair of consecutive stages with a delay of **2 ns**. Two pipelined implementations of the processor are contemplated:

- (i) a naive pipeline implementation (NP) with 5 stages and
- (ii) an efficient pipeline (EP) where the OF stage is divided into stages OF1 and OF2 with execution times of **12 ns** and **8 ns** respectively.

The speedup (correct to two decimal places) achieved by EP over NP in executing 20 independent instructions with no hazards is ______.

### 6. GATE CSE 2017 Set 1 · Q51

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 2 marks*

Consider a 2-way set associative cache with 256 blocks and uses LRU replacement. Initially the cache is empty. Conflict misses are those misses which occur due to contention of multiple blocks for the same cache set. Compulsory misses occur due to first time access to the block. The following sequence of accesses to memory blocks

(0, 128, 256, 128, 0, 128, 256, 128, 1, 129, 257, 129, 1, 129, 257, 129)

is repeated 10 times. The number of conflict misses experienced by the cache is ______.

### 7. GATE CSE 2017 Set 1 · Q52

**Topic:** Minimum registers (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider the expression $(a-1)*(((b+c)/3)+d)$. Let X be the minimum number of registers required by an *optimal* code generation (without any register spill) algorithm for a load/store architecture, in which *(i) only load and store instructions can have memory operands* and *(ii) arithmetic instructions can have only register or immediate operands*. The value of X is ______.

### 8. GATE CSE 2017 Set 1 · Q54

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 2 marks*

A cache memory unit with capacity of $N$ words and block size of $B$ words is to be designed. If it is designed as a direct mapped cache, the length of the TAG field is 10 bits. If the cache unit is now designed as a 16-way set-associative cache, the length of the TAG field is ______ bits.

### 9. GATE CSE 2017 Set 2 · Q29

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 2 marks*

In a two-level cache system, the access times of $L_1$ and $L_2$ caches are 1 and 8 clock cycles, respectively. The miss penalty from the $L_2$ cache to main memory is 18 clock cycles. The miss rate of $L_1$ cache is twice that of $L_2$. The average memory access time (AMAT) of this cache system is 2 cycles. The miss rates of $L_1$ and $L_2$ respectively are:

- **(A)** 0.111 and 0.056
- **(B)** 0.056 and 0.111
- **(C)** 0.0892 and 0.1784
- **(D)** 0.1784 and 0.0892

### 10. GATE CSE 2017 Set 2 · Q45

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

The read access times and the hit ratios for different caches in a memory hierarchy are as given below.

| Cache | Read access time (in nanoseconds) | Hit ratio |
|---|:-:|:-:|
| I-cache | 2 | 0.8 |
| D-cache | 2 | 0.9 |
| L2-cache | 8 | 0.9 |

The read access time of main memory is 90 nanoseconds. Assume that the caches use the referred-word-first read policy and the write back policy. Assume that all the caches are direct mapped caches. Assume that the dirty bit is always 0 for all the blocks in the caches. In execution of a program, 60% of memory reads are for instruction fetch and 40% are for memory operand fetch. The average read access time in nanoseconds (up to 2 decimal places) is ______.

### 11. GATE CSE 2017 Set 2 · Q53

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 2 marks*

Consider a machine with a byte addressable main memory of $2^{32}$ bytes divided into blocks of size 32 bytes. Assume that a direct mapped cache having 512 cache lines is used with this machine. The size of the tag field in bits is ______.

</details>

---

<details>
<summary><b>2016</b> · 11 questions</summary>

### 1. GATE CSE 2016 Set 1 · Q9

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

A processor can support a maximum memory of 4 GB, where the memory is word-addressable (a word consists of two bytes). The size of the address bus of the processor is at least ______ bits.

### 2. GATE CSE 2016 Set 1 · Q31

**Topic:** IO Interface (03.06)  
*NAT, 2 marks*

The size of the data count register of a DMA controller is 16 bits. The processor needs to transfer a file of 29,154 kilobytes from disk to main memory. The memory is byte addressable. The minimum number of times the DMA controller needs to get the control of the system bus from the processor to transfer the file from the disk to main memory is ______.

### 3. GATE CSE 2016 Set 1 · Q32

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

The stage delays in a 4-stage pipeline are 800, 500, 400 and 300 picoseconds. The first stage (with delay 800 picoseconds) is replaced with a functionally equivalent design involving two stages with respective delays 600 and 350 picoseconds. The throughput increase of the pipeline is ______ percent.

### 4. GATE CSE 2016 Set 1 · Q33

**Topic:** ALU Design (03.02)  
*MCQ, 2 marks*

Consider a carry lookahead adder for adding two $n$-bit integers, built using gates of fan-in at most two. The time to perform addition using this adder is

- **(A)** $\Theta(1)$
- **(B)** $\Theta(\log(n))$
- **(C)** $\Theta(\sqrt{n})$
- **(D)** $\Theta(n)$

### 5. GATE CSE 2016 Set 2 · Q7

**Topic:** ALU Design (03.02)  
*NAT, 1 mark*

Consider an eight-bit ripple-carry adder for computing the sum of $A$ and $B$, where $A$ and $B$ are integers represented in 2's complement form. If the decimal value of $A$ is one, the decimal value of $B$ that leads to the longest latency for the sum to stabilize is ______.

### 6. GATE CSE 2016 Set 2 · Q10

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 1 mark*

A processor has 40 distinct instructions and 24 general purpose registers. A 32-bit instruction word has an opcode, two register operands and an immediate operand. The number of bits available for the immediate operand field is ______.

### 7. GATE CSE 2016 Set 2 · Q30

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Suppose the functions $F$ and $G$ can be computed in 5 and 3 nanoseconds by functional units $U_F$ and $U_G$, respectively. Given two instances of $U_F$ and two instances of $U_G$, it is required to implement the computation $F(G(X_i))$ for $1 \le i \le 10$. Ignoring all other delays, the minimum time required to complete this computation is ______ nanoseconds.

### 8. GATE CSE 2016 Set 2 · Q31

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 2 marks*

Consider a processor with 64 registers and an instruction set of size twelve. Each instruction has five distinct fields, namely, opcode, two source register identifiers, one destination register identifier, and a twelve-bit immediate value. Each instruction must be stored in memory in a byte-aligned fashion. If a program has 100 instructions, the amount of memory (in bytes) consumed by the program text is ______.

### 9. GATE CSE 2016 Set 2 · Q32

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 2 marks*

The width of the physical address on a machine is 40 bits. The width of the tag field in a 512 KB 8-way set associative cache is ______ bits.

### 10. GATE CSE 2016 Set 2 · Q33

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider a 3 GHz (gigahertz) processor with a three-stage pipeline and stage latencies $\tau_1$, $\tau_2$, and $\tau_3$ such that $\tau_1 = 3\tau_2/4 = 2\tau_3$. If the longest pipeline stage is split into two pipeline stages of equal latency, the new frequency is ______ GHz, ignoring delays in the pipeline registers.

### 11. GATE CSE 2016 Set 2 · Q50

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

A file system uses an in-memory cache to cache disk blocks. The miss rate of the cache is shown in the figure. The latency to read a block from the cache is 1 ms and to read a block from the disk is 10 ms. Assume that the cost of checking whether a block exists in the cache is negligible. Available cache sizes are in multiples of 10 MB.

<svg viewBox="0 0 345 220" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<line x1="44" y1="184.0" x2="332" y2="184.0" stroke="#ccc"/>
<line x1="44.0" y1="22" x2="44.0" y2="184" stroke="#ccc"/>
<text x="38" y="188.0" text-anchor="end" font-size="10">0</text>
<text x="44.0" y="198" text-anchor="middle" font-size="10">0</text>
<line x1="44" y1="166.0" x2="332" y2="166.0" stroke="#ccc"/>
<line x1="76.0" y1="22" x2="76.0" y2="184" stroke="#ccc"/>
<text x="38" y="170.0" text-anchor="end" font-size="10">10</text>
<text x="76.0" y="198" text-anchor="middle" font-size="10">10</text>
<line x1="44" y1="148.0" x2="332" y2="148.0" stroke="#ccc"/>
<line x1="108.0" y1="22" x2="108.0" y2="184" stroke="#ccc"/>
<text x="38" y="152.0" text-anchor="end" font-size="10">20</text>
<text x="108.0" y="198" text-anchor="middle" font-size="10">20</text>
<line x1="44" y1="130.0" x2="332" y2="130.0" stroke="#ccc"/>
<line x1="140.0" y1="22" x2="140.0" y2="184" stroke="#ccc"/>
<text x="38" y="134.0" text-anchor="end" font-size="10">30</text>
<text x="140.0" y="198" text-anchor="middle" font-size="10">30</text>
<line x1="44" y1="112.0" x2="332" y2="112.0" stroke="#ccc"/>
<line x1="172.0" y1="22" x2="172.0" y2="184" stroke="#ccc"/>
<text x="38" y="116.0" text-anchor="end" font-size="10">40</text>
<text x="172.0" y="198" text-anchor="middle" font-size="10">40</text>
<line x1="44" y1="94.0" x2="332" y2="94.0" stroke="#ccc"/>
<line x1="204.0" y1="22" x2="204.0" y2="184" stroke="#ccc"/>
<text x="38" y="98.0" text-anchor="end" font-size="10">50</text>
<text x="204.0" y="198" text-anchor="middle" font-size="10">50</text>
<line x1="44" y1="76.0" x2="332" y2="76.0" stroke="#ccc"/>
<line x1="236.0" y1="22" x2="236.0" y2="184" stroke="#ccc"/>
<text x="38" y="80.0" text-anchor="end" font-size="10">60</text>
<text x="236.0" y="198" text-anchor="middle" font-size="10">60</text>
<line x1="44" y1="58.0" x2="332" y2="58.0" stroke="#ccc"/>
<line x1="268.0" y1="22" x2="268.0" y2="184" stroke="#ccc"/>
<text x="38" y="62.0" text-anchor="end" font-size="10">70</text>
<text x="268.0" y="198" text-anchor="middle" font-size="10">70</text>
<line x1="44" y1="40.0" x2="332" y2="40.0" stroke="#ccc"/>
<line x1="300.0" y1="22" x2="300.0" y2="184" stroke="#ccc"/>
<text x="38" y="44.0" text-anchor="end" font-size="10">80</text>
<text x="300.0" y="198" text-anchor="middle" font-size="10">80</text>
<line x1="44" y1="22.0" x2="332" y2="22.0" stroke="#ccc"/>
<line x1="332.0" y1="22" x2="332.0" y2="184" stroke="#ccc"/>
<text x="38" y="26.0" text-anchor="end" font-size="10">90</text>
<text x="332.0" y="198" text-anchor="middle" font-size="10">90</text>
<polyline points="44,22 44,184 332,184" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="76.0,40.0 108.0,76.0 140.0,112.0 172.0,121.0 204.0,130.0 236.0,139.0 268.0,148.0 300.0,157.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<circle cx="76.0" cy="40.0" r="3" fill="#1a5fb4"/>
<circle cx="108.0" cy="76.0" r="3" fill="#1a5fb4"/>
<circle cx="140.0" cy="112.0" r="3" fill="#1a5fb4"/>
<circle cx="172.0" cy="121.0" r="3" fill="#1a5fb4"/>
<circle cx="204.0" cy="130.0" r="3" fill="#1a5fb4"/>
<circle cx="236.0" cy="139.0" r="3" fill="#1a5fb4"/>
<circle cx="268.0" cy="148.0" r="3" fill="#1a5fb4"/>
<circle cx="300.0" cy="157.0" r="3" fill="#1a5fb4"/>
<text x="188" y="214" text-anchor="middle" font-size="11">Cache size (MB)</text>
<text x="44" y="14" text-anchor="start" font-size="11">Miss rate (%)</text>
</g>
</svg>

The smallest cache size required to ensure an average read latency of less than 6 ms is ______ MB.

</details>

---

<details>
<summary><b>2015</b> · 12 questions</summary>

### 1. GATE CSE 2015 Set 1 · Q22

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 1 mark*

For computers based on three-address instruction formats, each address field can be used to specify which of the following:

- (S1) A memory operand
- (S2) A processor register
- (S3) An implied accumulator register

- **(A)** Either S1 or S2
- **(B)** Either S2 or S3
- **(C)** Only S2 and S3
- **(D)** All of S1, S2 and S3

### 2. GATE CSE 2015 Set 1 · Q54

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider a disk pack with a seek time of 4 milliseconds and rotational speed of 10000 rotations per minute (RPM). It has 600 sectors per track and each sector can store 512 bytes of data. Consider a file stored in the disk. The file contains 2000 sectors. Assume that every sector access necessitates a seek, and the average rotational latency for accessing each sector is half of the time for one complete rotation. The total time (in milliseconds) needed to read the entire file is ______.

### 3. GATE CSE 2015 Set 1 · Q55

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider a non-pipelined processor with a clock rate of 2.5 gigahertz and average cycles per instruction of four. The same processor is upgraded to a pipelined processor with five stages; but due to the internal pipeline delay, the clock speed is reduced to 2 gigahertz. Assume that there are no stalls in the pipeline. The speed up achieved in this pipelined processor is ______.

### 4. GATE CSE 2015 Set 2 · Q18

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 1 mark*

Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ______.

### 5. GATE CSE 2015 Set 2 · Q42

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*NAT, 2 marks*

Consider a typical disk that rotates at 15000 rotations per minute (RPM) and has a transfer rate of $50 \times 10^6$ bytes/sec. If the average seek time of the disk is twice the average rotational delay and the controller's transfer time is 10 times the disk transfer time, the average time (in milliseconds) to read or write a 512-byte sector of the disk is ______.

### 6. GATE CSE 2015 Set 2 · Q53

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider the sequence of machine instructions given below:

```text
MUL  R5, R0, R1
DIV  R6, R2, R3
ADD  R7, R5, R6
SUB  R8, R7, R4
```

In the above sequence, R0 to R8 are general purpose registers. In the instructions shown, the first register stores the result of the operation performed on the second and the third registers. This sequence of instructions is to be executed in a pipelined instruction processor with the following 4 stages: (1) Instruction Fetch and Decode (IF), (2) Operand Fetch (OF), (3) Perform Operation (PO) and (4) Write back the result (WB). The IF, OF and WB stages take 1 clock cycle each for any instruction. The PO stage takes 1 clock cycle for ADD or SUB instruction, 3 clock cycles for MUL instruction and 5 clock cycles for DIV instruction. The pipelined processor uses operand forwarding from the PO stage to the OF stage. The number of clock cycles taken for the execution of the above sequence of instructions is ______.

### 7. GATE CSE 2015 Set 2 · Q54

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

Consider a processor with byte-addressable memory. Assume that all registers, including Program Counter (PC) and Program Status Word (PSW), are of size 2 bytes. A stack in the main memory is implemented from memory location $(0100)_{16}$ and it grows upward. The stack pointer (SP) points to the top element of the stack. The current value of SP is $(016E)_{16}$. The CALL instruction is of two words, the first word is the op-code and the second word is the starting address of the subroutine (one word = 2 bytes). The CALL instruction is implemented as follows:

- Store the current value of PC in the stack
- Store the value of PSW register in the stack
- Load the starting address of the subroutine in PC

The content of PC just before the fetch of a CALL instruction is $(5FA0)_{16}$. After execution of the CALL instruction, the value of the stack pointer is

- **(A)** $(016A)_{16}$
- **(B)** $(016C)_{16}$
- **(C)** $(0170)_{16}$
- **(D)** $(0172)_{16}$

### 8. GATE CSE 2015 Set 2 · Q65

**Topic:** ALU Design (03.02)  
*NAT, 2 marks*

A half adder is implemented with XOR and AND gates. A full adder is implemented with two half adders and one OR gate. The propagation delay of an XOR gate is twice that of an AND/OR gate. The propagation delay of an AND/OR gate is 1.2 microseconds. A 4-bit ripple-carry binary adder is implemented by using four full adders. The total propagation time of this 4-bit binary adder in microseconds is ______.

### 9. GATE CSE 2015 Set 3 · Q34

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 1 mark*

Consider a machine with a byte addressable main memory of $2^{20}$ bytes, block size of 16 bytes and a direct mapped cache having $2^{12}$ cache lines. Let the addresses of two consecutive bytes in main memory be $(E201F)_{16}$ and $(E2020)_{16}$. What are the tag and cache line address (in hex) for main memory address $(E201F)_{16}$?

- **(A)** E, 201
- **(B)** F, 201
- **(C)** E, E20
- **(D)** 2, 01F

### 10. GATE CSE 2015 Set 3 · Q48

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider the following reservation table for a pipeline having three stages $S_1$, $S_2$ and $S_3$.

| Time → | 1 | 2 | 3 | 4 | 5 |
|---|:-:|:-:|:-:|:-:|:-:|
| $S_1$ | X | | | | X |
| $S_2$ | | X | | X | |
| $S_3$ | | | X | | |

The minimum average latency (MAL) is ______.

### 11. GATE CSE 2015 Set 3 · Q49

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Consider the following code sequence having five instructions $I_1$ to $I_5$. Each of these instructions has the following format.

`OP Ri, Rj, Rk`

where operation OP is performed on contents of registers Rj and Rk and the result is stored in register Ri.

```text
I1: ADD R1, R2, R3
I2: MUL R7, R1, R3
I3: SUB R4, R1, R5
I4: ADD R3, R2, R4
I5: MUL R7, R8, R9
```

Consider the following three statements.

- S1: There is an anti-dependence between instructions $I_2$ and $I_5$
- S2: There is an anti-dependence between instructions $I_2$ and $I_4$
- S3: Within an instruction pipeline an anti-dependence always creates one or more stalls

Which one of above statements is/are correct?

- **(A)** Only S1 is true
- **(B)** Only S2 is true
- **(C)** Only S1 and S3 are true
- **(D)** Only S2 and S3 are true

### 12. GATE CSE 2015 Set 3 · Q50

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 2 marks*

Consider the following two C code segments. `Y` and `X` are one and two dimensional arrays of size $n$ and $n \times n$ respectively, where $2 \le n \le 10$. Assume that in both code segments, elements of `Y` are initialized to 0 and each element `X[i][j]` of array `X` is initialized to `i+j`. Further assume that when stored in main memory all elements of `X` are in same main memory page frame.

Code segment 1:

```c
//initialize elements of Y to 0
//initialize elements X[i][j] of X to i+j
for (i = 0; i < n; i++)
    Y[i] += X[0][i];
```

Code segment 2:

```c
//initialize elements of Y to 0
//initialize elements X[i][j] of X to i+j
for (i = 0; i < n; i++)
    Y[i] += X[i][0];
```

Which of the following statements is/are correct?

- S1: Final contents of array `Y` will be same in both code segments
- S2: Elements of array `X` accessed inside the for loop shown in code segment 1 are contiguous in main memory
- S3: Elements of array `X` accessed inside the for loop shown in code segment 2 are contiguous in main memory

- **(A)** Only S2 is correct
- **(B)** Only S3 is correct
- **(C)** Only S1 and S2 are correct
- **(D)** Only S1 and S3 are correct

</details>

---

<details>
<summary><b>2014</b> · 11 questions</summary>

### 1. GATE CSE 2014 Set 1 · Q9

**Topic:** Instruction Set and Addressing Modes (03.01)  
*NAT, 1 mark*

A machine has a 32-bit architecture, with 1-word long instructions. It has 64 registers, each of which is 32 bits long. It needs to support 45 instructions, which have an immediate operand in addition to two register operands. Assuming that the immediate operand is an unsigned integer, the maximum value of the immediate operand is ______.

### 2. GATE CSE 2014 Set 1 · Q43

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider a 6-stage instruction pipeline, where all stages are perfectly balanced. Assume that there is no cycle-time overhead of pipelining. When an application is executing on this 6-stage pipeline, the speedup achieved with respect to non-pipelined execution if 25% of the instructions incur 2 pipeline stall cycles is ______.

### 3. GATE CSE 2014 Set 1 · Q44

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

An access sequence of cache block addresses is of length $N$ and contains $n$ unique block addresses. The number of unique block addresses between two consecutive accesses to the same block address is bounded above by $k$. What is the miss ratio if the access sequence is passed through a cache of associativity $A \ge k$ exercising least-recently-used replacement policy?

- **(A)** $n/N$
- **(B)** $1/N$
- **(C)** $1/A$
- **(D)** $k/n$

### 4. GATE CSE 2014 Set 1 · Q55

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

Consider two processors $P_1$ and $P_2$ executing the same instruction set. Assume that under identical conditions, for the same input, a program running on $P_2$ takes 25% less time but incurs 20% more CPI (clock cycles per instruction) as compared to the program running on $P_1$. If the clock frequency of $P_1$ is 1 GHz, then the clock frequency of $P_2$ (in GHz) is ______.

### 5. GATE CSE 2014 Set 2 · Q9

**Topic:** Cache Memory Mapping (03.05)  
*NAT, 1 mark*

A 4-way set-associative cache memory unit with a capacity of 16 KB is built using a block size of 8 words. The word length is 32 bits. The size of the physical address space is 4 GB. The number of bits for the TAG field is ______.

### 6. GATE CSE 2014 Set 2 · Q43

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

In designing a computer's cache system, the cache block (or cache line) size is an important parameter. Which one of the following statements is correct in this context?

- **(A)** A smaller block size implies better spatial locality
- **(B)** A smaller block size implies a smaller cache tag and hence lower cache tag overhead
- **(C)** A smaller block size implies a larger cache tag and hence lower cache hit time
- **(D)** A smaller block size incurs a lower cache miss penalty

### 7. GATE CSE 2014 Set 2 · Q44

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

If the associativity of a processor cache is doubled while keeping the capacity and block size unchanged, which one of the following is guaranteed to be NOT affected?

- **(A)** Width of tag comparator
- **(B)** Width of set index decoder
- **(C)** Width of way selection multiplexor
- **(D)** Width of processor to main memory data bus

### 8. GATE CSE 2014 Set 2 · Q55

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

Consider a main memory system that consists of 8 memory modules attached to the system bus, which is one word wide. When a write request is made, the bus is occupied for 100 nanoseconds (ns) by the data, address, and control signals. During the same 100 ns, and for 500 ns thereafter, the addressed memory module executes one cycle accepting and storing the data. The (internal) operation of different memory modules may overlap in time, but only one request can be on the bus at any time. The maximum number of stores (of one word each) that can be initiated in 1 millisecond is ______.

### 9. GATE CSE 2014 Set 3 · Q9

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 1 mark*

Consider the following processors (ns stands for nanoseconds). Assume that the pipeline registers have zero latency.

- P1: Four-stage pipeline with stage latencies 1 ns, 2 ns, 2 ns, 1 ns.
- P2: Four-stage pipeline with stage latencies 1 ns, 1.5 ns, 1.5 ns, 1.5 ns.
- P3: Five-stage pipeline with stage latencies 0.5 ns, 1 ns, 1 ns, 0.6 ns, 1 ns.
- P4: Five-stage pipeline with stage latencies 0.5 ns, 0.5 ns, 1 ns, 1 ns, 1.1 ns.

Which processor has the highest peak clock frequency?

- **(A)** P1
- **(B)** P2
- **(C)** P3
- **(D)** P4

### 10. GATE CSE 2014 Set 3 · Q43

**Topic:** Instruction Pipelining and Hazards (03.07)  
*NAT, 2 marks*

An instruction pipeline has five stages, namely, instruction fetch (IF), instruction decode and register fetch (ID/RF), instruction execution (EX), memory access (MEM), and register writeback (WB) with stage latencies 1 ns, 2.2 ns, 2 ns, 1 ns, and 0.75 ns, respectively (ns stands for nanoseconds). To gain in terms of frequency, the designers have decided to split the ID/RF stage into three stages (ID, RF1, RF2) each of latency 2.2/3 ns. Also, the EX stage is split into two stages (EX1, EX2) each of latency 1 ns. The new design has a total of eight pipeline stages. A program has 20% branch instructions which execute in the EX stage and produce the next instruction pointer at the end of the EX stage in the old design and at the end of the EX2 stage in the new design. The IF stage stalls after fetching a branch instruction until the next instruction pointer is computed. All instructions other than the branch instruction have an average CPI of one in both the designs. The execution times of this program on the old and the new design are $P$ and $Q$ nanoseconds, respectively. The value of $P/Q$ is ______.

### 11. GATE CSE 2014 Set 3 · Q44

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*NAT, 2 marks*

The memory access time is 1 nanosecond for a read operation with a hit in cache, 5 nanoseconds for a read operation with a miss in cache, 2 nanoseconds for a write operation with a hit in cache and 10 nanoseconds for a write operation with a miss in cache. Execution of a sequence of instructions involves 100 instruction fetch operations, 60 memory operand read operations and 40 memory operand write operations. The cache hit-ratio is 0.9. The average memory access time (in nanoseconds) in executing the sequence of instructions is ______.

</details>

---

<details>
<summary><b>2013</b> · 9 questions</summary>

### 1. GATE CSE 2013 · Q20

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 1 mark*

In a $k$-way set associative cache, the cache is divided into $v$ sets, each of which consists of $k$ lines. The lines of a set are placed in sequence one after another. The lines in set $s$ are sequenced before the lines in set $(s+1)$. The main memory blocks are numbered 0 onwards. The main memory block numbered $j$ must be mapped to any one of the cache lines from

- **(A)** $(j \bmod v) \times k$ to $(j \bmod v) \times k + (k-1)$
- **(B)** $(j \bmod v)$ to $(j \bmod v) + (k-1)$
- **(C)** $(j \bmod k)$ to $(j \bmod k) + (v-1)$
- **(D)** $(j \bmod k) \times v$ to $(j \bmod k) \times v + (v-1)$

### 2. GATE CSE 2013 · Q28

**Topic:** Control Unit Design (03.03)  
*MCQ, 2 marks*

Consider the following sequence of micro-operations.

```text
MBR ← PC
MAR ← X
PC ← Y
Memory ← MBR
```

Which one of the following is a possible operation performed by this sequence?

- **(A)** Instruction fetch
- **(B)** Operand fetch
- **(C)** Conditional branch
- **(D)** Initiation of interrupt service

### 3. GATE CSE 2013 · Q29

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

Consider a hard disk with 16 recording surfaces (0-15) having 16384 cylinders (0-16383) and each cylinder contains 64 sectors (0-63). Data storage capacity in each sector is 512 bytes. Data are organized cylinder-wise and the addressing format is &lt;cylinder no., surface no., sector no.&gt;. A file of size 42797 KB is stored in the disk and the starting disk location of the file is &lt;1200, 9, 40&gt;. What is the cylinder number of the last sector of the file, if it is stored in a contiguous manner?

- **(A)** 1281
- **(B)** 1282
- **(C)** 1283
- **(D)** 1284

### 4. GATE CSE 2013 · Q45

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Consider an instruction pipeline with five stages without any branch prediction: Fetch Instruction (FI), Decode Instruction (DI), Fetch Operand (FO), Execute Instruction (EI) and Write Operand (WO). The stage delays for FI, DI, FO, EI and WO are 5 ns, 7 ns, 10 ns, 8 ns and 6 ns, respectively. There are intermediate storage buffers after each stage and the delay of each buffer is 1 ns. A program consisting of 12 instructions $I_1, I_2, I_3, \ldots, I_{12}$ is executed in this pipelined processor. Instruction $I_4$ is the only branch instruction and its branch target is $I_9$. If the branch is taken during the execution of this program, the time (in ns) needed to complete the program is

- **(A)** 132
- **(B)** 165
- **(C)** 176
- **(D)** 328

### 5. GATE CSE 2013 · Q46

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 2 marks*

A RAM chip has a capacity of 1024 words of 8 bits each (1K × 8). The number of 2 × 4 decoders with enable line needed to construct a 16K × 16 RAM from 1K × 8 RAM is

- **(A)** 4
- **(B)** 5
- **(C)** 6
- **(D)** 7

### 6. GATE CSE 2013 · Q48

**Topic:** Minimum registers (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

The following code segment is executed on a processor which allows only register operands in its instructions. Each instruction can have atmost two source operands and one destination operand. Assume that all variables are dead after this code segment.

```c
c = a + b;
d = c * a;
e = c + a;
x = c * c;
if (x > a) {
    y = a * a;
}
else {
    d = d * d;
    e = e * e;
}
```

Suppose the instruction set architecture of the processor has only two registers. The only allowed compiler optimization is code motion, which moves statements from one place to another while preserving correctness. What is the minimum number of spills to memory in the compiled code?

- **(A)** 0
- **(B)** 1
- **(C)** 2
- **(D)** 3

### 7. GATE CSE 2013 · Q49

**Topic:** Minimum registers (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

*(Same code segment as in the previous question.)* What is the minimum number of registers needed in the instruction set architecture of the processor to compile this code segment without any spill to memory? Do not apply any optimization other than optimizing register allocation.

- **(A)** 3
- **(B)** 4
- **(C)** 5
- **(D)** 6

### 8. GATE CSE 2013 · Q52

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

A computer uses 46-bit virtual address, 32-bit physical address, and a three-level paged page table organization. The page table base register stores the base address of the first-level table ($T_1$), which occupies exactly one page. Each entry of $T_1$ stores the base address of a page of the second-level table ($T_2$). Each entry of $T_2$ stores the base address of a page of the third-level table ($T_3$). Each entry of $T_3$ stores a page table entry (PTE). The PTE is 32 bits in size. The processor used in the computer has a 1 MB 16-way set associative virtually indexed physically tagged cache. The cache block size is 64 bytes.

What is the size of a page in KB in this computer?

- **(A)** 2
- **(B)** 4
- **(C)** 8
- **(D)** 16

### 9. GATE CSE 2013 · Q53

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

*(Same computer as in the previous question.)* What is the minimum number of page colours needed to guarantee that no two synonyms map to different sets in the processor cache of this computer?

- **(A)** 2
- **(B)** 4
- **(C)** 8
- **(D)** 16

</details>

---

<details>
<summary><b>2012</b> · 4 questions</summary>

### 1. GATE CSE 2012 · Q19

**Topic:** ALU Design (03.02)  
*MCQ, 1 mark*

The amount of ROM needed to implement a 4 bit multiplier is

- **(A)** 64 bits
- **(B)** 128 bits
- **(C)** 1 Kbits
- **(D)** 2 Kbits

### 2. GATE CSE 2012 · Q20

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 1 mark*

Register renaming is done in pipelined processors

- **(A)** as an alternative to register allocation at compile time
- **(B)** for efficient access to function parameters and local variables
- **(C)** to handle certain kinds of hazards
- **(D)** as part of address translation

### 3. GATE CSE 2012 · Q54

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

A computer has a 256 KByte, 4-way set associative, write back data cache with block size of 32 Bytes. The processor sends 32 bit addresses to the cache controller. Each cache tag directory entry contains, in addition to address tag, 2 valid bits, 1 modified bit and 1 replacement bit.

The number of bits in the tag field of an address is

- **(A)** 11
- **(B)** 14
- **(C)** 16
- **(D)** 27

### 4. GATE CSE 2012 · Q55

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

*(Same cache as in the previous question.)* The size of the cache tag directory is

- **(A)** 160 Kbits
- **(B)** 136 Kbits
- **(C)** 40 Kbits
- **(D)** 32 Kbits

</details>

---

<details>
<summary><b>2011</b> · 7 questions</summary>

### 1. GATE CSE 2011 · Q11

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

A computer handles several interrupt sources of which the following are relevant for this question.

- Interrupt from CPU temperature sensor (raises interrupt if CPU temperature is too high)
- Interrupt from Mouse (raises interrupt if the mouse is moved or a button is pressed)
- Interrupt from Keyboard (raises interrupt when a key is pressed or released)
- Interrupt from Hard Disk (raises interrupt when a disk read is completed)

Which one of these will be handled at the HIGHEST priority?

- **(A)** Interrupt from Hard Disk
- **(B)** Interrupt from Mouse
- **(C)** Interrupt from Keyboard
- **(D)** Interrupt from CPU temperature sensor

### 2. GATE CSE 2011 · Q21

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 1 mark*

Consider a hypothetical processor with an instruction of type `LW R1, 20(R2)`, which during execution reads a 32-bit word from memory and stores it in a 32-bit register R1. The effective address of the memory location is obtained by the addition of a constant 20 and the contents of register R2. Which of the following best reflects the addressing mode implemented by this instruction for the operand in memory?

- **(A)** Immediate Addressing
- **(B)** Register Addressing
- **(C)** Register Indirect Scaled Addressing
- **(D)** Base Indexed Addressing

### 3. GATE CSE 2011 · Q28

**Topic:** IO Interface (03.06)  
*MCQ, 2 marks*

On a non-pipelined sequential processor, a program segment, which is a part of the interrupt service routine, is given to transfer 500 bytes from an I/O device to memory.

```text
      Initialize the address register
      Initialize the count to 500
LOOP: Load a byte from device
      Store in memory at address given
            by address register
      Increment the address register
      Decrement the count
      If count != 0 go to LOOP
```

Assume that each statement in this program is equivalent to a machine instruction which takes one clock cycle to execute if it is a non-load/store instruction. The load-store instructions take two clock cycles to execute.

The designer of the system also has an alternate approach of using the DMA controller to implement the same transfer. The DMA controller requires 20 clock cycles for initialization and other overheads. Each DMA transfer cycle takes two clock cycles to transfer one byte of data from the device to the memory.

What is the approximate speedup when the DMA controller based design is used in place of the interrupt driven program based input-output?

- **(A)** 3.4
- **(B)** 4.4
- **(C)** 5.1
- **(D)** 6.7

### 4. GATE CSE 2011 · Q36

**Topic:** Minimum registers (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

Consider evaluating the following expression tree on a machine with load-store architecture in which memory can be accessed only through load and store instructions. The variables $a, b, c, d$ and $e$ are initially stored in memory. The binary operators used in this expression tree can be evaluated by the machine only when the operands are in registers. The instructions produce result only in a register. If no intermediate results can be stored in memory, what is the minimum number of registers needed to evaluate this expression?

<svg viewBox="0 0 260 178" width="260" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="130,20 80,66" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="130,20 180,66" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="80,66 50,112" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="80,66 108,112" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="180,66 152,112" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="180,66 208,112" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="208,112 186,158" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="208,112 232,158" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="130" cy="20" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="130" y="24" text-anchor="middle" font-size="13">+</text>
<circle cx="80" cy="66" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="80" y="70" text-anchor="middle" font-size="13">−</text>
<circle cx="180" cy="66" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="180" y="70" text-anchor="middle" font-size="13">−</text>
<circle cx="50" cy="112" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="50" y="116" text-anchor="middle" font-size="13">a</text>
<circle cx="108" cy="112" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="108" y="116" text-anchor="middle" font-size="13">b</text>
<circle cx="152" cy="112" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="152" y="116" text-anchor="middle" font-size="13">e</text>
<circle cx="208" cy="112" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="208" y="116" text-anchor="middle" font-size="13">+</text>
<circle cx="186" cy="158" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="186" y="162" text-anchor="middle" font-size="13">c</text>
<circle cx="232" cy="158" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="232" y="162" text-anchor="middle" font-size="13">d</text>
</g>
</svg>

- **(A)** 2
- **(B)** 9
- **(C)** 5
- **(D)** 3

### 5. GATE CSE 2011 · Q41

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Consider an instruction pipeline with four stages (S1, S2, S3 and S4) each with combinational circuit only. The pipeline registers are required between each stage and at the end of the last stage. Delays for the stages and for the pipeline registers are as given in the figure.

<svg viewBox="0 0 350 102" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="4" y="16" width="44" height="70" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="26" y="48" text-anchor="middle" font-size="12" font-weight="bold">S1</text>
<text x="26" y="64" text-anchor="middle" font-size="11">5 ns</text>
<polyline points="48,51 59,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="59.0,51.0 52.0,47.0 52.0,55.0" fill="#1a5fb4"/>
<rect x="60" y="8" width="16" height="86" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="68" y="51" font-size="9" transform="rotate(-90 68 51)" dy="3">register 1 ns</text>
<polyline points="76,51 89,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="89.0,51.0 82.0,47.0 82.0,55.0" fill="#1a5fb4"/>
<rect x="90" y="16" width="44" height="70" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="112" y="48" text-anchor="middle" font-size="12" font-weight="bold">S2</text>
<text x="112" y="64" text-anchor="middle" font-size="11">6 ns</text>
<polyline points="134,51 145,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,51.0 138.0,47.0 138.0,55.0" fill="#1a5fb4"/>
<rect x="146" y="8" width="16" height="86" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="154" y="51" font-size="9" transform="rotate(-90 154 51)" dy="3">register 1 ns</text>
<polyline points="162,51 175,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="175.0,51.0 168.0,47.0 168.0,55.0" fill="#1a5fb4"/>
<rect x="176" y="16" width="44" height="70" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="198" y="48" text-anchor="middle" font-size="12" font-weight="bold">S3</text>
<text x="198" y="64" text-anchor="middle" font-size="11">11 ns</text>
<polyline points="220,51 231,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="231.0,51.0 224.0,47.0 224.0,55.0" fill="#1a5fb4"/>
<rect x="232" y="8" width="16" height="86" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="240" y="51" font-size="9" transform="rotate(-90 240 51)" dy="3">register 1 ns</text>
<polyline points="248,51 261,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="261.0,51.0 254.0,47.0 254.0,55.0" fill="#1a5fb4"/>
<rect x="262" y="16" width="44" height="70" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="284" y="48" text-anchor="middle" font-size="12" font-weight="bold">S4</text>
<text x="284" y="64" text-anchor="middle" font-size="11">8 ns</text>
<polyline points="306,51 317,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="317.0,51.0 310.0,47.0 310.0,55.0" fill="#1a5fb4"/>
<rect x="318" y="8" width="16" height="86" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="326" y="51" font-size="9" transform="rotate(-90 326 51)" dy="3">register 1 ns</text>
<polyline points="334,51 347,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="347.0,51.0 340.0,47.0 340.0,55.0" fill="#1a5fb4"/>
</g>
</svg>

What is the approximate speed up of the pipeline in steady state under ideal conditions when compared to the corresponding non-pipeline implementation?

- **(A)** 4.0
- **(B)** 2.5
- **(C)** 1.1
- **(D)** 3.0

### 6. GATE CSE 2011 · Q43

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

An 8KB direct-mapped write-back cache is organized as multiple blocks, each of size 32-bytes. The processor generates 32-bit addresses. The cache controller maintains the tag information for each cache block comprising of the following.

- 1 Valid bit
- 1 Modified bit
- As many bits as the minimum needed to identify the memory block mapped in the cache.

What is the total size of memory needed at the cache controller to store meta-data (tags) for the cache?

- **(A)** 4864 bits
- **(B)** 6144 bits
- **(C)** 6656 bits
- **(D)** 5376 bits

### 7. GATE CSE 2011 · Q44

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

An application loads 100 libraries at startup. Loading each library requires exactly one disk access. The seek time of the disk to a random location is given as 10 ms. Rotational speed of disk is 6000 rpm. If all 100 libraries are loaded from random locations on the disk, how long does it take to load all libraries? (The time to transfer data from the disk block once the head has been positioned at the start of the block may be neglected.)

- **(A)** 0.50 s
- **(B)** 1.50 s
- **(C)** 1.25 s
- **(D)** 1.00 s

</details>

---

<details>
<summary><b>2010</b> · 5 questions</summary>

### 1. GATE CSE 2010 · Q7

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 1 mark*

A main memory unit with a capacity of 4 megabytes is built using 1M × 1-bit DRAM chips. Each DRAM chip has 1K rows of cells with 1K cells in each row. The time taken for a single refresh operation is 100 nanoseconds. The time required to perform one refresh operation on all the cells in the memory unit is

- **(A)** 100 nanoseconds
- **(B)** $100 \times 2^{10}$ nanoseconds
- **(C)** $100 \times 2^{20}$ nanoseconds
- **(D)** $3200 \times 2^{20}$ nanoseconds

### 2. GATE CSE 2010 · Q33

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

A 5-stage pipelined processor has Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Perform Operation (PO) and Write Operand (WO) stages. The IF, ID, OF and WO stages take 1 clock cycle each for any instruction. The PO stage takes 1 clock cycle for ADD and SUB instructions, 3 clock cycles for MUL instruction, and 6 clock cycles for DIV instruction respectively. Operand forwarding is used in the pipeline. What is the number of clock cycles needed to execute the following sequence of instructions?

| Instruction | Meaning of instruction |
|---|---|
| `I0: MUL R2, R0, R1` | R2 ← R0 * R1 |
| `I1: DIV R5, R3, R4` | R5 ← R3 / R4 |
| `I2: ADD R2, R5, R2` | R2 ← R5 + R2 |
| `I3: SUB R5, R2, R6` | R5 ← R2 − R6 |

- **(A)** 13
- **(B)** 15
- **(C)** 17
- **(D)** 19

### 3. GATE CSE 2010 · Q37

**Topic:** Minimum registers (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

The program below uses six temporary variables a, b, c, d, e, f.

```text
a = 1
b = 10
c = 20
d = a + b
e = c + d
f = c + e
b = c + e
e = b + f
d = 5 + e
return d + f
```

Assuming that all operations take their operands from registers, what is the minimum number of registers needed to execute this program without spilling?

- **(A)** 2
- **(B)** 3
- **(C)** 4
- **(D)** 6

### 4. GATE CSE 2010 · Q48

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 2 marks*

A computer system has an L1 cache, an L2 cache, and a main memory unit connected as shown below. The block size in L1 cache is 4 words. The block size in L2 cache is 16 words. The memory access times are 2 nanoseconds, 20 nanoseconds and 200 nanoseconds for L1 cache, L2 cache and main memory unit respectively.

<svg viewBox="0 0 345 66" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="4" y="14" width="66" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="37.0" y="38.0" font-size="11">L1 cache</text>
<rect x="140" y="14" width="66" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="173.0" y="38.0" font-size="11">L2 cache</text>
<rect x="275" y="14" width="66" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="308.0" y="38.0" font-size="11">Main mem.</text>
<polyline points="105.0,34 71,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="71.0,34.0 78.0,38.0 78.0,30.0" fill="#1a5fb4"/><polyline points="105.0,34 139,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="139.0,34.0 132.0,30.0 132.0,38.0" fill="#1a5fb4"/>
<polyline points="240.5,34 207,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="207.0,34.0 214.0,38.0 214.0,30.0" fill="#1a5fb4"/><polyline points="240.5,34 274,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="274.0,34.0 267.0,30.0 267.0,38.0" fill="#1a5fb4"/>
<text x="105" y="26" text-anchor="middle" font-size="10">data bus</text>
<text x="105" y="50" text-anchor="middle" font-size="10">4 words</text>
<text x="240" y="26" text-anchor="middle" font-size="10">data bus</text>
<text x="240" y="50" text-anchor="middle" font-size="10">4 words</text>
</g>
</svg>

When there is a miss in L1 cache and a hit in L2 cache, a block is transferred from L2 cache to L1 cache. What is the time taken for this transfer?

- **(A)** 2 nanoseconds
- **(B)** 20 nanoseconds
- **(C)** 22 nanoseconds
- **(D)** 88 nanoseconds

### 5. GATE CSE 2010 · Q49

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 2 marks*

*(Same system as in the previous question.)* When there is a miss in both L1 cache and L2 cache, first a block is transferred from main memory to L2 cache, and then a block is transferred from L2 cache to L1 cache. What is the total time taken for these transfers?

- **(A)** 222 nanoseconds
- **(B)** 888 nanoseconds
- **(C)** 902 nanoseconds
- **(D)** 968 nanoseconds

</details>

---

<details>
<summary><b>2009</b> · 6 questions</summary>

### 1. GATE CSE 2009 · Q7

**Topic:** Memory Interfacing and Hierarchy (03.04)  
*MCQ, 1 mark*

How many 32K × 1 RAM chips are needed to provide a memory capacity of 256 K-bytes?

- **(A)** 8
- **(B)** 32
- **(C)** 64
- **(D)** 128

### 2. GATE CSE 2009 · Q8

**Topic:** IO Interface (03.06)  
*MCQ, 1 mark*

A CPU generally handles an interrupt by executing an interrupt service routine

- **(A)** as soon as an interrupt is raised.
- **(B)** by checking the interrupt register at the end of fetch cycle.
- **(C)** by checking the interrupt register after finishing the execution of the current instruction.
- **(D)** by checking the interrupt register at fixed time intervals.

### 3. GATE CSE 2009 · Q28

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Consider a 4 stage pipeline processor. The number of cycles needed by the four instructions I1, I2, I3, I4 in stages S1, S2, S3, S4 is shown below:

| | S1 | S2 | S3 | S4 |
|---|:-:|:-:|:-:|:-:|
| I1 | 2 | 1 | 1 | 1 |
| I2 | 1 | 3 | 2 | 2 |
| I3 | 2 | 1 | 1 | 3 |
| I4 | 1 | 2 | 2 | 2 |

What is the number of cycles needed to execute the following loop?

`for (i = 1 to 2) {I1; I2; I3; I4;}`

- **(A)** 16
- **(B)** 23
- **(C)** 28
- **(D)** 30

### 4. GATE CSE 2009 · Q29

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

Consider a 4-way set associative cache (initially empty) with total 16 cache blocks. The main memory consists of 256 blocks and the request for memory blocks is in the following order:

0, 255, 1, 4, 3, 8, 133, 159, 216, 129, 63, 8, 48, 32, 73, 92, 155.

Which one of the following memory block will NOT be in cache if LRU replacement policy is used?

- **(A)** 3
- **(B)** 8
- **(C)** 129
- **(D)** 216

### 5. GATE CSE 2009 · Q51

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

A hard disk has 63 sectors per track, 10 platters each with 2 recording surfaces and 1000 cylinders. The address of a sector is given as a triple $\langle c, h, s \rangle$, where $c$ is the cylinder number, $h$ is the surface number and $s$ is the sector number. Thus, the 0th sector is addressed as $\langle 0,0,0 \rangle$, the 1st sector as $\langle 0,0,1 \rangle$, and so on.

The address $\langle 400,16,29 \rangle$ corresponds to sector number:

- **(A)** 505035
- **(B)** 505036
- **(C)** 505037
- **(D)** 505038

### 6. GATE CSE 2009 · Q52

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

*(Same disk as in the previous question.)* The address of 1039th sector is

- **(A)** $\langle 0,15,31 \rangle$
- **(B)** $\langle 0,16,30 \rangle$
- **(C)** $\langle 0,16,31 \rangle$
- **(D)** $\langle 0,17,31 \rangle$

</details>

---

<details>
<summary><b>2008</b> · 13 questions</summary>

### 1. GATE CSE 2008 · Q32

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

For a magnetic disk with concentric circular tracks, the seek latency is not linearly proportional to the seek distance due to

- **(A)** non-uniform distribution of requests
- **(B)** arm starting and stopping inertia
- **(C)** higher capacity of tracks on the periphery of the platter
- **(D)** use of unfair arm scheduling policies

### 2. GATE CSE 2008 · Q33

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

Which of the following is/are true of the auto-increment addressing mode?

- I. It is useful in creating self-relocating code
- II. If it is included in an Instruction Set Architecture, then an additional ALU is required for effective address calculation
- III. The amount of increment depends on the size of the data item accessed

- **(A)** I only
- **(B)** II only
- **(C)** III only
- **(D)** II and III only

### 3. GATE CSE 2008 · Q34

**Topic:** IO Interface (03.06)  
*MCQ, 2 marks*

Which of the following must be true for the RFE (Return from Exception) instruction on a general purpose processor?

- I. It must be a trap instruction
- II. It must be a privileged instruction
- III. An exception cannot be allowed to occur during execution of an RFE instruction

- **(A)** I only
- **(B)** II only
- **(C)** I and II only
- **(D)** I, II and III only

### 4. GATE CSE 2008 · Q35

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

For inclusion to hold between two cache levels L1 and L2 in a multi-level cache hierarchy, which of the following are necessary?

- I. L1 must be a write-through cache
- II. L2 must be a write-through cache
- III. The associativity of L2 must be greater than that of L1
- IV. The L2 cache must be at least as large as the L1 cache

- **(A)** IV only
- **(B)** I and IV only
- **(C)** I, III and IV only
- **(D)** I, II, III and IV

### 5. GATE CSE 2008 · Q36

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Which of the following are NOT true in a pipelined processor?

- I. Bypassing can handle all RAW hazards.
- II. Register renaming can eliminate all register carried WAR hazards.
- III. Control hazard penalties can be eliminated by dynamic branch prediction.

- **(A)** I and II only
- **(B)** I and III only
- **(C)** II and III only
- **(D)** I, II and III

### 6. GATE CSE 2008 · Q37

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

The use of multiple register windows with overlap causes a reduction in the number of memory accesses for

- I. function locals and parameters
- II. register saves and restores
- III. instruction fetches

- **(A)** I only
- **(B)** II only
- **(C)** III only
- **(D)** I, II and III

### 7. GATE CSE 2008 · Q38

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

In an instruction execution pipeline, the earliest that the data TLB (Translation Lookaside Buffer) can be accessed is

- **(A)** before effective address calculation has started
- **(B)** during effective address calculation
- **(C)** after effective address calculation has completed
- **(D)** after data cache lookup has completed

### 8. GATE CSE 2008 · Q64

**Topic:** IO Interface (03.06)  
*MCQ, 2 marks*

Which of the following statements about synchronous and asynchronous I/O is NOT true?

- **(A)** An ISR is invoked on completion of I/O in synchronous I/O but not in asynchronous I/O
- **(B)** In both synchronous and asynchronous I/O, an ISR (Interrupt Service Routine) is invoked after completion of the I/O
- **(C)** A process making a synchronous I/O call waits until I/O is complete, but a process making an asynchronous I/O call does not wait for completion of the I/O
- **(D)** In the case of synchronous I/O, the process waiting for the completion of I/O is woken up by the ISR that is invoked after the completion of I/O

### 9. GATE CSE 2008 · Q71

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

Consider a machine with a 2-way set associative data cache of size 64 Kbytes and block size 16 bytes. The cache is managed using 32 bit virtual addresses and the page size is 4 Kbytes. A program to be run on this machine begins as follows:

```c
double ARR[1024][1024];
int i, j;

/* Initialize array ARR to 0.0 */
for (i = 0; i < 1024; i++)
    for (j = 0; j < 1024; j++)
        ARR[i][j] = 0.0;
```

The size of double is 8 Bytes. Array ARR is located in memory starting at the beginning of virtual page 0xFF000 and stored in row major order. The cache is initially empty and no pre-fetching is done. The only data memory references made by the program are those to array ARR.

The total size of the tags in the cache directory is

- **(A)** 32 Kbits
- **(B)** 34 Kbits
- **(C)** 64 Kbits
- **(D)** 68 Kbits

### 10. GATE CSE 2008 · Q72

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

*(Same machine and program as in the previous question.)* Which of the following array elements has the same cache index as `ARR[0][0]`?

- **(A)** `ARR[0][4]`
- **(B)** `ARR[4][0]`
- **(C)** `ARR[0][5]`
- **(D)** `ARR[5][0]`

### 11. GATE CSE 2008 · Q73

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

*(Same machine and program as in Q71.)* The cache hit ratio for this initialization loop is

- **(A)** 0%
- **(B)** 25%
- **(C)** 50%
- **(D)** 75%

### 12. GATE CSE 2008 · Q76

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Delayed branching can help in the handling of control hazards.

For all delayed conditional branch instructions, irrespective of whether the condition evaluates to true or false,

- **(A)** the instruction following the conditional branch instruction in memory is executed
- **(B)** the first instruction in the fall through path is executed
- **(C)** the first instruction in the taken path is executed
- **(D)** the branch takes longer to execute than any other instruction

### 13. GATE CSE 2008 · Q77

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

The following code is to run on a pipelined processor with one branch delay slot:

```text
I1: ADD R2 ← R7 + R8
I2: SUB R4 ← R5 − R6
I3: ADD R1 ← R2 + R3
I4: STORE Memory[R4] ← R1
    BRANCH to Label if R1 == 0
```

Which of the instructions I1, I2, I3 or I4 can legitimately occupy the delay slot without any other program modification?

- **(A)** I1
- **(B)** I2
- **(C)** I3
- **(D)** I4

</details>

---

<details>
<summary><b>2007</b> · 10 questions</summary>

### 1. GATE CSE 2007 · Q10

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 1 mark*

Consider a 4-way set associative cache consisting of 128 lines with a line size of 64 words. The CPU generates a 20-bit address of a word in main memory. The number of bits in the TAG, LINE and WORD fields are respectively:

- **(A)** 9, 6, 5
- **(B)** 7, 7, 6
- **(C)** 7, 5, 8
- **(D)** 9, 5, 6

### 2. GATE CSE 2007 · Q11

**Topic:** Magnetic disk (outside the 2027 COA syllabus)  
*MCQ, 1 mark*

Consider a disk pack with 16 surfaces, 128 tracks per surface and 256 sectors per track. 512 bytes of data are stored in a bit serial manner in a sector. The capacity of the disk pack and the number of bits required to specify a particular sector in the disk are respectively:

- **(A)** 256 Mbyte, 19 bits
- **(B)** 256 Mbyte, 28 bits
- **(C)** 512 Mbyte, 20 bits
- **(D)** 64 Gbyte, 28 bits

### 3. GATE CSE 2007 · Q35

**Topic:** ALU Design (03.02)  
*MCQ, 2 marks*

In a look-ahead carry generator, the carry generate function $G_i$ and the carry propagate function $P_i$ for inputs $A_i$ and $B_i$ are given by:

$$P_i = A_i \oplus B_i \quad\text{and}\quad G_i = A_iB_i$$

The expressions for the sum bit $S_i$ and the carry bit $C_{i+1}$ of the look-ahead carry adder are given by:

$$S_i = P_i \oplus C_i$$

$$C_{i+1} = G_i + P_iC_i$$

where $C_0$ is the input carry.

Consider a two-level logic implementation of the look-ahead carry generator. Assume that all $P_i$ and $G_i$ are available for the carry generator circuit and that the AND and OR gates can have any number of inputs. The number of AND gates and OR gates needed to implement the look-ahead carry generator for a 4-bit adder with $S_3, S_2, S_1, S_0$ and $C_4$ as its outputs are respectively:

- **(A)** 6, 3
- **(B)** 10, 4
- **(C)** 6, 4
- **(D)** 10, 5

### 4. GATE CSE 2007 · Q37

**Topic:** Instruction Pipelining and Hazards (03.07)  
*MCQ, 2 marks*

Consider a pipelined processor with the following four stages:

- IF: Instruction Fetch
- ID: Instruction Decode and Operand Fetch
- EX: Execute
- WB: Write Back

The IF, ID and WB stages take one clock cycle each to complete the operation. The number of clock cycles for the EX stage depends on the instruction. The ADD and SUB instructions need 1 clock cycle and the MUL instruction needs 3 clock cycles in the EX stage. Operand forwarding is used in the pipelined processor. What is the number of clock cycles taken to complete the following sequence of instructions?

| Instruction | Meaning |
|---|---|
| `ADD R2, R1, R0` | R2 ← R1 + R0 |
| `MUL R4, R3, R2` | R4 ← R3 * R2 |
| `SUB R6, R5, R4` | R6 ← R5 − R4 |

- **(A)** 7
- **(B)** 8
- **(C)** 10
- **(D)** 14

### 5. GATE CSE 2007 · Q54

**Topic:** Minimum registers (outside the 2027 COA syllabus)  
*MCQ, 2 marks*

In a simplified computer the instructions are:

| Instruction | Meaning |
|---|---|
| OP $R_j$, $R_i$ | Performs $R_j$ OP $R_i$ and stores the result in register $R_i$. |
| OP $m$, $R_i$ | Performs *val* OP $R_i$ and stores the result in $R_i$. *val* denotes the content of memory location $m$. |
| MOV $m$, $R_i$ | Moves the content of memory location $m$ to register $R_i$. |
| MOV $R_i$, $m$ | Moves the content of register $R_i$ to memory location $m$. |

The computer has only two registers, and OP is either ADD or SUB. Consider the following basic block:

```text
t1 = a + b
t2 = c + d
t3 = e - t2
t4 = t1 - t3
```

Assume that all operands are initially in memory. The final value of the computation should be in memory. What is the minimum number of MOV instructions in the code generated for this basic block?

- **(A)** 2
- **(B)** 3
- **(C)** 5
- **(D)** 6

### 6. GATE CSE 2007 · Q71

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

Consider the following program segment. Here R1, R2 and R3 are the general purpose registers.

| | Instruction | Operation | Size (words) |
|---|---|---|:-:|
| | `MOV R1, (3000)` | R1 ← M[3000] | 2 |
| LOOP: | `MOV R2, (R3)` | R2 ← M[R3] | 1 |
| | `ADD R2, R1` | R2 ← R1 + R2 | 1 |
| | `MOV (R3), R2` | M[R3] ← R2 | 1 |
| | `INC R3` | R3 ← R3 + 1 | 1 |
| | `DEC R1` | R1 ← R1 − 1 | 1 |
| | `BNZ LOOP` | Branch on not zero | 2 |
| | `HALT` | Stop | 1 |

Assume that the content of memory location 3000 is 10 and the content of the register R3 is 2000. The content of each of the memory locations from 2000 to 2010 is 100. The program is loaded from the memory location 1000. All the numbers are in decimal.

Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is

- **(A)** 10
- **(B)** 11
- **(C)** 20
- **(D)** 21

### 7. GATE CSE 2007 · Q72

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

*(Same program as in the previous question.)* Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is

- **(A)** 100
- **(B)** 101
- **(C)** 102
- **(D)** 110

### 8. GATE CSE 2007 · Q73

**Topic:** Instruction Set and Addressing Modes (03.01)  
*MCQ, 2 marks*

*(Same program as in Q71.)* Assume that the memory is byte addressable and the word size is 32 bits. If an interrupt occurs during the execution of the instruction "INC R3", what return address will be pushed on to the stack?

- **(A)** 1005
- **(B)** 1020
- **(C)** 1024
- **(D)** 1040

### 9. GATE CSE 2007 · Q80

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

Consider a machine with a byte addressable main memory of $2^{16}$ bytes. Assume that a direct mapped data cache consisting of 32 lines of 64 bytes each is used in the system. A 50 × 50 two-dimensional array of bytes is stored in the main memory starting from memory location 1100H. Assume that the data cache is initially empty. The complete array is accessed twice. Assume that the contents of the data cache do not change in between the two accesses.

How many data cache misses will occur in total?

- **(A)** 48
- **(B)** 50
- **(C)** 56
- **(D)** 59

### 10. GATE CSE 2007 · Q81

**Topic:** Cache Memory Mapping (03.05)  
*MCQ, 2 marks*

*(Same machine and array as in the previous question.)* Which of the following lines of the data cache will be replaced by new blocks in accessing the array for the second time?

- **(A)** line 4 to line 11
- **(B)** line 4 to line 12
- **(C)** line 0 to line 7
- **(D)** line 0 to line 8

</details>

---

## Questions per topic

| Topic | Questions |
|---|:-:|
| Instruction Set and Addressing Modes (03.01) | 26 |
| ALU Design (03.02) | 12 |
| Control Unit Design (03.03) | 5 |
| Memory Interfacing and Hierarchy (03.04) | 24 |
| Cache Memory Mapping (03.05) | 39 |
| IO Interface (03.06) | 15 |
| Instruction Pipelining and Hazards (03.07) | 37 |
| Magnetic disk (outside the 2027 COA syllabus) | 13 |
| Minimum registers (outside the 2027 COA syllabus) | 6 |
