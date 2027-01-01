---
title: Deadlock
---

Processes compete for a limited number of resources. If each one holds something and waits for something that another one holds, all of them can wait for ever. **GATE asks mostly three things: the minimum number of resources, Banker's algorithm, and whether a graph or a piece of code can deadlock.**

## What a deadlock is

A process that asks for a resource which is not free goes to the **waiting** state. A **deadlock** occurs when such processes can never become ready again, because the resources they need are held by other waiting processes.

**Definition:** a set of processes is deadlocked if every process in the set waits for an event that only another process of the set can cause.

<svg viewBox="0 0 320 150" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="94" y="11" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="110.0" cy="24" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="94" y="113" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="110.0" cy="126" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="40" cy="75" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="40" y="79" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="180" cy="75" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="180" y="79" text-anchor="middle" font-size="11" fill="#111">P2</text>
<polyline points="53.7,65.0 94.0,35.7" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="94.0,35.7 86.1,37.1 90.2,42.8" fill="#b3261e"/>
<polyline points="126.0,35.7 166.3,65.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="166.3,65.0 162.5,57.9 158.4,63.6" fill="#1a5fb4"/>
<polyline points="166.3,85.0 126.0,114.3" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="126.0,114.3 133.9,112.9 129.8,107.2" fill="#b3261e"/>
<polyline points="94.0,114.3 53.7,85.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="53.7,85.0 57.5,92.1 61.6,86.4" fill="#1a5fb4"/>
<text x="110" y="8" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="110" y="149" text-anchor="middle" font-size="10" fill="#111">R2</text>
<text x="226" y="58" text-anchor="start" font-size="10" fill="#111">red: waits for</text>
<text x="226" y="78" text-anchor="start" font-size="10" fill="#111">blue: assigned to</text>
</g>
</svg>

P1 holds R2 and waits for R1. P2 holds R1 and waits for R2. In a deadlock no process finishes, so none releases its resources.

## System model

- A system has processes and a **finite** number of resources, which the processes share. Examples: CPU cycles, memory, files, I/O devices.
- A resource **type** can have several identical **instances**. If a process asks for the type, **any** instance must do.
- If not every instance would do, the instances are not identical and need different types.

**Example:** two printers on the 12th floor can be one type, because the people there can use either. A printer on the 12th floor and one on the ground floor are two different types.

- A process cannot ask for more instances than the system has (not three printers if there are two).

**A process uses a resource in three steps**

1. **Request:** if the resource is not free, the process waits.
2. **Use:** for example, print on the printer.
3. **Release:** the resource is free again.

Request and release are system calls, such as `open()` and `close()`, or `allocate()` and `free()` for memory. For resources that the OS does not manage, `wait()` and `signal()` on a semaphore or a mutex lock do the same job.

### Types of resources

<svg viewBox="0 0 340 92" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="95.0" y="4" width="150" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="20.0" text-anchor="middle" font-size="10.5" fill="#111">Resources</text>
<rect x="4.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="44.0" y="76.0" text-anchor="middle" font-size="10" fill="#111">Reusable</text>
<polyline points="170.0,28 44.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="44.0,55 51.8,56.9 50.3,50.1" fill="#1a5fb4"/>
<rect x="88.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="128.0" y="76.0" text-anchor="middle" font-size="10" fill="#111">Consumable</text>
<polyline points="170.0,28 128.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="128.0,55 135.9,54.0 132.2,48.2" fill="#1a5fb4"/>
<rect x="172.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="212.0" y="76.0" text-anchor="middle" font-size="10" fill="#111">Preemptable</text>
<polyline points="170.0,28 212.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="212.0,55 207.8,48.2 204.1,54.0" fill="#1a5fb4"/>
<rect x="256.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="296.0" y="70.0" text-anchor="middle" font-size="10" fill="#111">Non-</text>
<text x="296.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">preemptable</text>
<polyline points="170.0,28 296.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="296.0,55 289.7,50.1 288.2,56.9" fill="#1a5fb4"/>
</g>
</svg>

| Type | Meaning and examples |
|---|---|
| Reusable | Used by one process at a time, not used up: CPU, I/O devices, memory |
| Consumable | Created (produced) and destroyed (consumed): interrupts, signals, data in I/O buffers |
| Preemptable | Can be taken away without harm: CPU, memory, buffers |
| Non-preemptable | Taking it away makes the computation fail: printer, tape drive, optical scanner |

## Four necessary conditions

A deadlock is possible only if **all four** hold at the same time.

| Condition | Meaning |
|---|---|
| 1. Mutual exclusion | At least one resource can be used by only one process at a time |
| 2. Hold and wait | A process holds at least one resource and waits for another one |
| 3. No preemption | A resource cannot be taken away; only its holder releases it |
| 4. Circular wait | P0 waits for P1, P1 for P2, …, Pn for P0 |

- Deadlock $\Rightarrow (1 \land 2 \land 3 \land 4)$. So if $\lnot(1 \land 2 \land 3 \land 4)$, there is **no** deadlock. Breaking **one** condition is enough.
- Circular wait implies hold and wait, so the four conditions are not completely independent.

<svg viewBox="0 0 340 120" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="15" y="23" width="30" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="30.0" y="38.0" text-anchor="middle" font-size="10" fill="#111">R2</text>
<circle cx="86" cy="34" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="86" y="38" text-anchor="middle" font-size="10" fill="#111">P2</text>
<polyline points="45,34 72,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="72,34 64.8,30.5 64.8,37.5" fill="#1a5fb4"/>
<rect x="127" y="23" width="30" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="142.0" y="38.0" text-anchor="middle" font-size="10" fill="#111">R1</text>
<polyline points="100,34 127,34" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="127,34 119.8,30.5 119.8,37.5" fill="#b3261e"/>
<circle cx="198" cy="34" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="198" y="38" text-anchor="middle" font-size="10" fill="#111">P1</text>
<polyline points="157,34 184,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="184,34 176.8,30.5 176.8,37.5" fill="#1a5fb4"/>
<text x="4" y="14" text-anchor="start" font-size="10" fill="#111" font-weight="bold">Open chain: no deadlock, P1 can finish</text>
<rect x="15" y="77" width="30" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="30.0" y="92.0" text-anchor="middle" font-size="10" fill="#111">R3</text>
<circle cx="86" cy="88" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="86" y="92" text-anchor="middle" font-size="10" fill="#111">P3</text>
<polyline points="45,88 72,88" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="72,88 64.8,84.5 64.8,91.5" fill="#1a5fb4"/>
<rect x="127" y="77" width="30" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="142.0" y="92.0" text-anchor="middle" font-size="10" fill="#111">R2</text>
<polyline points="100,88 127,88" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="127,88 119.8,84.5 119.8,91.5" fill="#b3261e"/>
<circle cx="198" cy="88" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="198" y="92" text-anchor="middle" font-size="10" fill="#111">P2</text>
<polyline points="157,88 184,88" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="184,88 176.8,84.5 176.8,91.5" fill="#1a5fb4"/>
<rect x="239" y="77" width="30" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="254.0" y="92.0" text-anchor="middle" font-size="10" fill="#111">R1</text>
<polyline points="212,88 239,88" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="239,88 231.8,84.5 231.8,91.5" fill="#b3261e"/>
<circle cx="310" cy="88" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="310" y="92" text-anchor="middle" font-size="10" fill="#111">P1</text>
<polyline points="269,88 296,88" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="296,88 288.8,84.5 288.8,91.5" fill="#1a5fb4"/>
<polyline points="310,102 310,116 30,116" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polyline points="30,116 30,100" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="30,100 26.5,107.2 33.5,107.2" fill="#b3261e"/>
<text x="4" y="68" text-anchor="start" font-size="10" fill="#111" font-weight="bold">Closed chain: deadlock</text>
</g>
</svg>

> [!WARNING]
> The conditions are **necessary**. If resources have several instances, all four can hold without a deadlock (see the second cycle below).

## Resource allocation graph (RAG)

A directed graph with two kinds of vertices: processes (**circles**) and resource types (**rectangles**). Each dot in a rectangle is one instance.

<svg viewBox="0 0 330 56" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="30" cy="24" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="30" y="28" text-anchor="middle" font-size="10" fill="#111">Pi</text>
<rect x="90" y="13" width="32" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="106.0" y="28.0" text-anchor="middle" font-size="10" fill="#111">Rj</text>
<polyline points="45,24 89,24" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="89,24 81.8,20.5 81.8,27.5" fill="#b3261e"/>
<text x="76" y="52" text-anchor="middle" font-size="10" fill="#111">request edge</text>
<circle cx="210" cy="24" r="15" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="210" y="28" text-anchor="middle" font-size="10" fill="#111">Pi</text>
<rect x="270" y="13" width="32" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="286.0" y="28.0" text-anchor="middle" font-size="10" fill="#111">Rj</text>
<polyline points="269,24 226,24" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="226,24 233.2,27.5 233.2,20.5" fill="#1a5fb4"/>
<text x="256" y="52" text-anchor="middle" font-size="10" fill="#111">assignment edge</text>
</g>
</svg>

- **Request edge** $P_i \rightarrow R_j$: the process waits for an instance.
- **Assignment edge** $R_j \rightarrow P_i$: the process holds an instance.
- On a request, a request edge is added. When an instance is free, the OS turns it into an assignment edge. When the process releases the resource, the assignment edge is deleted.

**Example**

<svg viewBox="0 0 300 190" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="69" y="13" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="85.0" cy="26" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="159" y="13" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="175.0" cy="26" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="61" y="147" width="48" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="78.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="92.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="188" y="147" width="64" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="206.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="220.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="234.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="40" cy="95" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="40" y="99" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="130" cy="95" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="130" y="99" text-anchor="middle" font-size="11" fill="#111">P2</text>
<circle cx="220" cy="95" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="220" y="99" text-anchor="middle" font-size="11" fill="#111">P3</text>
<polyline points="49.3,80.8 76.5,39.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="76.5,39.0 69.7,43.1 75.5,46.9" fill="#b3261e"/>
<polyline points="93.5,39.0 120.7,80.8" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="120.7,80.8 119.7,72.9 113.9,76.7" fill="#1a5fb4"/>
<polyline points="139.3,80.8 166.5,39.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="166.5,39.0 159.7,43.1 165.5,46.9" fill="#b3261e"/>
<polyline points="183.5,39.0 210.7,80.8" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="210.7,80.8 209.7,72.9 203.9,76.7" fill="#1a5fb4"/>
<polyline points="76.0,147.0 49.7,109.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="49.7,109.0 50.9,116.9 56.7,112.9" fill="#1a5fb4"/>
<polyline points="94.0,147.0 120.3,109.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="120.3,109.0 113.3,112.9 119.1,116.9" fill="#1a5fb4"/>
<text x="85" y="10" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="175" y="10" text-anchor="middle" font-size="10" fill="#111">R3</text>
<text x="85" y="186" text-anchor="middle" font-size="10" fill="#111">R2</text>
<text x="220" y="186" text-anchor="middle" font-size="10" fill="#111">R4</text>
</g>
</svg>

- P = {P1, P2, P3}, R = {R1, R2, R3, R4}
- E = {P1→R1, P2→R3, R1→P2, R2→P1, R2→P2, R3→P3}
- Instances: R1 one, R2 two, R3 one, R4 three.
- P1 holds an R2 and waits for R1. P2 holds an R1 and an R2 and waits for R3. P3 holds R3.
- There is no cycle, so there is no deadlock: P3 finishes, then P2, then P1.

### Cycle and deadlock

| | One instance per type | Several instances |
|---|---|---|
| No cycle | No deadlock | No deadlock |
| Cycle | **Deadlock** | Deadlock **possible** |
| A cycle is | Necessary and sufficient | Necessary, not sufficient |

**Words:** if "A then B" is true, A is **sufficient** for B (A is all that is needed), and B is **necessary** for A (A cannot happen without B).

**One instance each:** the cycle P1→R2→P2→R1→P1 is a deadlock.

<svg viewBox="0 0 240 160" width="240" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="34" y="66" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="50.0" cy="79" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="174" y="66" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="190.0" cy="79" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="120" cy="24" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="120" y="28" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="120" cy="134" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="120" y="138" text-anchor="middle" font-size="11" fill="#111">P2</text>
<polyline points="133.4,34.5 174.0,66.4" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="174.0,66.4 170.5,59.2 166.2,64.7" fill="#b3261e"/>
<polyline points="174.0,91.6 133.4,123.5" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="133.4,123.5 141.2,121.8 136.9,116.3" fill="#1a5fb4"/>
<polyline points="106.6,123.5 66.0,91.6" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="66.0,91.6 69.5,98.8 73.8,93.3" fill="#b3261e"/>
<polyline points="66.0,66.4 106.6,34.5" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="106.6,34.5 98.8,36.2 103.1,41.7" fill="#1a5fb4"/>
<text x="18" y="83" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="222" y="83" text-anchor="middle" font-size="10" fill="#111">R2</text>
</g>
</svg>

**Several instances:** the same cycle, but **no** deadlock.

<svg viewBox="0 0 260 210" width="260" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="76" y="37" width="48" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="93.0" cy="50" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="107.0" cy="50" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="76" y="147" width="48" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="93.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="107.0" cy="160" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="40" cy="105" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="40" y="109" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="160" cy="105" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="160" y="109" text-anchor="middle" font-size="11" fill="#111">P2</text>
<circle cx="200" cy="24" r="17" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="200" y="28" text-anchor="middle" font-size="11" fill="#111">P4</text>
<circle cx="200" cy="186" r="17" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="200" y="190" text-anchor="middle" font-size="11" fill="#111">P3</text>
<polyline points="85.8,63.0 52.5,93.5" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="52.5,93.5 60.2,91.2 55.5,86.1" fill="#1a5fb4"/>
<polyline points="52.5,116.5 85.8,147.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="85.8,147.0 82.8,139.6 78.1,144.7" fill="#b3261e"/>
<polyline points="114.2,147.0 147.5,116.5" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="147.5,116.5 139.8,118.8 144.5,123.9" fill="#1a5fb4"/>
<polyline points="147.5,93.5 114.2,63.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="114.2,63.0 117.2,70.4 121.9,65.3" fill="#b3261e"/>
<polyline points="124.0,43.8 183.5,28.3" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="183.5,28.3 175.7,26.7 177.4,33.5" fill="#1a5fb4"/>
<polyline points="124.0,166.2 183.5,181.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="183.5,181.7 177.4,176.5 175.7,183.3" fill="#1a5fb4"/>
<text x="100" y="32" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="100" y="188" text-anchor="middle" font-size="10" fill="#111">R2</text>
</g>
</svg>

P4 holds an R1 and P3 an R2, and both wait for nothing. When they finish, P1 or P2 gets what it needs, and the cycle is broken.

> [!TIP]
> For graphs with several instances: find a process that can finish, remove its edges (it releases everything), and repeat. If processes are left that cannot finish, they are deadlocked.

## Number of resources for no deadlock

One resource type with $m$ instances, $n$ processes, each needs at most $k$.

**Worst case:** every process has $k - 1$ and waits for one more. With one more instance, one process finishes and releases all it has.

$$
m \ge n(k-1) + 1
$$

If process $i$ needs at most $k_i$:

$$
m \ge \sum_{i=1}^{n}(k_i - 1) + 1
$$

- Largest $m$ for which a deadlock is **possible**: $n(k-1)$.
- Smallest $m$ for which it is **impossible**: $n(k-1)+1$.

## Handling deadlocks

<svg viewBox="0 0 340 92" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="95.0" y="4" width="150" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="20.0" text-anchor="middle" font-size="10.5" fill="#111">Handling deadlocks</text>
<rect x="4.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="44.0" y="76.0" text-anchor="middle" font-size="10" fill="#111">Prevention</text>
<polyline points="170.0,28 44.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="44.0,55 51.8,56.9 50.3,50.1" fill="#1a5fb4"/>
<rect x="88.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="128.0" y="76.0" text-anchor="middle" font-size="10" fill="#111">Avoidance</text>
<polyline points="170.0,28 128.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="128.0,55 135.9,54.0 132.2,48.2" fill="#1a5fb4"/>
<rect x="172.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="212.0" y="70.0" text-anchor="middle" font-size="10" fill="#111">Detection,</text>
<text x="212.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">recovery</text>
<polyline points="170.0,28 212.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="212.0,55 207.8,48.2 204.1,54.0" fill="#1a5fb4"/>
<rect x="256.0" y="56" width="80.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="296.0" y="70.0" text-anchor="middle" font-size="10" fill="#111">Ignore</text>
<text x="296.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">(ostrich)</text>
<polyline points="170.0,28 296.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="296.0,55 289.7,50.1 288.2,56.9" fill="#1a5fb4"/>
</g>
</svg>

| Method | Idea |
|---|---|
| Prevention | Make one of the four conditions impossible |
| Avoidance | Look ahead at each request; grant it only if the next state is safe |
| Detection and recovery | Let it happen, find it, repair it |
| Ignorance (ostrich) | Assume that it never happens |

## Deadlock prevention

### a) Mutual exclusion

Sharable resources, such as **read-only files**, never cause a deadlock: every reader gets permission. But some resources cannot be shared by nature, for example a mutex lock. So this condition cannot always be denied.

### b) Hold and wait

| Way | Rule |
|---|---|
| Conservative | Get **all** resources before starting |
| No hold | Release everything before asking for more |
| No endless wait | After some waiting time, release what is held |

**Example:** a process copies from a CD drive to a disk file and then prints the file.

- **All at the start:** it gets CD drive, file and printer. It keeps the printer all the time, although it needs it only at the end.
- **No hold:** it asks for CD drive and file, copies, releases both. Then it asks for file and printer, prints, releases both.

**Disadvantages:** low use of the resources; the needs are often not known in advance; starvation is possible.

### c) No preemption

If a process asks for something that it cannot get at once, it releases **all** it holds. It starts again only when it can get the old and the new resources.

**Another version**

1. Resources free: give them.
2. Held by a process that is itself **waiting**: take them from that process and give them.
3. Otherwise: the process waits. While it waits, its own resources may be taken by others. It continues when it has got back everything, old and new.

This works for resources whose state can be saved (CPU, memory), not for printers.

### d) Circular wait

Give every resource type a **unique number**. A process may ask only in **increasing** order.

**Example:** R1 = 10, R2 = 5, R3 = 3, R4 = 8, R5 = 9, R6 = 12, R7 = 15, R8 = 11. A process asks in the order 3, 9, 10, 11, 12, 15, 8, 3.

<svg viewBox="0 0 340 76" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="8" width="34" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="21.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">3</text>
<polyline points="38,19 59,19" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="59,19 51.8,15.5 51.8,22.5" fill="#1a5fb4"/>
<rect x="60" y="8" width="34" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="77.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">9</text>
<polyline points="94,19 115,19" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="115,19 107.8,15.5 107.8,22.5" fill="#1a5fb4"/>
<rect x="116" y="8" width="34" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="133.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">10</text>
<polyline points="150,19 171,19" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="171,19 163.8,15.5 163.8,22.5" fill="#1a5fb4"/>
<rect x="172" y="8" width="34" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="189.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">11</text>
<polyline points="206,19 227,19" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="227,19 219.8,15.5 219.8,22.5" fill="#1a5fb4"/>
<rect x="228" y="8" width="34" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="245.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">12</text>
<polyline points="262,19 283,19" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="283,19 275.8,15.5 275.8,22.5" fill="#1a5fb4"/>
<rect x="284" y="8" width="34" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="301.0" y="23.0" text-anchor="middle" font-size="10.5" fill="#111">15</text>
<rect x="172" y="48" width="34" height="22" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="189.0" y="63.0" text-anchor="middle" font-size="10.5" fill="#111">8</text>
<polyline points="301,30 301,59 207,59" fill="none" stroke="#b3261e" stroke-width="1.5" stroke-dasharray="4 3"/>
<polygon points="207,59 214.2,62.5 214.2,55.5" fill="#b3261e"/>
<text x="160" y="63" text-anchor="end" font-size="10" fill="#111">not allowed: 8 &lt; 15</text>
</g>
</svg>

The requests up to 15 are allowed. The request for **8** is refused, because 8 is smaller than 15, and so is the later request for 3.

**Why it works:** in a circle the numbers would have to increase all the way round and come back to the start, which is impossible.

## Deadlock avoidance

Prevention costs device use and throughput. Avoidance needs **more information**: how will the resources be requested? For example, if the system knows the order in which each process will use R1 and R2, it can decide whether a process should wait, even if the resource is free now.

- Usually each process declares its **maximum** need of each type.
- The algorithm checks the allocation state at every request, so that a circular wait can never arise.
- **Resource allocation state** = available resources + allocated resources + maximum demands.

### Safe and unsafe states

<svg viewBox="0 0 300 150" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="20" y="6" width="220" height="138" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<polygon points="20,6 240,6 240,40 20,84" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<rect x="32" y="16" width="76" height="30" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="70.0" y="35.0" text-anchor="middle" font-size="10.5" fill="#111">Deadlock</text>
<text x="168" y="28" text-anchor="middle" font-size="11" fill="#111" font-weight="bold">Unsafe</text>
<text x="140" y="106" text-anchor="middle" font-size="12" fill="#111" font-weight="bold">Safe</text>
</g>
</svg>

**Safe sequence** <P1, P2, …, Pn>: for each $P_i$, what it can still ask for can be met by the available resources **plus** what all earlier processes of the sequence release.

| State | Meaning |
|---|---|
| Safe | At least one safe sequence exists |
| Unsafe | No safe sequence exists |

- Safe → no deadlock.
- Unsafe → a deadlock is **possible**, not certain. Processes may ask for less than their maximum or release early.
- Every deadlocked state is unsafe.
- Avoidance: never enter an **unsafe** state. Do not start a process if its maximum could lead to one.

> [!IMPORTANT]
> In a safe state the system **can** avoid a deadlock if it grants requests with care. Careless granting can still lead from a safe to an unsafe state.

<svg viewBox="0 0 320 92" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="85.0" y="4" width="150" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="160.0" y="20.0" text-anchor="middle" font-size="10.5" fill="#111">Avoidance</text>
<rect x="4.0" y="56" width="154.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="81.0" y="70.0" text-anchor="middle" font-size="10" fill="#111">RAG with claim edges</text>
<text x="81.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">(one instance each)</text>
<polyline points="160.0,28 81.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="81.0,55 88.9,56.0 86.7,49.4" fill="#1a5fb4"/>
<rect x="162.0" y="56" width="154.0" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="239.0" y="70.0" text-anchor="middle" font-size="10" fill="#111">Banker&#x27;s algorithm</text>
<text x="239.0" y="82.0" text-anchor="middle" font-size="10" fill="#111">(several instances)</text>
<polyline points="160.0,28 239.0,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="239.0,55 233.3,49.4 231.1,56.0" fill="#1a5fb4"/>
</g>
</svg>

### RAG algorithm (one instance per type)

<svg viewBox="0 0 300 150" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="94" y="11" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="110.0" cy="24" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="94" y="113" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="110.0" cy="126" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="40" cy="75" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="40" y="79" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="180" cy="75" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="180" y="79" text-anchor="middle" font-size="11" fill="#111">P2</text>
<polyline points="94.0,35.7 53.7,65.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="53.7,65.0 61.6,63.6 57.5,57.9" fill="#1a5fb4"/>
<polyline points="166.3,65.0 126.0,35.7" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="126.0,35.7 129.8,42.8 133.9,37.1" fill="#b3261e"/>
<polyline points="53.7,85.0 94.0,114.3" fill="none" stroke="#b3261e" stroke-width="1.5" stroke-dasharray="4 3"/>
<polygon points="94.0,114.3 90.2,107.2 86.1,112.9" fill="#b3261e"/>
<polyline points="166.3,85.0 126.0,114.3" fill="none" stroke="#b3261e" stroke-width="1.5" stroke-dasharray="4 3"/>
<polygon points="126.0,114.3 133.9,112.9 129.8,107.2" fill="#b3261e"/>
<text x="110" y="8" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="110" y="149" text-anchor="middle" font-size="10" fill="#111">R2</text>
<text x="214" y="72" text-anchor="start" font-size="10" fill="#111">dashed = claim</text>
</g>
</svg>

- **Claim edge** (dashed) $P_i \dashrightarrow R_j$: the process **may** ask for $R_j$ later. All claims must be in the graph before the process starts.
- Request: claim edge → request edge. Granted: request edge → assignment edge $R_j \rightarrow P_i$. Release: assignment edge → claim edge.
- Grant only if the new assignment edge makes **no cycle** (claim edges count too). Otherwise the process waits, even if the resource is free.

In the figure R1→P1 is an assignment, P2→R1 a request, and P1, P2 both claim R2. If P2 asks for R2, it must **wait**: R2→P2 would close the cycle P1→R2→P2→R1→P1. P1 may have R2.

### Banker's algorithm (several instances)

**Rules:** each process declares its maximum at the start. A process that gets all it needs finishes in finite time and releases everything.

It runs when a process **asks** for resources (is the new state safe?) and when a process **ends** (can a waiting process now get them?).

**Data** for $n$ processes and $m$ types:

| Name | Size | Meaning |
|---|:-:|---|
| Available[j] | $m$ | Free instances of $R_j$ |
| Max[i, j] | $n \times m$ | Most that $P_i$ may ask for |
| Allocation[i, j] | $n \times m$ | What $P_i$ holds now |
| Need[i, j] | $n \times m$ | What $P_i$ may still ask for |

$$
\text{Need} = \text{Max} - \text{Allocation}
$$

$$
\text{Available} = \text{Total} - \sum_i \text{Allocation}_i
$$

**Safety algorithm**

1. Work = Available. No process is finished.
2. Find an unfinished $P_i$ with Need$_i \le$ Work (in **every** type).
3. Work = Work + Allocation$_i$. Mark $P_i$ as finished. Go to 2.
4. If all are finished, the state is **safe**.

**Resource request algorithm** for Request$_i$

1. If Request$_i \le$ Need$_i$ is false: error, more than claimed.
2. If Request$_i \le$ Available is false: $P_i$ waits.
3. Pretend to grant it:

```text
Available    -= Request_i
Allocation_i += Request_i
Need_i       -= Request_i
```

4. Run the safety algorithm. Safe: really grant it. Unsafe: restore the old state, and $P_i$ waits.

> [!WARNING]
> Compare **type by type**, not the sums. (2, 0) is not ≤ (1, 5), although 2 < 6.

## Detection and recovery

If the system uses neither prevention nor avoidance, a deadlock can happen. Then it needs an algorithm to **detect** it and one to **recover**.

**Cost:** keeping the information, running the algorithm, and the losses of the recovery.

### Detection with one instance per type: wait-for graph

Remove the resource nodes from the RAG and join the edges: $P_i \rightarrow R \rightarrow P_j$ becomes $P_i \rightarrow P_j$ ("$P_i$ waits for $P_j$").

<svg viewBox="0 0 320 250" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="34" y="67" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="50.0" cy="80" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="144" y="67" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="160.0" cy="80" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="254" y="67" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="270.0" cy="80" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="34" y="207" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="50.0" cy="220" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="254" y="207" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="270.0" cy="220" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="160" cy="22" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="160" y="26" text-anchor="middle" font-size="11" fill="#111">P5</text>
<circle cx="50" cy="140" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="50" y="144" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="160" cy="140" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="160" y="144" text-anchor="middle" font-size="11" fill="#111">P2</text>
<circle cx="270" cy="140" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="270" y="144" text-anchor="middle" font-size="11" fill="#111">P3</text>
<circle cx="160" cy="220" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="160" y="224" text-anchor="middle" font-size="11" fill="#111">P4</text>
<polyline points="50.0,123.0 50.0,93.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="50.0,93.0 46.5,100.2 53.5,100.2" fill="#b3261e"/>
<polyline points="66.0,88.7 145.1,131.9" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="145.1,131.9 140.4,125.4 137.1,131.5" fill="#1a5fb4"/>
<polyline points="160.0,123.0 160.0,93.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="160.0,93.0 156.5,100.2 163.5,100.2" fill="#b3261e"/>
<polyline points="160.0,67.0 160.0,39.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="160.0,39.0 156.5,46.2 163.5,46.2" fill="#1a5fb4"/>
<polyline points="174.9,131.9 254.0,88.7" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="254.0,88.7 246.0,89.1 249.3,95.2" fill="#b3261e"/>
<polyline points="270.0,93.0 270.0,123.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="270.0,123.0 273.5,115.8 266.5,115.8" fill="#1a5fb4"/>
<polyline points="270.0,157.0 270.0,207.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="270.0,207.0 273.5,199.8 266.5,199.8" fill="#b3261e"/>
<polyline points="173.7,150.0 254.0,208.4" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="254.0,208.4 250.2,201.3 246.1,207.0" fill="#b3261e"/>
<polyline points="254.0,220.0 177.0,220.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="177.0,220.0 184.2,223.5 184.2,216.5" fill="#1a5fb4"/>
<polyline points="143.0,220.0 66.0,220.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="66.0,220.0 73.2,223.5 73.2,216.5" fill="#b3261e"/>
<polyline points="50.0,207.0 50.0,157.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="50.0,157.0 46.5,164.2 53.5,164.2" fill="#1a5fb4"/>
<text x="24" y="84" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="134" y="84" text-anchor="middle" font-size="10" fill="#111">R3</text>
<text x="298" y="84" text-anchor="middle" font-size="10" fill="#111">R4</text>
<text x="50" y="246" text-anchor="middle" font-size="10" fill="#111">R2</text>
<text x="270" y="246" text-anchor="middle" font-size="10" fill="#111">R5</text>
</g>
</svg>

<svg viewBox="0 0 280 190" width="280" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="140" cy="22" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="140" y="26" text-anchor="middle" font-size="11" fill="#111">P5</text>
<circle cx="40" cy="95" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="40" y="99" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="140" cy="95" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="140" y="99" text-anchor="middle" font-size="11" fill="#111">P2</text>
<circle cx="240" cy="95" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="240" y="99" text-anchor="middle" font-size="11" fill="#111">P3</text>
<circle cx="140" cy="168" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="140" y="172" text-anchor="middle" font-size="11" fill="#111">P4</text>
<polyline points="57.0,95.0 123.0,95.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="123.0,95.0 115.8,91.5 115.8,98.5" fill="#b3261e"/>
<polyline points="140.0,78.0 140.0,39.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="140.0,39.0 136.5,46.2 143.5,46.2" fill="#b3261e"/>
<polyline points="157.0,95.0 223.0,95.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="223.0,95.0 215.8,91.5 215.8,98.5" fill="#b3261e"/>
<polyline points="140.0,112.0 140.0,151.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="140.0,151.0 143.5,143.8 136.5,143.8" fill="#b3261e"/>
<polyline points="226.3,105.0 153.7,158.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="153.7,158.0 161.6,156.6 157.5,150.9" fill="#b3261e"/>
<polyline points="126.3,158.0 53.7,105.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="53.7,105.0 57.5,112.1 61.6,106.4" fill="#b3261e"/>
</g>
</svg>

There is a deadlock **if and only if** the wait-for graph has a cycle. Here: P1→P2→P4→P1 and P1→P2→P3→P4→P1. So P1, P2, P3 and P4 are deadlocked; P5 is not.

The system keeps this graph up to date and searches it for a cycle from time to time.

### Detection with several instances

A variation of Banker's algorithm: use the **current request** instead of Need, and satisfy the requests one by one. Processes that cannot be finished are deadlocked.

### Recovery

<svg viewBox="0 0 340 128" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="95" y="4" width="150" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="20.0" text-anchor="middle" font-size="10.5" fill="#111">Deadlock recovery</text>
<rect x="20" y="50" width="130" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="85.0" y="67.0" text-anchor="middle" font-size="10" fill="#111">Process termination</text>
<rect x="190" y="50" width="130" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="255.0" y="67.0" text-anchor="middle" font-size="10" fill="#111">Resource preemption</text>
<polyline points="170,28 85,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="85,49 92.8,50.7 91.2,43.9" fill="#1a5fb4"/>
<polyline points="170,28 255,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="255,49 248.8,43.9 247.2,50.7" fill="#1a5fb4"/>
<rect x="6" y="98" width="70" height="26" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="41.0" y="115.0" text-anchor="middle" font-size="10" fill="#111">abort all</text>
<rect x="92" y="98" width="76" height="26" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="130.0" y="115.0" text-anchor="middle" font-size="10" fill="#111">one by one</text>
<polyline points="85,76 41,97" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="41,97 49.0,97.0 46.0,90.8" fill="#1a5fb4"/>
<polyline points="85,76 130,97" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="130,97 124.9,90.8 122.0,97.1" fill="#1a5fb4"/>
</g>
</svg>

**a) Process termination**

- **Abort all** deadlocked processes: surely breaks the cycle, but much work is lost.
- **Abort one at a time** until the cycle is gone: better than killing all, but detection must run after each step.

Aborting is not always easy: a process may be in the middle of printing or of updating a database.

**Which one to abort?** Look at

1. its priority,
2. how long it has run already,
3. how many resources it still needs,
4. whether it is interactive or batch.

**b) Resource preemption:** take resources from processes one after another and give them to others until the deadlock is broken.

| Issue | Question |
|---|---|
| Victim selection | Which process and resource cost least (for example, number of resources held)? |
| Rollback | The victim cannot simply go on; return it to a safe state and restart it from there |
| Starvation | The same process may be the victim every time, so limit the number of times |

### Ignoring deadlocks (ostrich algorithm)

The system behaves as if deadlocks never happened. Most general-purpose systems do this, because deadlocks are rare and the other methods cost time at every request.

## Extra (not in PDF)

**Deadlock-free test with the sum of the maxima.** For one type and $n$ processes, no deadlock is possible exactly if

$$
\sum_{i=1}^{n} k_i < m + n
$$

It is the same as the formula above, only easier to remember.

**Largest number of processes.** For $k \ge 2$: $n(k-1) < m$, so

$$
n_{\max} = \left\lceil \frac{m}{k-1} \right\rceil - 1
$$

**Need or Request?** Avoidance uses Need (the worst that can still come). Detection uses Request (what is asked for now). So a state can be unsafe without being a deadlock.

**Number of safe sequences.** At each step count **every** process that can go next. If Work is already enough for all the remaining $r$ processes, they can follow in $r!$ orders.

**Lock order in code.** Draw an edge A→B if some process holds A while it asks for B. If this graph has no cycle, there is no deadlock. This is the circular-wait rule in practice.

| | What happens | Cure |
|---|---|---|
| Deadlock | A set waits for each other; none of it goes on | Break a condition |
| Starvation | One waits for ever while others go on | Aging |
| Livelock | All are active, none goes on | Random delay |

**Weak points of Banker's algorithm.** The maximum must be known, the number of processes and resources must be fixed, and it costs $O(mn^2)$ at every request.

## Solved examples

### Example 1 (easy): number of processes

**Question:** A system has 11 identical printers, and each process needs at most 3. What is the largest number of processes for which a deadlock is impossible?

**Solution:** $n(3-1) < 11 \Rightarrow n < 5.5$, so $n = \mathbf{5}$.

Check: 5 processes with 2 printers each use 10; the 11th lets one finish. With 6 processes, 12 > 11: all printers can be held with 2, 2, 2, 2, 2, 1, and all wait.

### Example 2 (medium): is the state safe?

**Question:** One resource type with 12 instances. Is the state safe? What if P3 gets one more?

| | Allocation | Max |
|---|:-:|:-:|
| P1 | 5 | 10 |
| P2 | 2 | 4 |
| P3 | 2 | 9 |

**Solution:** Available = 12 − 9 = 3. Need = 5, 2, 7.

- P2 (2 ≤ 3): Work = 5. P1 (5 ≤ 5): Work = 10. P3 (7 ≤ 10). **Safe:** <P2, P1, P3>.
- After one more for P3: Available = 2, Need = 5, 2, 6. P2: Work = 4. P1 needs 5, P3 needs 6. **Unsafe**, so the request must wait.

### Example 3 (GATE level): detection

**Question:** No instance of A, B, C is free. Which processes are deadlocked?

| | Allocation (A B C) | Request (A B C) |
|---|:-:|:-:|
| P1 | 0 1 0 | 0 0 0 |
| P2 | 1 0 0 | 0 1 0 |
| P3 | 0 1 0 | 0 0 1 |
| P4 | 0 0 1 | 0 2 0 |

**Solution:**

- P1 asks for nothing: Work = (0, 1, 0).
- P2 asks for one B: Work = (1, 1, 0).
- P3 needs a C, which only P4 holds. P4 needs 2 of B, and one of them is held by P3.

**P3 and P4** are deadlocked.

**Trap:** "P4 can run because a B is free." It needs two.

### Example 4 (GATE level): deadlock in code

**Question:** Three processes lock mutexes in this order and then release both. Can a deadlock happen?

- P1: lock A, lock B
- P2: lock B, lock C
- P3: lock A, lock C

**Solution:** Edges: A→B, B→C, A→C. There is no cycle (the order A, B, C fits all), so **no** deadlock is possible. If P3 took C first and then A, the edge C→A would close the cycle A→B→C→A.

## Questions from the PDF, with solutions

Every question on these pages is here in the PDF's order. All tables were checked with a program. Where the PDF's printed answer is wrong, the solution says so.

**Question 1** · PDF p. 129 · Solved Q1

Suppose a system with only one type of resource and three processes, and each process requests a maximum of two instances of the resource. Find the maximum number of resource instances so that the system goes into deadlock. Also, find the number of resource instances so that the system does not go into deadlock. What is the sum of both the numbers found?

<details>
<summary><b>Show solution</b></summary>

- **Deadlock possible:** each process holds 1 and waits for 1 more. This needs $3 \times (2-1) = 3$ instances.
- **Deadlock impossible:** one more, 4. One process gets its second instance, finishes and releases both.

Sum: $3 + 4 =$ **7**

</details>

**Question 2** · PDF p. 129–130 · Solved Q2

Consider the system with 'N' processes and '10' tape drives (resources). If each process requires '2' tape drives to complete its execution, then what is the maximum value of 'N' which ensures deadlock-free operation?

- (a) 3
- (b) 6
- (c) 9
- (d) 5

<details>
<summary><b>Show solution</b></summary>

Worst case: each process holds 1 drive and waits for the second.

$$N(2-1) + 1 \le 10 \;\Rightarrow\; N \le 9$$

With 9 processes one drive is left; it lets one process finish and release 2. With 10 processes all drives can be held and all wait.

Answer: **(c)**

</details>

**Question 3** · PDF p. 130 · Solved Q3

Consider a system with five processes, where each process requires two tape drives to complete its execution. What is the minimum number of resources required to ensure deadlock-free operation?

- (a) 2
- (b) 4
- (c) 6
- (d) 10

<details>
<summary><b>Show solution</b></summary>

$$n(k-1) + 1 = 5(2-1) + 1 = 6$$

Answer: **(c)**

</details>

**Question 4** · PDF p. 133 · Previous year question, GATE CS 2018

Consider a system with three processes that share four instances of the same resource type. Each process can request a maximum of K instances. Resources can be requested and released only one at a time. The largest value of K that will always avoid deadlock is ______.

<details>
<summary><b>Show solution</b></summary>

$$3(K-1) + 1 \le 4 \;\Rightarrow\; K \le 2$$

Check K = 3: the processes can hold 2, 1, 1. All four are used and all wait.

Answer: **2**

</details>

**Question 5** · PDF p. 137 · Previous year question, GATE CS 2007

A single processor system has three resource types X, Y and Z, which are shared by three processes. There are five units of each resource type. Consider the following scenario, where the column "alloc" denotes the number of units of each resource type allocated to each process, and the column "request" denotes the number of units of each resource type requested by a process in order to complete execution. Which of these processes will finish LAST?

|  | alloc X Y Z | request X Y Z |
|:-:|:-:|:-:|
| P0 | 1 2 1 | 1 0 3 |
| P1 | 2 0 1 | 0 1 2 |
| P2 | 2 2 1 | 1 2 0 |

- (a) P0
- (b) P1
- (c) P2
- (d) None of the above, since the system is in a deadlock

<details>
<summary><b>Show solution</b></summary>

Allocated in total: X = 5, Y = 4, Z = 3. Available: (0, 1, 2).

| Step | Process | Request | New Work |
|:-:|:-:|:-:|:-:|
| 1 | P1 | 0 1 2 | 2 1 3 |
| 2 | P0 | 1 0 3 | 3 3 4 |
| 3 | P2 | 1 2 0 | 5 5 5 |

After step 1, P2 cannot go (it needs 2 of Y), so this is the only order.

Answer: **(c) P2**. The PDF prints option (c) as "P3"; there is no P3.

</details>

**Question 6** · PDF p. 138 · Solved Q4

The following system state defines how four types of resources (A, B, C, D) are allocated to five running processes. Available = {2, 1, 0, 0}.

|  | Allocation A B C D | Max A B C D |
|:-:|:-:|:-:|
| P0 | 0 0 1 2 | 0 0 1 2 |
| P1 | 2 0 0 0 | 2 7 5 0 |
| P2 | 0 0 3 4 | 6 6 5 6 |
| P3 | 2 3 5 4 | 4 3 5 6 |
| P4 | 0 3 3 2 | 0 6 5 2 |

Compute the need matrix and determine whether the system is in a safe state. Answer 1 if any safe state exists, else answer 0.

<details>
<summary><b>Show solution</b></summary>

Need = Max − Allocation:

| | Need A B C D |
|:-:|:-:|
| P0 | 0 0 0 0 |
| P1 | 0 7 5 0 |
| P2 | 6 6 2 2 |
| P3 | 2 0 0 2 |
| P4 | 0 3 2 0 |

| Step | Process | Work after it |
|:-:|:-:|:-:|
| start | – | 2 1 0 0 |
| 1 | P0 | 2 1 1 2 |
| 2 | P3 | 4 4 6 6 |
| 3 | P4 | 4 7 9 8 |
| 4 | P1 | 6 7 9 8 |
| 5 | P2 | 6 7 12 12 |

Safe sequence: <P0, P3, P4, P1, P2>. It is the only one.

Answer: **1**

</details>

**Question 7** · PDF p. 139 · Previous year question, GATE CS 2010

A system has n resources R0, …, Rn−1, and k processes P0, …, Pk−1. The implementation of the resource request logic of each process Pi is as follows:

```c
if (i % 2 == 0) {
  if (i < n)
    request R[i];
  if (i + 2 < n)
    request R[i+2];
}
else {
  if (i < n)
    request R[n-i];
  if (i + 2 < n)
    request R[n-i-2];
}
```

In which of the following situations is a deadlock possible?

- (a) n = 40, k = 26
- (b) n = 21, k = 12
- (c) n = 20, k = 10
- (d) n = 41, k = 19

<details>
<summary><b>Show solution</b></summary>

Even processes go **up** in steps of 2 through the even resources. Odd processes go **down** in steps of 2. A circle needs both directions on the **same** resources.

- **n even (a, c):** $n - i$ is odd for odd $i$. Even processes use even resources, odd processes use odd ones. They never meet: no deadlock.
- **n odd (b, d):** $n - i$ is even, so both use even resources. They must also overlap.

**(b) n = 21, k = 12:** P10 requests R10, then R12. P11 requests R(21−11) = R10, then R8. P9 requests R12, then R10. So P10 holds R10 and waits for R12, while P9 holds R12 and waits for R10: **deadlock possible**.

**(d) n = 41, k = 19:** even processes up to P18 reach R20 at most. Odd processes down from R40: P17 requests R24, then R22. No overlap.

Answer: **(b)**

The PDF prints "request Rn−1" in the odd branch; it must be R(n−i), otherwise all odd processes would ask for the same first resource.

</details>

**Question 8** · PDF p. 140 · Solved Q5

There are four processes and three types of resources. The number of copies of each resource type is (r1, r2, r3) = (3, 2, 2). The table shows the allotted resources and the requests of every process.

| Process | Allotted r1 r2 r3 | Request r1 r2 r3 |
|:-:|:-:|:-:|
| P1 | 1 0 0 | 0 1 2 |
| P2 | 0 0 1 | 1 2 1 |
| P3 | 0 1 0 | 1 0 1 |
| P4 | 1 0 0 | 0 2 2 |

Which of the following is a safe sequence?

- (a) P4, P2, P3, P1
- (b) P1, P2, P4, P3
- (c) P2, P1, P4, P3
- (d) P3, P2, P1, P4

<details>
<summary><b>Show solution</b></summary>

Allotted in total: (2, 1, 1). Available: (1, 1, 1). Only P3 can start, so (a), (b), (c) are out.

| Process | Work after it |
|:-:|:-:|
| P3 | 1 2 1 |
| P2 | 1 2 2 |
| P1 | 2 2 2 |
| P4 | 3 2 2 |

Answer: **(d)**

</details>

**Question 9** · PDF p. 141 · Solved Q6

The system has five processes and three resources (A B C). The maximum count of resources is (10 5 7). Consider the following table of resource allocation.

|  | Max A B C | Allocated A B C |
|:-:|:-:|:-:|
| P0 | 7 5 3 | 0 1 0 |
| P1 | 3 2 2 | 2 0 0 |
| P2 | 9 0 2 | 3 0 2 |
| P3 | 2 2 2 | 2 1 1 |
| P4 | 4 3 3 | 0 0 2 |

What will be a safe sequence?

- (a) P1, P2, P3, P4, P0
- (b) P1, P0, P3, P4, P2
- (c) P1, P3, P4, P0, P2
- (d) Unsafe sequence

<details>
<summary><b>Show solution</b></summary>

Allocated in total: (7, 2, 5). Available: (3, 3, 2).

Need: P0 = 7 4 3, P1 = 1 2 2, P2 = 6 0 0, P3 = 0 1 1, P4 = 4 3 1.

| Process | Work after it |
|:-:|:-:|
| P1 | 5 3 2 |
| P3 | 7 4 3 |
| P4 | 7 4 5 |
| P0 | 7 5 5 |
| P2 | 10 5 7 |

(a) fails at P2 (needs 6 of A, Work has 5). (b) fails at P0 (needs 7 of A, Work has 5).

Answer: **(c)**

</details>

**Question 10** · PDF p. 143 · Rack Your Brain

What would be the time complexity of banker's algorithm?

<details>
<summary><b>Show solution</b></summary>

With $n$ processes and $m$ resource types, one run of the safety algorithm takes **$O(m n^2)$**.

In the worst case each pass finds only one process that can finish, so $n + (n-1) + \dots + 1 = O(n^2)$ processes are looked at, and each comparison of Need with Work costs $O(m)$.

</details>

**Question 11** · PDF p. 143 · Rack Your Brain

What would be the time complexity to detect a cycle in a graph of 'n' vertices?

<details>
<summary><b>Show solution</b></summary>

With depth-first search: $O(V + E)$. A directed graph with $n$ vertices can have up to $n(n-1)$ edges, so it is **$O(n^2)$** in the worst case.

</details>

**Question 12** · PDF p. 145 · Solved Q7

Consider the following statements.

S1: Deadlock avoidance is seldom used as a practical solution to the deadlock problem.

S2: Banker's algorithm is sufficient for a practical system.

- (a) S1 is true, S2 is false
- (b) S1 is false, S2 is true
- (c) Both S1 and S2 are false
- (d) Both S1 and S2 are true

<details>
<summary><b>Show solution</b></summary>

- **S1 is true.** Avoidance has a large overhead and needs information on the future needs of every process.
- **S2 is false.** Banker's algorithm must know in advance the maximum number of instances that a process will ask for. Most real systems cannot know this.

Answer: **(a)**

</details>

**Question 13** · PDF p. 145 · Solved Q8 (more than one option can be right)

Which of the following statements is/are incorrect?

- (a) Processes may lead to deadlock as a result of contending for the processor.
- (b) Only hardware resources can be non-preemptible.
- (c) An unsafe state is a deadlocked state.
- (d) A system cannot transition from an unsafe state to a safe state.

<details>
<summary><b>Show solution</b></summary>

- **(a) is incorrect.** The processor is a **preemptible** resource: the OS can take it away at any time. So the condition "no preemption" fails, and competing for the CPU cannot cause a deadlock.
- **(b) is incorrect.** Software resources can be non-preemptible too, for example a lock or a monitor.
- **(c) is incorrect.** In an unsafe state a deadlock is only possible.
- **(d) is incorrect.** If processes release resources, the available ones may be enough again for a safe state.

Answer: **(a), (b), (c), (d)**

**The PDF prints (b), (c), (d)** and calls (a) true, with the reason "the processor is a preemptible resource". This reason shows the opposite: (a) is false.

</details>

**Question 14** · PDF p. 146–147 · Solved Q9 (more than one option can be right)

Consider the following resource allocation graph with resources R1, R2, R3, R4 with 4, 3, 2, 1 instances of the same resource, respectively.

<svg viewBox="0 0 340 228" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="82" width="80" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="27.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="41.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="55.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="69.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="118" y="82" width="64" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="136.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="150.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="164.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="214" y="82" width="48" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="231.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="245.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<rect x="294" y="82" width="32" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="310.0" cy="95" r="2.2" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="70" cy="24" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="70" y="28" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="180" cy="24" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="180" y="28" text-anchor="middle" font-size="11" fill="#111">P2</text>
<circle cx="290" cy="24" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="290" y="28" text-anchor="middle" font-size="11" fill="#111">P3</text>
<circle cx="150" cy="145" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="150" y="149" text-anchor="middle" font-size="11" fill="#111">P4</text>
<circle cx="190" cy="205" r="17" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="190" y="209" text-anchor="middle" font-size="11" fill="#111">P5</text>
<polyline points="47.2,80.5 60.2,38.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="60.2,38.7 54.7,44.5 61.4,46.6" fill="#1a5fb4"/>
<polyline points="56.8,83.5 69.8,41.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="69.8,41.7 64.3,47.5 71.0,49.6" fill="#1a5fb4"/>
<polyline points="82.7,35.3 135.4,82.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="135.4,82.0 132.3,74.6 127.7,79.8" fill="#b3261e"/>
<polyline points="149.1,79.3 167.0,37.0" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="167.0,37.0 161.0,42.3 167.4,45.0" fill="#1a5fb4"/>
<polyline points="155.5,82.0 173.4,39.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="173.4,39.7 167.4,45.0 173.8,47.7" fill="#1a5fb4"/>
<polyline points="161.9,84.7 179.8,42.4" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="179.8,42.4 173.8,47.7 180.2,50.4" fill="#1a5fb4"/>
<polyline points="247.5,82.0 280.0,37.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="280.0,37.7 272.9,41.4 278.5,45.6" fill="#1a5fb4"/>
<polyline points="294.6,40.4 306.3,82.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="306.3,82.0 307.7,74.1 301.0,76.0" fill="#b3261e"/>
<polyline points="74.5,108.0 134.7,137.5" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="134.7,137.5 129.8,131.2 126.7,137.5" fill="#1a5fb4"/>
<polyline points="145.0,128.0 145.0,108.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="145.0,108.0 141.5,115.2 148.5,115.2" fill="#b3261e"/>
<polyline points="155.0,128.0 155.0,108.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="155.0,108.0 151.5,115.2 158.5,115.2" fill="#b3261e"/>
<polyline points="67.9,104.0 179.7,190.6" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="179.7,190.6 176.1,183.4 171.9,188.9" fill="#1a5fb4"/>
<polyline points="173.5,198.6 61.7,112.0" fill="none" stroke="#b3261e" stroke-width="1.5"/>
<polygon points="61.7,112.0 65.3,119.2 69.5,113.7" fill="#b3261e"/>
<polyline points="232.3,108.0 196.8,189.4" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="196.8,189.4 202.9,184.2 196.5,181.4" fill="#1a5fb4"/>
<polyline points="295.8,108.0 202.5,193.5" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="202.5,193.5 210.2,191.2 205.5,186.1" fill="#1a5fb4"/>
<text x="20" y="76" text-anchor="middle" font-size="10" fill="#111">R1</text>
<text x="194" y="99" text-anchor="middle" font-size="10" fill="#111">R2</text>
<text x="216" y="76" text-anchor="middle" font-size="10" fill="#111">R3</text>
<text x="330" y="76" text-anchor="middle" font-size="10" fill="#111">R4</text>
</g>
</svg>

In the graph P1 holds two instances of R1, P2 holds all three of R2, P3 holds one of R3, P4 holds one of R1, and P5 holds one each of R1, R3 and R4. P1 requests one R2, P4 requests two of R2, P3 requests R4, and P5 requests one R1.

Which of the following execution sequences of processes is/are safe?

- (a) <P2, P1, P4, P5, P3>
- (b) <P2, P4, P1, P5, P3>
- (c) <P2, P1, P5, P3, P4>
- (d) <P2, P4, P5, P1, P3>

<details>
<summary><b>Show solution</b></summary>

|  | Holds R1–R4 | Needs R1–R4 |
|:-:|:-:|:-:|
| P1 | 2 0 0 0 | 0 1 0 0 |
| P2 | 0 3 0 0 | 0 0 0 0 |
| P3 | 0 0 1 0 | 0 0 0 1 |
| P4 | 1 0 0 0 | 0 2 0 0 |
| P5 | 1 0 1 1 | 1 0 0 0 |

Available: (0, 0, 0, 0). Only **P2** can finish first. Work = (0, 3, 0, 0).

Rules for the rest:

- P1 and P4 can go at any time now.
- P5 needs one R1, so P1 **or** P4 must come before it.
- P3 needs R4, which P5 holds, so P5 must come before P3.

All four sequences follow these rules.

Answer: **(a), (b), (c), (d)**

</details>

**Question 15** · PDF p. 147–149 · Solved Q10

Consider an operating system which implements Banker's Algorithm to avoid deadlock. The current allocation table with three resources A, B and C and five processes P0, P1, P2, P3, P4 is below. Available = (3, 3, 2).

|  | Allocated A B C | Max A B C |
|:-:|:-:|:-:|
| P0 | 0 1 0 | 7 5 3 |
| P1 | 2 0 0 | 3 2 2 |
| P2 | 3 0 2 | 9 0 2 |
| P3 | 2 1 1 | 2 2 2 |
| P4 | 0 0 2 | 4 3 3 |

REQ 1: Process P1 asks for one additional instance of resource A and two instances of resource C.

REQ 2: Process P2 asks for two additional instances of resource A.

- (a) Only REQ 1 can be permitted
- (b) Only REQ 2 can be permitted
- (c) REQ 1 and REQ 2 both can be permitted
- (d) Neither REQ 1 nor REQ 2 can be permitted

<details>
<summary><b>Show solution</b></summary>

**REQ 1:** (1, 0, 2) ≤ Need of P1 (1, 2, 2) and ≤ Available (3, 3, 2). Pretend to grant: Available = (2, 3, 0), P1 holds (3, 0, 2) and needs (0, 2, 0).

| Process | Need | Work after it |
|:-:|:-:|:-:|
| P1 | 0 2 0 | 5 3 2 |
| P3 | 0 1 1 | 7 4 3 |
| P4 | 4 3 1 | 7 4 5 |
| P2 | 6 0 0 | 10 4 7 |
| P0 | 7 4 3 | 10 5 7 |

Safe: REQ 1 is granted.

**REQ 2** (after REQ 1): (2, 0, 0) ≤ Need of P2 (6, 0, 0) and ≤ Available (2, 3, 0). Pretend to grant: Available = (0, 3, 0), P2 holds (5, 0, 2) and needs (4, 0, 0).

| Process | Need | Work after it |
|:-:|:-:|:-:|
| P1 | 0 2 0 | 3 3 2 |
| P3 | 0 1 1 | 5 4 3 |
| P4 | 4 3 1 | 5 4 5 |
| P2 | 4 0 0 | 10 4 7 |
| P0 | 7 4 3 | 10 5 7 |

Safe: REQ 2 is granted too.

Answer: **(c)**. (REQ 2 alone, without REQ 1, would also be safe.)

</details>

**Question 16** · PDF p. 149–150 · Solved Q11

Suppose a system that uses banker's algorithm to deal with deadlocks. The current allocation table with three resources A, B and C is below. Available = (4, 3, 1). (The PDF says five processes P0 to P4, but the table has four, P1 to P4.)

|  | Maximum A B C | Allocated A B C |
|:-:|:-:|:-:|
| P1 | 6 5 4 | 0 3 4 |
| P2 | 3 4 2 | 2 1 2 |
| P3 | 1 0 4 | 0 0 2 |
| P4 | 3 2 5 | 1 2 1 |

Which of the following is an invalid safe sequence?

- (a) P2, P1, P3, P4
- (b) P2, P4, P1, P3
- (c) P2, P3, P4, P1
- (d) P2, P1, P4, P3

<details>
<summary><b>Show solution</b></summary>

Need: P1 = 6 2 0, P2 = 1 3 0, P3 = 1 0 2, P4 = 2 0 4.

After P2: Work = (4, 3, 1) + (2, 1, 2) = (6, 4, 3).

- **(a), (d):** P1 (6 2 0) can go: Work = (6, 7, 7). Then P3 and P4 in any order. Valid.
- **(b):** P4 needs 4 of C, but Work has only 3. **Invalid.**
- **(c):** P3 (1 0 2): Work = (6, 4, 5). P4 (2 0 4): Work = (7, 6, 6). P1. Valid.

Answer: **(b)**

</details>

## Common traps

- A cycle **guarantees** a deadlock only if every type in it has one instance. Otherwise check further.
- Unsafe is not the same as deadlocked.
- Available is often **not** given: subtract the sum of the allocations from the total.
- After a process finishes, add its **Allocation** to Work, not its Max or Need.
- Some tables give Max, some give Need or Request. Read the heading.
- Prevention breaks a condition by design. Avoidance looks at each request.
- $n(k-1)$ instances can still deadlock; you need one more.

## How GATE asks it

- **NAT:** minimum number of resources, largest $K$ or largest $n$ for no deadlock.
- **MCQ or MSQ:** safe sequences; which request can be granted; which process finishes last.
- **MCQ:** order of semaphore or lock operations that avoids a deadlock.
- **MSQ:** true statements on prevention, avoidance, safe and unsafe states.
- **MCQ:** a RAG with several instances: deadlock or not.

## Summary

- Four conditions: mutual exclusion, hold and wait, no preemption, circular wait. Break one.
- RAG: cycle necessary; sufficient only with single instances.
- No deadlock if $m \ge \sum (k_i - 1) + 1$.
- Avoidance: stay in safe states. Banker's: Need = Max − Allocation.
- Detection: wait-for graph, or Banker's with Request. Recovery: abort or preempt.
