export type ExperienceLevel =
  | "Practical Experience"
  | "Exposure"
  | "Basic Understanding"
  | "Currently Learning"
  | "Want to Learn";

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  supportingMessage: string;
  location: string;
  /** Replace with real email — see final delivery notes */
  email: string;
  github: string;
  linkedin: string;
  available: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  detail: string;
  status: "Completed" | "Pursuing";
}

export interface TimelineEntry {
  id: string;
  index: string;
  year: string;
  title: string;
  place: string;
  description: string;
  tags: string[];
  kind: "education" | "internship" | "building" | "direction";
}

export interface SkillNode {
  id: string;
  name: string;
  level: ExperienceLevel;
  usedFor: string;
  project?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  short: string;
  description: string;
  nodes: SkillNode[];
}

export type ProjectStatus = "Ongoing" | "In Development" | "Completed" | "Experiment" | "Concept";

export type ProjectCategory =
  | "Full-Stack & SaaS"
  | "Data & AI"
  | "Privacy & Client-Side"
  | "Student & Gov";

/** A real product screenshot (only ever sourced from files actually provided). */
export interface ProjectScreenshot {
  /** Path under /public, e.g. "/screenshots/paste-docs/01-home.jpeg" */
  src: string;
  alt: string;
  /** Short factual caption describing the visible screen */
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  type: string;
  categories: ProjectCategory[];
  description: string;
  technologies: string[];
  contribution: string;
  visual: "qr" | "privacy" | "property" | "academic" | "desktop" | "tools";
  /** Real product screenshots, shown on the card and in the case-study gallery */
  screenshots?: ProjectScreenshot[];
  repoUrl?: string;
  /** Optional label for the repository link, e.g. "View Source / Docs" */
  repoLabel?: string;
  liveUrl?: string;
  /** Label for the live link, e.g. "Live Demo" or "Website / Preview" */
  liveLabel?: string;
  /** Honest access limitation note shown next to live links */
  accessNote?: string;
  caseStudy: {
    introduction: string;
    problem: string;
    objective: string;
    approach: string;
    features: string[];
    challenges: string;
    lessons: string;
    statusNote: string;
  };
}
