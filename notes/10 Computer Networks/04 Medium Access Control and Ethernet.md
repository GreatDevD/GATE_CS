---
title: Medium Access Control and Ethernet
---

When many stations share one channel, somebody must decide who may send. This topic covers the access methods, then Ethernet and the devices that connect LANs. **The exam asks mostly for the minimum frame size of CSMA/CD, ALOHA throughput and backoff probability.**

$T_t$ is the transmission time of a frame, $T_p$ the maximum propagation time between two stations, and $a = T_p / T_t$.

## Why medium access control?

On a **dedicated** link only one sender uses the wire. On a **shared** channel, such as a radio channel or an old Ethernet cable, two frames sent at the same time are destroyed. This is a **collision**. **Medium access control (MAC)** resolves multiple access.

<svg viewBox="0 0 340 186" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="90" y="4" width="160" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.675" text-anchor="middle" font-size="10.5" fill="#111">Multiple access protocol</text>
<polyline points="170,28 170,38 55,38 55,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="55,49 51,42 59,42" fill="#1a5fb4"/>
<rect x="4" y="50" width="102" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="55.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">Random access</text>
<rect x="22" y="82" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="64.0" y="95.5" text-anchor="middle" font-size="10" fill="#111">ALOHA</text><polyline points="12,74 12,92 22,92" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="22" y="108" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="64.0" y="121.5" text-anchor="middle" font-size="10" fill="#111">CSMA</text><polyline points="12,74 12,118 22,118" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="22" y="134" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="64.0" y="147.5" text-anchor="middle" font-size="10" fill="#111">CSMA/CD</text><polyline points="12,74 12,144 22,144" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="22" y="160" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="64.0" y="173.5" text-anchor="middle" font-size="10" fill="#111">CSMA/CA</text><polyline points="12,74 12,170 22,170" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="170,28 170,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170,49 166,42 174,42" fill="#1a5fb4"/>
<rect x="119" y="50" width="102" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">Controlled</text>
<rect x="137" y="82" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="179.0" y="95.5" text-anchor="middle" font-size="10" fill="#111">Reservation</text><polyline points="127,74 127,92 137,92" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="137" y="108" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="179.0" y="121.5" text-anchor="middle" font-size="10" fill="#111">Polling</text><polyline points="127,74 127,118 137,118" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="137" y="134" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="179.0" y="147.5" text-anchor="middle" font-size="10" fill="#111">Token passing</text><polyline points="127,74 127,144 137,144" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="170,28 170,38 285,38 285,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="285,49 281,42 289,42" fill="#1a5fb4"/>
<rect x="234" y="50" width="102" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="285.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">Channelization</text>
<rect x="252" y="82" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="294.0" y="95.5" text-anchor="middle" font-size="10" fill="#111">TDMA</text><polyline points="242,74 242,92 252,92" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="252" y="108" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="294.0" y="121.5" text-anchor="middle" font-size="10" fill="#111">FDMA</text><polyline points="242,74 242,118 252,118" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="252" y="134" width="84" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="294.0" y="147.5" text-anchor="middle" font-size="10" fill="#111">CDMA</text><polyline points="242,74 242,144 252,144" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

## Random access

- Every station has the same right to the medium. No station controls another one.
- There is no fixed time for sending, therefore the name "random".
- So **collisions** are possible.

The **vulnerable time** is the time in which another frame can collide with ours.

### Pure ALOHA

ALOHA was designed for radio, but works on any shared medium.

1. A station sends **whenever** it has data.
2. It waits for an acknowledgement.
3. If no acknowledgement comes before the timeout, it waits a random time and sends again.

<svg viewBox="0 0 340 120" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="20" y="14" width="92" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="66.0" y="29.325" text-anchor="middle" font-size="9.5" fill="#111">frame before</text>
<rect x="108" y="48" width="92" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="154.0" y="63.5" text-anchor="middle" font-size="10" fill="#111">our frame</text>
<rect x="196" y="14" width="92" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="242.0" y="29.325" text-anchor="middle" font-size="9.5" fill="#111">frame after</text>
<polyline points="108,8 108,84" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="200,8 200,84" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="10,84 330,84" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,84 323,80 323,88" fill="#1a5fb4"/>
<text x="326" y="98" text-anchor="middle" font-size="9.5" fill="#111">time</text>
<polyline points="18,100 106,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="106,100 99,96 99,104" fill="#1a5fb4"/><polygon points="18,100 25,96 25,104" fill="#1a5fb4"/>
<text x="62" y="114" text-anchor="middle" font-size="10" fill="#111">Tt</text>
<polyline points="110,100 198,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="198,100 191,96 191,104" fill="#1a5fb4"/><polygon points="110,100 117,96 117,104" fill="#1a5fb4"/>
<text x="154" y="114" text-anchor="middle" font-size="10" fill="#111">Tt</text>
</g>
</svg>

Our frame collides with any frame that starts within $T_t$ before it or $T_t$ after its start:

$$\text{Vulnerable time} = 2\,T_t$$

Let $G$ be the average number of frames generated by **all** stations in one $T_t$ (new and repeated frames).

$$S = G\,e^{-2G}$$

The maximum is $S = \dfrac{1}{2e} = 0.184$ at $G = \dfrac12$, that is one frame in every $2T_t$. The best use of the channel is only **18.4%**.

### Slotted ALOHA

Time is divided into slots of length $T_t$. A station may start **only at the beginning of a slot**. If it misses the start, it waits for the next slot.

<svg viewBox="0 0 340 92" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="30,10 30,66" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="115,10 115,66" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="200,10 200,66" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="285,10 285,66" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4 3"/>
<rect x="31" y="28" width="83" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="72.5" y="42.5" text-anchor="middle" font-size="10" fill="#111">allowed</text>
<rect x="158" y="28" width="84" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="200.0" y="42.5" text-anchor="middle" font-size="10" fill="#111">not allowed</text>
<polyline points="14,66 330,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,66 323,62 323,70" fill="#1a5fb4"/>
<text x="72" y="82" text-anchor="middle" font-size="10" fill="#111">Tt</text>
<text x="157" y="82" text-anchor="middle" font-size="10" fill="#111">Tt</text>
<text x="242" y="82" text-anchor="middle" font-size="10" fill="#111">Tt</text>
</g>
</svg>

$$\text{Vulnerable time} = T_t$$

$$S = G\,e^{-G}$$

The maximum is $S = \dfrac{1}{e} = 0.368$ at $G = 1$, so **36.8%**.

<svg viewBox="0 0 340 172" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="36,140 334,140" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="334,140 327,136 327,144" fill="#1a5fb4"/>
<polyline points="36,140 36,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="36,12 32,19 40,19" fill="#1a5fb4"/>
<path d="M36.0 140.0 L40.7 125.7 L45.4 112.9 L50.1 101.3 L54.8 90.9 L59.5 81.6 L64.2 73.3 L68.9 66.0 L73.6 59.6 L78.3 53.9 L83.0 49.0 L87.7 44.8 L92.4 41.2 L97.1 38.2 L101.8 35.7 L106.5 33.7 L111.2 32.2 L115.9 31.0 L120.6 30.2 L125.3 29.8 L130.0 29.6 L134.7 29.8 L139.4 30.2 L144.1 30.8 L148.8 31.6 L153.5 32.6 L158.2 33.7 L162.9 35.0 L167.6 36.4 L172.3 38.0 L177.0 39.6 L181.7 41.3 L186.4 43.1 L191.1 44.9 L195.8 46.8 L200.5 48.8 L205.2 50.7 L209.9 52.7 L214.6 54.7 L219.3 56.8 L224.0 58.8 L228.7 60.8 L233.4 62.9 L238.1 64.9 L242.8 66.9 L247.5 68.9 L252.2 70.8 L256.9 72.8 L261.6 74.7 L266.3 76.6 L271.0 78.4 L275.7 80.3 L280.4 82.1 L285.1 83.8 L289.8 85.6 L294.5 87.3 L299.2 88.9 L303.9 90.5 L308.6 92.1 L313.3 93.7 L318.0 95.2" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<path d="M36.0 140.0 L40.7 126.4 L45.4 115.4 L50.1 106.7 L54.8 99.8 L59.5 94.5 L64.2 90.6 L68.9 87.9 L73.6 86.1 L78.3 85.1 L83.0 84.8 L87.7 85.1 L92.4 85.8 L97.1 86.9 L101.8 88.2 L106.5 89.8 L111.2 91.5 L115.9 93.4 L120.6 95.4 L125.3 97.4 L130.0 99.4 L134.7 101.4 L139.4 103.4 L144.1 105.4 L148.8 107.3 L153.5 109.2 L158.2 111.0 L162.9 112.8 L167.6 114.5 L172.3 116.1 L177.0 117.6 L181.7 119.1 L186.4 120.4 L191.1 121.7 L195.8 123.0 L200.5 124.1 L205.2 125.2 L209.9 126.3 L214.6 127.2 L219.3 128.2 L224.0 129.0 L228.7 129.8 L233.4 130.6 L238.1 131.2 L242.8 131.9 L247.5 132.5 L252.2 133.1 L256.9 133.6 L261.6 134.1 L266.3 134.5 L271.0 134.9 L275.7 135.3 L280.4 135.7 L285.1 136.0 L289.8 136.3 L294.5 136.6 L299.2 136.9 L303.9 137.1 L308.6 137.4 L313.3 137.6 L318.0 137.8" fill="none" stroke="#c0392b" stroke-width="2"/>
<polyline points="130,140 130,29.60000000000001" fill="none" stroke="#888" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="83.0,140 83.0,84.80000000000001" fill="none" stroke="#888" stroke-width="1" stroke-dasharray="4 3"/>
<text x="134" y="23.60000000000001" text-anchor="start" font-size="10" fill="#1a5fb4">slotted: 0.368</text>
<text x="210" y="120.80000000000001" text-anchor="start" font-size="10" fill="#c0392b">pure: max 0.184</text>
<text x="83.0" y="154" text-anchor="middle" font-size="10" fill="#111">0.5</text>
<text x="130" y="154" text-anchor="middle" font-size="10" fill="#111">1</text>
<text x="224" y="154" text-anchor="middle" font-size="10" fill="#111">2</text>
<text x="318" y="154" text-anchor="middle" font-size="10" fill="#111">3</text>
<text x="300" y="168" text-anchor="middle" font-size="10" fill="#111">G (load)</text>
<text x="30" y="20" text-anchor="end" font-size="11" fill="#111">S</text>
</g>
</svg>

| | Pure ALOHA | Slotted ALOHA |
|---|---|---|
| Start | At any time | At the start of a slot |
| Vulnerable time | $2T_t$ | $T_t$ |
| Throughput $S$ | $G\,e^{-2G}$ | $G\,e^{-G}$ |
| Maximum | 0.184 at $G = 0.5$ | 0.368 at $G = 1$ |

> [!WARNING]
> $S$ is the number of successful frames **per $T_t$**, not a fraction of the generated frames.
> - Successful frames per second $= S / T_t$
> - Fraction of the sent frames that succeed $= S/G$

### CSMA: sense before transmit

**Carrier sense multiple access:** a station listens first and sends only if the channel is idle. This lowers the chance of a collision, but does not remove it, because the signal needs time to travel.

<svg viewBox="0 0 340 120" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="40" cy="16" r="12" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="40" y="20" text-anchor="middle" font-size="11" fill="#111">A</text>
<circle cx="120" cy="16" r="12" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="120" y="20" text-anchor="middle" font-size="11" fill="#111">B</text>
<circle cx="200" cy="16" r="12" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="200" y="20" text-anchor="middle" font-size="11" fill="#111">C</text>
<circle cx="280" cy="16" r="12" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="280" y="20" text-anchor="middle" font-size="11" fill="#111">D</text>
<polyline points="40,28 40,94" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="120,28 120,94" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="200,28 200,94" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="280,28 280,94" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="40,44 280,84" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<polyline points="40,44 280,44" fill="none" stroke="#888" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="296,46 296,82" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="296,82 292,75 300,75" fill="#1a5fb4"/><polygon points="296,46 292,53 300,53" fill="#1a5fb4"/>
<text x="301" y="68" text-anchor="start" font-size="10" fill="#111">Tp</text>
<text x="160" y="110" text-anchor="middle" font-size="9.5" fill="#111">B and C hear A only when the signal arrives</text>
</g>
</svg>

$$\text{Vulnerable time} = T_p$$

**What does a station do when the channel is idle or busy?**

| Method | Idle | Busy |
|---|---|---|
| **1-persistent** | Send at once | Keep sensing, send as soon as it is idle |
| **Non-persistent** | Send at once | Wait a **random** time, then sense again |
| **p-persistent** (slotted) | Send with probability $p$, wait for the next slot with $q = 1-p$ | Keep sensing until idle |

- 1-persistent: two waiting stations always collide. Ethernet uses it.
- Non-persistent: fewer collisions, but the channel may stay idle.
- p-persistent: in the next slot the station senses again and repeats the choice.

### CSMA/CD: collision detection

A station also listens **while** it sends. If it notices a collision, it stops, sends a **jamming signal** and tries again later. Each station senses the channel only at its own point of the cable.

<svg viewBox="0 0 340 190" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="40" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">A</text>
<text x="280" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">B</text>
<polyline points="40,18 40,182" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="280,18 280,182" fill="none" stroke="#888" stroke-width="1.5"/>
<polygon points="40,28 280,88 280,118 40,118" fill="#fff3cd" opacity="0.0"/>
<polyline points="40,28 280,92" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<polyline points="280,84 40,148" fill="none" stroke="#c0392b" stroke-width="2"/>
<text x="34" y="31" text-anchor="end" font-size="10" fill="#111">0</text>

<text x="4" y="151" text-anchor="start" font-size="9.5" fill="#111">≈ 2Tp</text>
<text x="150" y="46" text-anchor="middle" font-size="9.5" fill="#1a5fb4">frame of A</text>
<text x="160" y="136" text-anchor="middle" font-size="9.5" fill="#c0392b">signal of B</text>
<text x="276" y="78" text-anchor="end" font-size="9.5" fill="#111">B starts</text>
<text x="276" y="104" text-anchor="end" font-size="9.5" fill="#c0392b">collision</text>
<polyline points="52,32 52,144" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="52,144 48,137 56,137" fill="#1a5fb4"/><polygon points="52,32 48,39 56,39" fill="#1a5fb4"/>
<text x="58" y="90" text-anchor="start" font-size="9.5" fill="#111">A must still</text>
<text x="58" y="102" text-anchor="start" font-size="9.5" fill="#111">be sending</text>
<text x="48" y="170" text-anchor="start" font-size="9.5" fill="#111">A sees the collision</text>
</g>
</svg>

Worst case: B, at the far end, starts just before the signal of A arrives. The signal of the collision needs another $T_p$ to come back. A can notice it only if A is **still sending** then:

$$T_t \ge 2\,T_p$$

$$L_{min} = 2 \times T_p \times B$$

> [!IMPORTANT]
> The minimum frame size does not **prevent** collisions. It makes sure that the sender **detects** every collision.

- If the bandwidth grows and the cable stays the same, the minimum frame grows in proportion.
- If a question gives the delay of repeaters, add it to $T_p$ in each direction.
- If a question gives a jamming signal, add its bits to the minimum frame. This is how GATE 2005 counted.

**Efficiency**

$$\eta = \frac{T_t}{c \cdot 2T_p + T_p + T_t}$$

$c$ is the average number of contention slots, each $2T_p$ long. With $n$ stations that send with probability $p$ in a slot:

$$P(\text{success}) = \binom{n}{1} p\,(1-p)^{n-1}$$

This is largest for $p = 1/n$:

$$P_{max} = \left(1 - \frac1n\right)^{n-1} \to \frac1e$$

for large $n$. So on average $1/P_{max} = e$ slots are needed. With $c = e$ and $2e + 1 = 6.44$:

$$\eta = \frac{1}{1 + 6.44\,a}$$

Efficiency is high for **long frames** and **short cables** (small $a$).

### Backoff after a collision

After the $n$-th collision of the same frame, a station chooses a random $K$ from $0$ to $2^n - 1$ and waits

$$\text{Backoff time} = K \times \text{slot time}$$

One slot time is one round trip time, $2T_p$.

<svg viewBox="0 0 340 66" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="40" cy="30" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="40" y="34" text-anchor="middle" font-size="11" fill="#111">A</text>
<circle cx="300" cy="30" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="300" y="34" text-anchor="middle" font-size="11" fill="#111">B</text>
<polyline points="56,30 150,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="150,30 143,26 143,34" fill="#1a5fb4"/>
<polyline points="284,30 190,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="190,30 197,26 197,34" fill="#1a5fb4"/>
<text x="170" y="34" text-anchor="middle" font-size="14" fill="#c0392b">✕</text>
<text x="40" y="60" text-anchor="middle" font-size="10" fill="#111">K = 0 or 1</text>
<text x="300" y="60" text-anchor="middle" font-size="10" fill="#111">K = 0 or 1</text>
</g>
</svg>

After the first collision:

| $K_A$ | $K_B$ | Result |
|:-:|:-:|---|
| 0 | 0 | Collision again |
| 0 | 1 | A wins |
| 1 | 0 | B wins |
| 1 | 1 | Collision again |

The smaller $K$ wins, because this station starts earlier, and the other one then finds the channel busy.

- The range of waiting times grows exponentially, and the probability of a new collision falls exponentially.
- **Capture effect:** a station that wins once is likely to win again. Its counter $n$ starts at 1 for the new frame, while the loser chooses from a larger range.

## Controlled access

A station sends only when it is authorised, so there are **no collisions**.

### Polling

A central **controller** asks the stations in turn. The station that is asked may send one frame. All data goes through the controller.

<svg viewBox="0 0 340 74" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="16" y="16" width="30" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="31.0" y="31.325" text-anchor="middle" font-size="9.5" fill="#111">Tpo</text>
<rect x="46" y="16" width="68" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="80.0" y="31.5" text-anchor="middle" font-size="10" fill="#111">Tt + Tp</text>
<rect x="114" y="16" width="30" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="129.0" y="31.325" text-anchor="middle" font-size="9.5" fill="#111">Tpo</text>
<rect x="144" y="16" width="68" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="178.0" y="31.5" text-anchor="middle" font-size="10" fill="#111">Tt + Tp</text>
<rect x="212" y="16" width="30" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="227.0" y="31.325" text-anchor="middle" font-size="9.5" fill="#111">Tpo</text>
<rect x="242" y="16" width="68" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="276.0" y="31.5" text-anchor="middle" font-size="10" fill="#111">Tt + Tp</text>
<polyline points="10,48 330,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,48 323,44 323,52" fill="#1a5fb4"/>
<text x="326" y="62" text-anchor="middle" font-size="9.5" fill="#111">time</text>
<text x="120" y="68" text-anchor="middle" font-size="9.5" fill="#111">poll, then data</text>
</g>
</svg>

$$\eta = \frac{T_t}{T_{po} + T_p + T_t}$$

$T_{po}$ is the time for polling. Disadvantages: the polling messages are overhead, and everything depends on the controller.

### Reservation

Time is divided into intervals. Each interval starts with a **reservation frame** that has one small slot per station. A station that wants to send sets its slot to 1. The data frames follow.

<svg viewBox="0 0 340 76" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="10" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="19.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">1</text>
<rect x="28" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<rect x="46" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="55.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">1</text>
<rect x="64" y="24" width="56" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="92.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">Station 1</text>
<rect x="120" y="24" width="56" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="148.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">Station 3</text>
<rect x="176" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="185.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">1</text>
<rect x="194" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="203.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<rect x="212" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="221.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<rect x="230" y="24" width="56" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="258.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">Station 1</text>
<rect x="286" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="295.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<rect x="304" y="24" width="18" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="313.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<rect x="322" y="24" width="16" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="330.0" y="39.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<text x="19" y="18" text-anchor="middle" font-size="9" fill="#111">1</text>
<text x="37" y="18" text-anchor="middle" font-size="9" fill="#111">2</text>
<text x="55" y="18" text-anchor="middle" font-size="9" fill="#111">3</text>
<text x="185" y="18" text-anchor="middle" font-size="9" fill="#111">1</text>
<text x="203" y="18" text-anchor="middle" font-size="9" fill="#111">2</text>
<text x="221" y="18" text-anchor="middle" font-size="9" fill="#111">3</text>
<text x="295" y="18" text-anchor="middle" font-size="9" fill="#111">1</text>
<text x="313" y="18" text-anchor="middle" font-size="9" fill="#111">2</text>
<text x="330" y="18" text-anchor="middle" font-size="9" fill="#111">3</text>
<polyline points="10,58 330,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,58 323,54 323,62" fill="#1a5fb4"/>
<text x="170" y="72" text-anchor="middle" font-size="9.5" fill="#111">time (first interval on the left)</text>
</g>
</svg>

First interval: stations 1 and 3 reserved. Second interval: only station 1. Third: nobody.

### Token passing

The stations form a **ring**. A special frame, the **token**, travels around. Only the station that holds the token may send. If it has no frame, it passes the token on at once.

<svg viewBox="0 0 340 128" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M170 20 Q262 20 270 64 Q262 108 170 108 Q78 108 70 64 Q78 20 170 20" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<rect x="154" y="8" width="32" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="23.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="254" y="52" width="32" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="270.0" y="67.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<rect x="154" y="96" width="32" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="111.85" text-anchor="middle" font-size="11" fill="#111">C</text>
<rect x="54" y="52" width="32" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="67.85" text-anchor="middle" font-size="11" fill="#111">D</text>
<rect x="196" y="30" width="46" height="18" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="219.0" y="42.325" text-anchor="middle" font-size="9.5" fill="#111">token</text>
<polygon points="250,40 246,33 254,33" fill="#1a5fb4"/>
<polygon points="92,90 88,97 96,97" fill="#1a5fb4"/>
<text x="170" y="68" text-anchor="middle" font-size="9.5" fill="#111">one direction</text>
</g>
</svg>

| Method | The token is released | Efficiency |
|---|---|---|
| Early token reinsertion | Right after sending the frame | $\dfrac{1}{1 + a/N}$ |
| Delayed token reinsertion | After the frame has come back | $\dfrac{1}{1 + a\left(1 + \frac1N\right)}$ |

$N$ is the number of stations, and here $T_p$ is the propagation time around the **whole ring**.

## Channelization

The bandwidth of the link is shared in time, in frequency or by code.

**TDMA:** time is divided into fixed slots, given to the stations in **round robin** order.

<svg viewBox="0 0 340 96" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="26,76 26,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="26,10 22,17 30,17" fill="#1a5fb4"/>
<polyline points="26,76 330,76" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,76 323,72 323,80" fill="#1a5fb4"/>
<text x="30" y="16" text-anchor="start" font-size="9.5" fill="#111">frequency</text>
<rect x="26" y="28" width="40" height="48" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="46.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="66" y="28" width="40" height="48" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="86.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<rect x="106" y="28" width="40" height="48" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="126.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">C</text>
<rect x="146" y="28" width="40" height="48" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="166.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="186" y="28" width="40" height="48" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="206.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<rect x="226" y="28" width="40" height="48" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="246.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">C</text>
<rect x="266" y="28" width="40" height="48" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="286.0" y="55.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<text x="320" y="90" text-anchor="middle" font-size="9.5" fill="#111">time</text>
</g>
</svg>

$$\eta = \frac{T_t}{T_t + T_p}$$

Disadvantage: the slot is lost if its station has nothing to send.

**FDMA:** the bandwidth is divided into bands, separated by **guard bands**. Each station has its own band all the time.

<svg viewBox="0 0 340 104" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="26,84 26,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="26,10 22,17 30,17" fill="#1a5fb4"/>
<polyline points="26,84 330,84" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,84 323,80 323,88" fill="#1a5fb4"/>
<text x="30" y="16" text-anchor="start" font-size="9.5" fill="#111">frequency</text>
<rect x="26" y="24" width="270" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="161.0" y="35.5" text-anchor="middle" font-size="10" fill="#111">station C</text>
<rect x="26" y="44" width="270" height="16" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="161.0" y="55.5" text-anchor="middle" font-size="10" fill="#111">station B</text>
<rect x="26" y="64" width="270" height="16" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="161.0" y="75.5" text-anchor="middle" font-size="10" fill="#111">station A</text>
<text x="318" y="98" text-anchor="middle" font-size="9.5" fill="#111">time</text>
<text x="170" y="98" text-anchor="middle" font-size="9.5" fill="#111">guard bands between the channels</text>
</g>
</svg>

**CDMA:** all stations send at the same time in the same band. Each one uses its own code, and the codes are orthogonal, so the receiver can separate them.

## Ethernet (IEEE 802.3)

Ethernet is the standard technology for **wired LANs**. Standard Ethernet uses:

- **Topology:** bus
- **Access method:** CSMA/CD (1-persistent)
- **Encoding:** Manchester

| Name | Data rate |
|---|---|
| Standard Ethernet | 10 Mbps |
| Fast Ethernet | 100 Mbps |
| Gigabit Ethernet | 1 Gbps |
| Ten-Gigabit Ethernet | 10 Gbps |

### Frame format

<svg viewBox="0 0 340 92" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="14" width="50" height="30" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="33.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">Preamble</text>
<text x="33.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">7</text>
<rect x="58" y="14" width="28" height="30" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="72.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">SFD</text>
<text x="72.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">1</text>
<rect x="86" y="14" width="44" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="108.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">Dest.</text>
<text x="108.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">6</text>
<rect x="130" y="14" width="44" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="152.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">Source</text>
<text x="152.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">6</text>
<rect x="174" y="14" width="30" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="189.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">Len</text>
<text x="189.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">2</text>
<rect x="204" y="14" width="88" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="248.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">Data + pad</text>
<text x="248.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">46–1500</text>
<rect x="292" y="14" width="40" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="312.0" y="32.15" text-anchor="middle" font-size="9" fill="#111">CRC</text>
<text x="312.0" y="58" text-anchor="middle" font-size="9.5" fill="#111">4</text>
<polyline points="86,66 86,72 332,72 332,66" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="209" y="86" text-anchor="middle" font-size="10" fill="#111">64 to 1518 bytes</text>
<text x="44" y="72" text-anchor="middle" font-size="9.5" fill="#111">bytes</text>
</g>
</svg>

| Field | Bytes | Use |
|---|:-:|---|
| Preamble | 7 | Alternating 1s and 0s; synchronises the receiver; added at the physical layer |
| SFD | 1 | 10101011; the last two bits 11 say that the destination address comes next |
| Destination address | 6 | MAC address of the receiver |
| Source address | 6 | MAC address of the sender |
| Length | 2 | Number of bytes in the data field |
| Data | 46–1500 | Payload; shorter data is **padded** to 46 |
| CRC | 4 | Error detection |

- Minimum frame: $6+6+2+46+4 =$ **64 bytes**
- Maximum frame: $6+6+2+1500+4 =$ **1518 bytes**

> [!IMPORTANT]
> Preamble and SFD are **not** counted in 64 and 1518. The header and trailer that count are $6+6+2+4 = 18$ bytes.

The length field could hold up to $2^{16}-1 = 65535$, but the data may have at most 1500 bytes.

### MAC addresses

Each station has a **network interface card (NIC)** with its own 6-byte (48-bit) physical address, written in hexadecimal with colons.

<svg viewBox="0 0 340 72" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="8" width="46" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="31.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">09</text>
<rect x="63" y="8" width="46" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="86.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">02</text>
<rect x="118" y="8" width="46" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="141.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">02</text>
<rect x="173" y="8" width="46" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="196.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">03</text>
<rect x="228" y="8" width="46" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="251.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">04</text>
<rect x="283" y="8" width="46" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="306.0" y="24.85" text-anchor="middle" font-size="11" fill="#111">05</text>
<text x="58" y="26" text-anchor="middle" font-size="13" fill="#111">:</text>
<text x="113" y="26" text-anchor="middle" font-size="13" fill="#111">:</text>
<text x="168" y="26" text-anchor="middle" font-size="13" fill="#111">:</text>
<text x="223" y="26" text-anchor="middle" font-size="13" fill="#111">:</text>
<text x="278" y="26" text-anchor="middle" font-size="13" fill="#111">:</text>
<polyline points="40,56 40,36" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="40,36 36,43 44,43" fill="#1a5fb4"/>
<text x="50" y="60" text-anchor="start" font-size="10" fill="#111">09 = 0000 1001: last bit 1, so multicast</text>
</g>
</svg>

| Type | Rule |
|---|---|
| Unicast | Last bit of the **first byte** is 0 |
| Multicast | Last bit of the first byte is 1 |
| Broadcast | All 48 bits are 1: FF:FF:FF:FF:FF:FF (a special multicast) |

- The **source** address is always unicast.
- The **destination** may be any of the three.

> [!TIP]
> Look at the **second hex digit** only. Even (0, 2, 4, 6, 8, A, C, E) = unicast. Odd = multicast.

## Connecting devices

| Device | Layers | Decides by | Splits collision domains | Splits broadcast domains |
|---|---|---|:-:|:-:|
| Repeater, active hub | 1 | Nothing | No | No |
| Bridge, layer-2 switch | 1, 2 | MAC address | Yes | No |
| Router, layer-3 switch | 1, 2, 3 | IP address | Yes | Yes |
| Gateway | All | Application data | Yes | Yes |

A **collision domain** is the part of a network in which two frames can collide. A **broadcast domain** is the part that a broadcast frame reaches.

### Repeater and hub

<svg viewBox="0 0 340 74" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="10" width="96" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
<rect x="130" y="20" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="36.675" text-anchor="middle" font-size="10.5" fill="#111">Repeater</text>
<rect x="238" y="10" width="96" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
<polyline points="102,33 129,33" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="129,33 122,29 122,37" fill="#1a5fb4"/>
<polyline points="210,33 237,33" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="237,33 230,29 230,37" fill="#1a5fb4"/>
<path d="M12 50 V22 H24 V50 H36 V28 H48 V50 H60 V36 H72 V50 H84 V42 H96" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<path d="M244 50 V20 H256 V50 H268 V20 H280 V50 H292 V20 H304 V50 H316 V20 H328" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<text x="54" y="70" text-anchor="middle" font-size="9.5" fill="#111">weak signal</text>
<text x="286" y="70" text-anchor="middle" font-size="9.5" fill="#111">new signal</text>
</g>
</svg>

- A repeater receives a weak signal and **regenerates** the original bits. It does not amplify the signal.
- It connects two **segments** of one LAN. It cannot join LANs with different protocols.
- It forwards every frame and has no filtering.
- An **active hub** is a repeater with many ports. Hubs can be connected in levels.

### Bridge

<svg viewBox="0 0 340 112" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="40" y="24" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Host A</text>
<text x="300" y="24" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Host B</text>
<text x="170" y="14" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Bridge</text>
<rect x="8" y="34" width="64" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40.0" y="48.5" text-anchor="middle" font-size="10" fill="#111">MAC</text>
<rect x="8" y="56" width="64" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="40.0" y="70.5" text-anchor="middle" font-size="10" fill="#111">PHY 1</text>
<rect x="106" y="24" width="128" height="16" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="35.15" text-anchor="middle" font-size="9" fill="#111">forward or drop</text>
<rect x="106" y="40" width="64" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="138.0" y="53.5" text-anchor="middle" font-size="10" fill="#111">MAC</text>
<rect x="170" y="40" width="64" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="202.0" y="53.5" text-anchor="middle" font-size="10" fill="#111">MAC</text>
<rect x="106" y="60" width="64" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="138.0" y="73.5" text-anchor="middle" font-size="10" fill="#111">PHY 1</text>
<rect x="170" y="60" width="64" height="20" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="202.0" y="73.5" text-anchor="middle" font-size="10" fill="#111">PHY 2</text>
<rect x="268" y="34" width="64" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="300.0" y="48.5" text-anchor="middle" font-size="10" fill="#111">MAC</text>
<rect x="268" y="56" width="64" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="300.0" y="70.5" text-anchor="middle" font-size="10" fill="#111">PHY 2</text>
<polyline points="40,78 40,94 138,94 138,81" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="138,81 134,88 142,88" fill="#1a5fb4"/>
<polyline points="202,80 202,94 300,94 300,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="300,79 296,86 304,86" fill="#1a5fb4"/>
<text x="88" y="108" text-anchor="middle" font-size="9.5" fill="#111">LAN 1</text>
<text x="250" y="108" text-anchor="middle" font-size="9.5" fill="#111">LAN 2</text>
</g>
</svg>

- It regenerates the signal and also reads the destination **MAC address**. Then it **forwards or drops** the frame (filtering).
- A **transparent bridge** is invisible to the stations. Nothing must be configured when a bridge is added or removed.

It works by **learning and forwarding**:

1. **Learn:** store the source MAC address and the port on which the frame came.
2. Destination **unknown** or broadcast: send on all ports except the incoming one (**flooding**).
3. Destination known on another port: **forward** only there.
4. Destination known on the same port: **drop**.

**Loops.** A second, redundant bridge between the same LANs makes frames circle.

<svg viewBox="0 0 340 106" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="90" y="8" width="160" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="22.5" text-anchor="middle" font-size="10" fill="#111">LAN 1</text>
<rect x="90" y="74" width="160" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="88.5" text-anchor="middle" font-size="10" fill="#111">LAN 2</text>
<rect x="100" y="40" width="54" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="127.0" y="55.325" text-anchor="middle" font-size="9.5" fill="#111">Bridge 1</text>
<rect x="186" y="40" width="54" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="213.0" y="55.325" text-anchor="middle" font-size="9.5" fill="#111">Bridge 2</text>
<polyline points="127,30 127,40" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="213,30 213,40" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="127,64 127,74" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="213,64 213,74" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="294" y="50" text-anchor="middle" font-size="9.5" fill="#111">frame circles</text>
<text x="294" y="62" text-anchor="middle" font-size="9.5" fill="#111">for ever</text>
</g>
</svg>

Solution: the **spanning tree algorithm** blocks some ports, so that only one path remains between any two LANs.

**Source routing bridge:** the source host chooses the route. The frame contains the addresses of all bridges on the way. The source learns them through special frames.

### Layer-2 switch

A bridge with many ports and better performance. It filters by MAC address, each port is its own collision domain, and the ports have **buffers**.

### Router

- Connects different LANs and WANs.
- Works on layer 3 and forwards packets by the **logical (IP) address**.
- Its routing table is dynamic and is updated by a routing protocol.

<svg viewBox="0 0 340 108" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="36" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="34.0" y="52.85" text-anchor="middle" font-size="11" fill="#111">LAN</text>
<rect x="94" y="36" width="56" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="122.0" y="52.85" text-anchor="middle" font-size="11" fill="#111">Router</text>
<rect x="190" y="36" width="56" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="52.85" text-anchor="middle" font-size="11" fill="#111">Router</text>
<rect x="278" y="36" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="306.0" y="52.85" text-anchor="middle" font-size="11" fill="#111">LAN</text>
<rect x="94" y="78" width="56" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="122.0" y="94.85" text-anchor="middle" font-size="11" fill="#111">LAN</text>
<polyline points="62,49 94,49" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="150,49 190,49" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="246,49 278,49" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="122,62 122,78" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="170" y="40" text-anchor="middle" font-size="9.5" fill="#111">WAN</text>
</g>
</svg>

The packet goes up to the network layer in the router:

<svg viewBox="0 0 340 162" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="38" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Host A</text>
<text x="302" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Host B</text>
<rect x="4" y="18" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="30.15" text-anchor="middle" font-size="9" fill="#111">Application</text>
<rect x="4" y="36" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="48.15" text-anchor="middle" font-size="9" fill="#111">Presentation</text>
<rect x="4" y="54" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="66.15" text-anchor="middle" font-size="9" fill="#111">Session</text>
<rect x="4" y="72" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="84.15" text-anchor="middle" font-size="9" fill="#111">Transport</text>
<rect x="4" y="90" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="38.0" y="102.15" text-anchor="middle" font-size="9" fill="#111">Network</text>
<rect x="4" y="108" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="38.0" y="120.15" text-anchor="middle" font-size="9" fill="#111">Data link</text>
<rect x="4" y="126" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="38.0" y="138.15" text-anchor="middle" font-size="9" fill="#111">Physical</text>
<rect x="268" y="18" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="30.15" text-anchor="middle" font-size="9" fill="#111">Application</text>
<rect x="268" y="36" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="48.15" text-anchor="middle" font-size="9" fill="#111">Presentation</text>
<rect x="268" y="54" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="66.15" text-anchor="middle" font-size="9" fill="#111">Session</text>
<rect x="268" y="72" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="84.15" text-anchor="middle" font-size="9" fill="#111">Transport</text>
<rect x="268" y="90" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="102.15" text-anchor="middle" font-size="9" fill="#111">Network</text>
<rect x="268" y="108" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="120.15" text-anchor="middle" font-size="9" fill="#111">Data link</text>
<rect x="268" y="126" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="138.15" text-anchor="middle" font-size="9" fill="#111">Physical</text>
<text x="170" y="84" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Router</text>
<rect x="110" y="90" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="140.0" y="101.975" text-anchor="middle" font-size="8.5" fill="#111">Network</text>
<rect x="110" y="108" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="140.0" y="119.975" text-anchor="middle" font-size="8.5" fill="#111">Data link</text>
<rect x="110" y="126" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="140.0" y="137.975" text-anchor="middle" font-size="8.5" fill="#111">Physical</text>
<rect x="170" y="90" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="200.0" y="101.975" text-anchor="middle" font-size="8.5" fill="#111">Network</text>
<rect x="170" y="108" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="200.0" y="119.975" text-anchor="middle" font-size="8.5" fill="#111">Data link</text>
<rect x="170" y="126" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="200.0" y="137.975" text-anchor="middle" font-size="8.5" fill="#111">Physical</text>
<polyline points="38,144 38,156 140,156 140,145" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140,145 136,152 144,152" fill="#1a5fb4"/>
<polyline points="200,144 200,156 302,156 302,145" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="302,145 298,152 306,152" fill="#1a5fb4"/>
</g>
</svg>

A **layer-3 switch** is a faster router. Its switching fabric allows quicker table lookup and forwarding. It also separates broadcast domains.

### Gateway

A computer that works in **all** layers. It can provide security and filter unwanted application messages.

<svg viewBox="0 0 340 162" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="38" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Host A</text>
<text x="302" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Host B</text>
<rect x="4" y="18" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="30.15" text-anchor="middle" font-size="9" fill="#111">Application</text>
<rect x="4" y="36" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="48.15" text-anchor="middle" font-size="9" fill="#111">Presentation</text>
<rect x="4" y="54" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="66.15" text-anchor="middle" font-size="9" fill="#111">Session</text>
<rect x="4" y="72" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="84.15" text-anchor="middle" font-size="9" fill="#111">Transport</text>
<rect x="4" y="90" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="38.0" y="102.15" text-anchor="middle" font-size="9" fill="#111">Network</text>
<rect x="4" y="108" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="38.0" y="120.15" text-anchor="middle" font-size="9" fill="#111">Data link</text>
<rect x="4" y="126" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="38.0" y="138.15" text-anchor="middle" font-size="9" fill="#111">Physical</text>
<rect x="268" y="18" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="30.15" text-anchor="middle" font-size="9" fill="#111">Application</text>
<rect x="268" y="36" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="48.15" text-anchor="middle" font-size="9" fill="#111">Presentation</text>
<rect x="268" y="54" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="66.15" text-anchor="middle" font-size="9" fill="#111">Session</text>
<rect x="268" y="72" width="68" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="84.15" text-anchor="middle" font-size="9" fill="#111">Transport</text>
<rect x="268" y="90" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="102.15" text-anchor="middle" font-size="9" fill="#111">Network</text>
<rect x="268" y="108" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="120.15" text-anchor="middle" font-size="9" fill="#111">Data link</text>
<rect x="268" y="126" width="68" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="138.15" text-anchor="middle" font-size="9" fill="#111">Physical</text>
<text x="170" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Gateway</text>
<rect x="110" y="18" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="29.975" text-anchor="middle" font-size="8.5" fill="#111">Application</text>
<rect x="110" y="36" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="47.975" text-anchor="middle" font-size="8.5" fill="#111">Presentation</text>
<rect x="110" y="54" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="65.975" text-anchor="middle" font-size="8.5" fill="#111">Session</text>
<rect x="110" y="72" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="83.975" text-anchor="middle" font-size="8.5" fill="#111">Transport</text>
<rect x="110" y="90" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="140.0" y="101.975" text-anchor="middle" font-size="8.5" fill="#111">Network</text>
<rect x="110" y="108" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="140.0" y="119.975" text-anchor="middle" font-size="8.5" fill="#111">Data link</text>
<rect x="110" y="126" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="140.0" y="137.975" text-anchor="middle" font-size="8.5" fill="#111">Physical</text>
<rect x="170" y="18" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="200.0" y="29.975" text-anchor="middle" font-size="8.5" fill="#111">Application</text>
<rect x="170" y="36" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="200.0" y="47.975" text-anchor="middle" font-size="8.5" fill="#111">Presentation</text>
<rect x="170" y="54" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="200.0" y="65.975" text-anchor="middle" font-size="8.5" fill="#111">Session</text>
<rect x="170" y="72" width="60" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="200.0" y="83.975" text-anchor="middle" font-size="8.5" fill="#111">Transport</text>
<rect x="170" y="90" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="200.0" y="101.975" text-anchor="middle" font-size="8.5" fill="#111">Network</text>
<rect x="170" y="108" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="200.0" y="119.975" text-anchor="middle" font-size="8.5" fill="#111">Data link</text>
<rect x="170" y="126" width="60" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="200.0" y="137.975" text-anchor="middle" font-size="8.5" fill="#111">Physical</text>
<polyline points="38,144 38,156 140,156 140,145" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140,145 136,152 144,152" fill="#1a5fb4"/>
<polyline points="200,144 200,156 302,156 302,145" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="302,145 298,152 306,152" fill="#1a5fb4"/>
</g>
</svg>

### Counting domains

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="140" y="4" width="60" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">Router</text>
<rect x="56" y="50" width="60" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="86.0" y="65.85" text-anchor="middle" font-size="11" fill="#111">Switch</text>
<rect x="230" y="50" width="60" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="260.0" y="65.85" text-anchor="middle" font-size="11" fill="#111">Hub</text>
<polyline points="150,28 86,50" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="190,28 260,50" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="6" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="21.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">A</text><polyline points="21,108 70,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="46" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="61.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">B</text><polyline points="61,108 81,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="86" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="101.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">C</text><polyline points="101,108 92,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="126" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="141.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">D</text><polyline points="141,108 103,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="196" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="211.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">E</text><polyline points="211,108 245,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="242" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="257.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">F</text><polyline points="257,108 260,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="288" y="108" width="30" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="303.0" y="122.5" text-anchor="middle" font-size="10" fill="#111">G</text><polyline points="303,108 275,74" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="80" y="146" text-anchor="middle" font-size="9.5" fill="#111">5 collision domains</text>
<text x="258" y="146" text-anchor="middle" font-size="9.5" fill="#111">1 collision domain</text>
</g>
</svg>

- Every port of a switch, bridge or router is one collision domain. A hub with all its stations is part of **one** domain.
- Every router port is one broadcast domain.
- In the figure: left 5 (four hosts and the link to the router), right 1, so **6** collision domains and **2** broadcast domains.

## Extra (not in PDF)

### Where the ALOHA formulas come from

Frames arrive as a Poisson process with an average of $G$ per $T_t$. A frame succeeds if no other frame starts in the vulnerable time $x\,T_t$. That has the probability $e^{-xG}$, with $x = 2$ for pure and $x = 1$ for slotted ALOHA. So $S = G\,e^{-xG}$.

In a slot of slotted ALOHA:

| Slot is | Probability |
|---|---|
| Empty | $e^{-G}$ |
| Successful | $G\,e^{-G}$ |
| Collision | $1 - e^{-G} - G\,e^{-G}$ |

### Stations with different probabilities

If station $i$ sends with probability $p_i$, the probability of exactly one sender is

$$\sum_i p_i \prod_{j \ne i} (1 - p_j)$$

### Limits of the backoff

$K$ comes from $0$ to $2^{\min(n,10)} - 1$, so at most 1023. After **16** collisions the frame is given up. The slot time of 10 Mbps Ethernet is 512 bit times = 51.2 μs.

### Length or type

A value up to 1500 is a length. A value of 1536 (0x0600) or more is the **type** of the payload, for example 0x0800 for IPv4.

### Switched Ethernet today

With a switch and **full duplex** links there are no collisions, so CSMA/CD is not used.

### Wi-Fi: CSMA/CA (IEEE 802.11)

A wireless station cannot detect a collision while it sends. So it tries to **avoid** collisions:

- It waits for an interframe space and a random backoff **before** sending.
- The receiver sends an **ACK** for each unicast frame.
- **Hidden terminal:** A and C both reach B, but cannot hear each other. A short **RTS/CTS** exchange reserves the channel.

<svg viewBox="0 0 340 136" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="80" cy="68" r="60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<circle cx="170" cy="68" r="60" fill="none" stroke="#c0392b" stroke-width="1.5"/>
<circle cx="80" cy="68" r="3" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="125" cy="68" r="3" fill="#111" stroke="#111" stroke-width="1.5"/>
<circle cx="170" cy="68" r="3" fill="#111" stroke="#111" stroke-width="1.5"/>
<text x="80" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">A</text>
<text x="125" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">B</text>
<text x="170" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">C</text>
<text x="284" y="56" text-anchor="middle" font-size="9.5" fill="#111">B hears A and C.</text>
<text x="284" y="70" text-anchor="middle" font-size="9.5" fill="#111">A and C cannot</text>
<text x="284" y="84" text-anchor="middle" font-size="9.5" fill="#111">hear each other.</text>
</g>
</svg>

## Solved examples

### Example 1 (easy): ALOHA

**Question:** A channel of 200 kbps carries frames of 200 bits. All stations together generate 500 frames per second. Find the number of successful frames per second in pure and in slotted ALOHA.

**Solution:** $T_t = 200/200000 = 1$ ms, so $G = 500 \times 0.001 = 0.5$.

- Pure: $S = 0.5\,e^{-1} = 0.184$ → **184** frames/s
- Slotted: $S = 0.5\,e^{-0.5} = 0.303$ → **303** frames/s

### Example 2 (medium): minimum frame with repeaters

**Question:** A CSMA/CD network runs at 100 Mbps over a cable of 500 m with 2 repeaters. Each repeater adds 0.5 μs in each direction. The signal speed is $2 \times 10^8$ m/s. Find the minimum frame size.

**Solution:** One way: $500/(2 \times 10^8) + 2 \times 0.5\ \mu s = 2.5 + 1 = 3.5$ μs.

Round trip = 7 μs, so $L = 7 \times 10^{-6} \times 10^8 =$ **700 bits**.

### Example 3 (GATE level): efficiency

**Question:** A 10 Mbps CSMA/CD LAN has $T_p = 5$ μs and frames of 1250 bytes. Find the efficiency.

**Solution:** $T_t = 10000/10^7 = 1$ ms, $a = 0.005$.

$$\eta = \frac{1}{1 + 6.44 \times 0.005} = 0.969$$

### Example 4 (GATE level): backoff

**Question:** A and B collide. For A it is the first collision of its frame, for B the third. What is the probability that A wins this backoff race?

**Solution:** A chooses from {0, 1}, B from {0, …, 7}, so there are 16 pairs.

- $K_A = 0$: A wins for $K_B$ = 1 to 7, 7 pairs.
- $K_A = 1$: A wins for $K_B$ = 2 to 7, 6 pairs.

$P = 13/16 =$ **0.8125**. This is the capture effect.

### Example 5 (GATE level): token ring

**Question:** A token ring has 10 stations, a ring length of 2 km, a speed of 4 Mbps and frames of 1000 bits. The signal speed is $2 \times 10^8$ m/s. Find the efficiency for early and delayed token reinsertion.

**Solution:** $T_t = 250$ μs, $T_p = 10$ μs, $a = 0.04$.

- Early: $1/(1 + 0.004) =$ **0.996**
- Delayed: $1/(1 + 0.04 \times 1.1) =$ **0.958**

### Example 6 (medium): learning switch

**Question:** A switch with an empty table has A, B, C and D on ports 1 to 4. The frames A→B, B→A, C→B are sent in this order. On which ports does each frame leave?

**Solution:**

| Frame | Learned | Destination known? | Leaves on |
|---|---|---|---|
| A→B | A: 1 | No | 2, 3, 4 (flooding) |
| B→A | B: 2 | Yes | 1 |
| C→B | C: 3 | Yes | 2 |

## Questions from the PDF, with solutions

Try each question first.

**Question 1** · PDF p. 67 · Q7

A 100-bit frame is transmitted by a pure ALOHA network on a shared channel with a bandwidth of 100 kbps. Calculate the throughput if 250 frames per second are produced by the system (all stations together).

<details>
<summary><b>Show solution</b></summary>

$T_t = 100/100000 = 1$ ms, so $G = 250 \times 0.001 = 0.25$.

$$S = 0.25\,e^{-0.5} = 0.152$$

$S$ is per $T_t = 1$ ms. So $0.152 \times 1000 =$ **152 frames per second** succeed.

Check: a frame succeeds with probability $e^{-0.5} = 0.607$, and $250 \times 0.607 = 152$.

**Mistake in the PDF:** it calculates $250 \times 0.152 = 38$ frames. That uses $G$ twice. The GATE 2021 question below follows the correct method.

</details>

---

**Question 2** · PDF p. 67 · Rack Your Brain

The same question for **slotted** ALOHA: 100-bit frames, 100 kbps, 250 frames per second.

<details>
<summary><b>Show solution</b></summary>

$G = 0.25$ and $S = 0.25\,e^{-0.25} = 0.195$. So **195 frames per second** succeed (19.5% of the channel).

</details>

---

**Question 3** · PDF p. 70 · Rack Your Brain

(a) What is the minimum packet length when $T_p = 1$ ms and the bandwidth is 1 Mbps? (b) What are the differences between ALOHA and CSMA/CD? (c) Is the throughput of CSMA/CD greater than that of ALOHA?

<details>
<summary><b>Show solution</b></summary>

(a) $2 \times 10^{-3} \times 10^6 =$ **2000 bits**

(b)

| ALOHA | CSMA/CD |
|---|---|
| Sends without listening | Listens before and while sending |
| Learns of a collision from the missing ACK | Detects the collision itself |
| The whole frame is lost | Stops at once |
| No minimum frame size | $T_t \ge 2T_p$ |

(c) **Yes.** ALOHA reaches at most 18.4% or 36.8%. CSMA/CD comes near 100% when $a$ is small.

</details>

---

**Question 4** · PDF p. 71 · Concept Building Exercise

After the first collision, A chooses 0 and B chooses 1. Why does A win? What happens if A chooses 1 and B chooses 0?

<details>
<summary><b>Show solution</b></summary>

A waits $0 \times \text{RTT}$ and starts at once. B waits $1 \times \text{RTT}$. By then the signal of A has reached B, so B finds the channel busy and waits.

With A = 1 and B = 0 it is the other way round: **B** wins.

</details>

---

**Question 5** · PDF p. 72 · Q8

A CSMA/CD network has a bandwidth of 10 Mbps, and the minimum frame size is 512 bits for the correct operation of the collision detection process. What will be the minimum frame size when the bandwidth is increased to 100 Mbps and the propagation delay stays the same?

<details>
<summary><b>Show solution</b></summary>

$L = 2T_p \times B$ is proportional to $B$. Ten times the bandwidth gives $10 \times 512 =$ **5120 bits**.

</details>

---

**Question 6** · PDF p. 72 · **GATE 2005** (year as given in the PDF)

A network with CSMA/CD protocol in the MAC layer is running at 1 Gbps over a 1 km cable with no repeaters. The signal speed in the cable is $2 \times 10^8$ m/sec. The minimum frame size for this network should be:

- (a) 10000 bits
- (b) 10000 bytes
- (c) 5000 bits
- (d) 5000 bytes

<details>
<summary><b>Show solution</b></summary>

$T_p = 1000/(2 \times 10^8) = 5$ μs. $L = 10 \times 10^{-6} \times 10^9 = 10000$ bits.

**Answer: (a)**

</details>

---

**Question 7** · PDF p. 73 · **GATE 2021** (year as given in the PDF) · NAT

Consider a network using the pure ALOHA medium access control protocol, where each frame is of length 1,000 bits. The channel transmission rate is 1 Mbps ($10^6$ bits per second). The aggregate number of transmissions across all the nodes (including new frame transmissions and retransmitted frames due to collisions) is modelled as a Poisson process with a rate of 1,000 frames per second. Throughput is defined as the average number of frames successfully transmitted per second. The throughput of the network (rounded to the nearest integer) is ______.

<details>
<summary><b>Show solution</b></summary>

$T_t = 1$ ms and $G = 1$. $S = 1 \times e^{-2} = 0.1353$ per ms.

**Answer: 135** frames per second

</details>

---

**Question 8** · PDF p. 75 · Rack Your Brain

What is the difference between FDMA and FDM?

<details>
<summary><b>Show solution</b></summary>

- **FDM** is a **physical layer** technique. One multiplexer combines several signals into one signal on a link.
- **FDMA** is an **access method** of the data link layer. Many separate stations share a channel, and each one sends in its own band. No common multiplexer exists.

</details>

---

**Question 9** · PDF p. 77 · Rack Your Brain

Why are 65535 bytes not allowed in an Ethernet frame?

<details>
<summary><b>Show solution</b></summary>

The length field could describe it, but the standard limits the data to 1500 bytes:

- One station must not hold the shared channel for a long time.
- Memory for buffers was expensive when Ethernet was designed.
- A single wrong bit would destroy a huge frame.

</details>

---

**Question 10** · PDF p. 78 · Rack Your Brain

(a) Give the type of these destination addresses: (i) 5A:40:20:31:20:2A (ii) 46:60:6B:7E:78:8E (iii) FF:FF:FF:FF:FF:FF. (b) Why can the source address not be multicast or broadcast?

<details>
<summary><b>Show solution</b></summary>

(a) (i) 5A = 0101101**0** → **unicast**. (ii) 46 = 0100011**0** → **unicast**. (iii) All bits 1 → **broadcast**.

(b) A frame always comes from exactly one station.

</details>

---

**Question 11** · PDF p. 78 · Q9

Compare the data rates of Standard Ethernet, Fast Ethernet, Gigabit Ethernet and Ten-Gigabit Ethernet.

<details>
<summary><b>Show solution</b></summary>

10 Mbps, 100 Mbps, 1 Gbps and 10 Gbps. Each step is ten times faster.

</details>

---

**Question 12** · PDF p. 78 · Q10

An Ethernet destination address is 09:02:02:03:04:05. What is the type of the address (unicast, multicast or broadcast)? Can this address be a source address?

<details>
<summary><b>Show solution</b></summary>

09 = 0000100**1**. The last bit is 1, so it is **multicast**. **No**, a source address is always unicast.

</details>

---

**Question 13** · PDF p. 78, 79 · Q11

True or false: the efficiency of Ethernet increases when the propagation delay is low and the transmission delay is high.

<details>
<summary><b>Show solution</b></summary>

**True.** $\eta = 1/(1 + 6.44a)$ with $a = T_p/T_t$. A small $T_p$ and a large $T_t$ make $a$ small.

</details>

---

**Question 14** · PDF p. 79 · Q12

Determine the ratio of the smallest useful data that a frame can carry through Ethernet to the largest Ethernet frame size.

<details>
<summary><b>Show solution</b></summary>

Smallest data field 46 bytes, largest frame 1518 bytes: **46/1518** ≈ 0.03.

The user data may be even smaller. Then padding fills the field up to 46 bytes.

</details>

---

**Question 15** · PDF p. 79 · Q13 · MSQ

Which of the following is/are **false** about CSMA/CD?

- (a) IEEE 802.11 wireless LAN runs the CSMA/CD protocol.
- (b) CSMA/CD is useful for a system like ATM.
- (c) Ethernet is based on the CSMA/CD protocol.
- (d) CSMA/CD is not suitable for a network with a high propagation delay.

<details>
<summary><b>Show solution</b></summary>

- (a) false: 802.11 uses **CSMA/CA**.
- (b) false: a bank machine (ATM) sends short interactive messages. They would need padding, and CSMA/CD gives no guarantee for the waiting time.
- (c) true.
- (d) true: a large $T_p$ needs very long frames and makes $a$ large.

**Answer: (a), (b)**

</details>

---

**Question 16** · PDF p. 79 · **GATE 2005** (year as given in the PDF)

Suppose the round trip propagation delay for a 10 Mbps Ethernet having 48-bit jamming signal is 46.4 μs. The minimum frame size is:

- (a) 94
- (b) 416
- (c) 464
- (d) 512

<details>
<summary><b>Show solution</b></summary>

$46.4 \times 10^{-6} \times 10^7 = 464$ bits for the round trip, plus 48 bits for the jamming signal: $464 + 48 = 512$ bits.

**Answer: (d)**

</details>

---

**Question 17** · PDF p. 80 · Rack Your Brain

What is the difference between a repeater and an amplifier?

<details>
<summary><b>Show solution</b></summary>

- An **amplifier** makes the whole incoming signal stronger, also the noise.
- A **repeater** reads the bits and creates a new, clean copy of the signal. The noise is removed.

</details>

---

**Question 18** · PDF p. 82 · Concept Building Exercise · MSQ

Which of the following statements are **not** correct differences between a switch and a hub?

- (a) A switch transmits a signal to all the devices connected to it, a hub transmits a signal only to the intended port.
- (b) A switch works in the physical layer, a hub works at the data link layer.
- (c) A switch works at layer 2, while a hub works at layer 1.
- (d) A switch is a smart device, whereas a hub is a dumb device.

<details>
<summary><b>Show solution</b></summary>

(a) and (b) have the two devices exchanged. (c) and (d) are correct differences.

**Answer: (a), (b)**

</details>

---

**Question 19** · PDF p. 83 · **GATE 2004** (year as given in the PDF)

Which of the following is NOT true with respect to a transparent bridge and a router?

- (a) Both bridge and router selectively forward data packets
- (b) A bridge uses IP addresses while a router uses MAC addresses
- (c) A bridge builds up its routing table by inspecting incoming packets
- (d) A router can connect between a LAN and a WAN

<details>
<summary><b>Show solution</b></summary>

It is the other way round: a bridge uses **MAC** addresses, a router uses **IP** addresses.

**Answer: (b)**

</details>

## More PYQs on this topic

These are not in the PDF.

**GATE CSE 2018** · 2 marks · NAT

Consider a simple communication system where multiple nodes are connected by a shared broadcast medium (like Ethernet or wireless). The nodes in the system use the following carrier-sense based medium access protocol. A node that receives a packet to transmit will carrier-sense the medium for 5 units of time. If the node does not detect any other transmission in this duration, it starts transmitting its packet in the next time unit. If the node detects another transmission, it waits until this other transmission finishes, and then begins to carrier-sense for 5 time units again. Once they start to transmit, nodes do not perform any collision detection and continue transmission even if a collision occurs. All transmissions last for 20 units of time. Assume that the transmission signal travels at the speed of 10 meters per unit time in the medium.

Assume that the system has two nodes P and Q, located at a distance $d$ meters from each other. P starts transmitting a packet at time $t = 0$ after successfully completing its carrier-sense phase. Node Q has a packet to transmit at time $t = 0$ and starts to carrier-sense the medium. The maximum distance $d$ (in meters, rounded to the closest integer) that allows Q to successfully avoid a collision between its proposed transmission and P's ongoing transmission is ______.

<details>
<summary><b>Show solution</b></summary>

Q senses until $t = 5$. The signal of P must reach Q by then: $d/10 \le 5$.

**Answer: 50**

</details>

---

**GATE CSE 2016 Set 2** · 2 marks · NAT

A network has a data transmission bandwidth of $20 \times 10^6$ bits per second. It uses CSMA/CD in the MAC layer. The maximum signal propagation time from one node to another node is 40 microseconds. The minimum size of a frame in the network is ______ bytes.

<details>
<summary><b>Show solution</b></summary>

$L = 2 \times 40 \times 10^{-6} \times 20 \times 10^6 = 1600$ bits. **Answer: 200** bytes

</details>

---

**GATE CSE 2016 Set 2** · 1 mark

In an Ethernet local area network, which one of the following statements is TRUE?

- (a) A station stops to sense the channel once it starts transmitting a frame.
- (b) The purpose of the jamming signal is to pad the frames that are smaller than the minimum frame size.
- (c) A station continues to transmit the packet even after the collision is detected.
- (d) The exponential backoff mechanism reduces the probability of collision on retransmissions.

<details>
<summary><b>Show solution</b></summary>

- (a) false: it listens while sending.
- (b) false: the jamming signal tells all stations about the collision.
- (c) false: it stops.
- (d) true.

**Answer: (d)**

</details>

---

**GATE CSE 2015 Set 3** · 1 mark

Consider a CSMA/CD network that transmits data at a rate of 100 Mbps ($10^8$ bits per second) over a 1 km (kilometer) cable with no repeaters. If the minimum frame size required for this network is 1250 bytes, what is the signal speed (km/sec) in the cable?

- (a) 8000
- (b) 10000
- (c) 16000
- (d) 20000

<details>
<summary><b>Show solution</b></summary>

$T_t = 10000/10^8 = 10^{-4}$ s. This equals $2 \times 1\,\text{km}/v$, so $v = 2/10^{-4} = 20000$ km/s.

**Answer: (d)**

</details>

---

**GATE CSE 2015 Set 1** · 2 marks · NAT

Consider a LAN with four nodes S1, S2, S3 and S4. Time is divided into fixed-size slots, and a node can begin its transmission only at the beginning of a slot. A collision is said to have occurred if more than one node transmit in the same slot. The probabilities of generation of a frame in a time slot by S1, S2, S3 and S4 are 0.1, 0.2, 0.3 and 0.4, respectively. The probability of sending a frame in the first slot without any collision by any of these four stations is ______.

<details>
<summary><b>Show solution</b></summary>

Exactly one station must send:

| Sender | Product | Value |
|---|---|---|
| S1 | $0.1 \times 0.8 \times 0.7 \times 0.6$ | 0.0336 |
| S2 | $0.9 \times 0.2 \times 0.7 \times 0.6$ | 0.0756 |
| S3 | $0.9 \times 0.8 \times 0.3 \times 0.6$ | 0.1296 |
| S4 | $0.9 \times 0.8 \times 0.7 \times 0.4$ | 0.2016 |

**Answer: 0.4404**

</details>

---

**GATE CSE 2013** · 2 marks

Determine the maximum length of the cable (in km) for transmitting data at a rate of 500 Mbps in an Ethernet LAN with frames of size 10,000 bits. Assume the signal speed in the cable to be 2,00,000 km/s.

- (a) 1
- (b) 2
- (c) 2.5
- (d) 5

<details>
<summary><b>Show solution</b></summary>

$T_t = 10^4/(5 \times 10^8) = 20$ μs, so $T_p \le 10$ μs. Length $= 10^{-5} \times 2 \times 10^5 = 2$ km.

**Answer: (b)**

</details>

---

**GATE CSE 2007** · 2 marks

There are $n$ stations in a slotted LAN. Each station attempts to transmit with a probability $p$ in each time slot. What is the probability that ONLY one station transmits in a given time slot?

- (a) $np(1-p)^{n-1}$
- (b) $(1-p)^{n-1}$
- (c) $p(1-p)^{n-1}$
- (d) $1-(1-p)^{n-1}$

<details>
<summary><b>Show solution</b></summary>

Choose the sender ($n$ ways). It sends ($p$), the other $n-1$ do not.

**Answer: (a)**. Option (c) is for one **particular** station.

</details>

---

**GATE CSE 2005** · 1 mark

In a network of LANs connected by bridges, packets are sent from one LAN to another through intermediate bridges. Since more than one path may exist between two LANs, packets may have to be routed through multiple bridges. Why is the spanning tree algorithm used for bridge-routing?

- (a) For shortest path routing between LANs
- (b) For avoiding loops in the routing paths
- (c) For fault tolerance
- (d) For minimizing collisions

<details>
<summary><b>Show solution</b></summary>

A tree has no cycles, so frames cannot circle. The path need not be the shortest one.

**Answer: (b)**

</details>

---

**GATE CSE 2004** · 2 marks

A and B are the only two stations on an Ethernet. Each has a steady queue of frames to send. Both A and B attempt to transmit a frame, collide, and A wins the first backoff race. At the end of this successful transmission by A, both A and B attempt to transmit and collide. The probability that A wins the second backoff race is:

- (a) 0.5
- (b) 0.625
- (c) 0.75
- (d) 1.0

<details>
<summary><b>Show solution</b></summary>

A has a **new** frame (first collision): $K_A \in \{0, 1\}$. B still has the old frame (second collision): $K_B \in \{0, 1, 2, 3\}$.

A wins for (0,1), (0,2), (0,3), (1,2), (1,3): 5 of 8 pairs.

**Answer: (b)**

</details>

## Common traps

- CSMA/CD needs the **round trip**: $2T_p$, not $T_p$.
- $G$ counts all frames of all stations **per $T_t$**. First convert frames per second.
- $S$ is per $T_t$ too. Multiply by $1/T_t$ to get frames per second.
- "Exactly one station sends" has the factor $n$. "Station A succeeds" does not.
- After a successful transmission the collision counter of that station starts again.
- Preamble and SFD are not part of 64 and 1518 bytes.
- Multicast bit: the **last** bit of the **first** byte.
- A switch splits collision domains, but **not** broadcast domains.
- Wi-Fi uses CSMA/**CA**, Ethernet CSMA/**CD**.

## How GATE asks it

| Year | Asked |
|---|---|
| 2005, 2013, 2015 Set 3, 2016 Set 2 | $T_t \ge 2T_p$: frame size, cable length or signal speed |
| 2004 | Backoff race |
| 2007, 2015 Set 1 | Exactly one sender in a slot |
| 2021 | Pure ALOHA throughput |
| 2018 | Carrier sensing and distance |
| 2004, 2005 | Bridges, routers, spanning tree |

## Summary

- Vulnerable time: pure ALOHA $2T_t$, slotted $T_t$, CSMA $T_p$.
- Maximum throughput: pure 18.4%, slotted 36.8%.
- CSMA/CD: $L \ge 2 T_p B$, efficiency $1/(1+6.44a)$.
- Backoff: $K$ from 0 to $2^n - 1$, smaller $K$ wins.
- Ethernet frame: 64 to 1518 bytes, data 46 to 1500, 18 bytes overhead.
- Hub: layer 1. Switch: layer 2, splits collision domains. Router: layer 3, also splits broadcast domains.
