export interface TextLink {
  label: string;
  href: string;
}

export interface Fact {
  label: string;
  value: string;
}

export type DiagramId = "sia" | "dumroo" | "rsvp";

export interface Job {
  id: DiagramId;
  company: string;
  role: string;
  period: string;
  /** One plain sentence or two, written for a non-technical reader. */
  summary: string;
  /** The points an interviewer would ask about first. */
  points: Fact[];
  /** Collapsed on the page. Leave out when there is nothing more to say. */
  details?: Fact[];
  links: TextLink[];
  caption: string;
}

export interface Contribution {
  project: string;
  stack: string;
  summary: string;
  pulls: { number: number; href: string }[];
}

export interface SkillGroup {
  group: string;
  tools: string[];
  usedIn: string;
  also?: string[];
}

export interface Project {
  title: string;
  stack: string;
  description: string;
  links: TextLink[];
}
