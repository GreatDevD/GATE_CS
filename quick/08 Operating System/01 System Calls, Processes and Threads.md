---
title: System Calls, Processes and Threads
---

## OS basics

- OS = resource manager between user and hardware. Goals: convenience, efficiency.
- **Multiprogramming:** switch when the process waits. **Multitasking:** switch when it waits or its quantum ends. **Multiprocessing:** several CPUs.
- Needs: address translation, DMA, two CPU modes.

## System calls and modes

- System call → trap → table indexed by call number → kernel routine → return.
- Parameters: registers (few), block (address in a register), stack.
- Five types: process control, file, device, information, communication.

| Mode bit | Mode | Runs |
|:-:|---|---|
| 0 | Kernel | OS, privileged instructions |
| 1 | User | Applications |

- **Privileged:** set timer, disable interrupts, change page table or base/limit registers, I/O, halt.
- **Not privileged:** trap instruction, read clock, arithmetic.
- Start-up is in kernel mode. The hardware changes the bit on a trap.

## Interrupts

Finish current instruction → save PC, PSW → load ISR address → run ISR → restore.

- External: maskable, non-maskable. Internal: system call (on purpose), exception (divide by 0).

## Process

- Text, data (globals), heap ↑, stack ↓ (parameters, return address, locals).
- PCB: state, PID, PC, registers, memory limits, open files, priority. Kernel structure, doubly linked list.
- Context switch = save in PCB + load from the other PCB. Pure overhead.

## States

| Transition | Cause |
|---|---|
| Ready → running | Dispatch |
| Running → ready | Quantum over, higher priority |
| Running → waiting | I/O or event |
| Waiting → ready | I/O done |
| Suspended wait → suspended ready | I/O done while on disk |

**Never:** waiting → running, ready → waiting, new → running.

With $n$ processes, $c$ CPUs: running ≤ $c$, waiting ≤ $n$.

## fork, exec, wait, exit

- `fork()` returns 0 to the child, child's PID to the parent, negative on failure.
- $n$ forks in series: $2^n$ processes, $2^n - 1$ children.

| Code | Result |
|---|:-:|
| `fork() && fork()` | 3 processes |
| `fork() \|\| fork()` | 3 processes |
| Loop $n$ times: `fork(); printf` | $2^{n+1} - 2$ prints |
| Loop $n$ times, child breaks | $n + 1$ processes |

- Same virtual address, separate copies. Open files share the offset.
- Copy-on-write: shared read-only pages, copied on the first write by either.
- `exec()`: same PID, new program, never returns on success.
- Zombie: ended, not yet waited for. Orphan: parent ended first.

## Threads

- **Own:** PC, registers, stack. **Shared:** code, globals, heap, open files.
- Benefits: responsiveness, sharing, economy, multiprocessor use.

| | User level | Kernel level |
|---|---|---|
| Known to the kernel | No | Yes |
| Switch | Fast, no mode switch | Slower |
| One blocks | All blocked | Others run |
| Several CPUs | No | Yes |

- **Many to one:** like user level. **One to one:** parallel, but a limit on threads. **Many to many:** kernel threads ≤ user threads, best of both.

## Don't confuse

- Mode switch (same process, cheap) and context switch (another process, costly).
- Trap and exception are synchronous. An interrupt is asynchronous.
- Children $2^n-1$, processes $2^n$.
- Concurrent (taking turns) and parallel (same instant).
- Program is passive, process is active.
