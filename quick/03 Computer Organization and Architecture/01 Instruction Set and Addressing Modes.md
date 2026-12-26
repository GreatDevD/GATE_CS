---
title: Instruction Set and Addressing Modes
---

## Formulas

| What | Formula |
|---|---|
| Address bits | $\lceil \log_2 N \rceil$ for $N$ addressable units |
| Instruction length | sum of all fields; ceiling for **each** field |
| $k$-bit immediate | max $2^k-1$ unsigned; $-2^{k-1}$ to $2^{k-1}-1$ signed |
| Branch offset | target − (branch address + branch length) |
| Expanding opcode | free prefixes $\times 2^k$; in general $\sum n_i 2^{b_i} \le 2^L$ |
| CPU time | $IC \times CPI \times t$, with $t = 1/f$ |
| Average CPI | $\sum \text{fraction}_i \times CPI_i$ |
| MIPS | $f / (CPI \times 10^6)$, with $f$ in Hz |
| Speedup of X over Y | $ET_Y / ET_X$ |
| Amdahl | $\dfrac{1}{(1-F) + F/S}$ |
| Amdahl limit | $\dfrac{1}{1-F}$; $F$ = fraction of old **time** |
| Register windows | $g + w(l + c)$ in total |
| One window | $g + l + 2c$ |

## CPU organizations

| Type | ALU operands | Format |
|---|---|---|
| Stack | Both on TOS | 0-address (PUSH and POP still have an address) |
| Accumulator | AC + memory or register | 1-address |
| Register-memory | Register + register or memory; result in the first | 2-address |
| Load-store | Registers only | 3-address |

4-address is unused because the PC gives the next instruction.

## Addressing modes

Cost of one operand after instruction fetch. MR = memory reference, RR = register reference.

| Mode | EA | Cost | Use |
|---|---|---|---|
| Implied | none | 0 | `CLC`, stack `ADD` |
| Immediate `#5` | none | 0 | Constants |
| Register `R1` | register | 1 RR | Local variables |
| Direct `[A]` | $A$ | 1 MR | Static variables |
| Register indirect `(R)` | $[R]$ | 1 RR + 1 MR | Pointers |
| Memory indirect `@A` | $[A]$ | 2 MR | Pointers |
| Indexed `A(Ri)` | $A + [R_i]$ | 1 RR + 1 ALU + 1 MR | Random array access |
| Indirect indexed | $[A + [R_i]]$ | 1 RR + 1 ALU + 2 MR | Array of pointers |
| Auto-indexed | $[R]$ or $[R] \pm$ step | 1 RR + 1 ALU + 1 MR | Array walk |
| PC-relative | $PC + A$ | 1 ALU | Near branch, position-independent code |
| Base register | $[R_b] + A$ | 1 RR + 1 ALU | Other segment, relocation |

- **Pre** changes the register before the access, **post** after it.
- Default: auto-increment is **post**, auto-decrement is **pre**.
- PC in the formula is already the address of the **next** instruction.

## Memory reference count

Words fetched for the instruction + pointer reads + operand reads + result write.

`ADD [2000], R1` with 3 words: $3 + 1 + 1 = 5$ MR.

## RISC and CISC

RISC: few simple instructions, fixed length, few modes, only LOAD/STORE use memory, many registers, hardwired control, about 1 CPI when pipelined, low power. CISC is the opposite: variable length, many modes, memory operands, microprogrammed control.

## Shifts and flags

| Operation | Bit that enters |
|---|---|
| SHR, SHL, arithmetic left | 0 |
| SAR | Copy of the MSB (sign kept) |
| ROR, ROL | The bit that fell out |
| RCR, RCL | Old CY; the bit that fell out becomes CY ($n+1$ bit ring) |

- INC and DEC leave CY unchanged.
- CMP sets flags only. Unsigned: equal → Z = 1; $R0 < R1$ → CY = 1.

## Endianness

Little endian: least significant byte at the lowest address. Reverse **bytes**, not digits. `0x1A2B3C4D` at 100 is stored as `4D 3C 2B 1A`.

## Do not confuse

| Pair | Difference |
|---|---|
| Indexed and base | Indexed: start address in the instruction, index in the register. Base: start address in the register, distance in the instruction |
| Register and register indirect | Operand in the register; address in the register |
| Direct and immediate | `[5]` reads memory; `#5` is the value 5 |
| Relocation and position independence | Base and PC-relative both relocate; only PC-relative needs no change at all |
| $CPI \times t$ and CPU time | One instruction; the whole program (multiply by $IC$) |
| Fraction of instructions and of time | Amdahl's $F$ is time |
| SAR and SHR | SAR keeps the sign; SHR puts 0 in the MSB |

## Background (outside the 2027 syllabus)

- Von Neumann: one memory for code and data. Harvard: two memories, so fetch and data access can overlap.
- Flynn: SISD uniprocessor, SIMD vector and array, MISD not built commercially, MIMD multiprocessors (SMP and NUMA share memory; clusters do not).
