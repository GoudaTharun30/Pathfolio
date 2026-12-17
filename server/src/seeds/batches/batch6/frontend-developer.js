module.exports = {
  slug: 'frontend-developer',
  title: 'Frontend Developer',
  category: 'Software Development',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Build responsive, accessible, high-performance web applications and user interfaces using HTML5, CSS3, JavaScript, React, TypeScript, TailwindCSS, and Next.js.',
  requiredSkills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'TypeScript', 'TailwindCSS', 'Git', 'REST APIs'],
  tags: ['software', 'creative', 'web', 'ui'],
  version: 2,
  careerInfo: {
    jobRoles: ['Frontend Developer', 'React / Next.js Engineer', 'UI Engineer', 'Web Performance Engineer'],
    certifications: [
      'Meta Front-End Developer Professional Certificate',
      'W3C / WAI Web Accessibility Foundations',
      'freeCodeCamp Responsive Web Design & JS Algorithms'
    ],
    typicalEmployers: [
      'Product & SaaS Companies (Razorpay, Swiggy, Zomato, Freshworks, Postman, Atlassian)',
      'Global Tech & E-Commerce (Flipkart, Amazon, Microsoft, Adobe)',
      'Digital Agencies & Startups'
    ],
    entryRoute: 'Master semantic HTML, CSS Grid/Flexbox, vanilla JS DOM/async, and React + TypeScript; deploy 2–3 responsive, accessible, API-driven apps with Lighthouse scores >90.',
    futureOutlook: 'Strong demand for frontend engineers who understand Core Web Vitals, WCAG accessibility, TypeScript, and server/client rendering boundaries.'
  },
  levels: [
    {
      level: 1,
      title: 'Internet & Web Fundamentals',
      description: 'How the web works, networking basics, HTTP/HTTPS, DNS, and browser rendering engines',
      topics: [
        {
          id: 'fe-internet',
          title: 'How the Internet Works & HTTP/HTTPS',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 6,
          description: 'Understand DNS resolution, TCP/TLS handshakes, HTTP/1.1 vs HTTP/2/3, status codes, caching headers, and CORS.',
          whyItMatters: 'Every frontend API call and asset load depends on HTTP caching, TLS, and CORS headers.',
          prerequisites: [],
          skills: ['HTTP / HTTPS', 'DNS', 'CORS'],
          concepts: ['DNS lookup & CDN edge caching', 'HTTP methods, status codes & Cache-Control', 'CORS preflight OPTIONS'],
          resources: [{ title: 'MDN HTTP Overview', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' }],
          practiceIdeas: ['Inspect a live page load in Chrome DevTools Network tab to trace DNS, TLS, TTFB, and Cache-Control']
        },
        {
          id: 'fe-browsers',
          title: 'Browsers, DOM & Rendering Engine',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 6,
          description: 'Learn how browsers parse HTML/CSS into DOM and CSSOM, construct the render tree, and execute layout, paint, and compositing.',
          whyItMatters: 'Knowing what triggers layout thrashing vs GPU-only composite transforms is the key to 60fps UIs.',
          prerequisites: [],
          skills: ['Browser Rendering', 'DOM / CSSOM', 'DevTools'],
          concepts: ['Critical rendering path', 'Reflow (layout) vs repaint vs composite', 'defer vs async script loading'],
          resources: [{ title: 'web.dev Rendering Performance', type: 'documentation', url: 'https://web.dev/' }],
          practiceIdeas: ['Record a Performance trace in Chrome DevTools comparing animating top/left vs transform']
        }
      ]
    },
    {
      level: 2,
      title: 'HTML5 & Accessible Web Semantics',
      description: 'Semantic markup, forms, validations, SEO, and WCAG/ARIA accessibility standards',
      topics: [
        {
          id: 'fe-html-semantics',
          title: 'Semantic HTML5 & Document Structure',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Use landmark elements (<header>, <nav>, <main>, <article>, <footer>), heading hierarchy, and SEO meta tags.',
          whyItMatters: 'Semantic HTML gives screen readers, keyboard users, and search engines free structure without extra JS.',
          prerequisites: ['fe-internet'],
          skills: ['HTML5', 'Semantic Markup', 'SEO Basics'],
          concepts: ['Landmark regions & heading outline', 'Native <button> vs clickable <div>', 'OpenGraph & meta tags'],
          resources: [{ title: 'MDN HTML Guide', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' }],
          practiceIdeas: ['Audit a multi-section landing page with keyboard-only Tab navigation and fix landmark order']
        },
        {
          id: 'fe-html-forms',
          title: 'Forms, Validations & Web Accessibility (WCAG / ARIA)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Build accessible forms with explicit <label>, constraint validation, ARIA live regions, focus management, and WCAG contrast ratios.',
          whyItMatters: 'Forms are where users sign up, pay, and interact—inaccessible forms lock out keyboard and assistive-tech users.',
          prerequisites: ['fe-html-semantics'],
          skills: ['HTML Forms', 'WCAG / ARIA', 'Accessibility'],
          concepts: ['Explicit label/for & aria-describedby', 'Native constraint validation', 'WCAG 2.1 AA contrast & focus rings'],
          resources: [{ title: 'W3C WAI Accessibility Tutorials', type: 'documentation', url: 'https://www.w3.org/WAI/' }],
          practiceIdeas: ['Build a multi-field checkout form with accessible inline error summaries and aria-live announcements']
        }
      ]
    },
    {
      level: 3,
      title: 'CSS3, Modern Layouts & Responsive Design',
      description: 'Box model, CSS variables, Flexbox, CSS Grid, animations, and mobile-first media queries',
      topics: [
        {
          id: 'fe-css-box-model',
          title: 'CSS Box Model, Specificity & Custom Properties',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Master border-box sizing, cascade/specificity, stacking contexts (z-index), and CSS custom properties (--var) for theming.',
          whyItMatters: 'CSS variables and clean specificity eliminate !important wars and make dark/light theming trivial.',
          prerequisites: ['fe-html-semantics'],
          skills: ['CSS3', 'Box Model', 'CSS Variables'],
          concepts: ['box-sizing: border-box', 'Cascade layers & specificity', 'CSS custom properties for themes'],
          resources: [{ title: 'MDN CSS Guide', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' }],
          practiceIdeas: ['Build a dark/light theme switcher using only CSS custom properties and prefers-color-scheme']
        },
        {
          id: 'fe-css-flexbox-grid',
          title: 'Flexbox & CSS Grid Modern Layouts',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Use 1D Flexbox alignment and 2D CSS Grid (grid-template-areas, auto-fit, minmax) for complex, maintainable layouts.',
          whyItMatters: 'CSS Grid + Flexbox replace brittle float/position hacks with clean, fluid layouts.',
          prerequisites: ['fe-css-box-model'],
          skills: ['Flexbox', 'CSS Grid', 'Layout Architecture'],
          concepts: ['Flex grow/shrink/basis', 'Grid repeat(auto-fit, minmax())', 'Subgrid & gap spacing'],
          resources: [{ title: 'web.dev Learn CSS', type: 'course', url: 'https://web.dev/learn/css' }],
          practiceIdeas: ['Recreate a responsive dashboard shell + auto-wrapping card grid without media queries using CSS Grid']
        },
        {
          id: 'fe-css-responsive',
          title: 'Responsive Design & Mobile-First Media Queries',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Apply mobile-first breakpoints, fluid typography (clamp), container queries, and responsive images (srcset/sizes).',
          whyItMatters: 'Over 70% of Indian web traffic is mobile—broken horizontal scroll or oversized hero images kill retention.',
          prerequisites: ['fe-css-flexbox-grid'],
          skills: ['Responsive Design', 'Fluid Typography', 'Container Queries'],
          concepts: ['Mobile-first min-width queries', 'Fluid clamp() & rem units', 'Responsive srcset & aspect-ratio'],
          resources: [{ title: 'web.dev Responsive Design', type: 'course', url: 'https://web.dev/learn/design' }],
          practiceIdeas: ['Build a responsive 3-tier pricing layout that adapts cleanly from 360px mobile to 1440px desktop']
        }
      ]
    },
    {
      level: 4,
      title: 'JavaScript Core & Asynchronous Programming',
      description: 'ES6+ syntax, DOM manipulation, event bubbling, closures, Promises, and async/await',
      topics: [
        {
          id: 'fe-js-basics',
          title: 'JavaScript Fundamentals & ES6+ Syntax',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Master lexical scope, closures, prototypes, this binding, destructuring, spread/rest, ESM modules, and array higher-order methods.',
          whyItMatters: 'React hooks and state bugs almost always trace back to closures, reference equality, and array immutability.',
          prerequisites: ['fe-browsers'],
          skills: ['JavaScript (ES6+)', 'Closures', 'ESM Modules'],
          concepts: ['Closures & lexical scope', 'Reference vs value equality', 'map/filter/reduce & immutability'],
          resources: [{ title: 'MDN JavaScript Guide', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }],
          practiceIdeas: ['Implement debounce, throttle, and deepClone utilities from scratch in vanilla ES6+']
        },
        {
          id: 'fe-js-dom',
          title: 'DOM Manipulation, Events & Event Bubbling',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Query/update DOM safely (avoiding XSS via textContent), use event delegation, bubbling/capturing, and IntersectionObserver.',
          whyItMatters: 'Understanding event delegation and safe DOM updates prevents memory leaks and XSS vulnerabilities.',
          prerequisites: ['fe-js-basics', 'fe-html-forms'],
          skills: ['DOM API', 'Event Delegation', 'XSS Prevention'],
          concepts: ['Event bubbling, capturing & stopPropagation', 'Event delegation on parent lists', 'textContent vs innerHTML XSS'],
          resources: [{ title: 'MDN DOM Introduction', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model' }],
          practiceIdeas: ['Build an interactive sortable/filterable table using a single delegated click handler']
        },
        {
          id: 'fe-js-async',
          title: 'Asynchronous JavaScript: Promises & Async/Await',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand the JS event loop, microtask vs macrotask queues, Promise.all/race/allSettled, async/await error handling, and AbortController.',
          whyItMatters: 'Race conditions on rapid search inputs and unhandled promise rejections are top frontend bugs.',
          prerequisites: ['fe-js-basics'],
          skills: ['Async / Await', 'Event Loop', 'Fetch & AbortController'],
          concepts: ['Call stack, microtasks & task queue', 'Promise.all vs Promise.allSettled', 'AbortController for stale fetch cancellation'],
          resources: [{ title: 'MDN Using Promises', type: 'documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises' }],
          practiceIdeas: ['Build a live search-as-you-type widget cancelling stale in-flight fetches with AbortController']
        }
      ]
    },
    {
      level: 5,
      title: 'Version Control, Package Managers & Build Tools',
      description: 'Git workflows, GitHub collaboration, npm package ecosystem, and Vite bundling',
      topics: [
        {
          id: 'fe-git-github',
          title: 'Git Version Control & GitHub Workflows',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Use branching, rebasing, merge-conflict resolution, conventional commits, and pull-request code reviews cleanly.',
          whyItMatters: 'Every engineering team collaborates via Git branches and PR reviews.',
          prerequisites: [],
          skills: ['Git', 'GitHub PRs', 'Merge Conflict Resolution'],
          concepts: ['Feature branching & PRs', 'Rebase vs merge', 'Clean commit history & .gitignore'],
          resources: [{ title: 'Git Official Documentation', type: 'documentation', url: 'https://git-scm.com/doc' }],
          practiceIdeas: ['Practice resolving a simulated 3-way merge conflict on a branch and squashing WIP commits']
        },
        {
          id: 'fe-npm-vite',
          title: 'npm Package Ecosystem & Vite Build Tool',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 6,
          description: 'Manage package.json semver/lockfiles, Vite HMR dev server, environment variables, tree-shaking, and production chunk splitting.',
          whyItMatters: 'Modern bundlers enable fast local HMR and lean production JS bundles.',
          prerequisites: ['fe-js-basics'],
          skills: ['npm', 'Vite', 'Bundling & Tree-Shaking'],
          concepts: ['Semver (^ vs ~) & lockfiles', 'ESM dev HMR vs Rollup prod build', 'Code splitting & dynamic import()'],
          resources: [{ title: 'Vite Official Guide', type: 'documentation', url: 'https://vite.dev/guide/' }],
          practiceIdeas: ['Scaffold a Vite app, add ESLint/Prettier, and inspect production bundle chunk sizes']
        }
      ]
    },
    {
      level: 6,
      title: 'React.js Component Architecture & Hooks',
      description: 'JSX, functional components, state hooks, lifecycle side-effects, and React Router',
      topics: [
        {
          id: 'fe-react-fundamentals',
          title: 'React Fundamentals: JSX, Components & Props',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Build composable functional components, lift state cleanly, use stable list keys, and avoid prop-drilling via children composition.',
          whyItMatters: 'Component composition and key discipline prevent subtle state-reset bugs and unnecessary re-renders.',
          prerequisites: ['fe-js-dom', 'fe-npm-vite'],
          skills: ['React', 'JSX', 'Component Composition'],
          concepts: ['Declarative UI & reconciliation', 'Stable keys vs array index anti-pattern', 'Composition via children/slots'],
          resources: [{ title: 'React Official Docs', type: 'documentation', url: 'https://react.dev/learn' }],
          practiceIdeas: ['Build a reusable Modal and Tabs compound component using React children composition']
        },
        {
          id: 'fe-react-hooks',
          title: 'React State Hooks (useState, useEffect, useMemo, useCallback)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Master immutable state updates, effect cleanup functions, custom hooks, useReducer, and knowing when useMemo/useCallback actually help.',
          whyItMatters: 'Misusing useEffect causes infinite fetch loops and stale closures.',
          prerequisites: ['fe-react-fundamentals', 'fe-js-async'],
          skills: ['React Hooks', 'Custom Hooks', 'Effect Cleanup'],
          concepts: ['Derived state vs redundant useState', 'useEffect cleanup & AbortController', 'Custom hooks for reusable logic'],
          resources: [{ title: 'React Hooks Reference', type: 'documentation', url: 'https://react.dev/reference/react/hooks' }],
          practiceIdeas: ['Build a useDebouncedFetch custom hook with loading, error, and cancellation cleanup']
        },
        {
          id: 'fe-react-router',
          title: 'React Router & Global Context API',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Configure nested routes, URL search-param state, protected auth routes, and scoped Context providers without re-rendering the entire tree.',
          whyItMatters: 'URL-driven filters/tabs make pages shareable and back-button friendly.',
          prerequisites: ['fe-react-hooks'],
          skills: ['React Router', 'Context API', 'URL State'],
          concepts: ['Nested layouts & dynamic params', 'Protected route guards', 'Splitting state/dispatch Contexts'],
          resources: [{ title: 'React Router Documentation', type: 'documentation', url: 'https://reactrouter.com/' }],
          practiceIdeas: ['Implement filterable product catalog state synced to URL query parameters']
        }
      ]
    },
    {
      level: 7,
      title: 'TypeScript & State Architecture',
      description: 'Type annotations, TailwindCSS styling, and server-state caching with TanStack Query',
      topics: [
        {
          id: 'fe-typescript',
          title: 'TypeScript Fundamentals for React',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Type component props, discriminated union UI states, generic hooks/tables, and API response contracts with strict TypeScript.',
          whyItMatters: 'TypeScript catches null/undefined and API shape mismatches at compile time before users hit them.',
          prerequisites: ['fe-react-fundamentals'],
          skills: ['TypeScript', 'Discriminated Unions', 'Generics'],
          concepts: ['Strict mode & narrowing', 'Discriminated unions for async state', 'Generic React component props'],
          resources: [{ title: 'TypeScript Handbook', type: 'documentation', url: 'https://www.typescriptlang.org/docs/' }],
          practiceIdeas: ['Type a generic DataTable<T> component with typed column accessors and sort callbacks']
        },
        {
          id: 'fe-tailwindcss',
          title: 'Utility-First Styling with TailwindCSS',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Build consistent design tokens, responsive grids, dark mode variants, and accessible focus states rapidly with TailwindCSS.',
          whyItMatters: 'TailwindCSS is the dominant styling system across modern React/Next.js startups.',
          prerequisites: ['fe-css-responsive'],
          skills: ['TailwindCSS', 'Design Tokens', 'Responsive UI'],
          concepts: ['Utility composition & design tokens', 'Responsive & dark: variants', 'Focus-visible & accessible states'],
          resources: [{ title: 'Tailwind CSS Documentation', type: 'documentation', url: 'https://tailwindcss.com/docs' }],
          practiceIdeas: ['Style a responsive dashboard with sidebar, stats cards, and accessible modal in TailwindCSS']
        },
        {
          id: 'fe-server-state',
          title: 'Server State & Caching (TanStack Query / Zustand)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Separate remote server-state caching (stale-while-revalidate, optimistic updates, pagination) from lightweight client UI state.',
          whyItMatters: 'Hand-rolling fetch caches in Redux/useEffect leads to stale data and duplicated boilerplate.',
          prerequisites: ['fe-react-hooks', 'fe-typescript'],
          skills: ['TanStack Query', 'Zustand', 'Optimistic UI'],
          concepts: ['Server state vs client UI state', 'Cache invalidation & staleTime', 'Optimistic updates with rollback'],
          resources: [{ title: 'TanStack Query Docs', type: 'documentation', url: 'https://tanstack.com/query/latest' }],
          practiceIdeas: ['Implement a paginated list with optimistic like/toggle mutation and automatic cache invalidation']
        }
      ]
    },
    {
      level: 8,
      title: 'Testing, Performance & Full-Stack SSR',
      description: 'Vitest/RTL unit tests, Playwright E2E, Core Web Vitals, and Next.js SSR',
      topics: [
        {
          id: 'fe-testing',
          title: 'Frontend Testing (Vitest, React Testing Library & Playwright)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Write user-centric component tests with Testing Library (getByRole), mock network calls with MSW, and run E2E smoke tests in Playwright.',
          whyItMatters: 'Testing user behavior instead of internal state lets you refactor confidently without breaking suites.',
          prerequisites: ['fe-react-hooks', 'fe-typescript'],
          skills: ['Vitest', 'React Testing Library', 'Playwright'],
          concepts: ['Accessible role queries', 'MSW network mocking', 'E2E critical-path testing'],
          resources: [{ title: 'Testing Library Docs', type: 'documentation', url: 'https://testing-library.com/docs/' }],
          practiceIdeas: ['Write RTL tests for a multi-step form covering validation errors and mocked API submission']
        },
        {
          id: 'fe-performance',
          title: 'Web Performance & Core Web Vitals (LCP, INP, CLS)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Optimize Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) via lazy loading, image sizing, and bundle splitting.',
          whyItMatters: 'Slow, janky web apps lose users and rank lower in Google search.',
          prerequisites: ['fe-browsers', 'fe-react-router'],
          skills: ['Core Web Vitals', 'Lighthouse', 'Code Splitting'],
          concepts: ['LCP image preload & priority', 'CLS explicit dimensions', 'Route-level React.lazy & bundle analysis'],
          resources: [{ title: 'web.dev Core Web Vitals', type: 'documentation', url: 'https://web.dev/vitals/' }],
          practiceIdeas: ['Profile a React app with Lighthouse and fix LCP, CLS, and unused-JS bundle bloat']
        },
        {
          id: 'fe-nextjs-ssr',
          title: 'Next.js, Server Components & SSR / SSG Patterns',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Understand Server-Side Rendering (SSR), Static Site Generation (SSG), React Server Components (RSC), and hydration boundaries.',
          whyItMatters: 'Production SaaS and e-commerce apps rely on Next.js for SEO, fast initial paint, and edge rendering.',
          prerequisites: ['fe-react-router', 'fe-typescript', 'fe-performance'],
          skills: ['Next.js', 'SSR / SSG', 'Server Components'],
          concepts: ['SSR vs SSG vs CSR tradeoffs', 'Server vs Client component boundary', 'Hydration mismatch prevention'],
          resources: [{ title: 'Next.js Official Docs', type: 'documentation', url: 'https://nextjs.org/docs' }],
          practiceIdeas: ['Build a Next.js App Router blog/catalog with statically generated detail pages and metadata']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Accessible Responsive Portfolio & Design-Token System',
      difficulty: 'easy',
      description: 'Build a zero-framework semantic HTML5/CSS3 portfolio site with CSS custom properties dark/light mode, CSS Grid layouts, and 100/100 Lighthouse Accessibility & SEO.',
      whyBuildIt: 'Proves rock-solid HTML/CSS/accessibility fundamentals before relying on frameworks.',
      estimatedTime: '1 week',
      technologies: ['HTML5', 'CSS3 Grid/Flexbox', 'Vanilla JS', 'WCAG 2.1'],
      skillsLearned: ['Semantic HTML', 'CSS Custom Properties', 'Accessibility Audits'],
      features: ['Keyboard-accessible navigation & skip link', 'CSS variable dark/light theme toggle', 'Fluid responsive Grid layout', 'Accessible contact form validation'],
      developmentSteps: [
        'Structure page with semantic landmarks (header, nav, main, section, footer) and clean heading hierarchy',
        'Define CSS custom properties for surface, text, border, and accent tokens in light/dark themes',
        'Build responsive project grid using CSS Grid repeat(auto-fit, minmax())',
        'Implement accessible form validation with aria-describedby error messages',
        'Test full keyboard Tab navigation and visible focus rings',
        'Run Lighthouse audit and resolve any Accessibility, Best Practices, or CLS issues'
      ],
      relatedTopicIds: ['fe-html-semantics', 'fe-html-forms', 'fe-css-flexbox-grid', 'fe-css-responsive']
    },
    {
      title: 'Debounced GitHub / Movie Search Explorer with AbortController',
      difficulty: 'easy',
      description: 'Create a fast vanilla JS or React search explorer with debounced input, AbortController stale-request cancellation, URL query-param sync, and skeleton loaders.',
      whyBuildIt: 'Demonstrates async JS race-condition prevention and clean UX loading states.',
      estimatedTime: '1 week',
      technologies: ['JavaScript (ES6+)', 'Fetch API', 'AbortController', 'Vite'],
      skillsLearned: ['Async Race Prevention', 'AbortController', 'URL Query Sync'],
      features: ['300ms debounced search', 'In-flight request cancellation', 'URL ?q= sharable state', 'Accessible empty/error/loading states'],
      developmentSteps: [
        'Scaffold Vite project and connect to a public REST API (e.g. OpenLibrary or GitHub)',
        'Implement a custom debounce helper and AbortController cancellation on new keystrokes',
        'Sync search query and page number with window.location.search / URLSearchParams',
        'Render skeleton placeholders during loading and retry button on network errors',
        'Handle keyboard Enter/Escape and aria-live result count announcements',
        'Write unit tests for debounce and URL state helpers'
      ],
      relatedTopicIds: ['fe-js-async', 'fe-js-dom', 'fe-npm-vite']
    },
    {
      title: 'TypeScript + React Kanban & Issue Tracker with Optimistic UI',
      difficulty: 'medium',
      description: 'Build a typed React + TypeScript + TailwindCSS Kanban board with custom hooks, keyboard-accessible card moves, URL filters, and optimistic state updates.',
      whyBuildIt: 'Showcases strict TypeScript, React state architecture, and accessible interactive UI.',
      estimatedTime: '2 weeks',
      technologies: ['React', 'TypeScript', 'TailwindCSS', 'Vitest'],
      skillsLearned: ['Strict TypeScript', 'State Reducers', 'Accessible Interactions'],
      features: ['Typed board/column/task discriminated unions', 'LocalStorage persistence + undo', 'Search, priority & tag filters in URL', 'RTL component tests'],
      developmentSteps: [
        'Define strict TypeScript interfaces and reducer actions for columns and tasks',
        'Build accessible board columns supporting both pointer drag and keyboard move buttons',
        'Implement search and priority filters persisted in URL search params',
        'Add optimistic task edits with rollback toast on simulated API error',
        'Style cleanly with TailwindCSS and dark/light tokens',
        'Write Vitest + React Testing Library tests for task creation, filtering, and moving'
      ],
      relatedTopicIds: ['fe-react-hooks', 'fe-typescript', 'fe-tailwindcss', 'fe-testing']
    },
    {
      title: 'Paginated Analytics Dashboard with TanStack Query & Code Splitting',
      difficulty: 'medium',
      description: 'Develop a data-rich SaaS dashboard using TanStack Query caching, route-level React.lazy code splitting, virtualized/paginated tables, and Lighthouse performance tuning.',
      whyBuildIt: 'Proves production frontend skills: server-state caching, bundle optimization, and Core Web Vitals.',
      estimatedTime: '2-3 weeks',
      technologies: ['React', 'TypeScript', 'TanStack Query', 'React Router', 'Playwright'],
      skillsLearned: ['Server-State Caching', 'Bundle Splitting', 'Core Web Vitals'],
      features: ['Stale-while-revalidate query caching', 'Route-based React.lazy chunks', 'Generic typed DataTable<T>', 'Playwright E2E filter & pagination test'],
      developmentSteps: [
        'Set up React Router with lazy-loaded Overview, Analytics, and Settings routes',
        'Configure TanStack Query with pagination, prefetching, and mutation invalidation',
        'Build a generic TypeScript DataTable<T> with sorting and server-side pagination',
        'Analyze production Vite bundle and split heavy chart chunks cleanly',
        'Run Lighthouse and optimize LCP/CLS to score >90',
        'Add Playwright E2E tests verifying table sorting, filtering, and caching'
      ],
      relatedTopicIds: ['fe-react-router', 'fe-server-state', 'fe-performance', 'fe-testing']
    },
    {
      title: 'Next.js SSR/SSG E-Commerce Storefront with E2E & A11y Gates',
      difficulty: 'hard',
      description: 'Architect a full Next.js App Router storefront featuring SSR/SSG product pages, accessible cart drawer, URL-driven faceted search, and automated Playwright + axe-core CI gates.',
      whyBuildIt: 'A flagship frontend portfolio piece demonstrating SSR, performance, accessibility, and E2E testing.',
      estimatedTime: '3-4 weeks',
      technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Playwright', 'GitHub Actions'],
      skillsLearned: ['SSR / SSG Boundaries', 'SEO Metadata', 'Automated A11y & E2E CI'],
      features: ['SSG/ISR product pages with dynamic metadata', 'URL-synced faceted filtering', 'Accessible cart drawer with focus trap', 'Playwright + axe-core CI pipeline'],
      developmentSteps: [
        'Design App Router layout separating Server Components (catalog fetch) from Client Components (cart/filters)',
        'Implement dynamic generateMetadata for SEO and OpenGraph product cards',
        'Build URL-driven category, price, and sort filters that work with browser back/forward',
        'Implement an accessible slide-over cart drawer with Escape-close and focus restoration',
        'Write Playwright E2E + axe-core accessibility tests covering browse -> filter -> cart',
        'Wire GitHub Actions CI running typecheck, build, and Playwright tests'
      ],
      relatedTopicIds: ['fe-nextjs-ssr', 'fe-performance', 'fe-testing', 'fe-html-forms']
    }
  ],
  interviewPreparation: [
    'Explain the browser Critical Rendering Path — what is the difference between layout (reflow), paint, and composite?',
    'Explain event bubbling, capturing, and event delegation with a practical example.',
    'Walk through the JavaScript Event Loop: microtasks (Promises) vs macrotasks (setTimeout).',
    'Why do stale closures happen in React useEffect, and how do cleanup functions + AbortController fix fetch races?',
    'Compare server state (TanStack Query) vs client UI state (Context/Zustand) — why not put everything in one global store?',
    'What are LCP, INP, and CLS, and how do you diagnose and fix each?',
    'Compare CSR, SSR, and SSG — when is Next.js SSR worth the added server complexity?'
  ],
  recommendedResources: [
    { title: 'MDN Web Docs', type: 'documentation', url: 'https://developer.mozilla.org/' },
    { title: 'React Official Documentation', type: 'documentation', url: 'https://react.dev/' },
    { title: 'web.dev Learn & Core Web Vitals', type: 'course', url: 'https://web.dev/' },
    { title: 'TypeScript Handbook', type: 'documentation', url: 'https://www.typescriptlang.org/docs/' }
  ]
};
