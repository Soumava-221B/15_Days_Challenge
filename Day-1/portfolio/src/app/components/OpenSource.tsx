import { contributions, mergedPullsHref } from "@/contents/openSource";
import ExternalLink from "./ExternalLink";
import Section from "./Section";

const OpenSource = () => (
  <Section
    id="open-source"
    title="Open source"
    intro={
      <>
        More than 25 of my pull requests have been merged into projects
        maintained by other teams. These are recent ones, and{" "}
        <ExternalLink href={mergedPullsHref}>the full list is on GitHub</ExternalLink>.
      </>
    }
  >
    <ul className="border-t border-line">
      {contributions.map(({ project, stack, summary, pulls }) => (
        <li
          key={project}
          className="grid gap-x-8 gap-y-2 border-b border-line py-6 last:border-b-0 last:pb-0 md:grid-cols-[12rem_minmax(0,1fr)_5rem]"
        >
          <div>
            <h3 className="font-bold">{project}</h3>
            <p className="text-sm text-muted">{stack}</p>
          </div>
          <p className="max-w-[38rem] leading-relaxed">{summary}</p>
          <ul className="flex gap-4 font-mono text-sm md:flex-col md:items-end md:gap-1">
            {pulls.map(({ number, href }) => (
              <li key={number}>
                <ExternalLink href={href} className="text-link inline-block py-1 md:py-0.5">
                  <span className="sr-only">{project} pull request </span>#{number}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
);

export default OpenSource;
