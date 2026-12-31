---
title: Switching and Performance Metrics
---

This topic explains how data finds its way through a large network (circuit, packet and virtual circuit switching) and how we measure speed (bandwidth, throughput, delay). **The exam part is mostly numerical: total delay over several links.** Signals, encoding and channel capacity are outside the 2027 syllabus, so they are in the Background section.

## Performance metrics

### Bandwidth and throughput

| | Meaning |
|---|---|
| **Bandwidth** (bits per second) | The **maximum** rate at which a link can carry data |
| **Throughput** | The rate at which data is **really** delivered |

Example: a GATE paper needs 10 subjects, but Babloo finishes only 7. The bandwidth is 10 and his throughput is 7.

$$\text{Throughput} \le \text{Bandwidth}$$

The word bandwidth has a second meaning, in **hertz**: the difference between the highest and the lowest frequency, $f_H - f_L$.

| Value | What it says |
|---|---|
| 5 Hz | The range of frequencies that the channel can pass |
| 5 kbps | The number of bits per second on the link |

More bandwidth in hertz allows more bits per second.

### The four delays

<svg viewBox="0 0 340 108" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="30" width="86" height="42" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="47.0" y="54.85" text-anchor="middle" font-size="11" fill="#111">Router</text>
<rect x="98" y="38" width="52" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<polyline points="111,38 111,64" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="124,38 124,64" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="137,38 137,64" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,51 98,51" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="158" y="30" width="42" height="42" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="179.0" y="54.5" text-anchor="middle" font-size="10" fill="#111">send</text>
<polyline points="200,51 290,51" fill="none" stroke="#111" stroke-width="3"/>
<rect x="290" y="30" width="46" height="42" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="313.0" y="54.5" text-anchor="middle" font-size="10" fill="#111">Next</text>
<text x="47" y="90" text-anchor="middle" font-size="10" fill="#111">processing</text>
<text x="124" y="90" text-anchor="middle" font-size="10" fill="#111">queuing</text>
<text x="180" y="90" text-anchor="middle" font-size="10" fill="#111">transmission</text>
<text x="262" y="90" text-anchor="middle" font-size="10" fill="#111">propagation</text>
<text x="47" y="102" text-anchor="middle" font-size="9" fill="#111">reads header</text>
<text x="124" y="102" text-anchor="middle" font-size="9" fill="#111">waits</text>
<text x="180" y="102" text-anchor="middle" font-size="9" fill="#111">L / B</text>
<text x="262" y="102" text-anchor="middle" font-size="9" fill="#111">d / v</text>
<text x="245" y="42" text-anchor="middle" font-size="9.5" fill="#111">link</text>
</g>
</svg>

| Delay | Meaning | Formula | Depends on |
|---|---|---|---|
| **Transmission** $t_t$ | Time to push all bits of the packet onto the link | $L/B$ | Packet size, bandwidth |
| **Propagation** $t_p$ | Time for **one bit** to travel along the link | $d/v$ | Distance, signal speed |
| **Queuing** $t_q$ | Time a packet waits in a buffer | – | Load of the network |
| **Processing** $t_{pr}$ | Time a router or switch needs to handle the header | – | Speed of the processor |

- $L$ = frame or packet size in bits, $B$ = bandwidth in bits per second
- $d$ = distance in metres, $v$ = **propagation** speed of the signal in m/s

**Latency** is the time from the first bit leaving the source until the complete message has reached the destination:

$$\text{Latency} = t_t + t_p + t_q + t_{pr}$$

> [!WARNING]
> - A faster link (larger $B$) reduces $t_t$ only. It does **not** change $t_p$.
> - A longer cable increases $t_p$ only.
> - Think of cars on a road. $t_t$ is the time for all the cars to pass the toll gate. $t_p$ is the driving time of one car to the next city.

> [!TIP]
> Units: rates use powers of ten (1 Mbps = $10^6$ bits/s). Sizes are often in **bytes**, so multiply by 8. If a question defines KB or MB, use its definition.

## Why switching?

A few devices can be joined by point-to-point links (mesh) or through a shared centre (star). Neither works for a very large network: a mesh of $n$ devices needs $n(n-1)/2$ links.

A **switched network** is a series of linked nodes, called **switches**. A device needs only one link to the network, and the switches connect the ends.

<svg viewBox="0 0 340 136" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="105" y="4" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.675" text-anchor="middle" font-size="10.5" fill="#111">Switching</text>
<polyline points="170,28 170,38 56.666666666666664,38 56.666666666666664,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="56.666666666666664,48 52.666666666666664,41 60.666666666666664,41" fill="#1a5fb4"/>
<polyline points="170,28 170,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170,48 166,41 174,41" fill="#1a5fb4"/>
<polyline points="170,28 170,38 283.3333333333333,38 283.3333333333333,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="283.3333333333333,48 279.3333333333333,41 287.3333333333333,41" fill="#1a5fb4"/>
<rect x="4.0" y="49" width="105.33333333333333" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="56.666666666666664" y="64.5" text-anchor="middle" font-size="10" fill="#111">Message</text>
<rect x="117.33333333333333" y="49" width="105.33333333333333" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="64.5" text-anchor="middle" font-size="10" fill="#111">Circuit</text>
<rect x="230.66666666666666" y="49" width="105.33333333333333" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="283.3333333333333" y="64.5" text-anchor="middle" font-size="10" fill="#111">Packet</text>
<polyline points="283,73 283,84 205,84 205,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="205,100 201,93 209,93" fill="#1a5fb4"/>
<polyline points="283,84 292,84 292,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="292,100 288,93 296,93" fill="#1a5fb4"/>
<rect x="150" y="101" width="86" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="193.0" y="116.5" text-anchor="middle" font-size="10" fill="#111">Datagram</text>
<rect x="246" y="101" width="90" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="291.0" y="116.5" text-anchor="middle" font-size="10" fill="#111">Virtual circuit</text>
</g>
</svg>

## Circuit switching

The network is a set of switches joined by physical links, and **each link is divided into $n$ channels**. A call gets one channel on every link of its path.

<svg viewBox="0 0 340 130" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,24 250,24" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="110,30 250,30" fill="none" stroke="#1a5fb4" stroke-width="3"/>
<polyline points="110,36 250,36" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="244,30 244,110" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="250,30 250,110" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="256,30 256,110" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="250,104 110,104" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="250,110 110,110" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="250,116 110,116" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="104,110 104,30" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="110,110 110,30" fill="none" stroke="#1a5fb4" stroke-width="3"/>
<polyline points="116,110 116,30" fill="none" stroke="#aaa" stroke-width="1.2"/>
<polyline points="40,110 110,110" fill="none" stroke="#1a5fb4" stroke-width="3"/>
<polyline points="250,30 310,30" fill="none" stroke="#1a5fb4" stroke-width="3"/>
<rect x="95" y="16" width="30" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="110.0" y="33.85" text-anchor="middle" font-size="11" fill="#111">S</text>
<rect x="235" y="16" width="30" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="250.0" y="33.85" text-anchor="middle" font-size="11" fill="#111">S</text>
<rect x="235" y="96" width="30" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="250.0" y="113.85" text-anchor="middle" font-size="11" fill="#111">S</text>
<rect x="95" y="96" width="30" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="110.0" y="113.85" text-anchor="middle" font-size="11" fill="#111">S</text>
<rect x="14" y="96" width="30" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="29.0" y="113.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="300" y="16" width="30" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="315.0" y="33.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<text x="180" y="14" text-anchor="middle" font-size="9.5" fill="#111">each link has n channels</text>
<text x="180" y="74" text-anchor="middle" font-size="9.5" fill="#111">blue: channels reserved</text>
<text x="180" y="86" text-anchor="middle" font-size="9.5" fill="#111">for A and B</text>
</g>
</svg>

- Handled at the **physical layer**.
- Resources are **reserved before** the communication and stay reserved until teardown.
- A **resource** is a channel (bandwidth in FDM, time slots in TDM), a buffer or a port.

**Three phases**

1. **Setup:** a dedicated path is established.
2. **Data transfer:** the data flows on this path.
3. **Teardown:** a signal releases the resources.

<svg viewBox="0 0 340 206" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="20" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">S</text>
<text x="115" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">S1</text>
<text x="210" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">S2</text>
<text x="305" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">D</text>
<polyline points="20,18 20,200" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="115,18 115,200" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="210,18 210,200" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="305,18 305,200" fill="none" stroke="#888" stroke-width="1.5"/>
<path d="M20 24 L305 52" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<path d="M305 58 L20 86" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<text x="245" y="40" text-anchor="middle" font-size="9.5" fill="#111">setup request</text>
<text x="80" y="72" text-anchor="middle" font-size="9.5" fill="#111">accept</text>
<polygon points="20,92 305,116 305,166 20,142" fill="#fff3cd" stroke="#111"/>
<text x="162" y="133" text-anchor="middle" font-size="10" fill="#111">data: no waiting at the switches</text>
<path d="M20 150 L305 178" fill="none" stroke="#c0392b" stroke-width="1.8"/>
<text x="66" y="178" text-anchor="middle" font-size="9.5" fill="#111">teardown</text>
<text x="66" y="200" text-anchor="middle" font-size="9.5" fill="#111">time runs downwards</text>
</g>
</svg>

- After setup there is **no congestion**, and the delay is constant.
- Data always arrives in order, because it follows one path.
- Reserved channels are **wasted** when nobody is speaking.
- Example: the traditional telephone network.

## Packet switching

The message is divided into **packets** of fixed or variable size. Each packet contains user data and **control information** (the header).

- **No reservation.** Resources are allocated **on demand**, first come first served (FCFS).
- No dedicated path is needed in advance.
- Bandwidth is used better, but packets may wait in queues, so the delay varies.
- Routers use **store and forward**: a router receives the whole packet before it starts to send it on the next link.

There are two kinds: datagram and virtual circuit.

### Datagram network

Each packet is treated **independently** of all others. Here a packet is called a **datagram**.

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="90,30 250,30" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="250,30 250,110" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,30 90,110" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,110 250,110" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,30 250,110" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="72" y="16" width="36" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="90.0" y="33.85" text-anchor="middle" font-size="11" fill="#111">R1</text>
<rect x="232" y="16" width="36" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="250.0" y="33.85" text-anchor="middle" font-size="11" fill="#111">R2</text>
<rect x="72" y="96" width="36" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="90.0" y="113.85" text-anchor="middle" font-size="11" fill="#111">R3</text>
<rect x="232" y="96" width="36" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="250.0" y="113.85" text-anchor="middle" font-size="11" fill="#111">R4</text>
<polyline points="14,30 71,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="71,30 64,26 64,34" fill="#1a5fb4"/>
<text x="40" y="22" text-anchor="middle" font-size="11" fill="#111">3 2 1</text>
<polyline points="269,110 326,110" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="326,110 319,106 319,114" fill="#1a5fb4"/>
<text x="300" y="102" text-anchor="middle" font-size="11" fill="#111">2 1 3</text>
<text x="170" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<text x="262" y="74" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<text x="182" y="68" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<text x="78" y="74" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<text x="170" y="124" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<text x="40" y="46" text-anchor="middle" font-size="9.5" fill="#111">sent</text>
<text x="300" y="128" text-anchor="middle" font-size="9.5" fill="#111">received</text>
</g>
</svg>

- Packets of one message may take different paths, so they may arrive **out of order**.
- Normally done at the **network layer**. The **Internet** works this way.
- Each switch has a routing table based on the **destination address**. This address stays the same in the packet during the whole journey.
- **Connectionless:** the switch keeps no information about connections. There is no setup and no teardown.

### Virtual circuit network

This is a mixture of circuit switching and datagram. All packets follow the **same path**, but they are still packets.

<svg viewBox="0 0 340 88" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="26" width="34" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="21.0" y="43.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="98" y="26" width="40" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="118.0" y="43.85" text-anchor="middle" font-size="11" fill="#111">S1</text>
<rect x="202" y="26" width="40" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="222.0" y="43.85" text-anchor="middle" font-size="11" fill="#111">S2</text>
<rect x="302" y="26" width="34" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="319.0" y="43.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<polyline points="38,40 97,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="97,40 90,36 90,44" fill="#1a5fb4"/>
<polyline points="138,40 201,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="201,40 194,36 194,44" fill="#1a5fb4"/>
<polyline points="242,40 301,40" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="301,40 294,36 294,44" fill="#1a5fb4"/>
<text x="68" y="34" text-anchor="middle" font-size="10" fill="#111">VCI 12</text>
<text x="170" y="34" text-anchor="middle" font-size="10" fill="#111">VCI 22</text>
<text x="272" y="34" text-anchor="middle" font-size="10" fill="#111">VCI 7</text>
<text x="170" y="76" text-anchor="middle" font-size="9.5" fill="#111">same path for all packets; the label changes on each link</text>
</g>
</svg>

- **Three phases** again: setup, data transfer, teardown.
- Each packet carries a short **virtual circuit identifier (VCI)** in place of the full address.
- Resources may be reserved at setup, or allocated **on demand** during the transfer. In the second case packets arrive in order but with **different delays**.
- Normally done at the **data link layer**, in switched WANs. Example: ATM.

## Comparison

| | Circuit | Virtual circuit | Datagram |
|---|---|---|---|
| Setup phase | Yes | Yes | No |
| Path | Dedicated, fixed | Same for all packets | May differ |
| Reservation | Always | Optional | Never |
| Order | Kept | Kept | Not guaranteed |
| Header in the data phase | None needed | Short VCI (local) | Full destination address |
| Queuing delay | None | Possible | Possible |
| Bandwidth waste | High | Low (if on demand) | Low |
| State in switches | Per circuit | Per virtual circuit | None per connection |
| Usual layer | Physical | Data link | Network |
| Example | Telephone | ATM | Internet (IP) |

**Where is the end-to-end address needed?**

| | Setup | Data transfer | Teardown |
|---|:-:|:-:|:-:|
| Circuit switched | Yes | No | Yes |
| Datagram | – | **Yes** | – |
| Virtual circuit | Yes | **No**, local VCI | Yes |

## Delay formulas

Let the path have $k$ links (so $k-1$ routers), each with bandwidth $B$ and propagation delay $t_p$.

### Circuit switching

$$T = \text{setup} + \frac{M}{B} + k\,t_p + \text{teardown}$$

$M$ is the message size. $B$ is the bandwidth of **the reserved channel**, not of the whole link. The message is transmitted only once, because the switches do not store it. Add the teardown only if the question asks for it.

### Packet switching (store and forward)

The message is sent as $n$ packets, and $t_t = L/B$ is the time for one packet including its header.

<svg viewBox="0 0 340 164" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="20" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">S</text>
<text x="115" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">R1</text>
<text x="210" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">R2</text>
<text x="305" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">D</text>
<polyline points="20,18 20,158" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="115,18 115,158" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="210,18 210,158" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="305,18 305,158" fill="none" stroke="#888" stroke-width="1.5"/>
<polygon points="20,24 115,32 115,54 20,46" fill="#fff3cd" stroke="#111"/>
<text x="67.5" y="42.5" text-anchor="middle" font-size="10" fill="#111">P1</text>
<polygon points="115,54 210,62 210,84 115,76" fill="#fff3cd" stroke="#111"/>
<text x="162.5" y="72.5" text-anchor="middle" font-size="10" fill="#111">P1</text>
<polygon points="210,84 305,92 305,114 210,106" fill="#fff3cd" stroke="#111"/>
<text x="257.5" y="102.5" text-anchor="middle" font-size="10" fill="#111">P1</text>
<polygon points="20,46 115,54 115,76 20,68" fill="#e8f1fb" stroke="#111"/>
<text x="67.5" y="64.5" text-anchor="middle" font-size="10" fill="#111">P2</text>
<polygon points="115,76 210,84 210,106 115,98" fill="#e8f1fb" stroke="#111"/>
<text x="162.5" y="94.5" text-anchor="middle" font-size="10" fill="#111">P2</text>
<polygon points="210,106 305,114 305,136 210,128" fill="#e8f1fb" stroke="#111"/>
<text x="257.5" y="124.5" text-anchor="middle" font-size="10" fill="#111">P2</text>
<polygon points="20,68 115,76 115,98 20,90" fill="#e6f4ea" stroke="#111"/>
<text x="67.5" y="86.5" text-anchor="middle" font-size="10" fill="#111">P3</text>
<polygon points="115,98 210,106 210,128 115,120" fill="#e6f4ea" stroke="#111"/>
<text x="162.5" y="116.5" text-anchor="middle" font-size="10" fill="#111">P3</text>
<polygon points="210,128 305,136 305,158 210,150" fill="#e6f4ea" stroke="#111"/>
<text x="257.5" y="146.5" text-anchor="middle" font-size="10" fill="#111">P3</text>
</g>
</svg>

$$T = (k + n - 1)\,t_t + k\,t_p$$

**Why?** The first packet needs $k\,t_t + k\,t_p$. After that, one packet reaches the destination every $t_t$. That adds $(n-1)\,t_t$.

If every router also needs a processing time $t_{pr}$, add $(k-1)\,t_{pr}$.

> [!IMPORTANT]
> This works only if all packets have the same size and all links the same bandwidth. Packets on different links travel **at the same time** (pipelining). Never multiply $n \times k$.

## Extra (not in PDF)

### Message switching

The PDF only names it. The **whole message** is stored and forwarded at each node, without dividing it into packets.

<svg viewBox="0 0 340 188" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="20" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">S</text>
<text x="115" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">R1</text>
<text x="210" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">R2</text>
<text x="305" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">D</text>
<polyline points="20,18 20,182" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="115,18 115,182" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="210,18 210,182" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="305,18 305,182" fill="none" stroke="#888" stroke-width="1.5"/>
<polygon points="20,24 115,32 115,78 20,70" fill="#fff3cd" stroke="#111"/>
<text x="67.5" y="54.5" text-anchor="middle" font-size="10" fill="#111">message</text>
<polygon points="115,78 210,86 210,132 115,124" fill="#fff3cd" stroke="#111"/>
<text x="162.5" y="108.5" text-anchor="middle" font-size="10" fill="#111">message</text>
<polygon points="210,132 305,140 305,186 210,178" fill="#fff3cd" stroke="#111"/>
<text x="257.5" y="162.5" text-anchor="middle" font-size="10" fill="#111">message</text>
</g>
</svg>

$$T = k\left(\frac{M}{B} + t_p\right)$$

It is slow, because no two links work on the same message at once, and each node needs a large buffer.

### Links with different bandwidths

For $n$ equal packets, the slowest link decides the rate:

$$T = \sum t_t + (n-1)\,t_{t,\max} + \sum t_p$$

The sums go over all links, and $t_{t,\max}$ is the transmission time on the slowest link.

The end-to-end throughput of a long transfer is the bandwidth of the slowest link, the **bottleneck**.

### Best packet size

Small packets allow more pipelining, but more headers are sent. For a message $M$ with header $h$ on each packet, the best amount of **data** per packet over $k$ links is

$$p = \sqrt{\frac{M\,h}{k-1}}$$

The packet size is then $p + h$. This assumes negligible propagation delay and that $M$ is a multiple of $p$.

**Where it comes from:** the number of packets is $M/p$, so $T \propto \left(k - 1 + \frac{M}{p}\right)(p+h)$. Set the derivative with respect to $p$ to zero.

### Circuit or packet: which is faster?

Ignore headers. The transmission of the data takes $M/B$ in both cases.

- Circuit switching has the extra time **setup** $s$.
- Packet switching has the extra time $(k-1)\,L/B$.

So packet switching is faster when $s > (k-1)\dfrac{L}{B}$.

### Bandwidth-delay product

$$\text{Bits on the link} = B \times t_p$$

This is how many bits fit "inside the wire". It is used again for sliding windows in TCP.

### Sharing a link

- **FDM:** each user gets a frequency band all the time.
- **TDM:** each user gets the whole band in his own time slot. With $n$ slots, each user gets $B/n$.
- **Statistical multiplexing** (packet switching): only active users take bandwidth, so more users can share the link. If each of $N$ users is active with probability $p$, the number of active users is binomial.

### VCI table

VCIs have meaning on **one link only**, so each switch replaces them:

| Switch S1: in port | in VCI | out port | out VCI |
|:-:|:-:|:-:|:-:|
| 1 | 12 | 3 | 22 |

If a switch fails, all virtual circuits through it are lost. Datagrams can simply take another path.

## Solved examples

### Example 1 (easy): one packet, one link

**Question:** A packet of 1500 bytes is sent on a 10 Mbps link of length 2000 km. The propagation speed is $2 \times 10^8$ m/s. Find the total delay and the number of bits that fit on the link.

**Solution:**

- $t_t = \dfrac{1500 \times 8}{10^7} = 1.2$ ms
- $t_p = \dfrac{2 \times 10^6}{2 \times 10^8} = 10$ ms
- Total $= 11.2$ ms
- Bits on the link $= 10^7 \times 0.01 = 10^5$ bits

### Example 2 (medium): a channel of a TDM link

**Question:** A link of 2.048 Mbps is shared by TDM with 32 slots. A circuit uses one slot on every link of its path. Setup takes 200 ms. How long does it take to set up the circuit and send a file of 40000 bytes? Ignore propagation delay.

**Solution:** The circuit gets $2.048/32 = 0.064$ Mbps $= 64$ kbps.

File $= 320000$ bits, so $320000/64000 = 5$ s. Total $= 5 + 0.2 =$ **5.2 s**.

**Common mistake:** using 2.048 Mbps for the circuit.

### Example 3 (GATE level): circuit against packet

**Question:** A message of $10^6$ bits is sent over 4 links of 1 Mbps. The propagation delay is 2 ms per link. (i) Circuit switching: setup takes 500 ms, and the circuit gets the full 1 Mbps. (ii) Packet switching: each packet has 1000 bits of data and a 100 bit header. Find both times. Ignore teardown, processing and queuing.

**Solution:**

(i) $500 + \dfrac{10^6}{10^6}\,\text{s} + 4 \times 2 = 500 + 1000 + 8 =$ **1508 ms**

(ii) $n = 1000$ and $t_t = 1100/10^6 = 1.1$ ms.

$$T = (4 + 999) \times 1.1 + 8$$

$T = 1103.3 + 8 =$ **1111.3 ms**. Packet switching is faster here because the setup is long.

### Example 4 (GATE level): links of different speed

**Question:** Five packets of 1000 bytes go from A to B through one store-and-forward router. The first link has 10 Mbps, the second 2 Mbps. Each link has a propagation delay of 1 ms. Find the time until B has all the packets.

**Solution:** $t_{t1} = 8000/10^7 = 0.8$ ms and $t_{t2} = 8000/(2 \times 10^6) = 4$ ms.

$$T = (0.8 + 4) + 4 \times 4 + 2 \times 1$$

$T =$ **22.8 ms**. The packets queue at the router, because the second link is slower.

### Example 5 (tough): best packet size

**Question:** A message of 4000 bytes goes over 5 equal links. Each packet has a 10 byte header. Ignoring propagation delay, which amount of data per packet gives the smallest time?

**Solution:**

$$p = \sqrt{\frac{4000 \times 10}{4}} = 100 \text{ bytes}$$

There are 40 packets of 110 bytes, and the time is $(5 + 39) \times 110 = 4840$ byte times.

Check the neighbours: with 80 bytes, $(5+49) \times 90 = 4860$. With 125 bytes, $(5+31) \times 135 = 4860$. Both are larger.

## Background: outside the 2027 syllabus

These points are in the PDF, but the 2027 syllabus does not name them. Read once.

### Physical layer

It deals with the electrical, mechanical and functional characteristics of the transmission and sends binary data through a medium.

- There must be a physical connection, wired or wireless, between one hop and the next.
- **Electrical:** the signal depends on the link. Copper uses an electrical signal, optical fibre uses light.
- It also covers the transmission mode (simplex, half duplex, full duplex), the topology (bus, ring, star, mesh) and the encoding.
- Transmission is analog (continuous waveform) or digital (discrete binary signals).

**Modem:** converts digital signals to analog and back.

<svg viewBox="0 0 340 72" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M10 30 Q20 6 30 30 T50 30 T70 30 T90 30" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<text x="50" y="60" text-anchor="middle" font-size="10" fill="#111">analog line</text>
<polyline points="96,30 124,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="124,30 117,26 117,34" fill="#1a5fb4"/><polygon points="96,30 103,26 103,34" fill="#1a5fb4"/>
<rect x="126" y="14" width="88" height="32" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="33.85" text-anchor="middle" font-size="11" fill="#111">Modem</text>
<polyline points="216,30 244,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="244,30 237,26 237,34" fill="#1a5fb4"/><polygon points="216,30 223,26 223,34" fill="#1a5fb4"/>
<path d="M250 40 V20 H268 V40 H286 V20 H304 V40 H322 V20 H332" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<text x="290" y="60" text-anchor="middle" font-size="10" fill="#111">digital computer</text>
</g>
</svg>

**Multiplexer:** allows several signals to be carried on one transmission line at the same time. This uses the available bandwidth better (bandwidth utilisation).

<svg viewBox="0 0 340 118" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="10" y="4" width="60" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="40.0" y="17.325" text-anchor="middle" font-size="9.5" fill="#111">Client 1</text>
<rect x="10" y="32" width="60" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="40.0" y="45.325" text-anchor="middle" font-size="9.5" fill="#111">Client 2</text>
<rect x="10" y="60" width="60" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="40.0" y="73.325" text-anchor="middle" font-size="9.5" fill="#111">Client 3</text>
<rect x="10" y="88" width="60" height="20" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="40.0" y="101.325" text-anchor="middle" font-size="9.5" fill="#111">Client 4</text>
<polyline points="70,14 126,38" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,42 126,50" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,70 126,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,98 126,74" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="126" y="28" width="72" height="56" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="162.0" y="59.85" text-anchor="middle" font-size="11" fill="#111">MUX</text>
<polyline points="198,56 262,56" fill="none" stroke="#111" stroke-width="3"/>
<rect x="262" y="40" width="70" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="297.0" y="59.85" text-anchor="middle" font-size="11" fill="#111">Server</text>
<text x="230" y="48" text-anchor="middle" font-size="9.5" fill="#111">one line</text>
</g>
</svg>

### Baseband and broadband

| | Baseband | Broadband |
|---|---|---|
| Typical use | LAN | WAN |
| Signal | Digital, on a single wire | Analog, on several frequencies |
| Channel | One signal uses the entire bandwidth | Shared by many signals with **FDM** |

### Composite signals

A composite signal is made of many simple waves.

- **Periodic** signal: its frequencies are **discrete** values.
- **Non-periodic** signal: its frequencies are **continuous**.
- Its bandwidth is $f_H - f_L$.

### Digital signals

A 1 can be sent as a positive voltage and a 0 as zero voltage.

<svg viewBox="0 0 340 90" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="6" y="10" text-anchor="start" font-size="9.5" fill="#111">voltage</text>
<polyline points="20,76 20,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="20,16 16,23 24,23" fill="#1a5fb4"/>
<polyline points="20,76 230,76" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="230,76 223,72 223,80" fill="#1a5fb4"/>
<text x="236" y="80" text-anchor="start" font-size="9.5" fill="#111">time</text>
<path d="M20 34 H65 L65 76 H110 L110 34 H155 L155 34 H200 " fill="none" stroke="#1a5fb4" stroke-width="2"/>
<text x="42" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<text x="87" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">0</text>
<text x="132" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<text x="177" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
</g>
</svg>

This signal has 2 levels. More levels carry more bits each: $b$ bits per level need $L = 2^b$ levels.

| Term | Meaning |
|---|---|
| Bit rate | Bits sent per second |
| Baud rate | Signal changes per second |
| Channel capacity | The maximum rate at which data can be sent |

$$\text{Bit rate} = \text{Baud rate} \times \log_2 L$$

This holds when every signal element carries $\log_2 L$ bits. Manchester encoding below needs more changes per bit.

### Encoding

**Encoding** converts data from one format into another, specified format. **Decoding** is the reverse.

- **Unipolar:** all signal elements have the same sign.
- **Polar:** some elements are positive and some negative.

<svg viewBox="0 0 340 104" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="85" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Unipolar</text>
<text x="255" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Polar</text>
<polyline points="20,80 20,20" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="20,20 16,27 24,27" fill="#1a5fb4"/>
<polyline points="20,80 158,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="158,80 151,76 151,84" fill="#1a5fb4"/>
<path d="M20 34 H44 L44 80 H68 L68 34 H92 L92 80 H116 L116 34 H140 " fill="none" stroke="#1a5fb4" stroke-width="2"/>
<text x="14" y="38" text-anchor="middle" font-size="10" fill="#111">A</text>
<polyline points="190,96 190,20" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="190,20 186,27 194,27" fill="#1a5fb4"/>
<polyline points="190,58 328,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="328,58 321,54 321,62" fill="#1a5fb4"/>
<path d="M190 34 H214 L214 84 H238 L238 34 H262 L262 84 H286 L286 34 H310 " fill="none" stroke="#1a5fb4" stroke-width="2"/>
<text x="183" y="38" text-anchor="middle" font-size="10" fill="#111">A</text>
<text x="181" y="88" text-anchor="middle" font-size="10" fill="#111">−A</text>
</g>
</svg>

**Manchester** (used in classic Ethernet, IEEE 802.3): there is always a transition in the **middle** of the bit.

- 1 → low to high
- 0 → high to low

**Differential Manchester** (used in token ring, IEEE 802.5): there is also always a transition in the middle, but it is only for the clock. The bit is shown at the **start** of the interval.

- 0 → transition at the start
- 1 → no transition at the start

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="57.5" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">0</text>
<text x="132.5" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<text x="207.5" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">0</text>
<text x="282.5" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<polyline points="20.0,18 20.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="95.0,18 95.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="170.0,18 170.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="245.0,18 245.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="320.0,18 320.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<path d="M20.0 28 H57.5 L57.5 58 H95.0 L95.0 58 H132.5 L132.5 28 H170.0 L170.0 28 H207.5 L207.5 58 H245.0 L245.0 58 H282.5 L282.5 28 H320.0 " fill="none" stroke="#1a5fb4" stroke-width="2"/>
<text x="20" y="72" text-anchor="start" font-size="9.5" fill="#111">Manchester</text>
<path d="M20.0 114 H57.5 L57.5 84 H95.0 L95.0 84 H132.5 L132.5 114 H170.0 L170.0 84 H207.5 L207.5 114 H245.0 L245.0 114 H282.5 L282.5 84 H320.0 " fill="none" stroke="#c0392b" stroke-width="2"/>
<text x="20" y="128" text-anchor="start" font-size="9.5" fill="#111">Differential Manchester</text>
</g>
</svg>

Two signal changes may be needed for one bit, so the baud rate is up to **twice** the bit rate.

### Noise

Noise is any unwanted signal that gets added to the original signal.

| Type | Cause |
|---|---|
| Thermal | Random motion of electrons in the wire |
| Crosstalk | Radiation from a signal in a nearby wire |
| Impulse | A short spike, for example from lightning |

$$\text{SNR} = \frac{\text{average signal power}}{\text{average noise power}}$$

$$\text{SNR}_{dB} = 10 \log_{10} \text{SNR}$$

A high SNR means that noise affects the signal little. A low SNR means that it is affected strongly.

### Maximum data rate

It depends on the bandwidth, the number of signal levels and the noise.

<svg viewBox="0 0 340 80" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="105" y="4" width="130" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.675" text-anchor="middle" font-size="10.5" fill="#111">Data rate</text>
<polyline points="170,28 170,38 85.0,38 85.0,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="85.0,48 81.0,41 89.0,41" fill="#1a5fb4"/>
<polyline points="170,28 170,38 255.0,38 255.0,48" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="255.0,48 251.0,41 259.0,41" fill="#1a5fb4"/>
<rect x="4.0" y="49" width="162.0" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="64.5" text-anchor="middle" font-size="10" fill="#111">Noiseless: Nyquist</text>
<rect x="174.0" y="49" width="162.0" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="255.0" y="64.5" text-anchor="middle" font-size="10" fill="#111">Noisy: Shannon</text>
</g>
</svg>

**Nyquist** (noiseless channel):

$$C = 2 B \log_2 L$$

**Shannon** (noisy channel):

$$C = B \log_2 (1 + \text{SNR})$$

- $B$ is the bandwidth in **hertz**, $L$ the number of signal levels.
- SNR is the plain ratio, **not** in dB. For 30 dB use $10^{30/10} = 1000$.

## Questions from the PDF, with solutions

Try each question first.

**Question 1** · PDF p. 33 · Practice Q1

A path in a digital circuit-switched network has a data rate of 1 Mbps. The exchange of 2000 bits is required for the setup and teardown phase. The distance between the two parties is 5000 km. The propagation speed is $2 \times 10^8$ m/s. What is the total delay if 1000 bits of data are exchanged during the data transfer phase?

<details>
<summary><b>Show solution</b></summary>

Take three control messages, as the PDF does: setup request, setup reply, and teardown. Each has 2000 bits and travels the path once.

- $t_p = \dfrac{5 \times 10^6}{2 \times 10^8} = 25$ ms
- Control message: $t_t = 2000/10^6 = 2$ ms
- Data: $t_t = 1000/10^6 = 1$ ms

Total $= 3(25 + 2) + (25 + 1) = 81 + 26 =$ **107 ms**

**Mistake in the PDF:** it also uses 2 ms for the data and gets $4 \times 27 = 108$ ms. But the data has 1000 bits, not 2000.

</details>

---

**Question 2** · PDF p. 33 · Practice Q2

For a circuit-switched network, a datagram network and a virtual circuit network, mark the phases (setup, data transfer, teardown) in which **end-to-end addressing** is required.

<details>
<summary><b>Show solution</b></summary>

| | Setup | Data transfer | Teardown |
|---|:-:|:-:|:-:|
| Circuit switched | ✓ | – | ✓ |
| Datagram | – | ✓ | – |
| Virtual circuit | ✓ | – (local VCI) | ✓ |

- Circuit: in the data phase the reserved channel itself shows the path.
- Datagram: there is only the transfer phase, and each packet needs the full address.
- Virtual circuit: in the data phase a **local** label (VCI) is enough.

**Mistake in the PDF:** it also ticks the data transfer phase of the virtual circuit. Its own table on page 34 says that later packets need only a local header.

</details>

---

**Question 3** · PDF p. 34 · Practice Q3

Compare virtual circuit and datagram networks.

<details>
<summary><b>Show solution</b></summary>

| Virtual circuit | Datagram |
|---|---|
| First packet needs a global header, the others only a local one | Every packet needs a full header |
| Connection-oriented; resources can be reserved | Connectionless; nothing is reserved |
| Same path, so packets are in order | Paths may differ |
| Highly reliable | Not reliable |
| Cost is high | Cost is not high |
| ATM | IP networks |

"Highly reliable" means order and, if reserved, enough resources. A virtual circuit can still lose a packet, and it breaks if a switch on its path fails.

</details>

---

**Question 4** · PDF p. 34 · **GATE 2004** (year as given in the PDF)

Which one of the following is **false**?

- (a) Packet switching leads to better utilization of bandwidth than circuit switching.
- (b) Packet switching results in less variation in delay than circuit switching.
- (c) Packet switching requires more per packet processing than circuit switching.
- (d) Packet switching can lead to reordering, unlike circuit switching.

<details>
<summary><b>Show solution</b></summary>

- (a) true: nothing is reserved, so nothing is wasted.
- (b) **false:** packets wait in queues of changing length, so the delay varies **more**. In a circuit the delay is constant.
- (c) true: every router must read the header of each packet.
- (d) true for datagrams, which may take different paths.

**Answer: (b)**

</details>

---

**Question 5** · PDF p. 32 · Concept Building Exercise

(a) Is out-of-order arrival possible in circuit-switched networks? (b) Which has the better efficiency, a datagram network or a circuit-switched network, and why?

<details>
<summary><b>Show solution</b></summary>

(a) **No.** All data follows the same path.

(b) The **datagram** network. Resources are allocated on demand, so no bandwidth is wasted.

</details>

---

**Question 6** · PDF p. 28 · Practice Q1

Television channels have a bandwidth of 4 MHz. If 8-level digital signals are used, how many bits per second can be sent? Assume that the channel is noiseless.

<details>
<summary><b>Show solution</b></summary>

Nyquist: $C = 2 \times 4 \times 10^6 \times \log_2 8 = 2 \times 4 \times 3 =$ **24 Mbps**

</details>

---

**Question 7** · PDF p. 29 · Practice Q2

Which type of communication (simplex, half duplex or full duplex) are a railway track and an oil pipeline?

<details>
<summary><b>Show solution</b></summary>

**Half duplex.** Trains or oil can go in both directions, but only in one direction at a time (for a single track or pipe).

</details>

---

**Question 8** · PDF p. 29 · Practice Q3 and Q4

(a) What is the effect on the data rate if the bandwidth is doubled? (b) How will the rate improve if we double the SNR?

<details>
<summary><b>Show solution</b></summary>

(a) The rate **doubles**. $B$ is a factor in both formulas (with the same SNR or the same number of levels).

(b) It increases only **slightly**, because SNR is inside the logarithm. For a high SNR, doubling it adds about $B$ bits per second:

$$B\log_2(2\,\text{SNR}) = B\log_2 \text{SNR} + B$$

Example with $B = 3000$ Hz: SNR 1000 gives about 29.9 kbps, and SNR 2000 gives about 32.9 kbps.

</details>

---

**Question 9** · PDF p. 28 · Concept Building Exercises

(a) A noiseless channel has a bandwidth of 6000 Hz and transmits a signal with 2 levels. What is the maximum bit rate? (b) In a noisy channel the SNR is so low that we take it as 0. What is the capacity?

<details>
<summary><b>Show solution</b></summary>

(a) Nyquist: $2 \times 6000 \times \log_2 2 =$ **12000 bps**

(b) Shannon: $B \log_2(1 + 0) = B \times 0 =$ **0**. The signal is lost in the noise, so the capacity is zero although there is bandwidth.

</details>

---

**Question 10** · PDF p. 27 · Rack Your Brain

Find the Manchester and the differential Manchester encoding of **10110110**.

<details>
<summary><b>Show solution</b></summary>

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="38.75" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<text x="76.25" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">0</text>
<text x="113.75" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<text x="151.25" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<text x="188.75" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">0</text>
<text x="226.25" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<text x="263.75" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">1</text>
<text x="301.25" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">0</text>
<polyline points="20.0,18 20.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="57.5,18 57.5,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="95.0,18 95.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="132.5,18 132.5,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="170.0,18 170.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="207.5,18 207.5,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="245.0,18 245.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="282.5,18 282.5,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<polyline points="320.0,18 320.0,130" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 3"/>
<path d="M20.0 58 H38.75 L38.75 28 H57.5 L57.5 28 H76.25 L76.25 58 H95.0 L95.0 58 H113.75 L113.75 28 H132.5 L132.5 58 H151.25 L151.25 28 H170.0 L170.0 28 H188.75 L188.75 58 H207.5 L207.5 58 H226.25 L226.25 28 H245.0 L245.0 58 H263.75 L263.75 28 H282.5 L282.5 28 H301.25 L301.25 58 H320.0 " fill="none" stroke="#1a5fb4" stroke-width="2"/>
<text x="20" y="72" text-anchor="start" font-size="9.5" fill="#111">Manchester</text>
<path d="M20.0 84 H38.75 L38.75 114 H57.5 L57.5 84 H76.25 L76.25 114 H95.0 L95.0 114 H113.75 L113.75 84 H132.5 L132.5 84 H151.25 L151.25 114 H170.0 L170.0 84 H188.75 L188.75 114 H207.5 L207.5 114 H226.25 L226.25 84 H245.0 L245.0 84 H263.75 L263.75 114 H282.5 L282.5 84 H301.25 L301.25 114 H320.0 " fill="none" stroke="#c0392b" stroke-width="2"/>
<text x="20" y="128" text-anchor="start" font-size="9.5" fill="#111">Differential Manchester</text>
</g>
</svg>

H = high, L = low. Each pair is the first and second half of the bit.

| Bit | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Manchester | LH | HL | LH | LH | HL | LH | LH | HL |
| Differential | HL | HL | LH | HL | HL | LH | HL | HL |

The differential line assumes that the signal was high before the first bit. If it was low, every level is inverted.

</details>

---

**Question 11** · PDF p. 25 · Concept Building Exercise

(a) For 2 bits per level, how many levels are needed? (b) What is the bit rate? (c) What is the baud rate? (d) What is channel capacity?

<details>
<summary><b>Show solution</b></summary>

(a) $2^2 =$ **4** levels. (One bit per level needs 2 levels.)

(b) The number of bits sent per second.

(c) The number of times the signal changes per second.

(d) The maximum rate at which data can be communicated.

</details>

---

**Question 12** · PDF p. 23 · Rack Your Brain

(a) Is it possible to transmit multiple signals on a single cable? (b) Which multiplexing technique does a baseband signal use?

<details>
<summary><b>Show solution</b></summary>

(a) **Yes**, with multiplexing.

(b) **TDM.** A baseband signal uses the entire bandwidth, so the signals can only take turns in time. Broadband uses FDM.

</details>

---

**Question 13** · PDF p. 22, 23 · Questions in the text

(a) Why is a modem used? (b) Why are multiplexers used? (c) What are composite signals? (d) What is the difference between 5 kbps and 5 Hz?

<details>
<summary><b>Show solution</b></summary>

(a) To convert digital signals to analog and analog signals to digital.

(b) To carry several signals on a single transmission line.

(c) Signals made of many simple waves. They may be periodic or non-periodic.

(d) Both are called bandwidth. 5 Hz is a range of frequencies that the channel can pass. 5 kbps is the data rate of a link.

</details>

## More PYQs on this topic

These are not in the PDF.

**GATE CSE 2012** · 2 marks

Consider a source computer (S) transmitting a file of size $10^6$ bits to a destination computer (D) over a network of two routers (R1 and R2) and three links (L1, L2 and L3). L1 connects S to R1; L2 connects R1 to R2; and L3 connects R2 to D. Let each link be of length 100 km. Assume signals travel over each link at a speed of $10^8$ meters per second. Assume that the link bandwidth on each link is 1 Mbps. Let the file be broken down into 1000 packets each of size 1000 bits. Find the total sum of transmission and propagation delays in transmitting the file from S to D.

<svg viewBox="0 0 340 48" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="3" y="8" width="42" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="24.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">S</text>
<rect x="100" y="8" width="42" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="121.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">R1</text>
<rect x="197" y="8" width="42" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="218.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">R2</text>
<rect x="294" y="8" width="42" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="315.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">D</text>
<polyline points="45,22 100,22" fill="none" stroke="#111" stroke-width="1.5"/><text x="72" y="16" text-anchor="middle" font-size="10" fill="#111">L1</text>
<polyline points="142,22 197,22" fill="none" stroke="#111" stroke-width="1.5"/><text x="169" y="16" text-anchor="middle" font-size="10" fill="#111">L2</text>
<polyline points="239,22 294,22" fill="none" stroke="#111" stroke-width="1.5"/><text x="266" y="16" text-anchor="middle" font-size="10" fill="#111">L3</text>
</g>
</svg>

- (a) 1005 ms
- (b) 1010 ms
- (c) 3000 ms
- (d) 3003 ms

<details>
<summary><b>Show solution</b></summary>

$t_t = 1000/10^6 = 1$ ms, $t_p = 10^5/10^8 = 1$ ms, $k = 3$, $n = 1000$.

$$T = (3 + 999) \times 1 + 3 \times 1$$

$T = 1002 + 3 = 1005$ ms

**Answer: (a)**

</details>

---

**GATE CSE 2014 Set 2** · 2 marks

Consider the store and forward packet switched network given below. Assume that the bandwidth of each link is $10^6$ bytes/sec. A user on host A sends a file of size $10^3$ bytes to host B through routers R1 and R2 in three different ways. In the first case a single packet containing the complete file is transmitted from A to B. In the second case, the file is split into 10 equal parts, and these packets are transmitted from A to B. In the third case, the file is split into 20 equal parts and these packets are sent from A to B. Each packet contains 100 bytes of header information along with the user data. Consider only transmission time and ignore processing, queuing and propagation delays. Also assume that there are no errors during transmission. Let T1, T2 and T3 be the times taken to transmit the file in the first, second and third case respectively. Which one of the following is CORRECT?

<svg viewBox="0 0 340 48" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="3" y="8" width="42" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="24.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="100" y="8" width="42" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="121.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">R1</text>
<rect x="197" y="8" width="42" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="218.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">R2</text>
<rect x="294" y="8" width="42" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="315.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<polyline points="45,22 100,22" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="142,22 197,22" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="239,22 294,22" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

- (a) T1 < T2 < T3
- (b) T1 > T2 > T3
- (c) T2 = T3, T3 < T1
- (d) T1 = T3, T3 > T2

<details>
<summary><b>Show solution</b></summary>

$k = 3$, and 1 byte takes 1 μs.

| Case | $n$ | Packet | $(k+n-1)\,t_t$ |
|---|:-:|:-:|---|
| 1 | 1 | 1100 B | $3 \times 1100 = 3300$ μs |
| 2 | 10 | 200 B | $12 \times 200 = 2400$ μs |
| 3 | 20 | 150 B | $22 \times 150 = 3300$ μs |

**Answer: (d)**

</details>

---

**GATE CSE 2015 Set 3** · 2 marks · NAT

Two hosts are connected via a packet switch with $10^7$ bits per second links. Each link has a propagation delay of 20 microseconds. The switch begins forwarding a packet 35 microseconds after it receives the same. If 10000 bits of data are to be transmitted between the two hosts using a packet size of 5000 bits, the time elapsed between the transmission of the first bit of data and the reception of the last bit of the data in microseconds is ______.

<details>
<summary><b>Show solution</b></summary>

$n = 2$, $k = 2$, $t_t = 5000/10^7 = 500$ μs.

$$T = 3 \times 500 + 2 \times 20 + 35$$

**Answer: 1575**

</details>

---

**GATE CSE 2005** · 2 marks

In a packet switching network, packets are routed from source to destination along a single path having two intermediate nodes. If the message size is 24 bytes and each packet contains a header of 3 bytes, then the optimum packet size is:

- (a) 4
- (b) 6
- (c) 7
- (d) 9

<details>
<summary><b>Show solution</b></summary>

Two intermediate nodes give $k = 3$ links.

$$p = \sqrt{\frac{24 \times 3}{3-1}} = 6 \text{ bytes of data}$$

Packet size $= 6 + 3 = 9$ bytes.

Check with the options (time in byte times):

| Packet | Data | $n$ | $(n+2) \times$ packet |
|:-:|:-:|:-:|:-:|
| 4 | 1 | 24 | 104 |
| 6 | 3 | 8 | 60 |
| 7 | 4 | 6 | 56 |
| 9 | 6 | 4 | **54** |

**Answer: (d)**

</details>

## Common traps

- Bytes and bits: multiply file sizes by 8.
- $k$ is the number of **links**, one more than the number of routers.
- Never multiply $n \times k \times t_t$. The links work in parallel.
- $t_p$ is added once per **link**, not once per packet.
- Add the header to every packet before you calculate $t_t$.
- In circuit switching use the bandwidth of the reserved channel.
- A virtual circuit keeps the order but does **not** always reserve resources.
- A VCI is local to one link and changes at each switch. A destination address does not change.

## How GATE asks it

| Year | Asked |
|---|---|
| 2004 | Packet and circuit switching: false statement |
| 2005 | Best packet size |
| 2012 | Total delay with 2 routers |
| 2014 Set 2 | Same file in 1, 10 and 20 packets |
| 2015 Set 3 | Delay with a switch that needs processing time |

It is usually one 2-mark numerical. $t_t$ and $t_p$ are also the base of CSMA/CD and TCP questions.

## Summary

- $t_t = L/B$, $t_p = d/v$. Latency is the sum of transmission, propagation, queuing and processing delay.
- Circuit: setup, reserved, constant delay, waste. Datagram: no setup, any path, out of order. Virtual circuit: setup, one path, in order, VCI.
- Circuit time $= \text{setup} + M/B + k\,t_p$ (+ teardown).
- Packet time $= (k + n - 1)\,t_t + k\,t_p + (k-1)\,t_{pr}$.
- The slowest link decides the throughput.
