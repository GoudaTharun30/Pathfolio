module.exports = {
  slug: 'pcb-hardware-design-engineer',
  title: 'PCB & Hardware Design Engineer',
  category: 'Embedded Systems',
  branches: ['ECE', 'EEE', 'CSE'],
  description: 'Design production-ready multi-layer PCBs from component selection and schematic capture to power integrity, high-speed routing, KiCad/Altium layout, and DFM/bring-up.',
  requiredSkills: [
    'Analog & Digital Circuit Design',
    'Schematic Capture (KiCad / Altium)',
    'Multi-Layer PCB Stackup & Routing',
    'Power Supply Design (Buck / LDO)',
    'Signal & Power Integrity',
    'EMI / EMC & ESD Protection',
    'DFM / DFA & BOM Management',
    'Board Bring-Up (Oscilloscope / Logic Analyzer)'
  ],
  tags: ['hardware', 'embedded', 'electronics', 'design'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Hardware Design Engineer',
      'PCB Layout Engineer',
      'Board Bring-Up & Validation Engineer',
      'Power Electronics Hardware Engineer'
    ],
    certifications: [
      'IPC CID (Certified Interconnect Designer)',
      'Altium Designer / KiCad Professional Training',
      'NPTEL Electronic Systems Packaging & PCB Design'
    ],
    typicalEmployers: [
      'Semiconductor & Systems Companies (Texas Instruments, Analog Devices, Intel, Qualcomm)',
      'Automotive & EV Hardware (Bosch, Continental, Ather Energy, Ola Electric)',
      'Consumer & Industrial Electronics (Dixon, Amber, Tejas Networks, Larsen & Toubro)'
    ],
    entryRoute: 'Build 2–3 real multi-layer PCBs in KiCad (MCU + USB-C + switching regulator), fabricate/assemble at least one if possible, and demonstrate oscilloscope bring-up & debugging skills.',
    futureOutlook: 'India’s PLI electronics manufacturing push, EVs, industrial IoT, and defence electronics are driving strong demand for engineers who can take boards from schematic to mass production.'
  },
  levels: [
    {
      level: 1,
      title: 'Circuit Design & Component Engineering',
      description: 'Analog/digital building blocks, datasheets, and derating.',
      topics: [
        {
          id: 'pcb-analog-digital',
          title: 'Analog & Digital Circuit Fundamentals',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Design op-amp conditioning circuits, MOSFET switches, level shifters, pull-ups/pull-downs, and RC debounce/filtering networks.',
          whyItMatters: 'Clean schematic building blocks prevent floating pins, latch-up, and noisy ADC readings.',
          prerequisites: [],
          skills: ['Analog Circuits', 'MOSFET Switching', 'Op-Amps'],
          concepts: ['Op-amp gain & rail-to-rail limits', 'N-MOS/P-MOS gate drive & Rds(on)', 'I2C/SPI pull-up & series termination'],
          resources: [
            { title: 'Texas Instruments Reference Designs', type: 'documentation', url: 'https://www.ieee.org/' },
            { title: 'NPTEL Analog Electronic Circuits', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Simulate a 0–24V to 0–3.3V op-amp + divider ADC front-end with clamping diode in LTspice/ngspice']
        },
        {
          id: 'pcb-components-datasheets',
          title: 'Datasheet Reading, Passives & Component Derating',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Select X7R/C0G MLCCs (accounting for DC bias derating), inductor saturation currents, SMD footprints (0603/0402/QFN), and lifecycle/LCSC availability.',
          whyItMatters: 'Ignoring MLCC DC-bias derating or inductor saturation current causes silent regulator failures under load.',
          prerequisites: [],
          skills: ['Component Selection', 'Datasheets', 'BOM Engineering'],
          concepts: ['MLCC dielectric (C0G vs X7R vs Y5V)', 'Inductor Isat vs Irms', 'Power dissipation & thermal derating'],
          resources: [
            { title: 'Analog Devices Technical Articles', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Audit a 3.3V buck converter BOM checking voltage rating (2x derating) and DC-bias capacitance']
        }
      ]
    },
    {
      level: 2,
      title: 'Schematic Capture & Power Tree Design',
      description: 'Hierarchical schematics, ERC, LDOs, buck converters, and protection.',
      topics: [
        {
          id: 'pcb-schematic-capture',
          title: 'Hierarchical Schematic Capture & ERC in KiCad',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Create clean multi-sheet schematics with custom symbols, net classes, differential pair labels, and zero ERC errors.',
          whyItMatters: 'Readable, unambiguous schematics prevent assembly mistakes and speed up peer design reviews.',
          prerequisites: ['pcb-analog-digital'],
          skills: ['KiCad', 'Schematic Capture', 'ERC'],
          concepts: ['Custom symbol & footprint linking', 'Hierarchical sheets & power flags', 'Electrical Rules Check (ERC)'],
          resources: [
            { title: 'KiCad Official Documentation', type: 'documentation', url: 'https://docs.kicad.org/' }
          ],
          practiceIdeas: ['Capture a hierarchical schematic for an STM32/ESP32 board with USB-C and SWD header passing ERC']
        },
        {
          id: 'pcb-power-supply',
          title: 'Power Tree, LDOs, Buck Converters & Protection',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design multi-rail power trees using switching buck regulators and low-noise LDOs, plus TVS ESD, reverse-polarity, and polyfuse protection.',
          whyItMatters: 'Over 60% of first-spin board failures are caused by power sequencing, thermal overload, or ESD.',
          prerequisites: ['pcb-components-datasheets', 'pcb-schematic-capture'],
          skills: ['Buck Converters', 'LDOs', 'ESD / TVS Protection'],
          concepts: ['Switching hot-loop minimization', 'Thermal dissipation & efficiency', 'USB-C CC resistors & TVS diodes'],
          resources: [
            { title: 'TI Power Management Guides', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Design a 12V-to-5V buck + 5V-to-3.3V LDO power sheet with reverse-polarity P-MOSFET protection']
        }
      ]
    },
    {
      level: 3,
      title: 'Multi-Layer PCB Layout & High-Speed Routing',
      description: 'Stackups, return paths, differential pairs, and DRC.',
      topics: [
        {
          id: 'pcb-stackup-layout',
          title: '4-Layer Stackups, Ground Planes & Component Placement',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Plan 4-layer Signal-GND-Power-Signal stackups, keep uninterrupted ground reference planes, and place decoupling caps and crystals properly.',
          whyItMatters: 'Good placement is 80% of PCB layout; solid ground planes cut EMI and crosstalk dramatically.',
          prerequisites: ['pcb-power-supply'],
          skills: ['4-Layer Stackup', 'Ground Planes', 'Placement'],
          concepts: ['SIG-GND-PWR-SIG stackup', 'Return-current path continuity', 'Decoupling cap & crystal placement'],
          resources: [
            { title: 'KiCad PCBnew Documentation', type: 'documentation', url: 'https://docs.kicad.org/' }
          ],
          practiceIdeas: ['Place a 4-layer MCU board grouping power, digital, and analog sections cleanly']
        },
        {
          id: 'pcb-highspeed-si',
          title: 'Controlled Impedance, Differential Pairs & Signal Integrity',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Route 90-ohm USB / 100-ohm Ethernet differential pairs with length matching, avoid splits in reference planes, and manage trace impedance.',
          whyItMatters: 'USB 2.0/3.0, RMII Ethernet, and SPI Flash fail intermittently without controlled impedance and clean return paths.',
          prerequisites: ['pcb-stackup-layout'],
          skills: ['Differential Pairs', 'Impedance Control', 'Signal Integrity'],
          concepts: ['90-ohm / 100-ohm differential impedance', 'Intra-pair skew & length matching', 'Crosstalk & 3W rule'],
          resources: [
            { title: 'KiCad Calculator & Routing Tools', type: 'documentation', url: 'https://docs.kicad.org/' }
          ],
          practiceIdeas: ['Route a 90-ohm USB-C differential pair with ESD diode inline placement and length tuning']
        },
        {
          id: 'pcb-thermal-power-layout',
          title: 'Power Integrity, Copper Pours & Thermal Vias',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Size trace widths per IPC-2152, place thermal via arrays under QFN/DFN pads, and minimize switching converter hot loops.',
          whyItMatters: 'Undersized traces overheat and poorly laid-out buck converters radiate EMI across the board.',
          prerequisites: ['pcb-power-supply', 'pcb-stackup-layout'],
          skills: ['IPC-2152', 'Thermal Vias', 'Power Integrity'],
          concepts: ['IPC-2152 trace ampacity', 'Thermal relief vs direct pad', 'Buck input cap hot-loop area'],
          resources: [
            { title: 'TI PCB Layout Guidelines', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Lay out a 3A synchronous buck converter keeping the VIN-SW-GND loop under 40 mm^2']
        }
      ]
    },
    {
      level: 4,
      title: 'DFM, Fabrication & Board Bring-Up',
      description: 'Gerbers, pick-and-place, assembly checks, and lab debugging.',
      topics: [
        {
          id: 'pcb-dfm-dfa',
          title: 'DFM / DFA, Gerbers, BOM & Pick-and-Place Outputs',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Verify fab minimums (trace/space, annular ring, solder mask slivers), generate Gerber/ODB++, BOM, CPL, and 3D STEP checks.',
          whyItMatters: 'DFM mistakes cause expensive fab holds, tombstoning, and solder bridges during SMT assembly.',
          prerequisites: ['pcb-stackup-layout'],
          skills: ['DFM / DFA', 'Gerber / ODB++', 'SMT Assembly'],
          concepts: ['Minimum trace/via & annular ring', 'Solder mask bridges & courtyard clearance', 'Fiducials & tooling holes'],
          resources: [
            { title: 'KiCad Fabrication Outputs', type: 'documentation', url: 'https://docs.kicad.org/' }
          ],
          practiceIdeas: ['Export Gerbers, drill files, BOM, and CPL from KiCad and inspect every layer in a Gerber viewer']
        },
        {
          id: 'pcb-bringup-debug',
          title: 'Board Bring-Up, Oscilloscope & Logic Analyzer Debugging',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Execute safe power-on checklists (current-limited PSU, short check), probe ripple/I2C/SPI with an oscilloscope/logic analyzer, and rework prototypes.',
          whyItMatters: 'Hardware engineers spend as much time debugging Rev A boards in the lab as designing schematics.',
          prerequisites: ['pcb-power-supply', 'pcb-dfm-dfa'],
          skills: ['Oscilloscope', 'Logic Analyzer', 'Board Bring-Up'],
          concepts: ['Current-limited smoke test', 'Power rail ripple & transient probe', 'I2C/SPI protocol decoding'],
          resources: [
            { title: 'Rohde & Schwarz Oscilloscope Guides', type: 'documentation', url: 'https://www.rohde-schwarz.com/' }
          ],
          practiceIdeas: ['Write a 12-step Rev-A bring-up checklist covering impedance checks, rail sequencing, and clock verification']
        }
      ]
    },
    {
      level: 5,
      title: 'Compliance, Mixed-Signal & Production Readiness',
      description: 'EMI/EMC pre-compliance, mixed-signal grounding, and Altium/enterprise workflows.',
      topics: [
        {
          id: 'pcb-mixed-signal',
          title: 'Mixed-Signal & High-Resolution ADC Layout',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Partition analog/digital return currents over a unified ground plane without creating ground-loop slots.',
          whyItMatters: 'Splitting ground planes carelessly often worsens EMI and ruins 16/24-bit ADC SNR.',
          prerequisites: ['pcb-stackup-layout', 'pcb-analog-digital'],
          skills: ['Mixed-Signal Layout', 'ADC Front-End', 'Grounding'],
          concepts: ['Unified vs split ground myth', 'Guard rings & Kelvin sensing', 'Star power filtering'],
          resources: [
            { title: 'Analog Devices Mixed-Signal Grounding', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Place a 24-bit load-cell/sensor ADC with Kelvin sense traces and solid ground return']
        },
        {
          id: 'pcb-emi-esd',
          title: 'EMI/EMC Pre-Compliance & Industrial Robustness',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Design common-mode chokes, ferrite beads, RC snubbers, and IEC 61000-4-2 ESD/surge protection for industrial environments.',
          whyItMatters: 'Products cannot be sold commercially without passing CE/FCC/BIS EMC testing.',
          prerequisites: ['pcb-highspeed-si', 'pcb-power-supply'],
          skills: ['EMI / EMC', 'Common-Mode Chokes', 'IEC 61000'],
          concepts: ['Common-mode vs differential-mode noise', 'Near-field H/E probe debugging', 'Chassis vs signal ground'],
          resources: [
            { title: 'IEEE EMC Resources', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Add common-mode choke, TVS array, and RC snubber to a CAN/RS-485 industrial interface']
        },
        {
          id: 'pcb-altium-git',
          title: 'Design Reviews, Git Versioning & Enterprise ECAD',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Run structured schematic/layout peer reviews, version KiCad/Altium projects in Git, and manage ECOs (Engineering Change Orders).',
          whyItMatters: 'Team hardware engineering depends on clean diffing, review checklists, and revision control.',
          prerequisites: ['pcb-dfm-dfa'],
          skills: ['Hardware Git', 'Design Review', 'ECO Management'],
          concepts: ['Schematic & layout review checklists', 'Visual PCB diffing', 'Revision & variant management'],
          resources: [
            { title: 'KiCad Project Management', type: 'documentation', url: 'https://docs.kicad.org/' }
          ],
          practiceIdeas: ['Create a reusable 20-point schematic and PCB layout review checklist for your Git repos']
        }
      ]
    },
    {
      level: 6,
      title: 'Specialized Hardware Interfaces',
      description: 'Motor drivers, battery chargers, and isolated industrial buses.',
      topics: [
        {
          id: 'pcb-isolated-buses',
          title: 'Isolated Interfaces (CAN, RS-485 & Digital Isolators)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Design galvanically isolated CAN-FD and RS-485 transceivers with creepage/clearance spacing and isolated DC-DC bias.',
          whyItMatters: 'EVs, BMS, and industrial PLCs require galvanic isolation to survive ground loops and high-voltage transients.',
          prerequisites: ['pcb-emi-esd'],
          skills: ['Galvanic Isolation', 'CAN / RS-485', 'Creepage & Clearance'],
          concepts: ['Creepage vs clearance (IEC 62368)', 'Split-termination CAN bus', 'Isolated DC-DC + digital isolator'],
          resources: [
            { title: 'TI Isolation Reference Guides', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Lay out an isolated CAN-FD node with 4mm creepage keepout zone across the isolation barrier']
        },
        {
          id: 'pcb-bms-charger',
          title: 'Li-Ion Charger & USB-C PD Power Path Design',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Integrate USB-C Power Delivery negotiation, buck-boost battery charging, NTC thermistor sensing, and fuel-gauge ICs.',
          whyItMatters: 'Portable devices and robotics increasingly rely on USB-C PD and safe multi-cell Li-Ion charging.',
          prerequisites: ['pcb-power-supply'],
          skills: ['USB-C PD', 'Battery Charging', 'Power Path'],
          concepts: ['CC1/CC2 PD negotiation', 'CC/CV Li-Ion charge profile', 'NTC thermal protection'],
          resources: [
            { title: 'TI Battery Management Docs', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Design a single-cell Li-Ion USB-C charger + 3.3V power-path schematic in KiCad']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'USB-C to UART/SWD Programmer & Logic Probe Board',
      difficulty: 'easy',
      description: 'Design a compact 2-layer USB-C debug adapter with ESD protection, 3.3V LDO, level-shifted UART/SWD headers, and status LEDs in KiCad.',
      whyBuildIt: 'A practical, low-cost first PCB that every embedded/hardware engineer actually uses on their desk.',
      estimatedTime: '1-2 weeks',
      technologies: ['KiCad', 'USB-C', 'ESD Protection', '2-Layer PCB'],
      skillsLearned: ['Schematic Capture', 'USB-C CC Resistors', '2-Layer Routing'],
      features: ['USB-C 5.1k CC1/CC2 pull-downs', 'USBLC6 ESD protection array', '3.3V LDO with thermal copper pour', '3D STEP enclosure check'],
      developmentSteps: [
        'Select a USB-UART bridge IC (CP2102N/CH340C) and verify datasheet reference circuit',
        'Capture schematic with USB-C receptacle, 5.1k CC resistors, polyfuse, and ESD array',
        'Assign verified SMD footprints (0603 passives) and pass KiCad ERC',
        'Route 2-layer PCB keeping D+/D- short and ground plane continuous underneath',
        'Run DRC, generate Gerbers, BOM, and pick-and-place files',
        'Inspect 3D render and Gerbers in a Gerber viewer'
      ],
      relatedTopicIds: ['pcb-schematic-capture', 'pcb-dfm-dfa']
    },
    {
      title: 'High-Efficiency 12V-to-3.3V Synchronous Buck Converter Module',
      difficulty: 'easy',
      description: 'Design and simulate a 3A synchronous buck regulator PCB with reverse-polarity protection, minimal switching hot-loop, and Kelvin feedback routing.',
      whyBuildIt: 'Switching power supply layout is the #1 differentiator in hardware design interviews.',
      estimatedTime: '1-2 weeks',
      technologies: ['KiCad', 'LTspice', 'Switching Regulator', '4-Layer PCB'],
      skillsLearned: ['Buck Layout', 'Inductor Selection', 'Thermal Vias'],
      features: ['P-MOSFET reverse-polarity input guard', 'MLCC DC-bias derated output bank', 'Tight VIN-SW-GND hot loop', 'Test points for ripple & efficiency'],
      developmentSteps: [
        'Select a synchronous buck IC (e.g. TPS54331/MP2315) and size inductor & caps from datasheet',
        'Verify loop stability and ripple in LTspice simulation',
        'Capture schematic with input TVS, reverse-polarity FET, and Kelvin-sensed feedback',
        'Lay out PCB keeping input decoupling cap directly beside VIN and GND pins',
        'Add thermal via array under IC thermal pad and verify IPC-2152 trace widths',
        'Document bring-up test plan for load regulation and switching-node ringing'
      ],
      relatedTopicIds: ['pcb-components-datasheets', 'pcb-power-supply', 'pcb-thermal-power-layout']
    },
    {
      title: '4-Layer STM32 / ESP32-S3 Sensor & Data-Logger Carrier Board',
      difficulty: 'medium',
      description: 'Build a 4-layer mixed-signal MCU carrier board featuring USB-C, microSD, I2C/SPI sensor headers, buck+LDO power tree, and controlled-impedance USB routing.',
      whyBuildIt: 'Demonstrates complete 4-layer digital/analog PCB design ready for SMT assembly.',
      estimatedTime: '2-3 weeks',
      technologies: ['KiCad', '4-Layer Stackup', 'STM32 / ESP32-S3', '90-ohm USB'],
      skillsLearned: ['4-Layer Stackups', 'Controlled Impedance', 'Mixed-Signal Placement'],
      features: ['SIG-GND-PWR-SIG 4-layer stackup', '90-ohm length-matched USB D+/D-', 'Separated noisy buck & quiet analog LDO', 'SWD/JTAG + boot/reset buttons'],
      developmentSteps: [
        'Define 4-layer fab stackup and compute 90-ohm differential pair width/spacing',
        'Capture multi-sheet hierarchical schematic (MCU, Power, USB/SD, Sensors)',
        'Place crystal, decoupling caps, and buck converter before routing signals',
        'Route USB differential pair on top layer over solid L2 ground plane',
        'Pass full DRC with zero unconnected nets and export fab/assembly package',
        'Write a 10-step lab bring-up and oscilloscope verification checklist'
      ],
      relatedTopicIds: ['pcb-stackup-layout', 'pcb-highspeed-si', 'pcb-bringup-debug']
    },
    {
      title: 'Galvanically Isolated Industrial CAN-FD & RS-485 Node',
      difficulty: 'medium',
      description: 'Design an industrial fieldbus PCB with 2.5 kVrms digital isolation, isolated DC-DC bias, IEC 61000-4-2 ESD/surge protection, and common-mode chokes.',
      whyBuildIt: 'Directly relevant to EV BMS, robotics, and industrial automation hardware roles.',
      estimatedTime: '2-3 weeks',
      technologies: ['KiCad', 'CAN-FD', 'Galvanic Isolation', 'EMI/EMC Protection'],
      skillsLearned: ['Creepage & Clearance', 'EMC Filtering', 'Isolated Power'],
      features: ['4mm+ isolation barrier keepout', 'Common-mode choke & split termination', 'TVS surge & ESD protection', '24V-to-5V industrial buck input'],
      developmentSteps: [
        'Select isolated CAN transceiver or digital isolator + isolated DC-DC converter',
        'Design 24V industrial input protection (TVS, polyfuse, reverse polarity)',
        'Configure KiCad net classes for primary vs isolated-bus creepage/clearance rules',
        'Place common-mode choke and TVS array right at the fieldbus connector',
        'Verify zero copper/silkscreen/via violations across the isolation moat',
        'Document IEC 61000 ESD/surge protection rationale in README'
      ],
      relatedTopicIds: ['pcb-emi-esd', 'pcb-isolated-buses']
    },
    {
      title: 'USB-C PD 65W Programmable Bench Power Supply & Telemetry Board',
      difficulty: 'hard',
      description: 'Architect a complete USB-C PD sink + buck-boost programmable power supply (3.3V–20V) with INA226 current/voltage telemetry, OLED header, and full DFM/bring-up docs.',
      whyBuildIt: 'A flagship hardware portfolio project combining power electronics, USB-C PD, precision sensing, and thermal design.',
      estimatedTime: '4-5 weeks',
      technologies: ['KiCad', 'USB-C PD', 'Buck-Boost', 'Kelvin Current Sense', '4-Layer PCB'],
      skillsLearned: ['High-Power PCB Design', 'Kelvin Sensing', 'System Architecture'],
      features: ['USB-C PD 20V negotiation', '4-switch buck-boost stage', 'High-side Kelvin shunt measurement', 'Thermal & efficiency validation plan'],
      developmentSteps: [
        'Architect power path from USB-C PD controller to 4-switch buck-boost converter',
        'Add precision 10 mOhm shunt with Kelvin sense routing to INA226 ADC',
        'Design 4-layer 2oz-copper-capable layout with generous thermal via stitching',
        'Enforce separation between high-di/dt switching loops and I2C telemetry',
        'Complete full ERC/DRC, 3D mechanical check, and assembly BOM/CPL',
        'Publish schematic review notes, thermal budget, and bring-up procedure'
      ],
      relatedTopicIds: ['pcb-power-supply', 'pcb-thermal-power-layout', 'pcb-mixed-signal', 'pcb-bms-charger']
    }
  ],
  interviewPreparation: [
    'Why do MLCC capacitors lose capacitance under DC bias, and how do you select them for a 12V buck converter?',
    'Explain how return current flows at 1 MHz vs 100 MHz on a 4-layer PCB.',
    'Where is the critical "hot loop" in a buck converter, and how do you minimize its EMI?',
    'What is the difference between creepage and clearance, and when do they matter?',
    'Walk through your exact lab bring-up steps when powering on a brand-new Rev A PCB for the first time.',
    'Why should you avoid routing high-speed signals across a split in the ground reference plane?',
    'Explain I2C pull-up resistor sizing tradeoffs (rise time vs sink current).'
  ],
  recommendedResources: [
    { title: 'KiCad Official Documentation', type: 'documentation', url: 'https://docs.kicad.org/' },
    { title: 'Texas Instruments Reference Designs & App Notes', type: 'documentation', url: 'https://www.ieee.org/' },
    { title: 'Analog Devices Technical Library', type: 'documentation', url: 'https://www.ieee.org/' },
    { title: 'NPTEL Electronic Systems & PCB Courses', type: 'course', url: 'https://nptel.ac.in/' }
  ]
};
