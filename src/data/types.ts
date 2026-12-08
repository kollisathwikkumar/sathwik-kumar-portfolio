export type PipelineStageId =
  | "input"
  | "reasoning"
  | "tool_execution"
  | "verification"
  | "output";

export interface PipelineStageDetail {
  id: PipelineStageId;
  index: string;
  label: string;
  shortLabel: string;
  component: string;
  responsibility: string;
  payload: string;
  boundary: string;
}

export interface PipelineScenario {
  id: string;
  name: string;
  systemRef: string;
  summary: string;
  stages: Record<PipelineStageId, PipelineStageDetail>;
}

export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "email" | "resume";
  label: string;
  href: string;
  handle: string;
  external?: boolean;
  download?: boolean;
}

export interface HeroData {
  eyebrow: string;
  headline: string;
  description: string;
  identityLabels: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface IdentityPillar {
  number: string;
  title: string;
  description: string;
  mechanisms: string[];
}

export interface JourneyChapter {
  index: string;
  label: string;
  text: string;
}

export interface JourneyData {
  eyebrow: string;
  name: string;
  subtitle: string;
  chapters: JourneyChapter[];
  fullParagraphs: string[];
  staticAbout: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "ingress" | "orchestration" | "data" | "guardrail" | "surface";
  x: number; // percentage 0-100 on canvas
  y: number; // percentage 0-100 on canvas
  tech: string;
  role: string;
  boundary: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface TechnicalDecision {
  decision: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  name: string;
  positioning: string;
  description: string;
  coverImage: string;
  hasLogo: boolean;
  logoImage?: string;
  problem: string;
  architectureOverview: string;
  howItWorks: string[];
  useCase: string;
  contribution: string;
  technicalHighlights: string[];
  keyDecisions: TechnicalDecision[];
  technologies: string[];
  githubUrl: string;
  githubLabel: string;
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
}

export type SkillDomainId = "all" | "programming" | "ai-llm" | "backend-data" | "frontend-infra";

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillGroup {
  id: Exclude<SkillDomainId, "all">;
  index: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface PhilosophyPrinciple {
  id: string;
  index: string;
  title: string;
  statement: string;
  boundaryLabel: string;
  diagramCheck: string;
}

export interface Achievement {
  id: string;
  title: string;
  distinction: string;
  year: string;
  project: string;
  context: string;
  url?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  score?: string;
  location: string;
  period: string;
}

export interface ExplorationTopic {
  id: string;
  title: string;
  focus: string;
  tag: string;
}

export interface ContactData {
  headline: string;
  supportingText: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  topics: string[];
}
