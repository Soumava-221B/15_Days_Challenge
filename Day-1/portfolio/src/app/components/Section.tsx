interface SectionProps {
  id: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}

const Section = ({ id, title, intro, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="border-t border-line py-14 lg:py-20"
  >
    <h2
      id={`${id}-title`}
      className="text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
    >
      {title}
    </h2>
    {intro && (
      <p className="mt-3 max-w-[38rem] text-lg leading-relaxed text-muted">
        {intro}
      </p>
    )}
    <div className="mt-10">{children}</div>
  </section>
);

export default Section;
