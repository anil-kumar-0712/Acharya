import { LearningModule } from '../learningCurriculum';

export const CYBERSECURITY_MODULES: LearningModule[] = [
  {
    id: 'cyber-1',
    phaseNumber: 1,
    title: 'Module 1: Linux Administration & CLI Security',
    subtitle: 'Foundational OS & Shell Security',
    duration: '1 Week',
    description: 'Master the Linux filesystem hierarchy, discretionary access controls, process isolation, and host-level hardening required to secure servers and conduct authorized penetration tests.',
    keyConcepts: [
      'Discretionary Access Control (DAC): How Linux splits ownership into User, Group, and Others using Read (4), Write (2), and Execute (1) bits to enforce least privilege.',
      'Special Permission Bits (SUID, SGID, Sticky Bit): Understanding how SUID allows binaries to run with owner (often root) privileges and why misconfigured SUID binaries cause privilege escalation.',
      'Process & Socket Auditing: Inspecting running daemons, parent-child process trees, and listening TCP/UDP ports to detect unauthorized backdoors or exposed services.',
      'SSH Hardening & Firewalling: Replacing password-based logins with asymmetric Ed25519/RSA key pairs, disabling direct root login, and enforcing default-deny ingress firewall policies.'
    ],
    practicalExercise: 'Configure a hardened Linux server environment, disable password SSH authentication, and set up default-deny UFW firewall rules.',
    quizFocus: 'Linux file permissions, SUID privilege escalation risks, process auditing, and SSH security protocols.',
    detailedPointToPoint: [
      {
        heading: '1. Linux Permissions, Ownership & Special Bits',
        points: [
          'Every file and directory in Linux is governed by three permission scopes: Owner (u), Group (g), and Others (o), represented in octal notation by summing Read (4), Write (2), and Execute (1).',
          'For directories, Execute (x) grants traversal rights (entering the directory with cd), whereas Read (r) only allows listing filenames—a common misconception during security audits.',
          'The SUID bit (octal 4000) causes an executable to run with the effective UID of the file owner rather than the caller; if a root-owned utility like find or vim has SUID set, attackers can spawn a root shell.',
          'The /etc/sudoers file (always edited via visudo for syntax validation) enforces fine-grained command delegation, preventing users from gaining unrestricted root shells.'
        ]
      },
      {
        heading: '2. Process Isolation, Logging & Network Exposure',
        points: [
          'Linux isolates processes via kernel namespaces and cgroups; inspecting process trees reveals whether a daemon is running as a dedicated unprivileged service account or dangerously as root.',
          'Every open network socket represents a potential attack surface; auditing listening TCP and UDP ports identifies forgotten development servers or reverse shells.',
          'System authentication events (successful logins, failed SSH brute-force attempts, and sudo escalations) are recorded in /var/log/auth.log on Debian/Ubuntu or /var/log/secure on RHEL/CentOS.'
        ]
      },
      {
        heading: '3. SSH Server Hardening & Host Firewall Architecture',
        points: [
          'Disabling PermitRootLogin and PasswordAuthentication in /etc/ssh/sshd_config eliminates credential-stuffing and brute-force password attacks against SSH.',
          'Ed25519 elliptic-curve SSH keys provide stronger cryptographic security with shorter key lengths and faster verification than legacy RSA keys.',
          'A host firewall (UFW or nftables) should follow a default-deny inbound policy, explicitly whitelisting only required ports such as SSH, HTTP, and HTTPS.'
        ]
      }
    ]
  },
  {
    id: 'cyber-2',
    phaseNumber: 2,
    title: 'Module 2: Network Reconnaissance & Traffic Auditing',
    subtitle: 'Auditing Network Protocols & Packets',
    duration: '1 Week',
    description: 'Develop deep fluency in TCP/IP protocol mechanics, active and passive reconnaissance, port scanning methodologies, and packet-level traffic forensics.',
    keyConcepts: [
      'TCP 3-Way Handshake & Stealth Scanning: How SYN, SYN-ACK, and ACK packets establish connections, and how half-open SYN scans enumerate ports without completing full sessions.',
      'Service Fingerprinting & Banner Grabbing: Identifying exact software versions and operating systems from TCP/IP stack quirks and application banners.',
      'Deep Packet Inspection (DPI): Reconstructing unencrypted application streams, HTTP payloads, and DNS queries from raw packet captures.',
      'Layer 2 & Naming Attacks: Understanding how ARP spoofing enables Man-in-the-Middle (MitM) interception and how DNS cache poisoning redirects traffic.'
    ],
    practicalExercise: 'Capture and analyze PCAP files in Wireshark to locate unencrypted credentials, reconstruct TCP streams, and detect ARP spoofing anomalies.',
    quizFocus: 'Nmap scan mechanics, Wireshark display filters, and TCP 3-way handshake analysis.',
    detailedPointToPoint: [
      {
        heading: '1. Port Scanning Mechanics & Reconnaissance Strategy',
        points: [
          'A TCP SYN scan (-sS) sends a SYN packet and waits: a SYN-ACK indicates an open port (immediately answered with RST to avoid logging a full connection), while an RST indicates a closed port.',
          'A TCP Connect scan (-sT) relies on the OS connect() syscall to complete the full 3-way handshake; it is noisier in application logs and used when raw socket privileges are unavailable.',
          'Filtered ports occur when a stateful firewall drops probe packets silently or responds with ICMP unreachable errors, requiring careful timing and protocol variation to map.',
          'Service version detection (-sV) and OS fingerprinting (-O) probe subtle differences in TCP window sizes, TTL values, and protocol banners to map exact vulnerability targets.'
        ]
      },
      {
        heading: '2. Packet Forensics & Protocol Stream Reconstruction',
        points: [
          'Packet captures record raw frames from the Data Link layer up through the Application layer, allowing analysts to verify whether sensitive traffic is truly encrypted.',
          'Display filters isolate specific conversations by IP, port, protocol, or HTTP method without modifying the underlying capture file.',
          'Following a TCP stream reassembles fragmented packets into human-readable session transcripts, exposing plaintext credentials in legacy protocols like HTTP, FTP, and Telnet.',
          'ARP spoofing manifests in packet captures as gratuitous ARP replies claiming the gateway IP maps to an attacker MAC address, enabling silent traffic interception.'
        ]
      }
    ]
  },
  {
    id: 'cyber-3',
    phaseNumber: 3,
    title: 'Module 3: Web Vulnerabilities & OWASP Top 10',
    subtitle: 'Exploitation Fundamentals & Secure Coding',
    duration: '2 Weeks',
    description: 'Understand the root causes, exploitation mechanics, and architectural defenses for critical web application vulnerabilities including Injection, XSS, CSRF, and Broken Access Control.',
    keyConcepts: [
      'SQL Injection (SQLi): How untrusted input alters SQL query AST structure via in-band, union-based, and blind boolean/time-based techniques, and why parameterized queries prevent it.',
      'Cross-Site Scripting (XSS): Distinguishing Reflected, Stored, and DOM-based XSS vectors, and mitigating them via context-aware output encoding and Content Security Policy (CSP).',
      'Broken Access Control & IDOR: How missing server-side authorization checks allow attackers to manipulate object identifiers and access unauthorized records.',
      'Session & Cookie Hardening: Protecting session tokens against theft and cross-site request forgery using HttpOnly, Secure, and SameSite cookie attributes.'
    ],
    practicalExercise: 'Perform controlled vulnerability testing on a local lab application, document each OWASP finding with reproduction steps, and implement parameterized query and CSP fixes.',
    quizFocus: 'SQLi mitigation, XSS attack vectors, IDOR, and session cookie security.',
    detailedPointToPoint: [
      {
        heading: '1. SQL Injection Mechanics & Parameterized Defenses',
        points: [
          'SQL Injection arises when an application concatenates user-controlled strings directly into a SQL command, allowing the database parser to interpret data as executable SQL syntax.',
          'In-band Union SQLi appends a UNION SELECT clause to exfiltrate data from other tables directly in the HTTP response, while Blind SQLi infers data bit-by-bit via true/false page differences or response delays.',
          'Input blacklisting (filtering keywords like SELECT or OR) is brittle and easily bypassed with case variation, comments, or encoding.',
          'Parameterized queries (Prepared Statements) bind user input as typed parameters separated from the SQL execution plan, making injection structurally impossible.'
        ]
      },
      {
        heading: '2. Cross-Site Scripting (XSS) & Session Protection',
        points: [
          'Reflected XSS bounces a malicious script off a single HTTP request (e.g., a search query), whereas Stored XSS persists the payload in a database so every visitor executes it.',
          'DOM-based XSS occurs purely in client-side JavaScript when unsafe sinks like innerHTML or eval() process attacker-controlled sources like window.location.',
          'Setting the HttpOnly flag on session cookies prevents client-side JavaScript (document.cookie) from reading the token even if an XSS flaw exists.',
          'A strict Content Security Policy (CSP) restricts which script origins and inline scripts the browser is allowed to execute, providing defense-in-depth.'
        ]
      }
    ]
  },
  {
    id: 'cyber-4',
    phaseNumber: 4,
    title: 'Module 4: Metasploit Framework & Payload Execution',
    subtitle: 'Exploit Lifecycle & Post-Exploitation',
    duration: '2 Weeks',
    description: 'Understand modular exploitation frameworks, how payloads are staged in memory, post-exploitation enumeration, and how defenders detect exploit frameworks.',
    keyConcepts: [
      'Exploit vs. Payload Separation: How vulnerability delivery modules (exploits) pair independently with post-exploitation code (payloads).',
      'Staged vs. Stageless Payloads: Trade-offs between compact stagers that fetch larger payloads over the network and self-contained stageless binaries.',
      'In-Memory Execution & Meterpreter: How reflective DLL injection and memory-resident shells minimize disk artifacts during authorized engagements.',
      'Post-Exploitation & Lateral Movement: Enumerating local credentials, kernel versions, and internal network routes after initial access.'
    ],
    practicalExercise: 'Map a complete exploit lifecycle in an isolated lab, comparing network traffic signatures of staged versus stageless reverse shells.',
    quizFocus: 'Exploit/payload architecture, staged vs. stageless trade-offs, and post-exploitation enumeration.',
    detailedPointToPoint: [
      {
        heading: '1. Modular Exploitation Architecture',
        points: [
          'Modern exploitation frameworks separate the exploit (which triggers a vulnerability such as a buffer overflow or command injection) from the payload (the code executed after success).',
          'Auxiliary modules perform non-exploitative tasks such as service scanning, fuzzing, and credential enumeration before an exploit is ever launched.',
          'Bind shells open a listening port on the target, which is often blocked by ingress firewalls, whereas reverse shells initiate an outbound connection back to the tester.',
          'Understanding target architecture (x86 vs. x64, OS, and available libraries) is essential to prevent crashes and ensure reliable execution.'
        ]
      },
      {
        heading: '2. Staged vs. Stageless Payloads & Detection',
        points: [
          'Staged payloads send a tiny initial stub (stager) that allocates memory and downloads the full payload stage over the socket—useful when buffer space is severely limited.',
          'Stageless payloads bundle the entire payload into a single binary, reducing network round-trips and improving reliability on unstable connections.',
          'Endpoint Detection & Response (EDR) tools detect default payloads via static signatures, behavioral heuristics (e.g., unusual process hollowing), and outbound beaconing patterns.'
        ]
      }
    ]
  },
  {
    id: 'cyber-5',
    phaseNumber: 5,
    title: 'Module 5: Wireless Security & Network Interception',
    subtitle: 'WPA2/WPA3 Auditing & Rogue APs',
    duration: '2 Weeks',
    description: 'Examine 802.11 wireless protocol internals, authentication handshakes, deauthentication attacks, and the cryptographic improvements introduced in WPA3.',
    keyConcepts: [
      '802.11 Frame Architecture: Roles of Management frames (beacons, probes, deauth), Control frames (RTS/CTS), and Data frames.',
      'WPA2 4-Way Handshake: How Pairwise Master Keys (PMK) and nonces derive session encryption keys, and why weak passphrases are vulnerable to offline dictionary attacks.',
      'Evil Twin & Rogue Access Points: How attackers impersonate trusted SSIDs and captive portals to harvest credentials.',
      'WPA3 Simultaneous Authentication of Equals (SAE): How Dragonfly key exchange eliminates offline dictionary attacks and enforces Protected Management Frames (PMF).'
    ],
    practicalExercise: 'Analyze a captured WPA2 4-way handshake to identify each EAPOL message and design an enterprise Wi-Fi hardening checklist using 802.1X and WPA3.',
    quizFocus: '802.11 frame types, 4-way handshake mechanics, and WPA3 security enhancements.',
    detailedPointToPoint: [
      {
        heading: '1. 802.11 Wireless Frames & Monitor Mode',
        points: [
          'Unlike standard managed mode (which only passes frames destined for the host MAC), monitor mode captures all raw 802.11 RF frames on a channel.',
          'Management frames handle network discovery and association; in legacy WPA2 without Protected Management Frames (802.11w), unauthenticated deauthentication frames can force clients to disconnect.',
          'Forced disconnections prompt clients to automatically reconnect, allowing an auditor to observe the 4-way handshake.'
        ]
      },
      {
        heading: '2. WPA2 Handshake Weaknesses vs. WPA3 SAE',
        points: [
          'During the WPA2 4-way handshake, the AP and client exchange random nonces and Message Integrity Codes (MIC) derived from the Pre-Shared Key (PSK).',
          'Because the MIC can be verified offline against candidate passphrases, weak PSKs can be cracked rapidly using GPU-accelerated dictionary attacks.',
          'WPA3 replaces PSK with Simultaneous Authentication of Equals (SAE), a zero-knowledge proof key exchange that requires active online interaction per guess and provides Forward Secrecy.'
        ]
      }
    ]
  },
  {
    id: 'cyber-6',
    phaseNumber: 6,
    title: 'Module 6: Cryptography & Public Key Infrastructure',
    subtitle: 'AES, RSA, Hashing & TLS Hardening',
    duration: '2 Weeks',
    description: 'Master applied cryptography: symmetric block ciphers, asymmetric key exchange, cryptographic hash properties, PKI trust chains, and modern TLS 1.3.',
    keyConcepts: [
      'Symmetric vs. Asymmetric Cryptography: Why AES-GCM is used for bulk data encryption while RSA/ECDH handles key exchange and digital signatures.',
      'Cryptographic Hashing & Salting: Preimage resistance, collision resistance, and why passwords require slow, salted KDFs like Argon2id or bcrypt instead of raw SHA-256.',
      'Public Key Infrastructure (PKI): How Certificate Authorities (CAs), intermediate certificates, and CRL/OCSP revocation establish trust.',
      'TLS 1.3 & Perfect Forward Secrecy (PFS): How ephemeral Diffie-Hellman (ECDHE) protects past traffic even if a server private key is later compromised.'
    ],
    practicalExercise: 'Design a PKI certificate hierarchy and audit a TLS configuration to eliminate weak ciphers and enforce TLS 1.3 with Perfect Forward Secrecy.',
    quizFocus: 'AES vs. RSA use cases, password hashing vs. fast hashing, and TLS 1.3 handshake.',
    detailedPointToPoint: [
      {
        heading: '1. Symmetric Ciphers, Asymmetric Keys & Hashing',
        points: [
          'Symmetric encryption (e.g., AES-256-GCM) uses a single shared secret key and is orders of magnitude faster than asymmetric math, making it ideal for encrypting large payloads.',
          'Authenticated encryption modes like GCM provide both confidentiality and integrity verification, preventing padding-oracle and ciphertext tampering attacks.',
          'Asymmetric cryptography (RSA, ECC) solves the key distribution problem using a public/private key pair and enables non-repudiation via digital signatures.',
          'Fast hashes like SHA-256 are designed for data integrity and speed; for passwords, always use memory-hard, salted Key Derivation Functions (Argon2id, bcrypt) to resist GPU brute-forcing.'
        ]
      },
      {
        heading: '2. PKI Trust Chains & TLS 1.3',
        points: [
          'Browsers trust a server certificate by walking a cryptographic signature chain from the leaf certificate through intermediate CAs up to a pre-installed Root CA.',
          'TLS 1.3 removes legacy, vulnerable algorithms (RSA key transport, CBC ciphers, SHA-1, RC4) and reduces the handshake to a single round-trip (1-RTT).',
          'Ephemeral Elliptic Curve Diffie-Hellman (ECDHE) generates unique session keys per connection, guaranteeing Perfect Forward Secrecy.'
        ]
      }
    ]
  },
  {
    id: 'cyber-7',
    phaseNumber: 7,
    title: 'Module 7: Active Directory & Windows Domain Auditing',
    subtitle: 'Kerberos, BloodHound & Lateral Movement',
    duration: '2 Weeks',
    description: 'Analyze enterprise Windows Active Directory identity infrastructure, Kerberos ticket lifecycles, delegation misconfigurations, and privilege escalation paths.',
    keyConcepts: [
      'Active Directory & Kerberos Flow: How the Key Distribution Center (KDC) issues Ticket Granting Tickets (TGT) and Service Tickets (TGS).',
      'Kerberoasting & AS-REP Roasting: Exploiting service accounts with weak passwords or disabled Kerberos pre-authentication to crack offline.',
      'Credential Reuse Attacks: Understanding Pass-the-Hash (NTLM) and Pass-the-Ticket (Kerberos) lateral movement without knowing plaintext passwords.',
      'Attack Path Graph Analysis: Mapping nested group memberships, ACLs, and delegation rights to identify shortest paths to Domain Admin.'
    ],
    practicalExercise: 'Trace a Kerberos authentication flow and remediate an AD attack graph by removing unconstrained delegation and enforcing Group Managed Service Accounts (gMSA).',
    quizFocus: 'Kerberos TGT/TGS mechanics, Kerberoasting, and Pass-the-Hash mitigation.',
    detailedPointToPoint: [
      {
        heading: '1. Kerberos Authentication Architecture',
        points: [
          'In Active Directory, users authenticate to the Domain Controller (KDC) to receive a Ticket Granting Ticket (TGT) encrypted with the krbtgt account hash.',
          'To access a network service (e.g., SQL or SMB), the client presents its TGT to request a Service Ticket (TGS) encrypted with that service account’s NTLM hash.',
          'Because any authenticated domain user can request a TGS for any Service Principal Name (SPN), attackers can extract these tickets and crack weak service passwords offline (Kerberoasting).'
        ]
      },
      {
        heading: '2. Lateral Movement & AD Hardening',
        points: [
          'Pass-the-Hash leverages captured NTLM password hashes directly in authentication protocols without needing to crack the plaintext password.',
          'Over-permissive Access Control Lists (ACLs) like WriteDACL or GenericAll on user or group objects allow attackers to reset passwords or add themselves to privileged groups.',
          'Mitigations include enforcing Tiered Administration, using Group Managed Service Accounts (gMSA) with 120-character auto-rotated passwords, and disabling NTLM where possible.'
        ]
      }
    ]
  },
  {
    id: 'cyber-8',
    phaseNumber: 8,
    title: 'Module 8: Cloud Security & Container Hardening',
    subtitle: 'AWS IAM, Kubernetes & Docker Isolation',
    duration: '2 Weeks',
    description: 'Secure cloud-native workloads by enforcing least-privilege IAM policies, hardening container runtimes, and isolating Kubernetes cluster control planes.',
    keyConcepts: [
      'Cloud IAM & Least Privilege: Designing identity policies with explicit resource scopes, condition keys, and short-lived STS credentials instead of static keys.',
      'Container Isolation Primitives: How Linux namespaces, cgroups, seccomp, and AppArmor restrict container blast radius—and why privileged containers break isolation.',
      'Kubernetes RBAC & Network Policies: Restricting pod-to-API-server permissions and enforcing default-deny east-west pod networking.',
      'Cloud Security Posture Management (CSPM): Detecting public storage buckets, unencrypted volumes, and overly permissive security groups.'
    ],
    practicalExercise: 'Audit a sample IAM policy and Kubernetes deployment manifest to eliminate root containers, wildcard permissions, and exposed metadata endpoints.',
    quizFocus: 'IAM least privilege, Kubernetes RBAC, and container runtime security.',
    detailedPointToPoint: [
      {
        heading: '1. Cloud Identity & Shared Responsibility',
        points: [
          'Under the Shared Responsibility Model, the cloud provider secures the physical infrastructure, while the customer is responsible for IAM, network rules, data encryption, and workload patching.',
          'Wildcard permissions ("Action": "*", "Resource": "*") violate least privilege and allow lateral movement if an application instance role is compromised via SSRF.',
          'Enforcing IMDSv2 (session-oriented metadata requests) prevents Server-Side Request Forgery vulnerabilities from stealing temporary IAM credentials.'
        ]
      },
      {
        heading: '2. Container & Kubernetes Hardening',
        points: [
          'Containers share the host Linux kernel; running a container as root or with --privileged grants near-root host access if a breakout occurs.',
          'Production pods should run as non-root users with readOnlyRootFilesystem: true, dropped Linux capabilities, and seccomp profiles.',
          'Kubernetes RBAC binds ServiceAccounts to granular Roles (namespace-scoped) rather than ClusterRoles, preventing a compromised app pod from reading cluster-wide secrets.'
        ]
      }
    ]
  },
  {
    id: 'cyber-9',
    phaseNumber: 9,
    title: 'Module 9: SIEM Operations & Threat Hunting',
    subtitle: 'Log Correlation, MITRE ATT&CK & Incident Response',
    duration: '2 Weeks',
    description: 'Build defensive detection capabilities using centralized SIEM log correlation, MITRE ATT&CK behavioral mapping, YARA signatures, and structured incident response.',
    keyConcepts: [
      'SIEM Log Normalization & Correlation: Aggregating endpoint, firewall, and identity logs to detect multi-stage attacks across time windows.',
      'MITRE ATT&CK Framework: Mapping adversary Tactics, Techniques, and Procedures (TTPs) to prioritize behavioral detections over brittle IP/hash indicators.',
      'NIST 800-61 Incident Response Lifecycle: Preparation, Detection & Analysis, Containment, Eradication, Recovery, and Post-Incident Lessons Learned.',
      'YARA & Sigma Rules: Writing portable detection signatures for malware binaries and SIEM log events.'
    ],
    practicalExercise: 'Map a simulated ransomware intrusion chain to MITRE ATT&CK techniques and draft containment and eradication playbooks.',
    quizFocus: 'SIEM correlation logic, NIST Incident Response phases, and MITRE ATT&CK TTPs.',
    detailedPointToPoint: [
      {
        heading: '1. Detection Engineering & MITRE ATT&CK',
        points: [
          'Indicators of Compromise (IoCs) like IP addresses and file hashes sit at the bottom of the Pyramid of Pain—attackers change them trivially.',
          'Behavioral detections targeting Tactics, Techniques, and Procedures (TTPs)—such as PowerShell spawning from Word or anomalous LSASS memory reads—are far harder for adversaries to evade.',
          'Effective SIEM rules correlate multiple low-severity signals (e.g., failed logins followed by a successful login from a new ASN and immediate privilege escalation) to minimize SOC alert fatigue.'
        ]
      },
      {
        heading: '2. Incident Response Lifecycle',
        points: [
          'Containment must balance stopping active damage (isolating infected hosts from the network) against preserving volatile forensic evidence (RAM and active network state).',
          'Eradication removes all persistence mechanisms (scheduled tasks, registry run keys, rogue SSH keys, web shells) before systems are restored.',
          'Post-incident reviews convert findings into new detection rules, patch baselines, and architectural improvements.'
        ]
      }
    ]
  },
  {
    id: 'cyber-10',
    phaseNumber: 10,
    title: 'Module 10: Capstone Security Audit & Portfolio Project',
    subtitle: 'Full Threat Audit & Executive Report',
    duration: '2 Weeks',
    description: 'Synthesize offensive and defensive skills into an executive-ready penetration test report complete with CVSS 3.1 risk scoring and actionable remediation.',
    keyConcepts: [
      'CVSS 3.1 Risk Scoring: Evaluating Attack Vector, Attack Complexity, Privileges Required, User Interaction, and CIA Impact.',
      'Executive vs. Technical Reporting: Translating technical exploit chains into business risk for leadership while giving engineers exact remediation steps.',
      'Remediation Verification & Retesting: Validating that patches fix root causes rather than merely masking symptoms.',
      'Ethical Rules of Engagement: Scope boundaries, data handling, and responsible disclosure standards.'
    ],
    practicalExercise: 'Author a complete penetration testing report with CVSS 3.1 scores, attack path narratives, and prioritized remediation timelines.',
    quizFocus: 'CVSS metric scoring, remediation prioritization, and reporting standards.',
    detailedPointToPoint: [
      {
        heading: '1. Risk Quantification & CVSS 3.1',
        points: [
          'CVSS 3.1 provides a standardized 0.0–10.0 severity score, but real-world risk prioritization must also factor in asset criticality and compensating controls.',
          'A medium-severity information disclosure combined with a weak internal API can chain into a critical full-compromise path.',
          'Clear reproduction steps, evidence screenshots/logs, and concrete code-level fixes turn an audit into actionable engineering value.'
        ]
      }
    ]
  },
  {
    id: 'cyber-11',
    phaseNumber: 11,
    title: 'Module 11: 🎓 Full Course Comprehensive Certification Exam',
    subtitle: 'Final Master Certification Assessment',
    duration: 'Final Exam',
    description: 'Complete the comprehensive master certification test covering all 10 modules to earn your verified Acharya® Cybersecurity Certification!',
    keyConcepts: [
      'Cross-Domain Security Architecture: Connecting OS hardening, network protocols, web exploitation, and cloud IAM.',
      'Attack & Defense Synthesis: Diagnosing root causes of intrusions and selecting the most effective architectural mitigations.',
      'Cryptography & Identity Mastery: Applying TLS 1.3, PKI, and Active Directory hardening principles.',
      'Acharya Certification Readiness: Demonstrating end-to-end proficiency across offensive and defensive security.'
    ],
    practicalExercise: 'Pass the comprehensive certification exam with a score of 60%+ to graduate the course.',
    quizFocus: 'Comprehensive multi-topic security architecture & auditing.',
    isFinalCertification: true,
    detailedPointToPoint: [
      {
        heading: '1. Comprehensive Exam Scope & Strategy',
        points: [
          'Questions span Linux/SSH hardening, TCP/IP & Wireshark analysis, OWASP Top 10, Cryptography/TLS, Active Directory, Cloud/Kubernetes, and SIEM Incident Response.',
          'Focus on understanding why a control works (e.g., why Prepared Statements stop SQLi or why ECDHE provides Forward Secrecy) rather than memorizing isolated terms.',
          'Review each module’s Benchmark Focus before launching the exam.'
        ]
      }
    ]
  },
  {
    id: 'cyber-12',
    phaseNumber: 12,
    title: 'Module 12: 🎙️ AI Voice Technical Mock Interview',
    subtitle: 'Live Interactive Voice Assessment',
    duration: '1 - 2 Hours',
    description: 'Undergo a live AI-powered voice mock technical interview. The AI asks technical questions out loud, transcribes your spoken response, and provides instant audio evaluation!',
    keyConcepts: [
      'Structured Technical Articulation: Explaining security mechanisms clearly from first principles.',
      'Live Security Architecture Defense: Justifying trade-offs between usability, performance, and risk reduction.',
      'Real-Time Feedback Integration: Iterating on incomplete answers using immediate AI evaluation.',
      'Scenario-Based Incident Walkthroughs: Communicating triage, containment, and remediation under interview conditions.'
    ],
    practicalExercise: 'Complete a 5-question AI Voice Mock Technical Interview with live speech recognition and audio feedback.',
    quizFocus: 'Live spoken candidate response evaluation.',
    isMockInterviewModule: true,
    detailedPointToPoint: [
      {
        heading: '1. AI Voice Mock Interview Instructions & Guidelines',
        points: [
          'Press the microphone button to start speaking your answer clearly.',
          'The AI listens to your voice and transcribes your response in real time.',
          'If your answer is wrong or incomplete, the AI explains what was missed and provides the complete technical answer.',
          'Complete all 5 technical interview questions to pass Module 12!'
        ]
      }
    ]
  }
];
