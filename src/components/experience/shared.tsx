"use client";

import { useLayoutEffect, useState, type CSSProperties, type RefObject } from "react";
import type { ExperienceStep } from "@/content/experiences/types";
import type { Locale } from "@/lib/i18n";

/**
 * Pièces communes aux visuels des expériences (SEO, SEA) : formats, score en carrés,
 * liens SVG entre blocs, schéma de synthèse. HTML et SVG seulement, aucune bibliothèque.
 */

export const NB = "\u00a0";
export const pad = (n: number) => String(n).padStart(2, "0");
/**
 * Formats des nombres : fr-FR plutôt que fr-CH, dont les séparateurs varient d'un moteur à
 * l'autre (apostrophe, ou rien sous 10 000) ; fr-FR donne partout « 9 900 » et « 60 % »,
 * comme le reste du texte du site.
 */
export const intlTag = (locale: Locale) => (locale === "fr" ? "fr-FR" : "en-GB");
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
export const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const quote = (locale: Locale, text: string) => (locale === "fr" ? `«${NB}${text}${NB}»` : `“${text}”`);

export const formatNumber = (locale: Locale, n: number, digits = 0) =>
  new Intl.NumberFormat(intlTag(locale), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);

/** « CHF 1 425 », « CHF 1,80 » (FR) ; « CHF 1,425 », « CHF 1.80 » (EN). */
export const chf = (locale: Locale, n: number, digits = 0) => `CHF${NB}${formatNumber(locale, n, digits)}`;

/** Texte où [[…]] marque un argument mis en avant (annonces SEA). */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\[[^\]]+\]\])/).map((part, i) =>
        part.startsWith("[[") ? <mark key={i}>{part.slice(2, -2)}</mark> : part,
      )}
    </>
  );
}

export function Score({ value, label, max = 5 }: { value: number; label: string; max?: number }) {
  return (
    <span className="xv-score">
      <span className="xv-score__dots" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => (
          <i key={i} className={i < value ? "is-on" : undefined} />
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

type Box = { l: number; t: number; r: number; b: number; cx: number; cy: number };
/** `axis: "y"` : courbe verticale dès que les boîtes sont l'une au-dessus de l'autre. */
export type Link = { from: string; to: string; kind: string; axis?: "x" | "y" };
export type Drawn = { key: string; kind: string; d: string; mid: [number, number] };

/** Courbe entre deux boîtes : horizontale si elles sont côte à côte, verticale sinon. */
function curve(a: Box, b: Box, axis: "x" | "y" = "x"): Pick<Drawn, "d" | "mid"> {
  const mid: [number, number] = [(a.cx + b.cx) / 2, (a.cy + b.cy) / 2];
  const sideBySide = b.l >= a.r - 2 || a.l >= b.r - 2;
  const stacked = b.t >= a.b - 2 || a.t >= b.b - 2;
  if (sideBySide && (axis === "x" || !stacked)) {
    const right = b.l >= a.r - 2;
    const x1 = right ? a.r : a.l;
    const x2 = right ? b.l : b.r;
    const dx = (x2 - x1) / 2;
    return { d: `M${x1},${a.cy} C${x1 + dx},${a.cy} ${x2 - dx},${b.cy} ${x2},${b.cy}`, mid: [(x1 + x2) / 2, (a.cy + b.cy) / 2] };
  }
  if (stacked) {
    const down = b.t >= a.b - 2;
    const y1 = down ? a.b : a.t;
    const y2 = down ? b.t : b.b;
    const dy = (y2 - y1) / 2;
    return { d: `M${a.cx},${y1} C${a.cx},${y1 + dy} ${b.cx},${y2 - dy} ${b.cx},${y2}`, mid: [(a.cx + b.cx) / 2, (y1 + y2) / 2] };
  }
  return { d: `M${a.cx},${a.cy} L${b.cx},${b.cy}`, mid };
}

/**
 * Relie des éléments [data-node] d'un même conteneur par des courbes SVG, recalculées
 * quand le conteneur change de taille (la mise en page passe de colonnes à une pile).
 */
export function useConnectors(ref: RefObject<HTMLElement | null>, links: Link[]) {
  const [drawn, setDrawn] = useState<{ w: number; h: number; paths: Drawn[] }>({ w: 0, h: 0, paths: [] });
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const box = root.getBoundingClientRect();
      const rect = (key: string): Box | null => {
        const el = root.querySelector<HTMLElement>(`[data-node="${key}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const l = r.left - box.left;
        const t = r.top - box.top;
        return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 };
      };
      const paths = links.flatMap((link) => {
        const a = rect(link.from);
        const b = rect(link.to);
        return a && b ? [{ key: `${link.from}-${link.to}`, kind: link.kind, ...curve(a, b, link.axis) }] : [];
      });
      setDrawn({ w: box.width, h: box.height, paths });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    // Les étiquettes finissent d'apparaître : une seconde mesure, une fois tout en place
    const late = window.setTimeout(measure, 700);
    return () => {
      observer.disconnect();
      window.clearTimeout(late);
    };
  }, [ref, links]);
  return drawn;
}

/** Synthèse : les étapes, triées en un seul système ; chaque barre ramène à son étape. */
export function MethodSystem({
  steps,
  phases,
  loop,
  label,
  onPick,
}: {
  steps: ExperienceStep[];
  phases: { name: string; from: number; to: number }[];
  loop: string;
  label: string;
  onPick: (index: number) => void;
}) {
  const last = steps.length - 1;
  return (
    <div className="xv-system">
      <p className="xv-heading">{label}</p>
      <ol className="xv-system__rows" role="list">
        {steps.map((s, i) => {
          const phase = phases.find((p) => p.from === i + 1);
          return (
            <li
              key={s.visual}
              className={phase ? "is-start" : undefined}
              style={vars({ "--i": i, "--w": 0.16 + (i / last) * 0.84 })}
            >
              <span className="xv-system__phase" aria-hidden="true">
                {phase?.name}
              </span>
              <button type="button" className="xv-system__row" onClick={() => onPick(i)}>
                <span className="xv-system__num">{pad(i + 1)}</span>
                <span className="xv-system__name">{s.short}</span>
                <span className="xv-system__bar" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
      <p className="xv-system__loop">
        <span aria-hidden="true">↑</span> {loop}
      </p>
    </div>
  );
}
