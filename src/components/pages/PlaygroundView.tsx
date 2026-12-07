import Link from "next/link";
import { SortField } from "@/components/home/SortField";
import { ExperimentThumb } from "@/components/ui/ExperimentThumb";
import { PageHead } from "@/components/ui/PageHead";
import { getDictionary } from "@/content/dictionaries";
import { experiments } from "@/content/experiments";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export function PlaygroundView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.playgroundPage;
  return (
    <>
      <PageHead title={p.title} intro={p.intro} />
      <section className="section playground">
        <div className="container">
          {/* Démo vivante : le champ de tri, en format laboratoire */}
          <div className="playground__lab" id="sort-field-demo">
            <div className="playground__lab-stage">
              <SortField
                variant="compact"
                labels={{
                  shuffle: t.hero.shuffle,
                  sorting: t.hero.sorting,
                  sorted: t.hero.sorted,
                  swaps: t.hero.swaps,
                  description: t.hero.signatureDescription,
                }}
              />
            </div>
          </div>

          <ol className="playground__list" role="list">
            {experiments.map((exp) => (
              <li key={exp.id} id={exp.id} className="exp exp--full" data-reveal>
                <ExperimentThumb visual={exp.visual} />
                <div className="exp__body">
                  <p className="exp__meta mono">
                    <span>{p.kinds[exp.kind]}</span>
                    <span>{p.categories[exp.category]}</span>
                    <time dateTime={exp.date}>{exp.date}</time>
                  </p>
                  <h2 className="exp__title">{exp.title[locale]}</h2>
                  <p className="exp__desc">{exp.description[locale]}</p>
                  {exp.id === "pyra" && (
                    <Link href={href(locale, "work", "pyra")} className="link mono">
                      {t.common.readCase} →
                    </Link>
                  )}
                  {exp.links?.map((l) => (
                    <a key={l.href} href={l.href} className="link mono" target="_blank" rel="noopener">
                      {l.label[locale]} ↗
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
