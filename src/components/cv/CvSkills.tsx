import Link from "next/link";
import { ShrinkToFit } from "@/components/ui/FitText";
import { cv } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { skillGroups, skills } from "@/content/skills";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { CvSectionHead } from "./CvEntries";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Compétences triées par nombre de preuves (projets + expériences du portfolio),
 * puis outils et langues.
 */
export function CvSkills({ locale, n }: { locale: Locale; n: number }) {
  const t = getDictionary(locale);
  const c = t.cvPage;
  const groups = skillGroups.map((key) => ({
    key,
    title: t.expertise.groups[key],
    items: skills[key]
      .map((skill, order) => ({
        name: skill.name[locale],
        proofs: (skill.proof.projects?.length ?? 0) + (skill.proof.experiments?.length ?? 0),
        order,
      }))
      .sort((a, b) => b.proofs - a.proofs || a.order - b.order),
  }));
  const total = groups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section className="cvs cvsk" aria-labelledby="cv-skills">
      <CvSectionHead n={n} title={c.skills} count={total} id="cv-skills" />
      <p className="cvsk__note mono">{c.skillsNote}</p>

      <div className="cvsk__groups">
        {groups.map((g, gi) => (
          <section
            key={g.key}
            className="cvsk__group"
            aria-labelledby={`cvsk-${g.key}`}
            data-reveal
            style={{ "--i": gi } as React.CSSProperties}
          >
            <p className="cvsk__meta mono" aria-hidden="true">
              <span className="cvsk__n">{two(gi + 1)}</span>
              <span>{two(g.items.length)}</span>
            </p>
            <h3 id={`cvsk-${g.key}`} className="cvsk__title">
              <ShrinkToFit>{g.title}</ShrinkToFit>
            </h3>
            <ol className="cvsk__list" role="list">
              {g.items.map((item) => (
                <li key={item.name} className="cvsk__item">
                  <span>{item.name}</span>
                  <span className={`cvsk__proofs mono${item.proofs ? "" : " muted"}`}>
                    {item.proofs ? two(item.proofs) : "—"}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="cvsk__extra">
        <section className="cvsk__tools" aria-labelledby="cvsk-tools" data-reveal>
          <h3 id="cvsk-tools" className="label">
            {c.tools}
          </h3>
          <ul className="cvsk__chips" role="list">
            {cv.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>
        <section className="cvsk__langs" aria-labelledby="cvsk-langs" data-reveal>
          <h3 id="cvsk-langs" className="label">
            {c.languages}
          </h3>
          <ul className="cvsk__lang-list" role="list">
            {cv.languages.map((l) => (
              <li key={l.code} className="cvsk__lang">
                <span className="cvsk__lang-code" aria-hidden="true">
                  {l.code}
                </span>
                <span className="cvsk__lang-name">{l.name[locale]}</span>
                <span className="cvsk__lang-level mono">{l.level[locale]}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="cvsk__cta">
        <Link href={href(locale, "expertise")} className="link mono">
          {c.skillsCta} →
        </Link>
      </p>
    </section>
  );
}
