module.exports = {
  slug: 'robotics-mechatronics-engineer',
  title: 'Robotics & Mechatronics Engineer (ROS 2, SLAM & Control)',
  category: 'Automation & Robotics',
  branches: ['Mechanical', 'ECE', 'EEE', 'CSE', 'Aerospace'],
  description: 'Build autonomous mobile robots (AMRs) and manipulators—combining kinematics, dynamics, ROS 2 middleware, URDF/Gazebo simulation, SLAM/Nav2, sensor fusion, and computer vision.',
  requiredSkills: [
    'C++ & Python for Robotics',
    'Forward/Inverse Kinematics & Jacobians',
    'Control Systems (PID, LQR, MPC)',
    'ROS 2 (Nodes, Topics, Services, Actions, TF2)',
    'URDF / Xacro & Gazebo Simulation',
    'SLAM & Nav2 Autonomous Navigation',
    'State Estimation (EKF / Sensor Fusion)',
    'Computer Vision & Depth Perception'
  ],
  tags: ['hardware', 'software', 'math-heavy', 'simulation', 'robotics'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Robotics Software Engineer (ROS 2 / Navigation)',
      'Mechatronics & Controls Engineer',
      'Autonomous Mobile Robot (AMR) Engineer',
      'Perception & SLAM Engineer'
    ],
    certifications: [
      'NPTEL Robotics & Mechatronics Courses',
      'ROS 2 / Nav2 Open-Source Contributions & Labs',
      'NVIDIA Isaac / MathWorks Robotics Foundations'
    ],
    typicalEmployers: [
      'Warehouse & Industrial AMR Startups (GreyOrange, Addverb, Unbox Robotics, Peer Robotics)',
      'Autonomous Drones & Defence (ideaForge, Raphe mPhibr, DRDO, NewSpace)',
      'Global R&D & Automotive ADAS (Bosch, NVIDIA, ABB Robotics, Fanuc, KUKA)'
    ],
    entryRoute: 'Strong C++/Python + linear algebra + control theory; build a full ROS 2 + URDF + Gazebo simulation with SLAM/Nav2 or MoveIt2 manipulation and real EKF odometry fusion.',
    futureOutlook: 'Warehouse automation, factory cobots, hospital/agri AMRs, and humanoid/dexterous manipulation are driving rapid hiring for ROS 2 and controls engineers.'
  },
  levels: [
    {
      level: 1,
      title: 'Robotics Math, Kinematics & Dynamics',
      description: 'SE(3) transforms, DH parameters, Jacobians, and differential-drive models.',
      topics: [
        {
          id: 'rob-kinematics',
          title: '3D Transforms (SE(3)), Forward/Inverse Kinematics & Jacobians',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Master homogeneous transforms, Euler/Quaternion rotations, DH parameters, analytical/numerical IK, velocity Jacobians, and differential-drive kinematics.',
          whyItMatters: 'Every robot arm trajectory and mobile base TF frame relies on exact SE(3) transforms and Jacobian singularities.',
          prerequisites: [],
          skills: ['Kinematics', 'SE(3) Transforms', 'Jacobians'],
          concepts: ['Homogeneous 4x4 SE(3) matrices', 'DH & Product-of-Exponentials FK', 'Jacobian singularities & damped least squares IK'],
          resources: [
            { title: 'NPTEL Robotics & Kinematics', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Robotics & Control', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Implement 2R/3R planar inverse kinematics and Jacobian velocity control in Python']
        },
        {
          id: 'rob-cpp-control',
          title: 'Modern C++/Python & Feedback Control (PID, LQR)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Implement real-time discrete PID, state-space LQR stabilization, and trajectory generation (trapezoidal/cubic splines) in C++ and Python.',
          whyItMatters: 'Smooth jerk-limited trajectories and stable inner control loops prevent mechanical vibration and motor saturation.',
          prerequisites: [],
          skills: ['Robotics C++ / Python', 'PID / LQR', 'Trajectory Generation'],
          concepts: ['Discrete PID with anti-windup', 'LQR state-feedback gain matrix', 'Trapezoidal & cubic spline profiles'],
          resources: [
            { title: 'ISO C++ Core Guidelines', type: 'documentation', url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines' }
          ],
          practiceIdeas: ['Stabilize an inverted pendulum cart-pole in Python using an LQR controller']
        }
      ]
    },
    {
      level: 2,
      title: 'ROS 2 Middleware & TF2',
      description: 'Nodes, topics, services, actions, DDS QoS, and TF2 coordinate trees.',
      topics: [
        {
          id: 'rob-ros2-core',
          title: 'ROS 2 Architecture: Nodes, Topics, Services, Actions & TF2',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build C++/Python ROS 2 packages with rclcpp/rclpy, custom msg/srv/action interfaces, DDS QoS profiles, launch files, and TF2 transform trees.',
          whyItMatters: 'ROS 2 is the industry-standard middleware across AMR, drone, and cobot teams.',
          prerequisites: ['rob-kinematics', 'rob-cpp-control'],
          skills: ['ROS 2', 'TF2', 'DDS QoS'],
          concepts: ['Topic vs Service vs Action semantics', 'Reliable vs Best-Effort sensor QoS', 'map -> odom -> base_link TF2 tree'],
          resources: [
            { title: 'ROS 2 Official Documentation', type: 'documentation', url: 'https://docs.ros.org/en/jazzy/' }
          ],
          practiceIdeas: ['Build a ROS 2 C++/Python node publishing wheel odometry + TF2 transform and an Action server for goal tracking']
        },
        {
          id: 'rob-mechatronics-hw',
          title: 'Actuators, Encoders, Motor Drivers & Embedded Bridge',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Size BLDC/stepper/servo actuators with gearboxes, decode quadrature/absolute encoders, and bridge MCU firmware to ROS 2 via micro-ROS or serial.',
          whyItMatters: 'Pure simulation engineers struggle when real motor backlash, slip, and serial latency hit hardware.',
          prerequisites: ['rob-cpp-control'],
          skills: ['Actuator Sizing', 'Encoders', 'micro-ROS / Serial Bridge'],
          concepts: ['Torque-speed & inertia matching', 'micro-ROS / ros2_control hardware interface', 'Encoder tick-to-odometry math'],
          resources: [
            { title: 'ros2_control Documentation', type: 'documentation', url: 'https://control.ros.org/' }
          ],
          practiceIdeas: ['Compute required motor torque and gear ratio for a 30 kg AMR climbing a 5° ramp at 1.2 m/s']
        }
      ]
    },
    {
      level: 3,
      title: 'Robot Modeling & Physics Simulation',
      description: 'URDF/Xacro, inertia tensors, ros2_control, and Gazebo.',
      topics: [
        {
          id: 'rob-urdf-gazebo',
          title: 'URDF / Xacro Modeling, Inertia & Gazebo Simulation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Author modular Xacro robot descriptions with accurate mass/inertia tensors, collision geometries, Gazebo LiDAR/IMU/camera plugins, and ros2_control.',
          whyItMatters: 'Wrong inertia tensors or overlapping collision meshes cause robots to explode or jitter in Gazebo.',
          prerequisites: ['rob-ros2-core'],
          skills: ['URDF / Xacro', 'Gazebo Sim', 'ros2_control'],
          concepts: ['Visual vs collision vs inertial tags', 'DiffDrive & JointTrajectory controllers', 'Simulated LiDAR/IMU/RGB-D noise'],
          resources: [
            { title: 'Gazebo Sim Official Docs', type: 'documentation', url: 'https://gazebosim.org/docs' }
          ],
          practiceIdeas: ['Spawn a custom differential-drive AMR with 2D LiDAR and IMU in Gazebo Sim and drive via teleop']
        },
        {
          id: 'rob-sensor-fusion',
          title: 'Odometry & Sensor Fusion (EKF / UKF — Wheel + IMU)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Fuse wheel encoder odometry with IMU gyro/accelerometer using robot_localization EKF to handle wheel slip and covariance tuning.',
          whyItMatters: 'Wheel odometry alone drifts rapidly on turns and ramps; EKF fusion is essential for reliable navigation.',
          prerequisites: ['rob-ros2-core', 'rob-urdf-gazebo'],
          skills: ['EKF Sensor Fusion', 'robot_localization', 'IMU Calibration'],
          concepts: ['Covariance matrices (Q & R)', 'Continuous odom vs global map EKF', 'IMU bias & frame alignment (REP-105)'],
          resources: [
            { title: 'robot_localization ROS 2 Docs', type: 'documentation', url: 'https://docs.ros.org/' }
          ],
          practiceIdeas: ['Configure robot_localization EKF fusing wheel /odom and /imu/data in Gazebo and measure drift reduction']
        }
      ]
    },
    {
      level: 4,
      title: 'SLAM, Path Planning & Nav2',
      description: 'Occupancy grids, AMCL/SLAM Toolbox, A*/DWA/MPPI, and behavior trees.',
      topics: [
        {
          id: 'rob-slam-nav2',
          title: '2D/3D SLAM, Localization (AMCL) & Nav2 Navigation Stack',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build occupancy-grid maps with slam_toolbox, localize with AMCL/particle filters, and configure Nav2 costmaps, Smac/NavFn global planners, MPPI/DWB local controllers, and Behavior Trees.',
          whyItMatters: 'Nav2 is the backbone of commercial warehouse and hospitality AMRs.',
          prerequisites: ['rob-urdf-gazebo', 'rob-sensor-fusion'],
          skills: ['SLAM', 'Nav2', 'Path Planning'],
          concepts: ['Pose-graph SLAM & loop closure', 'Inflation & obstacle costmaps', 'Global A* vs local DWB/MPPI'],
          resources: [
            { title: 'Nav2 Official Documentation', type: 'documentation', url: 'https://docs.nav2.org/' }
          ],
          practiceIdeas: ['Map a multi-room Gazebo warehouse with slam_toolbox and execute autonomous multi-waypoint Nav2 missions']
        },
        {
          id: 'rob-manipulation-moveit',
          title: 'Robotic Arm Motion Planning (MoveIt 2 & RRT*)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Configure MoveIt 2 SRDF planning groups, OMPL sampling planners (RRTConnect/RRT*), collision-scene octomaps, and pick-and-place pipelines.',
          whyItMatters: 'Industrial cobots and bin-picking cells require collision-free 6-DOF motion planning.',
          prerequisites: ['rob-kinematics', 'rob-urdf-gazebo'],
          skills: ['MoveIt 2', 'OMPL / RRT*', 'Collision Avoidance'],
          concepts: ['Configuration space (C-space)', 'RRTConnect & trajectory smoothing', 'Planning scene collision objects'],
          resources: [
            { title: 'MoveIt 2 Documentation', type: 'documentation', url: 'https://moveit.picknik.ai/' }
          ],
          practiceIdeas: ['Plan collision-free pick-and-place trajectories for a 6-DOF arm around a table obstacle in MoveIt 2']
        }
      ]
    },
    {
      level: 5,
      title: 'Perception, Vision & Sim-to-Real',
      description: 'Camera calibration, AprilTags, OpenCV/YOLO 3D depth, and fleet testing.',
      topics: [
        {
          id: 'rob-vision-control',
          title: 'Robot Perception: OpenCV, AprilTags & RGB-D 3D Detection',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Perform camera intrinsic calibration, detect AprilTag/ArUco 6-DOF poses for precision docking, and project 2D YOLO detections into 3D point clouds.',
          whyItMatters: 'LiDAR alone cannot distinguish pallet slots, charging docks, or fragile objects—RGB-D vision closes the gap.',
          prerequisites: ['rob-ros2-core'],
          skills: ['OpenCV', 'RGB-D 3D Vision', 'AprilTag Pose'],
          concepts: ['Pinhole intrinsics & distortion', 'PnP 6-DOF fiducial pose', 'Depth-aligned 3D bounding boxes'],
          resources: [
            { title: 'OpenCV Official Documentation', type: 'documentation', url: 'https://docs.opencv.org/' }
          ],
          practiceIdeas: ['Detect an AprilTag in ROS 2 camera images and publish its 3D TF2 pose relative to base_link']
        },
        {
          id: 'rob-behavior-trees',
          title: 'Robot Task Orchestration & Behavior Trees',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Model complex mission logic (docking, battery-low return, obstacle recovery, fleet dispatch) cleanly using BehaviorTree.CPP.',
          whyItMatters: 'Nested if/else mission scripts become unmaintainable as soon as failure recoveries are added.',
          prerequisites: ['rob-slam-nav2'],
          skills: ['Behavior Trees', 'Mission Recovery', 'Autonomy'],
          concepts: ['Sequence, Fallback & Decorator nodes', 'Tick propagation (RUNNING/SUCCESS/FAILURE)', 'Recovery subtrees'],
          resources: [
            { title: 'BehaviorTree.CPP Docs', type: 'documentation', url: 'https://www.behaviortree.dev/' }
          ],
          practiceIdeas: ['Design a Behavior Tree for an AMR: Patrol -> Low Battery -> Dock -> Charge -> Resume']
        }
      ]
    },
    {
      level: 6,
      title: 'Fleet Ops, Safety & Diagnostics',
      description: 'Rosbag2 debugging, multi-robot namespaces, and ISO 3691-4 AMR safety.',
      topics: [
        {
          id: 'rob-rosbag-ci',
          title: 'Rosbag2 Replay, Automated Regression & Foxglove Diagnostics',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Record/replay MCAP rosbags for deterministic perception/SLAM debugging, inspect TF latency, and run headless Gazebo CI tests.',
          whyItMatters: 'Replaying real field rosbags lets you fix rare edge-case bugs without needing the physical robot.',
          prerequisites: ['rob-slam-nav2', 'rob-vision-control'],
          skills: ['rosbag2 / MCAP', 'TF Debugging', 'Simulation CI'],
          concepts: ['Deterministic /clock bag replay', 'TF2 extrapolation & latency', 'Headless CI navigation smoke tests'],
          resources: [
            { title: 'ROS 2 rosbag2 Docs', type: 'documentation', url: 'https://docs.ros.org/' }
          ],
          practiceIdeas: ['Record a Gazebo navigation rosbag2 and replay it to tune costmap/EKF parameters offline']
        },
        {
          id: 'rob-amr-safety',
          title: 'Mobile Robot & Cobot Safety Standards (ISO 3691-4 / ISO 10218)',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Understand safety-rated LiDAR protective fields, speed-and-separation monitoring, and hardware E-stop overrides above ROS 2.',
          whyItMatters: 'ROS 2 software planners are never safety-certified; hardware safety LiDARs enforce collision stops.',
          prerequisites: ['rob-mechatronics-hw', 'rob-slam-nav2'],
          skills: ['ISO 3691-4', 'Safety LiDAR', 'E-Stop Architecture'],
          concepts: ['Warning vs protective LiDAR zones', 'Hardware STO below Nav2', 'Cobot power & force limiting'],
          resources: [
            { title: 'ISO Robotics Standards', type: 'documentation', url: 'https://www.asme.org/' }
          ],
          practiceIdeas: ['Diagram how a safety-rated 2D LiDAR cuts motor STO independently of the ROS 2 Nav2 stack']
        },
        {
          id: 'rob-dynamics-torque',
          title: 'Robot Dynamics (Euler-Lagrange) & Inverse Dynamics Control',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Formulate manipulator equations of motion M(q)q̈ + C(q,q̇)q̇ + g(q) = tau and apply computed-torque feedforward control.',
          whyItMatters: 'High-speed robot arms cannot rely on pure PID without gravity compensation and inertia decoupling.',
          prerequisites: ['rob-kinematics', 'rob-cpp-control'],
          skills: ['Robot Dynamics', 'Computed Torque', 'Gravity Compensation'],
          concepts: ['Mass/inertia matrix M(q)', 'Coriolis & gravity terms', 'Feedforward computed-torque control'],
          resources: [
            { title: 'MIT OCW Underactuated & Manipulation', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Simulate a 2-link arm with gravity compensation + PD control in Python']
        },
        {
          id: 'rob-multirobot-fleet',
          title: 'Multi-Robot Fleet Management (Open-RMF) & Traffic Control',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Coordinate multiple AMRs using ROS 2 namespaces, RMF traffic negotiation, charging-station allocation, and elevator/door integration.',
          whyItMatters: 'Deploying 20 AMRs in one warehouse fails without deadlock-free corridor traffic arbitration.',
          prerequisites: ['rob-slam-nav2', 'rob-behavior-trees'],
          skills: ['Fleet Management', 'Open-RMF', 'Traffic Arbitration'],
          concepts: ['ROS 2 domain/namespace isolation', 'Time-windowed corridor reservation', 'Battery-aware task dispatch'],
          resources: [
            { title: 'Open-RMF Documentation', type: 'documentation', url: 'https://osrf.github.io/ros2multirobotbook/' }
          ],
          practiceIdeas: ['Launch 2 namespaced differential-drive robots in Gazebo without TF frame collisions']
        }
      ]
    }
  ],
  projects: [
    {
      title: '2R/3R Robotic Arm Kinematics, Jacobian & Trajectory Simulator',
      difficulty: 'easy',
      description: 'Build a Python simulator computing forward kinematics, numerical damped-least-squares inverse kinematics, manipulability near singularities, and quintic joint trajectories.',
      whyBuildIt: 'Cements core manipulator math before touching MoveIt 2.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Forward/Inverse Kinematics', 'Jacobian Control', 'Trajectory Planning'],
      features: ['2R/3R DH forward kinematics', 'Damped-least-squares IK solver', 'Singularity manipulability ellipsoid', 'Animated end-effector path'],
      developmentSteps: [
        'Implement homogeneous 2D/3D SE(3) transformation matrices and DH chain FK',
        'Derive analytical Jacobian J(q) relating joint velocities to end-effector twist',
        'Implement iterative damped-least-squares (Levenberg-Marquardt) IK solver',
        'Generate a smooth quintic polynomial trajectory between two Cartesian waypoints',
        'Test behavior near workspace boundary singularities and verify damping stability',
        'Animate joint links and plot joint velocities/accelerations'
      ],
      relatedTopicIds: ['rob-kinematics', 'rob-cpp-control']
    },
    {
      title: 'Custom Differential-Drive AMR URDF/Xacro & Gazebo Sim Package',
      difficulty: 'easy',
      description: 'Create a clean ROS 2 Xacro robot package with accurate box/cylinder inertia tensors, 2D LiDAR, IMU, RGB camera, and ros2_control DiffDrive in Gazebo.',
      whyBuildIt: 'Every ROS 2 project begins with a physically accurate, warning-free URDF/Xacro model.',
      estimatedTime: '1-2 weeks',
      technologies: ['ROS 2', 'URDF / Xacro', 'Gazebo Sim', 'ros2_control'],
      skillsLearned: ['URDF / Xacro', 'Inertia Modeling', 'Gazebo Plugins'],
      features: ['Parameterized Xacro macros', 'Verified inertia tensors & wheel friction', '2D LiDAR, IMU & Camera sensors', 'RViz2 + Gazebo teleop launch'],
      developmentSteps: [
        'Calculate exact mass and inertia matrices for chassis, drive wheels, and caster',
        'Author modular Xacro files separating base, wheels, sensors, and ros2_control tags',
        'Verify TF2 tree cleanliness with view_frames and RViz2',
        'Configure Gazebo DiffDrive / ros2_control velocity controller',
        'Drive the robot in an obstacle world and verify /scan, /imu, and /odom topics',
        'Write a single clean ROS 2 Python launch file'
      ],
      relatedTopicIds: ['rob-ros2-core', 'rob-urdf-gazebo']
    },
    {
      title: 'Wheel + IMU EKF Sensor Fusion & SLAM Toolbox Mapping',
      difficulty: 'medium',
      description: 'Integrate robot_localization EKF to fuse noisy wheel odometry and IMU in Gazebo, then map a multi-room warehouse with slam_toolbox.',
      whyBuildIt: 'Proves practical state estimation and SLAM tuning skills.',
      estimatedTime: '2 weeks',
      technologies: ['ROS 2', 'robot_localization (EKF)', 'slam_toolbox', 'Gazebo'],
      skillsLearned: ['EKF Sensor Fusion', 'SLAM Mapping', 'REP-105 TF Tree'],
      features: ['Injected wheel-slip noise benchmark', 'Tuned EKF odom+IMU fusion', '2D occupancy-grid map with loop closure', 'Raw odom vs EKF trajectory error plot'],
      developmentSteps: [
        'Add realistic Gaussian noise and wheel-slip drift to Gazebo odometry',
        'Configure robot_localization EKF node fusing vx, vyaw from wheels and wz, ax from IMU',
        'Verify clean REP-105 TF hierarchy (map -> odom -> base_link)',
        'Drive loops in a Gazebo warehouse running slam_toolbox async mapping',
        'Verify loop closure snaps corridor walls cleanly',
        'Compare raw odometry vs EKF trajectory error against ground truth'
      ],
      relatedTopicIds: ['rob-sensor-fusion', 'rob-slam-nav2']
    },
    {
      title: 'Autonomous Nav2 Warehouse AMR with AprilTag Precision Docking',
      difficulty: 'medium',
      description: 'Configure full Nav2 navigation (costmaps, MPPI/DWB, recovery behaviors) plus an OpenCV AprilTag camera detector for sub-centimeter charging-dock alignment.',
      whyBuildIt: 'Directly mirrors real commercial AMR docking workflows.',
      estimatedTime: '2-3 weeks',
      technologies: ['ROS 2', 'Nav2', 'OpenCV / AprilTag', 'Python / C++'],
      skillsLearned: ['Nav2 Tuning', 'AprilTag 6-DOF Pose', 'Visual Servoing'],
      features: ['Tuned global/local costmaps & inflation', 'Dynamic obstacle avoidance in Gazebo', 'AprilTag 3D pose estimation node', 'Closed-loop visual docking controller'],
      developmentSteps: [
        'Configure Nav2 AMCL localization and global/local costmap inflation parameters',
        'Send multi-waypoint navigation goals via Nav2 Action client',
        'Place a simulated AprilTag marker on a charging dock in Gazebo',
        'Write a ROS 2 vision node computing tag 3D pose via OpenCV solvePnP',
        'Implement a proportional angular/linear visual-servoing final docking approach',
        'Verify autonomous navigate-to-dock -> align -> stop within 2cm'
      ],
      relatedTopicIds: ['rob-slam-nav2', 'rob-vision-control']
    },
    {
      title: 'Behavior-Tree Pick-and-Place / Multi-Goal Autonomy with Rosbag CI',
      difficulty: 'hard',
      description: 'Combine BehaviorTree.CPP mission orchestration with Nav2 (or MoveIt 2) and automated headless Gazebo + rosbag2 regression tests in CI.',
      whyBuildIt: 'Demonstrates senior robotics software architecture: Behavior Trees, fault recovery, and simulation CI.',
      estimatedTime: '3-4 weeks',
      technologies: ['ROS 2', 'BehaviorTree.CPP', 'Nav2 / MoveIt 2', 'rosbag2', 'Docker'],
      skillsLearned: ['Behavior Trees', 'Fault Recovery', 'Simulation CI'],
      features: ['Modular BehaviorTree XML mission', 'Battery-low & blocked-path recovery subtrees', 'Dockerized headless Gazebo test runner', 'Automated rosbag2 metric assertions'],
      developmentSteps: [
        'Define mission Behavior Tree XML (Patrol Waypoints, Check Battery, Recovery, Dock)',
        'Implement custom C++/Python BT action/condition nodes calling Nav2 actions',
        'Simulate a blocked corridor obstacle and low-battery trigger mid-mission',
        'Record rosbag2 telemetry and assert goal completion and zero collisions',
        'Package the workspace in a reproducible Dockerfile',
        'Document architecture, TF tree, and demo recordings'
      ],
      relatedTopicIds: ['rob-behavior-trees', 'rob-rosbag-ci', 'rob-slam-nav2']
    }
  ],
  interviewPreparation: [
    'Explain the REP-105 TF2 transform hierarchy: map -> odom -> base_link — why are there two separate frames?',
    'Compare ROS 2 Topics, Services, and Actions — give a robotics use case for each.',
    'What is a kinematic singularity in a 6-DOF robot arm, and how does damped-least-squares IK handle it?',
    'How does an EKF fuse wheel odometry and IMU data, and what happens if covariance Q/R values are wrong?',
    'Explain the difference between global path planning (A*/Dijkstra) and local trajectory control (DWB/MPPI) in Nav2.',
    'Why do URDF inertia tensor errors cause robots to explode in Gazebo?',
    'How do Behavior Trees improve over finite state machines for autonomous robot missions?'
  ],
  recommendedResources: [
    { title: 'ROS 2 Official Documentation', type: 'documentation', url: 'https://docs.ros.org/en/jazzy/' },
    { title: 'Nav2 Navigation Stack Docs', type: 'documentation', url: 'https://docs.nav2.org/' },
    { title: 'Gazebo Sim Official Documentation', type: 'documentation', url: 'https://gazebosim.org/docs' },
    { title: 'NPTEL Robotics & Control Courses', type: 'course', url: 'https://nptel.ac.in/' }
  ]
};
