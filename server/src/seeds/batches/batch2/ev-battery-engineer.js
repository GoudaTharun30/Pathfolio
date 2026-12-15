module.exports = {
  slug: 'ev-battery-engineer',
  title: 'EV Powertrain & Battery (BMS) Engineer',
  category: 'Electrical & Power',
  branches: ['EEE', 'ECE', 'Mechanical'],
  description: 'Engineer electric vehicle powertrains, Li-Ion/LFP battery packs, Battery Management Systems (BMS), PMSM/BLDC motor drives, thermal management, and EV charging systems.',
  requiredSkills: [
    'EV Powertrain & Drive Cycles',
    'Li-Ion / LFP Cell Electrochemistry',
    'Battery Pack Design & Thermal Management',
    'BMS Architecture (SoC / SoH / Balancing)',
    'Power Electronics (DC-DC & Traction Inverters)',
    'PMSM / BLDC Motor Control (FOC)',
    'CAN / CAN-FD & ISO 26262 Basics',
    'EV Charging (OCPP / CCS2 / Type 2)'
  ],
  tags: ['hardware', 'math-heavy', 'automotive', 'power', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'BMS Hardware / Firmware Engineer',
      'Battery Pack & Thermal Engineer',
      'EV Powertrain & Motor Control Engineer',
      'EV Charging Systems Engineer'
    ],
    certifications: [
      'NPTEL Electric Vehicles - Part 1 & Part 2',
      'MathWorks Simscape Battery & Motor Control Training',
      'ISO 26262 Functional Safety Awareness'
    ],
    typicalEmployers: [
      'Indian EV OEMs (Ather Energy, Ola Electric, Tata Passenger Electric Mobility, TVS, Mahindra EV)',
      'Tier-1 Automotive & Powertrain Suppliers (Bosch, Continental, Valeo, Dana, BorgWarner)',
      'Battery & Charging Startups (Log9, Exponent Energy, Kazam, Statiq)'
    ],
    entryRoute: 'Strong power electronics, control systems, and embedded C/Simulink fundamentals; build a vehicle drive-cycle sizing model, EKF SoC estimator, or FOC motor simulation project.',
    futureOutlook: 'Rapid 2W/3W/4W electrification in India, local cell gigafactories, and fast-charging infrastructure make EV & BMS one of the fastest-growing core engineering fields.'
  },
  levels: [
    {
      level: 1,
      title: 'EV Architecture & Vehicle Dynamics',
      description: 'Tractive force, drive cycles, energy consumption, and powertrain sizing.',
      topics: [
        {
          id: 'ev-dynamics-sizing',
          title: 'Vehicle Dynamics, Drive Cycles & Powertrain Sizing',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Compute aerodynamic drag, rolling resistance, gradeability, regenerative braking energy, and motor/battery sizing over IDC/WLTP drive cycles.',
          whyItMatters: 'Every EV battery kWh and motor kW rating begins with road-load equations and real drive cycles.',
          prerequisites: [],
          skills: ['Vehicle Dynamics', 'Drive Cycles', 'Powertrain Sizing'],
          concepts: ['Road-load forces (aero, rolling, grade)', 'Wheel torque vs motor gear ratio', 'Wh/km & regenerative braking'],
          resources: [
            { title: 'NPTEL Electric Vehicles Courses', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MathWorks EV Powertrain Docs', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Simulate a 2-wheeler EV over the Indian Drive Cycle (IDC) in Python to size battery kWh and peak motor kW']
        },
        {
          id: 'ev-powertrain-arch',
          title: 'EV Architectures (BEV, HEV, 48V vs 400V/800V)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Compare 48V/72V 2W/3W architectures against 400V and 800V 4W platforms, HV interlock loops, and pre-charge contactors.',
          whyItMatters: 'Voltage architecture dictates semiconductor choice (MOSFET vs IGBT vs SiC), cable gauge, and charging speed.',
          prerequisites: [],
          skills: ['EV Architecture', 'High-Voltage Safety', 'Pre-Charge'],
          concepts: ['48V vs 400V vs 800V tradeoffs', 'Pre-charge resistor & main contactors', 'HVIL & isolation monitoring'],
          resources: [
            { title: 'TI Automotive & EV Systems', type: 'documentation', url: 'https://www.ti.com/' }
          ],
          practiceIdeas: ['Size a pre-charge resistor and time constant for a 400V pack feeding a 1000 uF inverter DC-link']
        }
      ]
    },
    {
      level: 2,
      title: 'Battery Cells, Pack Design & Thermal Management',
      description: 'LFP vs NMC chemistry, ECM modeling, mechanical packaging, and cooling.',
      topics: [
        {
          id: 'ev-cell-chemistry',
          title: 'Li-Ion Chemistries (NMC, LFP, LMFP) & Cell Testing',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Compare energy density, cycle life, OCV curves, thermal runaway onset, and C-rate limits across NMC, LFP, and cylindrical/prismatic/pouch cells.',
          whyItMatters: 'Indian 2W/3W/4W OEMs rely heavily on LFP vs NMC tradeoffs for high-ambient-temperature safety.',
          prerequisites: [],
          skills: ['Battery Chemistry', 'LFP vs NMC', 'Cell Characterization'],
          concepts: ['OCV-SoC hysteresis (LFP flat curve)', 'C-rate, internal resistance (DCIR)', 'Calendar & cycle aging'],
          resources: [
            { title: 'NREL Battery & Energy Storage Docs', type: 'documentation', url: 'https://www.nrel.gov/' }
          ],
          practiceIdeas: ['Plot and compare OCV vs SoC curves for LFP vs NMC cells and note SoC estimation sensitivity']
        },
        {
          id: 'ev-pack-thermal',
          title: 'Battery Pack Electrical/Mechanical Design & Thermal Management',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design S-P cell configurations, busbar/spot-weld ampacity, fusing, IP67 enclosures, and air/liquid/PCM thermal management.',
          whyItMatters: 'Cell-to-cell temperature gradients (>5°C) cause uneven aging and pack-level capacity collapse.',
          prerequisites: ['ev-cell-chemistry', 'ev-powertrain-arch'],
          skills: ['Pack Design', 'Thermal Management', 'Busbar Sizing'],
          concepts: ['Series-parallel (NsMp) sizing', 'Heat generation (I^2R + entropic)', 'Air vs cold-plate liquid cooling'],
          resources: [
            { title: 'MathWorks Battery Pack Modeling', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Configure a 48V 3 kWh LFP 2W pack (NsMp), compute busbar cross-section, and estimate heat load at 2C']
        }
      ]
    },
    {
      level: 3,
      title: 'Battery Management Systems (BMS)',
      description: 'AFE hardware, SoC/SoH/SoP estimation, cell balancing, and fault diagnostics.',
      topics: [
        {
          id: 'ev-bms-hardware',
          title: 'BMS Hardware Architecture, AFEs & Protections',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand centralized vs master-slave BMS, Analog Front-Ends (BQ769x0 / LTC681x), NTC thermistors, shunt vs Hall current sensing, and isoSPI.',
          whyItMatters: 'The BMS is the safety brain preventing overcharge, over-discharge, and thermal runaway.',
          prerequisites: ['ev-pack-thermal'],
          skills: ['BMS Hardware', 'AFE ICs', 'Current Sensing'],
          concepts: ['Daisy-chain isoSPI AFE topology', 'Shunt vs Hall-effect sensing', 'OV/UV/OC/OT hardware & firmware cutoffs'],
          resources: [
            { title: 'TI Battery Management Reference', type: 'documentation', url: 'https://www.ti.com/' },
            { title: 'Analog Devices BMS Guides', type: 'documentation', url: 'https://www.analog.com/' }
          ],
          practiceIdeas: ['Draw a block diagram of a 16S BMS showing AFE, shunt, NTCs, MCU, and contactor drivers']
        },
        {
          id: 'ev-soc-soh',
          title: 'State Estimation: SoC, SoH & SoP Algorithms (EKF)',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 18,
          description: 'Combine Coulomb counting, OCV lookup, and Thevenin Equivalent Circuit Models (1RC/2RC) inside an Extended Kalman Filter (EKF) for SoC/SoH.',
          whyItMatters: 'Pure Coulomb counting drifts over time; EKF fusion keeps range-to-empty accurate within 2–3%.',
          prerequisites: ['ev-cell-chemistry', 'ev-bms-hardware'],
          skills: ['EKF', 'SoC / SoH Estimation', 'Equivalent Circuit Model'],
          concepts: ['1RC/2RC Thevenin ECM', 'Coulomb counting drift & OCV reset', 'Extended Kalman Filter state update'],
          resources: [
            { title: 'MathWorks BMS State Estimation', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Implement a 1RC ECM + Extended Kalman Filter SoC estimator in Python on noisy current/voltage data']
        },
        {
          id: 'ev-balancing',
          title: 'Passive vs Active Cell Balancing & Diagnostics',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Design bleed-resistor passive balancing duty cycles, active charge-shuttling topologies, and AIS-156 / UN 38.3 safety diagnostics.',
          whyItMatters: 'Pack usable capacity is capped by the weakest cell; balancing restores full pack energy.',
          prerequisites: ['ev-bms-hardware'],
          skills: ['Cell Balancing', 'AIS-156 Safety', 'Diagnostics'],
          concepts: ['Passive bleed resistor thermal limits', 'Voltage vs SoC-based balancing', 'AIS-156 thermal propagation alerts'],
          resources: [
            { title: 'TI Cell Balancing App Notes', type: 'documentation', url: 'https://www.ti.com/' }
          ],
          practiceIdeas: ['Calculate balancing time required to correct a 5% SoC imbalance in a 50 Ah pack using 100 mA bleed']
        }
      ]
    },
    {
      level: 4,
      title: 'Traction Inverters & Motor Control',
      description: 'PMSM/BLDC machines, 3-phase inverters, SiC/IGBT gate drives, and FOC.',
      topics: [
        {
          id: 'ev-inverters',
          title: 'Traction Inverters, DC-DC Converters & SiC/IGBT Drives',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design 3-phase 6-switch traction inverters, dead-time insertion, SVPWM modulation, isolated gate drivers, and 400V-to-12V buck DC-DC converters.',
          whyItMatters: 'Inverter switching losses and thermal design govern vehicle efficiency and peak torque.',
          prerequisites: ['ev-powertrain-arch'],
          skills: ['Traction Inverter', 'SVPWM', 'SiC / IGBT Gate Drive'],
          concepts: ['SPWM vs Space Vector PWM (SVPWM)', 'Dead-time & shoot-through prevention', 'SiC MOSFET vs IGBT tradeoffs'],
          resources: [
            { title: 'TI Motor Drives & Inverters', type: 'documentation', url: 'https://www.ti.com/' }
          ],
          practiceIdeas: ['Simulate a 3-phase SVPWM inverter in Python/Simulink and inspect line-to-line voltage THD']
        },
        {
          id: 'ev-foc-motors',
          title: 'PMSM / BLDC Motors & Field-Oriented Control (FOC)',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 18,
          description: 'Master Clarke/Park transforms, d-q axis current control, MTPA, field weakening for high-speed operation, and encoder/sensorless observers.',
          whyItMatters: 'FOC delivers smooth, quiet, high-efficiency torque across the entire EV speed range.',
          prerequisites: ['ev-inverters', 'ev-dynamics-sizing'],
          skills: ['FOC', 'PMSM / BLDC', 'd-q Control'],
          concepts: ['Clarke (abc->alpha-beta) & Park (dq) transforms', 'Id/Iq PI current loops', 'Field weakening above base speed'],
          resources: [
            { title: 'MathWorks Motor Control Blockset', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Implement Clarke/Park transforms and a dq PI current controller for a PMSM in Python']
        }
      ]
    },
    {
      level: 5,
      title: 'Automotive Communications, Charging & Safety',
      description: 'CAN-FD/J1939/UDS, EVSE charging standards, and ISO 26262.',
      topics: [
        {
          id: 'ev-can-uds',
          title: 'Automotive Networking (CAN / CAN-FD, DBC & UDS)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Decode DBC files, arbitrate CAN/CAN-FD frames between VCU, BMS, and MCU (Motor Control Unit), and use UDS diagnostic services.',
          whyItMatters: 'Every EV subsystem coordinates torque limits, regen, and fault states over CAN.',
          prerequisites: ['ev-bms-hardware', 'ev-inverters'],
          skills: ['CAN / CAN-FD', 'DBC Parsing', 'UDS Diagnostics'],
          concepts: ['CAN arbitration & bus load', 'DBC signal packing/scaling', 'VCU-BMS-Inverter heartbeat & limp-home'],
          resources: [
            { title: 'TI CAN Reference Guides', type: 'documentation', url: 'https://www.ti.com/' }
          ],
          practiceIdeas: ['Write a Python python-can script parsing a BMS DBC frame for pack voltage, current, and cell temps']
        },
        {
          id: 'ev-charging',
          title: 'EV Charging Standards (AC Type 2, DC CCS2 & OCPP)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Understand onboard chargers (OBC), CP/PP pilot PWM signaling, CCS2/CHAdeMO/Bharat DC-001 handshakes, and OCPP 1.6/2.0.1 backend protocols.',
          whyItMatters: 'Fast charging and smart-grid V2G/OCPP reliability are major bottlenecks for EV adoption.',
          prerequisites: ['ev-powertrain-arch', 'ev-can-uds'],
          skills: ['EV Charging', 'CCS2 / Type 2', 'OCPP'],
          concepts: ['Control Pilot (CP) PWM duty-cycle current limit', 'OBC PFC + LLC resonant stage', 'OCPP BootNotification & StartTransaction'],
          resources: [
            { title: 'IEC EV Charging Standards', type: 'documentation', url: 'https://www.iec.ch/' }
          ],
          practiceIdeas: ['Map the complete CCS2 DC fast-charging state machine from plug-in to CC/CV current ramp-down']
        },
        {
          id: 'ev-iso26262',
          title: 'Functional Safety (ISO 26262) & Homologation (AIS-156)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Apply HARA, ASIL A–D decomposition, FMEA, and Indian AIS-156 / UN ECE R100 battery safety standards.',
          whyItMatters: 'Production EVs require ASIL-C/D safety integrity on unintended acceleration and thermal runaway.',
          prerequisites: ['ev-bms-hardware', 'ev-can-uds'],
          skills: ['ISO 26262', 'FMEA', 'AIS-156'],
          concepts: ['HARA & ASIL levels', 'Safe state & watchdog redundancy', 'AIS-156 thermal propagation & IP67'],
          resources: [
            { title: 'MathWorks ISO 26262 Workflows', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Conduct a mini-FMEA for 5 BMS faults (cell OV, NTC open-circuit, contactor weld, CAN timeout, shunt fault)']
        },
        {
          id: 'ev-hil-testing',
          title: 'MIL / SIL / HIL Validation for EV Controllers',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Validate BMS and VCU firmware using Model-in-the-Loop, Software-in-the-Loop, and Hardware-in-the-Loop cell emulators.',
          whyItMatters: 'Testing thermal faults or contactor welding on real 400V packs is dangerous; HIL catches bugs safely.',
          prerequisites: ['ev-soc-soh', 'ev-can-uds'],
          skills: ['HIL Testing', 'MIL / SIL', 'Fault Injection'],
          concepts: ['Plant-controller closed-loop simulation', 'Cell voltage/NTC hardware emulation', 'Automated fault-injection regression'],
          resources: [
            { title: 'MathWorks HIL Simulation', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Design a closed-loop SIL test injecting a sudden cell over-temperature fault and asserting contactor open < 50ms']
        }
      ]
    },
    {
      level: 6,
      title: 'Pack Manufacturing, Diagnostics & Second-Life',
      description: 'Cell grading, EOL pack testing, and battery recycling/second-life.',
      topics: [
        {
          id: 'ev-pack-eol',
          title: 'Battery Pack Manufacturing, Welding & End-of-Line (EOL) Testing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Understand cell IR/capacity grading, ultrasonic wire-bonding vs laser welding, Hipot/insulation resistance, and EOL pack cycling.',
          whyItMatters: 'Poor weld resistance or missed Hipot isolation defects cause field pack recalls.',
          prerequisites: ['ev-pack-thermal', 'ev-bms-hardware'],
          skills: ['Pack Manufacturing', 'EOL Testing', 'Hipot Insulation'],
          concepts: ['Cell matching & binning', 'Laser vs ultrasonic tab welding', 'Hipot dielectric & leakage tests'],
          resources: [
            { title: 'NREL Battery Manufacturing Research', type: 'documentation', url: 'https://www.nrel.gov/' }
          ],
          practiceIdeas: ['Draft a 10-step End-of-Line (EOL) quality test checklist for a 48V 2W battery pack']
        },
        {
          id: 'ev-soh-secondlife',
          title: 'Battery Degradation, Fleet Telematics & Second-Life',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 8,
          description: 'Track SEI growth and lithium plating from cloud BMS telemetry, predict Remaining Useful Life (RUL), and evaluate second-life stationary storage.',
          whyItMatters: 'Cloud battery analytics extend fleet warranties and enable circular BESS reuse.',
          prerequisites: ['ev-soc-soh', 'ev-can-uds'],
          skills: ['Fleet Analytics', 'RUL Prediction', 'Second-Life'],
          concepts: ['SEI growth vs lithium plating', 'Incremental Capacity Analysis (ICA)', 'Second-life BESS grading'],
          resources: [
            { title: 'NREL Battery Second-Life', type: 'documentation', url: 'https://www.nrel.gov/' }
          ],
          practiceIdeas: ['Plot capacity fade vs cycle count from an open NASA/CALCE cell dataset and fit a power-law RUL curve']
        }
      ]
    }
  ],
  projects: [
    {
      title: '2-Wheeler EV Drive-Cycle & Powertrain Sizing Simulator',
      difficulty: 'easy',
      description: 'Build a Python simulator computing road-load power, motor torque/RPM, regen recovery, and battery Wh/km for an electric scooter over IDC and urban drive cycles.',
      whyBuildIt: 'Establishes core EV physics and battery/motor sizing intuition used in every concept-design review.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Vehicle Dynamics', 'Drive-Cycle Simulation', 'Powertrain Sizing'],
      features: ['IDC/WLTP speed-time profile ingestion', 'Gradeability & acceleration checks', 'Motor torque-speed operating cloud', 'Range & Wh/km sensitivity'],
      developmentSteps: [
        'Model aerodynamic drag, rolling resistance, grade force, and inertial acceleration',
        'Load standard Indian Drive Cycle (IDC) velocity profile at 1s resolution',
        'Map wheel torque and speed through gear ratio and efficiency map to motor shaft',
        'Compute DC battery power including regenerative braking cap and inverter efficiency',
        'Plot motor operating points over its torque-speed envelope',
        'Run sensitivity sweep on vehicle mass and CdA for range impact'
      ],
      relatedTopicIds: ['ev-dynamics-sizing', 'ev-powertrain-arch']
    },
    {
      title: '48V LFP Battery Pack Electrical & Thermal Sizing Tool',
      difficulty: 'easy',
      description: 'Design a 16S/15S LFP battery pack configuration tool calculating NsMp layout, DCIR losses, fuse/busbar sizing, and transient temperature rise under 2C discharge.',
      whyBuildIt: 'Demonstrates practical pack engineering linking electrochemistry, busbar physics, and thermal limits.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'Lumped Thermal Model', 'Matplotlib'],
      skillsLearned: ['Pack Configuration', 'Thermal Modeling', 'Busbar Sizing'],
      features: ['Cell-to-pack NsMp optimizer', 'I^2R + reversible entropic heat model', 'Natural vs forced-air cooling comparison', 'Pre-charge resistor sizing'],
      developmentSteps: [
        'Select commercial 21700/prismatic LFP cell datasheet parameters (Vnom, Q, DCIR, mass, Cp)',
        'Compute series/parallel count for target 48V 3 kWh pack',
        'Size copper/nickel busbar thickness for max continuous and peak current',
        'Implement a lumped thermal ODE (dT/dt = (Q_gen - Q_cool) / m*Cp)',
        'Compare peak cell temperature at 1C and 2C under natural vs forced convection',
        'Size the pre-charge resistor and verify peak pulse power rating'
      ],
      relatedTopicIds: ['ev-cell-chemistry', 'ev-pack-thermal', 'ev-powertrain-arch']
    },
    {
      title: 'Extended Kalman Filter (EKF) Battery SoC Estimator',
      difficulty: 'medium',
      description: 'Implement a 1RC Thevenin Equivalent Circuit Model and Extended Kalman Filter in Python to estimate battery State of Charge under dynamic drive-cycle loads.',
      whyBuildIt: 'Proves algorithmic BMS competence—one of the highest-value skills at EV OEMs.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'NumPy', 'SciPy', 'Thevenin ECM'],
      skillsLearned: ['EKF State Estimation', 'Battery ECM', 'Drift Rejection'],
      features: ['1RC Thevenin cell plant simulator', 'Noisy current/voltage sensor injection', 'EKF vs pure Coulomb counting comparison', 'RMSE < 2% convergence from wrong initial SoC'],
      developmentSteps: [
        'Fit or define OCV(SoC) polynomial/lookup and R0, R1, C1 parameters for an NMC/LFP cell',
        'Simulate dynamic HPPC and drive-cycle current profiles generating true SoC and terminal voltage',
        'Add realistic current offset bias and voltage measurement noise',
        'Implement EKF prediction (SoC, V_RC) and Jacobian-based measurement update',
        'Initialize EKF with a 20% wrong SoC guess and verify rapid convergence',
        'Plot SoC error over time comparing Coulomb counting drift vs EKF'
      ],
      relatedTopicIds: ['ev-cell-chemistry', 'ev-soc-soh']
    },
    {
      title: 'PMSM Field-Oriented Control (FOC) & SVPWM Simulator',
      difficulty: 'medium',
      description: 'Simulate a 3-phase Permanent Magnet Synchronous Motor with Clarke/Park transforms, dq-axis PI current controllers, SVPWM, and field weakening in Python.',
      whyBuildIt: 'Demonstrates deep motor-control fundamentals for traction inverter and firmware roles.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'NumPy', 'Control Systems', 'SVPWM'],
      skillsLearned: ['Clarke/Park Transforms', 'FOC Current Loops', 'Field Weakening'],
      features: ['abc <-> alpha-beta <-> dq transforms', 'Decoupled Id/Iq PI controllers', 'Space Vector PWM modulation', 'Step-torque & high-speed field-weakening plot'],
      developmentSteps: [
        'Implement exact Clarke and Park forward/inverse coordinate transformations',
        'Model PMSM stator dq voltage equations and electromagnetic torque',
        'Tune Id (flux) and Iq (torque) PI controllers with anti-windup',
        'Implement SVPWM duty-cycle generation with DC-link voltage hexagon limiting',
        'Add negative Id field-weakening above rated speed',
        'Plot 3-phase currents, dq tracking, and rotor speed response'
      ],
      relatedTopicIds: ['ev-inverters', 'ev-foc-motors']
    },
    {
      title: 'CAN-FD BMS Telemetry Simulator, Fault-Injection & Safety Monitor',
      difficulty: 'hard',
      description: 'Build a multi-node virtual EV CAN bus (BMS + Inverter + VCU) using DBC-encoded frames, real-time EKF SoC updates, and ISO 26262-style fault/limp-home handling.',
      whyBuildIt: 'Integrates BMS algorithms, CAN communication, and functional safety into a cohesive system-level project.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'cantools / python-can', 'DBC', 'EKF', 'Pytest'],
      skillsLearned: ['CAN DBC Encoding', 'VCU-BMS State Machine', 'Safety Fault Handling'],
      features: ['DBC-defined BMS_Status & VCU_Cmd frames', 'Live EKF SoC & passive balancing simulation', 'Fault injection (OV, OT, CAN timeout)', 'Automated SIL regression tests'],
      developmentSteps: [
        'Author a clean DBC file defining BMS cell min/max voltage, temp, SoC, and VCU torque limits',
        'Implement a BMS node running 16S cell simulation, balancing flags, and EKF SoC',
        'Implement a VCU node enforcing derating/limp-home and contactor-open safe states on faults',
        'Encode and decode all inter-node messages via cantools over a virtual CAN bus',
        'Write automated pytest SIL tests injecting OV, OT, and CAN-loss faults',
        'Verify safe-state transition latencies and document FMEA coverage'
      ],
      relatedTopicIds: ['ev-bms-hardware', 'ev-soc-soh', 'ev-can-uds', 'ev-iso26262']
    }
  ],
  interviewPreparation: [
    'Why is SoC estimation much harder for LFP cells than NMC cells using voltage alone?',
    'Explain how an Extended Kalman Filter improves upon Coulomb counting for BMS SoC.',
    'What is the purpose of a pre-charge circuit in an EV battery pack, and what happens if it fails?',
    'Compare active vs passive cell balancing in terms of cost, thermal dissipation, and efficiency.',
    'Explain Clarke and Park transformations in Field-Oriented Control (FOC) of a PMSM.',
    'Why are EV OEMs moving from 400V IGBTs to 800V SiC traction inverters?',
    'Walk through how CAN bus arbitration works and how a VCU handles a BMS CAN timeout.'
  ],
  recommendedResources: [
    { title: 'NPTEL Electric Vehicles Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'MathWorks EV & BMS Documentation', type: 'documentation', url: 'https://www.mathworks.com/' },
    { title: 'TI Battery Management & Motor Drives', type: 'documentation', url: 'https://www.ti.com/' },
    { title: 'NREL Energy Storage & EV Research', type: 'documentation', url: 'https://www.nrel.gov/' }
  ]
};
