type SectionHeadingProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  level?: 1 | 2 | 3;
  id?: string;
};

export function SectionHeading({
  title,
  description,
  eyebrow,
  level = 2,
  id,
}: SectionHeadingProps) {
  const Heading = `h${level}` as const;

  return (
    <div className="section-heading">
      {eyebrow && <p className="type-eyebrow text-tone-accent">{eyebrow}</p>}
      <Heading id={id} className={`type-${Heading}`}>{title}</Heading>
      {description && <p className="type-body text-tone-secondary">{description}</p>}
    </div>
  );
}
