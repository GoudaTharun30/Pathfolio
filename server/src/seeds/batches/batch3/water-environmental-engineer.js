module.exports = {
  slug: 'water-environmental-engineer',
  title: 'Water & Environmental Engineer',
  category: 'Civil & Construction',
  branches: ['Civil', 'Chemical'],
  description: 'Design municipal water distribution networks, wastewater treatment plants (STP/ETP), stormwater drainage, EIA/ESG compliance, and circular water reuse systems.',
  requiredSkills: [
    'Fluid Mechanics & Open-Channel Hydraulics',
    'Water Supply & Distribution Networks (EPANET)',
    'Water Treatment Plant (WTP) Unit Processes',
    'Wastewater Treatment (STP / ETP / MBBR / MBR)',
    'Stormwater Hydrology & SWMM Modeling',
    'CPCB / EPA Effluent & Air Standards',
    'Environmental Impact Assessment (EIA)',
    'Solid Waste & Circular Economy'
  ],
  tags: ['hardware', 'field-work', 'sustainability', 'civil', 'math-heavy'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Water / Wastewater Process Engineer',
      'Hydraulic & Stormwater Modeler',
      'Environmental & EIA Engineer',
      'ESG & Sustainability Engineer'
    ],
    certifications: [
      'NPTEL Water & Wastewater Engineering / Environmental Impact Assessment',
      'US EPA EPANET & SWMM Modeling Proficiency',
      'ISO 14001 Environmental Management Systems'
    ],
    typicalEmployers: [
      'Water EPC & Infrastructure Leaders (VA Tech Wabag, L&T Water, Suez India, Veolia, Ion Exchange)',
      'Global Engineering Consultancies (AECOM, Jacobs, Mott MacDonald, Ramboll, WSP)',
      'Municipalities, Smart Cities & ESG Teams (CPCB/SPCB labs, Tata Consulting Engineers)'
    ],
    entryRoute: 'Strong fluid mechanics, hydrology, and environmental chemistry; build EPANET pipe-network, SWMM stormwater, and STP/WTP mass-balance design projects.',
    futureOutlook: 'India’s Jal Jeevan Mission, Namami Gange, industrial Zero Liquid Discharge (ZLD) mandates, and urban flood resilience are driving strong demand for hydraulic and environmental engineers.'
  },
  levels: [
    {
      level: 1,
      title: 'Hydraulics, Hydrology & Environmental Chemistry',
      description: 'Pipe flow, open-channel Manning flow, rainfall-runoff, and BOD/COD kinetics.',
      topics: [
        {
          id: 'env-hydraulics',
          title: 'Pipe Hydraulics, Pumping Mains & Open-Channel Flow',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Apply Hazen-Williams / Darcy-Weisbach headloss, pump-system curve matching, NPSH, and Manning open-channel/sewer self-cleansing velocity.',
          whyItMatters: 'Every water supply and gravity sewer system depends on balancing headloss, velocity, and pumping energy.',
          prerequisites: [],
          skills: ['Pipe Hydraulics', 'Open-Channel Flow', 'Pump Sizing'],
          concepts: ['Hazen-Williams vs Darcy-Weisbach', 'Pump duty point & NPSHa > NPSHr', 'Manning equation & partial-full sewer flow'],
          resources: [
            { title: 'NPTEL Hydraulics & Water Resources', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Civil & Environmental', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Size a rising main diameter and pump kW for 5 MLD flow across 4 km with 25m static head']
        },
        {
          id: 'env-water-quality',
          title: 'Water Quality Chemistry: BOD, COD, DO & Kinetics',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Understand pH, alkalinity, hardness, turbidity, BOD5/COD, nitrogen/phosphorus cycles, and Streeter-Phelps dissolved oxygen sag.',
          whyItMatters: 'Treatment process selection and CPCB discharge compliance depend on accurate waste characterization.',
          prerequisites: [],
          skills: ['Water Chemistry', 'BOD / COD', 'DO Sag Modeling'],
          concepts: ['Ultimate BOD & first-order decay (k)', 'BOD/COD biodegradability ratio', 'Streeter-Phelps river DO sag'],
          resources: [
            { title: 'CPCB Environmental Standards', type: 'documentation', url: 'https://www.epa.gov/' }
          ],
          practiceIdeas: ['Plot a Streeter-Phelps dissolved oxygen sag curve downstream of a partially treated outfall in Python']
        }
      ]
    },
    {
      level: 2,
      title: 'Water Treatment & Distribution Networks',
      description: 'Coagulation, filtration, disinfection, and EPANET network modeling.',
      topics: [
        {
          id: 'env-wtp-design',
          title: 'Water Treatment Plant (WTP) Unit Operations',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design flash mixers, flocculators (G-value), tube/lamella clarifiers, rapid sand filters, and chlorination Ct disinfection.',
          whyItMatters: 'Drinking water safety requires hitting turbidity (<1 NTU) and Ct pathogen log-removal targets reliably.',
          prerequisites: ['env-hydraulics', 'env-water-quality'],
          skills: ['WTP Design', 'Clarifiers & Filters', 'Disinfection Ct'],
          concepts: ['Velocity gradient (G) & Camp number (Gt)', 'Surface overflow rate (SOR)', 'Chlorine breakpoint & Ct'],
          resources: [
            { title: 'US EPA Drinking Water Research', type: 'documentation', url: 'https://www.epa.gov/' }
          ],
          practiceIdeas: ['Size a 10 MLD WTP clarifier and rapid sand filter battery per CPHEEO manual criteria']
        },
        {
          id: 'env-epanet',
          title: 'Water Distribution Networks & EPANET Modeling',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Model looped networks, elevated service reservoirs (ESRs), diurnal demand patterns, PRVs, and 24×7 pressurized supply in EPANET.',
          whyItMatters: 'EPANET is the global standard for municipal water network design and non-revenue water (NRW) reduction.',
          prerequisites: ['env-hydraulics'],
          skills: ['EPANET', 'Pipe Networks', '24x7 Water Supply'],
          concepts: ['Hardy-Cross / gradient network solver', 'Residual pressure (12–17m) & velocity limits', 'District Metered Areas (DMAs)'],
          resources: [
            { title: 'US EPA EPANET Documentation', type: 'documentation', url: 'https://www.epa.gov/water-research/epanet' }
          ],
          practiceIdeas: ['Build a 15-node looped village/town distribution network in EPANET/WNTR and check peak-hour pressures']
        }
      ]
    },
    {
      level: 3,
      title: 'Wastewater Treatment, Reuse & ZLD',
      description: 'Activated sludge, MBBR/SBR/MBR, anaerobic digestion, and ZLD.',
      topics: [
        {
          id: 'env-stp-biological',
          title: 'Biological Wastewater Treatment (ASP, SBR, MBBR, MBR)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Size aeration tanks using F/M ratio, SRT (sludge age), MLSS, oxygen demand (kg O2/day), and biological nutrient removal (BNR).',
          whyItMatters: 'Urban STPs and industrial ETPs rely on SBR/MBBR/MBR to meet strict CPCB <10 mg/L BOD reuse norms.',
          prerequisites: ['env-water-quality'],
          skills: ['STP / ETP Design', 'ASP / SBR / MBBR', 'Nutrient Removal'],
          concepts: ['SRT, HRT & F/M ratio', 'Nitrification-denitrification', 'Aeration blower kW & SOTE'],
          resources: [
            { title: 'NPTEL Wastewater Treatment', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Size an activated sludge / SBR aeration basin and air blower demand for a 5 MLD municipal STP']
        },
        {
          id: 'env-sludge-zld',
          title: 'Sludge Digestion, Biogas & Zero Liquid Discharge (ZLD)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Design anaerobic sludge digesters (UASB/CSTR) for biogas recovery, and RO + MEE evaporators for industrial ZLD.',
          whyItMatters: 'Textile, pharma, and distillery ETPs in India are legally mandated to achieve Zero Liquid Discharge.',
          prerequisites: ['env-stp-biological'],
          skills: ['Anaerobic Digestion', 'RO & MEE', 'ZLD'],
          concepts: ['VS destruction & methane yield', 'RO scaling & brine concentration', 'Multi-effect evaporator steam economy'],
          resources: [
            { title: 'CPCB Industrial Effluent & ZLD Guidelines', type: 'documentation', url: 'https://www.epa.gov/' }
          ],
          practiceIdeas: ['Perform a water & TDS mass balance for a 1 MLD textile ETP achieving 95% RO+MEE recovery']
        }
      ]
    },
    {
      level: 4,
      title: 'Stormwater Hydrology & Urban Flood Modeling',
      description: 'IDF curves, rational method, SCS-CN, and US EPA SWMM.',
      topics: [
        {
          id: 'env-hydrology',
          title: 'Catchment Hydrology, IDF Curves & Rational / SCS-CN Methods',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Compute time of concentration, IDF design storm intensities, SCS Curve Number runoff, and detention pond routing.',
          whyItMatters: 'Under-sized drains and lost urban wetlands cause recurring monsoon flooding.',
          prerequisites: ['env-hydraulics'],
          skills: ['Hydrology', 'IDF Curves', 'SCS-CN'],
          concepts: ['Return period & IDF curves', 'Rational method (Q = C*i*A)', 'SCS Curve Number & unit hydrograph'],
          resources: [
            { title: 'NPTEL Engineering Hydrology', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute pre- and post-urbanization peak runoff for a 50-hectare catchment and size a detention basin']
        },
        {
          id: 'env-swmm',
          title: 'Urban Stormwater & Sponge-City Modeling (EPA SWMM)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Simulate dynamic 1D storm-sewer networks, surcharge/flooding nodes, and Low Impact Development (LID) bioswales/permeable pavements in SWMM.',
          whyItMatters: 'Smart-city drainage master plans use SWMM to test green infrastructure against extreme rainfall.',
          prerequisites: ['env-hydrology'],
          skills: ['EPA SWMM', 'Stormwater Drainage', 'LID / Sponge City'],
          concepts: ['Dynamic wave routing', 'Node surcharge & flood volume', 'LID rain gardens & retention'],
          resources: [
            { title: 'US EPA SWMM Documentation', type: 'documentation', url: 'https://www.epa.gov/water-research/storm-water-management-model-swmm' }
          ],
          practiceIdeas: ['Model a 10-subcatchment campus storm network in SWMM and quantify peak-flow reduction with LIDs']
        }
      ]
    },
    {
      level: 5,
      title: 'EIA, Air Quality, Solid Waste & ESG',
      description: 'EIA process, Gaussian plume air dispersion, MSW/landfills, and LCA.',
      topics: [
        {
          id: 'env-eia-policy',
          title: 'Environmental Impact Assessment (EIA) & Regulatory Compliance',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Navigate EIA screening/scoping, baseline air/water/noise/ecology monitoring, EMP (Environmental Management Plan), and ISO 14001.',
          whyItMatters: 'Large infrastructure and industrial projects cannot break ground without Environmental Clearance.',
          prerequisites: ['env-water-quality'],
          skills: ['EIA', 'EMP', 'ISO 14001'],
          concepts: ['Screening, scoping & ToR', 'Impact matrix & mitigation hierarchy', 'Environmental Management Plan (EMP)'],
          resources: [
            { title: 'NPTEL Environmental Impact Assessment', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Draft an Environmental Management Plan (EMP) matrix for a 20 MLD STP construction & operation phase']
        },
        {
          id: 'env-air-waste',
          title: 'Air Pollution Dispersion & Municipal Solid Waste Engineering',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Apply Gaussian plume dispersion for stack height, understand ESP/baghouse/scrubber controls, and design sanitary landfill liners/leachate systems.',
          whyItMatters: 'Urban air quality and landfill remediation are major public-health engineering priorities.',
          prerequisites: ['env-eia-policy'],
          skills: ['Air Dispersion', 'Solid Waste', 'Leachate Treatment'],
          concepts: ['Gaussian plume & Pasquill stability', 'PM2.5/SOx/NOx control equipment', 'Engineered landfill liner & gas capture'],
          resources: [
            { title: 'US EPA Air Quality Modeling', type: 'documentation', url: 'https://www.epa.gov/' }
          ],
          practiceIdeas: ['Implement a Python Gaussian plume model plotting ground-level SO2 concentration downwind of a stack']
        },
        {
          id: 'env-lca-esg',
          title: 'Life Cycle Assessment (LCA), Water Footprint & ESG Reporting',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Conduct ISO 14040 cradle-to-grave LCA, Scope 1/2/3 GHG accounting, and corporate water stewardship audits.',
          whyItMatters: 'ESG and sustainability engineering teams bridge civil/chemical fundamentals with corporate decarbonization.',
          prerequisites: ['env-eia-policy'],
          skills: ['LCA (ISO 14040)', 'GHG Accounting', 'Water Footprint'],
          concepts: ['Functional unit & system boundaries', 'Scope 1/2/3 emissions', 'Circular water reuse economics'],
          resources: [
            { title: 'ISO Environmental Management', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Compare cradle-to-gate CO2e and water footprint of 1 m^3 desalinated vs recycled STP water']
        }
      ]
    },
    {
      level: 6,
      title: 'GIS & Smart Water Systems',
      description: 'QGIS terrain/watershed delineation and SCADA NRW leak detection.',
      topics: [
        {
          id: 'env-gis-watershed',
          title: 'GIS Watershed Delineation & Hydraulic Data Integration',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Use QGIS and DEM elevation rasters to delineate catchment boundaries, stream networks, slopes, and land-use runoff coefficients.',
          whyItMatters: 'Modern hydraulic and EIA studies start directly from GIS/DEM spatial datasets.',
          prerequisites: ['env-hydrology'],
          skills: ['QGIS', 'DEM Watersheds', 'Spatial Analysis'],
          concepts: ['DEM fill sinks & flow accumulation', 'Subcatchment slope & CN overlay', 'Pipe network shapefile export'],
          resources: [
            { title: 'QGIS Official Documentation', type: 'documentation', url: 'https://docs.qgis.org/' }
          ],
          practiceIdeas: ['Delineate subcatchments from an open SRTM DEM in QGIS and export area/slope stats']
        },
        {
          id: 'env-smart-water',
          title: 'Smart Water Grids, SCADA & Non-Revenue Water (NRW) Control',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Use DMA flow/pressure telemetry, minimum night flow (MNF) analysis, and transient surge modeling to cut urban water losses.',
          whyItMatters: 'Indian cities lose 30–50% of treated water to leaks; smart DMA telemetry is transforming utilities.',
          prerequisites: ['env-epanet'],
          skills: ['NRW Reduction', 'Minimum Night Flow', 'Smart Water SCADA'],
          concepts: ['District Metered Areas (DMA)', 'Minimum Night Flow leak estimation', 'Pressure management (PRVs)'],
          resources: [
            { title: 'US EPA Water Loss Control', type: 'documentation', url: 'https://www.epa.gov/' }
          ],
          practiceIdeas: ['Analyze a 7-day DMA flow CSV to separate legitimate night consumption from real background leakage']
        },
        {
          id: 'env-groundwater-rwh',
          title: 'Groundwater Hydrology & Rainwater Harvesting Recharge',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Apply Darcy’s law, Theis/Thiem aquifer pumping tests, and design rooftop rainwater harvesting & recharge pits per CGWB norms.',
          whyItMatters: 'Groundwater depletion across Indian cities makes managed aquifer recharge a mandatory building-code requirement.',
          prerequisites: ['env-hydrology'],
          skills: ['Groundwater Hydrology', 'Rainwater Harvesting', 'Aquifer Recharge'],
          concepts: ['Darcy velocity & hydraulic conductivity', 'Confined vs unconfined drawdown', 'Rooftop RWH storage & recharge pit'],
          resources: [
            { title: 'NPTEL Groundwater Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Size a campus rainwater harvesting storage tank and recharge pit for a 2,000 m^2 roof area']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Streeter-Phelps River Dissolved Oxygen (DO) Sag Simulator',
      difficulty: 'easy',
      description: 'Build a Python environmental modeling tool solving the Streeter-Phelps ODE downstream of a wastewater discharge to determine minimum DO and maximum permissible BOD.',
      whyBuildIt: 'Connects environmental chemistry and differential equations to real river-assimilation permitting.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['DO Sag Modeling', 'Wastewater Assimilation', 'ODE Integration'],
      features: ['Temperature-adjusted k1/k2/DO_sat', 'Critical distance & critical DO solver', 'Multiple outfall superposition', 'Permissible effluent BOD finder'],
      developmentSteps: [
        'Implement temperature corrections for deoxygenation (k1), reaeration (k2), and DO_sat',
        'Solve Streeter-Phelps DO deficit equation along 100 km river reach',
        'Compute exact critical distance x_c and minimum DO concentration',
        'Verify river stays above 4.0 mg/L Class-C ecological threshold',
        'Plot DO sag curves across 3 STP treatment levels (raw, primary, secondary)',
        'Document assumptions and sensitivity to summer low-flow conditions'
      ],
      relatedTopicIds: ['env-water-quality']
    },
    {
      title: '5 MLD Municipal STP (SBR / Activated Sludge) Process Sizing Tool',
      difficulty: 'easy',
      description: 'Create an engineering design calculator sizing preliminary units, biological aeration tank, SRT/MLSS, oxygen demand, blower kW, and sludge handling for a 5 MLD STP.',
      whyBuildIt: 'Mirrors real process-design calculation sheets used by water EPCs like Wabag and Suez.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'CPHEEO Design Criteria', 'Mass Balance'],
      skillsLearned: ['Biological STP Sizing', 'Aeration Demand', 'Sludge Mass Balance'],
      features: ['Influent-to-effluent BOD/TSS/TN balance', 'Aeration volume & HRT/SRT check', 'Actual-to-standard O2 transfer (AOR/SOR)', 'Blower power & footprint summary'],
      developmentSteps: [
        'Define influent wastewater profile (BOD, COD, TSS, TKN) and <10 mg/L reuse target',
        'Size bar screen, grit chamber, and equalization tank with detention checks',
        'Compute biological reactor volume from SRT, yield Y, and MLSS concentration',
        'Calculate carbonaceous + nitrogenous oxygen demand (kg O2/day) and convert AOR to SOR',
        'Estimate diffused-aeration blower kW and daily waste activated sludge (WAS) kg/day',
        'Export a clean CPHEEO-aligned process design summary table'
      ],
      relatedTopicIds: ['env-stp-biological', 'env-sludge-zld']
    },
    {
      title: '24x7 Looped Water Distribution Network Optimization in EPANET / WNTR',
      difficulty: 'medium',
      description: 'Model a 20-node municipal water distribution network with ESR storage, diurnal demand multipliers, and fire-flow checks using EPANET / Python WNTR.',
      whyBuildIt: 'Demonstrates practical hydraulic network modeling—a core skill for urban water projects.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'WNTR / EPANET', 'Matplotlib'],
      skillsLearned: ['EPANET Modeling', 'Network Sizing', 'Diurnal Demand'],
      features: ['24-hour extended-period simulation', 'Residual pressure (12–45m) & velocity checks', 'Pipe diameter cost optimization', 'Pipe-burst resilience test'],
      developmentSteps: [
        'Define node elevations, base demands, ESR head, and 24-hour diurnal pattern',
        'Build the looped pipe network in WNTR/EPANET and run extended-period simulation',
        'Identify low-pressure (<12m) or high-headloss (>5 m/km) pipes at peak hour',
        'Upsize bottleneck mains and add PRV for high-pressure low-elevation zones',
        'Simulate a main-pipe isolation outage to verify looped redundancy',
        'Plot 24-hour ESR water-level and critical-node pressure curves'
      ],
      relatedTopicIds: ['env-hydraulics', 'env-epanet', 'env-smart-water']
    },
    {
      title: 'Urban Stormwater & Sponge-City LID Flood Simulation',
      difficulty: 'medium',
      description: 'Evaluate peak runoff and node flooding for a 40-hectare urban catchment under a 10-year design storm using SCS-CN / SWMM and quantify peak reduction via permeable pavements & bioswales.',
      whyBuildIt: 'Addresses urban flooding and nature-based drainage solutions.',
      estimatedTime: '2-3 weeks',
      technologies: ['EPA SWMM / Python', 'SCS-CN', 'Hydrology'],
      skillsLearned: ['Stormwater Modeling', 'IDF Design Storms', 'LID Green Infrastructure'],
      features: ['Alternating-block IDF design hyetograph', 'Pre vs post-development runoff hydrograph', 'LID bioswale & detention volume sizing', 'Flood-volume reduction metrics'],
      developmentSteps: [
        'Generate a 2-hour 10-year return-period design storm hyetograph from IDF parameters',
        'Assign imperviousness and SCS-CN values across subcatchments',
        'Route runoff through storm drains and identify surcharged/flooded manholes',
        'Introduce LID controls (bioswales, rainwater harvesting, detention pond)',
        'Compare peak discharge (m^3/s) and total flood volume before vs after LIDs',
        'Document cost-benefit and maintenance requirements'
      ],
      relatedTopicIds: ['env-hydrology', 'env-swmm']
    },
    {
      title: 'Industrial Zero Liquid Discharge (ZLD) & Gaussian Air EIA Suite',
      difficulty: 'hard',
      description: 'Integrate a multi-stage ETP + RO + MEE ZLD water/salt mass balance with a Gaussian plume stack-dispersion model to produce a quantitative industrial EIA technical annex.',
      whyBuildIt: 'Combines process engineering, air dispersion, and regulatory EIA into an impressive portfolio piece.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'NumPy', 'Matplotlib', 'CPCB Standards'],
      skillsLearned: ['ZLD Mass Balance', 'Gaussian Plume Dispersion', 'EIA Quantitative Modeling'],
      features: ['ETP-RO-MEE water & TDS convergence solver', 'Brine reject & salt-recovery calculation', '2D ground-level SO2/PM10 concentration heatmap', 'Minimum stack height compliance check'],
      developmentSteps: [
        'Build an iterative water and TDS mass-balance solver across Biological ETP, 2-stage RO, and MEE',
        'Quantify freshwater makeup savings, reject brine volume, and steam energy demand',
        'Implement a Gaussian plume air-dispersion model across Pasquill stability classes A–F',
        'Plot 2D downwind concentration contours and locate maximum ground-level concentration (GLC)',
        'Verify GLC + baseline against CPCB NAAQS 24-hour limits and size stack height',
        'Compile results into a structured EIA technical summary'
      ],
      relatedTopicIds: ['env-sludge-zld', 'env-eia-policy', 'env-air-waste']
    }
  ],
  interviewPreparation: [
    'Compare BOD5, COD, and TOC — why is COD always greater than or equal to BOD?',
    'Explain Sludge Retention Time (SRT) vs Hydraulic Retention Time (HRT) in an activated sludge plant.',
    'Compare MBBR, SBR, and MBR technologies for a 10 MLD urban STP with land constraints.',
    'What is water hammer in pumping mains, and how do you protect against it?',
    'Explain how Hazen-Williams and Darcy-Weisbach equations differ in pipe network design.',
    'What is Zero Liquid Discharge (ZLD), and what are its main energy and brine disposal challenges?',
    'Walk through the key stages of an Environmental Impact Assessment (EIA) for a large infrastructure project.'
  ],
  recommendedResources: [
    { title: 'US EPA EPANET & SWMM Water Research', type: 'documentation', url: 'https://www.epa.gov/water-research' },
    { title: 'CPCB Environmental Standards (India)', type: 'documentation', url: 'https://www.epa.gov/' },
    { title: 'NPTEL Environmental & Water Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'QGIS Official Documentation', type: 'documentation', url: 'https://docs.qgis.org/' }
  ]
};
