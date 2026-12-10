import Link from "next/link";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Availability } from "@/components/ui/Availability";
import { FitText } from "@/components/ui/FitText";
import { ExperimentThumb } from "@/components/ui/ExperimentThumb";
import { SectionHead } from "@/components/ui/SectionHead";
import { StatusTag } from "@/components/ui/StatusTag";
import { LiveSite } from "@/components/case/LiveSite";
import { NextLinePage } from "@/components/visuals/NextLine";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { getDictionary } from "@/content/dictionaries";
import { experiments } from "@/content/experiments";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { buildExpertiseGroups } from "@/lib/expertise";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { ExpertiseIndex } from "./ExpertiseIndex";
import { SortField } from "./SortField";

export function HomeView({
  locale,
  cvAvailable = false,
  liveEmbed = false,
}: {
  locale: Locale;
  cvAvailable?: boolean;
  /** nextline.ch accepte l'iframe (vérifié côté serveur) : sinon, l'aperçu défilable. */
  liveEmbed?: boolean;
}) {
  const t = getDictionary(locale);
  // Accueil : 3 projets en grand (deux réels, un produit), les autres en lignes compactes
  const featuredSlugs = ["nextline", "pycraft", "nexus"];
  const featured = featuredSlugs.flatMap((slug) => projects.filter((p) => p.slug === slug));
  const others = projects.filter((p) => !featuredSlugs.includes(p.slug));
  const nextlineLive = projects.find((p) => p.slug === "nextline")?.liveUrl ?? site.nextline;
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
                <Link href={href(locale, "contact")} className="btn btn--ghost">
                  {t.hero.ctaContact} <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="hero__stage">
            <SortField labels={labels} />
          </div>

          <div className="hero__name display">
            {/* Le H1 ne contient le nom qu'une fois (desktop) ; la version mobile en deux lignes est décorative, hors du H1. */}
            <h1 id="hero-title" className="hero__h1">
              <span className="rise hero__name-one" style={{ "--i": 4 } as React.CSSProperties}>
                <FitText>Florent Santucci</FitText>
              </span>
              <span className="sr-only"> — {t.hero.h1Suffix}</span>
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
      <section id="approche" className="section intro">
        <div className="container">
          <SectionHead label={t.intro.label} title={t.intro.title} />
          <div className="grid intro__body">
            <div className="intro__text prose">
              {t.intro.body.map((p) => (
                <p key={p} data-reveal>
                  {p}
                </p>
              ))}
            </div>
            <ol className="intro__pillars" role="list">
              {t.intro.pillars.map((pillar, i) => (
                <li key={pillar.title} className="intro__pillar" data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <span className="intro__pillar-index">0{i + 1}</span>
                  <span className="intro__pillar-title">{pillar.title}</span>
                  <span className="intro__pillar-body">{pillar.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── PROJETS CHOISIS ───────────────────────────────────── */}
      <section className="section selected" aria-labelledby="selected-title">
        <div className="container">
          <SectionHead id="selected-title" label={t.selected.label} title={t.selected.title} aside={t.selected.note} />
          <ol className="features" role="list">
            {featured.map((project, i) => {
              const c = project.content[locale];
              return (
                <li key={project.slug} className={`feature feature--${i}`} data-reveal>
                  <Link href={href(locale, "work", project.slug)} className="feature__link">
                    <div className="feature__visual" style={{ background: project.theme.bg }}>
                      <ProjectVisual visual={project.cover} locale={locale} cover />
                    </div>
                    <div className="feature__text">
                      <span className="feature__index mono">{project.index}</span>
                      <h3 className="feature__title">{c.title}</h3>
                      <p className="feature__category mono">{c.category}</p>
                      <p className="feature__summary">{c.summary}</p>
                      <p className="feature__meta">
                        <StatusTag status={project.status} label={c.designation} />
                      </p>
                      <span className="feature__cta mono">
                        {t.common.readCase} <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>

          {/* Les autres projets, en lignes compactes */}
          <ol className="compact-list" role="list">
            {others.map((project) => {
              const c = project.content[locale];
              return (
                <li key={project.slug} className="compact" data-reveal>
                  <Link href={href(locale, "work", project.slug)} className="compact__link">
                    <span className="compact__index mono">{project.index}</span>
                    <span className="compact__title">{c.title}</span>
                    <span className="compact__summary">{c.summary}</span>
                    <span className="compact__meta">
                      <StatusTag status={project.status} label={c.designation} />
                    </span>
                    <span className="compact__thumb" style={{ background: project.theme.bg }} aria-hidden="true">
                      <ProjectVisual visual={project.cover} locale={locale} cover />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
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
          <ExpertiseIndex groups={buildExpertiseGroups(locale)} provenBy={t.expertise.provenBy} />
          <p className="expertise-home__cta">
            <Link href={href(locale, "expertise")} className="link mono">
              {t.expertise.cta} →
            </Link>
          </p>
        </div>
      </section>

      {/* ── NEXTLINE ──────────────────────────────────────────── */}
      <section className="section nextline-band night" aria-labelledby="nextline-title">
        <div className="container grid nextline-band__grid">
          <div className="nextline-band__text">
            <p className="label">{t.nextline.label}</p>
            <h2 id="nextline-title" className="h2" data-reveal>
              {t.nextline.title}
            </h2>
            <p className="nextline-band__body" data-reveal>
              {t.nextline.body}
            </p>
            <p className="nextline-band__role mono">{t.nextline.role}</p>
            <div className="nextline-band__ctas">
              <a href={site.nextline} className="btn" target="_blank" rel="noopener">
                {t.nextline.cta} <span className="btn__arrow btn__arrow--out" aria-hidden="true">↗</span>
                <span className="sr-only"> ({t.common.external})</span>
              </a>
              <Link href={href(locale, "work", "nextline")} className="btn btn--ghost">
                {t.nextline.caseCta} <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="nextline-band__visual" data-reveal>
            <LiveSite
              url={nextlineLive}
              poster={<NextLinePage />}
              compact
              embed={liveEmbed}
              labels={{
                title: t.casePage.liveTitle,
                badge: t.casePage.liveBadge,
                badgeStatic: t.casePage.liveBadgeStatic,
                load: t.casePage.liveLoad,
                scroll: t.casePage.liveScroll,
                open: t.casePage.liveOpen,
                hint: t.casePage.liveHint,
                hintStatic: t.casePage.liveHintStatic,
                external: t.common.external,
              }}
            />
          </div>
        </div>
      </section>

      {/* ── PLAYGROUND ────────────────────────────────────────── */}
      <section className="section playground-home">
        <div className="container">
          <SectionHead label={t.playground.label} title={t.playground.title} aside={t.playground.body} />
          <ul className="playground-home__list" role="list">
            {experiments.slice(0, 4).map((exp, i) => (
              <li key={exp.id} className="exp exp--teaser" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <Link href={`${href(locale, "playground")}#${exp.id}`} className="exp__link">
                  <ExperimentThumb visual={exp.visual} />
                  <span className="exp__kind mono">{t.playgroundPage.kinds[exp.kind]}</span>
                  <span className="exp__title">{exp.title[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="playground-home__cta">
            <Link href={href(locale, "playground")} className="link mono">
              {t.playground.cta} →
            </Link>
          </p>
        </div>
      </section>

      <ContactBand locale={locale} cvAvailable={cvAvailable} />
    </>
  );
}

export function ContactBand({
  locale,
  cvAvailable = false,
  hideCvPath = false,
}: {
  locale: Locale;
  cvAvailable?: boolean;
  /** Sur la page CV elle-même, le raccourci « Recruteur → Voir le CV » est inutile. */
  hideCvPath?: boolean;
}) {
  const t = getDictionary(locale);
  return (
    <section className="section contact-band" aria-labelledby="contact-band-title">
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
            <a href={`mailto:${site.email}`} className="contact-band__email">
              {site.email}
            </a>
            <CopyEmail email={site.email} copy={t.common.copy} copied={t.common.copied} />
            <Link href={href(locale, "contact")} className="btn">
              {t.contact.ctaForm} <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="contact-band__paths" role="list">
            {!hideCvPath && (
              <li>
                <span className="mono muted">{t.contact.forRecruiters}</span>
                {cvAvailable ? (
                  <a href={site.cvFile} className="link" download>
                    {t.common.downloadCv} ↓
                  </a>
                ) : (
                  <Link href={href(locale, "cv")} className="link">
                    {t.contact.seeCv} →
                  </Link>
                )}
              </li>
            )}
            <li>
              <span className="mono muted">{t.contact.forClients}</span>
              <Link href={href(locale, "work", "nextline")} className="link">
                {t.contact.seeNextline} →
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
