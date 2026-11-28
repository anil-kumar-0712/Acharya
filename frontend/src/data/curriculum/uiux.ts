import { LearningModule } from '../learningCurriculum';

export const UIUX_MODULES: LearningModule[] = [
  {
    id: 'design-1',
    phaseNumber: 1,
    title: 'Module 1: Visual Hierarchy & Grid Systems',
    subtitle: 'Spatial Rhythm, Balance & Gestalt Principles',
    duration: '1-2 Weeks',
    description: 'Master visual hierarchy, 8pt spatial grids, responsive column layouts, and Gestalt perception principles that guide user attention effortlessly.',
    keyConcepts: [
      'Visual Hierarchy & Scanning Patterns: Guiding eyes via size, weight, contrast, and whitespace along F-pattern and Z-pattern flows.',
      '8-Point Spatial Grid System: Establishing consistent padding, margins, and component rhythm across viewports.',
      'Gestalt Psychology in UI: Applying Proximity, Similarity, Closure, and Figure-Ground to group related controls intuitively.',
      'Responsive Column Grids: Adapting 12-column desktop layouts cleanly down to 8-column tablet and 4-column mobile grids.'
    ],
    practicalExercise: 'Redesign a cluttered dashboard screen using an 8pt spacing scale, 12-column grid, and clear Gestalt grouping.',
    quizFocus: 'Gestalt principles, 8pt grid math, and visual hierarchy cues.',
    detailedPointToPoint: [
      {
        heading: '1. Spatial Structure & Perceptual Grouping',
        points: [
          'Whitespace is an active design element, not empty space: increasing outer padding around a card while tightening inner spacing visually groups related data.',
          'When everything on a screen is bold and bright, nothing stands out—establish a clear primary, secondary, and tertiary visual hierarchy.'
        ]
      }
    ]
  },
  {
    id: 'design-2',
    phaseNumber: 2,
    title: 'Module 2: Typography Geometry & Color Contrast',
    subtitle: 'Modular Type Scales & WCAG Accessibility',
    duration: '1-2 Weeks',
    description: 'Build legible, accessible typographic hierarchies and semantic color palettes compliant with WCAG 2.1 AA/AAA contrast standards.',
    keyConcepts: [
      'Modular Type Scales: Pairing harmonious heading-to-body ratios, line-heights (1.4–1.6 for body), and optimal measure (45–75 characters).',
      'Semantic Color Architecture: Separating brand accents, neutral surfaces, and feedback states (success, warning, danger).',
      'WCAG Contrast & Colorblindness: Meeting 4.5:1 normal text and 3:1 large text contrast ratios and never relying on color alone.',
      'Dark-Mode Surface Elevation: Using subtle luminance steps and hairline borders instead of heavy drop shadows.'
    ],
    practicalExercise: 'Audit a UI palette for WCAG AA contrast compliance and build a modular dark-mode typography scale.',
    quizFocus: 'WCAG contrast ratios, line-length readability, and dark-mode surface hierarchy.',
    detailedPointToPoint: [
      {
        heading: '1. Legibility, Contrast & Accessible Color',
        points: [
          'Pure #FFFFFF text on pure #000000 backgrounds can cause halation eye strain; slightly softened off-whites on deep tinted surfaces improve comfort.',
          'Always pair status colors with icons or text labels so colorblind users can distinguish error, warning, and success states.'
        ]
      }
    ]
  },
  {
    id: 'design-3',
    phaseNumber: 3,
    title: 'Module 3: Information Architecture & Sitemaps',
    subtitle: 'Mental Models, Taxonomy & Navigation',
    duration: '1-2 Weeks',
    description: 'Organize complex product ecosystems into intuitive navigation hierarchies using card sorting, mental models, and clear labeling.',
    keyConcepts: [
      'User Mental Models: Structuring navigation around user goals rather than internal company org charts.',
      'Card Sorting & Tree Testing: Validating category labels and findability before building visual screens.',
      'Navigation Patterns: Choosing between top bars, sidebars, breadcrumbs, and progressive disclosure for deep workflows.',
      'Microcopy & Labeling: Writing concise, action-oriented labels that eliminate ambiguity.'
    ],
    practicalExercise: 'Conduct a tree test and restructure a multi-role SaaS navigation sitemap.',
    quizFocus: 'Card sorting, progressive disclosure, and mental-model alignment.',
    detailedPointToPoint: [
      {
        heading: '1. Structuring Findable Products',
        points: [
          'Flat, shallow hierarchies with clear categorization outperform deep nested menus that force users to guess where features live.',
          'Progressive disclosure reveals advanced options only when needed, keeping primary workflows clean for beginners.'
        ]
      }
    ]
  },
  {
    id: 'design-4',
    phaseNumber: 4,
    title: 'Module 4: User Flow Diagramming & Decision Trees',
    subtitle: 'End-to-End Journeys & Edge-State Mapping',
    duration: '1-2 Weeks',
    description: 'Map complete user journeys including happy paths, empty states, validation errors, loading skeletons, and recovery loops.',
    keyConcepts: [
      'Task Flows vs. User Flows: Modeling linear single-goal paths versus branching multi-decision journeys.',
      'Designing All Five UI States: Ideal, Empty, Loading, Partial, and Error states for every screen.',
      'Friction & Drop-Off Audits: Eliminating unnecessary form fields, forced signups, and dead-end error screens.',
      'Recovery & Undo Patterns: Replacing scary confirmation modals with forgiving undo actions where appropriate.'
    ],
    practicalExercise: 'Diagram a complete onboarding and verification user flow covering all empty, loading, and error recovery states.',
    quizFocus: 'Branching user flows, 5 UI states, and friction reduction.',
    detailedPointToPoint: [
      {
        heading: '1. Designing Beyond the Happy Path',
        points: [
          'Most real-world UX frustration happens in edge cases: empty dashboards, expired OTPs, slow networks, and unclear validation messages.',
          'Empty states should educate users on what belongs there and provide a single clear primary call-to-action.'
        ]
      }
    ]
  },
  {
    id: 'design-5',
    phaseNumber: 5,
    title: 'Module 5: Low-Fidelity Wireframing in Figma',
    subtitle: 'Rapid Structural Iteration & Layout Critique',
    duration: '1-2 Weeks',
    description: 'Explore multiple layout directions rapidly using low-fidelity wireframes to validate flow and hierarchy before investing in polish.',
    keyConcepts: [
      'Divergent Exploration: Sketching 3–5 distinct layout solutions before converging on one direction.',
      'Content-First Wireframing: Using realistic copy lengths and real data constraints instead of Lorem Ipsum.',
      'Affordances & Signifiers: Making interactive elements unmistakably clickable without visual clutter.',
      'Structured Design Critique: Separating subjective taste from objective usability and goal alignment.'
    ],
    practicalExercise: 'Create three divergent low-fidelity wireframe layouts for a learning module card and critique trade-offs.',
    quizFocus: 'Low-fidelity iteration, realistic content testing, and affordance design.',
    detailedPointToPoint: [
      {
        heading: '1. Speed & Structural Clarity',
        points: [
          'Testing with real-length headlines and edge-case names early prevents layouts from breaking when real data arrives.',
          'Grayscale wireframes keep stakeholder feedback focused on information hierarchy and flow rather than premature color debates.'
        ]
      }
    ]
  },
  {
    id: 'design-6',
    phaseNumber: 6,
    title: 'Module 6: Figma Auto-Layout & Design Systems',
    subtitle: 'Fluid Constraints & Component Architecture',
    duration: '1-2 Weeks',
    description: 'Build responsive, developer-ready Figma layouts using nested Auto-Layout, hug/fill resizing rules, and shared system foundations.',
    keyConcepts: [
      'Auto-Layout Mechanics: Mastering direction, gap, padding, and Hug vs. Fill vs. Fixed resizing behaviors.',
      'Responsive Constraints: Designing components that stretch gracefully from 320px mobile to 1440px desktop.',
      'Atomic Design Hierarchy: Composing Tokens → Atoms → Molecules → Organisms cleanly.',
      'Slot & Composition Patterns: Building flexible card and modal shells without rigid one-off overrides.'
    ],
    practicalExercise: 'Build a responsive card and navigation bar using nested Auto-Layout with zero manual pixel nudging.',
    quizFocus: 'Hug vs. Fill behavior, responsive constraints, and Atomic Design.',
    detailedPointToPoint: [
      {
        heading: '1. Flexbox-Aligned Design',
        points: [
          'Figma Auto-Layout mirrors CSS Flexbox; designing with explicit gaps, padding, and Fill/Hug rules translates directly into clean frontend code.',
          'Use component composition rather than detaching instances so global updates propagate automatically.'
        ]
      }
    ]
  },
  {
    id: 'design-7',
    phaseNumber: 7,
    title: 'Module 7: Component Variants & Token Systems',
    subtitle: 'Design Tokens & Multi-State Libraries',
    duration: '1-2 Weeks',
    description: 'Architect scalable Design Token hierarchies (primitive, semantic, component) and interactive component variant matrices.',
    keyConcepts: [
      'Three-Tier Design Tokens: Mapping Primitive values → Semantic roles (surface-primary, text-danger) → Component tokens.',
      'Variant Matrices & Component Properties: Modeling Size, Hierarchy, State (Default, Hover, Focus, Disabled), and Icon slots cleanly.',
      'Multi-Brand & Theme Switching: Supporting light/dark modes seamlessly via semantic token aliasing.',
      'Governance & Documentation: Defining when to add a variant versus composing a new component.'
    ],
    practicalExercise: 'Create a semantic color/spacing token collection and a multi-state Button + Input component set.',
    quizFocus: 'Primitive vs. semantic tokens, variant properties, and theme aliasing.',
    detailedPointToPoint: [
      {
        heading: '1. Token Scalability',
        points: [
          'Never bind components directly to raw hex codes like #F43F5E; bind to semantic tokens like color.accent.primary so rebranding or theming takes minutes.',
          'Expose boolean and instance-swap properties to reduce combinatorial explosion in variant matrices.'
        ]
      }
    ]
  },
  {
    id: 'design-8',
    phaseNumber: 8,
    title: 'Module 8: Dark-Glass UI Styling & Micro-Interactions',
    subtitle: 'Depth, Motion & Tactile Feedback',
    duration: '1-2 Weeks',
    description: 'Craft refined dark-glass surfaces, purposeful micro-interactions, and accessible motion respecting reduced-motion preferences.',
    keyConcepts: [
      'Layered Depth & Glassmorphism: Balancing backdrop blur, translucent surface alpha, and crisp 1px inner highlights without hurting legibility.',
      'Purposeful Motion & Easing: Using fast ease-out entrances (150–250ms) and spring physics to clarify spatial transitions.',
      'Tactile Micro-Interactions: Providing immediate visual confirmation on hover, focus-visible rings, and loading states.',
      'Prefers-Reduced-Motion: Offering subtle opacity crossfades for motion-sensitive users.'
    ],
    practicalExercise: 'Design a dark-glass modal and interactive button system with accessible focus rings and micro-interaction timing.',
    quizFocus: 'Glassmorphism legibility, easing curves, and reduced-motion accessibility.',
    detailedPointToPoint: [
      {
        heading: '1. Restraint in Visual Polish',
        points: [
          'Overusing blur and transparency over busy backgrounds destroys text contrast; keep blurred surfaces subtle and pair them with high-contrast foreground text.',
          'Animation should orient the user and confirm state changes—never block fast keyboard or pointer workflows with sluggish transitions.'
        ]
      }
    ]
  },
  {
    id: 'design-9',
    phaseNumber: 9,
    title: 'Module 9: High-Fidelity Smart Animate Prototypes',
    subtitle: 'Interactive Flows & Realistic Validation',
    duration: '1-2 Weeks',
    description: 'Connect high-fidelity screens into realistic interactive prototypes with stateful transitions, overlays, and scroll behaviors.',
    keyConcepts: [
      'Interactive Component States: Wiring hover, toggle, and tab switches directly inside components to avoid spaghetti prototype noodles.',
      'Smart Animate Continuity: Matching layer names and hierarchy across frames for smooth morphing transitions.',
      'Overlays, Drawers & Scroll Regions: Simulating sticky headers, modal backdrops, and scrollable feeds authentically.',
      'Prototype Scoping: Building just enough fidelity to answer specific usability questions.'
    ],
    practicalExercise: 'Build an interactive multi-tab portal prototype with modal transitions and stateful tab indicators.',
    quizFocus: 'Interactive components, Smart Animate layer matching, and prototype scoping.',
    detailedPointToPoint: [
      {
        heading: '1. High-Signal Prototyping',
        points: [
          'Smart Animate interpolates position, size, and opacity only when layer names match across source and destination frames.',
          'Use interactive component states for micro-interactions so your main flow canvas remains clean and readable.'
        ]
      }
    ]
  },
  {
    id: 'design-10',
    phaseNumber: 10,
    title: 'Module 10: Usability Testing & Dev Handoff Specs',
    subtitle: 'Empirical Validation & Engineering Collaboration',
    duration: '1-2 Weeks',
    description: 'Run moderated and unmoderated usability tests, synthesize System Usability Scale (SUS) metrics, and deliver seamless developer handoff specs.',
    keyConcepts: [
      'Task-Based Usability Testing: Giving participants realistic scenarios without leading hints and observing where hesitation occurs.',
      'Quantitative UX Metrics: Measuring Task Completion Rate, Time on Task, Error Rate, and System Usability Scale (SUS).',
      'Developer Handoff Excellence: Annotating responsive behavior, edge states, focus order, and token names.',
      'Design QA & Implementation Reviews: Partnering with frontend engineers to polish spacing, states, and responsiveness in staging.'
    ],
    practicalExercise: 'Write a 5-task usability test protocol and prepare a complete dev handoff checklist for a feature.',
    quizFocus: 'Usability test facilitation, SUS metrics, and developer handoff specifications.',
    detailedPointToPoint: [
      {
        heading: '1. Closing the Loop with Users & Engineers',
        points: [
          'Testing with just 5 representative users typically uncovers the vast majority of major usability blockers.',
          'Great handoff is a continuous conversation from kickoff through Design QA—not throwing a static link over the wall at the end.'
        ]
      }
    ]
  },
  {
    id: 'design-11',
    phaseNumber: 11,
    title: 'Module 11: 🎓 Full Course Comprehensive Certification Exam',
    subtitle: 'Final Master Certification Assessment',
    duration: 'Final Exam',
    description: 'Complete the master certification exam to earn your Acharya® UI/UX Designer Certification!',
    keyConcepts: [
      'Visual & Accessibility Foundations: Gestalt, 8pt grids, modular typography, and WCAG contrast.',
      'UX Architecture & Flows: Information architecture, user flows, and all 5 UI states.',
      'Design Systems & Motion: Auto-Layout, semantic tokens, variants, and micro-interactions.',
      'Validation & Delivery: Interactive prototyping, usability testing, and dev handoff.'
    ],
    practicalExercise: 'Complete and pass the final design certification exam with 60%+ accuracy.',
    quizFocus: 'Full design curriculum benchmark.',
    isFinalCertification: true,
    detailedPointToPoint: [
      {
        heading: '1. Master Certification Assessment Overview',
        points: [
          'Tests end-to-end UI/UX mastery across visual hierarchy, accessibility, information architecture, design systems, and usability testing.'
        ]
      }
    ]
  },
  {
    id: 'design-12',
    phaseNumber: 12,
    title: 'Module 12: 🎙️ AI Voice Technical Mock Interview',
    subtitle: 'Live Interactive Voice Assessment',
    duration: '1-2 Hours',
    description: 'Undergo an AI-powered voice mock technical interview. The AI speaks technical questions out loud, transcribes your spoken answer, and provides instant audio evaluation!',
    keyConcepts: [
      'Design Rationale Defense: Explaining hierarchy, WCAG accessibility, and information architecture trade-offs.',
      'Design System Fluency: Articulating semantic tokens, Auto-Layout, and engineering handoff.',
      'Real-Time Speech Evaluation: Receiving immediate feedback on clarity and UX depth.',
      'Interview Readiness: Preparing for Product Designer & UI/UX Engineer interviews.'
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
