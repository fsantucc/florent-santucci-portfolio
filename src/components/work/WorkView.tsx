import { liveSiteLabels } from "@/components/case/live-labels";
import { LiveSite } from "@/components/case/LiveSite";
import { NextLinePage } from "@/components/visuals/NextLine";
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
  /** nextline.ch accepte l'iframe (vérifié côté serveur) : sinon, l'aperçu défilable. */
  liveEmbed?: boolean;
}) {
  const t = getDictionary(locale);
  // Un projet avec un site en ligne (NextLine) montre ce site, à faire défiler ; les autres, leur visuel.
  const visual = (p: (typeof projects)[number], decorative: boolean) =>
    p.liveUrl ? (
      <LiveSite
        key={p.slug}
        url={p.liveUrl}
        poster={<NextLinePage />}
        variant="card"
        embed={liveEmbed}
        decorative={decorative}
        labels={liveSiteLabels(t)}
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
