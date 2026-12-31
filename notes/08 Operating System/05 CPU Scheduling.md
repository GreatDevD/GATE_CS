---
title: CPU Scheduling
---

Many processes are ready but one CPU runs one at a time. This topic is about who gets the CPU next, for how long, and how to calculate the result. **Almost every GATE question here is a Gantt chart: draw it carefully and the marks are safe.**

## Scheduling queues

<svg viewBox="0 0 340 176" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="66" y="4" width="80" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="106.0" y="19.0" text-anchor="middle" font-size="10" fill="#111">In memory</text>
<rect x="226" y="4" width="80" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="266.0" y="19.0" text-anchor="middle" font-size="10" fill="#111">On disk</text>
<rect x="4" y="52" width="72" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="40.0" y="66.0" text-anchor="middle" font-size="10" fill="#111">Ready</text>
<text x="40.0" y="78.0" text-anchor="middle" font-size="10" fill="#111">queue</text>
<polyline points="106,26 40,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="40,51 48.0,51.7 45.5,45.2" fill="#1a5fb4"/>
<rect x="92" y="52" width="72" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="128.0" y="66.0" text-anchor="middle" font-size="10" fill="#111">Block</text>
<text x="128.0" y="78.0" text-anchor="middle" font-size="10" fill="#111">queue</text>
<polyline points="106,26 128,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="128,51 125.9,43.3 120.6,47.9" fill="#1a5fb4"/>
<rect x="180" y="52" width="72" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="216.0" y="66.0" text-anchor="middle" font-size="10" fill="#111">Job</text>
<text x="216.0" y="78.0" text-anchor="middle" font-size="10" fill="#111">queue</text>
<polyline points="266,26 216,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="216,51 224.0,50.9 220.9,44.7" fill="#1a5fb4"/>
<rect x="262" y="52" width="72" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="298.0" y="66.0" text-anchor="middle" font-size="10" fill="#111">Suspend</text>
<text x="298.0" y="78.0" text-anchor="middle" font-size="10" fill="#111">queue</text>
<polyline points="266,26 298,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="298,51 294.5,43.8 290.2,49.3" fill="#1a5fb4"/>
<rect x="40" y="112" width="86" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="83.0" y="128.0" text-anchor="middle" font-size="10" fill="#111">Device queue</text>
<polyline points="128,84 83,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="83,111 91.0,110.3 87.4,104.3" fill="#1a5fb4"/>
<rect x="140" y="112" width="86" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="183.0" y="128.0" text-anchor="middle" font-size="10" fill="#111">Event queue</text>
<polyline points="128,84 183,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="183,111 178.1,104.7 175.0,110.9" fill="#1a5fb4"/>
<text x="83" y="152" text-anchor="middle" font-size="9" fill="#111">one per device D1, D2 …</text>
<text x="200" y="152" text-anchor="middle" font-size="9" fill="#111">waiting for an event</text>
<text x="40" y="98" text-anchor="middle" font-size="9" fill="#111">ready to run</text>
<text x="216" y="98" text-anchor="middle" font-size="9" fill="#111">waiting to</text>
<text x="216" y="108" text-anchor="middle" font-size="9" fill="#111">enter memory</text>
<text x="298" y="98" text-anchor="middle" font-size="9" fill="#111">swapped out</text>
</g>
</svg>

| Queue | Where | Holds |
|---|---|---|
| Job queue | Disk | Newly created processes, waiting to be brought into main memory |
| Ready queue | Main memory | Processes that are ready to run |
| Block queue | Main memory | Processes waiting for I/O (device queue, one per device) or for an event (event queue) |
| Suspend queue | Disk | Processes that were swapped out |

- The ready queue is a **linked list of PCBs**. Its header has pointers to the first and the last PCB.
- When a running process asks for I/O, its state changes from running to blocked, and its PCB goes to an I/O queue until the I/O is complete. Many processes can be blocked at the same time.

### Queuing diagram

This is the usual picture of process scheduling.

<svg viewBox="0 0 340 290" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="92" y="6" width="90" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="137.0" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">Suspended queue</text>
<rect x="92" y="56" width="90" height="28" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="137.0" y="74.0" text-anchor="middle" font-size="10.5" fill="#111">Ready queue</text>
<circle cx="262" cy="70" r="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="262" y="74" text-anchor="middle" font-size="10" fill="#111">CPU</text>
<polyline points="8,62 91,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="91,62 83.8,58.5 83.8,65.5" fill="#1a5fb4"/>
<text x="20" y="55" text-anchor="middle" font-size="9.5" fill="#111">New</text>
<text x="62" y="55" text-anchor="middle" font-size="9.5" fill="#111" font-weight="bold">LTS</text>
<polyline points="115,56 115,31" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="115,31 111.5,38.2 118.5,38.2" fill="#1a5fb4"/>
<polyline points="160,30 160,55" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="160,55 163.5,47.8 156.5,47.8" fill="#1a5fb4"/>
<text x="166" y="47" text-anchor="start" font-size="9.5" fill="#111" font-weight="bold">MTS</text>
<polyline points="182,70 243,70" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="243,70 235.8,66.5 235.8,73.5" fill="#1a5fb4"/>
<text x="212" y="64" text-anchor="middle" font-size="9.5" fill="#111" font-weight="bold">STS</text>
<polyline points="280,64 334,64" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="334,64 326.8,60.5 326.8,67.5" fill="#1a5fb4"/>
<text x="306" y="57" text-anchor="middle" font-size="9.5" fill="#111">exit</text>
<polyline points="262,88 262,96 322,96 322,270" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="24,76 24,270" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="24,78 91,78" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="91,78 83.8,74.5 83.8,81.5" fill="#1a5fb4"/>
<rect x="204" y="116" width="100" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="254.0" y="133.0" text-anchor="middle" font-size="10" fill="#111">I/O request</text>
<polyline points="322,129 305,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="305,129 312.2,132.5 312.2,125.5" fill="#1a5fb4"/>
<rect x="66" y="116" width="104" height="26" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="118.0" y="133.0" text-anchor="middle" font-size="10" fill="#111">I/O queue, I/O</text>
<polyline points="204,129 171,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="171,129 178.2,132.5 178.2,125.5" fill="#1a5fb4"/>
<polyline points="66,129 25,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="25,129 32.2,132.5 32.2,125.5" fill="#1a5fb4"/>
<rect x="204" y="162" width="100" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="254.0" y="179.0" text-anchor="middle" font-size="10" fill="#111">time slice expired</text>
<polyline points="322,175 305,175" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="305,175 312.2,178.5 312.2,171.5" fill="#1a5fb4"/>
<polyline points="204,175 25,175" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="25,175 32.2,178.5 32.2,171.5" fill="#1a5fb4"/>
<rect x="204" y="208" width="100" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="254.0" y="225.0" text-anchor="middle" font-size="10" fill="#111">fork a child</text>
<polyline points="322,221 305,221" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="305,221 312.2,224.5 312.2,217.5" fill="#1a5fb4"/>
<rect x="66" y="208" width="104" height="26" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="118.0" y="225.0" text-anchor="middle" font-size="10" fill="#111">child executes</text>
<polyline points="204,221 171,221" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="171,221 178.2,224.5 178.2,217.5" fill="#1a5fb4"/>
<polyline points="66,221 25,221" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="25,221 32.2,224.5 32.2,217.5" fill="#1a5fb4"/>
<rect x="204" y="254" width="100" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="254.0" y="271.0" text-anchor="middle" font-size="10" fill="#111">wait for interrupt</text>
<polyline points="322,267 305,267" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="305,267 312.2,270.5 312.2,263.5" fill="#1a5fb4"/>
<rect x="66" y="254" width="104" height="26" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="118.0" y="271.0" text-anchor="middle" font-size="10" fill="#111">interrupt occurs</text>
<polyline points="204,267 171,267" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="171,267 178.2,270.5 178.2,263.5" fill="#1a5fb4"/>
<polyline points="66,267 25,267" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="25,267 32.2,270.5 32.2,263.5" fill="#1a5fb4"/>
</g>
</svg>

1. The long-term scheduler (LTS) brings a new process into the ready queue.
2. The short-term scheduler (STS) picks one ready process for the CPU.
3. The process leaves the CPU when
   - it asks for I/O (goes to an I/O queue),
   - it creates a child with `fork()` and waits for it,
   - it waits for an interrupt, or an interrupt takes the CPU away,
   - its time slice expires (preemptive scheduling),
   - it terminates.
4. After I/O, a child or an event it goes **waiting → ready**. After a time slice or a preemption it goes **running → ready** directly. The cycle repeats until it terminates.

## Schedulers

<svg viewBox="0 0 320 130" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="20" width="60" height="28" rx="8" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="36.0" y="38.0" text-anchor="middle" font-size="10.5" fill="#111">New</text>
<rect x="124" y="20" width="66" height="28" rx="8" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="157.0" y="38.0" text-anchor="middle" font-size="10.5" fill="#111">Ready</text>
<rect x="250" y="20" width="66" height="28" rx="8" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="283.0" y="38.0" text-anchor="middle" font-size="10.5" fill="#111">Running</text>
<rect x="118" y="92" width="78" height="28" rx="8" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="157.0" y="110.0" text-anchor="middle" font-size="10.5" fill="#111">Suspended</text>
<polyline points="66,34 123,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="123,34 115.8,30.5 115.8,37.5" fill="#1a5fb4"/>
<text x="94" y="28" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">LTS</text>
<polyline points="190,28 249,28" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="249,28 241.8,24.5 241.8,31.5" fill="#1a5fb4"/>
<text x="220" y="22" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">STS</text>
<polyline points="250,42 191,42" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="191,42 198.2,45.5 198.2,38.5" fill="#1a5fb4"/>
<text x="220" y="56" text-anchor="middle" font-size="9.5" fill="#111">interrupt</text>
<polyline points="146,48 146,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="146,91 149.5,83.8 142.5,83.8" fill="#1a5fb4"/>
<polyline points="168,92 168,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="168,49 164.5,56.2 171.5,56.2" fill="#1a5fb4"/>
<text x="174" y="74" text-anchor="start" font-size="10" fill="#111" font-weight="bold">MTS</text>
</g>
</svg>

**Long-term scheduler (LTS), or job scheduler**

- Moves processes: job queue → ready queue.
- Controls the **degree of multiprogramming** (number of processes in memory).
- Runs least often.
- The LTS should pick a **good mix of CPU-bound and I/O-bound** processes, so that throughput stays high.

**Short-term scheduler (STS), or CPU scheduler**

- Picks one process of the ready queue for the CPU: ready → running.
- Runs the **most** often: each time the CPU needs a new process.

**Medium-term scheduler (MTS), or swapper**

- Swaps processes out from main memory to disk, and back later.
- Fewer processes in memory means a lower load and less competition for the CPU, so the remaining ones finish faster.

### Dispatcher

The STS only **selects**. The **dispatcher** gives the CPU to the selected process: it saves the context of the running process and loads that of the selected one.

**Dispatch latency** is the time the dispatcher takes to stop one process and start the other.

## Why CPU scheduling is needed

- One processor runs one process at a time. The others wait in the ready queue.
- With uniprogramming the CPU is idle while the process does I/O. With multiprogramming another ready process can use that time.
- The CPU is one of the main resources of a computer, so its use must be planned.

### CPU–I/O burst cycle

A process alternates between CPU bursts and I/O bursts until it ends.

<svg viewBox="0 0 320 150" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="50" y="6" width="130" height="28" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="115.0" y="18.25" text-anchor="middle" font-size="9.5" fill="#111">load, add, store</text>
<text x="115.0" y="29.75" text-anchor="middle" font-size="9.5" fill="#111">read from file</text>
<text x="194" y="24" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">CPU burst</text>
<polyline points="115,34 115,41" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="115,41 118.5,33.8 111.5,33.8" fill="#1a5fb4"/>
<rect x="50" y="42" width="130" height="28" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="115.0" y="60.0" text-anchor="middle" font-size="9.5" fill="#111">wait for I/O</text>
<text x="194" y="60" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">I/O burst</text>
<polyline points="115,70 115,77" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="115,77 118.5,69.8 111.5,69.8" fill="#1a5fb4"/>
<rect x="50" y="78" width="130" height="28" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="115.0" y="90.25" text-anchor="middle" font-size="9.5" fill="#111">increment, store</text>
<text x="115.0" y="101.75" text-anchor="middle" font-size="9.5" fill="#111">write to file</text>
<text x="194" y="96" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">CPU burst</text>
<polyline points="115,106 115,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="115,113 118.5,105.8 111.5,105.8" fill="#1a5fb4"/>
<rect x="50" y="114" width="130" height="28" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="115.0" y="132.0" text-anchor="middle" font-size="9.5" fill="#111">wait for I/O</text>
<text x="194" y="132" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">I/O burst</text>
</g>
</svg>

| | CPU-bound process | I/O-bound process |
|---|---|---|
| CPU bursts | Long | Short |
| I/O bursts | Short | Long |

## Preemptive and non-preemptive scheduling

| | Preemptive | Non-preemptive |
|---|---|---|
| CPU can be taken away | Yes: by priority, time etc. | No: the process keeps it until it ends or waits for an event |
| CPU utilisation | Better | Lower |
| Waiting and response time | Usually less | Usually more |
| Nature | Flexible | Rigid |
| Examples | SRTF, LRTF, round robin | FCFS, SJF, HRRN |

**When a scheduling decision is made**

| Event | Non-preemptive | Preemptive |
|---|:-:|:-:|
| Running → terminated | yes | yes |
| Running → waiting | yes | yes |
| Running → ready | no | yes |
| Waiting → ready (and new → ready) | no | yes |

Where: ready state. Who: short-term scheduler.

### Starvation and aging

**Starvation:** a low-priority process waits for an indefinite time because others are always chosen before it.

**Aging** is the cure: the priority of a process rises slowly while it waits, so it is chosen after some time.

## Scheduling criteria

| Maximise | Minimise |
|---|---|
| CPU utilisation | Turnaround time |
| Throughput | Waiting time |
| | Response time |

A scheduler should also be **fair** to every process. No algorithm is best for everything: each one favours some group of processes, so the criterion we choose decides which looks best.

- **CPU utilisation:** the part of time the CPU is busy. Ideal 100%; in real systems about 40% to 90%.
- **Throughput:** processes completed per unit time. Long processes give a low value, short ones a high value.
- **Turnaround time (TAT):** from submission to completion.
- **Waiting time (WT):** total time in the **ready queue**. Scheduling changes the waiting time, never the burst time.
- **Response time (RT):** from submission to the **first** time on the CPU.

### Formulas

Symbols for process $P_i$: arrival time $A_i$, burst time $X_i$ (total CPU time), completion time $C_i$, I/O time $IO_i$, deadline $D_i$ (used in real-time systems).

<svg viewBox="0 0 340 96" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="30" y="8" width="40" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="50.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">wait</text>
<rect x="30" y="30" width="40" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="50.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">RQ</text>
<rect x="70" y="8" width="40" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="90.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">burst</text>
<rect x="70" y="30" width="40" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="90.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">CPU</text>
<rect x="110" y="8" width="40" height="22" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="130.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">I/O</text>
<rect x="110" y="30" width="40" height="22" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="130.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">I/O</text>
<rect x="150" y="8" width="40" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">wait</text>
<rect x="150" y="30" width="40" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">RQ</text>
<rect x="190" y="8" width="40" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="210.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">burst</text>
<rect x="190" y="30" width="40" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="210.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">CPU</text>
<rect x="230" y="8" width="40" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="250.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">wait</text>
<rect x="230" y="30" width="40" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="250.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">RQ</text>
<rect x="270" y="8" width="40" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="290.0" y="23.0" text-anchor="middle" font-size="9.5" fill="#111">burst</text>
<rect x="270" y="30" width="40" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="290.0" y="45.0" text-anchor="middle" font-size="9.5" fill="#111">CPU</text>
<polyline points="30,68 310,68" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="310,68 302.8,64.5 302.8,71.5" fill="#1a5fb4"/>
<polygon points="30,68 37.2,71.5 37.2,64.5" fill="#1a5fb4"/>
<text x="170" y="86" text-anchor="middle" font-size="10" fill="#111">turnaround time</text>
<text x="14" y="72" text-anchor="middle" font-size="10" fill="#111">AT</text>
<text x="326" y="72" text-anchor="middle" font-size="10" fill="#111">CT</text>
</g>
</svg>

$$
\begin{aligned}
TAT_i &= C_i - A_i\\
WT_i &= TAT_i - (X_i + IO_i)\\
RT_i &= \text{first CPU time} - A_i
\end{aligned}
$$

Without I/O, $WT_i = TAT_i - X_i$. The time spent **doing** I/O is not waiting time.

$$
\text{Avg } TAT = \frac{1}{n}\sum_{i=1}^{n}(C_i - A_i)
$$

$$
\text{Avg } WT = \frac{1}{n}\sum_{i=1}^{n}(C_i - A_i - X_i)
$$

$$
L = \max(C_i) - \min(A_i)
$$

$$
\text{Throughput} = \frac{n}{L}
$$

Here $L$ is the **schedule length**: the total time for all $n$ processes.

> [!NOTE]
> If a question gives no rule for ties, take the process that arrived first; if the arrival times are equal too, take the **lowest process ID**.

## 1. First come, first served (FCFS)

**Criterion:** arrival time. **Mode:** non-preemptive.

The process that asks first gets the CPU first.

- Simple, a plain FIFO queue. No starvation.
- The average waiting time is generally **not** minimal.

**Convoy effect:** a long CPU-bound process holds the CPU and many short I/O-bound processes wait behind it. Then the I/O devices are idle, and later the CPU is idle too, so the whole system slows down.

<svg viewBox="0 0 330 76" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="26" y="20" width="96" height="30" rx="0" fill="#cccccc" stroke="#111" stroke-width="1.5"/>
<text x="74.0" y="39.0" text-anchor="middle" font-size="10.5" fill="#111">long job</text>
<rect x="6" y="30" width="20" height="20" rx="0" fill="#cccccc" stroke="#111" stroke-width="1.5"/>
<rect x="150" y="28" width="40" height="22" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">short</text>
<rect x="206" y="28" width="40" height="22" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="226.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">short</text>
<rect x="262" y="28" width="40" height="22" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="282.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">short</text>
<circle cx="16" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="40" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="60" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="90" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="110" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="160" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="180" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="216" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="236" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="272" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="292" cy="54" r="5" fill="#111" stroke="#111" stroke-width="1.5"/>
<text x="170" y="72" text-anchor="middle" font-size="9.5" fill="#111">short jobs wait behind the long one</text>
</g>
</svg>

A preemptive algorithm such as SRTF avoids it, because short processes do not wait for the long one.

## 2. Shortest job first (SJF)

**Criterion:** burst time. **Mode:** non-preemptive.

The CPU goes to the process with the **smallest next CPU burst**. Ties: FCFS.

- Gives the **minimum average waiting time** among non-preemptive orders if all processes are ready at the same time.
- Long processes can starve.

## 3. Shortest remaining time first (SRTF)

**Criterion:** remaining burst time. **Mode:** preemptive. It is the preemptive SJF.

When a process enters the ready queue, compare its burst with the **remaining** time of the running process. If it is smaller, it takes the CPU.

- Gives the **minimum average waiting time** of all algorithms (without I/O and switching cost).
- Long processes can starve.
- A new decision is needed only at an arrival or a completion.

### Predicting the burst time

SJF and SRTF need the burst time before the process runs. It is not known, so it is predicted from the past. Let $t_n$ be the actual and $\tau_n$ the predicted length of burst $n$.

1. **By process size.** A new process of 200 KB is close to an old one of 198 KB that took 20 ms, so predict 20 ms.
2. **By process type.** Typical values:

| Type | Burst |
|---|---|
| OS process | 4–6 ms |
| Interactive user process | 10–12 ms |
| Foreground process | 20–25 ms |
| Background process | 50–60 ms |

3. **Average of the previous bursts.** It changes as the process runs:

$$
\tau_{n+1} = \frac{1}{n}\sum_{i=1}^{n} t_i
$$

4. **Exponential averaging**, with $0 \le \alpha \le 1$:

$$
\tau_{n+1} = \alpha\, t_n + (1-\alpha)\,\tau_n
$$

- $\alpha = 1$: only the last burst counts. $\alpha = 0$: the prediction never changes.
- Older bursts count less and less: the weight of $t_{n-1}$ is $\alpha(1-\alpha)$, of $t_{n-2}$ it is $\alpha(1-\alpha)^2$.

## 4. Longest remaining time first (LRTF)

**Criterion:** remaining burst time, largest first. **Mode:** preemptive. It is the preemptive version of **LJF** (longest job first, non-preemptive).

- Near the end all remaining times become equal and the processes take turns, so they all finish close together.
- The average waiting and turnaround times are poor.

## 5. Round robin (RR)

**Criterion:** order of arrival. **Mode:** preemptive.

Each process gets the CPU for at most one **time quantum** (time slice, equal for all), in circular order and without priority. It is FCFS with a timer. It is also called a cyclic executive, and network schedulers use it too.

<svg viewBox="0 0 340 176" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="4" width="110" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="165.0" y="20.0" text-anchor="middle" font-size="10.5" fill="#111">Ready queue</text>
<rect x="110" y="46" width="110" height="30" rx="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="165.0" y="59.0" text-anchor="middle" font-size="10" fill="#111">remaining burst</text>
<text x="165.0" y="71.0" text-anchor="middle" font-size="10" fill="#111">≤ quantum?</text>
<polyline points="165,28 165,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="165,45 168.5,37.8 161.5,37.8" fill="#1a5fb4"/>
<polyline points="220,61 243,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="243,61 235.8,57.5 235.8,64.5" fill="#1a5fb4"/>
<text x="231" y="54" text-anchor="middle" font-size="9.5" fill="#111">yes</text>
<rect x="244" y="44" width="92" height="34" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="290.0" y="59.25" text-anchor="middle" font-size="9.5" fill="#111">run for the</text>
<text x="290.0" y="70.75" text-anchor="middle" font-size="9.5" fill="#111">remaining burst</text>
<polyline points="290,78 290,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="290,111 293.5,103.8 286.5,103.8" fill="#1a5fb4"/>
<rect x="250" y="112" width="80" height="24" rx="12" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="290.0" y="128.0" text-anchor="middle" font-size="10" fill="#111">Terminated</text>
<polyline points="165,76 165,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="165,111 168.5,103.8 161.5,103.8" fill="#1a5fb4"/>
<text x="172" y="98" text-anchor="start" font-size="9.5" fill="#111">no</text>
<rect x="110" y="112" width="110" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="165.0" y="128.0" text-anchor="middle" font-size="10" fill="#111">run for one quantum</text>
<polyline points="110,124 60,124 60,16 109,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="109,16 101.8,12.5 101.8,19.5" fill="#1a5fb4"/>
<text x="54" y="72" text-anchor="end" font-size="9.5" fill="#111">quantum</text>
<text x="54" y="84" text-anchor="end" font-size="9.5" fill="#111">expires</text>
</g>
</svg>

- Simple and **free of starvation**. Good response time.
- **Small quantum:** many context switches, high overhead.
- **Very large quantum:** RR becomes FCFS.

| Advantages | Disadvantages |
|---|---|
| Works well for short jobs | Poor average turnaround if all jobs have the same length |
| No starvation | A very large quantum makes it FCFS |

> [!WARNING]
> **Order in the queue.** If a process arrives at the same moment at which the quantum of the running process ends, the usual rule is: the **new arrival enters the queue first**, then the preempted process.

**Overhead.** With quantum $q$ and switching time $s$:

$$
\text{overhead} = \frac{s}{q+s}
$$

$$
\text{efficiency} = \frac{q}{q+s}
$$

**Guaranteed turn.** With $n$ processes, from the end of one turn to the start of the next turn there are $n$ switches and $n-1$ quanta of the others. To get a turn within $t$:

$$
n s + (n-1) q \le t \;\Rightarrow\; q \le \frac{t - ns}{n-1}
$$

## 6. Highest response ratio next (HRRN)

**Criterion:** response ratio. **Mode:** non-preemptive.

$$
\text{Response ratio} = \frac{W + S}{S} = 1 + \frac{W}{S}
$$

Here $W$ is the time waited so far and $S$ is the burst (service) time. The process with the **highest** ratio runs next.

- A short job has a small $S$, so its ratio rises fast. A long job gets its chance as $W$ grows. So it favours short jobs but also looks after long ones.
- **No starvation.** The aging is built in.
- The average turnaround is good, but not always the minimum.

## 7. Priority scheduling

**Criterion:** priority. **Mode:** non-preemptive or preemptive.

The CPU goes to the process with the highest priority. Ties: arrival time.

**Example (the PDF's "Grey Matter Alert").** A larger number means a higher priority here.

| Process | Priority | AT | BT |
|:-:|:-:|:-:|:-:|
| P1 | 4 (lowest) | 0 | 4 |
| P2 | 6 | 1 | 5 |
| P3 | 8 | 2 | 3 |
| P4 | 7 | 3 | 2 |
| P5 | 9 (highest) | 4 | 6 |

<svg viewBox="0 0 330 62" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="13" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">Non-preemptive</text>
<rect x="8" y="20" width="62.0" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="39.0" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="57" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="70.0" y="20" width="76.0" height="24" rx="0" fill="#ece6f7" stroke="#111" stroke-width="1.5"/>
<text x="108.0" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P5</text>
<text x="70.0" y="57" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="146.0" y="20" width="55.0" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="173.5" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="146.0" y="57" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="201.0" y="20" width="48.1" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="225.05" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="201.0" y="57" text-anchor="middle" font-size="9" fill="#111">13</text>
<rect x="249.1" y="20" width="69.0" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="283.6" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="249.1" y="57" text-anchor="middle" font-size="9" fill="#111">15</text>
<text x="318.1" y="57" text-anchor="middle" font-size="9" fill="#111">20</text>
</g>
</svg>

<svg viewBox="0 0 330 62" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="13" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">Preemptive</text>
<rect x="8" y="20" width="28.3" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="22.15" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="57" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="36.3" y="20" width="28.3" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="50.449999999999996" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="36.3" y="57" text-anchor="middle" font-size="9" fill="#111">1</text>
<rect x="64.6" y="20" width="35.3" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="82.25" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="64.6" y="57" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="99.9" y="20" width="63.2" height="24" rx="0" fill="#ece6f7" stroke="#111" stroke-width="1.5"/>
<text x="131.5" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P5</text>
<text x="99.9" y="57" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="163.1" y="20" width="28.3" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="177.25" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="163.1" y="57" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="191.4" y="20" width="35.3" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="209.05" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="191.4" y="57" text-anchor="middle" font-size="9" fill="#111">11</text>
<rect x="226.7" y="20" width="49.2" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="251.29999999999998" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="226.7" y="57" text-anchor="middle" font-size="9" fill="#111">13</text>
<rect x="275.9" y="20" width="42.2" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="297.0" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="275.9" y="57" text-anchor="middle" font-size="9" fill="#111">17</text>
<text x="318.1" y="57" text-anchor="middle" font-size="9" fill="#111">20</text>
</g>
</svg>

In the non-preemptive case P1 ends at 4. P5 arrives at that moment and has the highest priority, so it runs next.

**Disadvantages**

- With **static** priority the value given at the start does not change.
- Low-priority processes can wait for ever (**indefinite blocking**, starvation).
- **Aging** prevents this: the priority grows with the waiting time.

> [!WARNING]
> Read whether a **small** or a **large** number means high priority. Questions use both.

## 8. Multilevel queue (MLQ)

<svg viewBox="0 0 330 160" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="100" y="6" width="140" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">System processes</text>
<polyline points="70,17 99,17" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,17 91.8,13.5 91.8,20.5" fill="#1a5fb4"/>
<polyline points="240,17 272,17" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="272,17 264.8,13.5 264.8,20.5" fill="#1a5fb4"/>
<rect x="100" y="35" width="140" height="23" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="50.5" text-anchor="middle" font-size="10" fill="#111">Interactive processes</text>
<polyline points="70,46 99,46" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,46 91.8,42.5 91.8,49.5" fill="#1a5fb4"/>
<polyline points="240,46 272,46" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="272,46 264.8,42.5 264.8,49.5" fill="#1a5fb4"/>
<rect x="100" y="64" width="140" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="79.5" text-anchor="middle" font-size="10" fill="#111">Editing processes</text>
<polyline points="70,75 99,75" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,75 91.8,71.5 91.8,78.5" fill="#1a5fb4"/>
<polyline points="240,75 272,75" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="272,75 264.8,71.5 264.8,78.5" fill="#1a5fb4"/>
<rect x="100" y="93" width="140" height="23" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="108.5" text-anchor="middle" font-size="10" fill="#111">Batch processes</text>
<polyline points="70,104 99,104" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,104 91.8,100.5 91.8,107.5" fill="#1a5fb4"/>
<polyline points="240,104 272,104" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="272,104 264.8,100.5 264.8,107.5" fill="#1a5fb4"/>
<rect x="100" y="122" width="140" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="137.5" text-anchor="middle" font-size="10" fill="#111">Application processes</text>
<polyline points="70,133 99,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,133 91.8,129.5 91.8,136.5" fill="#1a5fb4"/>
<polyline points="240,133 272,133" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="272,133 264.8,129.5 264.8,136.5" fill="#1a5fb4"/>
<text x="66" y="21" text-anchor="end" font-size="9.5" fill="#111">high priority</text>
<text x="66" y="137" text-anchor="end" font-size="9.5" fill="#111">low priority</text>
</g>
</svg>

- The ready queue is divided into several queues for different kinds of processes.
- A process is put **permanently** in one queue, by some property such as its type.
- Each queue can have its own algorithm (for example RR for interactive, FCFS for batch).
- Between the queues there is usually fixed preemptive priority: a lower queue runs only when all higher ones are empty.
- Processes that use much CPU time get low priority; I/O-bound and interactive ones get high priority.
- Low queues can starve. Aging helps.

## 9. Multilevel feedback queue (MLFQ)

<svg viewBox="0 0 330 150" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="100" y="8" width="130" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="165.0" y="25.0" text-anchor="middle" font-size="10.5" fill="#111">RR, quantum 8</text>
<text x="40" y="25" text-anchor="middle" font-size="10" fill="#111">Queue 1</text>
<polyline points="66,21 99,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,21 91.8,17.5 91.8,24.5" fill="#1a5fb4"/>
<polyline points="230,16 290,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="290,16 282.8,12.5 282.8,19.5" fill="#1a5fb4"/>
<text x="296" y="20" text-anchor="start" font-size="9.5" fill="#111">done</text>
<polyline points="230,27 250,27 250,44 84,44 84,60 99,60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,60 91.8,56.5 91.8,63.5" fill="#1a5fb4"/>
<rect x="100" y="54" width="130" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="165.0" y="71.0" text-anchor="middle" font-size="10.5" fill="#111">SJF</text>
<text x="40" y="71" text-anchor="middle" font-size="10" fill="#111">Queue 2</text>
<polyline points="66,67 99,67" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,67 91.8,63.5 91.8,70.5" fill="#1a5fb4"/>
<polyline points="230,62 290,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="290,62 282.8,58.5 282.8,65.5" fill="#1a5fb4"/>
<text x="296" y="66" text-anchor="start" font-size="9.5" fill="#111">done</text>
<polyline points="230,73 250,73 250,90 84,90 84,106 99,106" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,106 91.8,102.5 91.8,109.5" fill="#1a5fb4"/>
<rect x="100" y="100" width="130" height="26" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="165.0" y="117.0" text-anchor="middle" font-size="10.5" fill="#111">RR, quantum 16</text>
<text x="40" y="117" text-anchor="middle" font-size="10" fill="#111">Queue 3</text>
<polyline points="66,113 99,113" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,113 91.8,109.5 91.8,116.5" fill="#1a5fb4"/>
<polyline points="230,108 290,108" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="290,108 282.8,104.5 282.8,111.5" fill="#1a5fb4"/>
<text x="296" y="112" text-anchor="start" font-size="9.5" fill="#111">done</text>
</g>
</svg>

- A process can **move between queues**.
- A new process enters queue 1. If it finishes in its quantum, it leaves. If not, it is preempted and goes from queue $i$ to queue $i+1$.
- Short bursts finish in the top queues, so MLQ and MLFQ both favour short jobs. CPU-bound jobs sink down.
- **Aging** (moving a waiting process up) prevents starvation.

An MLFQ is defined by

1. the number of queues,
2. the algorithm of each queue,
3. the rules for moving a process up or down.

## All algorithms in one table

| Name | Preempts | Starves | Chooses by |
|---|:-:|:-:|---|
| FCFS | No | No | Arrival |
| SJF | No | Yes | Burst |
| SRTF | Yes | Yes | Remaining time |
| LJF | No | Yes | Longest burst |
| LRTF | Yes | Yes | Longest remaining |
| RR | Yes | No | Queue order, quantum |
| HRRN | No | No | Response ratio |
| Priority | Both | Yes | Priority |
| MLQ | Between queues | Yes | Fixed queue |
| MLFQ | Yes | Yes, without aging | Moving queue |

## Extra (not in PDF)

**Why SJF is optimal.** Suppose a long job (burst $a$) runs just before a short one (burst $b < a$). Swap them: the short one waits $a$ less, the long one waits $b$ more. The total falls by $a - b$. Swap until the order is shortest first.

**FCFS and SJF are priority algorithms.** In FCFS the priority is the arrival time, in SJF the burst.

**Response time and waiting time.** Without I/O, in a non-preemptive algorithm each process runs in one piece, so response time = waiting time.

**The finishing time of the last process.** Without I/O and switching cost, every algorithm that never leaves the CPU idle while a process is ready ends at the **same time**. Only the order inside changes.

**RR when bursts are shorter than the quantum.** The process leaves early, so the efficiency is $\frac{b}{b+s}$ for burst $b < q$. Use $\frac{q}{q+s}$ only if every turn uses the full quantum.

**The quantum and turnaround time.** A larger quantum does not always give a smaller average turnaround time; it can go up or down. A common rule of thumb: about 80% of the bursts should be shorter than the quantum.

**Counting context switches.** Count the changes from one process to another. Do not count the first start and the final end unless the question says so.

**More rules an MLFQ needs:** which queue a new process enters, and when a process is moved down.

**CPU utilisation and I/O.** If each of $n$ processes in memory waits for I/O a fraction $p$ of the time, independently, then

$$
\text{CPU utilisation} = 1 - p^n
$$

**Deadlines.** Earliest deadline first (EDF) is the preemptive rule for real-time systems: the process with the nearest $D_i$ runs.

## Solved examples

### Example 1 (easy): FCFS against SJF

**Question:** Four processes P1, P2, P3, P4 arrive at time 0 in this order, with bursts 7, 3, 9 and 1 ms. Find the average waiting time with FCFS and with SJF.

**Solution:**

<svg viewBox="0 0 330 62" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="13" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">FCFS</text>
<rect x="8" y="20" width="91.5" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="53.75" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="57" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="99.5" y="20" width="63.6" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="131.3" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="99.5" y="57" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="163.1" y="20" width="105.4" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="215.8" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="163.1" y="57" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="268.5" y="20" width="49.6" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="293.3" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="268.5" y="57" text-anchor="middle" font-size="9" fill="#111">19</text>
<text x="318.1" y="57" text-anchor="middle" font-size="9" fill="#111">20</text>
</g>
</svg>

$$\frac{0+7+10+19}{4} = \mathbf{9}\text{ ms}$$

<svg viewBox="0 0 330 62" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="13" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">SJF</text>
<rect x="8" y="20" width="49.6" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="32.8" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="8" y="57" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="57.6" y="20" width="63.6" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="89.4" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="57.6" y="57" text-anchor="middle" font-size="9" fill="#111">1</text>
<rect x="121.2" y="20" width="91.5" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="166.95" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="121.2" y="57" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="212.7" y="20" width="105.4" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="265.4" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="212.7" y="57" text-anchor="middle" font-size="9" fill="#111">11</text>
<text x="318.1" y="57" text-anchor="middle" font-size="9" fill="#111">20</text>
</g>
</svg>

$$\frac{4+1+11+0}{4} = \mathbf{4}\text{ ms}$$

Both end at 20 ms. Only the order has changed.

### Example 2 (medium): SRTF

**Question:** Find the average turnaround time, average waiting time and number of context switches with SRTF.

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 3 | 1 |
| P4 | 5 | 4 |

**Solution:**

- $t=2$: P2 needs 4, P1 has 5 left. P2 runs.
- $t=3$: P3 needs 1, P2 has 3 left. P3 runs.
- $t=4$: P2 (3) before P1 (5).
- $t=5$: P4 needs 4, P2 has 2 left. P2 continues.
- $t=7$: P4 (4) before P1 (5).

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="45.9" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="30.95" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="53.9" y="6" width="37.1" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="72.45" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="53.9" y="43" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="91.0" y="6" width="37.1" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="109.55" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="91.0" y="43" text-anchor="middle" font-size="9" fill="#111">3</text>
<rect x="128.1" y="6" width="54.6" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="155.4" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="128.1" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="182.7" y="6" width="63.3" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="214.35" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="182.7" y="43" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="246.0" y="6" width="72.0" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="282.0" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="246.0" y="43" text-anchor="middle" font-size="9" fill="#111">11</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">16</text>
</g>
</svg>

| Process | CT | TAT | WT |
|:-:|:-:|:-:|:-:|
| P1 | 16 | 16 | 9 |
| P2 | 7 | 5 | 1 |
| P3 | 4 | 1 | 0 |
| P4 | 11 | 6 | 2 |

Average TAT = 28/4 = **7**. Average WT = 12/4 = **3**. The chart has 6 pieces, so there are **5** switches.

### Example 3 (GATE level): round robin queue

**Question:** Find the average turnaround time with RR and quantum 2. A new arrival enters the queue before a process preempted at the same time.

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 5 |
| P2 | 1 | 4 |
| P3 | 3 | 2 |

**Solution:** Write the queue at each switch.

| Time | Runs | Queue after it stops |
|:-:|:-:|---|
| 0–2 | P1 | P2, P1 |
| 2–4 | P2 | P1, P3, P2 |
| 4–6 | P1 | P3, P2, P1 |
| 6–8 | P3 (ends) | P2, P1 |
| 8–10 | P2 (ends) | P1 |
| 10–11 | P1 (ends) | empty |

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="53.8" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="34.9" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="61.8" y="6" width="53.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="88.69999999999999" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="61.8" y="43" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="115.6" y="6" width="53.8" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="142.5" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="115.6" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="169.4" y="6" width="53.8" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="196.3" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="169.4" y="43" text-anchor="middle" font-size="9" fill="#111">6</text>
<rect x="223.2" y="6" width="53.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="250.1" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="223.2" y="43" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="277.0" y="6" width="41.1" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="297.55" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="277.0" y="43" text-anchor="middle" font-size="9" fill="#111">10</text>
<text x="318.1" y="43" text-anchor="middle" font-size="9" fill="#111">11</text>
</g>
</svg>

TAT: 11, 10 − 1 = 9, 8 − 3 = 5. Average = 25/3 = **8.33**.

**Trap:** P3 arrives at 3, before P2 is preempted at 4, so it is ahead of P2.

### Example 4 (GATE level): quantum and CPU efficiency

**Question:** A system has 5 I/O-bound tasks and 1 CPU-bound task. Each I/O-bound task computes for 2 ms and then does I/O for 10 ms. A context switch takes 0.5 ms and all tasks run for a long time. With RR, find the CPU efficiency for a quantum of (a) 2 ms and (b) 10 ms.

**Solution:**

(a) Every task uses the CPU for 2 ms and is followed by a switch of 0.5 ms:

$$\frac{2}{2.5} = \mathbf{80\%}$$

(b) An I/O-bound task still stops after 2 ms. The CPU-bound task runs 10 ms. One round:

$$\frac{5 \times 2 + 10}{5 \times 2.5 + 10.5} = \frac{20}{23} = \mathbf{86.96\%}$$

In both cases a round is long enough (15 ms and 23 ms) for the 10 ms of I/O to finish before the next turn.

**Trap:** using 10/10.5 for all tasks.

## Questions from the PDF, with solutions

Every question on these pages is here in the PDF's order. Where the PDF's printed answer is wrong, the solution says so.

**Question 1** · PDF p. 45 · Solved Q3

Find the average turnaround time and average waiting time using the FCFS algorithm.

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 24 |
| P2 | 2 | 3 |
| P3 | 3 | 3 |

- (a) Avg. TAT = 25.3 and Avg. WT = 15.3
- (b) Avg. TAT = 24.3 and Avg. WT = 15.3
- (c) Avg. TAT = 30 and Avg. WT = 14.3
- (d) Avg. TAT = 27.3 and Avg. WT = 15.3

<details>
<summary><b>Show solution</b></summary>

Run in the order of arrival.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="168.4" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="92.2" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="176.4" y="6" width="70.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="211.8" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="176.4" y="43" text-anchor="middle" font-size="9" fill="#111">24</text>
<rect x="247.2" y="6" width="70.8" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="282.59999999999997" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="247.2" y="43" text-anchor="middle" font-size="9" fill="#111">27</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">30</text>
</g>
</svg>

| P | AT | BT | CT | TAT | WT |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 24 | 24 | 24 | 0 |
| P2 | 2 | 3 | 27 | 25 | 22 |
| P3 | 3 | 3 | 30 | 27 | 24 |

Avg. TAT = 76/3 = 25.33. Avg. WT = 46/3 = 15.33.

Answer: **(a)**

</details>

**Question 2** · PDF p. 46–47 · Solved Q4

Four processes have a CPU burst, then I/O, then another CPU burst.

| Process | AT | CPU | I/O | CPU |
|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 3 | 2 | 2 |
| P2 | 0 | 2 | 4 | 1 |
| P3 | 2 | 1 | 3 | 2 |
| P4 | 5 | 2 | 2 | 1 |

Consider the FCFS algorithm with a context switch overhead of 1 unit. (The PDF prints "111 unit"; its chart uses 1.) I/O operations of any number of processes can overlap. Find the percentage of context switch overhead, of CPU idleness, and the CPU efficiency.

- (a) Overhead 33%, idleness 3%, efficiency 64%
- (b) Overhead 30%, idleness 10%, efficiency 60%
- (c) Overhead 33.3%, idleness 5%, efficiency 61.67%
- (d) Overhead 33.3%, idleness 0%, efficiency 66.67%

<details>
<summary><b>Show solution</b></summary>

Dark blocks are context switches.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="31.3" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="23.65" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="39.3" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="39.3" y="43" text-anchor="middle" font-size="9" fill="#111">3</text>
<rect x="57.3" y="6" width="24.7" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="69.64999999999999" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="57.3" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="82.0" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="82.0" y="43" text-anchor="middle" font-size="9" fill="#111">6</text>
<rect x="100.0" y="6" width="18.0" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="109.0" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="100.0" y="43" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="118.0" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="118.0" y="43" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="136.0" y="6" width="24.7" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="148.35" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P4</text>
<text x="136.0" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
<rect x="160.7" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="160.7" y="43" text-anchor="middle" font-size="9" fill="#111">11</text>
<rect x="178.7" y="6" width="24.7" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="191.04999999999998" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="178.7" y="43" text-anchor="middle" font-size="9" fill="#111">12</text>
<rect x="203.4" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="203.4" y="43" text-anchor="middle" font-size="9" fill="#111">14</text>
<rect x="221.4" y="6" width="18.0" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="230.4" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="221.4" y="43" text-anchor="middle" font-size="9" fill="#111">15</text>
<rect x="239.4" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="239.4" y="43" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="257.4" y="6" width="24.7" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="269.75" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="257.4" y="43" text-anchor="middle" font-size="9" fill="#111">17</text>
<rect x="282.1" y="6" width="18.0" height="24" rx="0" fill="#777777" stroke="#111" stroke-width="1.5"/>
<text x="282.1" y="43" text-anchor="middle" font-size="9" fill="#111">19</text>
<rect x="300.1" y="6" width="18.0" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="309.1" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P4</text>
<text x="300.1" y="43" text-anchor="middle" font-size="9" fill="#111">20</text>
<text x="318.1" y="43" text-anchor="middle" font-size="9" fill="#111">21</text>
</g>
</svg>

I/O: P1 3–5, P2 6–10, P3 8–11, P4 11–13. Each process is back in the ready queue before its turn, so the CPU is never idle.

- Total time: 21. Useful work: 3 + 2 + 1 + 2 + 2 + 1 + 2 + 1 = 14. Switches: 7 × 1 = 7.
- Overhead = 7/21 = 33.3%. Idle = 0%. Efficiency = 14/21 = 66.67%.

Answer: **(d)**

The PDF prints option (c), but its own calculation (0% idle, 66.67%) is option (d).

</details>

**Question 3** · PDF p. 48–49 · Solved Q5

Find the average turnaround time and average waiting time using the SJF algorithm.

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 4 |
| P2 | 1 | 3 |
| P3 | 2 | 5 |
| P4 | 3 | 2 |
| P5 | 4 | 1 |
| P6 | 5 | 6 |

- (a) Avg. TAT = 7.5 and Avg. WT = 4.1
- (b) Avg. TAT = 7 and Avg. WT = 4.3
- (c) Avg. TAT = 7.8 and Avg. WT = 5.3
- (d) Avg. TAT = 7.8 and Avg. WT = 4.3

<details>
<summary><b>Show solution</b></summary>

P1 runs alone until 4. Then P2 to P5 are ready and the shortest goes first: P5 (1), P4 (2), P2 (3), P3 (5), and P6 (6) last.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="55.0" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="35.5" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="63.0" y="6" width="35.1" height="24" rx="0" fill="#ece6f7" stroke="#111" stroke-width="1.5"/>
<text x="80.55" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P5</text>
<text x="63.0" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="98.1" y="6" width="41.7" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="118.94999999999999" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="98.1" y="43" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="139.8" y="6" width="48.3" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="163.95000000000002" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="139.8" y="43" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="188.1" y="6" width="61.6" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="218.9" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="188.1" y="43" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="249.7" y="6" width="68.3" height="24" rx="0" fill="#e0f3f3" stroke="#111" stroke-width="1.5"/>
<text x="283.84999999999997" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P6</text>
<text x="249.7" y="43" text-anchor="middle" font-size="9" fill="#111">15</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">21</text>
</g>
</svg>

| P | AT | BT | CT | TAT | WT |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 4 | 4 | 4 | 0 |
| P2 | 1 | 3 | 10 | 9 | 6 |
| P3 | 2 | 5 | 15 | 13 | 8 |
| P4 | 3 | 2 | 7 | 4 | 2 |
| P5 | 4 | 1 | 5 | 1 | 0 |
| P6 | 5 | 6 | 21 | 16 | 10 |

Avg. TAT = 47/6 = 7.83. Avg. WT = 26/6 = 4.33. (The PDF writes 3 under the second fraction; it must be 6.)

Answer: **(d)**

</details>

**Question 4** · PDF p. 49–50 · Solved Q6

Consider the following table.

| Process | CPU burst | I/O service |
|:-:|:-:|:-:|
| P1 | 4 | 3 |
| P2 | 2 | 2 |
| P3 | 1 | 3 |
| P4 | 2 | 1 |

All processes arrive at time 0. Every process completes its CPU request and then gets I/O service. If two processes need the same amount of CPU time, prefer the one with the smaller I/O request. The CPU is scheduled with SJF and the I/O with FCFS. Find the time at which P4 completes both its CPU and I/O requests.

<details>
<summary><b>Show solution</b></summary>

CPU order: P3 (1), then P4 before P2 (both 2, but P4 has less I/O), then P1.

<svg viewBox="0 0 330 62" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="13" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">CPU</text>
<rect x="8" y="20" width="58.1" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="37.05" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="8" y="57" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="66.1" y="20" width="73.6" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="102.89999999999999" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="66.1" y="57" text-anchor="middle" font-size="9" fill="#111">1</text>
<rect x="139.7" y="20" width="73.6" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="176.5" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="139.7" y="57" text-anchor="middle" font-size="9" fill="#111">3</text>
<rect x="213.3" y="20" width="104.6" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="265.6" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="213.3" y="57" text-anchor="middle" font-size="9" fill="#111">5</text>
<text x="317.9" y="57" text-anchor="middle" font-size="9" fill="#111">9</text>
</g>
</svg>

There is one I/O device, served in FCFS order.

<svg viewBox="0 0 330 62" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="13" text-anchor="start" font-size="10.5" fill="#111" font-weight="bold">I/O device (starts at time 1)</text>
<rect x="8" y="20" width="72.1" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="44.05" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="8" y="57" text-anchor="middle" font-size="9" fill="#111">1</text>
<rect x="80.1" y="20" width="46.8" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="103.5" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="80.1" y="57" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="126.9" y="20" width="59.5" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="156.65" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="126.9" y="57" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="186.4" y="20" width="59.5" height="24" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="216.15" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">idle</text>
<text x="186.4" y="57" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="245.9" y="20" width="72.1" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="281.95" y="36.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="245.9" y="57" text-anchor="middle" font-size="9" fill="#111">9</text>
<text x="318.0" y="57" text-anchor="middle" font-size="9" fill="#111">12</text>
</g>
</svg>

P4 finishes its CPU burst at 3, waits 1 unit while P3 uses the device, and does its I/O from 4 to 5.

Answer: **5**

</details>

**Question 5** · PDF p. 50–51 · Solved Q7

Find the average turnaround time and average waiting time using the SRTF algorithm.

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 6 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
| P4 | 3 | 4 |

- (a) Avg. TAT = 6 and Avg. WT = 2.5
- (b) Avg. TAT = 6.25 and Avg. WT = 2.75
- (c) Avg. TAT = 7 and Avg. WT = 2.5
- (d) Avg. TAT = 6.3 and Avg. WT = 2.8

<details>
<summary><b>Show solution</b></summary>

- $t=1$: P2 (3) against P1 (5 left). P2 runs.
- $t=2$: P3 (1) against P2 (2 left). P3 runs.
- $t=3$: P2 (2), P4 (4), P1 (5). P2 runs.
- $t=5$: P4 (4), then P1 (5).

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="38.4" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="27.2" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="46.4" y="6" width="38.4" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="65.6" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="46.4" y="43" text-anchor="middle" font-size="9" fill="#111">1</text>
<rect x="84.8" y="6" width="38.4" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="104.0" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="84.8" y="43" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="123.2" y="6" width="48.3" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="147.35" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="123.2" y="43" text-anchor="middle" font-size="9" fill="#111">3</text>
<rect x="171.5" y="6" width="68.3" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="205.65" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="171.5" y="43" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="239.8" y="6" width="78.2" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="278.90000000000003" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="239.8" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">14</text>
</g>
</svg>

| P | AT | BT | CT | TAT | WT |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 6 | 14 | 14 | 8 |
| P2 | 1 | 3 | 5 | 4 | 1 |
| P3 | 2 | 1 | 3 | 1 | 0 |
| P4 | 3 | 4 | 9 | 6 | 2 |

Avg. TAT = 25/4 = 6.25. Avg. WT = 11/4 = 2.75.

Answer: **(b)**

</details>

**Question 6** · PDF p. 52 · Solved Q8

Calculate the exponential averaging with $\tau_1 = 10$, $\alpha = 0.5$, and the algorithm is SRTF with previous runs as 8, 7, 4, 16.

<details>
<summary><b>Show solution</b></summary>

The previous runs are bursts of the process **in the order in which they happened**, so use them as given:

$$\tau_2 = 0.5(8) + 0.5(10) = 9$$

$$\tau_3 = 0.5(7) + 0.5(9) = 8$$

$$\tau_4 = 0.5(4) + 0.5(8) = 6$$

$$\tau_5 = 0.5(16) + 0.5(6) = 11$$

The prediction for the next burst is **11**.

**The PDF prints 7.5.** It first sorts the runs as 4, 7, 8, 16 "because SRTF is applied" and stops at $\tau_4$:

- $\tau_2 = 0.5(4) + 0.5(10) = 7$
- $\tau_3 = 0.5(7) + 0.5(7) = 7$
- $\tau_4 = 0.5(8) + 0.5(7) = 7.5$

This is not how the method works. The formula is about the past of one process, and the scheduling algorithm cannot change the order of what has already happened. In the exam use the given order.

</details>

**Question 7** · PDF p. 53 · Previous year question, GATE CS 2006

Consider three processes, all arriving at time 0, with total execution time of 10, 20 and 30 units, respectively. Each process spends the first 20% of execution time doing I/O, the next 70% of time doing computation, and the last 10% of time doing I/O again. The operating system uses the shortest remaining time first scheduling algorithm and schedules a new process either when the running process gets blocked on I/O or when the running process finishes its compute burst. Assume that all I/O operations can be overlapped as much as possible. For what percentage of time does the CPU remain idle?

- (a) 0%
- (b) 10.6%
- (c) 30.0%
- (d) 89.4%

<details>
<summary><b>Show solution</b></summary>

| Process | I/O | CPU | I/O |
|:-:|:-:|:-:|:-:|
| P1 | 2 | 7 | 1 |
| P2 | 4 | 14 | 2 |
| P3 | 6 | 21 | 3 |

P1 is ready at 2, P2 at 4, P3 at 6. P1 always has the least time left, then P2.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="40.0" height="24" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="28.0" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">idle</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="48.0" y="6" width="54.9" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="75.45" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="48.0" y="43" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="102.9" y="6" width="75.7" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="140.75" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="102.9" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
<rect x="178.6" y="6" width="96.4" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="226.8" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="178.6" y="43" text-anchor="middle" font-size="9" fill="#111">23</text>
<rect x="275.0" y="6" width="43.0" height="24" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="296.5" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">idle</text>
<text x="275.0" y="43" text-anchor="middle" font-size="9" fill="#111">44</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">47</text>
</g>
</svg>

- Idle at the start: 0–2, while all do I/O.
- Idle at the end: 44–47, the last I/O of P3.
- Total 47, idle 2 + 3 = 5.

$$\frac{5}{47} = 10.6\%$$

Answer: **(b)**

</details>

**Question 8** · PDF p. 54 · Solved Q9

Find the average turnaround time and average waiting time using the LRTF algorithm. (Ties: lowest process number.)

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 2 |
| P2 | 0 | 4 |
| P3 | 0 | 8 |

- (a) Avg. TAT = 13.25 and Avg. WT = 8.3
- (b) Avg. TAT = 12.7 and Avg. WT = 8.2
- (c) Avg. TAT = 13 and Avg. WT = 8.3
- (d) Avg. TAT = 13 and Avg. WT = 8

<details>
<summary><b>Show solution</b></summary>

P3 runs until its remaining time (4) equals that of P2. Then the tie rule applies after each unit.

| Time | Remaining P1, P2, P3 | Runs |
|:-:|:-:|:-:|
| 0 | 2, 4, 8 | P3 for 4 |
| 4 | 2, 4, 4 | P2 |
| 5 | 2, 3, 4 | P3 |
| 6 | 2, 3, 3 | P2 |
| 7 | 2, 2, 3 | P3 |
| 8 | 2, 2, 2 | P1, P2, P3 |
| 11 | 1, 1, 1 | P1, P2, P3 |

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="55.4" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="35.7" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="63.4" y="6" width="25.5" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="76.15" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="63.4" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="88.9" y="6" width="25.5" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="101.65" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="88.9" y="43" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="114.4" y="6" width="25.5" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="127.15" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="114.4" y="43" text-anchor="middle" font-size="9" fill="#111">6</text>
<rect x="139.9" y="6" width="25.5" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="152.65" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="139.9" y="43" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="165.4" y="6" width="25.5" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="178.15" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="165.4" y="43" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="190.9" y="6" width="25.5" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="203.65" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="190.9" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
<rect x="216.4" y="6" width="25.5" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="229.15" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="216.4" y="43" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="241.9" y="6" width="25.5" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="254.65" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="241.9" y="43" text-anchor="middle" font-size="9" fill="#111">11</text>
<rect x="267.4" y="6" width="25.5" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="280.15" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="267.4" y="43" text-anchor="middle" font-size="9" fill="#111">12</text>
<rect x="292.9" y="6" width="25.5" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="305.65" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="292.9" y="43" text-anchor="middle" font-size="9" fill="#111">13</text>
<text x="318.4" y="43" text-anchor="middle" font-size="9" fill="#111">14</text>
</g>
</svg>

| P | AT | BT | CT | TAT | WT |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 2 | 12 | 12 | 10 |
| P2 | 0 | 4 | 13 | 13 | 9 |
| P3 | 0 | 8 | 14 | 14 | 6 |

Avg. TAT = 39/3 = 13. Avg. WT = 25/3 = 8.33.

Answer: **(c)**

</details>

**Question 9** · PDF p. 56–57 · Solved Q10

What is the average turnaround time and average waiting time using the round robin scheduling algorithm, when the time quantum is 5 units?

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 5 |
| P2 | 1 | 7 |
| P3 | 3 | 3 |
| P4 | 4 | 6 |

- (a) Avg. TAT = 12.75 and Avg. WT = 7.5
- (b) Avg. TAT = 12 and Avg. WT = 7
- (c) Avg. TAT = 12.75 and Avg. WT = 7
- (d) Avg. TAT = 12 and Avg. WT = 7.5

<details>
<summary><b>Show solution</b></summary>

P1 ends in its first quantum. The queue is then P2, P3, P4. P2 has 2 left and goes behind P4; P4 has 1 left and goes behind P2.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="61.6" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="38.8" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="69.6" y="6" width="61.6" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="100.39999999999999" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="69.6" y="43" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="131.2" y="6" width="48.3" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="155.35" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="131.2" y="43" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="179.5" y="6" width="61.6" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="210.3" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="179.5" y="43" text-anchor="middle" font-size="9" fill="#111">13</text>
<rect x="241.1" y="6" width="41.7" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="261.95" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="241.1" y="43" text-anchor="middle" font-size="9" fill="#111">18</text>
<rect x="282.8" y="6" width="35.1" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="300.35" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="282.8" y="43" text-anchor="middle" font-size="9" fill="#111">20</text>
<text x="317.9" y="43" text-anchor="middle" font-size="9" fill="#111">21</text>
</g>
</svg>

| P | AT | BT | CT | TAT | WT |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 5 | 5 | 5 | 0 |
| P2 | 1 | 7 | 20 | 19 | 12 |
| P3 | 3 | 3 | 13 | 10 | 7 |
| P4 | 4 | 6 | 21 | 17 | 11 |

Avg. TAT = 51/4 = 12.75. Avg. WT = 30/4 = 7.5.

Answer: **(a)**

</details>

**Question 10** · PDF p. 57 · Solved Q11 (more than one option can be right)

A system implements a round robin process scheduler with a context switch delay of 3 time units. Which of the following is/are the values of the time quantum for which the context switch overhead stays below 50%? (Round off to 2 decimal places.)

- (a) 7 time units
- (b) 3 time units
- (c) 4 time units
- (d) 6 time units

<details>
<summary><b>Show solution</b></summary>

$$\text{overhead} = \frac{3}{q + 3}$$

| $q$ | Overhead | Below 0.5? |
|:-:|:-:|:-:|
| 7 | 0.30 | yes |
| 3 | 0.50 | no, equal |
| 4 | 0.43 | yes |
| 6 | 0.33 | yes |

Quick rule: the overhead is below 50% exactly when $q > s$.

Answer: **(a), (c), (d)**

</details>

**Question 11** · PDF p. 57 · Previous year question, GATE CS 1998 (the PDF prints "2066")

Consider $n$ processes sharing the CPU in a round-robin fashion. Assuming that each process switch takes $s$ seconds, what must be the quantum size $q$ such that the overhead resulting from process switching is minimised, but at the same time each process is guaranteed to get its turn at the CPU at least every $t$ seconds?

- (a) $q \le \dfrac{t-ns}{n-1}$
- (b) $q \ge \dfrac{t-ns}{n-1}$
- (c) $q \le \dfrac{t-ns}{n+1}$
- (d) $q \ge \dfrac{t-ns}{n+1}$

<details>
<summary><b>Show solution</b></summary>

After a process gives up the CPU, the other $n-1$ processes run for one quantum each, and there are $n$ switches before it runs again:

$$(n-1)q + ns \le t \;\Rightarrow\; q \le \frac{t-ns}{n-1}$$

To keep the overhead small, take $q$ as large as this allows.

Answer: **(a)**

The PDF prints "a process" at the start; the question is about $n$ processes.

</details>

**Question 12** · PDF p. 58 · Rack Your Brain

How do you say whether a time quantum in the round robin scheduling algorithm is fair for all processes or not?

<details>
<summary><b>Show solution</b></summary>

Look at three things:

- **Overhead:** the quantum must be much larger than the switching time $s$, so that $s/(q+s)$ is small.
- **Response:** with $n$ processes a process waits up to $(n-1)q + ns$ for its next turn. This must be acceptable for interactive users.
- **Burst lengths:** the quantum should be a little larger than a typical burst. A common rule is that about 80% of the bursts finish in one quantum.

If the quantum is too large, short processes wait behind long ones as in FCFS. If it is too small, the time goes into switching. Every process gets the same quantum, but a process that often stops early for I/O still gets less CPU time than a CPU-bound one.

</details>

**Question 13** · PDF p. 59–60 · Solved Q12

HRRN scheduling is used. Compute the average turnaround time and average waiting time.

| Process | AT | BT |
|:-:|:-:|:-:|
| P1 | 0 | 4 |
| P2 | 2 | 1 |
| P3 | 5 | 2 |
| P4 | 4 | 2 |

- (a) Avg. TAT = 3.5 and Avg. WT = 1.5
- (b) Avg. TAT = 3.5 and Avg. WT = 1.25
- (c) Avg. TAT = 3 and Avg. WT = 1.25
- (d) Avg. TAT = 3.25 and Avg. WT = 1.5

<details>
<summary><b>Show solution</b></summary>

- $t=0$: only P1. It runs to 4.
- $t=4$: P2 = (2 + 1)/1 = 3, P4 = (0 + 2)/2 = 1. P2 runs.
- $t=5$: P4 = (1 + 2)/2 = 1.5, P3 = (0 + 2)/2 = 1. P4 runs.
- $t=7$: P3.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="104.6" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="60.3" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="112.6" y="6" width="58.1" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="141.65" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="112.6" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="170.7" y="6" width="73.6" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="207.5" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="170.7" y="43" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="244.3" y="6" width="73.6" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="281.1" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="244.3" y="43" text-anchor="middle" font-size="9" fill="#111">7</text>
<text x="317.9" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
</g>
</svg>

| P | AT | BT | CT | TAT | WT |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 4 | 4 | 4 | 0 |
| P2 | 2 | 1 | 5 | 3 | 2 |
| P3 | 5 | 2 | 9 | 4 | 2 |
| P4 | 4 | 2 | 7 | 3 | 1 |

Avg. TAT = 14/4 = 3.5. Avg. WT = 5/4 = 1.25.

Answer: **(b)**

Two misprints in the PDF: TAT of P1 is 4, not 0, and the burst of P3 in its ratio is 2, not 5.

</details>

**Question 14** · PDF p. 61–62 · Solved Q13

Three processes with their execution times are given below.

| Process | CPU | I/O | CPU |
|:-:|:-:|:-:|:-:|
| P1 | 8 | 4 | 8 |
| P2 | 4 | 2 | 4 |
| P3 | 12 | 6 | 12 |

All times are in milliseconds, and all processes arrive at time 0. Processes start executing on the CPU first, then go for I/O and at last finish execution with the CPU. I/O can be done in parallel and there is no overhead for a context switch. What is the average waiting time (in milliseconds) of these processes when scheduled using the highest response ratio next (HRRN) algorithm?

<details>
<summary><b>Show solution</b></summary>

At time 0 all ratios are 1, so P1 runs (lowest number). Below, $W$ is the wait in the present stay in the ready queue and $S$ the next CPU burst.

| Time | Ratios | Runs |
|:-:|---|:-:|
| 8 | P2 = 12/4 = 3, P3 = 20/12 = 1.67 | P2 |
| 12 | P1 = 8/8 = 1, P3 = 24/12 = 2 | P3 |
| 24 | P1 = 20/8 = 2.5, P2 = 14/4 = 3.5 | P2 |
| 28 | only P1 is ready | P1 |
| 36 | P3 (its I/O ended at 30) | P3 |

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="51.7" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="33.85" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="59.7" y="6" width="40.0" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="79.7" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="59.7" y="43" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="99.7" y="6" width="63.3" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="131.35" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="99.7" y="43" text-anchor="middle" font-size="9" fill="#111">12</text>
<rect x="163.0" y="6" width="40.0" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="183.0" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="163.0" y="43" text-anchor="middle" font-size="9" fill="#111">24</text>
<rect x="203.0" y="6" width="51.7" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="228.85" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="203.0" y="43" text-anchor="middle" font-size="9" fill="#111">28</text>
<rect x="254.7" y="6" width="63.3" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="286.34999999999997" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="254.7" y="43" text-anchor="middle" font-size="9" fill="#111">36</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">48</text>
</g>
</svg>

I/O: P1 8–12, P2 12–14, P3 24–30.

| Process | CT | TAT | CPU + I/O | WT |
|:-:|:-:|:-:|:-:|:-:|
| P1 | 36 | 36 | 20 | 16 |
| P2 | 28 | 28 | 10 | 18 |
| P3 | 48 | 48 | 30 | 18 |

Average waiting time = 52/3 = **17.33 ms**.

**The PDF prints 10.66.** It counts only the wait before the second CPU burst (16, 10, 6). It forgets that P2 already waited 8 ms and P3 12 ms before their first burst. The PDF also uses total remaining time including I/O in the ratio; the order of processes is the same.

</details>

**Question 15** · PDF p. 63 · Previous year question, GATE CS 2006

The arrival time, priority, and duration of the CPU and I/O bursts for each of three processes P1, P2 and P3 are given in the table below. Each process has a CPU burst followed by an I/O burst followed by another CPU burst. Assume that each process has its own I/O resource.

| P | AT | Prio | CPU | I/O | CPU |
|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 0 | 2 | 1 | 5 | 3 |
| P2 | 2 | 3 | 3 | 3 | 1 |
| P3 | 3 | 1 | 2 | 3 | 1 |

AT = arrival time, Prio = priority: 1 is the highest and 3 the lowest.

The multiprogrammed operating system uses preemptive priority scheduling. What are the finish times of the processes P1, P2 and P3?

- (a) 11, 15, 9
- (b) 10, 15, 9
- (c) 11, 16, 10
- (d) 12, 17, 11

<details>
<summary><b>Show solution</b></summary>

| Time | What happens |
|:-:|---|
| 0–1 | P1 runs, then does I/O until 6 |
| 1–2 | Idle |
| 2–3 | P2 runs |
| 3–5 | P3 arrives, highest priority, runs; I/O until 8 |
| 5–6 | P2 runs, 1 unit left |
| 6–8 | P1 is back and preempts P2 |
| 8–9 | P3 is back and preempts P1. **P3 ends at 9** |
| 9–10 | P1 runs its last unit. **P1 ends at 10** |
| 10–11 | P2 finishes its first burst; I/O until 14 |
| 14–15 | P2 runs. **P2 ends at 15** |

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="24.8" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="20.4" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="32.8" y="6" width="24.8" height="24" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="45.199999999999996" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">idle</text>
<text x="32.8" y="43" text-anchor="middle" font-size="9" fill="#111">1</text>
<rect x="57.6" y="6" width="24.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="70.0" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="57.6" y="43" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="82.4" y="6" width="34.1" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="99.45" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="82.4" y="43" text-anchor="middle" font-size="9" fill="#111">3</text>
<rect x="116.5" y="6" width="24.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="128.9" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="116.5" y="43" text-anchor="middle" font-size="9" fill="#111">5</text>
<rect x="141.3" y="6" width="34.1" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="158.35000000000002" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="141.3" y="43" text-anchor="middle" font-size="9" fill="#111">6</text>
<rect x="175.4" y="6" width="24.8" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="187.8" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P3</text>
<text x="175.4" y="43" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="200.2" y="6" width="24.8" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="212.6" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P1</text>
<text x="200.2" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
<rect x="225.0" y="6" width="24.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="237.4" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="225.0" y="43" text-anchor="middle" font-size="9" fill="#111">10</text>
<rect x="249.8" y="6" width="43.4" height="24" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="271.5" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">idle</text>
<text x="249.8" y="43" text-anchor="middle" font-size="9" fill="#111">11</text>
<rect x="293.2" y="6" width="24.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="305.59999999999997" y="22.0" text-anchor="middle" font-size="9.5" fill="#111">P2</text>
<text x="293.2" y="43" text-anchor="middle" font-size="9" fill="#111">14</text>
<text x="318.0" y="43" text-anchor="middle" font-size="9" fill="#111">15</text>
</g>
</svg>

Answer: **(b)** 10, 15, 9

The PDF prints (d), which is wrong. It also prints the priority of P3 as "2 (highest)"; it is 1.

</details>

**Question 16** · PDF p. 64 · Solved Q14

Consider a uniprocessor system which uses multilevel queue scheduling. A set of four processes is given in the following table.

| Process | Queue | AT | BT |
|:-:|:-:|:-:|:-:|
| P1 | 1 | 0 | 5 |
| P2 | 1 | 2 | 3 |
| P3 | 2 | 4 | 6 |
| P4 | 1 | 9 | 4 |

All times are in milliseconds. Queue 1 has higher priority than Queue 2. Processes in Queue 1 are scheduled using round robin with a time quantum of 2 ms, and processes in Queue 2 using first come first served. What is the average turnaround time (in milliseconds) of these processes?

<details>
<summary><b>Show solution</b></summary>

- 0–8: P1 and P2 alternate in Queue 1. P2 arrives at 2 and is ahead of P1, whose quantum ends at 2.
- 8–9: Queue 1 is empty, so P3 runs.
- 9: P4 arrives in Queue 1 and preempts P3. It is alone there and runs to 13.
- 13–18: P3 finishes.

<svg viewBox="0 0 330 48" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="6" width="36.8" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="26.4" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="8" y="43" text-anchor="middle" font-size="9" fill="#111">0</text>
<rect x="44.8" y="6" width="36.8" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="63.199999999999996" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="44.8" y="43" text-anchor="middle" font-size="9" fill="#111">2</text>
<rect x="81.6" y="6" width="36.8" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="100.0" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="81.6" y="43" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="118.4" y="6" width="29.1" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="132.95000000000002" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P2</text>
<text x="118.4" y="43" text-anchor="middle" font-size="9" fill="#111">6</text>
<rect x="147.5" y="6" width="29.1" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="162.05" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P1</text>
<text x="147.5" y="43" text-anchor="middle" font-size="9" fill="#111">7</text>
<rect x="176.6" y="6" width="29.1" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="191.15" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="176.6" y="43" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="205.7" y="6" width="52.3" height="24" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="231.85" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P4</text>
<text x="205.7" y="43" text-anchor="middle" font-size="9" fill="#111">9</text>
<rect x="258.0" y="6" width="60.1" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="288.05" y="22.0" text-anchor="middle" font-size="10.5" fill="#111">P3</text>
<text x="258.0" y="43" text-anchor="middle" font-size="9" fill="#111">13</text>
<text x="318.1" y="43" text-anchor="middle" font-size="9" fill="#111">18</text>
</g>
</svg>

| Process | AT | CT | TAT |
|:-:|:-:|:-:|:-:|
| P1 | 0 | 8 | 8 |
| P2 | 2 | 7 | 5 |
| P3 | 4 | 18 | 14 |
| P4 | 9 | 13 | 4 |

Average TAT = 31/4 = **7.75 ms**

</details>

**Question 17** · PDF p. 65–66 · Solved Q15

Consider a uniprocessor system that implements the multilevel feedback queue scheduling algorithm. There are 6 levels (1 to 6) of queue in the system. The level 1 queue has a time quantum of 2 milliseconds, and in each further level the time quantum increases by 6 milliseconds. Currently, the system has only one CPU-bound process requiring a CPU burst of 48 milliseconds.

Let X be the number of times the process gets interrupted before completion and Y be the queue level at which the process lastly moves before termination. What is the absolute difference between X and Y?

<details>
<summary><b>Show solution</b></summary>

| Level | Quantum | Runs | Total so far |
|:-:|:-:|:-:|:-:|
| 1 | 2 | 2 | 2 |
| 2 | 8 | 8 | 10 |
| 3 | 14 | 14 | 24 |
| 4 | 20 | 20 | 44 |
| 5 | 26 | 4 | 48 (ends) |

It is interrupted at the end of levels 1, 2, 3 and 4: $X = 4$. It ends at level 5: $Y = 5$.

Answer: $|X - Y| =$ **1**

</details>

## Common traps

- Waiting time does not include the time a process is **doing** I/O.
- Response time ends at the **first** CPU use, not at completion.
- In SRTF compare with the **remaining** time, not with the full burst.
- SJF does not preempt, even if a shorter process arrives.
- HRRN: calculate the ratios again at **every** decision.
- RR: keep a real queue on paper. "P1, P2, P3 in turn" is often wrong when arrival times differ.
- The STS selects; the dispatcher switches.
- MLQ: a process never changes its queue. MLFQ: it can.
- CPU idle time can come at the start, in the middle or at the end (last I/O).

## How GATE asks it

- **NAT:** average waiting or turnaround time for SRTF, RR or priority, with arrival times.
- **NAT:** processes with I/O bursts: finishing time or percentage of idle CPU time.
- **NAT:** an unknown burst or quantum for a given average.
- **MSQ:** which algorithms can starve, which are preemptive, what is optimal.
- **MCQ:** quantum and switching overhead; exponential averaging.

## Summary

- LTS admits, MTS swaps, STS selects, dispatcher switches.
- $TAT = C - A$, $WT = TAT - \text{burst} - I/O$, $RT$ = first run − arrival.
- FCFS: convoy effect. SJF and SRTF: smallest average waiting time, but need a prediction and can starve long jobs.
- RR: no starvation, overhead $s/(q+s)$, large quantum = FCFS.
- HRRN: ratio $(W+S)/S$, no starvation.
- Priority: starvation, cured by aging. MLQ: fixed queues. MLFQ: moving queues.
