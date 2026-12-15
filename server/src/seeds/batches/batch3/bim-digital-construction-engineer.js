module.exports = {
  slug: 'bim-digital-construction-engineer',
  title: 'BIM & Digital Construction Engineer',
  category: 'Civil & Construction',
  branches: ['Civil'],
  description: 'Deliver clash-free, data-rich infrastructure and building projects using 3D BIM authoring (Revit / Bonsai), IFC openBIM, 4D scheduling, 5D quantity take-off, and ISO 19650 CDE workflows.',
  requiredSkills: [
    '3D BIM Authoring (Revit / Bonsai-BlenderBIM)',
    'openBIM & IFC Schema Standards',
    'Clash Detection & Coordination (Navisworks)',
    '4D Construction Sequencing',
    '5D BOQ & Cost Estimation',
    'ISO 19650 Common Data Environment (CDE)',
    'Dynamo / Python BIM Automation',
    'Reality Capture (LiDAR / Point Clouds)'
  ],
  tags: ['hardware', 'design', 'management', 'civil', 'digital'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'BIM Modeler / BIM Engineer',
      'BIM Coordinator (Architecture / Structure / MEP)',
      'VDC (Virtual Design & Construction) Engineer',
      'Digital Twin & 4D/5D Planning Engineer'
    ],
    certifications: [
      'Autodesk Certified Professional: Revit for Structural/Architectural Design',
      'buildingSMART Professional Certification (openBIM Foundation)',
      'ISO 19650 BIM Information Management Training'
    ],
    typicalEmployers: [
      'Major Infrastructure & EPC Firms (L&T Construction, Tata Projects, Shapoorji Pallonji, Afcons)',
      'Global Engineering Consultancies (AECOM, AtkinsRéalis, Jacobs, WSP, Dar Al-Handasah)',
      'Specialized BIM & VDC Studios (Pinnacle Infotech, Neilsoft, Arcadis)'
    ],
    entryRoute: 'Strong civil/structural drawing literacy plus hands-on Revit/Bonsai modeling, IFC export, clash resolution reports, and Dynamo/Python quantity-takeoff automation.',
    futureOutlook: 'Metro rail, airports, smart cities, and global GCC/UK/US infrastructure mandates require ISO 19650 BIM compliance, making VDC/BIM one of the highest-growth Civil specializations.'
  },
  levels: [
    {
      level: 1,
      title: 'BIM Foundations & ISO 19650 Standards',
      description: 'CAD vs BIM, LOD 100–500, ISO 19650 CDE, and BEP.',
      topics: [
        {
          id: 'bim-iso19650',
          title: 'BIM Fundamentals, LOD 100–500 & ISO 19650 CDE',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Master Level of Development (LOD 100–500), BIM Execution Plans (BEP), EIR/OIR, and ISO 19650 Common Data Environment (WIP/Shared/Published/Archive).',
          whyItMatters: 'BIM is not just 3D drafting—it is structured information management governed by ISO 19650.',
          prerequisites: [],
          skills: ['ISO 19650', 'LOD 100-500', 'BIM Execution Plan'],
          concepts: ['WIP -> Shared -> Published CDE gates', 'LOD geometric & non-geometric info', 'EIR & BEP roles'],
          resources: [
            { title: 'buildingSMART openBIM Standards', type: 'documentation', url: 'https://www.buildingsmart.org/' },
            { title: 'NPTEL Building Information Modeling', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Draft a 2-page BIM Execution Plan (BEP) defining file naming, LOD matrix, and weekly clash cadence']
        },
        {
          id: 'bim-coords-levels',
          title: 'Project Coordinates, Grids, Levels & Shared Coordinates',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Align Architectural, Structural, and MEP models using shared survey coordinates, true north vs project north, and datum levels.',
          whyItMatters: 'Misaligned coordinate origins cause entire buildings to float meters off-site during federation.',
          prerequisites: [],
          skills: ['Shared Coordinates', 'Survey Points', 'Model Federation'],
          concepts: ['Internal origin vs Survey Point', 'True North vs Project North', 'Linking multi-discipline models'],
          resources: [
            { title: 'Autodesk Revit Documentation', type: 'documentation', url: 'https://help.autodesk.com/' }
          ],
          practiceIdeas: ['Create a coordinate-alignment checklist for linking Structural, Architectural, and MEP models']
        }
      ]
    },
    {
      level: 2,
      title: '3D Authoring & Parametric Families',
      description: 'Structural/architectural/MEP modeling, parametric families, and rebar.',
      topics: [
        {
          id: 'bim-authoring',
          title: 'Multi-Discipline 3D Authoring (Structure, Arch & MEP)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Model structural grids, columns, beams, slabs, footings, walls, and MEP duct/pipe runs with clean analytical and physical geometry.',
          whyItMatters: 'Clean element categorization (IfcBeam vs generic extrusion) is essential for downstream 5D BOQ and clash rules.',
          prerequisites: ['bim-iso19650', 'bim-coords-levels'],
          skills: ['Revit / Bonsai', 'Structural BIM', 'MEP Modeling'],
          concepts: ['Category & system families', 'Analytical vs physical structural model', 'Worksets & view templates'],
          resources: [
            { title: 'Bonsai (BlenderBIM) Docs', type: 'documentation', url: 'https://docs.bonsaibim.org/' }
          ],
          practiceIdeas: ['Model a 2-story RCC frame (footings, columns, plinth/floor beams, slabs) at LOD 300']
        },
        {
          id: 'bim-families-rebar',
          title: 'Parametric Families & 3D Rebar Detailing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Build constraint-driven parametric components (doors, gussets, precast girders) and 3D reinforcement detailing with Bar Bending Schedules (BBS).',
          whyItMatters: '3D rebar BIM catches congestion at beam-column joints before steel is cut on site.',
          prerequisites: ['bim-authoring'],
          skills: ['Parametric Families', '3D Rebar', 'Bar Bending Schedule'],
          concepts: ['Reference planes & type/instance parameters', '3D rebar cover & lap splices', 'Automated BBS extraction'],
          resources: [
            { title: 'Autodesk Revit Families Guide', type: 'documentation', url: 'https://help.autodesk.com/' }
          ],
          practiceIdeas: ['Build a parametric footing or girder family with configurable dimensions and schedule parameters']
        }
      ]
    },
    {
      level: 3,
      title: 'openBIM (IFC) & Clash Coordination',
      description: 'IFC4 schema, BCF issue tracking, and Navisworks/Solibri clash resolution.',
      topics: [
        {
          id: 'bim-ifc-bcf',
          title: 'openBIM, IFC4 Schema & BCF Issue Workflows',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Export and validate IFC2x3/IFC4 models, map property sets (Psets), and exchange clash issues via BIM Collaboration Format (BCF).',
          whyItMatters: 'Public infrastructure clients mandate vendor-neutral IFC deliverables for 50-year asset operations.',
          prerequisites: ['bim-authoring'],
          skills: ['IFC4', 'openBIM', 'BCF'],
          concepts: ['IfcProject -> IfcSite -> IfcBuilding -> IfcStorey', 'Property sets (Psets) & classification', 'BCF viewpoint issue tracking'],
          resources: [
            { title: 'buildingSMART IFC Documentation', type: 'documentation', url: 'https://www.buildingsmart.org/' }
          ],
          practiceIdeas: ['Inspect an exported .ifc file with IfcOpenShell in Python to list all beams and total concrete volume']
        },
        {
          id: 'bim-clash-detection',
          title: 'Federated Clash Detection & Resolution (Navisworks)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Run hard, clearance, and soft clash matrices (Structure vs MEP ducts/pipes), group clashes by grid/level, and lead coordination reviews.',
          whyItMatters: 'Resolving MEP-vs-beam clashes digitally saves lakhs in site core-cutting and rework.',
          prerequisites: ['bim-ifc-bcf'],
          skills: ['Clash Detection', 'Navisworks', 'MEP Coordination'],
          concepts: ['Hard vs clearance clashes', 'Clash matrix prioritization', 'Rerouting & sleeve coordination'],
          resources: [
            { title: 'Autodesk Navisworks Docs', type: 'documentation', url: 'https://help.autodesk.com/' }
          ],
          practiceIdeas: ['Create a 4×4 discipline clash matrix and write resolution rules for 10 sample Structure-vs-HVAC clashes']
        }
      ]
    },
    {
      level: 4,
      title: '4D Scheduling & 5D Quantity Take-Off (QTO)',
      description: 'Linking BIM to Primavera/MS Project schedules and automated BOQs.',
      topics: [
        {
          id: 'bim-4d-scheduling',
          title: '4D BIM Construction Sequencing & Site Logistics',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Link 3D BIM elements to CPM activities (Primavera P6 / MS Project) to visualize pour sequences, crane swings, and schedule bottlenecks.',
          whyItMatters: '4D simulations expose spatial access conflicts and crane reach issues months before excavation.',
          prerequisites: ['bim-authoring'],
          skills: ['4D BIM', 'Construction Sequencing', 'Site Logistics'],
          concepts: ['WBS-to-BIM ID mapping', 'Pour-strip & formwork cycling', 'Temporary works & crane swing'],
          resources: [
            { title: 'NPTEL Construction Planning & Control', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Map a 15-activity RCC superstructure schedule to building storey/zone IDs for 4D sequencing']
        },
        {
          id: 'bim-5d-qto',
          title: '5D BIM Quantity Take-Off (QTO) & BOQ Automation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Extract reliable concrete, formwork, steel, and finishing quantities directly from BIM models and reconcile against tender BOQs.',
          whyItMatters: 'Model-based QTO eliminates manual spreadsheet take-off errors and updates instantly on design revisions.',
          prerequisites: ['bim-ifc-bcf'],
          skills: ['5D BIM', 'Quantity Take-Off', 'BOQ Reconciliation'],
          concepts: ['Net vs gross volume deductions', 'Uniformat / MasterFormat coding', 'Revision delta quantity tracking'],
          resources: [
            { title: 'buildingSMART QTO Standards', type: 'documentation', url: 'https://www.buildingsmart.org/' }
          ],
          practiceIdeas: ['Write a Python IfcOpenShell script generating a storey-wise concrete & wall area BOQ CSV from an IFC file']
        }
      ]
    },
    {
      level: 5,
      title: 'BIM Automation, Reality Capture & Digital Twins',
      description: 'Dynamo/IfcOpenShell scripting, laser scanning, and asset handover.',
      topics: [
        {
          id: 'bim-automation',
          title: 'BIM Automation with Dynamo & Python (IfcOpenShell)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Automate repetitive tasks—room numbering, parameter auditing, sheet creation, and IFC validation—using Dynamo or Python IfcOpenShell.',
          whyItMatters: 'BIM Coordinators who can script save teams hundreds of hours on large metro/airport models.',
          prerequisites: ['bim-ifc-bcf', 'bim-5d-qto'],
          skills: ['Dynamo', 'IfcOpenShell', 'Python'],
          concepts: ['Visual node graphs vs Python', 'Automated QA/QC model health checks', 'Batch parameter population'],
          resources: [
            { title: 'IfcOpenShell Python Docs', type: 'documentation', url: 'https://docs.ifcopenshell.org/' }
          ],
          practiceIdeas: ['Build an automated IFC model-health checker flagging missing fire-rating or level assignments']
        },
        {
          id: 'bim-reality-capture',
          title: 'Reality Capture: LiDAR Point Clouds, Drones & Scan-to-BIM',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Process terrestrial LiDAR and drone photogrammetry point clouds (.e57/.las) for as-built verification and Scan-to-BIM.',
          whyItMatters: 'Retrofits, tunnels, and progress tracking compare live point clouds against the design BIM.',
          prerequisites: ['bim-coords-levels', 'bim-clash-detection'],
          skills: ['Scan-to-BIM', 'Point Clouds', 'As-Built Deviation'],
          concepts: ['Registration & coordinate tie-in', 'Level-of-Accuracy (LOA)', 'As-built vs design deviation heatmap'],
          resources: [
            { title: 'NPTEL Surveying & Geomatics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Document a Scan-to-BIM workflow checking column plumbness from a point cloud against BIM']
        },
        {
          id: 'bim-cobie-twin',
          title: '6D/7D Asset Handover (COBie) & Digital Twins',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Structure COBie operations/maintenance spreadsheets and connect BIM geometry to BMS/IoT facility sensors.',
          whyItMatters: 'Owners increasingly demand clean COBie asset data at project handover for lifecycle facility management.',
          prerequisites: ['bim-iso19650', 'bim-ifc-bcf'],
          skills: ['COBie', 'Asset Management', 'Digital Twins'],
          concepts: ['COBie Facility/Floor/Space/Type/Component', 'Asset tagging & warranties', 'BIM + IoT telemetry'],
          resources: [
            { title: 'buildingSMART Asset Operations', type: 'documentation', url: 'https://www.buildingsmart.org/' }
          ],
          practiceIdeas: ['Extract Equipment Type and Component tables from an IFC model into COBie-style CSVs']
        }
      ]
    },
    {
      level: 6,
      title: 'Infrastructure BIM & Model QA',
      description: 'Civil 3D/IFC4.3 bridges/roads and automated IDS validation.',
      topics: [
        {
          id: 'bim-infra-ifc43',
          title: 'Linear Infrastructure BIM (Bridges, Metro & Roads - IFC 4.3)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Understand horizontal/vertical alignments, corridor modeling, viaduct piers/girders, and IFC 4.3 spatial structures.',
          whyItMatters: 'India’s biggest BIM hiring comes from metro rail, expressways, and railway station projects.',
          prerequisites: ['bim-coords-levels', 'bim-ifc-bcf'],
          skills: ['Infrastructure BIM', 'IFC 4.3', 'Corridor Modeling'],
          concepts: ['Horizontal/vertical alignment chainage', 'Viaduct pier & segmental box-girder', 'GIS-to-BIM integration'],
          resources: [
            { title: 'buildingSMART IFC 4.3 Infrastructure', type: 'documentation', url: 'https://www.buildingsmart.org/' }
          ],
          practiceIdeas: ['Map out an IfcBridge spatial hierarchy from abutment/pier foundations to deck superstructure']
        },
        {
          id: 'bim-ids-qa',
          title: 'Automated Model QA with IDS (Information Delivery Specification)',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Author machine-readable IDS rules verifying every IFC entity has required classification, material, and fire/structural properties.',
          whyItMatters: 'Replaces manual visual model checking with deterministic, auditable compliance gates.',
          prerequisites: ['bim-automation'],
          skills: ['IDS Validation', 'BIM QA/QC', 'openBIM'],
          concepts: ['IDS applicability & requirements', 'Automated IFC compliance gate', 'CDE submission scoring'],
          resources: [
            { title: 'buildingSMART IDS Standard', type: 'documentation', url: 'https://www.buildingsmart.org/' }
          ],
          practiceIdeas: ['Write a Python IfcOpenShell validator checking that every IfcWall and IfcSlab has non-empty material & load-bearing tags']
        },
        {
          id: 'bim-drawings-sheets',
          title: 'GFC Construction Drawing Extraction & Shop Drawings',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Generate Good-For-Construction (GFC) plans, sections, callouts, and schedules directly from the coordinated 3D BIM model.',
          whyItMatters: 'Site contractors still build from coordinated 2D GFC sheets; keeping sheets linked to the 3D model prevents version mismatch.',
          prerequisites: ['bim-authoring', 'bim-clash-detection'],
          skills: ['GFC Drawings', 'View Templates', 'Schedules'],
          concepts: ['Single-source-of-truth 2D/3D views', 'Tagging & dimensioning standards', 'Revision clouds & transmittals'],
          resources: [
            { title: 'Autodesk Revit Documentation', type: 'documentation', url: 'https://help.autodesk.com/' }
          ],
          practiceIdeas: ['Produce a coordinated structural column layout + beam schedule sheet set from a 3D BIM model']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'ISO 19650 BIM Execution Plan (BEP) & Coordinate Setup',
      difficulty: 'easy',
      description: 'Author a complete ISO 19650-aligned BIM Execution Plan with file-naming conventions, LOD 100–400 matrix, CDE workflow, and shared coordinate setup guide.',
      whyBuildIt: 'Shows employers you understand BIM governance and standards, not just button-clicking.',
      estimatedTime: '1 week',
      technologies: ['ISO 19650', 'LOD Matrix', 'Markdown / Docs'],
      skillsLearned: ['BIM Governance', 'ISO 19650 CDE', 'BEP Authoring'],
      features: ['Standardized file-naming convention', 'Discipline LOD 100–400 responsibility matrix', 'WIP/Shared/Published CDE diagram', 'Weekly clash coordination protocol'],
      developmentSteps: [
        'Define project scope (e.g. G+5 commercial building) and participating disciplines',
        'Create ISO 19650 container naming standard (Project-Originator-Volume-Level-Type-Role-Number)',
        'Build a discipline-by-stage LOD responsibility matrix',
        'Document shared survey point and project base point alignment rules',
        'Define clash tolerance rules and BCF issue SLA turnaround times',
        'Package as a clean, client-ready BEP template'
      ],
      relatedTopicIds: ['bim-iso19650', 'bim-coords-levels']
    },
    {
      title: '3D Structural + Architectural BIM Model (LOD 300) with IFC Export',
      difficulty: 'easy',
      description: 'Model a G+2 RCC framed building in Bonsai (BlenderBIM) or Revit with footings, columns, beams, slabs, walls, and stairs, exported cleanly to IFC4.',
      whyBuildIt: 'Establishes core 3D BIM modeling and clean IFC classification skills.',
      estimatedTime: '1-2 weeks',
      technologies: ['Bonsai (BlenderBIM) / Revit', 'IFC4'],
      skillsLearned: ['3D BIM Authoring', 'IFC Classification', 'Model Organization'],
      features: ['Grid & storey datum setup', 'Structural RCC frame + architectural walls/openings', 'Proper IfcColumn/IfcBeam/IfcSlab types', 'Zero orphan geometry on IFC validation'],
      developmentSteps: [
        'Set up structural grids (X/Y) and storey levels (Foundation, Plinth, GF, FF, Terrace)',
        'Model isolated footings, columns, plinth beams, floor beams, and slabs',
        'Add exterior/interior walls, doors, windows, and staircase',
        'Assign structural materials (M25 concrete, Fe500 steel) and load-bearing properties',
        'Export to IFC4 and inspect spatial hierarchy in an IFC viewer',
        'Verify clean element counts per storey'
      ],
      relatedTopicIds: ['bim-authoring', 'bim-ifc-bcf']
    },
    {
      title: 'Python IfcOpenShell 5D BOQ & Model Health Auditor',
      difficulty: 'medium',
      description: 'Write a Python script using IfcOpenShell that parses any IFC4 building model, audits missing properties/classifications, and exports a storey-wise 5D BOQ CSV.',
      whyBuildIt: 'Proves high-value BIM automation and 5D QTO skills without expensive proprietary plugins.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'IfcOpenShell', 'Pandas'],
      skillsLearned: ['IfcOpenShell', '5D Quantity Take-Off', 'Automated Model QA'],
      features: ['Storey-wise concrete volume & wall area BOQ', 'Missing material/Pset QA audit report', 'Element count & anomaly summary', 'CSV/Markdown output'],
      developmentSteps: [
        'Load an IFC4 model using ifcopenshell.open()',
        'Traverse IfcBuildingStorey containment to group columns, beams, slabs, and walls',
        'Extract NetVolume and NetArea quantities from Qto_*BaseQuantities or geometry',
        'Flag elements missing material assignments, names, or IfcLoadBearing properties',
        'Aggregate quantities into a cost-ready BOQ CSV with unit-rate placeholders',
        'Test on 2 sample IFC models and verify volumes against manual checks'
      ],
      relatedTopicIds: ['bim-5d-qto', 'bim-automation', 'bim-ids-qa']
    },
    {
      title: 'Multi-Discipline Clash Coordination & BCF Issue Tracker',
      difficulty: 'medium',
      description: 'Federate Structural and MEP (HVAC duct + plumbing pipe) IFC models, run a clash matrix, resolve conflicts, and generate a BCF/HTML coordination report.',
      whyBuildIt: 'Clash coordination is the #1 daily responsibility of a BIM Coordinator.',
      estimatedTime: '2 weeks',
      technologies: ['Navisworks / Bonsai / BIMcollab', 'IFC4', 'BCF'],
      skillsLearned: ['Clash Detection', 'MEP-Structure Coordination', 'BCF Reporting'],
      features: ['Federated Structure + MEP model', 'Hard & 50mm clearance clash rules', 'Grouped clashes by grid & level', 'Before/after resolution viewpoints'],
      developmentSteps: [
        'Create or combine a structural frame IFC with an MEP duct/pipe run containing intentional clashes',
        'Configure clash test pairs (Beams vs Ducts, Slabs vs Pipes, Columns vs Trays)',
        'Run clash detection and group duplicate clashes by intersection zone',
        'Propose engineering resolutions (beam sleeve, soffit drop, duct offset)',
        'Update the model, re-run clash check to verify zero critical clashes',
        'Export BCF/PDF clash resolution report with status tracking'
      ],
      relatedTopicIds: ['bim-clash-detection', 'bim-ifc-bcf']
    },
    {
      title: '4D Construction Sequence + 5D Cash-Flow Simulator from IFC',
      difficulty: 'hard',
      description: 'Link an IFC4 structural model to a Primavera/CPM construction schedule in Python/4D viewer to simulate weekly progress, S-curve cash flow, and pour-zone bottlenecks.',
      whyBuildIt: 'Unites 3D BIM, 4D time, and 5D cost into an executive-ready VDC portfolio project.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'IfcOpenShell', 'Pandas', 'Matplotlib'],
      skillsLearned: ['4D Sequencing', '5D Cash-Flow S-Curve', 'VDC Integration'],
      features: ['WBS-to-IFC element ID mapping', 'Weekly concrete pour & rebar tonnage schedule', 'Planned vs actual S-curve cost chart', 'Critical-path delay impact simulation'],
      developmentSteps: [
        'Tag IFC elements with WBS/pour-zone IDs (e.g. Z1-FND, Z1-GF-COL, Z1-FF-SLAB)',
        'Create a CPM activity schedule with durations, predecessors, and unit cost rates',
        'Compute weekly cumulative concrete volume, formwork area, and cost cash-flow',
        'Plot the 5D planned S-curve and resource histogram',
        'Simulate a 2-week foundation delay and quantify critical-path milestone shift',
        'Publish 4D/5D dashboard outputs and methodology'
      ],
      relatedTopicIds: ['bim-4d-scheduling', 'bim-5d-qto', 'bim-automation']
    }
  ],
  interviewPreparation: [
    'Explain the four CDE states in ISO 19650 (WIP, Shared, Published, Archive) and what gates transition between them.',
    'What is the difference between LOD 200, LOD 300, LOD 350, and LOD 400?',
    'How do you align coordinates when Architectural, Structural, and MEP models are created in different teams?',
    'Explain the difference between a hard clash, a clearance (soft) clash, and a 4D workflow clash.',
    'What is IFC, and why is openBIM important for public infrastructure projects?',
    'How do you verify that 5D BIM quantity take-offs match tender BOQ measurement rules (e.g. IS 1200)?',
    'Give an example of a repetitive BIM task you would automate with Dynamo or Python IfcOpenShell.'
  ],
  recommendedResources: [
    { title: 'buildingSMART openBIM & IFC Standards', type: 'documentation', url: 'https://www.buildingsmart.org/' },
    { title: 'IfcOpenShell Python Documentation', type: 'documentation', url: 'https://docs.ifcopenshell.org/' },
    { title: 'Bonsai (BlenderBIM) Documentation', type: 'documentation', url: 'https://docs.bonsaibim.org/' },
    { title: 'NPTEL Building Information Modeling', type: 'course', url: 'https://nptel.ac.in/' }
  ]
};
