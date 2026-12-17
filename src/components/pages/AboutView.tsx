import Image from "next/image";
import { ContactBand } from "@/components/home/HomeView";
import { PageHead } from "@/components/ui/PageHead";
import { profile } from "@/content/profile";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export function AboutView({
  locale,
  certLogos = {},
}: {
  locale: Locale;
  /** Badges trouvés dans public/certifications/ (slug → chemin). */
  certLogos?: Record<string, string>;
}) {
  const t = getDictionary(locale);
  const a = t.aboutPage;
  const certs = profile.certifications;
  // Le bachelor d'abord, puis les certifications Google : chacun son badge rond (sinon un monogramme)
  const credentials = [
    { ...profile.degree, aside: a.degree },
    ...certs.items.map((item) => ({ ...item, aside: certs.year })),
  ];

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
                      <WithLinks text={p} external={t.common.external} />
                    </p>
                  ))}
                </div>
              </section>
            ))}

            {/* Diplôme et certifications Google : la preuve des compétences en design, en publicité et en mesure */}
            <section className="about__section about__certs" aria-labelledby="about-certs">
              <h2 id="about-certs" className="label">
                {a.certsLabel}
              </h2>
              <ul className="about__certlist" role="list">
                {credentials.map((item) => {
                  const logo = certLogos[item.slug];
                  return (
                    <li key={item.slug}>
                      <span className={`about__certmark${logo ? " about__certmark--fill" : ""}`} aria-hidden="true">
                        {logo ? <Image src={logo} alt="" width={96} height={96} /> : item.mono}
                      </span>
                      <span className="about__certname">{item.name}</span>
                      <span className="about__certyear mono">{item.aside}</span>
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
                  {profile.languages.map((l) => (
                    <li key={l.name.fr}>
                      <span>{l.name[locale]}</span>
                      <span className="muted">{l.level[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <div className="about__ctas">
              {site.social.linkedin && (
                <a href={site.social.linkedin} className="btn" target="_blank" rel="noopener">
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

      <ContactBand locale={locale} />
    </>
  );
}

/** Texte avec liens au format [libellé](https://…) : ouverts dans un nouvel onglet, annoncés aux lecteurs d'écran. */
function WithLinks({ text, external }: { text: string; external: string }) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(part);
        return link ? (
          <a key={i} href={link[2]} className="link" target="_blank" rel="noopener">
            {link[1]} ↗<span className="sr-only"> ({external})</span>
          </a>
        ) : (
          part
        );
      })}
    </>
  );
}
