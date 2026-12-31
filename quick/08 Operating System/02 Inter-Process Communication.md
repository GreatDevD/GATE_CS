---
title: Inter-Process Communication
---

## Basics

- **Cooperating** process: can affect others or be affected. Any process that shares data is cooperating.
- Why: information sharing, modularity, computation speed-up.

## Two models

| | Shared memory | Message passing |
|---|---|---|
| Kernel | Set-up only | Every send and receive |
| Speed | Faster | Slower |
| Synchronisation | By the processes | By the kernel |
| Best for | Large data | Small data, different computers |

## Link

| | Direct | Indirect (mailbox, port) |
|---|---|---|
| Names | The process | The mailbox |
| Processes per link | Exactly 2 | 2 or more |

- Every pair of $n$ processes: $\dfrac{n(n-1)}{2}$ direct links.

## Blocking = synchronous

- Blocking send: wait until received. Non-blocking send: continue.
- Blocking receive: wait for a message. Non-blocking receive: message or null.
- Blocking send + blocking receive = **rendezvous**.

## Buffer capacity

| Capacity | Sender waits |
|---|---|
| Zero | Always |
| Bounded $n$ | Only if full |
| Unbounded | Never |

## Pipe

- `pipe(fd)` before `fork()`. `fd[0]` = read, `fd[1]` = write. One way.
- Empty and a writer exists: reader waits. Empty and all write ends closed: `read()` returns 0.
- Full: writer waits.
- Ordinary pipe: related processes. Named pipe (FIFO): any processes.

## Circular buffer of size $n$

- Empty: `in == out`. Full: `(in + 1) % n == out`.
- Items $= (in - out) \bmod n$. Maximum $n - 1$.

## Don't confuse

- Global variable after `fork()`: separate copies. Shared region: one copy.
- Shared memory still needs the kernel once, for the set-up.
- Threads share globals; processes do not.
