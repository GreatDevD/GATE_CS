---
title: TCP
---

TCP gives two processes a **reliable byte stream** over the unreliable IP. The 2027 syllabus names two parts: **flow control** (do not overload the receiver) and **congestion control** (do not overload the network). Both are built on the sliding window, so this topic starts there.

| | Flow control | Congestion control |
|---|---|---|
| Protects | The receiver | The network |
| Window | rwnd, sent by the receiver | cwnd, calculated by the sender |
| Signal | Window field | Timeout, duplicate ACKs |

## Flow control and stop and wait

**Flow control** is the set of procedures that limit how much data the sender can send before it waits for an acknowledgement (ACK). The buffer of the receiver must not overflow.

The data link layer does this on one link, TCP does it from end to end. The ideas are the same.

<svg viewBox="0 0 340 172" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="120" y="4" width="100" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.675" text-anchor="middle" font-size="10.5" fill="#111">Flow control</text>
<polyline points="170,28 170,38 80,38 80,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,49 76,42 84,42" fill="#1a5fb4"/>
<polyline points="170,38 250,38 250,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="250,49 246,42 254,42" fill="#1a5fb4"/>
<rect x="20" y="50" width="120" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="80.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">No errors on the link</text>
<rect x="180" y="50" width="150" height="24" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="255.0" y="65.5" text-anchor="middle" font-size="10" fill="#111">Errors on the link</text>
<polyline points="30,74 30,98" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="30,98 43,98" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="43,98 36,94 36,102" fill="#1a5fb4"/>
<rect x="44" y="86" width="96" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="92.0" y="101.5" text-anchor="middle" font-size="10" fill="#111">Simple protocol</text>
<polyline points="30,74 30,126" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="30,126 43,126" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="43,126 36,122 36,130" fill="#1a5fb4"/>
<rect x="44" y="114" width="96" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="92.0" y="129.5" text-anchor="middle" font-size="10" fill="#111">Stop and wait</text>
<polyline points="190,74 190,98" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="190,98 203,98" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="203,98 196,94 196,102" fill="#1a5fb4"/>
<rect x="204" y="86" width="126" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="267.0" y="101.5" text-anchor="middle" font-size="10" fill="#111">Stop and wait ARQ</text>
<polyline points="190,74 190,126" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="190,126 203,126" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="203,126 196,122 196,130" fill="#1a5fb4"/>
<rect x="204" y="114" width="126" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="267.0" y="129.5" text-anchor="middle" font-size="10" fill="#111">Go back N</text>
<polyline points="190,74 190,154" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="190,154 203,154" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="203,154 196,150 196,158" fill="#1a5fb4"/>
<rect x="204" y="142" width="126" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="267.0" y="157.5" text-anchor="middle" font-size="10" fill="#111">Selective repeat</text>
</g>
</svg>

- **Simple protocol:** no flow control, no error control, no ACK. Data goes in one direction. Both sides run all the time, because they do not know when the next frame or packet comes.
- **Stop and wait:** send one frame, wait for its ACK, then send the next one. The ACK slows the sender down.

### Delays

| Symbol | Meaning |
|---|---|
| $t_t = L/B$ | Transmission delay, $L$ frame length, $B$ bandwidth |
| $t_p = d/v$ | Propagation delay, $d$ distance, $v$ signal speed |
| $t_q$ | Queuing delay: waiting in a buffer |
| $t_{pr}$ | Processing delay |
| $t_{ack}$ | Transmission delay of the ACK |

<svg viewBox="0 0 340 160" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,156" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,156" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,30 260,64" fill="none" stroke="#999" stroke-width="1.5"/>
<polygon points="80,30 260,64 260,88 80,54" fill="#e8f1fb" stroke="#111"/>
<text x="170" y="64" text-anchor="middle" font-size="10" fill="#111">data frame</text>
<polyline points="260,88 80,122" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,122 87.8,123.8 86.6,117.4" fill="#1a5fb4"/><g transform="rotate(-10.7 170.0 105.0)"><text x="170.0" y="101.0" text-anchor="middle" font-size="9.5" fill="#111">ACK</text></g>
<polyline points="80,30 64,30" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="80,54 64,54" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="80,122 64,122" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="70" y="46" text-anchor="end" font-size="10" fill="#111">t_t</text>
<text x="70" y="92" text-anchor="end" font-size="10" fill="#111">2 t_p</text>
<text x="170" y="146" text-anchor="middle" font-size="10" fill="#111">total time = t_t + 2 t_p</text>
</g>
</svg>

The full time for one frame is $t_t + t_p + t_q + t_{pr} + t_{ack} + t_p$. Normally $t_q$, $t_{pr}$ and $t_{ack}$ are ignored:

$$\eta = \frac{t_t}{t_t + 2t_p} = \frac{1}{1 + 2a}, \quad a = \frac{t_p}{t_t}$$

$$\text{throughput} = \eta \times B = \frac{L}{t_t + 2t_p}$$

Here $\eta$ is the **efficiency** (also link utilization or sender utilization).

- Longer frames: $t_t$ grows, the efficiency rises.
- Longer distance: $t_p$ grows, the efficiency falls.

> [!TIP]
> Bandwidth is in powers of 10 (1 Mbps = $10^6$ bits/s). Data is in powers of 2 (1 KB = 1024 bytes), if the question does not say something else.

**Problems of simple stop and wait**

1. The bandwidth is badly used.
2. If the data is lost, the receiver waits for ever.
3. If the ACK is lost, the sender waits for ever.

## Stop and wait ARQ

**ARQ** (automatic repeat request) sends a frame again if it was lost or damaged. Three additions repair stop and wait.

**1. Data lost → timeout timer.** Without a timer both sides wait for ever (deadlock).

<svg viewBox="0 0 340 130" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,126" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,126" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,30 179.0,43.2" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="179.0,43.2 172.2,39.0 171.3,45.5" fill="#1a5fb4"/><polyline points="174.0,38.2 184.0,48.2" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="174.0,48.2 184.0,38.2" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(7.6 130.4 36.7)"><text x="130.4" y="32.7" text-anchor="middle" font-size="9.5" fill="#111">data 0</text></g>
<polyline points="80,30 68,30 68,84 80,84" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="60.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,84 260,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,110 253.2,105.7 252.3,112.2" fill="#1a5fb4"/><g transform="rotate(8.2 170.0 97.0)"><text x="170.0" y="93.0" text-anchor="middle" font-size="9.5" fill="#111">data 0 again</text></g>
</g>
</svg>

**2. ACK lost → sequence number in the data.** The sender repeats the frame. The number shows the receiver that it is a duplicate. It discards the frame and sends the ACK again.

<svg viewBox="0 0 340 164" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,160" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,160" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,28 260,50" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,50 253.1,45.9 252.4,52.4" fill="#1a5fb4"/><g transform="rotate(7.0 170.0 39.0)"><text x="170.0" y="35.0" text-anchor="middle" font-size="9.5" fill="#111">data 0</text></g>
<polyline points="260,54 161.0,66.1" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,66.1 168.6,68.5 167.9,62.0" fill="#1a5fb4"/><polyline points="156.0,61.099999999999994 166.0,71.1" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,71.1 166.0,61.099999999999994" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-7.0 209.6 60.2)"><text x="209.6" y="56.2" text-anchor="middle" font-size="9.5" fill="#111">ACK 1</text></g>
<polyline points="80,28 68,28 68,96 80,96" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="65.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,96 260,118" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,118 253.1,113.9 252.4,120.4" fill="#1a5fb4"/><g transform="rotate(7.0 170.0 107.0)"><text x="170.0" y="103.0" text-anchor="middle" font-size="9.5" fill="#111">data 0 again</text></g>
<text x="264" y="122" text-anchor="start" font-size="9" fill="#111">duplicate:</text>
<text x="264" y="133" text-anchor="start" font-size="9" fill="#111">discard</text>
<polyline points="260,126 80,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,150 87.7,152.3 86.8,145.8" fill="#1a5fb4"/><g transform="rotate(-7.6 170.0 138.0)"><text x="170.0" y="134.0" text-anchor="middle" font-size="9.5" fill="#111">ACK 1 again</text></g>
</g>
</svg>

**3. ACK delayed → number in the ACK.** The sender gets two ACKs. The number shows that the second one is old.

<svg viewBox="0 0 340 180" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,176" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,176" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,46" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,46 253.1,42.0 252.4,48.4" fill="#1a5fb4"/><g transform="rotate(6.3 170.0 36.0)"><text x="170.0" y="32.0" text-anchor="middle" font-size="9.5" fill="#111">data 0</text></g>
<polyline points="260,50 190,64 150,104" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="150,104 80,112" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,112 87.6,114.4 86.9,107.9" fill="#1a5fb4"/>
<text x="199" y="71" text-anchor="start" font-size="9" fill="#111">ACK 1 delayed</text>
<polyline points="80,26 68,26 68,72 80,72" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="52.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,72 260,94" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,94 253.1,89.9 252.4,96.4" fill="#1a5fb4"/><g transform="rotate(7.0 209.6 87.8)"><text x="209.6" y="83.8" text-anchor="middle" font-size="9.5" fill="#111">data 0 again</text></g>
<polyline points="260,98 80,140" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,140 87.9,141.5 86.4,135.2" fill="#1a5fb4"/><g transform="rotate(-13.1 206.0 110.6)"><text x="206.0" y="106.6" text-anchor="middle" font-size="9.5" fill="#111">ACK 1 again</text></g>
<polyline points="80,116 260,136" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,136 253.1,132.0 252.4,138.4" fill="#1a5fb4"/><g transform="rotate(6.3 215.0 131.0)"><text x="215.0" y="127.0" text-anchor="middle" font-size="9.5" fill="#111">data 1</text></g>
<text x="74" y="138" text-anchor="end" font-size="9" fill="#111">same number:</text>
<text x="74" y="149" text-anchor="end" font-size="9" fill="#111">ignored</text>
<polyline points="260,142 80,168" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,168 87.7,170.2 86.8,163.7" fill="#1a5fb4"/><g transform="rotate(-8.2 206.0 149.8)"><text x="206.0" y="145.8" text-anchor="middle" font-size="9.5" fill="#111">ACK 2</text></g>
</g>
</svg>

| Stop and wait | Stop and wait ARQ |
|---|---|
| No errors on the link | Errors possible, error control |
| No timer | Timeout timer |
| No numbers | Numbers in data and ACK |

It is a **1-bit sliding window protocol**: sender window 1, receiver window 1, so two numbers (0 and 1) are enough.

## The sliding window

During $t_t + 2t_p$ the sender could send $1 + 2a$ frames, but stop and wait sends only one. So let the sender send more frames before the first ACK comes.

Example: $t_t = 1$ ms, $t_p = 1.5$ ms. Stop and wait has $\eta = 1/(1+3) = 0.25$. With a window of 4 the link is always busy:

<svg viewBox="0 0 340 154" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,150" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,150" fill="none" stroke="#777" stroke-width="1.5"/>
<rect x="58" y="24" width="20" height="18" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="68.0" y="36.325" text-anchor="middle" font-size="9.5" fill="#111">0</text>
<polyline points="80,42 260,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,69 253.3,64.7 252.3,71.1" fill="#1a5fb4"/>
<polyline points="260,69 80,96" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,96 87.7,98.1 86.7,91.7" fill="#1e7e34"/>
<rect x="58" y="42" width="20" height="18" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="68.0" y="54.325" text-anchor="middle" font-size="9.5" fill="#111">1</text>
<polyline points="80,60 260,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,87 253.3,82.7 252.3,89.1" fill="#1a5fb4"/>
<polyline points="260,87 80,114" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,114 87.7,116.1 86.7,109.7" fill="#1e7e34"/>
<rect x="58" y="60" width="20" height="18" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="68.0" y="72.325" text-anchor="middle" font-size="9.5" fill="#111">2</text>
<polyline points="80,78 260,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,105 253.3,100.7 252.3,107.1" fill="#1a5fb4"/>
<polyline points="260,105 80,132" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,132 87.7,134.1 86.7,127.7" fill="#1e7e34"/>
<rect x="58" y="78" width="20" height="18" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="68.0" y="90.325" text-anchor="middle" font-size="9.5" fill="#111">3</text>
<polyline points="80,96 260,123" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,123 253.3,118.7 252.3,125.1" fill="#1a5fb4"/>
<polyline points="260,123 80,150" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,150 87.7,152.1 86.7,145.7" fill="#1e7e34"/>
<rect x="58" y="96" width="20" height="18" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="68.0" y="108.325" text-anchor="middle" font-size="9.5" fill="#111">4</text>
<text x="50" y="62" text-anchor="end" font-size="9.5" fill="#111">window</text>
<text x="50" y="73" text-anchor="end" font-size="9.5" fill="#111">of 4</text>
<text x="50" y="108" text-anchor="end" font-size="9.5" fill="#111">slides</text>
</g>
</svg>

When the ACK of frame 0 arrives, the window **slides** and frame 4 may be sent. The sender keeps each frame in its buffer until the ACK comes.

<svg viewBox="0 0 340 74" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="8" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="122.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">0</text><rect x="134" y="8" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="146.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">1</text><rect x="158" y="8" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">2</text><rect x="182" y="8" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="194.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">3</text><rect x="206" y="8" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="218.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">4</text><rect x="230" y="8" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="242.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">5</text><rect x="254" y="8" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="266.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">6</text><rect x="278" y="8" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="290.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">7</text><rect x="302" y="8" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="314.0" y="21.5" text-anchor="middle" font-size="10" fill="#111">8</text><rect x="110" y="5" width="96" height="26" fill="none" stroke="#1a5fb4" stroke-width="2.5"/><text x="104" y="22" text-anchor="end" font-size="9.5" fill="#111">before</text>
<rect x="110" y="44" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="122.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">0</text><rect x="134" y="44" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="146.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">1</text><rect x="158" y="44" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">2</text><rect x="182" y="44" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="194.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">3</text><rect x="206" y="44" width="24" height="20" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="218.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">4</text><rect x="230" y="44" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="242.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">5</text><rect x="254" y="44" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="266.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">6</text><rect x="278" y="44" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="290.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">7</text><rect x="302" y="44" width="24" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="314.0" y="57.5" text-anchor="middle" font-size="10" fill="#111">8</text><rect x="134" y="41" width="96" height="26" fill="none" stroke="#1a5fb4" stroke-width="2.5"/><text x="104" y="58" text-anchor="end" font-size="9.5" fill="#111">after ACK 1</text>
</g>
</svg>

$$\eta = \min\left(1, \frac{W}{1 + 2a}\right)$$

$W$ is the size of the sender window. For full use of the link $W \ge 1 + 2a$.

**Sequence numbers:** the two windows must never contain the same number with two meanings:

$$\text{numbers available} \ge W_s + W_r$$

With $m$ bits there are $2^m$ numbers, from 0 to $2^m - 1$.

### Go back N (GBN)

- Sender window **N**, receiver window **1**.
- The receiver accepts only the next frame in order. It **silently discards** damaged frames and frames out of order. Then the timer of the sender runs out.
- After a timeout the sender sends **all** frames of the window again, from the lost one.
- ACKs are mostly **cumulative**: ACK $k$ means that everything before $k$ has arrived. The receiver starts an ACK timer, and one ACK can cover several frames. It can also acknowledge a single frame.

<svg viewBox="0 0 340 112" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,108" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,108" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,40 253.0,36.2 252.5,42.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 27.7)"><text x="101.6" y="23.7" text-anchor="middle" font-size="9" fill="#111">0</text></g>
<polyline points="80,37 260,51" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,51 253.0,47.2 252.5,53.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 38.7)"><text x="101.6" y="34.7" text-anchor="middle" font-size="9" fill="#111">1</text></g>
<polyline points="80,48 260,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,62 253.0,58.2 252.5,64.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 49.7)"><text x="101.6" y="45.7" text-anchor="middle" font-size="9" fill="#111">2</text></g>
<polyline points="80,59 260,73" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,73 253.0,69.2 252.5,75.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 60.7)"><text x="101.6" y="56.7" text-anchor="middle" font-size="9" fill="#111">3</text></g>
<polyline points="260,76 80,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,100 87.7,102.3 86.8,95.8" fill="#1a5fb4"/><g transform="rotate(-7.6 170.0 88.0)"><text x="170.0" y="84.0" text-anchor="middle" font-size="9.5" fill="#111">ACK 4: all up to 3 received</text></g>
</g>
</svg>

**Why N + 1 numbers?** Take $N = 4$ with only 4 numbers (0 to 3). All four frames arrive, but the ACK is lost:

<svg viewBox="0 0 340 210" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,206" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,206" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,40 253.0,36.2 252.5,42.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 27.7)"><text x="101.6" y="23.7" text-anchor="middle" font-size="9" fill="#111">0</text></g>
<polyline points="80,39 260,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,53 253.0,49.2 252.5,55.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 40.7)"><text x="101.6" y="36.7" text-anchor="middle" font-size="9" fill="#111">1</text></g>
<polyline points="80,52 260,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,66 253.0,62.2 252.5,68.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 53.7)"><text x="101.6" y="49.7" text-anchor="middle" font-size="9" fill="#111">2</text></g>
<polyline points="80,65 260,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,79 253.0,75.2 252.5,81.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 66.7)"><text x="101.6" y="62.7" text-anchor="middle" font-size="9" fill="#111">3</text></g>
<polyline points="260,84 161.0,99.4" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,99.4 168.7,101.5 167.7,95.1" fill="#1a5fb4"/><polyline points="156.0,94.4 166.0,104.4" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,104.4 166.0,94.4" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-8.8 209.6 91.8)"><text x="209.6" y="87.8" text-anchor="middle" font-size="9.5" fill="#111">ACK lost</text></g>
<polyline points="80,26 68,26 68,128 80,128" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="80.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,128 260,142" fill="none" stroke="#c0392b" stroke-width="1.5"/><polygon points="260,142 253.0,138.2 252.5,144.7" fill="#c0392b"/><g transform="rotate(4.4 101.6 129.7)"><text x="101.6" y="125.7" text-anchor="middle" font-size="9" fill="#111">0</text></g>
<polyline points="80,141 260,155" fill="none" stroke="#c0392b" stroke-width="1.5"/><polygon points="260,155 253.0,151.2 252.5,157.7" fill="#c0392b"/><g transform="rotate(4.4 101.6 142.7)"><text x="101.6" y="138.7" text-anchor="middle" font-size="9" fill="#111">1</text></g>
<polyline points="80,154 260,168" fill="none" stroke="#c0392b" stroke-width="1.5"/><polygon points="260,168 253.0,164.2 252.5,170.7" fill="#c0392b"/><g transform="rotate(4.4 101.6 155.7)"><text x="101.6" y="151.7" text-anchor="middle" font-size="9" fill="#111">2</text></g>
<polyline points="80,167 260,181" fill="none" stroke="#c0392b" stroke-width="1.5"/><polygon points="260,181 253.0,177.2 252.5,183.7" fill="#c0392b"/><g transform="rotate(4.4 101.6 168.7)"><text x="101.6" y="164.7" text-anchor="middle" font-size="9" fill="#111">3</text></g>
<text x="264" y="80" text-anchor="start" font-size="9" fill="#111">waits for 0</text>
<text x="264" y="158" text-anchor="start" font-size="9" fill="#c0392b">accepts the</text>
<text x="264" y="169" text-anchor="start" font-size="9" fill="#c0392b">old 0: wrong</text>
</g>
</svg>

The receiver waits for a new frame 0 and accepts the old one. With 5 numbers it waits for 4, so nothing goes wrong:

<svg viewBox="0 0 340 210" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,206" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,206" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,40 253.0,36.2 252.5,42.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 27.7)"><text x="101.6" y="23.7" text-anchor="middle" font-size="9" fill="#111">0</text></g>
<polyline points="80,39 260,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,53 253.0,49.2 252.5,55.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 40.7)"><text x="101.6" y="36.7" text-anchor="middle" font-size="9" fill="#111">1</text></g>
<polyline points="80,52 260,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,66 253.0,62.2 252.5,68.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 53.7)"><text x="101.6" y="49.7" text-anchor="middle" font-size="9" fill="#111">2</text></g>
<polyline points="80,65 260,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,79 253.0,75.2 252.5,81.7" fill="#1a5fb4"/><g transform="rotate(4.4 101.6 66.7)"><text x="101.6" y="62.7" text-anchor="middle" font-size="9" fill="#111">3</text></g>
<polyline points="260,84 161.0,99.4" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,99.4 168.7,101.5 167.7,95.1" fill="#1a5fb4"/><polyline points="156.0,94.4 166.0,104.4" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,104.4 166.0,94.4" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-8.8 209.6 91.8)"><text x="209.6" y="87.8" text-anchor="middle" font-size="9.5" fill="#111">ACK lost</text></g>
<polyline points="80,26 68,26 68,128 80,128" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="80.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,128 260,142" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="260,142 253.0,138.2 252.5,144.7" fill="#1e7e34"/><g transform="rotate(4.4 101.6 129.7)"><text x="101.6" y="125.7" text-anchor="middle" font-size="9" fill="#111">0</text></g>
<polyline points="80,141 260,155" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="260,155 253.0,151.2 252.5,157.7" fill="#1e7e34"/><g transform="rotate(4.4 101.6 142.7)"><text x="101.6" y="138.7" text-anchor="middle" font-size="9" fill="#111">1</text></g>
<polyline points="80,154 260,168" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="260,168 253.0,164.2 252.5,170.7" fill="#1e7e34"/><g transform="rotate(4.4 101.6 155.7)"><text x="101.6" y="151.7" text-anchor="middle" font-size="9" fill="#111">2</text></g>
<polyline points="80,167 260,181" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="260,181 253.0,177.2 252.5,183.7" fill="#1e7e34"/><g transform="rotate(4.4 101.6 168.7)"><text x="101.6" y="164.7" text-anchor="middle" font-size="9" fill="#111">3</text></g>
<text x="264" y="80" text-anchor="start" font-size="9" fill="#111">waits for 4</text>
<text x="264" y="158" text-anchor="start" font-size="9" fill="#1e7e34">not 4:</text>
<text x="264" y="169" text-anchor="start" font-size="9" fill="#1e7e34">discarded</text>
</g>
</svg>

$$N \le 2^m - 1$$

### Selective repeat (SR)

- Sender window = receiver window = **N**.
- The receiver **accepts frames out of order**, keeps them in its buffer and sorts them. So it has more work.
- Each frame has its own ACK. For a damaged frame the receiver sends a **negative acknowledgement (NAK)**, so the sender does not have to wait for the timeout.
- Only the lost or damaged frame is sent again. This is good for links with many errors.

**Why 2N numbers?** With 2 bits (numbers 0 to 3) and a window of 3:

<svg viewBox="0 0 340 184" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,208" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,208" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,40 253.0,36.2 252.5,42.7" fill="#1a5fb4"/><g transform="rotate(4.4 134.0 30.2)"><text x="134.0" y="26.2" text-anchor="middle" font-size="9.5" fill="#111">frame 0</text></g>
<polyline points="260,41 161.0,48.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,48.7 168.5,51.4 168.0,44.9" fill="#1a5fb4"/><polyline points="156.0,43.7 166.0,53.7" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,53.7 166.0,43.7" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-4.4 209.6 44.9)"><text x="209.6" y="56.9" text-anchor="middle" font-size="9.5" fill="#111">ACK 1</text></g>
<polyline points="80,56 260,70" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,70 253.0,66.2 252.5,72.7" fill="#1a5fb4"/><g transform="rotate(4.4 134.0 60.2)"><text x="134.0" y="56.2" text-anchor="middle" font-size="9.5" fill="#111">frame 1</text></g>
<polyline points="260,71 161.0,78.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,78.7 168.5,81.4 168.0,74.9" fill="#1a5fb4"/><polyline points="156.0,73.7 166.0,83.7" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,83.7 166.0,73.7" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-4.4 209.6 74.9)"><text x="209.6" y="86.9" text-anchor="middle" font-size="9.5" fill="#111">ACK 2</text></g>
<polyline points="80,86 260,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,100 253.0,96.2 252.5,102.7" fill="#1a5fb4"/><g transform="rotate(4.4 134.0 90.2)"><text x="134.0" y="86.2" text-anchor="middle" font-size="9.5" fill="#111">frame 2</text></g>
<polyline points="260,101 161.0,108.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,108.7 168.5,111.4 168.0,104.9" fill="#1a5fb4"/><polyline points="156.0,103.7 166.0,113.7" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,113.7 166.0,103.7" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-4.4 209.6 104.9)"><text x="209.6" y="116.9" text-anchor="middle" font-size="9.5" fill="#111">ACK 3</text></g>
<polyline points="80,26 68,26 68,124 80,124" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="78.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,124 260,140" fill="none" stroke="#c0392b" stroke-width="1.5"/><polygon points="260,140 253.0,136.1 252.4,142.6" fill="#c0392b"/><g transform="rotate(5.1 170.0 132.0)"><text x="170.0" y="128.0" text-anchor="middle" font-size="9.5" fill="#111">frame 0 again</text></g>
<text x="170" y="160" text-anchor="middle" font-size="10" fill="#111">receiver window now: 3, 0, 1</text>
<text x="170" y="176" text-anchor="middle" font-size="10" fill="#c0392b">old frame 0 is accepted as a new one</text>
</g>
</svg>

With a window of 2:

<svg viewBox="0 0 340 154" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,178" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,178" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,40 253.0,36.2 252.5,42.7" fill="#1a5fb4"/><g transform="rotate(4.4 134.0 30.2)"><text x="134.0" y="26.2" text-anchor="middle" font-size="9.5" fill="#111">frame 0</text></g>
<polyline points="260,41 161.0,48.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,48.7 168.5,51.4 168.0,44.9" fill="#1a5fb4"/><polyline points="156.0,43.7 166.0,53.7" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,53.7 166.0,43.7" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-4.4 209.6 44.9)"><text x="209.6" y="56.9" text-anchor="middle" font-size="9.5" fill="#111">ACK 1</text></g>
<polyline points="80,56 260,70" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,70 253.0,66.2 252.5,72.7" fill="#1a5fb4"/><g transform="rotate(4.4 134.0 60.2)"><text x="134.0" y="56.2" text-anchor="middle" font-size="9.5" fill="#111">frame 1</text></g>
<polyline points="260,71 161.0,78.7" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,78.7 168.5,81.4 168.0,74.9" fill="#1a5fb4"/><polyline points="156.0,73.7 166.0,83.7" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,83.7 166.0,73.7" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-4.4 209.6 74.9)"><text x="209.6" y="86.9" text-anchor="middle" font-size="9.5" fill="#111">ACK 2</text></g>
<polyline points="80,26 68,26 68,94 80,94" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="63.0" text-anchor="end" font-size="9.5" fill="#c0392b">timeout</text>
<polyline points="80,94 260,110" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="260,110 253.0,106.1 252.4,112.6" fill="#1e7e34"/><g transform="rotate(5.1 170.0 102.0)"><text x="170.0" y="98.0" text-anchor="middle" font-size="9.5" fill="#111">frame 0 again</text></g>
<text x="170" y="130" text-anchor="middle" font-size="10" fill="#111">receiver window now: 2, 3</text>
<text x="170" y="146" text-anchor="middle" font-size="10" fill="#1e7e34">old frame 0 is not in it: no mistake</text>
</g>
</svg>

$$N \le 2^{m-1}$$

### Comparison

| | S&W ARQ | GBN | SR |
|---|:-:|:-:|:-:|
| Efficiency | $\frac{1}{1+2a}$ | $\frac{N}{1+2a}$ | $\frac{N}{1+2a}$ |
| Sender window | 1 | N | N |
| Receiver window | 1 | 1 | N |
| Numbers | 2 | N + 1 | 2N |
| Out of order | – | Discard | Keep |
| Repeat | 1 frame | Window | 1 frame |

The efficiency can never be more than 1.

> [!IMPORTANT]
> Steps for "minimum number of bits": (1) $1 + 2a$, times the utilization you need. (2) Round **up** to get $W$. (3) Numbers: $W + 1$ for GBN, $2W$ for SR. (4) $\lceil\log_2\rceil$.

**Piggybacking:** if data flows in both directions, the ACK travels inside a data frame. This saves separate ACK frames.

## TCP: segments and numbers

- TCP takes a stream of bytes from the application, without a limit, and cuts it into **segments**.
- **Every byte has a number.** The first number is random, between 0 and $2^{32} - 1$ (initial sequence number, ISN).
- **Sequence number** of a segment: number of its first data byte.
- **Acknowledgement number:** number of the **next byte expected**. It is cumulative.

<svg viewBox="0 0 340 84" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="32" y="14" text-anchor="middle" font-size="10" fill="#111">10</text><rect x="20" y="20" width="24" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="32.0" y="34.5" text-anchor="middle" font-size="10" fill="#111">B</text>
<text x="56" y="14" text-anchor="middle" font-size="10" fill="#111">11</text><rect x="44" y="20" width="24" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="56.0" y="34.5" text-anchor="middle" font-size="10" fill="#111">B</text>
<text x="80" y="14" text-anchor="middle" font-size="10" fill="#111">12</text><rect x="68" y="20" width="24" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="80.0" y="34.5" text-anchor="middle" font-size="10" fill="#111">B</text>
<text x="104" y="14" text-anchor="middle" font-size="10" fill="#111">13</text><rect x="92" y="20" width="24" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="104.0" y="34.5" text-anchor="middle" font-size="10" fill="#111">B</text>
<polyline points="122,31 227,31" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="227,31 220,27 220,35" fill="#1a5fb4"/>
<text x="174" y="25" text-anchor="middle" font-size="9.5" fill="#111">sequence number 10</text>
<rect x="228" y="16" width="104" height="46" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="280.0" y="42.85" text-anchor="middle" font-size="11" fill="#111">Receiver</text>
<polyline points="228,54 21,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="21,54 28,50 28,58" fill="#1a5fb4"/>
<text x="124" y="68" text-anchor="middle" font-size="9.5" fill="#111">acknowledgement number 14</text>
<text x="170" y="82" text-anchor="middle" font-size="9.5" fill="#111">bytes 10 to 13 received, next expected: 14</text>
</g>
</svg>

### The TCP header (20 to 60 bytes)

<svg viewBox="0 0 340 188" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="11" text-anchor="middle" font-size="8.5" fill="#111">0</text>
<text x="88" y="11" text-anchor="middle" font-size="8.5" fill="#111">8</text>
<text x="170" y="11" text-anchor="middle" font-size="8.5" fill="#111">16</text>
<text x="252" y="11" text-anchor="middle" font-size="8.5" fill="#111">24</text>
<text x="334" y="11" text-anchor="middle" font-size="8.5" fill="#111">31</text>
<rect x="6" y="16" width="164.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="88.0" y="28.0" text-anchor="middle" font-size="9" fill="#111">Source port</text>
<text x="88.0" y="39.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="170.0" y="16" width="164.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="252.0" y="28.0" text-anchor="middle" font-size="9" fill="#111">Destination port</text>
<text x="252.0" y="39.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="6" y="44" width="328.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="61.5" text-anchor="middle" font-size="9" fill="#111">Sequence number (32)</text>
<rect x="6" y="72" width="328.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="89.5" text-anchor="middle" font-size="9" fill="#111">Acknowledgement number (32)</text>
<rect x="6" y="100" width="41.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="26.5" y="112.0" text-anchor="middle" font-size="9" fill="#111">HLEN</text>
<text x="26.5" y="123.0" text-anchor="middle" font-size="9" fill="#111">4</text>
<rect x="47.0" y="100" width="61.5" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="77.8" y="112.0" text-anchor="middle" font-size="9" fill="#111">Reserved</text>
<text x="77.8" y="123.0" text-anchor="middle" font-size="9" fill="#111">6</text>
<rect x="108.5" y="100" width="10.25" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="113.6" y="109.0" text-anchor="middle" font-size="7.5" fill="#111">U</text>
<text x="113.6" y="117.5" text-anchor="middle" font-size="7.5" fill="#111">R</text>
<text x="113.6" y="126.0" text-anchor="middle" font-size="7.5" fill="#111">G</text>
<rect x="118.75" y="100" width="10.25" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="123.9" y="109.0" text-anchor="middle" font-size="7.5" fill="#111">A</text>
<text x="123.9" y="117.5" text-anchor="middle" font-size="7.5" fill="#111">C</text>
<text x="123.9" y="126.0" text-anchor="middle" font-size="7.5" fill="#111">K</text>
<rect x="129.0" y="100" width="10.25" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="134.1" y="109.0" text-anchor="middle" font-size="7.5" fill="#111">P</text>
<text x="134.1" y="117.5" text-anchor="middle" font-size="7.5" fill="#111">S</text>
<text x="134.1" y="126.0" text-anchor="middle" font-size="7.5" fill="#111">H</text>
<rect x="139.25" y="100" width="10.25" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="144.4" y="109.0" text-anchor="middle" font-size="7.5" fill="#111">R</text>
<text x="144.4" y="117.5" text-anchor="middle" font-size="7.5" fill="#111">S</text>
<text x="144.4" y="126.0" text-anchor="middle" font-size="7.5" fill="#111">T</text>
<rect x="149.5" y="100" width="10.25" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="154.6" y="109.0" text-anchor="middle" font-size="7.5" fill="#111">S</text>
<text x="154.6" y="117.5" text-anchor="middle" font-size="7.5" fill="#111">Y</text>
<text x="154.6" y="126.0" text-anchor="middle" font-size="7.5" fill="#111">N</text>
<rect x="159.75" y="100" width="10.25" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="164.9" y="109.0" text-anchor="middle" font-size="7.5" fill="#111">F</text>
<text x="164.9" y="117.5" text-anchor="middle" font-size="7.5" fill="#111">I</text>
<text x="164.9" y="126.0" text-anchor="middle" font-size="7.5" fill="#111">N</text>
<rect x="170.0" y="100" width="164.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="252.0" y="112.0" text-anchor="middle" font-size="9" fill="#111">Window size</text>
<text x="252.0" y="123.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="6" y="128" width="164.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="88.0" y="140.0" text-anchor="middle" font-size="9" fill="#111">Checksum</text>
<text x="88.0" y="151.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="170.0" y="128" width="164.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="252.0" y="140.0" text-anchor="middle" font-size="9" fill="#111">Urgent pointer</text>
<text x="252.0" y="151.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="6" y="156" width="328.0" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="173.5" text-anchor="middle" font-size="9" fill="#111">Options and padding (0 to 40 bytes)</text>
</g>
</svg>

| Field | Bits | Meaning |
|---|:-:|---|
| Ports | 16 each | Sending and receiving process |
| Sequence number | 32 | First data byte of the segment |
| Ack number | 32 | Next byte expected |
| HLEN | 4 | Header length in units of 4 bytes, 5 to 15 |
| Reserved | 6 | Two of them are used today for ECN |
| Flags | 6 | See below |
| Window | 16 | Free space of the receiver, 0 to 65535 bytes |
| Checksum | 16 | Required in TCP |
| Urgent pointer | 16 | Valid only with URG = 1 |
| Options | 0–40 bytes | MSS, window scale, SACK |

Minimum: 5 rows × 4 = 20 bytes. Maximum: 20 + 40 = 60 bytes.

| Flag | Meaning |
|---|---|
| URG | The urgent pointer is valid |
| ACK | The acknowledgement number is valid. 1 in all segments except the first SYN |
| PSH | Give the data to the application at once. It has no priority over other data |
| RST | Something is wrong: end the connection at once. Data on the way may be lost |
| SYN | The sequence number is the initial sequence number |
| FIN | The sender has no more data |

**Urgent data:** last urgent byte = sequence number + urgent pointer, so the number of urgent bytes is pointer + 1. (This is the rule of the PDF. In newer documents the pointer shows the byte **after** the urgent data.)

**Checksum:** it covers a pseudo header from IP, the TCP header and the data. Wrong segments are discarded.

<svg viewBox="0 0 340 160" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="11" text-anchor="middle" font-size="8.5" fill="#111">0</text>
<text x="88" y="11" text-anchor="middle" font-size="8.5" fill="#111">8</text>
<text x="170" y="11" text-anchor="middle" font-size="8.5" fill="#111">16</text>
<text x="252" y="11" text-anchor="middle" font-size="8.5" fill="#111">24</text>
<text x="334" y="11" text-anchor="middle" font-size="8.5" fill="#111">31</text>
<rect x="6" y="16" width="328.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="33.5" text-anchor="middle" font-size="9" fill="#111">Source IP address (32)</text>
<rect x="6" y="44" width="328.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="61.5" text-anchor="middle" font-size="9" fill="#111">Destination IP address (32)</text>
<rect x="6" y="72" width="82.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="47.0" y="89.5" text-anchor="middle" font-size="9" fill="#111">All 0</text>
<rect x="88.0" y="72" width="82.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="129.0" y="84.0" text-anchor="middle" font-size="9" fill="#111">Protocol</text>
<text x="129.0" y="95.0" text-anchor="middle" font-size="9" fill="#111">8</text>
<rect x="170.0" y="72" width="164.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="252.0" y="84.0" text-anchor="middle" font-size="9" fill="#111">TCP length</text>
<text x="252.0" y="95.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="6" y="100" width="328.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="117.5" text-anchor="middle" font-size="9" fill="#111">TCP header</text>
<rect x="6" y="128" width="328.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="145.5" text-anchor="middle" font-size="9" fill="#111">Data (with padding to 16 bits)</text>
</g>
</svg>

### Wrap-around time

<svg viewBox="0 0 340 62" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="20" y="18" width="300" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/>
<rect x="150" y="18" width="170" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="20" y="12" text-anchor="middle" font-size="10" fill="#111">0</text>
<text x="150" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">S</text>
<text x="312" y="12" text-anchor="middle" font-size="10" fill="#111">2³² − 1</text>
<text x="235" y="33" text-anchor="middle" font-size="10" fill="#111">first: S to the end</text>
<text x="85" y="33" text-anchor="middle" font-size="10" fill="#111">then: 0 to S − 1</text>
<text x="170" y="56" text-anchor="middle" font-size="10" fill="#111">after one round the same numbers come again</text>
</g>
</svg>

The **wrap-around time** is the time until all sequence numbers are used once. With bandwidth $B$ in **bytes** per second:

$$T_{wrap} = \frac{2^{32}}{B}$$

An old segment that was delayed must not be mixed up with a new one that has the same number:

<svg viewBox="0 0 340 122" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,118" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,118" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,40 253.0,36.2 252.5,42.7" fill="#1a5fb4"/><g transform="rotate(4.4 152.0 31.6)"><text x="152.0" y="27.6" text-anchor="middle" font-size="9.5" fill="#111">7–10</text></g>
<polyline points="80,42 150,48 200,70 232,98" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="232,98 260,106" fill="none" stroke="#c0392b" stroke-width="1.5"/><polygon points="260,106 253.9,100.9 252.1,107.1" fill="#c0392b"/>
<text x="112" y="58" text-anchor="middle" font-size="9" fill="#c0392b">11–14 delayed</text>
<polyline points="80,66 260,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,80 253.0,76.2 252.5,82.7" fill="#1a5fb4"/><g transform="rotate(4.4 116.0 68.8)"><text x="116.0" y="80.8" text-anchor="middle" font-size="9.5" fill="#111">15–18</text></g>
<text x="90" y="106" text-anchor="start" font-size="9" fill="#111">new 11–14</text>
<polyline points="80,86 260,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,100 253.0,96.2 252.5,102.7" fill="#1a5fb4"/>
<text x="170" y="118" text-anchor="middle" font-size="9" fill="#111"></text>
</g>
</svg>

So the wrap-around time must be longer than the **maximum segment lifetime (MSL)**:

$$2^m > B \times \text{MSL}$$

The PDF uses 180 seconds for the lifetime. Use the value that the question gives.

## Connection: open, send, close

TCP is **connection-oriented**: open the connection, transfer data, close it. Only the two end hosts know about the connection. The path through the network is **not** reserved.

### Three-way handshake

<svg viewBox="0 0 340 162" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Client</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Server</text><polyline points="80,18 80,158" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,158" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,58 253.4,53.5 252.2,59.9" fill="#1a5fb4"/><g transform="rotate(10.1 170.0 42.0)"><text x="170.0" y="38.0" text-anchor="middle" font-size="9.5" fill="#111">SYN = 1, seq = 11</text></g>
<polyline points="260,64 80,96" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,96 87.8,97.9 86.6,91.5" fill="#1a5fb4"/><g transform="rotate(-10.1 170.0 80.0)"><text x="170.0" y="76.0" text-anchor="middle" font-size="9.5" fill="#111">SYN = 1, ACK = 1</text></g>
<polyline points="260,64 80,96" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,96 87.8,97.9 86.6,91.5" fill="#1a5fb4"/><g transform="rotate(-10.1 170.0 80.0)"><text x="170.0" y="92.0" text-anchor="middle" font-size="9.5" fill="#111">seq = 51, ack = 12</text></g>
<polyline points="80,104 260,136" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,136 253.4,131.5 252.2,137.9" fill="#1a5fb4"/><g transform="rotate(10.1 170.0 120.0)"><text x="170.0" y="116.0" text-anchor="middle" font-size="9.5" fill="#111">ACK = 1</text></g>
<polyline points="80,104 260,136" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,136 253.4,131.5 252.2,137.9" fill="#1a5fb4"/><g transform="rotate(10.1 170.0 120.0)"><text x="170.0" y="132.0" text-anchor="middle" font-size="9.5" fill="#111">seq = 12, ack = 52</text></g>
<text x="74" y="24" text-anchor="end" font-size="8.5" fill="#111">SYN-SENT</text>
<text x="74" y="100" text-anchor="end" font-size="8.5" fill="#111">ESTABLISHED</text>
<text x="266" y="24" text-anchor="start" font-size="8.5" fill="#111">LISTEN</text>
<text x="266" y="62" text-anchor="start" font-size="8.5" fill="#111">SYN-RCVD</text>
<text x="266" y="140" text-anchor="start" font-size="8.5" fill="#111">ESTABLISHED</text>
</g>
</svg>

| Step | Flags | seq | ack | Options |
|:-:|---|:-:|:-:|---|
| 1 | SYN | 11 | – | MSS 1460, window 29200 |
| 2 | SYN, ACK | 51 | 12 | MSS 556, window 5560 |
| 3 | ACK | 12 | 52 | – |

- **MSS** (maximum segment size) is the largest amount of **data** in a segment that a side wants to receive. It is in the options of the SYN segments.
- **SYN** and **SYN + ACK** carry no data here, but each uses **one** sequence number. So the server asks for 12, not 11.
- A **pure ACK** uses no sequence number.
- Window sizes above 65535 need the window scale option.

| SYN | ACK | Segment |
|:-:|:-:|---|
| 1 | 0 | Request |
| 1 | 1 | Reply |
| 0 | 1 | Data or pure ACK |
| 0 | 0 | Not in a normal connection |

### Data transfer

The client sends 11 bytes, then the server sends 20 bytes:

<svg viewBox="0 0 340 104" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Client</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Server</text><polyline points="80,18 80,100" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,100" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,52" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,52 253.2,47.7 252.3,54.2" fill="#1a5fb4"/><g transform="rotate(8.2 170.0 39.0)"><text x="170.0" y="35.0" text-anchor="middle" font-size="9.5" fill="#111">seq = 12, ack = 52</text></g>
<polyline points="80,26 260,52" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,52 253.2,47.7 252.3,54.2" fill="#1a5fb4"/><g transform="rotate(8.2 170.0 39.0)"><text x="170.0" y="51.0" text-anchor="middle" font-size="9.5" fill="#111">11 bytes: 12 to 22</text></g>
<polyline points="260,60 80,86" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,86 87.7,88.2 86.8,81.7" fill="#1a5fb4"/><g transform="rotate(-8.2 170.0 73.0)"><text x="170.0" y="69.0" text-anchor="middle" font-size="9.5" fill="#111">seq = 52, ack = 23</text></g>
<polyline points="260,60 80,86" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,86 87.7,88.2 86.8,81.7" fill="#1a5fb4"/><g transform="rotate(-8.2 170.0 73.0)"><text x="170.0" y="85.0" text-anchor="middle" font-size="9.5" fill="#111">20 bytes: 52 to 71</text></g>
</g>
</svg>

The server's segment carries data and an ACK together (piggybacking). If the server has no data when its ACK timer runs out, it sends a pure ACK.

<svg viewBox="0 0 340 96" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="85" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Piggybacking</text>
<text x="255" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Pure ACK</text>
<polyline points="30,18 30,92" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="140,18 140,92" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="200,18 200,92" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="310,18 310,92" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="30,26 140,42" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140,42 133.2,37.7 132.3,44.2" fill="#1a5fb4"/><g transform="rotate(8.3 85.0 34.0)"><text x="85.0" y="30.0" text-anchor="middle" font-size="9.5" fill="#111">data</text></g>
<polyline points="140,62 30,78" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="30,78 37.7,80.2 36.8,73.7" fill="#1a5fb4"/><g transform="rotate(-8.3 85.0 70.0)"><text x="85.0" y="66.0" text-anchor="middle" font-size="9.5" fill="#111">ACK + data</text></g>
<polyline points="200,26 310,42" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="310,42 303.2,37.7 302.3,44.2" fill="#1a5fb4"/><g transform="rotate(8.3 255.0 34.0)"><text x="255.0" y="30.0" text-anchor="middle" font-size="9.5" fill="#111">data</text></g>
<polyline points="310,62 200,78" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,78 207.7,80.2 206.8,73.7" fill="#1a5fb4"/><g transform="rotate(-8.3 255.0 70.0)"><text x="255.0" y="66.0" text-anchor="middle" font-size="9.5" fill="#111">ACK</text></g>
<text x="146" y="56" text-anchor="start" font-size="9" fill="#111">wait</text>
<text x="316" y="56" text-anchor="start" font-size="8" fill="#111">wait</text>
</g>
</svg>

### Closing

Either side can begin. Each direction is closed on its own with a **FIN**, and a FIN uses **one** sequence number.

<svg viewBox="0 0 340 232" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Client</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Server</text><polyline points="80,18 80,228" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,228" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,26 260,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,54 253.3,49.7 252.3,56.1" fill="#1a5fb4"/><g transform="rotate(8.8 170.0 40.0)"><text x="170.0" y="36.0" text-anchor="middle" font-size="9.5" fill="#111">FIN, seq = 23, ack = 72</text></g>
<polyline points="260,62 80,90" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,90 87.7,92.1 86.7,85.7" fill="#1a5fb4"/><g transform="rotate(-8.8 170.0 76.0)"><text x="170.0" y="72.0" text-anchor="middle" font-size="9.5" fill="#111">ACK, seq = 72, ack = 24</text></g>
<text x="170" y="108" text-anchor="middle" font-size="9.5" fill="#1e7e34">server may still send data: 72 to 90</text>
<polyline points="260,118 80,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,146 87.7,148.1 86.7,141.7" fill="#1a5fb4"/><g transform="rotate(-8.8 170.0 132.0)"><text x="170.0" y="128.0" text-anchor="middle" font-size="9.5" fill="#111">FIN, seq = 91, ack = 24</text></g>
<polyline points="80,154 260,182" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,182 253.3,177.7 252.3,184.1" fill="#1a5fb4"/><g transform="rotate(8.8 170.0 168.0)"><text x="170.0" y="164.0" text-anchor="middle" font-size="9.5" fill="#111">ACK, seq = 24, ack = 92</text></g>
<text x="74" y="30" text-anchor="end" font-size="8.5" fill="#111">FIN-WAIT-1</text>
<text x="74" y="94" text-anchor="end" font-size="8.5" fill="#111">FIN-WAIT-2</text>
<text x="74" y="150" text-anchor="end" font-size="8.5" fill="#111">TIME-WAIT</text>
<polyline points="62,158 62,210" fill="none" stroke="#c0392b" stroke-width="1.5"/>
<text x="58" y="186" text-anchor="end" font-size="9" fill="#c0392b">2 MSL</text>
<text x="74" y="222" text-anchor="end" font-size="8.5" fill="#111">CLOSED</text>
<text x="266" y="62" text-anchor="start" font-size="8.5" fill="#111">CLOSE-WAIT</text>
<text x="266" y="118" text-anchor="start" font-size="8.5" fill="#111">LAST-ACK</text>
<text x="266" y="186" text-anchor="start" font-size="8.5" fill="#111">CLOSED</text>
</g>
</svg>

1. Client: FIN. It goes to FIN-WAIT-1 and sends no more data.
2. Server: ACK. It goes to CLOSE-WAIT, and the client to FIN-WAIT-2. The connection is **half closed**: the server can still send data, and the client still sends ACKs.
3. Server: FIN. It goes to LAST-ACK.
4. Client: ACK. It waits in **TIME-WAIT** for 2 MSL (1 to 4 minutes, it depends on the system), then CLOSED.

**Why TIME-WAIT?** If the last ACK is lost, the client can send it again. And old segments disappear before a new connection uses the same ports.

### State diagram

<svg viewBox="0 0 340 310" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="60" y="11" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Client</text>
<text x="232" y="11" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Server</text>
<rect x="8" y="18" width="104" height="22" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="60.0" y="32.325" text-anchor="middle" font-size="9.5" fill="#111">CLOSED</text>
<polyline points="28,40 28,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28,61 24,54 32,54" fill="#1a5fb4"/>
<text x="36" y="54" text-anchor="start" font-size="8.8" fill="#111">connect / SYN</text>
<rect x="8" y="62" width="104" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="60.0" y="76.325" text-anchor="middle" font-size="9.5" fill="#111">SYN-SENT</text>
<polyline points="28,84 28,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28,105 24,98 32,98" fill="#1a5fb4"/>
<text x="36" y="98" text-anchor="start" font-size="8.8" fill="#111">SYN+ACK / ACK</text>
<rect x="8" y="106" width="104" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="60.0" y="120.325" text-anchor="middle" font-size="9.5" fill="#111">ESTABLISHED</text>
<polyline points="28,128 28,149" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28,149 24,142 32,142" fill="#1a5fb4"/>
<text x="36" y="142" text-anchor="start" font-size="8.8" fill="#111">close / FIN</text>
<rect x="8" y="150" width="104" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="60.0" y="164.325" text-anchor="middle" font-size="9.5" fill="#111">FIN-WAIT-1</text>
<polyline points="28,172 28,193" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28,193 24,186 32,186" fill="#1a5fb4"/>
<text x="36" y="186" text-anchor="start" font-size="8.8" fill="#111">ACK / –</text>
<rect x="8" y="194" width="104" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="60.0" y="208.325" text-anchor="middle" font-size="9.5" fill="#111">FIN-WAIT-2</text>
<polyline points="28,216 28,237" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28,237 24,230 32,230" fill="#1a5fb4"/>
<text x="36" y="230" text-anchor="start" font-size="8.8" fill="#111">FIN / ACK</text>
<rect x="8" y="238" width="104" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="60.0" y="252.325" text-anchor="middle" font-size="9.5" fill="#111">TIME-WAIT</text>
<polyline points="28,260 28,281" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28,281 24,274 32,274" fill="#1a5fb4"/>
<text x="36" y="274" text-anchor="start" font-size="8.8" fill="#111">2 MSL over / –</text>
<rect x="8" y="282" width="104" height="22" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="60.0" y="296.325" text-anchor="middle" font-size="9.5" fill="#111">CLOSED</text>
<rect x="180" y="18" width="104" height="22" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="232.0" y="32.325" text-anchor="middle" font-size="9.5" fill="#111">CLOSED</text>
<polyline points="200,40 200,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,61 196,54 204,54" fill="#1a5fb4"/>
<text x="208" y="54" text-anchor="start" font-size="8.8" fill="#111">listen / –</text>
<rect x="180" y="62" width="104" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="232.0" y="76.325" text-anchor="middle" font-size="9.5" fill="#111">LISTEN</text>
<polyline points="200,84 200,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,105 196,98 204,98" fill="#1a5fb4"/>
<text x="208" y="98" text-anchor="start" font-size="8.8" fill="#111">SYN / SYN+ACK</text>
<rect x="180" y="106" width="104" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="232.0" y="120.325" text-anchor="middle" font-size="9.5" fill="#111">SYN-RCVD</text>
<polyline points="200,128 200,149" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,149 196,142 204,142" fill="#1a5fb4"/>
<text x="208" y="142" text-anchor="start" font-size="8.8" fill="#111">ACK / –</text>
<rect x="180" y="150" width="104" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="232.0" y="164.325" text-anchor="middle" font-size="9.5" fill="#111">ESTABLISHED</text>
<polyline points="200,172 200,193" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,193 196,186 204,186" fill="#1a5fb4"/>
<text x="208" y="186" text-anchor="start" font-size="8.8" fill="#111">FIN / ACK</text>
<rect x="180" y="194" width="104" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="232.0" y="208.325" text-anchor="middle" font-size="9.5" fill="#111">CLOSE-WAIT</text>
<polyline points="200,216 200,237" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,237 196,230 204,230" fill="#1a5fb4"/>
<text x="208" y="230" text-anchor="start" font-size="8.8" fill="#111">close / FIN</text>
<rect x="180" y="238" width="104" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="232.0" y="252.325" text-anchor="middle" font-size="9.5" fill="#111">LAST-ACK</text>
<polyline points="200,260 200,281" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,281 196,274 204,274" fill="#1a5fb4"/>
<text x="208" y="274" text-anchor="start" font-size="8.8" fill="#111">ACK / –</text>
<rect x="180" y="282" width="104" height="22" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="232.0" y="296.325" text-anchor="middle" font-size="9.5" fill="#111">CLOSED</text>
</g>
</svg>

The label means "event / segment that is sent". Other transitions:

| From | Event / sent | To |
|---|---|---|
| LISTEN | send / SYN | SYN-SENT |
| SYN-RCVD | RST / – | LISTEN |
| SYN-RCVD | timeout / RST | CLOSED |
| SYN-RCVD | close / FIN | FIN-WAIT-1 |
| SYN-SENT | SYN / SYN+ACK (both open at once) | SYN-RCVD |
| SYN-SENT | close, timeout or RST / – | CLOSED |
| FIN-WAIT-1 | FIN / ACK (both close at once) | CLOSING |
| CLOSING | ACK / – | TIME-WAIT |
| FIN-WAIT-1 | FIN+ACK / ACK (three-way close) | TIME-WAIT |

## Flow control in TCP

The receiver writes the free space of its buffer into the **window** field of every segment.

<svg viewBox="0 0 340 66" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="10" y="18" width="90" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="55.0" y="33.325" text-anchor="middle" font-size="9.5" fill="#111">read by app</text>
<rect x="100" y="18" width="90" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="145.0" y="33.325" text-anchor="middle" font-size="9.5" fill="#111">waiting in buffer</text>
<rect x="190" y="18" width="140" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="260.0" y="33.5" text-anchor="middle" font-size="10" fill="#111">free = rwnd</text>
<polyline points="100,46 100,52 330,52 330,46" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="215" y="64" text-anchor="middle" font-size="9.5" fill="#111">receive buffer</text>
</g>
</svg>

$$\text{rwnd} = \text{buffer} - \text{bytes not yet read}$$

The sender may have at most this many bytes without an ACK:

$$\text{swnd} = \min(\text{rwnd}, \text{cwnd})$$

If rwnd = 0, the sender stops (see the persistence timer).

## Error control in TCP

TCP has three tools: **checksum, acknowledgement, timeout**. It finds lost, damaged and out-of-order segments. A segment is sent again in two cases:

| Case | Meaning | Congestion |
|---|---|---|
| Timeout | No ACKs at all | Strong |
| 3 duplicate ACKs | Later segments still arrive | Mild |

**Fast retransmit:** S2 is lost. S3, S4 and S5 each cause another "ACK 2". After the **third duplicate** (the fourth ACK 2 in total) the sender repeats S2 without waiting for the timeout.

<svg viewBox="0 0 340 206" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,202" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,202" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="80,24 260,42" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,42 253.1,38.0 252.4,44.5" fill="#1a5fb4"/><g transform="rotate(5.7 98.0 25.8)"><text x="98.0" y="21.8" text-anchor="middle" font-size="9" fill="#111">S1</text></g>
<polyline points="80,38 179.0,47.9" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="179.0,47.9 172.1,43.9 171.4,50.4" fill="#1a5fb4"/><polyline points="174.0,42.9 184.0,52.9" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="174.0,52.9 184.0,42.9" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(5.7 130.4 43.0)"><text x="130.4" y="39.0" text-anchor="middle" font-size="9" fill="#111">S2</text></g>
<polyline points="80,52 260,70" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,70 253.1,66.0 252.4,72.5" fill="#1a5fb4"/><g transform="rotate(5.7 98.0 53.8)"><text x="98.0" y="49.8" text-anchor="middle" font-size="9" fill="#111">S3</text></g>
<polyline points="80,66 260,84" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,84 253.1,80.0 252.4,86.5" fill="#1a5fb4"/><g transform="rotate(5.7 98.0 67.8)"><text x="98.0" y="63.8" text-anchor="middle" font-size="9" fill="#111">S4</text></g>
<polyline points="80,80 260,98" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,98 253.1,94.0 252.4,100.5" fill="#1a5fb4"/><g transform="rotate(5.7 98.0 81.8)"><text x="98.0" y="77.8" text-anchor="middle" font-size="9" fill="#111">S5</text></g>
<polyline points="260,44 80,88" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,88 87.9,89.4 86.3,83.1" fill="#1e7e34"/><g transform="rotate(-13.7 206.0 57.2)"><text x="206.0" y="53.2" text-anchor="middle" font-size="8.5" fill="#111">ACK 2</text></g>
<polyline points="260,72 80,116" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,116 87.9,117.4 86.3,111.1" fill="#1e7e34"/><g transform="rotate(-13.7 206.0 85.2)"><text x="206.0" y="81.2" text-anchor="middle" font-size="8.5" fill="#111">ACK 2 (dup. 1)</text></g>
<polyline points="260,90 80,134" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,134 87.9,135.4 86.3,129.1" fill="#1e7e34"/><g transform="rotate(-13.7 206.0 103.2)"><text x="206.0" y="99.2" text-anchor="middle" font-size="8.5" fill="#111">ACK 2 (dup. 2)</text></g>
<polyline points="260,108 80,152" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,152 87.9,153.4 86.3,147.1" fill="#1e7e34"/><g transform="rotate(-13.7 206.0 121.2)"><text x="206.0" y="117.2" text-anchor="middle" font-size="8.5" fill="#111">ACK 2 (dup. 3)</text></g>
<polyline points="80,154 260,172" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,172 253.1,168.0 252.4,174.5" fill="#1a5fb4"/><g transform="rotate(5.7 152.0 161.2)"><text x="152.0" y="157.2" text-anchor="middle" font-size="9.5" fill="#111">S2 again</text></g>
<polyline points="260,176 80,196" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,196 87.6,198.4 86.9,192.0" fill="#1e7e34"/><g transform="rotate(-6.3 170.0 186.0)"><text x="170.0" y="182.0" text-anchor="middle" font-size="9.5" fill="#111">ACK 6</text></g>
</g>
</svg>

The receiver has kept S3, S4 and S5, so the next ACK asks for S6.

## Congestion control

**Congestion:** too much traffic slows the network down. The sender cannot see it directly. It concludes it from lost segments. Here we assume that rwnd is large, so swnd = cwnd.

### 1. Slow start

- cwnd starts at **1 MSS**.
- **+1 MSS for each ACK**, so cwnd **doubles in each RTT**: 1, 2, 4, 8, …
- It ends at the **slow start threshold (ssthresh)**.

<svg viewBox="0 0 340 204" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,208" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,208" fill="none" stroke="#777" stroke-width="1.5"/>
<text x="56" y="32" text-anchor="end" font-size="9.5" fill="#111">cwnd 1</text>
<polyline points="80,26 260,46" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,46 253.1,42.0 252.4,48.4" fill="#1a5fb4"/>
<polyline points="260,49 80,69" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,69 87.6,71.4 86.9,65.0" fill="#1e7e34"/>
<text x="56" y="84" text-anchor="end" font-size="9.5" fill="#111">cwnd 2</text>
<polyline points="80,78 260,98" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,98 253.1,94.0 252.4,100.4" fill="#1a5fb4"/>
<polyline points="260,101 80,121" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,121 87.6,123.4 86.9,117.0" fill="#1e7e34"/>
<polyline points="80,84 260,104" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,104 253.1,100.0 252.4,106.4" fill="#1a5fb4"/>
<polyline points="260,107 80,127" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,127 87.6,129.4 86.9,123.0" fill="#1e7e34"/>
<text x="56" y="139" text-anchor="end" font-size="9.5" fill="#111">cwnd 4</text>
<polyline points="80,133 260,153" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,153 253.1,149.0 252.4,155.4" fill="#1a5fb4"/>
<polyline points="260,156 80,176" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,176 87.6,178.4 86.9,172.0" fill="#1e7e34"/>
<polyline points="80,139 260,159" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,159 253.1,155.0 252.4,161.4" fill="#1a5fb4"/>
<polyline points="260,162 80,182" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,182 87.6,184.4 86.9,178.0" fill="#1e7e34"/>
<polyline points="80,145 260,165" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,165 253.1,161.0 252.4,167.4" fill="#1a5fb4"/>
<polyline points="260,168 80,188" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,188 87.6,190.4 86.9,184.0" fill="#1e7e34"/>
<polyline points="80,151 260,171" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,171 253.1,167.0 252.4,173.4" fill="#1a5fb4"/>
<polyline points="260,174 80,194" fill="none" stroke="#1e7e34" stroke-width="1.5"/><polygon points="80,194 87.6,196.4 86.9,190.0" fill="#1e7e34"/>
<text x="56" y="196" text-anchor="end" font-size="9.5" fill="#111">cwnd 8</text>
</g>
</svg>

It starts slowly, but the growth is exponential.

### 2. Congestion avoidance (additive increase)

From ssthresh on, cwnd grows by only **1 MSS per RTT**. For one ACK this is $\text{MSS} \times \text{MSS}/\text{cwnd}$. It goes on until rwnd is reached or congestion is detected.

<svg viewBox="0 0 340 180" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="50,150 330,150" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="330,150 323,146 323,154" fill="#1a5fb4"/>
<polyline points="50,150 50,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="50,10 46,17 54,17" fill="#1a5fb4"/>
<path d="M50 140 C90 136 118 110 130 78" fill="none" stroke="#1a5fb4" stroke-width="2.2"/>
<polyline points="130,78 230,34 310,34" fill="none" stroke="#1a5fb4" stroke-width="2.2"/>
<polyline points="50,78 130,78" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="130,78 130,150" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="50,34 230,34" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="230,34 230,150" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="46" y="37" text-anchor="end" font-size="9.5" fill="#111">rwnd</text>
<text x="46" y="81" text-anchor="end" font-size="9.5" fill="#111">ssthresh</text>
<text x="46" y="143" text-anchor="end" font-size="9.5" fill="#111">1 MSS</text>
<text x="90" y="166" text-anchor="middle" font-size="9.5" fill="#111">slow start</text>
<text x="180" y="166" text-anchor="middle" font-size="9.5" fill="#111">congestion</text>
<text x="180" y="175" text-anchor="middle" font-size="9.5" fill="#111">avoidance</text>
<text x="325" y="166" text-anchor="end" font-size="9.5" fill="#111">time</text>
<text x="56" y="16" text-anchor="start" font-size="9.5" fill="#111">cwnd</text>
</g>
</svg>

### 3. Congestion detection (multiplicative decrease)

| | Timeout | 3 duplicate ACKs |
|---|---|---|
| New ssthresh | cwnd / 2 | cwnd / 2 |
| New cwnd | **1 MSS** | **ssthresh** |
| Next phase | Slow start | Congestion avoidance |

> [!IMPORTANT]
> ssthresh becomes half of the **current window**, not half of the old threshold.

> [!TIP]
> If doubling would jump over ssthresh, cwnd stops at ssthresh. With ssthresh = 7: 1, 2, 4, **7**, 8, 9.

Example with threshold 12, timeout at 16 and then 3 duplicate ACKs at 12:

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="34,146 332,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="332,146 325,142 325,150" fill="#1a5fb4"/>
<polyline points="34,146 34,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="34,10 30,17 38,17" fill="#1a5fb4"/>
<text x="38" y="12" text-anchor="start" font-size="9.5" fill="#111">cwnd</text>
<text x="326" y="166" text-anchor="end" font-size="9.5" fill="#111">RTT</text>
<text x="30" y="121.8" text-anchor="end" font-size="8.5" fill="#111">4</text>
<text x="30" y="94.5" text-anchor="end" font-size="8.5" fill="#111">8</text>
<text x="30" y="67.3" text-anchor="end" font-size="8.5" fill="#111">12</text>
<text x="30" y="40.0" text-anchor="end" font-size="8.5" fill="#111">16</text>
<polyline points="34.0,64.3 91.5,64.3" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>
<text x="89.5" y="61.3" text-anchor="end" font-size="8.5" fill="#c0392b"></text>
<polyline points="163.3,91.5 206.4,91.5" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>
<text x="204.4" y="88.5" text-anchor="end" font-size="8.5" fill="#c0392b"></text>
<polyline points="34.0,139.2 48.4,132.4 62.7,118.8 77.1,91.5 91.5,64.3 105.8,57.5 120.2,50.6 134.6,43.8 149.0,37.0 163.3,139.2 177.7,132.4 192.1,118.8 206.4,91.5 220.8,84.7 235.2,77.9 249.5,71.1 263.9,64.3 278.3,105.1 292.6,98.3 307.0,91.5 321.4,84.7" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<circle cx="34.0" cy="139.2" r="2.6" fill="#1a5fb4"/>
<circle cx="48.4" cy="132.4" r="2.6" fill="#1a5fb4"/>
<circle cx="62.7" cy="118.8" r="2.6" fill="#1a5fb4"/>
<circle cx="77.1" cy="91.5" r="2.6" fill="#1a5fb4"/>
<circle cx="91.5" cy="64.3" r="2.6" fill="#1a5fb4"/>
<circle cx="105.8" cy="57.5" r="2.6" fill="#1a5fb4"/>
<circle cx="120.2" cy="50.6" r="2.6" fill="#1a5fb4"/>
<circle cx="134.6" cy="43.8" r="2.6" fill="#1a5fb4"/>
<circle cx="149.0" cy="37.0" r="2.6" fill="#1a5fb4"/>
<circle cx="163.3" cy="139.2" r="2.6" fill="#1a5fb4"/>
<circle cx="177.7" cy="132.4" r="2.6" fill="#1a5fb4"/>
<circle cx="192.1" cy="118.8" r="2.6" fill="#1a5fb4"/>
<circle cx="206.4" cy="91.5" r="2.6" fill="#1a5fb4"/>
<circle cx="220.8" cy="84.7" r="2.6" fill="#1a5fb4"/>
<circle cx="235.2" cy="77.9" r="2.6" fill="#1a5fb4"/>
<circle cx="249.5" cy="71.1" r="2.6" fill="#1a5fb4"/>
<circle cx="263.9" cy="64.3" r="2.6" fill="#1a5fb4"/>
<circle cx="278.3" cy="105.1" r="2.6" fill="#1a5fb4"/>
<circle cx="292.6" cy="98.3" r="2.6" fill="#1a5fb4"/>
<circle cx="307.0" cy="91.5" r="2.6" fill="#1a5fb4"/>
<circle cx="321.4" cy="84.7" r="2.6" fill="#1a5fb4"/>
<text x="35.4" y="59.5" text-anchor="start" font-size="8.8" fill="#111">threshold 12</text>
<text x="153.3" y="34.3" text-anchor="start" font-size="8.8" fill="#111">timeout at 16</text>
<text x="249.5" y="57.5" text-anchor="middle" font-size="8.8" fill="#111">3 dup. ACKs</text>
<text x="281.1" y="114.7" text-anchor="start" font-size="8.8" fill="#111">from 6: +1</text>
</g>
</svg>

## TCP timers

| Timer | Used for |
|---|---|
| Retransmission | Lost segments |
| Persistence | Window size zero |
| TIME-WAIT | Closing a connection |
| Keep alive | Connections that are idle for a long time |

### Retransmission timer (timeout timer)

It starts when a segment is sent and stops when the ACK arrives. A good value depends on the RTT, and the RTT changes with the traffic. So it is calculated again and again.

**1. Basic algorithm**

$$\text{RTT}_{new} = \alpha\,\text{RTT}_{old} + (1-\alpha)\,M$$

$$\text{TO} = 2 \times \text{RTT}$$

$M$ is the measured RTT, and $\alpha$ (0 to 1) is the smoothing factor.

**2. Jacobson's algorithm** also uses the deviation $D$:

$$D' = \alpha D + (1-\alpha)\,|M - R|$$

$$\text{TO} = R' + 4D'$$

$R$ is the **old** RTT, $R'$ the new one from the basic formula.

**3. Karn's modification:** if a segment was sent twice, the sender cannot know to which copy the ACK belongs. So it does **not** use this measurement, and it **doubles** the timeout at each retransmission.

### Persistence timer

The receiver said "window = 0", later it has space again, but this message is lost. An ACK is never acknowledged and never sent again. So both wait: **deadlock**.

<svg viewBox="0 0 340 140" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Sender</text><text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#111">Receiver</text><polyline points="80,18 80,136" fill="none" stroke="#777" stroke-width="1.5"/><polyline points="260,18 260,136" fill="none" stroke="#777" stroke-width="1.5"/>
<polyline points="260,26 80,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="80,48 87.6,50.4 86.9,43.9" fill="#1a5fb4"/><g transform="rotate(-7.0 170.0 37.0)"><text x="170.0" y="33.0" text-anchor="middle" font-size="9.5" fill="#111">window = 0</text></g>
<polyline points="260,56 161.0,68.1" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,68.1 168.6,70.5 167.9,64.0" fill="#1a5fb4"/><polyline points="156.0,63.099999999999994 166.0,73.1" fill="none" stroke="#c0392b" stroke-width="2"/><polyline points="156.0,73.1 166.0,63.099999999999994" fill="none" stroke="#c0392b" stroke-width="2"/><g transform="rotate(-7.0 209.6 62.2)"><text x="209.6" y="58.2" text-anchor="middle" font-size="9.5" fill="#111">window = 1000</text></g>
<polyline points="80,48 68,48 68,100 80,100" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="64" y="77.0" text-anchor="end" font-size="9.5" fill="#c0392b">persist</text>
<polyline points="80,100 260,122" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260,122 253.1,117.9 252.4,124.4" fill="#1a5fb4"/><g transform="rotate(7.0 170.0 111.0)"><text x="170.0" y="107.0" text-anchor="middle" font-size="9.5" fill="#111">probe (1 byte)</text></g>
</g>
</svg>

When the persistence timer runs out, the sender sends a **probe** with 1 byte. The receiver must answer with its window size. Without an answer, the timer is doubled.

### TIME-WAIT and keep alive timer

- **TIME-WAIT timer:** see closing a connection.
- **Keep alive timer:** the client may have crashed, and the connection would stay open for ever. The server sends probes after a long silence to see if the client is still there.

## Extra (not in PDF)

### Throughput with a window

At most one window can be sent per RTT:

$$\text{throughput} = \min\left(B, \frac{\text{swnd}}{\text{RTT}}\right)$$

The window for full use of the link is $B \times \text{RTT}$ (bandwidth-delay product). If this is more than 65535 bytes, the **window scale** option is needed. It multiplies the window by up to $2^{14}$.

### Tahoe and Reno

| | Timeout | 3 duplicate ACKs |
|---|---|---|
| Tahoe (older) | cwnd = 1 | cwnd = 1 |
| Reno | cwnd = 1 | cwnd = ssthresh |

GATE uses the Reno rule if nothing else is said. In fast recovery, Reno adds 3 MSS for a short time; simple questions ignore this.

### Average window of the sawtooth

If losses come only as 3 duplicate ACKs at the window $W$, cwnd moves between $W/2$ and $W$. The average is $\frac{3}{4}W$, and one period has $W/2$ RTTs.

### SACK

With the **selective acknowledgement** option, the receiver lists the blocks that it has already received. So TCP is a mixture of GBN (cumulative ACK, one timer) and SR (out-of-order data is kept).

### Small segments

- **Nagle's algorithm** (sender): collect small pieces of data until the last ACK arrives or a full MSS is ready.
- **Clark's solution** (receiver): do not announce tiny windows. Both avoid the *silly window syndrome*.

## Solved examples

### Example 1 (easy): stop and wait

**Question:** Frames of 1250 bytes are sent over a 1 Mbps link with $t_p = 20$ ms by stop and wait. Find the efficiency and the throughput.

**Solution:** $t_t = 10000/10^6 = 10$ ms. $a = 2$, $\eta = 1/5 =$ **20%**. Throughput $= 0.2 \times 1$ Mbps $=$ **200 kbps**.

### Example 2 (medium): bits for GBN and SR

**Question:** For the same link, how many sequence bits are needed for 100% utilization with GBN and with SR?

**Solution:** $W = 1 + 2a = 5$.

- GBN: $5 + 1 = 6$ numbers, **3 bits**.
- SR: $2 \times 5 = 10$ numbers, **4 bits**.

### Example 3 (GATE level): cwnd

**Question:** cwnd is 20 MSS when a timeout occurs. After how many RTTs is it 13 MSS?

**Solution:** ssthresh = 10. After the timeout: 1, 2, 4, 8, 10, 11, 12, 13. This takes **7 RTTs**.

**Common mistake:** going from 8 to 16. The window stops at 10.

### Example 4 (GATE level): flow control

**Question:** Host B has a receive buffer of 20000 bytes. It has received all bytes up to 45000, and the application has read up to 38000. What does B announce? How many bytes may A still send, if A has already sent up to 52000?

**Solution:** Not yet read: 7000 bytes. rwnd = **13000**. Without an ACK: $52000 - 45000 = 7000$. A may send **6000** more.

### Example 5 (GATE level): wrap-around

**Question:** How long does it take on a 100 Mbps link until the 32-bit sequence numbers repeat?

**Solution:** $B = 12.5 \times 10^6$ bytes/s. $2^{32}/(12.5 \times 10^6) =$ **343.6 s**.

**Common mistake:** dividing $2^{32}$ by $10^8$. The numbers count **bytes**, not bits.

## Background: outside the 2027 syllabus

The 2027 syllabus names only TCP with flow control and congestion control. So UDP and traffic shaping are here only for reading.

### UDP

Unreliable and **connectionless**: no order, no flow control, no congestion control. It is good for short messages that need speed more than reliability, such as DNS.

<svg viewBox="0 0 340 104" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="8" y="11" text-anchor="middle" font-size="8.5" fill="#111">0</text>
<text x="88" y="11" text-anchor="middle" font-size="8.5" fill="#111">8</text>
<text x="170" y="11" text-anchor="middle" font-size="8.5" fill="#111">16</text>
<text x="252" y="11" text-anchor="middle" font-size="8.5" fill="#111">24</text>
<text x="334" y="11" text-anchor="middle" font-size="8.5" fill="#111">31</text>
<rect x="6" y="16" width="164.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="88.0" y="28.0" text-anchor="middle" font-size="9" fill="#111">Source port</text>
<text x="88.0" y="39.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="170.0" y="16" width="164.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="252.0" y="28.0" text-anchor="middle" font-size="9" fill="#111">Destination port</text>
<text x="252.0" y="39.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="6" y="44" width="164.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="88.0" y="56.0" text-anchor="middle" font-size="9" fill="#111">Total length</text>
<text x="88.0" y="67.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="170.0" y="44" width="164.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="252.0" y="56.0" text-anchor="middle" font-size="9" fill="#111">Checksum</text>
<text x="252.0" y="67.0" text-anchor="middle" font-size="9" fill="#111">16</text>
<rect x="6" y="72" width="328.0" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="89.5" text-anchor="middle" font-size="9" fill="#111">Data</text>
</g>
</svg>

- Header: always **8 bytes**. Datagram: 8 to 65535 bytes.
- Total length = header + data.
- The source port of a server is usually a well-known port.
- The checksum covers the pseudo header, the UDP header and the data. It is optional with IPv4 and required with IPv6.

### Leaky bucket and token bucket

Both are **traffic shaping**: they change the rate at which a host sends, to improve the quality of service.

**Leaky bucket:** whatever comes in, the output has a **constant** rate. If the queue is full, packets are discarded. Bursts become smooth, but an idle host gains nothing.

<svg viewBox="0 0 340 104" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M20 20 L34 78 L86 78 L100 20" fill="none" stroke="#111" stroke-width="2"/>
<polygon points="25,42 34,78 86,78 95,42" fill="#e8f1fb"/>
<text x="60" y="14" text-anchor="middle" font-size="9.5" fill="#111">bursty flow in</text>
<polyline points="60,78 60,94" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="60,94 56,87 64,87" fill="#1a5fb4"/>
<text x="66" y="92" text-anchor="start" font-size="9.5" fill="#111">constant rate out</text>
<text x="60" y="64" text-anchor="middle" font-size="10" fill="#111">queue</text>
<rect x="180" y="20" width="68" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="214.0" y="35.5" text-anchor="middle" font-size="10" fill="#111">queue</text>
<rect x="272" y="20" width="60" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="302.0" y="35.5" text-anchor="middle" font-size="10" fill="#111">send</text>
<polyline points="140,32 179,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="179,32 172,28 172,36" fill="#1a5fb4"/>
<text x="138" y="36" text-anchor="end" font-size="9.5" fill="#111">in</text>
<polyline points="248,32 271,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="271,32 264,28 264,36" fill="#1a5fb4"/>
<text x="214" y="62" text-anchor="middle" font-size="9.5" fill="#111">queue full: discard</text>
</g>
</svg>

**Token bucket:** tokens arrive with the rate $r$, and the bucket holds at most $C$. Each byte needs one token. An idle host collects tokens and can later send a **burst**.

<svg viewBox="0 0 340 116" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="130" y="8" width="84" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="172" y="22" text-anchor="middle" font-size="10" fill="#111">tokens</text>
<text x="172" y="35" text-anchor="middle" font-size="9" fill="#111">capacity C</text>
<polyline points="60,25 129,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="129,25 122,21 122,29" fill="#1a5fb4"/>
<text x="94" y="18" text-anchor="middle" font-size="9.5" fill="#111">rate r</text>
<polyline points="172,42 172,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="172,69 168,62 176,62" fill="#1a5fb4"/>
<text x="178" y="60" text-anchor="start" font-size="9.5" fill="#111">1 token per byte</text>
<rect x="20" y="70" width="84" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="62.0" y="86.5" text-anchor="middle" font-size="10" fill="#111">queue</text>
<rect x="138" y="70" width="68" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="172.0" y="86.5" text-anchor="middle" font-size="10" fill="#111">send</text>
<polyline points="104,83 137,83" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="137,83 130,79 130,87" fill="#1a5fb4"/>
<polyline points="206,83 300,83" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="300,83 293,79 293,87" fill="#1a5fb4"/>
<text x="252" y="77" text-anchor="middle" font-size="9.5" fill="#111">rate ≤ M</text>
<text x="170" y="112" text-anchor="middle" font-size="9.5" fill="#111">no tokens: wait</text>
</g>
</svg>

Example: 50 tokens per unit of time, idle for 50 units: 2500 tokens. So the host can send 2500 bytes at once.

Longest burst with the maximum rate $M$:

$$t = \frac{C}{M - r}$$

## Questions from the PDF, with solutions

Try each question first.

**Question 1** · PDF p. 49 · Rack Your Brain

(a) Does simple stop and wait have another advantage? (b) What happens to the efficiency if the distance increases or decreases?

<details>
<summary><b>Show solution</b></summary>

(a) It is very simple, and both sides need a buffer for only one frame. The receiver can never be flooded.

(b) $\eta = 1/(1 + 2a)$ and $a = t_p/t_t$. Longer distance: $t_p$ grows, $\eta$ **falls**. Shorter distance: $\eta$ **rises**.

</details>

---

**Question 2** · PDF p. 53, 54 · Rack Your Brain

(a) Why are sequence numbers added to data and to ACKs? (b) Is stop and wait ARQ efficient? (c) How can it be improved?

<details>
<summary><b>Show solution</b></summary>

(a) In the data: to find **duplicate frames** after a lost ACK. In the ACK: to find **duplicate ACKs** after a delayed ACK.

(b) Only if $t_p$ is small compared to $t_t$. Otherwise the sender is idle for $2t_p$ after each frame.

(c) With a larger window, so that the sender does not wait during $2t_p$.

</details>

---

**Question 3** · PDF p. 54 · Practice Q1

With stop and wait, 10 packets are to be sent. Every 4th packet is lost. How many packets are sent in total?

<details>
<summary><b>Show solution</b></summary>

Count all transmissions, also the repeated ones. Lost are number 4 (packet 4), number 8 (packet 7) and number 12 (packet 10):

1 2 3 **4** 4 5 6 **7** 7 8 9 **10** 10

**Answer: 13**

</details>

---

**Question 4** · PDF p. 54 · Practice Q2

The error probability of a channel is 0.5. How many packets must be transmitted in total, if 500 packets need to be sent?

<details>
<summary><b>Show solution</b></summary>

$500 + 250 + 125 + \dots = \frac{500}{1 - 0.5} =$ **1000**

In general: $n/(1 - p)$.

</details>

---

**Question 5** · PDF p. 55 · **GATE CSE 2015 Set 1**

Suppose that the stop-and-wait protocol is used on a link with a bit rate of 64 kilobits per second and 20 milliseconds propagation delay. Assume that the transmission time for the acknowledgement and the processing time at nodes are negligible. Then the minimum frame size in bytes to achieve a link utilization of at least 50% is ______.

- (a) 160
- (b) 320
- (c) 640
- (d) 220

<details>
<summary><b>Show solution</b></summary>

$1/(1+2a) \ge 1/2$ gives $t_t \ge 2t_p = 40$ ms.

$L \ge 64000 \times 0.04 = 2560$ bits $= 320$ bytes.

**Answer: (b)** (In the exam this was a NAT question without options.)

</details>

---

**Question 6** · PDF p. 58 · Practice Q3, Q4

(a) Sender window N, receiver window 1. How many bits does the sequence number need? (b) The sequence number field has $k$ bits. Which sequence numbers are possible in GBN?

<details>
<summary><b>Show solution</b></summary>

(a) N + 1 numbers, so $\lceil \log_2(N+1) \rceil$ bits. The PDF forgets to round up.

(b) 0 to $2^k - 1$. The largest window is $2^k - 1$.

</details>

---

**Question 7** · PDF p. 58, 59 · Practice Q5

In Go back 4, 8 packets are to be sent, and every 5th packet is lost. How many packets are sent in total?

<details>
<summary><b>Show solution</b></summary>

After a loss the sender goes back to the lost packet and repeats everything that was already sent. Lost are the transmissions 5, 10 and 15:

1 2 3 4 **5** 6 7 8

5 **6** 7 8

6 7 **8**

8

$8 + 4 + 3 + 1 = 16$

**Answer: 16** transmissions in total. 8 of them are repetitions. (The PDF writes "needs to retransmit are 16".)

</details>

---

**Question 8** · PDF p. 60 · **GATE IT 2008** (year as given in the PDF)

A 1 Mbps satellite link connects two ground stations. The altitude of the satellite is 36,504 km and the speed of the signal is $3 \times 10^8$ m/s. What should be the packet size for a channel utilization of 25% for a satellite link using the go-back-127 sliding window protocol? Assume that the acknowledgement packets are negligible in size and that there are no errors during communication.

- (a) 120 bytes
- (b) 60 bytes
- (c) 240 bytes
- (d) 90 bytes

<details>
<summary><b>Show solution</b></summary>

Station → satellite → station: $t_p = 2 \times 36504000/(3 \times 10^8) = 243.36$ ms.

$\dfrac{127\,t_t}{t_t + 2t_p} = 0.25$ gives $126.75\,t_t = 121.68$ ms, so $t_t = 0.96$ ms.

$L = 960$ bits $= 120$ bytes.

**Answer: (a)**. Common mistake: forgetting that the signal goes up **and** down.

</details>

---

**Question 9** · PDF p. 60 · Rack Your Brain and text

(a) What does "silently discarding" a packet mean in GBN? (b) Which should be larger, the acknowledgement timer or the timeout timer?

<details>
<summary><b>Show solution</b></summary>

(a) The receiver drops it and sends no message. So the timer of the sender runs out, and the whole window is sent again.

(b) The **timeout timer** of the sender. Otherwise the sender repeats frames while the receiver is still waiting to send its ACK.

</details>

---

**Question 10** · PDF p. 61 · Rack Your Brain

(a) Is GBN a good choice for a noisy link? (b) Why does the receiver have more work in SR?

<details>
<summary><b>Show solution</b></summary>

(a) **No.** Each error repeats the whole window. SR repeats only the damaged frame.

(b) It must store frames that come out of order, sort them, and send an ACK or a NAK for each frame.

</details>

---

**Question 11** · PDF p. 62 · Practice Q6

What is the maximum window size for data transmission when selective repeat with a 5-bit frame sequence number is used?

<details>
<summary><b>Show solution</b></summary>

$2^{5-1} =$ **16**. Check: $16 + 16 = 32 = 2^5$.

</details>

---

**Question 12** · PDF p. 64 · Concept Building Exercise

(a) What is piggybacking? (b) Compare GBN and SR.

<details>
<summary><b>Show solution</b></summary>

(a) A data frame from P to Q also carries the ACK for the frames from Q to P, and the other way round. This improves a two-way transmission.

(b) Both send several frames before an ACK comes. After an error GBN repeats all frames that are still open, SR only the damaged or missing one. SR needs a receiver buffer and $2N$ numbers.

</details>

---

**Question 13** · PDF p. 64 · **GATE CSE 2016 Set 2**

Consider a $128 \times 10^3$ bits/second satellite communication link with one-way propagation delay of 150 milliseconds. Selective retransmission (repeat) protocol is used on this link to send data with a frame size of 1 kilobyte. Neglect the transmission time of acknowledgement. The minimum number of bits required for the sequence number field to achieve 100% utilization is ______.

- (a) 2
- (b) 4
- (c) 6
- (d) 8

<details>
<summary><b>Show solution</b></summary>

$t_t = 8192/128000 = 64$ ms. $1 + 2a = 1 + 300/64 = 5.69$, so $W = 6$.

SR: 12 numbers, $\lceil\log_2 12\rceil = 4$ bits.

**Answer: (b)**

</details>

---

**Question 14** · PDF p. 154 · Examples in the text

A segment carries the bytes 10, 11, 12 and 13. (a) What is the value of the sequence number field? (b) Why does the receiver answer with 14 and not with 13? (c) What are the minimum and the maximum header length of TCP?

<details>
<summary><b>Show solution</b></summary>

(a) **10** (binary 1010, with zeros in front up to 32 bits).

(b) The acknowledgement number is the **next** byte that is expected.

(c) 20 bytes (5 rows of 4 bytes) and 60 bytes (with 40 bytes of options).

</details>

---

**Question 15** · PDF p. 156 · Practice Q2

How many bits does the sequence number need, if there must be no wrap-around in the lifetime of a packet (180 s)? The bandwidth is $B$ MBps.

<details>
<summary><b>Show solution</b></summary>

In 180 s at most $180 \times B \times 10^6$ bytes are sent. So

$$m = \lceil \log_2(180 \times 10^6 \times B) \rceil$$

The PDF writes $\log_2(180 \times B)$. This is right only if $B$ is in **bytes** per second.

</details>

---

**Question 16** · PDF p. 158–160 · Questions in the text

In the handshake above: (a) Could the client start with another number than 11? (b) Where is the MSS sent? (c) Why is the ack number 12 and then 52? (d) What is the sequence number of the third segment?

<details>
<summary><b>Show solution</b></summary>

(a) Yes, any random number from 0 to $2^{32} - 1$.

(b) In the **options** of the SYN segments.

(c) A SYN uses one sequence number. After 11 the server expects 12. After 51 the client expects 52.

(d) **12**, because 11 was used by the SYN. The PDF writes 11. That is wrong. It is right that a pure ACK uses no number: the first data byte also has the number 12.

</details>

---

**Question 17** · PDF p. 160–164 · Questions in the text

After the handshake the client sends 11 bytes and the server 20 bytes. Then the client closes. Find the sequence and acknowledgement numbers of all segments. The server sends bytes up to 90 before its own FIN.

<details>
<summary><b>Show solution</b></summary>

| Segment | seq | ack |
|---|:-:|:-:|
| Client: data 12–22 | 12 | 52 |
| Server: data 52–71 | 52 | 23 |
| Client: FIN | 23 | 72 |
| Server: ACK | 72 | 24 |
| Server: FIN | 91 | 24 |
| Client: ACK | 24 | 92 |

The PDF has 71 in the ACK of the server and 23 in the last ACK. These numbers are already used. The correct values are **72** and **24**.

</details>

---

**Question 18** · PDF p. 165 · Practice Q3, Q4

(a) The receiver window is 1000 bytes and cwnd is 999 bytes. What is the size of the sender window? (b) How does TCP provide error control?

<details>
<summary><b>Show solution</b></summary>

(a) $\min(1000, 999) =$ **999 bytes**

(b) It finds damaged segments (checksum), lost segments (ACK and timeout) and segments out of order (sequence numbers), and sends the missing ones again.

</details>

---

**Question 19** · PDF p. 171 · Practice Q5

Draw the graph after a timeout at a congestion window of 14 KB in the slow start phase (MSS 1 KB).

<details>
<summary><b>Show solution</b></summary>

Threshold $= 14/2 = 7$ KB. cwnd: 1, 2, 4, 7, then 8, 9, …

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="34,146 332,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="332,146 325,142 325,150" fill="#1a5fb4"/>
<polyline points="34,146 34,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="34,10 30,17 38,17" fill="#1a5fb4"/>
<text x="38" y="12" text-anchor="start" font-size="9.5" fill="#111">cwnd</text>
<text x="326" y="166" text-anchor="end" font-size="9.5" fill="#111">RTT</text>
<text x="30" y="137.0" text-anchor="end" font-size="8.5" fill="#111">1</text>
<text x="30" y="125.0" text-anchor="end" font-size="8.5" fill="#111">2</text>
<text x="30" y="101.0" text-anchor="end" font-size="8.5" fill="#111">4</text>
<text x="30" y="65.0" text-anchor="end" font-size="8.5" fill="#111">7</text>
<text x="30" y="53.0" text-anchor="end" font-size="8.5" fill="#111">8</text>
<text x="30" y="41.0" text-anchor="end" font-size="8.5" fill="#111">9</text>
<polyline points="34.0,62.0 298.3,62.0" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>
<text x="296.3" y="59.0" text-anchor="end" font-size="8.5" fill="#c0392b">threshold 7</text>
<polyline points="34.0,134.0 86.9,122.0 139.7,98.0 192.6,62.0 245.4,50.0 298.3,38.0" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<circle cx="34.0" cy="134.0" r="2.6" fill="#1a5fb4"/>
<circle cx="86.9" cy="122.0" r="2.6" fill="#1a5fb4"/>
<circle cx="139.7" cy="98.0" r="2.6" fill="#1a5fb4"/>
<circle cx="192.6" cy="62.0" r="2.6" fill="#1a5fb4"/>
<circle cx="245.4" cy="50.0" r="2.6" fill="#1a5fb4"/>
<circle cx="298.3" cy="38.0" r="2.6" fill="#1a5fb4"/>
<text x="240.1" y="98.0" text-anchor="middle" font-size="8.8" fill="#111">slow start</text>
<text x="250.7" y="35.6" text-anchor="end" font-size="8.8" fill="#111">additive increase</text>
</g>
</svg>

</details>

---

**Question 20** · PDF p. 171, 172 · Practice Q6

Draw the graph for the additive increase, if the congestion window was 24 KB when the timeout occurred (MSS 1 KB).

<details>
<summary><b>Show solution</b></summary>

Threshold $= 12$ KB. Slow start: 1, 2, 4, 8, 12. Then +1 per RTT: 13, 14, 15, 16, … until rwnd is reached or a segment is lost.

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="34,146 332,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="332,146 325,142 325,150" fill="#1a5fb4"/>
<polyline points="34,146 34,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="34,10 30,17 38,17" fill="#1a5fb4"/>
<text x="38" y="12" text-anchor="start" font-size="9.5" fill="#111">cwnd</text>
<text x="326" y="166" text-anchor="end" font-size="9.5" fill="#111">RTT</text>
<text x="30" y="121.0" text-anchor="end" font-size="8.5" fill="#111">4</text>
<text x="30" y="93.0" text-anchor="end" font-size="8.5" fill="#111">8</text>
<text x="30" y="65.0" text-anchor="end" font-size="8.5" fill="#111">12</text>
<text x="30" y="37.0" text-anchor="end" font-size="8.5" fill="#111">16</text>
<polyline points="34.0,62.0 171.7,62.0" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>
<text x="169.7" y="59.0" text-anchor="end" font-size="8.5" fill="#c0392b"></text>
<polyline points="34.0,139.0 68.4,132.0 102.8,118.0 137.3,90.0 171.7,62.0 206.1,55.0 240.5,48.0 274.9,41.0 309.3,34.0" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<circle cx="34.0" cy="139.0" r="2.6" fill="#1a5fb4"/>
<circle cx="68.4" cy="132.0" r="2.6" fill="#1a5fb4"/>
<circle cx="102.8" cy="118.0" r="2.6" fill="#1a5fb4"/>
<circle cx="137.3" cy="90.0" r="2.6" fill="#1a5fb4"/>
<circle cx="171.7" cy="62.0" r="2.6" fill="#1a5fb4"/>
<circle cx="206.1" cy="55.0" r="2.6" fill="#1a5fb4"/>
<circle cx="240.5" cy="48.0" r="2.6" fill="#1a5fb4"/>
<circle cx="274.9" cy="41.0" r="2.6" fill="#1a5fb4"/>
<circle cx="309.3" cy="34.0" r="2.6" fill="#1a5fb4"/>
<text x="37.4" y="57.1" text-anchor="start" font-size="8.8" fill="#111">threshold 12</text>
<text x="151.0" y="111.0" text-anchor="start" font-size="8.8" fill="#111">slow start</text>
<text x="213.0" y="64.8" text-anchor="start" font-size="8.8" fill="#111">additive increase</text>
</g>
</svg>

</details>

---

**Question 21** · PDF p. 172 · Practice Q7

The congestion window was 24 KB, the initial threshold is 12 KB, and a timeout occurs at 16 KB. Draw the graph (MSS 1 KB).

<details>
<summary><b>Show solution</b></summary>

Up to 16 KB as before. At the timeout: threshold $= 16/2 = 8$ KB, cwnd = 1 KB, slow start up to 8, then additive increase.

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="34,146 332,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="332,146 325,142 325,150" fill="#1a5fb4"/>
<polyline points="34,146 34,10" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="34,10 30,17 38,17" fill="#1a5fb4"/>
<text x="38" y="12" text-anchor="start" font-size="9.5" fill="#111">cwnd</text>
<text x="326" y="166" text-anchor="end" font-size="9.5" fill="#111">RTT</text>
<text x="30" y="121.8" text-anchor="end" font-size="8.5" fill="#111">4</text>
<text x="30" y="94.5" text-anchor="end" font-size="8.5" fill="#111">8</text>
<text x="30" y="67.3" text-anchor="end" font-size="8.5" fill="#111">12</text>
<text x="30" y="40.0" text-anchor="end" font-size="8.5" fill="#111">16</text>
<polyline points="34.0,64.3 109.9,64.3" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>
<text x="107.9" y="61.3" text-anchor="end" font-size="8.5" fill="#c0392b"></text>
<polyline points="204.8,91.5 261.7,91.5" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="4 3"/>
<text x="259.7" y="88.5" text-anchor="end" font-size="8.5" fill="#c0392b"></text>
<polyline points="34.0,139.2 53.0,132.4 71.9,118.8 90.9,91.5 109.9,64.3 128.9,57.5 147.8,50.6 166.8,43.8 185.8,37.0 204.8,139.2 223.7,132.4 242.7,118.8 261.7,91.5 280.7,84.7 299.6,77.9 318.6,71.1" fill="none" stroke="#1a5fb4" stroke-width="2"/>
<circle cx="34.0" cy="139.2" r="2.6" fill="#1a5fb4"/>
<circle cx="53.0" cy="132.4" r="2.6" fill="#1a5fb4"/>
<circle cx="71.9" cy="118.8" r="2.6" fill="#1a5fb4"/>
<circle cx="90.9" cy="91.5" r="2.6" fill="#1a5fb4"/>
<circle cx="109.9" cy="64.3" r="2.6" fill="#1a5fb4"/>
<circle cx="128.9" cy="57.5" r="2.6" fill="#1a5fb4"/>
<circle cx="147.8" cy="50.6" r="2.6" fill="#1a5fb4"/>
<circle cx="166.8" cy="43.8" r="2.6" fill="#1a5fb4"/>
<circle cx="185.8" cy="37.0" r="2.6" fill="#1a5fb4"/>
<circle cx="204.8" cy="139.2" r="2.6" fill="#1a5fb4"/>
<circle cx="223.7" cy="132.4" r="2.6" fill="#1a5fb4"/>
<circle cx="242.7" cy="118.8" r="2.6" fill="#1a5fb4"/>
<circle cx="261.7" cy="91.5" r="2.6" fill="#1a5fb4"/>
<circle cx="280.7" cy="84.7" r="2.6" fill="#1a5fb4"/>
<circle cx="299.6" cy="77.9" r="2.6" fill="#1a5fb4"/>
<circle cx="318.6" cy="71.1" r="2.6" fill="#1a5fb4"/>
<text x="35.9" y="59.5" text-anchor="start" font-size="8.8" fill="#111">threshold 12</text>
<text x="189.6" y="34.3" text-anchor="start" font-size="8.8" fill="#111">timeout at 16</text>
<text x="206.7" y="86.7" text-anchor="start" font-size="8.8" fill="#111">threshold 8</text>
</g>
</svg>

</details>

---

**Question 22** · PDF p. 173 · Practice Q8

The congestion window was 24 KB at a timeout. A second timeout occurs at 16 KB. After that, 3 duplicate ACKs arrive when the window is 12 KB. What happens (MSS 1 KB)?

<details>
<summary><b>Show solution</b></summary>

| Event | ssthresh | cwnd after it |
|---|:-:|---|
| Timeout at 24 | 12 | 1, 2, 4, 8, 12, 13, …, 16 |
| Timeout at 16 | 8 | 1, 2, 4, 8, 9, 10, 11, 12 |
| 3 dup. ACKs at 12 | 6 | 6, 7, 8, … |

After the 3 duplicate ACKs there is **no** slow start. The graph is in the section on congestion detection.

</details>

---

**Question 23** · PDF p. 173 · Practice Q9

The congestion window is 16 MSS when a timeout occurs. After how many RTTs does the sender reach 16 MSS again?

<details>
<summary><b>Show solution</b></summary>

Threshold 8. cwnd: 1, 2, 4, 8 (3 RTTs), then 9 to 16 (8 RTTs).

**Answer: 11 RTTs**

</details>

---

**Question 24** · PDF p. 174, 175 · Example, basic algorithm

The initial RTT is 12 ms. The ACKs of the first two segments arrive after 17 ms and 22 ms. Find the timeout values for both segments with $\alpha = 0.6$.

<details>
<summary><b>Show solution</b></summary>

- Segment 1: $2 \times 12 =$ **24 ms**
- New RTT: $0.6 \times 12 + 0.4 \times 17 = 14$ ms
- Segment 2: $2 \times 14 =$ **28 ms**

(For segment 3: $0.6 \times 14 + 0.4 \times 22 = 17.2$, so 34.4 ms.)

</details>

---

**Question 25** · PDF p. 175, 176 · Example, Jacobson's algorithm

The initial RTT is 12 ms and the initial deviation is 7 ms. The ACKs of the first two segments arrive after 22 ms and 12 ms. Find the timeout values for both segments with $\alpha = 0.6$.

<details>
<summary><b>Show solution</b></summary>

- Segment 1: $12 + 4 \times 7 =$ **40 ms**
- Deviation measured: $|22 - 12| = 10$
- New RTT: $0.6 \times 12 + 0.4 \times 22 = 16$
- New deviation: $0.6 \times 7 + 0.4 \times 10 = 8.2$
- Segment 2: $16 + 4 \times 8.2 =$ **48.8 ms**

(For segment 3: RTT 14.4, deviation $0.6 \times 8.2 + 0.4 \times 4 = 6.52$, so 40.48 ms.)

</details>

## More PYQs on this topic

These are not in the PDF.

**GATE CSE 2024 Set 2** · 2 marks · NAT

Consider a TCP connection operating at a point of time with the congestion window of size 12 MSS (Maximum Segment Size), when a timeout occurs due to packet loss. Assuming that all the segments transmitted in the next two RTTs (Round Trip Time) are acknowledged correctly, the congestion window size (in MSS) during the third RTT will be ______.

<details>
<summary><b>Show solution</b></summary>

ssthresh = 6. First RTT: 1, second: 2, third: **4**.

**Answer: 4**

</details>

---

**GATE CSE 2024 Set 1** · 1 mark · MSQ

TCP client P successfully establishes a connection to TCP server Q. Let $N_P$ denote the sequence number in the SYN sent from P to Q. Let $N_Q$ denote the acknowledgement number in the SYN ACK from Q to P. Which of the following statements is/are CORRECT?

- (a) The sequence number $N_P$ is chosen randomly by P
- (b) The sequence number $N_P$ is always 0 for a new connection
- (c) The acknowledgement number $N_Q$ is equal to $N_P$
- (d) The acknowledgement number $N_Q$ is equal to $N_P + 1$

<details>
<summary><b>Show solution</b></summary>

The ISN is random, and the SYN uses one number.

**Answer: (a), (d)**

</details>

---

**GATE CSE 2023** · 2 marks · MSQ

Suppose you are asked to design a new reliable byte-stream transport protocol like TCP. This protocol, named myTCP, runs over a 100 Mbps network with Round Trip Time of 150 milliseconds and the maximum segment lifetime of 2 minutes. Which of the following is/are valid lengths of the Sequence Number field in the myTCP header?

- (a) 30 bits
- (b) 32 bits
- (c) 34 bits
- (d) 36 bits

<details>
<summary><b>Show solution</b></summary>

In 120 s: $12.5 \times 10^6 \times 120 = 1.5 \times 10^9$ bytes. $\log_2 = 30.48$, so at least 31 bits. The RTT is not needed.

**Answer: (b), (c), (d)**

</details>

---

**GATE CSE 2022** · NAT

Consider the data transfer using TCP over a 1 Gbps link. Assuming that the maximum segment lifetime (MSL) is set to 60 seconds, the minimum number of bits required for the sequence number field of the TCP header, to prevent the sequence number space from wrapping around during the MSL is ______.

<details>
<summary><b>Show solution</b></summary>

$1.25 \times 10^8 \times 60 = 7.5 \times 10^9$ bytes. $2^{32} = 4.29 \times 10^9$ is too small, $2^{33} = 8.59 \times 10^9$ is enough.

**Answer: 33**

</details>

---

**GATE CSE 2021 Set 2** · 1 mark

Consider the three-way handshake mechanism followed during TCP connection establishment between hosts P and Q. Let X and Y be two random 32-bit starting sequence numbers chosen by P and Q respectively. Suppose P sends a TCP connection request message to Q with a TCP segment having SYN bit = 1, SEQ number = X, and ACK bit = 0. Suppose Q accepts the connection request. Which one of the following choices represents the information present in the TCP segment header that is sent by Q to P?

- (a) SYN bit = 0, SEQ number = X + 1, ACK bit = 0, ACK number = Y, FIN bit = 1
- (b) SYN bit = 1, SEQ number = X + 1, ACK bit = 0, ACK number = Y, FIN bit = 0
- (c) SYN bit = 1, SEQ number = Y, ACK bit = 1, ACK number = X, FIN bit = 0
- (d) SYN bit = 1, SEQ number = Y, ACK bit = 1, ACK number = X + 1, FIN bit = 0

<details>
<summary><b>Show solution</b></summary>

Q uses its own number Y and expects X + 1.

**Answer: (d)**

</details>

---

**GATE CSE 2021 Set 1** · 2 marks · NAT

Consider the sliding window flow-control protocol operating between a sender and a receiver over a full-duplex error-free link. Assume the following:

1. The time taken for processing the data frame by the receiver is negligible.
2. The time taken for processing the acknowledgement frame by the sender is negligible.
3. The sender has infinite number of frames available for transmission.
4. The size of the data frame is 2,000 bits and the size of the acknowledgement frame is 10 bits.
5. The link data rate in each direction is 1 Mbps (= $10^6$ bits per second).
6. One way propagation delay of the link is 100 milliseconds.

The minimum value of the sender's window size in terms of the number of frames, (rounded to the nearest integer) needed to achieve a link utilization of 50% is ______.

<details>
<summary><b>Show solution</b></summary>

$t_t = 2$ ms, $t_{ack} = 0.01$ ms. Total time $= 2 + 200 + 0.01 = 202.01$ ms.

$\dfrac{2W}{202.01} \ge 0.5$ gives $W \ge 50.5$.

**Answer: 51**

</details>

---

**GATE CSE 2018** · 1 mark

Consider the following statements regarding the slow start phase of the TCP congestion control algorithm. Note that cwnd stands for the TCP congestion window and MSS denotes the Maximum Segment Size.

1. The cwnd increases by 2 MSS on every successful acknowledgment.
2. The cwnd approximately doubles on every successful acknowledgement.
3. The cwnd increases by 1 MSS every round trip time.
4. The cwnd approximately doubles every round trip time.

Which one of the following is correct?

- (a) Only 2 and 3 are true
- (b) Only 1 and 3 are true
- (c) Only 4 is true
- (d) Only 1 and 4 are true

<details>
<summary><b>Show solution</b></summary>

+1 MSS per ACK, and so about double per RTT. Statement 3 describes congestion avoidance.

**Answer: (c)**

</details>

---

**GATE CSE 2018** · 2 marks · NAT

Consider a long-lived TCP session with an end-to-end bandwidth of 1 Gbps (= $10^9$ bits-per-second). The session starts with a sequence number of 1234. The minimum time (in seconds, rounded to the closest integer) before this sequence number can be used again is ______.

<details>
<summary><b>Show solution</b></summary>

$2^{32} \times 8/10^9 = 34.36$ s. The start number does not matter.

**Answer: 34**

</details>

---

**GATE CSE 2016 Set 1** · 2 marks · NAT

A sender uses the Stop-and-Wait ARQ protocol for reliable transmission of frames. Frames are of size 1000 bytes and the transmission rate at the sender is 80 Kbps (1 Kbps = 1000 bits/second). Size of an acknowledgement is 100 bytes and the transmission rate at the receiver is 8 Kbps. The one-way propagation delay is 100 milliseconds. Assuming no frame is lost, the sender throughput is ______ bytes/second.

<details>
<summary><b>Show solution</b></summary>

$t_t = 8000/80000 = 100$ ms, $t_{ack} = 800/8000 = 100$ ms, $2t_p = 200$ ms. Total 400 ms.

$1000/0.4 = 2500$

**Answer: 2500**. Here the ACK time is given, so it must not be ignored.

</details>

---

**GATE CSE 2015 Set 1** · 1 mark

Consider the following statements.

1. TCP connections are full duplex.
2. TCP has no option for selective acknowledgment.
3. TCP connections are message streams.

- (a) Only 1 is correct
- (b) Only 1 and 3 are correct
- (c) Only 2 and 3 are correct
- (d) All of 1, 2 and 3 are correct

<details>
<summary><b>Show solution</b></summary>

SACK is an option of TCP, and TCP is a **byte** stream.

**Answer: (a)**

</details>

---

**GATE CSE 2015 Set 2** · 2 marks

Assume that the bandwidth for a TCP connection is 1048560 bits/sec. Let $\alpha$ be the value of RTT in milliseconds (rounded off to the nearest integer) after which the TCP window scale option is needed. Let $\beta$ be the maximum possible window size with window scale option. Then the values of $\alpha$ and $\beta$ are

- (a) 63 milliseconds, $65535 \times 2^{14}$
- (b) 63 milliseconds, $65535 \times 2^{16}$
- (c) 500 milliseconds, $65535 \times 2^{14}$
- (d) 500 milliseconds, $65535 \times 2^{16}$

<details>
<summary><b>Show solution</b></summary>

$65535 \times 8 = 524280$ bits. $524280/1048560 = 0.5$ s $= 500$ ms. The scale factor is at most $2^{14}$.

**Answer: (c)**

</details>

---

**GATE CSE 2015 Set 3** · 2 marks · NAT

Consider a network connecting two systems located 8000 kilometers apart. The bandwidth of the network is $500 \times 10^6$ bits per second. The propagation speed of the media is $4 \times 10^6$ meters per second. It is needed to design a Go-Back-N sliding window protocol for this network. The average packet size is $10^7$ bits. The network is to be used to its full capacity. Assume that processing delays at nodes are negligible. Then, the minimum size in bits of the sequence number field has to be ______.

<details>
<summary><b>Show solution</b></summary>

$t_p = 2$ s, $t_t = 20$ ms, $a = 100$, $W = 201$.

GBN: 202 numbers, $\lceil\log_2 202\rceil = 8$.

**Answer: 8**

</details>

---

**GATE CSE 2014 Set 1** · 2 marks · NAT

Let the size of congestion window of a TCP connection be 32 KB when a timeout occurs. The round trip time of the connection is 100 msec and the maximum segment size used is 2 KB. The time taken (in msec) by the TCP connection to get back to 32 KB congestion window is ______.

<details>
<summary><b>Show solution</b></summary>

ssthresh = 16 KB. In KB: 2, 4, 8, 16, then 18, 20, …, 32. That is $3 + 8 = 11$ RTTs.

**Answer: 1100** (some count one more RTT and get 1200)

</details>

---

**GATE CSE 2014 Set 1** · 2 marks · NAT

Consider a selective repeat sliding window protocol that uses a frame size of 1 KB to send data on a 1.5 Mbps link with a one-way latency of 50 msec. To achieve a link utilization of 60%, the minimum number of bits required to represent the sequence number field is ______.

<details>
<summary><b>Show solution</b></summary>

$t_t = 8192/(1.5 \times 10^6) = 5.46$ ms. $1 + 2a = 19.31$. $0.6 \times 19.31 = 11.59$, so $W = 12$.

SR: 24 numbers, **5** bits.

**Answer: 5**

</details>

---

**GATE CSE 2012** · 2 marks

Consider an instance of TCP's Additive Increase Multiplicative Decrease (AIMD) algorithm where the window size at the start of the slow start phase is 2 MSS and the threshold at the start of the first transmission is 8 MSS. Assume that a timeout occurs during the fifth transmission. Find the congestion window size at the end of the tenth transmission.

- (a) 8 MSS
- (b) 14 MSS
- (c) 7 MSS
- (d) 12 MSS

<details>
<summary><b>Show solution</b></summary>

| Transmission | 1 | 2 | 3 | 4 | 5 |
|---|:-:|:-:|:-:|:-:|:-:|
| cwnd | 2 | 4 | 8 | 9 | 10 |

Timeout at 10: ssthresh = 5, and slow start begins with 2 again.

| Transmission | 6 | 7 | 8 | 9 | 10 |
|---|:-:|:-:|:-:|:-:|:-:|
| cwnd | 2 | 4 | 5 | 6 | 7 |

**Answer: (c)**

</details>

---

**GATE CSE 2009** · two linked questions, 2 marks each

Frames of 1000 bits are sent over a $10^6$ bps duplex link between two hosts. The propagation time is 25 ms. Frames are to be transmitted into this link to maximally pack them in transit (within the link).

(i) What is the minimum number of bits ($l$) that will be required to represent the sequence numbers distinctly? Assume that no time gap needs to be given between transmission of two frames.

- (a) $l = 2$
- (b) $l = 3$
- (c) $l = 4$
- (d) $l = 5$

(ii) Suppose that the sliding window protocol is used with the sender window size of $2^l$, where $l$ is the number of bits identified in the earlier part and acknowledgements are always piggybacked. After sending $2^l$ frames, what is the minimum time the sender will have to wait before starting transmission of the next frame? (Identify the closest choice ignoring the frame processing time.)

- (a) 16 ms
- (b) 18 ms
- (c) 20 ms
- (d) 22 ms

<details>
<summary><b>Show solution</b></summary>

$t_t = 1$ ms.

(i) 25 frames fit **into the link**, so 25 numbers and 5 bits. **Answer: (d)**

(ii) The ACK of the first frame is inside a data frame: $1 + 25 + 1 + 25 = 52$ ms. The sender is busy for 32 ms and waits $52 - 32 = 20$ ms. **Answer: (c)**

Be careful: several published solutions ignore both transmission times and give $50 - 32 = 18$ ms, option (b). The official key could not be checked here. With piggybacking the ACK needs a full data frame, so the strict calculation gives 20 ms.

</details>

---

**GATE CSE 2016 Set 1** · 2 marks · NAT · **Background** (token bucket)

For a host machine that uses the token bucket algorithm for congestion control, the token bucket has a capacity of 1 megabyte and the maximum output rate is 20 megabytes per second. Tokens arrive at a rate to sustain output at a rate of 10 megabytes per second. The token bucket is currently full and the machine needs to send 12 megabytes of data. The minimum time required to transmit the data is ______ seconds.

<details>
<summary><b>Show solution</b></summary>

Burst: $1/(20 - 10) = 0.1$ s with 20 MB/s, so 2 MB. The other 10 MB need 1 s at 10 MB/s.

**Answer: 1.1**

</details>

## Common traps

- Sequence numbers count **bytes**. Convert bits per second to bytes per second first.
- "Bits for the sequence number": round $W$ up **before** you add 1 or double it.
- GBN: window at most $2^m - 1$. SR: at most $2^{m-1}$.
- SYN and FIN use one sequence number each. A pure ACK uses none.
- 3 duplicate ACKs are 4 equal ACKs in total.
- After a timeout cwnd is 1 MSS, not ssthresh. After 3 duplicate ACKs it is ssthresh.
- ssthresh is half of cwnd, not half of the old ssthresh.
- "After how many RTTs" and "in which transmission" differ by one.
- If the question gives the size of the ACK, do not ignore it.
- rwnd protects the receiver, cwnd protects the network. The smaller one counts.

## How GATE asks it

| Year | Asked |
|---|---|
| 2012, 2014 Set 1, 2018, 2024 Set 2 | cwnd after a timeout, slow start |
| 2009, 2014 Set 1, 2015 Set 3, 2016 Set 2 | Bits of the sequence number |
| 2015 Set 1, 2016 Set 1, 2021 Set 1 | Utilization and throughput |
| 2018, 2022, 2023 | Wrap-around |
| 2021 Set 2, 2024 Set 1 | Handshake |
| 2015 Set 2 | Window scale |

## Summary

- $\eta = W/(1+2a)$, at most 1.
- Numbers: S&W 2, GBN $N+1$, SR $2N$.
- swnd = min(rwnd, cwnd).
- Slow start: double per RTT. Avoidance: +1 MSS per RTT.
- Loss: ssthresh = cwnd/2. Timeout → 1 MSS. 3 duplicate ACKs → ssthresh.
- Wrap-around: $2^{32}$ bytes / bandwidth.
