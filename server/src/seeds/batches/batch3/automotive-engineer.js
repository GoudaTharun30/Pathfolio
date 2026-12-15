module.exports = {
  slug: 'automotive-engineer',
  title: 'Automotive Engineer (Chassis, Vehicle Dynamics & Systems)',
  category: 'Manufacturing & Automotive',
  branches: ['Mechanical', 'EEE', 'ECE'],
  description: 'Engineer vehicle chassis, suspension kinematics, braking/steering systems, NVH, crashworthiness, and ADAS/embedded vehicle integration.',
  requiredSkills: [
    'Vehicle Dynamics (Longitudinal, Lateral, Vertical)',
    'Suspension Kinematics & Compliance',
    'Braking, Steering & Tire Mechanics',
    'Chassis & BIW Structural Design',
    'Powertrain & Driveline Integration',
    'NVH & Crashworthiness Basics',
    'CAN / Vehicle E/E Architecture',
    'Homologation (CMVR / AIS / NCAP)'
  ],
  tags: ['hardware', 'math-heavy', 'automotive', 'design', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Vehicle Dynamics & Chassis Engineer',
      'Automotive Body / BIW Design Engineer',
      'Powertrain / Thermal Integration Engineer',
      'Homologation & Vehicle Testing Engineer'
    ],
    certifications: [
      'NPTEL Vehicle Dynamics & Automotive Engineering',
      'MathWorks Vehicle Dynamics Blockset Training',
      'ISO 26262 / SAE Technical Fundamentals'
    ],
    typicalEmployers: [
      'Automotive OEMs (Tata Motors, Mahindra, Maruti Suzuki, Hyundai, Bajaj, TVS, Royal Enfield)',
      'Global R&D Centers (Mercedes-Benz R&D, Stellantis, Renault-Nissan, Volvo, Daimler)',
      'Tier-1 Suppliers & Motorsport (Bosch, ZF, Continental, Gabriel, Formula Bharat teams)'
    ],
    entryRoute: 'Strong mechanics, dynamics, and CAD/MATLAB fundamentals; Formula Bharat / SAE Baja or documented suspension/tire/lap-time simulation projects carry huge weight.',
    futureOutlook: 'Software-defined vehicles (SDVs), EV skateboards, Bharat NCAP safety ratings, and ADAS integration are reshaping traditional mechanical-only automotive roles.'
  },
  levels: [
    {
      level: 1,
      title: 'Vehicle Performance & Tire Mechanics',
      description: 'Road loads, weight transfer, braking distribution, and Pacejka tire curves.',
      topics: [
        {
          id: 'auto-longitudinal',
          title: 'Longitudinal Dynamics, Acceleration & Braking Balance',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Analyze tractive effort, gear ratios, longitudinal load transfer, ideal vs fixed brake proportioning, and ABS slip targets.',
          whyItMatters: 'Rear-wheel lockup before front-wheel lockup causes violent spin instability under emergency braking.',
          prerequisites: [],
          skills: ['Longitudinal Dynamics', 'Brake Bias', 'Gear Ratio Sizing'],
          concepts: ['Dynamic axle weight transfer', 'Ideal parabolic brake distribution', 'Tractive effort vs speed curves'],
          resources: [
            { title: 'NPTEL Vehicle Dynamics', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Mechanical Dynamics', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Plot ideal vs fixed front/rear braking force curve and identify lockup crossover deceleration']
        },
        {
          id: 'auto-tires',
          title: 'Tire Mechanics, Slip Angle & Pacejka Magic Formula',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Understand pneumatic trail, slip angle, camber thrust, load sensitivity, and the friction ellipse combining longitudinal/lateral forces.',
          whyItMatters: 'The four small tire contact patches generate every force that accelerates, turns, or stops a vehicle.',
          prerequisites: [],
          skills: ['Tire Modeling', 'Pacejka Magic Formula', 'Friction Ellipse'],
          concepts: ['Slip angle & cornering stiffness', 'Tire load sensitivity', 'Combined slip friction ellipse'],
          resources: [
            { title: 'MathWorks Tire Modeling Docs', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Plot lateral force vs slip angle across 3 vertical loads using Pacejka Magic Formula in Python']
        }
      ]
    },
    {
      level: 2,
      title: 'Lateral & Vertical Vehicle Dynamics',
      description: 'Bicycle model, understeer/oversteer, ride comfort, and quarter-car models.',
      topics: [
        {
          id: 'auto-bicycle-handling',
          title: 'Bicycle Model, Understeer Gradient & Yaw Stability',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Derive the 2-DOF bicycle model, understeer gradient (K_us), characteristic/critical speed, and yaw-rate frequency response.',
          whyItMatters: 'ESC/ESP stability controllers and suspension tuning directly target understeer gradient and yaw damping.',
          prerequisites: ['auto-longitudinal', 'auto-tires'],
          skills: ['Bicycle Model', 'Understeer Gradient', 'Yaw Stability'],
          concepts: ['Ackermann vs high-speed cornering', 'Understeer vs neutral vs oversteer', 'Yaw rate & sideslip response'],
          resources: [
            { title: 'MathWorks Vehicle Dynamics Blockset', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Simulate a 2-DOF bicycle model step-steer response in Python comparing understeer vs oversteer']
        },
        {
          id: 'auto-ride-quartercar',
          title: 'Vertical Ride Dynamics & Quarter-Car Suspension Model',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Analyze sprung/unsprung mass modes, ride frequency (1.0–1.5 Hz), damping ratio tradeoffs, and road-profile PSD excitation.',
          whyItMatters: 'Indian road conditions require balancing body-control damping with harshness isolation.',
          prerequisites: ['auto-longitudinal'],
          skills: ['Quarter-Car Model', 'Ride Comfort', 'Damper Tuning'],
          concepts: ['Sprung (~1.2 Hz) vs wheel-hop (~12 Hz)', 'Ride vs road-holding tradeoff', 'ISO 2631 human comfort'],
          resources: [
            { title: 'NPTEL Mechanical Vibrations', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Simulate a 2-DOF quarter-car model over a speed-bump and sweep damping ratio zeta = 0.2..0.6']
        }
      ]
    },
    {
      level: 3,
      title: 'Suspension Kinematics, Steering & Chassis',
      description: 'Double wishbone/MacPherson geometry, roll centers, and BIW structures.',
      topics: [
        {
          id: 'auto-suspension-knc',
          title: 'Suspension Kinematics (Roll Center, Camber Gain, Anti-Dive)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design double wishbone and MacPherson strut geometries, instant centers, roll center migration, bump steer, and anti-dive/anti-squat.',
          whyItMatters: 'Kinematics dictate tire contact-patch camber and jacking forces during cornering and braking.',
          prerequisites: ['auto-bicycle-handling', 'auto-ride-quartercar'],
          skills: ['Suspension Kinematics', 'Roll Center', 'Anti-Geometry'],
          concepts: ['Instant center & roll center height', 'Roll couple & anti-roll bar stiffness', 'Bump steer & Ackerman %'],
          resources: [
            { title: 'NPTEL Automotive Chassis Systems', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Build a 2D double-wishbone kinematic solver in Python plotting camber & roll-center vs wheel travel']
        },
        {
          id: 'auto-chassis-biw',
          title: 'Chassis, Spaceframe & BIW Structural Design',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand torsional stiffness, load paths, sheet-metal BIW spot-weld flanges, EV skateboard battery protection, and lightweighting.',
          whyItMatters: 'A torsionally compliant chassis undermines suspension spring/ARB tuning.',
          prerequisites: ['auto-suspension-knc'],
          skills: ['BIW Design', 'Torsional Stiffness', 'Chassis Load Paths'],
          concepts: ['Torsional stiffness (Nm/deg)', 'Triangulated tubular vs monocoque', 'EV underbody side-pole load paths'],
          resources: [
            { title: 'ASME Mechanical Engineering', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Calculate torsional stiffness requirement relative to front/rear suspension roll stiffness']
        }
      ]
    },
    {
      level: 4,
      title: 'Powertrain, Thermal & E/E Integration',
      description: 'ICE/Hybrid/EV drivetrains, cooling, CAN networking, and ADAS sensors.',
      topics: [
        {
          id: 'auto-powertrain-cooling',
          title: 'Driveline, Transmission & Vehicle Thermal Management',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Match engine/motor torque maps with gearboxes/differentials, size radiator airflow, and manage EV cabin/battery heat-pump loops.',
          whyItMatters: 'Packaging radiators, underhood airflow, and HVAC loops is a major cross-functional OEM challenge.',
          prerequisites: ['auto-longitudinal'],
          skills: ['Driveline Matching', 'Thermal Management', 'Cooling'],
          concepts: ['Final drive & gear-step optimization', 'Open vs LSD differential torque bias', 'Heat-exchanger NTU-effectiveness'],
          resources: [
            { title: 'MathWorks Powertrain Blockset', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Optimize a 5-speed or 2-speed EV transmission ratio set for 0–60 km/h and 20% gradeability']
        },
        {
          id: 'auto-ee-adas',
          title: 'Vehicle E/E Architecture, CAN & ADAS Sensor Integration',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Understand zonal E/E architectures, CAN/LIN/Automotive Ethernet, ABS/ESC actuation, and camera/radar/LiDAR packaging.',
          whyItMatters: 'Modern chassis engineers co-design mechanical systems with ESC, steer-by-wire, and ADAS controllers.',
          prerequisites: ['auto-bicycle-handling'],
          skills: ['Vehicle E/E', 'CAN / Ethernet', 'ADAS & ESC'],
          concepts: ['Domain vs zonal E/E architecture', 'ESC differential braking yaw control', 'ADAS sensor FOV & calibration'],
          resources: [
            { title: 'TI Automotive ADAS & Body', type: 'documentation', url: 'https://www.ti.com/' }
          ],
          practiceIdeas: ['Add a proportional yaw-rate feedback ESC controller to your 2-DOF bicycle model simulation']
        }
      ]
    },
    {
      level: 5,
      title: 'NVH, Crash Safety & Homologation',
      description: 'Noise/vibration/harshness, Bharat NCAP crashworthiness, and testing.',
      topics: [
        {
          id: 'auto-nvh',
          title: 'Automotive NVH (Noise, Vibration & Harshness)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Identify powertrain/road/wind NVH sources, design elastomeric engine/motor mounts, and run transfer-path analysis (TPA).',
          whyItMatters: 'In EVs, removing engine noise exposes gear whine, inverter switching tones, and road/wind noise.',
          prerequisites: ['auto-ride-quartercar', 'auto-chassis-biw'],
          skills: ['Automotive NVH', 'Mount Isolation', 'TPA'],
          concepts: ['EV gear-whine & inverter tonal noise', 'Mount transmissibility & decoupling', 'Structure-borne vs airborne paths'],
          resources: [
            { title: 'NPTEL Noise & Vibration Control', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Design a 1-DOF motor-mount isolation stiffness targeting >80% isolation above 40 Hz']
        },
        {
          id: 'auto-safety-homologation',
          title: 'Crashworthiness (Bharat NCAP) & Homologation (CMVR/AIS)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Understand front/side/pole crash energy absorption (crumple zones), pedestrian protection, and Indian AIS/CMVR homologation tests.',
          whyItMatters: 'Every vehicle sold in India must pass ARAI/ICAT CMVR & AIS certification and increasingly targets 5-star Bharat NCAP.',
          prerequisites: ['auto-chassis-biw'],
          skills: ['Crashworthiness', 'Bharat NCAP', 'AIS / CMVR'],
          concepts: ['Progressive crumple-zone buckling', 'Frontal offset & side-impact barriers', 'AIS braking, lighting & emissions'],
          resources: [
            { title: 'ARAI India Automotive Standards', type: 'documentation', url: 'https://www.araiindia.com/' }
          ],
          practiceIdeas: ['Compute required crush distance and mean decelerating force for a 1500 kg car at 64 km/h < 35g peak']
        },
        {
          id: 'auto-proving-ground',
          title: 'Proving Ground Testing & Data Acquisition (DAQ)',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Instrument steering angle, IMU yaw/roll, wheel-speed, and strain gauges for skidpad, double-lane-change (ISO 3888), and durability tests.',
          whyItMatters: 'Correlation between simulation and proving-ground telemetry closes the engineering loop.',
          prerequisites: ['auto-bicycle-handling', 'auto-suspension-knc'],
          skills: ['Vehicle Testing', 'DAQ Telemetry', 'ISO 3888'],
          concepts: ['ISO 3888 double-lane change', 'Constant-radius skidpad understeer test', 'Wheel-force transducers & rainflow'],
          resources: [
            { title: 'ISO Automotive Testing Portal', type: 'documentation', url: 'https://www.iso.org/' }
          ],
          practiceIdeas: ['Plot a simulated constant-radius skidpad test (steering angle vs lateral g) to extract understeer gradient']
        }
      ]
    },
    {
      level: 6,
      title: 'Aero, Packaging & Simulation Integration',
      description: 'Aerodynamic drag/downforce and full-vehicle ergonomics packaging.',
      topics: [
        {
          id: 'auto-aero-packaging',
          title: 'Vehicle Aerodynamics & Occupant Packaging (SAE H-Point)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Balance Cd drag reduction (underbody, wheel-arch curtains, boat-tailing) with cooling airflow and SAE J1100 occupant ergonomics.',
          whyItMatters: 'Every 0.01 reduction in Cd adds measurable highway range on EVs.',
          prerequisites: ['auto-longitudinal', 'auto-powertrain-cooling'],
          skills: ['Aerodynamics', 'Occupant Packaging', 'SAE J1100'],
          concepts: ['Pressure vs induced drag', 'Cooling drag vs grille shutters', 'H-point, headroom & visibility cones'],
          resources: [
            { title: 'NPTEL Automotive Aerodynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Quantify highway range gain (km) for a 15% Cd reduction on an EV at 100 km/h']
        },
        {
          id: 'auto-lap-sim',
          title: 'Quasi-Static Lap Time & Energy Simulation',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Combine gg-diagram tire envelopes with track curvature profiles to optimize aero, gearing, and mass sensitivity.',
          whyItMatters: 'Formula Student / motorsport and performance EV teams use lap sim to make quantitative setup decisions.',
          prerequisites: ['auto-tires', 'auto-longitudinal'],
          skills: ['Lap Simulation', 'gg-Diagram', 'Sensitivity Analysis'],
          concepts: ['Corner-apex speed limit', 'Forward-backward braking integration', 'Points/energy sensitivity'],
          resources: [
            { title: 'MathWorks Motorsport Simulation', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Build a point-mass gg-diagram lap-time estimator for a 3-corner track segment in Python']
        },
        {
          id: 'auto-sdv-ota',
          title: 'Software-Defined Vehicles (SDV) & OTA Systems',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Understand AUTOSAR Classic/Adaptive, over-the-air (OTA) update safety, and central compute architectures.',
          whyItMatters: 'Automotive OEMs increasingly expect mechanical/systems engineers to collaborate with SDV software teams.',
          prerequisites: ['auto-ee-adas'],
          skills: ['SDV', 'AUTOSAR Basics', 'OTA Safety'],
          concepts: ['Classic vs Adaptive AUTOSAR', 'A/B partition OTA rollback', 'Central vehicle computer'],
          resources: [
            { title: 'MathWorks AUTOSAR Overview', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Map out an A/B partition OTA update state machine ensuring the vehicle never bricks mid-flash']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Braking Distribution & Dynamic Weight-Transfer Analyzer',
      difficulty: 'easy',
      description: 'Build a Python tool computing ideal vs fixed brake proportioning, dynamic axle loads, and wheel-lockup sequence across road friction mu = 0.2..0.9.',
      whyBuildIt: 'Covers fundamental longitudinal vehicle dynamics and braking safety.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Brake Bias', 'Weight Transfer', 'Lockup Analysis'],
      features: ['Ideal parabolic brake curve', 'Fixed proportioning line overlay', 'Low-mu vs high-mu lockup check', 'Braking distance estimator'],
      developmentSteps: [
        'Input vehicle wheelbase, CG height, static front/rear weight split, and brake bias',
        'Compute dynamic front/rear normal loads as a function of deceleration g',
        'Plot ideal brake-force parabola vs fixed proportioning line',
        'Identify crossover deceleration where rear locks before front',
        'Sweep road friction mu from 0.2 (wet) to 0.9 (dry) and compute stopping distance from 100 km/h',
        'Recommend optimal brake bias and ABS threshold'
      ],
      relatedTopicIds: ['auto-longitudinal']
    },
    {
      title: '2-DOF Quarter-Car Ride & Road-Holding Optimizer',
      difficulty: 'easy',
      description: 'Simulate a 2-DOF quarter-car suspension over speed bumps and ISO 8608 rough roads to optimize spring stiffness and damper ratio for comfort vs grip.',
      whyBuildIt: 'Demonstrates core vibration analysis and suspension tuning tradeoffs.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'SciPy ODE', 'Matplotlib'],
      skillsLearned: ['Quarter-Car Modeling', 'Vibration Isolation', 'Damper Tuning'],
      features: ['Sprung acceleration & tire load variation metrics', 'Speed-bump transient response', 'Frequency response Bode plot', 'Comfort vs grip Pareto curve'],
      developmentSteps: [
        'Formulate 2-DOF sprung/unsprung mass state-space equations',
        'Simulate transient response over a half-sine speed bump at 30 km/h',
        'Compute RMS body acceleration and dynamic tire load variation over ISO Class C road',
        'Sweep damping coefficient across zeta = 0.15..0.7',
        'Plot the comfort-vs-road-holding conflict diagram',
        'Select balanced ride frequency (1.2 Hz) and damping ratio'
      ],
      relatedTopicIds: ['auto-ride-quartercar']
    },
    {
      title: 'Double-Wishbone Suspension Kinematics & Roll-Center Solver',
      difficulty: 'medium',
      description: 'Write a 2D/3D vector-loop kinematic solver for a double-wishbone suspension plotting camber gain, track-width change, and roll-center migration across +/-50mm jounce/rebound.',
      whyBuildIt: 'A staple Formula Student & OEM chassis engineering tool.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'NumPy / SciPy', 'Matplotlib'],
      skillsLearned: ['Suspension Kinematics', 'Roll Center Migration', 'Camber Gain'],
      features: ['Inboard/outboard hardpoint input', 'Jounce/rebound +/-50mm sweep', 'Instant center & roll center trajectory', 'Roll-couple & ARB stiffness sizing'],
      developmentSteps: [
        'Define chassis and upright hardpoints (UCA, LCA, pushrod, tie-rod)',
        'Solve closed-loop kinematic constraints across wheel travel (-50mm to +50mm)',
        'Compute camber angle, kingpin inclination, and half-track scrub per step',
        'Locate instant center and dynamic roll center height',
        'Simulate 1.0g lateral body roll and verify outer tire retains negative camber',
        'Tune UCA inboard height to minimize roll-center migration'
      ],
      relatedTopicIds: ['auto-suspension-knc', 'auto-tires']
    },
    {
      title: '2-DOF Bicycle Handling Model & ESC Yaw-Control Simulator',
      difficulty: 'medium',
      description: 'Simulate a non-linear Pacejka bicycle model during step-steer and double-lane-change maneuvers, adding a differential-braking ESC controller to prevent spinout.',
      whyBuildIt: 'Bridges mechanical handling dynamics with active vehicle stability control.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'NumPy', 'Pacejka Tire Model', 'Control Systems'],
      skillsLearned: ['Bicycle Model', 'Pacejka Tires', 'ESC Yaw Control'],
      features: ['Pacejka non-linear tire forces', 'Step-steer & sine-with-dwell maneuvers', 'ESC yaw-rate reference & feedback', 'Understeer/oversteer comparison plots'],
      developmentSteps: [
        'Implement Pacejka Magic Formula lateral force vs slip angle and normal load',
        'Build 2-DOF (lateral velocity + yaw rate) vehicle plant ODE',
        'Verify steady-state understeer gradient on a constant-radius turn',
        'Simulate an aggressive lane change on wet road (mu=0.4) showing oversteer spin',
        'Add a proportional-integral yaw-moment ESC controller commanding differential braking',
        'Plot yaw rate, sideslip angle, and vehicle trajectory with vs without ESC'
      ],
      relatedTopicIds: ['auto-tires', 'auto-bicycle-handling', 'auto-ee-adas']
    },
    {
      title: 'Full-Vehicle EV Performance, Thermal & Lap/Range Digital Twin',
      difficulty: 'hard',
      description: 'Integrate longitudinal powertrain/gearing, aerodynamics, regenerative braking, and cooling drag into a full-vehicle simulator validated over WLTP and mountain-climb cycles.',
      whyBuildIt: 'A comprehensive systems-engineering project connecting chassis, powertrain, and aero.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
      skillsLearned: ['Systems Integration', 'Gear Optimization', 'Aero-Thermal Tradeoffs'],
      features: ['Motor efficiency map + 2-speed vs 1-speed gear comparison', 'WLTP range & 0–100 km/h acceleration', '20% grade thermal soak check', 'Cd & mass sensitivity matrix'],
      developmentSteps: [
        'Combine road-load aero/rolling forces with motor torque-speed efficiency map',
        'Implement longitudinal weight transfer and tire traction limits during launch',
        'Optimize single-speed vs 2-speed gear ratio for 0–100 km/h and top speed',
        'Add cabin HVAC + battery cooling power draw during 40°C ambient WLTP run',
        'Validate continuous 20% gradeability thermal limit',
        'Produce a sensitivity table showing range impact per 50 kg mass and 0.02 Cd change'
      ],
      relatedTopicIds: ['auto-longitudinal', 'auto-powertrain-cooling', 'auto-aero-packaging', 'auto-lap-sim']
    }
  ],
  interviewPreparation: [
    'Explain understeer vs oversteer using slip angles at the front and rear axles.',
    'Why must front brakes lock before rear brakes during hard braking?',
    'What is roll center height, and what happens if the roll center is too high or migrates asymmetrically?',
    'Explain the tradeoff between ride comfort (soft springs/damping) and road-holding (tire load variation).',
    'How does a Pacejka Magic Formula tire model capture tire load sensitivity?',
    'Why do EVs expose NVH issues that were previously masked in ICE vehicles?',
    'Walk through how Electronic Stability Control (ESC) corrects both understeer and oversteer.'
  ],
  recommendedResources: [
    { title: 'NPTEL Vehicle Dynamics & Automotive Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'MathWorks Vehicle Dynamics Blockset', type: 'documentation', url: 'https://www.mathworks.com/' },
    { title: 'ARAI India Automotive Standards', type: 'documentation', url: 'https://www.araiindia.com/' },
    { title: 'MIT OCW Mechanical Engineering', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
