---
title: Routing
---

## Distance vector (RIP)

$$d_x(y) = \min_a \{c(x,a) + d_a(y)\}$$

- $c(x,a)$ is the **direct link** cost. $a$ runs over the neighbours. The best $a$ is the next hop.
- Send the **whole vector** to the **neighbours** only. At most $n-1$ rounds.
- All routers use the vectors of the **previous** round.
- After $i$ exchanges: best paths with at most $i+1$ links.
- If the current next hop reports a larger distance, accept it and compare all neighbours again.

## Count to infinity

- Good news travels fast, bad news slowly.
- Split horizon: do not advertise a route back to where it came from.
- Poison reverse: advertise it back with $\infty$.
- Both stop loops of two routers, not always of three or more.
- RIP: 16 means infinity.

## Link state (OSPF)

1. LSP with the costs to the own neighbours
2. Flood it to **all** routers
3. Dijkstra, with yourself as the root
4. Read the table from the tree

- Sequence numbers remove old LSPs.
- Transient problems: black hole, short loops.
- Flooding one LSP: $2e - (n-1)$ transmissions.

## Compare

| | Distance vector | Link state |
|---|---|---|
| Algorithm | Bellman-Ford | Dijkstra |
| Knows | What the neighbours say | Complete map |
| CPU, memory | Low | High |
| Convergence | Slow | Fast |
| Protocol | RIP, over UDP, hops ≤ 15 | OSPF, directly over IP, cost |

## Shortcuts

- **Unused link:** another path between its two ends is cheaper than the link.
- **One link changes:** check only the entries whose path uses it, or now could use it.
- Flooding: reliable, shortest path always found, but duplicates and traffic.
- Static: by hand, small networks. Dynamic: by protocol, adapts.

## Don't confuse

- LSP = own links. Distance vector = distances to everyone.
- Neighbours hear about the world (DV). The world hears about neighbours (LS).

## Background (outside the 2027 syllabus)

- Inside an AS: RIP, OSPF. Between ASes: BGP, path vector, over TCP.
