import { LearningModule } from '../learningCurriculum';

export const PRODUCT_MANAGEMENT_MODULES: LearningModule[] = [
  {
    id: 'pm-1',
    phaseNumber: 1,
    title: 'Module 1: Customer Discovery & User Research',
    subtitle: 'Uncovering Real Problems & Avoiding Bias',
    duration: '1-2 Weeks',
    description: 'Master qualitative and quantitative discovery techniques to validate user pain points before writing a single line of code.',
    keyConcepts: [
      'Non-Leading Interviews (The Mom Test): Asking about past behavior and concrete workflows instead of hypothetical future willingness to pay.',
      'Problem vs. Solution Space: Separating underlying user needs from premature feature requests.',
      'Continuous Discovery Habits: Running weekly customer touchpoints and Opportunity Solution Trees (OST).',
      'Synthesizing Qualitative Insights: Turning interview transcripts into themed pain-point clusters.'
    ],
    practicalExercise: 'Design a 10-question non-leading discovery interview script and map an Opportunity Solution Tree.',
    quizFocus: 'Bias-free customer interviews, problem vs. solution framing, and Opportunity Solution Trees.',
    detailedPointToPoint: [
      {
        heading: '1. Evidence-Based Discovery',
        points: [
          'Asking "Would you use an app that does X?" invites polite compliments rather than truth; ask "Walk me through the last time you tried to solve X."',
          'An Opportunity Solution Tree connects a clear business Outcome to customer Opportunities (pain points), candidate Solutions, and rapid Assumption Tests.'
        ]
      }
    ]
  },
  {
    id: 'pm-2',
    phaseNumber: 2,
    title: 'Module 2: Jobs-To-Be-Done & Persona Mapping',
    subtitle: 'Behavioral Motivation & Segmentation',
    duration: '1-2 Weeks',
    description: 'Frame product value around the functional, emotional, and social Jobs customers hire a product to accomplish.',
    keyConcepts: [
      'Jobs-To-Be-Done (JTBD) Theory: Focusing on stable underlying progress goals rather than transient demographic labels.',
      'Forces of Progress: Balancing Push of current pain and Pull of the new solution against Anxiety and Habit inertia.',
      'Behavioral Personas: Segmenting users by workflow frequency, technical sophistication, and decision authority.',
      'Buyer vs. End-User Dynamics: Navigating B2B procurement versus daily practitioner adoption.'
    ],
    practicalExercise: 'Write three JTBD statements and map the Four Forces of Progress for a switching user.',
    quizFocus: 'JTBD framing, Forces of Progress, and behavioral vs. demographic segmentation.',
    detailedPointToPoint: [
      {
        heading: '1. Understanding User Switching Behavior',
        points: [
          'Users only switch products when the combined Push of current frustration and Pull of the new solution outweigh switching Anxiety and existing Habit.',
          'In B2B SaaS, the economic buyer cares about ROI and compliance, while the end user cares about speed and frictionless daily workflows.'
        ]
      }
    ]
  },
  {
    id: 'pm-3',
    phaseNumber: 3,
    title: 'Module 3: North Star Metric & Funnel Analytics',
    subtitle: 'Measuring Value Delivery & Retention',
    duration: '1-2 Weeks',
    description: 'Define a meaningful North Star Metric, instrument AARRR pirate funnels, and diagnose activation and retention curves.',
    keyConcepts: [
      'North Star Metric (NSM) Design: Capturing core customer value delivered rather than vanity metrics like raw signups or pageviews.',
      'AARRR Pirate Funnel: Diagnosing drop-offs across Acquisition, Activation, Retention, Revenue, and Referral.',
      'Cohort Retention Analysis: Distinguishing true product-market fit (flattening retention curves) from leaky-bucket growth.',
      'Counter-Metrics & Guardrails: Pairing growth goals with quality metrics so teams do not game numbers.'
    ],
    practicalExercise: 'Define a North Star Metric, 3 input metrics, and 2 guardrail counter-metrics for a SaaS product.',
    quizFocus: 'North Star vs. vanity metrics, AARRR funnel diagnostics, and cohort retention.',
    detailedPointToPoint: [
      {
        heading: '1. Value Metrics & Cohort Retention',
        points: [
          'A strong North Star Metric reflects the moment users receive value, predicts long-term retention, and aligns product, engineering, and marketing.',
          'If cohort retention curves trend toward zero over time, increasing acquisition spend only accelerates churn—fix activation and core value first.'
        ]
      }
    ]
  },
  {
    id: 'pm-4',
    phaseNumber: 4,
    title: 'Module 4: SQL for Product Analytics',
    subtitle: 'Self-Serve Data Querying & Experimentation',
    duration: '1-2 Weeks',
    description: 'Analyze user funnels, retention cohorts, and A/B test outcomes using analytical reasoning and statistical rigor.',
    keyConcepts: [
      'Event Taxonomy Design: Structuring clean user_id, event_name, timestamp, and property schemas.',
      'Cohort & Funnel Aggregation: Grouping users by signup week and calculating step-to-step conversion rates.',
      'A/B Testing Fundamentals: Hypothesis formulation, sample size power, p-values, and avoiding peeking bias.',
      'Simpson’s Paradox & Segmentation: Why aggregate conversion lifts can reverse when segmented by platform or geography.'
    ],
    practicalExercise: 'Design an A/B test specification with primary metric, minimum detectable effect, guardrail metrics, and segmentation plan.',
    quizFocus: 'A/B testing rigor, funnel conversion math, and statistical pitfalls.',
    detailedPointToPoint: [
      {
        heading: '1. Experimentation & Data Integrity',
        points: [
          'Stopping an A/B test early the moment p < 0.05 appears (peeking) inflates false-positive rates dramatically; commit to a pre-calculated sample size.',
          'Always track guardrail metrics (latency, crash rate, unsubscribe rate) alongside the primary conversion metric.'
        ]
      }
    ]
  },
  {
    id: 'pm-5',
    phaseNumber: 5,
    title: 'Module 5: RICE & Kano Prioritization Frameworks',
    subtitle: 'Strategic Trade-Offs & Roadmap Sequencing',
    duration: '1-2 Weeks',
    description: 'Make defensible roadmap trade-offs under limited engineering capacity using RICE scoring, Kano classification, and Cost of Delay.',
    keyConcepts: [
      'RICE Scoring: Quantifying Reach, Impact, Confidence, and Effort to compare heterogeneous initiatives objectively.',
      'Kano Model Classification: Separating Must-Be basics, Performance linear satisfiers, and Delighters.',
      'Cost of Delay & WSJF: Prioritizing time-sensitive opportunities and dependencies.',
      'Saying "No" Strategically: Explaining trade-offs to stakeholders using shared strategic criteria.'
    ],
    practicalExercise: 'Score a 6-item product backlog using RICE and classify each feature on the Kano curve.',
    quizFocus: 'RICE formula, Kano categories, and stakeholder trade-off communication.',
    detailedPointToPoint: [
      {
        heading: '1. Structured Prioritization',
        points: [
          'Confidence in RICE penalizes unvalidated guesses (e.g., 50% confidence halves the score), incentivizing quick discovery before committing engineering sprints.',
          'Over time, Kano Delighters commoditize into Must-Be expectations—continuously invest in both core reliability and differentiated value.'
        ]
      }
    ]
  },
  {
    id: 'pm-6',
    phaseNumber: 6,
    title: 'Module 6: Authoring Product Requirement Docs (PRD)',
    subtitle: 'Alignment, Edge Cases & Acceptance Criteria',
    duration: '1-2 Weeks',
    description: 'Write crisp, unambiguous Product Requirement Documents that align design, engineering, and QA without micromanaging implementation.',
    keyConcepts: [
      'Problem Statement & Success Criteria: Grounding every PRD in user evidence, business goals, and measurable outcomes.',
      'Scope & Explicit Non-Goals: Preventing scope creep by documenting what is intentionally deferred.',
      'User Stories & Acceptance Criteria: Defining happy paths, empty states, error states, and permissions.',
      'Non-Functional Requirements: Specifying latency budgets, accessibility, privacy, and analytics instrumentation.'
    ],
    practicalExercise: 'Author a complete 1-page PRD with non-goals, edge cases, and testable acceptance criteria.',
    quizFocus: 'PRD structure, non-goals, and edge-case/acceptance criteria completeness.',
    detailedPointToPoint: [
      {
        heading: '1. Clarity Without Over-Prescription',
        points: [
          'A great PRD defines the "what" and "why" with crystal clarity while leaving the "how" (technical architecture) to engineering.',
          'Explicitly listing Non-Goals saves weeks of misaligned work and keeps launch milestones achievable.'
        ]
      }
    ]
  },
  {
    id: 'pm-7',
    phaseNumber: 7,
    title: 'Module 7: Agile Scrum & Sprint Planning',
    subtitle: 'Iterative Delivery, Velocity & Retrospectives',
    duration: '1-2 Weeks',
    description: 'Partner effectively with engineering teams through backlog refinement, sprint planning, risk mitigation, and continuous improvement.',
    keyConcepts: [
      'Backlog Refinement & Vertical Slicing: Breaking epics into thin, end-to-end deliverable user slices rather than horizontal technical layers.',
      'Story Points & Velocity: Measuring relative complexity and team capacity without weaponizing velocity as a productivity quota.',
      'Managing Tech Debt & Bugs: Balancing new feature delivery with platform health and developer velocity.',
      'Blameless Retrospectives: Turning delivery friction into concrete process experiments.'
    ],
    practicalExercise: 'Slice a large checkout epic into 4 vertical MVP increments and draft a sprint capacity plan.',
    quizFocus: 'Vertical slicing, velocity misuse, and tech debt prioritization.',
    detailedPointToPoint: [
      {
        heading: '1. Agile Execution & Healthy Engineering Partnerships',
        points: [
          'Vertical slices deliver testable user value every sprint, whereas horizontal slicing (all DB first, all UI last) hides integration risks until the end.',
          'Reserve a consistent allocation (e.g., 15–20%) each sprint for technical debt, reliability, and observability.'
        ]
      }
    ]
  },
  {
    id: 'pm-8',
    phaseNumber: 8,
    title: 'Module 8: Go-To-Market (GTM) Launch Strategy',
    subtitle: 'Positioning, Rollout Tiers & Adoption',
    duration: '1-2 Weeks',
    description: 'Orchestrate successful product launches across positioning, beta cohorts, sales/support enablement, and post-launch iteration.',
    keyConcepts: [
      'Positioning & Value Proposition: Articulating target customer, differentiated capability, and competitive alternative.',
      'Phased Rollout (Alpha, Beta, GA): De-risking launches with feature flags, dogfooding, and early-adopter feedback loops.',
      'Cross-Functional Enablement: Equipping marketing, sales, and customer support before General Availability.',
      'Post-Launch Evaluation: Measuring adoption against targets at Day 7, Day 30, and Day 90.'
    ],
    practicalExercise: 'Build a tiered GTM launch checklist covering positioning, beta criteria, enablement, and Day-30 review.',
    quizFocus: 'Positioning statements, phased rollouts, and cross-functional launch readiness.',
    detailedPointToPoint: [
      {
        heading: '1. De-Risked Product Launches',
        points: [
          'Separate code deployment from feature release using feature flags so engineering can ship safely and product can control customer rollout.',
          'A launch is the start of learning, not the finish line—track activation and support ticket themes immediately after GA.'
        ]
      }
    ]
  },
  {
    id: 'pm-9',
    phaseNumber: 9,
    title: 'Module 9: SaaS Pricing Models & Unit Economics',
    subtitle: 'LTV, CAC, Churn & Monetization',
    duration: '1-2 Weeks',
    description: 'Master SaaS financial fundamentals—value-metric pricing, packaging tiers, LTV/CAC ratios, net dollar retention, and payback periods.',
    keyConcepts: [
      'Pricing Models: Comparing flat-rate, per-seat, usage-based, and hybrid value-metric pricing.',
      'Unit Economics (LTV, CAC, Payback): Calculating Customer Lifetime Value, Acquisition Cost, and healthy >3:1 LTV:CAC ratios.',
      'Net Dollar Retention (NDR): Driving expansion revenue (upsells/seats) that outpaces logo churn.',
      'Packaging & Good-Better-Best Tiers: Aligning feature gates with buyer willingness to pay.'
    ],
    practicalExercise: 'Model LTV, CAC payback period, and Net Dollar Retention across three SaaS pricing tier scenarios.',
    quizFocus: 'LTV/CAC math, value metrics, and Net Dollar Retention.',
    detailedPointToPoint: [
      {
        heading: '1. Monetization & Sustainable Growth',
        points: [
          'The best pricing value metric scales naturally with the value the customer receives (e.g., active contacts, API calls, or seats).',
          'Net Dollar Retention above 100% means existing customers expand faster than churn, creating compounding SaaS growth.'
        ]
      }
    ]
  },
  {
    id: 'pm-10',
    phaseNumber: 10,
    title: 'Module 10: Stakeholder Alignment & Leadership',
    subtitle: 'Influence Without Authority & Executive Communication',
    duration: '1-2 Weeks',
    description: 'Lead cross-functional teams through influence, structured executive storytelling, conflict resolution, and outcome-driven roadmaps.',
    keyConcepts: [
      'Influence Without Authority: Building trust with engineering, design, sales, and legal through shared context and data.',
      'Executive Communication (Pyramid Principle): Leading with the recommendation, key evidence, and clear asks.',
      'Outcome-Based Roadmaps: Organizing Now/Next/Later themes around customer outcomes rather than rigid feature-date promises.',
      'Managing Disagreements: Separating reversible two-way door decisions from irreversible one-way door bets.'
    ],
    practicalExercise: 'Prepare an executive roadmap review narrative defending a strategic pivot using customer data.',
    quizFocus: 'Outcome-based roadmaps, Pyramid Principle, and stakeholder alignment.',
    detailedPointToPoint: [
      {
        heading: '1. Executive Alignment & Decision Velocity',
        points: [
          'Busy executives want the bottom-line recommendation and trade-offs upfront before diving into supporting details.',
          'Framing roadmaps around outcomes (e.g., "Reduce onboarding drop-off by 20%") empowers teams to iterate toward impact rather than shipping outputs blindly.'
        ]
      }
    ]
  },
  {
    id: 'pm-11',
    phaseNumber: 11,
    title: 'Module 11: 🎓 Full Course Comprehensive Certification Exam',
    subtitle: 'Final Master Certification Assessment',
    duration: 'Final Exam',
    description: 'Complete the master certification exam to earn your Acharya® Product Manager Certification!',
    keyConcepts: [
      'Discovery & Strategy: Customer interviews, JTBD, and Opportunity Solution Trees.',
      'Analytics & Experimentation: North Star Metrics, cohort retention, and A/B testing.',
      'Execution & Prioritization: RICE, Kano, PRDs, and Agile vertical slicing.',
      'Growth & Leadership: GTM launches, SaaS unit economics, and stakeholder alignment.'
    ],
    practicalExercise: 'Complete and pass the final product management certification exam with 60%+ accuracy.',
    quizFocus: 'Full product management curriculum benchmark.',
    isFinalCertification: true,
    detailedPointToPoint: [
      {
        heading: '1. Master Certification Assessment Overview',
        points: [
          'Tests end-to-end product judgment across discovery, analytics, prioritization, execution, GTM, and SaaS economics.'
        ]
      }
    ]
  },
  {
    id: 'pm-12',
    phaseNumber: 12,
    title: 'Module 12: 🎙️ AI Voice Technical Mock Interview',
    subtitle: 'Live Interactive Voice Assessment',
    duration: '1-2 Hours',
    description: 'Undergo an AI-powered voice mock technical interview. The AI speaks technical questions out loud, transcribes your spoken answer, and provides instant audio evaluation!',
    keyConcepts: [
      'Product Sense & Framing: Structuring ambiguous product prompts around user segments and JTBD.',
      'Metric & Trade-Off Defense: Articulating North Star metrics, A/B guardrails, and LTV/CAC.',
      'Real-Time Speech Evaluation: Receiving immediate feedback on structured communication.',
      'Interview Readiness: Preparing for APM/PM/Senior PM interviews.'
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
