---
title: TCP
---

## Sliding window

$a = t_p/t_t$, $\quad \eta = \min\left(1, \dfrac{W}{1+2a}\right)$

Throughput $= \eta B$. Full use of the link: $W \ge 1 + 2a$.

| | S&W ARQ | GBN | SR |
|---|:-:|:-:|:-:|
| Sender window | 1 | N | N |
| Receiver window | 1 | 1 | N |
| Numbers | 2 | N + 1 | 2N |
| Max. window, $m$ bits | – | $2^m-1$ | $2^{m-1}$ |
| ACK | Single | Cumulative | Single, NAK |
| Repeat | 1 frame | Window | 1 frame |

- **Bits:** $(1+2a) \times$ utilization → round up = $W$ → $W+1$ or $2W$ → $\lceil\log_2\rceil$
- Error probability $p$: $n/(1-p)$ transmissions for $n$ packets.
- Size of the ACK given? Add $t_{ack}$ to the total time.

## TCP segment

- Header 20 to 60 bytes, HLEN × 4. Seq and ack 32 bits, window 16 bits.
- seq = first data byte. ack = **next byte expected**.
- SYN and FIN use **one** number each, a pure ACK none.
- Open: SYN (x) → SYN+ACK (y, x+1) → ACK (x+1, y+1)
- Close: FIN, ACK, FIN, ACK. Then TIME-WAIT = 2 MSL.
- Client: FIN-WAIT-1, FIN-WAIT-2, TIME-WAIT. Server: CLOSE-WAIT, LAST-ACK.

**Wrap-around** ($B$ in bytes/s): $T = 2^{32}/B$. No overlap if $2^m > B \times \text{MSL}$.

## Flow and congestion control

$$\text{swnd} = \min(\text{rwnd}, \text{cwnd})$$

- rwnd = buffer − bytes not yet read
- Throughput = swnd / RTT, at most $B$. Window scale: up to $65535 \times 2^{14}$.

| Phase | cwnd |
|---|---|
| Slow start (to ssthresh) | +1 MSS per ACK, **double** per RTT |
| Congestion avoidance | **+1 MSS** per RTT |

| Event | ssthresh | cwnd |
|---|:-:|:-:|
| Timeout | cwnd/2 | **1 MSS** |
| 3 duplicate ACKs | cwnd/2 | **ssthresh** |

Example, timeout at 16: 1, 2, 4, 8, 9, …, 16 = **11 RTTs**.

## Timers

| Timer | For |
|---|---|
| Retransmission | Lost segments |
| Persistence | Window 0, probe with 1 byte |
| TIME-WAIT | Last ACK, old segments |
| Keep alive | Idle connections |

- Basic: RTT $= \alpha R + (1-\alpha)M$, TO = 2 RTT
- Jacobson: $D = \alpha D + (1-\alpha)|M - R|$ with the **old** $R$, TO = RTT + 4D
- Karn: ignore the RTT of repeated segments, double the TO.

## Traps

- Sequence numbers count bytes, not bits.
- cwnd stops at ssthresh, it does not jump over it.
- ssthresh is half of cwnd, not half of the old ssthresh.
- 3 duplicates = 4 equal ACKs.
- "After k RTTs" is transmission number k + 1.
