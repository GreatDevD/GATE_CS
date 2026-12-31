---
title: Concurrency and Synchronization
---

When processes or threads share data and run concurrently, the result can depend on who runs when. This topic is about preventing that. **GATE asks: is a given protocol correct, what values or outputs are possible, and what happens to a semaphore. Learn to look for the one bad interleaving.**

## Race condition

A **race condition** is a situation in which two or more processes or threads work on a shared resource and the final result depends on the **order** in which they run.

**Example:** P1 and P2 must each flip the same bit, which is 0 at the start. After two flips it should be 0 again.

| No overlap | Bit | Overlap | Bit |
|---|:-:|---|:-:|
| P1 reads | 0 | P1 reads | 0 |
| P1 flips | 1 | P2 reads | 0 |
| P2 reads | 1 | P1 flips | 1 |
| P2 flips | **0** | P2 flips | **1** ✗ |

- It happens because the processes do not know about each other: both read, write or decide on the same memory at the same time.
- To avoid it, only one process at a time may use the shared data. This is **mutual exclusion**.
- The part of a program that uses shared resources, and so can cause a race, is its **critical section (CS)**.

## The critical section problem

Design a protocol so that when one process is in its critical section, no other process is in its own. The result must not depend on the order in which the processes run.

```c
do {
    /* entry section: ask permission */
        /* critical section */
    /* exit section */
        /* remainder section */
} while (1);
```

<svg viewBox="0 0 340 160" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="4" y="45" text-anchor="start" font-size="11" fill="#111" font-weight="bold">A</text>
<text x="4" y="105" text-anchor="start" font-size="11" fill="#111" font-weight="bold">B</text>
<polyline points="20,41 330,41" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="70" y="33" width="110" height="16" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="125.0" y="45.0" text-anchor="middle" font-size="9" fill="#111">in critical section</text>
<polyline points="20,101 110,101" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="110,101 180,101" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<rect x="180" y="93" width="80" height="16" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="220.0" y="105.0" text-anchor="middle" font-size="9" fill="#111">in crit. section</text>
<polyline points="260,101 330,101" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,26 70,130" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="70" y="143" text-anchor="middle" font-size="10" fill="#111">T1</text>
<polyline points="110,26 110,130" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="110" y="143" text-anchor="middle" font-size="10" fill="#111">T2</text>
<polyline points="180,26 180,130" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="180" y="143" text-anchor="middle" font-size="10" fill="#111">T3</text>
<polyline points="260,88 260,130" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="260" y="143" text-anchor="middle" font-size="10" fill="#111">T4</text>
<text x="70" y="20" text-anchor="middle" font-size="9" fill="#111">A enters</text>
<text x="184" y="20" text-anchor="middle" font-size="9" fill="#111">A leaves, B enters</text>
<text x="145" y="86" text-anchor="middle" font-size="9" fill="#b3261e">B blocked</text>
<text x="108" y="120" text-anchor="end" font-size="9" fill="#111">B tries</text>
<text x="262" y="82" text-anchor="middle" font-size="9" fill="#111">B leaves</text>
<polyline points="290,140 330,140" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="330,140 322.8,136.5 322.8,143.5" fill="#1a5fb4"/>
<text x="300" y="155" text-anchor="middle" font-size="9" fill="#111">time</text>
</g>
</svg>

**A correct solution must satisfy three conditions**

| Condition | Meaning |
|---|---|
| Mutual exclusion | No two processes are in their critical sections at the same time |
| Progress | If no process is in the CS and some want to enter, only processes that are **not in their remainder section** take part in the decision, and it cannot be put off for ever |
| Bounded waiting | After a process asks to enter, the others can enter only a **limited number of times** before it |

> [!IMPORTANT]
> A process in its remainder section must never stop another from entering. If it can, **progress** fails.

**How to test a protocol**

- Being preempted is only a temporary stop; the process comes back and continues. Assume that it can happen after **any** instruction. If one place of preemption breaks the solution, the solution is wrong.
- If a deadlock is possible, progress is not satisfied. If there is no deadlock, progress may or may not be satisfied.

## Mutual exclusion with busy waiting

<svg viewBox="0 0 340 104" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="80" y="6" width="180" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">Mutual exclusion, busy waiting</text>
<rect x="6" y="64" width="104" height="34" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="58.0" y="79.0" text-anchor="middle" font-size="10" fill="#111">Software</text>
<text x="58.0" y="91.0" text-anchor="middle" font-size="10" fill="#111">solutions</text>
<polyline points="170,32 58,63" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="58,63 65.9,64.4 64.0,57.7" fill="#1a5fb4"/>
<rect x="118" y="64" width="104" height="34" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="79.0" text-anchor="middle" font-size="10" fill="#111">Hardware</text>
<text x="170.0" y="91.0" text-anchor="middle" font-size="10" fill="#111">solutions</text>
<polyline points="170,32 170,63" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="170,63 173.5,55.8 166.5,55.8" fill="#1a5fb4"/>
<rect x="230" y="64" width="104" height="34" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="282.0" y="79.0" text-anchor="middle" font-size="10" fill="#111">Semaphores</text>
<text x="282.0" y="91.0" text-anchor="middle" font-size="10" fill="#111">(simple form)</text>
<polyline points="170,32 282,63" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="282,63 276.0,57.7 274.1,64.4" fill="#1a5fb4"/>
</g>
</svg>

**Busy waiting:** testing a variable again and again until it has the needed value. It wastes CPU time. A lock that uses busy waiting is a **spin lock**.

### Lock variable (software)

```c
while (lock != 0); /* wait */
lock = 1;
/* critical section */
lock = 0;
```

`lock` is 0 at the start. **It fails:** P0 sees `lock == 0` and is preempted before it sets it to 1. P1 also sees 0, sets it to 1 and enters. P0 continues, sets it to 1 and enters too. No mutual exclusion.

### Strict alternation (software)

`turn` is 0 at the start.

```c
/* Process 0 */
while (turn != 0);
/* critical section */
turn = 1;
/* remainder */
```

```c
/* Process 1 */
while (turn != 1);
/* critical section */
turn = 0;
/* remainder */
```

- Mutual exclusion: yes. Bounded waiting: yes.
- **Progress: no.** After P1 leaves, `turn = 0`. If P1 wants to enter again while P0 is in its remainder section, P1 must wait for P0.

### Peterson's solution (software, two processes)

```c
int turn;
int interested[2]; /* all 0 */

void entry(int p) { /* p: 0, 1 */
    int other = 1 - p;
    interested[p] = 1;
    turn = p;
    while (turn == p &&
        interested[other] == 1);
}
void leave(int p) {
    interested[p] = 0;
}
```

**How it works**

- Only P0 wants to enter: `interested[1]` is 0, so P0 enters at once. If P1 comes now, it waits until P0 sets `interested[0] = 0`.
- Both come at nearly the same time: both write `turn`, and the **last** write stays. If P1 wrote last, `turn = 1`, so P1 waits and P0 enters. **The last one to write `turn` waits.**

| Good | Bad |
|---|---|
| Mutual exclusion, progress, bounded waiting: all satisfied | Busy waiting; suffers from priority inversion |

### Mutex lock (software tool)

Direct hardware solutions are complex and meant for system programs, so the OS gives applications a simpler tool: the **mutex** (mutual exclusion) lock.

```c
acquire() {
    while (!available); /* busy wait */
    available = false;
}
release() {
    available = true;
}
```

Use: `acquire()`, critical section, `release()`, remainder section.

- The two calls must alternate, and each must be **atomic**. Otherwise it is only the faulty lock variable.
- In this form it is a spin lock.

### Disabling interrupts (hardware)

A process disables interrupts when it enters the CS and enables them when it leaves. Without clock interrupts the CPU is not given to another process.

It is simple, but dangerous for user processes (one may never enable them again), and it does not work on several CPUs, because the others keep running.

### TSL: test and set lock (hardware)

`TSL RX, LOCK` reads LOCK into register RX **and** sets LOCK to 1, as one **atomic** (indivisible) action. No other CPU can use that memory word meanwhile.

```text
enter: TSL RX, LOCK ; copy, set to 1
       CMP RX, #0   ; was it 0?
       JNE enter    ; no: try again
       RET          ; yes: enter

leave: MOVE LOCK, #0
       RET
```

It gives mutual exclusion and progress. It has busy waiting and **no bounded waiting**.

### Compare and swap (hardware)

```c
/* the whole function is atomic */
int compare_and_swap(int *value,
        int expected, int new_value) {
    int temp = *value;
    if (*value == expected)
        *value = new_value;
    return temp; /* always old value */
}
```

```c
while (compare_and_swap(
           &lock, 0, 1) != 0);
/* critical section */
lock = 0;
```

The first caller finds 0, sets `lock` to 1 and enters. Later callers get 1 back and wait until the lock is 0 again.

### Comparison

ME = mutual exclusion, BW = bounded waiting.

| Solution | ME | Progress | BW |
|---|:-:|:-:|:-:|
| Lock variable | ✗ | ✓ | ✗ |
| Strict alternation | ✓ | ✗ | ✓ |
| Peterson | ✓ | ✓ | ✓ |
| Test and set | ✓ | ✓ | ✗ |

### Priority inversion

H has high and L low priority, and H always runs when it is ready. L is in the CS. H becomes ready and starts **busy waiting** for the CS. L never gets the CPU, so it never leaves the CS, and H loops for ever.

## Sleep and wakeup

Instead of wasting CPU time, a process that cannot enter should **block**. `sleep()` blocks the caller. `wakeup(p)` wakes process p.

**Producer–consumer problem:** a producer puts items into a buffer of fixed size N, a consumer takes them out. They must not use the buffer at the same time.

<svg viewBox="0 0 340 116" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="40" width="70" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="39.0" y="60.0" text-anchor="middle" font-size="10.5" fill="#111">Producer</text>
<rect x="266" y="40" width="70" height="32" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="301.0" y="60.0" text-anchor="middle" font-size="10.5" fill="#111">Consumer</text>
<rect x="98" y="42" width="24" height="28" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="110.0" y="60.0" text-anchor="middle" font-size="10" fill="#111">X</text>
<rect x="122" y="42" width="24" height="28" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="134.0" y="60.0" text-anchor="middle" font-size="10" fill="#111">Y</text>
<rect x="146" y="42" width="24" height="28" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="158.0" y="60.0" text-anchor="middle" font-size="10" fill="#111">Z</text>
<rect x="170" y="42" width="24" height="28" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<rect x="194" y="42" width="24" height="28" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<rect x="218" y="42" width="24" height="28" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="74,56 97,56" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="97,56 89.8,52.5 89.8,59.5" fill="#1a5fb4"/>
<polyline points="242,56 265,56" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="265,56 257.8,52.5 257.8,59.5" fill="#1a5fb4"/>
<text x="170" y="34" text-anchor="middle" font-size="10" fill="#111">buffer with N places</text>
<text x="110" y="86" text-anchor="middle" font-size="9.5" fill="#111">out = 0</text>
<text x="182" y="86" text-anchor="middle" font-size="9.5" fill="#111">in = 3</text>
<text x="170" y="106" text-anchor="middle" font-size="10" fill="#111">count = number of items</text>
</g>
</svg>

```c
int count = 0; /* items in the buffer */

void producer() {
    while (1) {
        item = produce_item();
        if (count == N) sleep();
        insert_item(item);
        count++;
        if (count == 1) wakeup(consumer);
    }
}
void consumer() {
    while (1) {
        if (count == 0) sleep();
        item = remove_item();
        count--;
        if (count == N-1) wakeup(producer);
        consume_item(item);
    }
}
```

**The fatal race.** Access to `count` is not protected.

C = consumer, P = producer.

| Step | Who | Action |
|:-:|:-:|---|
| 1 | C | Reads `count` = 0, is preempted before it sleeps |
| 2 | P | Adds an item, `count` = 1, calls `wakeup(consumer)`. The consumer is not asleep, so the wakeup is **lost** |
| 3 | C | Continues with the old value 0 and sleeps |
| 4 | P | Fills the buffer and sleeps |
| 5 | – | Both sleep for ever: deadlock |

The cause is the lost wakeup. A **semaphore** remembers it.

## Semaphores

A **semaphore** is an integer that is used only through two **atomic** operations:

| Operation | Other names |
|---|---|
| `wait(S)` | P, down |
| `signal(S)` | V, up |

**Simple form (busy waiting)**

```c
wait(S) {
    while (S <= 0);  /* busy wait */
    S--;
}
signal(S) {
    S++;
}
```

The test of S and the change of S must happen without interruption.

| Counting semaphore | Binary semaphore |
|---|---|
| Any integer value | Only 0 or 1 |
| Controls a resource with several instances | Mutual exclusion, like a mutex |

**Using a counting semaphore:** start with S = number of instances. `wait(S)` before use, `signal(S)` after. When S is 0, all instances are in use, and the next process waits.

**Using a semaphore for order:** statement S2 of P2 must run after S1 of P1. Take `synch = 0`.

<svg viewBox="0 0 210 94" width="210" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="40" width="60" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="34.0" y="57.0" text-anchor="middle" font-size="11" fill="#111">S1</text>
<rect x="138" y="40" width="60" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="168.0" y="57.0" text-anchor="middle" font-size="11" fill="#111">S2</text>
<polyline points="64,53 137,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="137,53 129.8,49.5 129.8,56.5" fill="#1a5fb4"/>
<text x="100" y="46" text-anchor="middle" font-size="9.5" fill="#111">synch = 0</text>
<text x="34" y="84" text-anchor="middle" font-size="9.5" fill="#111">signal(synch)</text>
<text x="168" y="84" text-anchor="middle" font-size="9.5" fill="#111">wait(synch)</text>
</g>
</svg>

P2 cannot pass `wait(synch)` before P1 has executed `signal(synch)`, which comes after S1.

### Implementation without busy waiting

```c
wait(semaphore *S) {
    S->value--;
    if (S->value < 0) {
        /* add this process to S->list */
        block();
    }
}
signal(semaphore *S) {
    S->value++;
    if (S->value <= 0) {
        /* remove a process P from S->list */
        wakeup(P);
    }
}
```

<svg viewBox="0 0 340 90" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="28" width="96" height="34" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="54.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">semaphore S</text>
<text x="54.0" y="55.0" text-anchor="middle" font-size="10" fill="#111">value = −3</text>
<rect x="136" y="30" width="46" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="159.0" y="49.0" text-anchor="middle" font-size="9.5" fill="#111">PCB 1</text>
<rect x="202" y="30" width="46" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="225.0" y="49.0" text-anchor="middle" font-size="9.5" fill="#111">PCB 2</text>
<rect x="268" y="30" width="46" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="291.0" y="49.0" text-anchor="middle" font-size="9.5" fill="#111">PCB 3</text>
<polyline points="102,45 135,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="135,45 127.8,41.5 127.8,48.5" fill="#1a5fb4"/>
<polyline points="182,45 201,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="201,45 193.8,41.5 193.8,48.5" fill="#1a5fb4"/>
<polyline points="248,45 267,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="267,45 259.8,41.5 259.8,48.5" fill="#1a5fb4"/>
<text x="220" y="80" text-anchor="middle" font-size="10" fill="#111">blocked processes, first in first out</text>
<text x="220" y="20" text-anchor="middle" font-size="10" fill="#111">|value| = 3 waiting</text>
</g>
</svg>

- Here the value can be **negative**.
- **Negative value:** its magnitude is the number of blocked processes.
- **Positive value:** the number of `wait()` calls that can still succeed.
- Each semaphore has its own list: an integer and a pointer to a list of PCBs, linked by a field of the PCB. With pointers to head and tail it works as a queue.
- One `signal()` wakes **one** process.
- **Strong semaphore:** FIFO queue, bounded waiting is guaranteed. **Weak semaphore:** no fixed order (for example LIFO), a process can starve.

> [!TIP]
> Value after many operations: $S_{\text{final}} = S_0 - (\text{number of P}) + (\text{number of V})$. The order does not matter for the value.

### Deadlock and starvation

S and Q are both 1.

| P0 | P1 |
|---|---|
| `wait(S)` | `wait(Q)` |
| `wait(Q)` | `wait(S)` |
| … | … |
| `signal(S)` | `signal(Q)` |
| `signal(Q)` | `signal(S)` |

P0 takes S, P1 takes Q. Now P0 waits for Q and P1 waits for S. Each waits for a `signal()` that only the other can give: **deadlock**.

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="50" cy="85" r="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="50" y="89" text-anchor="middle" font-size="11" fill="#111">P0</text>
<circle cx="290" cy="85" r="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="290" y="89" text-anchor="middle" font-size="11" fill="#111">P1</text>
<rect x="140" y="14" width="60" height="30" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="33.0" text-anchor="middle" font-size="12" fill="#111">S</text>
<rect x="140" y="126" width="60" height="30" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="145.0" text-anchor="middle" font-size="12" fill="#111">Q</text>
<polyline points="139,32 64,70" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="64,70 72.0,69.8 68.9,63.6" fill="#1a5fb4"/>
<polyline points="276,70 201,32" fill="none" stroke="#b3261e" stroke-width="1.5" stroke-dasharray="4 3"/>
<polygon points="201,32 205.9,38.4 209.0,32.2" fill="#b3261e"/>
<polyline points="201,140 276,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="276,100 268.0,100.3 271.3,106.5" fill="#1a5fb4"/>
<polyline points="64,100 139,140" fill="none" stroke="#b3261e" stroke-width="1.5" stroke-dasharray="4 3"/>
<polygon points="139,140 134.3,133.5 131.0,139.7" fill="#b3261e"/>
<text x="84" y="42" text-anchor="end" font-size="9.5" fill="#111">held by</text>
<text x="258" y="42" text-anchor="start" font-size="9.5" fill="#111">waits for</text>
<text x="256" y="136" text-anchor="start" font-size="9.5" fill="#111">held by</text>
<text x="84" y="136" text-anchor="end" font-size="9.5" fill="#111">waits for</text>
</g>
</svg>

- If all processes in the lists can only be woken by each other, there is a deadlock.
- **Starvation (indefinite blocking):** a process waits for ever in the list of a semaphore while others are served.

## Classical problems

### 1. Bounded buffer (producer–consumer)

```c
semaphore mutex = 1; /* the buffer */
semaphore empty = n; /* empty places */
semaphore full  = 0; /* full places */
```

```c
/* Producer */
do {
    /* produce item */
    wait(empty);
    wait(mutex);
    /* add item to buffer */
    signal(mutex);
    signal(full);
} while (1);
```

```c
/* Consumer */
do {
    wait(full);
    wait(mutex);
    /* remove item from buffer */
    signal(mutex);
    signal(empty);
    /* consume item */
} while (1);
```

- The code is symmetric: the producer makes full places for the consumer, the consumer makes empty places for the producer.
- **Order of the waits matters:** first the counting semaphore, then `mutex`. The order of the signals does not matter for correctness.

### 2. Readers–writers

Some processes only read the shared data (readers), others change it (writers).

| First | Second at the same time | Allowed? |
|---|---|---|
| Reader | Reader | **Yes** |
| Reader | Writer | No, inconsistent |
| Writer | Reader | No, inconsistent read |
| Writer | Writer | No, inconsistent data |

So a writer needs exclusive access.

```c
semaphore rw_mutex = 1; /* the data */
semaphore mutex = 1; /* read_count */
int read_count = 0;
```

```c
/* Writer */
do {
    wait(rw_mutex);
    /* write */
    signal(rw_mutex);
} while (1);
```

```c
/* Reader */
do {
    wait(mutex);
    read_count++;
    if (read_count == 1)
        wait(rw_mutex);
    signal(mutex);
    /* read */
    wait(mutex);
    read_count--;
    if (read_count == 0)
        signal(rw_mutex);
    signal(mutex);
} while (1);
```

- The **first** reader locks `rw_mutex` and keeps writers out. Other readers enter without it.
- The **last** reader releases `rw_mutex`, so a writer can enter.
- Readers have priority: no reader waits only because a writer is waiting. So **writers can starve**.

### 3. Dining philosophers

$K$ philosophers (usually 5) sit around a table with one chopstick (fork) between each two. To eat, a philosopher needs **both** chopsticks next to her. It is a model for giving several resources to several processes without deadlock and starvation.

<svg viewBox="0 0 280 230" width="280" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="140" cy="112" r="66" fill="#f7f9fc" stroke="#111" stroke-width="1.5"/>
<circle cx="140" cy="112" r="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="140" y="116" text-anchor="middle" font-size="10" fill="#111">rice</text>
<circle cx="140.0" cy="204.0" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="140.0" y="208.0" text-anchor="middle" font-size="10" fill="#111">P0</text>
<circle cx="140.0" cy="158.0" r="9" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="161.2,141.1 175.3,160.5" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<text x="184.7" y="177.5" text-anchor="middle" font-size="9.5" fill="#b3261e">c0</text>
<circle cx="52.5" cy="140.4" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="52.5" y="144.4" text-anchor="middle" font-size="10" fill="#111">P1</text>
<circle cx="96.3" cy="126.2" r="9" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="118.8,141.1 104.7,160.5" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<text x="95.3" y="177.5" text-anchor="middle" font-size="9.5" fill="#b3261e">c1</text>
<circle cx="85.9" cy="37.6" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="85.9" y="41.6" text-anchor="middle" font-size="10" fill="#111">P2</text>
<circle cx="113.0" cy="74.8" r="9" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="105.8,100.9 82.9,93.5" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<text x="67.7" y="92.5" text-anchor="middle" font-size="9.5" fill="#b3261e">c2</text>
<circle cx="194.1" cy="37.6" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="194.1" y="41.6" text-anchor="middle" font-size="10" fill="#111">P3</text>
<circle cx="167.0" cy="74.8" r="9" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="140.0,76.0 140.0,52.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<text x="140.0" y="40.0" text-anchor="middle" font-size="9.5" fill="#b3261e">c3</text>
<circle cx="227.5" cy="140.4" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="227.5" y="144.4" text-anchor="middle" font-size="10" fill="#111">P4</text>
<circle cx="183.7" cy="126.2" r="9" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<polyline points="174.2,100.9 197.1,93.5" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<text x="212.3" y="92.5" text-anchor="middle" font-size="9.5" fill="#b3261e">c4</text>
</g>
</svg>

<svg viewBox="0 0 340 84" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="16" width="84" height="28" rx="12" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="48.0" y="34.0" text-anchor="middle" font-size="10.5" fill="#111">Thinking</text>
<rect x="128" y="16" width="84" height="28" rx="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="34.0" text-anchor="middle" font-size="10.5" fill="#111">Hungry</text>
<rect x="250" y="16" width="84" height="28" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="292.0" y="34.0" text-anchor="middle" font-size="10.5" fill="#111">Eating</text>
<polyline points="90,30 127,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="127,30 119.8,26.5 119.8,33.5" fill="#1a5fb4"/>
<polyline points="212,30 249,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="249,30 241.8,26.5 241.8,33.5" fill="#1a5fb4"/>
<text x="231" y="12" text-anchor="middle" font-size="9" fill="#111">both free</text>
<polyline points="292,44 292,66 48,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="48,66 48,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="48,45 44.5,52.2 51.5,52.2" fill="#1a5fb4"/>
<text x="170" y="80" text-anchor="middle" font-size="9.5" fill="#111">puts both chopsticks down</text>
</g>
</svg>

**Simple solution:** one semaphore per chopstick, each 1 at the start.

```c
/* Philosopher i */
do {
    wait(chopstick[i]);
    wait(chopstick[(i + 1) % 5]);
    /* eat */
    signal(chopstick[i]);
    signal(chopstick[(i + 1) % 5]);
    /* think */
} while (1);
```

No two neighbours eat at the same time, but a **deadlock** is possible: all five become hungry together, each takes her left chopstick, and all wait for the right one for ever.

**Ways to avoid the deadlock**

1. Allow at most **four** philosophers at the table.
2. Pick up the chopsticks only if **both** are free, inside a critical section.
3. **Asymmetric:** odd philosophers take the left one first, even ones the right one first.

**Solution with states**

```c
#define N 5
#define LEFT  ((i + N - 1) % N)
#define RIGHT ((i + 1) % N)
/* THINKING 0, HUNGRY 1, EATING 2 */
int state[N]; /* all THINKING */
semaphore mutex = 1;
semaphore S[N]; /* all 0 */

void philosopher(int i) {
    while (1) {
        think();
        take_chopsticks(i);
        eat();
        put_chopsticks(i);
    }
}
void take_chopsticks(int i) {
    wait(mutex);
    state[i] = HUNGRY;
    test(i);
    signal(mutex);
    wait(S[i]); /* block if not free */
}
void put_chopsticks(int i) {
    wait(mutex);
    state[i] = THINKING;
    test(LEFT); /* can left eat now? */
    test(RIGHT);
    signal(mutex);
}
void test(int i) {
    if (state[i] == HUNGRY &&
        state[LEFT] != EATING &&
        state[RIGHT] != EATING) {
        state[i] = EATING;
        signal(S[i]);
    }
}
```

> [!WARNING]
> `S[i]` must start at **0** (the PDF writes 1). With 1, a philosopher whose test fails still passes `wait(S[i])` and eats next to an eating neighbour.

## Monitors

Semaphores are simple, but small mistakes cause errors that are hard to find:

| Mistake | Result |
|---|---|
| `wait(mutex)` … CS … `wait(mutex)` | Deadlock |
| `signal(mutex)` … CS … `wait(mutex)` | Mutual exclusion is violated |

A **monitor** is a high-level **language construct** that avoids this. It is an abstract data type (ADT): it contains shared data, the procedures that work on it, and initialisation code.

```text
monitor name {
    /* shared variables */
    procedure P1(...) { ... }
    procedure P2(...) { ... }
    ...
    procedure Pn(...) { ... }
    initialisation_code(...) { ... }
}
```

<svg viewBox="0 0 340 220" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="70" y="34" width="180" height="176" rx="26" fill="#fbfcfe" stroke="#111" stroke-width="1.5"/>
<rect x="80" y="46" width="160" height="58" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="160" y="60" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">shared data</text>
<text x="92" y="78" text-anchor="middle" font-size="10" fill="#111">x</text>
<text x="92" y="96" text-anchor="middle" font-size="10" fill="#111">y</text>
<rect x="108" y="68" width="16" height="13" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<rect x="132" y="68" width="16" height="13" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<rect x="156" y="68" width="16" height="13" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<rect x="108" y="86" width="16" height="13" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<rect x="132" y="86" width="16" height="13" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<rect x="92" y="118" width="38" height="40" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="111.0" y="142.0" text-anchor="middle" font-size="10" fill="#111">P1</text>
<rect x="140" y="118" width="38" height="40" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="159.0" y="142.0" text-anchor="middle" font-size="10" fill="#111">P2</text>
<rect x="188" y="118" width="38" height="40" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="207.0" y="142.0" text-anchor="middle" font-size="10" fill="#111">Pn</text>
<text x="160" y="172" text-anchor="middle" font-size="10" fill="#111">operations</text>
<rect x="100" y="180" width="120" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="160.0" y="195.0" text-anchor="middle" font-size="10" fill="#111">initialisation code</text>
<rect x="188" y="8" width="22" height="16" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<polyline points="224,16 211,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="211,16 218.2,19.5 218.2,12.5" fill="#1a5fb4"/>
<rect x="224" y="8" width="22" height="16" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<polyline points="260,16 247,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="247,16 254.2,19.5 254.2,12.5" fill="#1a5fb4"/>
<rect x="260" y="8" width="22" height="16" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<polyline points="296,16 283,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="283,16 290.2,19.5 290.2,12.5" fill="#1a5fb4"/>
<rect x="296" y="8" width="22" height="16" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<polyline points="199,24 199,33" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="199,33 202.5,25.8 195.5,25.8" fill="#1a5fb4"/>
<text x="180" y="20" text-anchor="end" font-size="9.5" fill="#111">entry queue</text>
<text x="64" y="80" text-anchor="end" font-size="9" fill="#111">queues of</text>
<text x="64" y="92" text-anchor="end" font-size="9" fill="#111">conditions</text>
<text x="256" y="140" text-anchor="start" font-size="9" fill="#111">one process</text>
<text x="256" y="152" text-anchor="start" font-size="9" fill="#111">at a time</text>
</g>
</svg>

- **Only one process at a time** can be active in the monitor. The compiler takes care of this; the programmer does not code it.
- A process outside cannot use the variables of the monitor. It can only call its procedures.

### Condition variables

Mutual exclusion alone is not enough: a process may have to wait for a condition. For this there are **condition variables** with two operations:

- `x.wait()`: the caller is suspended until another process calls `x.signal()`. It leaves the monitor free.
- `x.signal()`: resumes exactly **one** suspended process. If none is waiting, it has **no effect**.

> [!IMPORTANT]
> A signal on a condition variable is **forgotten** if nobody waits. A signal on a semaphore is **remembered** (value + 1).

If P calls `x.signal()` and Q is waiting on x, both could be active. Two rules avoid this:

| Rule | Meaning |
|---|---|
| Signal and wait | P waits until Q leaves the monitor or waits for another condition |
| Signal and continue | Q waits until P leaves the monitor or waits for another condition |

Signal and continue looks natural because P is already running, but by the time Q resumes, its condition may no longer be true.

### Dining philosophers with a monitor

```text
monitor DiningPhilosophers {
    enum {THINKING, HUNGRY, EATING} state[5];
    condition self[5];

    void pickup(int i) {
        state[i] = HUNGRY;
        test(i);
        if (state[i] != EATING)
            self[i].wait();
    }
    void putdown(int i) {
        state[i] = THINKING;
        test((i + 4) % 5);
        test((i + 1) % 5);
    }
    void test(int i) {
        if (state[(i + 4) % 5] != EATING &&
            state[i] == HUNGRY &&
            state[(i + 1) % 5] != EATING) {
            state[i] = EATING;
            self[i].signal();
        }
    }
    initialisation_code() {
        for (int i = 0; i < 5; i++)
            state[i] = THINKING;
    }
}
```

Each philosopher i runs:

```text
DiningPhilosophers.pickup(i);
    eat
DiningPhilosophers.putdown(i);
```

- A philosopher takes the chopsticks only if both are free. If not, she waits on `self[i]`.
- No two neighbours eat together, and there is **no deadlock**. But a philosopher can still **starve**.

## Extra (not in PDF)

**`count++` is not atomic.** It is load, add, store. If P does `count++` and Q does `count--` at the same time from 5, the result can be 4, 5 or 6.

**Minimum of a shared counter.** Two processes each run `x = x + 1` $n$ times ($n \ge 2$), from $x = 0$, without protection:

$$
\text{maximum} = 2n \qquad \text{minimum} = 2
$$

For the minimum: A loads 0; B does all but its last round; A stores 1; B loads 1; A finishes; B stores 2.

**Test and set as a function**

```c
int test_and_set(int *lock) {
    /* atomic */
    int old = *lock;
    *lock = 1;
    return old;
}
```

**Bounded waiting with a hardware lock.** `waiting[n]` and `lock` are 0 at the start. The process that leaves passes the CS to the next waiting one, so a process waits for at most $n - 1$ others.

```c
waiting[i] = 1;  key = 1;
while (waiting[i] && key)
    key = test_and_set(&lock);
waiting[i] = 0;
/* critical section */
j = (i + 1) % n;
while (j != i && !waiting[j])
    j = (j + 1) % n;
if (j == i) lock = 0;
else        waiting[j] = 0;
```

**Only flags, no `turn`.** `flag[i] = 1; while (flag[j]);` gives mutual exclusion, but if both set their flags first, both wait for ever. Progress fails.

**The order in Peterson's entry section matters.** If `turn` is set **before** `interested`, mutual exclusion fails. On real machines memory writes may be reordered, so a memory barrier is needed.

**Mutex and binary semaphore.** A mutex is released by the process that locked it. A semaphore can be signalled by any process, so it can also be used for ordering.

**Spin or block?** Spinning is good only if the wait is shorter than two context switches, and on several CPUs. On one CPU the holder of the lock cannot run while another one spins.

**Condition variables in practice.** With signal and continue, write `while (!condition) x.wait();` and not `if`, because the condition must be tested again.

**Cure for priority inversion: priority inheritance.** L gets the priority of H while it holds the lock.

**Barrier.** All $n$ processes must arrive before any continues. The last one to arrive wakes the others.

**Livelock.** Processes are not blocked and keep acting, but none gets further.

**How many can eat?** With $n$ philosophers at most $\lfloor n/2 \rfloor$ eat at the same time.

## Solved examples

### Example 1 (easy): value of a semaphore

**Question:** A counting semaphore has the value 8. Then 12 P and 3 V operations are done. What is its value, and how many processes are blocked? (Implementation without busy waiting.)

**Solution:** $8 - 12 + 3 = \mathbf{-1}$. The value is negative, so $|-1| = \mathbf{1}$ process is blocked.

### Example 2 (medium): printing in order

**Question:** What is printed, if S = 1 and T = 0?

```c
/* Process P */
while (1) {
    wait(S);
    print("1"); print("1");
    signal(T);
}
```

```c
/* Process Q */
while (1) {
    wait(T);
    print("0");
    signal(S);
}
```

**Solution:** Only P can start. It prints 11 and gives T. Then P waits at S, and only Q can run: it prints 0 and gives S. The output is **110110110…** and no other output is possible.

### Example 3 (GATE level): possible values

**Question:** The shared variable `count` is 5. P executes `count++` and Q executes `count--`, each as load, change, store. Which final values are possible?

**Solution:**

| Order | Final value |
|---|:-:|
| One after the other | 5 |
| Both load 5; P stores 6; Q stores 4 | 4 |
| Both load 5; Q stores 4; P stores 6 | 6 |

Possible: **4, 5, 6**.

**Method:** the only thing that matters is whether a load happens before or after the store of the other process.

### Example 4 (GATE level): test a protocol

**Question:** Two processes use this code (i is the process, j the other one, both flags are false at the start). Which conditions are satisfied?

```c
flag[i] = true;
while (flag[j]);
/* critical section */
flag[i] = false;
```

**Solution:**

- **Mutual exclusion: yes.** If P0 is in the CS, `flag[0]` is true and P1 cannot pass its loop. Both cannot pass: the one that tested last would see the flag of the other.
- **Progress: no.** P0 sets its flag, is preempted, P1 sets its flag. Both loops run for ever: deadlock.

Peterson's `turn` breaks exactly this tie.

## Questions from the PDF, with solutions

Every question on these pages is here in the PDF's order. I tested the protocols with a program that tries **every** interleaving. Where the PDF's printed answer is wrong or incomplete, the solution says so.

**Question 1** · PDF p. 85 · Previous year question, GATE CS 2016

Consider the following two-process synchronization solution.

```c
/* Process 0 */
Entry: loop while (turn == 1);
       (critical section)
Exit:  turn = 1;
```



```c
/* Process 1 */
Entry: loop while (turn == 0);
       (critical section)
Exit:  turn = 0;
```

The shared variable `turn` is initialized to zero. Which one of the following is TRUE?

- (a) This is a correct two-process synchronization solution
- (b) This solution violates mutual exclusion requirement
- (c) This solution violates progress requirement
- (d) This solution violates bounded wait requirement

<details>
<summary><b>Show solution</b></summary>

This is strict alternation.

- **Mutual exclusion holds:** `turn` has one value, so only one loop can end.
- **Bounded waiting holds:** after one entry of the other process it is my turn.
- **Progress fails:** `turn` is 0 at the start. If P1 wants to enter and P0 is in its remainder section, P1 must wait for P0, although the CS is free.

Answer: **(c)**

</details>

**Question 2** · PDF p. 87 · Previous year question, GATE CS 2001

Consider Peterson's algorithm for mutual exclusion between two concurrent processes i and j. The program executed by process i is shown below.

```c
repeat
    flag[i] = true;
    turn = j;
    while (P) do no-op;
    /* enter critical section,
       perform actions, then
       exit critical section */
    flag[i] = false;
    /* other non-critical actions */
until false;
```

For the program to guarantee mutual exclusion, the predicate P in the while loop should be

- (a) flag[j] = true and turn = i
- (b) flag[j] = true and turn = j
- (c) flag[i] = true and turn = j
- (d) flag[i] = true and turn = i

<details>
<summary><b>Show solution</b></summary>

Process i gives the turn to j. It must wait while j **wants** to enter (`flag[j]` = true) **and** it is the turn of j (`turn = j`).

In (c) and (d) process i tests its own flag, which is always true here. In (a) i would wait when it is its own turn.

Answer: **(b)**

In the notes the version is `turn = p; while (turn == p && …)`. Both are the same idea: the last one to write `turn` waits.

</details>

**Question 3** · PDF p. 91 · Solved Q3

Consider the following synchronization mechanism for two processes.

```c
/* Process 0 */
while (id == 1);
/* critical section */
id = 1;
```



```c
/* Process 1 */
while (id == 0);
/* critical section */
id = 0;
```

The shared variable `id` is initialized to 0. Which of the following is true?

- (a) Mutual exclusion is satisfied but not progress
- (b) Progress is satisfied but not mutual exclusion
- (c) Both satisfied
- (d) None satisfied

<details>
<summary><b>Show solution</b></summary>

It is strict alternation again, with the name `id` for `turn`. `id` is 0 or 1, so only one process can enter. The processes must take turns, so progress fails.

Answer: **(a)**

</details>

**Question 4** · PDF p. 97 · Solved Q4

Consider a system where the initial value of the counting semaphore S = +17. The semaphore operations 23P, 19V, 7P, 15V, 2P, 5V are performed. What is the final value of the counting semaphore?

<details>
<summary><b>Show solution</b></summary>

| After | Value |
|---|:-:|
| 23P | −6 |
| 19V | 13 |
| 7P | 6 |
| 15V | 21 |
| 2P | 19 |
| 5V | 24 |

In one step: $17 - (23 + 7 + 2) + (19 + 15 + 5) = 17 - 32 + 39 =$ **24**

</details>

**Question 5** · PDF p. 98 · Solved Q5

Consider the following three processes with the semaphore variables S1, S2 and S3.

```c
/* P1 */
while (1) {
    P(S3); print("a"); V(S2);
}
/* P2 */
while (1) {
    P(S1); print("b"); V(S3);
}
/* P3 */
while (1) {
    P(S2); print("c"); V(S1);
}
```

Which initial values make the processes print the pattern `cbacba…`? (The PDF does not print the end of the question and its options; this is taken from its solution.)

<details>
<summary><b>Show solution</b></summary>

The first letter is c, so P3 must run first: **S2 = 1**, and the other two must be blocked: **S1 = 0, S3 = 0**.

Then: c → V(S1) → b → V(S3) → a → V(S2) → c → …

Answer: **S1 = 0, S2 = 1, S3 = 0** (option (d) in the PDF)

</details>

**Question 6** · PDF p. 99 · Previous year question, GATE CS 2004

Consider two processes P1 and P2 accessing the shared variables X and Y protected by two binary semaphores SX and SY respectively, both initialized to 1. P and V denote the usual semaphore operators, where P decrements the semaphore value, and V increments the semaphore value. The pseudo-code of P1 and P2 is as follows.

```c
/* P1 */
while true do {
    L1: ........
    L2: ........
    X = X + 1;
    Y = Y - 1;
    V(SX);
    V(SY);
}
```



```c
/* P2 */
while true do {
    L3: ........
    L4: ........
    Y = Y + 1;
    X = Y - 1;
    V(SY);
    V(SX);
}
```

In order to avoid deadlock, the correct operators at L1, L2, L3 and L4 are respectively

- (a) P(SY), P(SX); P(SX), P(SY)
- (b) P(SX), P(SY); P(SY), P(SX)
- (c) P(SX), P(SX); P(SY), P(SY)
- (d) P(SX), P(SY); P(SX), P(SY)

<details>
<summary><b>Show solution</b></summary>

Both processes use X and Y, so both need both semaphores. There is no deadlock if both take them in the **same order**.

- (a), (b): opposite orders. Each can hold one and wait for the other.
- (c): the second P(SX) of P1 blocks P1 itself, and P2 blocks in the same way.
- (d): same order. The one that gets SX first also gets SY.

Answer: **(d)**

The order of the V operations does not matter. (Option (c) is unreadable in the PDF; it is given here as in the original paper.)

</details>

**Question 7** · PDF p. 101 · Rack Your Brain

What will happen if we interchange `wait(empty)` and `wait(mutex)` in the producer process?

<details>
<summary><b>Show solution</b></summary>

A **deadlock** is possible. Let the buffer be full (`empty` = 0):

1. The producer does `wait(mutex)` and enters. Then it blocks at `wait(empty)`, still holding `mutex`.
2. The consumer passes `wait(full)` and blocks at `wait(mutex)`.
3. Only the consumer could signal `empty`, but it can never go on.

Rule: never block on a counting semaphore while you hold the mutex.

</details>

**Question 8** · PDF p. 101 · Rack Your Brain

What happens if we interchange `signal(mutex)` and `signal(full)` in the producer process code?

<details>
<summary><b>Show solution</b></summary>

The program stays **correct**, with no deadlock. `signal()` never blocks, so the producer always reaches the second signal.

It is only a little less efficient: a consumer that is woken by `signal(full)` may have to wait again at `wait(mutex)`, because the producer still holds it for a moment.

</details>

**Question 9** · PDF p. 101 · Previous year question, GATE CS 2006

Consider the solution to the bounded buffer producer/consumer problem by using general semaphores S, F and E. The semaphore S is the mutual exclusion semaphore initialized to 1. The semaphore F corresponds to the number of free slots in the buffer and is initialized to N. The semaphore E corresponds to the number of elements in the buffer and is initialized to 0.

```c
/* Producer Process */
Produce an item;
Wait(F);
Wait(S);
Append the item to the buffer;
Signal(S);
Signal(E);
```



```c
/* Consumer Process */
Wait(E);
Wait(S);
Remove an item from the buffer;
Signal(S);
Signal(F);
Consume the item;
```

Which of the following interchange operations may result in a deadlock?

I. Interchanging Wait(F) and Wait(S) in the Producer process

II. Interchanging Signal(S) and Signal(F) in the Consumer process

- (a) I only
- (b) II only
- (c) Neither I nor II
- (d) Both I and II

<details>
<summary><b>Show solution</b></summary>

- **I can deadlock:** if the buffer is full, the producer holds S and waits for F. The consumer needs S before it can signal F.
- **II cannot:** signals never block, so their order does not matter.

Answer: **(a)**

</details>

**Question 10** · PDF p. 103 · Rack Your Brain

What happens if we interchange `wait(mutex)` and `read_count++` in the reader process? (Hint in the PDF: both reader and writer will enter the database.)

<details>
<summary><b>Show solution</b></summary>

`read_count++` is now outside the protection of `mutex`.

1. Reader R1 does `read_count++` (1) and is preempted.
2. Reader R2 does `read_count++` (2).
3. Both then go through `mutex` and test `read_count == 1`. It is 2, so **nobody** does `wait(rw_mutex)`.
4. The readers read, while `rw_mutex` is still 1. A writer can enter at the same time.

Mutual exclusion between readers and writers is lost. In addition two `read_count++` can overlap and one can be lost.

</details>

**Question 11** · PDF p. 103 · Rack Your Brain

What happens if we interchange `wait(mutex)` and `read_count--` in the reader process?

<details>
<summary><b>Show solution</b></summary>

Two readers R1 and R2 are reading (`read_count` = 2, `rw_mutex` = 0).

1. R1 does `read_count--` (1), R2 does `read_count--` (0), both before `wait(mutex)`.
2. R1 takes `mutex`, sees 0 and does `signal(rw_mutex)`: value 1.
3. R2 takes `mutex`, also sees 0 and signals again: value **2**.
4. Now **two writers** can write at the same time.

So the data can become inconsistent. Other orders can also leave a later process blocked for ever.

</details>

**Question 12** · PDF p. 107 · Solved Q6

Each process Pi, i = 1 to 9, executes the following code.

```c
while (true) {
    P(mutex);
    /* critical section */
    V(mutex);
}
```

The process P10 executes the following code.

```c
while (true) {
    V(mutex);
    /* critical section */
    V(mutex);
}
```

What is the maximum number of processes present inside the critical section at any point of time? (Assume the initial value of the binary semaphore mutex = 1.)

- (a) 2
- (b) 3
- (c) 1
- (d) 10

<details>
<summary><b>Show solution</b></summary>

P10 never waits, and each of its V operations lets one more process in.

1. P1 does P(mutex) and enters. `mutex` = 0.
2. P10 does V(mutex) and enters. `mutex` = 1.
3. P2 enters. `mutex` = 0.
4. P10 leaves with V(mutex). P3 enters.
5. P10 loops: V(mutex), so P4 enters, and so on.

In the end P1 to P9 are inside, and P10 can be inside too: **10**.

Answer: **(d)**

</details>

**Question 13** · PDF p. 107 · Previous year question, GATE CS 2015

The following two functions P1 and P2 that share a variable B with an initial value of 2 execute concurrently.

```c
P1() {
    C = B - 1;
    B = 2 * C;
}
P2() {
    D = 2 * B;
    B = D - 1;
}
```

The number of distinct values that B can possibly take after the execution is ______.

<details>
<summary><b>Show solution</b></summary>

| Order | Steps | B |
|---|---|:-:|
| P1, then P2 | C = 1, B = 2, D = 4, B = 3 | 3 |
| P2, then P1 | D = 4, B = 3, C = 2, B = 4 | 4 |
| Both read B = 2, P1 writes last | C = 1, D = 4, B = 3, B = 2 | 2 |
| Both read B = 2, P2 writes last | C = 1, D = 4, B = 2, B = 3 | 3 |

Possible values: 2, 3, 4.

Answer: **3**

</details>

**Question 14** · PDF p. 113–114 · Solved Q7 (more than one option can be right)

Consider the following code for the producer–consumer problem with semaphores. Producer and consumer can run in parallel.

```c
semaphore A = 1;
semaphore B = 0;
int item;

void producer() {
    while (1) {
        wait(A);
        item = produce();
        signal(B);
    }
}
void consumer() {
    while (1) {
        wait(B);
        consume(item);
        signal(A);
    }
}
```

Which of the following statement(s) is/are true?

- (a) Starvation can be possible for either of producer and consumer
- (b) Deadlock can occur to the process
- (c) Progress is not ensured
- (d) An item produced by the producer gets consumed by the consumer before a new item gets produced by the producer

<details>
<summary><b>Show solution</b></summary>

A = 1 and B = 0, so the order is fixed: produce, consume, produce, consume, …

- **(a) false:** after one step of the other process it is my turn, so waiting is bounded.
- **(b) false:** one of A and B is always available or will be signalled. Neither process holds one semaphore while it waits for the other.
- **(c) true:** it is strict alternation. If the consumer is slow outside its critical part, the producer cannot go on, although nobody uses `item`.
- **(d) true:** the producer needs A again, and only the consumer signals it, after `consume(item)`.

Answer: **(c), (d)**

The PDF explains (c) with a preemption before `signal(B)`. That is not the reason: a preempted process continues later. The reason is the forced alternation.

</details>

**Question 15** · PDF p. 114–115 · Solved Q8

Consider the following two-process synchronization solution.

```c
#define FALSE 0
#define TRUE 1
#define N 2
int turn;
int interested[N] = {FALSE, FALSE};

void enter_region(int process) {
    int other; /* 1 */
    other = 1 - process; /* 2 */
    interested[process] = TRUE; /* 3 */
    turn = process; /* 4 */
    while (turn == other && /* 5 */
           interested[process] == TRUE);
}
/* critical region */
void leave_region(int process) {
    interested[process] = FALSE; /* 6 */
}
```

Which one of the following statements is correct?

- (a) Mutual exclusion is guaranteed, but progress fails
- (b) Deadlock occurs
- (c) Both mutual exclusion and progress are guaranteed
- (d) Mutual exclusion is not guaranteed

<details>
<summary><b>Show solution</b></summary>

It looks like Peterson, but line 5 is wrong: it should be `turn == process && interested[other] == TRUE`.

1. P0 runs lines 1 to 4: `turn = 0`. In line 5 `turn == other` is `0 == 1`, false. P0 **enters**.
2. P1 runs lines 1 to 4: `turn = 1`. In line 5 `turn == other` is `1 == 0`, false. P1 **enters** too.

Both are in the critical region.

Answer: **(d)**

</details>

**Question 16** · PDF p. 116 · Solved Q9

Following is the code for the reader–writer algorithm, where `read_count` = 0, mutex `m` = 1, mutex `db` = 1 and the counting semaphore `s` = 166.

```c
void reader() {
    while (1) {
        P(m);
        read_count++;
        if (read_count == 1)
            P(db);
        X: ____________
        Y: ____________
        /* critical section */
        P(m); /* the PDF prints P(db) */
        read_count--;
        if (read_count == 0)
            V(db);
        W: ____________
        Z: ____________
    }
}
void writer() {
    while (1) {
        P(db);
        /* critical section */
        V(db);
    }
}
```

Choose the correct option for X, Y, W and Z, so that reader–writer works in synchronization.

- (a) X: V(s), Y: V(m), W: V(m), Z: P(s)
- (b) X: V(s), Y: V(m), W: P(m), Z: P(s)
- (c) X: V(m), Y: P(s), W: V(m), Z: V(s)
- (d) None of the above

<details>
<summary><b>Show solution</b></summary>

- **X: V(m)** releases `m`, so that other readers can enter.
- **Y: P(s)** counts one reader in. At most 166 readers can be inside. After the first reader `s` is 165.
- **W: V(m)** releases `m` after `read_count--`.
- **Z: V(s)** counts the reader out.

Answer: **(c)**

Two corrections. The PDF prints `P(db)` after the critical section. With that line the first reader would wait for the lock that it holds itself, so it must be `P(m)`. The PDF also says that `s` falls "to 1" after one reader; it falls to 165.

</details>

**Question 17** · PDF p. 117 · Solved Q10

Consider two processes P1 and P2 that access the shared binary semaphore variables S1, S2, S3. They execute concurrently.

| P1 | P2 |
|---|---|
| P(S1) | P(S2) |
| P(S2) | P(S3) |
| P(S3) | V(S2) |
| critical section | critical section |
| V(S3) | V(S3) |
| V(S2) | P(S1) |
| V(S1) | V(S1) |

Initially S1 = 1, S2 = 1 and S3 = 1. Which of the following statements is true?

- (a) Mutual exclusion is satisfied and no deadlock.
- (b) Mutual exclusion is dissatisfied and deadlock.
- (c) Mutual exclusion is satisfied and deadlock.
- (d) Mutual exclusion is dissatisfied and no deadlock.

<details>
<summary><b>Show solution</b></summary>

**Mutual exclusion is satisfied:** both processes hold S3 during the critical section, and S3 is 1 at the start.

**No deadlock is possible.** Look at every place where a process can wait:

- P1 waits for S2: P2 holds it only until V(S2). In between P2 needs S3, which P1 does not hold yet (P1 takes S3 only after S2). So P2 goes on.
- P1 waits for S3: P2 is in its critical section and will do V(S3) without waiting for anything.
- P2 waits for S2 or S3: P1 has all it needs, finishes and releases them.
- P2 waits for S1: P2 **holds nothing** at this point, so P1 can finish and do V(S1).

There is never a circle of waiting processes.

Answer: **(a)**

**The PDF prints (c)** and says that both wait for S3. This cannot happen: whoever holds S3 is at its critical section and goes on to V(S3). I checked all interleavings with a program, also for repeated runs: no deadlock.

</details>

**Question 18** · PDF p. 117–118 · Solved Q11 (more than one option can be right)

Which of the following is/are a solution to the standard dining philosopher problem that avoids deadlock?

- (a) Allow only 4 philosophers to dine-in
- (b) Odd philosopher picks up left fork first and even one picks right fork first
- (c) Ensure that all philosophers pick up left fork first
- (d) None

<details>
<summary><b>Show solution</b></summary>

- **(a) avoids it:** 4 philosophers and 5 forks. Even if each holds one, one fork is left, so somebody can eat and then release two forks.
- **(b) avoids it:** two neighbours compete for the same fork **first**. The one who loses holds nothing, so the circle is broken.
- **(c) does not:** all five take the left fork, and all wait for the right one.

Answer: **(a), (b)**

</details>

**Question 19** · PDF p. 119 · Solved Q12 (more than one option can be right)

Consider the following pseudo-code for process X and process Y. Assume the initial value of `temp` to be 0. Also, consider testing of `temp` and its assignment to be atomic.

```c
/* Process X */
while (TRUE) {
    if (temp == 1) then
        sleep();
    /* critical section */
    temp = 1;
    wakeup(Y);
}
```



```c
/* Process Y */
while (TRUE) {
    if (temp == 0) then
        sleep();
    /* critical section */
    temp = 0;
    wakeup(Y); /* wakeup(X) is meant */
}
```

Which of the following is/are TRUE?

- (a) Mutual exclusion is not guaranteed
- (b) Progress is not satisfied
- (c) Bounded waiting is satisfied
- (d) Both the processes may sleep at the same time

<details>
<summary><b>Show solution</b></summary>

**(b) true:** if X does not want to enter, `temp` stays 0 and Y can never enter. Strict alternation.

**(c) true:** while one process waits, the other can enter only a small number of times before it is stopped by `temp` itself. A deadlock does not contradict this: bounded waiting only limits how often the **others** enter.

**(d) true:** Y tests `temp == 0` and is preempted before `sleep()`. X runs its critical section, sets `temp = 1` and calls `wakeup(Y)`, which is lost. Now Y sleeps. X loops, sees `temp == 1` and sleeps too.

**(a) is also true**, against the PDF. Only the test and the assignment are atomic, so X can be preempted between `temp = 1` and `wakeup(Y)`:

| Step | Process | Action |
|:-:|:-:|---|
| 1 | X | Leaves the CS, sets `temp = 1`, preempted |
| 2 | Y | Sees 1, enters and leaves the CS, sets `temp = 0` |
| 3 | Y | Loops, sees 0, sleeps |
| 4 | X | Continues with the late `wakeup(Y)` |
| 5 | X | Loops, sees `temp == 0`, **enters the CS** |
| 6 | Y | Is awake, does not test again (`if`), **enters the CS** |

Correct answer: **(a), (b), (c), (d)**. The PDF prints (b), (c), (d) and calls mutual exclusion guaranteed. I found the sequence above with a program that tries all interleavings. With `while` instead of `if`, step 6 would not happen.

</details>

## Common traps

- Progress fails as soon as a process in its **remainder** section can block another.
- Deadlock-free does not mean starvation-free.
- TSL and compare-and-swap give no bounded waiting.
- In the bounded buffer never call `wait(mutex)` before `wait(empty)` or `wait(full)`.
- Negative semaphore value = number of blocked processes. This holds only for the version that blocks.
- A binary semaphore stays 1 if it is signalled when it is already 1.
- `x.signal()` in a monitor is lost if nobody waits. `signal(S)` is not.
- An unprotected `x = x + 1` is three steps.

## How GATE asks it

- **MCQ:** a two-process protocol with flags or `turn`; which condition fails.
- **NAT:** final value of a semaphore; minimum or maximum value of a shared variable; number of processes in the CS.
- **MSQ:** possible outputs or final values of concurrent code.
- **MCQ:** missing or exchanged `wait` and `signal` in producer–consumer or readers–writers code.
- **NAT:** how many times something is printed with semaphores.

## Summary

- Race condition → critical section → mutual exclusion, progress, bounded waiting.
- Lock variable fails; strict alternation has no progress; Peterson is right for two processes; TSL has no bounded waiting.
- Semaphore: `wait` = −1, `signal` = +1, both atomic. Counting for resources, binary for mutual exclusion, 0 for ordering.
- Bounded buffer: `mutex` 1, `empty` n, `full` 0. Readers–writers: first reader locks, last reader unlocks. Philosophers: break the circle.
- Monitor: one process inside at a time, condition variables without memory.
