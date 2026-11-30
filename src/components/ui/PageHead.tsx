import { ShrinkToFit } from "./FitText";

interface PageHeadProps {
  title: string;
  intro?: string;
  eyebrow?: string;
  children?: React.ReactNode;
}

/** En-tête de page : titre très grand, introduction décalée sur la grille. */
export function PageHead({ title, intro, eyebrow, children }: PageHeadProps) {
  return (
    <header className="page-head">
      <div className="container grid">
        {eyebrow && <p className="label page-head__eyebrow">{eyebrow}</p>}
        <h1 className="page-head__title display">
          <span className="rise">
            <ShrinkToFit>{title}</ShrinkToFit>
          </span>
        </h1>
        {intro && <p className="page-head__intro lead">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
