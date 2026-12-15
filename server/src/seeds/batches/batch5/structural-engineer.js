module.exports = {
  slug: 'structural-engineer',
  title: 'Structural Design Engineer (RCC, Steel & Seismic)',
  category: 'Civil & Construction',
  branches: ['Civil'],
  description: 'Analyze and design safe, economical buildings, bridges, and industrial structures—covering structural mechanics, IS 456 RCC, IS 800 steel, IS 1893 seismic, foundations, and ETABS/STAAD modeling.',
  requiredSkills: [
    'Structural Analysis (SFD, BMD, Indeterminate Frames)',
    'RCC Design (IS 456:2000 & SP 16)',
    'Steel Design (IS 800:2007 Limit State)',
    'Seismic & Wind Engineering (IS 1893 / IS 875)',
    'Ductile Detailing (IS 13920)',
    'Geotechnical & Foundation Design',
    'ETABS / STAAD.Pro / SAFE Modeling',
    'BBS & Structural Detailing'
  ],
  tags: ['hardware', 'math-heavy', 'design', 'civil', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Structural Design Engineer (Buildings / High-Rise)',
      'Bridge & Infrastructure Structural Engineer',
      'Industrial Steel / PEB Design Engineer',
      'Geotechnical & Foundation Engineer'
    ],
    certifications: [
      'NPTEL Design of Reinforced Concrete & Steel Structures',
      'ETABS / STAAD.Pro Structural Analysis Proficiency',
      'IS 1893 & IS 13920 Seismic Design Workshops'
    ],
    typicalEmployers: [
      'Infrastructure & EPC Giants (L&T Construction, Tata Projects, Shapoorji Pallonji, Afcons, Dilip Buildcon)',
      'Global Structural Consultancies (AECOM, WSP, AtkinsRéalis, Jacobs, Thornton Tomasetti, Dar)',
      'PEB & Specialist Structural Firms (Kirby, Zamil, Tata Consulting Engineers, STUP)'
    ],
    entryRoute: 'Master hand calculations (SFD/BMD, portal frame, IS 456 singly/doubly reinforced beams, columns) before touching ETABS/STAAD; build a documented G+5 seismic ETABS/Python design project verified with manual equilibrium checks.',
    futureOutlook: 'Metro viaducts, high-speed rail, tall urban towers, and industrial PEB warehouses in India require structural engineers who combine IS-code rigor with performance-based seismic design.'
  },
  levels: [
    {
      level: 1,
      title: 'Structural Mechanics & Load Estimation',
      description: 'SFD/BMD, indeterminate beams/frames, and IS 875 gravity & wind loads.',
      topics: [
        {
          id: 'civ-structural-mechanics',
          title: 'Structural Mechanics, SFD/BMD & Indeterminate Analysis',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Draw SFD/BMD for beams and portal frames, compute deflections (moment-area, virtual work), and solve indeterminate structures via slope-deflection and stiffness methods.',
          whyItMatters: 'If you cannot sketch the deflected shape and approximate BMD of a frame by hand, you cannot spot errors in ETABS/STAAD.',
          prerequisites: [],
          skills: ['Structural Mechanics', 'SFD / BMD', 'Indeterminate Frames'],
          concepts: ['Inflection points & deflected shape', 'Moment distribution & stiffness matrix', 'Influence lines for moving loads'],
          resources: [
            { title: 'NPTEL Structural Analysis', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Structural Mechanics', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Sketch the deflected shape and BMD of a 2-bay portal frame under lateral wind load by hand and verify in Python']
        },
        {
          id: 'civ-loads-is875',
          title: 'Gravity, Live & Wind Loads (IS 875 Parts 1–3)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Compute dead loads, occupancy live-load reductions, tributary load areas (one-way vs two-way slabs), and basic/design wind pressures per IS 875 Part 3.',
          whyItMatters: 'Load-path errors at the start invalidate every downstream beam, column, and footing size.',
          prerequisites: [],
          skills: ['IS 875 Loads', 'Wind Load', 'Load Path'],
          concepts: ['One-way vs two-way slab load transfer', 'Wind terrain/height k2 & Cp coefficients', 'Limit State load combinations'],
          resources: [
            { title: 'BIS Indian Standards Portal', type: 'documentation', url: 'https://www.bis.gov.in/' }
          ],
          practiceIdeas: ['Calculate design wind pressure pz at 30m height in Terrain Category 3 for a coastal city per IS 875-3']
        }
      ]
    },
    {
      level: 2,
      title: 'Reinforced Concrete (RCC) Design — IS 456',
      description: 'Limit state flexure, shear, torsion, slabs, columns, and detailing.',
      topics: [
        {
          id: 'civ-rcc-design',
          title: 'RCC Limit State Design: Beams, Slabs & Shear (IS 456)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 20,
          description: 'Design singly/doubly reinforced rectangular and flanged beams, shear stirrups, torsion, one-way/two-way slabs, and deflection/crack-width checks per IS 456.',
          whyItMatters: 'IS 456 limit-state flexure, shear, and development length are the bread and butter of Indian structural design.',
          prerequisites: ['civ-structural-mechanics', 'civ-loads-is875'],
          skills: ['IS 456 RCC', 'Beam & Slab Design', 'Shear & Torsion'],
          concepts: ['xu_max/d balanced vs under-reinforced', 'IS 456 Table 19/20 shear design', 'Span-to-effective-depth deflection control'],
          resources: [
            { title: 'NPTEL Design of Reinforced Concrete', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Design a continuous 6m T-beam for flexure and shear per IS 456 and verify xu < xu_max']
        },
        {
          id: 'civ-rcc-columns-slabs',
          title: 'RCC Columns (Uniaxial/Biaxial), Shear Walls & Stairs',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design short and slender columns using SP 16 P-M interaction charts, Bresler biaxial bending check, flat-slab punching shear, and shear walls.',
          whyItMatters: 'Column compression-bending failure or flat-slab punching causes progressive building collapse.',
          prerequisites: ['civ-rcc-design'],
          skills: ['SP 16 Interaction Charts', 'Biaxial Columns', 'Punching Shear'],
          concepts: ['P-M interaction curve & balanced point', 'Bresler load-contour biaxial check', 'Flat slab perimeter punching shear'],
          resources: [
            { title: 'NPTEL Advanced Concrete Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Check a 450×450 mm M30/Fe500 column under Pu=1800 kN, Mux=120 kNm, Muy=80 kNm using Bresler formula']
        }
      ]
    },
    {
      level: 3,
      title: 'Structural Steel & Connections — IS 800',
      description: 'Tension/compression buckling, plate girders, bolted/welded joints, and PEB.',
      topics: [
        {
          id: 'civ-steel-design',
          title: 'Structural Steel Members: Buckling, Beams & Trusses (IS 800)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Classify plastic/compact/semi-compact sections, design compression struts (buckling curves a–d), laterally restrained/unrestrained beams (LTB), and roof trusses.',
          whyItMatters: 'Slender steel members fail by elastic/inelastic buckling or lateral-torsional buckling long before material yield.',
          prerequisites: ['civ-structural-mechanics', 'civ-loads-is875'],
          skills: ['IS 800 Steel', 'Buckling & LTB', 'Industrial Trusses'],
          concepts: ['Section classification (Class 1–4)', 'Effective length & buckling curves', 'Lateral-torsional buckling (LTB)'],
          resources: [
            { title: 'NPTEL Design of Steel Structures', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Design an ISMB beam checked for bending, shear, web crippling, and lateral-torsional buckling']
        },
        {
          id: 'civ-steel-connections',
          title: 'Bolted & Welded Steel Connections & Base Plates',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Design bearing/HSFG bolted shear and moment end-plate connections, fillet/butt welds, gusset plates, and column base plates.',
          whyItMatters: 'Steel structures fail at connections, not mid-span; eccentric bolt groups and prying action must be checked.',
          prerequisites: ['civ-steel-design'],
          skills: ['Steel Connections', 'HSFG Bolts', 'Welds & Base Plates'],
          concepts: ['Bearing vs HSFG slip-critical bolts', 'Eccentric bolt group instantaneous center', 'Column base-plate bearing & anchor bolts'],
          resources: [
            { title: 'IS 800 / Steel Design Resources', type: 'documentation', url: 'https://www.bis.gov.in/' }
          ],
          practiceIdeas: ['Design an eccentric bracket plate with 6 M20 Class 8.8 bolts carrying vertical + moment load']
        }
      ]
    },
    {
      level: 4,
      title: 'Seismic Engineering & Ductile Detailing',
      description: 'IS 1893 response spectrum, story drift, soft story, and IS 13920 detailing.',
      topics: [
        {
          id: 'civ-seismic-1893',
          title: 'Earthquake Engineering & Response Spectrum (IS 1893)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Compute seismic weight, fundamental period, base shear (Vb), Response Spectrum modal superposition (CQC/SRSS), torsion, and inter-story drift (<0.004h).',
          whyItMatters: 'Most of India lies in Seismic Zones III–V; improper mass participation or soft stories cause catastrophic collapses.',
          prerequisites: ['civ-rcc-columns-slabs'],
          skills: ['IS 1893 Seismic', 'Response Spectrum', 'Story Drift'],
          concepts: ['Equivalent Static vs Response Spectrum', '90% modal mass participation', 'Soft story, torsion & P-Delta checks'],
          resources: [
            { title: 'NPTEL Earthquake Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute IS 1893 base shear and vertical lateral-force distribution for a 5-story Zone IV building']
        },
        {
          id: 'civ-ductile-13920',
          title: 'Seismic Ductile Detailing (IS 13920) & Strong-Column Weak-Beam',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Enforce strong-column weak-beam (sum Mc >= 1.4 sum Mb), special confining hoops in plastic hinge zones, and shear-wall boundary elements.',
          whyItMatters: 'Without ductile confinement and strong-column weak-beam checks, concrete columns shatter during strong earthquakes.',
          prerequisites: ['civ-seismic-1893'],
          skills: ['IS 13920', 'Ductile Detailing', 'Strong-Column Weak-Beam'],
          concepts: ['Strong-column weak-beam (1.4x ratio)', 'Confining stirrup spacing (d/4, 100mm)', 'Shear wall boundary elements'],
          resources: [
            { title: 'IITK NICEE Earthquake Engineering', type: 'documentation', url: 'https://www.nicee.org/' }
          ],
          practiceIdeas: ['Verify strong-column weak-beam flexural capacity ratio at an interior G+4 beam-column joint']
        }
      ]
    },
    {
      level: 5,
      title: 'Foundations & ETABS / STAAD Modeling',
      description: 'Shallow/pile foundations, soil-structure interaction, and FE analysis.',
      topics: [
        {
          id: 'civ-foundations',
          title: 'Geotechnical & Foundation Design (Isolated, Combined, Raft & Piles)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Size isolated/combined footings for net SBC and one-way/two-way punching shear, rigid vs flexible mat foundations, and pile group capacity.',
          whyItMatters: 'Differential foundation settlement cracks superstructures even when beams and columns are over-designed.',
          prerequisites: ['civ-rcc-columns-slabs'],
          skills: ['Foundation Design', 'Isolated & Raft Footings', 'Pile Foundations'],
          concepts: ['Gross vs net Safe Bearing Capacity (SBC)', 'Eccentric footing zero-tension check', 'Pile group efficiency & settlement'],
          resources: [
            { title: 'NPTEL Foundation Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Design an isolated sloped/pad footing under axial load + biaxial moment checking SBC and punching shear']
        },
        {
          id: 'civ-etabs-staad',
          title: 'ETABS / STAAD.Pro 3D Modeling, Diaphragms & Verification',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build clean 3D structural models with cracked section modifiers (0.35 Ig beams, 0.70 Ig columns), rigid diaphragms, load combos, and equilibrium checks.',
          whyItMatters: 'Garbage-in-garbage-out in ETABS/STAAD happens when engineers skip cracked stiffness modifiers and base-reaction checks.',
          prerequisites: ['civ-rcc-columns-slabs', 'civ-seismic-1893'],
          skills: ['ETABS', 'STAAD.Pro', 'Model Verification'],
          concepts: ['Cracked-section stiffness modifiers', 'Rigid vs semi-rigid floor diaphragms', 'Base shear scaling & manual equilibrium'],
          resources: [
            { title: 'NPTEL Computer Aided Structural Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Audit an ETABS/STAAD model checklist verifying sum of vertical reactions equals manual gravity load']
        }
      ]
    },
    {
      level: 6,
      title: 'Bridges, Prestressing & Structural Detailing',
      description: 'Prestressed concrete (PSC) bridges, PEB sheds, and BBS detailing.',
      topics: [
        {
          id: 'civ-psc-bridges',
          title: 'Prestressed Concrete (PSC) & Bridge Substructure Basics',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Understand pre-tensioning vs post-tensioning, prestress losses, Magnel diagrams, IRC Class A/70R live loads, and elastomeric bearings.',
          whyItMatters: 'Metro viaducts, flyovers, and long-span buildings rely heavily on post-tensioned PSC girders and slabs.',
          prerequisites: ['civ-rcc-design'],
          skills: ['Prestressed Concrete', 'Bridge IRC Loads', 'Prestress Losses'],
          concepts: ['Transfer vs service stress limits', 'Friction, anchorage & creep/shrinkage losses', 'IRC Class A / 70R moving loads'],
          resources: [
            { title: 'NPTEL Prestressed Concrete Structures', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute immediate and time-dependent prestress losses for a post-tensioned 25m bridge girder']
        },
        {
          id: 'civ-bbs-drawings',
          title: 'Structural GFC Drawings, Bar Bending Schedules (BBS) & Audits',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Prepare column/beam/slab structural GFC drawings, anchorage/lap lengths (Ld), BBS steel tonnage, and peer-review checklists.',
          whyItMatters: 'Clear structural drawings prevent site reinforcement errors and speed up steel procurement.',
          prerequisites: ['civ-rcc-design', 'civ-ductile-13920'],
          skills: ['Structural Drawings', 'Bar Bending Schedule', 'QA Peer Review'],
          concepts: ['Development length (Ld) & lap zones', 'Beam curtailment & stirrup hooks', 'BBS cutting length & wastage'],
          resources: [
            { title: 'IITK NICEE Detailing Guides', type: 'documentation', url: 'https://www.nicee.org/' }
          ],
          practiceIdeas: ['Generate a Bar Bending Schedule (BBS) and total steel kg/m^3 ratio for a 5m × 4m two-way slab + edge beams']
        },
        {
          id: 'civ-peb-industrial',
          title: 'Pre-Engineered Buildings (PEB) & Crane-Girder Basics',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Design tapered built-up PEB portal frames, Z/C cold-formed purlins, wind bracing, and EOT crane-girder fatigue/deflection checks.',
          whyItMatters: 'Warehouses, EV factories, and logistics parks across India are built as PEB steel sheds.',
          prerequisites: ['civ-steel-design', 'civ-loads-is875'],
          skills: ['PEB Design', 'Cold-Formed Purlins', 'Crane Girders'],
          concepts: ['Tapered web built-up rafters', 'X-bracing & longitudinal wind load', 'EOT crane wheel impact & surge'],
          resources: [
            { title: 'NPTEL Steel Structures', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Size Z-purlins under gravity + wind uplift reversal for a 24m span industrial PEB shed']
        },
        {
          id: 'civ-retaining-water',
          title: 'Retaining Walls & Water-Retaining Structures (IS 3370)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Check cantilever retaining walls for overturning, sliding, and bearing pressure; design crack-free liquid-retaining tanks per IS 3370.',
          whyItMatters: 'Basement retaining walls and overhead/underground water tanks are part of almost every building project.',
          prerequisites: ['civ-rcc-design', 'civ-foundations'],
          skills: ['Retaining Walls', 'IS 3370 Tanks', 'Earth Pressure'],
          concepts: ['Rankine active/passive earth pressure', 'Sliding (1.4) & overturning stability', 'IS 3370 0.2mm crack-width limit'],
          resources: [
            { title: 'NPTEL Geotechnical & Foundation Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Check overturning, sliding, and base bearing pressure for a 4.5m cantilever retaining wall']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'IS 456 RCC Beam, Column & Footing Limit-State Solver in Python',
      difficulty: 'easy',
      description: 'Build a Python structural design tool automating IS 456 singly/doubly reinforced beam flexure/shear, Bresler biaxial column check, and isolated footing SBC + punching shear.',
      whyBuildIt: 'Proves first-principles mastery of IS 456 calculations behind commercial software.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'IS 456:2000', 'NumPy'],
      skillsLearned: ['IS 456 Flexure & Shear', 'Biaxial Column Check', 'Footing Design'],
      features: ['Singly/doubly reinforced beam solver', 'IS 456 Table 19 tau_c interpolation', 'Bresler P-Mux-Muy check', 'Isolated footing one-way & two-way shear'],
      developmentSteps: [
        'Implement IS 456 parabolic-rectangular concrete stress block parameters for M20–M40 and Fe415/Fe500',
        'Solve required Ast, xu/d check, and stirrup spacing for given Mu and Vu',
        'Implement Bresler biaxial column interaction check against SP 16 capacities',
        'Size an isolated footing checking gross/net pressure, one-way shear at d, and punching at d/2',
        'Validate all outputs against 3 solved textbook examples',
        'Print a clean formatted calculation sheet'
      ],
      relatedTopicIds: ['civ-rcc-design', 'civ-rcc-columns-slabs', 'civ-foundations']
    },
    {
      title: 'IS 800 Steel Truss & Eccentric Bolted Connection Designer',
      difficulty: 'easy',
      description: 'Create a Python tool designing an industrial steel roof truss (dead + live + IS 875 wind uplift) and an eccentric bolted bracket connection per IS 800:2007.',
      whyBuildIt: 'Covers steel buckling, wind uplift reversal, and connection design.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'IS 800:2007', 'IS 875 Part 3'],
      skillsLearned: ['Steel Buckling', 'Wind Uplift Reversal', 'Bolted Connections'],
      features: ['IS 875-3 wind pressure & Cp uplift', 'IS 800 buckling curve a–d solver', 'Member compression/tension reversal check', 'Eccentric bolt group shear + moment check'],
      developmentSteps: [
        'Compute design wind uplift and gravity loads on a 15m Fink/Pratt roof truss',
        'Solve member axial forces across gravity and wind-uplift load combinations',
        'Check compression and tension-reversal slenderness & buckling capacity per IS 800',
        'Design an eccentric 6-bolt gusset/bracket connection using vector shear + torsion',
        'Verify bolt bearing, shear, and block shear capacity',
        'Output member schedule and bolt layout summary'
      ],
      relatedTopicIds: ['civ-loads-is875', 'civ-steel-design', 'civ-steel-connections']
    },
    {
      title: 'IS 1893 Seismic Base Shear & Ductile Joint (IS 13920) Analyzer',
      difficulty: 'medium',
      description: 'Implement an Equivalent Static + Modal Response Spectrum (SRSS/CQC) seismic solver in Python for a 5-story RCC frame, checking story drift and IS 13920 strong-column weak-beam.',
      whyBuildIt: 'Demonstrates earthquake engineering physics and ductile detailing compliance.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'NumPy', 'IS 1893', 'IS 13920'],
      skillsLearned: ['Modal Response Spectrum', 'Story Drift', 'Ductile Detailing'],
      features: ['5-story shear-building stiffness/mass matrix', 'Eigenvalue periods & mode shapes', 'IS 1893 Sa/g spectrum & SRSS base shear', 'IS 13920 1.4x joint capacity check'],
      developmentSteps: [
        'Formulate 5×5 lateral stiffness [K] and seismic mass [M] matrices',
        'Solve generalized eigenvalue problem for natural periods and mode shapes',
        'Compute modal participation factors and IS 1893 design spectrum ordinates',
        'Combine modal shears/drifts via SRSS and verify 0.004h drift limit',
        'Check IS 13920 strong-column weak-beam (sum Mc >= 1.4 sum Mb) at a typical joint',
        'Plot first 3 mode shapes and story drift envelope'
      ],
      relatedTopicIds: ['civ-structural-mechanics', 'civ-seismic-1893', 'civ-ductile-13920']
    },
    {
      title: 'G+5 Seismic RCC Building Design & Verification Dossier (ETABS/STAAD)',
      difficulty: 'medium',
      description: 'Model, analyze, and design a G+5 commercial/residential RCC frame in Zone IV with cracked-section modifiers, response spectrum scaling, foundation sizing, and manual equilibrium checks.',
      whyBuildIt: 'The flagship portfolio deliverable expected by structural consultancies (AECOM, WSP, L&T).',
      estimatedTime: '3 weeks',
      technologies: ['ETABS / STAAD.Pro', 'IS 456 / 1893 / 13920', 'Hand Verification'],
      skillsLearned: ['3D FE Structural Modeling', 'Response Spectrum Scaling', 'Model QA'],
      features: ['Cracked modifiers (0.35 Ig / 0.70 Ig)', 'Base shear scaling (Vb_dyn >= Vb_stat)', 'Drift, torsion & P-Delta checks', 'Manual gravity reaction & 1-beam hand verification'],
      developmentSteps: [
        'Define architectural grid, preliminary beam/column sizes, and M30/Fe500 materials',
        'Apply IS 875 dead/live loads, slab load distribution, and rigid floor diaphragms',
        'Apply IS 1893 Zone IV seismic + Response Spectrum with cracked stiffness modifiers',
        'Verify >90% modal mass participation, story drift < 0.004h, and torsional irregularity',
        'Design critical beam, column, and isolated/raft footing and cross-check 1 beam & 1 column by hand',
        'Compile a clean Structural Design Basis Report (DBR)'
      ],
      relatedTopicIds: ['civ-etabs-staad', 'civ-seismic-1893', 'civ-foundations', 'civ-bbs-drawings']
    },
    {
      title: 'Post-Tensioned PSC Bridge Girder & IRC Moving-Load Analyzer',
      difficulty: 'hard',
      description: 'Design a 25m post-tensioned I-girder highway bridge deck under IRC Class A & 70R moving loads—computing influence lines, prestress tendon profile, losses, and service stress checks.',
      whyBuildIt: 'Differentiates you for high-value metro viaduct and bridge engineering roles.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'IRC 6 / IRC 112', 'PSC Analysis', 'Matplotlib'],
      skillsLearned: ['Influence Line Moving Loads', 'Post-Tensioning Design', 'Prestress Losses'],
      features: ['IRC Class A / 70R moving-load envelope', 'Magnel feasible-region prestress solver', 'Immediate & time-dependent prestress losses', 'Transfer & service fiber-stress checks'],
      developmentSteps: [
        'Implement a moving-load axle-train stepper over a 25m simply supported girder to extract max BM/SF envelopes',
        'Compute composite girder section properties (precast girder + cast-in-situ deck slab)',
        'Construct Magnel diagram inequalities for transfer and service stress limits',
        'Select prestressing force P_j and parabolic tendon eccentricity profile',
        'Compute friction, anchorage slip, elastic shortening, creep, shrinkage, and relaxation losses',
        'Plot bending-moment envelope and top/bottom concrete stress profiles along span'
      ],
      relatedTopicIds: ['civ-psc-bridges', 'civ-structural-mechanics', 'civ-rcc-design']
    }
  ],
  interviewPreparation: [
    'Why do we limit the neutral axis depth (xu_max/d) in IS 456 beam design instead of allowing over-reinforced sections?',
    'Explain the difference between Equivalent Static and Response Spectrum seismic analysis in IS 1893.',
    'What is the Strong-Column Weak-Beam rule in IS 13920, and why is it critical in earthquakes?',
    'In ETABS/STAAD, why do we apply cracked section modifiers (0.35 Ig for beams, 0.70 Ig for columns)?',
    'Explain one-way shear vs two-way (punching) shear in an isolated footing — at what distances from the column face is each checked?',
    'What is Lateral-Torsional Buckling (LTB) in steel beams, and how do you prevent it?',
    'How do you verify that an ETABS or STAAD.Pro model’s output is trustworthy before issuing drawings?'
  ],
  recommendedResources: [
    { title: 'NPTEL Civil & Structural Engineering', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'NICEE IIT Kanpur Earthquake Engineering', type: 'documentation', url: 'https://www.nicee.org/' },
    { title: 'Bureau of Indian Standards (BIS)', type: 'documentation', url: 'https://www.bis.gov.in/' },
    { title: 'MIT OCW Structural Mechanics', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
