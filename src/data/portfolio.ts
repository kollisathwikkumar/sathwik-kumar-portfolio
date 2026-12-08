import type {
  Achievement,
  Certification,
  ContactData,
  EducationEntry,
  ExplorationTopic,
  HeroData,
  IdentityPillar,
  JourneyData,
  PhilosophyPrinciple,
  PipelineScenario,
  PipelineStageId,
  SkillGroup,
  SocialLink,
} from "./types";

export const SITE_META = {
  name: "Sathwik Kumar Kolli",
  shortName: "SKK",
  role: "Independent AI Engineer & Software Developer",
  tagline: "Building intelligent systems that work beyond the prompt.",
  description:
    "Personal engineering portfolio of Sathwik Kumar Kolli — Computer Science undergraduate building agentic AI systems, retrieval pipelines, and reliable backend architectures.",
  url: "https://sathwikkumar.pages.dev",
  location: "India",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#identity" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#arsenal" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/kollisathwikkumar",
    handle: "@kollisathwikkumar",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/kolli-sathwik-kumar/",
    handle: "kolli-sathwik-kumar",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/sathwik_kolli/",
    handle: "@sathwik_kolli",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:sathwikkumar271@gmail.com",
    handle: "sathwikkumar271@gmail.com",
    external: false,
  },
  {
    id: "resume",
    label: "Download Resume",
    href: "/Sathwik_Kumar_Kolli_Resume.pdf",
    handle: "PDF",
    download: true,
  },
];

export const HERO_DATA: HeroData = {
  eyebrow: "INDEPENDENT AI ENGINEER / SOFTWARE DEVELOPER",
  headline: "Building intelligent systems that work beyond the prompt.",
  description:
    "I'm Sathwik Kumar Kolli, a Computer Science student engineering AI-powered applications, autonomous agents, and reliable backend systems.",
  identityLabels: [
    "Agentic AI Systems",
    "LLM Engineering",
    "Backend & Distributed Systems",
  ],
  primaryCta: {
    label: "Explore My Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Let's Connect",
    href: "#contact",
  },
};

export const PIPELINE_STAGE_ORDER: PipelineStageId[] = [
  "input",
  "reasoning",
  "tool_execution",
  "verification",
  "output",
];

export const PIPELINE_SCENARIOS: PipelineScenario[] = [
  {
    id: "incidentops",
    name: "Incident Triage",
    systemRef: "IncidentOps AI",
    summary:
      "Redacts sensitive fields before classification, retrieves historical incident evidence, and routes uncertain cases to operators.",
    stages: {
      input: {
        id: "input",
        index: "01",
        label: "Input",
        shortLabel: "Input",
        component: "Go Privacy Shield + Redpanda",
        responsibility:
          "Ingests incoming support ticket events, strips PII tokens before model invocation, and normalizes the event schema.",
        payload:
          '{ "ticket_id": "INC-402", "stream": "redpanda.tickets", "pii_redacted": true }',
        boundary:
          "Sensitive identifiers never leave the Go privacy boundary to external inference endpoints.",
      },
      reasoning: {
        id: "reasoning",
        index: "02",
        label: "Reasoning",
        shortLabel: "Reasoning",
        component: "LangGraph Triage State Machine",
        responsibility:
          "Classifies incident category, assesses ambiguity, and plans whether retrieval or operator escalation is required.",
        payload:
          '{ "node": "classify_incident", "state": "needs_evidence", "next": "rag_retrieve" }',
        boundary:
          "Explicit graph transitions prevent unconstrained loops or silent fallback decisions.",
      },
      tool_execution: {
        id: "tool_execution",
        index: "03",
        label: "Tool Execution",
        shortLabel: "Tools",
        component: "Sentence-Transformers + ClickHouse",
        responsibility:
          "Generates query embeddings and retrieves matching historical incident resolutions from ClickHouse records.",
        payload:
          '{ "store": "clickhouse.incidents", "encoder": "sentence-transformers", "candidates": 4 }',
        boundary:
          "Retrieval queries remain read-only and strictly scoped to indexed incident records.",
      },
      verification: {
        id: "verification",
        index: "04",
        label: "Verification",
        shortLabel: "Verify",
        component: "FastAPI Validation & Escalation Gate",
        responsibility:
          "Checks retrieved resolution alignment against ticket context; flags low-confidence or conflicting matches.",
        payload:
          '{ "evidence_grounded": true, "uncertainty_flag": false, "gate": "pass" }',
        boundary:
          "Uncertain classifications bypass automated resolution and route directly to the operations console.",
      },
      output: {
        id: "output",
        index: "05",
        label: "Output",
        shortLabel: "Output",
        component: "Operations Console",
        responsibility:
          "Delivers routed ticket, cited resolution steps, or structured escalation state for operator review.",
        payload:
          '{ "disposition": "routed_with_citation", "surface": "operations_console" }',
        boundary:
          "Operators retain full visibility into retrieved evidence and final escalation controls.",
      },
    },
  },
  {
    id: "swarm",
    name: "Multi-Agent Review",
    systemRef: "Swarm",
    summary:
      "Dispatches six specialized agents over repository diffs in isolated Git sandboxes with deterministic validation before human approval.",
    stages: {
      input: {
        id: "input",
        index: "01",
        label: "Input",
        shortLabel: "Input",
        component: "Repository Diff Intake",
        responsibility:
          "Captures changed files, commit context, and repository boundaries into an immutable review payload.",
        payload:
          '{ "target": "git.diff", "sandbox": "isolated_worktree", "agents": 6 }',
        boundary:
          "Analysis runs against isolated Git sandboxes so the primary working tree remains untouched.",
      },
      reasoning: {
        id: "reasoning",
        index: "02",
        label: "Reasoning",
        shortLabel: "Reasoning",
        component: "Microsoft Agent Framework Orchestrator",
        responsibility:
          "Coordinates six specialized review agents in parallel across security, correctness, architecture, and edge cases.",
        payload:
          '{ "orchestration": "parallel_fanout", "active_agents": 6, "mode": "read_analyze" }',
        boundary:
          "Each agent operates within a scoped role contract rather than sharing unconstrained prompts.",
      },
      tool_execution: {
        id: "tool_execution",
        index: "03",
        label: "Tool Execution",
        shortLabel: "Tools",
        component: "Sandbox Diff & Patch Runner",
        responsibility:
          "Applies candidate patches inside isolated Git sandboxes to inspect structural fit and execution behavior.",
        payload:
          '{ "action": "validate_patch", "workspace": "ephemeral_git_sandbox" }',
        boundary:
          "Patches cannot mutate the source repository without passing validation and explicit human sign-off.",
      },
      verification: {
        id: "verification",
        index: "04",
        label: "Verification",
        shortLabel: "Verify",
        component: "Independent Evidence Verifier",
        responsibility:
          "Cross-checks agent findings against actual file paths, diff hunks, and sandbox validation outcomes.",
        payload:
          '{ "evidence_verified": true, "patch_validated": true, "hallucinated_refs": 0 }',
        boundary:
          "Unverified claims or broken patch proposals are filtered before reaching the review workbench.",
      },
      output: {
        id: "output",
        index: "05",
        label: "Output",
        shortLabel: "Output",
        component: "Next.js Human Approval Workbench",
        responsibility:
          "Presents consolidated findings and validated patches behind an explicit human-in-the-loop approval gate.",
        payload:
          '{ "status": "awaiting_human_approval", "ui": "nextjs_workbench" }',
        boundary:
          "Consequential code changes require deliberate human approval before merge or application.",
      },
    },
  },
  {
    id: "flights",
    name: "Flight Verification",
    systemRef: "Flights Agent",
    summary:
      "Resolves conversational travel intent through multi-turn memory, live fare APIs, deterministic route rules, and Scrapling link checks.",
    stages: {
      input: {
        id: "input",
        index: "01",
        label: "Input",
        shortLabel: "Input",
        component: "FastAPI + Multi-Turn Session Memory",
        responsibility:
          "Merges conversational user constraints with persisted session state for origin, destination, dates, and budget.",
        payload:
          '{ "session": "multi_turn", "schema": "PydanticFlightQuery", "budget_cap": "enforced" }',
        boundary:
          "Strict Pydantic schemas reject malformed dates or ambiguous constraints prior to downstream calls.",
      },
      reasoning: {
        id: "reasoning",
        index: "02",
        label: "Reasoning",
        shortLabel: "Reasoning",
        component: "NVIDIA NIM + Airport Resolution",
        responsibility:
          "Interprets natural-language itinerary preferences and maps city references to canonical IATA airport codes.",
        payload:
          '{ "runtime": "nvidia_nim", "resolved_airports": true, "intent": "fare_search" }',
        boundary:
          "Ambiguous airport matches trigger clarification rather than guessing an incorrect route.",
      },
      tool_execution: {
        id: "tool_execution",
        index: "03",
        label: "Tool Execution",
        shortLabel: "Tools",
        component: "AviationStack + Ignav Fare Integrations",
        responsibility:
          "Fetches live route schedules, carrier metadata, and fare options from integrated flight data providers.",
        payload:
          '{ "providers": ["AviationStack", "Ignav"], "query_type": "live_route_fares" }',
        boundary:
          "Flight schedules and pricing come exclusively from external API responses, never model memory.",
      },
      verification: {
        id: "verification",
        index: "04",
        label: "Verification",
        shortLabel: "Verify",
        component: "Route/Budget Validator + Scrapling",
        responsibility:
          "Enforces deterministic route and budget constraints and checks booking URLs via Scrapling verification.",
        payload:
          '{ "route_valid": true, "within_budget": true, "booking_link": "scrapling_verified" }',
        boundary:
          "Options violating budget rules or failing booking-link verification are excluded from recommendations.",
      },
      output: {
        id: "output",
        index: "05",
        label: "Output",
        shortLabel: "Output",
        component: "Verified Itinerary Response",
        responsibility:
          "Returns validated flight options grounded in live provider data and verified booking references.",
        payload:
          '{ "options_verified": true, "grounding": "api_plus_scrapling" }',
        boundary:
          "Presents only routes and links that passed both Pydantic validation and live link verification.",
      },
    },
  },
];

export const JOURNEY_DATA: JourneyData = {
  eyebrow: "01 / THE JOURNEY",
  name: "SATHWIK KUMAR KOLLI",
  subtitle: "AI ENGINEER • INDIA",
  chapters: [
    {
      index: "01",
      label: "Foundations",
      text: "I didn't start with Artificial Intelligence. My journey began with Computer Science, where I was drawn towards understanding how technology works beneath the surface.",
    },
    {
      index: "02",
      label: "Cybersecurity",
      text: "I initially chose Cybersecurity. I wanted to understand how systems communicate, where vulnerabilities exist, how attacks happen, and what it takes to build secure digital environments. I explored networks, system security, and the fundamentals of protecting digital infrastructure.",
    },
    {
      index: "03",
      label: "Curiosity Shift",
      text: "But as I went deeper, my curiosity started moving in another direction. I became fascinated by Artificial Intelligence — not just how models generate answers, but how they think through problems, interact with tools, retrieve information, and make decisions.",
    },
    {
      index: "04",
      label: "Agentic Systems",
      text: "That curiosity led me towards LLMs, Retrieval-Augmented Generation, and eventually Agentic AI. I started building systems that could do more than respond to prompts — systems that could reason through workflows, coordinate multiple agents, interact with APIs, and verify their outputs.",
    },
    {
      index: "05",
      label: "What's Next",
      text: "From exploring cybersecurity to engineering intelligent systems, every step has shaped how I approach technology today. I'm still learning, experimenting, breaking things, and building better ones. Because for me, engineering isn't just about using what's already possible. It's about discovering what can be built next.",
    },
  ],
  fullParagraphs: [
    "I didn't start with Artificial Intelligence.",
    "My journey began with Computer Science, where I was drawn towards understanding how technology works beneath the surface.",
    "I initially chose Cybersecurity. I wanted to understand how systems communicate, where vulnerabilities exist, how attacks happen, and what it takes to build secure digital environments.",
    "I explored networks, system security, and the fundamentals of protecting digital infrastructure.",
    "But as I went deeper, my curiosity started moving in another direction.",
    "I became fascinated by Artificial Intelligence — not just how models generate answers, but how they think through problems, interact with tools, retrieve information, and make decisions.",
    "That curiosity led me towards LLMs, Retrieval-Augmented Generation, and eventually Agentic AI.",
    "I started building systems that could do more than respond to prompts — systems that could reason through workflows, coordinate multiple agents, interact with APIs, and verify their outputs.",
    "From exploring cybersecurity to engineering intelligent systems, every step has shaped how I approach technology today.",
    "I'm still learning, experimenting, breaking things, and building better ones.",
    "Because for me, engineering isn't just about using what's already possible.",
    "It's about discovering what can be built next.",
  ],
  staticAbout:
    "I'm someone who loves exploring ideas, questioning the ordinary, and turning curiosity into something meaningful. I enjoy experimenting, learning through challenges, and creating things that didn't exist before. I believe in thinking differently, taking unconventional paths, and constantly pushing beyond what I already know. For me, growth isn't about having everything figured out; it's about having the courage to start, experiment, fail, and build something better.",
};

export const IDENTITY_SECTION = {
  eyebrow: "01 / ENGINEERING IDENTITY",
  heading: "Engineering at the intersection of intelligence and systems.",
  subheading:
    "Models generate possibilities. Software systems turn them into dependable workflows through state, retrieval, deterministic validation, and clear architectural boundaries.",
};

export const IDENTITY_PILLARS: IdentityPillar[] = [
  {
    number: "01",
    title: "Agentic Systems",
    description:
      "Designing multi-step AI workflows with planning, tool calling, state management, and human-in-the-loop execution.",
    mechanisms: [
      "Stateful graph orchestration",
      "Parallel specialist agents",
      "Human-in-the-loop gates",
    ],
  },
  {
    number: "02",
    title: "Retrieval & Context Engineering",
    description:
      "Building RAG pipelines, embedding-based retrieval, structured context, and evidence-grounded responses.",
    mechanisms: [
      "Sentence-transformer embeddings",
      "Analytical record retrieval",
      "Citation-backed synthesis",
    ],
  },
  {
    number: "03",
    title: "Backend Engineering",
    description:
      "Developing scalable APIs, asynchronous workflows, databases, streaming pipelines, and reliable service architectures.",
    mechanisms: [
      "FastAPI & Pydantic contracts",
      "Redpanda event streaming",
      "ClickHouse & PostgreSQL",
    ],
  },
  {
    number: "04",
    title: "AI Reliability",
    description:
      "Designing validation, independent verification, privacy boundaries, and deterministic checks around probabilistic AI systems.",
    mechanisms: [
      "Go privacy shield middleware",
      "Isolated sandbox patch checks",
      "Deterministic route & link validation",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    summary: "Core languages across AI orchestration, backend services, privacy middleware, and typed interfaces.",
    items: [
      { name: "Python", context: "Agent orchestration, FastAPI services, ML/embedding pipelines" },
      { name: "TypeScript", context: "Next.js workbenches, typed UI state, interactive tooling" },
      { name: "Java", context: "Object-oriented systems and structured backend engineering" },
      { name: "Go", context: "High-efficiency privacy shield middleware and boundary services" },
      { name: "SQL", context: "Analytical queries, relational schemas, and ClickHouse/PostgreSQL modeling" },
    ],
  },
  {
    id: "ai-llm",
    index: "02",
    title: "AI & LLM",
    summary: "Frameworks and patterns for reasoning, retrieval, multi-agent coordination, and grounded tool execution.",
    items: [
      { name: "LLM APIs", context: "Structured outputs, deterministic schemas, multi-turn prompting" },
      { name: "Gemini", context: "Reasoning and multimodal application workflows" },
      { name: "NVIDIA NIM", context: "Hosted inference endpoints for conversational agent loops" },
      { name: "LangGraph", context: "Stateful agent graphs, conditional routing, escalation paths" },
      { name: "Microsoft Agent Framework", context: "Coordinated multi-agent orchestration and parallel review" },
      { name: "RAG", context: "Evidence-grounded resolution retrieval over indexed domain records" },
      { name: "Embeddings", context: "Sentence-transformer semantic indexing and similarity search" },
      { name: "Tool Calling", context: "Typed external API execution with bounded validation" },
    ],
  },
  {
    id: "backend-data",
    index: "03",
    title: "Backend & Data",
    summary: "Service layers, schema validation, relational persistence, and analytical data stores.",
    items: [
      { name: "FastAPI", context: "Async API service layers, orchestration endpoints, streaming responses" },
      { name: "Flask", context: "Lightweight Python API services and rapid backend prototypes" },
      { name: "REST APIs", context: "Clean resource contracts and third-party provider integrations" },
      { name: "Pydantic", context: "Strict runtime validation for agent inputs, outputs, and tool args" },
      { name: "PostgreSQL", context: "Transactional application state and structured relational storage" },
      { name: "ClickHouse", context: "High-volume incident record storage and analytical retrieval" },
    ],
  },
  {
    id: "frontend-infra",
    index: "04",
    title: "Frontend & Infrastructure",
    summary: "Operational consoles, human-in-the-loop interfaces, containers, and runtime tooling.",
    items: [
      { name: "React", context: "Interactive component architectures and stateful UI workflows" },
      { name: "Next.js", context: "App Router applications, operator consoles, and review workbenches" },
      { name: "Streamlit", context: "Rapid AI diagnostic interfaces and prototype consoles" },
      { name: "Docker", context: "Reproducible service containers and isolated execution environments" },
      { name: "Kubernetes", context: "Container orchestration concepts and distributed deployment" },
      { name: "Git", context: "Diff analysis, isolated sandbox worktrees, and patch verification" },
      { name: "Linux", context: "Process isolation, networking fundamentals, and service operations" },
    ],
  },
];

export const PHILOSOPHY_SECTION = {
  eyebrow: "04 / ENGINEERING PHILOSOPHY",
  heading: "AI is probabilistic. Engineering should not be.",
  subheading:
    "Reliable AI software comes from treating model output as an untrusted proposal until deterministic code, retrieval evidence, or a human operator verifies it.",
};

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    id: "evidence",
    index: "01",
    title: "Evidence before assumptions.",
    statement:
      "Ground agent decisions in retrieved incident records, repository diffs, or live API payloads rather than parametric guesswork.",
    boundaryLabel: "RAG + Live APIs",
    diagramCheck: "Verify source records exist before generating guidance.",
  },
  {
    id: "verification",
    index: "02",
    title: "Verification before execution.",
    statement:
      "Validate candidate patches in isolated Git sandboxes and verify booking URLs with Scrapling before presenting outputs to users.",
    boundaryLabel: "Sandbox & Link Checks",
    diagramCheck: "Reject unverified patches or broken external links.",
  },
  {
    id: "deterministic",
    index: "03",
    title: "Deterministic constraints around probabilistic systems.",
    statement:
      "Wrap LLM reasoning inside typed Pydantic schemas, explicit LangGraph state transitions, and strict route or budget rules.",
    boundaryLabel: "Schemas & State Graphs",
    diagramCheck: "Enforce hard constraints at every state boundary.",
  },
  {
    id: "human",
    index: "04",
    title: "Human approval for consequential operations.",
    statement:
      "Escalate uncertain support tickets to operators and gate multi-agent code changes behind explicit human review workflows.",
    boundaryLabel: "Human-in-the-Loop",
    diagramCheck: "Pause high-impact actions for explicit operator sign-off.",
  },
  {
    id: "privacy",
    index: "05",
    title: "Privacy as an architectural requirement.",
    statement:
      "Enforce redaction at the ingress boundary—such as a dedicated Go privacy shield—rather than asking prompts to protect sensitive data.",
    boundaryLabel: "Go Privacy Shield",
    diagramCheck: "Strip PII at ingress before any model call occurs.",
  },
  {
    id: "simplicity",
    index: "06",
    title: "Simplicity before unnecessary complexity.",
    statement:
      "Introduce multi-agent orchestration or event streaming only where parallelism, isolation, or throughput genuinely demands it.",
    boundaryLabel: "Intentional Scope",
    diagramCheck: "Prefer clean deterministic logic over speculative agent layers.",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "nasscom-2026",
    title: "NASSCOM Agentic AI Hackathon 2026",
    distinction: "1st Runner-Up",
    year: "2026",
    project: "AI-Powered Ticket Routing & Resolution Agent",
    context:
      "Recognized for building an agentic incident triage and resolution architecture combining automated classification, evidence-grounded retrieval, privacy boundaries, and operator escalation.",
    url: "https://drive.google.com/file/d/1_G7zaqKUJe_ITBsDjEsbZ8oJu1Z2IduD/view?usp=sharing",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Coursera",
    date: "Jul 2025",
    url: "https://www.coursera.org/account/accomplishments/verify/DMLET630SPUM",
  },
  {
    title: "Lean Management",
    issuer: "Simplilearn",
    date: "Feb 2024",
    url: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI4OCIsImNlcnRpZmljYXRlX3VybCI6Imh0dHBzOlwvXC9jZXJ0",
  },
  {
    title: "Fundamentals of Network Communication",
    issuer: "Coursera",
    date: "Jan 2024",
    url: "https://www.coursera.org/account/accomplishments/verify/862IMPI4ZLHH",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "Coursera",
    date: "Mar 2023",
    url: "https://www.coursera.org/account/accomplishments/verify/YRF3YCDYYMQL",
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: "lpu",
    institution: "Lovely Professional University",
    degree: "B.Tech — Computer Science and Engineering",
    location: "Phagwara, Punjab",
    period: "Aug 2023 – Present",
  },
  {
    id: "sasi",
    institution: "Sasi Junior College",
    degree: "Intermediate",
    score: "Percentage: 83.3%",
    location: "Tanuku, AP",
    period: "Jun 2021 – Mar 2023",
  },
  {
    id: "drkkr",
    institution: "Drkkr's Gowtham School",
    degree: "Matriculation",
    score: "Percentage: 99.4%",
    location: "Tanuku, AP",
    period: "Jun 2020 – Mar 2021",
  },
];

export const EDUCATION: EducationEntry = EDUCATION_LIST[0];

/**
 * Editable learning & research interests displayed in the "Currently Exploring" section.
 * Add, remove, or reorder entries here without modifying any UI components.
 */
export const EXPLORATION_TOPICS: ExplorationTopic[] = [
  {
    id: "advanced-agentic",
    title: "Advanced Agentic Architectures",
    focus: "Long-horizon planning, stateful memory topologies, and failure recovery patterns.",
    tag: "Agents",
  },
  {
    id: "inference-engineering",
    title: "Inference Engineering",
    focus: "Latency-aware serving, structured decoding, and runtime efficiency.",
    tag: "Runtime",
  },
  {
    id: "context-engineering",
    title: "Context Engineering",
    focus: "High-signal context assembly, retrieval ranking, and token budget discipline.",
    tag: "Context",
  },
  {
    id: "graph-ai",
    title: "Graph-based AI systems",
    focus: "Explicit execution graphs and structural knowledge traversal.",
    tag: "Graphs",
  },
  {
    id: "multi-agent-coord",
    title: "Multi-agent coordination",
    focus: "Role specialization, parallel verification, and conflict resolution.",
    tag: "Coordination",
  },
  {
    id: "ai-eval-reliability",
    title: "AI evaluation and reliability",
    focus: "Deterministic test harnesses, regression checks, and behavioral verification.",
    tag: "Reliability",
  },
  {
    id: "distributed-ai",
    title: "Distributed AI infrastructure",
    focus: "Event-driven pipelines, sandboxed workers, and resilient backend services.",
    tag: "Infrastructure",
  },
];

export const CONTACT_DATA: ContactData = {
  headline: "Have an interesting problem? Let's engineer a solution.",
  supportingText:
    "I'm interested in AI engineering opportunities, research-driven projects, and collaborations involving intelligent systems.",
  email: "sathwikkumar271@gmail.com",
  github: "https://github.com/kollisathwikkumar",
  linkedin: "https://linkedin.com/in/kolli-sathwik-kumar/",
  instagram: "https://www.instagram.com/sathwik_kolli/",
  topics: [
    "AI Engineering Role / Internship",
    "Agentic Systems Collaboration",
    "Backend & Distributed AI Architecture",
    "Research / Technical Discussion",
  ],
};
