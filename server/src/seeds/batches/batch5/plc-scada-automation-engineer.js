module.exports = {
  slug: 'plc-scada-automation-engineer',
  title: 'PLC, SCADA & Industrial Automation Engineer',
  category: 'Automation & Robotics',
  branches: ['EEE', 'ECE', 'Mechanical'],
  description: 'Engineer factory and process automation systems using IEC 61131-3 PLCs (Ladder, Structured Text), SCADA/HMI, VFDs, industrial fieldbuses (Profinet, Modbus, OPC-UA), and functional safety.',
  requiredSkills: [
    'Industrial Sensors, Relays & Control Wiring',
    'PLC Programming (Ladder Logic & Structured Text)',
    'PID Process Control & Analog Scaling',
    'VFDs, Servo Drives & Motion Control',
    'SCADA & HMI Design (ISA-101)',
    'Industrial Networks (Modbus, Profinet, OPC-UA)',
    'Machine Safety (E-Stop, Safety Relays, SIL)',
    'Commissioning & FAT / SAT Testing'
  ],
  tags: ['hardware', 'field-work', 'automation', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'PLC & SCADA Automation Engineer',
      'Control Systems & DCS Engineer',
      'Robotics / Motion Integration Engineer',
      'Factory Commissioning & Maintenance Engineer'
    ],
    certifications: [
      'Siemens TIA Portal / Rockwell Studio 5000 Training',
      'NPTEL Industrial Automation & Control',
      'TUV Functional Safety Engineer (Machinery / Process)'
    ],
    typicalEmployers: [
      'Automation OEMs (Siemens, Rockwell Automation, Schneider Electric, ABB, Honeywell, Emerson, Mitsubishi)',
      'Automotive & EV Factories (Tata Motors, Maruti Suzuki, Mahindra, Bosch, Ather, Ola)',
      'Process, Pharma & System Integrators (Larsen & Toubro, Reliance, Yokogawa, Tata Projects)'
    ],
    entryRoute: 'Master industrial wiring (sinking/sourcing, 4–20mA loops), IEC 61131-3 Ladder + Structured Text in OpenPLC/CODESYS, Modbus/OPC-UA comms, and clean ISA-101 HMI design.',
    futureOutlook: 'EV assembly lines, semiconductor/battery plants, and smart-factory OPC-UA/MES integration are creating strong demand across India.'
  },
  levels: [
    {
      level: 1,
      title: 'Industrial Wiring, Sensors & Actuators',
      description: '24V DC control panels, NPN/PNP sensors, 4-20mA loops, and relay logic.',
      topics: [
        {
          id: 'plc-industrial-basics',
          title: 'Industrial Control Panels, NPN/PNP Sensors & 4–20mA Loops',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Wire 24V DC sinking/sourcing I/O, proximity/photoelectric sensors, 4–20mA/0–10V analog loops, contactors, and hardwired interlock relays.',
          whyItMatters: 'Why 4–20mA instead of 0–20mA? Live-zero detects broken wires (<4mA) immediately in noisy factories.',
          prerequisites: [],
          skills: ['Industrial Wiring', '4-20mA Loops', 'NPN / PNP Sensors'],
          concepts: ['Sinking (NPN) vs Sourcing (PNP)', '4-20mA live-zero fault detection', 'NO/NC fail-safe E-stop & limit switches'],
          resources: [
            { title: 'NPTEL Industrial Automation & Control', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Wire a 24V DC latching start/stop contactor circuit with overload NC interlock and E-stop']
        },
        {
          id: 'plc-scan-cycle',
          title: 'PLC Architecture, Scan Cycle & Hardware I/O Mapping',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Understand Input Scan -> Program Execution -> Output Scan, deterministic watchdog timers, retentive memory, and symbolic I/O tag tables.',
          whyItMatters: 'Misunderstanding the PLC scan cycle causes subtle double-coil bugs and missed fast encoder pulses.',
          prerequisites: [],
          skills: ['PLC Scan Cycle', 'Tag Mapping', 'Deterministic I/O'],
          concepts: ['Read-Execute-Write scan cycle', 'Double-coil syndrome avoidance', 'Retentive vs non-retentive tags'],
          resources: [
            { title: 'OpenPLC Project Docs', type: 'documentation', url: 'https://autonomylogic.com/docs/' }
          ],
          practiceIdeas: ['Trace how a 10ms PLC scan cycle handles a 2ms sensor pulse and why hardware interrupts/latches are needed']
        }
      ]
    },
    {
      level: 2,
      title: 'IEC 61131-3 PLC Programming',
      description: 'Ladder Logic, Structured Text, SFC, and reusable Function Blocks.',
      topics: [
        {
          id: 'plc-ladder-logic',
          title: 'Ladder Logic (LD): Timers, Counters & Sequential Control',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Program XIC/XIO contacts, sealing/latching circuits, TON/TOF/RTO timers, CTU/CTD counters, edge triggers (R_TRIG), and PackML/step-sequence logic.',
          whyItMatters: 'Plant maintenance technicians troubleshoot Ladder Logic at 2 AM; clean, readable rungs keep lines running.',
          prerequisites: ['plc-scan-cycle'],
          skills: ['Ladder Logic', 'Timers & Counters', 'Sequential Control'],
          concepts: ['TON/TOF/RTO timer behavior', 'One-shot rising/falling edge triggers', 'Step-sequence state integer pattern'],
          resources: [
            { title: 'OpenPLC Ladder & IEC 61131-3', type: 'documentation', url: 'https://autonomylogic.com/docs/' }
          ],
          practiceIdeas: ['Write a Ladder Logic traffic/conveyor bottle-filling sequence with Auto, Manual, and Pause modes']
        },
        {
          id: 'plc-advanced-structured-text',
          title: 'Structured Text (ST), Function Blocks & Analog Scaling',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Build reusable Function Blocks (FBs) and UDTs in Structured Text (ST) for array handling, analog 4–20mA engineering scaling, and state machines.',
          whyItMatters: 'Complex math, recipes, and reusable valve/motor blocks are 5x cleaner in Structured Text than sprawling Ladder.',
          prerequisites: ['plc-ladder-logic'],
          skills: ['Structured Text (ST)', 'Function Blocks', 'UDTs'],
          concepts: ['FB vs FC (stateful vs stateless)', 'Linear scaling & deadband clamping', 'CASE-based PackML state machine'],
          resources: [
            { title: 'CODESYS / IEC 61131-3 Reference', type: 'documentation', url: 'https://content.helpme-codesys.com/' }
          ],
          practiceIdeas: ['Create a reusable Motor_FB in Structured Text with start/stop, feedback timeout fault, and runtime hours']
        },
        {
          id: 'plc-pid-process',
          title: 'PLC PID Loops, Auto-Tuning & Bumpless Transfer',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Implement industrial PID control for tank level, temperature, and flow; configure anti-windup, output clamping, and Manual-to-Auto bumpless transfer.',
          whyItMatters: 'Process plants rely on tuned PID loops that transition smoothly between operator manual and automatic modes.',
          prerequisites: ['plc-advanced-structured-text'],
          skills: ['PLC PID', 'Bumpless Transfer', 'Anti-Windup'],
          concepts: ['Manual vs Auto bumpless tracking', 'Integral anti-windup', 'Deadband & derivative-on-measurement'],
          resources: [
            { title: 'NPTEL Process Control & Automation', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Simulate a first-order tank-level PID loop in Structured Text / Python with bumpless Manual/Auto switching']
        }
      ]
    },
    {
      level: 3,
      title: 'Drives, Motion & Machine Safety',
      description: 'VFDs, servo drives, homing/camming, and safety PLCs/relays.',
      topics: [
        {
          id: 'plc-vfd-motion',
          title: 'VFDs, Servo Drives & Multi-Axis Motion Control',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Configure Variable Frequency Drives (V/f vs vector control, ramp accel/decel, STO) and PLCopen servo motion blocks (MC_Power, MC_Home, MC_MoveAbsolute).',
          whyItMatters: 'Conveyors, CNCs, and packaging machines run on networked VFDs and synchronized servo axes.',
          prerequisites: ['plc-industrial-basics', 'plc-advanced-structured-text'],
          skills: ['VFDs', 'Servo Motion', 'PLCopen'],
          concepts: ['V/f vs closed-loop vector control', 'Dynamic braking resistor sizing', 'PLCopen MC_Home & electronic gearing'],
          resources: [
            { title: 'PLCopen Motion Control Specs', type: 'documentation', url: 'https://plcopen.org/' }
          ],
          practiceIdeas: ['Map out a VFD control word / status word exchange over Modbus/Profinet with accel/decel ramps']
        },
        {
          id: 'plc-safety-sil',
          title: 'Machine Functional Safety (ISO 13849 / PL / Safety Relays)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Design dual-channel E-stop, light-curtain, and safety-door circuits with Safety Relays/Safety PLCs, EDM feedback, and Safe Torque Off (STO).',
          whyItMatters: 'Standard PLCs must NEVER be trusted for human life-safety interlocks without certified safety hardware.',
          prerequisites: ['plc-industrial-basics'],
          skills: ['Machine Safety', 'ISO 13849', 'Safety Relays / STO'],
          concepts: ['Dual-channel discrepancy detection', 'External Device Monitoring (EDM)', 'Category 0 vs Category 1 E-stop'],
          resources: [
            { title: 'IEC Functional Safety Portal', type: 'documentation', url: 'https://www.iec.ch/' }
          ],
          practiceIdeas: ['Draw a dual-channel Cat-3 / PLd safety relay schematic with E-stop, light curtain, and contactor EDM']
        }
      ]
    },
    {
      level: 4,
      title: 'SCADA, HMI & Industrial Networks',
      description: 'ISA-101 high-performance HMI, alarm management, Modbus, Profinet, and OPC-UA.',
      topics: [
        {
          id: 'plc-scada-hmi',
          title: 'SCADA & High-Performance HMI Design (ISA-101 / ISA-18.2)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design situational-awareness HMIs (muted grayscale background, color reserved for abnormal alarms), historical trends, recipes, and ISA-18.2 alarm rationalization.',
          whyItMatters: 'Garish rainbow 3D HMIs hide critical alarms and cause operator fatigue during plant upsets.',
          prerequisites: ['plc-advanced-structured-text'],
          skills: ['SCADA / HMI', 'ISA-101', 'Alarm Management'],
          concepts: ['High-performance grayscale HMI', 'ISA-18.2 alarm priority & deadband', 'Historical trending & audit trails'],
          resources: [
            { title: 'NPTEL SCADA & Industrial Systems', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Design a 3-level ISA-101 HMI screen hierarchy (Plant Overview -> Area -> Faceplate) for a pumping station']
        },
        {
          id: 'plc-industrial-networks',
          title: 'Industrial Networks: Modbus, Profinet, EtherNet/IP & OPC-UA',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Configure Modbus RTU/TCP register maps (endianness/word-swap), Profinet IRT/IO cyclic frames, OPC-UA secure client/server, and managed-switch VLANs.',
          whyItMatters: 'Integration bugs almost always come from float32 word-swap endianness, RS-485 termination, or missing VLAN segmentation.',
          prerequisites: ['plc-scada-hmi'],
          skills: ['Modbus RTU/TCP', 'Profinet / EtherNet/IP', 'OPC-UA'],
          concepts: ['Modbus 32-bit float word-swap', 'Cyclic real-time IO vs acyclic messaging', 'OPC-UA information models & security'],
          resources: [
            { title: 'OPC Foundation OPC-UA Docs', type: 'documentation', url: 'https://opcfoundation.org/' }
          ],
          practiceIdeas: ['Write a Python OPC-UA + Modbus-TCP bridge polling simulated PLC tags and exposing an OPC-UA server']
        }
      ]
    },
    {
      level: 5,
      title: 'Commissioning, Historians & OT Cybersecurity',
      description: 'FAT/SAT testing, plant historians, and IEC 62443 OT security.',
      topics: [
        {
          id: 'plc-fat-sat',
          title: 'Simulation, I/O Loop Checks & FAT / SAT Commissioning',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Execute Factory Acceptance Tests (FAT) with simulated I/O, dry/wet loop checks, cause-and-effect interlock matrices, and Site Acceptance Tests (SAT).',
          whyItMatters: 'Thorough FAT testing in the office catches 90% of bugs before expensive on-site plant shutdowns.',
          prerequisites: ['plc-ladder-logic', 'plc-scada-hmi', 'plc-safety-sil'],
          skills: ['FAT / SAT', 'Loop Checks', 'Commissioning'],
          concepts: ['Cause & Effect (C&E) interlock matrix', '4-20mA 0/25/50/75/100% loop check', 'Punch-list closure & handover'],
          resources: [
            { title: 'NPTEL Industrial Automation', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Write a 15-row Cause & Effect matrix and FAT test procedure for an automated mixing tank']
        },
        {
          id: 'plc-ot-security',
          title: 'OT Cybersecurity (IEC 62443) & Purdue Model Segmentation',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Apply Purdue Enterprise Reference Architecture zones/conduits, IT/OT DMZ firewalls, and PLC write-protection.',
          whyItMatters: 'Connecting PLCs directly to corporate Wi-Fi or the internet exposes factories to ransomware.',
          prerequisites: ['plc-industrial-networks'],
          skills: ['IEC 62443', 'Purdue Model', 'OT Security'],
          concepts: ['Purdue Levels 0–5 & DMZ', 'Zones & conduits segmentation', 'USB lockdown & PLC key-switch'],
          resources: [
            { title: 'NIST ICS / OT Security Guide (SP 800-82)', type: 'documentation', url: 'https://csrc.nist.gov/' }
          ],
          practiceIdeas: ['Diagram a Purdue-model network separating Level 1 PLCs, Level 3 Historian, and Level 4 ERP via DMZ']
        },
        {
          id: 'plc-dcs-batch',
          title: 'DCS Architecture & ISA-88 Batch Control Overview',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Compare PLC+SCADA vs Distributed Control Systems (DCS) for continuous chemical/power plants and ISA-88 batch recipes.',
          whyItMatters: 'Process industries (refineries, pharma) predominantly use DCS + ISA-88 rather than discrete PLCs.',
          prerequisites: ['plc-pid-process', 'plc-scada-hmi'],
          skills: ['DCS Architecture', 'ISA-88 Batch', 'Redundancy'],
          concepts: ['PLC vs DCS architecture tradeoffs', 'ISA-88 Physical vs Procedural models', 'Hot-standby controller redundancy'],
          resources: [
            { title: 'NPTEL Process Automation', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Structure an ISA-88 batch recipe (Charge -> Heat -> Mix -> Discharge) with hold/abort exception states']
        }
      ]
    },
    {
      level: 6,
      title: 'Diagnostics & Industry 4.0 Integration',
      description: 'MES/ERP data integration and predictive drive diagnostics.',
      topics: [
        {
          id: 'plc-mes-integration',
          title: 'PLC-to-MES / Historian Integration & OEE Tagging',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Design clean PLC handshake tags (Part_Ready, Cycle_Time_ms, Fault_Code) for MES traceability, OEE dashboards, and historian compression.',
          whyItMatters: 'Smart factories require reliable PLC-to-MES handshakes that never lose production counts on network blips.',
          prerequisites: ['plc-industrial-networks', 'plc-advanced-structured-text'],
          skills: ['MES Handshakes', 'OEE Tagging', 'Historians'],
          concepts: ['Producer-consumer handshake bits', 'Local PLC shift-buffer queue', 'Time-series deadband compression'],
          resources: [
            { title: 'OPC Foundation Companion Specs', type: 'documentation', url: 'https://opcfoundation.org/' }
          ],
          practiceIdeas: ['Design a 6-tag PLC-to-MES handshake sequence with acknowledge and local buffer fallback']
        },
        {
          id: 'plc-motion-camming',
          title: 'High-Speed Counters, Encoders & Conveyor Tracking',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Use hardware High-Speed Counters (HSC) with A/B quadrature encoders to track conveyor product positions for diverter/reject actuation.',
          whyItMatters: 'High-speed bottling and packaging lines cannot rely on timers when conveyor VFD speeds vary.',
          prerequisites: ['plc-vfd-motion'],
          skills: ['High-Speed Counters', 'Encoders', 'Conveyor Tracking'],
          concepts: ['A/B/Z quadrature encoder resolution', 'Bit-shift / FIFO encoder tracking', 'Diverter latency compensation'],
          resources: [
            { title: 'PLCopen Motion Specs', type: 'documentation', url: 'https://plcopen.org/' }
          ],
          practiceIdeas: ['Implement an encoder-driven FIFO reject tracker in Structured Text / Python']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Reusable IEC 61131-3 Motor & Valve Function Block Library',
      difficulty: 'easy',
      description: 'Author standardized Motor_FB and Valve_FB blocks in OpenPLC/Structured Text featuring Auto/Manual modes, feedback timeout alarms, interlocks, and runtime hour counters.',
      whyBuildIt: 'Shows clean, modular industrial PLC engineering rather than unmaintainable spaghetti rungs.',
      estimatedTime: '1 week',
      technologies: ['OpenPLC / CODESYS', 'Structured Text (ST)', 'Ladder Logic'],
      skillsLearned: ['Function Blocks', 'Interlock Logic', 'Alarm Handling'],
      features: ['Auto/Manual/Maint mode selection', 'Run-command vs feedback timeout fault', 'Hardware E-stop & permissive interlocks', 'Retentive runtime hours counter'],
      developmentSteps: [
        'Define UDT/struct interfaces for Motor_Cmd, Motor_Status, and Motor_Cfg',
        'Implement Motor_FB in Structured Text with TON feedback-watchdog timer',
        'Add Valve_FB handling open/close limit-switch discrepancy faults',
        'Instantiate 4 motors and 2 valves in a Ladder/ST main program',
        'Test fault latching and operator Reset_Fault behavior in OpenPLC simulator',
        'Document tag table and state transitions'
      ],
      relatedTopicIds: ['plc-ladder-logic', 'plc-advanced-structured-text']
    },
    {
      title: 'Dual-Channel Machine Safety Circuit & Cause-and-Effect Matrix',
      difficulty: 'easy',
      description: 'Design a Cat-3 / PLd machine safety schematic (E-stop, light curtain, guard interlock, safety relay with EDM, VFD STO) paired with a formal Cause & Effect interlock matrix.',
      whyBuildIt: 'Safety compliance is mandatory in every automotive and industrial automation project.',
      estimatedTime: '1 week',
      technologies: ['ISO 13849', 'Safety Relays', 'Cause & Effect Matrix'],
      skillsLearned: ['Machine Safety', 'EDM Feedback', 'C&E Interlocks'],
      features: ['Dual-channel 24V safety input wiring', 'Forced-guided contactor EDM loop', 'Safe Torque Off (STO) VFD interface', '15-row Cause & Effect matrix'],
      developmentSteps: [
        'Identify 5 hazardous zones on an automated palletizing/conveyor cell',
        'Assign Safety Function categories (Cat 0 vs Cat 1 stop)',
        'Draft dual-channel E-stop & light-curtain wiring to a safety relay with Reset & EDM',
        'Build a Cause & Effect matrix mapping sensors/faults to actuators',
        'Verify single-fault tolerance (short-to-24V or open channel detection)',
        'Write an operator FAT safety verification script'
      ],
      relatedTopicIds: ['plc-industrial-basics', 'plc-safety-sil', 'plc-fat-sat']
    },
    {
      title: 'Automated Mixing & CIP Batch Process in OpenPLC + Modbus HMI',
      difficulty: 'medium',
      description: 'Simulate a 2-ingredient mixing, heating PID, and Clean-In-Place (CIP) batch tank in OpenPLC with a Python/Node Modbus-TCP simulator and ISA-101 HMI dashboard.',
      whyBuildIt: 'Combines sequential control, PID loops, and Modbus HMI communication end-to-end.',
      estimatedTime: '2-3 weeks',
      technologies: ['OpenPLC', 'Structured Text', 'Modbus-TCP', 'Python HMI'],
      skillsLearned: ['Sequential Batch Control', 'PID Loop Tuning', 'Modbus-TCP'],
      features: ['PackML/step-sequence state machine', 'Tank temperature PID with bumpless Manual/Auto', 'Simulated physical tank plant in Python', 'ISA-101 muted-gray HMI + alarm banner'],
      developmentSteps: [
        'Write a Python physical plant simulator (tank level, heater thermal ODE, valves) exposing Modbus-TCP',
        'Program OpenPLC batch sequence (Fill A -> Fill B -> Heat & Agitate -> Hold -> Drain -> CIP)',
        'Add PID temperature control with anti-windup and Manual/Auto bumpless tracking',
        'Build an ISA-101 web/Python HMI showing live tank level, temp trend, and active alarms',
        'Inject a simulated valve-stuck fault and verify safe Hold transition',
        'Execute a full FAT checklist'
      ],
      relatedTopicIds: ['plc-advanced-structured-text', 'plc-pid-process', 'plc-scada-hmi', 'plc-industrial-networks']
    },
    {
      title: 'OPC-UA & Modbus-TCP Multi-PLC Gateway with Historian & OEE',
      difficulty: 'medium',
      description: 'Build an industrial gateway polling 3 simulated Modbus-TCP packaging machines, translating tags to an OPC-UA server, and logging OEE & fault states to a historian.',
      whyBuildIt: 'Mirrors Industry 4.0 OT-to-IT integration projects at modern factories.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'asyncua (OPC-UA)', 'pymodbus', 'SQLite / TimescaleDB'],
      skillsLearned: ['OPC-UA Modeling', 'Modbus Word-Swap', 'OEE Historians'],
      features: ['32-bit float word-swap handling', 'OPC-UA structured MachineType nodes', 'Cycle-time & fault-code OEE logging', 'Network-drop local buffering'],
      developmentSteps: [
        'Simulate 3 packaging lines on Modbus-TCP with big/little-endian float registers',
        'Build an async Python poller decoding coils, integers, and swapped float32s',
        'Expose structured OPC-UA object nodes (Speed, GoodCount, RejectCount, State)',
        'Log state transitions and production counts to a time-series historian',
        'Compute live Availability, Performance, Quality, and OEE per line',
        'Test disconnecting one PLC and verify graceful BadQuality status propagation'
      ],
      relatedTopicIds: ['plc-industrial-networks', 'plc-mes-integration', 'plc-ot-security']
    },
    {
      title: 'Full Virtual Commissioning Cell (PLC + VFD Motion + Safety + SCADA)',
      difficulty: 'hard',
      description: 'Architect a complete virtual commissioning project: conveyor + diverter encoder tracking, VFD speed control, PackML state machine, ISA-101 SCADA, and Purdue OT architecture.',
      whyBuildIt: 'Demonstrates senior automation engineering ownership from I/O list to SAT.',
      estimatedTime: '3-4 weeks',
      technologies: ['OpenPLC / CODESYS', 'Modbus / OPC-UA', 'PackML', 'ISA-101 SCADA'],
      skillsLearned: ['Virtual Commissioning', 'Encoder Tracking', 'PackML Architecture'],
      features: ['PackML Idle/Execute/Held/Aborted states', 'Encoder-based reject diverter FIFO', 'ISA-101 SCADA with alarm rationalization', 'Purdue OT network & FAT/SAT dossier'],
      developmentSteps: [
        'Author complete I/O list, Cause & Effect matrix, and Purdue network diagram',
        'Implement PackML state machine and encoder FIFO reject-tracking logic in ST',
        'Build a Python physics/conveyor simulator driving virtual photo-eyes and encoder pulses',
        'Connect ISA-101 SCADA dashboard with trend charts and ISA-18.2 prioritized alarms',
        'Run automated fault injection (jammed conveyor, sensor stuck, E-stop)',
        'Compile complete FAT/SAT signoff report'
      ],
      relatedTopicIds: ['plc-vfd-motion', 'plc-motion-camming', 'plc-scada-hmi', 'plc-fat-sat', 'plc-ot-security']
    }
  ],
  interviewPreparation: [
    'Why do industrial process loops use 4–20mA instead of 0–20mA or 0–10V?',
    'Explain the PLC scan cycle and how "double-coil" programming bugs happen.',
    'Compare sinking (NPN) and sourcing (PNP) digital I/O wiring.',
    'Why must a standard PLC never replace a dedicated safety relay or Safety PLC for an E-stop?',
    'Explain bumpless transfer in a PLC PID controller when switching from Manual to Auto.',
    'What is a 32-bit float "word-swap" issue in Modbus, and how do you diagnose it?',
    'Describe the key principles of ISA-101 High-Performance HMI design.'
  ],
  recommendedResources: [
    { title: 'OpenPLC Project Documentation', type: 'documentation', url: 'https://autonomylogic.com/docs/' },
    { title: 'OPC Foundation OPC-UA Resources', type: 'documentation', url: 'https://opcfoundation.org/' },
    { title: 'NPTEL Industrial Automation & Control', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'PLCopen Motion & Safety Standards', type: 'documentation', url: 'https://plcopen.org/' }
  ]
};
