import Link from "next/link";
import { ShrinkToFit } from "@/components/ui/FitText";
import type { CvEntry, CvLink } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { getProject } from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

const two = (n: number) => String(n).padStart(2, "0");

/** En-tête de bloc, même grammaire que la page Expertise : numéro, titre géant, compteur. */
export function CvSectionHead({ n, title, count, id }: { n: number; title: string; count: number; id: string }) {
  return (
    <header className="xm__head cvs__head">
      <span className="xm__n mono">{two(n)}</span>
      <h2 id={id} className="xm__title">
        <ShrinkToFit>{title}</ShrinkToFit>
      </h2>
      <span className="xm__count mono">{two(count)}</span>
    </header>
  );
}

function EntryLink({ link, locale }: { link: CvLink; locale: Locale }) {
  const t = getDictionary(locale);
  if (link.to === "case") {
    const project = getProject(link.slug);
    if (!project) return null;
    return (
      <Link href={href(locale, "work", link.slug)} className="cve__link">
        {t.cvPage.caseLink} — {project.content[locale].title} <span aria-hidden="true">→</span>
      </Link>
    );
  }
  if (link.to === "page") {
    return (
      <Link href={href(locale, link.key)} className="cve__link">
        {link.label[locale]} <span aria-hidden="true">→</span>
      </Link>
    );
  }
  return (
    <a href={link.url} className="cve__link" target="_blank" rel="noopener">
      {link.label} <span aria-hidden="true">↗</span>
      <span className="sr-only"> ({t.common.external})</span>
    </a>
  );
}

/** Liste d'entrées (expérience, formation…) : période | poste | détails. */
export function CvEntries({ entries, locale, compact = false }: { entries: CvEntry[]; locale: Locale; compact?: boolean }) {
  const t = getDictionary(locale);
  return (
    <ol className={`cve-list${compact ? " cve-list--compact" : ""}`} role="list">
      {entries.map((e, i) => (
        <li key={e.id} id={`cv-${e.id}`} className="cve" data-reveal>
          <div className="cve__meta">
            <span className="cve__index mono">{two(i + 1)}</span>
            <p className="cve__period mono">{e.period[locale]}</p>
            {e.current && (
              <span className="status-tag cve__status">
                <i aria-hidden="true" />
                {t.cvPage.ongoing}
              </span>
            )}
          </div>
          <div className="cve__head">
            <h3 className="cve__role">{e.title[locale]}</h3>
            <p className="cve__org">
              {e.org}
              {e.place && <span className="muted"> — {e.place[locale]}</span>}
            </p>
          </div>
          <div className="cve__body">
            <ul className="cve__points">
              {e.points.map((p) => (
                <li key={p.fr}>{p[locale]}</li>
              ))}
            </ul>
            {e.links && e.links.length > 0 && (
              <p className="cve__links mono">
                {e.links.map((link, k) => (
                  <EntryLink key={k} link={link} locale={locale} />
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
