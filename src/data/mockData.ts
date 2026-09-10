import { Course, ReferralJob, Testimonial, Partner, FAQItem } from '@/types';

export const COURSES: Course[] = [
  {
    id: 'aws-devops-mastery',
    title: 'Cloud DevOps & AWS Solutions Architect',
    slug: 'aws-cloud-devops-architect',
    category: 'Cloud & DevOps',
    tag: 'Highest Placement Rate',
    duration: '16 Weeks',
    mode: 'Live Online',
    level: 'Beginner to Pro',
    rating: 4.9,
    reviewsCount: 312,
    description: 'Master industry-grade AWS architectures, Docker containerization, Kubernetes orchestration, Terraform Infrastructure as Code, CI/CD with Jenkins & GitHub Actions.',
    skills: ['AWS Services', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD Pipelines', 'Linux Shell', 'Prometheus & Grafana', 'Helm'],
    modules: [
      { title: 'Module 1: Cloud Fundamentals & Core AWS Services', topics: ['VPC, Subnets, Gateways', 'EC2, IAM, S3, RDS, DynamoDB', 'High Availability & Auto Scaling'] },
      { title: 'Module 2: Containerization with Docker & Podman', topics: ['Container Architectures', 'Dockerfile Multi-stage builds', 'Networking & Volumes', 'Registry Management'] },
      { title: 'Module 3: Kubernetes Orchestration at Scale', topics: ['K8s Architecture & Pods', 'Deployments & StatefulSets', 'Ingress Controllers', 'ConfigMaps & Secrets'] },
      { title: 'Module 4: Infrastructure as Code & GitOps CI/CD', topics: ['Terraform Modules & State', 'GitHub Actions Workflows', 'ArgoCD GitOps', 'Production Monitoring with Prometheus'] },
    ],
    realWorldProjects: [
      'Multi-Tier Production E-Commerce Architecture on AWS EKS',
      'Automated Zero-Downtime Blue/Green Deployment with Terraform & GitHub Actions',
      'Observability Stack Deployment with Prometheus, Grafana, and Alertmanager'
    ],
    careerRoles: ['DevOps Engineer', 'Cloud Architect', 'Site Reliability Engineer (SRE)', 'Platform Engineer'],
    featured: true,
    upcomingBatch: 'Starts Saturday • Weekend Cohort',
    priceINR: 24999,
    originalPriceINR: 34999,
  },
  {
    id: 'fullstack-nextjs-nodejs',
    title: 'Full Stack Web Engineering (Next.js & Node.js)',
    slug: 'fullstack-nextjs-nodejs-engineering',
    category: 'Full Stack',
    tag: 'High Demand Track',
    duration: '20 Weeks',
    mode: 'Live Online',
    level: 'Beginner to Pro',
    rating: 4.95,
    reviewsCount: 428,
    description: 'Build robust, scalable full-stack web applications with Next.js App Router, React 19, TypeScript, Node.js microservices, PostgreSQL, Prisma, and Redis caching.',
    skills: ['Next.js 15+', 'React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Tailwind CSS', 'GraphQL', 'System Design'],
    modules: [
      { title: 'Module 1: Modern Frontend with Next.js & TypeScript', topics: ['Server Components & Client Actions', 'Tailwind CSS & ShadCN UI', 'State Management & React Query'] },
      { title: 'Module 2: Backend Architecture & REST/GraphQL APIs', topics: ['Node.js & Express / NestJS', 'RESTful API Design Standards', 'GraphQL Schemas & Resolvers'] },
      { title: 'Module 3: Relational & NoSQL Database Engineering', topics: ['PostgreSQL & Normalized Schemas', 'Prisma ORM & Migrations', 'Redis In-Memory Caching & Queues'] },
      { title: 'Module 4: Authentication, Security & Deployment', topics: ['JWT & OAuth2 (Google/GitHub)', 'Role-Based Access Control (RBAC)', 'Dockerization & Cloud Deployment'] },
    ],
    realWorldProjects: [
      'SaaS Analytics & Billing Dashboard with Stripe & Webhooks',
      'Real-Time Collaborative Workspace with WebSockets & Redis PubSub',
      'High-Concurrency Job Application Platform with RabbitMQ Workers'
    ],
    careerRoles: ['Full Stack Developer', 'Frontend Engineer', 'Backend Engineer', 'Product Engineer'],
    featured: true,
    upcomingBatch: 'Starts Monday • Evening Cohort',
    priceINR: 24999,
    originalPriceINR: 34999,
  },
  {
    id: 'generative-ai-data-science',
    title: 'Generative AI, LLMs & Applied Data Science',
    slug: 'generative-ai-llm-data-science',
    category: 'AI & Data',
    tag: 'Future-Proof',
    duration: '18 Weeks',
    mode: 'Live Online',
    level: 'Beginner to Pro',
    rating: 4.92,
    reviewsCount: 219,
    description: 'Master modern Machine Learning, Deep Learning, Large Language Model architectures, RAG pipelines with LangChain/LlamaIndex, and Vector DBs like Pinecone & Chroma.',
    skills: ['Python', 'PyTorch', 'LangChain', 'LlamaIndex', 'Vector Databases (Chroma/Pinecone)', 'OpenAI / Anthropic APIs', 'Hugging Face', 'Pandas & NumPy'],
    modules: [
      { title: 'Module 1: Advanced Python & Data Analytics', topics: ['NumPy, Pandas & Exploratory Data Analysis', 'Statistical Modeling & Data Visualization'] },
      { title: 'Module 2: Machine Learning & Deep Neural Networks', topics: ['Supervised & Unsupervised Learning', 'PyTorch Basics', 'CNNs and Transformer Architectures'] },
      { title: 'Module 3: Large Language Models & Prompt Engineering', topics: ['Tokenization & Attention Mechanisms', 'Prompt Optimization Techniques', 'Fine-Tuning Open Source LLMs (Llama 3)'] },
      { title: 'Module 4: Autonomous AI Agents & Production RAG Systems', topics: ['Retrieval-Augmented Generation (RAG)', 'Hybrid Vector Search', 'Agentic Workflows & Tool Calling'] },
    ],
    realWorldProjects: [
      'Enterprise Knowledge Base RAG Assistant with Vector Search',
      'Autonomous Multi-Agent Market Research Analyst',
      'Predictive Customer Churn Model with End-to-End MLOps Pipeline'
    ],
    careerRoles: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'LLM Application Developer'],
    featured: true,
    upcomingBatch: 'Starts Next Weekend • Limited Seats',
    priceINR: 27999,
    originalPriceINR: 39999,
  },
  {
    id: 'cybersecurity-cloud-defense',
    title: 'Cloud Cybersecurity & Ethical Defense',
    slug: 'cloud-cybersecurity-defense',
    category: 'Cybersecurity',
    tag: 'Enterprise Critical',
    duration: '16 Weeks',
    mode: 'Hybrid Bootcamp',
    level: 'Intermediate',
    rating: 4.88,
    reviewsCount: 174,
    description: 'Defend enterprise infrastructure across AWS, Azure, and on-premise environments. Learn vulnerability assessment, SIEM monitoring, threat hunting, and compliance.',
    skills: ['Cloud Security Posture', 'AWS GuardDuty & SecurityHub', 'SIEM & SOC Operations', 'Wireshark', 'Penetration Testing', 'Identity Governance (IAM)'],
    modules: [
      { title: 'Module 1: Networking & Security Fundamentals', topics: ['TCP/IP, Firewalls, WAF & Zero-Trust', 'Public Key Infrastructure (PKI) & SSL/TLS'] },
      { title: 'Module 2: Cloud Threat Modeling & AWS Security', topics: ['IAM Privilege Escalation Defense', 'KMS Encryption at Rest and Transit', 'VPC Flow Logs Analysis'] },
      { title: 'Module 3: SOC Operations, SIEM & Incident Response', topics: ['Splunk / Elastic SIEM', 'Alert Triage & Forensics', 'MITRE ATT&CK Framework Mapping'] },
    ],
    realWorldProjects: [
      'Zero-Trust Cloud Network Architecture on Multi-Account AWS',
      'Automated Threat Detection & Slack Incident Notification Engine'
    ],
    careerRoles: ['Cloud Security Engineer', 'SOC Analyst', 'Cybersecurity Specialist', 'Security Architect'],
    upcomingBatch: 'Starts Saturday • Weekend Cohort',
    priceINR: 24999,
    originalPriceINR: 34999,
  },
  {
    id: 'python-data-analytics-bi',
    title: 'Data Analytics with Python, SQL & Power BI',
    slug: 'python-sql-power-bi-analytics',
    category: 'AI & Data',
    tag: 'Fast-Track Career',
    duration: '12 Weeks',
    mode: 'Live Online',
    level: 'Beginner to Pro',
    rating: 4.89,
    reviewsCount: 380,
    description: 'Transform raw data into executive dashboards. Master complex SQL queries, Python data wrangling, DAX modeling in Power BI, and business storytelling.',
    skills: ['SQL (PostgreSQL/MySQL)', 'Python (Pandas, Seaborn)', 'Power BI', 'DAX', 'Excel Modeling', 'Tableau', 'Data Storytelling'],
    modules: [
      { title: 'Module 1: Advanced SQL for Data Analysis', topics: ['Window Functions, CTEs, Joins', 'Database Optimization & Stored Procedures'] },
      { title: 'Module 2: Python for Data Science', topics: ['Data Cleaning, Feature Engineering', 'Statistical Hypothesis Testing'] },
      { title: 'Module 3: Power BI Dashboards & DAX', topics: ['Star Schemas & Dimensional Modeling', 'Complex DAX Metrics', 'Interactive Storyboards'] },
    ],
    realWorldProjects: [
      'Global Retail Sales & Inventory Optimization Executive Dashboard',
      'Financial Risk & Customer Lifetime Value (LTV) Forecast Model'
    ],
    careerRoles: ['Data Analyst', 'BI Developer', 'Business Analyst', 'Analytics Consultant'],
    upcomingBatch: 'Starts Next Tuesday • Evening Cohort',
    priceINR: 19999,
    originalPriceINR: 29999,
  },
  {
    id: 'automation-qa-testing',
    title: 'Software Automation Testing (Selenium, Playwright & Cypress)',
    slug: 'software-automation-testing-qa',
    category: 'Testing',
    tag: 'Job Ready',
    duration: '14 Weeks',
    mode: 'Live Online',
    level: 'Beginner to Pro',
    rating: 4.85,
    reviewsCount: 195,
    description: 'Become a high-caliber QA Automation Engineer. Master Java/Python Selenium, Playwright, Cypress, API testing with Postman & RestAssured, and CI/CD integration.',
    skills: ['Playwright', 'Selenium WebDriver', 'Java/JavaScript', 'Cypress', 'Postman / RestAssured API', 'Jenkins CI/CD', 'Cucumber BDD'],
    modules: [
      { title: 'Module 1: Test Design & Core Automation Concepts', topics: ['Locators, Page Object Model (POM)', 'Cross-Browser Execution Strategy'] },
      { title: 'Module 2: API Testing & Contract Validation', topics: ['RestAssured, Newman, Postman Scripts', 'Mocking & Integration Testing'] },
      { title: 'Module 3: Modern Playwright & CI/CD Pipeline Integration', topics: ['Headless Executions & Trace Viewer', 'GitHub Actions Test Automation Matrix'] },
    ],
    realWorldProjects: [
      'End-to-End Enterprise E-Commerce Automation Suite with Playwright',
      'Continuous API Testing Framework with Automated Slack Reporting'
    ],
    careerRoles: ['QA Automation Engineer', 'SDET', 'Software Test Lead'],
    upcomingBatch: 'Starts Saturday • Weekend Cohort',
    priceINR: 19999,
    originalPriceINR: 27999,
  }
];

export const REFERRAL_JOBS: ReferralJob[] = [
  {
    id: 'ref-1',
    company: 'Amazon Web Services',
    logo: 'AWS',
    logoUrl: 'https://icon.horse/icon/amazon.com',
    role: 'Cloud DevOps Engineer (L4/L5)',
    department: 'Cloud Infrastructure',
    location: 'Bangalore / Hyderabad / Hybrid',
    type: 'Hybrid',
    experienceRequired: '1 - 4 Years',
    salaryRange: '₹18 - ₹32 LPA',
    verifiedReferrers: 14,
    postedAgo: '1 day ago',
    tags: ['AWS', 'Terraform', 'Kubernetes', 'Python']
  },
  {
    id: 'ref-2',
    company: 'Microsoft',
    logo: 'MSFT',
    logoUrl: 'https://icon.horse/icon/microsoft.com',
    role: 'Software Engineer - Full Stack',
    department: 'Azure Developer Tools',
    location: 'Hyderabad / Noida / Remote',
    type: 'Remote',
    experienceRequired: '0 - 3 Years (Freshers Eligible)',
    salaryRange: '₹20 - ₹35 LPA',
    verifiedReferrers: 19,
    postedAgo: '3 hours ago',
    tags: ['TypeScript', 'React', 'Node.js', 'Distributed Systems']
  },
  {
    id: 'ref-3',
    company: 'Google',
    logo: 'GOOG',
    logoUrl: 'https://icon.horse/icon/google.com',
    role: 'Associate Cloud Engineer',
    department: 'Google Cloud Platform',
    location: 'Bangalore / Gurgaon',
    type: 'Full-time',
    experienceRequired: '0 - 2 Years',
    salaryRange: '₹22 - ₹38 LPA',
    verifiedReferrers: 8,
    postedAgo: '2 days ago',
    tags: ['GCP', 'Linux', 'Go/Python', 'Networking']
  },
  {
    id: 'ref-4',
    company: 'Deloitte Digital',
    logo: 'DEL',
    logoUrl: 'https://icon.horse/icon/deloitte.com',
    role: 'Data Engineer & AI Specialist',
    department: 'Consulting & Analytics',
    location: 'Chennai / Bangalore / Pune',
    type: 'Hybrid',
    experienceRequired: '1 - 3 Years',
    salaryRange: '₹12 - ₹19 LPA',
    verifiedReferrers: 23,
    postedAgo: 'Just now',
    tags: ['Python', 'SQL', 'Databricks', 'Power BI']
  },
  {
    id: 'ref-5',
    company: 'Cisco Systems',
    logo: 'CSCO',
    logoUrl: 'https://icon.horse/icon/cisco.com',
    role: 'Cybersecurity Analyst',
    department: 'Security Business Group',
    location: 'Bangalore',
    type: 'Full-time',
    experienceRequired: '1 - 4 Years',
    salaryRange: '₹14 - ₹24 LPA',
    verifiedReferrers: 11,
    postedAgo: '4 hours ago',
    tags: ['SIEM', 'Network Security', 'Python', 'SOC']
  },
  {
    id: 'ref-6',
    company: 'Swiggy',
    logo: 'SWIG',
    logoUrl: 'https://icon.horse/icon/swiggy.com',
    role: 'Frontend Engineer (Next.js)',
    department: 'Consumer Engineering',
    location: 'Bangalore / Remote',
    type: 'Remote',
    experienceRequired: '1 - 3 Years',
    salaryRange: '₹16 - ₹26 LPA',
    verifiedReferrers: 17,
    postedAgo: '5 hours ago',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Performance']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Kavitha Ramasamy',
    avatar: 'KR',
    role: 'Cloud DevOps Engineer',
    company: 'Amazon Web Services (AWS)',
    pastRole: 'Non-Tech System Support',
    previousCompany: 'Local BPO',
    hike: '185% Salary Hike',
    track: 'Cloud DevOps & AWS Solutions Architect',
    story: 'Transitioning from non-tech support into Cloud DevOps felt impossible until Kiwi Cloud Tech. The live hands-on labs with Kubernetes and Terraform gave me real production confidence. Plus, getting directly referred by an internal alumnus landed me my interview at AWS within 2 weeks!',
    verifiedLinkedin: true
  },
  {
    id: 't-2',
    name: 'Arjun Mehta',
    avatar: 'AM',
    role: 'Full Stack Engineer',
    company: 'Accenture Technology',
    pastRole: 'College Graduate (2024)',
    previousCompany: 'Tier-3 Engineering College',
    hike: 'First Tech Offer (₹9.5 LPA)',
    track: 'Full Stack Web Engineering',
    story: 'My college placement cell had minimal opportunities. Kiwi Cloud Tech taught me modern industry stacks (Next.js, Prisma, PostgreSQL, Docker) instead of outdated academic syllabi. The AI resume scoring polished my profile, and the direct referral led to my placement.',
    verifiedLinkedin: true
  },
  {
    id: 't-3',
    name: 'Pooja Deshmukh',
    avatar: 'PD',
    role: 'Lead Data & AI Engineer',
    company: 'Deloitte',
    pastRole: 'Junior QA Tester',
    previousCompany: 'IT Services Firm',
    hike: '140% Salary Hike',
    track: 'Generative AI & Applied Data Science',
    story: 'I was stuck in manual testing for 3 years. The Generative AI and RAG projects I built during the bootcamp were exactly what enterprise consulting teams are looking for today. The mentors here are working architects who teach actual production workflows.',
    verifiedLinkedin: true
  },
  {
    id: 't-4',
    name: 'Rohit Verma',
    avatar: 'RV',
    role: 'Platform SRE',
    company: 'Flipkart',
    pastRole: 'Desktop Support Tech',
    previousCompany: 'Small Tech Agency',
    hike: '210% Salary Hike',
    track: 'Cloud DevOps & AWS Solutions Architect',
    story: 'The 3-stage ecosystem—Learn, Build & Prove, and Refer & Deploy—is what separates Kiwi Cloud Tech from every other institute. It wasn’t just video lectures; I had 1-on-1 code reviews and mock interviews that mirrored real Flipkart rounds.',
    verifiedLinkedin: true
  }
];

export const HIRING_PARTNERS: Partner[] = [
  { name: 'Amazon', type: 'hiring', logoText: 'Amazon' },
  { name: 'Microsoft', type: 'hiring', logoText: 'Microsoft' },
  { name: 'Google Cloud', type: 'hiring', logoText: 'Google Cloud' },
  { name: 'Deloitte', type: 'hiring', logoText: 'Deloitte' },
  { name: 'Accenture', type: 'hiring', logoText: 'Accenture' },
  { name: 'Cognizant', type: 'hiring', logoText: 'Cognizant' },
  { name: 'TCS', type: 'hiring', logoText: 'TCS' },
  { name: 'Infosys', type: 'hiring', logoText: 'Infosys' },
  { name: 'Cisco', type: 'hiring', logoText: 'Cisco' },
  { name: 'Capgemini', type: 'hiring', logoText: 'Capgemini' },
  { name: 'Wipro', type: 'hiring', logoText: 'Wipro' },
  { name: 'Swiggy', type: 'hiring', logoText: 'Swiggy' }
];

export const ACADEMIC_PARTNERS: Partner[] = [
  { name: 'Anna University Affiliated Colleges', type: 'academic', logoText: 'Anna Univ Affiliates' },
  { name: 'SRM Institute Collaboration', type: 'academic', logoText: 'SRM Tech Labs' },
  { name: 'Vellore Institute of Technology (VIT)', type: 'academic', logoText: 'VIT Partner Network' },
  { name: 'PSG College of Technology Hub', type: 'academic', logoText: 'PSG Tech Collaborative' },
  { name: 'Kumaraguru College of Technology', type: 'academic', logoText: 'KCT Skill Ecosystem' }
];

export const FAQS: FAQItem[] = [
  {
    category: 'General',
    question: 'How is Kiwi Cloud Tech different from other EdTech institutes?',
    answer: 'Unlike conventional platforms that only provide pre-recorded videos, Kiwi Cloud Tech operates an integrated 3-stage ecosystem: (1) Live mentor-led technical training by active cloud & software architects, (2) Real-world production project building with code reviews, and (3) Our dedicated Employee Referral Marketplace where verified alumni and engineers at top tech companies refer you directly for open positions.'
  },
  {
    category: 'Referrals',
    question: 'How does the Referral Marketplace work?',
    answer: 'Once you reach the final milestone of your program and clear internal capstone evaluations, your profile becomes "Referral Ready". Verified referral providers (working professionals at companies like AWS, Microsoft, Deloitte, TCS, etc.) review your verified GitHub projects and AI-optimized resume, then submit internal employee referrals on your behalf.'
  },
  {
    category: 'Courses',
    question: 'Can non-IT graduates or working professionals with career gaps join?',
    answer: 'Yes! Over 45% of our successful alumni transitioned from non-technical backgrounds, testing, support, or career gaps. Our foundational zero-to-one modules and personalized 1-on-1 mentorship ensure you build the core programming, cloud, and problem-solving skills needed from scratch.'
  },
  {
    category: 'Hiring',
    question: 'How can companies hire pre-vetted talent from Kiwi Cloud Tech?',
    answer: 'Companies can partner with us for zero-recruitment-fee hiring drives. We provide pre-assessed candidates skilled in modern stacks (Cloud DevOps, Next.js, AI/Data, QA Automation) who can contribute to production from Day 1. Contact our corporate relations team at corporate@kiwicloudtech.co.in.'
  },
  {
    category: 'General',
    question: 'Do you provide certificate verification and placement assistance?',
    answer: 'Yes, all graduates receive a cryptographically verifiable digital certificate with QR code verification. Our dedicated placement cell assists with 1-on-1 mock interviews, AI resume scoring, salary negotiation coaching, and lifetime alumni community access.'
  }
];

export const STATS = [
  { label: 'Learners Trained & Mentored', value: '550+', subtext: 'Across India & Overseas' },
  { label: 'Placement & Referral Success', value: '94.2%', subtext: 'Within 90 days of graduation' },
  { label: 'Hiring & Referral Network', value: '100+', subtext: 'Top tech companies & MNCs' },
  { label: 'Average Salary Hike', value: '125%', subtext: 'From past compensation' }
];
