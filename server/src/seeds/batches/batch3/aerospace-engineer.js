module.exports = {
  slug: 'aerospace-engineer',
  title: 'Aerospace & Defence Systems Engineer',
  category: 'Aerospace & Defence',
  branches: ['Aerospace', 'Mechanical', 'ECE'],
  description: 'Engineer aircraft, UAVs, and launch vehicles across aerodynamics, propulsion, lightweight structures, flight mechanics, GNC (Guidance, Navigation & Control), and avionics.',
  requiredSkills: [
    'Aerodynamics (Subsonic / Supersonic)',
    'Flight Mechanics & Stability',
    'Propulsion (Jet / Rocket / Electric UAV)',
    'Aerospace Structures & Composites',
    'GNC (Guidance, Navigation & Control)',
    'Orbital Mechanics & Astrodynamics',
    'CFD / FEA & Wind Tunnel Validation',
    'Avionics & DO-178C / Systems Engineering'
  ],
  tags: ['hardware', 'math-heavy', 'simulation', 'research', 'safety-critical'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Aerodynamics / CFD Engineer',
      'Flight Controls & GNC Engineer',
      'Aerospace Structures / Stress Engineer',
      'Propulsion / UAV Systems Engineer'
    ],
    certifications: [
      'NPTEL Flight Mechanics, Aerodynamics & Space Flight',
      'MathWorks Aerospace & UAV Toolbox Training',
      'DGCA Remote Pilot / UAS Engineering Foundations'
    ],
    typicalEmployers: [
      'Indian Space & Defence Ecosystem (ISRO, DRDO, HAL, BEL, NAL, Skyroot Aerospace, Agnikul, Pixxel)',
      'Global Aerospace OEMs & R&D Centers (Airbus India, Boeing India, Collins Aerospace, Pratt & Whitney, GE Aerospace)',
      'Autonomous UAV & Defence Startups (ideaForge, Raphe mPhibr, NewSpace Research)'
    ],
    entryRoute: 'Strong fluid/solid mechanics and control theory; build Python/MATLAB/OpenFOAM airfoil, 6-DOF flight/GNC, or orbital trajectory simulators, plus SAE Aero/DBFs or drone projects.',
    futureOutlook: 'India’s private space-tech boom (IN-SPACe), defence indigenization, eVTOL/autonomous UAVs, and global aerospace engineering centers in Bengaluru/Hyderabad offer exciting opportunities.'
  },
  levels: [
    {
      level: 1,
      title: 'Aerodynamics & Propulsion Fundamentals',
      description: 'Airfoil/wing theory, compressibility, and air-breathing/rocket propulsion.',
      topics: [
        {
          id: 'aero-aerodynamics',
          title: 'Incompressible & Compressible Aerodynamics',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master thin-airfoil theory, Prandtl lifting-line induced drag, boundary-layer stall, isentropic Mach relations, and normal/oblique shock waves.',
          whyItMatters: 'Every wing planform, control surface, and supersonic inlet starts from lift-to-drag and shock-wave physics.',
          prerequisites: [],
          skills: ['Aerodynamics', 'Lifting-Line Theory', 'Compressible Flow'],
          concepts: ['Kuttas-Joukowski & thin-airfoil Cl', 'Finite-wing aspect ratio & induced drag', 'Isentropic & oblique shock relations'],
          resources: [
            { title: 'NASA Glenn Beginner’s Guide to Aeronautics', type: 'documentation', url: 'https://www.grc.nasa.gov/www/k-12/airplane/' },
            { title: 'NPTEL Aerodynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Implement Prandtl lifting-line theory in Python to compare elliptical vs rectangular wing induced drag']
        },
        {
          id: 'aero-propulsion',
          title: 'Jet, Electric UAV & Rocket Propulsion Cycles',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Analyze Brayton turbojet/turbofan cycles, propeller momentum/blade-element theory, De Laval nozzles, Isp, and Tsiolkovsky rocket equation.',
          whyItMatters: 'Propulsion mass fraction and TSFC/Isp dictate payload capacity and mission range.',
          prerequisites: [],
          skills: ['Jet & Rocket Propulsion', 'Propeller Sizing', 'Tsiolkovsky Equation'],
          concepts: ['Turbofan bypass ratio & TSFC', 'De Laval choked nozzle & Isp', 'Propeller figure of merit & static thrust'],
          resources: [
            { title: 'NASA Propulsion Fundamentals', type: 'documentation', url: 'https://www.grc.nasa.gov/' }
          ],
          practiceIdeas: ['Optimize a 2-stage rocket delta-V mass split in Python using structural ratios and Isp']
        }
      ]
    },
    {
      level: 2,
      title: 'Flight Mechanics, Stability & Structures',
      description: 'Aircraft performance, static/dynamic stability, and thin-walled/composite structures.',
      topics: [
        {
          id: 'aero-flight-mechanics',
          title: 'Aircraft Performance, Static & Dynamic Stability',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Compute Breguet range/endurance, V-n gust/maneuver diagrams, static margin (CG vs neutral point), and phugoid/short-period/Dutch-roll modes.',
          whyItMatters: 'An unstable airframe or wrong CG placement makes manual or autopilot flight impossible.',
          prerequisites: ['aero-aerodynamics'],
          skills: ['Flight Mechanics', 'Static Margin', 'Flight Modes'],
          concepts: ['Breguet range & endurance', 'Neutral point & static margin', 'Phugoid, short-period & Dutch roll'],
          resources: [
            { title: 'NPTEL Flight Dynamics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute static margin and linearized longitudinal short-period/phugoid eigenvalues for a Cessna-like UAV']
        },
        {
          id: 'aero-structures',
          title: 'Aerospace Thin-Walled Structures & Composites',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Analyze wing-box bending/shear flow (Bredt-Batho torsion), skin buckling, fatigue/damage tolerance, and CFRP composite laminate CLT.',
          whyItMatters: 'Aerospace structures operate near yield/buckling limits at safety factor 1.5 to minimize weight.',
          prerequisites: ['aero-aerodynamics'],
          skills: ['Wing-Box Shear Flow', 'Composites (CLT)', 'Buckling & Fatigue'],
          concepts: ['Shear flow in closed wing cells', 'Classical Laminate Theory (ABD matrix)', '1.5x ultimate safety factor & V-n loads'],
          resources: [
            { title: 'NPTEL Aerospace Structures', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute shear flow and twist rate in a 2-cell NACA wing spar torsion box in Python']
        }
      ]
    },
    {
      level: 3,
      title: 'Guidance, Navigation & Control (GNC)',
      description: '6-DOF kinematics, attitude quaternions, Kalman state estimation, and autopilots.',
      topics: [
        {
          id: 'aero-6dof-attitude',
          title: '6-DOF Flight Kinematics, Quaternions & State Estimation (EKF)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Master DCM/Euler/Quaternion attitude representations without gimbal lock, and fuse IMU + GPS + barometer in an Extended Kalman Filter.',
          whyItMatters: 'Every UAV, missile, and spacecraft relies on quaternion attitude and EKF sensor fusion.',
          prerequisites: ['aero-flight-mechanics'],
          skills: ['Quaternions', '6-DOF Kinematics', 'IMU/GPS EKF'],
          concepts: ['Quaternion kinematics vs Euler gimbal lock', 'NED / body frame rotations', 'Strapdown INS + GPS EKF fusion'],
          resources: [
            { title: 'MIT OCW Aerospace Controls', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Implement a 6-DOF rigid-body quaternion integrator and test torque-free precession']
        },
        {
          id: 'aero-autopilot-gnc',
          title: 'Autopilot Control (PID / LQR), Guidance & PX4/ArduPilot',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design cascaded inner-loop rate/attitude and outer-loop altitude/waypoint controllers, L1 path following, and SITL/PX4 simulations.',
          whyItMatters: 'Autonomous drones and eVTOLs require verified control margins across wind gusts and payload shifts.',
          prerequisites: ['aero-6dof-attitude'],
          skills: ['Flight Control', 'LQR / PID', 'PX4 / ArduPilot'],
          concepts: ['Cascaded rate-attitude-position loops', 'Gain & phase stability margins', 'Proportional navigation & L1 guidance'],
          resources: [
            { title: 'PX4 Autopilot Documentation', type: 'documentation', url: 'https://docs.px4.io/' }
          ],
          practiceIdeas: ['Tune a pitch/altitude hold autopilot on a linearized longitudinal aircraft model in Python']
        }
      ]
    },
    {
      level: 4,
      title: 'Orbital Mechanics & Space Systems',
      description: 'Two-body orbits, Hohmann/plane-change maneuvers, ADCS, and thermal/power.',
      topics: [
        {
          id: 'aero-orbital',
          title: 'Orbital Mechanics, Transfers & Perturbations (J2)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Compute Keplerian elements, vis-viva equation, Hohmann/bi-elliptic transfers, inclination changes, and sun-synchronous J2 precession.',
          whyItMatters: 'Earth-observation satellites (like ISRO/Pixxel constellations) rely on J2 sun-synchronous orbits for consistent lighting.',
          prerequisites: ['aero-propulsion'],
          skills: ['Orbital Mechanics', 'Hohmann Transfers', 'J2 Sun-Synchronous'],
          concepts: ['Keplerian orbital elements (COE)', 'Vis-viva & Hohmann delta-V', 'J2 nodal precession for SSO'],
          resources: [
            { title: 'MIT OCW Astrodynamics', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Propagate a LEO satellite under J2 oblateness in Python and verify sun-synchronous inclination']
        },
        {
          id: 'aero-spacecraft-subsystems',
          title: 'Spacecraft Subsystems: ADCS, Thermal & Power Budgets',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Size reaction wheels, magnetorquers, solar arrays/batteries for eclipse cycles, and passive/active spacecraft thermal balances.',
          whyItMatters: 'SmallSat and CubeSat startups hire engineers who can balance mass, power, pointing, and thermal budgets.',
          prerequisites: ['aero-orbital', 'aero-6dof-attitude'],
          skills: ['Spacecraft ADCS', 'Power & Thermal Budget', 'CubeSat Systems'],
          concepts: ['Gravity-gradient & solar radiation torques', 'Eclipse battery DoD sizing', 'Radiative Stefan-Boltzmann thermal balance'],
          resources: [
            { title: 'NASA SmallSat Systems State-of-the-Art', type: 'documentation', url: 'https://www.nasa.gov/' }
          ],
          practiceIdeas: ['Build a 3U CubeSat orbital power & eclipse battery DoD budget in Python']
        }
      ]
    },
    {
      level: 5,
      title: 'Avionics, Systems Engineering & Certification',
      description: 'DO-178C/DO-254, MIL-STD-1553/ARINC 429, and verification.',
      topics: [
        {
          id: 'aero-systems-eng',
          title: 'Aerospace Systems Engineering (V-Model,ARP4754A & FMEA)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Manage requirements traceability, mass/power/CG budgets, Functional Hazard Assessment (FHA), and V-model verification.',
          whyItMatters: 'Aerospace programs fail on interface mismatches; disciplined systems engineering keeps subsystems aligned.',
          prerequisites: ['aero-flight-mechanics', 'aero-structures'],
          skills: ['Systems Engineering', 'V-Model', 'FHA / FMEA'],
          concepts: ['Requirements allocation & V&V', 'Design Assurance Levels (DAL A–E)', 'Mass & CG margin tracking'],
          resources: [
            { title: 'NASA Systems Engineering Handbook', type: 'documentation', url: 'https://www.nasa.gov/' }
          ],
          practiceIdeas: ['Write a 1-page Functional Hazard Assessment (FHA) for a fixed-wing UAV pitot-tube icing failure']
        },
        {
          id: 'aero-avionics-cert',
          title: 'Avionics Buses (ARINC 429 / CAN) & DO-178C / DO-254 Overview',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Understand deterministic avionics buses, triple-modular redundancy, and DO-178C software certification objectives (MC/DC coverage).',
          whyItMatters: 'Safety-critical flight software and hardware require deterministic timing and rigorous structural coverage.',
          prerequisites: ['aero-systems-eng', 'aero-autopilot-gnc'],
          skills: ['Avionics', 'DO-178C', 'Redundancy'],
          concepts: ['ARINC 429 / MIL-STD-1553 / DroneCAN', 'MC/DC test coverage', 'Voting & fail-operational redundancy'],
          resources: [
            { title: 'MathWorks DO-178C Workflows', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Write unit tests achieving 100% branch and MC/DC-style condition coverage on a flight-mode state machine']
        },
        {
          id: 'aero-testing-windtunnel',
          title: 'Wind Tunnel, Flight Testing & Telemetry Analysis',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Apply Reynolds/Mach similitude, blockage corrections, pitot-static airspeed calibration, and flight-test flutter/envelope expansion.',
          whyItMatters: 'Correlating flight logs with CFD/6-DOF models builds real aerospace engineering judgment.',
          prerequisites: ['aero-aerodynamics', 'aero-flight-mechanics'],
          skills: ['Flight Testing', 'Wind Tunnel', 'Telemetry Analysis'],
          concepts: ['Reynolds & Mach scaling', 'Pitot-static IAS vs TAS', 'Envelope expansion & flutter margins'],
          resources: [
            { title: 'NASA Flight Research Resources', type: 'documentation', url: 'https://www.nasa.gov/' }
          ],
          practiceIdeas: ['Compute calibrated/true airspeed and density altitude from raw pitot differential pressure & OAT']
        }
      ]
    },
    {
      level: 6,
      title: 'UAV Design & Multidisciplinary Optimization',
      description: 'Fixed-wing/VTOL sizing and MDO.',
      topics: [
        {
          id: 'aero-uav-sizing',
          title: 'Conceptual Aircraft & eVTOL / UAV Sizing (Constraint Diagrams)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Construct Wing-Loading (W/S) vs Power-Loading (W/P) constraint diagrams for stall, takeoff, climb, and cruise to size a UAV.',
          whyItMatters: 'Constraint diagrams systematically select wing area and motor power before drawing a single CAD line.',
          prerequisites: ['aero-aerodynamics', 'aero-propulsion', 'aero-flight-mechanics'],
          skills: ['Aircraft Sizing', 'Constraint Diagram', 'UAV Design'],
          concepts: ['W/S vs T/W (or W/P) constraint carpet', 'Empty-weight fraction iteration', 'Electric endurance vs payload tradeoff'],
          resources: [
            { title: 'NPTEL Aircraft Design', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Generate a W/S vs W/P constraint diagram in Python for a 5 kg mapping UAV']
        },
        {
          id: 'aero-cfd-vortex',
          title: 'Panel Methods & Vortex Lattice Method (VLM) for Rapid Aero',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Use XFOIL/Vortex Lattice methods to compute 3D spanwise lift distribution, pitching moment, and stability derivatives rapidly.',
          whyItMatters: 'Early-stage conceptual design runs VLM in milliseconds before committing to expensive 3D RANS CFD.',
          prerequisites: ['aero-aerodynamics', 'aero-flight-mechanics'],
          skills: ['Vortex Lattice Method', 'Stability Derivatives', 'XFOIL'],
          concepts: ['Horseshoe vortex panels', 'Spanwise lift & Oswald efficiency', 'Static/dynamic stability derivatives'],
          resources: [
            { title: 'MIT OCW Aerodynamics', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Implement a 2D/3D horseshoe vortex lattice script in Python to compute Cl_alpha and induced drag']
        },
        {
          id: 'aero-heat-tps',
          title: 'Aerothermal Heating & Thermal Protection Systems (TPS)',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Estimate stagnation-point convective heating (Sutton-Graves) during atmospheric reentry and compare ablative vs reusable ceramic TPS.',
          whyItMatters: 'Reentry capsules (Gaganyaan) and reusable launch vehicles depend on surviving Mach 20+ aerothermal loads.',
          prerequisites: ['aero-aerodynamics', 'aero-orbital'],
          skills: ['Aerothermodynamics', 'Thermal Protection', 'Reentry Physics'],
          concepts: ['Stagnation-point Sutton-Graves heating', 'Blunt-body detached bow shock', 'Ablative vs ceramic tile TPS'],
          resources: [
            { title: 'NASA Reentry & TPS Resources', type: 'documentation', url: 'https://www.nasa.gov/' }
          ],
          practiceIdeas: ['Compute peak stagnation heat flux (W/cm^2) along a ballistic LEO reentry trajectory in Python']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Prandtl Lifting-Line Wing & Two-Stage Rocket Optimizer',
      difficulty: 'easy',
      description: 'Build a Python aerospace toolkit solving Prandtl lifting-line spanwise circulation for finite wings and optimizing two-stage rocket delta-V mass ratios.',
      whyBuildIt: 'Cements foundational aerodynamics and propulsion math with clean numerical solvers.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Lifting-Line Theory', 'Induced Drag', 'Rocket Staging'],
      features: ['Arbitrary taper/twist wing planforms', 'Oswald span efficiency factor e', '2-stage rocket payload fraction optimizer', 'Isp & structural-ratio sensitivity'],
      developmentSteps: [
        'Implement Fourier-series Prandtl lifting-line solver for arbitrary taper and geometric twist',
        'Compare rectangular, tapered, and elliptical planforms for induced drag factor',
        'Formulate Tsiolkovsky delta-V equations for a 2-stage launch vehicle',
        'Use SciPy minimize to find optimal stage-1/stage-2 mass split for 9.3 km/s LEO delta-V',
        'Verify Lagrange multiplier optimality condition',
        'Plot spanwise lift distribution and staging sensitivity curves'
      ],
      relatedTopicIds: ['aero-aerodynamics', 'aero-propulsion']
    },
    {
      title: 'LEO Sun-Synchronous Orbit Propagator & J2 Perturbation Analyzer',
      difficulty: 'easy',
      description: 'Simulate Keplerian satellite orbits with J2 Earth-oblateness perturbations in Python, plotting 3D ground tracks, eclipse duration, and Hohmann transfer delta-V.',
      whyBuildIt: 'Directly relevant to ISRO and Indian space-tech startups (Pixxel, Skyroot, Agnikul).',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'SciPy ODE', 'Matplotlib'],
      skillsLearned: ['Astrodynamics', 'J2 Perturbations', 'Orbit Transfers'],
      features: ['COE <-> ECI Cartesian state converter', 'Cowell J2 numerical propagator', 'Sun-synchronous inclination solver', 'Ground track & eclipse time report'],
      developmentSteps: [
        'Implement conversions between Classical Orbital Elements and ECI position/velocity vectors',
        'Write a numerical RK45 integrator with central-body gravity + J2 oblateness acceleration',
        'Solve analytical sun-synchronous inclination (~97.4°) for a 500 km circular orbit',
        'Verify nodal precession rate matches 0.9856 deg/day over 30 simulated days',
        'Compute Hohmann + plane-change delta-V from 200 km parking orbit to 500 km SSO',
        'Plot Earth ground tracks and orbital eclipse fraction'
      ],
      relatedTopicIds: ['aero-orbital', 'aero-spacecraft-subsystems']
    },
    {
      title: '2-Cell Wing-Box Shear Flow & Conceptual UAV Constraint Sizer',
      difficulty: 'medium',
      description: 'Combine a conceptual UAV W/S-vs-W/P constraint diagram with a 2-cell NACA wing-box structural shear-flow and twist-angle solver under 3.8g V-n gust loads.',
      whyBuildIt: 'Bridges aircraft conceptual sizing and aerospace structural stress analysis.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'NumPy', 'SciPy'],
      skillsLearned: ['Constraint Diagrams', 'Wing-Box Shear Flow', 'V-n Load Envelope'],
      features: ['Takeoff/climb/stall/cruise W/S-W/P plot', 'V-n gust & maneuver load factor', 'Bredt-Batho 2-cell torsion shear flow', 'Skin thickness & margin-of-safety table'],
      developmentSteps: [
        'Build a W/S vs W/P constraint plot for a 6 kg electric mapping UAV',
        'Construct the V-n maneuver & gust diagram to find limit/ultimate (+3.8g * 1.5) loads',
        'Model the wing spar box as a 2-cell thin-walled cross-section',
        'Solve torque-twist compatibility equations for cell shear flows q1 and q2',
        'Compute web/skin shear stresses and buckling margins of safety',
        'Iterate skin gauge to hit >= 1.25 margin of safety at minimum weight'
      ],
      relatedTopicIds: ['aero-structures', 'aero-uav-sizing']
    },
    {
      title: '6-DOF Fixed-Wing UAV Flight Simulator & Cascaded Autopilot',
      difficulty: 'medium',
      description: 'Implement a full 6-DOF quaternion rigid-body aircraft simulator in Python with aerodynamic stability derivatives and a cascaded PID pitch/roll/altitude/heading autopilot.',
      whyBuildIt: 'Proves hands-on GNC and flight-dynamics competence valued by UAV and defence firms.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'NumPy', 'Quaternions', 'Control Systems'],
      skillsLearned: ['6-DOF Dynamics', 'Quaternion Attitude', 'Autopilot Design'],
      features: ['Quaternion 6-DOF equations of motion', 'Linear/non-linear stability derivative forces', 'Inner-loop rate + outer-loop altitude/heading hold', 'Crosswind step-response plots'],
      developmentSteps: [
        'Implement quaternion attitude propagation and body-to-NED rotation matrices',
        'Add aerodynamic lift, drag, side-force, and pitching/rolling/yawing moment derivatives',
        'Trim the aircraft for level steady cruise at 18 m/s',
        'Design cascaded roll-angle -> aileron and pitch/airspeed -> elevator/throttle loops',
        'Inject a 5 m/s crosswind gust and verify <5% overshoot and steady waypoint tracking',
        'Plot 3D trajectory, Euler angles, and control surface deflections'
      ],
      relatedTopicIds: ['aero-flight-mechanics', 'aero-6dof-attitude', 'aero-autopilot-gnc']
    },
    {
      title: 'Strapdown INS/GPS EKF Navigation + DO-178C-Style Test Suite',
      difficulty: 'hard',
      description: 'Build an Extended Kalman Filter fusing noisy 100 Hz IMU (accel/gyro) with 5 Hz GPS and barometer measurements, backed by a fault-injection and 100%-branch test suite.',
      whyBuildIt: 'Unites navigation sensor fusion with aerospace verification rigor.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'NumPy', 'EKF', 'Pytest'],
      skillsLearned: ['INS/GPS Sensor Fusion', 'Error-State EKF', 'Safety-Critical Testing'],
      features: ['100 Hz IMU strapdown mechanization', '15-state / error-state EKF with bias estimation', '30-second GPS-outage drift benchmark', 'MC/DC-style fault-injection test suite'],
      developmentSteps: [
        'Generate a true 6-DOF flight trajectory and synthesize realistic IMU (bias + noise) and GPS/baro data',
        'Implement IMU strapdown prediction in NED frame using quaternions',
        'Implement EKF measurement updates estimating position, velocity, attitude, and gyro/accel biases',
        'Simulate a 30-second GPS dropout and measure dead-reckoning position error',
        'Write a mode-logic fallback (GPS-aided -> baro-dead-reckoning) with FHA checks',
        'Achieve 100% branch coverage in pytest across all fault-handling paths'
      ],
      relatedTopicIds: ['aero-6dof-attitude', 'aero-systems-eng', 'aero-avionics-cert']
    }
  ],
  interviewPreparation: [
    'Explain induced drag and why high-aspect-ratio wings (gliders, HALE UAVs) have lower induced drag.',
    'What is static margin, and what happens to aircraft handling if the CG moves behind the neutral point?',
    'Why do 6-DOF flight simulators use quaternions instead of Euler angles?',
    'Explain the Tsiolkovsky rocket equation and why multi-stage rockets are needed to reach orbit.',
    'What is a sun-synchronous orbit (SSO), and how does Earth’s J2 oblateness make it possible?',
    'Compare short-period and phugoid longitudinal flight modes.',
    'Why do aerospace structures use thin-walled closed cells (wing boxes) and a 1.5 ultimate safety factor?'
  ],
  recommendedResources: [
    { title: 'NASA Beginner’s Guide to Aeronautics', type: 'documentation', url: 'https://www.grc.nasa.gov/www/k-12/airplane/' },
    { title: 'NPTEL Aerospace Engineering Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'PX4 Autopilot & GNC Documentation', type: 'documentation', url: 'https://docs.px4.io/' },
    { title: 'MIT OCW Aeronautics & Astronautics', type: 'course', url: 'https://ocw.mit.edu/' }
  ]
};
