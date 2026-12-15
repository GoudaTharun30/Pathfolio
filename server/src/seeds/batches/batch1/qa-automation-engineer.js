module.exports = {
  slug: 'qa-automation-engineer',
  title: 'QA & Test Automation Engineer (SDET)',
  category: 'Software Development',
  branches: ['CSE', 'IT', 'ECE', 'EEE'],
  description: 'Ensure software reliability at scale through test strategy, API contract testing, Playwright/Selenium E2E automation, performance testing, and CI/CD quality gates.',
  requiredSkills: [
    'Test Strategy & Pyramid',
    'JavaScript / Python / Java',
    'Playwright / Selenium',
    'API Testing (REST/Postman/Supertest)',
    'SQL & Data Verification',
    'Performance Testing (k6 / JMeter)',
    'CI/CD Quality Gates',
    'Accessibility & Security Testing'
  ],
  tags: ['software', 'testing', 'quality', 'automation'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'SDET (Software Development Engineer in Test)',
      'QA Automation Engineer',
      'Performance Test Engineer',
      'Quality Engineering Lead'
    ],
    certifications: [
      'ISTQB Certified Tester Foundation Level (CTFL)',
      'ISTQB Test Automation Engineer',
      'AWS Certified Developer / DevOps Foundations'
    ],
    typicalEmployers: [
      'Product & FinTech Companies (Razorpay, BrowserStack, Freshworks, Zoho)',
      'E-Commerce & SaaS Giants (Amazon, Flipkart, Atlassian, Microsoft)',
      'Quality Engineering Services (Thoughtworks, Infosys, Cognizant, Capgemini)'
    ],
    entryRoute: 'Strong programming fundamentals (JS/TS, Python, or Java), mastery of Playwright/Selenium + API automation, and a public GitHub repo showing an E2E + API + CI test framework.',
    futureOutlook: 'Manual-only QA is shrinking while SDETs who build fast, non-flaky CI test suites, API contract checks, and load tests are in high demand.'
  },
  levels: [
    {
      level: 1,
      title: 'Software Testing Foundations & Test Design',
      description: 'Test pyramid, boundary value analysis, bug reporting, and Git basics.',
      topics: [
        {
          id: 'qa-fundamentals',
          title: 'Test Strategy, Test Pyramid & Test Case Design',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Apply equivalence partitioning, boundary value analysis, state transition testing, and risk-based prioritization across unit, integration, and E2E layers.',
          whyItMatters: 'Good test design catches edge-case bugs with 10 tests instead of 200 redundant ones.',
          prerequisites: [],
          skills: ['Test Design', 'Test Pyramid', 'Bug Reporting'],
          concepts: ['Equivalence partitioning & boundary values', 'Unit vs integration vs E2E tradeoffs', 'Reproducible bug reports'],
          resources: [
            { title: 'ISTQB Syllabus & Resources', type: 'documentation', url: 'https://www.istqb.org/' }
          ],
          practiceIdeas: ['Write a 15-case boundary & negative test matrix for a UPI/payment checkout form']
        },
        {
          id: 'qa-code-git',
          title: 'Programming & Git Workflows for Test Automation',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Write clean TypeScript/Python/Java code using async/await, assertions, fixtures, and Git feature-branch workflows.',
          whyItMatters: 'Modern SDETs are software engineers who write maintainable, versioned test code.',
          prerequisites: [],
          skills: ['TypeScript / Python', 'Git', 'Assertions'],
          concepts: ['Async/await & promises', 'Test fixtures & setup/teardown', 'Git branching & PR reviews'],
          resources: [
            { title: 'MDN JavaScript Guide', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }
          ],
          practiceIdeas: ['Set up a Node/TypeScript project with ESLint and unit tests for a utility library']
        }
      ]
    },
    {
      level: 2,
      title: 'API, Contract & Database Testing',
      description: 'REST/GraphQL validation, schema checks, and SQL state verification.',
      topics: [
        {
          id: 'qa-api-testing',
          title: 'REST API & Schema Contract Testing',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Automate HTTP status, auth, pagination, idempotency, and JSON Schema assertions using Supertest/Pytest/REST Assured and Postman/Newman.',
          whyItMatters: 'API tests run 20x faster than browser tests and catch backend regressions before UI breaks.',
          prerequisites: ['qa-fundamentals', 'qa-code-git'],
          skills: ['API Testing', 'JSON Schema', 'Auth Testing'],
          concepts: ['Status codes & error contracts', 'Auth/RBAC negative tests', 'JSON Schema validation'],
          resources: [
            { title: 'Postman Learning Center', type: 'documentation', url: 'https://learning.postman.com/' }
          ],
          practiceIdeas: ['Automate 20 positive and negative API tests (401, 403, 404, 422) against a local Express API']
        },
        {
          id: 'qa-sql-verification',
          title: 'SQL & Backend Data Integrity Verification',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Write SQL joins and aggregations to verify database state after API/UI mutations and seed deterministic test data.',
          whyItMatters: 'A 200 OK response means nothing if the database wrote corrupt or duplicate rows.',
          prerequisites: ['qa-api-testing'],
          skills: ['SQL', 'Data Verification', 'Test Data Seeding'],
          concepts: ['Joins & aggregate checks', 'Transactional test isolation', 'Deterministic fixture seeding'],
          resources: [
            { title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' }
          ],
          practiceIdeas: ['Verify order totals and inventory decrements directly in SQL after an API checkout call']
        }
      ]
    },
    {
      level: 3,
      title: 'Browser E2E Automation & Anti-Flake Engineering',
      description: 'Playwright, Page Object Model, network mocking, and cross-browser testing.',
      topics: [
        {
          id: 'qa-playwright',
          title: 'Playwright & Modern Browser Automation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Write reliable E2E tests in Playwright using role/label locators, auto-waiting, trace viewer, and multi-tab/auth state reuse.',
          whyItMatters: 'Playwright is the industry leader for fast, deterministic cross-browser E2E automation.',
          prerequisites: ['qa-code-git'],
          skills: ['Playwright', 'E2E Automation', 'Locators'],
          concepts: ['Accessible role/text locators vs brittle XPath', 'Auto-waiting & web-first assertions', 'StorageState auth reuse'],
          resources: [
            { title: 'Playwright Official Docs', type: 'documentation', url: 'https://playwright.dev/docs/intro' }
          ],
          practiceIdeas: ['Automate a login -> search -> filter -> checkout flow in Playwright with trace-on-failure']
        },
        {
          id: 'qa-pom-antiflake',
          title: 'Page Object Model, Network Mocking & Anti-Flake Patterns',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Structure maintainable Page Objects, intercept/mock flaky third-party APIs, and eliminate arbitrary sleep() calls.',
          whyItMatters: 'Flaky test suites get ignored by developers; deterministic suites become trusted release gates.',
          prerequisites: ['qa-playwright', 'qa-api-testing'],
          skills: ['Page Object Model', 'Network Mocking', 'Flake Elimination'],
          concepts: ['Page Object & Fixture composition', 'Route interception & HAR replay', 'Deterministic waits vs sleep()'],
          resources: [
            { title: 'Playwright Best Practices', type: 'documentation', url: 'https://playwright.dev/docs/best-practices' }
          ],
          practiceIdeas: ['Refactor 5 raw Playwright scripts into typed Page Objects and mock a payment gateway webhook']
        },
        {
          id: 'qa-selenium',
          title: 'Selenium WebDriver & Legacy Grid Maintenance',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Understand WebDriver protocol, explicit waits, and maintaining existing Selenium Java/Python suites.',
          whyItMatters: 'Many large enterprise teams still run Selenium suites alongside newer Playwright projects.',
          prerequisites: ['qa-code-git'],
          skills: ['Selenium WebDriver', 'Explicit Waits', 'Cross-Browser'],
          concepts: ['WebDriver W3C protocol', 'WebDriverWait & ExpectedConditions', 'Selenium Grid'],
          resources: [
            { title: 'Selenium Official Docs', type: 'documentation', url: 'https://www.selenium.dev/documentation/' }
          ],
          practiceIdeas: ['Write a Selenium test using WebDriverWait without any time.sleep calls']
        }
      ]
    },
    {
      level: 4,
      title: 'Non-Functional Testing: Performance, A11y & Security',
      description: 'Load testing with k6, accessibility audits, and OWASP security checks.',
      topics: [
        {
          id: 'qa-performance',
          title: 'Load & Performance Testing with k6',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design smoke, load, stress, and soak tests in k6; analyze p95/p99 latency, throughput, and error-rate thresholds.',
          whyItMatters: 'Apps that pass functional tests often collapse under 500 concurrent users during flash sales.',
          prerequisites: ['qa-api-testing'],
          skills: ['k6', 'Load Testing', 'Latency Analysis'],
          concepts: ['Virtual users & ramp-up stages', 'p95/p99 latency & error thresholds', 'Bottleneck identification'],
          resources: [
            { title: 'Grafana k6 Documentation', type: 'documentation', url: 'https://grafana.com/docs/k6/latest/' }
          ],
          practiceIdeas: ['Run a k6 ramp-up load test against a local Express API and enforce p95 < 250ms threshold']
        },
        {
          id: 'qa-a11y-security',
          title: 'Accessibility (WCAG) & Basic Security Testing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Automate WCAG 2.1 AA checks with axe-core in Playwright and test for XSS, IDOR, and broken access control.',
          whyItMatters: 'Accessibility compliance and basic OWASP checks are increasingly mandatory in enterprise QA.',
          prerequisites: ['qa-playwright', 'qa-api-testing'],
          skills: ['Accessibility Testing', 'axe-core', 'OWASP Basics'],
          concepts: ['WCAG 2.1 AA automated vs manual checks', 'IDOR & privilege escalation tests', 'XSS input sanitization checks'],
          resources: [
            { title: 'Playwright Accessibility Testing', type: 'documentation', url: 'https://playwright.dev/docs/accessibility-testing' }
          ],
          practiceIdeas: ['Integrate axe-core into a Playwright suite and fail the build on critical a11y violations']
        }
      ]
    },
    {
      level: 5,
      title: 'CI/CD Quality Gates & Reporting',
      description: 'Parallel execution, Dockerized test grids, and release sign-off metrics.',
      topics: [
        {
          id: 'qa-cicd',
          title: 'CI/CD Test Pipelines, Sharding & Quality Gates',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Run unit, API, and sharded Playwright suites in GitHub Actions with Docker, HTML/Allure reports, and failure artifacts.',
          whyItMatters: 'Automation only delivers value when it runs automatically on every pull request.',
          prerequisites: ['qa-pom-antiflake', 'qa-performance'],
          skills: ['GitHub Actions', 'Docker', 'Test Reporting'],
          concepts: ['Test sharding & parallel workers', 'Artifact uploads (traces, screenshots)', 'PR merge quality gates'],
          resources: [
            { title: 'Playwright CI Docs', type: 'documentation', url: 'https://playwright.dev/docs/ci' }
          ],
          practiceIdeas: ['Configure GitHub Actions to run sharded Playwright tests and upload trace artifacts on failure']
        },
        {
          id: 'qa-metrics',
          title: 'Test Metrics, Shift-Left Culture & Release Readiness',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 8,
          description: 'Track meaningful quality signals—flake rate, escaped defects, PR feedback time—without gaming vanity coverage numbers.',
          whyItMatters: 'Senior SDETs influence engineering velocity and release confidence across teams.',
          prerequisites: ['qa-cicd'],
          skills: ['Quality Metrics', 'Shift-Left Testing', 'Release Governance'],
          concepts: ['Flake rate & MTTR', 'Escaped defect analysis', 'Risk-based release sign-off'],
          resources: [
            { title: 'Playwright Test Retries & Sharding', type: 'documentation', url: 'https://playwright.dev/docs/test-retries' }
          ],
          practiceIdeas: ['Draft a 1-page release quality checklist covering functional, API, load, and rollback checks']
        }
      ]
    },
    {
      level: 6,
      title: 'Specialized Automation: Mobile, Visual & Contract',
      description: 'Consumer-driven contract testing, visual regression, and mobile test automation.',
      topics: [
        {
          id: 'qa-visual-regression',
          title: 'Visual Regression & Component Testing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Catch unintended CSS/layout shifts across viewports using Playwright screenshot comparisons and masked dynamic regions.',
          whyItMatters: 'Functional tests pass even when a button overlaps text or breaks on mobile screens.',
          prerequisites: ['qa-playwright'],
          skills: ['Visual Regression', 'Responsive Testing', 'Snapshot Diffing'],
          concepts: ['Pixel-diff thresholds & masking', 'Desktop vs mobile viewport baselines', 'Cross-OS font rendering differences'],
          resources: [
            { title: 'Playwright Visual Comparisons', type: 'documentation', url: 'https://playwright.dev/docs/test-snapshots' }
          ],
          practiceIdeas: ['Add desktop and mobile visual regression snapshots for a landing page with masked timestamps']
        },
        {
          id: 'qa-contract-testing',
          title: 'Consumer-Driven Contract Testing (Pact / OpenAPI)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Verify microservice producer/consumer compatibility without spinning up fragile end-to-end staging environments.',
          whyItMatters: 'Contract tests catch breaking API field renames in seconds before services are deployed together.',
          prerequisites: ['qa-api-testing'],
          skills: ['Contract Testing', 'OpenAPI', 'Microservices QA'],
          concepts: ['Consumer expectations vs provider verification', 'OpenAPI schema diffing', 'Breaking vs non-breaking changes'],
          resources: [
            { title: 'Pact Contract Testing Docs', type: 'documentation', url: 'https://docs.pact.io/' }
          ],
          practiceIdeas: ['Validate an Express API against an OpenAPI 3.0 spec in CI to catch undocumented response fields']
        },
        {
          id: 'qa-mobile-automation',
          title: 'Mobile App Automation Basics (Appium / Maestro)',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Automate native Android/iOS flows using accessibility IDs, emulator/simulator setups, and Maestro YAML flows.',
          whyItMatters: 'Many product companies expect SDETs to cover both web and mobile release gates.',
          prerequisites: ['qa-pom-antiflake'],
          skills: ['Appium', 'Maestro', 'Mobile QA'],
          concepts: ['Accessibility IDs vs fragile coordinates', 'Android emulator CI setup', 'Permission & deep-link handling'],
          resources: [
            { title: 'Appium Documentation', type: 'documentation', url: 'https://appium.io/docs/en/latest/' }
          ],
          practiceIdeas: ['Write a 5-step Maestro/Appium smoke test for an Android APK login and list screen']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Automated REST API & RBAC Contract Test Suite',
      difficulty: 'easy',
      description: 'Build a comprehensive API test suite covering auth, role-based access control, pagination, and JSON schema validation against a multi-endpoint Node/Express backend.',
      whyBuildIt: 'Proves strong backend QA skills: testing status codes, authorization boundaries, and payload contracts.',
      estimatedTime: '1 week',
      technologies: ['Node.js', 'Playwright APIRequest / Supertest', 'AJV JSON Schema'],
      skillsLearned: ['API Automation', 'Schema Validation', 'Negative Security Testing'],
      features: ['30+ positive & negative API tests', 'RBAC privilege escalation checks', 'JSON Schema contract assertions', 'HTML test report'],
      developmentSteps: [
        'Catalog all API endpoints, HTTP methods, and expected status codes',
        'Set up isolated test user fixtures for standard and admin roles',
        'Write AJV/Zod JSON schema validators for every response payload',
        'Implement negative tests for 400, 401, 403 IDOR, and 404 edge cases',
        'Verify idempotency and pagination boundary conditions',
        'Configure npm script to run the full API suite in under 15 seconds'
      ],
      relatedTopicIds: ['qa-fundamentals', 'qa-api-testing']
    },
    {
      title: 'Cross-Browser Playwright E2E Suite with Page Object Model',
      difficulty: 'easy',
      description: 'Automate an e-commerce or job-portal web app using Playwright, clean Page Object Model classes, reusable auth state, and trace-on-failure debugging.',
      whyBuildIt: 'Demonstrates clean, non-flaky E2E architecture using accessible locators instead of brittle CSS/XPath.',
      estimatedTime: '1-2 weeks',
      technologies: ['TypeScript', 'Playwright', 'Page Object Model'],
      skillsLearned: ['Playwright', 'POM Architecture', 'Accessible Locators'],
      features: ['Typed Page Object classes', 'Global setup auth StorageState', 'Chromium & Firefox matrix', 'Trace & screenshot artifacts on failure'],
      developmentSteps: [
        'Initialize a TypeScript Playwright project with Chromium and Firefox projects',
        'Create a global auth setup saving StorageState to skip login UI per test',
        'Build Page Object classes using getByRole and getByLabel locators',
        'Write E2E tests for search, filtering, form validation, and CRUD updates',
        'Enable trace: retain-on-failure and verify zero hardcoded waitForTimeout calls',
        'Run the suite headless 5 times consecutively to verify 0% flake rate'
      ],
      relatedTopicIds: ['qa-playwright', 'qa-pom-antiflake']
    },
    {
      title: 'Full-Stack Quality Gate with Network Mocking & Accessibility Audits',
      difficulty: 'medium',
      description: 'Extend a Playwright suite with deterministic network route mocking for third-party APIs, automated WCAG 2.1 AA checks via axe-core, and GitHub Actions sharding.',
      whyBuildIt: 'Shows how modern SDETs test third-party failures and accessibility automatically in CI.',
      estimatedTime: '2 weeks',
      technologies: ['Playwright', 'axe-core', 'GitHub Actions', 'TypeScript'],
      skillsLearned: ['Network Interception', 'Accessibility Automation', 'CI Sharding'],
      features: ['500/timeout third-party API fault injection', 'WCAG 2.1 AA axe-core assertions', '2-shard parallel GitHub Actions CI', 'PR summary report'],
      developmentSteps: [
        'Identify external API dependencies and create deterministic mock JSON fixtures',
        'Use page.route() to simulate 500 errors and slow responses to test UI error states',
        'Integrate @axe-core/playwright across key pages and fail on serious/critical issues',
        'Configure Playwright sharding (--shard=1/2, 2/2) in GitHub Actions',
        'Upload merged HTML report and trace zip artifacts on CI failure',
        'Document flake-prevention rules in CONTRIBUTING.md'
      ],
      relatedTopicIds: ['qa-pom-antiflake', 'qa-a11y-security', 'qa-cicd']
    },
    {
      title: 'API Load, Stress & Spike Benchmark Suite with k6',
      difficulty: 'medium',
      description: 'Create a k6 performance testing suite simulating realistic browse, login, and write traffic with automated p95 latency and error-rate SLA thresholds.',
      whyBuildIt: 'Differentiates you from functional-only QA candidates by proving performance engineering skills.',
      estimatedTime: '2 weeks',
      technologies: ['k6', 'JavaScript', 'Docker', 'Express / Postgres'],
      skillsLearned: ['Load Modeling', 'Latency Percentiles', 'Bottleneck Analysis'],
      features: ['Smoke, average-load, and spike scenarios', 'Weighted user journey mix', 'p95 < 300ms & < 1% error thresholds', 'Before/after optimization report'],
      developmentSteps: [
        'Define realistic user arrival rates and read/write endpoint weights',
        'Write modular k6 scripts with shared auth token setup and custom Trend metrics',
        'Configure strict thresholds (http_req_duration p(95)<300, http_req_failed rate<0.01)',
        'Run baseline load test and identify the slowest endpoint or DB query',
        'Apply a fix (e.g., DB index or caching) and re-run to measure improvement',
        'Publish a benchmark summary comparing p50/p95/p99 and RPS'
      ],
      relatedTopicIds: ['qa-performance', 'qa-sql-verification']
    },
    {
      title: 'Unified SDET Framework (UI + API + Load + DB Verification in Docker)',
      difficulty: 'hard',
      description: 'Architect a containerized, multi-layer test harness that spins up an app + database in Docker Compose, seeds data, runs API + Playwright + k6 gates, and posts a quality summary.',
      whyBuildIt: 'A flagship SDET portfolio project proving end-to-end ownership of release quality.',
      estimatedTime: '3-4 weeks',
      technologies: ['Playwright', 'k6', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
      skillsLearned: ['Containerized Test Environments', 'Multi-Layer Quality Gates', 'DB State Assertions'],
      features: ['Ephemeral Docker Compose app + DB stack', 'Automated SQL seeding & state verification', 'Chained API -> E2E -> k6 smoke pipeline', 'Unified JSON/HTML release scorecard'],
      developmentSteps: [
        'Create a Docker Compose test environment with healthchecks for app and database',
        'Write a pre-test seed script populating deterministic SQL fixtures',
        'Run API contract tests and assert resulting database rows via SQL client',
        'Execute sharded Playwright E2E critical-path journeys against the live stack',
        'Run a 60-second k6 smoke load test verifying latency SLAs',
        'Aggregate pass/fail, coverage, and p95 metrics into a single CI release gate'
      ],
      relatedTopicIds: ['qa-api-testing', 'qa-sql-verification', 'qa-playwright', 'qa-performance', 'qa-cicd']
    }
  ],
  interviewPreparation: [
    'Explain the Testing Pyramid and why over-investing in E2E tests slows down engineering teams.',
    'How do you eliminate flakiness in Playwright or Selenium tests without using sleep()?',
    'Design a test matrix for a payment checkout API covering idempotency, timeouts, and RBAC.',
    'Explain p50, p95, and p99 latency in load testing — why is average latency misleading?',
    'How do you test a feature that depends on a flaky third-party payment or SMS gateway?',
    'What is the difference between verification, validation, and contract testing?',
    'Walk through how you would debug a test that passes locally 100% of the time but fails in CI.'
  ],
  recommendedResources: [
    { title: 'Playwright Official Documentation', type: 'documentation', url: 'https://playwright.dev/docs/intro' },
    { title: 'Grafana k6 Load Testing Docs', type: 'documentation', url: 'https://grafana.com/docs/k6/latest/' },
    { title: 'Selenium Official Documentation', type: 'documentation', url: 'https://www.selenium.dev/documentation/' },
    { title: 'Postman Learning Center', type: 'documentation', url: 'https://learning.postman.com/' }
  ]
};
