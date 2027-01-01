---
title: Memory Management
---

## Binding, linking, loading

- Binding: compile time (absolute), load time (relocatable), execution time (MMU; process can move).
- Logical ≠ physical only with execution-time binding.
- Static linking: library inside the file. Dynamic: shared, found at run time.
- Dynamic loading: routine loaded when called.

## Contiguous allocation

| | Fragmentation |
|---|---|
| Fixed partitions | Internal |
| Variable partitions | External |
| Paging | Internal |
| Segmentation | External |

- First fit: first that fits. Best: smallest that fits. Worst: largest. Next: first fit from the last place.
- Compaction needs execution-time binding.
- $k$ processes in memory: at most $k+1$ holes.

## Paging formulas

- Offset = log₂(page size); page bits = LA − offset; frame bits = PA − offset
- PTS = (LAS ÷ page size) × PTE size
- PTE = frame bits + control bits, rounded up to bytes
- Inverted table = number of **frames** × entry size
- Optimal page size $= \sqrt{2Se}$
- Average internal fragmentation = half a page

## Levels

- Bits per level = log₂(page size ÷ PTE size)
- Levels = ⌈page bits ÷ bits per level⌉

## Access time

- No TLB, $n$ levels: $(n+1)m$
- TLB: $c + m + (1-x)\,n\,m$
- TLB and data cache: $c + D + (1-x)\,n\,m$ with $D = k + (1-y)m$
- Segmentation: as one-level paging

## Segmentation

- $d <$ limit → base + $d$; else trap. $d$ = limit is invalid.
- Segmented paging: one page table **per segment**; address s \| p \| d.
- Paged segmentation: the segment table is paged too.

## Don't confuse

- Number of entries (from **logical** address) and entry size (from **physical** address).
- Page table (per process) and inverted table (one per system).
- TLB miss (look in the page table) and page fault (page not in memory).
- Dynamic linking (library) and dynamic loading (routine).
