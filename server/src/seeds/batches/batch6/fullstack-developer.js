module.exports = {
  slug: 'fullstack-developer',
  title: 'Full-Stack Web Developer (MERN / Modern Web)',
  category: 'Software Development',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Build complete, production-ready web applications end-to-end—connecting accessible React + TypeScript UIs with Node.js/Express APIs, MongoDB/PostgreSQL, auth, testing, and cloud deployment.',
  requiredSkills: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React', 'Node.js & Express', 'MongoDB / PostgreSQL', 'JWT Authentication', 'Testing & Validation', 'Docker & Cloud Deployment'],
  tags: ['software', 'fullstack', 'web', 'creative'],
  version: 2,
  careerInfo: {
    jobRoles: ['Full-Stack Developer', 'MERN Stack Engineer', 'Product Software Engineer', 'Founding Engineer (Startups)'],
    certifications: [
      'Meta Full-Stack / Front-End & Back-End Certificates',
      'MongoDB Associate Developer',
      'AWS Cloud Practitioner / Developer Associate'
    ],
    typicalEmployers: [
      'Startups & Product Companies (Razorpay, Groww, Zerodha, Swiggy, Postman, Zoho)',
      'SaaS & Digital Consultancies (Freshworks, Thoughtworks, Accenture, TCS Digital)',
      'E-Commerce & EdTech Platforms'
    ],
    entryRoute: 'Ship 2–3 deployed full-stack apps with real auth, clean API contracts, DB indexing, and automated tests—avoiding half-finished tutorial clones.',
    futureOutlook: 'Full-stack engineers who own both polished UI UX and reliable, secure backend APIs remain the most versatile hires at startups and product teams.'
  },
  levels: [
    {
      level: 1,
      title: 'Web Foundations & Modern JavaScript',
      description: 'HTML5, CSS3 responsive layouts, ES6+ JavaScript, and async fetch',
      topics: [
        {
          id: 'fs-web-basics',
          title: 'HTML5, CSS3 Layouts & Responsive UI Foundations',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Build semantic HTML5 pages, accessible forms, Flexbox/CSS Grid layouts, and mobile-first responsive breakpoints.',
          whyItMatters: 'Every full-stack feature ultimately renders in the browser; broken layouts or inaccessible forms hurt every product.',
          prerequisites: [],
          skills: ['HTML5', 'CSS3 Grid/Flexbox', 'Accessibility'],
          concepts: ['Semantic HTML & form labels', 'Flexbox & CSS Grid', 'Mobile-first responsive design'],
          resources: [{ title: 'MDN Learn Web Development', type: 'course', url: 'https://developer.mozilla.org/en-US/docs/Learn' }],
          practiceIdeas: ['Build a responsive multi-column dashboard layout with accessible form controls']
        },
        {
          id: 'fs-js-core',
          title: 'Modern JavaScript (ES6+), DOM & Async Fetch',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master closures, immutability, ESM modules, Promises, async/await, and safe Fetch API error handling.',
          whyItMatters: 'JavaScript powers both your React frontend and Node.js backend.',
          prerequisites: [],
          skills: ['JavaScript (ES6+)', 'Async / Await', 'Fetch API'],
          concepts: ['Closures & array transformations', 'Promises, async/await & try/catch', 'HTTP status & JSON error handling'],
          resources: [{ title: 'MDN JavaScript Guide', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }],
          practiceIdeas: ['Write a reusable API fetch wrapper handling non-2xx JSON errors and AbortController timeouts']
        }
      ]
    },
    {
      level: 2,
      title: 'Frontend Engineering with React & TypeScript',
      description: 'Components, hooks, routing, state management, and TypeScript basics',
      topics: [
        {
          id: 'fs-react-components',
          title: 'React Components, Props, State & Forms',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Build modular React components, controlled forms, conditional rendering, and clean state lifting.',
          whyItMatters: 'Clean component boundaries prevent tangled state and make UI features easy to extend.',
          prerequisites: ['fs-web-basics', 'fs-js-core'],
          skills: ['React', 'Component Design', 'Controlled Forms'],
          concepts: ['Props vs local state', 'Controlled form validation', 'Composition & reusable UI primitives'],
          resources: [{ title: 'React Official Docs', type: 'documentation', url: 'https://react.dev/learn' }],
          practiceIdeas: ['Build a reusable Modal, Toast, and validated Form component library in React']
        },
        {
          id: 'fs-react-effects-router',
          title: 'React Hooks, Router & URL-Driven State',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Manage side effects with useEffect cleanup, custom hooks, React Router nested routes, and URL search-param filters.',
          whyItMatters: 'URL-synced filters and clean effect cleanup prevent stale data and broken browser back buttons.',
          prerequisites: ['fs-react-components'],
          skills: ['React Hooks', 'React Router', 'Custom Hooks'],
          concepts: ['useEffect dependencies & cleanup', 'Custom data-fetching hooks', 'React Router & search params'],
          resources: [{ title: 'React Router Documentation', type: 'documentation', url: 'https://reactrouter.com/' }],
          practiceIdeas: ['Build a multi-page catalog with URL-synced search/filter state and detail routes']
        },
        {
          id: 'fs-typescript-ui',
          title: 'TypeScript Across Frontend & API Contracts',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Share strict TypeScript interfaces and Zod schemas between frontend forms and backend API payloads.',
          whyItMatters: 'Shared types catch mismatched field names between React and Express before runtime.',
          prerequisites: ['fs-react-components'],
          skills: ['TypeScript', 'Shared Contracts', 'Zod'],
          concepts: ['Typed props & API DTOs', 'Discriminated union UI states', 'Runtime validation with Zod'],
          resources: [{ title: 'TypeScript Handbook', type: 'documentation', url: 'https://www.typescriptlang.org/docs/' }],
          practiceIdeas: ['Share a Zod schema between a React form and an Express POST route']
        }
      ]
    },
    {
      level: 3,
      title: 'Backend APIs with Node.js & Express',
      description: 'REST routing, middleware, validation, and centralized error handling',
      topics: [
        {
          id: 'fs-node-express-core',
          title: 'Node.js & Express REST API Architecture',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Structure Express routers, controllers, services, CORS, rate limiting, and environment configuration.',
          whyItMatters: 'Separating HTTP routing from business logic keeps full-stack backends testable and maintainable.',
          prerequisites: ['fs-js-core'],
          skills: ['Node.js', 'Express.js', 'REST APIs'],
          concepts: ['Router -> Controller -> Service', 'CORS & security headers (Helmet)', 'Environment config validation'],
          resources: [{ title: 'Express.js Guide', type: 'documentation', url: 'https://expressjs.com/' }],
          practiceIdeas: ['Build a modular Express API with healthcheck, CORS allowlist, and rate limiter']
        },
        {
          id: 'fs-error-handling',
          title: 'Input Validation, Error Handling & Structured Logging',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Validate request bodies/params with Zod, normalize async error forwarding, and return consistent JSON error shapes.',
          whyItMatters: 'Predictable 4xx JSON errors let your React UI show helpful field messages instead of crashing.',
          prerequisites: ['fs-node-express-core'],
          skills: ['Validation', 'Error Middleware', 'Logging'],
          concepts: ['Centralized error middleware', 'Consistent { error, details } contract', 'Request logging without secret leaks'],
          resources: [{ title: 'Express Error Handling', type: 'documentation', url: 'https://expressjs.com/en/guide/error-handling.html' }],
          practiceIdeas: ['Add centralized error handling and Zod validation returning field-level 400 errors']
        }
      ]
    },
    {
      level: 4,
      title: 'Databases: MongoDB & PostgreSQL',
      description: 'Schema design, indexing, CRUD, aggregations, and transactions',
      topics: [
        {
          id: 'fs-mongodb-mongoose',
          title: 'MongoDB & Mongoose Modeling, Indexes & Aggregations',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Model Mongoose schemas with validation, compound indexes, lean() reads, and aggregation pipelines.',
          whyItMatters: 'Proper indexing and schema boundaries keep MongoDB fast as collections grow.',
          prerequisites: ['fs-node-express-core'],
          skills: ['MongoDB', 'Mongoose', 'Indexing'],
          concepts: ['Embed vs reference modeling', 'Unique & compound indexes', 'Aggregation & lean queries'],
          resources: [{ title: 'MongoDB Manual', type: 'documentation', url: 'https://www.mongodb.com/docs/manual/' }],
          practiceIdeas: ['Design a Mongoose schema with compound indexes and an analytics aggregation endpoint']
        },
        {
          id: 'fs-crud-operations',
          title: 'Full-Stack CRUD, Pagination, Search & File Uploads',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Implement paginated, searchable CRUD endpoints wired to optimistic/loading-safe React UIs and validated file uploads.',
          whyItMatters: 'Real apps need pagination, debounced search, empty states, and safe file-type/size checks.',
          prerequisites: ['fs-mongodb-mongoose', 'fs-react-effects-router'],
          skills: ['Pagination', 'Search & Filtering', 'File Uploads'],
          concepts: ['Server-side pagination & sorting', 'Optimistic vs confirmed UI updates', 'MIME/size upload validation'],
          resources: [{ title: 'PostgreSQL / SQL Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Connect a paginated, searchable Express+DB endpoint to a React table with loading skeletons']
        },
        {
          id: 'fs-sql-prisma',
          title: 'Relational SQL & PostgreSQL Essentials',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Model relational foreign keys, joins, and ACID transactions in PostgreSQL alongside NoSQL awareness.',
          whyItMatters: 'Financial, inventory, and multi-tenant SaaS apps frequently prefer PostgreSQL for strict relational integrity.',
          prerequisites: ['fs-node-express-core'],
          skills: ['PostgreSQL', 'SQL Joins', 'Transactions'],
          concepts: ['Foreign keys & normalization', 'JOINs & aggregations', 'ACID transactions'],
          resources: [{ title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Model a relational orders + items schema in PostgreSQL and run a transactional checkout']
        }
      ]
    },
    {
      level: 5,
      title: 'Authentication, Security & Real-Time Features',
      description: 'JWT/session auth, RBAC protected routes, and WebSockets/SSE',
      topics: [
        {
          id: 'fs-auth-system',
          title: 'End-to-End Authentication (Bcrypt, JWT & Refresh Cookies)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Build signup, login, bcrypt password hashing, HttpOnly cookie / JWT flows, and token expiration handling.',
          whyItMatters: 'Secure auth protects user accounts and prevents XSS token theft.',
          prerequisites: ['fs-error-handling', 'fs-mongodb-mongoose'],
          skills: ['JWT Authentication', 'Bcrypt', 'HttpOnly Cookies'],
          concepts: ['Bcrypt password hashing', 'HttpOnly cookies vs localStorage', 'Password reset & rate limiting'],
          resources: [{ title: 'OWASP Auth Cheat Sheet', type: 'documentation', url: 'https://cheatsheetseries.owasp.org/' }],
          practiceIdeas: ['Build a complete auth flow with bcrypt, HttpOnly cookies, and rate-limited login']
        },
        {
          id: 'fs-protected-routes',
          title: 'Protected Routes, RBAC & Ownership Authorization',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Enforce both frontend route guards and backend ownership/role middleware so users can only access permitted resources.',
          whyItMatters: 'Hiding a button in React does not secure an API—backend ownership checks are mandatory.',
          prerequisites: ['fs-auth-system', 'fs-react-effects-router'],
          skills: ['Protected Routes', 'RBAC', 'IDOR Prevention'],
          concepts: ['Frontend auth context & redirects', 'Backend req.user ownership check', 'Role-based UI + API guards'],
          resources: [{ title: 'OWASP Authorization Cheat Sheet', type: 'documentation', url: 'https://cheatsheetseries.owasp.org/' }],
          practiceIdeas: ['Test both UI redirect and direct curl API call to confirm unauthorized roles get 403']
        },
        {
          id: 'fs-api-integration',
          title: 'Frontend-Backend Integration, Caching & Real-Time Updates',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Connect React TanStack Query or SSE/WebSockets to Express backends with clean loading/error states and cache invalidation.',
          whyItMatters: 'Seamless state sync and live notifications elevate a basic CRUD app into a snappy product.',
          prerequisites: ['fs-protected-routes', 'fs-crud-operations'],
          skills: ['API Integration', 'SSE / WebSockets', 'State Sync'],
          concepts: ['Automatic token refresh & 401 redirect', 'Server-Sent Events (SSE) / WebSockets', 'Cache invalidation on mutation'],
          resources: [{ title: 'MDN Server-Sent Events', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events' }],
          practiceIdeas: ['Add live SSE or WebSocket status notifications to an interactive dashboard']
        }
      ]
    },
    {
      level: 6,
      title: 'Testing, Containers & Cloud Deployment',
      description: 'Integration/E2E testing, Docker Compose, CI/CD, and production hosting',
      topics: [
        {
          id: 'fs-testing-e2e',
          title: 'Full-Stack Testing (Vitest, Supertest & Playwright E2E)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Test API routes with Supertest, UI components with Testing Library, and end-to-end user journeys with Playwright.',
          whyItMatters: 'Automated tests catch regressions across frontend-backend contracts before users see them.',
          prerequisites: ['fs-api-integration'],
          skills: ['Supertest', 'Playwright E2E', 'Vitest'],
          concepts: ['API contract integration tests', 'Playwright login->CRUD E2E smoke test', 'CI test database setup'],
          resources: [{ title: 'Playwright Documentation', type: 'documentation', url: 'https://playwright.dev/docs/intro' }],
          practiceIdeas: ['Write a Playwright E2E test registering a user, creating an item, reloading, and verifying persistence']
        },
        {
          id: 'fs-cloud-deployment',
          title: 'Docker Compose, CI/CD & Production Cloud Deployment',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Containerize frontend + backend + DB in Docker Compose, configure GitHub Actions CI, manage env secrets, and deploy with HTTPS.',
          whyItMatters: 'Live deployed apps with clean READMEs and working demos convert far more recruiter reviews.',
          prerequisites: ['fs-api-integration'],
          skills: ['Docker', 'CI/CD', 'Cloud Deployment'],
          concepts: ['Docker Compose multi-service stack', 'CORS & env secrets in production', 'Healthchecks & zero-downtime deploy'],
          resources: [{ title: 'Docker Documentation', type: 'documentation', url: 'https://docs.docker.com/' }],
          practiceIdeas: ['Dockerize your full-stack app with Nginx/Express + DB and run CI tests on every push']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Personal Knowledge Markdown Notes Manager',
      difficulty: 'easy',
      description: 'Build a full-stack markdown note-taking app with tag filtering, full-text search, responsive layout, and MongoDB/PostgreSQL persistence.',
      whyBuildIt: 'Connects React UI state, REST APIs, and database queries cleanly.',
      estimatedTime: '1 week',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB / PostgreSQL'],
      skillsLearned: ['Full-Stack CRUD', 'Search & Tagging', 'REST Integration'],
      features: ['Create, edit, pin & delete markdown notes', 'Debounced keyword & tag search', 'URL-synced active tag filter', 'Responsive mobile/desktop layout'],
      developmentSteps: [
        'Design Note schema with title, markdown body, tags array, and timestamps',
        'Build Express REST endpoints with Zod validation and centralized error handling',
        'Build React split-pane editor and live preview with debounced search',
        'Sync active tag filter to URL query parameters',
        'Handle loading skeletons, empty states, and API error banners',
        'Write API integration tests with Supertest'
      ],
      relatedTopicIds: ['fs-react-components', 'fs-node-express-core', 'fs-mongodb-mongoose']
    },
    {
      title: 'Student Marks, CGPA & Attendance Tracker',
      difficulty: 'easy',
      description: 'Develop a full-stack academic tracker where students manage semester courses, credits, grades, and attendance percentages with instant CGPA projections.',
      whyBuildIt: 'Teaches numerical validation, relational/nested schemas, and clean data visualization.',
      estimatedTime: '1 week',
      technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL / MongoDB'],
      skillsLearned: ['Typed Forms', 'Server Validation', 'Aggregation Queries'],
      features: ['Semester & subject credit CRUD', 'Server-verified SGPA/CGPA calculation', 'Target-grade what-if simulator', 'CSV transcript export'],
      developmentSteps: [
        'Define shared TypeScript/Zod course grade validation rules (0–10 credits, valid grades)',
        'Build Express endpoints storing semester records and computing aggregate CGPA',
        'Create an interactive React semester table with inline edit and what-if calculator',
        'Add CSV export for semester transcripts',
        'Verify form accessibility and keyboard navigation',
        'Add unit tests for CGPA edge cases'
      ],
      relatedTopicIds: ['fs-typescript-ui', 'fs-error-handling', 'fs-crud-operations']
    },
    {
      title: 'Multi-Role Job & Internship Portal with RBAC Auth',
      difficulty: 'medium',
      description: 'Construct a full-stack job board with Student and Recruiter roles, bcrypt + HttpOnly JWT auth, paginated job search, and recruiter status pipelines.',
      whyBuildIt: 'Combines authentication, RBAC ownership enforcement, and multi-role dashboards.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB / PostgreSQL'],
      skillsLearned: ['RBAC Authorization', 'Protected Routes', 'Paginated Search'],
      features: ['Student & Recruiter role registration', 'HttpOnly cookie auth + protected routes', 'Paginated & filtered job listings', 'Applicant status workflow (Applied/Shortlisted/Rejected)'],
      developmentSteps: [
        'Design User, Job, and Application schemas with compound indexes',
        'Implement bcrypt + JWT HttpOnly auth and role-based middleware',
        'Enforce ownership checks so recruiters only manage their own job postings',
        'Build React Router protected routes for Student and Recruiter dashboards',
        'Add paginated job search with location, branch, and skill filters',
        'Write Supertest tests verifying 403 IDOR protection across roles'
      ],
      relatedTopicIds: ['fs-auth-system', 'fs-protected-routes', 'fs-crud-operations']
    },
    {
      title: 'Personal Finance & Budget Analytics Platform',
      difficulty: 'medium',
      description: 'Build a full-stack expense & budget manager featuring PostgreSQL/MongoDB aggregations, category charts, monthly budget alerts, and Playwright E2E tests.',
      whyBuildIt: 'Demonstrates database aggregations, chart integration, and strict user data isolation.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'Node.js', 'Express', 'PostgreSQL / MongoDB', 'Playwright'],
      skillsLearned: ['DB Aggregations', 'Date-Range Filtering', 'E2E Testing'],
      features: ['Income vs expense ledger', 'Monthly category breakdown charts', 'Budget threshold alert banners', 'Playwright E2E regression suite'],
      developmentSteps: [
        'Model transactions and monthly category budgets scoped strictly to req.user.id',
        'Implement DB aggregation endpoints for monthly net cashflow and category totals',
        'Build interactive React dashboard with date-range pickers and responsive charts',
        'Add CSV import/export with server-side validation',
        'Write Playwright E2E tests covering login -> add expense -> verify chart update',
        'Verify Lighthouse performance and accessibility >90'
      ],
      relatedTopicIds: ['fs-sql-prisma', 'fs-api-integration', 'fs-testing-e2e']
    },
    {
      title: 'Real-Time Collaborative Workspace & Inventory Platform in Docker',
      difficulty: 'hard',
      description: 'Architect a containerized full-stack platform with React + TypeScript, Express + PostgreSQL transactions, live SSE/WebSocket updates, RBAC audit logs, and CI/CD.',
      whyBuildIt: 'A flagship full-stack portfolio project proving production architecture, real-time sync, and DevOps deployment.',
      estimatedTime: '4 weeks',
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
      skillsLearned: ['Full-Stack Architecture', 'ACID Transactions', 'Docker & CI/CD'],
      features: ['Role-based approval workflows', 'ACID stock/order transactions', 'Live SSE activity feed', 'Docker Compose + GitHub Actions CI'],
      developmentSteps: [
        'Design relational PostgreSQL schema with audit_logs and role permissions',
        'Implement transactional Express services preventing concurrent stock/approval races',
        'Add Server-Sent Events (SSE) pushing live status updates to connected clients',
        'Build typed React + TypeScript frontend with optimistic updates and error boundaries',
        'Containerize frontend, API, and Postgres in Docker Compose with healthchecks',
        'Wire GitHub Actions running lint, Supertest, Playwright E2E, and Docker build'
      ],
      relatedTopicIds: ['fs-sql-prisma', 'fs-api-integration', 'fs-testing-e2e', 'fs-cloud-deployment']
    }
  ],
  interviewPreparation: [
    'Trace a full-stack request from clicking "Submit" in React through Express middleware, DB query, and back to UI state.',
    'Why is storing JWTs in HttpOnly cookies safer against XSS than localStorage, and how do you handle CSRF?',
    'Explain why frontend route guards alone are never enough for authorization.',
    'Compare MongoDB embedding vs referencing and SQL foreign keys for an e-commerce order system.',
    'How do you handle loading, empty, error, and race-condition states in React data fetching?',
    'Explain CORS preflight requests — why does a frontend call work in Postman/curl but fail in Chrome?',
    'How do you containerize a full-stack app with Docker Compose so the API waits for the database?'
  ],
  recommendedResources: [
    { title: 'MDN Web Docs', type: 'documentation', url: 'https://developer.mozilla.org/' },
    { title: 'React Official Documentation', type: 'documentation', url: 'https://react.dev/' },
    { title: 'PostgreSQL & MongoDB Official Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/' },
    { title: 'Playwright E2E Testing Docs', type: 'documentation', url: 'https://playwright.dev/docs/intro' }
  ]
};
