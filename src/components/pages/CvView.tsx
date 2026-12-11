import Image from "next/image";
import Link from "next/link";
import { CvDocument } from "@/components/cv/CvDocument";
import { ContactBand } from "@/components/home/HomeView";
import { CertBand } from "@/components/ui/CertBand";
import { ShrinkToFit } from "@/components/ui/FitText";
import { Odometer } from "@/components/ui/Odometer";
import { PrintButton } from "@/components/ui/PrintButton";
import { SectionHead } from "@/components/ui/SectionHead";
import { cv, type CvEntry } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { otherLocale, type Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

interface CvViewProps {
  locale: Locale;
  /** Le CV complet (PDF) existe dans la langue de la page. */
  cvAvailable: boolean;
  /** … et dans l'autre langue. */
  cvOtherAvailable?: boolean;
  certLogos?: Record<string, string>;
}

const entries: CvEntry[] = [...cv.experience, ...cv.education, ...cv.other];

/**
 * Page CV — synthétique : quatre pièces, sans dates (bachelor, Com'Si, NextLine,
 * certifications Google). Le détail complet est dans le PDF à télécharger.
 * À l'impression, la page laisse place au CV complet (CvDocument, deux pages A4) :
 * c'est aussi ainsi que l'on régénère le PDF (voir README).
 */
export function CvView({ locale, cvAvailable, cvOtherAvailable = false, certLogos = {} }: CvViewProps) {
  const t = getDictionary(locale);
  const c = t.cvPage;
  const other = otherLocale(locale);

  const pieces = cv.essentials.map((piece) => ({ ...piece, entry: entries.find((e) => e.id === piece.entry)! }));

  const download = cvAvailable ? (
    <a href={site.cvFile[locale]} className="btn" download>
      {c.download} <span className="cvp-pdf">PDF</span>
      <span className="btn__arrow btn__arrow--down" aria-hidden="true">
        ↓
      </span>
    </a>
  ) : (
    <PrintButton label={c.print} />
  );
  const otherVersion = cvOtherAvailable && (
    <a href={site.cvFile[other]} className="link cvp-other" hrefLang={other} lang={other} download>
      {c.otherLanguage} (PDF) <span aria-hidden="true">↓</span>
    </a>
  );

  return (
    <div className="cvp">
      {/* ── EN-TÊTE ───────────────────────────────────────────── */}
      <header className="cvp-head">
        <div className="container">
          <ul className="hero__meta cvp-head__meta" role="list">
            {c.meta.map((item, i) => (
              <li key={item} className="rise" style={{ "--i": i } as React.CSSProperties}>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="grid cvp-head__top">
            <h1 className="cvp-head__title display">
              <span className="rise">
                <ShrinkToFit>{c.title}</ShrinkToFit>
              </span>
              <span className="sr-only"> — Florent Santucci</span>
            </h1>
            <div className="cvp-head__aside">
              <p className="cvp-head__headline serif">
                {c.headline.map((line, i) => (
                  <span key={line} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
                    <span>{line}</span>
                  </span>
                ))}
              </p>
              <p className="cvp-head__intro">{c.intro}</p>
              <div className="cvp-head__ctas">
                {download}
                <Link href={href(locale, "contact")} className="btn btn--ghost">
                  {c.contactCta} <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
              {otherVersion && <p className="cvp-head__other">{otherVersion}</p>}
            </div>
          </div>

          {/* Fiche d'identité */}
          <div className="cvp-id" aria-label={c.id.label} role="group">
            <figure className="cvp-id__photo">
              <span className="cvp-id__frame">
                <Image
                  src={site.portrait.src}
                  width={site.portrait.width}
                  height={site.portrait.height}
                  alt={t.aboutPage.portraitAlt}
                  sizes="(max-width: 860px) 40vw, 14rem"
                  priority
                />
                <span className="about__portrait-bars" aria-hidden="true">
                  {[38, 62, 48, 85, 70, 100, 56].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </span>
              </span>
            </figure>
            <dl className="cvp-id__grid">
              <div className="cvp-id__cell cvp-id__cell--name">
                <dt className="mono">{c.id.name}</dt>
                <dd>Florent Santucci</dd>
              </div>
              <div className="cvp-id__cell">
                <dt className="mono">{c.id.role}</dt>
                <dd>{c.id.roleValue}</dd>
              </div>
              <div className="cvp-id__cell">
                <dt className="mono">{c.id.now}</dt>
                <dd>{c.id.nowValue}</dd>
              </div>
              <div className="cvp-id__cell">
                <dt className="mono">{c.id.base}</dt>
                <dd>{site.region[locale]}</dd>
              </div>
              <div className="cvp-id__cell cvp-id__cell--contact">
                <dt className="mono">{c.id.contact}</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      {/* ── L'ESSENTIEL : trois pièces, triées ─────────────────── */}
      <section className="section cvk" aria-labelledby="cvk-title">
        <div className="container">
          <SectionHead id="cvk-title" label={c.essentials.label} title={c.essentials.title} />
          <ol className="cvk__list" role="list">
            {pieces.map((piece, i) => {
              const { entry } = piece;
              const links = (entry.links ?? []).flatMap((link) => {
                if (link.to === "case") {
                  const project = getProject(link.slug);
                  return project
                    ? [{ href: href(locale, "work", link.slug), label: `${t.common.readCase}`, external: false }]
                    : [];
                }
                if (link.to === "page") return [{ href: href(locale, link.key), label: link.label[locale], external: false }];
                return [{ href: link.url, label: link.label, external: true }];
              });
              return (
                <li
                  key={entry.id}
                  className={`cvk__item${entry.current ? " cvk__item--now" : ""}`}
                  data-reveal
                  style={{ "--i": i, "--h": i + 1 } as React.CSSProperties}
                >
                  <div className="cvk__top">
                    <span className="cvk__bar" aria-hidden="true" />
                    <p className="cvk__figure">
                      <span className="cvk__value">
                        <Odometer value={piece.value} />
                        {piece.suffix[locale] && <span className="cvk__suffix">{piece.suffix[locale]}</span>}
                      </span>
                      <span className="cvk__caption serif">{piece.caption[locale]}</span>
                    </p>
                  </div>
                  <article className="cvk__card" aria-labelledby={`cvk-${entry.id}`}>
                    <p className="cvk__kind mono">
                      <span className="cvk__index">{String(i + 1).padStart(2, "0")}</span>
                      {piece.kind[locale]}
                    </p>
                    <h3 id={`cvk-${entry.id}`} className="cvk__title">
                      {entry.title[locale]}
                    </h3>
                    <p className="cvk__org mono">
                      {entry.org}
                      {entry.place && <span> · {entry.place[locale]}</span>}
                    </p>
                    <ul className="cvk__points" role="list">
                      {piece.highlights.map((line) => (
                        <li key={line[locale]}>{line[locale]}</li>
                      ))}
                    </ul>
                    {links.length > 0 && (
                      <p className="cvk__links">
                        {links.map((link) =>
                          link.external ? (
                            <a key={link.href} href={link.href} className="cvk__link" target="_blank" rel="noopener">
                              {link.label} <span aria-hidden="true">↗</span>
                              <span className="sr-only"> ({t.common.external})</span>
                            </a>
                          ) : (
                            <Link key={link.href} href={link.href} className="cvk__link">
                              {link.label} <span aria-hidden="true">→</span>
                            </Link>
                          ),
                        )}
                      </p>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── 04 · CERTIFICATIONS GOOGLE ────────────────────────── */}
      <CertBand locale={locale} logos={certLogos} index={c.certsIndex} />

      {/* ── LE CV COMPLET ─────────────────────────────────────── */}
      <section className="section cvdl" aria-labelledby="cvdl-title">
        <div className="container grid cvdl__inner">
          <div className="cvdl__text">
            <p className="label">{c.full.label}</p>
            <h2 id="cvdl-title" className="cvdl__title">
              {c.full.title}
            </h2>
            <p className="cvdl__body">{c.full.body}</p>
            <ul className="cvdl__contents mono" role="list">
              {c.full.contents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cvdl__ctas">
              {download}
              {otherVersion}
            </div>
            {cvAvailable && <p className="cvdl__format mono">{c.full.format}</p>}
          </div>
          {cvAvailable && (
            <a className="cvdl__preview" href={site.cvFile[locale]} download tabIndex={-1} aria-hidden="true">
              <span className="cvdl__sheet cvdl__sheet--2">
                <Image src={`/cv/apercu-${locale}-2.webp`} alt="" width={840} height={1188} sizes="(max-width: 960px) 60vw, 28rem" />
              </span>
              <span className="cvdl__sheet cvdl__sheet--1">
                <Image src={`/cv/apercu-${locale}-1.webp`} alt="" width={840} height={1188} sizes="(max-width: 960px) 60vw, 28rem" />
              </span>
            </a>
          )}
        </div>
      </section>

      <ContactBand locale={locale} hideCvPath />

      {/* CV complet : invisible à l'écran, il est ce qui s'imprime */}
      <CvDocument locale={locale} />
    </div>
  );
}
