import Image from "next/image";
import Link from "next/link";
import { CvEntries, CvSectionHead } from "@/components/cv/CvEntries";
import { CvSkills } from "@/components/cv/CvSkills";
import { CvTimeline } from "@/components/cv/CvTimeline";
import { ContactBand } from "@/components/home/HomeView";
import { CertBand } from "@/components/ui/CertBand";
import { Odometer } from "@/components/ui/Odometer";
import { ShrinkToFit } from "@/components/ui/FitText";
import { PrintButton } from "@/components/ui/PrintButton";
import { cv } from "@/content/cv";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

interface CvViewProps {
  locale: Locale;
  cvAvailable: boolean;
  certLogos?: Record<string, string>;
}

/**
 * Page CV — la plus consultée du site.
 * Ordre : identité → chiffres clés → certifications → chronologie → détail → contact.
 * Elle s'imprime proprement (bouton « Imprimer / PDF », styles @media print dans cv.css).
 */
export function CvView({ locale, cvAvailable, certLogos = {} }: CvViewProps) {
  const t = getDictionary(locale);
  const c = t.cvPage;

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
            <li className="rise" style={{ "--i": 2 } as React.CSSProperties}>
              <span>
                {c.updated} — {cv.updated[locale]}
              </span>
            </li>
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
              <div className="cvp-head__ctas">
                {cvAvailable ? (
                  <a href={site.cvFile} className="btn" download>
                    {t.common.downloadCv} <span className="btn__arrow btn__arrow--down" aria-hidden="true">↓</span>
                  </a>
                ) : (
                  <PrintButton label={c.print} />
                )}
                <Link href={href(locale, "contact")} className="btn btn--ghost">
                  {c.contactCta} <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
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
                <dd>
                  {c.id.nowValue.map((line) => (
                    <span key={line} className="cvp-id__line">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="cvp-id__cell">
                <dt className="mono">{c.id.base}</dt>
                <dd>{site.region[locale]}</dd>
              </div>
              <div className="cvp-id__cell">
                <dt className="mono">{c.id.languages}</dt>
                <dd>
                  {cv.languages.map((l) => (
                    <span key={l.code} className="cvp-id__line">
                      {l.name[locale]} <span className="cvp-id__level mono">{l.level[locale]}</span>
                    </span>
                  ))}
                </dd>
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

      {/* ── CHIFFRES CLÉS ─────────────────────────────────────── */}
      <section className="cvp-stats" aria-labelledby="cvp-stats-label">
        <div className="container">
          <h2 id="cvp-stats-label" className="label">
            {c.statsLabel}
          </h2>
          <dl className="cvp-stats__list">
            {c.stats.map((stat, i) => (
              <div key={stat.label} className="cvp-stat" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <dt className="cvp-stat__label mono">{stat.label}</dt>
                <dd className="cvp-stat__value">
                  <Odometer value={stat.value} />
                  {stat.suffix && <span className="cvp-stat__suffix">{stat.suffix}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── CERTIFICATIONS ────────────────────────────────────── */}
      <CertBand locale={locale} logos={certLogos} />

      {/* ── CHRONOLOGIE ───────────────────────────────────────── */}
      <CvTimeline locale={locale} />

      {/* ── DÉTAIL ────────────────────────────────────────────── */}
      <section className="section cvp-detail">
        <div className="container cvp-detail__inner">
          <section className="cvs" aria-labelledby="cv-exp">
            <CvSectionHead n={1} title={c.experienceShort} count={cv.experience.length} id="cv-exp" />
            <CvEntries entries={cv.experience} locale={locale} />
          </section>
          <section className="cvs" aria-labelledby="cv-edu">
            <CvSectionHead n={2} title={c.education} count={cv.education.length} id="cv-edu" />
            <CvEntries entries={cv.education} locale={locale} />
          </section>
          <CvSkills locale={locale} n={3} />
          <section className="cvs" aria-labelledby="cv-other">
            <CvSectionHead n={4} title={c.otherExperience} count={cv.other.length} id="cv-other" />
            <CvEntries entries={cv.other} locale={locale} compact />
          </section>
        </div>
      </section>

      <ContactBand locale={locale} cvAvailable={cvAvailable} hideCvPath />
    </div>
  );
}
