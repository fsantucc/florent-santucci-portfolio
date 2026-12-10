import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { projectSummaries, projects } from "@/content/projects";
import { categories as allCategories } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { WorkIndex } from "./WorkIndex";

export function WorkView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const covers = Object.fromEntries(projects.map((p) => [p.slug, <ProjectVisual key={p.slug} visual={p.cover} locale={locale} cover />]));
  const previews = Object.fromEntries(projects.map((p) => [p.slug, <ProjectVisual key={p.slug} visual={p.cover} locale={locale} cover />]));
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
