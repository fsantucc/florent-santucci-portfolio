import { cv, type CvEntry } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skillGroups, skills } from "@/content/skills";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

/** Barres triées de l'en-tête : la signature « Tri » du portfolio. La 6e est vermillon. */
const BARS = [30, 42, 51, 63, 74, 88, 100];

function Entry({ entry, locale }: { entry: CvEntry; locale: Locale }) {
  return (
    <article className="cvd-entry">
      <h4 className="cvd-entry__title">{entry.title[locale]}</h4>
      <p className="cvd-entry__meta">
        <span>
          {entry.org}
          {entry.place && <> · {entry.place[locale]}</>}
        </span>
        <span className="cvd-entry__period">{entry.period[locale]}</span>
      </p>
      <ul className="cvd-entry__points">
        {entry.points.map((point) => (
          <li key={point[locale]}>{point[locale]}</li>
        ))}
      </ul>
    </article>
  );
}

function Block({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`cvd-block ${className}`}>
      <h3 className="cvd-block__title">{title}</h3>
      {children}
    </section>
  );
}

/**
 * CV complet, mis en page pour deux feuilles A4. Invisible à l'écran (cv.css),
 * c'est ce qui s'imprime depuis la page technique /fr/cv-pdf (ou /en/cv-pdf) ;
 * `npm run cv:pdf` en tire les PDF téléchargeables (public/cv/).
 * Toutes les données viennent de content/cv.ts, skills.ts et projects.
 */
export function CvDocument({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const d = t.cvDoc;
  const origin = new URL(site.url).origin;
  const host = origin.replace(/^https?:\/\//, "").replace(/^www\./, "");
  const linkedin = site.social.linkedin;
  const github = site.social.github;
  const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const updated = `${d.updated} ${cv.updated[locale].toLowerCase()}`;

  const foot = (page: number) => (
    <footer className="cvd-foot">
      <span>Florent Santucci — {d.kicker}</span>
      <span>{updated}</span>
      <span>
        {d.page} {page}/2
      </span>
    </footer>
  );

  return (
    <div className="cvd" lang={locale}>
      {/* ── PAGE 1 ─────────────────────────────────────────── */}
      <section className="cvd-page">
        <header className="cvd-head">
          <p className="cvd-head__top">
            <span className="cvd-kicker">{d.kicker}</span>
            <a href={origin}>{host}</a>
          </p>
          <div className="cvd-head__id">
            <div>
              <p className="cvd-name">
                <span>Florent</span>
                <span>Santucci</span>
              </p>
              <p className="cvd-role">{t.meta.jobTitle}</p>
            </div>
            <span className="cvd-bars" aria-hidden="true">
              {BARS.map((h, i) => (
                <i key={h} style={{ height: `${h}%` }} className={i === 5 ? "is-hot" : undefined} />
              ))}
            </span>
          </div>
          <ul className="cvd-contact">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {/* Le site est déjà en haut à droite de la feuille : ici, LinkedIn et GitHub (une seule ligne) */}
            {linkedin && (
              <li>
                <a href={linkedin}>{short(linkedin)}</a>
              </li>
            )}
            {github && (
              <li>
                <a href={github}>{short(github)}</a>
              </li>
            )}
            <li>{site.region[locale]}</li>
          </ul>
        </header>

        <div className="cvd-cols">
          <div className="cvd-main">
            <Block title={d.profile}>
              <p className="cvd-lead">{d.profileText}</p>
            </Block>
            <Block title={d.experience}>
              {cv.experience.map((entry) => (
                <Entry key={entry.id} entry={entry} locale={locale} />
              ))}
            </Block>
            <Block title={d.education}>
              {cv.education.map((entry) => (
                <Entry key={entry.id} entry={entry} locale={locale} />
              ))}
            </Block>
          </div>

          <aside className="cvd-aside">
            <figure className="cvd-photo">
              {/* <img> simple : chargé même hors écran (impression), contrairement à next/image (paresseux).
                  Version réduite (480 px pour 50 mm, soit ~240 dpi à l'impression), quatre fois plus légère que le portrait. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.cvPortrait.src} alt="" width={site.cvPortrait.width} height={site.cvPortrait.height} />
            </figure>
            <Block title={d.certifications}>
              <ul className="cvd-certs">
                {cv.certifications.items.map((item) => (
                  <li key={item.slug}>
                    <span className="cvd-certs__mono">{item.mono}</span>
                    <span>
                      <b>{item.name}</b>
                      <small>
                        {cv.certifications.issuer} · {cv.certifications.year}
                      </small>
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title={d.languages}>
              <ul className="cvd-langs">
                {cv.languages.map((language) => (
                  <li key={language.code}>
                    <span className="cvd-langs__name">
                      <b>{language.name[locale]}</b>
                      <small>{language.level[locale]}</small>
                    </span>
                    <span className="cvd-langs__scale" aria-hidden="true">
                      {Array.from({ length: 6 }, (_, i) => (
                        <i key={i} className={i < language.rank ? "is-on" : undefined} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title={d.tools}>
              <ul className="cvd-chips">
                {cv.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </Block>
          </aside>
        </div>
        {foot(1)}
      </section>

      {/* ── PAGE 2 ─────────────────────────────────────────── */}
      <section className="cvd-page cvd-page--2">
        <header className="cvd-mini">
          <span>Florent Santucci</span>
          <span className="cvd-kicker">{d.kicker}</span>
        </header>

        <Block title={d.skills} className="cvd-block--wide">
          <div className="cvd-skills">
            {skillGroups.map((group) => (
              <div key={group} className="cvd-skills__group">
                <h4>{t.expertise.groups[group]}</h4>
                <ul>
                  {skills[group].map((skill) => (
                    <li key={skill.name[locale]}>{skill.name[locale]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block title={d.otherExperience}>
          <div className="cvd-duo">
            {cv.other.map((entry) => (
              <Entry key={entry.id} entry={entry} locale={locale} />
            ))}
          </div>
        </Block>

        <Block title={d.projects}>
          <ul className="cvd-projects">
            {projects.map((project) => {
              const content = project.content[locale];
              return (
                <li key={project.slug} className={`cvd-project cvd-project--${project.status}`}>
                  <a className="cvd-project__title" href={new URL(href(locale, "work", project.slug), origin).toString()}>
                    {content.title}
                  </a>
                  <p className="cvd-project__meta">{content.designation}</p>
                  <p className="cvd-project__summary">{content.summary}</p>
                </li>
              );
            })}
          </ul>
        </Block>

        <div className="cvd-closing">
          <p className="cvd-closing__text">{d.footer}</p>
          <p className="cvd-closing__links">
            <a href={origin}>{host}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        {foot(2)}
      </section>
    </div>
  );
}
