import Link from "next/link";
import { ShrinkToFit } from "@/components/ui/FitText";
import { StatusTag } from "@/components/ui/StatusTag";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { getDictionary } from "@/content/dictionaries";
import { getNeighbours, projects } from "@/content/projects";
import type { Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { NextLinePage } from "@/components/visuals/NextLine";
import { CaseBlock } from "./Blocks";
import { CaseToc } from "./CaseToc";
import { CaseVideo } from "./CaseVideo";
import { LiveSite } from "./LiveSite";

export function CaseStudyView({
  project,
  locale,
  liveEmbed = false,
}: {
  project: Project;
  locale: Locale;
  /** Le site accepte l'iframe (vérifié côté serveur) : sinon, l'aperçu défilable. */
  liveEmbed?: boolean;
}) {
  const t = getDictionary(locale);
  const c = project.content[locale];
  const { previous, next } = getNeighbours(project.slug);
  // Sommaire : les blocs qui ont un libellé (« 01 — Contexte »), sans le numéro
  const toc = c.blocks.flatMap((b) =>
    "label" in b ? [{ id: b.id, label: b.label.replace(/^\d+\s*—\s*/, "") }] : [],
  );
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
                      {project.externalUrl.replace("https://", "")} ↗<span className="sr-only"> ({t.common.external})</span>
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
                poster={<NextLinePage />}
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
            {c.blocks.map((block) => (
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
