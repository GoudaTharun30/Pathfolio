module.exports = {
  slug: 'embedded-systems-engineer',
  title: 'Embedded Systems & Firmware Engineer',
  category: 'Embedded Systems',
  branches: ['ECE', 'EEE', 'CSE'],
  description: 'Architect bare-metal and RTOS firmware in C/C++ for ARM Cortex-M microcontrollers—covering peripherals, DMA, communication buses, FreeRTOS, bootloaders, and hardware bring-up.',
  requiredSkills: [
    'Embedded C & Bitwise Manipulation',
    'ARM Cortex-M Architecture & Memory Map',
    'MCU Peripherals (GPIO, ADC, DAC, Timers/PWM)',
    'Serial Buses (UART, SPI, I2C, CAN)',
    'Interrupts (NVIC) & DMA Transfers',
    'FreeRTOS (Tasks, Semaphores, Queues)',
    'Logic Analyzer & Oscilloscope Debugging',
    'Bootloaders, OTA & Low-Power Sleep'
  ],
  tags: ['hardware', 'embedded', 'c-cpp', 'firmware'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Embedded Firmware Engineer',
      'Embedded Systems Developer (ARM / RTOS)',
      'Automotive Embedded Software Engineer',
      'Hardware-Software Bring-Up Engineer'
    ],
    certifications: [
      'NPTEL Embedded System Design with ARM',
      'ARM Accredited Engineer / Cortex-M Training',
      'FreeRTOS & Embedded Linux Foundations'
    ],
    typicalEmployers: [
      'Semiconductor & MCU Leaders (Qualcomm, Texas Instruments, STMicroelectronics, NXP, Microchip, Renesas)',
      'Automotive & EV Firmware (Bosch, Continental, Ather Energy, Ola Electric, KPIT, Tata Elxsi)',
      'Consumer, Medical & Defence (Samsung R&D, Honeywell, BEL, Rockwell Automation, boat/Noise)'
    ],
    entryRoute: 'Master Embedded C (pointers, volatile, structs, bitwise), write register-level peripheral drivers on STM32/ESP32, build a multi-task FreeRTOS project, and know how to debug with SWD + logic analyzer.',
    futureOutlook: 'EVs, industrial automation, wearables, and edge AIoT keep Embedded C/C++ and RTOS firmware engineers in high demand across India.'
  },
  levels: [
    {
      level: 1,
      title: 'Embedded C & Microcontroller Architecture',
      description: 'Bitwise C, volatile/const/static, ARM Cortex-M memory map, and linker scripts.',
      topics: [
        {
          id: 'emb-c-bitwise',
          title: 'Embedded C, Bitwise Operations & Memory Qualifiers',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master bitwise masking/shifting, volatile for memory-mapped I/O, const flash placement, struct padding/alignment, and function pointers.',
          whyItMatters: 'Every embedded interview starts with volatile, pointer arithmetic, and bit-manipulation questions.',
          prerequisites: [],
          skills: ['Embedded C', 'Bitwise Ops', 'volatile & Pointers'],
          concepts: ['Set/clear/toggle bit masks', 'volatile & compiler optimization barriers', 'Little-endian & struct packing'],
          resources: [
            { title: 'NPTEL Embedded Systems Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Write a lock-free ring buffer in C using uint8_t arrays without dynamic malloc()']
        },
        {
          id: 'emb-arm-architecture',
          title: 'ARM Cortex-M Architecture, Memory Map & Linker Scripts',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Understand Flash vs SRAM (.text, .data, .bss), stack/heap growth, startup reset vector, and GCC arm-none-eabi linker scripts.',
          whyItMatters: 'Understanding .data copy and .bss zeroing explains how C code boots from bare silicon.',
          prerequisites: [],
          skills: ['ARM Cortex-M', 'Linker Scripts', 'Startup Code'],
          concepts: ['Flash (.text/.rodata) vs RAM (.data/.bss)', 'Vector table & Reset_Handler', 'Stack overflow detection'],
          resources: [
            { title: 'ARM Cortex-M Documentation', type: 'documentation', url: 'https://developer.arm.com/' }
          ],
          practiceIdeas: ['Inspect an arm-none-eabi-objdump map file and trace where global const vs non-const arrays live']
        }
      ]
    },
    {
      level: 2,
      title: 'Peripherals, Interrupts & Timers',
      description: 'GPIO, NVIC interrupts, timers, PWM, ADC, and DMA.',
      topics: [
        {
          id: 'emb-mcu-peripherals',
          title: 'GPIO, NVIC Interrupts, EXTI & Analog ADC/DAC',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Configure push-pull vs open-drain GPIO, NVIC interrupt priorities, debouncing, and multi-channel ADC sampling with reference calibration.',
          whyItMatters: 'Writing short, deterministic ISRs prevents missed events and priority inversion.',
          prerequisites: ['emb-c-bitwise', 'emb-arm-architecture'],
          skills: ['GPIO', 'NVIC Interrupts', 'ADC / DAC'],
          concepts: ['Push-pull vs open-drain', 'NVIC preemption vs sub-priority', 'ADC sampling time & Nyquist aliasing'],
          resources: [
            { title: 'STMicroelectronics STM32 Docs', type: 'documentation', url: 'https://www.st.com/' }
          ],
          practiceIdeas: ['Write an EXTI button interrupt handler that debounces via timer without using delay_ms() in ISR']
        },
        {
          id: 'emb-timers-pwm',
          title: 'Hardware Timers, Input Capture & PWM Control',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Calculate timer prescalers and ARR auto-reload values, generate complementary PWM with dead-time, and measure pulse width via input capture.',
          whyItMatters: 'Motor control, buck converters, and ultrasonic/encoder decoding all depend on hardware timers.',
          prerequisites: ['emb-mcu-peripherals'],
          skills: ['Hardware Timers', 'PWM', 'Input Capture'],
          concepts: ['Prescaler & ARR frequency math', 'Edge-aligned vs center-aligned PWM', 'Quadrature encoder interface'],
          resources: [
            { title: 'STM32 Timer Cookbook', type: 'documentation', url: 'https://www.st.com/' }
          ],
          practiceIdeas: ['Generate a 20 kHz variable-duty PWM signal and read back frequency using a second timer in input-capture mode']
        },
        {
          id: 'emb-dma',
          title: 'Direct Memory Access (DMA) & Zero-Copy Buffers',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Configure circular/ping-pong DMA for high-speed ADC sampling and UART/SPI transfers freeing CPU cycles.',
          whyItMatters: 'Polling or per-byte interrupts at 1 MSPS ADC or 2 Mbps UART saturates the CPU.',
          prerequisites: ['emb-mcu-peripherals'],
          skills: ['DMA', 'Ping-Pong Buffers', 'Zero-Copy'],
          concepts: ['Peripheral-to-memory circular DMA', 'Half-transfer & transfer-complete ISRs', 'Cache coherency (D-Cache)'],
          resources: [
            { title: 'ARM Cortex-M DMA Guides', type: 'documentation', url: 'https://developer.arm.com/' }
          ],
          practiceIdeas: ['Implement double-buffered (ping-pong) ADC DMA sampling computing RMS without dropping samples']
        }
      ]
    },
    {
      level: 3,
      title: 'Communication Protocols & Bus Debugging',
      description: 'UART, SPI, I2C, CAN/RS-485, and logic analyzer decoding.',
      topics: [
        {
          id: 'emb-comm-protocols',
          title: 'Serial Buses: UART, SPI, I2C & Framing Protocols',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Master SPI CPOL/CPHA modes, I2C open-drain pull-ups/clock-stretching/bus-recovery, UART baud tolerances, and CRC-16 packet framing.',
          whyItMatters: 'Sensor bring-up fails most often on wrong SPI mode, missing I2C pull-ups, or unrecovered I2C SDA lockups.',
          prerequisites: ['emb-mcu-peripherals'],
          skills: ['UART / SPI / I2C', 'CRC Framing', 'Sensor Drivers'],
          concepts: ['SPI Mode 0–3 (CPOL/CPHA)', 'I2C ACK/NACK & 9-clock bus recovery', 'COBS/SLIP packet framing & CRC'],
          resources: [
            { title: 'TI I2C & SPI Bus Guides', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Write a modular I2C IMU/BME280 driver separated into HAL-agnostic bus read/write callbacks']
        },
        {
          id: 'emb-can-industrial',
          title: 'CAN / CAN-FD, Modbus RTU (RS-485) & USB CDC',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Configure CAN bit-timing, acceptance filters, RS-485 DE/RE direction timing, and USB CDC virtual COM telemetry.',
          whyItMatters: 'Automotive, EV BMS, and industrial controllers communicate over CAN and RS-485.',
          prerequisites: ['emb-comm-protocols'],
          skills: ['CAN / CAN-FD', 'RS-485 Modbus', 'USB CDC'],
          concepts: ['CAN arbitration & bit-timing TQ', 'Hardware acceptance filter masks', 'RS-485 half-duplex turnaround'],
          resources: [
            { title: 'TI CAN & RS-485 App Notes', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Configure CAN hardware acceptance filters to accept only a 4-ID range out of 100 bus messages']
        },
        {
          id: 'emb-lab-debug',
          title: 'SWD/JTAG Debugging, Logic Analyzers & HardFault Triage',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Debug with OpenOCD/GDB breakpoints, decode SPI/I2C on a logic analyzer, and unwind ARM Cortex-M HardFault CFSR/LR/PC registers.',
          whyItMatters: 'Printf debugging changes timing and masks race conditions; hardware debuggers find root causes fast.',
          prerequisites: ['emb-comm-protocols'],
          skills: ['GDB / SWD', 'Logic Analyzer', 'HardFault Debugging'],
          concepts: ['SWD breakpoints & watchpoints', 'ARM HardFault CFSR/HFSR registers', 'Logic analyzer trigger & decode'],
          resources: [
            { title: 'ARM CoreSight & Debug Docs', type: 'documentation', url: 'https://developer.arm.com/' }
          ],
          practiceIdeas: ['Write a HardFault handler that prints stacked PC, LR, and CFSR fault bits over UART']
        }
      ]
    },
    {
      level: 4,
      title: 'Real-Time Operating Systems (FreeRTOS)',
      description: 'Preemptive scheduling, synchronization, priority inversion, and static allocation.',
      topics: [
        {
          id: 'emb-freertos',
          title: 'FreeRTOS Tasks, Queues, Semaphores & Priority Inversion',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Architect multi-task firmware with deterministic priorities, thread-safe queues, binary/counting semaphores, mutex priority inheritance, and static RAM allocation.',
          whyItMatters: 'Production firmware separates fast sensor acquisition, comms, and UI/logging without blocking.',
          prerequisites: ['emb-timers-pwm', 'emb-comm-protocols'],
          skills: ['FreeRTOS', 'Concurrency', 'Priority Inheritance'],
          concepts: ['Preemptive tick scheduling', 'Queue vs Semaphore vs Mutex', 'Priority inversion & FromISR APIs'],
          resources: [
            { title: 'FreeRTOS Official Documentation', type: 'documentation', url: 'https://www.freertos.org/Documentation/RTOS_book.html' }
          ],
          practiceIdeas: ['Build a 3-task FreeRTOS app (ADC producer -> Queue -> Filter/UART consumer + Watchdog heartbeat)']
        },
        {
          id: 'emb-state-machines',
          title: 'Event-Driven State Machines & Watchdog Architecture',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Implement table-driven or switch-case Hierarchical State Machines (FSMs), Independent/Window Watchdogs (IWDG), and brown-out recovery.',
          whyItMatters: 'Spaghetti boolean flags cause impossible-to-reproduce field hangs; explicit FSMs keep firmware predictable.',
          prerequisites: ['emb-freertos'],
          skills: ['State Machines', 'Watchdogs (IWDG)', 'Fault Recovery'],
          concepts: ['Table-driven FSMs', 'Watchdog task health check-in', 'Reset-reason telemetry logging'],
          resources: [
            { title: 'FreeRTOS Task Notifications', type: 'documentation', url: 'https://www.freertos.org/' }
          ],
          practiceIdeas: ['Refactor a multi-mode device controller into an explicit event-driven state table with unit tests']
        }
      ]
    },
    {
      level: 5,
      title: 'Bootloaders, Low Power & Production Firmware',
      description: 'Dual-bank OTA bootloaders, sleep modes, and host unit testing.',
      topics: [
        {
          id: 'emb-bootloader-ota',
          title: 'Custom Bootloaders, CRC Verification & Safe OTA Updates',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Design a two-stage bootloader (Flash partitioning, vector table VTOR relocation, CRC32/ECDSA signature check, A/B rollback).',
          whyItMatters: 'Field devices cannot be bricked if power drops halfway through a firmware update.',
          prerequisites: ['emb-arm-architecture', 'emb-comm-protocols'],
          skills: ['Bootloaders', 'VTOR Relocation', 'OTA Rollback'],
          concepts: ['Flash sector partitioning', 'SCB->VTOR relocation & jump-to-app', 'A/B dual-bank atomic swap'],
          resources: [
            { title: 'ARM Cortex-M Bootloader Guides', type: 'documentation', url: 'https://developer.arm.com/' }
          ],
          practiceIdeas: ['Write a minimal bootloader checking CRC32 of an app binary slot before relocating VTOR and jumping']
        },
        {
          id: 'emb-low-power',
          title: 'Ultra-Low-Power Firmware (Sleep / Stop / Standby Modes)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Minimize sleep current to microamps using Sleep/Stop modes, RTC wakeups, clock gating, and floating-GPIO termination.',
          whyItMatters: 'Battery-powered sensors must run for months or years on a single cell.',
          prerequisites: ['emb-mcu-peripherals', 'emb-freertos'],
          skills: ['Low-Power Modes', 'RTC Wakeup', 'Power Profiling'],
          concepts: ['Run vs Sleep vs Stop vs Deep-Sleep', 'FreeRTOS tickless idle', 'Floating pin leakage elimination'],
          resources: [
            { title: 'STM32 Low Power App Notes', type: 'documentation', url: 'https://www.st.com/' }
          ],
          practiceIdeas: ['Compute battery life for an MCU waking 100ms every 60s at 15 mA active and 5 uA sleep']
        },
        {
          id: 'emb-unit-testing',
          title: 'Host-Based Firmware Unit Testing & CI (Unity / CppUTest)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Separate hardware registers behind clean HAL interfaces so protocol parsers, ring buffers, and FSMs run in GCC/Clang CI in milliseconds.',
          whyItMatters: 'Testing firmware logic only on physical hardware slows teams down; host-side CI catches bugs on every commit.',
          prerequisites: ['emb-c-bitwise', 'emb-state-machines'],
          skills: ['Firmware Testing', 'HAL Mocking', 'CI/CD'],
          concepts: ['Hardware-abstraction boundary', 'Mocking SPI/I2C register reads', 'Static analysis (cppcheck / -Wall -Werror)'],
          resources: [
            { title: 'Throw The Switch Unity Docs', type: 'documentation', url: 'https://www.throwtheswitch.org/unity' }
          ],
          practiceIdeas: ['Run host-based Unity/C unit tests in GitHub Actions for a ring buffer and CRC-16 parser']
        }
      ]
    },
    {
      level: 6,
      title: 'Embedded Linux & Modern C++',
      description: 'Embedded C++20/23 patterns and Yocto/Buildroot Linux overview.',
      topics: [
        {
          id: 'emb-cpp-embedded',
          title: 'Zero-Overhead Embedded C++ (RAII, constexpr, std::span)',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Use compile-time constexpr register maps, templates, RAII lock guards, and fixed-capacity containers without exceptions or RTTI.',
          whyItMatters: 'Modern robotics and automotive firmware increasingly adopts zero-overhead C++ over raw C.',
          prerequisites: ['emb-c-bitwise', 'emb-freertos'],
          skills: ['Embedded C++', 'Zero-Overhead', 'RAII'],
          concepts: ['-fno-exceptions -fno-rtti', 'constexpr & static_assert', 'etl::vector / fixed-memory pools'],
          resources: [
            { title: 'ISO C++ Core Guidelines', type: 'documentation', url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines' }
          ],
          practiceIdeas: ['Implement a compile-time fixed-size RingBuffer<T, N> template class without heap allocation']
        },
        {
          id: 'emb-linux-basics',
          title: 'Embedded Linux Basics (Device Tree, U-Boot, Yocto/Buildroot)',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Understand SoC boot flow (ROM -> SPL -> U-Boot -> Kernel -> RootFS), Device Tree (.dts) hardware description, and Buildroot/Yocto.',
          whyItMatters: 'Gateways, infotainment, and edge-AI cameras run Embedded Linux alongside an MCU co-processor.',
          prerequisites: ['emb-arm-architecture'],
          skills: ['Embedded Linux', 'Device Tree', 'U-Boot / Buildroot'],
          concepts: ['4-stage Linux boot sequence', 'Device Tree bindings (.dts/.dtsi)', 'User-space sysfs/libgpiod vs kernel driver'],
          resources: [
            { title: 'Bootlin Embedded Linux Docs', type: 'documentation', url: 'https://bootlin.com/docs/' }
          ],
          practiceIdeas: ['Trace a Device Tree I2C sensor node binding and match it to a Linux kernel driver compatible string']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Zero-Malloc Lock-Free Ring Buffer & CRC-16 Protocol Parser in C',
      difficulty: 'easy',
      description: 'Implement a production-grade circular ring buffer, COBS/delimiter packet framer, and CRC-16-CCITT parser in strict MISRA-friendly C with host Unity unit tests.',
      whyBuildIt: 'Tests pure Embedded C mastery, bitwise ops, and deterministic zero-heap memory design.',
      estimatedTime: '1 week',
      technologies: ['C11', 'Unity Test', 'GCC / CMake', 'GitHub Actions'],
      skillsLearned: ['Zero-Malloc C', 'Ring Buffers', 'CRC-16 Framing'],
      features: ['Power-of-2 / generic ring buffer', 'Single-producer single-consumer safety', 'CRC-16-CCITT lookup & bitwise verification', '20+ host-side CI unit tests'],
      developmentSteps: [
        'Design ring_buf_t struct with static backing buffer and head/tail indices',
        'Implement push/pop/peek handling wrap-around and full/empty states cleanly',
        'Implement a state-machine UART packet parser (SOF, Length, Payload, CRC16)',
        'Handle corrupted bytes, truncated frames, and buffer-full backpressure',
        'Write 20+ Unity unit tests including randomized fuzz bytes',
        'Compile with -Wall -Wextra -Werror -fsanitize=address,undefined in CI'
      ],
      relatedTopicIds: ['emb-c-bitwise', 'emb-unit-testing']
    },
    {
      title: 'Bare-Metal Register-Level PWM & Quadrature Encoder Motor Controller',
      difficulty: 'easy',
      description: 'Write register-level timer PWM and quadrature encoder decoding drivers on STM32/ESP32 (or QEMU/simulator) with closed-loop PID speed control.',
      whyBuildIt: 'Proves you can read a Reference Manual and configure hardware timers without bloat.',
      estimatedTime: '1-2 weeks',
      technologies: ['Embedded C', 'STM32 / ARM Cortex-M', 'Timers & PWM', 'PID'],
      skillsLearned: ['Register-Level Drivers', 'Timer PWM', 'Encoder Speed Loop'],
      features: ['20 kHz hardware PWM generation', 'Hardware quadrature encoder RPM reading', 'Fixed-point/float PID loop at 100 Hz', 'UART CSV telemetry output'],
      developmentSteps: [
        'Configure timer clock, prescaler, and ARR for 20 kHz PWM output',
        'Configure a second timer in quadrature encoder interface mode',
        'Set up a 10 ms periodic timer ISR flagging a deterministic 100 Hz control tick',
        'Compute RPM from encoder delta and run a PI/PID speed controller with anti-windup',
        'Stream setpoint, measured RPM, and duty cycle over UART',
        'Verify PWM frequency and duty steps on an oscilloscope/logic analyzer'
      ],
      relatedTopicIds: ['emb-mcu-peripherals', 'emb-timers-pwm']
    },
    {
      title: 'FreeRTOS Multi-Sensor Data Logger with DMA & Watchdog',
      difficulty: 'medium',
      description: 'Architect a 4-task FreeRTOS firmware combining circular ADC DMA, I2C/SPI environmental sensor polling, thread-safe queue logging, and IWDG watchdog supervision.',
      whyBuildIt: 'Demonstrates real-world RTOS concurrency, DMA, and fault-tolerant design.',
      estimatedTime: '2-3 weeks',
      technologies: ['FreeRTOS', 'Embedded C', 'DMA', 'SPI / I2C'],
      skillsLearned: ['FreeRTOS Concurrency', 'Circular DMA', 'Watchdog Supervision'],
      features: ['Ping-pong ADC DMA sampling', 'HAL-abstracted I2C/SPI sensor driver', 'Static FreeRTOS queues & mutexes', 'Health-monitored Independent Watchdog'],
      developmentSteps: [
        'Configure FreeRTOS with static memory allocation (configSUPPORT_STATIC_ALLOCATION=1)',
        'Implement ping-pong DMA ADC task notified via xTaskNotifyFromISR',
        'Create an I2C/SPI sensor task protected by mutex-guarded bus access',
        'Aggregate readings via a FreeRTOS Queue to a UART/SD logger task',
        'Add a Supervisor task checking heartbeats from all tasks before kicking IWDG',
        'Test stalling one task intentionally and verify clean watchdog recovery'
      ],
      relatedTopicIds: ['emb-dma', 'emb-comm-protocols', 'emb-freertos', 'emb-state-machines']
    },
    {
      title: 'Dual-Bank Bootloader with CRC32 Verification & Safe Rollback',
      difficulty: 'medium',
      description: 'Build a custom ARM Cortex-M bootloader in C that validates firmware CRC32 + header magic, relocates SCB->VTOR, jumps to the app, and rolls back on boot failure.',
      whyBuildIt: 'Bootloaders and safe OTA are among the highest-value firmware engineering skills.',
      estimatedTime: '2-3 weeks',
      technologies: ['ARM Cortex-M', 'GCC Linker Script', 'CRC32', 'UART / Flash'],
      skillsLearned: ['Linker Scripts', 'VTOR Relocation', 'Fail-Safe Bootloader'],
      features: ['Custom Flash partition linker scripts', 'Metadata header + CRC32 validation', 'Clean peripheral de-init & VTOR jump', '3-strike boot-count rollback'],
      developmentSteps: [
        'Split MCU Flash in linker scripts into Bootloader, Slot A, Slot B, and Scratch/Metadata',
        'Write a Python host tool that prepends magic, version, size, and CRC32 to app.bin',
        'Implement bootloader CRC32 verification over Flash Slot A/B',
        'De-initialize SysTick/clocks, set MSP, set SCB->VTOR, and branch to app Reset_Handler',
        'Implement a boot-counter flag cleared by app after 5s healthy run (auto-rollback if not cleared)',
        'Test flashing a corrupted image and verify rejection + fallback'
      ],
      relatedTopicIds: ['emb-arm-architecture', 'emb-bootloader-ota']
    },
    {
      title: 'Low-Power CAN-FD / BLE Industrial Node with HardFault Telemetry',
      difficulty: 'hard',
      description: 'Build a complete production-style embedded node combining FreeRTOS tickless low-power sleep, CAN/BLE telemetry, HardFault crash-dump to Flash, and CI host tests.',
      whyBuildIt: 'Unites low-power engineering, industrial comms, crash diagnostics, and CI testing.',
      estimatedTime: '3-4 weeks',
      technologies: ['FreeRTOS', 'Embedded C', 'CAN / BLE', 'Unity CI', 'Low Power'],
      skillsLearned: ['Low-Power Firmware', 'Crash Dump Diagnostics', 'Full-Lifecycle Firmware'],
      features: ['Stop-mode sleep with RTC wakeup', 'CAN-FD / BLE structured telemetry frames', 'HardFault PC/LR/CFSR flash crash logger', 'Automated GitHub Actions unit-test suite'],
      developmentSteps: [
        'Configure RTC periodic wakeup and Stop-mode entry inside FreeRTOS idle hook',
        'Ensure all unused GPIOs are analog/pulled to eliminate leakage current',
        'Implement CAN-FD or BLE GATT telemetry packing with hardware filter/advertising control',
        'Write a HardFault assembly/C handler saving PC, LR, and CFSR into retained backup RAM/Flash',
        'Separate protocol & FSM logic for 100% host-side Unity test execution in CI',
        'Document power budget, state diagram, and crash-recovery flow'
      ],
      relatedTopicIds: ['emb-can-industrial', 'emb-lab-debug', 'emb-low-power', 'emb-unit-testing']
    }
  ],
  interviewPreparation: [
    'Explain the volatile keyword in C — give two real embedded bugs that happen when volatile is omitted.',
    'What happens between MCU power-on reset and the first line of main()?',
    'Explain priority inversion in an RTOS and how mutex priority inheritance solves it.',
    'Compare UART, SPI, and I2C in terms of wires, speed, addressing, and electrical signaling.',
    'Why should you never call malloc() or printf() inside an Interrupt Service Routine (ISR)?',
    'Walk through how a Cortex-M bootloader jumps to an application image safely.',
    'How do you debug an I2C bus where SDA is stuck low after an MCU reset mid-transaction?'
  ],
  recommendedResources: [
    { title: 'FreeRTOS Official Documentation & Book', type: 'documentation', url: 'https://www.freertos.org/Documentation/RTOS_book.html' },
    { title: 'ARM Developer Cortex-M Docs', type: 'documentation', url: 'https://developer.arm.com/' },
    { title: 'NPTEL Embedded Systems Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'Throw The Switch Unity C Testing', type: 'documentation', url: 'https://www.throwtheswitch.org/unity' }
  ]
};
