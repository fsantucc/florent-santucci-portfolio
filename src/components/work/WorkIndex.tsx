"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ProjectSummary } from "@/content/projects";
import type { Category } from "@/content/types";

interface WorkIndexProps {
  projects: ProjectSummary[];
  covers: Record<string, React.ReactNode>;
  /** Vignettes de l'aperçu desktop (sans doublon d'identifiants avec les vignettes mobiles). */
  previews: Record<string, React.ReactNode>;
  /**
   * Projets dont la vignette se manipule (site à faire défiler) : sur mobile, elle
   * est placée hors du lien, au-dessus de la ligne, pour rester utilisable.
   */
  interactive?: string[];
  themes: Record<string, string>;
  categories: { key: Category; label: string }[];
  labels: {
    filterLabel: string;
    all: string;
    countOne: string;
    countMany: string;
    empty: string;
    real: string;
    concept: string;
  };
  hrefs: Record<string, string>;
}

/**
 * Index éditorial des projets : une liste typographique, filtrable.
 * Desktop : un aperçu collant à droite suit la ligne survolée ou focalisée.
 * Mobile : chaque ligne affiche son visuel — aucune information n'exige le survol.
 */
export function WorkIndex({ projects, covers, previews, interactive = [], themes, categories, labels, hrefs }: WorkIndexProps) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [active, setActive] = useState(projects[0]?.slug ?? "");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter, projects],
  );
  const shown = visible.some((p) => p.slug === active) ? active : visible[0]?.slug;

  return (
    <div className="work">
      <div className="work__filters" role="group" aria-label={labels.filterLabel}>
        {[{ key: "all" as const, label: labels.all }, ...categories].map((c) => {
          const count = c.key === "all" ? projects.length : projects.filter((p) => p.categories.includes(c.key)).length;
          if (count === 0) return null; // catégorie vide : pas de filtre grisé
          return (
            <button
              key={c.key}
              type="button"
              className="work__filter"
              aria-pressed={filter === c.key}
              onClick={() => setFilter(c.key)}
            >
              {c.label}
              <sup>{count}</sup>
            </button>
          );
        })}
        <p className="work__count" aria-live="polite">
          {visible.length} {visible.length > 1 ? labels.countMany : labels.countOne}
        </p>
      </div>

      <div className="work__layout">
        <ol className="work__list" role="list">
          {visible.length === 0 && <li className="work__empty">{labels.empty}</li>}
          {visible.map((p) => (
            <li key={p.slug} className="work__row" data-active={shown === p.slug}>
              {interactive.includes(p.slug) && (
                <div className="work__mobile-cover work__mobile-cover--live" style={{ background: themes[p.slug] }}>
                  {covers[p.slug]}
                </div>
              )}
              <Link
                href={hrefs[p.slug]!}
                className="work__link"
                onMouseEnter={() => setActive(p.slug)}
                onFocus={() => setActive(p.slug)}
              >
                <span className="work__index">{p.index}</span>
                <span className="work__title">{p.title}</span>
                <span className="work__category">{p.category}</span>
                <span className="work__summary">{p.summary}</span>
                <span className="work__year">
                  {p.status === "real" ? labels.real : labels.concept} · {p.year}
                </span>
                {!interactive.includes(p.slug) && (
                  <span className="work__mobile-cover" style={{ background: themes[p.slug] }} aria-hidden="true">
                    {covers[p.slug]}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ol>
        <div className="work__preview" aria-hidden="true">
          <div className="work__preview-sticky">
            {/* Toutes les vignettes sont empilées : la nouvelle se dévoile par-dessus la précédente */}
            {projects.map((p) => (
              <div
                key={p.slug}
                className="work__preview-item"
                data-visible={shown === p.slug}
                style={{ background: themes[p.slug] }}
              >
                {previews[p.slug]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
