---
title: Memory Interfacing and Hierarchy
---

This topic has two parts. **Interfacing:** how small memory chips are joined into the memory that the CPU needs. **Hierarchy:** how fast the memory system is when registers, caches, main memory and disk work together.

Cache mapping, replacement and write policies are in topic 03.05.

## A RAM chip and its pins

<svg viewBox="0 0 335 160" width="335" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="110" y="10" width="110" height="140" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="165.0" y="84.0" font-size="13">512 × 8 chip</text>
<text x="68" y="34" text-anchor="end" font-size="11">CS1</text>
<polyline points="73,30 109,30" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,30.0 102.0,26.0 102.0,34.0" fill="#1a5fb4"/>
<text x="68" y="60" text-anchor="end" font-size="11">CS2</text>
<polyline points="73,56 109,56" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,56.0 102.0,52.0 102.0,60.0" fill="#1a5fb4"/>
<text x="68" y="86" text-anchor="end" font-size="11">R</text>
<polyline points="73,82 109,82" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,82.0 102.0,78.0 102.0,86.0" fill="#1a5fb4"/>
<text x="68" y="112" text-anchor="end" font-size="11">W</text>
<polyline points="73,108 109,108" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,108.0 102.0,104.0 102.0,112.0" fill="#1a5fb4"/>
<text x="68" y="138" text-anchor="end" font-size="11">Address (9)</text>
<polyline points="73,134 109,134" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="109.0,134.0 102.0,130.0 102.0,138.0" fill="#1a5fb4"/>
<line x1="48" y1="47" x2="66" y2="47" stroke="#111" stroke-width="1"/>
<polyline points="245.5,80 221,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="221.0,80.0 228.0,84.0 228.0,76.0" fill="#1a5fb4"/><polyline points="245.5,80 270,80" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="270.0,80.0 263.0,76.0 263.0,84.0" fill="#1a5fb4"/>
<text x="245" y="72" text-anchor="middle" font-size="11">8</text>
<text x="275" y="84" text-anchor="start" font-size="11">Data bus</text>
</g>
</svg>

A chip is written as **N × m**: $N$ words (cells) of $m$ bits each. For 512 × 8:

| Quantity | Value |
|---|---|
| Word length $m$ | 8 bits, so 8 data lines |
| Number of words $N$ | 512 |
| Address bits $n = \lceil \log_2 N \rceil$ | 9 |

| Pin | Meaning |
|---|---|
| CS1 | Chip select, active high. Usually driven by a decoder |
| $\overline{\text{CS2}}$ | Second chip select, active low. The chip responds when this input is 0 |
| R | Read, active high |
| W | Write, active high |
| Address | Which word inside the chip |
| Data | Two-way: out for a read, in for a write |

Logic 1 is 5 V and logic 0 is 0 V (ground).

In the PDF, input 0 on $\overline{\text{CS2}}$ selects RAM and input 1 selects ROM. RAM and ROM can then share the same address lines and only one of them responds. When the system has only RAM, $\overline{\text{CS2}}$ of every chip is tied to ground (G = 0), so all chips always work as RAM and CS1 alone decides.

> [!NOTE]
> A chip that is not selected disconnects itself from the data bus (high-impedance state). That is why many chips can share one data bus.

## Number of chips

$$\text{chips} = \frac{\text{required capacity}}{\text{capacity of one chip}}$$

Use the same unit, bits or bytes, above and below. Better still, count rows and columns:

$$\text{chips} = \underbrace{\frac{N_{\text{req}}}{N_{\text{chip}}}}_{\text{rows}} \times \underbrace{\frac{m_{\text{req}}}{m_{\text{chip}}}}_{\text{chips per row}}$$

Round each fraction up if it is not a whole number.

**Address split.** The low bits go to every chip. The high bits go to the decoder, which selects one row.

<svg viewBox="0 0 330 60" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="20" y="8" width="140" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="90.0" y="26.0" font-size="12">high bits: d</text>
<text x="90.0" y="52" text-anchor="middle" font-size="11">to the decoder</text>
<rect x="160" y="8" width="150" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="235.0" y="26.0" font-size="12">low bits: a</text>
<text x="235.0" y="52" text-anchor="middle" font-size="11">to every chip</text>
</g>
</svg>

$$a = \log_2 N_{\text{chip}} \qquad d = \log_2(\text{rows})$$

The decoder has size $d \times 2^d$.

There are two ways to grow a memory, and usually both are used together.

| | Vertical | Horizontal |
|---|---|---|
| What grows | Number of words | Word size |
| Word size | Same | Larger |
| Chips active at a time | One | All |
| Decoder | Needed | Not needed |
| Data bits | All from one chip | A few from each chip, joined |

## Vertical increasing (word size constant)

**Example: 1024 B from 256 B chips.** One word is 1 byte.

- Chips $= 1024/256 = 4$.
- Address $= \log_2 1024 = 10$ bits.
- Each chip has 256 words, so 8 bits go to every chip. The remaining 2 bits go to a 2 × 4 decoder.

<svg viewBox="0 0 345 412" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="8" width="44" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="28.0" y="24.0" font-size="11">A9 A8</text>
<rect x="50" y="8" width="120" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="110.0" y="24.0" font-size="11">A7 ... A0</text>
<text x="180" y="24" text-anchor="start" font-size="11">10-bit address</text>
<polyline points="28,32 28,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="28.0,99.0 24.0,92.0 32.0,92.0" fill="#1a5fb4"/>
<rect x="6" y="100" width="62" height="44" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="37.0" y="126.0" font-size="12">2 × 4</text>
<text x="37" y="158" text-anchor="middle" font-size="11">decoder</text>
<polyline points="110,32 110,376" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="106" y="50" text-anchor="end" font-size="10">8 bits</text>
<rect x="200" y="74" width="76" height="62" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="238.0" y="109.0" font-size="12">256 × 8</text>
<text x="238" y="69" text-anchor="middle" font-size="10">Chip 0: MSBs 00</text>
<text x="204" y="88" text-anchor="start" font-size="9">CS1</text>
<polyline points="110,124 199,124" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,124.0 192.0,120.0 192.0,128.0" fill="#1a5fb4"/>
<polyline points="296.5,105 277,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="277.0,105.0 284.0,109.0 284.0,101.0" fill="#1a5fb4"/><polyline points="296.5,105 316,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="316.0,105.0 309.0,101.0 309.0,109.0" fill="#1a5fb4"/>
<polyline points="68,106 96,106 96,84" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="96,84 199,84" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,84.0 192.0,80.0 192.0,88.0" fill="#1a5fb4"/>
<rect x="200" y="158" width="76" height="62" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="238.0" y="193.0" font-size="12">256 × 8</text>
<text x="238" y="153" text-anchor="middle" font-size="10">Chip 1: MSBs 01</text>
<text x="204" y="172" text-anchor="start" font-size="9">CS1</text>
<polyline points="110,208 199,208" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,208.0 192.0,204.0 192.0,212.0" fill="#1a5fb4"/>
<polyline points="296.5,189 277,189" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="277.0,189.0 284.0,193.0 284.0,185.0" fill="#1a5fb4"/><polyline points="296.5,189 316,189" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="316.0,189.0 309.0,185.0 309.0,193.0" fill="#1a5fb4"/>
<polyline points="68,116 88,116 88,168" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="88,168 199,168" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,168.0 192.0,164.0 192.0,172.0" fill="#1a5fb4"/>
<rect x="200" y="242" width="76" height="62" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="238.0" y="277.0" font-size="12">256 × 8</text>
<text x="238" y="237" text-anchor="middle" font-size="10">Chip 2: MSBs 10</text>
<text x="204" y="256" text-anchor="start" font-size="9">CS1</text>
<polyline points="110,292 199,292" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,292.0 192.0,288.0 192.0,296.0" fill="#1a5fb4"/>
<polyline points="296.5,273 277,273" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="277.0,273.0 284.0,277.0 284.0,269.0" fill="#1a5fb4"/><polyline points="296.5,273 316,273" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="316.0,273.0 309.0,269.0 309.0,277.0" fill="#1a5fb4"/>
<polyline points="68,126 80,126 80,252" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="80,252 199,252" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,252.0 192.0,248.0 192.0,256.0" fill="#1a5fb4"/>
<rect x="200" y="326" width="76" height="62" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="238.0" y="361.0" font-size="12">256 × 8</text>
<text x="238" y="321" text-anchor="middle" font-size="10">Chip 3: MSBs 11</text>
<text x="204" y="340" text-anchor="start" font-size="9">CS1</text>
<polyline points="110,376 199,376" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,376.0 192.0,372.0 192.0,380.0" fill="#1a5fb4"/>
<polyline points="296.5,357 277,357" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="277.0,357.0 284.0,361.0 284.0,353.0" fill="#1a5fb4"/><polyline points="296.5,357 316,357" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="316.0,357.0 309.0,353.0 309.0,361.0" fill="#1a5fb4"/>
<polyline points="68,136 72,136 72,336" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="72,336 199,336" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,336.0 192.0,332.0 192.0,340.0" fill="#1a5fb4"/>
<line x1="318" y1="60" x2="318" y2="386" stroke="#111" stroke-width="3"/>
<text x="318" y="52" text-anchor="middle" font-size="10">Data (8)</text>
<text x="200" y="404" text-anchor="middle" font-size="10">R, W and CS2 = 0 go to every chip</text>

</g>
</svg>

| Two MSBs | Chip selected |
|:-:|---|
| 00 | First (chip 0) |
| 01 | Second (chip 1) |
| 10 | Third (chip 2) |
| 11 | Fourth (chip 3) |

**Reading a word.** Address = 1000101011, R = 1, W = 0, G = 0.

- R = 1 and W = 0: the CPU wants to read. G = 0: the chips work as RAM.
- The two MSBs are 10, so the **third** chip (chip 2) is selected.
- The low 8 bits are 00101011 = 43, so word number 43 of that chip is chosen (counting from 0).
- Its 8 bits are placed on the data bus and the CPU reads them.

> [!WARNING]
> The PDF (p. 15) says that MSBs 10 select the "2nd" chip. Its own list on p. 14 gives 10 to the *third* chip. "2" is only the chip's number when counting starts at 0.

**Example: 64 MB from 128 × 8 chips.** One word is 1 byte, so 64 MB = 64 M words.

$$\text{chips} = \frac{2^{26}}{2^7} = 2^{19} = 512\text{ K chips}$$

The decoder is $19 \times 2^{19}$. The 26-bit address is split into 19 bits for the decoder and 7 bits for each chip.

**With 64 chips** (4 MB from 64K × 8 chips) the picture is the same, only larger. Every chip has an enable line, and one of 64 has to be chosen, so a 6 × 64 decoder is needed:

<svg viewBox="0 0 300 218" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="30" y="10" width="72" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="66.0" y="26.0" font-size="11">6 MSBs</text>
<polyline points="66,34 66,79" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="66.0,79.0 62.0,72.0 70.0,72.0" fill="#1a5fb4"/>
<rect x="30" y="80" width="72" height="60" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="66.0" y="114.0" font-size="12">6 × 64</text>
<text x="66" y="154" text-anchor="middle" font-size="11">decoder</text>
<rect x="200" y="12" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="29.0" font-size="11">Chip 0</text>
<polyline points="102,88 124,88 124,25" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="124,25 199,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,25.0 192.0,21.0 192.0,29.0" fill="#1a5fb4"/>
<rect x="200" y="48" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="65.0" font-size="11">Chip 1</text>
<polyline points="102,99 136,99 136,61" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="136,61 199,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,61.0 192.0,57.0 192.0,65.0" fill="#1a5fb4"/>
<rect x="200" y="84" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="101.0" font-size="11">Chip 2</text>
<polyline points="102,110 148,110 148,97" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="148,97 199,97" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,97.0 192.0,93.0 192.0,101.0" fill="#1a5fb4"/>
<rect x="200" y="148" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="165.0" font-size="11">Chip 62</text>
<polyline points="102,121 136,121 136,161" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="136,161 199,161" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,161.0 192.0,157.0 192.0,165.0" fill="#1a5fb4"/>
<rect x="200" y="184" width="80" height="26" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="201.0" font-size="11">Chip 63</text>
<polyline points="102,132 124,132 124,197" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="124,197 199,197" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="199.0,197.0 192.0,193.0 192.0,201.0" fill="#1a5fb4"/>
<text x="240" y="134" text-anchor="middle" font-size="14">. . .</text>
</g>
</svg>

At any time only one chip is active. All the others stay deactivated.

## Horizontal increasing (word size changes)

**Example: 256 B from 256 × 1 chips.** The required word is 8 bits, but a chip gives only 1 bit.

$$\text{chips} = \frac{256 \times 8}{256 \times 1} = 8$$

<svg viewBox="0 0 345 156" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="10,24 335,24" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="12" y="16" text-anchor="start" font-size="11">Address (8 bits) to every chip</text>
<polyline points="46,24 46,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="46.0,49.0 42.0,42.0 50.0,42.0" fill="#1a5fb4"/>
<rect x="16" y="50" width="60" height="46" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="46.0" y="77.0" font-size="11">256 × 1</text>
<text x="88" y="46" text-anchor="middle" font-size="10">1</text>
<polyline points="46,96 46,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="46.0,129.0 42.0,122.0 50.0,122.0" fill="#1a5fb4"/>
<text x="53" y="116" text-anchor="start" font-size="10">1 bit</text>
<polyline points="126,24 126,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="126.0,49.0 122.0,42.0 130.0,42.0" fill="#1a5fb4"/>
<rect x="96" y="50" width="60" height="46" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="126.0" y="77.0" font-size="11">256 × 1</text>
<text x="168" y="46" text-anchor="middle" font-size="10">2</text>
<polyline points="126,96 126,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="126.0,129.0 122.0,122.0 130.0,122.0" fill="#1a5fb4"/>
<text x="133" y="116" text-anchor="start" font-size="10">1 bit</text>
<polyline points="292,24 292,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="292.0,49.0 288.0,42.0 296.0,42.0" fill="#1a5fb4"/>
<rect x="262" y="50" width="60" height="46" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="292.0" y="77.0" font-size="11">256 × 1</text>
<text x="252" y="46" text-anchor="middle" font-size="10">8</text>
<polyline points="292,96 292,129" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="292.0,129.0 288.0,122.0 296.0,122.0" fill="#1a5fb4"/>
<text x="299" y="116" text-anchor="start" font-size="10">1 bit</text>
<text x="208" y="78" text-anchor="middle" font-size="14">. . . . .</text>
<line x1="10" y1="131" x2="335" y2="131" stroke="#111" stroke-width="3"/>
<text x="172" y="148" text-anchor="middle" font-size="11">Data bus: 8 bits, one from each chip</text>
</g>
</svg>

- Each chip has 256 locations of 1 bit, so the same 8-bit address goes to every chip.
- All 8 chips are activated **at the same time**.
- Each chip gives 1 bit. The 8 bits are concatenated into 1 byte on the data bus.
- CS1, $\overline{\text{CS2}}$, R and W work exactly as before, but they are common to all 8 chips.

In the same way, 128 B needs eight 128 × 1 chips, each with a 7-bit address.

## Vertical + horizontal increasing

Practical memories need both: more words *and* wider words.

**Example: 64 KB from 512 × 1 chips.**

$$\text{chips} = \frac{2^{16} \times 2^3}{2^9} = 2^{10} = 1024$$

1. **Horizontal part.** One chip gives 1 bit, and a byte is needed. So 8 chips stand side by side and form one *horizontal block* of 512 × 8.
2. **Vertical part.** $1024/8 = 2^7 = 128$ such blocks are placed one below the other.
3. **Address.** $7 + 9 = 16$ bits. Check: $2^{16}$ words of 1 byte = 64 KB.

<svg viewBox="0 0 345 268" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="8" width="70" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="41.0" y="24.0" font-size="11">7 bits</text>
<rect x="76" y="8" width="90" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="121.0" y="24.0" font-size="11">9 bits</text>
<text x="174" y="24" text-anchor="start" font-size="11">16-bit address</text>
<polyline points="40,32 40,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="40.0,99.0 36.0,92.0 44.0,92.0" fill="#1a5fb4"/>
<rect x="8" y="100" width="64" height="48" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="40.0" y="128.0" font-size="11">7 × 128</text>
<text x="40" y="162" text-anchor="middle" font-size="11">decoder</text>
<polyline points="120,32 120,244" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="124" y="50" text-anchor="start" font-size="10">to every chip</text>
<rect x="170" y="62" width="100" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="220.0" y="82.0" font-size="11">Block 0</text>
<text x="220" y="58" text-anchor="middle" font-size="9">512 × 8 (8 chips)</text>
<polyline points="72,108 108,108 108,72" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="108,72 169,72" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,72.0 162.0,68.0 162.0,76.0" fill="#1a5fb4"/>
<polyline points="120,84 169,84" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,84.0 162.0,80.0 162.0,88.0" fill="#1a5fb4"/>
<polyline points="289.5,78 271,78" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="271.0,78.0 278.0,82.0 278.0,74.0" fill="#1a5fb4"/><polyline points="289.5,78 308,78" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="308.0,78.0 301.0,74.0 301.0,82.0" fill="#1a5fb4"/>
<rect x="170" y="106" width="100" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="220.0" y="126.0" font-size="11">Block 1</text>
<text x="220" y="102" text-anchor="middle" font-size="9">512 × 8 (8 chips)</text>
<polyline points="72,118 99,118 99,116" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="99,116 169,116" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,116.0 162.0,112.0 162.0,120.0" fill="#1a5fb4"/>
<polyline points="120,128 169,128" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,128.0 162.0,124.0 162.0,132.0" fill="#1a5fb4"/>
<polyline points="289.5,122 271,122" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="271.0,122.0 278.0,126.0 278.0,118.0" fill="#1a5fb4"/><polyline points="289.5,122 308,122" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="308.0,122.0 301.0,118.0 301.0,126.0" fill="#1a5fb4"/>
<rect x="170" y="150" width="100" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="220.0" y="170.0" font-size="11">Block 2</text>
<text x="220" y="146" text-anchor="middle" font-size="9">512 × 8 (8 chips)</text>
<polyline points="72,128 90,128 90,160" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,160 169,160" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,160.0 162.0,156.0 162.0,164.0" fill="#1a5fb4"/>
<polyline points="120,172 169,172" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,172.0 162.0,168.0 162.0,176.0" fill="#1a5fb4"/>
<polyline points="289.5,166 271,166" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="271.0,166.0 278.0,170.0 278.0,162.0" fill="#1a5fb4"/><polyline points="289.5,166 308,166" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="308.0,166.0 301.0,162.0 301.0,170.0" fill="#1a5fb4"/>
<rect x="170" y="222" width="100" height="32" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="220.0" y="242.0" font-size="11">Block 127</text>
<text x="220" y="218" text-anchor="middle" font-size="9">512 × 8 (8 chips)</text>
<polyline points="72,138 81,138 81,232" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="81,232 169,232" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,232.0 162.0,228.0 162.0,236.0" fill="#1a5fb4"/>
<polyline points="120,244 169,244" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,244.0 162.0,240.0 162.0,248.0" fill="#1a5fb4"/>
<polyline points="289.5,238 271,238" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="271.0,238.0 278.0,242.0 278.0,234.0" fill="#1a5fb4"/><polyline points="289.5,238 308,238" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="308.0,238.0 301.0,234.0 301.0,242.0" fill="#1a5fb4"/>
<text x="220" y="200" text-anchor="middle" font-size="14">. . .</text>
<line x1="310" y1="56" x2="310" y2="262" stroke="#111" stroke-width="3"/>
<text x="310" y="48" text-anchor="middle" font-size="10">Data (8)</text>
</g>
</svg>

**How an access works.** The 7 high bits go to a $7 \times 2^7$ decoder, which selects one of the 128 blocks. The 9 low bits go to every chip in the selected block and pick one of its 512 one-bit locations. The 8 chips of that block together put 8 bits on the data bus.

## Memory hierarchy

Memory is essential because it stores the programs and the data that they need. No single technology is large, fast and cheap at the same time, so a computer uses several kinds.

<svg viewBox="0 0 358 132" width="358" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="4" y="20" width="62" height="90" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="35" y="58" text-anchor="middle" font-size="12" font-weight="bold">CPU</text>
<text x="35" y="76" text-anchor="middle" font-size="10">R1 ... Rn</text>
<polyline points="87.5,65 67,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="67.0,65.0 74.0,69.0 74.0,61.0" fill="#1a5fb4"/><polyline points="87.5,65 108,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="108.0,65.0 101.0,61.0 101.0,69.0" fill="#1a5fb4"/>
<text x="88" y="56" text-anchor="middle" font-size="10">word</text>
<rect x="110" y="42" width="50" height="46" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="135.0" y="69.0" font-size="11">Cache</text>
<polyline points="182.5,65 161,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="161.0,65.0 168.0,69.0 168.0,61.0" fill="#1a5fb4"/><polyline points="182.5,65 204,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="204.0,65.0 197.0,61.0 197.0,69.0" fill="#1a5fb4"/>
<text x="183" y="56" text-anchor="middle" font-size="10">block</text>
<rect x="206" y="14" width="54" height="102" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="233.0" y="69.0" font-size="11">Main</text>
<text x="233" y="82" text-anchor="middle" font-size="10">(RAM)</text>
<polyline points="280.5,65 261,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="261.0,65.0 268.0,69.0 268.0,61.0" fill="#1a5fb4"/><polyline points="280.5,65 300,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="300.0,65.0 293.0,61.0 293.0,69.0" fill="#1a5fb4"/>
<text x="281" y="56" text-anchor="middle" font-size="10">page</text>
<rect x="302" y="4" width="52" height="122" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/><text x="328.0" y="69.0" font-size="11">Disk</text>
<text x="328" y="82" text-anchor="middle" font-size="9">(L.A.S.)</text>
</g>
</svg>

Data moves in different units: **words** between CPU and cache, **blocks** between cache and main memory, **pages** between main memory and disk. A process runs from main memory. The secondary memory holds its whole logical address space (L.A.S.).

<svg viewBox="0 0 345 184" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polygon points="90.0,8 90.0,8 111.0,50 69.0,50" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="90" y="40" text-anchor="middle" font-size="11"></text>
<polyline points="101.0,36 186,36" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="190" y="40" text-anchor="start" font-size="11">Level 0: registers, cache</text>
<polygon points="69.0,50 111.0,50 132.0,92 48.0,92" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="90" y="82" text-anchor="middle" font-size="11">Main</text>
<polyline points="122.0,78 186,78" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="190" y="82" text-anchor="start" font-size="11">Level 1: RAM, ROM</text>
<polygon points="48.0,92 132.0,92 153.0,134 27.0,134" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="90" y="124" text-anchor="middle" font-size="11">Secondary</text>
<polyline points="143.0,120 186,120" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="190" y="124" text-anchor="start" font-size="11">Level 2: hard disk</text>
<polygon points="27.0,134 153.0,134 174.0,176 6.0,176" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
<text x="90" y="166" text-anchor="middle" font-size="11">Tertiary</text>
<polyline points="164.0,162 186,162" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="190" y="166" text-anchor="start" font-size="11">Level 3: tape</text>
</g>
</svg>

From level 0 to level 3:

| Property | Change | Remark |
|---|---|---|
| Storage capacity | Increases | |
| Access time | Increases | Internal memory is almost negligible next to tertiary |
| Speed | Decreases | Level 0 is closest to the CPU |
| Frequency of access | Decreases | Level 0 is used most |
| Cost per bit | Decreases | Level 0 is the most expensive |

The design is a compromise between size, cost and speed.

> [!NOTE]
> In this pyramid "level 1" means main memory. From here on, "level 1" (L1) means the memory closest to the CPU in the chain that a question describes, normally the first cache.

## Performance measures

**Average access time** = total time of all memory accesses ÷ number of memory accesses

$$\text{Performance} \propto \frac{1}{\text{access time}}$$

The time of one access has three parts:

**total = hit/miss latency + access time + transfer time**

Hit/miss latency (finding out whether it is a hit) is usually negligible. Transfer time depends on the bandwidth.

**Throughput** of the memory in words per second (WPS), when one access is made at a time:

$$\eta_{\text{memory}} = \frac{1}{T_{\text{avg}}}\text{ WPS}$$

### Hit and miss

- **Hit:** the data is found in the level that is searched.
- **Miss:** it is not found there.

$$H = \text{hit ratio} = \frac{\text{hits}}{\text{hits} + \text{misses}}$$

$$\text{miss ratio} = 1 - H$$

The last level always has the data, so its hit ratio is $H_n = 1$.

## Hierarchical access

<svg viewBox="0 0 350 70" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="4" y="12" width="62" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="35.0" y="33.0" font-size="11">CPU</text>
<text x="35" y="62" text-anchor="middle" font-size="10"></text>
<polyline points="80.0,29 67,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="67.0,29.0 74.0,33.0 74.0,25.0" fill="#1a5fb4"/><polyline points="80.0,29 93,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="93.0,29.0 86.0,25.0 86.0,33.0" fill="#1a5fb4"/>
<rect x="94" y="12" width="62" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="125.0" y="33.0" font-size="11">Level 1</text>
<text x="125" y="62" text-anchor="middle" font-size="10">H1, T1</text>
<polyline points="170.0,29 157,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="157.0,29.0 164.0,33.0 164.0,25.0" fill="#1a5fb4"/><polyline points="170.0,29 183,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="183.0,29.0 176.0,25.0 176.0,33.0" fill="#1a5fb4"/>
<rect x="184" y="12" width="62" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="215.0" y="33.0" font-size="11">Level 2</text>
<text x="215" y="62" text-anchor="middle" font-size="10">H2, T2</text>
<polyline points="260.0,29 247,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="247.0,29.0 254.0,33.0 254.0,25.0" fill="#1a5fb4"/><polyline points="260.0,29 273,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="273.0,29.0 266.0,25.0 266.0,33.0" fill="#1a5fb4"/>
<rect x="274" y="12" width="62" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="305.0" y="33.0" font-size="11">Level n</text>
<text x="305" y="62" text-anchor="middle" font-size="10">Hn = 1, Tn</text>
</g>
</svg>

The CPU always takes data from **level 1 only**. If the data is not in level 1, it is copied from level 2 to level 1. If it is not in level 2 either, it is copied from level 3 to level 2, then from level 2 to level 1. Only then does the CPU read it from level 1.

The levels are searched one after the other. So data found in level 2 costs $T_1 + T_2$, where $T_1$ is the time spent searching level 1.

$$
\begin{aligned}
T_{\text{avg}} ={}& H_1T_1 \\
&+ (1-H_1)H_2\,(T_1+T_2) \\
&+ (1-H_1)(1-H_2)H_3 \\
&\quad \times (T_1+T_2+T_3) \\
&+ \cdots
\end{aligned}
$$

The last term is $(1-H_1)\cdots(1-H_{n-1})\,H_n\,(T_1 + \cdots + T_n)$. Here $H_i$ and $T_i$ are the hit ratio and access time of level $i$, and $T_{\text{avg}}$ is the time to access one word.

**The same thing, shorter.** Every access pays $T_1$, only L1 misses pay $T_2$, and so on:

$$
\begin{aligned}
T_{\text{avg}} &= T_1 + (1-H_1)\,P \\
P &= T_2 + (1-H_2)\,T_3
\end{aligned}
$$

$P$ is the average extra time after a miss in level 1.

**If blocks are copied,** use the block transfer time in place of the word time: a 4-word block at 100 ns per word takes 400 ns.

## Locality of reference

When a program uses an address, it soon uses the same address or a nearby one again. This is **locality of reference**. It is the reason why a small fast memory can answer most requests and why the average access time falls.

| | Temporal (time) | Spatial (space) |
|---|---|---|
| Meaning | The same item is used again soon | Neighbours are used soon |
| Comes from | Loops | Sequential access to adjacent words |
| Used by | LRU replacement | Block size: a miss brings the neighbours too |

## Simultaneous access

<svg viewBox="0 0 340 190" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="10" y="66" width="70" height="40" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="45.0" y="90.0" font-size="12">CPU</text>
<rect x="170" y="6" width="90" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="215.0" y="25.0" font-size="11">L1 memory</text>
<text x="266" y="25" text-anchor="start" font-size="10">H1, T1</text>
<polyline points="80,86 120,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,86 120,21" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,21 169,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,21.0 162.0,17.0 162.0,25.0" fill="#1a5fb4"/>
<rect x="170" y="50" width="90" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="215.0" y="69.0" font-size="11">L2 memory</text>
<text x="266" y="69" text-anchor="start" font-size="10">H2, T2</text>
<polyline points="80,86 120,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,86 120,65" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,65 169,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,65.0 162.0,61.0 162.0,69.0" fill="#1a5fb4"/>
<rect x="170" y="94" width="90" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="215.0" y="113.0" font-size="11">L3 memory</text>
<text x="266" y="113" text-anchor="start" font-size="10">H3, T3</text>
<polyline points="80,86 120,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,86 120,109" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,109 169,109" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,109.0 162.0,105.0 162.0,113.0" fill="#1a5fb4"/>
<rect x="170" y="150" width="90" height="30" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="215.0" y="169.0" font-size="11">Ln memory</text>
<text x="266" y="169" text-anchor="start" font-size="10">Hn = 1, Tn</text>
<polyline points="80,86 120,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,86 120,165" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="120,165 169,165" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="169.0,165.0 162.0,161.0 162.0,169.0" fill="#1a5fb4"/>
<text x="215" y="137" text-anchor="middle" font-size="13">. . .</text>
</g>
</svg>

The CPU is connected directly to **every** level and takes the data from whichever level $L_i$ has it. Nothing is copied from level $n$ to level 1. On a miss in level 1 the CPU goes directly to level 2, then to level 3, and so on. The search time is ignored.

$$
\begin{aligned}
T_{\text{avg}} ={}& H_1T_1 \\
&+ (1-H_1)H_2\,T_2 \\
&+ (1-H_1)(1-H_2)H_3\,T_3 \\
&+ \cdots
\end{aligned}
$$

Again $H_n = 1$.

### Which formula?

| The question says | Use |
|---|---|
| "copied to level 1, then accessed", "hierarchical", "accessed only after a miss" | Hierarchical |
| "simultaneous", "directly", "without copying" | Simultaneous |
| "ignoring the search time" | Simultaneous |
| "a miss takes 50 ns in all" (total time given) | $H\,t_{\text{hit}} + (1-H)\,t_{\text{miss}}$ |
| "miss penalty is 50 ns" (extra time given) | $t_{\text{hit}} + (1-H)\times\text{penalty}$ |

## Cache memory

- Main memory is very slow compared with a modern processor. The cache is a very fast, small memory between the CPU and main memory.
- It reduces the average memory access time and raises the throughput of the system.
- It works because of locality of reference. In other words, the cache is the small fast memory that holds the localities in demand at the moment.
- Compared with main memory it is smaller, faster and costlier per bit.

The CPU and the cache exchange words. The cache and main memory exchange blocks.

**Cache performance depends on:**

1. Cache size: how much main-memory data it can hold
2. Block size: the number of words or bytes in a block, always a power of 2
3. Number of cache levels
4. Mapping technique
5. Replacement policy
6. Update (write) policy

Points 4 to 6 are the subject of topic 03.05.

## Multilevel cache

**Miss penalty** is the time taken to service a miss: the time to bring the data from the next (slower) level. A second or third cache level reduces it, because most L1 misses are answered by L2 instead of the slow main memory.

Suppose that the CPU makes 15 memory references:

<svg viewBox="0 0 350 226" width="350" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="4" y="14" text-anchor="start" font-size="11" font-weight="bold">No cache</text>
<rect x="4" y="20" width="58" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="33.0" y="38.0" font-size="11">CPU</text>
<text x="33" y="62" text-anchor="middle" font-size="10">15 refs</text>
<polyline points="79.0,34 63,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,34.0 70.0,38.0 70.0,30.0" fill="#1a5fb4"/><polyline points="79.0,34 95,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95.0,34.0 88.0,30.0 88.0,38.0" fill="#1a5fb4"/>
<rect x="96" y="20" width="58" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="125.0" y="38.0" font-size="11">Main</text>
<text x="125" y="62" text-anchor="middle" font-size="10">15 accesses</text>
<text x="4" y="92" text-anchor="start" font-size="11" font-weight="bold">One cache</text>
<rect x="4" y="98" width="58" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="33.0" y="116.0" font-size="11">CPU</text>
<text x="33" y="140" text-anchor="middle" font-size="10">15 refs</text>
<polyline points="79.0,112 63,112" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,112.0 70.0,116.0 70.0,108.0" fill="#1a5fb4"/><polyline points="79.0,112 95,112" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95.0,112.0 88.0,108.0 88.0,116.0" fill="#1a5fb4"/>
<rect x="96" y="98" width="58" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="125.0" y="116.0" font-size="11">Cache</text>
<text x="125" y="140" text-anchor="middle" font-size="10">6 misses</text>
<polyline points="171.0,112 155,112" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="155.0,112.0 162.0,116.0 162.0,108.0" fill="#1a5fb4"/><polyline points="171.0,112 187,112" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="187.0,112.0 180.0,108.0 180.0,116.0" fill="#1a5fb4"/>
<rect x="188" y="98" width="58" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="217.0" y="116.0" font-size="11">Main</text>
<text x="217" y="140" text-anchor="middle" font-size="10">6 accesses</text>
<text x="4" y="170" text-anchor="start" font-size="11" font-weight="bold">Two levels</text>
<rect x="4" y="176" width="58" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="33.0" y="194.0" font-size="11">CPU</text>
<text x="33" y="218" text-anchor="middle" font-size="10">15 refs</text>
<polyline points="79.0,190 63,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="63.0,190.0 70.0,194.0 70.0,186.0" fill="#1a5fb4"/><polyline points="79.0,190 95,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95.0,190.0 88.0,186.0 88.0,194.0" fill="#1a5fb4"/>
<rect x="96" y="176" width="58" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="125.0" y="194.0" font-size="11">L1</text>
<text x="125" y="218" text-anchor="middle" font-size="10">6 misses</text>
<polyline points="171.0,190 155,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="155.0,190.0 162.0,194.0 162.0,186.0" fill="#1a5fb4"/><polyline points="171.0,190 187,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="187.0,190.0 180.0,186.0 180.0,194.0" fill="#1a5fb4"/>
<rect x="188" y="176" width="58" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="217.0" y="194.0" font-size="11">L2</text>
<text x="217" y="218" text-anchor="middle" font-size="10">3 misses</text>
<polyline points="263.0,190 247,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="247.0,190.0 254.0,194.0 254.0,186.0" fill="#1a5fb4"/><polyline points="263.0,190 279,190" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="279.0,190.0 272.0,186.0 272.0,194.0" fill="#1a5fb4"/>
<rect x="280" y="176" width="58" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="309.0" y="194.0" font-size="11">Main</text>
<text x="309" y="218" text-anchor="middle" font-size="10">3 accesses</text>
</g>
</svg>

Main memory is used 15, 6 and 3 times. With two levels, the average penalty of an L1 miss is the smallest.

**Important points**

- The contents of L1 are normally a subset of the contents of L2 (inclusion), and L1 is smaller.
- L1 is faster than L2 because it is small and very close to the CPU.

### Global and local miss rate

$$\text{GMR}_i = \frac{\text{misses in level } i}{\text{all CPU references}}$$

$$\text{LMR}_i = \frac{\text{misses in level } i}{\text{accesses that reach level } i}$$

The accesses that reach L2 are exactly the misses of L1. Therefore

$$\text{GMR}_1 = \text{LMR}_1$$

$$\text{GMR}_2 = \text{LMR}_1 \times \text{LMR}_2$$

**Example:** 50 references, 30 misses in L1, 10 misses in L2.

| | Accesses | Hits | Misses | Local | Global |
|---|:-:|:-:|:-:|:-:|:-:|
| L1 | 50 | 20 | 30 | 0.6 | 0.6 |
| L2 | 30 | 20 | 10 | 0.33 | 0.2 |
| Main | 10 | 10 | 0 | 0 | 0 |

### Average time from hit time and miss penalty

$$T_{\text{avg}} = \text{hit}_{L1} + \text{LMR}_1 \times \text{penalty}_{L1}$$

$$
\begin{aligned}
\text{penalty}_{L1} ={}& \text{hit}_{L2} \\
&+ \text{LMR}_2 \times \text{penalty}_{L2}
\end{aligned}
$$

**penalty of L2 = main memory access time**

The last line holds because every L2 miss causes exactly one main-memory access. These three lines are the hierarchical formula written with miss rates. Use **local** miss rates here.

## Extra (not in PDF)

**Chip-select logic and address range.** The high address bits that select a chip are fixed; the low bits run from all 0 to all 1. If a chip is selected when $A_{15}A_{14}A_{13} = 101$ and $A_{12}$ to $A_0$ go to the chip, its range is

`1010 0000 0000 0000` to `1011 1111 1111 1111`, that is A000 to BFFF.

Size of the range $= 2^{\text{free bits}} = 2^{13}$ = 8 K words.

If a high address bit is not used in the select logic (*partial decoding*), the same chip also answers at other addresses. $k$ unused bits give $2^k$ copies of the chip in the address space.

**A large decoder from small ones.** To choose one of $R$ rows with 2 × 4 decoders with enable, divide by 4 until 1 is reached and add the results. For 16 rows: $4 + 1 = 5$. For 64 rows: $16 + 4 + 1 = 21$. Chips in the same row share one select line, so the word width does not change this number.

**SRAM, DRAM and ROM**

| | SRAM | DRAM |
|---|---|---|
| Cell | Flip-flop (typically 6 transistors) | 1 transistor + capacitor |
| Refresh | No | Yes, the charge leaks |
| Speed | Faster | Slower |
| Density | Lower | Higher |
| Cost per bit | Higher | Lower |
| Use | Cache | Main memory |

Both lose their contents without power. ROM keeps them.

**DRAM refresh.** Every row must be refreshed once in each refresh period. During a refresh the memory is not available:

$$\text{overhead} = \frac{\text{rows} \times t_{\text{refresh}}}{\text{refresh period}}$$

One refresh acts on a whole row, in all chips at the same time. So the number of chips does not matter.

**Memory interleaving.** Memory is split into $m$ modules that work at the same time.

| | Low-order | High-order |
|---|---|---|
| Module chosen by | Low address bits | High address bits |
| Consecutive words | In different modules | In the same module |
| Good for | Blocks, sequential access | Easy expansion; a fault affects one address range |

If the bus is busy for $t_b$ per request and a module for $t_m$ in total, sequential requests to $m$ modules can start every

$$\max\!\left(t_b,\ \frac{t_m}{m}\right)$$

**Transfer over a narrow bus.** If the block is wider than the bus, it is moved in several transfers:

$$\text{transfers} = \frac{\text{block size}}{\text{bus width}}$$

When the question makes each transfer a read from the slow side and a write into the fast side, multiply the sum of both times by this number.

**Effect on the CPU**

$$\text{CPI} = \text{CPI}_{\text{base}} + r\,m\,p$$

Here $r$ is the number of memory references per instruction, $m$ the miss rate and $p$ the miss penalty in cycles. Instruction fetches are references too. With separate instruction and data caches, find $T_{\text{avg}}$ of each and take the weighted average.

**Inclusive and exclusive caches.** L1 ⊂ L2 holds for *inclusive* caches. In an *exclusive* design a block is in L1 or in L2, not in both, so the usable capacity is L1 + L2.

## Solved examples

### Example 1 (easy): chips, rows and decoder

*A 256K × 32 memory is built from 32K × 8 chips. Find the number of chips, the decoder and the address split.*

- Rows: $256\text{K}/32\text{K} = 8$. Chips per row: $32/8 = 4$. Total: $8 \times 4 = 32$ chips.
- Decoder: 3 × 8.
- Word address: $\log_2 2^{18} = 18$ bits = 3 (decoder) + 15 (chips).

### Example 2 (medium): find the address range

*A system has 16 address lines. A 4K × 8 chip is selected when $A_{15}\,\overline{A_{14}}\,A_{13}\,A_{12} = 1$. Which addresses does it occupy?*

The high bits must be 1011, which is hexadecimal B. The other 12 bits are free. The range is **B000 to BFFF**, and $2^{12}$ = 4K words fits the chip.

### Example 3 (GATE level): the same numbers in both organisations

*L1: 5 ns, hit ratio 0.8. L2: 20 ns, hit ratio 0.9. Main memory: 200 ns. Find the average access time for hierarchical and simultaneous access.*

Hierarchical:

$$
\begin{aligned}
&5 + 0.2\,[20 + 0.1 \times 200] \\
&= 5 + 0.2 \times 40 = 13\text{ ns}
\end{aligned}
$$

Simultaneous:

$$
\begin{aligned}
&0.8 \times 5 + 0.2 \times 0.9 \times 20 \\
&\quad + 0.2 \times 0.1 \times 200 \\
&= 4 + 3.6 + 4 = 11.6\text{ ns}
\end{aligned}
$$

The difference of 1.4 ns is the search time: $0.2 \times 5 + 0.02 \times 20 = 1.4$.

### Example 4 (GATE level): from misses per instruction to CPI

*A program makes 1.25 memory references per instruction. The L1 miss rate is 8%. L2 has 20 misses per 1000 instructions. An L2 hit costs 12 cycles more than an L1 hit, and main memory another 100 cycles. The base CPI is 1.5. Find the local miss rate of L2 and the CPI.*

Per 1000 instructions:

- References: 1250. L1 misses: $0.08 \times 1250 = 100$.
- Local miss rate of L2: $20/100 = 0.2$. (Global: $20/1250 = 0.016$.)
- Stall cycles: $100 \times 12 + 20 \times 100 = 3200$, that is 3.2 per instruction.

$$\text{CPI} = 1.5 + 3.2 = 4.7$$

## Answers to the PDF's questions

| Page, question | What is asked | Answer |
|---|---|---|
| 16 Q9 | 2 GB from 256 MB chips | $2^{31}/2^{28} = 8$ |
| 16 Q10 | 256 MB from 128 KB chips | $2^{28}/2^{17} = 2048$ |
| 17 Q11 | 4 MB from 64K × 8, decoder | 64 chips, 6 × 64 |
| 18 Q12 | 32 Gb from 256K × 8, decoder | $2^{35}/2^{21} = 2^{14}$ chips, $14 \times 2^{14}$; the diagram is the one with 64 chips, extended to chip $2^{14}-1$ |
| 20 Q13 | 128 B from 128 × 1 | 8 chips side by side, 7-bit address |
| 23 Q14 | 512 KB from 64K × 1, decoder | 64 chips: 8 blocks of 8; 3 × 8; address 3 + 16 = 19 bits |
| 25 GATE CSE 2009 | 256 KB from 32K × 1 | (c) 64 |
| 25 GATE CSE 2013 | 2 × 4 decoders for 16K × 16 from 1K × 8 | (b) 5: sixteen rows, $4 + 1$ |
| 165 Q1 | 10, 70, 600 ns; 0.6, 0.8; hierarchical | $10 + 0.4\,(70 + 0.2 \times 600) = 86$ ns |
| 165 Q2 | Three levels with block copying | See the warning: 85 ns with the printed table |
| 167 Q3 | 30, 40, 50 ns; 0.8, 0.7; no copying | $24 + 5.6 + 3 = 32.6$ ns |
| 168 Q4 | Simultaneous, $T_1 = 40$, $T_2 = 320$, $T_{\text{avg}} = 70$ | $H_1 = 250/280 = 0.89$, (b) |
| 169 GATE IT 2004 | 1, 10, 500 ns; 0.8, 0.9; search time ignored | (c) 12.6 ns, simultaneous |
| 171 Q5 | 50 references, 30 and 10 misses | GMR 0.6 and 0.2; LMR 0.6 and 0.33 |
| 172 GATE CSE 2017 Set 1 | 1.4 references per instruction, L1 miss rate 0.1, 7 L2 misses per 1000 instructions | $7/140 = 0.05$ |
| 173 Q6 | 200 references, 80 and 20 misses; 40, 90, 200 ns | $40 + 0.4\,(90 + 0.25 \times 200) = 96$ ns |
| 174 Q7 | 1500 requests: 900 in L1, 400 in L2; 4, 12, 18 ns | $(900 \times 4 + 400 \times 12 + 200 \times 18)/1500 = 8$ ns |

> [!WARNING]
> **Two answers in the PDF need care.**
>
> - **Q2 (p. 165–166).** The table gives the hit ratio of L1 as **0.75**, but the solution uses **0.95**. With 0.95 the answer is 41 ns, option (d). With the printed 0.75 it is $30 + 0.25\,(100 + 0.3 \times 400) = 85$ ns, which is not among the options.
> - **GATE IT 2004 (p. 169).** The PDF adds "use hierarchy memory access time". That formula gives $1 + 0.2\,(10 + 0.1 \times 500) = 13.0$ ns, option (a). The correct option is 12.6, because the question ignores the search time.

**Q7** gives the *total* time to get a block from each level (4, 12 or 18 ns), so nothing is added. If 12 and 18 were extra times after a miss, the answer would be $4 + 0.4\,(12 + \tfrac13 \times 18) = 11.2$ ns.

## Common traps

- Mixing bits and bytes: 32 Gb is 4 GB; a 32K × 1 chip holds 32 K *bits*.
- Using the total number of chips for the decoder. It selects **rows**: 1024 chips in 128 rows need a 7 × 128 decoder.
- Forgetting the last decoder in a decoder tree: 16 rows need 5 decoders, not 4.
- Counting the first chip as number 1 when reading the MSBs. Bits 10 mean chip 2, the third one.
- Adding $T_1$ in a simultaneous organisation, or leaving it out in a hierarchical one.
- Adding the hit time to a miss time that is already the total.
- Using the global miss rate of L2 inside the penalty formula. It needs the local one.
- Dividing L2 misses per 1000 *instructions* by 1000 to get the miss rate. Divide by the L1 misses.
- Multiplying the DRAM refresh time by the number of chips.

## How GATE asks it

| Pattern | Verified examples |
|---|---|
| Number of chips | GATE CSE 2009: 256 KB from 32K × 1, answer 64 |
| Number of 2 × 4 decoders | GATE CSE 2013: 16K × 16 from 1K × 8, answer 5 |
| Address range of a chip-select signal | GATE CSE 2019: $A_{15}$ to $A_{11}$ = 11001, answer C800 to CFFF |
| DRAM refresh time | GATE CSE 2018: $2^{14}$ rows, 50 ns, 2 ms: 59% of the time is left |
| Parallel memory modules | GATE CSE 2014 Set 2: 8 modules, bus 100 ns: 10000 stores in 1 ms |
| Hit time and total miss time given | GATE CSE 2015 Set 2: 5 ns, 50 ns, 80% hits: 14 ns |
| Two cache levels, search time ignored | GATE IT 2004: 12.6 ns |
| Block transfer between levels | GATE CSE 2010: 2, 20, 200 ns, blocks of 4 and 16 words: 22 ns and 902 ns |
| Separate I and D caches with L2 | GATE CSE 2017 Set 2: 4.72 ns |
| Local miss rate from misses per instruction | GATE CSE 2017 Set 1: 0.05 |

## Summary

1. Chips = rows × chips per row. High bits go to the decoder, low bits to every chip.
2. Vertical: more words, one chip active. Horizontal: wider words, all chips active.
3. Down the hierarchy: capacity and access time rise; speed, cost per bit and frequency of use fall.
4. Hierarchical: $T_1 + (1-H_1)[T_2 + (1-H_2)T_3]$. Simultaneous: each level pays only its own time.
5. $\text{GMR}_2 = \text{LMR}_1 \times \text{LMR}_2$.
6. Temporal locality: LRU. Spatial locality: blocks.
