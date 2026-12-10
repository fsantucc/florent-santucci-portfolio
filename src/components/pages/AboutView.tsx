import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/home/HomeView";
import { PageHead } from "@/components/ui/PageHead";
import { cv } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function AboutView({ locale, cvAvailable }: { locale: Locale; cvAvailable: boolean }) {
  const t = getDictionary(locale);
  const a = t.aboutPage;
  return (
    <>
      <PageHead title={a.title} intro={a.lead} />

      <section className="section about">
        <div className="container grid about__grid">
          <figure className="about__portrait">
            <div className="about__portrait-frame">
              <Image
                src={site.portrait.src}
                width={site.portrait.width}
                height={site.portrait.height}
                alt={a.portraitAlt}
                sizes="(max-width: 860px) 70vw, 30vw"
                priority
              />
              <span className="about__portrait-bars" aria-hidden="true">
                {[38, 62, 48, 85, 70, 100, 56].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </span>
            </div>
            <figcaption className="about__portrait-caption mono">
              <span>Florent Santucci</span>
              <span className="muted">{site.region[locale]}</span>
            </figcaption>
          </figure>

          <div className="about__sections">
            {a.sections.map((section, i) => (
              <section key={section.label} className="about__section" aria-labelledby={`about-${i}`}>
                <p className="label">{section.label}</p>
                <h2 id={`about-${i}`} className="h3" data-reveal>
                  {section.title}
                </h2>
                <div className="prose">
                  {section.body.map((p) => (
                    <p key={p} data-reveal>
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <section className="about__section about__facts" aria-labelledby="about-interests">
              <div>
                <p id="about-interests" className="label">
                  {a.interestsLabel}
                </p>
                <ul className="about__tags" role="list">
                  {a.interests.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label">{a.languagesLabel}</p>
                <ul className="about__langs" role="list">
                  {cv.languages.map((l) => (
                    <li key={l.name.fr}>
                      <span>{l.name[locale]}</span>
                      <span className="muted">{l.level[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <div className="about__ctas">
              {cvAvailable ? (
                <a href={site.cvFile} className="btn" download>
                  {t.common.downloadCv} <span className="btn__arrow btn__arrow--down" aria-hidden="true">↓</span>
                </a>
              ) : (
                <Link href={href(locale, "cv")} className="btn">
                  {t.nav.cv} <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              )}
              <a href={site.nextline} className="btn btn--ghost" target="_blank" rel="noopener">
                nextline.ch <span className="btn__arrow btn__arrow--out" aria-hidden="true">↗</span>
                <span className="sr-only"> ({t.common.external})</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <ContactBand locale={locale} cvAvailable={cvAvailable} />
    </>
  );
}
