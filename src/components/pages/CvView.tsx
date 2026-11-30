import { Availability } from "@/components/ui/Availability";
import { PageHead } from "@/components/ui/PageHead";
import { cv, type CvEntry } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import { skillGroups, skills } from "@/content/skills";
import type { Locale } from "@/lib/i18n";

function Entries({ entries, locale }: { entries: CvEntry[]; locale: Locale }) {
  return (
    <ol className="cv__entries" role="list">
      {entries.map((e) => (
        <li key={e.org + e.period.fr} className="cv__entry" data-reveal>
          <p className="cv__period mono">
            {e.period[locale]}
            {e.current && <span className="cv__now" aria-hidden="true" />}
          </p>
          <div>
            <h3 className="cv__role">{e.title[locale]}</h3>
            <p className="cv__org">
              {e.org}
              {e.place && <span className="muted"> — {e.place[locale]}</span>}
            </p>
            <ul className="cv__points">
              {e.points.map((p) => (
                <li key={p.fr}>{p[locale]}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CvView({ locale, cvAvailable }: { locale: Locale; cvAvailable: boolean }) {
  const t = getDictionary(locale);
  const c = t.cvPage;
  return (
    <>
      <PageHead title={c.title} intro={c.lead}>
        <Availability locale={locale} className="page-head__availability" />
        <div className="cv__download">
          {cvAvailable ? (
            <a href={site.cvFile} className="btn" download>
              {t.common.downloadCv} <span aria-hidden="true">↓</span>
            </a>
          ) : (
            <p className="muted mono-plain">{t.common.cvSoon}</p>
          )}
        </div>
      </PageHead>
      <section className="section cv">
        <div className="container cv__grid">
          <section className="cv__block" aria-labelledby="cv-exp">
            <h2 id="cv-exp" className="cv__heading">
              {c.experience}
            </h2>
            <Entries entries={cv.experience} locale={locale} />
          </section>
          <section className="cv__block" aria-labelledby="cv-edu">
            <h2 id="cv-edu" className="cv__heading">
              {c.education}
            </h2>
            <Entries entries={cv.education} locale={locale} />
          </section>
          <section className="cv__block" aria-labelledby="cv-skills">
            <h2 id="cv-skills" className="cv__heading">
              {c.skills}
            </h2>
            <div className="cv__skills">
              {skillGroups.map((g) => (
                <div key={g}>
                  <h3 className="cv__skill-group mono">{t.expertise.groups[g]}</h3>
                  <p>{skills[g].map((s) => s.name[locale]).join(" · ")}</p>
                </div>
              ))}
              <div>
                <h3 className="cv__skill-group mono">{c.tools}</h3>
                <p>{cv.tools.join(" · ")}</p>
              </div>
              <div>
                <h3 className="cv__skill-group mono">{c.languages}</h3>
                <p>{cv.languages.map((l) => `${l.name[locale]} (${l.level[locale]})`).join(" · ")}</p>
              </div>
            </div>
          </section>
          <section className="cv__block" aria-labelledby="cv-other">
            <h2 id="cv-other" className="cv__heading">
              {c.otherExperience}
            </h2>
            <Entries entries={cv.other} locale={locale} />
          </section>
        </div>
      </section>
    </>
  );
}
