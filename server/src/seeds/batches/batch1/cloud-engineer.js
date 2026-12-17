module.exports = {
  slug: 'cloud-engineer',
  title: 'Cloud Engineer (AWS / GCP / Azure)',
  category: 'Cloud & DevOps',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Architect, automate, secure, and operate resilient cloud infrastructure using Linux, networking, IAM, Terraform, Kubernetes, and FinOps observability.',
  requiredSkills: [
    'Linux & Shell Scripting',
    'Cloud Networking (VPC, DNS, Load Balancing)',
    'IAM & Cloud Security',
    'AWS / GCP / Azure Core Services',
    'Terraform (IaC)',
    'Docker & Kubernetes',
    'Monitoring & Logging',
    'FinOps & Cost Optimization'
  ],
  tags: ['software', 'cloud', 'infrastructure', 'security'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Cloud Engineer',
      'Cloud Infrastructure Engineer',
      'Site Reliability Engineer (SRE)',
      'Platform Engineer'
    ],
    certifications: [
      'AWS Certified Solutions Architect - Associate',
      'HashiCorp Certified: Terraform Associate',
      'Certified Kubernetes Administrator (CKA)'
    ],
    typicalEmployers: [
      'Cloud Hyperscalers & Partners (AWS, Google Cloud, Microsoft, Searce)',
      'FinTech & High-Scale Product Companies (Razorpay, PhonePe, Flipkart, Jio)',
      'Global IT & Cloud Consultancies (Accenture, TCS, Cognizant, Wipro)'
    ],
    entryRoute: 'Strong Linux + networking fundamentals, one primary cloud (AWS or GCP) with Terraform IaC projects, and an Associate-level certification backed by hands-on labs.',
    futureOutlook: 'Cloud platform engineering, multi-region resilience, Kubernetes standardization, and FinOps cost governance remain top priorities across enterprises.'
  },
  levels: [
    {
      level: 1,
      title: 'Linux, Networking & Cloud Core',
      description: 'OS internals, TCP/IP, DNS, TLS, and cloud account/IAM foundations.',
      topics: [
        {
          id: 'cld-linux-net',
          title: 'Linux Administration & Cloud Networking (TCP/IP, DNS, TLS)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Manage systemd services, permissions, processes, CIDR subnetting, DNS records, NAT, and TLS handshakes.',
          whyItMatters: 'Every cloud outage or connectivity bug eventually comes down to DNS, routing tables, security groups, or Linux limits.',
          prerequisites: [],
          skills: ['Linux', 'TCP/IP & CIDR', 'DNS & TLS'],
          concepts: ['CIDR subnetting & routing tables', 'DNS A/CNAME/ALIAS & TTL', 'systemd, ss, curl & tcpdump'],
          resources: [
            { title: 'Cloudflare Learning Center (DNS/TLS)', type: 'documentation', url: 'https://www.cloudflare.com/learning/' }
          ],
          practiceIdeas: ['Calculate /24 and /26 VPC subnet splits and trace a DNS + TLS handshake with dig and curl -v']
        },
        {
          id: 'cld-iam-security',
          title: 'Cloud IAM, Least Privilege & Account Governance',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Design IAM roles, policies, OIDC federation for CI/CD, KMS encryption, and budget/billing alarms.',
          whyItMatters: 'Leaked root/IAM keys and overly permissive roles are the #1 cloud security breach vector.',
          prerequisites: [],
          skills: ['IAM', 'KMS', 'OIDC Federation'],
          concepts: ['Roles vs long-lived access keys', 'Least-privilege policy evaluation', 'Billing alerts & SCPs'],
          resources: [
            { title: 'AWS IAM Documentation', type: 'documentation', url: 'https://docs.aws.amazon.com/iam/' }
          ],
          practiceIdeas: ['Write a least-privilege IAM policy allowing read/write to a single S3 prefix only']
        }
      ]
    },
    {
      level: 2,
      title: 'Compute, Storage & VPC Architecture',
      description: 'Virtual private clouds, load balancers, object/block storage, and managed databases.',
      topics: [
        {
          id: 'cld-vpc',
          title: 'VPC Design: Public/Private Subnets, NAT & Load Balancers',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Architect multi-AZ VPCs with public ALB/NLB tiers, private app/DB subnets, NAT gateways, and VPC endpoints.',
          whyItMatters: 'Proper network segmentation isolates databases from the public internet while maintaining high availability.',
          prerequisites: ['cld-linux-net', 'cld-iam-security'],
          skills: ['VPC', 'Load Balancing', 'High Availability'],
          concepts: ['Public vs private subnets & IGW/NAT', 'Security groups vs NACLs', 'L4 NLB vs L7 ALB'],
          resources: [
            { title: 'AWS VPC Documentation', type: 'documentation', url: 'https://docs.aws.amazon.com/vpc/' }
          ],
          practiceIdeas: ['Draw and validate a 2-AZ VPC architecture with private DB subnets and an internet-facing ALB']
        },
        {
          id: 'cld-compute-storage',
          title: 'Cloud Compute, Auto Scaling, S3 & Managed Databases',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Configure autoscaling compute groups, serverless functions, S3 lifecycle/versioning, and Multi-AZ RDS/Postgres backups.',
          whyItMatters: 'Matching workload patterns to VMs, containers, or serverless directly impacts reliability and cost.',
          prerequisites: ['cld-vpc'],
          skills: ['Auto Scaling', 'Object Storage (S3)', 'Managed RDS'],
          concepts: ['Horizontal auto-scaling & health checks', 'S3 storage classes & lifecycle rules', 'Automated backups & Multi-AZ failover'],
          resources: [
            { title: 'AWS Well-Architected Framework', type: 'documentation', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html' }
          ],
          practiceIdeas: ['Configure S3 lifecycle rules transitioning logs to archival storage after 30 days']
        }
      ]
    },
    {
      level: 3,
      title: 'Infrastructure as Code (Terraform)',
      description: 'Declarative provisioning, remote state, modules, and drift detection.',
      topics: [
        {
          id: 'cld-terraform-core',
          title: 'Terraform Fundamentals, State & Modules',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Write HCL resources, variables, outputs, remote state backends with locking, and reusable Terraform modules.',
          whyItMatters: 'Manual console clicks ("ClickOps") cannot be reviewed, audited, or replicated across dev/staging/prod.',
          prerequisites: ['cld-vpc', 'cld-compute-storage'],
          skills: ['Terraform', 'HCL', 'Remote State'],
          concepts: ['Plan/Apply lifecycle & state graph', 'Remote state locking', 'Parameterized reusable modules'],
          resources: [
            { title: 'Terraform Official Docs', type: 'documentation', url: 'https://developer.hashicorp.com/terraform/docs' }
          ],
          practiceIdeas: ['Provision a modular VPC + security group stack using Terraform and inspect terraform plan']
        },
        {
          id: 'cld-iac-ci',
          title: 'IaC CI/CD, Drift Detection & Policy Checks',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Automate terraform fmt/validate/plan on pull requests using OIDC auth and static security scanners (tfsec/Checkov).',
          whyItMatters: 'Catching misconfigured public buckets or open 0.0.0.0/0 SSH ports in PRs prevents production incidents.',
          prerequisites: ['cld-terraform-core'],
          skills: ['GitOps', 'Policy-as-Code', 'OIDC CI'],
          concepts: ['PR plan previews', 'Static IaC security scanning', 'State drift remediation'],
          resources: [
            { title: 'Terraform CI/CD Guide', type: 'documentation', url: 'https://developer.hashicorp.com/terraform/tutorials/automation' }
          ],
          practiceIdeas: ['Add terraform validate and Checkov/tflint checks to a GitHub Actions PR workflow']
        }
      ]
    },
    {
      level: 4,
      title: 'Containers & Kubernetes in the Cloud',
      description: 'Docker optimization, Kubernetes workloads, ingress, and autoscaling.',
      topics: [
        {
          id: 'cld-docker',
          title: 'Production Containers & Multi-Stage Docker Builds',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Build minimal non-root images with multi-stage Dockerfiles, healthchecks, and vulnerability scanning.',
          whyItMatters: 'Bloated root containers slow down autoscaling and widen the attack surface.',
          prerequisites: ['cld-linux-net'],
          skills: ['Docker', 'Container Security', 'Multi-Stage Builds'],
          concepts: ['Layer caching & distroless/alpine bases', 'Non-root USER & read-only rootfs', 'HEALTHCHECK & graceful SIGTERM'],
          resources: [
            { title: 'Docker Documentation', type: 'documentation', url: 'https://docs.docker.com/' }
          ],
          practiceIdeas: ['Shrink a Node/Python app Docker image by >60% using a multi-stage build and non-root user']
        },
        {
          id: 'cld-k8s-core',
          title: 'Kubernetes Architecture, Deployments & Services',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Deploy Pods, Deployments, Services, Ingress, ConfigMaps/Secrets, and resource requests/limits on managed Kubernetes.',
          whyItMatters: 'Kubernetes is the standard orchestration layer for cloud-native microservices.',
          prerequisites: ['cld-docker', 'cld-vpc'],
          skills: ['Kubernetes', 'Deployments', 'Ingress'],
          concepts: ['Control plane vs worker nodes', 'Readiness/liveness probes', 'ClusterIP, LoadBalancer & Ingress'],
          resources: [
            { title: 'Kubernetes Official Docs', type: 'documentation', url: 'https://kubernetes.io/docs/home/' }
          ],
          practiceIdeas: ['Deploy a 2-tier web app + database on local kind/minikube with readiness probes and Ingress']
        },
        {
          id: 'cld-k8s-scale',
          title: 'Kubernetes Autoscaling, Helm & RBAC',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Configure Horizontal Pod Autoscaler (HPA), PodDisruptionBudgets, Helm charts, and namespace NetworkPolicies.',
          whyItMatters: 'Zero-downtime rollouts and autoscaling require proper PDBs, resource requests, and network isolation.',
          prerequisites: ['cld-k8s-core'],
          skills: ['Helm', 'HPA', 'Kubernetes RBAC'],
          concepts: ['HPA CPU/custom metrics', 'PodDisruptionBudget & rolling updates', 'NetworkPolicy zero-trust'],
          resources: [
            { title: 'Helm Documentation', type: 'documentation', url: 'https://helm.sh/docs/' }
          ],
          practiceIdeas: ['Package an application as a parameterized Helm chart with HPA and PodDisruptionBudget']
        }
      ]
    },
    {
      level: 5,
      title: 'Observability, SRE & FinOps',
      description: 'Metrics, logs, distributed tracing, incident response, and cloud cost control.',
      topics: [
        {
          id: 'cld-observability',
          title: 'Cloud Monitoring, Logs & SLOs (Prometheus / Grafana)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Instrument RED/USE metrics, structured JSON logs, Prometheus/Grafana dashboards, and actionable SLO burn-rate alerts.',
          whyItMatters: 'Without observability, teams fly blind during production incidents.',
          prerequisites: ['cld-k8s-core', 'cld-compute-storage'],
          skills: ['Prometheus', 'Grafana', 'SLOs'],
          concepts: ['RED & USE golden signals', 'SLIs, SLOs & error budgets', 'Structured log correlation'],
          resources: [
            { title: 'Prometheus Documentation', type: 'documentation', url: 'https://prometheus.io/docs/introduction/overview/' },
            { title: 'Grafana Documentation', type: 'documentation', url: 'https://grafana.com/docs/' }
          ],
          practiceIdeas: ['Set up Prometheus + Grafana in Docker Compose scraping a sample service and alert on 5xx rate']
        },
        {
          id: 'cld-finops-dr',
          title: 'FinOps Cost Optimization & Disaster Recovery',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Right-size compute, use Spot/Reserved capacity, eliminate idle NAT/EBS waste, and design RPO/RTO backup drills.',
          whyItMatters: 'Cloud engineers are expected to deliver reliability within strict monthly budget guardrails.',
          prerequisites: ['cld-compute-storage', 'cld-observability'],
          skills: ['FinOps', 'Disaster Recovery', 'RPO / RTO'],
          concepts: ['RPO vs RTO backup strategies', 'Right-sizing & Spot instances', 'Egress & idle resource audits'],
          resources: [
            { title: 'AWS Well-Architected Cost Optimization', type: 'documentation', url: 'https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html' }
          ],
          practiceIdeas: ['Audit a sample Terraform/cloud bill to cut 30% waste via rightsizing and lifecycle rules']
        },
        {
          id: 'cld-serverless',
          title: 'Serverless & Event-Driven Cloud Patterns',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Build event-driven workflows using cloud functions, object-storage triggers, and managed queues (SQS/PubSub).',
          whyItMatters: 'Spiky or asynchronous workloads are often far cheaper and simpler on serverless queues.',
          prerequisites: ['cld-compute-storage'],
          skills: ['Serverless', 'Message Queues', 'Event-Driven'],
          concepts: ['Cold starts & concurrency limits', 'SQS/PubSub dead-letter queues', 'Idempotent event handlers'],
          resources: [
            { title: 'Google Cloud Run / Serverless Docs', type: 'documentation', url: 'https://cloud.google.com/run/docs' }
          ],
          practiceIdeas: ['Design an async image-thumbnail pipeline triggered by object upload -> queue -> worker']
        }
      ]
    },
    {
      level: 6,
      title: 'Cloud Security Posture & Reliability Engineering',
      description: 'Zero-trust networking, secrets management, and chaos/resilience drills.',
      topics: [
        {
          id: 'cld-secrets-kms',
          title: 'Secrets Management, KMS & Supply-Chain Security',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Rotate database credentials with Secrets Manager, encrypt data with KMS envelope encryption, and sign/scan container images.',
          whyItMatters: 'Hardcoded .env secrets and unscanned base images are among the most common cloud audit failures.',
          prerequisites: ['cld-iam-security', 'cld-docker'],
          skills: ['Secrets Manager', 'KMS', 'Image Scanning'],
          concepts: ['Envelope encryption with KMS', 'Dynamic secret rotation', 'SBOM & CVE image scanning'],
          resources: [
            { title: 'AWS KMS Documentation', type: 'documentation', url: 'https://docs.aws.amazon.com/kms/' }
          ],
          practiceIdeas: ['Run Trivy against your multi-stage Docker image and eliminate all critical/high OS CVEs']
        },
        {
          id: 'cld-resilience-drills',
          title: 'Multi-AZ Resilience, Runbooks & Incident Postmortems',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Design graceful degradation, circuit breakers, automated health-check failovers, and blameless postmortem runbooks.',
          whyItMatters: 'Cloud reliability is proven during failures, not during sunny-day benchmarks.',
          prerequisites: ['cld-observability', 'cld-finops-dr'],
          skills: ['Incident Response', 'Runbooks', 'Fault Tolerance'],
          concepts: ['Blast radius containment', 'Graceful degradation & backpressure', 'Blameless postmortem action items'],
          resources: [
            { title: 'Google SRE Book', type: 'documentation', url: 'https://sre.google/books/' }
          ],
          practiceIdeas: ['Write an incident runbook for high DB connection saturation and test killing a pod under load']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Static Website & CDN Hosting with Automated CI/CD & TLS',
      difficulty: 'easy',
      description: 'Deploy a versioned static web app behind object storage, CDN caching, custom HTTPS TLS headers, and automated GitHub Actions invalidation.',
      whyBuildIt: 'Builds rock-solid intuition for DNS, CDN caching, TLS, and least-privilege CI deployment.',
      estimatedTime: '1 week',
      technologies: ['Terraform / CLI', 'Object Storage', 'CDN', 'GitHub Actions'],
      skillsLearned: ['DNS & TLS', 'CDN Caching', 'OIDC CI Deployment'],
      features: ['Private bucket + CDN origin access', 'Cache-Control headers for assets vs HTML', 'Automated cache invalidation on push', 'Zero static credentials in CI'],
      developmentSteps: [
        'Provision an object storage bucket and CDN distribution via Terraform or local emulator (LocalStack)',
        'Configure origin access control so the bucket is not directly public',
        'Set immutable long-TTL cache headers for hashed assets and short TTL for index.html',
        'Add security headers (CSP, HSTS, X-Content-Type-Options) at CDN edge',
        'Wire GitHub Actions to sync build artifacts and invalidate CDN cache',
        'Verify headers and caching behaviour using curl -I'
      ],
      relatedTopicIds: ['cld-linux-net', 'cld-iam-security']
    },
    {
      title: 'Modular Multi-Tier VPC & Load-Balanced Stack in Terraform',
      difficulty: 'easy',
      description: 'Write reusable Terraform modules provisioning a 2-AZ VPC, public ALB, private app instances, and an isolated database subnet with automated security scanning.',
      whyBuildIt: 'Demonstrates clean Infrastructure as Code and cloud networking—the #1 Cloud Engineer interview test.',
      estimatedTime: '1-2 weeks',
      technologies: ['Terraform', 'AWS / LocalStack', 'tflint', 'Checkov'],
      skillsLearned: ['Terraform Modules', 'VPC Segmentation', 'IaC Security Scanning'],
      features: ['Reusable VPC and compute modules', 'Strict security group chaining', 'Remote state backend config', 'PR lint & Checkov CI checks'],
      developmentSteps: [
        'Structure Terraform repository into environments/dev and modules/vpc, modules/app',
        'Define 2-AZ public and private subnets with route tables and NAT gateway',
        'Chain security groups so DB accepts traffic only from app security group',
        'Configure remote state backend with locking and sensitive variable handling',
        'Run terraform fmt, terraform validate, tflint, and Checkov in GitHub Actions',
        'Document module inputs, outputs, and architecture diagram in README'
      ],
      relatedTopicIds: ['cld-vpc', 'cld-terraform-core', 'cld-iac-ci']
    },
    {
      title: 'Production-Hardened Containerized Microservice on Kubernetes',
      difficulty: 'medium',
      description: 'Package a multi-tier Node/Python API + Redis app into minimal non-root Docker images and deploy on Kubernetes (kind/EKS/GKE) with Helm, HPA, and NetworkPolicies.',
      whyBuildIt: 'Proves hands-on Kubernetes operations beyond basic pod creation.',
      estimatedTime: '2-3 weeks',
      technologies: ['Docker', 'Kubernetes', 'Helm', 'NetworkPolicy'],
      skillsLearned: ['Container Hardening', 'Helm Templating', 'Kubernetes Autoscaling'],
      features: ['Multi-stage non-root Dockerfiles', 'Readiness/liveness probes & graceful shutdown', 'HorizontalPodAutoscaler load test', 'Zero-trust namespace NetworkPolicy'],
      developmentSteps: [
        'Write multi-stage Dockerfiles running as non-root user with HEALTHCHECK',
        'Create a Helm chart with Deployment, Service, Ingress, and ConfigMap/Secret templates',
        'Configure CPU/memory requests and limits plus PodDisruptionBudget',
        'Apply a NetworkPolicy restricting Redis access exclusively to API pods',
        'Enable HPA and trigger synthetic load to watch pods scale up and down',
        'Verify zero-downtime rolling update during active requests'
      ],
      relatedTopicIds: ['cld-docker', 'cld-k8s-core', 'cld-k8s-scale']
    },
    {
      title: 'Full-Stack Observability & SLO Alerting Stack',
      difficulty: 'medium',
      description: 'Deploy Prometheus, Grafana, and Loki in Docker/Kubernetes to monitor a sample API, visualize RED golden signals, and fire SLO error-budget alerts.',
      whyBuildIt: 'Shows SRE readiness: turning raw metrics and logs into actionable dashboards and alerts.',
      estimatedTime: '2 weeks',
      technologies: ['Prometheus', 'Grafana', 'Loki', 'Docker Compose'],
      skillsLearned: ['PromQL', 'SLO Alerting', 'Structured Logging'],
      features: ['RED metrics dashboard (Rate, Errors, Duration)', 'Centralized JSON log aggregation', 'Prometheus alert rules on 5xx burn rate', 'Runbook-linked alert annotations'],
      developmentSteps: [
        'Instrument a sample HTTP service with /metrics Prometheus endpoint and JSON logs',
        'Deploy Prometheus, Grafana, and Loki via Docker Compose or Helm',
        'Write PromQL queries for request rate, error percentage, and p95/p99 latency',
        'Build a Grafana operator dashboard answering service health at a glance',
        'Configure Prometheus alerting rules for high 5xx error rate and pod restarts',
        'Simulate an outage/latency spike and verify alert firing and log correlation'
      ],
      relatedTopicIds: ['cld-observability', 'cld-k8s-core']
    },
    {
      title: 'GitOps Multi-Environment Cloud Platform with DR & FinOps Guardrails',
      difficulty: 'hard',
      description: 'Architect a complete GitOps-managed cloud platform combining Terraform IaC, Kubernetes cluster workloads, automated backup/restore drill, and FinOps cost-check CI gates.',
      whyBuildIt: 'A flagship Cloud/SRE portfolio piece covering IaC, Kubernetes, observability, and disaster recovery.',
      estimatedTime: '4-5 weeks',
      technologies: ['Terraform', 'Kubernetes', 'Prometheus', 'GitHub Actions', 'Infracost / Checkov'],
      skillsLearned: ['GitOps Platform Design', 'Disaster Recovery Drills', 'FinOps Automation'],
      features: ['Dev/Staging/Prod Terraform workspaces', 'Automated DB backup & restore verification', 'PR cost-estimation & security policy gates', 'End-to-end observability & runbooks'],
      developmentSteps: [
        'Provision isolated dev and prod environments using parameterized Terraform modules',
        'Integrate OIDC-based GitHub Actions with Checkov security and cost-diff checks on PRs',
        'Deploy containerized workloads with Helm, HPA, and Prometheus SLO alerts',
        'Automate a scheduled database snapshot and test restoring it to a scratch instance',
        'Measure actual RTO/RPO during the restore drill and document findings',
        'Publish architecture diagram, FinOps checklist, and incident runbooks'
      ],
      relatedTopicIds: ['cld-terraform-core', 'cld-iac-ci', 'cld-k8s-scale', 'cld-observability', 'cld-finops-dr']
    }
  ],
  interviewPreparation: [
    'Trace everything that happens from typing https://api.example.com in a browser to receiving a response from a load-balanced cloud backend.',
    'Explain the difference between a Security Group and a Network ACL in a VPC.',
    'How do you manage Terraform state safely across a team of 10 engineers?',
    'What happens step-by-step when Kubernetes performs a rolling update of a Deployment?',
    'Explain SLI, SLO, SLA, and error budgets with a concrete example.',
    'A pod is stuck in CrashLoopBackOff or ImagePullBackOff — walk through your exact debugging commands.',
    'How would you cut a company’s cloud bill by 30% without hurting reliability?'
  ],
  recommendedResources: [
    { title: 'AWS Well-Architected Framework', type: 'documentation', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html' },
    { title: 'HashiCorp Terraform Documentation', type: 'documentation', url: 'https://developer.hashicorp.com/terraform/docs' },
    { title: 'Kubernetes Official Documentation', type: 'documentation', url: 'https://kubernetes.io/docs/home/' },
    { title: 'Prometheus & Grafana Docs', type: 'documentation', url: 'https://prometheus.io/docs/introduction/overview/' }
  ]
};
