/**
 * Comprehensive Career Roadmaps & 5-Project Recommendation Seed Data for Pathfolio
 * Learning paths structured according to roadmap.sh engineering standards.
 */

// Helper to generate seed roadmaps from rich definition
const { CATEGORIES } = require('./constants');
const b1=require('./batches/batch1');
const b2=require('./batches/batch2');
const b3=require('./batches/batch3');
const b4=require('./batches/batch4');
const b5=require('./batches/batch5');
const b6=require('./batches/batch6');
const mergedMap=new Map();
[...b6,...b5,...b1,...b2,...b3,...b4].forEach(r=>mergedMap.set(r.slug,r));
const catOrder=new Map(CATEGORIES.map((c,i)=>[c,i]));
const roadmaps=Array.from(mergedMap.values()).sort((x,y)=>{const cx=catOrder.has(x.category)?catOrder.get(x.category):999;const cy=catOrder.has(y.category)?catOrder.get(y.category):999;return cx!==cy?cx-cy:x.title.localeCompare(y.title);});

// Standard Helper Generator for Project Steps
const defaultSteps = [
  'Define project scope and requirement architecture',
  'Design data schemas, component models, or hardware pinouts',
  'Build foundation core logic and basic user interface/controller',
  'Implement authentication, data processing, or signal conversion',
  'Integrate APIs, hardware buses, or database storage layer',
  'Implement search, filtering, telemetry visualization, or alerts',
  'Conduct thorough unit testing, error handling, and debugging',
  'Deploy application to cloud/hosting platform or upload firmware',
  'Document technical architecture, write README, and showcase on GitHub'
];

// Helper function to create standardized 5-project tuples for any roadmap
const createRoadmapProjects = (roadmapSlug, p1, p2, p3, p4, p5) => [
  { ...p1, slug: `${roadmapSlug}-easy-1`, roadmapSlug, difficulty: 'easy', recommendedOrder: 1, resumeValue: 'High', portfolioValue: 'High', developmentSteps: defaultSteps },
  { ...p2, slug: `${roadmapSlug}-easy-2`, roadmapSlug, difficulty: 'easy', recommendedOrder: 2, resumeValue: 'High', portfolioValue: 'High', developmentSteps: defaultSteps },
  { ...p3, slug: `${roadmapSlug}-med-1`,  roadmapSlug, difficulty: 'medium', recommendedOrder: 3, resumeValue: 'High', portfolioValue: 'High', developmentSteps: defaultSteps },
  { ...p4, slug: `${roadmapSlug}-med-2`,  roadmapSlug, difficulty: 'medium', recommendedOrder: 4, resumeValue: 'High', portfolioValue: 'High', developmentSteps: defaultSteps },
  { ...p5, slug: `${roadmapSlug}-hard-1`, roadmapSlug, difficulty: 'hard', recommendedOrder: 5, resumeValue: 'High', portfolioValue: 'High', developmentSteps: defaultSteps }
];

const projects = [
  // 1. Frontend Developer Projects
  ...createRoadmapProjects(
    'frontend-developer',
    {
      title: 'Responsive Developer Portfolio Landing Page',
      description: 'Build a modern personal portfolio website featuring dark mode toggle, smooth scrolling, interactive skills grid, and contact form validation.',
      whyBuildIt: 'Establishes basic CSS Flexbox/Grid layouts, DOM manipulation, responsive breakpoints, and provides a permanent personal home for your projects.',
      estimatedTime: '1-3 days',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
      skillsLearned: ['Flexbox & Grid', 'DOM Events', 'Form Validation', 'Responsive Layouts'],
      features: ['Dark/Light theme toggle', 'Filterable project showcase', 'Responsive mobile navigation drawer', 'Contact form validation'],
      prerequisites: ['HTML5 basics', 'CSS selector rules', 'Basic JS DOM methods']
    },
    {
      title: 'Interactive Product Filter & Search Interface',
      description: 'Create an e-commerce product catalog page with instant client-side text searching, category checkboxes, price range sliders, and sorting controls.',
      whyBuildIt: 'Teaches data filtering algorithms, state synchronization, dynamic array manipulation, and responsive UI card rendering.',
      estimatedTime: '2-4 days',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'JSON'],
      skillsLearned: ['Array Methods (filter, sort, map)', 'Debounced Input Search', 'Dynamic DOM Manipulation'],
      features: ['Real-time search bar', 'Multi-category filter checkboxes', 'Price range slider', 'Sort by price & popularity'],
      prerequisites: ['JavaScript ES6 arrays & objects']
    },
    {
      title: 'Smart Job Application Tracker Dashboard',
      description: 'Develop a single-page dashboard application that allows students to track job/internship applications, interview dates, status tags, and notes.',
      whyBuildIt: 'Combines component state, local storage persistence, modal dialogs, and status metrics into a genuine resume-building tool.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'JavaScript', 'TailwindCSS', 'REST API'],
      skillsLearned: ['React Component Architecture', 'useState & useEffect Hooks', 'Local Storage Persistence', 'Dashboard UI'],
      features: ['Add/Edit/Delete job applications', 'Status tags (Applied, Interviewing, Offer, Rejected)', 'Filter by status & date', 'Application statistics charts'],
      prerequisites: ['React fundamentals', 'JavaScript ES6+']
    },
    {
      title: 'Real-Time Weather & Air Quality Dashboard',
      description: 'Build a multi-city weather intelligence application that fetches live weather forecasts, UV index, wind speed, and air quality metrics from OpenWeather API.',
      whyBuildIt: 'Demonstrates asynchronous API integration, loading states, error boundaries, geolocation API, and dynamic metric visualizations.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'Async JavaScript', 'Fetch API', 'Chart.js'],
      skillsLearned: ['Asynchronous API Consumption', 'Geolocation Browser API', 'Data Visualization Charts', 'Error Handling'],
      features: ['City search with autocomplete', '5-day forecast breakdown', 'Air Quality Index indicator', 'Interactive temperature unit toggle (C/F)'],
      prerequisites: ['React Hooks', 'Async/Await & Promises']
    },
    {
      title: 'Collaborative Web Canvas & Workspace Platform',
      description: 'Construct an advanced web application featuring an interactive drawing canvas, rich-text note blocks, drag-and-drop workspace nodes, and real-time state synchronization.',
      whyBuildIt: 'A top-tier portfolio centerpiece demonstrating advanced DOM manipulation, HTML5 Canvas API, state management, and production-grade performance optimization.',
      estimatedTime: '4-6 weeks',
      technologies: ['React', 'TypeScript', 'HTML5 Canvas', 'Redux Toolkit', 'WebSockets'],
      skillsLearned: ['HTML5 Canvas Rendering', 'Complex State Management', 'TypeScript Interfaces', 'Performance Optimization'],
      features: ['Interactive multi-tool canvas (Pen, Shapes, Text)', 'Drag-and-drop node placement', 'Undo/Redo history stack', 'Export canvas to PNG/SVG', 'Local & cloud workspace saving'],
      prerequisites: ['React Hooks', 'TypeScript basics', 'Advanced JavaScript']
    }
  ),

  // 2. Backend Developer Projects
  ...createRoadmapProjects(
    'backend-developer',
    {
      title: 'Command Line Log & File Analyzer CLI Tool',
      description: 'Build a Node.js command-line utility that parses server log files, extracts IP addresses, counts error status codes, and outputs summary JSON reports.',
      whyBuildIt: 'Teaches file system streams, regex pattern matching, CLI argument parsing, and command line tool distribution.',
      estimatedTime: '2-3 days',
      technologies: ['Node.js', 'File System API', 'JavaScript'],
      skillsLearned: ['Stream Processing', 'Regex Expressions', 'CLI Argument Parsing'],
      features: ['Parse log files line-by-line', 'Error rate percentage calculation', 'Export analysis to JSON/CSV'],
      prerequisites: ['Node.js basics']
    },
    {
      title: 'Simple URL Shortener REST API',
      description: 'Create a micro-service API that converts long destination URLs into compact shortened aliases and tracks link redirect analytics.',
      whyBuildIt: 'Master Express routing, database unique indexes, URL validation, and HTTP 302 redirect responses.',
      estimatedTime: '3-5 days',
      technologies: ['Node.js', 'Express', 'MongoDB', 'Mongoose'],
      skillsLearned: ['RESTful Endpoint Design', 'MongoDB Schema Indexing', 'HTTP Redirects'],
      features: ['Short URL generation', 'Original URL redirect endpoint', 'Link click analytics counter'],
      prerequisites: ['Express basics', 'MongoDB basics']
    },
    {
      title: 'Secure Authentication & RBAC Service',
      description: 'Build a production-grade authentication micro-service featuring user registration, bcrypt password hashing, JWT access/refresh token rotation, and Role-Based Access Control (RBAC).',
      whyBuildIt: 'Essential backend security foundation required by every tech company and engineering interview.',
      estimatedTime: '2-3 weeks',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Bcrypt'],
      skillsLearned: ['Bcrypt Hashing', 'JWT Session Management', 'Middleware Guards', 'RBAC Authorization'],
      features: ['User login & signup routes', 'Bcrypt password hashing', 'JWT token expiration & refresh', 'Admin vs User route protection'],
      prerequisites: ['Express routing', 'MongoDB Mongoose']
    },
    {
      title: 'E-Commerce Order Processing & Payment Gateway API',
      description: 'Develop a scalable backend service managing product inventory, shopping carts, order creation transactions, and mock payment gateway webhooks.',
      whyBuildIt: 'Provides practical experience with database transactions, relational schemas, rate limiting, and webhooks.',
      estimatedTime: '2-3 weeks',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'Prisma / Sequelize', 'Redis'],
      skillsLearned: ['Relational Database Transactions', 'SQL Joins & Indexes', 'Rate Limiting', 'Webhook Security'],
      features: ['Product inventory management', 'Shopping cart API endpoints', 'Order checkout transaction', 'Stripe mock payment webhook handler'],
      prerequisites: ['Node.js Express', 'SQL / PostgreSQL']
    },
    {
      title: 'Multi-Tenant Real-Time Messaging & Microservices Engine',
      description: 'Build a high-performance backend ecosystem using distributed microservices, Redis pub/sub messaging queue, WebSockets real-time communication, and Docker containerization.',
      whyBuildIt: 'A standout portfolio project demonstrating microservices separation, distributed caching, WebSocket concurrency, and containerized deployment.',
      estimatedTime: '4-6 weeks',
      technologies: ['Node.js', 'Express', 'MongoDB', 'Redis', 'WebSockets', 'Docker'],
      skillsLearned: ['Microservices Architecture', 'Redis Pub/Sub Message Queues', 'WebSocket Server Management', 'Docker Orchestration'],
      features: ['Real-time channel messaging', 'Distributed Redis event pub/sub', 'User presence status tracking', 'Docker Compose deployment'],
      prerequisites: ['Express REST API', 'MongoDB & Redis basics']
    }
  ),

  // 3. Full Stack Developer Projects
  ...createRoadmapProjects(
    'fullstack-developer',
    {
      title: 'Personal Knowledge Notes Manager',
      description: 'Build a full-stack note-taking app allowing users to create, tag, search, edit, and categorize rich markdown notes.',
      whyBuildIt: 'Establishes full-stack integration connecting a frontend interface with Express API routes and MongoDB database.',
      estimatedTime: '3-5 days',
      technologies: ['HTML/CSS', 'Vanilla JS', 'Node.js', 'Express', 'MongoDB'],
      skillsLearned: ['Full Stack Integration', 'CRUD Operations', 'API Fetch Request Handler'],
      features: ['Create, Edit, Delete Notes', 'Search notes by keyword', 'Category tags'],
      prerequisites: ['Basic HTML/JS', 'Express & MongoDB basics']
    },
    {
      title: 'Student Marks & GPA Calculator App',
      description: 'Develop a full-stack academic performance tracker where students input semester subject grades to calculate semester CGPA and credit point breakdowns.',
      whyBuildIt: 'Teaches numerical calculations, data persistence, form handling, and full-stack API validation.',
      estimatedTime: '3-5 days',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      skillsLearned: ['State Calculations', 'REST API Routes', 'Form Handling'],
      features: ['Add course subject grades', 'Automatic GPA & CGPA calculation', 'Save semester transcript'],
      prerequisites: ['React basics', 'Node.js basics']
    },
    {
      title: 'Full-Stack Job & Internship Application Portal',
      description: 'Construct a multi-role job board application where students apply for internships, track application status, and recruiters manage job listings.',
      whyBuildIt: 'Combines user authentication, role-based access control, file upload handling, and relational dashboard interfaces.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      skillsLearned: ['Role-Based Access Control', 'Full Stack State Sync', 'Dashboard Analytics', 'File Uploads'],
      features: ['Student & Recruiter login roles', 'Post & Search job listings', 'One-click application submitting', 'Recruiter candidate status management'],
      prerequisites: ['React Hooks', 'Express REST API & Auth']
    },
    {
      title: 'Personal Finance & Expense Analytics Dashboard',
      description: 'Build a full-stack financial management platform to log monthly expenses, categorize budgets, generate visual income charts, and export reports.',
      whyBuildIt: 'Teaches data aggregation queries, interactive charts integration, date filtering, and secure user data isolation.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
      skillsLearned: ['Database Aggregations', 'Chart Visualizations', 'Date Filter Queries', 'Financial Analytics'],
      features: ['Income vs Expense logging', 'Category pie chart breakdown', 'Monthly budget alerts', 'Export expense report to CSV'],
      prerequisites: ['Full Stack basics', 'React state']
    },
    {
      title: 'End-to-End Enterprise Resource & Inventory Management Platform',
      description: 'Create an enterprise-grade full-stack platform featuring inventory tracking, supplier management, role-based workflow approvals, and live analytics dashboards.',
      whyBuildIt: 'The ultimate full-stack portfolio showcase demonstrating enterprise application architecture, complex DB relationships, and production deployment.',
      estimatedTime: '5-8 weeks',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
      skillsLearned: ['Enterprise Architecture', 'Relational Schemas & Prisma', 'TypeScript Full Stack', 'Docker Cloud Deployment'],
      features: ['Inventory stock alerts', 'Supplier order workflows', 'Role permissions (Admin, Manager, Staff)', 'Audit logs & analytics', 'Dockerized deployment'],
      prerequisites: ['Full Stack React & Node', 'TypeScript', 'SQL basics']
    }
  ),

  // 4 through 17. Comprehensive projects for all specialized career roadmaps
  ...(require('./roadmapProjectsData').additionalProjects || [])
];

module.exports = {
  roadmaps,
  projects
};
