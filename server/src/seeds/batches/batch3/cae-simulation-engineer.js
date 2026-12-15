module.exports = {
  slug: 'cae-simulation-engineer',
  title: 'CAE & Simulation Engineer (FEA / CFD)',
  category: 'Design & CAD',
  branches: ['Mechanical', 'Aerospace', 'Civil'],
  description: 'Predict structural strength, vibration, thermal stress, and fluid-flow performance using Finite Element Analysis (FEA), Computational Fluid Dynamics (CFD), and open/commercial solvers.',
  requiredSkills: [
    'Strength of Materials & Fluid Mechanics',
    'CAD Cleanup & Geometry Defeaturing',
    'Mesh Generation & Grid Independence',
    'Linear & Non-Linear FEA',
    'Modal, Harmonic & Fatigue Analysis',
    'CFD (Navier-Stokes & Turbulence Models)',
    'OpenFOAM / CalculiX / ANSYS / Abaqus',
    'V&V (Verification & Validation)'
  ],
  tags: ['hardware', 'math-heavy', 'simulation', 'design'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'CAE / FEA Analyst',
      'CFD Simulation Engineer',
      'Structural & NVH Engineer',
      'Thermal Simulation Specialist'
    ],
    certifications: [
      'NPTEL Finite Element Method & CFD Courses',
      'ANSYS Innovation Courses / Free Certificates',
      'NAFEMS Simulation Governance Awareness'
    ],
    typicalEmployers: [
      'Automotive & EV R&D Centers (Mercedes-Benz R&D India, Bosch, Tata Technologies, Mahindra, Ather)',
      'Aerospace & Defence (Airbus India, Boeing India, Collins Aerospace, HAL, DRDO)',
      'Engineering Services & Turbomachinery (L&T Technology Services, Cyient, GE Vernova, Siemens)'
    ],
    entryRoute: 'Master continuum mechanics, FEA stiffness matrix fundamentals, and mesh convergence; build 2–3 documented OpenFOAM/CalculiX/ANSYS benchmark projects validated against analytical or experimental data.',
    futureOutlook: 'Virtual prototyping cuts physical crash/wind-tunnel prototypes; coupled thermal-structural EV battery simulation and automated Python/PyVista post-processing are in high demand.'
  },
  levels: [
    {
      level: 1,
      title: 'Continuum Mechanics & PDE Foundations',
      description: 'Stress-strain tensors, failure theories, Navier-Stokes, and boundary conditions.',
      topics: [
        {
          id: 'cae-solid-mech',
          title: 'Continuum Mechanics, Stress Tensors & Failure Theories',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Understand principal stresses, von Mises/Tresca yield criteria, plane stress vs plane strain, and Hooke constitutive matrices.',
          whyItMatters: 'Post-processors output rainbow plots for any bad input; knowing failure theory tells you whether results are physically valid.',
          prerequisites: [],
          skills: ['Continuum Mechanics', 'von Mises Stress', 'Failure Theories'],
          concepts: ['Cauchy stress tensor & invariants', 'von Mises vs Max Principal stress', 'Plane stress vs plane strain'],
          resources: [
            { title: 'NPTEL Strength of Materials & FEA', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Solid Mechanics', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Compute principal stresses and von Mises safety factor for a pressurized thin-walled cylinder in Python']
        },
        {
          id: 'cae-fluid-thermo',
          title: 'Fluid Mechanics, Heat Transfer & Governing PDEs',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Master continuity, Navier-Stokes momentum, energy equations, Reynolds/Prandtl/Nusselt numbers, and boundary-layer theory.',
          whyItMatters: 'CFD convergence and turbulence model choice depend on Reynolds number and boundary-layer resolution.',
          prerequisites: [],
          skills: ['Fluid Mechanics', 'Heat Transfer', 'Navier-Stokes'],
          concepts: ['Incompressible vs compressible flow', 'Laminar vs turbulent boundary layers', 'Conduction, convection & radiation'],
          resources: [
            { title: 'NPTEL Computational Fluid Dynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute Reynolds number and required y+ first-cell height for air flow over a 0.5m plate']
        }
      ]
    },
    {
      level: 2,
      title: 'Geometry Prep & Meshing Craft',
      description: 'Defeaturing, 1D/2D/3D elements, hex vs tet meshing, and mesh quality.',
      topics: [
        {
          id: 'cae-geometry-prep',
          title: 'CAD Defeaturing, Midsurfacing & Symmetry',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Remove tiny fillets/logos, extract 2D shell midsurfaces for sheet metal, and exploit planar/cyclic symmetry.',
          whyItMatters: 'Raw manufacturing CAD creates millions of sliver elements unless cleaned before meshing.',
          prerequisites: ['cae-solid-mech'],
          skills: ['CAD Defeaturing', 'Midsurfacing', 'Symmetry'],
          concepts: ['Thin-wall shell idealization', 'Quarter/half symmetry BCs', 'Watertight fluid volume extraction'],
          resources: [
            { title: 'FreeCAD FEM Workbench Docs', type: 'documentation', url: 'https://wiki.freecad.org/FEM_Workbench' }
          ],
          practiceIdeas: ['Defeature a bracket STEP file and apply symmetry boundary conditions to halve element count']
        },
        {
          id: 'cae-meshing',
          title: 'Finite Element & Finite Volume Meshing Quality',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Choose 1D beams, 2D quads/tris, 3D hex/tet elements, inflation boundary layers, and verify Jacobian, skewness, and aspect ratio.',
          whyItMatters: 'Shear locking in linear tets and poor y+ inflation layers ruin both stress and drag predictions.',
          prerequisites: ['cae-geometry-prep', 'cae-fluid-thermo'],
          skills: ['Meshing', 'Element Formulation', 'y+ Boundary Layer'],
          concepts: ['Linear vs quadratic (2nd-order) elements', 'Hex-dominant vs tetrahedral + prism layers', 'Mesh independence study'],
          resources: [
            { title: 'OpenFOAM Meshing Guide', type: 'documentation', url: 'https://www.openfoam.com/documentation/' }
          ],
          practiceIdeas: ['Perform a 3-level mesh convergence study (coarse/medium/fine) and plot stress vs DOF count']
        }
      ]
    },
    {
      level: 3,
      title: 'Structural FEA: Static, Modal & Non-Linear',
      description: 'Stiffness formulation, boundary conditions, modal/NVH, and contact/plasticity.',
      topics: [
        {
          id: 'cae-fea-static',
          title: 'Linear Static FEA & Stiffness Matrix Formulation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Assemble element stiffness matrices [K]{u}={F}, apply realistic constraints avoiding artificial stress singularities, and validate reaction forces.',
          whyItMatters: 'Understanding [K]{u}={F} helps you diagnose rigid-body-motion errors and singular sharp-corner stresses.',
          prerequisites: ['cae-solid-mech', 'cae-meshing'],
          skills: ['Linear Static FEA', 'CalculiX / ANSYS', 'Reaction Verification'],
          concepts: ['Global stiffness assembly', 'Rigid body modes & singular [K]', 'Stress singularities vs real concentrations'],
          resources: [
            { title: 'FreeCAD FEM & CalculiX Guide', type: 'documentation', url: 'https://wiki.freecad.org/FEM_Workbench' }
          ],
          practiceIdeas: ['Write a 2D truss FEA solver in Python and compare nodal displacements against CalculiX/FreeCAD']
        },
        {
          id: 'cae-modal-fatigue',
          title: 'Modal, Harmonic NVH & Fatigue Life Analysis',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Extract natural frequencies and mode shapes, run frequency-response (FRF), and estimate S-N high-cycle fatigue life.',
          whyItMatters: 'Automotive and aerospace brackets rarely fail under static load—they fail from resonance and cyclic fatigue.',
          prerequisites: ['cae-fea-static'],
          skills: ['Modal Analysis', 'NVH', 'Fatigue (S-N)'],
          concepts: ['Eigenvalue natural frequencies', 'Participation factors & resonance avoidance', 'Goodman/Gerber mean-stress correction'],
          resources: [
            { title: 'NPTEL Structural Dynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Run a modal analysis of a cantilever beam and verify the first 3 natural frequencies analytically']
        },
        {
          id: 'cae-nonlinear-fea',
          title: 'Non-Linear FEA: Contact, Plasticity & Large Deformation',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Handle geometric non-linearity (NLGEOM), bilinear elastoplasticity, and penalty/augmented-Lagrangian contact convergence.',
          whyItMatters: 'Bolted joints, snap-fits, gaskets, and crash structures cannot be modeled with linear static assumptions.',
          prerequisites: ['cae-fea-static'],
          skills: ['Non-Linear FEA', 'Contact Mechanics', 'Plasticity'],
          concepts: ['Newton-Raphson load-stepping', 'Penalty vs augmented Lagrangian contact', 'True stress-strain vs engineering'],
          resources: [
            { title: 'MIT OCW Finite Element Procedures', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Simulate a bolted flange or elastoplastic beam bending beyond yield and plot load-deflection']
        }
      ]
    },
    {
      level: 4,
      title: 'Computational Fluid Dynamics (CFD)',
      description: 'Finite volume discretization, turbulence models, and thermal CFD.',
      topics: [
        {
          id: 'cae-cfd-fvm',
          title: 'Finite Volume Method, SIMPLE/PISO & Convergence',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Set up steady/transient FVM simulations in OpenFOAM, choose upwind vs second-order schemes, and monitor residuals + mass/force monitors.',
          whyItMatters: 'Residuals alone do not prove convergence—physical force/flux monitors must stabilize.',
          prerequisites: ['cae-fluid-thermo', 'cae-meshing'],
          skills: ['OpenFOAM', 'FVM', 'SIMPLE / PISO'],
          concepts: ['Pressure-velocity coupling (SIMPLE/PISO)', 'Courant number (CFL) stability', 'Residuals vs integral force convergence'],
          resources: [
            { title: 'OpenFOAM User Guide', type: 'documentation', url: 'https://www.openfoam.com/documentation/' }
          ],
          practiceIdeas: ['Simulate 2D laminar/turbulent flow over a cylinder or backward-facing step in OpenFOAM']
        },
        {
          id: 'cae-turbulence',
          title: 'Turbulence Modeling (RANS k-epsilon, k-omega SST, LES)',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Select k-omega SST for adverse pressure gradients/separation, configure wall functions (y+ 30–300) vs resolved boundary layers (y+ < 1).',
          whyItMatters: 'Using wall functions with y+ = 5 or k-epsilon on separated bluff bodies yields inaccurate drag/stall predictions.',
          prerequisites: ['cae-cfd-fvm'],
          skills: ['Turbulence Modeling', 'k-omega SST', 'Wall Functions'],
          concepts: ['RANS vs LES tradeoffs', 'k-omega SST blending', 'y+ wall treatment rules'],
          resources: [
            { title: 'NASA Turbulence Modeling Resource', type: 'documentation', url: 'https://turbmodels.larc.nasa.gov/' }
          ],
          practiceIdeas: ['Compare k-epsilon and k-omega SST drag/separation predictions on a 2D airfoil at 10° AoA']
        },
        {
          id: 'cae-cht-thermal',
          title: 'Conjugate Heat Transfer (CHT) & Electronics/Battery Cooling',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Couple solid conduction and fluid convection (CHT) for heatsinks, cold plates, and EV battery enclosures.',
          whyItMatters: 'Thermal management is one of the fastest-growing CFD applications in EVs and data centers.',
          prerequisites: ['cae-cfd-fvm'],
          skills: ['Conjugate Heat Transfer', 'Thermal CFD', 'Heatsinks'],
          concepts: ['Solid-fluid interface flux coupling', 'Natural vs forced convection', 'Pressure drop vs thermal resistance'],
          resources: [
            { title: 'OpenFOAM CHT Tutorials', type: 'documentation', url: 'https://www.openfoam.com/documentation/' }
          ],
          practiceIdeas: ['Simulate forced-air cooling over an extruded aluminum fin heatsink and plot pressure drop vs R_th']
        }
      ]
    },
    {
      level: 5,
      title: 'Verification, Validation & Automation',
      description: 'V&V standards, Python/PyVista post-processing, and topology optimization.',
      topics: [
        {
          id: 'cae-vv',
          title: 'Verification & Validation (V&V), Hand Checks & Reporting',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Perform sanity hand calculations, equilibrium force/energy balances, Richardson extrapolation, and benchmark against test data.',
          whyItMatters: 'Senior CAE engineers are trusted because they catch wrong BCs or material units before sign-off.',
          prerequisites: ['cae-fea-static', 'cae-cfd-fvm'],
          skills: ['V&V', 'Sanity Checks', 'Technical Reporting'],
          concepts: ['Code verification vs solution validation', 'Grid Convergence Index (GCI)', 'Boundary-condition sensitivity'],
          resources: [
            { title: 'ASME V&V Standards Overview', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Write a V&V appendix comparing simulated beam deflection and natural frequency against closed-form formulas']
        },
        {
          id: 'cae-automation',
          title: 'CAE Workflow Automation with Python & PyVista/ParaView',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Automate parametric geometry/mesh sweeps, batch solver runs, and VTK/ParaView contour extraction with Python.',
          whyItMatters: 'Automated parametric DoE (Design of Experiments) turns single-point checks into design optimization.',
          prerequisites: ['cae-vv'],
          skills: ['Python Automation', 'ParaView / PyVista', 'Parametric DoE'],
          concepts: ['Parametric batch sweeps', 'VTK/ParaView Python scripting', 'Automated peak-stress/Cp extraction'],
          resources: [
            { title: 'ParaView Documentation', type: 'documentation', url: 'https://docs.paraview.org/' }
          ],
          practiceIdeas: ['Write a Python script driving 5 thickness variants in CalculiX/OpenFOAM and plotting mass vs max stress']
        },
        {
          id: 'cae-topology-opt',
          title: 'Topology Optimization & Lightweight Design',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Use SIMP density-based topology optimization to minimize compliance under mass fraction and manufacturing overhang constraints.',
          whyItMatters: 'Aerospace and EV brackets use topology optimization for 20–40% mass savings.',
          prerequisites: ['cae-fea-static'],
          skills: ['Topology Optimization', 'SIMP', 'Lightweighting'],
          concepts: ['Compliance minimization', 'Checkerboarding & mesh filters', 'Cast/AM manufacturing constraints'],
          resources: [
            { title: 'MIT OCW Structural Optimization', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Run a 99-line SIMP 2D topology optimization in Python on an MBB beam']
        }
      ]
    },
    {
      level: 6,
      title: 'Coupled & Explicit Dynamics',
      description: 'Fluid-structure interaction and explicit crash/impact overview.',
      topics: [
        {
          id: 'cae-explicit-crash',
          title: 'Explicit Dynamics for Crash & Drop-Test Basics',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Understand central-difference explicit time integration, Courant stable time step, mass scaling, and energy balance (hourglassing).',
          whyItMatters: 'Automotive crashworthiness and consumer-electronics drop tests rely on explicit solvers.',
          prerequisites: ['cae-nonlinear-fea'],
          skills: ['Explicit FEA', 'Crashworthiness', 'Hourglass Control'],
          concepts: ['Implicit vs explicit time step', 'Mass scaling limits (<5%)', 'Hourglass & internal energy balance'],
          resources: [
            { title: 'NPTEL Finite Element Dynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute the critical explicit time step for a 2mm steel shell element and check mass-scaling impact']
        },
        {
          id: 'cae-fsi-coupled',
          title: 'Fluid-Structure Interaction (FSI) & Aeroelasticity Basics',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Understand one-way vs two-way FSI coupling, mapping fluid pressure loads onto structural meshes, and aeroelastic flutter awareness.',
          whyItMatters: 'Wind-turbine blades, aircraft wings, and prosthetic heart valves experience coupled fluid-solid deformation.',
          prerequisites: ['cae-fea-static', 'cae-cfd-fvm'],
          skills: ['FSI Coupling', 'Load Mapping', 'Aeroelasticity'],
          concepts: ['One-way vs two-way FSI', 'Conservative pressure interpolation', 'Added-mass & flutter stability'],
          resources: [
            { title: 'OpenFOAM Coupled Solvers', type: 'documentation', url: 'https://www.openfoam.com/documentation/' }
          ],
          practiceIdeas: ['Map a steady CFD pressure distribution from a 2D wing onto a structural shell model']
        }
      ]
    }
  ],
  projects: [
    {
      title: '2D Truss & Frame Matrix FEA Solver in Python',
      difficulty: 'easy',
      description: 'Write a clean Python Finite Element solver from scratch assembling global stiffness matrices, enforcing Dirichlet BCs, and plotting deformed shapes and axial stresses.',
      whyBuildIt: 'Proves you understand what commercial FEA solvers actually compute under the hood.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Stiffness Matrix Assembly', 'Boundary Conditions', 'Stress Recovery'],
      features: ['Arbitrary node/element JSON input', 'Global [K]{u}={F} solver', 'Reaction force & equilibrium check', 'Exaggerated deformed truss plot'],
      developmentSteps: [
        'Implement 2D bar/truss element stiffness matrix in global coordinates',
        'Assemble global stiffness matrix [K] and load vector {F}',
        'Apply penalty or partition elimination for fixed/roller supports',
        'Solve for nodal displacements and recover element axial stresses',
        'Verify sum of reaction forces equals sum of applied loads',
        'Benchmark against a 5-member textbook truss and FreeCAD/CalculiX'
      ],
      relatedTopicIds: ['cae-solid-mech', 'cae-fea-static']
    },
    {
      title: 'Mesh Convergence & Modal/Fatigue Analysis of an Upright Bracket',
      difficulty: 'easy',
      description: 'Run static, 3-level mesh convergence, modal natural-frequency, and S-N fatigue life studies on a mechanical suspension/mounting bracket in FreeCAD + CalculiX.',
      whyBuildIt: 'Demonstrates disciplined FEA workflow: symmetry, convergence, singularity handling, and fatigue.',
      estimatedTime: '1-2 weeks',
      technologies: ['FreeCAD', 'CalculiX', 'ParaView'],
      skillsLearned: ['Mesh Convergence', 'Modal Analysis', 'Fatigue Estimation'],
      features: ['3-level coarse/medium/fine mesh study', 'First 6 natural frequencies & mode shapes', 'Hot-spot stress vs singularity check', 'Goodman fatigue safety factor'],
      developmentSteps: [
        'Model or import a mounting bracket STEP file and clean small cosmetic chamfers',
        'Apply realistic bearing-load distribution and bolt-hole constraints',
        'Run 3 mesh densities with 2nd-order tetrahedral elements and plot peak stress vs DOFs',
        'Extract first 6 modal frequencies and verify separation from engine/road excitation',
        'Compute alternating and mean von Mises stresses for Goodman fatigue life',
        'Export ParaView contour renders and V&V hand-check comparison'
      ],
      relatedTopicIds: ['cae-geometry-prep', 'cae-meshing', 'cae-modal-fatigue', 'cae-vv']
    },
    {
      title: 'OpenFOAM Turbulent Airfoil Polar & y+ Sensitivity Study',
      difficulty: 'medium',
      description: 'Simulate a NACA 0012 or NACA 2412 airfoil across angles of attack (0°–16°) in OpenFOAM using k-omega SST, validating Cl/Cd against NASA experimental data.',
      whyBuildIt: 'The classic CFD validation benchmark proving mastery of OpenFOAM, y+, and turbulence.',
      estimatedTime: '2-3 weeks',
      technologies: ['OpenFOAM', 'Python', 'ParaView', 'k-omega SST'],
      skillsLearned: ['OpenFOAM Setup', 'y+ Resolution', 'Experimental Validation'],
      features: ['Structured C-grid / snappyHexMesh with y+ < 1', 'Angle-of-attack sweep script', 'Cl/Cd vs NASA wind-tunnel comparison', 'Cp & wake velocity contours'],
      developmentSteps: [
        'Generate a 2D airfoil mesh with prism boundary layers targeting y+ < 1 at Re = 3e6',
        'Configure simpleFoam with k-omega SST and second-order spatial schemes',
        'Run steady simulations from 0° to 16° AoA and monitor Cl/Cd convergence',
        'Plot lift/drag polars against published NASA Wind Tunnel benchmark curves',
        'Compare stall prediction against k-epsilon to document turbulence model behavior',
        'Automate Cp extraction along upper/lower surfaces in Python'
      ],
      relatedTopicIds: ['cae-fluid-thermo', 'cae-cfd-fvm', 'cae-turbulence', 'cae-vv']
    },
    {
      title: 'Conjugate Heat Transfer (CHT) Cold-Plate CFD for EV Battery Module',
      difficulty: 'medium',
      description: 'Model coupled solid-aluminum conduction and water-glycol channel cooling for a prismatic EV cell module in OpenFOAM chtMultiRegionFoam.',
      whyBuildIt: 'Directly targets high-demand EV thermal simulation roles.',
      estimatedTime: '2-3 weeks',
      technologies: ['OpenFOAM', 'chtMultiRegionFoam', 'ParaView', 'Python'],
      skillsLearned: ['Conjugate Heat Transfer', 'Thermal Resistance', 'Pressure-Drop Tradeoff'],
      features: ['Multi-region solid + fluid mesh', 'Volumetric cell heat generation', 'Max cell temp & delta-T across pack', 'Flow-rate vs pressure-drop Pareto curve'],
      developmentSteps: [
        'Create a simplified 4-cell aluminum cold-plate geometry with serpentine coolant channel',
        'Split and mesh solid and fluid regions with conformal interface patches',
        'Configure chtMultiRegionFoam with water-glycol properties and cell heat source',
        'Sweep coolant inlet flow rate (1, 2, 4 L/min) and log max T_cell and delta-P',
        'Verify overall energy balance (Q_in = m_dot * Cp * delta_T_coolant)',
        'Visualize 3D temperature contours and thermal gradient in ParaView'
      ],
      relatedTopicIds: ['cae-cht-thermal', 'cae-cfd-fvm', 'cae-automation']
    },
    {
      title: 'Automated Parametric Topology Optimization & Stress-Validated Redesign',
      difficulty: 'hard',
      description: 'Combine Python topology optimization, smoothed CAD reconstruction, non-linear contact FEA validation, and batch ParaView reporting into an automated lightweighting pipeline.',
      whyBuildIt: 'Showcases senior-level CAE engineering: optimization, non-linear validation, and Python workflow automation.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'CalculiX', 'FreeCAD', 'PyVista'],
      skillsLearned: ['Topology Optimization', 'Non-Linear Contact', 'Workflow Automation'],
      features: ['35% mass-reduction target', 'Minimum member-size constraint', 'Non-linear bolt-preload contact check', 'Automated mass/stress/modal scorecard'],
      developmentSteps: [
        'Establish baseline solid bracket mass, max von Mises stress, and 1st natural frequency',
        'Run SIMP topology optimization with 35% volume fraction and symmetry constraint',
        'Reconstruct clean manufacturable CAD geometry preserving bolt bosses',
        'Run non-linear contact + elastoplastic FEA with bolt preload and peak service load',
        'Verify modal frequency remains above excitation threshold',
        'Generate automated PyVista before/after comparison report'
      ],
      relatedTopicIds: ['cae-nonlinear-fea', 'cae-topology-opt', 'cae-automation', 'cae-vv']
    }
  ],
  interviewPreparation: [
    'What is the difference between a stress concentration and a stress singularity in FEA?',
    'Compare 4-node linear tetrahedra (C3D4) vs 10-node quadratic tetrahedra (C3D10) — why do linear tets over-predict stiffness?',
    'Explain y+ in CFD and when you need y+ < 1 vs y+ between 30 and 300.',
    'Why is k-omega SST preferred over standard k-epsilon for external aerodynamics and separated flows?',
    'In a static FEA model, how do you verify your results before trusting the von Mises stress plot?',
    'Compare implicit vs explicit time integration — when is explicit mandatory?',
    'How do you perform a proper mesh independence study?'
  ],
  recommendedResources: [
    { title: 'OpenFOAM Official Documentation', type: 'documentation', url: 'https://www.openfoam.com/documentation/' },
    { title: 'NPTEL FEA & CFD Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'NASA Turbulence Modeling Resource', type: 'documentation', url: 'https://turbmodels.larc.nasa.gov/' },
    { title: 'ParaView Scientific Visualization Docs', type: 'documentation', url: 'https://docs.paraview.org/' }
  ]
};
