---
title: CPU Scheduling
---

## Who does what

| | Job |
|---|---|
| LTS | Job queue → ready. Controls the degree of multiprogramming. Runs least often |
| MTS | Swaps out and in |
| STS | Picks from the ready queue. Runs most often |
| Dispatcher | Does the switch. Its time = dispatch latency |

- LTS wants a mix of CPU-bound (long CPU bursts) and I/O-bound (short CPU bursts) processes.

## Formulas

- $TAT = C - A$
- $WT = TAT - \text{CPU bursts} - \text{I/O}$
- $RT = \text{first run} - A$
- $L = \max C - \min A$, throughput $= n/L$
- RR overhead $= \dfrac{s}{q+s}$
- RR efficiency $= \dfrac{q}{q+s}$
- Efficiency if the burst $b<q$: $\dfrac{b}{b+s}$
- Turn within $t$: $(n-1)q + ns \le t$
- Response ratio $= \dfrac{W+S}{S}$
- $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$
- CPU utilisation with $n$ processes, I/O fraction $p$: $1 - p^n$

## Algorithms

| | Preempts | Starves | Chooses by |
|---|:-:|:-:|---|
| FCFS | No | No | Arrival |
| SJF | No | Yes | Burst |
| SRTF | Yes | Yes | Remaining |
| LJF / LRTF | No / Yes | Yes | Longest |
| RR | Yes | No | Queue, quantum |
| HRRN | No | No | Ratio |
| Priority | Both | Yes | Priority |
| MLQ | Between queues | Yes | Fixed queue |
| MLFQ | Yes | Without aging | Moving queue |

## Key facts

- **FCFS:** convoy effect.
- **SJF:** minimum average WT when all are ready together. **SRTF:** minimum in general.
- **RR:** small $q$ = more switches; very large $q$ = FCFS; overhead below 50% if $q > s$.
- **HRRN:** favours short jobs, long ones do not starve.
- **Aging:** priority rises with waiting time.
- **MLFQ:** queue $i$ → $i+1$ when the quantum is used up.

## When a decision is made

- Always: running → terminated, running → waiting.
- Only preemptive: running → ready, waiting → ready, new → ready.

## Shortcuts

- SRTF: decide again only at an arrival or a completion.
- RR: write the queue at every switch. A new arrival goes **before** the process preempted at the same time.
- Without I/O and overhead, the last process ends at the same time in every algorithm that keeps the CPU busy.
- Non-preemptive, without I/O: $RT = WT$.
- Switches = pieces in the Gantt chart − 1.

## Don't confuse

- Scheduler selects, dispatcher switches.
- I/O time is not waiting time.
- Small number = high priority? Read the question.
- MLQ: queue fixed. MLFQ: queue changes.
- Exponential averaging: use past bursts in the order given.
