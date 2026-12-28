---
title: IO Interface
---

This topic is about how a slow I/O device exchanges data with a fast CPU and memory: the interface, the ways to connect it, and the three transfer modes. **Interrupts and DMA are the exam part.** The magnetic disk is outside the COA section of the 2027 syllabus, so it is in the Background section at the end.

## I/O organisation

I/O is one of the major parts of a computer. Its basic job is to exchange data with other devices.

**I/O (peripheral) devices** are all devices connected to the CPU from outside, except main memory. They share a single bus.

<svg viewBox="0 0 340 148" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="40" y="6" width="90" height="30" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="85.0" y="25.0" font-size="12">CPU</text>
<rect x="200" y="6" width="100" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="250.0" y="25.0" font-size="11">Main memory</text>
<polyline points="10,68 330,68" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="85,52.0 85,37" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="85.0,37.0 89.0,44.0 81.0,44.0" fill="#1a5fb4"/><polyline points="85,52.0 85,67" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="85.0,67.0 81.0,60.0 89.0,60.0" fill="#1a5fb4"/>
<polyline points="250,52.0 250,37" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="250.0,37.0 254.0,44.0 246.0,44.0" fill="#1a5fb4"/><polyline points="250,52.0 250,67" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="250.0,67.0 246.0,60.0 254.0,60.0" fill="#1a5fb4"/>
<text x="16" y="62" text-anchor="start" font-size="10">Bus</text>
<polyline points="60,82.0 60,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="60.0,69.0 64.0,76.0 56.0,76.0" fill="#1a5fb4"/><polyline points="60,82.0 60,95" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="60.0,95.0 56.0,88.0 64.0,88.0" fill="#1a5fb4"/>
<rect x="14" y="96" width="92" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="60.0" y="115.0" font-size="11">I/O device 1</text>
<polyline points="170,82.0 170,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,69.0 174.0,76.0 166.0,76.0" fill="#1a5fb4"/><polyline points="170,82.0 170,95" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,95.0 166.0,88.0 174.0,88.0" fill="#1a5fb4"/>
<rect x="124" y="96" width="92" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="115.0" font-size="11">I/O device 2</text>
<polyline points="280,82.0 280,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="280.0,69.0 284.0,76.0 276.0,76.0" fill="#1a5fb4"/><polyline points="280,82.0 280,95" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="280.0,95.0 276.0,88.0 284.0,88.0" fill="#1a5fb4"/>
<rect x="234" y="96" width="92" height="30" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="280.0" y="115.0" font-size="11">I/O device n</text>
<text x="170" y="141" text-anchor="middle" font-size="10">All devices share one bus</text>
</g>
</svg>

| Input | Output | Storage |
|---|---|---|
| Keyboard | Printer | Hard disk drive |
| Joystick | Plotter | DVD |
| Scanner | Screen | Tape drive |
| Webcam | | Pen drive |

## The I/O interface

The CPU is never connected to a device directly. An **I/O interface** sits between them. It is hardware plus software. The software part is the **device driver**.

<svg viewBox="0 0 340 74" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="12" width="70" height="36" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="41.0" y="34.0" font-size="12">CPU</text>
<polyline points="99.0,30 77,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="77.0,30.0 84.0,34.0 84.0,26.0" fill="#1a5fb4"/><polyline points="99.0,30 121,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="121.0,30.0 114.0,26.0 114.0,34.0" fill="#1a5fb4"/>
<rect x="122" y="8" width="96" height="44" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="34.0" font-size="12">I/O interface</text>
<text x="170" y="66" text-anchor="middle" font-size="10">hardware + device driver</text>
<polyline points="241.0,30 219,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="219.0,30.0 226.0,34.0 226.0,26.0" fill="#1a5fb4"/><polyline points="241.0,30 263,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="263.0,30.0 256.0,26.0 256.0,34.0" fill="#1a5fb4"/>
<rect x="264" y="12" width="70" height="36" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="299.0" y="34.0" font-size="11">I/O device</text>
</g>
</svg>

**Why it is needed:**

- **Different nature.** The CPU is electronic, while many I/O devices are electromagnetic.
- **Different speed.** The CPU is fast and devices are slow, so they must be synchronised.
- **Different format.** The data codes of a device differ from the word format of the CPU.
- **Control.** The operations of two or more devices must not overlap and disturb each other.

**Three versions of the interface:**

| Version | What it provides |
|---|---|
| I/O interface | Only interfacing |
| DMA controller | I/O interface + DMA |
| I/O processor | DMA controller + it executes I/O instructions itself |

## Connecting the CPU to memory and I/O

### 1. Separate buses for both

<svg viewBox="0 0 340 176" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="10" width="56" height="142" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="34.0" y="85.0" font-size="12">CPU</text>
<rect x="250" y="10" width="84" height="56" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="292.0" y="42.0" font-size="12">Memory</text>
<rect x="250" y="96" width="84" height="56" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="292.0" y="128.0" font-size="11">I/O interface</text>
<polyline points="62,18 249,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,18.0 242.0,14.0 242.0,22.0" fill="#1a5fb4"/>
<text x="155" y="14" text-anchor="middle" font-size="9">address</text>
<polyline points="156.0,38 63,38" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,38.0 70.0,42.0 70.0,34.0" fill="#1a5fb4"/><polyline points="156.0,38 249,38" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,38.0 242.0,34.0 242.0,42.0" fill="#1a5fb4"/>
<text x="155" y="34" text-anchor="middle" font-size="9">data</text>
<polyline points="156.0,58 63,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,58.0 70.0,62.0 70.0,54.0" fill="#1a5fb4"/><polyline points="156.0,58 249,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,58.0 242.0,54.0 242.0,62.0" fill="#1a5fb4"/>
<text x="155" y="54" text-anchor="middle" font-size="9">control</text>
<polyline points="62,104 249,104" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,104.0 242.0,100.0 242.0,108.0" fill="#1a5fb4"/>
<text x="155" y="100" text-anchor="middle" font-size="9">address</text>
<polyline points="156.0,124 63,124" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,124.0 70.0,128.0 70.0,120.0" fill="#1a5fb4"/><polyline points="156.0,124 249,124" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,124.0 242.0,120.0 242.0,128.0" fill="#1a5fb4"/>
<text x="155" y="120" text-anchor="middle" font-size="9">data</text>
<polyline points="156.0,144 63,144" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,144.0 70.0,148.0 70.0,140.0" fill="#1a5fb4"/><polyline points="156.0,144 249,144" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,144.0 242.0,140.0 242.0,148.0" fill="#1a5fb4"/>
<text x="155" y="140" text-anchor="middle" font-size="9">control</text>
<text x="170" y="168" text-anchor="middle" font-size="10">Two complete sets of buses</text>
</g>
</svg>

- Memory and I/O each have their own address, data and control bus.
- Easy to implement but costly.
- The CPU works either with memory or with I/O at a time, not with both in parallel.

### 2. Common address and data bus: isolated I/O

<svg viewBox="0 0 340 176" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="10" width="56" height="142" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="34.0" y="85.0" font-size="12">CPU</text>
<rect x="250" y="10" width="84" height="56" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="292.0" y="42.0" font-size="12">Memory</text>
<rect x="250" y="96" width="84" height="56" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="292.0" y="128.0" font-size="11">I/O interface</text>
<polyline points="62,34 249,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,34.0 242.0,30.0 242.0,38.0" fill="#1a5fb4"/>
<text x="140" y="30" text-anchor="middle" font-size="9">address (shared)</text>
<polyline points="216,34 216,134 249,134" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,134.0 242.0,130.0 242.0,138.0" fill="#1a5fb4"/>
<polyline points="156.0,54 63,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,54.0 70.0,58.0 70.0,50.0" fill="#1a5fb4"/><polyline points="156.0,54 249,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,54.0 242.0,50.0 242.0,58.0" fill="#1a5fb4"/>
<text x="140" y="50" text-anchor="middle" font-size="9">data (shared)</text>
<polyline points="228,54 228,116 249,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,116.0 242.0,112.0 242.0,120.0" fill="#1a5fb4"/>
<polyline points="62,18 249,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,18.0 242.0,14.0 242.0,22.0" fill="#1a5fb4"/>
<text x="140" y="14" text-anchor="middle" font-size="9">memory read, memory write</text>
<polyline points="62,146 249,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,146.0 242.0,142.0 242.0,150.0" fill="#1a5fb4"/>
<text x="140" y="142" text-anchor="middle" font-size="9">I/O read, I/O write</text>
<text x="170" y="168" text-anchor="middle" font-size="10">Separate control lines</text>
</g>
</svg>

- Also called **I/O mapped I/O** or **port mapped I/O**.
- The CPU places an address on the common bus. Separate **control signals** (memory read, memory write, I/O read, I/O write) tell whether it is for memory or for I/O.
- During a memory access the I/O control signals are disabled.
- So a memory location and an I/O port may have the same address.
- Only one read or one write takes place at a time.

### 3. Common address, data and control bus: memory mapped I/O

<svg viewBox="0 0 340 176" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="10" width="56" height="142" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="34.0" y="85.0" font-size="12">CPU</text>
<rect x="250" y="10" width="84" height="56" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="292.0" y="42.0" font-size="12">Memory</text>
<rect x="250" y="96" width="84" height="56" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="292.0" y="128.0" font-size="11">I/O interface</text>
<polyline points="62,34 249,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,34.0 242.0,30.0 242.0,38.0" fill="#1a5fb4"/>
<text x="140" y="30" text-anchor="middle" font-size="9">address (shared)</text>
<polyline points="216,34 216,134 249,134" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,134.0 242.0,130.0 242.0,138.0" fill="#1a5fb4"/>
<polyline points="156.0,54 63,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,54.0 70.0,58.0 70.0,50.0" fill="#1a5fb4"/><polyline points="156.0,54 249,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,54.0 242.0,50.0 242.0,58.0" fill="#1a5fb4"/>
<text x="140" y="50" text-anchor="middle" font-size="9">data (shared)</text>
<polyline points="228,54 228,116 249,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,116.0 242.0,112.0 242.0,120.0" fill="#1a5fb4"/>
<polyline points="62,18 249,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,18.0 242.0,14.0 242.0,22.0" fill="#1a5fb4"/>
<text x="140" y="14" text-anchor="middle" font-size="9">read, write (shared)</text>
<polyline points="204,18 204,146 249,146" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,146.0 242.0,142.0 242.0,150.0" fill="#1a5fb4"/>
<text x="170" y="168" text-anchor="middle" font-size="10">All three buses are shared</text>
</g>
</svg>

- Some **memory addresses are given to I/O devices**. A device has no address space of its own.
- The CPU knows from the address whether it is memory or I/O.
- It is cheaper than isolated I/O, because it needs fewer control lines. The PDF also calls it more difficult to implement.

### Comparison

| | Memory mapped | Isolated (I/O mapped) |
|---|---|---|
| Addresses of devices | Part of the memory addresses | Separate |
| Memory address space | Some is lost | None is lost |
| CPU tells them apart by | Address | Control signals |
| Instructions for I/O | All memory instructions and addressing modes | Few special ones (IN, OUT) |
| Addresses available for memory | Fewer | All |

> [!TIP]
> Memory mapped: the **address** decides. Isolated: the **control signal** decides.

## Serial and parallel transfer

<svg viewBox="0 0 340 190" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="6" y="16" text-anchor="start" font-size="11" font-weight="bold">Serial</text>
<rect x="70" y="6" width="60" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="100.0" y="24.0" font-size="10">Device 1</text>
<polyline points="130,20 249,20" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,20.0 242.0,16.0 242.0,24.0" fill="#1a5fb4"/>
<text x="190" y="15" text-anchor="middle" font-size="9">1 bit at a time</text>
<rect x="250" y="6" width="60" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="280.0" y="24.0" font-size="10">Device 2</text>
<text x="6" y="66" text-anchor="start" font-size="11" font-weight="bold">Parallel</text>
<rect x="70" y="48" width="60" height="36" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="100.0" y="70.0" font-size="10">Device 1</text>
<polyline points="130,53 249,53" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,53.0 242.0,49.0 242.0,57.0" fill="#1a5fb4"/>
<polyline points="130,62 249,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,62.0 242.0,58.0 242.0,66.0" fill="#1a5fb4"/>
<polyline points="130,71 249,71" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,71.0 242.0,67.0 242.0,75.0" fill="#1a5fb4"/>
<polyline points="130,80 249,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,80.0 242.0,76.0 242.0,84.0" fill="#1a5fb4"/>
<rect x="250" y="48" width="60" height="36" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="280.0" y="70.0" font-size="10">Device 2</text>
<text x="6" y="116" text-anchor="start" font-size="10" font-weight="bold">Synchronous</text>
<rect x="82" y="102" width="50" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="107.0" y="119.0" font-size="10">D1</text>
<polyline points="132,115 170,115" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="170" y="102" width="50" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="195.0" y="119.0" font-size="10">D2</text>
<rect x="124" y="146" width="56" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="152.0" y="161.0" font-size="10">Clock</text>
<polyline points="124,157 107,157 107,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="107.0,129.0 111.0,136.0 103.0,136.0" fill="#1a5fb4"/>
<polyline points="180,157 195,157 195,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="195.0,129.0 199.0,136.0 191.0,136.0" fill="#1a5fb4"/>
<text x="152" y="184" text-anchor="middle" font-size="9">one common clock</text>
<text x="232" y="98" text-anchor="start" font-size="10" font-weight="bold">Asynchronous</text>
<rect x="232" y="106" width="40" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="252.0" y="121.0" font-size="10">D1</text>
<polyline points="272,117 292,117" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="292" y="106" width="40" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="312.0" y="121.0" font-size="10">D2</text>
<polyline points="252,146 252,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="252.0,129.0 256.0,136.0 248.0,136.0" fill="#1a5fb4"/>
<polyline points="312,146 312,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="312.0,129.0 316.0,136.0 308.0,136.0" fill="#1a5fb4"/>
<rect x="232" y="146" width="40" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="252.0" y="161.0" font-size="10">Clock</text>
<rect x="292" y="146" width="40" height="22" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="312.0" y="161.0" font-size="10">Clock</text>
<text x="282" y="184" text-anchor="middle" font-size="9">own clocks</text>
</g>
</svg>

| | Meaning |
|---|---|
| Serial | 1 bit at a time on one line |
| Parallel | Many bits at the same time on many lines |
| Synchronous | Both devices use one common clock, which controls the speed |
| Asynchronous | Each device has its own clock. They are not synchronised by a clock, so extra bits mark each character. |

**Asynchronous frame.**

<svg viewBox="0 0 340 64" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="10" width="60" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="36.0" y="28.0" font-size="10">start bits</text>
<rect x="66" y="10" width="150" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="141.0" y="28.0" font-size="10">data bits (8)</text>
<rect x="216" y="10" width="56" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="244.0" y="28.0" font-size="10">parity</text>
<rect x="272" y="10" width="62" height="28" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="303.0" y="28.0" font-size="10">stop bits</text>
<text x="170" y="56" text-anchor="middle" font-size="9">One character on an asynchronous serial line. The start bit goes first.</text>
</g>
</svg>

**Bits per character** = start + data + parity + stop bits

$$\text{characters/s} = \frac{\text{bit rate}}{\text{bits per character}}$$

$$\text{efficiency} = \frac{\text{data bits}}{\text{bits per character}}$$

The stop bit has the opposite value of the start bit. Normally start = 0 and stop = 1.

## Modes of transfer

1. Programmed (program controlled) I/O
2. Interrupt driven (interrupt initiated) I/O
3. Direct memory access (DMA)

| Mode | Ready check | Moves data |
|---|---|---|
| Programmed | CPU asks again and again | CPU |
| Interrupt | Device tells the CPU | CPU |
| DMA | Device tells the DMAC | DMAC |

Programmed I/O suits very simple systems, interrupts suit slow devices, and DMA suits bulk data.

The CPU time wasted is most in programmed I/O, less in interrupt I/O and least in DMA. DMAC is the DMA controller.

## Programmed I/O

The CPU gives a command to the I/O module. The module does the work and sets bits in its **status register**. It does **not** tell the CPU. So the CPU must check the status register again and again (polling), and moves the data only when the status is set.

<svg viewBox="0 0 330 376" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="80" y="8" width="130" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="145.0" y="29.0" font-size="11">Issue read command</text>
<text x="222" y="29" text-anchor="start" font-size="10">CPU → I/O</text>
<polyline points="145,42 145,63" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,63.0 141.0,56.0 149.0,56.0" fill="#1a5fb4"/>
<rect x="80" y="64" width="130" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="145.0" y="85.0" font-size="11">Read status</text>
<text x="222" y="85" text-anchor="start" font-size="10">I/O → CPU</text>
<polyline points="145,98 145,119" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,119.0 141.0,112.0 149.0,112.0" fill="#1a5fb4"/>
<polygon points="145,120.0 197.0,144 145,168.0 93.0,144" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="145" y="148" text-anchor="middle" font-size="11">Status?</text>
<polyline points="197,144 240,144" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="240.0,144.0 233.0,140.0 233.0,148.0" fill="#1a5fb4"/>
<text x="244" y="148" text-anchor="start" font-size="10">error</text>
<polyline points="93,144 52,144 52,81" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="52,81 79,81" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="79.0,81.0 72.0,77.0 72.0,85.0" fill="#1a5fb4"/>
<text x="48" y="116" text-anchor="end" font-size="10">not</text>
<text x="48" y="128" text-anchor="end" font-size="10">ready</text>
<polyline points="145,168 145,189" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,189.0 141.0,182.0 149.0,182.0" fill="#1a5fb4"/>
<text x="151" y="182" text-anchor="start" font-size="10">ready</text>
<rect x="80" y="190" width="130" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="145.0" y="211.0" font-size="11">Read word from I/O</text>
<text x="222" y="211" text-anchor="start" font-size="10">I/O → CPU</text>
<polyline points="145,224 145,245" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,245.0 141.0,238.0 149.0,238.0" fill="#1a5fb4"/>
<rect x="80" y="246" width="130" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="145.0" y="267.0" font-size="11">Write word to memory</text>
<text x="222" y="267" text-anchor="start" font-size="10">CPU → memory</text>
<polyline points="145,280 145,299" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,299.0 141.0,292.0 149.0,292.0" fill="#1a5fb4"/>
<polygon points="145,300.0 192.0,322 145,344.0 98.0,322" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="145" y="326" text-anchor="middle" font-size="11">Done?</text>
<polyline points="98,322 16,322 16,25" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="16,25 79,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="79.0,25.0 72.0,21.0 72.0,29.0" fill="#1a5fb4"/>
<text x="60" y="316" text-anchor="middle" font-size="10">no</text>
<polyline points="145,344 145,360" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="145.0,360.0 141.0,353.0 149.0,353.0" fill="#1a5fb4"/>
<text x="152" y="356" text-anchor="start" font-size="10">yes</text>
<text x="145" y="372" text-anchor="middle" font-size="10">Next instruction</text>
</g>
</svg>

Each device has its own status register with a flag bit (F).

$$T = T_{\text{status check}} + T_{\text{data transfer}}$$

- The status register is read at the speed of the device.
- If its size is not given, the PDF takes **1 byte**.

**Problem:** the CPU wastes much time waiting, because it is fast and the device is slow.

## Interrupt driven I/O

The CPU does other work. When the device is ready, it sends an **interrupt**.

<svg viewBox="0 0 338 296" width="338" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="80" y="14" text-anchor="middle" font-size="12" font-weight="bold">Hardware</text>
<text x="256" y="14" text-anchor="middle" font-size="12" font-weight="bold">Software</text>
<rect x="6" y="24" width="150" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="81" y="41" text-anchor="middle" font-size="10">Device controller</text>
<text x="81" y="55" text-anchor="middle" font-size="10">issues an interrupt</text>
<polyline points="81,64 81,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="81.0,79.0 77.0,72.0 85.0,72.0" fill="#1a5fb4"/>
<rect x="6" y="80" width="150" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="81" y="97" text-anchor="middle" font-size="10">Processor finishes the</text>
<text x="81" y="111" text-anchor="middle" font-size="10">current instruction</text>
<polyline points="81,120 81,135" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="81.0,135.0 77.0,128.0 85.0,128.0" fill="#1a5fb4"/>
<rect x="6" y="136" width="150" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="81" y="153" text-anchor="middle" font-size="10">Processor signals</text>
<text x="81" y="167" text-anchor="middle" font-size="10">acknowledgement</text>
<polyline points="81,176 81,191" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="81.0,191.0 77.0,184.0 85.0,184.0" fill="#1a5fb4"/>
<rect x="6" y="192" width="150" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="81" y="209" text-anchor="middle" font-size="10">Processor pushes PSW</text>
<text x="81" y="223" text-anchor="middle" font-size="10">and PC on the stack</text>
<polyline points="81,232 81,247" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="81.0,247.0 77.0,240.0 85.0,240.0" fill="#1a5fb4"/>
<rect x="6" y="248" width="150" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="81" y="265" text-anchor="middle" font-size="10">Processor loads the</text>
<text x="81" y="279" text-anchor="middle" font-size="10">new PC value</text>
<rect x="182" y="24" width="150" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="257" y="41" text-anchor="middle" font-size="10">Save the rest of the</text>
<text x="257" y="55" text-anchor="middle" font-size="10">process state</text>
<polyline points="257,64 257,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257.0,79.0 253.0,72.0 261.0,72.0" fill="#1a5fb4"/>
<rect x="182" y="80" width="150" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="257" y="104" text-anchor="middle" font-size="10">Process the interrupt</text>
<polyline points="257,120 257,135" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257.0,135.0 253.0,128.0 261.0,128.0" fill="#1a5fb4"/>
<rect x="182" y="136" width="150" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="257" y="153" text-anchor="middle" font-size="10">Restore the</text>
<text x="257" y="167" text-anchor="middle" font-size="10">process state</text>
<polyline points="257,176 257,191" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="257.0,191.0 253.0,184.0 261.0,184.0" fill="#1a5fb4"/>
<rect x="182" y="192" width="150" height="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="257" y="209" text-anchor="middle" font-size="10">Restore the old</text>
<text x="257" y="223" text-anchor="middle" font-size="10">PSW and PC</text>
<polyline points="156,268 169,268 169,44" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="169,44 181,44" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="181.0,44.0 174.0,40.0 174.0,48.0" fill="#1a5fb4"/>
</g>
</svg>

**In short:**

1. The CPU finishes the current instruction.
2. It saves the status of the current process (PSW and PC) on the stack.
3. It loads the PC with the address of the **ISR** and executes the ISR.
4. It takes the saved values from the stack and resumes the old process.

An **ISR** (interrupt service routine) is the routine that services the interrupt. The **vector address** gives the location of the ISR.

$$T = T_{\text{overhead}} + T_{\text{service}}$$

The interrupt overhead is the extra work before the service begins.

> [!IMPORTANT]
> The CPU checks for an interrupt **after it finishes the current instruction**, not in the middle of it. This order was asked in 2009, 2018 and 2025.

### Types of interrupts

| Vectored | Non-vectored |
|---|---|
| The device sends the interrupt signal **and** the vector | The device sends only the interrupt signal |
| The CPU goes to the ISR using the vector | The CPU first runs a default service routine (DSR) to find the ISR |
| Starts faster | Starts slower |

> [!NOTE]
> The PDF gives "software interrupt" as an example of a non-vectored interrupt. Do not learn this as a rule. On many processors a software interrupt instruction carries its own vector number.

| Type | Meaning |
|---|---|
| Maskable | The CPU may accept or reject it. An accepted one may wait (pending) according to priority. |
| Non-maskable | The CPU always accepts it. It has high priority. |
| Internal | Comes from the execution of an instruction. The CPU must solve it before it can complete that instruction. Example: page fault, segmentation fault. |
| External | Comes from a device. Also called a hardware interrupt. |

### Several interrupts at the same time

The CPU serves the device with the highest priority first. There are two ways to find it:

- **Software:** the CPU runs a program that checks the devices in order of priority.
- **Hardware:** serial (**daisy chaining**) or parallel. The PDF says the parallel method is not needed for GATE.

### Daisy chaining

<svg viewBox="0 0 340 162" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="30" y="44" width="58" height="36" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="59.0" y="66.0" font-size="10">Device 1</text>
<polyline points="48,44 48,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="48.0,21.0 52.0,28.0 44.0,28.0" fill="#1a5fb4"/>
<text x="52" y="36" text-anchor="start" font-size="9">VAD1</text>
<polyline points="70,80 70,116" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="88,62 111,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="111.0,62.0 104.0,58.0 104.0,66.0" fill="#1a5fb4"/>
<rect x="112" y="44" width="58" height="36" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="141.0" y="66.0" font-size="10">Device 2</text>
<polyline points="130,44 130,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="130.0,21.0 134.0,28.0 126.0,28.0" fill="#1a5fb4"/>
<text x="134" y="36" text-anchor="start" font-size="9">VAD2</text>
<polyline points="152,80 152,116" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="170,62 193,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="193.0,62.0 186.0,58.0 186.0,66.0" fill="#1a5fb4"/>
<rect x="194" y="44" width="58" height="36" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="223.0" y="66.0" font-size="10">Device 3</text>
<polyline points="212,44 212,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="212.0,21.0 216.0,28.0 208.0,28.0" fill="#1a5fb4"/>
<text x="216" y="36" text-anchor="start" font-size="9">VAD3</text>
<polyline points="234,80 234,116" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="252,62 274,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="274.0,62.0 267.0,58.0 267.0,66.0" fill="#1a5fb4"/>
<text x="278" y="60" text-anchor="start" font-size="9">to next</text>
<text x="278" y="71" text-anchor="start" font-size="9">device</text>
<polyline points="48,20 328,20" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="328,20 328,103" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="328.0,103.0 324.0,96.0 332.0,96.0" fill="#1a5fb4"/>
<text x="190" y="14" text-anchor="middle" font-size="9">data bus: vector address</text>
<polyline points="70,116 236,116" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="236,116 249,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="249.0,116.0 242.0,112.0 242.0,120.0" fill="#1a5fb4"/>
<text x="112" y="111" text-anchor="middle" font-size="9">INTR (request)</text>
<rect x="250" y="104" width="84" height="50" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="292.0" y="133.0" font-size="12">CPU</text>
<polyline points="250,142 14,142 14,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="14,62 29,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="29.0,62.0 22.0,58.0 22.0,66.0" fill="#1a5fb4"/>
<text x="130" y="155" text-anchor="middle" font-size="9">INTA (acknowledge)</text>
</g>
</svg>

1. A device sends a request on the common **INTR** line.
2. The CPU sends the acknowledgement **INTA** to device 1.
3. If device 1 made the request, it keeps INTA and puts its vector address (VAD) on the data bus.
4. If not, it passes INTA to the next device. This goes on until the requesting device is found.

**Device 1, the closest to the CPU on the INTA line, has the highest priority.** The CPU does not poll the devices here.

## Direct memory access (DMA)

Data moves between I/O and memory **without the CPU handling each word**. A special processor, the **DMA controller (DMAC)**, does this. It can generate memory addresses and the control signals for memory and I/O.

<svg viewBox="0 0 340 236" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="60" width="60" height="46" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="36.0" y="87.0" font-size="12">CPU</text>
<rect x="128" y="6" width="84" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="27.0" font-size="12">Memory</text>
<rect x="274" y="60" width="62" height="46" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="305.0" y="87.0" font-size="12">I/O</text>
<text x="305" y="100" text-anchor="middle" font-size="9">device</text>
<polyline points="66,72 274,72" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="170,56.0 170,41" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,41.0 174.0,48.0 166.0,48.0" fill="#1a5fb4"/><polyline points="170,56.0 170,71" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,71.0 166.0,64.0 174.0,64.0" fill="#1a5fb4"/>
<text x="108" y="67" text-anchor="middle" font-size="9">system bus</text>
<circle cx="226" cy="58" r="8" fill="#fff" stroke="#1a5fb4" stroke-width="1.3"/><text x="226" y="62" text-anchor="middle" font-size="10">6</text>
<text x="238" y="54" text-anchor="start" font-size="9">data</text>
<rect x="104" y="140" width="132" height="78" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/>
<text x="170" y="154" text-anchor="middle" font-size="11" font-weight="bold">DMA controller</text>
<rect x="116" y="162" width="108" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="170.0" y="177.0" font-size="10">Starting address</text>
<rect x="116" y="190" width="108" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><text x="170.0" y="205.0" font-size="10">Data count</text>
<polyline points="150,73 150,139" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="150.0,139.0 146.0,132.0 154.0,132.0" fill="#1a5fb4"/>
<circle cx="150" cy="106" r="8" fill="#fff" stroke="#1a5fb4" stroke-width="1.3"/><text x="150" y="110" text-anchor="middle" font-size="10">3</text>
<polyline points="104,172 48,172 48,107" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="48.0,107.0 52.0,114.0 44.0,114.0" fill="#1a5fb4"/>
<circle cx="48" cy="142" r="8" fill="#fff" stroke="#1a5fb4" stroke-width="1.3"/><text x="48" y="146" text-anchor="middle" font-size="10">2</text>
<text x="100" y="168" text-anchor="end" font-size="9">HOLD</text>
<polyline points="20,106 20,204 103,204" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="103.0,204.0 96.0,200.0 96.0,208.0" fill="#1a5fb4"/>
<circle cx="20" cy="150" r="8" fill="#fff" stroke="#1a5fb4" stroke-width="1.3"/><text x="20" y="154" text-anchor="middle" font-size="10">4</text>
<text x="98" y="218" text-anchor="end" font-size="9">HLDA</text>
<polyline points="288,106 288,168 237,168" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="237.0,168.0 244.0,172.0 244.0,164.0" fill="#1a5fb4"/>
<circle cx="288" cy="132" r="8" fill="#fff" stroke="#1a5fb4" stroke-width="1.3"/><text x="288" y="136" text-anchor="middle" font-size="10">1</text>
<text x="254" y="163" text-anchor="start" font-size="9">DMAR</text>
<polyline points="236,204 322,204 322,107" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="322.0,107.0 326.0,114.0 318.0,114.0" fill="#1a5fb4"/>
<circle cx="322" cy="150" r="8" fill="#fff" stroke="#1a5fb4" stroke-width="1.3"/><text x="322" y="154" text-anchor="middle" font-size="10">5</text>
<text x="242" y="218" text-anchor="start" font-size="9">DMA ACK</text>
</g>
</svg>

1. **DMAR:** the device sends a DMA request to the DMAC.
2. **HOLD (or BUSR):** the DMAC asks the CPU for the system bus.
3. The CPU gives the DMAC the **starting address** and the **data count**.
4. **HLDA (or BUSG):** the CPU sends hold acknowledge. The bus now belongs to the DMAC.
5. **DMA ACK:** the DMAC tells the device that it is ready.
6. Data moves between the device and memory on the system bus only.

> [!NOTE]
> The PDF puts the starting address and data count after HOLD. In real systems the CPU normally loads them **before** the transfer, when it starts the I/O operation. HOLD and HLDA then only pass the bus.

- **Starting address:** the memory address where the transfer begins.
- **Data count:** the number of bytes or words to transfer.

After each byte the address goes up by 1 and the count goes down by 1:

| Bytes done | Address | Count |
|:-:|:-:|:-:|
| 0 | 2000 | 100 |
| 1 | 2001 | 99 |
| 2 | 2002 | 98 |
| 99 | 2099 | 1 |
| 100 | 2100 | 0 |

The transfer stops when the count becomes 0.

**An $n$-bit count register** can count up to $2^n$ units in one go (with 0 used for $2^n$). For a larger file:

$$\text{DMA transfers} = \left\lceil \frac{\text{file size}}{2^n \times \text{unit size}} \right\rceil$$

### Modes of DMA

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="4" y="23" text-anchor="start" font-size="10" font-weight="bold">Burst</text>
<rect x="88" y="8" width="40" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="128" y="8" width="150" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="278" y="8" width="50" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<text x="4" y="57" text-anchor="start" font-size="10" font-weight="bold">Cycle stealing</text>
<rect x="88" y="42" width="48" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="136" y="42" width="12" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="148" y="42" width="48" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="196" y="42" width="12" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="208" y="42" width="48" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="256" y="42" width="12" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="268" y="42" width="48" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="316" y="42" width="12" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<text x="4" y="91" text-anchor="start" font-size="10" font-weight="bold">Interleaving</text>
<rect x="88" y="76" width="50" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="138" y="76" width="30" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="168" y="76" width="60" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="228" y="76" width="24" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="252" y="76" width="50" height="22" fill="#fff3cd" stroke="#111" stroke-width="1"/>
<rect x="302" y="76" width="26" height="22" fill="#9dc3f0" stroke="#111" stroke-width="1"/>
<rect x="20" y="112" width="16" height="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="42" y="122" text-anchor="start" font-size="10">CPU uses the bus</text>
<rect x="150" y="112" width="16" height="12" fill="#9dc3f0" stroke="#111" stroke-width="1.5"/>
<text x="172" y="122" text-anchor="start" font-size="10">DMA uses the bus</text>
<text x="170" y="142" text-anchor="middle" font-size="9">Interleaving: DMA works only when the CPU does not need the bus</text>
</g>
</svg>

- **Burst mode:** a whole block is sent at once, then the CPU gets the bus back. The CPU is blocked for the whole burst.
- **Cycle stealing mode:** while the device prepares a word, the CPU has the bus. When the word is ready, the DMAC takes the bus for **1 cycle** and sends only that word. The CPU is blocked for that cycle.
- **Interleaving (transparent) mode:** the DMAC gets the bus only when the CPU is busy inside and does not need it. The CPU is **0%** blocked.

### Percentage of time the CPU is blocked

$T_P$ is the time the device needs to prepare the data. $T_T$ is the time to move it to memory.

$$\%\text{ blocked} = \frac{T_T}{T_P + T_T} \times 100$$

$$\%\text{ busy} = \frac{T_P}{T_P + T_T} \times 100$$

Busy means that the CPU can do its own work.

> [!WARNING]
> This formula assumes that the device does **not** prepare the next data during the transfer. If it keeps preparing (a disk keeps rotating), one word leaves every $T_P$, and the blocked part is $T_T/T_P$. GATE CSE 2005 is of this kind. Read which case the question describes.

### Data rate with cycle stealing

If a fraction $x$ of the cycles of an $f$ Hz processor is stolen and each stolen cycle moves $b$ bits:

$$\text{rate} = f \times x \times b \text{ bits/s}$$

## Extra (not in PDF)

**When can the CPU give the bus?** An interrupt waits for the end of the **instruction**. A DMA request waits only for the end of the current **bus (machine) cycle**, because the CPU state need not be saved.

**DMA still uses one interrupt.** The CPU sets up the DMAC, does other work, and gets an interrupt when the count is 0. So a block needs one interrupt, not one per word.

**CPU time for regular events.** If something happens $r$ times per second and costs $t$ seconds each time, it uses the fraction $r \times t$ of the CPU. For polling, $r$ is the polling rate, even when there is no data. For interrupts, $r$ is the event rate.

**Nested interrupts.** An ISR usually runs with the same and lower priorities masked. A higher priority interrupt may still stop it.

**Synchronous and asynchronous I/O (calls of a process).** In synchronous I/O the process waits until the I/O is complete. In asynchronous I/O it continues. An ISR runs at completion in both. This is not the same as synchronous and asynchronous data transfer above.

**Handshaking.** Asynchronous devices without a common clock can use two control lines: "data valid" from the sender and "data accepted" from the receiver.

## Solved examples

### Example 1 (easy): cycle stealing rate

**Question:** A 10 MHz processor gives 2% of its cycles to a DMA controller, which moves 4 bytes in each stolen cycle. Find the data rate in bits per second.

**Solution:** Stolen cycles per second: $10^7 \times 0.02 = 2 \times 10^5$. Each moves 32 bits.

$$2 \times 10^5 \times 32 = 6.4 \times 10^6 \text{ bits/s}$$

### Example 2 (medium): interrupt or DMA?

**Question:** A device sends 20,000 bytes per second. (a) With interrupt driven I/O, one interrupt moves 4 bytes and costs 8 µs of CPU time. (b) With DMA, a block of 4,000 bytes is moved and the CPU spends 50 µs per block for set-up and the final interrupt. Find the percentage of CPU time used in each case. Ignore stolen bus cycles.

**Solution:**

(a) Interrupts per second: $20000/4 = 5000$. Time: $5000 \times 8\,\mu s = 40$ ms per second = **4%**.

(b) Blocks per second: $20000/4000 = 5$. Time: $5 \times 50\,\mu s = 250\,\mu s$ per second = **0.025%**.

### Example 3 (GATE level): percentage blocked, both cases

**Question:** A device produces $8 \times 10^6$ bytes per second and is connected to a 32-bit bus in cycle stealing mode. A memory cycle takes 100 ns. Find the percentage of time the CPU is blocked if the device (a) stops preparing data during a transfer, (b) prepares data all the time.

**Solution:** One word is 4 bytes: $T_P = 4/(8 \times 10^6) = 500$ ns. $T_T = 100$ ns.

(a) $\dfrac{100}{500 + 100} = 16.67\%$

(b) $\dfrac{100}{500} = 20\%$

### Example 4 (GATE level): program loop against DMA

**Question:** An ISR moves 1000 bytes with a loop. Two instructions initialise it (1 cycle each). Each pass has one load and one store (3 cycles each) and three other instructions (1 cycle each). A DMA controller needs 30 cycles for set-up and 2 cycles per byte. Find the speedup of DMA.

**Solution:**

Program: $2 + 1000 \times (3 + 3 + 3) = 9002$ cycles.

DMA: $30 + 1000 \times 2 = 2030$ cycles.

Speedup: $9002/2030 =$ **4.43**

## Background: magnetic disk (outside the 2027 COA syllabus)

> [!NOTE]
> The 2027 COA syllabus has no secondary storage, but disk numericals still come: 2024 (both sets), 2025 and 2026. Disk scheduling belongs to Operating System, topic 08.06.

### Structure

<svg viewBox="0 0 330 188" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<ellipse cx="110" cy="22" rx="88" ry="16" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
<ellipse cx="110" cy="22" rx="52" ry="9" fill="none" stroke="#b45309" stroke-width="2"/>
<polyline points="270,18 160,18" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="154" y="14" width="10" height="7" fill="#111" stroke="#111" stroke-width="1.5"/>
<ellipse cx="110" cy="76" rx="88" ry="16" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
<ellipse cx="110" cy="76" rx="52" ry="9" fill="none" stroke="#b45309" stroke-width="2"/>
<polyline points="270,72 160,72" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="154" y="68" width="10" height="7" fill="#111" stroke="#111" stroke-width="1.5"/>
<ellipse cx="110" cy="130" rx="88" ry="16" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
<ellipse cx="110" cy="130" rx="52" ry="9" fill="none" stroke="#b45309" stroke-width="2"/>
<polyline points="270,126 160,126" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="154" y="122" width="10" height="7" fill="#111" stroke="#111" stroke-width="1.5"/>
<line x1="110" y1="4" x2="110" y2="164" stroke="#1a5fb4" stroke-width="4"/>
<rect x="270" y="8" width="22" height="140" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<line x1="58" y1="22" x2="58" y2="130" stroke="#b45309" stroke-width="1.3" stroke-dasharray="4 3"/>
<line x1="162" y1="22" x2="162" y2="130" stroke="#b45309" stroke-width="1.3" stroke-dasharray="4 3"/>
<text x="110" y="180" text-anchor="middle" font-size="10">spindle</text>
<text x="281" y="164" text-anchor="middle" font-size="10">arm assembly</text>
<text x="218" y="14" text-anchor="middle" font-size="10">arm</text>
<text x="196" y="58" text-anchor="middle" font-size="9">read/write head</text>
<polyline points="182,61 164,69" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="4" y="52" text-anchor="start" font-size="10">cylinder</text>
<polyline points="44,54 57,60" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="6" y="112" text-anchor="start" font-size="10">platter</text>
<polyline points="30,114 36,121" fill="none" stroke="#111" stroke-width="1.5"/>
</g>
</svg>

- A platter has two surfaces, and both store data.
- All platters are fixed on one **spindle** and rotate together.
- Each surface has its own **read/write head**. All heads are fixed to one **arm assembly**, so they move together, forwards or backwards.
- Reaching a track is random access. Reaching a sector inside the track is sequential access.

<svg viewBox="0 0 330 184" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<circle cx="90" cy="92" r="80" fill="#fff" stroke="#111" stroke-width="1.2"/>
<circle cx="90" cy="92" r="64" fill="#fff" stroke="#111" stroke-width="1.2"/>
<circle cx="90" cy="92" r="48" fill="#fff3cd" stroke="#111" stroke-width="1.2"/>
<circle cx="90" cy="92" r="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
<circle cx="90" cy="92" r="16" fill="#fff" stroke="#111" stroke-width="1.2"/>
<polyline points="106.0,92.0 170.0,92.0" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="101.3,103.3 146.6,148.6" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="90.0,108.0 90.0,172.0" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="78.7,103.3 33.4,148.6" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="74.0,92.0 10.0,92.0" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="78.7,80.7 33.4,35.4" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="90.0,76.0 90.0,12.0" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="101.3,80.7 146.6,35.4" fill="none" stroke="#b45309" stroke-width="1.5"/>
<path d="M146.6 35.4 A80 80 0 0 1 170.0 92.0 L154.0 92.0 A64 64 0 0 0 135.3 46.7 Z" fill="#9dc3f0" stroke="#111"/>
<path d="M146.6 148.6 A80 80 0 0 1 10.0 92.0 L26.0 92.0 A64 64 0 0 0 135.3 137.3 Z" fill="#cfeedd" stroke="#111"/>
<polyline points="156,62 196,40" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="200" y="44" text-anchor="start" font-size="11">sector</text>
<polyline points="136,84 196,84" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="200" y="88" text-anchor="start" font-size="11">track (one ring)</text>
<polyline points="120,156 196,140" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="200" y="144" text-anchor="start" font-size="11">cluster (consecutive</text>
<text x="200" y="158" text-anchor="start" font-size="11">sectors)</text>
</g>
</svg>

- Surface → tracks → sectors → data (bytes or words).
- A **sector** is the smallest unit that can be read or written at once.
- A **cluster** is a set of consecutive sectors.
- A **cylinder** is the set of all tracks with the same radius. Storing a file cylinder by cylinder saves seek time, because the arm does not move.

$$\text{cylinders} = \text{tracks per surface}$$

### Capacity

$$C = 2 \times P \times T \times S \times B$$

$P$ = platters, $T$ = tracks per surface, $S$ = sectors per track, $B$ = bytes per sector. If the number of surfaces is given, use it in place of $2P$.

**Sector capacity** can be constant or variable. The default is constant, and variable capacity is not asked in GATE. With constant capacity every track holds the same data, so the inner tracks have a higher storage **density**.

### Access time of one sector

**Access time = seek time + rotational delay + transfer time + extra delay**

| Part | Meaning | Value |
|---|---|---|
| Seek time | Move the head to the track | Given |
| Rotational delay | Wait until the sector comes under the head | Half a rotation on average |
| Transfer time | Read or write the sector | Rotation time / sectors per track |
| Extra delay | Controller or other delay | Only if given |

One rotation reads one track. Rotation time $= 60/\text{rpm}$ seconds.

**If the current and target sectors are given**, use the real distance:

$$\text{delay} = \frac{\text{rotation time}}{\text{sectors per track}} \times k$$

$k$ is the number of sectors that must pass under the head.

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<circle cx="80" cy="76" r="66" fill="#fff" stroke="#111" stroke-width="1.4"/>
<circle cx="80" cy="76" r="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
<polyline points="80.0,36.0 80.0,10.0" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="96.4" y="29.6" text-anchor="middle" font-size="11">1</text>
<polyline points="103.5,43.6 118.8,22.6" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="122.9" y="48.8" text-anchor="middle" font-size="11">2</text>
<polyline points="118.0,63.6 142.8,55.6" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="133.0" y="80.0" text-anchor="middle" font-size="11">3</text>
<polyline points="118.0,88.4 142.8,96.4" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="122.9" y="111.2" text-anchor="middle" font-size="11">4</text>
<polyline points="103.5,108.4 118.8,129.4" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="96.4" y="130.4" text-anchor="middle" font-size="11">5</text>
<polyline points="80.0,116.0 80.0,142.0" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="63.6" y="130.4" text-anchor="middle" font-size="11">6</text>
<polyline points="56.5,108.4 41.2,129.4" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="37.1" y="111.2" text-anchor="middle" font-size="11">7</text>
<polyline points="42.0,88.4 17.2,96.4" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="27.0" y="80.0" text-anchor="middle" font-size="11">8</text>
<polyline points="42.0,63.6 17.2,55.6" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="37.1" y="48.8" text-anchor="middle" font-size="11">9</text>
<polyline points="56.5,43.6 41.2,22.6" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="63.6" y="29.6" text-anchor="middle" font-size="11">10</text>
<polyline points="102,20 170,20" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="174" y="24" text-anchor="start" font-size="10">head is at the start of sector 1</text>
<text x="174" y="60" text-anchor="start" font-size="10">target: sector 8</text>
<text x="174" y="90" text-anchor="start" font-size="10">7 sectors must pass</text>
</g>
</svg>

Example: 10 sectors per track and 30 ms per rotation. The head is at the start of sector 1 and sector 8 is needed, so 7 sectors must pass: $7 \times 30/10 = 21$ ms.

### Many sectors

| Access | Time for $P$ sectors |
|---|---|
| Sequential (same track) | seek + rotational delay + $P$ × transfer |
| Random | $P$ × (seek + rotational delay + transfer) |

### Disk addressing

A sector address is the triple ⟨cylinder, surface, sector⟩ $= \langle D, S, T \rangle$. All start from 0.

$$n = D \times N_D + S \times N_P + T$$

$n$ = sector number. $N_D$ = sectors per cylinder = surfaces × sectors per track. $N_P$ = sectors per track.

**Back from a sector number $n$:**

$$D = \left\lfloor \frac{n}{N_D} \right\rfloor \quad S = \left\lfloor \frac{n \bmod N_D}{N_P} \right\rfloor$$

$$T = (n \bmod N_D) \bmod N_P$$

Example: 3 platters (6 surfaces), 4 tracks per surface, 8 sectors per track.

| Addresses | Numbers |
|---|:-:|
| ⟨0,0,0⟩ to ⟨0,0,7⟩ | 0 to 7 |
| ⟨0,1,0⟩ to ⟨0,1,7⟩ | 8 to 15 |
| ⟨0,5,0⟩ to ⟨0,5,7⟩ | 40 to 47 |
| ⟨1,0,0⟩ to ⟨1,0,7⟩ | 48 to 55 |
| ⟨1,5,0⟩ to ⟨1,5,7⟩ | 88 to 95 |

The surface changes before the cylinder, because changing the head needs no arm movement.

## Questions from the PDF, with solutions

Every question of this chapter is here, in the PDF's order. Questions 1 to 9 are about the disk (Background). Questions 10 to 21 are about I/O. Page numbers are PDF page numbers (the printed number is one more).

**Question 1** · PDF p. 217 · Practice Q1

Consider a disk with the following parameters.

- Number of platters = 64
- Number of tracks per surface = 1024
- Number of sectors per track = 128
- Capacity of the sector = 256 bytes

Find the capacity of the disk and the number of bits required for addressing the disk.

<details>
<summary><b>Show solution</b></summary>

Sectors: $2 \times 64 \times 1024 \times 128 = 2^{1+6+10+7} = 2^{24}$.

Capacity: $2^{24} \times 2^8 = 2^{32}$ bytes $=$ **4 GB**

Each sector needs its own number: $\log_2 2^{24} =$ **24 bits**

</details>

---

**Question 2** · PDF p. 218 · Practice Q2

Consider a disk with 64 surfaces, 4K tracks per surface and 2K sectors per track. A sector contains 1024 bytes of data. The seek time of the disk is 12 ms and the rotational speed is 6000 rpm (revolutions per minute). Calculate the disk access time and the disk transfer rate.

<details>
<summary><b>Show solution</b></summary>

Rotation time: $60000/6000 = 10$ ms.

Rotational delay: $10/2 = 5$ ms. Transfer of one sector: $10/2\text{K} \approx 0.005$ ms.

Access time: $12 + 5 + 0.005 =$ **17.005 ms**

One rotation reads one track: $2\text{K} \times 1024 = 2$ MB in 10 ms.

Transfer rate: $2\text{ MB}/10\text{ ms} =$ **200 MB/s**

</details>

---

**Question 3** · PDF p. 219 · Practice Q3

Consider a hard disk with a rotational speed of 3200 rpm. The average latency of the disk is 8.4 milliseconds. A 1 MB file is stored in the hard disk. The hard disk contains 16 platters. Each surface contains 64 tracks. Each track contains 128 sectors. Each sector holds 64 B of data. What is the percentage of the disk occupied by the file and the disk data transfer rate (bandwidth), respectively?

- (**a**) 4.75%, 13.98 MBPS
- (**b**) 6.25%, 15 MBPS
- (**c**) 5%, 16 MBPS
- (**d**) 6.25%, 13.98 MBPS

<details>
<summary><b>Show solution</b></summary>

Capacity: $16 \times 2 \times 64 \times 128 \times 64 = 2^{24}$ B $= 16$ MB. File: $1/16 = 6.25\%$.

The PDF takes the rate of all 32 surfaces together:

$32 \times 128 \times 64$ bytes in one rotation of $60/3200$ s

$= 32 \times 128 \times 64 \times 3200/60 = 13981013$ B/s $= 13.98$ MB/s

**Answer: (d) 6.25%, 13.98 MBPS**

Two points to notice:

- This assumes that all 32 heads transfer at the same time. With one head at a time, which is the usual assumption, the rate would be 0.437 MB/s.
- The latency of 8.4 ms is not needed. It also does not agree with 3200 rpm, which gives half a rotation = 9.375 ms.

</details>

---

**Question 4** · PDF p. 220 · GATE CSE 2007 (1 mark)

Consider a disk pack with 16 surfaces, 128 tracks per surface and 256 sectors per track. 512 bytes of data are stored in a bit serial manner in a sector. The capacity of the disk pack and the number of bits required to specify a particular sector in the disk are respectively:

- (**a**) 256 Mbyte, 19 bits
- (**b**) 256 Mbyte, 28 bits
- (**c**) 512 Mbyte, 20 bits
- (**d**) 64 Gbyte, 28 bits

<details>
<summary><b>Show solution</b></summary>

Sectors: $2^4 \times 2^7 \times 2^8 = 2^{19}$, so 19 bits.

Capacity: $2^{19} \times 2^9 = 2^{28}$ B $= 256$ MB.

**Answer: (a).** 28 bits would address a byte, not a sector.

</details>

---

**Question 5** · PDF p. 222 · GATE CSE 2015 Set 1 (2 marks)

Consider a disk pack with a seek time of 4 milliseconds and rotational speed of 10000 rotations per minute (RPM). It has 600 sectors per track and each sector can store 512 bytes of data. Consider a file stored in the disk. The file contains 2000 sectors. Assume that every sector access necessitates a seek, and the average rotational latency for accessing each sector is half of the time for one complete rotation. The total time (in milliseconds) needed to read the entire file is ______.

- (**a**) 14020
- (**b**) 14000
- (**c**) 25030
- (**d**) 15000

<details>
<summary><b>Show solution</b></summary>

Rotation: $60000/10000 = 6$ ms. Rotational delay: 3 ms. Transfer: $6/600 = 0.01$ ms.

One sector: $4 + 3 + 0.01 = 7.01$ ms

File: $2000 \times 7.01 = 14020$ ms

**Answer: (a) 14020.** The original question had no options; you had to type the number.

</details>

---

**Question 6** · PDF p. 225–226 · Practice Q4

Consider a disk with the following parameters.

- Number of platters = 6
- Number of recording surfaces per platter = 2
- Number of tracks per surface = 32
- Number of sectors per track = 32

The address of a sector is given as a triple ⟨D, S, T⟩, where D is the cylinder number, S is the surface number and T is the sector number. The 0th sector is ⟨0, 0, 0⟩, the 1st sector is ⟨0, 0, 1⟩, and so on. The address ⟨12, 8, 20⟩ corresponds to which sector number?

<details>
<summary><b>Show solution</b></summary>

Surfaces: 12. Sectors per track $N_P = 32$. Sectors per cylinder $N_D = 12 \times 32 = 384$.

$12 \times 384 + 8 \times 32 + 20 = 4608 + 256 + 20 =$ **4884**

</details>

---

**Question 7** · PDF p. 226 · Practice Q5

For the disk of the previous question (6 platters, 2 surfaces per platter, 32 tracks per surface, 32 sectors per track), the sequence number of a sector is 4250. What is its address in the format ⟨D, S, T⟩?

<details>
<summary><b>Show solution</b></summary>

$N_D = 384$, $N_P = 32$.

$D = \lfloor 4250/384 \rfloor = 11$, remainder $4250 - 4224 = 26$

$S = \lfloor 26/32 \rfloor = 0$ and $T = 26$

**Answer: ⟨11, 0, 26⟩**

The PDF refers to "Q3" and writes 3250 in two lines. It means Q4 and 4250.

</details>

---

**Question 8** · PDF p. 227 · GATE CSE 2009 (2 marks)

A hard disk has 63 sectors per track, 10 platters each with 2 recording surfaces and 1000 cylinders. The address of a sector is given as a triple ⟨c, h, s⟩, where c is the cylinder number, h is the surface number and s is the sector number. Thus, the 0th sector is addressed as ⟨0, 0, 0⟩, the 1st sector as ⟨0, 0, 1⟩, and so on. The address ⟨400, 16, 29⟩ corresponds to sector number:

- (**a**) 505035
- (**b**) 505036
- (**c**) 505037
- (**d**) 505038

<details>
<summary><b>Show solution</b></summary>

Surfaces: 20. Sectors per cylinder: $20 \times 63 = 1260$.

$400 \times 1260 + 16 \times 63 + 29 = 504000 + 1008 + 29 = 505037$

**Answer: (c) 505037.** The address ⟨400, 16, 29⟩ is missing in the PDF. It is taken from the original paper.

</details>

---

**Question 9** · PDF p. 227 · GATE CSE 2013 (2 marks)

Consider a hard disk with 16 recording surfaces (0–15) having 16384 cylinders (0–16383) and each cylinder contains 64 sectors (0–63). Data storage capacity in each sector is 512 bytes. Data are organised cylinder-wise and the addressing format is ⟨cylinder no., surface no., sector no.⟩. A file of size 42797 KB is stored in the disk and the starting disk location of the file is ⟨1200, 9, 40⟩. What is the cylinder number of the last sector of the file, if it is stored in a contiguous manner?

- (**a**) 1281
- (**b**) 1282
- (**c**) 1283
- (**d**) 1284

<details>
<summary><b>Show solution</b></summary>

Take 64 sectors on each track. Sectors per cylinder: $16 \times 64 = 1024$.

File: $42797 \times 2 = 85594$ sectors.

The file starts at sector $9 \times 64 + 40 = 616$ of cylinder 1200.

The last sector is $616 + 85594 - 1 = 86209$ places after the start of cylinder 1200.

$\lfloor 86209/1024 \rfloor = 84$, so cylinder $1200 + 84 = 1284$.

**Answer: (d) 1284.** The address format and the starting location are missing in the PDF. They are taken from the original paper.

</details>

---

**Question 10** · PDF p. 231–232 · Practice Q6

How many 8-bit characters can be transmitted per second over a 14400 baud serial communication link using a parity synchronous mode of transmission with 2 start bits, 8 data bits, 1 stop bit and 1 parity bit?

<details>
<summary><b>Show solution</b></summary>

Bits per character: $2 + 8 + 1 + 1 = 12$.

$14400/12 =$ **1200 characters per second**

The question says "synchronous", but start and stop bits belong to **asynchronous** transmission. The calculation is the same.

</details>

---

**Question 11** · PDF p. 232 · Practice Q7

An asynchronous serial communication uses 8 character bits, 2 parity bits, 2 stop bits and 2 start bits. To get a rate of 800 characters per second, what is the minimum transfer rate?

- (**a**) 1400 bits per sec
- (**b**) 1400 bytes per sec
- (**c**) 11200 bytes per sec
- (**d**) 6400 bits per sec

<details>
<summary><b>Show solution</b></summary>

Bits per character: $8 + 2 + 2 + 2 = 14$.

$800 \times 14 = 11200$ bits/s $= 11200/8 = 1400$ bytes/s

**Answer: (b) 1400 bytes per sec.** Check the unit: 11200 is in bits, so (c) is wrong. (d) counts only the data bits.

</details>

---

**Question 12** · PDF p. 233 · Practice Q8

A parity synchronous mode sends an 8-bit character along with 2 stop bits, 1 parity bit and 2 start bits. What is the efficiency of the transmission line?

- (**a**) 61.53%
- (**b**) 66.66%
- (**c**) 62.50%
- (**d**) None of these

<details>
<summary><b>Show solution</b></summary>

Total bits: $2 + 8 + 1 + 2 = 13$. Data bits: 8.

$8/13 = 61.538\%$

**Answer: (a) 61.53%**

</details>

---

**Question 13** · PDF p. 234 · GATE CSE 2018 (1 mark)

The following are some events that occur after a device controller issues an interrupt while process L is under execution.

- (P) The processor pushes the process status of L onto the control stack.
- (Q) The processor finishes the execution of the current instruction.
- (R) The processor executes the interrupt service routine.
- (S) The processor pops the process status of L from the control stack.
- (T) The processor loads the new PC value based on the interrupt.

Which one of the following is the correct order in which the events above occur?

- (**a**) QPTRS
- (**b**) PTRSQ
- (**c**) TRPQS
- (**d**) QTPRS

<details>
<summary><b>Show solution</b></summary>

Finish the instruction (Q), save the status (P), load the new PC (T), run the ISR (R), restore the status (S).

**Answer: (a) QPTRS.** In (d) the new PC is loaded before the old status is saved, so the old PC would be lost.

</details>

---

**Question 14** · PDF p. 235 · Practice Q9

Consider a device which operates in the program controlled mode of I/O at 100 KBPS (kilobytes per second). The data transfer is 40 bytes from I/O. The size of the status register is 4 bytes. The total time needed to perform the data transfer is ______ µs.

<details>
<summary><b>Show solution</b></summary>

One byte: $1/(100 \times 10^3)$ s $= 10$ µs.

Status check: $4 \times 10 = 40$ µs. Data: $40 \times 10 = 400$ µs.

Total: **440 µs**

</details>

---

**Question 15** · PDF p. 238–239 · Practice Q10

A processor takes 10 cycles to service an interrupt. The CPU runs at a 20 MHz clock rate and the interrupt overhead is 0.07 microseconds. The total time the CPU spends for the interrupt service is ______ microseconds.

<details>
<summary><b>Show solution</b></summary>

Cycle time: $1/20$ µs $= 0.05$ µs. Service: $10 \times 0.05 = 0.5$ µs.

Total: $0.07 + 0.5 =$ **0.57 µs**

</details>

---

**Question 16** · PDF p. 239–240 · Practice Q11

Consider a CPU which takes 0.50 microseconds as interrupt overhead time when a device interrupts it. An I/O device has a bandwidth of 40 KBPS.

1. Calculate the total time in programmed I/O for a 14-byte data transfer.
2. Calculate the total time required in interrupt I/O for a 14-byte data transfer.
3. What is the performance gain of interrupt driven I/O over programmed I/O?

<details>
<summary><b>Show solution</b></summary>

One byte: $1/(40 \times 10^3)$ s $= 25$ µs.

1. The status register size is not given, so take 1 byte: $25 + 14 \times 25 =$ **375 µs**
2. $0.50 + 14 \times 25 =$ **350.5 µs**
3. $375/350.5 =$ **1.07**

</details>

---

**Question 17** · PDF p. 242 · GATE CSE 2005 (2 marks)

Consider a disk drive with the following specifications:

16 surfaces, 512 tracks/surface, 512 sectors/track, 1 KB/sector, rotation speed 3000 rpm.

The disk is operated in cycle stealing mode whereby whenever one 4 byte word is ready it is sent to memory; similarly, for writing, the disk interface reads a 4 byte word from the memory in each DMA cycle. Memory cycle time is 40 nsec. The maximum percentage of time that the CPU gets blocked during DMA operation is:

- (**a**) 10
- (**b**) 25
- (**c**) 40
- (**d**) 50

<details>
<summary><b>Show solution</b></summary>

Rotation: $60/3000 = 20$ ms. One track: $512 \times 1\text{ KB} = 2^{19}$ bytes.

Time to read 4 bytes: $\dfrac{20\text{ ms} \times 4}{2^{19}} = 152.6$ ns

The disk keeps rotating during the transfer, so a word is ready every 152.6 ns and each word blocks the CPU for 40 ns:

$40/152.6 = 26.2\%$, closest to 25%

**Answer: (b) 25**

The formula $T_T/(T_P+T_T)$ would give 20.8%. Its closest option is still 25. The PDF prints "one byte word"; the word is 4 bytes.

</details>

---

**Question 18** · PDF p. 243 · Practice Q12

Assume a DMA controller that supports a 6-bit count register. It is interfaced with a 32-bit CPU. A file of 1 KB needs to be transferred to main memory using cycle stealing mode. How many DMA cycles are required to complete the transmission?

- (**a**) 2
- (**b**) 8
- (**c**) 6
- (**d**) 4

<details>
<summary><b>Show solution</b></summary>

A 6-bit count allows $2^6 = 64$ words in one go. A word is 32 bits = 4 bytes.

One DMA cycle: $64 \times 4 = 256$ bytes. File: $1024/256 = 4$

**Answer: (d) 4**

Here one "DMA cycle" means one full use of the count register, not one bus cycle.

</details>

---

**Question 19** · PDF p. 243–244 · Practice Q13

Consider a 256 KBPS I/O device interfaced with a 32-bit CPU using a DMA module. Data is not transferred to main memory until 64 words of data are available in the buffer. The machine cycle time is 2 µs. How much time will the DMA take to transfer a 128 KB file to main memory? ______ (in milliseconds)

<details>
<summary><b>Show solution</b></summary>

File: $128\text{ KB}/4\text{ B} = 2^{15}$ words. Buffer fills: $2^{15}/2^6 = 2^9 = 512$.

The PDF takes one machine cycle for each buffer of 64 words:

$512 \times 2 = 1024$ µs $=$ **1.024 ms**

> [!WARNING]
> This is not the usual method. A 32-bit bus moves one word in a machine cycle, and the PDF itself uses one word per cycle in Q14 and Q15. With that method the answer is $2^{15} \times 2$ µs = 65.536 ms. Both values leave out the time the device needs to produce the data.

</details>

---

**Question 20** · PDF p. 244 · Practice Q14

Consider a 10 KBPS I/O device interfaced to a 32-bit CPU in the cycle stealing mode of DMA. Whenever 16 words of data are available in the buffer, they are transferred to main memory. The machine cycle time is 100 µs. What proportion of the CPU time is consumed in this operation?

- (**a**) 20%
- (**b**) 25%
- (**c**) 80%
- (**d**) 75%

<details>
<summary><b>Show solution</b></summary>

Data: $16 \times 4 = 64$ bytes.

Preparation: $64/(10 \times 10^3)$ s $= 6.4$ ms

Transfer, one word per cycle: $16 \times 100$ µs $= 1.6$ ms

$1.6/(6.4 + 1.6) = 20\%$

**Answer: (a) 20%.** Option (b), 25%, is $1.6/6.4$. It would be correct if the device kept preparing data during the transfer.

</details>

---

**Question 21** · PDF p. 245 · Practice Q15

Consider a 16 KBPS I/O device interfaced to a 64-bit CPU using a DMA interface in cycle stealing mode. The DMA contains a 4-bit count register. The machine cycle is 2 ms. What are the percentages of blocked time and busy time of the CPU respectively?

- (**a**) 70%, 30%
- (**b**) 75%, 25%
- (**c**) 80%, 20%
- (**d**) 90%, 10%

<details>
<summary><b>Show solution</b></summary>

A 4-bit count allows $2^4 = 16$ words. A word is 8 bytes, so the buffer has 128 bytes.

Preparation: $128/(16 \times 10^3)$ s $= 8$ ms

Transfer: $16 \times 2 = 32$ ms

Blocked: $32/40 = 80\%$. Busy: $8/40 = 20\%$.

**Answer: (c) 80%, 20%**

</details>


## Common traps

- The CPU finishes the current instruction **before** it saves the state.
- In daisy chaining the CPU does not poll. The hardware chain finds the device.
- The CPU and the DMA controller are never bus masters at the same time.
- Count all bits of a frame (start, data, parity, stop) for the character rate, but only the data bits for the efficiency.
- KB/s and kb/s differ by a factor of 8. In data **rates** take K = 1000, in **sizes** take K = 1024, unless the numbers suggest otherwise.
- Programmed I/O wastes CPU time even when no data comes.
- A disk address uses **surfaces**, not platters.

## How GATE asks it

All 15 questions on this topic from 2007 to 2026, and 13 disk questions, are on the COA **PYQs** page (03.08).

| Pattern | Seen in |
|---|---|
| Order of steps, when an interrupt is checked | 2009, 2018, 2025 Set 1 |
| True or false on vectored, daisy chain, polling, DMA | 2020, 2024 Set 1, 2026 Set 2 |
| Which device or mode is best | 2011, 2022 |
| Cycle stealing data rate | 2021 Set 2, 2024 Set 2 |
| Count register and number of transfers | 2016 Set 1 |
| Program loop against DMA | 2011 |
| Polling against interrupt | 2023 |
| Exceptions, synchronous and asynchronous I/O | 2008 |
| Disk (Background) | 2007 to 2026, 13 questions |

## Summary

- An interface is needed for differences in nature, speed and format, and for control.
- Memory mapped I/O uses memory addresses. Isolated I/O uses separate control signals.
- Programmed I/O: the CPU polls. Interrupt I/O: the device informs the CPU. DMA: the DMAC moves the data.
- Interrupt: finish the instruction, save PSW and PC, load the ISR address, serve, restore.
- DMA: DMAR, HOLD, HLDA, DMA ACK, transfer until the count is 0.
- Burst blocks the CPU for a block, cycle stealing for one cycle per word, interleaving not at all.
