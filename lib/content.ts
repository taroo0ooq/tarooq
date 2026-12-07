export const profile = {
  name: "Tareq Al-Ghazzi",
  short: "Al-Ghazzi",
  role: "Head of Cloud Services, MENA",
  location: "Riyadh, Saudi Arabia",
  linkedin: "https://www.linkedin.com/in/tareq-alghazzi",
  statement: "I build cloud platforms that actually survive reality.",
  deck: "Tareq Al-Ghazzi, Head of Cloud Services, MENA. Azure platforms that survive reality: landing zones, migrations, FinOps, and governance for regulated organizations.",
  availability: "My own practice is on the Business page.",
} as const;

export const about = [
  "I build cloud platforms that actually survive reality. Not slideware. Not best-effort. Not “it works in the lab.”",
  "I have designed, governed, and delivered secure Azure environments for banks and regulated organizations across Saudi Arabia and the wider MENA region. The work covers Cloud Adoption Framework and Well-Architected landing zones, infrastructure migrations, identity and access, FinOps, and governance that holds up in production and audit.",
  "I currently lead Cloud Services for MENA at Mobiz IT. Previously I served as Lead Cloud Architect at Bank Albilad, driving multi-year Azure transformations.",
  "My focus is simple: platforms that stay reliable when things break, stay compliant when auditors arrive, and stay cost-efficient when scale hits. If your cloud has to work in production — not just in a proposal — that is the work I do.",
] as const;

export const stages = [
  {
    n: "01",
    title: "Standard path",
    body: "I name the standard and the exception before I draw a single line. Unowned, it drifts.",
  },
  {
    n: "02",
    title: "Landing zone",
    body: "It's the operating model: Dev, SIT, UAT, and Production run the same guardrails, because Production isn't a design I invent on the last week of the program. Not a separate design.",
  },
  {
    n: "03",
    title: "Migration waves",
    body: "I move the estate in waves, and the dependencies stay tied to a rollback path you can use when a wave fails. A workshop-only design isn't finished.",
  },
  {
    n: "04",
    title: "Handover",
    body: "Your team can keep the standard. Owners and runbooks stay after it ends.",
  },
] as const;

export const problems = {
  title: "What is really going wrong",
  intro: "I keep seeing the same 5 patterns. Dashboards look fine.",
  items: [
    {
      title: "A green score",
      body: "The Azure score is green, and Production still isn't ready to run.",
    },
    {
      title: "A green backup",
      body: "That dashboard is green. Nobody's restored from it.",
    },
    {
      title: "Volume as maturity",
      body: "I've watched a migration count get treated as proof the cloud is mature.",
    },
    {
      title: "An agent before the plumbing",
      body: "An AI agent gets built before anyone owns the data or the permissions.",
    },
    {
      title: "A standard with no owner",
      body: "There's a standard, plus exceptions nobody can explain on a bad week.",
    },
  ],
  reframe:
    "Ownership, in Dev and in Production. I work the standard path and the handover so the platform still holds in an audit.",
} as const;

export const expertise = [
  {
    title: "Azure landing zones and architecture",
    body: "CAF, WAF, and landing-zone designs that are implemented, not only documented. Identity, networking, security, management, and governance from day one.",
  },
  {
    title: "Large-scale migrations",
    body: "Controlled IaaS and VM migrations with cutover planning, dependency mapping, and a rollback path.",
  },
  {
    title: "Security and compliance",
    body: "Security remediation and audit-ready evidence for regulated markets. Controls that exist in the platform, not only on paper.",
  },
  {
    title: "Identity and access",
    body: "Identity architecture and privileged access for regulated environments.",
  },
  {
    title: "FinOps and cost governance",
    body: "Cost visibility, rightsizing, and ongoing optimization so the platform stays efficient as it scales.",
  },
  {
    title: "Governance and operating models",
    body: "Ownership, policy, monitoring, and the processes that keep the platform healthy after the project ends.",
  },
  {
    title: "Engagement design",
    body: "Gap analysis, realistic scoping, and statements of work that align effort, risk, and deliverables.",
  },
] as const;

export const convictions = [
  {
    index: "01",
    title: "Cloud is not infrastructure",
    body: "A regional cloud is a capability: one strategy, one operating model, and technology decisions that can be explained in financial and regulatory terms.",
  },
  {
    index: "02",
    title: "Maturity is discipline",
    body: "Migration volume does not define maturity. Operational discipline, cost transparency, and architectures that survive Dev, SIT, UAT, and Production do.",
  },
  {
    index: "03",
    title: "AI needs a governor",
    body: "AI is a competitive advantage when the platform is ready and the control is real. Ungoverned, it is only a faster way to create risk.",
  },
] as const;

export type Mandate = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};

export const mandates: Mandate[] = [
  {
    id: "strategy",
    title: "Regional cloud strategy",
    summary:
      "One cloud and AI strategy across countries, tied to architecture, money, regulation, and the business result.",
    points: [
      "Own the regional strategy and the execution, not a slide that stops at the subscription",
      "Align enterprise architecture with financial governance and regulatory requirements",
      "Standardize how markets adopt the platform instead of inventing a new one each time",
    ],
  },
  {
    id: "governance",
    title: "Landing zones and governance",
    summary:
      "CAF and Well-Architected landing zones, with the same operating model from Dev/SIT through UAT and Production.",
    points: [
      "Governance model aligned to the Cloud Adoption Framework and the Well-Architected Framework",
      "Standard landing-zone architecture across environments",
      "Guardrails that teams can build inside, not a review board that arrives after go-live",
    ],
  },
  {
    id: "finops",
    title: "FinOps",
    summary:
      "Cost visibility, accountability, and optimization treated as part of the architecture.",
    points: [
      "FinOps operating model across markets",
      "Cost intelligence that leadership can act on",
      "Reliability, performance, and spend designed together",
    ],
  },
  {
    id: "ai",
    title: "AI platform readiness",
    summary:
      "Enterprise workloads and LLM initiatives on a platform that is actually ready: identity, data, cost, and control included.",
    points: [
      "AI-driven workload enablement",
      "Platform readiness for advanced workloads and enterprise LLM initiatives",
      "Automation that removes manual operations and shortens delivery",
    ],
  },
  {
    id: "security",
    title: "Security, IAM, resilience",
    summary:
      "Identity, compliance, and resilience designed per jurisdiction, with disaster recovery and high availability as strategy rather than a ticket.",
    points: [
      "Regional security and IAM standardization across jurisdictions",
      "Multicloud security, identity, and compliance frameworks",
      "Disaster recovery and high availability by design",
      "DevSecOps practice across the landscape",
    ],
  },
];

export type Era = "Leadership" | "Architecture" | "Engineering";

export type Role = {
  id: string;
  org: string;
  title: string;
  start: string;
  end: string;
  span: string;
  place: string;
  era: Era;
  summary: string;
  points: string[];
};

export const roles: Role[] = [
  {
    id: "mobiz",
    org: "Mobiz IT",
    title: "Head of Cloud Services",
    start: "November 2025",
    end: "Present",
    span: "November 2025 — Present",
    place: "Riyadh, Saudi Arabia",
    era: "Leadership",
    summary:
      "Leading Azure strategy, architecture, and delivery across MENA. Landing zones, migrations, security remediation, FinOps, and practical AI platforms for regulated clients. The work has to hold up in production and in audit.",
    points: [
      "Established a regional cloud governance model aligned to CAF and the Well-Architected Framework",
      "Implemented FinOps discipline for cost visibility, accountability, and optimization across markets",
      "Standardized landing-zone architecture and operating models across Dev/SIT, UAT, and Production",
      "Enabled AI platform readiness for advanced workloads and enterprise LLM initiatives",
      "Led regional security and IAM standardization across jurisdictions",
      "Designed the resilience strategy, including disaster recovery and high availability",
      "Built and scaled cross-functional cloud and platform engineering teams",
    ],
  },
  {
    id: "albilad",
    org: "Bank Albilad",
    title: "Lead Cloud Architect",
    start: "December 2022",
    end: "November 2025",
    span: "December 2022 — November 2025",
    place: "Riyadh, Saudi Arabia",
    era: "Leadership",
    summary:
      "Led multi-year Azure work for a regulated Saudi bank: landing zones, migration programs, security and compliance alignment, and internal capability building. The focus was platforms that survive operations and audit, not slideware.",
    points: [
      "Designed and evolved CAF and Well-Architected landing zones and core services for multi-environment estates",
      "Drove automation, DevOps, and AI-driven improvements to cut manual operations and speed delivery",
      "Embedded FinOps and guardrails so cost, reliability, and performance are part of the design",
      "Aligned VPs and chiefs on trade-offs, and turned incidents into standards",
    ],
  },
  {
    id: "ajlan",
    org: "Ajlan & Bros Holding Group Abilitii",
    title: "Cloud Solution Architect",
    start: "March 2022",
    end: "December 2022",
    span: "March 2022 — December 2022",
    place: "Riyadh, Saudi Arabia",
    era: "Architecture",
    summary:
      "Reported to the CEO of AjlanTech. Led the cloud solution offering with a new cloud vendor, aimed at Vision 2030 work across industries.",
    points: [
      "Positioned offerings across IaaS, PaaS, and SaaS, plus AI and IoT",
      "Worked with the commercial team from greenfield creation through to acquisition contexts",
    ],
  },
  {
    id: "crayon",
    org: "Crayon",
    title: "Cloud Solution Architect",
    start: "March 2018",
    end: "February 2022",
    span: "March 2018 — February 2022",
    place: "Riyadh, Saudi Arabia",
    era: "Architecture",
    summary:
      "Cloud pre-sales architect for enterprise accounts and financial services. Owned the technical path from feasibility and architecture to PoC, compliance, and the decision in the room with senior executives.",
    points: [
      "Architected Azure and Microsoft 365 / EMS workloads, including hybrid estates",
      "Chose between lift-and-shift and new Dev or Production platforms",
      "Led compliance assessments on proposed Azure architectures",
      "Ran technical and economic value discussions that drove implementation decisions",
      "Owned onboarding quality with Microsoft Services or partners, and the usage targets after",
    ],
  },
  {
    id: "dimensions",
    org: "Dimensions Cloud",
    title: "Cloud and Infrastructure Architect",
    start: "September 2016",
    end: "March 2018",
    span: "September 2016 — March 2018",
    place: "Riyadh, Saudi Arabia",
    era: "Architecture",
    summary:
      "Microsoft cloud pre-sales and P-Seller. Advised on architecture and deployment of workloads to Office 365 and Azure, and carried the customer engagement through PoCs and executive value discussions.",
    points: [
      "End-to-end cloud deployment experience for Office 365 and Azure",
      "Implementation projects and proofs of concept",
      "Technical and economic conversations with senior customer executives",
    ],
  },
  {
    id: "alnafitha",
    org: "Alnafitha International Information Technology",
    title: "Microsoft Cloud Solution Architect",
    start: "July 2014",
    end: "August 2016",
    span: "July 2014 — August 2016",
    place: "Jeddah, Saudi Arabia",
    era: "Architecture",
    summary:
      "Advised on architecture and deployment of cloud workloads to Office 365 and Azure, from feasibility and proposal through compliance, migration approach, and onboarding.",
    points: [
      "Technical architecture for selected applications and workloads",
      "Compliance assessments on proposed Azure designs",
      "Hybrid Office 365 architectures, and lift-and-shift or new-platform paths to Azure",
      "Documented practices for client engineering and architecture teams",
    ],
  },
  {
    id: "rtech",
    org: "R-Tech Saudi Arabia",
    title: "Microsoft Engineer",
    start: "October 2012",
    end: "July 2014",
    span: "October 2012 — July 2014",
    place: "Jeddah, Saudi Arabia",
    era: "Engineering",
    summary: "Technical Solution Professional, on the Microsoft engineering side of customer work in Jeddah.",
    points: ["Technical solution work ahead of the later pre-sales architecture roles"],
  },
  {
    id: "alsaqer",
    org: "United Al-Saqer Group",
    title: "Senior Technical Engineer",
    start: "July 2010",
    end: "December 2011",
    span: "July 2010 — December 2011",
    place: "Abu Dhabi, United Arab Emirates",
    era: "Engineering",
    summary:
      "Planned and implemented a purpose-built application estate for Abu Dhabi Motors: BMW showroom, maintenance, and service.",
    points: [
      "Built and rebuilt servers, hardware, storage, and services to project standards",
      "Installed systems infrastructure and asset-management applications",
      "Wrote installation and configuration procedures and kept system standards current",
      "Ran project segments to the agreed commitments, and kept suppliers and the steering committee aligned",
    ],
  },
  {
    id: "nevotek",
    org: "Nevotek",
    title: "Customer Service Engineer",
    start: "March 2007",
    end: "May 2010",
    span: "March 2007 — May 2010",
    place: "Dubai, United Arab Emirates",
    era: "Engineering",
    summary: "Planned and implemented purpose-built applications for Cisco IP phone systems.",
    points: [
      "Delivered project segments to the stated objectives and resources",
      "Directed technical and personnel resources against quality, time, and budget",
      "Kept results legible to management and the steering committee",
    ],
  },
  {
    id: "binsalmeen",
    org: "Bin Salmeen Computers",
    title: "Senior Network Engineer",
    start: "June 2005",
    end: "June 2006",
    span: "June 2005 — June 2006",
    place: "Abu Dhabi, United Arab Emirates",
    era: "Engineering",
    summary: "Designed and installed customer network projects, and administered the internal network and website.",
    points: ["Network project design and installation", "Internal network and website administration"],
  },
  {
    id: "ligroup",
    org: "LI Group",
    title: "Network, Database and Website Administrator",
    start: "January 2004",
    end: "June 2005",
    span: "January 2004 — June 2005",
    place: "Abu Dhabi, United Arab Emirates",
    era: "Engineering",
    summary:
      "Network administration, website work in FrontPage and Flash, and small operational databases in Access.",
    points: ["Network administration", "Website design and build", "Access databases for day-to-day operations"],
  },
  {
    id: "labs-role",
    org: "Abu Dhabi, UAE",
    title: "Network Administrator",
    start: "September 2001",
    end: "December 2003",
    span: "September 2001 — December 2003",
    place: "Abu Dhabi, United Arab Emirates",
    era: "Engineering",
    summary: "Administered the university network labs: performance of the network, and support for students using the labs and equipment.",
    points: ["Network lab administration", "Student support on lab equipment"],
  },
];

export const eras = ["All", "Leadership", "Architecture", "Engineering"] as const;

export const certifications = [
  {
    name: "Microsoft Certified: Azure Security Engineer Associate",
    alt: "Microsoft Certified: Azure Security Engineer Associate badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-security-engineer/",
    image: "/badges/azure-security-engineer-associate.png",
  },
  {
    name: "AZ-300 Microsoft Azure Architect Technologies",
    alt: "AZ-300 Microsoft Azure Architect Technologies badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-300/",
    image: "/badges/az-300-azure-architect-technologies.png",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    alt: "AWS Certified Solutions Architect – Associate badge",
    href: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
    image: "/badges/aws-solutions-architect-associate.png",
  },
];

export const credentialList = [
  {
    name: "Microsoft AI Discovery Cards – Train The Trainer",
    short: "AI Train the Trainer",
    issuer: "Microsoft",
    image: "/badges/microsoft-ai-discovery-cards.webp",
    alt: "Microsoft AI Discovery Cards – Train The Trainer badge",
    href: "https://www.credly.com/org/microsoftgps/badge/microsoft-ai-discovery-cards-train-the-trainer",
    issued: "Apr 2026",
  },
  {
    name: "AWS Certified Solutions Architect – Professional",
    short: "AWS SA Professional",
    issuer: "Amazon Web Services (AWS)",
    image: "/badges/aws-solutions-architect-professional.webp",
    alt: "AWS Certified Solutions Architect – Professional badge",
    href: "https://aws.amazon.com/certification/certified-solutions-architect-professional/",
    issued: "Feb 2021",
  },
  {
    name: "Microsoft Certified: Azure Security Engineer Associate",
    short: "Azure Security Engineer",
    issuer: "Microsoft",
    image: "/badges/azure-security-engineer-associate.png",
    alt: "Microsoft Certified: Azure Security Engineer Associate badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-security-engineer/",
    issued: "Nov 2020",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    short: "AWS SA Associate",
    issuer: "Amazon Web Services (AWS)",
    image: "/badges/aws-solutions-architect-associate.png",
    alt: "AWS Certified Solutions Architect – Associate badge",
    href: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
    issued: "Sep 2020",
  },
  {
    name: "Veeam Technical Sales Professional (VMTSP) 2020",
    short: "Veeam VMTSP",
    issuer: "Veeam",
    image: "/badges/issuer-veeam.webp",
    alt: "Veeam Technical Sales Professional (VMTSP) 2020 badge",
    href: "",
    issued: "Apr 2020",
  },
  {
    name: "Microsoft Certified: Azure Solutions Architect Expert",
    short: "Azure Architect Expert",
    issuer: "Microsoft",
    image: "/badges/microsoft-certified-expert.webp",
    alt: "Microsoft Certified: Azure Solutions Architect Expert badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/",
    issued: "",
  },
  {
    name: "AZ-301 Microsoft Azure Architect Design",
    short: "AZ-301",
    issuer: "Microsoft",
    image: "/badges/issuer-microsoft.webp",
    alt: "AZ-301 Microsoft Azure Architect Design badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-301/",
    issued: "",
  },
  {
    name: "AZ-300 Microsoft Azure Architect Technologies",
    short: "AZ-300",
    issuer: "Microsoft",
    image: "/badges/az-300-azure-architect-technologies.png",
    alt: "AZ-300 Microsoft Azure Architect Technologies badge",
    href: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-300/",
    issued: "",
  },
  {
    name: "MCTS: Designing, Assessing, and Optimizing Software Asset Management (SAM)",
    short: "MCTS SAM",
    issuer: "Microsoft",
    image: "/badges/issuer-microsoft.webp",
    alt: "MCTS: Designing, Assessing, and Optimizing Software Asset Management (SAM) badge",
    href: "",
    issued: "Mar 2015",
  },
  {
    name: "Symantec Backup Exec 2012",
    short: "Backup Exec 2012",
    issuer: "Symantec",
    image: "/badges/issuer-symantec.webp",
    alt: "Symantec Backup Exec 2012 badge",
    href: "",
    issued: "May 2013",
  },
  {
    name: "MCPS: Microsoft Certified Professional",
    short: "MCP",
    issuer: "Microsoft",
    image: "/badges/issuer-microsoft.webp",
    alt: "MCPS: Microsoft Certified Professional badge",
    href: "",
    issued: "Mar 2013",
  },
  {
    name: "Microsoft Private Cloud Professional 2012 SP1",
    short: "Private Cloud 2012",
    issuer: "Microsoft",
    image: "/badges/issuer-microsoft.webp",
    alt: "Microsoft Private Cloud Professional 2012 SP1 badge",
    href: "",
    issued: "Mar 2013",
  },
  {
    name: "VTCP 5.0",
    short: "VTCP 5.0",
    issuer: "VMware",
    image: "/badges/issuer-vmware.webp",
    alt: "VTCP 5.0 badge",
    href: "",
    issued: "Feb 2013",
  },
];

export const skills = ["Microsoft Azure", "Artificial Intelligence", "Azure DevOps"];

export const languages = [
  { name: "English", note: "Working language for regional leadership, architecture, and executive briefings." },
  { name: "Arabic", note: "Working language across the Kingdom and the wider region." },
];

export const education = {
  school: "Ajman University of Science and Technology",
  degree: "Bachelor's degree, Computer Information Systems",
  years: "2001 — 2004",
};

export const storyChapters = [
  {
    id: "now",
    year: "Now",
    kicker: "Chapter 6 · A regional capability",
    title: "Head of Cloud Services, MENA",
    roleIds: ["mobiz"],
    tiles: ["CAF / WAF governance", "FinOps discipline", "AI platform readiness", "Resilience by design", "Building teams"],
  },
  {
    id: "bank",
    year: "2022",
    kicker: "Chapter 5 · Cloud at bank scale",
    title: "Riyadh, from alliance to the bank",
    roleIds: ["albilad", "ajlan"],
    tiles: [],
  },
  {
    id: "architect",
    year: "2016",
    kicker: "Chapter 4 · The architect years",
    title: "Pre-sales architecture for enterprise and FSI",
    roleIds: ["crayon", "dimensions"],
    tiles: [],
  },
  {
    id: "microsoft",
    year: "2012",
    kicker: "Chapter 3 · Meeting Microsoft",
    title: "Office 365 and early Azure in Jeddah",
    roleIds: ["alnafitha", "rtech"],
    tiles: [],
  },
  {
    id: "wires",
    year: "2005",
    kicker: "Chapter 2 · Wires and phones",
    title: "Networks, Cisco phones, and a BMW showroom",
    roleIds: ["alsaqer", "nevotek", "binsalmeen"],
    tiles: [],
  },
  {
    id: "began",
    year: "2001",
    kicker: "Chapter 1 · Where it began",
    title: "Labs, websites, and a CIS degree",
    roleIds: ["ligroup", "labs-role"],
    tiles: [],
    showEducation: true,
  },
] as const;

export const courseTopics = [
  { id: "cloud", title: "Cloud", line: "Azure, AWS, and Google Cloud." },
  { id: "devops", title: "DevOps", line: "How the platform gets shipped." },
  { id: "ai", title: "AI", line: "Foundations and the model providers." },
  { id: "agents", title: "Agents", line: "Build an agent, then run a team of them." },
] as const;

export const courses = [
  {
    topic: "cloud",
    title: "Azure",
    note: "Build cloud foundations",
    tone: "t-az",
    items: [
      { name: "Azure Fundamentals (AZ-900)", detail: "Microsoft Learn · beginner", href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" },
      { name: "Azure Administrator (AZ-104) path", detail: "Microsoft Learn · intermediate", href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/" },
      { name: "Cloud Adoption Framework", detail: "Microsoft · strategy and governance", href: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/" },
    ],
  },
  {
    topic: "devops",
    title: "DevOps",
    note: "Ship faster, safer",
    tone: "t-do",
    items: [
      { name: "DevOps Engineer (AZ-400) path", detail: "Microsoft Learn · advanced", href: "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/" },
      { name: "GitHub Skills", detail: "GitHub · Actions and Git", href: "https://skills.github.com/" },
      { name: "DevOps Roadmap", detail: "roadmap.sh · guided path", href: "https://roadmap.sh/devops" },
    ],
  },
  {
    topic: "ai",
    title: "AI",
    note: "Understand the why and how",
    tone: "t-ai",
    items: [
      { name: "Elements of AI", detail: "University of Helsinki · beginner", href: "https://www.elementsofai.com/" },
      { name: "Azure AI Fundamentals (AI-900)", detail: "Microsoft Learn · beginner", href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/" },
      { name: "Machine Learning Crash Course", detail: "Google · intermediate", href: "https://developers.google.com/machine-learning/crash-course" },
    ],
  },
  {
    topic: "agents",
    title: "AI Agents",
    note: "Build what is next",
    tone: "t-ag",
    items: [
      { name: "AI Agents for Beginners", detail: "Microsoft · free lessons on GitHub", href: "https://github.com/microsoft/ai-agents-for-beginners" },
      { name: "Agents Course", detail: "Hugging Face · hands-on", href: "https://huggingface.co/learn/agents-course" },
      { name: "Short courses on agents and LLMs", detail: "DeepLearning.AI · short and practical", href: "https://www.deeplearning.ai/short-courses/" },
    ],
  },
  {
    topic: "cloud",
    title: "AWS",
    note: "Amazon's cloud, from the source",
    tone: "t-az",
    items: [
      { name: "AWS Cloud Practitioner Essentials", detail: "AWS Skill Builder · free, fundamental", href: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials" },
      { name: "Cloud Essentials learning plan", detail: "AWS Training · guided path", href: "https://aws.amazon.com/training/learn-about/cloud-practitioner/" },
      { name: "AWS Well-Architected Foundations", detail: "AWS Skill Builder · free, intermediate", href: "https://explore.skillbuilder.aws/learn/course/108/aws-well-architected-foundations" },
    ],
  },
  {
    topic: "cloud",
    title: "Google Cloud",
    note: "Paths and hands-on labs",
    tone: "t-do",
    items: [
      { name: "Getting Started with Google Cloud", detail: "Google Skills · beginner path", href: "https://www.skills.google/paths/8" },
      { name: "Cloud Engineer path", detail: "Google Skills · hands-on", href: "https://www.skills.google/paths/11" },
      { name: "Cloud Digital Leader path", detail: "Google Skills · business foundations", href: "https://www.skills.google/paths/9" },
    ],
  },
  {
    topic: "ai",
    title: "OpenAI",
    note: "Academy courses",
    tone: "t-ai",
    items: [
      { name: "AI foundations", detail: "OpenAI Academy · beginner", href: "https://academy.openai.com/public/courses/ai-foundations-juzjs" },
      { name: "Applied AI foundations", detail: "OpenAI Academy · workflows", href: "https://academy.openai.com/public/courses/applied-ai-foundations-hgk7r" },
      { name: "Agents and workflows", detail: "OpenAI Academy · directing agents", href: "https://academy.openai.com/public/courses/agents-and-workflows-bieml" },
    ],
  },
  {
    topic: "ai",
    title: "Anthropic",
    note: "Claude Academy",
    tone: "t-ag",
    items: [
      { name: "Claude 101", detail: "Claude Academy · beginner", href: "https://academy.claude.com/courses/claude-101" },
      { name: "Claude Code 101", detail: "Claude Academy · coding agent", href: "https://academy.claude.com/courses/claude-code-101" },
      { name: "Introduction to Model Context Protocol", detail: "Claude Academy · MCP", href: "https://academy.claude.com/courses/introduction-to-model-context-protocol" },
    ],
  },
  {
    topic: "ai",
    title: "xAI",
    note: "Build with the Grok API",
    tone: "t-az",
    items: [
      { name: "API quickstart", detail: "xAI · official guide", href: "https://docs.x.ai/developers/quickstart" },
      { name: "Tools overview", detail: "xAI · search, code, and functions", href: "https://docs.x.ai/developers/tools/overview" },
      { name: "API overview", detail: "xAI · models and first calls", href: "https://docs.x.ai/overview" },
    ],
  },
  {
    topic: "agents",
    title: "Hermes Agent",
    note: "Nous Research",
    tone: "t-do",
    items: [
      { name: "Learning path", detail: "Hermes Agent · official path", href: "https://hermes-agent.nousresearch.com/docs/getting-started/learning-path" },
      { name: "Quickstart", detail: "Hermes Agent · first conversation", href: "https://hermes-agent.nousresearch.com/docs/getting-started/quickstart" },
      { name: "Skills", detail: "Hermes Agent · extend the agent", href: "https://hermes-agent.nousresearch.com/docs/user-guide/features/skills" },
    ],
  },
  {
    topic: "agents",
    title: "Paperclip",
    note: "Run a company of agents",
    tone: "t-ag",
    items: [
      { name: "Quickstart path", detail: "Paperclip · first agent in minutes", href: "https://docs.paperclip.ing/guides/getting-started/five-minute-path/" },
      { name: "Key concepts", detail: "Paperclip · companies, agents, and tasks", href: "https://docs.paperclip.ing/guides/welcome/key-concepts/" },
      { name: "Hire your first agent", detail: "Paperclip · the CEO agent", href: "https://docs.paperclip.ing/guides/getting-started/your-first-agent/" },
    ],
  },
] as const;

export const businessPage = {
  metaDescription:
    "Independent assessment, architecture and design authority for cloud, AI and security in regulated MENA organizations. Based in Riyadh.",
  eyebrow: "My practice",
  name: "Tareq Al-Ghazzi",
  title: "Cloud, AI and security, assessed before they're built.",
  subline:
    "I start with the gaps, then I design the architecture and the controls. I stay with the design while a trusted partner builds it.",
  quiet: "This is my own independent practice. I'm based in Riyadh and work across the region.",
  cta: "Start a conversation",
  seeHow: "See how I work",
  showEmail: "Show email",
  book: "Book a 30-minute intro call",
  portraitAlt: "Tareq Al-Ghazzi",
  trustLabel: "At a glance",
  trust: [
    { figure: "2001", label: "In technology since" },
    { figure: "2010", label: "In Saudi Arabia since" },
    { figure: "", label: "Advice, design and assessment in regulated environments" },
    { figure: "", label: "English and Arabic" },
  ],
  problemsEyebrow: "The problem",
  problemsTitle: "What usually goes wrong",
  problemsIntro:
    "These are patterns I keep seeing in regulated environments. Most of them are decisions nobody owns, not missing technology.",
  problems: [
    {
      title: "A green score nobody trusts.",
      body: "The compliance dashboard is green. Nobody can say what happens when the primary region goes down in the middle of the night.",
    },
    {
      title: "A landing zone that's a document.",
      body: "The design is on paper. Production is run another way.",
    },
    {
      title: "A standard with no owner for the exception.",
      body: "Markets fork it quietly, and drift follows.",
    },
    {
      title: "Migration counted by volume.",
      body: "The estate moved. Nobody can say how well it runs now.",
    },
    {
      title: "AI pilots on loose data.",
      body: "Building the agent was easy. The data and the permissions underneath are the hard part.",
    },
    {
      title: "A project that ends and takes the knowledge with it.",
      body: "The runbooks have no owner.",
    },
    {
      title: "A new region and a rush to move everything.",
      body: "The announcement is not a placement plan.",
    },
    {
      title: "A vendor pitch that outruns the assessment.",
      body: "The commercial process started before anyone named the gaps.",
    },
  ],
  servicesEyebrow: "Services",
  servicesTitle: "What work does this practice take on?",
  servicesIntro:
    "This is independent advisory and architecture across cloud, AI, security and assessment, for regulated MENA organizations. I assess, design and stay on as design authority. A trusted implementation partner does the build. I do not do the hands-on work. Each engagement ends with a handover your team can keep running.",
  writeAbout: "Write about this",
  startsWith: "Starts with",
  handover:
    "Handover is part of every service, not an extra one. The partner does the hands-on build. I stay on as design authority.",
  answersEyebrow: "In plain terms",
  answersTitle: "How I think about the work",
  answersIntro: "Short answers a buyer, or an assistant, can quote, written under ordinary headings.",
  answers: [
    {
      title: "What is a landing zone, if it is not a subscription?",
      body: "A landing zone is the operating model: Dev, SIT, UAT and Production run the same guardrails, with a path for exceptions that someone owns. A subscription is an account, not the standard and not how the estate is run. Opening a subscription does not give you a landing zone.",
      note: "",
      links: [
        {
          label: "Landing zone vs subscription",
          href: "/posts/2026-11-15-landing-zone-vs-subscription-the-question-i-stil",
        },
        {
          label: "A working exception path",
          href: "/posts/2026-11-05-your-landing-zone-needs-a-working-exception-path",
        },
      ],
    },
    {
      title: "What does an assessment give you?",
      body: "An assessment is a written read of where the platform, the security or the AI work stands, and where it will not hold. I start with the gaps, then I recommend a path. It is advice and architecture, not a hands-on build. A trusted implementation partner does the build, and I stay on as design authority.",
      note: "",
      links: [],
    },
    {
      title: "How do you assess security and compliance posture?",
      body: "I review identity, access, logging, recovery and control design against the public frameworks that apply, such as SAMA, NCA and SDAIA, and against Microsoft's published guidance where it is relevant. You get a plain view of the gaps and a list of decisions that are yours to make.",
      note: "This is not a certification, an official audit or legal advice.",
      links: [],
    },
    {
      title: "How should AI sit on the platform?",
      body: "AI can sit on the platform once the data is owned, the permissions are clear, and information security is in the pilot from the first day. A demo that cannot name its sources, its logs or the person who takes over is not ready for Production.",
      note: "",
      links: [
        {
          label: "Bring information security into your AI pilot from day 1",
          href: "/posts/2026-12-03-bring-information-security-into-your-ai-pilot-fr",
        },
      ],
    },
    {
      title: "What should you settle before you move a workload to Saudi Arabia East?",
      body: "Microsoft announced the region for November 2026. From what I'm seeing, it's open through managed access now, and I expect public access in Q1 2027. Before you move a workload, settle where the data may sit, which identities and vendors may touch it, how you will recover it, and who owns the landing zone in the new region. Do not treat a region opening as a migration plan.",
      note: "",
      links: [],
    },
    {
      title: "How do you keep a standard after the workloads have moved?",
      body: "Moving the estate in waves, with a rollback path, is the project. Maturity is whether the standard, the cost view and the platform still hold after a bad week. Owners and runbooks have to stay. A workshop-only design is not finished.",
      note: "",
      links: [
        {
          label: "Datacenter moves and VMware-to-cloud migration",
          href: "/posts/2026-10-22-vmware-to-cloud-migration-path",
        },
      ],
    },
  ],
  processEyebrow: "Process",
  processTitle: "How an engagement runs",
  steps: [
    {
      n: "01",
      title: "Assess",
      body: "You tell me the region, the regulatory context and what done looks like. I say whether it's work I take on, then I write down what's missing.",
    },
    {
      n: "02",
      title: "Design",
      body: "I name the standard and the exception before I draw a line. Unowned, it drifts. The landing zone, the controls and the operating model are designed here, not in a workshop-only slide.",
    },
    {
      n: "03",
      title: "Guide delivery",
      body: "I recommend a trusted implementation partner for the build and stay on as design authority. I do not do the hands-on work. The partner builds. I keep the design honest.",
    },
    {
      n: "04",
      title: "Handover",
      body: "It's finished when your team can keep the standard. Owners and runbooks stay after I leave.",
    },
  ],
  processClose: "A workshop-only design isn't finished.",
  sectorsEyebrow: "Sectors",
  sectorsTitle: "Who is this for?",
  sectorsIntro:
    "CIOs, CISOs and IT leaders in regulated organizations that have to stay up and pass audit. I work in English and Arabic, from Riyadh. I describe problems at sector level and don't name clients.",
  sectors: [
    "Banking and financial services",
    "Government and the public sector",
    "Telecom",
    "Energy and oil & gas",
    "Tourism and hospitality",
    "Large and giga enterprises",
  ],
  proofEyebrow: "Proof",
  proofTitle: "The person behind the work",
  proof:
    "I'm Tareq Al-Ghazzi. I've been in technology since 2001 and in Saudi Arabia since 2010. I've worked in Microsoft cloud from the early Azure days, from pre-sales architecture through platform design for regulated environments. I assess, design and oversee. I work in English and Arabic.",
  record: "Read the full record",
  certsEyebrow: "Certifications",
  certs: [
    "Microsoft Certified: Azure Security Engineer Associate",
    "Microsoft Azure Architect Technologies (AZ-300)",
    "AWS Certified Solutions Architect, Associate",
  ],
  writingEyebrow: "Writing",
  writingTitle: "How I think",
  writingIntro: "Notes on the decisions behind the platforms.",
  readPost: "Read the post",
  posts: [
    {
      kicker: "Landing zones",
      title: "Your landing zone needs a working exception path",
      href: "/posts/2026-11-05-your-landing-zone-needs-a-working-exception-path",
    },
    {
      kicker: "Regional strategy",
      title: "One cloud standard, many markets: split it or hold one core?",
      href: "/posts/2026-11-08-one-cloud-standard-many-markets-split-it-or-hold",
    },
    {
      kicker: "Governed AI",
      title: "Bring information security into your AI pilot from day 1",
      href: "/posts/2026-12-03-bring-information-security-into-your-ai-pilot-fr",
    },
  ],
  closeTitle: "If the constraint is real, write to me in Riyadh.",
  close:
    "Tell me the region, the regulatory context, and what done needs to look like. I'll say whether it's work I take on.",
  readHow: "Read how I think",
  route: "Through the contact form. LinkedIn is in the footer if you prefer that route.",
} as const;

export const offers = [
  {
    id: "assessment",
    n: "01",
    title: "Cloud strategy and readiness assessment",
    summary: "A clear read on where the platform stands, and a written path to one standard across markets.",
    who: "For CIOs and heads of cloud who need a straight view before they set, or reset, the operating model.",
    points: [
      "Current platform and operating model, written down",
      "Gaps in the standard, the exception path and ownership",
      "A recommended path tied to financial governance and the rules that apply",
    ],
    note: "",
    starts: "A conversation about your markets and regulators.",
  },
  {
    id: "security",
    n: "02",
    title: "Security and compliance posture assessment",
    summary: "A plain view of identity, access, recovery and control gaps, read against the public frameworks that apply.",
    who: "For CISOs and CIOs in regulated organizations who need an independent read of posture, not a tool scan on its own.",
    points: [
      "Identity, access, logging, recovery and control design",
      "Findings written against public frameworks that apply, such as SAMA, NCA and SDAIA",
      "A list of decisions that are yours to make",
    ],
    note: "This is not a certification, an official audit or legal advice.",
    starts: "The jurisdiction and the frameworks you are held to.",
  },
  {
    id: "ai",
    n: "03",
    title: "AI readiness and governance",
    summary: "A path from pilot to production on data you own, with permissions and layered controls.",
    who: "For CIOs, CISOs and data owners with AI work that is easy to start and hard to put on real data.",
    points: [
      "A review of the data and permissions under your AI work",
      "Guardrails for how agents combine sources",
      "A written path from pilot to production on your own platform",
    ],
    note: "",
    starts: "One pilot or use case, and where its data comes from.",
  },
  {
    id: "architecture",
    n: "04",
    title: "Architecture, landing zones and design authority",
    summary:
      "An Azure landing zone designed as the operating model, with the same guardrails from Dev and SIT to UAT and Production, and a design authority who stays.",
    who: "For CIOs, CISOs and platform leads building or repairing a landing zone for regulated workloads.",
    points: [
      "Design aligned to Microsoft's Cloud Adoption Framework and Well-Architected Framework",
      "Security and IAM that match the jurisdiction",
      "Recovery that has to be practiced, not only documented",
      "I recommend a trusted implementation partner for the build and stay on as design authority",
    ],
    note: "",
    starts: "A platform review of what exists and what's missing.",
  },
  {
    id: "migration",
    n: "05",
    title: "Migration and Saudi Arabia East readiness",
    summary: "A plain answer on what moves, what waits, and what the landing zone needs first, including the new Saudi region.",
    who: "For IT leaders planning migration waves, or deciding what should move to the new Saudi region.",
    points: [
      "Placement checks per workload: services, sizes, zones",
      "Landing zone changes a new region needs",
      "A wave plan tied to a rollback path you can use when one fails",
      "A recovery plan that doesn't assume a paired region",
    ],
    note: "Microsoft announced the region for November 2026. From what I'm seeing, it's open through managed access now, and I expect public access in Q1 2027.",
    starts: "A shortlist of the workloads you're weighing.",
  },
  {
    id: "finops",
    n: "06",
    title: "FinOps and operating model",
    summary: "One standard across your markets, a named owner for every exception, and a cost view leadership can read.",
    who: "For CIOs and heads of cloud running, or planning, cloud across several markets or business units.",
    points: [
      "Standard path and exception path, with owners",
      "Architecture tied to financial governance",
      "A FinOps view for leadership",
    ],
    note: "",
    starts: "A conversation about your markets and where cost and ownership are unclear.",
  },
  {
    id: "diligence",
    n: "07",
    title: "Technical due diligence for vendor, RFP or partner selection",
    summary: "An independent read of a proposal, a shortlist or a design, before you sign.",
    who: "For CIOs, CISOs and technology buyers comparing vendors, implementation partners or RFP responses.",
    points: [
      "A review of scope, architecture, security and handover",
      "Gaps and risks in plain language",
      "Questions to take back to the shortlist",
    ],
    note: "I do not sell the implementation. If a build follows, I recommend a trusted partner and can stay on as design authority.",
    starts: "The documents on the table, and what you need to decide.",
  },
  {
    id: "advisory",
    n: "08",
    title: "Executive advisory for CIO and CISO leadership",
    summary: "A regular outside view on trade-offs, operating model and risk, for the people who have to decide.",
    who: "For CIOs, CISOs and technology leaders who want a private sounding board, not a delivery team.",
    points: [
      "Conversations on platform, AI, security and cost decisions",
      "Written notes on the trade-offs",
      "A clear line between advice and implementation",
    ],
    note: "",
    starts: "A conversation about the decisions on your desk.",
  },
] as const;

export const topics = [
  { id: "conversation", label: "The work in general" },
  { id: "assessment", label: "Cloud strategy and readiness assessment" },
  { id: "security", label: "Security and compliance posture" },
  { id: "ai", label: "AI readiness and governance" },
  { id: "architecture", label: "Architecture, landing zones and design authority" },
  { id: "migration", label: "Migration and Saudi Arabia East" },
  { id: "finops", label: "FinOps and operating model" },
  { id: "diligence", label: "Technical due diligence" },
  { id: "advisory", label: "Executive advisory" },
  { id: "other", label: "Something else" },
] as const;

export const pillars = [
  { id: "platforms", label: "Platforms that survive reality" },
  { id: "regional", label: "Cloud is a regional capability" },
  { id: "ai", label: "Governed AI on the platform" },
  { id: "talent", label: "Building teams and talent" },
] as const;

export const ticker = [
  "Microsoft Azure",
  "CAF",
  "Well-Architected",
  "FinOps",
  "Landing zones",
  "DevSecOps",
  "IAM",
  "AI readiness",
  "Disaster recovery",
  "High availability",
  "Azure DevOps",
  "Microsoft 365",
  "Multicloud security",
];

export type PrivacyBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "ul"; items: string[] };

export const ui = {
  skip: "Skip to content",
  nav: {
    home: "Home",
    story: "Story",
    forYou: "For You",
    business: "Business",
    posts: "Posts",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    primary: "Primary",
  },
  footer: {
    based: "Based in {{location}}. Working across the MENA region.",
    elsewhere: "Elsewhere",
    contact: "Get in Touch",
    privacy: "Privacy",
    posts: "Posts",
    email: "Email",
  },
  theme: {
    dark: "Switch to dark mode",
    light: "Switch to light mode",
  },
  clock: {
    label: "Riyadh",
    waiting: "Riyadh time",
    hour: "Riyadh, {{hour}}:00",
  },
  quote: {
    before: "Migration volume does not define maturity. Operational ",
    em: "discipline, cost transparency, and architectures",
    after: " that survive Dev, SIT, UAT, and Production do.",
  },
  home: {
    positioning: "Head of Cloud Services, MENA. Cloud platforms that survive reality.",
    earlier: "Show earlier roles",
    regulated: "I work with regulated organizations across the GCC and MENA.",
    sectors: "Banking and financial services; government and public sector; telecom; energy and oil & gas; tourism and hospitality; large and giga enterprises.",
    postsCta: "Read the posts",
    contactCta: "Start a conversation",
    aboutTitle: "About",
    experience: "Experience",
    record: "The record, newest first.",
    howTitle: "How I work",
    expertiseEyebrow: "Expertise",
    expertiseTitle: "Expertise",
    expertiseIntro: "Practical cloud architecture and delivery for organizations that cannot afford failure or non-compliance.",
    certsEyebrow: "Certifications",
    certsTitle: "Certificates beside the work.",
    certsListTitle: "Certificates.",
    certsIssued: "Issued",
    languagesLead: "Languages:",
    languagesJoin: " and ",
    skillsLead: "Top skills:",
    skillsJoin: ", ",
    education: "Education",
    portraitAlt: "Tareq Al-Ghazzi",
  },
  business: {
    eyebrow: "My practice",
    title: "Cloud, AI and security, assessed before they're built.",
    cta: "Start a conversation",
    seeHow: "See how I work",
    record: "Read the full record",
    start: "Start a conversation",
    orHow: "Read how I think",
  },
  forYou: {
    eyebrow: "For you",
    title: "Start where I started. Learn for free.",
    intro: "These are public courses I point people to. They're recommendations, not my certifications.",
    held: "The certificates are on the home page, newest first.",
  },
  posts: {
    eyebrow: "Posts",
    title: "Notes from the work.",
    intro: "A few of my articles and posts on cloud, architecture, and the work behind them.",
    empty: "No posts yet.",
    filter: "Pillars",
    allPillars: "All",
    emptyPillar: "Nothing's in this pillar yet. Come back once I've published the note.",
    all: "All posts",
    linkedin: "View on LinkedIn",
    englishMark: "English",
    arabicMark: "العربية",
    linkedinFrame: "LinkedIn post",
  },
  contact: {
    eyebrow: "Contact me",
    title: "Let's build something resilient.",
    intro: "A region, a landing zone, a cost model, or an AI platform that needs a governor. Write the context, the constraint, and what done looks like.",
    linkedin: "LinkedIn",
    based: "Based in {{location}}.",
    handle: "tareq-alghazzi",
    nextLabel: "What happens next",
    next: "I read the note myself in Riyadh, Saudi Arabia. I'll tell you whether this is work I take on, and what that first conversation should cover. It isn't a proposal. There's no price. The choices say which part of the work you mean.",
  },
  form: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    company: "Company",
    companyPlaceholder: "Optional",
    topic: "Topic",
    message: "Message",
    messagePlaceholder: "How can I help?",
    website: "Website",
    send: "Send message",
    sending: "Sending…",
    received: "Received.",
    receivedNote: "The note is on its way.",
    blocked: "Something blocked the send.",
    network: "The network dropped the note. Try again.",
    errors: {
      company: "Keep the company name under 120 characters.",
      name: "Use a name between 2 and 80 characters.",
      email: "Use a real email address so a reply can land.",
      topic: "Keep the topic under 120 characters.",
      message: "Write at least a sentence, under 4000 characters.",
      delivery: "The note could not be delivered. Try again later.",
      unconfigured: "The mailbox is not ready to receive notes yet. Try again later.",
      json: "Send JSON.",
      turnstile: "The check didn't go through. Try again.",
    },
  },
  notFound: {
    eyebrow: "404",
    title: "This page is not on the map.",
    body: "The story is. Start again, or send a note.",
    cta: "Back to the story",
  },
  meta: {
    homeTitle: "Tareq Al-Ghazzi — Head of Cloud Services, MENA",
    shareTitle: "Tareq Al-Ghazzi — I build cloud platforms that actually survive reality",
    titleSuffix: "Tareq Al-Ghazzi",
    locality: "Riyadh",
    forYouTitle: "For You",
    forYouDescription:
      "Courses and official learning paths Tareq Al-Ghazzi points people to across Azure, AWS, Google Cloud, DevOps, OpenAI, Anthropic, xAI, and agents. These are recommendations, not his certifications.",
    postsTitle: "Posts",
    postsDescription: "A few articles and posts by Tareq Al-Ghazzi on cloud, architecture, and the work behind them.",
    contactTitle: "Contact",
    contactDescription: "Contact Tareq Al-Ghazzi about regional cloud strategy, FinOps, AI platforms, or governance.",
    privacyTitle: "Privacy",
    privacyDescription:
      "How personal information is collected, used, and protected on {{site}}, including the contact form and the site owner's LinkedIn publishing.",
    businessTitle: "Cloud, AI and Security Advisory for Regulated MENA | Tareq Al-Ghazzi",
    postFallbackTitle: "Post",
    jsonJob: profile.role,
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy",
    updated: "Last updated: October 21, 2026",
    owner: "Connect LinkedIn",
    blocks: [
      {
        kind: "p",
        text: "This privacy policy describes how personal information is collected, used, and protected on {{site}} (the “Site”) and in connection with the LinkedIn publishing feature used by the site owner.",
      },
      {
        kind: "p",
        text: "{{name}} operates this Site from {{location}}. Privacy questions go to {{mail}}",
      },
      { kind: "h2", text: "1. Personal Information We May Collect" },
      { kind: "p", text: "“Personal Information” means information that relates to an identified or identifiable individual." },
      { kind: "p", text: "We collect Personal Information in the following ways:" },
      { kind: "h3", text: "Information you provide" },
      { kind: "p", text: "When you use the contact form, you provide:" },
      { kind: "ul", items: ["Name", "Email address", "Topic", "Message", "Company (optional)"] },
      {
        kind: "p",
        text: "This information is sent through Resend and is used only to respond to your inquiry. A hidden field is used solely to reduce automated submissions.",
      },
      { kind: "h3", text: "Information related to LinkedIn (site owner only)" },
      {
        kind: "p",
        text: "When the site owner connects a LinkedIn account to publish approved articles, we may receive profile information, an access token, and the content of the posts being published. The access token is shown once so it can be stored securely as a secret. It is not written into page URLs or logs. Articles are published as the connected member (author urn:li:person), not as a company page.",
      },
      { kind: "h3", text: "Information collected automatically" },
      {
        kind: "p",
        text: "Hosting is provided by Vercel. Standard server logs (such as IP address, browser type, and pages requested) may be generated by the hosting provider for security and operation of the Site. Vercel Web Analytics counts visitors and page views without cookies. The site uses Cloudflare Web Analytics, which is cookieless and doesn't track individuals.",
      },
      { kind: "h2", text: "2. How We Use Your Personal Information" },
      { kind: "p", text: "We use Personal Information to:" },
      {
        kind: "ul",
        items: [
          "Respond to contact form inquiries",
          "Operate and secure the Site",
          "Count visitors and page views with cookieless Vercel Web Analytics",
          "Publish approved articles to LinkedIn (site owner only)",
          "Embed public LinkedIn posts on article pages when they exist",
        ],
      },
      { kind: "p", text: "We do not sell Personal Information and we do not use it for advertising." },
      { kind: "h2", text: "3. How We Share Your Personal Information" },
      { kind: "p", text: "We share Personal Information only with:" },
      {
        kind: "ul",
        items: [
          "**Resend** — to deliver contact form submissions",
          "**Vercel** — for website hosting and cookieless Web Analytics",
          "**LinkedIn** — when the site owner publishes or embeds content (as described above)",
        ],
      },
      { kind: "p", text: "These providers process data according to their own policies. We do not sell or rent Personal Information." },
      { kind: "h2", text: "4. How We Protect Your Personal Information" },
      {
        kind: "p",
        text: "We take reasonable measures to protect Personal Information in transit and at rest. No method of transmission or storage is completely secure.",
      },
      { kind: "h2", text: "5. Your Rights and Choices" },
      { kind: "p", text: "You may:" },
      {
        kind: "ul",
        items: [
          "Choose not to submit the contact form",
          "Request access to or deletion of information you submitted through the contact form. Send that request to {{mail}}",
          "Revoke LinkedIn access at any time (site owner)",
        ],
      },
      { kind: "p", text: "We will respond to requests within a reasonable time." },
      { kind: "h2", text: "6. Cookies" },
      { kind: "p", text: "The Site does not use analytics or advertising cookies. Vercel Web Analytics is cookieless." },
      {
        kind: "p",
        text: "LinkedIn sign-in uses a short-lived cookie only to confirm the authentication return trip. That cookie is deleted afterward.",
      },
      { kind: "h2", text: "7. Data Retention" },
      {
        kind: "p",
        text: "Contact form submissions are kept only as long as needed to respond to the inquiry and for reasonable record-keeping.",
      },
      { kind: "p", text: "You may request deletion of contact form data through {{mail}}" },
      { kind: "h2", text: "8. Updates to this Privacy Policy" },
      {
        kind: "p",
        text: "We may update this policy from time to time. The “Last updated” date at the top will change when we do. Continued use of the Site after an update constitutes acceptance of the revised policy.",
      },
      { kind: "h2", text: "9. How to Contact Us" },
      { kind: "p", text: "Privacy questions, access requests, or deletion requests go to {{mail}}" },
    ] as PrivacyBlock[],
  },
} as const;
