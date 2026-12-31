import Image from "next/image";
import { facts, profile, profileLinks } from "@/contents/profile";
import ExternalLink from "./ExternalLink";

const Overview = () => (
  <section id="overview" aria-labelledby="overview-title" className="pb-8 pt-10 lg:pb-12 lg:pt-12">
    <div className="flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
      <div>
        <h1
          id="overview-title"
          className="text-5xl font-extrabold leading-none tracking-[-0.035em] sm:text-6xl xl:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-5 max-w-[26rem] text-2xl leading-snug sm:text-[1.75rem]">
          {profile.statement}
        </p>
        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center rounded-[3px] bg-ink px-5 font-semibold text-paper hover:bg-link"
            >
              Email me
            </a>
          </li>
          {profile.resumeHref && (
            <li>
              <a href={profile.resumeHref} className="text-link inline-flex min-h-11 items-center">
                Resume (PDF)
              </a>
            </li>
          )}
          {profileLinks.map(({ label, href }) => (
            <li key={href}>
              <ExternalLink href={href} className="text-link inline-flex min-h-11 items-center">
                {label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
      <Image
        src="/profile.avif"
        alt={`${profile.name}, wearing glasses and a blue checked shirt`}
        width={432}
        height={577}
        priority
        className="aspect-[4/5] w-40 shrink-0 rounded-[3px] bg-signal object-cover object-top md:w-56 xl:w-68"
      />
    </div>

    <dl className="mt-12 grid border-t border-line sm:grid-cols-[10rem_minmax(0,1fr)]">
      {facts.map(({ label, value }) => (
        <div
          key={label}
          className="border-b border-line py-3 last:border-b-0 sm:col-span-2 sm:grid sm:grid-cols-subgrid"
        >
          <dt className="text-muted">{label}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Overview;
