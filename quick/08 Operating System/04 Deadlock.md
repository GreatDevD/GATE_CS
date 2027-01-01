---
title: Deadlock
---

## Four conditions (all needed)

1. Mutual exclusion
2. Hold and wait
3. No preemption
4. Circular wait

Necessary, not sufficient if types have several instances.

## Graphs

- $P \rightarrow R$ request, $R \rightarrow P$ assignment, dashed = claim.

| | Single instances | Several instances |
|---|---|---|
| No cycle | No deadlock | No deadlock |
| Cycle | Deadlock | Maybe |

- Wait-for graph: processes only, for single instances. Cycle ⇔ deadlock.

## Number of resources

- No deadlock: $m \ge n(k-1) + 1$
- Different maxima: $m \ge \sum(k_i - 1) + 1$, same as $\sum k_i < m + n$
- Most that can still deadlock: $n(k-1)$
- Largest $n$: $n(k-1) < m$

## Prevention: break one

| Condition | How |
|---|---|
| Mutual exclusion | Sharable resources (read-only files); not always possible |
| Hold and wait | All at the start, or release before asking |
| No preemption | Cannot get it: release all |
| Circular wait | Ask in increasing number order |

## Avoidance

- Safe: a safe sequence exists → no deadlock.
- Unsafe: deadlock possible, not certain. Deadlocked states are unsafe.
- One instance each: RAG with claim edges. Several: Banker's.

**Banker's**

- Need = Max − Allocation
- Available = Total − sum of Allocation
- Need ≤ Work (each type) → Work = Work + **Allocation**
- Request: ≤ Need? ≤ Available? pretend, then safe?
- Time: $O(mn^2)$

## Detection and recovery

- Like Banker's, but with **Request** instead of Need.
- Recovery: abort all, abort one by one, or preempt (victim, rollback, starvation).
- Ostrich: ignore it. Most general-purpose systems.

## Shortcuts

- Lock order: draw first lock → second lock. No cycle = no deadlock.
- If Work is enough for all $r$ remaining processes: $r!$ orders.

## Don't confuse

- Unsafe and deadlocked.
- Prevention (rule by design) and avoidance (check each request).
- Need (future, worst case) and Request (now).
- Deadlock (all stuck) and starvation (others go on).
