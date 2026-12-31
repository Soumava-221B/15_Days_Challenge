import { otherLanguages, skills } from "@/contents/skills";
import Section from "./Section";

const Skills = () => (
  <Section
    id="skills"
    title="Skills"
    intro="Each group starts with what I’ve used in the work on this page."
  >
    <dl className="border-t border-line">
      {skills.map(({ group, tools, usedIn, also }) => (
        <div
          key={group}
          className="grid gap-x-8 gap-y-1 border-b border-line py-5 last:border-b-0 last:pb-0 md:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <dt className="font-bold">{group}</dt>
          <dd className="max-w-[44rem]">
            <p className="text-lg leading-relaxed">{tools.join(", ")}</p>
            <p className="mt-1 text-muted">Used in {usedIn}</p>
            {also && <p className="mt-1 text-muted">Also know {also.join(", ")}</p>}
          </dd>
        </div>
      ))}
      <div className="grid gap-x-8 gap-y-1 border-b border-line py-5 last:border-b-0 last:pb-0 md:grid-cols-[12rem_minmax(0,1fr)]">
        <dt className="font-bold">Other languages</dt>
        <dd className="text-lg leading-relaxed">{otherLanguages.join(", ")}</dd>
      </div>
    </dl>
  </Section>
);

export default Skills;
