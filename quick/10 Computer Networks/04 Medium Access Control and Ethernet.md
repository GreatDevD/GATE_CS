---
title: Medium Access Control and Ethernet
---

$a = T_p/T_t$, $G$ = frames of all stations per $T_t$

## Random access

| | Vulnerable time | Throughput $S$ | Maximum |
|---|---|---|---|
| Pure ALOHA | $2T_t$ | $Ge^{-2G}$ | 0.184 at $G = 0.5$ |
| Slotted ALOHA | $T_t$ | $Ge^{-G}$ | 0.368 at $G = 1$ |
| CSMA | $T_p$ | – | – |

- Frames per second $= S/T_t$. Success rate of a frame $= S/G$.
- 1-persistent: keep listening, send at once. Non-persistent: wait a random time. p-persistent: send with probability $p$.

## CSMA/CD

- $T_t \ge 2T_p$, so $L_{min} = 2\,T_p\,B$ (add repeater delays; add jamming bits if given)
- Efficiency $= \dfrac{1}{1+6.44a}$: good for long frames, short cables
- Exactly one of $n$ stations sends: $np(1-p)^{n-1}$, best at $p = 1/n$, limit $1/e$
- Backoff after the $n$-th collision: $K \in [0,\ 2^n-1]$, wait $K \times 2T_p$. Smaller $K$ wins.
- Limits: $K \le 1023$, give up after 16 collisions
- Capture effect: the winner starts again with $n = 1$

## Other access methods

| Method | Efficiency |
|---|---|
| Polling | $T_t/(T_{po}+T_p+T_t)$ |
| TDMA | $T_t/(T_t+T_p)$ |
| Token ring, early | $1/(1+a/N)$ |
| Token ring, delayed | $1/(1+a(1+1/N))$ |

## Ethernet frame

Preamble 7 + SFD 1 | Dest. 6 | Source 6 | Length 2 | Data 46–1500 | CRC 4

- Frame: 64 to 1518 bytes, **without** preamble and SFD. Overhead 18 bytes. Pad short data to 46.
- Bus, CSMA/CD, Manchester. 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps.
- Second hex digit of the MAC address: even = unicast, odd = multicast. All F = broadcast. The source is always unicast.

## Devices

| Device | Layer | Splits collision domain | Splits broadcast domain |
|---|:-:|:-:|:-:|
| Repeater, hub | 1 | No | No |
| Bridge, switch | 2 | Yes | No |
| Router | 3 | Yes | Yes |
| Gateway | All | Yes | Yes |

- Transparent bridge: learn the **source**, look up the **destination**. Unknown: flood. Same port: drop.
- Loops: spanning tree.

## Don't confuse

- Minimum frame size **detects** collisions, it does not prevent them.
- Ethernet: CSMA/CD. Wi-Fi: CSMA/CA with ACK and RTS/CTS.
- A repeater regenerates, an amplifier also amplifies noise.
- One particular station succeeds: $p(1-p)^{n-1}$, without the factor $n$.
