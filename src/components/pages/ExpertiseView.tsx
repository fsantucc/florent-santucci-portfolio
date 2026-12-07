import Link from "next/link";
import { ContactBand } from "@/components/home/HomeView";
import { ShrinkToFit } from "@/components/ui/FitText";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { contexts, skillGroups, skills } from "@/content/skills";
import { buildExpertiseGroups } from "@/lib/expertise";
import type { Locale } from "@/lib/i18n";

/** Page Expertise : une matrice compétences × preuves, sans jauges ni pourcentages. */
export function ExpertiseView({ locale, cvAvailable = false }: { locale: Locale; cvAvailable?: boolean }) {
  const t = getDictionary(locale);
  const groups = buildExpertiseGroups(locale);
  return (
    <>
      <PageHead title={t.expertisePage.title} intro={t.expertisePage.intro} />
      <section className="section expertise-page">
        <div className="container">
          {groups.map((group, gi) => {
            const key = skillGroups[gi]!;
            return (
              <section key={group.key} className="xm" aria-labelledby={`xm-${group.key}`}>
                <header className="xm__head">
                  <span className="xm__n mono">0{gi + 1}</span>
                  <h2 id={`xm-${group.key}`} className="xm__title">
                    <ShrinkToFit>{group.title}</ShrinkToFit>
                  </h2>
                  <span className="xm__count mono">{group.count}</span>
                </header>
                <table className="xm__table">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">{group.title}</th>
                      <th scope="col">{t.expertise.provenBy}</th>
                      <th scope="col">{t.expertisePage.contextLabel}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.skills.map((skill, si) => {
                      const ctx = skills[key][si]?.context ?? [];
                      return (
                        <tr key={skill.name} data-reveal>
                          <th scope="row" className="xm__skill">
                            {skill.name}
                          </th>
                          <td className="xm__proofs">
                            {skill.proofs.length ? (
                              skill.proofs.map((p) => (
                                <Link key={p.href + p.label} href={p.href} className="xp__proof">
                                  {p.label}
                                </Link>
                              ))
                            ) : (
                              <span className="muted">{t.expertisePage.nothingYet}</span>
                            )}
                          </td>
                          <td className="xm__ctx mono">{ctx.map((c) => contexts[c][locale]).join(" · ")}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </section>
            );
          })}
        </div>
      </section>
      <ContactBand locale={locale} cvAvailable={cvAvailable} />
    </>
  );
}
