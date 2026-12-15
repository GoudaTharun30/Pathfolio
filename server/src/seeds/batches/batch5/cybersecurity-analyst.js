module.exports = {
  slug: 'cybersecurity-analyst',
  title: 'Cybersecurity Analyst & Pentester',
  category: 'Cybersecurity',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Protect networks, cloud workloads, and web applications through threat detection, SIEM/SOC operations, OWASP AppSec, cryptography, and ethical penetration testing.',
  requiredSkills: [
    'TCP/IP & Packet Analysis (Wireshark)',
    'Linux & Windows System Hardening',
    'SIEM & SOC Log Triage (Splunk / Wazuh)',
    'OWASP Top 10 & Web AppSec',
    'Cryptography & PKI / TLS',
    'Network & Web Penetration Testing',
    'Cloud Security & IAM Auditing',
    'Incident Response & Threat Hunting'
  ],
  tags: ['software', 'security', 'networking', 'blue-team', 'red-team'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'SOC Analyst (Tier 1 / Tier 2)',
      'Application Security (AppSec) Engineer',
      'Penetration Tester / Ethical Hacker',
      'Cloud & Infrastructure Security Engineer'
    ],
    certifications: [
      'CompTIA Security+ (SY0-701)',
      'Blue Team Level 1 (BTL1) / Hack The Box CDSA',
      'OSCP / PNPT (for Offensive Pentesting)'
    ],
    typicalEmployers: [
      'Managed Security & Big-4 Cyber Teams (Deloitte, EY, PwC, KPMG, Palo Alto Networks)',
      'FinTech & Product Security Teams (Razorpay, PhonePe, Flipkart, Zoho, CrowdStrike)',
      'IT & Telecom SOCs (TCS Cyber, Infosys, Wipro, Airtel, Jio)'
    ],
    entryRoute: 'Master TCP/IP, Linux permissions, and HTTP internals first; build home SOC labs (Wazuh/Suricata) or PortSwigger Web Security Academy labs and document findings cleanly.',
    futureOutlook: 'AI-driven phishing, cloud IAM misconfigurations, and RBI/DPDP Act compliance in India keep SOC, AppSec, and cloud security hiring consistently strong.'
  },
  levels: [
    {
      level: 1,
      title: 'Networking, OS & Packet Foundations',
      description: 'TCP/IP internals, Wireshark analysis, and Linux/Windows administration.',
      topics: [
        {
          id: 'cs-networking-packets',
          title: 'TCP/IP Internals, DNS & Wireshark Packet Analysis',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Analyze TCP/UDP headers, ARP, DNS, DHCP, HTTP/TLS handshakes, and suspicious C2 beacons or port scans in Wireshark/tcpdump.',
          whyItMatters: 'You cannot defend or exploit a network without reading raw packets and understanding protocol state machines.',
          prerequisites: [],
          skills: ['Wireshark', 'TCP/IP', 'Packet Analysis'],
          concepts: ['TCP 3-way handshake & flags', 'DNS tunneling & ARP spoofing', 'Wireshark display filters & stream follow'],
          resources: [
            { title: 'Wireshark User’s Guide', type: 'documentation', url: 'https://www.wireshark.org/docs/' }
          ],
          practiceIdeas: ['Capture and filter a DNS + TLS 1.3 session in Wireshark and extract SNI hostnames']
        },
        {
          id: 'cs-linux-windows-core',
          title: 'Linux & Windows Internals for Security',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Inspect Linux processes, systemd, SUID/capabilities, iptables/nftables, and Windows Registry, Event Logs, and Active Directory basics.',
          whyItMatters: 'Attackers abuse misconfigured SUID binaries, scheduled tasks, and Active Directory Kerberos tickets.',
          prerequisites: [],
          skills: ['Linux Internals', 'Windows Event Logs', 'Active Directory'],
          concepts: ['Linux UID/GID, SUID & capabilities', 'Windows Security Event IDs (4624/4625/4688)', 'Active Directory Kerberos & NTLM'],
          resources: [
            { title: 'MITRE ATT&CK Framework', type: 'documentation', url: 'https://attack.mitre.org/' }
          ],
          practiceIdeas: ['Audit a Linux VM for world-writable files, SUID binaries, and open listening sockets via ss -tulnp']
        }
      ]
    },
    {
      level: 2,
      title: 'System Hardening & Cryptography',
      description: 'CIS benchmarks, firewalls, hashing, symmetric/asymmetric crypto, and PKI.',
      topics: [
        {
          id: 'cs-system-hardening',
          title: 'OS Hardening, Firewalls & Zero-Trust Segmentation',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Apply CIS Benchmarks, SSH key-only auth, fail2ban, host firewalls, least-privilege sudoers, and VLAN/DMZ segmentation.',
          whyItMatters: 'Hardening eliminates 80% of opportunistic ransomware and brute-force compromises.',
          prerequisites: ['cs-networking-packets', 'cs-linux-windows-core'],
          skills: ['CIS Hardening', 'Firewalls', 'SSH Security'],
          concepts: ['Attack surface minimization', 'Default-deny firewall rules', 'PAM & least-privilege sudo'],
          resources: [
            { title: 'CIS Benchmarks Portal', type: 'documentation', url: 'https://www.cisecurity.org/' }
          ],
          practiceIdeas: ['Harden an Ubuntu server with ufw, SSH key-only login, and auditd file-integrity rules']
        },
        {
          id: 'cs-cryptography-pki',
          title: 'Applied Cryptography, Hashing, PKI & TLS 1.3',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand AES-GCM, RSA/ECDSA, Argon2/bcrypt password hashing, X.509 certificate chains, and TLS 1.3 key exchange.',
          whyItMatters: 'Misusing ECB mode, MD5 passwords, or disabled TLS certificate verification creates silent critical vulnerabilities.',
          prerequisites: ['cs-networking-packets'],
          skills: ['Cryptography', 'PKI / X.509', 'TLS 1.3'],
          concepts: ['Symmetric AEAD (AES-GCM) vs asymmetric', 'Salted Argon2/bcrypt vs SHA-256', 'X.509 CA chain & OCSP'],
          resources: [
            { title: 'OWASP Cryptographic Storage Cheat Sheet', type: 'documentation', url: 'https://cheatsheetseries.owasp.org/' }
          ],
          practiceIdeas: ['Generate a local root CA and leaf TLS certificate with OpenSSL and inspect SAN extensions']
        }
      ]
    },
    {
      level: 3,
      title: 'SOC Operations, SIEM & Threat Detection',
      description: 'Log aggregation, Sigma/Splunk rules, IDS/IPS, and incident response.',
      topics: [
        {
          id: 'cs-siem-splunk',
          title: 'SIEM Log Engineering & Detection Rules (Splunk / Wazuh)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Ingest auth, DNS, proxy, and Sysmon logs into a SIEM; write correlation queries and Sigma detection rules mapped to MITRE ATT&CK.',
          whyItMatters: 'SOC analysts live in SIEM dashboards triaging real vs false-positive alerts under SLA.',
          prerequisites: ['cs-system-hardening'],
          skills: ['SIEM (Splunk / Wazuh)', 'Sigma Rules', 'Sysmon'],
          concepts: ['Log normalization & correlation', 'Brute-force & impossible-travel alerts', 'MITRE ATT&CK tactic mapping'],
          resources: [
            { title: 'Wazuh Open-Source SIEM Docs', type: 'documentation', url: 'https://documentation.wazuh.com/' }
          ],
          practiceIdeas: ['Deploy Wazuh or write Sigma rules detecting encoded PowerShell and SSH brute-force bursts']
        },
        {
          id: 'cs-ids-threat-intel',
          title: 'Network IDS (Suricata/Zeek) & Threat Intelligence (IOCs)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Write Suricata signatures, inspect Zeek conn/http/dns logs, and enrich alerts with Threat Intelligence IOCs (hashes, IPs, YARA).',
          whyItMatters: 'Network telemetry catches lateral movement and malware beaconing even when endpoints lack EDR.',
          prerequisites: ['cs-networking-packets', 'cs-siem-splunk'],
          skills: ['Suricata / Zeek', 'YARA', 'Threat Intel'],
          concepts: ['Signature vs anomaly detection', 'Zeek protocol metadata logs', 'YARA malware pattern rules'],
          resources: [
            { title: 'Suricata Official Docs', type: 'documentation', url: 'https://docs.suricata.io/' }
          ],
          practiceIdeas: ['Analyze a malicious PCAP with Zeek/Suricata to extract C2 domain IOCs']
        },
        {
          id: 'cs-incident-response',
          title: 'Incident Response Lifecycle & Digital Forensics Triage',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Execute NIST 800-61 phases (Preparation, Detection, Containment, Eradication, Recovery), preserve volatile memory/evidence, and write IR playbooks.',
          whyItMatters: 'Panicked host reboots destroy volatile RAM evidence and let attackers persist on backup accounts.',
          prerequisites: ['cs-siem-splunk'],
          skills: ['Incident Response', 'Forensics Triage', 'IR Playbooks'],
          concepts: ['NIST 800-61 IR lifecycle', 'Evidence preservation & chain of custody', 'Host isolation vs account revocation'],
          resources: [
            { title: 'NIST Computer Security Incident Handling', type: 'documentation', url: 'https://csrc.nist.gov/' }
          ],
          practiceIdeas: ['Write a 1-page ransomware containment & eradication playbook for a corporate laptop']
        }
      ]
    },
    {
      level: 4,
      title: 'Application Security (AppSec) & Web Pentesting',
      description: 'OWASP Top 10, API security, Burp Suite, and secure code review.',
      topics: [
        {
          id: 'cs-owasp-top-10',
          title: 'OWASP Top 10, API Security & Secure Code Review',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Identify and remediate Broken Access Control (IDOR), SQL/NoSQL injection, XSS, SSRF, CSRF, and JWT/OAuth2 flaws.',
          whyItMatters: 'Broken Access Control (IDOR) and injection remain the highest-payout bug bounty and pentest findings.',
          prerequisites: ['cs-cryptography-pki'],
          skills: ['OWASP Top 10', 'AppSec', 'API Security'],
          concepts: ['IDOR & BOLA authorization checks', 'Parameterized queries vs concatenation', 'CSP, HttpOnly cookies & SSRF allowlists'],
          resources: [
            { title: 'OWASP Top 10 & Cheat Sheets', type: 'documentation', url: 'https://owasp.org/' },
            { title: 'PortSwigger Web Security Academy', type: 'course', url: 'https://portswigger.net/web-security' }
          ],
          practiceIdeas: ['Solve 10 PortSwigger labs covering SQLi, XSS, IDOR, and SSRF and document the exact code fix for each']
        },
        {
          id: 'cs-ethical-hacking',
          title: 'Ethical Hacking Methodology, Recon & Vulnerability Scanning',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Run structured reconnaissance (Nmap, Gobuster, Nuclei), intercept traffic in Burp Suite, validate CVEs without destructive payloads, and write actionable pentest reports.',
          whyItMatters: 'Professional pentesters are valued for reproducible proof-of-concepts and clear CVSS remediation guidance.',
          prerequisites: ['cs-networking-packets', 'cs-owasp-top-10'],
          skills: ['Penetration Testing', 'Nmap & Burp Suite', 'Pentest Reporting'],
          concepts: ['Scoped rules of engagement', 'Nmap service/NSE enumeration', 'CVSS v3.1 severity scoring'],
          resources: [
            { title: 'Nmap Official Reference Guide', type: 'documentation', url: 'https://nmap.org/book/man.html' }
          ],
          practiceIdeas: ['Scan a local vulnerable Docker lab (e.g. OWASP Juice Shop) and write a formal 5-finding pentest report']
        }
      ]
    },
    {
      level: 5,
      title: 'Cloud Security, DevSecOps & Vulnerability Management',
      description: 'IAM auditing, container/CI security, and vulnerability prioritization.',
      topics: [
        {
          id: 'cs-cloud-security',
          title: 'Cloud Security Posture, IAM Auditing & Container Hardening',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Detect public S3 buckets, IAM privilege-escalation paths, IMDSv1 SSRF risks, and container escape/CVE issues.',
          whyItMatters: 'Most modern startups run entirely in AWS/GCP/Kubernetes, making cloud posture the frontline of defence.',
          prerequisites: ['cs-system-hardening', 'cs-owasp-top-10'],
          skills: ['Cloud Security', 'IAM Auditing', 'Container Security'],
          concepts: ['IMDSv2 vs IMDSv1 SSRF protection', 'Least-privilege IAM policy graphs', 'Non-root containers & Trivy scans'],
          resources: [
            { title: 'OWASP Cloud & Kubernetes Security', type: 'documentation', url: 'https://owasp.org/' }
          ],
          practiceIdeas: ['Run Trivy and Checkov on a sample Docker/Terraform repo and remediate high-severity findings']
        },
        {
          id: 'cs-devsecops-ci',
          title: 'DevSecOps: SAST, DAST, SCA & Secret Scanning in CI',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Integrate Semgrep (SAST), npm/pip SCA dependency audits, Gitleaks secret scanning, and SBOM generation into GitHub Actions.',
          whyItMatters: 'Catching leaked API keys and vulnerable packages in PRs prevents costly post-deploy incidents.',
          prerequisites: ['cs-owasp-top-10'],
          skills: ['DevSecOps', 'SAST / SCA', 'Secret Scanning'],
          concepts: ['SAST vs DAST vs SCA', 'Pre-commit & CI secret scanning', 'False-positive triage'],
          resources: [
            { title: 'OWASP DevSecOps Guideline', type: 'documentation', url: 'https://owasp.org/' }
          ],
          practiceIdeas: ['Add Gitleaks and npm audit / Semgrep checks to a sample GitHub Actions CI workflow']
        },
        {
          id: 'cs-vuln-mgmt',
          title: 'Vulnerability Management, Risk Prioritization & DPDP/ISO 27001',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Prioritize CVEs using EPSS + CISA KEV + asset exposure rather than raw CVSS alone, and understand ISO 27001 & India DPDP Act basics.',
          whyItMatters: 'Teams cannot patch 10,000 CVEs at once; risk-based prioritization focuses effort on actively exploited flaws.',
          prerequisites: ['cs-ethical-hacking'],
          skills: ['Vulnerability Management', 'EPSS / KEV', 'ISO 27001'],
          concepts: ['CVSS vs EPSS exploit probability', 'CISA KEV remediation SLAs', 'ISO 27001 Annex A controls'],
          resources: [
            { title: 'FIRST EPSS & CVSS Portal', type: 'documentation', url: 'https://www.first.org/' }
          ],
          practiceIdeas: ['Triage a 20-CVE scanner export using CISA KEV + internet-exposure weighting']
        }
      ]
    },
    {
      level: 6,
      title: 'Purple Teaming & Scripting',
      description: 'Python security automation and detection-validation exercises.',
      topics: [
        {
          id: 'cs-python-sec',
          title: 'Python Security Automation & Log/PCAP Scripting',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Write Python scripts to parse auth/firewall logs, hash/check IOCs, automate HTTP security-header audits, and validate detections.',
          whyItMatters: 'Scripting separates Tier-2/Tier-3 analysts and security engineers from click-only operators.',
          prerequisites: ['cs-siem-splunk', 'cs-networking-packets'],
          skills: ['Python Security', 'Log Parsing', 'Security Automation'],
          concepts: ['Structured log regex/JSON parsing', 'HTTP security header auditing', 'IOC enrichment pipelines'],
          resources: [
            { title: 'Python Official Documentation', type: 'documentation', url: 'https://docs.python.org/3/' }
          ],
          practiceIdeas: ['Write a Python CLI that audits HTTP security headers (HSTS, CSP, XFO) and flags weak TLS/cookie flags']
        },
        {
          id: 'cs-purple-team',
          title: 'Purple Teaming & Detection Engineering Validation',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Simulate atomic MITRE ATT&CK techniques safely in a lab VM to verify SIEM/EDR alerts actually fire and tune false positives.',
          whyItMatters: 'Untested SIEM rules silently break when log formats change.',
          prerequisites: ['cs-siem-splunk', 'cs-ethical-hacking'],
          skills: ['Purple Teaming', 'Detection Engineering', 'MITRE ATT&CK'],
          concepts: ['Atomic attack simulation', 'Detection coverage matrix', 'Alert tuning & noise reduction'],
          resources: [
            { title: 'MITRE ATT&CK Evaluations', type: 'documentation', url: 'https://attack.mitre.org/' }
          ],
          practiceIdeas: ['Simulate 3 benign ATT&CK discovery commands in a lab VM and verify your SIEM/Sigma rule catches all 3']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Wireshark PCAP Forensics & Python Log Anomaly Analyzer',
      difficulty: 'easy',
      description: 'Build a Python log & packet triage CLI that detects SSH brute-force bursts, suspicious DNS query lengths, and missing HTTP security headers.',
      whyBuildIt: 'Proves core blue-team log/network triage and Python scripting skills.',
      estimatedTime: '1 week',
      technologies: ['Python', 'Wireshark / tshark', 'Regex / JSON'],
      skillsLearned: ['Log Triage', 'PCAP Analysis', 'Anomaly Detection'],
      features: ['Auth log brute-force IP aggregator', 'DNS entropy/tunneling flagger', 'HTTP CSP/HSTS/Cookie auditor', 'JSON/Markdown incident summary'],
      developmentSteps: [
        'Collect sample Linux auth.log and synthetic HTTP/DNS PCAP captures',
        'Write a Python parser grouping failed SSH logins by source IP and time window',
        'Flag high-entropy or unusually long DNS subdomains indicative of tunneling',
        'Add an HTTP response header checker verifying HSTS, CSP, and Secure/HttpOnly cookies',
        'Export structured IOC summary sorted by severity',
        'Write unit tests with benign and malicious log fixtures'
      ],
      relatedTopicIds: ['cs-networking-packets', 'cs-python-sec']
    },
    {
      title: 'CIS Linux Server Hardening & Automated Audit Baseline',
      difficulty: 'easy',
      description: 'Create an idempotent shell/Ansible hardening and compliance-checking script for Ubuntu Linux enforcing SSH, firewall, sysctl, and auditd controls.',
      whyBuildIt: 'Demonstrates practical defensive system engineering.',
      estimatedTime: '1-2 weeks',
      technologies: ['Linux', 'Bash', 'UFW / nftables', 'auditd'],
      skillsLearned: ['CIS Hardening', 'Firewall Configuration', 'Compliance Auditing'],
      features: ['SSH root/password login lockdown', 'Default-deny UFW ruleset', 'auditd monitoring on /etc/passwd & sudoers', 'Pass/fail compliance audit script'],
      developmentSteps: [
        'Benchmark a fresh Ubuntu VM against CIS Level-1 server controls',
        'Write a non-destructive audit script checking SSHD config, file permissions, and open ports',
        'Implement a hardening script configuring UFW, key-only SSH, and sysctl network protections',
        'Configure auditd rules watching privilege-escalation and identity files',
        'Re-run the audit script to verify 100% pass without breaking normal services',
        'Document rollback steps for every control'
      ],
      relatedTopicIds: ['cs-linux-windows-core', 'cs-system-hardening']
    },
    {
      title: 'Home SOC Lab with Wazuh SIEM & MITRE ATT&CK Detection Rules',
      difficulty: 'medium',
      description: 'Deploy a Dockerized Wazuh SIEM + Sysmon/Linux endpoint lab, simulate 5 MITRE ATT&CK techniques, and author custom correlation alerts & IR playbooks.',
      whyBuildIt: 'Hands-on SIEM detection engineering is the #1 differentiator for SOC Analyst roles.',
      estimatedTime: '2-3 weeks',
      technologies: ['Wazuh SIEM', 'Docker', 'Sigma', 'MITRE ATT&CK'],
      skillsLearned: ['SIEM Engineering', 'Sigma Rules', 'Incident Playbooks'],
      features: ['Dockerized Wazuh manager + agent', 'Custom rules for brute-force & persistence', 'MITRE ATT&CK technique mapping', '5-step IR triage playbook'],
      developmentSteps: [
        'Spin up Wazuh SIEM in Docker and enroll a Linux/Windows test VM agent',
        'Configure auth, auditd/Sysmon, and web access log collection',
        'Write custom detection rules for cron persistence, sudo abuse, and port scanning',
        'Safely trigger each technique and verify alert firing in the Wazuh dashboard',
        'Tune rules to suppress benign admin noise',
        'Write an IR containment playbook for each alert'
      ],
      relatedTopicIds: ['cs-siem-splunk', 'cs-incident-response', 'cs-purple-team']
    },
    {
      title: 'OWASP Juice Shop Pentest Report & Code-Level Remediation',
      difficulty: 'medium',
      description: 'Conduct a scoped black-box + gray-box assessment against a local OWASP Juice Shop container using Burp Suite, producing a CVSS-scored pentest report with code patches.',
      whyBuildIt: 'Shows you can both exploit web vulnerabilities ethically and explain exact developer fixes.',
      estimatedTime: '2 weeks',
      technologies: ['Docker', 'Burp Suite', 'OWASP Top 10', 'CVSS v3.1'],
      skillsLearned: ['Web Pentesting', 'Burp Suite', 'Remediation Engineering'],
      features: ['8+ verified findings (SQLi, XSS, IDOR, JWT)', 'Reproducible curl/Burp PoCs', 'CVSS v3.1 risk scoring', 'Exact parameterized/auth code fixes'],
      developmentSteps: [
        'Run OWASP Juice Shop locally in Docker',
        'Map all endpoints and authentication flows using Burp Suite Proxy',
        'Test for SQL injection, stored/reflected XSS, broken access control (IDOR), and weak JWTs',
        'Document step-by-step reproduction steps with redacted evidence',
        'Score each finding with CVSS v3.1 and business impact',
        'Write concrete code-level remediation patches for every vulnerability'
      ],
      relatedTopicIds: ['cs-owasp-top-10', 'cs-ethical-hacking']
    },
    {
      title: 'Automated DevSecOps CI Pipeline (SAST + SCA + Container + Secret Gates)',
      difficulty: 'hard',
      description: 'Build a complete GitHub Actions DevSecOps pipeline combining Semgrep SAST, Gitleaks secret scanning, Trivy container/IaC scanning, and SARIF reporting.',
      whyBuildIt: 'Positions you for high-growth AppSec and Cloud Security / DevSecOps roles.',
      estimatedTime: '2-3 weeks',
      technologies: ['GitHub Actions', 'Semgrep', 'Trivy', 'Gitleaks', 'Docker'],
      skillsLearned: ['DevSecOps Automation', 'SAST / SCA', 'Container Hardening'],
      features: ['PR-blocking secret & critical CVE gates', 'Custom Semgrep rule for SQLi/XSS', 'Multi-stage non-root hardened Dockerfile', 'Unified GitHub Security SARIF upload'],
      developmentSteps: [
        'Create a sample Node/Python web app with intentional insecure patterns and a Dockerfile',
        'Write a custom Semgrep YAML rule catching unsafe eval or raw SQL string interpolation',
        'Configure Gitleaks secret scanning and Trivy filesystem/image scanning in GitHub Actions',
        'Verify the CI pipeline fails on critical findings and uploads SARIF reports',
        'Remediate all flagged code, dependency, and container root-user issues',
        'Re-run CI to achieve a clean green security gate'
      ],
      relatedTopicIds: ['cs-cloud-security', 'cs-devsecops-ci', 'cs-vuln-mgmt']
    }
  ],
  interviewPreparation: [
    'Walk through the TCP 3-way handshake, TLS 1.3 handshake, and where an attacker can intercept each.',
    'Explain the difference between Symmetric encryption, Asymmetric encryption, Hashing, and Encoding.',
    'How do you test for and fix an IDOR (Broken Object Level Authorization) vulnerability in a REST API?',
    'You receive a SIEM alert for 500 failed SSH logins followed by 1 successful login — walk through your exact IR steps.',
    'Compare SAST, DAST, and SCA — what does each catch and miss?',
    'Why is storing passwords with SHA-256 insecure compared to Argon2 or bcrypt?',
    'Explain SSRF (Server-Side Request Forgery) and how it compromises cloud metadata services.'
  ],
  recommendedResources: [
    { title: 'OWASP Top 10 & Cheat Sheet Series', type: 'documentation', url: 'https://owasp.org/' },
    { title: 'PortSwigger Web Security Academy', type: 'course', url: 'https://portswigger.net/web-security' },
    { title: 'MITRE ATT&CK Knowledge Base', type: 'documentation', url: 'https://attack.mitre.org/' },
    { title: 'Wazuh Open-Source SIEM Docs', type: 'documentation', url: 'https://documentation.wazuh.com/' }
  ]
};
