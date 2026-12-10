"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type TimelineKind = "experience" | "education" | "other";

/** Une ligne de la chronologie, déjà calculée côté serveur (positions en %). */
export interface TimelineRow {
  id: string;
  kind: TimelineKind;
  short: string;
  title: string;
  org: string;
  place?: string;
  period: string;
  live: boolean;
  left: string;
  width: string;
  future?: { left: string; width: string };
  when: { side: "after" | "before"; at: string };
  learned: string[];
  links: { href: string; label: string; external: boolean }[];
}

interface Labels {
  list: string;
  learned: string;
  detail: string;
  external: string;
}

/**
 * Lignes de la chronologie du CV. Chaque ligne est un bouton : un clic déplie,
 * juste en dessous, « ce que j'y ai appris » (une seule ligne ouverte à la fois).
 * Se referme : nouveau clic sur la ligne, clic en dehors du cadre, ou Échap.
 * L'état ouvert passe par data-open, jamais par className : la classe « is-in »
 * posée par l'apparition au défilement reste intacte.
 */
export function CvTimelineRows({ rows, labels }: { rows: TimelineRow[]; labels: Labels }) {
  const [openId, setOpenId] = useState<string | null>(null);

  // Clic en dehors de la ligne ouverte (barre + panneau) : on referme.
  // Phase de capture : passe avant le clic d'une autre barre, qui peut alors s'ouvrir.
  useEffect(() => {
    if (!openId) return;
    const onClick = (event: MouseEvent) => {
      const row = document.getElementById(`cvtl-btn-${openId}`)?.closest(".cvtl__row");
      if (row && event.target instanceof Node && !row.contains(event.target)) setOpenId(null);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [openId]);

  // Panneau ouvert près du bas de l'écran : on le fait apparaître en entier.
  useEffect(() => {
    if (!openId) return;
    const timer = window.setTimeout(() => {
      const panel = document.getElementById(`cvtl-panel-${openId}`);
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const overflow = rect.bottom - window.innerHeight + 24;
      if (overflow <= 0) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Sans jamais cacher la ligne cliquée sous la barre de navigation
      window.scrollBy({ top: Math.min(overflow, rect.top - 140), behavior: reduce ? "auto" : "smooth" });
    }, 480);
    return () => window.clearTimeout(timer);
  }, [openId]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "Escape" || !openId) return;
    const id = openId;
    setOpenId(null);
    document.getElementById(`cvtl-btn-${id}`)?.focus();
  };

  return (
    <ol className="cvtl__rows" role="list" aria-label={labels.list} data-has-open={openId !== null} onKeyDown={onKeyDown}>
      {rows.map((row, i) => {
        const open = row.id === openId;
        return (
          <li
            key={row.id}
            className={`cvtl__row cvtl__row--${row.kind}`}
            data-reveal
            data-open={open}
            style={{ "--i": i } as React.CSSProperties}
          >
            <button
              type="button"
              id={`cvtl-btn-${row.id}`}
              className="cvtl__hit"
              aria-expanded={open}
              aria-controls={`cvtl-panel-${row.id}`}
              onClick={() => setOpenId(open ? null : row.id)}
            >
              <span className="cvtl__label">
                <span className="cvtl__label-text">
                  <span className="cvtl__role">{row.short}</span>
                  <span className="cvtl__org mono">
                    {row.org}
                    <span className="cvtl__org-period"> · {row.period}</span>
                  </span>
                </span>
                <i className="cvtl__plus" aria-hidden="true" />
              </span>
              <span className="cvtl__track" aria-hidden="true">
                <span className={`cvtl__bar${row.live ? " cvtl__bar--live" : ""}`} style={{ left: row.left, width: row.width }}>
                  {row.live && <i className="cvtl__pulse" />}
                </span>
                {row.future && <span className="cvtl__future" style={{ left: row.future.left, width: row.future.width }} />}
                {row.when.side === "after" ? (
                  <span className="cvtl__when" style={{ left: `calc(${row.when.at} + 0.7rem)` }}>
                    {row.period}
                  </span>
                ) : (
                  <span className="cvtl__when cvtl__when--before" style={{ right: `calc(${row.when.at} + 0.7rem)` }}>
                    {row.period}
                  </span>
                )}
              </span>
            </button>

            <div
              id={`cvtl-panel-${row.id}`}
              className="cvtl__panel"
              role="region"
              aria-labelledby={`cvtl-btn-${row.id}`}
              inert={!open}
            >
              <div className="cvtl__panel-clip">
                <div className="cvtl__panel-body" style={{ "--bar-left": row.left, "--bar-width": row.width } as React.CSSProperties}>
                  <div className="cvtl__panel-meta">
                    <p className="label">{labels.learned}</p>
                    <p className="cvtl__panel-period">{row.period}</p>
                    <p className="cvtl__panel-org mono">
                      {row.org}
                      {row.place && ` · ${row.place}`}
                    </p>
                  </div>
                  <div className="cvtl__panel-main">
                    <span className="cvtl__slice" aria-hidden="true" />
                    <h3 className="cvtl__panel-title">{row.title}</h3>
                    <ol className="cvtl__learned" role="list">
                      {row.learned.map((item, j) => (
                        <li key={item} style={{ "--j": j } as React.CSSProperties}>
                          <span className="cvtl__learned-n mono" aria-hidden="true">
                            {String(j + 1).padStart(2, "0")}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="cvtl__panel-links">
                      <a href={`#cv-${row.id}`} className="cve__link">
                        {labels.detail} <span aria-hidden="true">↓</span>
                      </a>
                      {row.links.map((link) =>
                        link.external ? (
                          <a key={link.href} href={link.href} className="cve__link" target="_blank" rel="noopener">
                            {link.label} <span aria-hidden="true">↗</span>
                            <span className="sr-only"> ({labels.external})</span>
                          </a>
                        ) : (
                          <Link key={link.href} href={link.href} className="cve__link">
                            {link.label} <span aria-hidden="true">→</span>
                          </Link>
                        ),
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
