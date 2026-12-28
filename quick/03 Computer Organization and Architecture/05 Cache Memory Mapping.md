---
title: Cache Memory Mapping
---

## Address fields

| Mapping | Where a block goes | Index bits |
|---|---|---|
| Direct | $B \bmod L$ | $\log_2(\text{lines})$ |
| $R$-way | $B \bmod S$, any line of the set | $\log_2(\text{sets})$ |
| Fully associative | Any line | 0 |

- Lines = cache size / block size. Sets = lines / ways.
- Offset = $\log_2(\text{block size})$. Tag = address − index − offset.
- Fast: $\text{tag} = n - \log_2(\text{cache size}/\text{ways})$. Block size is not needed.
- **Tag directory = lines × (tag + valid + dirty + replacement bits)**
- Block number = address / block size. Take mod after this.
- Ways × 2 (same size, same block): sets ÷ 2, index −1, tag +1.

## Hardware

| | Direct | $R$-way | Fully associative |
|---|---|---|---|
| Tag MUX | tag bits | $R$ × tag bits | 0 |
| MUX size | lines : 1 | sets : 1 | – |
| Comparators | 1 | $R$ | lines |
| OR gate inputs | – | $R$ | lines |
| Hit latency | MUX + comparator | MUX + comparator + OR | comparator + OR |

Comparator size = tag bits in all three.

## Misses

| Miss | Reason | Reduced by |
|---|---|---|
| Compulsory | First access to the block | Larger block |
| Capacity | Whole cache too small | Larger cache |
| Conflict | Set is full | More ways |

- Fully associative: conflict misses = 0.
- Test: not a first access, and a same-size fully associative LRU cache also misses → capacity. It hits there → conflict.
- Larger block → larger miss penalty.
- $k+1$ blocks of one set in a cycle with $k$-way LRU → always a miss.
- FIFO order does not change on a hit. LRU order does.

## Write policies

$W = \max(\text{cache word}, \text{memory word})$

| Case | Time |
|---|---|
| Read (write through) | $H_rC + (1-H_r)(C+M)$ |
| Write through, no allocate | $W$ |
| Write through, allocate | $H_wW + (1-H_w)(M+W)$ |
| Write back, clean miss | $C + M$ |
| Write back, dirty miss | $C + 2M$ |

$$T_{\text{avg}} = F_rT_{\text{read}} + F_wT_{\text{write}}$$

## Inclusion and exclusion

| | Inclusive | Exclusive |
|---|---|---|
| Content | L1 is a subset of L2 | Never in both |
| L1 miss, L2 hit | Copy to L1 | Move to L1, removed L1 block goes to L2 |
| Miss in both | Fill L2 and L1 | Fill L1 only |
| Block removed from L2 | Also invalid in L1 | No effect on L1 |

## Don't confuse

- Lines (tag directory size) and sets (index bits).
- Index (line or set field) and offset.
- Word time (one write) and block time (one miss).
- Total misses and conflict misses. First accesses are never conflict misses.
- Exclusive (never in both) and non-inclusive (may be in both).

## Loops

- C arrays are stored row by row. Row-wise misses = total bytes / block size.
- Arrays that are a multiple of (cache size / ways) apart share the same sets.
- VIPT cache: page colours = cache size / (ways × page size).
