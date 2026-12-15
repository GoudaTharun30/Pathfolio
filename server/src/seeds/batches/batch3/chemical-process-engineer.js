module.exports = {
  slug: 'chemical-process-engineer',
  title: 'Chemical & Process Engineer',
  category: 'Chemical & Process',
  branches: ['Chemical'],
  description: 'Design, simulate, scale up, and safely operate chemical, petrochemical, specialty-chemical, and bioprocess plants using mass/energy balances, DWSIM/Aspen, P&IDs, and HAZOP.',
  requiredSkills: [
    'Material & Energy Balances',
    'Chemical Engineering Thermodynamics (VLE)',
    'Fluid Flow, Pumps & Piping Hydraulics',
    'Heat Exchanger & Distillation Design',
    'Chemical Reaction Engineering (CSTR/PFR)',
    'Process Simulation (DWSIM / Aspen Plus)',
    'PFDs, P&IDs & Process Control',
    'Process Safety (HAZOP / LOPA / Relief)'
  ],
  tags: ['hardware', 'math-heavy', 'field-work', 'safety-critical', 'process'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Process Design Engineer',
      'Production / Plant Operations Engineer',
      'Process Safety & HAZOP Engineer',
      'Process Simulation & Scale-Up Engineer'
    ],
    certifications: [
      'NPTEL Chemical Process Design & Safety',
      'DWSIM / Aspen Plus Process Simulation Training',
      'NEBOSH / CCPS Process Safety Fundamentals'
    ],
    typicalEmployers: [
      'Refining, Petrochemicals & Chemicals (Reliance Industries, ONGC, IOCL, BPCL, Tata Chemicals, UPL, SRF)',
      'EPC & Process Licensors (Technip Energies, Toyo Engineering, Worley, L&T Hydrocarbon, Honeywell UOP)',
      'FMCG, Pharma & Specialty Materials (Dr. Reddy’s, Cipla, Asian Paints, Unilever, BASF)'
    ],
    entryRoute: 'Rock-solid mass/energy balances, VLE thermodynamics, and unit operations; build DWSIM flowsheets, shell-and-tube heat exchanger sizing, and Python reactor/distillation tools.',
    futureOutlook: 'Specialty chemicals, green hydrogen/ammonia, battery-grade precursor refining, and sustainable aviation fuels (SAF) are driving strong demand for Indian chemical engineers.'
  },
  levels: [
    {
      level: 1,
      title: 'Balances & Thermodynamics Foundations',
      description: 'Stoichiometry, recycle/purge balances, equations of state, and phase equilibria.',
      topics: [
        {
          id: 'chem-meb',
          title: 'Material & Energy Balances with Recycle, Bypass & Purge',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Solve steady-state and transient mass/energy balances across reactive multi-unit flowsheets including recycle loops and inert purge streams.',
          whyItMatters: 'Every plant design starts with closing mass and energy balances to size equipment and utility loads.',
          prerequisites: [],
          skills: ['Material Balances', 'Energy Balances', 'Recycle & Purge'],
          concepts: ['Degrees of freedom analysis', 'Extent of reaction & selectivity', 'Enthalpy of reaction & steam tables'],
          resources: [
            { title: 'NPTEL Material & Energy Balances', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Chemical Engineering', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Solve an ammonia synthesis loop mass balance with 20% single-pass conversion and inert argon purge in Python']
        },
        {
          id: 'chem-thermo-vle',
          title: 'Thermodynamics, Equations of State & Phase Equilibria (VLE)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Select Peng-Robinson/SRK vs NRTL/UNIQUAC models, compute bubble/dew points, flash calculations, and azeotropic behavior.',
          whyItMatters: 'Choosing the wrong thermodynamic package in Aspen/DWSIM produces completely wrong distillation column sizing.',
          prerequisites: [],
          skills: ['Thermodynamics', 'VLE / Azeotropes', 'Equations of State'],
          concepts: ['Peng-Robinson vs NRTL activity models', 'Rachford-Rice flash calculation', 'Azeotropes & pinch points'],
          resources: [
            { title: 'DWSIM Official Documentation', type: 'documentation', url: 'https://dwsim.org/wiki/' }
          ],
          practiceIdeas: ['Implement a Rachford-Rice isothermal flash solver in Python and generate a T-x-y diagram']
        }
      ]
    },
    {
      level: 2,
      title: 'Transport Phenomena & Unit Operations',
      description: 'Piping/pumps, shell-and-tube heat exchangers, and distillation/absorption.',
      topics: [
        {
          id: 'chem-piping-pumps',
          title: 'Process Piping Hydraulics, Pumps & Compressors',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Size process lines by velocity/erosion/delta-P criteria, compute NPSHa vs NPSHr, control valve Cv, and centrifugal vs positive-displacement pumps.',
          whyItMatters: 'Cavitation and two-phase flashing ruin pumps and cause severe plant downtime.',
          prerequisites: ['chem-meb'],
          skills: ['Piping Hydraulics', 'Pump Sizing & NPSH', 'Control Valve Cv'],
          concepts: ['Economic pipe velocity & Schedule 40/80', 'NPSHa margin & cavitation', 'Control valve authority & Cv'],
          resources: [
            { title: 'NPTEL Fluid Mechanics & Operations', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Build a centrifugal pump datasheet & NPSHa verification calculator for boiling-liquid suction']
        },
        {
          id: 'chem-heat-exchangers',
          title: 'Heat Exchanger Design (TEMA Shell-and-Tube & Pinch)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Apply LMTD/Ft correction, Kern/Bell-Delaware shell-side sizing, fouling factors, and Pinch Analysis heat-exchanger networks (HEN).',
          whyItMatters: 'Heat integration via Pinch Analysis cuts plant steam and cooling-water utility bills by 20–40%.',
          prerequisites: ['chem-meb', 'chem-thermo-vle'],
          skills: ['Heat Exchangers', 'TEMA Standards', 'Pinch Analysis'],
          concepts: ['LMTD & shell-pass Ft factor', 'Tube-side vs shell-side fluid placement', 'Composite curves & minimum utility pinch'],
          resources: [
            { title: 'NPTEL Heat Transfer Operations', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Size a 1-2 shell-and-tube heat exchanger (area, tube count, delta-P) using Kern method in Python']
        },
        {
          id: 'chem-distillation',
          title: 'Distillation, Absorption & Separation Processes',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design binary/multicomponent columns using McCabe-Thiele and Fenske-Underwood-Gilliland shortcuts, tray hydraulics (flooding/weeping), and packing.',
          whyItMatters: 'Distillation consumes ~40% of chemical plant thermal energy; proper reflux and tray design is critical.',
          prerequisites: ['chem-thermo-vle'],
          skills: ['Distillation', 'McCabe-Thiele', 'Column Hydraulics'],
          concepts: ['Minimum reflux (R_min) & FUG shortcut', 'Sieve/valve tray flooding & weeping', 'Packed column HETP & pressure drop'],
          resources: [
            { title: 'NPTEL Mass Transfer Operations', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Solve McCabe-Thiele stages and minimum reflux ratio for ethanol-water or benzene-toluene in Python']
        }
      ]
    },
    {
      level: 3,
      title: 'Reaction Engineering & Process Simulation',
      description: 'CSTR/PFR/PBR kinetics, thermal runaway, and DWSIM/Aspen flowsheeting.',
      topics: [
        {
          id: 'chem-cre-reactors',
          title: 'Chemical Reaction Engineering (CSTR, PFR, Packed Bed)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Size isothermal and non-isothermal CSTR, PFR, and catalytic packed-bed reactors; analyze selectivity for series/parallel reactions and runaway.',
          whyItMatters: 'Reactor selectivity determines downstream separation cost and raw-material yield.',
          prerequisites: ['chem-meb', 'chem-thermo-vle'],
          skills: ['Reactor Design', 'CSTR / PFR', 'Reaction Kinetics'],
          concepts: ['Levenspiel plots & CSTR vs PFR volume', 'Multiple reactions selectivity', 'Adiabatic temperature rise & hotspot'],
          resources: [
            { title: 'NPTEL Chemical Reaction Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Simulate a non-isothermal exothermic CSTR in Python showing ignition/extinction hysteresis']
        },
        {
          id: 'chem-simulation',
          title: 'Flowsheet Simulation (DWSIM / Aspen Plus)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Build converged steady-state flowsheets with reactors, columns, heat integration, recycle tear streams, and sensitivity blocks in DWSIM.',
          whyItMatters: 'Process simulation is the daily engineering environment of EPC and R&D process engineers.',
          prerequisites: ['chem-thermo-vle', 'chem-distillation', 'chem-cre-reactors'],
          skills: ['DWSIM', 'Flowsheeting', 'Recycle Convergence'],
          concepts: ['Property package selection', 'Tear-stream Wegstein convergence', 'Sensitivity & optimization studies'],
          resources: [
            { title: 'DWSIM Process Simulator Docs', type: 'documentation', url: 'https://dwsim.org/wiki/' }
          ],
          practiceIdeas: ['Simulate a methanol/ethyl acetate or cumene process flowsheet in open-source DWSIM']
        }
      ]
    },
    {
      level: 4,
      title: 'P&IDs, Process Control & Instrumentation',
      description: 'Reading/drafting P&IDs, regulatory PID loops, and ratio/cascade control.',
      topics: [
        {
          id: 'chem-pfd-pid',
          title: 'PFDs, P&IDs & ISA-5.1 Instrumentation Symbols',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Read and draft Process Flow Diagrams and Piping & Instrumentation Diagrams showing line numbers, valve fail-safe (FO/FC), and interlocks.',
          whyItMatters: 'The P&ID is the master legal and engineering contract of a chemical plant.',
          prerequisites: ['chem-piping-pumps', 'chem-heat-exchangers'],
          skills: ['P&IDs', 'PFDs', 'ISA-5.1'],
          concepts: ['ISA-5.1 tag numbering (FIC, TIC, PSV)', 'Fail-open vs fail-closed control valves', 'Isolation, drains & vents'],
          resources: [
            { title: 'NPTEL Process Equipment Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Draft a complete P&ID for a jacketed exothermic batch reactor with cooling control and PSV']
        },
        {
          id: 'chem-process-control',
          title: 'Process Dynamics & Control (PID, Cascade & Feedforward)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Tune FOPDT PID loops (IMC/Ziegler-Nichols), design cascade temperature-to-jacket loops, ratio control, and anti-windup.',
          whyItMatters: 'Poorly tuned loops cause off-spec product, oscillations, and alarm floods in DCS control rooms.',
          prerequisites: ['chem-cre-reactors', 'chem-pfd-pid'],
          skills: ['Process Control', 'PID Tuning', 'Cascade Control'],
          concepts: ['FOPDT gain, time constant & dead time', 'IMC PID tuning rules', 'Cascade & feedforward control'],
          resources: [
            { title: 'MIT OCW Process Dynamics & Control', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Simulate a cascade reactor-jacket PID temperature controller in Python against a cooling-water upset']
        }
      ]
    },
    {
      level: 5,
      title: 'Process Safety, Relief & Plant Economics',
      description: 'HAZOP, LOPA, relief valve sizing (API 520), and CAPEX/OPEX.',
      topics: [
        {
          id: 'chem-hazop-lopa',
          title: 'Process Safety Management: HAZOP, LOPA & SIL',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Lead HAZOP guideword studies (More/Less/No/Reverse), Layer of Protection Analysis (LOPA), and Safety Instrumented System (SIS) SIL targets.',
          whyItMatters: 'Chemical engineers carry direct responsibility for preventing toxic releases, fires, and runaway explosions.',
          prerequisites: ['chem-pfd-pid'],
          skills: ['HAZOP', 'LOPA', 'Process Safety'],
          concepts: ['HAZOP node & guidewords', 'Independent Protection Layers (IPLs)', 'SIS SIF & SIL 1/2/3'],
          resources: [
            { title: 'AIChE CCPS Process Safety', type: 'documentation', url: 'https://www.aiche.org/ccps' }
          ],
          practiceIdeas: ['Conduct a 6-guideword HAZOP worksheet for a distillation column reboiler & reflux drum node']
        },
        {
          id: 'chem-relief-psv',
          title: 'Pressure Relief Systems & Flare Sizing (API 520 / 521)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Identify governing relief scenarios (blocked outlet, fire case, cooling failure) and size Pressure Safety Valves (PSVs) and rupture discs.',
          whyItMatters: 'PSVs are the final mechanical barrier protecting vessels from overpressure rupture.',
          prerequisites: ['chem-piping-pumps', 'chem-hazop-lopa'],
          skills: ['API 520 / 521', 'PSV Sizing', 'Overpressure Protection'],
          concepts: ['Blocked outlet vs external fire case', 'API 520 orifice area sizing', '3% inlet pressure drop rule'],
          resources: [
            { title: 'AIChE Process Safety Resources', type: 'documentation', url: 'https://www.aiche.org/' }
          ],
          practiceIdeas: ['Calculate required PSV orifice letter (D..T) for a blocked-outlet vapor vessel per API 520']
        },
        {
          id: 'chem-economics',
          title: 'Plant Economics, CAPEX/OPEX & Scale-Up',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Estimate equipment cost via Six-Tenths Rule and Lang factors, compute NPV/IRR/Payback, and navigate lab-to-pilot-to-plant scale-up.',
          whyItMatters: 'Technical feasibility means nothing if raw-material and utility OPEX make the process uncompetitive.',
          prerequisites: ['chem-simulation'],
          skills: ['Plant Economics', 'CAPEX / OPEX', 'Scale-Up'],
          concepts: ['CEPCI cost indexing & Lang factor', 'Raw material & utility OPEX', 'Geometric vs thermal/mixing scale-up'],
          resources: [
            { title: 'NPTEL Plant Design & Economics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Estimate Lang-factored FCI, annual OPEX, and IRR for a 20,000 TPA specialty chemical plant']
        }
      ]
    },
    {
      level: 6,
      title: 'Sustainability & Bioprocesses',
      description: 'Carbon capture/electrification and pharmaceutical/bioprocess scale-up.',
      topics: [
        {
          id: 'chem-decarbonization',
          title: 'Green Chemical Engineering, CCUS & Process Intensification',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Explore amine CO2 capture, heat-pump/MVR distillation, membrane separations, and continuous flow chemistry.',
          whyItMatters: 'Refineries and chemical majors are actively retrofitting plants for energy efficiency and carbon capture.',
          prerequisites: ['chem-heat-exchangers', 'chem-distillation'],
          skills: ['Process Intensification', 'CCUS', 'Green Chemistry'],
          concepts: ['Dividing-wall & MVR distillation', 'Amine CO2 absorption-stripping', 'Continuous microreactors'],
          resources: [
            { title: 'AIChE Sustainability Resources', type: 'documentation', url: 'https://www.aiche.org/' }
          ],
          practiceIdeas: ['Compare reboiler steam duty of conventional distillation vs Mechanical Vapor Recompression (MVR)']
        },
        {
          id: 'chem-pharma-gmp',
          title: 'Batch Pharma, Bioprocesses & cGMP Basics',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Understand batch reactor cycle times, crystallization, drying, clean-in-place (CIP), and cGMP validation in API/pharma plants.',
          whyItMatters: 'India is a global API and pharma manufacturing hub hiring many chemical engineers.',
          prerequisites: ['chem-cre-reactors'],
          skills: ['Batch Pharma', 'cGMP', 'Bioreactors'],
          concepts: ['kLa oxygen transfer in bioreactors', 'Batch cycle & bottlenecking', 'cGMP & cleanroom utilities'],
          resources: [
            { title: 'NPTEL Bioprocess Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Create a batch Gantt chart for a 3-step API synthesis + crystallization + centrifuge cycle']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Rachford-Rice Multicomponent Flash & T-x-y VLE Solver',
      difficulty: 'easy',
      description: 'Build a Python thermodynamics tool solving multicomponent isothermal flash separation and plotting non-ideal NRTL/Wilson T-x-y binary phase diagrams.',
      whyBuildIt: 'Establishes numerical VLE skills underlying every separator and distillation column.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'SciPy'],
      skillsLearned: ['Flash Calculations', 'Activity Coefficients', 'Phase Equilibria'],
      features: ['Antoine vapor pressure database', 'Bubble-P / Dew-P & Rachford-Rice solver', 'Ideal vs non-ideal azeotrope detection', 'T-x-y & x-y equilibrium plots'],
      developmentSteps: [
        'Store Antoine constants and Wilson/NRTL interaction parameters for a binary pair',
        'Implement bubble-point and dew-point temperature solvers',
        'Implement Newton-Raphson Rachford-Rice solver for vapor fraction V/F',
        'Generate T-x-y and x-y equilibrium curves at 1 atm',
        'Identify azeotrope composition if x = y crosses the 45° diagonal',
        'Validate flash split against textbook examples'
      ],
      relatedTopicIds: ['chem-thermo-vle']
    },
    {
      title: 'McCabe-Thiele Distillation & Column Hydraulic Sizer',
      difficulty: 'easy',
      description: 'Write a Python script computing minimum reflux, theoretical stages, feed tray location, and column diameter (flooding limit) for binary distillation.',
      whyBuildIt: 'Combines graphical/numerical stage calculation with real mechanical tray sizing.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['McCabe-Thiele', 'Reflux Optimization', 'Tray Flooding'],
      features: ['q-line feed quality handling', 'R_min & 1.3*R_min stage stepping', 'Optimal feed stage selection', 'Souders-Brown flooding diameter'],
      developmentSteps: [
        'Accept feed composition z_F, thermal condition q, distillate x_D, and bottoms x_W',
        'Compute pinch point and minimum reflux ratio R_min',
        'Step off rectifying and stripping stages at R = 1.3 * R_min',
        'Plot McCabe-Thiele staircase diagram with operating lines and q-line',
        'Apply Souders-Brown correlation to size column diameter at 80% flood',
        'Compute reboiler and condenser duties'
      ],
      relatedTopicIds: ['chem-distillation', 'chem-thermo-vle']
    },
    {
      title: 'Shell-and-Tube Heat Exchanger Design & Pinch Utility Analyzer',
      difficulty: 'medium',
      description: 'Implement Kern-method TEMA 1-2 shell-and-tube heat exchanger sizing alongside a Pinch Analysis Problem Table solver for a 4-stream process.',
      whyBuildIt: 'Demonstrates thermal design and plant-wide energy integration—highly valued by EPCs.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['TEMA Heat Exchangers', 'Pinch Analysis', 'Pressure Drop Tradeoff'],
      features: ['LMTD & Ft correction calculation', 'Tube-side & shell-side h and delta-P', 'Pinch temperature & Q_Hmin/Q_Cmin', 'Grand Composite Curve plot'],
      developmentSteps: [
        'Implement Pinch Problem Table algorithm for 4 hot/cold streams with delta_T_min = 10°C',
        'Plot Hot/Cold Composite Curves and Grand Composite Curve',
        'Select one process-to-process exchanger match above the pinch',
        'Size a 1-2 TEMA shell-and-tube exchanger iteratively for tube count, baffle spacing, and U',
        'Verify both tube-side and shell-side pressure drops are within 0.5 bar',
        'Report area margin (15% overdesign) and annual steam savings'
      ],
      relatedTopicIds: ['chem-heat-exchangers', 'chem-meb']
    },
    {
      title: 'Non-Isothermal Exothermic CSTR Runaway & Cascade PID Simulator',
      difficulty: 'medium',
      description: 'Simulate a jacketed exothermic CSTR in Python showing steady-state multiplicity, thermal runaway, and stabilization via a cascade reactor-to-jacket PID controller.',
      whyBuildIt: 'Unites reaction engineering, process dynamics, and process safety.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'SciPy ODE', 'Control Systems'],
      skillsLearned: ['Non-Isothermal CSTR', 'Thermal Runaway', 'Cascade PID Control'],
      features: ['Arrhenius kinetics & energy balance ODE', 'Heat-generation vs removal curve', 'Open-loop runaway demonstration', 'Cascade PID disturbance rejection'],
      developmentSteps: [
        'Formulate coupled species and energy balance ODEs for a first-order exothermic CSTR',
        'Plot van Heerden heat-generation vs heat-removal curves to locate unstable middle steady state',
        'Simulate an open-loop feed-temperature disturbance triggering thermal runaway',
        'Implement a cascade PID controller (master reactor T -> slave jacket coolant flow)',
        'Tune PID parameters and test against +/-10% feed concentration disturbances',
        'Verify reactor stays below maximum safe temperature limit'
      ],
      relatedTopicIds: ['chem-cre-reactors', 'chem-process-control']
    },
    {
      title: 'DWSIM Process Flowsheet, P&ID, HAZOP & PSV Relief Package',
      difficulty: 'hard',
      description: 'Build a complete process design package in DWSIM (e.g., Ethyl Acetate or Methanol plant) including converged flowsheet, heat/material balance table, P&ID, HAZOP, and API 520 PSV sizing.',
      whyBuildIt: 'Replicates an authentic EPC Process Design Package (PDP) from simulation to safety.',
      estimatedTime: '3-4 weeks',
      technologies: ['DWSIM', 'Python', 'API 520', 'HAZOP / ISA-5.1'],
      skillsLearned: ['Flowsheet Convergence', 'P&ID Drafting', 'HAZOP & PSV Sizing'],
      features: ['Converged DWSIM flowsheet with recycle', 'Stream table (T, P, flow, vapor frac)', 'ISA-5.1 P&ID of reactor + column', '6-guideword HAZOP & PSV orifice sizing'],
      developmentSteps: [
        'Select thermodynamic package (e.g. NRTL) and converge reactor + distillation + recycle in DWSIM',
        'Export complete Heat & Material Balance (HMB) stream table',
        'Draft an ISA-5.1 P&ID for the reactor/column section with control loops and isolation valves',
        'Conduct a HAZOP study on 2 nodes covering High Flow, No Flow, High Temp, and Blocked Outlet',
        'Size the governing Pressure Safety Valve (PSV) orifice area per API 520',
        'Estimate equipment CAPEX and annual utility OPEX'
      ],
      relatedTopicIds: ['chem-simulation', 'chem-pfd-pid', 'chem-hazop-lopa', 'chem-relief-psv', 'chem-economics']
    }
  ],
  interviewPreparation: [
    'When would you choose NRTL/UNIQUAC over Peng-Robinson in a process simulator?',
    'Explain NPSHa vs NPSHr — what happens to a centrifugal pump when NPSHa < NPSHr?',
    'In a shell-and-tube heat exchanger, how do you decide which fluid goes on the tube side vs shell side?',
    'Why does increasing distillation reflux ratio reduce the number of trays but increase reboiler duty?',
    'Compare CSTR vs PFR for a positive-order reaction — which requires less volume and why?',
    'Walk through a HAZOP study using guidewords for a centrifugal pump or heat exchanger.',
    'What is the difference between a Relief Valve (liquid), Safety Valve (gas), and Rupture Disc?'
  ],
  recommendedResources: [
    { title: 'DWSIM Open-Source Process Simulator', type: 'documentation', url: 'https://dwsim.org/wiki/' },
    { title: 'NPTEL Chemical Engineering Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'AIChE Center for Chemical Process Safety (CCPS)', type: 'documentation', url: 'https://www.aiche.org/ccps' },
    { title: 'MIT OCW Chemical Engineering', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
