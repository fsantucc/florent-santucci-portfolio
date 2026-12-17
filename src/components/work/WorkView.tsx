import { liveSiteLabels } from "@/components/case/live-labels";
import { LiveSite } from "@/components/case/LiveSite";
import { NextLinePoster } from "@/components/visuals/NextLine";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { projectSummaries, projects } from "@/content/projects";
import { categories as allCategories } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { WorkIndex } from "./WorkIndex";

export function WorkView({
  locale,
  liveEmbed = false,
}: {
  locale: Locale;
  /** nextline.ch accepte l'iframe (vérifié côté serveur) : sinon, seulement la capture. */
  liveEmbed?: boolean;
}) {
  const t = getDictionary(locale);
  // Un projet avec un site en ligne (NextLine) montre sa capture, et le vrai site sur demande ; les autres, leur visuel.
  // preview : l'aperçu du panneau de droite (desktop), masqué aux lecteurs d'écran et plus haut que large.
  const visual = (p: (typeof projects)[number], preview: boolean) =>
    p.liveUrl ? (
      <LiveSite
        key={p.slug}
        url={p.liveUrl}
        poster={<NextLinePoster locale={locale} decorative={preview} portrait={preview} eager />}
        variant="card"
        embed={liveEmbed}
        decorative={preview}
        labels={liveSiteLabels(t, locale)}
      />
    ) : (
      <ProjectVisual key={p.slug} visual={p.cover} locale={locale} cover />
    );
  const covers = Object.fromEntries(projects.map((p) => [p.slug, visual(p, false)]));
  const previews = Object.fromEntries(projects.map((p) => [p.slug, visual(p, true)]));
  const interactive = projects.filter((p) => p.liveUrl).map((p) => p.slug);
  const themes = Object.fromEntries(projects.map((p) => [p.slug, p.theme.bg]));
  const hrefs = Object.fromEntries(projects.map((p) => [p.slug, href(locale, "work", p.slug)]));
  const categories = allCategories.map((key) => ({ key, label: t.categories[key] }));

  return (
    <>
      <PageHead title={t.workPage.title} intro={t.workPage.intro} />
      <section className="section work-section">
        <div className="container">
          <WorkIndex
            projects={projectSummaries(locale)}
            covers={covers}
            previews={previews}
            interactive={interactive}
            themes={themes}
            hrefs={hrefs}
            categories={categories}
            labels={{
              filterLabel: t.workPage.filterLabel,
              all: t.workPage.all,
              countOne: t.workPage.countOne,
              countMany: t.workPage.countMany,
              empty: t.workPage.empty,
              real: t.common.real,
              concept: t.common.concept,
            }}
          />
        </div>
      </section>
    </>
  );
}
