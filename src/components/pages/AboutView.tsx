import Image from "next/image";
import { ContactBand } from "@/components/home/HomeView";
import { PageHead } from "@/components/ui/PageHead";
import { cv } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import { otherLocale, type Locale } from "@/lib/i18n";

export function AboutView({
  locale,
  cvAvailable,
  cvOtherAvailable = false,
  certLogos = {},
}: {
  locale: Locale;
  /** Le PDF du CV existe dans public/cv/ pour cette langue… */
  cvAvailable: boolean;
  /** … et pour l'autre langue. */
  cvOtherAvailable?: boolean;
  /** Badges officiels trouvés dans public/certifications/ (slug → chemin). */
  certLogos?: Record<string, string>;
}) {
  const t = getDictionary(locale);
  const a = t.aboutPage;
  const certs = cv.certifications;
  const other = otherLocale(locale);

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
                preload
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

            {/* Certifications Google : la preuve des compétences en publicité et en mesure */}
            <section className="about__section about__certs" aria-labelledby="about-certs">
              <h2 id="about-certs" className="label">
                {a.certsLabel}
              </h2>
              <ul className="about__certlist" role="list">
                {certs.items.map((item) => {
                  const logo = certLogos[item.slug];
                  return (
                  <li key={item.slug}>
                    <span className="about__certmark" aria-hidden="true">
                      {logo ? <Image src={logo} alt="" width={48} height={48} /> : item.mono}
                    </span>
                    <span className="about__certname">{item.name}</span>
                    <span className="about__certyear mono">{certs.year}</span>
                  </li>
                  );
                })}
              </ul>
              <p className="about__certnote muted">{a.certsNote}</p>
            </section>

            <section className="about__section about__facts" aria-labelledby="about-interests">
              <div>
                <h2 id="about-interests" className="label">
                  {a.interestsLabel}
                </h2>
                <ul className="about__tags" role="list">
                  {a.interests.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="label">{a.languagesLabel}</h2>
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
              {cvAvailable && (
                <a href={site.cvFile[locale]} className="btn" download>
                  {t.common.downloadCv} <span className="btn__arrow btn__arrow--down" aria-hidden="true">↓</span>
                </a>
              )}
              {site.social.linkedin && (
                <a href={site.social.linkedin} className="btn btn--ghost" target="_blank" rel="noopener">
                  LinkedIn <span className="btn__arrow btn__arrow--out" aria-hidden="true">↗</span>
                  <span className="sr-only"> ({t.common.external})</span>
                </a>
              )}
              <a href={site.nextline} className="btn btn--ghost" target="_blank" rel="noopener">
                nextline.ch <span className="btn__arrow btn__arrow--out" aria-hidden="true">↗</span>
                <span className="sr-only"> ({t.common.external})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── LE CV COMPLET (PDF) ─────────────────────────────────── */}
      {cvAvailable && (
        <section id="cv" className="section cvdl" aria-labelledby="cvdl-title">
          <div className="container grid cvdl__inner">
            <div className="cvdl__text">
              <p className="label">{a.cv.label}</p>
              <h2 id="cvdl-title" className="cvdl__title">
                {a.cv.title}
              </h2>
              <p className="cvdl__body">{a.cv.body}</p>
              <ul className="cvdl__contents mono" role="list">
                {a.cv.contents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="cvdl__ctas">
                <a href={site.cvFile[locale]} className="btn" download>
                  {t.common.downloadCv} <span className="btn__arrow btn__arrow--down" aria-hidden="true">↓</span>
                </a>
                {cvOtherAvailable && (
                  <a href={site.cvFile[other]} className="link mono" download hrefLang={other}>
                    {t.common.otherCv} ↓
                  </a>
                )}
              </div>
              <p className="cvdl__format mono">{a.cv.format}</p>
            </div>
            <a className="cvdl__preview" href={site.cvFile[locale]} download tabIndex={-1} aria-hidden="true">
              <span className="cvdl__sheet cvdl__sheet--2">
                <Image src={`/cv/apercu-${locale}-2.webp`} alt="" width={840} height={1188} sizes="(max-width: 960px) 60vw, 28rem" />
              </span>
              <span className="cvdl__sheet cvdl__sheet--1">
                <Image src={`/cv/apercu-${locale}-1.webp`} alt="" width={840} height={1188} sizes="(max-width: 960px) 60vw, 28rem" />
              </span>
            </a>
          </div>
        </section>
      )}

      <ContactBand locale={locale} hideBackgroundPath />
    </>
  );
}
