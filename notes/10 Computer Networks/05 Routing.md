---
title: Routing
---

A router must know on which link to send each packet. This topic explains how routers build their tables with **distance vector** and **link state** routing. **The exam asks for updated distance vectors, unused links, count to infinity and the comparison of the two methods.**

## Flooding and routing

**Flooding:** a packet is sent on **every** possible path.

<svg viewBox="0 0 340 136" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="54" width="50" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="29.0" y="71.5" text-anchor="middle" font-size="10" fill="#111">Host A</text>
<rect x="286" y="54" width="50" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="311.0" y="71.5" text-anchor="middle" font-size="10" fill="#111">Host B</text>
<circle cx="110" cy="20" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="24" text-anchor="middle" font-size="10" fill="#111">R</text>
<circle cx="210" cy="20" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="210" y="24" text-anchor="middle" font-size="10" fill="#111">R</text>
<circle cx="150" cy="68" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="150" y="72" text-anchor="middle" font-size="10" fill="#111">R</text>
<circle cx="100" cy="116" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="100" y="120" text-anchor="middle" font-size="10" fill="#111">R</text>
<circle cx="165" cy="116" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="165" y="120" text-anchor="middle" font-size="10" fill="#111">R</text>
<circle cx="230" cy="116" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="120" text-anchor="middle" font-size="10" fill="#111">R</text>
<polyline points="54,60 76,60 76,20 96,20" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="96,20 89,16 89,24" fill="#1a5fb4"/>
<polyline points="124,20 196,20" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="196,20 189,16 189,24" fill="#1a5fb4"/>
<polyline points="224,20 262,20 262,60 285,60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="285,60 278,56 278,64" fill="#1a5fb4"/>
<polyline points="54,68 136,68" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="136,68 129,64 129,72" fill="#1a5fb4"/>
<polyline points="164,68 285,68" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="285,68 278,64 278,72" fill="#1a5fb4"/>
<polyline points="54,76 70,76 70,116 86,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="86,116 79,112 79,120" fill="#1a5fb4"/>
<polyline points="114,116 151,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="151,116 144,112 144,120" fill="#1a5fb4"/>
<polyline points="179,116 216,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="216,116 209,112 209,120" fill="#1a5fb4"/>
<polyline points="244,116 262,116 262,76 285,76" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="285,76 278,72 278,80" fill="#1a5fb4"/>
</g>
</svg>

**Routing:** the router decides on **one** path with the help of a **routing table**.

<svg viewBox="0 0 340 116" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="44" width="46" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="27.0" y="61.5" text-anchor="middle" font-size="10" fill="#111">Host A</text>
<rect x="290" y="44" width="46" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="313.0" y="61.5" text-anchor="middle" font-size="10" fill="#111">Host B</text>
<circle cx="90" cy="58" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="150" cy="26" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="230" cy="26" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="150" cy="92" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="230" cy="92" r="13" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<polyline points="50,58 76,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="76,58 69,54 69,62" fill="#1a5fb4"/>
<polyline points="101,50 139,32" fill="none" stroke="#1a5fb4" stroke-width="2.4"/>
<polyline points="163,26 217,26" fill="none" stroke="#1a5fb4" stroke-width="2.4"/>
<polyline points="241,33 289,52" fill="none" stroke="#1a5fb4" stroke-width="2.4"/>
<polyline points="101,66 139,86" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="163,92 217,92" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="241,85 289,66" fill="none" stroke="#888" stroke-width="1.5"/>
<text x="190" y="18" text-anchor="middle" font-size="9.5" fill="#1a5fb4">chosen path</text>
<text x="190" y="110" text-anchor="middle" font-size="9.5" fill="#111">not used</text>
</g>
</svg>

| | Flooding | Routing |
|---|---|---|
| Reliability | High, some copy arrives | Lower |
| Shortest path | Always found, since all paths are used | Not guaranteed |
| Traffic | High | Low |
| Duplicate packets | Many | None |

> [!NOTE]
> **Switching** (forwarding) moves a packet from an input link to an output link. **Routing** decides which output link is the right one.

## Types of routing

| | Static | Dynamic |
|---|---|---|
| Routes come from | The administrator, by hand | A routing protocol |
| Change of topology or traffic | Table stays the same | Table is **updated** |
| Protocol | Not needed | Needed |
| Used in | Small networks | Large networks |
| Examples | – | Distance vector, link state |

### Fields of a routing table

| Field | Meaning |
|---|---|
| Mask | Mask for this entry |
| Network address | Network of the destination |
| Next-hop address | The next router on the path |
| Interface | Name of the outgoing interface |
| Flags | State of the entry, for example "up" |
| Reference count | Number of users of this route at the moment |
| Use | Number of packets sent with this entry |

## Distance vector routing (DVR)

Every router keeps a **distance vector**: its best known distance to each destination.

1. **Start:** a router knows only the distances to its neighbours. All others are $\infty$.
2. **Exchange:** it sends its vector to its **neighbours** only, and receives theirs.
3. **Update:** it calculates a new table with the Bellman-Ford equation.
4. Repeat. With $n$ routers, at most $n-1$ rounds in total are needed. Then the tables are stable (**converged**).

**Bellman-Ford equation**

<svg viewBox="0 0 340 128" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="40,58 150,20" fill="none" stroke="#111" stroke-width="1.5"/><text x="92" y="34.0" text-anchor="middle" font-size="10" fill="#111">c(x, a)</text>
<polyline points="40,58 150,58" fill="none" stroke="#111" stroke-width="1.5"/><text x="92" y="53.0" text-anchor="middle" font-size="10" fill="#111"></text>
<polyline points="40,58 150,96" fill="none" stroke="#111" stroke-width="1.5"/><text x="92" y="72.0" text-anchor="middle" font-size="10" fill="#111"></text>
<polyline points="166,20 290,58" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="166,58 290,58" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="166,96 290,58" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="40" cy="58" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="40" y="62" text-anchor="middle" font-size="11" fill="#111">x</text>
<circle cx="152" cy="20" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<circle cx="152" cy="58" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<circle cx="152" cy="96" r="14" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="152" y="24" text-anchor="middle" font-size="11" fill="#111">a</text>
<circle cx="292" cy="58" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="292" y="62" text-anchor="middle" font-size="11" fill="#111">y</text>
<text x="236" y="30" text-anchor="middle" font-size="10" fill="#111">d(a, y)</text>
<text x="152" y="124" text-anchor="middle" font-size="9.5" fill="#111">neighbours of x</text>
</g>
</svg>

$$d_x(y) = \min_a \{\, c(x,a) + d_a(y) \,\}$$

- $d_x(y)$: least cost from $x$ to $y$
- $c(x,a)$: cost of the **direct link** from $x$ to its neighbour $a$
- $d_a(y)$: distance that $a$ has reported
- The minimum goes over all neighbours $a$ of $x$. The best $a$ becomes the **next hop**.

### Worked example

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,26 230,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">12</text>
<polyline points="110,26 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="110,110 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="230,26 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="240.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">4</text>
<polyline points="110,26 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="180.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<circle cx="110" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="30" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="230" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="30" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
<circle cx="110" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="114" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="230" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="114" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
</g>
</svg>

**Step 1: local knowledge.** Each column is the table of one router. The next hop is in brackets.

| To | R1 | R2 | R3 | R4 |
|---|:-:|:-:|:-:|:-:|
| R1 | 0 | 3 (R1) | ∞ | 2 (R1) |
| R2 | 3 (R2) | 0 | 4 (R2) | 8 (R2) |
| R3 | ∞ | 4 (R3) | 0 | 12 (R3) |
| R4 | 2 (R4) | 8 (R4) | 12 (R4) | 0 |

**Step 2: first exchange.** R1 receives the vectors of R2 and R4. The link costs are 3 and 2.

| R1 to | Via R2 | Via R4 | New |
|---|---|---|---|
| R2 | 3 + 0 | 2 + 8 | **3** |
| R3 | 3 + 4 | 2 + 12 | **7** via R2 |
| R4 | 3 + 8 | 2 + 0 | **2** |

R2 has the neighbours R1, R3 and R4, with link costs 3, 4 and 8:

| R2 to | Via R1 | Via R3 | Via R4 | New |
|---|---|---|---|---|
| R1 | 3 + 0 | 4 + ∞ | 8 + 2 | **3** |
| R3 | 3 + ∞ | 4 + 0 | 8 + 12 | **4** |
| R4 | 3 + 2 | 4 + 12 | 8 + 0 | **5** via R1 |

R3 has the neighbours R2 and R4, with link costs 4 and 12:

| R3 to | Via R2 | Via R4 | New |
|---|---|---|---|
| R1 | 4 + 3 | 12 + 2 | **7** via R2 |
| R2 | 4 + 0 | 12 + 8 | **4** |
| R4 | 4 + 8 | 12 + 0 | **12** |

R4 has the neighbours R1, R2 and R3, with link costs 2, 8 and 12:

| R4 to | Via R1 | Via R2 | Via R3 | New |
|---|---|---|---|---|
| R1 | 2 + 0 | 8 + 3 | 12 + ∞ | **2** |
| R2 | 2 + 3 | 8 + 0 | 12 + 4 | **5** via R1 |
| R3 | 2 + ∞ | 8 + 4 | 12 + 0 | **12** |

Tables after the first exchange:

| To | R1 | R2 | R3 | R4 |
|---|:-:|:-:|:-:|:-:|
| R1 | 0 | 3 (R1) | 7 (R2) | 2 (R1) |
| R2 | 3 (R2) | 0 | 4 (R2) | 5 (R1) |
| R3 | 7 (R2) | 4 (R3) | 0 | 12 (R3) |
| R4 | 2 (R4) | 5 (R1) | 12 (R4) | 0 |

**Step 3: second exchange.** Only the pair R3–R4 improves:

- R3 to R4: via R2 $4 + 5 = 9$, via R4 $12 + 0$ → **9** via R2
- R4 to R3: via R1 $2 + 7 = 9$, via R2 $8 + 4$, via R3 $12$ → **9** via R1

| To | R1 | R2 | R3 | R4 |
|---|:-:|:-:|:-:|:-:|
| R1 | 0 | 3 (R1) | 7 (R2) | 2 (R1) |
| R2 | 3 (R2) | 0 | 4 (R2) | 5 (R1) |
| R3 | 7 (R2) | 4 (R3) | 0 | 9 (R1) |
| R4 | 2 (R4) | 5 (R1) | 9 (R2) | 0 |

**Step 4: third exchange.** Nothing changes, so the tables have converged. The path R4 → R1 → R2 → R3 costs $2 + 3 + 4 = 9$.

> [!WARNING]
> - Always add the cost of the **direct link** to the neighbour, not your current best distance to it.
> - Use the vectors of the **previous** round. All routers update at the same time.

### Good news travels fast

R1 is connected to R2 for the first time. Each number is the distance to **R1**.

<svg viewBox="0 0 340 106" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="60.0,24 143.33333333333331,24" fill="none" stroke="#555" stroke-width="1.5"/>
<text x="101.66666666666666" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="143.33333333333331,24 226.66666666666666,24" fill="none" stroke="#555" stroke-width="1.5"/>
<text x="185.0" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="226.66666666666666,24 310.0,24" fill="none" stroke="#555" stroke-width="1.5"/>
<text x="268.3333333333333" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<circle cx="60.0" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="60.0" y="28" text-anchor="middle" font-size="10" fill="#111">R1</text>
<circle cx="143.33333333333331" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="143.33333333333331" y="28" text-anchor="middle" font-size="10" fill="#111">R2</text>
<circle cx="226.66666666666666" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="226.66666666666666" y="28" text-anchor="middle" font-size="10" fill="#111">R3</text>
<circle cx="310.0" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="310.0" y="28" text-anchor="middle" font-size="10" fill="#111">R4</text>
<text x="4" y="58" text-anchor="start" font-size="9.5" fill="#111">start</text>
<text x="143.33333333333331" y="58" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">1</text>
<text x="226.66666666666666" y="58" text-anchor="middle" font-size="11" fill="#111">∞</text>
<text x="310.0" y="58" text-anchor="middle" font-size="11" fill="#111">∞</text>
<text x="4" y="76" text-anchor="start" font-size="9.5" fill="#111">round 1</text>
<text x="143.33333333333331" y="76" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="226.66666666666666" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">2</text>
<text x="310.0" y="76" text-anchor="middle" font-size="11" fill="#111">∞</text>
<text x="4" y="94" text-anchor="start" font-size="9.5" fill="#111">round 2</text>
<text x="143.33333333333331" y="94" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="226.66666666666666" y="94" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="310.0" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">3</text>
</g>
</svg>

After each exchange one more router knows the new route.

### Bad news travels slowly: count to infinity

The link R1–R2 fails.

<svg viewBox="0 0 340 178" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="70,24 180,24" fill="none" stroke="#aaa" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="125.0" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">✕</text>
<polyline points="180,24 290,24" fill="none" stroke="#555" stroke-width="1.5"/>
<text x="235.0" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<circle cx="70" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="70" y="28" text-anchor="middle" font-size="10" fill="#111">R1</text>
<circle cx="180" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="180" y="28" text-anchor="middle" font-size="10" fill="#111">R2</text>
<circle cx="290" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="290" y="28" text-anchor="middle" font-size="10" fill="#111">R3</text>
<text x="4" y="58" text-anchor="start" font-size="9.5" fill="#111">before</text>
<text x="180" y="58" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="290" y="58" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="4" y="76" text-anchor="start" font-size="9.5" fill="#111">link fails</text>
<text x="180" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">∞</text>
<text x="290" y="76" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="4" y="94" text-anchor="start" font-size="9.5" fill="#111">R3 tells R2</text>
<text x="180" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">3</text>
<text x="290" y="94" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="4" y="112" text-anchor="start" font-size="9.5" fill="#111">R2 tells R3</text>
<text x="180" y="112" text-anchor="middle" font-size="11" fill="#111">3</text>
<text x="290" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">4</text>
<text x="4" y="130" text-anchor="start" font-size="9.5" fill="#111">R3 tells R2</text>
<text x="180" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">5</text>
<text x="290" y="130" text-anchor="middle" font-size="11" fill="#111">4</text>
<text x="4" y="148" text-anchor="start" font-size="9.5" fill="#111">R2 tells R3</text>
<text x="180" y="148" text-anchor="middle" font-size="11" fill="#111">5</text>
<text x="290" y="148" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">6</text>
<text x="4" y="166" text-anchor="start" font-size="9.5" fill="#111">…</text>
<text x="180" y="166" text-anchor="middle" font-size="11" fill="#111">…</text>
<text x="290" y="166" text-anchor="middle" font-size="11" fill="#111">…</text>
</g>
</svg>

- R2 loses its route to R1. But R3 still says "I can reach R1 with cost 2". R2 does not know that this path goes **through R2 itself**, so it stores $2 + 1 = 3$.
- Then R3 hears 3 from R2 and stores 4, and so on.
- The values rise by small steps until they reach the number that means infinity. Packets for R1 circle between R2 and R3 during this time.

### Solution: split horizon

A router does **not advertise a route back** on the interface through which it learned the route.

<svg viewBox="0 0 340 124" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="70,24 180,24" fill="none" stroke="#aaa" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="125.0" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">✕</text>
<polyline points="180,24 290,24" fill="none" stroke="#555" stroke-width="1.5"/>
<text x="235.0" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<circle cx="70" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="70" y="28" text-anchor="middle" font-size="10" fill="#111">R1</text>
<circle cx="180" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="180" y="28" text-anchor="middle" font-size="10" fill="#111">R2</text>
<circle cx="290" cy="24" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="290" y="28" text-anchor="middle" font-size="10" fill="#111">R3</text>
<text x="4" y="58" text-anchor="start" font-size="9.5" fill="#111">before</text>
<text x="180" y="58" text-anchor="middle" font-size="11" fill="#111">1</text>
<text x="290" y="58" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="4" y="76" text-anchor="start" font-size="9.5" fill="#111">link fails</text>
<text x="180" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">∞</text>
<text x="290" y="76" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="4" y="94" text-anchor="start" font-size="9.5" fill="#111">R3 is silent</text>
<text x="180" y="94" text-anchor="middle" font-size="11" fill="#111">∞</text>
<text x="290" y="94" text-anchor="middle" font-size="11" fill="#111">2</text>
<text x="4" y="112" text-anchor="start" font-size="9.5" fill="#111">R2 tells R3</text>
<text x="180" y="112" text-anchor="middle" font-size="11" fill="#111">∞</text>
<text x="290" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="#1a5fb4">∞</text>
</g>
</svg>

R3 reaches R1 through R2, so R3 does not tell R2 about R1. R2 keeps $\infty$ and tells R3, so R3 sets $\infty$ too.

| Method | What R3 tells R2 about R1 |
|---|---|
| Split horizon | Nothing |
| Split horizon with **poison reverse** | "Distance $\infty$" |

### Unused links and changes

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,26 200,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="155.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="200,26 300,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="250.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="110,26 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="200,26 200,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="210.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">7</text>
<polyline points="110,110 200,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="155.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="30,110 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="70.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<circle cx="110" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="30" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="200" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="30" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
<circle cx="300" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="300" y="30" text-anchor="middle" font-size="10.5" fill="#111">R6</text>
<circle cx="30" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="30" y="114" text-anchor="middle" font-size="10.5" fill="#111">R5</text>
<circle cx="110" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="114" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="200" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="114" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
</g>
</svg>

The vectors after convergence (order R1, R2, R3, R4, R5, R6):

| Router | Vector |
|---|---|
| R1 | 0, 1, 5, 3, 11, 3 |
| R2 | 1, 0, 6, 4, 12, 2 |
| R3 | 5, 6, 0, 2, 10, 8 |
| R4 | 3, 4, 2, 0, 8, 6 |
| R5 | 11, 12, 10, 8, 0, 14 |
| R6 | 3, 2, 8, 6, 14, 0 |

A link is **never used** if the shortest path between its two ends is cheaper than the link itself. R2–R3 costs 7, but R2 → R1 → R4 → R3 costs $1 + 3 + 2 = 6$. So the link R2–R3 is unused.

Now the cost of R2–R3 falls to 5:

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,26 200,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="155.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="200,26 300,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="250.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="110,26 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="200,26 200,110" fill="none" stroke="#c0392b" stroke-width="2.4"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="210.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">5</text>
<polyline points="110,110 200,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="155.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="30,110 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="70.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<circle cx="110" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="30" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="200" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="30" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
<circle cx="300" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="300" y="30" text-anchor="middle" font-size="10.5" fill="#111">R6</text>
<circle cx="30" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="30" y="114" text-anchor="middle" font-size="10.5" fill="#111">R5</text>
<circle cx="110" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="114" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="200" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="114" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
</g>
</svg>

| Router | New vector |
|---|---|
| R2 | 1, 0, **5**, 4, 12, 2 |
| R3 | 5, **5**, 0, 2, 10, **7** |
| R6 | 3, 2, **7**, 6, 14, 0 |

R1, R4 and R5 do not change.

## Link state routing (LSR)

Every router learns the **complete map** of the network and calculates the paths itself.

1. Each router measures the cost to its neighbours and writes them into a **link state packet (LSP)**.
2. The LSP is **flooded** to all routers.
3. Each router builds a **shortest path tree** with **Dijkstra's algorithm**, with itself as the root.
4. The routing table is read from this tree.

### Worked example

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="130,26 240,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="185.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="130,26 130,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="140.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="240,26 240,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="250.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">5</text>
<polyline points="130,110 240,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="185.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="40,110 130,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="85.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<circle cx="130" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="130" y="30" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="240" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="240" y="30" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
<circle cx="40" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40" y="114" text-anchor="middle" font-size="10.5" fill="#111">R5</text>
<circle cx="130" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="130" y="114" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="240" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
</g>
</svg>

**Step 1: the LSPs**

| Router | Contents of its LSP |
|---|---|
| R1 | R2: 1, R4: 3 |
| R2 | R1: 1, R3: 5 |
| R3 | R2: 5, R4: 2 |
| R4 | R1: 3, R3: 2, R5: 8 |
| R5 | R4: 8 |

**Step 2:** each router sends its LSP on all links, and every router forwards new LSPs on all other links.

**Step 3: Dijkstra at R1.** In each step the nearest router that is not finished becomes final.

| Final | R2 | R3 | R4 | R5 |
|---|:-:|:-:|:-:|:-:|
| R1 | 1 | ∞ | 3 | ∞ |
| R2 | **1** | 6 | 3 | ∞ |
| R4 | | 5 | **3** | 11 |
| R3 | | **5** | | 11 |
| R5 | | | | **11** |

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="130,26 240,26" fill="none" stroke="#c0392b" stroke-width="2.4"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="185.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">1</text>
<polyline points="130,26 130,110" fill="none" stroke="#c0392b" stroke-width="2.4"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="140.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">3</text>
<polyline points="130,110 240,110" fill="none" stroke="#c0392b" stroke-width="2.4"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="185.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">2</text>
<polyline points="40,110 130,110" fill="none" stroke="#c0392b" stroke-width="2.4"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="85.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">8</text>
<circle cx="130" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="130" y="30" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="240" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="240" y="30" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
<circle cx="40" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40" y="114" text-anchor="middle" font-size="10.5" fill="#111">R5</text>
<circle cx="130" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="130" y="114" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="240" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
</g>
</svg>

**Step 4: tables.** R1 reaches R2 directly, and R3, R4 and R5 via R4. The distances of all routers (order R1 to R5):

| Router | Distances |
|---|---|
| R1 | 0, 1, 5, 3, 11 |
| R2 | 1, 0, 5, 4, 12 |
| R3 | 5, 5, 0, 2, 10 |
| R4 | 3, 4, 2, 0, 8 |
| R5 | 11, 12, 10, 8, 0 |

### Problems of link state routing

1. **Heavy traffic** from flooding, and old copies of an LSP. Solution: every LSP has a **sequence number**. A router keeps a record of the numbers it has seen and drops old or repeated LSPs.
2. **Transient problems**, which last only a short time, until all routers have the new map:
   - **Black hole:** a link is down, but a router still sends packets to it. They are lost.
   - **Loops:** two routers have different maps and send a packet back and forth.

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,26 230,26" fill="none" stroke="#c0392b" stroke-width="2.4"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#c0392b">2</text>
<polyline points="110,26 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="110,110 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="230,26 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="240.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="110,26 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="180.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">7</text>
<circle cx="110" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="30" text-anchor="middle" font-size="10.5" fill="#111">D</text>
<circle cx="230" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="30" text-anchor="middle" font-size="10.5" fill="#111">C</text>
<circle cx="110" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="114" text-anchor="middle" font-size="10.5" fill="#111">A</text>
<circle cx="230" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="114" text-anchor="middle" font-size="10.5" fill="#111">B</text>
<text x="166" y="38" text-anchor="middle" font-size="10" font-weight="bold" fill="#c0392b">✕ down</text>
</g>
</svg>

Here D sends packets for C to the broken link D–C. After the update, D uses D → A → B → C with cost $1 + 2 + 3 = 6$.

## Comparison

| | Distance vector | Link state |
|---|---|---|
| Algorithm | Bellman-Ford | Dijkstra |
| A router sends | Its whole vector | Only the state of its own links |
| To whom | Neighbours | All routers (flooding) |
| View | From the neighbours only | Complete topology |
| Best path by | Least distance (RIP: number of hops) | Least cost |
| CPU and memory | Low | High |
| Convergence | Slow | Fast |
| Main problem | Count to infinity | Traffic of flooding, short transient loops |
| Protocol | **RIP** | **OSPF** |

> [!TIP]
> Distance vector: tell your **neighbours** about the **world**.
> Link state: tell the **world** about your **neighbours**.

## Extra (not in PDF)

### Facts about RIP and OSPF

| | RIP | OSPF |
|---|---|---|
| Metric | Hop count, at most 15 | Cost, often from the bandwidth |
| Infinity | **16** | – |
| Carried by | **UDP** (port 520) | **IP directly** (protocol 89) |
| Updates | Every 30 s to neighbours | When a link changes, flooded |
| Structure | Flat | Areas (hierarchical) |

RIP stops counting at 16, which limits the count to infinity problem.

### If the news comes from the next hop, believe it

A router replaces its entry in two cases:

- a neighbour offers a **smaller** distance, or
- the **current next hop** reports a new distance, even a **larger** one.

With the Bellman-Ford equation this happens by itself, because all neighbours are compared again.

### Limits of split horizon

It removes loops between **two** routers. In a loop of three or more routers count to infinity is still possible.

### Number of rounds

After $i$ exchanges a router knows the best paths with at most $i + 1$ links. So the number of exchanges is

$$(\text{links on the longest best path}) - 1$$

One more round is needed to see that nothing changes.

### Cost of flooding one LSP

Let the network have $n$ routers and $e$ links. The source sends the LSP on all its links. Every other router sends its first copy on all links except the one on which it came:

$$2e - (n - 1) \text{ transmissions}$$

## Solved examples

### Example 1 (easy): one update

**Question:** Router X has the neighbours A, B and C with link costs 2, 5 and 1. They report the distances to the network D as 9, 3 and 8. What does X store?

**Solution:** via A $2 + 9 = 11$, via B $5 + 3 = 8$, via C $1 + 8 = 9$.

X stores distance **8** with next hop **B**.

### Example 2 (medium): the news gets worse

**Question:** Router A reaches N through B with cost 7. The link A–B costs 2. A also has the neighbour C, with link cost 4 and reported distance 5. Now B reports the distance 9. What does A store?

**Solution:** via B $2 + 9 = 11$, via C $4 + 5 = 9$. A stores **9** via **C**.

**Common mistake:** keeping 7, because it is smaller. The old route does not exist any more.

### Example 3 (GATE level): counting up to 16

**Question:** In the chain R1–R2–R3 all links cost 1. RIP treats 16 as infinity. The link R1–R2 fails. Starting with R3, the routers R3 and R2 tell each other their distance to R1 in turn, without split horizon. How many messages are needed until both have 16?

**Solution:** R2 = ∞ and R3 = 2 at the start.

Message 1 sets R2 to 3, message 2 sets R3 to 4, message 3 sets R2 to 5. Message $m$ sets a value of $m + 2$.

- 16 is reached at $m = 14$. This message goes from R2 to R3, so R3 = 16 and R2 = 15.
- Message 15 sets R2 to $17$, which is stored as 16.

**15 messages.**

### Example 4 (GATE level): unused links

**Question:** A network has the links A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 2, D–F 6, E–F 3. Which links are never used after convergence?

**Solution:** Compare each link with the best other path.

| Link | Cost | Best other path | Unused? |
|---|:-:|---|:-:|
| A–B | 4 | A–C–B = 3 | Yes |
| C–D | 8 | C–B–D = 6 | Yes |
| C–E | 10 | C–B–D–E = 8 | Yes |
| D–F | 6 | D–E–F = 5 | Yes |

The other five links are cheaper than any other path between their ends. **4 links** are unused.

## Background: outside the 2027 syllabus

The syllabus names distance vector and link state. The PDF also has path vector routing. Read it once.

### Autonomous systems

The Internet is too large for one routing table with all routers. It is divided into **autonomous systems (AS)**. An AS is a group of networks and routers under a **single administration**.

<svg viewBox="0 0 340 146" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="16" width="120" height="50" fill="#e8f1fb" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<rect x="212" y="16" width="120" height="50" fill="#e8f1fb" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<rect x="110" y="90" width="120" height="50" fill="#e8f1fb" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="68" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">AS 1</text>
<text x="272" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">AS 2</text>
<text x="252" y="120" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">AS 3</text>
<polyline points="32,30 104,52" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="234,30 310,30" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="234,30 272,54" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="310,30 272,54" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="134,116 206,116" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="104,52 234,30" fill="none" stroke="#c0392b" stroke-width="2"/>
<polyline points="104,52 134,116" fill="none" stroke="#c0392b" stroke-width="2"/>
<polyline points="272,54 206,116" fill="none" stroke="#c0392b" stroke-width="2"/>
<circle cx="32" cy="30" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="104" cy="52" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="234" cy="30" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="310" cy="30" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="272" cy="54" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="134" cy="116" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<circle cx="206" cy="116" r="9" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="56" y="100" text-anchor="middle" font-size="9.5" fill="#c0392b">red: between ASes</text>
<text x="56" y="114" text-anchor="middle" font-size="9.5" fill="#c0392b">(BGP)</text>
</g>
</svg>

| | Intradomain | Interdomain |
|---|---|---|
| Where | Inside one AS | Between ASes |
| Method | Distance vector, link state | **Path vector** |
| Protocol | RIP, OSPF | **BGP** |

### Path vector routing and BGP

It is similar to distance vector, but only one **speaker node** of each AS talks to the speakers of other ASes. The speaker acts for all routers of its AS. It announces the **path** (the list of ASes) and not only a distance, so an AS that sees itself in the path knows that there is a loop.

- **Exterior BGP:** between two speakers of different ASes.
- **Interior BGP:** between routers inside one AS, so that the speaker can collect and spread information.

## Questions from the PDF, with solutions

The PDF has no PYQs on this topic. It has these questions in the text.

**Question 1** · PDF p. 133–139

Four routers are connected by the links R1–R2 (3), R1–R4 (2), R2–R3 (4), R2–R4 (8) and R3–R4 (12). Find the routing tables of all routers with distance vector routing.

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,26 230,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">12</text>
<polyline points="110,26 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="110,110 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="230,26 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="240.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">4</text>
<polyline points="110,26 230,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="180.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<circle cx="110" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="30" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="230" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="30" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
<circle cx="110" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="114" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="230" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="230" y="114" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
</g>
</svg>

<details>
<summary><b>Show solution</b></summary>

All steps are in the worked example above. The result after two exchanges:

| To | R1 | R2 | R3 | R4 |
|---|:-:|:-:|:-:|:-:|
| R1 | 0 | 3 (R1) | 7 (R2) | 2 (R1) |
| R2 | 3 (R2) | 0 | 4 (R2) | 5 (R1) |
| R3 | 7 (R2) | 4 (R3) | 0 | 9 (R1) |
| R4 | 2 (R4) | 5 (R1) | 9 (R2) | 0 |

</details>

---

**Question 2** · PDF p. 142

In the chain R1–R2–R3 all links cost 1, and the link R1–R2 fails. (a) Why does R2 update its distance to R1 to 3? (b) Why does R3 then update to 4?

<details>
<summary><b>Show solution</b></summary>

(a) R3 still announces the distance 2 to R1, and the link R2–R3 costs 1. So R2 stores $2 + 1 = 3$.

(b) R2 now announces 3, so R3 stores $3 + 1 = 4$. Neither of them knows that the route goes through the other one.

</details>

---

**Question 3** · PDF p. 143

<svg viewBox="0 0 340 134" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="110,26 200,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="155.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="200,26 300,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="250.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="110,26 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="200,26 200,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="210.0" y="72.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">7</text>
<polyline points="110,110 200,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="155.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="30,110 110,110" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="70.0" y="104.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<circle cx="110" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="30" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="200" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="30" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
<circle cx="300" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="300" y="30" text-anchor="middle" font-size="10.5" fill="#111">R6</text>
<circle cx="30" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="30" y="114" text-anchor="middle" font-size="10.5" fill="#111">R5</text>
<circle cx="110" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="114" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="200" cy="110" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="114" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
</g>
</svg>

(a) Which link is unused? (b) If the cost of the link R2–R3 changes to 5, what is the distance vector of R3?

<details>
<summary><b>Show solution</b></summary>

(a) **R2–R3**: it costs 7, but R2 → R1 → R4 → R3 costs 6.

(b) Order R1 to R6: **(5, 5, 0, 2, 10, 7)**. To R2 the direct link costs 5, and to R6 the path R3 → R2 → R6 costs $5 + 2 = 7$.

</details>

---

**Question 4** · PDF p. 144 · Rack Your Brain

In the same network, what is the distance vector of R4 before and after the link change?

<details>
<summary><b>Show solution</b></summary>

Before: **(3, 4, 2, 0, 8, 6)**.

After the change, the path from R4 to R2 through R3 costs $2 + 5 = 7$. That is more than $3 + 1 = 4$ through R1. So the vector stays **(3, 4, 2, 0, 8, 6)**.

</details>

---

**Question 5** · PDF p. 146

In link state routing, how does a router know which packet is the latest one?

<details>
<summary><b>Show solution</b></summary>

Every LSP carries a **sequence number**. A router records the highest number from each source. It accepts only an LSP with a higher number and drops the others.

</details>

## PYQs on this topic

These are not in the PDF.

**GATE CSE 2010** · 2 marks (first of two linked questions)

Consider a network with 6 routers R1 to R6 connected with links having weights as shown in the following diagram.

<svg viewBox="0 0 340 132" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="36,66 110,24" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="83.0" y="49.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">6</text>
<polyline points="36,66 110,108" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="83.0" y="91.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<polyline points="110,24 110,108" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="120.0" y="70.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="110,24 220,24" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="165.0" y="18.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">7</text>
<polyline points="110,108 220,108" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="165.0" y="102.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">9</text>
<polyline points="220,24 220,108" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="230.0" y="70.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="220,24 304,66" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="272.0" y="49.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">8</text>
<polyline points="220,108 304,66" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="272.0" y="91.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">4</text>
<circle cx="36" cy="66" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="36" y="70" text-anchor="middle" font-size="10.5" fill="#111">R1</text>
<circle cx="110" cy="24" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="28" text-anchor="middle" font-size="10.5" fill="#111">R2</text>
<circle cx="110" cy="108" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="110" y="112" text-anchor="middle" font-size="10.5" fill="#111">R3</text>
<circle cx="220" cy="24" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="220" y="28" text-anchor="middle" font-size="10.5" fill="#111">R4</text>
<circle cx="220" cy="108" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="220" y="112" text-anchor="middle" font-size="10.5" fill="#111">R5</text>
<circle cx="304" cy="66" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="304" y="70" text-anchor="middle" font-size="10.5" fill="#111">R6</text>
</g>
</svg>

All the routers use the distance vector based routing algorithm to update their routing tables. Each router starts with its routing table initialized to contain an entry for each neighbour with the weight of the respective connecting link. After all the routing tables stabilize, how many links in the network will never be used for carrying any data?

- (a) 4
- (b) 3
- (c) 2
- (d) 1

<details>
<summary><b>Show solution</b></summary>

- R1–R2 (6): R1–R3–R2 costs 5, so it is unused.
- R4–R6 (8): R4–R5–R6 costs 5, so it is unused.
- All other links are the best path between their ends, for example R3–R5 (9) against R3–R2–R4–R5 (10).

**Answer: (c)**

</details>

---

**GATE CSE 2010** · 2 marks (second question)

Suppose the weights of all unused links in the previous question are changed to 2 and the distance vector algorithm is used again until all routing tables stabilize. How many links will now remain unused?

- (a) 0
- (b) 1
- (c) 2
- (d) 3

<details>
<summary><b>Show solution</b></summary>

Now R1–R2 = 2 and R4–R6 = 2.

- R5–R6 (4): R5–R4–R6 costs $1 + 2 = 3$, so it is unused.
- R1–R3 (3): the other path costs $2 + 2 = 4$, so it is used.
- R3–R5 (9): R3–R2–R4–R5 costs 10, so it is used.

**Answer: (b)**

</details>

---

**GATE CSE 2011** · 2 marks (first of two linked questions)

Consider a network with five nodes, N1 to N5, as shown below.

<svg viewBox="0 0 340 124" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="40,60 120,60" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="80.0" y="54.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="120,60 200,24" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="46.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">6</text>
<polyline points="200,24 300,60" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="260.0" y="46.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<polyline points="200,100 300,60" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="260.0" y="84.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">4</text>
<polyline points="120,60 200,100" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="170.0" y="84.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<circle cx="40" cy="60" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="40" y="64" text-anchor="middle" font-size="10.5" fill="#111">N1</text>
<circle cx="120" cy="60" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="120" y="64" text-anchor="middle" font-size="10.5" fill="#111">N2</text>
<circle cx="200" cy="24" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="28" text-anchor="middle" font-size="10.5" fill="#111">N3</text>
<circle cx="300" cy="60" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="300" y="64" text-anchor="middle" font-size="10.5" fill="#111">N4</text>
<circle cx="200" cy="100" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="200" y="104" text-anchor="middle" font-size="10.5" fill="#111">N5</text>
</g>
</svg>

The network uses a Distance Vector Routing protocol. Once the routes have stabilized, the distance vectors at different nodes are as following:

- N1: (0, 1, 7, 8, 4)
- N2: (1, 0, 6, 7, 3)
- N3: (7, 6, 0, 2, 6)
- N4: (8, 7, 2, 0, 4)
- N5: (4, 3, 6, 4, 0)

Each distance vector is the distance of the best known path at that instance to nodes, N1 to N5, where the distance to itself is 0. Also, all links are symmetric and the cost is identical in both directions. In each round, all nodes exchange their distance vectors with their respective neighbours. Then all nodes update their distance vectors. In between two rounds, any change in cost of a link will cause the two incident nodes to change only that entry in their distance vectors.

The cost of link N2–N3 reduces to 2 (in both directions). After the next round of updates, what will be the new distance vector at node N3?

- (a) (3, 2, 0, 2, 5)
- (b) (3, 2, 0, 2, 6)
- (c) (7, 2, 0, 2, 5)
- (d) (7, 2, 0, 2, 6)

<details>
<summary><b>Show solution</b></summary>

N3 has the neighbours N2 (cost 2) and N4 (cost 2).

| To | Via N2 | Via N4 | New |
|---|---|---|---|
| N1 | 2 + 1 | 2 + 8 | 3 |
| N2 | 2 + 0 | 2 + 7 | 2 |
| N4 | 2 + 7 | 2 + 0 | 2 |
| N5 | 2 + 3 | 2 + 4 | 5 |

**Answer: (a)**

</details>

---

**GATE CSE 2011** · 2 marks (second question)

After the update in the previous question, the link N1–N2 goes down. N2 will reflect this change immediately in its distance vector as cost, $\infty$. After the NEXT ROUND of update, what will be the cost to N1 in the distance vector of N3?

- (a) 3
- (b) 9
- (c) 10
- (d) $\infty$

<details>
<summary><b>Show solution</b></summary>

N3 hears $\infty$ from N2.

N4 updated in the previous round with the **old** vectors of N3 (7) and N5 (4): $\min(2 + 7,\ 4 + 4) = 8$. So N4 reports 8.

N3 stores $\min(2 + \infty,\ 2 + 8) = 10$.

**Answer: (c)**

</details>

---

**GATE CSE 2014 Set 1** · 1 mark

Consider the following three statements about link state and distance vector routing protocols, for a large network with 500 network nodes and 4000 links.

- [S1] The computational overhead in link state protocols is higher than in distance vector protocols.
- [S2] A distance vector protocol (with split horizon) avoids persistent routing loops, but not a link state protocol.
- [S3] After a topology change, a link state protocol will converge faster than a distance vector protocol.

Which one of the following is correct about S1, S2, and S3?

- (a) S1, S2, and S3 are all true.
- (b) S1, S2, and S3 are all false.
- (c) S1 and S2 are true, but S3 is false.
- (d) S1 and S3 are true, but S2 is false.

<details>
<summary><b>Show solution</b></summary>

- S1 true: each router runs Dijkstra on the complete graph.
- S2 false: split horizon does not avoid loops of three or more routers. The loops of link state are only transient.
- S3 true: LSPs are flooded at once.

**Answer: (d)**

</details>

---

**GATE CSE 2014 Set 2** · 1 mark

Which one of the following is TRUE about the interior gateway routing protocols – Routing Information Protocol (RIP) and Open Shortest Path First (OSPF)?

- (a) RIP uses distance vector routing and OSPF uses link state routing
- (b) OSPF uses distance vector routing and RIP uses link state routing
- (c) Both RIP and OSPF use link state routing
- (d) Both RIP and OSPF use distance vector routing

<details>
<summary><b>Show solution</b></summary>

**Answer: (a)**

</details>

---

**GATE CSE 2017 Set 2** · 1 mark

Consider the following statements about the routing protocols, Routing Information Protocol (RIP) and Open Shortest Path First (OSPF) in an IPv4 network.

- I: RIP uses distance vector routing
- II: RIP packets are sent using UDP
- III: OSPF packets are sent using TCP
- IV: OSPF operation is based on link-state routing

Which of the statements above are CORRECT?

- (a) I and IV only
- (b) I, II and III only
- (c) I, II and IV only
- (d) II, III and IV only

<details>
<summary><b>Show solution</b></summary>

III is false: OSPF is carried directly by IP (protocol number 89).

**Answer: (c)**

</details>

---

**GATE CSE 2022** · 2 marks · NAT

Consider a network with three routers P, Q, R shown in the figure below. All the links have cost of unity.

<svg viewBox="0 0 340 48" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="60,26 170,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="115.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<polyline points="170,26 280,26" fill="none" stroke="#555" stroke-width="1.5"/>

<text stroke="#fff" stroke-width="4" paint-order="stroke" x="225.0" y="20.0" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<circle cx="60" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="60" y="30" text-anchor="middle" font-size="10.5" fill="#111">P</text>
<circle cx="170" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170" y="30" text-anchor="middle" font-size="10.5" fill="#111">Q</text>
<circle cx="280" cy="26" r="15" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="280" y="30" text-anchor="middle" font-size="10.5" fill="#111">R</text>
</g>
</svg>

The routers exchange distance vector routing information and have converged on the routing tables, after which the link Q–R fails. Assume that P and Q send out routing updates at random times, each at the same average rate. The probability of a routing loop formation (rounded off to one decimal place) between P and Q, leading to count-to-infinity problem, is ______.

<details>
<summary><b>Show solution</b></summary>

After the failure Q knows that R is unreachable, but P still has the distance 2 (through Q).

- If **Q** sends first, P learns that R is unreachable. No loop.
- If **P** sends first, Q believes that P can reach R. The loop starts.

Both have the same rate, so each one is first with probability 1/2.

**Answer: 0.5**

</details>

## Common traps

- Add the **link** cost to the neighbour, not the distance in your table.
- All routers update from the **old** vectors of the previous round.
- A vector contains distances only. The next hop is not sent.
- Distance vector talks to **neighbours**, link state to **all** routers.
- An LSP contains only the neighbours of its sender, not its routing table.
- An equal cost path does not make a link "unused" in every question. Read the tie rule.
- Split horizon says nothing, poison reverse says $\infty$.
- RIP uses UDP, OSPF uses IP directly, BGP uses TCP.

## How GATE asks it

| Year | Asked |
|---|---|
| 2010 | Unused links, before and after a change |
| 2011 | Vector after one round, link failure |
| 2014 Set 1 | Comparison statements |
| 2014 Set 2, 2017 Set 2 | RIP and OSPF |
| 2022 | Count to infinity with probability |

## Summary

- $d_x(y) = \min_a \{c(x,a) + d_a(y)\}$, repeated at most $n-1$ times.
- Good news is fast, bad news is slow (count to infinity). Split horizon helps for two routers.
- Link state: LSP, flooding, Dijkstra, table.
- A link is unused if another path between its ends is cheaper.
- RIP: distance vector, hops, 16 = infinity, UDP. OSPF: link state, cost, directly over IP.
