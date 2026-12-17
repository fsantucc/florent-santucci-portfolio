"use client";

import { useEffect, useRef } from "react";
import type { Experiment } from "@/content/types";
import { BrandMark, LabVisual } from "./LabVisual";

/**
 * Mosaïque du Playground — inspirée de l'ouverture de brand.dropbox.com,
 * redessinée dans la DA « Tri ».
 *
 * 1. Au défilement, la carte d'intro (vermillon) se réduit jusqu'au monogramme
 *    central, pendant que les cases arrivent des bords et s'assemblent sur une
 *    grille de construction.
 * 2. Une fois assemblée, chaque case se retourne « en négatif » au survol :
 *    fond inversé, illustration en fil de fer, animation propre à l'expérience.
 *
 * Le CSS porte tout le mouvement (styles/playground.css) ; ce composant ne fait
 * que publier la progression du défilement dans la variable --p (0 → 1).
 * Mouvement réduit, petits écrans ou JS absent : mosaïque statique, déjà assemblée.
 */

export interface MosaicItem {
  id: string;
  title: string;
  meta: string;
  tone: NonNullable<Experiment["tone"]>;
  visual: Experiment["visual"];
}

interface Props {
  items: MosaicItem[];
  intro: { label: string; title: string; text: string; scrollHint: string };
  mosaicLabel: string;
  tileCta: string;
}

/** Zones de la grille (voir grid-template-areas dans playground.css). */
const AREAS = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

/** D'où arrive chaque case (vw, vh) et quand elle démarre (progression 0 → 1). */
const FLIGHT: Record<(typeof AREAS)[number], { x: number; y: number; s: number }> = {
  a: { x: -58, y: -12, s: 0.04 },
  b: { x: -10, y: -80, s: 0.1 },
  c: { x: 14, y: -80, s: 0.12 },
  d: { x: 58, y: -10, s: 0.06 },
  e: { x: -14, y: 80, s: 0.16 },
  f: { x: -58, y: 40, s: 0.2 },
  g: { x: 12, y: 80, s: 0.18 },
  h: { x: 58, y: 40, s: 0.22 },
};

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

export function PlaygroundMosaic({ items, intro, mosaicLabel, tileCta }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLLIElement>(null);
  const layout = items.length >= 8 ? 8 : 7;
  const tiles = items.slice(0, layout);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const card = introRef.current;
    const center = centerRef.current;
    if (!root || !stage || !card || !center) return;

    const html = document.documentElement;
    const wide = window.matchMedia("(min-width: 900px) and (min-height: 560px)");
    let frame = 0;

    /** Vecteur carte d'intro → monogramme central (positions hors transformations). */
    const measure = () => {
      const grid = center.offsetParent as HTMLElement | null;
      const cx = (grid?.offsetLeft ?? 0) + center.offsetLeft + center.offsetWidth / 2;
      const cy = (grid?.offsetTop ?? 0) + center.offsetTop + center.offsetHeight / 2;
      const ix = card.offsetLeft + card.offsetWidth / 2;
      const iy = card.offsetTop + card.offsetHeight / 2;
      stage.style.setProperty("--cdx", `${cx - ix}px`);
      stage.style.setProperty("--cdy", `${cy - iy}px`);
      stage.style.setProperty("--csx", String(center.offsetWidth / Math.max(card.offsetWidth, 1)));
      stage.style.setProperty("--csy", String(center.offsetHeight / Math.max(card.offsetHeight, 1)));
    };

    /**
     * Distance pendant laquelle la scène reste épinglée.
     * (stage.offsetTop suit la position « collée » : on lit la marge haute de la section.)
     */
    const travel = () => root.offsetHeight - parseFloat(getComputedStyle(root).paddingTop) - stage.offsetHeight;

    const progress = () => {
      const distance = travel();
      if (distance <= 0) return 1;
      return Math.min(1, Math.max(0, -root.getBoundingClientRect().top / distance));
    };

    const paint = () => {
      frame = 0;
      stage.style.setProperty("--p", progress().toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const setup = () => {
      // Le mode « assemblage » n'existe que si le mouvement est permis (attribut posé avant l'affichage).
      const live = html.hasAttribute("data-motion") && wide.matches;
      root.toggleAttribute("data-live", live);
      if (live) {
        measure();
        paint();
      } else {
        stage.style.setProperty("--p", "1");
      }
    };

    const onResize = () => setup();

    // Au clavier, une case qui reçoit le focus doit être visible : on termine l'assemblage.
    const onFocusIn = (event: FocusEvent) => {
      if (!root.hasAttribute("data-live") || progress() >= 0.98) return;
      if (!(event.target instanceof HTMLElement) || !event.target.closest(".pgx__tile")) return;
      window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY + travel(), behavior: "smooth" });
    };

    // Dès que le visiteur interagit, on ne touche plus à sa position.
    let touched = false;
    const touch = () => {
      touched = true;
    };
    const interactions = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

    /**
     * Chaque arrivée sur la page repart du haut, mosaïque fermée : l'assemblage
     * s'ouvre au défilement. Le défilement de navigation (Next.js, ancre d'un lien
     * venu de la page Expertise, fragment du navigateur) peut arriver après le
     * montage : on recale donc le haut tant que le visiteur n'a rien fait.
     */
    const arrive = () => {
      if (!touched && root.hasAttribute("data-live")) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
      paint();
    };

    setup();
    arrive();
    const settleFrame = requestAnimationFrame(arrive);
    const settleTimer = window.setTimeout(arrive, 400);
    window.addEventListener("load", arrive);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    wide.addEventListener("change", setup);
    root.addEventListener("focusin", onFocusIn);
    interactions.forEach((name) => window.addEventListener(name, touch, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(settleFrame);
      window.clearTimeout(settleTimer);
      window.removeEventListener("load", arrive);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      wide.removeEventListener("change", setup);
      root.removeEventListener("focusin", onFocusIn);
      interactions.forEach((name) => window.removeEventListener(name, touch));
    };
  }, []);

  return (
    <section ref={rootRef} className="pgx" aria-labelledby="pgx-title">
      <div ref={stageRef} className="pgx__stage">
        {/* Grille de construction, visible pendant l'assemblage */}
        <div className="pgx__guides" data-layout={layout} aria-hidden="true">
          {[...AREAS.slice(0, layout), "m"].map((area) => (
            <i key={area} style={{ gridArea: area }} />
          ))}
        </div>

        <div ref={introRef} className="pgx__intro">
          <div className="pgx__intro-body">
            <p className="pgx__intro-label mono">{intro.label}</p>
            <h1 id="pgx-title" className="pgx__intro-title">
              {intro.title}
            </h1>
            <p className="pgx__intro-text">{intro.text}</p>
          </div>
          <BrandMark className="pgx__intro-mark" />
          <span className="pgx__intro-hint mono" aria-hidden="true">
            {intro.scrollHint} <span>↓</span>
          </span>
        </div>

        <ul className="pgx__grid" data-layout={layout} aria-label={mosaicLabel} role="list">
          {tiles.map((item, i) => {
            const area = AREAS[i]!;
            const flight = FLIGHT[area];
            return (
              <li
                key={item.id}
                className="pgx__cell"
                style={{ gridArea: area, "--fx": `${flight.x}vw`, "--fy": `${flight.y}vh`, "--s": flight.s } as CSSVars}
              >
                <a href={`#${item.id}`} className="pgx__tile" data-tone={item.tone} data-area={area}>
                  <span className="pgx__head">
                    <span className="pgx__title">{item.title}</span>
                    <span className="pgx__meta mono">{item.meta}</span>
                  </span>
                  <span className="pgx__go mono" aria-hidden="true">
                    {tileCta} <span>→</span>
                  </span>
                  <span className="pgx__visual" aria-hidden="true">
                    <LabVisual visual={item.visual} />
                  </span>
                </a>
              </li>
            );
          })}
          <li ref={centerRef} className="pgx__cell pgx__center" style={{ gridArea: "m" }} aria-hidden="true">
            <BrandMark />
          </li>
        </ul>
      </div>
    </section>
  );
}
