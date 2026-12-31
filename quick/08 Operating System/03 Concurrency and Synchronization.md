---
title: Concurrency and Synchronization
---

## Three conditions

- **Mutual exclusion:** one process in the CS.
- **Progress:** a process in its remainder section never blocks others; the decision is not put off for ever.
- **Bounded waiting:** a limit on how often others enter first.
- Deadlock possible → progress fails.

## Solutions

| | ME | Progress | BW |
|---|:-:|:-:|:-:|
| Lock variable | ✗ | ✓ | ✗ |
| Strict alternation (`turn`) | ✓ | ✗ | ✓ |
| Only flags | ✓ | ✗ | – |
| Peterson | ✓ | ✓ | ✓ |
| TSL, CAS | ✓ | ✓ | ✗ |

- Peterson: first `interested`, then `turn`. The last one to write `turn` waits. Two processes only.
- TSL: returns the old value and sets 1, atomically.
- Spin lock = busy waiting. Risk: priority inversion.
- Disabling interrupts: not for user processes or several CPUs.

## Semaphore

- `wait` = P = down = −1. `signal` = V = up = +1. Atomic.
- $S_{final} = S_0 - P + V$
- Value $-k$: $k$ processes are blocked. Value $+k$: $k$ more waits succeed.

| Start value | Use |
|:-:|---|
| 1 | Mutual exclusion |
| $n$ | $n$ instances of a resource |
| 0 | Order: S1; signal … wait; S2 |

- Strong = FIFO, bounded waiting. Weak = can starve.

## Classical problems

**Bounded buffer:** `mutex = 1, empty = n, full = 0`

- Producer: wait(empty), wait(mutex), add, signal(mutex), signal(full).
- Consumer: wait(full), wait(mutex), remove, signal(mutex), signal(empty).
- Waits exchanged → deadlock possible. Signals exchanged → still correct.

**Readers–writers:** first reader locks `rw_mutex`, last reader unlocks. Writers can starve.

**Dining philosophers:** all take left first → deadlock. Cures: at most $n-1$ at the table, both or none, one takes the other side first. At most $\lfloor n/2 \rfloor$ eat together.

## Monitor

- Only one process active inside; the compiler ensures it.
- `x.wait()` always suspends. `x.signal()` wakes one, or is **lost** if none waits.
- Signal and wait: the signaller waits. Signal and continue: the woken one waits, so test again with `while`.

## Shared variable

- `x = x + 1` = load, add, store.
- Two processes, $n \ge 2$ increments each, from 0: minimum **2**, maximum $2n$.

## Don't confuse

- Deadlock: all wait for each other. Starvation: one waits while others go on.
- `sleep`/`wakeup` can lose a wakeup. A semaphore remembers it.
- Mutex: released by its owner. Semaphore: signalled by anyone.
