import Link from "next/link";
import { SortField } from "@/components/home/SortField";
import { LabVisual } from "@/components/playground/LabVisual";
import { PlaygroundMosaic } from "@/components/playground/PlaygroundMosaic";
import { SectionHead } from "@/components/ui/SectionHead";
import { getDictionary } from "@/content/dictionaries";
import { experiments } from "@/content/experiments";
import type { Experiment } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Playground : mosaïque d'ouverture (assemblage au défilement, cases qui se
 * retournent au survol), puis l'index détaillé, puis le champ de tri en direct.
 */
export function PlaygroundView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.playgroundPage;

  const counts = (["school", "personal", "concept"] as Experiment["kind"][])
    .map((kind) => ({ kind, n: experiments.filter((e) => e.kind === kind).length }))
    .filter((c) => c.n > 0)
    .map((c) => `${two(c.n)} ${p.kindsPlural[c.kind]}`)
    .join(" · ");

  return (
    <>
      <PlaygroundMosaic
        items={experiments.map((exp) => ({
          id: exp.id,
          title: exp.title[locale],
          meta: `${p.kinds[exp.kind]} · ${exp.date.slice(0, 4)}`,
          tone: exp.tone ?? "paper",
          visual: exp.visual,
        }))}
        intro={{ label: p.introLabel, title: p.title, text: p.intro, scrollHint: p.scrollHint }}
        mosaicLabel={p.mosaicLabel}
        tileCta={p.tileCta}
      />

      {/* ── INDEX DÉTAILLÉ ────────────────────────────────────── */}
      <section className="section pgx-index" aria-labelledby="pgx-index-title">
        <div className="container">
          <SectionHead
            id="pgx-index-title"
            label={p.listLabel}
            title={p.listTitle}
            aside={`${two(experiments.length)} ${p.entries} — ${counts}`}
          />
          <ol className="pgx-list" role="list">
            {experiments.map((exp, i) => (
              <li key={exp.id} id={exp.id} className="pgx-entry" data-reveal>
                <span className="pgx-entry__index mono">{two(i + 1)}</span>
                <div className="pgx-entry__text">
                  <h2 className="pgx-entry__title">{exp.title[locale]}</h2>
                  <p className="pgx-entry__meta mono">
                    <span>{p.kinds[exp.kind]}</span>
                    <span>{p.categories[exp.category]}</span>
                    <time dateTime={exp.date}>{exp.date}</time>
                  </p>
                  <p className="pgx-entry__desc">{exp.description[locale]}</p>
                  {(exp.id === "pyra" || exp.links?.length) && (
                    <p className="pgx-entry__links mono">
                      {exp.id === "pyra" && (
                        <Link href={href(locale, "work", "pyra")} className="pgx-entry__link">
                          {t.common.readCase} <span aria-hidden="true">→</span>
                        </Link>
                      )}
                      {exp.links?.map((l) => (
                        <a key={l.href} href={l.href} className="pgx-entry__link" target="_blank" rel="noopener">
                          {l.label[locale]} <span aria-hidden="true">↗</span>
                          <span className="sr-only"> ({t.common.external})</span>
                        </a>
                      ))}
                    </p>
                  )}
                </div>
                <div className="pgx-entry__visual" data-tone={exp.tone ?? "paper"} aria-hidden="true">
                  <span className="pgx-entry__canvas">
                    <LabVisual visual={exp.visual} />
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── EN DIRECT ─────────────────────────────────────────── */}
      <section className="section playground" aria-labelledby="pgx-live-title" id="sort-field-demo">
        <div className="container">
          <SectionHead id="pgx-live-title" label={p.liveLabel} title={p.liveTitle} aside={p.liveNote} />
          <div className="playground__lab">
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
        </div>
      </section>
    </>
  );
}
