module.exports = {
  slug: 'mobile-app-developer',
  title: 'Mobile App Developer (Android, iOS & Cross-Platform)',
  category: 'Software Development',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Build fast, offline-capable mobile applications for Android and iOS using Kotlin/Jetpack Compose, Flutter or React Native, local persistence, and app-store release pipelines.',
  requiredSkills: [
    'Kotlin / Dart / TypeScript',
    'Mobile UI & Navigation',
    'State Management',
    'REST & GraphQL Integration',
    'Offline Storage (SQLite/Room)',
    'Authentication & Secure Storage',
    'Testing & Profiling',
    'Play Store / App Store Release'
  ],
  tags: ['software', 'creative', 'mobile', 'ui'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Android Developer (Kotlin)',
      'Flutter / React Native Developer',
      'iOS Developer (Swift)',
      'Mobile Software Engineer'
    ],
    certifications: [
      'Google Associate Android Developer (Kotlin)',
      'Meta React Native Specialization',
      'App Development with Swift Certification'
    ],
    typicalEmployers: [
      'Consumer Super-Apps (Swiggy, Zomato, PhonePe, Cred, Dream11)',
      'Mobile-First Startups & Product Studios',
      'Global Tech & Digital Consultancies (Thoughtworks, TCS Digital, Infosys)'
    ],
    entryRoute: 'Pick one primary stack (Kotlin/Compose or Flutter/React Native), ship 2–3 polished apps with offline sync and clean state management, and publish at least one to Play Store internal testing or APK release.',
    futureOutlook: 'India is a mobile-first market where UPI, quick commerce, and fintech apps demand high-frame-rate UIs, offline reliability, and strong mobile security.'
  },
  levels: [
    {
      level: 1,
      title: 'Mobile Foundations & Modern UI',
      description: 'Language fundamentals, mobile lifecycle, and declarative UI layouts.',
      topics: [
        {
          id: 'mob-lang-core',
          title: 'Kotlin / TypeScript / Dart Language Essentials',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Master null-safety, async/await or coroutines, immutable data classes, and functional collection operators for mobile codebases.',
          whyItMatters: 'Null-pointer crashes and blocked UI threads are the #1 cause of 1-star app reviews.',
          prerequisites: [],
          skills: ['Kotlin', 'Dart', 'TypeScript'],
          concepts: ['Null safety & sealed classes', 'Async/await & structured coroutines', 'Immutability & pure state updates'],
          resources: [
            { title: 'Kotlin Official Docs', type: 'documentation', url: 'https://kotlinlang.org/docs/home.html' },
            { title: 'Dart Language Tour', type: 'documentation', url: 'https://dart.dev/language' }
          ],
          practiceIdeas: ['Implement a debounced search filter using Kotlin Coroutines Flow or Dart Streams']
        },
        {
          id: 'mob-declarative-ui',
          title: 'Declarative Mobile UI & Responsive Layouts',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Build adaptive layouts, lists (LazyColumn/FlatList/ListView), theming, dark mode, and accessible touch targets across screen sizes.',
          whyItMatters: 'Android/iOS span hundreds of screen densities, notches, and font-scaling settings.',
          prerequisites: [],
          skills: ['Jetpack Compose', 'Flutter', 'React Native'],
          concepts: ['Constraint/Flex layout trees', 'Virtualizing long lists', 'Material 3 & Cupertino guidelines'],
          resources: [
            { title: 'Android Jetpack Compose Docs', type: 'documentation', url: 'https://developer.android.com/compose' },
            { title: 'Flutter Widget Catalog', type: 'documentation', url: 'https://docs.flutter.dev/ui' }
          ],
          practiceIdeas: ['Build a responsive 2-tab feed and detail screen supporting dark mode and font scaling']
        }
      ]
    },
    {
      level: 2,
      title: 'Navigation, State & Networking',
      description: 'App navigation stacks, unidirectional state flow, and resilient API clients.',
      topics: [
        {
          id: 'mob-navigation',
          title: 'Navigation Stacks, Deep Links & App Lifecycle',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Manage bottom tabs, nested stack navigation, deep links (App Links / Universal Links), and foreground/background lifecycle events.',
          whyItMatters: 'Broken back-button behaviour or lost state on rotation ruins user trust immediately.',
          prerequisites: ['mob-declarative-ui'],
          skills: ['Mobile Navigation', 'Deep Linking', 'App Lifecycle'],
          concepts: ['Back stack & state preservation', 'URI deep linking', 'Lifecycle-aware observers'],
          resources: [
            { title: 'Android Navigation Docs', type: 'documentation', url: 'https://developer.android.com/guide/navigation' },
            { title: 'React Navigation Docs', type: 'documentation', url: 'https://reactnavigation.org/docs/getting-started' }
          ],
          practiceIdeas: ['Configure deep links that open a specific product detail screen from a browser URL']
        },
        {
          id: 'mob-state',
          title: 'Unidirectional State Management (MVVM / Riverpod / Redux)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Separate UI from business logic using ViewModels/StateFlow, Riverpod/Bloc, or Zustand/Redux Toolkit with loading/error/data states.',
          whyItMatters: 'Clean state separation makes mobile apps testable and prevents race conditions.',
          prerequisites: ['mob-lang-core', 'mob-declarative-ui'],
          skills: ['MVVM', 'State Management', 'Clean Architecture'],
          concepts: ['Unidirectional data flow', 'Sealed UI states (Loading/Success/Error)', 'Dependency injection'],
          resources: [
            { title: 'Android App Architecture Guide', type: 'documentation', url: 'https://developer.android.com/topic/architecture' }
          ],
          practiceIdeas: ['Refactor a multi-screen form wizard into a single ViewModel with unit-tested state transitions']
        },
        {
          id: 'mob-networking',
          title: 'REST APIs, Caching & Resilient Networking',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Integrate Retrofit/Dio/Fetch with auth token refresh interceptors, pagination, timeouts, and exponential retry.',
          whyItMatters: 'Mobile networks drop constantly on trains and 4G/5G handoffs.',
          prerequisites: ['mob-state'],
          skills: ['REST APIs', 'HTTP Interceptors', 'Pagination'],
          concepts: ['Auth refresh interceptors', 'Infinite scroll pagination', 'Request cancellation on screen exit'],
          resources: [
            { title: 'React Native Networking', type: 'documentation', url: 'https://reactnative.dev/docs/network' }
          ],
          practiceIdeas: ['Implement an HTTP interceptor that refreshes an expired JWT once and replays queued requests']
        }
      ]
    },
    {
      level: 3,
      title: 'Offline Storage, Native APIs & Security',
      description: 'Local databases, background sync, device hardware, and mobile security.',
      topics: [
        {
          id: 'mob-offline-db',
          title: 'Offline-First Persistence (SQLite / Room / Drift)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Store structured data locally with Room/SQLite/WatermelonDB, implement single-source-of-truth caching, and queue offline mutations.',
          whyItMatters: 'Users expect apps to open instantly from cache and work in low-connectivity areas.',
          prerequisites: ['mob-networking'],
          skills: ['SQLite', 'Offline-First', 'Local Caching'],
          concepts: ['Single source of truth (DB -> UI)', 'Schema migrations', 'Optimistic updates & sync queue'],
          resources: [
            { title: 'Android Room Persistence', type: 'documentation', url: 'https://developer.android.com/training/data-storage/room' }
          ],
          practiceIdeas: ['Build an offline-capable expense tracker that syncs pending entries when connectivity returns']
        },
        {
          id: 'mob-native-apis',
          title: 'Device Hardware, Permissions & Push Notifications',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Request runtime permissions gracefully, integrate camera/location/biometrics, and handle FCM/APNs push notifications.',
          whyItMatters: 'Mobile apps stand apart from web apps through camera, GPS, biometrics, and timely notifications.',
          prerequisites: ['mob-navigation'],
          skills: ['Permissions', 'Push Notifications', 'Biometrics'],
          concepts: ['Just-in-time permission rationale', 'Foreground vs background FCM payloads', 'Platform channels / native modules'],
          resources: [
            { title: 'Android Permissions Guide', type: 'documentation', url: 'https://developer.android.com/guide/topics/permissions/overview' }
          ],
          practiceIdeas: ['Add biometric lock (FaceID/Fingerprint) with graceful PIN fallback']
        },
        {
          id: 'mob-security',
          title: 'Mobile App Security & Secure Storage',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Protect tokens in Keychain/EncryptedSharedPreferences, enforce HTTPS/TLS pinning awareness, and avoid hardcoded secrets.',
          whyItMatters: 'Mobile binaries can be decompiled; storing secrets in plaintext JS/Kotlin exposes user accounts.',
          prerequisites: ['mob-networking'],
          skills: ['Mobile Security', 'Keychain / Keystore', 'OWASP MASVS'],
          concepts: ['Keystore / Keychain token storage', 'Code obfuscation (R8/ProGuard)', 'OWASP Mobile Top 10'],
          resources: [
            { title: 'Android Security Best Practices', type: 'documentation', url: 'https://developer.android.com/privacy-and-security/security-tips' }
          ],
          practiceIdeas: ['Audit an app bundle with jadx/apk-analyzer to verify no API keys or debug logs leak']
        }
      ]
    },
    {
      level: 4,
      title: 'Animations, Performance & Testing',
      description: '60/120fps rendering, memory profiling, and automated UI/unit tests.',
      topics: [
        {
          id: 'mob-performance',
          title: 'Rendering Performance, Memory Leaks & Profiling',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Eliminate jank, unnecessary recompositions/re-renders, oversized bitmaps, and memory leaks using Flipper/Android Profiler/DevTools.',
          whyItMatters: 'Dropped frames and ANRs (Application Not Responding) directly hurt Play Store rankings.',
          prerequisites: ['mob-state', 'mob-offline-db'],
          skills: ['Profiling', 'Frame Rate Optimization', 'Memory Management'],
          concepts: ['UI thread vs background thread budgets (16ms/8ms)', 'Image caching & downsampling', 'Leak detection'],
          resources: [
            { title: 'Flutter Performance Best Practices', type: 'documentation', url: 'https://docs.flutter.dev/perf/best-practices' }
          ],
          practiceIdeas: ['Profile a scrolling feed with 500 images and eliminate frame drops']
        },
        {
          id: 'mob-testing',
          title: 'Unit, Widget/Component & E2E Mobile Testing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Write fast unit tests for ViewModels/reducers, component/widget tests with mocked repositories, and E2E flows with Maestro or Espresso.',
          whyItMatters: 'Mobile releases have slow store review cycles; catching regressions before release is critical.',
          prerequisites: ['mob-state'],
          skills: ['Unit Testing', 'Widget Testing', 'E2E Testing'],
          concepts: ['Mocking repositories & network', 'Golden/snapshot UI tests', 'E2E smoke flows'],
          resources: [
            { title: 'Flutter Testing Docs', type: 'documentation', url: 'https://docs.flutter.dev/testing/overview' }
          ],
          practiceIdeas: ['Achieve 80%+ unit test coverage on your state/repository layer']
        }
      ]
    },
    {
      level: 5,
      title: 'CI/CD & Store Distribution',
      description: 'Signing, Fastlane/EAS builds, crash reporting, and Play Store / App Store release.',
      topics: [
        {
          id: 'mob-cicd-release',
          title: 'App Signing, CI/CD & Store Release Pipelines',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Configure release keystores, AAB/IPA builds, staged rollouts, Crashlytics/Sentry monitoring, and OTA updates.',
          whyItMatters: 'Shipping reliably to real users completes the mobile engineering lifecycle.',
          prerequisites: ['mob-testing', 'mob-security'],
          skills: ['CI/CD', 'App Signing', 'Crash Monitoring'],
          concepts: ['Keystore & provisioning profiles', 'Staged rollouts & feature flags', 'Symbolicated crash reports'],
          resources: [
            { title: 'Android App Publishing Guide', type: 'documentation', url: 'https://developer.android.com/studio/publish' }
          ],
          practiceIdeas: ['Set up a GitHub Actions workflow that runs tests and builds a signed release APK/AAB']
        },
        {
          id: 'mob-ios-ecosystem',
          title: 'iOS SwiftUI & Platform Interop Essentials',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand SwiftUI state (@Observable), Xcode signing, and bridging native Swift modules for cross-platform teams.',
          whyItMatters: 'Cross-platform engineers frequently debug iOS-specific build, permission, and layout issues.',
          prerequisites: ['mob-declarative-ui'],
          skills: ['SwiftUI', 'Xcode', 'iOS Interop'],
          concepts: ['SwiftUI @Observable state', 'Info.plist permissions', 'CocoaPods / Swift Package Manager'],
          resources: [
            { title: 'Apple SwiftUI Tutorials', type: 'documentation', url: 'https://developer.apple.com/tutorials/swiftui' }
          ],
          practiceIdeas: ['Build a small SwiftUI settings & list view or inspect an iOS Info.plist permission flow']
        }
      ]
    },
    {
      level: 6,
      title: 'Advanced Mobile Architecture & Polish',
      description: 'Modularization, accessibility, animations, and crash-free monitoring.',
      topics: [
        {
          id: 'mob-animations',
          title: 'Gesture-Driven Animations & Micro-Interactions',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Implement smooth spring physics, shared-element transitions, and gesture-driven bottom sheets on the UI/render thread.',
          whyItMatters: 'Fluid motion makes mobile apps feel native and responsive rather than web-wrapped.',
          prerequisites: ['mob-declarative-ui', 'mob-performance'],
          skills: ['Mobile Animations', 'Gestures', '60fps Motion'],
          concepts: ['Spring & easing curves', 'Shared element transitions', 'Worklet / UI-thread animations'],
          resources: [
            { title: 'Flutter Animations Overview', type: 'documentation', url: 'https://docs.flutter.dev/ui/animations' }
          ],
          practiceIdeas: ['Build a swipe-to-dismiss card stack or smooth expandable bottom sheet']
        },
        {
          id: 'mob-a11y-i18n',
          title: 'Mobile Accessibility, Localization & Modularization',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Support TalkBack/VoiceOver semantics, dynamic font scaling, multi-language RTL/LTR localization, and feature-module splitting.',
          whyItMatters: 'Accessible, localized apps reach global and diverse Indian regional-language users cleanly.',
          prerequisites: ['mob-declarative-ui'],
          skills: ['Mobile Accessibility', 'Localization (i18n)', 'Feature Modules'],
          concepts: ['Semantic content descriptions', 'ARB/strings.xml localization', 'Feature-based code modularization'],
          resources: [
            { title: 'Android Accessibility Guide', type: 'documentation', url: 'https://developer.android.com/guide/topics/ui/accessibility' }
          ],
          practiceIdeas: ['Audit an app with TalkBack/Accessibility Scanner and add Hindi/English string localization']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Habit & Pomodoro Tracker with Local Persistence & Notifications',
      difficulty: 'easy',
      description: 'Build a clean mobile habit tracker featuring custom streak calendars, local SQLite/Room storage, dark mode, and scheduled local reminders.',
      whyBuildIt: 'Covers declarative UI, local persistence, and lifecycle-safe timers without backend complexity.',
      estimatedTime: '1 week',
      technologies: ['Kotlin / Flutter / React Native', 'SQLite / Room', 'Local Notifications'],
      skillsLearned: ['Declarative UI', 'Local Persistence', 'State Management'],
      features: ['Daily habit check-in & streak counter', 'Pomodoro focus timer', 'Dark/Light theme toggle', 'Offline SQLite storage'],
      developmentSteps: [
        'Design habit and check-in entity schemas in SQLite/Room/Drift',
        'Build the home dashboard with animated progress rings and swipe-to-complete',
        'Implement a ViewModel/Bloc managing habit streaks and Pomodoro countdowns',
        'Schedule daily local reminder notifications with runtime permission handling',
        'Add unit tests for streak calculation across midnight boundaries',
        'Package a debug/release APK and document screenshots in README'
      ],
      relatedTopicIds: ['mob-declarative-ui', 'mob-state', 'mob-offline-db']
    },
    {
      title: 'Offline-First Expense & Split-Bill Ledger',
      difficulty: 'easy',
      description: 'Develop a mobile expense manager that works 100% offline with category charts, CSV export, and biometric app lock.',
      whyBuildIt: 'Demonstrates local-first architecture, chart rendering, and mobile security best practices.',
      estimatedTime: '1-2 weeks',
      technologies: ['Flutter / React Native', 'SQLite', 'Biometric Auth'],
      skillsLearned: ['Offline-First Design', 'Biometric Security', 'Data Visualization'],
      features: ['Add/edit/filter expenses offline', 'Monthly category breakdown chart', 'Biometric lock screen', 'CSV export share sheet'],
      developmentSteps: [
        'Create relational SQLite tables for expenses and categories with migration scripts',
        'Build responsive transaction list with virtualized scrolling and search',
        'Implement monthly aggregation queries and render a clean category chart',
        'Integrate device biometric authentication using Keystore/Keychain flag',
        'Add native share-sheet export for monthly CSV reports',
        'Write widget/component tests for expense validation and totals'
      ],
      relatedTopicIds: ['mob-offline-db', 'mob-native-apis', 'mob-security']
    },
    {
      title: 'Campus Transit & Live Bus Tracker with Maps & Caching',
      difficulty: 'medium',
      description: 'Create a mobile transit app displaying live route maps, ETA countdowns, offline timetable caching, and deep-linked stop sharing.',
      whyBuildIt: 'Combines networking, caching, location permissions, and deep linking in a real student-relevant app.',
      estimatedTime: '2-3 weeks',
      technologies: ['Kotlin / React Native', 'REST API', 'Maps SDK', 'Deep Links'],
      skillsLearned: ['Resilient Networking', 'Location Permissions', 'Deep Linking'],
      features: ['Interactive route & stop map', 'Offline-cached bus schedules', 'Favorite stops with ETA alerts', 'Shareable deep-link URLs per stop'],
      developmentSteps: [
        'Build or mock a paginated GTFS/transit REST API with route and ETA endpoints',
        'Implement single-source-of-truth caching so schedules load instantly offline',
        'Request foreground location permission with rationale dialog to center on nearest stop',
        'Configure App Links / Universal Links so shared stop URLs open directly in-app',
        'Add pull-to-refresh and graceful offline banner on network drop',
        'Profile map & list scrolling to maintain smooth 60fps'
      ],
      relatedTopicIds: ['mob-navigation', 'mob-networking', 'mob-native-apis']
    },
    {
      title: 'Authenticated E-Commerce App with Cart Sync & Token Refresh',
      difficulty: 'medium',
      description: 'Build a multi-screen shopping app with JWT access/refresh token rotation, infinite-scroll product catalog, offline cart persistence, and E2E tests.',
      whyBuildIt: 'Mirrors real production consumer-app architecture: auth interceptors, pagination, and state sync.',
      estimatedTime: '2-3 weeks',
      technologies: ['React Native / Flutter', 'REST API', 'Encrypted Storage', 'Maestro / Espresso'],
      skillsLearned: ['JWT Refresh Interceptors', 'Infinite Pagination', 'E2E Testing'],
      features: ['Encrypted token storage & auto-refresh', 'Paginated search & category filters', 'Persistent cart synced on login', 'Automated E2E checkout test'],
      developmentSteps: [
        'Implement secure login storing tokens in Keychain / EncryptedSharedPreferences',
        'Write an HTTP interceptor that queues concurrent 401s and refreshes the token once',
        'Build an infinite-scroll product grid with debounced search and skeleton loaders',
        'Persist cart items locally and merge with server cart upon authentication',
        'Write unit tests for cart/price reducers and API error handling',
        'Record and run an automated E2E login -> add-to-cart -> checkout smoke test'
      ],
      relatedTopicIds: ['mob-networking', 'mob-security', 'mob-testing']
    },
    {
      title: 'Real-Time Collaborative Field Notes & Sync Engine',
      difficulty: 'hard',
      description: 'Architect an offline-first field-inspection mobile app with local SQLite outbox queue, background conflict-free sync, camera photo compression, and CI/CD release pipeline.',
      whyBuildIt: 'A standout senior-level mobile project demonstrating background sync queues, media optimization, and automated store CI/CD.',
      estimatedTime: '4-5 weeks',
      technologies: ['Kotlin / Flutter', 'SQLite Outbox', 'WorkManager', 'CameraX', 'GitHub Actions'],
      skillsLearned: ['Offline Sync Queue', 'Media Compression', 'Mobile CI/CD'],
      features: ['Offline mutation outbox with exponential retry', 'Compressed camera photo attachments', 'Background sync worker', 'Automated signed AAB CI workflow'],
      developmentSteps: [
        'Design an outbox queue table storing pending creates/updates with client UUIDs',
        'Capture photos and downsample/compress to WebP/JPEG under 300KB off the UI thread',
        'Implement a background sync worker (WorkManager/BackgroundFetch) draining the outbox',
        'Handle server conflict resolution (last-write-wins or merge) cleanly in UI',
        'Profile memory during heavy image capture and eliminate leaks',
        'Configure GitHub Actions to run tests and produce signed release builds'
      ],
      relatedTopicIds: ['mob-offline-db', 'mob-performance', 'mob-testing', 'mob-cicd-release']
    }
  ],
  interviewPreparation: [
    'Explain the mobile app lifecycle (foreground, background, killed) and how you preserve user state.',
    'How does unidirectional data flow (MVVM / Bloc) prevent race conditions in async UI updates?',
    'How do you implement an auth token refresh interceptor when 5 API calls fail with 401 simultaneously?',
    'Explain how you design an offline-first app with single-source-of-truth local storage.',
    'What causes UI jank on mobile and how do you profile and fix slow list scrolling?',
    'Where should JWTs and sensitive user data be stored on Android and iOS, and why not AsyncStorage/SharedPreferences?',
    'Compare native (Kotlin/Swift) vs cross-platform (Flutter/React Native) tradeoffs for a startup.'
  ],
  recommendedResources: [
    { title: 'Android Developers Official Guides', type: 'documentation', url: 'https://developer.android.com/guide' },
    { title: 'Flutter Official Documentation', type: 'documentation', url: 'https://docs.flutter.dev/' },
    { title: 'React Native Official Docs', type: 'documentation', url: 'https://reactnative.dev/docs/getting-started' },
    { title: 'Apple SwiftUI Tutorials', type: 'documentation', url: 'https://developer.apple.com/tutorials/swiftui' }
  ]
};
