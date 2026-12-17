module.exports = {
  slug: 'electrical-design-engineer',
  title: 'Electrical Design Engineer (MEP, Panels & Industrial Power)',
  category: 'Electrical & Power',
  branches: ['EEE', 'ECE'],
  description: 'Design safe, code-compliant industrial and building electrical systems—covering load schedules, transformer/DG sizing, cable sizing, switchgear/panel design, earthing, lighting, and AutoCAD Electrical.',
  requiredSkills: [
    'Load Calculation & Diversity Factors',
    'Single-Line Diagrams (SLDs) & AutoCAD Electrical',
    'Cable Sizing, Voltage Drop & Short-Circuit Rating',
    'Switchgear, MCC/PCC Panels & Protection Coordination',
    'Transformer & DG Backup Sizing',
    'Earthing & Lightning Protection (IS 3043 / IEC 62305)',
    'Lighting Design (DIALux / IS 3646)',
    'Power Factor Correction (APFC) & Harmonics'
  ],
  tags: ['hardware', 'field-work', 'design', 'power', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Electrical Design Engineer (MEP / Buildings / Data Centers)',
      'Switchgear & Panel (PCC/MCC) Design Engineer',
      'Industrial Plant Electrical Engineer',
      'Electrical BIM / CAD Engineer'
    ],
    certifications: [
      'NPTEL Illumination Engineering & Electrical Systems',
      'AutoCAD Electrical / Revit MEP Training',
      'DIALux Evo Lighting Design Proficiency'
    ],
    typicalEmployers: [
      'EPC & MEP Engineering Firms (L&T Construction, Tata Projects, Sterling & Wilson, Voltas, Jacobs, WSP)',
      'Switchgear & Panel OEMs (Schneider Electric, ABB, Siemens, L&T Switchgear, Eaton)',
      'Data Centers, Industrial Plants & Consultancies (STT GDC, CtrlS, Reliance, Tata Consulting Engineers)'
    ],
    entryRoute: 'Master IS/IEC cable sizing (ampacity derating, voltage drop, short-circuit I^2t), SLD drafting, and switchgear discrimination; build a complete building/factory electrical design package.',
    futureOutlook: 'Hyperscale data centers, EV charging hubs, semiconductor/battery gigafactories, and metro stations in India are creating strong demand for MEP and industrial electrical design engineers.'
  },
  levels: [
    {
      level: 1,
      title: 'Load Schedules & Electrical Fundamentals',
      description: 'Three-phase power, connected vs maximum demand, and power factor.',
      topics: [
        {
          id: 'ee-power-circuits',
          title: 'Three-Phase Power, Load Schedules & Demand Diversity',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Build electrical load schedules from connected kW, apply demand and diversity factors, balance single-phase loads across R-Y-B, and size main incomers.',
          whyItMatters: 'Every building and factory design starts with an accurate maximum demand (kVA) load schedule.',
          prerequisites: [],
          skills: ['Load Scheduling', 'Three-Phase Power', 'Demand Diversity'],
          concepts: ['Connected load vs Maximum Demand (kVA)', 'R-Y-B phase balancing', 'Motor starting kVA & locked-rotor current'],
          resources: [
            { title: 'NPTEL Electrical Systems & Machines', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Prepare a balanced 3-phase load schedule (lighting, HVAC, elevators, motors) for a 5-story office building']
        },
        {
          id: 'ee-standards-codes',
          title: 'Indian & International Electrical Codes (IS / IEC / NBC)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Navigate NBC 2016 Part 8, CEA Safety Regulations, IEC 60364, and IP/IK enclosure ratings for indoor/outdoor equipment.',
          whyItMatters: 'Designs fail statutory CEIG/CEA inspection if clearances, IP ratings, or fire-survival cables violate code.',
          prerequisites: [],
          skills: ['IS / IEC Standards', 'NBC 2016', 'CEIG Compliance'],
          concepts: ['IP54/IP65/IP67 enclosure ratings', 'FRLS vs fire-survival (FS) cables', 'Switchroom statutory clearances'],
          resources: [
            { title: 'CEA Electrical Safety Regulations', type: 'documentation', url: 'https://cea.nic.in/' },
            { title: 'IEC Standards Portal', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Create a checklist of CEIG statutory clearance and fire-safety requirements for an 11 kV / 415 V substation room']
        }
      ]
    },
    {
      level: 2,
      title: 'SLDs, CAD & Cable Sizing',
      description: 'AutoCAD Electrical schematics, cable derating, voltage drop, and short-circuit.',
      topics: [
        {
          id: 'ee-autocad-electrical',
          title: 'Single-Line Diagrams (SLDs) & AutoCAD Electrical Schematics',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Draft MV/LV Single-Line Diagrams, DOL/Star-Delta/VFD motor control schematics, wire numbering, and panel GA drawings.',
          whyItMatters: 'The SLD and control schematic are the universal blueprints handed to panel builders and site contractors.',
          prerequisites: ['ee-power-circuits'],
          skills: ['AutoCAD Electrical', 'SLD Drafting', 'Control Schematics'],
          concepts: ['IEC 60617 electrical symbols', 'DOL vs Star-Delta vs VFD starter wiring', 'Panel GA & terminal block schedules'],
          resources: [
            { title: 'Autodesk AutoCAD Electrical Docs', type: 'documentation', url: 'https://help.autodesk.com/' }
          ],
          practiceIdeas: ['Draft a complete SLD from 11 kV RMU -> 1000 kVA Transformer -> Main PCC -> Sub-DBs and DG AMF']
        },
        {
          id: 'ee-cable-sizing-protection',
          title: 'Cable Sizing (Ampacity, Derating, Voltage Drop & I^2t)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Size XLPE/PVC Cu/Al cables using 3 mandatory checks: continuous derated ampacity (ambient/grouping/soil), % voltage drop, and adiabatic short-circuit withstand (I^2t = k^2 S^2).',
          whyItMatters: 'Checking only ampacity leaves long feeders with excessive voltage drop or melted insulation under fault.',
          prerequisites: ['ee-power-circuits', 'ee-autocad-electrical'],
          skills: ['Cable Sizing', 'Voltage Drop', 'Short-Circuit Withstand'],
          concepts: ['Ambient, grouping & soil thermal derating', '3% / 5% voltage drop limits', 'Adiabatic short-circuit check (k^2*S^2 >= I^2*t)'],
          resources: [
            { title: 'IEC 60364 / Cable Sizing Reference', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Build a Python/Excel cable sizing calculator enforcing all 3 checks (ampacity, drop, short-circuit)']
        }
      ]
    },
    {
      level: 3,
      title: 'Switchgear, Transformers, DG & Panels',
      description: 'PCC/MCC panels, ACB/MCCB/MCB/RCCB coordination, transformers, and UPS/DG.',
      topics: [
        {
          id: 'ee-switchgear-panels',
          title: 'Switchgear Selection (ACB, MCCB, MCB, RCCB) & Discrimination',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Select breaking capacity (Icu/Ics), Type B/C/D MCB curves, 30mA/300mA RCCB/RCBO earth-leakage protection, and breaker selectivity/cascading.',
          whyItMatters: 'Poor breaker discrimination causes a minor branch fault to trip the entire building’s main ACB.',
          prerequisites: ['ee-cable-sizing-protection'],
          skills: ['Switchgear', 'Breaker Selectivity', 'PCC / MCC Panels'],
          concepts: ['Icu vs Ics vs Icw ratings', 'Type 1 vs Type 2 motor coordination', 'Time-current & energy selectivity'],
          resources: [
            { title: 'Schneider Electric Electrical Installation Guide', type: 'documentation', url: 'https://www.se.com/' }
          ],
          practiceIdeas: ['Select and verify selectivity between a 1600A Main ACB, 250A feeder MCCB, and 32A final MCB']
        },
        {
          id: 'ee-transformer-dg-ups',
          title: 'Transformer, DG Set & UPS Sizing (N+1 Redundancy)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Size distribution transformers (ONAN/dry-type, %Z impedance, loading), Diesel Generators (motor-starting kVA dip), and Online Double-Conversion UPS + batteries.',
          whyItMatters: 'Data centers and hospitals require N+1 UPS/DG sizing that survives peak motor inrush without voltage collapse.',
          prerequisites: ['ee-power-circuits', 'ee-switchgear-panels'],
          skills: ['Transformer Sizing', 'DG Sizing', 'UPS & Batteries'],
          concepts: ['Transformer %Z & fault level calculation', 'DG step-load & motor inrush dip', 'UPS kVA/kW & 15-min VRLA/LFP battery'],
          resources: [
            { title: 'CEA Technical Standards', type: 'documentation', url: 'https://cea.nic.in/' }
          ],
          practiceIdeas: ['Size a 1000 kVA transformer (with %Z=5% fault kA) and an N+1 200 kVA UPS battery bank for 15-min backup']
        }
      ]
    },
    {
      level: 4,
      title: 'Earthing, Lightning & Lighting Design',
      description: 'IS 3043 earthing, IEC 62305 lightning protection, and DIALux illumination.',
      topics: [
        {
          id: 'ee-earthing-lightning',
          title: 'Earthing Systems (TN-S, TT) & Lightning Protection (IEC 62305)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design plate/pipe earthing pits per IS 3043, size protective earth (PE) conductors, and apply Rolling Sphere lightning air-termination & Type 1/2 SPDs.',
          whyItMatters: 'Faulty earthing turns metallic panel enclosures lethal and destroys sensitive PLC/IT electronics during lightning.',
          prerequisites: ['ee-switchgear-panels'],
          skills: ['IS 3043 Earthing', 'IEC 62305 Lightning', 'SPDs'],
          concepts: ['TN-S vs TT earthing topologies', 'Earth resistance & soil resistivity', 'Rolling sphere LPL I–IV & Type 1+2 SPDs'],
          resources: [
            { title: 'IEC 62305 Lightning Protection', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Determine rolling-sphere lightning protection level and down-conductor spacing for a 30m × 20m factory']
        },
        {
          id: 'ee-lighting-dialux',
          title: 'Interior & Street Lighting Design (DIALux / IS 3646)',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Compute target Lux levels, uniformity (U0), UGR glare limits, LPD (W/m^2) per ECBC, and emergency egress lighting.',
          whyItMatters: 'MEP consultancies expect junior electrical engineers to deliver DIALux Lux plots and circuiting.',
          prerequisites: ['ee-power-circuits'],
          skills: ['DIALux', 'IS 3646 Lighting', 'ECBC LPD'],
          concepts: ['Lumen method & utilization factor', 'UGR glare & uniformity U0', 'ECBC Lighting Power Density (W/m^2)'],
          resources: [
            { title: 'DIALux Official Documentation', type: 'documentation', url: 'https://www.dialux.com/' }
          ],
          practiceIdeas: ['Calculate LED luminaire count and W/m^2 LPD for a 20m × 12m office targeting 400 Lux']
        }
      ]
    },
    {
      level: 5,
      title: 'Power Factor, Harmonics & Panel Engineering',
      description: 'APFC capacitor banks, detuned harmonic filters, and busbar thermal design.',
      topics: [
        {
          id: 'ee-apfc-harmonics',
          title: 'Power Factor Correction (APFC) & Detuned Harmonic Filters',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Size multi-step APFC capacitor banks (kVAR) to hit 0.99 PF, add 7%/14% detuned reactors to prevent resonance with VFDs, and check IEEE 519 THD.',
          whyItMatters: 'Plain capacitor banks without detuned reactors explode or overheat in factories with VFDs and UPSs.',
          prerequisites: ['ee-power-circuits', 'ee-transformer-dg-ups'],
          skills: ['APFC Sizing', 'Detuned Reactors', 'IEEE 519 Harmonics'],
          concepts: ['kVAR calculation (P*(tan phi1 - tan phi2))', '7% (189 Hz) detuned resonance avoidance', 'Active vs passive harmonic mitigation'],
          resources: [
            { title: 'IEEE Power Quality Resources', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Size a 12-step detuned APFC panel raising a 600 kW plant from 0.82 PF to 0.99 PF']
        },
        {
          id: 'ee-busbar-panel-design',
          title: 'LV Panel Busbar Sizing, Clearance & Thermal Rise (IEC 61439)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Size copper/aluminum busbars for ampacity and short-circuit electrodynamic bracing, and apply IEC 61439 Form 1–4b compartmentalization.',
          whyItMatters: 'Panel OEMs (Schneider, ABB, L&T) test IEC 61439 temperature rise and Form separation in design interviews.',
          prerequisites: ['ee-switchgear-panels'],
          skills: ['IEC 61439', 'Busbar Sizing', 'Panel Form 1-4b'],
          concepts: ['IEC 61439 Form 1/2/3b/4b separation', 'Busbar skin effect & derating', 'Short-circuit support insulator spacing'],
          resources: [
            { title: 'IEC 61439 Low-Voltage Assemblies', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Size main horizontal Cu busbars for a 1600A Form-4b PCC panel with temperature-rise derating']
        }
      ]
    },
    {
      level: 6,
      title: 'Estimation, MEP BIM & Energy Audits',
      description: 'Electrical BOQ, Revit MEP coordination, and energy efficiency.',
      topics: [
        {
          id: 'ee-boq-estimation',
          title: 'Electrical BOQ, Cable Tray Routing & Tender Estimation',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Prepare itemized Bills of Quantities (cables, glands, lugs, perforated/ladder trays, panels, earthing strips) and cable-tray fill calculations.',
          whyItMatters: 'Accurate BOQs prevent 20% budget overruns and site material shortages.',
          prerequisites: ['ee-autocad-electrical', 'ee-cable-sizing-protection'],
          skills: ['Electrical BOQ', 'Cable Tray Sizing', 'Tender Estimation'],
          concepts: ['40% cable-tray fill factor', 'MV/LV/ELV tray separation', 'Gland, lug & termination schedules'],
          resources: [
            { title: 'NPTEL Construction & Estimation', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Size perforated/ladder cable trays for 12 power feeders maintaining 40% fill and 1D spacing']
        },
        {
          id: 'ee-revit-mep-bim',
          title: 'Electrical BIM Coordination (Revit MEP) & Clash Avoidance',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Coordinate cable trays, busducts, light fixtures, and panel rooms with HVAC ducts and structural beams in 3D BIM.',
          whyItMatters: 'Modern hospitals, airports, and data centers require 3D clash-free electrical routing before construction.',
          prerequisites: ['ee-boq-estimation'],
          skills: ['Revit MEP', 'Busduct Routing', 'Clash Coordination'],
          concepts: ['Panel working-clearance zones', 'Busduct vs parallel cables', 'HVAC/plumbing vs tray clearance'],
          resources: [
            { title: 'Autodesk Revit MEP Docs', type: 'documentation', url: 'https://help.autodesk.com/' }
          ],
          practiceIdeas: ['Map out a 3-service ceiling corridor cross-section showing clearance between HV/LV trays, ELV, and HVAC']
        },
        {
          id: 'ee-energy-audit',
          title: 'Industrial Energy Audits & ECBC Efficiency',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Identify energy savings via IE3/IE4 motors, VFD pump/fan retrofits (affinity laws), LED lighting, and transformer no-load/load loss optimization.',
          whyItMatters: 'VFD retrofits on centrifugal pumps/fans follow the cube law and pay back in under 18 months.',
          prerequisites: ['ee-power-circuits', 'ee-apfc-harmonics'],
          skills: ['Energy Audit', 'VFD Affinity Laws', 'ECBC'],
          concepts: ['Pump/fan cube power law (P ~ N^3)', 'IE3/IE4 motor efficiency', 'Transformer optimum efficiency loading'],
          resources: [
            { title: 'BEE India Energy Conservation', type: 'documentation', url: 'https://beeindia.gov.in/' }
          ],
          practiceIdeas: ['Compute annual kWh and INR savings of replacing a throttled 45 kW pump with a VFD at 75% flow']
        },
        {
          id: 'ee-fire-elv',
          title: 'Fire Alarm, Access Control & ELV Systems Integration',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Coordinate addressable fire-alarm loops, PA/VA evacuation, CCTV/access control, and fire-rated FRLS/FS cable routing with MEP services.',
          whyItMatters: 'Building Fire NOC and occupancy certificates depend on compliant ELV & fire-survival wiring.',
          prerequisites: ['ee-standards-codes', 'ee-boq-estimation'],
          skills: ['ELV Systems', 'Fire Alarm', 'NBC Fire Safety'],
          concepts: ['Addressable Class-A/B fire loops', 'Fire-survival (FS) lift & pump cables', 'ELV-to-LV tray separation'],
          resources: [
            { title: 'CEA Electrical Safety Standards', type: 'documentation', url: 'https://cea.nic.in/' }
          ],
          practiceIdeas: ['Map out fire-alarm cause-and-effect triggers for HVAC damper shutdown and lift homing']
        }
      ]
    }
  ],
  projects: [
    {
      title: '3-Phase Building Load Schedule & Transformer/DG/APFC Sizer',
      difficulty: 'easy',
      description: 'Build a Python/Excel MEP engineering calculator computing balanced R-Y-B phase loads, maximum demand kVA, transformer loading, DG step-load capacity, and APFC kVAR.',
      whyBuildIt: 'Automates the exact Day-1 calculation sheet used by every MEP electrical consultant.',
      estimatedTime: '1 week',
      technologies: ['Python / Excel', 'IEC / NBC Standards'],
      skillsLearned: ['Load Scheduling', 'Transformer & DG Sizing', 'APFC kVAR'],
      features: ['R-Y-B phase imbalance check (<5%)', 'Diversity-factored kVA demand', 'Transformer fault-level (%Z) output', 'Detuned APFC step table'],
      developmentSteps: [
        'Define 25 building loads (lighting, HVAC chillers, pumps, lifts, IT UPS, EV chargers)',
        'Assign R, Y, B phases and verify phase current imbalance stays under 5%',
        'Apply NBC diversity factors to compute total Maximum Demand (kVA)',
        'Size distribution transformer at <=75% continuous loading and compute LV bus fault kA',
        'Size backup DG set checking largest motor DOL/VFD starting kVA dip',
        'Calculate 7%-detuned APFC kVAR required to raise PF from 0.85 to 0.99'
      ],
      relatedTopicIds: ['ee-power-circuits', 'ee-transformer-dg-ups', 'ee-apfc-harmonics']
    },
    {
      title: 'IEC Cable Sizing Tool (Ampacity + Voltage Drop + Short-Circuit I^2t)',
      difficulty: 'easy',
      description: 'Implement a Python cable sizing tool checking all three mandatory IEC criteria—ambient/grouping derating, running/starting % voltage drop, and adiabatic fault withstand.',
      whyBuildIt: 'Eliminates undersized cables and demonstrates rigorous IEC 60364 / IS 732 engineering.',
      estimatedTime: '1 week',
      technologies: ['Python', 'IEC 60364', 'XLPE Cable Tables'],
      skillsLearned: ['Cable Derating', 'Voltage Drop', 'Adiabatic Withstand'],
      features: ['Cu/Al XLPE 1.5–400 mm^2 lookup', 'Ambient, grouping & soil derating', 'Running & motor-start % voltage drop', 'Adiabatic I^2t minimum cross-section'],
      developmentSteps: [
        'Encode standard 3.5C/4C XLPE armored cable ampacity, R, and X tables',
        'Apply combined derating factors (ambient temp, tray grouping, depth)',
        'Compute 3-phase voltage drop including power factor and cable reactance',
        'Compute minimum cross-section S_min = I_fault * sqrt(t_trip) / k',
        'Select the largest size satisfying all 3 checks (or parallel runs)',
        'Test across 5 motor and sub-main feeders'
      ],
      relatedTopicIds: ['ee-cable-sizing-protection']
    },
    {
      title: 'G+4 Commercial Complex Electrical SLD, Switchgear & Earthing Package',
      difficulty: 'medium',
      description: 'Create a complete electrical design package: 11kV/415V SLD, breaker selectivity verification, IS 3043 earthing pit sizing, and IEC 62305 rolling-sphere lightning design.',
      whyBuildIt: 'Replicates an authentic consulting-firm deliverable from HV incomer to final sub-DB.',
      estimatedTime: '2-3 weeks',
      technologies: ['AutoCAD / LibreCAD', 'IS 3043', 'IEC 62305', 'IEC 61439'],
      skillsLearned: ['SLD Drafting', 'Breaker Selectivity', 'Earthing & Lightning'],
      features: ['11kV RMU -> Transformer -> PCC -> DB SLD', 'ACB/MCCB/MCB selectivity table', 'IS 3043 earth pit count calculation', 'Rolling-sphere LPS & SPD Zone 0-2 layout'],
      developmentSteps: [
        'Draft clean Single-Line Diagram showing 11kV RMU, 1000kVA transformer, DG AMF, and main PCC',
        'Verify breaking capacity (Icu/Ics >= bus fault kA) and selectivity across 3 breaker tiers',
        'Size main PCC copper busbars and specify IEC 61439 Form 4b separation',
        'Calculate number of GI/Cu earth pits per IS 3043 for <1 ohm grid resistance',
        'Apply IEC 62305 rolling-sphere method for roof air-termination and Type 1+2 SPDs',
        'Compile a client-ready design basis report (DBR)'
      ],
      relatedTopicIds: ['ee-autocad-electrical', 'ee-switchgear-panels', 'ee-earthing-lightning', 'ee-busbar-panel-design']
    },
    {
      title: 'ECBC-Compliant Illumination & Cable Tray BOQ Design',
      difficulty: 'medium',
      description: 'Design interior and perimeter LED lighting for a 1,500 m^2 industrial/office floor per IS 3646 & ECBC LPD limits, paired with a 40%-fill cable tray & BOQ schedule.',
      whyBuildIt: 'Combines lighting design, energy-code compliance, and practical BOQ estimation.',
      estimatedTime: '2 weeks',
      technologies: ['DIALux / Python', 'IS 3646', 'ECBC', 'BOQ'],
      skillsLearned: ['Illumination Design', 'ECBC Compliance', 'Cable Tray BOQ'],
      features: ['Zone-wise Lux & uniformity check', 'ECBC W/m^2 LPD compliance', 'Perforated/ladder tray fill sizing', 'Itemized cable/tray/fixture BOQ'],
      developmentSteps: [
        'Define 4 zones (open office, server room, corridor, warehouse) with IS 3646 Lux targets',
        'Compute luminaire counts using Room Index, Utilization Factor, and Maintenance Factor',
        'Verify Lighting Power Density (W/m^2) meets ECBC limits',
        'Route power, lighting, and ELV cable trays maintaining 40% spare capacity',
        'Generate itemized BOQ for luminaires, cables, trays, glands, and lugs',
        'Add emergency exit lighting circuiting on UPS'
      ],
      relatedTopicIds: ['ee-lighting-dialux', 'ee-boq-estimation']
    },
    {
      title: 'N+1 Data Center Power Distribution & Energy-Audit Digital Package',
      difficulty: 'hard',
      description: 'Architect a Tier-III-style 2N/N+1 critical power distribution design (Dual MV feeds, Transformers, DGs, Online UPS + LFP BESS, Busways) plus VFD retrofit ROI analysis.',
      whyBuildIt: 'Targets high-paying Data Center & Industrial MEP engineering roles.',
      estimatedTime: '3-4 weeks',
      technologies: ['SLD', 'Short-Circuit & Selectivity', 'UPS Sizing', 'Energy Audit'],
      skillsLearned: ['2N / N+1 Critical Power', 'UPS & Busway Design', 'ROI Energy Analysis'],
      features: ['Concurrent-maintainable A+B power SLD', 'UPS kW & 15-min battery sizing', 'Overhead busway & PDU feeder sizing', 'Chiller-pump VFD cube-law ROI model'],
      developmentSteps: [
        'Define 1 MW IT critical load + 400 kW cooling mechanical load with PUE target 1.4',
        'Architect concurrent-maintainable A+B power paths with STS/ATS and N+1 DG/UPS',
        'Size 480V/415V UPS battery banks for 15-minute ride-through at end-of-life',
        'Size all MV/LV cables, busways, and verify fault-current & selectivity margins',
        'Model VFD retrofits on chilled-water pumps using cubic affinity laws',
        'Produce executive Design Basis Report + CAPEX/OPEX energy summary'
      ],
      relatedTopicIds: ['ee-transformer-dg-ups', 'ee-switchgear-panels', 'ee-cable-sizing-protection', 'ee-energy-audit']
    }
  ],
  interviewPreparation: [
    'What are the three mandatory checks when sizing a low-voltage power cable?',
    'Explain the difference between ACB, MCCB, MCB, and RCCB/RCBO — when is each used?',
    'What is breaker selectivity (discrimination), and why is it critical in hospitals and data centers?',
    'Why do factories with VFDs need detuned reactors in their APFC capacitor panels?',
    'Explain TN-S vs TT earthing systems and why earth-loop impedance matters.',
    'How do you calculate the kVA rating of a transformer and estimate its secondary short-circuit fault current?',
    'Explain DOL vs Star-Delta vs VFD motor starting in terms of starting current and torque.'
  ],
  recommendedResources: [
    { title: 'CEA Electrical Safety & Technical Standards', type: 'documentation', url: 'https://cea.nic.in/' },
    { title: 'Schneider Electric Installation Guide', type: 'documentation', url: 'https://www.se.com/' },
    { title: 'NPTEL Electrical Engineering Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'BEE India Energy Conservation', type: 'documentation', url: 'https://beeindia.gov.in/' }
  ]
};
