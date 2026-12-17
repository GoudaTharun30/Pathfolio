module.exports = {
  slug: 'manufacturing-quality-engineer',
  title: 'Manufacturing & Quality Engineer (Lean, Six Sigma & Industry 4.0)',
  category: 'Manufacturing & Automotive',
  branches: ['Mechanical', 'Chemical', 'EEE'],
  description: 'Optimize factory throughput, product quality, and operational excellence using Lean manufacturing, Six Sigma DMAIC, SPC, GD&T, FMEA, ISO 9001/IATF 16949, and Industry 4.0 IIoT.',
  requiredSkills: [
    'Lean Manufacturing (5S, VSM, Kaizen, Kanban)',
    'Six Sigma DMAIC & Root Cause Analysis',
    'Statistical Process Control (SPC & Cp/Cpk)',
    'GD&T (ASME Y14.5) & Metrology',
    'PFMEA, Control Plans & APQP/PPAP',
    'ISO 9001 & IATF 16949 Quality Systems',
    'CNC / Sheet Metal / Injection Molding Processes',
    'Industry 4.0 (OEE, MES, IIoT Analytics)'
  ],
  tags: ['hardware', 'management', 'field-work', 'quality', 'manufacturing'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Quality Assurance / Quality Control Engineer',
      'Manufacturing & Process Engineer',
      'Lean / Continuous Improvement (CI) Engineer',
      'Supplier Quality Engineer (SQE)'
    ],
    certifications: [
      'ASQ / KPMG Lean Six Sigma Green Belt',
      'ISO 9001:2015 / IATF 16949 Internal Auditor',
      'NPTEL Manufacturing Systems & Quality Engineering'
    ],
    typicalEmployers: [
      'Automotive & EV Manufacturers (Tata Motors, Maruti Suzuki, Mahindra, Hyundai, Bajaj, Ather)',
      'Industrial & FMCG Giants (Larsen & Toubro, Bosch, ITC, Hindustan Unilever, Bharat Forge)',
      'Electronics & EMS Leaders (Foxconn, Dixon Technologies, Tata Electronics, ABB)'
    ],
    entryRoute: 'Strong grasp of manufacturing processes, SPC/Cp/Cpk, GD&T, and 7 QC tools; complete a Six Sigma Green Belt or plant-data OEE/SPC Python/Excel analysis project.',
    futureOutlook: 'India’s manufacturing expansion (automotive, electronics assembly, defence, semiconductors) requires engineers who combine shop-floor Lean discipline with data-driven SPC and IIoT.'
  },
  levels: [
    {
      level: 1,
      title: 'Manufacturing Processes & Shop-Floor Metrology',
      description: 'Machining, forming, molding, GD&T, and precision measurement.',
      topics: [
        {
          id: 'mfg-processes',
          title: 'Core Manufacturing Processes (CNC, Casting, Forming, Molding)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Understand DFM tradeoffs, cycle time drivers, surface finish (Ra), and defect modes across CNC turning/milling, sheet metal stamping, die casting, and injection molding.',
          whyItMatters: 'You cannot improve yield or diagnose scrap without knowing the physical process limits.',
          prerequisites: [],
          skills: ['CNC Machining', 'Sheet Metal & Casting', 'Injection Molding'],
          concepts: ['Machining feeds/speeds & tool wear', 'Draft angles & parting lines', 'DFM tolerance vs cost curve'],
          resources: [
            { title: 'NPTEL Manufacturing Processes', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Manufacturing Systems', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Analyze 5 common injection-molding defects (sink marks, flash, warpage) and map root process parameters']
        },
        {
          id: 'mfg-gdt-metrology',
          title: 'GD&T (ASME Y14.5) & Precision Metrology / MSA',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Interpret datums, flatness, perpendicularity, true position, MMC/LMC bonus tolerances, CMM inspection, and Gauge R&R (MSA).',
          whyItMatters: 'If your measurement gauge has 30% variation (poor Gauge R&R), you cannot tell good parts from bad.',
          prerequisites: [],
          skills: ['GD&T (ASME Y14.5)', 'Metrology', 'Gauge R&R (MSA)'],
          concepts: ['3-2-1 datum reference frames', 'True position & MMC bonus tolerance', 'Gauge R&R repeatability vs reproducibility'],
          resources: [
            { title: 'ASME Y14.5 Standards Portal', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Compute %GRR (ANOVA method) on a 10-part × 3-operator × 2-trial measurement dataset in Python/Excel']
        }
      ]
    },
    {
      level: 2,
      title: 'Lean Manufacturing & Production Systems',
      description: 'Waste elimination, Value Stream Mapping, Takt time, Kanban, and SMED.',
      topics: [
        {
          id: 'mfg-lean-vsm',
          title: 'Lean Principles, 8 Wastes & Value Stream Mapping (VSM)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Map current-state vs future-state Value Streams, compute Takt time, line balancing efficiency, and eliminate TIMWOODS wastes.',
          whyItMatters: 'VSM exposes hidden inventory bottlenecks and waiting time that local machine speedups miss.',
          prerequisites: ['mfg-processes'],
          skills: ['Lean Manufacturing', 'Value Stream Mapping', 'Takt Time'],
          concepts: ['Takt time vs cycle time', 'Current-state vs future-state VSM', 'Bottleneck & Theory of Constraints'],
          resources: [
            { title: 'MIT OCW Lean Enterprise', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Balance a 5-station assembly line for a 45-second Takt time and compute line efficiency']
        },
        {
          id: 'mfg-kanban-smed',
          title: 'Pull Systems (Kanban), Poka-Yoke, 5S & SMED',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Design two-bin/Kanban pull loops, mistake-proofing (Poka-Yoke) fixtures, and Single-Minute Exchange of Die (SMED) changeover reduction.',
          whyItMatters: 'Fast changeovers and mistake-proofed fixtures let factories run small batches with zero defects.',
          prerequisites: ['mfg-lean-vsm'],
          skills: ['Kanban', 'Poka-Yoke', 'SMED'],
          concepts: ['Internal vs external changeover (SMED)', 'Kanban card sizing formula', 'Zero-defect Poka-Yoke sensors'],
          resources: [
            { title: 'NPTEL Operations & Supply Chain', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Separate internal vs external steps for a 40-minute press changeover to cut downtime by 50%']
        }
      ]
    },
    {
      level: 3,
      title: 'Statistical Process Control (SPC) & Six Sigma',
      description: 'Control charts, process capability, DMAIC, and Design of Experiments.',
      topics: [
        {
          id: 'mfg-spc',
          title: 'SPC Control Charts (Xbar-R, p/c) & Process Capability (Cp/Cpk)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Construct Xbar-R, I-MR, and p/u charts, apply Western Electric / Nelson run rules, and compute Cp, Cpk, Pp, Ppk and Sigma level.',
          whyItMatters: 'SPC separates random common-cause noise from actionable special-cause drift before scrap occurs.',
          prerequisites: ['mfg-gdt-metrology'],
          skills: ['SPC', 'Cp / Cpk', 'Control Charts'],
          concepts: ['Common vs special cause variation', 'Xbar-R vs I-MR chart selection', 'Cp (potential) vs Cpk (centered) capability'],
          resources: [
            { title: 'NIST Engineering Statistics Handbook', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }
          ],
          practiceIdeas: ['Plot an Xbar-R chart and compute Cpk for 25 subgroups of shaft diameters in Python']
        },
        {
          id: 'mfg-six-sigma',
          title: 'Six Sigma DMAIC, 7 QC Tools & 8D Problem Solving',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Lead structured DMAIC and 8D investigations using Pareto, Ishikawa Fishbone, 5-Why, hypothesis tests (t-test, ANOVA), and containment.',
          whyItMatters: 'Automotive and OEM customers demand formal 8D root-cause reports for every field or line defect.',
          prerequisites: ['mfg-spc'],
          skills: ['Six Sigma DMAIC', '8D Problem Solving', 'ANOVA / Hypothesis Testing'],
          concepts: ['DMAIC phase gates', '7 Basic QC Tools', '8D containment vs systemic corrective action'],
          resources: [
            { title: 'NIST Statistical Methods', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }
          ],
          practiceIdeas: ['Write a complete 8D report for a simulated weld-porosity customer complaint with ANOVA verification']
        },
        {
          id: 'mfg-doe',
          title: 'Design of Experiments (Factorial & Taguchi DoE)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Plan 2^k full/fractional factorial experiments, analyze main effects and interactions, and optimize robust process windows.',
          whyItMatters: 'Changing one factor at a time (OFAT) misses interaction effects and wastes expensive machine time.',
          prerequisites: ['mfg-six-sigma'],
          skills: ['DoE', 'Factorial Experiments', 'Taguchi'],
          concepts: ['Full vs fractional 2^k factorial', 'Main effects & interaction plots', 'Signal-to-noise robustness'],
          resources: [
            { title: 'NIST Design of Experiments', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/pri/pri.htm' }
          ],
          practiceIdeas: ['Analyze a 2^3 factorial injection-molding experiment (Temp, Pressure, Hold Time) in Python']
        }
      ]
    },
    {
      level: 4,
      title: 'Quality Management Systems & Automotive Core Tools',
      description: 'ISO 9001, IATF 16949, APQP, PPAP, DFMEA/PFMEA, and Control Plans.',
      topics: [
        {
          id: 'mfg-fmea-apqp',
          title: 'APQP, PFMEA, Control Plans & PPAP',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Author Process Flow Diagrams, PFMEA (Severity, Occurrence, Detection & Action Priority), Control Plans, and Level-3 PPAP packages.',
          whyItMatters: 'Every Tier-1 automotive supplier must pass PPAP and PFMEA audits before shipping parts.',
          prerequisites: ['mfg-spc', 'mfg-gdt-metrology'],
          skills: ['PFMEA', 'APQP / PPAP', 'Control Plans'],
          concepts: ['AIAG-VDA FMEA Action Priority (AP)', 'Process Flow -> PFMEA -> Control Plan linkage', 'PPAP Level 3 elements'],
          resources: [
            { title: 'NIST Quality Systems Resources', type: 'documentation', url: 'https://www.nist.gov/' }
          ],
          practiceIdeas: ['Build a linked Process Flow -> PFMEA -> Control Plan for a CNC-turned EV motor shaft']
        },
        {
          id: 'mfg-iso-iatf',
          title: 'ISO 9001:2015, IATF 16949 & Internal Auditing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Understand PDCA process approach, risk-based thinking, non-conformance handling (CAPA), calibration traceability, and audit evidence.',
          whyItMatters: 'ISO/IATF certification is mandatory for supplying global OEMs.',
          prerequisites: ['mfg-fmea-apqp'],
          skills: ['ISO 9001', 'IATF 16949', 'CAPA & Auditing'],
          concepts: ['Clause structure & PDCA', 'Layered Process Audits (LPA)', 'CAPA effectiveness verification'],
          resources: [
            { title: 'ISO Standards Overview', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Draft a 10-point Layered Process Audit (LPA) checklist for an SMT or CNC cell']
        }
      ]
    },
    {
      level: 5,
      title: 'Reliability, Maintenance & Industry 4.0',
      description: 'OEE, TPM, Weibull reliability, and IIoT/MES analytics.',
      topics: [
        {
          id: 'mfg-oee-tpm',
          title: 'OEE, Total Productive Maintenance (TPM) & Six Big Losses',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Compute Availability × Performance × Quality (OEE), track MTBF/MTTR, and run autonomous/preventive maintenance.',
          whyItMatters: 'OEE is the universal plant-floor KPI connecting maintenance, speed losses, and first-pass yield.',
          prerequisites: ['mfg-lean-vsm'],
          skills: ['OEE', 'TPM', 'MTBF / MTTR'],
          concepts: ['Availability × Performance × Quality', 'Six Big Equipment Losses', 'MTBF & MTTR tracking'],
          resources: [
            { title: 'NPTEL Maintenance & Reliability', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Calculate shift OEE and Pareto the Six Big Losses from a 14-day CNC downtime log']
        },
        {
          id: 'mfg-industry4',
          title: 'Industry 4.0, IIoT Sensors, MES & Automated Inspection',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Connect PLC/OPC-UA machine telemetry into MES dashboards, apply automated vision inspection, and build predictive maintenance alerts.',
          whyItMatters: 'Modern smart factories combine Lean fundamentals with real-time digital traceability.',
          prerequisites: ['mfg-oee-tpm', 'mfg-spc'],
          skills: ['Industry 4.0', 'OPC-UA / MES', 'Predictive Maintenance'],
          concepts: ['Unit-level barcode/RFID traceability', 'OPC-UA / MQTT machine telemetry', 'Condition-based vibration/current monitoring'],
          resources: [
            { title: 'NIST Smart Manufacturing', type: 'documentation', url: 'https://www.nist.gov/' }
          ],
          practiceIdeas: ['Build a Python dashboard ingesting machine cycle logs to compute live OEE and SPC alerts']
        },
        {
          id: 'mfg-supplier-quality',
          title: 'Supplier Quality, AQL Sampling & Cost of Poor Quality',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Apply ANSI/ASQ Z1.4 AQL acceptance sampling plans, supplier scorecards, and Cost of Poor Quality (COPQ) tracking.',
          whyItMatters: 'Over 60% of finished-product defects originate in purchased components and raw materials.',
          prerequisites: ['mfg-iso-iatf'],
          skills: ['Supplier Quality', 'AQL Sampling', 'COPQ'],
          concepts: ['AQL normal/tightened/reduced inspection', 'Prevention/Appraisal/Failure costs', 'Supplier PPAP & SCAR'],
          resources: [
            { title: 'NIST Acceptance Sampling', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc2.htm' }
          ],
          practiceIdeas: ['Look up AQL 1.0 sample size and accept/reject numbers for a 2,000-unit incoming fastener lot']
        }
      ]
    },
    {
      level: 6,
      title: 'Simulation & Ergonomics',
      description: 'Discrete-event plant simulation and assembly ergonomics.',
      topics: [
        {
          id: 'mfg-discrete-sim',
          title: 'Discrete-Event Factory Simulation & Line Balancing',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Model stochastic machine breakdowns, WIP buffers, and AGV/operator routing using Python SimPy to test layout changes before capex.',
          whyItMatters: 'Simulating buffer sizes and breakdown variability prevents costly under-sized conveyors.',
          prerequisites: ['mfg-lean-vsm', 'mfg-oee-tpm'],
          skills: ['Discrete-Event Simulation', 'SimPy', 'Buffer Sizing'],
          concepts: ['Stochastic inter-arrival & MTTR', 'WIP buffer sizing (Little’s Law)', 'Throughput bottleneck analysis'],
          resources: [
            { title: 'SimPy Official Documentation', type: 'documentation', url: 'https://simpy.readthedocs.io/' }
          ],
          practiceIdeas: ['Simulate a 4-station serial line with random breakdowns in SimPy to size inter-station WIP buffers']
        },
        {
          id: 'mfg-safety-ergo',
          title: 'Shop-Floor Safety (LOTO / EHS) & Assembly Ergonomics',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Apply Lockout-Tagout (LOTO), machine guarding, and NIOSH/REBA ergonomics scoring for manual assembly stations.',
          whyItMatters: 'Zero-harm EHS compliance and ergonomic station design directly improve retention and quality.',
          prerequisites: ['mfg-processes'],
          skills: ['EHS & LOTO', 'Ergonomics', 'Workstation Design'],
          concepts: ['Lockout-Tagout (LOTO)', 'RULA / REBA ergonomic risk', 'Golden-zone reach & fixture height'],
          resources: [
            { title: 'ISO Safety & Ergonomics Overview', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Audit an assembly workstation layout for golden-zone reach and Poka-Yoke part presentation']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Automated SPC Control Chart & Cp/Cpk Capability Analyzer',
      difficulty: 'easy',
      description: 'Build a Python tool that ingests dimensional inspection CSVs, plots Xbar-R charts with Nelson run-rule violations, and computes Cp, Cpk, Pp, and Ppk.',
      whyBuildIt: 'Replaces manual spreadsheet work with a reproducible statistical quality tool.',
      estimatedTime: '1 week',
      technologies: ['Python', 'Pandas', 'SciPy', 'Matplotlib'],
      skillsLearned: ['SPC Control Charts', 'Nelson Rules', 'Process Capability'],
      features: ['Xbar and R chart limits (A2, D3, D4)', 'Automated Nelson rule 1–4 violation flags', 'Cp/Cpk & Sigma level calculation', 'Distribution histogram vs USL/LSL'],
      developmentSteps: [
        'Load subgroup measurement data (e.g. 25 subgroups × 5 parts) and spec limits USL/LSL',
        'Compute subgroup means, ranges, UCL/LCL using standard SPC constants',
        'Implement Nelson rules (point outside 3-sigma, 7+ trend, 8+ on one side)',
        'Calculate within-subgroup sigma_hat = R_bar / d2 and overall sigma for Cp/Cpk vs Pp/Ppk',
        'Plot Xbar-R chart and capability histogram highlighting out-of-control points',
        'Export a concise PDF/HTML quality summary'
      ],
      relatedTopicIds: ['mfg-spc', 'mfg-gdt-metrology']
    },
    {
      title: 'Gauge R&R (MSA) & ANOVA Measurement Capability Tool',
      difficulty: 'easy',
      description: 'Implement a two-way ANOVA Gauge R&R calculator in Python evaluating %SV, %Tolerance, and Number of Distinct Categories (ndc) for shop-floor gauges.',
      whyBuildIt: 'MSA is a mandatory PPAP element and a classic Quality Engineer interview topic.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'SciPy / Statsmodels'],
      skillsLearned: ['Measurement System Analysis', 'ANOVA', 'Gauge R&R'],
      features: ['Part × Operator two-way ANOVA', 'Repeatability vs Reproducibility split', '%GRR (<10%, 10–30%, >30%) verdict', 'Operator-by-part interaction plot'],
      developmentSteps: [
        'Structure measurement dataset for 10 parts × 3 operators × 3 trials',
        'Run two-way ANOVA decomposing variance into Part, Operator, Interaction, and Equipment',
        'Compute Repeatability, Reproducibility, Total GRR, and ndc',
        'Classify measurement system acceptability per AIAG MSA 4th edition thresholds',
        'Plot range chart by operator and average-by-part chart',
        'Recommend corrective action when Reproducibility dominates Repeatability'
      ],
      relatedTopicIds: ['mfg-gdt-metrology', 'mfg-six-sigma']
    },
    {
      title: 'Linked Process Flow -> PFMEA -> Control Plan & 8D Package',
      difficulty: 'medium',
      description: 'Create an end-to-end APQP quality package for a precision EV motor shaft (CNC turning + induction hardening + grinding) with AIAG-VDA PFMEA and 8D case study.',
      whyBuildIt: 'Directly mirrors what Automotive/EV Supplier Quality & Process Engineers produce daily.',
      estimatedTime: '2 weeks',
      technologies: ['AIAG-VDA PFMEA', 'Control Plan', '8D Methodology', 'GD&T'],
      skillsLearned: ['PFMEA Action Priority', 'Control Plan Linkage', '8D Root Cause'],
      features: ['10-step Process Flow Diagram', 'AIAG-VDA PFMEA with High/Med AP actions', 'Linked Control Plan with SPC/Poka-Yoke', 'Complete 8D report for concentricity defect'],
      developmentSteps: [
        'Define 10 manufacturing/inspection operations from raw bar stock to final CMM check',
        'Identify Special Characteristics (SC/CC) from GD&T drawing',
        'Author PFMEA scoring Severity, Occurrence, Detection and AIAG-VDA Action Priority',
        'Link every PFMEA failure mode to Control Plan sample sizes and reaction plans',
        'Simulate a field concentricity defect and write a full 8D report with containment & Poka-Yoke',
        'Verify consistency across Process Flow, PFMEA, and Control Plan'
      ],
      relatedTopicIds: ['mfg-fmea-apqp', 'mfg-six-sigma', 'mfg-gdt-metrology']
    },
    {
      title: 'OEE & Six Big Losses IIoT Analytics Dashboard',
      difficulty: 'medium',
      description: 'Build a Python/Streamlit or web dashboard analyzing shift-level CNC/assembly telemetry to compute Availability, Performance, Quality, OEE, and MTBF/MTTR.',
      whyBuildIt: 'Combines Lean shop-floor KPIs with practical Python data engineering for Industry 4.0 roles.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'Pandas', 'Plotly / Matplotlib'],
      skillsLearned: ['OEE Analytics', 'Downtime Pareto', 'MTBF / MTTR'],
      features: ['Shift/machine OEE decomposition', 'Six Big Losses waterfall', 'Downtime reason Pareto chart', 'MTBF & MTTR trend tracking'],
      developmentSteps: [
        'Generate 30 days of realistic machine state logs (Run, Setup, Breakdown, Minor Stop, Scrap)',
        'Compute Planned Production Time, Operating Time, Net Operating Time, and Fully Productive Time',
        'Calculate Availability, Performance, Quality, and OEE per machine and shift',
        'Build Pareto chart of top downtime categories and scrap codes',
        'Compute MTBF and MTTR for unplanned mechanical/electrical breakdowns',
        'Propose top 2 SMED/TPM actions quantified by expected OEE gain'
      ],
      relatedTopicIds: ['mfg-oee-tpm', 'mfg-industry4', 'mfg-lean-vsm']
    },
    {
      title: 'Discrete-Event Factory Line Simulation & Buffer Optimizer (SimPy)',
      difficulty: 'hard',
      description: 'Simulate a 6-station automotive/electronics assembly line in Python SimPy with stochastic breakdowns, changeover times, and WIP buffers to hit Takt time.',
      whyBuildIt: 'Demonstrates quantitative industrial engineering and Industry 4.0 simulation mastery.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'SimPy', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Discrete-Event Simulation', 'WIP Optimization', 'Throughput Analysis'],
      features: ['6-station stochastic assembly model', 'Breakdown MTBF/MTTR & SMED changeovers', 'Buffer-size sensitivity sweep', 'Throughput vs WIP Little’s Law validation'],
      developmentSteps: [
        'Model 6 serial/parallel workstations with cycle times, scrap rates, and breakdown distributions',
        'Insert finite-capacity WIP conveyors/buffers between stations',
        'Run 20 Monte Carlo replications per buffer configuration to measure throughput and starved/blocked %',
        'Validate average WIP = throughput × lead time (Little’s Law)',
        'Test an SMED changeover reduction scenario and a bottleneck buffer addition',
        'Publish throughput-vs-WIP tradeoff curves and capex recommendation'
      ],
      relatedTopicIds: ['mfg-discrete-sim', 'mfg-lean-vsm', 'mfg-kanban-smed', 'mfg-oee-tpm']
    }
  ],
  interviewPreparation: [
    'Explain the difference between Cp and Cpk — can a process have Cp = 2.0 and Cpk = 0.3?',
    'Walk through the 8D problem-solving steps for a recurring customer defect.',
    'What is Gauge R&R, and what do you do if %GRR is 35%?',
    'Explain OEE and its three components; how does a 20-minute changeover affect OEE?',
    'How do Process Flow, PFMEA, and Control Plan connect in APQP?',
    'Compare push (MRP) vs pull (Kanban) production systems — when does Kanban fail?',
    'Explain True Position and Maximum Material Condition (MMC) bonus tolerance in GD&T.'
  ],
  recommendedResources: [
    { title: 'NIST Engineering Statistics Handbook', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' },
    { title: 'NPTEL Manufacturing & Quality Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'SimPy Discrete-Event Simulation Docs', type: 'documentation', url: 'https://simpy.readthedocs.io/' },
    { title: 'MIT OCW Manufacturing Systems', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
