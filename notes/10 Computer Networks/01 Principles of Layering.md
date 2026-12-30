---
title: Principles of Layering
---

This topic explains why a network is built in layers, what each OSI and TCP/IP layer does, and how a message is wrapped in headers on its way. **Layer functions, PDU names and counting layer visits are the exam part.** Signals, cables, topologies and network types are outside the 2027 syllabus, so they are in the Background section near the end.

## Why layers?

Sending "Hello World" from one computer to another needs many jobs: naming, splitting, addressing, finding a path, detecting errors, making signals. Layering divides this work into small parts.

- Each layer does **one well-defined job**.
- Each layer uses the service of the layer **below** it and gives a service to the layer **above** it.
- A layer hides **how** it does its job.

A programmer already knows this idea. A C++ class has a public interface and a private implementation. You can rewrite the private part, and the callers do not change.

| Advantages | Disadvantages |
|---|---|
| Easy to manage, design and test | More delay than a single-layer design, because every layer processes the data |
| One layer can be changed without touching the others | Every layer adds a header, so there is overhead |
| Systems from different makers can work together | The same job (such as error control) may be repeated in several layers |

**Where to cut the layers:** boundaries are chosen so that the **information flowing across them is as small as possible**.

A **protocol** is a set of rules that governs the transmission of data. A **protocol stack** is the list of protocols used by a system, with one protocol for each layer.

## Service, interface and protocol

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="70" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Host A</text>
<text x="270" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Host B</text>
<rect x="25" y="24" width="90" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="41.85" text-anchor="middle" font-size="11" fill="#111">Layer k + 1</text>
<rect x="25" y="76" width="90" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="70.0" y="93.85" text-anchor="middle" font-size="11" fill="#111">Layer k</text>
<rect x="25" y="128" width="90" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="145.85" text-anchor="middle" font-size="11" fill="#111">Layer k − 1</text>
<polyline points="70,53 70,75" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="70,75 66,68 74,68" fill="#1a5fb4"/><polygon points="70,53 66,60 74,60" fill="#1a5fb4"/>
<polyline points="70,105 70,127" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="70,127 66,120 74,120" fill="#1a5fb4"/><polygon points="70,105 66,112 74,112" fill="#1a5fb4"/>
<rect x="225" y="24" width="90" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="270.0" y="41.85" text-anchor="middle" font-size="11" fill="#111">Layer k + 1</text>
<rect x="225" y="76" width="90" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="270.0" y="93.85" text-anchor="middle" font-size="11" fill="#111">Layer k</text>
<rect x="225" y="128" width="90" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="270.0" y="145.85" text-anchor="middle" font-size="11" fill="#111">Layer k − 1</text>
<polyline points="270,53 270,75" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="270,75 266,68 274,68" fill="#1a5fb4"/><polygon points="270,53 266,60 274,60" fill="#1a5fb4"/>
<polyline points="270,105 270,127" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="270,127 266,120 274,120" fill="#1a5fb4"/><polygon points="270,105 266,112 274,112" fill="#1a5fb4"/>
<polyline points="116,90 224,90" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="224,90 217,86 217,94" fill="#1a5fb4"/><polygon points="116,90 123,86 123,94" fill="#1a5fb4"/>
<text x="170" y="84" text-anchor="middle" font-size="10" fill="#111">layer k protocol</text>
<text x="170" y="60" text-anchor="middle" font-size="10" fill="#111">service of layer k</text>
<text x="170" y="72" text-anchor="middle" font-size="10" fill="#111">goes up</text>
<polyline points="120,62 78,64" fill="none" stroke="#888" stroke-width="1"/>
<text x="170" y="120" text-anchor="middle" font-size="10" fill="#111">service of k − 1</text>
<text x="170" y="152" text-anchor="middle" font-size="10" fill="#111">peers talk by protocol</text>
</g>
</svg>

| | Service | Protocol |
|---|---|---|
| Between | Layer $k$ and layer $k+1$ of the **same** machine | Layer $k$ and layer $k$ of **two** machines (peers) |
| Direction | Vertical | Horizontal |
| Tells | **What** the layer does (high-level function) | **How** it is done (format, meaning and order of messages) |
| C++ analogy | Public functions of a class | Private implementation |

The **interface** lies between two neighbouring layers. It tells the upper layer how to use the service.

**What happens when layer $k$ changes?**

| Change at layer $k$ | Layer $k+1$ | Layer $k-1$ |
|---|---|---|
| Protocol or algorithm only | No effect | No effect |
| Service | May need a change, since it uses that service | No effect |

> [!IMPORTANT]
> A protocol change must still be made in layer $k$ of **both** machines, because peers must follow the same rules.

## The OSI model

ISO (International Organization for Standardization) proposed the **Open Systems Interconnection (OSI)** model.

- It lets two systems communicate whatever their architecture is.
- Its aim is communication between **dissimilar systems** without changing the logic of their hardware and software.
- It has **7 layers**.
- The model is still used as a general framework. The protocols that were made for it have been forgotten.

<svg viewBox="0 0 340 302" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="48" y="14" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Host A</text>
<text x="258" y="14" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Host B</text>
<text x="318" y="14" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Unit</text>
<text x="5" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">7</text>
<rect x="14" y="22" width="70" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="49.0" y="37.5" text-anchor="middle" font-size="10" fill="#111">Application</text>
<rect x="222" y="22" width="70" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="257.0" y="37.5" text-anchor="middle" font-size="10" fill="#111">Application</text>
<text x="318" y="38" text-anchor="middle" font-size="10" fill="#111">APDU</text>
<polyline points="49,47 49,57" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="49,57 45,50 53,50" fill="#1a5fb4"/>
<polyline points="257,57 257,47" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257,47 253,54 261,54" fill="#1a5fb4"/>
<polyline points="85,34 221,34" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="221,34 214,30 214,38" fill="#1a5fb4"/><polygon points="85,34 92,30 92,38" fill="#1a5fb4"/>
<text x="153" y="30" text-anchor="middle" font-size="9" fill="#111">Application protocol</text>
<text x="5" y="74" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">6</text>
<rect x="14" y="58" width="70" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="49.0" y="73.5" text-anchor="middle" font-size="10" fill="#111">Presentation</text>
<rect x="222" y="58" width="70" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="257.0" y="73.5" text-anchor="middle" font-size="10" fill="#111">Presentation</text>
<text x="318" y="74" text-anchor="middle" font-size="10" fill="#111">PPDU</text>
<polyline points="49,83 49,93" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="49,93 45,86 53,86" fill="#1a5fb4"/>
<polyline points="257,93 257,83" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257,83 253,90 261,90" fill="#1a5fb4"/>
<polyline points="85,70 221,70" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="221,70 214,66 214,74" fill="#1a5fb4"/><polygon points="85,70 92,66 92,74" fill="#1a5fb4"/>
<text x="153" y="66" text-anchor="middle" font-size="9" fill="#111">Presentation protocol</text>
<text x="5" y="110" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">5</text>
<rect x="14" y="94" width="70" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="49.0" y="109.5" text-anchor="middle" font-size="10" fill="#111">Session</text>
<rect x="222" y="94" width="70" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="257.0" y="109.5" text-anchor="middle" font-size="10" fill="#111">Session</text>
<text x="318" y="110" text-anchor="middle" font-size="10" fill="#111">SPDU</text>
<polyline points="49,119 49,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="49,129 45,122 53,122" fill="#1a5fb4"/>
<polyline points="257,129 257,119" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257,119 253,126 261,126" fill="#1a5fb4"/>
<polyline points="85,106 221,106" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="221,106 214,102 214,110" fill="#1a5fb4"/><polygon points="85,106 92,102 92,110" fill="#1a5fb4"/>
<text x="153" y="102" text-anchor="middle" font-size="9" fill="#111">Session protocol</text>
<text x="5" y="146" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">4</text>
<rect x="14" y="130" width="70" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="49.0" y="145.5" text-anchor="middle" font-size="10" fill="#111">Transport</text>
<rect x="222" y="130" width="70" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="257.0" y="145.5" text-anchor="middle" font-size="10" fill="#111">Transport</text>
<text x="318" y="146" text-anchor="middle" font-size="10" fill="#111">TPDU</text>
<polyline points="49,155 49,165" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="49,165 45,158 53,158" fill="#1a5fb4"/>
<polyline points="257,165 257,155" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257,155 253,162 261,162" fill="#1a5fb4"/>
<polyline points="85,142 221,142" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="221,142 214,138 214,146" fill="#1a5fb4"/><polygon points="85,142 92,138 92,146" fill="#1a5fb4"/>
<text x="153" y="138" text-anchor="middle" font-size="9" fill="#111">Transport protocol</text>
<text x="5" y="182" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">3</text>
<rect x="14" y="166" width="70" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="49.0" y="181.5" text-anchor="middle" font-size="10" fill="#111">Network</text>
<rect x="222" y="166" width="70" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="257.0" y="181.5" text-anchor="middle" font-size="10" fill="#111">Network</text>
<text x="318" y="182" text-anchor="middle" font-size="10" fill="#111">Packet</text>
<polyline points="49,191 49,201" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="49,201 45,194 53,194" fill="#1a5fb4"/>
<polyline points="257,201 257,191" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257,191 253,198 261,198" fill="#1a5fb4"/>
<rect x="100" y="166" width="48" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="124.0" y="181.15" text-anchor="middle" font-size="9" fill="#111">Network</text>
<rect x="158" y="166" width="48" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="182.0" y="181.15" text-anchor="middle" font-size="9" fill="#111">Network</text>
<polyline points="84,178 100,178" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="148,178 158,178" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="206,178 222,178" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<text x="5" y="218" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">2</text>
<rect x="14" y="202" width="70" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="49.0" y="217.5" text-anchor="middle" font-size="10" fill="#111">Data link</text>
<rect x="222" y="202" width="70" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="257.0" y="217.5" text-anchor="middle" font-size="10" fill="#111">Data link</text>
<text x="318" y="218" text-anchor="middle" font-size="10" fill="#111">Frame</text>
<polyline points="49,227 49,237" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="49,237 45,230 53,230" fill="#1a5fb4"/>
<polyline points="257,237 257,227" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257,227 253,234 261,234" fill="#1a5fb4"/>
<rect x="100" y="202" width="48" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="124.0" y="217.15" text-anchor="middle" font-size="9" fill="#111">Data link</text>
<rect x="158" y="202" width="48" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="182.0" y="217.15" text-anchor="middle" font-size="9" fill="#111">Data link</text>
<polyline points="84,214 100,214" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="148,214 158,214" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="206,214 222,214" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<text x="5" y="254" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">1</text>
<rect x="14" y="238" width="70" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="49.0" y="253.5" text-anchor="middle" font-size="10" fill="#111">Physical</text>
<rect x="222" y="238" width="70" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="257.0" y="253.5" text-anchor="middle" font-size="10" fill="#111">Physical</text>
<text x="318" y="254" text-anchor="middle" font-size="10" fill="#111">Bit</text>
<rect x="100" y="238" width="48" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="124.0" y="253.15" text-anchor="middle" font-size="9" fill="#111">Physical</text>
<rect x="158" y="238" width="48" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="182.0" y="253.15" text-anchor="middle" font-size="9" fill="#111">Physical</text>
<polyline points="84,250 100,250" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="148,250 158,250" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="206,250 222,250" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<rect x="94" y="158" width="118" height="108" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="124" y="280" text-anchor="middle" font-size="10" fill="#111">Router</text>
<text x="182" y="280" text-anchor="middle" font-size="10" fill="#111">Router</text>
<text x="153" y="296" text-anchor="middle" font-size="9" fill="#111">dashed box = communication subnet</text>
</g>
</svg>

**How to read the figure**

- Dashed arrows are peer protocols. Only the physical layer sends anything directly. All other layers pass the data down.
- Layers 4 to 7 are only in the two hosts. They are **end to end**.
- Layers 1 to 3 are also in every router. They work **hop by hop**: host to router, router to router, router to host. The routers form the **communication subnet**, and the protocols between them are the internal subnet protocols.

| Group | Layers |
|---|---|
| Network support layers | Physical, data link, network |
| Link between the groups | Transport |
| User support layers | Session, presentation, application |

> [!TIP]
> From layer 1 to 7: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way.

### 1. Physical layer: moves bits

<svg viewBox="0 0 340 116" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="60" y="12" text-anchor="middle" font-size="9.5" fill="#111">from data link layer</text>
<text x="280" y="12" text-anchor="middle" font-size="9.5" fill="#111">to data link layer</text>
<polyline points="60,16 60,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="60,29 56,22 64,22" fill="#1a5fb4"/>
<rect x="10" y="30" width="100" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="60.0" y="46.5" text-anchor="middle" font-size="10" fill="#111">10101…111 110</text>
<text x="60" y="70" text-anchor="middle" font-size="10" fill="#111">Physical layer</text>
<polyline points="280,29 280,16" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="280,16 276,23 284,23" fill="#1a5fb4"/>
<rect x="230" y="30" width="100" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="280.0" y="46.5" text-anchor="middle" font-size="10" fill="#111">10101…111 110</text>
<text x="280" y="70" text-anchor="middle" font-size="10" fill="#111">Physical layer</text>
<polyline points="20,56 20,92 69,92" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="69,92 62,88 62,96" fill="#1a5fb4"/>
<rect x="70" y="80" width="200" height="24" fill="#eee" stroke="#111" stroke-width="1.5"/>
<path d="M90 96 V86 H105 V96 H120 V86 H135 V96 H165 V86 H180 V96 H195 V86 H225 V96 H250" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<polyline points="270,92 320,92 320,57" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="320,57 316,64 324,64" fill="#1a5fb4"/>
<text x="170" y="114" text-anchor="middle" font-size="9.5" fill="#111">transmission medium carries signals</text>
</g>
</svg>

- Defines the interface between the device and the transmission medium.
- Sends **raw bits** as signals.
- Sender and receiver must use the **same bit rate** and be synchronised. This is **bit synchronisation**.
- Also covers physical topology and transmission mode (simplex, half duplex, full duplex).

### 2. Data link layer: moves frames from node to next node

<svg viewBox="0 0 340 116" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="4" width="120" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">Network layer</text>
<polyline points="170,28 170,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170,45 166,38 174,38" fill="#1a5fb4"/>
<rect x="60" y="46" width="50" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="85.0" y="62.85" text-anchor="middle" font-size="11" fill="#111">DH</text>
<rect x="110" y="46" width="120" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="62.85" text-anchor="middle" font-size="11" fill="#111">Packet (data)</text>
<rect x="230" y="46" width="50" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="255.0" y="62.85" text-anchor="middle" font-size="11" fill="#111">DT</text>
<polyline points="170,72 170,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170,87 166,80 174,80" fill="#1a5fb4"/>
<rect x="110" y="88" width="120" height="24" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="103.85" text-anchor="middle" font-size="11" fill="#111">Physical layer</text>
<text x="30" y="63" text-anchor="middle" font-size="10" fill="#111">header</text>
<text x="310" y="63" text-anchor="middle" font-size="10" fill="#111">trailer</text>
</g>
</svg>

| Job | Meaning |
|---|---|
| Error control | Makes the raw physical link look error-free to the network layer |
| Framing | Divides the bits from the network layer into manageable units called **frames** |
| Physical addressing | Adds the **MAC address**, so the frame reaches the right node on this link |
| Flow control | Stops a fast sender from flooding a slow receiver |
| Access control | Decides who may use a shared link at a given time (MAC sublayer) |

It adds a header (DH) and also a **trailer** (DT). The trailer normally holds the error-detecting code.

### 3. Network layer: moves packets from source host to destination host

- **Logical addressing.** MAC addresses solve addressing only inside one network. The **IP address** identifies the source and destination across networks.
- **Routing.** Many networks are joined by routers. The network layer finds the path.

### 4. Transport layer: moves a message from process to process

- **Segmentation and reassembly.** The message is split into segments. The receiver joins them in the correct order.
- **Port addressing.** The port number identifies the process.
- **Connection control.** The service may be connection-oriented or connectionless.
- **Flow control**, end to end.
- **Error control**, end to end, usually by **retransmission**.

### 5. Session layer: manages the dialog

It establishes, maintains and ends a session.

- **Dialog control:** keeps track of whose turn it is to send.
- **Synchronisation:** adds **checkpoints** to a long transfer. With a checkpoint after every 100 KB of a 1 GB file, a failure costs only the part after the last checkpoint.

### 6. Presentation layer: meaning and format of the data

- **Translation:** converts between the data formats of the two machines.
- **Encryption:** encodes the message for security.
- **Compression:** reduces the size, for example of a multimedia file.

### 7. Application layer: gives the user access to the network

It has the protocols that users need: HTTP, FTP, DNS, SMTP.

### All layers in one table

| Layer | Delivery | Unit (PDU) | Address | Device |
|---|---|---|---|---|
| Application | User access | Message (APDU) | Name, URL | Gateway |
| Presentation | – | PPDU | – | – |
| Session | – | SPDU | – | – |
| Transport | Process to process | Segment (TPDU) | Port, 16 bits | – |
| Network | Host to host | Packet, datagram | IP, 32 bits (IPv4) | Router |
| Data link | Node to node | Frame | MAC, 48 bits | Switch, bridge |
| Physical | Bit by bit | Bit | – | Hub, repeater |

> [!WARNING]
> **Bit** synchronisation is a physical layer job. **Frame** synchronisation (finding the start and end of a frame) is a data link job. **Synchronisation points** (checkpoints) belong to the session layer.

## The TCP/IP model

The OSI protocols are not used today. The protocols in use are those of TCP/IP, a hierarchical suite with **four layers**.

<svg viewBox="0 0 340 208" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="85" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">OSI</text>
<text x="235" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">TCP/IP</text>
<text x="22" y="37" text-anchor="middle" font-size="11" fill="#111">7</text>
<rect x="35" y="20" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">Application</text>
<text x="22" y="63" text-anchor="middle" font-size="11" fill="#111">6</text>
<rect x="35" y="46" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="62.85" text-anchor="middle" font-size="11" fill="#111">Presentation</text>
<text x="22" y="89" text-anchor="middle" font-size="11" fill="#111">5</text>
<rect x="35" y="72" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="88.85" text-anchor="middle" font-size="11" fill="#111">Session</text>
<text x="22" y="115" text-anchor="middle" font-size="11" fill="#111">4</text>
<rect x="35" y="98" width="100" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="85.0" y="114.85" text-anchor="middle" font-size="11" fill="#111">Transport</text>
<text x="22" y="141" text-anchor="middle" font-size="11" fill="#111">3</text>
<rect x="35" y="124" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="85.0" y="140.85" text-anchor="middle" font-size="11" fill="#111">Network</text>
<text x="22" y="167" text-anchor="middle" font-size="11" fill="#111">2</text>
<rect x="35" y="150" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="85.0" y="166.85" text-anchor="middle" font-size="11" fill="#111">Data link</text>
<text x="22" y="193" text-anchor="middle" font-size="11" fill="#111">1</text>
<rect x="35" y="176" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="85.0" y="192.85" text-anchor="middle" font-size="11" fill="#111">Physical</text>
<rect x="185" y="20" width="100" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="235.0" y="36.85" text-anchor="middle" font-size="11" fill="#111">Application</text>
<rect x="185" y="46" width="100" height="52" fill="#eee" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/><text x="235.0" y="75.5" text-anchor="middle" font-size="10" fill="#111">absent</text>
<rect x="185" y="98" width="100" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="235.0" y="114.85" text-anchor="middle" font-size="11" fill="#111">Transport</text>
<rect x="185" y="124" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="235.0" y="140.85" text-anchor="middle" font-size="11" fill="#111">Internet</text>
<rect x="185" y="150" width="100" height="26" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="235.0" y="166.85" text-anchor="middle" font-size="11" fill="#111">Link</text>
<rect x="185" y="176" width="100" height="26" fill="#eee" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/><text x="235.0" y="192.5" text-anchor="middle" font-size="10" fill="#111">absent</text>
</g>
</svg>

The session and presentation layers do not exist here. An application does that work itself if it needs it. The physical layer is not described separately.

| TCP/IP layer | Protocols | OSI layers |
|---|---|---|
| Application | HTTP, SMTP, FTP, DNS | 5, 6, 7 |
| Transport | TCP, UDP | 4 |
| Internet | IP, ICMP | 3 |
| Link | Ethernet, 802.11 (Wi-Fi), DSL, SONET | 2 (and 1) |

> [!NOTE]
> Many books draw a **five-layer** Internet model: application, transport, network, data link, physical. GATE questions on layer visits use this picture.

**Addresses in TCP/IP**

| Address | Layer | Identifies |
|---|---|---|
| Physical (MAC) | Data link | A node on a LAN or WAN link |
| Logical (IP) | Network | A host |
| Port | Transport | A process on a host |

### OSI and TCP/IP compared

**Similarities**

- Both use a layered architecture, and each layer has its own task.
- Both use encapsulation and hide the implementation of a layer.
- Both are a stack of independent protocols.
- Both handle data in the form of packets.
- In both, the layers from transport upwards work end to end.

**Differences**

| | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 4 |
| Model | Popular as a reference | Rarely used to describe other networks |
| Protocols | Obsolete | Used everywhere |
| Transport service | Connection-oriented | Connection-oriented (TCP) or connectionless (UDP) |

## Encapsulation

At every layer the unit has two parts:

1. **Header:** control information added by this layer.
2. **Payload:** the complete unit received from the **layer above**. This layer does not look inside it.

<svg viewBox="0 0 340 84" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="65" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Header</text>
<text x="200" y="12" text-anchor="middle" font-size="10" font-weight="bold" fill="#111">Payload of the data link layer</text>
<rect x="40" y="20" width="50" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="65.0" y="37.85" text-anchor="middle" font-size="11" fill="#111">Hl</text>
<rect x="90" y="20" width="50" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="115.0" y="37.85" text-anchor="middle" font-size="11" fill="#111">Hn</text>
<rect x="140" y="20" width="50" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="165.0" y="37.85" text-anchor="middle" font-size="11" fill="#111">Ht</text>
<rect x="190" y="20" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="245.0" y="37.85" text-anchor="middle" font-size="11" fill="#111">Message</text>
<polyline points="40,54 40,60 300,60 300,54" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="170" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Frame</text>
</g>
</svg>

So the packet of layer $k-1$ contains the whole packet of layer $k$ (layers numbered from the bottom).

| Layer adds | Result | Name |
|---|---|---|
| Nothing yet | $M$ | Message |
| Transport header $H_t$ | $H_t\,M$ | Segment |
| Network header $H_n$ | $H_n\,H_t\,M$ | Datagram |
| Data link header $H_l$ | $H_l\,H_n\,H_t\,M$ | Frame |

### The journey of a message

<svg viewBox="0 0 340 264" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="60" y="13" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Source</text>
<text x="280" y="13" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Destination</text>
<rect x="62" y="20" width="68" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="96.0" y="34.5" text-anchor="middle" font-size="10" fill="#111">Application</text>
<rect x="210" y="20" width="68" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="244.0" y="34.5" text-anchor="middle" font-size="10" fill="#111">Application</text>
<rect x="44" y="23" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="51.0" y="34.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="282" y="23" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="289.0" y="34.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="62" y="46" width="68" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="96.0" y="60.5" text-anchor="middle" font-size="10" fill="#111">Transport</text>
<rect x="210" y="46" width="68" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="244.0" y="60.5" text-anchor="middle" font-size="10" fill="#111">Transport</text>
<rect x="30" y="49" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="60.15" text-anchor="middle" font-size="9" fill="#111">Ht</text><rect x="44" y="49" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="51.0" y="60.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="282" y="49" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="289.0" y="60.15" text-anchor="middle" font-size="9" fill="#111">Ht</text><rect x="296" y="49" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="303.0" y="60.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="62" y="72" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="96.0" y="86.5" text-anchor="middle" font-size="10" fill="#111">Network</text>
<rect x="210" y="72" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="244.0" y="86.5" text-anchor="middle" font-size="10" fill="#111">Network</text>
<rect x="16" y="75" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="23.0" y="86.15" text-anchor="middle" font-size="9" fill="#111">Hn</text><rect x="30" y="75" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="86.15" text-anchor="middle" font-size="9" fill="#111">Ht</text><rect x="44" y="75" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="51.0" y="86.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="282" y="75" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="289.0" y="86.15" text-anchor="middle" font-size="9" fill="#111">Hn</text><rect x="296" y="75" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="303.0" y="86.15" text-anchor="middle" font-size="9" fill="#111">Ht</text><rect x="310" y="75" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="317.0" y="86.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="62" y="98" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="96.0" y="112.5" text-anchor="middle" font-size="10" fill="#111">Data link</text>
<rect x="210" y="98" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="244.0" y="112.5" text-anchor="middle" font-size="10" fill="#111">Data link</text>
<rect x="2" y="101" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="9.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">Hl</text><rect x="16" y="101" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="23.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">Hn</text><rect x="30" y="101" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">Ht</text><rect x="44" y="101" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="51.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="282" y="101" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="289.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">Hl</text><rect x="296" y="101" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="303.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">Hn</text><rect x="310" y="101" width="14" height="16" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="317.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">Ht</text><rect x="324" y="101" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="331.0" y="112.15" text-anchor="middle" font-size="9" fill="#111">M</text>
<rect x="62" y="124" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="96.0" y="138.5" text-anchor="middle" font-size="10" fill="#111">Physical</text>
<rect x="210" y="124" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="244.0" y="138.5" text-anchor="middle" font-size="10" fill="#111">Physical</text>


<text x="70" y="184" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Switch</text>
<rect x="36" y="190" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="70.0" y="204.5" text-anchor="middle" font-size="10" fill="#111">Data link</text>
<rect x="36" y="216" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="70.0" y="230.5" text-anchor="middle" font-size="10" fill="#111">Physical</text>
<text x="240" y="164" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Router</text>
<rect x="206" y="170" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="240.0" y="184.5" text-anchor="middle" font-size="10" fill="#111">Network</text>
<rect x="206" y="196" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="240.0" y="210.5" text-anchor="middle" font-size="10" fill="#111">Data link</text>
<rect x="206" y="222" width="68" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="240.0" y="236.5" text-anchor="middle" font-size="10" fill="#111">Physical</text>
<polyline points="96,146 96,156 20,156 20,227 35,227" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="35,227 28,223 28,231" fill="#1a5fb4"/>
<polyline points="104,232 205,232" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="205,232 198,228 198,236" fill="#1a5fb4"/>
<polyline points="274,233 325,233 325,150 244,150 244,147" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="244,147 240,154 248,154" fill="#1a5fb4"/>
<text x="154" y="226" text-anchor="middle" font-size="9.5" fill="#111">frame</text>
<text x="170" y="258" text-anchor="middle" font-size="10" fill="#111">switch reads up to Hl, router up to Hn</text>
</g>
</svg>

1. At the source the message starts at the application layer and gets one header at each layer.
2. The **switch** (or bridge) reads up to the **MAC address** and forwards the frame inside the same network.
3. If the destination is in another network, the frame goes to a **router**. The router removes the frame header, reads the **IP address**, chooses the next link and makes a **new** frame.
4. At the destination each layer reads and removes the header of its own peer. $H_t$ is read only by the transport layer of the destination.

> [!IMPORTANT]
> On the way through routers (without NAT):
> - **MAC addresses change on every hop.**
> - **IP addresses and port numbers stay the same.**

## Counting layer visits

For a path with $r$ routers between source and destination:

$$\text{Network layer visits} = r + 2$$

$$\text{Data link layer visits} = 2(r+1)$$

- Each host uses each layer once.
- A router uses the network layer once, but the data link layer **twice**: once to receive and once to send.
- Transport and application layers are visited only twice, at the two ends.
- The physical layer is visited $2 \times$ (number of physical links). A switch or hub also adds two physical visits.
- A frame is newly made $r+1$ times. A switch does not make a new frame.

## Header overhead

If each of $n$ layers adds a header of $h$ bytes to a message of $M$ bytes:

$$\text{Efficiency} = \frac{M}{M + nh}$$

$$\text{Overhead} = \frac{nh}{M+nh}$$

If the headers differ, use their sum. Include the data link trailer. If the message is split into $s$ segments, the headers are repeated $s$ times:

$$s = \left\lceil \frac{M}{\text{max. data per segment}} \right\rceil$$

$$\text{Bytes sent} = M + s \times \textstyle\sum h$$

Here $\sum h$ is the sum of all headers and the trailer.

## Extra (not in PDF)

### SDU and PDU

- **SDU** (service data unit): what layer $k$ receives from layer $k+1$.
- **PDU** (protocol data unit): what layer $k$ exchanges with its peer.
- Without splitting, PDU of layer $k$ = header + SDU of layer $k$, and the PDU of layer $k+1$ becomes the SDU of layer $k$.
- A layer may **split** one SDU into many PDUs, or join several.
- An upper layer uses the service at a **service access point (SAP)**. A port number is the SAP of the transport layer.

### Types of service

| | Connection-oriented | Connectionless |
|---|---|---|
| Steps | Set up, use, release | Just send |
| Like | Telephone call | Post |
| Order kept | Yes | Not guaranteed |
| Example | TCP | UDP, IP |

A connection-oriented service may carry a **message stream** (boundaries kept) or a **byte stream** (boundaries lost, as in TCP).

"Connection-oriented" and "reliable" are two different properties. For example, a voice call needs a connection but accepts some errors.

### End-to-end and hop-by-hop

| | Data link layer | Transport layer |
|---|---|---|
| Works between | Two neighbours on one link | Two end processes |
| Error control repairs | Errors on that link | Anything lost or damaged anywhere on the path |
| Flow control protects | The next node | The final receiver |

Error control on every link does not make end-to-end control useless. A packet can still be lost in the queue of a router or damaged in its memory.

### Protocols that do not fit neatly

- **ARP** works between the network and data link layers.
- **ICMP** is a network layer protocol, but its messages travel **inside** IP.
- **Routing protocols** do a network layer job, although BGP runs over TCP and RIP over UDP. In matching questions GATE puts BGP in the network layer.

## Solved examples

### Example 1 (easy): efficiency of one frame

**Question:** An application sends a message of 100 bytes. The transport layer adds 20 bytes, the network layer 20 bytes, and the data link layer an 18 byte header and a 4 byte trailer. Find the frame size and the efficiency.

**Solution:** Frame $= 100 + 20 + 20 + 18 + 4 = 162$ bytes.

$$\text{Efficiency} = \frac{100}{162} = 61.7\%$$

### Example 2 (medium): smallest message

**Question:** A protocol stack has 7 layers. Each layer adds a header of 20 bytes. What is the smallest message for which at least 80% of the transmitted bytes are message bytes?

**Solution:** Total header $= 7 \times 20 = 140$ bytes.

$$\frac{M}{M+140} \ge 0.8 \;\Rightarrow\; 0.2M \ge 112$$

So $M \ge$ **560 bytes**.

### Example 3 (GATE level): headers repeated for each segment

**Question:** A message of 6000 bytes is split into segments with at most 1000 bytes of data each. Every segment gets 20 bytes of transport header, 20 bytes of network header and 18 bytes of data link header. No layer splits it further. Find the total bytes sent and the efficiency.

**Solution:** Segments $= 6000/1000 = 6$. Headers per segment $= 58$ bytes.

Total $= 6000 + 6 \times 58 = 6348$ bytes. Efficiency $= 6000/6348 = 94.5\%$

**Common mistake:** adding the 58 bytes only once.

### Example 4 (GATE level): layer visits with switches

**Question:** The path is S – switch – R1 – R2 – R3 – D, where S and D are hosts and R1, R2, R3 are routers. Using the five-layer model, how many times does a packet visit the network layer and the physical layer? How many times is a new frame made?

**Solution:**

- Network layer: S, R1, R2, R3, D = **5** (a switch has no network layer role).
- There are 5 physical links, so the physical layer is visited $2 \times 5 =$ **10** times.
- New frames are made by S, R1, R2, R3 = **4**. The switch forwards the same frame.

## Background: outside the 2027 syllabus

These points are in the PDF, but the 2027 syllabus does not name them. Read once.

### Data communication system

<svg viewBox="0 0 340 74" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="16" width="84" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="48.0" y="34.85" text-anchor="middle" font-size="11" fill="#111">Hello World</text>
<text x="48" y="62" text-anchor="middle" font-size="10" fill="#111">Sender</text>
<polyline points="91,31 125,31" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="125,31 118,27 118,35" fill="#1a5fb4"/>
<rect x="126" y="10" width="88" height="42" fill="#eee" stroke="#111" stroke-width="1.5"/><text x="170.0" y="34.85" text-anchor="middle" font-size="11" fill="#111">Medium</text>
<polyline points="215,31 249,31" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249,31 242,27 242,35" fill="#1a5fb4"/>
<rect x="250" y="16" width="84" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="292.0" y="34.85" text-anchor="middle" font-size="11" fill="#111">Hello World</text>
<text x="292" y="62" text-anchor="middle" font-size="10" fill="#111">Receiver</text>
</g>
</svg>

| Component | Meaning |
|---|---|
| Sender | Sends the data |
| Data | The information to be sent ("Hello World") |
| Medium | The path, wired or wireless |
| Receiver | Receives the data |
| Protocol | The rules of the transmission |

### Signals

Data must be changed into electromagnetic signals before transmission. Signals vary with time.

<svg viewBox="0 0 340 116" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Analog</text>
<text x="260" y="12" text-anchor="middle" font-size="11" font-weight="bold" fill="#111">Digital</text>
<polyline points="10,100 10,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="10,18 6,25 14,25" fill="#1a5fb4"/>
<polyline points="10,100 155,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="155,100 148,96 148,104" fill="#1a5fb4"/>
<text x="150" y="114" text-anchor="middle" font-size="10" fill="#111">t</text>
<text x="16" y="24" text-anchor="start" font-size="9" fill="#111">value</text>
<polyline points="190,100 190,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="190,18 186,25 194,25" fill="#1a5fb4"/>
<polyline points="190,100 335,100" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="335,100 328,96 328,104" fill="#1a5fb4"/>
<text x="330" y="114" text-anchor="middle" font-size="10" fill="#111">t</text>
<text x="196" y="24" text-anchor="start" font-size="9" fill="#111">value</text>
<path d="M10 60 Q30 20 50 60 T90 60 T130 60" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<path d="M190 98 V50 H215 V98 H230 V50 H265 V98 H280 V50 H310 V98" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
</g>
</svg>

- **Analog:** continuous waveform. **Digital:** discrete levels (0/1, low/high).
- Period and frequency: $T = \dfrac{1}{f}$, with $T$ in seconds and $f$ in hertz.
- **Baseband** normally uses digital signals. **Broadband** normally uses analog signals.

### Transmission media

A transmission medium is the channel that carries the data.

| Guided (wired) | Unguided (wireless) |
|---|---|
| Twisted pair, coaxial cable, optical fibre | Electromagnetic waves in the air, without a physical conductor |

**Twisted pair**

<svg viewBox="0 0 340 60" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M10 20 C40 20 50 45 80 45 S120 15 150 15 S190 45 220 45 S260 15 300 15" fill="none" stroke="#1a5fb4" stroke-width="4"/>
<path d="M10 45 C40 45 50 15 80 15 S120 45 150 45 S190 15 220 15 S260 45 300 45" fill="none" stroke="#c77700" stroke-width="4"/>
</g>
</svg>

- Two insulated wires twisted in a helix. Cheap. Carries analog and digital signals.
- A thicker wire gives more bandwidth.
- **Why twist?** The current in a straight wire makes a magnetic field that disturbs the signal. In twisted wires the fields of neighbouring turns cancel.
- Ethernet uses twisted pair cable such as **CAT 5**. The plug and port on it is **RJ-45**.

**Coaxial cable**

<svg viewBox="0 0 340 112" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="10" y="36" width="100" height="60" fill="#ddd" stroke="#111" stroke-width="1.5"/><text x="60.0" y="69.5" text-anchor="middle" font-size="10" fill="#111">plastic</text>
<rect x="110" y="42" width="70" height="48" fill="#e9c46a" stroke="#111" stroke-width="1.5"/><text x="145.0" y="69.5" text-anchor="middle" font-size="10" fill="#111">braid</text>
<rect x="180" y="50" width="70" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="215.0" y="69.5" text-anchor="middle" font-size="10" fill="#111">insulator</text>
<rect x="250" y="58" width="70" height="16" fill="#c77700" stroke="#111" stroke-width="1.5"/>
<text x="60" y="28" text-anchor="middle" font-size="10" fill="#111">Plastic sheath</text>
<text x="145" y="28" text-anchor="middle" font-size="10" fill="#111">Outer conductor</text>
<text x="290" y="50" text-anchor="middle" font-size="10" fill="#111">Copper core</text>
</g>
</svg>

- Copper core → insulator → braided outer conductor → plastic sheath.
- Better than twisted pair because of the shield: very good noise immunity and high bandwidth.
- The longer the cable, the **lower** the usable bandwidth.

**Optical fibre**

<svg viewBox="0 0 340 120" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<circle cx="100" cy="60" r="52" fill="#ddd" stroke="#111" stroke-width="1.5"/>
<circle cx="100" cy="60" r="36" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<circle cx="100" cy="60" r="12" fill="#ffd166" stroke="#111" stroke-width="1.5"/>
<polyline points="112,60 210,60" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="214" y="64" text-anchor="start" font-size="10" fill="#111">Core (light travels here)</text>
<polyline points="126,36 210,30" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="214" y="33" text-anchor="start" font-size="10" fill="#111">Cladding</text>
<polyline points="138,94 210,98" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="214" y="101" text-anchor="start" font-size="10" fill="#111">Jacket</text>
</g>
</svg>

- Sends light, not electrons. The light stays in the **core**, and the **cladding** surrounds the core.
- Three parts: light source, medium (a very thin glass fibre), and a detector that turns light into electrical pulses.
- A light pulse means 1, no pulse means 0.
- Low error rate (no electromagnetic interference), thin and light, very high data rate, hard to tap and so more secure.

| | Single-mode | Multimode |
|---|---|---|
| Light path | One | Many |
| Cost | High | Low |
| Distance | 10 to 100 km | Up to about 2000 m |
| Data rate | High (Tb/s) | Lower (Gb/s) |

**Wireless: the electromagnetic spectrum**

<svg viewBox="0 0 340 200" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="14" y="30" width="312" height="150" fill="#fff" stroke="#111" stroke-width="1.5"/>
<polyline points="14,30 14,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="14" y="22" text-anchor="middle" font-size="9" fill="#111">4</text>
<polyline points="40,30 40,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="40" y="22" text-anchor="middle" font-size="9" fill="#111">5</text>
<polyline points="66,30 66,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="66" y="22" text-anchor="middle" font-size="9" fill="#111">6</text>
<polyline points="92,30 92,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="92" y="22" text-anchor="middle" font-size="9" fill="#111">7</text>
<polyline points="118,30 118,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="118" y="22" text-anchor="middle" font-size="9" fill="#111">8</text>
<polyline points="144,30 144,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="144" y="22" text-anchor="middle" font-size="9" fill="#111">9</text>
<polyline points="170,30 170,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="170" y="22" text-anchor="middle" font-size="9" fill="#111">10</text>
<polyline points="196,30 196,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="196" y="22" text-anchor="middle" font-size="9" fill="#111">11</text>
<polyline points="222,30 222,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="222" y="22" text-anchor="middle" font-size="9" fill="#111">12</text>
<polyline points="248,30 248,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="248" y="22" text-anchor="middle" font-size="9" fill="#111">13</text>
<polyline points="274,30 274,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="274" y="22" text-anchor="middle" font-size="9" fill="#111">14</text>
<polyline points="300,30 300,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="300" y="22" text-anchor="middle" font-size="9" fill="#111">15</text>
<polyline points="326,30 326,180" fill="none" stroke="#ddd" stroke-width="1"/>
<text x="326" y="22" text-anchor="middle" font-size="9" fill="#111">16</text>
<text x="170" y="10" text-anchor="middle" font-size="10" fill="#111">frequency = 10 to this power, in Hz</text>
<rect x="14" y="37" width="112" height="9" fill="#1a5fb4"/>
<text x="130.8" y="45.5" text-anchor="start" font-size="9.5" fill="#111">Twisted pair</text>
<rect x="40" y="53" width="96" height="9" fill="#1a5fb4"/>
<text x="141.2" y="61.5" text-anchor="start" font-size="9.5" fill="#111">Coax</text>
<rect x="22" y="69" width="29" height="9" fill="#1a5fb4"/>
<text x="55.400000000000006" y="77.5" text-anchor="start" font-size="9.5" fill="#111">Maritime</text>
<rect x="58" y="85" width="16" height="9" fill="#1a5fb4"/>
<text x="78.8" y="93.5" text-anchor="start" font-size="9.5" fill="#111">AM radio</text>
<rect x="113" y="101" width="16" height="9" fill="#1a5fb4"/>
<text x="133.4" y="109.5" text-anchor="start" font-size="9.5" fill="#111">FM radio</text>
<rect x="110" y="117" width="31" height="9" fill="#1a5fb4"/>
<text x="146.4" y="125.5" text-anchor="start" font-size="9.5" fill="#111">TV</text>
<rect x="144" y="133" width="42" height="9" fill="#1a5fb4"/>
<text x="190.6" y="141.5" text-anchor="start" font-size="9.5" fill="#111">Satellite</text>
<rect x="139" y="149" width="36" height="9" fill="#1a5fb4"/>
<text x="180.2" y="157.5" text-anchor="start" font-size="9.5" fill="#111">Terrestrial microwave</text>
<rect x="274" y="165" width="26" height="9" fill="#1a5fb4"/>
<text x="269" y="173.5" text-anchor="end" font-size="9.5" fill="#111">Fibre optics</text>
<text x="40" y="193" text-anchor="middle" font-size="8.5" fill="#111">LF</text>
<text x="66" y="193" text-anchor="middle" font-size="8.5" fill="#111">MF</text>
<text x="92" y="193" text-anchor="middle" font-size="8.5" fill="#111">HF</text>
<text x="118" y="193" text-anchor="middle" font-size="8.5" fill="#111">VHF</text>
<text x="144" y="193" text-anchor="middle" font-size="8.5" fill="#111">UHF</text>
<text x="170" y="193" text-anchor="middle" font-size="8.5" fill="#111">SHF</text>
<text x="196" y="193" text-anchor="middle" font-size="8.5" fill="#111">EHF</text>
<text x="222" y="193" text-anchor="middle" font-size="8.5" fill="#111">THF</text>
</g>
</svg>

LF, MF and so on are the names of the frequency bands. The ranges are approximate.

- In rising frequency: radio, microwave, infrared, visible light, ultraviolet, X-rays, gamma rays.
- **Used:** radio, microwave, infrared and part of visible light. They can be modulated and amplified easily.
- **Not normally used:** UV, X-rays and gamma rays. They do not pass well through buildings.

### Data flow modes

| Mode | Who sends | Example |
|---|---|---|
| Simplex | Only one of the two devices; it uses the entire channel | Radio station |
| Half duplex | Both, but not at the same time; the sender uses the entire channel | Walkie-talkie |
| Full duplex | Both at the same time, which uses the channel better | Telephone |

### Topologies

A **link** connects devices. A **topology** is the physical and logical arrangement of many links.

<svg viewBox="0 0 340 96" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="16" y="4" width="46" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="39.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="96" y="4" width="46" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="119.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<polyline points="62,16 96,16" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="79" y="44" text-anchor="middle" font-size="10" fill="#111">one link</text>
<rect x="176" y="4" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="196.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">A</text>
<rect x="236" y="4" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="256.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">B</text>
<rect x="296" y="4" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="316.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">C</text>
<rect x="236" y="52" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="256.0" y="67.85" text-anchor="middle" font-size="11" fill="#111">D</text>
<polyline points="216,16 236,16" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="276,16 296,16" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="256,28 256,52" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="256" y="92" text-anchor="middle" font-size="10" fill="#111">several links = topology</text>
</g>
</svg>

| Topology | Links for $n$ devices | If something fails |
|---|:-:|---|
| Bus | 1 shared cable | A cable break stops the network |
| Star | $n$ | Centre fails: all stop |
| Ring | $n$ | Any node fails: all stop |
| Mesh | $\dfrac{n(n-1)}{2}$, with $n-1$ ports per device | Other paths remain |
| Tree | Hub of hubs | Primary hub fails: whole network stops |

**Bus:** all nodes share one long cable, the backbone. There is no central node.

<svg viewBox="0 0 340 66" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="22" y="4" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="47.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">S1</text>
<polyline points="47,28 47,50" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="104" y="4" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="129.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">S2</text>
<polyline points="129,28 129,50" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="186" y="4" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="211.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">S3</text>
<polyline points="211,28 211,50" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="268" y="4" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="293.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">S4</text>
<polyline points="293,28 293,50" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="8,50 332,50" fill="none" stroke="#111" stroke-width="3"/>
<text x="170" y="64" text-anchor="middle" font-size="10" fill="#111">one shared cable (backbone)</text>
</g>
</svg>

- Good: easy to install, little cable, fits small networks.
- Bad: limited number of nodes and limited cable length.

**Star:** each device has a point-to-point link to a central hub or switch, which may act as controller and passes on all data. Devices are not joined directly.

<svg viewBox="0 0 340 96" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="4" width="120" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="20.85" text-anchor="middle" font-size="11" fill="#111">Hub or switch</text>
<rect x="22" y="64" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="47.0" y="79.85" text-anchor="middle" font-size="11" fill="#111">S1</text>
<polyline points="47,64 130,30" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="104" y="64" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="129.0" y="79.85" text-anchor="middle" font-size="11" fill="#111">S2</text>
<polyline points="129,64 157,30" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="186" y="64" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="211.0" y="79.85" text-anchor="middle" font-size="11" fill="#111">S3</text>
<polyline points="211,64 184,30" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="268" y="64" width="50" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="293.0" y="79.85" text-anchor="middle" font-size="11" fill="#111">S4</text>
<polyline points="293,64 211,30" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

- Good: easy to install, expand and manage when a fault occurs.
- Bad: more cable than a bus, and everything depends on the centre.

**Ring:** each device is linked only to its two neighbours and has a repeater. The message travels in one direction.

<svg viewBox="0 0 340 128" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="85,24 255,24 310,66 255,108 85,108 30,66 85,24" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="65" y="12" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="27.85" text-anchor="middle" font-size="11" fill="#111">S1</text>
<rect x="235" y="12" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="255.0" y="27.85" text-anchor="middle" font-size="11" fill="#111">S2</text>
<rect x="290" y="54" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="310.0" y="69.85" text-anchor="middle" font-size="11" fill="#111">S3</text>
<rect x="235" y="96" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="255.0" y="111.85" text-anchor="middle" font-size="11" fill="#111">S4</text>
<rect x="65" y="96" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="85.0" y="111.85" text-anchor="middle" font-size="11" fill="#111">S5</text>
<rect x="10" y="54" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="30.0" y="69.85" text-anchor="middle" font-size="11" fill="#111">S6</text>
<polyline points="140,66 200,66" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="200,66 193,62 193,70" fill="#1a5fb4"/>
<text x="170" y="58" text-anchor="middle" font-size="10" fill="#111">one direction</text>
</g>
</svg>

- Good: with a **token** every device gets a fair chance; easy to install; good for long distance.
- Bad: moving a node affects performance, and one failed node stops the ring.

**Mesh:** every device has a link to every other device. Messages can go in any direction.

<svg viewBox="0 0 340 140" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="70,60 170,18" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="100,122 170,18" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="100,122 70,60" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="240,122 170,18" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="240,122 70,60" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="240,122 100,122" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="270,60 170,18" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="270,60 70,60" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="270,60 100,122" fill="none" stroke="#888" stroke-width="1.5"/>
<polyline points="270,60 240,122" fill="none" stroke="#888" stroke-width="1.5"/>
<rect x="150" y="6" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="21.85" text-anchor="middle" font-size="11" fill="#111">S1</text>
<rect x="50" y="48" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="63.85" text-anchor="middle" font-size="11" fill="#111">S2</text>
<rect x="80" y="110" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="100.0" y="125.85" text-anchor="middle" font-size="11" fill="#111">S3</text>
<rect x="220" y="110" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="125.85" text-anchor="middle" font-size="11" fill="#111">S5</text>
<rect x="250" y="48" width="40" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="270.0" y="63.85" text-anchor="middle" font-size="11" fill="#111">S4</text>
</g>
</svg>

- Good: if one node fails, messages use another path. Faults are easy to find because links are dedicated.
- Bad: hard to install, expensive because of the many cables, and it has redundant paths.

**Tree:** star networks joined in levels, by connecting one hub to another.

<svg viewBox="0 0 340 140" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<polyline points="170,28 90,56" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="170,28 240,56" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="240,80 180,108" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="240,80 300,108" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="120" y="4" width="100" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170.0" y="19.85" text-anchor="middle" font-size="11" fill="#111">Primary hub</text>
<rect x="60" y="56" width="60" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="90.0" y="71.85" text-anchor="middle" font-size="11" fill="#111">Device</text>
<rect x="190" y="56" width="100" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="240.0" y="71.85" text-anchor="middle" font-size="11" fill="#111">Secondary hub</text>
<rect x="150" y="108" width="60" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="180.0" y="123.85" text-anchor="middle" font-size="11" fill="#111">Device</text>
<rect x="270" y="108" width="60" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="300.0" y="123.85" text-anchor="middle" font-size="11" fill="#111">Device</text>
</g>
</svg>

- Good: easy to expand, and different networks can be isolated.
- Bad: depends on the central hub, and more cable costs more.

### Network types

| Distance | Processors in the same | Type |
|---|---|---|
| 1 m | Square metre | PAN |
| 10 m | Room | LAN |
| 100 m | Building | LAN |
| 1 km | Campus | LAN |
| 10 km | City | MAN |
| 100 km | Country | WAN |
| 1000 km | Continent | WAN |
| 10,000 km | Planet | The Internet |

- **PAN** (personal): range of a person, short distance. Example: Bluetooth.
- **LAN** (local): buildings, privately owned. Wireless: Wi-Fi. Wired: Ethernet.
- **MAN** (metropolitan): a city; joins several LANs. Example: cable television network.
- **WAN** (wide): countries, very large range. Example: telephone network.

## Questions from the PDF, with solutions

Try each question first.

**Question 1** · PDF p. 19 · Practice Q1

3 routers are connected in a network. Between each pair of routers the administrator can put a high-speed line or a low-speed line. If it takes 10 ms to inspect each topology, how long does it take to inspect all of them?

<svg viewBox="0 0 340 100" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M50 60 Q170 -30 290 60" fill="none" stroke="#1a5fb4" stroke-width="1.8"/>
<polyline points="50,60 170,60 290,60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<circle cx="50" cy="60" r="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="50" y="64" text-anchor="middle" font-size="11" fill="#111">P</text>
<circle cx="170" cy="60" r="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="170" y="64" text-anchor="middle" font-size="11" fill="#111">Q</text>
<circle cx="290" cy="60" r="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="290" y="64" text-anchor="middle" font-size="11" fill="#111">R</text>
<text x="170" y="30" text-anchor="middle" font-size="10" fill="#111">high or low</text>
<text x="110" y="82" text-anchor="middle" font-size="10" fill="#111">high or low</text>
<text x="230" y="82" text-anchor="middle" font-size="10" fill="#111">high or low</text>
</g>
</svg>

<details>
<summary><b>Show solution</b></summary>

Pairs of routers: PQ, QR, PR, so there are $\binom{3}{2} = 3$ lines.

Each line has 2 choices, so the number of topologies is $2^3 = 8$.

Time $= 8 \times 10 =$ **80 ms = 0.08 s**

If "no line" were also allowed, each pair would have 3 choices and the answer would be $3^3 \times 10 = 270$ ms. Read the choices carefully.

</details>

---

**Question 2** · PDF p. 20 · Practice Q2

Give one advantage and one disadvantage of a layered architecture.

<details>
<summary><b>Show solution</b></summary>

- **Advantage:** it is easy to manage. A layer can be changed without changing the others.
- **Disadvantage:** more delay than a single-layer design, since every layer processes the data and adds a header.

</details>

---

**Question 3** · PDF p. 20 · Practice Q3

What is the difference between a message stream and a byte stream?

<details>
<summary><b>Show solution</b></summary>

- **Message stream:** message boundaries are kept. Two messages of 1 KB arrive as two messages of 1 KB.
- **Byte stream:** there are no boundaries. The receiver sees 2 KB of bytes and cannot tell how they were written.

TCP gives a byte stream. UDP keeps message boundaries.

</details>

---

**Question 4** · PDF p. 20 · Practice Q4

In the OSI model the algorithm (protocol) used at layer $k$ is changed. What is the effect on the layers $k \pm i$ (for $i = 1, 2, 3$)?

<details>
<summary><b>Show solution</b></summary>

**No effect.** An algorithm belongs only to its own layer. The other layers see the service, and that has not changed.

</details>

---

**Question 5** · PDF p. 20 · Practice Q5

In the previous question, what if the **service** of layer $k$ is changed? Does it affect the layers $k \pm i$ (for $i = 1, 2, 3$)?

<details>
<summary><b>Show solution</b></summary>

- **Layer $k+1$** uses this service, so it may have to be modified.
- **Layers below $k$** are not affected, because they do not use the services of layer $k$.
- Layers $k+2$ and above are affected only if the service of layer $k+1$ also changes.

</details>

---

**Question 6** · PDF p. 20 · **GATE CSE 2014 Set 3**

In the following pairs of OSI protocol layer/sub-layer and its functionality, the INCORRECT pair is:

- (a) Network layer – Routing
- (b) Data link layer – Bit synchronization
- (c) Medium access control sub-layer – Channel sharing
- (d) Transport layer – End-to-end process communication

<details>
<summary><b>Show solution</b></summary>

Bit synchronisation (sender and receiver clocks agree on each bit) is done by the **physical layer**. The data link layer does **frame** synchronisation.

**Answer: (b)**

</details>

---

**Question 7** · PDF p. 3, 4 · Rack Your Brain

(i) Where are twisted wires used? (ii) Why are coaxial cables used?

<details>
<summary><b>Show solution</b></summary>

(i) Telephone lines to houses, DSL, and Ethernet LAN cables (CAT 5 and later).

(ii) The braided shield gives high noise immunity and high bandwidth over longer distances. They are used for cable television, cable internet and in early Ethernet.

</details>

---

**Question 8** · PDF p. 5 · Rack Your Brain

A network must cover 1400 metres with a data rate of 1 Gb/s. Which fibre should you choose?

<details>
<summary><b>Show solution</b></summary>

By the table of the PDF: 1400 m is below 2000 m and 1 Gb/s is in the range of multimode, which is cheaper. So the expected answer is **multimode fibre**.

In practice the reach of multimode falls when the data rate rises. The common multimode version of Gigabit Ethernet (1000BASE-SX) reaches only about 550 m, so a real 1400 m link at 1 Gb/s would use **single-mode** fibre.

</details>

---

**Question 9** · PDF p. 9 · Rack Your Brain

(a) In a mesh system with 10 devices, how many physical links must be present? (b) In a ring system with 5 devices, how many physical links must be there?

<details>
<summary><b>Show solution</b></summary>

(a) $\dfrac{10 \times 9}{2} =$ **45** links (each device needs 9 ports)

(b) A ring of $n$ devices has $n$ links: **5**

</details>

---

**Question 10** · PDF p. 14 · Rack Your Brain

(a) Name some physical topologies. (b) Name some transmission modes.

<details>
<summary><b>Show solution</b></summary>

(a) Bus, star, ring, mesh, tree.

(b) Simplex, half duplex, full duplex.

</details>

---

**Question 11** · PDF p. 15 · Rack Your Brain

(a) The transport layer performs error control by retransmission. How does the data link layer perform error control? (b) At the transport layer flow control is end to end. What is it at the data link layer?

<details>
<summary><b>Show solution</b></summary>

(a) The sender puts an error-detecting code (such as CRC) in the trailer. The receiver checks every frame and discards a damaged one. In links with ARQ the frame is then sent again on that link. Ethernet only discards it and leaves the recovery to higher layers.

(b) **Node to node** (hop by hop), between two neighbours on one link.

</details>

---

**Question 12** · PDF p. 16 · Question in the text

Which layers of the OSI model are absent in the TCP/IP model?

<details>
<summary><b>Show solution</b></summary>

**Presentation, session and physical.** The application does the work of the first two if needed. The physical part is left to the network hardware under the link layer.

</details>

---

**Question 13** · PDF p. 18 · Questions in the text

(a) Where is the transport header $H_t$ read? (b) What is the unit called at the transport layer? (c) And at the data link layer?

<details>
<summary><b>Show solution</b></summary>

(a) At the transport layer of the **receiving host**. Switches and routers do not need it for forwarding.

(b) **Segment** (c) **Frame**

</details>

## More PYQs on this topic

These are not in the PDF.

**GATE CSE 2013** · 1 mark

Assume that source S and destination D are connected through two intermediate routers labelled R. Determine how many times each packet has to visit the network layer and the data link layer during a transmission from S to D.

<svg viewBox="0 0 340 56" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="8" y="8" width="60" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="38.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">S</text>
<rect x="96" y="8" width="60" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="126.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">R</text>
<rect x="184" y="8" width="60" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="214.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">R</text>
<rect x="272" y="8" width="60" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="302.0" y="25.85" text-anchor="middle" font-size="11" fill="#111">D</text>
<polyline points="68,22 96,22" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="156,22 184,22" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="244,22 272,22" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

- (a) Network layer – 4 times and data link layer – 4 times
- (b) Network layer – 4 times and data link layer – 3 times
- (c) Network layer – 4 times and data link layer – 6 times
- (d) Network layer – 2 times and data link layer – 6 times

<details>
<summary><b>Show solution</b></summary>

$r = 2$. Network layer: $r + 2 = 4$. Data link layer: $2(r+1) = 6$ (S once, each router twice, D once).

**Answer: (c)**

</details>

---

**GATE CSE 2012** · 1 mark

The protocol data unit (PDU) for the application layer in the Internet stack is

- (a) Segment
- (b) Datagram
- (c) Message
- (d) Frame

<details>
<summary><b>Show solution</b></summary>

Segment is for transport, datagram for network, frame for data link. **Answer: (c)**

</details>

---

**GATE CSE 2007** · Match the following

| | Protocol | | Layer |
|---|---|---|---|
| P | SMTP | 1 | Application layer |
| Q | BGP | 2 | Transport layer |
| R | TCP | 3 | Data link layer |
| S | PPP | 4 | Network layer |
| | | 5 | Physical layer |

- (a) P-2, Q-1, R-3, S-5
- (b) P-1, Q-4, R-2, S-3
- (c) P-1, Q-4, R-2, S-5
- (d) P-2, Q-4, R-1, S-3

<details>
<summary><b>Show solution</b></summary>

SMTP is an application protocol (1). BGP finds routes, a network layer job (4). TCP is transport (2). PPP frames data on a point-to-point link, so data link (3).

**Answer: (b)**

</details>

---

**GATE CSE 2004** · 1 mark

Choose the best matching between Group 1 and Group 2.

| | Group 1 | | Group 2 |
|---|---|---|---|
| P | Data link layer | 1 | Ensures reliable transport of data over a physical point-to-point link |
| Q | Network layer | 2 | Encodes/decodes data for physical transmission |
| R | Transport layer | 3 | Allows end-to-end communication between two processes |
| | | 4 | Routes data from one network node to the next |

- (a) P-1, Q-4, R-3
- (b) P-2, Q-4, R-1
- (c) P-2, Q-3, R-1
- (d) P-1, Q-3, R-2

<details>
<summary><b>Show solution</b></summary>

Data link: one physical link (1). Network: routing (4). Transport: process to process (3). Item 2 belongs to the physical layer.

**Answer: (a)**

</details>

## Common traps

- Bit synchronisation is **physical**, not data link.
- Error control and flow control are in **both** data link and transport. One is hop by hop, the other end to end.
- The payload of a layer comes from the layer **above**.
- A router uses the data link layer **twice**, but the network layer once.
- A switch does not count for network layer visits and does not change MAC addresses.
- Encryption and compression are **presentation** functions in OSI.
- The mesh formula counts **links**. The number of cable ends (ports) is $n(n-1)$.

## How GATE asks it

| Year | Asked |
|---|---|
| 2004, 2014 Set 3 | Layer and its function |
| 2007 | Protocol and its layer |
| 2012 | PDU name |
| 2013 | Layer visits through routers |
| 2018 | Header fields and their sizes |

Usually one 1-mark question, by matching or counting. The ideas of encapsulation and header overhead are used again in 2-mark questions on fragmentation, throughput and TCP.

## Summary

- Service is vertical (what), protocol is horizontal (how).
- OSI has 7 layers; TCP/IP has 4.
- Units: message → segment → datagram → frame → bits.
- Delivery: node to node (data link), host to host (network), process to process (transport).
- MAC changes at each hop; IP and port do not (without NAT).
- With $r$ routers: network $r+2$, data link $2(r+1)$.
- Efficiency $= M/(M + \text{all headers})$. Repeat the headers for every segment.
