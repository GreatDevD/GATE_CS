---
title: Memory Interfacing and Hierarchy
---

## Interfacing formulas

| What | Formula |
|---|---|
| Rows | $N_{\text{req}}/N_{\text{chip}}$ |
| Chips per row | $m_{\text{req}}/m_{\text{chip}}$ |
| Chips | rows × chips per row |
| Address bits | $\log_2 N_{\text{req}}$ |
| Bits to every chip | $\log_2 N_{\text{chip}}$ (low bits) |
| Decoder | $d \times 2^d$, $d = \log_2(\text{rows})$ (high bits) |
| 2 × 4 decoders | rows/4 + rows/16 + … + 1 |
| Address range | Fix the select bits; free bits from all 0 to all 1 |
| Refresh overhead | rows × refresh time / refresh period |
| Interleaved start gap | $\max(t_{\text{bus}},\ t_{\text{module}}/m)$ |

| Vertical | Horizontal |
|---|---|
| More words | Wider words |
| One chip active | All chips active |
| Decoder | No decoder |

## Average access time

**Hierarchical** (copied level by level):

$$T_1 + (1-H_1)\bigl[T_2 + (1-H_2)\,T_3\bigr]$$

**Simultaneous** (each level pays only its own time):

$$
\begin{aligned}
&H_1T_1 + (1-H_1)H_2T_2 \\
&+ (1-H_1)(1-H_2)\,T_3
\end{aligned}
$$

| Wording | Formula |
|---|---|
| Total miss time given | $H\,t_{\text{hit}} + (1-H)\,t_{\text{miss}}$ |
| Miss *penalty* given | $t_{\text{hit}} + (1-H)\times\text{penalty}$ |
| "Search time ignored" | Simultaneous |

- Last level: $H_n = 1$. Throughput $= 1/T_{\text{avg}}$ words per second.
- Block copied: use words per block × time per word.
- Penalty of L1 = hit time of L2 + **local** miss rate of L2 × main memory time.
- CPI = base + references per instruction × miss rate × penalty.

## Miss rates

| | Divide the misses of this level by |
|---|---|
| Local | Accesses that reach this level |
| Global | All CPU references |

$\text{GMR}_1 = \text{LMR}_1$ and $\text{GMR}_2 = \text{LMR}_1 \times \text{LMR}_2$.

## Hierarchy, CPU → tape

| Increases | Decreases |
|---|---|
| Capacity, access time | Speed, cost per bit, frequency of use |

Units: word (CPU–cache), block (cache–main), page (main–disk).

## Do not confuse

| Pair | Difference |
|---|---|
| Kb and KB | Bits; bytes |
| Chips and rows | The decoder selects rows |
| Temporal and spatial | Same item again (LRU); neighbours (block) |
| Low-order and high-order interleaving | Consecutive words in different modules; in the same module |
| SRAM and DRAM | Cache, no refresh; main memory, refresh |
| Miss time and miss penalty | Total; extra after the hit time |

## Exceptions

- MSBs 10 select chip 2, which is the **third** chip.
- Word width does not change the number of decoders.
- Refresh works on a row in all chips together: ignore the number of chips.
- Unused high address bits: $2^k$ copies of the chip in the address space.
- L1 ⊂ L2 only for inclusive caches.
