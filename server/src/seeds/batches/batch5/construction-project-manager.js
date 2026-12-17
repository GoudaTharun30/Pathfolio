module.exports = {
  slug: 'construction-project-manager',
  title: 'Construction Project Manager (Planning, Billing & Contracts)',
  category: 'Civil & Construction',
  branches: ['Civil'],
  description: 'Deliver infrastructure and building projects on time and budget—mastering WBS & Primavera P6 CPM scheduling, Earned Value Management (EVM), QS/BOQ billing (IS 1200), FIDIC contracts, and site QA/EHS.',
  requiredSkills: [
    'WBS & CPM Scheduling (Primavera P6 / MS Project)',
    'Resource Leveling & S-Curve Tracking',
    'Quantity Surveying, BOQ & Rate Analysis (IS 1200)',
    'Earned Value Management (EVM: SPI, CPI, EAC)',
    'Construction Contracts & Claims (FIDIC / CPWD)',
    'BIM 4D/5D Coordination',
    'Site Quality Control (QA/QC) & Concrete Testing',
    'Construction EHS Safety & Risk Management'
  ],
  tags: ['hardware', 'management', 'field-work', 'civil', 'planning'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Planning & Scheduling Engineer (Primavera P6)',
      'Quantity Surveyor (QS) & Billing Engineer',
      'Contracts & Claims Engineer',
      'Assistant Construction / Site Project Manager'
    ],
    certifications: [
      'PMI CAPM / PMP (with experience)',
      'Oracle Primavera P6 EPPM Professional',
      'NPTEL Construction Planning, Scheduling & Control'
    ],
    typicalEmployers: [
      'Major Infrastructure EPCs (L&T Construction, Tata Projects, Shapoorji Pallonji, Afcons, Dilip Buildcon, KEC)',
      'Real Estate & PMC Leaders (CBRE, JLL, Cushman & Wakefield, Turner & Townsend, Godrej Properties, DLF)',
      'Metro, Airport & Public Works Consultancies (AECOM, Jacobs, Mott MacDonald, RITES)'
    ],
    entryRoute: 'Master CPM/PERT, Primavera P6 baseline & resource leveling, IS 1200 BOQ/BBS & rate analysis, and Earned Value (SPI/CPI) forecasting; build a full WBS + P6 schedule + EVM + BOQ project portfolio.',
    futureOutlook: 'India’s massive capex in metro rail, highways, airports, and industrial parks creates strong demand for Planning, QS/Billing, and Contracts engineers.'
  },
  levels: [
    {
      level: 1,
      title: 'Project Scope, WBS & CPM Scheduling',
      description: 'Work Breakdown Structures, CPM forward/backward pass, float, and Primavera P6.',
      topics: [
        {
          id: 'con-wbs-cpm',
          title: 'WBS, Precedence Diagrams & Critical Path Method (CPM)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Decompose projects into WBS deliverables, build AON precedence networks (FS/SS/FF/SF with lags), and compute ES, EF, LS, LF, Total Float, and Free Float.',
          whyItMatters: 'Every delay claim and acceleration plan in construction hinges on proving which activities sit on the Critical Path.',
          prerequisites: [],
          skills: ['WBS', 'CPM / PERT', 'Critical Path'],
          concepts: ['AON FS/SS/FF relationships & lags', 'Total Float vs Free Float', 'PERT 3-point probabilistic duration'],
          resources: [
            { title: 'NPTEL Construction Planning & Control', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Solve forward/backward pass, Total Float, and Free Float for a 12-activity RCC building network by hand/Python']
        },
        {
          id: 'con-primavera-p6',
          title: 'Primavera P6 / MS Project Scheduling & Resource Leveling',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build multi-level WBS schedules in Primavera P6, assign labor/equipment/cost resources, level over-allocated peaks, and lock baselines.',
          whyItMatters: 'Large EPCs mandate Primavera P6 (.xer) baselines for monthly client progress billing and EOT claims.',
          prerequisites: [],
          skills: ['Primavera P6', 'Resource Leveling', 'Baseline Tracking'],
          concepts: ['Baseline vs current vs lookahead', 'Resource histogram & leveling', 'DCMA 14-point schedule quality check'],
          resources: [
            { title: 'Oracle Primavera P6 Documentation', type: 'documentation', url: 'https://docs.oracle.com/en/industries/construction-engineering/' }
          ],
          practiceIdeas: ['Build a 30-activity G+3 RCC schedule in P6/MS Project/Python with baseline and 3-week lookahead']
        }
      ]
    },
    {
      level: 2,
      title: 'Quantity Surveying, Rate Analysis & Billing',
      description: 'IS 1200 measurement rules, BOQ, rate analysis, and RA bills.',
      topics: [
        {
          id: 'con-quantity-boq',
          title: 'Quantity Surveying, BOQ & Rate Analysis (IS 1200 / DSR)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Take off excavation, PCC, RCC, shuttering, brickwork, plaster, and steel BBS quantities per IS 1200 rules, and build first-principles rate analysis.',
          whyItMatters: 'Billing and QS engineers protect project margins by catching measurement deductions, lead/lift extras, and wastage.',
          prerequisites: [],
          skills: ['Quantity Surveying', 'IS 1200 BOQ', 'Rate Analysis'],
          concepts: ['IS 1200 opening deduction rules', 'First-principles material + labor + T&P rate', 'Contractor RA bill & reconciliation'],
          resources: [
            { title: 'CPWD Specifications & DSR Reference', type: 'documentation', url: 'https://cpwd.gov.in/' }
          ],
          practiceIdeas: ['Prepare a complete rate analysis for 1 m^3 of M25 RCC and 1 m^2 of 12mm cement plaster']
        },
        {
          id: 'con-billing-reconciliation',
          title: 'Running Account (RA) Bills, Escalation & Material Reconciliation',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Prepare monthly client/subcontractor RA bills, track mobilization advance recovery, retention money, price-escalation formulas, and cement/steel reconciliation.',
          whyItMatters: 'Unreconciled steel/cement wastage (>2–3%) directly erodes EPC contractor profit.',
          prerequisites: ['con-quantity-boq'],
          skills: ['RA Billing', 'Material Reconciliation', 'Cash Flow'],
          concepts: ['Theoretical vs actual consumption variance', 'Retention & mobilization advance recovery', 'Price escalation (RBI WPI) clauses'],
          resources: [
            { title: 'NPTEL Construction Economics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Audit a monthly cement and rebar reconciliation sheet flagging unexplained site wastage > 2.5%']
        }
      ]
    },
    {
      level: 3,
      title: 'Earned Value Management (EVM) & Contracts',
      description: 'SPI/CPI/EAC forecasting, FIDIC/CPWD contracts, and delay claims.',
      topics: [
        {
          id: 'con-evm-contracts',
          title: 'Earned Value Management (EVM: PV, EV, AC, SPI, CPI, EAC)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Track Planned Value, Earned Value, and Actual Cost to compute SV, CV, SPI, CPI, TCPI, and Estimate at Completion (EAC) S-curves.',
          whyItMatters: 'Spending 50% of budget at 50% time means nothing if only 35% of physical work is done—EVM exposes cost/schedule slip early.',
          prerequisites: ['con-primavera-p6', 'con-quantity-boq'],
          skills: ['Earned Value (EVM)', 'S-Curves', 'Forecasting (EAC)'],
          concepts: ['PV, EV, AC & SPI/CPI', 'EAC = BAC/CPI & TCPI', 'Planned vs Earned vs Actual S-curves'],
          resources: [
            { title: 'PMI Earned Value Standards', type: 'documentation', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Build an automated EVM tracker in Python/Excel plotting PV/EV/AC S-curves and EAC across 6 months']
        },
        {
          id: 'con-contracts-claims',
          title: 'Construction Contracts (FIDIC / CPWD), Variations & EOT Claims',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Compare Item-Rate, Lump-Sum (EPC), and Cost-Plus contracts; manage Variations, Extension of Time (EOT) delay analysis (Time Impact Analysis), and arbitration.',
          whyItMatters: 'Large infrastructure profits are won or lost in contract administration, variation notices, and EOT documentation.',
          prerequisites: ['con-wbs-cpm', 'con-quantity-boq'],
          skills: ['FIDIC / CPWD Contracts', 'EOT Delay Analysis', 'Variations'],
          concepts: ['Item-Rate vs EPC Lump-Sum risk', 'Concurrent delay & Time Impact Analysis', 'Notice-period & contemporaneous records'],
          resources: [
            { title: 'FIDIC Contracts Overview', type: 'documentation', url: 'https://fidic.org/' }
          ],
          practiceIdeas: ['Draft a structured Time Impact Analysis (TIA) notice for a 15-day client drawing-approval delay']
        }
      ]
    },
    {
      level: 4,
      title: 'BIM Coordination & Lean Construction',
      description: '4D/5D BIM, Last Planner System, and procurement/supply chain.',
      topics: [
        {
          id: 'con-revit-bim',
          title: 'BIM for Project Managers: 4D Sequencing & 5D Cost Control',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Use federated BIM models for clash sign-off before pour, 4D lookahead visualization, and 5D BOQ reconciliation.',
          whyItMatters: 'Modern PMs use 4D/5D BIM in weekly site review meetings to eliminate MEP-vs-slab rework.',
          prerequisites: ['con-primavera-p6', 'con-quantity-boq'],
          skills: ['4D / 5D BIM', 'Clash Review', 'Digital Twin'],
          concepts: ['4D weekly pour-zone lookahead', '5D BIM vs tender BOQ audit', 'CDE approval workflows'],
          resources: [
            { title: 'buildingSMART openBIM Docs', type: 'documentation', url: 'https://www.buildingsmart.org/' }
          ],
          practiceIdeas: ['Map a 3-week rolling lookahead schedule against BIM storey/zone IDs']
        },
        {
          id: 'con-lean-lastplanner',
          title: 'Lean Construction & Last Planner System (LPS / PPC)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Run pull planning, 6-week constraint-removal lookaheads, and Weekly Work Plans tracking Percent Plan Complete (PPC) and variance reasons.',
          whyItMatters: 'Master CPM schedules fail on site when drawing, material, or access constraints are not cleared 3 weeks ahead.',
          prerequisites: ['con-wbs-cpm'],
          skills: ['Lean Construction', 'Last Planner System', 'PPC Tracking'],
          concepts: ['Pull planning & constraint logs', 'Percent Plan Complete (PPC)', 'Root-cause variance Pareto'],
          resources: [
            { title: 'NPTEL Lean Construction', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Set up a 6-week constraint-removal log and compute PPC across 4 simulated weekly site plans']
        },
        {
          id: 'con-procurement-plant',
          title: 'Site Logistics, Equipment Planning & Procurement Lead Times',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Plan tower-crane/batching-plant capacity, formwork cycle times (Mivan/aluminum vs conventional), and long-lead MEP procurement schedules.',
          whyItMatters: 'Ordering chillers, elevators, or transformers late delays handover even if civil structure finishes early.',
          prerequisites: ['con-primavera-p6'],
          skills: ['Procurement', 'Formwork Cycling', 'Site Logistics'],
          concepts: ['Long-lead item procurement tracking', 'Aluminum formwork 7–10 day slab cycle', 'Tower crane hook-time utilization'],
          resources: [
            { title: 'NPTEL Construction Equipment', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Calculate required tower-crane cycles/day and formwork sets for a 10-day typical floor slab cycle']
        }
      ]
    },
    {
      level: 5,
      title: 'Site QA/QC, Safety (EHS) & Risk',
      description: 'Concrete/steel QA/QC, BOCW/ISO 45001 safety, and Monte Carlo risk.',
      topics: [
        {
          id: 'con-site-qaqc',
          title: 'Site QA/QC: Concrete Cube/Slump Tests, NDT & Checklists',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Manage Inspection & Test Plans (ITPs), slump/7-day/28-day cube strength acceptance (IS 456), rebar cover/lap checks, and Non-Conformance Reports (NCRs).',
          whyItMatters: 'Failed 28-day concrete cubes or honeycombed columns halt floors and trigger expensive core/NDT retrofits.',
          prerequisites: ['con-quantity-boq'],
          skills: ['Site QA/QC', 'ITP & Checklists', 'IS 456 Concrete QC'],
          concepts: ['Pre-pour rebar/shuttering sign-off', 'IS 456 cube strength acceptance criteria', 'NCR closure & root cause'],
          resources: [
            { title: 'CPWD Quality Assurance Manual', type: 'documentation', url: 'https://cpwd.gov.in/' }
          ],
          practiceIdeas: ['Draft a complete Pre-Pour RCC Slab & Beam QA/QC Inspection Checklist and NCR log']
        },
        {
          id: 'con-ehs-safety',
          title: 'Construction Safety (EHS), Working at Height & Excavation (ISO 45001)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Enforce Permit-To-Work (PTW) for hot work/confined space/height, scaffolding tagging, excavation shoring, and Job Safety Analysis (JSA).',
          whyItMatters: 'Zero-fatality safety leadership is a core KPI for every site manager at L&T, Tata, and global PMCs.',
          prerequisites: [],
          skills: ['Construction EHS', 'Permit to Work', 'ISO 45001'],
          concepts: ['Hierarchy of hazard controls', 'Permit-to-Work (PTW) & JSA', 'Excavation shoring & edge fall arrest'],
          resources: [
            { title: 'ISO 45001 Occupational Health & Safety', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Write a Job Safety Analysis (JSA) and PTW checklist for a 4m deep basement excavation']
        },
        {
          id: 'con-risk-montecarlo',
          title: 'Schedule & Cost Risk Analysis (Monte Carlo Simulation)',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Run Monte Carlo simulations over PERT 3-point activity durations to quantify P50/P80/P90 completion dates and contingency reserves.',
          whyItMatters: 'Deterministic CPM schedules underestimate completion dates due to merge-bias at parallel critical paths.',
          prerequisites: ['con-wbs-cpm', 'con-evm-contracts'],
          skills: ['Monte Carlo Risk', 'P80 Forecasting', 'Contingency Sizing'],
          concepts: ['Merge bias at parallel paths', 'P50 vs P80 schedule confidence', 'Risk register & mitigation owners'],
          resources: [
            { title: 'PMI Risk Management Standards', type: 'documentation', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Run a 2,000-trial Python Monte Carlo simulation on a 10-activity project to find P80 finish day']
        }
      ]
    },
    {
      level: 6,
      title: 'Project Handover & Green Buildings',
      description: 'Commissioning/snagging and IGBC/LEED sustainable construction.',
      topics: [
        {
          id: 'con-handover-snagging',
          title: 'MEP Testing, Snagging, Commissioning & Project Closeout',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Manage snag/punch-list closure, MEP hydro/megger/TAB commissioning, As-Built drawings, O&M manuals, and Defect Liability Period (DLP) handover.',
          whyItMatters: 'Projects often stall at 95% complete for months due to disorganized snagging and missing closeout docs.',
          prerequisites: ['con-site-qaqc', 'con-contracts-claims'],
          skills: ['Snagging & Closeout', 'As-Built Handover', 'DLP Management'],
          concepts: ['Room-by-room snagging matrix', 'As-built & O&M dossier', 'Final bill & DLP retention release'],
          resources: [
            { title: 'PMI Project Closeout Practices', type: 'documentation', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Create a closeout & snagging tracker covering Civil, MEP, Fire NOC, and As-Built deliverables']
        },
        {
          id: 'con-green-buildings',
          title: 'Sustainable Construction & Green Building Ratings (IGBC / GRIHA / LEED)',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Implement construction waste recycling, low-VOC/fly-ash/GGBS concrete mixes, dust/erosion control, and green-building documentation.',
          whyItMatters: 'Commercial real estate and public infra tenders increasingly mandate GRIHA/IGBC Gold or Platinum certification.',
          prerequisites: ['con-site-qaqc'],
          skills: ['IGBC / GRIHA / LEED', 'Green Construction', 'Waste Management'],
          concepts: ['Fly-ash/GGBS embodied carbon reduction', 'Construction & demolition (C&D) waste', 'Site erosion & dust control'],
          resources: [
            { title: 'GRIHA India Green Rating', type: 'documentation', url: 'https://www.grihaindia.org/' }
          ],
          practiceIdeas: ['Quantify embodied CO2 savings of replacing 30% OPC with fly-ash/GGBS in a 2,000 m^3 RCC project']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'CPM Precedence Network & Resource-Histogram Solver in Python',
      difficulty: 'easy',
      description: 'Build a Python CPM scheduling engine computing ES, EF, LS, LF, Total/Free Float, Critical Path, and daily labor/concrete resource histograms for a 20-activity building project.',
      whyBuildIt: 'Proves you understand the exact math inside Primavera P6 and MS Project.',
      estimatedTime: '1 week',
      technologies: ['Python', 'CPM / PERT', 'Matplotlib'],
      skillsLearned: ['CPM Forward/Backward Pass', 'Float Calculation', 'Resource Histograms'],
      features: ['FS/SS lag precedence support', 'Critical Path & Total/Free Float table', 'Gantt chart plot', 'Daily labor resource histogram'],
      developmentSteps: [
        'Define 20 construction activities (Substructure, Columns, Slabs, Masonry, MEP, Finishes) with durations & predecessors',
        'Implement topological forward pass (ES, EF) and backward pass (LS, LF)',
        'Compute Total Float and Free Float and highlight zero-float Critical Path',
        'Assign daily mason/bar-bender/carpenter counts and plot resource histogram',
        'Identify peak labor over-allocation and shift a non-critical activity within Free Float to smooth it',
        'Export Gantt chart and activity float schedule'
      ],
      relatedTopicIds: ['con-wbs-cpm', 'con-primavera-p6']
    },
    {
      title: 'IS 1200 Quantity Take-Off, BBS & First-Principles Rate Analysis',
      difficulty: 'easy',
      description: 'Prepare a complete BOQ, Bar Bending Schedule (BBS), and first-principles rate analysis (M25 RCC, Fe500 rebar, shuttering, brickwork) for a G+1 RCC bay.',
      whyBuildIt: 'Directly prepares you for QS, Billing, and Estimation engineering roles.',
      estimatedTime: '1-2 weeks',
      technologies: ['Spreadsheets / Python', 'IS 1200', 'CPWD DSR'],
      skillsLearned: ['Quantity Take-Off', 'Rate Analysis', 'Bar Bending Schedule'],
      features: ['IS 1200 opening deduction logic', 'Footings/Columns/Beams/Slab BBS', 'Material + labor + T&P + 15% OH&P rate breakdown', 'Client BOQ summary'],
      developmentSteps: [
        'Calculate concrete and formwork quantities for footings, plinth beams, columns, floor beams, and slab',
        'Apply IS 1200 brickwork/plaster deduction rules for doors and windows',
        'Compute BBS cutting lengths (with 45°/90° bend deductions and Ld) and steel tonnage',
        'Build first-principles rate analysis for M25 RCC, formwork, and Fe500 steel',
        'Include wastage allowances (2–3% steel, 5% cement/bricks) and 15% contractor overheads/profit',
        'Summarize total cost per sq.ft / sq.m plinth area'
      ],
      relatedTopicIds: ['con-quantity-boq', 'con-billing-reconciliation']
    },
    {
      title: 'Earned Value Management (EVM) S-Curve & EAC Forecasting Dashboard',
      difficulty: 'medium',
      description: 'Build an automated EVM project-control tracker ingesting monthly WBS progress and actual billing to plot PV/EV/AC S-curves and forecast SPI, CPI, TCPI, and EAC.',
      whyBuildIt: 'EVM forecasting is the #1 skill tested in Planning Engineer and PMC interviews.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'Pandas', 'Matplotlib', 'PMI EVM'],
      skillsLearned: ['EVM Forecasting', 'S-Curve Analytics', 'Variance Diagnostics'],
      features: ['Monthly PV, EV, AC aggregation', 'SPI, CPI, SV, CV & TCPI metrics', '3 EAC formulas comparison', 'Cumulative S-curve & warning flags'],
      developmentSteps: [
        'Define a 12-month, ₹10 Cr WBS budget (BAC) across 6 cost accounts',
        'Simulate 6 months of actual progress showing a 3-week structural delay and steel price overrun',
        'Compute PV, EV, AC, SPI, CPI, and To-Complete Performance Index (TCPI)',
        'Calculate EAC under optimistic, CPI-based (BAC/CPI), and composite (CPI*SPI) assumptions',
        'Plot Planned vs Earned vs Actual S-curve with projected completion date',
        'Write an executive 1-page recovery memo'
      ],
      relatedTopicIds: ['con-evm-contracts', 'con-billing-reconciliation']
    },
    {
      title: 'Monte Carlo Schedule Risk & Time Impact Analysis (TIA) Claims Pack',
      difficulty: 'medium',
      description: 'Run a 2,000-iteration Monte Carlo simulation on a PERT construction network to determine P80 completion dates, paired with a formal FIDIC-style Time Impact Analysis EOT claim.',
      whyBuildIt: 'Combines quantitative schedule risk modeling with practical construction contract administration.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'NumPy', 'FIDIC / TIA'],
      skillsLearned: ['Monte Carlo Risk', 'P80 Forecasting', 'Time Impact Analysis'],
      features: ['3-point PERT triangular/Beta sampling', '2,000-run completion CDF & P50/P80/P90', 'Criticality index per activity', 'Formal TIA fragnet delay claim'],
      developmentSteps: [
        'Assign Optimistic, Most Likely, and Pessimistic durations to a 15-activity building schedule',
        'Run 2,000 Monte Carlo CPM passes in Python and plot finish-date CDF',
        'Compare deterministic finish date vs P80 finish date (exposing merge bias)',
        'Insert a 20-day client-caused foundation redesign fragnet into the baseline network',
        'Quantify exact net critical-path Extension of Time (EOT) impact',
        'Draft a formal contractual EOT notice citing contemporaneous records'
      ],
      relatedTopicIds: ['con-risk-montecarlo', 'con-contracts-claims', 'con-wbs-cpm']
    },
    {
      title: 'Integrated G+3 Construction Execution Dossier (P6/CPM + BOQ + QA/EHS + Lean)',
      difficulty: 'hard',
      description: 'Compile an end-to-end Project Manager’s execution dossier for a G+3 building: WBS & CPM schedule, BOQ & cash-flow S-curve, Last Planner 6-week constraint log, ITP/QA, and PTW/EHS plan.',
      whyBuildIt: 'Demonstrates complete site-and-office project management readiness.',
      estimatedTime: '3-4 weeks',
      technologies: ['CPM / P6', 'IS 1200 BOQ', 'EVM', 'LPS / QA / EHS'],
      skillsLearned: ['Integrated Project Controls', 'Last Planner System', 'Site QA & EHS Governance'],
      features: ['30-activity baseline + 6-week lookahead', 'Cost-loaded S-curve & BOQ', 'Pre-pour ITP & concrete QA plan', 'Excavation/height PTW & JSA'],
      developmentSteps: [
        'Structure WBS, 30-activity CPM schedule, and 10-day slab cycle formwork plan',
        'Cost-load the schedule from first-principles BOQ to generate monthly cash-flow S-curve',
        'Create a Last Planner 6-week constraint log (drawings, long-lead MEP, rebar)',
        'Author Pre-Pour RCC ITP checklist and IS 456 concrete cube acceptance protocol',
        'Draft JSA and Permit-to-Work forms for deep excavation and tower-crane/height work',
        'Assemble a cohesive, client-ready Project Execution Plan (PEP)'
      ],
      relatedTopicIds: ['con-primavera-p6', 'con-quantity-boq', 'con-evm-contracts', 'con-lean-lastplanner', 'con-site-qaqc', 'con-ehs-safety']
    }
  ],
  interviewPreparation: [
    'Explain Total Float vs Free Float — can an activity have positive Total Float and zero Free Float?',
    'Given BAC = ₹10 Cr, PV = ₹5 Cr, EV = ₹4 Cr, AC = ₹4.8 Cr — compute SPI, CPI, and EAC, and interpret project health.',
    'Compare Item-Rate contracts vs Lump-Sum EPC contracts in terms of quantity risk and change management.',
    'What is Time Impact Analysis (TIA), and how do you handle concurrent delays in an EOT claim?',
    'Explain the Last Planner System (LPS) and Percent Plan Complete (PPC) — why isn’t Primavera P6 alone enough on site?',
    'Walk through the mandatory pre-pour QA/QC checks before concreting an RCC slab and beams.',
    'What are IS 456 acceptance criteria for 28-day concrete cube compressive strength?'
  ],
  recommendedResources: [
    { title: 'NPTEL Construction Planning & Control', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'CPWD Specifications & Quality Manuals', type: 'documentation', url: 'https://cpwd.gov.in/' },
    { title: 'Oracle Primavera P6 Documentation', type: 'documentation', url: 'https://docs.oracle.com/en/industries/construction-engineering/' },
    { title: 'PMI Project Management Standards', type: 'documentation', url: 'https://nptel.ac.in/' }
  ]
};
