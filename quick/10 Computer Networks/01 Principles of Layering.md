---
title: Principles of Layering
---

## Core idea

- Each layer has one job, uses the layer below, serves the layer above.
- **Service** = what, vertical, same machine. **Protocol** = how, horizontal, between peers.
- Protocol of layer $k$ changes: no other layer is affected. Service of layer $k$ changes: layer $k+1$ may be affected, layer $k-1$ is not.
- Good: easy to manage and change. Bad: extra delay and header overhead.
- Boundaries are placed where the least information crosses.

## OSI layers

| # | Layer | Jobs | Unit |
|:-:|---|---|---|
| 7 | Application | HTTP, FTP, DNS, SMTP | Message |
| 6 | Presentation | Translation, encryption, compression | PPDU |
| 5 | Session | Dialog control, checkpoints | SPDU |
| 4 | Transport | Process to process, ports, segmentation, end-to-end flow and error control | Segment |
| 3 | Network | Host to host, IP address, routing | Datagram |
| 2 | Data link | Node to node, framing, MAC address, error, flow and access control | Frame |
| 1 | Physical | Bits, signals, **bit synchronisation**, topology, mode | Bit |

- Layers 1–3: network support, hop by hop, also in routers. Layers 5–7: user support. Layer 4 joins them.
- Layers 4–7 are only in the hosts (end to end).

## TCP/IP

- 4 layers: application, transport, internet, link. No presentation or session layer; physical is not separate.
- Application: HTTP, SMTP, FTP, DNS · Transport: TCP, UDP · Internet: IP, ICMP · Link: Ethernet, 802.11, DSL, SONET
- OSI: model used, protocols obsolete. TCP/IP: protocols used.
- OSI transport is connection-oriented. TCP/IP transport is either.

## Encapsulation

$H_l\,H_n\,H_t\,M$ — the outermost header is the data link header. Payload = whole unit from the layer **above**. The data link layer also adds a trailer.

| Device | Reads up to |
|---|---|
| Hub, repeater | Physical |
| Switch, bridge | MAC address |
| Router | IP address |

## Formulas

With $r$ routers on the path:

- Network layer visits $= r+2$
- Data link layer visits $= 2(r+1)$
- Physical layer visits $= 2 \times$ links
- New frames made $= r+1$

Efficiency $= \dfrac{M}{M+\sum h}$

Split message: bytes sent $= M + \lceil M/\text{max data} \rceil \times \sum h$

## Don't confuse

- **Bit** synchronisation: physical. **Frame** synchronisation: data link. **Checkpoints**: session.
- MAC addresses change at every router. IP addresses and ports do not (without NAT).
- Flow control: data link = node to node, transport = end to end.
- Message stream keeps boundaries (UDP). Byte stream does not (TCP).
- Connection-oriented does not always mean reliable.
- PDU = header + SDU.
- BGP is matched with the **network** layer, although it runs over TCP.
