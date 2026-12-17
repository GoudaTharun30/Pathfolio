module.exports = {
  slug: 'campus-placement-preparation',
  title: 'Campus Placement Preparation (Tech & Core Engineering)',
  category: 'Career Prep & Higher Studies',
  branches: ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Biomedical', 'Aerospace'],
  description: 'Structured 360-degree preparation for Indian campus placements and off-campus drives—covering quantitative aptitude, DSA, CS/core-branch fundamentals, ATS resume, GD, HR, and timed mocks.',
  requiredSkills: [
    'Quantitative Aptitude & Logical Reasoning',
    'Programming & Data Structures (DSA)',
    'CS Core (DBMS, OS, CN, OOP)',
    'Core Branch Engineering Fundamentals',
    'ATS Resume & Portfolio Storytelling',
    'SQL & Problem Solving',
    'Group Discussion & HR Behavioral (STAR)',
    'Timed Mock Assessments'
  ],
  tags: ['career-prep', 'software', 'management', 'placements'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Graduate Engineer Trainee (GET)',
      'Software Development Engineer (SDE-1)',
      'Associate / Analyst / Consultant',
      'Core Engineering Trainee (R&D / Operations)'
    ],
    certifications: [
      'NPTEL Domain / Programming Certifications',
      'HackerRank / LeetCode Verified Problem-Solving Badges',
      'Cloud / Core Domain Associate Certifications'
    ],
    typicalEmployers: [
      'Product & FinTech Companies (Microsoft, Amazon, Flipkart, Razorpay, Zoho, Atlassian)',
      'Core Engineering & Industrial Majors (L&T, Tata Motors, Bosch, Qualcomm, Texas Instruments, Reliance)',
      'IT Services & Consulting (TCS, Infosys, Accenture, Deloitte, PwC, ZS Associates)'
    ],
    entryRoute: 'Start 4–6 months before placement season: clear aptitude & coding OAs consistently, keep 2–3 deeply understood projects on a 1-page ATS resume, and practice explaining tradeoffs aloud.',
    futureOutlook: 'Campus hiring increasingly uses automated proctored OAs (coding + SQL + aptitude + domain MCQs) followed by project deep-dives and behavioral rounds.'
  },
  levels: [
    {
      level: 1,
      title: 'Quantitative Aptitude, Logical Reasoning & Verbal',
      description: 'Speed-accuracy mastery for Online Assessments (OAs).',
      topics: [
        {
          id: 'place-quant-aptitude',
          title: 'Quantitative Aptitude & Data Interpretation',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master percentages, ratios, profit/loss, time-speed-distance, time-work, permutations/combinations, probability, and DI charts under strict 60-second-per-question pacing.',
          whyItMatters: 'Most campus drives filter out 60–75% of applicants in the first aptitude/OA round before any technical interview.',
          prerequisites: [],
          skills: ['Quantitative Aptitude', 'Probability', 'Data Interpretation'],
          concepts: ['Ratio/percentage shortcuts', 'Permutations, combinations & Bayes', 'Chart/table DI approximation'],
          resources: [
            { title: 'IndiaBIX Aptitude Practice', type: 'documentation', url: 'https://www.indiabix.com/' }
          ],
          practiceIdeas: ['Solve 30 timed quantitative + DI questions in 30 minutes and log error categories']
        },
        {
          id: 'place-logical-verbal',
          title: 'Logical Reasoning, Puzzles & Verbal Comprehension',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Practice syllogisms, seating arrangements, blood relations, data sufficiency, reading comprehension, and classic interview brainteasers.',
          whyItMatters: 'Consulting, analyst, and product companies test structured logical deduction under time pressure.',
          prerequisites: [],
          skills: ['Logical Reasoning', 'Verbal Ability', 'Puzzles'],
          concepts: ['Deductive seating & grid puzzles', 'Data sufficiency logic', 'Error spotting & RC inference'],
          resources: [
            { title: 'IndiaBIX Logical Reasoning', type: 'documentation', url: 'https://www.indiabix.com/' }
          ],
          practiceIdeas: ['Complete 2 full-length timed logical + verbal mock sections per week']
        }
      ]
    },
    {
      level: 2,
      title: 'Programming & Data Structures (DSA)',
      description: 'Arrays, strings, hashing, trees, graphs, and dynamic programming.',
      topics: [
        {
          id: 'place-dsa-foundations',
          title: 'Complexity Analysis, Arrays, Strings, Hashing & Two Pointers',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 20,
          description: 'Analyze Big-O time/space complexity and solve sliding window, prefix sum, two-pointer, binary search, and hash-map problems cleanly.',
          whyItMatters: 'Over 50% of OA coding problems are solved using hashing, sliding window, and binary search on answers.',
          prerequisites: [],
          skills: ['DSA', 'Big-O Complexity', 'Sliding Window & Hashing'],
          concepts: ['Time/space complexity bounds', 'Sliding window & prefix sums', 'Binary search on monotonic predicates'],
          resources: [
            { title: 'GeeksforGeeks DSA Guide', type: 'documentation', url: 'https://www.geeksforgeeks.org/' },
            { title: 'LeetCode Problem Archive', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }
          ],
          practiceIdeas: ['Solve 25 curated easy/medium array, string, and binary-search problems without looking at hints']
        },
        {
          id: 'place-dsa-trees-graphs',
          title: 'Linked Lists, Stacks/Queues, Trees, Heaps & Graphs',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 22,
          description: 'Master recursion, monotonic stacks, BST/binary tree traversals, priority queues, BFS/DFS, topological sort, and Dijkstra shortest paths.',
          whyItMatters: 'Technical interviews for SDE and embedded-SW roles routinely test tree recursion and graph BFS/DFS.',
          prerequisites: ['place-dsa-foundations'],
          skills: ['Trees & Graphs', 'BFS / DFS', 'Heaps & Stacks'],
          concepts: ['DFS/BFS & cycle detection', 'Monotonic stack & priority queue', 'Tree LCA & level-order traversals'],
          resources: [
            { title: 'LeetCode Study Plans', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }
          ],
          practiceIdeas: ['Implement BFS, DFS, and Dijkstra from scratch and solve 20 tree/graph medium problems']
        },
        {
          id: 'place-dsa-dp',
          title: 'Greedy Algorithms, Backtracking & Dynamic Programming',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Recognize overlapping subproblems (1D/2D DP, knapsack, LIS, grid paths), recursion + memoization, and backtracking pruning.',
          whyItMatters: 'Product company OAs frequently include one DP or greedy optimization question as the tie-breaker.',
          prerequisites: ['place-dsa-trees-graphs'],
          skills: ['Dynamic Programming', 'Greedy', 'Backtracking'],
          concepts: ['Top-down memoization vs bottom-up tabulation', '0/1 Knapsack & subsequence DP', 'Interval scheduling greedy'],
          resources: [
            { title: 'GeeksforGeeks Dynamic Programming', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }
          ],
          practiceIdeas: ['Convert 5 recursive memoized solutions into space-optimized bottom-up DP']
        }
      ]
    },
    {
      level: 3,
      title: 'CS Fundamentals & SQL (For Tech & Analyst Roles)',
      description: 'OOP, DBMS/SQL, Operating Systems, and Computer Networks.',
      topics: [
        {
          id: 'place-oop-dbms-sql',
          title: 'OOP Design, DBMS Normalization & SQL Queries',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Explain SOLID/OOP principles, ACID transactions, normalization (1NF–BCNF), indexing, and write complex SQL joins/window queries.',
          whyItMatters: 'Nearly every tech and analyst interview asks ACID, indexing, and live SQL query writing.',
          prerequisites: [],
          skills: ['OOP', 'DBMS & ACID', 'SQL'],
          concepts: ['Polymorphism, abstraction & SOLID', 'ACID, isolation levels & B+Tree indexes', 'GROUP BY, HAVING & window functions'],
          resources: [
            { title: 'PostgreSQL Tutorial & Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/' }
          ],
          practiceIdeas: ['Write 15 SQL queries covering self-joins, Nth highest salary, and running totals']
        },
        {
          id: 'place-os-cn',
          title: 'Operating Systems & Computer Networks Essentials',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand processes vs threads, deadlocks, virtual memory/paging, TCP vs UDP, HTTP/HTTPS, DNS, and REST APIs.',
          whyItMatters: 'OS and CN form the standard MCQ and technical-round backbone for CSE/IT/ECE placements.',
          prerequisites: [],
          skills: ['Operating Systems', 'Computer Networks', 'Concurrency'],
          concepts: ['Mutex, semaphore & deadlock Coffman conditions', 'Virtual memory & page faults', 'TCP 3-way handshake, DNS & TLS'],
          resources: [
            { title: 'NPTEL Operating Systems & Networks', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Prepare 1-page crisp revision sheets for OS scheduling/deadlocks and TCP/HTTP lifecycle']
        }
      ]
    },
    {
      level: 4,
      title: 'Core Engineering Branch Prep (Non-CS & Hardware)',
      description: 'Targeted revision of core subjects for ECE, EEE, Mech, Civil, Chem, Bio, Aero.',
      topics: [
        {
          id: 'place-core-ece-eee',
          title: 'Core Prep Track: ECE / EEE (Circuits, Digital, Machines, Power)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Revise KVL/KCL, op-amps, MOSFETs, digital FSM/timing, C pointers/embedded, transformers, induction motors, and power electronics.',
          whyItMatters: 'Core semiconductor, EV, and power recruiters test fundamental circuit analysis and hardware debugging on whiteboards.',
          prerequisites: [],
          skills: ['Analog & Digital Electronics', 'Embedded C', 'Electrical Machines'],
          concepts: ['RC/RL transient & Bode response', 'Setup/hold timing & FSMs', 'Transformer/motor equivalent circuits'],
          resources: [
            { title: 'NPTEL ECE / EEE Core Courses', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Solve 20 core ECE/EEE whiteboard questions on op-amps, setup/hold violations, and motor torque-speed']
        },
        {
          id: 'place-core-mech-civil-chem',
          title: 'Core Prep Track: Mechanical / Civil / Chemical / Aero / Bio',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Revise Thermodynamics, SOM (BMD/SFD, Mohr’s circle), Fluid Mechanics, Heat Transfer, RCC/Steel codes, or Mass/Energy balances for GET interviews.',
          whyItMatters: 'Core GET interviewers at L&T, Tata, Bosch, and Reliance always ask you to draw SFD/BMD, Fe-C/T-s diagrams, or pump curves.',
          prerequisites: [],
          skills: ['Strength of Materials', 'Thermodynamics & Fluids', 'Core Design Codes'],
          concepts: ['SFD/BMD & Mohr’s circle', 'Otto/Diesel/Rankine & Carnot efficiency', 'Bernoulli, NPSH & dimensionless numbers'],
          resources: [
            { title: 'NPTEL Mechanical / Civil / Chemical Courses', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Practice sketching SFD/BMD, T-s Rankine cycle, and stress-strain curves from memory on blank paper']
        }
      ]
    },
    {
      level: 5,
      title: 'Resume, Projects, GD & HR Rounds',
      description: 'ATS-friendly resumes, STAR behavioral stories, and Group Discussions.',
      topics: [
        {
          id: 'place-resume-projects',
          title: '1-Page ATS Resume & Project Deep-Dive Defense',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Craft a clean single-column 1-page resume with XYZ impact bullets, verified GitHub/portfolio links, and deep architectural readiness for every line listed.',
          whyItMatters: 'Never put a skill or project on your resume that you cannot defend for 15 minutes under follow-up questioning.',
          prerequisites: [],
          skills: ['ATS Resume', 'Technical Storytelling', 'Portfolio'],
          concepts: ['Action-verb + metric XYZ bullets', 'ATS keyword alignment', 'Architecture & tradeoff defense'],
          resources: [
            { title: 'Pathfolio Resume Builder', type: 'documentation', url: 'https://github.com/' }
          ],
          practiceIdeas: ['Audit every bullet on your resume and prepare 3 "why did you choose X over Y?" answers per project']
        },
        {
          id: 'place-gd-hr-star',
          title: 'Group Discussion (GD) & Behavioral HR (STAR Method)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Structure concise, data-backed GD contributions without interrupting, and answer HR questions (weakness, conflict, leadership) using STAR stories.',
          whyItMatters: 'Strong coders get rejected in final HR/managerial rounds when they sound unprepared or defensive.',
          prerequisites: ['place-resume-projects'],
          skills: ['Group Discussion', 'STAR Behavioral', 'Communication'],
          concepts: ['PREP framework for GD', 'STAR (Situation-Task-Action-Result)', 'Company & role research'],
          resources: [
            { title: 'MIT Career Advising Guides', type: 'documentation', url: 'https://capd.mit.edu/' }
          ],
          practiceIdeas: ['Write 6 STAR stories covering teamwork, tight deadline, technical failure, conflict, and leadership']
        }
      ]
    },
    {
      level: 6,
      title: 'Timed Mocks & Offer Strategy',
      description: 'Full-length OA simulations, peer mock interviews, and off-campus outreach.',
      topics: [
        {
          id: 'place-mocks-drills',
          title: 'Full-Length Timed OAs & Peer Mock Interviews',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Simulate 90-minute proctored Online Assessments (Aptitude + MCQs + 2 Coding) and conduct 45-minute think-aloud mock interviews.',
          whyItMatters: 'Thinking aloud while coding and managing OA clock pressure are skills built only through timed rehearsal.',
          prerequisites: ['place-quant-aptitude', 'place-dsa-trees-graphs', 'place-resume-projects'],
          skills: ['Mock Assessments', 'Think-Aloud Coding', 'Time Management'],
          concepts: ['OA time-boxing & partial test-case strategy', 'Clarifying constraints before coding', 'Post-mock mistake log'],
          resources: [
            { title: 'LeetCode Contests', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }
          ],
          practiceIdeas: ['Complete 4 timed weekly contests/mocks and maintain an error-log spreadsheet']
        },
        {
          id: 'place-offcampus-strategy',
          title: 'Off-Campus Networking, Referrals & Offer Evaluation',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Build a targeted company tracker, write concise referral requests with proof-of-work links, and evaluate CTC vs base/learning/bond terms.',
          whyItMatters: 'Off-campus referrals multiply interview callbacks 5x compared to cold portal applications alone.',
          prerequisites: ['place-resume-projects'],
          skills: ['Off-Campus Outreach', 'Referrals', 'Offer Evaluation'],
          concepts: ['Base vs CTC vs ESOP breakdown', 'Concise cold outreach & referral template', 'Application pipeline tracking'],
          resources: [
            { title: 'LinkedIn Career Resources', type: 'documentation', url: 'https://www.linkedin.com/' }
          ],
          practiceIdeas: ['Build a 25-company target list with role links, required skills, and tailored 1-paragraph referral notes']
        },
        {
          id: 'place-system-design-intro',
          title: 'Low-Level Design (LLD) & System Design Basics for Freshers',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Design clean class diagrams (Parking Lot, Rate Limiter, URL Shortener) and explain caching, indexing, and load-balancing basics.',
          whyItMatters: 'Tier-1 product companies increasingly include an LLD/machine-coding round for freshers.',
          prerequisites: ['place-oop-dbms-sql', 'place-os-cn'],
          skills: ['LLD', 'System Design Basics', 'Design Patterns'],
          concepts: ['Strategy, Factory & Observer patterns', 'Caching & DB read-replicas', 'API rate limiting'],
          resources: [
            { title: 'GeeksforGeeks System Design', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }
          ],
          practiceIdeas: ['Code a clean, extensible Parking Lot or Splitwise LLD in your primary language in 60 minutes']
        }
      ]
    }
  ],
  projects: [
    {
      title: '1-Page ATS-Optimized Resume & 6-Story STAR Interview Playbook',
      difficulty: 'easy',
      description: 'Build a verified, metric-driven 1-page technical resume tailored to your target role alongside a structured 6-story STAR behavioral playbook and project defense sheet.',
      whyBuildIt: 'Forms the foundation of every campus and off-campus application.',
      estimatedTime: '1 week',
      technologies: ['Resume Builder / LaTeX', 'STAR Framework', 'ATS Check'],
      skillsLearned: ['ATS Formatting', 'Metric Storytelling', 'Behavioral Prep'],
      features: ['Single-column ATS-safe layout', 'XYZ impact bullets with real metrics', '6 STAR stories mapped to common HR prompts', '3-minute & 10-minute project pitch scripts'],
      developmentSteps: [
        'Audit current resume against target job descriptions for missing keywords',
        'Rewrite every experience and project bullet using Action + Tool + Quantified Result',
        'Verify every GitHub link, live demo, and README works cleanly',
        'Draft 6 STAR behavioral stories (ownership, conflict, failure, leadership, deadline, learning)',
        'Prepare architecture diagrams and tradeoff answers for your top 2 projects',
        'Peer-review resume for zero typos and <1-page fit'
      ],
      relatedTopicIds: ['place-resume-projects', 'place-gd-hr-star']
    },
    {
      title: '30-Day Quantitative Aptitude & SQL OA Speed-Drill Tracker',
      difficulty: 'easy',
      description: 'Create a structured daily OA drill system combining 30-minute timed aptitude sets and 15 real PostgreSQL/SQLite analytical queries with error-log analytics.',
      whyBuildIt: 'Converts unfocused practice into measurable speed and accuracy gains before OA season.',
      estimatedTime: '1-2 weeks',
      technologies: ['PostgreSQL / SQLite', 'Spreadsheet / Python', 'Timed Drills'],
      skillsLearned: ['Time-Boxed Problem Solving', 'SQL Joins & Windows', 'Error Pattern Tracking'],
      features: ['Topic-wise accuracy & time-per-question log', '15 solved SQL interview queries', 'Weak-topic revision queue', 'Simulated 60-min OA benchmark'],
      developmentSteps: [
        'Set up a local SQLite/PostgreSQL practice database with Employees, Orders, and Products tables',
        'Solve 15 progressively harder SQL queries (joins, CTEs, dense_rank, rolling averages)',
        'Complete 6 timed 30-question quantitative + logical aptitude sets',
        'Log every wrong or slow (>90s) question with root-cause tag (concept vs silly mistake)',
        'Re-solve all logged mistakes after 7 days',
        'Verify >85% accuracy under strict OA timer'
      ],
      relatedTopicIds: ['place-quant-aptitude', 'place-logical-verbal', 'place-oop-dbms-sql']
    },
    {
      title: 'Curated 75-Problem DSA Pattern Repository with Complexity Notes',
      difficulty: 'medium',
      description: 'Build a clean GitHub repository solving 75 essential DSA problems grouped by pattern (Sliding Window, Two Pointers, Binary Search, Trees, Graphs, DP) with unit tests.',
      whyBuildIt: 'Forces pattern recognition and clean, bug-free code rather than memorizing solutions.',
      estimatedTime: '3-4 weeks',
      technologies: ['C++ / Java / Python', 'Unit Tests', 'Git'],
      skillsLearned: ['DSA Patterns', 'Edge-Case Testing', 'Complexity Analysis'],
      features: ['10 core algorithmic patterns', 'Time & space complexity header per file', 'Automated edge-case test runner', 'Pattern-recognition cheat sheet'],
      developmentSteps: [
        'Select 7–8 canonical problems per pattern (Arrays, Sliding Window, Binary Search, Trees, Graphs, Heaps, DP)',
        'Implement clean solutions with explicit edge-case handling (empty input, duplicates, overflow)',
        'Write local unit tests verifying each solution against tricky cases',
        'Document the invariant/pattern trigger in 3 lines at the top of each file',
        'Re-solve 15 random problems from the set under a 35-minute mock timer',
        'Write a 1-page pattern-selection cheat sheet in README'
      ],
      relatedTopicIds: ['place-dsa-foundations', 'place-dsa-trees-graphs', 'place-dsa-dp']
    },
    {
      title: 'CS / Core-Branch Revision Atlas & Whiteboard Q&A Deck',
      difficulty: 'medium',
      description: 'Compile an engineering-grade revision handbook covering either CS Core (OS, DBMS, CN, OOP) or your Core Branch (SOM, Thermo, Circuits, Digital) with diagrams and solved problems.',
      whyBuildIt: 'Solidifies technical interview fundamentals so you never blank on core concepts.',
      estimatedTime: '2 weeks',
      technologies: ['Markdown', 'Diagrams', 'Technical Writing'],
      skillsLearned: ['Core Fundamentals', 'Whiteboard Explanation', 'Concise Synthesis'],
      features: ['Hand-drawn/Mermaid concept diagrams', '40+ high-frequency technical Q&As', 'Real-world engineering examples', 'Quick 24-hour pre-interview summary'],
      developmentSteps: [
        'List the top 6 core subjects tested by your target companies',
        'Summarize key laws, protocols, or design equations with boundary conditions',
        'Add 5–8 "why" and "what if" follow-up questions per subject',
        'Practice explaining 10 diagrams aloud on a whiteboard/blank sheet in 3 minutes each',
        'Cross-check technical accuracy against NPTEL/textbook references',
        'Use the handbook for 3 mock technical interviews'
      ],
      relatedTopicIds: ['place-oop-dbms-sql', 'place-os-cn', 'place-core-ece-eee', 'place-core-mech-civil-chem']
    },
    {
      title: 'End-to-End Mock Placement Campaign (4 OAs + 3 Mock Interviews + Target Tracker)',
      difficulty: 'hard',
      description: 'Execute a full simulated placement sprint: 4 timed full-length OAs, 1 LLD machine-coding round, 3 peer/mentor mock interviews (Tech + HR), and a 25-company outreach pipeline.',
      whyBuildIt: 'Simulates real placement-week pressure so your first real company interview is never your first live test.',
      estimatedTime: '3-4 weeks',
      technologies: ['Mock OAs', 'LLD Coding', 'Interview Rubrics', 'Pipeline Tracker'],
      skillsLearned: ['Interview Execution', 'Live Debugging', 'Pipeline Discipline'],
      features: ['4 full-length proctored-style OA scores', '60-minute LLD machine-coding repo', '3 recorded/scored mock interview feedback logs', '25-company referral & application tracker'],
      developmentSteps: [
        'Schedule 4 full 90-minute OAs (Aptitude + CS/Core MCQ + 2 Coding problems)',
        'Complete a 60-minute LLD machine-coding problem (e.g. Parking Lot / Rate Limiter) with clean OOP',
        'Run 2 technical mock interviews covering DSA/Core + deep project questioning',
        'Run 1 full HR/managerial mock interview using your STAR stories',
        'Write actionable post-mortems fixing your top 3 recurring bottlenecks',
        'Launch your 25-company campus + off-campus referral tracker'
      ],
      relatedTopicIds: ['place-mocks-drills', 'place-offcampus-strategy', 'place-system-design-intro']
    }
  ],
  interviewPreparation: [
    'Introduce yourself in 90 seconds tailored to this specific role without reciting your resume line-by-line.',
    'Walk through the architecture of your best project — what broke during development and what would you redesign today?',
    'Explain a time you disagreed with a teammate or mentor and how you resolved it (STAR).',
    'How do you approach a coding or core engineering problem when you are stuck in an interview?',
    'Compare process vs thread, and explain deadlock conditions with a real example.',
    'Explain normalization vs denormalization — when would you intentionally denormalize a database?',
    'Why do you want to join this company/industry, and what are your 2-year learning goals?'
  ],
  recommendedResources: [
    { title: 'LeetCode Problem Solving & Contests', type: 'documentation', url: 'https://www.geeksforgeeks.org/' },
    { title: 'GeeksforGeeks CS & Placement Prep', type: 'documentation', url: 'https://www.geeksforgeeks.org/' },
    { title: 'IndiaBIX Aptitude & Reasoning', type: 'documentation', url: 'https://www.indiabix.com/' },
    { title: 'NPTEL Core Engineering Courses', type: 'course', url: 'https://nptel.ac.in/' }
  ]
};
