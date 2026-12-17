interface SectionHeadProps {
  label: string;
  title: string;
  aside?: string;
  id?: string;
  as?: "h1" | "h2";
}

export function SectionHead({ label, title, aside, id, as: Tag = "h2" }: SectionHeadProps) {
  return (
    <div className="grid section-head">
      <p className="label">{label}</p>
      <Tag className="h2" id={id} data-reveal>
        {title}
      </Tag>
      {aside && (
        <p className="section-head__aside" data-reveal>
          {aside}
        </p>
      )}
    </div>
  );
}
