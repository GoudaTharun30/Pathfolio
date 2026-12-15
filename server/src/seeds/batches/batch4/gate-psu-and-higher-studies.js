/* Note: Exam dates, cutoffs, and fees change every cycle; learners must verify current details on official portals (gate20xx, upsc.gov.in, iimcat, ets.org). */
module.exports = {
  slug: 'gate-psu-and-higher-studies',
  title: 'GATE, PSU & Higher Studies (M.Tech / MS / MBA / ESE)',
  category: 'Career Prep & Higher Studies',
  branches: ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Biomedical', 'Aerospace'],
  description: 'Plan and execute competitive exam and postgraduate admission strategies—covering GATE paper structure, PSU recruitment, IIT/IISc M.Tech, MS abroad (GRE/TOEFL/IELTS, SOP/LOR), and ESE/CAT overviews.',
  requiredSkills: [
    'Engineering Mathematics & General Aptitude',
    'Core Branch GATE Syllabus Mastery',
    'Numerical & NAT Question Accuracy',
    'Test-Series Analytics & Revision Cycles',
    'M.Tech / PSU Counseling Strategy',
    'GRE / TOEFL / IELTS Prep',
    'SOP, LOR & Research CV Writing',
    'Scholarship & Funding Applications'
  ],
  tags: ['career-prep', 'math-heavy', 'research', 'exams'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'PSU Executive Trainee / Engineer (via GATE)',
      'M.Tech / MS Research Scholar (IITs / IISc / NITs)',
      'International MS Graduate Engineer (US / Europe / Singapore)',
      'IES / Engineering Services Officer (via UPSC ESE)'
    ],
    certifications: [
      'Valid GATE Scorecard (3-Year Validity)',
      'GRE General & TOEFL / IELTS Official Score Report',
      'NPTEL Elite / Gold Subject Mastery Certificates'
    ],
    typicalEmployers: [
      'Maharatna & Navratna PSUs (IOCL, NTPC, ONGC, BHEL, PGCIL, GAIL, HPCL, BPCL, BARC, DRDO)',
      'Premier Institutes (IISc Bengaluru, IIT Bombay/Delhi/Madras/Kanpur/Kharagpur, IIIT-H, NITs)',
      'Global R&D & Tech Employers Post-MS/M.Tech (NVIDIA, Qualcomm, Google, ASML, Airbus)'
    ],
    entryRoute: 'Build a 9–12 month structured subject + PYQ + test-series schedule for GATE (or 4–6 months for GRE/IELTS + SOPs); always verify current exam dates, eligibility, and cutoffs on official portals.',
    futureOutlook: 'GATE opens simultaneous doors to PSUs, funded M.Tech/PhD at IITs/IISc, and even some foreign universities (NUS/NTU/RWTH); MS abroad remains strong for specialized R&D careers.'
  },
  levels: [
    {
      level: 1,
      title: 'Goal Mapping & Exam Architecture',
      description: 'Comparing GATE, PSU, M.Tech, MS abroad, ESE, and CAT pathways.',
      topics: [
        {
          id: 'gate-pathway-strategy',
          title: 'Pathway Comparison: GATE vs PSU vs M.Tech vs MS vs CAT/ESE',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Evaluate career outcomes, timeline compatibility, funding/stipends, and eligibility across GATE, PSU recruitment, IIT M.Tech/MS(R), MS abroad, UPSC ESE, and CAT.',
          whyItMatters: 'Trying to prepare for 4 incompatible exams at once dilutes focus; picking a primary + compatible backup multiplies success odds.',
          prerequisites: [],
          skills: ['Career Strategy', 'Pathway Planning', 'Decision Matrix'],
          concepts: ['GATE 3-year score validity & COAP/CCMT', 'PSU shortlisting + GD/PI', 'Verify current dates/cutoffs on official portals'],
          resources: [
            { title: 'IIT GATE Official Portal Info', type: 'documentation', url: 'https://gate2025.iitr.ac.in/' },
            { title: 'NPTEL GATE Preparation Portal', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Build a personal 12-month milestone calendar comparing your primary target and 1 compatible backup']
        },
        {
          id: 'gate-paper-pattern',
          title: 'GATE Exam Pattern, Marking Scheme & High-Weightage Analysis',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Understand MCQ vs MSQ vs NAT question formats, negative marking rules, General Aptitude (15%), Engineering Math (~13%), and subject weightage trends.',
          whyItMatters: 'General Aptitude + Engineering Math make up ~28% of the paper and offer the highest return-on-time.',
          prerequisites: [],
          skills: ['GATE Strategy', 'NAT & MSQ Tactics', 'Weightage Analysis'],
          concepts: ['MCQ (-1/3, -2/3) vs zero-negative MSQ/NAT', 'Virtual scientific calculator fluency', 'Subject-wise marks-per-hour ROI'],
          resources: [
            { title: 'NPTEL GATE Past Papers & Solutions', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Analyze the last 5 years of your branch GATE papers to rank subjects by marks weightage']
        }
      ]
    },
    {
      level: 2,
      title: 'Engineering Mathematics & General Aptitude',
      description: 'High-ROI scoring foundations common across all GATE branches.',
      topics: [
        {
          id: 'gate-eng-math',
          title: 'Engineering Mathematics (Linear Algebra, Calculus, DE, Probability)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 24,
          description: 'Master matrices/eigenvalues, limits/maxima/integrals, ODEs/PDEs, complex variables, Laplace/Fourier transforms, and probability/statistics.',
          whyItMatters: 'Engineering Math is predictable, conceptual, and directly boosts GATE rank across every branch.',
          prerequisites: ['gate-paper-pattern'],
          skills: ['Linear Algebra', 'Differential Equations', 'Probability'],
          concepts: ['Rank, eigenvalues & Cayley-Hamilton', 'Vector calculus (Gauss/Stokes)', 'Conditional probability & distributions'],
          resources: [
            { title: 'MIT OCW Mathematics', type: 'course', url: 'https://ocw.mit.edu/' },
            { title: 'NPTEL Engineering Mathematics', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Solve 15 years of GATE Engineering Math PYQs for your branch and build a formula sheet']
        },
        {
          id: 'gate-general-aptitude',
          title: 'GATE General Aptitude (Verbal, Quant & Spatial)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Score 12–15/15 in General Aptitude covering verbal analogy/grammar, quantitative word problems, and spatial paper-folding/rotation.',
          whyItMatters: 'High aptitude scores turn a borderline rank into a top-500 rank.',
          prerequisites: [],
          skills: ['General Aptitude', 'Spatial Reasoning', 'Verbal'],
          concepts: ['Spatial 2D/3D transformations', 'Data interpretation & ratios', 'Grammar & analytical deduction'],
          resources: [
            { title: 'NPTEL GATE Aptitude Resources', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Practice 20 spatial & quantitative GATE GA PYQs under a 25-minute timer']
        }
      ]
    },
    {
      level: 3,
      title: 'Core Syllabus Execution & PYQ Mastery',
      description: 'First-principles learning, standard textbooks, and 20-year PYQs.',
      topics: [
        {
          id: 'gate-core-subjects',
          title: 'Core Branch Subject Sequencing & Standard Textbooks',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 36,
          description: 'Study core subjects in prerequisite order using standard textbooks and NPTEL lectures, building concise 2-page-per-subject short notes.',
          whyItMatters: 'GATE tests deep conceptual twists rather than rote memorization; standard textbooks build that intuition.',
          prerequisites: ['gate-paper-pattern'],
          skills: ['Core Fundamentals', 'Short Notes', 'Conceptual Depth'],
          concepts: ['Prerequisite subject ordering', 'Boundary-case & assumption checking', 'Concise formula/concept short notes'],
          resources: [
            { title: 'NPTEL Official Course Catalog', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Create 2-page A4 short notes for your first 3 core subjects immediately after finishing them']
        },
        {
          id: 'gate-pyq-mastery',
          title: 'Multi-Pass PYQ Solving & Mistake-Notebook System',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 24,
          description: 'Solve 15–20 years of GATE Previous Year Questions (PYQs) in 3 passes, tagging conceptual gaps, unit-conversion traps, and virtual-calculator errors.',
          whyItMatters: 'PYQs reveal the exact depth, wording style, and numerical trap patterns of IIT paper setters.',
          prerequisites: ['gate-core-subjects', 'gate-eng-math'],
          skills: ['PYQ Analysis', 'Error Logging', 'Numerical Accuracy'],
          concepts: ['3-pass PYQ spaced repetition', 'Unit-trap & sign-error checklist', 'Mistake-notebook categorization'],
          resources: [
            { title: 'NPTEL GATE Portal', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Maintain a structured mistake log classifying every PYQ error (Concept / Formula / Calculation / Misread)']
        }
      ]
    },
    {
      level: 4,
      title: 'Mock Test Series, PSU & M.Tech Interviews',
      description: 'Full-length test-series analysis, PSU technical/HR interviews, and COAP/CCMT.',
      topics: [
        {
          id: 'gate-test-series',
          title: 'Subject & Full-Length Mock Test Series Analytics',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 20,
          description: 'Execute topic-wise, subject-wise, and 10+ full-length 3-hour mocks using the GATE virtual calculator, analyzing time-per-question and accuracy.',
          whyItMatters: '3-hour mental stamina and knowing when to skip a 5-minute trap question decide final percentile.',
          prerequisites: ['gate-pyq-mastery', 'gate-general-aptitude'],
          skills: ['Test Strategy', 'Virtual Calculator', 'Time Boxing'],
          concepts: ['2-round paper attempt strategy', 'Skip-threshold discipline', 'Post-test 3-hour root-cause audit'],
          resources: [
            { title: 'IIT GATE Mock & Guidelines', type: 'documentation', url: 'https://gate2025.iitr.ac.in/' }
          ],
          practiceIdeas: ['Take a full 3-hour mock using only the online virtual scientific calculator and audit every skipped/wrong question']
        },
        {
          id: 'gate-psu-mtech-interviews',
          title: 'PSU Recruitment, IIT M.Tech/MS(R) Interviews & Counseling',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Prepare for PSU technical + HR panels (BARC/ISRO/IOCL/NTPC), IIT MS(Research)/PhD written+interview rounds, and COAP/CCMT seat rounds (check official portals for current rules).',
          whyItMatters: 'PSUs and research programs weigh interview performance heavily alongside GATE score.',
          prerequisites: ['gate-test-series'],
          skills: ['Technical Interviews', 'PSU GD/PI', 'COAP / CCMT'],
          concepts: ['B.Tech final-year project defense', '2–3 favorite core subjects deep-dive', 'COAP/CCMT round freeze/float strategy'],
          resources: [
            { title: 'NPTEL Interview & Subject Prep', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Prepare 2 favorite core subjects to whiteboard depth plus a 5-minute B.Tech project presentation']
        }
      ]
    },
    {
      level: 5,
      title: 'MS Abroad: GRE, English Tests, SOP & LOR',
      description: 'US/Europe/Singapore graduate admissions, profile building, and funding.',
      topics: [
        {
          id: 'gate-gre-toefl',
          title: 'GRE, TOEFL / IELTS Structure & Study Strategy',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Understand GRE Quantitative/Verbal/AWA adaptive sections and TOEFL iBT / IELTS Academic scoring; verify current test formats and university waivers on official sites.',
          whyItMatters: 'Strong Quant/English scores clear minimum university thresholds for top US, European, and Singaporean programs.',
          prerequisites: ['gate-pathway-strategy'],
          skills: ['GRE Prep', 'TOEFL / IELTS', 'Academic Writing'],
          concepts: ['GRE section-adaptive pacing', 'AWA structured argument essay', 'Speaking & listening note-taking'],
          resources: [
            { title: 'ETS GRE Official Portal', type: 'documentation', url: 'https://www.ets.org/gre.html' },
            { title: 'IELTS Official Portal', type: 'documentation', url: 'https://www.ielts.org/' }
          ],
          practiceIdeas: ['Take an official diagnostic GRE/TOEFL practice test to benchmark baseline Quant and Verbal scores']
        },
        {
          id: 'gate-sop-lor-cv',
          title: 'SOP, Academic CV, LORs & University Shortlisting',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Draft an authentic Statement of Purpose (SOP) linking past projects to target faculty/labs, craft an academic CV, and guide recommenders for strong LORs.',
          whyItMatters: 'Admissions committees reject generic, AI-sounding SOPs; specific research/project alignment wins admits and RA/TA funding.',
          prerequisites: ['gate-pathway-strategy'],
          skills: ['SOP Writing', 'Academic CV', 'University Shortlisting'],
          concepts: ['Ambitious / Target / Safe university tiers', 'Faculty-lab alignment in SOP', 'Quantified recommender brag-sheet'],
          resources: [
            { title: 'MIT Career Advising Grad School Guide', type: 'documentation', url: 'https://capd.mit.edu/' }
          ],
          practiceIdeas: ['Write a 900-word SOP draft tailored to 1 target university department and get 2 peer/mentor reviews']
        },
        {
          id: 'gate-scholarships-funding',
          title: 'Scholarships, Assistantships (RA/TA) & European Tuition Options',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Research DAAD, Erasmus Mundus, JN Tata Endowment, Inlaks, Fulbright-Nehru, and university TA/RA funding; verify current deadlines on official scholarship sites.',
          whyItMatters: 'Planning funding 10–12 months ahead makes international MS/PhD financially sustainable.',
          prerequisites: ['gate-sop-lor-cv'],
          skills: ['Scholarships', 'RA / TA Outreach', 'Financial Planning'],
          concepts: ['Merit scholarships vs TA/RA waivers', 'Tuition-free / low-tuition EU public unis', 'Loan & ROI comparison'],
          resources: [
            { title: 'DAAD Scholarship Database', type: 'documentation', url: 'https://www.daad.de/en/' }
          ],
          practiceIdeas: ['Build a spreadsheet of 8 target programs with tuition, living cost, and 3 applicable scholarships']
        }
      ]
    },
    {
      level: 6,
      title: 'ESE, CAT & Research Publishing Overview',
      description: 'Understanding UPSC ESE, IIM CAT, and undergraduate research papers.',
      topics: [
        {
          id: 'gate-ese-cat-overview',
          title: 'UPSC ESE (IES) & CAT / Management Exam Overviews',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Compare UPSC ESE (Prelims GS + Technical, Mains descriptive, Personality Test) for Civil/Mech/EEE/ECE and CAT (VARC, DILR, QA) for techno-managerial tracks.',
          whyItMatters: 'Understanding structural differences early prevents mid-year pivots without preparation; always verify current UPSC/CAT notifications officially.',
          prerequisites: ['gate-pathway-strategy'],
          skills: ['UPSC ESE Overview', 'CAT Overview', 'Exam Strategy'],
          concepts: ['ESE conventional descriptive answer writing', 'CAT DILR set selection strategy', 'Techno-managerial career tradeoffs'],
          resources: [
            { title: 'UPSC Official Portal', type: 'documentation', url: 'https://upsc.gov.in/' }
          ],
          practiceIdeas: ['Review 1 past UPSC ESE Mains or CAT DILR paper to assess fit with your strengths']
        },
        {
          id: 'gate-research-papers',
          title: 'Undergraduate Research, Literature Review & Paper Writing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Conduct structured literature reviews (IEEE/ACM/Google Scholar), design reproducible experiments, and target peer-reviewed conferences/journals.',
          whyItMatters: 'A solid undergraduate paper significantly strengthens MS abroad, IIT MS(R)/PhD, and scholarship applications.',
          prerequisites: ['gate-sop-lor-cv'],
          skills: ['Literature Review', 'Academic Writing', 'Reproducibility'],
          concepts: ['Systematic literature gap matrix', 'Baseline comparison & ablation', 'Peer-reviewed vs predatory venues'],
          resources: [
            { title: 'IEEE Author Center', type: 'documentation', url: 'https://journals.ieeeauthorcenter.ieee.org/' }
          ],
          practiceIdeas: ['Synthesize a 10-paper literature comparison table for your B.Tech capstone project']
        },
        {
          id: 'gate-revision-burnout',
          title: 'Long-Horizon Revision Cycles & Exam-Day Stress Control',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Structure spaced-repetition revision cycles (7/30/90 days), prevent mid-year burnout, and build calm exam-day execution habits.',
          whyItMatters: 'Competitive exams are 10-month marathons; consistency beats 14-hour cramming followed by burnout.',
          prerequisites: ['gate-core-subjects'],
          skills: ['Spaced Repetition', 'Revision Planning', 'Exam Composure'],
          concepts: ['Active recall vs passive re-reading', 'Final 45-day short-notes loop', 'Sleep & mock-timing alignment'],
          resources: [
            { title: 'MIT Academic Success Resources', type: 'documentation', url: 'https://capd.mit.edu/' }
          ],
          practiceIdeas: ['Design a weekly 6-day study + 1-day revision/mock schedule you can sustain for 6 months']
        }
      ]
    }
  ],
  projects: [
    {
      title: '12-Month Competitive Exam & Admissions Master Blueprint',
      difficulty: 'easy',
      description: 'Build a personalized 12-month study, PYQ, mock-test, and application milestone tracker tailored to your primary track (GATE/PSU or MS Abroad) with official portal verification links.',
      whyBuildIt: 'Turns vague exam goals into a concrete, week-by-week execution system.',
      estimatedTime: '1 week',
      technologies: ['Spreadsheets / Notion', 'GATE/GRE Syllabus', 'Spaced Repetition'],
      skillsLearned: ['Long-Horizon Planning', 'Weightage Prioritization', 'Milestone Tracking'],
      features: ['Subject weightage & hours allocation', '3-pass PYQ & spaced revision calendar', 'Official portal verification checklist', 'Weekly adherence & burnout guardrails'],
      developmentSteps: [
        'Download the latest official syllabus for your target GATE paper or GRE/TOEFL',
        'Rank subjects by historical marks weightage and personal current proficiency',
        'Allocate weekly hours across new learning, PYQs, and spaced-repetition revision',
        'Mark official registration, admit-card, and counseling/deadline check dates (verify on official site)',
        'Set up a weekly 1-hour Sunday review ritual to adjust pace',
        'Share or review the plan with a senior/mentor'
      ],
      relatedTopicIds: ['gate-pathway-strategy', 'gate-paper-pattern', 'gate-revision-burnout']
    },
    {
      title: 'Engineering Math & General Aptitude Formula + PYQ Mastery Book',
      difficulty: 'easy',
      description: 'Compile a crisp, self-authored formula & concept handbook for Engineering Mathematics and General Aptitude backed by 50 solved GATE PYQs and error tags.',
      whyBuildIt: 'Locks in the highest-ROI ~28% of the GATE paper early in your preparation.',
      estimatedTime: '2 weeks',
      technologies: ['LaTeX / Markdown', 'Python (verification)', 'GATE PYQs'],
      skillsLearned: ['Engineering Math', 'Aptitude Speed', 'Formula Synthesis'],
      features: ['1-page-per-topic formula sheets', '50 solved & verified PYQs', 'Virtual-calculator shortcut notes', 'Trap-question warning callouts'],
      developmentSteps: [
        'Cover Linear Algebra, Calculus, Differential Equations, Probability, and GA',
        'Condense key theorems and boundary conditions onto 1 page per topic',
        'Solve 50 mixed PYQs strictly using the GATE online virtual calculator',
        'Double-check tricky numerical answers using Python/SymPy',
        'Tag every mistake by type (conceptual, sign/unit, misread)',
        'Complete a timed 45-minute Math+GA mini-test'
      ],
      relatedTopicIds: ['gate-eng-math', 'gate-general-aptitude']
    },
    {
      title: 'Core Subject Short-Notes & 3-Pass PYQ Mistake Analytics Log',
      difficulty: 'medium',
      description: 'Build a structured PYQ analytics tracker and concise short-notes pack across 4 core branch subjects, quantifying accuracy improvement from Pass 1 to Pass 2.',
      whyBuildIt: 'Eliminates repeating the same silly or conceptual mistakes under exam pressure.',
      estimatedTime: '3-4 weeks',
      technologies: ['Spreadsheets / Python', 'Short Notes', 'PYQ Archive'],
      skillsLearned: ['Error Analytics', 'Active Recall', 'Core Mastery'],
      features: ['4 subject short-note packs (<=3 pages each)', '200+ PYQ attempt & time log', 'Error-category Pareto chart', 'Pass-1 vs Pass-2 accuracy delta'],
      developmentSteps: [
        'Complete 4 core subjects and condense each into <=3 pages of handwritten/digital short notes',
        'Solve 200+ branch PYQs in timed blocks of 25 questions',
        'Log every wrong or guessed question with topic, mistake category, and key takeaway',
        'Plot a Pareto chart of error causes to target weak concepts',
        'Re-attempt all flagged questions after 14 days without notes',
        'Verify >85% accuracy on re-attempt'
      ],
      relatedTopicIds: ['gate-core-subjects', 'gate-pyq-mastery']
    },
    {
      title: 'MS Abroad Application Kit: Tailored SOP, Academic CV & Funding Matrix',
      difficulty: 'medium',
      description: 'Produce a complete graduate-school application package: 1 tailored Statement of Purpose, 2-page Academic CV, recommender brag-sheet, and an 8-university + scholarship tracker.',
      whyBuildIt: 'Prepares everything needed for MS/PhD applications months before autumn deadlines.',
      estimatedTime: '2-3 weeks',
      technologies: ['LaTeX / Docs', 'Faculty Research Mapping', 'Spreadsheet'],
      skillsLearned: ['SOP Storytelling', 'Academic CV', 'Scholarship Research'],
      features: ['900-word research-aligned SOP', '2-page LaTeX Academic CV', 'Recommender LOR briefing packet', '8-university Ambitious/Target/Safe + scholarship matrix'],
      developmentSteps: [
        'Shortlist 8 universities (2 Ambitious, 4 Target, 2 Safe) and 2 faculty labs per school',
        'Write a 2-page Academic CV highlighting GPA, projects, internships, and publications',
        'Draft a 900-word SOP connecting your technical trajectory to specific labs and courses',
        'Prepare a 1-page LOR brag-sheet summarizing project outcomes for 3 professors/managers',
        'Map 3+ applicable scholarships (DAAD, JN Tata, RA/TA) with official deadline links',
        'Iterate SOP through 2+ mentor/peer critique rounds'
      ],
      relatedTopicIds: ['gate-gre-toefl', 'gate-sop-lor-cv', 'gate-scholarships-funding']
    },
    {
      title: 'Full-Length Mock Test Analytics & PSU/IIT Interview Defense Dossier',
      difficulty: 'hard',
      description: 'Complete 6 full-length 3-hour simulated GATE mocks with section-level time/accuracy telemetry plus a complete PSU/IIT technical interview defense dossier.',
      whyBuildIt: 'Bridges test-taking stamina with final-stage interview selection.',
      estimatedTime: '4 weeks',
      technologies: ['Full-Length Mocks', 'Python/Excel Analytics', 'Technical Dossier'],
      skillsLearned: ['3-Hour Exam Stamina', 'Time-Per-Question Optimization', 'Interview Defense'],
      features: ['6 full-length 3-hour mock scorecards', 'Round-1 vs Round-2 time-allocation analysis', '2 favorite subjects whiteboard Q&A bank', 'B.Tech capstone 5-minute defense deck'],
      developmentSteps: [
        'Take 6 full-length 3-hour mocks at the exact scheduled exam time slot',
        'Record time spent, accuracy, and negative-mark loss per section (GA, Math, Core)',
        'Refine 2-round attempt strategy (easy/1-mark sweep -> 2-mark numericals)',
        'Prepare 2 core subjects for deep "why/derive/what-if" PSU/IIT panel questioning',
        'Build a crisp 5-slide B.Tech capstone project defense summary',
        'Conduct 2 mock technical/HR panel interviews and log improvement actions'
      ],
      relatedTopicIds: ['gate-test-series', 'gate-psu-mtech-interviews', 'gate-revision-burnout']
    }
  ],
  interviewPreparation: [
    'Explain your B.Tech final-year project from problem statement to limitations and future improvements.',
    'Pick your 2 favorite core subjects — derive a fundamental theorem/equation from first principles on a whiteboard.',
    'Why do you want to join a PSU / pursue M.Tech / pursue MS abroad instead of taking a regular industry job?',
    'How did you analyze and improve your accuracy across your mock test series?',
    'In an SOP or interview, how do you connect your past undergraduate projects to your chosen specialization?',
    'What is your backup plan if your exam rank is slightly below your primary target?'
  ],
  recommendedResources: [
    { title: 'NPTEL GATE Preparation & Core Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'ETS GRE Official Information', type: 'documentation', url: 'https://www.ets.org/gre.html' },
    { title: 'DAAD International Scholarships', type: 'documentation', url: 'https://www.daad.de/en/' },
    { title: 'UPSC Official Examination Portal', type: 'documentation', url: 'https://upsc.gov.in/' }
  ]
};
