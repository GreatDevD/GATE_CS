---
title: Cache Memory Mapping
---

The cache is much smaller than main memory. Mapping decides **which cache line may hold a main memory block**, and how the CPU finds it again. This page covers the three mappings, their hardware, the types of misses, the write policies and inclusion.

> [!NOTE]
> Hit ratio, average access time and multilevel caches are in topic 03.04. Memory is byte addressable unless a question says otherwise.

## The words you need

| Word | Meaning |
|---|---|
| Block | The unit moved between main memory and cache. Its size is a power of 2. |
| Line | A place in the cache that holds one block. Line size = block size. |
| Set | A group of lines. A block may go to any line of its set. |
| Way ($R$ or $k$) | The number of lines in one set |
| Tag | The part of the address stored with a line. It tells *which* block is there. |
| Tag directory | The memory that holds the tags and the extra bits of all lines |

The PDF writes **CM** for cache memory, **MM** for main memory, **LO** for line offset, **SO** for set offset and **WO** for word offset. Number of cache lines = number of blocks in the cache.

**Mapping means copying a block from main memory to the cache.** The block also stays in main memory. There are three ways:

1. Direct mapping
2. Set associative mapping
3. Fully associative mapping

One small system is used for all three:

<svg viewBox="0 0 345 66" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="5" y="12" width="64" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="37.0" y="33.0" font-size="12">CPU</text>
<polyline points="95.0,29 70,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="70.0,29.0 77.0,33.0 77.0,25.0" fill="#1a5fb4"/><polyline points="95.0,29 120,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="120.0,29.0 113.0,25.0 113.0,33.0" fill="#1a5fb4"/>
<text x="95" y="22" text-anchor="middle" font-size="10">word</text>
<rect x="121" y="12" width="84" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="163.0" y="33.0" font-size="12">Cache</text>
<text x="163" y="60" text-anchor="middle" font-size="10">16 B, 4 lines</text>
<polyline points="231.0,29 206,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="206.0,29.0 213.0,33.0 213.0,25.0" fill="#1a5fb4"/><polyline points="231.0,29 256,29" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="256.0,29.0 249.0,25.0 249.0,33.0" fill="#1a5fb4"/>
<text x="231" y="22" text-anchor="middle" font-size="10">block</text>
<text x="231" y="43" text-anchor="middle" font-size="10">4 B</text>
<rect x="257" y="12" width="84" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="299.0" y="33.0" font-size="11">Main memory</text>
<text x="299" y="60" text-anchor="middle" font-size="10">32 B, 8 blocks</text>
</g>
</svg>

- Cache lines: $16/4 = 4$, so a line number has 2 bits.
- Main memory blocks: $32/4 = 8$, so a block number has 3 bits.
- Physical address: $\log_2 32 = 5$ bits.
- Offset inside a block: $\log_2 4 = 2$ bits.

So the address splits into a block number and an offset: $3 + 2 = 5$ bits.

## Direct mapping

**Every block has exactly one line where it may go.**

$$\text{line} = B \bmod L$$

$B$ is the main memory block number and $L$ is the number of cache lines.

<svg viewBox="0 0 330 270" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="60" y="14" text-anchor="middle" font-size="12" font-weight="bold">Cache</text>
<text x="255" y="14" text-anchor="middle" font-size="12" font-weight="bold">Main memory</text>
<rect x="30" y="60" width="64" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="62.0" y="81.0" font-size="10">4 bytes</text>
<text x="24" y="81" text-anchor="end" font-size="11">00</text>
<text x="100" y="81" text-anchor="start" font-size="10">line 0</text>
<rect x="30" y="94" width="64" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="62.0" y="115.0" font-size="10">4 bytes</text>
<text x="24" y="115" text-anchor="end" font-size="11">01</text>
<text x="100" y="115" text-anchor="start" font-size="10">line 1</text>
<rect x="30" y="128" width="64" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="62.0" y="149.0" font-size="10">4 bytes</text>
<text x="24" y="149" text-anchor="end" font-size="11">10</text>
<text x="100" y="149" text-anchor="start" font-size="10">line 2</text>
<rect x="30" y="162" width="64" height="34" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="62.0" y="183.0" font-size="10">4 bytes</text>
<text x="24" y="183" text-anchor="end" font-size="11">11</text>
<text x="100" y="183" text-anchor="start" font-size="10">line 3</text>
<rect x="222" y="24" width="64" height="27" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="254.0" y="41.5" font-size="10">4 bytes</text>
<text x="216" y="42" text-anchor="end" font-size="11">000</text>
<text x="292" y="42" text-anchor="start" font-size="11">B0</text>
<rect x="222" y="51" width="64" height="27" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="254.0" y="68.5" font-size="10">4 bytes</text>
<text x="216" y="69" text-anchor="end" font-size="11">001</text>
<text x="292" y="69" text-anchor="start" font-size="11">B1</text>
<rect x="222" y="78" width="64" height="27" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="254.0" y="95.5" font-size="10">4 bytes</text>
<text x="216" y="96" text-anchor="end" font-size="11">010</text>
<text x="292" y="96" text-anchor="start" font-size="11">B2</text>
<rect x="222" y="105" width="64" height="27" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="254.0" y="122.5" font-size="10">4 bytes</text>
<text x="216" y="123" text-anchor="end" font-size="11">011</text>
<text x="292" y="123" text-anchor="start" font-size="11">B3</text>
<rect x="222" y="132" width="64" height="27" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="254.0" y="149.5" font-size="10">4 bytes</text>
<text x="216" y="150" text-anchor="end" font-size="11">100</text>
<text x="292" y="150" text-anchor="start" font-size="11">B4</text>
<rect x="222" y="159" width="64" height="27" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="254.0" y="176.5" font-size="10">4 bytes</text>
<text x="216" y="177" text-anchor="end" font-size="11">101</text>
<text x="292" y="177" text-anchor="start" font-size="11">B5</text>
<rect x="222" y="186" width="64" height="27" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="254.0" y="203.5" font-size="10">4 bytes</text>
<text x="216" y="204" text-anchor="end" font-size="11">110</text>
<text x="292" y="204" text-anchor="start" font-size="11">B6</text>
<rect x="222" y="213" width="64" height="27" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="254.0" y="230.5" font-size="10">4 bytes</text>
<text x="216" y="231" text-anchor="end" font-size="11">111</text>
<text x="292" y="231" text-anchor="start" font-size="11">B7</text>
<text x="160" y="262" text-anchor="middle" font-size="10">Same colour = same cache line (last 2 bits of the block number)</text>
</g>
</svg>

| Line ($B \bmod 4$) | Blocks |
|:-:|:-:|
| 0 | 0, 4 |
| 1 | 1, 5 |
| 2 | 2, 6 |
| 3 | 3, 7 |

**Why the line number is just some address bits.** Suppose there are $2^x$ blocks and $2^L$ lines. Then $B \bmod 2^L$ is the last $L$ bits of the $x$-bit block number. No division is needed. The remaining $x - L$ bits are the tag.

<svg viewBox="0 0 320 76" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="160.0,12 10,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="10.0,12.0 17.0,16.0 17.0,8.0" fill="#1a5fb4"/><polyline points="160.0,12 310,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="310.0,12.0 303.0,8.0 303.0,16.0" fill="#1a5fb4"/>
<rect x="126.0" y="3" width="68" height="17" fill="#fff"/>
<text x="160.0" y="16" text-anchor="middle" font-size="11">5 bits</text>
<rect x="10.0" y="26" width="100.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="60.0" y="44.0" font-size="12">Tag</text>
<text x="60.0" y="69" text-anchor="middle" font-size="11">1 bit</text>
<rect x="110.0" y="26" width="100.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="160.0" y="44.0" font-size="12">Line (LO)</text>
<text x="160.0" y="69" text-anchor="middle" font-size="11">2 bits</text>
<rect x="210.0" y="26" width="100.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="260.0" y="44.0" font-size="12">Offset (WO)</text>
<text x="260.0" y="69" text-anchor="middle" font-size="11">2 bits</text>
</g>
</svg>

Blocks 000 and 100 both go to line 00. The 1-bit tag tells which of the two is there now.

**Decimal picture.** With 10 lines and 100 blocks, blocks 4, 14, 24, …, 94 share line 4. Block 24 goes to line $24 \bmod 10 = 4$, and block 97 goes to line 7. The last digit is the line and the first digit is the tag.

### Formulas

$$\text{Cache size} = \text{lines} \times \text{block size}$$

$$\text{Tag memory} = L\,(\text{tag} + \text{extra})$$

$L$ is the number of lines. Tag memory is another name for the tag directory.

$$\text{Cache index} = \text{LO} + \text{WO}$$

- Extra bits are the valid (or invalid) bit, the dirty (modified, update, write back) bit and replacement bits. They are counted in the tag space of every line.
- In the small system the "cache index" is $\log_2 16 = 4$ bits, which can address every byte of the cache.

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="66" y="14" text-anchor="middle" font-size="11" font-weight="bold">Tag directory</text>
<text x="240" y="14" text-anchor="middle" font-size="11" font-weight="bold">Cache memory</text>
<rect x="6" y="22" width="26" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="19.0" y="37.0" font-size="10">V</text>
<rect x="32" y="22" width="26" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="45.0" y="37.0" font-size="10">M</text>
<rect x="58" y="22" width="70" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="93.0" y="37.0" font-size="10">Tag</text>
<rect x="150" y="22" width="180" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="37.0" font-size="10">line 0: one block</text>
<rect x="6" y="48" width="26" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="19.0" y="63.0" font-size="10">V</text>
<rect x="32" y="48" width="26" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="45.0" y="63.0" font-size="10">M</text>
<rect x="58" y="48" width="70" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="93.0" y="63.0" font-size="10">Tag</text>
<rect x="150" y="48" width="180" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="63.0" font-size="10">line 1: one block</text>
<text x="66" y="90" text-anchor="middle" font-size="12">. . .</text>
<text x="240" y="90" text-anchor="middle" font-size="12">. . .</text>
<rect x="6" y="100" width="26" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="19.0" y="115.0" font-size="10">V</text>
<rect x="32" y="100" width="26" height="22" fill="#fbe4e4" stroke="#111" stroke-width="1.5"/><text x="45.0" y="115.0" font-size="10">M</text>
<rect x="58" y="100" width="70" height="22" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="93.0" y="115.0" font-size="10">Tag</text>
<rect x="150" y="100" width="180" height="22" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="240.0" y="115.0" font-size="10">line L−1: one block</text>
<text x="66" y="142" text-anchor="middle" font-size="10">extra bits + tag</text>
<text x="240" y="142" text-anchor="middle" font-size="10">L × block size</text>
</g>
</svg>

> [!WARNING]
> "Index" has two meanings. This PDF uses line offset + word offset. **GATE uses index for the line (or set) number only.** In GATE CSE 2005 the correct answer was 10 bits, not 15. Read "index" as the line or set field unless the question defines it.

### Hardware

Take an address with tag 2, line 2 and byte offset 4 bits.

<svg viewBox="0 0 345 234" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="10" y="8" width="56" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="38.0" y="26.0" font-size="11">Tag 2</text>
<rect x="66" y="8" width="56" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="94.0" y="26.0" font-size="11">Line 2</text>
<rect x="122" y="8" width="56" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="150.0" y="26.0" font-size="11">Offset 4</text>
<rect x="250" y="56" width="48" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="274.0" y="72.0" font-size="10">tag 0</text>
<text x="304" y="72" text-anchor="start" font-size="10">line 0</text>
<polyline points="250,68 171,74" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="171.0,74.0 177.69620253164558,77.46835443037975 178.30379746835442,69.46835443037975" fill="#1a5fb4"/>
<rect x="250" y="80" width="48" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="274.0" y="96.0" font-size="10">tag 1</text>
<text x="304" y="96" text-anchor="start" font-size="10">line 1</text>
<polyline points="250,92 171,90" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="171.0,90.0 178.1012658227848,94.17721518987342 177.8987341772152,86.17721518987342" fill="#1a5fb4"/>
<rect x="250" y="104" width="48" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="274.0" y="120.0" font-size="10">tag 2</text>
<text x="304" y="120" text-anchor="start" font-size="10">line 2</text>
<polyline points="250,116 171,106" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="171.0,106.0 178.50632911392404,110.88607594936708 177.49367088607596,102.88607594936708" fill="#1a5fb4"/>
<rect x="250" y="128" width="48" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="274.0" y="144.0" font-size="10">tag 3</text>
<text x="304" y="144" text-anchor="start" font-size="10">line 3</text>
<polyline points="250,140 171,122" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="171.0,122.0 178.91139240506328,127.59493670886076 177.08860759493672,119.59493670886076" fill="#1a5fb4"/>
<rect x="110" y="66" width="60" height="66" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="140.0" y="103.0" font-size="12">MUX</text>
<text x="140" y="114" text-anchor="middle" font-size="10">4 to 1</text>
<text x="140" y="126" text-anchor="middle" font-size="9">(2 of them)</text>
<polyline points="94,36 94,48 140,48 140,65" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,65.0 136.0,58.0 144.0,58.0" fill="#1a5fb4"/>
<text x="146" y="60" text-anchor="start" font-size="9">select</text>
<polyline points="38,36 38,163" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="38.0,163.0 34.0,156.0 42.0,156.0" fill="#1a5fb4"/>
<polyline points="140,132 140,163" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,163.0 136.0,156.0 144.0,156.0" fill="#1a5fb4"/>
<rect x="20" y="164" width="150" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="95.0" y="182.0" font-size="11">Comparator (2 bits)</text>
<polyline points="95,192 95,214" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="95.0,214.0 91.0,207.0 99.0,207.0" fill="#1a5fb4"/>
<text x="95" y="227" text-anchor="middle" font-size="11">equal and valid = hit</text>
</g>
</svg>

1. The line bits select one stored tag. This needs multiplexers (MUX).
2. The comparator checks that tag against the tag of the address.
3. If they are equal and the valid bit is 1, it is a hit.

| Part | Number | Size |
|---|---|---|
| MUX | Tag bits (one MUX gives one bit) | Lines : 1 |
| Select lines | Line bits | |
| Comparator | 1 | Tag bits |

$$\text{Hit latency} = t_{\text{MUX}} + t_{\text{comparator}}$$

## Set associative mapping

It combines direct and fully associative mapping. **The set is fixed, but the block may take any of the $R$ lines in that set.** So it is more flexible than direct mapping.

$$\text{sets } S = \frac{L}{R} \qquad \text{set} = B \bmod S$$

The same system as a 2-way cache has $4/2 = 2$ sets.

<svg viewBox="0 0 330 270" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="92" y="14" text-anchor="middle" font-size="11" font-weight="bold">Cache: 2 sets of 2 lines</text>
<text x="255" y="14" text-anchor="middle" font-size="12" font-weight="bold">Main memory</text>
<rect x="50" y="82" width="54" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="77.0" y="103.0" font-size="10">line</text>
<rect x="104" y="82" width="54" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="131.0" y="103.0" font-size="10">line</text>
<text x="44" y="103" text-anchor="end" font-size="11">Set 0</text>
<rect x="50" y="128" width="54" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="77.0" y="149.0" font-size="10">line</text>
<rect x="104" y="128" width="54" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="131.0" y="149.0" font-size="10">line</text>
<text x="44" y="149" text-anchor="end" font-size="11">Set 1</text>
<text x="77" y="76" text-anchor="middle" font-size="10">way 0</text>
<text x="131" y="76" text-anchor="middle" font-size="10">way 1</text>
<rect x="222" y="24" width="64" height="27" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="254.0" y="41.5" font-size="10">4 bytes</text>
<text x="216" y="42" text-anchor="end" font-size="11">000</text>
<text x="292" y="42" text-anchor="start" font-size="11">B0</text>
<rect x="222" y="51" width="64" height="27" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="254.0" y="68.5" font-size="10">4 bytes</text>
<text x="216" y="69" text-anchor="end" font-size="11">001</text>
<text x="292" y="69" text-anchor="start" font-size="11">B1</text>
<rect x="222" y="78" width="64" height="27" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="254.0" y="95.5" font-size="10">4 bytes</text>
<text x="216" y="96" text-anchor="end" font-size="11">010</text>
<text x="292" y="96" text-anchor="start" font-size="11">B2</text>
<rect x="222" y="105" width="64" height="27" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="254.0" y="122.5" font-size="10">4 bytes</text>
<text x="216" y="123" text-anchor="end" font-size="11">011</text>
<text x="292" y="123" text-anchor="start" font-size="11">B3</text>
<rect x="222" y="132" width="64" height="27" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="254.0" y="149.5" font-size="10">4 bytes</text>
<text x="216" y="150" text-anchor="end" font-size="11">100</text>
<text x="292" y="150" text-anchor="start" font-size="11">B4</text>
<rect x="222" y="159" width="64" height="27" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="254.0" y="176.5" font-size="10">4 bytes</text>
<text x="216" y="177" text-anchor="end" font-size="11">101</text>
<text x="292" y="177" text-anchor="start" font-size="11">B5</text>
<rect x="222" y="186" width="64" height="27" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="254.0" y="203.5" font-size="10">4 bytes</text>
<text x="216" y="204" text-anchor="end" font-size="11">110</text>
<text x="292" y="204" text-anchor="start" font-size="11">B6</text>
<rect x="222" y="213" width="64" height="27" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="254.0" y="230.5" font-size="10">4 bytes</text>
<text x="216" y="231" text-anchor="end" font-size="11">111</text>
<text x="292" y="231" text-anchor="start" font-size="11">B7</text>
<text x="165" y="262" text-anchor="middle" font-size="10">Even blocks go to set 0, odd blocks to set 1</text>
</g>
</svg>

<svg viewBox="0 0 320 76" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="160.0,12 10,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="10.0,12.0 17.0,16.0 17.0,8.0" fill="#1a5fb4"/><polyline points="160.0,12 310,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="310.0,12.0 303.0,8.0 303.0,16.0" fill="#1a5fb4"/>
<rect x="126.0" y="3" width="68" height="17" fill="#fff"/>
<text x="160.0" y="16" text-anchor="middle" font-size="11">5 bits</text>
<rect x="10.0" y="26" width="100.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="60.0" y="44.0" font-size="12">Tag</text>
<text x="60.0" y="69" text-anchor="middle" font-size="11">2 bits</text>
<rect x="110.0" y="26" width="100.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="160.0" y="44.0" font-size="12">Set (SO)</text>
<text x="160.0" y="69" text-anchor="middle" font-size="11">1 bit</text>
<rect x="210.0" y="26" width="100.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="260.0" y="44.0" font-size="12">Offset (WO)</text>
<text x="260.0" y="69" text-anchor="middle" font-size="11">2 bits</text>
</g>
</svg>

The set needs 1 bit now, so the tag grows from 1 bit to 2 bits. The tag directory formula stays the same: number of **lines** × (tag + extra bits).

> [!WARNING]
> Multiply by the number of lines, not by the number of sets. Every line has its own tag.

### Hardware

All $R$ tags of the selected set are compared at the same time. The figure is for 8 lines, 2-way, so 4 sets.

<svg viewBox="0 0 345 304" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="6" y="8" width="50" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="31.0" y="26.0" font-size="11">Tag</text>
<rect x="56" y="8" width="50" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="81.0" y="26.0" font-size="11">Set</text>
<rect x="106" y="8" width="50" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="131.0" y="26.0" font-size="11">Offset</text>
<text x="302" y="14" text-anchor="middle" font-size="10">tags, 4 sets</text>
<rect x="262" y="22" width="38" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="281.0" y="38.0" font-size="10">S0</text>
<rect x="300" y="22" width="38" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="319.0" y="38.0" font-size="10">S0</text>
<rect x="262" y="46" width="38" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="281.0" y="62.0" font-size="10">S1</text>
<rect x="300" y="46" width="38" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="319.0" y="62.0" font-size="10">S1</text>
<rect x="262" y="70" width="38" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="281.0" y="86.0" font-size="10">S2</text>
<rect x="300" y="70" width="38" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="319.0" y="86.0" font-size="10">S2</text>
<rect x="262" y="94" width="38" height="24" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="281.0" y="110.0" font-size="10">S3</text>
<rect x="300" y="94" width="38" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="319.0" y="110.0" font-size="10">S3</text>
<text x="281" y="132" text-anchor="middle" font-size="10">way 0</text>
<text x="319" y="132" text-anchor="middle" font-size="10">way 1</text>
<rect x="66" y="74" width="62" height="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="97.0" y="97.0" font-size="11">MUX 0</text>
<rect x="156" y="74" width="62" height="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="187.0" y="97.0" font-size="11">MUX 1</text>
<text x="97" y="126" text-anchor="middle" font-size="9">4 to 1</text>
<text x="187" y="126" text-anchor="middle" font-size="9">4 to 1</text>
<polyline points="81,36 81,73" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="81.0,73.0 77.0,66.0 85.0,66.0" fill="#1a5fb4"/>
<polyline points="81,48 187,48 187,73" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="187.0,73.0 183.0,66.0 191.0,66.0" fill="#1a5fb4"/>
<text x="112" y="45" text-anchor="start" font-size="9">select</text>
<polyline points="281,138 281,158 238,158 238,59 120,59" fill="none" stroke="#b45309" stroke-width="1.5"/>
<polyline points="120,59 120,73" fill="none" stroke="#b45309" stroke-width="1.5"/><polygon points="120.0,73.0 116.0,66.0 124.0,66.0" fill="#b45309"/>
<polyline points="319,138 319,168 228,168 228,93" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polyline points="228,93 219,93" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="219.0,93.0 226.0,97.0 226.0,89.0" fill="#1a5fb4"/>
<polyline points="31,36 31,196 46,196" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="46.0,196.0 39.0,192.0 39.0,200.0" fill="#1a5fb4"/>
<polyline points="31,184 140,184" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="140,184 140,196 156,196" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="156.0,196.0 149.0,192.0 149.0,200.0" fill="#1a5fb4"/>
<polyline points="97,130 97,181" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="97.0,181.0 93.0,174.0 101.0,174.0" fill="#1a5fb4"/>
<polyline points="187,130 187,181" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="187.0,181.0 183.0,174.0 191.0,174.0" fill="#1a5fb4"/>
<rect x="47" y="182" width="80" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="87.0" y="200.0" font-size="10">Comparator</text>
<rect x="157" y="182" width="80" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="197.0" y="200.0" font-size="10">Comparator</text>
<polyline points="87,210 87,228 125,228 125,241" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="125.0,241.0 121.0,234.0 129.0,234.0" fill="#1a5fb4"/>
<polyline points="197,210 197,228 159,228 159,241" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="159.0,241.0 155.0,234.0 163.0,234.0" fill="#1a5fb4"/>
<rect x="107" y="242" width="70" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="142.0" y="259.0" font-size="11">OR gate</text>
<polyline points="142,268 142,284" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="142.0,284.0 138.0,277.0 146.0,277.0" fill="#1a5fb4"/>
<text x="142" y="297" text-anchor="middle" font-size="11">hit / miss</text>
</g>
</svg>

| Part | Number | Size |
|---|---|---|
| MUX | $R$ × tag bits | Sets : 1 |
| Comparator | $R$ | Tag bits |
| OR gate | 1 | $R$ inputs |

$$\text{Latency} = t_{\text{MUX}} + t_{\text{comp}} + t_{\text{OR}}$$

The OR gate gives a hit if any comparator finds a match.

## Fully associative mapping

**A block may go to any line.** The whole cache is one set, so the set field has $\log_2 1 = 0$ bits.

<svg viewBox="0 0 320 76" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="160.0,12 10,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="10.0,12.0 17.0,16.0 17.0,8.0" fill="#1a5fb4"/><polyline points="160.0,12 310,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="310.0,12.0 303.0,8.0 303.0,16.0" fill="#1a5fb4"/>
<rect x="126.0" y="3" width="68" height="17" fill="#fff"/>
<text x="160.0" y="16" text-anchor="middle" font-size="11">5 bits</text>
<rect x="10.0" y="26" width="150.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="85.0" y="44.0" font-size="12">Tag</text>
<text x="85.0" y="69" text-anchor="middle" font-size="11">3 bits</text>
<rect x="160.0" y="26" width="150.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="235.0" y="44.0" font-size="12">Offset (WO)</text>
<text x="235.0" y="69" text-anchor="middle" font-size="11">2 bits</text>
</g>
</svg>

### Hardware

<svg viewBox="0 0 345 242" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="10" y="8" width="130" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="75.0" y="26.0" font-size="11">Tag</text>
<rect x="140" y="8" width="60" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="170.0" y="26.0" font-size="11">Offset</text>
<text x="292" y="20" text-anchor="middle" font-size="11">no MUX</text>
<rect x="44" y="66" width="52" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="70.0" y="82.0" font-size="10">tag 0</text>
<polyline points="70,90 70,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="70.0,117.0 66.0,110.0 74.0,110.0" fill="#1a5fb4"/>
<rect x="20" y="118" width="76" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="58.0" y="136.0" font-size="10">Comparator</text>
<polyline points="30,50 30,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="30.0,117.0 26.0,110.0 34.0,110.0" fill="#1a5fb4"/>
<rect x="144" y="66" width="52" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="170.0" y="82.0" font-size="10">tag 1</text>
<polyline points="170,90 170,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="170.0,117.0 166.0,110.0 174.0,110.0" fill="#1a5fb4"/>
<rect x="120" y="118" width="76" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="158.0" y="136.0" font-size="10">Comparator</text>
<polyline points="130,50 130,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="130.0,117.0 126.0,110.0 134.0,110.0" fill="#1a5fb4"/>
<rect x="274" y="66" width="52" height="24" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="300.0" y="82.0" font-size="10">tag N-1</text>
<polyline points="300,90 300,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="300.0,117.0 296.0,110.0 304.0,110.0" fill="#1a5fb4"/>
<rect x="250" y="118" width="76" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="288.0" y="136.0" font-size="10">Comparator</text>
<polyline points="260,50 260,117" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="260.0,117.0 256.0,110.0 264.0,110.0" fill="#1a5fb4"/>
<polyline points="60,36 60,50" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="30,50 260,50" fill="none" stroke="#111" stroke-width="1.5"/>
<text x="223" y="82" text-anchor="middle" font-size="13">. . .</text>
<text x="223" y="136" text-anchor="middle" font-size="13">. . .</text>
<polyline points="58,146 58,166 140,166 140,179" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="140.0,179.0 136.0,172.0 144.0,172.0" fill="#1a5fb4"/>
<polyline points="158,146 158,179" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="158.0,179.0 154.0,172.0 162.0,172.0" fill="#1a5fb4"/>
<polyline points="288,146 288,166 176,166 176,179" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="176.0,179.0 172.0,172.0 180.0,172.0" fill="#1a5fb4"/>
<rect x="118" y="180" width="80" height="26" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="158.0" y="197.0" font-size="11">OR gate</text>
<polyline points="158,206 158,222" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="158.0,222.0 154.0,215.0 162.0,215.0" fill="#1a5fb4"/>
<text x="158" y="235" text-anchor="middle" font-size="11">hit / miss</text>
</g>
</svg>

No MUX is needed for the tags, because there is no line or set to choose. Every stored tag is compared.

| Part | Number | Size |
|---|---|---|
| Comparator | Lines in the cache | Tag bits |
| OR gate | 1 | One input per line |

$$\text{Hit latency} = t_{\text{comparator}} + t_{\text{OR}}$$

## The three mappings together

<svg viewBox="0 0 320 76" width="320" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<polyline points="160.0,12 10,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="10.0,12.0 17.0,16.0 17.0,8.0" fill="#1a5fb4"/><polyline points="160.0,12 310,12" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="310.0,12.0 303.0,8.0 303.0,16.0" fill="#1a5fb4"/>
<rect x="126.0" y="3" width="68" height="17" fill="#fff"/>
<text x="160.0" y="16" text-anchor="middle" font-size="11">n bits</text>
<rect x="10.0" y="26" width="100.0" height="28" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="60.0" y="44.0" font-size="12">Tag</text>
<text x="60.0" y="69" text-anchor="middle" font-size="11">t = n − s − w</text>
<rect x="110.0" y="26" width="100.0" height="28" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="160.0" y="44.0" font-size="12">Index</text>
<text x="160.0" y="69" text-anchor="middle" font-size="11">s bits</text>
<rect x="210.0" y="26" width="100.0" height="28" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="260.0" y="44.0" font-size="12">Offset</text>
<text x="260.0" y="69" text-anchor="middle" font-size="11">w bits</text>
</g>
</svg>

| | Direct | $R$-way | Fully |
|---|---|---|---|
| Index | Line | Set | 0 bits |
| Places | 1 | $R$ | All |
| Tag | Short | Medium | Long |
| Comparators | 1 | $R$ | All |
| Replace policy | No | Yes | Yes |
| Conflict misses | Most | Medium | None |

Direct mapping is a 1-way cache. Fully associative is an $L$-way cache.

> [!TIP]
> Cache size and block size fixed, ways doubled: sets halve, index loses 1 bit, **tag gains 1 bit**. The offset does not change. From direct to $2^m$-way, the tag grows by $m$ bits.

**Fast tag formula** for direct and set associative caches:

$$\text{tag} = n - \log_2\frac{\text{cache size}}{\text{ways}}$$

$n$ is the number of address bits and the cache size is in bytes. The block size is not needed.

## Types of cache miss

**1. Compulsory miss (cold start or first reference miss).** The first access to a block always misses. A larger block reduces these misses, because one miss brings more neighbours.

| Cache 16 B | Block 2 B | Block 4 B |
|---|:-:|:-:|
| Lines | 8 | 4 |
| Cold misses to fill the cache once | 8 | 4 |

A larger block also takes longer to transfer, so the **miss penalty increases**.

**2. Capacity miss.** The cache is full and the block was thrown out earlier for lack of space. It is not a first access. A larger cache reduces it. In a fully associative cache, every miss that is not compulsory is a capacity miss.

**3. Conflict miss.** The set (or line) is full, although other sets may have space. Higher associativity reduces it. It is most common in direct mapping, less common in set associative mapping, and **never happens in a fully associative cache**.

**Example.** Blocks 4, 8, 12, 16, 4, 8 are accessed and all go to set 0.

| Cache | Set 0 | Misses |
|---|---|:-:|
| 2 sets, 2-way | Holds only 2 of the 4 blocks | 6 |
| 2 sets, 4-way | Holds all 4 blocks | 4 |

The 2-way cache keeps missing while set 1 is empty. The second cache is also twice as large (8 lines). With the same 4 lines, a 4-way cache has one set and still has only 4 misses.

> [!IMPORTANT]
> **How to classify a miss exactly.** First access to the block: compulsory. Otherwise, run the same sequence on a fully associative LRU cache with the same number of lines. If that also misses, it is a capacity miss. If that hits, it is a conflict miss. If a question gives its own definition, use the question's definition.

## Write policies

The cache and main memory can hold different values of the same data. The PDF calls this the **cache coherence problem** (data inconsistency). If processors update their own copies freely, they see different values.

<svg viewBox="0 0 345 84" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="5" y="8" width="60" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="35.0" y="29.0" font-size="12">CPU</text>
<rect x="140" y="8" width="64" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="172.0" y="29.0" font-size="12">Cache</text>
<rect x="278" y="8" width="62" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="309.0" y="29.0" font-size="12">Main</text>
<polyline points="139,18 66,18" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="66.0,18.0 73.0,22.0 73.0,14.0" fill="#1a5fb4"/>
<text x="102" y="14" text-anchor="middle" font-size="10">read 44H</text>
<polyline points="66,34 139,34" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="139.0,34.0 132.0,30.0 132.0,38.0" fill="#1a5fb4"/>
<text x="102" y="47" text-anchor="middle" font-size="10">write 52H</text>
<text x="172" y="58" text-anchor="middle" font-size="11" font-weight="bold">B5 = 52H</text>
<text x="309" y="58" text-anchor="middle" font-size="11" font-weight="bold">B5 = 44H</text>
<text x="172" y="76" text-anchor="middle" font-size="10">The two copies are now different</text>
</g>
</svg>

The CPU reads 44H from block B5 and writes 52H. The cache has the new value but main memory still has 44H. Two protocols handle this.

### Write through

Cache and main memory are updated at the same time.

<svg viewBox="0 0 345 96" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="5" y="8" width="60" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="35.0" y="29.0" font-size="12">CPU</text>
<rect x="140" y="8" width="64" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="172.0" y="29.0" font-size="12">Cache</text>
<rect x="278" y="8" width="62" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="309.0" y="29.0" font-size="12">Main</text>
<polyline points="66,25 139,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="139.0,25.0 132.0,21.0 132.0,29.0" fill="#1a5fb4"/>
<text x="102" y="19" text-anchor="middle" font-size="10">write word</text>
<polyline points="35,42 35,72 309,72 309,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="309.0,43.0 313.0,50.0 305.0,50.0" fill="#1a5fb4"/>
<text x="172" y="86" text-anchor="middle" font-size="10">the same word is written at the same time</text>
<polyline points="241.0,25 205,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="205.0,25.0 212.0,29.0 212.0,21.0" fill="#1a5fb4"/><polyline points="241.0,25 277,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="277.0,25.0 270.0,21.0 270.0,29.0" fill="#1a5fb4"/>
<text x="241" y="19" text-anchor="middle" font-size="10">block</text>
</g>
</svg>

$C$ is the cache access time and $M$ is the main memory access time. $H_r$ and $H_w$ are the hit ratios for reads and writes.

**Read:**

$$T_{\text{read}} = H_r C + (1-H_r)(C + M)$$

On a miss, $M$ brings the block (read allocate) and $C$ reads the data.

**Time for one simultaneous write:**

$$W = \max(t_{\text{cache word}},\ t_{\text{memory word}})$$

It is the larger of the two word update times, normally the main memory time.

**Write, no write allocate** (a missed block is not brought to the cache):

$$T_{\text{write}} = W = M$$

**Write, with write allocate** (the block is brought first, then written):

$$T_{\text{write}} = H_w W + (1-H_w)(M + W)$$

**Average time and efficiency**, with $F_r$ and $F_w$ the fractions of reads and writes:

$$T_{\text{avg}} = F_r T_{\text{read}} + F_w T_{\text{write}}$$

$$\eta = \frac{1}{T_{\text{avg}}} \text{ words per second}$$

If the write hit ratio is 100%, the PDF uses simultaneous access: $T_{\text{read}} = HC + (1-H)M$ and $T_{\text{write}} = W$.

### Write back (copy back)

Only the cache is updated, and the line is marked with a **dirty** (modified) bit. Main memory is updated later, when that block is removed from the cache.

<svg viewBox="0 0 345 134" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<rect x="5" y="8" width="60" height="34" fill="#fff3cd" stroke="#111" stroke-width="1.5"/><text x="35.0" y="29.0" font-size="12">CPU</text>
<rect x="140" y="8" width="64" height="34" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/><text x="172.0" y="29.0" font-size="12">Cache</text>
<rect x="278" y="8" width="62" height="34" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/><text x="309.0" y="29.0" font-size="12">Main</text>
<polyline points="66,25 139,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="139.0,25.0 132.0,21.0 132.0,29.0" fill="#1a5fb4"/>
<text x="102" y="19" text-anchor="middle" font-size="10">write word</text>
<text x="102" y="42" text-anchor="middle" font-size="10">dirty = 1</text>
<polyline points="190,42 190,72 295,72 295,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="295.0,43.0 299.0,50.0 291.0,50.0" fill="#1a5fb4"/>
<text x="242" y="66" text-anchor="middle" font-size="10">write back</text>
<text x="242" y="85" text-anchor="middle" font-size="10">(only if dirty)</text>
<polyline points="325,42 325,108 155,108 155,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/><polygon points="155.0,43.0 159.0,50.0 151.0,50.0" fill="#1a5fb4"/>
<text x="242" y="122" text-anchor="middle" font-size="10">bring the new block (every miss)</text>
</g>
</svg>

A miss costs more if the removed block is dirty:

| Removed block | Time of the miss | Parts |
|---|:-:|---|
| Clean | $C + M$ | Bring the block, access the data |
| Dirty | $C + M + M$ | Write back, bring the block, access the data |

With $d$ as the fraction of dirty blocks:

$$T_{\text{read}} = H_r C + (1-H_r)\,P$$

$$T_{\text{write}} = H_w C + (1-H_w)\,P$$

$$P = d\,(C+2M) + (1-d)(C+M)$$

$$T_{\text{avg}} = F_r T_{\text{read}} + F_w T_{\text{write}}$$

| | Write through | Write back |
|---|---|---|
| Main memory is updated | On every write | When a dirty block is removed |
| Main memory is always current | Yes | No |
| Dirty bit | Not needed | Needed |
| Memory traffic | More | Less |

> [!WARNING]
> $M$ in these formulas is the time for what is moved. A block costs block time, a word costs word time. If a question gives the time per word, multiply by the words in a block for a miss.

## Inclusion and exclusion

This is about two cache levels, L1 (close to the CPU) and L2.

<svg viewBox="0 0 345 132" width="345" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#111">
<text x="84" y="14" text-anchor="middle" font-size="12" font-weight="bold">Inclusive</text>
<text x="260" y="14" text-anchor="middle" font-size="12" font-weight="bold">Exclusive</text>
<ellipse cx="84" cy="66" rx="72" ry="40" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<ellipse cx="72" cy="70" rx="32" ry="19" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="72" y="74" text-anchor="middle" font-size="11">L1</text>
<text x="126" y="62" text-anchor="middle" font-size="11">L2</text>
<ellipse cx="212" cy="66" rx="30" ry="21" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<ellipse cx="296" cy="66" rx="46" ry="38" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="212" y="70" text-anchor="middle" font-size="11">L1</text>
<text x="296" y="70" text-anchor="middle" font-size="11">L2</text>
<text x="84" y="124" text-anchor="middle" font-size="10">capacity = L2</text>
<text x="260" y="124" text-anchor="middle" font-size="10">capacity = L1 + L2</text>
</g>
</svg>

| Event | Inclusive | Exclusive |
|---|---|---|
| Content | Everything in L1 is also in L2 | A block is in L1 or in L2, not in both |
| Hit in L1 | CPU reads L1 only | CPU reads L1 only |
| Miss in L1, hit in L2 | Copy the block from L2 to L1. The block removed from L1 does not involve L2. | Move the block from L2 to L1. The block removed from L1 goes to L2. |
| Miss in both | Copy the block to L2 and L1. A block removed from L2 is also made invalid in L1. A block removed from L1 does not involve L2. | Copy the block to L1 only. |

If a removed L1 block is dirty and L1 is write back, its data must still be written to L2.

> [!NOTE]
> The PDF says that in exclusion the L1 content "should not necessarily be present in L2". That describes a **non-inclusive** cache, where a block may or may not be in both. Strict exclusion means never in both.

## Extra (not in PDF)

### Replacement policies

The PDF names the replacement policy as a performance factor and uses LRU, but does not explain the choices.

| Policy | Removes | Note |
|---|---|---|
| LRU | The block unused for the longest time | A hit changes the order |
| FIFO | The block that entered first | A hit does **not** change the order |
| Random | Any block | Simple hardware |

**Exact LRU bits.** A set of $k$ lines has $k!$ possible orders, so it needs at least $\lceil \log_2 k! \rceil$ bits per set. Many questions use a simple counter of $\log_2 k$ bits per line instead.

**Cyclic access is bad for LRU.** If $k+1$ blocks of one set are used again and again in the same order, a $k$-way LRU set misses every time.

### Arrays and loops

C stores a 2D array row by row. Elements next to each other in a row are in the same block, so a row-wise loop uses each block fully.

1. Find elements per block and blocks per row.
2. Find which rows or arrays share the same sets.
3. Count one miss per block if blocks stay long enough. Otherwise count a miss for every access.

Two arrays whose addresses differ by a multiple of (cache size / ways) map to the same sets.

### Virtually indexed, physically tagged (VIPT) cache

The index comes from the virtual address and the tag from the physical address, so the TLB and the cache are searched together. If index + offset bits are more than the page offset bits, two virtual addresses of the same data (synonyms) can go to different sets. Page colouring avoids this:

$$\text{colours} = \frac{\text{cache size}}{\text{ways} \times \text{page size}}$$

A result of 1 or less means no problem. GATE CSE 2013 (Q52, Q53) asked this.

## Solved examples

### Example 1 (easy): address fields in all three mappings

**Question:** A 32 KB cache has 64-byte blocks. The physical address has 30 bits. Each line has 1 valid bit and 1 dirty bit. Find the address fields for direct, 4-way set associative and fully associative mapping. Find the tag directory size for direct mapping.

**Solution:** Lines $= 2^{15}/2^6 = 2^9 = 512$. Offset = 6 bits.

| Mapping | Tag | Index | Offset |
|---|:-:|:-:|:-:|
| Direct (512 lines) | 15 | 9 | 6 |
| 4-way (128 sets) | 17 | 7 | 6 |
| Fully associative | 24 | 0 | 6 |

Tag directory for direct mapping: $512 \times (15 + 2) = 8704$ bits.

### Example 2 (medium): the same references in three caches

**Question:** Blocks 3, 11, 3, 19, 11, 4, 3 are accessed. The cache is empty at first, has 8 lines and uses LRU. Count the misses for direct, 2-way and fully associative mapping. Classify the misses of the direct mapped cache.

**Solution:** The number in brackets is the line or the set.

| Block | Direct | 2-way | Fully |
|:-:|---|---|---|
| 3 | miss (3) | miss (3) | miss |
| 11 | miss (3) | miss (3) | miss |
| 3 | miss (3) | hit | hit |
| 19 | miss (3) | miss (3), removes 11 | miss |
| 11 | miss (3) | miss (3), removes 3 | hit |
| 4 | miss (4) | miss (0) | miss |
| 3 | miss (3) | miss (3), removes 19 | hit |
| **Misses** | **7** | **6** | **4** |

There are 4 different blocks, so 4 misses are compulsory. The other 3 misses of the direct mapped cache hit in the fully associative cache, so they are **conflict** misses.

### Example 3 (GATE level): row-wise and column-wise loops

**Question:** `int a[64][64]` starts at a block boundary and each `int` has 4 bytes. The data cache is 4 KB, direct mapped, with 64-byte blocks, and is empty at first. Only the array uses it. Find the misses when all elements are read (a) row by row, (b) column by column.

**Solution:** Elements per block: $64/4 = 16$. Cache lines: $4096/64 = 64$. One row is 256 bytes = 4 blocks.

**(a) Row by row.** One miss, then 15 hits. Misses: $4096/16 = 256$, which is **6.25%**.

**(b) Column by column.** Two elements that follow each other are one row (4 blocks) apart. Row $i$ uses line $4i \bmod 64$, so rows 0, 16, 32 and 48 share a line. When the next column starts, row 0 has already been replaced. Every access misses: **4096** misses.

> [!TIP]
> Same work, same cache, 16 times more misses. The loop order is what changed.

### Example 4 (GATE level): write back or write through?

**Question:** A cache has access time 2 ns and hit ratio 0.9 for reads and writes. A block transfer to or from main memory takes 50 ns, and a word write to main memory also takes 50 ns. 25% of the accesses are writes. Find the average time for (a) write back with write allocate, if 30% of the removed blocks are dirty, (b) write through without write allocate.

**Solution:**

(a) Both reads and writes take

$$2 + 0.1\,(50 + 0.3 \times 50) = 8.5\text{ ns}$$

(b) Read: $2 + 0.1 \times 50 = 7$ ns. Write: $\max(2, 50) = 50$ ns.

$$0.75 \times 7 + 0.25 \times 50 = 17.75\text{ ns}$$

## Questions from the PDF, with solutions

Every question of this part of the PDF is here in the PDF's order. Try it first, then open the solution. Page numbers are PDF page numbers (the printed number is one more).

**Question 1** · PDF p. 180 · Practice Q8

Consider a 16 KB direct mapped cache organised into 2 KB data blocks. The physical address of memory is 32 bits. What is the tag size in bits and the line offset (LO)? Assume memory is byte addressable.

- (**a**) 18, 3
- (**b**) 21, 3
- (**c**) 18, 11
- (**d**) 3, 11

<details>
<summary><b>Show solution</b></summary>

Offset: 2 KB $= 2^{11}$ B, so WO = 11 bits.

Lines: $16\text{ KB}/2\text{ KB} = 8 = 2^3$, so LO = 3 bits.

Tag: $32 - 3 - 11 = 18$ bits.

**Answer: (a) 18, 3**

</details>

---

**Question 2** · PDF p. 181 · Practice Q9

A 64 KB direct mapped cache is organised into 32-word blocks. The word length of the CPU is 16 bits. The cache holds a subset of a main memory of 8 GB. Each tag has 1 valid bit and 1 update bit with it. What are the size of the tag directory and the cache memory size in the cache controller?

- (**a**) 19456 bits, 32 MB
- (**b**) 19456 bits, 64 KB
- (**c**) 9728 bits, 64 KB
- (**d**) None of these

<details>
<summary><b>Show solution</b></summary>

Block size: $32 \times 16 / 8 = 64$ bytes, so WO = 6 bits.

Lines: $64\text{ KB}/64\text{ B} = 2^{10}$, so LO = 10 bits.

Physical address: $8\text{ GB} = 2^{33}$ B, so 33 bits. Tag $= 33 - 10 - 6 = 17$ bits.

Tag directory: $2^{10} \times (17 + 2) = 19456$ bits.

Cache memory: $2^{10} \times 2^6 = 64$ KB.

**Answer: (b) 19456 bits, 64 KB**

</details>

---

**Question 3** · PDF p. 182 · GATE CSE 2005 (2 marks)

Consider a direct mapped cache of size 32 KB with block size 32 bytes. The CPU generates 32-bit addresses. The number of bits needed for cache indexing and the number of tag bits are respectively

- (**a**) 10, 17
- (**b**) 10, 22
- (**c**) 15, 17
- (**d**) 5, 17

<details>
<summary><b>Show solution</b></summary>

Offset: $\log_2 32 = 5$ bits. Lines: $2^{15}/2^5 = 2^{10}$, so the index has 10 bits.

Tag: $32 - 10 - 5 = 17$ bits.

**Answer: (a) 10, 17**

The PDF prints (c) 15, 17, because it counts line offset + word offset as the index. Cache indexing selects the line, so the correct answer is (a).

</details>

---

**Question 4** · PDF p. 183 · GATE CSE 2011 (2 marks)

An 8 KB direct-mapped write-back cache is organised as multiple blocks, each of size 32 bytes. The processor generates 32-bit addresses. The cache controller maintains the tag information for each cache block comprising of the following.

- 1 Valid bit
- 1 Modified bit
- As many bits as the minimum needed to identify the memory block mapped in the cache.

What is the total size of memory needed at the cache controller to store meta-data (tags) for the cache?

- (**a**) 4864 bits
- (**b**) 6144 bits
- (**c**) 6656 bits
- (**d**) 5376 bits

<details>
<summary><b>Show solution</b></summary>

Lines: $2^{13}/2^5 = 2^8 = 256$. Index 8 bits, offset 5 bits.

Tag: $32 - 8 - 5 = 19$ bits. With valid and modified bits: 21 bits per line.

$256 \times 21 = 5376$ bits.

**Answer: (d) 5376 bits.** Option (a), 4864, is what you get if you forget the 2 extra bits.

</details>

---

**Question 5** · PDF p. 183 · Practice Q10

Consider a 32-bit CPU which supports a 64 KB direct mapped cache. The cache is organised into 8-word blocks. The memory address $(\text{FCD846})_H$ is mapped to cache line number

- (**a**) $(6C2)_H$
- (**b**) $(7C5)_H$
- (**c**) $(7C2)_H$
- (**d**) $(6C5)_H$

<details>
<summary><b>Show solution</b></summary>

A word is 32 bits = 4 bytes, so a block has $8 \times 4 = 32$ bytes. WO = 5 bits.

Lines: $2^{16}/2^5 = 2^{11}$, so LO = 11 bits.

FCD846 in binary, split as tag, line, offset:

| Tag (8) | Line (11) | Offset (5) |
|:-:|:-:|:-:|
| 11111100 | 11011000010 | 00110 |

Line: 110 1100 0010 = 6C2.

**Answer: (a) $(6C2)_H$**

</details>

---

**Question 6** · PDF p. 184 · GATE CSE 2017 Set 2 (2 marks)

Consider a machine with a byte addressable main memory of $2^{32}$ bytes divided into blocks of size 32 bytes. Assume that a direct mapped cache having 512 cache lines is used with this machine. The size of the tag field in bits is ______.

<details>
<summary><b>Show solution</b></summary>

Address 32 bits, offset 5 bits, line 9 bits.

Tag: $32 - 9 - 5 =$ **18 bits**

The PDF labels this question GATE 2005. It is from GATE CSE 2017 Set 2.

</details>

---

**Question 7** · PDF p. 187–188 · Practice Q11

Consider a cache with a capacity of 64 KB, 8-way set associative, with a block size of 32 bytes. The processor sends a 32-bit address to the cache controller. Each tag directory entry contains 2 valid bits and 1 replacement bit. Then the size of the cache tag directory is ______ K bits.

<details>
<summary><b>Show solution</b></summary>

Lines: $2^{16}/2^5 = 2^{11}$. Sets: $2^{11}/8 = 2^8$.

Tag: $32 - 8 - 5 = 19$ bits. Entry: $19 + 2 + 1 = 22$ bits.

$2^{11} \times 22 =$ **44 K bits**

</details>

---

**Question 8** · PDF p. 188–189 · Practice Q12

Consider a 4-way set associative cache with a capacity of 512 bytes. The CPU generates a 32-bit physical address and the block size is 16 bytes. Calculate

(a) the number of bits in the tag field,

(b) the size of the tag directory.

<details>
<summary><b>Show solution</b></summary>

Lines: $512/16 = 32$. Sets: $32/4 = 8$, so SO = 3 bits. WO = 4 bits.

(a) Tag: $32 - 3 - 4 =$ **25 bits**

(b) Tag directory: $32 \times 25 =$ **800 bits**

</details>

---

**Question 9** · PDF p. 189–191 · Practice Q13

Consider a system implementing a 2-way set associative cache with $2^7$ blocks. It uses the least recently used policy for replacement. Conflict misses occur when two or more blocks contend for the same cache set. A first reference miss occurs when a block is accessed for the very first time. The memory access sequence

(0, 64, 128, 64, 0, 64, 128, 64, 1, 65, 129, 65, 1, 65, 129, 65)

is repeated 2 times. The number of cache conflict misses and the miss ratio in the cache are ______, ______.

- (**a**) 16, 50.00%
- (**b**) 10, 62.50%
- (**c**) 14, 47.25%
- (**d**) 18, 56.25%

<details>
<summary><b>Show solution</b></summary>

Sets: $128/2 = 64$. Blocks 0, 64, 128 go to set 0. Blocks 1, 65, 129 go to set 1.

Set 0, first pass: 0 first, 64 first, 128 first, 64 hit, 0 conflict, 64 hit, 128 conflict, 64 hit. That is 2 conflict misses.

Set 0, second pass: 0 miss, 64 hit, 128 miss, 64 hit, 0 miss, 64 hit, 128 miss, 64 hit. That is 4 conflict misses.

Set 1 behaves in the same way.

- First reference misses: 6 (blocks 0, 64, 128, 1, 65, 129)
- Conflict misses: $2 \times (2 + 4) = 12$
- Total misses: 18 of 32, miss ratio $18/32 = 56.25\%$

**Correct values: 12 conflict misses and 56.25%. No option gives both.**

The PDF marks (c) 14, 47.25%. It has two mistakes:

- It counts the first access to 128 and to 129 as conflict misses. By the question's own definition they are first reference misses.
- $18/32$ is 56.25%, not 47.25%.

Option (d) has the correct ratio, but its 18 is the total number of misses.

The PDF also prints "27 blocks" for $2^7$ and "165" for "1, 65" in the sequence.

</details>

---

**Question 10** · PDF p. 191 · GATE CSE 2013 (1 mark)

In a $k$-way set associative cache, the cache is divided into $v$ sets, each of which consists of $k$ lines. The lines of a set are placed in sequence one after another. The lines in set $s$ are sequenced before the lines in set $(s+1)$. The main memory blocks are numbered 0 onwards. The main memory block numbered $j$ must be mapped to any one of the cache lines from

- (**a**) $(j \bmod v) * k$ to $(j \bmod v) * k + (k-1)$
- (**b**) $(j \bmod v)$ to $(j \bmod v) + (k-1)$
- (**c**) $(j \bmod k)$ to $(j \bmod k) + (v-1)$
- (**d**) $(j \bmod k) * v$ to $(j \bmod k) * v + (v-1)$

<details>
<summary><b>Show solution</b></summary>

There are $v$ sets, so block $j$ goes to set $j \bmod v$.

Each earlier set uses $k$ lines, so this set starts at line $(j \bmod v) \times k$. It has $k$ lines, so it ends $k-1$ later.

**Answer: (a)**

</details>

---

**Question 11** · PDF p. 192 · GATE CSE 2016 Set 2 (2 marks)

The width of the physical address on a machine is 40 bits. The width of the tag field in a 512 KB 8-way set associative cache is ______ bits.

<details>
<summary><b>Show solution</b></summary>

The block size is not given, and it is not needed. Let the block have $2^w$ bytes.

Sets: $\dfrac{2^{19}}{2^w \times 2^3} = 2^{16-w}$. Index + offset $= (16-w) + w = 16$ bits.

Tag: $40 - 16 =$ **24 bits**

</details>

---

**Question 12** · PDF p. 194–195 · Practice Q14

Consider the following parameters.

- Cache memory size = 64 KB
- Block size = 32 bytes
- Physical address = 34 bits

Calculate the tag directory size in (a) direct mapping, (b) fully associative mapping, (c) 8-way set associative mapping.

<details>
<summary><b>Show solution</b></summary>

Lines: $2^{16}/2^5 = 2^{11}$. WO = 5 bits.

| | Index | Tag | Size |
|---|:-:|:-:|---|
| (a) Direct | 11 | 18 | $2^{11}\times18$ = **36 K bits** |
| (b) Fully | 0 | 29 | $2^{11}\times29$ = **58 K bits** |
| (c) 8-way | 8 | 21 | $2^{11}\times21$ = **42 K bits** |

</details>

---

**Question 13** · PDF p. 195–196 · Practice Q15

Consider a fully associative cache of size 16 KB with 4 KB data blocks. Consider the following block references: 8, 13, 16, 6, 8, 15, 20, 23, 29, 27, 23, 16, 20. What is the hit ratio if the cache is initially empty and uses LRU (least recently used)?

<details>
<summary><b>Show solution</b></summary>

Lines: $16/4 = 4$.

| Reference | Result | Cache after it (oldest first) |
|:-:|:-:|---|
| 8 | miss | 8 |
| 13 | miss | 8, 13 |
| 16 | miss | 8, 13, 16 |
| 6 | miss | 8, 13, 16, 6 |
| 8 | **hit** | 13, 16, 6, 8 |
| 15 | miss | 16, 6, 8, 15 |
| 20 | miss | 6, 8, 15, 20 |
| 23 | miss | 8, 15, 20, 23 |
| 29 | miss | 15, 20, 23, 29 |
| 27 | miss | 20, 23, 29, 27 |
| 23 | **hit** | 20, 29, 27, 23 |
| 16 | miss | 29, 27, 23, 16 |
| 20 | miss | 27, 23, 16, 20 |

Hit ratio: $2/13 =$ **15.38%**

</details>

---

**Question 14** · PDF p. 196 · GATE CSE 2019 (1 mark)

A certain processor uses a fully associative cache of size 16 KB. The cache block size is 16 bytes. Assume that the main memory is byte addressable and uses a 32-bit address. How many bits are required for the Tag and the Index fields respectively in the addresses generated by the processor?

- (**a**) 24 bits and 0 bits
- (**b**) 28 bits and 4 bits
- (**c**) 24 bits and 4 bits
- (**d**) 28 bits and 0 bits

<details>
<summary><b>Show solution</b></summary>

Fully associative: no index field, so 0 bits.

Offset: 4 bits. Tag: $32 - 4 = 28$ bits.

**Answer: (d) 28 bits and 0 bits**

The PDF labels this question GATE 2016 Set 2. It is from GATE CSE 2019.

</details>

---

**Question 15** · PDF p. 198–199 · Practice Q16

Consider a 512 KB cache. The block size is 32 bytes and the CPU generates a 35-bit physical address. Calculate

1. the number and size of MUX in direct mapping and in a 4-way set associative cache,
2. the number and size of comparators in all three mapping techniques,
3. the number of OR gates and their input size in the 4-way set associative and the fully associative cache.

<details>
<summary><b>Show solution</b></summary>

Lines: $2^{19}/2^5 = 2^{14}$. Offset = 5 bits. 4-way sets: $2^{14}/2^2 = 2^{12}$. In the 4-way cache the number of MUX is $4 \times 18 = 72$.

| | Direct | 4-way | Fully |
|---|:-:|:-:|:-:|
| Tag, index | 16, 14 | 18, 12 | 30, 0 |
| MUX | 16 | 72 | 0 |
| MUX size | $2^{14} : 1$ | $2^{12} : 1$ | – |
| Comparators | 1 | 4 | $2^{14}$ |
| Size (bits) | 16 | 18 | 30 |
| OR gates | 0 | 1 | 1 |
| OR inputs | – | 4 | $2^{14}$ |

</details>

---

**Question 16** · PDF p. 199 · GATE CSE 2006 (2 marks)

Consider two cache organizations. The first one is 32 KB 2-way set associative with 32-byte block size. The second one is of the same size but direct mapped. The size of an address is 32 bits in both cases. A 2-to-1 multiplexer has a latency of 0.6 ns while a $k$-bit comparator has a latency of $k/10$ ns. The hit latency of the set associative organization is $h_1$ while that of the direct mapped one is $h_2$. The value of $h_1$ is:

- (**a**) 2.4 ns
- (**b**) 2.3 ns
- (**c**) 1.8 ns
- (**d**) 1.7 ns

<details>
<summary><b>Show solution</b></summary>

Sets: $2^{15}/(2 \times 2^5) = 2^9$. Tag: $32 - 9 - 5 = 18$ bits.

Comparator: $18/10 = 1.8$ ns. The 2-to-1 MUX then selects the data of the correct way: 0.6 ns.

$h_1 = 1.8 + 0.6 = 2.4$ ns

**Answer: (a) 2.4 ns**

The same paper also asked for $h_2$. The direct mapped cache has 10 index bits and a 17-bit tag, and it has no way to select. So $h_2 = 17/10 = 1.7$ ns.

> [!NOTE]
> This question uses only the delays it gives: the comparator and the MUX between the two ways. Use the general formulas of this page only when the question gives the MUX for the tag, the comparator and the OR gate delays.

</details>

---

**Question 17** · PDF p. 201 · GATE CSE 2017 Set 1 (2 marks)

Consider a 2-way set associative cache with 256 blocks and uses LRU replacement. Initially the cache is empty. Conflict misses are those misses which occur due to the contention of multiple blocks for the same cache set. Compulsory misses occur due to first time access to the block. The following sequence of accesses to memory blocks

(0, 128, 256, 128, 0, 128, 256, 128, 1, 129, 257, 129, 1, 129, 257, 129)

is repeated 10 times. The number of conflict misses experienced by the cache is ______.

<details>
<summary><b>Show solution</b></summary>

Sets: $256/2 = 128$. Blocks 0, 128, 256 go to set 0. Blocks 1, 129, 257 go to set 1.

**First pass, set 0:** 0 first, 128 first, 256 first, 128 hit, 0 conflict, 128 hit, 256 conflict, 128 hit. So 2 conflict misses.

**Every later pass, set 0:** 0 miss, 128 hit, 256 miss, 128 hit, 0 miss, 128 hit, 256 miss, 128 hit. So 4 conflict misses.

One set: $2 + 9 \times 4 = 38$. Two sets: $2 \times 38 =$ **76**

</details>

---

**Question 18** · PDF p. 201–202 · Practice Q17

Consider a 2-way set associative cache with block size 4 B and cache size 16 B. The CPU requests main memory blocks in the following order:

4, 0, 8, 12, 16, 4, 12, 0, 5, 3, 1, 2, 4, 5, 0, 12 and 5.

The cache is initially empty. Using the LRU policy, calculate the (a) conflict misses, (b) capacity misses, (c) compulsory (cold) misses.

<details>
<summary><b>Show solution</b></summary>

Lines: $16/4 = 4$. Sets: $4/2 = 2$. Even blocks go to set 0, odd blocks to set 1.

To separate capacity and conflict misses, run a fully associative LRU cache of 4 lines beside it.

| Block | 2-way | Full | Type |
|:-:|:-:|:-:|---|
| 4 | miss | miss | compulsory |
| 0 | miss | miss | compulsory |
| 8 | miss | miss | compulsory |
| 12 | miss | miss | compulsory |
| 16 | miss | miss | compulsory |
| 4 | miss | miss | capacity |
| 12 | miss | hit | **conflict** |
| 0 | miss | miss | capacity |
| 5 | miss | miss | compulsory |
| 3 | miss | miss | compulsory |
| 1 | miss | miss | compulsory |
| 2 | miss | miss | compulsory |
| 4 | miss | miss | capacity |
| 5 | miss | miss | capacity |
| 0 | miss | miss | capacity |
| 12 | miss | miss | capacity |
| 5 | **hit** | – | – |

Total: 16 misses and 1 hit.

| Type | Standard method | PDF's answer |
|---|:-:|:-:|
| Compulsory | 9 | 9 |
| Capacity | 6 | 4 |
| Conflict | 1 | 3 |

**The PDF's split is different.** It calls the misses on 4, 12, 0 (while set 1 was still empty) conflict misses, and the last four misses (when the whole cache was full) capacity misses. That gives (a) 3, (b) 4, (c) 9. The standard method compares with a fully associative cache and gives (a) 1, (b) 6, (c) 9. Compulsory misses and the total are the same in both.

</details>

---

**Question 19** · PDF p. 206–207 · Practice Q18

Consider a 64 KB 4-way set associative write through cache. The CPU generates a 34-bit physical address. 20% are write requests and the remaining are read requests. The hit ratios of read and write operations are 50% and 60%. The cache access time is 100 ns and the main memory access time is 950 ns. What is the average memory access time when considering both read and write operations?

<details>
<summary><b>Show solution</b></summary>

The block size is not given, so take 1 word. Write allocate is used.

Read: $0.5 \times 100 + 0.5\,(100 + 950) = 50 + 525 = 575$ ns

Simultaneous write: $W = \max(100, 950) = 950$ ns

Write: $0.6 \times 950 + 0.4\,(950 + 950) = 570 + 760 = 1330$ ns

Average: $0.8 \times 575 + 0.2 \times 1330 = 460 + 266 =$ **726 ns**

The cache size, the ways and the address length are not needed.

</details>

---

**Question 20** · PDF p. 207–208 · Practice Q19

Consider a write back cache used with a 36-bit CPU. The size of the cache is 32 KB. The CPU generates 60% read requests and 40% write requests. The access times of cache and main memory are 60 ns and 800 ns respectively. When a miss occurs, an 8-word data block is transferred from physical memory to the cache. The hit ratios of read and write operations are 60% and 80%. What is the average memory access time?

<details>
<summary><b>Show solution</b></summary>

The question does not give the fraction of dirty blocks. The PDF takes it equal to the fraction of writes: dirty 40%, clean 60%. It also takes 800 ns as the time for a block.

Clean miss: $60 + 800 = 860$ ns. Dirty miss: $60 + 800 + 800 = 1660$ ns.

Average miss: $0.4 \times 1660 + 0.6 \times 860 = 664 + 516 = 1180$ ns

Read: $0.6 \times 60 + 0.4 \times 1180 = 36 + 472 = 508$ ns

Write: $0.8 \times 60 + 0.2 \times 1180 = 48 + 236 = 284$ ns

Average: $0.6 \times 508 + 0.4 \times 284 = 304.8 + 113.6 =$ **418.4 ns**

</details>

---

**Question 21** · PDF p. 208–209 · Practice Q20

Consider a cache memory of size 16 KB with a block size of 2 words. The cache uses the write through protocol. The access times of cache memory and main memory are 20 ns and 250 ns respectively. The hit ratios of read and write operations are 80% and 60% respectively. If the read cycle time is $X$ ns and the write cycle time is $Y$ ns, calculate $X + 6Y$ in nanoseconds.

- (**a**) 1420 ns
- (**b**) 295 ns
- (**c**) 258 ns
- (**d**) 790 ns

<details>
<summary><b>Show solution</b></summary>

Here 250 ns is the time for a **block** of 2 words. So one word takes $250/2 = 125$ ns.

Read: $X = 0.8 \times 20 + 0.2\,(20 + 250) = 16 + 54 = 70$ ns

Simultaneous write of one word: $W = \max(20, 125) = 125$ ns

Write with write allocate: $Y = 0.6 \times 125 + 0.4\,(250 + 125) = 75 + 150 = 225$ ns

$X + 6Y = 70 + 1350 = 1420$ ns

**Answer: (a) 1420 ns**

The PDF prints "Max(20 ns, 2502)"; it means $\max(20, 250/2)$.

</details>


## Common traps

- The number of tags is the number of **lines**, not sets.
- "Index" in GATE is the line or set number. The offset is separate.
- Convert words to bytes before finding the offset. An 8-word block of 4-byte words has a 5-bit offset.
- Word-addressable memory: the offset is $\log_2(\text{words per block})$, and the address length also counts words.
- For an address, first divide by the block size to get the block number, then take mod. For a given *block* number, only take mod.
- The first access to a block is a compulsory miss, even if it replaces another block.
- Valid, dirty and replacement bits are counted only when the question gives them.
- A higher associativity does not always reduce misses. A cyclic pattern with LRU can miss every time.

## How GATE asks it

All 39 cache mapping questions of 2007 to 2026 are on the COA **PYQs** page (03.08). They follow a few patterns.

| Pattern | Seen in |
|---|---|
| Tag, set and offset bits | 2007, 2014 Set 2, 2016 Set 2, 2017 Set 2, 2018, 2019, 2021, 2023, 2025 Set 2 |
| Tag directory size | 2008, 2011, 2012, 2025 Set 1 |
| Which set or line gets an address | 2013, 2015 Set 3, 2020, 2022, 2026 Set 2 |
| Effect of changing ways or block size | 2014 Set 2, 2017 Set 1, 2026 Set 1 |
| LRU trace, conflict misses | 2009, 2014 Set 1, 2017 Set 1 |
| Array and loop misses | 2007, 2008, 2022 |
| Write policy and inclusion | 2008, 2021 Set 2, 2022, 2024 Set 1 |
| Cache with virtual memory | 2013, 2026 Set 1 |

## Summary

- Address = tag + index + offset. Direct uses the line as index, set associative uses the set, fully associative has no index.
- $\text{line} = B \bmod L$ and $\text{set} = B \bmod S$.
- Tag directory = lines × (tag + extra bits).
- Hit latency: direct needs MUX + comparator; set associative needs MUX + comparator + OR; fully associative needs comparator + OR.
- Compulsory misses fall with a larger block, capacity misses with a larger cache, conflict misses with more ways.
- Write through updates memory on every write. Write back uses a dirty bit and updates memory on replacement.
- Performance of a cache depends on its size, block size, levels, mapping, replacement policy and update policy.
