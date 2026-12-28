---
title: IO Interface
---

## Interface

- Needed because of different nature, speed and data format, and to control devices.
- Interface = hardware + device driver.
- I/O interface → DMA controller → I/O processor (executes I/O instructions).

| | Memory mapped | Isolated (I/O mapped) |
|---|---|---|
| Decided by | Address | Control signals |
| Device address | Taken from memory | Separate |
| Instructions | All memory instructions | IN, OUT |

## Serial frame

- Bits per character = start + data + parity + stop
- Characters/s = bit rate / bits per character
- Efficiency = data bits / bits per character

## Three modes

| | Programmed | Interrupt | DMA |
|---|---|---|---|
| Ready check | CPU polls | Device informs | Device informs DMAC |
| Data moved by | CPU | CPU | DMAC |
| Time | status + transfer | overhead + service | see below |

## Interrupts

**Order:** finish instruction → push PSW, PC → load ISR address → run ISR → restore.

- Vectored: device sends the ISR vector. Faster start.
- Non-vectored: CPU runs a default routine to find the ISR.
- Maskable can be rejected. Non-maskable is always accepted.
- Internal: page fault. External: device.
- Daisy chain: INTA passes from device to device. The first device has the highest priority. No polling.

## DMA

**Signals:** DMAR → HOLD (BUSR) → HLDA (BUSG) → DMA ACK → transfer. Address +1, count −1, stop at 0.

| Mode | CPU blocked |
|---|---|
| Burst | Whole block |
| Cycle stealing | 1 cycle per word |
| Interleaving | 0% |

- Blocked = $T_T/(T_P+T_T)$ if the device waits during the transfer
- Blocked = $T_T/T_P$ if the device keeps preparing (disk)
- Rate = clock × stolen fraction × bits per cycle
- Transfers = ⌈file / ($2^n$ × unit)⌉ for an $n$-bit count register
- CPU fraction = events per second × time per event

## Don't confuse

- Interrupt waits for the end of the **instruction**; DMA waits for the end of the **bus cycle**.
- Polling rate (fixed) and event rate (interrupts).
- K = 1000 in rates, 1024 in sizes. Bits and bytes.

## Disk (background)

- Capacity = surfaces × tracks × sectors × bytes. Surfaces = 2 × platters.
- Cylinders = tracks per surface.
- Access = seek + half rotation + rotation/sectors + extra
- Sequential: seek + delay + $P$ × transfer. Random: $P$ × (all three).
- Sector number = $D \times N_D + S \times N_P + T$, with $N_D$ = surfaces × sectors per track, $N_P$ = sectors per track.
