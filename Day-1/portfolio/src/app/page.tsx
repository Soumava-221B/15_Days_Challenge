import { profile, profileLinks } from "@/contents/profile";
import Experience from "./components/Experience";
import ExternalLink from "./components/ExternalLink";
import OpenSource from "./components/OpenSource";
import Overview from "./components/Overview";
import Projects from "./components/Projects";
import Section from "./components/Section";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <>
      <Overview />
      <Experience />
      <OpenSource />
      <Skills />
      <Projects />

      <Section id="education" title="Education">
        <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-xl font-bold">B.Tech in Computer Science</h3>
          <p className="text-muted">2019 – 2023</p>
        </div>
        <p className="mt-1 text-muted">
          Siksha ‘O’ Anusandhan University, Bhubaneswar
        </p>
      </Section>

      <Section
        id="contact"
        title="Contact"
        intro="Email is the best way to reach me about a role or a project."
      >
        <a
          href={`mailto:${profile.email}`}
          className="text-link break-words text-2xl font-bold tracking-[-0.01em] sm:text-3xl"
        >
          {profile.email}
        </a>
        <ul className="mt-6 flex gap-6">
          {profileLinks.map(({ label, href }) => (
            <li key={href}>
              <ExternalLink href={href}>{label}</ExternalLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
