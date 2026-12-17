module.exports = {
  slug: 'renewable-energy-engineer',
  title: 'Renewable Energy Engineer (Solar, Wind & Microgrids)',
  category: 'Electrical & Power',
  branches: ['EEE', 'Mechanical', 'ECE'],
  description: 'Design, simulate, and integrate utility-scale and C&I solar PV plants, wind energy systems, battery energy storage (BESS), and hybrid microgrids.',
  requiredSkills: [
    'Solar Resource & Irradiance Modeling',
    'PV String, Inverter & Balance-of-System Design',
    'PVsyst / SAM Yield & Loss Modeling',
    'Wind Turbine Aerodynamics & Resource Assessment',
    'BESS & Hybrid Microgrid Sizing (HOMER)',
    'Grid Interconnection & Net Metering',
    'SCADA Monitoring & Performance Ratio (PR)',
    'LCOE & Techno-Economic Analysis'
  ],
  tags: ['hardware', 'field-work', 'sustainability', 'power', 'math-heavy'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Solar PV Design Engineer',
      'Renewable Energy Systems Engineer',
      'BESS & Microgrid Engineer',
      'Wind Resource / Energy Yield Analyst'
    ],
    certifications: [
      'NPTEL Solar Photovoltaics & Wind Energy',
      'NABCEP PV Associate / NISE Suryamitra',
      'PVsyst / NREL SAM Simulation Proficiency'
    ],
    typicalEmployers: [
      'Renewable IPPs & Developers (Tata Power Solar, Adani Green, ReNew, Acme, Avaada)',
      'EPC & C&I Solar Firms (Sterling & Wilson, L&T Renewables, Fourth Partner Energy)',
      'Inverter, Storage & Wind OEMs (Sungrow, SMA, Suzlon, Vestas, Fluence)'
    ],
    entryRoute: 'Strong power electronics and power systems basics; build hands-on solar PV string sizing, NREL SAM/Python yield simulation, and BESS techno-economic LCOE models.',
    futureOutlook: 'India’s 500 GW non-fossil target, round-the-clock (RTC) solar+wind+BESS tenders, and green hydrogen electrolyzer power plants are creating massive hiring demand.'
  },
  levels: [
    {
      level: 1,
      title: 'Solar & Wind Resource Foundations',
      description: 'Solar geometry, irradiance components, wind statistics, and energy basics.',
      topics: [
        {
          id: 're-solar-resource',
          title: 'Solar Geometry, Irradiance (GHI/DNI/DHI) & Site Assessment',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Compute solar zenith/azimuth angles, plane-of-array (POA) irradiance transposition, shading horizon profiles, and optimal tilt/pitch.',
          whyItMatters: 'Yield accuracy starts with POA irradiance and inter-row shading—every 1% error skews project IRR.',
          prerequisites: [],
          skills: ['Solar Geometry', 'Irradiance Modeling', 'Shading Analysis'],
          concepts: ['GHI, DNI & DHI components', 'Plane-of-array (POA) tilt optimization', 'Ground coverage ratio (GCR) & row spacing'],
          resources: [
            { title: 'NREL System Advisor Model (SAM)', type: 'documentation', url: 'https://pvpmc.sandia.gov/' },
            { title: 'NPTEL Solar Photovoltaics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Calculate optimal fixed-tilt angle and winter solstice row spacing for a 20°N Indian site']
        },
        {
          id: 're-wind-resource',
          title: 'Wind Resource Assessment & Turbine Power Curves',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Model wind shear (log/power law), Weibull wind speed distributions, Betz limit (59.3%), and Annual Energy Production (AEP) from turbine power curves.',
          whyItMatters: 'Wind power scales with the cube of wind speed; hub-height extrapolation and wake loss drive site viability.',
          prerequisites: [],
          skills: ['Wind Resource', 'Weibull Distribution', 'AEP'],
          concepts: ['Betz limit & tip-speed ratio', 'Weibull k and c parameters', 'Wake losses & hub-height shear'],
          resources: [
            { title: 'NREL Wind Energy Research', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Compute Annual Energy Production (AEP) and capacity factor by integrating a Weibull distribution with a 3 MW power curve']
        }
      ]
    },
    {
      level: 2,
      title: 'Solar PV Engineering & BOS Design',
      description: 'PV cell physics, string sizing, inverters, DC/AC cabling, and earthing.',
      topics: [
        {
          id: 're-pv-modules',
          title: 'PV Cell Physics, I-V Curves & Temperature Coefficients',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Analyze mono-PERC vs TOPCon/bifacial I-V/P-V curves, Voc cold-temperature rise, NOCT cell temperature, and partial-shading bypass diodes.',
          whyItMatters: 'Cold-morning Voc spikes can exceed inverter max DC voltage (1000V/1500V) and destroy equipment.',
          prerequisites: ['re-solar-resource'],
          skills: ['PV I-V Curves', 'TOPCon / Bifacial', 'Temperature Derating'],
          concepts: ['Voc/Isc/Vmp/Imp & fill factor', 'Cold-temp Voc max string length', 'Bifacial gain & albedo'],
          resources: [
            { title: 'NREL PV Performance Modeling', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Compute min/max valid modules per string for a 1500V inverter across -5°C to 45°C ambient']
        },
        {
          id: 're-inverters-mppt',
          title: 'Solar Inverters, MPPT & DC/AC Ratio Sizing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Compare string vs central inverters, Perturb-and-Observe / Incremental Conductance MPPT, and DC/AC overloading (clipping vs LCOE).',
          whyItMatters: 'Optimizing DC/AC ratio (typically 1.15–1.35) maximizes energy harvest during shoulder hours.',
          prerequisites: ['re-pv-modules'],
          skills: ['MPPT', 'String vs Central Inverters', 'DC/AC Ratio'],
          concepts: ['MPPT voltage window tracking', 'Inverter clipping losses', 'Reactive power (P-Q) capability'],
          resources: [
            { title: 'NPTEL Power Electronics for Renewables', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Simulate hourly inverter clipping loss across DC/AC ratios from 1.0 to 1.4 in Python']
        },
        {
          id: 're-bos-protection',
          title: 'Balance of System: DC/AC Cabling, SPDs & Earthing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Size DC string cables (<1.5% voltage drop), combiner boxes, DC fuses, Type 1/2 Surge Protection Devices, and lightning/earthing systems.',
          whyItMatters: 'DC arc faults and improper SPD/earthing cause solar plant fires and insurance rejections.',
          prerequisites: ['re-pv-modules'],
          skills: ['DC/AC Cable Sizing', 'Surge Protection', 'PV Earthing'],
          concepts: ['Voltage drop & ampacity derating', 'DC string fusing & isolators', 'IEC 62305 lightning & Type 1+2 SPDs'],
          resources: [
            { title: 'IEC Solar & Electrical Standards', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Prepare a complete DC-side cable sizing and voltage-drop calculation sheet for a 1 MWp block']
        }
      ]
    },
    {
      level: 3,
      title: 'Energy Yield Modeling & BESS Storage',
      description: 'PVsyst/SAM loss trees, Performance Ratio, and Battery Energy Storage Systems.',
      topics: [
        {
          id: 're-yield-pr',
          title: 'Yield Simulation (PVsyst / SAM) & Performance Ratio (PR)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Model soiling, shading, IAM, thermal, ohmic, and inverter losses; compute Performance Ratio (PR), P50/P90 uncertainty, and degradation.',
          whyItMatters: 'Banks finance solar projects only on bankable P50/P90 yield reports.',
          prerequisites: ['re-inverters-mppt'],
          skills: ['NREL SAM / PVsyst', 'Performance Ratio', 'P50 / P90'],
          concepts: ['Loss waterfall diagram', 'Temperature-corrected PR', 'P50 vs P90 bankable yield'],
          resources: [
            { title: 'NREL SAM Documentation', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Run a 1 MWp PV simulation in NREL SAM or pvlib-python and build a complete loss waterfall']
        },
        {
          id: 're-bess',
          title: 'Battery Energy Storage Systems (BESS) & Hybrid Sizing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Size LFP BESS containers (MW / MWh, 2h/4h duration), round-trip efficiency, augmentation schedules, and peak-shaving / RTC dispatch.',
          whyItMatters: 'Standalone solar saturates midday grids; solar+BESS delivers dispatchable peak power.',
          prerequisites: ['re-inverters-mppt'],
          skills: ['BESS Sizing', 'Hybrid Dispatch', 'Round-Trip Efficiency'],
          concepts: ['Power (MW) vs Energy (MWh) duration', 'DoD, cycle degradation & augmentation', 'Solar clipping recapture & peak shifting'],
          resources: [
            { title: 'NREL Energy Storage Docs', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Model a 1 MW solar + 2 MWh BESS peak-shaving dispatch schedule for a commercial tariff']
        }
      ]
    },
    {
      level: 4,
      title: 'Microgrids & Grid Integration',
      description: 'HOMER-style microgrids, anti-islanding, grid codes, and smart-inverter control.',
      topics: [
        {
          id: 're-microgrids',
          title: 'Hybrid Microgrids & Techno-Economic Optimization',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Optimize PV + Wind + BESS + Diesel generator dispatch for campuses/rural/industrial microgrids minimizing LCOE and unmet load.',
          whyItMatters: 'Commercial & industrial (C&I) open-access and remote microgrids require multi-source optimization.',
          prerequisites: ['re-bess', 're-wind-resource'],
          skills: ['Microgrid Design', 'HOMER / Dispatch', 'LCOE'],
          concepts: ['Grid-connected vs islanded transition', 'Load-following vs cycle-charging dispatch', 'LCOE, NPV & IRR metrics'],
          resources: [
            { title: 'NREL Microgrid Resources', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Optimize a campus PV+BESS+DG microgrid in Python comparing LCOE against grid tariff']
        },
        {
          id: 're-grid-codes',
          title: 'Grid Interconnection, Anti-Islanding & Smart Inverters',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Implement IEEE 1547 / CEA grid-connectivity compliance: active/passive anti-islanding, Volt-VAR, Freq-Watt, and LVRT.',
          whyItMatters: 'Utilities reject plant commissioning if inverters trip during grid voltage sags or fail anti-islanding.',
          prerequisites: ['re-inverters-mppt', 're-bos-protection'],
          skills: ['IEEE 1547', 'Anti-Islanding', 'Volt-VAR Control'],
          concepts: ['RoCoF & frequency-shift anti-islanding', 'LVRT / HVRT ride-through curves', 'Power factor & Volt-VAR droop'],
          resources: [
            { title: 'CEA India Grid Connectivity Standards', type: 'documentation', url: 'https://cea.nic.in/' }
          ],
          practiceIdeas: ['Plot a Volt-VAR reactive power droop curve for a 1 MW solar inverter at PCC']
        }
      ]
    },
    {
      level: 5,
      title: 'Plant O&M, SCADA & Financial Economics',
      description: 'SCADA monitoring, thermal/EL diagnostics, and LCOE/PPA structuring.',
      topics: [
        {
          id: 're-scada-om',
          title: 'Plant SCADA, Fault Diagnostics & Predictive O&M',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Monitor string-level currents, inverter availability, IR thermography hotspots, soiling wash scheduling, and Modbus/IEC 60870 SCADA.',
          whyItMatters: 'A 2% unaddressed availability or soiling loss over 25 years destroys plant profitability.',
          prerequisites: ['re-yield-pr'],
          skills: ['Solar SCADA', 'IR Thermography', 'Predictive O&M'],
          concepts: ['Actual vs expected irradiance-normalized yield', 'PID, hotspot & string-fuse diagnostics', 'Cleaning ROI optimization'],
          resources: [
            { title: 'IEA PVPS Technical Reports', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Analyze a 30-day inverter CSV log to flag underperforming strings using irradiance-normalized PR']
        },
        {
          id: 're-economics-ppa',
          title: 'Techno-Economic Analysis: LCOE, Capex/Opex & PPAs',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Build 25-year solar/BESS cash-flow models computing LCOE, equity IRR, DSCR, degradation, and C&I/utility PPA tariffs.',
          whyItMatters: 'Renewable engineers must defend every technical upgrade (bifacial, tracker, BESS) by its impact on LCOE.',
          prerequisites: ['re-yield-pr', 're-bess'],
          skills: ['LCOE Modeling', 'Project Finance', 'PPA Structuring'],
          concepts: ['Discounted LCOE formula', 'Capex/Opex & WACC sensitivity', '25-year degradation & inverter replacement'],
          resources: [
            { title: 'NREL ATB & LCOE Methodology', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Compare 25-year LCOE of fixed-tilt monofacial vs single-axis-tracker bifacial PV in Python/Excel']
        },
        {
          id: 're-green-hydrogen',
          title: 'Green Hydrogen & Sector Coupling Overview',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 8,
          description: 'Understand PEM/alkaline electrolyzer load profiles, renewable-to-H2 sizing, and round-the-clock (RTC) power matching.',
          whyItMatters: 'Green ammonia and industrial decarbonization are emerging growth verticals for EEE/Chemical engineers.',
          prerequisites: ['re-bess', 're-economics-ppa'],
          skills: ['Green Hydrogen', 'Electrolyzers', 'RTC Power'],
          concepts: ['Alkaline vs PEM electrolyzer ramp rates', 'Specific energy (kWh/kg H2)', 'RTC renewable curtailment capture'],
          resources: [
            { title: 'IEA Hydrogen & Renewables Portal', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
          ],
          practiceIdeas: ['Estimate kg/day green hydrogen output from a 10 MW curtailed solar+wind profile']
        }
      ]
    },
    {
      level: 6,
      title: 'Codes, Drawings & Commissioning',
      description: 'Single-line diagrams (SLDs), AutoCAD layouts, and commissioning checklists.',
      topics: [
        {
          id: 're-sld-commissioning',
          title: 'Single-Line Diagrams (SLDs) & Plant Commissioning',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Read and draft AC/DC SLDs, string-layout drawings, insulation resistance (Megger), Voc/Isc string tests, and grid-sync commissioning.',
          whyItMatters: 'Design and site engineers communicate entirely through SLDs and IEC 62446 commissioning test sheets.',
          prerequisites: ['re-bos-protection', 're-grid-codes'],
          skills: ['SLD Drafting', 'IEC 62446', 'Commissioning'],
          concepts: ['DC-to-AC SLD symbols & ratings', 'Megger insulation & polarity checks', 'Witness testing & punch-lists'],
          resources: [
            { title: 'IEC 62446 PV Commissioning', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Create a complete 100 kWp rooftop PV commissioning test sheet (Voc, Isc, IR, earth resistance)']
        },
        {
          id: 're-pvlib-automation',
          title: 'Automated Solar Analytics with pvlib-python',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Use pvlib-python for solar position, clear-sky/TMY weather parsing, single-axis backtracking, and automated array yield modeling.',
          whyItMatters: 'Python automation lets yield analysts batch-process dozens of sites and weather years rapidly.',
          prerequisites: ['re-yield-pr'],
          skills: ['pvlib-python', 'TMY Weather Data', 'Backtracking'],
          concepts: ['TMY3 / NSRDB weather files', 'Single-axis tracker backtracking', 'CEC / Sandia module & inverter models'],
          resources: [
            { title: 'pvlib-python Documentation', type: 'documentation', url: 'https://pvlib-python.readthedocs.io/' }
          ],
          practiceIdeas: ['Simulate fixed-tilt vs 1-axis tracking with backtracking over a TMY file in pvlib-python']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'PV String Sizing & Cold-Temperature Voc Safety Calculator',
      difficulty: 'easy',
      description: 'Build a Python tool that validates PV string lengths, MPPT voltage windows, and DC cable voltage drop across site extreme temperatures.',
      whyBuildIt: 'Prevents the most expensive beginner mistake in solar design—over-voltage inverter damage on cold mornings.',
      estimatedTime: '1 week',
      technologies: ['Python', 'PV Module Datasheets', 'IEC Cable Sizing'],
      skillsLearned: ['String Sizing', 'Temperature Derating', 'Voltage Drop'],
      features: ['Cold Voc_max & hot Vmp_min checks', 'Inverter MPPT window verification', 'DC cable mm^2 & % drop solver', 'Clear pass/fail engineering report'],
      developmentSteps: [
        'Accept module Voc, Vmp, Isc, Imp, and beta_Voc / gamma_Pmp temperature coefficients',
        'Accept inverter Vmax_dc, MPPT_min, MPPT_max, and site T_min / T_max',
        'Compute valid min/max modules per string with safety margin',
        'Calculate DC string cable cross-section keeping voltage drop <= 1.5%',
        'Check parallel strings per MPPT against inverter Imax_dc',
        'Output formatted sizing summary for 3 commercial module/inverter pairs'
      ],
      relatedTopicIds: ['re-pv-modules', 're-bos-protection']
    },
    {
      title: 'Wind Turbine AEP & Weibull Capacity Factor Analyzer',
      difficulty: 'easy',
      description: 'Model site wind-speed measurements using Weibull distributions, extrapolate to hub height via wind shear, and compute Annual Energy Production.',
      whyBuildIt: 'Covers core wind resource assessment and capacity factor math.',
      estimatedTime: '1 week',
      technologies: ['Python', 'SciPy', 'Matplotlib'],
      skillsLearned: ['Weibull Fitting', 'Wind Shear Extrapolation', 'AEP Estimation'],
      features: ['10m-to-100m shear extrapolation', 'Weibull PDF fit', 'Turbine power curve integration', 'Capacity factor & wake loss sensitivity'],
      developmentSteps: [
        'Generate or load hourly 10m wind speed data and extrapolate to 100m hub height',
        'Fit Weibull shape (k) and scale (c) parameters using SciPy',
        'Digitize a 3 MW wind turbine power curve (cut-in, rated, cut-out)',
        'Integrate power curve against Weibull PDF to compute gross and net AEP',
        'Apply wake, availability, and electrical loss factors',
        'Plot wind speed histogram, fitted Weibull curve, and energy rose'
      ],
      relatedTopicIds: ['re-wind-resource']
    },
    {
      title: 'Hourly Solar PV Yield & Clipping Simulator with pvlib-python',
      difficulty: 'medium',
      description: 'Simulate an 8760-hour solar PV plant in pvlib-python comparing fixed-tilt vs single-axis backtracking across DC/AC ratios from 1.0 to 1.4.',
      whyBuildIt: 'Demonstrates bankable yield modeling and DC/AC optimization.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'pvlib-python', 'Pandas', 'Matplotlib'],
      skillsLearned: ['pvlib-python', 'Backtracking', 'DC/AC Ratio Optimization'],
      features: ['8760-hour POA transposition', 'Single-axis tracker backtracking', 'Inverter clipping loss waterfall', 'Performance Ratio (PR) summary'],
      developmentSteps: [
        'Load hourly TMY weather data (GHI, DNI, DHI, Tamb, wind) for an Indian location',
        'Compute solar position and POA irradiance for fixed-tilt and 1-axis tracker',
        'Model cell temperature (SAPM/NOCT) and DC array output',
        'Apply inverter efficiency and max AC power clipping across DC/AC = 1.0..1.4',
        'Compute annual kWh/kWp specific yield and Performance Ratio',
        'Plot monthly yield bars and clipping loss curve'
      ],
      relatedTopicIds: ['re-solar-resource', 're-inverters-mppt', 're-yield-pr', 're-pvlib-automation']
    },
    {
      title: 'C&I Solar + BESS Peak-Shaving & LCOE Optimizer',
      difficulty: 'medium',
      description: 'Optimize a commercial campus PV + LFP BESS system over 8760 hours of load and Time-of-Day tariff data to minimize electricity bill and LCOE.',
      whyBuildIt: 'Directly mirrors real C&I solar+storage engineering work.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'NumPy', 'Pandas', 'Financial Modeling'],
      skillsLearned: ['BESS Dispatch', 'Peak Shaving', 'LCOE & IRR'],
      features: ['8760-hour PV + load balance', 'BESS SoC & round-trip efficiency dispatch', '25-year degraded cash-flow & LCOE', 'Payback & IRR sensitivity table'],
      developmentSteps: [
        'Synthesize or load an 8760-hour commercial facility load profile with ToD tariffs',
        'Simulate solar generation and compute net load (surplus vs deficit)',
        'Implement a rule-based BESS dispatch charging on solar surplus/off-peak and discharging at peak',
        'Sweep PV kWp and BESS kWh sizes while tracking battery cycle count',
        'Build a 25-year financial model with degradation, O&M, and inverter/BESS augmentation',
        'Identify the minimum-LCOE / highest-IRR configuration'
      ],
      relatedTopicIds: ['re-bess', 're-microgrids', 're-economics-ppa']
    },
    {
      title: 'Solar Plant SCADA Performance Anomaly & String Fault Detector',
      difficulty: 'hard',
      description: 'Build a SCADA analytics pipeline that ingests inverter/weather telemetry, computes weather-normalized Performance Ratio, and flags string faults, soiling, and clipping.',
      whyBuildIt: 'Combines domain-specific PV physics with data analytics for high-value O&M engineering roles.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'pvlib-python', 'Pandas', 'Plotly / Matplotlib'],
      skillsLearned: ['SCADA Diagnostics', 'Irradiance Normalization', 'Soiling & Fault Detection'],
      features: ['Expected vs actual power baseline', 'Soiling rate estimation between rain/wash', 'Underperforming string anomaly alerts', 'Automated daily O&M health report'],
      developmentSteps: [
        'Generate realistic 60-day 15-minute SCADA dataset with injected soiling, string trip, and inverter derating',
        'Filter valid daytime irradiance windows (>100 W/m^2) and compute expected clear-sky/POA power',
        'Calculate temperature-corrected Performance Ratio per inverter',
        'Detect gradual PR decay (soiling) vs sudden step drops (string fuse/MC4 fault)',
        'Flag thermal derating events when inverter cabinet temp exceeds threshold',
        'Output an operator-ready daily O&M fault summary'
      ],
      relatedTopicIds: ['re-yield-pr', 're-scada-om', 're-pvlib-automation']
    }
  ],
  interviewPreparation: [
    'Why do we size solar PV strings using the lowest expected ambient temperature rather than the highest?',
    'Explain Performance Ratio (PR) — why can PR be higher in winter than in summer?',
    'What is DC/AC overloading (inverter loading ratio), and why do plants use 1.2–1.35 instead of 1.0?',
    'Explain the Betz limit in wind energy and why real turbines operate around 40–48% Cp.',
    'Compare centralized vs string inverters for a 50 MW utility plant vs a 500 kW rooftop plant.',
    'How does anti-islanding protection work, and why is it mandatory for grid-tied inverters?',
    'Explain LCOE and list the 3 levers that reduce solar+BESS LCOE the most.'
  ],
  recommendedResources: [
    { title: 'NREL System Advisor Model (SAM)', type: 'documentation', url: 'https://pvpmc.sandia.gov/' },
    { title: 'pvlib-python Official Documentation', type: 'documentation', url: 'https://pvlib-python.readthedocs.io/' },
    { title: 'NPTEL Solar & Wind Energy Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'Sandia PV Performance Modeling Collaborative', type: 'documentation', url: 'https://pvpmc.sandia.gov/' }
  ]
};
