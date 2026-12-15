module.exports = {
  slug: 'mechanical-design-engineer',
  title: 'Mechanical Product & CAD Design Engineer',
  category: 'Design & CAD',
  branches: ['Mechanical', 'Aerospace'],
  description: 'Design manufacturable mechanical products and assemblies—from strength of materials and SolidWorks/FreeCAD parametric modeling to sheet metal, GD&T, tolerance stacks, and FEA validation.',
  requiredSkills: [
    'Strength of Materials & Machine Elements',
    'Parametric 3D CAD (SolidWorks / Creo / FreeCAD)',
    'Assembly Design, Mates & Kinematics',
    'Sheet Metal & Plastic Injection DFM',
    'GD&T (ASME Y14.5) & 2D Production Drawings',
    'Tolerance Stack-Up Analysis (Worst-Case & RSS)',
    'Structural FEA Validation (ANSYS / CalculiX)',
    'PLM, BOM & Engineering Change Orders'
  ],
  tags: ['hardware', 'design', 'cad', 'manufacturing'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Mechanical Design Engineer (CAD / NPD)',
      'Sheet Metal & Enclosure Design Engineer',
      'Plastic & Injection Molded Product Designer',
      'R&D / Sustaining Mechanical Engineer'
    ],
    certifications: [
      'CSWA / CSWP (Certified SolidWorks Associate / Professional)',
      'ASME GD&T Professional Fundamentals',
      'NPTEL Design of Machine Elements & Product Design'
    ],
    typicalEmployers: [
      'Automotive, EV & Aerospace (Tata Motors, Mahindra, Ather, Ola, Bosch, Collins Aerospace, Airbus)',
      'Industrial & Consumer Hardware (L&T, Caterpillar, John Deere, Atomberg, Honeywell, Dyson)',
      'Engineering Services & R&D (Tata Technologies, LTTS, Cyient, Quest Global)'
    ],
    entryRoute: 'Build clean parametric CAD assemblies with proper design intent, master GD&T + tolerance stack-ups, learn sheet-metal/plastic DFM rules, and validate designs with hand calcs + FEA.',
    futureOutlook: 'EV battery enclosures, robotics actuators, medical devices, and consumer hardware in India rely on mechanical engineers who design right-first-time for manufacturing (DFM).'
  },
  levels: [
    {
      level: 1,
      title: 'Machine Design & Materials Foundations',
      description: 'Stress-strain, fatigue, bolted joints, bearings, shafts, and material selection.',
      topics: [
        {
          id: 'mech-strength-materials',
          title: 'Strength of Materials, Stress Concentration & Fatigue',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Analyze combined bending/torsion, Mohr’s circle, Kt stress concentration factors, von Mises yield, and S-N endurance limits.',
          whyItMatters: 'Every shaft, bracket, and housing must survive cyclic service loads without yielding or fatigue cracking.',
          prerequisites: [],
          skills: ['Strength of Materials', 'Fatigue Design', 'Failure Theories'],
          concepts: ['Combined bending + torsion (von Mises)', 'Notch sensitivity & Kt fillets', 'Goodman fatigue safety factor'],
          resources: [
            { title: 'NPTEL Strength of Materials & Machine Design', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Mechanical Design', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Size a stepped power-transmission shaft under bending + torsion for infinite fatigue life']
        },
        {
          id: 'mech-materials-fasteners',
          title: 'Engineering Materials, Bolted Joints & Machine Elements',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Select steels, Al 6061/7075, ABS/PC/Nylon-GF; size metric bolted joints (preload, torque, thread engagement), bearings (L10 life), and O-ring seals.',
          whyItMatters: 'Most field failures happen at bolted joints, bearings, and seals—not the middle of solid beams.',
          prerequisites: [],
          skills: ['Material Selection', 'Bolted Joints', 'Bearings & Seals'],
          concepts: ['Bolt preload & joint stiffness diagram', 'ISO 8.8 / 10.9 torque & 1.5D thread engagement', 'Ball bearing L10 life & IP67 O-ring glands'],
          resources: [
            { title: 'ASME Mechanical Standards', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Calculate bolt preload, tightening torque, and slip resistance for an M8 Class 10.9 flange joint']
        }
      ]
    },
    {
      level: 2,
      title: 'Parametric 3D CAD & Assembly Design',
      description: 'Design intent, top-down assemblies, kinematics, and mechanisms.',
      topics: [
        {
          id: 'mech-solidworks-parts',
          title: 'Parametric Part Modeling, Design Intent & Assemblies',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Build robust feature trees using master sketches, equations, fillets-last discipline, and top-down assemblies with interference detection.',
          whyItMatters: 'Bad CAD models explode when a single mounting-hole dimension changes during design review.',
          prerequisites: [],
          skills: ['SolidWorks / Creo / FreeCAD', 'Parametric CAD', 'Top-Down Assemblies'],
          concepts: ['Design intent & parent-child references', 'Master skeleton sketches', 'Clearance & interference checks'],
          resources: [
            { title: 'FreeCAD Official Documentation', type: 'documentation', url: 'https://wiki.freecad.org/' }
          ],
          practiceIdeas: ['Model a parametric gear-reducer housing where changing center-distance updates both bores and cover']
        },
        {
          id: 'mech-mechanisms',
          title: 'Kinematic Linkages, Gears, Cams & Actuation',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Design 4-bar linkages (Grashof condition), spur/helical gear trains (module, pressure angle), belt/leadscrew drives, and motion envelopes.',
          whyItMatters: 'Converting motor RPM into controlled linear/rotary motion requires clean linkage and transmission design.',
          prerequisites: ['mech-solidworks-parts', 'mech-strength-materials'],
          skills: ['Mechanisms', 'Gear Trains', 'Kinematics'],
          concepts: ['Grashof 4-bar mobility', 'Spur gear module & center distance', 'Leadscrew efficiency & back-drivability'],
          resources: [
            { title: 'NPTEL Kinematics of Machinery', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Design a 4-bar clamping toggle mechanism and verify dead-center locking angle']
        }
      ]
    },
    {
      level: 3,
      title: 'DFM: Sheet Metal, Plastics & Machining',
      description: 'Bend allowances, K-factor, injection molding ribs/draft, and CNC DFM.',
      topics: [
        {
          id: 'mech-sheet-metal-surfacing',
          title: 'Sheet Metal Design (K-Factor, Bend Relief) & Surfacing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design laser-cut & press-brake sheet metal enclosures using K-factor bend allowance, min flange/hole-to-bend rules, PEM fasteners, and lofted surfacing.',
          whyItMatters: 'Placing a hole too close to a bend line warps the hole during press-brake forming.',
          prerequisites: ['mech-solidworks-parts'],
          skills: ['Sheet Metal DFM', 'K-Factor & Flat Pattern', 'Surfacing'],
          concepts: ['K-factor & bend deduction', 'Hole-to-bend >= 2.5*t + R rule', 'Corner reliefs & flat-pattern DXF'],
          resources: [
            { title: 'FreeCAD SheetMetal Workbench', type: 'documentation', url: 'https://wiki.freecad.org/' }
          ],
          practiceIdeas: ['Model a 1.5mm CRCA electronics enclosure with louvers, PEM standoffs, and unfolded DXF flat pattern']
        },
        {
          id: 'mech-plastics-cnc-dfm',
          title: 'DFM for Injection Molding, Die Casting & 3-Axis CNC',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Apply uniform wall thickness, 1–2° draft angles, rib-to-wall <= 60% sink-prevention rules, snap-fits, and CNC internal corner tool-radius clearances.',
          whyItMatters: 'Un-drafted plastic parts stick in molds and sharp internal pockets cannot be milled on a 3-axis CNC.',
          prerequisites: ['mech-solidworks-parts'],
          skills: ['Injection Molding DFM', 'CNC DFM', 'Snap-Fits'],
          concepts: ['Uniform wall & <=60% rib thickness', 'Draft angles & parting line', 'CNC internal corner radius & tool reach'],
          resources: [
            { title: 'MIT OCW Product Engineering', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Audit a 3D-printed prototype enclosure and redesign it with draft, ribs, and bosses for injection molding']
        }
      ]
    },
    {
      level: 4,
      title: 'GD&T, Drawings & Tolerance Stack-Ups',
      description: 'ASME Y14.5 datums,MMC/RFS, ISO fits, and worst-case/RSS stack-ups.',
      topics: [
        {
          id: 'mech-gdt-drawings',
          title: 'GD&T (ASME Y14.5), ISO Fits & Production 2D Drawings',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Apply 3-2-1 datum schemes, flatness/perpendicularity/position/runout callouts, MMC bonus tolerances, and ISO H7/g6 shaft-hole fits.',
          whyItMatters: 'Over-toleranced +/-0.01mm drawings triple CNC cost; ambiguous datums cause rejected vendor batches.',
          prerequisites: ['mech-solidworks-parts', 'mech-materials-fasteners'],
          skills: ['GD&T (ASME Y14.5)', 'ISO Fits (H7/g6)', '2D Drawings'],
          concepts: ['3-2-1 datum reference frame', 'True Position & MMC virtual condition', 'ISO H7/g6 clearance vs H7/p6 press fit'],
          resources: [
            { title: 'ASME Y14.5 Standards Info', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Create a complete 2D production drawing with 3-2-1 datums, H7 bearing bore, and MMC bolt-hole position']
        },
        {
          id: 'mech-tolerance-stack',
          title: '1D Tolerance Stack-Up Analysis (Worst-Case & RSS)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Perform loop-diagram 1D tolerance stack-ups comparing Worst-Case vs Statistical Root-Sum-Square (RSS) and floating/fixed fastener formulas.',
          whyItMatters: 'Tolerance stack-up proves your assembly will bolt together across 10,000 production units.',
          prerequisites: ['mech-gdt-drawings'],
          skills: ['Tolerance Stack-Up', 'Worst-Case & RSS', 'Fastener Formulas'],
          concepts: ['Tolerance loop diagramming', 'Worst-Case vs RSS (3-sigma) gap', 'Fixed vs floating fastener positional tolerance'],
          resources: [
            { title: 'NIST Statistical Tolerance Engineering', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }
          ],
          practiceIdeas: ['Run a Worst-Case and RSS axial clearance stack-up for a shaft + 2 bearings + housing + circlip']
        }
      ]
    },
    {
      level: 5,
      title: 'Structural FEA, Thermal & Prototyping',
      description: 'FEA design validation, thermal heatsinks, 3D printing, and PLM/ECOs.',
      topics: [
        {
          id: 'mech-ansys-fea',
          title: 'Design-Level Structural FEA & Validation (ANSYS / CalculiX)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Set up boundary conditions, mesh refinement, bolted/contact interfaces, and evaluate safety factors against yield and fatigue.',
          whyItMatters: 'Design engineers run fast FEA iterations to eliminate weak ribs before cutting expensive tooling.',
          prerequisites: ['mech-strength-materials', 'mech-solidworks-parts'],
          skills: ['Structural FEA', 'ANSYS / CalculiX', 'Mesh Convergence'],
          concepts: ['Realistic constraint selection', 'Mesh refinement at stress risers', 'Hand-calc reaction sanity check'],
          resources: [
            { title: 'FreeCAD FEM / CalculiX Docs', type: 'documentation', url: 'https://wiki.freecad.org/FEM_Workbench' }
          ],
          practiceIdeas: ['Run static + modal FEA on a cantilevered motor mount and iterate rib thickness to cut deflection by 40%']
        },
        {
          id: 'mech-thermal-enclosures',
          title: 'Enclosure Thermal Management & IP65/IP67 Sealing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Estimate natural/forced convection cooling inside sealed electronics enclosures, size heatsinks, and design O-ring/gasket compression.',
          whyItMatters: 'EV controllers and outdoor IoT boxes must stay IP67 waterproof without overheating.',
          prerequisites: ['mech-sheet-metal-surfacing', 'mech-materials-fasteners'],
          skills: ['Thermal Design', 'IP67 Sealing', 'Heatsinks'],
          concepts: ['O-ring 15–30% squeeze & gland fill (<85%)', 'Thermal interface pads & conduction', 'Breather vents & pressure equalization'],
          resources: [
            { title: 'NPTEL Heat Transfer', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Size an O-ring groove and compute natural-convection surface area for a sealed 25W aluminum controller box']
        },
        {
          id: 'mech-plm-prototyping',
          title: 'Rapid Prototyping (FDM/SLA/SLS) & PLM Revision Control',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Choose FDM/SLA/MJF 3D printing for functional prototypes, manage multi-level BOMs, part numbering, and Engineering Change Orders (ECOs).',
          whyItMatters: 'Clean part numbering and ECO discipline prevent factories from building outdated revisions.',
          prerequisites: ['mech-gdt-drawings'],
          skills: ['3D Printing', 'PLM / BOM', 'ECO Management'],
          concepts: ['FDM anisotropy & layer orientation', 'Indented multi-level BOM', 'ECO redline & revision control'],
          resources: [
            { title: 'MIT OCW Prototyping & Manufacturing', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Create a clean indented BOM and ECO checklist for an electromechanical sub-assembly']
        }
      ]
    },
    {
      level: 6,
      title: 'Design Verification & Reliability',
      description: 'DFMEA, DVP&R testing, and vibration/drop qualification.',
      topics: [
        {
          id: 'mech-dfmea-dvpr',
          title: 'DFMEA & Design Verification Plan (DVP&R)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Identify structural, thermal, corrosion, and assembly failure modes in a DFMEA and link each to physical DVP&R qualification tests (vibration, thermal shock, IP).',
          whyItMatters: 'OEMs require DFMEA + DVP&R sign-off before releasing production tooling.',
          prerequisites: ['mech-ansys-fea', 'mech-tolerance-stack'],
          skills: ['DFMEA', 'DVP&R', 'Reliability Testing'],
          concepts: ['Design Failure Mode & Effects Analysis', 'Random vibration & drop DVP&R', 'Galvanic corrosion prevention'],
          resources: [
            { title: 'ASME Design Reliability Resources', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Author a 10-row DFMEA + DVP&R test plan for a battery-pack or motor-controller aluminum housing']
        },
        {
          id: 'mech-automation-cad',
          title: 'Design Automation & Parametric Scripting',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Use CAD design tables, configurations, or Python FreeCAD scripting to generate part families (brackets, enclosures, gears) automatically.',
          whyItMatters: 'Configurable product lines rely on parametric families rather than redrawing each size manually.',
          prerequisites: ['mech-solidworks-parts'],
          skills: ['CAD Configurations', 'Design Tables', 'Python CAD'],
          concepts: ['Spreadsheet-driven design tables', 'Standardized hardware libraries', 'Automated STEP/DXF export'],
          resources: [
            { title: 'FreeCAD Python Scripting', type: 'documentation', url: 'https://wiki.freecad.org/Python_scripting_tutorial' }
          ],
          practiceIdeas: ['Create a 4-variant parametric L-bracket family driven by a spreadsheet/script']
        },
        {
          id: 'mech-surface-coatings',
          title: 'Surface Finishes, Corrosion Protection & Weldments',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Specify anodizing, powder coating, zinc/passivation plating, TIG/MIG weld symbols, and Ra surface roughness callouts on production drawings.',
          whyItMatters: 'Missing coating thickness allowances or galvanic corrosion pairs causes parts to seize or rust in the field.',
          prerequisites: ['mech-materials-fasteners', 'mech-gdt-drawings'],
          skills: ['Surface Finishes', 'Weldments', 'Corrosion Control'],
          concepts: ['Hard vs Type-II anodize buildup', 'Galvanic series & fastener isolation', 'AWS/ISO weld symbols'],
          resources: [
            { title: 'ASME Mechanical Standards', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Specify surface finish, coating, and weld symbols for a powder-coated steel battery tray frame']
        }
      ]
    }
  ],
  projects: [
    {
      title: '1D Tolerance Stack-Up & ISO Shaft-Bearing Fit Calculator',
      difficulty: 'easy',
      description: 'Build a Python/Excel mechanical engineering tool computing Worst-Case and RSS 1D tolerance stack-ups, fixed/floating fastener positional tolerances, and ISO H7/g6 fits.',
      whyBuildIt: 'Automates tolerance engineering—a core skill tested in every mechanical design interview.',
      estimatedTime: '1 week',
      technologies: ['Python', 'ASME Y14.5', 'ISO 286 Fits'],
      skillsLearned: ['Tolerance Stack-Up', 'Worst-Case & RSS', 'ISO Shaft/Hole Fits'],
      features: ['Worst-Case & 3-sigma RSS loop solver', 'Fixed vs floating fastener calculator', 'ISO H7/g6/js6/p6 clearance & interference', 'Sensitivity contributor Pareto'],
      developmentSteps: [
        'Implement a loop-diagram tolerance stack solver accepting nominal, +/- tol, and sign direction',
        'Compute Worst-Case min/max gap and RSS statistical gap + Cpk',
        'Add ASME Y14.5 fixed and floating fastener positional tolerance formulas',
        'Encode ISO 286 tolerance bands for 10–100 mm shaft/bore fits',
        'Run a sample shaft-bearing-housing axial stack-up and identify top 2 contributors',
        'Export a clean design-review tolerance report'
      ],
      relatedTopicIds: ['mech-gdt-drawings', 'mech-tolerance-stack']
    },
    {
      title: 'Sheet Metal Electronics Enclosure with Flat Pattern & PEM Hardware',
      difficulty: 'easy',
      description: 'Design a 1.5mm CRCA/Aluminum sheet-metal controller enclosure in FreeCAD/SolidWorks with K-factor bend allowances, louvers, PEM standoffs, and unfolded DXF.',
      whyBuildIt: 'Demonstrates practical sheet-metal DFM rules ready for laser cutting and press-brake bending.',
      estimatedTime: '1-2 weeks',
      technologies: ['SolidWorks / FreeCAD', 'Sheet Metal DFM', 'DXF'],
      skillsLearned: ['Sheet Metal Design', 'K-Factor Unfolding', 'DFM Rules'],
      features: ['K=0.42 bend allowance flat pattern', 'Hole-to-bend >= 2.5*t + R compliance', 'Laser-cut cooling louvers & PEM bosses', '2D bend-line fabrication drawing'],
      developmentSteps: [
        'Define internal PCB envelope (e.g. 120×90×35 mm) with connector cutouts',
        'Model base tray and lid with 1.5mm wall, 1.5mm inside bend radius, and corner reliefs',
        'Verify all mounting holes and cutouts respect minimum hole-to-bend distance',
        'Add PEM nut/standoff bosses and captive fastener clearances',
        'Generate 2D fabrication drawing with bend angles, directions, and flat-pattern DXF',
        'Verify zero interference in closed assembly'
      ],
      relatedTopicIds: ['mech-solidworks-parts', 'mech-sheet-metal-surfacing']
    },
    {
      title: 'Injection-Molded Handheld Enclosure with Ribs, Draft & Snap-Fits',
      difficulty: 'medium',
      description: 'Design a 2-piece injection-molded ABS/PC enclosure featuring 2° draft angles, 50%-wall ribs, screw bosses, tongue-and-groove lip, and cantilever snap-fits.',
      whyBuildIt: 'Proves plastic DFM mastery for consumer electronics and medical devices.',
      estimatedTime: '2 weeks',
      technologies: ['SolidWorks / FreeCAD', 'Plastic DFM', 'Cantilever Snap-Fit'],
      skillsLearned: ['Injection Molding DFM', 'Draft & Parting Lines', 'Snap-Fit Mechanics'],
      features: ['Uniform 2.0mm nominal wall', '2° external / 1.5° internal draft', '1.0mm ribs avoiding sink marks', 'Strain-checked cantilever snap-fit'],
      developmentSteps: [
        'Create master split-line top/bottom shell bodies with 2.0mm uniform wall',
        'Apply draft angles to all walls, ribs, and bosses relative to pull direction',
        'Size structural ribs at 0.5*t (1.0mm) and gusseted screw bosses',
        'Calculate cantilever snap-fit deflection strain (<2% for ABS) and undercut engagement',
        'Add tongue-and-groove alignment lip around the parting perimeter',
        'Run draft-analysis visualization verifying zero unintended undercuts'
      ],
      relatedTopicIds: ['mech-plastics-cnc-dfm', 'mech-solidworks-parts']
    },
    {
      title: 'Single-Stage Helical/Spur Gear Reducer with GD&T & FEA Validation',
      difficulty: 'medium',
      description: 'Design a compact 4:1 gear reducer assembly (gears, stepped shafts, bearings, bolted housing, O-ring seal) with full GD&T drawings, L10 bearing life, and housing FEA.',
      whyBuildIt: 'Integrates machine elements, bolted joints, GD&T, and FEA into one cohesive mechanical assembly.',
      estimatedTime: '3 weeks',
      technologies: ['SolidWorks / FreeCAD', 'CalculiX / ANSYS', 'ASME Y14.5 GD&T'],
      skillsLearned: ['Machine Design', 'GD&T Drawings', 'FEA Validation'],
      features: ['Lewis/AGMA gear tooth sizing', 'Stepped shaft fatigue & bearing L10 check', 'H7/g6 bearing bore & keyway GD&T', 'Housing static & modal FEA'],
      developmentSteps: [
        'Size module, tooth count, and face width for target torque and 4:1 ratio',
        'Compute radial/tangential gear loads and size shaft diameter for fatigue + keyway Kt',
        'Select deep-groove ball bearings verifying L10h > 10,000 hours',
        'Model 2-piece cast/CNC aluminum housing with bolted flange and dowel pins',
        'Run static FEA on housing bearing seats and verify safety factor >= 2.0',
        'Produce 2D GD&T drawings for shaft and housing with 3-2-1 datums and H7 fits'
      ],
      relatedTopicIds: ['mech-strength-materials', 'mech-materials-fasteners', 'mech-mechanisms', 'mech-gdt-drawings', 'mech-ansys-fea']
    },
    {
      title: 'IP67 Sealed EV Motor-Controller Enclosure (Thermal + Structural + DFMEA)',
      difficulty: 'hard',
      description: 'Deliver a production-ready IP67 cast/CNC aluminum power-electronics enclosure combining thermal heatsink sizing, O-ring gland design, random-vibration FEA, and DFMEA/DVP&R.',
      whyBuildIt: 'Mirrors real EV and aerospace hardware packaging deliverables.',
      estimatedTime: '3-4 weeks',
      technologies: ['CAD', 'CalculiX / ANSYS', 'IP67 O-Ring', 'DFMEA / DVP&R'],
      skillsLearned: ['Thermal-Mechanical Packaging', 'IP67 Sealing', 'DFMEA & DVP&R'],
      features: ['Fin heatsink & MOSFET thermal pad path', '20%-squeeze IP67 O-ring gland', 'Modal (>150 Hz) & shock FEA', '10-item DFMEA & DVP&R test plan'],
      developmentSteps: [
        'Define 60W MOSFET heat load and 55°C ambient thermal budget',
        'Design CNC/die-cast aluminum housing with external fins and internal TIM bosses',
        'Size perimeter O-ring groove for 20% compression and <80% gland fill',
        'Run static bolt-preload + 20g shock FEA and modal analysis (>150 Hz first mode)',
        'Complete 1D tolerance stack-up on PCB-to-housing TIM gap',
        'Author DFMEA and DVP&R plan covering thermal shock, random vibe, and IP67 immersion'
      ],
      relatedTopicIds: ['mech-thermal-enclosures', 'mech-ansys-fea', 'mech-tolerance-stack', 'mech-dfmea-dvpr']
    }
  ],
  interviewPreparation: [
    'Why do we add fillets to internal sharp corners, and how does stress concentration (Kt) affect brittle vs ductile materials under fatigue?',
    'Explain K-factor in sheet metal design and why holes must stay away from bend lines.',
    'List 4 critical DFM rules for plastic injection-molded parts.',
    'Compare Worst-Case and RSS tolerance stack-up analysis — when do you use each?',
    'Explain True Position at Maximum Material Condition (MMC) and what "bonus tolerance" means.',
    'Compare an ISO H7/g6 fit vs an H7/p6 fit — where would you use each on a bearing shaft?',
    'Why is bolt preload critical in a dynamically loaded bolted joint?'
  ],
  recommendedResources: [
    { title: 'NPTEL Machine Design & SOM Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'FreeCAD Official Documentation', type: 'documentation', url: 'https://wiki.freecad.org/' },
    { title: 'ASME Mechanical Engineering Standards', type: 'documentation', url: 'https://www.asme.org/' },
    { title: 'MIT OCW Mechanical Design', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
