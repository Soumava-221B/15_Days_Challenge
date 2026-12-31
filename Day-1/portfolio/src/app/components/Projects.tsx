import { projects } from "@/contents/projects";
import ExternalLink from "./ExternalLink";
import Section from "./Section";

const Projects = () => (
  <Section id="projects" title="Projects">
    <ul className="border-t border-line">
      {projects.map(({ title, stack, description, links }) => (
        <li
          key={title}
          className="grid gap-x-8 gap-y-2 border-b border-line py-6 last:border-b-0 last:pb-0 md:grid-cols-[12rem_minmax(0,1fr)_6rem]"
        >
          <h3 className="font-bold">{title}</h3>
          <div className="max-w-[38rem]">
            <p className="leading-relaxed">{description}</p>
            <p className="mt-1 text-sm text-muted">{stack}</p>
          </div>
          <ul className="flex gap-4 md:justify-end">
            {links.map(({ label, href }) => (
              <li key={href}>
                <ExternalLink href={href}>
                  <span className="sr-only">{title}: </span>
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
