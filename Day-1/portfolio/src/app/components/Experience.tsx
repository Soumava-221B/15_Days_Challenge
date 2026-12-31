import { jobs } from "@/contents/experience";
import { Fact, Job } from "@/types";
import Diagram from "./diagrams";
import ExternalLink from "./ExternalLink";
import Section from "./Section";

const FactList = ({ items }: { items: Fact[] }) => (
  <dl className="space-y-4">
    {items.map(({ label, value }) => (
      <div key={label} className="sm:grid sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
        <dt className="font-semibold">{label}</dt>
        <dd className="leading-relaxed text-muted">{value}</dd>
      </div>
    ))}
  </dl>
);

const JobEntry = ({ job }: { job: Job }) => (
  <article aria-labelledby={`job-${job.id}`}>
    <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 id={`job-${job.id}`} className="text-2xl font-bold tracking-[-0.01em]">
        {job.company}
      </h3>
      <p className="shrink-0 text-muted">{job.period}</p>
    </div>
    <p className="mt-1 text-muted">{job.role}</p>

    <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_21.25rem] xl:gap-12">
      <div>
        <p className="mb-7 text-lg leading-relaxed">{job.summary}</p>
        <FactList items={job.points} />
      </div>
      <figure className="self-start rounded-[3px] bg-panel p-5 xl:order-none xl:bg-transparent xl:p-0">
        <Diagram id={job.id} />
        <figcaption className="mt-4 text-sm text-muted">{job.caption}</figcaption>
      </figure>
    </div>

    {job.details && (
      <details className="group mt-7 border-y border-line">
        <summary className="flex min-h-12 items-center justify-between font-semibold text-link">
          <span className="group-open:hidden">Show technical detail</span>
          <span className="hidden group-open:inline">Hide technical detail</span>
          <svg
            viewBox="0 0 12 12"
            aria-hidden="true"
            className="size-3 fill-none stroke-current stroke-2 group-open:rotate-180"
          >
            <path d="M1.5 4 6 8.5 10.5 4" />
          </svg>
        </summary>
        <div className="max-w-[44rem] pb-7 pt-3">
          <FactList items={job.details} />
        </div>
      </details>
    )}

    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
      {job.links.map(({ label, href }) => (
        <li key={href}>
          <ExternalLink href={href}>{label}</ExternalLink>
        </li>
      ))}
    </ul>
  </article>
);

const Experience = () => (
  <Section id="experience" title="Experience">
    <div className="space-y-20">
      {jobs.map((job) => (
        <JobEntry key={job.id} job={job} />
      ))}
    </div>
  </Section>
);

export default Experience;
