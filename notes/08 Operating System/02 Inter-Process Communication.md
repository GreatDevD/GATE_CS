---
title: Inter-Process Communication
---

Processes have separate address spaces, so one process cannot simply read the data of another. **Inter-process communication (IPC)** is the set of ways in which the OS lets them exchange data. There are two basic models: **shared memory** and **message passing**.

## Independent and cooperating processes

<svg viewBox="0 0 320 110" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="90" y="6" width="140" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="160.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">Concurrent processes</text>
<rect x="20" y="70" width="120" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="89.0" text-anchor="middle" font-size="10.5" fill="#111">Independent</text>
<rect x="180" y="70" width="120" height="30" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="240.0" y="89.0" text-anchor="middle" font-size="10.5" fill="#111">Cooperating</text>
<polyline points="160,32 80,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="80,69 88.0,69.1 85.1,62.8" fill="#1a5fb4"/>
<polyline points="160,32 240,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="240,69 234.9,62.8 232.0,69.1" fill="#1a5fb4"/>
</g>
</svg>

| Independent process | Cooperating process |
|---|---|
| Cannot affect other processes and is not affected by them | Can affect other processes or be affected by them |
| Shares no data | **Any process that shares data is cooperating** |

**Why processes cooperate**

1. **Information sharing:** several processes use the same data or resource at the same time.
2. **Modularity:** a complex task is divided into several easy ones.
3. **Computation speed-up:** a task is divided into subtasks that run concurrently.

To get these benefits, the processes need IPC.

## The two models

<svg viewBox="0 0 340 190" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="13" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Shared memory</text>
<text x="258" y="13" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Message passing</text>
<rect x="30" y="22" width="100" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="42.0" text-anchor="middle" font-size="10.5" fill="#111">Process A</text>
<rect x="30" y="54" width="100" height="32" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="74.0" text-anchor="middle" font-size="10.5" fill="#111">Shared memory</text>
<rect x="30" y="86" width="100" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="106.0" text-anchor="middle" font-size="10.5" fill="#111">Process B</text>
<rect x="30" y="118" width="100" height="32" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<rect x="30" y="150" width="100" height="32" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="170.0" text-anchor="middle" font-size="10.5" fill="#111">Kernel</text>
<polyline points="30,38 12,38 12,66 29,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="29,66 21.8,62.5 21.8,69.5" fill="#1a5fb4"/>
<polyline points="130,102 148,102 148,74 131,74" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="131,74 138.2,77.5 138.2,70.5" fill="#1a5fb4"/>
<rect x="200" y="22" width="118" height="40" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="259.0" y="46.0" text-anchor="middle" font-size="10.5" fill="#111">Process A</text>
<rect x="200" y="62" width="118" height="40" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="259.0" y="86.0" text-anchor="middle" font-size="10.5" fill="#111">Process B</text>
<rect x="200" y="102" width="118" height="40" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<rect x="200" y="142" width="118" height="40" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="259.0" y="166.0" text-anchor="middle" font-size="10.5" fill="#111">Kernel: message queue</text>
<polyline points="200,42 180,42 180,162 199,162" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="199,162 191.8,158.5 191.8,165.5" fill="#1a5fb4"/>
<polyline points="318,162 332,162 332,82 319,82" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="319,82 326.2,85.5 326.2,78.5" fill="#1a5fb4"/>
<text x="176" y="110" text-anchor="end" font-size="9.5" fill="#111">send</text>
<text x="259" y="126" text-anchor="middle" font-size="9.5" fill="#111">receive →</text>
</g>
</svg>

### Shared memory

A region of memory is set up that belongs to the address space of all cooperating processes. They exchange information by reading and writing this region.

### Message passing

Processes communicate **and synchronise** by sending messages. There must be a **communication link** between them. The facility gives two operations:

- `send(message)`
- `receive(message)`

| Message size | System-level implementation |
|---|---|
| Fixed | Simple |
| Variable | More complex |

### Comparison

| | Shared memory | Message passing |
|---|---|---|
| Kernel needed | Only to **set up** the region | For **every** send and receive |
| Speed | Faster | Slower: system calls and copying |
| Harder part | Protection and synchronisation: the processes must do this themselves | Little for the programmer; the kernel does it |

> [!IMPORTANT]
> After the set-up, shared memory accesses are ordinary memory accesses. The kernel does not help, and it also does not protect: two processes that write at the same time can cause a **race condition** (topic 08.03).

## How a link is implemented

The physical link matters less than the logical one: how do the processes name each other, do they wait, and where are messages kept?

<svg viewBox="0 0 340 110" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="90" y="6" width="160" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">Implementing the link</text>
<rect x="4" y="66" width="106" height="36" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="57.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">Direct or</text>
<text x="57.0" y="94.0" text-anchor="middle" font-size="10" fill="#111">indirect</text>
<polyline points="170,32 57,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="57,65 64.9,66.3 62.9,59.6" fill="#1a5fb4"/>
<rect x="117" y="66" width="106" height="36" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">Synchronous or</text>
<text x="170.0" y="94.0" text-anchor="middle" font-size="10" fill="#111">asynchronous</text>
<polyline points="170,32 170,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="170,65 173.5,57.8 166.5,57.8" fill="#1a5fb4"/>
<rect x="230" y="66" width="106" height="36" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="283.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">Automatic or</text>
<text x="283.0" y="94.0" text-anchor="middle" font-size="10" fill="#111">explicit buffering</text>
<polyline points="170,32 283,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="283,65 277.1,59.6 275.1,66.3" fill="#1a5fb4"/>
</g>
</svg>

### Direct and indirect communication

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="13" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Direct</text>
<circle cx="30" cy="60" r="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="30" y="64" text-anchor="middle" font-size="11" fill="#111">P</text>
<circle cx="130" cy="60" r="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="130" y="64" text-anchor="middle" font-size="11" fill="#111">Q</text>
<polyline points="50,60 109,60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="109,60 101.8,56.5 101.8,63.5" fill="#1a5fb4"/>
<text x="80" y="52" text-anchor="middle" font-size="9.5" fill="#111">link</text>
<text x="80" y="104" text-anchor="middle" font-size="10" fill="#111">send(Q, m)</text>
<text x="80" y="120" text-anchor="middle" font-size="10" fill="#111">receive(P, m)</text>
<text x="256" y="13" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Indirect</text>
<circle cx="192" cy="40" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="192" y="44" text-anchor="middle" font-size="11" fill="#111">P</text>
<circle cx="192" cy="90" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="192" y="94" text-anchor="middle" font-size="11" fill="#111">R</text>
<rect x="234" y="48" width="50" height="34" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="259.0" y="69.0" text-anchor="middle" font-size="10" fill="#111">port A</text>
<circle cx="318" cy="65" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="318" y="69" text-anchor="middle" font-size="11" fill="#111">Q</text>
<polyline points="209,44 233,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="233,58 228.5,51.4 225.0,57.4" fill="#1a5fb4"/>
<polyline points="209,86 233,72" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="233,72 225.0,72.6 228.5,78.6" fill="#1a5fb4"/>
<polyline points="284,65 300,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="300,65 292.8,61.5 292.8,68.5" fill="#1a5fb4"/>
<text x="256" y="122" text-anchor="middle" font-size="10" fill="#111">send(A, m)</text>
<text x="256" y="138" text-anchor="middle" font-size="10" fill="#111">receive(A, m)</text>
</g>
</svg>

**Direct:** each process names the other one.

- `send(Q, message)`: send a message to process Q.
- `receive(P, message)`: receive a message from process P.

**Indirect:** messages are sent to and taken from a **mailbox** or **port**.

- `send(A, message)`: send a message to port A.
- `receive(A, message)`: receive a message from port A.

| | Direct | Indirect |
|---|---|---|
| Link exists if | The processes know each other's ID; it is set up automatically | Both use the **same port** |
| Processes per link | **Exactly two** | **Two or more** |

### Synchronous and asynchronous communication

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="4" width="120" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="20.0" text-anchor="middle" font-size="10.5" fill="#111">Message passing</text>
<rect x="30" y="54" width="110" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="85.0" y="67.0" text-anchor="middle" font-size="10" fill="#111">Synchronous</text>
<text x="85.0" y="79.0" text-anchor="middle" font-size="10" fill="#111">(blocking)</text>
<rect x="200" y="54" width="110" height="30" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="255.0" y="67.0" text-anchor="middle" font-size="10" fill="#111">Asynchronous</text>
<text x="255.0" y="79.0" text-anchor="middle" font-size="10" fill="#111">(non-blocking)</text>
<polyline points="170,28 85,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="85,53 92.9,54.3 90.9,47.6" fill="#1a5fb4"/>
<polyline points="170,28 255,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="255,53 249.1,47.6 247.1,54.3" fill="#1a5fb4"/>
<rect x="4" y="112" width="76" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="42.0" y="125.25" text-anchor="middle" font-size="9.5" fill="#111">Blocking</text>
<text x="42.0" y="136.75" text-anchor="middle" font-size="9.5" fill="#111">send</text>
<polyline points="85,84 42,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="42,111 50.0,110.1 46.3,104.2" fill="#1a5fb4"/>
<rect x="90" y="112" width="76" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="128.0" y="125.25" text-anchor="middle" font-size="9.5" fill="#111">Blocking</text>
<text x="128.0" y="136.75" text-anchor="middle" font-size="9.5" fill="#111">receive</text>
<polyline points="85,84 128,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="128,111 123.7,104.2 120.0,110.1" fill="#1a5fb4"/>
<rect x="174" y="112" width="76" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="212.0" y="125.25" text-anchor="middle" font-size="9.5" fill="#111">Non-blocking</text>
<text x="212.0" y="136.75" text-anchor="middle" font-size="9.5" fill="#111">send</text>
<polyline points="255,84 212,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="212,111 220.0,110.1 216.3,104.2" fill="#1a5fb4"/>
<rect x="260" y="112" width="76" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="298.0" y="125.25" text-anchor="middle" font-size="9.5" fill="#111">Non-blocking</text>
<text x="298.0" y="136.75" text-anchor="middle" font-size="9.5" fill="#111">receive</text>
<polyline points="255,84 298,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="298,111 293.7,104.2 290.0,110.1" fill="#1a5fb4"/>
</g>
</svg>

| Operation | Behaviour |
|---|---|
| Blocking send | The sender waits until the message is received by the receiver or the mailbox |
| Non-blocking send | The sender sends and continues |
| Blocking receive | The receiver waits until a message is available |
| Non-blocking receive | The receiver gets a valid message or **null** at once |

Blocking = synchronous. Non-blocking = asynchronous. In a blocking send the acknowledgement of the receiver lets the sender continue.

### Buffering

Messages wait in a temporary queue, for direct and for indirect communication.

<svg viewBox="0 0 340 100" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="34" cy="44" r="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="34" y="48" text-anchor="middle" font-size="9" fill="#111">sender</text>
<circle cx="306" cy="44" r="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="306" y="48" text-anchor="middle" font-size="8.5" fill="#111">receiver</text>
<rect x="100" y="30" width="28" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="114.0" y="48.0" text-anchor="middle" font-size="9.5" fill="#111">m4</text>
<rect x="128" y="30" width="28" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="142.0" y="48.0" text-anchor="middle" font-size="9.5" fill="#111">m3</text>
<rect x="156" y="30" width="28" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="48.0" text-anchor="middle" font-size="9.5" fill="#111">m2</text>
<rect x="184" y="30" width="28" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="198.0" y="48.0" text-anchor="middle" font-size="9.5" fill="#111">m1</text>
<rect x="212" y="30" width="28" height="28" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="56,44 99,44" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,44 91.8,40.5 91.8,47.5" fill="#1a5fb4"/>
<polyline points="240,44 283,44" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="283,44 275.8,40.5 275.8,47.5" fill="#1a5fb4"/>
<text x="170" y="22" text-anchor="middle" font-size="10" fill="#111">queue of the link</text>
<text x="170" y="78" text-anchor="middle" font-size="10" fill="#111">zero: length 0 · bounded: n · unbounded: no limit</text>
</g>
</svg>

| Capacity | Queue length | When does the sender wait? |
|---|---|---|
| Zero | 0 | **Always**, until the receiver takes the message |
| Bounded | $n$ | Only when the queue is **full** |
| Unbounded | No limit | **Never** |

Zero capacity is a system **without** buffering (explicit). The other two are called **automatic** buffering.

## Extra (not in PDF)

**Rendezvous.** Blocking send together with blocking receive: both processes meet at the exchange. With zero capacity this always happens.

**Symmetric and asymmetric naming.** In symmetric direct communication both sides name the partner. In the asymmetric form only the sender names it, and `receive(id, message)` takes a message from any process and stores the sender in `id`.

**Number of links.** With direct communication there is exactly one link per pair. If each of $n$ processes talks to every other:

$$
\text{links} = \frac{n(n-1)}{2}
$$

**More reasons and choices.** Message passing also suits processes on **different computers**, where there is no common memory. It works well for small amounts of data; shared memory is better for large amounts.

### Pipes

A pipe is a buffer in the kernel with a write end and a read end.

<svg viewBox="0 0 340 120" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="34" width="80" height="44" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="46.0" y="53.75" text-anchor="middle" font-size="10.5" fill="#111">Parent</text>
<text x="46.0" y="66.25" text-anchor="middle" font-size="10.5" fill="#111">writes</text>
<rect x="254" y="34" width="80" height="44" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="294.0" y="53.75" text-anchor="middle" font-size="10.5" fill="#111">Child</text>
<text x="294.0" y="66.25" text-anchor="middle" font-size="10.5" fill="#111">reads</text>
<rect x="124" y="44" width="92" height="24" rx="10" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="60.0" text-anchor="middle" font-size="10" fill="#111">pipe (kernel)</text>
<polyline points="86,56 123,56" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="123,56 115.8,52.5 115.8,59.5" fill="#1a5fb4"/>
<polyline points="216,56 253,56" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="253,56 245.8,52.5 245.8,59.5" fill="#1a5fb4"/>
<text x="104" y="48" text-anchor="middle" font-size="9.5" fill="#111">fd[1]</text>
<text x="234" y="48" text-anchor="middle" font-size="9.5" fill="#111">fd[0]</text>
<text x="170" y="102" text-anchor="middle" font-size="10" fill="#111">one direction only, first in first out</text>
</g>
</svg>

```c
int fd[2];
pipe(fd);
if (fork() == 0) {     /* child */
    int m;
    close(fd[1]);
    read(fd[0], &m, sizeof(m));
    printf("%d\n", m); /* 7 */
} else {               /* parent */
    int n = 7;
    close(fd[0]);
    write(fd[1], &n, sizeof(n));
    wait(NULL);
}
```

`fd[0]` is the read end and `fd[1]` the write end. Each process closes the end that it does not use.

| Situation | Result |
|---|---|
| Read, pipe empty, a write end is open | Reader **waits** |
| Read, pipe empty, **all** write ends closed | `read()` returns **0** (end of file) |
| Write, pipe full | Writer **waits** |
| Write, all read ends closed | Error; the writer gets the signal SIGPIPE |

| | Ordinary pipe | Named pipe (FIFO) |
|---|---|---|
| Used between | Related processes (parent and child), because the descriptors are inherited by `fork()` | Any processes that know its name |
| Life | Ends when the processes close it | Stays in the file system until it is deleted |
| Direction | One way | One way at a time in Unix |

`pipe()` must be called **before** `fork()`. For two-way communication use two pipes.

### Signals

A signal is a small notice sent to a process, for example SIGKILL or SIGINT (Ctrl+C). It carries a number, not data. A process can handle most signals itself, but not SIGKILL.

### Shared memory calls in Unix

| Step | System V | POSIX |
|---|---|---|
| Create the region | `shmget()` | `shm_open()`, `ftruncate()` |
| Attach it to the address space | `shmat()` | `mmap()` |
| Detach it | `shmdt()` | `munmap()` |

A normal global variable is **not** shared after `fork()`: each process has its own copy. Only a region made in this way is shared. (Threads of one process share globals without any IPC.)

### Producer and consumer with a shared buffer

A shared circular array of size $n$. `in` is the next free place, `out` the first full one.

<svg viewBox="0 0 330 114" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="24" y="34" width="35" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="41" y="78" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<rect x="59" y="34" width="35" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="76" y="78" text-anchor="middle" font-size="9.5" fill="#111">1</text>
<rect x="94" y="34" width="35" height="30" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="111.5" y="53.0" text-anchor="middle" font-size="9.5" fill="#111">item</text>
<text x="111" y="78" text-anchor="middle" font-size="9.5" fill="#111">2</text>
<rect x="129" y="34" width="35" height="30" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="146.5" y="53.0" text-anchor="middle" font-size="9.5" fill="#111">item</text>
<text x="146" y="78" text-anchor="middle" font-size="9.5" fill="#111">3</text>
<rect x="164" y="34" width="35" height="30" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="181.5" y="53.0" text-anchor="middle" font-size="9.5" fill="#111">item</text>
<text x="181" y="78" text-anchor="middle" font-size="9.5" fill="#111">4</text>
<rect x="199" y="34" width="35" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="216" y="78" text-anchor="middle" font-size="9.5" fill="#111">5</text>
<rect x="234" y="34" width="35" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="251" y="78" text-anchor="middle" font-size="9.5" fill="#111">6</text>
<rect x="269" y="34" width="35" height="30" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="286" y="78" text-anchor="middle" font-size="9.5" fill="#111">7</text>
<polyline points="111,12 111,33" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="111,33 114.5,25.8 107.5,25.8" fill="#1a5fb4"/>
<text x="111" y="9" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">out = 2</text>
<polyline points="216,100 216,82" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="216,82 212.5,89.2 219.5,89.2" fill="#1a5fb4"/>
<text x="216" y="109" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">in = 5</text>
</g>
</svg>

```c
/* producer */
while ((in + 1) % n == out);   /* wait: full */
buffer[in] = item;
in = (in + 1) % n;

/* consumer */
while (in == out);             /* wait: empty */
item = buffer[out];
out = (out + 1) % n;
```

- Empty: `in == out`. Full: `(in + 1) % n == out`.
- Items in the buffer: $(in - out) \bmod n$.
- It can hold only $n - 1$ items. With $n$ items `in == out` would mean both full and empty.
- It is correct for **one** producer and **one** consumer, because each variable is changed by only one process.

**Sockets** connect processes on different computers. They belong to Computer Networks (10.08).

## Solved examples

### Example 1 (easy): counting links

**Question:** Six processes use direct communication and each one communicates with every other. How many links are there? How many mailboxes are enough if they use indirect communication and one mailbox can be shared by all?

**Solution:** One link per pair: $\frac{6 \times 5}{2} = \mathbf{15}$. With a shared mailbox **1** is enough, because its link can join more than two processes.

### Example 2 (medium): ordinary and shared variables

**Question:** `s` points to an integer in a memory region that is shared by parent and child, and `g` is an ordinary global variable. What is printed?

```c
int g = 1;
int *s;  /* points to shared region */
*s = 1;
if (fork() == 0) {
    g = g + 5;
    *s = *s + 5;
    exit(0);
}
wait(NULL);
printf("%d %d\n", g, *s);
```

**Solution:** The child changes its own copy of `g`, so the parent still sees 1. `*s` is the same memory for both, so the parent sees 6. Output: **1 6**. (Checked by running the program.)

### Example 3 (GATE level): bounded queue

**Question:** A sender needs 1 ms to make a message and then sends it. The queue holds 2 messages, and the sender waits only if the queue is full. The receiver takes a message (if there is one) and then works on it for 4 ms. Six messages are sent. For how long is the sender blocked in total? If a place becomes free at some moment, the sender can use it at the same moment.

**Solution:** Message $k$ can enter only after message $k-2$ has been taken out. "Out" is the time at which the receiver takes the message, "Wait" the time for which the sender is blocked.

| No. | Ready | Sent | Out | Wait |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 1 | 1 | 1 | 0 |
| 2 | 2 | 2 | 5 | 0 |
| 3 | 3 | 3 | 9 | 0 |
| 4 | 4 | 5 | 13 | 1 |
| 5 | 6 | 9 | 17 | 3 |
| 6 | 10 | 13 | 21 | 3 |

Total: **7 ms**. After the queue has filled, the sender works at the speed of the receiver.

### Example 4 (GATE level): circular buffer

**Question:** A shared circular buffer has $n = 8$ places and uses the code above. At some moment `in = 5` and `out = 2`. How many items are in the buffer, and how many more can the producer add before it has to wait?

**Solution:** Items: $(5 - 2) \bmod 8 = \mathbf{3}$ (places 2, 3, 4). The buffer can hold at most $8 - 1 = 7$, so $7 - 3 = \mathbf{4}$ more.

**Trap:** answering 5. One place always stays empty.

## Questions from the PDF, with solutions

**Question 1** · PDF p. 80 · Solved Q1

Consider the following statements regarding "Shared memory" and "Message passing" (the two fundamental modes of IPC).

I. Message passing involves more kernel intervention than shared memory.

II. Shared memory is easier to implement than message passing.

III. Shared memory allows maximum speed than message passing.

Which of the above statements are TRUE?

- (a) Only I and III
- (b) II and III
- (c) Only II
- (d) All are correct

<details>
<summary><b>Show solution</b></summary>

- **I is true.** Every send and receive is a system call. Shared memory needs the kernel only for the set-up.
- **II is false.** With shared memory the processes must take care of protection and synchronisation themselves.
- **III is true.** After the set-up there are no system calls and no copying through the kernel.

Answer: **(a)**

</details>

**Question 2** · PDF p. 80 · Solved Q2

Consider the following statements:

S1. In a blocking send communication, the process waits for the acknowledgement from the receiving process.

S2. A blocking send is asynchronous communication.

S3. A non-blocking send is asynchronous communication.

Which one of the following is TRUE?

- (a) S1 and S2
- (b) S2 and S3
- (c) S1, S2 and S3
- (d) S1 and S3

<details>
<summary><b>Show solution</b></summary>

- **S1 is true.** The acknowledgement of the receiver tells the sender that it can continue.
- **S2 is false.** In a blocking send, sender and receiver are synchronised with each other, so it is **synchronous**.
- **S3 is true.** The sender continues without an acknowledgement.

Answer: **(d)**

</details>

## Common traps

- Shared memory is faster, but it needs synchronisation by the processes.
- "The kernel is never used in shared memory" is wrong: it is needed for the set-up.
- Direct link: exactly two processes. Mailbox: two or more.
- Zero capacity: the sender always waits. Unbounded: it never waits.
- `read()` on a pipe returns 0 only if **all** write ends are closed, also the one in the reader itself.
- A global variable is not shared between parent and child.

## How GATE asks it

- **MSQ:** shared memory against message passing; properties of direct and indirect links.
- **MCQ or NAT:** output of code with `pipe()` and `fork()`.
- **NAT:** items in a circular buffer; time for which a sender waits.
- The topic is small. It is usually mixed with processes (08.01) or synchronisation (08.03).

## Summary

- Cooperating processes share data; IPC lets them do it.
- **Shared memory:** kernel for the set-up only, fast, needs synchronisation.
- **Message passing:** `send` and `receive` through the kernel, slower, easier to use, works between computers.
- Link: direct or indirect; blocking or non-blocking; zero, bounded or unbounded queue.
- Pipe: one-way kernel buffer; `fd[0]` reads, `fd[1]` writes.
