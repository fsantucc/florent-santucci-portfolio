import Link from "next/link";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Availability } from "@/components/ui/Availability";
import { FitText } from "@/components/ui/FitText";
import { SectionHead } from "@/components/ui/SectionHead";
import { StatusTag } from "@/components/ui/StatusTag";
import { CertBand } from "@/components/ui/CertBand";
import { CaseVideo } from "@/components/case/CaseVideo";
import { ExperienceBand } from "@/components/experience/ExperienceBand";
import { liveSiteLabels } from "@/components/case/live-labels";
import { LiveSite } from "@/components/case/LiveSite";
import { NextLinePoster } from "@/components/visuals/NextLine";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { getDictionary } from "@/content/dictionaries";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { buildExpertiseGroups } from "@/lib/expertise";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { ExpertiseIndex } from "./ExpertiseIndex";
import { SortField } from "./SortField";

export function HomeView({
  locale,
  liveEmbed = false,
  certLogos = {},
}: {
  locale: Locale;
  /** nextline.ch accepte l'iframe (vérifié côté serveur) : sinon, seulement la capture. */
  liveEmbed?: boolean;
  /** Logos des certifications Google (bandeau défilant). */
  certLogos?: Record<string, string>;
}) {
  const t = getDictionary(locale);
  // Accueil : 3 projets en grand (deux réels, un produit), les autres en lignes compactes
  const featuredSlugs = ["nextline", "pycraft", "nexus"];
  const featured = featuredSlugs.flatMap((slug) => projects.filter((p) => p.slug === slug));
  const others = projects.filter((p) => !featuredSlugs.includes(p.slug));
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

      {/* ── MÉTHODES : tapez S-E-O ou S-E-A (expériences chargées à la demande) ── */}
      <ExperienceBand locale={locale} labels={t.methods} contactId="contact" caseHref={href(locale, "work", "localflow")} />

      {/* ── PROJETS CHOISIS ───────────────────────────────────── */}
      <section className="section selected" aria-labelledby="selected-title">
        <div className="container">
          <SectionHead id="selected-title" label={t.selected.label} title={t.selected.title} aside={t.selected.note} />
          <ol className="features" role="list">
            {featured.map((project, i) => {
              const c = project.content[locale];
              const text = (
                <>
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
                </>
              );
              // Visuel qu'on manipule (site à faire défiler, vidéo avec Pause) : il ne peut pas
              // être dans le lien ; seul le texte mène à l'étude de cas.
              const interactive = project.liveUrl ? (
                <LiveSite
                  url={project.liveUrl}
                  poster={<NextLinePoster locale={locale} />}
                  variant="card"
                  embed={liveEmbed}
                  labels={liveSiteLabels(t, locale)}
                />
              ) : project.coverVideo && c.coverVideo ? (
                <CaseVideo
                  {...project.coverVideo}
                  title={c.coverVideo.title}
                  labels={{ play: t.casePage.videoPlay, pause: t.casePage.videoPause, badge: t.casePage.videoBadge }}
                />
              ) : null;
              return (
                <li key={project.slug} className={`feature feature--${i}`} data-reveal>
                  {interactive ? (
                    <div className="feature__link feature__link--split">
                      <div className="feature__visual feature__visual--live" style={{ background: project.theme.bg }}>
                        {interactive}
                      </div>
                      <Link href={href(locale, "work", project.slug)} className="feature__text feature__hit">
                        {text}
                      </Link>
                    </div>
                  ) : (
                    <Link href={href(locale, "work", project.slug)} className="feature__link">
                      <div className="feature__visual" style={{ background: project.theme.bg }}>
                        <ProjectVisual visual={project.cover} locale={locale} cover />
                      </div>
                      <div className="feature__text">{text}</div>
                    </Link>
                  )}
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
