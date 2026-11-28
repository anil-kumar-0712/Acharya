import { LearningModule } from '../learningCurriculum';

export const FULLSTACK_MODULES: LearningModule[] = [
  {
    id: 'fs-1',
    phaseNumber: 1,
    title: 'Module 1: Modern JavaScript ES6+ & Async Control',
    subtitle: 'Execution Context, Closures & Promises',
    duration: '1-2 Weeks',
    description: 'Master JavaScript runtime internals including lexical scoping, closures, prototypal inheritance, Promises, and async/await concurrency patterns.',
    keyConcepts: [
      'Execution Context & Closures: How lexical environments preserve outer-scope variables for callbacks, module patterns, and React hooks.',
      'Event Loop, Call Stack & Microtasks: Why Promise callbacks (microtask queue) always execute before setTimeout callbacks (macrotask queue).',
      'Async/Await & Concurrency Combinators: Using Promise.all, Promise.allSettled, and AbortController for parallel requests and cancellation.',
      'Immutability & Functional Patterns: Leveraging destructuring, spread/rest, and pure array transformations to avoid shared-state bugs.'
    ],
    practicalExercise: 'Build a concurrent data fetcher with request cancellation, retry backoff, and structured error handling.',
    quizFocus: 'Closures, microtask vs. macrotask ordering, and Promise combinators.',
    detailedPointToPoint: [
      {
        heading: '1. Scope, Closures & Prototypal Mechanics',
        points: [
          'A closure is formed when an inner function retains a live reference to its outer lexical environment even after the outer function has returned.',
          'let and const are block-scoped and reside in the Temporal Dead Zone until initialized, preventing subtle hoisting bugs common with var.',
          'Understanding reference versus value semantics explains why mutating nested objects breaks change detection in modern UI frameworks.'
        ]
      },
      {
        heading: '2. Asynchronous Concurrency & Microtask Queue',
        points: [
          'JavaScript executes synchronously on a single call stack; asynchronous I/O is offloaded to browser or libuv APIs.',
          'When the call stack empties, the event loop drains the entire Microtask Queue (Promise.then, queueMicrotask) before pulling the next Macrotask (timers, I/O).',
          'Using Promise.allSettled prevents a single failing API call from discarding successful results from independent parallel requests.'
        ]
      }
    ]
  },
  {
    id: 'fs-2',
    phaseNumber: 2,
    title: 'Module 2: TypeScript Strict Typing & Generics',
    subtitle: 'Compile-Time Safety & Domain Modeling',
    duration: '1-2 Weeks',
    description: 'Eliminate entire classes of runtime bugs using TypeScript structural typing, discriminated unions, generics, type narrowing, and utility types.',
    keyConcepts: [
      'Structural Type System: How TypeScript checks shape compatibility rather than explicit class names, and why strict mode (strictNullChecks) matters.',
      'Discriminated Unions & Exhaustiveness: Modeling API states (loading, success, error) so the compiler catches unhandled branches.',
      'Generics & Constraints: Writing reusable, type-safe functions, repositories, and React components without falling back to any.',
      'Type Narrowing & Runtime Validation: Bridging compile-time types with runtime validation at API boundaries.'
    ],
    practicalExercise: 'Refactor a loosely typed API client into strict discriminated unions with generic response wrappers and type guards.',
    quizFocus: 'Generics, discriminated unions, unknown vs. any, and type narrowing.',
    detailedPointToPoint: [
      {
        heading: '1. Algebraic Data Types & Type Narrowing',
        points: [
          'Prefer unknown over any for untrusted inputs (like JSON.parse or catch blocks): unknown forces explicit type narrowing before property access.',
          'Discriminated unions pair a literal tag (e.g., status: "success" | "error") with state-specific fields, making impossible states unrepresentable.',
          'Exhaustiveness checking with the never type guarantees a compile error whenever a new union variant is added later.'
        ]
      },
      {
        heading: '2. Generics & Utility Transformations',
        points: [
          'Generics preserve type relationships between inputs and outputs (e.g., mapping an input array of T to a response of T) rather than erasing types.',
          'Built-in utilities like Pick, Omit, Partial, and Record derive DTOs directly from core domain interfaces, keeping types DRY.'
        ]
      }
    ]
  },
  {
    id: 'fs-3',
    phaseNumber: 3,
    title: 'Module 3: React Core Components & Hooks',
    subtitle: 'Declarative UI, Reconciliation & Lifecycle',
    duration: '1-2 Weeks',
    description: 'Understand React’s declarative rendering model, Virtual DOM reconciliation, hook rules, effect cleanup, and performance optimization.',
    keyConcepts: [
      'Reconciliation & Keys: How React diffs component trees and why stable, unique keys (never array indices for dynamic lists) preserve state.',
      'State & Effect Lifecycle: Managing local state with useState/useReducer and synchronizing external systems with useEffect cleanup functions.',
      'Referential Stability: When to apply useMemo, useCallback, and React.memo—and why premature memoization adds complexity without gain.',
      'Custom Hooks: Extracting reusable stateful logic cleanly across components.'
    ],
    practicalExercise: 'Build a debounced search and filterable dashboard using custom hooks, proper effect cleanup, and stable list keys.',
    quizFocus: 'React reconciliation, useEffect dependencies/cleanup, and referential equality.',
    detailedPointToPoint: [
      {
        heading: '1. Rendering, State Batching & Keys',
        points: [
          'React re-renders a component when its state or parent renders; state updates are batched asynchronously, so always use functional updaters (prev => prev + 1) when deriving from previous state.',
          'Using array indexes as keys during insertions or reordering causes React to mismatch component instances and corrupt input/animation state.'
        ]
      },
      {
        heading: '2. Synchronizing Effects & Avoiding Stale Closures',
        points: [
          'useEffect is for synchronizing with external systems (subscriptions, timers, DOM APIs), not for deriving state that can be computed during render.',
          'Returning a cleanup function from useEffect cancels stale timers, event listeners, or in-flight fetches, preventing race conditions and memory leaks.'
        ]
      }
    ]
  },
  {
    id: 'fs-4',
    phaseNumber: 4,
    title: 'Module 4: React State Management & Tailwind CSS',
    subtitle: 'Scalable Architecture & Utility-First Styling',
    duration: '1-2 Weeks',
    description: 'Architect scalable client state versus server cache state, accessible component systems, and responsive utility-first layouts with Tailwind CSS.',
    keyConcepts: [
      'Client State vs. Server State: Separating ephemeral UI state (modals, themes) from asynchronous server cache (caching, invalidation, optimistic updates).',
      'Context API & Performance Boundaries: Preventing unnecessary subtree re-renders by splitting state/dispatch contexts or colocation.',
      'Utility-First Design Tokens: Building consistent spacing, typography, and dark-mode systems with Tailwind CSS.',
      'Responsive & Accessible UI: Mobile-first breakpoints, keyboard navigation, and semantic ARIA attributes.'
    ],
    practicalExercise: 'Design a responsive multi-tab dashboard with accessible keyboard navigation and cleanly separated UI/server state.',
    quizFocus: 'Context re-render behavior, client vs. server state separation, and responsive Tailwind patterns.',
    detailedPointToPoint: [
      {
        heading: '1. State Architecture & Colocation',
        points: [
          'Keep state as close as possible to where it is used; lifting state globally too early couples unrelated components and triggers broad re-renders.',
          'When using React Context, every consumer re-renders whenever the context value reference changes—split fast-changing values from static callbacks.'
        ]
      },
      {
        heading: '2. Maintainable Utility-First Styling',
        points: [
          'Tailwind CSS compiles only the utility classes actually used in source files, keeping production CSS bundles tiny.',
          'Design mobile-first layouts using base classes for small screens and progressive sm:/md:/lg: modifiers for larger viewports.'
        ]
      }
    ]
  },
  {
    id: 'fs-5',
    phaseNumber: 5,
    title: 'Module 5: Node.js Async Queues & Event Loop',
    subtitle: 'Server-Side Runtime, Streams & Backpressure',
    duration: '1-2 Weeks',
    description: 'Deep-dive into Node.js non-blocking I/O, libuv thread pool behavior, Node streams with backpressure, and avoiding event-loop starvation.',
    keyConcepts: [
      'libuv & Non-Blocking I/O: How OS epoll/kqueue handles network sockets while the libuv thread pool handles DNS, fs, and crypto.',
      'Event Loop Phases & Starvation: Why CPU-heavy synchronous loops block all concurrent users and how Worker Threads offload heavy compute.',
      'Streams & Backpressure: Processing multi-gigabyte files or network payloads in chunks without exhausting process heap memory.',
      'Graceful Shutdown & Process Resilience: Handling SIGTERM/SIGINT to drain active HTTP connections cleanly.'
    ],
    practicalExercise: 'Trace how a CPU-bound endpoint blocks concurrent requests and refactor it using streams or worker isolation.',
    quizFocus: 'Node.js event loop phases, stream backpressure, and CPU-bound vs. I/O-bound scaling.',
    detailedPointToPoint: [
      {
        heading: '1. Event Loop Mechanics & Scaling',
        points: [
          'Because Node.js runs JavaScript on a single main thread, a synchronous 500ms computation stalls every other incoming HTTP request.',
          'Streams process data piece-by-piece using internal buffers; backpressure automatically pauses readable streams when slow writable destinations fall behind.'
        ]
      }
    ]
  },
  {
    id: 'fs-6',
    phaseNumber: 6,
    title: 'Module 6: Express RESTful API Architecture',
    subtitle: 'Middleware, Auth & Validation Pipelines',
    duration: '1-2 Weeks',
    description: 'Design production-grade REST APIs with layered middleware, stateless JWT authentication, schema validation, rate limiting, and centralized error handling.',
    keyConcepts: [
      'Middleware Pipeline Design: Ordering CORS, body parsing, authentication, and centralized 4-argument error handlers cleanly.',
      'REST Semantics & Idempotency: Using proper HTTP verbs, status codes (201, 400, 401, 403, 404, 409, 500), and idempotent PUT/DELETE design.',
      'Authentication & Password Security: Salted bcrypt/Argon2 hashing, short-lived JWTs, and signature verification.',
      'API Hardening: Request payload validation, rate limiting, and preventing sensitive stack traces from leaking in production.'
    ],
    practicalExercise: 'Design a layered Express route architecture (Routes → Controllers → Services) with centralized error handling and JWT middleware.',
    quizFocus: 'Express middleware ordering, HTTP status codes, and JWT authentication.',
    detailedPointToPoint: [
      {
        heading: '1. Layered API Design & Security',
        points: [
          'Separating HTTP transport (controllers) from business logic (services) makes endpoints testable and prevents duplicated database code.',
          'Never trust client-supplied user IDs in request bodies; always derive the acting user from the verified JWT or session on the server.',
          'Centralized error middleware ensures consistent JSON error payloads and prevents unhandled promise rejections from crashing the server.'
        ]
      }
    ]
  },
  {
    id: 'fs-7',
    phaseNumber: 7,
    title: 'Module 7: MongoDB Atlas & Schema Design',
    subtitle: 'Document Modeling, Indexing & Aggregations',
    duration: '1-2 Weeks',
    description: 'Model flexible yet performant NoSQL schemas in MongoDB, balancing embedding versus referencing, compound indexes, and aggregation pipelines.',
    keyConcepts: [
      'Embedding vs. Referencing: Deciding when to embed bounded subdocuments for single-read locality versus referencing unbounded 1-to-many collections.',
      'Indexing & Query Plans: Designing compound indexes (ESR rule: Equality, Sort, Range) to eliminate slow full-collection scans.',
      'Aggregation Pipelines: Transforming and joining documents server-side with $match, $group, $lookup, and $project.',
      'TTL Indexes & Schema Validation: Auto-expiring OTPs/sessions with TTL indexes and enforcing Mongoose validation.'
    ],
    practicalExercise: 'Design a MongoDB schema for users, courses, and test attempts with optimal compound and TTL indexes.',
    quizFocus: 'Embedding vs. referencing, ESR indexing rule, and aggregation pipelines.',
    detailedPointToPoint: [
      {
        heading: '1. Document Modeling & Index Performance',
        points: [
          'Data that is always read together and bounded in size (like user preferences) belongs embedded; unbounded arrays (like activity logs) should be referenced to avoid hitting the 16MB document limit.',
          'Every index speeds up reads at the cost of extra write overhead and RAM; always place Equality fields first, Sort fields second, and Range fields last in compound indexes.'
        ]
      }
    ]
  },
  {
    id: 'fs-8',
    phaseNumber: 8,
    title: 'Module 8: PostgreSQL Relational DB & SQL',
    subtitle: 'ACID Transactions, Joins & Normalization',
    duration: '1-2 Weeks',
    description: 'Master relational database modeling, normalization, ACID transaction isolation levels, complex SQL joins, and query optimization.',
    keyConcepts: [
      'Normalization & Foreign Keys: Eliminating update anomalies through 1NF/2NF/3NF and enforcing referential integrity at the database level.',
      'ACID Transactions & Isolation Levels: Preventing race conditions (dirty reads, phantom reads, lost updates) using atomic transactions and row-level locking.',
      'Joins, CTEs & Window Functions: Computing rankings, running totals, and multi-table reports cleanly in SQL.',
      'EXPLAIN ANALYZE: Reading query execution plans to spot sequential scans and N+1 query bottlenecks.'
    ],
    practicalExercise: 'Model an atomic financial transfer or seat-booking workflow using SQL transactions and row-level locks.',
    quizFocus: 'ACID properties, SQL joins/window functions, and N+1 query elimination.',
    detailedPointToPoint: [
      {
        heading: '1. Relational Integrity & Concurrency',
        points: [
          'Transactions guarantee all-or-nothing execution: if a debit succeeds and the corresponding credit fails, ROLLBACK restores consistent state.',
          'The N+1 query problem occurs when an application runs 1 query for a list of parents and N separate queries for their children; solve it with JOINs or batched IN queries.'
        ]
      }
    ]
  },
  {
    id: 'fs-9',
    phaseNumber: 9,
    title: 'Module 9: Redis Caching & Session Store',
    subtitle: 'In-Memory Speed, Eviction & Rate Limiting',
    duration: '1-2 Weeks',
    description: 'Accelerate fullstack applications with Redis in-memory data structures, cache-aside patterns, cache invalidation strategies, and distributed rate limiting.',
    keyConcepts: [
      'Cache-Aside & Write-Through Patterns: Coordinating Redis caches with primary databases while handling cache misses gracefully.',
      'Cache Stampede & Invalidation: Preventing thundering-herd database overload when popular keys expire simultaneously.',
      'Redis Data Structures: Using Strings, Hashes, Sorted Sets (leaderboards), and Lists for sub-millisecond operations.',
      'Distributed Rate Limiting & Sessions: Protecting APIs across horizontally scaled Node.js instances.'
    ],
    practicalExercise: 'Design a cache-aside layer with TTL jitter and a sliding-window API rate limiter.',
    quizFocus: 'Caching patterns, cache invalidation, and Redis data structures.',
    detailedPointToPoint: [
      {
        heading: '1. Caching Strategies & Failure Modes',
        points: [
          'In Cache-Aside, the application checks Redis first; on a miss, it queries the DB, populates Redis with a TTL, and returns the result.',
          'Adding slight random jitter to TTLs prevents thousands of keys from expiring at the exact same second (cache stampede).'
        ]
      }
    ]
  },
  {
    id: 'fs-10',
    phaseNumber: 10,
    title: 'Module 10: Docker Containerization & CI/CD',
    subtitle: 'Reproducible Builds & Automated Delivery',
    duration: '1-2 Weeks',
    description: 'Package fullstack applications into lean multi-stage Docker images, orchestrate local dependencies, and automate testing and deployment with CI/CD.',
    keyConcepts: [
      'Multi-Stage Docker Builds: Separating heavy build toolchains from minimal runtime images to shrink image size and attack surface.',
      'Layer Caching Optimization: Ordering COPY package.json and dependency installation before source code to maximize build cache hits.',
      'Container Networking & Volumes: Connecting frontend, backend, and database services cleanly while persisting stateful data.',
      'CI/CD Pipelines: Automating linting, type-checking, unit tests, and zero-downtime deployments on every pull request.'
    ],
    practicalExercise: 'Design a multi-stage Dockerfile for a React + Node.js monorepo and map out a CI pipeline.',
    quizFocus: 'Docker layer caching, multi-stage builds, and CI/CD automation.',
    detailedPointToPoint: [
      {
        heading: '1. Lean Containers & Automated Pipelines',
        points: [
          'A multi-stage build compiles TypeScript/Vite assets in a builder stage and copies only the compiled output into a minimal runtime stage.',
          'Never bake .env secrets into Docker image layers; inject configuration at runtime via environment variables or secret managers.'
        ]
      }
    ]
  },
  {
    id: 'fs-11',
    phaseNumber: 11,
    title: 'Module 11: 🎓 Full Course Comprehensive Certification Exam',
    subtitle: 'Final Master Certification Assessment',
    duration: 'Final Exam',
    description: 'Complete the master certification exam to earn your Acharya® Fullstack Web Developer Certification!',
    keyConcepts: [
      'Frontend Architecture: JavaScript event loop, TypeScript strictness, and React reconciliation.',
      'Backend & API Engineering: Node.js concurrency, Express middleware, and REST security.',
      'Data & Caching: MongoDB indexing, PostgreSQL ACID transactions, and Redis caching.',
      'DevOps & Delivery: Multi-stage Docker builds and CI/CD pipelines.'
    ],
    practicalExercise: 'Complete and pass the final fullstack certification exam with 60%+ accuracy.',
    quizFocus: 'Full curriculum web development benchmark.',
    isFinalCertification: true,
    detailedPointToPoint: [
      {
        heading: '1. Master Certification Assessment Overview',
        points: [
          'Tests end-to-end fullstack engineering judgment across browser internals, API security, database modeling, caching, and containerization.'
        ]
      }
    ]
  },
  {
    id: 'fs-12',
    phaseNumber: 12,
    title: 'Module 12: 🎙️ AI Voice Technical Mock Interview',
    subtitle: 'Live Interactive Voice Assessment',
    duration: '1-2 Hours',
    description: 'Undergo an AI-powered voice mock technical interview. The AI speaks technical questions out loud, transcribes your spoken answer, and provides instant audio evaluation!',
    keyConcepts: [
      'Runtime & Async Explanation: Walking through the event loop, React rendering, and Node.js streams verbally.',
      'Database & System Design Defense: Justifying SQL vs. NoSQL choices, indexing, and Redis caching.',
      'Real-Time Speech Evaluation: Receiving immediate feedback on clarity and technical precision.',
      'Interview Readiness: Preparing for fullstack engineering technical rounds.'
    ],
    practicalExercise: 'Complete a 5-question AI Voice Technical Mock Interview with speech recognition and text-to-speech feedback.',
    quizFocus: 'Live spoken response accuracy and technical depth.',
    isMockInterviewModule: true,
    detailedPointToPoint: [
      {
        heading: '1. AI Voice Mock Technical Interview Guidelines',
        points: [
          'Press the microphone button to start speaking your answer clearly.',
          'The AI transcribes your spoken answer and evaluates technical accuracy.',
          'If your answer is wrong or incomplete, the AI explains why and provides the complete correct answer.',
          'Complete all 5 technical interview questions to pass Module 12!'
        ]
      }
    ]
  }
];
