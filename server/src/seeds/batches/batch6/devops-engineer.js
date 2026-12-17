module.exports = {
  slug: 'devops-engineer',
  title: 'DevOps & Site Reliability Engineer',
  category: 'Cloud & DevOps',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Automate software delivery, container orchestration, infrastructure-as-code, observability, and security gates using Linux, Docker, Kubernetes, Terraform, GitHub Actions, and Prometheus/Grafana.',
  requiredSkills: ['Linux & Bash Scripting', 'Networking & TLS', 'Docker & Containers', 'CI/CD (GitHub Actions)', 'Terraform (IaC)', 'Kubernetes & Helm', 'Prometheus & Grafana', 'DevSecOps'],
  tags: ['software', 'cloud', 'infrastructure', 'automation'],
  version: 2,
  careerInfo: {
    jobRoles: ['DevOps Engineer', 'Site Reliability Engineer (SRE)', 'Platform Engineer', 'Release & Infrastructure Engineer'],
    certifications: [
      'Certified Kubernetes Administrator (CKA)',
      'HashiCorp Certified: Terraform Associate',
      'AWS Certified DevOps Engineer / Solutions Architect'
    ],
    typicalEmployers: [
      'High-Scale Product & FinTech (Razorpay, Swiggy, PhonePe, Flipkart, Zomato, Cred)',
      'Cloud & SaaS Companies (Postman, Freshworks, Atlassian, BrowserStack)',
      'IT Services & Cloud Partners (Accenture, TCS, Infosys, Searce)'
    ],
    entryRoute: 'Build strong Linux, networking, and Docker fundamentals; automate a real multi-service CI/CD + Terraform + Kubernetes + Prometheus/Grafana stack in GitHub.',
    futureOutlook: 'Platform engineering, GitOps (ArgoCD), internal developer portals, and SLO-driven SRE practices remain top hiring priorities.'
  },
  levels: [
    {
      level: 1,
      title: 'Linux, Shell Scripting & Networking',
      description: 'System administration, Bash automation, TCP/IP, DNS, and TLS',
      topics: [
        {
          id: 'do-linux-core',
          title: 'Linux OS Internals, systemd, Permissions & Troubleshooting',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Manage users/groups, systemd units, cgroups/namespaces basics, disk/inode limits, and diagnose CPU/memory/I/O bottlenecks with top, vmstat, iostat, and ss.',
          whyItMatters: 'Containers are built on Linux namespaces and cgroups; debugging production outages requires fast Linux triage.',
          prerequisites: [],
          skills: ['Linux', 'systemd', 'Performance Triage'],
          concepts: ['Namespaces & cgroups', 'systemd services & journald', 'lsof, ss, df -i & dmesg OOM'],
          resources: [{ title: 'Ubuntu Server & Linux Docs', type: 'documentation', url: 'https://ubuntu.com/server/docs' }],
          practiceIdeas: ['Diagnose a simulated full-disk/inode or port-conflict failure on a Linux VM using df, ss, and journalctl']
        },
        {
          id: 'do-bash-scripting',
          title: 'Bash Scripting & Safe Automation (set -euo pipefail)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Write defensive Bash scripts using set -euo pipefail, quoting, traps, jq JSON parsing, and idempotent health-check loops.',
          whyItMatters: 'Unchecked Bash scripts in CI/CD silently swallow errors and delete wrong directories.',
          prerequisites: [],
          skills: ['Bash Scripting', 'jq / awk', 'Automation'],
          concepts: ['set -euo pipefail & ERR traps', 'Safe variable quoting', 'Idempotent CLI wrappers'],
          resources: [{ title: 'GNU Bash Manual', type: 'documentation', url: 'https://www.gnu.org/software/bash/manual/' }],
          practiceIdeas: ['Write an idempotent backup-and-verify Bash script with trap cleanup and exit-code checks']
        },
        {
          id: 'do-networking-protocols',
          title: 'Networking, Reverse Proxies (Nginx), DNS & TLS',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Configure Nginx reverse proxies, upstream load balancing, TLS termination, DNS records, and debug HTTP/502/504 errors.',
          whyItMatters: 'Understanding Nginx timeouts, TLS certs, and DNS TTL resolves most production connectivity outages.',
          prerequisites: [],
          skills: ['Nginx', 'DNS & TLS', 'Reverse Proxy'],
          concepts: ['Nginx proxy_pass & upstream health', 'TLS handshake & certbot renewal', '502 Bad Gateway vs 504 Timeout'],
          resources: [{ title: 'Nginx Official Docs', type: 'documentation', url: 'https://nginx.org/en/docs/' }],
          practiceIdeas: ['Configure Nginx as a TLS-terminating reverse proxy load-balancing two backend containers']
        }
      ]
    },
    {
      level: 2,
      title: 'Containerization with Docker',
      description: 'Multi-stage Dockerfiles, image hardening, and Docker Compose',
      topics: [
        {
          id: 'do-docker-fundamentals',
          title: 'Docker Fundamentals, Multi-Stage Builds & Image Security',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Author minimal multi-stage Dockerfiles with layer caching, .dockerignore, non-root USER, HEALTHCHECK, and clean PID-1 signal handling.',
          whyItMatters: 'Root containers with 1 GB images waste registry bandwidth, slow deploys, and widen CVE exposure.',
          prerequisites: ['do-bash-scripting'],
          skills: ['Docker', 'Multi-Stage Builds', 'Container Security'],
          concepts: ['Layer cache ordering', 'Distroless/Alpine multi-stage builds', 'Non-root user & PID-1 SIGTERM'],
          resources: [{ title: 'Docker Official Documentation', type: 'documentation', url: 'https://docs.docker.com/' }],
          practiceIdeas: ['Convert a 900 MB Node/Python Dockerfile into a <150 MB non-root multi-stage image']
        },
        {
          id: 'do-docker-compose-networking',
          title: 'Docker Compose, Bridge Networks & Persistent Volumes',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Orchestrate multi-container stacks with isolated bridge networks, named volumes, healthcheck depends_on, and resource limits.',
          whyItMatters: 'Reproducible local dev and CI integration environments depend on clean Compose networking and volumes.',
          prerequisites: ['do-docker-fundamentals', 'do-networking-protocols'],
          skills: ['Docker Compose', 'Container Networking', 'Volumes'],
          concepts: ['DNS service discovery on bridge nets', 'Bind mounts vs named volumes', 'Healthcheck condition: service_healthy'],
          resources: [{ title: 'Docker Compose Docs', type: 'documentation', url: 'https://docs.docker.com/compose/' }],
          practiceIdeas: ['Run Nginx + Express + Postgres + Redis in Docker Compose with isolated backend/frontend networks']
        }
      ]
    },
    {
      level: 3,
      title: 'CI/CD Pipelines & Deployment Strategies',
      description: 'GitHub Actions, artifact promotion, and blue-green/canary rollouts',
      topics: [
        {
          id: 'do-github-actions',
          title: 'CI Pipelines with GitHub Actions (Caching, Matrix & OIDC)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Build fast CI pipelines with dependency caching, matrix tests, container builds, and OIDC keyless cloud auth.',
          whyItMatters: 'Fast (<5 min) reliable CI pipelines keep developer velocity high without sacrificing quality gates.',
          prerequisites: ['do-docker-compose-networking'],
          skills: ['GitHub Actions', 'CI Caching', 'OIDC Auth'],
          concepts: ['Workflow triggers & concurrency cancel', 'Docker Buildx layer caching', 'Keyless OIDC vs static secrets'],
          resources: [{ title: 'GitHub Actions Docs', type: 'documentation', url: 'https://docs.github.com/en/actions' }],
          practiceIdeas: ['Build a GitHub Actions workflow running lint, tests, and multi-stage Docker push on tag']
        },
        {
          id: 'do-cd-deployment-pipelines',
          title: 'Continuous Delivery: Blue-Green, Canary & Rollback',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Implement immutable artifact promotion, rolling/blue-green/canary deployments, DB migration safety, and automated rollbacks.',
          whyItMatters: 'Zero-downtime releases require backward-compatible DB migrations and instant rollback paths.',
          prerequisites: ['do-github-actions'],
          skills: ['Blue-Green / Canary', 'Immutable Artifacts', 'Rollback'],
          concepts: ['Build once, deploy everywhere', 'Expand-and-contract DB migrations', 'Automated health-based rollback'],
          resources: [{ title: 'GitHub Actions Deployments', type: 'documentation', url: 'https://docs.github.com/en/actions' }],
          practiceIdeas: ['Design a zero-downtime expand-and-contract DB migration + rolling deploy checklist']
        }
      ]
    },
    {
      level: 4,
      title: 'Infrastructure as Code (Terraform)',
      description: 'Declarative HCL, remote state, modules, and Ansible configuration',
      topics: [
        {
          id: 'do-terraform-iac',
          title: 'Terraform Infrastructure as Code, State & Modules',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Provision networks, compute, and managed services declaratively using Terraform modules, remote state locking, and workspaces.',
          whyItMatters: 'Version-controlled IaC makes environment recreation repeatable, auditable, and disaster-recoverable.',
          prerequisites: ['do-networking-protocols', 'do-github-actions'],
          skills: ['Terraform', 'Remote State', 'IaC Modules'],
          concepts: ['Declarative state graph & drift', 'Remote state + locking', 'DRY reusable modules'],
          resources: [{ title: 'Terraform Documentation', type: 'documentation', url: 'https://developer.hashicorp.com/terraform/docs' }],
          practiceIdeas: ['Write a modular Terraform config with dev/prod workspaces and PR plan checks']
        },
        {
          id: 'do-ansible-config',
          title: 'Configuration Management & Idempotent Provisioning (Ansible)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Automate VM hardening, package setup, and TLS/Nginx configuration using idempotent Ansible playbooks, roles, and inventories.',
          whyItMatters: 'Terraform provisions cloud resources; Ansible configures OS packages and services idempotently on VMs.',
          prerequisites: ['do-bash-scripting', 'do-networking-protocols'],
          skills: ['Ansible', 'Idempotency', 'Server Provisioning'],
          concepts: ['Playbooks, roles & inventory', 'Idempotent modules vs raw shell', 'Ansible Vault secrets'],
          resources: [{ title: 'Ansible Official Documentation', type: 'documentation', url: 'https://docs.ansible.com/' }],
          practiceIdeas: ['Write an Ansible playbook installing Docker, UFW, and Nginx idempotently on Ubuntu']
        }
      ]
    },
    {
      level: 5,
      title: 'Kubernetes Orchestration & GitOps',
      description: 'K8s workloads, Ingress, Helm, ArgoCD GitOps, and autoscaling',
      topics: [
        {
          id: 'do-kubernetes-core',
          title: 'Kubernetes Core: Pods, Deployments, Services & Probes',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Operate Pods, Deployments, Services, ConfigMaps/Secrets, PVCs, and readiness/liveness/startup probes.',
          whyItMatters: 'Kubernetes is the universal container orchestrator; misconfigured probes cause cascading pod restarts.',
          prerequisites: ['do-docker-compose-networking'],
          skills: ['Kubernetes', 'Probes & PDBs', 'Services'],
          concepts: ['Control plane & kubelet', 'Readiness vs Liveness probes', 'Resource requests/limits & QoS'],
          resources: [{ title: 'Kubernetes Official Docs', type: 'documentation', url: 'https://kubernetes.io/docs/home/' }],
          practiceIdeas: ['Deploy a 2-tier app on kind/minikube and debug an intentional CrashLoopBackOff']
        },
        {
          id: 'do-kubernetes-ingress-helm',
          title: 'Kubernetes Ingress, Helm Charts & GitOps (ArgoCD)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Route TLS traffic via Ingress controllers, package apps as Helm charts, and sync cluster state declaratively with ArgoCD GitOps.',
          whyItMatters: 'GitOps eliminates manual kubectl apply drift by making Git the single source of truth.',
          prerequisites: ['do-kubernetes-core', 'do-cd-deployment-pipelines'],
          skills: ['Helm', 'Ingress', 'ArgoCD GitOps'],
          concepts: ['Ingress path/host TLS routing', 'Helm values & release rollbacks', 'Pull-based GitOps reconciliation'],
          resources: [{ title: 'Helm Official Docs', type: 'documentation', url: 'https://helm.sh/docs/' }],
          practiceIdeas: ['Package your app in a Helm chart with HPA and deploy via ArgoCD or Helm upgrade/rollback']
        }
      ]
    },
    {
      level: 6,
      title: 'Observability, SRE & Incident Response',
      description: 'Prometheus, Grafana, Loki/ELK logs, OpenTelemetry, and SLOs',
      topics: [
        {
          id: 'do-prometheus-grafana',
          title: 'Observability: Prometheus, Grafana, Logs & OpenTelemetry',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Collect metrics with Prometheus, logs with Loki, traces with OpenTelemetry, and build Grafana SLO burn-rate dashboards.',
          whyItMatters: 'Fast MTTR depends on correlating metrics, structured logs, and distributed traces in one view.',
          prerequisites: ['do-kubernetes-core'],
          skills: ['Prometheus', 'Grafana', 'OpenTelemetry'],
          concepts: ['RED & USE metrics', 'PromQL rate() & histogram_quantile()', 'SLIs, SLOs & error budgets'],
          resources: [{ title: 'Prometheus Docs', type: 'documentation', url: 'https://prometheus.io/docs/introduction/overview/' }],
          practiceIdeas: ['Instrument an API with /metrics and build a Grafana p95 latency + 5xx alert dashboard']
        },
        {
          id: 'do-sre-incidents',
          title: 'SRE Practices: On-Call, Runbooks & Chaos Drills',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Write actionable incident runbooks, run blameless postmortems, practice backup-restore drills, and eliminate toil.',
          whyItMatters: 'Automation without runbooks and tested backups still fails when an unprecedented outage hits at 3 AM.',
          prerequisites: ['do-prometheus-grafana'],
          skills: ['SRE', 'Runbooks', 'Postmortems'],
          concepts: ['Toil elimination & error budgets', 'Actionable vs noisy alerts', 'Blameless postmortem root-cause'],
          resources: [{ title: 'Google SRE Book', type: 'documentation', url: 'https://sre.google/books/' }],
          practiceIdeas: ['Write a runbook and execute a database backup-and-restore drill measuring actual RTO']
        }
      ]
    },
    {
      level: 7,
      title: 'DevSecOps & Supply-Chain Security',
      description: 'Container/IaC scanning, secrets management, and zero-trust policies',
      topics: [
        {
          id: 'do-devsecops',
          title: 'DevSecOps: Secrets, Trivy/Checkov Scanning & Supply Chain',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Enforce Gitleaks, Trivy image CVE scans, Checkov IaC checks, External Secrets / Vault, and Kubernetes NetworkPolicies.',
          whyItMatters: 'Shift-left security catches exposed keys and vulnerable base images before production deploy.',
          prerequisites: ['do-github-actions', 'do-terraform-iac', 'do-kubernetes-core'],
          skills: ['DevSecOps', 'Trivy / Checkov', 'Secrets Management'],
          concepts: ['Image CVE & SBOM scanning', 'Vault / External Secrets Operator', 'K8s NetworkPolicy & Pod Security'],
          resources: [{ title: 'OWASP DevSecOps Guideline', type: 'documentation', url: 'https://owasp.org/' }],
          practiceIdeas: ['Add Gitleaks, Trivy, and Checkov PR gates to a CI/CD pipeline']
        },
        {
          id: 'do-finops-scaling',
          title: 'Cloud Cost Optimization (FinOps) & Autoscaling Tuning',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Tune Kubernetes HPA/VPA, spot-node pools, log retention, and right-size compute to control cloud spend.',
          whyItMatters: 'Unbounded log ingestion and idle over-provisioned clusters burn startup runway fast.',
          prerequisites: ['do-kubernetes-ingress-helm', 'do-prometheus-grafana'],
          skills: ['FinOps', 'HPA / VPA', 'Cost Control'],
          concepts: ['Requests vs limits right-sizing', 'Spot instances with PDBs', 'Log cardinality & retention'],
          resources: [{ title: 'Kubernetes Autoscaling Docs', type: 'documentation', url: 'https://kubernetes.io/docs/concepts/workloads/autoscaling/' }],
          practiceIdeas: ['Audit a Kubernetes deployment manifest to fix missing requests/limits and oversized replicas']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Hardened Multi-Stage Docker + Nginx Reverse Proxy Stack',
      difficulty: 'easy',
      description: 'Containerize a Node/Python API + Postgres app using multi-stage non-root Dockerfiles behind an Nginx TLS reverse proxy in Docker Compose.',
      whyBuildIt: 'Establishes clean containerization, image size reduction, and reverse-proxy routing.',
      estimatedTime: '1 week',
      technologies: ['Docker', 'Docker Compose', 'Nginx', 'Bash'],
      skillsLearned: ['Multi-Stage Dockerfiles', 'Nginx Reverse Proxy', 'Container Security'],
      features: ['<150 MB non-root API image', 'Nginx gzip, headers & /api proxy', 'Healthcheck-gated Compose startup', 'Automated smoke-test Bash script'],
      developmentSteps: [
        'Write a multi-stage Dockerfile with non-root user and HEALTHCHECK',
        'Configure Nginx reverse proxy with security headers and upstream health timeouts',
        'Wire API, Postgres, and Nginx in Docker Compose with isolated networks',
        'Write a defensive Bash smoke-test script (set -euo pipefail) verifying /healthz',
        'Verify graceful SIGTERM shutdown without dropping active requests',
        'Scan image with Trivy and resolve critical CVEs'
      ],
      relatedTopicIds: ['do-linux-core', 'do-bash-scripting', 'do-networking-protocols', 'do-docker-fundamentals']
    },
    {
      title: 'GitHub Actions CI/CD Pipeline with DevSecOps Security Gates',
      difficulty: 'easy',
      description: 'Build an automated GitHub Actions pipeline running unit tests, Gitleaks secret scan, Trivy image scan, and tagged Docker registry publish.',
      whyBuildIt: 'Proves practical CI/CD automation and shift-left DevSecOps.',
      estimatedTime: '1 week',
      technologies: ['GitHub Actions', 'Docker Buildx', 'Trivy', 'Gitleaks'],
      skillsLearned: ['CI/CD Pipelines', 'DevSecOps Gates', 'Artifact Caching'],
      features: ['PR lint + test + Gitleaks gate', 'Buildx layer-cached image build', 'Trivy critical CVE blocker', 'Tag-triggered release workflow'],
      developmentSteps: [
        'Create PR workflow running linter, tests, and Gitleaks secret scanning',
        'Configure Docker Buildx with GitHub Actions cache',
        'Run Trivy vulnerability scan failing builds on CRITICAL CVEs',
        'Add tag-triggered push to GHCR/Docker Hub with immutable semver tags',
        'Add workflow concurrency cancellation for stale PR commits',
        'Document CI/CD badge and pipeline flow in README'
      ],
      relatedTopicIds: ['do-github-actions', 'do-cd-deployment-pipelines', 'do-devsecops']
    },
    {
      title: 'Modular Terraform IaC Stack with PR Plan & Checkov Audits',
      difficulty: 'medium',
      description: 'Author reusable Terraform modules for a multi-tier VPC/compute/DB stack (AWS or LocalStack) with remote state config and automated PR validation.',
      whyBuildIt: 'Demonstrates clean Infrastructure as Code and policy-as-code discipline.',
      estimatedTime: '2 weeks',
      technologies: ['Terraform', 'Checkov', 'tflint', 'GitHub Actions'],
      skillsLearned: ['Terraform Modules', 'Remote State', 'IaC Policy Checks'],
      features: ['Parameterized VPC & App modules', 'Remote state + lock config', 'PR terraform plan comment', 'Zero Checkov high-severity findings'],
      developmentSteps: [
        'Structure Terraform repo into modules/network, modules/app, and envs/dev',
        'Configure remote state backend and sensitive variable handling',
        'Run terraform fmt, validate, tflint, and Checkov in GitHub Actions',
        'Fix any Checkov findings (unencrypted storage, open 0.0.0.0/0 rules)',
        'Verify clean plan/apply/destroy cycle against LocalStack or cloud sandbox',
        'Document module inputs/outputs'
      ],
      relatedTopicIds: ['do-terraform-iac', 'do-devsecops']
    },
    {
      title: 'Kubernetes Helm Deployment with HPA, PDB & NetworkPolicies',
      difficulty: 'medium',
      description: 'Deploy a multi-tier app onto local kind/minikube Kubernetes using a custom Helm chart with readiness probes, HPA autoscaling, PodDisruptionBudget, and zero-trust NetworkPolicies.',
      whyBuildIt: 'Proves production Kubernetes operations beyond basic kubectl apply.',
      estimatedTime: '2-3 weeks',
      technologies: ['Kubernetes', 'Helm', 'Nginx Ingress', 'NetworkPolicy'],
      skillsLearned: ['Helm Charts', 'Kubernetes Autoscaling', 'Zero-Trust Networking'],
      features: ['Parameterized Helm chart', 'Readiness/liveness probes & PDB', 'HPA CPU load-test scale-out', 'Strict pod-to-pod NetworkPolicy'],
      developmentSteps: [
        'Create a Helm chart with Deployment, Service, Ingress, ConfigMap, and HPA templates',
        'Configure accurate CPU/memory requests and limits plus PodDisruptionBudget',
        'Add Ingress TLS routing and verify /healthz readiness gating during rolling update',
        'Apply NetworkPolicy allowing DB access only from API pods',
        'Generate synthetic HTTP load and observe HPA scaling pods up and back down',
        'Test helm rollback on a broken config revision'
      ],
      relatedTopicIds: ['do-kubernetes-core', 'do-kubernetes-ingress-helm', 'do-finops-scaling']
    },
    {
      title: 'Full SRE Observability, GitOps & Backup-Restore Platform',
      difficulty: 'hard',
      description: 'Combine Kubernetes + Prometheus/Grafana/Loki observability, SLO burn-rate alerts, incident runbooks, and an automated DB backup/restore drill in one cohesive platform.',
      whyBuildIt: 'A flagship SRE portfolio project covering monitoring, alerting, and disaster recovery.',
      estimatedTime: '3-4 weeks',
      technologies: ['Kubernetes', 'Prometheus', 'Grafana', 'Loki', 'Helm'],
      skillsLearned: ['PromQL & SLOs', 'Log Correlation', 'Disaster Recovery'],
      features: ['RED metrics & PromQL SLO alerts', 'Loki structured JSON log correlation', 'Automated Postgres backup & restore test', 'Written incident runbooks'],
      developmentSteps: [
        'Deploy kube-prometheus-stack / Prometheus + Grafana + Loki in kind or Docker Compose',
        'Instrument API with Prometheus /metrics and structured JSON logs',
        'Build Grafana operator dashboard showing RPS, 5xx error budget burn, and p95 latency',
        'Configure alert rules linked to written incident runbooks',
        'Automate a scheduled DB dump and test restoring it into a fresh instance, recording RTO',
        'Simulate a pod crash/DB saturation incident and document postmortem'
      ],
      relatedTopicIds: ['do-prometheus-grafana', 'do-sre-incidents', 'do-kubernetes-ingress-helm']
    }
  ],
  interviewPreparation: [
    'What happens at the Linux kernel level when you run `docker run` (namespaces, cgroups, overlayfs)?',
    'Compare Readiness, Liveness, and Startup probes in Kubernetes — what goes wrong if liveness checks the database?',
    'Explain how Terraform tracks state and how you prevent concurrent `terraform apply` corruption.',
    'Compare Blue-Green, Canary, and Rolling deployments — how do you handle database schema changes during them?',
    'A Kubernetes pod is in CrashLoopBackOff — walk through your exact kubectl debugging steps.',
    'Explain SLI, SLO, Error Budget, and why 100% reliability is usually the wrong target.',
    'How do you secure CI/CD pipelines against leaked secrets and vulnerable container base images?'
  ],
  recommendedResources: [
    { title: 'Kubernetes Official Documentation', type: 'documentation', url: 'https://kubernetes.io/docs/home/' },
    { title: 'HashiCorp Terraform Documentation', type: 'documentation', url: 'https://developer.hashicorp.com/terraform/docs' },
    { title: 'Google SRE Book', type: 'documentation', url: 'https://sre.google/books/' },
    { title: 'Prometheus & Grafana Docs', type: 'documentation', url: 'https://prometheus.io/docs/introduction/overview/' }
  ]
};
