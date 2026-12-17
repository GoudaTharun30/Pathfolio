module.exports = {
  slug: 'power-systems-engineer',
  title: 'Power Systems Engineer (Grid, Substations & Protection)',
  category: 'Electrical & Power',
  branches: ['EEE'],
  description: 'Analyze, protect, and operate electrical transmission and distribution grids—covering load flow, short-circuit faults, relay protection, substations, and SCADA/EMS.',
  requiredSkills: [
    'AC Power & Three-Phase Analysis',
    'Per-Unit System & Load Flow',
    'Short-Circuit & Fault Analysis',
    'Protection Relays & Coordination',
    'Substation & Switchgear Design',
    'ETAP / PowerWorld / PSS/E',
    'SCADA / EMS & IEC 61850',
    'Grid Codes & Power Quality'
  ],
  tags: ['hardware', 'math-heavy', 'field-work', 'power', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Power Systems Engineer',
      'Protection & Control Engineer',
      'Substation Design Engineer',
      'Grid Operations / SCADA Engineer'
    ],
    certifications: [
      'NPTEL Power System Analysis & Protection',
      'ETAP / PSS/E Power System Simulation Training',
      'CEA / IEEE Power & Energy Society Courses'
    ],
    typicalEmployers: [
      'Power Utilities & PSUs (PGCIL, NTPC, NHPC, State Transcos/Discoms)',
      'Grid & Automation OEMs (ABB, Siemens Energy, Schneider Electric, GE Vernova, Hitachi Energy)',
      'EPC & Infrastructure Firms (L&T Power T&D, Tata Power, Kalpataru, Sterling & Wilson)'
    ],
    entryRoute: 'Strong fundamentals in three-phase per-unit analysis, fault calculations, and protection schemes; build ETAP/Python load-flow & relay coordination projects and prepare for GATE/PSU or OEM campus drives.',
    futureOutlook: 'Grid modernization, HVDC corridors, renewable integration, and IEC 61850 digital substations are driving sustained hiring across Indian utilities and global EPCs.'
  },
  levels: [
    {
      level: 1,
      title: 'Three-Phase Power & Per-Unit Foundations',
      description: 'Phasors, balanced/unbalanced three-phase systems, and per-unit modeling.',
      topics: [
        {
          id: 'psys-3phase-pu',
          title: 'Three-Phase Power, Phasors & Per-Unit System',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Master active/reactive/apparent power (P, Q, S), star-delta transformations, and base-change per-unit impedance normalization.',
          whyItMatters: 'Every multi-voltage grid study (11kV/132kV/400kV) uses per-unit normalization to eliminate transformer turns-ratio clutter.',
          prerequisites: [],
          skills: ['Three-Phase Power', 'Per-Unit System', 'Phasors'],
          concepts: ['Complex power S = P + jQ', 'Base kV/MVA per-unit conversion', 'Transformer & line pu models'],
          resources: [
            { title: 'NPTEL Power System Analysis', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Electric Power Systems', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Convert a 3-bus 11kV/132kV/33kV single-line diagram into a unified 100 MVA per-unit reactance diagram']
        },
        {
          id: 'psys-components',
          title: 'Synchronous Generators, Transformers & Transmission Lines',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Model pi-equivalent transmission lines, surge impedance loading (SIL), tap-changing transformers, and generator capability curves.',
          whyItMatters: 'Accurate equipment models are the foundation of load flow, voltage regulation, and stability studies.',
          prerequisites: [],
          skills: ['Power Transformers', 'Transmission Lines', 'Synchronous Machines'],
          concepts: ['Ferranti effect & SIL', 'OLTC tap changers & phase shift', 'Generator P-Q capability curve'],
          resources: [
            { title: 'NPTEL Power System Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Calculate voltage rise (Ferranti effect) on an unloaded 400 kV 300 km line in Python']
        }
      ]
    },
    {
      level: 2,
      title: 'Load Flow & Short-Circuit Fault Analysis',
      description: 'Y-bus, Newton-Raphson power flow, symmetrical components, and fault currents.',
      topics: [
        {
          id: 'psys-loadflow',
          title: 'Y-Bus Formation & Newton-Raphson Load Flow',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build bus admittance matrices (Y-bus), classify PQ/PV/Slack buses, and solve non-linear power flow via Newton-Raphson and Fast Decoupled methods.',
          whyItMatters: 'Load flow determines bus voltages, line thermal loading, and reactive power compensation requirements.',
          prerequisites: ['psys-3phase-pu', 'psys-components'],
          skills: ['Load Flow', 'Newton-Raphson', 'Y-Bus'],
          concepts: ['Slack, PV & PQ buses', 'Jacobian matrix & mismatch equations', 'Voltage profile & reactive compensation'],
          resources: [
            { title: 'pandapower Documentation', type: 'documentation', url: 'https://www.pandapower.org/' }
          ],
          practiceIdeas: ['Implement a 5-bus Newton-Raphson load flow solver in Python or pandapower and check line loading']
        },
        {
          id: 'psys-faults',
          title: 'Symmetrical Components & Short-Circuit Fault Analysis',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Use sequence networks (positive, negative, zero) to compute 3-phase, SLG, LL, and DLG fault currents and breaker interrupting ratings.',
          whyItMatters: 'Circuit breakers, busbars, and earthing grids must be sized to survive worst-case fault currents.',
          prerequisites: ['psys-3phase-pu'],
          skills: ['Fault Analysis', 'Symmetrical Components', 'Short-Circuit'],
          concepts: ['0/1/2 sequence networks', 'Transformer vector groups (Dyn11) zero-seq path', 'Sub-transient vs steady-state fault current'],
          resources: [
            { title: 'NPTEL Power System Protection', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute 3-phase and single-line-to-ground fault currents at a 33/11 kV substation bus']
        }
      ]
    },
    {
      level: 3,
      title: 'Power System Protection & Switchgear',
      description: 'CT/PTs, overcurrent, distance, differential relays, and circuit breakers.',
      topics: [
        {
          id: 'psys-ct-pt-breakers',
          title: 'CTs, PTs & High-Voltage Circuit Breakers',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Specify protection-class CTs (knee-point voltage, burden), CVTs/PTs, and SF6/vacuum circuit breakers (TRV, making/breaking capacity).',
          whyItMatters: 'CT saturation during heavy faults blinds protection relays when they are needed most.',
          prerequisites: ['psys-faults'],
          skills: ['CT / PT Sizing', 'Circuit Breakers', 'Switchgear'],
          concepts: ['CT knee-point voltage & saturation', 'SF6 vs vacuum interruption', 'Transient Recovery Voltage (TRV)'],
          resources: [
            { title: 'IEEE Power & Energy Society', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Verify CT accuracy limit factor (ALF) and knee-point voltage for a 10 kA feeder fault']
        },
        {
          id: 'psys-relays',
          title: 'Overcurrent, Distance (21) & Differential (87) Protection',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Coordinate IDMT overcurrent curves (IEC/IEEE), 3-zone distance protection (Mho/quadrilateral), and transformer/busbar differential relays.',
          whyItMatters: 'Selective protection isolates only the faulted section within milliseconds to prevent cascading blackouts.',
          prerequisites: ['psys-faults', 'psys-ct-pt-breakers'],
          skills: ['Relay Coordination', 'Distance Protection', 'Differential Protection'],
          concepts: ['IDMT TMS & plug setting coordination', 'Zone 1/2/3 distance reach', 'Biased differential slope & inrush restraint'],
          resources: [
            { title: 'NPTEL Digital Protection of Power Systems', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Plot coordinated IDMT Time-Current Curves (TCC) for 3 series relays with 0.3s grading margin']
        }
      ]
    },
    {
      level: 4,
      title: 'Substation Engineering & Grid Stability',
      description: 'AIS/GIS substations, earthing, transient stability, and AGC.',
      topics: [
        {
          id: 'psys-substation',
          title: 'Substation Layout (AIS/GIS), Bus Schemes & Earthing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Compare single-bus, double-bus, and breaker-and-a-half schemes; design earthing grids (step/touch potential per IEEE 80) and lightning shielding.',
          whyItMatters: 'Substation design integrates civil, safety, and electrical reliability for 30+ year assets.',
          prerequisites: ['psys-ct-pt-breakers'],
          skills: ['Substation Design', 'IEEE 80 Earthing', 'Bus Schemes'],
          concepts: ['Breaker-and-a-half vs double bus', 'Step & touch voltage limits (IEEE 80)', 'Surge arresters & BIL'],
          resources: [
            { title: 'Central Electricity Authority (India) Standards', type: 'documentation', url: 'https://cea.nic.in/' }
          ],
          practiceIdeas: ['Evaluate step and touch potentials for a 132/33 kV substation earthing grid']
        },
        {
          id: 'psys-stability',
          title: 'Transient Stability, Frequency Control & Reactive Power',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Apply equal-area criterion for critical clearing time, model primary/secondary AGC frequency control, and size STATCOM/SVC/capacitor banks.',
          whyItMatters: 'High renewable penetration lowers grid inertia, making frequency and voltage stability critical.',
          prerequisites: ['psys-loadflow', 'psys-relays'],
          skills: ['Transient Stability', 'AGC', 'Reactive Compensation'],
          concepts: ['Swing equation & equal-area criterion', 'Droop & AGC frequency control', 'STATCOM / SVC voltage support'],
          resources: [
            { title: 'NPTEL Power System Dynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute critical clearing angle and time for a single-machine infinite-bus fault']
        }
      ]
    },
    {
      level: 5,
      title: 'Digital Substations, SCADA & Power Quality',
      description: 'IEC 61850, SCADA/EMS, harmonics, and HVDC/FACTS.',
      topics: [
        {
          id: 'psys-scada-61850',
          title: 'SCADA / EMS & IEC 61850 Digital Substations',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Understand RTUs, PMUs/WAMS, state estimation, and IEC 61850 GOOSE/Sampled Values messaging in modern substations.',
          whyItMatters: 'Modern substations replace miles of copper control wiring with deterministic Ethernet GOOSE frames.',
          prerequisites: ['psys-relays', 'psys-substation'],
          skills: ['SCADA / EMS', 'IEC 61850', 'PMU / WAMS'],
          concepts: ['GOOSE & SV publish-subscribe', 'State estimation & bad-data detection', 'PMU synchrophasors'],
          resources: [
            { title: 'IEC Standards Portal', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Map a bay-level breaker trip interlocking scheme using IEC 61850 logical nodes (XCBR, PTOC, PDIS)']
        },
        {
          id: 'psys-power-quality',
          title: 'Power Quality, Harmonics & Grid Codes',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Measure THD per IEEE 519, design passive/active harmonic filters, and review IEGC/CEA grid-connectivity requirements.',
          whyItMatters: 'VFDs, data centers, and solar inverters inject harmonics that overheat transformers and trip relays.',
          prerequisites: ['psys-loadflow'],
          skills: ['Harmonics (IEEE 519)', 'Power Quality', 'Grid Codes'],
          concepts: ['THD & TDD limits (IEEE 519)', '5th/7th tuned passive filters', 'LVRT / HVRT grid code compliance'],
          resources: [
            { title: 'CEA India Grid Regulations', type: 'documentation', url: 'https://cea.nic.in/' }
          ],
          practiceIdeas: ['Compute voltage/current THD from a non-linear rectifier waveform using FFT in Python']
        },
        {
          id: 'psys-hvdc-facts',
          title: 'HVDC Transmission & FACTS Overview',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Compare LCC vs VSC HVDC links, bipolar configurations, and series/shunt FACTS devices for long-distance bulk power.',
          whyItMatters: 'India’s green-energy corridors rely heavily on +/-800 kV HVDC links.',
          prerequisites: ['psys-stability'],
          skills: ['HVDC', 'FACTS', 'Bulk Transmission'],
          concepts: ['LCC vs VSC-MMC HVDC', 'Submarine & asynchronous interconnections', 'TCSC & UPFC power flow control'],
          resources: [
            { title: 'NPTEL HVDC Transmission', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compare breakeven distance and losses between 400 kV HVAC and +/-500 kV HVDC for 2000 MW']
        }
      ]
    },
    {
      level: 6,
      title: 'Simulation Tools & Modern Grid Integration',
      description: 'Python pandapower / ETAP workflows and inverter-based resource integration.',
      topics: [
        {
          id: 'psys-simulation-tools',
          title: 'Power System Simulation Workflows (pandapower / ETAP)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Model IEEE 9-bus/14-bus networks, run N-1 contingency analysis, optimal power flow (OPF), and short-circuit IEC 60909 studies.',
          whyItMatters: 'Consulting and utility roles expect hands-on proficiency in automated load-flow and contingency studies.',
          prerequisites: ['psys-loadflow', 'psys-faults'],
          skills: ['pandapower', 'ETAP', 'N-1 Contingency'],
          concepts: ['IEC 60909 short-circuit standard', 'N-1 contingency screening', 'OPF congestion management'],
          resources: [
            { title: 'pandapower Tutorials', type: 'documentation', url: 'https://www.pandapower.org/' }
          ],
          practiceIdeas: ['Run an automated N-1 line-outage contingency scan on the IEEE 14-bus test case in pandapower']
        },
        {
          id: 'psys-ibr-integration',
          title: 'Inverter-Based Resources (IBR) & Grid-Forming Control',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Understand low short-circuit ratio (SCR) weak grids, grid-following vs grid-forming inverters, and synthetic inertia.',
          whyItMatters: 'As coal plants retire, protection and stability engineers must adapt to inverter-dominated grids.',
          prerequisites: ['psys-stability', 'psys-power-quality'],
          skills: ['Grid-Forming Inverters', 'Short-Circuit Ratio', 'IBR Protection'],
          concepts: ['Grid-following PLL vs grid-forming', 'Weak-grid SCR issues', 'Fault ride-through (FRT)'],
          resources: [
            { title: 'NREL Grid Integration Research', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Analyze how negative-sequence current injection differs between synchronous generators and IBRs']
        },
        {
          id: 'psys-energy-markets',
          title: 'Electricity Markets, Economic Dispatch & Ancillary Services',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Understand merit-order economic dispatch, Locational Marginal Pricing (LMP), spinning reserves, and India’s IEX day-ahead/real-time markets.',
          whyItMatters: 'Grid operators and energy traders balance reliability with generation cost every 15-minute block.',
          prerequisites: ['psys-loadflow'],
          skills: ['Economic Dispatch', 'Energy Markets', 'Unit Commitment'],
          concepts: ['Incremental fuel cost & merit order', 'Congestion & LMP', '15-minute DSM & ancillary reserves'],
          resources: [
            { title: 'CEA India Grid Regulations', type: 'documentation', url: 'https://cea.nic.in/' }
          ],
          practiceIdeas: ['Solve a 3-generator economic dispatch problem with generation limits in Python']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Per-Unit & Fault-Current Calculator for Multi-Voltage Substations',
      difficulty: 'easy',
      description: 'Build a Python tool that converts transformer/line/generator ratings to a common MVA base and computes 3-phase and SLG fault currents at every bus.',
      whyBuildIt: 'Solidifies per-unit normalization and symmetrical components—core topics in both GATE and utility interviews.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Symmetrical Components'],
      skillsLearned: ['Per-Unit Modeling', 'Sequence Networks', 'Fault Calculations'],
      features: ['Multi-voltage base conversion', 'Positive/negative/zero sequence Y-bus', '3-phase & SLG fault MVA', 'Breaker rating check'],
      developmentSteps: [
        'Define JSON/dict input schema for generators, transformers (with vector groups), and lines',
        'Convert all impedances to a common 100 MVA system base',
        'Construct Z_bus_1, Z_bus_2, and Z_bus_0 sequence impedance matrices',
        'Compute 3-phase and single-line-to-ground fault currents at each bus',
        'Compare computed fault kA against standard breaker interrupting ratings',
        'Validate against a textbook 3-bus solved example'
      ],
      relatedTopicIds: ['psys-3phase-pu', 'psys-faults']
    },
    {
      title: 'IDMT Overcurrent Relay Time-Current Curve (TCC) Coordinator',
      difficulty: 'easy',
      description: 'Create an interactive Python/Matplotlib script that plots IEC standard/very/extremely inverse relay curves and verifies 0.3s grading margins across feeders.',
      whyBuildIt: 'Protection coordination is one of the most practical day-to-day skills for EEE power engineers.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'Matplotlib', 'IEC 60255'],
      skillsLearned: ['IDMT Curves', 'Relay Grading', 'Selectivity'],
      features: ['IEC SI, VI, EI curve equations', 'Automated TMS solver for grading margin', 'Log-log TCC visualization', 'Pickup vs max load check'],
      developmentSteps: [
        'Implement IEC 60255 standard inverse, very inverse, and extremely inverse trip-time formulas',
        'Accept downstream-to-upstream max fault currents and pickup settings',
        'Solve Time Multiplier Settings (TMS) ensuring >= 0.3s CTI at max fault current',
        'Plot log-log Time-Current Curves with transformer damage curve overlay',
        'Highlight any coordination overlap or pickup violation automatically',
        'Export coordination table for 3 series feeders'
      ],
      relatedTopicIds: ['psys-relays', 'psys-ct-pt-breakers']
    },
    {
      title: 'IEEE 14-Bus Load Flow & N-1 Contingency Analyzer in pandapower',
      difficulty: 'medium',
      description: 'Model the IEEE 14-bus network in Python pandapower, run Newton-Raphson AC power flow, screen all single-line N-1 outages, and size capacitor banks to fix undervoltage.',
      whyBuildIt: 'Demonstrates industry-standard grid planning and contingency screening.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'pandapower', 'Newton-Raphson'],
      skillsLearned: ['AC Power Flow', 'N-1 Contingency', 'Reactive Compensation'],
      features: ['AC Newton-Raphson solver', 'Automated N-1 outage loop', 'Thermal & 0.95–1.05 pu voltage violation report', 'Shunt capacitor sizing'],
      developmentSteps: [
        'Load the IEEE 14-bus network in pandapower and run base-case AC power flow',
        'Log bus voltages, line loading percentages, and total MW losses',
        'Iterate through every line/transformer outage to perform N-1 contingency screening',
        'Flag buses dropping below 0.95 pu or lines exceeding 100% thermal rating',
        'Place shunt capacitor banks at weak buses and verify voltage recovery',
        'Generate a clean CSV/HTML planning report'
      ],
      relatedTopicIds: ['psys-loadflow', 'psys-simulation-tools']
    },
    {
      title: '132/33 kV Substation Earthing Grid & Distance Relay Study',
      difficulty: 'medium',
      description: 'Design an IEEE 80 substation earthing grid (mesh/step/touch potentials) alongside 3-zone Mho distance relay reach calculations for a 132 kV transmission line.',
      whyBuildIt: 'Combines substation safety engineering and transmission line protection.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'IEEE 80', 'Distance Protection'],
      skillsLearned: ['Earthing Grid Design', 'Step & Touch Voltage', '3-Zone Distance Reach'],
      features: ['IEEE 80 GPR, Em, and Es calculations', 'Soil resistivity & crushed-rock surface factor', 'Zone 1/2/3 impedance reach table', 'R-X plane Mho circle plot'],
      developmentSteps: [
        'Implement IEEE Std 80 tolerable step/touch voltage formulas for 50 kg / 70 kg body weight',
        'Compute mesh and step potentials for a 132/33 kV grid layout with ground rods',
        'Iterate conductor spacing until Em < Etouch and Es < Estep',
        'Calculate Zone 1 (80%), Zone 2 (120%), and Zone 3 reach impedances for a 132 kV line',
        'Plot Mho circles and load-encroachment region on the R-X impedance plane',
        'Document design inputs and safety margins'
      ],
      relatedTopicIds: ['psys-substation', 'psys-relays']
    },
    {
      title: 'Harmonic Audit & Optimal Power Flow (OPF) with Renewable Integration',
      difficulty: 'hard',
      description: 'Simulate high solar/wind penetration on a distribution feeder—running IEEE 519 harmonic FFT analysis, passive filter sizing, and AC-OPF dispatch with voltage constraints.',
      whyBuildIt: 'A flagship modern power-systems project addressing grid-code compliance and renewable hosting capacity.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'pandapower', 'SciPy FFT', 'IEEE 519'],
      skillsLearned: ['Harmonic Analysis', 'AC-OPF', 'Hosting Capacity'],
      features: ['Non-linear inverter FFT & THD calculation', 'Single-tuned harmonic filter sizing', 'Hosting capacity curve vs bus voltage', 'AC-OPF cost & loss minimization'],
      developmentSteps: [
        'Synthesize a distorted current waveform with 5th, 7th, 11th harmonics and compute THD/TDD via FFT',
        'Check compliance against IEEE 519 limits and size a tuned LC passive harmonic filter',
        'Model a 33 kV distribution feeder in pandapower with growing PV injection',
        'Determine maximum solar hosting capacity before overvoltage (>1.05 pu) occurs',
        'Run AC-OPF with reactive power (Volt-VAR) support from smart inverters',
        'Publish hosting-capacity and loss-reduction comparison charts'
      ],
      relatedTopicIds: ['psys-power-quality', 'psys-simulation-tools', 'psys-ibr-integration']
    }
  ],
  interviewPreparation: [
    'Why do we use the per-unit system in power system studies?',
    'Compare Gauss-Seidel, Newton-Raphson, and Fast Decoupled load flow in terms of convergence and memory.',
    'Explain why a single-line-to-ground fault can sometimes produce higher fault current than a 3-phase fault.',
    'Why must a CT secondary never be open-circuited while primary current is flowing?',
    'Explain Zones 1, 2, and 3 of a distance relay and why Zone 1 is set to ~80% of the line.',
    'What is the Ferranti effect, and how do shunt reactors mitigate it on long EHV lines?',
    'Explain step potential and touch potential in substation earthing design.'
  ],
  recommendedResources: [
    { title: 'NPTEL Power Systems & Protection Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'pandapower Open-Source Power System Tool', type: 'documentation', url: 'https://www.pandapower.org/' },
    { title: 'Central Electricity Authority (India) Regulations', type: 'documentation', url: 'https://cea.nic.in/' },
    { title: 'MIT OCW Electric Power Systems', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
