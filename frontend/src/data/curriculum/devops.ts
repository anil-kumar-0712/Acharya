import { LearningModule } from '../learningCurriculum';

export const DEVOPS_MODULES: LearningModule[] = [
  {
    id: 'devops-1',
    phaseNumber: 1,
    title: 'Module 1: Linux Systems Admin & Systemd Services',
    subtitle: 'Kernel, Daemons & Service Lifecycle',
    duration: '1-2 Weeks',
    description: 'Master Linux system initialization, systemd unit management, resource limits, and journald diagnostics for reliable production servers.',
    keyConcepts: [
      'Systemd Unit Architecture: Understanding service dependencies (After, Wants, Requires), restart policies, and target states.',
      'Process & Resource Governance: Inspecting CPU, memory, and disk I/O bottlenecks using cgroups and load averages.',
      'Journald & Log Rotation: Centralizing structured service logs and preventing disk exhaustion with logrotate.',
      'Filesystem & Mount Management: Managing partitions, symbolic links, and fstab boot mounts safely.'
    ],
    practicalExercise: 'Design a resilient systemd service unit with automatic restart-on-failure, memory limits, and log rotation.',
    quizFocus: 'Systemd unit directives, load average interpretation, and journald diagnostics.',
    detailedPointToPoint: [
      {
        heading: '1. Systemd Lifecycle & Service Reliability',
        points: [
          'Systemd runs as PID 1 and orchestrates parallel service startup based on explicit dependency graphs rather than sequential init scripts.',
          'Setting Restart=on-failure with RestartSec prevents transient crashes from taking down an API permanently while avoiding tight crash loops.',
          'Load average measures the number of runnable and uninterruptible (I/O-waiting) processes; comparing it to CPU core count reveals whether a host is CPU-bound or I/O-bound.'
        ]
      }
    ]
  },
  {
    id: 'devops-2',
    phaseNumber: 2,
    title: 'Module 2: Bash Automation & Cron Jobs',
    subtitle: 'Idempotent Scripting & Scheduled Tasks',
    duration: '1-2 Weeks',
    description: 'Write defensive, idempotent shell automation scripts, manage exit codes and pipelines, and schedule recurring maintenance safely.',
    keyConcepts: [
      'Defensive Shell Execution: Failing fast on errors, unset variables, and pipeline failures so partial scripts do not corrupt state.',
      'Exit Codes & Standard Streams: Separating stdout data from stderr diagnostics and chaining commands conditionally.',
      'Idempotency in Automation: Ensuring scripts can run repeatedly without duplicating configs or failing on already-completed steps.',
      'Cron & Systemd Timers: Scheduling backups and health checks with lockfiles to prevent overlapping runs.'
    ],
    practicalExercise: 'Design an idempotent backup script with lockfile protection, error trapping, and retention cleanup.',
    quizFocus: 'Shell exit codes, idempotency, stdout/stderr redirection, and cron scheduling.',
    detailedPointToPoint: [
      {
        heading: '1. Reliable Automation & Scheduling',
        points: [
          'An idempotent script produces the exact same system state whether executed once or ten times—critical for automated provisioning and recovery.',
          'Cron jobs run in a minimal environment without interactive user PATH variables, so always use absolute paths or explicit environment definitions.',
          'Using file locks (flock) ensures a slow backup job does not overlap with the next scheduled trigger and exhaust disk I/O.'
        ]
      }
    ]
  },
  {
    id: 'devops-3',
    phaseNumber: 3,
    title: 'Module 3: Networking, SSH & Firewall Security',
    subtitle: 'Routing, DNS, TLS & Perimeter Defense',
    duration: '1-2 Weeks',
    description: 'Understand VPC subnetting, DNS resolution, reverse proxies, SSH tunneling, and stateful firewall design for cloud infrastructure.',
    keyConcepts: [
      'CIDR Subnetting & Routing: Designing public vs. private subnets, NAT gateways, and route tables for multi-tier apps.',
      'DNS Record Types & TTLs: Managing A, AAAA, CNAME, TXT, and MX records and planning zero-downtime migrations with low TTLs.',
      'Reverse Proxies & TLS Termination: Using Nginx/Envoy for load balancing, HTTP/2, and SSL certificate termination.',
      'Stateful Firewalls & Bastions: Isolating database ports to private subnets and accessing hosts via SSH jump hosts.'
    ],
    practicalExercise: 'Architect a 3-tier VPC network topology isolating public load balancers from private app and database subnets.',
    quizFocus: 'CIDR subnetting, DNS TTL propagation, reverse proxies, and stateful firewalls.',
    detailedPointToPoint: [
      {
        heading: '1. Cloud Networking & Perimeter Isolation',
        points: [
          'Databases and internal caches should never have public IP addresses; place them in private subnets reachable only from the application security group.',
          'Lowering DNS TTLs 24–48 hours before a cutover ensures cached resolvers pick up new IP addresses rapidly during migration.'
        ]
      }
    ]
  },
  {
    id: 'devops-4',
    phaseNumber: 4,
    title: 'Module 4: Docker Containers & Multi-Stage Builds',
    subtitle: 'Namespaces, Cgroups & Image Optimization',
    duration: '1-2 Weeks',
    description: 'Master container internals (Linux namespaces and cgroups), copy-on-write union filesystems, and multi-stage image hardening.',
    keyConcepts: [
      'Namespaces & Cgroups: How containers isolate PIDs, networks, and filesystems while enforcing CPU/RAM quotas on a shared kernel.',
      'Union Filesystem & Layer Caching: Why immutable image layers reuse cached steps when instructions are ordered from least to most frequently changed.',
      'Multi-Stage Builds: Stripping compilers and dev dependencies from final production images.',
      'Non-Root Runtime & Distroless Images: Minimizing CVE exposure and container breakout risk.'
    ],
    practicalExercise: 'Optimize a bloated 1GB application Dockerfile down to a sub-100MB non-root multi-stage image.',
    quizFocus: 'Namespaces vs. VMs, layer caching, and multi-stage image security.',
    detailedPointToPoint: [
      {
        heading: '1. Container Internals & Image Hygiene',
        points: [
          'Unlike virtual machines that virtualize hardware and boot a full guest OS, containers share the host kernel and isolate processes via namespaces.',
          'Copying dependency manifests before source code ensures Docker reuses cached dependency layers whenever only application code changes.'
        ]
      }
    ]
  },
  {
    id: 'devops-5',
    phaseNumber: 5,
    title: 'Module 5: Docker Compose Multi-Container Specs',
    subtitle: 'Local Orchestration, Healthchecks & Volumes',
    duration: '1-2 Weeks',
    description: 'Coordinate multi-service application stacks with internal service discovery DNS, healthcheck dependencies, and persistent named volumes.',
    keyConcepts: [
      'Service Discovery & Bridge Networks: How containers resolve each other by service name on isolated user-defined networks.',
      'Healthchecks & Startup Ordering: Waiting for database readiness (condition: service_healthy) rather than just container start.',
      'Named Volumes vs. Bind Mounts: Separating persistent database storage from live-reload development source mounts.',
      'Environment Isolation: Managing per-environment overrides without committing secrets to version control.'
    ],
    practicalExercise: 'Design a multi-container stack (frontend, API, database, Redis) with healthchecks and persistent volumes.',
    quizFocus: 'Compose networking, healthcheck conditions, and volume persistence.',
    detailedPointToPoint: [
      {
        heading: '1. Multi-Service Coordination',
        points: [
          'A container starting does not mean the database inside is ready to accept connections; healthchecks poll actual readiness before dependent APIs boot.',
          'Named volumes are managed by Docker and survive container recreation, preventing accidental data loss during image upgrades.'
        ]
      }
    ]
  },
  {
    id: 'devops-6',
    phaseNumber: 6,
    title: 'Module 6: Terraform Infrastructure as Code',
    subtitle: 'Declarative Provisioning & State Management',
    duration: '1-2 Weeks',
    description: 'Provision reproducible cloud infrastructure declaratively with Terraform, managing remote state locking, drift detection, and reusable modules.',
    keyConcepts: [
      'Declarative vs. Imperative IaC: Defining desired end-state resources and letting the dependency graph determine creation order.',
      'Remote State & Locking: Storing state in encrypted remote backends with distributed locking to prevent concurrent team corruption.',
      'Plan vs. Apply & Drift Detection: Previewing destructive replacements before mutating live cloud resources.',
      'Reusable Modules: Parameterizing VPCs, clusters, and databases consistently across dev, staging, and production.'
    ],
    practicalExercise: 'Design a modular Terraform layout with remote state locking and environment separation.',
    quizFocus: 'Terraform state locking, plan/apply workflow, and module composition.',
    detailedPointToPoint: [
      {
        heading: '1. State Management & Safe Changes',
        points: [
          'Terraform state maps declarative configuration blocks to real cloud resource IDs; losing or corrupting state risks orphaning or duplicating infrastructure.',
          'Always review plan output carefully for "destroy and recreate" actions on stateful resources like databases before applying.'
        ]
      }
    ]
  },
  {
    id: 'devops-7',
    phaseNumber: 7,
    title: 'Module 7: Kubernetes Architecture & Pods',
    subtitle: 'Control Plane, Scheduling & Self-Healing',
    duration: '1-2 Weeks',
    description: 'Understand the Kubernetes control plane, etcd consensus, Pod scheduling, Deployments, and liveness/readiness probes.',
    keyConcepts: [
      'Control Plane & Worker Nodes: Roles of the API Server, etcd, Scheduler, Controller Manager, Kubelet, and kube-proxy.',
      'Pods, ReplicaSets & Deployments: Achieving declarative self-healing and zero-downtime rolling updates.',
      'Probes (Liveness, Readiness, Startup): Distinguishing when to restart a deadlocked container versus removing it from load balancer traffic.',
      'Resource Requests & Limits: Preventing noisy-neighbor CPU throttling and OOMKills through accurate QoS classes.'
    ],
    practicalExercise: 'Design a Deployment spec with rolling update bounds, resource requests/limits, and readiness/liveness probes.',
    quizFocus: 'Kubernetes control plane components, readiness vs. liveness probes, and rolling updates.',
    detailedPointToPoint: [
      {
        heading: '1. Reconciliation Loops & Probe Design',
        points: [
          'Kubernetes controllers continuously reconcile actual cluster state toward desired state stored in etcd.',
          'Readiness probes control whether a Pod receives Service traffic; liveness probes trigger container restarts when an app is deadlocked.'
        ]
      }
    ]
  },
  {
    id: 'devops-8',
    phaseNumber: 8,
    title: 'Module 8: Kubernetes Services & Ingress Controllers',
    subtitle: 'Service Discovery, Load Balancing & TLS',
    duration: '1-2 Weeks',
    description: 'Route internal and external traffic reliably across ephemeral Kubernetes Pods using ClusterIP, NodePort, LoadBalancer, and Ingress.',
    keyConcepts: [
      'Service Abstractions: Providing stable virtual IPs and DNS names over ephemeral Pod IPs via label selectors.',
      'Ingress Controllers & Path Routing: Centralizing HTTP/HTTPS host/path routing and TLS termination at the cluster edge.',
      'Horizontal Pod Autoscaling (HPA): Scaling replicas dynamically based on CPU, memory, or custom request-rate metrics.',
      'ConfigMaps & Secrets: Decoupling configuration from container images cleanly.'
    ],
    practicalExercise: 'Map an end-to-end request path from external HTTPS client through Ingress, Service endpoints, and autoscaled Pods.',
    quizFocus: 'ClusterIP vs. NodePort vs. Ingress, kube-proxy routing, and HPA scaling.',
    detailedPointToPoint: [
      {
        heading: '1. Traffic Routing Over Ephemeral Pods',
        points: [
          'Because Pods are destroyed and rescheduled with new IP addresses, Services maintain dynamic Endpoint slices matching Pod labels.',
          'Ingress consolidates many HTTP services behind a single external load balancer and TLS certificate.'
        ]
      }
    ]
  },
  {
    id: 'devops-9',
    phaseNumber: 9,
    title: 'Module 9: GitHub Actions CI/CD Pipelines',
    subtitle: 'Automated Testing, Security Gates & Deployment',
    duration: '1-2 Weeks',
    description: 'Build fast, secure CI/CD pipelines featuring automated tests, vulnerability scanning, artifact signing, and progressive deployment strategies.',
    keyConcepts: [
      'CI Pipeline Stages: Linting, unit/integration tests, container builds, and SAST/dependency vulnerability scanning.',
      'Deployment Strategies: Comparing Rolling, Blue-Green (instant cutover/rollback), and Canary (gradual traffic shift) releases.',
      'OIDC Short-Lived Cloud Auth: Eliminating static cloud API keys in CI secrets using OpenID Connect federation.',
      'Artifact Immutability: Promoting the exact same tested container digest from staging to production.'
    ],
    practicalExercise: 'Design a multi-stage CI/CD workflow with OIDC cloud authentication, security gates, and canary rollback triggers.',
    quizFocus: 'Blue-Green vs. Canary deployments, OIDC auth, and immutable artifacts.',
    detailedPointToPoint: [
      {
        heading: '1. Progressive Delivery & Supply Chain Security',
        points: [
          'Never rebuild a fresh Docker image for production after testing staging; promote the exact immutable SHA256 image digest that passed QA.',
          'Canary deployments route 5–10% of live traffic to the new version while monitoring error rates before full rollout.'
        ]
      }
    ]
  },
  {
    id: 'devops-10',
    phaseNumber: 10,
    title: 'Module 10: Prometheus & Grafana Observability',
    subtitle: 'Metrics, Logs, Traces & SLO Alerting',
    duration: '1-2 Weeks',
    description: 'Implement full-stack observability using the three pillars—Metrics, Logs, and Traces—and design actionable SLO-based alerts.',
    keyConcepts: [
      'Three Pillars of Observability: Metrics (RED/USE), Structured Logs, and Distributed Tracing (OpenTelemetry) for pinpointing bottlenecks.',
      'Pull-Based Metrics (Prometheus): Scraping /metrics endpoints, Counter vs. Gauge vs. Histogram types, and PromQL rate/percentile queries.',
      'SLIs, SLAs & Error Budgets: Measuring user-facing reliability and balancing feature velocity against stability.',
      'Actionable Alerting: Paging on symptom-based burn rates rather than noisy CPU spikes.'
    ],
    practicalExercise: 'Define SLIs, SLOs, and RED dashboards (Rate, Errors, Duration) for a microservice architecture.',
    quizFocus: 'Metrics vs. logs vs. traces, PromQL histograms, and SLO error budgets.',
    detailedPointToPoint: [
      {
        heading: '1. Observability & Error Budgets',
        points: [
          'Histograms allow calculating tail latency (p95, p99) across multiple pods, whereas pre-computed averages hide severe user-facing slowdowns.',
          'Alert on symptoms that impact users (high 5xx error budget burn rate) rather than causes (high CPU) to eliminate alert fatigue.'
        ]
      }
    ]
  },
  {
    id: 'devops-11',
    phaseNumber: 11,
    title: 'Module 11: 🎓 Full Course Comprehensive Certification Exam',
    subtitle: 'Final Master Certification Assessment',
    duration: 'Final Exam',
    description: 'Complete the master certification exam to earn your Acharya® Cloud & DevOps Architect Certification!',
    keyConcepts: [
      'Linux & Networking Foundations: Systemd, idempotent automation, CIDR, and perimeter security.',
      'Containers & IaC: Multi-stage Docker builds, Compose healthchecks, and Terraform state management.',
      'Kubernetes & Delivery: Control plane, probes, Ingress routing, and Blue-Green/Canary CI/CD.',
      'Observability & SRE: Prometheus histograms, distributed tracing, and SLO error budgets.'
    ],
    practicalExercise: 'Complete and pass the final DevOps certification exam with 60%+ accuracy.',
    quizFocus: 'Full cloud & devops curriculum benchmark.',
    isFinalCertification: true,
    detailedPointToPoint: [
      {
        heading: '1. Master Certification Assessment Overview',
        points: [
          'Evaluates end-to-end cloud architecture, container orchestration, IaC safety, CI/CD, and SRE observability.'
        ]
      }
    ]
  },
  {
    id: 'devops-12',
    phaseNumber: 12,
    title: 'Module 12: 🎙️ AI Voice Technical Mock Interview',
    subtitle: 'Live Interactive Voice Assessment',
    duration: '1-2 Hours',
    description: 'Undergo an AI-powered voice mock technical interview. The AI speaks technical questions out loud, transcribes your spoken answer, and provides instant audio evaluation!',
    keyConcepts: [
      'Infrastructure Explanation: Describing Kubernetes scheduling, Terraform state, and Docker isolation clearly.',
      'Reliability & Incident Defense: Explaining Canary rollouts, SLOs, and root-cause observability.',
      'Real-Time Speech Evaluation: Receiving immediate feedback on architectural depth.',
      'Interview Readiness: Preparing for Cloud & DevOps Engineer interviews.'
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
