import Link from "next/link";
import { ShrinkToFit } from "@/components/ui/FitText";
import { StatusTag } from "@/components/ui/StatusTag";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { getDictionary } from "@/content/dictionaries";
import { getNeighbours, projects } from "@/content/projects";
import type { Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { NextLinePoster } from "@/components/visuals/NextLine";
import { CaseBlock } from "./Blocks";
import { CaseToc } from "./CaseToc";
import { CaseVideo } from "./CaseVideo";
import { liveSiteLabels } from "./live-labels";
import { LiveSite } from "./LiveSite";

export function CaseStudyView({
  project,
  locale,
  liveEmbed = false,
}: {
  project: Project;
  locale: Locale;
  /** Le site accepte l'iframe (vérifié côté serveur) : sinon, seulement la capture. */
  liveEmbed?: boolean;
}) {
  const t = getDictionary(locale);
  const c = project.content[locale];
  const { previous, next } = getNeighbours(project.slug);
  // Sommaire : les blocs qui ont un libellé (« 01 — Contexte »), sans le numéro
  const toc = c.blocks.flatMap((b) =>
    "label" in b ? [{ id: b.id, label: b.label.replace(/^\d+\s*—\s*/, "") }] : [],
  );
  // L'encadré « En 30 secondes » vient juste après les notes d'en-tête (projet vérifié, données fictives)
  const leadNotes = c.blocks.findIndex((b) => b.type !== "note");
  const split = leadNotes === -1 ? c.blocks.length : leadNotes;
  const style = {
    "--cs-bg": project.theme.bg,
    "--cs-ink": project.theme.ink,
    "--cs-muted": project.theme.muted,
    "--cs-accent": project.theme.accent,
    "--cs-line": project.theme.line,
    "--cs-surface": project.theme.surface,
  } as React.CSSProperties;

  return (
    <article className={`cs cs--${project.variant}`} style={style}>
      <header className="cs__hero">
        <div className="container">
          <div className="cs__topline">
            <Link href={href(locale, "work")} className="cs__back">
              ← {t.nav.work}
            </Link>
            <span className="cs__index">
              {project.index} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="cs__headgrid">
            <p className="cs__category">{c.category}</p>
            <h1 className="cs__title">
              <span className="rise">
                <ShrinkToFit>{c.title}</ShrinkToFit>
              </span>
            </h1>
            <p className="cs__headline">{c.headline}</p>
            <p className="cs__intro">{c.intro}</p>
            <dl className="cs__facts">
              <div>
                <dt>{t.common.status}</dt>
                <dd>
                  <StatusTag status={project.status} label={c.designation} />
                </dd>
              </div>
              {c.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              {project.externalUrl && (
                <div>
                  <dt>{project.externalUrl.includes("github.com") ? "GitHub" : "Web"}</dt>
                  <dd>
                    <a href={project.externalUrl} target="_blank" rel="noopener" className="link">
                      {/* Dossier d'un dépôt : « github.com/compte/dépôt (dossier) » */}
                      {project.externalUrl.replace("https://", "").replace(/\/tree\/[^/]+\/(.+)$/, " ($1)")} ↗
                      <span className="sr-only"> ({t.common.external})</span>
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <div className={`cs__cover${project.liveUrl ? " cs__cover--live" : ""}${project.coverVideo ? " cs__cover--video" : ""}`}>
            {project.coverVideo && c.coverVideo ? (
              <CaseVideo
                {...project.coverVideo}
                title={c.coverVideo.title}
                caption={c.coverVideo.caption}
                labels={{ play: t.casePage.videoPlay, pause: t.casePage.videoPause, badge: t.casePage.videoBadge }}
              />
            ) : project.liveUrl ? (
              <LiveSite
                url={project.liveUrl}
                poster={<NextLinePoster locale={locale} eager />}
                embed={liveEmbed}
                labels={liveSiteLabels(t, locale)}
              />
            ) : (
              <ProjectVisual visual={project.cover} locale={locale} cover />
            )}
          </div>
        </div>
      </header>

      <div className="cs__body">
        <div className="container cs__layout">
          <CaseToc title={t.casePage.contents} items={toc} />
          <div className="cs__blocks">
            {c.blocks.slice(0, split).map((block) => (
              <CaseBlock key={block.id} block={block} locale={locale} t={t} />
            ))}
            <section className="cb cb--brief" aria-labelledby="brief-title">
              <h2 id="brief-title" className="cb__label cb__brief-title">
                {t.casePage.summaryLabel}
              </h2>
              <dl className="cb__brief">
                <div>
                  <dt>{t.casePage.summaryProblem}</dt>
                  <dd>{c.brief.problem}</dd>
                </div>
                <div>
                  <dt>{t.casePage.summaryRole}</dt>
                  <dd>{c.brief.role}</dd>
                </div>
                <div>
                  <dt>{t.casePage.summaryResult}</dt>
                  <dd>{c.brief.result}</dd>
                </div>
              </dl>
            </section>
            {c.blocks.slice(split).map((block) => (
              <CaseBlock key={block.id} block={block} locale={locale} t={t} />
            ))}
          </div>
        </div>
      </div>

      <nav className="cs__nav" aria-label={locale === "fr" ? "Autres projets" : "Other projects"}>
        <div className="container cs__nav-grid">
          <Link href={href(locale, "work")} className="cs__nav-all">
            ← {t.common.viewAll}
          </Link>
          <Link href={href(locale, "work", previous.slug)} className="cs__nav-link cs__nav-link--prev">
            <span className="cs__nav-dir">← {t.common.previous}</span>
            <span className="cs__nav-title">{previous.content[locale].title}</span>
          </Link>
          <Link href={href(locale, "work", next.slug)} className="cs__nav-link cs__nav-link--next">
            <span className="cs__nav-dir">{t.common.next} →</span>
            <span className="cs__nav-title">{next.content[locale].title}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
