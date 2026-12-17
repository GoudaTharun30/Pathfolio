module.exports = {
  slug: 'software-engineer',
  title: 'Software Engineer (DSA, OOP & System Design)',
  category: 'Software Development',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Build strong computer science foundations for top product-engineering roles—mastering Data Structures & Algorithms, OOP/LLD, concurrency, databases, and scalable System Design.',
  requiredSkills: ['C++ / Java / Python', 'Data Structures & Algorithms', 'Time & Space Complexity', 'OOP & SOLID Principles', 'Design Patterns & LLD', 'System Design', 'Concurrency & OS', 'Git & Automated Testing'],
  tags: ['software', 'algorithms', 'architecture', 'placements'],
  version: 2,
  careerInfo: {
    jobRoles: ['Software Development Engineer (SDE-1/2)', 'Backend / Systems Engineer', 'Core Platform Engineer', 'Product Engineer'],
    certifications: [
      'NPTEL Design & Analysis of Algorithms',
      'AWS Certified Developer / Solutions Architect',
      'Oracle Java / Python Professional Foundations'
    ],
    typicalEmployers: [
      'Global Big Tech (Google, Microsoft, Amazon, Meta, Apple, Adobe, NVIDIA)',
      'Indian Product & FinTech Leaders (Flipkart, Razorpay, PhonePe, Swiggy, Zomato, Atlassian, Cred)',
      'High-Frequency & Systems Teams (Tower Research, DE Shaw, Goldman Sachs, Cisco)'
    ],
    entryRoute: 'Pick one primary language (C++, Java, or Python), master DSA patterns + complexity analysis, practice clean OOP/LLD machine coding, and build 2–3 systems projects with benchmarks.',
    futureOutlook: 'AI coding assistants raise the bar: companies increasingly test debugging, systems architecture, concurrency, and clean modular design over boilerplate syntax.'
  },
  levels: [
    {
      level: 1,
      title: 'Language Mastery & Complexity Analysis',
      description: 'C++/Java/Python internals, Big-O bounds, and recursion',
      topics: [
        {
          id: 'se-programming-lang',
          title: 'Primary Language Mastery (C++ / Java / Python) & Memory Model',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master standard collections (STL/Collections/collections), value vs reference semantics, memory/GC basics, and clean modular functions.',
          whyItMatters: 'Fumbling STL/collection APIs or mutating shared references wastes precious time in coding interviews.',
          prerequisites: [],
          skills: ['C++ / Java / Python', 'Memory Model', 'Standard Library'],
          concepts: ['Stack vs heap allocation', 'Hash maps, sets & custom comparators', 'Recursion call-stack frames'],
          resources: [{ title: 'Python / C++ Reference Docs', type: 'documentation', url: 'https://docs.python.org/3/' }],
          practiceIdeas: ['Implement a custom LRU Cache using a doubly linked list and hash map in your primary language']
        },
        {
          id: 'se-complexity-analysis',
          title: 'Asymptotic Complexity (Big-O, Amortized & Space Bounds)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Analyze worst-case, average, and amortized time/space complexity (dynamic arrays, Master Theorem, recursion trees) before coding.',
          whyItMatters: 'Interviewers expect you to derive Big-O bounds and choose the right approach before writing a single line.',
          prerequisites: [],
          skills: ['Big-O Complexity', 'Amortized Analysis', 'Master Theorem'],
          concepts: ['Time vs space tradeoffs', 'Amortized O(1) dynamic array doubling', 'Constraint-to-complexity mapping (10^5 -> O(N log N))'],
          resources: [{ title: 'MIT OCW Introduction to Algorithms', type: 'course', url: 'https://ocw.mit.edu/' }],
          practiceIdeas: ['Analyze time/space complexity of 10 recursive and iterative snippets including string concatenation']
        }
      ]
    },
    {
      level: 2,
      title: 'Linear Data Structures & Algorithmic Patterns',
      description: 'Arrays, strings, linked lists, stacks, queues, two pointers, and binary search',
      topics: [
        {
          id: 'se-arrays-strings',
          title: 'Arrays, Strings, Hashing, Sliding Window & Binary Search',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Solve subarray/substring problems with prefix sums, two pointers, sliding windows, hash maps, and binary search on monotonic answer spaces.',
          whyItMatters: 'These patterns appear in over half of all Online Assessment and phone-screen coding rounds.',
          prerequisites: ['se-complexity-analysis'],
          skills: ['Sliding Window', 'Two Pointers', 'Binary Search'],
          concepts: ['Prefix sums & difference arrays', 'Variable-size sliding window', 'Binary search on answer space'],
          resources: [{ title: 'GeeksforGeeks Algorithms', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }],
          practiceIdeas: ['Solve 15 sliding-window and binary-search-on-answer problems with clean invariants']
        },
        {
          id: 'se-linked-lists',
          title: 'Linked Lists & Pointer Manipulation',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Master dummy head nodes, fast/slow Floyd cycle detection, in-place reversal, and merge/LRU pointer updates.',
          whyItMatters: 'Tests careful pointer edge-case discipline (null heads, 1-node lists, cycles) without off-by-one bugs.',
          prerequisites: ['se-arrays-strings'],
          skills: ['Linked Lists', 'Fast/Slow Pointers', 'In-Place Reversal'],
          concepts: ['Dummy sentinel nodes', 'Floyd tortoise-and-hare cycle detection', 'K-group reversal'],
          resources: [{ title: 'LeetCode Linked List Tag', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }],
          practiceIdeas: ['Implement cycle detection, middle-node split, and merge-sort on a singly linked list']
        },
        {
          id: 'se-stacks-queues',
          title: 'Stacks, Monotonic Stacks, Queues & Deques',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Apply monotonic stacks/deques for next-greater-element, histogram area, sliding-window maximum, and expression evaluation.',
          whyItMatters: 'Monotonic stacks turn O(N^2) range-query problems into clean O(N) passes.',
          prerequisites: ['se-arrays-strings'],
          skills: ['Monotonic Stack', 'Sliding Window Deque', 'Queues'],
          concepts: ['Next greater/smaller element', 'Largest rectangle in histogram', 'Monotonic deque sliding max'],
          resources: [{ title: 'GeeksforGeeks Stack & Queue', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }],
          practiceIdeas: ['Solve Next Greater Element, Daily Temperatures, and Sliding Window Maximum in O(N)']
        }
      ]
    },
    {
      level: 3,
      title: 'Trees, Heaps, Graphs & Dynamic Programming',
      description: 'Hierarchical structures, priority queues, graph traversals, and DP',
      topics: [
        {
          id: 'se-binary-trees',
          title: 'Binary Trees, BSTs & Trie Prefix Trees',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Master recursive DFS (pre/in/post-order), BFS level-order, diameter, LCA, BST validation, and Tries for prefix autocomplete.',
          whyItMatters: 'Tree recursion and Trie prefix search are staple SDE interview topics.',
          prerequisites: ['se-stacks-queues'],
          skills: ['Binary Trees', 'BST', 'Trie'],
          concepts: ['Bottom-up vs top-down tree DFS', 'Lowest Common Ancestor (LCA)', 'Trie insert/prefix search'],
          resources: [{ title: 'LeetCode Tree & Trie Archive', type: 'documentation', url: 'https://www.geeksforgeeks.org/' }],
          practiceIdeas: ['Implement a Trie-backed autocomplete engine and BST iterator']
        },
        {
          id: 'se-heaps-priority-queues',
          title: 'Heaps, Priority Queues & Top-K / Merge-K Patterns',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Use min/max heaps for Top-K streaming, two-heap running median, k-way sorted merges, and task-scheduler greedy.',
          whyItMatters: 'Heaps power OS schedulers, Dijkstra, and real-time streaming leaderboards.',
          prerequisites: ['se-binary-trees'],
          skills: ['Heaps', 'Priority Queues', 'Top-K'],
          concepts: ['O(N) heapify vs O(N log K) Top-K', 'Two-heap median stream', 'K-way merge'],
          resources: [{ title: 'MIT OCW Heaps & Sorting', type: 'course', url: 'https://ocw.mit.edu/' }],
          practiceIdeas: ['Implement a running median tracker using a max-heap and min-heap in O(log N) per insert']
        },
        {
          id: 'se-graphs',
          title: 'Graphs: BFS, DFS, Topological Sort, Union-Find & Shortest Paths',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 20,
          description: 'Represent adjacency lists, run BFS shortest paths, DFS cycle detection, Kahn topological sort, Disjoint-Set Union (DSU), and Dijkstra.',
          whyItMatters: 'Dependency resolution, social networks, routing, and build systems are all graph problems.',
          prerequisites: ['se-heaps-priority-queues'],
          skills: ['Graphs', 'Topological Sort', 'Dijkstra & Union-Find'],
          concepts: ['BFS shortest path & multi-source BFS', 'Kahn DAG topological sort', 'Union-Find with path compression & Dijkstra'],
          resources: [{ title: 'CP-Algorithms Graph Theory', type: 'documentation', url: 'https://cp-algorithms.com/' }],
          practiceIdeas: ['Implement Kahn topological sort + cycle detection and Dijkstra shortest path from scratch']
        },
        {
          id: 'se-dynamic-programming',
          title: 'Dynamic Programming, Greedy & Backtracking',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 20,
          description: 'Formulate state transitions, base cases, top-down memoization, and space-optimized 1D/2D tabulation for knapsack, LCS, LIS, and grid DP.',
          whyItMatters: 'Builds systematic problem decomposition from brute-force recursion to polynomial optimal substructure.',
          prerequisites: ['se-graphs'],
          skills: ['Dynamic Programming', 'Backtracking', 'Memoization'],
          concepts: ['State definition & recurrence relation', '0/1 vs unbounded knapsack', 'Space optimization & bitmask/tree DP'],
          resources: [{ title: 'CP-Algorithms Dynamic Programming', type: 'documentation', url: 'https://cp-algorithms.com/' }],
          practiceIdeas: ['Solve House Robber, Coin Change, Edit Distance, and LIS in both memoized and tabulated forms']
        }
      ]
    },
    {
      level: 4,
      title: 'Object-Oriented Design (OOP) & Low-Level Design (LLD)',
      description: 'SOLID principles, design patterns, and clean machine-coding rounds',
      topics: [
        {
          id: 'se-oop-core',
          title: 'OOP, SOLID Principles & Clean Code Modularity',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Apply encapsulation, composition over inheritance, Single Responsibility, Open/Closed, and Dependency Inversion in real modules.',
          whyItMatters: 'Production codebases fail from tight coupling, not lack of clever algorithms.',
          prerequisites: ['se-programming-lang'],
          skills: ['OOP', 'SOLID Principles', 'Composition'],
          concepts: ['Composition vs inheritance', 'Dependency injection & interfaces', 'Single Responsibility & Open/Closed'],
          resources: [{ title: 'Refactoring.Guru Design Principles', type: 'documentation', url: 'https://refactoring.guru/' }],
          practiceIdeas: ['Refactor a rigid if/else payment processor into a clean Strategy-pattern interface']
        },
        {
          id: 'se-design-patterns',
          title: 'Design Patterns & Low-Level Design (LLD Machine Coding)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Apply Factory, Strategy, Observer, Decorator, Builder, and State patterns to classic LLD problems (Parking Lot, Rate Limiter, Splitwise).',
          whyItMatters: 'Product companies use 60–90 minute LLD rounds to evaluate how you structure extensible classes.',
          prerequisites: ['se-oop-core'],
          skills: ['Design Patterns', 'LLD', 'Machine Coding'],
          concepts: ['Strategy, Factory & Observer', 'Thread-safe Singleton & Builder', 'Clean entity/service separation'],
          resources: [{ title: 'Refactoring.Guru Design Patterns', type: 'documentation', url: 'https://refactoring.guru/design-patterns' }],
          practiceIdeas: ['Design and unit-test an extensible Parking Lot or Elevator Scheduler LLD in 60 minutes']
        }
      ]
    },
    {
      level: 5,
      title: 'Concurrency, Testing & System Design',
      description: 'Threads/locks, automated testing, caching, sharding, and distributed systems',
      topics: [
        {
          id: 'se-concurrency-testing',
          title: 'Concurrency, Locks, Deadlocks & Automated Testing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Prevent race conditions and deadlocks using mutexes, atomic operations, thread pools, and write deterministic unit/integration tests.',
          whyItMatters: 'Concurrent bugs only surface under production load and are nearly impossible to debug without lock discipline.',
          prerequisites: ['se-oop-core', 'se-stacks-queues'],
          skills: ['Concurrency', 'Mutexes & Thread Pools', 'Unit Testing'],
          concepts: ['Race conditions & critical sections', 'Deadlock Coffman conditions & lock ordering', 'Deterministic unit testing'],
          resources: [{ title: 'MIT OCW Operating Systems / Concurrency', type: 'course', url: 'https://ocw.mit.edu/' }],
          practiceIdeas: ['Implement a thread-safe bounded blocking queue or thread pool with automated concurrency stress tests']
        },
        {
          id: 'se-system-design-basics',
          title: 'System Design: Load Balancing, Caching, DB Sharding & CDNs',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design URL shorteners, rate limiters, and feeds using load balancers, read replicas, sharding keys, Redis caching, and CDNs.',
          whyItMatters: 'Connects code-level choices to real-world latency, throughput, and storage bottlenecks.',
          prerequisites: ['se-design-patterns', 'se-concurrency-testing'],
          skills: ['System Design', 'Load Balancing', 'Sharding & Caching'],
          concepts: ['Vertical vs horizontal scaling', 'Consistent hashing & sharding keys', 'Write-through/aside caching & CDNs'],
          resources: [{ title: 'System Design Primer (GitHub)', type: 'documentation', url: 'https://github.com/donnemartin/system-design-primer' }],
          practiceIdeas: ['Write a 2-page design doc for a URL Shortener handling 10k RPS reads and 500 RPS writes']
        }
      ]
    },
    {
      level: 6,
      title: 'Distributed Systems Architecture',
      description: 'CAP theorem, replication, consensus, and fault tolerance',
      topics: [
        {
          id: 'se-distributed-systems',
          title: 'Distributed Systems: CAP, Replication, Consensus & Queues',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Understand CAP/PACELC tradeoffs, leader-follower vs leaderless replication, idempotent retries, circuit breakers, and Raft consensus basics.',
          whyItMatters: 'Understanding network partitions and eventual consistency prevents data corruption in distributed backends.',
          prerequisites: ['se-system-design-basics'],
          skills: ['Distributed Systems', 'CAP / Replication', 'Fault Tolerance'],
          concepts: ['CAP & PACELC tradeoffs', 'Leader-follower lag & quorum reads', 'Circuit breakers, retries & idempotency'],
          resources: [{ title: 'MIT OCW Distributed Systems (6.824)', type: 'course', url: 'https://pdos.csail.mit.edu/6.824/' }],
          practiceIdeas: ['Design a distributed rate limiter or notification service tolerating Redis/worker node failures']
        },
        {
          id: 'se-storage-internals',
          title: 'Database Internals: B+Trees, LSM Trees & WAL',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Understand how databases persist data safely using B+Tree page splits, LSM-tree memtables/SSTables, and Write-Ahead Logging (WAL).',
          whyItMatters: 'Knowing B+Tree vs LSM tradeoffs explains read/write amplification and index selection in real systems.',
          prerequisites: ['se-system-design-basics'],
          skills: ['B+Trees & LSM', 'Write-Ahead Log', 'Storage Engines'],
          concepts: ['B+Tree vs LSM-Tree tradeoffs', 'Write-Ahead Log crash recovery', 'MVCC snapshot isolation'],
          resources: [{ title: 'PostgreSQL Internals Overview', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Trace how an append-only WAL + compaction recovers an in-memory index after a sudden crash']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Algorithm & Graph Pathfinding Visualizer CLI / Web App',
      difficulty: 'easy',
      description: 'Build an interactive visualizer for sorting (QuickSort, MergeSort) and graph algorithms (BFS, DFS, Dijkstra, A*) with step-by-step comparisons and Big-O stats.',
      whyBuildIt: 'Turns abstract DSA invariants into concrete visual intuition.',
      estimatedTime: '1 week',
      technologies: ['Python / JS / C++', 'BFS / Dijkstra / A*', 'Unit Tests'],
      skillsLearned: ['Graph Algorithms', 'Sorting Invariants', 'Clean Modular Code'],
      features: ['Step-by-step BFS, DFS, Dijkstra & A*', 'Weighted walls & obstacle grids', 'Visited-node & path-length metrics', 'Unit-tested algorithm engine'],
      developmentSteps: [
        'Implement grid graph representation with weighted cells and obstacles',
        'Code BFS, Dijkstra, and A* (Manhattan heuristic) returning visited order and shortest path',
        'Add QuickSort and MergeSort yielding swap/compare steps',
        'Render step-by-step ASCII/HTML grid animation with speed control',
        'Write unit tests verifying optimality on trapped and weighted grids',
        'Document time and space complexity for every algorithm'
      ],
      relatedTopicIds: ['se-arrays-strings', 'se-graphs']
    },
    {
      title: 'Thread-Safe Multi-Threaded File Hasher & Downloader',
      difficulty: 'easy',
      description: 'Develop a concurrent worker-pool CLI that chunks files/directories across worker threads, verifies SHA-256 integrity, and avoids race conditions cleanly.',
      whyBuildIt: 'Demonstrates OS threads, mutexes, bounded queues, and I/O concurrency.',
      estimatedTime: '1-2 weeks',
      technologies: ['C++ / Go / Java / Python', 'Threads & Mutexes', 'SHA-256'],
      skillsLearned: ['Worker Pools', 'Thread Synchronization', 'File I/O'],
      features: ['Bounded thread-safe task queue', 'Parallel chunk/file hashing', 'Progress aggregation without lock contention', 'Unit tests for concurrent safety'],
      developmentSteps: [
        'Implement a thread-safe bounded blocking queue using mutex + condition variable',
        'Spawn N worker threads consuming file/chunk jobs',
        'Compute SHA-256 checksums and merge results safely',
        'Handle graceful shutdown and I/O errors without deadlocks',
        'Benchmark 1 thread vs 4 threads speedup',
        'Run ThreadSanitizer / stress tests'
      ],
      relatedTopicIds: ['se-concurrency-testing', 'se-stacks-queues']
    },
    {
      title: 'Extensible LLD Machine-Coding Suite (Parking Lot + Splitwise)',
      difficulty: 'medium',
      description: 'Implement clean, SOLID-compliant Low-Level Designs for a Multi-Floor Parking Lot (Strategy pricing/slot allocation) and Splitwise expense simplifier with unit tests.',
      whyBuildIt: 'Directly prepares you for 60–90 minute product-company LLD machine-coding rounds.',
      estimatedTime: '2 weeks',
      technologies: ['Java / TypeScript / Python / C++', 'SOLID / Patterns', 'Unit Tests'],
      skillsLearned: ['SOLID Principles', 'Strategy & Factory Patterns', 'LLD Machine Coding'],
      features: ['Pluggable slot-allocation & pricing strategies', 'Thread-safe concurrent ticket issuance', 'Graph-based minimum-cashflow Splitwise settle', 'Comprehensive unit test suite'],
      developmentSteps: [
        'Identify entities, value objects, and service interfaces for Parking Lot',
        'Apply Strategy pattern for NearestSlot vs EvenSpread and Hourly vs Flat pricing',
        'Protect spot assignment against concurrent entry races',
        'Implement Splitwise equal/exact/percentage splits and greedy min-transfer settlement',
        'Write 20+ unit tests covering full lot, invalid splits, and concurrent entries',
        'Draw clean UML class diagrams in README'
      ],
      relatedTopicIds: ['se-oop-core', 'se-design-patterns', 'se-concurrency-testing']
    },
    {
      title: 'In-Memory Key-Value Store with LRU Eviction & Write-Ahead Log (WAL)',
      difficulty: 'medium',
      description: 'Build a Redis-like key-value engine supporting GET/SET/DEL/TTL, O(1) LRU eviction, and crash-safe Write-Ahead Logging (WAL) recovery.',
      whyBuildIt: 'A standout systems project teaching storage engines, O(1) data structures, and crash recovery.',
      estimatedTime: '2-3 weeks',
      technologies: ['Go / C++ / Python / Node.js', 'LRU Cache', 'Write-Ahead Log'],
      skillsLearned: ['Storage Engines', 'O(1) LRU Cache', 'Crash Recovery (WAL)'],
      features: ['O(1) HashMap + Doubly Linked List LRU', 'TTL lazy + active expiration', 'Append-only WAL replay on restart', 'Concurrent TCP/HTTP client support'],
      developmentSteps: [
        'Implement O(1) HashMap + Doubly Linked List with configurable max capacity',
        'Add per-key TTL expiration checks on read and periodic sweep',
        'Append every mutation (SET/DEL) to an fsynced Write-Ahead Log file',
        'Implement startup WAL replay restoring exact in-memory state after crash',
        'Add log compaction/snapshotting to bound WAL file size',
        'Benchmark ops/sec and test kill -9 crash recovery'
      ],
      relatedTopicIds: ['se-linked-lists', 'se-heaps-priority-queues', 'se-system-design-basics']
    },
    {
      title: 'Distributed Rate Limiter & Consistent-Hash Cache Cluster',
      difficulty: 'hard',
      description: 'Design and implement a multi-node consistent-hashing cache & token-bucket rate limiter with virtual nodes, health heartbeats, and failover benchmarks.',
      whyBuildIt: 'Unites data structures, concurrency, and distributed systems architecture.',
      estimatedTime: '3-4 weeks',
      technologies: ['Go / Node.js / Python', 'Consistent Hashing', 'Token Bucket', 'Docker'],
      skillsLearned: ['Consistent Hashing', 'Distributed Rate Limiting', 'Fault Tolerance'],
      features: ['Consistent hash ring with virtual nodes', 'Sliding-window / token-bucket limiter', 'Node join/leave key-migration stats', 'Docker multi-node load test'],
      developmentSteps: [
        'Implement a consistent hash ring with configurable virtual nodes per physical shard',
        'Measure key redistribution % when adding/removing 1 node out of 5',
        'Build a token-bucket & sliding-window rate limiter per API key',
        'Run 3–5 containerized cache/limiter nodes with healthcheck heartbeats',
        'Simulate 1 node crash and verify automatic rerouting to next ring neighbor',
        'Publish throughput, p99 latency, and key-balance distribution charts'
      ],
      relatedTopicIds: ['se-system-design-basics', 'se-distributed-systems', 'se-concurrency-testing']
    }
  ],
  interviewPreparation: [
    'When do you use Binary Search on the answer space instead of sorting/hashing?',
    'Explain Dijkstra’s algorithm — why does it fail on negative edge weights?',
    'Compare Composition vs Inheritance using a real Design Pattern (e.g., Strategy or Decorator).',
    'How does an O(1) LRU Cache work internally?',
    'Design a URL Shortener (TinyURL) handling 10k reads/sec — cover ID generation, DB, caching, and analytics.',
    'Explain the CAP theorem and give real examples of CP vs AP systems.',
    'What is a deadlock, what are its 4 Coffman conditions, and how do you prevent it in code?'
  ],
  recommendedResources: [
    { title: 'MIT OCW Introduction to Algorithms', type: 'course', url: 'https://ocw.mit.edu/' },
    { title: 'CP-Algorithms Reference', type: 'documentation', url: 'https://cp-algorithms.com/' },
    { title: 'Refactoring.Guru Design Patterns', type: 'documentation', url: 'https://refactoring.guru/design-patterns' },
    { title: 'System Design Primer', type: 'documentation', url: 'https://github.com/donnemartin/system-design-primer' }
  ]
};
