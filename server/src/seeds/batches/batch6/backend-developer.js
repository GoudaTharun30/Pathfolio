module.exports = {
  slug: 'backend-developer',
  title: 'Backend Developer',
  category: 'Software Development',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Architect scalable, secure server-side APIs, relational and NoSQL databases, authentication/RBAC, Redis caching, message queues, and containerized deployments.',
  requiredSkills: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'JWT & Auth', 'Redis', 'Docker'],
  tags: ['software', 'backend', 'databases', 'apis'],
  version: 2,
  careerInfo: {
    jobRoles: ['Backend Engineer', 'Node.js / API Developer', 'Platform Backend Engineer', 'Systems Engineer'],
    certifications: [
      'MongoDB Associate Developer',
      'PostgreSQL / SQL Foundations Certification',
      'AWS Certified Developer - Associate'
    ],
    typicalEmployers: [
      'Product & FinTech Companies (Razorpay, PhonePe, Flipkart, Swiggy, Zoho, Cred)',
      'Enterprise SaaS & Cloud Firms (Freshworks, Postman, Atlassian, Microsoft)',
      'Digital Consultancies & Startups'
    ],
    entryRoute: 'Master HTTP/REST contracts, SQL indexing & transactions, auth security (JWT/sessions/RBAC), Redis caching, and Docker; build 2–3 tested, containerized backend services.',
    futureOutlook: 'Every mobile/web/AI product relies on resilient, observable, low-latency APIs and clean database schemas.'
  },
  levels: [
    {
      level: 1,
      title: 'OS, Terminal & Web Protocol Foundations',
      description: 'Linux CLI, process management, TCP/IP, HTTP lifecycle, and DNS',
      topics: [
        {
          id: 'be-linux-terminal',
          title: 'Linux Fundamentals, Shell & Process Management',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Manage Linux permissions, environment variables, systemd services, ports/sockets (ss/lsof), and log inspection (grep/awk/tail).',
          whyItMatters: 'Backend services run on Linux containers and VMs; debugging port conflicts, OOM kills, and permissions requires CLI fluency.',
          prerequisites: [],
          skills: ['Linux CLI', 'Process Management', 'Permissions'],
          concepts: ['Users, groups & chmod/chown', 'Signals (SIGTERM vs SIGKILL)', 'ss, ps, df & journalctl'],
          resources: [{ title: 'Linux Command Line Basics (Ubuntu)', type: 'documentation', url: 'https://ubuntu.com/tutorials' }],
          practiceIdeas: ['Inspect active Node processes, open TCP ports, and memory usage on Linux/WSL using ps and ss']
        },
        {
          id: 'be-networking-http',
          title: 'HTTP/HTTPS, TCP/IP, DNS & Status Codes',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Understand TCP connections, TLS termination, HTTP/1.1 keep-alive vs HTTP/2, idempotent methods, and proper 2xx/4xx/5xx status codes.',
          whyItMatters: 'Returning 200 OK for errors or ignoring connection pooling breaks clients and load balancers.',
          prerequisites: [],
          skills: ['HTTP / HTTPS', 'TCP/IP', 'Status Codes'],
          concepts: ['Idempotency (GET/PUT/DELETE vs POST)', '2xx/4xx/5xx semantic status codes', 'Keep-alive & connection pools'],
          resources: [{ title: 'MDN HTTP Overview', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' }],
          practiceIdeas: ['Trace an API call with curl -v inspecting TLS handshake, request headers, and response status']
        }
      ]
    },
    {
      level: 2,
      title: 'Node.js Runtime & Express Architecture',
      description: 'Event loop, async I/O, Express middleware, validation, and REST design',
      topics: [
        {
          id: 'be-node-runtime',
          title: 'Node.js Event Loop, Async I/O & Module Architecture',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Master the libuv event loop, non-blocking async/await I/O, why CPU-bound loops block all users, and clean layered service architecture.',
          whyItMatters: 'Blocking the single Node.js event loop with sync crypto or giant JSON parsing stalls every concurrent user.',
          prerequisites: ['be-linux-terminal'],
          skills: ['Node.js', 'Event Loop', 'Async I/O'],
          concepts: ['Event loop phases & libuv threadpool', 'Blocking vs non-blocking I/O', 'Graceful shutdown on SIGTERM'],
          resources: [{ title: 'Node.js Official Docs', type: 'documentation', url: 'https://nodejs.org/en/docs' }],
          practiceIdeas: ['Demonstrate event-loop blocking with a sync loop vs worker_threads / async chunking']
        },
        {
          id: 'be-node-streams',
          title: 'Node.js Streams, Buffers & File Handling',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Process large CSV/JSON/media uploads using Readable/Writable/Transform streams and pipeline() with backpressure instead of buffering in RAM.',
          whyItMatters: 'Reading a 500 MB file with fs.readFileSync crashes containers with Out-Of-Memory errors.',
          prerequisites: ['be-node-runtime'],
          skills: ['Node.js Streams', 'Backpressure', 'Buffers'],
          concepts: ['Readable/Writable/Transform streams', 'stream.pipeline & backpressure', 'Multipart upload size limits'],
          resources: [{ title: 'Node.js Stream Docs', type: 'documentation', url: 'https://nodejs.org/api/stream.html' }],
          practiceIdeas: ['Stream-parse a 100k-row CSV file into transformed NDJSON using stream.pipeline with <50 MB RAM']
        },
        {
          id: 'be-express-routing',
          title: 'Express.js Routing, Middleware & Error Handling',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Structure controllers, services, middleware chains, request schema validation (Zod/Joi), and centralized error-handling middleware.',
          whyItMatters: 'Consistent validation and centralized error handling prevent stack-trace leaks and unhandled rejections.',
          prerequisites: ['be-node-runtime', 'be-networking-http'],
          skills: ['Express.js', 'Middleware', 'Input Validation'],
          concepts: ['Controller -> Service -> Repository layers', 'Zod/Joi payload validation', 'Centralized 4-arg error middleware'],
          resources: [{ title: 'Express.js Official Guide', type: 'documentation', url: 'https://expressjs.com/' }],
          practiceIdeas: ['Refactor a fat Express route file into validated controller + service layers with centralized error handler']
        },
        {
          id: 'be-rest-design',
          title: 'REST API Design, Pagination, Filtering & Rate Limiting',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Design resource-oriented REST endpoints, cursor vs offset pagination, idempotency keys, OpenAPI specs, and sliding-window rate limiting.',
          whyItMatters: 'Well-designed API contracts scale cleanly without breaking mobile or frontend clients.',
          prerequisites: ['be-express-routing'],
          skills: ['REST Design', 'Pagination', 'Rate Limiting'],
          concepts: ['Cursor vs offset pagination', 'Idempotency-Key for payments/writes', 'API versioning & OpenAPI'],
          resources: [{ title: 'OpenAPI Specification', type: 'documentation', url: 'https://swagger.io/specification/' }],
          practiceIdeas: ['Implement cursor-based pagination and an idempotency-key middleware on a POST /orders endpoint']
        }
      ]
    },
    {
      level: 3,
      title: 'Databases, Indexing & Data Modeling',
      description: 'PostgreSQL ACID transactions, MongoDB aggregations, and ORM tradeoffs',
      topics: [
        {
          id: 'be-sql-postgres',
          title: 'Relational Databases & PostgreSQL (Joins, Indexes, ACID)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Design normalized schemas, B-tree/composite indexes, EXPLAIN ANALYZE query plans, and ACID transactions with row-level locking.',
          whyItMatters: 'Missing indexes and race conditions in read-then-write updates cause slow queries and double-spending bugs.',
          prerequisites: ['be-rest-design'],
          skills: ['PostgreSQL', 'SQL Indexing', 'ACID Transactions'],
          concepts: ['B-tree composite index column order', 'EXPLAIN ANALYZE seq vs index scan', 'BEGIN/COMMIT & SELECT FOR UPDATE'],
          resources: [{ title: 'PostgreSQL Official Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Benchmark a 100k-row query before and after adding a composite index using EXPLAIN ANALYZE']
        },
        {
          id: 'be-nosql-mongodb',
          title: 'NoSQL Modeling & MongoDB Aggregation Pipelines',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Choose embedding vs referencing, design compound indexes, and write $match/$group/$lookup aggregation pipelines cleanly.',
          whyItMatters: 'Unbounded embedded arrays hit MongoDB’s 16MB document limit and degrade write performance.',
          prerequisites: ['be-rest-design'],
          skills: ['MongoDB', 'Schema Design', 'Aggregation Pipeline'],
          concepts: ['Embed vs reference rules', 'Compound index ESR rule', 'Aggregation $match/$group/$project'],
          resources: [{ title: 'MongoDB Manual', type: 'documentation', url: 'https://www.mongodb.com/docs/manual/' }],
          practiceIdeas: ['Write a MongoDB aggregation pipeline computing monthly revenue and top-5 products per category']
        },
        {
          id: 'be-orms',
          title: 'ORMs/ODMs (Prisma / Mongoose) & N+1 Query Prevention',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Use Prisma/Mongoose migrations and typed queries while avoiding N+1 query loops and over-fetching.',
          whyItMatters: 'ORMs make CRUD fast to write, but hidden N+1 loops inside map() silently kill database CPU.',
          prerequisites: ['be-sql-postgres', 'be-nosql-mongodb'],
          skills: ['Prisma / Mongoose', 'Migrations', 'N+1 Prevention'],
          concepts: ['Schema migrations & rollbacks', 'N+1 query detection & eager joins', 'Lean/projected read queries'],
          resources: [{ title: 'Prisma Documentation', type: 'documentation', url: 'https://www.prisma.io/docs' }],
          practiceIdeas: ['Log SQL queries on an endpoint and eliminate an N+1 loop using a single JOIN or IN batch query']
        }
      ]
    },
    {
      level: 4,
      title: 'Authentication, Security & Authorization',
      description: 'Password hashing, JWT rotation, OAuth2, RBAC, and OWASP API security',
      topics: [
        {
          id: 'be-auth-jwt',
          title: 'Authentication: Bcrypt/Argon2, JWT Rotation & Sessions',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Hash passwords with bcrypt/argon2, implement short-lived JWT access tokens + HttpOnly refresh-token rotation, and OAuth2/OIDC basics.',
          whyItMatters: 'Long-lived non-revocable JWTs in localStorage cannot be invalidated after account compromise.',
          prerequisites: ['be-express-routing', 'be-sql-postgres'],
          skills: ['JWT & Sessions', 'Bcrypt / Argon2', 'OAuth2'],
          concepts: ['Salted bcrypt/argon2 work factors', 'Access + HttpOnly refresh token rotation', 'Token revocation & logout'],
          resources: [{ title: 'OWASP Authentication Cheat Sheet', type: 'documentation', url: 'https://cheatsheetseries.owasp.org/' }],
          practiceIdeas: ['Implement signup/login/refresh/logout with HttpOnly refresh cookies and token-reuse detection']
        },
        {
          id: 'be-rbac-security',
          title: 'RBAC Authorization, Ownership Checks & API Hardening',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Enforce role-based and resource-ownership authorization (preventing IDOR), Helmet headers, CORS allowlists, and NoSQL/SQL injection protection.',
          whyItMatters: 'Authentication proves who you are; authorization ensures you cannot read/modify another user’s records.',
          prerequisites: ['be-auth-jwt'],
          skills: ['RBAC', 'IDOR Prevention', 'OWASP API Security'],
          concepts: ['Resource ownership middleware (IDOR fix)', 'Parameterized queries & sanitization', 'Helmet, strict CORS & rate limits'],
          resources: [{ title: 'OWASP API Security Top 10', type: 'documentation', url: 'https://owasp.org/' }],
          practiceIdeas: ['Write automated negative tests proving User A receives 403/404 when accessing User B’s resources']
        }
      ]
    },
    {
      level: 5,
      title: 'Caching & Asynchronous Background Jobs',
      description: 'Redis caching patterns, distributed rate limits, and message queues',
      topics: [
        {
          id: 'be-redis-caching',
          title: 'Redis Caching Strategies, TTL & Rate Limiting',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Implement cache-aside reads, explicit invalidation on writes, TTL jitter to avoid cache stampedes, and Redis-backed rate limiters.',
          whyItMatters: 'Caching hot read paths cuts database load by 80%+ and drops p95 latency from 80ms to 3ms.',
          prerequisites: ['be-sql-postgres', 'be-rest-design'],
          skills: ['Redis', 'Cache-Aside', 'Distributed Rate Limiting'],
          concepts: ['Cache-aside & write-invalidation', 'Cache stampede & TTL jitter', 'Sliding-window Redis rate limiter'],
          resources: [{ title: 'Redis Official Documentation', type: 'documentation', url: 'https://redis.io/docs/latest/' }],
          practiceIdeas: ['Add Redis cache-aside with write-invalidation to a catalog API and benchmark p95 latency']
        },
        {
          id: 'be-message-queues',
          title: 'Message Queues & Background Workers (BullMQ / RabbitMQ)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Offload slow emails, PDF exports, and webhook retries to persistent queues with exponential backoff, concurrency limits, and dead-letter queues.',
          whyItMatters: 'HTTP requests should return in <200ms; slow tasks belong in idempotent background workers.',
          prerequisites: ['be-redis-caching'],
          skills: ['BullMQ / RabbitMQ', 'Async Workers', 'Dead-Letter Queues'],
          concepts: ['Producer/Consumer & job retries', 'Idempotent job handlers', 'Dead-letter queue (DLQ) inspection'],
          resources: [{ title: 'BullMQ Documentation', type: 'documentation', url: 'https://docs.bullmq.io/' }],
          practiceIdeas: ['Build an async PDF/email job queue with 3 exponential retries and a DLQ handler']
        }
      ]
    },
    {
      level: 6,
      title: 'Testing, Observability & Reliability',
      description: 'Unit/integration testing with Supertest, structured logging, and metrics',
      topics: [
        {
          id: 'be-testing-supertest',
          title: 'API Integration Testing, Mocking & DB Isolation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Write fast unit tests for business logic and Supertest/Testcontainers integration tests against isolated test databases.',
          whyItMatters: 'Untested auth, billing, and edge-case routes break silently on every refactor.',
          prerequisites: ['be-rbac-security'],
          skills: ['Supertest', 'Integration Testing', 'Test Isolation'],
          concepts: ['Isolated test DB per suite', 'Testing 400/401/403/404/409 paths', 'Mocking external webhooks'],
          resources: [{ title: 'Node.js Test Runner / Jest Docs', type: 'documentation', url: 'https://jestjs.io/' }],
          practiceIdeas: ['Write 20 Supertest integration tests covering auth, RBAC, validation, and transaction rollback']
        },
        {
          id: 'be-observability',
          title: 'Structured Logging, Metrics & Request Tracing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Instrument Express APIs with Pino JSON logs, correlation request IDs, Prometheus latency histograms, and /healthz readiness checks.',
          whyItMatters: 'Without structured correlation logs and p95 latency metrics, debugging production slowdowns is guesswork.',
          prerequisites: ['be-express-routing'],
          skills: ['Structured Logging', 'Prometheus Metrics', 'Healthchecks'],
          concepts: ['Pino JSON logs & request IDs', 'RED metrics (Rate, Errors, Duration)', '/healthz vs /readyz endpoints'],
          resources: [{ title: 'Prometheus Node.js Client', type: 'documentation', url: 'https://prometheus.io/docs/introduction/overview/' }],
          practiceIdeas: ['Add Pino correlation-ID middleware and a /metrics Prometheus endpoint to an Express app']
        }
      ]
    },
    {
      level: 7,
      title: 'Containers, CI/CD & Production Deployment',
      description: 'Multi-stage Dockerfiles, Compose, healthchecks, and zero-downtime CI/CD',
      topics: [
        {
          id: 'be-docker-containers',
          title: 'Docker Containers, Compose & Multi-Stage Builds',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Package Node/Express services in minimal non-root Docker images with healthchecks and orchestrate Postgres + Redis locally via Docker Compose.',
          whyItMatters: '"Works on my machine" disappears when dev, CI, and prod run identical containers.',
          prerequisites: ['be-linux-terminal', 'be-redis-caching'],
          skills: ['Docker', 'Docker Compose', 'Container Hardening'],
          concepts: ['Multi-stage builds & .dockerignore', 'Non-root USER & HEALTHCHECK', 'Compose service health dependencies'],
          resources: [{ title: 'Docker Official Docs', type: 'documentation', url: 'https://docs.docker.com/' }],
          practiceIdeas: ['Containerize an Express + Postgres + Redis stack with Docker Compose and healthchecks']
        },
        {
          id: 'be-deployment-cicd',
          title: 'CI/CD Pipelines, Structured Logging & Production Readiness',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Configure GitHub Actions lint/test/build pipelines, structured JSON logging (request IDs), /healthz readiness endpoints, and graceful shutdown.',
          whyItMatters: 'Zero-downtime deploys require readiness probes and draining in-flight HTTP/DB connections on SIGTERM.',
          prerequisites: ['be-testing-supertest', 'be-docker-containers'],
          skills: ['GitHub Actions', 'Structured Logging', 'Graceful Shutdown'],
          concepts: ['Request correlation IDs & Pino JSON logs', '/healthz vs /readyz probes', 'SIGTERM connection draining'],
          resources: [{ title: 'GitHub Actions Documentation', type: 'documentation', url: 'https://docs.github.com/en/actions' }],
          practiceIdeas: ['Add Pino correlation-ID logging, /healthz DB check, and graceful SIGTERM shutdown to an Express app']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Validated REST Notes & Task API with Centralized Error Handling',
      difficulty: 'easy',
      description: 'Build a clean layered Express REST API with Zod schema validation, cursor pagination, centralized error middleware, and Supertest integration tests.',
      whyBuildIt: 'Establishes clean backend layering, input validation, and error-contract discipline.',
      estimatedTime: '1 week',
      technologies: ['Node.js', 'Express', 'PostgreSQL / MongoDB', 'Zod', 'Supertest'],
      skillsLearned: ['REST Contracts', 'Input Validation', 'Layered Architecture'],
      features: ['Controller/Service/Repo separation', 'Zod request body/query validation', 'Cursor pagination & filtering', '15+ Supertest positive/negative tests'],
      developmentSteps: [
        'Scaffold Express app with Controller, Service, and Repository layers',
        'Add Zod validation middleware returning structured 400 field errors',
        'Implement cursor-based pagination and status/search query filters',
        'Create centralized error middleware hiding internal stack traces in production',
        'Write 15+ Supertest tests covering CRUD, invalid payloads, and 404s',
        'Document endpoints in an OpenAPI/README spec'
      ],
      relatedTopicIds: ['be-express-routing', 'be-rest-design', 'be-testing-supertest']
    },
    {
      title: 'Streaming CSV Bulk Importer & Report Exporter',
      difficulty: 'easy',
      description: 'Create a memory-bounded Node.js streaming pipeline that ingests 100k-row CSV uploads, validates rows via Transform streams, batch-upserts to DB, and streams NDJSON/CSV exports.',
      whyBuildIt: 'Proves Node.js Streams and backpressure mastery—rare among junior applicants.',
      estimatedTime: '1 week',
      technologies: ['Node.js Streams', 'Express', 'PostgreSQL', 'stream.pipeline'],
      skillsLearned: ['Node.js Streams', 'Backpressure Control', 'Batch DB Upserts'],
      features: ['Constant <50 MB RAM on 100k rows', 'Transform stream row validation', 'Batch 500-row parameterized DB upserts', 'Streaming download export'],
      developmentSteps: [
        'Generate a 100,000-row sample CSV dataset with intentional bad rows',
        'Build a Transform stream validating rows and routing bad rows to an error log',
        'Batch valid rows in chunks of 500 for parameterized bulk DB insert',
        'Wire stream.pipeline() with proper error cleanup on client abort',
        'Benchmark peak RSS memory usage vs naive readFileSync',
        'Add streaming CSV export endpoint'
      ],
      relatedTopicIds: ['be-node-runtime', 'be-node-streams', 'be-sql-postgres']
    },
    {
      title: 'Auth & RBAC Microservice with Refresh-Token Rotation',
      difficulty: 'medium',
      description: 'Build a security-hardened authentication service featuring bcrypt password hashing, short-lived JWT access tokens, HttpOnly refresh-token rotation with reuse detection, and RBAC.',
      whyBuildIt: 'Authentication and authorization security are tested in almost every backend interview.',
      estimatedTime: '2 weeks',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Bcrypt', 'Supertest'],
      skillsLearned: ['Token Rotation', 'RBAC & IDOR Defense', 'Security Testing'],
      features: ['Bcrypt salted hashing', '15-min JWT + HttpOnly refresh cookie', 'Refresh-token reuse revocation', 'Role & resource-ownership guards'],
      developmentSteps: [
        'Design users and refresh_tokens tables with token family IDs',
        'Implement signup/login with bcrypt cost >=10 and generic invalid-credential messages',
        'Issue short-lived JWT access token and HttpOnly/SameSite refresh cookie',
        'Detect stolen refresh-token reuse and revoke the entire token family',
        'Add RBAC + ownership middleware and Helmet/CORS/rate-limit protection',
        'Write Supertest tests verifying 401, 403 IDOR, and token-reuse revocation'
      ],
      relatedTopicIds: ['be-auth-jwt', 'be-rbac-security', 'be-testing-supertest']
    },
    {
      title: 'Transactional Order & Inventory API with Idempotency & Redis Cache',
      difficulty: 'medium',
      description: 'Develop a PostgreSQL order-processing API using ACID row-level locking (SELECT FOR UPDATE) to prevent overselling, Idempotency-Key deduplication, and Redis read caching.',
      whyBuildIt: 'Demonstrates concurrency control, SQL transactions, and caching under load.',
      estimatedTime: '2-3 weeks',
      technologies: ['Node.js', 'PostgreSQL', 'Redis', 'Docker Compose'],
      skillsLearned: ['ACID Row Locking', 'Idempotency Keys', 'Redis Cache-Aside'],
      features: ['Concurrent-safe inventory decrement', 'Idempotency-Key checkout guard', 'Redis cache-aside product catalog', 'EXPLAIN ANALYZE index tuning'],
      developmentSteps: [
        'Model products, orders, order_items, and idempotency_keys in PostgreSQL',
        'Wrap checkout in BEGIN/COMMIT using SELECT ... FOR UPDATE to prevent race overselling',
        'Implement Idempotency-Key middleware returning cached response on duplicate retries',
        'Add Redis cache-aside with TTL jitter for product catalog reads + invalidation on update',
        'Fire 20 concurrent checkout requests in a test script verifying zero negative stock',
        'Inspect EXPLAIN ANALYZE on order-history queries and add composite indexes'
      ],
      relatedTopicIds: ['be-sql-postgres', 'be-rest-design', 'be-redis-caching']
    },
    {
      title: 'Dockerized Async Webhook & Job-Queue Platform with Observability',
      difficulty: 'hard',
      description: 'Architect a containerized Express + Postgres + Redis + BullMQ system supporting async webhook delivery with exponential backoff, DLQ replay, Pino JSON logs, and CI/CD.',
      whyBuildIt: 'Showcases production backend engineering: async queues, observability, containers, and graceful shutdown.',
      estimatedTime: '3-4 weeks',
      technologies: ['Node.js', 'BullMQ', 'Redis', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
      skillsLearned: ['Message Queues', 'Dead-Letter Replay', 'Production Observability'],
      features: ['HMAC-signed outbound webhooks', 'BullMQ exponential retry & DLQ', 'Pino request-ID structured logging', 'Graceful SIGTERM & GitHub Actions CI'],
      developmentSteps: [
        'Package API, worker, Postgres, and Redis in Docker Compose with healthchecks',
        'Enqueue outbound webhook events via BullMQ with 5 exponential retries',
        'Sign webhook payloads with HMAC-SHA256 and move permanent failures to DLQ',
        'Add Pino structured JSON logging with per-request correlation IDs and /healthz endpoint',
        'Implement graceful SIGTERM draining for both HTTP server and BullMQ worker',
        'Configure GitHub Actions running lint, Supertest integration tests, and Docker build'
      ],
      relatedTopicIds: ['be-message-queues', 'be-docker-containers', 'be-deployment-cicd', 'be-testing-supertest']
    }
  ],
  interviewPreparation: [
    'Explain the Node.js Event Loop — what happens when you run synchronous CPU-heavy code inside an Express route?',
    'How do you prevent race conditions (overselling inventory) when 50 users buy the last item simultaneously?',
    'Compare SQL (PostgreSQL) vs NoSQL (MongoDB) — when is each the wrong tool?',
    'Explain how JWT refresh-token rotation works and how you detect a stolen refresh token.',
    'What is the N+1 query problem in ORMs, and how do you spot and fix it?',
    'Describe cache-aside vs write-through caching and how you prevent cache stampedes.',
    'Walk through how you design an idempotent payment/order POST endpoint.'
  ],
  recommendedResources: [
    { title: 'Node.js Official Documentation', type: 'documentation', url: 'https://nodejs.org/en/docs' },
    { title: 'PostgreSQL Official Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' },
    { title: 'Redis Official Documentation', type: 'documentation', url: 'https://redis.io/docs/latest/' },
    { title: 'OWASP API Security & Cheat Sheets', type: 'documentation', url: 'https://cheatsheetseries.owasp.org/' }
  ]
};
