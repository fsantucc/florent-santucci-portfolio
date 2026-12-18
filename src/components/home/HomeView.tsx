import Link from "next/link";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Availability } from "@/components/ui/Availability";
import { FitText } from "@/components/ui/FitText";
import { SectionHead } from "@/components/ui/SectionHead";
import { CertBand } from "@/components/ui/CertBand";
import { ExperienceBand } from "@/components/experience/ExperienceBand";
import { ProjectVisual, coverRatios } from "@/components/visuals/ProjectVisual";
import { getDictionary } from "@/content/dictionaries";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { buildExpertiseGroups } from "@/lib/expertise";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { ExpertiseIndex } from "./ExpertiseIndex";
import { ProjectCarousel } from "./ProjectCarousel";
import { PromiseSplit } from "./PromiseSplit";
import { SortField } from "./SortField";

export function HomeView({
  locale,
  certLogos = {},
}: {
  locale: Locale;
  /** Logos des certifications Google (bandeau défilant). */
  certLogos?: Record<string, string>;
}) {
  const t = getDictionary(locale);
  // Les six projets, dans l'ordre du portfolio, pour le carrousel (vignettes rendues ici, côté serveur)
  const slides = projects.map((project) => {
    const c = project.content[locale];
    return {
      slug: project.slug,
      href: href(locale, "work", project.slug),
      index: project.index,
      title: c.title,
      category: c.category,
      summary: c.summary,
      designation: c.designation,
      status: project.status,
      bg: project.theme.bg,
      ratio: coverRatios[project.cover] ?? 0.6,
      visual: <ProjectVisual visual={project.cover} locale={locale} cover />,
    };
  });
  const labels = {
    shuffle: t.hero.shuffle,
    sorting: t.hero.sorting,
    sorted: t.hero.sorted,
    swaps: t.hero.swaps,
    description: t.hero.signatureDescription,
  };

  return (
    <>
      {/* ── HÉROS ─────────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <ul className="hero__meta" role="list">
            {t.hero.meta.map((item, i) => (
              <li key={item} className="rise" style={{ "--i": i } as React.CSSProperties}>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="grid hero__top">
            <p className="hero__headline serif">
              {t.hero.headline.map((line, i) => (
                <span key={line} className="rise" style={{ "--i": i + 2 } as React.CSSProperties}>
                  <span>{line}</span>
                </span>
              ))}
            </p>
            <div className="hero__aside">
              <Availability locale={locale} className="hero__availability" />
              <p className="hero__intro">{t.hero.intro}</p>
              <div className="hero__ctas">
                <Link href={href(locale, "work")} className="btn">
                  {t.hero.ctaWork} <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
                <a href={site.nextline} className="btn btn--ghost" target="_blank" rel="noopener">
                  {t.hero.ctaNextline} <span className="btn__arrow" aria-hidden="true">↗</span>
                  <span className="sr-only"> ({t.common.external})</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero__stage">
            <SortField labels={labels} />
          </div>

          <div className="hero__name display">
            {/* Le H1 contient le nom, une seule fois (desktop) ; la version mobile en deux lignes est décorative, hors du H1. */}
            <h1 id="hero-title" className="hero__h1">
              <span className="rise hero__name-one" style={{ "--i": 4 } as React.CSSProperties}>
                <FitText>Florent Santucci</FitText>
              </span>
            </h1>
            <div className="hero__name-two" aria-hidden="true">
              <span className="rise" style={{ "--i": 4 } as React.CSSProperties}>
                <FitText>Florent</FitText>
              </span>
              <span className="rise" style={{ "--i": 5 } as React.CSSProperties}>
                <FitText>Santucci</FitText>
              </span>
            </div>
          </div>

          <a href="#approche" className="hero__scroll">
            <span className="hero__scroll-line" aria-hidden="true" />
            {t.hero.scroll}
          </a>
        </div>
      </section>

      {/* ── APPROCHE ──────────────────────────────────────────── */}
      <section id="approche" className="section intro" aria-labelledby="approche-title">
        <div className="container">
          <div className="grid section-head intro__head">
            <p className="label">{t.intro.label}</p>
            <h2 id="approche-title" className="h2 intro__title" data-reveal>
              {richTitle(t.intro.title)}
            </h2>
          </div>

          <div className="grid intro__body">
            <div className="intro__split" data-reveal>
              <PromiseSplit labels={t.intro.split} />
            </div>
            <div className="intro__text">
              <p className="intro__quote serif" data-reveal>
                {t.intro.quote}
              </p>
              {t.intro.body.map((p, i) => (
                <p key={p} className="intro__para" data-reveal style={{ "--i": i + 1 } as React.CSSProperties}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Cinq savoir-faire : cinq barres de métal qui se rejoignent en une seule pièce */}
          <div className="intro__skills">
            <p className="label intro__skills-label">{t.intro.pillarsLabel}</p>
            <ol className="intro__pillars" role="list" data-reveal>
              {t.intro.pillars.map((pillar, i) => (
                <li key={pillar.title} className="intro__pillar" style={{ "--i": i } as React.CSSProperties}>
                  <span className="intro__bar" aria-hidden="true" />
                  <span className="intro__pillar-index">0{i + 1}</span>
                  <span className="intro__pillar-title">{pillar.title}</span>
                  <span className="intro__pillar-body">{pillar.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── MÉTHODES : tapez S-E-O ou S-E-A (expériences chargées à la demande) ── */}
      <ExperienceBand locale={locale} labels={t.methods} contactId="contact" caseHref={href(locale, "work", "localflow")} />

      {/* ── PROJETS CHOISIS : carrousel des six projets ─────────── */}
      <section className="section selected" aria-labelledby="selected-title">
        <div className="container">
          <SectionHead id="selected-title" label={t.selected.label} title={t.selected.title} aside={t.selected.note} />
        </div>
        <ProjectCarousel
          slides={slides}
          labels={{
            ...t.selected.carousel,
            previous: t.common.previous,
            next: t.common.next,
            readCase: t.common.readCase,
          }}
        />
        <div className="container">
          <p className="selected__all">
            <Link href={href(locale, "work")} className="btn btn--ghost">
              {t.common.viewAll} <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* ── EXPERTISE ─────────────────────────────────────────── */}
      <section className="section expertise-home">
        <div className="container">
          <SectionHead label={t.expertise.label} title={t.expertise.title} />
          <ExpertiseIndex
            groups={buildExpertiseGroups(locale)}
            provenBy={t.expertise.provenBy}
            nothingYet={t.expertisePage.nothingYet}
          />
          <p className="expertise-home__cta">
            <Link href={href(locale, "expertise")} className="link mono">
              {t.expertise.cta} →
            </Link>
          </p>
        </div>
      </section>

      {/* ── CERTIFICATIONS : bandeau défilant, avec bouton Pause ── */}
      <CertBand locale={locale} logos={certLogos} />

      <ContactBand locale={locale} />
    </>
  );
}

/**
 * Titre de l'Approche : [[mot]] devient le mot « design », dessiné comme un calque sélectionné ;
 * {{mot}} devient le mot « technique », écrit en police de code avec un curseur.
 */
function richTitle(text: string) {
  return text.split(/(\[\[[^\]]+\]\]|\{\{[^}]+\}\})/).map((part, i) => {
    if (part.startsWith("[[")) {
      return (
        <span key={i} className="intro__word intro__word--design">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith("{{")) {
      return (
        <span key={i} className="intro__word intro__word--code">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

export function ContactBand({
  locale,
  hideSkillsPath = false,
}: {
  locale: Locale;
  /** Sur la page Expertise elle-même, le raccourci « Ce que je sais faire » est inutile. */
  hideSkillsPath?: boolean;
}) {
  const t = getDictionary(locale);
  return (
    <section id="contact" className="section contact-band" aria-labelledby="contact-band-title">
      <div className="container">
        <p className="label">{t.contact.label}</p>
        <h2 id="contact-band-title" className="contact-band__title display">
          {t.contact.title.map((line, i) => (
            <span key={line} className="contact-band__line" style={{ "--i": i } as React.CSSProperties}>
              {line}
            </span>
          ))}
        </h2>
        <div className="grid contact-band__bottom">
          <p className="contact-band__body">{t.contact.body}</p>
          <div className="contact-band__actions">
            <a href={site.nextlineCall} className="btn" target="_blank" rel="noopener">
              {t.contact.ctaNextline} <span className="btn__arrow" aria-hidden="true">↗</span>
              <span className="sr-only"> ({t.common.external})</span>
            </a>
            <span className="contact-band__break" aria-hidden="true" />
            <a href={`mailto:${site.email}`} className="contact-band__email">
              {site.email}
            </a>
            <CopyEmail email={site.email} copy={t.common.copy} copied={t.common.copied} />
          </div>
          <ul className="contact-band__paths" role="list">
            <li>
              <span className="mono muted">{t.contact.forClients}</span>
              <a href={site.nextline} className="link" target="_blank" rel="noopener">
                {t.contact.seeNextline} ↗<span className="sr-only"> ({t.common.external})</span>
              </a>
            </li>
            {!hideSkillsPath && (
              <li>
                <span className="mono muted">{t.contact.forRecruiters}</span>
                <Link href={href(locale, "expertise")} className="link">
                  {t.contact.seeSkills} →
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
