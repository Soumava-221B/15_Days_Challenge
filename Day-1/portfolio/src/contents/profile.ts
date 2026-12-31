import { Fact, TextLink } from "@/types";

export const profile = {
  name: "Soumava Das",
  role: "Full-stack developer",
  statement: "I build web products end to end, and I’m strongest on the backend.",
  description:
    "Full-stack developer in Bengaluru, strongest on the backend with Python, FastAPI and PostgreSQL. Also ships React and native Android apps.",
  url: "https://soumavadas.dev",
  email: "soumavadas22@gmail.com",
  /**
   * Put a PDF without a phone number in /public and set this to its path,
   * for example "/soumava-das-resume.pdf". The link stays hidden while null.
   */
  resumeHref: null as string | null,
};

export const profileLinks: TextLink[] = [
  { label: "GitHub", href: "https://github.com/Soumava-221B" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/soumavadas22/" },
];

export const facts: Fact[] = [
  { label: "Strongest in", value: "Python, FastAPI, PostgreSQL" },
  { label: "Also ships", value: "React, TypeScript, Android (Kotlin)" },
  { label: "Experience", value: "2+ years building production systems" },
  { label: "Open source", value: "25+ pull requests merged into other teams’ projects" },
  { label: "Based in", value: "Bengaluru, India" },
];

export const sections = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "open-source", label: "Open source" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
