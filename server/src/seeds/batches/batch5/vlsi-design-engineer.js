module.exports = {
  slug: 'vlsi-design-engineer',
  title: 'VLSI & ASIC/FPGA Design Engineer',
  category: 'VLSI & Semiconductor',
  branches: ['ECE', 'EEE', 'CSE'],
  description: 'Design, verify, and synthesize digital ICs and FPGAs using SystemVerilog RTL, UVM/constrained-random verification, Static Timing Analysis (STA), CDC, and RTL-to-GDSII physical design.',
  requiredSkills: [
    'Digital Logic, FSMs & Computer Architecture',
    'Verilog & SystemVerilog RTL Design',
    'SystemVerilog Verification & UVM Basics',
    'Static Timing Analysis (Setup, Hold, Slack)',
    'Clock Domain Crossing (CDC) & Reset Design',
    'Synthesis, Constraints (SDC) & Area/Power',
    'FPGA Prototyping (Vivado / Yosys)',
    'Physical Design & CMOS Fundamentals'
  ],
  tags: ['hardware', 'vlsi', 'semiconductor', 'digital'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'RTL Design Engineer',
      'Design Verification (DV) Engineer',
      'Physical Design (PD) / STA Engineer',
      'FPGA Design Engineer'
    ],
    certifications: [
      'NPTEL Digital System Design / VLSI Physical Design',
      'Maven Silicon / Arm / RISC-V Training Foundations',
      'IEEE / Cadence / Synopsys University Program Labs'
    ],
    typicalEmployers: [
      'Global Semiconductor Leaders (Qualcomm, NVIDIA, Intel, AMD, Broadcom, Texas Instruments, MediaTek, Arm)',
      'EDA & Silicon Services (Synopsys, Cadence, Siemens EDA, Mirafra, Tessolve, MosChip)',
      'Indian Semiconductor & Strategic Fab/Design (Tata Electronics, CG Power, ISRO SCL, C-DAC)'
    ],
    entryRoute: 'Master digital logic (setup/hold, FSMs, FIFOs), write clean synthesizable SystemVerilog RTL (AXI/APB/UART/RISC-V), verify with self-checking testbenches, and run Yosys/Verilator/Vivado.',
    futureOutlook: 'Bengaluru/Hyderabad/Noida are global hubs for 3nm/2nm ASIC design and verification, alongside India’s Semiconductor Mission fabs and OSAT expansion.'
  },
  levels: [
    {
      level: 1,
      title: 'Digital Logic, CMOS & Computer Architecture',
      description: 'Combinational/sequential logic, FSMs, CMOS delay/power, and pipelined CPUs.',
      topics: [
        {
          id: 'vlsi-digital-logic',
          title: 'Digital Logic, FSMs, Hazard-Free Design & Pipelining',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master K-maps, Mealy vs Moore FSMs, one-hot vs binary encoding, glitch prevention, arithmetic datapaths, and 5-stage CPU pipelining hazards.',
          whyItMatters: 'Every VLSI interview tests FSM design, sequence detectors, and pipeline forwarding/stall logic on whiteboards.',
          prerequisites: [],
          skills: ['Digital Logic', 'FSM Design', 'Computer Architecture'],
          concepts: ['Mealy vs Moore latency tradeoffs', 'Data/control hazards & forwarding', 'Setup/hold & clock skew intuition'],
          resources: [
            { title: 'NPTEL Digital Circuits & Architecture', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Computation Structures', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Design a Mealy and Moore overlapping "1011" sequence detector and compare cycle latency']
        },
        {
          id: 'vlsi-cmos-basics',
          title: 'CMOS Inverter, Delay, Dynamic & Leakage Power',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Analyze CMOS pull-up/pull-down networks, Elmore RC delay, CV^2f dynamic power, short-circuit power, and subthreshold leakage.',
          whyItMatters: 'Low-power RTL techniques (clock gating, DVFS) directly stem from CV^2f and leakage physics.',
          prerequisites: [],
          skills: ['CMOS Physics', 'Low-Power VLSI', 'Delay Modeling'],
          concepts: ['Dynamic power (alpha * C * V^2 * f)', 'Static leakage & VT flavors', 'Logical effort & buffer sizing'],
          resources: [
            { title: 'NPTEL CMOS Digital VLSI Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Calculate dynamic + leakage power savings of 20% voltage scaling vs 20% clock-gating activity reduction']
        }
      ]
    },
    {
      level: 2,
      title: 'Synthesizable Verilog & SystemVerilog RTL',
      description: 'Blocking vs non-blocking, latch avoidance, parameterized RTL, and buses.',
      topics: [
        {
          id: 'vlsi-verilog-rtl',
          title: 'Synthesizable SystemVerilog RTL & Latch-Free Coding',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Write clean SystemVerilog using always_ff, always_comb, always_latch, blocking vs non-blocking rules, parameters, and generate blocks.',
          whyItMatters: 'Accidental latches and blocking/non-blocking race conditions cause synthesis-vs-simulation mismatches.',
          prerequisites: ['vlsi-digital-logic'],
          skills: ['SystemVerilog', 'Verilog RTL', 'Synthesizable Coding'],
          concepts: ['always_ff (<=) vs always_comb (=)', 'Full-case/default latch avoidance', 'Parameterized generate & interfaces'],
          resources: [
            { title: 'Verilator Official Docs', type: 'documentation', url: 'https://verilator.org/guide/latest/' }
          ],
          practiceIdeas: ['Code a parameterized synchronous FIFO with full, empty, and almost-full flags and lint with Verilator']
        },
        {
          id: 'vlsi-onchip-buses',
          title: 'On-Chip Bus Protocols (AMBA APB, AHB & AXI4-Lite)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand valid/ready handshaking, backpressure, AXI4-Lite 5 independent channels, and APB peripheral register maps.',
          whyItMatters: 'SoCs integrate dozens of IP blocks over AMBA AXI/APB; handshake deadlocks are classic interview scenarios.',
          prerequisites: ['vlsi-verilog-rtl'],
          skills: ['AMBA AXI4', 'APB', 'Valid/Ready Handshake'],
          concepts: ['AXI4 AR/R/AW/W/B channels', 'Valid-before-ready deadlock rules', 'APB PSEL/PENABLE state machine'],
          resources: [
            { title: 'ARM AMBA Specifications', type: 'documentation', url: 'https://developer.arm.com/' }
          ],
          practiceIdeas: ['Design a register-file slave peripheral with an AMBA APB or AXI4-Lite interface in SystemVerilog']
        }
      ]
    },
    {
      level: 3,
      title: 'Design Verification (SV / UVM)',
      description: 'Self-checking testbenches, constrained random, SVA assertions, and UVM.',
      topics: [
        {
          id: 'vlsi-testbenches',
          title: 'Self-Checking Testbenches, Scoreboards & Constrained Random',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Build layered verification environments with drivers, monitors, golden reference models, scoreboards, and functional coverage.',
          whyItMatters: 'Over 60% of VLSI hiring in India is for Design Verification (DV) engineers.',
          prerequisites: ['vlsi-verilog-rtl'],
          skills: ['Design Verification', 'Constrained Random', 'Functional Coverage'],
          concepts: ['Golden reference scoreboard', 'rand/constraint & covergroups', 'Directed vs constrained-random'],
          resources: [
            { title: 'Icarus Verilog & Verilator Docs', type: 'documentation', url: 'https://verilator.org/guide/latest/' }
          ],
          practiceIdeas: ['Verify a synchronous FIFO with randomized simultaneous read/write bursts and 100% full/empty coverage']
        },
        {
          id: 'vlsi-sva-uvm',
          title: 'SystemVerilog Assertions (SVA) & UVM Architecture',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Write concurrent SVA properties (|->, |=>, $past) for protocol checking, and understand UVM phases, sequences, TLM ports, and factory overrides.',
          whyItMatters: 'UVM is the universal verification standard across Qualcomm, NVIDIA, Intel, and AMD.',
          prerequisites: ['vlsi-testbenches', 'vlsi-onchip-buses'],
          skills: ['UVM', 'SVA Assertions', 'TLM'],
          concepts: ['Immediate vs concurrent SVA', 'UVM agent/sequencer/driver/scoreboard', 'UVM factory & config_db'],
          resources: [
            { title: 'Accellera UVM Standards', type: 'documentation', url: 'https://www.accellera.org/' }
          ],
          practiceIdeas: ['Write 5 SVA properties checking AXI valid-stability-until-ready and FIFO overflow/underflow']
        }
      ]
    },
    {
      level: 4,
      title: 'Static Timing Analysis (STA), CDC & Synthesis',
      description: 'Setup/hold equations, SDC constraints, asynchronous FIFOs, and synthesis.',
      topics: [
        {
          id: 'vlsi-sta-timing',
          title: 'Static Timing Analysis (STA): Setup, Hold, Skew & SDC',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Derive setup/hold slack equations with clock skew/jitter/uncertainty, write SDC constraints (create_clock, false_path, multicycle_path), and fix violations.',
          whyItMatters: 'STA is tested in virtually every RTL, PD, and ASIC interview—setup vs hold fixes are non-negotiable.',
          prerequisites: ['vlsi-digital-logic', 'vlsi-cmos-basics'],
          skills: ['Static Timing Analysis', 'SDC Constraints', 'Timing Closure'],
          concepts: ['T_clk >= T_cq + T_comb + T_su - T_skew', 'T_cq + T_comb >= T_hold + T_skew', 'False paths vs multicycle paths'],
          resources: [
            { title: 'OpenSTA Documentation', type: 'documentation', url: 'https://github.com/The-OpenROAD-Project/OpenSTA' }
          ],
          practiceIdeas: ['Solve 10 STA setup/hold slack problems with positive/negative clock skew and buffer insertion fixes']
        },
        {
          id: 'vlsi-cdc-reset',
          title: 'Clock Domain Crossing (CDC) & Reset Synchronization',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Prevent metastability using 2-FF synchronizers, Gray-coded asynchronous FIFOs, toggle-pulse synchronizers, and async-assert/sync-deassert resets.',
          whyItMatters: 'CDC metastability bugs cannot be caught by single-clock simulation and cause random silicon failures.',
          prerequisites: ['vlsi-sta-timing', 'vlsi-verilog-rtl'],
          skills: ['CDC', 'Async FIFO', 'Metastability'],
          concepts: ['MTBF & 2-FF synchronizer', 'Gray-code pointer async FIFO', 'Async assert / sync deassert reset'],
          resources: [
            { title: 'NPTEL Digital IC Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Implement a dual-clock asynchronous FIFO using Gray-coded pointers and verify with randomized clock ratios']
        },
        {
          id: 'vlsi-synthesis-fpga',
          title: 'Logic Synthesis, Low-Power Clock Gating & FPGA Flow',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Run RTL synthesis (Yosys/Vivado), interpret LUT/FF/BRAM/DSP utilization, apply integrated clock-gating (ICG) cells, and meet Fmax.',
          whyItMatters: 'Seeing how your RTL maps to gates and LUTs teaches you to write area- and timing-efficient hardware.',
          prerequisites: ['vlsi-verilog-rtl', 'vlsi-sta-timing'],
          skills: ['Logic Synthesis', 'Yosys / Vivado', 'Clock Gating'],
          concepts: ['RTL -> Generic -> Tech-mapped netlist', 'ICG latch-based clock gating', 'FPGA LUT/BRAM/DSP inference'],
          resources: [
            { title: 'Yosys Open Synthesis Suite', type: 'documentation', url: 'https://yosyshq.readthedocs.io/' }
          ],
          practiceIdeas: ['Synthesize a pipelined MAC/FIFO in Yosys and inspect critical-path gate count and cell area']
        }
      ]
    },
    {
      level: 5,
      title: 'Physical Design (RTL-to-GDSII) & DFT',
      description: 'Floorplanning, placement, CTS, routing, DRC/LVS, and Scan/ATPG DFT.',
      topics: [
        {
          id: 'vlsi-physical-design',
          title: 'Physical Design Flow (Floorplan, Placement, CTS & Routing)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Walk through OpenROAD/ICC2 RTL-to-GDSII: macro floorplanning, power grid IR drop, placement congestion, Clock Tree Synthesis (CTS), and DRC/LVS signoff.',
          whyItMatters: 'Physical Design (PD) engineers turn synthesized netlists into manufacturable 5nm/28nm GDSII masks.',
          prerequisites: ['vlsi-sta-timing', 'vlsi-synthesis-fpga'],
          skills: ['Physical Design', 'CTS', 'OpenROAD'],
          concepts: ['Power rings/stripes & IR drop', 'Clock Tree Synthesis (skew & latency)', 'Detailed routing, DRC & LVS'],
          resources: [
            { title: 'The OpenROAD Project Docs', type: 'documentation', url: 'https://openroad.readthedocs.io/' }
          ],
          practiceIdeas: ['Run a small RTL design through OpenLane/OpenROAD Sky130 flow and inspect GDSII layout & timing slack']
        },
        {
          id: 'vlsi-dft',
          title: 'Design for Testability (DFT): Scan Chains, ATPG & BIST',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Understand stuck-at and transition-delay faults, scan-FF stitching, ATPG coverage, JTAG boundary scan, and SRAM MBIST.',
          whyItMatters: 'Without DFT, foundries cannot test fabricated chips for manufacturing defects before shipping.',
          prerequisites: ['vlsi-digital-logic', 'vlsi-synthesis-fpga'],
          skills: ['DFT', 'Scan Chains', 'ATPG / MBIST'],
          concepts: ['Stuck-at-0/1 & at-speed faults', 'Scan enable & shift/capture', 'Memory BIST & JTAG TAP'],
          resources: [
            { title: 'NPTEL VLSI Testing & Verification', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Trace how a 4-flip-flop pipeline converts into a scan chain for stuck-at fault observability']
        }
      ]
    },
    {
      level: 6,
      title: 'RISC-V & Scripting Automation',
      description: 'RISC-V processor design and Python/Tcl EDA flow scripting.',
      topics: [
        {
          id: 'vlsi-riscv-cpu',
          title: 'RISC-V RV32I Pipelined Processor Design',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 20,
          description: 'Design and verify a 5-stage pipelined RISC-V (RV32I) CPU with hazard detection, data forwarding, and branch flush.',
          whyItMatters: 'Building a verified RISC-V core is the gold-standard undergraduate RTL portfolio project.',
          prerequisites: ['vlsi-digital-logic', 'vlsi-verilog-rtl', 'vlsi-testbenches'],
          skills: ['RISC-V', 'CPU Microarchitecture', 'Hazard Forwarding'],
          concepts: ['IF/ID/EX/MEM/WB pipeline registers', 'Load-use stall & EX/MEM forwarding', 'Branch mispredict flush'],
          resources: [
            { title: 'RISC-V International Specifications', type: 'documentation', url: 'https://riscv.org/' }
          ],
          practiceIdeas: ['Implement RV32I ALU + register file + 5-stage pipeline and run a Fibonacci assembly hex program']
        },
        {
          id: 'vlsi-tcl-python',
          title: 'EDA Scripting with Tcl & Python (SDC / Timing Reports)',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Write Tcl scripts for synthesis/STA tools and Python parsers to summarize worst negative slack (WNS), TNS, and area reports.',
          whyItMatters: 'VLSI engineers automate EDA tool flows and parse multi-corner timing reports daily using Tcl and Python.',
          prerequisites: ['vlsi-sta-timing'],
          skills: ['Tcl Scripting', 'Python EDA', 'Timing Report Parsing'],
          concepts: ['Tcl lists, dicts & tool commands', 'WNS / TNS / FEP extraction', 'Multi-corner PVT signoff'],
          resources: [
            { title: 'Python Official Docs', type: 'documentation', url: 'https://docs.python.org/3/' }
          ],
          practiceIdeas: ['Write a Python parser extracting top-10 worst setup paths and slack from a text STA report']
        },
        {
          id: 'vlsi-uvm-formal',
          title: 'Formal Verification (BMC / Equivalence) Basics',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Use SymbiYosys Bounded Model Checking (BMC) and logic equivalence checking (LEC) to mathematically prove FIFO/arbiter properties.',
          whyItMatters: 'Formal methods catch deep corner-case deadlocks that random simulation misses.',
          prerequisites: ['vlsi-sva-uvm', 'vlsi-cdc-reset'],
          skills: ['Formal Verification', 'SymbiYosys', 'LEC'],
          concepts: ['Assume / Assert / Cover formal properties', 'Bounded Model Checking vs k-induction', 'RTL-to-Netlist Equivalence'],
          resources: [
            { title: 'SymbiYosys Formal Docs', type: 'documentation', url: 'https://symbiyosys.readthedocs.io/' }
          ],
          practiceIdeas: ['Prove formally with SymbiYosys that a round-robin arbiter never grants two masters simultaneously']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Parameterized Synchronous FIFO & Round-Robin Arbiter in SystemVerilog',
      difficulty: 'easy',
      description: 'Design and verify a parameterized synchronous FIFO and 4-port round-robin arbiter in SystemVerilog with Verilator lint cleanliness and randomized self-checking testbenches.',
      whyBuildIt: 'FIFOs and arbiters are the most frequently asked RTL coding questions in ASIC/FPGA interviews.',
      estimatedTime: '1 week',
      technologies: ['SystemVerilog', 'Verilator / Icarus', 'GTKWave'],
      skillsLearned: ['SystemVerilog RTL', 'FIFO Pointer Logic', 'Self-Checking TB'],
      features: ['Parameterized DATA_WIDTH & DEPTH', 'Full/empty/count flags', 'Fair 4-master round-robin arbiter', 'Self-checking golden queue scoreboard'],
      developmentSteps: [
        'Implement synchronous FIFO using extra MSB wrap bit for full/empty distinction',
        'Implement 4-request round-robin arbiter updating priority pointer on grant',
        'Pass verilator --lint-only -Wall with zero warnings',
        'Build a self-checking testbench comparing DUT reads against a SV queue reference',
        'Add simultaneous read/write at full and empty boundary tests',
        'Inspect VCD waveforms in GTKWave'
      ],
      relatedTopicIds: ['vlsi-digital-logic', 'vlsi-verilog-rtl', 'vlsi-testbenches']
    },
    {
      title: 'AMBA APB / AXI4-Lite Peripheral & SVA Protocol Checker',
      difficulty: 'easy',
      description: 'Build an AMBA APB / AXI4-Lite slave register-bank (UART/Timer/CSR) with SystemVerilog Assertions checking valid/ready stability and zero-wait/wait-state transactions.',
      whyBuildIt: 'Proves practical SoC bus integration and assertion-based verification skills.',
      estimatedTime: '1-2 weeks',
      technologies: ['SystemVerilog', 'AMBA APB / AXI4-Lite', 'SVA'],
      skillsLearned: ['AMBA Bus Design', 'Valid/Ready Handshake', 'SVA Assertions'],
      features: ['Memory-mapped CSR register bank', 'Read/write strobe & error response', 'SVA handshake protocol properties', 'Back-to-back burst testbench'],
      developmentSteps: [
        'Define 4 memory-mapped registers (CTRL, STATUS, DATA, IRQ_MASK) with RW/RO policies',
        'Implement AXI4-Lite 5-channel slave FSM handling independent AW and W arrival order',
        'Write SVA assertions verifying RVALID/BVALID hold stable until RREADY/BREADY',
        'Test AW-before-W, W-before-AW, and simultaneous arrival in testbench',
        'Check invalid address PSLVERR/SLVERR response',
        'Synthesize in Yosys to verify zero latches'
      ],
      relatedTopicIds: ['vlsi-onchip-buses', 'vlsi-sva-uvm']
    },
    {
      title: 'Dual-Clock Asynchronous FIFO with Gray-Code CDC Synchronizers',
      difficulty: 'medium',
      description: 'Implement a production-grade asynchronous FIFO bridging unrelated write and read clock domains using Gray-coded pointers and 2-FF synchronizers.',
      whyBuildIt: 'Async FIFO is the gold-standard CDC interview topic—building and breaking it builds deep intuition.',
      estimatedTime: '2 weeks',
      technologies: ['SystemVerilog', 'CDC / Gray Code', 'Verilator / Icarus'],
      skillsLearned: ['Clock Domain Crossing', 'Gray-Code Pointers', '2-FF Synchronizers'],
      features: ['Independent wclk / rclk domains', 'Binary-to-Gray conversion before flops', '2-FF pointer synchronizer chains', 'Randomized fast-to-slow & slow-to-fast tests'],
      developmentSteps: [
        'Implement binary-to-Gray and Gray-to-binary converters',
        'Register Gray-coded write and read pointers in their own clock domains before crossing',
        'Pass crossed Gray pointers through 2-stage DFF synchronizers',
        'Implement exact full (top 2 MSBs inverted) and empty (all bits equal) comparators',
        'Verify with 3 clock-ratio scenarios (wclk > rclk, wclk < rclk, prime-ratio)',
        'Synthesize with SDC false_path/max_delay CDC constraints'
      ],
      relatedTopicIds: ['vlsi-cdc-reset', 'vlsi-sta-timing', 'vlsi-synthesis-fpga']
    },
    {
      title: '5-Stage Pipelined RISC-V (RV32I) Processor with Hazard Forwarding',
      difficulty: 'medium',
      description: 'Design a 5-stage pipelined RISC-V RV32I CPU in SystemVerilog with EX/MEM data forwarding, load-use stalling, branch flushing, and a self-checking instruction test suite.',
      whyBuildIt: 'The flagship RTL design project demonstrating complete microarchitecture mastery.',
      estimatedTime: '3-4 weeks',
      technologies: ['SystemVerilog', 'RISC-V RV32I', 'Verilator', 'Yosys'],
      skillsLearned: ['CPU Microarchitecture', 'Pipeline Forwarding', 'ISA Verification'],
      features: ['RV32I base integer instruction subset', 'EX-to-EX & MEM-to-EX forwarding unit', 'Load-use 1-cycle stall & branch flush', 'Fibonacci & sorting assembly validation'],
      developmentSteps: [
        'Implement RV32I decoder, 32x32 register file (x0 hardwired 0), and ALU',
        'Build IF/ID, ID/EX, EX/MEM, MEM/WB pipeline registers',
        'Add forwarding unit resolving RAW data hazards without unnecessary stalls',
        'Add hazard detection unit for load-use stalls and branch/JAL flush',
        'Assemble small RV32I programs (sum, Fibonacci, array max) and verify register/memory final state',
        'Synthesize in Yosys to inspect Fmax critical path and LUT/gate count'
      ],
      relatedTopicIds: ['vlsi-riscv-cpu', 'vlsi-digital-logic', 'vlsi-synthesis-fpga']
    },
    {
      title: 'RTL-to-GDSII ASIC Flow & STA Timing Closure in OpenLane / OpenROAD',
      difficulty: 'hard',
      description: 'Take a pipelined SystemVerilog block (e.g. RISC-V ALU/SPI-SoC or AES core) from RTL through Yosys synthesis, OpenROAD floorplan/CTS/routing, OpenSTA timing closure, and GDSII.',
      whyBuildIt: 'Demonstrates complete end-to-end ASIC flow knowledge from RTL to physical GDSII signoff.',
      estimatedTime: '3-4 weeks',
      technologies: ['OpenLane / OpenROAD', 'Yosys', 'OpenSTA', 'Sky130 PDK'],
      skillsLearned: ['RTL-to-GDSII', 'SDC Timing Closure', 'Physical Design'],
      features: ['SDC clock & I/O constraints', 'Floorplan utilization & PDN IR check', 'CTS clock skew report', 'Clean DRC/LVS & positive setup/hold slack'],
      developmentSteps: [
        'Write clean SDC constraints (create_clock, input/output delay, clock uncertainty)',
        'Run Yosys logic synthesis and inspect gate count and critical path',
        'Configure floorplan die area, core utilization (~50%), and power delivery network',
        'Run placement, Clock Tree Synthesis (CTS), and global/detailed routing in OpenROAD',
        'Analyze OpenSTA setup/hold WNS & TNS and tighten/fix any timing violations',
        'Verify clean Magic/Netgen DRC and LVS and inspect final GDSII layout'
      ],
      relatedTopicIds: ['vlsi-sta-timing', 'vlsi-synthesis-fpga', 'vlsi-physical-design', 'vlsi-tcl-python']
    }
  ],
  interviewPreparation: [
    'Write the setup and hold timing equations including clock skew, and explain how to fix a hold violation after tape-out/CTS.',
    'Why do we use non-blocking (<=) assignments for sequential logic and blocking (=) for combinational logic?',
    'Explain how an asynchronous FIFO uses Gray code to prevent metastability across clock domains.',
    'Compare Mealy and Moore state machines — which one has fewer states vs better timing isolation?',
    'Explain the 5-stage RISC-V pipeline hazards (structural, data, control) and how forwarding resolves RAW hazards.',
    'What is the difference between functional coverage and code coverage in SystemVerilog verification?',
    'Why is dynamic power proportional to V^2 * f, and how does clock gating reduce power?'
  ],
  recommendedResources: [
    { title: 'NPTEL VLSI & Digital Design Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'Verilator Official Documentation', type: 'documentation', url: 'https://verilator.org/guide/latest/' },
    { title: 'The OpenROAD Project (RTL-to-GDSII)', type: 'documentation', url: 'https://openroad.readthedocs.io/' },
    { title: 'RISC-V International Specifications', type: 'documentation', url: 'https://riscv.org/' }
  ]
};
