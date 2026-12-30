---
title: System Calls, Processes and Threads
---

This topic is about how a program asks the kernel for service (system calls), what a running program looks like to the OS (process), and how one process runs several flows of control (threads). **Counting `fork()` processes, process states, and what threads share are the exam part.**

## What an operating system does

An **operating system (OS)** is the software between the user and the hardware. It manages memory, processes, files and devices.

<svg viewBox="0 0 330 150" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="20" y="6" width="56" height="24" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="48.0" y="22.0" text-anchor="middle" font-size="10" fill="#111">User 1</text>
<polyline points="48,30 48,46" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="88" y="6" width="56" height="24" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="116.0" y="22.0" text-anchor="middle" font-size="10" fill="#111">User 2</text>
<polyline points="116,30 116,46" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="156" y="6" width="56" height="24" rx="12" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="184.0" y="22.0" text-anchor="middle" font-size="10" fill="#111">User 3</text>
<polyline points="184,30 184,46" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="10" y="46" width="190" height="32" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="105.0" y="66.0" text-anchor="middle" font-size="11" fill="#111">Application software</text>
<text x="208" y="66" text-anchor="start" font-size="10" fill="#111">any user program</text>
<rect x="10" y="78" width="190" height="32" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="105.0" y="98.0" text-anchor="middle" font-size="11" fill="#111">Operating system</text>
<text x="208" y="98" text-anchor="start" font-size="10" fill="#111">resource manager</text>
<rect x="10" y="110" width="190" height="32" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="105.0" y="130.0" text-anchor="middle" font-size="11" fill="#111">Hardware</text>
<text x="208" y="130" text-anchor="start" font-size="10" fill="#111">CPU and devices</text>
</g>
</svg>

- It is a **resource manager (allocator)**: it decides which process gets the CPU and which gets an I/O device.
- Applications reach the hardware only through the OS, using **system calls**. Different services have different system calls.

**Goals**

| Goal | Meaning |
|---|---|
| Convenience (usually primary) | The user can run programs easily, without handling scheduling or machine code |
| Efficiency (usually secondary) | Resources are not left idle |

The order depends on the purpose of the OS. A common example: Windows puts convenience first, Linux puts efficiency first. The design of an OS also depends directly on the computer architecture.

**Functions**

1. **Process management.** Many processes are ready but one CPU runs one at a time. The OS schedules them so that each gets a fair chance and none is favoured without reason. Example algorithms: FCFS, round robin.
2. **Memory management.** A process must be in main memory to run. The OS allocates memory to it and takes the memory back when it ends.
3. **I/O device management.** A process cannot touch a device directly. It asks the OS.
4. **File management.** The file system manages files and folders (directories).

**Services given to users and programs**

| Service | What the OS does |
|---|---|
| User interface | Batch interface, command line or GUI, easy enough for a new user |
| Program execution | Loads a program into memory and runs it |
| File-system manipulation | Read, write, create and delete files |
| I/O operations | Accesses devices for the user, because direct control would break protection |
| Error detection | Detects errors in the CPU, memory, I/O devices or network and takes proper action |
| Protection and security | Lets a user or process reach only the resources meant for it |

Services make programming easier. The exact set differs from one OS to another.

## Uniprogramming, multiprogramming and multitasking

<svg viewBox="0 0 340 176" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="51" y="14" text-anchor="middle" font-size="11" fill="#111" font-weight="bold">Uniprogramming</text>
<rect x="6" y="22" width="90" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="51.0" y="39.0" text-anchor="middle" font-size="11" fill="#111">OS</text>
<rect x="6" y="48.0" width="90" height="84.0" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="51.0" y="94.0" text-anchor="middle" font-size="11" fill="#111">P1</text>
<circle cx="136" cy="62" r="17" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="136" y="66" text-anchor="middle" font-size="9" fill="#111">CPU</text>
<polyline points="96,90.0 122,72" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="122,72 114.1,73.2 118.1,79.0" fill="#1a5fb4"/>
<text x="51" y="146" text-anchor="middle" font-size="10" fill="#111">Main memory</text>
<text x="76" y="166" text-anchor="middle" font-size="10" fill="#111">Disk: P2, P3, P4, P5</text>
<text x="225" y="14" text-anchor="middle" font-size="11" fill="#111" font-weight="bold">Multiprogramming</text>
<rect x="180" y="22" width="90" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="225.0" y="39.0" text-anchor="middle" font-size="11" fill="#111">OS</text>
<rect x="180" y="48.0" width="90" height="28.0" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="225.0" y="66.0" text-anchor="middle" font-size="11" fill="#111">P1</text>
<rect x="180" y="76.0" width="90" height="28.0" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="225.0" y="94.0" text-anchor="middle" font-size="11" fill="#111">P2</text>
<rect x="180" y="104.0" width="90" height="28.0" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="225.0" y="122.0" text-anchor="middle" font-size="11" fill="#111">P3</text>
<circle cx="310" cy="62" r="17" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="310" y="66" text-anchor="middle" font-size="9" fill="#111">CPU</text>
<polyline points="270,62.0 296,72" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="296,72 290.5,66.2 288.0,72.7" fill="#1a5fb4"/>
<text x="225" y="146" text-anchor="middle" font-size="10" fill="#111">Main memory</text>
<text x="250" y="166" text-anchor="middle" font-size="10" fill="#111">Disk: P4, P5</text>
</g>
</svg>

**Uniprogramming:** only one program is in memory and runs at once. When it waits for I/O the CPU is idle, so much CPU time is wasted. Used in old computers and mobiles; examples are early batch systems and MS-DOS.

**Multiprogramming:** several ready programs stay in main memory together. When the running process needs I/O, it is blocked and waits in an I/O queue, and the OS gives the CPU to another ready process. Only one process runs on one CPU at a time, so the CPU is switched between them (**context switching**: save the state of one process or thread so that it can resume later). Example: Windows 7, 8, 10 and other modern systems.

- **Advantages:** throughput rises (**throughput** = jobs completed per unit time), CPU idle time falls.
- **Disadvantages:** needs memory management, needs CPU scheduling, and tracking all processes is complex.

**Kinds of multiprogramming**

- **Non-preemptive:** the process gives up the CPU by itself: it needs I/O, makes a (blocking) system call, or finishes. Drawbacks: starvation and poor response time. Example: Windows 3.0, 3.11.
- **Preemptive:** the OS can take the CPU away: the time quantum ends (round robin) or a higher-priority process arrives. The CPU is also freed when the process asks for I/O. Example: modern systems.
- **Single user:** all programs in memory come from one user. Example: MS-DOS, Palm OS, Windows XP.
- **Multi user:** programs come from several users. Example: Unix, Linux, web servers.

**Hardware support that multiprogramming needs**

1. **Address translation:** logical address → physical (main memory) address, so processes stay separate.
2. **DMA:** a device transfers data independently, at the same time as the CPU works.
3. **Two CPU modes:** user mode and kernel mode.

**Multitasking (time sharing)** extends multiprogramming: context switching **plus a time quantum**. Each job runs for at most one quantum and goes back to the queue.

<svg viewBox="0 0 330 130" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="14" y="10" width="64" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="46.0" y="25.0" text-anchor="middle" font-size="11" fill="#111">J1</text>
<rect x="14" y="32" width="64" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="46.0" y="47.0" text-anchor="middle" font-size="11" fill="#111">J2</text>
<rect x="14" y="54" width="64" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="46.0" y="69.0" text-anchor="middle" font-size="11" fill="#111">J3</text>
<rect x="14" y="76" width="64" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="46.0" y="91.0" text-anchor="middle" font-size="11" fill="#111">J4</text>
<rect x="14" y="98" width="64" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="46.0" y="113.0" text-anchor="middle" font-size="11" fill="#111">J1</text>
<rect x="200" y="20" width="70" height="50" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<circle cx="235" cy="45" r="17" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="235" y="49" text-anchor="middle" font-size="11" fill="#111">J1</text>
<text x="235" y="84" text-anchor="middle" font-size="10" fill="#111">CPU</text>
<polyline points="78,21 199,36" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="199,36 192.3,31.7 191.4,38.6" fill="#1a5fb4"/>
<polyline points="200,64 79,109" fill="none" stroke="#1a5fb4" stroke-width="1.5" stroke-dasharray="4 3"/>
<polygon points="79,109 87.0,109.8 84.5,103.2" fill="#1a5fb4"/>
<text x="150" y="112" text-anchor="middle" font-size="9.5" fill="#111">after 2 ms, back to the end</text>
<text x="140" y="20" text-anchor="middle" font-size="9.5" fill="#111">quantum = 2 ms</text>
</g>
</svg>

- Switching is so fast that a text editor, a browser and a music player seem to run at the same time.
- It needs several processes but only **one** processor. Using several processors to run instructions truly in parallel is **multiprocessing**.

> [!IMPORTANT]
> Multiprogramming switches when the process **waits**. Multitasking switches when the process waits **or its quantum ends**.

## System calls

A **system call** is a request to the kernel to do something the program may not do itself. It is the interface to the services of the OS. The routines are typically written in C or C++, with some assembly.

Even a small job uses many system calls. Copying a source file to a destination file:

```text
Acquire the input file name:   write prompt to screen, accept input
Acquire the output file name:  write prompt to screen, accept input
Open the input file            (if it does not exist: abort)
Create the output file
Loop
    read from the input file
    write to the output file
until read fails (end of file)
Close both files
Terminate normally
```

Most users never see this detail, because programmers write to an **API (Application Programming Interface)**: a set of functions available to the programmer, with the parameters each one takes and the values it returns. The library function then makes the system call.

### How a system call is handled

<svg viewBox="0 0 340 196" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="4" width="120" height="28" rx="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="22.0" text-anchor="middle" font-size="11" fill="#111">User application</text>
<polyline points="130,32 130,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="130,61 133.5,53.8 126.5,53.8" fill="#1a5fb4"/>
<polyline points="210,62 210,33" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="210,33 206.5,40.2 213.5,40.2" fill="#1a5fb4"/>
<text x="122" y="51" text-anchor="end" font-size="10" fill="#111">open( )</text>
<text x="218" y="51" text-anchor="start" font-size="10" fill="#111">status</text>
<rect x="80" y="62" width="180" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="78.0" text-anchor="middle" font-size="11" fill="#111">System call interface</text>
<polyline points="0,74 80,74" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<polyline points="260,74 340,74" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="4" y="68" text-anchor="start" font-size="9.5" fill="#111">User mode</text>
<text x="4" y="88" text-anchor="start" font-size="9.5" fill="#111">Kernel mode</text>
<rect x="110" y="102" width="34" height="18" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="127.0" y="115.0" text-anchor="middle" font-size="10" fill="#111">0</text>
<rect x="110" y="120" width="34" height="18" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="127.0" y="133.0" text-anchor="middle" font-size="10" fill="#111">1</text>
<rect x="110" y="138" width="34" height="18" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="127.0" y="151.0" text-anchor="middle" font-size="10" fill="#111">…</text>
<rect x="110" y="156" width="34" height="18" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="127.0" y="169.0" text-anchor="middle" font-size="10" fill="#111">i</text>
<rect x="110" y="174" width="34" height="18" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="127.0" y="187.0" text-anchor="middle" font-size="10" fill="#111">…</text>
<polyline points="95,86 95,165 109,165" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="109,165 101.8,161.5 101.8,168.5" fill="#1a5fb4"/>
<polyline points="144,165 189,165" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="189,165 181.8,161.5 181.8,168.5" fill="#1a5fb4"/>
<rect x="190" y="148" width="144" height="34" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="262.0" y="163.0" text-anchor="middle" font-size="10" fill="#111">Code that implements</text>
<text x="262.0" y="175.0" text-anchor="middle" font-size="10" fill="#111">open( )</text>
<text x="150" y="116" text-anchor="start" font-size="9.5" fill="#111">table indexed by call number</text>
</g>
</svg>

1. The run-time support system (library) of the language gives an interface to the system calls.
2. Each system call has a **number**. The system call interface keeps a **table indexed by this number**, finds the kernel routine, runs it in kernel mode, and returns its status.
3. The caller does not need to know how the call works inside. It only follows the API and looks at the result.

### Passing parameters to the OS

| Method | How | Note |
|---|---|---|
| Registers | Values are put in registers | Fastest, but only for few, small parameters |
| Block or table | Parameters are stored in memory and the **address of the block** goes in a register | No limit on number or size |
| Stack | The program pushes them, the OS pops them | No limit on number or size |

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="24" width="120" height="96" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="66" y="16" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">User program</text>
<text x="14" y="44" text-anchor="start" font-size="10" fill="#111">X: parameters</text>
<text x="14" y="72" text-anchor="start" font-size="10" fill="#111">load address X</text>
<text x="14" y="92" text-anchor="start" font-size="10" fill="#111">system call 13</text>
<rect x="148" y="8" width="50" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="173.0" y="25.0" text-anchor="middle" font-size="11" fill="#111">X</text>
<text x="173" y="48" text-anchor="middle" font-size="9.5" fill="#111">register</text>
<rect x="220" y="24" width="114" height="96" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="277" y="16" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Operating system</text>
<rect x="220" y="50" width="114" height="44" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="277.0" y="70.25" text-anchor="middle" font-size="9.5" fill="#111">code for call 13</text>
<text x="277.0" y="81.75" text-anchor="middle" font-size="9.5" fill="#111">uses X from register</text>
<polyline points="104,68 136,68 136,21 147,21" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="147,21 139.8,17.5 139.8,24.5" fill="#1a5fb4"/>
<polyline points="198,21 209,21 209,62 219,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="219,62 211.8,58.5 211.8,65.5" fill="#1a5fb4"/>
<polyline points="104,88 219,88" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="219,88 211.8,84.5 211.8,91.5" fill="#1a5fb4"/>
<text x="170" y="140" text-anchor="middle" font-size="10" fill="#111">Only the address X travels in the register</text>
</g>
</svg>

### Types of system calls

| Type | Calls |
|---|---|
| Process control | end, abort · load, execute · create process, terminate process · wait for time · wait event, signal event · allocate and free memory |
| File management | create file, delete file · open, close · read, write, reposition |
| Device management | request device, release device · get and set device attributes |
| Information maintenance | get and set time or date · get and set system data |
| Communication | create and delete communication connection · send and receive messages · transfer status information |

### Four calls to know

| Call | Purpose |
|---|---|
| `fork()` | Creates a child process, a copy of the caller |
| `exec()` | Replaces the program of the calling process with another executable file. The process stays the same, the program changes |
| `wait()` | Suspends the parent until a child finishes. Used when the parent depends on the result of the child |
| `exit()` | Ends the process. The OS takes back its resources |

## Dual mode: user mode and kernel mode

The CPU works in one of two modes, shown by a hardware **mode bit** (kept in the program status word, PSW).

| | Kernel mode (privileged) | User mode (non-privileged) |
|---|---|---|
| Mode bit | **0** | **1** |
| Access to hardware | Full, unrestricted | Limited |
| What runs | The core of the OS | User applications |
| If it crashes | Fatal for the whole system | Recoverable; only that program ends |
| Preemption | Classic model: kernel code runs without preemption | Preemptive |

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="8" width="86" height="34" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="47.0" y="23.0" text-anchor="middle" font-size="10" fill="#111">Process</text>
<text x="47.0" y="35.0" text-anchor="middle" font-size="10" fill="#111">executing</text>
<rect x="124" y="8" width="86" height="34" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="167.0" y="23.0" text-anchor="middle" font-size="10" fill="#111">Makes a</text>
<text x="167.0" y="35.0" text-anchor="middle" font-size="10" fill="#111">system call</text>
<rect x="248" y="8" width="88" height="34" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="292.0" y="23.0" text-anchor="middle" font-size="10" fill="#111">Returns from</text>
<text x="292.0" y="35.0" text-anchor="middle" font-size="10" fill="#111">system call</text>
<polyline points="90,25 123,25" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="123,25 115.8,21.5 115.8,28.5" fill="#1a5fb4"/>
<polyline points="0,76 340,76" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="4" y="70" text-anchor="start" font-size="9.5" fill="#111">User mode, bit = 1</text>
<text x="4" y="90" text-anchor="start" font-size="9.5" fill="#111">Kernel mode, bit = 0</text>
<rect x="170" y="108" width="110" height="32" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="225.0" y="122.0" text-anchor="middle" font-size="10" fill="#111">Execute the</text>
<text x="225.0" y="134.0" text-anchor="middle" font-size="10" fill="#111">system call</text>
<polyline points="167,42 200,107" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="200,107 199.8,99.0 193.6,102.2" fill="#1a5fb4"/>
<polyline points="250,107 290,43" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="290,43 283.2,47.3 289.1,51.0" fill="#1a5fb4"/>
<text x="184" y="60" text-anchor="start" font-size="9.5" fill="#111">trap: 1→0</text>
<text x="300" y="100" text-anchor="middle" font-size="9.5" fill="#111">return: 0→1</text>
</g>
</svg>

- **Privileged instructions** run only in kernel mode. In user mode they are treated as illegal and cause a trap. Examples: I/O control, interrupt management.
- At start-up the hardware is in **kernel mode**. The OS is loaded, and it starts user programs in **user mode**.
- On an interrupt or system call the mode bit changes **1 → 0** and the service routine (ISR) runs. This entry into the kernel is also called a **supervisory (supervisor) call**. When it finishes, the bit changes **0 → 1** and control returns to the program.
- So the OS does its work only in kernel mode.

> [!WARNING]
> The **hardware** changes the bit to 0 while it takes the trap or interrupt. The way back is a privileged return instruction. A user program can never set the bit to 0 by itself, or protection would be useless.

## Interrupts

An **interrupt** is a signal from hardware or software that something needs immediate attention.

<svg viewBox="0 0 340 130" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="110" y="4" width="120" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="170.0" y="20.0" text-anchor="middle" font-size="11" fill="#111">Interrupts</text>
<rect x="20" y="46" width="120" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="62.0" text-anchor="middle" font-size="11" fill="#111">Hardware (external)</text>
<rect x="200" y="46" width="120" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="260.0" y="62.0" text-anchor="middle" font-size="11" fill="#111">Software (internal)</text>
<polyline points="170,28 80,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="80,45 87.7,47.1 86.4,40.2" fill="#1a5fb4"/>
<polyline points="170,28 260,45" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="260,45 253.6,40.2 252.3,47.1" fill="#1a5fb4"/>
<rect x="4" y="92" width="78" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="43.0" y="110.0" text-anchor="middle" font-size="10" fill="#111">Maskable</text>
<polyline points="80,70 43,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="43,91 51.0,90.5 47.5,84.4" fill="#1a5fb4"/>
<rect x="86" y="92" width="78" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="125.0" y="110.0" text-anchor="middle" font-size="10" fill="#111">Non-maskable</text>
<polyline points="80,70 125,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="125,91 119.9,84.8 117.0,91.1" fill="#1a5fb4"/>
<rect x="174" y="92" width="78" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="213.0" y="110.0" text-anchor="middle" font-size="10" fill="#111">Normal</text>
<polyline points="260,70 213,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="213,91 221.0,91.2 218.2,84.9" fill="#1a5fb4"/>
<rect x="256" y="92" width="78" height="28" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="295.0" y="110.0" text-anchor="middle" font-size="10" fill="#111">Exception</text>
<polyline points="260,70 295,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="295,91 290.6,84.3 287.0,90.3" fill="#1a5fb4"/>
</g>
</svg>

| Type | Cause | Example |
|---|---|---|
| Hardware (external), maskable | Device; the CPU can disable (mask) it, for example while it handles a more important one | RST 7.5, 6.5, 5.5 of the 8085 |
| Hardware (external), non-maskable | Device; must be handled at once | TRAP of the 8085 |
| Software (internal), normal | An instruction written in the program | System call instruction |
| Software (internal), exception | An unexpected event while an instruction runs | Divide by 0, protection violation |

**Steps to handle an interrupt that arrives while process P1 runs**

1. The CPU finishes the **current instruction** of P1.
2. It saves the return address (address of the next instruction of P1) and the PSW, usually on a stack.
3. It loads the PC with the address of the first instruction of the ISR.
4. The ISR runs.
5. The saved values are restored and P1 continues from its next instruction (or the scheduler picks another process).

## Process

A **process** is a program in execution. It is more than the program text: it also has the current activity, shown by the program counter and the CPU registers.

<svg viewBox="0 0 330 206" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="46" y="8" width="80" height="36" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="86.0" y="30.0" text-anchor="middle" font-size="11" fill="#111">Stack</text>
<text x="132" y="30" text-anchor="start" font-size="9.5" fill="#111">parameters, return address, local variables</text>
<rect x="46" y="44" width="80" height="36" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="86.0" y="59.5" text-anchor="middle" font-size="11" fill="#111">↓</text>
<text x="86.0" y="72.5" text-anchor="middle" font-size="11" fill="#111">↑</text>
<text x="132" y="66" text-anchor="start" font-size="9.5" fill="#111">free space</text>
<rect x="46" y="80" width="80" height="36" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="86.0" y="102.0" text-anchor="middle" font-size="11" fill="#111">Heap</text>
<text x="132" y="102" text-anchor="start" font-size="9.5" fill="#111">memory allocated at run time</text>
<rect x="46" y="116" width="80" height="36" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="86.0" y="138.0" text-anchor="middle" font-size="11" fill="#111">Data</text>
<text x="132" y="138" text-anchor="start" font-size="9.5" fill="#111">global and static variables</text>
<rect x="46" y="152" width="80" height="36" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="86.0" y="174.0" text-anchor="middle" font-size="11" fill="#111">Text</text>
<text x="132" y="174" text-anchor="start" font-size="9.5" fill="#111">program code</text>
<text x="40" y="18" text-anchor="end" font-size="10" fill="#111">max</text>
<text x="40" y="186" text-anchor="end" font-size="10" fill="#111">0</text>
</g>
</svg>

| Part | Holds |
|---|---|
| Text | Code |
| Data | Global (and static) variables |
| Heap | Memory allocated dynamically at run time; grows up |
| Stack | Temporary data: function parameters, return addresses, local variables; grows down |

| Program | Process |
|---|---|
| Passive and static | Active and dynamic |
| Stays in secondary memory | Is in main memory |
| A file with a list of instructions | Has a program counter |
| Uses no CPU | Has resources in use |

**Relationship:** one execution of a sequential program gives one process (**one to one**). Running the same program several times gives several processes of one program (**many to one**). They share the text but have separate data, heap and stack.

A process can be seen as an abstract data type: it has a **definition**, a **structure (implementation)**, **operations** and **attributes**.

### Operations on a process

1. **Creation.** By the system at start-up, on a user's request, or by a running process (its parent).
2. **Scheduling.** The state changes, for example new → ready or ready → running.
3. **Blocking.** The process makes an I/O call or waits for an event, so the OS blocks it until that is complete.
4. **Preemption.** The CPU is taken away and given to another waiting process.
5. **Termination.** The process ends and its resources are taken back. A blocked process can also be **suspended** (moved to disk) and **resumed**.

**Why a process terminates:** it finished; an error in the process (the OS ends it); a hardware problem; another process killed it.

### Process attributes and the PCB

| Group | Attributes |
|---|---|
| Identification | Process ID, parent process ID, group ID |
| CPU | Program counter, general registers, priority, state |
| Memory | Size, memory limits |
| File | List of open files |
| Device | List of connected devices |
| Protection | Access rights |

All attributes are kept in the **process control block (PCB)**, also called the task control block. Every process has its own PCB. It represents the process inside the OS, and it is what makes resuming a process possible.

<svg viewBox="0 0 330 176" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="6" y="6" width="118" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="21.5" text-anchor="middle" font-size="11" fill="#111">Process state</text>
<text x="132" y="21" text-anchor="start" font-size="9.5" fill="#111">new, ready, running, waiting …</text>
<rect x="6" y="29" width="118" height="23" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="44.5" text-anchor="middle" font-size="11" fill="#111">Process ID</text>
<text x="132" y="44" text-anchor="start" font-size="9.5" fill="#111">unique number</text>
<rect x="6" y="52" width="118" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="67.5" text-anchor="middle" font-size="11" fill="#111">Program counter</text>
<text x="132" y="67" text-anchor="start" font-size="9.5" fill="#111">address of the next instruction</text>
<rect x="6" y="75" width="118" height="23" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="90.5" text-anchor="middle" font-size="11" fill="#111">CPU registers</text>
<text x="132" y="90" text-anchor="start" font-size="9.5" fill="#111">accumulator, index, stack pointer</text>
<rect x="6" y="98" width="118" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="113.5" text-anchor="middle" font-size="11" fill="#111">Memory limits</text>
<text x="132" y="113" text-anchor="start" font-size="9.5" fill="#111">base and limit, page table</text>
<rect x="6" y="121" width="118" height="23" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="136.5" text-anchor="middle" font-size="11" fill="#111">List of open files</text>
<text x="132" y="136" text-anchor="start" font-size="9.5" fill="#111"></text>
<rect x="6" y="144" width="118" height="23" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="65.0" y="159.5" text-anchor="middle" font-size="11" fill="#111">…</text>
<text x="132" y="159" text-anchor="start" font-size="9.5" fill="#111">priority, devices, access rights</text>
</g>
</svg>

- **Process state:** new, ready, running, waiting, halted.
- **Program counter:** address of the **next** instruction. Below, I1 and I2 are done, so PC = 30.

<svg viewBox="0 0 300 100" width="300" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="60" y="6" width="60" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="90.0" y="21.0" text-anchor="middle" font-size="11" fill="#111">I1</text>
<text x="52" y="21" text-anchor="end" font-size="10" fill="#111">10</text>
<rect x="60" y="28" width="60" height="22" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="90.0" y="43.0" text-anchor="middle" font-size="11" fill="#111">I2</text>
<text x="52" y="43" text-anchor="end" font-size="10" fill="#111">20</text>
<rect x="60" y="50" width="60" height="22" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="90.0" y="65.0" text-anchor="middle" font-size="11" fill="#111">I3</text>
<text x="52" y="65" text-anchor="end" font-size="10" fill="#111">30</text>
<rect x="60" y="72" width="60" height="22" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="90.0" y="87.0" text-anchor="middle" font-size="11" fill="#111">I4</text>
<text x="52" y="87" text-anchor="end" font-size="10" fill="#111">40</text>
<text x="130" y="32" text-anchor="start" font-size="10" fill="#111">executed</text>
<polyline points="190,61 122,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="122,61 129.2,64.5 129.2,57.5" fill="#1a5fb4"/>
<text x="194" y="65" text-anchor="start" font-size="10" fill="#111">PC = 30 (next)</text>
</g>
</svg>

- **CPU registers:** depend on the architecture (accumulator, index registers, stack pointer).
- **Process ID:** unique number given by the OS at creation.
- **Memory information:** base and limit registers, page tables.
- The PCB is a **kernel data structure** in main memory. PCBs are usually linked in a **doubly linked list**.

### Context switch

To give the CPU to another process, the OS **saves the state of the current process in its PCB and restores the state of the next one from its PCB**.

- It is started by an interrupt, a trap or a system call: the CPU leaves the task and runs a kernel routine.
- The **context** is what the PCB holds: CPU registers, PC, state and memory information.
- It is **pure overhead**: no useful work is done meanwhile.
- Its time depends on the machine: memory speed and the number of registers to copy.

## Process states

<svg viewBox="0 0 340 250" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="2" y="40" width="44" height="28" rx="6" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="24.0" y="58.0" text-anchor="middle" font-size="10" fill="#111">New</text>
<rect x="84" y="40" width="56" height="28" rx="6" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="112.0" y="58.0" text-anchor="middle" font-size="11" fill="#111">Ready</text>
<rect x="198" y="40" width="60" height="28" rx="6" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="228.0" y="58.0" text-anchor="middle" font-size="11" fill="#111">Running</text>
<rect x="272" y="100" width="64" height="28" rx="6" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="304.0" y="118.0" text-anchor="middle" font-size="10" fill="#111">Terminated</text>
<rect x="198" y="120" width="60" height="28" rx="6" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="228.0" y="138.0" text-anchor="middle" font-size="11" fill="#111">Waiting</text>
<rect x="76" y="206" width="72" height="32" rx="6" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="112.0" y="220.0" text-anchor="middle" font-size="10" fill="#111">Suspended</text>
<text x="112.0" y="232.0" text-anchor="middle" font-size="10" fill="#111">ready</text>
<rect x="192" y="206" width="72" height="32" rx="6" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="228.0" y="220.0" text-anchor="middle" font-size="10" fill="#111">Suspended</text>
<text x="228.0" y="232.0" text-anchor="middle" font-size="10" fill="#111">wait</text>
<polyline points="46,54 83,54" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="83,54 75.8,50.5 75.8,57.5" fill="#1a5fb4"/>
<text x="64" y="34" text-anchor="middle" font-size="9" fill="#111">admit</text>
<polyline points="130,40 130,24 212,24 212,39" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="212,39 215.5,31.8 208.5,31.8" fill="#1a5fb4"/>
<text x="171" y="18" text-anchor="middle" font-size="9.5" fill="#111">dispatch</text>
<polyline points="197,58 141,58" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="141,58 148.2,61.5 148.2,54.5" fill="#1a5fb4"/>
<text x="169" y="71" text-anchor="middle" font-size="9" fill="#111">preempted:</text>
<text x="169" y="81" text-anchor="middle" font-size="9" fill="#111">quantum, priority</text>
<polyline points="258,54 304,54 304,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="304,99 307.5,91.8 300.5,91.8" fill="#1a5fb4"/>
<text x="300" y="48" text-anchor="middle" font-size="9" fill="#111">completion</text>
<polyline points="228,68 228,119" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="228,119 231.5,111.8 224.5,111.8" fill="#1a5fb4"/>
<text x="233" y="98" text-anchor="start" font-size="9" fill="#111">I/O</text>
<polyline points="198,134 112,134 112,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="112,69 108.5,76.2 115.5,76.2" fill="#1a5fb4"/>
<text x="154" y="128" text-anchor="middle" font-size="9" fill="#111">I/O done</text>
<polyline points="88,68 88,205" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="88,205 91.5,197.8 84.5,197.8" fill="#1a5fb4"/>
<text x="84" y="150" text-anchor="end" font-size="9" fill="#111">suspend</text>
<polyline points="102,206 102,69" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="102,69 98.5,76.2 105.5,76.2" fill="#1a5fb4"/>
<text x="106" y="190" text-anchor="start" font-size="9" fill="#111">resume</text>
<polyline points="238,148 238,205" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="238,205 241.5,197.8 234.5,197.8" fill="#1a5fb4"/>
<text x="243" y="180" text-anchor="start" font-size="9" fill="#111">suspend</text>
<polyline points="216,206 216,149" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="216,149 212.5,156.2 219.5,156.2" fill="#1a5fb4"/>
<text x="212" y="180" text-anchor="end" font-size="9" fill="#111">resume</text>
<polyline points="191,224 149,224" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="149,224 156.2,227.5 156.2,220.5" fill="#1a5fb4"/>
<text x="170" y="218" text-anchor="middle" font-size="9" fill="#111">I/O</text>
<text x="170" y="237" text-anchor="middle" font-size="9" fill="#111">done</text>
</g>
</svg>

| State | Meaning | Where |
|---|---|---|
| New | Being created | – |
| Ready | Waiting for the CPU | Main memory |
| Running | Instructions are being executed | Main memory |
| Waiting (blocked) | Waiting for an event, such as I/O completion or a signal | Main memory |
| Terminated | Execution finished | – |
| Suspended ready | Ready, but moved to disk because memory is short | Disk |
| Suspended wait | Blocked and moved to disk | Disk |

- When memory is short, suspending a **blocked** process is better than a ready one: it cannot use the CPU anyway, and its space can go to a high-priority process.
- If the I/O of a *suspended wait* process completes while it is on disk, it becomes **suspended ready**.

> [!IMPORTANT]
> Learn the transitions that do **not** exist: waiting → running (it must go through ready), ready → waiting (only a running process can ask for I/O), and new → running.

## The fork() system call

`fork()` creates a **child process** that is a copy of the caller (the **parent**): text, data, heap and stack are all copied.

- It takes no parameter and returns an integer:

| Value | Who gets it | Meaning |
|:-:|---|---|
| < 0 | Caller | No child was created |
| 0 | Child | "I am the child" |
| > 0 | Parent | Process ID of the new child |

- Both continue from the **instruction after `fork()`**, because the program counter is copied too.
- CPU registers and open files are also copied: the child starts with the same values and the same open files.
- A variable has the **same virtual address** in both, but after a change the two copies are at **different physical addresses**. A change made by one is not seen by the other.
- The OS decides whether the parent or the child runs first. On several processors they can run in parallel; on one processor they alternate by context switching.

<svg viewBox="0 0 330 236" width="330" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="56" y="15" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">Before fork( )</text>
<rect x="14" y="20" width="84" height="20" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="56.0" y="34.0" text-anchor="middle" font-size="10" fill="#111">Stack ↓</text>
<rect x="14" y="40" width="84" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="56.0" y="54.0" text-anchor="middle" font-size="10" fill="#111">Heap ↑</text>
<rect x="14" y="60" width="84" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="56.0" y="74.0" text-anchor="middle" font-size="10" fill="#111">Data</text>
<rect x="14" y="80" width="84" height="20" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="56.0" y="94.0" text-anchor="middle" font-size="10" fill="#111">Text</text>
<text x="256" y="15" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">Parent (as before)</text>
<rect x="214" y="20" width="84" height="20" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="34.0" text-anchor="middle" font-size="10" fill="#111">Stack ↓</text>
<rect x="214" y="40" width="84" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="54.0" text-anchor="middle" font-size="10" fill="#111">Heap ↑</text>
<rect x="214" y="60" width="84" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="74.0" text-anchor="middle" font-size="10" fill="#111">Data</text>
<rect x="214" y="80" width="84" height="20" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="94.0" text-anchor="middle" font-size="10" fill="#111">Text</text>
<text x="256" y="135" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">Child (copy)</text>
<rect x="214" y="140" width="84" height="20" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="154.0" text-anchor="middle" font-size="10" fill="#111">Stack ↓</text>
<rect x="214" y="160" width="84" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="174.0" text-anchor="middle" font-size="10" fill="#111">Heap ↑</text>
<rect x="214" y="180" width="84" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="194.0" text-anchor="middle" font-size="10" fill="#111">Data</text>
<rect x="214" y="200" width="84" height="20" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="256.0" y="214.0" text-anchor="middle" font-size="10" fill="#111">Text</text>
<polyline points="98,60 213,60" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="213,60 205.8,56.5 205.8,63.5" fill="#1a5fb4"/>
<polyline points="98,90 213,170" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="213,170 209.1,163.0 205.1,168.7" fill="#1a5fb4"/>
</g>
</svg>

**Example**

```c
#include <stdio.h>
#include <unistd.h>
int main() {
    fork();
    printf("Hello world\n");
    return 0;
}
```

Output: `Hello world` **twice**, once from each process.

### Counting processes

After $n$ calls of `fork()` one after another, each process doubles at every call:

$$
\begin{aligned}\text{total processes} &= 2^n\\ \text{child processes} &= 2^n - 1\end{aligned}
$$

Here $n$ is the number of `fork()` calls that **every** process executes. The formula fails if a `fork()` is inside an `if`, `&&`, `||` or `else`; then draw the tree.

### Copy-on-write

Copying the whole memory at `fork()` is wasteful. The text never changes, and much of the data, heap and stack may never change either. So the OS copies lazily:

1. At first parent and child map the **same physical pages**, marked **read-only**.
2. A write by either of them causes a protection fault (an exception).
3. The OS makes a physical copy of **that page only**, maps it for the writer and lets it write.

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="14" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">After fork</text>
<rect x="4" y="26" width="44" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="26.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">Parent</text>
<rect x="4" y="92" width="44" height="26" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="26.0" y="109.0" text-anchor="middle" font-size="10" fill="#111">Child</text>
<rect x="100" y="26" width="58" height="26" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="129.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">Page A</text>
<polyline points="48,39 99,39" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,39 91.8,35.5 91.8,42.5" fill="#1a5fb4"/>
<polyline points="48,105 99,50" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="99,50 91.6,52.9 96.7,57.6" fill="#1a5fb4"/>
<text x="80" y="140" text-anchor="middle" font-size="9.5" fill="#111">shared, read-only</text>
<text x="254" y="14" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">After a write by either</text>
<rect x="178" y="26" width="44" height="26" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="200.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">Parent</text>
<rect x="178" y="92" width="44" height="26" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="200.0" y="109.0" text-anchor="middle" font-size="10" fill="#111">Child</text>
<rect x="274" y="26" width="58" height="26" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<text x="303.0" y="43.0" text-anchor="middle" font-size="10" fill="#111">Page A</text>
<polyline points="222,39 273,39" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="273,39 265.8,35.5 265.8,42.5" fill="#1a5fb4"/>
<rect x="274" y="92" width="58" height="26" rx="0" fill="#fde8e6" stroke="#111" stroke-width="1.5"/>
<text x="303.0" y="109.0" text-anchor="middle" font-size="10" fill="#111">Copy A&#x27;</text>
<polyline points="222,105 273,105" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="273,105 265.8,101.5 265.8,108.5" fill="#1a5fb4"/>
<text x="254" y="140" text-anchor="middle" font-size="9.5" fill="#111">separate, writable</text>
</g>
</svg>

## Threads

A **thread** is a lightweight process: a flow of control inside a process, and the basic unit of CPU utilisation. A traditional (heavyweight) process is a process with a single thread.

<svg viewBox="0 0 340 170" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="64.0" y="14" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Single-threaded</text>
<rect x="4" y="22" width="120" height="140" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<rect x="8.0" y="28" width="35.333333333333336" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="25.666666666666668" y="43.0" text-anchor="middle" font-size="9.5" fill="#111">Code</text>
<rect x="45.333333333333336" y="28" width="35.333333333333336" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="63.0" y="43.0" text-anchor="middle" font-size="9.5" fill="#111">Data</text>
<rect x="82.66666666666667" y="28" width="35.333333333333336" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="100.33333333333334" y="43.0" text-anchor="middle" font-size="9.5" fill="#111">Files</text>
<rect x="8.0" y="58" width="62" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="39.0" y="72.0" text-anchor="middle" font-size="9" fill="#111">Registers</text>
<rect x="8.0" y="82" width="62" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="39.0" y="96.0" text-anchor="middle" font-size="9" fill="#111">Stack</text>
<rect x="8.0" y="106" width="62" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="39.0" y="120.0" text-anchor="middle" font-size="9" fill="#111">PC</text>
<path d="M39.0 132 q6 3.25 0 6.5 t0 6.5 t0 6.5 t0 6.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<text x="238.0" y="14" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Multithreaded</text>
<rect x="140" y="22" width="196" height="140" rx="0" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
<rect x="144.0" y="28" width="60.666666666666664" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="174.33333333333334" y="43.0" text-anchor="middle" font-size="9.5" fill="#111">Code</text>
<rect x="206.66666666666666" y="28" width="60.666666666666664" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="237.0" y="43.0" text-anchor="middle" font-size="9.5" fill="#111">Data</text>
<rect x="269.3333333333333" y="28" width="60.666666666666664" height="22" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="299.66666666666663" y="43.0" text-anchor="middle" font-size="9.5" fill="#111">Files</text>
<rect x="144.0" y="58" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="174.33333333333334" y="72.0" text-anchor="middle" font-size="9" fill="#111">Registers</text>
<rect x="144.0" y="82" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="174.33333333333334" y="96.0" text-anchor="middle" font-size="9" fill="#111">Stack</text>
<rect x="144.0" y="106" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="174.33333333333334" y="120.0" text-anchor="middle" font-size="9" fill="#111">PC</text>
<path d="M174.33333333333334 132 q6 3.25 0 6.5 t0 6.5 t0 6.5 t0 6.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<rect x="206.66666666666666" y="58" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="237.0" y="72.0" text-anchor="middle" font-size="9" fill="#111">Registers</text>
<rect x="206.66666666666666" y="82" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="237.0" y="96.0" text-anchor="middle" font-size="9" fill="#111">Stack</text>
<rect x="206.66666666666666" y="106" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="237.0" y="120.0" text-anchor="middle" font-size="9" fill="#111">PC</text>
<path d="M237.0 132 q6 3.25 0 6.5 t0 6.5 t0 6.5 t0 6.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<rect x="269.3333333333333" y="58" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="299.66666666666663" y="72.0" text-anchor="middle" font-size="9" fill="#111">Registers</text>
<rect x="269.3333333333333" y="82" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="299.66666666666663" y="96.0" text-anchor="middle" font-size="9" fill="#111">Stack</text>
<rect x="269.3333333333333" y="106" width="60.666666666666664" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="299.66666666666663" y="120.0" text-anchor="middle" font-size="9" fill="#111">PC</text>
<path d="M299.66666666666663 132 q6 3.25 0 6.5 t0 6.5 t0 6.5 t0 6.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
</g>
</svg>

| Each thread has its own | All threads of the process share |
|---|---|
| Program counter | Code |
| Register set (with stack pointer) | Data (global variables) and heap |
| Stack | Open files and other OS resources |
| Thread ID, state | Address space |

**Examples**

- **Web browser:** one thread shows text and images, others fetch data from the network.
- **Word processor:** one thread shows graphics, one reads keystrokes, others check spelling and grammar. With a single thread each service would wait for the others.

**Benefits**

1. **Responsiveness:** the program goes on even if a part of it is blocked or slow.
2. **Resource sharing:** threads share code, data and files in one address space.
3. **Economy:** creating and switching threads is cheaper than for processes.
4. **Use of multiprocessors:** each thread can run on a different processor.

### User level and kernel level threads

**ULT** = user level thread, **KLT** = kernel level thread.

| | ULT | KLT |
|---|---|---|
| Created and managed by | A library in user space | The OS |
| Known to the OS | No, it sees one process | Yes |
| Building it | Easy | Complicated |
| Context switch | Fast, no mode switch or hardware support | Slower, needs the kernel and hardware support |
| One thread makes a blocking call | The **whole process** is blocked | Other threads continue |
| Use of several CPUs | Not possible | Possible |
| Suits | Work that rarely blocks | Work that blocks often |

### Multithreading models

**Many to one:** many user threads on one kernel thread.

<svg viewBox="0 0 250 130" width="250" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M30 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M70 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M110 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M150 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<polyline points="30,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="110,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="150,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="90" cy="62" r="3" fill="#111" stroke="#111" stroke-width="1.5"/>
<polyline points="90,62 90,86" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="90" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="90" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<text x="180" y="28" text-anchor="start" font-size="10" fill="#111">user threads</text>
<text x="180" y="104" text-anchor="start" font-size="10" fill="#111">kernel thread</text>
</g>
</svg>

- One blocking call blocks the whole process.
- Only one user thread can use the kernel thread at a time, so the process cannot run on several CPUs.

**One to one:** each user thread has its own kernel thread.

<svg viewBox="0 0 250 130" width="250" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M30 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M70 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M110 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M150 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<polyline points="30,40 30,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,40 70,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="110,40 110,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="150,40 150,86" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="30" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="30" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<circle cx="70" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="70" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<circle cx="110" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="110" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<circle cx="150" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="150" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<text x="180" y="28" text-anchor="start" font-size="10" fill="#111">user threads</text>
<text x="180" y="104" text-anchor="start" font-size="10" fill="#111">kernel threads</text>
</g>
</svg>

- Solves both problems above.
- Overhead: every user thread needs a kernel thread, so most systems limit the number of threads.

**Many to many:** user threads are mapped to an equal or smaller number of kernel threads.

<svg viewBox="0 0 250 130" width="250" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<path d="M30 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M70 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M110 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<path d="M150 8 q6 3.75 0 7.5 t0 7.5 t0 7.5 t0 7.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>
<polyline points="30,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="70,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="110,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="150,40 90,62" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="90" cy="62" r="3" fill="#111" stroke="#111" stroke-width="1.5"/>
<polyline points="90,62 50,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,62 90,86" fill="none" stroke="#111" stroke-width="1.5"/>
<polyline points="90,62 130,86" fill="none" stroke="#111" stroke-width="1.5"/>
<circle cx="50" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="50" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<circle cx="90" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="90" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<circle cx="130" cy="100" r="14" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="130" y="104" text-anchor="middle" font-size="11" fill="#111">K</text>
<text x="180" y="28" text-anchor="start" font-size="10" fill="#111">user threads</text>
<text x="180" y="104" text-anchor="start" font-size="10" fill="#111">kernel threads</text>
</g>
</svg>

- Combines the best of both: any number of user threads can be created.
- If one kernel thread blocks, the process is not blocked, because another kernel thread can run.
- The process can be spread over several processors.

### Multitasking and multithreading

<svg viewBox="0 0 340 130" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="4" y="8" width="48" height="24" rx="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="28.0" y="24.0" text-anchor="middle" font-size="10" fill="#111">P1</text>
<polyline points="28,32 28,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="28,49 31.5,41.8 24.5,41.8" fill="#1a5fb4"/>
<rect x="56" y="8" width="48" height="24" rx="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="24.0" text-anchor="middle" font-size="10" fill="#111">P2</text>
<polyline points="80,32 80,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="80,49 83.5,41.8 76.5,41.8" fill="#1a5fb4"/>
<rect x="108" y="8" width="48" height="24" rx="12" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="132.0" y="24.0" text-anchor="middle" font-size="10" fill="#111">P3</text>
<polyline points="132,32 132,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="132,49 135.5,41.8 128.5,41.8" fill="#1a5fb4"/>
<rect x="4" y="50" width="152" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="66.0" text-anchor="middle" font-size="11" fill="#111">OS</text>
<polyline points="80,74 80,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="80,91 83.5,83.8 76.5,83.8" fill="#1a5fb4"/>
<circle cx="80" cy="106" r="15" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="80" y="110" text-anchor="middle" font-size="9" fill="#111">CPU</text>
<rect x="184" y="8" width="48" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="208.0" y="24.0" text-anchor="middle" font-size="9.5" fill="#111">Keys</text>
<polyline points="208,32 208,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="208,49 211.5,41.8 204.5,41.8" fill="#1a5fb4"/>
<rect x="236" y="8" width="48" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="260.0" y="24.0" text-anchor="middle" font-size="9.5" fill="#111">Image</text>
<polyline points="260,32 260,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="260,49 263.5,41.8 256.5,41.8" fill="#1a5fb4"/>
<rect x="288" y="8" width="48" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="312.0" y="24.0" text-anchor="middle" font-size="9.5" fill="#111">Spelling</text>
<polyline points="312,32 312,49" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="312,49 315.5,41.8 308.5,41.8" fill="#1a5fb4"/>
<rect x="184" y="50" width="152" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="260.0" y="66.0" text-anchor="middle" font-size="9.5" fill="#111">Word processor (1 process)</text>
<polyline points="260,74 260,91" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="260,91 263.5,83.8 256.5,83.8" fill="#1a5fb4"/>
<circle cx="260" cy="106" r="15" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="260" y="110" text-anchor="middle" font-size="9" fill="#111">CPU</text>
<text x="120" y="124" text-anchor="middle" font-size="10" fill="#111">Multitasking</text>
<text x="312" y="124" text-anchor="middle" font-size="10" fill="#111">Threads</text>
</g>
</svg>

| Multitasking | Multithreading |
|---|---|
| Several jobs share one CPU by time sharing | One process is divided into several threads, which raises throughput |
| CPU switches between processes | CPU switches between threads |
| Each job has its own memory space | Threads share the address space |
| Jobs do not share resources by default | Threads share resources |
| Slower switching | Faster switching |
| Termination takes more time | Termination takes less time |

## Extra (not in PDF)

**`exec()` in detail.** On success it never returns: text, data, heap and stack are replaced, but the PID and (by default) the open files stay. Lines after `exec()` run **only if it fails**. No new process is created.

**Zombie and orphan.**

- **Zombie:** the child has ended but the parent has not yet called `wait()`. Its entry in the process table remains.
- **Orphan:** the parent ended first. The child is adopted by `init` (or a similar process).
- `wait()` returns the PID of the finished child, or −1 if there is none.

**`fork()` with `&&` and `||`.** In C, `A && B` skips B if A is 0, and `A || B` skips B if A is non-zero. The child gets 0, the parent a positive number.

| Statement | Total processes | Why |
|---|:-:|---|
| `fork() && fork();` | 3 | Only the parent runs the second one |
| `fork() \|\| fork();` | 3 | Only the child runs the second one |
| `for (i = 0; i < n; i++) if (fork() == 0) break;` | $n+1$ | Only the first parent continues |

**Buffered output.** `printf("A"); fork(); printf("B");` with output going to a file or pipe gives `ABAB`, because the buffer holding `A` is copied. GATE questions assume that this does not happen unless they mention it.

**Open files after `fork()`.** Parent and child share the same open-file entry, so they share the **file offset**. If one reads 10 bytes, the other continues after them.

**Mode switch and context switch are different.** A system call that does not block needs only a mode switch (user → kernel → user) in the same process. A process switch happens in kernel mode and costs more: the address space changes too, so TLB entries may become useless. Switching between threads of the **same** process keeps the address space.

**Trap, exception and interrupt**

| | Source | Timing |
|---|---|---|
| Trap (system call) | Instruction, on purpose | Synchronous |
| Exception (fault) | Instruction, by error | Synchronous |
| Interrupt | Device or timer | Asynchronous |

**Which instructions are privileged?** Setting the timer, disabling interrupts, changing the mode bit to kernel, changing base, limit or page table registers, I/O instructions, halt. **Not privileged:** reading the clock, the trap instruction itself, normal arithmetic and memory access.

**How many processes in each state?** With $n$ processes and $c$ CPUs: running is at most $c$; ready can reach $n-c$ while all CPUs are busy; waiting can reach $n$.

**Stack of a thread.** Each thread uses its own stack, but the stacks are in the same address space. A thread that gets a pointer to another thread's local variable can still access it.

## Solved examples

### Example 1 (easy): fork in a loop

**Question:** How many `*` are printed? Assume every `fork()` succeeds.

```c
int main() {
    int i;
    for (i = 0; i < 3; i++) {
        fork();
        printf("*\n");
    }
    return 0;
}
```

**Solution:** After the 1st, 2nd and 3rd `fork()` there are 2, 4 and 8 processes. Each prints once in that round:

$$2 + 4 + 8 = \mathbf{14}$$

**Trap:** answering 8. The `printf` is inside the loop.

### Example 2 (medium): fork with && and ||

**Question:** How many times is `*` printed? Assume every `fork()` succeeds.

```c
int main() {
    fork() && fork() || fork();
    printf("*\n");
    return 0;
}
```

**Solution:** `&&` binds tighter, so this is `(fork1 && fork2) || fork3`.

- **P** (parent): fork1 > 0, so fork2 runs and gives C2. fork2 > 0, so the left side is true and fork3 is skipped.
- **C1** (child of fork1): fork1 = 0, so fork2 is skipped. The left side is false, so fork3 runs and gives C3.
- **C2** (child of fork2): fork2 = 0. The left side is false, so fork3 runs and gives C4.

Processes: P, C1, C2, C3, C4. So `*` is printed **5** times.

### Example 3 (GATE level): values after fork and wait

**Question:** What is the output? Assume every `fork()` succeeds.

```c
int x = 10;
int main() {
    if (fork() == 0) {
        x = x + 5;
        if (fork() == 0)
            x = x * 2;
        else
            wait(NULL);
    } else
        wait(NULL);
    printf("%d\n", x);
    return 0;
}
```

**Solution:** Each process has its own `x`.

| Process | Value of `x` | Prints when |
|---|:-:|---|
| Grandchild | (10 + 5) × 2 = 30 | First |
| Child | 10 + 5 = 15 | After the grandchild ends |
| Parent | 10 | After the child ends |

Because of `wait()` only one order is possible: **30 15 10**.

### Example 4 (GATE level): user level against kernel level threads

**Question:** A process has 3 threads, all ready at time 0. Each needs 2 ms of CPU, then 5 ms of I/O, then 1 ms of CPU. The I/O operations of different threads can run in parallel. There is one CPU, scheduling is FCFS and switching time is 0. Find the finishing time with (a) the many-to-one model and (b) the one-to-one model.

**Solution:**

(a) Any I/O blocks the whole process, so nothing overlaps: $3 \times (2 + 5 + 1) =$ **24 ms**.

(b) Only the calling thread is blocked:

| Thread | CPU | I/O | CPU |
|:-:|:-:|:-:|:-:|
| T1 | 0–2 | 2–7 | 7–8 |
| T2 | 2–4 | 4–9 | 9–10 |
| T3 | 4–6 | 6–11 | 11–12 |

It finishes at **12 ms**. This also shows that threads help on a single CPU.

## Questions from the PDF, with solutions

Every question on these pages is here in the PDF's order, also the open "Rack Your Brain" ones.

**Question 1** · PDF p. 12 · Rack Your Brain

Can we use a multitasking OS in airplane control systems?

<details>
<summary><b>Show solution</b></summary>

**No**, not an ordinary time-sharing OS. It is built for good average response, and a task may wait for its turn for an unknown time. Airplane control needs an answer before a fixed deadline every time, so a **hard real-time OS** is used. (An RTOS does run several tasks, but it schedules them by deadline and priority.)

</details>

**Question 2** · PDF p. 15 · Rack Your Brain

How will the booting process change if more than one OS is installed in the computer system?

<details>
<summary><b>Show solution</b></summary>

The steps up to the POST are the same. Then the BIOS starts a **boot manager** (such as GRUB) instead of the loader of a single OS. It shows a menu of the installed systems, or takes the default after a few seconds, and starts the loader of the chosen OS. That loader loads its own kernel. Only one OS runs at a time.

</details>

**Question 3** · PDF p. 20 · Rack Your Brain

What would happen if a user process could directly access hardware resources without system calls?

<details>
<summary><b>Show solution</b></summary>

Protection would be lost:

- A process could read or overwrite the memory and files of other users and of the OS.
- Two processes could use one device at the same time and mix their data, for example on a printer.
- A process could keep the CPU for ever or disable interrupts, and one bug could crash the whole system.
- Every program would need its own driver code for each device.

</details>

**Question 4** · PDF p. 21 · Rack Your Brain

What would happen if the system had only one mode for program execution?

<details>
<summary><b>Show solution</b></summary>

If that mode allows everything, every user program can run privileged instructions: change the memory limits, stop the timer, control devices. The OS cannot protect itself or other users. This was the case with MS-DOS on the 8088, which had no mode bit.

If the single mode allows only normal instructions, the OS itself cannot do I/O or manage interrupts. So two modes are needed.

</details>

**Question 5** · PDF p. 23 · Practice Q1

Operating systems manage ______.

- (a) Only hardware
- (b) Only user programs
- (c) Both hardware and user programs
- (d) Hardware and OS modules only

<details>
<summary><b>Show solution</b></summary>

Besides hardware, the OS manages application programs and software abstractions such as virtual machines.

Answer: **(c)**

</details>

**Question 6** · PDF p. 23 · Practice Q2 (more than one option can be right)

Kernel is ______.

- (a) Designed by the processor manufacturer
- (b) Designed by the OS designer
- (c) Part of the processor
- (d) A central control point of an OS

<details>
<summary><b>Show solution</b></summary>

An OS is a collection of programs. The kernel is the one that controls the other programs and services, so (d) is right. It is software written by the OS designer, so (b) is right and (a), (c) are wrong.

Answer: **(b), (d)**

</details>

**Question 7** · PDF p. 23 · Practice Q3

Can operating systems be portable? (Answer 1 for TRUE and 0 for FALSE.)

<details>
<summary><b>Show solution</b></summary>

Yes. Some systems boot directly from a flash or USB drive. They are mainly used to recover data from a disk after a crash.

Answer: **1**

In textbooks "portable" has another meaning too: the OS can be moved to different hardware. Unix is portable because most of it is written in C. The answer is the same.

</details>

**Question 8** · PDF p. 23–24 · Practice Q4

A user is allowed to read/write ______.

- (a) In any section of the disk
- (b) In user specific sections of the disk only
- (c) In volatile memory only
- (d) Nowhere in the disk

<details>
<summary><b>Show solution</b></summary>

If users could write anywhere, they could overwrite OS files or other sensitive data, knowingly or not, and crash the system.

Answer: **(b)**

</details>

**Question 9** · PDF p. 24 · Practice Q5

Which one of the following statements is correct?

- (a) A multi-tasking operating system must be installed on a multiprocessor system to execute multiple processes simultaneously
- (b) A multi-tasking operating system executes multiple processes simultaneously on a uniprocessor system
- (c) A and B both
- (d) None

<details>
<summary><b>Show solution</b></summary>

A multitasking OS switches the CPU between processes by time sharing, so one processor is enough. Hence (a) is wrong.

Answer: **(b)**

Strictly, the processes run **concurrently** (taking turns), not at the same instant. "Simultaneously" here means "as it appears to the user".

</details>

**Question 10** · PDF p. 30 · Rack Your Brain

Can the ready queue be implemented with a data structure other than a linked list? If yes, why do we use a linked list popularly?

<details>
<summary><b>Show solution</b></summary>

**Yes.** An array (circular queue), a heap ordered by priority, or a balanced tree all work. Linux used a red-black tree for its fair scheduler.

A linked list is popular because:

- The number of processes changes all the time, and a list grows and shrinks without a fixed size.
- Adding a PCB at the end and removing one from the front takes $O(1)$ time. With a doubly linked list a PCB can also be removed from the middle in $O(1)$.
- PCBs are not moved in memory; only pointers change.

</details>

**Question 11** · PDF p. 32 · Solved Q1 (more than one option can be right)

A running process gets into blocked state if it ______. Which of the following is/are TRUE?

- (a) needs data stored on a hard disk
- (b) needs a resource which is held by other process
- (c) is waiting for an event to occur such as scrolling the mouse
- (d) completes its execution

<details>
<summary><b>Show solution</b></summary>

- (a) True: reading secondary storage is I/O.
- (b) True: it must wait until the other process releases the resource.
- (c) True: it waits for an event caused by the user or another process.
- (d) False: it goes to **terminated**, not blocked.

Answer: **(a), (b), (c)**

</details>

**Question 12** · PDF p. 34 · Solved Q2

Calculate the number of times `Hello` is printed.

```c
int main()
{
    fork();
    fork();
    fork();
    printf("Hello");
    return 0;
}
```

<details>
<summary><b>Show solution</b></summary>

Three `fork()` calls in series, executed by every process: $2^3 = 8$ processes (1 parent and 7 children). Each prints once.

Answer: **8**

The order in which the processes print is decided by the OS, not by the program.

</details>

**Question 13** · PDF p. 35 · Previous year question, GATE CS 2005 (the PDF gives no answer)

Consider the following code fragment.

```c
if (fork() == 0)
{
    a = a + 5;
    printf("%d,%d\n", a, &a);
}
else
{
    a = a - 5;
    printf("%d,%d\n", a, &a);
}
```

Let u, v be the values printed by the parent process and x, y be the values printed by the child process. Which one of the following is true?

- (a) u = x + 10 and v = y
- (b) u = x + 10 and v != y
- (c) u + 10 = x and v = y
- (d) u + 10 = x and v != y

<details>
<summary><b>Show solution</b></summary>

Let the value before `fork()` be $a$.

- `fork()` returns 0 to the **child**, so the child adds: $x = a + 5$.
- The parent subtracts: $u = a - 5$.
- So $x - u = 10$, that is $u + 10 = x$.

`&a` is a **virtual** address. The child is a copy of the parent, so `a` has the same virtual address in both: $v = y$. The physical addresses differ.

Answer: **(c)**. Checked by running the program: both processes print the same address.

</details>

**Question 14** · PDF p. 69 · Solved Q16 (more than one option can be right)

Find the TRUE statement(s) from the following.

- (a) Threads of a user process communicate without invoking the kernel.
- (b) With improved software design, multithreaded applications execute faster.
- (c) A thread can be terminated when it completes its task or when another thread terminates it.
- (d) Process creation typically requires more CPU cycles than thread creation.

<details>
<summary><b>Show solution</b></summary>

- (a) True: they communicate through the shared address space. (If they need to **wait** for each other, a kernel call may still be used.)
- (b) True: independent parts of the application can run at the same time on a multiprocessor.
- (c) True: a thread can finish or be killed by another thread.
- (d) True: a process needs much more information (address space, PCB) than a thread.

Answer: **(a), (b), (c), (d)**

</details>

**Question 15** · PDF p. 71 · Solved Q17

Consider a multiprocessor system with two processors. Currently, there are two processes, P and Q, executing on separate processors. Let P have five user level threads and Q have four kernel level threads. If one of the threads of each process gets blocked, then which one of the following is TRUE?

- (a) All threads in process Q get blocked, but there is only one thread in process P that gets blocked.
- (b) All threads in process P get blocked, but there is only one thread in process Q that gets blocked.
- (c) All threads in process P and process Q get blocked.
- (d) Only one thread in process P gets blocked and only one thread in process Q gets blocked.

<details>
<summary><b>Show solution</b></summary>

- P has user level threads. The kernel sees only one process, so one blocked thread blocks all five.
- Q has kernel level threads. The kernel schedules each one separately, so the other three continue.

Answer: **(b)**

</details>

**Question 16** · PDF p. 73 · Rack Your Brain

Will multithreading give any benefits to a unicore processor?

<details>
<summary><b>Show solution</b></summary>

**Yes**, although the threads do not run in parallel.

- While one thread waits for I/O, another can use the CPU (needs kernel level threads). Example 4 above: 12 ms instead of 24 ms.
- The program stays responsive to the user.
- Threads are cheaper to create and switch than processes, and they share data easily.

For work that is pure computation and never waits, there is no gain; switching even adds a small overhead.

</details>

## Common traps

- $2^n$ is the number of **processes**; $2^n - 1$ is the number of **children**.
- `fork()` returns 0 to the **child**, not to the parent.
- Same virtual address does not mean same memory: parent and child have separate copies.
- Code after a successful `exec()` never runs.
- Blocked → running does not exist.
- Threads share the heap and global variables, but not the stack, registers or PC.
- With user level threads one blocking call stops all threads of the process.
- Mode bit 0 is **kernel**, 1 is **user**.
- A system call is not always a context switch.

## How GATE asks it

- **NAT:** count the processes or the lines printed by code with `fork()` in series, in a loop or in a condition.
- **MCQ:** compare values and addresses printed by parent and child.
- **MSQ:** what threads share; user level against kernel level threads; what happens on a context switch; which instructions are privileged.
- **MCQ or MSQ:** possible and impossible state transitions; order of steps in interrupt handling.
- **NAT:** time lost in context switches.

## Background: outside the 2027 syllabus

These parts of the PDF are not named in the 2027 syllabus. Read them once; there are no test questions on them.

### Von Neumann and Harvard architecture

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="75" y="12" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Von Neumann</text>
<rect x="30" y="22" width="90" height="54" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="75.0" y="46.5" text-anchor="middle" font-size="11" fill="#111">CPU</text>
<text x="75.0" y="59.5" text-anchor="middle" font-size="11" fill="#111">(CU + ALU)</text>
<rect x="30" y="108" width="90" height="26" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="75.0" y="125.0" text-anchor="middle" font-size="11" fill="#111">One memory</text>
<polyline points="75,76 75,107" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="75,107 78.5,99.8 71.5,99.8" fill="#1a5fb4"/>
<polygon points="75,76 71.5,83.2 78.5,83.2" fill="#1a5fb4"/>
<text x="82" y="96" text-anchor="start" font-size="9.5" fill="#111">one bus</text>
<text x="252" y="12" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Harvard</text>
<rect x="172" y="60" width="54" height="34" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="199.0" y="75.25" text-anchor="middle" font-size="9.5" fill="#111">Instr.</text>
<text x="199.0" y="86.75" text-anchor="middle" font-size="9.5" fill="#111">memory</text>
<rect x="284" y="60" width="52" height="34" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="310.0" y="75.25" text-anchor="middle" font-size="9.5" fill="#111">Data</text>
<text x="310.0" y="86.75" text-anchor="middle" font-size="9.5" fill="#111">memory</text>
<rect x="240" y="62" width="30" height="30" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="255.0" y="81.0" text-anchor="middle" font-size="11" fill="#111">CU</text>
<rect x="236" y="22" width="38" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="255.0" y="36.0" text-anchor="middle" font-size="10" fill="#111">ALU</text>
<rect x="236" y="112" width="38" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="255.0" y="126.0" text-anchor="middle" font-size="10" fill="#111">I/O</text>
<polyline points="226,77 239,77" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="239,77 231.8,73.5 231.8,80.5" fill="#1a5fb4"/>
<polygon points="226,77 233.2,80.5 233.2,73.5" fill="#1a5fb4"/>
<polyline points="270,77 283,77" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="283,77 275.8,73.5 275.8,80.5" fill="#1a5fb4"/>
<polygon points="270,77 277.2,80.5 277.2,73.5" fill="#1a5fb4"/>
<polyline points="255,42 255,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="255,61 258.5,53.8 251.5,53.8" fill="#1a5fb4"/>
<polygon points="255,42 251.5,49.2 258.5,49.2" fill="#1a5fb4"/>
<polyline points="255,92 255,111" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="255,111 258.5,103.8 251.5,103.8" fill="#1a5fb4"/>
<polygon points="255,92 251.5,99.2 258.5,99.2" fill="#1a5fb4"/>
</g>
</svg>

The **stored-program concept** of John von Neumann, a mathematician and computer scientist: the program to be run is kept in main memory (RAM), and the CPU reads its machine-level instructions one by one and executes them. A CPU has a control unit and an arithmetic logic unit; input, output and memory are connected to it. A C program is **compiled** into machine-level language, the instruction set of one particular processor, before it is stored in RAM.

| Von Neumann | Harvard |
|---|---|
| One memory for instructions and data | Separate physical memories |
| One common bus, used in turn | Separate buses |
| Cannot fetch an instruction and read or write data at the same time | Can do both in parallel |
| An instruction usually takes several clock cycles (4 or more in simple machines) | An instruction can be completed in a single cycle |
| Cheaper | Costlier; an advancement of Von Neumann |
| Personal and small computers | Microcontrollers, signal processing |

### History

| Generation (as in the PDF) | Main points |
|---|---|
| First, 1940s–1950s | No OS. Big machines. Programs on **punched cards**: each line stood for instructions, and the holes were read electronically. Magnetic drum as main memory |
| Second, 1950–1970 | **Magnetic tape** stored programs permanently, more than cards could; data moved from tape to RAM. Batch processing era |
| Third, 1980–1990 | OS such as MS-DOS and Unix spread, hard disks became popular, RAM grew, multiprogramming became popular |
| Fourth, 2000–present | Network and distributed OS (hundreds of connected computers), real-time OS |

The dates are rough. Simple batch monitors already existed in the 1950s, multiprogramming in the 1960s and Unix in the early 1970s.

### Batch operating system

<svg viewBox="0 0 340 146" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">Batch OS</text>
<rect x="2" y="22" width="34" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="19.0" y="36.0" text-anchor="middle" font-size="9" fill="#111">Job 1</text>
<polyline points="36,32 49,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="49,32 41.8,28.5 41.8,35.5" fill="#1a5fb4"/>
<rect x="87" y="22" width="34" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="104.0" y="36.0" text-anchor="middle" font-size="9" fill="#111">Batch</text>
<polyline points="77,32 86,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="86,32 78.8,28.5 78.8,35.5" fill="#1a5fb4"/>
<polyline points="121,32 133,32" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="133,32 125.8,28.5 125.8,35.5" fill="#1a5fb4"/>
<rect x="2" y="52" width="34" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="19.0" y="66.0" text-anchor="middle" font-size="9" fill="#111">Job 2</text>
<polyline points="36,62 49,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="49,62 41.8,58.5 41.8,65.5" fill="#1a5fb4"/>
<rect x="87" y="52" width="34" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="104.0" y="66.0" text-anchor="middle" font-size="9" fill="#111">Batch</text>
<polyline points="77,62 86,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="86,62 78.8,58.5 78.8,65.5" fill="#1a5fb4"/>
<polyline points="121,62 133,62" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="133,62 125.8,58.5 125.8,65.5" fill="#1a5fb4"/>
<rect x="2" y="82" width="34" height="20" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="19.0" y="96.0" text-anchor="middle" font-size="9" fill="#111">Job 3</text>
<polyline points="36,92 49,92" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="49,92 41.8,88.5 41.8,95.5" fill="#1a5fb4"/>
<rect x="87" y="82" width="34" height="20" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="104.0" y="96.0" text-anchor="middle" font-size="9" fill="#111">Batch</text>
<polyline points="77,92 86,92" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="86,92 78.8,88.5 78.8,95.5" fill="#1a5fb4"/>
<polyline points="121,92 133,92" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="133,92 125.8,88.5 125.8,95.5" fill="#1a5fb4"/>
<rect x="50" y="22" width="27" height="80" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="63.5" y="66.0" text-anchor="middle" font-size="11" fill="#111">OS</text>
<rect x="134" y="22" width="30" height="80" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="149.0" y="66.0" text-anchor="middle" font-size="10" fill="#111">CPU</text>
<text x="262" y="12" text-anchor="middle" font-size="10.5" fill="#111" font-weight="bold">RTOS layers</text>
<rect x="196" y="22" width="134" height="24" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="263.0" y="38.0" text-anchor="middle" font-size="10" fill="#111">Applications</text>
<rect x="196" y="46" width="134" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="263.0" y="62.0" text-anchor="middle" font-size="10" fill="#111">RTOS kernel</text>
<rect x="196" y="70" width="134" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="263.0" y="86.0" text-anchor="middle" font-size="10" fill="#111">Board support package</text>
<rect x="196" y="94" width="134" height="24" rx="0" fill="#eeeeee" stroke="#111" stroke-width="1.5"/>
<text x="263.0" y="110.0" text-anchor="middle" font-size="10" fill="#111">Custom hardware</text>
<text x="170" y="140" text-anchor="middle" font-size="9.5" fill="#111">Each layer uses only the one below it.</text>
</g>
</svg>

An operator groups **similar jobs** into batches, and the batches run one after another. When a job waits for I/O, no other program is loaded until it ends. Examples: payroll, bank statements.

- **Advantage:** repeated jobs run fast without user interaction.
- **Disadvantages:** CPU idle time, low throughput, not suitable for interactive work.

### Real-time operating system (RTOS)

It processes data as it arrives, without buffering delay, and must answer within a **deadline**. The time to process an input and respond is the **response time**; it must be small. Examples: traffic control, missile systems.

| Hard real time | Soft real time |
|---|---|
| Very strict deadlines; a miss is a failure | Less strict; a late answer is only worth less |
| Satellite control | Banking (PDF's example), video streaming |

- It works mainly from primary memory.
- **Advantages:** very few errors, focus on running applications, best use of devices.
- **Restrictions:** few tasks, heavy use of resources, complex algorithms, thread priorities must be set.
- Layers from the top: applications, RTOS kernel, board support package, custom hardware (right part of the figure above).

### Distributed and multiprocessor systems

<svg viewBox="0 0 340 150" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<text x="80" y="12" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">Distributed: own memory</text>
<rect x="10" y="62" width="140" height="24" rx="0" fill="#e6f4ea" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="78.0" text-anchor="middle" font-size="9.5" fill="#111">Network + distributed OS</text>
<rect x="8" y="24" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="30.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 1</text>
<polyline points="30,46 30,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="30,61 33.5,53.8 26.5,53.8" fill="#1a5fb4"/>
<rect x="58" y="24" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="80.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 2</text>
<polyline points="80,46 80,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="80,61 83.5,53.8 76.5,53.8" fill="#1a5fb4"/>
<rect x="108" y="24" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="130.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 3</text>
<polyline points="130,46 130,61" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="130,61 133.5,53.8 126.5,53.8" fill="#1a5fb4"/>
<rect x="32" y="106" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="54.0" y="121.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 4</text>
<polyline points="54,106 54,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="54,87 50.5,94.2 57.5,94.2" fill="#1a5fb4"/>
<rect x="84" y="106" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="106.0" y="121.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 5</text>
<polyline points="106,106 106,87" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="106,87 102.5,94.2 109.5,94.2" fill="#1a5fb4"/>
<text x="260" y="12" text-anchor="middle" font-size="10" fill="#111" font-weight="bold">Multiprocessor: shared</text>
<polyline points="184,72 336,72" fill="none" stroke="#111" stroke-width="1.5"/>
<rect x="186" y="24" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="208.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 1</text>
<polyline points="208,46 208,71" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="208,71 211.5,63.8 204.5,63.8" fill="#1a5fb4"/>
<polygon points="208,46 204.5,53.2 211.5,53.2" fill="#1a5fb4"/>
<rect x="238" y="24" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="260.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 2</text>
<polyline points="260,46 260,71" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="260,71 263.5,63.8 256.5,63.8" fill="#1a5fb4"/>
<polygon points="260,46 256.5,53.2 263.5,53.2" fill="#1a5fb4"/>
<rect x="290" y="24" width="44" height="22" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="312.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">CPU 3</text>
<polyline points="312,46 312,71" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="312,71 315.5,63.8 308.5,63.8" fill="#1a5fb4"/>
<polygon points="312,46 308.5,53.2 315.5,53.2" fill="#1a5fb4"/>
<rect x="196" y="100" width="56" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="224.0" y="116.0" text-anchor="middle" font-size="10" fill="#111">Memory</text>
<rect x="272" y="100" width="56" height="24" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="300.0" y="116.0" text-anchor="middle" font-size="10" fill="#111">I/O</text>
<polyline points="224,73 224,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="224,99 227.5,91.8 220.5,91.8" fill="#1a5fb4"/>
<polygon points="224,73 220.5,80.2 227.5,80.2" fill="#1a5fb4"/>
<polyline points="300,73 300,99" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="300,99 303.5,91.8 296.5,91.8" fill="#1a5fb4"/>
<polygon points="300,73 296.5,80.2 303.5,80.2" fill="#1a5fb4"/>
<text x="260" y="142" text-anchor="middle" font-size="9.5" fill="#111">one common bus</text>
</g>
</svg>

| | Distributed OS | Multiprocessor OS |
|---|---|---|
| Hardware | Independent computers joined by a network (loosely coupled) | One computer with several CPUs (tightly coupled) |
| Memory | Each has its own CPU and memory; processors differ in size and function | CPUs share bus, memory and devices |
| Main use | Jobs run by many CPUs; a user can open files stored on another computer | Higher speed; example Unix |
| Advantages | No single point of failure, efficiency and interoperability, room for innovation | Higher throughput, higher reliability |
| Disadvantages | More things to secure, complex design, monitoring | Costly, complicated OS code, large main memory needed |

### Booting

<svg viewBox="0 0 340 70" width="340" xmlns="http://www.w3.org/2000/svg">
<g font-family="sans-serif">
<rect x="2" y="20" width="60" height="30" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="32.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">Power on</text>
<polyline points="62,35 69,35" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="69,35 61.8,31.5 61.8,38.5" fill="#1a5fb4"/>
<rect x="70" y="20" width="60" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="100.0" y="33.25" text-anchor="middle" font-size="9.5" fill="#111">BIOS</text>
<text x="100.0" y="44.75" text-anchor="middle" font-size="9.5" fill="#111">+ POST</text>
<polyline points="130,35 137,35" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="137,35 129.8,31.5 129.8,38.5" fill="#1a5fb4"/>
<rect x="138" y="20" width="60" height="30" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="168.0" y="33.25" text-anchor="middle" font-size="9.5" fill="#111">Boot</text>
<text x="168.0" y="44.75" text-anchor="middle" font-size="9.5" fill="#111">loader</text>
<polyline points="198,35 205,35" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="205,35 197.8,31.5 197.8,38.5" fill="#1a5fb4"/>
<rect x="206" y="20" width="60" height="30" rx="0" fill="#e8f1fb" stroke="#111" stroke-width="1.5"/>
<text x="236.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">Kernel</text>
<polyline points="266,35 273,35" fill="none" stroke="#1a5fb4" stroke-width="1.5"/>
<polygon points="273,35 265.8,31.5 265.8,38.5" fill="#1a5fb4"/>
<rect x="274" y="20" width="60" height="30" rx="0" fill="#fff3cd" stroke="#111" stroke-width="1.5"/>
<text x="304.0" y="39.0" text-anchor="middle" font-size="9.5" fill="#111">OS ready</text>
</g>
</svg>

Booting is the start-up sequence that brings the OS into memory. If any hardware or OS part in it fails, the boot fails.

1. The user presses the power button.
2. The CPU executes a fixed JUMP to a set address in **ROM**, where the **BIOS** is, and runs the BIOS from there.
3. The BIOS does the **POST** (power-on self test). If it fails, booting halts.
4. If it succeeds, the BIOS loads the boot sector with the partition table into RAM and the **boot loader** of the first (active) partition starts.
5. The boot loader (**bootstrap loader**) runs its second stage, finds the **kernel**, loads it into RAM and hands over control.

Every computer has a boot program; it is the first program to run.

## Summary

- Multiprogramming keeps the CPU busy; time sharing adds a quantum.
- System call = trap to the kernel, found through a table indexed by the call number. Parameters go in registers, a block or the stack.
- Mode bit: 0 kernel, 1 user. Privileged instructions run only in kernel mode.
- Process = text + data + heap + stack + PC and registers. Its attributes are in the PCB.
- States: new, ready, running, waiting, terminated, suspended ready, suspended wait.
- `fork()` $n$ times in series: $2^n$ processes, $2^n-1$ children. Copy-on-write delays the copying.
- Threads share code, data, heap and files; each has its own PC, registers and stack.
- Models: many to one, one to one, many to many.
