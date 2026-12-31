---
title: Switching and Performance Metrics
---

## Delays

| Delay | Formula | Depends on |
|---|---|---|
| Transmission $t_t$ | $L/B$ | Packet size, bandwidth |
| Propagation $t_p$ | $d/v$ | Distance, signal speed |
| Queuing | – | Load |
| Processing | – | Processor speed |

- Latency = sum of all four.
- Bandwidth = maximum rate. Throughput = real rate, never higher.
- Faster link: only $t_t$ falls. Longer link: only $t_p$ grows.

## Total time over $k$ links ($k-1$ routers)

| Switching | Time |
|---|---|
| Circuit | $\text{setup} + \dfrac{M}{B} + k\,t_p$ (+ teardown) |
| Packet, $n$ packets | $(k+n-1)\,t_t + k\,t_p$ |
| Message | $k\left(\dfrac{M}{B} + t_p\right)$ |

- Processing time at each router: add $(k-1)\,t_{pr}$.
- Links with different speeds: $\sum t_{t,i} + (n-1)\max t_{t,i} + \sum t_{p,i}$
- Best data size per packet: $p = \sqrt{\dfrac{Mh}{k-1}}$, packet $= p + h$
- Packet beats circuit (no headers) when setup $> (k-1)\,L/B$
- Bits on a link $= B \times t_p$
- TDM with $n$ slots: each circuit gets $B/n$

## Switching types

| | Circuit | Virtual circuit | Datagram |
|---|---|---|---|
| Setup | Yes | Yes | No |
| Path | Reserved | Same for all | Any |
| Order | Yes | Yes | No |
| Reservation | Always | Optional | Never |
| Label in data phase | None | VCI (local) | Full address |
| Delay | Constant | Varies | Varies |
| Layer | Physical | Data link | Network |
| Example | Telephone | ATM | Internet |

- End-to-end address: circuit and VC in setup and teardown, datagram in every packet.
- Router fails: circuits and VCs through it break, datagrams take another path.

## Don't confuse

- $k$ = links, not routers.
- $t_p$ is counted once per link, not per packet.
- Never $n \times k \times t_t$: the links work in parallel.
- Bytes × 8 = bits. Add the header to every packet.
- VCI changes on each link. A destination address does not.
- A VC keeps the order but may still have queuing delay.

## Background (outside the 2027 syllabus)

- Nyquist, no noise: $2B\log_2 L$. Shannon, with noise: $B\log_2(1+\text{SNR})$. $B$ in Hz.
- $\text{SNR}_{dB} = 10\log_{10}\text{SNR}$
- Manchester: 1 = low to high, 0 = high to low. Differential: 0 = transition at the start of the bit.
- Baseband: digital, TDM, LAN. Broadband: analog, FDM, WAN.
